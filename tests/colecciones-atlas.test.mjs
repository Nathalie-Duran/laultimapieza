import test from 'node:test';
import assert from 'node:assert/strict';
import {createContext, runInContext} from 'node:vm';
import {readFile} from 'node:fs/promises';
import {worldSeasonAccess} from '../valdemar-wallet.mjs';

async function atlas(hash='#tableros') {
  const context=createContext({URLSearchParams,location:{hash}});
  context.window=context;
  for(const file of ['salas-mundos-catalogo','retos-temporada','valdemar-catalog','mundos-catalogo','sellos-temporadas','colecciones']) {
    runInContext(await readFile(new URL('../web/'+file+'.js',import.meta.url),'utf8'),context);
  }
  return context.Colecciones;
}

test('el atlas público abre Valdemar y conserva las doce paradas oficiales de cada territorio',async()=>{
  const catalog=await atlas(),html=catalog.boards();
  assert.equal((html.match(/role="tab"/g)||[]).length,4);
  assert.equal((html.match(/role="tabpanel"/g)||[]).length,4);
  assert.equal((html.match(/data-atlas-state="preview"/g)||[]).length,48);
  assert.match(html,/<h2>El secreto de los dos mundos<\/h2>/);
  assert.match(html,/<a class="atlas-play" href="\/valdemar\/01\/">Descubrir el juego/);
  assert.equal((html.match(/<details class="atlas-block" name="atlas-meses-\d" open>/g)||[]).length,4);
  for(const [index,season] of catalog.seasons.entries()) {
    assert.ok(html.includes('src="'+(index?'/mundo-'+(12*index+1)+'.webp':'/mansion-room-1.webp')+'"'));
    for(let i=1;i<=12;i++){
      const href=index?'/#'+season.board+'?lugar='+i+'&amp;seccion=ficha':'/valdemar/'+String(i).padStart(2,'0')+'/';
      assert.ok(html.includes('href="'+href+'" data-atlas-state="preview" data-atlas-game="'+(12*index+i)+'"'));
    }
    for(let month=1;month<=3;month++){
      const href=catalog.catalogRoute(season.board,month).replaceAll('&','&amp;');
      assert.ok(html.includes('href="'+href+'">Ver catálogo del mes '+(3*index+month)+' '));
    }
    assert.ok(html.includes('href="/#'+season.board+'">Explorar el mapa de '+season.name));
  }
  assert.doesNotMatch(html,/\/#[^"]+-jugar\?id=/);
});

test('los bloques abonados y las piezas ganadas permanecen separados incluso con un hueco de pago',async()=>{
  const catalog=await atlas();
  const access=worldSeasonAccess({cycles:[{id:'second',start:1,end:10,worldBlock:2}],valdemarCaseProgress:{paid:{6:{choice:'final'}}}},{now:5,active:true});
  const html=catalog.boards(access);
  assert.match(html,/4\/12 aventuras disponibles/);
  assert.match(html,/1\/12 piezas recuperadas/);
  assert.match(html,/<h2>El Consejo de la Isla<\/h2>/);
  assert.match(html,/<a class="atlas-play" href="\/#valdemar-jugar\?id=5">Empezar juego/);
  assert.match(html,/name="atlas-meses-1" open><summary><strong>Mes 2/);
  assert.match(html,/href="\/#valdemar-jugar\?id=6" data-atlas-state="done"[^<]*>[^<]*<span[^>]*>06<\/span><span>[^<]*<small>Ver mi desenlace/);
  assert.match(html,/href="\/valdemar\/01\/" data-atlas-state="closed"/);
  assert.match(html,/href="\/#tableros\?mundo=mapa">Volver a Código Valdemar/);
  assert.equal((html.match(/data-atlas-state="open"/g)||[]).length,3);
});

test('el enlace al mundo elegido sobrevive al recargado y el epílogo depende de las doce piezas',async()=>{
  const catalog=await atlas('#tableros?mundo=expedicion');
  const records=Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,{choice:'final'}]));
  const html=catalog.boards(worldSeasonAccess({valdemarCaseProgress:{paid:records}}));
  assert.match(html,/data-atlas-board="expedicion" role="tab" aria-controls="atlas-panel-2" aria-selected="true"/);
  assert.match(html,/href="\/#mapa\?seccion=sello">Leer el epílogo/);
  assert.equal((html.match(/href="\/#mapa\?seccion=sello"/g)||[]).length,1);
  assert.equal((html.match(/Leer el epílogo/g)||[]).length,1);
});

test('cada juego disponible abre el jugador y el identificador de su temporada',async()=>{
  const catalog=await atlas();
  const ids=Array.from({length:48},(_,i)=>i+1);
  const html=catalog.boards({availableCases:ids});
  for(const id of ids){
    const player=id<=12?'valdemar-jugar':'mundos-jugar';
    assert.ok(html.includes('href="/#'+player+'?id='+id+'" data-atlas-state="open" data-atlas-game="'+id+'"'));
  }
});

test('Continuar abre la partida vigente y omite registros sin empezar, antiguos o sin acceso',async()=>{
  const elements=new Map(),context=createContext({URLSearchParams,HTMLElement:class {},customElements:{
    get:name=>elements.get(name), define:(name,value)=>elements.set(name,value)
  }});
  context.window=context;
  for(const file of ['valdemar-catalog','mundos-catalogo','colecciones']){
    runInContext(await readFile(new URL('../web/'+file+'.js',import.meta.url),'utf8'),context);
  }
  const games=[{id:1},{id:2,mode:'solo',edition:'legacy'},{id:3,current:1},{id:4,current:2,finished:true},
    {id:13,mode:'solo'},{id:14,current:1}].map(game=>({available:true,...game}));
  context.GameAccountBridge={isSignedIn:()=>true,playerId:()=>1,request:async()=>({games})};
  const element=new (elements.get('season-atlas'))(),stops=new Map(),boxes=new Map();
  element.isConnected=true;
  for(const game of games){
    const label={};
    stops.set(game.id,{dataset:{atlasGame:game.id,atlasState:game.id===14?'closed':'open'},querySelector:()=>label});
  }
  for(let season=1;season<=4;season++){
    const nodes=new Map();
    boxes.set(season,{querySelector(selector){
      if(!nodes.has(selector))nodes.set(selector,{});
      return nodes.get(selector);
    }});
  }
  element.querySelectorAll=()=>[...stops.values()];
  element.querySelector=selector=>(selector.includes('atlas-game')?stops:boxes).get(Number(selector.match(/\d+/)[0]));
  await element.showResumableGames();
  assert.deepEqual([...stops.values()].filter(stop=>stop.dataset.atlasState==='playing').map(stop=>stop.dataset.atlasGame),[3,13]);
  for(const id of [3,13]){
    const link=boxes.get(Math.ceil(id/12)).querySelector('a');
    assert.equal(link.href,'/#'+(id===3?'valdemar-jugar':'mundos-jugar')+'?id='+id+'&retomar=1');
    assert.equal(stops.get(id).href,link.href);
    assert.equal(link.textContent,'Continuar partida');
    assert.equal(stops.get(id).querySelector('small').textContent,'Continuar');
    const item=id===3?context.ValdemarCatalog.get(id):context.MundosCatalogo.find(game=>game.id===id);
    const hero=boxes.get(Math.ceil(id/12));
    assert.equal(hero.querySelector('h2').textContent,item.title);
    assert.equal(hero.querySelector('img').src,item.image||'/mundo-'+id+'.webp');
    assert.equal(hero.querySelector('.atlas-story').textContent,item.question);
  }
});

test('cada territorio conduce a una actividad secundaria real y solo los casos abiertos lanzan el reto',async()=>{
  const publicAtlas=await atlas(),guest=publicAtlas.boards();
  assert.equal((guest.match(/class="atlas-side-stop"/g)||[]).length,4);
  assert.match(guest,/class="season-room-door" href="\/#desafios\?seccion=sala"><img src="\/sala-de-ada.webp"/);
  for(const {board} of publicAtlas.seasons){
    assert.ok(guest.includes('src="'+publicAtlas.sala(board).photo+'"'));
    assert.ok(guest.includes('href="/#desafios?mundo='+board+'">Ver todos los retos'));
  }
  const room=await atlas('#desafios?seccion=sala');
  assert.match(room.challenges(),/<mansion-arcade><\/mansion-arcade>/);
  const {mansionArcadeCatalog}=await import('../web/mansion-arcade-catalog.js');
  assert.deepEqual(mansionArcadeCatalog.map(game=>game.id),['archivo','relojero','museo','cartas','jardin','espejo']);
  for(const [index,board] of ['expedicion','umbravia','necropolis'].entries()){
    const id=17+12*index,link='/#mundos-jugar?id='+id+'&amp;seccion=reto';
    const modulePattern=new RegExp('<aside class="atlas-side-stop" aria-labelledby="atlas-side-'+(index+2)+'">([\\s\\S]*?)</aside>');
    const guestModule=guest.match(modulePattern)[1];
    assert.equal((guestModule.match(/<a /g)||[]).length,2);
    assert.ok(guestModule.includes('href="/#desafios?mundo='+board+'">Ver todos los retos'));
    assert.doesNotMatch(guestModule,/lugar=|seccion=reto|Ver la parada/);
    const chosen=await atlas('#desafios?mundo='+board);
    assert.ok(!chosen.challenges().includes('seccion=reto'));
    const choices=chosen.challenges({availableCases:[id]});
    assert.equal((choices.match(/class="extras-tile"/g)||[]).length,12);
    assert.equal((choices.match(/seccion=reto/g)||[]).length,1);
    assert.ok(choices.includes(link));
    const memberModule=publicAtlas.boards({availableCases:[id]}).match(modulePattern)[1];
    assert.equal((memberModule.match(/<a /g)||[]).length,3);
    assert.ok(memberModule.includes(link));
    assert.ok(memberModule.includes('href="/#desafios?mundo='+board+'"'));
  }
});
