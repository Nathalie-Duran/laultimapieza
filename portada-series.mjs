import {shop,worlds} from './series.mjs';
import {regularAmountCents} from './partner-offer.mjs';
const number=i=>String(i).padStart(2,'0');
const price=(regularAmountCents/100).toFixed(2).replace('.',',')+' €';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const genres=['Novela negra','Comedia de ciencia ficción','Terror de carretera','Romance y aventura'];
const heading=(p,title)=>`<div class="overline">${p}</div><h2>${esc(title)}</h2>`;
const nav=`<header class="rail"><a class="word" href="/"><i class="brand-icon"><img src="/brand-logo.png" width="78" height="78" alt=""></i><span>La Última Pieza</span></a>
<nav aria-label="Principal"><a href="/#juegos-incluidos">Las cuatro series</a><a href="/prologos/">48 prólogos</a><a href="/suscripcion/">Suscripción</a></nav>
<a class="login" href="/#perfil?acceso=login">Entrar <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21q0-7 8-7t8 7"/></svg></a></header>`;
const foot=`<footer id="site-footer"><a class="word" href="/">La Última Pieza</a><nav aria-label="Otros enlaces"><a href="/prologos/">Jugar gratis</a><a href="/suscripcion/">Suscripción</a><a href="/#casos">Juegos</a><a href="/#tableros">Mapa de temporadas</a><a href="/#desafios">Retos extra</a><a href="/#como-se-juega">Cómo se juega</a><a href="/escape-room-online-en-pareja/">Escape room online en pareja</a><a href="/ayuda.html">Ayuda y contacto</a><a href="/aviso-legal.html">Aviso legal</a><a href="/condiciones.html">Ver todas las condiciones</a><a href="/privacidad.html">Privacidad y datos</a><a href="/desistimiento.html">Desistimiento</a><a href="/#accesibilidad">Accesibilidad</a></nav></footer>`;
function shell(title,desc,body,all=false){
 const url='https://www.laultimapieza.es/'+(all?'prologos/':'');
 const schema={'@context':'https://schema.org','@type':'CollectionPage',url,name:title,inLanguage:'es',description:desc,mainEntity:{'@type':'ItemList',itemListElement:shop.map(c=>({'@type':'ListItem',position:c.id,name:c.title,url:'https://www.laultimapieza.es/pareja/?caso='+c.id}))}};
 return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
 <meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="https://www.laultimapieza.es/portada-dos.jpg">
 <link rel="icon" href="/favicon-pieza.svg"><link rel="stylesheet" href="/temporadas-nuevas.css"><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
 ${all?'':'<script src="/entrada.js" defer></script>'}<script defer src="/temporadas-nuevas.js"></script><script defer src="/marketing-medicion.js"></script></head>
 <body class="${all?'index-all':'index-home'}"><a class="skip" href="#contenido">Saltar al contenido</a>${nav}<main id="contenido">${body}</main>${foot}</body></html>`;
}
const play='<svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" aria-hidden="true"><path d="M2 1.4q0-1.6 1.5-.75l11.2 7.5q1.25.85 0 1.7l-11.2 7.5Q2 18.2 2 16.6Z"/></svg>';
const card=c=>`<article class="card"><a data-medicion="prologo" href="/pareja/?caso=${c.id}"><div class="photo"><img alt="" src="${c.art}" loading="lazy" decoding="async" width="474" height="263"><span>Caso ${number((c.id-1)%12+1)}</span><i>${play}</i></div><h3>${esc(c.title)}</h3><p>${esc(c.hook)}</p><b>Jugar el prólogo <span aria-hidden="true">→</span></b></a></article>`;
const poster=(i,priority=false)=>`<img alt="" src="/serie-poster-${i+1}.jpg" width="479" height="809" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
const pair=(regularAmountCents*2/100).toFixed(2).replace('.',',')+' €';
function pass(){
 return `<div class="pricing"><div><div class="overline">El pase mensual</div><h3>${price} <small>por persona al mes · IVA incluido</small></h3><p>Dos pases para jugar en pareja. Cada cuota añade cuatro casos. La primera cuota de los dos suma <strong>${pair}</strong>.</p><p><strong>50 % de descuento en las siguientes renovaciones</strong> si os elegís mutuamente con vuestros correos verificados y mantenéis ambos pases activos.</p></div><div class="order"><a class="go" id="offer" href="/suscripcion/">Ver la suscripción <span aria-hidden="true">→</span></a><span id="access-copy">Podéis cancelar futuras cuotas.</span></div></div>
 <details class="renovar"><summary>¿Cómo se renueva la suscripción?</summary><p>Cada pase se renueva mensualmente hasta completar las doce cuotas o hasta que lo canceles. Si dejáis de cumplir los requisitos del descuento, se recupera el precio ordinario. La siguiente serie se abre al completar la anterior y tener el bloque pagado. <a class="under" href="/condiciones.html#pareja">Consultar las condiciones del pase</a>.</p></details>
 <details class="renovar"><summary>¿Podemos jugar a distancia?</summary><p>Sí. Compartid el enlace de la sala y hablad por teléfono o videollamada. Cada persona abre el juego en su dispositivo y se guarda su pantalla para sí.</p></details>
 <details class="renovar"><summary>¿Y si quiero jugar a solas?</summary><p>Los prólogos de las cuatro series se juegan en pareja. Para probar en solitario tienes <a class="under" href="/cinta-87.html">La cinta 87</a>. Con un pase individual puedes investigar los dos papeles en los casos completos.</p></details>`;
}
export function renderCatalogue(){
 const first=shop[0];
 return shell('Juegos de misterio online en pareja · La Última Pieza','Una aventura para dos, cada uno en su pantalla. Descubrid pistas distintas y resolved el caso hablando. Probad gratis los 48 prólogos, sin registro.',`
 <section class="feature" aria-labelledby="titular">
 <div class="backdrop"><img class="still" alt="Inés, de espaldas y con la postal en la mano, se acerca al balneario de San Telmo." width="1920" height="819" fetchpriority="high" src="/portada-dos.jpg"><i class="beam"></i></div>
 <canvas id="rain" aria-hidden="true"></canvas>
 <div class="copy">
 <div class="overline">Aventuras de misterio para dos</div>
 <h1 id="titular">Dos pantallas.<br><em>Un solo misterio.</em></h1>
 <p class="lead">Tú ves una pista. Tu pareja, otra. Hablad sin enseñaros las pantallas y descubrid juntos qué pasó.</p>
 <div class="buttons"><a class="go" href="/pareja/?caso=1" data-medicion="prologo">${play} Jugar gratis en pareja</a><a class="more" href="#como-jugar">Cómo se juega <span aria-hidden="true">↓</span></a></div>
 <p class="sub">Primer caso · <strong>${esc(first.title)}</strong> <span>Sin registro ni tarjeta</span></p>
 <a class="listen-alone" href="/cinta-87.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 16v-4a9 9 0 1 1 18 0v4"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/></svg>Jugar a solas · La cinta 87</a>
 </div>
 <div class="fx"><button id="sonar" aria-pressed="false" type="button">Activar sonido</button><button type="button" id="motion">Pausar lluvia</button></div>
 </section>
 <section class="wrap line-up" id="juegos-incluidos"><div class="spread"><h2>¿Qué os apetece esta noche?</h2><a class="under" href="/prologos/">Ver los 48 prólogos <span aria-hidden="true">→</span></a></div>
 <div class="shelf posters">${worlds.map((w,i)=>`<article class="world"><a href="/prologos/#serie-${i+1}">${poster(i)}<div class="world-genre">${genres[i]}</div><div class="world-copy"><h3>${esc(w.title)}</h3><p>${esc(w.tagline)}</p><b>Ver 12 casos <span aria-hidden="true">→</span></b></div></a></article>`).join('')}</div></section>
 <section class="wrap how" id="como-jugar"><div class="how-photo"><img loading="lazy" src="/ines-san-telmo.jpg" alt="La postal de Inés sobre el mostrador del balneario" width="1860" height="846"><div><div class="overline">Caso 01 · ${esc(first.title)}</div><h2>Los que cobraron<br><em>mi muerte</em></h2><p>${esc(first.hook)}</p><button class="more" id="peek" aria-controls="carta">Examinar la postal <span aria-hidden="true">↗</span></button></div></div>
 <div class="roles">${heading('Cómo se juega','Una pista en cada pantalla.')}<p>Abre una sala y pásale el enlace a tu pareja. Tendréis que hablar para encajar las dos versiones.</p>
 <div class="role"><span>A</span><div><h3>Dentro del hotel</h3><p>Despega el sello de la postal. Fíjate en las gaviotas y describe lo que tienen de extraño.</p></div></div>
 <div class="role"><span>B</span><div><h3>Archivo del puerto</h3><p>Tu registro da un valor a cada ave. Ayuda a abrir la verja y pide la secuencia para perforar el pase.</p></div></div>
 <div class="buttons"><a class="go" data-medicion="prologo" href="/pareja/?caso=1">${play} Crear una sala gratis</a><a class="under" href="/valdemar/01/">Ver ficha →</a></div>
 </div></section>
 <dialog id="carta" aria-labelledby="matasellos"><form method="dialog"><button class="x" aria-label="Cerrar postal">×</button></form>
 <div class="paper"><div class="mark">SAN TELMO<br>14 OCT 26</div><small>Hotel Balneario San Telmo</small><h2 id="matasellos">Mi más sentido pésame</h2>
 <p>«Mamá, no sé cómo se le da el pésame a una persona por su propia muerte. He reservado dos sitios en el comedor. Esta vez voy a esperarte dentro».<br>— Joel</p></div>
 <p id="enigma">Inés recibe una postal cada 14 de octubre. ¿Qué te llama la atención de la fecha del matasellos?</p>
 <button class="more" data-option="0">El hotel ya ha cerrado</button> <button class="more" data-option="1">Coincide con todos los aniversarios</button><p id="feedback" aria-live="polite"></p>
 <a class="go" data-medicion="prologo" href="/pareja/?caso=1">Abrir la primera pista →</a></dialog>
 <section id="pase" class="wrap"><div class="spread"><div>${heading('Cuatro casos al mes','Vuestro primer mes')}</div><a class="under" href="/#casos">Ver calendario →</a></div>
 <div class="shelf">${shop.slice(0,4).map(card).join('')}</div>${pass()}</section>
 <section class="wrap extra" id="demo"><div><div class="overline">Demo para una persona</div><h2>La cinta 87</h2><p>La emisora ha cerrado. Escucha el carrete piloto y averigua qué caja guarda la última emisión de Radio Valdemar.</p></div><a class="more" href="/cinta-87.html">Jugar a solas <span aria-hidden="true">→</span></a></section>`);
}
export function renderAll(){
 return shell('Los 48 prólogos para dos · La Última Pieza','Cuatro series, doce casos en cada una. Probad gratis los misterios en dos pantallas.',`
 <section class="wrap full"><div class="overline">48 prólogos gratis · Sin registro</div><h1>Elegid vuestra <em>historia.</em></h1><p class="lead">Una persona crea la sala y la otra abre el enlace. Tenéis dos escenas para descubrir qué oculta cada pantalla.</p>
 <nav class="selector" aria-label="Ir a una serie">${worlds.map((w,i)=>`<a href="#serie-${i+1}">${esc(w.title)} ↓</a>`).join('')}</nav>
 <div class="finder" hidden><label><svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" id="find" aria-label="Buscar por título, pista o género" placeholder="Buscar por título, pista o género" autocomplete="off"></label><output id="count" aria-live="polite"></output><button type="button" class="more" id="pick">Sorpréndenos ↗</button></div></section>
 ${worlds.map((w,i)=>`<section class="wrap" id="serie-${i+1}"><div class="show"><div>${poster(i)}</div><div>${heading('0'+(i+1)+' / '+genres[i],w.title)}<p class="lead">${esc(w.logline)}</p><p class="series-note">${i===0?'El primer caso es un especial independiente. La historia de Mara y Teo comienza en el 02.':esc(w.roles.join('　/　'))}</p></div></div><div class="shelf">${shop.slice(i*12,12+i*12).map(card).join('')}</div><a class="under" href="#contenido">Volver a las series ↑</a></section>`).join('')}
 <section id="pase" class="wrap">${pass()}</section>`,true);
}
