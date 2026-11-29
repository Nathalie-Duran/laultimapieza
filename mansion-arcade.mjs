import './web/motor-aventuras.js';
import { createHash } from 'node:crypto';
import {trialEvent} from './aventuras-autor.mjs';
import { ApiError } from './auth-provider.mjs';
import { withValdemarTransaction, worldSeasonAccess } from './valdemar-wallet.mjs';
import { mansionArcadeCatalog as games } from './web/mansion-arcade-catalog.js';
import {arcadePair,arcadePairView,playArcadePair,roomScore} from './arcade-cooperation.mjs';
import {adaWorkshop} from './ada-workshop.mjs';
import {adaFindings,adaFinale,recordAdaFinding} from './ada-progress.mjs';

const {evaluarPrueba,canonizarPiezas}=globalThis.MotorAventuras;

function word(input) {
  if (typeof input !== 'string' || input.length > 50) return '';
  return input.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
}

const answerDigests = {
  archivo:'2c14dc6e35786198a01ab23513bfd477858a8c159ebac6306b3af8ab4017116c',
  museo:'9806764145cfc0bdd96f2aa635f197eca1d5bca53af8bfe335c4b5f322717f2b',
  cartas:'55fd2f8f8908c79821162b7fe13f29ff89f5dab0e1b2122482eea3be643d16b6',
  espejo:'b42c06d066063f46853a54cbd484b5b70087ad1a459f37fc828592fd79c9fd98'
};
function matchesDigest(id,value) {
  const huella=createHash('sha256').update(JSON.stringify([id,value])).digest('hex');
  return evaluarPrueba({tipo:'seleccion',respuesta:answerDigests[id]},huella);
}
function matchingSelection(id,attempt) {
  const piezas=canonizarPiezas('conjunto',attempt,3);
  return piezas!==null && piezas.every(Number.isInteger) && matchesDigest(id,piezas);
}
function fitsClock(attempt) {
  if (!Array.isArray(attempt) || attempt.length!==3 || !attempt.every(n=>[12,18,24,30,36].includes(n))) return false;
  const [centre,pinion,exit]=attempt;
  if (pinion+exit!==48) return false;
  const vueltas = (entrada,salida,giros) => evaluarPrueba({
    tipo:'mecanica',mecanica:'engranajes',parametros:{vueltas:giros,pares:[[entrada,salida]]}
  },1);
  return vueltas(12,centre,2) && vueltas(pinion,exit,3);
}

const garden = {
  tipo:'mecanica',mecanica:'circuito-rotatorio',
  parametros:{
    tubos:[['E','ES','S'],['','NEO','NE'],['E','ES','']],
    fuente:[0,0],moviles:[[1,0],[1,1],[2,1],[1,2]],salidas:[[2,0],[0,2]]
  }
};
const checks = {
  archivo: attempt => canonizarPiezas('secuencia',attempt,2)!==null && matchesDigest('archivo',attempt.map(word)),
  relojero: fitsClock,
  museo: attempt => matchingSelection('museo',attempt),
  cartas: attempt => canonizarPiezas('secuencia',attempt?.order,4)!==null &&
    attempt.order.every(fragment => typeof fragment === 'string' && fragment.length === 1) &&
    matchesDigest('cartas',[attempt.order,word(attempt.message)]),
  jardin: attempt => Array.isArray(attempt) && attempt.length===4 && attempt.every(Number.isInteger) && evaluarPrueba(garden,attempt),
  espejo: attempt => matchingSelection('espejo',attempt)
};
function boardAnswer(id,attempt){
  switch(id){
    case 'archivo': {
      if(!Array.isArray(attempt)||attempt.length!==2)return null;
      const values=attempt.map(word);return values.every(Boolean)?values:null;
    }
    case 'relojero':return Array.isArray(attempt)&&attempt.length===3&&attempt.every(n=>[12,18,24,30,36].includes(n))?attempt:null;
    case 'museo':
    case 'espejo':{
      const values=canonizarPiezas('conjunto',attempt,3),limit=id==='museo'?12:9;
      return values?.every(n=>Number.isInteger(n)&&n>=0&&n<limit)?values:null;
    }
    case 'cartas':{
      const seq=canonizarPiezas('secuencia',attempt?.order,4),message=word(attempt?.message);
      return seq&&new Set(seq).size===4&&seq.every(id=>['h','z','b','l'].includes(id))&&message?[seq,message]:null;
    }
    case 'jardin':return Array.isArray(attempt)&&attempt.length===4&&attempt.every(n=>Number.isInteger(n)&&n>=0&&n<4)?attempt:null;
    default:return null;
  }
}

export async function mansionArcadeRequest({method,input,uid,editorial,withStore,billing}) {
  if (method !== 'GET' && method !== 'POST') throw new ApiError(405,'Método no permitido.');
  return withValdemarTransaction(withStore, async store => {
    const membership = editorial ? null : await billing?.membership(store,uid,{readOnly:true});
    const scope = editorial ? 'editorial' : 'paid';
    const data = await store.getMemberData(uid,{readOnly:true});
    const access = !editorial && membership?.seasonAccess || worldSeasonAccess(data,{editorial,active:membership?.canPlay===true});
    if (!access.availableCases.includes(1)) throw new ApiError(403,'Necesitas acceso al primer caso de Código Valdemar para jugar en la mansión.','MANSION_ACCESS_REQUIRED');
    if (method === 'GET') {
      const pair=await arcadePair(store,billing,uid,1,scope);
      const findings=adaFindings(data,scope);
      const found=new Set(findings.map(item=>item.id));
      return {
        games:games.map(game=>({...game,solved:found.has(game.id),score:roomScore(data,scope,1,game.id)})),
        coop:arcadePairView(pair),findings,finale:adaFinale(data,scope)
      };
    }
    if(input?.id==='parte'){
      if(!Object.hasOwn(input,'workshop')||Object.hasOwn(input,'coop')||Object.hasOwn(input,'attempt'))
        throw new ApiError(400,'Abre el parte de la tormenta para citar y contrastar los hallazgos.');
      return adaWorkshop({store,uid,scope,billing,input,game:adaFinale(data,scope)});
    }
    const game = games.find(item => item.id === input?.id);
    if (!game) throw new ApiError(400,'Elige una de las seis estaciones de la mansión.');
    if(Object.hasOwn(input,'workshop'))return adaWorkshop({store,uid,scope,billing,input,game});
    if(Object.hasOwn(input,'coop')){
      const pair=await arcadePair(store,billing,uid,1,scope);
      const result=await playArcadePair({store,pair,input,caseId:1,prize:game.prize,
        validate:(id,attempt)=>checks[id](attempt),normalize:boardAnswer,recordFinding:recordAdaFinding});
      if(result.correct&&input.coop.op==='solve'){
        const member=await store.getMemberData(uid,{readOnly:true});
        result.findings=adaFindings(member,scope);
        result.finale=adaFinale(member,scope);
      }
      return result;
    }
    const correct=checks[game.id](input.attempt);
    if(!editorial)await trialEvent(store,{game:'juego/1',edition:0,trial:game.title,participant:'u/'+uid,solved:correct});
    const answer=boardAnswer(game.id,input.attempt);
    if(answer===null)return {correct:false,awarded:0};
    const latest=await store.getMemberData(uid);
    const score=roomScore(latest,scope,1,game.id,answer,correct);
    const found=correct&&recordAdaFinding(latest,scope,game.id);
    if(found||score.changed)await store.saveMemberData(uid,latest);
    return {correct,awarded:0,score,...(correct?{findings:adaFindings(latest,scope),finale:adaFinale(latest,scope)}:{})};
  });
}
