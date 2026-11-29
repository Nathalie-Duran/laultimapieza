import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const source = file => readFile(new URL('../web/' + file, import.meta.url), 'utf8');

const boards=['mapa','expedicion','umbravia','necropolis'];
const tick=()=>new Promise(resolve=>setImmediate(resolve));

const trial=(available,solved=false,changed=true)=>({skill:'Observación',max:10,penalty:2,errors:(10-available)/2,
  available,awarded:solved?available:0,solved,changed});
function trialText(host){
  const cards=host.nodes().filter(node=>node.className==='mj-trial-score');
  assert.equal(cards.length,1,'Una sola puntuación visible en el reto');
  return cards[0].nodes().map(node=>node.textContent||'').join(' ');
}

async function roomHarness(){
  const {window,document}=await load('aventura-escena.js');
  const location={hash:'#valdemar-jugar?id=1&seccion=evidencias',get href(){return 'https://juego.test/'+this.hash;}};
  const registry=new Map(),events=new EventTarget(),states=[{}];
  const history={
    get state(){return states.at(-1);},pushState(state){states.push(state);},
    back(){states.pop();events.dispatchEvent(new Event('popstate'));},
  };
  const create=document.createElement;
  class HTMLElement {
    constructor(){return Object.setPrototypeOf(create('visita-sala'),new.target.prototype);}
  }
  document.createElement=tag=>{
    if(tag==='visita-sala')return new (registry.get(tag))();
    const node=create(tag);
    if(tag==='dialog'){
      node.showModal=()=>{node.open=true;};
      node.close=()=>{node.open=false;node.listeners.close?.();};
    }
    return node;
  };
  const host=document.createElement('main');
  document.getElementById=()=>host;
  const delegated={};
  document.addEventListener=(type,handler)=>{delegated[type]=handler;};
  window.addEventListener=events.addEventListener.bind(events);
  window.removeEventListener=events.removeEventListener.bind(events);
  window.Mundos={
    story:id=>({id,title:'Aventura '+id,world:boards[Math.floor((id-1)/12)]}),
    edition:world=>({offset:boards.indexOf(world)*12,returnLabel:'Volver a la temporada',previous:{from:'temporada anterior'}}),
    route:world=>'/#'+world,nameOf:world=>world
  };
  const context={window,document,location,history,HTMLElement,URLSearchParams,queueMicrotask,MutationObserver:class{observe(){}disconnect(){}},
    customElements:{get:key=>registry.get(key),define:(key,cls)=>registry.set(key,cls)}};
  for(const file of ['salas-mundos-catalogo','retos-temporada','colecciones','sala-temporada','valdemar-player','mundos-jugador']){
    runInNewContext(await source(file+'.js'),context);
  }
  return {window,document,host,location,history,delegated};
}

test('las 48 aventuras conservan una entrada visible a su sala de juegos y la cuenta sin sesión ve el acceso correspondiente',async()=>{
  const {window,host,location}=await roomHarness();
  const guest={isSignedIn:()=>false,request(){throw Error('No debe solicitar datos de juego');}};
  for(let id=1;id<=48;id++){
    const board=boards[Math.floor((id-1)/12)];
    location.hash='#'+(id<=12?'valdemar-jugar':'mundos-jugar')+'?id='+id;
    if(id<=12)window.ValdemarPlayer.render(id,guest);else window.Mundos.mountGame(id,guest);
    const entries=host.nodes().filter(node=>node.className?.split(' ').includes('ae-room-trigger'));
    assert.equal(entries.length,1,'Entrada única para la aventura '+id);
    const entry=entries[0];
    assert.equal(entry.tag,'a');assert.equal(entry.dataset.visitRoom,board);
    assert.equal(entry.textContent,'Sala de juegos');
    assert.ok(entry.closest('.vd-block-links'),'En la navegación superior');
    assert.match(entry.href,new RegExp('seccion=sala&mundo='+board+'$'));
    assert.equal(entry.getAttribute('aria-haspopup'),'dialog');
    assert.notEqual(entry.dataset.gameFinding,String(id));
    assert.ok(host.nodes().some(node=>node.dataset.action==='auth-login'));
    for(let node=entry;node;node=node.parentElement)assert.ok(!node.hidden&&node.tag!=='details','Visible antes de iniciar sesión');
  }
});

test('la cabecera jugable incluye la sala antes de elegir modo en la mansión y durante una investigación de los demás mundos',async()=>{
  const {window,document,host,location}=await roomHarness();
  const hour={current:0,stages:[{title:'Escena'}],stage:{title:'Escena',place:'Sala',materials:[]},journal:[]};
  const bridge={isSignedIn:()=>true,playerId:()=>'jugadora',request:async path=>{
    if(path.endsWith('/mansion'))return {edition:'mansion',mode:null};
    return {story:{title:'La aventura',roles:['Archivo','Campo']},mode:'solo',progress:{},hour,wallet:{balance:0}};
  }};
  window.ModalidadJuego={create(frame,_story,mode){
    frame.dataset.playMode=mode||'pending';
    return {entry:document.createElement('div'),mount(){},destroy(){}};
  }};
  window.Keyring={update(){},render(){}};
  window.ValdemarHour.mount=()=>({pause(){}});
  const worldsCases=Array.from({length:36},(_,i)=>13+i);
  for(const id of [1,...worldsCases]){
    location.hash='#'+(id===1?'valdemar-jugar':'mundos-jugar')+'?id='+id;
    if(id===1)window.ValdemarPlayer.render(id,bridge);else window.Mundos.mountGame(id,bridge);
    await tick();
    assert.ok(!host.querySelector('.md-unavailable'),host.nodes().map(n=>n.textContent).join(' '));
    const header=host.querySelector('.vd-block-entry');
    assert.ok(header,'Cabecera jugable '+id);
    const links=header.querySelector('.vd-block-links'),room=links.querySelector('.ae-room-trigger');
    assert.equal(room.dataset.visitRoom,boards[Math.floor((id-1)/12)]);
    assert.notEqual(room.hidden,true);
    assert.equal(host.querySelector('.vd-player').dataset.playMode,id===1?'pending':'solo');
    if(id>1)assert.ok(host.nodes().some(n=>n.dataset.gameFinding===String(id)));
  }
});

test('una cuenta sin derecho al juego conserva el enlace a la sala y la indicación de acceso',async()=>{
  const {window,host}=await roomHarness();
  const denied={isSignedIn:()=>true,playerId:()=>'sin-pase',request:async()=>{throw Object.assign(Error('Necesitas acceso a esta temporada.'),{status:402});}};
  for(const id of [1,2,8,13,25,37]){
    if(id<=12)window.ValdemarPlayer.render(id,denied);else window.Mundos.mountGame(id,denied);
    await tick();
    const room=host.querySelector('.vd-block-links').querySelector('.ae-room-trigger');
    assert.equal(room.dataset.visitRoom,boards[Math.floor((id-1)/12)]);
    assert.ok(host.nodes().some(node=>node.tag==='a'&&node.href?.endsWith('#planes')));
    assert.ok(!host.nodes().some(node=>node.dataset.gameFinding));
  }
});

test('el reto de los mundos mantiene la propuesta al fallar y sólo muestra el premio validado, también al repetir',async()=>{
  for(const id of [13,25,37]){
    const {window,document,host,location}=await roomHarness();
    runInNewContext(await source('valdemar-hour.js'),{window,document});
    window.ValdemarHour.mount=()=>({pause(){}});
    window.ModalidadJuego={create(frame){frame.dataset.playMode='solo';return {entry:document.createElement('div'),mount(){},destroy(){}};}};
    window.Keyring={update(target,reply){if(reply.wallet)target.wallet=reply.wallet;},render(){}};
    const game={story:{title:'Aventura',roles:['Archivo','Campo']},mode:'solo',progress:{},hour:{current:0,stages:[{title:'Inicio'}],stage:{title:'Inicio',materials:[]},journal:[]},
      side:{title:'El sello',task:'Elige una marca',brief:'Observa las marcas.',mode:'single',materials:[],options:[{id:'a',label:'Luna'},{id:'b',label:'Sol'}]},
      sideScore:trial(10),wallet:{balance:0,won:[]},hintOptions:[]};
    let confirm,tries=0;
    const bridge={isSignedIn:()=>true,playerId:()=>'demo',request:async(path,body)=>{
      if(!path.endsWith('/reward'))return game;
      tries++;
      if(body.proof.choice[0]==='a')throw Object.assign(Error('Revisa las marcas.'),{status:422,trialScore:trial(8)});
      await new Promise(resolve=>{confirm=resolve;});
      return {score:trial(8,true,tries===2),wallet:{balance:1,won:[id]},feedback:'Marca confirmada.'};
    }};
    location.hash='#mundos-jugar?id='+id+'&seccion=reto';
    window.Mundos.mountGame(id,bridge);await tick();
    const form=()=>host.querySelector('.vhour-task');
    const choose=value=>{const input=form().nodes().find(node=>node.tag==='input'&&node.value===value);
      input.checked=true;input.listeners.change();return form().listeners.submit({preventDefault(){}});};
    assert.match(trialText(host),/10 de 10 puntos disponibles/);
    const first=form();await choose('a');assert.equal(form(),first);
    assert.match(trialText(host),/8 de 10 puntos disponibles/);
    assert.ok(host.nodes().some(n=>n.textContent?.includes('Error registrado')));
    const pending=choose('b');await tick();assert.equal(form(),first);assert.match(trialText(host),/puntos disponibles/);
    confirm();await pending;assert.match(trialText(host),/8 de 10 puntos conseguidos/);
    host.nodes().find(n=>n.textContent==='Repetir el reto sin premio adicional').click();
    const replay=choose('b');await tick();confirm();await replay;
    assert.equal(tries,3);
    assert.ok(host.nodes().some(n=>n.textContent?.includes('Puntuación guardada')));
    assert.match(trialText(host),/8 de 10 puntos conseguidos/);
  }
});

test('el tablero privado de Valdemar conserva la barra al reiniciar y contrasta una victoria repetida con el servidor',async()=>{
  const {window,document}=await load('aventura-escena.js');
  const file=await source('valdemar-player.js');
  // Mount the score panel with an in-memory edition instead of importing an authenticated browser Blob.
  runInNewContext(file.replace('window.ValdemarPlayer={render,clear};',
    'window.mountTestBoard=c=>{active=c;buildGame(c);mountGame(c);};'),{window,document});
  window.Keyring={update(target,data){if(data.wallet)target.wallet=data.wallet;},render(){}};
  const make=()=>document.createElement('section');
  let win,miss,confirm,requests=0;
  const game={title:'Los sellos',pitch:'Elige tu sello.',mount(board,onWin,onMiss){win=onWin;miss=onMiss;board.append(make());}};
  const c={id:3,identity:'ana',navigation:{writing(){},written(){}},pending:new Set(),frame:make(),help:make(),balance:make(),game,
    data:{story:{title:'El caso'},sideScore:trial(10),hintOptions:[],wallet:{balance:0,won:[]},parallelPrize:1},
    bridge:{isSignedIn:()=>true,playerId:()=>'ana',request:async(_path,body)=>{
      requests++;
      if(body.checkOnly)return {score:trial(8)};
      await new Promise(resolve=>{confirm=resolve;});
      return {score:trial(8,true,requests===2),wallet:{balance:1,won:[3]}};
    }}};
  window.mountTestBoard(c);
  assert.match(trialText(c.gamePanel),/10 de 10 puntos disponibles/);
  miss(['una marca']);await tick();assert.match(trialText(c.gamePanel),/8 de 10 puntos disponibles/);
  win();await tick();assert.match(trialText(c.gamePanel),/disponibles/);confirm();await tick();
  assert.match(trialText(c.gamePanel),/8 de 10 puntos conseguidos/);assert.match(c.rewardStatus.textContent,/Has conseguido 8/);
  c.restart.click();assert.match(trialText(c.gamePanel),/8 de 10 puntos conseguidos/);
  win();await tick();assert.equal(requests,3);confirm();await tick();
  assert.equal(c.data.sideScore.awarded,8);assert.match(c.rewardStatus.textContent,/Puntuación guardada/);
});

test('desde cada tablero, cerrar su sala con Volver, Escape o Atrás recupera la pestaña, la respuesta y el foco',async()=>{
  const {window,document,location,history,delegated}=await roomHarness();
  for(const [i,id] of [2,13,29,48].entries()){
    const frame=document.createElement('main');frame.className='vd-player';
    frame.dataset.caseView='evidencias';frame.dataset.playMode='solo';
    const host=document.createElement('nav'),room=window.AventuraEscena.roomEntry(id);
    const answer=document.createElement('input');answer.value='He visto la misma firma.';
    host.append(room);frame.append(host,answer);
    window.AventuraEscena.mountExplorer(host,frame,id);
    const finding=host.nodes().find(node=>node.dataset.gameFinding);
    assert.equal(finding.textContent,'Hallazgo');assert.notEqual(room,finding);
    const append=frame.append.bind(frame);
    frame.append=node=>{append(node);node.connectedCallback?.();};
    location.hash='#'+(id<=12?'valdemar-jugar':'mundos-jugar')+'?id='+id+'&seccion=evidencias';
    const before=location.href;
    let intercepted=false;
    delegated.click({target:room,button:0,preventDefault(){intercepted=true;}});
    assert.equal(intercepted,true);
    const sheet=frame.querySelector('dialog'),board=boards[i];
    assert.equal(sheet.open,true);
    assert.equal(sheet.getAttribute('aria-label'),window.Colecciones.sala(board).title);
    const activity=sheet.querySelector(i===0?'mansion-arcade':'sala-temporada');
    assert.ok(activity);if(i)assert.equal(activity.getAttribute('mundo'),board);
    assert.equal(frame.querySelector('lup-explorador'),undefined);
    const back=sheet.querySelector('button');
    assert.equal(back.textContent,'Volver a mi aventura');
    if(i===1)sheet.listeners.cancel({preventDefault(){}});else if(i===2)history.back();else back.click();
    assert.equal(frame.querySelector('dialog'),undefined);
    assert.equal(document.activeElement,room);assert.equal(location.href,before);
    assert.equal(frame.dataset.caseView,'evidencias');assert.equal(answer.parentElement,frame);
    assert.equal(answer.value,'He visto la misma firma.');
  }
});


async function load(file) {
  const document = new EventTarget();
  const observers=new Map();
  function createElement(tag) {
    return {
      tag, dataset:{}, attributes:{}, listeners:{}, children:[], isConnected:true,
      style:{setProperty(){},removeProperty(){},getPropertyValue(){return '';}},
      get classList(){
        return {
          add:(...tokens)=>{this.className=[...new Set([...(this.className||'').split(/\s+/).filter(Boolean),...tokens])].join(' ');},
          toggle(){}
        };
      },
      get lastElementChild(){return this.children.at(-1);},
      insertBefore(item,before){item.remove();this.children.splice(before?this.children.indexOf(before):this.children.length,0,item);item.parentElement=this;},
      append(...items) { for(const item of items)this.insertBefore(item,null); },
      hasChildNodes(){return this.children.length>0;},
      prepend(...items) {for(const item of [...items].reverse())this.insertBefore(item,this.children[0]);},
      get nextSibling(){const siblings=this.parentElement?.children||[];return siblings[siblings.indexOf(this)+1];},
      remove(){if(this.parentElement){this.parentElement.children=this.parentElement.children.filter(node=>node!==this);this.parentElement=null;}},
      replaceChildren(...items) {for(const item of [...this.children])item.remove();this.append(...items);},
      matches(selector){return selector.split(',').some(token=>{
        const parts=token.trim().split(/\s+/),part=parts.pop();
        if(parts.length&&!this.parentElement?.closest(parts.join(' ')))return false;
        if(part==='[data-visit-room]')return Boolean(this.dataset.visitRoom);
        if(part==='[data-visit-calendar]')return this.dataset.visitCalendar!==undefined;
        if(part.startsWith('.'))return (this.className||'').split(' ').includes(part.slice(1));
        return this.tag===part;
      });},
      closest(selector){return this.matches(selector)?this:this.parentElement?.closest(selector);},
      setAttribute(key, value) { this.attributes[key] = value; },
      getAttribute(key) {return this.attributes[key]??null;},
      hasAttribute(key) {return Object.hasOwn(this.attributes,key);},
      removeAttribute(key) {delete this.attributes[key];},
      insertAdjacentHTML(){},
      addEventListener(name, fn) { this.listeners[name] = fn; },
      click(){this.listeners.click?.();},
      nodes() { return [this, ...this.children.flatMap(child => child.nodes())]; },
      contains(child) { return this.nodes().includes(child); },
      focus() { document.activeElement = this; },
      scrollIntoView() { this.scrolled = true; },
      querySelector(selector) {
        const tab=/^\[data-case-go="([^"]+)"\]$/.exec(selector);
        if(tab)return this.nodes().find(item=>item.dataset.caseGo===tab[1]);
        if (selector === '[data-visit-room]') return this.nodes().find(item => item.dataset.visitRoom);
        if (selector === '.vd-taller h4') return this.nodes().find(item => item.className === 'vd-taller')?.children.find(item => item.tag === 'h4');
        if (selector.startsWith('.')) return this.nodes().find(item => item.matches(selector));
        return this.nodes().find(item => item.tag === selector);
      },
      querySelectorAll(selector) {
        return this.nodes().filter(item=>selector==='button' ? item.tag==='button' : item.dataset.focusKey);
      }
    };
  }
  Object.assign(document, {createElement, body:createElement('body'),createTextNode(text){
    const node=createElement('#text');node.textContent=text;return node;
  }});
  document.activeElement = document.body;
  const window = {ValdemarHour:{filterByRole() {}}, clearInterval() {}, setInterval() {}};
  if(file==='aventura-escena.js')runInNewContext(await source('mesa-de-juego.js'),{window,document});
  runInNewContext(await source(file), {window, document, AbortController, queueMicrotask, MutationObserver:class {
    constructor(callback){this.callback=callback;}
    observe(node){this.node=node;observers.set(node,this.callback);}
    disconnect(){observers.delete(this.node);}
  }});
  return {window, document, observers};
}

test('Ambos jugadores montan un único selector y guardan la modalidad antes de entrar', async () => {
  const {window, document} = await load('modalidad-juego.js');
  const frame = document.createElement('div');
  const saved = [];
  const control = window.ModalidadJuego.create(frame, {roles:['Archivo','Campo']}, null, async mode => {
    saved.push(mode);
    return {mode};
  }, null, {caseId:1, data:{}});
  const groups = control.entry.nodes().filter(item => item.attributes.role === 'group');
  assert.equal(groups.length, 1);
  const [solo, duo] = groups[0].children;
  assert.deepEqual([solo.textContent, duo.textContent], ['En solitario','En pareja']);
  assert.equal(frame.dataset.playMode, 'pending');
  await solo.listeners.click();
  assert.deepEqual(saved, ['solo']);
  assert.equal(frame.dataset.playMode, 'solo');
  assert.equal(solo.attributes['aria-pressed'], 'true');
  assert.equal(duo.attributes['aria-pressed'], 'false');
  for (const name of ['valdemar-player.js','mundos-jugador.js']) {
    const player = await source(name);
    assert.equal(player.match(/AventuraEscena\.caseNavigation\(/g)?.length, 1, name);
    assert.doesNotMatch(player, /modeControl\.change/, name);
    assert.match(player, /c\.hour(?:View)?\??\.open\(kind,id\)/, name);
  }
});

test('Elegir pareja sin compañero conduce directamente al formulario de pareja del perfil',async()=>{
  const {window,document}=await load('modalidad-juego.js');
  const picker=window.ModalidadJuego.create(document.createElement('section'),{roles:[]},null,async()=>({}),null,{
    caseId:4,data:{},partners:async()=>({availableCases:[4],preferredEmail:null,invitations:[]})
  });
  await picker.entry.nodes().find(node=>node.textContent==='En pareja').listeners.click();
  const link=picker.entry.nodes().find(node=>node.tag==='a');
  assert.equal(link.href,'/#perfil?seccion=pareja');
});

test('al pedir pareja desde la mansión en solitario sale de las dos casas y vuelve a la entrada de espera',async()=>{
  const {window,document}=await load('modalidad-juego.js');
  const calls=[];let reopens=0;
  const picker=window.ModalidadJuego.create(document.createElement('section'),{roles:[]},'solo',async()=>({}),null,{
    caseId:1,data:{},reopenWhileWaiting:true,reopen:()=>{reopens++;},
    partners:async path=>{
      calls.push(path);
      return path==='/api/partners'?{availableCases:[1],preferredEmail:'pareja@example.test'}:{status:'pending'};
    }
  });
  await picker.entry.nodes().find(node=>node.textContent==='En pareja').listeners.click();
  assert.deepEqual(calls,['/api/partners','/api/partners/play']);
  assert.equal(reopens,1);
});

test('Hotel Medianoche muestra una sola vista y abre el desenlace al completar las cinco etapas',async()=>{
  const {window,document}=await load('aventura-escena.js');
  const frame=document.createElement('main');
  const navigation=window.AventuraEscena.hotelNavigation(frame,(key,focus)=>navigation.show(key,focus));
  frame.append(navigation.shell);
  const buttons=navigation.shell.nodes().filter(node=>node.dataset.hotelGo);
  const screens=new Map(buttons.map(button=>[button.dataset.hotelGo,document.createElement('section')]));
  for(const [key,screen] of screens)navigation.bind(key,screen);
  const stages=Array.from({length:5},(_,i)=>({title:'Etapa '+(i+1)}));
  navigation.progress({stage:stages[0],current:0,stages});
  assert.equal(navigation.show('desenlace'),false);
  for(const button of buttons.filter(button=>!button.hidden)){
    button.listeners.click();
    assert.equal(document.activeElement,screens.get(button.dataset.hotelGo));
    assert.deepEqual([...screens].filter(([,screen])=>!screen.hidden).map(([key])=>key),[button.dataset.hotelGo]);
    assert.deepEqual(buttons.filter(item=>item.attributes['aria-pressed']==='true'),[button]);
  }
  navigation.progress({stage:null,current:5,stages});
  assert.equal(navigation.show('resolver'),false);
  assert.equal(navigation.show('desenlace'),true);
  assert.equal(screens.get('desenlace').hidden,false);
});

test('En cada temporada las secciones se sustituyen al abrir un documento, volver y terminar',async()=>{
  for(const [world,id] of [['valdemar',9],['expedicion',13],['umbravia',25],['necropolis',37]]){
    const {window,document}=await load('aventura-escena.js');
    const frame=document.createElement('main');
    frame.dataset.playMode='duo';
    frame.dataset.playPaper='B';
    const stages=[{title:'Llegada'},{title:'Última sala'}];
    const hour={current:1,stages,journal:[{index:0}],stage:{...stages[1],place:'Taller',materials:[
      {id:'plano',label:'Plano de archivo',role:'A'},
      {id:'foto',label:'Fotografía de campo',role:'B'},
      {id:'carta',label:'Carta de ambos',role:'AB'}
    ]}};
    const opened=[];
    const nav=window.AventuraEscena.caseNavigation(frame,(key,focus)=>nav.show(key,focus),{
      world,id,story:{title:'Aventura'},image:'/portada.webp',read:()=>({hour}),
      actions(kind,value){opened.push([kind,value]);nav.show({material:'evidencias',decision:'resolver',ending:'desenlace',journal:'inventario'}[kind]||'escenario',true);}
    });
    frame.append(nav.shell);
    const buttons=nav.shell.nodes().filter(node=>node.dataset.caseGo);
    for(const key of ['evidencias','resolver','inventario','pistas','extra','desenlace'])nav.bind(key,document.createElement('section'));
    const panels=frame.nodes().filter(node=>node.dataset.casePane);
    const active=key=>{
      assert.equal(frame.dataset.caseView,key);
      const visible=panels.filter(p=>!p.hidden);
      assert.deepEqual(visible.map(p=>p.dataset.casePane),[key],world);
      assert.deepEqual(buttons.filter(b=>b.attributes['aria-pressed']==='true').map(b=>b.attributes['aria-controls']),[visible[0].id]);
      assert.equal(document.activeElement,visible[0]);
    };
    nav.progress(hour);
    assert.equal(nav.show('desenlace'),false);
    for(const button of buttons.filter(b=>!b.hidden)){
      button.listeners.click();active(button.dataset.caseGo);
    }
    nav.show('escenario',true);
    const scene=panels.find(p=>p.dataset.casePane==='escenario');
    assert.equal(scene.querySelector('img').src,'/portada.webp');
    assert.equal(scene.nodes().filter(n=>n.tag==='nav').length,0);
    assert.ok(!scene.nodes().some(n=>n.textContent?.includes('Plano de archivo')));
    const item=scene.nodes().find(n=>n.dataset.action==='material');
    item.listeners.click();active('evidencias');
    assert.deepEqual(opened.pop(),['material','foto']);
    nav.show('escenario',true);
    scene.nodes().find(n=>n.dataset.action==='decision').listeners.click();active('resolver');
    nav.progress({...hour,current:2,stage:null});
    assert.equal(nav.show('resolver'),false);
    assert.equal(nav.show('desenlace',true),true);active('desenlace');
    nav.show('escenario',true);
    scene.nodes().find(n=>n.dataset.action==='ending').listeners.click();active('desenlace');
    nav.destroy();
  }
});

test('las tres fuentes del tren se pueden abrir desde los objetos aunque solo dos aparezcan sobre la fotografía',async()=>{
  const {window,document,observers}=await load('aventura-escena.js');
  const frame=document.createElement('section'),opened=[];
  frame.dataset.playMode='solo';
  const materials=['sobre','horarios','billetes'].map(id=>({id,label:id,kind:'text',role:'AB'}));
  const hour={current:0,stages:[{place:'Andén'}],stage:{title:'Equipaje',place:'Andén',materials}};
  const navigation=window.AventuraEscena.caseNavigation(frame,()=>{},{
    world:'valdemar',id:3,story:{title:'Tren'},image:'/tren.jpg',read:()=>({hour}),actions:(kind,id)=>opened.push([kind,id])
  });
  navigation.progress(hour);
  const points=navigation.shell.querySelector('.ae-markers');
  observers.get(points)();
  const markers=points.children.filter(n=>n.dataset.action==='material');
  assert.deepEqual(markers.map(n=>n.dataset.material),['sobre','horarios','billetes']);
  assert.deepEqual(markers.filter(n=>!n.hidden).map(n=>n.dataset.material),['sobre','horarios']);
  const shortcuts=navigation.shell.nodes().filter(n=>n.matches('.mansion-find'));
  for(const {id} of materials){
    const label=shortcuts.find(n=>n.querySelector('.mansion-find-label').textContent.endsWith(' · '+id));
    assert.ok(label,id);label.click();
    assert.deepEqual(opened.pop(),['material',id]);
  }
  navigation.destroy();
});

test('La escena cambia con la etapa, respeta el papel y conecta cada punto con su material',async()=>{
  for(const world of ['valdemar','expedicion','umbravia','necropolis']){
    const {window,document}=await load('aventura-escena.js'),node=()=>document.createElement('section');
    const host=node(),frame=node(),entry=node(),calls=[];
    frame.dataset.playMode='duo';frame.dataset.playPaper='B';
    const data={progress:{},partner:{role:'B',name:'Lola'},hour:{current:1,stages:[{place:'Uno'},{place:'Dos'}],
      journal:[{index:0}],stage:{place:'Dos',task:'Comparar las muestras',title:'Segundo lugar',materials:[
        {id:121,role:'A',label:'Texto reservado'},{id:'tinta',role:2,label:'Ficha del otro taller',kind:'text'},
        {id:'nota',role:'AB',label:'Recorte común',kind:'ledger'}]}}};
    const ui=window.AventuraEscena.mount(host,{world,id:14,frame,story:{title:'Caso de ensayo'},image:'/prueba.webp',
      place:'Taller',toolbar:node(),modeControl:{entry},read:()=>data,playerName:()=> 'Carmen',actions:(kind,id)=>calls.push([kind,id])});
    const nodes=()=>host.nodes(),marker=()=>nodes().filter(n=>n.className==='ae-marker');
    assert.equal(nodes().filter(n=>n.className==='mesa-juego').length,1);
    const common=nodes().find(n=>n.className==='mesa-juego');
    assert.match(nodes().find(n=>n.className==='mj-progress').textContent,/Etapa 2 de 2/);
    nodes().find(n=>n.dataset.tool==='bag').listeners.click();assert.deepEqual(calls.pop(),['bag',undefined]);
    const side=node();side.className='md-game-side';data.side={brief:'Ajusta la rueda de muestra'};data.parallelPrize=2;
    const cover=window.AventuraEscena.challengeHeader({id:14,world,title:'El mecanismo',caseTitle:'Caso de ensayo',photo:'/prueba.webp'});
    side.append(cover,node());
    ui.returnFrom(side);
    assert.equal(cover.querySelector('h1').textContent,'El mecanismo');
    assert.equal(cover.querySelector('img').src,'/prueba.webp');
    assert.equal(cover.querySelector('a').href,'/#desafios?mundo='+(world==='valdemar'?'mapa':world));
    assert.equal(cover.querySelector('.reto-cabecera-nav').children.at(-1).className,'ae-back');
    assert.equal(side.children[1].className,'ae-mesa');
    assert.equal(side.nodes().find(n=>n.className==='mesa-juego'),common);
    assert.match(side.nodes().find(n=>n.className==='mj-progress').textContent,/2 llaves/);
    assert.equal(side.nodes().find(n=>n.className==='mj-goal').textContent,'Ajusta la rueda de muestra');
    assert.equal(side.nodes().find(n=>n.className==='mj-help').textContent,'Cómo se juega');
    ui.returnFrom(node());
    assert.equal(nodes().find(n=>n.className==='mesa-juego'),common);
    assert.equal(nodes().filter(n=>n===entry).length,1);
    assert.equal(nodes().find(n=>n.className==='ae-team').textContent,'Papel 1 · Lola / Papel 2 · Carmen');
    assert.equal(marker().length,4);
    assert.ok(!nodes().some(n=>n.textContent?.includes('Texto reservado')));
    marker()[1].listeners.click();assert.deepEqual(calls.pop(),['material','tinta']);
    marker()[2].listeners.click();assert.deepEqual(calls.pop(),['material','nota']);
    marker()[3].listeners.click();assert.deepEqual(calls.pop(),['decision',null]);
    if(world==='expedicion'||world==='valdemar'){
      nodes().find(n=>n.className==='ae-stop').listeners.click();assert.deepEqual(calls.pop(),['journal',0]);
    }
    if(world==='necropolis'){
      nodes().find(n=>n.textContent==='Girar a la derecha').listeners.click();
      nodes().find(n=>n.textContent==='Examinar el indicio seleccionado').listeners.click();
      assert.deepEqual(calls.pop(),['material','nota']);
    }
    if(world==='umbravia'){
      nodes().find(n=>n.textContent==='Encender el farol').listeners.click();assert.equal(nodes().find(n=>n.className==='ae-stage').dataset.lit,'true');
    }
    data.progress.choice='ensayo';ui.update({...data.hour,stage:null,current:2});
    assert.equal(marker().length,1);marker()[0].listeners.click();assert.deepEqual(calls.pop(),['ending',null]);ui.destroy();
  }
});

test('La entrada abre el lugar actual y da foco al instrumento al explorar o reanudar', async () => {
  const {window, document} = await load('expedition-inventory.js');
  const room = {index:1, place:'La estación', items:[], links:[], visited:false};
  const first = {rooms:[{index:0, place:'El andén', items:[], links:[], visited:true},room], revision:0};
  const visited = {rooms:[first.rooms[0], {...room, visited:true, instrument:{title:'Mesa de señales'}}], revision:1};
  let writes = 0;
  window.FieldInstruments = {render(body, instrument) {
    const section = document.createElement('section');
    section.className = 'vd-taller';
    const heading = document.createElement('h4');
    heading.textContent = instrument.title;
    section.append(heading);
    body.append(section);
  }};
  const inventory = window.ExpeditionInventory.create(async request => {
    assert.equal(request.operation, 'visit');
    assert.equal(request.index, 1);
    writes++;
    return {inventory:visited};
  }, () => {});
  inventory.update(first, 1);
  assert.equal(inventory.startExploring(), true);
  assert.equal(inventory.node.open, true);
  assert.equal(document.activeElement.textContent, 'Explorar La estación');
  assert.equal(document.activeElement.scrolled, true);
  assert.equal(writes, 0);
  const visit = document.activeElement.listeners.click();
  document.activeElement = document.body;
  await visit;
  assert.equal(writes, 1);
  assert.equal(document.activeElement.textContent, 'Mesa de señales');
  assert.equal(document.activeElement.tabIndex, -1);
  assert.equal(inventory.startExploring(), true);
  assert.equal(document.activeElement.textContent, 'Mesa de señales');
  visited.rooms[1].instrumentSolved = true;
  inventory.update(visited, 1);
  assert.equal(inventory.startExploring(), false);
});

test('la ficha declara el objetivo, muestra su coste y conserva los objetos seleccionados al fallar',async()=>{
  const {window,document}=await load('expedition-inventory.js');
  runInNewContext(await source('mesa-de-juego.js'),{window,document});
  const points=(skill,available)=>({skill,available,max:10,penalty:2,solved:false,changed:available<10});
  const room={index:0,place:'Archivo',visited:true,items:['carta','ficha'].map(id=>({id,label:id,held:true,detail:'Detalle',contributed:true})),links:[],
    fieldNote:{objective:'Encuentra la firma',score:points('Observación',10)},
    assignment:{prize:1,complete:false,fragments:['Fragmento'],score:points('Intuición',10)}};
  const model={rooms:[room],revision:4},requests=[];
  const bag=window.ExpeditionInventory.create(async request=>{
    requests.push(request);
    const inventory=structuredClone(model),trialScore=points('Intuición',8);
    inventory.rooms[0].assignment.score=trialScore;inventory.revision++;
    return {inventory,trialScore};
  },()=>{},13);
  bag.update(model,0);
  const nodes=()=>bag.node.nodes(),texts=()=>nodes().map(n=>n.textContent).filter(Boolean).join(' ');
  assert.match(texts(),/Observación 10 de 10 puntos disponibles/);
  const selector=nodes().find(n=>n.dataset.focusKey==='trial');
  selector.value='assignment';selector.listeners.change();
  assert.match(texts(),/Intuición 10 de 10 puntos disponibles/);assert.match(texts(),/resta 2 puntos/);
  for(const box of nodes().filter(n=>n.type==='checkbox')){box.checked=true;box.listeners.change();}
  assert.equal(requests.length,0);
  await nodes().find(n=>n.textContent==='Crear ficha de contraste').listeners.click();
  assert.equal(requests.length,1);assert.equal(requests[0].trial,'assignment');
  assert.deepEqual(Array.from(requests[0].items),['carta','ficha']);
  assert.match(texts(),/Intuición 8 de 10 puntos disponibles/);
  assert.match(texts(),/La combinación no resuelve el objetivo elegido\. Error registrado\./);
  assert.doesNotMatch(texts(),/Ficha de contraste guardada/);
  assert.equal(nodes().filter(n=>n.type==='checkbox' && n.checked).length,2);
});

test('el instrumento conserva la lectura tras un error puntuado y distingue una interrupción de red',async()=>{
  const {window,document}=await load('expedition-inventory.js');
  for(const script of ['mesa-de-juego.js','field-instruments.js'])runInNewContext(await source(script),{window,document});
  const points=(available,solved=false)=>({skill:'Habilidad',available,max:10,penalty:2,solved,changed:true,awarded:solved?available:0});
  const room={index:0,place:'Andén',visited:true,items:[],links:[],instrumentSolved:false,instrumentScore:points(10),
    instrument:{kind:'lock',title:'Cierre',brief:'Completa el código',note:'Busca dos pares',tables:[]}};
  const model={rooms:[room],revision:3},answers=[];
  const bag=window.ExpeditionInventory.create(async request=>{
    answers.push(request.answer);
    if(answers.length===1)throw Object.assign(new Error('La lectura no coincide.'),{trialScore:points(8)});
    if(answers.length===2)throw new Error('Conexión interrumpida.');
    const saved=points(8,true);
    return {inventory:{revision:4,rooms:[{...room,instrumentScore:saved,instrumentSolved:true}]},trialScore:saved};
  },()=>{},13);
  bag.update(model,0);
  const nodes=()=>bag.node.nodes(),texts=()=>nodes().map(n=>n.textContent).filter(Boolean).join(' ');
  const form=nodes().find(n=>n.tag==='form'),input=nodes().find(n=>n.tag==='input');
  input.value='3141';await form.listeners.submit({preventDefault(){}});
  assert.equal(nodes().find(n=>n.tag==='form'),form);assert.equal(input.value,'3141');
  assert.match(texts(),/Habilidad 8 de 10 puntos disponibles/);assert.match(texts(),/La lectura no coincide\. Error registrado/);
  await form.listeners.submit({preventDefault(){}});
  assert.match(texts(),/Conexión interrumpida/);assert.doesNotMatch(texts(),/Error registrado/);
  input.value='3142';await form.listeners.submit({preventDefault(){}});
  assert.match(texts(),/8 de 10 puntos conseguidos/);assert.match(texts(),/Has conseguido 8 de 10 puntos de Habilidad/);
  assert.deepEqual(answers,['3141','3141','3142']);
});

test('la mesa parcial muestra únicamente los materiales del papel y puntúa solo cuando ofrece hipótesis',async()=>{
  const {window,document}=await load('valdemar-mesa.js');
  runInNewContext(await source('mesa-de-juego.js'),{window,document});
  const host=document.createElement('section');
  const sample={task:'Consulta la transcripción',soundTitle:'Grabación',transcript:'Pasos al final del pasillo',
    score:{skill:'Intuición',available:10,max:10,penalty:2,solved:false}};
  const texts=()=>host.nodes().map(n=>n.textContent).filter(Boolean).join(' ');
  window.montarMesa(host,sample,()=>assert.fail('Esta proyección no tiene una respuesta pública.'));
  assert.match(texts(),/Pasos al final del pasillo/);assert.doesNotMatch(texts(),/hipótesis|Web del caso|10 puntos|undefined/i);
  const full={...sample,note:'Nota del guardia',answers:['Oeste','Este']},sent=[];
  window.montarMesa(host,full,async answer=>{
    sent.push(answer);return {correct:answer===1,explanation:answer===1?'Llegó por el este.':null,
      score:{...sample.score,available:8,solved:answer===1,awarded:answer===1?8:0,changed:true}};
  });
  const options=host.nodes().filter(n=>n.type==='radio'),submit=host.nodes().find(n=>n.textContent==='Contrastar hipótesis');
  assert.match(texts(),/Intuición 10 de 10 puntos disponibles/);
  await submit.listeners.click();assert.equal(sent.length,0);
  options[0].checked=true;await submit.listeners.click();
  assert.match(texts(),/8 de 10 puntos disponibles/);assert.match(texts(),/Error registrado/);
  options[0].checked=false;options[1].checked=true;await submit.listeners.click();
  assert.match(texts(),/8 de 10 puntos conseguidos/);assert.match(texts(),/Llegó por el este/);
  assert.deepEqual(sent,[0,1]);assert.equal(submit.disabled,true);
});
