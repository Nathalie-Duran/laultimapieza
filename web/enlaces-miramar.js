// Fragments never reach the HTTP server. Keep account links and close the old
// catalogue both on direct entry and when restoring a tab from browser history.
(()=>{
  const account=document.currentScript.hasAttribute('data-aplicacion');
  function navigate(event){
    const hash=location.hash;
    const [page,query]=hash.split('?');
    const params=new URLSearchParams(query);
    const service=['#perfil','#gestion','#accesibilidad','#suscripcion','#equipo','#edicion-valdemar'].includes(page)||
      (page==='#planes'&&params.get('gestion')==='aviso');
    if(!account){
      if(service)location.replace('/aplicacion.html'+location.search+hash);
      return;
    }
    if(service||page==='#main')return;
    if(!hash){
      history.replaceState(history.state,'','/aplicacion.html'+location.search+'#perfil');
      return;
    }
    event?.stopImmediatePropagation();
    history.replaceState(history.state,'','/aplicacion.html#perfil');
    location.replace('/');
  }
  window.addEventListener('hashchange',navigate,true);
  window.addEventListener('pageshow',e=>{if(e.persisted)navigate(e);});
  navigate();
})();
