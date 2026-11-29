const lamps={izquierda:'Muesca izquierda',centro:'Muesca central',derecha:'Muesca derecha'};
const readings={izquierda:-2,centro:0,derecha:2};
const settings=[
  {id:'bajo',name:'Tope bajo',span:2},
  {id:'oblicuo',name:'Tope oblicuo',span:4},
  {id:'alto',name:'Tope alto',span:6}
];
const shutters={hoja:'Postigo de la hoja',roseta:'Postigo de la roseta',luna:'Postigo de la luna'};
const keep=(message,judged=false)=>({changed:false,message,...(judged?{judged:true}:{})});
const changed=message=>({changed:true,message});
const own=(obj,k)=>typeof k==='string'&&Object.hasOwn(obj,k);
export function initial(){
  return {lamp:null,measured:{},aligned:false,done:false};
}
const ready=s=>Object.hasOwn(s.measured,'izquierda')&&Object.hasOwn(s.measured,'derecha');
export function view(s,role){
  const common={lamp:s.lamp,ready:ready(s),aligned:s.aligned,done:s.done};
  if(role==='A')return {...common,notches:Object.entries(lamps).map(([id,label])=>({id,label})),
    measured:Object.keys(s.measured),settings:settings.map(item=>({...item}))};
  if(role==='B')return {...common,reading:s.lamp!==null?readings[s.lamp]:null,series:{...s.measured},
    projection:s.aligned?'El disco de luz ilumina un relieve circular con seis pétalos alrededor de un punto.':null,
    shutters:Object.entries(shutters).map(([id,label])=>({id,label}))};
  return {done:s.done};
}
export function move(s,role,{action,value}={}){
  if(s.done)return keep('El espejo ya devuelve la señal de Ada.');
  if(role==='A'&&action==='emitir'){
    if(s.aligned)return keep('El espejo está fijado. La otra casa puede seguir el haz.');
    if(!own(lamps,value))return keep('Escoge una muesca del carro de la lámpara.');
    if(s.lamp===value)return keep('La lámpara ya ocupa esa muesca.');
    s.lamp=value;return changed('Lámpara en la '+lamps[value].toLowerCase()+'. La otra casa puede medir la mancha en la pantalla.');
  }
  if(role==='B'&&action==='medir'){
    if(!s.lamp)return keep('Pide a la otra casa que mueva la lámpara hasta una muesca.');
    if(value!==s.lamp)return keep('La lámpara ha cambiado de lugar. Lee la nueva posición antes de anotarla.');
    if(Object.hasOwn(s.measured,value))return keep('Esta posición ya figura en el registro.');
    s.measured[value]=readings[value];return changed('Queda registrada la posición del reflejo.');
  }
  if(role==='A'&&action==='inclinar'){
    if(s.aligned)return keep('El espejo ya está sujeto en su tope.');
    if(!ready(s))return keep('Falta medir el reflejo con la lámpara en cada extremo.');
    if(!settings.some(item=>item.id===value))return keep('Elige un tope del bastidor.');
    if(value!=='oblicuo')return keep('El haz roza el marco de la ventana. Usa la separación entre las dos lecturas extremas para elegir el tope.',true);
    s.aligned=true;return changed('El marco deja pasar el haz. En la otra casa aparecerá el relieve de un postigo.');
  }
  if(role==='B'&&action==='abrir'){
    if(!s.aligned)return keep('El haz todavía se pierde en el marco. Falta fijar el espejo.');
    if(!own(shutters,value))return keep('Escoge un postigo de la galería.');
    if(value!=='roseta')return keep('El cierre sigue frío. Busca el relieve que el haz dibuja en la pantalla.',true);
    s.done=true;return {...changed('La roseta se abre. El destello atraviesa la galería y alcanza la ventana donde Ada esperaba una respuesta.'),solved:true};
  }
  return keep('Esta maniobra pertenece al otro puesto.');
}
