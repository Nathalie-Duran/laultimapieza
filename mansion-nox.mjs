import {ApiError} from './auth-provider.mjs';

const tracks = {
  alfeizar:['Alféizar','Dos regueros de barro nacen en el alféizar y se internan en el salón. Los dedos impresos miran hacia dentro.'],
  cortina:['Cortina','Un hilo del bajo se ha enganchado a una astilla. En el polvo hay marcas pequeñas, casi tapadas por la tela.'],
  rejilla:['Rejilla','También hay surcos junto al hierro. La chapa tintinea con cada corriente. Desde aquí es difícil saber si pasó el gato o si las marcas son del herraje.'],
  banco:['Banco bajo','La hendidura termina bajo el asiento. Hay pelo negro prendido en la pata que da a la ventana; junto a la pata que da a la puerta, las telarañas siguen enteras.']
};
const equipment = {
  'nox-bajar-cortina':['curtain',true], 'nox-recoger-cortina':['curtain',false],
  'nox-calzar-rejilla':['wedge',true], 'nox-retirar-cuna':['wedge',false],
  'nox-extender-manta':['blanket',true], 'nox-enrollar-manta':['blanket',false],
  'nox-entrada-ventana':['entry','ventana'], 'nox-entrada-puerta':['entry','puerta']
};
const report = {
  tela:'Una ráfaga roza la cortina. Nox sigue la tela con la nariz. Cuando tintinea el hierro, retrocede sin tocarlo. Cuéntale a la otra casa qué ruido evitó.',
  espera:'Nox se queda en el alféizar con la cola pegada al cuerpo. Espera a que la otra casa confirme por dónde llegaba al banco.',
  cortina:'Nox baja del alféizar. En el tramo descubierto se queda inmóvil y vuelve a esconderse. Mira qué podría darle cobijo entre la ventana y el banco.',
  rejilla:'Avanza bajo la tela. Un golpe metálico lo hace pegar un salto y vuelve a la ventana. La rejilla se mueve con el aire.',
  manta:'Llega al banco y olfatea el suelo desnudo. Se queda de pie, con las patas recogidas y el lomo en tensión.',
  entrada:'Nox rodea el banco, pero la manta le corta el acceso por donde intenta entrar. Pregunta en qué pata del banco se engancharon los pelos.',
  sigue:'Los pasos se acercan. Las dos casas conservan su parte del hallazgo.'
};
const fresh=()=>({heard:false,inspected:[],trail:[],confirmed:false,curtain:false,wedge:false,blanket:false,entry:null,reaction:null,traceReport:null});
function progress(state,session){
  const pairId=session?.pairId??null;
  if((state.nox?.pairId??null)!==pairId)return {...fresh(),pairId};
  return state.nox||fresh();
}
const stay=(message,correct=false)=>({changed:false,correct,message});
const change=message=>({changed:true,correct:true,message});

export function isNoxMission(episodeTitle,quest){
  return quest?.id==='nox'&&episodeTitle?.trim().toLocaleLowerCase('es')==='el secreto de los dos mundos';
}
export function noxAlbum(state){
  return {id:'nox',title:'El refugio de Nox',image:'/mansion-nox-refugio-A.webp',imageAlt:'El rincón del salón donde Nox encontró refugio.',text:state.nox?.finished
    ?'Nox se acurrucó bajo el banco. Al hacer sitio con la pata sacó de una grieta la llave que Ada había perdido en el salón.'
    :'Nox encontró cobijo en el salón. La llave de esta misión ya figura en el cuaderno.'};
}
export function noxMission(quest,state,role,session){
  const available=state.current>=quest.min, s=progress(state,session);
  const result={id:quest.id,kind:'nox-refugio',title:'Un refugio para Nox',room:quest.room,available,completed:state.missions.includes(quest.id),
    brief:available?'Nox ronda el salón sin atreverse a quedarse. En una casa aún se le oye. En la otra, el polvo conserva dos rastros posibles hasta el banco.':'Se abre al llegar a la prueba '+quest.min+'.',
    reward:1,controls:[],evidence:[],actions:[]};
  if(!available||result.completed)return result;
  result.nox={heard:s.heard,confirmed:s.confirmed};
  if(role!=='B')result.nox.A={curtain:s.curtain,wedge:s.wedge,blanket:s.blanket,entry:s.entry,
    observation:s.heard?report.tela:null,behavior:report[s.reaction]||null};
  if(role!=='A')result.nox.B={places:Object.entries(tracks).map(([id,[title,text]])=>({id,title,...(s.inspected.includes(id)?{text}:{})})),
    trail:[...s.trail],feedback:s.traceReport};
  return result;
}

// Only the authenticated house can fill its own half. Shared flags acknowledge
// progress without sending the other house's private observations or settings.
export function noxMove(state,role,input,session) {
  const world=input.world??role;
  if(!['A','B'].includes(world)||(role!=='solo'&&role!==world))throw new ApiError(403,'Ese puesto de Nox pertenece a la otra casa.');
  if(state.missions.includes('nox'))return stay('La llave del refugio ya está anotada.',true);
  const s=structuredClone(progress(state,session));
  if(role!=='solo'&&session?.uid&&(world==='B'&&s.heardBy?.uid===session.uid||world==='A'&&s.confirmedBy?.uid===session.uid))
    throw new ApiError(403,'El otro puesto corresponde a tu compañero de partida.');
  function save(message) { state.nox=s;return change(message); }
  if(input.op==='solve'){
    if(world!=='A')throw new ApiError(403,'El gato está en el salón de la casa habitada.');
    if(input.answers?.refugio!=='esperar')return stay('Acércate al salón y observa cómo reacciona Nox al refugio.');
    if(!s.heard)return stay('Escucha primero a Nox junto al alféizar.');
    const reaction=!s.confirmed?'espera':!s.curtain?'cortina':!s.wedge?'rejilla':!s.blanket?'manta':s.entry!=='ventana'?'entrada':null;
    if(reaction){
      if(s.reaction===reaction)return stay(report[reaction],true);
      s.reaction=reaction;return save(report[reaction]);
    }
    s.finished=true;s.finishedBy={world,uid:session?.uid??null};state.nox=s;state.missions.push('nox');
    return {...change(noxAlbum(state).text),mission:'nox',missionReward:1};
  }
  if(input.op!=='act')throw new ApiError(400,'Elige una maniobra del salón.');
  const action=input.action;
  if(action==='nox-escuchar'||Object.hasOwn(equipment,action)){
    if(world!=='A')throw new ApiError(403,'Esa maniobra se hace en la casa habitada.');
    if(action==='nox-escuchar'){
      if(s.heard)return stay(report.tela,true);
      s.heard=true;s.heardBy={world,uid:session?.uid??null};return save(report.tela);
    }
    const [property,value]=equipment[action];
    if(property==='entry'&&!s.blanket)return stay('Extiende primero la manta bajo el banco.');
    if(s[property]===value)return stay('Ese ajuste ya está colocado.',true);
    s[property]=value;s.reaction=null;
    if(property==='blanket'&&!value)s.entry=null;
    return save('El salón conserva tu ajuste.');
  }
  if(world!=='B')throw new ApiError(403,'Los rastros están en la casa abandonada.');
  if(!['nox-examinar','nox-trazar','nox-borrar','nox-confirmar'].includes(action))throw new ApiError(400,'Esa maniobra no figura en el salón.');
  if(s.confirmed)return stay('El recorrido ya está confirmado. Comunica por qué lado entraba Nox bajo el banco.',true);
  if(action==='nox-examinar'||action==='nox-trazar'){
    const id=input.place;
    if(typeof id!=='string'||!Object.hasOwn(tracks,id))throw new ApiError(400,'Ese punto no está en el salón.');
    if(action==='nox-examinar'){
      if(s.inspected.includes(id))return stay(tracks[id][1],true);
      s.inspected.push(id);return save(tracks[id][1]);
    }
    if(!s.inspected.includes(id))return stay('Examina primero ese rastro.');
    if(s.trail.includes(id))return stay('Ya has marcado ese punto.',true);
    if(s.trail.length>=3)return stay('El rastro ya tiene tres puntos. Puedes borrarlo y volver a trazarlo.');
    s.trail.push(id);s.traceReport=null;return save('Huella anotada.');
  }
  if(action==='nox-borrar'){
    if(!s.trail.length)return stay('El recorrido ya está en blanco.',true);
    s.trail=[];s.traceReport=null;return save('Puedes trazar otro recorrido.');
  }
  if(s.inspected.length!==4)return stay('Examina los cuatro puntos para poder distinguir los dos rastros.');
  if(!s.heard)return stay('Falta escuchar al gato en la casa habitada. Pide a esa casa que te describa su reacción.');
  if(s.trail.length!==3)return stay('Marca tres puntos del recorrido, desde la entrada hasta el cobijo.');
  if(s.trail.join('/')!=='alfeizar/cortina/banco'){
    const note='El recorrido no encaja. Comprueba dónde empieza el barro y pide a la otra casa que te diga qué sonido evitó Nox.';
    if(s.traceReport===note)return stay(note);
    s.traceReport=note;return save(note);
  }
  s.confirmed=true;s.confirmedBy={world,uid:session?.uid??null};s.traceReport='El rastro llega al banco. Comunica a la casa habitada por qué lado debe dejar libre la entrada.';
  if(s.reaction==='espera')s.reaction=null;
  return save(s.traceReport);
}
