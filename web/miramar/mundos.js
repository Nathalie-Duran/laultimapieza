import {storefront} from './portada.js';

export const worlds=[
  {id:'la-otra-hija',number:'I',genre:'Suspense',title:'La otra hija',hook:'Creías conocer la historia de tu familia.'},
  {id:'habitacion-613',number:'II',genre:'Terror psicológico',title:'La habitación 613',hook:'Por fin has dormido ocho horas seguidas. En la factura del Gran Hotel Belladonna, junto a tu habitación, hay una línea escrita a mano. Debes ocho horas.'},
  {id:'ultimo-meridiano',number:'III',genre:'Aventuras',title:'El último meridiano',introKey:'explorador',hook:'Antes de desaparecer en Egipto, un explorador envió un mapa. Cinco civilizaciones dibujaron en él un mismo lugar. Ninguna pudo conocer a las otras cuatro.'},
  {id:'todas-las-vidas',number:'IV',genre:'Romance',title:'Todas las vidas que no vivimos',introKey:'protagonista',hook:'Una librería de París envía doce sobres a Carlota. En el primero hay una foto de 1998, dos billetes sin usar y una carta del hombre que se fue sin despedirse.'},
  {id:'division-cero',number:'V',genre:'Policíaco paranormal',title:'División Cero',introKey:'inspectora',hook:'Barcelona, 02:48. Un cadáver de 1976 lleva tu placa. Las huellas coinciden con las de doce personas desaparecidas. Acaban de abrir el expediente trece.'},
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
const arrow=glyph('M4 12h16M14 6l6 6-6 6');
const art=i=>'<span aria-hidden="true" class="panorama pano-'+i+'"></span>';
export function gallery(pieces,recent,originDone){
  const open=complete(pieces);
  const visible=open?worlds:worlds.slice(0,5);
  return storefront(pieces,recent,`<div class="atlas-wall${open?' has-origin':''}">${visible.map((w,i)=>{
    const done=pieces.includes(w.id);
    const label=i===0?(recent?'Continuar':done?'Volver a jugar':'Probar gratis'):i===5?(originDone?'Volver a jugar':'Entrar'):'Explorar';
    const attrs=i===0?'a href="#la-otra-hija"':'button type="button" data-do="world-'+i+'" aria-haspopup="dialog"';
    return `<${attrs} class="world w${i} available">
      ${art(i)}
      <span class="world-type"><span>${w.genre}</span></span>
      <span class="world-copy">
        ${done?'<span class="world-earned">'+piece+'Pieza obtenida</span>':''}
        <span class="world-name">${w.title}</span>
        <span class="world-go"><span>${label}</span>${arrow}</span>
      </span>
    </${i===0?'a':'button'}>`;
  }).join('')}</div>`);
}
export function teaser(i){
  if(!Number.isInteger(i)||i<1||i>4)return '';
  return `<div class="atlas-still">${art(i)}</div><p class="fine">12 sesiones · 3 actos · 60–90 min por sesión. Primera prueba en preparación.</p><div class="atlas-nav"><button data-do="close" class="bt plain">Volver a los mundos</button></div>`;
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
    </g></g>`
  }).join('')}
  <circle r="20" fill="#0d1311"/><circle r="16" stroke-opacity=".55"/>
  <path d="M5 -9a10 10 0 1 1-10 0M0 -14v28" stroke-width="1.7"/></svg>`;
}
export function vault(pieces,isPrize=false,persistent=true){
  const open=complete(pieces);
  const copy=open?'Las cinco piezas encajan. El mecanismo acaba de ponerse en marcha.':
    isPrize?'Entre las últimas páginas del álbum hay un fragmento de latón.':
    'Una pieza por cada historia completada.';
  const label=pieces.length===1?'1 pieza de 5':pieces.length+' piezas de 5';
  return `<div class="vault">${mechanism(pieces)}<div class="vault-info">
  <p class="atlas-hook">${copy}</p>
  <div class="piece-count">${open?piece:lock} ${label}</div>
  <ul>${required.map((id,i)=>`<li class="${pieces.includes(id)?'collected':''}">${worlds[i].title} ${pieces.includes(id)?'<em aria-label="Pieza obtenida">✓</em>':''}</li>`).join('')}</ul></div></div>
  <p class="fine">${persistent?'Las piezas se guardan en este navegador.':'No se ha podido guardar la pieza. Se conservará mientras mantengas esta página abierta.'}</p>
  <div class="atlas-nav">${isPrize?'<button class="bt" data-do="worlds">Volver a los mundos</button>':'<button class="bt" data-do="close">Cerrar</button>'}${open?'<button class="bt gold" data-do="unlock">Abrir el mecanismo'+arrow+'</button>':''}</div>`;
}
