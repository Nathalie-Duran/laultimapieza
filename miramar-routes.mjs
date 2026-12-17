// The historical build remains available for compatibility checks and account records.
// Only this edition and the service pages are served as public HTML.
export const services=new Set(['/aplicacion.html','/ayuda.html','/aviso-legal.html','/condiciones.html','/desistimiento.html','/privacidad.html']);
export const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://www.laultimapieza.es/</loc></url>\n</urlset>\n';
export const retiredApi=path=>/^\/api\/(?:duo|sessions|join|season|active-session|published-challenges|calendar-challenges|aventuras|valdemar\/(?:cases|explorer|salas|mansion))(?:\/|$)/.test(path);
export const retiredLink=path=>/^\/(?:pareja|prologos|juegos-de-misterio|escape-room-online-en-pareja|valdemar|caso|suscripcion|bellamar|evidence|season|cinta-87|vallejo)(?:\/|$)/i.test(path)||/\.html?\/?$/i.test(path);

export function cover(html){
  return html.replace(/<\/head>/i,'<script src="/enlaces-miramar.js"></script></head>');
}
export function servicePage(path,source){
  // Keep the account, privacy and owner controls used by site-frame.js and app.js.
  let html=source
    .replace(/<section aria-labelledby="site-faq-title"[\s\S]*?(?=<div class="site-legal">)/g,'')
    .replace(/<a\b[^>]*data-nav="(?:casos|tableros|desafios|planes|archivo|como-se-juega)"[^>]*>[\s\S]*?<\/a>/g,'')
    .replace(/<a class="site-trial"[^>]*>[\s\S]*?<\/a>/g,'<a class="site-trial" href="/">Jugar</a>')
    .replace(/<nav class="mobile-nav"[^>]*>/,'$&<a href="/">Inicio</a><a href="/ayuda.html">Ayuda</a>')
    .replace(/<a class="action" href="\/cinta-87\.html">[^<]*<\/a>/g,'')
    .replace('<a href="/cinta-87.html">La cinta 87</a>','La cinta 87');
  if(path==='/aplicacion.html'){
    html=html.replace(/<script src="\/entrada\.js[^"]*" data-aplicacion><\/script>/,'<script src="/enlaces-miramar.js" data-aplicacion></script>')
      .replace('</head>','<link rel="stylesheet" href="/miramar/cuaderno.css"><script src="/miramar/cuaderno.js"></script></head>')
      .replace('<body class="','<body class="cuaderno-miramar ')
      .replaceAll('href="/#perfil"', 'href="#perfil"')
      .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="Accede a tu cuenta y gestiona tus preferencias en La Última Pieza.">')
      .replace(/<script\b[^>]*src="\/cinta87-(?:demo|entry)\.js[^"]*"[^>]*><\/script>/g,'');
  }
  if(path==='/condiciones.html'){
    html=html.replace('<h1>Condiciones de contratación</h1>',
      '<h1>Condiciones de contratación</h1><p><strong>La otra hija</strong> · La primera prueba es gratuita. La venta de pases para la nueva historia aún no está abierta.</p><h2>Condiciones del catálogo anterior</h2>');
  }
  if(path==='/ayuda.html'){
    html=html.replace(/<section class="help-start"[\s\S]*?<\/section>/,
      '<section class="help-start"><h2>Ayuda con la historia</h2><p>Si necesitas ayuda, indica qué pantalla estás viendo y qué intentabas hacer. No incluyas códigos de acceso.</p><div class="help-shortcuts"><a href="/">Volver a la historia</a></div></section>')
      .replace(/<li><a href="\/(?:#archivo|#perfil\?seccion=pareja|cinta-87\.html|#planes\?seccion=preguntas)">.*?<\/li>/g,'');
  }
  return html;
}
