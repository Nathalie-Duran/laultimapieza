import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {runInNewContext} from 'node:vm';
import {renderSearchPage,searchPages,subscriptionPage,writeSearchPages} from '../search-pages.mjs';
import {regularAmountCents} from '../partner-offer.mjs';

const read=file=>readFile(new URL('../'+file,import.meta.url),'utf8');
const catalog=await read('web/valdemar-catalog.js');
const demo=await read('web/cinta87-demo.js');
const app={window:{}};
runInNewContext(catalog,app);
const items=app.window.ValdemarCatalog.items;
const html=renderSearchPage(items);
const body=html.match(/<main[^>]*>([\s\S]+?)<\/main>/)[1];
const euro=cents=>(cents/100).toFixed(2).replace('.',',')+' €';

test('La guía abre primero la sala de la demo y separa el coste personal del total inicial',()=>{
  const links=Array.from(body.matchAll(/href="([^"]+)"/g),match=>match[1]);
  assert.deepEqual(links.slice(0,2),['/pareja/?caso=87','/cinta-87.html']);
  for(const path of ['/suscripcion/','/prologos/','/condiciones.html#pareja','/#suscripcion?seccion=baja'])assert(links.includes(path),path);
  for(const id of [1,2,3]){
    assert(links.includes('/pareja/?caso='+id));
    assert(body.includes(items.find(item=>item.id===id).title));
  }
  assert(body.includes(euro(regularAmountCents))&&body.includes(euro(2*regularAmountCents)));
  assert.match(body,/IVA incluido/);
  assert.match(body,/cada persona tiene su propia suscripción/);
  assert.match(body,/próxima renovación/);
  assert(!body.includes('billing-checkout'));
  assert(subscriptionPage.description.includes('El club de las coartadas'));
  assert(html.includes('https://www.laultimapieza.es/cinta87-mesa.webp'));
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
});

test('El generador entrega la guía con su hoja de estilos sin reemplazar el pase compartido',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'guia-pareja-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const paths=await writeSearchPages(dir,items);
  assert.deepEqual(paths,searchPages.map(page=>page.path));
  const folder=join(dir,paths[0]);
  assert.equal(await readFile(join(folder,'index.html'),'utf8'),html);
  assert.equal(await readFile(join(folder,'pareja.css'),'utf8'),await read('guia-pareja.css'));
  await assert.rejects(readFile(join(dir,'suscripcion','index.html')),{code:'ENOENT'});
});

function finish(club){
  const saved=JSON.stringify({version:1,mode:'solo',role:'cabina',seen:['signal','register'],items:['acetato','hoja'],combined:true,solved:true,ending:'emitir'});
  const window={ClubAccess:club,addEventListener(){},localStorage:{getItem:()=>saved}};
  const host={innerHTML:'',addEventListener(){},querySelector(){return null;},querySelectorAll(){return [];}};
  for(const source of [catalog,demo])runInNewContext(source,{window});
  window.Cinta87Demo.mount(host,{});
  return host.innerHTML;
}
test('El cierre de la demo ofrece un prólogo a dos, respeta las altas y espera confirmación del descuento',()=>{
  const neutral=finish({salesState:'unknown',offerAction:{href:'/#planes',label:'Ver la suscripción'}});
  assert.match(neutral,/href="\/pareja\/\?caso=1"/);
  assert.match(neutral,/href="\/suscripcion\/">Ver la suscripción/);
  assert.doesNotMatch(neutral,/50 %|Suscribirme|Pedir aviso/);
  const closed=finish({salesState:'waitlist',offerAction:{href:'/#alta-club',label:'Ver la suscripción'}});
  assert.match(closed,/href="\/#alta-club">Pedir aviso de apertura/);
  assert.doesNotMatch(closed,/Suscribirme|50 %/);
  const active=finish({salesState:'open',partnerDiscountAvailable:true,offerAction:{href:'/#alta-club',label:'Suscribirme'}});
  assert.match(active,/href="\/#alta-club">Suscribirme/);
  assert.match(active,/50 % de descuento desde su próxima renovación/);
  assert.match(active,/correo verificado/);
});
