import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';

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

test('las doce fichas comparten la portada, los modos y los accesos sin mezclar sus fotos o prólogos',async()=>{
  const {catalog}=page(),photos=new Set();
  for(const item of catalog.items){
    const {id,month}=item,html=catalog.detail(id),hero=header(html),code=String(id).padStart(2,'0');
    const shelf=catalog.list({month});
    assert.equal(catalog.path(id),'/valdemar/'+code+'/');
    assert.ok(hero.includes(id===1?'Código Valdemar · Caso 01':'Código Valdemar · Bloque '+month+' · Juego '+code));
    assert.equal(hero.match(/<h1 tabindex="-1">([\s\S]*?)<\/h1>/)[1].replace(/<\/?em>/g,''),item.title);
    assert.ok(hero.includes(item.question)&&hero.includes(item.coverAlt));
    assert.equal(item.duration,id===1?'75–90 min':'60 min');
    assert.ok(hero.includes(item.duration+' estimados')&&hero.includes('A solas o en pareja'));
    assert.ok(hero.includes('class="vd-cta" href="/suscripcion/">Ver la suscripción</a>'));
    assert.ok(hero.includes('/cinta-87.html?caso='+code));
    assert.ok(html.includes('href="/#casos?mes='+month+'">Volver al bloque '+month+'</a>'));
    assert.ok(html.includes('href="/#mapa?mes='+month+'&amp;lugar='+id+'"'));
    assert.ok(html.includes('href="/#como-se-juega"')&&html.includes('href="/#perfil"'));
    if(id!==1)assert.ok(html.includes(item.roleA)&&html.includes(item.roleB));
    assert.ok(!html.includes('data-vd-play=')&&!hero.includes('Atender la llamada')&&!hero.includes('Abrir la carta'));
    assert.ok(shelf.includes(item.image)&&shelf.includes(catalog.path(id)));
    assert.ok(shelf.includes(item.duration)&&shelf.includes(item.coverAlt)&&shelf.includes('class="vd-block-shelf"'));
    const bytes=await readFile(new URL('../web'+item.image,import.meta.url));
    assert.equal(bytes.toString('ascii',0,4),'RIFF');
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
    photos.add(item.image);
  }
  assert.equal(photos.size,12);
  assert.equal((catalog.detail(2).match(/Atender la llamada/g)||[]).length,1);
  assert.equal((catalog.detail(1).match(/Leer la llamada/g)||[]).length,1);
  assert.ok(catalog.detail(1).indexOf('id="carta-de-ada"')<catalog.detail(1).indexOf('id="vd-file-roles-title"'));
  assert.ok(catalog.detail(1).includes('id="carta-de-ada"'));
  assert.ok(catalog.mansionCover().includes('/valdemar/01/?carta=1'));
  const first=catalog.detail(1);
  assert.ok(first.includes('Incluido en el primer mes de la suscripción.'));
  assert.ok(first.includes('12 de junio de 1999')&&first.includes('27 años')&&first.includes('último ferry'));
  assert.ok(first.includes('«Soy Vera. Si emitís esa cinta, demostraréis que estoy viva. Y mi marido sabrá dónde encontrarme».'));
  assert.ok(first.includes('Tomás, el pianista')&&first.includes('finca abandonada')&&first.includes('plató'));
  assert.doesNotMatch(first+catalog.mansionCover(),/La carta de Ada|mansion-ada-letter|mansion-photo\.webp|dos épocas|dos mundos/);
  assert.match(first,/<details class="mansion-guide-row"><summary>Plano y actividades opcionales<\/summary>[\s\S]*?Situar la finca en el plano<\/a>/);
  assert.doesNotMatch(first,/data-mansion-world|mansion-threshold|Las dos versiones de la mansión|mansion-ruin-1\.webp/);
  assert.ok(!catalog.detail(2).includes('mansion-guide-row'));
  for(const item of catalog.items){
    const html=catalog.detail(item.id);
    assert.equal(html.includes('class="vd-club-sample"'),item.id===11);
    assert.equal(html.includes('class="vd-office-slip"'),item.id===12);
    assert.equal(html.includes('id="carta-de-ada"'),item.id===1);
    assert.equal(html.includes('data-vd-offhook'),item.id===2);
  }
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

test('el sello de una edición anterior no da por resuelto el caso de Vera',()=>{
  const {catalog}=page(),seasonAccess={availableCases:[1],completed:[1]};
  for(const games of [undefined,[],[{id:1,edition:'legacy',finished:true}]]){
    const shelf=catalog.list({seasonAccess,games});
    assert.ok(shelf.includes('aria-label="Jugar · La novia de Valdemar"'));
    assert.doesNotMatch(shelf,/Pieza recuperada|Ver mi desenlace/);
  }
  const shelf=catalog.list({seasonAccess,games:[{id:1,edition:'mansion',finished:true}]});
  assert.ok(shelf.includes('aria-label="Ver mi desenlace · La novia de Valdemar"'));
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
