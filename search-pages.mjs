import {siteHeader,siteFooter,caseGroup,frameAssets} from './site-frame.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {regularAmountCents} from './partner-offer.mjs';

const origin='https://www.laultimapieza.es';
const page=Object.freeze({
  path:'/escape-room-online-en-pareja/',
  title:'Escape room online en pareja · La Última Pieza',
  description:'Descubrid cómo jugar un escape room en pareja. Empezad con La cinta 87, una demo gratis en dos pantallas, y explorad los casos de Código Valdemar.',
  image:'/mansion-room-1.webp'
});

export const homeDiscoveryLink=()=>`<a href="${page.path}">Escape room online en pareja</a>`;
export const subscriptionPage=Object.freeze({
  path:'/suscripcion/', title:'Suscripción a juegos de misterio online · La Última Pieza',
  description:'Descubre qué incluye la suscripción de La Última Pieza, los cuatro primeros juegos, el precio por persona y las condiciones para jugar en pareja.'
});
const catalogue=Object.freeze({
  path:'/juegos-de-misterio/', title:'Juegos de misterio online en pareja · La Última Pieza',
  description:'Jugad gratis el prólogo de La novia de Valdemar. En dos pantallas, desmontad una acusación de asesinato en directo sin revelar dónde se esconde Vera.',
  image:'/novia-valdemar.jpg',imageAlt:'La novia de Valdemar. Vera se vuelve hacia la cámara el día de su boda.'
});
export const searchPages=Object.freeze([page]);

const escapes={'&':'&amp;','"':'&quot;',"'":'&#39;','<':'&lt;','>':'&gt;'};
const esc=s=>String(s).replace(/[&"'<>]/g,c=>escapes[c]);
const json=data=>JSON.stringify(data).replace(/</g,'\\u003c');
const canonical=origin+page.path;
const schema={
  '@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':canonical,url:canonical,name:page.title,description:page.description,inLanguage:'es',breadcrumb:{'@id':canonical+'#migas'}},
    {'@type':'BreadcrumbList','@id':canonical+'#migas',itemListElement:[
      {'@type':'ListItem',position:1,name:'La Última Pieza',item:origin+'/'},
      {'@type':'ListItem',position:2,name:'Escape room online en pareja',item:canonical}
    ]}
  ]
};

function storyCard(story){
  return `<article class="caso">
    <a class="caso-foto" href="${story.path}" aria-label="Abrir la ficha de ${esc(story.title)}"><img src="${story.image}" alt="${esc(story.alt)}" width="764" height="508" loading="lazy" decoding="async"></a>
    <div class="caso-texto"><h3><a href="${story.path}">${esc(story.title)}</a></h3><p>${esc(story.question)}</p>
    <dl class="papeles"><div><dt>Papel 1</dt><dd>${esc(story.a)}</dd></div><div><dt>Papel 2</dt><dd>${esc(story.b)}</dd></div></dl></div>
  </article>`;
}

const symbols={
  people:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 3.2a4 4 0 0 1 0 7.6 M22 21v-2a4 4 0 0 0-3-3.87',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0 M16 16l5.5 5.5',
  play:'M6 4.7Q6 3 7.5 4l12 7q1.6 1 0 2l-12 7q-1.5 1-1.5-.7Z',
  folder:'M2 7V5a1 1 0 0 1 1-1h6l2 3h9a2 2 0 0 1 2 2v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7Z M2 10h20',
  map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15 M15 6v15',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  key:'M21 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 12 3 21 M5 19l-2-2 M8 16l-2-2',
  close:'M5 5l14 14M19 5 5 19'
};
const icon=key=>`<svg width="20" height="20" aria-hidden="true" fill="${key==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${symbols[key]}"/></svg>`;

export function renderCatalogue(items){
  const url=origin+'/';
  const gamesId='juegos-incluidos';
  const casePath=item=>'/valdemar/'+String(item.id).padStart(2,'0')+'/';
  const pick=(genre,id)=>[genre,items[id-1].title,casePath(items[id-1]),items[id-1].image];
  const picks=[pick('Suspense',2), ['Terror psicológico','El tercer jugador','/#casos?mundo=umbravia','/umbravia-farol.webp'],
    ['Aventuras','La ruta prohibida','/#casos?mundo=expedicion','/ambar-tallado.webp'],pick('Romance',3),pick('Investigación',7)];
  const price=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(regularAmountCents/100).replace(/\s/g,' ');
  const list={'@type':'ItemList','@id':url+'#lista',name:'Los casos de Código Valdemar',numberOfItems:items.length,
    itemListElement:items.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.title,url:origin+casePath(item)}))};
  const discovery={'@context':'https://schema.org','@graph':[
    {'@type':'CollectionPage','@id':url,url,name:catalogue.title,description:catalogue.description,inLanguage:'es',mainEntity:{'@id':list['@id']}},
    list
  ]};
  return frameAssets(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${esc(catalogue.title)}</title><meta name="description" content="${esc(catalogue.description)}"><link rel="canonical" href="${url}">
    <meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="La Última Pieza"><meta property="og:title" content="${esc(catalogue.title)}"><meta property="og:description" content="${esc(catalogue.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin+catalogue.image}"><meta property="og:image:alt" content="${esc(catalogue.imageAlt)}"><meta name="twitter:card" content="summary_large_image">
    <link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-pieza.svg"><link rel="stylesheet" href="/brand.css?v=eye-1"><link rel="stylesheet" href="/juegos-de-misterio/catalogo.css?v=9">
    <script type="application/ld+json">${json(discovery)}</script><script defer src="/marketing-medicion.js?v=87b009e8750d"></script><link rel="stylesheet" href="/juegos-de-misterio/ambiente.css"><script defer src="/juegos-de-misterio/ambiente.js"></script><script defer src="/juegos-de-misterio/portada.js?v=2"></script><script defer src="/entrada.js?v=78bcc878e77f"></script></head>
    <body class="portada"><a class="saltar" href="#contenido">Saltar al contenido</a>
    <header class="mast"><div class="barra"><a class="marca" href="/" aria-label="La Última Pieza, inicio"><span class="brand-icon" aria-hidden="true"><img src="/brand-logo.png?v=eye-1" width="1280" height="1280" alt=""></span><span>La Última Pieza</span></a>
      <nav aria-label="Principal"><a href="#${gamesId}">Los juegos</a><a href="#demo">Demo gratis</a><a href="/#perfil?acceso=login">Entrar</a></nav></div></header>
    <main id="contenido" tabindex="-1">
    <section class="misterio-portada" aria-labelledby="portada-titulo">
      <img class="escenario" src="/mansion-room-1.webp" width="762" height="506" alt="" fetchpriority="high">
      <div class="marco inicio">
        <div class="presentacion">
          <p class="rotulo destacado">Código Valdemar <span aria-hidden="true"></span> Caso 01</p>
          <h1 id="portada-titulo">La novia de <em>Valdemar</em></h1>
          <p class="propuesta">Vera desapareció en su boda hace 27 años. El programa está a punto de acusar al pianista de su asesinato. Suena el teléfono en el plató.</p>
          <p class="propuesta"><strong>«Soy Vera. Si emitís esa cinta, demostraréis que estoy viva. Y mi marido sabrá dónde encontrarme».</strong></p>
          <ul class="datos" aria-label="Datos del juego">
            <li>${icon('people')}1–2 jugadores</li><li>${icon('clock')}${esc(items[0].duration)} de juego completo</li><li>${icon('search')}Suspense</li>
          </ul>
          <div class="acciones"><a class="boton oro" href="/pareja/?caso=1">${icon('search')}Empezar gratis</a>
            <a class="boton cristal" href="/cinta-87.html">${icon('play')}Probar La cinta 87</a></div>
          <p class="sin-cuenta">Dos pantallas, dos pistas distintas · Sin registro ni tarjeta</p>
        </div>
        <button class="prueba" type="button" aria-haspopup="dialog" aria-controls="fotografia" hidden>
          <img width="96" height="72" alt="" src="/novia-valdemar.jpg"><span>${icon('search')}Examinar la foto</span>
        </button>
      </div>
    </section>
    <section id="${gamesId}" class="biblioteca marco" aria-labelledby="titulo-casos">
      <div class="seccion-cab">
        <div><p class="rotulo">Temporada 1 · 12 casos</p><h2 id="titulo-casos">Código Valdemar</h2></div>
        <div class="selector" role="group" aria-label="Casos por mes" hidden>
        ${[1,2,3,0].map(m=>`<button type="button" data-mes="${m}" aria-pressed="${m===1}">${m?'Mes '+m:'Todos'}</button>`).join('')}
        </div>
      </div>
      <p class="sr" role="status" id="recuento"></p>
      ${[1,2,3].map(month=>caseGroup(items,month,true)).join('')}
      <div class="explorar"><a href="/prologos/">${icon('search')}Los 48 prólogos</a><a href="/#tableros">${icon('map')}Mapa de temporadas</a>
        <a href="/#como-se-juega">${icon('book')}Cómo se juega</a>
        <a href="/#desafios">${icon('key')}Retos extra</a></div>
    </section>
    <section class="demo" id="demo" aria-labelledby="demo-titulo"><div class="marco demo-interior">
      <div class="demo-imagen"><img src="/cinta87-mesa.webp" alt="Un magnetófono, una fotografía y el registro de Radio Valdemar." width="1536" height="1024" loading="lazy">
        <div class="reproductor" hidden><button type="button" class="escucha" aria-label="Escuchar la pista de audio"><i aria-hidden="true"></i><strong>Escuchar una pista</strong></button>
        <audio preload="none" src="/cinta87-piloto.wav"></audio><details class="transcripcion"><summary>Transcripción</summary><p>Dos tonos cortos y uno largo, seguidos de un soplo.</p></details><p class="audio-estado sr" role="status"></p></div>
      </div>
      <div class="demo-texto"><p class="rotulo">Demo gratuita · Radio Valdemar</p><h2 id="demo-titulo">La cinta <em>87</em></h2>
      <p>La última emisión de Radio Valdemar ha desaparecido. Escucha la señal de la cinta piloto y compárala con las fichas del archivo. ¿En qué caja está el original?</p>
      <p class="modos">A solas o en dos pantallas, con una pista distinta para cada persona.</p>
      <a class="boton oro" href="/cinta-87.html">${icon('play')}Jugar la demo gratis</a><small>10–15 minutos · Sin registro</small></div>
    </div></section>
    <section class="generos marco" aria-labelledby="generos-titulo">
      <div class="seccion-cab"><h2 id="generos-titulo">¿Qué os apetece investigar?</h2><a href="/#casos">Ver todas las temporadas</a></div>
      <div class="mundos">${picks.map(([genre,name,path,art])=>`<a href="${path}"><img src="${art}" alt="" loading="lazy" width="380" height="420"><span>${genre}</span><strong>${esc(name)}</strong></a>`).join('')}</div>
    </section>
    <section class="pase" id="pase" aria-labelledby="titulo-pase"><div class="marco pase-interior">
      <div><p class="rotulo">4 juegos cada mes</p><h2 id="titulo-pase">Suscripción a <em>juegos de misterio.</em></h2>
      <p>En el primer caso, tú ves la boda reconstruida en el plató. Tu pareja recorre la finca abandonada. ¿Qué cambió al montar el decorado? Tendréis que hablar para descubrirlo antes de salir en directo.</p><p>A solas controlas ambas perspectivas. En pareja, cada persona necesita su propia suscripción.</p><a class="enlace" href="${subscriptionPage.path}">Qué incluye la suscripción</a></div>
      <div class="precio"><p><strong>${price}</strong> <span>/ mes</span></p><small>Por persona · IVA incluido</small>
      <a class="boton oro" href="${subscriptionPage.path}" data-oferta>Ver la suscripción</a>
      <p class="estado" data-estado>Consulta las condiciones y la disponibilidad del pase.</p></div>
    </div></section>
    <dialog id="fotografia" aria-labelledby="titulo-foto">
      <div class="foto-cab"><h2 id="titulo-foto">La boda de Vera · 12 de junio de 1999</h2><form method="dialog"><button class="cerrar" aria-label="Cerrar la fotografía">${icon('close')}</button></form></div>
      <div class="mesa-foto"><img src="/novia-valdemar.jpg" width="1536" height="1024" alt="Vera mira por encima del hombro. Lleva una cinta roja en la muñeca. Al fondo se ve al pianista."><i hidden></i></div>
      <div class="laboratorio"><button type="button" aria-pressed="false" data-negative>Ver negativo</button><label>Ampliar <input type="range" min="1" max="3" value="1" step=".25" aria-label="Ampliar la fotografía"></label><button type="button" data-center>Restaurar</button></div>
      <p class="desplazar" hidden>Arrastra la imagen o usa las flechas para explorar.</p>
      <p>Vestuario necesita un último detalle para recrear la boda. ¿Dónde lleva Vera la cinta roja?</p>
      <div class="respuestas"><button type="button">En el pelo</button><button type="button" data-acierto>En la muñeca</button><button type="button">En el vestido</button></div>
      <div class="pista"><button type="button" data-pista>Ver una pista</button><p role="status"></p></div>
      <a class="boton oro" href="/pareja/?caso=1" hidden>Jugar el prólogo en pareja</a>
    </dialog>
    </main>${siteFooter(items,true)}</body></html>`);
}
export function renderSearchPage(items){
  const stories=[1,3].map(id=>{
    const {title,image,coverAlt,question,roleA,roleB}=items.find(item=>item.id===id);
    return {path:'/valdemar/'+String(id).padStart(2,'0')+'/',title,image,alt:coverAlt,question,a:roleA,b:roleB};
  });
  return frameAssets(`<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}"><link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="La Última Pieza">
<meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${origin+page.image}"><meta property="og:image:alt" content="Entrada de la finca Valdemar, escenario de la boda de Vera.">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(page.title)}"><meta name="twitter:description" content="${esc(page.description)}"><meta name="twitter:image" content="${origin+page.image}">
<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-pieza.svg"><link rel="stylesheet" href="${page.path}pareja.css">
<script type="application/ld+json">${json(schema)}</script><script defer src="/marketing-medicion.js?v=87b009e8750d"></script></head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
${siteHeader()}
<main id="contenido" tabindex="-1">
  <section class="portada" aria-labelledby="pagina"><div class="portadilla">
    <h1 id="pagina">Escape room online <em>en pareja</em></h1>
    <p>En la última emisión de Radio Valdemar ha quedado una señal. Una persona la escucha en la cabina y la otra examina las fichas del archivo. La demo dura de 10 a 15 minutos. ¿Qué caja guarda la grabación original?</p>
    <div class="acciones"><a class="primaria" href="/cinta-87.html">Jugar gratis a La cinta 87</a><a href="/suscripcion/">Ver el precio por persona</a></div>
  </div>
  <figure class="portafoto"><img src="${page.image}" alt="La verja y la fachada de piedra de Valdemar bajo la tormenta." width="762" height="506" fetchpriority="high"><figcaption><span>Código Valdemar</span><a href="/valdemar/01/">La novia de Valdemar <span aria-hidden="true">↗</span></a></figcaption></figure></section>
  <section class="lectura" aria-labelledby="como"><h2 id="como">¿Cómo se juega en pareja?</h2><div><p>Abrid la misma aventura y elegid <strong>En pareja</strong>. Cada persona recibe un papel y consulta sus evidencias. Al volver a la escena, contadle a vuestro compañero el detalle que habéis encontrado y decidid qué comprobar después.</p>
  <p>En <em>La novia de Valdemar</em>, probad a describir el salón de la boda sin enseñaros las pantallas. Una persona ve la reconstrucción que saldrá en televisión. La otra puede comprobar cada detalle en la finca original.</p></div></section>
  <section class="coleccion" aria-labelledby="casos"><h2 id="casos">Dos misterios incluidos en la primera cuota</h2><div class="rejilla">${stories.map(storyCard).join('\n')}</div></section>
  <section class="preguntas" aria-labelledby="antes"><h2 id="antes">Antes de empezar</h2><div>
    <details open><summary>¿Cuánto dura una partida?</summary><p>Calculad entre 75 y 90 minutos para <em>La novia de Valdemar</em> y unos 60 minutos para <em>Cita en otra vida</em>. Podéis retomar la partida.</p></details>
    <details><summary>¿Puedo investigar en solitario?</summary><p>Sí. En modalidad <strong>En solitario</strong> puedes consultar las pistas de ambos papeles y cotejarlas a tu ritmo.</p></details>
    <details><summary>¿Necesitamos dos cuentas?</summary><p>Para la demo basta con dos pantallas. Una persona crea la sala y la otra se une con el código. No necesitáis cuenta. En los juegos del pase, cada persona tiene su propia suscripción. Añadíos mutuamente en el perfil y elegid «En pareja» al entrar en el mismo caso.</p></details>
    <details><summary>¿Por dónde empezamos si queremos probar un juego?</summary><p>Podéis abrir la <a href="/cinta-87.html">demo de La cinta 87</a> desde el navegador. En el catálogo, cada ficha presenta el misterio y los papeles de la aventura.</p></details>
  </div></section>
  <section class="lectura oferta"><h2>Vuestra primera noche de misterio</h2><div><p>La primera cuota abre cuatro juegos de Código Valdemar. Si ambos tenéis suscripción activa y os añadís mutuamente, podéis ahorrar un 50 % desde la siguiente cuota. Consultad el precio por persona y las condiciones.</p><div class="acciones"><a class="primaria" href="/suscripcion/">Ver precio y suscripción</a></div></div></section>
</main>${siteFooter(items)}</body></html>`);
}

const css=`
:root{color-scheme:dark;--fondo:#0c151a;--panel:#182725;--crema:#f5ead4;--oro:#ebc385;--tenue:#c5cbbd;--linea:#42544e;--serif:Georgia,'Times New Roman',serif}
*{box-sizing:border-box}
body{margin:0;background:var(--fondo);color:var(--crema);font:400 1.04rem/1.55 system-ui,-apple-system,'Segoe UI',sans-serif}
header,footer{border-block-end:1px solid var(--linea);background:#101c20}
.barra,main{max-width:76rem;margin-inline:auto}
.barra{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.7rem clamp(1rem,3.4vw,3.2rem)}
nav,.acciones{display:flex;align-items:center;flex-wrap:wrap;gap:.55rem 1.4rem}
a{color:var(--oro);text-decoration-thickness:.08em;text-underline-offset:.24em}
a:hover{color:#fff3d6}
a:focus-visible,summary:focus-visible{outline:3px solid #ffd289;outline-offset:4px}
.saltar{position:absolute;top:.6rem;left:.6rem;z-index:3;padding:.65rem 1rem;background:#f5ead4;color:#15211c;transform:translateY(-180%)}
.saltar:focus{transform:none}
.marca{display:inline-flex;align-items:center;gap:.65rem;font:700 1.25rem/1.1 var(--serif);color:var(--crema);text-decoration:none}
.marca img{width:2.6rem;height:2.6rem;object-fit:contain}
nav a{display:inline-flex;align-items:center;min-height:2.75rem;font-weight:550}
main{padding:0 clamp(1rem,3.4vw,3.2rem) clamp(2rem,6vw,5rem)}
.portada{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:clamp(1.4rem,4vw,4rem);align-items:center;padding-block:clamp(2rem,6vw,5rem)}
h1,h2,h3{font-family:var(--serif);text-wrap:balance;margin:0;font-weight:650}
h1{font-size:clamp(3rem,5.4vw,5.4rem);line-height:.99;letter-spacing:-.045em}
h1 em{display:block;font-weight:500;color:var(--oro)}
.portadilla>p{max-width:37rem;margin:1.3rem 0 1.55rem;color:var(--tenue);font-size:clamp(1.06rem,1.5vw,1.24rem);line-height:1.5}
.acciones a{display:inline-flex;align-items:center;gap:.3em;min-height:2.8rem;font-weight:650}
.acciones .primaria{padding:.65rem 1rem;border:1px solid #f1d09b;border-radius:.36rem;background:var(--oro);color:#2b251a;text-decoration:none}
.primaria:hover{background:#f8d69f}
.portafoto{position:relative;margin:0;overflow:hidden;border:1px solid #837457;border-radius:.4rem;background:#26342c}
.portafoto img{display:block;width:100%;height:auto;aspect-ratio:1.27;object-fit:cover}
.portafoto figcaption{position:absolute;inset:auto 0 0;padding:4rem 1.25rem 1rem;background:linear-gradient(transparent,#0c1519e6 56%,#0c1519)}
.portafoto figcaption>span{display:block;color:var(--oro);font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.11em}
.portafoto figcaption a{font:600 clamp(1.25rem,2.1vw,1.75rem)/1.35 var(--serif);color:var(--crema)}
h2{font-size:clamp(1.85rem,3.1vw,2.9rem);line-height:1.12;letter-spacing:-.025em}
.lectura,.preguntas{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:clamp(1rem,4vw,4rem);padding:clamp(1.15rem,3.2vw,2.55rem);border:1px solid var(--linea);border-radius:.4rem;background:var(--panel)}
.lectura p,.preguntas p{margin:0 0 .7rem}.lectura p:last-child,.preguntas p:last-child{margin-bottom:0}
.coleccion{padding-block:clamp(2.4rem,6vw,5rem)}
.catalogo-intro{padding-block:clamp(2rem,6vw,4rem) 1rem;max-width:58rem}
.catalogo-intro p{max-width:46rem;font-size:1.15rem}
.oferta{margin-top:1.8rem}.oferta .acciones{margin-top:.85rem}
.rejilla{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(.9rem,2.5vw,1.8rem);margin-top:1.35rem}
.caso{overflow:hidden;border:1px solid #9c8c70;border-radius:.4rem;background:#f0e7d2;color:#302b22}
.caso-foto{display:block}.caso-foto:focus-visible{outline-offset:-4px}
.caso-foto img{display:block;width:100%;height:auto;aspect-ratio:2.15;object-fit:cover}
.caso-texto{padding:clamp(1rem,2.5vw,1.65rem)}
h3{font-size:clamp(1.42rem,2.3vw,1.95rem);line-height:1.15}.caso h3 a{color:#302b22}
.caso p{margin:.7rem 0 1rem}
.papeles{margin:0;border-top:1px solid #b6a88e}
.papeles>div{display:grid;grid-template-columns:4.5rem minmax(0,1fr);gap:.5rem;padding:.6rem 0;border-bottom:1px solid #cbbfa7}
.papeles dt{font-size:.9rem;font-weight:700;color:#584128}.papeles dd{margin:0;font-size:.96rem}
.preguntas{background:transparent;border-inline:0;border-radius:0;padding-inline:0}
.preguntas details{border-bottom:1px solid var(--linea);padding:.2rem 0 .5rem}
.preguntas summary{padding:.55rem 0;font-weight:650;color:var(--oro);cursor:pointer}.preguntas p{color:var(--tenue)}
footer{border-block:1px solid var(--linea)}footer a{font-size:.95rem}
@media(max-width:48rem){.portada,.lectura,.preguntas{grid-template-columns:1fr}.portafoto img{aspect-ratio:1.95}.portada{gap:1.4rem}.barra{flex-wrap:wrap}.rejilla{gap:1rem}.papeles>div{grid-template-columns:1fr;gap:.1rem}}
@media(max-width:37rem){.rejilla{grid-template-columns:1fr}.portafoto img{aspect-ratio:1.5}.acciones{align-items:flex-start}.barra{gap:.15rem}.barra nav{gap:.3rem 1rem}.caso-foto img{aspect-ratio:1.9}}
`.trim();

export async function writeSearchPages(publicDir,items){
  const root=publicDir instanceof URL?fileURLToPath(publicDir):publicDir;
  const target=join(root,page.path.slice(1));
  await mkdir(target,{recursive:true});
  await writeFile(join(target,'index.html'),renderSearchPage(items),'utf8');
  await writeFile(join(target,'pareja.css'),css,'utf8');
  await writeFile(join(root,'index.html'),renderCatalogue(items),'utf8');
  const listTarget=join(root,catalogue.path.slice(1));
  await mkdir(listTarget,{recursive:true});
  // Static hosts also forward old shared links, including campaign parameters and fragments.
  await writeFile(join(listTarget,'index.html'),'<!doctype html><html lang="es"><meta charset="utf-8"><title>La Última Pieza</title><link rel="canonical" href="'+origin+'/"><meta name="robots" content="noindex,follow"><script>location.replace("/"+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url=/"></noscript><a href="/">Abrir La Última Pieza</a></html>','utf8');
  return searchPages.map(({path})=>path);
}

