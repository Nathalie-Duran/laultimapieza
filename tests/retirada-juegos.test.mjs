import test from 'node:test';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import { createApp } from '../server.mjs';
import { services } from '../miramar-routes.mjs';
import { request } from './http-harness.mjs';

test('Los enlaces antiguos y las copias con versión vuelven a la portada', async () => {
  const server=createApp();
  for(const path of ['/prologos/','/valdemar/01/','/cinta-87.html','/cinema-cartas/','/cartelera.js',
    '/cinta87-demo.js?v=old','/vallejo-tomas.js','/series-jugador.js','/valdemar-player.js','/ada-museo.js',
    '/mansion%2Dgame.js','/MANSION-ENTRY.JS%20','/dos-mundos.js','/aventura-publicada.js','/mundos-jugador.js',
    '/media/acuerdo-309.pdf','/media/final-ultima_luz.pdf']){
    const res=await request(server,path);
    assert.equal(res.status,302,path);
    assert.equal(res.headers.get('location'),'/',path);
    assert.equal(res.headers.get('cache-control'),'no-store',path);
  }
});

test('La cuenta puede limpiar la vista al iniciar y cerrar sesión sin cargar el jugador antiguo',async()=>{
  const server=createApp();
  const html=await (await request(server,'/aplicacion.html')).text();
  const context={window:{}};
  for(const [,attrs,body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
    const src=attrs.match(/src="([^"]+)"/)?.[1];
    if(src?.startsWith('/app.js'))break;
    if(src?.startsWith('/mundos-vista.js'))runInNewContext(await (await request(server,src)).text(),context);
    if(!src&&body.includes('window.Mundos'))runInNewContext(body,context);
  }
  assert.equal(typeof context.window.Mundos.story,'function');
  context.window.Mundos.clear();
  assert.equal(context.window.Mundos.game,undefined);
  assert.equal(context.window.Mundos.mountGame,undefined);
});

test('Se retiran los juegos antes de contactar con los servicios de cuenta',async()=>{
  const called=[];
  const server=createApp({api:async req=>{
    called.push(new URL(req.url).pathname);
    return Response.json({ok:true});
  }});
  for(const path of ['/api/duo','/api/join','/api/import-local','/api/sessions','/api/active-session',
    '/api/valdemar/seals/1','/api/valdemar/cases/2/open','/api/season/ending','/api/aventuras/antigua']){
    assert.equal((await request(server,path,{method:'POST'})).status,410,path);
  }
  const kept=['/api/auth/config','/api/bootstrap','/api/partners','/api/valdemar/wallet',
    '/api/valdemar/partidas','/api/admin/aventuras','/api/admin/challenges','/api/billing/config'];
  for(const path of kept)assert.equal((await request(server,path)).status,200,path);
  assert.deepEqual(called,kept);
});

test('Portada, cuenta y páginas de servicio conservan todos los scripts y estilos que enlazan',async()=>{
  const server=createApp();
  const assets=new Set();
  for(const page of ['/',...services]){
    const res=await request(server,page);
    assert.equal(res.status,200,page);
    const html=await res.text();
    assert.doesNotMatch(html,/\/(?:mansion-game|valdemar-player|cinta87-demo|series-jugador|cartelera)\.js/);
    for(const [,url] of html.matchAll(/(?:src|href)="(\/[^"]+\.(?:js|css)(?:\?[^"]*)?)"/g))assets.add(url);
  }
  const paths=new Set([...assets].map(url=>url.split('?')[0]));
  for(const path of ['/app.js','/management.js','/auth-client.js','/account-ui.js','/miramar/cuaderno.js','/miramar/mar.js'])
    assert.ok(paths.has(path),path);
  for(const url of assets)assert.equal((await request(server,url)).status,200,url);
});
