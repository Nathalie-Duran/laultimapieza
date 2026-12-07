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
      this.innerHTML='<div><h2>Tu llavero</h2><p>Una pista orientativa cuesta una llave. Una pista detallada cuesta dos y la solución explicada cuesta tres.</p></div>';
      if(!window.GameAccountBridge?.isSignedIn())return;
      const status=document.createElement('p');
      status.setAttribute('role','status');
      status.textContent='Consultando saldo…';
      this.append(status);
      try{
        const {wallet}=await request('/api/valdemar/seasons');
        if(!status.isConnected || !wallet)return;
        status.textContent=wallet.balance+(wallet.balance===1?' llave disponible':' llaves disponibles');
        const won=new Set(wallet.won);
        for(const label of this.panel.querySelectorAll('[data-reto-premio]')){
          if(won.has(Number(label.dataset.retoPremio)))label.textContent='Premio recibido';
        }
      }catch{if(status.isConnected)status.textContent='El saldo se mostrará cuando recuperes la conexión.';}
    }
  });
  function view(standalone=false) {
    const heading=standalone?'<h1>Calendario de retos</h1>':'<h2>Calendario de retos</h2>';
    const signed=window.GameAccountBridge?.isSignedIn?.()===true;
    const guestActions='<div class="calendar-access"><a class="button primary" href="/#planes">Ver la suscripción</a><button type="button" class="text-link" data-action="auth-login">Ya tengo acceso · Entrar</button></div>';
    const published='<section class="account-card" id="published-challenges"><h2>Retos de la edición</h2><p role="status" aria-live="polite"></p><div data-challenges></div></section>';
    return '<section class="account-card reto-calendario" id="calendar-challenges"><header class="calendar-cover"><div>'+heading+
      '<p>Resuelve el desafío de hoy o avanza en la misión semanal. Gana llaves para pedir pistas en tus juegos.</p></div></header>'+
      '<ul class="reto-periodos"><li><strong>Desafío diario</strong><span>Una prueba · 1 llave</span></li><li><strong>Misión semanal</strong><span>Tres pruebas de lunes a domingo · 2 llaves</span></li></ul>'+
      (signed?'':guestActions)+'<p role="status" aria-live="polite"></p><div data-challenges></div>'+
      '<details class="calendar-rules"><summary>Cómo funciona el calendario</summary><p>Las cuatro temporadas comparten este calendario. Para jugar necesitas acceso a «El secreto de los dos mundos». Puedes continuar desde cualquier temporada. Las ediciones cambian a medianoche, hora de Madrid. Conservas las llaves que ganes.</p></details></section>'+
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
    return amount+(amount===1?' llave':' llaves')+(item.earned?' ya en tu llavero':' por la primera resolución');
  }
  function challengeCard(item,calendar) {
    const kind={simple:'Reto sencillo',advanced:'Reto avanzado',mission:'Misión secreta'}[item.rewardType]||'Reto sencillo';
    const provenance=calendar?'':kind+' · Temporada '+Math.ceil(item.caseId/12)+' · Caso '+((item.caseId-1)%12+1)+' · ';
    const count=item.total+' '+(item.total===1?'prueba':'pruebas');
    let caption=esc(item.title);
    if(calendar){
      const {kind:period,startsOn}=item.schedule;
      const date=new Date(startsOn+'T12:00:00Z');
      const month=date.toLocaleDateString('es-ES',{month:'short',timeZone:'UTC'}).replace('.','');
      caption='<span class="calendar-date" aria-hidden="true"><small>'+esc(month)+'</small><b>'+esc(startsOn.slice(-2))+'</b></span>'+
        '<span class="calendar-edition"><small>'+esc(scheduleKinds[period])+'</small><strong>'+esc(item.title)+'</strong><span>'+esc(count)+scheduleCaption(item.schedule,true)+'</span></span>';
    }
    return `<details class="account-card${calendar?' calendar-entry':''}" name="reto-en-juego"><summary>${caption}${calendar?'':' · '}<span data-challenge-payout>${esc(prizeCaption(item))}</span><span data-reto-progreso></span></summary>
      ${calendar?'':'<p>'+esc(provenance)+esc(count)+scheduleCaption(item.schedule)+'</p>'}<div data-mesa-reto></div>
      <form data-challenge="${esc(item.id)}"><p role="status" aria-live="polite"></p><div data-question></div></form>
      <button type="button" class="text-link" data-repasar hidden>Repasar la última prueba</button></details>`;
  }
  function bindChallenge(details,item,path,reload) {
    const form=details.querySelector('form'),fields=form.querySelector('[data-question]');
    const feedback=form.querySelector('[role=status]'),review=details.querySelector('[data-repasar]'),summary=details.querySelector('summary');
    const saved=summary.querySelector('[data-reto-progreso]');
    const host=details.querySelector('[data-mesa-reto]');
    let mesa=null,busy=false,reviewing=false,note='';
    function focusOptions(){(fields.querySelector('input:checked')||fields.querySelector('input'))?.focus();}
    function focusEvidence(){const first=fields.querySelector('.calendar-evidence summary');if(first)first.focus();else focusOptions();}
    function renderBoard(){
      const done=item.solved&&!reviewing;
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
      saved.textContent=item.solved?' · Resuelto':item.index?' · Guardado '+item.index+' de '+item.total:'';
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
        if(!result.correct){
          note='Esa opción no encaja. Revisa la pregunta y elige otra respuesta.';renderBoard();focusOptions();return;
        }
        const wasSolved=item.solved;
        item=result.next;reviewing=false;note=result.explanation||'Respuesta correcta.';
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
        else{note=error.message||'No se ha podido comprobar la respuesta. Vuelve a intentarlo.';renderBoard();}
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
    const status=panel.querySelector('[role=status]'), list=panel.querySelector('[data-challenges]');
    if (!window.GameAccountBridge?.isSignedIn()) {
      if(!calendar)status.textContent='Inicia sesión para consultar los retos de tus juegos.';
      return;
    }
    status.textContent=calendar?'Cargando el calendario…':'Buscando retos del equipo editorial…';
    try {
      const {items}=await request(path);
      if (!panel.isConnected) return;
      if(calendar)panel.querySelector('.reto-periodos').hidden=items.length>0;
      if(!calendar&&!items.length){panel.hidden=true;return;}
      status.textContent=calendar&&!items.length?'Tu cuenta todavía no tiene acceso a las pruebas del calendario.':'';
      if(calendar&&!items.length){
        list.innerHTML='<div class="calendar-access"><a class="button primary" href="/#planes">Ver la suscripción</a><a class="text-link" href="/#perfil">Consultar mi cuenta</a></div>';
        return;
      }
      list.innerHTML=items.map(item=>challengeCard(item,calendar)).join('');
      const cards=list.querySelectorAll('details');
      items.forEach((item,index)=>bindChallenge(cards[index],item,path,async()=>{
        delete panel.dataset.bound;
        await mountPanel(panelId,path,calendar);
        if(!panel.isConnected)return;
        status.textContent='Esta edición ha cambiado. Consulta la lista actualizada.';
        const refreshed=[...list.querySelectorAll('form[data-challenge]')].find(form=>form.dataset.challenge===item.id)?.closest('details');
        const destination=refreshed?.querySelector('summary')||list.querySelector('summary')||status;
        if(destination===status)status.tabIndex=-1;
        destination.focus();
      }));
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
