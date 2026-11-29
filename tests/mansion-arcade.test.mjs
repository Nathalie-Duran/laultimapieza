import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {mansionArcadeRequest} from '../mansion-arcade.mjs';

const path='/api/valdemar/mansion/arcade';
const ids=['archivo','relojero','museo','cartas','jardin','espejo'];
function fixture(availableCases=[1,2,3,4]){
  const progress={paid:{1:{mansion:{scene:'sala-de-prueba',evidence:[]}}}};
  const data={valdemarCaseProgress:structuredClone(progress)};
  const store={
    getMemberData:async uid=>{assert.equal(uid,'ana');return structuredClone(data);},
    saveMemberData:async(uid,next)=>{assert.equal(uid,'ana');Object.assign(data,next);}
  };
  const billing={membership:async()=>({canPlay:availableCases.length>0,seasonAccess:{availableCases}})};
  const request=(method,input,editorial=false)=>mansionArcadeRequest({path,method,input,uid:'ana',editorial,billing,withStore:fn=>fn(store)});
  return {progress,data,request};
}

test('el catálogo separa las seis estaciones sin premio del parte y conserva los expedientes antiguos por ámbito',async()=>{
  const db=fixture();
  const oldReceipt=(id,amount)=>({kind:'mansionArcade',id,amount,caseId:1,season:1,at:1000});
  const oldWallets={paid:{entries:[oldReceipt('cartas',2)]},editorial:{entries:[oldReceipt('archivo',1)]}};
  db.data.valdemarSeasonOne=structuredClone(oldWallets);
  const {games,findings,finale}=await db.request('GET');
  assert.deepEqual(games.map(g=>g.id),ids);
  assert.ok(games.every(g=>g.prize===0));
  assert.ok(games.every(g=>Object.keys(g).sort().join(',')==='description,id,prize,score,solved,title'));
  assert.equal(games.find(g=>g.id==='cartas').score.legacy,true);
  assert.deepEqual(games.filter(g=>g.solved).map(g=>g.id),['cartas']);
  assert.deepEqual(findings.map(note=>note.id),['cartas']);
  assert.ok(findings[0].note.trim());
  assert.equal(finale.id,'parte');
  assert.equal(finale.prize,1);
  assert.equal(finale.available,false);
  assert.equal(finale.solved,false);
  assert.equal(finale.alreadyRewarded,true);
  const editorial=await db.request('GET',null,true);
  assert.deepEqual(editorial.games.filter(g=>g.solved).map(g=>g.id),['archivo']);
  assert.deepEqual(editorial.findings.map(note=>note.id),['archivo']);
  assert.deepEqual(db.data.valdemarSeasonOne,oldWallets);
  assert.deepEqual(db.data.valdemarCaseProgress,db.progress);
});

test('un tablero clásico registra su hallazgo una vez y los intentos incorrectos conservan el progreso',async()=>{
  const db=fixture();
  const invalid={
    archivo:['TEXTO','DE PRUEBA'],relojero:[18,18,18],museo:[0,0,0],
    cartas:{order:['a','a','a','a'],message:'PRUEBA'},jardin:[4,4,4,4],espejo:[-1,0,99]
  };
  for(const id of ids){
    for(const attempt of [null,true,{},invalid[id]]) {
      const result=await db.request('POST',{id,attempt,solved:true,reward:999});
      assert.equal(result.correct,false);assert.equal(result.awarded,0);
      if(result.score)assert.equal(result.score.available,8);
    }
  }
  assert.equal(db.data.valdemarSeasonOne,undefined);
  assert.deepEqual((await db.request('GET')).findings,[]);
  const correctClock={id:'relojero',attempt:[24,12,36]};
  for(let i=0;i<2;i++){
    const receipt=await db.request('POST',correctClock);
    assert.equal(receipt.correct,true);
    assert.equal(receipt.awarded,0);
  }
  const after=await db.request('GET');
  assert.deepEqual(after.games.filter(g=>g.solved).map(g=>g.id),['relojero']);
  assert.deepEqual(after.findings.map(note=>note.id),['relojero']);
  assert.ok(after.findings[0].note.trim());
  assert.equal(after.finale.available,false);
  assert.equal(after.finale.alreadyRewarded,false);
  assert.equal((db.data.valdemarSeasonOne?.paid?.entries||[]).filter(e=>e.amount>0).length,0);
  await assert.rejects(db.request('POST',{id:'otro'}),{status:400});
  await assert.rejects(db.request('DELETE'),{status:405});
  for(const available of [[],[5,6,7,8]]){
    const blocked=fixture(available);
    await assert.rejects(blocked.request('GET'),{code:'MANSION_ACCESS_REQUIRED'});
    await assert.rejects(blocked.request('POST',{id:'jardin',attempt:[]}),{code:'MANSION_ACCESS_REQUIRED'});
    assert.equal(blocked.data.valdemarSeasonOne,undefined);
  }
});

test('los controles de las seis salas respetan la confirmación del servidor y regresan a la aventura',async()=>{
  const db=fixture();
  const control={focus(){}}, elements=new Map(), events=[], posts=[];
  let confirmed=false;
  async function request(url,input,method='GET'){
    assert.equal(url,path);
    if(method==='GET')return db.request('GET');
    posts.push(input);
    return {correct:confirmed,awarded:0};
  }
  class Element {
    addEventListener(){} hasAttribute(){return true;} contains(){return true;}
    closest(){return null;} querySelector(){return control;} querySelectorAll(){return [];}
    dispatchEvent(e){events.push(e.type);}
  }
  const code=await readFile(new URL('../web/mansion-arcade.js',import.meta.url),'utf8');
  runInNewContext(code,{HTMLElement:Element,customElements:{get:id=>elements.get(id),define:(id,C)=>elements.set(id,C)},
    CustomEvent:class{constructor(type){this.type=type;}},window:{GameAccountBridge:{request,isSignedIn:()=>true}}});
  const C=elements.get('mansion-arcade'), element=new C();
  element.states={};
  await element.load();
  const click=(act,value)=>element.clickControl({target:{closest:()=>({dataset:{act,value},closest:()=>null})}});
  for(const id of ids){
    click('open',id);
    assert.match(element.innerHTML,/Volver a la aventura/);
    if(id!=='jardin'){
      const previous=posts.length;
      await element.check();assert.equal(posts.length,previous);
      assert.match(control.textContent,/Completa tu propuesta/);
    }
    const complete={archivo:{words:['TIRA','SELLO']},relojero:{teeth:[12,12,12]},museo:{items:[0,1,2]},cartas:{order:['h','b','z','l'],message:'NOTA'},espejo:{items:[0,1,2]}};
    Object.assign(element.states[id],complete[id]);
    await element.check();
    assert.equal(posts.at(-1).id,id);
    assert.ok(Object.hasOwn(posts.at(-1),'attempt'));
    assert.doesNotMatch(element.innerHTML,/Has ganado/);
    click('back');
  }
  confirmed=true;
  click('open','cartas');
  await element.check();
  assert.match(element.innerHTML,/Hallazgo registrado/);
  assert.doesNotMatch(element.innerHTML,/Has ganado|llaves? al resolver/i);
  click('return');
  assert.deepEqual(events,['mansion-arcade-close']);
});

test('la sala ofrece seis fichas a visitantes y reserva el jugador y el progreso para las cuentas con acceso',async t=>{
  const captures=new Map(),calls=[];
  let focused='';
  class Dialog {
    constructor(){this.events=new Map();this.dataset={};}
    setAttribute(name,value){this[name]=value;}
    addEventListener(name,listener){this.events.set(name,listener);}
    showModal(){this.open=true;}
    close(){this.open=false;this.events.get('close')?.();}
    remove(){this.removed=true;}
    querySelector(){return {focus:()=>{focused='dialog';}};}
  }
  class Room {
    closest(selector){return selector==='.reto-sala'?{}:null;}
    contains(){return true;}
    hasAttribute(){return false;}
    append(dialog){this.dialog=dialog;}
    querySelector(selector){return selector==='dialog[open]' && this.dialog?.open?this.dialog:null;}
    querySelectorAll(){return ids.map(value=>({dataset:{act:'detail',value},focus(){focused=value;}}));}
  }
  const page={GameAccountBridge:{isSignedIn:()=>false,request:async()=>{calls.push('guest');}}};
  const globals={window:page,document:{createElement:tag=>{assert.equal(tag,'dialog');return new Dialog();}},
    HTMLElement:Room,customElements:{get:id=>captures.get(id),define:(id,C)=>captures.set(id,C)}};
  for(const [name,value] of Object.entries(globals)){
    const original=Object.getOwnPropertyDescriptor(globalThis,name);
    Object.defineProperty(globalThis,name,{value,configurable:true});
    t.after(()=>{if(original)Object.defineProperty(globalThis,name,original);else delete globalThis[name];});
  }
  // Import the native component so the visitor takes its public-catalog import path.
  await import('../web/mansion-arcade.js');
  const Component=captures.get('mansion-arcade'),room=new Component();
  room.states={};
  const click=(act,value)=>room.clickControl({target:{closest:()=>({dataset:{act,value}})}});
  await room.load();
  assert.match(room.innerHTML,/<h1[^>]*>La sala de juegos de Ada/);
  assert.match(room.innerHTML,/class="ma87-scene"[^>]+sala-de-ada\.webp/);
  assert.deepEqual([...room.innerHTML.matchAll(/data-act="detail" data-value="([^"]+)"/g)].map(m=>m[1]),ids);
  assert.doesNotMatch(room.innerHTML,/class="ma87-progress"|data-act="open"/);
  for(const id of ids){
    click('detail',id);
    const dialog=room.dialog;
    assert.equal(dialog.open,true);
    assert.equal(focused,'dialog');
    assert.ok(dialog.innerHTML.includes('/sala-'+id+'.webp'));
    assert.match(dialog.innerHTML,/href="\/#planes"/);
    assert.match(dialog.innerHTML,/data-action="auth-login"/);
    assert.doesNotMatch(dialog.innerHTML,/data-act="open"|data-field=/);
    click('close-detail');
    assert.equal(dialog.removed,true);
    assert.equal(focused,id);
    click('open',id);
    assert.equal(room.current,undefined);
  }
  assert.deepEqual(calls,[]);
  const games=room.games.map(g=>({...g,solved:g.id==='cartas'||g.id==='jardin'}));
  page.GameAccountBridge={isSignedIn:()=>true,request:async url=>{calls.push(url);return {games};}};
  await room.load();
  assert.match(room.innerHTML,/2 de 6 estaciones resueltas/);
  assert.equal((room.innerHTML.match(/Hallazgo registrado/g)||[]).length,2);
  assert.match(room.innerHTML,/data-act="parte" disabled/);
  click('detail','cartas');
  assert.match(room.dialog.innerHTML,/data-act="open"[^>]+>Volver a jugar/);
  assert.doesNotMatch(room.dialog.innerHTML,/href="\/#planes"/);
  room.dialog.close();
  assert.equal(focused,'cartas');
  page.GameAccountBridge.request=async url=>{calls.push(url);throw Object.assign(Error('Acceso caducado'),{status:403});};
  await room.load();
  click('detail','jardin');
  assert.match(room.dialog.innerHTML,/href="\/#planes"/);
  assert.doesNotMatch(room.dialog.innerHTML,/data-act="open"|data-action="auth-login"/);
  assert.doesNotMatch(room.innerHTML,/class="ma87-progress"/);
  assert.deepEqual(calls,[path,path]);
});
