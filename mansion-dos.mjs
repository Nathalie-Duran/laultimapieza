import {ApiError} from './auth-provider.mjs';
import {inicio, vista, jugar, ayuda} from './dos-mundos.mjs';

// Only the paid case uses these adapters. The public prologue has its own
// lifetime, seats and storage. Neither may supply progress for the other.
export const currentMansion = record => record?.mansion?.version === 3;

// Reads project the new edition immediately. The next committed game action
// also removes the retired checkpoints from this case's private record.
// The old seal is an entitlement to later seasons, never a playable ending.
export function retireMansion(record, shared = false) {
  if (!record || currentMansion(record)) return;
  for (const field of ['mansion','mansionSoloStages','mansionPairStages','hourStep','deduced',
    'stageEvidence','inventory','inventoryRevision','teamReport','firstAdvancedAt','completedAt']) {
    delete record[field];
  }
  if (shared) delete record.choice;
  else if (record.choice) record.choice = 'mansion-sealed';
  record.mansionEdition = 'mansion';
  record.mansionLegacy = false;
}

export const dosMundosRules = {
  startMansion(record) {
    return record.mansion ??= inicio();
  },
  inspectMansion(record,role) {
    return vista(record.mansion ?? inicio(),role);
  },
  mansionHint(record,tier,role) {
    return ayuda(record.mansion ?? inicio(),role,tier);
  },
  applyMansion(record,role,input) {
    if (input.op !== 'solve' || input.mission !== undefined) {
      throw new ApiError(400,'Esa acción no pertenece a esta escena.');
    }
    const state = record.mansion ?? inicio();
    const result = jugar(state,role,input);
    if (result.changed) record.mansion = state;
    return result;
  }
};
