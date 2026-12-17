import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './server.mjs';
import { request } from './tests/http-harness.mjs';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

test('el enlace guardado del vestíbulo abre la imagen actual con el cojín de Ada',async()=>{
  const server=createApp();
  try{
    const old=await request(server,'/mansion-vestibulo-A.webp?v=anterior');
    assert.equal(old.status,308);
    assert.equal(old.headers.get('location'),'/mansion-vestibulo-cojin.webp');
    const updated=await request(server,old.headers.get('location'));
    assert.equal(updated.status,200);
    assert.equal(updated.headers.get('content-type'),'image/webp');
  }finally{server.close();}
});

test('La portada conserva las campañas y los recursos versionados de las páginas activas',async()=>{
  const server=createApp();
  try{
    for(const path of ['/juegos-de-misterio','/juegos-de-misterio/','/juegos-de-misterio/index.html','/index.html']){
      const response=await request(server,path+'?utm_source=ig');
      assert.equal(response.status,308);
      assert.equal(response.headers.get('location'),'/?utm_source=ig');
    }
    const checks=new Map();
    for(const path of ['/','/aplicacion.html','/privacidad.html','/ayuda.html']){
      const html=await (await request(server,path)).text();
      assert.doesNotMatch(html,/<script[^>]+src="\/membership\.js/);
      for(const match of html.matchAll(/(?:src|href)="(\/[\w./-]+\.(?:js|css))\?v=([^"]+)"/g)){
        if(!checks.has(match[1])){
          const bytes=await (await request(server,match[1])).arrayBuffer();
          checks.set(match[1],createHash('sha256').update(Buffer.from(bytes)).digest('hex').slice(0,12));
        }
        assert.equal(match[2],checks.get(match[1]),path+' '+match[1]);
      }
    }
    assert.ok(checks.has('/membership-flow.js')&&checks.has('/colecciones.js'));
  }finally{server.close();}
});

test('Entrega páginas y medios; admite búsqueda en vídeo y protege archivos internos', async () => {
  const server = createApp();
  const base = '';
  const fetch = (url,options) => request(server,url||'/',options);
  try {
    const home = await fetch(base);
    assert.equal(home.status,200);
    const html=await home.text();
    const source=await readFile(new URL('./public/miramar/index.html',import.meta.url),'utf8');
    assert.equal(html.replace('<script src="/enlaces-miramar.js"></script>',''),source);
    assert.match(html,/miramar/i);
    assert.doesNotMatch(html,/48 prólogos|La cinta 87|valdemar-catalog|\/pareja\/\?caso/);
    assert.equal(Number((await fetch('/',{method:'HEAD'})).headers.get('content-length')),Buffer.byteLength(html));
    for(const path of ['/aplicacion.html','/ayuda.html','/aviso-legal.html','/privacidad.html','/condiciones.html','/desistimiento.html']){
      const response=await fetch(path),page=await response.text();
      assert.equal(response.status,200,path);
      assert.equal((page.match(/id="site-menu"/g)||[]).length,1,path);
      assert.equal((page.match(/id="site-footer"/g)||[]).length,1,path);
      assert.doesNotMatch(page,/site-faq-title|href="\/(?:valdemar\/|prologos\/|pareja\/|cinta-87\.html|#casos|#tableros|suscripcion\/)/,path);
      assert.match(page,/class="management-nav"/);
      if(path==='/aplicacion.html')assert.match(page,/src="\/enlaces-miramar\.js" data-aplicacion/);
    }
    assert.match(html,/src="\/enlaces-miramar\.js"/);
    assert.doesNotMatch(html, /front-casefile/);
    const audio = await fetch(base+'/media/vera-message.wav',{method:'HEAD'});
    assert.equal(audio.status,200); assert.match(audio.headers.get('content-type'),/audio\/wav/);
    const video = await fetch(base+'/media/camera-309.webm',{headers:{Range:'bytes=0-15'}});
    assert.equal(video.status,206); assert.equal((await video.arrayBuffer()).byteLength,16);
    assert.match(video.headers.get('content-range'),/^bytes 0-15\//);
    assert.equal((await fetch(base+'/media/camera-309.webm',{headers:{Range:'bytes=999999999999-'}})).status,416);
    assert.equal((await fetch(base+'/package.json')).status,404);
    assert.equal((await fetch(base+'/%2e%2e%5cpackage.json')).status,404);
    assert.equal((await fetch(base+'/.env')).status,404);
    assert.equal((await fetch(base,{method:'POST'})).status,405);
  } finally { server.close(); }
});

test('El servidor entrega la API con el token recibido y limita el cuerpo de la petición',async()=>{
  let seen;
  const server=createApp({api:async req=>{seen=req;return Response.json({saved:true});}});
  const result=await request(server,'/api/profile',{method:'PUT',headers:{Authorization:'Bearer example','Content-Type':'application/json'},body:'{"name":"Alice"}'});
  assert.equal(result.status,200);assert.equal(seen.headers.get('authorization'),'Bearer example');assert.equal((await seen.json()).name,'Alice');
  assert.equal(result.headers.get('cache-control'),'no-store');
  const oversized=await request(server,'/api/profile',{method:'PUT',body:'a'.repeat(20000)});assert.equal(oversized.status,413);
  server.close();
});

test('Las invitaciones, fichas, demos, archivos y páginas de juego retiradas abren la historia vigente',async()=>{
  const server=createApp();
  assert.equal((await request(server,'/caso/habitacion-309/portada.png')).status,410);
  for(const path of ['/caso/habitacion-309','/caso/habitacion-309/?via=invitacion','/caso/habitacion-309/index.html',
    '/miramar/index.html','/prologos/?caso=25&solo=1','/pareja/?caso=87','/pareja/index.html','/valdemar/01/',
    '/valdemar/12/index.html','/cinta-87.html','/vallejo.html','/bellamar/','/evidence/habitacion-309.html',
    '/suscripcion/','/escape-room-online-en-pareja/','/caso/cartas-medianoche/','/season/ciudad-invisible/archivo.html',
    '/00_email_tomas.html','/06_expediente_marta.html','/VALDEMAR/01/INDEX.HTML']){
    for(const method of ['GET','HEAD']){
      const response=await request(server,path,{method});
      assert.equal(response.status,302,path);
      assert.equal(response.headers.get('location'),'/');
      assert.equal(response.headers.get('x-robots-tag'),'noindex');
    }
  }
});

test('El mapa del sitio solo incluye la portada de la historia vigente',async()=>{
  const server=createApp();
  try{
    const sitemap=await (await request(server,'/sitemap.xml')).text();
    assert.deepEqual(sitemap.match(/<loc>[^<]+<\/loc>/g),['<loc>https://www.laultimapieza.es/</loc>']);
  }finally{server.close();}
});

test('Miramar usa el mismo servidor y conserva los límites de petición y las API de cuenta y gestión',async()=>{
  const called=[];
  const server=createApp({api:async req=>{called.push(new URL(req.url).pathname);return Response.json({active:true});}});
  const post=body=>request(server,'/api/miramar?version=1',{method:'POST',headers:{host:'www.laultimapieza.es',origin:'https://www.laultimapieza.es','content-type':'application/json'},body});
  try{
    const start=await post(JSON.stringify({action:'create',index:0}));
    assert.equal(start.status,200);
    assert.equal(start.headers.get('cache-control'),'no-store');
    assert.equal((await start.json()).role,'a');
    assert.equal((await post('x'.repeat(17000))).status,413);
    for(const url of ['/api/duo','/api/valdemar/cases/4/mansion','/api/sessions','/api/aventuras','/api/published-challenges']){
      assert.equal((await request(server,url,{method:'POST',body:'{}'})).status,410);
    }
    const services=['/api/admin/analytics','/api/profile','/api/billing/portal','/api/bootstrap','/api/valdemar/wallet'];
    for(const url of services)assert.equal((await request(server,url)).status,200);
    assert.deepEqual(called,services);
  }finally{server.close();}
});

test('Los fragmentos de gestión y cuenta sobreviven y los de juego no vuelven a abrir la aplicación antigua',async()=>{
  const script=await readFile(new URL('./web/enlaces-miramar.js',import.meta.url),'utf8');
  function navigate(hash,account){
    const targets=[];
    runInNewContext(script,{document:{currentScript:{hasAttribute:()=>account}},window:{addEventListener(){}},
      location:{hash,search:'',replace:path=>targets.push(path)},history:{replaceState(){}},URLSearchParams});
    return targets;
  }
  for(const hash of ['#perfil?acceso=login','#gestion','#suscripcion?seccion=baja','#accesibilidad','#planes?gestion=aviso']){
    assert.deepEqual(navigate(hash,false),['/aplicacion.html'+hash]);
    assert.deepEqual(navigate(hash,true),[]);
  }
  for(const hash of ['#casos','#valdemar-jugar?id=1','#mundos-jugar?id=42','#partida','#mapa']){
    assert.deepEqual(navigate(hash,false),[]);
    assert.deepEqual(navigate(hash,true),['/']);
  }
});

