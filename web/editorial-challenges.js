(() => {
  'use strict';
  const labels = {draft:'Borrador',published:'Publicado',withdrawn:'Retirado'};
  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const request = (path,input,method) => window.GameAccountBridge.request(path,input,method);
  const canManage = () => window.ClubAccess?.state?.canManage===true;
  const publicPath = '/api/published-challenges', adminPath = '/api/admin/challenges';
  if(typeof customElements!=='undefined' && !customElements.get('challenge-keyring'))customElements.define('challenge-keyring',class extends HTMLElement {
    connectedCallback(){
      this.panel=this.closest('.adventure-challenges');
      this.refresh=()=>this.showWallet();
      this.panel?.addEventListener('mansion-arcade-reward',this.refresh);
      this.panel?.addEventListener('season-room-reward',this.refresh);
      this.panel?.addEventListener('editorial-challenge-solved',this.refresh);
      this.showWallet();
      this.showResume();
    }
    disconnectedCallback(){
      this.panel?.removeEventListener('mansion-arcade-reward',this.refresh);
      this.panel?.removeEventListener('season-room-reward',this.refresh);
      this.panel?.removeEventListener('editorial-challenge-solved',this.refresh);
    }
    async showResume(){
      if(!window.GameAccountBridge?.isSignedIn())return;
      const link=this.panel?.querySelector('.reto-acciones a[href="/#archivo"]');
      if(!link)return;
      try{
        const {games}=await request('/api/valdemar/partidas');
        if(!link.isConnected)return;
        const latest=games.filter(game=>game.available&&!game.finished && Number.isInteger(game.id)&&game.id>=1&&game.id<=48)
          .sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0)||b.current-a.current||a.id-b.id)[0];
        if(!latest)return;
        const title=latest.title || [...(window.ValdemarCatalog?.items||[]),...(window.MundosCatalogo||[])].find(game=>game.id===latest.id)?.title;
        link.href='/#'+(latest.id<=12?'valdemar-jugar':'mundos-jugar')+'?id='+latest.id+'&retomar=1';
        link.textContent=title?'Continuar '+title:'Continuar mi partida';
      }catch{/* The saved-games link remains usable if the latest checkpoint is unavailable. */}
    }
    async showWallet(){
      this.innerHTML='<div><h2>Mis llaves</h2></div>';
      if(!window.GameAccountBridge?.isSignedIn()){
        this.firstElementChild.insertAdjacentHTML('beforeend','<p>Entra para consultar las llaves que tienes en cada temporada.</p>');
        return;
      }
      const status=document.createElement('p');
      status.setAttribute('role','status');
      status.textContent='Consultando saldo…';
      this.append(status);
      try{
        const {wallet}=await request('/api/valdemar/seasons');
        if(!status.isConnected || !wallet)return;
        const id=Number(this.dataset.caseId);
        status.textContent='';
        const balances=document.createElement('div');balances.className='kr-hub';
        balances.innerHTML=id?window.Keyring.seasonWallet(wallet,id):window.Keyring.summary(wallet);
        const more=document.createElement('a');
        more.href='/#perfil?seccion=llaves';more.textContent='Ver mi llavero e historial';
        balances.append(more);
        this.append(balances);
        const won=new Set(wallet.won);
        for(const label of this.panel.querySelectorAll('[data-reto-premio]')){
          if(won.has(Number(label.dataset.retoPremio)))label.textContent='Premio recibido';
        }
      }catch{if(status.isConnected)status.textContent='El saldo se mostrará cuando recuperes la conexión.';}
    }
  });
  const monthPath='/api/calendar-challenges?month=';
  const dateFormat=options=>new Intl.DateTimeFormat('es-ES',{timeZone:'UTC',...options});
  const monthName=dateFormat({month:'long',year:'numeric'});
  const fullDay=dateFormat({weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const shortDay=dateFormat({day:'numeric',month:'short'});
  const weekDays=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
  const calendarStates={
    upcoming:['○','Próximo'],available:['●','Disponible'],started:['◐','En curso'],
    completed:['✓','Completado'],closed:['–','Cerrado'],locked:['⊘','Sin acceso']
  };
  const editionKinds=[['daily','Desafío diario'],['weekly','Misión semanal'],['event','Evento especial']];
  function seasonOfPrize(item){
    const number=item.rewardSeason||Math.ceil((item.caseId||1)/12);
    return window.Colecciones?.seasons?.[number-1]?.name||(number===1?'Código Valdemar':'Temporada '+number);
  }
  const dateOf=iso=>new Date(iso+'T12:00:00Z');
  const isoDay=date=>date.toISOString().slice(0,10);

  function shiftMonth(month,direction){
    const date=dateOf(month+'-01');
    date.setUTCMonth(date.getUTCMonth()+direction);
    return isoDay(date).slice(0,7);
  }
  function dayButtons(model,selected){
    const blanks=(dateOf(model.month+'-01').getUTCDay()+6)%7;
    let cells='<span aria-hidden="true"></span>'.repeat(blanks);
    for(const day of model.days){
      const state=calendarStates[day.daily?.state], monday=dateOf(day.date).getUTCDay()===1;
      const description=editionKinds.filter(([key])=>day[key]).map(([key,label])=>label+', '+(calendarStates[day[key].state]?.[1]||'')).join('. ');
      const awardDay=editionKinds.some(([key])=>day[key]?.completedOn===day.date);
      const markers=(awardDay&&day.daily?.completedOn!==day.date?'<span class="cal-earned" title="Prueba completada ese día">✓</span>':'')+(day.weekly&&monday?'<span class="cal-weekmark" title="Misión semanal">◆</span>':'')+
        (day.event?'<span class="cal-eventmark" title="Evento especial">★</span>':'');
      cells+='<button type="button" class="cal-date" data-date="'+esc(day.date)+'" data-state="'+esc(day.daily?.state||'empty')+'" '+
        'aria-label="'+esc(fullDay.format(dateOf(day.date))+'. '+description)+'" aria-pressed="'+(day.date===selected)+'" '+
        (day.date===model.today?'aria-current="date" ':'')+'tabindex="'+(day.date===selected?'0':'-1')+'">'+
        '<span class="cal-number">'+Number(day.date.slice(8))+'</span><span aria-hidden="true" class="cal-marks">'+markers+
        (state?'<span class="cal-daily-mark">'+state[0]+'</span>':'')+'</span></button>';
    }
    return cells;
  }
  function dateEditions(day){
    const heading='<h3>'+esc(fullDay.format(dateOf(day.date)))+'</h3>';
    const entries=editionKinds.filter(([key])=>day[key]).map(([key,label])=>{
      const item=day[key], state=calendarStates[item.state];
      const windowCaption=key==='daily'?'':shortDay.format(dateOf(item.startsOn))+' – '+shortDay.format(dateOf(item.endsOn));
      const progress=item.total>1?Number(item.completed)+' de '+Number(item.total)+' pruebas':'';
      const meter=item.total>1?'<progress class="cal-steps" value="'+Number(item.completed)+'" max="'+Number(item.total)+'" aria-label="Pruebas resueltas"></progress>':'';
      const open=item.playable&&item.state!=='locked'&&item.state!=='upcoming';
      const verb=item.state==='completed'?'Repasar':item.state==='started'?'Continuar':'Jugar';
      const finishedDate=item.completedOn?'Completado el '+shortDay.format(dateOf(item.completedOn)):'';
      const prize=item.earned>0?item.earned+(item.earned===1?' llave ganada':' llaves ganadas'):item.prize+(item.prize===1?' llave':' llaves');
      const remaining=open&&!item.score?.solved&&item.score?.skill && Number.isInteger(item.score.available)?
        'Prueba de '+item.score.skill+' · '+item.score.available+' de '+item.score.max+' puntos disponibles':'';
      const facts=[windowCaption,progress,finishedDate,prize+' para '+seasonOfPrize(item),editionScore(item),remaining].filter(Boolean);
      return '<article class="cal-edition" data-kind="'+key+'"><div class="cal-edition-top"><strong>'+label+'</strong>'+
        (state?'<span class="cal-state" data-state="'+esc(item.state)+'">'+state[0]+' '+state[1]+'</span>':'')+'</div>'+
        '<h4>'+esc(item.title)+'</h4>'+meter+'<p>'+esc(facts.join(' · '))+'</p>'+
        (open?'<button class="button" type="button" data-open-edition="'+esc(item.id)+'" aria-label="'+esc(verb+' · '+item.title)+'">'+verb+'</button>':'')+'</article>';
    });
    return heading+(entries.join('')||'<p>No hay pruebas programadas para esta fecha.</p>');
  }
  function editionScore(item){
    if(!Number.isInteger(item.trialPoints)||!(item.solved||item.completed||item.index||item.trialPoints>0))return '';
    if(item.trialPoints===0 && item.score?.legacy)return 'Puntuación histórica sin registrar';
    return item.trialPoints+(item.trialPoints===1?' punto de habilidad registrado':' puntos de habilidad registrados');
  }
  function monthShell(){
    return '<section class="cal-personal" data-personal-calendar aria-label="Mi calendario mensual">'+
      '<div class="cal-toolbar"><header><h3 data-month-title>Mi calendario</h3><p data-month-total></p></header><div aria-label="Cambiar de mes">'+
      '<button type="button" data-month-nav="prev" aria-label="Mes anterior">‹</button><button type="button" data-month-nav="today">Hoy</button>'+
      '<button type="button" data-month-nav="next" aria-label="Mes siguiente">›</button></div></div>'+
      '<p class="cal-message" role="status" aria-live="polite" data-month-status></p>'+
      '<button type="button" class="button" data-month-retry hidden>Volver a cargar el mes</button>'+
      '<div class="cal-layout" data-month-layout hidden><div class="cal-planner">'+
      '<div class="cal-weekdays" aria-hidden="true">'+weekDays.map(d=>'<span>'+d.slice(0,2)+'</span>').join('')+'</div>'+
      '<div class="cal-days" role="group" aria-label="Elige una fecha" data-month-days></div>'+
      '<ul class="cal-key" aria-label="Leyenda del calendario">'+Object.entries(calendarStates).map(([key,[glyph,label]])=>
        '<li><i aria-hidden="true" data-state="'+key+'">'+glyph+'</i>'+label+'</li>').join('')+
      '<li><i aria-hidden="true">◆</i>Inicio de misión semanal</li><li><i aria-hidden="true">★</i>Evento</li></ul></div>'+
      '<section class="cal-day-info" aria-label="Pruebas del día" data-day-info></section></div></section>';
  }

  function personalCalendar(panel){
    const root=panel.querySelector('[data-personal-calendar]');
    if(!root)return null;
    if(root.calendarController)return root.calendarController;
    const status=root.querySelector('[data-month-status]'),layout=root.querySelector('[data-month-layout]');
    const days=root.querySelector('[data-month-days]'),info=root.querySelector('[data-day-info]');
    const retry=root.querySelector('[data-month-retry]'),title=root.querySelector('[data-month-title]');
    let model=null,selected='',requested='current',serial=0;
    function select(date,focus){
      const day=model.days.find(entry=>entry.date===date);
      if(!day)return;
      selected=date;
      days.innerHTML=dayButtons(model,selected);
      info.innerHTML=dateEditions(day);
      const visibleIds=new Set(editionKinds.filter(([k])=>day[k]?.playable).map(([k])=>day[k].id));
      for(const form of panel.querySelectorAll('form[data-challenge]')){
        const card=form.closest('details');
        if(!visibleIds.has(form.dataset.challenge)){card.open=false;card.hidden=true;}
      }
      if(focus)days.querySelector('[aria-pressed="true"]').focus();
    }
    async function load(month,preferred,focusDay=false){
      const turn=++serial;
      requested=month;
      retry.hidden=true;
      root.setAttribute('aria-busy','true');
      status.textContent='Cargando el mes…';
      try{
        const next=await request(monthPath+encodeURIComponent(month));
        if(turn!==serial||!root.isConnected)return;
        model=next;
        title.textContent=monthName.format(dateOf(model.month+'-01'));
        const earned=new Map();
        for(const day of model.days)for(const [kind] of editionKinds){
          const edition=day[kind];
          if(edition?.completedOn?.startsWith(model.month))earned.set(edition.id,edition.earned||0);
        }
        const keys=[...earned.values()].reduce((sum,value)=>sum+value,0);
        root.querySelector('[data-month-total]').textContent=earned.size?
          earned.size+(earned.size===1?' reto completado':' retos completados')+' · '+keys+(keys===1?' llave ganada':' llaves ganadas'):'';
        if(!model.eligible&&!model.days.some(d=>editionKinds.some(([k])=>d[k]?.completed||d[k]?.earned))){
          status.textContent='Para jugar necesitas acceso a «El secreto de los dos mundos».';
        }else status.textContent='';
        const target=model.days.some(d=>d.date===preferred)?preferred:model.today.startsWith(model.month)?model.today:model.days[0].date;
        select(target,focusDay||days.contains(document.activeElement));
        layout.hidden=false;
      }catch(error){
        if(turn!==serial||!root.isConnected)return;
        status.textContent='No se ha podido cargar tu calendario. Vuelve a intentarlo.';
        retry.hidden=false;
      }finally{if(turn===serial)root.setAttribute('aria-busy','false');}
    }
    root.addEventListener('click',event=>{
      const control=event.target.closest('button');
      if(!control)return;
      if(control===retry){load(requested,selected);return;}
      if(control.dataset.monthNav){
        const step=control.dataset.monthNav;
        if(step==='today')load('current');
        else if(model)load(shiftMonth(requested==='current'?model.month:requested,step==='next'?1:-1));
      }else if(control.dataset.date&&model)select(control.dataset.date,true);
      else if(control.dataset.openEdition){
        const list=panel.querySelector('[data-challenges]');
        const form=[...list.querySelectorAll('form[data-challenge]')].find(f=>f.dataset.challenge===control.dataset.openEdition);
        if(!form){
          status.textContent='Actualizando las pruebas disponibles…';
          delete panel.dataset.bound;
          mountPanel('calendar-challenges','/api/calendar-challenges',true);
          return;
        }
        for(const card of list.querySelectorAll('details.account-card'))card.hidden=card!==form.closest('details');
        const card=form.closest('details');
        card.hidden=false;card.open=true;card.querySelector('summary').focus();
      }
    });
    root.addEventListener('keydown',event=>{
      const cell=event.target.closest('[data-date]');
      if(!cell||!model)return;
      const date=dateOf(cell.dataset.date),weekday=(date.getUTCDay()+6)%7;
      const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-weekday,End:6-weekday}[event.key];
      if(step===undefined)return;
      event.preventDefault();
      date.setUTCDate(date.getUTCDate()+step);
      const target=isoDay(date);
      if(target.slice(0,7)===model.month)select(target,true);
      else load(target.slice(0,7),target,true);
    });
    root.calendarController={load,ready:()=>!!model,refresh:()=>load(requested,selected)};
    return root.calendarController;
  }

  function view(standalone=false) {
    const heading=standalone?'<h1>Calendario de retos</h1>':'<h2>Calendario de retos</h2>';
    const signed=window.GameAccountBridge?.isSignedIn?.()===true;
    const guestActions='<div class="calendar-access"><a class="button primary" href="/#planes">Ver la suscripción</a><button type="button" class="text-link" data-action="auth-login">Ya tengo acceso · Entrar</button></div>';
    const published='<section class="account-card" id="published-challenges"><h2>Retos de la edición</h2><p role="status" aria-live="polite"></p><div data-challenges></div></section>';
    return '<section class="account-card reto-calendario" id="calendar-challenges">'+heading+
      (signed?'<p>Elige un día para ver tus pruebas. Las llaves del calendario sirven para pedir pistas en Código Valdemar. Horario de Madrid.</p>'+monthShell():
        '<p>Entra en tu cuenta para ver tu calendario. Para jugar necesitas acceso a «El secreto de los dos mundos». Las llaves que ganes aquí sirven para pedir pistas en Código Valdemar.</p>'+
        '<ul class="reto-periodos"><li><strong>Desafío diario</strong><span>Una prueba · 1 llave</span></li><li><strong>Misión semanal</strong><span>Tres pruebas · 2 llaves</span></li></ul>'+guestActions)+
      '<p role="status" data-list-status aria-live="polite"></p><div data-challenges></div></section>'+
      (signed||!standalone?published:'');
  }
  function question(item,withMesa) {
    const legend=withMesa?'Opciones de respuesta':'Prueba '+(item.index+1)+' de '+item.total+' · '+(item.objective||item.prompt);
    const materials=item.materials?.length?`<section class="calendar-evidence"><h3>Pruebas de la mesa</h3><div>${item.materials.map(material=>
      '<details><summary><img src="'+esc(material.photo)+'" alt="" width="96" height="72"><span>'+esc(material.label)+'</span></summary><p>'+esc(material.text)+'</p></details>'
    ).join('')}</div></section>`:'';
    return `${materials}<fieldset${withMesa?' aria-describedby="reto-objetivo-'+esc(item.id)+'"':''}><legend>${esc(legend)}</legend>
      ${item.options.map((opt,index)=>`<label class="field"><span><input name="option" type="radio" value="${index}" required> ${esc(opt)}</span></label>`).join('')}</fieldset>
      <button type="submit" class="button primary">Comprobar respuesta</button>`;
  }
  function prizeCaption(item){
    const amount=item.earned??item.prize??1;
    return ' · '+amount+(amount===1?' llave':' llaves')+' para '+seasonOfPrize(item)+(item.earned?' · Premio recibido':' por la primera resolución');
  }
  function challengeCard(item,calendar) {
    const edition=calendar?scheduleKinds[item.schedule.kind]+' · ':'';
    const kind={simple:'Reto sencillo',advanced:'Reto avanzado',mission:'Misión secreta'}[item.rewardType]||'Reto sencillo';
    const provenance=calendar?'':kind+' · Temporada '+Math.ceil(item.caseId/12)+' · Caso '+((item.caseId-1)%12+1)+' · ';
    return `<details class="account-card" name="reto-en-juego"><summary>${esc(edition+item.title)}<span data-challenge-payout>${esc(prizeCaption(item))}</span><span data-reto-progreso></span></summary>
      <p>${esc(provenance)}${item.total} ${item.total===1?'prueba':'pruebas'}${scheduleCaption(item.schedule,calendar)}</p><div data-mesa-reto></div>
      <form data-challenge="${esc(item.id)}"><p role="status" aria-live="polite"></p><div data-trial-score></div><div data-question></div></form>
      <button type="button" class="text-link" data-repasar hidden>Repasar la última prueba</button></details>`;
  }
  function bindChallenge(details,item,path,reload,onProgress) {
    const form=details.querySelector('form'),fields=form.querySelector('[data-question]');
    const feedback=form.querySelector('[role=status]'),review=details.querySelector('[data-repasar]'),summary=details.querySelector('summary');
    const saved=summary.querySelector('[data-reto-progreso]');
    const host=details.querySelector('[data-mesa-reto]');
    const scoreSlot=form.querySelector('[data-trial-score]');
    let mesa=null,busy=false,reviewing=false,note='';
    function focusOptions(){(fields.querySelector('input:checked')||fields.querySelector('input'))?.focus();}
    function focusEvidence(){const first=fields.querySelector('.calendar-evidence summary');if(first)first.focus();else focusOptions();}
    function renderBoard(){
      const budget=window.MesaDeJuego?.trialScore?.(item.score);
      const done=item.solved&&!reviewing;
      if(scoreSlot){
        if(budget && done && item.total>1){
          const label=document.createElement('p');label.textContent='Puntuación de la última prueba';
          scoreSlot.replaceChildren(label,budget);
        }else scoreSlot.replaceChildren(...(budget?[budget]:[]));
      }
      if(!mesa){
        feedback.textContent=note||(done?'Reto completado. El premio ya figura en tu llavero.':'');
        return;
      }
      const count=item.total===1?'prueba resuelta':'pruebas resueltas';
      mesa.update({family:'reto',title:item.title,progress:done?item.total+' de '+item.total+' '+count:(reviewing?'Repaso · ':'')+'Prueba '+(item.index+1)+' de '+item.total,
        objective:done?'':(item.objective||item.prompt),result:note||(done?'Reto completado. El premio ya figura en tu llavero.':''),
        help:{context:'reto',text:done?'Ya completaste esta edición. Puedes consultar de nuevo la última pregunta.':item.materials?'Abre las dos pruebas de la mesa y compara sus datos. Marca una opción y pulsa «Comprobar respuesta».':'Lee toda la pregunta, marca una de las opciones y pulsa «Comprobar respuesta».',
          steps:item.total>1?['Las pruebas se abren en orden.','Un acierto guarda el paso y muestra la pregunta siguiente.','Si fallas, puedes volver a responder la misma pregunta.']:['Marca una opción y comprueba tu decisión.','Si fallas, puedes elegir otra respuesta.']},
        next:done?{label:'Elegir otro reto',run(){details.open=false;summary.focus();}}:item.materials?{label:'Examinar las pruebas',run:focusEvidence}:{label:'Ir a las respuestas',run:focusOptions}});
    }
    function paintQuestion(){
      const done=item.solved&&!reviewing;
      const payout=summary.querySelector('[data-challenge-payout]');
      if(payout)payout.textContent=prizeCaption(item);
      const progress=item.solved?' · Resuelto':item.index?' · Guardado '+item.index+' de '+item.total:'';
      const points=editionScore(item);
      saved.textContent=progress+(points?' · '+points:'');
      review.hidden=!done;fields.hidden=done;
      fields.innerHTML=done?'':question(item,!!mesa);
      renderBoard();
    }
    function enter(){
      if(!details.open||mesa||!window.MesaDeJuego)return;
      mesa=window.MesaDeJuego.mount(host,{family:'reto',title:item.title});
      const goal=host.querySelector('.mj-goal');
      if(goal)goal.id='reto-objetivo-'+item.id;
      feedback.hidden=true;paintQuestion();
    }
    paintQuestion();details.addEventListener('toggle',enter);
    if(details.open)enter();
    review.addEventListener('click',()=>{
      reviewing=true;note='Puedes repasar esta pregunta. El premio ya está registrado.';paintQuestion();focusEvidence();
    });
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      const chosen=fields.querySelector('input:checked');
      if(!chosen||busy||item.solved&&!reviewing)return;
      busy=true;
      const button=fields.querySelector('button[type="submit"]');
      button.disabled=true;
      try {
        const result=await request(path,{id:item.id,revision:item.revision,index:item.index,option:Number(chosen.value)},'POST');
        if(!form.isConnected)return;
        onProgress?.();
        const receipt=window.MesaDeJuego?.trialFeedback?.(result.score,result.correct);
        if(!result.correct){
          if(result.score)item.score=result.score;
          note=['Esa opción no encaja. Revisa la pregunta y elige otra respuesta.',receipt].filter(Boolean).join(' ');
          renderBoard();focusOptions();return;
        }
        const wasSolved=item.solved;
        item=result.next;reviewing=false;note=[result.explanation||'Respuesta correcta.',receipt].filter(Boolean).join(' ');
        if(item.solved){
          if(!wasSolved){
            details.dispatchEvent(new CustomEvent('editorial-challenge-solved',{bubbles:true}));
          }
          note+=' Reto completado. El premio ya figura en tu llavero.';
        }
        paintQuestion();
        if(item.solved)(host.querySelector('.mj-next')||review).focus();else focusEvidence();
      }catch(error){
        if(!form.isConnected)return;
        if(error.status===404||error.status===409)await reload();
        else{
          if(error.trialScore)item.score=error.trialScore;
          note=[error.message||'No se ha podido comprobar la respuesta. Vuelve a intentarlo.',
            window.MesaDeJuego?.trialFeedback?.(error.trialScore,false)].filter(Boolean).join(' ');
          renderBoard();
        }
      }finally{
        busy=false;if(button.isConnected)button.disabled=false;
      }
    });
  }
  async function mount() {
    await Promise.all([mountPanel('published-challenges',publicPath,false),mountPanel('calendar-challenges','/api/calendar-challenges',true)]);
  }
  async function mountPanel(panelId,path,calendar) {
    const panel=document.getElementById(panelId);
    if (!panel || panel.dataset.bound) return;
    panel.dataset.bound='1';
    const status=panel.querySelector('[data-list-status]')||panel.querySelector('[role=status]'), list=panel.querySelector('[data-challenges]');
    if (!window.GameAccountBridge?.isSignedIn()) {
      if(!calendar)status.textContent='Inicia sesión para consultar los retos de tus juegos.';
      return;
    }
    const agenda=calendar?personalCalendar(panel):null;
    const monthReady=agenda?.refresh();
    status.textContent=calendar?'Cargando las pruebas disponibles…':'Buscando retos del equipo editorial…';
    try {
      const {items}=await request(path);
      if (!panel.isConnected) return;
      if(!calendar&&!items.length){panel.hidden=true;return;}
      status.textContent=calendar&&!items.length?'Tu cuenta todavía no tiene acceso a las pruebas del calendario.':'';
      if(calendar&&!items.length){
        list.innerHTML='<div class="calendar-access"><a class="button primary" href="/#planes">Ver la suscripción</a><a class="text-link" href="/#perfil">Consultar mi cuenta</a></div>';
        return;
      }
      list.innerHTML=items.map(item=>challengeCard(item,calendar)).join('');
      const cards=list.querySelectorAll('details.account-card').length?list.querySelectorAll('details.account-card'):list.querySelectorAll('details');
      items.forEach((item,index)=>bindChallenge(cards[index],item,path,async()=>{
        delete panel.dataset.bound;
        await mountPanel(panelId,path,calendar);
        if(!panel.isConnected)return;
        status.textContent='Esta edición ha cambiado. Consulta la lista actualizada.';
        const refreshed=[...list.querySelectorAll('form[data-challenge]')].find(form=>form.dataset.challenge===item.id)?.closest('details');
        const destination=refreshed?.querySelector('summary')||list.querySelector('summary')||status;
        if(refreshed)refreshed.hidden=false;
        if(destination===status)status.tabIndex=-1;
        destination.focus();
      },agenda?.refresh));
      await monthReady;
      if(agenda?.ready())for(const card of cards)if(!card.open)card.hidden=true;
    } catch(error) {
      if(!panel.isConnected)return;
      status.textContent=error.message||'No se pudieron cargar los retos.';
      list.innerHTML='<button type="button" class="button">Reintentar</button>';
      list.querySelector('button').onclick=()=>{delete panel.dataset.bound;list.replaceChildren();mountPanel(panelId,path,calendar);};
    }
  }
  const scheduleKinds={always:'Permanente',daily:'Desafío diario',weekly:'Misión semanal',event:'Evento especial'};
  function scheduleFields(schedule={}) {
    const current=schedule||{},kind=current.kind||'always';
    return `<challenge-window><fieldset><legend>Calendario de publicación</legend>
      <label>Tipo de edición<select name="scheduleKind">${Object.entries(scheduleKinds).map(([value,label])=>`<option value="${value}" ${kind===value?'selected':''}>${label}</option>`).join('')}</select></label>
      <label data-start>Primer día de juego<input type="date" name="scheduleStart" value="${esc(current.startsOn)}"></label>
      <label data-end>Último día incluido<input type="date" name="scheduleEnd" value="${esc(current.endsOn)}"></label>
      <p class="mg-note" data-note></p></fieldset></challenge-window>`;
  }
  function readSchedule(controls) {
    return {kind:controls.namedItem('scheduleKind').value,startsOn:controls.namedItem('scheduleStart').value,
      endsOn:controls.namedItem('scheduleEnd').value};
  }
  function scheduleCaption(schedule,datesOnly=false) {
    if(!schedule||schedule.kind==='always')return '';
    const date=s=>s.split('-').reverse().join('/');
    const dates=schedule.startsOn===schedule.endsOn?date(schedule.startsOn):date(schedule.startsOn)+' – '+date(schedule.endsOn);
    return (datesOnly?'':' · '+esc(scheduleKinds[schedule.kind]))+' · '+esc(dates)+' (Madrid)';
  }
  if(window.customElements && !customElements.get('challenge-window'))customElements.define('challenge-window',class extends HTMLElement {
    connectedCallback() {
      const select=this.querySelector('select');
      if(!select || this.bound)return;
      this.bound=true;
      const refresh=()=>{
        const kind=select.value;
        const hasStart=kind!=='always',hasEnd=kind==='event';
        for(const [selector,shown] of [['[data-start]',hasStart],['[data-end]',hasEnd]]){
          const wrap=this.querySelector(selector);wrap.hidden=!shown;
          const input=wrap.querySelector('input');input.required=shown;input.disabled=!shown;
        }
        this.querySelector('[data-note]').textContent={
          always:'Estará disponible mientras esté publicado.',
          daily:'Se juega durante el día elegido, de medianoche a medianoche en Madrid.',
          weekly:'Se juega durante siete días consecutivos desde la apertura, en horario de Madrid.',
          event:'Estará disponible desde el primer día hasta la medianoche posterior al último, en horario de Madrid.'
        }[kind];
      };
      select.addEventListener('change',refresh);
      refresh();
    }
  });
  function adminView(){
    return canManage()?'<section class="mg-panel mg-block" id="mg-challenge-editor"><h2>Editar desafíos y aventuras</h2><p class="mg-note">Vincula un desafío a un caso de cualquier tablero. Añade hasta ocho pruebas sucesivas para convertirlo en una aventura. El progreso se guarda al resolver cada prueba.</p><button class="mg-refresh" type="button" data-open-editor>Abrir editor</button><div data-editor></div><p role="status" aria-live="polite"></p></section>':'';
  }
  function adminMount(){
    const panel=document.getElementById('mg-challenge-editor');
    if(!panel||!canManage()||panel.dataset.bound)return;
    panel.dataset.bound='1';
    const open=panel.querySelector('[data-open-editor]'), host=panel.querySelector('[data-editor]'), message=panel.querySelector('[role=status]');
    let items=[], draft;
    function questionFields(stage={}){
      return `<label>Enunciado y pistas<textarea name="prompt" required rows="3" maxlength="1500">${esc(stage.prompt)}</textarea></label>
        <label>Opciones, una por línea (de 2 a 6)<textarea name="options" required rows="4" maxlength="1090">${esc((stage.options || []).join('\n'))}</textarea></label>
        <label>Número de la opción correcta<input type="number" name="answer" required min="1" max="6" value="${(stage.answer || 0)+1}"></label>
        <label>Explicación al acertar<textarea name="explanation" required maxlength="800">${esc(stage.explanation)}</textarea></label>`;
    }
    function variantFields(stage){
      return '<fieldset data-variant><legend>Versión alternativa</legend>'+questionFields(stage)+'<button class="mg-refresh" type="button" data-remove-variant>Quitar variante</button></fieldset>';
    }
    function stageFields(stage={},optional=false,metrics){
      return `<fieldset data-stage><legend>${optional?'Prueba adicional':'Primera prueba'}</legend>
        ${metrics?`<p class="mg-note">Intentos de las versiones vigentes: ${Number(metrics.attempted)}. Resueltos: ${Number(metrics.solved)}. Pendientes: ${Number(metrics.attempted)-Number(metrics.solved)}.</p>`:''}
        ${questionFields(stage)}
        <div data-variants>${(stage.variants||[]).map(variantFields).join('')}</div>
        <button class="mg-refresh" type="button" data-add-variant ${stage.variants?.length>=3?'disabled':''}>Añadir variante de esta prueba</button>
        ${optional?'<button class="mg-refresh" type="button" data-remove-stage>Quitar esta prueba</button>':''}</fieldset>`;
    }
    function fields(item){
      draft=item || {id:crypto.randomUUID(),revision:0,status:'draft',caseId:1,options:[],answer:0};
      return `<form class="mg-review">
        <label>Título<input name="title" required maxlength="90" value="${esc(draft.title)}"></label>
        <label>Caso que da acceso<select name="caseId">${Array.from({length:48},(_,i)=>`<option value="${i+1}" ${draft.caseId===i+1?'selected':''}>Tablero ${Math.floor(i/12)+1} · Caso ${i%12+1}</option>`).join('')}</select></label>
        <label>Tipo y premio de la primera resolución<select name="reward">${[['simple/1','Reto sencillo · 1 llave'],['advanced/2','Reto avanzado · 2 llaves'],['mission/1','Misión secreta · 1 llave'],['mission/2','Misión secreta · 2 llaves'],['mission/3','Misión secreta · 3 llaves']].map(([key,label])=>`<option value="${key}" ${key===(draft.rewardType||'simple')+'/'+(draft.prize||1)?'selected':''}>${label}</option>`).join('')}</select></label>
        <p class="mg-note">Si añades variantes, cada cuenta recibe una versión de la prueba. El premio se entrega una vez por desafío.</p>
        <div data-stages>${stageFields(draft,false,draft.metrics?.[0])}${(draft.steps||[]).map((stage,i)=>stageFields(stage,true,draft.metrics?.[i+1])).join('')}</div>
        <button class="mg-refresh" type="button" data-add-stage ${(draft.steps||[]).length>=7?'disabled':''}>Añadir otra prueba</button>
        ${scheduleFields(draft.schedule)}
        <label>Estado<select name="status">${Object.entries(labels).map(([k,label])=>`<option value="${k}" ${draft.status===k?'selected':''}>${label}</option>`).join('')}</select></label>
        <p class="mg-note">${draft.revision ? 'Cuentas que probaron este desafío: '+draft.attempted+'. Cuentas que lo resolvieron: '+draft.solved+'.' : 'El borrador solo está disponible en gestión.'}</p>
        <button type="submit" class="mg-refresh">Guardar edición</button></form>`;
    }
    function render(selected){
      host.innerHTML=`<label class="mg-review">Desafío o aventura<select data-select-game><option value="">Crear nuevo</option>${items.map(v=>`<option value="${esc(v.id)}" ${v.id===selected?'selected':''}>${esc(v.title)} · ${labels[v.status]}</option>`).join('')}</select></label><div data-game-fields>${fields(items.find(v=>v.id===selected))}</div>`;
    }
    open.onclick=async()=>{
      open.disabled=true;
      try{
        ({items}=await request(adminPath));
        if(!panel.isConnected||!canManage())return;
        render();open.hidden=true;
      }catch(error){message.textContent=error.message||'No se pudo abrir el editor.';}
      finally{open.disabled=false;}
    };
    host.addEventListener('change',event=>{
      if(!event.target.matches('[data-select-game]'))return;
      message.textContent='';
      host.querySelector('[data-game-fields]').innerHTML=fields(items.find(v=>v.id===event.target.value));
    });
    host.addEventListener('click',event=>{
      const add=host.querySelector('[data-add-stage]'), stages=host.querySelector('[data-stages]');
      if(event.target.matches('[data-add-variant],[data-remove-variant]')){
        const stage=event.target.closest('[data-stage]'),list=stage.querySelector('[data-variants]'),more=stage.querySelector('[data-add-variant]');
        if(event.target.matches('[data-add-variant]')){
          if(list.children.length>=3)return;
          list.insertAdjacentHTML('beforeend',variantFields({}));list.lastElementChild.querySelector('textarea').focus();
        }else{event.target.closest('[data-variant]').remove();more.disabled=false;more.focus();}
        more.disabled=list.children.length>=3;return;
      }
      if(event.target.matches('[data-add-stage]') && stages.children.length<8) {
        stages.insertAdjacentHTML('beforeend',stageFields({},true));
        stages.lastElementChild.querySelector('textarea').focus();
      } else if(event.target.matches('[data-remove-stage]')) event.target.closest('[data-stage]').remove();
      else return;
      add.disabled=stages.children.length>=8;
    });
    host.addEventListener('submit',async event=>{
      event.preventDefault();
      const form=event.target, controls=form.elements;
      if(!canManage()||form.dataset.saving)return;
      const value=key=>controls.namedItem(key).value.trim();
      function question(section){
        const field=key=>section.querySelector('[name="'+key+'"]').value.trim();
        return {prompt:field('prompt'),options:field('options').split(/\r?\n/).map(s=>s.trim()).filter(Boolean),
          answer:Number(field('answer'))-1,explanation:field('explanation')};
      }
      const stages=Array.from(form.querySelectorAll('[data-stage]'),section=>({...question(section),variants:Array.from(section.querySelectorAll('[data-variant]'),question)}));
      const [rewardType,amount]=value('reward').split('/');
      const payload={id:draft.id,revision:draft.revision,title:value('title'),caseId:Number(value('caseId')),prize:Number(amount),rewardType,
        ...stages[0],steps:stages.slice(1),schedule:readSchedule(controls),status:value('status')};
      const select=host.querySelector('[data-select-game]');
      form.dataset.saving='1'; select.disabled=true;
      for(const el of controls)el.disabled=true;
      try{
        const saved=await request(adminPath,payload,'PUT');
        if(!panel.isConnected||!canManage())return;
        const previous=items.find(v=>v.id===saved.id);
        const item={attempted:0,solved:0,...previous,...payload,...saved};
        items=items.filter(v=>v.id!==saved.id).concat(item);
        render(saved.id);
        message.textContent='Edición guardada. Estado: '+labels[saved.status]+'.';
      }catch(error){if(panel.isConnected)message.textContent=error.message||'No se ha podido guardar la edición.';}
      finally{select.disabled=false;delete form.dataset.saving;for(const el of controls)el.disabled=false;}
    });
  }
  window.EditorialChallenges=Object.freeze({view,mount,adminView,adminMount});
})();
