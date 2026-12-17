import test from 'node:test';
import assert from 'node:assert/strict';
import {createGameApi} from '../game-api.mjs';
import {worldSeasonAccess} from '../valdemar-wallet.mjs';
import {getStages,getCase,inicio,catalog} from '../series.mjs';
import {SEASON_NAMES} from '../progression.mjs';
const escenas=getStages(1);

const route='/api/valdemar/cases/1';
const address=id=>id+'@example.test';
const solve=(n,world,air=false,id=1)=>({op:'solve',stage:n,world,answers:{tray:[...getStages(id)[n-1][world].answer],...(n===6?{air}:{})}});

// Two independently billed accounts go through the public controller and
// the real invitation flow. There is deliberately no old release or key.
function play(){
  const now=Date.now();
  const members={};
  for(const uid of ['uno','dos']){
    members[uid]={active:true,subscription:uid,
      cycles:[{id:uid,subscription:uid,start:now-60000,end:now+86400000,worldBlock:1}],
      preferredPartnerEmail:address(uid==='uno'?'dos':'uno'),valdemarCaseProgress:{paid:{}}};
  }
  let pair=null;
  const notices=[];
  const store={
    getMemberData:async uid=>structuredClone(members[uid]||{}),
    saveMemberData:async(uid,data)=>{members[uid]=structuredClone(data);},
    getCasePartner:async(uid,id)=>pair?.caseId===id && [pair.ownerId,pair.guestId].includes(uid)?structuredClone(pair):null,
    reservePartner:async()=>true,getProfile:async name=>({name}),
    listPartners:async()=>pair?[structuredClone(pair)]:[],
    savePartner:async row=>{pair=structuredClone(row);},
    createPartner:async row=>{pair=structuredClone(row);},
    closePartner:async()=>{pair=null;},
    enqueueMail:async()=>{},
    queuePlayNotice:async(uid,event)=>notices.push([uid,event])
  };
  let tail=Promise.resolve();
  const withStore=fn=>{
    const tx=tail.then(()=>fn(store));
    tail=tx.catch(()=>{});
    return tx;
  };
  const billing={membership:async(store,uid)=>{
    const data=await store.getMemberData(uid);
    return {canPlay:data.active===true,seasonAccess:worldSeasonAccess(data)};
  }};
  const origin='https://example.test';
  const api=createGameApi({withStore,billing,origins:[origin],verify:async request=>{
    const userId=request.headers.get('authorization');
    return {userId,name:userId,email:address(userId),emailVerified:true};
  }});
  async function ask(uid,path,input){
    const response=await api(new Request(origin+path,{method:input?'POST':'GET',
      headers:{authorization:uid,origin,'content-type':'application/json'},body:JSON.stringify(input)}));
    const data=await response.json();
    if(!response.ok)throw Object.assign(new Error(data.error),{status:response.status,code:data.code});
    return data;
  }
  const invite=(uid,caseId)=>ask(uid,'/api/partners/play',{caseId});
  const game=(uid,input)=>ask(uid,route+'/mansion',input?{partnerId:pair?.id,...input}:undefined);
  return {ask,game,members,notices,record:uid=>members[uid].valdemarCaseProgress.paid[1],
    async together(caseId=1){await invite('uno',caseId);await invite('dos',caseId);assert.equal(pair.status,'accepted');return pair;},
    solo:uid=>ask(uid,route+'/mode',{mode:'solo',mansionEntry:true})};
}

test('las 576 soluciones de pago se pueden introducir con sus mandos y las rutas solo cruzan lados',()=>{
  assert.equal(catalog.length,48);
  for(const entry of catalog)for(const scene of getStages(entry.id))for(const world of ['A','B']){
    const {device,answer}=scene[world];
    const label=scene.title+' · '+world;
    const {type,options,count,size,start,labels}=device;
    assert.equal(answer.length,count,label);
    if(type==='ruta'){
      assert.equal(answer[0],start,label);
      for(let i=1;i<answer.length;i++){
        const x=answer[i],y=answer[i-1];
        assert.equal(Math.abs(x%size-y%size)+Math.abs(Math.floor(x/size)-Math.floor(y/size)),1,label);
      }
    }
    const max=type==='ruta'?size**2:options.length;
    assert.ok(answer.every(choice=>Number.isSafeInteger(choice) && choice>=0 && choice<max),label);
    if(['discos','diales'].includes(type))assert.equal(count,labels.length,label);
    if(['ruta','cielo','peso','orden','seleccion'].includes(type))assert.equal(new Set(answer).size,count,label);
    if(['peso','seleccion'].includes(type))assert.deepEqual(answer,[...answer].sort((a,b)=>a-b),label);
  }
});

test('dos cuentas de pago necesitan ambas aportaciones en las seis pruebas y reciben un solo cierre',async()=>{
  const h=play();
  await assert.rejects(h.game('sinPase'),{status:402});
  assert.equal((await h.game('uno')).mansion,null);
  const pair=await h.together();
  const a=await h.game('uno'), b=await h.game('dos');
  assert.equal(a.partner.role,'A');assert.equal(b.partner.role,'B');
  assert.equal(a.mansion.version,4);assert.equal(a.mansion.current,1);
  assert.equal(escenas.length,6);
  assert.deepEqual(a.mansion.stage.hintOptions.map(h=>h.cost),[1,2,3]);
  await assert.rejects(h.game('uno',{...solve(1,'B'),paper:'B'}),{status:403});
  await assert.rejects(h.game('uno',{...solve(1,'A'),partnerId:'otra'}),{code:'PAIR_CHANGED'});
  const hint={op:'hint',stage:1,tier:'open',quotedCost:1};
  await assert.rejects(h.game('uno',{...hint,quotedCost:0}),{code:'HINT_PRICE_CHANGED'});
  assert.equal((await h.game('uno',hint)).mansion.balance,0);
  const shared=await h.game('dos',hint);
  assert.equal(shared.mansion.balance,1);assert.ok(shared.mansion.stage.hintOptions[0].text);
  for(let n=1;n<=6;n++){
    const [first,second]=n%2?['uno','dos']:['dos','uno'];
    const [left,right]=n%2?['A','B']:['B','A'];
    const open=await h.game(first);
    assert.equal(open.mansion.stage.title,escenas[n-1].title);
    assert.deepEqual(Object.keys(open.mansion.stage.desks),[left]);
    assert.equal(open.mansion.stage.desks[left].clue,escenas[n-1][left].clue);
    assert.doesNotMatch(JSON.stringify(open.mansion),/"answer"\s*:/);
    const half=await h.game(first,solve(n,left,true));
    assert.equal(half.mansion.current,n);
    assert.ok(!half.completed && !half.stageCompleted);
    assert.equal((await h.game(first,solve(n,left))).changed,false);
    const other=await h.game(second);
    assert.deepEqual(Object.keys(other.mansion.stage.desks),[right]);
    assert.deepEqual(other.mansion.stage.ready,[left]);
    assert.ok(!Object.hasOwn(other.mansion.stage.desks[right],'hint'));
    assert.doesNotMatch(JSON.stringify(other),/"votes"\s*:|"air"\s*:/);
    const poll=await h.ask(second,route+'/pair-state');
    assert.equal(poll.partner.id,pair.id);assert.equal(poll.mansionRevision,half.mansionRevision);
    const finish=await h.game(second,solve(n,right,true));
    assert.equal(finish.stageCompleted,n);
    assert.equal(finish.mansion.current,Math.min(n+1,6));
    assert.equal(finish.trialScore.solved,true);
    assert.ok(!Object.hasOwn(finish,'trialAnswer'));
    if(n===4){
      const {games}=await h.ask(first,'/api/valdemar/partidas');
      assert.equal(games[0].title,'Mi más sentido pésame');
      assert.equal(games[0].checkpoint.title,escenas[4].title);
      assert.equal(games[0].current,4);
    }
  }
  assert.equal((await h.game('dos',solve(6,'B'))).changed,false);
  for(const uid of ['uno','dos']){
    const final=await h.game(uid);
    assert.ok(final.mansion.ending);assert.equal(h.record(uid).choice,'mansion-sealed');
    assert.deepEqual(h.record(uid).mansion.votes,{A:true,B:true});
    assert.equal(final.mansion.ending.text,getCase(1).endings[1]);
    assert.equal(h.record(uid).mansionPairStages.length,6);
    const wallet=await h.ask(uid,'/api/valdemar/wallet');
    assert.equal(wallet.wallet.history.filter(x=>x.kind==='mansionEnding').length,1);
    assert.equal(h.notices.filter(([user,event])=>user===uid && event==='case_finished').length,1);
    assert.equal((await h.ask(uid,'/api/valdemar/partidas')).games[0].finished,true);
  }
});

test('no se retoman la estación ni la mansión retirada aunque se haya guardado el desenlace',async()=>{
  for(const edition of ['legacy','mansion']){
    const h=play(), user=h.members.uno;
    user.valdemarCaseProgress.paid[1]={mode:'solo',mansionEdition:edition,mansionLegacy:true,
      choice:edition==='legacy'?'destino-anterior':'mansion-sealed',hourStep:5,deduced:true,
      mansion:{version:1,current:15,completed:true,revision:82,items:['retirado'],missions:[]},
      mansionSoloStages:[1,2,3],mansionPairStages:[4,5]};
    user.valdemarCaseProgress.paid[2]={mode:'solo',choice:'vigilancia'};
    const others=structuredClone(user.valdemarCaseProgress.paid[2]);
    assert.ok(!(await h.ask('uno','/api/valdemar/partidas')).games.some(g=>g.id===1));
    const initial=await h.ask('uno',route);
    assert.equal(initial.mansion.current,1);assert.equal(initial.mansionRevision,0);
    assert.equal(initial.legacy,false);assert.equal(initial.edition,'mansion');
    assert.doesNotMatch(JSON.stringify(initial),/destino-anterior|retirado|stationScript/);
    await assert.rejects(h.game('uno',{op:'legacy'}),{code:'EDITION_UNAVAILABLE'});
    await assert.rejects(h.ask('uno',route+'/stage',{index:1}),{code:'EDITION_UNAVAILABLE'});
    await h.solo('uno');
    const record=h.record('uno');
    assert.equal(record.mansion.version,4);assert.equal(record.mansion.current,1);
    assert.ok(!record.deduced && !record.hourStep && !record.mansionSoloStages && !record.mansionPairStages);
    assert.deepEqual(h.members.uno.valdemarCaseProgress.paid[2],others);
    const index=await h.ask('uno','/api/valdemar/partidas');
    assert.equal(index.games.find(g=>g.id===1).finished,false);
    assert.ok(!index.access.completed.includes(1));
    assert.ok(!index.access.seasons[0].seal.earned.includes(1));
    assert.ok(worldSeasonAccess(h.members.uno).seasons[0].seal.earned.includes(1));
    assert.ok(!index.access.completed.includes(2));
    for(let n=1;n<=6;n++)for(const world of ['A','B'])await h.game('uno',solve(n,world,world==='B'));
    const final=await h.game('uno');
    assert.equal(final.mansion.ending.text,getCase(1).endings[2]);
    assert.equal(final.mansion.balance,initial.mansion.balance);
    assert.ok((await h.ask('uno','/api/valdemar/seasons')).completed.includes(1));
    assert.equal(h.notices.length,0);
  }
});

test('una pareja mixta comienza en la primera escena y descarta las pruebas de la edición retirada',async()=>{
  const h=play();
  h.members.uno.valdemarCaseProgress.paid[1]={mode:'solo',mansionEdition:'mansion',mansionLegacy:false,
    mansion:{...inicio(),version:1,current:14,revision:79},mansionSoloStages:[2,3]};
  await h.solo('dos');
  await h.game('dos',solve(1,'A'));await h.game('dos',solve(1,'B'));
  await h.together();
  assert.equal((await h.game('dos')).mansion.current,1);
  await h.game('dos',solve(1,'B'));await h.game('uno',solve(1,'A'));
  assert.equal(h.record('uno').mansion.version,4);
  assert.equal(h.record('uno').mansion.current,2);
  assert.equal(h.record('uno').mansionSoloStages,undefined);
  assert.equal(h.record('dos').mansion.current,2);
});

test('una pareja anterior conserva sus pases y ayudas pero debe resolver de nuevo ambas mitades',async()=>{
  const h=play();
  for(const uid of ['uno','dos']){
    const user=h.members[uid];
    user.valdemarCaseProgress.paid[1]={mode:'duo',mansionEdition:'legacy',mansionLegacy:true,
      choice:'estacion',hourStep:5,deduced:true,mansion:{...inicio(),version:1,current:15,completed:true,revision:94}};
    if(uid==='dos') user.valdemarSeasonOne={paid:{mansionHints:['1/open']}};
  }
  const pair=await h.together();
  const first=await h.game('uno');
  assert.equal(first.mansion.current,1);
  assert.equal(first.mansionRevision,0);
  assert.ok(first.mansion.stage.hintOptions[0].text);
  assert.equal(first.legacy,false);
  assert.equal((await h.ask('uno',route+'/pair-state')).mansionRevision,0);
  const half=await h.game('uno',solve(1,'A'));
  assert.equal(half.mansion.current,1);
  assert.equal((await h.game('dos')).mansionRevision,half.mansionRevision);
  h.members.dos.active=false;
  for(const cycle of h.members.dos.cycles)cycle.revoked=true;
  await assert.rejects(h.game('dos',solve(1,'B')),{status:402});
  await assert.rejects(h.game('uno',solve(1,'A')),{code:'PAIR_CHANGED'});
  h.members.dos.active=true;
  for(const cycle of h.members.dos.cycles)cycle.revoked=false;
  const second=await h.game('dos',solve(1,'B'));
  assert.equal(second.partner.id,pair.id);
  assert.equal(second.mansion.current,2);
  for(const uid of ['uno','dos']){
    const saved=h.record(uid);
    assert.equal(saved.mansion.version,4);
    assert.equal(saved.mansion.current,2);
    assert.equal(saved.mansionLegacy,false);
    assert.equal(saved.mansionEdition,'mansion');
  }
});

test('un error repetido se cuenta una sola vez y cada miembro conserva su propia puntuación',async()=>{
  const h=play();
  await h.together();
  const wrong=solve(1,'A');
  wrong.answers.tray.pop();
  await assert.rejects(h.game('uno',{...wrong,mission:'nox'}),{status:400});
  for(let i=0;i<2;i++){
    const failed=await h.game('uno',wrong);
    assert.equal(failed.correct,false);
    assert.equal(failed.mansion.current,1);
    assert.equal(failed.trialScore.errors,1);
  }
  assert.equal((await h.game('dos')).mansion.stage.score.errors,0);
  await h.game('dos',solve(1,'B'));
  await h.game('uno',solve(1,'A'));
  assert.equal(h.members.uno.trialScores.paid[1]['series4/1'].awarded,8);
  assert.equal(h.members.dos.trialScores.paid[1]['series4/1'].awarded,10);
});

function paidThrough(data,blocks) {
  const {subscription}=data;
  const now=Date.now();
  const day=86400000;
  data.cycles=Array.from({length:blocks},(_,i)=>({
    id:subscription+'-'+i,subscription,start:now-(blocks-1-i)*30*day-day,end:now-(blocks-2-i)*30*day-day,worldBlock:i+1
  }));
}

test('las dos cuentas recorren los 48 casos y cierran cada mundo sin ver el otro puesto ni el epílogo anticipado',async t=>{
  t.mock.timers.enable({apis:['Date'],now:Date.now()});
  const h=play();
  for(const uid of ['uno','dos'])paidThrough(h.members[uid],12);
  for(let id=1;id<=48;id++){
    // One session per evening, respecting invitation and action limits.
    t.mock.timers.tick(12*3600*1000);
    const chapter=getCase(id);
    const season=Math.ceil(id/12);
    const path='/api/valdemar/cases/'+id;
    const seal='/api/valdemar/seals/'+season;
    const game=(uid,post)=>h.ask(uid,path+'/mansion',post?{...post,partnerId:pair.id}:undefined);
    assert.equal(chapter.id,id);
    assert.equal(chapter.world,id===1?'Los que cobraron mi muerte':SEASON_NAMES[season-1]);
    assert.equal(getStages(id).length,6);
    await assert.rejects(h.ask('uno',seal),{code:'SEAL_INCOMPLETE'});
    if(id%12===1 && id<37)await assert.rejects(h.ask('dos','/api/valdemar/cases/'+(id+12)),{code:'PREVIOUS_SEASON_REQUIRED'});
    const pair=await h.together(id);
    assert.equal(pair.caseId,id);
    const entry=await h.ask('uno',path);
    assert.equal(entry.title,chapter.title);
    assert.equal(entry.mansion.id,id);
    assert.equal(entry.mansion.version,id===1?4:5);
    assert.equal(entry.mansion.total,6);
    assert.equal(entry.mansion.current,1);
    assert.equal(entry.mansion.preview,false);
    assert.equal(entry.mansion.role,'A');
    assert.deepEqual(entry.roles,chapter.roles);
    assert.doesNotMatch(JSON.stringify(entry),/"(answer|votes|endings|beats|epilogue)"\s*:/);
    assert.ok(!JSON.stringify(entry).includes(chapter.endings[0]));
    assert.ok(!JSON.stringify(entry).includes(chapter.epilogue));
    await assert.rejects(game('dos',solve(1,'A',false,id)),{status:403});
    const hint={op:'hint',stage:1,tier:'open',quotedCost:1};
    assert.equal(entry.mansion.stage.hintOptions[0].text,null);
    const bought=await game('uno',hint);
    assert.equal(bought.mansion.balance,entry.mansion.balance-1);
    assert.ok(bought.mansion.stage.hintOptions[0].text);
    const shared=await game('dos',hint);
    assert.equal(shared.changed,false);
    assert.ok(shared.mansion.stage.hintOptions[0].text);
    assert.equal(shared.mansion.balance,id);
    for(let n=1;n<=6;n++){
      const sign=(who,side)=>game(who,solve(n,side,id%3===1 || id%3===2&&side==='B',id));
      const first=await sign('dos','B');
      assert.ok(first.changed);
      assert.equal(first.mansion.current,n);
      assert.deepEqual(Object.keys(first.mansion.stage.desks),['B']);
      assert.deepEqual(first.mansion.stage.ready,['B']);
      assert.equal(first.mansion.history.length,n-1);
      assert.equal(Boolean(first.mansion.stage.vote),n===6);
      const poll=await h.ask('uno',path+'/pair-state');
      assert.equal(poll.mansionRevision,first.mansionRevision);
      assert.equal(poll.partner.role,'A');
      assert.doesNotMatch(JSON.stringify(poll),/"(votes|answer|desks|clue|stage|history)"\s*:/);
      const second=await sign('uno','A');
      assert.equal(second.stageCompleted,n);
      assert.equal(second.trialScore.awarded,10);
      assert.equal(second.trialScore.caseId,id);
      assert.equal(second.mansion.history.length,n);
      assert.equal(second.mansion.history.at(-1).result,getStages(id)[n-1].result);
      if(n!==6)assert.deepEqual(Object.keys(second.mansion.stage.desks),['A']);
      else assert.equal(second.mansion.ending.text,chapter.endings[id%3]);
    }
    const mine=await game('dos');
    assert.equal(mine.mansion.ending.text,chapter.endings[id%3]);
    assert.equal((await game('uno',solve(6,'A',false,id))).changed,false);
    for(const uid of ['uno','dos']){
      const record=h.members[uid].valdemarCaseProgress.paid[id];
      assert.deepEqual(record.mansionPairStages,[1,2,3,4,5,6]);
      assert.ok(record.mansion.completed);
      const receipts=h.members[uid].valdemarSeasonOne.paid.entries.filter(x=>x.caseId===id);
      assert.equal(receipts.filter(x=>x.amount===1).length,1);
      assert.equal(receipts.filter(x=>x.amount===-1).length,uid==='uno'?1:0);
      assert.equal(h.members[uid].trialScores.paid[id][id===1?'series4/6':'series5/6'].awarded,10);
    }
    if(id%12===0){
      assert.deepEqual(await h.ask('uno',seal),{number:season,title:chapter.world,epilogue:chapter.epilogue});
      const all=await h.ask('dos','/api/valdemar/partidas');
      assert.equal(all.access.completed.length,id);
      assert.equal(all.games.length,id);
      assert.ok(all.games.every(x=>x.finished&&x.current===6&&x.total===6));
      assert.equal(all.career.modes.cooperative,id*6);
      assert.equal(all.career.caseResults[id].stageCount,6);
    }
  }
  for(const uid of ['uno','dos']){
    assert.equal(h.notices.filter(([member,type])=>member===uid&&type==='board_finished').length,4);
    assert.equal(h.notices.filter(([member,type])=>member===uid&&type==='case_finished').length,44);
  }
});

test('la campaña ignora los cierres retirados sin retirar el acceso adquirido ni revelar el nuevo epílogo',async()=>{
  const h=play();
  const data=h.members.uno;
  paidThrough(data,4);
  for(let id=1;id<=12;id++)data.valdemarCaseProgress.paid[id]={
    mode:'solo',choice:'anterior',hourStep:5,mansion:{version:3,current:15,completed:true,revision:57}
  };
  const games=await h.ask('uno','/api/valdemar/partidas');
  assert.equal(games.games.length,0);
  assert.ok(games.access.availableCases.includes(13));
  assert.equal(games.access.seasons[0].seal.complete,false);
  await assert.rejects(h.ask('uno','/api/valdemar/seals/1'),{code:'SEAL_INCOMPLETE'});
  const next=await h.ask('uno','/api/valdemar/cases/13');
  assert.equal(next.title,getCase(13).title);
  assert.equal(next.mansion,null);
  await h.ask('uno','/api/valdemar/cases/13/mode',{mode:'solo'});
  const active=await h.ask('uno','/api/valdemar/cases/13/mansion');
  assert.equal(active.mansion.current,1);
  assert.equal(active.mansion.id,13);
  assert.deepEqual(Object.keys(active.mansion.stage.desks),['A','B']);
  await assert.rejects(h.ask('uno','/api/valdemar/cases/13/ending',{choice:'anterior'}),{code:'EDITION_UNAVAILABLE'});
  await assert.rejects(h.ask('uno','/api/valdemar/cases/17'),{code:'CASE_NOT_RELEASED'});
});

test('la edición nueva conserva el piloto, pases, ayudas y llaves sin arrastrar cierres ni errores',async()=>{
  const h=play();
  const user=h.members.uno;
  paidThrough(user,4);
  const records=user.valdemarCaseProgress.paid;
  for(let id=1;id<=12;id++)records[id]={
    mode:'solo',choice:'mansion-sealed',mansionSoloStages:[1,2,3,4,5,6],
    mansion:{...inicio(false,id),version:4,current:6,completed:true,revision:12,votes:{A:true,B:true}}
  };
  const pilot=structuredClone(records[1]);
  user.valdemarSeasonOne={paid:{mansionHints:['2/1/open']}};
  user.trialScores={paid:{2:{'series4/1':{skill:'Inteligencia',errors:3,awarded:4}}}};
  const index=await h.ask('uno','/api/valdemar/partidas');
  assert.deepEqual(index.games.map(g=>g.id),[1]);
  assert.deepEqual(index.access.completed,[1]);
  assert.ok(index.access.availableCases.includes(13));
  assert.deepEqual(index.access.seasons[0].seal.earned,[1]);
  await assert.rejects(h.ask('uno','/api/valdemar/seals/1'),{code:'SEAL_INCOMPLETE'});
  const next='/api/valdemar/cases/2';
  await h.ask('uno',next+'/mode',{mode:'solo'});
  const fresh=(await h.ask('uno',next)).mansion;
  assert.equal(fresh.version,5);
  assert.equal(fresh.current,1);
  assert.equal(fresh.revision,0);
  assert.equal(fresh.ending,null);
  assert.ok(fresh.stage.hintOptions[0].text);
  assert.equal(fresh.stage.score.key,'series5/1');
  assert.equal(fresh.stage.score.errors,0);
  assert.equal(fresh.stage.score.solved,false);
  for(let stage=1;stage<=6;stage++)for(const role of ['A','B']){
    await h.ask('uno',next+'/mansion',solve(stage,role,false,2));
  }
  const final=await h.ask('uno',next);
  assert.ok(final.mansion.completed||final.mansion.ending);
  assert.equal(final.mansion.balance,fresh.balance);
  const saved=h.members.uno;
  assert.deepEqual(saved.valdemarCaseProgress.paid[1],pilot);
  assert.equal(saved.valdemarSeasonOne.paid.entries.filter(r=>r.caseId===2 && r.amount===1).length,1);
  assert.equal(saved.trialScores.paid[2]['series5/1'].awarded,10);
  assert.equal(saved.trialScores.paid[2]['series4/1'].awarded,4);
  assert.deepEqual((await h.ask('uno','/api/valdemar/seasons')).completed,[1,2]);
});

test('las nuevas parejas no heredan secretos, votos ni medias respuestas de una partida previa',async()=>{
  for(const mixed of [true,false]){
    const h=play();
    for(const [uid,current] of [['uno',3],['dos',4]]){
      h.members[uid].valdemarCaseProgress.paid[2]={mode:'solo',mansion:{
        ...inicio(false,2),version:mixed && uid==='uno'?4:5,current,revision:7,panels:['A'],
        votes:{A:true},disclosed:{A:1},privateNote:'partida ajena'
      }};
    }
    const team=await h.together(2);
    if(!mixed)assert.deepEqual(team.progress.mansion,{...inicio(false,2),current:3});
    for(const uid of ['uno','dos']){
      const {mansion}=await h.ask(uid,'/api/valdemar/cases/2');
      assert.equal(mansion.version,5);
      assert.equal(mansion.current,mixed?1:3);
      assert.deepEqual(mansion.stage.ready,[]);
      assert.doesNotMatch(JSON.stringify(mansion),/partida ajena/);
    }
  }
});

test('una pareja que ya estaba vinculada sigue junta y reinicia el nuevo caso por las dos mesas',async()=>{
  const h=play();
  const team=await h.together(2);
  const old={...inicio(false,2),version:4,current:5,revision:9,panels:['B'],items:['pieza retirada']};
  team.progress.mansion=structuredClone(old);
  team.progress.mansionSharedHints=['2/1/open'];
  const path='/api/valdemar/cases/2';
  for(const uid of ['uno','dos']){
    h.members[uid].valdemarCaseProgress.paid[2]={mode:'duo',mansion:structuredClone(old),mansionPairStages:[1,2,3,4]};
    const poll=await h.ask(uid,path+'/pair-state');
    assert.equal(poll.partner.id,team.id);
    assert.equal(poll.mansionRevision,0);
    const {mansion}=await h.ask(uid,path);
    assert.equal(mansion.current,1);
    assert.equal(mansion.version,5);
    assert.deepEqual(mansion.stage.ready,[]);
    assert.ok(mansion.stage.hintOptions[0].text);
    assert.doesNotMatch(JSON.stringify(mansion),/pieza retirada/);
  }
  const solveFor=(uid,side)=>h.ask(uid,path+'/mansion',{...solve(1,side,false,2),partnerId:team.id});
  assert.equal((await solveFor('uno','A')).mansion.current,1);
  assert.equal((await solveFor('dos','B')).mansion.current,2);
  for(const uid of ['uno','dos']){
    const saved=h.members[uid].valdemarCaseProgress.paid[2];
    assert.deepEqual(saved.mansionPairStages,[1]);
    assert.equal(saved.mansion.version,5);
    assert.ok(!saved.mansion.items.includes('pieza retirada'));
  }
});

test('una confidencia solo llega a la otra pantalla al compartirla en un acierto propio',async()=>{
  const h=play();
  const pair=await h.together(2);
  const game=(uid,input)=>h.ask(uid,'/api/valdemar/cases/2/mansion',input?{...input,partnerId:pair.id}:undefined);
  const [a,b]=getCase(2).secret;
  const readB=()=>game('dos');
  assert.ok(!JSON.stringify(await readB()).includes(a));
  const request=solve(1,'A',false,2);
  request.answers.share=true;
  await assert.rejects(game('dos',request),{status:403});
  const miss=structuredClone(request);
  miss.answers.tray.pop();
  assert.equal((await game('uno',miss)).correct,false);
  assert.ok(!JSON.stringify(await readB()).includes(a));
  assert.equal((await game('uno',request)).correct,true);
  assert.ok((await readB()).mansion.stage.desks.B.received.includes(a));
  for(const uid of ['uno','dos']){
    const mode=await h.ask(uid,'/api/valdemar/cases/2/mode',{mode:'duo',partnerId:pair.id});
    const poll=await h.ask(uid,'/api/valdemar/cases/2/pair-state');
    const index=await h.ask(uid,'/api/valdemar/partidas');
    const wire=JSON.stringify([mode,poll,index]);
    assert.ok(!wire.includes(a)&&!wire.includes(b));
    assert.doesNotMatch(wire,/"(?:disclosed|received|votes|desks)"\s*:/);
  }
  const reply=solve(1,'B',false,2);
  reply.answers.share=false;
  assert.equal((await game('dos',reply)).stageCompleted,1);
  assert.ok(!JSON.stringify(await game('uno')).includes(b));
  assert.ok((await readB()).mansion.stage.desks.B.received.includes(a));
});
