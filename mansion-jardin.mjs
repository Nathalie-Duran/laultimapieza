import {ApiError} from './auth-provider.mjs';

// The ribbon follows the wood, so the names used by the two gardeners deliberately differ.
const buds=[
  {id:'horquilla',name:'Horquilla abierta',label:'naranjo',branch:'pozo'},
  {id:'espolon',name:'Espolón corto',label:'limonero',branch:'muro'},
  {id:'codo',name:'Codo bajo',label:'cidro',branch:'senda'}
];
const labels=[
  {id:'cidro',name:'Etiqueta del cidro'},
  {id:'limonero',name:'Etiqueta del limonero'},
  {id:'naranjo',name:'Etiqueta del naranjo'}
];
const limbs=[
  {id:'senda',name:'Rama de la senda',scar:'Una sola media luna bien cerrada, sin puntadas. Del último tallo cuelga un fruto de piel rugosa.'},
  {id:'pozo',name:'Rama del pozo',scar:'Una cicatriz recta con dos pequeñas marcas de atadura. En el extremo, dos frutos casi redondos.'},
  {id:'muro',name:'Rama del muro',scar:'Dos medias lunas unidas por tres puntos. Junto a la costura hay un fruto ovalado con una punta marcada.'}
];
const target=buds.find(b=>b.label==='limonero');
const still=(message,correct=false)=>({changed:false,correct,message});
const done=message=>({changed:true,correct:true,message});
const worldScope=(role,session)=>role==='solo'?'solo':'pareja:'+(session?.pairId??'partida');
function experiment(state,role,session){
  const scope=worldScope(role,session);
  return state.graftGarden?.scope===scope?state.graftGarden:{scope,revision:0,point:null,inspected:null,confirmed:false};
}
function assertAccount(p,world,role,session){
  if(role==='solo'||!session?.uid)return;
  if((world==='A'&&p.observer===session.uid)||(world==='B'&&p.planter===session.uid))
    throw new ApiError(403,'El otro puesto corresponde a tu compañero de partida.');
}
export function isGraftMission(mission){
  return mission?.id==='jardin'&&mission.title?.trim().toLocaleLowerCase('es')==='el jardín de los injertos';
}
export function graftAlbum(mission,state){
  if(!state.graftGarden?.finished)return mission.album;
  return {...mission.album,id:mission.id,title:'La etiqueta del limonero',
    text:'La cinta del espolón corto apareció en la rama del muro. Bajo ella se veían las tres puntadas de la jardinera. La etiqueta del limonero vuelve a su sitio; en el cordel de repuesto estaba la llave del jardín.'};
}
export function graftView(mission,state,role,session){
  const available=state.current>=(mission.min??0),completed=state.missions.includes(mission.id);
  const view={id:mission.id,title:mission.title,room:mission.room,available,completed,reward:1,
    brief:available?'La jardinera volvió una sola vez a ver si uno de sus injertos había prendido. Tres etiquetas se soltaron. Seguid la misma rama a través de los años y devolvedle su nombre.':'Se abre al llegar a la prueba '+mission.min+'.',
    controls:[],evidence:[],actions:[]};
  if(!available||completed)return view;
  const p=experiment(state,role,session),bud=buds.find(b=>b.id===p.point);
  const houses={};
  if(role!=='B')houses.A={buds:buds.map(({id,name,label})=>({id,name,tag:labels.find(l=>l.id===label).name})),labels,point:p.point};
  if(role!=='A')houses.B={branches:limbs.map(({id,name,scar})=>({id,name,ribbon:id===bud?.branch,
    ...(p.inspected===id?{scar}: {})})),inspected:p.inspected,
    memory:'En el dorso de una maceta se conserva la nota de su última visita: «Volví por la costura de las dos medias lunas. Los tres puntos seguían allí».'};
  view.graft={revision:p.revision,confirmed:p.confirmed,houses};
  return view;
}
export function playGraft(mission,state,role,input,session){
  const world=input.world??role;
  if(!['A','B'].includes(world)||!['A','B','solo'].includes(role)||(role!=='solo'&&role!==world))
    throw new ApiError(403,'Ese árbol pertenece a la otra casa.');
  if(state.missions.includes(mission.id))return still('La etiqueta del limonero ya figura en el álbum.',true);
  if(state.current<(mission.min??0))throw new ApiError(409,'El jardín aún está cerrado.');
  if(input.op!=='act')return still('Trabajad con la cinta y las cicatrices antes de devolver la etiqueta.');
  const actions={'jardin-atar':'A','jardin-examinar':'B','jardin-confirmar':'B','jardin-etiquetar':'A'};
  if(!Object.hasOwn(actions,input.action))throw new ApiError(400,'Escoge una maniobra del jardín.');
  if(world!==actions[input.action])throw new ApiError(403,'Ese trabajo corresponde al árbol de la otra época.');
  const p=experiment(state,role,session);
  assertAccount(p,world,role,session);
  if(input.revision!==p.revision)return still('La cinta ha cambiado de sitio. Revisa el árbol antes de continuar.');
  function save(fields,message){
    state.graftGarden={...p,...fields};
    return done(message);
  }
  if(input.action==='jardin-atar'){
    if(!buds.some(b=>b.id===input.point))throw new ApiError(400,'Elige un nudo del árbol joven.');
    if(p.confirmed)return still('El injerto está localizado. La cinta lo señala hasta que coloques su etiqueta.',true);
    if(input.point===p.point)return still('La cinta ya rodea ese nudo. Puedes cambiarla de sitio.',true);
    return save({point:input.point,revision:p.revision+1,inspected:null,planter:session?.uid??null},
      'La cinta queda atada. Di a la otra casa qué nudo has marcado y pregúntale dónde reaparece.');
  }
  if(input.action==='jardin-etiquetar'){
    if(!p.confirmed)return still('Espera a que la otra casa reconozca y confirme la costura en la rama marcada.');
    if(!labels.some(l=>l.id===input.label))throw new ApiError(400,'Elige una de las etiquetas de la libreta.');
    if(input.label!==target.label)return {...still('Esa etiqueta corresponde a otro nudo de la libreta. Comprueba dónde ataste la cinta en el último ensayo.'),adjudicated:true,trialAnswer:{label:input.label}};
    state.graftGarden={...p,finished:true};
    state.missions.push(mission.id);
    return {...done(graftAlbum(mission,state).text),mission:mission.id,missionReward:1,trialAnswer:{label:input.label}};
  }
  const limb=limbs.find(l=>l.id===input.branch);
  if(!limb)throw new ApiError(400,'Escoge una rama del árbol adulto.');
  if(p.confirmed)return still('La costura ya está confirmada. Comunica el resultado a la otra casa.',true);
  if(!p.point)return still('La cinta aún no ha llegado. Pide a la otra casa que la ate a un nudo.');
  if(input.action==='jardin-examinar'){
    if(p.inspected===limb.id)return still(limb.scar,true);
    return save({inspected:limb.id,observer:session?.uid??null},limb.scar);
  }
  if(p.inspected!==limb.id)return still('Examina primero la corteza de esa rama.');
  const marked=buds.find(b=>b.id===p.point).branch;
  if(limb.id!==marked)return still('La cinta no rodea esta rama. Pide a la otra casa que cambie de nudo y sigue el nuevo ensayo.');
  if(limb.id!==target.branch)return still('La cicatriz bajo la cinta no coincide con la nota de la jardinera. Describe lo que viste y ensayad otro nudo.');
  return save({confirmed:true,observer:session?.uid??null},'Reconoces la costura de la última visita. Avisa a la otra casa de que conserve el nudo de este ensayo y consulte su libreta.');
}
