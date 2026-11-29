import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const componentSource=await readFile(new URL('../web/explorador-lup.js',import.meta.url),'utf8');
const mesaSource=await readFile(new URL('../web/mesa-de-juego.js',import.meta.url),'utf8');
const collectionRoute='/#perfil?seccion=coleccion&ver=hallazgos';

const settled=()=>new Promise(resolve=>setImmediate(resolve));
function mount({collection=false,standalone=false,hash='',model={},answer}={}){
  const calls=[];
  class Element {
    constructor(tag){
      this.tag=tag;this.children=[];this.attributes=new Map();this.events=new Map();
      this.isConnected=true;this.textContent='';this.dataset={};this.style={setProperty(){}};
      this.classList={add(){}};
    }
    append(...children){this.children.push(...children);for(const child of children)child.parent=this;}
    prepend(...children){this.children.unshift(...children);for(const child of children)child.parent=this;}
    replaceChildren(...children){this.children=[];this.append(...children);}
    get firstElementChild(){return this.children[0];}
    closest(){return null;}
    setAttribute(key,value){this.attributes.set(key,value);}
    removeAttribute(key){this.attributes.delete(key);}
    hasAttribute(key){return this.attributes.has(key);}
    getAttribute(key){return this.attributes.get(key)??null;}
    addEventListener(event,listener){this.events.set(event,listener);}
    dispatchEvent(event){this.events.get(event.type)?.(event);if(event.bubbles)this.parent?.dispatchEvent(event);}
    querySelectorAll(selector){return this.nodes().slice(1).filter(node=>selector.split(',').some(part=>{
      const [tag,cls]=part.trim().split('.');
      return (!tag||tag===node.tag)&&(!cls||node.className===cls);
    }));}
    querySelector(selector){return this.querySelectorAll(selector)[0]||null;}
    focus(){document.activeElement=this;}
    remove(){if(this.parent){this.parent.children=this.parent.children.filter(node=>node!==this);this.parent=null;}this.isConnected=false;}
    showModal(){this.open=true;}
    close(){this.open=false;this.events.get('close')?.();}
    scrollIntoView(){this.scrolled=true;}
    nodes(){return [this,...this.children.flatMap(child=>child.nodes())];}
    find(tag){return this.nodes().find(node=>node.tag===tag);}
    text(){return this.nodes().map(node=>node.textContent).join(' ');}
  }
  const document={createElement:tag=>new Element(tag),body:new Element('body'),head:new Element('head'),querySelector:()=>null,activeElement:null};
  const registry=new Map();
  const window={GameAccountBridge:{request:async(...args)=>{calls.push(args);return answer?answer(...args):model;}}};
  runInNewContext(mesaSource,{window,document});
  runInNewContext(componentSource,{HTMLElement:Element,document,window,location:{hash},URLSearchParams,CustomEvent,
    requestAnimationFrame:callback=>callback(),customElements:{get:name=>registry.get(name),define:(name,cls)=>registry.set(name,cls)}});
  const Component=registry.get('lup-explorador'),component=new Component();
  if(collection)component.setAttribute('collection','');
  else component.setAttribute('case-id','15');
  if(standalone)component.setAttribute('standalone','');
  component.connectedCallback();
  async function open(){
    const details=component.find('details');details.open=true;details.events.get('toggle')();
    await settled();
  }
  return {component,open,calls,document,window};
}

test('la actividad se explica antes de abrirla y permite volver al hallazgo ya guardado',async()=>{
  const model={discovery:{name:'Cuarzo',caseTitle:'Caso de muestra',category:'Mineral',location:'Taller',description:'Cuarzo ahumado',points:10}};
  const {component,open,calls}=mount({model});
  const summary=component.find('summary').text();
  assert.match(summary,/Hallazgo de la aventura/);
  assert.match(summary,/Actividad opcional\. Identifica una muestra del escenario para añadirla a tu colección\./);
  assert.equal(calls.length,0);
  await open();
  assert.equal(calls[0][0],'/api/valdemar/explorer/15');
  assert.match(component.find('article').text(),/Cuarzo ahumado/);
  const link=component.find('a');
  assert.equal(link.textContent,'Ver mis hallazgos');
  assert.equal(link.href,collectionRoute);
});

test('el enlace a Mis hallazgos deja abierta y enfocada la colección del perfil',async()=>{
  const {component,document,open,calls}=mount({collection:true,hash:collectionRoute.slice(1),model:{total:0,points:0,entries:[]}});
  const summary=component.find('summary');
  assert.match(summary.text(),/Mis hallazgos/);
  assert.match(summary.text(),/Las muestras que has identificado en tus aventuras\./);
  assert.equal(component.find('details').open,true);
  assert.equal(document.activeElement,summary);
  await open();
  assert.equal(calls[0][0],'/api/valdemar/explorer');
  assert.match(component.text(),/Hallazgo de la aventura/);
});

const participants=[{role:'A',name:'Lina'},{role:'B',name:'Marc'}];
const observation={key:'explorer',skill:'Observación',max:10,penalty:2,errors:1,available:8,awarded:0,solved:false};
const witness=[{value:'m-a',label:'Fragmento claro'},{value:'m-b',label:'Fragmento veteado'}];
const readings=[{value:'s-a',label:'Presenta estrías'},{value:'s-b',label:'Conserva el borde liso'}];
function byButton(component,label){
  const button=component.nodes().find(node=>node.tag==='button'&&node.textContent===label);
  assert.ok(button,label);return button;
}
async function click(control){
  assert.ok(!control.disabled,'control habilitado');control.events.get('click')();await settled();
}
function choose(component,name,value){
  const input=component.nodes().find(node=>node.tag==='input'&&node.name===name&&node.value===value);
  assert.ok(input,name);input.checked=true;input.events.get('change')();
}

test('el duelo solo acepta el primer envío; reserva el marcador y permite volver a consultar tras un fallo', async()=>{
  let examined=false,submitted=false,finished=false,failRead=false,release;
  const answer=async(url,input,method)=>{
    assert.equal(url,'/api/valdemar/explorer/15');
    if(method==='POST'){
      assert.equal(input.partnerId,'pareja-ficticia');
      if(input.op==='examine')examined=true;
      else{
        assert.equal(input.op,'identify');assert.equal(input.name,'m-b');assert.equal(input.sign,'s-a');
        await new Promise(resolve=>{release=resolve;});submitted=true;
      }
    }else if(failRead){failRead=false;throw Error('Lectura interrumpida');}
    const state=finished?'finished':submitted?'waiting':'open';
    return {examined,partnerId:'pareja-ficticia',score:finished?{...observation,errors:2,available:6}:observation,duel:{state,role:'A',participants,
      ...(finished?{result:{winner:'B',scores:{A:1,B:2},own:{identification:true,evidence:false}}}:{})},
      ...(state==='open'&&examined?{names:witness,signs:readings,
        image:'/hallazgo-campo-15.webp',location:'Mesa de pruebas',clues:[{role:'A',text:'Observación privada de Lina.'}]}:{})};
  };
  const {component,calls}=mount({standalone:true,answer});await settled();
  await click(byButton(component,'Examinar mi muestra'));
  assert.match(component.text(),/8 de 10 puntos disponibles/);assert.match(component.text(),/resta 2 puntos/);
  assert.match(component.text(),/Observación privada de Lina/);
  assert.doesNotMatch(component.text(),/[012]\/2 puntos|gana el duelo|Empate/);
  const send=byButton(component,'Enviar mi respuesta');assert.equal(send.disabled,true);
  choose(component,'name','m-b');assert.equal(send.disabled,true);
  choose(component,'sign','s-a');assert.equal(send.disabled,false);
  const submit=component.find('form').events.get('submit');
  submit({preventDefault(){}});submit({preventDefault(){}});
  assert.equal(calls.filter(([,input])=>input?.op==='identify').length,1);
  release();await settled();
  assert.match(component.text(),/Marc/);assert.match(component.text(),/Respuesta guardada/);
  assert.doesNotMatch(component.text(),/puntos disponibles|puntos de Observación|puntos de duelo/);
  assert.equal(component.find('input'),undefined);assert.doesNotMatch(component.text(),/[012]\/2 puntos|gana el duelo|Empate/);
  failRead=true;await click(byButton(component,'Actualizar resultado'));assert.match(component.text(),/Lectura interrumpida/);
  await click(byButton(component,'Volver a consultar'));assert.match(component.text(),/Respuesta guardada/);
  finished=true;await click(byButton(component,'Actualizar resultado'));
  assert.match(component.text(),/Marc gana el duelo/);assert.match(component.text(),/1\/2 puntos/);assert.match(component.text(),/2\/2 puntos/);
  assert.match(component.text(),/quedan 6 de 10 puntos de Observación/);
  assert.doesNotMatch(component.text(),/Observación privada de Lina|Fragmento veteado|Presenta estrías/);
  assert.equal(calls.filter(([,input])=>input?.op==='identify').length,1);
});

test('la colección distingue una ficha con cero de otra sin puntuación histórica',async()=>{
  const entries=[{caseId:1,caseTitle:'Mansión',name:'Piedra',points:0},{caseId:22,caseTitle:'Taller',name:'Sello',points:null}];
  const {component,open}=mount({collection:true,model:{total:2,points:0,entries}});
  await open();
  const [first,second]=component.querySelectorAll('article');
  assert.match(first.text(),/Piedra.*0 puntos de Observación/);
  assert.match(second.text(),/Sello.*Puntuación no registrada/);assert.doesNotMatch(second.text(),/null|undefined|\d+ puntos/);
});

test('un empate a dos guarda la ficha del primer participante aunque su nota personal sea cero',async()=>{
  let finished=false;
  const {component}=mount({standalone:true,answer:async()=>({
    score:{...observation,errors:5,available:0,awarded:0,solved:finished},points:0,
    duel:{role:'A',participants,state:finished?'finished':'waiting',
      ...(finished?{result:{winner:null,scores:{A:2,B:2},own:{identification:true,evidence:true}}}:{})},
    ...(finished?{discovery:{name:'Muestra',points:0}}:{})
  })});
  await settled();assert.doesNotMatch(component.text(),/puntos de Observación|Empate/);
  let saves=0;component.addEventListener('lup-discovery',()=>saves++);finished=true;
  await click(byButton(component,'Actualizar resultado'));
  assert.match(component.text(),/Empate.*2\/2 puntos de duelo.*0 puntos de Observación/);
  assert.equal(saves,1);
});

test('el hallazgo individual presenta el saldo del servidor y guarda la ficha incluso con cero puntos',async()=>{
  let tries=0;
  const base={examined:true,category:'Mineral',location:'Taller',clues:[{role:'A',text:'Veta oscura'}],names:witness,signs:readings};
  const {component}=mount({standalone:true,answer:async(url,input)=>{
    if(!input)return {...base,score:{...observation,available:2}};
    if(++tries===1)return {...base,score:{...observation,changed:true,available:0},correct:false,message:'Revisa el detalle.'};
    return {score:{...observation,changed:true,solved:true,available:0},correct:true,awarded:0,points:0,discovery:{caseId:15,name:'Piedra',points:0}};
  }});
  await settled();assert.match(component.text(),/2 de 10 puntos disponibles/);
  let saves=0;component.addEventListener('lup-discovery',()=>saves++);
  choose(component,'name','m-a');choose(component,'sign','s-b');
  component.find('form').events.get('submit')({preventDefault(){}});await settled();
  assert.match(component.text(),/Error registrado.*0 de 10/);
  choose(component,'sign','s-a');component.find('form').events.get('submit')({preventDefault(){}});await settled();
  assert.equal(saves,1);assert.match(component.text(),/Hallazgo guardado en tu colección\. 0 puntos de Observación/);
});

test('el hallazgo individual abre directamente el estuche y mantiene el regreso dentro de la aventura',async()=>{
  const {component,calls}=mount({standalone:true,model:{category:'Mineral',reward:10,location:'Taller',examined:false}});
  await settled();
  assert.equal(component.find('summary'),undefined);
  assert.ok(byButton(component,'Examinar la muestra'));assert.doesNotMatch(component.text(),/Duelo|contrincante/);
  let closed=0;component.addEventListener('lup-finding-close',()=>closed++);
  await click(byButton(component,'Volver a la aventura'));
  assert.equal(closed,1);assert.equal(calls.length,1);
});

test('el acceso de la barra abre y cierra un solo diálogo sin perder la pestaña ni el borrador del jugador',async()=>{
  const {document,window}=mount();
  let observer;
  class Observer{
    constructor(refresh){this.refresh=refresh;}
    observe(){observer=this;}
    disconnect(){this.off=true;}
  }
  const location={hash:'#valdemar-jugar?id=3&seccion=evidencias'};
  const scene=await readFile(new URL('../web/aventura-escena.js',import.meta.url),'utf8');
  runInNewContext(scene,{window,document,MutationObserver:Observer,location});
  const frame=document.createElement('section'),nav=document.createElement('nav'),draft=document.createElement('textarea');
  document.body.append(frame);frame.append(nav,draft);
  frame.dataset.playMode='pending';frame.dataset.caseView='evidencias';draft.value='La marca del sello coincide.';
  const entry=window.AventuraEscena.mountExplorer(nav,frame,3);
  const trigger=nav.find('button');assert.equal(trigger.hidden,true);assert.equal(trigger.dataset.gameFinding,'3');
  frame.dataset.playMode='duo';observer.refresh();assert.equal(trigger.hidden,false);
  assert.equal(trigger.getAttribute('aria-haspopup'),'dialog');
  await click(trigger);await click(trigger);
  const sheet=document.body.find('dialog');assert.equal(sheet.open,true);assert.equal(document.activeElement,sheet.find('h2'));
  assert.equal(document.body.querySelectorAll('dialog').length,1);
  assert.equal(sheet.find('lup-explorador').getAttribute('case-id'),'3');assert.equal(sheet.find('lup-explorador').hasAttribute('standalone'),true);
  await click(byButton(sheet,'Volver a la partida'));
  assert.equal(document.body.find('dialog'),undefined);assert.equal(document.activeElement,trigger);
  assert.equal(location.hash,'#valdemar-jugar?id=3&seccion=evidencias');
  assert.equal(frame.dataset.caseView,'evidencias');assert.equal(draft.value,'La marca del sello coincide.');assert.equal(draft.parent,frame);
  assert.equal(nav.querySelectorAll('button').length,1);
  await click(trigger);document.body.find('dialog').close();
  assert.equal(document.activeElement,trigger);assert.equal(document.body.find('dialog'),undefined);
  await click(trigger);frame.dataset.playMode='pending';observer.refresh();
  assert.equal(document.body.find('dialog'),undefined);assert.equal(trigger.hidden,true);
  entry.destroy();assert.equal(observer.off,true);assert.equal(nav.children.length,0);
});
