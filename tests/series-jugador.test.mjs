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
      click(host,'spot-0');click(host,'spot-1');
      play(host,step[role]);
      if(state.stage.vote){
        assert.equal(host.querySelector('.nv-commit').disabled,true);
        click(host,role==='A'?'vote-yes':'vote-no');
      }
      click(host,'send');
      assert.deepEqual([...answers.tray],step[role].answer);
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
  assert.equal(types.size,8);
});
function escapeHtml(text){
  return text.replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]));
}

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
