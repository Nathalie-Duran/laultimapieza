const cells=Array.from({length:12},(_,i)=>'ABCD'[i%4]+(1+Math.floor(i/4)));
const normal=text=>String(text||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const asCell=value=>{
  const match=String(value||'').toUpperCase().match(/(?:^|\b)([A-D])[\s-]*([1-3])(?:$|\b)/);
  return match&&match[1]+match[2];
};
const isPin=mark=>/clavo|registro|pin\b|remache/i.test(mark.label||'')||mark.kind==='pin';
const same=(a,b)=>a.x===b.x&&a.y===b.y;
function shiftCell(cell,{x,y}){
  const col='ABCD'.indexOf(cell[0])+x,row=Number(cell[1])+y;
  return col>=0&&col<4&&row>=1&&row<=3?'ABCD'[col]+row:null;
}
const reverse=offset=>({x:-offset.x,y:-offset.y});
function offsetOf(value){
  const text=normal(value);
  const x=/izq|left|←|oeste/.test(text)?-1:/derech|dcha|right|→|este/.test(text)?1:0;
  const y=/arriba|subir|superior|up|↑|norte/.test(text)?-1:/abajo|bajar|inferior|down|↓|sur/.test(text)?1:0;
  return x||y||/centro|origen|sin (mover|ajuste|cambios?|desplaz)|conservar|inicial/.test(text)?{x,y}:null;
}
function offsetName({x,y}){
  return [x<0?'izquierda':x>0?'derecha':'',y<0?'arriba':y>0?'abajo':''].filter(Boolean).join(' y ')||'centro';
}
const offsets=[{x:0,y:0},{x:-1,y:0},{x:1,y:0},{x:0,y:-1},{x:0,y:1},
  {x:-1,y:-1},{x:1,y:-1},{x:-1,y:1},{x:1,y:1}];

function makeGrids(plate,copy,offset,missing){
  const list=entries=>entries.filter(mark=>asCell(mark.cell)&&typeof mark.label==='string')
    .map(mark=>({cell:asCell(mark.cell),label:mark.label.trim(),kind:isPin(mark)?'pin':'object'}));
  const a=list(plate.marks),b=list(copy.marks);
  const shifted=b.map(mark=>({...mark,cell:shiftCell(mark.cell,offset)}));
  const equivalent=(p,q)=>p.kind===q.kind&&p.cell===q.cell&&(p.kind==='pin'||normal(p.label)===normal(q.label));
  const differences=a.filter(mark=>!shifted.some(other=>equivalent(mark,other)));
  const valid=a.filter(mark=>mark.kind==='pin').length===2&&new Set(a.map(mark=>mark.cell)).size===a.length&&
    differences.length===1&&differences[0].kind==='object'&&differences[0].cell===missing&&
    shifted.length===a.length-1&&shifted.every(mark=>a.some(other=>equivalent(mark,other)));
  let reference=a;
  // A previous edition may have captions but incomplete geometry. Preserve its
  // approved movement and missing square, rebuilding only the physical registration.
  if(!valid){
    const fromCopy=reverse(offset);
    const free=cells.filter(cell=>cell!==missing&&shiftCell(cell,fromCopy));
    const take=preferred=>free.splice(free.includes(preferred)?free.indexOf(preferred):0,1)[0];
    const pins=a.filter(mark=>mark.kind==='pin');
    reference=[{kind:'pin',cell:take(pins[0]?.cell),label:'Clavo'},{kind:'pin',cell:take(pins[1]?.cell||free.at(-1)),label:'Clavo'}];
    const labels=[...new Set([...a.filter(mark=>mark.kind==='object').map(mark=>mark.label),'Retrato','Farol','Florero'])];
    const lost=a.find(mark=>mark.kind==='object'&&mark.cell===missing)?.label||labels[0];
    for(const label of labels.filter(label=>label!==lost).slice(0,2))
      reference.push({kind:'object',label,cell:take(a.find(mark=>mark.label===label)?.cell)});
    reference.push({kind:'object',cell:missing,label:lost});
  }
  const nails=reference.filter(mark=>mark.kind==='pin').sort((a,b)=>cells.indexOf(a.cell)-cells.indexOf(b.cell));
  const seen=new Map();
  reference=reference.map(mark=>{
    if(mark.kind==='pin'){
      const number=nails.indexOf(mark)+1;
      return {...mark,id:'clavo-'+number,label:'Clavo '+number};
    }
    const name=normal(mark.label).replace(/[^a-z\d]+/g,'-').replace(/^-|-$/g,'')||'pieza';
    const count=(seen.get(name)||0)+1;seen.set(name,count);
    return {...mark,id:'objeto-'+name+(count===1?'':'-'+count)};
  });
  const shiftedBack=reverse(offset);
  const alignedCopy=reference.filter(mark=>mark.cell!==missing).map(mark=>({...mark,cell:shiftCell(mark.cell,shiftedBack)}));
  const sortByCell=marks=>marks.sort((a,b)=>cells.indexOf(a.cell)-cells.indexOf(b.cell));
  return {A:sortByCell(reference),B:sortByCell(alignedCopy)};
}

export function platesEdition(edition){
  const level=edition.levels[5],grids=level.evidence.filter(entry=>entry.kind==='photo-grid'&&Array.isArray(entry.marks));
  const ref=grids.find(entry=>entry.role==='A'),copy=grids.find(entry=>entry.role==='B');
  const assigned=role=>level.contributions?.[role]?.controlIds?.[0];
  const move=level.controls.find(field=>field.id==='ajuste')||level.controls.find(field=>field.id===assigned('B'));
  const square=level.controls.find(field=>field.id==='casilla')||level.controls.find(field=>field.id===assigned('A'));
  if(!ref||!copy||level.controls.length!==2||!move||!square||move===square||!level.solution)return edition;
  const original=level.solution[move.id],originalSquare=level.solution[square.id];
  const choice=(move.options||[]).find(option=>option.value===original);
  const lost=asCell(originalSquare)||asCell(square.options?.find(option=>option.value===originalSquare)?.label);
  const refPins=ref.marks.filter(isPin).map(mark=>asCell(mark.cell)),copyPins=copy.marks.filter(isPin).map(mark=>asCell(mark.cell));
  const measured=copyPins.length===2&&refPins.length===2&&copyPins.every(Boolean)&&offsets.find(offset=>
    copyPins.every(cell=>refPins.includes(shiftCell(cell,offset))));
  const correct=offsetOf(choice?.label)||offsetOf(original)||measured;
  if(!correct||!lost)return edition;
  const marks=makeGrids(ref,copy,correct,lost);
  const title={A:'La placa de referencia',B:'La copia de vidrio'};
  function clue(role){
    const reading=marks[role].map(mark=>mark.label+' en '+mark.cell).join(', ');
    return {role,title:title[role],kind:'photo-grid',plateClue:{kind:role==='A'?'reference':'copy'},marks:marks[role],
      text:(role==='A'?'La placa está fija en la mesa. ':'La copia está en su posición de partida. ')+reading+'.'};
  }
  const evidence=level.evidence.map(entry=>entry===ref?clue('A'):entry===copy?clue('B'):
    {role:entry.role,title:'El marco de registro',text:'Las columnas A a D se leen de izquierda a derecha y las filas 1 a 3, de arriba abajo.'});
  const options=offsets.map(offset=>({value:offsetName(offset),offset,label:offset.x||offset.y?'Una casilla · '+offsetName(offset):'Posición inicial'}));
  const fields=level.controls.map(field=>field.id===move.id?{id:field.id,type:'select',label:'Posición de la copia',options}:
    {id:field.id,type:'select',label:'Casilla del objeto que falta',options:cells.map(cell=>({value:cell,label:cell}))});
  const originalMoves=Object.fromEntries((move.options||[]).map(option=>[option.value,offsetOf(option.label)||offsetOf(option.value)]).filter(entry=>entry[1]));
  originalMoves[original]=correct;
  const originalSquares=Object.fromEntries((square.options||[]).map(option=>[option.value,asCell(option.label)||asCell(option.value)]).filter(entry=>entry[1]));
  originalSquares[originalSquare]=lost;
  const oldActions=(level.actions||[]).filter(action=>/superpon|transparencia/i.test(action.id+' '+action.label));
  const oldIds=[...new Set([...oldActions.map(action=>action.id),...(level.requires||[]).filter(id=>/superpon|transparencia/i.test(id))])];
  const contributions={
    A:{controlIds:[square.id],objective:'Comunica las posiciones de ambos clavos. Cuando encajen, averigua qué objeto falta en la copia y señala su casilla.',
      feedback:'Compara los objetos de ambas placas ya alineadas, casilla por casilla.',
      success:'La ausencia ha quedado localizada en la placa de referencia.',
      solutionHint:'Da a la otra casa las coordenadas de tus dos clavos. Pide después las posiciones de los objetos que siguen en la copia alineada y elimina esas coincidencias de tu placa.'},
    B:{controlIds:[move.id],objective:'Ajusta tu copia hasta que coincidan los dos clavos y confirma la alineación. Después, describe a la otra casa los objetos que quedan.',
      feedback:'Comprueba ambos clavos. Los dos deben coincidir con las posiciones de la placa fija utilizando el mismo desplazamiento.',
      success:'Los dos clavos han encajado. Lee a la otra casa qué objetos siguen en la copia y en qué casillas están.',
      solutionHint:'Pide las coordenadas del clavo 1 de la referencia, compara columna y fila y desplaza todo el vidrio en ese sentido. Verifica también el clavo 2 antes de confirmar.'}
  };
  const revised={...level,title:'Las dos placas de vidrio',sceneEncounter:'placas',evidence,controls:fields,contributions,
    actions:(level.actions||[]).filter(action=>!oldIds.includes(action.id)),requires:(level.requires||[]).filter(id=>!oldIds.includes(id)),
    plateRule:{move:move.id,square:square.id,correct,lost,originalMoves,originalSquares,oldIds},
    brief:'Dos placas muestran la misma galería en momentos distintos. La copia se movió dentro de su marco. Los dos clavos permiten volver a colocarla en su sitio y descubrir qué objeto desapareció.'};
  return {...edition,levels:edition.levels.map((item,i)=>i===5?revised:item),
    rooms:edition.rooms.map(room=>room[0]===level.room?[...room.slice(0,3),
      'En la galería hay una mesa de luz con una placa fija. El marco lleva letras en el borde superior y números a un lado.',
      'La mesa de la galería conserva una copia de vidrio que puede moverse sobre el marco cuadriculado.',...room.slice(5)]:room),
    hints:edition.hints.map((pair,i)=>i===5?['Busca los dos clavos de registro. Permiten colocar ambos vidrios sobre la misma cuadrícula.',
      'El desplazamiento de un clavo debe servir también para el otro. Solo después tiene sentido comparar las posiciones de los objetos.']:pair),
    explanations:edition.explanations.map((text,i)=>i===5?'La copia debe quedar en la posición «'+offsetName(correct)+'». Con los clavos alineados, el objeto que figura solo en la referencia está en '+lost+'.':text)};
}

// Normalize both the public direction values and the original authenticated edition values.
export function plateReading(level,id,value){
  if(typeof value!=='string'||value.length>80)return null;
  const rule=level.plateRule,answer=value.trim();
  if(id===rule.square){
    const clean=answer.toUpperCase();
    const cell=cells.includes(clean)?clean:Object.hasOwn(rule.originalSquares,answer)?rule.originalSquares[answer]:null;
    const legacy=Object.keys(rule.originalSquares).find(key=>rule.originalSquares[key]===cell);
    return cell?{key:legacy||cell,correct:cell===rule.lost}:null;
  }
  if(id!==rule.move)return null;
  const option=level.controls.find(field=>field.id===id).options.find(item=>item.value===answer);
  const offset=option?.offset||(Object.hasOwn(rule.originalMoves,answer)?rule.originalMoves[answer]:null);
  if(!offset)return null;
  const legacy=Object.keys(rule.originalMoves).find(key=>same(rule.originalMoves[key],offset));
  return {key:legacy||offsetName(offset),correct:same(offset,rule.correct)};
}
