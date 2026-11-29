import test from 'node:test';
import assert from 'node:assert/strict';
import {recordAttempt,scoreFor,trialTotals,trialSkills} from '../trial-scoring.mjs';
import {resetValdemarProgress} from '../valdemar-wallet.mjs';

test('las respuestas equivalentes no penalizan dos veces y el acierto congela la nota de esa prueba',()=>{
  const data={};
  const attempt=(answer,correct)=>recordAttempt(data,'paid',12,'hour/3',answer,correct,{mode:'order'});
  const preview=scoreFor(data,'paid',12,'hour/3',{mode:'order'});
  assert.equal(preview.skill,'Inteligencia');
  assert.equal(preview.available,10);
  assert.deepEqual(data,{});
  assert.equal(attempt({evidence:['x','y'],code:'z'},false).available,8);
  assert.equal(attempt({code:'z',evidence:['x','y']},false).changed,false);
  assert.equal(attempt({code:'z',evidence:['y','x']},false).available,6);
  const won=attempt(['a','b'],true);
  assert.equal(won.awarded,6);
  assert.equal(won.errors,2);
  const before=structuredClone(data);
  assert.equal(attempt('cualquiera',false).changed,false);
  assert.equal(attempt(['a','b'],true).changed,false);
  assert.deepEqual(data,before);
  assert.equal(trialTotals(data,'paid')[0].skills['Inteligencia'],6);
  assert.equal(trialTotals(data,'paid')[0].cases[12].points,6);
});

test('el quinto error deja la prueba en cero y completarla sigue contando como un acierto',()=>{
  const data={};
  for(let i=0;i<200;i++)assert.equal(recordAttempt(data,'paid',13,'side',i,false).available,Math.max(0,8-i*2));
  assert.ok(JSON.stringify(data).length<300);
  const won=recordAttempt(data,'paid',13,'side','solución',true);
  assert.equal(won.solved,true);
  assert.equal(won.awarded,0);
  assert.equal(won.errors,5);
  const season=trialTotals(data,'paid')[1];
  assert.equal(season.solved,1);
  assert.equal(season.points,0);
});

test('los ocho tipos de habilidad, cuentas, temporadas y ámbitos conservan sus totales independientes',()=>{
  const first={},second={};
  for(const [i,skill] of trialSkills.entries())recordAttempt(first,'paid',25,'task/'+i,'bien',true,{skill});
  recordAttempt(first,'editorial',25,'task/0','bien',true);
  recordAttempt(second,'paid',37,'task/0','bien',true);
  assert.deepEqual(Object.values(trialTotals(first,'paid')[2].skills),Array(8).fill(10));
  assert.deepEqual(trialTotals(first,'paid').map(s=>s.points),[0,0,80,0]);
  assert.equal(trialTotals(first,'editorial')[2].points,10);
  assert.equal(trialTotals(second,'paid')[3].points,10);
  resetValdemarProgress(first);
  assert.equal(trialTotals(first,'paid')[2].points,0);
  assert.equal(trialTotals(first,'editorial')[2].points,10);
});

test('los hallazgos con recibo previo conservan sus puntos y el progreso histórico sin nota nunca genera premios',()=>{
  const data={valdemarCaseProgress:{paid:{4:{explorerLup:{discovery:{caseId:4,points:10}}}}}};
  assert.equal(scoreFor(data,'paid',4,'explorer').awarded,10);
  assert.equal(recordAttempt(data,'paid',4,'explorer','otro',true).changed,false);
  const meta={legacySolved:true};
  assert.equal(scoreFor(data,'paid',4,'hour/2',meta).legacy,true);
  assert.equal(recordAttempt(data,'paid',4,'hour/2','ya resuelta',true,meta).awarded,0);
  assert.equal(recordAttempt(data,'paid',4,'hour/2','otra sesión',true).changed,false);
  assert.deepEqual([trialTotals(data,'paid')[0].points,trialTotals(data,'paid')[0].solved,trialTotals(data,'paid')[0].legacySolved],[10,1,1]);
  data.trialScores.paid[4].explorer={skill:'Observación',errors:1,awarded:8};
  assert.equal(trialTotals(data,'paid')[0].points,8);
});
