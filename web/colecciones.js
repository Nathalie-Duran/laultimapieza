(() => {
  'use strict';
  const seasons = [
    {name:'El club de las coartadas', genre:'Novela negra', route:'casos', board:'mapa', art:'escena-1.jpg', seal:'Rosa de los Doce Rumbos', action:'Desplegar el plano'},
    {name:'La oficina de los martes', genre:'Comedia y ciencia ficción', route:'expedicion', board:'expedicion', art:'escena-13.jpg', seal:'Medallón de Ámbar', action:'Abrir el tablero'},
    {name:'La curva de los ausentes', genre:'Terror de carretera', route:'umbravia', board:'umbravia', art:'escena-25.jpg', seal:'Farol del pueblo', action:'Recorrer el puerto de montaña'},
    {name:'La deuda del monzón', genre:'Romance y aventura', route:'necropolis', board:'necropolis', art:'escena-37.jpg', seal:'Disco del Sol Velado', action:'Trazar la ruta del bergantín'}
  ];
  function catalogRoute(board,month=1) {
    const world=board==='mapa'?'':'mundo='+board;
    return '/#casos'+(world||month>1?'?'+[world,month>1?'mes='+month:''].filter(Boolean).join('&'):'');
  }
  function catalogBoard() {
    const hash=window.location?.hash || '';
    const requested=hash.includes('?')?new URLSearchParams(hash.split('?')[1]).get('mundo'):'';
    return seasons.find(season=>season.board===requested)||seasons[0];
  }
  function menu(route) {
    const listing=route==='casos',current=listing?catalogBoard().board:route;
    return '<nav class="colecciones-nav'+(listing?' colecciones-catalog-nav':'')+'" aria-label="'+(listing?'Filtrar juegos por temporada':'Mapas de las temporadas')+'">'+seasons.map((s,i)=>
      `<a href="${listing?catalogRoute(s.board):'/#'+s.board}"${current===s.board?' aria-current="page"':''}>${listing?'<img src="/'+s.art+'" width="72" height="64" alt="">':''}<small>T0${i+1} · ${s.genre}</small><span>${s.name}</span></a>`
    ).join('')+'</nav>';
  }
  function breadcrumb(route,caseId) {
    const query=new URLSearchParams(window.location?.hash?.split('?')[1]||'');
    const map=seasons.find(item=>item.board===route);
    const playing=['valdemar-jugar','mundos-jugar'].includes(route);
    const season=map||((playing||route==='valdemar')&&seasons[Math.floor((caseId-1)/12)]);
    if(!season)return '';
    let href='/#tableros?mundo='+season.board,label='Mapa de temporadas';
    if(playing&&query.get('seccion')==='reto'){
      href='/#desafios?mundo='+season.board;label='Retos extra';
    }else if(route==='valdemar'&&caseId>=1&&caseId<=4){
      href='/#casos?mes=1';label='Volver al bloque 1';
    }else if(!map||query.get('seccion')==='ficha'){
      const local=map?Number(query.get('lugar')):((caseId-1)%12)+1;
      href=catalogRoute(season.board,Math.ceil(local/4)||1);label='Juegos';
    }
    return '<nav aria-label="Ruta de navegación"><a class="atlas-breadcrumb" href="'+href.replace(/&/g,'&amp;')+'"><span aria-hidden="true">←</span> '+label+'</a></nav>';
  }
  function cards(access) {
    return '<div class="colecciones-cards">'+seasons.map((s,i)=>{
      const pass=access?.seasons?.find(p=>p.number===i+1);
      const count=Number.isInteger(pass?.completed)?Math.max(0,Math.min(12,pass.completed)):0;
      const open = pass?.availableCases?.length || 0;
      const state = !pass ? '' : count===12 ? 'Temporada completada' :
        pass.previousReady===false ? 'Pendiente del desenlace de la temporada anterior' :
        open ? open+' de 12 aventuras disponibles' : 'Pendiente de desbloqueo';
      return `<a class="colecciones-card" data-board="${s.board}" href="/#${s.board}"><img src="/${s.art}" width="1536" height="1024" loading="lazy" decoding="async" alt=""><span><small>Temporada 0${i+1} · ${s.genre}</small><strong>${s.name}</strong><span class="colecciones-seal">${s.seal} · ${pass?count+'/12 piezas':'12 piezas'}</span>${state?'<span class="colecciones-seal">'+state+'</span>':''}<b>${s.action} <i aria-hidden="true">↗</i></b></span></a>`;
    }).join('')+'</div>';
  }
  function discover() {
    return '<section class="colecciones-home" aria-labelledby="colecciones-titulo"><h2 id="colecciones-titulo">Cuatro temporadas para explorar</h2>'+cards(window.ClubAccess?.state?.seasonAccess)+'</section>';
  }
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  function illustratedMap({primary=false,home=false,letter=false}={}) {
    const heading=primary?'h1':'h2';
    const pins=seasons.map((season,i)=>`<a class="universe-pin universe-pin-${i+1}" href="/#${season.board}" aria-label="Explorar ${esc(season.name)}"><span class="universe-pin-light" aria-hidden="true"></span><span><small>${esc(season.genre)}</small><strong>${esc(season.name)}</strong></span></a>`).join('');
    const description=home&&letter
      ?'Cada mundo reúne doce juegos. Al resolver pruebas ganas experiencia y desarrollas las habilidades de tu personaje. Los retos extra te dan llaves para pedir pistas cuando las necesites.'
      :'Elige un destino del mapa para explorar sus doce juegos.';
    return `<section class="universe-front" aria-labelledby="universe-heading"><div class="universe-front-copy">
      <${heading} id="universe-heading">Mapa de temporadas</${heading}><p>${description}</p></div>
      <nav class="universe-chart" aria-label="Explorar las cuatro temporadas"><img src="/atlas-cuatro-mundos.webp" width="1520" height="855" alt="" ${primary?'fetchpriority="high"':'loading="lazy"'}>${pins}</nav>
      ${home?`<div class="universe-front-actions"><a class="universe-progress" href="/#tableros">Ver el recorrido de las cuatro temporadas <span aria-hidden="true">→</span></a>
      ${letter?'<div class="universe-front-first"><span>Especial · Los que cobraron mi muerte</span><h3>Mi más sentido pésame</h3><p>Cada octubre, Inés recibe una postal por su propia muerte. Este año firma su hijo. Inés nunca ha tenido hijos.</p><a class="universe-door" href="/valdemar/01/">Abrir la postal <span aria-hidden="true">→</span></a></div>':''}</div>`:''}</section>`;
  }
  const two = value => String(value).padStart(2,'0');
  const placeHref = (season,local) => '/#'+season.board+'?lugar='+local;
  const fileHref = (season,id) => id<=12 ? window.ValdemarCatalog.path(id) : placeHref(season,(id-1)%12+1)+'&seccion=ficha';
  function proximoBloque(id,membership=window.ClubAccess?.state) {
    const next=membership?.nextUnlock,season=Math.ceil(id/12),block=Math.floor(((id-1)%12)/4)+1;
    if(membership?.renewal?.status!=='active'||!next?.caseIds?.includes(id)||next.season!==season||next.block!==block||
      !Number.isSafeInteger(next.at)||next.at<=Date.now()||next.at!==membership.nextRenewalAt)return '';
    const date=new Date(next.at);
    if(!Number.isFinite(date.getTime()))return '';
    const human=new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Madrid'}).format(date);
    return '<p class="atlas-unlock-date">Bloque '+block+' · Próximo pago previsto el <time datetime="'+date.toISOString()+'">'+human+'</time>. Se abonarán estos cuatro juegos si se confirma la renovación.</p>';
  }
  function reliquiaDeJuego(id,access=window.ClubAccess?.state?.seasonAccess) {
    const number=Math.ceil(id/12),season=seasons[number-1];
    if(!season)return '';
    const pass=access?.seasons?.find(entry=>entry.number===number);
    const count=Number.isInteger(pass?.completed)?' · '+pass.completed+'/12 piezas':'';
    return '<a class="extra-mapa-link atlas-file-relic" href="/#'+season.board+'?seccion=sello">Reliquia · '+esc(season.seal)+count+'</a>';
  }
  function territoryData(index,access) {
    const number=index+1,base=index*12,season=seasons[index];
    const games=(index===0?window.ValdemarCatalog?.items:window.MundosCatalogo)||[];
    const items=games.filter(game=>game.id>base && game.id<=base+12).sort((a,b)=>a.id-b.id);
    const pass=access?.seasons?.find(entry=>entry.number===number);
    const allowed=new Set((pass?.availableCases??access?.availableCases??[]).filter(id=>id>base && id<=base+12));
    const earned=new Set(pass?.seal?.earned ?? (access?.completed||[]).filter(id=>id>base && id<=base+12).map(id=>id-base));
    return {number,base,season,items,pass,allowed,earned};
  }
  function nextStop(data) {
    const {base,number,season,items,pass,allowed,earned}=data;
    const next=items.find(item=>allowed.has(item.id) && !earned.has(item.id-base));
    if(next) return {item:next,label:'Empezar juego',href:window.ValdemarCatalog.playAction(next,false).href};
    if(earned.size===12) return {line:'Has reunido las doce piezas',label:'Leer el epílogo',href:'/#'+season.board+'?seccion=sello'};
    if(pass?.previousReady===false) {
      const previous=seasons[number-2];
      if(previous)return {line:'Completa los doce juegos de la temporada anterior',label:'Volver a '+previous.name,href:'/#tableros?mundo='+previous.board};
    }
    if(pass && allowed.size)return {line:'Has terminado los juegos disponibles',label:'Ver mi suscripción',href:'/#suscripcion'};
    if(items[0])return {item:items[0],sample:true,label:'Descubrir el juego',href:fileHref(season,items[0].id)};
    return {line:season.name,label:'Explorar la temporada',href:catalogRoute(season.board)};
  }
  function feature(season,action) {
    const item=action.item;
    return {
      image:item ? item.image||'/escena-'+item.id+'.jpg' : '/'+season.art,
      place:item&&item.place!==item.title?item.place:'',
      context:item?.id===1?'Especial independiente · Juego 01':item ? season.name+' · Juego '+two((item.id-1)%12+1) : season.genre,
      title:item?.title||season.name,
      story:item?.question||action.line,
      href:action.href,label:action.label
    };
  }
  function featureMarkup(season,action,priority) {
    const f=feature(season,action);
    return `<img class="atlas-cover" src="${esc(f.image)}" alt="" width="900" height="600" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">
      <div class="atlas-selected-copy"><p class="atlas-period">${esc(f.context)}</p><h2>${esc(f.title)}</h2>
      <p class="atlas-story">${esc(f.story)}</p><div class="atlas-choices">${action.sample?`<a class="atlas-trial" href="/pareja/?caso=${action.item.id}">Jugar el prólogo gratis</a>`:'' }<a class="atlas-play" href="${esc(f.href)}">${esc(f.label)}</a></div></div>
      <span class="atlas-location" aria-hidden="true">${esc(f.place)}</span>`;
  }
  function sideStop(data) {
    const {number,season,items,allowed}=data;
    const directory='/#desafios?mundo='+season.board;
    const next=items.find(item=>item.id!==1&&allowed.has(item.id));
    const entry=next&&window.RetosTemporada.ficha(next.id);
    const shortcut=entry?window.RetosTemporada.enlace(next.id,allowed.has(next.id)):null;
    return `<aside class="atlas-side-stop" aria-labelledby="atlas-side-${number}">${window.RetosTemporada.puertaSala(season.board)}<div class="atlas-extra-copy"><h3 id="atlas-side-${number}">Retos de aventura</h3><p>${number===1?'Las once aventuras que siguen a Mi más sentido pésame tienen un reto opcional cada una.':'Cada una de las doce aventuras de '+esc(season.name)+' tiene un reto opcional.'}</p><div class="atlas-extra-actions"><a class="atlas-extra-open" href="${directory}">Ver todos los retos</a>${shortcut?'<a class="atlas-extra-play" href="'+esc(shortcut.href)+'">Jugar a «'+esc(entry.title)+'»</a>':''}</div></div></aside>`;
  }
  function itinerary(data) {
    const {number,base,season,items,pass,allowed,earned}=data;
    const next=items.find(item=>allowed.has(item.id)&&!earned.has(item.id-base));
    return [0,1,2].map(block=>{
      const first=4*block+1;
      const month=(number-1)*3+block+1;
      const pending=next && Math.floor((next.id-base-1)/4)===block;
      const links=items.filter(item=>item.id-base>=first && item.id-base<first+4).map(item=>{
        const local=item.id-base;
        const state=earned.has(local)?'done':allowed.has(item.id)?'open':pass?'closed':'preview';
        const action=allowed.has(item.id)?window.ValdemarCatalog.playAction(item,earned.has(local)):{href:fileHref(season,item.id),label:'Ver ficha'};
        return `<li><a href="${esc(action.href)}" data-atlas-state="${state}" data-atlas-game="${item.id}"><span class="atlas-stop-n" aria-hidden="true">${two(local)}</span><span>${esc(item.title)}<small>${esc(action.label)}</small></span><i aria-hidden="true">›</i></a></li>`;
      }).join('');
      return `<details class="atlas-block" name="atlas-meses-${number}"${pending||(!next&&block===0)?' open':''}><summary><strong>Mes ${month}</strong><span>Juegos ${first}-${first+3}</span></summary>${proximoBloque(base+first)}<ol start="${first}">${links}</ol></details>`;
    }).join('');
  }
  function territoryPanel(data,selected) {
    const {number,season,pass,allowed,earned}=data;
    const sealImage=window.SellosTemporada?.miniature?.(number,[...earned])||'';
    const count=pass?earned.size+'/12 piezas recuperadas':'12 piezas por descubrir';
    const action=nextStop(data),sealHref='/#'+season.board+'?seccion=sello';
    const relic=action.href===sealHref?'div':'a';
    return `<section class="atlas-panel" id="atlas-panel-${number}" role="tabpanel" aria-labelledby="atlas-territory-${number}"${selected?'':' hidden'}>
      <header class="atlas-panel-head" data-atlas-next="${number}">${featureMarkup(season,action,selected)}</header>
      <div class="atlas-directory-head"><h3>Los 12 juegos de la temporada</h3></div>
      <div class="atlas-blocks">${itinerary(data)}</div>
      <details class="atlas-extras atlas-inline-map" data-season-map="${season.board}"><summary>Plano ilustrado de ${esc(season.name)}</summary><div data-map-content></div></details>
      <details class="atlas-extras"><summary>Retos y piezas de la temporada</summary>
      <div class="atlas-direction"><${relic} class="atlas-relic"${relic==='a'?' href="'+sealHref+'"':''}><span class="ss-art atlas-relic-image" aria-hidden="true">${sealImage}</span><span><small>${count}</small><strong>${esc(season.seal)}</strong></span></${relic}>${pass?'<p class="atlas-available">'+allowed.size+'/12 aventuras disponibles</p>':''}</div>
      ${sideStop(data)}</details></section>`;
  }
  function boards(access) {
    const territories=seasons.map((_,index)=>territoryData(index,access));
    const choice=new URLSearchParams(window.location?.hash?.split('?')[1]||'').get('mundo');
    const first=territories.find(data=>data.season.board===choice)||territories.find(data=>data.items.some(item=>data.allowed.has(item.id)&&!data.earned.has(item.id-data.base)))||territories[0];
    const tabs=territories.map(({number,season})=>{
      const active=first.number===number;
      return `<button type="button" class="atlas-territory" id="atlas-territory-${number}" data-atlas-board="${season.board}" role="tab" aria-controls="atlas-panel-${number}" aria-selected="${active}" tabindex="${active?0:-1}"><span><small>${esc(season.genre)}</small><strong>${esc(season.name)}</strong></span></button>`;
    }).join('');
    return `<season-atlas class="colecciones-atlas atlas-universe"><header><h1 id="universe-heading">Mapa de temporadas</h1><p>Explorad las cuatro temporadas y probad los prólogos gratis en dos pantallas. <a href="/suscripcion/">La suscripción</a> incluye cuatro juegos al mes.</p></header><div class="atlas-rail"><p id="atlas-choose">Elige una temporada</p><div class="atlas-territories" role="tablist" aria-labelledby="atlas-choose">${tabs}</div></div>${territories.map(data=>territoryPanel(data,data===first)).join('')}</season-atlas>`;
  }
  if(window.customElements && !window.customElements.get('season-atlas')) {
    window.customElements.define('season-atlas',class extends HTMLElement {
      connectedCallback() {
        if(this.atlasBound)return;
        this.atlasBound=true;
        const tabs=[...this.querySelectorAll('[role="tab"]')];
        const maps=[...this.querySelectorAll('[data-season-map]')];
        const params=new URLSearchParams(window.location.hash.split('?')[1]||'');
        for(const map of maps){
          const world=map.dataset.seasonMap;
          map.addEventListener('toggle',()=>{
            if(map.open){
              if(map.closest('[hidden]'))return;
              if(new URLSearchParams(window.location.hash.split('?')[1]).get('vista')!=='plano'){
                window.history.replaceState(window.history.state,'','/#tableros?mundo='+world+'&vista=plano');
              }
              window.GameAccountBridge?.mountSeasonMap?.(map.querySelector('[data-map-content]'),world);
            }else if(!map.closest('[hidden]')&&new URLSearchParams(window.location.hash.split('?')[1]).get('vista')==='plano'){
              window.history.replaceState(window.history.state,'','/#tableros?mundo='+world);
            }
          });
          if(world===params.get('mundo')&&params.get('vista')==='plano'){
            map.open=true;
            requestAnimationFrame(()=>{if(map.isConnected&&map.open)map.scrollIntoView({block:'start'});});
          }
        }
        const activate=tab=>{
          for(const map of maps){
            map.open=false;
            map.querySelector('[data-map-content]').replaceChildren();
          }
          for(const candidate of tabs){
            const selected=candidate===tab;
            candidate.setAttribute('aria-selected',String(selected));candidate.tabIndex=selected?0:-1;
            this.querySelector('#'+candidate.getAttribute('aria-controls')).hidden=!selected;
          }
          const url=new URL(window.location.href);url.hash='tableros?mundo='+tab.dataset.atlasBoard;
          if(url.href!==window.location.href)window.history.pushState(window.history.state,'',url);
        };
        for(const [index,tab] of tabs.entries()){
          tab.addEventListener('click',()=>activate(tab));
          tab.addEventListener('keydown',event=>{
            const forward=(index+1)%tabs.length,back=(index+tabs.length-1)%tabs.length;
            const to={ArrowRight:forward,ArrowDown:forward,ArrowLeft:back,ArrowUp:back,Home:0,End:tabs.length-1}[event.key];
            if(to==null || event.altKey || event.metaKey || event.ctrlKey)return;
            event.preventDefault();activate(tabs[to]);tabs[to].focus();
          });
        }
        this.showResumableGames();
      }
      async showResumableGames() {
        const bridge=window.GameAccountBridge;
        if(!bridge?.isSignedIn?.())return;
        const player=bridge.playerId?.();
        try {
          const {games}=await bridge.request('/api/valdemar/partidas');
          if(!this.isConnected || !bridge.isSignedIn() || bridge.playerId?.()!==player || !Array.isArray(games))return;
          const records=games.filter(game=>game.available && !game.finished && game.edition!=='legacy' && (game.mode||game.current>0))
            .sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0)||b.current-a.current||a.id-b.id);
          const running=new Map(records.map(game=>[game.id,game]));
          for(const stop of this.querySelectorAll('[data-atlas-game]')){
            const game=running.get(Number(stop.dataset.atlasGame));
            if(!game || stop.dataset.atlasState!=='open')continue;
            stop.dataset.atlasState='playing';
            stop.href=window.ValdemarCatalog.playAction(game,false,[game]).href;
            stop.querySelector('small').textContent='Continuar';
          }
          for(const index of seasons.keys()){
            const game=records.find(game=>Math.ceil(game.id/12)===index+1 && this.querySelector('[data-atlas-game="'+game.id+'"]')?.dataset.atlasState==='playing');
            if(!game)continue;
            const catalog=index===0?window.ValdemarCatalog?.items:window.MundosCatalogo;
            const item=catalog?.find(item=>item.id===game.id);
            if(!item)continue;
            const box=this.querySelector('[data-atlas-next="'+(index+1)+'"]');
            const f=feature(seasons[index],{item,href:window.ValdemarCatalog.playAction(item,false,[game]).href,label:'Continuar partida'});
            box.querySelector('img').src=f.image;
            box.querySelector('.atlas-period').textContent=f.context;
            box.querySelector('h2').textContent=f.title;
            box.querySelector('.atlas-story').textContent=f.story;
            box.querySelector('.atlas-location').textContent=f.place;
            box.querySelector('.atlas-trial')?.remove?.();
            const link=box.querySelector('a');
            link.href=f.href;link.textContent=f.label;
          }
        }catch { /* The itinerary and season access are already available from bootstrap. */ }
      }
    });
  }
  function sala(mundo) {
    const index=seasons.findIndex(season=>season.board===mundo);
    if(index<0)return null;
    const href='/#desafios?seccion=sala&mundo='+mundo;
    if(index===0){
      const ada=window.RetosTemporada.ficha(1);
      return {title:ada.title,photo:ada.photo,intro:'Descifra los sellos y recompón la carta que Ada dejó sobre la mesa.',caseId:1,href,count:6,prize:ada.prize};
    }
    const room=window.SalasMundosCatalogo[index+1];
    return {title:room.title,photo:room.photo,intro:room.intro,caseId:room.caseId,href,count:room.games.length,prize:room.games.reduce((sum,game)=>sum+game.prize,0)};
  }
  function roomReward(room) {
    return room.caseId===1?'6 hallazgos · 1 llave por la deducción final':room.count+' minijuegos · Hasta '+room.prize+' llaves';
  }
  function challengeHub(season,games,available,signed) {
    const room=sala(season.board);
    const index=seasons.indexOf(season);
    const adventures=games.filter(game=>game.id!==1 && Math.floor((game.id-1)/12)===index);
    const first=window.RetosTemporada.ficha(adventures[0].id);
    const choices=seasons.map(item=>'<a data-extra-season href="/#desafios?temporada='+item.board+'"'+(item===season?' aria-current="page"':'')+'>'+
      '<img src="/'+item.art+'" width="56" height="56" alt=""><span>'+esc(item.name)+'</span></a>').join('');
    return '<section class="colecciones-atlas adventure-challenges extras-hall extras-hub">'+
      '<header class="hub-heading"><h1>Retos extra</h1><p class="extras-intro">Resuelve actividades opcionales y gana llaves para pedir pistas en los <a href="/#casos">juegos de temporada</a>.</p></header>'+
      '<nav class="hub-picker" aria-labelledby="hub-choose"><h2 id="hub-choose">Elige una temporada</h2><div>'+choices+'</div></nav>'+
      '<div class="hub-activities"><article class="hub-feature"><img class="hub-scene" src="'+esc(room.photo)+'" width="1040" height="680" alt="" fetchpriority="high">'+
      '<div class="hub-story"><p class="hub-label">Sala de minijuegos</p><h2>'+esc(room.title)+'</h2><p class="hub-intro">'+esc(room.intro)+'</p>'+
      '<p class="hub-reward">'+roomReward(room)+'</p><a class="hub-play" href="'+esc(room.href)+'">'+(available.has(room.caseId)?'Jugar en la sala':'Explorar la sala')+' <span aria-hidden="true">→</span></a></div></article>'+
      '<article class="hub-adventures"><img src="'+esc(first.photo)+'" width="600" height="280" alt=""><div><h2>Retos de aventura</h2>'+
      '<p>Vuelve a una escena y sigue una pista que quedó pendiente. Cada reto se abre con su juego.</p><a href="/#desafios?mundo='+season.board+'">Ver los '+adventures.length+' retos <span aria-hidden="true">→</span></a></div></article></div>'+
      '<div class="hub-footer">'+calendarLink(null,season)+'<div class="hub-access"><p>Al tener acceso al primer juego de una temporada, también se abre su sala.</p><div class="reto-acciones">'+
      (signed?'<a href="/#archivo">Volver a mis partidas</a>':'<a href="/suscripcion/">Ver la suscripción</a><button type="button" data-action="auth-login">Entrar</button>')+
      '</div></div></div><challenge-keyring></challenge-keyring></section>';
  }
  function extraCard(game,open) {
    const ficha=window.RetosTemporada.ficha(game.id);
    const local=(game.id-1)%12+1;
    const link=window.RetosTemporada.enlace(game.id,open);
    const reward=ficha.prize+(ficha.prize===1?' llave':' llaves');
    const action=open?link.label:'Ver ficha del reto';
    return '<li><a class="extras-tile" href="'+esc(link.href)+'" aria-labelledby="extra-title-'+game.id+' extra-action-'+game.id+'">'+
      '<img class="extras-photo" src="'+esc(ficha.photo)+'" width="600" height="360" '+(local>3?'loading="lazy" ':'')+'decoding="async" alt="">'+
      '<div class="extras-tile-body"><h2 id="extra-title-'+game.id+'">'+esc(ficha.title)+'</h2><p class="extras-task">'+esc(ficha.action)+'</p>'+
      '<p class="extras-origin">Se abre con «'+esc(game.title)+'»</p>'+
      '<div class="extras-tile-foot"><span class="extras-prize"'+(open?' data-reto-premio="'+game.id+'"':'')+'>'+reward+'</span>'+
      '<strong id="extra-action-'+game.id+'" class="extras-link-label">'+action+' <span aria-hidden="true">→</span></strong></div></div></a></li>';
  }
  function extraDetail(game,season,open,back,balance) {
    const ficha=window.RetosTemporada.ficha(game.id),local=(game.id-1)%12+1;
    const directory='/#desafios?mundo='+season.board;
    const story=esc(fileHref(season,game.id));
    const play=window.RetosTemporada.enlace(game.id,true);
    const prize=ficha.prize+(ficha.prize===1?' llave':' llaves')+' la primera vez que lo resuelvas';
    return '<section class="colecciones-atlas adventure-challenges extras-hall"><nav class="reto-migas" aria-label="Ruta del reto">'+back+'<a href="'+directory+'">Retos de aventura de '+esc(season.name)+'</a></nav>'+
      '<article class="extras-detail"><img class="extras-photo" src="'+esc(ficha.photo)+'" width="800" height="540" alt="">'+
      '<div><p class="extras-origin">Reto de aventura · '+esc(season.name)+'</p><h1>'+esc(ficha.title)+'</h1><p class="extras-intro">'+esc(ficha.action)+'</p>'+
      '<p class="extras-prize"'+(open?' data-reto-premio="'+game.id+'"':'')+'>'+prize+'</p>'+
      '<p class="extras-unlock">'+(open?'Tienes acceso a la aventura «'+esc(game.title)+'».':'Podrás jugar al reto cuando tengas acceso a «'+esc(game.title)+'».')+'</p>'+
      '<nav class="extras-actions" aria-label="Opciones del reto">'+(open?'<a class="extras-primary" href="'+esc(play.href)+'">Jugar al reto</a>':'<a class="extras-primary" href="/#planes">Ver la suscripción</a>')+'<a href="'+story+'">Ver la aventura</a></nav></div></article>'+balance+'</section>';
  }
  function calendarLink(season,hubSeason) {
    const origin=season?'&amp;mundo='+season.board:hubSeason && hubSeason!==seasons[0]?'&amp;temporada='+hubSeason.board:'';
    return '<a class="extras-calendar" href="/#desafios?seccion=calendario'+origin+'"><img src="/prueba-documento.webp" alt="" width="96" height="96">'+
      '<span><strong>Abrir el calendario <span aria-hidden="true">→</span></strong><small>Reto diario y misión semanal de las cuatro temporadas</small></span></a>';
  }
  function challenges(access) {
    const games=[...window.ValdemarCatalog.items,...window.MundosCatalogo];
    const available=new Set(access?.availableCases||[]);
    const signed=window.GameAccountBridge?.isSignedIn?.()===true;
    const params=new URLSearchParams((window.location?.hash||'').split('?')[1]||'');
    const section=params.get('seccion'),territory=seasons.find(s=>s.board===params.get('mundo'));
    const hubSeason=territory||seasons.find(s=>s.board===params.get('temporada'))||seasons[0];
    const hubHref='/#desafios'+(hubSeason===seasons[0]?'':'?temporada='+hubSeason.board);
    const back='<a class="reto-regreso" href="'+hubHref+'">Todos los retos extra</a>';
    const balance=signed?'<challenge-keyring class="reto-saldo-breve"></challenge-keyring>':'';
    const legacyAda=!section&&params.get('reto')==='1'&&(!params.has('mundo')||territory?.board==='mapa');
    if((section==='sala'&&(!params.has('mundo')||territory))||legacyAda){
      const roomSeason=territory||seasons[0];
      const component=roomSeason.board==='mapa'?'<mansion-arcade></mansion-arcade>':'<sala-temporada mundo="'+roomSeason.board+'"></sala-temporada>';
      return '<section class="colecciones-atlas adventure-challenges reto-local reto-sala"><nav class="reto-migas" aria-label="Ruta de la sala">'+back+'<a href="/#desafios?mundo='+roomSeason.board+'">Retos de aventura de '+esc(roomSeason.name)+'</a></nav>'+component+balance+'</section>';
    }
    if(section==='calendario'){
      const returnLink=territory?'<a class="reto-regreso" href="/#desafios?mundo='+territory.board+'">Volver a los retos de '+esc(territory.name)+'</a>':back;
      return '<section class="colecciones-atlas adventure-challenges reto-local reto-agenda"><nav class="reto-migas" aria-label="Navegación del calendario">'+returnLink+'</nav>'+window.EditorialChallenges.view(true)+balance+'</section>';
    }
    if(territory){
      const index=seasons.indexOf(territory),stops=games.filter(game=>game.id!==1&&Math.floor((game.id-1)/12)===index);
      const selected=stops.find(game=>String(game.id)===params.get('reto'));
      if(selected)return extraDetail(selected,territory,available.has(selected.id),back,balance);
      const room=sala(territory.board);
      const count=stops.filter(game=>available.has(game.id)).length;
      const guidance=signed?'<p class="extras-access">'+(count===0?'Puedes consultar las fichas de todos los retos.':'Puedes jugar '+count+' de '+stops.length+' retos.')+'</p>':'';
      return '<section class="colecciones-atlas adventure-challenges reto-local extras-hall"><nav class="reto-migas" aria-label="Ruta de la temporada">'+back+'<a href="/#tableros?mundo='+territory.board+'">Mapa de '+esc(territory.name)+'</a></nav>'+
        '<header class="extras-season-head"><div><h1>Retos de aventura de '+esc(territory.name)+'</h1><p class="extras-intro">'+stops.length+' pruebas opcionales. Cada reto se abre con la aventura que aparece en su ficha.</p>'+guidance+'</div>'+
        '<nav class="extras-related" aria-label="Otras actividades"><a class="extras-room-link" href="'+esc(room.href)+'"><img src="'+esc(room.photo)+'" alt="" width="96" height="96"><span><strong>Sala de minijuegos</strong><small>'+esc(room.title)+' · '+roomReward(room)+'</small></span></a>'+calendarLink(territory)+'</nav></header>'+
        '<ol class="extras-list" aria-label="Retos por aventura">'+stops.map(game=>extraCard(game,available.has(game.id))).join('')+'</ol>'+balance+'</section>';
    }
    return challengeHub(hubSeason,games,available,signed);
  }
  function seals(access,editorial=false) {
    return '<section class="colecciones-resumen"><h2>'+(editorial?'Temporadas y sellos de la edición':'Mis sellos de temporada')+'</h2><ul>'+seasons.map((s,i)=>{
      const pass=access?.seasons?.find(p=>p.number===i+1);
      return `<li><a href="/#${s.board}?seccion=sello">${s.seal}</a><small>${s.name} · ${editorial?'12 juegos':(pass?.completed||0)+'/12 piezas'}</small></li>`;
    }).join('')+'</ul></section>';
  }
  window.Colecciones=Object.freeze({seasons:Object.freeze(seasons),catalogBoard,catalogRoute,breadcrumb,menu,discover,illustratedMap,boards,seals,challenges,sala,proximoBloque,reliquiaDeJuego});
})();
