import {adaRoomRewarded} from './valdemar-wallet.mjs';

// Original boards had no notebook. Their verified completions recover the same
// six facts that the final dossier asks the players to compare.
const recovered={
  archivo:'Bajo el atril estaba la lista de quienes seguían en el ala norte. Ada la guardó para que nadie quedara atrás durante la evacuación.',
  relojero:'El reloj recuperó el paso del patrón. Al margen del registro de la tormenta, Ada escribió «primero el golpe, después el cristal».',
  museo:'El vale del museo documenta el préstamo de una lente de Fresnel. Ada la envió al faro para que el barco de socorro reconociera la costa.',
  cartas:'Antes de que sonara la campana del patio, Ada puso la fotografía de los dos niños bajo la campana de cristal.',
  jardin:'El aliviadero desvió el agua alrededor del semillero. Los sobres que Ada había dejado bajo la mesa quedaron secos.',
  espejo:'La luz atravesó el postigo de la roseta y alcanzó la ventana donde Ada esperaba una respuesta.'
};

export function adaCase(data,scope,write=false){
  if(!write)return data.valdemarCaseProgress?.[scope]?.[1];
  const scopes=data.valdemarCaseProgress??={};
  const cases=scopes[scope]??={};
  return cases[1]??={};
}

const validNote=note=>typeof note==='string' && note.trim().length>0;
function historicReceipt(data,scope,id,cooperative=false){
  const entries=data.valdemarSeasonOne?.[scope]?.entries;
  return Array.isArray(entries)&&entries.some(row=>
    row?.kind==='mansionArcade'&&row.caseId===1&&row.id===id&&
    (row.amount===1||(id!=='parte'&&row.amount===2))&&(!cooperative||row.cooperative===true));
}
export {historicReceipt as adaHistoricReceipt};

function solvedEvidence(data,scope,id){
  const run=adaCase(data,scope)?.adaStations?.[id];
  const score=data.trialScores?.[scope]?.[1]?.['room/'+id];
  if(run?.solved===true || score?.legacy===true || (Number.isInteger(score?.awarded)&&score.awarded>=0&&score.awarded<=10))return true;
  return historicReceipt(data,scope,id);
}

export function adaWorkedTogether(data,scope,id){
  if(adaCase(data,scope)?.adaCooperation?.[id]===true)return true;
  return historicReceipt(data,scope,id,true);
}

export function recordAdaFinding(data,scope,id,note=recovered[id],cooperative=false){
  if((!Object.hasOwn(recovered,id)&&id!=='parte')||!validNote(note))return false;
  const record=adaCase(data,scope,true),notes=record.adaNotes??={};
  const newNote=!validNote(notes[id]);
  if(newNote)notes[id]=note;
  if(cooperative&&record.adaCooperation?.[id]!==true){
    (record.adaCooperation??={})[id]=true;
    return true;
  }
  return newNote;
}

export function adaFindings(data,scope){
  const record=adaCase(data,scope);
  const findings=[];
  for(const [id,fallback] of Object.entries(recovered)){
    const note=record?.adaNotes?.[id];
    if(validNote(note))findings.push({id,note});
    else if(solvedEvidence(data,scope,id)){
      const ending=record?.adaStations?.[id]?.ending;
      findings.push({id,note:validNote(ending)?ending:fallback});
    }
  }
  return findings;
}

export function adaFinale(data,scope){
  const note=adaCase(data,scope)?.adaNotes?.parte;
  const solved=validNote(note)||solvedEvidence(data,scope,'parte');
  return {id:'parte',title:'El parte de la tormenta',
    description:'Reúne los seis hallazgos y contrasta los documentos de las dos casas para firmar el parte.',
    prize:1,available:adaFindings(data,scope).length===6,solved,alreadyRewarded:adaRoomRewarded(data,scope),
    ...(validNote(note)?{ending:note}:{})};
}
