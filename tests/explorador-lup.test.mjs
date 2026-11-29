import assert from 'node:assert/strict';
import test from 'node:test';
import {valdemarRequest} from '../valdemar-api.mjs';
import {resetValdemarProgress} from '../valdemar-wallet.mjs';
import {competitiveSpecimen} from '../explorer-challenge-deck.mjs';
import {createGameApi} from '../game-api.mjs';
import {trialTotals} from '../trial-scoring.mjs';

const ids=Array.from({length:48},(_,i)=>i+1);
function harness(){
  const members=new Map();
  const sample={stage:2,category:'Ensayo',location:'Banco de ensayo',names:['Muestra C','Muestra A','Muestra B'],
    signs:{A:['Rasgo uno','Otro uno','Otro dos'],B:['Rasgo dos','Otro tres','Otro cuatro']},
    clues:{A:'Observación de la carpeta primera.',B:'Observación de la carpeta segunda.'},description:'Ficha de ensayo.'};
  const all=ids.map(id=>({id,title:'Caso '+id,explorador:sample,hints:['Pista del caso','Otra pista']}));
  const release={stories:all.slice(0,12),nuevos:all.slice(12),samples:[
    {id:1,task:'Compara los dos registros del caso',answers:['Primero','Segundo'],correct:0,explain:'Comprobado'}
  ]};
  let chain=Promise.resolve(),pair=null,reads=0,active=true;
  const get=uid=>{if(!members.has(uid))members.set(uid,{valdemarCaseProgress:{editorial:{},paid:{}}});return members.get(uid);};
  const store={getMemberData:async uid=>structuredClone(get(uid)),saveMemberData:async(uid,data)=>{members.set(uid,structuredClone(data));},
    getCasePartner:async(uid,id)=>pair&&pair.caseId===id&&[pair.ownerId,pair.guestId].includes(uid)?structuredClone(pair):null,
    savePartner:async current=>{assert.equal(current.id,pair.id);pair=structuredClone(current);}};
  const withStore=work=>{const op=chain.then(()=>work(store));chain=op.catch(()=>{});return op;};
  const billing={membership:async()=>({canPlay:active,seasonAccess:{availableCases:active?ids:[],seasons:[{previousReady:true}]}})};
  const call=(id,uid,body,editorial=false)=>valdemarRequest({path:'/api/valdemar/explorer'+(id?'/'+id:''),method:body?'POST':'GET',input:body||null,
    uid,editorial,withStore,billing,loadRelease:async()=>{reads++;return release;}});
  const start=(uid,id,scope='paid',more={})=>(get(uid).valdemarCaseProgress[scope][id]={mode:'solo',hourStep:1,...more});
  const origin='https://juego.test';
  const api=createGameApi({origins:[origin],withStore,billing,loadValdemarRelease:async()=>release,
    verify:async request=>({userId:request.headers.get('x-test-player')})});
  const http=(uid,path,input)=>api(new Request(origin+path,{method:input?'POST':'GET',
    headers:{origin,'x-test-player':uid,'content-type':'application/json'},...(input?{body:JSON.stringify(input)}:{})}));
  return {call,http,start,get,store,sample,paid:value=>{active=value;},reads:()=>reads,
    pair:(options={})=>pair={id:'pair',caseId:1,status:'accepted',ownerId:'one',guestId:'two',
      ownerName:'Iria',guestName:'Noa',email:'noa@example.test',progress:{hourStep:1,consentVersion:2},...options}};
}
const status=n=>error=>error.status===n;
test('la colección conserva todas las fichas históricas y suma solo las puntuaciones registradas válidas',async()=>{
  const h=harness(),values=[undefined,-2,14,4.5,'8',0,8,10];
  for(const [i,points] of values.entries()){
    const id=i+1;h.start('one',id,'paid',{explorerLup:{discovery:{caseId:id,name:'Muestra '+id,at:id,...(points===undefined?{}:{points})}}});
  }
  const album=await h.call(null,'one');
  assert.equal(album.total,8);assert.equal(album.points,18);
  assert.equal(trialTotals(h.get('one'),'paid')[0].skills['Observación'],album.points);
  for(const [i,expected] of [null,null,null,null,null,0,8,10].entries()){
    assert.equal(album.entries.find(card=>card.caseId===i+1).points,expected);
    const viewed=await h.call(i+1,'one');assert.equal(viewed.discovery.points,expected);
    assert.equal(viewed.score.legacy,expected===null);
  }
});
const selection=(card,side='A')=>({op:'identify',partnerId:card.partnerId,
  name:card.names.find(n=>n.label==='Muestra C').value,sign:card.signs.find(s=>s.label===(side==='A'?'Rasgo uno':'Rasgo dos')).value});

test('las 48 fichas requieren examen y validan conjuntamente la muestra y el rasgo; cada alta suma diez puntos',async()=>{
  const h=harness();
  for(const id of ids){
    h.start('one',id);
    const before=await h.call(id,'one');
    assert.equal(before.examined,false);
    assert.equal(before.clues,undefined);
    await assert.rejects(h.call(id,'one',{op:'identify'}),status(409));
    const card=await h.call(id,'one',{op:'examine'});
    assert.equal(card.clues.length,2);
    assert.equal((await h.call(id,'one')).examined,true);
    const guess=selection(card);
    assert.equal((await h.call(id,'one',{...guess,sign:'wrong'})).correct,false);
    assert.equal((await h.call(id,'one',{...guess,name:'wrong'})).correct,false);
    const results=await Promise.all([h.call(id,'one',guess),h.call(id,'one',guess)]);
    assert.deepEqual(results.map(r=>r.awarded),[10,0]);
  }
  h.paid(false);const reads=h.reads();
  const album=await h.call(null,'one');
  assert.equal(album.total,48);assert.equal(album.points,480);assert.equal(h.reads(),reads);
  assert.equal(JSON.stringify(album).includes('Otro tres'),false);
  await assert.rejects(h.call(2,'one',{op:'examine'}),status(402));
  assert.equal((await h.call(null,'one',null,true)).total,0);
  resetValdemarProgress(h.get('one'),{editorial:false});
  assert.equal((await h.call(null,'one')).total,0);
});

function duelAnswer(card,identity,evidence){
  const specimen=competitiveSpecimen(card.caseId,card.duel.role);
  function option(options,labels,correct){
    const label=labels[correct?0:1],match=options.find(item=>item.label===label);
    assert.ok(match,'Opción de la muestra asignada: '+label);
    return match.value;
  }
  return {op:'identify',partnerId:card.partnerId,name:option(card.names,specimen.names,identity),
    sign:option(card.signs,specimen.signs,evidence)};
}

test('el hallazgo guarda en la colección el valor adjudicado y respeta errores válidos repetidos',async()=>{
  const h=harness();h.start('one',1);
  const card=await h.call(1,'one',{op:'examine'}),correct=selection(card);
  const wrong={...correct,name:card.names.find(entry=>entry.value!==correct.name).value};
  const first=await h.call(1,'one',wrong);
  assert.equal(first.score.errors,1);assert.equal(first.score.available,8);
  assert.equal((await h.call(1,'one',wrong)).score.changed,false);
  const verified=await h.call(1,'one',correct);
  assert.equal(verified.score.awarded,8);assert.equal(verified.discovery.points,8);assert.equal(verified.awarded,8);
  assert.equal((await h.call(1,'one',correct)).awarded,0);
  assert.equal((await h.call(null,'one')).points,8);
});

test('el duelo mantiene cada nota personal al cambiar de modalidad y revela después sus dos criterios',async()=>{
  const h=harness();h.start('one',1);h.start('two',1);
  const sample=await h.call(1,'one',{op:'examine'}),answer=selection(sample);
  await h.call(1,'one',{...answer,name:sample.names.find(entry=>entry.value!==answer.name).value});
  h.pair();
  const examine={op:'examine',partnerId:'pair'};
  const a=await h.call(1,'one',examine),b=await h.call(1,'two',examine);
  assert.equal(a.score.available,8);assert.equal(b.score.available,10);
  const waiting=await h.call(1,'one',duelAnswer(a,true,true));
  assert.equal(waiting.score.awarded,0);assert.equal(waiting.duel.result,undefined);
  await h.call(1,'two',duelAnswer(b,true,true));
  for(const [uid,points] of [['one',8],['two',10]]){
    const result=await h.call(1,uid);
    assert.deepEqual(result.duel.result.scores,{A:2,B:2});assert.equal(result.duel.result.winner,null);
    assert.equal(result.discovery.points,points);assert.equal(result.score.awarded,points);
    assert.equal((await h.call(null,uid)).points,points);
  }
});

function unrevealed(card,foreign){
  assert.equal(card.duel.result,undefined);
  assert.equal(card.discovery,undefined);
  assert.equal(card.correct,undefined);
  for(const person of card.duel.participants){
    assert.deepEqual(Object.keys(person).sort(),['name','role','submitted']);
  }
  const wire=JSON.stringify(card);
  assert.ok(!wire.includes(foreign.clue),'La otra observación no llega a este cliente');
  assert.ok(!wire.includes(foreign.prompt),'El enunciado del otro expediente sigue privado');
}

test('cada aventura entrega dos fichas diferenciadas a las cuentas confirmadas del caso',async()=>{
  const h=harness();
  for(const id of ids){
    const partnerId='pair-'+id;
    h.pair({id:partnerId,caseId:id});
    const [a,b]=await Promise.all(['one','two'].map(uid=>h.call(id,uid,{op:'examine',partnerId})));
    assert.equal(a.caseId,id);assert.equal(b.caseId,id);
    assert.equal(a.duel.role,'A');assert.equal(b.duel.role,'B');
    assert.notEqual(a.prompt,b.prompt);
    assert.notEqual(a.clues[0].text,b.clues[0].text);
    assert.ok(a.names.every(option=>!b.names.some(other=>other.value===option.value)));
    assert.ok(a.signs.every(option=>!b.signs.some(other=>other.value===option.value)));
  }
});

test('el duelo guarda entregas independientes y revela el resultado a los dos solo al terminar',async()=>{
  const h=harness();h.start('one',1);h.start('two',1);h.pair();
  const examine={op:'examine',partnerId:'pair'};
  const owner=await h.call(1,'one',examine),guest=await h.call(1,'two',examine);
  assert.equal(owner.duel.role,'A');assert.equal(guest.duel.role,'B');
  const taskA=competitiveSpecimen(1,'A'),taskB=competitiveSpecimen(1,'B');
  assert.notEqual(taskA.prompt,taskB.prompt);
  assert.ok(JSON.stringify(owner).includes(taskA.prompt));
  assert.ok(JSON.stringify(guest).includes(taskB.prompt));
  unrevealed(owner,taskB);unrevealed(guest,taskA);
  const a=duelAnswer(owner,true,true),b=duelAnswer(guest,false,true);
  await assert.rejects(h.call(1,'one',{...b,role:'B'}),status(400));
  for(const uid of ['one','two'])assert.ok(!(await h.call(1,uid)).duel.participants.some(p=>p.submitted));
  const waiting=await h.call(1,'two',b);
  assert.equal(waiting.score.errors,0);
  assert.equal(waiting.duel.state,'waiting');unrevealed(waiting,taskA);
  await h.call(1,'two',duelAnswer(guest,true,true));
  for(const uid of ['one','two']){
    const latest=await h.call(1,uid);
    unrevealed(latest,uid==='one'?taskB:taskA);
    assert.deepEqual(latest.duel.participants.filter(p=>p.submitted).map(p=>p.role),['B']);
    assert.deepEqual((await h.call(null,uid)).entries,[]);
  }
  await h.call(1,'one',a);
  for(const [uid,perfect] of [['two',false],['one',true]]){
    const latest=await h.call(1,uid);
    assert.equal(latest.duel.state,'finished');
    assert.deepEqual(latest.duel.result.scores,{A:2,B:1});
    assert.equal(latest.duel.result.winner,'A');
    assert.deepEqual(latest.duel.result.own,{identification:perfect,evidence:true});
    assert.equal((await h.call(null,uid)).points,perfect?10:0);
  }
});

test('una entrega repetida en paralelo no cambia el primer intento ni duplica los puntos de la colección',async()=>{
  for(const perfect of [false,true]){
    const h=harness();h.start('one',1);h.start('two',1);h.pair();
    const entries=await Promise.all(['one','two'].map(uid=>h.call(1,uid,{op:'examine',partnerId:'pair'})));
    const [a,b]=entries.map(card=>duelAnswer(card,perfect,perfect));
    await Promise.all([h.call(1,'one',a),h.call(1,'one',a),h.call(1,'two',b),h.call(1,'two',b)]);
    await h.call(1,'one',duelAnswer(entries[0],!perfect,!perfect));
    for(const uid of ['one','two']){
      const final=await h.call(1,uid);
      assert.equal(final.duel.state,'finished');
      assert.equal(final.duel.result.winner,null);
      assert.deepEqual(final.duel.result.scores,perfect?{A:2,B:2}:{A:0,B:0});
      assert.equal((await h.call(null,uid)).total,perfect?1:0);
      assert.equal((await h.call(null,uid)).points,perfect?10:0);
    }
  }
});

test('la pareja preferida, la invitación pendiente y una tercera cuenta no pueden enviar por otro jugador',async()=>{
  const h=harness();for(const uid of ['one','two','outsider'])h.start(uid,1);
  h.get('one').preferredPartnerEmail='noa@example.test';
  assert.equal((await h.call(1,'one')).duel,undefined);
  await assert.rejects(h.call(1,'one',{op:'examine',partnerId:'pair'}),status(409));
  h.pair({status:'pending'});
  await assert.rejects(h.call(1,'one',{op:'examine',partnerId:'pair'}),status(409));
  h.pair({progress:{hourStep:1}});
  assert.equal((await h.call(1,'one')).duel,undefined);
  await assert.rejects(h.call(1,'one',{op:'examine',partnerId:'pair'}),status(409));
  h.pair();
  const guest=await h.call(1,'two',{op:'examine',partnerId:'pair'});
  const submission=duelAnswer(guest,true,true);
  await assert.rejects(h.call(1,'outsider',{...submission,uid:'two',role:'B'}),status(409));
  assert.equal((await h.call(1,'outsider')).duel,undefined);
  await assert.rejects(h.call(1,'two',{...submission,partnerId:null,mode:'solo'}),status(409));
  await assert.rejects(h.call(1,'two',{...submission,partnerId:'anterior'}),status(409));
  await assert.rejects(h.call(2,'two',{...submission,caseId:1}),status(409));
  assert.ok(!(await h.call(1,'one')).duel.participants.some(p=>p.submitted));
});

test('la puntuación anterior del modo solo sobrevive al duelo y a una nueva pareja',async()=>{
  const h=harness();for(const uid of ['one','two','three'])h.start(uid,1);
  const solo=await h.call(1,'one',{op:'examine'});
  await h.call(1,'one',selection(solo));
  const original=await h.call(null,'one');
  h.pair();
  const open=(uid,id)=>h.call(1,uid,{op:'examine',partnerId:id});
  const a=await open('one','pair'),b=await open('two','pair');
  await h.call(1,'one',duelAnswer(a,true,true));await h.call(1,'two',duelAnswer(b,true,true));
  assert.deepEqual(await h.call(null,'one'),original);
  assert.equal((await h.call(null,'two')).points,10);
  h.pair({id:'new-pair',guestId:'three',guestName:'Ada'});
  await assert.rejects(h.call(1,'one',duelAnswer(a,true,true)),status(409));
  const fresh=await open('one','new-pair');
  assert.ok(!fresh.duel.participants.some(p=>p.submitted));
  assert.equal(fresh.duel.result,undefined);
  assert.deepEqual(await h.call(null,'one'),original);
});

test('la ruta HTTP conserva la modalidad confirmada aunque la URL pida otra y la muestra antigua no decide el duelo',async()=>{
  const h=harness();h.start('one',1);h.start('two',1);h.pair();
  const path='/api/valdemar/explorer/1',examine={op:'examine',partnerId:'pair'};
  const owner=await (await h.http('one',path,examine)).json();
  const guest=await (await h.http('two',path,examine)).json();
  const direct=await h.http('one',path+'?mode=solo&role=B&uid=two');
  assert.equal(direct.status,200);
  const reopened=await direct.json();
  assert.equal(reopened.duel.role,'A');unrevealed(reopened,competitiveSpecimen(1,'B'));
  const otherAction=await h.http('two','/api/valdemar/cases/1/sample',{...duelAnswer(guest,true,true),answer:0});
  assert.equal(otherAction.status,200);
  assert.equal((await otherAction.json()).correct,true);
  assert.ok(!(await h.call(1,'two')).duel.participants.some(p=>p.submitted));
  await h.http('one',path,duelAnswer(owner,true,false));
  for(const url of ['/api/valdemar/cases/1','/api/valdemar/cases/1/pair-state']){
    const res=await h.http('two',url);
    assert.equal(res.status,200);
    assert.doesNotMatch(await res.text(),/"(?:explorerMatch|submissions|identification|scores)"\s*:/);
  }
  await h.http('two',path,duelAnswer(guest,true,true));
  const final=await (await h.http('one',path)).json();
  assert.deepEqual(final.duel.result.scores,{A:1,B:2});
  assert.equal(final.duel.result.winner,'B');
  assert.deepEqual(final.duel.result.own,{identification:true,evidence:false});
});

test('el modo, la etapa y el espacio editorial se validan antes de descubrir información',async()=>{
  const h=harness();
  await assert.rejects(h.call(2,'one'),status(409));
  h.start('one',1,'editorial',{hourStep:4,mansionEdition:'mansion',mansion:{current:1}});
  const pending=await h.call(1,'one',null,true);
  assert.equal(pending.locked,true);assert.equal(pending.location,undefined);assert.equal(pending.clues,undefined);
  await assert.rejects(h.call(1,'one',{op:'examine'},true),status(409));
  h.get('one').valdemarCaseProgress.editorial[1].mansion.current=2;
  const card=await h.call(1,'one',{op:'examine'},true);await h.call(1,'one',selection(card),true);
  assert.equal((await h.call(null,'one',null,true)).points,10);
  assert.equal((await h.call(null,'one')).points,0);
  await assert.rejects(h.call(49,'one'),status(404));
});
