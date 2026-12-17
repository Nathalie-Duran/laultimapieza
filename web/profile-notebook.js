(function (root) {
  'use strict';

  const covers = new Set([
    'cartas-medianoche', 'ultima-funcion', 'archivo-ausencias', 'marea-quieta', 'frecuencia-17',
    'jardin-invierno', 'retrato-prestado', 'mesa-13', 'tren-detenido', 'ciudad-invisible',
    'ultimo-coro', 'ultima-invitacion', 'habitacion-309'
  ]);
  const sessionDate = new Intl.DateTimeFormat('es-ES', {day: 'numeric', month: 'short', year: 'numeric'});
  const notebookCover = '/cuaderno-investigacion.jpg';
  const milestones = [
    [3, 'Una marca compartida'],
    [6, 'La carta de Irene'],
    [9, 'La entrega pendiente'],
    [12, 'Las doce piezas del plano']
  ];
  const entities = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
  const cover = session => covers.has(session?.caseId) ? '/' + session.caseId + '.jpg' : notebookCover;
  const title = (session, stories) => stories.get(session?.caseId)?.title || 'Caso guardado';
  const finished = session => session.status === 'finished';
  const waiting = session => session.status === 'waiting';
  const accessibleLabel = (label, context) => context ? ' aria-label="' + escape(label + ' · ' + context) + '"' : '';
  function link(route, label, primary = true, context = '') {
    return '<a class="button' + (primary ? ' primary' : '') + '" href="#' + route + '"' + accessibleLabel(label, context) + '>' + escape(label) + '</a>';
  }
  const browse = (text, primary = true, context = '') => link('casos', text, primary, context);
  const plans = (primary = true, context = '') => link('planes', 'Ver la suscripción', primary, context);

  function adventure(id, game) {
    const info=id<=12?root.ValdemarCatalog?.get(id):root.Mundos?.story(id);
    if(!info)return null;
    return {id,title:game?.title||info.title,question:game?.checkpoint?.task||info.question,
      image:game?.edition==='legacy'?'/valdemar-art-01.webp':id<=12?info.image:'/escena-'+id+'.jpg',
      route:(id<=12?'valdemar-jugar':'mundos-jugar')+'?id='+id};
  }

  function nextAdventure(games,access,after) {
    if(!Array.isArray(access?.availableCases))return null;
    const earned=new Set(access.completed||[]);
    const open=access.availableCases.filter(id=>Number.isInteger(id)&&id>=1&&id<=48&&!earned.has(id));
    const ongoing=[...games].filter(g=>g.id!==after&&g.available&&!g.finished&&access.availableCases.includes(g.id))
      .sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0)||b.current-a.current||a.id-b.id);
    if(ongoing.length)return adventure(ongoing[0].id,ongoing[0]);
    const candidates=open.filter(id=>id!==after).sort((a,b)=>a-b);
    const next=(after && candidates.find(id=>id>after && Math.ceil(id/12)===Math.ceil(after/12)))||candidates[0];
    return next?adventure(next):null;
  }

  async function pairedGames(games,bridge) {
    if(!games.some(g=>g.mode==='duo'))return games;
    let records;
    try{records=(await bridge.request('/api/partners')).invitations;}catch{return games;}
    const confirmed=new Map((records||[]).filter(p=>p.status==='accepted').map(p=>[p.caseId,p]));
    return games.map(game=>{
      const pair=game.mode==='duo'&&confirmed.get(game.id);
      return pair?{...game,partnerName:pair.partnerName,role:pair.direction==='sent'?'A':'B'}:game;
    });
  }

  function teamLabel(game) {
    if(!game)return '';
    if(game.mode==='solo')return 'En solitario · ambos papeles';
    if(game.mode!=='duo')return '';
    return [game.partnerName?'Con '+game.partnerName:'En pareja',game.role?'Tu papel '+game.role:''].filter(Boolean).join(' · ');
  }

  function meter(value, max, label) {
    return '<progress class="pn-meter" value="'+Math.min(value,max)+'" max="'+max+'" aria-label="'+escape(label)+'"></progress>';
  }

  function folioHero(title, description, reading) {
    return '<header class="pn-folio-hero"><div><h2>'+escape(title)+'</h2><p>'+escape(description)+'</p>'+reading+'</div></header>';
  }

  function collectionPanel(pieces,inventory=[],cases=[],available=[]) {
    const seasons=root.Colecciones?.seasons||[];
    const holdings=cases.map(item=>{
      const game=adventure(item.id);
      const entry=game&&available.includes(item.id)?link(game.route+'&retomar=1','Abrir la aventura',false,game.title):'';
      return '<li><strong>'+escape(game?.title||'Aventura '+item.id)+'</strong><span>'+item.count+(item.count===1?' objeto':' objetos')+'</span>'+entry+'</li>';
    });
    const complete=pieces.filter(count=>count>=12).length;
    const hero=folioHero('Mis reliquias','Cada aventura terminada te da una pieza. Reúne las doce de una temporada para abrir su epílogo.',
      '<strong class="pn-hero-stat">'+complete+' de '+seasons.length+' reliquias completas</strong>');
    const relics=seasons.map((s,i)=>{
      const count=pieces[i]||0;
      return '<li><a href="#'+escape(s.board)+'?seccion=sello">'+(s.art?'<img src="/'+escape(s.art)+'" alt="" loading="lazy">':'')+
        '<div><small>'+escape(s.name)+'</small><strong>'+escape(s.seal)+'</strong><span>'+count+' de 12 piezas</span>'+
        meter(count,12,'Piezas de '+s.seal)+'<b>'+(count>=12?'Ver la reliquia completa':'Ver las piezas')+' <i aria-hidden="true">→</i></b></div></a></li>';
    });
    const stock=inventory.map((count,i)=>count?'<li><strong>'+escape(seasons[i]?.name||'Temporada '+(i+1))+'</strong><span>'+count+
      (count===1?' objeto guardado':' objetos guardados')+'</span></li>':'').join('');
    return '<section class="pn-career pn-folio pn-collection">'+hero+'<ul class="pn-specimens">'+relics.join('')+'</ul>'+
      (inventory.length?'<section class="pn-paper"><h3>Inventario de las aventuras</h3>'+
        (stock?'<ul class="pn-stock">'+stock+'</ul>':'<p>Aún no has guardado objetos. Los que recojas durante una aventura aparecerán aquí.</p>')+'</section>':'')+
      (holdings.length?'<details><summary>Ver los objetos por aventura</summary><p>Abre una aventura para inspeccionar los objetos de tu inventario.</p><ul class="pn-career-grid">'+holdings.join('')+'</ul></details>':'')+'</section>';
  }

  function control(action, id, label, primary, context = '') {
    return '<button class="button' + (primary ? ' primary' : '') + '" type="button" data-action="' + action +
      '" data-id="' + escape(id) + '"' + accessibleLabel(label, context) + '>' + escape(label) + '</button>';
  }

  function sessionState(session) {
    if (finished(session)) return 'Partida terminada';
    if (waiting(session)) return 'A la espera de tu cómplice';
    return session.mode === 'duo' ? 'Investigación en dúo' : 'Investigación en curso';
  }

  function featureCard(image, kicker, heading, description, actions, progress='', objective='') {
    return '<article class="pn-feature" aria-labelledby="pn-feature-title"><div class="pn-cover"><img src="' +
      escape(image || notebookCover) + '" alt="" fetchpriority="high"></div><div class="pn-feature-copy"><p class="pn-kicker">' +
      escape(kicker) + '</p><h2 id="pn-feature-title">' + escape(heading) + '</h2>'+
      (description?'<p>'+escape(description)+'</p>':'')+progress+'<div class="pn-actions">' + actions + '</div>'+
      (objective?'<details class="pn-objective"><summary>Objetivo de la partida</summary><p>'+escape(objective)+'</p></details>':'')+'</div></article>';
  }

  function featured(session, stories, canPlay, mayOpen, userId, online, pieces, detail) {
    const context = detail ? title(session, stories) + ' · ' + detail : '';
    let kicker, heading, description, actions;
    if (!session) {
      kicker = 'Tu cuaderno de investigación';
      heading = pieces || (online && userId) ? 'Elige tu siguiente misterio' : 'Tu primera investigación';
      description = canPlay
        ? 'Elige un caso del catálogo. Puedes seguir las dos pistas a solas o investigar con un cómplice.'
        : 'Probad un caso en dos pantallas o investiga La cinta 87 a solas. Podéis empezar gratis.';
      actions = canPlay ? browse('Elegir un caso') :
        '<a class="button primary" href="/prologos/">Probar en pareja</a><a class="button" href="/cinta-87.html" data-action="preview-open">Jugar a La cinta 87 a solas</a>' + plans(false);
    } else if (!mayOpen(session)) {
      kicker = sessionState(session);
      heading = title(session, stories);
      description = canPlay ? 'Esta partida está guardada. Puedes elegir otro caso disponible en tu catálogo.'
        : 'Tu partida está guardada. Consulta tu acceso para continuarla.';
      actions = canPlay ? browse('Elegir otro caso', true, context) : plans(true, context);
      if (finished(session)) actions += link('archivo', 'Consultar mi archivo', false, context);
    } else if (finished(session)) {
      const story = stories.get(session.caseId);
      const solved = hasResolution(session, story);
      kicker = solved ? 'Misterio resuelto' : 'Historia terminada';
      heading = title(session, stories);
      description = pieces === 12 ? '¡Has reunido las doce piezas! Abre tu plano para resolver la clave del epílogo.'
        : story?.season === 1 && !solved ? '¡Has llegado al desenlace! Revisa el enigma final para recuperar la pieza de este caso.'
        : '¡Has llegado al desenlace! Esta investigación ya forma parte de tu archivo.';
      actions = control('resume', session.id, 'Ver mi desenlace', true, context) +
        (pieces === 12 ? '<a class="button" href="#archivo?seccion=piezas">Ver mis doce piezas</a>' : browse('Explorar los juegos', false));
    } else {
      kicker = sessionState(session);
      heading = title(session, stories);
      if (waiting(session) && session.mode === 'duo' && online && userId && session.ownerId === userId) {
        description = 'Comparte la invitación con la persona que investigará contigo.';
        actions = control('invite', session.id, 'Invitar a mi cómplice', true, context) + control('resume', session.id, 'Abrir la partida', false, context);
      } else {
        description = waiting(session) ? 'Abre la partida para consultar el estado de la invitación.'
          : 'Puedes continuar desde la última decisión guardada.';
        actions = control('resume', session.id, waiting(session) ? 'Abrir la partida' : 'Continuar la investigación', true, context);
      }
    }
    return featureCard(cover(session), detail ? kicker + ' · ' + detail : kicker, heading, description, actions);
  }

  function seasonProgress(pieces, partial) {
    const countLabel = partial ? (pieces ? pieces + ' confirmadas de 12' : 'Recuento por confirmar') : pieces + ' de 12 piezas';
    const next = partial ? null : milestones.find(([at]) => at > pieces)?.[0];
    const labels = milestones.map(([at, name]) => {
      const earned = at <= pieces;
      const state = earned ? 'Conseguido' : partial ? 'Por confirmar' : at === next ? 'Próximo hito' : 'Pendiente';
      return '<li class="' + (earned ? 'is-earned' : at === next ? 'is-next' : 'is-pending') +
        '"><span>' + at + ' piezas</span><strong>' + name + '</strong><small>' + state + '</small></li>';
    }).join('');
    return '<section class="pn-season" aria-labelledby="pn-season-title"><div class="pn-section-heading"><h2 id="pn-season-title">Las piezas de mis partidas</h2><span class="pn-count">' +
      countLabel + '</span></div>' + (partial && !pieces ? '' : '<progress class="pn-meter" aria-label="Piezas recuperadas" max="12" value="' +
      pieces + '">' + pieces + ' de 12</progress>') + (partial ? '<p>Falta confirmar la resolución de alguna partida guardada.</p>' : '') +
      '<p>Cada enigma resuelto en Las doce noches añade una letra al sello.</p>' +
      '<ol class="pn-milestones" aria-label="Hitos de la temporada">' + labels + '</ol><a class="text-link" href="#archivo?seccion=piezas">Ver mis piezas</a></section>';
  }

  function creationTime(session) {
    for (const value of [session.createdAt, session.startedAt]) {
      const time = typeof value === 'number' && value > 0 ? new Date(value).getTime()
        : typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value) ? Date.parse(value) : NaN;
      if (Number.isFinite(time)) return time;
    }
  }

  function sessionDetails(sessions, stories) {
    const groups = new Map(), details = new Map();
    for (const session of sessions) {
      const label = title(session, stories);
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(session);
    }
    for (const group of groups.values()) {
      const runs = group.map(session => ({session, stamp: creationTime(session)}));
      runs.sort((a, b) => (a.stamp ?? Infinity) - (b.stamp ?? Infinity) || String(a.session.id).localeCompare(String(b.session.id)));
      runs.forEach(({session, stamp}, index) => {
        const mode = session.mode === 'solo' ? 'Individual' : session.mode === 'duo' ? 'En dúo' : '';
        const labels = [group.length > 1 ? 'Partida ' + (index + 1) : '', mode];
        if (Array.isArray(session.history)) {
          const done = session.history.length, total = stories.get(session.caseId)?.decisionCount;
          labels.push(Number.isInteger(total) && total > 0 && done <= total ? done + ' de ' + total + ' decisiones'
            : done + (done === 1 ? ' decisión' : ' decisiones'));
        }
        if (stamp !== undefined) labels.push('Iniciada el ' + sessionDate.format(stamp));
        details.set(session.id, labels.filter(Boolean).join(' · '));
      });
    }
    return details;
  }

  function group(rows, name, model, expanded) {
    if (!rows.length) return '';
    const {catalog: stories, mayOpen, details} = model;
    const items = rows.map(session => {
      const label = title(session, stories);
      const detail = details.get(session.id), context = detail ? label + ' · ' + detail : label;
      const canResume = mayOpen(session);
      const state = [sessionState(session), session.caseId==='habitacion-309'?'Caso retirado del catálogo':'', detail, canResume ? '' : 'Requiere acceso'].filter(Boolean).join(' · ');
      const open = canResume ? control('resume', session.id, finished(session) ? 'Ver desenlace' : 'Abrir partida', false, context) : '';
      return '<li class="pn-row"><img class="pn-thumb" src="' + cover(session) +
        '" alt="" loading="lazy"><div class="pn-row-copy"><strong>' + escape(label) + '</strong><small>' +
        escape(state) + '</small></div><div class="pn-row-action">' + open + '</div></li>';
    }).join('');
    return '<details class="pn-group"' + (expanded ? ' open' : '') + '><summary>' + name + ' (' + rows.length +
      ')</summary><ul class="pn-list">' + items + '</ul></details>';
  }

  function hasResolution(session, story) {
    if (story?.season !== 1 || !finished(session) || !story.endings || !Object.hasOwn(story.endings, session.nodeId)) return false;
    const stamp = session.investigation?.solvedAt;
    if (typeof stamp === 'number') return Number.isFinite(stamp) && stamp > 0;
    return typeof stamp === 'string' && /^\d{4}-\d{2}-\d{2}/.test(stamp) && Number.isFinite(Date.parse(stamp));
  }

  function notebookModel({sessions = [], stories = [], canPlay = false, userId, caseAllowed} = {}) {
    const catalog = new Map(stories.map(story => [story.id, story]));
    const owned = sessions.filter(session => session?.id && userId && (session.ownerId === userId ||
      session.members?.some(member => member?.userId === userId)));
    function mayOpen(session) {
      if (!canPlay) return false;
      return typeof caseAllowed !== 'function' || (catalog.has(session.caseId) && caseAllowed(session.caseId));
    }
    return {catalog, owned, mayOpen, canPlay, details: sessionDetails(owned, catalog)};
  }

  function archive(input = {}) {
    const model = notebookModel(input);
    const {owned, canPlay} = model;
    const ongoing = owned.filter(session => !finished(session)), complete = owned.filter(finished);
    const groups = group(ongoing, 'En curso', model, true) + group(complete, 'Terminadas', model, !ongoing.length);
    const firstCase = canPlay ? browse('Elegir un caso') : '<a class="button primary" href="/prologos/">Probar en pareja</a><a class="button" href="/cinta-87.html" data-action="preview-open">Jugar a La cinta 87 a solas</a>';
    const seasons = input.online && input.userId && window.customElements?.get('season-archive');
    const locked=owned.some(session=>!model.mayOpen(session));
    const seasonList = seasons ? '<season-archive'+(owned.length?' data-with-classic':'')+(ongoing.some(model.mayOpen)?' data-classic-ongoing':'')+
      (locked?' data-classic-locked':'')+'></season-archive>' : '';
    const classic = owned.length ? groups :
      seasons ? '' : '<p class="pn-empty">Todavía no tienes partidas guardadas.</p><div class="pn-actions">'+firstCase+'</div>';
    return '<section class="pn-dashboard pn-archive" aria-labelledby="pn-sessions-title"><div class="pn-section-heading"><h1 id="pn-sessions-title">Mis partidas</h1></div>' +
      seasonList + classic + (locked?link('planes','Consultar mi pase',false):'') +
      (input.online && input.userId ? '<button type="button" class="text-button" data-action="join">Unirme con un código de partida</button>' : '') + '</section>';
  }

  const medalCriteria={
    'Primera deducción':'Acierta una deducción final.',
    'El despertar de Valdemar':'Llega al desenlace de la mansión de Valdemar.',
    'Investigación en equipo':'Resuelve una prueba en cooperación.',
    'Especialista en retos':'Supera cuatro retos de aventura.',
    'Colección completa':'Reúne las cuatro reliquias de temporada.',
    'Primera edición resuelta':'Resuelve una edición de los retos extra.'
  };

  function medalCard(item) {
    const earned=item.progress>=item.goal;
    const state=earned?'Conseguida':item.progress?'En curso':'Pendiente';
    const criterion=medalCriteria[item.name]||(item.unit==='minijuegos'?'Resuelve los seis minijuegos de esta sala.':item.unit);
    return '<li class="pn-medal'+(earned?' is-earned':item.progress?' is-started':'')+'"><div class="pn-medal-top"><span class="pn-medal-mark" aria-hidden="true">'+
      (earned?'✓':'✧')+'</span><small>'+state+'</small></div><h4>'+escape(item.name)+'</h4><p>'+escape(criterion)+'</p><div class="pn-medal-progress">'+
      meter(item.progress,item.goal,item.name)+'<span>'+Math.min(item.progress,item.goal)+' / '+item.goal+'</span></div></li>';
  }

  function achievementsPanel(achievements) {
    const count=achievements.filter(item=>item.progress>=item.goal).length;
    function group(title,items) {
      return items.length?'<section class="pn-folio-group"><h3>'+title+'</h3><ul class="pn-medals">'+items.map(medalCard).join('')+'</ul></section>':'';
    }
    return '<section class="pn-career pn-folio pn-honours">'+folioHero('Mis logros','Cada medalla tiene un objetivo. Consulta qué te falta para conseguirla.',
      '<strong class="pn-hero-stat">'+count+' de '+achievements.length+' medallas conseguidas</strong>')+
      group('Aventuras y retos',achievements.filter(item=>item.unit!=='minijuegos'))+
      group('Salas de minijuegos',achievements.filter(item=>item.unit==='minijuegos'))+'</section>';
  }

  function careerPanel(career) {
    const {xp, level, nextLevelXp, skills, rewards} = career;
    const cards = skills.map(skill => '<li><div><strong>' + escape(skill.name) + '</strong><small>' + skill.points +
      (skill.points === 1 ? ' punto' : ' puntos') + '</small></div><p>' + escape(skill.criterion) + '</p></li>');
    const lines = rewards.filter(item=>item.count>0).map(item => '<li><span>' + escape(item.name) + '</span><strong>' +
      item.count + ' × ' + item.unit + ' XP</strong></li>');
    const modes=career.modes;
    const resolved=n=>n+(n===1?' etapa resuelta':' etapas resueltas');
    const statistics=modes?'<section class="pn-paper"><h3>Etapas de la historia</h3><ul class="pn-modes"><li><b>'+modes.solo+
      '</b><span>En solitario</span></li><li><b>'+modes.cooperative+'</b><span>En cooperación</span></li></ul>'+
      (modes.unknown?'<p>'+resolved(modes.unknown)+' en guardados antiguos sin modalidad registrada.</p>':'')+'</section>':'';
    const rooms=career.roomStats;
    const arcade=rooms?.completed?'<p>Salas de minijuegos · '+rooms.completed+' de 24 resueltos. En cooperación · '+rooms.cooperative+'.</p>':'';
    const specializations=Array.isArray(career.specializations)?'<details><summary>Especializaciones</summary><p>Al sumar cinco puntos en una habilidad consigues su especialización.</p>'+
      (career.specializations.length?'<ul>'+career.specializations.map(name=>'<li>'+escape(name)+'</li>').join('')+'</ul>':'')+'</details>':'';
    const hero=folioHero('Mi trayectoria','Ganas puntos de experiencia (XP) al resolver pruebas y completar aventuras.',
      '<strong class="pn-hero-stat">Nivel '+level+(career.rank?' · '+escape(career.rank):'')+'</strong>');
    return '<section class="pn-career pn-folio pn-character">'+hero+'<section class="pn-paper pn-next-level"><h3>Camino al nivel '+(level+1)+'</h3><p>Te faltan <strong>'+
      (nextLevelXp-xp)+' XP</strong> para subir de nivel.</p>'+meter(xp%500,500,'Avance dentro del nivel '+level)+
      '<div class="pn-scale"><span>'+xp+' XP en total</span><span>Meta: '+nextLevelXp+' XP</span></div>'+
      (career.nextRank?'<p>Próximo rango: <strong>'+escape(career.nextRank.name)+'</strong> en el nivel '+career.nextRank.level+'.</p>':'')+
      '<details><summary>Cómo he ganado experiencia</summary>'+
      (lines.length?'<ul class="pn-xp-list">'+lines.join('')+'</ul>':'<p>Tu primera prueba resuelta aparecerá aquí.</p>')+'</details></section>'+
      statistics+arcade+'<section class="pn-paper"><h3>Mis ocho habilidades</h3><ul class="pn-skills">'+cards.join('')+'</ul>'+specializations+'</section></section>';
  }

  if (root.customElements && !root.customElements.get('play-notice-preferences')) {
    root.customElements.define('play-notice-preferences', class extends HTMLElement {
      async connectedCallback() {
        const bridge=root.GameAccountBridge, token=this.token=Symbol();
        const current=()=>this.isConnected && this.token===token && bridge.isSignedIn();
        const api='/api/me/play-notices';
        this.innerHTML='<section class="account-card"><h2>Avisos por correo</h2><p role="status">Cargando tus preferencias…</p></section>';
        const status=this.querySelector('[role=status]');
        try {
          const {preferences}=await bridge.request(api);
          if(!current())return;
          const options={milestones:'Mis aventuras terminadas y las reliquias de mis tableros',
            pairs:'Confirmación cuando los dos elegimos jugar en pareja',
            challenges:'Nuevos retos extra publicados, incluidos los de casos que aún no he abierto',
            reminders:'Un recordatorio tras 14 días sin visitar mi cuenta ni avanzar en mi partida'};
          const form=document.createElement('form');
          form.innerHTML='<fieldset><legend>Qué quiero recibir en mi correo verificado</legend>'+
            Object.entries(options).map(([key,label])=>'<label style="display:block;margin:.7rem 0"><input type="checkbox" name="'+key+'"'+
            (preferences[key]?' checked':'')+'> '+label+'</label>').join('')+
            '</fieldset><button type="submit" class="button">Guardar mis avisos</button>';
          status.textContent='';
          status.before(form);
          form.onsubmit=async event=>{
            event.preventDefault();
            const selected=Object.fromEntries(Object.keys(options).map(key=>[key,form.elements[key].checked]));
            const button=form.querySelector('button'), fieldset=form.querySelector('fieldset');
            button.disabled=fieldset.disabled=true;
            try{
              await bridge.request(api,selected,'PUT');
              if(current())status.textContent='Preferencias guardadas.';
            }catch{
              if(current())status.textContent='No se han guardado los cambios. Vuelve a intentarlo.';
            }finally{ if(current())button.disabled=fieldset.disabled=false; }
          };
        }catch{
          if(!current())return;
          status.textContent='No se han podido leer tus preferencias. ';
          const retry=document.createElement('button');
          retry.textContent='Volver a intentar';retry.className='button';
          retry.onclick=()=>this.connectedCallback();
          status.append(retry);
        }
      }
      disconnectedCallback(){this.token=null;}
    });
  }

  function archiveFindings(entries) {
    const cases = [];
    for (const {caseId, titles} of entries || []) {
      if (!Number.isInteger(caseId) || caseId < 1 || caseId > 48 || !titles?.length) continue;
      const firstBoard = caseId <= 12;
      const story = firstBoard ? root.ValdemarCatalog?.get(caseId) : root.Mundos?.story(caseId);
      const caseTitle = story?.title || 'Caso ' + caseId;
      const route = (firstBoard ? 'valdemar-jugar' : 'mundos-jugar') + '?id=' + caseId;
      cases.push('<li><h3>' + escape(caseTitle) + '</h3><ul>' +
        titles.map(title => '<li>' + escape(title) + '</li>').join('') + '</ul>' +
        link(route, 'Abrir expediente', false, caseTitle) + '</li>');
    }
    return '<section class="pn-career"><h2>Archivo secreto</h2>' + (cases.length
      ? '<p>Hallazgos que has conseguido en tus investigaciones.</p><ul class="pn-career-grid">' + cases.join('') + '</ul>'
      : '<p>Aquí aparecerán los documentos que recuperes con un instrumento, las fichas de misión y las pistas que abras en tus casos disponibles.</p>' +
        link('tableros', 'Explorar los tableros', false)) + '</section>';
  }

  function caseRecap(id,report,games,{inArchive=false,sealNavigation=false}={}) {
    const game=games.find(item=>item.id===id && item.finished);
    const result=report.career?.caseResults?.[id];
    if(!game || !result)return '';
    const seasonIndex=Math.floor((id-1)/12), season=root.Colecciones?.seasons?.[seasonIndex];
    if(!season)return '';
    const pieces=report.career.pieces[seasonIndex], title=adventure(id,game)?.title || game.title || 'Caso '+id;
    const skills=result.skills.map(s=>'<li><span>'+escape(s.name)+'</span> <strong>+'+s.points+'</strong></li>').join('');
    const next=nextAdventure(games,report.access,id),team=teamLabel(game);
    const hotel=id===1&&!inArchive&&!sealNavigation&&report.access?.availableCases?.includes(2)&&!report.access?.completed?.includes(2)
      ? adventure(2) : null;
    const suggested=hotel||next;
    const metric=(value,label)=>'<div><dt>'+escape(label)+'</dt><dd>'+escape(value)+'</dd></div>';
    const keys=Number.isInteger(result.earnedKeys)?metric(result.earnedKeys,'Llaves ganadas en este caso'):'';
    const heading=inArchive?'':'<p class="pn-kicker">'+escape(season.name)+'</p><h2>Aventura completada</h2><p>'+escape(title)+'</p>'+
      (team?'<p>Modalidad guardada · '+escape(team)+'</p>':'');
    return '<section class="pn-recap" aria-label="Resumen de la aventura">'+heading+
      '<dl class="pn-recap-numbers">'+metric(result.xp+' XP','Experiencia de este caso')+metric(pieces+' de 12','Piezas del tablero')+keys+'</dl>'+
      '<p>El primer desenlace aporta '+result.completionXp+' XP, una llave y una pieza de '+escape(season.seal)+'.</p>'+
      (skills?'<details><summary>Habilidades ganadas en esta aventura</summary><ul class="pn-skill-gains">'+skills+'</ul></details>':'')+
      (hotel?.question?'<p>'+escape(hotel.question)+'</p>':'')+
      '<div class="pn-actions">'+(!sealNavigation&&suggested?link(suggested.route,'Continuar con '+suggested.title):'')+
      (sealNavigation?'':link(season.board+'?seccion=sello',pieces===12?'Abrir el sello completo':'Ver mi sello',!next))+
      link('perfil?seccion=trayectoria','Ver mi trayectoria',false)+'</div></section>';
  }

  if(root.customElements && !root.customElements.get('aventura-resumen')){
    root.customElements.define('aventura-resumen',class extends HTMLElement{
      async connectedCallback(){
        const bridge=root.GameAccountBridge,id=Number(this.dataset.case),token=this.token=Symbol();
        if(!bridge?.isSignedIn()||!Number.isInteger(id)||id<1||id>48)return;
        const current=()=>this.isConnected&&this.token===token&&bridge.isSignedIn();
        try{
          const data=await bridge.request('/api/valdemar/partidas');
          if(!current())return;
          const games=await pairedGames(data.games,bridge);
          if(current())this.innerHTML=caseRecap(id,data,games,{sealNavigation:this.dataset.navigation==='seal'});
        }catch{
          if(current())this.innerHTML='<p class="pn-empty">Puedes consultar el resumen desde '+link('archivo','Mis partidas',false)+'.</p>';
        }
      }
      disconnectedCallback(){this.token=null;}
    });
  }

  function keyChallenge(result) {
    const id=result.availableCases?.find(id=>id>1&&!result.wallet.won?.includes(id));
    const next=id&&root.RetosTemporada?.ficha(id);
    if(!next)return '<section class="pn-paper pn-reward"><div><h3>Ganar más llaves</h3><p>Consulta los retos y sus recompensas.</p></div>'+link('desafios','Explorar los retos',true)+'</section>';
    const action=root.RetosTemporada.enlace(id,true);
    return '<section class="pn-paper pn-reward"><div><h3>Ganar más llaves</h3><p>Resuelve <strong>'+escape(next.title)+'</strong> para ganar '+next.prize+
      (next.prize===1?' llave':' llaves')+'.</p></div><a class="button primary" href="'+escape(action.href)+'">Jugar al reto de aventura</a></section>';
  }

  function keyPanel(result) {
    const balance=result.wallet.balance;
    const tips=[
      ['Pista orientativa','lupa','Te señala por dónde empezar.'],
      ['Pista detallada','cuaderno','Te guía en el siguiente paso.'],
      ['Solución explicada','carta','Te muestra la respuesta y su explicación.']
    ];
    const prices=tips.map(([label,art,description],i)=>'<li><img src="/mansion-pista-'+art+'.webp" alt="" loading="lazy"><div><small>'+
      (i===0?'1 llave':(i+1)+' llaves')+'</small><h4>'+label+'</h4><p>'+description+'</p></div></li>');
    return '<section class="pn-career pn-folio pn-wallet">'+folioHero('Mi llavero','Usa las llaves para abrir pistas cuando te atasques en una aventura.',
      '<strong class="pn-hero-stat">'+escape(balance)+(balance===1?' llave disponible':' llaves disponibles')+'</strong>')+
      keyChallenge(result)+'<section class="pn-folio-group"><h3>¿Cuánto cuesta cada pista?</h3><ul class="pn-prices">'+prices.join('')+'</ul></section></section>';
  }

  if (root.customElements && !root.customElements.get('profile-collection')) {
    root.customElements.define('profile-collection', class extends HTMLElement {
      async connectedCallback() {
        const bridge = root.GameAccountBridge;
        const token = this.readToken = Symbol();
        if(!bridge?.isSignedIn())return;
        const keys = this.hasAttribute('data-keys');
        const archive = this.hasAttribute('data-archive');
        const trajectory=this.hasAttribute('data-career'), collection=this.hasAttribute('data-collection');
        const section=archive?'el archivo secreto':keys?'el llavero':trajectory?'la trayectoria':collection?'la colección':'los logros';
        this.textContent = 'Cargando '+section+'…';
        try {
          const result = await bridge.request(keys ? '/api/valdemar/seasons' : '/api/valdemar/partidas');
          if (!this.isConnected || this.readToken !== token || !bridge.isSignedIn()) return;
          if (archive) {
            this.innerHTML = archiveFindings(result.archive);
          } else if(trajectory) {
            this.innerHTML=careerPanel(result.career);
          } else if(collection) {
            this.innerHTML=collectionPanel(result.career.pieces,result.career.inventory,result.career.inventoryCases,result.access?.availableCases);
          } else if (keys) {
            this.innerHTML = keyPanel(result);
            this.querySelector('section').append(root.Keyring.history(result.wallet));
          } else {
            this.innerHTML = achievementsPanel(result.career.achievements);
          }
        } catch {
          if (!this.isConnected || this.readToken !== token || !bridge.isSignedIn()) return;
          this.textContent = 'No se ha podido consultar '+section+'. ';
          const retry = document.createElement('button');
          retry.className = 'button';
          retry.textContent = 'Volver a intentar';
          retry.onclick = () => this.connectedCallback();
          this.append(retry);
        }
      }
      disconnectedCallback() { this.readToken = null; }
    });
  }

  if (root.customElements && !root.customElements.get('notebook-return')) {
    root.customElements.define('notebook-return', class extends HTMLElement {
      async connectedCallback() {
        const bridge = root.GameAccountBridge;
        if (!bridge?.isSignedIn()) return;
        const token = this.readToken = Symbol();
        try {
          const data = await bridge.request('/api/valdemar/partidas');
          if (!this.isConnected || this.readToken !== token || !bridge.isSignedIn() || !Array.isArray(data.games)) return;
          const games=await pairedGames(data.games,bridge),{career,access}=data;
          if(!this.isConnected || this.readToken!==token || !bridge.isSignedIn())return;
          const character = this.closest('.pn-dashboard')?.querySelector('[data-player-career]');
          if (character && career) character.innerHTML = '<div class="pn-overview">'+
            '<section><p class="pn-kicker">Mi personaje</p><h2>'+escape(career.rank||'Mi trayectoria')+'</h2><strong>Nivel '+career.level+' · '+career.xp+' XP</strong>'+
            '<progress class="pn-meter" max="500" value="'+(career.xp%500)+'" aria-label="Avance de nivel"></progress>'+
            '<p>'+Math.max(0,career.nextLevelXp-career.xp)+' XP hasta el nivel '+(career.level+1)+'</p>'+link('perfil?seccion=trayectoria','Ver mis ocho habilidades',false)+'</section>'+
            '<section><p class="pn-kicker">Mi colección</p><h2>'+career.pieces.reduce((sum,n)=>sum+n,0)+' de 48 piezas</h2>'+
            '<p>'+career.pieces.filter(n=>n===12).length+' de 4 reliquias completas</p>'+link('perfil?seccion=coleccion','Ver las piezas por tablero',false)+'</section></div>';
          const latest = root.ExperienceUI.seasonReturn(games);
          let card;
          if (latest && latest.time >= Number(this.dataset.classicTime)) {
            const game=games.find(g=>g.available&&!g.finished&&(latest.href||'').includes('?id='+g.id+'&'));
            const season=game&&root.Colecciones?.seasons?.[Math.floor((game.id-1)/12)]?.name;
            const phase=game&&(game.current<game.total?'Etapa '+(game.current+1)+' de '+game.total:'Deducción final');
            const context=[season,game?.mode==='solo'?'En solitario':teamLabel(game)].filter(Boolean).join(' · ')||latest.detail;
            const progress=phase&&Number.isInteger(game.current)&&Number.isInteger(game.total)&&game.total>0
              ? '<div class="pn-save-progress"><span>'+escape(phase)+'</span><progress class="pn-meter" aria-label="Etapas completadas" max="'+game.total+'" value="'+game.current+'"></progress></div>' : '';
            const action=link(latest.href.slice(1),'Continuar mi partida',true,latest.title)+link('archivo','Mis partidas',false);
            card=featureCard(latest.image,context,latest.title,'',action,progress,game?.checkpoint?.task);
          } else if (!this.hasAttribute('data-classic-resume')) {
            const next=nextAdventure(games,access);
            if(next)card=featureCard(next.image,'Siguiente aventura disponible',next.title,next.question,link(next.route,'Abrir la aventura'));
            else if(games.length && this.hasAttribute('data-without-classic'))card = featureCard(notebookCover, 'Mis partidas', 'Tus investigaciones guardadas',
              'Consulta los casos que has empezado y los desenlaces que has guardado.', link('archivo', 'Ver mis partidas'));
          }
          if (card) {
            const focused = this.contains(document.activeElement);
            this.innerHTML = card;
            if (focused) this.querySelector('.button')?.focus({preventScroll: true});
          }
        } catch {
          if (!this.isConnected || this.readToken !== token || !bridge.isSignedIn()) return;
          const character = this.closest('.pn-dashboard')?.querySelector('[data-player-career]');
          if (character) {
            character.textContent = 'No se ha podido cargar la experiencia de tu personaje. ';
            const retry = document.createElement('button');
            retry.className = 'button';
            retry.textContent = 'Volver a intentar';
            retry.onclick = () => this.connectedCallback();
            character.append(retry);
          }
        }
      }
      disconnectedCallback() { this.readToken = null; }
    });
  }

  function progress(input = {}) {
    const {activeSessionId, pieces, canPlay = false, userId, online = false} = input;
    const model = notebookModel(input);
    const {catalog, owned, mayOpen, details} = model;
    const complete = owned.filter(finished);
    const playable = owned.filter(mayOpen);
    const candidates = playable.length ? playable : owned;
    const showSeasons = online && userId && root.customElements?.get('notebook-return') && root.ExperienceUI?.seasonReturn;
    const recent = showSeasons ? playable.filter(session => !finished(session) && session.caseId !== 'habitacion-309')
      .sort((a, b) => root.ExperienceUI.classicActivity(b) - root.ExperienceUI.classicActivity(a))[0] : null;
    const current = recent || candidates.find(session => !finished(session) && session.id === activeSessionId) ||
      candidates.find(session => !finished(session)) || candidates.find(session => session.id === activeSessionId) || candidates[0];
    const seasonCases = complete.filter(session => catalog.get(session.caseId)?.season === 1);
    const resolved = new Set(seasonCases.filter(session => hasResolution(session, catalog.get(session.caseId))).map(session => session.caseId));
    const partial = !Number.isFinite(pieces) && seasonCases.some(session => !resolved.has(session.caseId));
    const count = Math.min(12, Math.max(0, Number.isFinite(pieces) ? Math.trunc(pieces) : resolved.size));
    const first = featured(current, catalog, canPlay, mayOpen, userId, online, count, details.get(current?.id));
    const opening = showSeasons ? '<notebook-return data-classic-time="' + root.ExperienceUI.classicActivity(recent) +
      '"' + (recent?' data-classic-resume':'') + (owned.length ? '' : ' data-without-classic') + '>' + first + '</notebook-return>' : first;
    return '<div class="pn-dashboard">' +
      opening + (showSeasons ? '<div data-player-career>Cargando mi personaje…</div>' : '') +
      (count || partial ? seasonProgress(count, partial) : '') + '</div>';
  }

  root.PlayerNotebook = {...root.PlayerNotebook, progress, archive, pairedGames,teamLabel,nextAdventure,caseRecap};
})(window);
