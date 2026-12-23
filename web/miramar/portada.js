import {icon} from './aventura.js';
import {montarAviso} from './aviso.js';
const svg=p=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>';
const down=svg('M12 3v17m-6-6 6 6 6-6');
const person=svg('M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0');
const players=svg('M10 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM1 20v-1a5.5 5.5 0 0 1 11 0v1M21 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM15 15q8-3 8 5');
const strip=svg('M2 5h20v14H2zM6 5v14M18 5v14M2 10h4M2 14h4M18 10h4M18 14h4M10 9l5 3-5 3Z');
const play=svg('M6 3.5 20 12 6 20.5Z');
const glint='<i class="facet" aria-hidden="true"></i>';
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
const portal='/miramar/portal-cinco-mundos.webp';
export function storefront(pieces,recent,wall){
 return `<div class="store">
 <header class="store-top">
   <a class="brand" href="/" aria-label="La Última Pieza"><img class="lup-marca" src="/marca-lup-horizontal.svg?v=oro-2" alt="La Última Pieza" width="1340" height="410"></a>
   <nav aria-label="Principal"><button data-do="scroll-worlds" aria-controls="mundos">Mundos</button><button data-do="scroll-price" aria-controls="pase">Precio</button><button class="opening-link" data-do="scroll-opening" aria-label="Recibir aviso de apertura" aria-controls="pase"><span>Aviso de apertura</span><span aria-hidden="true">Aviso</span></button>

    <a class="sign" href="/aplicacion.html#perfil" aria-label="Mi cuenta">${person}<span>Mi cuenta</span></a></nav>
 </header>
 <section class="headline">
   <div class="scene-art">
     <div class="portal-frame">
       <img src="${portal}" width="1930" height="815" fetchpriority="high" alt="Una mujer de rojo lleva una llave hasta el portal en forma de puzle que une el faro, el hotel, el Nilo, París y el invernadero.">
       <span aria-hidden="true" class="illumination">
         <i class="beam"></i><i class="lens"></i><i class="door-light"></i><i class="river-light"></i>
       </span>
     </div>
   </div>
   <div class="pitch">
     <div class="category">Aventuras narrativas interactivas</div>
     <h1><img class="portal-title" src="${portal}" width="1930" height="815" alt="La Última Pieza"></h1>
     <p class="line">Elige tu historia. Descubre sus secretos.</p>
     <div class="pitch-actions">
       <button class="bt gold" data-do="scroll-worlds" aria-controls="mundos">Ver mundos ${down}</button>
       <button class="bt peek" data-do="demo-info">${play} Cómo se juega</button>
     </div>
     <div class="benefits"><span>${players} 1 o 2 jugadores</span><span>${strip} 4 sesiones al mes</span><span>${icon('time')} 60–90 min por sesión</span></div>
   </div>
 </section>
 <section class="atlas" id="mundos" tabindex="-1" aria-labelledby="identidad">
  <header class="wall-label">
    <div class="ornament" aria-hidden="true">${glint}</div>
    <h2 id="identidad">Elige tu mundo</h2>
    <p>Explora las cinco historias en el orden que quieras. Cada mes, juega cuatro sesiones de un mismo mundo. Al renovar, puedes seguir en él o elegir otro.</p>
  </header>
  ${wall}
 </section>
 <section class="co-op" id="pareja" aria-labelledby="duo-title">
   <div class="evidence-pair" aria-hidden="true">
     <img loading="lazy" decoding="async" src="/miramar/foto2.jpg" alt="" width="1672" height="941">
     <img loading="lazy" decoding="async" src="/miramar/foto3.jpg" alt="" width="1672" height="941">
   </div>
   <div class="duo-copy">
     <div class="category">Juego en pareja</div>
     <h2 id="duo-title">Dos pantallas, una sola historia</h2>
     <p>Cada persona ve pistas distintas. Describid lo que tenéis delante y combinad la información para resolver cada prueba.</p>
     <div class="team-links"><button class="bt" data-do="direct-pair" aria-haspopup="dialog">Jugar en pareja ${icon('next')}</button>
      <button data-do="direct-join" class="code-link" aria-haspopup="dialog">Tengo un código de sala</button></div>
   </div>
 </section>
 <section class="offer-pair" id="pase" tabindex="-1" aria-label="Precio del pase">${tarifa}${notice}</section>
 </div>`;
}

