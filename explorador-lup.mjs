import {createHash} from 'node:crypto';
import {ApiError} from './auth-provider.mjs';
import {partnerScope} from './partner-api.mjs';
import {competitiveSpecimen} from './explorer-challenge-deck.mjs';

const reward=10;
const fail=(status,message)=>{throw new ApiError(status,message,'EXPLORER');};
function choices(values,id,kind){
  return values.map(label=>({label,value:createHash('sha256').update(id+'|'+kind+'|'+label).digest('hex').slice(0,16)}));
}
const order=items=>[...items].sort((a,b)=>a.value.localeCompare(b.value));
export function explorerCollection(data,scope){
  const records=data.valdemarCaseProgress?.[scope] || {};
  const entries=Object.values(records).map(record=>record?.explorerLup?.discovery).filter(Boolean)
    .sort((a,b)=>b.at-a.at || a.caseId-b.caseId);
  return {entries,total:entries.length,points:entries.length*reward};
}

function discoveryCard(story,at=Date.now()){
  const def=story.explorador;
  return {caseId:story.id,caseTitle:story.title,category:def.category,name:def.names[0],
    location:def.location,description:def.description,at,points:reward};
}

// The active case pair and its member slots are already locked by valdemarRequest.
// Both submissions and any new collection entries commit in that same transaction.
async function explorerDuel({store,uid,data,scope,story,pair,input,method}){
  if(![pair.ownerId,pair.guestId].includes(uid)||!pair.guestId||pair.ownerId===pair.guestId)
    fail(403,'Este duelo pertenece a otra pareja.');
  const role=uid===pair.ownerId?'A':'B';
  const members={A:pair.ownerId,B:pair.guestId};
  const [owner,guest]=await Promise.all([store.getProfile?.(pair.ownerId),store.getProfile?.(pair.guestId)]);
  const names={A:owner?.name||pair.ownerName||'Jugador A',B:guest?.name||pair.guestName||'Jugador B'};
  const match=pair.progress.explorerMatch||{examined:{},submissions:{}};
  const submissions=match.submissions;
  const specimen=competitiveSpecimen(story.id,role);
  if(!specimen)fail(503,'La ficha de este duelo todavía no está disponible.');
  const key=pair.id+'|'+story.id+'|'+role;
  const identities=choices(specimen.names,key,'name');
  const evidence=choices(specimen.signs,key,'sign');
  let awarded=0;
  const finished=()=>Boolean(submissions.A&&submissions.B);
  function view(){
    const complete=finished();
    const duel={role,state:complete?'finished':submissions[role]?'waiting':'open',
      participants:['A','B'].map(side=>({role:side,name:names[side],submitted:Boolean(submissions[side])}))};
    const base={caseId:story.id,partnerId:pair.id,reward,awarded,points:explorerCollection(data,scope).points,duel};
    if(complete){
      const score=answer=>Number(answer.identification)+Number(answer.evidence);
      const scores={A:score(submissions.A),B:score(submissions.B)};
      const own=submissions[role];
      duel.result={scores,winner:scores.A===scores.B?null:scores.A>scores.B?'A':'B',
        own:{identification:own.identification,evidence:own.evidence}};
      const card=data.valdemarCaseProgress?.[scope]?.[story.id]?.explorerLup?.discovery;
      return {...base,...(card?{discovery:card}:{})};
    }
    if(submissions[role])return base;
    if(!match.examined[role])return {...base,examined:false};
    return {...base,examined:true,location:specimen.location,category:specimen.category,prompt:specimen.prompt,
      image:specimen.image,imageAlt:specimen.imageAlt,clues:[{role,text:specimen.clue}],
      names:order(identities),signs:order(evidence)};
  }
  if(method==='GET')return view();
  if(!['examine','identify'].includes(input?.op))fail(400,'Elige una acción del duelo.');
  // Duplicate submits (including a changed answer) only reread the recorded decision.
  if(submissions[role])return view();
  if(input.op==='examine'){
    if(!match.examined[role]){
      match.examined[role]=true;
      pair.progress.explorerMatch=match;
      await store.savePartner(pair);
    }
    return view();
  }
  if(!match.examined[role])fail(409,'Examina tu ficha antes de registrar la respuesta.');
  if(!identities.some(option=>option.value===input.name)||!evidence.some(option=>option.value===input.sign))
    fail(400,'Selecciona una respuesta y una observación de tu propia ficha.');
  submissions[role]={identification:input.name===identities[0].value,evidence:input.sign===evidence[0].value};
  if(finished()){
    const at=Date.now();
    for(const side of ['A','B']){
      if(!submissions[side].identification||!submissions[side].evidence)continue;
      const target=members[side],memberScope=partnerScope(pair,target);
      const person=target===uid?data:await store.getMemberData(target);
      const cases=(person.valdemarCaseProgress||={})[memberScope]||={};
      const personal=(cases[story.id]||={}).explorerLup||={};
      if(personal.discovery)continue;
      personal.discovery=discoveryCard(story,at);
      await store.saveMemberData(target,person);
      if(target===uid)awarded=reward;
    }
  }
  pair.progress.explorerMatch=match;
  await store.savePartner(pair);
  return view();
}

// Samples describe optional observations in the current edition. They never contain campaign clues.
export async function explorerCase({store,uid,scope,data,story,record,role,mode,waiting,pair,input,method}){
  if(!mode||waiting)fail(409,'Entra en la partida para examinar la muestra. En pareja, ambos debéis haber confirmado la modalidad.');
  const def=story?.explorador;
  if(!def || !Array.isArray(def.names) || def.names.length<3 || !def.signs?.A || !def.signs?.B)fail(503,'La ficha de campo todavía no está disponible.');
  const id=story.id;
  const mansion=id===1 && record?.mansionEdition==='mansion';
  const stage=mansion?record.mansion?.current||1:(record?.choice?5:(record?.hourStep||0)+1);
  const threshold=mansion?(def.mansionStage||def.stage):def.stage;
  const previous=data.valdemarCaseProgress?.[scope]?.[id]?.explorerLup || {};
  const discovery=previous.discovery;
  const base={caseId:id,partnerId:pair?.id||null,reward,points:explorerCollection(data,scope).points};
  if(discovery&&!pair)return {...base,discovery,awarded:0};
  if(stage<threshold){
    if(method==='POST')fail(409,'Aún no has llegado al lugar de este hallazgo.');
    return {...base,locked:true,stage:threshold};
  }
  if(pair)return explorerDuel({store,uid,data,scope,story,pair,input,method});
  const viewRoles=role?[role]:['A','B'];
  const names=choices(def.names,id,'name');
  const signs=viewRoles.flatMap(r=>choices(def.signs[r],id,'sign'));
  const evidenceChoices=order([...new Map(signs.map(option=>[option.value,option])).values()]);
  const examined=previous.examined || [];
  const context=role?'editorial-'+role:'solo';
  const ready=examined.includes(context);
  const view=shown=>({...base,examined:shown,location:def.location,category:def.category,
    ...(shown?{clues:viewRoles.map(r=>({role:r,text:def.clues[r]})),names:order(names),signs:evidenceChoices}:{})});
  if(method==='GET')return view(ready);
  if(!['examine','identify'].includes(input?.op))fail(400,'Elige si quieres examinar la muestra o comprobar su identificación.');
  const persist=async state=>{
    const cases=(data.valdemarCaseProgress ||= {})[scope] ||= {};
    (cases[id] ||= {}).explorerLup=state;
    await store.saveMemberData(uid,data);
  };
  if(input.op==='examine'){
    if(!ready)await persist({...previous,examined:[context]});
    return view(true);
  }
  if(!ready)fail(409,'Examina primero la muestra en esta partida.');
  const correctSigns=viewRoles.map(r=>choices(def.signs[r],id,'sign')[0].value);
  if(input.name!==names[0].value || !correctSigns.includes(input.sign))
    return {...view(true),correct:false,message:'La identificación y el rasgo elegido deben coincidir con lo que has observado.'};
  const result=discoveryCard(story);
  await persist({discovery:result});
  return {...base,points:base.points+reward,discovery:result,correct:true,awarded:reward};
}
