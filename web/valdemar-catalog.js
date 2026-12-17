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
    "title": "La cena de mañana",
    "place": "La cena de mañana",
    "question": "Os pagan por posar con once desconocidos. La cámara que os fotografía es la de Mara. Mara está sentada a la mesa.",
    "open": "Barcelona, 23 de junio de 1994, 21.00. Faltan veinticinco horas para el número estrella de la gala del Orfeo. Lleváis tres meses sin cobrar y una semana en la calle. Una agencia ofrece diez mil pesetas por posar de comensales. La dirección del encargo os lleva de vuelta al teatro. «Si nos reconoce el jefe, le pedimos lo que nos debe».",
    "month": 1,
    "image": "/escena-2.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "La cena de mañana · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 3,
    "title": "Se ruega perder en silencio",
    "place": "Se ruega perder en silencio",
    "question": "Un hombre de esmoquin acaba de pagar veinte mil pesetas para que mañana su mujer lo vea comiendo sopa.",
    "open": "23 de junio, 21.20. La escalera de los claveles conduce a una timba privada bajo el Orfeo. Tenéis fotos de mañana en los bolsillos y una invitación de Iris para descubrir a quiénes les acabáis de hacer un favor.",
    "month": 1,
    "image": "/escena-3.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "Se ruega perder en silencio · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 4,
    "title": "Lo ha dicho la muñeca",
    "place": "Lo ha dicho la muñeca",
    "question": "La orden que acaba de dar Iris por los auriculares incluye un hipo que le quitasteis hace dos años con un susto.",
    "open": "23 de junio, 22.00. La caja ha recibido por interfono una orden para mañana en la voz de Iris, la antigua ventrílocua. Si el dinero de la compañía deja la caja, su voz será la última en haberlo pedido.",
    "month": 1,
    "image": "/escena-4.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "Lo ha dicho la muñeca · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 5,
    "title": "El peso del aplauso",
    "place": "El peso del aplauso",
    "question": "La taquillera jura que el dinero nunca sale de su vista. El pianista jura que puede hacer desaparecer un elefante bajo sus narices. Solo uno de ellos va a cobrar.",
    "open": "23 de junio, 23.00. La gala del Orfeo hará una exhibición de lo recaudado antes del último número. Hay dos pases para un único carro, una voz falsificada y un ensayo general en marcha. Toña os deja hacer una prueba con sobres de periódico.",
    "month": 2,
    "image": "/escena-5.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "El peso del aplauso · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 6,
    "title": "Fuera de servicio",
    "place": "Fuera de servicio",
    "question": "Un autobús con las ventanillas pintadas espera a una pasajera que pesa exactamente lo mismo que la caja del teatro.",
    "open": "23 de junio, 23.45. El carro del Orfeo acaba de soltar un cesto de manteles en el muelle de carga. Habéis dejado una marca de papel dentro. En la calle hay tres autobuses alquilados para la verbena.",
    "month": 2,
    "image": "/escena-6.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "Fuera de servicio · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 7,
    "title": "Fiado hasta el viernes",
    "place": "Fiado hasta el viernes",
    "question": "La mayor deuda del club está firmada con la huella de un dedo que su dueño no tiene.",
    "open": "Viernes 24, 01.35. En el bar vacío del Orfeo tenéis un cuaderno de Pina, once bolsillos con las iniciales de los jugadores y un par de guantes de mago. El periódico del día llega antes que el desayuno.",
    "month": 2,
    "image": "/escena-7.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "Fiado hasta el viernes · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 8,
    "title": "Un atraco de bolsillo",
    "place": "Un atraco de bolsillo",
    "question": "Iris ha prometido atracar el Orfeo. Para practicar el golpe se compra un bolso de señora de veintiséis centímetros.",
    "open": "Viernes 24, 17.45. El taller Baena Hermanos abre para entregar los premios de la gala. Un inspector ha recogido vuestras pruebas y os pide que nadie toque los sobres de caja. Iris solo quiere un objeto que le pertenece.",
    "month": 2,
    "image": "/escena-8.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "Un atraco de bolsillo · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 9,
    "title": "La mujer del esmoquin",
    "place": "La mujer del esmoquin",
    "question": "Matilde guarda todos los recibos de su marido. Uno lleva el sello de una tintorería que cerró hace seis años.",
    "open": "Viernes 24, 18.30. Matilde deja las llaves de los dos palcos en la mesa del Orfeo. Lleva la caja de la cooperativa que ha comprado las entradas de la gala. Su marido cree que trabaja en casa los viernes.",
    "month": 3,
    "image": "/escena-9.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "La mujer del esmoquin · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 10,
    "title": "La prueba de imprenta",
    "place": "La prueba de imprenta",
    "question": "La foto es de ayer y el periódico es de mañana. Hay algo en el centro de la mesa que puede demostrarlo.",
    "open": "Viernes 24, 20.40. La periodista trae al quiosco la ampliación y una diapositiva. En veinte minutos abren las puertas del Orfeo. En ochenta, Bruno espera tener una coartada en letra impresa y dos culpables a su medida.",
    "month": 3,
    "image": "/escena-10.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "La prueba de imprenta · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 11,
    "title": "A petición del público",
    "place": "A petición del público",
    "question": "La taquillera se ha quedado muda. Hay alguien al otro lado de la pared repitiendo hasta su tos.",
    "open": "Viernes 24, 21.55. Las pesetas están en la caja fuerte. El carro lleva once sobres de prueba vigilados por un inspector. Una mano de nácar asoma junto al piano. Iris la reconoce desde su silla.",
    "month": 3,
    "image": "/escena-11.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "A petición del público · El club de las coartadas",
    "duration": "8 escenas"
  },
  {
    "id": 12,
    "title": "Once testigos de buena fe",
    "place": "Once testigos de buena fe",
    "question": "Once personas juran haber visto a Mara y a Teo llevarse el dinero. A la hora del robo ninguna de ellas estaba en la sala.",
    "open": "Viernes 24, 22.35. En la cochera, los jugadores rompen el papel de sus sobres. El dinero que esperaban tiene dibujado un tranvía. El del esmoquin le enseña a Matilde su firma en un billete. «He firmado un recibo, te lo juro».",
    "month": 3,
    "image": "/escena-12.jpg",
    "roleA": "Mara · Fotógrafa de sala",
    "roleB": "Teo · Regidor de escena",
    "coverAlt": "Once testigos de buena fe · El club de las coartadas",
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
      const photo=`<div class="vd-photo"><img src="${item.image||'/escena-'+item.id+'.jpg'}" alt="${valdemarShelf?esc(item.coverAlt):''}" width="764" height="508" ${priority} decoding="async">${listing?'':'<span class="vd-location">'+esc(item.place)+'</span>'}</div>`;
      const summary=`<h3>${esc(item.title)}</h3><p>${esc(item.question)}</p>`;
      if(!listing)return `<article class="vd-card"><a href="${href}" aria-label="Ver ${esc(item.title)}">${photo}<div class="vd-card-copy">${summary}<div class="vd-card-foot"><span>${item.duration} · A solas o en pareja</span><span class="vd-open" aria-hidden="true">→</span></div></div></a></article>`;
      const available=listing.allowed.has(item.id),recovered=item.id===1
        ?listing.progress?.some(game=>game.id===1&&game.edition!=='legacy'&&game.finished)
        :listing.done.has(item.id);
      const extra=`<a class="${available?'vd-card-info':'vd-card-brief'}" href="${href}" aria-label="Ver ficha de ${esc(item.title)}">Ver ficha</a>`;
      const state=recovered?'Pieza recuperada':listing.member&&!available?'Prólogo disponible':'';
      const mainAction=available?playLink(item,recovered,listing.progress,'vd-card-action'):`<a class="vd-card-action" href="/pareja/?caso=${item.id}" aria-label="Probar gratis · ${esc(item.title)}">Probar gratis</a>`;
      const meta=`<small class="catalog-case-meta">Caso ${number(local)} <span>·</span> ${esc(item.duration||'8 escenas')}</small>`;
      return `<article class="vd-card"><div class="vd-card-layout">${photo}<div class="vd-card-copy">${meta}${summary}${state?'<small class="vd-card-state">'+state+'</small>':''}<div class="vd-card-foot">${mainAction}${extra}</div></div></div></article>`;
    }).join('')+'</div>';
    return listing?`<vd-block-progress class="vd-block-shelf"${listing.progress?' data-progress-known':''}>${contents}</vd-block-progress>`:contents;
  }
  function home() {
    return `<section class="vd-section vd-home" aria-labelledby="shelf-title"><header class="vd-head"><div><p class="vd-label">Misterios para dos · Primer mes</p><h2 id="shelf-title" tabindex="-1">Cuatro historias para tu próxima noche.</h2></div><nav class="vd-route-links" aria-label="Explorar Los que cobraron mi muerte"><a class="vd-textlink" href="/#casos">Ver los 12 juegos</a><a class="vd-textlink" href="/#mapa">Plano secreto</a></nav></header>${cards(1)}</section>`;
  }
  function list(opts={}) {
    const collections=window.Colecciones;
    const season=collections?.catalogBoard?.()||{name:'El club de las coartadas',board:'mapa',genre:'Misterio',action:'Desplegar el plano'};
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
        <p>${guest?'Los 48 prólogos se juegan gratis en dos pantallas. Elegid uno, compartid el enlace y contad en voz alta lo que veis.':'Elige un caso disponible o retoma el que dejaste a medias.'}</p>
        ${guest?offerLine:'<a class="catalog-offer-link" href="/#archivo">Mis partidas</a>'}</div>${guest?demo:''}</header>
      <div class="catalog-selection"><div class="catalog-current"><p>${esc(season.genre)} · Mes ${selectedMonth} de la suscripción</p>
        <h2 tabindex="-1" id="catalog-season-title">${esc(season.name)}</h2></div>
        <details class="catalog-picker"><summary>Cambiar mes o temporada</summary><div class="catalog-options">${picker}</div></details>
      </div>
      ${world==='mapa'&&month===1?'<p class="vd-first-note">El primer caso se juega por separado. La investigación de Mara y Teo empieza en el segundo.</p>':''}${collections?.proximoBloque?.(games[0]?.id)||''}${cards(month,{games,done,allowed,progress:opts.games,member:!guest})}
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
    const sample=`<a class="abre-prologo" href="/pareja/?caso=${item.id}">Jugar el prólogo gratis</a>`;
    const mainAction=unlocked?playLink(item,finished,opts.games,'vd-cta'):`<a class="vd-cta" href="${opts.canPlay?'/#suscripcion':'/suscripcion/'}">${opts.canPlay?'Ver mi suscripción':'Ver la suscripción'}</a>`;
    return `<article class="vd-detail vd-case-file">
      <header class="vd-file-hero">
        <figure class="vd-file-photo"><img src="${item.image}" alt="${esc(item.coverAlt)}" width="764" height="508" fetchpriority="high"></figure>
        <div class="vd-file-intro"><p class="vd-label">${item.id===1?'Los que cobraron mi muerte':'El club de las coartadas'} · Mes ${item.month} · Caso ${number(item.id)}</p>
          <h1 tabindex="-1">${esc(item.title)}</h1><p class="vd-hook">${esc(item.question)}</p>
          <ul class="vd-file-facts" aria-label="Datos del juego"><li>Prólogo y seis escenas</li><li>En pareja o a solas con el pase</li></ul>
          <div class="vd-choice" data-unlocked="${unlocked}">
            ${unlocked?'':sample}<vd-block-progress${opts.games?' data-progress-known':''}><div class="vd-actions">${mainAction}</div></vd-block-progress>${unlocked?sample:''}
          </div>
          ${window.Colecciones?.proximoBloque?.(item.id)||''}
          ${unlocked?'':'<p class="vd-availability">Caso completo incluido en el mes '+item.month+'. Dos escenas gratis, sin cuenta. Necesitáis dos dispositivos.</p>'}
        </div></header>
      <section class="vd-brief vd-file-roles" aria-labelledby="vd-file-roles-title">
      <div><h2 id="vd-file-roles-title">Dos versiones de la misma noche</h2><p>${esc(item.open)}</p>
      <a class="vd-textlink" href="/#como-se-juega">Cómo se juega</a>
      <details class="vd-modes-help"><summary>Preparar la partida en pareja</summary><p>Para el prólogo, una persona crea la sala y comparte el enlace. Para la historia completa, cada persona necesita su pase. Vinculad vuestros perfiles y seleccionad «En pareja» al entrar.</p><a href="/#perfil">Ver mi compañero de juego</a></details></div>
      <ol><li><strong>A · ${esc(item.roleA)}</strong>${item.id===1?'Examina las huellas en el balneario. Lo que encuentres ayuda a interpretar los documentos del puerto.':'Inspecciona la sala y los negativos. Explica a Teo qué detalles de la función aparecen donde menos lo esperabas.'}</li><li><strong>B · ${esc(item.roleB)}</strong>${item.id===1?'Busca el registro que corresponde a la pista del hotel. Describe sus detalles sin enseñar tu pantalla.':'Reconstruye los movimientos entre bastidores. Solo tú puedes contarle a Mara qué pasaba fuera del encuadre.'}</li></ol></section>
      <nav class="vd-actions" aria-label="Otros casos">${item.id>1?`<a class="vd-textlink" href="${path(item.id-1)}">← ${esc(get(item.id-1).title)}</a>`:''}<a class="vd-textlink" href="/#casos?mes=${item.month}">Todos los casos</a>${item.id<12?`<a class="vd-textlink" href="${path(item.id+1)}">${esc(get(item.id+1).title)} →</a>`:''}</nav>
      ${window.RetosTemporada?.acceso?.(item.id,unlocked)||''}${window.Colecciones?.reliquiaDeJuego?.(item.id,opts.seasonAccess)||''}
    </article>`;
  }
  window.ValdemarCatalog=Object.freeze({items:Object.freeze(items),get,path,access,playAction,home,list,detail,mansionCover});
})();
