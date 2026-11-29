import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const script=await readFile(new URL('../web/editorial-challenges.js',import.meta.url),'utf8');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function fixture(month='2026-11'){
  const today='2026-11-29';
  const days=Array.from({length:new Date(Date.UTC(+month.slice(0,4),+month.slice(5),0)).getUTCDate()},(_,i)=>{
    const date=month+'-'+String(i+1).padStart(2,'0');
    const daily={id:'dia-'+date,title:'Carta '+(i+1),startsOn:date,endsOn:date,total:1,prize:1,earned:0,completed:0,
      state:date===today?'available':date<today?'closed':'upcoming',playable:date===today};
    if(date==='2026-11-27')Object.assign(daily,{state:'completed',completedOn:date,earned:1,completed:1});
    const weekly=date>='2026-11-23'&&date<=today?{id:'weekly',title:'La llave verde',state:'started',total:3,completed:2,earned:0,prize:2,startsOn:'2026-11-23',endsOn:today,playable:true}:null;
    return {date,daily,weekly,event:null};
  });
  return {month,today,days,eligible:true};
}
function harness(getMonth,signed=true){
  class Node{
    constructor(){this.dataset={};this.listeners={};this.children=new Map();this.isConnected=true;this.textContent='';this.innerHTML='';}
    querySelector(selector){if(!this.children.has(selector))this.children.set(selector,new Node());return this.children.get(selector);}
    querySelectorAll(){return [];}
    addEventListener(name,callback){this.listeners[name]=callback;}
    setAttribute(name,value){this[name]=value;}
    closest(){return this;}
    contains(){return false;}
    focus(){this.focused=true;}
  }
  const panel=new Node(),root=panel.querySelector('[data-personal-calendar]'),calls=[];
  const list=panel.querySelector('[data-challenges]');
  const api={isSignedIn:()=>signed,request:async path=>{calls.push(path);return path.includes('?month=')?getMonth(path.split('=').at(-1)):{items:[]};}};
  const window={GameAccountBridge:api};
  runInNewContext(script,{window,document:{getElementById:id=>id==='calendar-challenges'?panel:null}});
  return {mount:()=>window.EditorialChallenges.mount(),view:()=>window.EditorialChallenges.view(true),panel,root,list,calls,
    press(data,key){const target=new Node();target.dataset=data;root.listeners[key?'keydown':'click']({target,key,preventDefault(){}});},
    days:root.querySelector('[data-month-days]'),detail:root.querySelector('[data-day-info]'),title:root.querySelector('[data-month-title]')};
}
test('el calendario personal muestra días reales, etapas, fecha de resolución y acción de la edición activa',async()=>{
  const ui=harness(month=>fixture(month==='current'?'2026-11':month));
  await ui.mount();await tick();
  assert.equal(ui.days.innerHTML.match(/class="cal-date"/g).length,30);
  assert.ok(ui.days.innerHTML.startsWith('<span aria-hidden="true"></span>'.repeat(6)));
  assert.match(ui.days.innerHTML,/data-date="2026-11-29"[^>]+aria-current="date"/);
  assert.match(ui.detail.innerHTML,/La llave verde/);
  assert.match(ui.detail.innerHTML,/2 de 3 pruebas/);
  assert.match(ui.detail.innerHTML,/2 llaves para Código Valdemar/);
  assert.match(ui.detail.innerHTML,/data-open-edition="weekly"/);
  ui.press({date:'2026-11-27'});
  assert.match(ui.detail.innerHTML,/Completado el 27 nov/);
  assert.doesNotMatch(ui.detail.innerHTML,/data-open-edition="dia-2026-11-27"/);
  const card=new (ui.root.constructor)(),summary=card.querySelector('summary');
  const form={dataset:{challenge:'weekly'},closest:()=>card};
  ui.list.querySelectorAll=key=>key==='form[data-challenge]'?[form]:[card];
  ui.press({openEdition:'weekly'});
  assert.ok(card.open&&summary.focused);
  ui.press({date:'2026-11-30'},'ArrowRight');await tick();
  assert.match(ui.title.textContent,/diciembre/);
  assert.match(ui.days.innerHTML,/data-date="2026-12-01"[^>]*aria-pressed="true"/);
  ui.press({monthNav:'today'});await tick();assert.match(ui.title.textContent,/noviembre/);
});
test('los clics rápidos solo muestran el último mes solicitado',async()=>{
  let release;
  const ui=harness(month=>month==='2026-12'?new Promise(resolve=>{release=resolve;}):fixture(month==='current'?'2026-11':month));
  await ui.mount();await tick();ui.press({monthNav:'next'});ui.press({monthNav:'next'});
  await tick();assert.match(ui.title.textContent,/enero de 2027/);
  release(fixture('2026-12'));await tick();assert.match(ui.title.textContent,/enero de 2027/);
});
test('el total mensual cuenta una misión una vez y en su fecha de resolución',async()=>{
  const model=fixture();
  for(const day of model.days)if(day.weekly)Object.assign(day.weekly,{state:'completed',completed:3,completedOn:'2026-11-28',earned:2});
  const ui=harness(()=>model);
  await ui.mount();await tick();
  assert.equal(ui.root.querySelector('[data-month-total]').textContent,'2 retos completados · 3 llaves ganadas');
});

test('el día distingue puntos de la siguiente prueba, puntos ganados en toda la edición e históricos sin nota',async()=>{
  const model=fixture(), {daily,weekly}=model.days.at(-2);
  Object.assign(weekly,{trialPoints:16,score:{skill:'Inteligencia',available:8,max:10,solved:false}});
  Object.assign(daily,{trialPoints:0,score:{skill:'Inteligencia',available:10,max:10,solved:false}});
  Object.assign(model.days[26].daily,{trialPoints:0,score:{skill:'Inteligencia',solved:true,legacy:true}});
  const ui=harness(()=>model);await ui.mount();await tick();
  assert.match(ui.detail.innerHTML,/16 puntos de habilidad registrados · Prueba de Inteligencia · 8 de 10 puntos disponibles/);
  ui.press({date:'2026-11-27'});assert.match(ui.detail.innerHTML,/Puntuación histórica sin registrar/);
  assert.doesNotMatch(ui.detail.innerHTML,/0 puntos de habilidad registrados/);
});
test('las cuentas desconectadas ven el acceso al calendario sin datos personales',async()=>{
  const ui=harness(()=>{throw Error('consulta inesperada');},false);
  await ui.mount();assert.equal(ui.calls.length,0);
  assert.match(ui.view(),/data-action="auth-login"/);
  assert.doesNotMatch(ui.view(),/data-personal-calendar/);
});
test('un error de consulta mantiene la opción de reintentar y el mes vuelve a cargar',async()=>{
  let fail=true;
  const ui=harness(()=>{if(fail)throw Error('offline');return fixture();});
  await ui.mount();await tick();
  const retry=ui.root.querySelector('[data-month-retry]');
  assert.equal(retry.hidden,false);fail=false;ui.root.listeners.click({target:retry});
  await tick();assert.equal(retry.hidden,true);assert.match(ui.title.textContent,/noviembre/);
});
