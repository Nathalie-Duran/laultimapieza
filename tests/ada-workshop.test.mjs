import test from 'node:test';
import assert from 'node:assert/strict';
import {mansionArcadeRequest} from '../mansion-arcade.mjs';
import {adaFindings,adaFinale,recordAdaFinding,adaWorkedTogether} from '../ada-progress.mjs';

function game(){
  const people={ana:{},bea:{}},pair={id:'mesa',caseId:1,ownerId:'ana',guestId:'bea',status:'accepted',progress:{consentVersion:2,ownerScope:'paid',guestScope:'paid'}};
  const access=new Set(['ana','bea']);
  const store={getCasePartner:async()=>structuredClone(pair),savePartner:async p=>Object.assign(pair,p),
    getMemberData:async id=>structuredClone(people[id]),saveMemberData:async(id,data)=>{people[id]=structuredClone(data);}};
  const billing={membership:async(_store,id)=>({seasonAccess:{availableCases:access.has(id)?[1]:[]}})};
  let transaction=Promise.resolve();
  const withStore=fn=>{const r=transaction.then(()=>fn(store));transaction=r.catch(()=>{});return r;};
  const send=(uid,workshop,id='archivo',editorial=false)=>mansionArcadeRequest({method:'POST',uid,billing,withStore,editorial,input:{id,workshop}});
  return {send,people,pair,access};
}
for(const mode of ['solo','duo'])test('la estación conserva los puestos y registra una vez su hallazgo sin llaves en '+mode,async()=>{
  const {send,people,pair}=game();
  let revision=0;
  const uid=r=>mode==='duo'&&r==='B'?'bea':'ana';
  const call=(role,op,more={})=>send(uid(role),{op,mode,role,partnerId:pair.id,revision,...more});
  const act=async(role,action,value)=>{
    const r=await call(role,'move',{action,value});revision=r.workshop.revision;return r;
  };
  if(mode==='duo'){
    assert.equal((await call('A','look')).workshop.material,undefined);
    revision=(await call('B','join')).workshop.revision;
    await assert.rejects(act('B','examinar','pliego'),{status:409});
    revision=(await call('A','join')).workshop.revision;
    await assert.rejects(send('ana',{mode,role:'B',op:'look',partnerId:pair.id}),{status:403});
  }
  const before=revision;
  await act('B','examinar','pliego');
  assert.equal((await call('A','move',{revision:before,action:'girar',value:6})).stale,true);
  const a=(await call('A','look')).workshop.material,b=(await call('B','look')).workshop.material;
  assert.ok(b.rubbing);assert.equal(a.rubbing,undefined);assert.equal(b.inner,undefined);
  if(mode==='duo')assert.equal((await send('ana',{op:'look',mode:'solo',role:'B'})).workshop.material.rubbing,undefined);
  await act('A','girar',6);await act('A','fijar');
  const wrong=await act('A','anotar','TEXTO');assert.equal(wrong.score.errors,1);
  assert.equal((await act('A','anotar','TEXTO')).score.errors,1);
  await act('A','anotar','LINO AZUL');await act('B','abrir','sobre-cerco');
  const last={action:'recuperar',value:'ATRIL'};
  const [one,two]=await Promise.all([call('A','move',last),call('A','move',last)]);
  assert.equal(one.workshop.solved,true);assert.equal(one.awarded,0);assert.equal(two.workshop.solved,true);
  revision=one.workshop.revision;
  for(const who of mode==='solo'?['ana']:['ana','bea']){
    assert.equal(people[who].valdemarSeasonOne?.paid?.entries?.length??0,0);
    assert.equal(adaWorkedTogether(people[who],'paid','archivo'),mode==='duo');
    assert.equal(people[who].valdemarCaseProgress.paid[1].adaNotes.archivo,one.workshop.ending);
  }
  assert.equal((await call('B','look')).workshop.ending,one.workshop.ending);
  const newRun=await call('B','replay');assert.equal(newRun.workshop.solved,false);assert.ok(newRun.workshop.revision>revision);
  assert.equal(people.ana.valdemarCaseProgress.paid[1].adaNotes.archivo,one.workshop.ending);
  if(mode==='duo')assert.equal(newRun.workshop.ready,false);
});

test('la sala conserva un premio anterior y respeta las cuentas con acceso',async()=>{
  const {people,send,access}=game();
  people.ana.valdemarSeasonOne={paid:{entries:[{kind:'mansionArcade',id:'archivo',amount:1,caseId:1,season:1,at:123}]}};
  let revision=0,result;
  for(const [role,action,value] of [['B','examinar','pliego'],['A','girar',6],['A','fijar'],['A','anotar','LINO AZUL'],['B','abrir','sobre-cerco'],['A','recuperar','ATRIL']]){
    result=await send('ana',{op:'move',mode:'solo',role,revision,action,value});revision=result.workshop.revision;
  }
  assert.equal(result.awarded,0);assert.equal(people.ana.valdemarSeasonOne.paid.entries.length,1);
  access.delete('bea');
  await assert.rejects(send('bea',{op:'look',mode:'solo',role:'A'}),{status:403});
  await assert.rejects(send('ana',{op:'look',mode:'duo',partnerId:'mesa'}),{status:409});
});

const stations=['archivo','relojero','museo','cartas','jardin','espejo'];
const reports=[
  ['papeles','calco','desvio','aforo','dos-resguardos'],
  ['socorro','lista','orientar','vale','dos-preparativos'],
  ['senales','tira','ventana','postigo','orden-parcial']
];
function addSix(data,scope='paid'){
  for(const id of stations)recordAdaFinding(data,scope,id);
}
function finalDesk(db,mode,scopes={A:'paid',B:'paid'}){
  let revision=0;
  const send=(role,op,more={})=>db.send(mode==='duo'&&role==='B'?'bea':'ana',
    {op,mode,role,partnerId:db.pair.id,revision,...more},'parte',scopes[role]==='editorial');
  const call=async(role,op,more)=>{
    const reply=await send(role,op,more);
    revision=reply.workshop.revision;
    return reply;
  };
  const move=(role,action,value)=>call(role,'move',{action,value});
  async function finish(){
    for(const [folio,pieza,marca,testigo,lectura] of reports){
      await move('A','citar',{folio,pieza,marca});
      if(folio==='senales'){
        const proposal={action:'dictaminar',value:{folio,testigo,lectura}};
        const [first,duplicate]=await Promise.all([send('B','move',proposal),send('B','move',proposal)]);
        assert.equal(duplicate.stale,true);assert.equal(duplicate.awarded,0);
        revision=first.workshop.revision;
        return first;
      }
      assert.equal((await move('B','dictaminar',{folio,testigo,lectura})).workshop.solved,false);
    }
  }
  return {call,move,finish};
}

test('el parte requiere seis hallazgos distintos del mismo ámbito y conserva los expedientes antiguos',async()=>{
  const db=game(),data=db.people.ana;
  addSix(data,'editorial');
  recordAdaFinding(data,'paid','archivo');
  data.valdemarCaseProgress.paid[1].adaStations={museo:{solved:true,ending:'Informe original del museo'}};
  data.valdemarSeasonOne={paid:{entries:[{kind:'mansionArcade',caseId:1,id:'espejo',amount:2}]}};
  data.trialScores={paid:{1:{'room/jardin':{awarded:0},'room/cartas':{errors:2},
    'room/relojero':{legacy:true}}}};
  assert.deepEqual(adaFindings(data,'paid').map(f=>f.id),['archivo','relojero','museo','jardin','espejo']);
  assert.equal(adaFindings(data,'paid')[2].note,'Informe original del museo');
  const prior=structuredClone(data);
  for(const op of ['look','move','replay']){
    await assert.rejects(db.send('ana',{op,mode:'solo',role:'A',revision:0,action:'citar',solved:true,
      value:{folio:'papeles',pieza:'calco',marca:'desvio'}},'parte'),{status:409});
  }
  assert.deepEqual(db.people.ana,prior);
  assert.equal(adaFinale(data,'editorial').available,true);
  recordAdaFinding(data,'paid','cartas');
  assert.equal(adaFinale(data,'paid').available,true);
  assert.equal((await finalDesk(db,'solo').call('A','look')).workshop.solved,false);
});

test('el parte en solitario da una única llave al firmar el tercer folio y conserva la firma tras una repetición',async()=>{
  const db=game(),desk=finalDesk(db,'solo');addSix(db.people.ana);
  assert.equal(adaFinale(db.people.ana,'paid').alreadyRewarded,false);
  assert.equal(db.people.ana.valdemarSeasonOne,undefined);
  const early=await desk.move('B','dictaminar',{folio:'papeles',testigo:'aforo',lectura:'dos-resguardos'});
  assert.equal(early.awarded,0);assert.equal(early.workshop.revision,0);
  const done=await desk.finish();
  assert.equal(done.awarded,1);assert.equal(done.finale.solved,true);assert.equal(done.finale.alreadyRewarded,true);
  assert.equal(adaFindings(db.people.ana,'paid').length,6);
  assert.equal(db.people.ana.valdemarSeasonOne.paid.entries.filter(r=>r.kind==='mansionArcade').length,1);
  const replay=await desk.call('A','replay');assert.equal(replay.workshop.solved,false);
  assert.equal(adaFinale(db.people.ana,'paid').solved,true);
  assert.equal((await desk.finish()).awarded,0);
});

test('en pareja cada cuenta reúne sus seis, firma el parte y recibe la llave según su historial y su ámbito',async()=>{
  const db=game(),scopes={A:'paid',B:'editorial'},desk=finalDesk(db,'duo',scopes);
  db.pair.progress.guestScope='editorial';addSix(db.people.ana);addSix(db.people.bea,'paid');
  const legacy={kind:'mansionArcade',id:'museo',amount:2,caseId:1,season:1,at:345};
  db.people.bea.valdemarSeasonOne={editorial:{entries:[legacy]}};
  await assert.rejects(desk.call('A','join'),{status:409});
  await assert.rejects(desk.call('B','join'),{status:409});
  assert.equal(db.pair.progress.adaStations,undefined);
  addSix(db.people.bea,'editorial');
  await desk.call('A','join');
  assert.equal((await desk.call('B','look')).workshop.material,undefined);
  const joined=await desk.call('B','join');assert.equal(joined.workshop.ready,true);
  await assert.rejects(db.send('ana',{op:'move',mode:'duo',role:'B',partnerId:'mesa',revision:2},'parte'),{status:403});
  await assert.rejects(db.send('ana',{op:'look',mode:'duo',role:'A',partnerId:'otra-mesa'},'parte'),{status:409});
  const done=await desk.finish();
  assert.equal(done.awarded,0);assert.equal(done.finale.solved,true);
  assert.deepEqual(db.people.bea.valdemarSeasonOne.editorial.entries,[legacy]);
  assert.equal(db.people.bea.valdemarSeasonOne.paid,undefined);
  const paid=db.people.ana.valdemarSeasonOne.paid.entries;
  assert.equal(paid.length,1);assert.equal(paid[0].id,'parte');assert.equal(paid[0].amount,1);
  for(const [id,scope] of [['ana','paid'],['bea','editorial']]){
    assert.equal(adaWorkedTogether(db.people[id],scope,'parte'),true);
    assert.equal(adaFinale(db.people[id],scope).ending,done.workshop.ending);
    const personal=await db.send(id,{op:'look',mode:'solo',role:'A'},'parte',scope==='editorial');
    assert.equal(personal.workshop.ending,done.workshop.ending);
  }
  assert.equal((await desk.call('A','replay')).workshop.ready,false);
  await desk.call('B','join');
  assert.equal((await desk.finish()).awarded,0);assert.equal(db.people.ana.valdemarSeasonOne.paid.entries.length,1);
});
