(() => {
  'use strict';
  const worlds=window.Mundos;
  let current;
  function el(tag,text,cls) {
    const node=document.createElement(tag);
    if(text!=null)node.textContent=text;
    if(cls)node.className=cls;
    return node;
  }
  function button(text,act,cls='md-action') {
    const b=el('button',text,cls);b.type='button';b.addEventListener('click',act);return b;
  }
  function link(text,href,cls='md-textlink') {
    const a=el('a',text,cls);a.href=href;return a;
  }
  function live(text='') {
    const p=el('p',text,'md-feedback');p.setAttribute('role','status');return p;
  }
  function clear() {
    if(!current)return;
    current.modeControl?.destroy();
    current.navigation?.destroy();
    current.hour?.pause();
    if(current.sideVoice)window.ValdemarHour?.stopVoice?.(current.sideVoice);
    current.observer?.disconnect();
    current.frame.remove();
    current=null;
  }
  function game(id) {
    const item=worlds.story(id);
    if(!item)return '<section class="md-missing"><h1>No se encontró esta historia</h1><a href="#casos">Ver los juegos</a></section>';
    return '<div id="md-game-host"><p role="status">Abriendo la investigación…</p></div>';
  }
  function active(c) {return current===c && c.bridge.isSignedIn();}
  function reopen(c) {
    if(c!==current)return;
    clear();mountGame(c.item.id,c.bridge,true);
  }
  function showAccess(c,message,reason) {
    if(c!==current)return;
    c.modeControl?.destroy();
    c.navigation?.destroy();
    c.hour?.pause();
    if(c.sideVoice)window.ValdemarHour?.stopVoice?.(c.sideVoice);
    c.observer?.disconnect();
    const panel=el('article',null,'md-unavailable'),art=el('img');
    art.src='/mundo-'+c.item.id+'.webp';art.alt='';
    const actions=el('nav',null,'vd-block-links');
    actions.setAttribute('aria-label','Navegación del juego');
    actions.append(window.AventuraEscena.roomEntry(c.item.id));
    panel.append(actions,art,el('h1',c.item.title),el('p',message));
    if(new URLSearchParams(location.hash.split('?')[1]).get('seccion')==='reto'){
      panel.append(link('Volver a los retos de '+worlds.nameOf(c.item.world),'/#desafios?mundo='+c.item.world));
    }
    if(!c.bridge?.isSignedIn() || reason===401) {
      const login=el('button','Entrar en mi cuenta','md-cta');login.type='button';login.dataset.action='auth-login';panel.append(login);
    } else if(reason===402) {
      panel.append(el('p','Esta temporada se abre después de completar los doce desenlaces '+worlds.edition(c.item.world).previous.from+'. Cada mensualidad habilita cuatro casos.'),link('Consultar mi pase','#planes','md-cta'));
    }
    else if(reason==='gate') panel.append(link('Ver temporada anterior',worlds.edition(c.item.world).previous.href,'md-cta'));
    else panel.append(button('Volver a intentar',()=>{const {item,bridge,resume}=c;clear();mountGame(item.id,bridge,resume);},'md-cta'));
    panel.append(link(worlds.edition(c.item.world).returnLabel,worlds.route(c.item.world,c.item.id)));
    c.frame.replaceChildren(panel);c.frame.removeAttribute('aria-busy');
  }
  async function request(c,action,payload) {
    if(!active(c))throw Error('Vuelve a abrir tu cuenta para continuar.');
    const tracking=payload!==undefined&&c.navigation;
    if(tracking)c.navigation.writing();
    try {
      const body=payload===undefined?undefined:{...payload,partnerId:c.data?.partner?.id||null};
      const result=await c.bridge.request('/api/valdemar/cases/'+c.item.id+(action?'/'+action:''),body);
      if(!active(c))throw Error('Has salido de esta investigación.');
      if(action==='stage'||action==='deduce'){
        if(result.deductionScore)c.data.deductionScore=result.deductionScore;
        if(action==='deduce'&&result.trialScore)c.data.deductionScore=result.trialScore;
        if(action==='stage'&&result.trialScore&&!result.trialScore.solved)c.hour?.updateScore?.(result.trialScore);
        if(result.trialScore?.solved)window.MesaDeJuego?.trialReceipt?.(c.frame,result.trialScore);
      }
      if(tracking)c.navigation.written(result?.correct===false?null:true);
      return result;
    } catch(error) {
      if(tracking&&active(c))c.navigation.written(false);
      if(c===current){
        if(error.code==='PAIR_CHANGED')reopen(c);
        else if(error.code==='CASE_NOT_RELEASED')showAccess(c,error.message,402);
        else if(error.code==='PREVIOUS_SEASON_REQUIRED')showAccess(c,error.message,'gate');
        else if([401,402,403].includes(error.status))showAccess(c,error.message,error.status);
      }
      throw error;
    }
  }
  function quiet(c,on) {
    c.silent=on;c.frame.dataset.silent=String(on);
    c.quiet.setAttribute('aria-pressed',String(on));
    if(on){c.hour?.pause();if(c.sideVoice)window.ValdemarHour.stopVoice(c.sideVoice);openTranscripts(c);}
    try{sessionStorage.setItem('mundos-lectura-silenciosa',on?'1':'0');}catch{}
  }
  function openTranscripts(c) {
    if(!c.silent)return;
    for(const d of c.frame.querySelectorAll('.vhour-recording details:not([data-md-transcript])')){
      d.dataset.mdTranscript='1';d.open=true;
    }
  }
  function select(c,tab,focus=false) {
    if(!active(c)||!c.navigation)return;
    if(tab!==c.navigation.active){
      c.hour?.pause();
      if(c.sideVoice)window.ValdemarHour.stopVoice(c.sideVoice);
    }
    if(tab==='extra'&&!c.sideContent.hasChildNodes())renderSide(c);
    c.navigation.show(tab,focus);
  }
  function initialSection(c,section) {
    if(section==='reto')return 'extra';
    if(['pistas','extra','inventario','escenario','evidencias'].includes(section))return section;
    if(section==='resolver'&&c.data.hour.stage)return 'resolver';
    return c.data.hour.stage?'escenario':'desenlace';
  }
  function updateReturnLink(c,query){
    const source=Number(query.get('desde'));
    const returning=['reto','extra'].includes(query.get('seccion'))&&query.get('volver')==='pistas'&&
      Number.isInteger(source)&&source>=1&&source<=48&&source!==c.item.id;
    c.returnLink.hidden=!returning;
    if(returning)c.returnLink.href='#'+(source<=12?'valdemar-jugar':'mundos-jugar')+'?id='+source+'&seccion=pistas&retomar=1';
    else c.returnLink.removeAttribute('href');
  }
  function updateWallet(c,data) {
    window.Keyring.update(c.data,data);
    if(data.sideScore){c.data.sideScore=data.sideScore;c.showSideScore?.(data.sideScore);}
    const n=c.data.wallet.balance;
    c.balance.textContent=n+(n===1?' llave':' llaves')+' · '+worlds.edition(c.item.world).title;
  }
  function refreshHelp(c) {
    const h=c.panels.pistas;
    h.replaceChildren(el('p',worlds.edition(c.item.world).notebook,'md-caption'),el('h2','Pistas del caso'));
    window.Keyring.render(h,{id:c.item.id,data:c.data,buttonClass:'md-action',play:()=>select(c,'extra',true),
      buy:async (op,quotedCost)=>{updateWallet(c,await request(c,op,{quotedCost}));refreshHelp(c);h.focus({preventScroll:true});}});
  }
  function concludeForm(c,options,prompt,label,action) {
    const form=el('form',null,'md-resolve-form'), group=el('fieldset'), status=live();
    group.append(el('legend',prompt));
    for(const opt of options){
      const lab=el('label'),r=el('input');r.type='radio';r.name='answer';r.value=opt.id;r.required=true;
      lab.append(r,el('span',opt.label));group.append(lab);
    }
    const send=el('button',label,'md-cta');send.type='submit';
    form.append(group,send,status);
    if(action==='deduce')window.MesaDeJuego?.showTrial?.(form,c.data.deductionScore);
    form.addEventListener('submit',async event=>{
      event.preventDefault();if(send.disabled)return;
      const choice=form.querySelector('input:checked')?.value;
      if(choice===undefined)return;
      send.disabled=group.disabled=true;
      try{
        const r=await request(c,action,action==='deduce'?{hypothesis:choice}:{choice});
        c.data.progress=r.progress;
        if(action==='ending')c.endingAccess=r.seasonAccess;
        if(action==='deduce' && !r.correct){
          window.MesaDeJuego?.showTrial?.(form,r.trialScore);
          status.textContent=['Queda una prueba sin explicar. Contrasta las fuentes del cuaderno antes de volver a intentarlo.',window.MesaDeJuego?.trialFeedback?.(r.trialScore,false)].filter(Boolean).join(' ');
        }
        else{renderEnd(c);c.panels.desenlace.focus({preventScroll:true});}
      }catch(e){
        if(e.status===409 && active(c)){
          try{const latest=await request(c);c.data.progress=latest.progress;c.data.hour=latest.hour;c.hour.update(latest.hour);renderEnd(c);return;}catch{}
        }
        status.textContent=e.message;
      }finally {send.disabled=group.disabled=false;}
    });
    return form;
  }
  function renderEnd(c) {
    const target=c.panels.desenlace,{hour,story,progress}=c.data;
    target.replaceChildren(el('p',worlds.nameOf(c.item.world),'md-caption'),el('h2','El desenlace'));
    if(hour.stage && !progress.choice){
      target.append(el('p','Has resuelto '+hour.current+' de '+hour.stages.length+' etapas. El cuaderno reúne las pruebas que necesitarás al final.'),button('Volver a la etapa actual',()=>select(c,'evidencias',true),'md-cta'));return;
    }
    if(!progress.deduced){
      target.append(concludeForm(c,story.hypotheses,story.challengePrompt||story.question,'Contrastar la deducción','deduce'));
      return;
    }
    if(progress.deduction)target.append(el('p',progress.deduction,'md-hint'));
    if(progress.choice){
      const name=story.choices.find(o=>o.id===progress.choice)?.label;
      target.append(el('h3',name||'Tu decisión'),el('p',progress.outcome),window.SellosTemporada.afterCase(c.item.id,c.bridge,c.endingAccess),link(worlds.edition(c.item.world).returnLabel,worlds.route(c.item.world,c.item.id),'md-cta'));
      const summary=el('aventura-resumen');summary.dataset.case=String(c.item.id);summary.dataset.navigation='seal';target.append(summary);
    } else target.append(concludeForm(c,story.choices,'¿Cómo queréis cerrar esta historia? La decisión quedará guardada.','Guardar desenlace','ending'));
  }
  function renderSide(c,feedback,replay=false) {
    const target=c.sideContent,side=c.data.side;
    target.replaceChildren(window.AventuraEscena.challengeHeader({
      id:c.item.id,world:c.item.world,title:side.title,caseTitle:c.item.title,
      photo:window.RetosTemporada?.ficha(c.item.id)?.photo||'/mundo-'+c.item.id+'.webp'
    }));
    const scoreSlot=el('div');
    c.showSideScore=score=>{
      if(!score)return;
      c.data.sideScore=score;
      const card=window.MesaDeJuego?.trialScore?.(score);
      if(card)scoreSlot.replaceChildren(card);
    };
    c.showSideScore(c.data.sideScore);target.append(scoreSlot);
    if(!replay && c.data.wallet.won.includes(c.item.id)){
      target.append(live(feedback||'Reto resuelto. Ya recibiste las llaves de '+worlds.edition(c.item.world).title+'.'),button('Consultar mis pistas',()=>select(c,'pistas',true),'md-cta'),button('Repetir el reto sin premio adicional',()=>{
        renderSide(c,'',true);target.focus({preventScroll:true});
      }));
      return;
    }
    target.append(el('p',side.brief,'md-question'));
    const work=el('div',null,'vhour-workbench');
    c.sideVoice={voice:null};
    const sideContext={caseId:c.item.id,role:c.role,side:true};
    const shelf=window.ValdemarHour.proofShelf(side.materials,c.sideVoice,sideContext.role);
    window.ArchivosDeCaso?.[c.item.id]?.({...sideContext,stage:side,index:0,shelf,controller:sideContext});
    work.append(shelf,window.ValdemarHour.decision(
      {...side,task:side.task||'¿Qué solución encaja con las pruebas del reto?'},0,{
        ...sideContext,
        submit:async(_index,choice)=>{
          try {
            const result=await request(c,'reward',{proof:{choice}});
            c.showSideScore(result.score);
            updateWallet(c,result);refreshHelp(c);
            const balance=c.data.wallet.balance;
            const note='Tu llavero de '+worlds.edition(c.item.world).title+' tiene '+balance+(balance===1?' llave.':' llaves.');
            const outcome=replay?'Reto resuelto de nuevo. El premio ya está en tu historial.':result.feedback;
            return {correct:true,feedback:[outcome,note,window.MesaDeJuego?.trialFeedback?.(result.score,true)].filter(Boolean).join(' ')};
          }catch(error){
            if(error.status===422){c.showSideScore(error.trialScore);return {correct:false,feedback:error.message,trialScore:error.trialScore};}
            throw error;
          }
        }
      },(_data,note)=>{window.ValdemarHour.stopVoice(c.sideVoice);renderSide(c,note);target.focus({preventScroll:true});}
    ));
    target.append(work);
  }
  function entryHeader(c) {
    const {item,frame}=c,edition=worlds.edition(item.world);
    const header=el('header',null,'vd-block-entry'),links=el('nav',null,'vd-block-links');
    links.setAttribute('aria-label','Navegación del juego');
    const place=worlds.route(item.world,item.id);
    c.balance=el('span','','vd-balance');c.balance.setAttribute('aria-live','polite');
    links.append(link('Volver a la ficha',place+'&seccion=ficha'),link(edition.returnLabel,place),window.AventuraEscena.roomEntry(item.id),c.balance);
    const cover=el('div',null,'vd-block-cover'),photo=el('img',null,'vd-block-photo');
    photo.src='/mundo-'+item.id+'.webp';photo.alt=item.place;photo.width=768;photo.height=512;photo.decoding='async';
    const copy=el('div',null,'vd-block-copy'),heading=el('h1',item.title);heading.tabIndex=-1;
    const number=item.id-edition.offset;
    copy.append(el('p',worlds.nameOf(item.world)+' · Bloque '+Math.ceil(number/4)+' · Juego '+String(number).padStart(2,'0'),'vd-block-label'),heading,el('p',item.question,'vd-block-pitch'));
    const mode=el('details',null,'vd-block-mode'),summary=el('summary');
    mode.append(summary,c.modeControl.entry);
    copy.append(mode);cover.append(photo,copy);header.append(links,cover);
    function syncMode(){
      const current=frame.dataset.playMode||'pending';
      if(current===c.headerMode)return;
      const before=c.headerMode,wasChoosing=mode.contains(document.activeElement);
      c.headerMode=current;
      mode.open=current==='pending';header.dataset.state=mode.open?'entry':'playing';
      summary.textContent=mode.open?'Cómo quieres jugar':'Modalidad · '+(current==='duo'?'En pareja':'En solitario');
      if(before==='pending'&&current!=='pending'&&wasChoosing)heading.focus({preventScroll:true});
    }
    syncMode();c.syncHeader=syncMode;
    return header;
  }
  function build(c) {
    const {item,frame}=c,story=c.data.story;
    frame.dataset.mdWorld=item.world;frame.dataset.blockEntry='true';
    c.role=c.data.partner?.role||null;
    c.modeControl=window.ModalidadJuego.create(frame,story,c.data.mode,mode=>request(c,'mode',{mode}),paper=>c.changeRole?.(paper),{
      caseId:item.id,partner:c.data.partner,data:c.data,partners:(path,body)=>c.bridge.request(path,body),
      readState:()=>request(c,'pair-state'),readDossier:()=>request(c),
      onState:state=>{const advanced=window.ModalidadJuego.syncProgress(c.data,state,c.hour,()=>renderEnd(c));updateWallet(c,state);refreshHelp(c);return advanced;},reopen:()=>reopen(c)
    });
    const header=entryHeader(c);
    const navigation=window.AventuraEscena.caseNavigation(frame,(key,focus)=>select(c,key,focus),{
      world:item.world,id:item.id,story,image:'/mundo-'+item.id+'.webp',place:item.place,alt:item.place,read:()=>c.data,playerName:()=>c.bridge.playerName?.(),
      actions:(kind,id)=>{
        if(kind==='decision'){select(c,'resolver',true);return;}
        if(kind==='ending'){select(c,'desenlace',true);return;}
        if(kind==='hints'){select(c,'pistas',true);return;}
        select(c,kind==='inspect'?'inventario':'evidencias');
        c.hour.open(kind,id);
      }
    });
    c.navigation=navigation;c.panels={};
    for(const [key,cls] of [['evidencias','vhour'],['resolver','vhour'],['inventario','vhour'],['pistas','md-game-help'],['extra','vhour md-game-side'],['desenlace','md-game-end']]){
      const pane=el('section',null,'md-game-panel '+cls);
      navigation.bind(key,pane);c.panels[key]=pane;
    }
    c.sideContent=el('div');c.sideContent.tabIndex=-1;c.panels.extra.append(c.sideContent);
    c.panels.extra.insertAdjacentHTML('beforeend',window.RetosTemporada?.salaDeAventura(item.id)||'');
    const query=new URLSearchParams(location.hash.split('?')[1]);
    c.returnLink=el('a','Volver a las pistas de la otra aventura','md-textlink');
    c.panels.extra.append(c.returnLink);updateReturnLink(c,query);
    if(item.world==='umbravia'){
      c.quiet=button('Lectura silenciosa',()=>quiet(c,!c.silent),'md-muted-toggle');
      header.querySelector('.vd-block-mode').append(c.quiet);
    }
    frame.replaceChildren(header,navigation.shell);
    const roomReward=async()=>{
      try{const value=await request(c);if(active(c)){updateWallet(c,value);refreshHelp(c);}}catch{}
    };
    for(const event of ['season-room-reward','mansion-arcade-reward','editorial-challenge-solved'])frame.addEventListener(event,roomReward);
    let lastIndex=c.data.hour.current;
    const controller={
      caseId:item.id,role:c.role,screens:{reading:c.panels.evidencias,problem:c.panels.resolver,bag:c.panels.inventario},
      inventory:async input=>{
        const result=await request(c,'inventory',input);if(result.wallet)updateWallet(c,result);
        return result;
      },
      submit:(index,choice,sources)=>request(c,'stage',{index,choice,...(sources?{sources}:{})}),
      reload:async()=>{const result=await request(c);c.data.progress=result.progress;c.data.hour=result.hour;return result.hour;},
      change:hour=>{c.data.hour=hour;renderEnd(c);},
      onScene:hour=>{
        c.data.hour=hour;navigation.progress(hour);
        if(hour.current!==lastIndex){
          lastIndex=hour.current;
          if(['resolver','evidencias'].includes(navigation.active))select(c,hour.stage?'evidencias':'desenlace',true);
        }
      },
      finish:()=>select(c,'desenlace',true)
    };
    c.changeRole=paper=>{
      const next=c.data.partner?.role||paper||null;
      if(next===c.role)return;
      c.role=controller.role=next;c.hour?.update(c.data.hour);
      if(c.sideContent.hasChildNodes()){
        if(c.sideVoice)window.ValdemarHour.stopVoice(c.sideVoice);
        renderSide(c);
      }
    };
    c.hour=window.ValdemarHour.mount(el('div'),c.data.hour,controller);
    updateWallet(c,c.data);refreshHelp(c);renderEnd(c);
    if(c.quiet){
      let value=false;try{value=sessionStorage.getItem('mundos-lectura-silenciosa')==='1';}catch{}
      quiet(c,value);
    }
    const enhance=()=>{
      c.syncHeader();openTranscripts(c);
      window.MundosLaminas?.enhance(frame,item.world);
    };
    c.modeControl.mount();enhance();
    c.observer=new MutationObserver(enhance);
    c.observer.observe(frame,{childList:true,subtree:true,attributes:true,attributeFilter:['data-play-mode']});
    c.routeSection=query.get('seccion');
    select(c,initialSection(c,c.routeSection));
    if(navigation.active==='evidencias')navigation.enter();
  }
  function mountGame(id,bridge,resume=false) {
    const host=document.getElementById('md-game-host'),item=worlds.story(id);
    if(!host || !item || !bridge)return;
    if(current?.item.id===item.id && current.bridge===bridge && current.signed===bridge.isSignedIn()){
      if(current.frame.parentElement!==host)host.replaceChildren(current.frame);
      const query=new URLSearchParams(location.hash.split('?')[1]),section=query.get('seccion');
      if(current.returnLink)updateReturnLink(current,query);
      if(current.panels && section!==current.routeSection){
        current.routeSection=section;select(current,initialSection(current,section),true);
      }
      return;
    }
    clear();
    const c={item,bridge,resume,signed:bridge.isSignedIn(),frame:el('div',null,'md-game vd-player')};current=c;
    host.replaceChildren(c.frame);
    if(!c.signed){showAccess(c,'Inicia sesión para consultar tu acceso a esta temporada.',401);return;}
    c.frame.setAttribute('aria-busy','true');c.frame.append(live('Abriendo la investigación…'));
    (async()=>{
      try{
        c.data=await request(c);if(!active(c))return;
        await window.ArchivoObjetos?.open(item.id);if(!active(c))return;
        build(c);c.frame.removeAttribute('aria-busy');
      }catch(e){
        if(c===current && !c.frame.querySelector('.md-unavailable'))showAccess(c,e.message||'No se ha podido abrir la investigación.',e.status);
      }
    })();
  }
  Object.assign(worlds,{game,mountGame,clear});
})();
