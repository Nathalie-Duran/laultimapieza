import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {catalog,shop,getStages,inicio,jugar,vista,ayuda} from '../series.mjs';

const all=c=>[...getStages(c.id,true),...getStages(c.id)];
const play=(s,r,share=false,air=false)=>{
  const scene=getStages(s.id,s.preview)[s.current-1],d=scene[r];
  const tray=d.device.type==='seleccion'?[...d.answer].reverse():d.answer;
  return jugar(s,r,{world:r,stage:s.current,answers:{tray,share,air}});
};
test('el piloto queda aislado y las otras 47 historias no contienen pruebas generadas ni fichas duplicadas',()=>{
 assert.equal(inicio(false,1).version,4);
 const cards=new Set(),clues=new Set(),spots=new Set();
 const corpus=JSON.stringify(shop);
 for(const c of catalog.slice(1)){
   assert.equal(inicio(true,c.id).version,5);
   assert.ok(!cards.has(c.title)); cards.add(c.title);
   assert.equal(c.beats.length,8);
   assert.equal(new Set(c.endings).size,3);
   assert.equal(new Set(c.secret).size,2);
   assert.equal(c.keepsake.length,3);
   for(const secret of c.secret)assert.ok(secret&&!corpus.includes(secret));
   if(c.keepsake[1]) {
     assert.ok(c.keepsake[1]>c.id&&Math.ceil(c.keepsake[1]/12)===Math.ceil(c.id/12),c.title);
     const s=inicio(false,c.keepsake[1]);
     const returns=Array.from({length:6},(_,i)=>vista({...s,current:i+1},'A').stage.relics.map(r=>r.item)).flat();
     assert.ok(returns.includes(c.keepsake[0]));
   }
   for(const [i,scene] of all(c).entries()){
     assert.ok(scene.title&&scene.brief&&scene.result);
     assert.notEqual(scene.A.art,scene.B.art);
     for(const [r,other] of [['A','B'],['B','A']]){
       const p=scene[r],d=p.device;
       spots.add(p.art);clues.add(p.clue);
       assert.equal(p.clue,c.beats[i][other==='A'?3:4][2]);
       assert.ok(p.answer.length&&p.task&&p.clue);
       assert.ok(p.answer.every(x=>Number.isSafeInteger(x)&&x>=0&&x<(d.type==='ruta'?25:d.options.length)),c.title+' '+scene.title);
       if(d.type==='ruta')assert.ok(p.answer.slice(1).every((v,k)=>Math.abs(v%5-p.answer[k]%5)+Math.abs(Math.floor(v/5)-Math.floor(p.answer[k]/5))===1));
       if(d.labels)assert.equal(d.count,d.labels.length);
       if(['seleccion','orden','peso','cielo','ruta'].includes(d.type))assert.equal(p.answer.length,new Set(p.answer).size);
       if(d.type==='peso'){
         const target=p.answer.reduce((t,j)=>t+d.weights[j],0);
         let matches=0;
         for(let mask=1;mask<2**d.weights.length;mask++){
           const set=d.weights.filter((_,k)=>mask>>k&1);
           if(set.length===d.count&&set.reduce((a,b)=>a+b,0)===target)matches++;
         }
         assert.equal(matches,1,c.title+' '+scene.title);
       }
     }
   }
 }
 assert.equal(cards.size,47);
 assert.equal(clues.size,752);
 for(const img of spots)assert.ok(existsSync(new URL('../web'+img,import.meta.url)),img);
});
test('47 prólogos, 47 investigaciones completas y sus tres decisiones finales en ambas pantallas',()=>{
 for(const c of catalog.slice(1))for(const votes of [null,[false,false],[true,true],[false,true]]){
   const s=inicio(!votes,c.id);
   for(let i=1;i<=(votes?6:2);i++){
     const a=vista(s,'A'),b=vista(s,'B');
     assert.deepEqual(Object.keys(a.stage.desks),['A']);
     assert.deepEqual(Object.keys(b.stage.desks),['B']);
     assert.ok(!JSON.stringify(a).includes(c.secret[1]));
     assert.ok(!JSON.stringify(b).includes(c.secret[0]));
     assert.ok(!/undefined|NaN/.test(ayuda(s,'solo','solution')));
     assert.equal(play(s,'B',false,votes?.[1]).correct,true);
     assert.equal(play(s,'B',true,votes?.[1]).changed,false);
     assert.equal(s.current,i);
     assert.equal(play(s,'A',false,votes?.[0]).correct,true);
   }
   assert.equal(s.completed,true);
   const v=vista(s,'A');
   assert.equal(v.history.length,votes?6:2);
   if(votes)assert.equal(v.ending.text,c.endings[votes[0]===votes[1]?+votes[0]:2]);
   else assert.equal(v.ending.title,c.beats[2][0]);
 }
});
test('una confidencia solo llega al destinatario al resolver y aceptar compartirla, incluso en la última escena',()=>{
 for(const c of catalog.slice(1)){
   const s=inicio(false,c.id);
   assert.equal(jugar(s,'A',{world:'A',stage:1,answers:{tray:[],share:true}}).correct,false);
   assert.equal(vista(s,'B').stage.desks.B.received,'');
   const start=vista(s,'B').stage.bond;
   for(let n=1;n<=6;n++){
     play(s,'A',n===2);
     if(n>=2)assert.ok(vista(s,'B').stage.desks.B.received.includes(c.secret[0]));
     assert.equal(vista(s,'A').stage.desks.A.received,'');
     play(s,'B',n===6);
   }
   assert.ok(vista(s,'A').ending.received.includes(c.secret[1]));
   assert.notEqual(vista(s,'A').ending.bond,start);
   assert.deepEqual(s.disclosed,{A:2,B:6});
 }
});