import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {initial,move,view} from '../ada-espejo.mjs';

test('el carro cambia de paralaje, las lecturas antiguas no se mezclan y el cierre del otro puesto es único',()=>{
  let s=initial();
  const run=(role,action,value)=>move(s,role,{action,value});
  function reject(role,action,value){
    const prev=structuredClone(s),result=run(role,action,value);assert.equal(result.changed,false);assert.deepEqual(s,prev);return result;
  }
  reject('B','emitir','izquierda');reject('A','medir','izquierda');reject('A','inclinar','oblicuo');reject('B','abrir','roseta');
  assert.equal(view(s,'B').projection,null);assert.equal(view(s,'B').settings,undefined);
  assert.equal(view(s,'A').reading,undefined);assert.equal(view(s,'A').series,undefined);
  run('A','emitir','centro');run('B','medir','centro');
  run('A','emitir','izquierda');reject('B','medir','centro');
  assert.equal(view(s,'B').reading,-2);run('B','medir','izquierda');reject('B','medir','izquierda');
  s=structuredClone(s);run('A','emitir','derecha');assert.equal(view(s,'B').reading,2);
  run('B','medir','derecha');assert.equal(view(s,'A').ready,true);assert.equal(view(s,'A').reading,undefined);
  assert.equal(reject('A','inclinar','bajo').judged,true);run('A','inclinar','oblicuo');assert.match(view(s,'B').projection,/pétalos/);
  reject('A','emitir','centro');assert.equal(reject('B','abrir','hoja').judged,true);
  assert.equal(run('B','abrir','roseta').solved,true);assert.equal(reject('B','abrir','roseta').solved,undefined);
});

test('la pantalla ofrece una medida textual y comunica la muesca realmente leída',async()=>{
  const window={};runInNewContext(await readFile(new URL('../web/ada-espejo.js',import.meta.url),'utf8'),{window});
  const el=(tag,cls,txt)=>({tag,cls,txt,dataset:{},children:[],append(...items){this.children.push(...items);},
    setAttribute(k,v){this[k]=v;},addEventListener(k,fn){this[k]=fn;}});
  const walk=node=>[node,...node.children.flatMap(walk)];const s=initial(),commands=[];
  move(s,'A',{action:'emitir',value:'izquierda'});
  const nodes=walk(window.AdaStations.espejo.render(view(s,'B'),'B',el,(action,value)=>commands.push({action,value})));
  assert.equal(nodes.filter(n=>n.cls==='mirror-tick'&&n.dataset.lit).length,1);
  assert.ok(nodes.some(n=>n.role==='status'&&n.txt.includes('-2')));
  nodes.find(n=>n.txt==='Anotar la posición del reflejo').click();assert.deepEqual(commands[0],{action:'medir',value:'izquierda'});
});
