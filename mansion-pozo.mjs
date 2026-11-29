const total=8,segmentsPerTurn=2;
const keyStamp={symbol:'rombo',notches:2};
const otherStamps=[{symbol:'rombo',notches:3},{symbol:'círculo',notches:2}];
const plates=['Placa ovalada','Placa cuadrada','Placa de esquinas cortadas'];

// The edition supplies the actual door names, answer, fishing target, item and action IDs.
export function wellEdition(edition){
  const level=edition.levels[2],target=level.well?.target;
  const field=level.controls.find(control=>control.id==='puerta')||(level.controls.length===1?level.controls[0]:null);
  const fish=level.actions?.find(action=>action.id==='pescar');
  if(![1,2,3].includes(target)||!field||typeof level.solution?.[field.id]!=='string'||!fish||
    (field.id!=='puerta'&&!['cordon','iman'].every(id=>level.actions.some(action=>action.id===id)))||
    !level.actions.some(action=>action.id==='atar'))return edition;
  const original=level.solution[field.id];
  const values=[...new Set((field.options||[]).map(option=>option.value).filter(value=>typeof value==='string'&&value.length))];
  if(!values.includes(original))values.push(original);
  const alternatives=values.filter(value=>value!==original).slice(0,2);
  const selected=values.filter(value=>value===original||alternatives.includes(value));
  while(selected.length<3)selected.push(null);
  const other=[...otherStamps];
  const locks=selected.map((raw,i)=>({value:'placa-'+(i+1),label:plates[i],raw,...(raw===original?keyStamp:other.shift())}));
  const scale={total,ledgeHeight:total-target*segmentsPerTurn};
  const catalogue=locks.map(({label,symbol,notches})=>label+' · '+symbol+' con '+notches+' muescas').join('. ')+'.';
  const calibration='La placa del torno dice «2 tramos de cuerda por vuelta». El tambor puede detenerse al cabo de una, dos o tres vueltas completas.';
  const measure='La escala va del fondo al brocal. El brocal está a '+total+' tramos del fondo. La repisa donde descansa la llave está a '+scale.ledgeHeight+' tramos del fondo.';
  const drawer='En el cajón del herrero hay un imán. Una viruta se pega al metal al acercarlo. La llave descansa en una repisa del pozo, fuera del alcance de la mano.';
  const initial={A:{wellDetail:'drum',wellData:{segmentsPerTurn},title:'La placa del torno',text:calibration},B:{wellDetail:'scale',wellData:scale,title:'El cajón y la escala del pozo',text:drawer+' '+measure}};
  const owners=new Set();
  const evidence=level.evidence.map(entry=>{
    const role=entry.role;
    if(!initial[role])return {role,title:'El patio del pozo',text:'La cuerda y el imán permiten recuperar una pieza metálica de la repisa.'};
    if(!owners.has(role)){owners.add(role);return {role,...initial[role]};}
    return role==='B'?{role,title:'La repisa del pozo',text:measure}:{role,title:'El cordón de la campana',text:'El cordón puede llevar el imán hasta la repisa. El tambor lo suelta por tramos de igual longitud.'};
  });
  for(const role of ['A','B'])if(!owners.has(role))evidence.push({role,...initial[role]});
  evidence.push({role:'A',wellDetail:'locks',wellData:locks.map(({value,label,symbol,notches})=>({value,label,symbol,notches})),title:'Registro de las placas',text:catalogue},
    {role:'B',wellDetail:'keyStamp',wellData:{...keyStamp},title:'El punzón de la llave',text:'La cabeza de la llave lleva un rombo. A su lado hay dos muescas.'});
  const labelById={cordon:'Recoger el cordón de la campana',iman:'Tomar el imán del cajón',atar:'Atar el imán al cordón',pescar:'Confirmar la extracción de la llave'};
  const keyItem=fish.give||(Object.hasOwn(edition.objects,'llave')?'llave':null);
  const revised={...level,title:'El patio del pozo',sceneEncounter:'pozo',contributions:undefined,well:{...level.well,locks,scale,keyItem,controlId:field.id},evidence,
    brief:'Una llave ha quedado en una repisa del pozo. Una casa conserva el torno y las fichas de las cerraduras. Desde la otra se ve la escala de piedra y se puede recoger la llave con un imán.',
    controls:level.controls.map(control=>control.id===field.id?{...control,label:'Cerradura que coincide con el punzón y las muescas'}:control),
    actions:level.actions.map(action=>labelById[action.id]?{...action,label:labelById[action.id]}:action)};
  const objects={...edition.objects};
  if(keyItem&&objects[keyItem])objects[keyItem]=['Llave recuperada del pozo',...objects[keyItem].slice(1)];
  return {...edition,objects,levels:edition.levels.map((stage,i)=>i===2?revised:stage),
    rooms:edition.rooms.map(room=>room[0]===level.room?[...room.slice(0,3),
      'Junto a la campana hay un cordón resistente. Desde este lado se conserva el torno con su placa de medidas y, junto a él, el registro de las cerraduras del patio.',
      'El cajón del herrero ha quedado abierto. Desde el brocal se distingue una escala en la piedra y el reflejo metálico de una llave sobre una repisa.',...room.slice(5)]:room)};
}

export function wellRecovered(level,state){
  return state.current>3||state.flags.includes('3:pescar')||
    Boolean(level.well.keyItem&&state.items.includes(level.well.keyItem));
}

export function wellEvidenceAvailable(level,state,entry){
  return level.sceneEncounter!=='pozo'||!['locks','keyStamp'].includes(entry.wellDetail)||wellRecovered(level,state);
}

export function wellPlates(level){
  return level.well.locks.map(({value,label,symbol,notches})=>({value,label,symbol,notches}));
}

// The player sees unlabelled plates. Older clients may still submit an authored
// door value. Both readings produce one canonical receipt for the same choice.
export function wellDecision(level,answers){
  const {controlId,locks}=level.well;
  if(!answers||Object.keys(answers).length!==1||typeof answers[controlId]!=='string')return null;
  const given=answers[controlId];
  const plate=locks.find(item=>item.value===given)||locks.find(item=>item.raw===given);
  if(!plate){
    const oldOption=level.controls.find(field=>field.id===controlId)?.options?.some(option=>option.value===given);
    return oldOption?{correct:false,trialAnswer:{answers:{[controlId]:given}}}:null;
  }
  return {correct:plate.raw===level.solution[controlId],trialAnswer:{answers:{[controlId]:plate.raw||plate.value}}};
}

export function wellView(level,state,role){
  const model={};
  if(role!=='B'){
    model.drum={segmentsPerTurn};
    if(wellRecovered(level,state))model.locks=wellPlates(level);
  }
  if(role!=='A'){
    model.scale=level.well.scale;
    if(wellRecovered(level,state))model.keyStamp={...keyStamp};
  }
  return model;
}

export function wellHint(level,state,tier,role){
  const recovered=wellRecovered(level,state);
  if(tier==='open')return recovered?'La llave y el registro conservan dos detalles del herrero. Anota ambos antes de elegir una cerradura.':
    'Las dos casas miden desde extremos distintos. Fíjate en dónde empieza la escala de piedra y en dónde empieza a soltarse la cuerda.';
  if(tier==='second')return recovered?'Compara el contorno del punzón y cuenta las muescas. Dos cerraduras pueden compartir uno de esos detalles.':
    'Resta la altura de la repisa a la altura del brocal. Para convertir esa distancia en vueltas, usa la placa del torno.';
  if(tier!=='solution')return null;
  if(recovered){
    if(role==='B')return 'En la llave hay un rombo con dos muescas. Transmite los dos detalles a quien tiene el registro.';
    if(role==='A')return 'Pide la forma del punzón y el número de muescas. Descarta cualquier placa del registro que solo coincida en uno de los dos rasgos.';
    const label=level.well.locks.find(lock=>lock.raw===level.solution[level.well.controlId]).label;
    return 'En el registro, la única coincidencia de forma y número de muescas es «'+label+'».';
  }
  if(role==='B')return 'Mide desde el brocal hacia abajo. La escala marca '+total+' tramos en el brocal y '+level.well.scale.ledgeHeight+' en la repisa. La diferencia es la distancia que debes comunicar.';
  if(role==='A')return 'Pide la distancia del brocal a la repisa, en tramos de cuerda. Divídela entre dos para obtener el número de vueltas completas del torno.';
  return 'Una vuelta suelta dos tramos. Con las dos alturas del pozo, el ajuste que deja el imán en la repisa es '+level.well.target+(level.well.target===1?' vuelta.':' vueltas.');
}
