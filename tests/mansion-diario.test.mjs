import test from 'node:test';
import assert from 'node:assert/strict';
import {createMansionRules,startMansion} from '../mansion-episode.mjs';
import {mansionFixture} from './mansion-fixture.mjs';

function openDiary(mode='duo'){
  const edition=structuredClone(mansionFixture);
  edition.title='El secreto de los dos mundos';
  const mission=edition.sideQuests.find(q=>q.id==='diario');
  mission.title='El diario de Ada';
  const rules=createMansionRules(edition),record={};
  startMansion(record).current=mission.min;
  const role=world=>mode==='solo'?'solo':world;
  const member=(world)=>({uid:mode==='solo'?'una-persona':world==='A'?'persona-a':'persona-b',pairId:'partida-azul'});
  const seen=(world,session=member(world))=>rules.inspectMansion(record,role(world),undefined,session).missions.find(q=>q.id==='diario');
  const play=(world,input,session=member(world))=>rules.applyMansion(record,role(world),{op:'act',mission:'diario',stage:record.mansion.current,world,...input},session);
  return {record,mission,rules,seen,play};
}

for(const mode of ['duo','solo'])test('el borde, las ventanas y el folio restauran una sola página en '+mode,()=>{
  const {seen,play,record,rules,mission}=openDiary(mode);
  const left=seen('A').diary.houses.A,right=seen('B').diary.houses.B;
  if(mode==='duo'){
    assert.equal(seen('A').diary.houses.B,undefined);
    assert.equal(seen('B').diary.houses.A,undefined);
  }
  const corner=left.angles.find(a=>right.tear.includes(a.label.toLowerCase().replace('esquina ','')));
  const selected=right.rows.map((row,i)=>row.cells.find(c=>c.mark===corner.marks[i]).value);
  const recover={action:'diario-descifrar',fragments:selected};
  assert.equal(play('B',recover).changed,false);
  assert.equal(play('A',{op:'solve',answers:mission.solution}).changed,false);
  assert.equal(play('A',{action:'diario-fijar',orientation:left.angles.find(a=>a!==corner).value}).changed,false);
  assert.equal(play('A',{action:'diario-fijar',orientation:corner.value}).changed,true);
  record.mansion=structuredClone(record.mansion);
  if(mode==='duo'){
    assert.equal(seen('B',{uid:'persona-b',pairId:'otra-partida'}).diary.fixed,false);
    assert.throws(()=>play('A',{...recover,world:'B'}),{status:403});
    assert.throws(()=>play('B',recover,{uid:'persona-a',pairId:'partida-azul'}),{status:403});
  }
  assert.equal(play('B',{...recover,fragments:[]}).adjudicated,undefined);
  const wrong=right.rows.map((row,i)=>row.cells.find(c=>c.value!==selected[i]).value);
  assert.deepEqual(play('B',{...recover,fragments:wrong}).trialAnswer,{fragments:wrong});
  const result=play('B',recover);
  assert.equal(result.missionReward,1);
  assert.deepEqual(result.trialAnswer,{fragments:selected});
  assert.equal(play('B',recover).missionReward,undefined);
  assert.deepEqual(record.mansion.missions,['diario']);
  assert.equal(record.mansion.current,mission.min);
  assert.match(rules.inspectMansion(record).album.find(a=>a.id==='diario').text,/La voz viene del norte/);
});

test('la página se abre en su etapa y respeta los diarios ya archivados',()=>{
  const {seen,play,record,mission,rules}=openDiary();
  record.mansion.current=mission.min-1;
  assert.equal(seen('A').diary,undefined);
  assert.throws(()=>play('A',{action:'diario-fijar',orientation:'inferior-derecha'}),{status:409});
  record.mansion.current=mission.min;
  record.mansion.missions=['diario'];
  assert.equal(seen('B').completed,true);
  assert.equal(play('B',{action:'diario-descifrar'}).missionReward,undefined);
  assert.deepEqual(rules.inspectMansion(record).album.find(x=>x.id==='diario'),mission.album);
});
