import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server.mjs';
import { createMiramarPass } from '../miramar-api.mjs';
import { request } from './http-harness.mjs';

const auth=uid=>uid?{Authorization:'Bearer '+uid}:{};
async function check(server,uid,access,status=200,method='GET'){
  const res=await request(server,'/api/miramar/pase',{method,headers:auth(uid)});
  assert.equal(res.status,status);
  assert.equal(res.headers.get('cache-control'),'no-store');
  assert.equal(res.headers.get('vary'),'Authorization');
  assert.deepEqual(await res.json(),{access});
}
async function post(server,body,uid,status=200){
  const res=await request(server,'/api/miramar',{method:'POST',headers:{
    Host:'www.laultimapieza.es',Origin:'https://www.laultimapieza.es','Content-Type':'application/json',...auth(uid)
  },body:JSON.stringify(body)});
  const data=await res.json();
  assert.equal(res.status,status,JSON.stringify(data));
  if(status!==200)assert.deepEqual(Object.keys(data),['error']);
  else assert.deepEqual(Object.keys(data).sort(),['choices','code','history','index','joined','phase','ready','role','signal','token']);
  return data;
}
const move=(seat,action,extra={})=>({action,code:seat.code,index:seat.index,token:seat.token,...extra});
function runtime(t){
  let now=1000;
  const paid=new Set(['clara','vera','marcos']);
  const checks=[],store={};
  const api=async()=>{throw new Error('La comprobación de pase no debe activar otras rutas.');};
  api.miramarPass=createMiramarPass({
    clock:()=>now,
    verify:async req=>{
      const userId=req.headers.get('authorization').slice(7);
      if(userId==='invalid')throw Object.assign(new Error('Token no válido'),{status:401});
      if(userId==='pending')throw Object.assign(new Error('Correo no confirmado'),{status:403});
      if(userId==='offline')throw new Error('No exponer información interna');
      return {userId,emailVerified:userId!=='unverified'};
    },
    isAdministrator:user=>['admin','unverified'].includes(user.userId),
    withStore:async fn=>fn(store),
    billing:{async canPlay(params){
      checks.push(params.uid);
      assert.deepEqual(params,{store,uid:params.uid});
      if(params.uid==='failure')throw new Error('Error interno del proveedor');
      return paid.has(params.uid);
    }}
  });
  // Entitlement checks run with the puzzle already solved. Real moves are tested separately.
  const server=createApp({api,confirmMove:()=>true});
  t.after(()=>server.close());
  return {server,checks,paid,advance:ms=>{now+=ms;}};
}

test('el pase devuelve únicamente acceso, exige identidad verificada y permite administración sin cobros',async t=>{
  const {server,checks}=runtime(t);
  for(const uid of [null,'invalid','pending','unverified'])await check(server,uid,false);
  await check(server,'offline',false,503);
  await check(server,'admin',true);
  await check(server,'admin',false,405,'POST');
  assert.deepEqual(checks,[]);
  await check(server,'inactive',false);
  await check(server,'clara',true);
  await check(server,'failure',false,503);
  await check(server,'failure',false,503);
  assert.deepEqual(checks,['inactive','clara','failure','failure']);
});

test('sin proveedor la prueba está abierta pero ninguna cabecera o dato del navegador concede un pase',async t=>{
  const server=createApp();
  t.after(()=>server.close());
  await check(server,null,false);
  await check(server,'admin',false);
  await post(server,{action:'create',index:0});
  await post(server,{action:'create',index:1,admin:true,access:true,history:{canPlay:true}},'admin',402);
  const local=createApp({pase:async()=> 'cuenta-de-prueba'});
  t.after(()=>local.close());
  await check(local,null,false);
  await check(local,'cuenta-de-prueba',true);
});

test('la postal y su revelación son gratuitas pero cada puesto necesita su propio pase para continuar',async t=>{
  const {server,checks}=runtime(t);
  const a=await post(server,{action:'create',index:0});
  const b=await post(server,{action:'join',code:a.code});
  await post(server,move(a,'signal',{signal:1}));
  await post(server,move(a,'ready'));
  const reveal=await post(server,move(b,'ready'));
  assert.equal(reveal.phase,'reveal');
  assert.deepEqual(checks,[]);
  await post(server,move(a,'next',{access:true} ),null,402);
  assert.deepEqual((await post(server,move(b,'sync'))).ready,{a:false,b:false});
  const waiting=await post(server,move(a,'next'),'clara');
  assert.deepEqual(waiting.ready,{a:true,b:false});
  await post(server,move(b,'next'),'inactive',402);
  await post(server,move(b,'next'),'clara',409);
  assert.equal((await post(server,move(b,'sync'))).index,0);
  const started=await post(server,move(b,'next'),'vera');
  assert.equal(started.index,1);
  for (const action of ['sync','next','ready','signal']) {
    await post(server,move(a,action,{signal:1,index:0}),null,402);
    await post(server,move(a,action,{signal:1,index:1}),'inactive',402);
  }
  await post(server,move(b,'sync'),'marcos',403);
  assert.deepEqual((await post(server,move(a,'sync'),'clara')).ready,{a:false,b:false});
  assert.equal((await post(server,move(started,'ready'),'vera')).ready.b,true);
});

test('las salas reanudadas verifican el índice real y no vuelven a consultar facturación en cada sondeo',async t=>{
  const {server,paid,checks,advance}=runtime(t);
  const create={action:'create',index:71};
  await post(server,create,null,402);
  await post(server,create,'inactive',402);
  const a=await post(server,create,'clara');
  const join={action:'join',index:0,code:a.code};
  await post(server,join,null,402);
  await post(server,join,'clara',409);
  await post(server,join,'inactive',402);
  const b=await post(server,join,'vera');
  assert.equal(b.index,71);
  await Promise.all(Array.from({length:10},()=>post(server,move(b,'sync'),'vera')));
  assert.deepEqual(checks,['inactive','clara','vera']);
  paid.delete('vera');
  advance(60001);
  await post(server,move(b,'sync'),'vera',402);
  await post(server,move(a,'sync'),'clara');
  assert.deepEqual(checks,['inactive','clara','vera','vera','clara']);
  await post(server,move(a,'sync'),'invalid',402);
});
