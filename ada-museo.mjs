const cabinets={
  reloj:{label:'Vitrina del reloj',supports:'dos apoyos',bars:'tres rayas',rasante:2,trasera:3},
  mapa:{label:'Vitrina del mapa',supports:'tres apoyos',bars:'dos rayas',rasante:3,trasera:2},
  farol:{label:'Vitrina del farol',supports:'dos apoyos',bars:'una raya',rasante:2,trasera:1}
};
const lights={frontal:'Luz frontal',rasante:'Luz rasante',trasera:'Luz desde el fondo'};
const catalog=[
  {id:'lente',name:'Lente de Fresnel',supports:'dos apoyos',bars:'tres rayas',receipt:'27'},
  {id:'brujula',name:'Brújula de caja',supports:'dos apoyos',bars:'una raya',receipt:'72'},
  {id:'octante',name:'Octante de latón',supports:'tres apoyos',bars:'dos rayas',receipt:'14'}
];
const receipts={
  '14':'«La escalera de servicio está inundada. Entregad la pieza en la sala de mapas, junto al barómetro».',
  '27':'«La linterna de la torre costera ha quedado a oscuras. Entregad la pieza al torrero antes de que llegue la próxima embarcación».',
  '72':'«Queda al cuidado del jefe de estación. El tren de socorro sale esta noche».'
};
const destinations={estacion:'Estación',faro:'Faro',mapas:'Sala de mapas'};
const keep=(message,judged=false)=>({changed:false,message,...(judged?{judged:true}:{})});
const changed=message=>({changed:true,message});
const own=(obj,k)=>typeof k==='string'&&Object.hasOwn(obj,k);
export function initial(){
  return {cabinet:null,light:'frontal',impressions:[],identified:false,opened:[],receipt:null,done:false};
}
function evidence(id,light){
  const c=cabinets[id];
  if(light==='rasante')return 'La luz roza el terciopelo. La montura dejó '+c.supports+'.';
  if(light==='trasera')return 'A contraluz aparecen '+c.bars+' en el reverso del precinto.';
  return 'De frente, el reflejo del cristal borra los contornos.';
}
function completeCast(s){
  return s.impressions.includes('reloj/rasante')&&s.impressions.includes('reloj/trasera');
}
export function view(s,role){
  const out={done:s.done,identified:s.identified,impressionReady:completeCast(s)};
  if(role==='A')return {...out,cabinets:Object.entries(cabinets).map(([id,c])=>({id,label:c.label})),
    lights:Object.entries(lights).map(([id,label])=>({id,label})),selected:s.cabinet,light:s.light,
    reading:s.cabinet?evidence(s.cabinet,s.light):null,
    surface:s.cabinet&&s.light!=='frontal'?{type:s.light,count:cabinets[s.cabinet][s.light]}:null,
    notes:s.impressions.map(key=>{const [id,light]=key.split('/');return cabinets[id].label+' · '+evidence(id,light);}),
    pages:s.identified?Object.keys(receipts):[],page:s.receipt,pageText:receipts[s.receipt]||null,
    destinations:s.identified?Object.entries(destinations).map(([id,label])=>({id,label})):[]};
  if(role==='B')return {...out,catalog:catalog.map(({id,name,supports,bars})=>({id,name,supports,bars})),
    receipt:s.identified?catalog[0].receipt:null};
  return {done:s.done};
}
export function move(s,role,{action,value}={}){
  if(s.done)return keep('El préstamo ya figura en el libro.');
  if(role==='A'){
    if(action==='vitrina'){
      if(!own(cabinets,value))return keep('Elige una de las vitrinas.');
      if(s.cabinet===value)return keep('Ya estás ante esa vitrina.');
      s.cabinet=value;s.light='frontal';return changed('Has acercado la lámpara a '+cabinets[value].label.toLowerCase()+'.');
    }
    if(action==='luz'){
      if(!s.cabinet||!own(lights,value))return keep('Acércate primero a una vitrina.');
      if(s.light===value)return keep(evidence(s.cabinet,value));
      s.light=value;
      const key=s.cabinet+'/'+value;
      if(value!=='frontal'&&!s.impressions.includes(key))s.impressions.push(key);
      return changed(evidence(s.cabinet,value));
    }
    if(action==='consultar'){
      if(!s.identified)return keep('Falta que el archivo identifique la pieza retirada.');
      if(!own(receipts,value))return keep('Elige un vale del talonario.');
      if(s.receipt===value)return keep(receipts[value]);
      s.receipt=value;if(!s.opened.includes(value))s.opened.push(value);
      return changed(receipts[value]);
    }
    if(action==='anotar'){
      if(!s.identified||!s.receipt)return keep('Consulta el número que te comunique el archivo.');
      if(!own(destinations,value))return keep('Selecciona el lugar de entrega.');
      if(s.receipt!=='27'||value!=='faro')return keep('El vale abierto y el lugar no corresponden al préstamo que identificó el archivo. Revisa la copia y su número.',true);
      s.done=true;return {...changed('Préstamo registrado. Ada envió la lente al faro para que el barco de socorro reconociera la costa.'),solved:true};
    }
  }
  if(role==='B'&&action==='identificar'){
    if(!completeCast(s))return keep('Faltan las dos lecturas de la vitrina que se abrió durante el apagón.');
    if(s.identified)return keep('La ficha ya está identificada. Comunica su vale al museo.');
    if(!catalog.some(item=>item.id===value))return keep('Escoge una ficha del archivo.');
    if(value!=='lente')return keep('La montura y el precinto deben coincidir a la vez. Pide las dos marcas al museo.',true);
    s.identified=true;return changed('Ficha localizada. Ya puedes abrir el número de vale que figura en su reverso.');
  }
  return keep('Esta maniobra corresponde al otro puesto.');
}
