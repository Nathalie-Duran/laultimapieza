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
const notice=`<div class="advance-sale"><h3>Aviso de apertura</h3><p>La venta aún no está abierta. Te avisaremos por correo cuando puedas contratar el pase.</p><div data-aviso></div></div>`;
export function invitationPanel(){
 return `<p class="fine">Has completado la prueba gratuita. Tu avance se guarda en este navegador. Para seguir a partir de la habitación 24, cada jugador necesita su pase.</p>
 ${tarifa}${notice}<div class="sale-end"><a class="bt" href="/aplicacion.html#perfil">Ya tengo cuenta</a><button type="button" class="bt" data-do="worlds">Volver a la portada</button></div>`;
}
export function storefront(pieces,recent,wall){
 return `<div class="store">
 <header class="store-top">
   <a class="brand" href="/"><img src="/favicon-pieza.svg" alt="" width="42" height="42"> La Última Pieza</a>
   <nav aria-label="Principal"><button data-do="scroll-worlds">Mundos</button><button data-do="scroll-price">Precio</button>

    <a class="sign" href="/aplicacion.html#perfil" aria-label="Mi cuenta">${person}<span>Mi cuenta</span></a></nav>
 </header>
 <section class="headline">
   <div class="rain-window universe-window" role="button" tabindex="0" aria-label="Ampliar panorámica"><img src="/miramar/panorama-invernadero.webp" width="1942" height="809" fetchpriority="high" alt="Clara ante el faro, el hotel 613, el Nilo, París y un investigador en el invernadero de Barcelona"></div>
<dialog id="luz" aria-labelledby="foto-nombre"><strong id="foto-nombre"></strong><img alt=""><nav><button aria-label="Anterior">←</button><button>Cerrar</button><button aria-label="Siguiente">→</button></nav></dialog>

<div class="pitch"><div class="pitch-intro"><div class="category">Aventuras narrativas interactivas</div>
    <h1>La Última Pieza</h1>
    <p class="line">Elige tu historia. Descubre sus secretos.</p>
    </div><div class="pitch-detail"><p class="plot">Cinco universos narrativos para explorar en el orden que quieras. Cada mes, elige continuar una historia o descubrir una nueva.</p>
    <div class="benefits"><span>${players} 1 o 2 jugadores</span><span>${strip} 4 sesiones al mes</span><span>${brand} 60–90 min por sesión</span></div>
    <div class="pitch-actions">
      <button class="bt gold" data-do="scroll-worlds">Ver mundos</button>
      <button class="bt peek" data-do="demo-info">${play} Cómo se juega</button>
    </div>
    </div>
   </div>
   <div class="film-controls">
     <button class="soundtrack" data-do="ambience" title="Sonido ambiental" aria-label="Activar sonido ambiental" aria-pressed="false">${icon('sound')}<span>Sonido</span></button>
     <button class="soundtrack fx" data-do="film-motion" aria-label="Pausar animación" title="Pausar animación">${motion}${play}</button>
   </div>
 </section>
 <section class="atlas" id="mundos" aria-labelledby="identidad">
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
 <section class="offer-pair" id="pase" aria-label="Precio del pase">${tarifa}${notice}</section>
 </div>`;
}
export const demoGuide=side=>`<figure class="role-preview"><img src="/miramar/foto${side?3:2}.jpg" width="1672" height="941" alt="${side?'Los negativos en la mesa de luz de Marcos':'La postal de Clara bajo la lupa'}"></figure>
<div class="role-pair"><button class="bt option" aria-pressed="${!side}" data-do="guide-a">Clara</button><button class="bt option" aria-pressed="${!!side}" data-do="guide-b">Marcos</button></div>
<p class="atlas-hook">${side?'Estás en el archivo de San Elías. Tienes cuatro tomas parecidas. Pregunta a Clara hacia dónde inclina la cabeza Vera.':'Tienes la postal en Barcelona. Mira el rostro de Vera con la lupa y descríbele a Marcos cómo sonríe.'}</p>
<p class="fine">En pareja, cread una sala y compartid el código. Hablad en persona o por llamada, cada uno con su pantalla. A solas, alterna entre Clara y Marcos. El progreso se guarda en este navegador.</p>
<p class="fine">Próximamente</p>`;


function ampliarPortada(e){
 if(!e.target.closest?.('.universe-window'))return;
 if(e.type==='keydown'&&!['Enter',' '].includes(e.key))return;
 e.preventDefault();
 const hero=document.querySelector('.universe-window'), viewer=document.getElementById('luz'), img=viewer.querySelector('img'), label=viewer.querySelector('strong'),[prev,close,next]=viewer.querySelectorAll('button');
const photos=[hero.querySelector('img').src,...Array.from(document.querySelectorAll('.atlas-wall .panorama'),el=>getComputedStyle(el).backgroundImage.slice(4,-1).replace(/^["']|["']$/g,''))];
let current=0;
function openPhoto(i){current=(i+6)%6;img.src=photos[current];img.alt=label.textContent=current?document.querySelectorAll('.atlas-wall .world-name')[current-1].textContent:'La Última Pieza · Cinco mundos';if(!viewer.open)viewer.showModal()}

prev.onclick=()=>openPhoto(current-1);next.onclick=()=>openPhoto(current+1);close.onclick=()=>viewer.close();
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()};
let x=0;viewer.ontouchstart=e=>x=e.touches[0].clientX;viewer.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>65)openPhoto(current+(dx<0?1:-1))};


 openPhoto(0);
}
document.addEventListener('click',ampliarPortada);
document.addEventListener('keydown',ampliarPortada);
