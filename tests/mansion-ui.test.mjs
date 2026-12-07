import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

import {createMansionRules} from '../mansion-episode.mjs';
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
      balance:hint?5:6,album:[{id:'carta',title:'Nota de ensayo',text:'«Única transcripción de ensayo. Busca la pieza. A.»'}],
      recordings:{carta:{title:'Oír la nota',audio:'/mansion-ada-letter.wav',text:'«Única transcripción de ensayo. Busca la pieza. A.»'},...(number>=12?{radio:recording}:{})},ending:null};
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
    constructor(tag){this.tag=tag;this.disabled=false;this.children=[];this.dataset={};this.events={};this.attrs={};this.style={setProperty(){},removeProperty(){}};this.classList={add(){},toggle(){}};}
    set textContent(value){this.text=value;this.children=[];}
    get textContent(){return (this.text||'')+this.children.map(child=>child.textContent).join('');}
    append(...items){for(const item of items)this.insertBefore(item,null);}
    insertBefore(item,before){item.remove();this.children.splice(before?this.children.indexOf(before):this.children.length,0,item);item.parent=this;}
    replaceChildren(...items){for(const item of [...this.children])item.remove();this.text='';this.append(...items);}
    setAttribute(name,x){this.attrs[name]=String(x);}
    getAttribute(name){return this.attrs[name]??null;}
    removeAttribute(name){delete this.attrs[name];}
    addEventListener(name,fn){this.events[name]=fn;}
    focus(){document.activeElement=this;}
    showModal(){this.open=true;}
    close(){this.open=false;this.events.close?.();}
    get isConnected(){return this===document.body||Boolean(this.parent?.isConnected);}
    remove(){if(this.parent){this.parent.children=this.parent.children.filter(item=>item!==this);this.parent=null;}}
    get childElementCount(){return this.children.length;}
    get nextElementSibling(){return this.parent?.children[this.parent.children.indexOf(this)+1]??null;}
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
  for(const file of ['aventura-escena.js','mansion-pozo.js','mansion-puzzles.js','mansion-game.js'])
    runInNewContext(await readFile(new URL('../web/'+file,import.meta.url),'utf8'),{window,document,sessionStorage:options.storage,setTimeout,clearTimeout});
  const calls=[],sections=[],host=new Node('div');
  document.body.append(host);
  if(typeof options==='function')options=options({window,document,host});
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
    const start=host.querySelector('.mansion-enter-current');
    if(start){
      await start.events.click();
      if(start.dataset.room===id)return;
    }
    const locator=host.querySelector('.mansion-room-locator');locator.open=true;
    const door=locator.querySelectorAll('.mansion-door').find(button=>button.dataset.room===id);
    assert.ok(door,'Puerta de '+id);await door.events.click();
  }
  async function enterScene(id){
    await enter(id);
    await click('Volver al escenario');
  }
  return {host,calls,sections,handle,click,find,document,enter,enterScene,open:()=>host.querySelector('.mansion-device-pin').events.click()};
}

test('El plano abre con ocho salas y al entrar se puede cambiar de casa y de pestaña con el teclado',async()=>{
  const {host,click,document,find,enter}=await view();
  assert.equal(host.querySelector('.mansion-route-sheet'),undefined);
  await enter();
  assert.equal(host.querySelectorAll('.mansion-locator-pin').length,8);
  assert.equal(host.querySelectorAll('.mansion-locator-pin').filter(x=>x.dataset.roomState!=='locked').length,1);
  assert.equal(host.querySelector('.mansion-photo').src,'/mansion-vestibulo-cojin.webp');
  assert.equal(host.nodes().some(x=>x.src==='/mansion-finale.webp'),false);
  await click('Casa abandonada');
  assert.equal(host.querySelector('.mansion-photo').src,'/mansion-vestibulo-B.webp');
  find('button','Escenario').events.keydown({key:'ArrowRight',preventDefault(){}});
  assert.equal(document.activeElement.textContent,'Inventario');
  assert.equal(host.nodes().filter(x=>x.className==='mansion-card').length,4);
  find('button','Inventario').events.keydown({key:'End',preventDefault(){}});
  assert.equal(document.activeElement.textContent,'Pistas');
});

test('la estancia actual se abre desde el objetivo con el plano visible y conserva el progreso',async()=>{
  const {host,calls,click}=await view(1);
  assert.equal(host.querySelector('.mansion-route-sheet'),undefined);
  assert.equal(host.querySelector('.mansion-next-copy').querySelectorAll('button').length,1);
  assert.equal(calls.length,0);
  await click('Explorar la estancia');
  assert.equal(calls.length,1);
  assert.equal(calls[0].op,'inspect');
  assert.equal(calls[0].roomId,'vestibulo');
  await click('Volver al plano');
  assert.ok(host.querySelector('.mansion-enter-current'));
});

test('el progreso cuenta pruebas completas y se conserva al consultar los objetos y las evidencias',async()=>{
  const mesa=await readFile(new URL('../web/mesa-de-juego.js',import.meta.url),'utf8');
  for(const withDesk of [false,true]){
    const ui=await view(1,'solo',undefined,({window,document})=>{
      if(withDesk)runInNewContext(mesa,{window,document});
      return {blockEntry:true,resumed:true};
    });
    const checkProgress=(done,percent)=>{
      const bars=ui.host.querySelectorAll('progress');
      assert.equal(bars.length,1);
      assert.equal(bars[0].max,15);
      assert.equal(bars[0].value,done);
      assert.equal(bars[0].getAttribute('aria-valuetext'),done+' de 15 pruebas resueltas');
      assert.equal(ui.host.querySelector('.mansion-journey-percent').textContent,percent+' %');
    };
    checkProgress(0,0);
    const next=simulatedEpisode(2,'solo').state();
    ui.handle.update(next);
    await ui.click('Inventario');
    assert.ok(ui.host.querySelector('.inventory-empty-actions'));
    if(withDesk)assert.ok(ui.host.querySelector('.mj-objective-dock').contains(ui.host.querySelector('progress')));
    checkProgress(1,7);
    await ui.click('Ver evidencias');
    assert.equal(ui.document.activeElement.id,'mansion-tab-evidence');
    assert.ok(ui.host.querySelector('.mansion-notebook-pages'));
    checkProgress(1,7);
    ui.handle.update({...next,current:15,stage:null,ending:{title:'Fin',text:'Fin de la investigación.'}});
    checkProgress(15,100);
    ui.handle.destroy();
  }
});

test('el selector enseña la foto de cada casa en solitario y solo la del puesto asignado en pareja',async()=>{
  const menu=ui=>ui.host.querySelector('.mansion-worlds');
  const pictures=ui=>menu(ui).querySelectorAll('.mansion-world-photo').map(image=>image.src);
  const choices=ui=>menu(ui).querySelectorAll('.mansion-world-choice');
  const solo=await view(1,'solo',undefined,{blockEntry:true});
  assert.deepEqual(pictures(solo),['/mansion-room-1.webp','/mansion-ruin-1.webp']);
  for(const i of [1,0]){
    const controls=choices(solo),control=controls[i];
    assert.equal(control.tag,'button');
    assert.equal(control.type,'button');
    assert.equal(control.attrs['aria-pressed'],'false');
    control.focus();
    await control.events.click();
    assert.equal(solo.document.activeElement,choices(solo)[i]);
    assert.equal(choices(solo)[i].attrs['aria-pressed'],'true');
    assert.equal(choices(solo)[1-i].attrs['aria-pressed'],'false');
  }
  await solo.enterScene();
  assert.deepEqual(pictures(solo),['/mansion-vestibulo-cojin.webp','/mansion-vestibulo-B.webp']);
  await choices(solo)[1].events.click();
  assert.equal(solo.host.querySelector('.mansion-photo').src,'/mansion-vestibulo-B.webp');
  assert.ok(solo.calls.every(input=>input.op==='inspect'));
  solo.handle.destroy();
  for(const role of ['A','B']){
    const paired=await view(1,role,undefined,{blockEntry:true,names:{A:'Ana',B:'Bea'}});
    assert.deepEqual(pictures(paired),[role==='A'?'/mansion-room-1.webp':'/mansion-ruin-1.webp']);
    assert.equal(menu(paired).querySelectorAll('button').length,0);
    assert.match(menu(paired).querySelector('.mansion-world-name').textContent,role==='A'?/Casa habitada/:/Casa abandonada/);
    await paired.enterScene();
    assert.deepEqual(pictures(paired),[role==='A'?'/mansion-vestibulo-cojin.webp':'/mansion-vestibulo-B.webp']);
    assert.equal(menu(paired).querySelectorAll('button').length,0);
    paired.handle.destroy();
  }
});

test('Ada escribe al jugador que lee en cada casa, también al retomar una partida',async()=>{
  const solo=await view(1,'solo',undefined,{playerName:'  Mar  Sol ',playerId:'ensayo',blockEntry:true,
    storage:{getItem:()=>JSON.stringify({stage:1,world:'B'}),setItem(){}}});
  const recipient=ui=>ui.host.querySelector('.mansion-note-recipient').textContent;
  const ink=ui=>ui.host.querySelector('.mansion-note-ink').textContent;
  assert.equal(solo.host.querySelector('.mansion-map-home').dataset.world,'B');
  const faded=ink(solo);
  assert.equal(recipient(solo),'Para Mar');
  await solo.click('Casa habitada');
  assert.equal(recipient(solo),'Para Mar');
  assert.notEqual(ink(solo),faded);
  assert.equal(solo.host.querySelectorAll('.mansion-worlds').length,1);
  assert.equal(solo.document.activeElement.attrs['aria-pressed'],'true');
  assert.deepEqual(solo.calls,[]);
  for(const [role,playerName,wanted] of [['A','Luz','Luz'],['B','','Joana']]){
    const duo=await view(1,role,undefined,{playerName,names:{A:'Luz',B:'Joana'}});
    assert.equal(recipient(duo),'Para '+wanted);
    assert.equal(duo.host.querySelector('.mansion-trial-meta').querySelectorAll('button').length,0);
    await duo.enterScene();
    assert.ok(duo.host.querySelector('.mansion-location-world').textContent.endsWith(' · '+wanted));
  }
  const visitor=await view(1,'solo',undefined,{playerName:'test@example.com',names:{A:'Ajeno'}});
  assert.equal(recipient(visitor),'Para ti');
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

test('entrar sin sección abre el plano y el enlace a resolver recupera solo el puesto que corresponde a la sala activa',async()=>{
  for(const [n,encounter] of [[1,undefined],[2,'elias']]){
    const original=simulatedEpisode(n,'B');
    const episode={state:()=>{
      const state=original.state();
      if(encounter)state.stage.sceneEncounter=encounter;
      return state;
    },act:()=>({correct:true,mansion:episode.state()})};
    const {host,handle,calls,sections,document}=await view(n,'B',episode,{resumed:true});
    assert.ok(host.querySelector('.mansion-map-home'));
    assert.deepEqual(calls,[]);
    await handle.openSection('resolver',true);
    assert.equal(host.querySelector('.mansion-map-home'),undefined);
    assert.deepEqual(calls.map(({op,roomId})=>[op,roomId]),[['inspect',episode.state().stage.room]]);
    if(encounter){
      assert.equal(host.querySelector('.mansion-puzzle'),undefined);
      assert.equal(document.activeElement,host.querySelector('.mansion-meeting-title'));
    }else{
      assert.ok(host.querySelector('.mansion-puzzle'));
      assert.equal(document.activeElement,host.querySelector('.mansion-puzzle-title'));
    }
    assert.deepEqual(sections,[]);
    handle.destroy();
  }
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
    assert.equal(atlas.querySelectorAll('.mansion-enter-current').length,1);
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
  assert.equal(host.nodes().filter(node=>node.tag==='button'&&node.textContent==='Examinar el llavero').length,1);
  await click('Examinar el llavero');assert.ok(host.querySelector('.mansion-puzzle'));
  await click('Volver al escenario');assert.equal(host.querySelector('.mansion-puzzle'),undefined);
  assert.equal(document.activeElement.textContent,'Examinar el llavero');
});

test('El llavero muestra cuatro huecos y deja manipular solo los dos de la casa elegida',async()=>{
  const options=['búho','cuervo','ciervo','lobo'].map(value=>({value,label:value}));
  for(const role of ['solo','A','B']){
    const episode=simulatedEpisode(1,role);
    const state=episode.state();
    state.stage.controls=[1,2,3,4].map(n=>({id:'escudo'+n,role:n<3?'B':'A',options}));
    state.notebook=[{role:'A',world:'A',title:'La funda bordada de Ada',image:'/mansion-bordado-ada.webp',text:'Detalle leído de la funda.'}];
    const world=role==='B'?'B':'A';
    state.stage.contributions={[world]:{memory:'El recuerdo de esta casa.'}};
    const {host,enter,calls}=await view(1,role,{state:()=>state,act:()=>({correct:true,mansion:state})},{playerName:'Aina'});
    await enter();
    const rack=host.querySelector('.guardian-arch');
    assert.match(rack.attrs['aria-label'],/llave del salón/);
    assert.equal(host.querySelector('.mansion-puzzle-title').textContent,'El llavero del vestíbulo');
    const sockets=rack.querySelectorAll('.guardian-slot');
    assert.equal(sockets.length,4);
    assert.deepEqual(sockets.filter(node=>node.dataset.movable==='true').map(node=>node.dataset.field),
      role==='B'?['escudo1','escudo2']:['escudo3','escudo4']);
    assert.match(host.querySelector('.guardian-instructions').textContent,role==='solo'?/Evidencias/:/tu pareja/);
    assert.match(host.querySelector('.guardian-instructions').textContent,/Aina, coloca/);
    assert.equal(host.querySelector('.guardian-register'),undefined);
    assert.equal(host.querySelector('.guardian-memory').textContent,'El recuerdo de esta casa.');
    assert.equal(host.querySelector('.guardian-notes'),undefined);
    const own=sockets.filter(node=>node.dataset.movable==='true');
    const swap=host.querySelector('.guardian-swap');
    assert.equal(swap.hidden,true);
    const pick=value=>host.querySelectorAll('.guardian-medal').find(node=>node.dataset.value===value).events.click();
    const sent=calls.length;
    own[0].events.click();pick('ciervo');own[1].events.click();pick('lobo');
    assert.equal(swap.hidden,false);
    swap.events.click();
    assert.match(own[0].attrs['aria-label'],/lobo/);
    assert.match(own[1].attrs['aria-label'],/ciervo/);
    swap.events.click();
    assert.match(own[0].attrs['aria-label'],/ciervo/);
    assert.equal(calls.length,sent);
  }
});

test('el pestillo confirmado muestra los medallones y permite actuar sin volver a responder',async()=>{
  for(const role of ['solo','A','B']){
    const world=role==='B'?'B':'A',other=world==='A'?'B':'A';
    const state=simulatedEpisode(1,role).state(),values=['cuervo','lobo','búho','ciervo'];
    state.stage.title='El llavero del vestíbulo';
    state.stage.controls=values.map((_,i)=>({id:'escudo'+(i+1),role:i<2?'B':'A',options:values.map(value=>({value,label:value}))}));
    state.stage.contributions={[world]:{done:true,medals:Object.fromEntries(state.stage.controls.filter(c=>c.role===world).map(c=>{
      const value=values[Number(c.id.slice(-1))-1];return [c.id,{value,label:value}];
    }))},[other]:{done:false}};
    const ui=await view(1,role,{state:()=>state,act:()=>({correct:true,mansion:state})});
    await ui.handle.openSection('resolver');
    assert.equal(ui.host.querySelector('.guardian-arch'),undefined);
    assert.equal(ui.host.querySelector('.guardian-earned').querySelectorAll('img').length,2);
    assert.match(ui.host.querySelector('.mansion-puzzle-title').textContent,/Has abierto el pestillo/);
    await ui.host.querySelector('.guardian-continue').events.click();
    if(role==='solo'){
      assert.ok(ui.host.querySelector('.guardian-arch'));
      assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-puzzle-title'));
      assert.equal(ui.host.querySelectorAll('.guardian-slot').filter(s=>s.dataset.movable==='true').length,2);
    }else assert.equal(ui.document.activeElement.textContent,'Evidencias');
    assert.equal(ui.calls.filter(call=>call.op==='solve').length,0);
  }
});

test('la entrada al salón conduce a la conversación o a la foto según la casa',async()=>{
  for(const role of ['A','B']){
    const state=simulatedEpisode(2,role).state();
    state.stage.sceneEncounter='elias';
    const ui=await view(2,role,{state:()=>state,act:()=>({correct:true,mansion:state})});
    await ui.click('Entrar en el salón');
    const card=ui.host.querySelector('.mansion-meeting-story');
    assert.equal(card.querySelector('.mansion-meeting-title').textContent,role==='A'?'Una página vacía':'La fotografía de la mesa');
    const action=card.querySelector('.mansion-device-preview');
    assert.equal(action.attrs['aria-label'],role==='A'?'Hablar con Elías':'Examinar la fotografía');
    assert.ok(ui.host.querySelector('.mansion-scene-tools'));
    await action.events.click();
    assert.ok(ui.host.querySelector('.mansion-puzzle'));
    await ui.click('Volver al escenario');
    assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-device-preview'));
  }
});

test('la carta y su grabación están en el vestíbulo y en Evidencias solo desde la casa habitada',async()=>{
  for(const role of ['A','B','solo']){
    const ui=await view(1,role);
    await ui.enterScene('vestibulo');
    for(const tab of ['Escenario','Evidencias']){
      if(tab==='Evidencias')await ui.click(tab);
      const trigger=ui.host.querySelector('.mansion-letter-trigger');
      if(role==='B'){
        assert.equal(trigger,undefined);assert.equal(ui.host.querySelector('.guardian-photo-link'),undefined);
        assert.equal(ui.host.textContent.includes('Única transcripción de ensayo.'),false);
        continue;
      }
      assert.ok(trigger,role+' · '+tab);
      assert.equal(trigger.attrs['aria-haspopup'],'dialog');
      assert.equal(trigger.querySelector('img').src,'/mansion-cuaderno-carta.webp');
      assert.equal(ui.host.textContent.includes('Única transcripción de ensayo.'),false);
      await ui.click('Abrir la carta de Ada');
      const sheet=ui.host.querySelector('.mansion-letter-viewer');
      assert.equal(sheet.open,true);
      assert.equal(sheet.attrs['aria-labelledby'],ui.document.activeElement.id);
      assert.equal(sheet.textContent.split('Única transcripción de ensayo.').length-1,1);
      assert.equal(sheet.querySelector('.mansion-letter-signature').textContent,'A.');
      assert.equal((sheet.textContent.match(/A\./g)||[]).length,1);
      const figure=sheet.querySelector('.mansion-letter-photo'),portrait=figure.querySelector('img');
      const flip=figure.querySelector('.mansion-letter-flip'),words='Antes de que se separara la casa';
      assert.equal(portrait.src,'/mansion-photo.webp');
      assert.equal(figure.textContent.includes(words),false);
      assert.equal(flip.tag,'button');assert.equal(flip.attrs['aria-describedby'],portrait.id);
      const audio=sheet.querySelectorAll('audio');assert.equal(audio.length,1);
      assert.equal(audio[0].src,'/mansion-ada-letter.wav');assert.equal(audio[0].controls,true);assert.equal(audio[0].preload,'metadata');
      let paused=false;audio[0].pause=()=>{paused=true;};
      audio[0].currentTime=13;flip.focus();flip.events.click();
      const ink=figure.querySelector('.mansion-letter-inscription');
      assert.equal(ink.textContent,words);assert.equal(flip.attrs['aria-describedby'],ink.id);
      assert.equal(figure.querySelector('img'),undefined);
      assert.equal(figure.querySelector('.mansion-letter-flip-label').textContent,'Volver al anverso');
      assert.equal(ui.document.activeElement,flip);
      flip.events.click();
      assert.equal(figure.querySelector('img'),portrait);assert.equal(figure.textContent.includes(words),false);
      assert.equal(flip.attrs['aria-describedby'],portrait.id);
      assert.equal(sheet.querySelector('audio'),audio[0]);assert.equal(audio[0].currentTime,13);assert.equal(paused,false);
      await ui.click('Cerrar la carta');
      assert.equal(paused,true);assert.equal(ui.document.activeElement,trigger);
      assert.equal(ui.host.querySelector('.mansion-letter-viewer'),undefined);
    }
    if(role==='solo'){
      await ui.click('Casa abandonada');
      assert.equal(ui.host.querySelector('.mansion-letter-trigger'),undefined);
      await ui.click('Escenario');
      assert.equal(ui.host.querySelector('.mansion-letter-trigger'),undefined);
      await ui.click('Casa habitada');
      assert.ok(ui.host.querySelector('.mansion-letter-trigger'));
    }
    ui.handle.destroy();
  }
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
  await first.click('Casa abandonada');
  assert.match(first.host.querySelector('.mansion-notebook-house').textContent,/Casa habitada.*Disco de muestra/);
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

function playableMap(initialStage=1,prepare){
  const edition=structuredClone(mansionFixture);
  const keys=['vestibulo','salon','patio','estudio','galeria','invernadero','tunel','laboratorio'];
  const roomIds=new Map(edition.rooms.map(([id],index)=>[id,keys[index]]));
  for(const room of edition.rooms)room[0]=roomIds.get(room[0]);
  for(const entry of [...edition.levels,...edition.sideQuests])entry.room=roomIds.get(entry.room);
  prepare?.(edition);
  const engine=createMansionRules(edition),record={};
  engine.startMansion(record).current=initialStage;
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

test('el pozo pasa de medir a comparar el sello y la placa elegida abre la puerta una sola vez',async()=>{
  const game=playableMap(3,edition=>{
    const level=edition.levels[2];
    level.well={target:2};level.requires=['pescar'];
    const options=['norte','este','oeste'].map(value=>({value,label:value}));
    level.controls=[{id:'puerta',type:'select',options}];level.solution={puerta:'este'};
    level.actions=[{id:'cordon',give:'left'},{id:'iman',give:'right'},
      {id:'atar',needs:['left','right'],give:'pair'},{id:'pescar',needs:['pair'],give:'llave'}];
    edition.objects.llave=['Llave','both'];
  });
  const a=game.as('A'),b=game.as('B');
  const action=(house,id,extra={})=>game.as(house).act({op:'act',stage:3,world:house,action:id,...extra});
  const attempt=(house,value)=>game.as(house).act({op:'solve',stage:3,world:house,answers:{puerta:value}});
  assert.equal(attempt('A','placa-2').correct,false);
  assert.match(a.state().stage.guide.houses.A.act,/Recoge el cordón/);
  action('A','cordon');action('B','iman');action('A','atar');
  assert.match(a.state().stage.guide.houses.A.act,/alturas/);
  for(const [depth,feedback] of [[1,/por encima/],[3,/más allá/]]){
    action('A','profundidad',{depth});
    assert.match(action('B','pescar',{depth}).message,feedback);
  }
  action('A','profundidad',{depth:2});
  const waiting=await view(3,'A',a);
  action('B','pescar',{depth:2});
  waiting.handle.update(a.state());
  assert.ok(waiting.host.querySelector('.mansion-map-route').textContent.includes(a.state().stage.guide.goal));
  waiting.handle.destroy();
  assert.match(a.state().stage.guide.houses.A.act,/símbolo.*muescas.*Probar la cerradura/);
  assert.doesNotMatch(JSON.stringify(a.state().stage.guide),/alturas|descenso|repisa|rombo/);
  assert.match(b.state().stage.guide.houses.B.act,/Dile a tu pareja/);
  assert.equal(b.state().stage.guide.houses.A,undefined);
  assert.equal(b.state().stage.wellPuzzle.locks,undefined);
  assert.throws(()=>attempt('B','placa-2'),{status:403});
  assert.equal(attempt('A','placa-1').correct,false);
  assert.equal(attempt('A','placa-3').correct,false);
  const ui=await view(3,'A',a,{resumed:true});await ui.enter();
  const form=ui.host.querySelector('.well-lock-form'),confirm=form.querySelector('.well-lock-submit');
  assert.equal(confirm.disabled,true);
  const options=form.querySelectorAll('.well-lock-option');
  assert.equal(options.length,3);
  assert.equal(ui.host.querySelector('.well-print-register'),undefined);
  assert.ok(options.every(option=>option.querySelector('img')?.src.startsWith('data:image/svg+xml')));
  options[0].events.click();options[1].events.click();
  assert.equal(confirm.disabled,false);
  assert.deepEqual(options.map(option=>option.getAttribute('aria-pressed')),['false','true','false']);
  assert.match(form.querySelector('.well-lock-selection').textContent,/placa cuadrada/);
  assert.equal(ui.calls.some(call=>call.op==='solve'),false);
  await form.events.submit({preventDefault(){}});
  assert.equal(a.state().current,4);
  assert.equal(attempt('A','este').changed,false);
  assert.equal(a.state().current,4);ui.handle.destroy();
});

test('girar la foto desde el llavero descubre la instrucción una sola vez y los dos puestos la releen en Evidencias',async()=>{
  const game=playableMap(1,edition=>{
    const first=edition.levels[0],options=['búho','ciervo','cuervo','lobo'].map(value=>({value,label:value}));
    first.title='Los cuatro guardianes';
    first.controls=options.map((_,i)=>({id:'escudo'+(i+1),type:'select',options}));
    first.contributions={A:{controlIds:['escudo3','escudo4']},B:{controlIds:['escudo1','escudo2']}};
    first.solution=Object.fromEntries(first.controls.map((field,i)=>[field.id,options[i].value]));
  });
  const inhabited=game.as('A'),back=inhabited.state().album[0].reverseClue;
  assert.ok(back?.id);
  const reader=await view(1,'A',inhabited);
  await reader.enter('vestibulo');
  if(!reader.host.querySelector('.mansion-puzzle'))await reader.click('Examinar el llavero');
  assert.ok(reader.host.querySelector('.guardian-form'));
  assert.equal(reader.host.textContent.includes(back.text),false);
  await reader.click('Abrir la carta de Ada');
  assert.equal(reader.host.textContent.includes(back.text),false);
  const sheet=reader.host.querySelector('.mansion-letter-viewer'),flip=sheet.querySelector('.mansion-letter-flip');
  await flip.events.click();
  assert.equal(sheet.querySelector('.mansion-letter-inscription').textContent,back.text);
  assert.match(sheet.querySelector('.mansion-letter-save').textContent,/guardado/);
  await flip.events.click();await flip.events.click();
  assert.equal(reader.calls.filter(input=>input.op==='observe'&&input.evidenceId===back.id).length,1);
  assert.equal(inhabited.state().notebook.filter(item=>item.id===back.id).length,1);
  await reader.click('Cerrar la carta');reader.handle.destroy();
  for(const role of ['B','A','solo']){
    const ui=await view(1,role,game.as(role));
    await ui.click('Evidencias');
    assert.equal(ui.host.querySelectorAll('.mansion-notebook-letter-back').length,1);
    assert.equal(ui.host.querySelector('.mansion-notebook-letter-back').textContent,back.text);
    assert.match(ui.host.textContent,/Compartido entre las dos casas/);
    assert.equal(ui.calls.filter(input=>input.op==='observe').length,0);
    ui.handle.destroy();
  }
});

test('los bordados se amplían, la fotografía conserva su descubrimiento y el folio se lee una sola vez por visita',async()=>{
  const game=playableMap(1,edition=>{
    const level=edition.levels[0],options=['cuervo','lobo','búho','ciervo'].map(value=>({value,label:value}));
    level.title='El llavero del vestíbulo';
    level.controls=options.map((_,i)=>({id:'escudo'+(i+1),type:'select',options}));
    level.solution=Object.fromEntries(level.controls.map((field,i)=>[field.id,options[i].value]));
    level.contributions={A:{controlIds:['escudo3','escudo4']},B:{controlIds:['escudo1','escudo2']}};
  });
  const ui=await view(1,'solo',game.as('solo'));
  await ui.enterScene('vestibulo');
  const inspect=()=>ui.host.querySelector('.mansion-examine').querySelector('button').events.click();
  await inspect();
  const frame=ui.host.querySelector('.guardian-fabric-frame');
  assert.equal(frame.dataset.view,'all');
  for(const [label,view,word] of [['La huella','paw',/cabo suelto/],['La pluma','feather',/nudo/]]){
    await ui.click(label);
    assert.equal(frame.dataset.view,view);
    assert.match(ui.host.querySelector('.guardian-detail-caption').textContent,word);
    assert.equal(ui.find('button',label).attrs['aria-pressed'],'true');
  }
  await ui.click('Cojín entero');
  assert.equal(frame.querySelector('img').src,'/mansion-cojin-ada.jpg');
  assert.equal(frame.dataset.view,'all');
  await ui.click('Ver la fotografía de Ada');
  const flip=ui.host.querySelector('.mansion-letter-flip');
  assert.equal(ui.document.activeElement,flip);
  assert.equal(game.as('solo').state().notebook.some(item=>item.kind==='letter-back'),false);
  await flip.events.click();
  assert.equal(game.as('solo').state().notebook.filter(item=>item.kind==='letter-back').length,1);
  await ui.click('Cerrar la carta');
  assert.equal(ui.document.activeElement,ui.host.querySelector('.guardian-photo-link'));
  await ui.click('Volver al escenario');await ui.click('Casa abandonada');await inspect();
  const log=game.as('B').state().notebook.find(item=>item.watchLog).watchLog;
  for(const tab of ['Escenario','Evidencias']){
    if(tab==='Evidencias')await ui.click(tab);
    const folio=ui.host.querySelector('.guardian-folio');
    assert.deepEqual(folio.querySelectorAll('time').map(node=>node.textContent),['23:10','06:15']);
    for(const entry of log.entries)assert.equal(folio.parent.textContent.split(entry.text).length,2);
    assert.equal(folio.querySelector('blockquote').textContent,log.note);
    assert.equal(folio.parent.querySelector('.mansion-note-print'),undefined);
    assert.equal(folio.parent.querySelector('.guardian-book-page').src,'/mansion-parte-guarda.svg?v=folio17');
    assert.equal(folio.parent.querySelector('audio').src,'/mansion-folio17-guarda.mp3');
  }
  await ui.click('Escenario');
  await ui.click('Ir al llavero de la casa habitada');
  assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-puzzle-title'));
  assert.ok(ui.host.querySelector('.guardian-form'));
  assert.equal(ui.host.querySelector('.mansion-game').dataset.world,'A');
  assert.equal(ui.calls.filter(call=>call.op==='solve').length,0);
  ui.handle.destroy();
});

test('el cuaderno con la transcripción antigua abre el folio al volver al vestíbulo y en Evidencias',async()=>{
  for(const text of ['Folio 17 23:10. Bajo el alero. Anotación nocturna. 06:15. Junto al portón. Anotación del alba. Al margen, Ada escribió: Me acuerdo. —Ada','Anotación conservada en la partida.']){
    const original=simulatedEpisode(2,'B');
    const note={id:'prueba-1-2',role:'B',world:'B',roomId:'vestibulo',title:'El cuaderno del guarda',image:'/mansion-pista-cuaderno.webp',imageAlt:'Cuaderno de tapas verdes',text};
    const state=room=>({...original.state(),notebook:[note],explore:{id:room,evidence:[note]}});
    const ui=await view(2,'B',{state:()=>state('salon'),act:input=>({correct:true,mansion:state(input.roomId)})});
    await ui.enter('vestibulo');
    await ui.host.querySelector('.mansion-examine').querySelector('button').events.click();
    for(const tab of ['Escenario','Evidencias']){
      if(tab==='Evidencias')await ui.click(tab);
      const book=ui.host.querySelector('.guardian-logbook');
      assert.equal(book.querySelector('.guardian-book-page').src,'/mansion-parte-guarda.svg?v=folio17');
      assert.equal(book.querySelector('audio').src,'/mansion-folio17-guarda.mp3');
      assert.equal(book.querySelector('.mansion-note-print'),undefined);
      if(text.startsWith('Folio')){
        assert.deepEqual(book.querySelectorAll('time').map(t=>t.textContent),['23:10','06:15']);
        assert.equal(book.querySelector('blockquote').textContent,'Me acuerdo. —Ada');
      }else assert.equal(book.querySelector('.guardian-book-transcript').textContent,text);
    }
    assert.equal(ui.calls.filter(call=>call.op==='observe').length,0);
    ui.handle.destroy();
  }
});

test('el vestíbulo conserva sus dos indicios en solitario y mantiene privada la observación de la pareja',async()=>{
  const episode=playableMap(1,edition=>{
    for(const [index,item] of edition.levels[0].evidence.entries()){
      item.image=index?'/mansion-indicio-bronce.svg':'/mansion-indicio-bordado.svg';
      item.imageAlt=index?'Inscripción de muestra':'Bordado de muestra';
    }
  });
  const solo=episode.as('solo');
  solo.act({op:'observe',world:'A',roomId:'vestibulo',stage:1,evidenceId:'vestibulo-entorno-A'});
  const ui=await view(1,'solo',solo);
  await ui.enterScene('vestibulo');
  async function inspect(label,art){
    const side=ui.host.querySelector('.mansion-scene-tools');
    assert.deepEqual(side.children.slice(0,3).map(node=>node.className),['mansion-room-locator','mansion-room-description','mansion-tools-heading']);
    const source=ui.host.querySelector('.mansion-examine').querySelector('button');
    assert.match(source.textContent,label);
    assert.equal(source.querySelector('img').src,art);
    assert.equal(ui.host.querySelector('.mansion-stage').querySelector('.mansion-find'),undefined);
    assert.equal(ui.host.querySelector('.mansion-room-description').querySelector('img'),undefined);
    await source.events.click();
    assert.match(ui.host.querySelector('.mansion-inspection').textContent,label);
    const zoom=ui.host.querySelector('.mansion-clue-closeup');
    if(art.endsWith('.svg'))assert.equal(zoom,undefined);
    else {
      assert.equal(zoom.querySelector('summary').textContent,'Examinar el detalle');
      assert.deepEqual(zoom.querySelectorAll('img').map(img=>img.src),[art,art]);
    }
    await ui.click('Volver al escenario');
  }
  await inspect(/Para I y II en la casa abandonada/,'/mansion-bordado-ada.webp');
  await ui.click('Casa abandonada');
  await inspect(/Para III y IV en la casa habitada/,'/mansion-parte-guarda.svg');
  await ui.click('Evidencias');
  const page=ui.host.querySelector('.mansion-notebook-room');
  assert.match(page.querySelector('summary').textContent,/2 indicios/);
  assert.deepEqual(page.querySelectorAll('.mansion-notebook-house').map(house=>house.dataset.house),['A','B']);
  assert.equal(page.querySelector('.mansion-room-description').querySelectorAll('img').length,0);
  assert.match(page.querySelector('.mansion-room-description').textContent,/Sample location A/);
  ui.handle.destroy();
  for(const role of ['A','B']){
    const paired=await view(1,role,episode.as(role),{resumed:true});
    await paired.click('Evidencias');
    assert.deepEqual(paired.host.querySelectorAll('.mansion-notebook-house').map(house=>house.dataset.house),[role]);
    assert.doesNotMatch(paired.host.textContent,role==='A'?/Observation 1 B/:/Observation 1 A/);
  }
});

function prepareTelegraphFixture(edition){
  const old=edition.levels[6],parts=['centro','interior','exterior'];
  old.title='Las esferas del planetario';
  old.controls=parts.map(id=>({id,type:'select',label:'Esfera de ensayo '+id,
    options:['sol','luna','estrella'].map(value=>({value,label:'Figura de ensayo '+value}))}));
  old.solution={centro:'luna',interior:'estrella',exterior:'sol'};
  old.contributions={
    A:{controlIds:['centro'],objective:'Examina el centro de ensayo.'},
    B:{controlIds:['interior','exterior'],objective:'Examina los anillos de ensayo.'}
  };
  return edition;
}

test('la foto, el marcador y las miniaturas permiten volver al llavero con los medallones del puesto intactos',async()=>{
  const game=playableMap(1,edition=>{
    edition.levels[10].title='La frecuencia de Ada';
    const first=edition.levels[0],options=['búho','ciervo','cuervo','lobo'].map(value=>({value,label:value}));
    first.title='Los cuatro guardianes';
    first.controls=options.map((_,i)=>({id:'escudo'+(i+1),type:'select',options}));
    first.contributions={A:{controlIds:['escudo3','escudo4']},B:{controlIds:['escudo1','escudo2']}};
    first.solution=Object.fromEntries(first.controls.map((field,i)=>[field.id,options[i].value]));
  });
  for(const role of ['solo','A','B']){
    const ui=await view(1,role,game.as(role));
    await ui.enter('vestibulo');
    if(ui.host.querySelector('.mansion-puzzle'))await ui.click('Volver al escenario');
    const button=selector=>{
      const control=ui.host.querySelector(selector);
      assert.ok(control,'Falta el control '+selector);
      assert.equal(control.tag,'button');
      assert.equal(control.type,'button');
      assert.notEqual(control.disabled,true);
      return control;
    };
    const activate=async selector=>{
      const control=button(selector);
      control.focus();
      await control.events.click();
    };
    const seats=()=>ui.host.querySelectorAll('.guardian-slot').filter(slot=>slot.dataset.movable==='true');
    for(const world of role==='solo'?['A','B']:[role]){
      if(world==='B'&&role==='solo')await ui.click('Casa abandonada');
      assert.equal(seats().length,0);
      for(const source of ['.mansion-device-preview','.mansion-scene-open','.mansion-device-pin']){
        if(source!=='.mansion-device-pin')assert.ok(button(source).querySelector('img'));
        if(source==='.mansion-device-preview')assert.equal(button(source).querySelector('img').src,world==='A'?'/mansion-llavero-fondo.webp':'/mansion-vestibulo-B.webp');
        await activate(source);
        assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-puzzle-title'));
        assert.equal(ui.host.querySelector('.guardian-arch').dataset.world,world);
        assert.deepEqual(seats().map(slot=>slot.dataset.field),world==='A'?['escudo3','escudo4']:['escudo1','escudo2']);
        const selected=seats()[1];
        if(source==='.mansion-device-preview'){
          assert.equal(selected.dataset.filled,'false');
          selected.events.click();
          const chip=ui.host.querySelectorAll('.guardian-medal').find(node=>node.dataset.value===(world==='A'?'lobo':'ciervo'));
          chip.events.click();
        }
        assert.equal(selected.dataset.filled,'true');
        assert.equal(selected.attrs['aria-pressed'],'true');
        assert.equal(seats()[0].dataset.filled,'false');
        const back=button('.mansion-room-preview');
        assert.ok(back.querySelector('img'));
        assert.equal(back.contains(selected),false);
        await activate('.mansion-room-preview');
        assert.equal(ui.host.querySelector('.mansion-puzzle'),undefined);
        assert.equal(ui.document.activeElement,button(source==='.mansion-device-preview'?source:'.mansion-device-pin'));
      }
    }
    if(role==='solo'){
      await ui.click('Casa habitada');
      await activate('.mansion-device-preview');
      assert.match(seats()[1].attrs['aria-label'],/lobo/);
    }
    assert.ok(ui.calls.every(input=>input.op==='inspect'));
    assert.equal(game.record.mansion.current,1);
    ui.handle.destroy();
  }
});

test('el plano lateral recorre salas abiertas y anexos sin resolver el caso ni acceder a zonas cerradas',async()=>{
  const game=playableMap(12,edition=>{edition.levels[10].title='La frecuencia de Ada';});
  const saved=structuredClone(game.record.mansion);
  for(const role of ['solo','A','B']){
    const engine=game.as(role),state=engine.state(),ui=await view(12,role,engine,{resumed:true});
    await ui.enter('cabina-telegrafia');
    function map(){
      const locator=ui.host.querySelector('.mansion-room-locator');
      assert.ok(locator);
      assert.equal(locator.tag,'details');
      assert.ok(locator.querySelector('summary'));
      locator.open=true;
      return locator;
    }
    async function pick(id){
      const door=map().querySelectorAll('.mansion-locator-pin').find(node=>node.dataset.room===id);
      assert.ok(door);
      await door.events.click();
      await new Promise(resolve=>setImmediate(resolve));
    }
    const locator=map();
    for(const room of state.rooms){
      const door=locator.querySelectorAll('.mansion-locator-pin').find(item=>item.dataset.room===room.id);
      assert.equal(door.querySelector('.mansion-door-title').textContent,room.title);
      assert.equal(door.dataset.roomState==='locked',!room.unlocked);
    }
    const pins=locator.querySelectorAll('.mansion-locator-pin');
    assert.equal(pins.length,state.rooms.length);
    const pin=pins.find(node=>node.dataset.room==='cabina-telegrafia');
    assert.equal(pin.attrs['aria-current'],'location');
    const callsBefore=ui.calls.length;
    const closed=pins.find(node=>node.dataset.room==='taller-optico');
    assert.equal(closed.tag,'button');assert.notEqual(closed.disabled,true);
    await closed.events.click();
    assert.match(locator.querySelector('.mansion-map-message').textContent,/Taller óptico.*prueba 12/);
    await pick('taller-optico');
    assert.equal(ui.calls.length,callsBefore);
    assert.equal(ui.host.querySelector('.mansion-room-title').textContent,'Cabina de telegrafía');
    assert.ok(!ui.host.nodes().some(node=>node.src?.startsWith('/mansion-optica-')));
    await pins.find(node=>node.dataset.room==='laboratorio').events.click();
    assert.equal(ui.host.querySelector('.mansion-room-title').textContent,state.rooms.find(room=>room.id==='laboratorio').title);
    for(const id of ['vestibulo','salon','laboratorio','cabina-telegrafia']){
      await pick(id);
      const title=state.rooms.find(room=>room.id===id).title;
      const current=ui.host.querySelector('.mansion-room-title');
      assert.equal(current.textContent,title);
      assert.equal(ui.document.activeElement,current);
      assert.ok(map().querySelector('.mansion-locator-current').textContent.includes(title));
      assert.equal(ui.host.querySelector('.mansion-puzzle'),undefined);
    }
    assert.deepEqual(ui.calls.map(input=>input.op),Array(ui.calls.length).fill('inspect'));
    assert.deepEqual(game.record.mansion,saved);
    await ui.click('Volver al plano');
    assert.equal(ui.host.querySelector('.mansion-room-locator'),undefined);
    assert.equal(ui.host.querySelector('.mansion-enter-current').dataset.room,'cabina-telegrafia');
    ui.handle.destroy();
  }
});

test('en móvil el plano plegable queda inmediatamente tras el cambio de vista tanto en la sala como en la prueba',async()=>{
  const game=playableMap(1,edition=>{edition.levels[10].title='La frecuencia de Ada';});
  const ui=await view(1,'solo',game.as('solo'),({window})=>{
    window.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});
    return {};
  });
  await ui.enter('vestibulo');
  for(const next of ['.mansion-device-preview','.mansion-room-preview']){
    const locator=ui.host.querySelector('.mansion-room-locator');
    assert.equal(ui.host.querySelector('.mansion-view-switch').nextElementSibling,locator);
    assert.equal(locator.open,false);
    assert.ok(locator.querySelector('summary'));
    await ui.host.querySelector(next).events.click();
  }
  ui.handle.destroy();
});

function prepareIrrigationFixture(edition,solution={planta:'lavanda',ramal:'ramal-sur'}){
  const level=edition.levels[7];
  function choice(id,values){
    return {id,type:'select',label:id,options:values.map(value=>({value,label:value.replace('ramal-','Ramal ')}))};
  }
  level.title='Agua para una sola raíz';
  level.controls=[choice('planta',['lavanda','menta','helecho']),choice('ramal',['ramal-norte','ramal-centro','ramal-sur'])];
  level.solution={...solution};level.contributions={
    A:{objective:'Identifica el ejemplar.',controlIds:['planta']},B:{objective:'Dirige el caudal.',controlIds:['ramal']}
  };
  Object.assign(edition.objects,{junta:['Junta de ensayo','both']});
  level.actions=[{id:'recoger-junta',label:'Recoger la junta del riego',role:'B',give:'junta'},
    {id:'instalar-junta',label:'Instalar la junta de ensayo',role:'A',needs:['junta'],take:['junta']}];
  level.requires=['instalar-junta'];
  return edition;
}

function mapDoor(ui,id){
  return ui.host.querySelectorAll('.mansion-locator-pin').find(node=>node.dataset.room===id);
}

for(const role of ['solo','A','B'])test('Hallazgo y Sala de Ada se abren desde la cabecera y devuelven el foco al cerrar · '+role,async()=>{
  const visitorScript=await readFile(new URL('../web/sala-temporada.js',import.meta.url),'utf8');
  let entry,visit,activitiesHost;
  const ui=await view(1,role,undefined,({window,document,host})=>{
    const originalCreate=document.createElement,registry=new Map(),listeners=new Map();
    const frame=originalCreate('section');frame.className='vd-player';
    activitiesHost=originalCreate('div');activitiesHost.className='mansion-extra-actions';
    const balance=originalCreate('span');balance.className='vd-balance';
    const header=originalCreate('header');header.className='mansion-case-entry';header.append(activitiesHost,balance);
    document.body.append(frame);frame.append(header,host);
    window.Colecciones={seasons:[{board:'mapa'}],sala:()=>({title:'Sala de juegos de Ada',href:'/#desafios?seccion=sala&mundo=mapa'})};
    entry=window.AventuraEscena.roomEntry(1);entry.textContent='Sala de Ada';
    entry.setAttribute('aria-label','Abrir la Sala de juegos de Ada');
    // The test DOM supplies native link delegation, history and custom-element attachment.
    const customElements={get:tag=>registry.get(tag),define:(tag,type)=>registry.set(tag,type)};
    const HTMLElement=class extends frame.constructor{constructor(){super('visita-sala');}getAttribute(key){return this.attrs[key];}};
    const history={state:null,pushState(state){this.state=state;},back(){this.state=null;listeners.get('popstate')();}};
    window.addEventListener=document.addEventListener=(name,fn)=>listeners.set(name,fn);
    window.removeEventListener=name=>listeners.delete(name);
    document.createElement=tag=>registry.has(tag)?new (registry.get(tag))():originalCreate(tag);
    const append=frame.append.bind(frame);
    frame.append=node=>{append(node);node.connectedCallback?.();};
    entry.matches=selector=>selector==='a';
    entry.hasAttribute=name=>name==='data-visit-room';
    entry.closest=selector=>selector==='.vd-player'?frame:
      selector.includes('.vd-player [data-visit-room]')&&frame.contains(entry)?entry:null;
    visit=()=>{
      let prevented=false;
      entry.focus();
      listeners.get('click')({target:entry,preventDefault(){prevented=true;}});
      assert.equal(prevented,true);
    };
    runInNewContext(visitorScript,{window,document,customElements,HTMLElement,history,location:{href:'https://ejemplo.invalid/#caso/1'}});
    return {blockEntry:true,activitiesHost,roomEntry:entry,openRoom:visit};
  });
  function assertEntry(){
    const toolbar=ui.host.querySelector('.mansion-primary-actions');
    const tabs=toolbar.querySelector('.mansion-tabs'),extras=ui.document.body.querySelector('.mansion-case-entry .mansion-extra-actions');
    assert.equal(tabs.attrs.role,'tablist');
    assert.deepEqual(tabs.children.map(node=>node.textContent),['Escenario','Inventario','Evidencias','Pistas']);
    assert.equal(toolbar.querySelector('.mansion-extra-actions'),undefined);
    assert.equal(extras.nextElementSibling.className,'vd-balance');
    const finding=extras.querySelector('.ae-finding-trigger');
    assert.equal(finding.attrs['aria-label'],'Abrir Hallazgo de la aventura');
    assert.equal(finding.attrs['aria-haspopup'],'dialog');
    assert.equal(finding.type,'button');
    assert.equal(extras.querySelector('a'),entry);
    assert.deepEqual(ui.document.body.querySelectorAll('a').filter(node=>node.dataset.visitRoom==='mapa'),[entry]);
    assert.equal(entry.tag,'a');
    assert.equal(entry.attrs['aria-haspopup'],'dialog');
    assert.equal(entry.href,'/#desafios?seccion=sala&mundo=mapa');
    assert.equal(entry.textContent,'Sala de Ada');
    assert.equal(entry.attrs['aria-label'],'Abrir la Sala de juegos de Ada');
    assert.equal(entry.isConnected,true);
  }
  assert.ok(ui.host.querySelector('.mansion-map-home'));assertEntry();
  await ui.enterScene();assert.ok(ui.host.querySelector('.mansion-room-title'));assertEntry();
  await ui.open();
  const mechanism=ui.host.querySelector('.mansion-puzzle'),field=mechanism.querySelector('.mansion-code');
  field.value='TINTA';field.events.input();assertEntry();
  const previous=ui.calls.length;
  const finding=activitiesHost.querySelector('.ae-finding-trigger');
  finding.focus();await finding.events.click();
  const sheet=ui.document.body.querySelector('.ae-finding-dialog');
  assert.ok(sheet.open);
  assert.equal(ui.document.activeElement,sheet.querySelector('h2'));
  await sheet.querySelector('.ae-finding-back').events.click();
  assert.equal(ui.document.activeElement,finding);
  visit();
  const dialog=ui.document.body.querySelector('dialog'),back=dialog.querySelector('.sala-volver-partida');
  assert.equal(dialog.open,true);
  assert.ok(dialog.querySelector('mansion-arcade'));
  assert.equal(ui.document.activeElement,back);
  back.events.click();
  assert.equal(ui.document.body.querySelector('dialog'),undefined);
  assert.equal(ui.document.activeElement,entry);
  assert.equal(ui.host.querySelector('.mansion-puzzle'),mechanism);
  assert.equal(mechanism.querySelector('.mansion-code').value,'TINTA');
  assert.equal(ui.calls.length,previous);
});

test('el itinerario conserva el cuaderno y abre cada destino en el escenario correcto al avanzar y reanudar',async()=>{
  const game=playableMap(11,edition=>{edition.levels[10].title='La frecuencia de Ada';});
  const episode=game.as('solo');
  const before=episode.state(),route=before.rooms;
  assert.equal(route.length,15);
  assert.equal(new Set(route.map(place=>place.id)).size,15);
  assert.equal(route[9].id,'pasarelas');assert.equal(route[11].id,'cabina-telegrafia');
  assert.equal(route[11].unlocked,false);assert.equal(route[14].wing,'laboratorio');
  assert.equal(route[14].title,'Cámara de resonancia');
  const ui=await view(11,'solo',episode,{resumed:true});
  assert.equal(ui.host.querySelector('.mansion-route-sheet'),undefined);
  await ui.enter('laboratorio');
  const pins=ui.host.querySelectorAll('.mansion-locator-pin');
  assert.equal(pins.length,15);
  assert.equal(new Set(pins.map(pin=>pin.textContent)).size,15);
  assert.deepEqual(pins.map(pin=>pin.querySelector('.mansion-door-number').textContent),route.map((_,i)=>String(i+1).padStart(2,'0')));
  assert.deepEqual(pins.map(pin=>pin.querySelector('.mansion-door-title').textContent),route.map(room=>room.title));
  assert.equal(pins.filter(pin=>pin.dataset.solved==='true').length,10);
  assert.equal(pins[10].dataset.solved,'false');
  assert.ok(pins.every(pin=>!pin.parent.hidden));
  const closed=pins.find(pin=>pin.dataset.room==='archivo-actas'),calls=ui.calls.length;
  await closed.events.click();
  assert.match(ui.host.querySelector('.mansion-map-message').textContent,/Archivo de actas.*prueba 13/);
  assert.equal(ui.calls.length,calls);
  assert.equal(ui.host.querySelector('.mansion-puzzle'),undefined);
  assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-room-title'));
  const radioPhoto=ui.host.querySelector('.mansion-photo').src;
  const reply=episode.act({op:'solve',world:'A',stage:11,answers:{token:'test-11'}});
  assert.equal(reply.mansion.current,12);ui.handle.update(reply);
  assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-map-heading'));
  assert.equal(ui.host.querySelector('.mansion-enter-current').dataset.room,'cabina-telegrafia');
  await ui.enter('cabina-telegrafia');
  assert.equal(ui.host.querySelectorAll('.mansion-locator-pin').filter(pin=>pin.dataset.solved==='true').length,11);
  assert.equal(mapDoor(ui,'taller-optico').dataset.roomState,'locked');
  assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-room-title'));
  assert.equal(ui.host.querySelector('.mansion-room-title').textContent,'Cabina de telegrafía');
  assert.equal(ui.host.querySelector('.mansion-puzzle'),undefined);
  assert.equal(ui.host.querySelector('.mansion-photo').src,'/mansion-cabina-A.webp');
  assert.notEqual(radioPhoto,ui.host.querySelector('.mansion-photo').src);
  await ui.click('Casa abandonada');assert.equal(ui.host.querySelector('.mansion-photo').src,'/mansion-cabina-B.webp');
  assert.equal(episode.state().explore.evidence.some(entry=>entry.id==='prueba-11-1'),false);
  // An old tab may still submit its original laboratory room when observing a Morse clue.
  episode.act({op:'observe',world:'B',stage:12,roomId:'laboratorio',evidenceId:'prueba-12-2'});
  assert.equal(episode.state().notebook.find(item=>item.id==='prueba-12-2').roomId,'cabina-telegrafia');
  assert.throws(()=>episode.act({op:'observe',world:'A',stage:12,roomId:'taller-optico',evidenceId:'prueba-12-1'}));
  ui.handle.destroy();
  const resumed=await view(12,'B',game.as('B'),{resumed:true});
  assert.equal(resumed.host.querySelector('.mansion-enter-current').dataset.room,'cabina-telegrafia');
  await resumed.enter('laboratorio');assert.equal(resumed.host.querySelector('.mansion-puzzle'),undefined);
  assert.equal(resumed.host.nodes().some(node=>node.tag==='audio'&&node.src==='/test-radio.wav'),false);
  await resumed.click('Volver al plano');await resumed.enter('cabina-telegrafia');
  assert.equal(resumed.host.querySelector('.mansion-photo').src,'/mansion-cabina-B.webp');
  resumed.handle.destroy();
  const finalStops=[[13,'taller-optico','optica'],[14,'archivo-actas','archivo'],[15,'camara-sincronizacion','sincronia']];
  const photos=new Set();
  for(const [stage,id,asset] of finalStops){
    game.record.mansion.current=stage;
    for(const role of ['A','B']){
      const client=await view(stage,role,game.as(role),{resumed:true});
      const door=client.host.querySelector('.mansion-enter-current');
      assert.equal(door.dataset.room,id);assert.equal(door.disabled,false);
      await client.enter(id);
      const scene=client.host.querySelector('.mansion-photo').src;
      assert.equal(scene,'/mansion-'+asset+'-'+role+'.webp');photos.add(scene);
      assert.equal(client.document.activeElement,client.host.querySelector('.mansion-room-title'));
      client.handle.destroy();
    }
  }
  assert.equal(photos.size,6);
});

test('el recorrido de las dos ediciones del invernadero conserva el puesto del cuaderno y la zona de cada mecanismo',async()=>{
  const game=playableMap(7,edition=>{prepareTelegraphFixture(edition);prepareIrrigationFixture(edition);edition.levels[10].title='La frecuencia de Ada';});
  for(const modern of [true,false]){
    if(!modern)delete game.record.mansion.routeVersion;
    game.record.mansion.current=7;
    const episode=game.as('solo'),state=episode.state();
    assert.equal(state.rooms.length,15);assert.equal(state.stage.room,'semillero');
    assert.equal(state.rooms[6].wing,'invernadero');
    assert.equal(state.rooms[4].id,modern?'invernadero':'gabinete');
    assert.equal(state.rooms[7].id,modern?'gabinete':'invernadero');
    const ui=await view(7,'solo',episode,{resumed:true});
    await ui.enter();assert.equal(ui.host.querySelector('.mansion-photo').src,'/mansion-telegrafo-habitada.webp');
    assert.equal(ui.document.activeElement,ui.host.querySelector('.mansion-room-title'));
    ui.handle.destroy();
    game.record.mansion.current=8;
    const stop=episode.state().stage;
    assert.equal(stop.room,modern?'gabinete':'invernadero');
    const note=stop.evidence[0],identity=modern?5:8;
    episode.act({op:'observe',stage:8,world:'A',roomId:stop.room,evidenceId:note.id});
    assert.ok(episode.state().notebook.some(item=>item.id==='prueba-'+identity+'-1'&&item.roomId===stop.room));
  }
});

test('las quince pruebas conservan la guía y las dos asignaciones en el mapa, las pestañas y al retomar',async()=>{
  for(const role of ['solo','A','B']){
    const game=playableMap(1,edition=>{
      edition.title='El secreto de los dos mundos';
      edition.levels[10].title='La frecuencia de Ada';
      prepareTelegraphFixture(edition);
      prepareIrrigationFixture(edition);
    });
    const engine=game.as(role);
    const withGuide=state=>({...state,stage:{...state.stage,guide:state.stage.guide||{
      goal:'Instrucción del mecanismo '+state.current,roles:{A:'Observar',B:'Medir'},together:'Contrastar los dos puestos.'
    }}});
    const episode={state:()=>withGuide(engine.state()),act:input=>{
      const result=engine.act(input);return {...result,mansion:withGuide(result.mansion)};
    }};
    const ui=await view(1,role,episode,{names:{A:'Olga Sol',B:'Luis Pardo'}});
    for(let n=1;n<=15;n++){
      game.record.mansion.current=n;
      const state=episode.state();
      if(n>1)ui.handle.update(state);
      const room=state.rooms.find(item=>item.id===state.stage.room);
      const guide=ui.host.querySelector('.mansion-field-guide'),journal=ui.host.querySelector('.mansion-story-notes');
      assert.equal(guide.hidden,false);
      assert.equal(guide.querySelector('.mansion-field-step').textContent,'Prueba '+n);
      const houses=guide.querySelectorAll('.mansion-field-house');
      assert.deepEqual(houses.map(item=>item.dataset.house),role==='B'?['B','A']:['A','B']);
      assert.ok(houses[0].querySelector('.mansion-field-notes'));
      assert.equal(houses[1].querySelector('.mansion-field-notes'),undefined);
      if(role!=='solo'){
        assert.match(guide.textContent,/Olga/);assert.match(guide.textContent,/Luis/);
        assert.doesNotMatch(guide.textContent,/Sol|Pardo/);
      }
      const route=ui.host.querySelector('.mansion-map-route');
      const progress=ui.host.querySelector('.mansion-journey-bar');
      assert.equal(progress.value,n-1);
      assert.equal(progress.max,15);
      assert.equal(ui.host.querySelector('.mansion-journey-stage').textContent,'Prueba '+n+' de 15');
      if(n===1){
        assert.match(route.textContent,/llavero de la pared.*cuatro medallones/);
        assert.equal(ui.host.querySelector('.mansion-enter-current').textContent,'Examinar el llavero');
        assert.equal(journal,undefined);
        assert.equal(ui.host.querySelector('.mansion-route-cause'),undefined);
        await ui.click('Examinar el llavero');
        assert.ok(ui.host.querySelector('.mansion-puzzle'));
        assert.equal(ui.host.querySelector('.mansion-field-guide'),guide);
        assert.equal(ui.host.querySelector('.mansion-field-toggle'),undefined);
        assert.deepEqual(ui.calls.map(input=>input.op),['inspect']);
        await ui.click('Volver al plano');
      }else{
        assert.ok(route.textContent.includes(state.stage.guide.goal));
        assert.equal(ui.host.querySelector('.mansion-map-heading').textContent,room.title);
        assert.ok(!journal.open);
        assert.equal(journal.querySelectorAll('li').length,n-1);
        assert.ok(journal.textContent.includes(state.journal.findings.at(-1).text));
        assert.ok(!journal.textContent.includes(state.journal.current.lead));
        assert.ok(!journal.textContent.includes(state.journal.premise));
        const arrival=room.entry||state.journal.findings.at(-1).text;
        assert.ok(ui.host.querySelector('.mansion-route-cause').textContent.includes(arrival));
      }
      await ui.enter();
      assert.equal(guide.hidden,false);
      assert.equal(guide.querySelector('.mansion-field-goal').textContent,state.stage.guide.goal);
      assert.equal(ui.host.querySelector('.mansion-story'),undefined);
      await ui.click('Evidencias');
      assert.equal(guide.hidden,false);
      const notes=ui.host.querySelector('.mansion-story-notes');
      if(n===1)assert.equal(notes,undefined);
      else assert.deepEqual(notes.querySelectorAll('li').map(item=>item.textContent),
        state.journal.findings.map(finding=>finding.title+finding.text));
      await ui.click('Inventario');
      assert.equal(guide.hidden,false);
      await ui.click('Pistas');
      assert.equal(guide.hidden,false);
      await ui.click('Escenario');
      await ui.click('Volver al plano');
      assert.equal(ui.host.querySelector('.mansion-route-cause'),undefined);
      const resumed=await view(n,role,episode,{resumed:true});
      assert.equal(resumed.host.querySelector('.mansion-route-cause'),undefined);
      assert.equal(resumed.host.querySelector('.mansion-field-guide').hidden,false);
      const savedNotes=resumed.host.querySelector('.mansion-story-notes');
      if(n===1)assert.equal(savedNotes,undefined);
      else{
        assert.ok(!savedNotes.open);
        assert.equal(savedNotes.querySelectorAll('li').length,n-1);
      }
      resumed.handle.destroy();
    }
    ui.handle.destroy();
  }
});
