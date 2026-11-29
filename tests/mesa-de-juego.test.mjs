import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const source=await readFile(new URL('../web/mesa-de-juego.js',import.meta.url),'utf8');
function fixture(){
  class Element{
    constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.attrs={};this.handlers={};this.textContent='';this.style={setProperty(){},removeProperty(){}};this.classList={toggle(){}};}
    append(...nodes){for(const node of nodes)this.insertBefore(node,null);}
    insertBefore(node,before){node.remove();this.children.splice(before?this.children.indexOf(before):this.children.length,0,node);node.parent=this;}
    replaceChildren(...nodes){for(const child of [...this.children])child.remove();this.append(...nodes);}
    remove(){if(this.parent){this.parent.children=this.parent.children.filter(node=>node!==this);this.parent=null;}}
    setAttribute(key,value){this.attrs[key]=value;}
    addEventListener(name,handler){this.handlers[name]=handler;}
    nodes(){return [this,...this.children.flatMap(node=>node.nodes())];}
    querySelector(selector){return this.nodes().find(child=>selector.startsWith('.')?child.className===selector.slice(1):child.tag===selector);}
    get firstChild(){return this.children[0]||null;}
    click(options={}){let prevented=false;this.handlers.click?.({preventDefault(){prevented=true;},...options});return prevented;}
  }
  const window={addEventListener(){}},document={createElement:tag=>new Element(tag),addEventListener(){}},host=new Element('div');
  runInNewContext(source,{window,document});
  const find=cls=>host.nodes().find(node=>node.className===cls);
  return {window,document,host,find};
}
test('el objetivo persiste en una sola ubicación al pasar de la investigación al reto y volver',()=>{
  const {window,host,find}=fixture(),dock=new host.constructor('aside');
  const view=window.MesaDeJuego.mount(host,{objective:'Contrasta los recibos',tutorial:'Examina el primer recibo.',progress:'Etapa 1',saved:'Guardando…'});
  const goal=find('mj-goal'),tutorial=find('mj-tutorial');
  view.dockObjective(dock);
  assert.ok(dock.nodes().includes(goal));assert.equal(find('mj-goal'),undefined);assert.equal(dock.hidden,false);
  assert.ok(tutorial.open);tutorial.open=false;
  view.update({saved:'Progreso guardado'});assert.equal(tutorial.open,false);
  assert.equal(dock.nodes().find(n=>n.className==='mj-save').textContent,'Progreso guardado');
  view.dockObjective(null);view.update({tutorial:'',saved:'',objective:'Examina las piezas del reto'});
  assert.equal(find('mj-goal'),goal);assert.equal(dock.hidden,true);assert.equal(tutorial.hidden,true);
});
test('el contexto común conserva sus controles al cambiar la etapa y utiliza solo acciones disponibles',()=>{
  const {window,host,find}=fixture(),calls=[];
  const view=window.MesaDeJuego.mount(host,{family:'umbravia',title:'Casa de prueba',progress:'Etapa 1',objective:'Orienta el croquis',
    tools:[{id:'bag',label:'Inventario',run:()=>calls.push(1)},{id:'sin-accion',label:'Ajeno'}]});
  assert.equal(find('mesa-juego').attrs['aria-label'],'Mesa de juego · Casa de prueba');
  assert.ok(!host.nodes().some(n=>n.textContent==='Casa de prueba'));
  assert.equal(find('mj-goal').textContent,'Orienta el croquis');
  const tool=find('mj-tool');
  assert.equal(tool.textContent,'Inventario');tool.click();
  assert.equal(find('mj-next').hidden,true);
  view.update({progress:'Etapa 2',tools:[{id:'bag',label:'Mochila',run:()=>calls.push(2)}],result:'Objeto encontrado.',
    next:{label:'Ir a la puerta',run:()=>calls.push(3)}});
  assert.equal(find('mj-tool'),tool);
  tool.click();find('mj-next').click();assert.deepEqual(calls,[1,2,3]);
  assert.equal(find('mj-result').attrs.role,'status');
  view.update({tools:[],next:null,objective:null,result:null});
  assert.equal(find('mj-tool'),undefined);assert.equal(find('mj-objective').hidden,true);
  view.destroy();assert.equal(host.children.length,0);
});

test('las responsabilidades del objetivo respetan modalidad, identidades y documentos disponibles',async()=>{
  const {window,host,find}=fixture();
  runInNewContext(await readFile(new URL('../web/aventura-escena.js',import.meta.url),'utf8'),{window});
  window.ValdemarCatalog={get:()=>({roleA:'Cotejas los registros.',roleB:'Orientas los mapas.'}),perspectives:()=>['Archivo','Cartografía']};
  const options={id:3,world:'valdemar',read:()=>({partner:{role:'B',name:'Aina'}}),playerName:()=>'Joel'};
  const record={role:'A',kind:'ledger',label:'Libro de escalas'},map={role:2,kind:'visual',label:'Carta costera'};
  const duties=(materials,mode)=>window.AventuraEscena.stageDuties(options,{materials},mode);
  const pair=duties([map],'duo');
  assert.deepEqual(Array.from(pair.duties,row=>[row.label,row.task]),[
    ['Aina · Archivo','Cotejas los registros.'],['Joel · Cartografía','Examina «Carta costera».']
  ]);
  assert.doesNotMatch(JSON.stringify(pair),/Libro de escalas/);
  const view=window.MesaDeJuego.mount(host,{objective:'Reconstituye el itinerario.',...pair});
  assert.equal(find('mj-duties').children.length,4);
  assert.match(find('mj-joint').textContent,/Compartid/);
  const solo=duties([record,map],'solo');
  view.update(solo);
  assert.deepEqual(Array.from(solo.duties,row=>row.label),['Archivo','Cartografía']);
  assert.match(find('mj-joint').textContent,/haces las dos partes/);
  for(const incomplete of [duties([record],'solo'),duties([record,map],'pending'),duties([{role:'AB'}],'duo')]){
    view.update(incomplete);
    assert.equal(find('mj-duties').hidden,true);
    assert.equal(find('mj-joint').hidden,true);
  }
});
test('la guía usa la acción local, conserva el enlace de respaldo y respeta los controles de privacidad',()=>{
  const {window,host,find}=fixture(),opened=[];
  const view=window.MesaDeJuego.mount(host,{family:'demo',help:{context:'demo',steps:['Lee la transcripción.']}});
  const link=find('mj-help');
  assert.equal(link.href,'/#como-se-juega');assert.equal(link.target,'_blank');
  assert.equal(link.click(),false);
  window.ComoSeJuega={open:(trigger,model)=>opened.push([trigger,model])};
  assert.equal(link.click(),true);assert.equal(opened[0][0],link);
  assert.equal(opened[0][1].context,'demo');assert.equal(opened[0][1].steps[0],'Lee la transcripción.');
  assert.equal(link.click({ctrlKey:true}),false);assert.equal(opened.length,1);
  view.update({help:false,progress:'',objective:'',result:'',next:null,tools:[]});
  assert.equal(find('mesa-juego').hidden,true);
  const next=window.MesaDeJuego.mount(host,{family:'archivo',help:{context:'archivo'}});
  assert.equal(host.children.length,1);assert.notEqual(find('mj-help'),link);
  view.destroy();assert.equal(host.children.length,1);next.destroy();
});

test('el presupuesto publicado conserva la respuesta al actualizar un fallo y reconoce un reintento',async()=>{
  const {window,document,host}=fixture();
  runInNewContext(await readFile(new URL('../web/valdemar-hour.js',import.meta.url),'utf8'),{window,document});
  const initial={key:'hour/2',skill:'Observación',max:10,penalty:2,errors:0,available:10,awarded:0,solved:false};
  const reduced={...initial,errors:1,available:8,changed:true};
  let repeated=false;
  const form=window.ValdemarHour.decision({task:'Contrasta el indicio',mode:'single',options:[{id:'a',label:'Primero'}],score:initial},1,{
    caseId:18,submit:async()=>({correct:false,feedback:'Revisa el recibo.',hour:{current:1},trialScore:{...reduced,changed:!repeated}})
  },()=>assert.fail('No debe avanzar al equivocarse'));
  host.append(form);
  assert.equal(form.firstChild.className,'mj-trial-score');
  const text=()=>form.firstChild.children.map(child=>child.textContent).join(' ');
  assert.match(text(),/Observación.*10 de 10.*resta 2 puntos.*mínimo de 0/);
  const input=form.querySelector('input');input.checked=true;input.handlers.change();
  await form.handlers.submit({preventDefault(){}});
  assert.match(text(),/8 de 10/);assert.equal(form.querySelector('input'),input);
  assert.match(form.querySelector('.vhour-status').textContent,/Error registrado.*8 de 10/);
  repeated=true;await form.handlers.submit({preventDefault(){}});
  assert.match(form.querySelector('.vhour-status').textContent,/ya estaba registrada.*8 de 10/);
  const floor={...reduced,errors:8,available:0};form.updateScore(floor);
  assert.match(text(),/0 de 10/);assert.equal(form.querySelector('input').checked,true);
  const {trialFeedback,trialScore}=window.MesaDeJuego;
  assert.match(trialFeedback({...floor,solved:true,awarded:0},true),/0 de 10 puntos de Observación/);
  assert.match(trialFeedback({...reduced,solved:true,awarded:8,changed:true},true),/Has conseguido 8 de 10/);
  assert.equal(trialFeedback({...reduced,legacy:true,solved:true},true),'Prueba completada anteriormente.');
  assert.equal(trialScore(null),null);
});

test('actualizar la puntuación personal por presencia mantiene la etapa y sus controles',async()=>{
  const {window}=fixture();
  runInNewContext(await readFile(new URL('../web/modalidad-juego.js',import.meta.url),'utf8'),{window});
  const previous={key:'hour/1',errors:0,available:10,solved:false};
  const current={...previous,errors:1,available:8};
  const data={hour:{current:0,score:previous},progress:{}};
  const changes=[];
  const view={update(){assert.fail('No hay que reconstruir los controles');},updateScore:score=>changes.push(score.available)};
  assert.ok(window.ModalidadJuego.syncProgress(data,{hour:{current:0,score:current},progress:{}},view,()=>{}));
  assert.equal(data.hour.score.available,8);assert.deepEqual(changes,[8]);
  assert.equal(window.ModalidadJuego.syncProgress(data,{hour:{current:0,score:previous},progress:{}},view,()=>{}),false);
});
