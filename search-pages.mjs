import {renderCatalogue,renderAll} from './portada-series.mjs';
export {renderCatalogue};
import {siteHeader,siteFooter,caseGroup,frameAssets} from './site-frame.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {regularAmountCents} from './partner-offer.mjs';

const origin='https://www.laultimapieza.es';
const page=Object.freeze({
  path:'/escape-room-online-en-pareja/',
  title:'Escape room online en pareja · La Última Pieza',
  description:'Descubrid cómo jugar un escape room en pareja. Empezad con La cinta 87, una demo gratis en dos pantallas, y explorad los casos de «El club de las coartadas».',
  image:'/valdemar-art-01.webp'
});

export const homeDiscoveryLink=()=>`<a href="${page.path}">Escape room online en pareja</a>`;
export const subscriptionPage=Object.freeze({
  path:'/suscripcion/', title:'Suscripción a juegos de misterio online · La Última Pieza',
  description:'Descubre qué incluye la suscripción de La Última Pieza, los cuatro primeros juegos, el precio por persona y las condiciones para jugar en pareja.'
});
const catalogue={path:'/juegos-de-misterio/'};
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

export function renderSearchPage(items){
  const stories=[1,3].map(id=>{
    const {title,image,coverAlt,question,roleA,roleB}=items.find(item=>item.id===id);
    return {path:'/valdemar/'+String(id).padStart(2,'0')+'/',title,image,alt:coverAlt,question,a:roleA,b:roleB};
  });
  return frameAssets(`<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}"><link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="La Última Pieza">
<meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${origin+page.image}"><meta property="og:image:alt" content="La verja del balneario San Telmo.">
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
  <figure class="portafoto"><img src="${page.image}" alt="El balneario de San Telmo." width="762" height="506" fetchpriority="high"><figcaption><span>El club de las coartadas</span><a href="/valdemar/01/">Mi más sentido pésame <span aria-hidden="true">↗</span></a></figcaption></figure></section>
  <section class="lectura" aria-labelledby="como"><h2 id="como">¿Cómo se juega en pareja?</h2><div><p>Abrid la misma aventura y elegid <strong>En pareja</strong>. Cada persona recibe un papel y consulta sus evidencias. Al volver a la escena, contadle a vuestro compañero el detalle que habéis encontrado y decidid qué comprobar después.</p>
  <p>En <em>Mi más sentido pésame</em>, una persona levanta el sello de la postal. La otra comprueba su dibujo en el registro del puerto. Hablad sin enseñaros las pantallas.</p></div></section>
  <section class="coleccion" aria-labelledby="casos"><h2 id="casos">Dos misterios incluidos en la primera cuota</h2><div class="rejilla">${stories.map(storyCard).join('\n')}</div></section>
  <section class="preguntas" aria-labelledby="antes"><h2 id="antes">Antes de empezar</h2><div>
    <details open><summary>¿Cuánto dura una partida?</summary><p>Cada prólogo incluye dos escenas y el pase añade otras seis. Podéis retomar la partida.</p></details>
    <details><summary>¿Puedo investigar en solitario?</summary><p>Sí. En modalidad <strong>En solitario</strong> puedes consultar las pistas de ambos papeles y cotejarlas a tu ritmo.</p></details>
    <details><summary>¿Necesitamos dos cuentas?</summary><p>Para la demo basta con dos pantallas. Una persona crea la sala y la otra se une con el código. No necesitáis cuenta. En los juegos del pase, cada persona tiene su propia suscripción. Añadíos mutuamente en el perfil y elegid «En pareja» al entrar en el mismo caso.</p></details>
    <details><summary>¿Por dónde empezamos si queremos probar un juego?</summary><p>Podéis abrir la <a href="/cinta-87.html">demo de La cinta 87</a> desde el navegador. En el catálogo, cada ficha presenta el misterio y los papeles de la aventura.</p></details>
  </div></section>
  <section class="lectura oferta"><h2>Vuestra primera noche de misterio</h2><div><p>La primera cuota abre un especial y tres capítulos de «El club de las coartadas». Si ambos tenéis suscripción activa y os añadís mutuamente, podéis ahorrar un 50 % desde la siguiente cuota. Consultad el precio por persona y las condiciones.</p><div class="acciones"><a class="primaria" href="/suscripcion/">Ver precio y suscripción</a></div></div></section>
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
  await writeFile(join(root,'index.html'),renderCatalogue(),'utf8');
  await mkdir(join(root,'prologos'),{recursive:true});
  await writeFile(join(root,'prologos','index.html'),renderAll(),'utf8');
  const listTarget=join(root,catalogue.path.slice(1));
  await mkdir(listTarget,{recursive:true});
  // Static hosts also forward old shared links, including campaign parameters and fragments.
  await writeFile(join(listTarget,'index.html'),'<!doctype html><html lang="es"><meta charset="utf-8"><title>La Última Pieza</title><link rel="canonical" href="'+origin+'/"><meta name="robots" content="noindex,follow"><script>location.replace("/"+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url=/"></noscript><a href="/">Abrir La Última Pieza</a></html>','utf8');
  return searchPages.map(({path})=>path);
}

