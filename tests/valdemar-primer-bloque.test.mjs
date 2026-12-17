import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';
import {catalog as stories,getStages} from '../series.mjs';

const script=await readFile(new URL('../web/valdemar-catalog.js',import.meta.url),'utf8');
const ids=[1,2,3,4];
function page(bridge) {
  const definitions=new Map();
  const window={GameAccountBridge:bridge,HTMLElement:class {},customElements:{
    get:name=>definitions.get(name),define:(name,element)=>definitions.set(name,element)
  }};
  runInNewContext(script,{window});
  return {catalog:window.ValdemarCatalog,Progress:definitions.get('vd-block-progress')};
}
const header=html=>html.match(/<header class="vd-file-hero">([\s\S]*?)<\/header>/)[1];

test('las doce fichas presentan las mismas historias, portadas y papeles que el prólogo y el pase',async()=>{
  const {catalog}=page(),photos=new Set();
  assert.equal(catalog.items.length,12);
  for(const item of catalog.items){
    const {id,month}=item,html=catalog.detail(id),hero=header(html),code=String(id).padStart(2,'0');
    const shelf=catalog.list({month}),story=stories[id-1];
    assert.equal(catalog.path(id),'/valdemar/'+code+'/');
    assert.equal(story.id,id);
    assert.deepEqual([item.title,item.question,item.open,item.image,item.roleA,item.roleB,month],
      [story.title,story.hook,story.open,story.art,...story.roles,Math.ceil(id/4)]);
    assert.ok(hero.includes(story.world+' · Mes '+month+' · Caso '+code));
    assert.equal(hero.match(/<h1 tabindex="-1">([\s\S]*?)<\/h1>/)[1],item.title);
    assert.ok(hero.includes(item.question)&&hero.includes('src="'+item.image+'" alt="'+item.coverAlt+'"'));
    assert.equal(item.duration,'8 escenas');
    assert.equal(getStages(id,true).length,2);
    assert.equal(getStages(id,false).length,6);
    assert.ok(hero.includes('Prólogo y seis escenas')&&hero.includes('En pareja o a solas con el pase'));
    assert.ok(hero.includes('class="vd-cta" href="/suscripcion/">Ver la suscripción</a>'));
    assert.ok(hero.includes('Caso completo incluido en el mes '+month+'.'));
    assert.deepEqual(Array.from(html.matchAll(/href="\/pareja\/\?caso=(\d+)"/g),m=>Number(m[1])),[id]);
    assert.ok(hero.includes('Jugar el prólogo gratis'));
    assert.ok(html.includes('href="/#casos?mes='+month+'">Todos los casos</a>'));
    assert.ok(html.includes('href="/#como-se-juega"')&&html.includes('href="/#perfil"'));
    assert.ok(html.includes(item.open)&&html.includes('A · '+item.roleA)&&html.includes('B · '+item.roleB));
    assert.ok(html.includes('cada persona necesita su pase')&&html.includes('comparte el enlace'));
    assert.ok(!html.includes('data-vd-play='));
    const nextLinks=Array.from(html.matchAll(/href="(\/valdemar\/\d+\/)"/g),m=>m[1]);
    assert.deepEqual(nextLinks,[id-1,id+1].filter(n=>n>0&&n<=12).map(catalog.path));
    for(const ending of story.endings)assert.ok(!html.includes(ending));
    assert.ok(shelf.includes(item.image)&&shelf.includes(catalog.path(id)));
    assert.ok(shelf.includes(item.duration)&&shelf.includes(item.coverAlt)&&shelf.includes('class="vd-block-shelf"'));
    assert.ok(shelf.includes('href="/#mapa?mes='+month+'"'));
    assert.equal((shelf.match(/<article class="vd-card">/g)||[]).length,4);
    const bytes=await readFile(new URL('../web'+item.image,import.meta.url));
    if(id===1){
    assert.equal(bytes.toString('ascii',0,4),'RIFF');
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
    }else{
      assert.equal(bytes.readUInt16BE(0),0xffd8);
      assert.equal(bytes.readUInt16BE(bytes.length-2),0xffd9);
    }
    photos.add(item.image);
    assert.doesNotMatch(html,/data-mansion-world|mansion-guide-row|mansion-threshold|carta-de-ada|data-vd-offhook|vd-club-sample|vd-office-slip|La novia de Valdemar|Hotel Medianoche/);
  }
  assert.equal(photos.size,12);
  assert.match(catalog.mansionCover(),/href="\/valdemar\/01\/">Mi más sentido pésame/);
  const first=catalog.detail(1);
  assert.ok(first.includes('Inés Vidal')&&first.includes('14 de octubre de 2026')&&first.includes('hotel San Telmo'));
  assert.ok(first.includes('Inés nunca ha tenido hijos')&&first.includes('Archivo del puerto'));
  assert.doesNotMatch(first+catalog.mansionCover(),/Soy Vera|carta de Ada|mansion-ada-letter|mansion-photo\.webp|dos mundos|último ferry/);
});

test('las doce portadas distinguen el acceso bloqueado y las partidas nuevas, en curso, terminadas y heredadas',()=>{
  const {catalog}=page();
  for(const {id} of catalog.items){
    const available={availableCases:[id],completed:[]},base='/#valdemar-jugar?id='+id;
    const cases=[
      [{canPlay:true,seasonAccess:{availableCases:[]}},'/#suscripcion','Ver mi suscripción'],
      [{seasonAccess:available},base,'Jugar'],
      [{seasonAccess:available,games:[{id,mode:'duo',current:0}]},base+'&amp;retomar=1','Continuar'],
      [{seasonAccess:available,games:[{id,current:2}]},base+'&amp;retomar=1','Continuar'],
      [{seasonAccess:{...available,completed:[id]}},base,id===1?'Jugar':'Ver mi desenlace'],
      [{seasonAccess:available,games:[{id,finished:true}]},base,'Ver mi desenlace'],
      [{seasonAccess:{...available,completed:[id]},games:[{id,edition:'legacy',finished:true}]},base,'Jugar']
    ];
    for(const [viewer,href,label] of cases){
      const hero=header(catalog.detail(id,viewer));
      const cta=hero.match(/<a class="vd-cta" href="([^"]+)"[^>]*>([^<]+)<\/a>/);
      assert.deepEqual(cta?.slice(1),[href,label]);
      assert.equal((hero.match(/class="vd-cta"/g)||[]).length,1);
    }
  }
});

test('ficha y tarjeta respetan acceso por episodio, partidas nuevas, pausadas y terminadas',()=>{
  const {catalog}=page();
  const opts={canPlay:true,openedMonths:[1],seasonAccess:{availableCases:[1,2,4],completed:[4]},
    games:[{id:1,mode:'solo',edition:'legacy',finished:true},{id:2,mode:'duo',current:0},{id:4,finished:true}]};
  const shelf=catalog.list(opts);
  for(const [id,label,href] of [[1,'Jugar','/#valdemar-jugar?id=1'],[2,'Continuar','/#valdemar-jugar?id=2&amp;retomar=1'],[4,'Ver mi desenlace','/#valdemar-jugar?id=4']]){
    const expected='href="'+href+'" aria-label="'+label+' · '+catalog.get(id).title+'"';
    assert.ok(header(catalog.detail(id,opts)).includes(expected));
    assert.ok(shelf.includes(expected));
  }
  assert.ok(header(catalog.detail(3,opts)).includes('href="/#suscripcion">Ver mi suscripción'));
  assert.ok(!shelf.includes('data-vd-play="3"'));
  const finalFromCalendar=header(catalog.detail(4,{canPlay:true,openedMonths:[1],completed:[4]}));
  assert.ok(finalFromCalendar.includes('Ver mi desenlace'));
  assert.ok(header(catalog.detail(3,{admin:true})).includes('data-vd-play="3"'));
});

test('el sello de una edición anterior no da por resuelto el caso de Inés',()=>{
  const {catalog}=page(),seasonAccess={availableCases:[1],completed:[1]};
  for(const games of [undefined,[],[{id:1,edition:'legacy',finished:true}]]){
    const shelf=catalog.list({seasonAccess,games});
    assert.ok(shelf.includes('aria-label="Jugar · Mi más sentido pésame"'));
    assert.doesNotMatch(shelf,/Pieza recuperada|Ver mi desenlace/);
  }
  const shelf=catalog.list({seasonAccess,games:[{id:1,edition:'mansion',finished:true}]});
  assert.ok(shelf.includes('aria-label="Ver mi desenlace · Mi más sentido pésame"'));
  assert.match(shelf,/Pieza recuperada/);
});

test('una única lectura restaura el enlace de cada partida sin tocar otra cuenta ni consultar al visitante',async()=>{
  const calls=[],bridge={isSignedIn:()=>true,playerId:()=>41,request:async url=>{
    calls.push(url);
    return {games:[{id:2,current:2,mode:'solo'},{id:3,finished:true}]};
  }};
  const {Progress}=page(bridge);
  const links=ids.map(id=>({dataset:{vdPlay:String(id)},setAttribute(name,value){this[name]=value;}}));
  const mounted=Object.assign(new Progress(),{isConnected:true,hasAttribute:()=>false,querySelectorAll:()=>links});
  await Promise.all([mounted.connectedCallback(),mounted.connectedCallback()]);
  assert.deepEqual(calls,['/api/valdemar/partidas']);
  assert.deepEqual(links.map(link=>link.textContent),['Jugar','Continuar','Ver mi desenlace','Jugar']);
  assert.equal(links[1].href,'/#valdemar-jugar?id=2&retomar=1');
  bridge.request=async()=>{bridge.playerId=()=>42;return {games:[]};};
  await mounted.connectedCallback();
  assert.equal(links[1].textContent,'Continuar');
  bridge.request=async()=>assert.fail('lectura de cuenta inesperada');
  bridge.isSignedIn=()=>false;
  await mounted.connectedCallback();
  bridge.isSignedIn=()=>true;
  mounted.querySelectorAll=()=>[];
  await mounted.connectedCallback();
});
