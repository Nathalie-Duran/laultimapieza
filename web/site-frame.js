(() => {
  'use strict';
  const menu=document.getElementById('site-menu');
  if(!menu)return;
  const toggle=menu.querySelector('.site-menu-toggle');
  toggle.hidden=false;
  const setOpen=open=>toggle.setAttribute('aria-expanded',String(open));
  // Las páginas fuera de la aplicación conservan una navegación funcional sin JavaScript.
  const currentPath=location.pathname;
  if(currentPath==='/suscripcion/')menu.querySelector('[data-nav="planes"]')?.setAttribute('aria-current','page');
  if(currentPath==='/prologos/')menu.querySelector('.site-trial')?.setAttribute('aria-current','page');
  document.addEventListener('click',event=>{if(!menu.contains(event.target))setOpen(false);});
  menu.addEventListener('focusout',event=>{if(event.relatedTarget&&!menu.contains(event.relatedTarget))setOpen(false);});
  window.addEventListener('hashchange',()=>setOpen(false));
  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  menu.addEventListener('click',event=>{if(event.target.closest('a,[data-action]'))setOpen(false);});
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
      setOpen(false);toggle.focus();
    }
  });
  const access=window.AccountAccess;
  const alert=menu.querySelector('.companion-alert');
  const standalone=menu.classList.contains('standalone-menu');
  let generation=0;
  let contacts={incoming:[],outgoing:null}, currentUser=null, sequence=0;
  function display(next){
    contacts=next;
    const count=next.incoming.length;
    alert.hidden=!count;
    alert.textContent=count===1?'1 invitación de compañero':count+' invitaciones de compañero';
    window.dispatchEvent(new Event('companion-inbox'));
  }
  async function refresh(){
    const user=currentUser, run=++sequence;
    if(!user?.emailVerified||document.hidden)return;
    try {
      const token=await access.token();
      const response=await fetch('/api/partners/contacts',{headers:{Authorization:'Bearer '+token},cache:'no-store'});
      if(!response.ok)return;
      const next=await response.json();
      if(run===sequence&&currentUser===user&&access.user?.uid===user.uid)display(next);
    }catch{ /* The next visit or focus retries temporary connection failures. */ }
  }
  window.CompanionInbox={read:()=>contacts,refresh};
  window.addEventListener('focus',refresh);
  document.addEventListener('visibilitychange',refresh);
  setInterval(refresh,45000);
  async function update(user){
    const request=++generation;
    if(user?.uid!==currentUser?.uid||!user)display({incoming:[],outgoing:null});
    currentUser=user;
    refresh();
    if(!standalone)return;
    const signedIn=Boolean(user?.emailVerified);
    for(const a of menu.querySelectorAll('[data-nav-audience]'))a.hidden=(a.dataset.navAudience==='member')!==signedIn;
    menu.querySelector('.public-account-actions').hidden=signedIn;
    const management=menu.querySelector('.management-nav');
    management.hidden=true;
    if(!signedIn)return;
    try {
      const token=await access.token();
      const response=await fetch('/api/bootstrap',{headers:{Authorization:'Bearer '+token},cache:'no-store'});
      if(!response.ok)return;
      const data=await response.json();
      if(request===generation)management.hidden=data.membership?.canManage!==true;
    }catch{ /* Personal navigation remains available if membership cannot be checked. */ }
  }
  access?.ready.then(enabled=>{if(enabled)access.subscribe(update);}).catch(()=>{});
})();
