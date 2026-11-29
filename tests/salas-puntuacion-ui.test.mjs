import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const names=['mesa-de-juego','salas-mundos-catalogo','mansion-arcade','sala-temporada'];
const scripts=await Promise.all(names.map(name=>readFile(new URL('../web/'+name+'.js',import.meta.url),'utf8')));
const original={skill:'Observación',max:10,available:10,penalty:2,solved:false,changed:false,awarded:0};

function setup(number){
  const registry=new Map(),storage=new Map(),events=[],calls=[];
  class Element{
    constructor(){this.nodes=new Map();this.children=[];this.dataset={};}
    querySelector(key){
      if(key==='dialog[open]')return null;
      if(!this.nodes.has(key))this.nodes.set(key,new Element());
      return this.nodes.get(key);
    }
    querySelectorAll(){return [];}
    append(...children){this.children.push(...children);}
    replaceChildren(...children){this.children=children;}
    setAttribute(){} hasAttribute(){return false;} closest(){return null;}
    focus(){} after(){} before(){} contains(){return true;}
    dispatchEvent(event){events.push(event);}
  }
  let next,options,member='ana';
  const personal=new Map(),document={createElement:()=>new Element(),activeElement:{},body:{}};
  const window={GameAccountBridge:{isSignedIn:()=>true,playerId:()=>member,request:async(path,input)=>{
    if(input){
      calls.push(input);
      if(next.score)personal.set(member,next.score);
      return next;
    }
    const catalog=number===1?[{id:'archivo',title:'Archivo de Ada',prize:1}]:window.SalasMundosCatalogo[number].games;
    return {games:catalog.map(game=>({...game,score:personal.get(member)||original}))};
  }}};
  const context={window,document,HTMLElement:Element,CustomEvent:class{constructor(type,opts){Object.assign(this,{type},opts);}},
    sessionStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value),removeItem:key=>storage.delete(key)},
    customElements:{define:(tag,type)=>registry.set(tag,type),get:tag=>registry.get(tag)}};
  for(const script of scripts)runInNewContext(script,context);
  window.MesaDeJuego={...window.MesaDeJuego,mount:()=>({update(){},destroy(){}})};
  window.EstacionCompartida={mount(_slot,props){options=props;}};
  async function enter(user){
    member=user;
    const ada=number===1;
    const room=new (registry.get(ada?'mansion-arcade':'sala-temporada'))();
    Object.assign(room,{number,room:window.SalasMundosCatalogo[number],states:{},drafts:new Map(),scores:new Map(),won:new Set(),pending:new Set()});
    await room.load();
    const game=ada?room.games[0]:room.room.games[0];
    if(ada)room.clickControl({target:{closest:()=>({dataset:{act:'open',value:game.id}})}});
    else room.play(game.id);
    const draft=()=>ada?[...room.states[game.id].words]:[...room.draft(game)];
    function fill(){
      if(ada){
        ['SELLO','TINTA'].forEach((value,i)=>room.inputControl({target:{dataset:{field:'word'+i},value}}));
      }else for(const piece of game.pieces.slice(0,game.slots.length)){
        room.changePiece({hasAttribute:()=>false,dataset:{roomPiece:piece.id}});
      }
    }
    return {room,game,fill,draft,budget:()=>room.querySelector('[data-room-trial-score]').children[0].children,
      notice:()=>ada?room.notice:room.querySelector('[data-room-feedback]').textContent};
  }
  return {enter,events,calls,storage,options:()=>options,reply:value=>{next=value;}};
}

for(const number of [1,2,3,4])test('la sala '+number+' explica el saldo antes de responder, conserva el intento y entrega llaves con cero puntos',async()=>{
  const site=setup(number);
  const first=await site.enter('ana');
  assert.match(first.room.innerHTML,/data-room-trial-score/);
  assert.match(first.budget()[1].textContent,/10 de 10 puntos disponibles/);
  assert.match(first.budget()[2].textContent,/distinta.*resta 2.*mínimo de 0/);
  assert.equal(site.options().score.available,10);
  await first.room.check();assert.equal(site.calls.length,0);
  first.fill();const pieces=first.draft();
  const reduced={...original,available:8,changed:true};
  site.reply({correct:false,score:reduced,awarded:0});await first.room.check();
  assert.match(first.notice(),/Error registrado.*8 de 10/);
  assert.deepEqual(first.draft(),pieces);
  const again=await site.enter('ana');
  assert.deepEqual(again.draft(),pieces);assert.match(again.budget()[1].textContent,/8 de 10/);
  site.reply({correct:false,score:{...reduced,changed:false},awarded:0});await again.room.check();
  assert.match(again.notice(),/ya estaba registrada.*8 de 10/);
  const other=await site.enter('bea');
  assert.ok(other.draft().every(value=>!value));assert.match(other.budget()[1].textContent,/10 de 10/);
  const last=await site.enter('ana');
  const final={...original,available:0,solved:true,changed:true,awarded:0};
  site.reply({correct:true,awarded:last.game.prize,score:final});await last.room.check();
  assert.match(last.budget()[1].textContent,/0 de 10 puntos conseguidos/);
  assert.match(last.notice(),/Has ganado .*llave.*Has conseguido 0 de 10/);
  assert.equal(site.events.length,1);assert.equal(site.events[0].detail.awarded,last.game.prize);
  assert.equal(site.storage.size,0);
  const budget=last.room.querySelector('[data-room-trial-score]');budget.hidden=true;
  site.options().onScore({...final,changed:false});assert.equal(budget.hidden,true);
});
