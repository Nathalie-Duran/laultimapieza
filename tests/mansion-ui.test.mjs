import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {mansionGuide} from '../mansion-objectives.mjs';
import {createMansionRules,startMansion} from '../mansion-episode.mjs';
import {mansionFixture} from './mansion-fixture.mjs';
import '../web/motor-aventuras.js';

function simulatedEpisode(number,role){
  const locations=['vestibulo','salon','patio','estudio','galeria','invernadero','tunel','laboratorio'];
  const rooms=locations.map((id,index)=>({id,title:'Taller simulado '+index,unlocked:index<number}));
  const active=rooms[number===6?4:Math.min(number-1,7)];
  const recording={title:'Lectura de ensayo',audio:'/test-recording.wav',text:'Un mensaje ficticio.'};
  let picked=false,hint=false,revision=0;
  const notebook=[];
  function state(roomId=active.id){
    let controls=[{id:'texto',label:'Dato de ensayo',type:'code',maxLength:5}];
    if(number===5)controls=[{id:'ruedaTest',label:'Fichas de prueba',type:'code',symbols:['Ne','Li','Mg']}];
    if(number===6)controls=[
      {id:'ajuste',label:'Traslado de ensayo',type:'select',options:[{label:'Mover a la derecha',value:'derecha'},{label:'Conservar posición',value:'centro'}]},
      {id:'casilla',label:'Casilla elegida',type:'code'}
    ];
    if(number===13)controls=[];
    if(number===15)controls=[{id:'panel',label:'Panel de ensayo',type:'select',options:[{value:'A',label:'Primero'},{value:'B',label:'Segundo'}]},...controls];
    const marks=[
      {role:'A',title:'Primera lámina de ensayo',text:'Disco de muestra.',kind:'photo-grid',marks:[{cell:'B2',label:'Disco'}]},
      {role:'B',title:'Segunda lámina de ensayo',text:'Anillo de muestra.',kind:'photo-grid',marks:[{cell:'A2',label:'Anillo'}]}
    ].filter(item=>role==='solo'||item.role===role).map(item=>({...item,id:'ensayo-'+item.role}));
    const stage={number,chapter:'Taller',room:active.id,title:'Mecanismo de ensayo '+number,brief:'Inspecciona el prototipo.',
      hintOptions:[{op:'open',cost:1,text:hint?'Orientación compartida de ensayo.':null}],evidence:number===6?marks:[],
      controls,actions:number===3?[{id:'muestra',role:'B',label:'Tomar arandela de ensayo',enabled:!picked,done:picked}]:[],
      ...(number===12?{recording}:{})};
    return {title:'Escenario de pruebas',current:number,total:15,stage,revision,rooms,role,notebook:[...notebook],
      explore:{id:roomId,evidence:roomId===active.id?stage.evidence:[]},inventory:picked?[{title:'Arandela de ensayo',world:'B'}]:[],
      missions:['una','dos','tres','cuatro'].map(id=>({id,title:'Misión de ensayo '+id,brief:'',room:'salon',
        available:id==='una'&&number>=2,controls:[],evidence:[{role:'A',title:'Vestigio A',text:'Anotación de ensayo.'},{role:'B',title:'Vestigio B',text:'Marca de ensayo.'}]})),
      balance:hint?5:6,album:[{id:'carta',title:'Nota de ensayo',text:'«Única transcripción de ensayo.»'}],
      recordings:{carta:{title:'Oír la nota',audio:'/test-letter.wav',text:'Única transcripción de ensayo.'},...(number>=12?{radio:recording}:{})},ending:null};
  }
  function act(input){
    if(input.op==='act'){assert.equal(input.action,'muestra');picked=true;revision++;}
    if(input.op==='observe'){
      const clue=state().stage.evidence.find(item=>item.id===input.evidenceId);
      assert.equal(clue.role,input.world);notebook.push({...clue,world:input.world});revision++;
    }
    if(input.op==='hint'){hint=true;revision++;}
    return {correct:true,mansion:state(input.roomId)};
  }
  return {state,act};
}

async function view(number=1,role='solo',episode=simulatedEpisode(number,role),options={}){
  const document={};
  class Node{
    constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.events={};this.attrs={};this.style={setProperty(){},removeProperty(){}};this.classList={add(){},toggle(){}};}
    set textContent(value){this.text=value;this.children=[];}
    get textContent(){return (this.text||'')+this.children.map(child=>child.textContent).join('');}
    append(...items){for(const item of items)this.insertBefore(item,null);}
    insertBefore(item,before){item.remove();this.children.splice(before?this.children.indexOf(before):this.children.length,0,item);item.parent=this;}
    replaceChildren(...items){for(const item of [...this.children])item.remove();this.text='';this.append(...items);}
    setAttribute(name,x){this.attrs[name]=String(x);}
    removeAttribute(name){delete this.attrs[name];}
    addEventListener(name,fn){this.events[name]=fn;}
    focus(){document.activeElement=this;}
    showModal(){this.open=true;}
    close(){this.open=false;this.events.close?.();}
    get isConnected(){return this===document.body||Boolean(this.parent?.isConnected);}
    remove(){if(this.parent){this.parent.children=this.parent.children.filter(item=>item!==this);this.parent=null;}}
    get childElementCount(){return this.children.length;}
    nodes(){return [this,...this.children.flatMap(child=>child.nodes())];}
    contains(node){return this.nodes().includes(node);}
    querySelectorAll(token){
      const [part,rest]=token.split(/ (.+)/);
      const attr=part.match(/^\[([\w-]+)="([^"]*)"\]$/);
      const matched=this.nodes().slice(1).filter(item=>{
        if(part.startsWith('.'))return item.className?.split(' ').includes(part.slice(1));
        if(part.startsWith('#'))return item.id===part.slice(1);
        if(attr)return item.attrs[attr[1]]===attr[2];
        return item.tag===part;
      });
      return rest?matched.flatMap(node=>node.querySelectorAll(rest)):matched;
    }
    querySelector(token){return this.querySelectorAll(token)[0];}
  }
  document.createElement=tag=>new Node(tag);
  document.body=new Node('body');
  const window={MotorAventuras:globalThis.MotorAventuras};
  for(const file of [...(options.blockEntry?['mesa-de-juego.js']:[]),'aventura-escena.js','mansion-puzzles.js','mansion-game.js'])
    runInNewContext(await readFile(new URL('../web/'+file,import.meta.url),'utf8'),{window,document,sessionStorage:options.storage});
  const calls=[],sections=[],host=new Node('div');
  document.body.append(host);
  const handle=window.MansionGame.mount(host,{...options,state:episode.state(),role,onSection:key=>sections.push(key),act:async input=>{
    calls.push(input);
    return episode.act(input);
  }});
  function find(tag,text){const item=host.nodes().find(node=>node.tag===tag&&node.textContent===text);assert.ok(item,'Control '+text);return item;}
  const click=async text=>{
    const button=find('button',text);
    assert.ok(!button.disabled,'Botón habilitado: '+text);button.focus();await button.events.click();
  };
  async function enter(id=episode.state().stage.room){
    const door=host.querySelectorAll('.mansion-room').find(button=>button.dataset.room===id);
    assert.ok(door,'Puerta de '+id);assert.ok(!door.disabled,'Puerta abierta de '+id);
    await door.events.click();
  }
  async function enterScene(id){
    await enter(id);
    await click('Volver al escenario');
  }
  return {host,calls,sections,handle,click,find,document,enter,enterScene,open:()=>host.querySelector('.mansion-device-pin').events.click()};
}

test('El plano abre con ocho salas y al entrar se puede cambiar de casa y de pestaña con el teclado',async()=>{
  const {host,click,document,find,enter}=await view();
  assert.equal(host.querySelectorAll('.mansion-room').length,8);
  assert.equal(host.querySelectorAll('.mansion-room').filter(x=>!x.disabled).length,1);
  await enter();
  assert.equal(host.querySelector('.mansion-photo').src,'/mansion-room-1.webp');
  assert.equal(host.nodes().some(x=>x.src==='/mansion-finale.webp'),false);
  await click('Casa abandonada');
  assert.equal(host.querySelector('.mansion-photo').src,'/mansion-ruin-1.webp');
  find('button','Escenario').events.keydown({key:'ArrowRight',preventDefault(){}});
  assert.equal(document.activeElement.textContent,'Inventario');
  assert.equal(host.nodes().filter(x=>x.className==='mansion-card').length,4);
  find('button','Inventario').events.keydown({key:'End',preventDefault(){}});
  assert.equal(document.activeElement.textContent,'Pistas');
});

test('la mansión deja el Hallazgo junto a las pestañas, también mientras se trabaja en un mecanismo',async()=>{
  const {host,document,calls,click,enter}=await view(4,'solo',undefined,{blockEntry:true});
  const toolbar=host.querySelector('.mansion-primary-actions'),trigger=toolbar.querySelector('.ae-finding-trigger');
  const before=host.nodes();
  assert.ok(before.indexOf(toolbar)<before.indexOf(host.querySelector('.mansion-panel')));
  assert.equal(trigger.textContent,'Hallazgo');assert.equal(trigger.parent,toolbar);
  await enter();
  const desk=host.querySelector('.mansion-puzzle'),slider=desk.nodes().find(node=>node.type==='range');
  slider.value='2';const previousCalls=calls.length;
  await click('Hallazgo');
  const sheet=document.body.querySelector('.ae-finding-dialog');assert.equal(sheet.open,true);
  assert.equal(host.querySelectorAll('.ae-finding-trigger').length,1);
  assert.equal(sheet.querySelector('lup-explorador').attrs['case-id'],'1');
  sheet.querySelector('.ae-finding-back').events.click();
  assert.equal(document.activeElement,trigger);assert.equal(document.body.querySelector('.ae-finding-dialog'),undefined);
  assert.equal(host.querySelector('.mansion-puzzle'),desk);assert.equal(slider.value,'2');
  assert.equal(calls.length,previousCalls);
});

test('restaurar una sección de la mansión conserva las cuatro pestañas, el foco y las llaves',async()=>{
  let roomVisits=0;
  const {handle,click,find,document,sections,calls,host}=await view(1,'solo',undefined,{openRoom:()=>roomVisits++});
  await click('Inventario');
  find('button','Inventario').events.keydown({key:'ArrowRight',preventDefault(){}});
  assert.deepEqual(sections,['inventario','evidencias']);
  for(const [section,title] of [['pistas','Pistas'],['escenario','Escenario'],['inventario','Inventario']]){
    handle.openSection(section,true);
    assert.equal(document.activeElement.textContent,title);
    assert.equal(document.activeElement.attrs['aria-selected'],'true');
  }
  handle.openSection('reto');assert.equal(roomVisits,1);
  assert.equal(host.querySelector('.mansion-arcade-drawer'),undefined);
  assert.equal(document.activeElement.textContent,'Inventario');
  handle.openSection('pistas');assert.equal(roomVisits,1);
  assert.deepEqual(sections,['inventario','evidencias']);
  assert.deepEqual(calls,[]);
});

test('Las pistas solo se compran al confirmar el precio; después se pueden releer',async()=>{
  const {host,calls,click}=await view();
  await click('Pistas');await click('Abrir por 1 llave');assert.equal(calls.length,0);
  await click('Cancelar');assert.equal(calls.length,0);
  await click('Abrir por 1 llave');await click('Confirmar · 1 llave');
  assert.deepEqual(JSON.parse(JSON.stringify(calls)),[{op:'hint',stage:1,tier:'open',quotedCost:1}]);
  assert.match(host.textContent,/Orientación compartida de ensayo/);
});

test('Cada una de las quince pruebas monta su mecanismo; las fotos y los sonidos respetan la etapa',async()=>{
  const kinds=[];
  for(let n=1;n<=15;n++){
    const {host,enter}=await view(n);
    const atlas=host.querySelector('.mansion-map-home');
    assert.ok(atlas.textContent.includes('Mecanismo de ensayo '+n));
    assert.equal(atlas.querySelectorAll('.mansion-room').filter(node=>node.attrs['aria-current']==='step').length,1);
    await enter();
    const puzzle=host.querySelector('.mansion-puzzle');assert.ok(puzzle);kinds.push(puzzle.dataset.kind);
    assert.ok(puzzle.nodes().some(node=>node.tag==='form'));
    const audio=host.nodes().filter(node=>node.tag==='audio');
    assert.ok(audio.every(item=>item.preload==='none'&&!item.autoplay));
    assert.ok(audio.every(item=>!item.src?.includes('storm')));
    assert.equal(audio.some(item=>item.src==='/test-recording.wav'),n===12);
    assert.ok(!host.nodes().some(item=>item.src==='/mansion-finale.webp'));
    if(n===4)assert.equal(puzzle.nodes().filter(node=>node.type==='range').length,2);
    if(n===6)assert.ok(puzzle.nodes().some(node=>node.type==='range'));
    if(n===11){const radio=puzzle.nodes().find(node=>node.type==='range');assert.ok(radio);assert.equal(radio.value,'600');}
  }
  assert.equal(new Set(kinds).size,15);
});

test('El mecanismo tiene una sola entrada y la vuelta restaura el foco en su punto de la escena',async()=>{
  const {host,click,document,enterScene}=await view();
  await enterScene();
  assert.equal(host.nodes().filter(node=>node.tag==='button'&&node.textContent==='Examinar el arco').length,1);
  await click('Examinar el arco');assert.ok(host.querySelector('.mansion-puzzle'));
  await click('Volver al escenario');assert.equal(host.querySelector('.mansion-puzzle'),undefined);
  assert.equal(document.activeElement.textContent,'Examinar el arco');
});

test('Una carta del álbum conserva un solo texto y un solo reproductor en Evidencias',async()=>{
  const {host,click}=await view();
  await click('Evidencias');
  assert.equal(host.textContent.split('Única transcripción de ensayo.').length-1,1);
  assert.equal(host.nodes().filter(node=>node.tag==='audio'&&node.src==='/test-letter.wav').length,1);
});

test('Un jugador en pareja conserva su realidad y las acciones del inventario sobreviven al cambio de pestaña',async()=>{
  const {host,click,calls,enterScene}=await view(3,'B');
  await enterScene();
  assert.equal(host.nodes().some(x=>x.className==='mansion-world-choice'),false);
  assert.ok(host.nodes().some(x=>x.src==='/mansion-ruin-3.webp'));
  await click('Mirar dentro del pozo');
  const item=host.nodes().find(x=>x.tag==='button'&&x.textContent.includes('Tomar arandela de ensayo'));
  await item.events.click();
  assert.equal(calls.at(-1).op,'act');
  await click('Inventario');assert.match(host.textContent,/Arandela de ensayo/);
  await click('Escenario');assert.ok(host.nodes().some(x=>x.tag==='button'&&x.disabled&&x.textContent.includes('Tomar arandela de ensayo')));
});

test('La mesa de placas desplaza las marcas de B y conserva los indicios privados de cada jugador',async()=>{
  const solo=await view(6);
  await solo.enterScene();
  await solo.click('Primera lámina de ensayo');
  await solo.click('Casa abandonada');await solo.click('Segunda lámina de ensayo');await solo.open();
  const grid=()=>solo.host.querySelector('.mansion-photo-grid').nodes().filter(node=>node.tag==='td').map(node=>node.textContent);
  assert.match(grid()[5],/A · Disco/);
  assert.match(grid()[4],/B · Anillo/);
  await solo.click('Mover a la derecha');
  assert.match(grid()[5],/A · Disco.*B · Anillo/);
  const duo=await view(6,'B');await duo.enterScene();await duo.click('Segunda lámina de ensayo');await duo.open();
  assert.doesNotMatch(duo.host.querySelector('.mansion-photo-grid').textContent,/A ·/);
});

test('El cuaderno guarda un indicio al examinarlo, lo recupera al reabrir y distingue las dos casas',async()=>{
  const episode=simulatedEpisode(6,'solo'),first=await view(6,'solo',episode);
  await first.enterScene();
  await first.click('Evidencias');assert.doesNotMatch(first.host.textContent,/Disco de muestra/);
  await first.click('Escenario');await first.click('Primera lámina de ensayo');
  assert.equal(first.calls.at(-1).op,'observe');assert.equal(first.calls.at(-1).roomId,'galeria');
  await first.click('Evidencias');assert.match(first.host.textContent,/Disco de muestra/);
  await first.click('Casa abandonada');assert.doesNotMatch(first.host.textContent,/Disco de muestra/);
  first.handle.destroy();
  const resumed=await view(6,'solo',episode);
  await resumed.enterScene();
  await resumed.click('Evidencias');assert.match(resumed.host.textContent,/Disco de muestra/);
  await resumed.click('Escenario');await resumed.click('Primera lámina de ensayo');assert.ok(!resumed.calls.some(call=>call.op==='observe'));
});

test('El manipulador conserva los grupos anotados y deja que el jugador los descifre con la clave',async()=>{
  const {host,click,enterScene}=await view(12,'A');
  await enterScene();
  await click('Examinar el receptor');
  await click('Pulsación larga —');
  await click('Separar grupo');
  await click('Pulsación corta ·');
  const input=()=>host.querySelector('.mansion-code');
  assert.equal(input().value,'');
  assert.match(host.textContent,/larga \/ corta/);
  await click('Inventario');await click('Escenario');
  assert.match(host.textContent,/larga \/ corta/);
  await click('Deshacer última pulsación');
  assert.doesNotMatch(host.textContent,/larga \/ corta/);
  input().value='XY';input().events.input();
  await click('Pulsación larga —');await click('Separar grupo');
  assert.equal(input().value,'XY');
});

test('Una misión se descubre en su sala y devuelve el foco al mismo hallazgo',async()=>{
  const {host,click,document,enterScene}=await view(2,'B');
  await enterScene();
  const pin=()=>host.querySelector('.mansion-mission-pin');
  assert.equal(pin().attrs['aria-label'],'Misión opcional · Misión de ensayo una');
  await pin().events.click();
  assert.equal(document.activeElement.textContent,'Misión de ensayo una');
  assert.match(host.textContent,/Vestigio B/);assert.doesNotMatch(host.textContent,/Vestigio A/);
  await click('Volver al lugar del hallazgo');
  assert.equal(document.activeElement,pin());
  const elsewhere=await view(3,'B');await elsewhere.enterScene();assert.equal(elsewhere.host.querySelector('.mansion-mission-pin'),undefined);
});

function stageWithGuide(number,role){
  const state=simulatedEpisode(number,role).state();
  const controls=['escudo1','figura','puerta','agujaHoras','elementosIzq','ajuste','exterior','planta',
    'via1','sonido','frecuencia','llamada','orientacion','copia','panel'];
  state.stage.guide=mansionGuide({controls:[{id:controls[number-1]}]},role);
  state.revision=number;
  return state;
}

function houseCard(guide,house){
  const cards=guide.nodes().filter(node=>node.dataset.house===house);
  assert.equal(cards.length,1,'Una tarjeta para la casa '+house);
  return cards[0];
}

function playableMap(initialStage=1){
  const edition=structuredClone(mansionFixture);
  const keys=['vestibulo','salon','patio','estudio','galeria','invernadero','tunel','laboratorio'];
  const roomIds=new Map(edition.rooms.map(([id],index)=>[id,keys[index]]));
  for(const room of edition.rooms)room[0]=roomIds.get(room[0]);
  for(const entry of [...edition.levels,...edition.sideQuests])entry.room=roomIds.get(entry.room);
  const first=edition.levels[0];
  first.controls=['A','B'].map(role=>({id:'ficha'+role,type:'code',label:'Ficha '+role,role}));
  first.solution={fichaA:'roble',fichaB:'pino'};
  first.contributions=Object.fromEntries(['A','B'].map(role=>[role,{controlIds:['ficha'+role],objective:'Examina tu ficha.'}]));
  const engine=createMansionRules(edition),record={};
  startMansion(record).current=initialStage;
  function as(role){
    return {
      state:()=>engine.inspectMansion(record,role),
      act:input=>{
        const result=input.op==='inspect'?{}:engine.applyMansion(record,role,input);
        return {...result,mansion:engine.inspectMansion(record,role,input.op==='inspect'?input.roomId:undefined)};
      }
    };
  }
  return {record,as};
}

function mapDoor(ui,id){
  return ui.host.querySelectorAll('.mansion-room').find(node=>node.dataset.room===id);
}

function location(ui){
  return ui.host.querySelector('.mansion-game').dataset.location;
}

async function submitCode(ui,value){
  const puzzle=ui.host.querySelector('.mansion-puzzle'),input=puzzle.querySelector('.mansion-code');
  input.value=value;input.events.input();
  puzzle.querySelector('form').events.submit({preventDefault(){}});
  await new Promise(resolve=>setImmediate(resolve));
}

function noStorm(ui){
  assert.doesNotMatch(ui.host.textContent,/escuchar la tormenta/i);
  assert.ok(!ui.host.nodes().some(node=>node.tag==='audio'&&node.src?.includes('storm')));
}

test('al empezar o retomar, el plano señala la puerta pendiente de la casa asignada y permite revisar las salas abiertas',async()=>{
  for(const [role,world,name] of [['A','A','Casa habitada'],['B','B','Casa abandonada'],['solo','A','Casa habitada']]){
    const {as,record}=playableMap(3),episode=as(role);
    const ui=await view(3,role,episode,{resumed:true,blockEntry:true});
    assert.equal(location(ui),'map');
    assert.equal(ui.host.querySelector('.mansion-puzzle'),undefined);
    const atlas=ui.host.querySelector('.mansion-map-home');
    assert.ok(atlas.textContent.includes(name));
    assert.equal(ui.host.querySelector('.mansion-game').dataset.world,world);
    assert.equal(ui.host.querySelectorAll('.mansion-world-choice').length,role==='solo'?2:0);
    assert.equal(ui.host.querySelectorAll('.mansion-room').length,8);
    assert.equal(mapDoor(ui,'estudio').disabled,true);
    assert.equal(mapDoor(ui,'patio').dataset.roomState,'next');
    assert.equal(mapDoor(ui,'vestibulo').dataset.roomState,'open');
    await mapDoor(ui,'estudio').events.click();
    assert.equal(location(ui),'map');assert.deepEqual(ui.calls,[]);
    noStorm(ui);
    await ui.enter('vestibulo');
    assert.equal(location(ui),'room');assert.equal(ui.host.querySelector('.mansion-puzzle'),undefined);
    assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-room-title'));
    await ui.click('Volver al plano');
    assert.equal(location(ui),'map');assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-map-heading'));
    if(role==='solo'){
      await ui.click('Casa abandonada');
      assert.ok(ui.host.querySelector('.mansion-map-home').textContent.includes('Casa abandonada'));
    }
    await ui.enter('patio');
    assert.equal(location(ui),'room');assert.ok(ui.host.querySelector('.mansion-puzzle'));
    assert.equal(ui.host.querySelector('.mansion-photo').src,role==='A'?'/mansion-room-3.webp':'/mansion-ruin-3.webp');
    assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-room-title'));
    assert.equal(record.mansion.current,3);
    ui.handle.destroy();
    const resumed=await view(3,role,episode,{resumed:true});
    assert.equal(location(resumed),'map');
    assert.equal(mapDoor(resumed,'patio').dataset.roomState,'next');
  }
});

test('un avance compartido respeta el foco de un diálogo abierto y mantiene la nueva ruta al cerrarlo',async()=>{
  const {as}=playableMap(2),first=as('A'),second=as('B');
  const ui=await view(2,'A',first,{blockEntry:true});
  await ui.enter('salon');
  const trigger=ui.host.querySelector('.ae-finding-trigger');
  await ui.click('Hallazgo');
  const modal=ui.document.body.querySelector('.ae-finding-dialog'),close=modal.querySelector('.ae-finding-back');
  close.focus();
  second.act({op:'solve',stage:2,world:'B',answers:{token:'test-2'}});
  ui.handle.update(first.state());
  assert.equal(ui.document.activeElement,close);assert.equal(modal.open,true);
  assert.equal(location(ui),'map');assert.equal(mapDoor(ui,'patio').dataset.roomState,'next');
  close.events.click();
  assert.equal(ui.document.activeElement,trigger);
  assert.equal(location(ui),'map');
});

test('una respuesta errónea y una aportación parcial mantienen la sala; el avance real devuelve a ambas personas al plano',async()=>{
  const {record,as}=playableMap(),first=as('A'),second=as('B');
  const one=await view(1,'A',first),two=await view(1,'B',second);
  for(const ui of [one,two]){
    assert.equal(location(ui),'map');
    assert.equal(mapDoor(ui,'salon').disabled,true);
    await ui.enter('vestibulo');noStorm(ui);
    assert.ok(ui.host.nodes().some(node=>node.tag==='audio'&&node.src==='/test-carta.wav'));
  }
  await submitCode(one,'incorrecto');
  assert.equal(record.mansion.current,1);assert.equal(record.mansion.revision,0);
  assert.equal(location(one),'room');assert.ok(one.host.querySelector('.mansion-puzzle'));
  await submitCode(one,'roble');
  assert.equal(record.mansion.current,1);assert.equal(record.mansion.revision,1);
  assert.equal(location(one),'room');assert.ok(one.host.querySelector('.mansion-puzzle'));
  assert.match(one.host.textContent,/falta|espera|mientras/i);
  two.handle.update(second.state());
  assert.equal(location(two),'room');assert.ok(two.host.querySelector('.mansion-puzzle'));
  await one.click('Pistas');
  assert.equal(one.host.querySelector('.mansion-game').dataset.tab,'hints');
  await submitCode(two,'pino');
  assert.equal(record.mansion.current,2);
  assert.equal(location(two),'map');assert.equal(two.document.activeElement,two.host.querySelector('.mansion-map-heading'));
  one.handle.update(first.state());
  for(const ui of [one,two]){
    assert.equal(location(ui),'map');
    assert.equal(ui.host.querySelector('.mansion-game').dataset.tab,'scene');
    assert.equal(mapDoor(ui,'salon').dataset.roomState,'next');
    assert.equal(mapDoor(ui,'vestibulo').dataset.roomState,'open');
    assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-map-heading'));
  }
  await two.enter('salon');
  const puzzle=two.host.querySelector('.mansion-puzzle');
  two.handle.update(second.state());
  assert.equal(two.host.querySelector('.mansion-puzzle'),puzzle);
});

test('las pruebas consecutivas del laboratorio vuelven a señalar la misma puerta y el segundo panel revela el desenlace',async()=>{
  const {record,as}=playableMap(14),episode=as('solo'),ui=await view(14,'solo',episode,{resumed:true});
  assert.equal(mapDoor(ui,'laboratorio').dataset.roomState,'next');
  await ui.enter('laboratorio');
  await submitCode(ui,'test-14');
  assert.equal(record.mansion.current,15);assert.equal(location(ui),'map');
  assert.equal(mapDoor(ui,'laboratorio').dataset.roomState,'next');
  assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-map-heading'));
  await ui.enter('laboratorio');
  await ui.click('Side A');await submitCode(ui,'test-A');
  assert.equal(record.mansion.completed,false);assert.equal(location(ui),'room');
  await ui.click('Casa abandonada');
  await ui.click('Side B');await submitCode(ui,'test-B');
  assert.equal(record.mansion.completed,true);assert.equal(location(ui),'ending');
  const ending=ui.host.querySelector('.mansion-ending');
  assert.equal(ui.document.activeElement,ending.querySelector('h3'));
  assert.ok(ending.textContent.includes('Test ending'));
  assert.ok(ending.nodes().some(node=>node.tag==='audio'&&node.src==='/test-final.wav'));
  assert.equal(ui.host.querySelector('.mansion-map-home'),undefined);
  noStorm(ui);
  const reopened=await view(15,'solo',episode,{resumed:true});
  assert.equal(location(reopened),'ending');
  assert.equal(reopened.host.querySelector('.mansion-puzzle'),undefined);
});

test('abrir el inventario, guardar observaciones y completar una misión opcional conserva el lugar y la prueba pendiente',async()=>{
  const {record,as}=playableMap(3),ui=await view(3,'A',as('A'),{blockEntry:true});
  const tab=()=>ui.host.querySelector('.mansion-game').dataset.tab;
  ui.handle.openSection('inventario',true);
  assert.equal(tab(),'bag');assert.equal(ui.document.activeElement.textContent,'Inventario');
  ui.handle.openSection('escenario');
  assert.equal(location(ui),'map');assert.equal(ui.calls.length,0);
  await ui.enter('patio');
  const take=ui.host.querySelectorAll('.mansion-action').find(node=>node.textContent.includes('Take left strip'));
  await take.events.click();
  assert.deepEqual(record.mansion.items,['left']);
  assert.equal(location(ui),'room');assert.ok(ui.host.querySelector('.mansion-puzzle'));
  await ui.click('Volver al escenario');
  const clue=ui.host.querySelectorAll('.mansion-find').find(node=>node.textContent.includes('Observation 3 A'));
  await clue.events.click();
  assert.ok(ui.host.querySelector('.mansion-inspection'));assert.equal(location(ui),'room');
  await ui.click('Evidencias');assert.match(ui.host.textContent,/Sample observation 3 from room A/);
  await ui.click('Inventario');assert.match(ui.host.textContent,/Left strip/);
  await ui.host.querySelector('.inventory-mission-button-nox').events.click();
  await submitCode(ui,'test-nox');
  assert.deepEqual(record.mansion.missions,['nox']);
  assert.equal(record.mansion.current,3);assert.equal(tab(),'bag');
  await ui.click('Escenario');assert.equal(location(ui),'room');
  await ui.click('Volver al plano');
  assert.equal(mapDoor(ui,'patio').dataset.roomState,'next');
  assert.equal(mapDoor(ui,'estudio').disabled,true);
  await ui.click('Pistas');await ui.click('Volver a la prueba');
  assert.ok(ui.host.querySelector('.mansion-puzzle'));assert.equal(location(ui),'room');
  assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-puzzle-title'));
  noStorm(ui);
});

test('las quince etapas conservan los nombres de las dos casas y las instrucciones privadas del papel autenticado',async()=>{
  for(const role of ['A','B']){
    const other=role==='A'?'B':'A';
    const names=role==='A'?{B:'Luz',A:'Júlia'}:{A:'Luz',B:'Júlia'};
    const {host,handle}=await view(1,role,{state:()=>stageWithGuide(1,role)},{blockEntry:true,names});
    for(let number=1;number<=15;number++){
      const state=stageWithGuide(number,role);
      if(number>1)handle.update(state);
      const dock=host.querySelector('.mj-objective-dock');
      const guides=dock.querySelectorAll('.mansion-stage-guide');
      assert.equal(guides.length,1,'Un único objetivo visible en la etapa '+number);
      assert.equal(dock.hidden,false);
      const guide=guides[0],own=houseCard(guide,role),partner=houseCard(guide,other);
      assert.ok(dock.textContent.includes(state.stage.guide.goal));
      assert.ok(own.textContent.includes(names[role]));
      assert.ok(partner.textContent.includes(names[other]));
      assert.match(own.querySelector('h3').textContent,/\(tú\)/);
      assert.doesNotMatch(partner.querySelector('h3').textContent,/\(tú\)/);
      assert.match(houseCard(guide,'A').textContent,/casa habitada/i);
      assert.match(houseCard(guide,'B').textContent,/casa abandonada/i);
      assert.ok(own.textContent.includes(state.stage.guide.houses[role].observe));
      assert.ok(own.textContent.includes(state.stage.guide.houses[role].act));
      assert.ok(partner.textContent.includes(state.stage.guide.roles[other]));
      assert.ok(guide.textContent.includes(state.stage.guide.together));
      if(number===2){
        assert.match(houseCard(guide,'A').textContent,/Elías|figura de papel/i);
        assert.match(houseCard(guide,'B').textContent,/fotografía/i);
        assert.match(own.textContent,/pregunta|comunica|describe/i);
      }
      const privateTask=stageWithGuide(number,other).stage.guide.houses[other];
      assert.ok(!guide.textContent.includes(privateTask.observe));
      assert.ok(!guide.textContent.includes(privateTask.act));
      if(number>1)assert.ok(!guide.textContent.includes(stageWithGuide(number-1,role).stage.guide.goal));
    }
  }
});

test('sin nombres guardados, las dos tareas se distinguen por casa',async()=>{
  const role='B',state=stageWithGuide(2,role);
  const {host}=await view(2,role,{state:()=>state},{blockEntry:true,names:{A:' ',B:''}});
  const guide=host.querySelector('.mansion-stage-guide');
  assert.match(houseCard(guide,'A').textContent,/casa habitada/i);
  assert.match(houseCard(guide,'B').textContent,/casa abandonada/i);
  assert.ok(houseCard(guide,'A').textContent.includes(state.stage.guide.roles.A));
  assert.ok(houseCard(guide,'B').textContent.includes(state.stage.guide.houses.B.act));
  assert.doesNotMatch(guide.textContent,/undefined|null|\(A\)|\(B\)/);
});

test('en solitario la misma persona compara las dos casas y recupera la casa abandonada al retomar la etapa',async()=>{
  const store=new Map();
  const storage={getItem:key=>store.get(key)??null,setItem:(key,value)=>store.set(key,value)};
  const state=stageWithGuide(2,'solo'),episode={state:()=>state};
  const options={blockEntry:true,playerName:'Mar',playerId:'jugadora-de-prueba',storage};
  const initial=await view(2,'solo',episode,options);
  function check(ui,world){
    const guide=ui.host.querySelector('.mansion-stage-guide');
    assert.equal(guide.dataset.mode,'solo');
    assert.match(guide.textContent,/solitario/i);
    assert.match(guide.textContent,/(dos|ambas) (partes|tareas|casas)/i);
    assert.match(guide.textContent,/cambi[ae]|alterna/i);
    assert.match(guide.textContent,/re[uú]n|compara|combina|cruza/i);
    assert.match(guide.textContent,/Mar/);
    for(const house of ['A','B']){
      const card=houseCard(guide,house);
      assert.ok(card.textContent.includes(state.stage.guide.houses[house].observe));
      assert.ok(card.textContent.includes(state.stage.guide.houses[house].act));
      assert.doesNotMatch(card.querySelector('.mansion-guide-action').textContent,/pregunta qué|comunica|cuéntale|pide a/i);
      assert.equal(card.dataset.current,String(world===house));
    }
    assert.equal(ui.host.querySelector('.mansion-game').dataset.world,world);
    assert.match(houseCard(guide,'A').textContent,/casa habitada/i);
    assert.match(houseCard(guide,'B').textContent,/casa abandonada/i);
  }
  check(initial,'A');
  await initial.click('Casa abandonada');
  check(initial,'B');
  initial.handle.destroy();
  const resumed=await view(2,'solo',episode,options);
  check(resumed,'B');
});
