import {missionFor,useInventory,inspectInventory} from './expedition.mjs';
import {getFieldInstrument} from './field-instruments.mjs';
import {scoreFor} from './trial-scoring.mjs';
import {saveAdventureAttempt,hourTrialMeta} from './adventure-trial-scores.mjs';
import {confirmedFailure} from './trial-errors.mjs';

const assignment={key:'inventory/assignment',skill:'Intuición',solved:r=>Boolean(r?.missionPrize)};
const instrument={key:'instrument',skill:'Habilidad',solved:r=>r?.fieldToolSolved===true};
const pairMatch=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===2&&b.length===2&&a.every(id=>b.includes(id));
function field(index,link){
  return {key:'inventory/field/'+index,skill:'Observación',solved:r=>r?.inventory?.[index]?.links?.some(ids=>pairMatch(ids,link.items))===true};
}
function witness(id){
  return {key:'inventory/witness/'+id,skill:'Empatía',solved:r=>r?.hotelInventory?.witnesses?.includes(id)===true};
}
function fullReading(definition,value){
  if(typeof value!=='string')return false;
  const answer=value.trim();
  switch(definition?.kind){
    case 'lock':return /^\d{4}$/.test(answer);
    case 'circuit':return /^[01]{3}$/.test(answer);
    case 'lamp':return /^\p{L}{3}$/u.test(answer);
    case 'strata':{
      const parts=answer.toLowerCase().split('-');
      return parts.length===3&&parts.every(p=>definition.symbols.some(([value])=>value===p));
    }
    default:return false;
  }
}

export function decorateInventory(inventory,story,data,scope){
  if(!inventory)return inventory;
  const personal=data.valdemarCaseProgress?.[scope]?.[story.id];
  const score=trial=>scoreFor(data,scope,story.id,trial.key,{skill:trial.skill,legacySolved:trial.solved(personal)});
  for(const room of inventory.rooms||[]){
    if(room.instrument)room.instrumentScore=score(instrument);
    if(room.assignment)room.assignment.score=score(assignment);
    if(room.fieldNote)room.fieldNote.score=score(field(room.index,story.hour.stages[room.index].fieldLink));
  }
  if(story.hour?.hotel)inventory.witnessScores=Object.fromEntries((story.hour.hotel.witnesses||[]).map(w=>[w.id,score(witness(w.id))]));
  return inventory;
}

export async function adjudicateInventory({story,record,input,role,data,scope,pair,uid,store,save}){
  const {operation,index}=input, stage=story.hour?.stages?.[index];
  const task=missionFor(story);
  const note=stage?.fieldLink?field(index,stage.fieldLink):null;
  const witnessTrial=operation==='hotel-testimony'&&story.hour?.hotel?.witnesses?.some(w=>w.id===input.witness)?witness(input.witness):null;
  const preexisting=new Map([assignment,note,instrument,witnessTrial].filter(Boolean).map(t=>[t.key,t.solved(record)]));
  let changed=false,trialScore;
  const submit=async(trial,answer,correct)=>{
    trialScore=await saveAdventureAttempt({store,uid,scope,data,pair,caseId:story.id,key:trial.key,answer,correct,
      meta:{skill:trial.skill},priorCheck:trial.solved,...(!pair?{selfPreviouslySolved:preexisting.get(trial.key)}:{}),deferSoloSave:changed});
  };
  try{
    changed=useInventory(story,record,role,input);
  }catch(error){
    if(error.confirmedAnswer!==undefined&&['hotel-operate','hotel-archive'].includes(operation)){
      trialScore=await saveAdventureAttempt({store,uid,scope,data,pair,caseId:story.id,key:'hour/'+(index+1),
        answer:{operation,desk:input.desk,value:error.confirmedAnswer},correct:false,meta:hourTrialMeta(stage,pair)});
    }else if(error.status===422&&witnessTrial){
      await submit(witnessTrial,input.object,false);
    }else if(error.status===422&&operation==='instrument'&&fullReading(getFieldInstrument(story.id,story.fieldTool),input.answer)){
      await submit(instrument,input.answer.trim().toLocaleUpperCase('es'),false);
    }else throw error;
    return confirmedFailure(error,trialScore);
  }

  if(operation==='instrument'&&!preexisting.get(instrument.key)&&instrument.solved(record)){
    await submit(instrument,input.answer.trim().toLocaleUpperCase('es'),true);
  }
  if(witnessTrial&&!preexisting.get(witnessTrial.key)&&witnessTrial.solved(record))await submit(witnessTrial,input.object,true);
  // A shared archive can finish later, when the second player's collection validates an existing link.
  if(!preexisting.get(assignment.key)&&assignment.solved(record))await submit(assignment,task.sources.map(s=>s.id).sort(),true);
  if(operation==='combine'){
    const answer=[...input.items].sort();
    const matchesNote=note&&pairMatch(answer,stage.fieldLink.items);
    const matchesTask=task?.index===index&&pairMatch(answer,task.sources.map(s=>s.id));
    if(matchesNote&&!preexisting.get(note.key))await submit(note,answer,true);
    if(!matchesNote&&!matchesTask){
      const pending={field:note&&!note.solved(record)?note:null,assignment:task?.index===index&&!assignment.solved(record)?assignment:null};
      const selected=(input.trial==='assignment'?pending.assignment:pending.field)||pending.field||pending.assignment;
      if(selected)await submit(selected,answer,false);
    }
  }
  if(changed)await save();
  return {inventory:decorateInventory(inspectInventory(story,record,role),story,data,scope),...(trialScore?{trialScore}:{})};
}
