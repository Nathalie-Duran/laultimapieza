import {escape as e, icon} from './aventura.js';

// At the café Marcos shows his phone even when he waited until the meeting.
// Clara's original message stays private if she chose to keep it.
export function puedeLeer(state,owner){
 if(!state.joined||state.role===owner)return true;
 return state.index>11&&(owner==='b'||state.history?.clara===0);
}
export function visibleScene(state,index,original){
 if(index!==11||!state.joined)return original;
 const [intro,clara,marcos,...dialogue]=original.split('\n');
 return [intro,puedeLeer(state,'a')&&clara,puedeLeer(state,'b')&&marcos,...dialogue].filter(Boolean).join('\n');
}
function visible(state,index){
 if(state.index<index||state.index===index&&state.phase==='play')return false;
 return index===12||index===11&&puedeLeer(state,'a');
}

const vector=content=>`<svg viewBox="-50 -50 100 100" aria-hidden="true">${content}</svg>`;
function reloj(h,m){
 const aguja=(a,l,w)=>`<path d="M0 5V-${l}" stroke="#3b2411" stroke-width="${w}" transform="rotate(${a})"/>`;
 return vector(`<circle r="47" fill="#79502c" stroke="#fddc99" stroke-width="3"/><circle r="42" fill="#efe0b9"/>
 ${Array.from({length:60},(_,j)=>`<path d="M0 -40v${j%5?2.5:6}" transform="rotate(${6*j})" stroke="#634421" stroke-width="${j%5?.7:1.9}"/>`).join('')}
 ${aguja(h*30+m*.5,21,3.8)}${aguja(m*6,35,1.9)}<circle r="3" fill="#946029"/>`);
}
const colgante=vector('<path d="M0-49v14" stroke="#efcc84" stroke-width="3"/><path d="M-33-30h25a10 10 0 1 1 16 0h25v22a10 10 0 1 0 0 16v23H8a10 10 0 1 1-16 0h-25V8a10 10 0 1 0 0-16Z" fill="#cfaa66" stroke="#ffe0a4" stroke-width="1.5"/>');

// The entire print works as a lens. No special markers, achievements or automatic notes.
const zonas=[
 ['puerto','Fondo del puerto','Al otro lado del cristal se adivinan las fachadas.','25% 19%'],
 ['mesa','Mesa','Una taza de porcelana. La cucharilla sigue en el plato.','21% 67%'],
 ['esfera','Reflejo en el cristal','En el reflejo, una esfera diminuta marca las 23:17.','43% 54%'],
 ['cadena','Mano','La mujer sostiene entre los dedos una pieza de puzle que cuelga de una cadena.','54% 46%'],
 ['ventana','Ventana','El marco oculta lo que hay detrás de la silla.','78% 50%'],
 ['silla','Silla','La pintura del respaldo ha saltado cerca del borde.','55% 83%']
];
export function fotos(state,index,action=''){
 if(!visible(state,index))return '';
 const par=index===12,segunda=par&&(action==='segunda'||action.startsWith('segunda-'));
 const toma=par?segunda?'segunda':'primera':'';
 const hora=segunda?'18:04':'18:00';
 const name=par?'Mesa seis':'Café del Puerto';
 const key=action.replace(/^(primera|segunda)-/,'');
 const zona=zonas.find(([k])=>k===key);
 const pregunta='Usa la lupa en cualquier parte de la fotografía.';
 const detalle=!par&&key==='cadena'?'La mano se pierde en la sombra de la cara.':zona?.[2];
 const legenda=(par?'Puerto · '+hora+' · ':'')+(detalle||pregunta);
 const piezas=key==='esfera'?reloj(11,17):par&&key==='cadena'?colgante:par&&key==='puerto'?reloj(6,segunda?4:0):'';
 const zoom=zona?`<span aria-hidden="true" class="in-lupa">${piezas}</span>`:'';
 const opciones=zonas.map(([k,label])=>`<button type="button" class="in-${k}" data-do="lupa" data-opt="${toma?toma+'-':''}${k}" aria-label="Ampliar · ${label}" aria-pressed="${zona?.[0]===k}"></button>`).join('');
 const controles=par?['primera','segunda'].map((k,j)=>`<button type="button" data-do="lupa" data-opt="${k}" aria-pressed="${toma===k}">${j?'Segunda':'Primera'} toma</button>`).join(''):'';
 return `<figure class="in-copia" data-step="${index}" aria-label="${name}">
  <div class="in-imagen ${segunda?'in-segunda':''} ${zona?'in-cerca':''}">
   <div aria-hidden="true" class="in-pelicula" style="transform-origin:${zona?.[3]||'50% 50%'}"></div>
   ${zoom}<div class="in-zonas">${opciones}</div>
  </div>
  <figcaption><span class="over">${icon('camera')}${name}</span><span role="status">${e(legenda)}</span></figcaption>
  <div class="in-acciones">${controles}${zona?`<button type="button" data-do="lupa" data-opt="${toma}">Ver original</button>`:''}</div>
 </figure>`;
}
export function examinar(target,state){
 const el=target.closest('.in-copia');
 if(!el)return false;
 const i=Number(el.dataset.step),action=target.dataset.opt;
 if(!visible(state,i))return false;
 const reverse=target.closest('.in-zonas')&&target.getAttribute('aria-pressed')==='true';
 const key=reverse?action.split('-').slice(0,-1).join('-'):action;
 const next=document.createElement('template');
 next.innerHTML=fotos(state,i,key);
 const figure=next.content.firstElementChild;
 el.replaceWith(figure);
 const button=Array.from(figure.querySelectorAll('button')).find(b=>b.dataset.opt===action)||figure.querySelector('button');
 const label=button.getAttribute('aria-label')||button.textContent;
 button.setAttribute('aria-label',label+' · '+figure.querySelector('[role=status]').textContent);
 button.focus({preventScroll:true});
 if(figure.getBoundingClientRect().top<0)figure.scrollIntoView({block:'nearest'});
 return true;
}
