import test from 'node:test';
import assert from 'node:assert/strict';
import { miramarApi } from '../miramar-api.mjs';

const root = 'https://www.laultimapieza.es';
const create = index => ({action:'create',index});
const send = (p,action,extra={}) => ({action,code:p.code,token:p.token,index:p.index,...extra});
const reset = {a:false,b:false}, blank = {a:null,b:null};
// These tests exercise the room protocol with two pre-authorised players.
// The HTTP tests below the access layer cover guests, expiry and subscription checks.
const players = new Map();
const testPass = async request=>request.headers.get('authorization').slice(7);
async function call(body, status=200, {origin=root,url=root,host,method='POST',type='application/json'}={}) {
  const player=players.get(body.token)||(body.action==='join'?'b':'a');
  const headers = {'Content-Type':type,Authorization:'Bearer '+player};
  if (origin) headers.Origin=origin;
  if (host) headers.Host=host;
  const request = new Request(url+'/api/miramar',{method,headers,
    body:method==='GET' ? undefined : typeof body==='string' ? body : JSON.stringify(body)});
  const res = await miramarApi(request,testPass,()=>true), data = await res.json();
  assert.equal(res.status,status,JSON.stringify(data));
  assert.equal(res.headers.get('cache-control'),'no-store');
  if (status===200) {
    players.set(data.token,data.role);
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
    method:'POST',headers:{Origin:root,'Content-Type':'application/json',Authorization:'Bearer b'},body:JSON.stringify(join)
  }),testPass)));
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

test('las 12 sesiones pasan por 72 revelaciones, guardan el historial y terminan en 71',async()=>{
  const [a,b]=await pair(0), history={};
  for (let index=0;index<72;index++) {
    const night=Math.floor(index/6), choice=index===71 ? 2 : index%6===5 ? night%4 : 98;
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
    if(index===11) history.clara=choice;
    if(index===66) history.gesto=1;
    if(index===70) Object.assign(history,{audio:false,foto:false});
    if(index===71) history.vera=choice;
    assert.deepEqual(result.history,history);
    assert.equal(result.phase,index===71?'done':'play');
    assert.equal(result.index,Math.min(index+1,71));
    assert.deepEqual(result.ready,reset);
  }
  await call(send(a,'ready',{index:71}),409);
  assert.deepEqual((await call(send(b,'sync'))).history,history);
});

async function revealPair(index){
  const [a,b]=await pair(index);
  await call(send(a,'ready'));
  assert.equal((await call(send(b,'ready'))).phase,'reveal');
  return [a,b];
}

test('el primer gesto de la última sesión solo lo elige Clara y admite cuatro posibilidades',async()=>{
  for(const gesto of [0,1,2,3]){
    const [a,b]=await revealPair(66);
    for(const invalid of [-1,4,0.5,null,'1',true]){
      await call(send(a,'next',{gesto:invalid}),400);
    }
    assert.deepEqual((await call(send(a,'sync'))).ready,reset);
    const waiting=await call(send(a,'next',{gesto}));
    assert.equal(waiting.history.gesto,gesto);
    const next=await call(send(b,'next',{gesto:(gesto+1)%4}));
    assert.equal(next.index,67);
    assert.deepEqual(next.history,{gesto});
    assert.deepEqual((await call(send(a,'sync'))).history,{gesto});
  }
});

test('la proyección exige dos permisos independientes y la aprobación de ambas hermanas por cada medio',async()=>{
  for(let mask=0;mask<16;mask++){
    const [a,b]=await revealPair(70);
    const clara={audio:!!(mask&1),foto:!!(mask&2)},vera={audio:!!(mask&4),foto:!!(mask&8)};
    const first=await call(send(b,'next',vera));
    assert.equal(first.phase,'reveal');
    assert.equal(first.history.audio,undefined);
    assert.equal(first.history.foto,undefined);
    const second=await call(send(a,'next',clara));
    assert.equal(second.index,71);
    assert.deepEqual(second.history,{gesto:1,audio:clara.audio&&vera.audio,foto:clara.foto&&vera.foto});
    assert.deepEqual((await call(send(b,'sync'))).history,second.history);
  }
});

test('los permisos omitidos se deniegan, los inválidos no avanzan y se permite rectificar antes de la otra confirmación',async()=>{
  const [a,b]=await revealPair(70);
  for (const invalid of [{audio:'true'},{foto:1},{audio:true,foto:null}]){
    await call(send(b,'next',invalid),400);
  }
  assert.deepEqual((await call(send(a,'sync'))).ready,reset);
  await call(send(a,'next',{audio:true,foto:true}));
  await call(send(a,'next',{audio:false,foto:true}));
  const next=await call(send(b,'next',{audio:true}));
  assert.deepEqual(next.history,{gesto:1,audio:false,foto:false});
});

test('la última prueba guarda las nueve parejas de decisiones y oculta la elección ajena hasta el desenlace',async()=>{
  for(const clara of [0,1,2])for(const vera of [0,1,2]){
    const [a,b]=await revealPair(71);
    const [first,second]=(clara+vera)%2?[a,b]:[b,a];
    const answers={a:clara,b:vera};
    for(const choice of [undefined,null,-1,3,1.5,'1',false])await call(send(first,'next',{choice}),400);
    const waiting=await call(send(first,'next',{choice:answers[first.role]}));
    assert.equal(waiting.phase,'reveal');
    assert.deepEqual(waiting.choices,{...blank,[first.role]:answers[first.role]});
    for(const action of ['sync','signal']){
      const peer=await call(send(second,action,{signal:1}));
      assert.deepEqual(peer.choices,blank);
      assert.deepEqual(peer.history,{gesto:1,audio:false,foto:false});
      assert.equal(peer.ready[first.role],true);
    }
    const result=await call(send(second,'next',{choice:answers[second.role]}));
    assert.equal(result.phase,'done');
    assert.deepEqual(result.history,{gesto:1,audio:false,foto:false,11:clara,vera});
    assert.deepEqual((await call(send(first,'sync'))).history,result.history);
    await call(send(second,'next',{choice:0}),409);
  }
});

test('crear una sala nueva conserva el gesto cuando procede, nunca hereda el consentimiento ni decisiones finales',async()=>{
  const history={0:1,10:0,11:1,vera:2,gesto:0,audio:true,foto:true};
  for(let index=66;index<=71;index++){
    const a=await call({...create(index),history});
    const b=await call({action:'join',code:a.code});
    const expected={0:1,10:0};
    if(index>66)expected.gesto=0;
    if(index===71)Object.assign(expected,{audio:false,foto:false});
    assert.deepEqual(a.history,expected);
    assert.deepEqual(b.history,expected);
  }
  assert.equal((await call({...create(67),history:{gesto:'0'}})).history.gesto,1);
});

test('las dos fotografías son decisiones privadas y admiten respuestas distintas',async()=>{
 for(const clara of [0,1])for(const marcos of [0,1]){
  const [a,b]=await pair(11);
  await call(send(a,'ready'));await call(send(b,'ready'));
  await call(send(a,'next',{choice:2}),400);
  await call(send(a,'next',{choice:clara}));
  assert.deepEqual((await call(send(b,'sync'))).choices,blank);
  const next=await call(send(b,'next',{choice:marcos}));
  assert.equal(next.index,12);
  assert.deepEqual(next.history,{1:marcos,clara});
 }
});

test('la sala caduca a las doce horas desde su creación aunque se haya sincronizado',async t=>{
  let now=Date.now()+5000;
  t.mock.method(Date,'now',()=>now);
  const [a,b]=await pair(71);
  now+=12*60*60*1000-1;
  await call(send(a,'sync'));
  now++;
  await call(send(b,'sync'),404);
  await call({action:'join',code:a.code},404);
});

