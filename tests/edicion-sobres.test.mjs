// Full narrative checks require the private edition, never stored in public CI.
const protectedTest=process.env.LUP_SOBRES_1812?test:test.skip;
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../server.mjs';
import {request} from './http-harness.mjs';
import {openLetters} from '../miramar-edicion.mjs';

protectedTest('La mesa solo recibe su documento y las escenas leídas, nunca el solucionario',()=>{
 for(let i=0;i<72;i++)for(const role of ['a','b']){
  const {chapters,final}=openLetters(i,'play',role);
  assert.equal(chapters.length,Math.floor(i/6)+1);
  assert.equal(final,undefined);
  assert.doesNotMatch(JSON.stringify(chapters),/"answer"|uso interno|solución\s*:/i);
  const c=chapters.at(-1),s=c.night.steps.at(-1),p=c.book.steps.at(-1);
  assert.equal(c.night.steps.length,i%6+1);
  assert.equal(s.reveal,undefined);
  assert.equal(p.scene,undefined);
  assert.equal(c.night.decision,undefined);
  if(i){
   const other=role==='a'?'b':'a';
   assert.equal(s[other],undefined);
   assert.equal(p[other],undefined);
   assert.ok(p[role]&&s[role].count);
  }
  const done=openLetters(i,'reveal',role);
  assert.ok(done.chapters.at(-1).night.steps.at(-1).reveal);
  assert.equal(!!done.final,i===71);
 }
});
protectedTest('Las fotos solo viajan al dispositivo correspondiente antes de compartir',()=>{
 const scene=(i,role,clara)=>openLetters(i,'reveal',role,0,{clara}).chapters[1].night.steps[5].reveal;
 assert.doesNotMatch(scene(11,'a'),/maleta/);
 assert.doesNotMatch(scene(11,'b'),/vestido rojo/);
 assert.doesNotMatch(scene(12,'b',1),/vestido rojo/);
 assert.match(scene(12,'b',0),/vestido rojo/);
 assert.match(scene(12,'a',1),/maleta/);
});
test('Los archivos y la API públicos no sirven claves, el cierre o las sesiones de pago',async t=>{
 const server=createApp();t.after(()=>server.close());
 const post=async data=>request(server,'/api/miramar',{method:'POST',headers:{Host:'www.laultimapieza.es',Origin:'https://www.laultimapieza.es','Content-Type':'application/json'},body:JSON.stringify(data)});
 for(const file of ['noches1','noches3','noches5','noches8','noches10','sesiones']){
  const res=await request(server,'/miramar/'+file+'.js?v=123');
  if(file!=='sesiones'){assert.equal(res.status,410);continue;}
  assert.equal(res.status,200);
  assert.doesNotMatch(await res.text(),/answer|reveal|keepsake|scene"|Hotel Bellavista|desenlace/i);
 }
 for(const file of ['desenlace.js','desenlace.js?final=0','../miramar-sellos.mjs']){
  assert.equal((await request(server,'/miramar/'+file)).status,404);
 }
 for(const action of ['leer','comprobar']){
  const res=await post({action,role:'a',index:1,phase:'play',picks:[0]});
  assert.equal(res.status,402);
 }
 const failed=await post({action:'comprobar',role:'b',index:0,picks:['toma',99]});
 assert.deepEqual(await failed.json(),{ok:false});
 const room=await (await post({action:'create',index:0})).json();
 const ready=await post({action:'ready',code:room.code,token:room.token,index:0});
 assert.equal(ready.status,409);
});


import {readEdition} from '../miramar-archivo.mjs';
test('Un proyecto sin clave no puede recuperar el contenido de los sobres',()=>{
 assert.equal(readEdition(''),null);
 assert.throws(()=>readEdition('0'.repeat(64)),/edición protegida/);
 assert.throws(()=>readEdition('corta'),/edición protegida/);
});
