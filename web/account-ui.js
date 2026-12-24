(function(root){
  'use strict';
  let bridge,authMode='login',sequence=0,unsubscribe,lastIdentity;
  let authStatus='loading',afterAccess='';
  const A=()=>root.AccountAccess;
  const trial=()=>root.CuadernoMiramar?
    (new URLSearchParams(root.location?.hash?.split('?')[1]).get('seccion')==='pareja'?'/como-se-juega?modo=pareja':'/como-se-juega'):
    '/prologos/';
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const action=(label,name,primary=false)=>`<button type="button" class="button${primary?' primary':''}" data-action="${name}">${label}</button>`;
  function error(message){const box=document.querySelector('#auth-error');if(box)box.textContent=message;else bridge.toast(message);}
  const reviewingPass=()=>/^#planes\?revisar=[1-4]$/.test(root.location?.hash||'');
  function showAccountDialog(title,intro,body){
    bridge.modal(`<section class="auth-sheet"><header class="auth-sheet-head"><h2 id="modal-title" tabindex="-1">${title}</h2></header>
      <div class="auth-sheet-body">${intro?'<p class="auth-intro">'+intro+'</p>':''}${body}</div></section>`);
    const heading=document.querySelector('#modal .auth-sheet h2');
    heading?.focus({preventScroll:true});
    const dialog=heading?.closest?.('dialog');
    if(dialog)dialog.scrollTop=0;
  }
  function verification(){
    const intro='Abre el enlace que te hemos enviado a <strong class="auth-email">'+esc(A().user?.email)+'</strong>. '+(reviewingPass()?'Después, vuelve aquí para revisar tu suscripción antes del pago.':'Después, vuelve aquí para continuar.');
    showAccountDialog('Confirma tu correo',intro,`<p class="auth-note">Si no lo ves, revisa el correo no deseado.</p>
      <div class="account-actions">${action('Ya he confirmado el correo','auth-check',true)}${action('Reenviar correo','auth-resend')}</div>
      <p id="auth-error" class="auth-error" role="alert"></p><div class="auth-switch">${action('Cerrar sesión','auth-logout')}</div>`);
  }
  function open(mode='login'){
    if(!bridge)return;
    if(authStatus==='loading'){
      showAccountDialog('Abriendo tu cuenta','','<p role="status" data-auth-loading>Conectando con el servicio de acceso…</p>');
      const pending=document.querySelector('#modal [data-auth-loading]');
      A().ready.catch(()=>{}).then(()=>{if(pending?.isConnected&&pending.closest('dialog')?.open)open(mode);});
      return;
    }
    if(authStatus!=='ready'){
      const message=authStatus==='error'?'No se ha podido conectar con el servicio de cuentas.':'El acceso con cuenta está desactivado en este momento.';
      showAccountDialog('Acceso a tu cuenta',message,authStatus==='error'?action('Reintentar conexión','auth-reload',true):root.CuadernoMiramar?'<a class="button" href="'+trial()+'">Jugar sin registro</a>':'<a class="button" href="/#casos">Explorar los juegos</a>');
      return;
    }
    if(A().user&&!A().user.emailVerified){verification();return;}
    const previous=document.querySelector('#modal[open] #account-form');
    const email=previous?.elements.namedItem('email')?.value||'';
    const remember=previous?.elements.namedItem('remember')?.checked===true;
    authMode=mode;
    const register=mode==='register',reset=mode==='reset',buying=reviewingPass();
    const title=reset?'Recupera tu contraseña':register?(buying?'Crea tu cuenta para suscribirte':'Crea tu cuenta gratis'):(buying?'Entra para revisar tu suscripción':'Entra en tu cuenta');
    const intro=reset?'Te enviaremos un enlace a tu correo para cambiar la contraseña.':buying?'Antes de pagar podrás revisar el precio y los juegos de tu suscripción.':register?'Tu perfil es gratis. La suscripción a las historias completas se contrata aparte.':'Retoma tus partidas y consulta tus invitaciones.';
    const submit=reset?'Enviar enlace':register?(buying?'Crear mi cuenta y continuar':'Crear mi cuenta'):(buying?'Entrar y continuar':'Iniciar sesión');
    const google=reset?'':`<button type="button" class="button auth-provider" data-action="auth-google">Continuar con Google</button><div class="auth-divider">o con tu correo</div>`;
    const nickname=register?'<label class="auth-field" for="account-name">Nombre o alias<input id="account-name" name="name" required minlength="2" maxlength="32" autocomplete="nickname"></label>':'';
    const password=reset?'':`<div class="auth-field"><div class="auth-label-row"><label for="account-password">Contraseña</label>
      ${register?'':'<button type="button" class="auth-text" data-action="auth-reset">¿La has olvidado?</button>'}</div>
      <div class="auth-password"><input id="account-password" name="password" type="password" required maxlength="128" autocomplete="${register?'new-password':'current-password'}"${register?' minlength="12" aria-describedby="password-help"':''}>
      <button type="button" class="auth-reveal" data-action="auth-show-password" aria-controls="account-password" aria-pressed="false">Mostrar</button></div>
      ${register?'<small id="password-help">Usa al menos 12 caracteres.</small>':''}</div>
      <label class="auth-remember"><input name="remember" type="checkbox">Mantener la sesión en este dispositivo</label>`;
    const alternate=reset?action('Volver a iniciar sesión','auth-login'):register?action('Ya tengo cuenta','auth-login'):'¿Aún no tienes cuenta? '+action('Crear cuenta gratis','auth-register');
    showAccountDialog(title,intro,`${google}<form id="account-form" class="auth-form" data-mode="${mode}">
      ${nickname}<label class="auth-field" for="account-email">Correo electrónico<input id="account-email" name="email" type="email" required maxlength="254" autocomplete="email" inputmode="email" placeholder="tu@correo.com"></label>
      ${password}<div id="auth-error" class="auth-error" role="alert"></div><button class="button primary wide" type="submit">${submit}</button></form>
      <div class="auth-switch">${alternate}</div><p class="auth-privacy"><a href="/privacidad.html#cuenta" target="_blank" rel="noopener">Privacidad de la cuenta</a>${!buying&&!reset?'<a href="'+trial()+'">Jugar sin registro</a>':''}</p>`);
    const form=document.querySelector('#modal #account-form');
    if(form&&email)form.elements.namedItem('email').value=email;
    const checkbox=form?.elements.namedItem('remember');
    if(checkbox)checkbox.checked=remember;
  }

  async function changed(user,force=false){
    const identity=user?user.uid+':'+user.emailVerified:'signed-out';
    if(!force&&identity===lastIdentity)return;lastIdentity=identity;
    const run=++sequence;
    bridge.reset();
    if(!user){bridge.render();return;}
    if(!user.emailVerified){bridge.render();verification();return;}
    bridge.loading(true);
    try{
      await bridge.load();if(run!==sequence)return;
      bridge.loading(false);bridge.close();if(afterAccess){const destination=afterAccess;afterAccess='';if(location.hash!==destination)location.hash=destination;}bridge.render();
      if(/^#planes\?revisar=[1-4]$/.test(location.hash))document.getElementById('pass-review-title')?.focus();
    }
    catch(e){if(run!==sequence)return;bridge.loading(false);bridge.render();bridge.toast(e.message);}
  }
  async function logout(){
    ++sequence;afterAccess='';
    try{await A().logout();}
    catch{bridge.toast('No se pudo cerrar el acceso. Vuelve a pulsar «Cerrar sesión».');return;}
    lastIdentity=undefined;bridge.reset();bridge.close();location.replace('/');
  }
  function signInPanel(){
    if(A().user&&!A().user.emailVerified)return `<section class="account-card"><span class="eyebrow sage">TU CUENTA</span><h1>Confirma tu correo.</h1><p>Verifica ${esc(A().user.email)} para empezar a guardar tus partidas.</p><div class="account-actions">${action('Comprobar verificación','auth-check',true)}${action('Reenviar correo','auth-resend')}${action('Cerrar sesión','auth-logout')}</div></section>`;
    if(A().user)return `<section class="account-card"><h1>Recuperemos tus partidas.</h1><p>No hemos podido cargar tu cuenta. Tu progreso guardado se conserva.</p><div class="account-actions">${action('Volver a conectar','auth-retry',true)}${action('Cerrar sesión','auth-logout')}</div></section>`;
    return `<section class="account-card"><span class="eyebrow sage">TUS DECISIONES, CONTIGO</span><h1>Tu próxima historia<br><em>empieza aquí.</em></h1><p>Crea tu perfil gratis para recibir invitaciones. Las historias completas requieren una suscripción.</p><div class="account-actions">${action('Crear cuenta gratis','auth-register',true)}${action('Ya tengo cuenta','auth-login')}</div><a class="auth-guest-link" href="${trial()}">Probar en pareja sin cuenta</a></section>`;
  }
  function localArchive(){try{const value=JSON.parse(localStorage.getItem('ultima-pieza-v2')||'null');return value&&Array.isArray(value.profiles)&&Array.isArray(value.sessions)?value:null;}catch{return null;}}
  function accountCard(){const local=root.CuadernoMiramar?null:localArchive();return `<section class="account-card"><span class="eyebrow sage">TU CUENTA</span><p class="auth-email">${esc(A().user?.email||'')}</p><p>${root.CuadernoMiramar?'Las partidas y las piezas de La otra hija se guardan en este navegador.':'Tu perfil y tu progreso guardado se conservan.'}</p><div class="account-actions">${local?.sessions.length?action('Recuperar partidas de este navegador','auth-import'):''}${action('Cerrar sesión','auth-logout')}</div></section>`;}
  function header(){return A().user?action('Cerrar sesión','auth-logout'):action('Iniciar sesión','auth-login');}
  async function start(value){
    bridge=value;
    try{const active=await A().ready;authStatus=active?'ready':'disabled';bridge.cloud(active);bridge.loading(false);if(active){unsubscribe=A().subscribe(changed);}else bridge.render();}
    catch{authStatus='error';bridge.cloud(true);bridge.loading(false);bridge.reset();bridge.render();bridge.toast('No hemos podido conectar con el servicio de cuentas. Recarga la página para volver a intentarlo.');}
  }
  document.addEventListener('submit',async event=>{
    if(event.target.id==='import-local-form'){
      event.preventDefault();const form=event.target,submit=form.querySelector('[type="submit"]');if(submit.disabled)return;submit.disabled=true;
      const uid=String(new FormData(form).get('profile')),local=localArchive(),sessions=(local?.sessions||[]).filter(s=>s.members?.some(m=>m.userId===uid)),accountId=A().user?.uid,run=sequence;let count=0;
      try{for(const session of sessions){if(run!==sequence||!accountId||A().user?.uid!==accountId)return;await bridge.importLocal(session,uid);count++;}if(run!==sequence)return;bridge.close();bridge.render();bridge.toast(`${count} partidas recuperadas en tu cuenta.`);}catch(e){error(`${count} partidas recuperadas. ${e.message} Puedes reintentar sin duplicarlas.`);}finally{submit.disabled=false;}return;
    }
    if(event.target.id!=='account-form')return;
    event.preventDefault();const form=event.target,submit=form.querySelector('[type="submit"]');if(submit.disabled)return;
    submit.disabled=true;const values=new FormData(form);error('');
    try{
      const email=String(values.get('email')||'').trim(),password=String(values.get('password')||''),remember=values.get('remember')==='on';
      if(form.dataset.mode==='reset'){
        await A().reset(email);showAccountDialog('Revisa tu correo','Si existe una cuenta con ese correo, recibirás un enlace para cambiar la contraseña.',action('Volver a iniciar sesión','auth-login',true));
      }else if(form.dataset.mode==='register'){
        const name=String(values.get('name')||'').trim();if(name.length<2||name.length>32)throw new Error('Escribe un nombre de entre 2 y 32 caracteres.');
        afterAccess=A().returnRoute();await A().register(name,email,password,remember);verification();
      }else await A().login(email,password,remember);
    }catch(e){if(!A().user)afterAccess='';error(A().error(e));}finally{submit.disabled=false;}
  });
  document.addEventListener('click',async event=>{
    const control=event.target.closest('[data-action]'),name=control?.dataset.action;if(!name?.startsWith('auth-'))return;
    event.preventDefault();if(control.disabled)return;
    if(['auth-login','auth-register','auth-reset'].includes(name)){open(name.slice(5));return;}
    if(name==='auth-reload'){root.location.reload();return;}
    if(name==='auth-show-password'){const input=document.querySelector('#account-password');if(input){input.type=input.type==='password'?'text':'password';control.textContent=input.type==='text'?'Ocultar':'Mostrar';control.setAttribute('aria-pressed',String(input.type==='text'));}return;}
    control.disabled=true;error('');
    try{
      if(name==='auth-logout')await logout();
      if(name==='auth-google'){if(authMode==='register')afterAccess=A().returnRoute();await A().google(!!document.querySelector('[name="remember"]')?.checked);}
      if(name==='auth-resend'){await A().resend();error('Correo enviado. Revisa también la carpeta de correo no deseado.');}
      if(name==='auth-check'){const user=await A().refresh();if(user.emailVerified)await changed(user,true);else error('El correo aún no está confirmado. Abre el enlace y vuelve a comprobarlo.');}
      if(name==='auth-retry')await changed(A().user,true);
      if(name==='auth-import'){
        const local=localArchive();if(!local?.profiles.length)throw new Error('No hay perfiles locales para recuperar.');
        bridge.modal(`<h2 id="modal-title">Recupera tu recorrido.</h2><p>Elige tu antiguo perfil de este navegador. Guardaremos una copia individual de sus partidas en tu cuenta. Las partidas compartidas en este dispositivo se convertirán en partidas en solitario.</p><p class="micro">Se conserva el recorrido y se recalculan los puntos con las reglas actuales. El original seguirá en este navegador. Recuperarlas otra vez no las duplica.</p><form id="import-local-form" class="auth-form"><label class="field">Tu antiguo perfil<select name="profile" required>${local.profiles.map(p=>`<option value="${esc(p.userId)}">${esc(p.name)}</option>`).join('')}</select></label><p id="auth-error" class="auth-error" role="alert"></p><button type="submit" class="button primary">Guardar una copia en mi cuenta</button></form>`);
      }
    }catch(e){if(!A().user)afterAccess='';error(A().error(e));}finally{control.disabled=false;}
  });
  // Back/forward-cache restoration must reconcile the currently signed-in account.
  window.addEventListener('pageshow',event=>{if(event.persisted&&bridge?.isCloud())changed(A().user,true);});
  root.AccountUI={start,open,signInPanel,accountCard,header,expired:logout};
})(window);
