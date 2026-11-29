import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const componentSource=await readFile(new URL('../web/explorador-lup.js',import.meta.url),'utf8');
const collectionRoute='/#perfil?seccion=coleccion&ver=hallazgos';
const clues=[
  {role:'A',text:'El agua oscurece la superficie.'},
  {role:'B',text:'El canto se separa en láminas.'}
];
const finding={location:'Alféizar de Ada',partnerId:'mi-pareja',reward:10,
  names:[{value:'p',label:'Pizarra'},{value:'g',label:'Granito'},{value:'l',label:'Ladrillo'}],
  signs:[{value:'lam',label:'Láminas'},{value:'gra',label:'Granos'},{value:'por',label:'Poros'}]
};

const settle=()=>new Promise(resolve=>setImmediate(resolve));

function mount({collection=false,hash='',model={},caseId=15,standalone=false}={}){
  const calls=[];
  class Element {
    constructor(tag){
      this.tag=tag;this.children=[];this.attributes=new Map();this.events=new Map();
      this.isConnected=true;this.textContent='';
      this.dataset={};this.classList={add:name=>{this.className=name;}};
      this.dispatched=[];
    }
    get firstElementChild(){return this.children[0];}
    get open(){return Boolean(this.expanded);}
    set open(value){
      if(this.open===value)return;
      this.expanded=value;queueMicrotask(()=>this.events.get('toggle')?.());
    }
    append(...children){this.children.push(...children);}
    prepend(...children){this.children.unshift(...children);}
    replaceChildren(...children){this.children=children;}
    setAttribute(key,value){this.attributes.set(key,value);}
    removeAttribute(key){this.attributes.delete(key);}
    hasAttribute(key){return this.attributes.has(key);}
    getAttribute(key){return this.attributes.get(key)??null;}
    addEventListener(event,listener){this.events.set(event,listener);}
    dispatchEvent(event){this.dispatched.push(event);}
    closest(){return null;}
    querySelectorAll(){return [];}
    querySelector(){return null;}
    focus(){document.activeElement=this;}
    scrollIntoView(){this.scrolled=true;}
    nodes(){return [this,...this.children.flatMap(child=>child.nodes())];}
    find(tag){return this.nodes().find(node=>node.tag===tag);}
    byClass(name){return this.nodes().find(node=>node.className?.split(' ').includes(name));}
    byButton(text){return this.nodes().find(node=>node.tag==='button'&&node.textContent===text);}
    click(){this.events.get('click')();}
    text(){return this.nodes().map(node=>node.textContent).join(' ');}
  }
  const document={createElement:tag=>new Element(tag),head:new Element('head'),querySelector:()=>null,activeElement:null};
  const registry=new Map();
  const window={GameAccountBridge:{request:async(...args)=>{calls.push(args);return typeof model==='function'?model(...args):model;}}};
  class CustomEvent {constructor(type,options){this.type=type;Object.assign(this,options);}}
  runInNewContext(componentSource,{HTMLElement:Element,document,window,location:{hash},URLSearchParams,CustomEvent,
    requestAnimationFrame:callback=>callback(),customElements:{get:name=>registry.get(name),define:(name,cls)=>registry.set(name,cls)}});
  const Component=registry.get('lup-explorador'),component=new Component();
  if(collection)component.setAttribute('collection','');
  else component.setAttribute('case-id',String(caseId));
  if(standalone)component.setAttribute('standalone','');
  component.connectedCallback();
  async function open(){
    component.find('details').open=true;await settle();
  }
  return {component,open,calls,document};
}

for(const role of ['solo','A','B']){
  test('el diálogo independiente de Valdemar muestra la fotografía y los detalles de '+role,async()=>{
    const available=clues.filter(clue=>role==='solo'||clue.role===role);
    const {component,calls}=mount({caseId:1,standalone:true,
      model:(_url,body)=>({...finding,examined:body?.op==='examine',clues:available})});
    assert.equal(component.find('details').open,true);
    await settle();
    assert.deepEqual(calls,[['/api/valdemar/explorer/1',null,'GET']]);
    assert.equal(component.byClass('hallazgo-encuadre').find('img').src,'/mansion-hallazgo-alfeizar.webp');
    assert.equal(component.find('form'),undefined);
    component.byButton('Examinar la muestra').click();await settle();
    assert.equal(calls[1][1].op,'examine');
    assert.equal(calls[1][1].partnerId,finding.partnerId);
    assert.equal(calls[1][2],'POST');
    assert.equal(component.find('select'),undefined);
    const frame=component.byClass('hallazgo-encuadre'),note=component.byClass('hallazgo-nota');
    const views=component.byClass('hallazgo-vistas').children;
    assert.deepEqual(views.map(view=>view.textContent),available.map(clue=>clue.role==='A'?'Superficie mojada':'Canto roto'));
    assert.equal(frame.dataset.zoom,'false');
    for(const [i,clue] of available.entries()){
      views[i].click();
      assert.equal(frame.dataset.side,clue.role);
      assert.equal(frame.dataset.zoom,'true');
      assert.equal(note.textContent,clue.text);
      assert.equal(note.getAttribute('aria-live'),'polite');
      for(const view of views)assert.equal(view.getAttribute('aria-pressed'),String(view===views[i]));
    }
    component.byButton('Ver el alféizar completo').click();
    assert.equal(frame.dataset.zoom,'false');
    assert.equal(frame.dataset.side,'');
    const rows=component.nodes().filter(n=>n.tag==='label');
    assert.deepEqual(rows.map(n=>n.find('input').type),Array(6).fill('radio'));
    assert.deepEqual(rows.map(n=>n.find('input').name),['name','name','name','sign','sign','sign']);
    assert.deepEqual(rows.slice(0,3).map(n=>n.find('img').src),['a','b','c'].map(letter=>'/mansion-hallazgo-material-'+letter+'.webp'));
    component.byClass('hallazgo-volver').click();
    assert.ok(component.dispatched.some(event=>event.type==='lup-finding-close'&&event.bubbles));
    assert.ok(component.nodes().every(node=>!node.scrolled));
  });
}

test('conserva las elecciones tras un intento y recupera la ficha guardada al volver a abrir',async()=>{
  const discovery={name:'Pizarra',location:finding.location,description:'Láminas oscuras.',points:10};
  let saved=false;
  const model=(_url,input)=>{
    if(saved)return {discovery};
    if(input?.name==='p'&&input?.sign==='lam'){saved=true;return {discovery,awarded:10,points:10};}
    return {...finding,examined:true,clues,message:input?'Compara otra vez la muestra.':''};
  };
  const {component,calls}=mount({caseId:1,standalone:true,model});await settle();
  const radio=value=>component.nodes().find(node=>node.tag==='input'&&node.value===value);
  const choose=value=>{const control=radio(value);control.checked=true;control.events.get('change')();};
  const submit=()=>component.find('form').events.get('submit')({preventDefault(){}});
  const submitButton=()=>component.byButton('Comprobar identificación');
  assert.equal(submitButton().disabled,true);
  choose('g');assert.equal(submitButton().disabled,true);
  choose('lam');assert.equal(submitButton().disabled,false);
  component.byButton('Canto roto').click();submit();await settle();
  assert.equal(calls[1][1].name,'g');assert.equal(calls[1][1].sign,'lam');
  assert.equal(radio('g').checked,true);assert.equal(radio('lam').checked,true);
  assert.equal(component.byClass('hallazgo-encuadre').dataset.side,'B');
  assert.match(component.text(),/Compara otra vez/);
  choose('p');submit();await settle();
  assert.equal(component.find('a').href,collectionRoute);
  assert.match(component.text(),/Guardado en tu colección/);
  assert.ok(component.dispatched.some(event=>event.type==='lup-discovery'&&event.detail.caseId===1));
  const reopened=mount({caseId:1,standalone:true,model});await settle();
  assert.equal(reopened.component.find('a').href,collectionRoute);
  assert.match(reopened.component.text(),/Láminas oscuras/);
  assert.equal(reopened.component.find('form'),undefined);
});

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

test('los fragmentos del patio y el recorrido interior abren la nota en la mesa de Ada',async()=>{
  const {explorerCase}=await import('../explorador-lup.mjs');
  const data={valdemarCaseProgress:{paid:{1:{}}}};
  const story={id:1,title:'Valdemar',explorador:{stage:1,names:['a','b','c'],signs:{A:['a'],B:['b']}}};
  const endpoint=(_url,input,method)=>explorerCase({store:{saveMemberData:async()=>{}},uid:'one',scope:'paid',data,story,
    record:{mansionEdition:'mansion',mansion:{current:1}},mode:'solo',input,method});
  const {component}=mount({caseId:1,standalone:true,model:endpoint});await settle();
  const strips=()=>component.byClass('destellos-pieces').children;
  const play=id=>component.byClass('destellos-glass').children.find(key=>key.getAttribute('aria-label')===id).click();
  assert.equal(component.find('form'),undefined);assert.equal(strips().length,3);
  for(const name of ['Luna','Sol','Ancla'])play(name);
  component.byButton('Abrir el cajón de Ada').click();await settle();
  assert.match(component.text(),/dibujo del patio se corta/);
  strips()[0].click();strips()[2].click();strips()[1].click();strips()[2].click();
  component.byButton('Quitar el último').click();assert.equal(component.byButton('Abrir el cajón de Ada').disabled,true);
  play('Ancla');component.byButton('Abrir el cajón de Ada').click();await settle();
  assert.match(component.text(),/Elías estaba a mi lado en el patio/);assert.equal(component.find('a').href,collectionRoute);
  assert.equal(data.valdemarCaseProgress.paid[1].explorerLup.discovery.points,10);
});
