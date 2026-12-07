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
    assert.deepEqual(view.stage.evidence.map(item=>item.id),role==='solo'?['prueba-1-1','prueba-1-2','prueba-1-3']:['prueba-1-2','prueba-1-3']);
    assert.match(game.mansionHint(record,'solution',role),/cajetín/);
    assert.deepEqual(view.journal.findings,[]);
    assert.match(submit(record,role,firstWorld).message,/pestillo/);
    const resumed=structuredClone(record);
    assert.deepEqual(resumed.mansion.flags,['1:part-'+firstWorld]);
    const confirmed=game.inspectMansion(resumed,role).stage.contributions[firstWorld];
    assert.equal(confirmed.done,true);
    assert.deepEqual(Object.keys(confirmed.medals),first.contributions[firstWorld].controlIds);
    assert.equal(view.stage.contributions[firstWorld].medals,undefined);
    assert.equal(game.inspectMansion(resumed,nextWorld).stage.contributions[firstWorld].medals,undefined);
    for(const [id,medal] of Object.entries(confirmed.medals))assert.equal(medal.value,first.solution[id]);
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

test('la tela identifica los extremos, solo el reverso indica desde dónde contar y el cuaderno relaciona las horas con los huecos',()=>{
  const game=createMansionRules(rackEdition());
  const a=game.inspectMansion({},'A'),b=game.inspectMansion({},'B');
  const cloth=a.stage.evidence.find(entry=>entry.role==='A'),plate=b.stage.evidence.find(entry=>entry.role==='B');
  const reverse=a.album[0].reverseClue;
  assert.equal(cloth.id,'prueba-1-1');
  assert.equal(plate.id,'prueba-1-2');
  assert.equal(reverse.id,'prueba-1-3');
  assert.deepEqual(b.album[0].reverseClue,reverse);
  assert.equal(reverse.role,'both');
  assert.equal(reverse.kind,'letter-back');
  assert.equal(reverse.roomId,a.stage.room);
  assert.equal(reverse.text,a.stage.evidence.find(entry=>entry.kind==='letter-back').text);
  assert.match(cloth.text,/cojín.+huella.+cabo suelto.+pluma.+nudo/i);
  assert.match(reverse.text,/nudo bajo el pulgar.+primer hueco.+hilo.+segundo/i);
  assert.doesNotMatch(reverse.text,/pluma|huella|cuervo|lobo|derecha|izquierda/);
  assert.doesNotMatch(cloth.text+' '+cloth.imageAlt,/pluma.{0,8}primera|huella.{0,8}segunda|desde el nudo|empieza por/i);
  assert.equal(cloth.image,'/mansion-cojin-ada.jpg');
  assert.equal(cloth.sleeve.closeup,'/mansion-bordado-ada.webp');
  assert.equal(plate.image,'/mansion-parte-guarda.svg?v=folio17');
  assert.equal(plate.audio,'/mansion-folio17-guarda.mp3');
  assert.match(plate.text,/23:10.+alas.+06:15.+cuerna.+III.+noche.+IV.+alba/);
  assert.doesNotMatch(plate.text+' '+plate.imageAlt,/búho|ciervo|nudo|bordado/i);
  assert.equal(a.stage.evidence.some(entry=>entry.id===plate.id),false);
  assert.equal(b.stage.evidence.some(entry=>entry.id===cloth.id),false);
});

test('el pestillo abandonado sigue el nudo y después el cabo suelto, también en una partida guardada',()=>{
  const edition=rackEdition(),trial=edition.levels[0];
  const choices=['Lobo','Cuervo','Búho','Ciervo'].map((label,i)=>({label,value:'pieza-'+i}));
  trial.controls.forEach(control=>{control.options=choices;});
  trial.solution=Object.fromEntries(trial.controls.map((control,i)=>[control.id,choices[i].value]));
  const game=createMansionRules(edition);
  for(const role of ['B','solo']){
    const record={};startMansion(record);
    const solve=(world,answers)=>game.applyMansion(record,role==='solo'?role:world,{op:'solve',stage:1,world,answers});
    assert.equal(solve('B',{escudo1:'pieza-0',escudo2:'pieza-1'}).correct,false);
    assert.match(game.mansionHint(record,'solution','B'),/En I coloca el medallón de Cuervo.+En II coloca el medallón de Lobo/);
    assert.equal(solve('B',{escudo1:'pieza-1',escudo2:'pieza-0'}).correct,true);
    const saved=game.inspectMansion(structuredClone(record),role).stage.contributions.B;
    assert.equal(saved.done,true);assert.equal(saved.medals.escudo1.label,'Cuervo');assert.equal(saved.medals.escudo2.label,'Lobo');
    assert.equal(solve('A',{escudo3:'pieza-2',escudo4:'pieza-3'}).stageCompleted,1);
  }
});

test('las ayudas progresan por casa y en solitario se centran en el pestillo pendiente',()=>{
  const edition=rackEdition(),game=createMansionRules(edition),record={};
  startMansion(record);
  const a=game.inspectMansion(record,'A'),b=game.inspectMansion(record,'B');
  assert.match(a.stage.contributions.A.memory,/Elías/);
  assert.match(b.stage.contributions.B.memory,/treinta años/);
  assert.equal(a.stage.contributions.B.memory,undefined);
  assert.equal(b.stage.contributions.A.memory,undefined);
  for(const [role,object,detail] of [['A',/folio del guarda/,/23:10/],['B',/cojín/,/nudo/]]){
    assert.match(game.mansionHint(record,'open',role),object);
    assert.match(game.mansionHint(record,'second',role),detail);
    assert.doesNotMatch(game.mansionHint(record,'second',role),/Relieve de prueba/);
    assert.match(game.mansionHint(record,'solution',role),/Relieve de prueba/);
    assert.doesNotMatch(JSON.stringify(game.inspectMansion(record,role).stage.contributions),/solutionHint|guidance/);
  }
  assert.match(game.mansionHint(record,'open','solo'),/cojín.*\n\n.*folio/);
  const first=edition.levels[0];
  game.applyMansion(record,'solo',{op:'solve',stage:1,world:'A',answers:Object.fromEntries(
    first.contributions.A.controlIds.map(id=>[id,first.solution[id]]))});
  assert.equal(game.mansionHint(structuredClone(record),'second','solo'),game.mansionHint(record,'second','B'));
});

test('girar y releer la foto anota un único hallazgo común incluso después de retomar una partida anterior o terminada',()=>{
  const game=createMansionRules(rackEdition());
  for(const [stage,completed,reader] of [[1,false,'A'],[2,false,'B'],[15,true,'solo']]){
    const record={};
    const state=startMansion(record);
    Object.assign(state,{current:stage,completed,flags:['1:part-A'],discoveries:['A:prueba-1-1','B:prueba-1-2']});
    const view=game.inspectMansion(record,reader);
    const reverse=view.album[0].reverseClue,world=reader==='B'?'B':'A';
    const input={op:'observe',stage,world,evidenceId:reverse.id,roomId:reverse.roomId};
    assert.equal(view.notebook.some(entry=>entry.id===reverse.id),false);
    assert.throws(()=>game.applyMansion(record,world==='A'?'B':'A',input),{status:403});
    assert.throws(()=>game.applyMansion(record,reader,{...input,roomId:'salon'}),{status:404});
    assert.ok(game.applyMansion(record,reader,input).changed);
    assert.equal(record.mansion.revision,1);
    const saved=structuredClone(record);
    assert.equal(game.applyMansion(saved,'B',{...input,world:'B'}).changed,false);
    assert.deepEqual(saved.mansion.discoveries,['A:prueba-1-1','B:prueba-1-2','both:prueba-1-3']);
    for(const role of ['A','B','solo']){
      const book=game.inspectMansion(saved,role).notebook;
      const notes=book.filter(item=>item.kind==='letter-back');
      assert.equal(notes.length,1);
      assert.equal(notes[0].world,'both');
      assert.equal(notes[0].text,reverse.text);
      if(role!=='solo')assert.equal(book.some(item=>item.id===(role==='A'?'prueba-1-2':'prueba-1-1')),false);
    }
    assert.equal(saved.mansion.current,stage);
    assert.equal(saved.mansion.completed,completed);
    assert.deepEqual(saved.mansion.flags,['1:part-A']);
  }
});
