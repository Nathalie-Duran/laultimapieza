import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {regularAmountCents} from './partner-offer.mjs';

const origin='https://www.laultimapieza.es';
const page=Object.freeze({
  path:'/escape-room-online-en-pareja/',
  title:'Escape room online en pareja · La Última Pieza',
  description:'Descubrid cómo jugar un escape room en pareja. Empezad con La cinta 87, una demo gratis por turnos en un mismo dispositivo, y explorad los casos de Código Valdemar.',
  image:'/mansion-room-1.webp'
});

export const homeDiscoveryLink=()=>`<a href="${page.path}">Escape room online en pareja</a>`;
export const subscriptionPage=Object.freeze({
  path:'/suscripcion/', title:'Suscripción a juegos de misterio online · La Última Pieza',
  description:'Descubre qué incluye la suscripción de La Última Pieza, los cuatro primeros juegos, el precio por persona y las condiciones para jugar en pareja.'
});
const catalogue=Object.freeze({
  path:'/juegos-de-misterio/', title:'Juegos de misterio online en español · Código Valdemar · La Última Pieza',
  description:'Juegos de misterio en español para investigar a solas o en pareja. Prueba gratis La cinta 87 y descubre los doce casos de Código Valdemar.',
  image:'/misterio-mesa-de-pistas.webp',imageAlt:'Un magnetófono con la cinta 87 y la tecla de reproducción encendida, junto a una fotografía y un registro manuscrito.'
});
export const searchPages=Object.freeze([page,catalogue]);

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

function publicHeader(){
  return '<header><div class="barra"><a class="marca" href="/" aria-label="La Última Pieza, inicio"><img src="/brand-logo.png" width="44" height="44" alt=""><span>La Última Pieza</span></a><nav aria-label="Principal"><a href="/juegos-de-misterio/">Juegos</a><a href="/suscripcion/">Suscripción</a></nav></div></header>';
}
function publicFooter(){
  return '<footer><div class="barra"><a href="/">La Última Pieza</a><nav aria-label="Ayuda e información legal"><a href="/ayuda.html">Ayuda y contacto</a><a href="/aviso-legal.html">Aviso legal</a><a href="/condiciones.html">Condiciones</a><a href="/desistimiento.html">Desistir del contrato aquí</a><a href="/privacidad.html">Privacidad y datos</a><a href="/#accesibilidad">Accesibilidad</a><a href="https://www.instagram.com/ultimapiez/" rel="me">Instagram</a></nav></div></footer>';
}
export function renderCatalogue(items){
  const url=origin+catalogue.path;
  const casePath=item=>'/valdemar/'+String(item.id).padStart(2,'0')+'/';
  const price=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(regularAmountCents/100).replace(/\s/g,' ');
  const list={'@type':'ItemList','@id':url+'#lista',name:'Los casos de Código Valdemar',numberOfItems:items.length,
    itemListElement:items.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.title,url:origin+casePath(item)}))};
  const discovery={'@context':'https://schema.org','@graph':[
    {'@type':'CollectionPage','@id':url,url,name:catalogue.title,description:catalogue.description,inLanguage:'es',mainEntity:{'@id':list['@id']}},
    list
  ]};
  const card=item=>{
    const href=casePath(item);
    const question=item.id===1?'Reconocéis vuestras caras en la foto que os envía Ada. Ninguno recuerda haber estado en esa casa. ¿Quién más estaba allí?':item.question;
    return `<article class="caso"><a class="caso-enlace" href="${href}" aria-labelledby="caso-${item.id}"><span class="caso-foto"><img src="${esc(item.image)}" width="764" height="508" loading="lazy" decoding="async" alt="${esc(item.coverAlt)}"></span>
      <div class="caso-texto"><h4 id="caso-${item.id}">${esc(item.title)}</h4><p>${esc(question)}</p><small>${esc(item.duration)} estimados</small></div></a></article>`;
  };
  const blocks=[1,2,3].map(month=>`<section class="coleccion" aria-labelledby="mes-${month}"><h3 id="mes-${month}">${['Casos 01–04','Casos 05–08','Casos 09–12'][month-1]} <span>${['Primera cuota','Segunda cuota','Tercera cuota'][month-1]}</span></h3><div class="rejilla">${items.filter(item=>item.month===month).map(card).join('')}</div></section>`).join('');
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${esc(catalogue.title)}</title><meta name="description" content="${esc(catalogue.description)}"><link rel="canonical" href="${url}">
    <meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="La Última Pieza"><meta property="og:title" content="${esc(catalogue.title)}"><meta property="og:description" content="${esc(catalogue.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin+catalogue.image}"><meta property="og:image:alt" content="${esc(catalogue.imageAlt)}"><meta name="twitter:card" content="summary_large_image">
    <link rel="icon" type="image/png" href="/brand-logo.png"><link rel="stylesheet" href="${page.path}pareja.css"><link rel="stylesheet" href="/brand.css?v=eye-1"><link rel="stylesheet" href="/juegos-de-misterio/catalogo.css?v=5"><script type="application/ld+json">${json(discovery)}</script><script defer src="/marketing-medicion.js?v=87b009e8750d"></script></head>
    <body class="misterio-catalogo"><a class="saltar" href="#contenido">Saltar al contenido</a>
    <header class="misterio-cabecera"><div class="barra"><a class="marca" href="/" aria-label="La Última Pieza, inicio"><span class="brand-icon" aria-hidden="true"><img src="/brand-logo.png?v=eye-1" width="1280" height="1280" alt=""></span><span class="marca-nombre">La Última Pieza<small>Misterios para compartir</small></span></a>
    <nav aria-label="Principal"><a href="#casos">Los juegos</a><a class="nav-pase" href="${subscriptionPage.path}">Ver suscripción</a></nav></div></header>
    <main id="contenido" tabindex="-1">
    <section class="misterio-portada" aria-labelledby="portada-titulo">
      <figure class="misterio-imagen"><img src="${catalogue.image}" width="1080" height="720" fetchpriority="high" alt="${esc(catalogue.imageAlt)}"></figure>
      <div class="misterio-apertura"><p class="misterio-serie">Juegos de misterio online en español</p>
        <h1 id="portada-titulo">¿Qué esconde <em>la cinta 87?</em></h1>
        <p>Dale al play. Una persona escucha la grabación y la otra contrasta las pistas. ¿Coinciden vuestras versiones? También puedes investigar los dos papeles a solas.</p>
        <div class="acciones"><a class="primaria" href="/cinta-87.html">Jugar la demo gratis<span aria-hidden="true"> →</span></a><a class="secundaria" href="${subscriptionPage.path}">Ver el pase mensual</a></div>
        <small class="misterio-demo-datos">La cinta 87 · Demo de 10–15 minutos · Sin registro</small>
      </div>
    </section>
    <section class="misterio-papeles" aria-labelledby="papeles-titulo"><div class="misterio-contexto">
      <p class="misterio-serie">Dentro del primer caso · Código Valdemar</p>
      <h2 id="papeles-titulo">El mismo vestíbulo.<br>Treinta años de diferencia.</h2>
      <p>En la casa habitada, encuentras la funda que Ada bordó para los medallones. En la abandonada queda el cuaderno del guarda. Comparad el dibujo con lo que él anotó aquella noche para abrir el salón.</p>
      <a href="${casePath(items[0])}">Descubrir <em>${esc(items[0].title)}</em> →</a>
      </div><div class="misterio-par">
        <details class="misterio-vista"><summary><img src="/mansion-vestibulo-A.webp" alt="El llavero de la casa habitada" width="480" height="270" loading="lazy"><strong>Casa habitada</strong><span>Examinar la funda de Ada</span></summary><div><img src="/mansion-bordado-ada.webp" alt="Una huella y una pluma unidas por un hilo dorado" width="480" height="270" loading="lazy"><p>En un extremo del hilo hay un nudo. En el otro, un cabo suelto. ¿Por dónde empezaba Elías?</p></div></details>
        <details class="misterio-vista"><summary><img src="/mansion-vestibulo-B.webp" alt="El mismo vestíbulo treinta años después" width="480" height="270" loading="lazy"><strong>Casa abandonada</strong><span>Abrir el cuaderno del guarda</span></summary><div><img src="/mansion-parte-guarda.svg" alt="Dos entradas en el cuaderno, una de noche y otra al alba" width="480" height="270" loading="lazy"><p>El guarda registró dos visitas bajo la misma ventana. ¿Qué fue lo que oyó después de anochecer?</p></div></details>
      </div>
    </section>
    <section class="misterio-pase" id="pase" aria-labelledby="pase-titulo"><div><p class="misterio-serie">Pase mensual</p><h2 id="pase-titulo">Cuatro juegos de misterio cada mes.</h2>
      <p>La primera cuota abre los cuatro primeros casos de Código Valdemar. En solitario puedes investigar ambos papeles. En pareja, cada persona entra con su cuenta y su propia suscripción. <a href="${page.path}">Cómo jugar en pareja</a></p></div>
      <div class="misterio-precio"><p><strong>${price}</strong> por persona al mes, IVA incluido</p><a class="comprar-pase" href="${subscriptionPage.path}">Ver la suscripción y sus condiciones <span aria-hidden="true">→</span></a></div></section>
    <section class="misterio-casos" aria-labelledby="casos"><h2 id="casos">Los doce casos de Código Valdemar</h2>
      ${blocks}
    </section>
    <section class="misterio-demo" aria-labelledby="demo-titulo"><div><h2 id="demo-titulo">¿Tenéis diez minutos para un caso?</h2>
      <p>Probad <em>La cinta 87</em> por turnos en un mismo dispositivo. También puedes investigar los dos puestos a solas. La grabación incluye transcripción.</p>
      </div><div class="acciones"><a class="primaria" href="/cinta-87.html">Jugar a La cinta 87 <span aria-hidden="true">→</span></a></div></section>
    </main>${publicFooter()}</body></html>`;
}
export function renderSearchPage(items){
  const stories=[1,3].map(id=>{
    const {title,image,coverAlt,question,roleA,roleB}=items.find(item=>item.id===id);
    return {path:'/valdemar/'+String(id).padStart(2,'0')+'/',title,image,alt:coverAlt,question,a:roleA,b:roleB};
  });
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}"><link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="La Última Pieza">
<meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${origin+page.image}"><meta property="og:image:alt" content="La verja y la fachada de la mansión de Valdemar.">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(page.title)}"><meta name="twitter:description" content="${esc(page.description)}"><meta name="twitter:image" content="${origin+page.image}">
<link rel="icon" href="/brand-logo.png" type="image/png"><link rel="stylesheet" href="${page.path}pareja.css">
<script type="application/ld+json">${json(schema)}</script><script defer src="/marketing-medicion.js?v=87b009e8750d"></script></head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
${publicHeader()}
<main id="contenido" tabindex="-1">
  <section class="portada" aria-labelledby="pagina"><div class="portadilla">
    <h1 id="pagina">Escape room online <em>en pareja</em></h1>
    <p>En la última emisión de Radio Valdemar ha quedado una señal. Una persona la escucha en la cabina y la otra examina las fichas del archivo. La demo dura de 10 a 15 minutos. ¿Qué caja guarda la grabación original?</p>
    <div class="acciones"><a class="primaria" href="/cinta-87.html">Jugar gratis a La cinta 87</a><a href="/suscripcion/">Ver el precio por persona</a></div>
  </div>
  <figure class="portafoto"><img src="${page.image}" alt="La verja y la fachada de piedra de Valdemar bajo la tormenta." width="762" height="506" fetchpriority="high"><figcaption><span>Código Valdemar</span><a href="/valdemar/01/">El secreto de los dos mundos <span aria-hidden="true">↗</span></a></figcaption></figure></section>
  <section class="lectura" aria-labelledby="como"><h2 id="como">¿Cómo se juega en pareja?</h2><div><p>Abrid la misma aventura y elegid <strong>En pareja</strong>. Cada persona recibe un papel y consulta sus evidencias. Al volver a la escena, contadle a vuestro compañero el detalle que habéis encontrado y decidid qué comprobar después.</p>
  <p>En <em>El secreto de los dos mundos</em>, por ejemplo, uno explora la mansión habitada y el otro recorre su versión abandonada. Una marca que sobrevive en la casa vacía puede orientar a quien tiene delante el mecanismo de Ada.</p></div></section>
  <section class="coleccion" aria-labelledby="casos"><h2 id="casos">Dos misterios incluidos en la primera cuota</h2><div class="rejilla">${stories.map(storyCard).join('\n')}</div></section>
  <section class="preguntas" aria-labelledby="antes"><h2 id="antes">Antes de empezar</h2><div>
    <details open><summary>¿Cuánto dura una partida?</summary><p>Calculad entre 75 y 90 minutos para <em>El secreto de los dos mundos</em> y unos 60 minutos para <em>Cita en otra vida</em>. Podéis retomar la partida.</p></details>
    <details><summary>¿Puedo investigar en solitario?</summary><p>Sí. En modalidad <strong>En solitario</strong> puedes consultar las pistas de ambos papeles y cotejarlas a tu ritmo.</p></details>
    <details><summary>¿Necesitamos dos cuentas?</summary><p>En la demo os turnáis en un mismo dispositivo sin registraros. En los juegos del pase, cada persona tiene su propia suscripción. Añadíos mutuamente en el perfil y elegid «En pareja» al entrar en el mismo caso.</p></details>
    <details><summary>¿Por dónde empezamos si queremos probar un juego?</summary><p>Podéis abrir la <a href="/cinta-87.html">demo de La cinta 87</a> desde el navegador. En el catálogo, cada ficha presenta el misterio y los papeles de la aventura.</p></details>
  </div></section>
  <section class="lectura oferta"><h2>Vuestra primera noche de misterio</h2><div><p>La primera cuota abre cuatro juegos de Código Valdemar. Si ambos tenéis suscripción activa y os añadís mutuamente, podéis ahorrar un 50 % desde la siguiente cuota. Consultad el precio por persona y las condiciones.</p><div class="acciones"><a class="primaria" href="/suscripcion/">Ver precio y suscripción</a></div></div></section>
</main>${publicFooter()}</body></html>`;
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
  const listTarget=join(root,catalogue.path.slice(1));
  await mkdir(listTarget,{recursive:true});
  await writeFile(join(listTarget,'index.html'),renderCatalogue(items),'utf8');
  return searchPages.map(({path})=>path);
}
