import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {initial,view,move} from '../ada-jardin.mjs';

const routeToReeds=['cisterna-pequeno','pequeno-grande','cisterna-pequeno','pequeno-grande','pequeno-grava','grande-pequeno','pequeno-grava','grande-juncos'];
const routeToGravel=['cisterna-grande','cisterna-pequeno','pequeno-grava','grande-pequeno','grande-juncos','cisterna-grande','grava-cisterna','grande-grava'];
function fill(state,sequence){
  for(const value of sequence){
    assert.ok(move(state,'A',{action:'trasvasar',value}).changed,value);
    assert.equal(Object.values(state.water).reduce((sum,n)=>sum+n,0),12);
    assert.ok(Object.values(state.water).every(n=>Number.isInteger(n)&&n>=0));
    assert.ok(state.water.grande<=5 && state.water.pequeno<=3);
  }
}
function sound(state){
  for(const id of ['grava','juncos'])assert.ok(move(state,'B',{action:'sondar',value:id}).changed);
}
function refusesWithoutChanges(state,role,input){
  const before=structuredClone(state);
  const result=move(state,role,input);
  assert.equal(result.changed,false);
  assert.deepEqual(state,before);
  return result;
}

test('jardín: separación por papel, errores y conservación del agua',()=>{
  const state=initial();
  assert.equal(view(state,'solo'),null);
  assert.equal(view(state,'B').beds[0].reading,null);
  assert.equal(view(state,'B').jugs,undefined);
  assert.equal(view(state,'A').windows,undefined);
  for(const [role,action,value] of [
    ['A','sondar','grava'],['B','trasvasar','cisterna-grande'],['A','observar','umbral'],
    ['A','trasvasar','grande-grava'],['A','trasvasar','grava-juncos'],
    ['B','sondar','__proto__'],['B','sondar',{}],['A','trasvasar',{}],
    ['B','observar','muro'],['A','ensayar'],['solo','sondar','grava']
  ])refusesWithoutChanges(state,role,{action,value});
  sound(state);
  assert.equal(view(state,'A').sondasListas,true);
  assert.ok(refusesWithoutChanges(state,'A',{action:'ensayar'}).judged);
  refusesWithoutChanges(state,'B',{action:'sondar',value:'grava'});
  fill(state,['cisterna-grande','grande-pequeno']);
  assert.deepEqual(state.water,{cisterna:7,grande:2,pequeno:3,grava:0,juncos:0});
  fill(state,['pequeno-grava']);
  assert.equal(view(state,'B').beds[0].reading.height,1.5);
  fill(state,['grava-cisterna','grande-cisterna']);
  assert.deepEqual(state.water,initial().water);
});

test('jardín: ambas descargas, prueba reversible y confirmación cruzada',()=>{
  for(const [sequence,mark,correct,wrong] of [[routeToReeds,'Rueda','muro','umbral'],[routeToGravel,'Garza','umbral','muro']]){
    let state=initial();
    sound(state);fill(state,sequence);
    const target=view(state,'B').beds.map(b=>b.reading.height);
    assert.deepEqual(target,[2,2]);
    assert.ok(move(state,'A',{action:'ensayar'}).changed);
    assert.equal(view(state,'A').testMark,mark);
    assert.equal(view(state,'B').testMark,undefined);
    assert.ok(view(state,'B').testRunning);
    refusesWithoutChanges(state,'A',{action:'trasvasar',value:'grava-cisterna'});
    assert.ok(move(state,'A',{action:'cerrar'}).changed);
    assert.ok(move(state,'A',{action:'ensayar'}).changed);
    const failed=move(state,'B',{action:'observar',value:wrong});
    assert.ok(failed.changed && failed.judged && !failed.solved);
    assert.equal(state.testWindow,null);assert.equal(state.water.grava,4);
    assert.ok(move(state,'A',{action:'ensayar'}).changed);
    state=JSON.parse(JSON.stringify(state));
    const success=move(state,'B',{action:'observar',value:correct});
    assert.ok(success.changed&&success.solved&&success.judged);assert.match(view(state,'B').reveal,/semillero/);
    assert.equal(view(state,'A').reveal,view(state,'B').reveal);
    refusesWithoutChanges(state,'B',{action:'observar',value:correct});
    refusesWithoutChanges(state,'A',{action:'ensayar'});
  }
});

test('jardín: los controles accesibles de ambos puestos accionan el motor por su interfaz pública',async()=>{
  const window={};runInNewContext(await readFile(new URL('../web/ada-jardin.js',import.meta.url),'utf8'),{window});
  class Element{
    children=[];attrs={};events={};style={setProperty(k,v){this[k]=v;}};
    constructor(tag,cls,text){this.tag=tag;this.className=cls;this.text=text||'';}
    get textContent(){return this.text+this.children.map(item=>item.textContent).join('');}
    append(...items){this.children.push(...items);}
    addEventListener(type,f){this.events[type]=f;}
    setAttribute(key,value){this.attrs[key]=String(value);}
    all(){return [this,...this.children.flatMap(node=>node.all())];}
  }
  const state=initial();
  const scene=role=>window.AdaStations.jardin.render(view(state,role),role,(...args)=>new Element(...args),
    (action,value)=>move(state,role,{action,value}));
  const button=(node,name)=>node.all().find(child=>child.tag==='button'&&child.textContent===name);
  assert.ok(button(scene('A'),'Abrir caudal de ensayo').disabled);
  button(scene('B'),'Sondear bancal de grava').events.click();
  button(scene('B'),'Sondear bancal de juncos').events.click();
  assert.match(scene('B').textContent,/Raya de aforo/);
  button(scene('A'),'Llenar desde la cisterna').events.click();
  const gauge=scene('A').all().find(node=>node.attrs.role==='meter'&&node.attrs['aria-label']==='Aforador de latón');
  assert.equal(gauge.attrs['aria-valuenow'],'5');
  button(scene('A'),'Devolver a la cisterna').events.click();
  fill(state,routeToReeds);
  button(scene('A'),'Abrir caudal de ensayo').events.click();
  assert.match(scene('A').textContent,/Testigo levantado · Rueda/);
  assert.doesNotMatch(scene('B').textContent,/Testigo levantado/);
  button(scene('B'),'Rueda · Mirilla del muro').events.click();
  assert.match(scene('B').textContent,/sobres que guardó Ada siguen secos/);
});
