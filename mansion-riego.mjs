const specimens={
  lavanda:[['narrow','Hoja estrecha'],['spike','Espiga violeta']],
  menta:[['toothed','Hoja ancha'],['edge','Borde dentado']],
  helecho:[['frond','Frondas divididas'],['none','Ninguna flor']],
  camelia:[['oval','Hoja ovalada'],['layered','Flor de pétalos superpuestos']],
  azalea:[['lance','Hoja lanceolada'],['trumpet','Flor en forma de embudo']],
  hibisco:[['lobed','Hoja lobulada'],['trumpet','Flor de cinco pétalos con columna central']]
};
const symbols=['círculo','triángulo','cuadrado','rombo','estrella','cruz'];
const clean=text=>String(text??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const title=text=>text.slice(0,1).toUpperCase()+text.slice(1);
const isAnswer=(option,answer)=>clean(option.value)===clean(answer);

function plantsFor(field,solution,notes){
  const options=field.options?.length?field.options:Object.keys(specimens)
    .filter(name=>notes.includes(name)).map(name=>({value:clean(solution)===name?solution:name,label:title(name)}));
  if(options.length<2)return null;
  const plants=[];
  for(const option of options){
    if(typeof option.value!=='string')return null;
    const name=Object.keys(specimens).find(key=>new RegExp('\\b'+key+'s?\\b').test(clean(option.label)+' '+clean(option.value)));
    if(!name)return null;
    const [leaf,flower]=specimens[name];
    plants.push({value:option.value,name:option.label||title(name),leaf:{shape:leaf[0],label:leaf[1]},flower:{shape:flower[0],label:flower[1]}});
  }
  return plants.some(plant=>isAnswer(plant,solution))?plants:null;
}

function directionOf(option){
  const label=clean(option.label)+' '+clean(option.value);
  if(/\b(norte|northern|north)\b/.test(label))return 'norte';
  if(/\b(centro|central|medio|center|centre)\b/.test(label))return 'centro';
  if(/\b(sur|southern|south)\b/.test(label))return 'sur';
  return null;
}

function mapValve(field,solution,notes){
  let choices=field.options||[];
  if(!choices.length&&/norte/.test(notes)&&/centr(o|al)/.test(notes)&&['norte','centro','central','sur'].includes(clean(solution))){
    choices=['norte','centro','sur'].map(direction=>({value:(clean(solution)==='central'&&direction==='centro')?solution:direction,label:'Ramal '+direction}));
  }
  if(choices.length<2||!choices.some(option=>isAnswer(option,solution)))return null;
  const directions=choices.map(directionOf),drawn=choices.length===3?['norte','centro','sur'].filter(d=>!directions.includes(d)):[];
  const options=choices.map((option,i)=>({value:option.value,label:option.label||String(option.value),mark:symbols[i]||'marca '+(i+1),direction:directions[i]||drawn.shift()||null}));
  const returns=options.filter(option=>!isAnswer(option,solution)).map(option=>({id:field.id,branch:option.label,direction:option.direction,mark:option.mark}));
  const north=returns.find(r=>r.direction==='norte'),center=returns.find(r=>r.direction==='centro');
  if(north)north.destination='Depósito';if(center)center.destination='Bomba';
  const targets=['Depósito','Bomba'].filter(name=>!returns.some(r=>r.destination===name));
  for(const end of returns)if(!end.destination)end.destination=targets.shift()||'Depósito';
  return {valve:{id:field.id,label:field.label||'Llave del ramal',options},returns};
}

function clueEntries(level,herbarium,specimen){
  const leaves=herbarium.plants.map(plant=>plant.name+' · '+plant.leaf.label.toLowerCase()+' y '+plant.flower.label.toLowerCase()+'.').join(' ');
  const pipes=herbarium.returns.map(end=>end.branch+' ('+end.mark+') vuelve a '+end.destination.toLowerCase()+'.').join(' ');
  const valveMarks=specimen.valves.map(valve=>valve.label+' · '+valve.options.map(option=>option.label+' ('+option.mark+')').join(', ')+'.').join(' ');
  const clues={A:{role:'A',title:'Herbario y plano incompleto del riego',text:leaves+' '+pipes+' La última línea se pierde bajo tierra.',irrigationClue:herbarium},
    B:{role:'B',title:'La rama y la unión agrietada',text:specimen.leaf.label+'. '+specimen.flower.label+'. Una tubería emerge junto a la maceta seca. La unión está agrietada y en el cajón queda una junta intacta. '+valveMarks,irrigationClue:specimen}};
  const seen=new Set();
  // Each existing notebook slot keeps its index, including previously observed public notes.
  const entries=(level.evidence||[]).map(entry=>{
    if(clues[entry.role]&&!seen.has(entry.role)){seen.add(entry.role);return clues[entry.role];}
    return {role:entry.role||'both',title:'La instalación de riego',text:'Dos casas conservan partes de una instalación que alimenta la misma maceta.'};
  });
  for(const role of ['A','B'])if(!seen.has(role))entries.push(clues[role]);
  return entries;
}

export function irrigationEdition(edition){
  const level=edition.levels[7],fields=level.controls||[],plant=fields.find(field=>field.id==='planta');
  if(!plant||!level.solution||level.sceneEncounter==='riego')return edition;
  const bIds=level.contributions?.B?.controlIds||fields.filter(field=>field!==plant).map(f=>f.id);
  const routes=bIds.map(id=>fields.find(field=>field.id===id));
  if(!routes.length||routes.some(field=>!field)||!fields.every(field=>field===plant||bIds.includes(field.id)))return edition;
  const actions=level.actions||[];
  const canInstall=(action,item)=>action.role!=='B'&&[...(action.needs||[]),...(action.take||[])].includes(item);
  const supplies=actions.filter(action=>action.role!=='A'&&action.give&&actions.some(next=>next!==action&&canInstall(next,action.give)));
  const collector=supplies.find(action=>/\bjunta\b/.test(clean([action.give,action.label,edition.objects?.[action.give]?.[0]].join(' '))))||(supplies.length===1?supplies[0]:null);
  if(!collector)return edition;
  const installer=actions.find(action=>action!==collector&&canInstall(action,collector.give));
  const notes=clean((level.evidence||[]).map(entry=>entry.text).join(' '));
  const plants=plantsFor(plant,level.solution[plant.id],notes),maps=routes.map(field=>mapValve(field,level.solution[field.id],notes));
  if(!plants||maps.some(view=>!view))return edition;
  const matched=plants.find(row=>isAnswer(row,level.solution[plant.id]));
  const valves=maps.map(map=>map.valve),returns=maps.flatMap(map=>map.returns);
  const herbarium={kind:'herbarium',plants,returns,valves:valves.map(({id,label})=>({id,label}))};
  const specimen={kind:'specimen',leaf:matched.leaf,flower:matched.flower,valves};
  const revised={...level,title:'El riego del invernadero',sceneEncounter:'riego',
    brief:'Una unión pierde agua antes de llegar a la maceta. En una casa quedan el herbario y parte del plano. En la otra sobreviven una rama y una junta de repuesto.',
    evidence:clueEntries(level,herbarium,specimen),requires:[...new Set([...(level.requires||[]),installer.id])],
    actions:actions.map(action=>action===collector?{...action,role:'B',irrigationOp:'collect'}:action===installer?{...action,role:'A',irrigationOp:'install'}:action),
    controls:fields.map(field=>field.options?.length?field:{...field,options:(field===plant?plants.map(p=>({value:p.value,label:p.name})):valves.find(v=>v.id===field.id).options.map(({value,label})=>({value,label}))) }),
    contributions:{...level.contributions,A:{...level.contributions?.A,controlIds:[plant.id],objective:'Instala la junta y compara los dos rasgos con el herbario. Confirma la etiqueta y dicta los retornos del plano.'},
      B:{...level.contributions?.B,controlIds:bIds,objective:'Recupera la junta y describe los dos rasgos. Tras confirmar la etiqueta en la otra casa, descarta las tuberías que regresan a la instalación y abre el paso hacia la maceta.'}},
    irrigationRule:{collect:collector.id,install:installer.id,item:collector.give,herbarium,specimen}};
  return {...edition,levels:edition.levels.map((entry,i)=>i===7?revised:entry)};
}

export function irrigationStatus(level,state,step=8){
  const rule=level.irrigationRule;
  const has=id=>Boolean(rule&&state.flags?.includes(step+':'+id));
  const installed=rule&&has(rule.install),labelled=has('part-A');
  return {collected:Boolean(installed||(rule&&(has(rule.collect)||state.items?.includes(rule.item)))),installed:Boolean(installed),labelled};
}

export function irrigationHint(level,state,tier,role,step=8){
  if(!level.irrigationRule)return null;
  if(tier==='open')return role==='A'?'En el herbario, compara la forma de la hoja y el segundo detalle con la rama de la otra casa.':'Busca la junta en el cajón y fíjate en dos rasgos distintos de la rama.';
  if(tier==='second')return role==='B'?'La casa habitada conserva los destinos de los ramales que regresan a la instalación. Pregunta por sus marcas y descártalos.':'La forma de la hoja descarta algunas etiquetas. Comprueba el segundo detalle antes de colocar la que queda.';
  const status=irrigationStatus(level,state,step),{herbarium,specimen}=level.irrigationRule;
  if(role==='B')return 'La rama muestra '+specimen.leaf.label.toLowerCase()+' y '+specimen.flower.label.toLowerCase()+'. La tubería que llega a la maceta es la que falta en los retornos del plano.';
  if(role==='A')return (status.collected?'Instala la junta si la unión sigue abierta. ':'Pide que recuperen la junta del cajón. ')+herbarium.returns.map(r=>r.branch+' vuelve a '+r.destination.toLowerCase()+'.').join(' ');
  return 'Recoge la junta en Casa abandonada. Compara los dos rasgos de la rama con el herbario de Casa habitada, instala la junta y etiqueta la planta. Consulta los retornos y abre el ramal que queda desde la otra casa.';
}
