import {escape as e, icon} from './aventura.js';

// Las copias se pueden consultar en la escena y volver a abrir en el diario.
const copias=new Map([
 [1,['Guía del armario','El panel de madera deja al descubierto una franja de latón.','riel',['marca']]],
 [11,['Café del Puerto','La mujer está de espaldas. Se lleva la mano izquierda a la cara.','cafe',['esfera']]],
 [12,['Mesa seis','Con cuatro minutos de diferencia, la cámara del estudio disparó dos veces.','cafe',['primera','segunda','llave','cadena']]],
 [36,['Entre el marco y el cristal','Una fotografía suelta. Quedan restos de papel bajo el cristal.','grupo',['papel','dorso']]],
 [37,['La copia del salón','Clara acerca al guardarropa la fotografía que encontró tras el espejo.','grupo',['papel','dorso']]]
]);
const etiquetas={
 marca:'Acercar la lupa',esfera:'Ampliar la muñeca',primera:'Primera toma',segunda:'Segunda toma',
 llave:'Girar la llave',cadena:'Ampliar el colgante',papel:'Inclinar la lámpara',dorso:'Ver el dorso'
};
const observaciones={
 marca:'Solo asoma medio grabado. El panel tapa el resto.',
 esfera:'La esfera de la muñeca izquierda marca las 03:17.',
 primera:'El reloj del puerto marca las 18:00. El de pulsera, las 03:17.',
 segunda:'Son las 18:04 en el puerto. El reloj de la mujer sigue en las 03:17. Al levantarse, se lleva algo de la mesa.',
 llave:'Latón sin numerar. El vástago tiene dos muescas de distinto tamaño.',
 cadena:'La cadena acaba en una pieza de puzle. Lleva un círculo abierto atravesado por una línea.',
 papel:'—¿Un hombre? Parece el hombro de una americana. —O un abrigo colgado del respaldo —dice Vera. La quinta silla aún proyecta una sombra.',
 dorso:'En el reverso hay una marca hendida en el papel.'
};
const signo='<path d="M-9-13a16 16 0 1 0 18 0M0-23V23" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>';
const vector=(content,cls='')=>`<svg class="${cls}" viewBox="-50 -50 100 100" aria-hidden="true">${content}</svg>`;
function reloj(h,m){
 const aguja=(a,l,w)=>`<path d="M0 5V-${l}" stroke="#3b2411" stroke-width="${w}" transform="rotate(${a})"/>`;
 return vector(`<circle r="47" fill="#79502c" stroke="#fddc99" stroke-width="3"/><circle r="42" fill="#efe0b9"/>
 ${Array.from({length:60},(_,j)=>`<path d="M0 -40v${j%5?2.5:6}" transform="rotate(${6*j})" stroke="#634421" stroke-width="${j%5?.7:1.9}"/>`).join('')}
 ${aguja(h*30+m*.5,21,3.8)}${aguja(m*6,35,1.9)}<circle r="3" fill="#946029"/>`);
}
const objetos={
 marca:vector(signo,'huella media'),
 cadena:vector('<path d="M0-49v14" stroke="#efcc84" stroke-width="3"/><path d="M-33-30h25a10 10 0 1 1 16 0h25v22a10 10 0 1 0 0 16v23H8a10 10 0 1 1-16 0h-25V8a10 10 0 1 0 0-16Z" fill="#cfaa66" stroke="#ffe0a4" stroke-width="1.5"/><g transform="scale(.68)">'+signo+'</g>'),
 llave:vector('<g fill="#d2a053" stroke="#ffe3a3" stroke-width="1.2" transform="rotate(32)"><path fill-rule="evenodd" d="M-4-13a16 16 0 1 1 8 0V22H17V28H8V32H13V41H-4ZM0-36a8 8 0 1 0 .1 0"/><path d="M-8-12H8v5H-8Z"/></g>'),
 dorso:vector(signo,'huella')
};
const doble=m=>`<div class="in-par"><div>${reloj(6,m)}Puerto</div><div>${reloj(3,17)}Pulsera</div></div>`;
function aumento(key){
 if(key==='primera'||key==='segunda')return doble(key==='primera'?0:4);
 if(key==='papel')return '';
 if(key==='dorso')return objetos.dorso;
 return '<div class="in-lupa">'+(key==='esfera'?reloj(3,17):objetos[key])+'</div>';
}

export function visibleScene(state,index,original){
 if(index!==11||state.index!==11||state.phase!=='reveal'||!state.joined)return original;
 const lines=original.split('\n');
 return [lines[0],lines[state.role==='b'?2:1],...lines.slice(3)].join('\n');
}
function visible(state,index){
 return copias.has(index)&&(state.index>index||state.index===index&&state.phase!=='play')&&
 !(index===11&&state.index===11&&state.joined&&state.role==='b');
}
export function fotos(state,index,action=''){
 if(!visible(state,index))return '';
 const [name,legend,photo,keys]=copias.get(index);
 const key=keys.includes(action)?action:'';
 const segunda=key==='segunda'||key==='llave';
 const controles=keys.map(k=>`<button type="button" data-do="lupa" data-opt="${k}" aria-pressed="${key===k}">${etiquetas[k]}</button>`).join('');
 return `<figure class="in-copia" data-step="${index}" aria-label="${name}">
  <div class="in-imagen in-${key}"><div aria-hidden="true" class="in-pelicula in-${segunda?'mano':photo}"></div>${key?aumento(key):''}</div>
  <figcaption><span class="over">${icon('camera')}${name}</span>
   <span role="status">${e(observaciones[key]||legend)}</span></figcaption>
  <div class="in-acciones">${controles}${key?'<button type="button" data-do="lupa" data-opt="">Ver original</button>':''}</div>
 </figure>`;
}
export function examinar(target,state){
 const el=target.closest('.in-copia');
 if(!el)return false;
 const i=Number(el.dataset.step),key=target.getAttribute('aria-pressed')==='true'?'':target.dataset.opt;
 if(!visible(state,i))return false;
 const [name,, ,keys]=copias.get(i);
 if(key&&!keys.includes(key))return false;
 if(key){
   const log=state.notes.ampliaciones??={};
   log[i]??={};
   log[i][key]=true;
 }
 const parent=el.parentElement;
 el.outerHTML=fotos(state,i,key);
 const next=parent.querySelector('.in-copia');
 const button=Array.from(next.querySelectorAll('button')).find(b=>b.dataset.opt===(key||target.dataset.opt))||next.querySelector('button');
 const status=next.querySelector('[role=status]');
 button.setAttribute('aria-label',button.textContent+' · '+name+'. '+status.textContent);
 button.focus({preventScroll:true});
 if(next.getBoundingClientRect().top<0)next.scrollIntoView({block:'nearest'});
 return true;
}
export function notasDeCopia(state,index){
 if(!visible(state,index))return [];
 const vistos=state.notes?.ampliaciones?.[index];
 return copias.get(index)[3].filter(id=>vistos?.[id]===true).map(id=>observaciones[id]);
}
