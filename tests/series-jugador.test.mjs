import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {shop,inicio,vista,jugar,getStages} from '../series.mjs';

// A small in-memory DOM, with flat descendants for injected templates. These tests run
// the actual click handlers and server projections, without relying on the build output.
class Element {
  constructor(tag='div',cls=''){
    this.tag=tag;this.className=cls;this.children=[];this.parentNode=null;
    this.dataset={};this.style={setProperty(){}};
    this.classList={add(){},toggle(){},contains(){return false}};
    this.attributes={};this.listeners={};this.isConnected=true;
  }
  setAttribute(k,v){this.attributes[k]=String(v)}
  removeAttribute(k){delete this.attributes[k]}
  addEventListener(k,v){this.listeners[k]=v}
  removeEventListener(k){delete this.listeners[k]}
  append(...nodes){for(const node of nodes){node.parentNode=this;this.children.push(node)}}
  get firstElementChild(){return this.children[0]}
  set innerHTML(content){
    this.html=content;this.children=[];
    for(const a of content.matchAll(/<([\w]+)\b([^>]*)>/g)){
      const node=new Element(a[1],a[2].match(/class="([^"]*)"/)?.[1]||'');
      node.hidden=a[2].includes('hidden');
      node.dataset.nv=a[2].match(/data-nv="([^"]+)"/)?.[1];
      node.id=a[2].match(/id="([^"]+)"/)?.[1];
      this.append(node);
    }
  }
  get innerHTML(){return this.html||''}
  insertAdjacentHTML(where,html){let f=new Element();f.innerHTML=html;this.append(...f.children)}
  getBoundingClientRect(){return {top:18}}
  focus(){}
  scrollIntoView(){}
  nodes(){return [this,...this.children.flatMap(n=>n.nodes())]}
  querySelector(sel){return this.querySelectorAll(sel)[0]}
  querySelectorAll(sel){
    if(sel==='.nv-help summary')return this.nodes().filter(n=>n.tag==='summary');
    if(sel==='[data-nv^="spot-"]')return this.nodes().filter(n=>n.dataset.nv?.startsWith('spot-'));
    if(sel==='.nv-vote button')return this.nodes().filter(n=>n.dataset.nv?.startsWith('vote-'));
    if(sel==='[data-nv="invert"]')return this.nodes().filter(n=>n.dataset.nv==='invert');
    return this.nodes().filter(n=>sel.startsWith('.')?n.className.split(' ').includes(sel.slice(1)):n.tag===sel);
  }
  closest(){return this}
  remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(c=>c!==this)}
  replaceChildren(...n){this.children=[];this.append(...n)}
}
const source=name=>readFileSync(new URL('../web/'+name,import.meta.url),'utf8');
function client(){
  const document=Object.assign(new Element('document'),{createElement:n=>new Element(n),documentElement:{dataset:{fxMotion:'off'},matches:()=>true}});
  const window=Object.assign(new Element('window'),{
    Mundos:{},Cartelera:shop,DosCine(){return {destroy(){},hit(){},resolve(){}}},
    ValdemarHour:{filterByRole(){}},setInterval(){},clearInterval(){}
  });
  const env={window,document,matchMedia:()=>({matches:false}),MutationObserver:class{observe(){}disconnect(){}},
    URLSearchParams,location:{hash:''},setTimeout,clearTimeout};
  for(const name of ['dos-mandos','dos-mundos','modalidad-juego','series-jugador'])runInNewContext(source(name+'.js'),env);
  return env;
}
function play(host,{device:d,answer:a}){
  if(d.type==='diales'||d.type==='discos'){
    const changes=host.querySelectorAll('.dm-turn');
    assert.equal(changes.length,d.labels.length*2);
    a.forEach((v,i)=>{for(let n=0;n<=v;n++)changes[i*2].onclick()});
  }else{
    const keys=host.querySelectorAll('.dm-pick');
    for(const v of a.slice(d.type==='ruta'?1:0))keys[v].onclick();
  }
}
function click(host,name){
  const target=host.nodes().find(n=>n.dataset.nv===name);
  assert.ok(target,name);
  assert.ok(!target.disabled,'El botón '+name+' no está disponible');
  host.listeners.click({target});
}
test('Los mandos de las dos perspectivas aceptan las soluciones de todas las escenas publicadas',()=>{
  const {window}=client();
  let total=0;
  const types=new Set();
  for(const {id} of shop)for(const preview of [true,false]){
    const s=inicio(preview,id);
    for(const step of getStages(id,preview))for(const role of ['A','B']){
      const host=new Element(),state=vista(s,role);
      assert.deepEqual(Object.keys(state.stage.desks),[role]);
      let answers;
      const ui=window.DosMundos.mount(host,{state,role,act:async(input)=>{
        answers=input.answers;return jugar(s,role,input);
      },preview});
      const previous=state.history.at(-1)?.result;
      if(previous)assert.ok(host.firstElementChild.innerHTML.includes(escapeHtml(previous)));
      if(id>1){
        assert.equal(state.version,5);
        if(role==='B')click(host,'spot-1');
        click(host,'spot-0');click(host,'read');
        const own=state.stage.desks[role];
        assert.ok(host.querySelector('.nv-evidence').innerHTML.includes(escapeHtml(own.clue)));
        const cue=host.querySelector('.nv-evidence');
        assert.ok(cue.innerHTML.includes('nv-facsimile'));
        assert.ok(cue.innerHTML.includes('nv-ink'));
        click(host,'tick-0');
        const first=host.nodes().find(n=>n.dataset.nv==='tick-0');
        assert.equal(first.attributes['aria-pressed'],'true');
        click(host,'tick-0');assert.equal(first.attributes['aria-pressed'],'false');
        if(role==='A')click(host,'to-work');
        assert.ok(host.querySelector('.dm-strip'));
        if(!preview&&s.current===1&&role==='A')click(host,'confide');
      }else{
        assert.equal(state.version,4);
        click(host,'spot-0');click(host,'spot-1');
      }
      play(host,step[role]);
      if(state.stage.vote){
        assert.equal(host.querySelector('.nv-commit').disabled,true);
        click(host,role==='A'?'vote-yes':'vote-no');
      }
      click(host,'send');
      assert.deepEqual([...answers.tray],step[role].answer);
      if(id>1&&!preview&&state.current===1)assert.equal(answers.share,role==='A');
      if(id===1||preview)assert.ok(!('share' in answers));
      if(state.stage.vote)assert.equal(answers.air,role==='A');
      assert.equal(s.panels.length,role==='A'?1:0);
      types.add(step[role].device.type);total++;ui.destroy();
    }
    assert.ok(s.completed);
    const host=new Element(),state=vista(s,'A');
    const ui=window.DosMundos.mount(host,{state,role:'A',preview});
    const html=host.firstElementChild.innerHTML;
    assert.ok(html.includes(escapeHtml(state.history.at(-1).result)));
    assert.ok(html.includes(escapeHtml(state.ending.text)));
    if(preview)assert.ok(html.includes('href="/pareja/?caso='+id+'"'));
    ui.destroy();
  }
  assert.equal(total,768);
  assert.equal(types.size,9);
});
function escapeHtml(text){
  return text.replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]));
}
test('La selección acepta cualquier orden, permite quitar, sustituir y deshacer antes de confirmar',()=>{
  const {window}=client(),host=new Element();
  let tray,complete;
  for(const count of [2,1]){
    const gear=window.DosMandos(host,{type:'seleccion',options:['Postal','Foto','Carta','Recibo'],count},
      (v,ok)=>{tray=[...v];complete=ok;});
    const buttons=host.querySelectorAll('.dm-pick');
    buttons[3].onclick();
    assert.deepEqual(tray,[3]);assert.equal(complete,count===1);
    buttons[1].onclick();
    assert.deepEqual(tray,count===2?[1,3]:[1]);assert.equal(complete,true);
    assert.equal(buttons[1].attributes['aria-pressed'],'true');
    assert.equal(buttons[1].querySelector('.dm-badge').textContent,'✓');
    assert.match(host.querySelector('.dm-read').textContent,new RegExp(count+' / '+count));
    buttons[1].onclick();
    assert.equal(complete,false);assert.equal(buttons[1].attributes['aria-pressed'],'false');
    host.querySelectorAll('.dm-tool')[0].onclick();
    assert.deepEqual(tray,count===2?[1,3]:[1]);assert.equal(complete,true);
    gear.destroy();
  }
});
function freshState(role='A'){
  const desk={art:'/escena-2.jpg',item:'Visor & cable',from:['Placa',75,20],to:['Cámara',20,74],negative:true,medium:'seleccion',
    clue:'Lee <solo> el anverso',task:'Recoge las placas',device:{type:'seleccion',options:['Fría','Templada','Caliente'],count:2},
    secret:'He perdido el <reloj>',sharedAt:0,received:''};
  return {version:5,id:2,title:'Prueba',current:1,total:6,role,revision:0,history:[],roles:['Ana · A','Luis · B'],
    stage:{title:'La placa',brief:'Preparad el cuarto oscuro.',ready:[],bond:'Cautela',desks:{A:desk,...(role==='solo'?{B:{...desk,secret:'Otro secreto'}}:{})},
      relic:{item:'Pase',origin:'Primer día',use:'Lee su número a contraluz.'}}};
}
test('Las sumas de cantidades sin unidad no se presentan como pesas',()=>{
  const {window}=client(),host=new Element();
  const gear=window.DosMandos(host,{type:'peso',options:['2','8','15','31'],weights:[2,8,15,31],quantity:true,count:2},()=>{});
  const keys=host.querySelectorAll('.dm-pick');
  keys[3].onclick();keys[1].onclick();
  assert.equal(host.querySelector('.dm-sum').textContent,'Suma · 39');
  assert.ok(!host.querySelector('.dm-grams'));
  assert.ok(!host.querySelector('.dm-board').querySelector('.dm-icon'));
  assert.ok(!host.querySelector('.dm-scale').querySelector('svg'));
  gear.destroy();
});
test('Las ondas y los calcos permiten lectura manual o directa con el teclado',()=>{
  for(const medium of ['pulso','piano','ruta','cielo','discos']){
    const {window}=client(),host=new Element(),state=freshState();
    Object.assign(state.stage.desks.A,{negative:false,medium});
    const ui=window.DosMundos.mount(host,{state,role:'A'});
    click(host,'spot-0');
    const slider=host.querySelector('input');
    assert.ok(slider);assert.equal(host.querySelector('.nv-evidence').hidden,true);
    for(let i=0;i<100&&host.querySelector('.nv-evidence').hidden;i+=5)slider.oninput({target:{value:String(i)}});
    assert.equal(host.querySelector('.nv-evidence').hidden,false);
    assert.ok(host.querySelector('.nv-evidence').innerHTML.includes(escapeHtml(state.stage.desks.A.clue)));
    ui.destroy();
  }
});
test('Los cuatro escenarios dibujan para ambos papeles, se pausan y desechan sus animaciones',()=>{
  for(const fx of ['orfeo','martes','curva','monzon'])for(const role of ['A','B']){
    const callbacks=new Map(),drawing=[];
    let next=0,pause,observers=0;
    const record=name=>(...args)=>{
      for(const value of args)if(typeof value==='number')assert.ok(Number.isFinite(value));
      drawing.push(name);
      if(name.includes('Gradient'))return {addColorStop(){}};
    };
    const ctx=new Proxy({},{get:(target,key)=>target[key]||record(key)});
    const area=Object.assign(new Element(),{clientWidth:570,clientHeight:343});
    const window={matchMedia:()=>({matches:false,addEventListener(key,fn){pause=fn;}})};
    const document=Object.assign(new Element('document'),{documentElement:new Element(),createElement:()=>Object.assign(new Element(),{getContext:()=>ctx})});
    const observer=class {observe(){observers++}disconnect(){observers--}};
    runInNewContext(source('dos-cine.js'),{document,window,ResizeObserver:observer,MutationObserver:observer,
      requestAnimationFrame:fn=>{callbacks.set(++next,fn);return next;},cancelAnimationFrame:id=>callbacks.delete(id)});
    const cinema=window.DosCine(area,{art:'/escena-2.jpg',fx,role});
    assert.equal(callbacks.size,1);
    const tick=t=>{const [key,fn]=callbacks.entries().next().value;callbacks.delete(key);fn(t);};
    tick(0);assert.ok(drawing.includes('fillRect'));assert.ok(drawing.includes('createRadialGradient'));
    cinema.hit(30,65);cinema.resolve();tick(100);
    assert.ok(drawing.includes('stroke'));
    document.documentElement.dataset.fxMotion='off';pause();assert.equal(callbacks.size,0);
    document.documentElement.dataset.fxMotion='on';pause();assert.equal(callbacks.size,1);
    cinema.destroy();assert.equal(observers,0);assert.equal(callbacks.size,0);assert.equal(area.children.length,0);
  }
});
test('La confidencia llega durante una escena, conserva la mesa y distingue el envío de la espera',async()=>{
  const {window}=client(),host=new Element(),state=freshState();
  let sent;
  const ui=window.DosMundos.mount(host,{state,role:'A',act:async data=>{
    sent=data;
    const next=freshState();next.stage.desks.A.sharedAt=1;next.stage.ready=['A'];next.revision=2;
    return {mansion:next,correct:true};
  }});
  assert.ok(host.firstElementChild.innerHTML.includes('Lee su número a contraluz.'));
  assert.match(host.querySelector('.nv-write').innerHTML,/&lt;reloj&gt;/);
  click(host,'spot-1');host.querySelectorAll('.dm-pick')[1].onclick();
  click(host,'confide');click(host,'confide');
  assert.equal(host.querySelector('.nv-share').attributes['aria-pressed'],'false');
  click(host,'spot-0');
  const slider=host.querySelector('input');slider.oninput({target:{value:'100'}});
  assert.match(host.querySelector('.nv-evidence').innerHTML,/&lt;solo&gt;/);
  const input=host.querySelector('textarea');input.value='No se envía';input.oninput();
  click(host,'confide');
  const next=freshState();next.revision=1;next.stage.desks.A.received='Otra <pista>';next.stage.bond='Confianza';
  ui.update(next);
  assert.equal(host.querySelector('.nv-share').attributes['aria-pressed'],'true');
  assert.match(host.querySelector('.nv-inbox').innerHTML,/Otra &lt;pista&gt;/);
  assert.equal(host.querySelector('.nv-trust').textContent,'Confianza');
  assert.equal(host.querySelector('textarea').value,'No se envía');
  host.querySelectorAll('.dm-pick')[0].onclick();click(host,'send');
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(sent.answers.share,true);
  assert.deepEqual([...sent.answers.tray],[0,1]);
  assert.ok(!JSON.stringify(sent).includes('No se envía'));
  assert.match(host.querySelector('.nv-write').innerHTML,/Compartido en la escena 1/);
  assert.equal(host.querySelector('.nv-pending').hidden,false);
  assert.ok(!host.querySelector('.nv-share'));
  ui.destroy();
});
test('Una nota y una decisión en borrador se quedan en su papel al alternar en solitario',()=>{
  const {window}=client(),host=new Element(),state=freshState('solo');
  const ui=window.DosMundos.mount(host,{state,role:'solo'});
  click(host,'spot-0');click(host,'read');click(host,'confide');
  const input=host.querySelector('textarea');input.value='Solo para Ana';input.oninput();
  click(host,'swap');
  assert.equal(host.querySelector('.nv-share').attributes['aria-pressed'],'false');
  assert.match(host.querySelector('.nv-write').innerHTML,/Otro secreto/);
  click(host,'spot-0');click(host,'read');assert.equal(host.querySelector('textarea').value,'');
  click(host,'swap');
  assert.equal(host.querySelector('.nv-share').attributes['aria-pressed'],'true');
  assert.equal(host.querySelector('textarea').value,'Solo para Ana');
  ui.destroy();
});

test('El selector y las dos modalidades se montan por la ruta de pago de cada caso',async()=>{
  const {window,document}=client();
  let paid=0;
  for(const {id,title,hook} of shop)for(const mode of [null,'solo','duo']){
    const host=new Element();
    document.getElementById=k=>k===(id<=12?'valdemar-player':'md-game-host')?host:null;
    const bridge={isSignedIn:()=>true,playerId:()=>1,request:async(url)=>{
      assert.equal(url,'/api/valdemar/cases/'+id+'/mansion');
      const role=mode==='duo'?'B':'solo';
      const personal=vista(inicio(false,id),role);personal.stage.hintOptions=[];
      return {id,title,mode,partner:mode==='duo'?{id:7,role:'B'}:null,waitingForPartner:false,
        editorialPreview:false,edition:'mansion',mansionRevision:0,mansion:mode?personal:null};
    }};
    if(id<=12)window.ValdemarPlayer.render(id,bridge);
    else window.Mundos.mountGame(id,bridge);
    await new Promise(resolve=>setImmediate(resolve));
    assert.ok(!host.querySelector('.ser-error'));
    assert.equal(host.querySelector('h1')?.textContent,title);
    if(!mode){
      assert.equal(host.querySelector('.gm-option').firstElementChild.textContent,'Jugar en pareja');
      assert.equal(host.querySelector('.ser-hook').textContent,hook);
    }else{
      const own=host.querySelector('.ser-workspace').querySelector('.nv-game');
      assert.ok(own.innerHTML.includes(mode==='duo'?'B · ':'A · '));
      assert.equal(own.innerHTML.includes('Cambiar a '),mode==='solo');
    }
    if(id<=12)window.ValdemarPlayer.clear();else window.Mundos.clear();
    assert.equal(host.children.length,0);
    paid++;
  }
  assert.equal(paid,144);
});

test('El visor conserva pistas de 40 caracteres, con o sin espacios, y escapa su contenido',()=>{
  const {window}=client(),host=new Element(),state=vista(inicio(true,1),'A');
  const phrases=['X'.repeat(40),'La pista del vestíbulo → el ascensor sur','<b>Nota sin formato</b>'];
  state.stage.desks.A.strip=phrases;
  const ui=window.DosMundos.mount(host,{state,role:'A',preview:true});
  click(host,'spot-0');click(host,'spot-1');
  const html=host.querySelector('.nv-discovery').innerHTML;
  assert.ok(html.includes('nv-wide'));
  for(const phrase of phrases)assert.ok(html.includes('<span>'+escapeHtml(phrase)+'</span>'));
  ui.destroy();
});
