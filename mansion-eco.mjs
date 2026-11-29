const paths=[{id:'paso-1',reference:'farol'},{id:'paso-2',reference:'barandilla'}];
const ducts=[{id:'conducto-1',label:'Bronce estriado'},{id:'conducto-2',label:'Hierro de boca cuadrada'}];
const clean=value=>typeof value==='string'?value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' '):'';
const traceText={
  aire:'Una cinta se despega del pasamanos cada vez que arranca el extractor del laboratorio. El aire sigue corriendo por la pasarela.',
  voz:'Tras la puerta cerrada se repite una voz. La cinta cuelga inmóvil del pasamanos.'
};
const studied=(state,duct)=>state.flags.includes('10:eco-ensayo-'+duct);
const has=(state,key)=>state.flags.includes('10:'+key);
const flag=(id)=>'10:'+id;
function oldControl(level,world){
  const ids=level.contributions?.[world]?.controlIds||[];
  if(ids.length!==1)return null;
  const field=level.controls.find(item=>item.id===ids[0]);
  if(!field||typeof level.solution?.[field.id]!=='string')return null;
  return field;
}
function fixtureIndex(value){
  return [...clean(value)].reduce((sum,letter)=>sum+letter.codePointAt(0),0)%2;
}
function buildEvidence(old,rule){
  const ownPaths=paths.map(path=>{
    const trace=path.id===rule.safe?'aire':'voz';
    return {...path,trace,text:traceText[trace]};
  });
  const material={
    A:{role:'A',title:'Las pasarelas',echoClue:{kind:'walkways',paths:ownPaths},
      text:ownPaths.map(path=>(path.reference==='farol'?'Pasarela del farol. ':'Pasarela de la barandilla. ')+path.text).join(' ')},
    B:{role:'B',title:'El puesto de escucha',echoClue:{kind:'plan',paths,ducts},
      text:'El plano sitúa dos pasarelas, una junto al farol y otra junto a la barandilla. Las líneas de las dos bocas acústicas se pierden bajo un remiendo. Un golpe en cada conducto permite ver dónde cambia el rastro de polvo.'}
  };
  const seen=new Set();
  const entries=old.map(entry=>{
    if(material[entry.role]&&!seen.has(entry.role)){seen.add(entry.role);return material[entry.role];}
    return {role:entry.role,title:'El hueco del túnel',text:'Dos pasarelas cruzan el hueco. Sobre el polvo del otro extremo quedan huellas recientes.'};
  });
  for(const role of ['A','B'])if(!seen.has(role))entries.push(material[role]);
  for(const duct of ducts){
    const reference=rule.effects[duct.id];
    entries.push({role:'B',title:'Ensayo · '+duct.label,echoClue:{kind:'test',duct:duct.id,reference},
      text:'Al golpear el conducto '+duct.label.toLowerCase()+', las huellas se desplazan hacia '+(reference==='farol'?'el farol':'la barandilla')+'.'});
  }
  return entries;
}

export function echoEdition(edition){
  const level=edition.levels[9];
  const a=oldControl(level,'A'),b=oldControl(level,'B');
  if(!a||!b||a===b||b.id!=='sonido'||level.controls.length!==2)return edition;
  const rawA=level.solution[a.id],rawB=level.solution[b.id];
  const label=clean(a.options?.find(option=>option.value===rawA)?.label||rawA);
  const safe=paths.find(path=>label.includes(path.reference))||paths[fixtureIndex(rawA)];
  const other=paths.find(path=>path!==safe);
  const lure=ducts[fixtureIndex(rawB)],alternate=ducts.find(duct=>duct!==lure);
  const rule={safe:safe.id,lure:lure.id,free:safe.reference,shadowAt:other.reference,
    effects:{[lure.id]:other.reference,[alternate.id]:safe.reference},
    old:{A:{id:a.id,correct:rawA,options:a.options||[]},B:{id:b.id,correct:rawB,options:b.options||[]}}};
  const revised={...level,sceneEncounter:'eco',title:'El eco de las pasarelas',echoRule:rule,
    brief:'Las dos pasarelas se pierden a oscuras. El extractor del laboratorio sigue funcionando. Una presencia recorre el túnel cuando oye ruido: hay que atraerla lejos del cruce.',
    evidence:buildEvidence(level.evidence,rule),controls:[],contributions:undefined,actions:[],requires:[],solution:{}};
  return {...edition,levels:edition.levels.map((item,i)=>i===9?revised:item)};
}

export function echoEvidenceAvailable(state,entry){
  return entry.echoClue?.kind!=='test'||studied(state,entry.echoClue.duct);
}

export function echoStatus(level,state,role){
  const rule=level.echoRule,fixed=has(state,'eco-fijado')||has(state,'part-B');
  const crossed=has(state,'eco-cruzado')||has(state,'part-A');
  return {fixed,crossed,...(role!=='A'?{tests:ducts.filter(duct=>studied(state,duct.id)).map(duct=>({duct:duct.id,reference:rule.effects[duct.id]}))}:{}),
    ...(fixed&&role!=='A'?{free:rule.free}:{}),...(fixed&&role!=='B'?{shadowAt:rule.shadowAt}:{})};
}

function oldDecision(level,world,answers){
  const old=level.echoRule.old[world];
  if(!answers||typeof answers!=='object'||Array.isArray(answers)||Object.keys(answers).length!==1||!Object.hasOwn(answers,old.id))return null;
  const value=clean(answers[old.id]),correct=clean(old.correct);
  if(value===correct)return {correct:true,key:value};
  return old.options.some(option=>clean(option.value)===value)?{correct:false,key:value}:null;
}

export function echoReplay(level,state,world,input){
  const status=echoStatus(level,state,world),rule=level.echoRule;
  if(!(world==='A'?status.crossed:status.fixed))return false;
  if(input.op==='solve')return oldDecision(level,world,input.answers)?.correct===true;
  if(input.op!=='act')return false;
  return world==='A'?input.action==='cruzar-pasarela'&&input.walkway===rule.safe:input.action==='fijar-eco'&&input.duct===rule.lure;
}

export function echoMove(level,state,world,input){
  const rule=level.echoRule,status=echoStatus(level,state,world),which=input.action;
  const wrongRole=message=>({forbidden:true,message});
  const unchanged=message=>({changed:false,message});
  if(input.op==='act'&&which==='ensayar-eco'){
    if(world!=='B')return wrongRole('Los conductos se ensayan desde el puesto de escucha.');
    const duct=ducts.find(row=>row.id===input.duct);
    if(!duct)return unchanged('Elige el conducto en el que quieres dar un golpe.');
    if(studied(state,duct.id)||status.fixed)return {...unchanged('La observación del eco ya está guardada.'),correct:true};
    return {changed:true,flags:[flag('eco-ensayo-'+duct.id)],test:duct.id,message:'El golpe ha movido las huellas. El puesto de escucha conserva el resultado.'};
  }
  const old=input.op==='solve'?oldDecision(level,world,input.answers):null;
  if(input.op==='solve'&&!old)return unchanged('Usa los conductos y las pasarelas del túnel.');
  if(!old&&!['fijar-eco','cruzar-pasarela'].includes(which))return null;
  if(!old&&(which==='fijar-eco')!==(world==='B'))return wrongRole('Esa maniobra pertenece a la otra casa.');
  if(world==='B'&&status.fixed||world==='A'&&status.crossed)return {...unchanged('Tu maniobra ya está guardada.'),correct:true};
  if(world==='B'&&!ducts.every(duct=>studied(state,duct.id)))
    return unchanged('Ensaya los dos conductos y compara las huellas antes de fijar el eco.');
  if(world==='A'&&!status.fixed)return unchanged('La sombra sigue en el cruce. Hace falta fijar el eco desde el puesto de escucha.');
  const value=world==='A'?input.walkway:input.duct;
  const options=world==='A'?paths:ducts;
  if(!old&&!options.some(row=>row.id===value))return unchanged('Elige dónde realizar la maniobra.');
  const correct=old?old.correct:value===(world==='A'?rule.safe:rule.lure);
  if(!correct){
    const authored=rule.old[world];
    const previous=authored.options.find(option=>clean(option.value)!==clean(authored.correct));
    const key=old?.key||clean(previous?.value)||value;
    return {changed:false,adjudicated:true,trialAnswer:{answers:{[authored.id]:key}},message:world==='A'?
      'La corriente de aire y la posición de la sombra indican otra pasarela.':'El eco atraería la presencia al paso que necesitas dejar libre.'};
  }
  return {changed:true,flags:[flag(world==='A'?'eco-cruzado':'eco-fijado')],completed:world==='A'||status.crossed,
    message:world==='A'?'Cruzas la pasarela y llegas a la puerta del laboratorio.':'El eco queda fijo. Las huellas se apartan del paso que conduce al laboratorio.'};
}

export function echoHint(level,state,tier,role){
  const status=echoStatus(level,state,role);
  if(tier==='open')return role==='B'?'Un golpe aislado permite ver en qué parte del plano se mueven las huellas.':'Busca qué cinta reacciona cuando funciona el extractor del laboratorio.';
  if(tier==='second')return role==='A'?'Fíjate en la referencia del paso por el que circula aire. Tras fijarse el eco, comprueba hacia dónde se aleja la sombra.':
    'Compara el efecto de golpear cada boca por separado. Para despejar un paso necesitas atraer la presencia al otro.';
  if(role==='A')return 'Cuando arranca el extractor, la cinta se levanta '+(level.echoRule.free==='farol'?'junto al farol':'junto a la barandilla')+'. Comunica esa referencia y espera a que la sombra se aleje antes de cruzar.';
  if(role==='B')return status.fixed?'La pasarela que queda libre tiene esta referencia: '+level.echoRule.free+'.':
    'Ensaya los dos conductos. Pide a la otra casa la referencia donde se levanta la cinta y fija el conducto que movió las huellas hacia la referencia contraria.';
  return 'Localiza la cinta que se levanta '+(level.echoRule.free==='farol'?'junto al farol':'junto a la barandilla')+'. Cambia al puesto de escucha, ensaya ambas bocas y fija el conducto '+ducts.find(duct=>duct.id===level.echoRule.lure).label.toLowerCase()+'. Vuelve a las pasarelas y cruza por donde corre el aire.';
}
