// Full narrative checks require the private edition, never stored in public CI.
const protectedTest=process.env.LUP_SOBRES_1812?test:test.skip;
import test from 'node:test';
import assert from 'node:assert/strict';
import {worlds,required,complete,collect,collection,gallery,migrate,vault,teaser} from '../web/miramar/mundos.js';
import {fotos,visibleScene} from '../web/miramar/indicios.js';
import {journalBody} from '../web/miramar/diario.js';
import {nights} from '../web/miramar/aventura.js';
import {readFile} from 'node:fs/promises';

test('La portada ofrece cinco historias sin orden obligado ni indicio del mundo secreto',async()=>{
  assert.equal(worlds.length,6);
  assert.deepEqual(worlds.map(w=>w.title),['La otra hija','La habitación 613','El último meridiano','Todas las vidas que no vivimos','División Cero','La última pieza']);
  const html=gallery([],null,false);
  assert.equal((html.match(/>Explorar</g)||[]).length,4);
  assert.equal((html.match(/class="world w/g)||[]).length,5);
  assert.doesNotMatch(html,/Bloqueado|El origen|world-5|pano-5|sexto mundo|seis mundos|Mundo I/i);
  for(let i=1;i<5;i++){assert.match(teaser(i),/atlas-still/);assert.doesNotMatch(teaser(i),/av-documento|av-reparto|Mundo [IVX]|world-[1-5]/);}
  assert.equal(teaser(5),'');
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
    assert.equal(gallery(items,false,false).includes('data-do="world-5"'),mask===31);
    if(mask!==31){assert.doesNotMatch(gallery(items,false,false)+vault(items),/El origen|sexto mundo|Mundo VI/i);}
  }
  assert.equal(complete([required[0],...required.slice(0,4),'el-origen']),false);
});
protectedTest('Las ampliaciones aparecen solo después de la prueba correcta, sin desvelar la conexión',()=>{
 const steps=nights.flatMap(n=>n.steps);
 for(const [index,s] of steps.entries()){
  const st={index,phase:'reveal'};
  assert.equal(!!fotos(st,index),[11,12].includes(index));
  assert.equal(fotos({...st,phase:'play'},index),'');
  assert.doesNotMatch(s.reveal+fotos(st,index),/03:17|conciencia autónoma|dos muescas de distinto tamaño/i);
 }
 const fin={index:71,phase:'done'};
 assert.equal(fotos(fin,1,'marca'),'');
 assert.match(fotos(fin,11,'esfera'),/23:17/);
 assert.match(fotos(fin,12,'primera'),/18:00/);
 assert.match(fotos(fin,12,'segunda'),/18:04/);
 for(const toma of ['primera','segunda']){
  assert.doesNotMatch(fotos(fin,12,toma),/23:17|03:17/);
  assert.match(fotos(fin,12,toma+'-esfera'),/23:17/);
 }
 assert.match(fotos(fin,12,'cadena'),/pieza de puzle/);
 assert.equal(fotos(fin,36,'papel'),'');
 assert.equal(fotos(fin,37,'dorso'),'');
 assert.match(steps[47].reveal,/23:17/);
});
protectedTest('Las fotos de los dos móviles se mantienen privadas hasta el encuentro',()=>{
 const a={index:11,phase:'reveal',joined:true,role:'a'},b={...a,role:'b'};
 const original=nights[1].steps[5].reveal;
 assert.doesNotMatch(visibleScene(a,11,original),/maleta/);
 assert.doesNotMatch(visibleScene(b,11,original),/vestido rojo/);
 assert.equal(fotos(b,11),'');
 assert.match(fotos(a,11),/Usa la lupa/);
 assert.match(fotos({...b,index:12,phase:'play',history:{clara:0}},11),/Usa la lupa/);
 assert.equal(fotos({...b,index:12,phase:'play',history:{clara:1}},11),'');
 assert.doesNotMatch(journalBody(b,'journal'),/mesa seis|la mesa del Café/);
 assert.doesNotMatch(journalBody(a,'cast'),/03:17/);
 const notes={ampliaciones:{11:{esfera:true},12:{llave:true}}};
 assert.doesNotMatch(journalBody({...a,notes},'cast'),/03:17|23:17/);
 assert.doesNotMatch(journalBody({...a,notes},'cast'),/dos muescas/);
 assert.doesNotMatch(journalBody({...a,index:12,notes},'cast'),/dos muescas|23:17/);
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

