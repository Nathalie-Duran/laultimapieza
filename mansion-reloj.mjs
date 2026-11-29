const numerals=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
const hourId='agujaHoras',minuteId='agujaMinutos';

function readPosition(input,minutes,numberedFace=false){
  const text=String(input??'').trim().toUpperCase();
  const roman=numerals.indexOf(text==='IIII'?'IV':text);
  if(roman>=0)return roman;
  const quantity=text.match(minutes?/(?:^|\s)(\d{1,2})\s*MIN(?:UTO)?S?\.?$/u:/(?:^|\s)(\d{1,2})\s*(?:H|HORA[S]?)\.?$/u);
  if(!quantity&&!/^\d{1,2}$/.test(text))return null;
  const value=Number(quantity?quantity[1]:text);
  if(!minutes||numberedFace&&!quantity)return value<=12?value%12:null;
  return value<60&&value%5===0?value/5:null;
}

function faceControl(field,solution){
  if(!Array.isArray(field.options)||!field.options.length)return null;
  const minutes=field.id===minuteId;
  // Some editions encode the numerals as 1..12 and others encode the actual minutes.
  const values=field.options.map(option=>String(option.value));
  const numberedFace=minutes&&values.every(value=>/^\d{1,2}$/.test(value)&&Number(value)<=12)&&
    values.some(value=>Number(value)%5!==0);
  const options=[];
  let observed=null;
  for(const option of field.options){
    const position=readPosition(option.label,minutes,numberedFace)??readPosition(option.value,minutes,numberedFace);
    if(position===null)return null;
    options.push({value:option.value,label:minutes?String(position*5).padStart(2,'0')+' min':numerals[position],clockPosition:position});
    if(String(option.value)===String(solution))observed=position;
  }
  if(observed===null||new Set(options.map(option=>option.clockPosition)).size!==options.length)return null;
  return {observed,field:{id:field.id,type:field.type,label:minutes?'Ajustar el minutero':'Ajustar la aguja de las horas',options}};
}

const hourReference='La marca ancha abarca un sector entre dos cifras. Su borde inicial está incluido. En sentido horario, ese sector termina justo antes de la cifra siguiente.';
const minuteReference='El arañazo estrecho sigue un radio desde el eje hasta una cifra del borde. Cuenta de cinco en cinco desde XII, que corresponde a cero minutos.';

export function clockEdition(edition){
  const level=edition.levels[3];
  if(level?.controls?.length!==2||!level.solution)return edition;
  const fields=new Map(level.controls.map(field=>[field.id,field]));
  if(!fields.has(hourId)||!fields.has(minuteId))return edition;
  const hours=faceControl(fields.get(hourId),level.solution[hourId]);
  const minutes=faceControl(fields.get(minuteId),level.solution[minuteId]);
  if(!hours||!minutes)return edition;

  const hourText='En el latón hay una huella de la aguja corta. Ocupa el sector que empieza en '+numerals[hours.observed]+' y termina justo antes de '+numerals[(hours.observed+1)%12]+', en sentido horario.';
  const minuteText='En el cristal hay un surco largo y recto. Parte del centro y su punta coincide con la cifra '+numerals[minutes.observed]+'.';
  const clues={
    A:{role:'A',title:'La huella en el latón',text:hourText,clockTrace:{hand:'hour',position:hours.observed}},
    B:{role:'B',title:'El surco en el cristal',text:minuteText,clockTrace:{hand:'minute',position:minutes.observed}}
  };
  // Notebook IDs are generated from the original array indexes. Keep every slot and role.
  const used=new Set();
  const evidence=level.evidence.map(entry=>{
    if(!Object.hasOwn(clues,entry.role))return {role:entry.role,title:'La caja del reloj',text:'Una inscripción del relojero identifica los dos materiales que conservan las huellas de las agujas.'};
    if(!used.has(entry.role)){used.add(entry.role);return clues[entry.role];}
    return entry.role==='A'?{role:'A',title:'El sector de la esfera',text:hourReference}:{role:'B',title:'Las divisiones del cristal',text:minuteReference};
  });
  for(const role of ['A','B'])if(!used.has(role))evidence.push(clues[role]);
  const contributions={
    A:{controlIds:[minuteId],objective:'Examina el latón y comunica qué sector conserva la huella de la aguja corta. Averigua a qué cifra apunta el surco del cristal y ajusta el minutero.',
      feedback:'Vuelve a la cifra que señala el surco del cristal. Cada intervalo desde XII añade cinco minutos.',
      success:'El minutero ha encajado en su marca.',
      solutionHint:hourText+' Comunica la primera cifra del sector. Para ajustar tu minutero, pide la cifra del cristal y cuenta intervalos de cinco minutos desde XII.'},
    B:{controlIds:[hourId],objective:'Examina el cristal y comunica a qué cifra apunta el surco largo. Averigua dónde empieza el sector marcado en la otra casa y ajusta la aguja de las horas.',
      feedback:'Sigue el sector de latón en sentido horario. La hora corresponde a su primera cifra.',
      success:'La aguja corta ha encajado en su sector.',
      solutionHint:minuteText+' Comunica esa cifra. Para ajustar tu aguja corta, pide la primera cifra del sector de latón.'}
  };
  const revised={...level,sceneEncounter:'reloj',title:'El reloj detenido',
    brief:'El reloj del estudio perdió las agujas. En una casa quedó una huella sobre el latón. En la otra, un surco en el cristal. Compara las dos marcas para volver a colocar cada aguja.',
    controls:level.controls.map(field=>field.id===hourId?hours.field:minutes.field),evidence,contributions};
  return {...edition,levels:edition.levels.map((item,i)=>i===3?revised:item),
    rooms:edition.rooms.map(room=>room[0]===level.room?[...room.slice(0,3),
      'Sobre el escritorio descansa un reloj sin agujas. Una marca ancha recorre parte de la esfera de latón.',
      'El cristal del reloj se ha conservado. Un surco estrecho parte del centro y llega al borde numerado.',...room.slice(5)]:room),
    hints:edition.hints.map((tiers,i)=>i===3?['Busca en qué material se conservó cada huella y dónde termina respecto a las cifras de la esfera.',
      'La aguja corta pertenece a la hora que comienza en la primera cifra del sector. Para leer la larga, cuenta intervalos de cinco minutos desde XII hasta la punta del surco.']:tiers),
    explanations:edition.explanations.map((text,i)=>i===3?'Ajusta la aguja corta a la cifra donde empieza el sector del latón. Para el minutero, sigue el surco del cristal hasta la cifra del borde y cuenta cinco minutos por intervalo desde XII.':text)};
}
