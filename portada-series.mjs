import {shop,worlds} from './series.mjs';
import {regularAmountCents} from './partner-offer.mjs';
const number=i=>String(i).padStart(2,'0');
const price=(regularAmountCents/100).toFixed(2).replace('.',',')+' €';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const genres=['Novela negra','Comedia de ciencia ficción','Terror de carretera','Romance y aventura'];
const heading=(p,title)=>`<div class="overline">${p}</div><h2>${esc(title)}</h2>`;
const nav=`<header class="rail"><a class="word" href="/"><img src="/brand-logo.png" width="36" height="38" alt="">La Última Pieza</a>
<nav aria-label="Principal"><a href="/#juegos-incluidos">Las cuatro series</a><a href="/prologos/">48 prólogos</a><a href="/suscripcion/">Suscripción</a></nav>
<a class="login" href="/#perfil?acceso=login">Entrar <span aria-hidden="true">↗</span></a></header>`;
const foot=`<footer id="site-footer"><a class="word" href="/">La Última Pieza</a><nav aria-label="Otros enlaces"><a href="/#casos">Juegos</a><a href="/#tableros">Mapa de temporadas</a><a href="/#desafios">Retos extra</a><a href="/#como-se-juega">Cómo se juega</a><a href="/escape-room-online-en-pareja/">Escape room online en pareja</a><a href="/ayuda.html">Ayuda y contacto</a><a href="/aviso-legal.html">Aviso legal</a><a href="/condiciones.html">Ver todas las condiciones</a><a href="/privacidad.html">Privacidad y datos</a><a href="/desistimiento.html">Desistimiento</a><a href="/#accesibilidad">Accesibilidad</a></nav></footer>`;
function shell(title,desc,body,all=false){
 const url='https://www.laultimapieza.es/'+(all?'prologos/':'');
 const schema={'@context':'https://schema.org','@type':'CollectionPage',url,name:title,inLanguage:'es',description:desc,mainEntity:{'@type':'ItemList',itemListElement:shop.map(c=>({'@type':'ListItem',position:c.id,name:c.title,url:'https://www.laultimapieza.es/pareja/?caso='+c.id}))}};
 return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
 <meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="https://www.laultimapieza.es/ines-san-telmo.jpg">
 <link rel="icon" href="/favicon-pieza.svg"><link rel="stylesheet" href="/temporadas-nuevas.css"><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
 ${all?'':'<script src="/entrada.js" defer></script>'}<script defer src="/temporadas-nuevas.js"></script><script defer src="/marketing-medicion.js"></script></head>
 <body><a class="skip" href="#contenido">Saltar al contenido</a>${nav}<main id="contenido">${body}</main>${foot}</body></html>`;
}
const card=c=>`<article class="card"><a href="/pareja/?caso=${c.id}"><div class="photo"><img alt="" src="${c.art}" loading="lazy" decoding="async" width="764" height="508"><span>${number((c.id-1)%12+1)}</span></div><h3>${esc(c.title)}</h3><p>${esc(c.hook)}</p><b>Jugar el prólogo <span aria-hidden="true">↗</span></b></a></article>`;
export function renderCatalogue(){
 const first=shop[0];
 return shell('Juegos de misterio online en pareja · La Última Pieza',first.hook,`
 <section class="feature" aria-labelledby="titular">
 <img class="still" alt="Inés en la entrada del balneario San Telmo, con la postal de luto en la mano." width="1860" height="846" fetchpriority="high" src="/ines-san-telmo.jpg">
 <canvas id="rain" aria-hidden="true"></canvas>
 <div class="copy">
 <div class="overline">Especial de apertura &nbsp; / &nbsp; Suspense familiar</div>
 <h1 id="titular">Los que cobraron<br><em>mi muerte</em></h1>
 <p class="lead">${esc(first.hook)}</p>
 <div class="buttons"><a class="go" href="/pareja/?caso=1"><span aria-hidden="true">▶</span> Jugar gratis en pareja</a><button type="button" class="more" id="peek" aria-controls="carta">Examinar la postal</button></div>
 <p class="sub">Dos pantallas · Pistas distintas · Sin registro</p></div>
 <div class="fx"><button id="sonar" aria-pressed="false" type="button">Activar sonido</button><button type="button" id="motion">Pausar lluvia</button></div>
 </section>
 <dialog id="carta" aria-labelledby="matasellos"><form method="dialog"><button class="x" aria-label="Cerrar postal">×</button></form>
 <div class="paper"><div class="mark">SAN TELMO<br>14 OCT 26</div><small>Hotel Balneario San Telmo</small><h2 id="matasellos">Mi más sentido pésame</h2>
 <p>«Mamá, no sé cómo se le da el pésame a una persona por su propia muerte. He reservado dos sitios en el comedor. Esta vez voy a esperarte dentro».<br>— Joel</p></div>
 <p id="enigma">Inés no conoce a Joel. ¿Qué tiene de extraño la fecha del matasellos?</p>
 <button class="more" data-option="0">El hotel ya ha cerrado</button> <button class="more" data-option="1">Coincide con todos los aniversarios</button><p id="feedback" aria-live="polite"></p>
 <a class="go" href="/pareja/?caso=1">Abrir la primera pista →</a></dialog>
 <section class="wrap first"><div class="spread"><div>${heading('Vuestra primera noche','Una postal. Dos versiones.')}</div><a class="under" href="/valdemar/01/">Ver ficha del primer caso ↗</a></div>
 <div class="half"><div><span>A</span><div><h3>Dentro del hotel</h3><p>Levantas el sello de la postal. En el reverso hay tres gaviotas. A una le sobra un ala.</p></div></div><div><span>B</span><div><h3>Archivo del puerto</h3><p>Guardas el registro de los pases del hotel. Para abrir la verja necesitas que te describan lo que hay bajo el sello.</p></div></div></div>
 </section>
 <section class="wrap" id="juegos-incluidos"><div class="spread"><div>${heading('Elegid el género','Cuatro series para jugar a dos.')}</div><a class="under" href="/prologos/">Ver los 48 casos ↗</a></div>
 <div class="shelf">${worlds.map((w,i)=>`<article class="world"><a href="/prologos/#serie-${i+1}"><img alt="" src="${'/escena-'+(i*12+1)+'.jpg'}" width="764" height="508" loading="lazy"><div><small>0${i+1} &nbsp; / &nbsp; ${genres[i]}</small><h3>${esc(w.title)}</h3><p>${esc(w.tagline)}</p><b>Explorar 12 casos ↗</b></div></a></article>`).join('')}</div>
 </section>
 <section id="pase" class="wrap"><div class="spread"><div>${heading('Suscripción · Mes 01','El especial y tres noches en el Orfeo')}</div><a class="under" href="/#casos">Ver calendario ↗</a></div>
 <div class="shelf">${shop.slice(0,4).map(card).join('')}</div>
 <div class="pricing"><div><h3>${price} <small>por persona al mes · IVA incluido</small></h3><p>Dos pases para jugar en pareja. Cada cuota añade cuatro casos. Al completar una serie se abre el acceso a los bloques ya pagados de la siguiente. Podéis probar todos los prólogos antes de suscribiros.</p></div><a class="go" href="/suscripcion/">Ver la suscripción ↗</a></div>
 <details class="renovar"><summary>¿Cómo se renueva la suscripción?</summary><p>Cada pase se renueva mensualmente hasta completar las doce cuotas del catálogo o hasta que lo canceles. Consulta los requisitos del descuento para parejas en <a class="under" href="/condiciones.html#pareja">las condiciones del pase</a>.</p></details>
 </section>
 <section class="wrap extra" id="demo"><div><div class="overline">Una historia independiente</div><h2>La cinta 87</h2><p>Una voz se cuela en la despedida de una emisora. Escuchad la grabación y encontrad el original en el archivo.</p></div><a class="more" href="/cinta-87.html">Probar la demo gratis ↗</a></section>`);
}
export function renderAll(){
 return shell('Los 48 prólogos para dos · La Última Pieza','Cuatro series, doce casos en cada una. Probad gratis los misterios en dos pantallas.',`
 <section class="wrap full"><div class="overline">Dos pantallas · Gratis sin registro</div><h1>Elegid vuestra <em>historia</em></h1><p class="lead">Una persona crea la sala. La otra abre la invitación. Contad lo que veis sin enseñaros las pantallas. Cada prólogo tiene dos escenas. En la historia completa, cada personaje decide cuándo confiarle su secreto al otro.</p>
 <nav class="selector">${worlds.map((w,i)=>`<a href="#serie-${i+1}">${esc(w.title)} ↓</a>`).join('')}</nav></section>
 ${worlds.map((w,i)=>`<section class="wrap" id="serie-${i+1}">${heading('0'+(i+1)+' / '+genres[i],w.title)}<p class="lead">${esc(w.logline)}</p><p class="series-note">${i===0?'El caso 01 es un especial independiente. La historia de Mara y Teo comienza en el 02.':'Doce capítulos en orden · '+esc(w.roles.join(' / '))}</p><div class="shelf">${shop.slice(i*12,12+i*12).map(card).join('')}</div><a class="under" href="#contenido">Volver a las series ↑</a></section>`).join('')}`,true);
}
