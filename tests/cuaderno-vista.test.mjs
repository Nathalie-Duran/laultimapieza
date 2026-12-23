import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {worlds, required} from '../web/miramar/mundos.js';
import {progressText} from '../web/miramar/aventura.js';
import {servicePage} from '../miramar-routes.mjs';

const source = await readFile(new URL('../web/miramar/cuaderno.js',import.meta.url), 'utf8');
function vista(saved = {}) {
  const window = {localStorage: {getItem(key) {
    assert.ok(key.startsWith('miramar-'));
    const data = saved[key.slice(8).replace(/^sobres-/, '')];
    if (data instanceof Error) throw data;
    return JSON.stringify(data ?? null);
  }}};
  runInNewContext(source, {window});
  return window.CuadernoMiramar;
}
const run = (index, stamp, phase = 'play') => ({index, stamp, phase, revision: 2, drafts: {a:{},b:{}}});

test('Mi cuenta ofrece la postal y los cinco mundos visibles sin mezclar partidas retiradas', () => {
  const account = vista();
  assert.equal(account.resumen().pieces, 0);
  assert.equal(account.resumen().recent, null);
  const main = account.progreso();
  assert.match(main, /href="\/#la-otra-hija">Probar gratis/);
  assert.match(main, /href="\/#jugar-en-pareja"/);
  assert.match(main, /href="#perfil\?seccion=coleccion"/);
  assert.equal(main.match(/class="cm-slot"/g).length, 5);
  const list = account.coleccion();
  for (const {title,id,genre,number} of worlds.slice(0,5)) {
    assert.ok(list.includes('href="/#' + id + '"'));
    assert.ok(list.includes('<h3>' + title + '</h3>'));
    assert.ok(list.includes(genre));
  }
  assert.equal(list.match(/>Explorar</g).length, 4);
  assert.doesNotMatch(main+list,/El origen|el-origen|>Bloqueado<|seis mundos/i);
  assert.doesNotMatch(main + list, /48 piezas|cuatro mundos|coartadas|pésame/i);
});

test('Mi cuenta usa el guardado más reciente y distingue leer la solución de resolver una parte', () => {
  const saved = {solo:run(15,9), duo:run(6,10)};
  const account = vista(saved);
  assert.equal(account.resumen().recent.mode, 'duo');
  assert.ok(account.progreso().includes(progressText(6) + ' · En pareja'));
  assert.match(account.progreso(), /max="72" value="6"/);
  saved.duo.phase = 'reveal';
  assert.match(account.progreso(), /max="72" value="7"/);
  saved.solo.stamp = 12;
  assert.ok(account.progreso().includes(progressText(15) + ' · A solas'));
  assert.match(account.progreso(), /Continuar partida/);
  assert.match(account.progreso(), /href="\/#retomar"/);
});

test('El perfil carga el cuaderno antes que la aplicación y conserva la gestión',()=>{
  const view=servicePage('/aplicacion.html','<head><script src="/entrada.js?v=old" data-aplicacion></script></head><body class="midnight-archive"><a href="/#perfil" data-nav="perfil">Mi cuenta</a><a href="#gestion" data-nav="gestion">Gestión</a><script src="/app.js?v=xyz"></script></body>');
  assert.ok(view.includes('/miramar/cuaderno.css'));
  assert.ok(view.includes('cuaderno-miramar'));
  assert.ok(view.indexOf('/miramar/cuaderno.js')>=0 && view.indexOf('/miramar/cuaderno.js')<view.indexOf('/app.js'));
  assert.match(view,/href="#perfil"/);
  assert.match(view,/href="#gestion"/);
  const account=vista();
  for(const key of ['cobre','jade','ambar','tinta','coral','plata']){
    assert.match(account.sello(key),/^<svg /);
    assert.doesNotMatch(account.sello(key),/img|avatar-.*jpg/);
  }
  assert.equal(account.sello('__proto__'),'');
  assert.equal(account.sello('detective'),'');
});

test('Solo cinco piezas abren El origen y el final anterior a la migración aporta una pieza', () => {
  const saved = {solo: {...run(71,99,'done'), history:{11:1}}, 'origen-completo':true};
  const account = vista(saved);
  assert.equal(account.resumen().pieces, 1);
  assert.equal(account.resumen().recent, null);
  assert.match(account.progreso(), /Historia completada/);
  assert.match(account.progreso(), /max="72" value="72"/);
  for (const id of required) {
    assert.doesNotMatch(account.coleccion(), /El origen|el-origen|>Bloqueado</i);
    saved['pieza-' + id] = true;
  }
  assert.equal(account.resumen().pieces, 5);
  assert.match(account.coleccion(), /Volver a jugar/);
  saved['origen-completo'] = false;
  assert.match(account.coleccion(), />Desbloqueado</);
  saved.duo = run(0,101);
  assert.equal(account.resumen().pieces,5);
  assert.match(account.progreso(), /Sesión 1 · Prueba 1/);
});

test('Los valores locales averiados, privados o manipulados no se imprimen ni otorgan piezas', () => {
  const saved = {duo:new Error('Acceso denegado'), 'pieza-la-otra-hija':'true'};
  const account = vista(saved);
  for (const state of [run(-1,4),run(72,4),run(2.5,4),run(0,4,'<script>'),run(71,4,'done'),
    {...run(10,4),drafts:null},run('<img>',1)]) {
    saved.solo = state;
    assert.equal(account.resumen().recent, null);
    assert.equal(account.resumen().pieces, 0);
    assert.doesNotMatch(account.progreso(), /<script>|<img>|NaN|undefined|Acceso denegado/);
  }
  saved.duo = {...run(3,8),notes:{secret:'texto privado'},token:'texto privado'};
  assert.doesNotMatch(account.progreso()+account.coleccion()+JSON.stringify(account.resumen()), /texto privado/);
});
