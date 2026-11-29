import test from 'node:test';
import assert from 'node:assert/strict';
import {mansionArcadeRequest} from '../mansion-arcade.mjs';
import {seasonArcadeRequest} from '../salas-temporada.mjs';
import {estacionesDeSala,validaEstacion} from '../salas-soluciones.mjs';
import {layouts,rooms} from './salas-fixture.mjs';

const cases=[1,13,25,37];
function harness(season){
  const caseId=cases[season-1];
  const row={id:'vinculo',caseId,ownerId:'ana',guestId:'bea',ownerName:'Ana',guestName:'Bea',status:'accepted',
    progress:{consentVersion:2,ownerScope:'paid',guestScope:'paid',currentStage:3}};
  const accounts={ana:{},bea:{}},allowed=new Set(['ana','bea']);
  let tail=Promise.resolve();
  const withStore=operation=>{
    const next=tail.then(async()=>{
      const members=structuredClone(accounts),pair=structuredClone(row);
      const res=await operation({
        async getCasePartner(uid,id){return (uid==='ana'||uid==='bea')&&id===caseId?pair:null;},
        async savePartner(updated){Object.assign(pair,updated);},
        async getMemberData(uid){return structuredClone(members[uid]||{});},
        async saveMemberData(uid,data){members[uid]=structuredClone(data);}
      });
      Object.assign(accounts,members);Object.assign(row,pair);return res;
    });
    tail=next.catch(()=>{});return next;
  };
  const billing={membership:async(_store,uid)=>({seasonAccess:{availableCases:allowed.has(uid)?[caseId]:[]}})};
  const request=(uid,input,editorial=false)=>(season===1?mansionArcadeRequest:seasonArcadeRequest)({uid,season,method:input?'POST':'GET',input,editorial,billing,withStore});
  return {caseId,row,accounts,allowed,request};
}
function crossCards(a,b){
  const marks=a.material.map(line=>line.split(' lleva la marca ')[1].slice(0,-1));
  const drawers=new Map(b.material.map(line=>line.slice('La marca '.length,-1).split(' indica el ')));
  const first=drawers.get(marks[0]),second=marks.findIndex(mark=>drawers.get(mark)===a.options[1].label);
  return [a.options.find(option=>option.label===first).id,b.options[second].id];
}

test('las dos fichas son complementarias; la preparación, la recompensa y la variante siguen al vínculo',async()=>{
  for(const season of [1,2,3,4]){
    const h=harness(season),id=season===1?'relojero':estacionesDeSala(season)[0];
    // Wheel ratios come from the three constraints displayed on the clock face.
    const attempt=season===1?[2*12,48/4,3*48/4]:layouts(rooms.find(r=>r.id===season).games[0]).find(a=>validaEstacion(season,id,a));
    const send=(uid,op,round,answer,payload)=>h.request(uid,{id,coop:{op,round,answer,partnerId:h.row.id},attempt:payload});
    const view=async uid=>(await h.request(uid)).coop;
    assert.equal((await view('ana')).role,'A');assert.equal((await view('bea')).role,'B');
    assert.deepEqual((await view('ana')).stations,{});
    const initial=(await send('ana','join')).coop.stations[id];
    assert.equal(initial.phase,'waiting');assert.equal(initial.card,undefined);
    const round=initial.round;
    await assert.rejects(send('ana','prepare',round,'1'),{status:409});
    await assert.rejects(send('ana','solve',round,null,attempt),{status:409});
    const b=(await send('bea','join',round)).coop.stations[id],a=(await view('ana')).stations[id];
    assert.equal(b.phase,'prepare');assert.notDeepEqual(a.card,b.card);assert.equal(a.card.answer,undefined);
    const answers=crossCards(a.card,b.card);
    assert.equal((await send('ana','prepare',round,'wrong')).correct,false);
    if(season===1){
      const wrong=a.card.options.find(option=>option.id!==answers[0]).id;
      assert.equal((await send('ana','prepare',round,wrong)).score.available,8);
      assert.equal((await send('ana','prepare',round,wrong)).score.changed,false);
    }
    assert.equal((await send('ana','prepare',round,answers[0])).correct,true);
    await assert.rejects(send('ana','solve',round,null,attempt),{status:409});
    assert.equal((await send('bea','prepare',round,answers[1])).coop.stations[id].phase,'play');
    assert.equal((await send('bea','solve',round,null,[])).correct,false);
    if(season===1){
      assert.equal((await send('bea','solve',round,null,[18,18,18])).score.available,8);
      assert.equal((await send('bea','solve',round,null,[18,18,18])).score.changed,false);
      assert.equal((await send('bea','solve',round,null,[12,18,18])).score.available,6);
    }
    const wins=await Promise.all([send('ana','solve',round,null,attempt),send('bea','solve',round,null,attempt)]);
    assert.deepEqual(wins.map(w=>w.awarded).sort(),season===1?[0,0]:[0,1]);
    if(season===1)assert.deepEqual(wins.map(w=>w.score.awarded),[8,6]);
    for(const [uid,member] of Object.entries(h.accounts)){
      const receipts=member.valdemarSeasonOne?.paid?.entries||[];
      if(season===1){
        assert.equal(receipts.length,0);
        assert.equal(member.valdemarCaseProgress.paid[1].adaCooperation[id],true);
        const summary=await h.request(uid);
        assert.deepEqual(summary.findings.map(f=>f.id),[id]);
        assert.ok(summary.findings[0].note);
        assert.equal(summary.finale.available,false);
        assert.equal(summary.finale.alreadyRewarded,false);
        assert.deepEqual(wins.map(w=>w.findings),[summary.findings,summary.findings]);
      }else{
        assert.equal(receipts.length,1);assert.equal(receipts[0].cooperative,true);assert.equal(receipts[0].amount,1);
      }
    }
    assert.equal((await view('bea')).stations[id].phase,'solved');
    const replay=(await send('bea','replay',round)).coop.stations[id];
    assert.equal(replay.phase,'waiting');assert.notEqual(replay.round,round);
    await assert.rejects(send('ana','solve',round,null,attempt),{status:409});
    await send('ana','join',replay.round);
    const newAnswers=crossCards((await view('ana')).stations[id].card,(await view('bea')).stations[id].card);
    assert.notDeepEqual(newAnswers,answers);
    await send('ana','prepare',replay.round,newAnswers[0]);await send('bea','prepare',replay.round,newAnswers[1]);
    assert.equal((await send('bea','solve',replay.round,null,attempt)).awarded,0);
    assert.equal(h.row.progress.currentStage,3);
  }
});

test('la galería muestra la presencia de ambos puestos sin revelar originales o testimonios del parte',async()=>{
  const h=harness(1);
  h.row.progress.adaStations={
    parte:{joined:2,solved:false,board:{source:'documento privado'},ending:'solo tras el cierre'},
    archivo:{joined:3,solved:false,board:{answer:'material privado'}},
    jardin:{joined:0,solved:true,ending:'hallazgo'},
    desconocida:{joined:3,solved:true}
  };
  const summary=async uid=>(await h.request(uid)).coop.workshops;
  const owner=await summary('ana'),guest=await summary('bea');
  assert.deepEqual(owner,{
    parte:{joined:false,partnerJoined:true,phase:'waiting',solved:false},
    archivo:{joined:true,partnerJoined:true,phase:'playing',solved:false},
    jardin:{joined:false,partnerJoined:false,phase:'solved',solved:true}
  });
  assert.deepEqual(guest.parte,{joined:true,partnerJoined:false,phase:'waiting',solved:false});
  for(const value of [{attempt:'respuesta'},{coop:{op:'join',partnerId:h.row.id}},{}]){
    await assert.rejects(h.request('ana',{id:'parte',...value}),{status:400});
  }
  assert.deepEqual(h.accounts,{ana:{},bea:{}});
  const other=harness(2);
  other.row.progress.adaStations=h.row.progress.adaStations;
  assert.equal((await other.request('ana')).coop.workshops,undefined);
});

test('una ronda de Ada ya resuelta recupera el hallazgo de ambas cuentas y mantiene los abonos anteriores',async()=>{
  const h=harness(1),id='relojero';
  h.row.progress.arcadeRounds={[id]:{round:'terminada',joined:3,prepared:3,solved:true}};
  h.accounts.ana.valdemarSeasonOne={paid:{entries:[{kind:'mansionArcade',id,amount:1,caseId:1,season:1}]}};
  h.accounts.bea.valdemarCaseProgress={paid:{1:{adaNotes:{[id]:'Nota anterior de la jugadora.'}}}};
  const oldWallet=structuredClone(h.accounts.ana.valdemarSeasonOne);
  const solve={id,coop:{op:'solve',partnerId:h.row.id,round:'terminada'}};
  assert.equal((await h.request('ana',solve)).awarded,0);
  const recovered=structuredClone(h.accounts);
  const again=await h.request('bea',solve);
  assert.equal(again.awarded,0);
  assert.equal(again.findings[0].note,'Nota anterior de la jugadora.');
  for(const account of Object.values(h.accounts))assert.equal(account.valdemarCaseProgress.paid[1].adaCooperation[id],true);
  assert.deepEqual(h.accounts,recovered);
  assert.deepEqual(h.accounts.ana.valdemarSeasonOne,oldWallet);
  assert.equal(h.accounts.bea.valdemarSeasonOne,undefined);
});

test('un recibo vacío o de otro caso no convierte una respuesta incorrecta en un hallazgo',async()=>{
  const h=harness(1),id='relojero';
  h.accounts.ana.valdemarSeasonOne={paid:{entries:[
    {kind:'mansionArcade',id,caseId:1,amount:0},
    {kind:'mansionArcade',id,caseId:2,amount:1},
    {kind:'mansionArcade',id,caseId:1,amount:15}
  ]}};
  const attempt=await h.request('ana',{id,attempt:[18,18,18]});
  assert.equal(attempt.correct,false);assert.equal(attempt.score.legacy,false);
  assert.deepEqual((await h.request('ana')).findings,[]);
});

test('retirarse invalida preparaciones antiguas; un permiso o vínculo cambiado impide acreditar a otras cuentas',async()=>{
  const h=harness(2),id='luces',send=(u,op,round,partnerId='vinculo')=>h.request(u,{id,coop:{op,round,partnerId,answer:'1'}});
  let round=(await send('ana','join')).coop.stations[id].round;
  await send('bea','join',round);const quit=(await send('bea','leave',round)).coop.stations[id];
  assert.notEqual(quit.round,round);assert.equal(quit.joined,false);assert.equal(quit.partnerJoined,true);
  await assert.rejects(send('bea','prepare',round),{status:409});round=quit.round;
  await assert.rejects(send('bea','join',round,'otro-vinculo'),{status:409});
  h.allowed.delete('bea');
  assert.equal((await h.request('ana')).coop,null);
  await assert.rejects(send('ana','prepare',round),{status:409});
  await assert.rejects(send('bea','join',round),{status:403});
  h.allowed.add('bea');h.row.status='pending';
  assert.equal((await h.request('ana')).coop,null);
  h.row.status='accepted';h.row.progress.consentVersion=1;
  assert.equal((await h.request('ana')).coop,null);
  h.row.progress.consentVersion=2;assert.equal((await h.request('ana',null,true)).coop,null);
  assert.deepEqual(h.accounts,{ana:{},bea:{}});
});
