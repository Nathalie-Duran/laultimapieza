import test from 'node:test';
import assert from 'node:assert/strict';
import { miramarApi } from '../miramar-api.mjs';

const root = 'https://www.laultimapieza.es';
const create = index => ({action:'create',index});
const send = (p,action,extra={}) => ({action,code:p.code,token:p.token,index:p.index,...extra});
const reset = {a:false,b:false}, blank = {a:null,b:null};
async function call(body, status=200, {origin=root,url=root,host,method='POST',type='application/json'}={}) {
  const headers = {'Content-Type':type};
  if (origin) headers.Origin=origin;
  if (host) headers.Host=host;
  const request = new Request(url+'/api/miramar',{method,headers,
    body:method==='GET' ? undefined : typeof body==='string' ? body : JSON.stringify(body)});
  const res = await miramarApi(request), data = await res.json();
  assert.equal(res.status,status,JSON.stringify(data));
  assert.equal(res.headers.get('cache-control'),'no-store');
  if (status===200) {
    assert.deepEqual(Object.keys(data).sort(),['choices','code','history','index','joined','phase','ready','role','signal','token']);
    assert.match(data.code,/^[A-HJ-NP-Z2-9]{10}$/);
    assert.match(data.token,/^[A-Za-z0-9_-]{32}$/);
    if (body.token) assert.equal(data.token,body.token);
  } else {
    assert.deepEqual(Object.keys(data),['error']);
    assert.equal(typeof data.error,'string');
    assert.ok(data.error.length);
  }
  return data;
}
async function pair(index) {
  const a=await call(create(index));
  const b=await call({action:'join',code:a.code.toLowerCase()});
  assert.equal(a.role,'a');
  assert.equal(b.role,'b');
  assert.notEqual(a.token,b.token);
  return [a,b];
}

test('exige POST JSON, el origen exacto de la web o un puerto local coincidente', async()=>{
  await call(create(0),405,{method:'GET'});
  await call(create(0),403,{origin:null});
  await call(create(0),403,{origin:root+'.example.org'});
  await call(create(0),403,{origin:'https://laultimapieza.es'});
  await call(create(0),403,{url:'https://otro.example',origin:'https://otro.example'});
  await call(create(0),403,{origin:'http://localhost:4555',host:'localhost:4556'});
  await call(create(0),200,{origin:'http://localhost:4555',host:'localhost:4555',url:'https://laultimapieza.es'});
  await call(create(0),200,{url:'https://laultimapieza.es',host:'www.laultimapieza.es',type:'application/json; charset=utf-8'});
  await call(create(0),415,{type:'text/plain'});
  await call('x'.repeat(1025),413);
  for (const invalid of ['{','false','[]',{action:'unknown'},create(-1),create(72),create(1.5),create('2'),create(null)]) {
    await call(invalid,400);
  }
});

test('solo una persona obtiene el segundo puesto, incluso con dos solicitudes simultáneas',async()=>{
  const a = await call(create(18));
  assert.deepEqual(a,{code:a.code,token:a.token,role:'a',index:18,phase:'play',joined:false,
    ready:reset,choices:blank,history:{},signal:null});
  const join = {action:'join',code:a.code.slice(0,5)+'-'+a.code.slice(5)};
  const outcomes = await Promise.all([1,2].map(()=>miramarApi(new Request(root+'/api/miramar',{
    method:'POST',headers:{Origin:root,'Content-Type':'application/json'},body:JSON.stringify(join)
  }))));
  assert.deepEqual(outcomes.map(r=>r.status).sort(),[200,409]);
  const b=await outcomes.find(r=>r.ok).json();
  assert.equal(b.role,'b');
  assert.deepEqual(await call(send(a,'sync')),{...a,joined:true});
  await call({action:'sync',code:a.code},403);
  await call(send(a,'sync',{token:(await call(create(18))).token}),403);
  await call({action:'join',code:'0000000000'},404);
});

test('rechaza pasos obsoletos, fases imposibles y decisiones inválidas sin avanzar',async()=>{
  const [a,b]=await pair(5);
  await call(send(a,'next'),409);
  await call(send(a,'ready',{index:4}),409);
  await call(send(a,'ready'));
  const again=await call(send(a,'ready'));
  assert.deepEqual(again.ready,{a:true,b:false});
  const reveal=await call(send(b,'ready'));
  assert.equal(reveal.phase,'reveal');
  assert.deepEqual(reveal.ready,reset);
  await call(send(b,'ready'),409);
  for (const choice of [undefined,null,'0',-1,4,0.5]) await call(send(a,'next',{choice}),400);
  assert.deepEqual((await call(send(a,'sync'))).ready,reset);
  await call(send(a,'next',{choice:0}));
  const split=await call(send(b,'next',{choice:3}));
  assert.deepEqual(split.choices,{a:0,b:3});
  assert.deepEqual(split.ready,{a:true,b:true});
  assert.equal(split.phase,'reveal');
  assert.deepEqual(split.history,{});
  const merged=await call(send(a,'next',{choice:3}));
  assert.equal(merged.index,6);
  assert.deepEqual(merged.history,{0:3});
  assert.deepEqual(merged.ready,reset);
  assert.deepEqual(merged.choices,blank);
  await call(send(a,'next',{choice:2}),409);
  await call(send(b,'signal',{signal:1}),409);
});

test('las tres señales se comparten, llevan sello de tiempo y tienen límite por puesto',async()=>{
  const [a,b]=await pair(1);
  for (const signal of ['1',0,4]) await call(send(b,'signal',{signal}),400);
  let at=0;
  for (const id of [1,2,3,1,2]) {
    const sent=await call(send(a,'signal',{signal:id}));
    assert.ok(sent.signal.at>at);
    at=sent.signal.at;
    assert.deepEqual((await call(send(b,'sync'))).signal,{role:'a',id,at});
  }
  await call(send(a,'signal',{signal:3}),429);
  assert.equal((await call(send(b,'signal',{signal:2}))).signal.role,'b');
  await call(send(a,'ready'));await call(send(b,'ready'));
  await call(send(a,'next'));assert.equal((await call(send(b,'next'))).signal,null);
});

test('las 12 noches pasan por 72 revelaciones, guardan el historial y terminan en 71',async()=>{
  const [a,b]=await pair(0), history={};
  for (let index=0;index<72;index++) {
    const night=Math.floor(index/6), choice=index%6===5 ? night%4 : 98;
    const first=await call(send(a,'ready',{index}));
    assert.deepEqual(first.ready,{a:true,b:false});
    const reveal=await call(send(b,'ready',{index}));
    assert.equal(reveal.phase,'reveal');
    assert.deepEqual(reveal.ready,reset);
    const waiting=await call(send(b,'next',{index,choice}));
    assert.deepEqual(waiting.ready,{a:false,b:true});
    assert.equal(waiting.choices.b,index%6===5 ? choice : null);
    const result=await call(send(a,'next',{index,choice}));
    if (index%6===5) history[night]=choice;
    assert.deepEqual(result.history,history);
    assert.equal(result.phase,index===71?'done':'play');
    assert.equal(result.index,Math.min(index+1,71));
    assert.deepEqual(result.ready,reset);
  }
  await call(send(a,'ready',{index:71}),409);
  assert.deepEqual((await call(send(b,'sync'))).history,history);
});

test('la sala caduca a las doce horas desde su creación aunque se haya sincronizado',async t=>{
  let now=Date.now();
  t.mock.method(Date,'now',()=>now);
  const [a,b]=await pair(71);
  now+=12*60*60*1000-1;
  await call(send(a,'sync'));
  now++;
  await call(send(b,'sync'),404);
  await call({action:'join',code:a.code},404);
});
