(() => {
  'use strict';

  // Serpentine route in image percentages. Leave space for the seal at the bottom right.
  const positions = [
    [12, 21], [36, 27], [62, 18], [87, 22],
    [86, 51], [61, 43], [37, 57], [13, 49],
    [11, 77], [32, 83], [53, 74], [72, 81]
  ];
  const num = n => String(n).padStart(2, '0');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  let mounted = null;
  let previous = null;
  let requestedFocus = null;

  function selection(items) {
    const hash = typeof location === 'undefined' ? '' : location.hash;
    const params = new URLSearchParams(hash.split('?')[1] || '');
    const value = params.get('mes');
    const month = /^[1-3]$/.test(value || '') ? Number(value) : 0;
    const places = month ? items.filter(item => item.month === month) : items;
    const id = params.get('lugar');
    const selected = /^(?:[1-9]|1[0-2])$/.test(id || '') && places.find(item => item.id === Number(id));
    return {month, places, selected:selected || places[0]};
  }

  function route(month, id) {
    const params = new URLSearchParams();
    if (month) params.set('mes', String(month));
    if (id) params.set('lugar', String(id));
    const query = params.toString();
    if(typeof location!=='undefined'&&location.hash.startsWith('#tableros'))return '#tableros?mundo=mapa&vista=plano'+(query?'&'+query:'');
    return '#mapa' + (query ? '?' + query : '');
  }

  function sealRoute(month, id) {
    return '#mapa?lugar='+id+(month?'&amp;mes='+month:'')+'&amp;seccion=sello';
  }

  function filterLink(month, current, place) {
    const stay = !month || place.month === month ? place.id : null;
    return `<a class="vdp-chip" href="${route(month,stay)}" data-vdp-focus="month-${month}"${current===month?' aria-current="true"':''}>${month?'Mes '+month:'Todos'}</a>`;
  }

  function stopStatus(item,options,recovered) {
    if(recovered.has(item.id))return {name:'Pieza recuperada',key:'done'};
    if(window.ValdemarCatalog.access(item,options))return {name:'Disponible para jugar',key:'open'};
    return {name:'Vista previa',key:'preview'};
  }
  function pin(item,current,month,status) {
    const [x,y]=positions[item.id-1];
    return `<a href="${route(month,item.id)}" class="vdp-pin" style="--x:${x}%;--y:${y}%" data-edge="${x<25?'oeste':x>75?'este':'centro'}" data-top="${y<22}" data-vdp-focus="pin-${item.id}" data-vdp-id="${item.id}" data-access="${status.key}"${status.key==='done'?' data-recovered':''} aria-label="${esc(item.title+'. '+status.name+'. Ver lugar')}" aria-controls="vdp-place"${current===item.id?' aria-current="location"':''}><span class="vdp-pin-number" aria-hidden="true">${num(item.id)}</span><span class="vdp-pin-label" aria-hidden="true">${esc(item.place)}</span></a>`;
  }
  function indexRow(item,current,month,status) {
    return `<li><a class="vdp-index-link" href="${route(month,item.id)}" data-vdp-focus="idx-${item.id}" data-vdp-id="${item.id}" aria-controls="vdp-place"${current===item.id?' aria-current="location"':''}><span class="vdp-index-number" aria-hidden="true">${num(item.id)}</span><span class="vdp-index-name">${esc(item.place)}</span><small class="vdp-index-title">${status.name}</small></a></li>`;
  }
  function nearby(places, item, month, step) {
    const pos = places.indexOf(item);
    const neighbor = places[(pos + step + places.length) % places.length];
    const direction = step < 0 ? 'anterior' : 'siguiente';
    return `<a class="vdp-neighbor" href="${route(month,neighbor.id)}" data-vdp-focus="near-${direction}" data-vdp-id="${neighbor.id}" aria-controls="vdp-place" aria-label="Lugar ${direction}. ${esc(neighbor.place)}" title="Lugar ${direction}"><span aria-hidden="true">${step < 0 ? '←' : '→'}</span></a>`;
  }

  function detail(item, options, catalog, places, month, recovered) {
    const allowed = catalog.access(item,options);
    const editorial = options.admin === true || options.role === 'admin';
    const blockLabel='Bloque '+item.month+(editorial?' · acceso editorial':allowed?' · disponible':options.canPlay?' · pendiente':'');
    const path=catalog.path(item.id);
    const primary=allowed
      ? `<vd-block-progress><a class="vdp-primary" href="/#valdemar-jugar?id=${item.id}" data-vd-play="${item.id}">${recovered?'Ver mi desenlace':'Jugar'}</a></vd-block-progress><a class="vdp-secondary" href="${path}">Ficha</a>`
      : `<a class="vdp-primary" href="/pareja/?caso=${item.id}">Jugar el prólogo gratis</a><a class="vdp-secondary" href="${path}">Ver la ficha</a>`;
    return `<aside class="vdp-place" id="vdp-place" aria-labelledby="vdp-title">
      <header class="vdp-still"><img class="vdp-cover" src="${esc(item.image)}" alt="${esc(item.coverAlt)}" width="764" height="508" decoding="async">
        <div class="vdp-still-top"><span class="vdp-plate">Caso ${num(item.id)}${recovered?' · Pieza recuperada':''}</span><nav class="vdp-neighbors" aria-label="Recorrer los lugares del plano">${nearby(places,item,month,-1)}${nearby(places,item,month,1)}</nav></div>
        <div class="vdp-caption"><p class="vdp-location">${item.id===1?'Especial independiente':'El club de las coartadas'}</p><h2 class="vdp-title" id="vdp-title" data-vdp-focus="detail" tabindex="-1">${esc(item.title)}</h2></div>
      </header>
      <div class="vdp-place-copy"><p class="vdp-question">${esc(item.question)}</p><ul class="vdp-format" aria-label="Formato del caso"><li>${esc(blockLabel)}</li><li>8 escenas</li><li>${allowed?'A solas o en pareja':'Prólogo para dos sin cuenta'}</li></ul><div class="vdp-actions">${primary}</div>${allowed?'':window.Colecciones?.proximoBloque?.(item.id)||''}${item.id===1?'':(window.RetosTemporada?.acceso(item.id,allowed)||'')}<button type="button" class="vdp-back-map" data-vdp-focus="return">Volver al plano</button></div></aside>`;
  }

  function remember() {
    if (!mounted || !mounted.isConnected) {
      previous = null;
      return;
    }
    const active = document.activeElement;
    const viewport = mounted.querySelector('.vdp-viewport');
    previous = {
      key:mounted.contains(active) ? active?.dataset.vdpFocus : '',
      index:mounted.querySelector('.vdp-index').open,
      left:viewport.scrollLeft,
      top:viewport.scrollTop,
      enlarged:viewport.dataset?.enlarged === 'true',
      selection:mounted.dataset.place
    };
  }

  function view(options={},embedded=false) {
    remember();
    const catalog = window.ValdemarCatalog;
    const {month,places,selected} = selection(catalog.items);
    const recovered = new Set(options.completed || []);
    const enlarged = !!previous?.enlarged;
    return `<section class="vdp" ${embedded?'aria-label="Lugares de «El club de las coartadas»"':'aria-labelledby="vdp-heading"'} data-place="${selected.id}">
      ${embedded?'':`<header class="vdp-head"><div class="vdp-mast-copy"><p class="vdp-eyebrow">Temporada 01 · Misterio</p><h1 id="vdp-heading">Plano secreto de <em>El club de las coartadas</em></h1></div><div><p class="vdp-intro">La primera parada es una historia independiente. Desde la segunda, seguid las pistas de una fotografía tomada un día antes de la cena que retrata.</p><a class="extra-mapa-link" href="/#desafios?mundo=mapa">Ver los retos de aventura</a>${window.RetosTemporada?.puertaSala('mapa')||''}</div></header>`}
      <div class="vdp-layout"><div class="vdp-map-column"><nav class="vdp-toolbar" aria-label="Filtrar lugares por mes"><div class="vdp-filter">${[0,1,2,3].map(n=>filterLink(n,month,selected)).join('')}</div><span class="vdp-count">${places.length} lugares</span></nav>
        <div class="vdp-inset"><div class="vdp-viewport" id="vdp-viewport" tabindex="0" data-vdp-focus="viewport" data-enlarged="${enlarged}" role="region" aria-label="Plano ilustrado de «El club de las coartadas»"><div class="vdp-map" role="group" aria-label="Elegir un lugar"><img class="vdp-base" src="/escena-1.jpg" alt="La marquesina del Orfeo en el Paral·lel de Barcelona." width="1536" height="1024" fetchpriority="high" decoding="async"><svg class="vdp-path" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${places.map(item=>positions[item.id-1].join(',')).join(' ')}"/></svg>${places.map(item=>pin(item,selected.id,month,stopStatus(item,options,recovered))).join('')}<a class="vdp-chart-rose" href="${sealRoute(month,selected.id)}" aria-label="Abrir el sello de la Rosa de los Doce Rumbos"><span aria-hidden="true">Ver mi sello</span></a></div></div></div>
        <div class="vdp-map-foot"><a class="vdp-seal-link" href="${sealRoute(month,selected.id)}"><i aria-hidden="true"></i>Ver la Rosa de los Doce Rumbos</a><span class="vdp-drag-hint">Arrastra para explorar</span><button type="button" class="vdp-zoom" data-vdp-focus="zoom" aria-controls="vdp-viewport" aria-pressed="${enlarged}"><i aria-hidden="true"></i><span>${enlarged ? 'Ver plano completo' : 'Ampliar plano'}</span></button></div></div>
        ${detail(selected,options,catalog,places,month,recovered.has(selected.id))}</div>
      <div class="vdp-references"><details class="vdp-index"${previous?.index?' open':''}><summary data-vdp-focus="index"><span class="vdp-index-glyph" aria-hidden="true"></span>Índice de lugares</summary><ol class="vdp-index-list">${places.map(item=>indexRow(item,selected.id,month,stopStatus(item,options,recovered))).join('')}</ol></details>${embedded?'':`<footer class="vdp-footer"><a href="/#casos?mes=${selected.month}">Catálogo de «El club de las coartadas»</a><a href="/#tableros?mundo=mapa">Ver todas las temporadas</a></footer>`}</div></section>`;
  }

  function centerWhenHidden(root, pin) {
    if (!pin) return;
    const viewport = root.querySelector('.vdp-viewport');
    if (viewport.scrollWidth <= viewport.clientWidth + 1 && !(viewport.scrollHeight > viewport.clientHeight + 1)) return;
    const frame = viewport.getBoundingClientRect(), spot = pin.getBoundingClientRect();
    if (spot.left < frame.left+4 || spot.right > frame.right-4) {
      viewport.scrollLeft += (spot.left + spot.right - frame.left - frame.right) / 2;
    }
    if (spot.top < frame.top+4 || spot.bottom > frame.bottom-4) {
      viewport.scrollTop += (spot.top + spot.bottom - frame.top - frame.bottom) / 2;
    }
  }

  function onMapKey(event) {
    const start = event.target.closest('.vdp-pin');
    if (!start || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const pins = [...event.currentTarget.querySelectorAll('.vdp-pin')];
    const direction = {ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[event.key];
    let next;
    if (direction) {
      const origin = positions[Number(start.dataset.vdpId)-1];
      const [dx,dy] = direction;
      let best = Infinity;
      for (const candidate of pins) {
        const point = positions[Number(candidate.dataset.vdpId)-1];
        const x = (point[0]-origin[0])*1.5, y = point[1]-origin[1];
        const forward = x*dx + y*dy;
        if (forward <= 0) continue;
        const across = x*dy - y*dx;
        const distance = forward + 3*across*across/forward;
        if (distance < best) {next=candidate;best=distance;}
      }
    }
    else if (event.key==='Home') next = pins[0];
    else if (event.key==='End') next = pins[pins.length-1];
    else return;
    event.preventDefault();
    if (!next) return;
    centerWhenHidden(event.currentTarget,next);
    next.focus({preventScroll:true});
  }

  function focusTitle(root) {
    const title = root.querySelector('.vdp-title');
    title.focus({preventScroll:true});
    // On small screens the file is below the drawing. Make the result of selecting a pin visible.
    const bounds = title.getBoundingClientRect();
    const header = document.querySelector('.sidebar')?.getBoundingClientRect?.();
    const mobileNav = document.querySelector('.mobile-nav')?.getBoundingClientRect?.();
    const bottomEdge = mobileNav?.height && mobileNav.top > 0 ? Math.min(mobileNav.top,window.innerHeight) : window.innerHeight;
    if (bounds.bottom > bottomEdge || bounds.top < (header?.bottom || 0)) {
      root.querySelector('.vdp-place').scrollIntoView({block:'start',behavior:'instant'});
    }
  }

  function beginPan(event) {
    const viewport = event.target.closest('.vdp-viewport[data-enlarged="true"]');
    if (!viewport || event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('a')) return;
    const startX = event.clientX, startY = event.clientY;
    const left = viewport.scrollLeft, top = viewport.scrollTop;
    const pointerId = event.pointerId;
    viewport.setPointerCapture(pointerId);
    function move(pointer) {
      if (pointer.pointerId !== pointerId) return;
      viewport.scrollLeft = left + startX - pointer.clientX;
      viewport.scrollTop = top + startY - pointer.clientY;
    }
    viewport.addEventListener('pointermove',move);
    viewport.addEventListener('lostpointercapture',()=>viewport.removeEventListener('pointermove',move),{once:true});
  }

  function onAction(event) {
    const zoom = event.target.closest('.vdp-zoom');
    if (zoom) {
      const viewport = event.currentTarget.querySelector('.vdp-viewport');
      const enlarged = viewport.dataset.enlarged !== 'true';
      viewport.dataset.enlarged = String(enlarged);
      zoom.setAttribute('aria-pressed', String(enlarged));
      zoom.querySelector('span').textContent = enlarged ? 'Ver plano completo' : 'Ampliar plano';
      centerWhenHidden(event.currentTarget,event.currentTarget.querySelector('.vdp-pin[aria-current="location"]'));
      return;
    }
    if (event.target.closest('.vdp-back-map')) {
      const pin = event.currentTarget.querySelector('.vdp-pin[aria-current="location"]');
      centerWhenHidden(event.currentTarget,pin);
      pin.focus({preventScroll:true});
      pin.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
      return;
    }
    const link = event.target.closest('a[data-vdp-focus]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const hash = link.hash;
    const isPlace = Boolean(link.dataset.vdpId);
    if (hash === location.hash) {
      if (isPlace) focusTitle(event.currentTarget);
      return;
    }
    requestedFocus = {hash, key:isPlace?'detail':link.dataset.vdpFocus};
  }

  function mount() {
    const root = document.querySelector('.vdp');
    if (!root || root === mounted) return;
    mounted = root;
    root.addEventListener('click',onAction);
    root.addEventListener('keydown',onMapKey);
    root.addEventListener('pointerdown',beginPan);
    const viewport = root.querySelector('.vdp-viewport');
    if (previous) {
      viewport.scrollLeft = previous.left;
      viewport.scrollTop = previous.top || 0;
    }
    const pin = root.querySelector('.vdp-pin[aria-current="location"]');
    if (!previous || previous.selection !== root.dataset.place) centerWhenHidden(root,pin);
    const intent = requestedFocus?.hash === location.hash ? requestedFocus.key : '';
    requestedFocus = null;
    const key = intent || previous?.key;
    if (intent === 'detail') focusTitle(root);
    else if (key) {
      const destination = [...root.querySelectorAll('[data-vdp-focus]')].find(el=>el.dataset.vdpFocus===key);
      destination?.focus({preventScroll:true});
    }
  }

  window.ValdemarPlano = Object.freeze({view,mount});
})();
