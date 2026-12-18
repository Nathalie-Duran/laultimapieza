import {fotos,puedeLeer,visibleScene} from './indicios.js';
import {at,nights,escape as e,ending,pad} from './aventura.js';
import {archivoDiario,ficha} from './sesiones.js';

// The server supplies only the pages that have been recovered in this game.
const initial=[
 ['C','Restauradora de fotografías en Barcelona. Ha recibido una postal sin remitente.'],
 ['V','Hermana de Clara. Desapareció en San Elías hace 27 años, cuando tenía once.'],
 ['M','Amigo de infancia de Clara. Investiga desde el archivo de San Elías.'],
 ['G','Padre de Clara y Vera. Conservaba varias tomas de cada retrato en su estudio.']
];
export function notebook(state){
 const {index,phase,history={}}=state;
 const count=index+Number(phase==='reveal'||phase==='done');
 const {facts=[],questions=[],extras=[],names:labels=[],identity}=archivoDiario||{};
 const names=Object.fromEntries(labels.filter(([n])=>n<=count).map(([,k,text])=>[k,text]));
 const metVera=index>=24&&!!identity;
 const entries=facts.slice(0,count).map(([keys,text],i)=>({keys,text,n:i+1,extra:[]}));
 for(const [n,keys,text,owner] of extras){
  if(!owner||puedeLeer(state,owner))entries[n-1]?.extra.push({keys,text});
 }
 const cards=new Map();
 function record(key,n,text){
  if(key==='I'&&metVera)key='V';
  const name=key==='V'&&metVera?identity.name:names[key];
  if(!cards.has(key))cards.set(key,{name,events:[]});
  cards.get(key).events.unshift({n,text});
 }
 initial.forEach(([key,text])=>{if(names[key])record(key,0,text)});
 for(const item of entries)for(const {keys,text} of [item,...item.extra])for(const key of keys)record(key,item.n,text);
 if(metVera)for(const key of "VH")record(key,24.5,identity.text);
 const cases=questions.filter(([since])=>count>=since&&(since!==12||index>=12||puedeLeer(state,'a'))).map(([,until,q])=>({q,answer:until===25?(metVera?identity.text:null):until&&until<=count?entries[until-1]?.text:null}));
 return {count,entries:entries.reverse(),cards:[...cards.values()].sort((a,b)=>b.events[0].n-a.events[0].n),cases,final:phase==='done'?ending(history):null};
}
const source=n=>n===24.5?'Sesión 05 · Apertura':n?'Sesión '+pad(Math.ceil(n/6))+' · Prueba '+((n-1)%6+1):'Inicio';
export function journalBody(state,tab,opener=()=>""){
 const {count,entries,cards,cases,final}=notebook(state);
 const tabs=[['journal','Historia'],['cast','Personajes'],['questions','Preguntas'],['notes','Mis notas']];
 const nav='<nav class="diary-tabs" aria-label="Secciones del diario">'+tabs.map(([id,label])=>`<button data-do="${id}" ${tab===id?'aria-current="page"':''}>${label}</button>`).join('')+'</nav>';
 if(tab==='notes')return nav;
 if(tab==='cast')return nav+'<p class="fine">Las fichas más recientes aparecen primero. Abre un nombre para revisar su historia.</p>'+cards.map(({name,events})=>`<details class="dossier"><summary><span aria-hidden="true">${e(name[0])}</span><strong>${e(name)}</strong><small>${source(events[0].n)}</small></summary>${events.map(({n,text})=>`<div class="diary-line"><small>${source(n)}</small><p>${e(text)}</p></div>`).join('')}</details>`).join('');
 if(tab==='questions'){
  const open=cases.filter(x=>!x.answer),closed=cases.filter(x=>x.answer).reverse();
  return nav+'<h3>Por resolver</h3>'+open.map(({q})=>'<p class="diary-line">'+e(q)+'</p>').join('')+(closed.length?'<h3>Resueltas</h3>'+closed.map(({q,answer})=>'<details><summary>'+e(q)+'</summary><p>'+e(answer)+'</p></details>').join(''):'');
 }
 const latest=entries[0];
 const lead=final?final.text:latest?latest.text:nights[0].intro;
 let html=nav+personalClues(state)+'<div class="diary-lead"><small>'+e(final?.title|| (latest?'Último hallazgo · '+source(count):'3 de noviembre · Barcelona'))+'</small><p>'+e(lead)+'</p></div>';
 for(let k=Math.floor(state.index/6);k>=0;k--){
  const n=nights[k],items=entries.filter(item=>Math.ceil(item.n/6)===k+1);
  if(!n?.title)continue;
  html+=`<details class="diary-session" ${k===Math.floor(state.index/6)?'open':''}><summary>${pad(k+1)} · ${e(n.title)}</summary>${count||k?'<p>'+e(n.intro)+'</p>':''}${opener(k+1)}`;
  if(k===11&&state.notes?.inscription)html+='<p>«'+e(state.notes.inscription) + '»</p>';
  for(const item of items){
   const j=item.n-1,step=at(j),decision=j%6===5?n.decision?.options[state.history?.[k]]:null;
   if(!step?.reveal||!ficha(j))continue;
   html+=`<details><summary>${j%6+1} · ${e(step.keepsake)}</summary><p>${e(item.text)}</p>${item.extra.map(x=>'<p>'+e(x.text)+'</p>').join('')}<details><summary>Leer la escena · ${e(ficha(j).title)}</summary><p class="diary-text">${e(visibleScene(state,j,step.reveal))}</p>${fotos(state,j)}<p>${e(ficha(j).scene)}</p></details>${decision?'<p class="prior">'+e(decision[1])+'</p>':''}</details>`;
  }
  html+='</details>';
 }
 return html;
}

// While the puzzle is open, only the active reader's own observations are visible.
function personalClues({index,role,phase,drafts}){
 const mine=drafts?.[role];
 if(!mine||phase!=='play')return '';
 let observations=[];
 if(index===0){
   const scraps=mine.clippings||{},fallback=archivoDiario?.postal||{};
   if(role==='a'){
     if(mine.found)observations.push('La luz revela un pliegue en el papel.');
     if(mine.paper)observations.push(scraps.pinzas_etiqueta||fallback.paper);
   }else{
     if(mine.film)observations.push(scraps.toma_hallazgo||fallback.film);
     if(mine.log)observations.push(scraps.caja_entrega||fallback.log);
   }
   observations=observations.filter(Boolean);
 }else if(mine.seen&&ficha(index)?.[role]&&at(index)?.[role]?.clues){
   observations=[ficha(index)[role],...at(index)[role].clues];
 }
 return observations.length?'<section class="diary-lead"><small>Mis pistas · Prueba en curso</small>'+observations.map(s=>'<p>'+e(s)+'</p>').join('')+'</section>':'';
}
