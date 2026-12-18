import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {createApp} from '../server.mjs';
import {request} from './http-harness.mjs';
import {available} from '../miramar-edicion.mjs';

test('La edición requiere el archivo autenticado y no acepta ficheros arbitrarios',async t=>{
 const server=createApp();t.after(()=>server.close());
 const path='/miramar/instalar';
 if(available){
  assert.match(await (await request(server,path)).text(),/instalada/);
  assert.equal((await request(server,'/miramar/estado')).status,200);
  return;
 }
 assert.equal((await request(server,'/miramar/estado')).status,503);
 const before=process.env.LUP_SOBRES_1812;
 t.after(()=>{if(before==null)delete process.env.LUP_SOBRES_1812;else process.env.LUP_SOBRES_1812=before});
 process.env.LUP_SOBRES_1812='1'.repeat(64);
 const headers={host:'www.laultimapieza.es',origin:'https://www.laultimapieza.es','content-type':'application/octet-stream'};
 const post=(body,h=headers)=>request(server,path,{method:'POST',headers:h,body});
 assert.equal((await post('x',{...headers,origin:'https://example.org'})).status,403);
 assert.equal((await post('x'.repeat(150001))).status,413);
 assert.equal((await post('{}')).status,400);
 assert.equal((await request(server,'/miramar/estado')).status,503);
});

