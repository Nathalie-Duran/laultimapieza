import test from 'node:test';
import assert from 'node:assert/strict';
import {worlds,required,complete,collect,collection,gallery,migrate,vault,vignette} from '../web/miramar/mundos.js';
import {nights} from '../web/miramar/aventura.js';
import {readFile} from 'node:fs/promises';

test('La portada ofrece una historia, cuatro avances y un sexto mundo cerrado',async()=>{
  assert.equal(worlds.length,6);
  assert.deepEqual(worlds.map(w=>w.title),['La otra hija','La habitación 613','El último meridiano','Todas las vidas que no vivimos','División Cero','La última pieza']);
  const html=gallery([],null,false);
  assert.equal((html.match(/Previsto/g)||[]).length,4);
  assert.equal((html.match(/class="world w/g)||[]).length,6);
  assert.match(html,/Bloqueado/);
  assert.match(html,/href="#la-otra-hija"/);
  assert.doesNotMatch(html,/03:17|abrigo rojo|mismo andén|desenlaces/);
  const bytes=await readFile(new URL('../web/miramar/seis.jpg',import.meta.url));
  assert.equal(bytes.readUInt16BE(0),0xffd8);
  assert.ok(bytes.length>100000);
});
test('Solo cinco piezas distintas abren el mecanismo, en cualquier orden',()=>{
  for(let mask=0;mask<32;mask++){
    const items=required.filter((id,i)=>mask&(1<<i)).reverse();
    assert.equal(complete(items),mask===31);
    assert.equal(vault(items).includes('data-do="unlock"'),mask===31);
    assert.equal(gallery(items,false,false).includes('Bloqueado'),mask!==31);
  }
  assert.equal(complete([required[0],...required.slice(0,4),'el-origen']),false);
});
test('Los cinco motivos son discretos, comunes y solo se muestran en el paso correspondiente',()=>{
  const marked=nights.flatMap(n=>n.steps.filter(s=>s.eco));
  assert.deepEqual(marked.map(s=>s.eco).sort(),['abrigo','foto','llave','reloj','simbolo']);
  for(const s of marked)assert.match(vignette(s.eco),/svg/);
  assert.equal(vignette(), '');
  assert.match(marked.find(s=>s.eco==='reloj').reveal,/03:17/);
});
test('Una partida terminada antes de la actualización recupera una sola pieza incluso al repetir el mundo',()=>{
  const map=new Map(),write=(k,v)=>{map.set(k,v);return true};
  const read=k=>map.get(k);
  const run={index:71,phase:'done',history:{11:0}};
  migrate({...run,phase:'reveal'},{...run,index:60},write);
  assert.deepEqual(collection(read),[]);
  assert.equal(collect('el-origen',write),false);
  for(const choice of [0,1,2]){
    migrate({...run,history:{11:choice}},null,write);
    migrate(null,{...run,history:{11:choice}},write);
    assert.deepEqual(collection(read),[required[0]]);
    assert.equal(map.size,1);
    assert.equal(collect(required[0],write),true);
  }
  required.slice(1).reverse().forEach(id=>collect(id,write));
  assert.equal(complete(collection(read)),true);
});

