import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';
import {shop,catalog,worlds} from '../series.mjs';
import {renderCatalogue,renderAll} from '../portada-series.mjs';
import {renderSearchPage,searchPages,subscriptionPage} from '../search-pages.mjs';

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

const origin='https://www.laultimapieza.es';
const cards=html=>Array.from(html.matchAll(/<article class="card">([\s\S]*?)<\/article>/g),m=>m[1]);
const escape=s=>s.replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));

test('la portada enlaza cuatro series con doce prólogos por serie, en orden y sin destripes',async()=>{
  const home=renderCatalogue(),all=renderAll();
  const tiles=Array.from(home.matchAll(/<article class="world">([\s\S]*?)<\/article>/g),m=>m[1]);
  const groups=Array.from(all.matchAll(/<section class="wrap" id="serie-(\d+)">([\s\S]*?)<\/section>/g));
  assert.equal(tiles.length,4);
  assert.equal(groups.length,4);
  assert.equal(cards(all).length,48);
  for(const [index,[,num,group]] of groups.entries()){
    const world=worlds[index];
    assert.equal(Number(num),index+1);
    assert.ok(tiles[index].includes('href="/prologos/#serie-'+num+'"'));
    assert.ok(tiles[index].includes(escape(world.title))&&tiles[index].includes(escape(world.tagline)));
    assert.ok(all.includes('href="#serie-'+num+'"')&&group.includes(escape(world.logline)));
    const block=cards(group);
    assert.equal(block.length,12);
    for(const [j,card] of block.entries()){
      const id=index*12+j+1,game=catalog[id-1];
      assert.equal(game.id,id);
      assert.ok(card.includes('href="/pareja/?caso='+id+'"'));
      assert.ok(card.includes('<h3>'+escape(game.title)+'</h3>')&&card.includes(escape(game.hook)));
      assert.ok(card.includes('src="'+game.art+'"'));
      assert.ok((await readFile(new URL('../web'+game.art,import.meta.url))).length>0);
      for(const ending of game.endings)assert.ok(!all.includes(escape(ending))&&!home.includes(escape(ending)));
    }
  }
  assert.ok(home.includes('href="'+subscriptionPage.path+'"'));
  assert.ok(home.includes('href="/condiciones.html">Ver todas las condiciones</a>'));
  assert.ok(!searchPages.some(page=>page.path==='/juegos-de-misterio/'));
});

test('la portada y el índice comparten el catálogo estructurado y cada uno declara su URL canónica',()=>{
  const entries=shop.map(c=>({'@type':'ListItem',position:c.id,name:c.title,url:origin+'/pareja/?caso='+c.id}));
  assert.equal(entries.length,48);
  for(const [page,path] of [[renderCatalogue(),'/'],[renderAll(),'/prologos/']]){
    assert.ok(page.includes('<link rel="canonical" href="'+origin+path+'">'));
    assert.ok(page.includes('<meta property="og:url" content="'+origin+path+'">'));
    const schema=JSON.parse(page.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert.equal(schema.url,origin+path);
    assert.equal(schema['@type'],'CollectionPage');
    assert.deepEqual(schema.mainEntity.itemListElement,entries);
    assert.match(page,/<link rel="icon"[^>]+href="\/favicon-pieza\.svg"/);
  }
});

test('la guía en pareja presenta dos casos del primer bloque, la demo y las condiciones del pase',()=>{
  const {items,path}=publicApp().ValdemarCatalog;
  const html=renderSearchPage(items);
  const [main,footer]=html.split('<footer');
  assert.deepEqual([...new Set(Array.from(main.matchAll(/href="(\/valdemar\/\d+\/)"/g),match=>match[1]))],['/valdemar/01/','/valdemar/03/']);
  for(const c of items.filter(c=>c.id===1||c.id===3)){
    for(const value of [c.title,c.question,c.roleA,c.roleB])assert.ok(main.includes(escape(value)));
  }
  for(const item of items.filter(c=>c.month>1)){
    assert.ok(footer.includes('href="'+path(item.id)+'"')&&footer.includes(escape(item.title)));
  }
  assert.ok(main.includes('href="'+subscriptionPage.path+'">Ver precio y suscripción'));
  assert.ok(main.includes('href="/cinta-87.html"'));
  assert.match(main,/prólogo incluye dos escenas y el pase añade otras seis/);
  assert.match(main,/cada persona tiene su propia suscripción/i);
  assert.match(main,/<link rel="icon"[^>]+href="\/favicon-pieza\.svg"/);
});

test('la portada abre el caso de Inés, diferencia los papeles y muestra los cuatro primeros casos y la cuota vigente',()=>{
  const {ValdemarCatalog,ClubAccess}=publicApp(),html=renderCatalogue();
  const hero=html.match(/<section class="feature"[^>]*>([\s\S]*?)<\/section>/)[1];
  const offer=html.match(/<section id="pase"[^>]*>([\s\S]*?)<\/section>/)[1];
  const demo=html.match(/<section [^>]*id="demo">([\s\S]*?)<\/section>/)[1];
  const how=html.match(/<section class="wrap how"[^>]*>([\s\S]*?)<\/section>/)[1];
  assert.ok(hero.includes('Dos pantallas.<br><em>Un solo misterio.</em>'));
  assert.ok(hero.includes('src="/portada-dos.jpg"')&&hero.includes('href="#como-jugar"'));
  assert.ok(how.includes('Los que cobraron<br><em>mi muerte</em>'));
  assert.ok(how.includes('src="/ines-san-telmo.jpg"')&&how.includes('aria-controls="carta"'));
  assert.ok(how.includes(escape(ValdemarCatalog.items[0].question)));
  assert.match(hero,/Tú ves una pista.*Tu pareja, otra[\s\S]*Sin registro ni tarjeta/);
  assert.match(hero,/href="\/pareja\/\?caso=1"/);
  assert.ok(html.includes('href="/valdemar/01/"'));
  for(const role of shop[0].roles)assert.ok(html.includes('<h3>'+escape(role)+'</h3>'));
  assert.ok(demo.includes('href="/cinta-87.html"')&&demo.includes('La cinta 87'));
  assert.equal(cards(offer).length,4);
  assert.deepEqual(cards(offer),cards(renderAll()).slice(0,4));
  assert.ok(offer.includes(ClubAccess.price+' <small>por persona al mes · IVA incluido'));
  assert.ok(offer.includes('Dos pases para jugar en pareja.')&&offer.includes('Cada cuota añade cuatro casos.'));
  assert.ok(offer.includes('href="/suscripcion/"'));
  assert.doesNotMatch(html+renderAll()+renderSearchPage(ValdemarCatalog.items),/El secreto de los dos mundos|La novia de Valdemar|novia-valdemar\.jpg|Hotel Medianoche|mansion-photo\.webp|mecanismo de Ada/i);
});

test('la postal responde a ambas opciones y respeta la preferencia de movimiento reducido',async()=>{
  const html=renderCatalogue();
  assert.match(html,/<dialog id="carta"[^>]*>[\s\S]*?14 OCT 26[\s\S]*?href="\/pareja\/\?caso=1"/);
  assert.match(html,/<script defer src="\/temporadas-nuevas.js"/);
  assert.match(html,/id="sonar" aria-pressed="false"/);
  const buttons=Array.from(html.matchAll(/data-option="(\d+)">([^<]+)</g),m=>({dataset:{option:m[1]},label:m[2]}));
  assert.deepEqual(buttons.map(b=>b.label),['El hotel ya ha cerrado','Coincide con todos los aniversarios']);
  const elements=Object.fromEntries(Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>[m[1],{}]));
  elements.carta.showModal=()=>{elements.carta.open=true;};
  elements.carta.querySelectorAll=selector=>selector==='[data-option]'?buttons:[];
  elements.rain.getContext=()=>({clearRect(){}});
  let frames=0;
  runInNewContext(await readFile(new URL('../web/temporadas-nuevas.js',import.meta.url),'utf8'),{
    document:{getElementById:id=>elements[id],addEventListener(){}},window:{addEventListener(){}},
    matchMedia:query=>({matches:query.includes('prefers-reduced-motion')}),
    cancelAnimationFrame(){},requestAnimationFrame:()=>++frames
  });
  assert.equal(frames,0);
  elements.peek.onclick();
  assert.equal(elements.carta.open,true);
  buttons[0].onclick();
  assert.match(elements.feedback.textContent,/sigue abierto/);
  buttons[1].onclick();
  assert.match(elements.feedback.textContent,/gaviota/);
  elements.motion.onclick();
  assert.equal(frames,1);
  assert.equal(typeof elements.sonar.onclick,'function');
});

test('la cabecera de ambas páginas ofrece tres enlaces principales y un acceso a la cuenta',()=>{
  for(const html of [renderCatalogue(),renderAll()]){
    const header=html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)[1];
    const nav=header.match(/<nav aria-label="Principal">([\s\S]*?)<\/nav>/)[1];
    assert.deepEqual(Array.from(nav.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g),l=>[l[2],l[1]]),[
      ['Las cuatro series','/#juegos-incluidos'],['48 prólogos','/prologos/'],['Suscripción','/suscripcion/']
    ]);
    assert.ok(header.includes('src="/brand-logo.png"')&&header.includes('href="/#perfil?acceso=login">Entrar'));
    assert.equal((header.match(/<(?:a|button)\b/g)||[]).length,5);
  }
  for(const id of ['juegos-incluidos','demo'])assert.ok(renderCatalogue().includes('id="'+id+'"'));
});

test('el pase se puede prerenderizar sin acceder a pagos ni abrir una cuenta',()=>{
  const app=publicApp();
  assert.equal(app.ClubAccess.salesState,'unknown');
  const html=app.ClubAccess.plans();
  assert.ok(html.includes('29,95')&&html.includes('IVA incluido'));
  assert.ok(html.includes('/valdemar/01/')&&html.includes('/valdemar/04/'));
  assert.ok(!html.includes('data-action="billing-checkout"'));
});

test('el pie de portada, guía e índice permite acceder a las tres gestiones legales',async()=>{
  const {items}=publicApp().ValdemarCatalog;
  for(const html of [renderCatalogue(),renderAll(),renderSearchPage(items)]){
    const footer=html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)[1];
    for(const [file,label] of [['aviso-legal','Aviso legal'],['condiciones','(?:Ver todas las condiciones|Condiciones)'],['desistimiento','(?:Desistimiento|Desistir del contrato aquí)']]){
      assert.match(footer,new RegExp('href="/'+file+'\\.html">'+label+'</a>'));
      assert.ok((await readFile(new URL('../web/'+file+'.html',import.meta.url),'utf8')).includes('<h1'));
    }
  }
});

