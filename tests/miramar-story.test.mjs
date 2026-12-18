// Full narrative checks require the private edition, never stored in public CI.
const protectedTest=process.env.LUP_SOBRES_1812?test:test.skip;
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nights,saga,at,people,progressText,tip,lastDecision,ending,endings} from '../web/miramar/aventura.js';

import {verifyMove} from '../miramar-edicion.mjs';
import {archive} from '../miramar-archivo.mjs';
const marks=archive?.marks;
// Private answer fixtures are used for authoring checks, never committed or sent to clients.
const reference=process.env.MIRAMAR_REFERENCE?JSON.parse(await readFile(process.env.MIRAMAR_REFERENCE,'utf8')):null;
function readable(text,where){
  assert.equal(typeof text,'string',where);
  assert.ok(text.trim().length,where);
  assert.doesNotMatch(text,/\uFFFD/,where);
}
const scenes=nights.flatMap(n=>n.steps);
const desks=scenes.slice(1).flatMap((step,i)=>['a','b'].map(role=>({
  role,index:i+1,desk:step[role],where:progressText(i+1)+' · '+role+' · '+step.title
})));

protectedTest('Miramar · doce noches de seis pruebas, una postal y 142 puestos con pistas propias',()=>{
  assert.equal(nights.length,12);
  assert.equal(saga.length,3);
  assert.equal(scenes.length,72);
  assert.equal(desks.length,142);
  assert.equal(at(0).type,'postal');
  assert.equal(at(0).a,undefined);
  assert.equal(at(0).b,undefined);
  for(const [index,chapter] of nights.entries()){
    assert.equal(chapter.n,index+1);
    assert.equal(chapter.steps.length,6);
    readable(chapter.title,'Título de la noche '+chapter.n);
    readable(chapter.intro,chapter.title);
    for(const [j,step] of chapter.steps.entries()){
      const i=index*6+j;
      assert.equal(at(i),step);
      assert.equal(progressText(i),'Sesión '+chapter.n+' · Prueba '+(j+1));
      for(const field of ['title','intro','reveal'])readable(step[field],progressText(i)+' · '+field);
      if(i){
        assert.ok(step.a&&step.b,step.title);
        assert.notDeepEqual(step.a.clues,step.b.clues,step.title);
        assert.notEqual(step.a.task,step.b.task,step.title);
      }
    }
  }
});

test('Miramar · los dos papeles conservan a Clara y el relevo de Marcos por Vera comienza en la quinta noche',()=>{
  for(let i=0;i<72;i++){
    assert.deepEqual(people(i),{a:'Clara',b:i<24?'Marcos':'Vera'},progressText(i));
  }
});

protectedTest('Miramar · las siete mecánicas tienen mandos suficientes para reproducir cada respuesta',()=>{
  const found=new Set();
  for(const {index,role,desk,where} of desks){
    const {type,source,task,clues,items,count}=desk;
    assert.ok(Number.isInteger(count)&&count>0&&count<=32,where);
    assert.ok(!('answer' in desk),where);
    if(type==='choose')assert.equal(count,1,where);
    if(type==='order'||type==='multi')assert.ok(count<=items.length,where);
    if(type==='multi')assert.ok(count>1&&count<items.length,where);
    if(items)assert.equal(new Set(items).size,items.length,where);
    found.add(type);
    readable(source,where);readable(task,where);readable(tip[type],where);
    assert.ok(Array.isArray(clues)&&clues.length>0,where);
    for(const text of clues)readable(text,where);
    if(!reference)continue;
    const answer=reference[index][role][0];
    assert.equal(answer.length,count,where);
    assert.ok(Array.isArray(answer)&&answer.length>0,where);
    if(type==='map'){
      const cells=answer.map(cell=>{
        assert.match(cell,/^[A-D][1-4]$/,where);
        return [cell.charCodeAt(0),Number(cell[1])];
      });
      for(let j=1;j<cells.length;j++){
        const [x,y]=cells[j-1],[u,v]=cells[j];
        assert.equal(Math.abs(x-u)+Math.abs(y-v),1,where+' · casillas no contiguas');
      }
    }else if(type==='code'||type==='signal'){
      const max=type==='code'?9:1;
      assert.ok(answer.every(x=>Number.isInteger(x)&&x>=0&&x<=max),where);
    }else{
      assert.ok(Array.isArray(items)&&items.length>=2,where);
      for(const item of items)readable(item,where);
      assert.equal(new Set(items).size,items.length,where+' · opciones idénticas');
      assert.ok(answer.every(x=>Number.isInteger(x)&&x>=0&&x<items.length),where);
      if(type==='choose')assert.equal(answer.length,1,where);
      if(type==='multi'||type==='order')assert.equal(answer.length,new Set(answer).size,where);
      if(type==='multi')assert.ok(answer.length>1&&answer.length<items.length,where);
    }
  }
  assert.deepEqual([...found].sort(),['choose','code','dial','map','multi','order','signal']);
});

protectedTest('Miramar · 142 comprobaciones independientes y rechazo de entradas mal formadas',()=>{
  for(const {index,role,desk,where} of desks){
    const {type}=desk;
    const correct=(_,picks)=>verifyMove(index,role,picks);
    assert.equal(marks[index][role].length,1);
    assert.match(marks[index][role][0],/^[A-Za-z0-9_-]{43}$/);
    for(const input of [null,undefined,{},'1',[],[-1],Array(desk.count).fill('X')])assert.equal(correct(desk,input),false,where);
    if(!reference)continue;
    const answer=reference[index][role][0];
    const picks=answer.slice();
    assert.equal(correct(desk,picks),true,where);
    for(const input of [null,undefined,{},picks.join(''),[],picks.slice(1),[...picks,picks[0]]]){
      assert.equal(correct(desk,input),false,where);
    }
    const options=type==='map'?[...'ABCD'].flatMap(column=>[1,2,3,4].map(row=>column+row))
      :type==='code'?[0,1,2,3,4,5,6,7,8,9]:type==='signal'?[0,1]:[...desk.items.keys()];
    for(let i=0;i<picks.length;i++){
      for(const value of [...options,type==='map'?'Z9':-1]){
        if(value===picks[i])continue;
        const wrong=picks.slice();
        wrong[i]=value;
        assert.equal(correct(desk,wrong),false,where+' · índice '+i+' · alternativa '+value);
      }
    }
    if(type==='multi'){
      assert.equal(correct(desk,picks.slice().reverse()),true,where);
      assert.equal(correct(desk,[picks[1],...picks.slice(1)]),false,where);
    }else{
      const other=picks.findIndex(x=>x!==picks[0]);
      if(other>0){
        const swapped=picks.slice();
        [swapped[0],swapped[other]]=[swapped[other],swapped[0]];
        assert.equal(correct(desk,swapped),false,where);
      }
    }
    assert.deepEqual(answer,picks,where+' · no modificar la solución al evaluar');
  }
  assert.equal(verifyMove(72,'a',[0]),false);
  assert.equal(verifyMove(1,'c',[]),false);
});

protectedTest('Miramar · las 6.144 combinaciones de decisiones conducen a los tres finales previstos',()=>{
  const decisions=nights.slice(0,11).map(n=>n.decision);
  for(const d of decisions){
    readable(d.prompt,'Falta la pregunta de la noche');
    assert.equal(d.options.length,2);
    assert.deepEqual(d.options.map(o=>o[2]).sort(),[0,1]);
    for(const [label,text] of d.options){readable(label,d.prompt);readable(text,d.prompt);}
  }
  readable(lastDecision.prompt,'Decisión de la vigilia');
  assert.equal(lastDecision.options.length,3);
  for(const [label] of lastDecision.options)readable(label,lastDecision.prompt);
  assert.deepEqual(endings.map(e=>e.title),['La verdad','La hija perfecta','La versión oficial']);
  for(const e of endings)readable(e.text,e.title);
  const seen=new Set();
  for(let mask=0;mask<2**11;mask++){
    const history=decisions.map((_,i)=>(mask>>i)&1);
    for(const choice of [0,1,2]){
      const expected=choice;
      const branch=[...history,choice];
      for(const vera of [0,1,2])assert.equal(ending({...branch,vera}),endings[expected]);
      assert.equal(ending(branch),endings[expected],branch.join(','));
      assert.equal(ending({...branch}),endings[expected],'Historial de sala '+branch.join(','));
      seen.add(expected);
    }
  }
  assert.equal(seen.size,3);
});

// Read the JPEG frame header in Node so CI needs neither a browser nor a native decoder.
function jpegSize(bytes,name){
  assert.equal(bytes.readUInt16BE(0),0xffd8,name);
  assert.equal(bytes.readUInt16BE(bytes.length-2),0xffd9,name);
  for(let p=2;p+9<bytes.length;){
    const marker=bytes.readUInt16BE(p);
    if([0xffc0,0xffc1,0xffc2].includes(marker))return [bytes.readUInt16BE(p+7),bytes.readUInt16BE(p+5)];
    if(marker===0xffda)break;
    p+=2+bytes.readUInt16BE(p+2);
  }
  assert.fail('Sin dimensiones JPEG en '+name);
}
test('Miramar · las cuatro imágenes de la postal y las tres láminas son JPEG panorámicos completos',async()=>{
  for(const name of ['foto0','foto1','foto2','foto3','mar1','mar2','mar3']){
    const file=new URL('../web/miramar/'+name+'.jpg',import.meta.url);
    const bytes=await readFile(file);
    const [width,height]=jpegSize(bytes,name);
    assert.ok(width>=1024&&height>=540&&width>height,name);
  }
});
