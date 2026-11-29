import {ApiError} from './auth-provider.mjs';

// These correspondences stay on the server. A has the other half of the
// hinge seal and the receipt book; B has the envelopes and their edge marks.
const windows = [
  {id:'rejilla',label:'La mirilla de rejilla',notch:2,seal:'El corte del lacre muestra dos puntas de una estrella. No se ve ningún diente de llave.',trace:'Una raya larga y dos puntos debajo.',receipt:'azul'},
  {id:'oval',label:'La mirilla ovalada',notch:3,seal:'El lacre se partió junto al diente de una llave dibujada. La grieta atraviesa medio círculo por su único arañazo.',trace:'Dos rayas cortas sobre un solo punto.',receipt:'pardo'},
  {id:'cuadrada',label:'La mirilla cuadrada',notch:1,seal:'La cera conserva un borde liso y tres incisiones. El emblema parece el extremo de una pluma.',trace:'Un arco abierto con una raya en medio.',receipt:'gris'}
];
const original=windows[1];
const stops=[{id:1,label:'Primera muesca'},{id:2,label:'Segunda muesca'},{id:3,label:'Tercera muesca'}];
const receipts=[
  {id:'gris',label:'Resguardo de papel gris',mark:'Un arco abierto con una raya en medio.'},
  {id:'azul',label:'Resguardo de papel azul',mark:'Una raya larga y dos puntos debajo.'},
  {id:'pardo',label:'Resguardo de papel pardo',mark:'Dos rayas cortas sobre un solo punto.'}
];
const owners={'puerta-subir':'A','puerta-bajar':'A','puerta-devolver':'A','puerta-cotejar':'A','puerta-mirar':'B','puerta-cargar':'B'};
const unchanged=(message,correct=false)=>({changed:false,correct,message});
const scopeOf=(role,session)=>role==='solo'?'solo':'pareja:'+(session?.pairId??'partida');
function validateRole(role){
  if(!['A','B','solo'].includes(role))throw new ApiError(403,'Ese puesto no tiene acceso al montacartas.');
}
function getRun(state,scope){
  return state.doorPostRuns?.[scope]??{revision:0,phase:'at-base',notch:0,inspected:[],parcel:null};
}
export function isDoorMission(mission){
  return mission?.id==='puerta'&&mission.title?.trim().toLocaleLowerCase('es')==='la habitación oculta';
}
export function doorAlbum(mission,state){
  if(!state.doorPostOpened)return mission.album;
  return {...mission.album,id:mission.id,title:'El resguardo del montacartas',
    text:'Las dos llaves van cosidas al papel. Entre ellas, con la letra de Ada, se lee: «Elías, ayer oí mi voz en la radio antes de abrir la boca. Por eso te escribo por aquí. Mira la fotografía. Guardo una llave para cada niño. Si uno vuelve solo, pídele que espere al otro. Ada».'};
}
export function doorView(mission,state,role,session){
  validateRole(role);
  const available=state.current>=(mission.min??0),completed=state.missions.includes(mission.id);
  const view={id:mission.id,title:mission.title,room:mission.room,available,completed,reward:2,
    brief:available?'Detrás del listón hay un montacartas para cartas. Del lado del pupitre asoma media marca de lacre. Al otro lado del muro quedaron tres sobres. Uno lleva allí desde la víspera de la tormenta. ¿Qué quiso enviar Ada por este conducto?':'Se abre al llegar a la prueba '+mission.min+'.',
    controls:[],evidence:[],actions:[]};
  if(!available||completed)return view;
  const run=getRun(state,scopeOf(role,session)),houses={};
  if(role!=='B'){
    houses.A={stops,receipts,stub:'En la bisagra queda medio sello: el ojo redondo de una llave tiene un solo arañazo justo en el corte. A la otra mitad le falta ese ojo y debe quedarle el diente.',
      parcel:run.phase==='at-desk'?{label:'Envío en el pupitre'}:null};
  }
  if(role!=='A'){
    houses.B={note:'Las envolturas se pegaron a las mirillas. Mira primero el lacre y el trazo. Al deslizar un sobre al otro lado solo se verá el anverso. Comunica las marcas al puesto del torno.',
      loaded:run.parcel!==null,windows:windows.map(slot=>{
        const inspected=run.inspected.includes(slot.id);
        return {id:slot.id,label:slot.label,aligned:slot.notch===run.notch,inspected,
          ...(inspected?{seal:slot.seal,trace:slot.trace}:{})};
      })};
  }
  view.door={revision:run.revision,phase:run.phase,notch:run.notch,houses};
  return view;
}

export function playDoor(mission,state,role,input,session){
  validateRole(role);
  const world=input.world??role;
  if(!['A','B'].includes(world)||(role!=='solo'&&role!==world))throw new ApiError(403,'Ese mando pertenece a la otra casa.');
  if(state.missions.includes(mission.id))return unchanged('El recuerdo de la habitación ya está guardado.',true);
  if(state.current<(mission.min??0))throw new ApiError(409,'La habitación oculta aún está cerrada.');
  if(input.op!=='act')return unchanged('Seguid el envío con el torno, las mirillas y el libro de resguardos.');
  if(!Object.hasOwn(owners,input.action))throw new ApiError(400,'Elige una maniobra del montacartas.');
  if(owners[input.action]!==world)throw new ApiError(403,'Ese trabajo corresponde al otro puesto.');
  const scope=scopeOf(role,session),run=getRun(state,scope),other=world==='A'?'operatorB':'operatorA';
  if(role!=='solo'&&session?.uid&&run[other]===session.uid)throw new ApiError(403,'El otro puesto corresponde a tu compañero de partida.');
  if(input.revision!==run.revision)return unchanged('El montacartas ha cambiado. Vuelve a mirar la posición de la cabina.');
  function save(fields,message){
    const operator=role!=='solo'&&session?.uid?{['operator'+world]:session.uid}:{};
    state.doorPostRuns={...state.doorPostRuns,[scope]:{...run,...fields,...operator,revision:run.revision+1}};
    return {changed:true,correct:true,message};
  }
  switch(input.action){
    case 'puerta-subir':{
      if(!stops.some(stop=>stop.id===input.notch))throw new ApiError(400,'Elige una de las tres muescas del torno.');
      if(run.parcel)return unchanged('La cabina lleva un envío. Bájalo al pupitre o devuelve el que ya has recibido.');
      if(run.notch===input.notch)return unchanged('La cabina ya está en esa muesca.',true);
      return save({phase:'at-window',notch:input.notch},'El trinquete ha encajado. Pide a la otra casa que mire qué ventana tiene delante de la cabina.');
    }
    case 'puerta-mirar':{
      const slot=windows.find(item=>item.id===input.window);
      if(!slot)throw new ApiError(400,'Escoge una mirilla de la pared.');
      if(run.inspected.includes(slot.id))return unchanged(slot.seal+' '+slot.trace,true);
      return save({inspected:[...run.inspected,slot.id]},slot.seal+' '+slot.trace);
    }
    case 'puerta-cargar':{
      const slot=windows.find(item=>item.id===input.window);
      if(!slot)throw new ApiError(400,'Escoge la ventana desde la que vas a cargar.');
      if(run.parcel)return unchanged('Ya hay un envío en la cabina. Avisa al puesto del torno.');
      if(run.phase!=='at-window'||slot.notch!==run.notch)return unchanged('La cabina no está frente a esa mirilla. Pide otra muesca al puesto del torno.');
      if(!run.inspected.includes(slot.id))return unchanged('Mira el lacre y lee el trazo antes de deslizar el sobre.');
      return save({phase:'in-transit',parcel:slot.id},'El sobre se ha deslizado al fondo de la cabina. Comunica su trazo y avisa de que ya pueden bajarlo.');
    }
    case 'puerta-bajar':
      if(run.phase==='at-desk'||run.phase==='at-base')return unchanged('La cabina ya descansa junto al pupitre.',true);
      return run.parcel?
        save({phase:'at-desk',notch:0},'El envío está en el pupitre. Coteja en el libro el trazo que han leído en la otra casa.'):
        save({phase:'at-base',notch:0},'La cabina vacía vuelve al pupitre.');
    case 'puerta-devolver':
      if(run.phase!=='at-desk'||!run.parcel)return unchanged('Para devolver un envío primero tiene que llegar al pupitre.');
      return save({phase:'at-base',notch:0,parcel:null},'Has devuelto el sobre a su ventana. La cabina vacía queda lista para probar otra altura.');
    case 'puerta-cotejar':{
      if(!receipts.some(item=>item.id===input.receipt))throw new ApiError(400,'Elige un resguardo del libro.');
      if(run.phase!=='at-desk'||!run.parcel)return unchanged('Aún falta recibir el envío en el pupitre.');
      if(run.parcel!==original.id)return {...unchanged('Al acercar la solapa, su lacre no encaja en la bisagra. Devuelve el sobre y describe al otro puesto el borde que buscáis.'),adjudicated:true,trialAnswer:{receipt:input.receipt}};
      if(input.receipt!==original.receipt)return {...unchanged('El lacre encaja, pero el trazo del resguardo no coincide. Pide que te describan las marcas distinguiendo su número y su posición.'),adjudicated:true,trialAnswer:{receipt:input.receipt}};
      save({phase:'complete'},'');
      state.doorPostOpened=true;
      state.missions.push(mission.id);
      return {changed:true,correct:true,message:doorAlbum(mission,state).text,mission:mission.id,missionReward:2,trialAnswer:{receipt:input.receipt}};
    }
  }
}
