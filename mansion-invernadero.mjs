const strips=[
  {shape:'lobulada',pulses:['corto','largo','largo']},
  {shape:'dentada',pulses:['largo','largo','corto']},
  {shape:'aguja',pulses:['corto','corto','largo']}
];
const switches=[
  {position:1,corto:'izquierda',largo:'derecha'},
  {position:2,corto:'derecha',largo:'izquierda'},
  {position:3,corto:'izquierda',largo:'derecha'}
];
const silhouettes={lobulada:'tres lóbulos redondeados',dentada:'un borde con dientes de sierra',aguja:'una sola aguja larga y estrecha'};
const pulseValues=['corto','largo'],switchValues=['izquierda','derecha'];
const own=(object,key)=>Object.hasOwn(object,key);
const normalize=value=>value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
const keysOnly=(object,ids)=>Object.keys(object).length===ids.length&&ids.every(id=>own(object,id));
const pattern=values=>values.join('/');

function fieldGroup(prefix,label,values){
  return [1,2,3].map(position=>({id:prefix+position,type:'select',label:label+' '+position,
    options:values.map(value=>({value,label:value[0].toUpperCase()+value.slice(1)}))}));
}
function cartesian(arrays){
  return arrays.reduce((rows,values)=>rows.flatMap(row=>values.map(value=>[...row,value])),[[]]);
}
function legacyGroup(level,world,fields,values,correct){
  const ids=level.contributions[world].controlIds;
  const choices=ids.map(id=>{
    const options=level.controls.find(field=>field.id===id)?.options||[];
    return [...new Set([...options.map(option=>option.value),level.solution[id]].filter(value=>typeof value==='string').map(normalize))];
  });
  const oldCorrect=ids.map(id=>normalize(level.solution[id]));
  const oldErrors=cartesian(choices).filter(row=>!row.every((value,i)=>value===oldCorrect[i]));
  const publicErrors=cartesian([values,values,values]).filter(row=>pattern(row)!==pattern(correct));
  // Reuse existing receipts for corresponding choices in an open session. Further old
  // combinations still retain their own historical receipt when submitted by an old client.
  const receipts=new Map(publicErrors.slice(0,oldErrors.length).map((row,i)=>
    [pattern(row),Object.fromEntries(ids.map((id,j)=>[id,oldErrors[i][j]]))]));
  return {ids,choices,oldCorrect,fields,values,correct,receipts};
}
function clueEntries(level,shape){
  const byWorld={
    A:{role:'A',title:'Las tiras del jardinero',greenhouseClue:{kind:'strips',strips},
      text:'Tres tiras tienen una silueta recortada y tres marcas de luz. Se leen desde la muesca izquierda. '+
        strips.map(strip=>silhouettes[strip.shape]+': '+strip.pulses.join(', ')).join('. ')+'.'},
    B:{role:'B',title:'El cristal y las agujas del carril',greenhouseClue:{kind:'glass',shape,switches},
      text:'Una marca en el cristal dibuja una hoja con '+silhouettes[shape]+'. Junto al receptor, cada aguja lleva su propia leyenda. '+
        switches.map(row=>'Aguja '+row.position+': destello corto hacia la '+row.corto+', largo hacia la '+row.largo).join('. ')+'.'}
  };
  const seen=new Set();
  const evidence=level.evidence.map(entry=>{
    if(byWorld[entry.role]&&!seen.has(entry.role)){
      seen.add(entry.role);
      return byWorld[entry.role];
    }
    return {role:entry.role,title:'La vía del semillero',text:'Una cápsula espera en la vagoneta. El telégrafo une los dos bancos de trabajo.'};
  });
  for(const role of ['A','B'])if(!seen.has(role))evidence.push(byWorld[role]);
  return evidence;
}

export function greenhouseEdition(edition){
  const level=edition.levels[6],room=edition.levels[7].room,original=level.solution;
  const originalFields=level.controls.map(field=>field.id);
  if(!original||!originalFields.includes('exterior')||
      !(originalFields.includes('centro')||/planetario|esferas/i.test(level.title))||
      !['A','B'].every(role=>{
        const ids=level.contributions?.[role]?.controlIds;
        return Array.isArray(ids)&&ids.length>0&&ids.length<=2&&ids.every(id=>originalFields.includes(id)&&typeof original[id]==='string');
      })||!edition.rooms.some(row=>row[0]===room))return edition;
  // Pick the same leaf in every resumed session of the same authored edition.
  const seed=[...Object.keys(original).sort().map(id=>original[id]).join('|')].reduce((sum,char)=>sum+char.codePointAt(0),0);
  const {shape,pulses}=strips[seed%strips.length];
  const route=switches.map((row,i)=>row[pulses[i]]);
  const lamps=fieldGroup('pulso','Destello',pulseValues),points=fieldGroup('aguja','Aguja',switchValues);
  const idsA=lamps.map(field=>field.id),idsB=points.map(field=>field.id);
  const manifest={
    A:legacyGroup(level,'A',idsA,pulseValues,pulses),
    B:legacyGroup(level,'B',idsB,switchValues,route)
  };
  const contributions={
    A:{controlIds:idsA,objective:'Identifica la tira por la descripción del cristal y transmite sus tres destellos en orden.',
      feedback:'Comprueba el contorno de la tira y lee sus tres destellos desde la muesca izquierda.',
      success:'La lámpara ha emitido los tres destellos. La señal ha quedado registrada en el receptor.'},
    B:{controlIds:idsB,objective:'Describe la silueta del cristal. Cuando llegue la señal, usa la leyenda de cada aguja para encaminar la vagoneta.',
      feedback:'Vuelve a leer la señal y compara cada destello con la leyenda de la aguja que ocupa ese puesto.'}
  };
  const revised={...level,title:'El telégrafo del invernadero',sceneEncounter:'invernadero',room,
    brief:'Una vagoneta guarda la cápsula que falta en el semillero. El jardinero dejó una lámpara de señales en una casa y un receptor con tres agujas de vía en la otra.',
    evidence:clueEntries(level,shape),controls:[...lamps,...points],contributions,actions:[],requires:[],
    solution:Object.fromEntries([...idsA.map((id,i)=>[id,pulses[i]]),...idsB.map((id,i)=>[id,route[i]])]),
    greenhouseRule:{manifest,shape,pulses,route,oldRoom:level.room}};
  const rooms=edition.rooms.map(row=>row[0]===room?[row[0],row[1],Math.min(7,row[2]),...row.slice(3)]:row);
  const gallery=rooms.findIndex(row=>row[0]===edition.levels[5].room),garden=rooms.findIndex(row=>row[0]===room);
  if(gallery>=0&&garden>gallery)rooms.splice(gallery,0,rooms.splice(garden,1)[0]);
  return {...edition,levels:edition.levels.map((item,i)=>i===6?revised:item),rooms};
}

export function greenhouseReading(level,world,answers){
  if(!answers||typeof answers!=='object'||Array.isArray(answers)||
      Object.values(answers).some(value=>typeof value!=='string'||value.length>100))return null;
  const {ids,choices,oldCorrect,fields,values,correct,receipts}=level.greenhouseRule.manifest[world];
  if(keysOnly(answers,fields)){
    const row=fields.map(id=>normalize(answers[id]));
    if(row.some(value=>!values.includes(value)))return null;
    const key=pattern(row);
    return {correct:key===pattern(correct),fingerprint:receipts.get(key)||Object.fromEntries(fields.map((id,i)=>[id,row[i]]))};
  }
  if(!keysOnly(answers,ids))return null;
  const row=ids.map(id=>normalize(answers[id]));
  if(row.some((value,i)=>!choices[i].includes(value)))return null;
  return {correct:row.every((value,i)=>value===oldCorrect[i]),fingerprint:Object.fromEntries(ids.map((id,i)=>[id,row[i]]))};
}

export function greenhouseHint(level,tier,role,sent){
  if(tier==='open')return 'Busca el dibujo que enlaza el cristal del receptor con una tira de la lámpara.';
  if(tier==='second')return 'El orden de lectura importa dos veces. El primer destello se interpreta en la primera aguja, el segundo en la segunda y el tercero en la tercera.';
  if(tier!=='solution')return null;
  if(role==='A')return 'Pide una descripción del contorno del cristal. Busca ese mismo borde en tus tres tiras. Programa desde la muesca izquierda y transmite una sola secuencia de tres destellos.';
  if(role==='B'&&!sent)return 'Describe el contorno grabado en tu cristal. El receptor conservará los tres destellos cuando la otra casa transmita. Entonces podrás comparar cada destello con la leyenda de su aguja.';
  const {shape,pulses,route}=level.greenhouseRule;
  if(role==='B')return 'El receptor ha guardado la señal '+pulses.join(', ')+'. La leyenda de las agujas indica, en ese orden: '+route.join(', ')+'.';
  return 'La silueta tiene '+silhouettes[shape]+'. Su tira se lee '+pulses.join(', ')+'. '+(sent?
    'Para llevar la cápsula al semillero, ajusta las agujas en este orden: '+route.join(', ')+'.':
    'Transmite desde la casa habitada y pasa al receptor para interpretar cada destello.');
}
