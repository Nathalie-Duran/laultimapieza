// One signed-in player across all four series. Public prologues have a separate session.
(() => {
  'use strict';
  const worldKeys=['mapa','expedicion','umbravia','necropolis'];
  const effects=['orfeo','martes','curva','monzon'];
  const edition=id=>id===1?4:5;
  const poster=id=>window.Cartelera?.find(item=>item.id===id);
  const local=id=>(id-1)%12+1;
  const number=id=>String(id).padStart(2,'0');
  const route=id=>worldKeys[Math.floor((id-1)/12)];
  const file=id=>id<=12?'/valdemar/'+number(id)+'/':'/#'+route(id)+'?lugar='+local(id)+'&seccion=ficha';
  let active;
  function el(tag,css,text){
    const n=document.createElement(tag);
    if(css)n.className=css;
    if(text!=null)n.textContent=text;
    return n;
  }
  function link(label,href,css=''){
    const a=el('a',css,label);a.href=href;return a;
  }
  function idOf(bridge){
    return bridge.isSignedIn()?(bridge.playerId?.()||true):false;
  }
  const live=c=>active===c&&idOf(c.bridge)===c.identity;
  function stop(c){
    c.mode?.destroy();c.mode=null;
    c.game?.destroy();c.game=null;
    c.cinema?.destroy();c.cinema=null;
  }
  function clear(container){
    if(!active||container&&active.container!==container)return;
    const c=active;active=null;
    stop(c);c.frame.remove();
  }
  function reopen(c){
    if(!live(c))return;
    clear();
    render(c.id,c.bridge,c.container);
  }
  function error(c,e){
    if(!live(c))return;
    stop(c);
    c.blocked=true;
    const guest=!c.identity||e.status===401;
    const locked=guest||e.status===402||e.status===403||e.code==='CASE_NOT_RELEASED';
    const panel=el('section','ser-error');
    const text=guest?'Inicia sesión con tu propia cuenta para guardar el caso y jugar en pareja.':
      e.code==='CASE_NOT_RELEASED'?'Este caso se abre en un bloque posterior de la suscripción.':
      locked?'Necesitas acceso a esta historia para continuar.':
      e.message||'La conexión se ha interrumpido. Vuelve a abrir la partida.';
    panel.append(el('p','',text));
    if(guest){
      const login=el('button','ser-cta','Entrar');
      login.type='button';login.dataset.action='auth-login';panel.append(login);
    }
    if(locked){
      panel.append(link('Ver la suscripción','/#planes',guest?'':'ser-cta'),link('Jugar el prólogo gratis','/pareja/?caso='+c.id));
    }else{
      const retry=el('button','ser-cta','Volver a intentar');
      retry.type='button';retry.onclick=()=>reopen(c);panel.append(retry);
    }
    welcome(c,panel);
  }
  function welcome(c,control){
    const {item,frame}=c;
    const intro=el('section','ser-start'),art=el('figure','ser-image'),img=el('img');
    img.src=item.art;img.alt='';img.decoding='async';art.append(img);
    const copy=el('div','ser-start-copy');
    copy.append(el('p','ser-world',item.world+' · '+number(local(c.id))+' / 12'),el('h1','',item.title),
      el('p','ser-hook',item.hook),control,link('Volver a la ficha',file(c.id),'ser-back'));
    intro.append(art,copy);frame.replaceChildren(intro);
    c.cinema=window.DosCine?.(art,{art:item.art,fx:c.id===1?'lluvia':effects[Math.floor((c.id-1)/12)]});
  }
  async function request(c,endpoint,input){
    if(!live(c)||!c.identity||c.blocked)throw Error('Esta partida ya no está abierta.');
    const body=input===undefined?undefined:{...input,partnerId:c.data?.partner?.id||null};
    let result;
    try{
      result=await c.bridge.request('/api/valdemar/cases/'+c.id+'/'+endpoint,body);
    }catch(e){
      if(live(c)){
        if(e.code==='PAIR_CHANGED')reopen(c);
        else if([401,402,403].includes(e.status)||e.code==='CASE_NOT_RELEASED')error(c,e);
      }
      throw e;
    }
    if(!live(c)||c.blocked)throw Error('Tu sesión ha cambiado.');
    return result;
  }
  function section(c){
    const next=new URLSearchParams(location.hash.split('?')[1]).get('seccion');
    if(c.section===next||!next)return;
    c.section=next;
    c.game?.openSection(next);
  }
  function build(c){
    const {item,data,frame,bridge}=c;
    let paper=data.partner?.role||(data.editorialPreview&&data.mode==='duo'?'A':'solo');
    const host=el('div','ser-workspace');
    const owner=()=>data.partner?.id||null;
    function project(next,acceptedPaper=paper){
      if(!live(c)||c.blocked||acceptedPaper!==paper)return false;
      if((next.partner?.id||null)!==owner()||next.mode!==data.mode||next.waitingForPartner!==data.waitingForPartner){
        reopen(c);return false;
      }
      const state=next.mansion;
      if(!state||state.id!==c.id||state.role!==paper||state.version!==edition(c.id))return false;
      if(next.mansionRevision<data.mansionRevision)return false;
      data.mansion=state;data.mansionRevision=next.mansionRevision;
      return true;
    }
    function updateAccess(){
      if(c.refreshed||!data.mansion?.ending)return;
      c.refreshed=true;
      Promise.resolve(bridge.refreshSeasonAccess?.()).catch(()=>{});
    }
    async function act(input){
      const actor=paper;
      const result=await request(c,'mansion',{...input,paper:actor});
      if(!project(result,actor))throw Error('La partida ha cambiado. Consulta la nueva escena.');
      if(result.completed)updateAccess();
      return result;
    }
    function mount(state){
      if(!state||state.id!==c.id||state.version!==edition(c.id)||state.role!==paper)throw Error('No se pudo cargar tu papel. Abre otra vez el caso.');
      c.game?.destroy();
      c.game=window.DosMundos.mount(host,{state,role:paper,act});
      section(c);
    }
    async function changePaper(next){
      if(!data.editorialPreview||data.partner||!data.mansion||data.mode!=='duo'||!next||paper===next)return;
      paper=next;
      const target=next;
      c.game?.destroy();c.game=null;
      host.textContent='Abriendo el otro papel…';
      try{
        const result=await act({op:'inspect'});
        if(live(c)&&target===paper)mount(result.mansion);
      }catch(e){if(live(c)&&target===paper&&!c.blocked)error(c,e);}
    }
    c.mode=window.ModalidadJuego.create(frame,{roles:item.roles},data.mode,
      async mode=>{
        const result=await request(c,'mode',{mode,mansionEntry:true});
        reopen(c);return result;
      },changePaper,{
      series:true,caseId:c.id,mansionStart:!data.mansion,partner:data.partner,data,
      partners:(path,body)=>bridge.request(path,body),
      readState:()=>request(c,'pair-state'),readDossier:()=>request(c,'mansion'),
      onState:latest=>{
        if(!project(latest))return false;
        c.game?.update(latest.mansion);
        updateAccess();return true;
      },reopen:()=>reopen(c)
    });
    if(!data.mansion){
      welcome(c,c.mode.entry);
    }else{
      const head=el('header','ser-head');
      const menu=el('details','ser-menu'),body=el('div','ser-menu-body');
      const nav=el('nav');
      nav.append(link('Ver ficha',file(c.id)),link('Mi cuenta','/#perfil'),link('Retos extra','/#desafios?mundo='+route(c.id)));
      body.append(c.mode.entry,nav);
      menu.append(el('summary','','Menú de partida'),body);
      menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});
      head.append(link('Mis partidas','/#archivo','ser-back'),el('h1','',item.title),menu);
      frame.replaceChildren(head,host);mount(data.mansion);
    }
    c.mode.mount();
  }
  function render(value,bridge,container){
    const id=Number(value),host=document.getElementById(container);
    if(!host||!bridge)return;
    const identity=idOf(bridge);
    if(active?.id===id&&active.container===container&&active.identity===identity&&active.bridge===bridge){
      if(host!==active.frame.parentNode)host.replaceChildren(active.frame);
      section(active);return;
    }
    clear();
    const item=poster(id);
    host.removeAttribute('aria-busy');
    if(!item||!Number.isInteger(id)||id<1||id>48){
      host.replaceChildren(el('p','','No se encontró esta historia.'),link('Ver los juegos','/#casos'));return;
    }
    const frame=el('div','vd-player ser-player');frame.dataset.series=String(Math.ceil(id/12));frame.dataset.caseId=String(id);
    const c=active={id,identity,bridge,frame,item,container};
    host.replaceChildren(frame);
    if(!identity){error(c,{status:401});return;}
    frame.setAttribute('aria-busy','true');
    const pending=el('p','','Abriendo tu caso…');pending.setAttribute('role','status');frame.append(pending);
    (async()=>{
      try{
        c.data=await request(c,'mansion');
        if(live(c))build(c);
      }catch(e){if(live(c)&&!c.blocked)error(c,e);}
      finally{frame.removeAttribute('aria-busy');}
    })();
  }
  window.ValdemarPlayer={render:(id,bridge)=>render(id,bridge,'valdemar-player'),clear:()=>clear('valdemar-player')};
  Object.assign(window.Mundos,{
    game:()=>'<section id="md-game-host" aria-label="Mesa de juego"><p role="status">Abriendo tu caso…</p></section>',
    mountGame:(id,bridge)=>render(id,bridge,'md-game-host'),clear:()=>clear('md-game-host')
  });
})();
