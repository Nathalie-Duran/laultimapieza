(() => {
  'use strict';

  const cases = [
    ['El secreto de los dos mundos', 'La mansión de Valdemar', 'Ada os envía una fotografía de vuestra infancia. Reconocéis vuestras caras. Ninguno recuerda esa casa.', 'Explora la mansión habitada. Habla con Elías y pon en marcha los mecanismos de Ada.', 'Cruza su versión abandonada. Lee los rastros que han sobrevivido y envía objetos al otro lado.', 'La verja y la fachada de piedra de Valdemar bajo la tormenta.', '/mansion-room-1.webp'],
    ['Hotel Medianoche', 'El hotel', 'Candela llama desde la suite 14. En el vestíbulo esperan tres visitantes con llaves que abren su puerta. ¿Por qué funcionan las tres y quién es su hermano?', 'Atiendes la llamada de Candela, examinas el libro de la cerrajería y estudias la fotografía de una fiesta.', 'Descifras los avisos de servicio. Cruzas los planos de la reforma con el calendario y las visitas registradas.', 'Tres llaves y un timbre de latón sobre el mostrador del hotel.'],
    ['Cita en otra vida', 'El último tren', 'En el último tren, el pasajero de enfrente reconoce la letra de su padre en tu carta. ¿Qué pasó en aquella cita de hace veinticinco años?', 'Investiga a quién iba dirigida la carta que te confió tu madre.', 'Reconoces la letra de tu padre y conservas un billete sin usar.', 'Dos pasajeros frente a frente en el tren, con una carta entre ambos.'],
    ['Frecuencia 23:17', 'La emisora', 'Un padre y su hija llaman a una emisora desde años distintos. ¿A quién devolverías la llamada?', 'Escucha las dos emisiones desde la mesa de sonido.', 'Contrasta lo que oyes con las antiguas parrillas de programación.', 'Un micrófono junto a la mesa de sonido, con una onda amarilla en el monitor.'],
    ['El Consejo de la Isla', 'La isla', 'Dos pueblos aseguran que guiaron al mismo ferry. ¿Qué señales vio el patrón y cómo repartirías el presupuesto de los muelles?', 'Investiga el funcionamiento del faro desde Puerto Norte.', 'Reconstruye la travesía con el cuaderno del ferry de Cala Sur.', 'Un ferry navega entre dos luces costeras al anochecer.'],
    ['La subasta de los objetos perdidos', 'La casa de subastas', 'Amalia te da tres fichas. Entre los lotes de la subasta hay un recuerdo de su marido. ¿Por cuál pujarías?', 'Examina los lotes y busca los detalles que faltan en el catálogo.', 'Escucha a sus antiguos dueños y prepara las pujas.', 'Un reloj de bolsillo, un gemelo y un botón azul sobre terciopelo, con tres fichas delante.', '/valdemar-subasta-lotes.webp'],
    ['El negativo número 13', 'El paseo marítimo', 'La foto de un rescate convirtió a un bañista en héroe. ¿Qué pasó antes de que el fotógrafo apretara el disparador?', 'Ordena los negativos en el laboratorio fotográfico.', 'Desde la playa, comprueba qué podía ver cada testigo.', 'Una tira de negativos bajo la luz roja del laboratorio.'],
    ['El jardín de las promesas', 'El jardín', 'Dos personas esperan en bancos distintos. Cada una lleva una camelia blanca y asegura estar en el lugar de la cita. ¿Cómo pueden tener razón las dos?', 'Busca traslados y nuevas plantaciones en el archivo del jardín.', 'Recorre el parque actual a través de sus fotografías.', 'Una camelia blanca descansa sobre un banco de madera. Hay un segundo banco al fondo del invernadero.', '/valdemar-jardin-camelia.webp'],
    ['La casa de las dos herencias', 'La casa familiar', 'Dos hermanas dibujan de memoria la cocina de su infancia. ¿Por qué dan las ventanas a lugares distintos?', 'Reconstruye la casa a partir de los recuerdos de Lucía.', 'Sigue los recorridos de su hermana Mara y compáralos con el plano.', 'Dos planos sobre un caballete junto a una puerta tapiada.'],
    ['El banquete de las sillas vacías', 'El salón de bodas', 'Dos abuelos llevan treinta años sin hablarse. En la boda aparecen dos invitaciones en sobres nuevos, pero el papel lleva años doblado. ¿Quién las escribió?', 'Escucha lo que recuerda una de las familias.', 'Revisa la distribución de las mesas con la otra familia.', 'Dos sillas vacías en una mesa de boda con dos sobres entre las copas.'],
    ['La partida que nadie ganó', 'El club de juegos', 'Alba y León podían ganar la final. Los dos dejaron que les capturaran piezas. ¿Qué alcanzó a ver la grada cada vez que quedó libre una casilla?', 'Abre el cuaderno de Alba y sitúa las retiradas en el plano de la rifa. Describe a tu compañero qué dibujos quedan al descubierto.', 'Examina las copias de la tribuna y escucha el registro de la final. Contrasta el orden y el momento de cada retirada con las notas de tu compañero.', 'Dos manos levantan piezas sobre el tablero de ajedrez.'],
    ['La oficina de los finales pendientes', 'El archivo municipal', 'Un autobús llega a la otra orilla con la barrera bajada. En la última foto, el reloj de la torre aún marca las seis. ¿Cómo reconstruyes los once minutos que faltan?', 'Examina la señal horaria, la cinta del técnico y las fotografías. Describe lo que se ve y se oye para que tu compañero pueda fecharlo.', 'Abre los billetes y el plano de la línea. Con los acuses de la central y la libreta de la fotógrafa, ayuda a situar lo que encuentra tu compañero.', 'Un reloj de pared sobre las estanterías del archivo, con una lámpara encendida.']
  ];
  const number = n => String(n).padStart(2,'0');
  const items = cases.map(([title,place,question,roleA,roleB,coverAlt,coverPath],i)=>Object.freeze({
    id:i+1, title, place, question, month:1+Math.floor(i/4), image:coverPath ?? '/valdemar-art-'+number(i+1)+'.webp', roleA, roleB, coverAlt,
    duration:i===0?'75–90 min':'60 min'
  }));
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
    if(saved?.edition==='legacy')return {href,label:'Jugar'};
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
      const available=listing.allowed.has(item.id),recovered=listing.done.has(item.id);
      const extra=available?`<a class="vd-card-info" href="${href}" aria-label="Ver ficha de ${esc(item.title)}">Ficha</a>`:'';
      const state=recovered?'Pieza recuperada':listing.member&&!available?'Pendiente de desbloqueo':'';
      const mainAction=available?playLink(item,recovered,listing.progress,'vd-card-action'):`<a class="vd-card-action" href="${href}" aria-label="Descubrir el caso · ${esc(item.title)}">Descubrir el caso</a>`;
      const meta=`<small class="catalog-case-meta">Caso ${number(local)} <span>·</span> ${esc(item.duration||'≈ 60 min')}</small>`;
      return `<article class="vd-card"><div class="vd-card-layout">${photo}<div class="vd-card-copy">${meta}${summary}${state?'<small class="vd-card-state">'+state+'</small>':''}<div class="vd-card-foot">${mainAction}${extra}</div></div></div></article>`;
    }).join('')+'</div>';
    return listing?`<vd-block-progress class="vd-block-shelf"${listing.progress?' data-progress-known':''}>${contents}</vd-block-progress>`:contents;
  }
  function home() {
    return `<section class="vd-section vd-home" aria-labelledby="shelf-title"><header class="vd-head"><div><p class="vd-label">Código Valdemar · Primer mes</p><h2 id="shelf-title" tabindex="-1">Cuatro historias para tu próxima noche.</h2></div><nav class="vd-route-links" aria-label="Explorar Código Valdemar"><a class="vd-textlink" href="/#casos">Ver los 12 juegos</a><a class="vd-textlink" href="/#mapa">Plano secreto</a></nav></header>${cards(1)}</section>`;
  }
  function list(opts={}) {
    const collections=window.Colecciones;
    const season=collections?.catalogBoard?.()||{name:'Código Valdemar',board:'mapa',genre:'Misterio',action:'Desplegar el plano'};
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
        <p>${guest?'Investiga a solas o en pareja. Examina las pistas y descubre qué ocurrió.':'Elige un caso disponible o retoma el que dejaste a medias.'}</p>
        ${guest?offerLine:'<a class="catalog-offer-link" href="/#archivo">Mis partidas</a>'}</div>${guest?demo:''}</header>
      <div class="catalog-selection"><div class="catalog-current"><p>Mes ${selectedMonth} de la suscripción</p>
        <h2 tabindex="-1" id="catalog-season-title">${esc(season.name)}</h2></div>
        <details class="catalog-picker"><summary>Cambiar mes o temporada</summary><div class="catalog-options">${picker}</div></details>
      </div>
      ${collections?.proximoBloque?.(games[0]?.id)||''}${cards(month,{games,done,allowed,progress:opts.games,member:!guest})}
      <nav class="catalog-more" aria-label="Más sobre estos juegos"><a href="/#${map}">Ver el mapa de ${esc(season.name)}</a><a href="/#como-se-juega">Cómo se juega</a></nav></section>`;
  }
  function hotelCall() {
    return `<section class="vd-sampler" aria-labelledby="vd-call-title"><div class="vd-sampler-intro"><p class="vd-label">Prueba gratis · 1 min</p><h2 id="vd-call-title">Recepción de noche</h2><p>Candela acaba de pedir una manta. Al colgar, suena la línea de servicio. Escucha el aviso y usa la guía para averiguar desde qué ala llega.</p></div>
      <details class="vd-call" data-vd-call><summary data-vd-offhook><span aria-hidden="true" class="vd-call-led"></span>Atender la llamada<span class="vd-call-toggle" aria-hidden="true"></span></summary>
        <div class="vd-call-inner"><div class="vd-audio-actions"><button type="button" data-vd-listen>Reproducir señal</button><details data-vd-transcript data-game-transcript><summary>Leer transcripción</summary><p>Se oyen dos timbres, una pausa y un clic seco.</p></details></div><p role="status" class="vd-sound-status" data-vd-sound-status></p>
        <div class="vd-call-guide"><h3>Guía de la centralita</h3><dl><div><dt><i class="vd-ring" aria-hidden="true"></i>Un timbre</dt><dd>Ala del patio</dd></div><div><dt><i class="vd-ring" aria-hidden="true"></i><i class="vd-ring" aria-hidden="true"></i>Dos timbres</dt><dd>Ala de la estación</dd></div><div><dt><i class="vd-click" aria-hidden="true"></i>Clic final</dt><dd>Solicitan la copia de la llave de planta</dd></div></dl></div>
        <fieldset class="vd-call-switch"><legend>¿Qué ala ha llamado?</legend><button type="button" data-vd-plug="patio">Ala del patio</button><button type="button" data-vd-plug="estacion">Ala de la estación</button></fieldset>
        <p class="vd-call-result" role="status" data-vd-call-result></p><div class="vd-call-next" data-vd-call-next hidden></div></div>
      </details></section>`;
  }
  function mansionCover(detailView=false,unlocked=false) {
    const letter=detailView
      ? '<button type="button" data-mansion-letter>Abrir la carta de Ada</button>'
      : '<a href="/valdemar/01/?carta=1">Abrir la carta de Ada</a>';
    const enter='<a href="/#valdemar-jugar?id=1">Entrar en la mansión</a>';
    const alternate=detailView ? '<a href="/cinta-87.html?caso=01">Jugar la demo de La cinta 87</a>' : '<a href="/cinta-87.html">Jugar la demo de La cinta 87</a>';
    return `<section class="mansion-entry mansion-entry-cover" aria-labelledby="mansion-entry-title">
      <div class="mansion-entry-art"><img src="/mansion-room-1.webp" alt="La verja de hierro entreabierta da paso a la mansión de Valdemar." width="800" height="520" fetchpriority="high"></div>
      <div class="mansion-entry-copy"><p class="mansion-entry-kicker">Código Valdemar · Episodio 01</p><h1 id="mansion-entry-title">El secreto de los dos mundos</h1>
      <p>Ada os envía una foto de vuestra infancia tomada frente a una casa que ninguno recuerda. Cuando llegáis, uno encuentra luz en las ventanas. El otro las ve tapiadas.</p>
      <div class="mansion-entry-actions">${unlocked?enter+letter:letter+alternate}</div>
      ${detailView?(window.RetosTemporada?.acceso(1,unlocked)||''):''}
      <p class="mansion-entry-format">Aventura gráfica · 1–2 jugadores · 75–90 min estimados</p></div></section>`;
  }
  function mansionLetter() {
    return `<details class="mansion-letter" id="carta-de-ada"><summary class="vd-letter-summary"><img src="/mansion-cuaderno-carta.webp" alt="" width="108" height="78"><span class="vd-letter-title"><small>Prólogo gratuito</small><strong>La carta de Ada</strong></span><b class="vd-letter-action"><span>Leer la carta</span><span>Cerrar la carta</span></b></summary>
        <div class="mansion-letter-inside"><div><p class="mansion-paper-label">Correspondencia privada</p><h2>«No confiéis en los relojes»</h2>
        <p>Si estáis leyendo esto, significa que he fracasado. Debéis regresar a Valdemar. No confiéis en vuestros recuerdos. No confiéis en los relojes. Y, sobre todo, si escucháis mi voz detrás de una puerta, no la abráis.</p>
        <p>Lo que ocurrió aquella noche no fue un accidente. Tenéis que encontrar la primera pieza.</p><p class="mansion-signature">A.</p>
        <audio controls preload="none" aria-label="Escuchar la carta de Ada" src="/mansion-ada-letter.wav"></audio></div>
        <details class="mansion-postcard">
          <summary>
            <img src="/mansion-photo.webp" alt="Dos niños de la mano ante la verja de Valdemar. Una mano adulta asoma en el borde." width="640" height="420" loading="lazy">
            <span class="mansion-postcard-back">Antes de que se separara la casa</span>
            <span class="mansion-postcard-turn">Dar la vuelta a la foto</span>
            <span class="mansion-postcard-return">Volver a ver la foto</span>
          </summary>
        </details></div>
        <div class="mansion-threshold"><h3>Al otro lado de la verja</h3><p>Examina la entrada desde los ojos de cada protagonista.</p>
        <div class="mansion-era-controls" role="group" aria-label="Perspectiva"><button type="button" data-mansion-world="A" aria-pressed="true">La casa habitada</button><button type="button" data-mansion-world="B" aria-pressed="false">La casa abandonada</button></div>
        <figure><img data-mansion-threshold-image src="/mansion-room-1.webp" width="800" height="520" alt="La entrada de la mansión habitada" loading="lazy"><figcaption data-mansion-threshold-note aria-live="polite">Hay luz en las ventanas. El guardián espera junto a la verja.</figcaption></figure>
        <p>Cinco capítulos, ocho escenarios y quince pruebas os separan de la cámara de resonancia.</p>
        </div></details>`;
  }
  const perspectives=[
    ['La casa habitada','La casa abandonada'],['Recepción','El turno de noche'],
    ['Quien entrega la carta','Quien reconoce la letra'],['La mesa de sonido','El archivo de la radio'],
    ['Puerto Norte','Cala Sur'],['El catálogo de lotes','Los antiguos dueños'],
    ['El laboratorio','Los testigos de la playa'],['El archivo del jardín','El parque actual'],
    ['Los recuerdos de Lucía','Los recorridos de Mara'],['La memoria familiar','La mesa de la boda'],
    ['El cuaderno de Alba','Las copias de la tribuna'],['Sala del reloj','Ventanilla del archivo']
  ];
  function nearbyFiles(item) {
    const links=[get(item.id-1),get(item.id+1)].filter(Boolean).map(other=>
      `<a href="${path(other.id)}"><span>${other.id<item.id?'Expediente anterior':'Expediente siguiente'}</span><strong>${esc(other.title)}</strong></a>`
    ).join('');
    return `<nav class="vd-case-steps" aria-label="Otros expedientes de Código Valdemar">${links}</nav>`;
  }
  function clubPrologue() {
    return `<section class="vd-club-prologue" aria-labelledby="vd-club-prologue-title">
      <div class="vd-club-intro"><h2 id="vd-club-prologue-title">Desde la grada</h2>
        <p>Antes de ocupar tu asiento, prueba la casilla de muestra de la entrada. Aquí las piezas se colocan sobre los dibujos de la rifa. ¿Qué verías desde la grada al retirar la torre?</p></div>
      <details class="vd-club-sample"><summary>
        <span class="vd-club-square" aria-hidden="true"></span>
        <span class="vd-club-sample-label"><span class="vd-club-lift">Levantar la torre</span><span class="vd-club-replace">Volver a colocar la torre</span></span>
      </summary><p>Una peonza. Durante la final, los espectadores veían aparecer un dibujo cada vez que alguien retiraba una pieza.</p></details>
    </section>`;
  }
  function officePrologue() {
    return `<section class="vd-office-prologue" aria-labelledby="vd-office-prologue-title">
      <div class="vd-office-intro"><h2 id="vd-office-prologue-title">La copia al carbón</h2>
        <p>En la ventanilla te dan una ficha de práctica. Hay dos horas en el papel. ¿Cuál anotarías como la hora en que se encendió la farola del muelle?</p></div>
      <details class="vd-office-slip"><summary>
        <img src="/oficina-objeto-pliego.webp" width="128" height="128" loading="lazy" alt="">
        <span><span class="vd-office-stamp">Entrada en el registro</span><strong>07:15</strong>
          <span class="vd-office-lift">Levantar la copia al carbón</span><span class="vd-office-fold">Volver a cubrir la declaración</span></span>
      </summary><blockquote>«Vi encenderse la farola a las siete en punto. Desde el muelle tardé un cuarto de hora en llegar a esta ventanilla».</blockquote></details>
    </section>`;
  }
  const casePrologues={1:mansionLetter,2:hotelCall,11:clubPrologue,12:officePrologue};
  function mansionGuide(item,extra,relic) {
    return `<section class="mansion-guide" aria-labelledby="vd-file-roles-title">
      <h2 id="vd-file-roles-title">Cómo se juega</h2>
      <p>Investiga la misma mansión en dos épocas. A solas, exploras ambas. En pareja, cada persona ve una distinta y comparte sus pistas con la otra.</p>
      <details class="mansion-guide-row"><summary>Las dos versiones de la mansión</summary>
        <div class="mansion-worlds">
          <figure><img src="${item.image}" alt="" width="764" height="508" loading="lazy"><figcaption><strong>La casa habitada</strong>${esc(item.roleA)}</figcaption></figure>
          <figure><img src="/mansion-ruin-1.webp" alt="" width="764" height="508" loading="lazy"><figcaption><strong>La casa abandonada</strong>${esc(item.roleB)}</figcaption></figure>
        </div></details>
      <details class="mansion-guide-row"><summary>Cómo preparar una partida en pareja</summary>
        <div class="mansion-guide-body"><p>Cada persona necesita su cuenta y su suscripción. Elegíos como compañeros en el perfil y seleccionad «En pareja» al entrar en el juego.</p>
        <a href="/#perfil">Ir a mi perfil</a> <a href="/#como-se-juega">Ver la guía de juego</a></div></details>
      <details class="mansion-guide-row"><summary>Plano y actividades opcionales</summary>
        <div class="mansion-guide-body"><a href="/#mapa?mes=1&amp;lugar=1">Situar la mansión en el plano</a>${extra}${relic}</div></details>
    </section>`;
  }
  function detail(id,opts={}) {
    const item=get(id);
    if(!item)return '<section class="vd-section"><h1>Historia no encontrada</h1><a class="vd-textlink" href="/#casos">Volver a los juegos</a></section>';
    const unlocked=access(item,opts);
    const roles=perspectives[item.id-1];
    const finished=(opts.seasonAccess?.completed??opts.completed??[]).includes(item.id);
    const mainAction=unlocked
      ? playLink(item,finished,opts.games,'vd-cta')
      : `<a class="vd-cta" href="${opts.canPlay?'/#suscripcion':'/suscripcion/'}">${opts.canPlay?'Ver mi suscripción':'Ver la suscripción'}</a>`;
    const mansion=item.id===1;
    const demo=unlocked?'':`<a class="vd-textlink" href="/cinta-87.html?caso=${number(item.id)}">${mansion?'Demo gratis · La cinta 87':'Probar la demo gratuita'}</a>`;
    const extra=window.RetosTemporada?.acceso(item.id,unlocked)||'';
    const sample=casePrologues[item.id]?.()||'';
    const availability=opts.canPlay?`Se abre en el mes ${item.month} de tu pase.`:`Incluida en el mes ${item.month} de tu temporada.`;
    const upcoming=unlocked?'':window.Colecciones?.proximoBloque?.(item.id)||'';
    const relic=window.Colecciones?.reliquiaDeJuego?.(item.id,opts.seasonAccess)||'';
    const price=window.ClubAccess?.price;
    const firstMonth=opts.canPlay?'Este caso se abre con el primer mes de tu pase.':`Incluido en el primer mes de la suscripción.${price?' '+esc(price)+' por persona al mes.':''}`;
    return `<article class="vd-detail vd-case-file${mansion?' mansion-case':''}">
      <nav class="vd-route-links" aria-label="Explorar Código Valdemar"><a class="vd-back" href="/#casos?mes=${item.month}">Volver al bloque ${item.month}</a>${mansion?'':`<a class="vd-back" href="/#mapa?mes=${item.month}&amp;lugar=${item.id}">Situar en el plano</a>`}</nav>
      <header class="vd-file-hero">
        <figure class="vd-file-photo"><img src="${item.image}" alt="${esc(item.coverAlt)}" width="764" height="508" fetchpriority="high">${mansion?`<figcaption class="mansion-snapshot"><img src="/mansion-photo.webp" alt="Dos niños ante la verja de la mansión" width="640" height="420"><span>La fotografía de Ada</span></figcaption>`:`<figcaption>${esc(item.place)}</figcaption>`}</figure>
        <div class="vd-file-intro"><p class="vd-label">${mansion?'Código Valdemar · Caso 01':`Código Valdemar · Bloque ${item.month} · Juego ${number(item.id)}`}</p>
          <h1 tabindex="-1">${mansion?esc(item.title).replace('dos mundos','<em>dos mundos</em>'):esc(item.title)}</h1><p class="vd-hook">${esc(item.question)}</p>
          <ul class="vd-file-facts" aria-label="Datos del juego"><li>${item.duration} estimados</li><li>A solas o en pareja</li></ul>
          <vd-block-progress${opts.games?' data-progress-known':''}><div class="vd-actions">${mainAction}${demo}</div></vd-block-progress>
          ${unlocked?'':'<p class="vd-availability">'+(mansion?firstMonth:esc(availability))+'</p>'}
        </div>
      </header>
      ${mansion?sample+mansionGuide(item,extra,relic)+upcoming:`
      <section class="vd-brief vd-file-roles" aria-labelledby="vd-file-roles-title"><div><h2 id="vd-file-roles-title">Las dos perspectivas</h2><p>A solas investigas con las dos perspectivas. En pareja, cada persona sigue una y comparte sus hallazgos.</p><a class="vd-textlink" href="/#como-se-juega">Cómo se juega</a>
        <details class="vd-modes-help"><summary>Preparar la partida en pareja</summary><p>Elegíos en vuestros perfiles y seleccionad «En pareja» al entrar. Cada persona recibirá sus propias pistas.</p><a class="vd-textlink" href="/#perfil">Ver mi compañero de juego</a></details></div>
        <ol><li><strong>${roles[0]}</strong>${esc(item.roleA)}</li><li><strong>${roles[1]}</strong>${esc(item.roleB)}</li></ol>
      </section>
      ${upcoming}${sample}${extra}${relic}`}
      ${nearbyFiles(item)}
    </article>`;
  }
  window.ValdemarCatalog=Object.freeze({items:Object.freeze(items),get,path,access,playAction,home,list,detail,mansionCover});
})();
