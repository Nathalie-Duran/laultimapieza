import test from 'node:test';
import assert from 'node:assert/strict';
import {createMansionRules,startMansion} from '../mansion-episode.mjs';
import {mansionFixture} from './mansion-fixture.mjs';

function workshop() {
  const edition = structuredClone(mansionFixture);
  for (const level of edition.levels) if (level.room === 'room-8') level.room = 'laboratorio';
  edition.rooms[7][0] = 'laboratorio';
  Object.assign(edition.levels[10], {
    title:'La frecuencia de Ada',
    evidence:[{role:'A',title:'Tabla de sintonía'},{role:'B',title:'Tarjeta de calibración'}],
    controls:[{id:'frecuencia',label:'kHz',type:'code'},
      {id:'division',label:'División',type:'select',options:[40,41,42,43].map(n=>({value:'marca-'+n,label:String(n)}))}],
    solution:{frecuencia:'650',division:'marca-41'},
    contributions:{A:{controlIds:['frecuencia'],objective:'Emisora'},B:{controlIds:['division'],objective:'Taller'}}
  });
  const rules = createMansionRules(edition);
  const record = {}; startMansion(record).current = 11;
  return {rules,record};
}

test('las dos casas investigan lecturas distintas y sus documentos conservan la identidad del cuaderno',()=>{
  const {rules,record} = workshop();
  const left = rules.inspectMansion(record,'A').stage;
  const right = rules.inspectMansion(record,'B').stage;
  assert.deepEqual(left.evidence.map(e=>e.id),['prueba-11-1','prueba-11-3']);
  assert.deepEqual(right.evidence.map(e=>e.id),['prueba-11-2','prueba-11-4']);
  assert.match(left.evidence[0].image,/ada-tabla/);
  assert.match(right.evidence[0].image,/ada-calibracion/);
  assert.equal(left.evidence[1].radioTest.reading,42);
  assert.equal(right.evidence[1].radioTest.reference,40);
  assert.equal(right.evidence[1].radioTest.reading,41);
  assert.equal(rules.applyMansion(record,'A',{op:'observe',stage:11,world:'A',roomId:'laboratorio',evidenceId:left.evidence[1].id}).changed,true);
  assert.equal(rules.inspectMansion(record,'B').notebook.length,0);
  assert.equal(rules.inspectMansion(structuredClone(record),'A').notebook[0].title,'Cristal de la antena');
});

for (const role of ['solo','duo']) test('la emisora retoma una contribución y abre el telégrafo una vez en '+role,()=>{
  const {rules,record} = workshop();
  const send=(world,answers)=>rules.applyMansion(record,role==='solo'?'solo':world,{stage:11,op:'solve',world,answers});
  assert.equal(send('A',{frecuencia:'640'}).correct,false);
  assert.equal(send('B',{division:'marca-41'}).correct,true);
  record.mansion = structuredClone(record.mansion);
  assert.equal(rules.inspectMansion(record).stage.contributions.B.done,true);
  assert.equal(send('B',{division:'marca-41'}).changed,false);
  const success = send('A',{frecuencia:'650'});
  assert.equal(success.stageCompleted,11);
  assert.match(success.message,/cabina/i);
  assert.equal(send('A',{frecuencia:'650'}).changed,false);
  assert.equal(rules.inspectMansion(record).current,12);
});
