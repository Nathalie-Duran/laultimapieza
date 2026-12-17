import {ApiError} from './auth-provider.mjs';
import {inicio, vista, jugar, ayuda, getCase, getStages, editionFor} from './series.mjs';
export {editionFor};

// The pilot keeps its original edition. All other slots have new stories.
// A checkpoint from the free prologue never unlocks the continuation.
export const currentMansion = (record,id) => record?.mansion?.version === editionFor(id) &&
  record.mansion.id===id && record.mansion.preview===false;

export function retireMansion(record,id,shared=false) {
  if (!record || currentMansion(record,id)) return;
  for (const field of ['mansion','mansionSoloStages','mansionPairStages','hourStep','deduced',
    'stageEvidence','inventory','inventoryRevision','teamReport','radioHandoff','trainMechanism',
    'firstAdvancedAt','completedAt']) delete record[field];
  // Retain the right to visit later boards and any paid hints, never a playable ending.
  if (shared) delete record.choice;
  else if (record.choice) record.choice = 'mansion-sealed';
  record.mansionEdition = 'mansion';
  record.mansionLegacy = false;
}

// Only the opening and cast list can be shown at the entrance. The story source
// includes both perspectives and all possible endings, so never spread it.
export function episodeInfo(id) {
  const {title,world,art,open,hook,roles}=getCase(id);
  return {id,title,world,art,open,hook,roles};
}
export function boardSeal(number) {
  const {world,epilogue}=getCase(number*12);
  return {number,title:world,epilogue};
}
export function stageCount(id) { return getStages(id).length; }
// The player's dashboard counts scenes in this edition only. Leave independent
// arcade progress, points and ledger entries alone, including historical rewards.
export function profile(data,scope) {
  const entries={};
  for(const [key,record] of Object.entries(data.valdemarCaseProgress?.[scope]||{})){
    const id=Number(key);
    if(!record)continue;
    const copy={...record};
    retireMansion(copy,id);
    if(!copy.mansion?.completed)delete copy.choice;
    entries[key]=copy;
  }
  return {...data,valdemarCaseProgress:{[scope]:entries}};
}
export function rulesFor(id) {
  const stateOf=record=>currentMansion(record,id)?record.mansion:inicio(false,id);
  return {
    startMansion(record) {
      return record.mansion=stateOf(record);
    },
    inspectMansion(record,role) {
      return vista(stateOf(record),role);
    },
    mansionHint(record,tier,role) {
      return ayuda(stateOf(record),role,tier);
    },
    applyMansion(record,role,input) {
      if (input.op !== 'solve' || input.mission !== undefined) {
        throw new ApiError(400,'Esa acción no pertenece a esta escena.');
      }
      const state=stateOf(record);
      const result=jugar(state,role,input);
      if (result.changed) record.mansion=state;
      return result;
    }
  };
}
