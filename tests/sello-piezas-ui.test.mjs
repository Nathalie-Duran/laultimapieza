import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const source=await readFile(new URL('../web/sellos-temporadas.js',import.meta.url),'utf8');

class Element {
  constructor(){this.dataset={};this.children=[];this.attributes={};this.events={};this.isConnected=true;}
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this.children=children;}
  setAttribute(key,value){this.attributes[key]=value;}
  getAttribute(key){return this.attributes[key];}
  addEventListener(event,listener){this.events[event]=listener;}
  focus(){this.focused=true;}
  get firstChild(){return this.children[0];}
}

async function mount({n=2,signed=true,earned=[],available=[],previousReady=true,complete=false}={}){
  const world=['mapa','expedicion','umbravia','necropolis'][n-1];
  const entries=Array.from({length:12},(_,i)=>({id:(n-1)*12+i+1,world,title:'Aventura '+(i+1)}));
  const box=new Element(),elements=new Map(),requests=[];
  box.querySelector=selector=>{
    if(!elements.has(selector))elements.set(selector,new Element());
    return elements.get(selector);
  };
  box.querySelectorAll=()=>[];
  const document={createElement:()=>new Element(),querySelector:()=>box};
  const window={ValdemarCatalog:{items:entries},MundosCatalogo:entries};
  runInNewContext(source,{window,document});
  const pass={number:n,previousReady,seal:{complete,earned}};
  const seasons=previousReady?[pass]:[{number:1,seal:{complete:false}},pass];
  const bridge={isSignedIn:()=>signed,request:async path=>{
    requests.push(path);
    if(path==='/api/valdemar/seasons')return {seasons,availableCases:available};
    if(path==='/api/valdemar/seals/'+n)return {number:n,title:'Fin de la temporada',epilogue:'La historia continúa.'};
    throw Error('Unexpected request '+path);
  }};
  window.SellosTemporada.mount(n,bridge);
  await new Promise(resolve=>setImmediate(resolve));
  return {get:box.querySelector,action:box.querySelector('.ss-actions').children.at(-1),requests};
}

test('el visitante puede entrar sin que se le atribuyan piezas pendientes',async()=>{
  const {action,get,requests}=await mount({signed:false});
  assert.equal(action.dataset.action,'auth-login');
  assert.ok(get('.ss-list ol').children.every(item=>item.dataset.won===undefined));
  assert.deepEqual(requests,[]);
});

test('elige la primera aventura disponible cuya pieza aún falta',async()=>{
  const {action,get}=await mount({earned:[1,2,4,5],available:[13,14,16,17,18]});
  assert.equal(get('[data-ss-count]').textContent,'4/12 piezas recuperadas');
  assert.equal(get('progress').value,4);
  assert.equal(get('.ss-list ol').children.filter(item=>item.dataset.won==='true').length,4);
  assert.equal(action.href,'#mundos-jugar?id=18');
});

test('si termina el bloque disponible, el acceso siguiente depende del pase y del sello anterior',async()=>{
  const paid=await mount({earned:[1,2,3,4],available:[13,14,15,16]});
  assert.equal(paid.action.href,'#suscripcion');
  const waiting=await mount({previousReady:false});
  assert.equal(waiting.action.href,'#mapa?seccion=sello');
});

test('el sello completo permite abrir y cerrar el epílogo que devuelve el servidor',async()=>{
  const earned=Array.from({length:12},(_,i)=>i+1);
  const {action,get,requests}=await mount({n:4,earned,complete:true});
  assert.equal(get('[data-ss-count]').textContent,'12/12 piezas recuperadas');
  assert.equal(action.textContent,'Leer el epílogo');
  await action.events.click();
  assert.equal(requests.at(-1),'/api/valdemar/seals/4');
  assert.equal(get('.ss-outcome').children[1].textContent,'La historia continúa.');
  await action.events.click();
  assert.equal(get('.ss-outcome').children.length,0);
  assert.equal(action.getAttribute('aria-expanded'),'false');
});
