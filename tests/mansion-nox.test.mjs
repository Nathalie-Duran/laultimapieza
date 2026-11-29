import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {createMansionRules,startMansion} from '../mansion-episode.mjs';
import {mansionFixture} from './mansion-fixture.mjs';

function game(mode='duo'){
  const edition=structuredClone(mansionFixture);edition.title='El secreto de los dos mundos';
  const rules=createMansionRules(edition),record={};
  startMansion(record).current=2;
  const session=(world,pairId='pareja-1')=>({uid:mode==='solo'?'individual':world==='A'?'habitante':'cronista',pairId:mode==='solo'?null:pairId});
  const role=world=>mode==='solo'?'solo':world;
  const play=(world,value,pair='pareja-1')=>rules.applyMansion(record,role(world),{stage:2,mission:'nox',world,...value},session(world,pair));
  const act=(world,action,place)=>play(world,{op:'act',action,place});
  const wait=()=>play('A',{op:'solve',answers:{refugio:'esperar'}});
  const view=(world,pair='pareja-1')=>rules.inspectMansion(record,role(world),undefined,session(world,pair)).missions.find(q=>q.id==='nox');
  return {record,rules,play,act,wait,view};
}
function inspectAll(g){
  for(const place of ['alfeizar','cortina','rejilla','banco'])g.act('B','nox-examinar',place);
}
function trail(g,second='cortina'){
  for(const place of ['alfeizar',second,'banco'])g.act('B','nox-trazar',place);
}
for(const mode of ['solo','duo'])test('Nox combina las dos observaciones, reúne a ambas casas y concede la llave una vez en '+mode,()=>{
  const g=game(mode);
  assert.equal(g.view('A').controls.length,0);
  inspectAll(g);trail(g,'rejilla');
  assert.equal(g.act('B','nox-confirmar').changed,false);
  g.act('A','nox-escuchar');
  assert.match(g.view('A').nox.A.observation,/sigue la tela/);
  assert.match(g.view('B').nox.B.places.find(p=>p.id==='banco').text,/ventana/);
  if(mode==='duo'){
    assert.equal(g.view('A').nox.B,undefined);assert.equal(g.view('B').nox.A,undefined);
    assert.throws(()=>g.play('A',{world:'B',op:'act',action:'nox-confirmar'}),e=>e.status===403);
    assert.throws(()=>g.play('B',{op:'solve',answers:{refugio:'esperar'}}),e=>e.status===403);
  }
  assert.equal(g.act('B','nox-confirmar').missionReward,undefined);
  assert.match(g.view('B').nox.B.feedback,/no encaja/);
  assert.equal(g.act('B','nox-confirmar').changed,false);
  g.act('B','nox-borrar');trail(g);g.act('B','nox-confirmar');
  const receipt=g.record.mansion.nox.confirmedBy;assert.equal(receipt.world,'B');assert.equal(receipt.uid,mode==='solo'?'individual':'cronista');
  assert.equal(g.act('B','nox-confirmar').changed,false);
  const first=g.wait();assert.match(first.message,/descubierto/);assert.equal(first.missionReward,undefined);
  for(const action of ['nox-bajar-cortina','nox-calzar-rejilla','nox-extender-manta','nox-entrada-puerta'])g.act('A',action);
  assert.match(g.wait().message,/corta el acceso/);assert.equal(g.wait().changed,false);
  g.record.mansion=structuredClone(g.record.mansion);g.act('A','nox-entrada-ventana');
  assert.equal(g.wait().missionReward,1);assert.equal(g.wait().missionReward,undefined);
  assert.equal(g.record.mansion.current,2);assert.deepEqual(g.record.mansion.missions,['nox']);
  assert.equal(g.record.mansion.nox.finishedBy.uid,mode==='solo'?'individual':'habitante');
  assert.match(g.rules.inspectMansion(g.record).album.find(e=>e.id==='nox').text,/grieta/);
});
test('el refugio conserva las misiones resueltas y separa las confirmaciones de parejas distintas',()=>{
  const g=game();g.act('A','nox-escuchar');inspectAll(g);trail(g);g.act('B','nox-confirmar');
  assert.equal(g.view('A','otra-pareja').nox.heard,false);assert.equal(g.view('B','otra-pareja').nox.confirmed,false);
  assert.equal(g.rules.inspectMansion(g.record,'solo',undefined,{uid:'habitante',pairId:null}).missions.find(q=>q.id==='nox').nox.confirmed,false);
  assert.throws(()=>g.rules.applyMansion(g.record,'A',{stage:2,mission:'nox',world:'A',op:'act',action:'nox-bajar-cortina'},
    {uid:'cronista',pairId:'pareja-1'}),e=>e.status===403);
  g.record.mansion={...g.record.mansion,missions:['nox']};delete g.record.mansion.nox;
  assert.equal(g.view('A').completed,true);assert.equal(g.wait().changed,false);assert.equal(g.wait().missionReward,undefined);
  g.record.mansion.missions=[];g.record.mansion.current=1;
  assert.equal(g.rules.inspectMansion(g.record).missions.find(q=>q.id==='nox').nox,undefined);
  assert.throws(()=>g.rules.applyMansion(g.record,'solo',{op:'act',mission:'nox',stage:1,world:'A',action:'nox-escuchar'}),e=>e.status===409);
});

test('cada puesto presenta sus acciones jugables y etiquetas accesibles sobre la escena de su época',async()=>{
  class Node{
    constructor(tag,cls,text){this.tag=tag;this.className=cls;this.textContent=text;this.children=[];this.attrs={};this.style={setProperty(){}};}
    append(...nodes){this.children.push(...nodes);}
    replaceChildren(...nodes){this.children=nodes;}
    setAttribute(k,v){this.attrs[k]=v;}
    all(){return [this,...this.children.flatMap(n=>n.all())];}
  }
  const ctx={window:{}};runInNewContext(await readFile(new URL('../web/mansion-nox-refugio.js',import.meta.url),'utf8'),ctx);
  const el=(tag,cls,text)=>new Node(tag,cls,text);
  const button=(text,move,cls)=>Object.assign(el('button',cls,text),{click:move});
  const g=game();const seen=[];
  function draw(world,draft={}){
    return ctx.window.MansionNox.render({mission:g.view(world),world,mode:'duo',draft,el,button,move:cmd=>{seen.push(cmd);return g.play(world,cmd);}});
  }
  const by=(box,label)=>{const node=box.all().find(n=>n.tag==='button'&&n.textContent===label);assert.ok(node,label);return node;};
  let a=draw('A');assert.match(a.all().find(n=>n.tag==='img').src,/-A\.webp$/);
  by(a,'Escuchar a Nox').click();assert.equal(seen.at(-1).action,'nox-escuchar');
  const draft={};let b=draw('B',draft);by(b,'Banco bajo').click();b=draw('B',draft);
  assert.match(b.all().find(n=>n.tag==='p'&&n.textContent?.includes('telarañas')).textContent,/ventana/);
  by(b,'Marcar banco bajo').click();assert.equal(seen.at(-1).place,'banco');
  assert.match(b.all().find(n=>n.tag==='img').src,/-B\.webp$/);
});
