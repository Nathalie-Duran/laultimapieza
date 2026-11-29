const outer='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const inner='MURCIELAGOBDFHJKNPQSTVWXYZ';
const punches=[
  {name:'La garza',letter:'H'}, {name:'El farol de dos ventanas',letter:'D'}, {name:'La llave corta',letter:'U'}
];
const packets=[
  {id:'sobre-onda',label:'Sobre de borde ondulado',description:'El pliego cruje al tocarlo: es papel verjurado. Lo cierra una hebra de hilo azul.'},
  {id:'sobre-cerco',label:'Sobre con cerco de agua',description:'En el borde se distinguen los hilos cruzados del lino. El pespunte conserva el azul en la cara interior.'},
  {id:'sobre-canto',label:'Sobre de canto gastado',description:'La trama deja ver que el pliego es de lino. La costura bajo la solapa es de hilo verde.'}
];
const solution={outer:'R',inner:'D',order:'LINO AZUL',packet:'sobre-cerco',place:'ATRIL'};
const offset=(outer.indexOf(solution.outer)-inner.indexOf(solution.inner)+26)%26;
const encode=text=>Array.from(text,char=>char===' '?' ':outer[(inner.indexOf(char)+offset)%26]).join('');
const normalize=value=>typeof value==='string'&&value.length<=32
  ?value.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/\s+/g,' '):'';
const route={examinar:'B',girar:'A',fijar:'A',anotar:'A',abrir:'B',recuperar:'A'};
const no=(message,judged=false)=>({changed:false,message,...(judged?{judged:true}:{})});
const yes=message=>({changed:true,message});
const ending='Bajo el atril aparece la lista de quienes seguían en el ala norte. Durante el apagón, Ada la escondió allí para que, al evacuar el ala, nadie quedara atrás.';

export function initial(){
  return {reading:false,turn:0,fixed:false,noted:false,opened:false,finished:false};
}
export function view(state,role){
  if(role!=='A'&&role!=='B')return {};
  if(state.finished)return {finished:true,ending};
  const shared={reading:state.reading,fixed:state.fixed,noted:state.noted,opened:state.opened};
  if(role==='A')return {...shared,outer,inner,turn:state.turn,punches:punches.map(item=>({...item})),
    ...(state.noted?{recorded:solution.order}:{})};
  return {...shared,...(state.reading?{rubbing:{motif:'Un farol de dos ventanas',index:'R',cipher:encode(solution.order)}}:{}),
    ...(state.noted?{packets:packets.map(item=>({...item}))}:{}),
    ...(state.opened?{slip:{text:'«Quien haya quedado en el ala norte está en mi lista. Durante el apagón la escondí bajo el…»',cipher:encode(solution.place)}}:{})};
}
export function move(state,role,input){
  const action=input?.action,value=input?.value;
  if(!Object.hasOwn(route,action)||route[action]!==role)return no('Esa maniobra corresponde al otro puesto del archivo.');
  if(state.finished)return no('La nota de Ada ya está recuperada.');
  switch(action){
    case 'examinar':
      if(value!=='pliego')return no('Escoge el pliego lacrado.');
      if(state.reading)return no('La impresión de la filigrana ya está visible.');
      state.reading=true;return yes('La luz deja ver la huella que cruza el lacre.');
    case 'girar':
      if(state.fixed)return no('El perno retiene el alfabeto en la posición fijada.');
      if(!Number.isInteger(value)||value<0||value>=26)return no('Elige una posición del disco.');
      if(state.turn===value)return no('El aro ya ocupa esa posición.');
      state.turn=value;return yes('El aro interior ha girado hasta el nuevo encaje.');
    case 'fijar':
      if(state.fixed)return no('El perno ya está asentado.');
      if(!state.reading)return no('Queda por examinar el pliego de la otra casa.');
      if(state.turn!==offset)return no('El perno no entra. Contrasta la letra del pliego con el punzón que corresponde a su figura.',true);
      state.fixed=true;return yes('El perno encaja. El disco ya sirve para leer ambos pliegos.');
    case 'anotar':
      if(state.noted)return no('La lectura del primer pliego ya está anotada.');
      if(!state.fixed)return no('Ajusta y fija el aro antes de anotar la lectura.');
      if(normalize(value)!==solution.order)return no('Esa lectura deja sin sentido la marca del sobre. Lee cada letra del aro exterior en el interior y conserva el espacio.',true);
      state.noted=true;return yes('La lectura tiene sentido. Comunica las dos palabras a quien custodia los sobres.');
    case 'abrir':
      if(state.opened)return no('El segundo pliego ya está abierto.');
      if(!state.noted)return no('Espera a que la otra casa descifre las dos palabras del primer pliego.');
      if(!packets.some(p=>p.id===value))return no('Examina los sobres que conserva el archivo.');
      if(value!==solution.packet)return no('Este sobre pertenece a otra serie. Compara tanto el soporte como el color del hilo con la lectura del disco.',true);
      state.opened=true;return yes('La costura cede. Ya puedes leer la nota que hay bajo la solapa.');
    case 'recuperar':
      if(!state.opened)return no('Aún falta localizar y abrir el segundo sobre.');
      if(normalize(value)!==solution.place)return no('La palabra no completa el escondite de la nota. Revisa los cinco signos del segundo pliego en el disco.',true);
      state.finished=true;return {changed:true,judged:true,solved:true,message:ending};
  }
}
