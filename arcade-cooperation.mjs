import {firstName} from './companion-invitations.mjs';
import {randomInt,randomUUID} from 'node:crypto';
import './web/motor-aventuras.js';
import {ApiError} from './auth-provider.mjs';
import {hasGameConsent,partnerScope} from './partner-api.mjs';
import {markRoomCooperation} from './valdemar-wallet.mjs';
import {recordAttempt,scoreFor} from './trial-scoring.mjs';
import {mansionArcadeCatalog} from './web/mansion-arcade-catalog.js';
import {adaHistoricReceipt} from './ada-progress.mjs';

const adaRooms=new Set([...mansionArcadeCatalog.map(game=>game.id),'parte']);

// The two inventories use different labels. Neither player receives the other half of the key.
const objects={
  archivo:['el sello ovalado','el sello de cobre','el sello de lacre'],
  relojero:['la rueda central','el piñón','la rueda de salida'],
  museo:['la luna de plata','el ancla de latón','el caballo de marfil'],
  cartas:['la hebilla','el cuaderno','el sobre'],
  jardin:['el rosal','los lirios','el aljibe'],
  espejo:['el reloj','el ancla','la luna'],
  luces:['la lámpara del muelle','la lámpara de punta','la lámpara del dique'],
  portulano:['la carta del istmo','la carta de la rada','la carta del cabo'],
  compases:['el compás de cobre','el compás de boj','el compás de hueso'],
  atraques:['la vela gris','el junco','la gabarra'],
  calcos:['el calco de lacre','el calco de cera','el calco de humo'],
  mareas:['el dibujo de la gaviota','el dibujo del ancla','el dibujo de la soga'],
  negativos:['el sobre Perla','el sobre Jade','el sobre Nácar'],
  bobina:['el trozo Hilo','el trozo Humo','el trozo Polvo'],
  focos:['el foco Alto','el foco Rojo','el foco Bajo'],
  guardarropa:['la gabardina','el chal','el sombrero'],
  domino:['la ficha de coral','la ficha de ébano','la ficha de olmo'],
  'tercera-silla':['la ficha de miel','la ficha azul','la ficha de hueso'],
  improntas:['el sello de loto','el sello de limo','el sello de junco'],
  vasijas:['la vasija de la garza','la vasija del pez','la vasija del junco'],
  sombras:['el relieve del ibis','el relieve del ojo','el relieve del remo'],
  balanza:['la pesa de jaspe','la pesa de jade','la pesa de pizarra'],
  lino:['la gasa','la cinta','la estera'],
  barca:['la tablilla de cedro','la tablilla de loto','la tablilla de cobre']
};
const marks=['círculo','triángulo','estrella'];
const drawers=['cajón superior','cajón central','cajón inferior'];
const conflict=()=>new ApiError(409,'La ronda en pareja ha cambiado. Vuelve a abrir su ficha.','ARCADE_ROUND_CHANGED');
const bit=role=>role==='A'?1:2;
const has=(mask,role)=>Boolean(mask&bit(role));

export async function arcadePair(store,billing,uid,caseId,scope){
  const row=await store.getCasePartner?.(uid,caseId,Date.now());
  if(!hasGameConsent(row)||row.status!=='accepted'||row.caseId!==caseId||!row.guestId||row.ownerId===row.guestId||
     (row.ownerId!==uid&&row.guestId!==uid)||partnerScope(row,uid)!==scope)return null;
  const other=row.ownerId===uid?row.guestId:row.ownerId;
  if(partnerScope(row,other)!=='editorial'){
    const membership=await billing?.membership(store,other,{readOnly:true});
    if(!membership?.seasonAccess?.availableCases?.includes(caseId))return null;
  }
  return {row,role:uid===row.ownerId?'A':'B'};
}

function preparation(station,variant,role){
  const pieces=objects[station],markFor=i=>(i+Math.floor(variant/3))%3,drawerFor=j=>(j+variant%3)%3;
  const options=labels=>labels.map((label,i)=>({id:String(i+1),label}));
  if(role==='A'){
    return {material:pieces.map((p,i)=>p+' lleva la marca '+marks[markFor(i)]+'.'),
      prompt:'Averigua con tu compañero en qué cajón se guarda '+pieces[0]+'.',
      options:options(drawers),answer:String(drawerFor(markFor(0))+1)};
  }
  return {material:marks.map((m,j)=>'La marca '+m+' indica el '+drawers[drawerFor(j)]+'.'),
    prompt:'Pregunta a tu compañero qué pieza abre el '+drawers[1]+'.',
    options:options(pieces),answer:String(pieces.findIndex((_,i)=>drawerFor(markFor(i))===1)+1)};
}
function phase(s){return s.solved?'solved':s.joined!==3?'waiting':s.prepared!==3?'prepare':'play';}
export function arcadePairView(pair){
  if(!pair)return null;
  const {row,role}=pair,otherRole=role==='A'?'B':'A',stations={};
  for(const [id,s] of Object.entries(row.progress.arcadeRounds||{})){
    if(!Object.hasOwn(objects,id))continue;
    const state={round:s.round,joined:has(s.joined,role),partnerJoined:has(s.joined,otherRole),
      prepared:has(s.prepared,role),partnerPrepared:has(s.prepared,otherRole),phase:phase(s)};
    if(state.phase==='prepare'){
      const {material,prompt,options}=preparation(id,s.variant,role);
      state.card={material,prompt,options};
    }
    stations[id]=state;
  }
  const view={partnerId:row.id,partnerName:firstName(role==='A'?row.guestName:row.ownerName)||'Tu compañero',role,stations};
  if(row.caseId===1){
    view.workshops={};
    for(const [id,run] of Object.entries(row.progress.adaStations||{})){
      if(!adaRooms.has(id)||!run)continue;
      const solved=run.solved===true;
      view.workshops[id]={joined:has(run.joined,role),partnerJoined:has(run.joined,otherRole),
        phase:solved?'solved':run.joined===3?'playing':'waiting',solved};
    }
  }
  return view;
}
function newRound(previous,role){
  return {round:randomUUID(),variant:previous?(previous.variant+1)%9:randomInt(9),joined:bit(role),prepared:0,solved:false,initial:!previous};
}

export function roomScore(data,scope,caseId,id,attempt,correct,cooperative=false){
  const entries=data.valdemarSeasonOne?.[scope]?.entries||[];
  const legacySolved=caseId===1?adaHistoricReceipt(data,scope,id)
    :entries.some(e=>e?.kind==='seasonArcade'&&e.id===caseId+'/'+id);
  const meta={legacySolved,mode:cooperative?'duo':'solo',cooperative};
  return attempt==null?scoreFor(data,scope,caseId,'room/'+id,meta):recordAttempt(data,scope,caseId,'room/'+id,attempt,correct,meta);
}

export async function playArcadePair({store,pair,input,caseId,validate,normalize,award,recordFinding,prize}){
  const {coop,id}=input;
  if(!pair||!coop||typeof coop!=='object'||coop.partnerId!==pair.row.id)throw conflict();
  const {row,role}=pair,rounds=row.progress.arcadeRounds||{},s=rounds[id],flag=bit(role);
  if(coop.op!=='join'&&(!s||coop.round!==s.round))throw conflict();
  let correct,awarded,score,changed=false;
  switch(coop.op){
    case 'join':
      if(s&&coop.round!==s.round&&(coop.round!=null||!s.initial))throw conflict();
      if(!s){if(coop.round!=null)throw conflict();rounds[id]=newRound(null,role);changed=true;}
      else if(!s.solved&&!has(s.joined,role)){s.joined|=flag;changed=true;}
      break;
    case 'leave':
      if(!s.solved&&has(s.joined,role)){
        s.joined&=~flag;s.prepared=0;s.initial=false;s.round=randomUUID();changed=true;
      }
      break;
    case 'replay':
      if(!s.solved)throw conflict();
      rounds[id]=newRound(s,role);changed=true;break;
    case 'prepare':
      if(s.joined!==3||s.solved)throw conflict();
      correct=globalThis.MotorAventuras.evaluarPrueba({tipo:'seleccion',respuesta:preparation(id,s.variant,role).answer},coop.answer);
      if(normalize&&!correct&&!has(s.prepared,role)&&['1','2','3'].includes(coop.answer)){
        const member=role==='A'?row.ownerId:row.guestId,scope=partnerScope(row,member),data=await store.getMemberData(member);
        score=roomScore(data,scope,caseId,id,['prepare',role,s.variant,coop.answer],false,true);
        if(score.changed)await store.saveMemberData(member,data);
      }
      if(correct&&!has(s.prepared,role)){s.prepared|=flag;changed=true;}
      break;
    case 'solve':
      if(s.solved){
        const member=role==='A'?row.ownerId:row.guestId;
        if(recordFinding){
          for(const who of [row.ownerId,row.guestId].sort()){
            const scope=partnerScope(row,who),data=await store.getMemberData(who);
            if(recordFinding(data,scope,id,undefined,true))await store.saveMemberData(who,data);
          }
        }
        return {coop:arcadePairView(pair),correct:true,awarded:0,...(normalize?{score:roomScore(await store.getMemberData(member),partnerScope(row,member),caseId,id,null,true,true)}:{})};
      }
      if(phase(s)!=='play')throw conflict();
      correct=validate(id,input.attempt);awarded=0;
      {
        if(!normalize&&!correct)break;
        const answer=normalize?.(id,input.attempt);
        if(answer===null)break;
        const actor=role==='A'?row.ownerId:row.guestId;
        for(const member of correct?[row.ownerId,row.guestId].sort():[actor]){
          const scope=partnerScope(row,member),data=await store.getMemberData(member);
          const receipt=normalize?roomScore(data,scope,caseId,id,answer,correct,true):null;
          const fresh=correct&&award?.(data,scope,id,prize);
          const found=correct&&recordFinding?.(data,scope,id,undefined,true);
          const cooperation=correct&&markRoomCooperation(data,scope,caseId,id);
          if(fresh||found||cooperation||receipt?.changed)await store.saveMemberData(member,data);
          if(member===actor){if(fresh)awarded=prize;score=receipt;}
        }
        if(correct){s.solved=true;changed=true;}
      }
      break;
    default:throw new ApiError(400,'Acción de sala en pareja desconocida.');
  }
  if(changed){row.progress.arcadeRounds=rounds;await store.savePartner(row);}
  return {coop:arcadePairView(pair),...(score?{score}:{}),...(correct!==undefined?{correct}:{}),...(awarded!==undefined?{awarded}:{})};
}
