import {renderCatalogue,renderAll} from './portada-series.mjs';
export {renderCatalogue};
import {siteHeader,siteFooter,frameAssets} from './site-frame.mjs';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {regularAmountCents} from './partner-offer.mjs';

const origin='https://www.laultimapieza.es';
const page=Object.freeze({
  path:'/escape-room-online-en-pareja/',
  title:'Escape room online en pareja · La Última Pieza',
  description:'Jugad a La cinta 87 desde dos pantallas. Una persona escucha la señal y la otra investiga en el archivo. Demo de escape room gratis para dos, sin cuenta.',
  image:'/cinta87-mesa.webp'
});

export const homeDiscoveryLink=()=>`<a href="${page.path}">Escape room online en pareja</a>`;
export const subscriptionPage=Object.freeze({
  path:'/suscripcion/', title:'Suscripción a juegos de misterio para dos · La Última Pieza',
  description:'Cuatro casos por cuota. Empezad con Mi más sentido pésame y El club de las coartadas. Consultad el precio por persona, el descuento en pareja y cómo cancelar.'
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
  const href=esc(story.path);
  return `<article class="gp-story">
    <a class="gp-cover" href="${href}" aria-label="Abrir la ficha de ${esc(story.title)}"><img src="${esc(story.image)}" alt="${esc(story.alt)}" width="764" height="508" loading="lazy" decoding="async"></a>
    <div><p class="gp-label">${story.id===1?'Especial independiente':'El club de las coartadas · Capítulo 2'}</p>
    <h3><a href="${href}">${esc(story.title)}</a></h3><p>${esc(story.question)}</p>
    <dl><div><dt>Pantalla 1</dt><dd>${esc(story.a)}</dd></div><div><dt>Pantalla 2</dt><dd>${esc(story.b)}</dd></div></dl>
    <a class="gp-secondary" href="/pareja/?caso=${story.id}" aria-label="Jugar gratis al prólogo de ${esc(story.title)}">Jugar al prólogo gratis <span aria-hidden="true">→</span></a></div>
  </article>`;
}

const euros=cents=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(cents/100).replace(/\s/g,' ');
const price=euros(regularAmountCents),both=euros(2*regularAmountCents);
const guide=({stories,first})=>`
  <section class="gp-hero" aria-labelledby="pagina">
    <img class="gp-art" src="${page.image}" alt="Una casete de Radio Valdemar sobre la mesa de investigación." fetchpriority="high">
    <div class="gp-inner">
      <p class="gp-label">Demo gratis · La cinta 87</p>
      <h1 id="pagina">Escape room online <em>en pareja</em></h1>
      <p class="gp-lead">Tú oyes la cinta. Tu pareja tiene el registro de las cajas. ¿Podéis encontrar la última emisión de Radio Valdemar sin miraros las pantallas?</p>
      <ul class="gp-meta" aria-label="Datos de la demo"><li>10–15 min</li><li>Dos pantallas</li><li>Sin cuenta</li></ul>
      <div class="gp-actions"><a class="gp-primary" href="/pareja/?caso=87">Jugar en pareja gratis <span aria-hidden="true">→</span></a><a href="/cinta-87.html">Jugar en solitario</a></div>
    </div>
  </section>
  <div class="gp-inner">
    <section class="gp-how" aria-labelledby="como">
      <p class="gp-label">Cómo se juega</p>
      <h2 id="como">Una llamada y dos puntos de vista</h2>
      <ol>
        <li><h3>Cread una sala</h3><p>Abrid la demo en dos móviles, tabletas u ordenadores. Una persona crea la sala y le pasa el código a la otra.</p></li>
        <li><h3>Repartíos las pistas</h3><p>En la cabina se escucha el inicio de la cinta. En el archivo se aprende a distinguir una copia de un original.</p></li>
        <li><h3>Tomad una decisión</h3><p>Describid lo que tenéis delante. Cada persona necesita la pista de la otra para responder en su pantalla.</p></li>
      </ol>
      <p>¿Jugáis a distancia? Llama a tu pareja por teléfono o videollamada antes de abrir la sala.</p>
    </section>
    <section class="gp-games" aria-labelledby="casos">
      <p class="gp-label">Después de la demo</p>
      <h2 id="casos">Dos de los cuatro casos del primer mes</h2>
      <p>Podéis empezar por la postal de Inés o entrar en el teatro Orfeo con <a href="/pareja/?caso=2">${esc(first.title)}</a>, el primer capítulo de «El club de las coartadas».</p>
      <div class="gp-stories">${stories.map(storyCard).join('\n')}</div>
      <a class="gp-secondary" href="/prologos/">Explorar los 48 prólogos gratis <span aria-hidden="true">→</span></a>
    </section>
    <section class="gp-offer" aria-labelledby="pase">
      <div><p class="gp-label">Pase mensual</p>
        <h2 id="pase">Cuatro casos por cuota</h2>
        <p>La primera cuota abre el especial de Inés y los tres primeros capítulos de «El club de las coartadas». Cada prólogo incluye dos escenas y el pase añade otras seis.</p>
        <p>Para jugar juntos a los casos completos, cada persona tiene su propia suscripción.</p>
      </div>
      <div class="gp-cost">
        <p><strong>${price}</strong> por persona al mes · IVA incluido</p>
        <p>El primer pago de los dos suma <b>${both}</b>. También se aplica la tarifa completa al reactivar un pase.</p>
        <a class="gp-primary" href="/suscripcion/">Ver precio y suscripción</a>
        <p>Si las altas están cerradas, podréis pedir el aviso de apertura por correo.</p>
      </div>
    </section>
    <section class="gp-faq" aria-labelledby="antes">
      <h2 id="antes">Antes de jugar</h2>
      <div>
        <details><summary>¿Podemos probarlo sin pagar?</summary><p>Sí. Jugad a <a href="/pareja/?caso=87">La cinta 87</a> en pareja sin registraros ni dar datos de pago. También podéis probar los dos primeros pasos de cada caso en los <a href="/prologos/">prólogos gratuitos</a>.</p></details>
        <details><summary>¿Cuándo empieza el descuento en pareja?</summary><p>Si la oferta está disponible, los dos debéis mantener vuestra suscripción activa y guardar en vuestro perfil el correo verificado de la otra persona. El descuento empieza en la próxima renovación de cada pase y se mantiene mientras se cumplan ambas condiciones. <a href="/condiciones.html#pareja">Ver las condiciones del descuento</a>.</p></details>
        <details><summary>¿Cuántos juegos incluye el pase?</summary><p>Son 48 juegos en cuatro temporadas. Cada cuota suma cuatro casos. Para pasar de temporada hay que completar la anterior. Los bloques que ya habéis pagado os esperan hasta entonces. Los cobros terminan al pagar los 48 juegos.</p></details>
        <details><summary>¿Podemos cancelar por separado?</summary><p>Sí. Cada persona puede <a href="/#suscripcion?seccion=baja">cancelar su renovación</a> antes del siguiente cobro y conserva el acceso durante el periodo pagado. Si un pase deja de estar activo, el otro vuelve a la tarifa ordinaria en las siguientes renovaciones.</p></details>
      </div>
    </section>
  </div>`;

export function renderSearchPage(items){
  const stories=[1,3].map(id=>{
    const {title,image,coverAlt,question,roleA,roleB}=items.find(item=>item.id===id);
    return {id,path:'/valdemar/'+String(id).padStart(2,'0')+'/',title,image,alt:coverAlt,question,a:roleA,b:roleB};
  });
  return frameAssets(`<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}"><link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="La Última Pieza">
<meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${origin+page.image}"><meta property="og:image:alt" content="Una casete de Radio Valdemar sobre la mesa de investigación.">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(page.title)}"><meta name="twitter:description" content="${esc(page.description)}"><meta name="twitter:image" content="${origin+page.image}">
<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-pieza.svg"><link rel="stylesheet" href="${page.path}pareja.css">
<script type="application/ld+json">${json(schema)}</script><script defer src="/marketing-medicion.js?v=87b009e8750d"></script></head>
<body class="gp-page">
<a class="gp-skip" href="#contenido">Saltar al contenido</a>
${siteHeader()}
<main id="contenido" tabindex="-1">
${guide({stories,first:items.find(item=>item.id===2)})}
</main>${siteFooter(items)}</body></html>`);
}

export async function writeSearchPages(publicDir,items){
  const root=publicDir instanceof URL?fileURLToPath(publicDir):publicDir;
  const target=join(root,page.path.slice(1));
  await mkdir(target,{recursive:true});
  await writeFile(join(target,'index.html'),renderSearchPage(items),'utf8');
  await writeFile(join(target,'pareja.css'),await readFile(new URL('./guia-pareja.css',import.meta.url)));
  await writeFile(join(root,'index.html'),renderCatalogue(),'utf8');
  await mkdir(join(root,'prologos'),{recursive:true});
  await writeFile(join(root,'prologos','index.html'),renderAll(),'utf8');
  const listTarget=join(root,catalogue.path.slice(1));
  await mkdir(listTarget,{recursive:true});
  // Static hosts also forward old shared links, including campaign parameters and fragments.
  await writeFile(join(listTarget,'index.html'),'<!doctype html><html lang="es"><meta charset="utf-8"><title>La Última Pieza</title><link rel="canonical" href="'+origin+'/"><meta name="robots" content="noindex,follow"><script>location.replace("/"+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url=/"></noscript><a href="/">Abrir La Última Pieza</a></html>','utf8');
  return searchPages.map(({path})=>path);
}

