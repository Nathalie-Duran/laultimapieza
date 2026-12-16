import test from 'node:test';
import assert from 'node:assert/strict';
import {createGameApi} from '../game-api.mjs';
import {worldSeasonAccess} from '../valdemar-wallet.mjs';
import {escenas,inicio} from '../dos-mundos.mjs';

const route='/api/valdemar/cases/1';
const address=id=>id+'@example.test';
const solve=(n,world,air=false)=>({op:'solve',stage:n,world,answers:{tray:[...escenas[n-1][world].answer],...(n===15?{air}:{})}});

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
  const invite=uid=>ask(uid,'/api/partners/play',{caseId:1});
  const game=(uid,input)=>ask(uid,route+'/mansion',input?{partnerId:pair?.id,...input}:undefined);
  return {ask,game,members,notices,record:uid=>members[uid].valdemarCaseProgress.paid[1],
    async together(){await invite('uno');await invite('dos');assert.equal(pair.status,'accepted');return pair;},
    solo:uid=>ask(uid,route+'/mode',{mode:'solo',mansionEntry:true})};
}

test('las 30 soluciones se pueden introducir con sus mandos y las rutas solo cruzan lados',()=>{
  for(const scene of escenas)for(const world of ['A','B']){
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
    if(['ruta','cielo','peso','orden'].includes(type))assert.equal(new Set(answer).size,count,label);
    if(type==='peso')assert.deepEqual(answer,[...answer].sort((a,b)=>a-b),label);
  }
});

test('dos cuentas de pago necesitan ambas aportaciones en las quince pruebas y reciben un solo cierre',async()=>{
  const h=play();
  await assert.rejects(h.game('sinPase'),{status:402});
  assert.equal((await h.game('uno')).mansion,null);
  const pair=await h.together();
  const a=await h.game('uno'), b=await h.game('dos');
  assert.equal(a.partner.role,'A');assert.equal(b.partner.role,'B');
  assert.equal(a.mansion.version,3);assert.equal(a.mansion.current,1);
  assert.equal(escenas.length,15);
  assert.deepEqual(a.mansion.stage.hintOptions.map(h=>h.cost),[1,2,3]);
  await assert.rejects(h.game('uno',{...solve(1,'B'),paper:'B'}),{status:403});
  await assert.rejects(h.game('uno',{...solve(1,'A'),partnerId:'otra'}),{code:'PAIR_CHANGED'});
  const hint={op:'hint',stage:1,tier:'open',quotedCost:1};
  await assert.rejects(h.game('uno',{...hint,quotedCost:0}),{code:'HINT_PRICE_CHANGED'});
  assert.equal((await h.game('uno',hint)).mansion.balance,0);
  const shared=await h.game('dos',hint);
  assert.equal(shared.mansion.balance,1);assert.ok(shared.mansion.stage.hintOptions[0].text);
  for(let n=1;n<=15;n++){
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
    assert.equal(finish.mansion.current,Math.min(n+1,15));
    assert.equal(finish.trialScore.solved,true);
    assert.ok(!Object.hasOwn(finish,'trialAnswer'));
    if(n===4){
      const {games}=await h.ask(first,'/api/valdemar/partidas');
      assert.equal(games[0].title,'La novia de Valdemar');
      assert.equal(games[0].checkpoint.title,escenas[4].title);
      assert.equal(games[0].current,4);
    }
  }
  assert.equal((await h.game('dos',solve(15,'B'))).changed,false);
  for(const uid of ['uno','dos']){
    const final=await h.game(uid);
    assert.ok(final.mansion.ending);assert.equal(h.record(uid).choice,'mansion-sealed');
    assert.deepEqual(h.record(uid).mansion.votes,{A:true,B:true});
    assert.equal(final.mansion.ending.title,'El novio pide la palabra');
    assert.equal(h.record(uid).mansionPairStages.length,15);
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
    assert.equal(record.mansion.version,3);assert.equal(record.mansion.current,1);
    assert.ok(!record.deduced && !record.hourStep && !record.mansionSoloStages && !record.mansionPairStages);
    assert.deepEqual(h.members.uno.valdemarCaseProgress.paid[2],others);
    const index=await h.ask('uno','/api/valdemar/partidas');
    assert.equal(index.games.find(g=>g.id===1).finished,false);
    assert.ok(!index.access.completed.includes(1));
    assert.ok(index.access.seasons[0].seal.earned.includes(1));
    assert.ok(index.access.completed.includes(2));
    for(let n=1;n<=15;n++)for(const world of ['A','B'])await h.game('uno',solve(n,world,world==='B'));
    const final=await h.game('uno');
    assert.equal(final.mansion.ending.title,'Un bis para Vera');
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
  assert.equal(h.record('uno').mansion.version,3);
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
    assert.equal(saved.mansion.version,3);
    assert.equal(saved.mansion.current,2);
    assert.equal(saved.mansionLegacy,false);
    assert.equal(saved.mansionEdition,'mansion');
  }
});

test('un error repetido se cuenta una sola vez y cada miembro conserva su propia puntuación',async()=>{
  const h=play();
  await h.together();
  const wrong=solve(1,'A');
  [wrong.answers.tray[0],wrong.answers.tray[1]]=[wrong.answers.tray[1],wrong.answers.tray[0]];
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
  assert.equal(h.members.uno.trialScores.paid[1]['mansion/1'].awarded,8);
  assert.equal(h.members.dos.trialScores.paid[1]['mansion/1'].awarded,10);
});
