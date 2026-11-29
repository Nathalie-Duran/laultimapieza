import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {mansionArcadeCatalog} from '../web/mansion-arcade-catalog.js';

const [roomSource,workshopSource]=await Promise.all([
  readFile(new URL('../web/mansion-arcade.js',import.meta.url),'utf8'),
  readFile(new URL('../web/ada-workshop.js',import.meta.url),'utf8')
]);
const pair={partnerId:'pareja-actual',partnerName:'Ada',role:'B'};

async function openFinal({partner=pair,shared,saved,solved=false}={}){
  const calls=[],captions=[];
  let Room;
  class Element{
    contains(){return true;}
    closest(){return null;}
    hasAttribute(){return false;}
    setAttribute(){}
    append(){}
    addEventListener(){}
    replaceChildren(){}
    querySelectorAll(){return [];}
    querySelector(){return new Element();}
    focus(){}
    set textContent(value){captions.push(value);}
  }
  const data={games:mansionArcadeCatalog.map(game=>({...game,solved:true})),finale:{available:true,solved},
    coop:partner&&{...partner,...(shared ? {workshops:{parte:shared}} : {})}};
  const window={AdaStations:{parte:{}},GameAccountBridge:{isSignedIn:()=>true,playerId:()=>'invitada',
    request(_path,payload){
      if(!payload)return Promise.resolve(data);
      calls.push(payload.workshop);
      return new Promise(()=>{});
    }}};
  const context={window,HTMLElement:Element,document:{createElement:()=>new Element()},
    customElements:{get:()=>Room,define:(_tag,constructor)=>{Room=constructor;}},
    sessionStorage:{getItem:key=>key==='lup.ada.puesto.invitada.parte'&&saved ? JSON.stringify(saved) : null},
    clearTimeout,setTimeout};
  runInNewContext(workshopSource,context);
  runInNewContext(roomSource,context);
  const room=new Room();
  await room.load();
  assert.match(room.innerHTML,solved?/Volver al desenlace/:/Reconstruir el parte/);
  room.clickControl({target:{closest:()=>({dataset:{act:'parte'}})}});
  assert.equal(calls.length,1);
  assert.equal(calls[0].op,'look');
  return {mode:calls[0].mode,role:calls[0].role,partnerId:calls[0].partnerId,captions};
}

test('al abrir el parte sin historial de pestaña se recupera la mesa compartida con el puesto asignado',async()=>{
  for(const shared of [
    {joined:false,partnerJoined:true,phase:'waiting'},
    {joined:false,partnerJoined:false,phase:'waiting'},
    {joined:true,partnerJoined:true,phase:'playing'},
    {joined:false,partnerJoined:false,phase:'solved'}
  ]){
    const first=await openFinal({shared,solved:shared.phase==='solved'});
    assert.equal(first.mode,'duo');
    assert.equal(first.role,'B');
    assert.equal(first.partnerId,pair.partnerId);
    assert.ok(first.captions.includes('Casa abandonada · Con Ada'));
  }
});

test('una elección expresa de solitario conserva su casa incluso si la pareja espera',async()=>{
  const shared={joined:true,partnerJoined:true,phase:'playing'};
  for(const role of ['A','B']){
    const first=await openFinal({shared,saved:{mode:'solo',role,partnerId:pair.partnerId}});
    assert.equal(first.mode,'solo');
    assert.equal(first.role,role);
    assert.equal(first.partnerId,undefined);
  }
});

test('sin mesa compartida el parte empieza en solitario; una pareja antigua no suplanta a la actual',async()=>{
  const old={mode:'duo',role:'A',partnerId:'pareja-anterior'};
  assert.equal((await openFinal()).mode,'solo');
  assert.equal((await openFinal({saved:old})).mode,'solo');
  assert.equal((await openFinal({partner:null,saved:old})).mode,'solo');
  const authentic=await openFinal({saved:{...old,partnerId:pair.partnerId}});
  assert.equal(authentic.mode,'duo');
  assert.equal(authentic.role,'B');
});
