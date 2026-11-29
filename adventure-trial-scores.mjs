import {scoreFor,recordAttempt} from './trial-scoring.mjs';
import {partnerScope} from './partner-api.mjs';
import {mansionTrialCompleted} from './mansion-route.mjs';

export function hourTrialMeta(stage,pair){
  const testimony=Boolean(stage?.materials?.some(m=>m.kind==='testimony'));
  const skill=stage?.instrument?'Habilidad':stage?.mode==='order'||stage?.mode==='multi'||stage?.corroboration?'Inteligencia':testimony?'Empatía':'Observación';
  return {skill,mode:pair?'duo':'solo',testimony,cooperative:Boolean(pair)};
}

function previouslySolved(personal,key){
  const [type,item]=key.split('/');
  if(type==='hour')return (personal?.hourStep||0)>=Number(item)||Boolean(personal?.choice && personal.choice!=='mansion-sealed');
  if(type==='mansion')return mansionTrialCompleted(personal,Number(item));
  if(type==='mansion-mission')return personal?.mansion?.missions?.includes(item)===true;
  return type==='deduction'&&personal?.deduced===true;
}

export function adventureScore(data,scope,caseId,key,meta={}){
  const personal=data.valdemarCaseProgress?.[scope]?.[caseId];
  return scoreFor(data,scope,caseId,key,{...meta,legacySolved:previouslySolved(personal,key)});
}

// Called inside the locked game transaction before changing the players' saved
// checkpoints. A new partner may already have finished a trial independently.
export async function saveAdventureAttempt({store,uid,scope,data,pair,caseId,key,answer,correct,meta={},selfPreviouslySolved,priorCheck,deferSoloSave=false}){
  const members=pair&&correct?[pair.ownerId,pair.guestId].sort():[uid];
  let own;
  for(const member of members){
    const memberScope=pair?partnerScope(pair,member):scope;
    const person=member===uid?data:await store.getMemberData(member);
    const record=person.valdemarCaseProgress?.[memberScope]?.[caseId];
    const legacySolved=member===uid&&selfPreviouslySolved!==undefined?selfPreviouslySolved:
      priorCheck?priorCheck(record):previouslySolved(record,key);
    const score=recordAttempt(person,memberScope,caseId,key,answer,correct,{...meta,legacySolved});
    if(score.changed && (pair || !deferSoloSave))await store.saveMemberData(member,person);
    if(member===uid)own=score;
  }
  return own;
}

