// The historical build remains available for compatibility checks and account records.
// Only this edition and the service pages are served as public HTML.
export const services=new Set(['/aplicacion.html','/ayuda.html','/aviso-legal.html','/condiciones.html','/desistimiento.html','/privacidad.html']);
export const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://www.laultimapieza.es/</loc></url>\n</urlset>\n';
// The account still reads past purchases, progress and wallet balances. Only
// retire the public game endpoints, including imports and playable seals.
export const retiredApi=path=>/^\/api\/(?:duo|sessions|join|season|active-session|import-local|published-challenges|calendar-challenges|aventuras|valdemar\/(?:cases|explorer|salas|mansion|seals))(?:\/|$)/.test(path);

// Keep shared account and editorial dependencies (including the workshop's
// motor-aventuras, controles-prueba and catalogue lookups) outside this list.
const legacyPlayers=/^\/(?:(?:ada|mansion|dos|cinta87|vallejo|cartas|banquete|fotoclub|herencias|jardin|hotel|oficina|tercer-jugador|tren-radio)-[\w-]+|valdemar-(?:player|teaser|mesa|hour|taller(?:-\d+)?|rifa|investigaciones|evidencias|pruebas-arte)|aventura-(?:escena|publicada)|series-jugador|mundos-jugador|sala-(?:cooperativa|temporada)|consejo-isla|club-sala|clinica-documento|ra-excavaciones|explorador-lup|preview-investigation|modalidad-juego|escena-clasica|mesa-de-juego|cartelera|entrada)\.(?:js|css)[. ]*$/i;
export const retiredLink=path=>legacyPlayers.test(path)||/^\/(?:pareja|prologos|juegos-de-misterio|escape-room-online-en-pareja|valdemar|caso|suscripcion|bellamar|evidence|season|cinema-cartas|cinta-87|vallejo)(?:\/|$)/i.test(path)||/^\/media\/(?:acuerdo-309|final-[\w-]+)\.pdf[. ]*$/i.test(path)||/\.html?[. ]*\/?$/i.test(path);

export function cover(html){
  return html.replace(/<\/head>/i,'<script src="/enlaces-miramar.js"></script></head>');
}
export function servicePage(path,source){
  // Keep the account, privacy and owner controls used by site-frame.js and app.js.
  let html=source
    .replace(/<section aria-labelledby="site-faq-title"[\s\S]*?(?=<div class="site-legal">)/g,'')
    .replace(/<a\b[^>]*data-nav="(?:casos|tableros|desafios|planes|archivo|como-se-juega)"[^>]*>[\s\S]*?<\/a>/g,'')
    .replace(/<a class="site-trial"[^>]*>[\s\S]*?<\/a>/g,path==='/aplicacion.html'?'<a class="site-trial" href="/">Volver a la portada</a>':'<a class="site-trial" href="/como-se-juega">Jugar</a>')
    .replace(/<nav class="mobile-nav"[^>]*>/,'$&<a href="/">Inicio</a><a href="/ayuda.html">Ayuda</a>');
  if(path==='/aplicacion.html'){
    html=html.replace(/<script src="\/entrada\.js[^"]*" data-aplicacion><\/script>/,'<script src="/enlaces-miramar.js" data-aplicacion></script>')
      // app.js still calls this cleanup hook at startup and sign-out. It used
      // to be installed by series-jugador, which no longer runs on the site.
      .replace(/<script src="\/series-jugador\.js[^"]*"><\/script>/,'<script>if(window.Mundos)window.Mundos.clear??=()=>{};</script>')
      .replace('<body class="','<body class="cuaderno-miramar ')
      .replaceAll('href="/#perfil"', 'href="#perfil"')
      .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="Accede a tu cuenta y gestiona tus preferencias en La Última Pieza.">');
  }
  else {
    // Conservar los controles de sesión y gestión que utiliza site-frame.js.
    html=html.replace(/<div class="public-account-actions">[\s\S]*?<\/div>/,
      '<div class="public-account-actions"><a href="/aplicacion.html#perfil">Mi cuenta</a></div>')
      .replaceAll('href="/#perfil','href="/aplicacion.html#perfil')
      .replaceAll('href="/#accesibilidad','href="/aplicacion.html#accesibilidad')
      .replaceAll('href="/#gestion','href="/aplicacion.html#gestion')
      .replace('<nav aria-label="Ayuda e información legal">','<nav aria-label="Ayuda e información legal"><a href="/aplicacion.html#perfil">Mi cuenta</a>')
      .replace('<a href="'+path+'">','<a aria-current="page" href="'+path+'">');
  }
  // Strip stale tags before the browser can request the retired files.
  return html.replace(/<script\b[^>]*\bsrc="([^"?]+)[^"]*"[^>]*>\s*<\/script>|<link\b[^>]*\bhref="([^"?]+)[^"]*"[^>]*>/gi,
    (tag,src,href)=>legacyPlayers.test(src||href)?'':tag);
}
