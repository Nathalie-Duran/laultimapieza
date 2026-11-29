import test from 'node:test';
import assert from 'node:assert/strict';
import {createMansionRules,startMansion} from '../mansion-episode.mjs';
import {mansionFixture} from './mansion-fixture.mjs';

function rackEdition(){
  const edition=structuredClone(mansionFixture);
  edition.title='El secreto de los dos mundos';
  const first=edition.levels[0];
  first.title='Los cuatro guardianes';
  const ids=[1,2,3,4].map(n=>'escudo'+n);
  const options=ids.map((id,n)=>({value:'relieve'+n,label:'Relieve de prueba '+n}));
  first.controls=ids.map(id=>({id,label:'Old control',type:'select',options}));
  first.solution=Object.fromEntries(ids.map((id,n)=>[id,options[n].value]));
  first.contributions={A:{controlIds:ids.slice(2)},B:{controlIds:ids.slice(0,2)}};
  return edition;
}

test('El llavero conserva las dos confirmaciones antiguas y deja la llave del salón en el relato al completarlas',()=>{
  const edition=rackEdition(),first=edition.levels[0],game=createMansionRules(edition);
  const submit=(record,role,world)=>game.applyMansion(record,role,{op:'solve',stage:1,world,
    answers:Object.fromEntries(first.contributions[world].controlIds.map(id=>[id,first.solution[id]]))});
  for(const [role,firstWorld] of [['solo','A'],['B','B']]){
    const nextWorld=firstWorld==='A'?'B':'A';
    const record={};startMansion(record);
    const view=game.inspectMansion(record,role);
    assert.equal(view.stage.title,'El llavero del vestíbulo');
    assert.match(view.stage.brief,/cajetín/);
    assert.match(view.explore.evidence[0].text,/llavero/);
    assert.deepEqual(view.stage.evidence.map(item=>item.id),role==='solo'?['prueba-1-1','prueba-1-2']:['prueba-1-2']);
    assert.match(game.mansionHint(record,'solution',role),/cajetín/);
    assert.deepEqual(view.journal.findings,[]);
    assert.match(submit(record,role,firstWorld).message,/pestillo/);
    const resumed=structuredClone(record);
    assert.deepEqual(resumed.mansion.flags,['1:part-'+firstWorld]);
    assert.equal(game.inspectMansion(resumed,role).stage.contributions[firstWorld].done,true);
    assert.equal(submit(resumed,role,firstWorld).changed,false);
    const done=submit(resumed,role==='solo'?role:nextWorld,nextWorld);
    assert.equal(done.stageCompleted,1);
    assert.match(done.message,/llave del salón.+Abres la puerta con ella/);
    const salon=game.inspectMansion(resumed,role);
    assert.match(salon.journal.current.lead,/Elías/);
    assert.equal(salon.journal.findings[0].text,done.message);
    assert.deepEqual(salon.inventory,[]);
  }
});
