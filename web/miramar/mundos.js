import {icon, escape as esc} from './aventura.js';

export const worlds=[
  {id:'la-otra-hija',number:'I',genre:'Suspense',title:'La otra hija',hook:'Creías conocer la historia de tu familia.'},
  {id:'habitacion-613',number:'II',genre:'Terror psicológico',title:'La habitación 613',hook:'Despiertas en una habitación de hotel. No recuerdas cómo has llegado. En recepción insisten en que llevas allí seis años.'},
  {id:'ultimo-meridiano',number:'III',genre:'Aventuras',title:'El último meridiano',hook:'Una arqueóloga desaparece durante una expedición en Egipto. En el mapa que deja atrás hay una ruta que nadie se ha atrevido a seguir.'},
  {id:'todas-las-vidas',number:'IV',genre:'Romance',title:'Todas las vidas que no vivimos',hook:'Dos desconocidos reciben las llaves de un apartamento en París. Las dos abren la misma puerta.'},
  {id:'division-cero',number:'V',genre:'Policíaco paranormal',title:'División Cero',hook:'Acabas de entrar en una división policial que oficialmente no existe. Tu primer caso empieza donde se cerró el último expediente.'},
  {id:'el-origen',number:'VI',genre:'El origen',title:'La última pieza'}
];
export const required=worlds.slice(0,5).map(w=>w.id);
const memory=new Set();
export function collect(id,write){
  if(!required.includes(id))return false;
  memory.add(id);
  return write('pieza-'+id,true);
}
export function collection(read){
  return required.filter(id=>memory.has(id)||read('pieza-'+id)===true);
}
export const complete=pieces=>required.every(id=>pieces.includes(id));
export function migrate(solo,duo,write){
  if([solo,duo].some(run=>run?.index===71&&run.phase==='done'&&[0,1,2].includes(run.history?.[11])))collect(required[0],write);
}
const glyph=path=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
const lock=glyph('M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 14v3');
const piece=glyph('M3 5h6c-2-5 7-5 5 0h5v5c5-2 5 6 0 5v6h-5c2-6-7-6-5 0H3v-6c6 2 6-7 0-5Z');
const profile=glyph('M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0');
const arrow=glyph('M4 12h16M14 6l6 6-6 6');
const art=i=>'<span aria-hidden="true" class="panorama pano-'+i+'"></span>';
export function gallery(pieces,recent,originDone){
  const open=complete(pieces);
  return `<section class="atlas" aria-labelledby="identidad">
  <header class="atlas-head">
    <button class="atlas-tool" data-do="pieces">${piece}<span>Mis piezas</span><strong>${pieces.length} / 5</strong></button>
    <div class="identidad"><h1 id="identidad">La Última Pieza</h1><p>Seis mundos</p></div>
    <a class="atlas-tool account" href="/aplicacion.html#perfil" aria-label="Mi cuenta">${profile}<span>Mi cuenta</span></a>
  </header>
  <div class="atlas-wall">${worlds.map((w,i)=>{
    const done=pieces.includes(w.id),next=i>0&&i<5;
    const label=i===0?(recent?'Continuar':'Entrar'):next?'Previsto':open?(originDone?'Volver a jugar':'Entrar'):'Bloqueado';
    const interactive=i===0||i===5&&open;
    const attrs=i===0?'a href="#la-otra-hija"':'button type="button" data-do="world-'+i+'" aria-haspopup="dialog"';
    return `<${attrs} class="world w${i}${interactive?' available':''}">
      ${art(i)}
      <span class="world-type"><b>${w.number}</b><span>${w.genre}</span></span>
      <span class="world-copy">
        <span class="world-name">${w.title}</span>
        <span class="world-go"><span>${i===5&&!open?lock:''}${label}${interactive?arrow:''}</span>
        ${interactive?(done?'<span class="world-earned">'+piece+'Pieza obtenida</span>':''):'<i>'+arrow+'</i>'}</span>
      </span>
    </${i===0?'a':'button'}>`;
  }).join('')}</div>
  </section>`;
}
export function teaser(i){
  const w=worlds[i];
  return `<div class="atlas-still">${art(i)}</div><p class="atlas-hook">${esc(w.hook)}</p><div class="atlas-nav"><button data-do="close" class="bt plain">Volver</button><button class="bt" data-do="world-${i+1}">Mundo ${worlds[i+1].number}${arrow}</button></div>`;
}
// Each engraved brass sector belongs to one story, independently of its ending.
export function mechanism(pieces){
  const ring=Array.from({length:120},(_,i)=>'<path transform="rotate('+i*3+')" d="M0 -105v'+(i%5===0?8:3)+'"/>').join('');
  return `<svg class="mechanism" aria-hidden="true" viewBox="-114 -114 228 228" fill="none" stroke="currentColor">
  <defs><linearGradient id="tarnish" gradientTransform="rotate(58)"><stop stop-color="#795225"/><stop offset=".47" stop-color="#f8d895"/><stop offset=".7" stop-color="#b0793c"/><stop offset="1" stop-color="#f7cf80"/></linearGradient></defs>
  <circle r="111" fill="#141615"/><circle r="108"/><circle r="94" stroke-opacity=".5"/><g stroke-width=".8">${ring}</g>
  ${required.map((id,i)=>{
    const earned=pieces.includes(id);
    return `<g transform="rotate(${i*72})" class="${earned?'engraved':'vacant'}">
    <path d="M-51.2 -73.3A89.4 89.4 0 0 1 51.2 -73.3 L13 -21 A24 24 0 0 0 -13 -21Z" fill="${earned?'url(#tarnish)':'#101b1e'}"/>
    <g stroke="${earned?'#5c3616':'currentColor'}"><path d="M-44 -73 Q0 -98 44 -73L10 -27Q0 -32 -10 -27ZM-39 -72Q0 -93 39 -72" stroke-width=".85"/>
    <path d="M0 -75l3 4-3 4-3-4zM0 -42l2 3-2 3-2-3z"/>
    <text transform="translate(0,-54) rotate(${-i*72})" y="5" stroke="none" text-anchor="middle" fill="${earned?'#301e0c':'#cec4ad'}" font-family="Georgia,serif" font-size="16">${worlds[i].number}</text></g></g>`
  }).join('')}
  <circle r="20" fill="#0d1311"/><circle r="16" stroke-opacity=".55"/>
  <path d="M5 -9a10 10 0 1 1-10 0M0 -14v28" stroke-width="1.7"/></svg>`;
}
export function vault(pieces,isPrize=false,persistent=true){
  const open=complete(pieces);
  const copy=open?'Las cinco piezas encajan. El mecanismo acaba de ponerse en marcha.':
    isPrize?'Entre las últimas páginas del álbum hay un fragmento de latón. En el canto, una sola cifra grabada.':
    'Se desbloquea al completar los cinco mundos.';
  const label=pieces.length===1?'1 pieza de 5':pieces.length+' piezas de 5';
  return `<div class="vault">${mechanism(pieces)}<div class="vault-info">
  <p class="atlas-hook">${copy}</p>
  <div class="piece-count">${open?piece:lock} ${label}</div>
  <ul>${required.map((id,i)=>`<li class="${pieces.includes(id)?'collected':''}"><span>${worlds[i].number}</span> ${worlds[i].title} ${pieces.includes(id)?'<em aria-label="Pieza obtenida">✓</em>':''}</li>`).join('')}</ul></div></div>
  <p class="fine">${persistent?'Las piezas se guardan en este navegador.':'No se ha podido guardar la pieza. Se conservará mientras mantengas esta página abierta.'}</p>
  <div class="atlas-nav">${isPrize?'<button class="bt" data-do="worlds">Volver a los mundos</button>':'<button class="bt" data-do="close">Cerrar</button>'}${open?'<button class="bt gold" data-do="unlock">Abrir el mecanismo'+arrow+'</button>':!isPrize&&!pieces.includes(required[0])?'<a class="bt gold" href="#la-otra-hija">Ir al mundo I '+arrow+'</a>':''}</div>`;
}
export function vignette(code){
  const drawing={
    abrigo:'<path fill="#9d463d" stroke="#542f25" d="M44 21l8-5 8 5 12 4 7 37-7 2-8-24 8 40-20 4-22-4 9-40-8 24-7-2 8-37Z"/><path d="m44 21 9 13-9 10 8 39m8-62-8 13-2 42M32 63l12-5m13 0 11 5"/>',
    reloj:'<circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="32"/>'+Array.from({length:12},(_,i)=>'<path d="M50 20v4" transform="rotate('+i*30+' 50 50)"/>').join('')+'<path stroke-width="3" d="M50 50l18 2.7M50 50l26 5.5"/><circle cx="50" cy="50" r="2"/>',
    llave:'<g transform="rotate(42 50 50)"><circle cx="50" cy="25" r="14"/><circle cx="50" cy="25" r="9"/><path d="M47 39V86H54V82H63V75H60V70H64V66H54V39M43 44h15M44 48h13"/></g>',
    foto:'<g transform="rotate(-13 50 50)"><path d="M14 20h72v60H14ZM19 25h62v43H19ZM19 56l14-11 19 14 15-11 14 8"/><path d="M44 67l2-14 3-5-2-7 5-6 4 3 2 9 5 5 4 15" fill="#2b3030" stroke-dasharray="2 2"/></g>',
    simbolo:'<path d="M62 26a27 27 0 1 1-24 0 M50 13v74" stroke-width="2.8"/>'
  }[code];
  return drawing?'<svg class="marginalia" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+drawing+'</svg>':'';
}
