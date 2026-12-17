(() => {
  'use strict';

  const number = n => String(n).padStart(2,'0');
  const items = [
  {
    "id": 1,
    "title": "Mi más sentido pésame",
    "place": "Mi más sentido pésame",
    "question": "Cada 14 de octubre, Inés recibe una postal por su propia muerte. Este año viene firmada por su hijo. Inés nunca ha tenido hijos.",
    "open": "14 de octubre de 2026. A Inés Vidal le gustaría ver el mar desde el hotel San Telmo. De momento ve un candado. El balneario cierra el viernes y la aseguradora la ha citado aquí para saldar una cuenta de 1996. Desde el archivo del puerto podéis ayudarla a entrar.",
    "month": 1,
    "image": "/valdemar-art-01.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Mi más sentido pésame · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 2,
    "title": "Servicio de cunas",
    "place": "Servicio de cunas",
    "question": "En el San Telmo se facturaron doce camas infantiles. La camarera que hizo las habitaciones jura que solo tuvo que cambiar una sábana.",
    "open": "En el mostrador del balneario os esperan tres llaves, un timbre y los retratos de doce supuestos huérfanos. La aseguradora pagó su estancia en 1996. Tere, la camarera de aquel turno, os pide que comprobéis algo antes de llamarla ladrona.",
    "month": 1,
    "image": "/valdemar-art-02.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Servicio de cunas · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 3,
    "title": "Papá hasta la próxima parada",
    "place": "Papá hasta la próxima parada",
    "question": "El hombre al que Joel llamaba papá se bajó del tren sin despedirse. Atada al asiento dejó una maleta casi tan grande como el niño.",
    "open": "Joel reconoce la ventanilla del expreso de las salinas en una foto del hotel. En la mesa del vagón hay una carta. En el archivo tenéis el equipaje que nadie reclamó al llegar a destino.",
    "month": 1,
    "image": "/valdemar-art-03.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Papá hasta la próxima parada · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 4,
    "title": "Un minuto de pena",
    "place": "Un minuto de pena",
    "question": "El domingo que el pueblo entero lloró en la radio, alguien cobró por cada sollozo. Queda un micrófono abierto entre dos anuncios.",
    "open": "La hemeroteca conserva la lista de donantes de una maratón benéfica de 1996. La grabación del hotel lleva un aviso a lápiz. «Escuchar con la luz del estudio apagada». Averiguad qué compró el dinero de los oyentes.",
    "month": 1,
    "image": "/valdemar-art-04.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Un minuto de pena · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 5,
    "title": "El barco de los domingos",
    "place": "El barco de los domingos",
    "question": "Cada domingo un ferry llevaba a doce niños de excursión. La única vez que la capitana se negó a salir, los padres recibieron las fotos de la travesía igualmente.",
    "open": "En la terraza del hotel cuelga una foto de la excursión del Hogar de Sal. La capitana os envía el diario de aquel domingo, 13 de octubre de 1996. Si se demuestra que salió con el puerto cerrado, perderá el homenaje que el pueblo le ha organizado mañana.",
    "month": 2,
    "image": "/valdemar-art-05.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "El barco de los domingos · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 6,
    "title": "Una fortuna en el dobladillo",
    "place": "Una fortuna en el dobladillo",
    "question": "La puja del reloj de oro se ha quedado en veinte euros. Por el botón de plástico de al lado ofrecen ocho mil. Quedan dos minutos para que caiga el martillo.",
    "open": "Venden el contenido del San Telmo. Inés quiere seguir el rastro de una caja de hierro que cayó al mar en 1996. El reloj que su dueño se quitó para rescatarla acaba de salir a subasta. Un comprador telefónico está haciendo algo muy raro.",
    "month": 2,
    "image": "/valdemar-subasta-lotes.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Una fortuna en el dobladillo · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 7,
    "title": "Aguanta la respiración",
    "place": "Aguanta la respiración",
    "question": "En las fotos de un rescate hay dos personas en el agua. La que parece estar ahogándose es la que lleva la cámara.",
    "open": "En el laboratorio del hotel os espera un rollo submarino de 1996. En el puerto conservan la carcasa de la cámara. Joel quiere saber por qué su madre, Adela, le dejó estas imágenes en lugar de una explicación.",
    "month": 2,
    "image": "/valdemar-art-07.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Aguanta la respiración · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 8,
    "title": "Las señoras de las camelias",
    "place": "Las señoras de las camelias",
    "question": "Sesenta mujeres pagaron religiosamente por una flor blanca que nunca se llevaron a casa. La última acaba de pedir que le devuelvan el jardín.",
    "open": "En el invernadero del San Telmo alguien ha dejado una camelia blanca sobre un banco. En el puerto guardan una libreta de pagos con sesenta firmas. Adela, la antigua tesorera del Hogar de Sal, ha prometido dar la cara cuando sepáis a quién corresponde esa flor.",
    "month": 2,
    "image": "/valdemar-jardin-camelia.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Las señoras de las camelias · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 9,
    "title": "Se alquilan once centímetros",
    "place": "Se alquilan once centímetros",
    "question": "El hotel lleva treinta años cobrando alquiler por el espacio que hay entre dos paredes. El último recibo incluye desayuno.",
    "open": "Jueves 15 de octubre. Las trabajadoras del San Telmo reunieron sus ahorros para comprar el hotel. Su título de participación se guardó en una sala de masajes que ya no existe. En el puerto queda el proyecto de reforma. En el dormitorio, un jarrón que nadie consigue mover.",
    "month": 3,
    "image": "/valdemar-art-09.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Se alquilan once centímetros · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 10,
    "title": "El cubierto de la novia",
    "place": "El cubierto de la novia",
    "question": "En la boda más cara del pueblo hubo dos mujeres con el mismo vestido. Una salió casada. La otra salió con el derecho a cobrar la mitad del hotel.",
    "open": "La foto de un banquete de 1996 preside el comedor del San Telmo. Esa noche alguien cambió a la beneficiaria de la futura venta del edificio. Tere sirvió el café y recuerda haberse cruzado dos veces con la novia en la misma escalera.",
    "month": 3,
    "image": "/valdemar-art-10.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "El cubierto de la novia · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 11,
    "title": "Jaque por correo",
    "place": "Jaque por correo",
    "question": "Una partida de ajedrez ha durado treinta años. Ayer, por primera vez, los dos contrincantes movieron las blancas.",
    "open": "Eusebio conserva las copias de las postales que recibe Inés cada aniversario de su falsa muerte. En la sala de juegos hay dos caballos oscuros y ningún rey. La asociación de ajedrez del puerto todavía guarda el tablero de los torneos por correspondencia.",
    "month": 3,
    "image": "/valdemar-art-11.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Jaque por correo · Los que cobraron mi muerte",
    "duration": "8 escenas"
  },
  {
    "id": 12,
    "title": "Firmen los difuntos",
    "place": "Firmen los difuntos",
    "question": "Hay doce cheques sobre la mesa. Podéis salir con el dinero en diez minutos. Basta con certificar que una mujer de la limpieza jamás quiso ser dueña de un hotel.",
    "open": "Viernes 16 de octubre de 2026. El San Telmo se vende a mediodía. Teresa Oria quiere doce firmas antes de que entre el comprador. En la calle esperan sesenta trabajadoras y sus familias. Dentro, Inés acaba de descubrir cuánto vale su muerte.",
    "month": 3,
    "image": "/valdemar-art-12.webp",
    "roleA": "Dentro del hotel",
    "roleB": "Archivo del puerto",
    "coverAlt": "Firmen los difuntos · Los que cobraron mi muerte",
    "duration": "8 escenas"
  }
].map(item=>Object.freeze(item));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const get = id => items.find(item=>item.id===Number(id));
  const path = id => '/valdemar/'+number(id)+'/';
  function access(item,opts={}) {
    if(opts.admin===true || opts.role==='admin')return true;
    const available=opts.seasonAccess?.availableCases??opts.availableCases;
    if(Array.isArray(available))return available.includes(item.id);
    const months=opts.openedMonths??0;
    return opts.canPlay===true && (Array.isArray(months) ? months.includes(item.month) : Number(months)>=item.month);
  }
  function playAction(item,finished,games) {
    const href='/#'+(item.id>12?'mundos-jugar':'valdemar-jugar')+'?id='+item.id;
    const saved=games?.find(game=>game.id===item.id);
    // The season seal may have been earned in an earlier edition of case 1.
    if(saved?.edition==='legacy'||(item.id===1&&!saved))return {href,label:'Jugar'};
    if(saved?.finished||(!saved&&finished))return {href,label:'Ver mi desenlace'};
    if(saved?.mode||saved?.current>0)return {href:href+'&retomar=1',label:'Continuar'};
    return {href,label:'Jugar'};
  }
  function playLink(item,finished,games,className) {
    const action=playAction(item,finished,games);
    return `<a class="${className}" href="${esc(action.href)}" aria-label="${esc(action.label+' · '+item.title)}" data-vd-play="${item.id}">${action.label}</a>`;
  }
  // Update the existing links so a progress refresh preserves keyboard focus.
  if(window.customElements&&!window.customElements.get('vd-block-progress')){
    let pending;
    function readProgress(bridge,player) {
      if(pending?.bridge===bridge&&pending.player===player)return pending.request;
      const request=bridge.request('/api/valdemar/partidas').finally(()=>{
        if(pending?.request===request)pending=null;
      });
      pending={bridge,player,request};
      return request;
    }
    window.customElements.define('vd-block-progress',class extends window.HTMLElement {
      async connectedCallback(){
        const bridge=window.GameAccountBridge;
        if(!bridge?.isSignedIn?.() || this.hasAttribute('data-progress-known'))return;
        const player=bridge.playerId?.();
        const links=this.querySelectorAll('[data-vd-play]');
        if(!links.length)return;
        try {
          const report=await readProgress(bridge,player);
          if(!this.isConnected||player!==bridge.playerId?.()||!Array.isArray(report.games))return;
          for(const link of links){
            const id=Number(link.dataset.vdPlay),item=get(id)||window.MundosCatalogo?.find(game=>game.id===id);
            if(!item)continue;
            const action=playAction(item,report.access?.completed?.includes(id),report.games);
            link.textContent=action.label;
            link.setAttribute('href',action.href);
            link.setAttribute('aria-label',action.label+' · '+item.title);
          }
        }catch{ /* The standard game link still opens the player's case. */ }
      }
    });
  }
  function cards(month,listing) {
    const games=listing?.games||items.filter(item=>item.month===month);
    const valdemarShelf=games.length>0&&!games[0].world;
    const contents='<div class="vd-cards">'+games.map((item,index)=>{
      const local=(item.id-1)%12+1;
      const href=item.world?'/#'+item.world+'?lugar='+local+'&amp;seccion=ficha':path(item.id);
      const priority=listing&&index===0?'fetchpriority="high"':'loading="lazy"';
      const photo=`<div class="vd-photo"><img src="${item.image||'/mundo-'+item.id+'.webp'}" alt="${valdemarShelf?esc(item.coverAlt):''}" width="764" height="508" ${priority} decoding="async">${listing?'':'<span class="vd-location">'+esc(item.place)+'</span>'}</div>`;
      const summary=`<h3>${esc(item.title)}</h3><p>${esc(item.question)}</p>`;
      if(!listing)return `<article class="vd-card"><a href="${href}" aria-label="Ver ${esc(item.title)}">${photo}<div class="vd-card-copy">${summary}<div class="vd-card-foot"><span>${item.duration} · A solas o en pareja</span><span class="vd-open" aria-hidden="true">→</span></div></div></a></article>`;
      const available=listing.allowed.has(item.id),recovered=item.id===1
        ?listing.progress?.some(game=>game.id===1&&game.edition!=='legacy'&&game.finished)
        :listing.done.has(item.id);
      const extra=available?`<a class="vd-card-info" href="${href}" aria-label="Ver ficha de ${esc(item.title)}">Ficha</a>`:'';
      const state=recovered?'Pieza recuperada':listing.member&&!available?'Pendiente de desbloqueo':'';
      const mainAction=available?playLink(item,recovered,listing.progress,'vd-card-action'):`<a class="vd-card-action" href="${href}" aria-label="Descubrir el caso · ${esc(item.title)}">Descubrir el caso</a>`;
      const meta=`<small class="catalog-case-meta">Caso ${number(local)} <span>·</span> ${esc(item.duration||'8 escenas')}</small>`;
      return `<article class="vd-card"><div class="vd-card-layout">${photo}<div class="vd-card-copy">${meta}${summary}${state?'<small class="vd-card-state">'+state+'</small>':''}<div class="vd-card-foot">${mainAction}${extra}</div></div></div></article>`;
    }).join('')+'</div>';
    return listing?`<vd-block-progress class="vd-block-shelf"${listing.progress?' data-progress-known':''}>${contents}</vd-block-progress>`:contents;
  }
  function home() {
    return `<section class="vd-section vd-home" aria-labelledby="shelf-title"><header class="vd-head"><div><p class="vd-label">Los que cobraron mi muerte · Primer mes</p><h2 id="shelf-title" tabindex="-1">Cuatro historias para tu próxima noche.</h2></div><nav class="vd-route-links" aria-label="Explorar Los que cobraron mi muerte"><a class="vd-textlink" href="/#casos">Ver los 12 juegos</a><a class="vd-textlink" href="/#mapa">Plano secreto</a></nav></header>${cards(1)}</section>`;
  }
  function list(opts={}) {
    const collections=window.Colecciones;
    const season=collections?.catalogBoard?.()||{name:'Los que cobraron mi muerte',board:'mapa',genre:'Misterio',action:'Desplegar el plano'};
    const world=season.board;
    const month=[1,2,3].includes(Number(opts.month))?Number(opts.month):1;
    const first=(month-1)*4+1;
    const inWorld=world==='mapa'?items:(window.MundosCatalogo||[]).filter(item=>item.world===world);
    const games=inWorld.filter(item=>Math.floor(((item.id-1)%12)/4)+1===month);
    const seasonAccess=opts.seasonAccess||window.ClubAccess?.state?.seasonAccess;
    const allowed=new Set(seasonAccess?.availableCases||[]),done=new Set(seasonAccess?.completed||opts.completed||[]);
    if(opts.admin||window.ClubAccess?.state?.role==='admin')inWorld.forEach(item=>allowed.add(item.id));
    else if(world==='mapa'&&!seasonAccess)items.filter(item=>access(item,opts)).forEach(item=>allowed.add(item.id));
    const map=world==='mapa'?'mapa?mes='+month:world+'?lugar='+first;
    const seasons=collections?.seasons||[season];
    const selectedMonth=(games[0]?.month)||month;
    const picker=seasons.map((entry,index)=>{
      const links=[1,2,3].map(n=>{
        const href=collections?.catalogRoute?.(entry.board,n)||'/#casos?mes='+n;
        const current=entry.board===world&&n===month?' aria-current="page"':'';
        return `<a href="${esc(href)}"${current}>Mes ${index*3+n}</a>`;
      }).join('');
      return `<div class="catalog-season"><div><strong>${esc(entry.name)}</strong><small>${esc(entry.genre)}</small></div><nav aria-label="Meses de ${esc(entry.name)}">${links}</nav></div>`;
    }).join('');
    const guest=!opts.canPlay&&!opts.admin&&!window.ClubAccess?.canPlay&&!seasonAccess?.availableCases?.length&&!allowed.size;
    const offer=window.ClubAccess?.offerAction||{href:'/suscripcion/',label:'Ver la suscripción'};
    const offerHref=offer.label==='Ver la suscripción'?'/suscripcion/':offer.href;
    const price=window.ClubAccess?.price;
    const demo=`<a class="catalog-demo" href="/cinta-87.html"><img src="/cinta87-mesa.webp" alt="" width="1536" height="1024" decoding="async">
      <span class="catalog-demo-copy"><small>Demo gratis · 10–15 min</small><strong>La cinta 87</strong><span>Jugar sin registro <b aria-hidden="true">→</b></span></span></a>`;
    const offerLine=`<div class="catalog-pass"><p class="catalog-offer"><strong>Suscripción mensual</strong><span>4 juegos${price?' · '+esc(price)+' por persona al mes':''}</span></p><a class="catalog-offer-link" href="${esc(offerHref)}">${esc(offer.label)}</a></div>`;
    return `<section class="vd-section vd-list" data-catalog-world="${world}">
      <header class="catalog-intro"><div class="catalog-intro-copy"><h1>Juegos de misterio</h1>
        <p>${guest?'Cread una sala y repartíos las pistas. Los 48 prólogos se juegan gratis en dos pantallas.':'Elige un caso disponible o retoma el que dejaste a medias.'}</p>
        ${guest?offerLine:'<a class="catalog-offer-link" href="/#archivo">Mis partidas</a>'}</div>${guest?demo:''}</header>
      <div class="catalog-selection"><div class="catalog-current"><p>Mes ${selectedMonth} de la suscripción</p>
        <h2 tabindex="-1" id="catalog-season-title">${esc(season.name)}</h2></div>
        <details class="catalog-picker"><summary>Cambiar mes o temporada</summary><div class="catalog-options">${picker}</div></details>
      </div>
      ${collections?.proximoBloque?.(games[0]?.id)||''}${cards(month,{games,done,allowed,progress:opts.games,member:!guest})}
      <nav class="catalog-more" aria-label="Más sobre estos juegos"><a href="/#${map}">Ver el mapa de ${esc(season.name)}</a><a href="/#como-se-juega">Cómo se juega</a></nav></section>`;
  }
  function mansionCover(){
    const game=items[0];
    return '<a class="vd-textlink" href="/valdemar/01/">'+esc(game.title)+' ↗</a>';
  }
  function detail(id,opts={}) {
    const item=get(id);
    if(!item)return '<section class="vd-section"><h1>Historia no encontrada</h1><a class="vd-textlink" href="/#casos">Volver a los juegos</a></section>';
    const unlocked=access(item,opts);
    const finished=(opts.seasonAccess?.completed??opts.completed??[]).includes(item.id);
    const mainAction=unlocked?playLink(item,finished,opts.games,'vd-cta'):`<a class="vd-cta" href="${opts.canPlay?'/#suscripcion':'/suscripcion/'}">${opts.canPlay?'Ver mi suscripción':'Ver la suscripción'}</a>`;
    return `<article class="vd-detail vd-case-file">
      <header class="vd-file-hero">
        <figure class="vd-file-photo"><img src="${item.image}" alt="${esc(item.coverAlt)}" width="764" height="508" fetchpriority="high"></figure>
        <div class="vd-file-intro"><p class="vd-label">Los que cobraron mi muerte · Mes ${item.month} · Caso ${number(item.id)}</p>
          <h1 tabindex="-1">${esc(item.title)}</h1><p class="vd-hook">${esc(item.question)}</p>
          <ul class="vd-file-facts" aria-label="Datos del juego"><li>Prólogo y seis escenas</li><li>En pareja o a solas con el pase</li></ul>
          <a class="abre-prologo" href="/pareja/?caso=${item.id}">Jugar el prólogo gratis</a>
          <vd-block-progress${opts.games?' data-progress-known':''}><div class="vd-actions">${mainAction}</div></vd-block-progress>
          ${window.Colecciones?.proximoBloque?.(item.id)||''}
          ${unlocked?'':'<p class="vd-availability">Caso completo incluido en el mes '+item.month+'. Probad el inicio sin cuenta en dos dispositivos.</p>'}
        </div></header>
      <section class="vd-brief vd-file-roles" aria-labelledby="vd-file-roles-title">
      <div><h2 id="vd-file-roles-title">Dos versiones de la misma noche</h2><p>${esc(item.open)}</p>
      <a class="vd-textlink" href="/#como-se-juega">Cómo se juega</a>
      <details class="vd-modes-help"><summary>Preparar la partida en pareja</summary><p>Para el prólogo, una persona crea la sala y comparte el enlace. Para la historia completa, cada persona necesita su pase. Elegíos en vuestros perfiles y seleccionad «En pareja» al entrar.</p><a href="/#perfil">Ver mi compañero de juego</a></details></div>
      <ol><li><strong>A · ${esc(item.roleA)}</strong>Examina las huellas en el balneario. Lo que encuentres ayuda a interpretar los documentos del puerto.</li><li><strong>B · ${esc(item.roleB)}</strong>Busca el registro que corresponde a la pista del hotel. Describe sus detalles sin enseñar tu pantalla.</li></ol></section>
      <nav class="vd-actions" aria-label="Otros casos">${item.id>1?`<a class="vd-textlink" href="${path(item.id-1)}">← ${esc(get(item.id-1).title)}</a>`:''}<a class="vd-textlink" href="/#casos?mes=${item.month}">Todos los casos</a>${item.id<12?`<a class="vd-textlink" href="${path(item.id+1)}">${esc(get(item.id+1).title)} →</a>`:''}</nav>
      ${window.RetosTemporada?.acceso?.(item.id,unlocked)||''}${window.Colecciones?.reliquiaDeJuego?.(item.id,opts.seasonAccess)||''}
    </article>`;
  }
  window.ValdemarCatalog=Object.freeze({items:Object.freeze(items),get,path,access,playAction,home,list,detail,mansionCover});
})();
