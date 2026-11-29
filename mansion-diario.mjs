import {ApiError} from './auth-provider.mjs';

const orientations = [
  {value:'superior-izquierda',label:'Esquina superior izquierda',marks:['luna','estrella','rombo']},
  {value:'superior-derecha',label:'Esquina superior derecha',marks:['rombo','estrella','luna']},
  {value:'inferior-derecha',label:'Esquina inferior derecha',marks:['estrella','rombo','luna']},
  {value:'inferior-izquierda',label:'Esquina inferior izquierda',marks:['rombo','luna','estrella']}
];
const tearPosition='inferior-derecha';
const rows=[
  {label:'Primera línea',cells:[
    {value:'r1-a',mark:'luna',label:'La luz'},{value:'r1-b',mark:'estrella',label:'La voz'},{value:'r1-c',mark:'rombo',label:'La sombra'}]},
  {label:'Segunda línea',cells:[
    {value:'r2-a',mark:'rombo',label:'viene'},{value:'r2-b',mark:'luna',label:'vuelve'},{value:'r2-c',mark:'estrella',label:'se acerca'}]},
  {label:'Tercera línea',cells:[
    {value:'r3-a',mark:'estrella',label:'del patio'},{value:'r3-b',mark:'rombo',label:'del pozo'},{value:'r3-c',mark:'luna',label:'del norte'}]}
];
const correctMarks=orientations.find(item=>item.value===tearPosition).marks;
const fragments=rows.map((row,index)=>row.cells.find(cell=>cell.mark===correctMarks[index]));
const reading=fragments.map(cell=>cell.label).join(' ')+'.';
const same=(message,correct=false)=>({changed:false,correct,message});

export function isAdaDiary(mission){
  return mission.id==='diario' && mission.title?.trim().toLocaleLowerCase('es')==='el diario de ada';
}
function scope(role,session){return role==='solo'?'solo':'pareja:'+(session?.pairId??'partida');}
function current(state,role,session){
  return state.adaDiary?.scope===scope(role,session)?state.adaDiary:null;
}
export function diaryView(mission,state,role,session){
  const page=current(state,role,session);
  const fixed=page?.orientation===tearPosition;
  const houses={};
  if(role!=='B')houses.A={angles:orientations,...(fixed?{fixedOrientation:tearPosition,fixedMarks:correctMarks}:{})};
  if(role!=='A')houses.B={tear:'Una fibra levantada engancha el borde inferior con el derecho. El desgarro está en la esquina inferior derecha.',rows};
  return {id:mission.id,title:mission.title,room:mission.room,available:true,completed:state.missions.includes(mission.id),reward:1,
    brief:'Al arrancar una página del diario, la tinta se quedó en el secante. Una casa conserva la hoja perforada y la otra, el margen rasgado. Reunid los dos para recuperar la frase de Ada.',
    controls:[],actions:[],evidence:[],diary:{fixed,houses,...(state.adaDiary?.restored?{reading}:{})}};
}
export function diaryAlbum(mission,state){
  return state.adaDiary?.restored?{...mission.album,text:'Entre el secante y el margen reaparece la anotación de Ada. «'+reading+'»'}:mission.album;
}
export function playDiary(mission,state,role,input,session){
  const world=input.world??role;
  if(!['A','B'].includes(world)||role!=='solo'&&world!==role)throw new ApiError(403,'Ese objeto pertenece a la otra casa.');
  if(state.missions.includes(mission.id))return same('El diario ya figura en el álbum.',true);
  if(input.op!=='act')return same('El margen se recupera con el secante de una casa y el folio de la otra.');
  const page=current(state,role,session);
  if(input.action==='diario-fijar'){
    if(world!=='A')throw new ApiError(403,'La hoja de papel secante está en la casa habitada.');
    if(page?.orientation===tearPosition)return same('El secante ya está fijado. Comunica las tres marcas en orden.',true);
    if(!orientations.some(angle=>angle.value===input.orientation))throw new ApiError(400,'Escoge una de las cuatro orientaciones.');
    if(input.orientation!==tearPosition)return same('El borde de las hojas queda escalonado. Pide a la otra casa que localice la esquina rasgada.');
    state.adaDiary={scope:scope(role,session),orientation:tearPosition,alignedBy:session?.uid??null};
    return {changed:true,correct:true,message:'Los bordes encajan. Lee las tres ventanas de arriba abajo para que en la otra casa puedan recomponer la anotación.'};
  }
  if(input.action!=='diario-descifrar')throw new ApiError(400,'Ese movimiento no corresponde al diario.');
  if(world!=='B')throw new ApiError(403,'El folio de tres líneas está en la casa abandonada.');
  if(!page||page.orientation!==tearPosition)return same('El secante todavía se mueve. Describe el desgarro a la casa habitada.');
  if(role!=='solo'&&session?.uid&&page.alignedBy===session.uid)throw new ApiError(403,'La otra persona debe leer el folio en su puesto.');
  const chosen=input.fragments;
  if(!Array.isArray(chosen)||chosen.length!==rows.length||!rows.every((row,i)=>row.cells.some(cell=>cell.value===chosen[i])))
    return same('Escoge un fragmento válido de cada línea del folio.');
  if(!fragments.every((cell,i)=>cell.value===chosen[i]))
    return {...same('La lectura no coincide con las ventanas. Compara cada línea con la marca comunicada desde el secante.'),adjudicated:true,trialAnswer:{fragments:chosen}};
  state.adaDiary={...page,restored:true,readBy:session?.uid??null};
  state.missions.push(mission.id);
  return {changed:true,correct:true,trialAnswer:{fragments:chosen},mission:mission.id,missionReward:1,message:'Ada escribió «'+reading+'». Al separar las hojas cae una llave.'};
}
