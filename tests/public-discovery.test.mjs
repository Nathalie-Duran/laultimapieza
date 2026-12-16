import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';
import {renderCatalogue,renderSearchPage,searchPages,subscriptionPage} from '../search-pages.mjs';

const scripts={};
for(const name of ['valdemar-catalog','membership','membership-flow']) {
  scripts[name]=await readFile(new URL('../web/'+name+'.js',import.meta.url),'utf8');
}
function publicApp(){
  const context={URLSearchParams};
  context.window=context;
  for(const [filename,source] of Object.entries(scripts))runInNewContext(source,context,{filename});
  return context;
}

test('el catálogo público enlaza los doce expedientes y conserva sus bloques y duraciones',()=>{
  const {items,path}=publicApp().ValdemarCatalog;
  const html=renderCatalogue(items);
  const groups=Array.from(html.matchAll(/<section class="coleccion"[^>]*>([\s\S]*?)<\/section>/g),entry=>entry[1]);
  assert.equal(groups.length,3);
  for(const [index,group] of groups.entries()){
    assert.equal((group.match(/<article class="caso">/g)||[]).length,4);
    for(const item of items.filter(game=>game.month===index+1)){
      assert.ok(group.includes('href="'+path(item.id)+'"'));
      assert.ok(group.includes(item.duration+'<span class="sr"> estimados</span>'));
    }
  }
  assert.match(html,/<link rel="canonical" href="https:\/\/www\.laultimapieza\.es\/">/);
  assert.ok(html.includes('href="'+subscriptionPage.path+'"'));
  assert.ok(html.includes('href="/condiciones.html">Ver todas las condiciones</a>'));
  assert.ok(!searchPages.some(page=>page.path==='/juegos-de-misterio/'));
});

test('la guía para parejas presenta dos casos del primer bloque, el precio y la demo sin spoilers',()=>{
  const {items}=publicApp().ValdemarCatalog;
  const html=renderSearchPage(items);
  assert.deepEqual([...new Set(Array.from(html.split('<footer')[0].matchAll(/href="(\/valdemar\/\d+\/)"/g),match=>match[1]))],['/valdemar/01/','/valdemar/03/']);
  assert.ok(html.includes('href="'+subscriptionPage.path+'">Ver precio y suscripción'));
  assert.ok(html.includes('href="/cinta-87.html"'));
  assert.ok(html.includes('75 y 90') && html.includes('60 minutos'));
});

test('la portada presenta un caso, los doce juegos por mes, la demo y la cuota vigente',()=>{
  const {ValdemarCatalog,ClubAccess}=publicApp();
  const html=renderCatalogue(ValdemarCatalog.items);
  const hero=html.slice(html.indexOf('<section class="misterio-portada"'),html.indexOf('<section class="demo"'));
  const demo=html.slice(html.indexOf('<section class="demo"'),html.indexOf('<section class="generos'));
  const offer=html.slice(html.indexOf('<section class="pase"'),html.indexOf('<footer'));
  assert.ok(hero.includes('La novia de <em>Valdemar</em>'));
  assert.ok(hero.includes('src="/mansion-room-1.webp"') && hero.includes('aria-controls="fotografia"'));
  assert.ok(html.includes('<dialog id="fotografia"') && html.includes('data-acierto>En la muñeca'));
  assert.ok(html.includes('«Soy Vera. Si emitís esa cinta, demostraréis que estoy viva. Y mi marido sabrá dónde encontrarme».'));
  assert.ok(html.includes('src="/novia-valdemar.jpg"')&&html.includes('12 de junio de 1999'));
  assert.doesNotMatch(html+renderSearchPage(ValdemarCatalog.items),/El secreto de los dos mundos|mansion-photo\.webp|foto de vuestra infancia|mecanismo de Ada/);
  assert.deepEqual([...hero.matchAll(/data-mes="(\d)"/g)].map(match=>match[1]),['1','2','3','0']);
  assert.ok(html.includes('/#casos?mundo=umbravia')&&html.includes('/#casos?mundo=expedicion'));
  assert.ok(offer.includes('Suscripción a <em>juegos de misterio.</em>'));
  assert.ok(offer.includes('4 juegos cada mes'));
  assert.ok(offer.includes('<strong>'+ClubAccess.price+'</strong> <span>/ mes</span>'));
  assert.ok(offer.includes('Por persona · IVA incluido'));
  assert.ok(offer.includes('href="/suscripcion/" data-oferta'));
  assert.equal((hero.match(/<article class="caso">/g)||[]).length,12);
  assert.ok(hero.includes('href="/cinta-87.html"') && demo.includes('href="/cinta-87.html"'));
  assert.ok(demo.includes('10–15 minutos · Sin registro') && demo.includes('src="/cinta87-piloto.wav"'));
  assert.match(html,/dos pantallas/i);
  assert.match(html,/href="\/pareja\/\?caso=1"/);
  assert.ok(html.includes('data-negative')&&html.includes('ambiente.js'));
  assert.match(html,/cada persona entra con su cuenta y su propia suscripción/);
  assert.match(html,/<img src="\/brand-logo\.png\?v=eye-1"/);
  assert.ok(html.includes('<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-pieza.svg">'));
  assert.ok(renderSearchPage(ValdemarCatalog.items).includes('<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-pieza.svg">'));
  assert.equal((html.match(/<section class="coleccion"/g)||[]).length,3);
  const {itemListElement}=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'][1];
  assert.deepEqual(itemListElement.map(item=>item.url),Array.from(ValdemarCatalog.items,item=>'https://www.laultimapieza.es'+ValdemarCatalog.path(item.id)));
});

test('la cabecera de la landing conserva únicamente sus tres accesos públicos',()=>{
  const html=renderCatalogue(publicApp().ValdemarCatalog.items);
  const header=html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)[1];
  const nav=header.match(/<nav aria-label="Principal">([\s\S]*?)<\/nav>/)[1];
  assert.deepEqual(Array.from(nav.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g), link=>[link[2],link[1]]),[
    ['Los juegos','#juegos-incluidos'],['Demo gratis','#demo'],['Entrar','/#perfil?acceso=login']
  ]);
  assert.equal((header.match(/<(?:a|button)\b/g)||[]).length,4); // Logo más tres enlaces.
  for(const id of ['juegos-incluidos','demo'])assert.ok(html.includes('id="'+id+'"'));
});

test('el pase se puede prerenderizar sin acceder a pagos ni abrir una cuenta',()=>{
  const app=publicApp();
  assert.equal(app.ClubAccess.salesState,'unknown');
  const html=app.ClubAccess.plans();
  assert.ok(html.includes('29,95')&&html.includes('IVA incluido'));
  assert.ok(html.includes('/valdemar/01/')&&html.includes('/valdemar/04/'));
  assert.ok(!html.includes('data-action="billing-checkout"'));
});

test('las dos páginas independientes mantienen las tres gestiones legales accesibles en el pie',async()=>{
  const {items}=publicApp().ValdemarCatalog;
  for(const html of [renderCatalogue(items),renderSearchPage(items)]){
    const footer=html.match(/<footer id="site-footer">([\s\S]*?)<\/footer>/)[1];
    for(const [file,label] of [['aviso-legal','Aviso legal'],['condiciones','Condiciones'],['desistimiento','Desistir del contrato aquí']]){
      assert.ok(footer.includes('href="/'+file+'.html">'+label+'</a>'));
      assert.ok((await readFile(new URL('../web/'+file+'.html',import.meta.url),'utf8')).includes('<h1'));
    }
  }
});

