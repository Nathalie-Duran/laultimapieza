(() => {
  'use strict';

  const storyTitle=i=>window.Cartelera?.[i===1?1:(i-1)*12]?.world||window.Colecciones?.seasons?.[i-1]?.name||'Mundo '+i;
  const previous=(i,href)=>({from:'de «'+storyTitle(i)+'»',back:'Volver a «'+storyTitle(i)+'»',href});
  const editions = {
    expedicion: {
      number:2, offset:12, title:storyTitle(2),short:storyTitle(2),
      genre:'Comedia de ciencia ficción',station:'Casilla',count:'expediciones',progress:'expediciones completadas',done:'Expedición completada.',notebook:'Libro de reclamaciones',
      previous:previous(1,'#casos'),
      image:'/escena-13.jpg', imageAlt:'El tranvía postal junto a la torre del reloj de Villacero.',
      intro:'Villacero se detiene los martes. Julia recibe las reclamaciones y Dani repara la red que reparte los minutos. ¿Quién se queda con los que faltan?',
      seal:'Medallón de Ámbar', sealCenter:[52,46.7],
      boardLabel:'Tablero de las doce expediciones', index:'Índice de expediciones',
      selectLabel:'Mover el peón a', launch:'Iniciar expedición', returnLabel:'Volver al tablero',
      positions:[[19.2,89],[49.8,89],[78,72.7],[80.9,37],[51.1,17.8],[24.7,37.5],[28.3,66],[44.4,75.5],[36.2,50.9],[50.6,31.1],[68.1,48.3],[53.9,61.5]]
    },
    umbravia: {
      number:3, offset:24, title:storyTitle(3),short:storyTitle(3),
      genre:'Terror de carretera',station:'Lugar',count:'lugares',progress:'faroles encendidos',done:'Caso resuelto, farol encendido.',notebook:'Libro de llamadas',
      previous:previous(2,'#expedicion'),
      image:'/escena-25.jpg', imageAlt:'El autocar aparece entre los abetos del puerto del Cárabo.',
      intro:'En la central entra una petición de auxilio desde una curva del Pirineo. Al llegar, la grúa encuentra un autocar sepultado en 1968.',
      seal:'Farol del pueblo',sealCenter:[52.3,78.7],
      boardLabel:'Las doce noches del Cárabo', index:'Registro de guardias',
      selectLabel:'Localizar', launch:'Entrar en el caso', returnLabel:'Volver a la carretera',
      positions:[[17,27],[36,28],[63,28],[80,30],[13,46],[36,44],[60,49],[84,45],[17,77],[36,70],[61,73],[87,76]]
    },
    necropolis: {
      number:4,offset:36,title:storyTitle(4),short:storyTitle(4),
      genre:'Romance y aventura',station:'Escala',count:'escalas',progress:'escalas resueltas',done:'Escala resuelta, pieza del disco recuperada.',notebook:'Diario de navegación',
      previous:previous(3,'#umbravia'),
      image:'/escena-37.jpg',imageAlt:'Un bergantín bordea los arrecifes de Las Calandrias.',
      intro:'Índico, 1817. Leonor sabe llegar al pecio. Tomás sabe bajar hasta el arca. Hace años que ninguno de los dos sabe cómo hablarle al otro.',
      seal:'Disco del Sol Velado',sealCenter:[50,0],
      boardLabel:'Las doce escalas de «'+storyTitle(4)+'»',index:'Directorio de las escalas',
      selectLabel:'Explorar',launch:'Entrar en la escala',returnLabel:'Volver a la ruta',
      positions:[[14,38.8],[37.5,38.8],[62,38.8],[87.6,38.8],[13.5,63.5],[37.8,63.5],[63.9,63.5],[87.3,63.5],[12.5,93.5],[37.5,93.5],[61.8,93.5],[86.7,93.5]]
    }
  };
  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const number = n => String(n).padStart(2,'0');
  const catalog = () => window.MundosCatalogo || [];
  const story = id => catalog().find(item=>item.id===Number(id));
  const fileRoute=(world,id)=>'#'+world+'?lugar='+(id-editions[world].offset)+'&amp;seccion=ficha';
  const route=(world,id)=>location.hash.startsWith('#tableros')?'#tableros?mundo='+world+'&vista=plano&lugar='+(id-editions[world].offset):'#'+world+'?lugar='+(id-editions[world].offset);
  const nameOf = world => editions[world]?.title || '';
  let board, intent;

  function boardData(world) {
    const edition=editions[world];
    if (!edition) return {};
    const candidates=catalog().filter(item=>item.world===world).sort((a,b)=>a.id-b.id);
    const requested=new URLSearchParams(location.hash.split('?')[1] || '').get('lugar');
    const stop=/^(?:[1-9]|1[0-2])$/.test(requested || '') ? Number(requested):1;
    return {edition,candidates,item:candidates.find(item=>item.id===edition.offset+stop) || candidates[0]};
  }
  function pin(edition,world,item,current,allowed,done) {
    const local=item.id-edition.offset;
    const [x,y]=edition.positions[local-1];
    const status=done?'Pieza recuperada':allowed?'Disponible para jugar':'Vista previa';
    return `<a class="md-pin" href="${route(world,item.id)}" style="--x:${x}%;--y:${y}%" data-md-edge="${x<24?'left':x>76?'right':'center'}" data-md-id="${item.id}" data-md-way="pin" data-md-access="${allowed}"${done?' data-md-complete="true"':''} data-md-label="${esc(edition.selectLabel+' '+item.title)}" aria-label="${esc(edition.selectLabel+' '+item.title+'. '+status)}" aria-controls="md-file"${item.id===current?' aria-current="location"':''}><span class="md-pin-face">${number(local)}</span><span class="md-pin-tooltip" aria-hidden="true">${esc(item.place)}</span></a>`;
  }
  function indexEntry(edition,world,item,current,allowed,completed) {
    const local=item.id-edition.offset;
    return `<li><a href="${route(world,item.id)}" data-md-id="${item.id}" data-md-way="index" aria-controls="md-file"${item.id===current?' aria-current="location"':''}><span>${number(local)}</span><strong>${esc(item.place)}</strong><small><span class="md-stop-status">${completed?'Pieza recuperada':allowed?'Disponible para jugar':'Vista previa'}</span></small></a></li>`;
  }
  function sealLink(edition,world,local,onBoard=false) {
    if(!edition.seal)return '';
    let label='Ver el '+edition.seal;
    if(world==='necropolis'&&!onBoard)label='Ver las piezas del disco';
    if(world==='umbravia'&&onBoard)label='Abrir el sello del Farol del pueblo';
    const position=onBoard?` style="--x:${edition.sealCenter[0]}%;--y:${edition.sealCenter[1]}%"`:'';
    return `<a class="${onBoard?'md-gem-link':'md-seal-link'}" href="#${world}?lugar=${local}&amp;seccion=sello"${position}>${onBoard?'<span>'+esc(label)+'</span>':esc(label)}</a>`;
  }
  const levels=['I','II','III'];
  function chamberLevels(edition,world,level) {
    return '<nav class="md-strata" aria-label="Etapas de la travesía">'+levels.map((numeral,index)=>{
      const start=1+index*4, id=edition.offset+start;
      return `<a href="${route(world,id)}" data-md-way="level" data-md-id="${id}" aria-label="Etapa ${numeral}, escalas ${start} a ${start+3}"${index===level?' aria-current="true"':''}><span>Etapa ${numeral}</span><small>${number(start)}–${number(start+3)}</small></a>`;
    }).join('')+'</nav>';
  }
  function accessMarkup(edition,item,allowed,completed,status) {
    const extra=window.RetosTemporada?.acceso(item.id,allowed)||'';
    const sample=`<a class="abre-prologo" href="/pareja/?caso=${item.id}">Jugar el prólogo gratis</a>`;
    if(allowed)return `<vd-block-progress><a class="md-cta" data-vd-play="${item.id}" href="#mundos-jugar?id=${item.id}">${completed?'Ver mi desenlace':'Jugar'}</a></vd-block-progress>`+sample+extra;
    if(!status)return sample+`<p class="md-locked-note">Dos escenas para jugar en pareja sin registro. La historia completa forma parte del mes ${item.month} y requiere haber terminado los doce casos ${edition.previous.from}.</p><a class="md-cta md-cta-secondary" href="/suscripcion/">Ver la suscripción</a>`+extra;
    const previous=status.previousReady===false;
    const info=previous
      ? 'Completa los doce casos '+edition.previous.from+'.'+(status?' Tu avance: '+status.previousCompleted+'/12.':'')
      : 'Este bloque todavía no está disponible en tu pase.';
    return sample+`<p class="md-locked-note">${esc(info)}</p>${window.Colecciones?.proximoBloque?.(item.id)||''}<a class="md-cta md-cta-secondary" href="${previous?edition.previous.href:'#planes'}">${previous?edition.previous.back:'Consultar mi pase'}</a>`+extra;
  }
  function refreshAccess(node,edition,item,available,done,status) {
    const box=node.querySelector('.md-access');
    const markup=accessMarkup(edition,item,available,done,status);
    if(box.innerHTML===markup)return;
    const active=box.contains(document.activeElement)?document.activeElement:null;
    const nextFocus=active?.closest('.extra-ficha-link')?'.extra-ficha-link':'a';
    box.innerHTML=markup;
    if(active)box.querySelector(nextFocus)?.focus({preventScroll:true});
  }
  function view(world,options={},embedded=false) {
    const {edition,candidates,item}=boardData(world);
    if (!edition || !item) return '<section class="md-missing"><h1>Colección no disponible</h1><a href="#casos">Volver a los juegos</a></section>';
    const local=item.id-edition.offset, previous=candidates[(local+10)%12], next=candidates[local%12];
    const old=board?.element?.isConnected && board.world===world ? board.element : null;
    const enlarged=old?.querySelector('.md-map-window')?.dataset.zoom==='true';
    const open=old?.querySelector('.md-directory')?.open;
    const editorial=options.admin===true || options.role==='admin' || options.membership?.role==='admin';
    const access=options.seasonAccess||options.membership?.seasonAccess;
    const allowed=new Set(editorial?candidates.map(item=>item.id):access?.availableCases||[]);
    const done=new Set(access?.completed||[]), status=access?.seasons?.find(season=>season.number===edition.number);
    const egypt=world==='necropolis', level=Math.floor((local-1)/4);
    const storySheet=window.Cartelera?.find(x=>x.id===item.id);
    const figureCaption=(egypt?'Etapa '+levels[level]+' · ':'')+edition.station+' '+number(local);
    const focused=new URLSearchParams(location.hash.split('?')[1]||'').get('seccion')==='ficha';
    const heading=focused?'h1':'h2';
    const placeLink=entry=>focused?fileRoute(world,entry.id):route(world,entry.id);
    const catalogLink='/#casos?mundo='+world+'&amp;mes='+(level+1);
    const card=`<article class="md-file" id="md-file" aria-labelledby="md-case-title"><figure><img src="${esc(storySheet?.art||'/escena-'+item.id+'.jpg')}" width="768" height="512" alt="" decoding="async"><figcaption>${esc(figureCaption)}</figcaption></figure><div class="md-file-copy">
        <p class="md-caption">${esc(storySheet?.world||edition.title)}</p><${heading} id="md-case-title" tabindex="-1">${esc(item.title)}</${heading}><p class="md-question">${esc(storySheet?.hook||item.question)}</p>
        <p class="md-facts"><span>2 pantallas</span><span>8 escenas</span><span>Mes ${item.month}</span></p>
        ${'<div class="ser-profiles">'+(storySheet?.roles||item.roles).map((role,i)=>'<span><b>'+('AB'[i])+'</b>'+esc(role)+'</span>').join('')+'</div>'}
        <div class="md-access">${accessMarkup(edition,item,allowed.has(item.id),done.has(item.id),status)}</div>
        ${focused?(window.RetosTemporada?.salaDeAventura(item.id)||'')+(window.Colecciones?.reliquiaDeJuego?.(item.id,access)||''):''}
        
        <details class="md-file-roles"><summary>Antes de empezar</summary>${storySheet?.logline?'<p>'+esc(storySheet.logline)+'</p>':''}<p>Cread una sala y compartid el enlace. Jugad desde dos dispositivos y describid las pistas sin enseñaros las pantallas. Para continuar en pareja, cada persona necesita acceso al caso completo.</p>${!storySheet&&focused&&!allowed.has(item.id)?'<a class="md-demo-link" href="/cinta-87.html?caso='+number(item.id)+'">Probar la demo de La cinta 87 a solas</a>':''}</details>
        ${focused?'':'<button type="button" class="md-back-pin">'+esc(edition.returnLabel)+'</button>'}</div>
        <nav class="md-stepper" aria-label="Recorrer los doce casos"><a href="${placeLink(previous)}" data-md-way="step" data-md-id="${previous.id}" aria-label="Anterior. ${esc(previous.place)}">Anterior</a><span>${number(local)} / 12</span><a href="${placeLink(next)}" data-md-way="step" data-md-id="${next.id}" aria-label="Siguiente. ${esc(next.place)}">Siguiente</a></nav></article>`;
    if(focused){
      return `<section class="md-world md-standalone-file" data-md-world="${world}" data-md-selected="${item.id}" aria-labelledby="md-case-title">
        <nav class="md-catalog-links" aria-label="Volver al territorio"><a href="${catalogLink}">Volver al bloque ${level+1}</a><a data-md-map-return href="${route(world,item.id)}">Situar en el mapa de ${esc(edition.short)}</a></nav>${card}</section>`;
    }
    return `<section class="md-world" data-md-world="${world}" data-md-selected="${item.id}" data-md-editor="${editorial}" ${embedded?'aria-label="'+esc(edition.boardLabel)+'"':'aria-labelledby="md-world-title"'}>
      ${embedded?'':`<header class="md-mast"><div><p class="md-caption">Temporada ${number(edition.number)} · ${esc(edition.genre)}</p><h1 id="md-world-title">${esc(edition.title)}</h1></div><div class="md-mast-end"><p>${esc(edition.intro)}</p><a class="extra-mapa-link" href="/#desafios?mundo=${world}">Ver los retos de aventura</a>${window.RetosTemporada?.puertaSala(world)||''}${world==='umbravia'||egypt?sealLink(edition,world,local):''}</div></header>`}
      <div class="md-atlas"><div class="md-board">
        <div class="md-map-window" data-zoom="${!!enlarged}" role="region" tabindex="0" aria-label="${esc(edition.boardLabel)}"><div class="md-surface">
          <img class="md-map-art" src="${edition.image}" width="1536" height="1024" alt="${esc(edition.imageAlt)}" fetchpriority="high">
          <div class="md-pins"><svg class="md-path" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${edition.positions.map(p=>p.join(',')).join(' ')}"/></svg>${candidates.map(v=>pin(edition,world,v,item.id,allowed.has(v.id),done.has(v.id))).join('')}${edition.sealCenter?sealLink(edition,world,local,true):''}</div></div></div>
        ${egypt?chamberLevels(edition,world,level):''}<div class="md-board-tools"><span class="md-board-status" data-md-progress>${access?candidates.filter(v=>done.has(v.id)).length+' de 12 '+esc(edition.progress):'12 '+esc(edition.count)}</span>${world==='expedicion'?'<button type="button" class="md-roll" aria-describedby="md-roll-note" disabled>Mover el peón</button>':''}<button type="button" class="md-zoom" aria-pressed="${!!enlarged}">${enlarged?'Ver completo':'Ampliar'}</button></div>${world==='expedicion'?'<p id="md-roll-note" class="md-board-note" aria-live="polite"></p>':''}</div>
        ${card}</div>
      ${embedded?'':`<nav class="md-catalog-links" aria-label="Explorar el territorio"><a href="/#casos?mundo=${world}&amp;mes=${level+1}">Ver los juegos de este bloque</a><a href="/#tableros?mundo=${world}">Ver todas las temporadas</a></nav>`}<details class="md-directory"${open?' open':''}><summary>${esc(edition.index)} <span>12</span></summary><ol>${candidates.map(v=>indexEntry(edition,world,v,item.id,allowed.has(v.id),done.has(v.id))).join('')}</ol></details></section>`;
  }
  function center(node,pin) {
    if (!pin || node.scrollWidth<=node.clientWidth+2 && node.scrollHeight<=node.clientHeight+2) return;
    const s=pin.getBoundingClientRect(), bounds=node.getBoundingClientRect();
    if(s.left<bounds.left+8 || s.right>bounds.right-8) node.scrollLeft+=(s.left+s.right-bounds.left-bounds.right)/2;
    if(s.top<bounds.top+8 || s.bottom>bounds.bottom-8) node.scrollTop+=(s.top+s.bottom-bounds.top-bounds.bottom)/2;
  }
  function focusFile(node) {
    const title=node.querySelector('#md-case-title');
    title.focus({preventScroll:true});
    const r=title.getBoundingClientRect();
    if(r.top<88 || r.bottom>window.innerHeight-58) node.querySelector('.md-file').scrollIntoView({block:'start',behavior:'instant'});
  }
  function focusPin(pane,pin) {
    center(pane,pin);
    pin.focus({preventScroll:true});
    pin.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  }
  function keyboard(event) {
    const pin=event.target.closest('.md-pin'),key=event.key;
    if (!pin || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const pins=[...event.currentTarget.querySelectorAll('.md-pin')],at=pins.indexOf(pin);
    const vertical=event.currentTarget.dataset.mdWorld==='necropolis'?4:1;
    const move={ArrowRight:1,ArrowDown:vertical,ArrowLeft:-1,ArrowUp:-vertical};
    let target;
    if (key in move) target=pins[(at+move[key]+pins.length)%pins.length];
    else if(key==='Home')target=pins[0]; else if(key==='End')target=pins.at(-1); else return;
    event.preventDefault();center(event.currentTarget.querySelector('.md-map-window'),target);target.focus({preventScroll:true});
  }
  function mount(world,bridge,access) {
    const node=document.querySelector('.md-world[data-md-world="'+world+'"]');
    if(!node || board?.element===node)return;
    const local={world,element:node};board=local;
    const id=Number(node.dataset.mdSelected),item=story(id),edition=editions[world];
    const pane=node.querySelector('.md-map-window'),selected=node.querySelector('.md-pin[aria-current]');
    const roll=node.querySelector('.md-roll'),note=node.querySelector('#md-roll-note');
    if(!pane){
      if(intent?.hash===location.hash)focusFile(node);
      intent=null;
      node.addEventListener('click',event=>{
        if(event.defaultPrevented||event.button!==0||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
        const link=event.target.closest('a[data-md-way="step"],a[data-md-map-return]');
        if(link)intent={hash:link.hash,level:link.hasAttribute('data-md-map-return')};
      });
      if(bridge?.isSignedIn?.())Promise.resolve(access||bridge.request('/api/valdemar/seasons')).then(data=>{
        if(board!==local||!node.isConnected||!bridge.isSignedIn())return;
        const season=data.seasons?.find(pass=>pass.number===edition.number);
        refreshAccess(node,edition,item,(data.availableCases||[]).includes(id),(data.completed||[]).includes(id),season);
      }).catch(()=>{});
      return;
    }
    const destinations=catalog().filter(entry=>entry.world===world);
    let possible=[];
    function updateRoll(items,message) {
      if(!roll)return;
      possible=items;roll.disabled=items.length===0;
      note.textContent=message;
    }
    const suggestion=intent?.hash===location.hash && intent.roll ? 'Destino sugerido: '+item.place+'. ' : '';
    if(!bridge?.isSignedIn?.())updateRoll(destinations,suggestion+'El peón te lleva a la vista previa de una expedición al azar.');
    else updateRoll([],'Consultando tus expediciones abiertas…');
    node.addEventListener('keydown',keyboard);
    node.addEventListener('click',event=>{
      if(event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || event.button!==0)return;
      if(event.target.closest('.md-roll') && possible.length){
        const others=possible.filter(v=>v.id!==id);
        const pool=others.length?others:possible;
        const pick=pool[Math.floor(Math.random()*pool.length)];
        const dest=route(world,pick.id);
        if(dest===location.hash){note.textContent='Destino sugerido: '+pick.place+'.';focusFile(node);}
        else {intent={hash:dest,roll:true};location.hash=dest;}
        return;
      }
      const zoom=event.target.closest('.md-zoom');
      if(zoom){
        const next=pane.dataset.zoom!=='true';pane.dataset.zoom=String(next);
        zoom.setAttribute('aria-pressed',String(next));zoom.textContent=next?'Ver completo':'Ampliar';
        center(pane,selected);return;
      }
      if(event.target.closest('.md-back-pin')){
        center(pane,selected);selected.focus({preventScroll:true});selected.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});return;
      }
      const link=event.target.closest('a[data-md-id]');
      if(!link)return;
      const level=link.dataset.mdWay==='level';
      if(link.hash===location.hash){event.preventDefault();if(level)focusPin(pane,selected);else focusFile(node);}
      else intent={hash:link.hash,level};
    });
    center(pane,selected);
    if(intent?.hash===location.hash) {if(intent.level)focusPin(pane,selected);else focusFile(node);}
    intent=null;
    if(!bridge?.isSignedIn?.())return;
    (access||bridge.request('/api/valdemar/seasons')).then(data=>{
      if(board!==local || !node.isConnected || !bridge.isSignedIn())return;
      const done=new Set(data.completed || []);
      const available=new Set(data.availableCases || []);
      for(const link of node.querySelectorAll('[data-md-way="pin"],[data-md-way="index"],[data-md-way="step"]')){
        const caseId=Number(link.dataset.mdId),completed=done.has(caseId),allowed=available.has(caseId);
        if(completed)link.dataset.mdComplete='true';
        else delete link.dataset.mdComplete;
        link.dataset.mdAccess=String(allowed);
        if(link.dataset.mdWay==='index')link.querySelector('.md-stop-status').textContent=completed?'Pieza recuperada':allowed?'Disponible para jugar':'Vista previa';
        if(link.dataset.mdWay==='pin')link.setAttribute('aria-label',link.dataset.mdLabel+'. '+(completed?'Pieza recuperada':allowed?'Disponible para jugar':'Vista previa'));
      }
      const count=destinations.filter(v=>done.has(v.id)).length;
      node.querySelector('[data-md-progress]').textContent=count+' de 12 '+edition.progress;
      const status=data.seasons?.find(season=>season.number===edition.number);
      refreshAccess(node,edition,item,available.has(id),done.has(id),status);
      const ready=destinations.filter(v=>available.has(v.id) && !done.has(v.id));
      const exhausted=destinations.some(v=>available.has(v.id));
      updateRoll(ready,ready.length?suggestion+'El peón elige una expedición abierta que aún no has terminado.':exhausted?'Has completado todas tus expediciones abiertas.':'El peón estará disponible al desbloquear esta temporada.');
    }).catch(()=>{if(board===local)updateRoll([],'No se ha podido consultar qué expediciones tienes abiertas.');});
  }
  window.Mundos={view,mount,story,route,nameOf,edition:world=>editions[world]};
})();
