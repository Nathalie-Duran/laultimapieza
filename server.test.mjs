import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './server.mjs';
import { request } from './tests/http-harness.mjs';
import {createHash} from 'node:crypto';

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

test('la dirección antigua de la portada conserva las campañas y los recursos de la demo, el pase y el juego coinciden con la edición servida',async()=>{
  const server=createApp();
  try{
    for(const path of ['/juegos-de-misterio','/juegos-de-misterio/','/juegos-de-misterio/index.html','/index.html']){
      const response=await request(server,path+'?utm_source=ig');
      assert.equal(response.status,308);
      assert.equal(response.headers.get('location'),'/?utm_source=ig');
    }
    const checks=new Map();
    for(const path of ['/','/suscripcion/','/valdemar/01/','/aplicacion.html','/cinta-87.html']){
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
    assert.ok(html.includes('Los que cobraron<br><em>mi muerte</em>'));
    assert.ok(html.includes('href="/#juegos-incluidos">Las cuatro series</a>'));
    assert.ok(html.includes('href="/pareja/?caso=1"'));
    assert.ok(html.includes('href="/prologos/">48 prólogos</a>'));
    assert.ok(html.includes('href="/#perfil?acceso=login">Entrar'));
    const retired=await fetch('/prologos/?caso=25&solo=1');
    assert.equal(retired.status,308);assert.equal(retired.headers.get('location'),'/pareja/?caso=25');
    const all=await (await fetch('/prologos/')).text();
    assert.equal((all.match(/<article class="card">/g)||[]).length,48);
    for(const path of ['/','/suscripcion/','/valdemar/01/','/aplicacion.html','/cinta-87.html','/escape-room-online-en-pareja/','/ayuda.html','/aviso-legal.html','/privacidad.html','/condiciones.html','/desistimiento.html']){
      const page=await (await fetch(path)).text();
      const header=path==='/' ? /<header class="rail">/g : /id="site-menu"/g;
      assert.equal((page.match(header)||[]).length,1,path);
      assert.equal((page.match(/id="site-footer"/g)||[]).length,1,path);
      assert.match(page,/¿Cómo se renueva la suscripción\?/);
    }
    assert.match(html,/src="\/entrada\.js(?:\?v=[a-f0-9]+)?"/);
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

test('Las antiguas invitaciones a la 309 redirigen al catálogo actual',async()=>{
  const server=createApp();
  assert.equal((await request(server,'/caso/habitacion-309/portada.png')).status,410);
  for(const evidence of ['/bellamar/','/evidence/habitacion-309.html']){
    const oldClue=await request(server,evidence,{method:'HEAD'});
    assert.equal(oldClue.status,200);
    assert.equal(oldClue.headers.get('x-robots-tag'),'noindex');
  }
  for(const path of ['/caso/habitacion-309','/caso/habitacion-309/?via=invitacion','/caso/habitacion-309/index.html']){
    for(const method of ['GET','HEAD']){
      const response=await request(server,path,{method});
      assert.equal(response.status,301);
      assert.equal(response.headers.get('location'),'/#casos');
    }
  }
});

test('Los enlaces publicados de casos anteriores llevan a Juegos y no figuran en el índice',async()=>{
  const server=createApp();
  try{
    const sitemap=await (await request(server,'/sitemap.xml')).text();
    assert.doesNotMatch(sitemap,/\/caso\//);
    assert.match(sitemap,/\/valdemar\/01\//);
    const response=await request(server,'/caso/cartas-medianoche/');
    assert.equal(response.headers.get('x-robots-tag'),'noindex');
    const html=await response.text();
    assert.match(html,/rel="canonical" href="https:\/\/www\.laultimapieza\.es\/#casos"/);
    assert.match(html,/location\.replace\(location\.hash/);
    assert.doesNotMatch(html,/data-featured-case|Archivo clásico/i);
  }finally{server.close();}
});

