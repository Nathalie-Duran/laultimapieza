import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {initial,move,view} from '../ada-museo.mjs';

test('las dos iluminaciones de la vitrina correcta y la ficha del archivo permiten registrar un único préstamo',()=>{
  let s=initial();
  const run=(role,action,value)=>move(s,role,{action,value});
  function rejected(role,action,value){
    const previous=structuredClone(s);const r=run(role,action,value);
    assert.equal(r.changed,false);assert.deepEqual(s,previous);return r;
  }
  assert.deepEqual(initial(),s);rejected('B','luz','trasera');rejected('A','identificar','lente');
  rejected('B','identificar','lente');rejected('A','luz','rasante');rejected('A','vitrina','__proto__');
  run('A','vitrina','mapa');run('A','luz','rasante');run('A','luz','trasera');
  assert.equal(view(s,'B').impressionReady,false);
  run('A','vitrina','reloj');run('A','luz','trasera');
  assert.match(view(s,'A').reading,/tres rayas/);assert.equal(view(s,'B').impressionReady,false);
  run('A','luz','rasante');rejected('A','luz','rasante');
  assert.equal(view(s,'B').impressionReady,true);assert.match(view(s,'A').reading,/dos apoyos/);
  assert.equal(view(s,'B').notes,undefined);assert.equal(view(s,'A').catalog,undefined);
  assert.equal(rejected('B','identificar','octante').judged,true);
  run('B','identificar','lente');assert.equal(view(s,'B').receipt,'27');
  rejected('B','identificar','lente');assert.equal(view(s,'A').receipt,undefined);
  s=structuredClone(s);run('A','consultar','14');
  assert.equal(rejected('A','anotar','faro').judged,true);
  run('A','consultar','27');assert.match(view(s,'A').pageText,/torrero/);
  assert.equal(rejected('A','anotar','mapas').judged,true);
  assert.equal(run('A','anotar','faro').solved,true);assert.equal(rejected('A','anotar','faro').solved,undefined);
});

test('las fichas bloquean la identificación antes de las dos lecturas y separan los dos puestos',async()=>{
  const window={};runInNewContext(await readFile(new URL('../web/ada-museo.js',import.meta.url),'utf8'),{window});
  const el=(tag,cls,txt)=>({tag,cls,txt,dataset:{},children:[],append(...items){this.children.push(...items);},
    setAttribute(k,v){this[k]=v;},addEventListener(k,fn){this[k]=fn;}});
  const walk=node=>[node,...node.children.flatMap(walk)];const s=initial(),actions=[];
  const draw=role=>walk(window.AdaStations.museo.render(view(s,role),role,el,(action,value)=>actions.push({action,value})));
  let b=draw('B');assert.ok(b.filter(n=>n.tag==='button').every(n=>n.disabled));
  assert.equal(b.some(n=>n.tag==='img'),false);
  const a=draw('A');a.find(n=>n.txt==='Vitrina del reloj').click();assert.deepEqual(actions[0],{action:'vitrina',value:'reloj'});
  move(s,'A',actions[0]);move(s,'A',{action:'luz',value:'rasante'});move(s,'A',{action:'luz',value:'trasera'});
  b=draw('B');const identify=b.find(n=>n.txt==='Identificar lente de fresnel');
  assert.equal(identify.disabled,false);identify.click();assert.deepEqual(actions[1],{action:'identificar',value:'lente'});
});
