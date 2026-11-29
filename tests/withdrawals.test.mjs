import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {test} from 'node:test';
import {createGameApi} from '../game-api.mjs';
import {ApiError} from '../auth-provider.mjs';
import {messageTemplate} from '../mail-service.mjs';
import {withdrawalStore} from '../withdrawals.mjs';

function setup(){
  let rows=new Map(),messages=new Map();
  const origin='https://example.test';
  const api=createGameApi({config:{},origins:[origin],verify:async req=>{
    if(!req.headers.has('authorization'))throw new ApiError(401,'Sin sesión.');
    return {userId:'prueba',email:'ejemplo@example.test',emailVerified:true};
  },withStore:async work=>{
    const draft=new Map(rows),outbox=new Map(messages);
    const result=await work({
      recordWithdrawal(id,fresh){if(!draft.has(id))draft.set(id,fresh);return draft.get(id);},
      enqueueMail(id,email,type,data){outbox.set(id,{email,type,data});}
    });
    rows=draft;messages=outbox;
    return result;
  }});
  const submit=(data,headers={Origin:origin})=>api(new Request(origin+'/api/withdrawals',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(data)}));
  return {submit,api,origin,get messages(){return [...messages.values()];},get count(){return rows.size;}};
}
const input=()=>({name:'Ana Prueba',email:'TEST@example.test',contractRef:'Factura de noviembre - ejemplo',requestId:randomUUID(),confirmed:true});

test('el desistimiento acepta una declaración sin sesión con acuse íntegro, aviso operativo y reintento idempotente',async()=>{
  const h=setup(),data=input();
  const first=await h.submit(data);assert.equal(first.status,200);
  assert.equal(first.headers.get('Cache-Control'),'no-store');
  const {receipt}=await first.json();
  assert.equal(receipt.email,'test@example.test');assert.equal(receipt.name,data.name);assert.equal(receipt.contractRef,data.contractRef);
  assert.ok(Number.isFinite(Date.parse(receipt.submittedAt)));assert.match(receipt.declaration,/decisión de desistir/);
  assert.deepEqual(await (await h.submit(data)).json(),{receipt});
  assert.equal((await h.submit({...data,name:'Otro nombre'})).status,409);
  assert.equal(h.messages.length,2);assert.equal(h.count,1);
  const [ack,op]=h.messages;
  assert.equal(ack.email,receipt.email);assert.equal(op.email,'info@laultimapieza.es');
  const m=messageTemplate(ack.type,ack.data);
  for(const value of [receipt.name,receipt.contractRef,receipt.email,receipt.receipt,receipt.declaration])assert.ok(m.text.includes(value));
  assert.match(m.text,/hora de Madrid/);
  assert.match(messageTemplate(op.type,op.data).text,/#gestion\?seccion=cuentas/);
  assert.ok(!Object.hasOwn(op.data,'email'));
});

test('el acceso público exige origen, datos válidos y confirmación; las solicitudes solo son consultables por gestión',async()=>{
  const h=setup(),base=input();
  for(const bad of [{email:'sin-correo'},{confirmed:false},{requestId:'previsible'},{contractRef:' '},{name:'Ana\r\nPrueba'}]){
    assert.equal((await h.submit({...base,...bad})).status,400);
  }
  assert.equal((await h.submit(base,{})).status,403);
  assert.equal((await h.submit(base,{Origin:'https://fuera.test'})).status,403);
  for(const method of ['GET','PUT']){
    const res=await h.api(new Request(h.origin+'/api/admin/withdrawals',{method,headers:{Authorization:'Bearer prueba',Origin:h.origin,'Content-Type':'application/json'},...(method==='GET'?{}:{body:JSON.stringify({receipt:randomUUID()})})}));
    assert.equal(res.status,403);
  }
  assert.equal(h.count,0);assert.equal(h.messages.length,0);
});

test('un reintento con el mismo identificador recupera su acuse aun cuando se limita el uso repetido de un correo',async()=>{
  const h=setup(),base=input();
  for(let i=0;i<4;i++)assert.equal((await h.submit({...base,requestId:i===0?base.requestId:randomUUID()})).status,200);
  assert.equal((await h.submit({...base,requestId:randomUUID()})).status,429);
  assert.equal((await h.submit(base)).status,200);
  assert.equal(h.count,4);assert.equal(h.messages.length,8);
});

test('la gestión filtra solo pendientes y valida el cierre antes de actualizarlo',async()=>{
  const sql=[],store=withdrawalStore(async(q,args)=>{sql.push([q,args]);return q.startsWith('SELECT receipt FROM')?[{receipt:args[0]}]:[];});
  await store.pendingWithdrawals();assert.match(sql.at(-1)[0],/WHERE reviewed_at IS NULL/);
  await assert.rejects(()=>store.completeWithdrawal('!'),{status:400});
  const id=randomUUID();await store.completeWithdrawal(id);
  assert.match(sql.at(-2)[0],/FOR UPDATE/);assert.match(sql.at(-1)[0],/COALESCE/);assert.equal(sql.at(-1)[1][1],id);
  const message=messageTemplate('withdrawal_receipt',{name:'<test>',contractRef:'<x>',submittedAt:'2026-11-29T10:30:00.000Z',receipt:id});
  assert.ok(message.html.includes('&lt;test&gt;')&&!message.html.includes('<test>'));
});
