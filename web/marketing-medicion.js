(() => {
  'use strict';
  const storageKey='lup-medicion-pestana-v1';
  const channels=['google_org','google_pago','google','instagram','youtube','invitacion','desconocido'];
  let session=null;
  try {
    const saved=JSON.parse(sessionStorage.getItem(storageKey));
    if(saved?.consent===true && channels.includes(saved.channel) && Array.isArray(saved.counted))session=saved;
  } catch {}
  function channel(){
    const params=new URLSearchParams(location.search);
    const utm=(params.get('utm_source')||'').trim().toLowerCase();
    const medium=(params.get('utm_medium')||'').trim().toLowerCase();
    if(params.get('via')==='invitacion')return 'invitacion';
    if(['gclid','dclid','gbraid','wbraid'].some(key=>params.get(key)))return 'google_pago';
    if(['instagram','youtube'].includes(utm))return utm;
    let referrer;
    try {
      referrer=new URL(document.referrer);
    } catch { /* Entradas directas u origen oculto. */ }
    const host=referrer?.hostname.toLowerCase()||'';
    const googleHost=/(^|\.)google\.(es|com)$/.test(host);
    const searchReferrer=/^(www\.)?google\.(es|com)$/.test(host) && ['/', '/search', '/url'].includes(referrer.pathname);
    if(utm==='google' || (!utm && googleHost)){
      if(/^(cpc|ppc|paid|paid[-_ ]?search|sem|display|cpm|retargeting)$/.test(medium))return 'google_pago';
      if(utm==='google' && medium==='organic')return 'google_org';
      if(searchReferrer && !utm && !medium && !params.has('utm_campaign'))return 'google_org';
      return 'google';
    }
    if(/(^|\.)instagram\.com$/.test(host))return 'instagram';
    if(/(^|\.)(youtube\.com|youtu\.be)$/.test(host))return 'youtube';
    return 'desconocido';
  }
  function save(){
    try{if(session)sessionStorage.setItem(storageKey,JSON.stringify(session));else sessionStorage.removeItem(storageKey);}catch{}
  }
  const source=()=>session?{consent:true,channel:session.channel,route:session.demo?'demo':'directa'}:null;
  function record(event){
    if(!session)return;
    const current=session, key=event+'/'+source().route;
    if(current.counted.includes(key))return;
    current.counted.push(key);save();
    fetch('/api/metrics',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({event,...source()}),keepalive:true}).then(r=>{if(!r.ok)throw Error();}).catch(()=>{
      if(current!==session)return;
      current.counted=current.counted.filter(item=>item!==key);save();
    });
  }
  function route(){
    if(!session)return;
    const page=location.hash.slice(1).split('?')[0], path=location.pathname;
    if(page==='planes'||page==='alta-club'||page==='suscripcion'||path==='/suscripcion/'){
      record('planes');
      if(session.counted.includes('duo_resuelto/demo'))record('pase_tras_duo');
    }
  }
  let status;
  function message(value){if(status)status.textContent=value;else window.GameAccountBridge?.toast?.(value);}
  async function unlink(){
    const bridge=window.GameAccountBridge;
    if(!bridge?.isSignedIn?.()){
      if(window.AccountUI)window.AccountUI.open();
      message('Inicia sesión en tu cuenta y vuelve a pulsar «Desvincular el origen de mis próximos pagos».');
      return;
    }
    try{
      await bridge.request('/api/me/remove-payment-source',{});
      message('El origen de tus próximos cobros se mostrará como desconocido.');
    }catch{message('No se ha podido desvincular el origen de tus próximos pagos. Vuelve a intentarlo.');}
  }
  function consent(accepted){
    if(accepted===true && !session){
      session={consent:true,channel:channel(),demo:false,counted:[]};save();record('llegada');route();
    } else if(!accepted && session){
      session=null;save();
      if(window.GameAccountBridge?.isSignedIn?.())void unlink();
    }
    document.querySelectorAll('[data-medicion-opcional]').forEach(box=>{box.checked=Boolean(session);});
  }
  function demo(){
    if(!session)return;
    session.demo=true;save();record('inicia_demo');
  }
  // Observe only the stage shown in this tab, never a room code, player,
  // role, episode, response, or confidence. Restoring a game at the end
  // must not manufacture a start earlier in the funnel.
  const duoSteps={sala:'sala_espera',inicio:'duo_inicio',avance:'duo_avance',resuelto:'duo_resuelto'};
  function pareja(phase){
    if(!session||typeof phase!=='string'||!Object.hasOwn(duoSteps,phase))return;
    if(phase==='inicio'&&!session.counted.includes('inicia_demo/demo'))demo();
    else if(phase!=='sala'&&!session.demo){session.demo=true;save();}
    record(duoSteps[phase]);
  }
  window.MedicionComercial={source,consent,demo,pareja};
  const footer=document.querySelector('#site-footer')||document.querySelector('footer');
  if(footer){
    const details=document.createElement('details'),summary=document.createElement('summary'),label=document.createElement('label');
    summary.textContent='Medición opcional';
    const box=document.createElement('input');box.type='checkbox';box.dataset.medicionOpcional='';box.checked=Boolean(session);
    label.append(box,' Permitir que se cuenten en esta pestaña el canal de llegada, el avance en las demos y los prólogos y el recorrido hasta la suscripción. Si contratas, se relacionará el canal con los pagos de ese pase. Puedes desactivarlo aquí.');
    const unlinkControl=document.createElement(window.GameAccountBridge?'button':'a');
    if(window.GameAccountBridge){
      unlinkControl.type='button';unlinkControl.addEventListener('click',unlink);
    }else{unlinkControl.href='/#perfil?medicion=1';}
    unlinkControl.textContent='Desvincular el origen de mis próximos pagos';
    status=document.createElement('p');status.setAttribute('role','status');
    box.addEventListener('change',()=>consent(box.checked));details.append(summary,label,unlinkControl,status);footer.append(details);
    const openPreference=()=>{
      if(location.hash!=='#perfil?medicion=1')return;
      details.open=true;requestAnimationFrame(()=>unlinkControl.focus());
    };
    window.addEventListener('hashchange',openPreference);openPreference();
  }
  document.addEventListener('click',e=>{
    if(!session||window.ClubAccess?.canPlay)return;
    const link=e.target.closest('a[href],button[data-medicion]');
    if(!link||link.disabled)return;
    const step=link.dataset?.medicion;
    const url=link.href?new URL(link.href,location.href):null;
    if(url&&(url.origin!==location.origin||url.hash.includes('seccion=preguntas')))return;
    if(step==='prologo'||url?.pathname==='/pareja/'){record('clic_prologo');return;}
    if(step==='aviso'){record('aviso');return;}
    if(step!=='oferta'&&!(url&&(['#planes','#alta-club','#suscripcion'].includes(url.hash.split('?')[0])||
      (url.pathname==='/suscripcion/'&&!url.hash))))return;
    if(link.hasAttribute('data-c87-offer')){session.demo=true;save();}
    record(step!=='oferta'&&window.ClubAccess?.salesState==='waitlist'?'aviso':'oferta');
    if(link.hasAttribute('data-c87-offer') && window.ClubAccess?.salesState!=='waitlist'){
      // Keep the historical total used by the demo report in addition to the attributed event.
      record('plans_view');
    }
  },true);
  window.addEventListener('hashchange',route);
  route();
})();
