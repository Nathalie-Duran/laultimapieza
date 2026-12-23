import {readFileSync} from 'node:fs';

const shell=readFileSync(new URL('./web/index.html',import.meta.url),'utf8');
const sidebar=shell.match(/<aside class="sidebar">[\s\S]*?<\/aside>/)[0];
const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export function siteHeader(app=false){
  let html=sidebar.replace('<aside class="sidebar">','<header id="site-menu" class="'+(app?'sidebar':'standalone-menu')+'">')
    .replace('</aside>','</header>').replace('<nav aria-label="Principal">','<button type="button" class="site-menu-toggle" hidden aria-controls="site-menu-links" aria-expanded="false">Menú</button><div id="site-menu-links"><nav aria-label="Principal">')
    .replace('<div class="sidebar-bottom">','</div><div class="sidebar-bottom">');
  html=html.replace('<div class="public-account-actions">','<a class="site-trial" href="/prologos/">Jugar gratis</a><div class="public-account-actions">');
  if(!app)html=html.replace(/<div class="sidebar-bottom">.*?<\/div><\/div>/,'')
    .replace('href="#gestion"','href="/#gestion"')
    .replace(/<button class="([^"]*)" data-action="auth-(login|register)">([^<]+)<\/button>/g,
      '<a class="$1" href="/#perfil?acceso=$2">$3</a>');
  return html.replace('<button type="button" class="site-menu-toggle"','<a class="companion-alert" href="/#perfil?seccion=pareja" aria-live="polite" hidden></a><button type="button" class="site-menu-toggle"');
}

export function caseGroup(items,month,home=false){
  const label=['Primer mes','Segundo mes','Tercer mes'][month-1];
  return '<section class="coleccion" aria-label="'+label+'"><div class="rejilla">'+items.filter(item=>item.month===month).map(item=>
    '<article class="caso"><a class="cartel" href="/valdemar/'+String(item.id).padStart(2,'0')+'/" aria-labelledby="caso-'+item.id+'">'+
    '<img src="'+esc(item.image)+'" width="764" height="508" alt="'+esc(item.coverAlt)+'" loading="'+(month===1?'eager':'lazy')+'" decoding="async">'+
     (home?'<span class="numero">Caso '+String(item.id).padStart(2,'0')+'</span>':'')+
    '<div class="cartel-info"><h3 id="caso-'+item.id+'">'+esc(item.title)+'</h3><span class="duracion">'+esc(item.duration)+'</span></div></a>'+(home?'<p>'+esc(item.question)+'</p><a class="abre-prologo" href="/pareja/?caso='+item.id+'" aria-label="Jugar el prólogo de '+esc(item.title)+'">Jugar el prólogo gratis</a>':'')+'</article>').join('')+'</div></section>';
}

export function siteFooter(items,home=false){
  const months=home?'<a href="#juegos-incluidos">Ver los 12 casos</a>':[2,3].map(month=>'<details class="mes"><summary>'+(month===2?'Segundo mes':'Tercer mes')+'</summary>'+caseGroup(items,month)+'</details>').join('');
  return '<footer id="site-footer"><section aria-labelledby="site-faq-title" class="site-faq"><div class="site-faq-copy"><h2 id="site-faq-title">Sobre la suscripción</h2><p>Probad las dos primeras escenas de cualquier caso en pareja. Solo necesitáis dos pantallas y una forma de hablar.</p><div class="site-faq-links"><a href="/prologos/">Elegir un prólogo gratis</a><a href="/suscripcion/">Ver la suscripción</a></div><a href="/condiciones.html">Ver todas las condiciones</a></div>'+
    '<div class="site-answers"><details><summary>¿Qué incluye cada mes?</summary><p>Cada cuota abre cuatro juegos más. La primera temporada reúne un caso independiente y los once capítulos de «El club de las coartadas».</p>'+months+'</details>'+
    '<details><summary>¿Podemos jugar en pareja?</summary><p>Para probar un prólogo, una persona crea la sala y la otra se une con el código. Cada pantalla guarda pistas que la otra persona necesita. Para jugar a la historia completa en pareja, cada persona necesita su propia cuenta y una suscripción con acceso al mismo juego.</p><a href="/escape-room-online-en-pareja/">Cómo jugar en pareja</a></details>'+
    '<details><summary>¿Cómo se renueva la suscripción?</summary><p>La cuota es mensual. Puedes cancelar antes del siguiente cobro. Si completas las doce cuotas de las cuatro temporadas, la suscripción termina automáticamente.</p></details></div></section>'+
    '<div class="site-legal"><a href="/" aria-label="La Última Pieza, inicio"><img src="/marca-lup.svg?v=oro-2" alt="La Última Pieza" width="72" height="81" loading="lazy"></a><nav aria-label="Ayuda e información legal"><a href="/ayuda.html">Ayuda y contacto</a><a href="/aviso-legal.html">Aviso legal</a><a href="/condiciones.html">Condiciones</a><a href="/desistimiento.html">Desistir del contrato aquí</a><a href="/privacidad.html">Privacidad y datos</a><a href="/#accesibilidad">Accesibilidad</a><a href="https://www.instagram.com/ultimapiez/" rel="me">Instagram</a></nav></div></footer>';
}

export function frameAssets(html,standalone=true){
  let assets='<link rel="stylesheet" href="/site-frame.css"><script defer src="/site-frame.js"></script>';
  if(!html.includes('rel="icon"'))assets+='<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-pieza.svg?v=negro-3">';
  if(standalone&&!html.includes('src="/auth-client.js'))assets='<script defer src="/auth-client.js"></script>'+assets;
  if(!html.includes('src="/marketing-medicion.js'))assets+='<script defer src="/marketing-medicion.js"></script>';
  assets+='<link rel="stylesheet" href="/interiores.css">';
  if(!standalone||html.includes('cinta87-standalone-host'))assets+='<link rel="stylesheet" href="/arte-mundos.css"><link rel="stylesheet" href="/efectos-mundos.css"><script defer src="/efectos-mundos.js"></script>';
  return html.replace('</head>',()=>assets+'</head>');
}

export function frameStandalone(html,items){
  const mast=/<header class="mast">[\s\S]*?<\/header>/;
  const header=siteHeader(), footer=siteFooter(items);
  html=mast.test(html)?html.replace(mast,()=>header):html.replace(/<main\b/,()=>header+'<main');
  html=/<footer class="end">/.test(html)?html.replace(/<footer class="end">[\s\S]*?<\/footer>/,()=>footer):html.replace('</body>',()=>footer+'</body>');
  return frameAssets(html);
}

