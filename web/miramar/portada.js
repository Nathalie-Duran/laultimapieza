import {icon} from './aventura.js';
import {montarAviso} from './aviso.js';
const svg=p=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>';
const brand=svg('M3 5h6c-2-5 7-5 5 0h5v5c5-2 5 6 0 5v6h-5c2-6-7-6-5 0H3v-6c6 2 6-7 0-5Z');
const person=svg('M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0');
const motion=svg('M8 5v14M16 5v14');
const players=svg('M10 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM1 20v-1a5.5 5.5 0 0 1 11 0v1M21 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM15 15q8-3 8 5');
const strip=svg('M2 5h20v14H2zM6 5v14M18 5v14M2 10h4M2 14h4M18 10h4M18 14h4M10 9l5 3-5 3Z');
const play=svg('M6 3.5 20 12 6 20.5Z');
const star=svg('M12 1l2 9 9 2-9 2-2 9-2-9-9-2 9-2Z');
const linkAccount='<a href="/aplicacion.html#perfil?seccion=pareja">Añadir a mi pareja '+icon('next')+'</a>';
export const montajes=()=>document.querySelectorAll('[data-aviso]:empty').forEach(montarAviso);
export const tarifa=`<div class="price-copy"><span class="over">Pase personal · IVA incluido</span>
<p class="amount">29,95 € <span>al mes por persona</span></p>
<h3>En pareja, un 50 % menos para cada uno</h3>
<p>La primera cuota es de 29,95 € por persona. Añadid el correo verificado del otro en «Mi cuenta». Desde la siguiente renovación de cada pase, ambos pagaréis la mitad mientras sigáis vinculados y con los dos pases activos.</p>
${linkAccount}</div>`;
const notice=`<div class="advance-sale" tabindex="-1"><h3>Aviso de apertura</h3><p>La venta aún no está abierta. Te avisaremos por correo cuando puedas contratar el pase.</p><div data-aviso></div></div>`;
export function invitationPanel(){
 return `<p class="fine">Has completado la prueba gratuita. Tu avance se guarda en este navegador. Para seguir a partir de la habitación 24, cada jugador necesita su pase.</p>
 ${tarifa}${notice}<div class="sale-end"><a class="bt" href="/aplicacion.html#perfil">Ya tengo cuenta</a><button type="button" class="bt" data-do="worlds">Volver a la portada</button></div>`;
}
export function storefront(pieces,recent,wall){
 return `<div class="store">
 <header class="store-top">
   <a class="brand" href="/"><img class="lup-marca" src="/marca-lup-horizontal.svg" alt="La Última Pieza" width="1340" height="410"></a>
   <nav aria-label="Principal"><button data-do="scroll-worlds" aria-controls="mundos">Mundos</button><button data-do="scroll-price" aria-controls="pase">Precio</button>

    <a class="sign" href="/aplicacion.html#perfil" aria-label="Mi cuenta">${person}<span>Mi cuenta</span></a></nav>
 </header>
 <section class="headline">
   <button type="button" class="rain-window universe-window" aria-haspopup="dialog" aria-label="Ampliar panorámica"><img src="/miramar/panorama-invernadero.webp" width="1942" height="809" fetchpriority="high" alt="Clara ante el faro, el hotel 613, el Nilo, París y un investigador en el invernadero de Barcelona"><span class="expand-art">${svg('M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5')} Ampliar imagen</span></button>
<dialog id="luz" aria-labelledby="foto-nombre"><header class="viewer-heading"><strong id="foto-nombre" aria-live="polite"></strong><button type="button" data-viewer="close" aria-label="Cerrar galería">Cerrar ×</button></header><img alt=""><nav aria-label="Navegar por las imágenes"><button type="button" data-viewer="prev">← Anterior</button><span id="foto-pos" aria-live="polite"></span><button type="button" data-viewer="next">Siguiente →</button></nav></dialog>

<div class="pitch"><div class="pitch-intro"><div class="category">Aventuras narrativas interactivas</div>
    <h1>La Última Pieza</h1>
    <p class="line">Elige tu historia. Descubre sus secretos.</p>
    </div><div class="pitch-detail"><p class="plot">Cinco universos narrativos para explorar en el orden que quieras. Cada mes, elige continuar una historia o descubrir una nueva.</p>
    <div class="benefits"><span>${players} 1 o 2 jugadores</span><span>${strip} 4 sesiones al mes</span><span>${brand} 60–90 min por sesión</span></div>
    <div class="pitch-actions">
      <button class="bt gold" data-do="scroll-worlds">Ver mundos</button>
      <button class="bt peek" data-do="demo-info">${play} Cómo se juega</button>
    </div>
    <button class="opening-link" data-do="scroll-opening" aria-controls="pase">Recibir aviso de apertura ${icon('next')}</button>
    </div>
   </div>
   <div class="film-controls">
     <button class="soundtrack" data-do="ambience" title="Sonido ambiental" aria-label="Activar sonido ambiental" aria-pressed="false">${icon('sound')}<span>Sonido</span></button>
     <button class="soundtrack fx" data-do="film-motion" aria-label="Pausar animación" title="Pausar animación">${motion}${play}</button>
   </div>
 </section>
 <section class="atlas" id="mundos" tabindex="-1" aria-labelledby="identidad">
  <header class="wall-label"><div><h2 id="identidad">Elige tu mundo</h2><p>Juega en el orden que quieras. Cada mensualidad incluye cuatro sesiones de un único mundo; podrás continuar o elegir otro en la próxima renovación.</p></div>
  </header>
  ${wall}
 </section>
 <div class="co-op">
   <span>${star}</span>
   <div><h2>Dos pantallas, una sola historia</h2><p>Clara tiene la postal en Barcelona. Marcos guarda los negativos en San Elías. Solo si os contáis lo que veis podréis descubrir qué falta.</p></div>
   <div class="team-links"><button class="bt" data-do="direct-pair">Crear sala para dos ${icon('next')}</button>
   <button data-do="direct-join" class="code-link">Tengo un código de sala</button></div>
 </div>
 <section class="offer-pair" id="pase" tabindex="-1" aria-label="Precio del pase">${tarifa}${notice}</section>
 </div>`;
}
export const demoGuide=side=>`<figure class="role-preview"><img src="/miramar/foto${side?3:2}.jpg" width="1672" height="941" alt="${side?'Los negativos en la mesa de luz de Marcos':'La postal de Clara bajo la lupa'}"></figure>
<div class="role-pair"><button class="bt option" aria-pressed="${!side}" data-do="guide-a">Clara</button><button class="bt option" aria-pressed="${!!side}" data-do="guide-b">Marcos</button></div>
<p class="atlas-hook">${side?'Estás en el archivo de San Elías. Tienes cuatro tomas parecidas. Pregunta a Clara hacia dónde inclina la cabeza Vera.':'Tienes la postal en Barcelona. Mira el rostro de Vera con la lupa y descríbele a Marcos cómo sonríe.'}</p>
<p class="fine">En pareja, cread una sala y compartid el código. Hablad en persona o por llamada, cada uno con su pantalla. A solas, alterna entre Clara y Marcos. El progreso se guarda en este navegador.</p>
<p class="fine">Próximamente</p>`;


function ampliarPortada(e){
 const hero=e.target.closest?.('.universe-window');
 if(!hero)return;
 const viewer=document.getElementById('luz'), img=viewer.querySelector('img'), label=viewer.querySelector('strong'), pos=viewer.querySelector('#foto-pos');
 const prev=viewer.querySelector('[data-viewer="prev"]'),close=viewer.querySelector('[data-viewer="close"]'),next=viewer.querySelector('[data-viewer="next"]');
 const cards=Array.from(document.querySelectorAll('.atlas-wall .world'));
 const photos=[{src:hero.querySelector('img').src,title:'La Última Pieza · Cinco mundos',alt:hero.querySelector('img').alt},...cards.map((card,i)=>({src:'/miramar/cartel-'+(i+1)+'-estreno.webp',title:card.querySelector('.world-name').textContent,alt:'Portada de '+card.querySelector('.world-name').textContent}))];
 let current=0,start=null;
 function openPhoto(i){
  current=(i+photos.length)%photos.length;const photo=photos[current];
  img.src=photo.src;img.alt=photo.alt;label.textContent=photo.title;pos.textContent=(current+1)+' / '+photos.length;
 }
 prev.onclick=()=>openPhoto(current-1);next.onclick=()=>openPhoto(current+1);close.onclick=()=>viewer.close();
 viewer.onkeydown=ev=>{if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();openPhoto(current+(ev.key==='ArrowLeft'?-1:1))}};
 img.ontouchstart=ev=>{start=ev.touches[0].clientX};
 img.ontouchend=ev=>{if(start===null)return;const dx=ev.changedTouches[0].clientX-start;start=null;if(Math.abs(dx)>65)openPhoto(current+(dx<0?1:-1))};
 viewer.onclose=()=>{hero.focus({preventScroll:true});img.removeAttribute('src')};
 openPhoto(0);viewer.showModal();close.focus();
}
document.addEventListener('click',ampliarPortada);
