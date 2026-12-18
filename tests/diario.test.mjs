// Full narrative checks require the private edition, never stored in public CI.
const protectedTest=process.env.LUP_SOBRES_1812?test:test.skip;
import test from 'node:test';
import assert from 'node:assert/strict';
import {notebook,journalBody} from '../web/miramar/diario.js';
const state=(index,phase='play')=>({index,phase,history:{},notes:{}});
protectedTest('Las fichas y la historia avanzan solo al confirmar la prueba completa',()=>{
 for(let i=0;i<72;i++){
  const before=state(i),after=state(i,'reveal');
  assert.equal(notebook(before).entries.length,i);
  assert.deepEqual(notebook({...before,role:'a',ready:{a:true,b:false}}),notebook({...before,role:'b'}));
  const result=notebook(after);
  assert.equal(result.entries.length,i+1);
  assert.ok(result.entries[0].text);
  for(const card of result.cards)assert.ok(card.name);
  for(const tab of ['journal','questions','cast'])assert.doesNotMatch(journalBody(after,tab),/undefined|\[object Object\]/);
 }
});
protectedTest('Las preguntas se resuelven sin anticipar nombres ni respuestas',()=>{
 assert.doesNotMatch(journalBody(state(0),'journal'),/habitación 24|Alicia|Irene Costa/i);
 assert.ok(!notebook(state(0)).cases[0].answer);
 assert.ok(notebook(state(0,'reveal')).cases[0].answer);
 assert.doesNotMatch(journalBody(state(23),'cast'),/vuelto a abrazar|Alba|Oporto/);
 const cards=notebook(state(24)).cards;
 assert.ok(cards.find(c=>c.name==='Vera · Irene Costa').events.some(ev=>ev.n===6));
 assert.ok(!cards.some(c=>c.name==='Irene Costa'));
 assert.ok(cards.find(c=>c.name==='La mujer de rojo'));
 assert.doesNotMatch(journalBody(state(45),'cast'),/madre biológica/);
 assert.match(journalBody(state(45,'reveal'),'cast'),/madre biológica/);
 assert.doesNotMatch(journalBody(state(65),'cast'),/Él empujó/);
 assert.match(journalBody(state(65,'reveal'),'cast'),/Él empujó/);
});
protectedTest('El diario respeta la decisión final, conserva el misterio y escapa la dedicatoria',()=>{
 const game={...state(71,'done'),history:{11:1},notes:{inscription:'<b>prueba</b>'}};
 assert.deepEqual(notebook(game).cases.filter(q=>!q.answer).map(q=>q.q),['¿Quién es la mujer de rojo?']);
 assert.match(journalBody(game,'journal'),/La hija perfecta/);
 assert.doesNotMatch(journalBody(game,'journal'),/<b>prueba|La versión oficial/);
});
protectedTest('Las pistas de una prueba en curso no se filtran entre puestos',()=>{
 const drafts={a:{found:true,paper:true},b:{log:true,film:true}};
 const read=(role,index=0)=>journalBody({...state(index),role,drafts},'journal');
 assert.match(read('a'),/Caja 7/);
 assert.doesNotMatch(read('a'),/habitación 24/);
 assert.match(read('b'),/habitación 24/);
 assert.doesNotMatch(read('b'),/esquina superior/);
 drafts.a.seen=true;
 assert.match(read('a',1),/Mis pistas/);
 assert.doesNotMatch(read('b',1),/Mis pistas/);
});
