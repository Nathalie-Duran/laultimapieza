(function(root){
'use strict';
let state={canPlay:false},config={},configStatus='loading';
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const noticeKey='lup-opening-notice-v1';
let noticeReceipt='';
try{noticeReceipt=localStorage.getItem(noticeKey)||'';}catch{}
function openingAction(){
 return noticeReceipt||state.waitlist?{label:'Ver mi aviso de apertura',target:'pase-aviso-titulo'}:{label:'Avísame cuando abra',target:'pase-correo-apertura'};
}
function publicOfferAction(){
 if(root.CuadernoMiramar)return {href:'#suscripcion',label:'Mi suscripción'};
 if(configStatus!=='ready')return {href:'/#planes',label:'Ver la suscripción'};
 if(config.checkoutAvailable)return {href:'/#alta-club',label:'Suscribirme'};
 return {href:'/#alta-club',label:noticeReceipt||state.waitlist?openingAction().label:'Ver la suscripción'};
}
function interest(withHeading=true){
 if(state.waitlist)return '<section class="waiting-interest"><h3 id="pase-aviso-titulo" tabindex="-1">Ya estás en la lista de apertura</h3><p>Te avisaremos por correo cuando se abra la suscripción.</p><button class="button" data-action="waitlist" data-enabled="false">Retirar el aviso de mi cuenta</button></section>';
 if(noticeReceipt)return '<section class="waiting-interest"><h3 id="pase-aviso-titulo" tabindex="-1">Ya has pedido el aviso</h3><p>Recibirás un correo cuando puedas suscribirte.</p><form class="postal-list-form" data-notice="remove"><button class="button" type="submit">Retirar mi solicitud</button><p role="status"></p></form></section>';
 return `<section class="waiting-interest">
   ${withHeading?'<h3>¿Te avisamos cuando abra?</h3>':''}
   <form class="postal-list-form" data-notice="join">
     <label>Tu correo electrónico<input id="pase-correo-apertura" type="email" name="email" inputmode="email" autocapitalize="none" spellcheck="false" maxlength="254" autocomplete="email" placeholder="tu@correo.es" required></label>
     <label class="notice-consent"><input type="checkbox" name="consent" required> <span>Quiero recibir un correo cuando se abra la suscripción.</span></label>
     <button class="button primary" type="submit">Avisarme de la apertura</button>
     <p class="micro">Puedes retirar el aviso desde este navegador. <a href="/privacidad.html#avisos">Cómo usamos tu correo</a></p>
     <p role="status"></p>
   </form>
 </section>`;
}
if(typeof document!=='undefined')document.addEventListener('click',event=>{if(event.target.closest?.('[data-reload-offer]'))root.location.reload();});
if(typeof document!=='undefined')document.addEventListener('submit',async event=>{
 const form=event.target;if(!form.matches?.('form[data-notice]'))return;
 event.preventDefault();const button=form.querySelector('button'),status=form.querySelector('[role=status]');if(button.disabled)return;
 const join=form.dataset.notice==='join';button.disabled=true;status.textContent='Guardando…';
 try{
   const payload=join?{email:form.elements.email.value,consent:form.elements.consent.checked,referralMetrics:root.InvitationCounts?.enabled===true}:{receipt:noticeReceipt};
   const response=await fetch('/api/opening-notice',{method:join?'POST':'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
   const result=await response.json();if(!response.ok||result.accepted!==true)throw Error(result.error||'No hemos podido guardar el cambio. Vuelve a intentarlo.');
   noticeReceipt=join?result.receipt:'';try{if(join)localStorage.setItem(noticeKey,noticeReceipt);else localStorage.removeItem(noticeKey);}catch{}
   const section=form.closest('.waiting-interest');
   if(section.hasAttribute('data-manage-notice')){
     section.innerHTML='<h3 tabindex="-1">Solicitud de retirada procesada</h3><p>Si el aviso estaba vinculado a este resguardo, ha quedado retirado.</p>';
   }else section.outerHTML=interest();
   const shortcut=document.querySelector('[data-opening-action]');
   if(shortcut){const next=openingAction();shortcut.textContent=next.label;shortcut.dataset.target=next.target;}
   const next=document.querySelector('.waiting-interest h3');if(next){next.tabIndex=-1;next.focus();}
 }catch(error){status.textContent=error.message||'No hay conexión. Vuelve a intentarlo.';button.disabled=false;}
});
const seasonNames=['El club de las coartadas','La oficina de los martes','La curva de los ausentes','La deuda del monzón'];
const seasonRoutes=['casos','expedicion','umbravia','necropolis'];
function passMap(number,held){
 const paid=new Set(held?.paidBlocks||[]);
 return `<section class="pase-recorrido" aria-labelledby="pase-progresion"><h2 id="pase-progresion">Así completas una temporada</h2>
  <ol class="pase-bloques">${[1,2,3].map(block=>`<li${paid.has(block)?' class="pase-abonado"':''}><small>Cuota ${block}${paid.has(block)?' · abonada':''}</small><span class="pase-bloque-juegos">Juegos</span><strong>${(block-1)*4+1}–${block*4}</strong></li>`).join('')}</ol>
  <p>Al terminar los doce juegos de ${seasonNames[number-1]}, ${number===4?'completas la última temporada.':'puedes jugar los bloques que ya hayas abonado de la siguiente temporada.'} <a href="/#tableros">Ver las temporadas</a></p></section>`;
}
function blockGames(number,block){
 const offset=(number-1)*12,first=offset+(block-1)*4+1;
 const catalog=number===1?root.ValdemarCatalog?.items:root.MundosCatalogo;
 const games=(catalog||[]).filter(game=>game.id>=first&&game.id<first+4);
 if(!games.length)return '';
 const month=(number-1)*3+block;
 return `<section class="pase-seleccion" aria-labelledby="pase-juegos"><header class="pase-seccion"><p class="pase-supra">${month===1?'Especial «Los que cobraron mi muerte» y ':''}${seasonNames[number-1]}</p><h2 id="pase-juegos">${month===1?'Tu primer mes':'Tus juegos del mes '+month}</h2></header>
  <ol class="pase-caratulas">${games.map(game=>{
   const id=String(game.id).padStart(2,'0');
   const link=number===1?'/valdemar/'+id+'/':'/#'+seasonRoutes[number-1]+'?lugar='+(game.id-offset)+'&amp;seccion=ficha';
   const image=number===1?game.image:'/escena-'+game.id+'.jpg';
   const clue=game.question||game.place;
   return `<li><a href="${link}"><img src="${esc(image)}" alt="" width="400" height="248" loading="lazy" decoding="async"><div class="pase-cartela"><small>Juego ${id}${game.duration?' · '+esc(game.duration):''}</small><strong>${esc(game.title)}</strong>${clue?'<p>'+esc(clue)+'</p>':''}</div></a></li>`;
  }).join('')}</ol></section>`;
}
function adminCard(standalone=false){
 const invoices=state.hasCustomer===true?'<button class="editorial-link" data-action="billing-portal">Ver mis facturas</button>':'';
 if(renewalRequested())return '<section class="account-card">'+renewalControls()+invoices+'</section>';
 const title=standalone?'h1':'h2';
 const subheading=standalone?'h2':'h3';
 const billing=state.hasCustomer===false?'<p>Tu acceso editorial es gratuito. Esta cuenta no tiene una suscripción de pago.</p>':invoices+renewalControls();
 return `<section class="pase-temporada editorial-pass${standalone?'':' editorial-embedded'}">
  <div class="editorial-cover"><div class="editorial-intro"><p class="pase-supra">Acceso editorial</p><${title}>48 juegos abiertos</${title}>
   <p>Elige un misterio de cualquiera de las cuatro temporadas o continúa una partida guardada.</p>
   <div class="editorial-actions"><a class="editorial-primary" href="/#casos">Elegir un juego <span aria-hidden="true">→</span></a><a class="editorial-link" href="/#archivo">Mis partidas</a></div></div>
   <a class="editorial-atlas" href="/#tableros"><img src="/atlas-cuatro-mundos.webp" alt="" width="900" height="600" decoding="async"><span>Mapa de temporadas <b aria-hidden="true">→</b></span></a></div>
  <div class="editorial-services"><section><${subheading}>Jugar en pareja</${subheading}><p>Guarda a tu compañero en Mi cuenta. Después, abrid el mismo juego y elegid «En pareja» desde vuestras cuentas.</p>
   <a class="editorial-link" href="/#perfil?seccion=pareja">Ver mi compañero de juego</a></section>
   <section><${subheading}>Facturación personal</${subheading}>${billing}</section></div>
  ${standalone?'<a class="editorial-link editorial-help" href="/#planes?seccion=preguntas">Preguntas frecuentes</a>':''}</section>`;
}
function catalogPaid(access){return (access?.seasons||[]).reduce((sum,season)=>sum+season.paidBlocks.length,0)>=12;}
function duesRemaining(access,held){
 if(catalogPaid(access))return false;
 if(access?.billingPlan==='season')return Boolean(held&&held.paidBlocks.length<3);
 return true;
}
function monthlyPrice(){
 const regular=config.partnerOffer?.regularAmountCents;
 const cents=config.partnerOffer?.currency==='eur'&&Number.isSafeInteger(regular)&&regular>0?regular:2995;
 return new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(cents/100).replace(/\s/g,' ');
}
function partnerTerms(){
 return config.partnerOffer?.percentOff===50 && config.partnerOffer?.regularAmountCents===2995 && config.partnerOffer?.currency==='eur' ? config.partnerOffer : null;
}
function partnerOfferCard(signed,qualified){
 const heading=qualified?'Tu próxima renovación tiene un 50 % de descuento':'Un 50 % en las renovaciones de ambos';
 const message=qualified?'Cada uno mantiene el descuento mientras os tengáis elegidos mutuamente en el perfil y los dos tengáis una suscripción personal activa.':'Cada uno necesita su propia cuenta y su propio pase. La primera cuota suma <strong>59,90 € entre ambos</strong> si empezáis a la vez. Al retomar también se paga la tarifa completa.';
 const conditions=qualified?'':'<p>Guardad el correo verificado del otro en vuestro perfil. El descuento empieza en la próxima renovación de cada uno y continúa mientras ambos tengáis la suscripción activa y os mantengáis elegidos.</p>';
 return `<section class="pase-pareja"><h3>${heading}</h3><p>${message}</p>${conditions}${signed?'<a href="/#perfil?seccion=pareja">Ver mi compañero de juego</a>':''}</section>`;
}
function questions(){
 return `<section class="pase-preguntas" aria-labelledby="pase-faq"><h1 id="pase-faq" tabindex="-1">Preguntas frecuentes</h1>
   <h2>Cuenta y acceso</h2>
   <details><summary>¿Puedo probar una historia antes de suscribirme?</summary><p>En La cinta 87 investigas la última emisión de Radio Valdemar. Escucha la señal o lee su transcripción y contrástala con las fichas del archivo. Puedes probarla sin cuenta. <a href="/cinta-87.html">Abrir la demo</a></p></details>
   <details><summary>¿Crear una cuenta es gratis?</summary><p>Sí. Puedes registrarte sin tarjeta y elegir tu nombre de juego. La demo de La cinta 87 también está abierta sin registro. <a href="/#perfil">Abrir mi perfil</a></p></details>
   <h2>Juego en pareja</h2>
   <details><summary>¿Necesitamos dos cuentas para jugar en pareja?</summary><p>En la demo La cinta 87 podéis jugar sin cuenta desde dos dispositivos. Una persona crea la sala y la otra entra con el código. <a href="/pareja/?caso=87">Jugar en pareja</a></p><p>En las aventuras del pase, cada persona entra con su propia cuenta. En la sección Pareja de Mi cuenta, guarda el correo verificado de tu compañero y pídele que guarde el tuyo. Cada cuenta puede tener un solo compañero a la vez. Cuando tengáis acceso al mismo caso, abridlo desde vuestras cuentas y pulsad «En pareja» dentro del juego. <a href="/#perfil?seccion=pareja">Elegir a mi compañero</a></p></details>
   <details><summary>¿Cómo se reparten los papeles en las aventuras del pase? ¿Puedo jugar a solas?</summary><p>El primero que pulsa «En pareja» en ese caso lleva el papel 1. Cuando su compañero pulsa «En pareja», recibe el papel 2. Cada uno ve las pistas de su carpeta y las pruebas comunes. Comparad lo que habéis encontrado para decidir juntos. En solitario puedes ver ambos expedientes. Si cambias de modalidad, conservas el avance.</p></details>
   ${partnerTerms()? `<details><summary>¿Cuándo empieza y cuándo termina el descuento de pareja?</summary><p>Al contratar o retomar un pase, la primera cuota personal es de ${monthlyPrice()} con IVA. Cuando los dos os habéis elegido en el perfil y ambos tenéis una suscripción personal activa, cada uno obtiene un 50 % de descuento en su próxima renovación y en las siguientes. Si cambiáis de compañero o uno deja de tener la suscripción activa, las próximas cuotas vuelven a la tarifa general. Las facturas ya emitidas conservan su importe. <a href="/#perfil?seccion=pareja">Gestionar mi compañero</a></p></details>`:'' }
   <h2>Desbloqueos y llaves</h2>
   <details><summary>¿Cuántos juegos se abren y cuánto dura cada uno?</summary><p>Cada cuota mensual abona cuatro juegos. Si empiezas desde el principio, la primera abre los juegos 01 a 04. La segunda suma los casos 05 a 08 y la tercera completa los doce con los casos 09 a 12. Cada caso tiene dos escenas de prólogo y seis de continuación. El tiempo depende de lo que tardéis en descubrir las pistas. Puedes volver al punto guardado desde <a href="/#archivo">Mis partidas</a>.</p></details>
   <details><summary>¿Para qué sirven las llaves?</summary><p>El nuevo pase incluye una llave al contratar y otra en cada renovación confirmada. Los retos de los dos primeros bloques de cada temporada dan una llave. Los del tercer bloque dan dos. Cada temporada tiene también una sala con seis minijuegos que se abre con su primera aventura. En la Sala de Ada, reúne los seis hallazgos y resuelve la deducción final para ganar una llave de «El club de las coartadas». En las otras tres salas puedes ganar hasta ocho llaves por sala al resolver sus estaciones. También ganas una llave con tu primer desenlace en cada aventura. En pareja, cada participante recibe la suya. Repetir una prueba o la aventura conserva el primer premio. Una pista orientativa cuesta una llave, una pista detallada dos y la solución explicada tres. En pareja, paga quien pide la pista y ambos pueden leerla. <a href="/#desafios">Explorar Retos extra</a></p></details>
   <details><summary>¿Qué ocurre si me salto un desafío diario o una misión semanal?</summary><p>Tu partida y tus llaves se conservan. Desde el primer caso de «El club de las coartadas» puedes jugar una prueba diaria por una llave y una misión de tres etapas por dos llaves cada semana. Cada edición indica cuándo cierra, en horario de Madrid. <a href="/#desafios?seccion=calendario">Abrir el calendario compartido</a></p></details>
   <details><summary>¿Cómo paso a la siguiente temporada?</summary><p>Al guardar los doce desenlaces de una temporada puedes jugar los bloques ya abonados de la siguiente. Cada cuota nueva se acumula aunque avances más despacio. <a href="/#tableros">Ver las cuatro temporadas en orden</a></p></details>
   <h2>Cobros, privacidad y avisos</h2>
   <details><summary>¿Cómo gestiono o cancelo mi suscripción?</summary><p>Abre la gestión de la baja. Si tienes una renovación pendiente, verás la fecha hasta la que puedes jugar. Para detener los próximos cobros, pulsa «Confirmar la baja». Conservas el periodo abonado y puedes terminar las temporadas pagadas por completo, en orden.</p><p>${renewalLink()}</p></details>
   <details><summary>¿Qué datos guardáis y cómo puedo gestionarlos?</summary><p>La cuenta conserva tus partidas, etapas y desenlaces para que puedas volver a ellos. La demo en solitario recuerda tu avance en el navegador. En la demo en pareja, el código conecta los dos dispositivos a una sala compartida. Consulta tus controles o escribe al Equipo de LaUltimaPieza.es en <a href="mailto:info@laultimapieza.es">info@laultimapieza.es</a> para ejercer tus derechos. <a href="/privacidad.html">Ver privacidad y datos</a></p></details>
   <details><summary>¿Puedo retirar el aviso de apertura?</summary><p>Abre la gestión de avisos en el navegador donde lo solicitaste. Si usas otro dispositivo, puedes retirarlo desde una cuenta con ese mismo correo verificado. <a href="/#planes?gestion=aviso">Gestionar mi aviso</a></p></details>
 </section>`;
}
function noticeManagement(){
 const signed=root.GameAccountBridge?.isSignedIn?.();
 const browser=noticeReceipt?'<form class="postal-list-form" data-notice="remove"><button class="button" type="submit">Retirar mi solicitud</button><p role="status"></p></form>':
   '<p>Este navegador no conserva el resguardo de un aviso de apertura.</p>';
 const account=signed?'<button type="button" class="button" data-action="waitlist" data-enabled="false">Retirar los avisos de mi correo verificado</button>':
   '<button type="button" class="button" data-action="auth-login">Entrar con mi cuenta</button>';
 return `<section class="pase-temporada"><div class="pase-detalle"><article class="pase-ficha"><p class="pase-supra">Privacidad y datos</p><h1>Gestionar mi aviso</h1>
 <div class="waiting-interest" data-manage-notice><h3 tabindex="-1">Aviso de apertura</h3>${browser}</div>
 <p>Con una cuenta que tenga el mismo correo verificado también puedes retirar el aviso que solicitaste desde otro navegador.</p>${account}
 <p class="pase-links"><a href="/privacidad.html#avisos">Privacidad del aviso</a> · <a href="${root.CuadernoMiramar?'#suscripcion':'/suscripcion/'}">Volver al pase</a></p>
 </article></div></section>`;
}
const renewalRoute='#suscripcion?seccion=baja';
const renewalTitle='Dar de baja mi suscripción';
let review=null;
function renewalLink(){
 return '<a href="/'+renewalRoute+'">'+renewalTitle+'</a>';
}
function renewalRequested(){return root.location?.hash===renewalRoute;}
function renewalDate(value){
 const date=new Date(value);
 return value&&Number.isFinite(date.getTime())?date.toLocaleDateString('es-ES',{timeZone:'Europe/Madrid',day:'numeric',month:'long',year:'numeric'}):'';
}
function renewalResult(info){
 const date=renewalDate(info?.effectiveAt);
 const until=date?' El periodo abonado termina el '+date+'.':'';
 switch(info?.status){
  case 'scheduled':return '<h4>Baja programada</h4><p>Ya has detenido las renovaciones.'+until+'</p>';
  case 'ending':return '<h4>Último periodo abonado</h4><p>Tu pase termina sin otra renovación.'+until+'</p>';
  case 'ended':return '<h4>Suscripción finalizada</h4><p>Esta suscripción ya no se renueva.</p>';
  case 'none':return '<h4>Sin renovaciones pendientes</h4><p>No tienes una suscripción personal que se renueve.</p>';
  default:return '';
 }
}
function renewalMessage(){
 if(!root.GameAccountBridge?.isSignedIn?.())return '<p>Inicia sesión con la cuenta con la que contrataste el pase para consultar o cancelar su renovación.</p><button type="button" class="button primary" data-action="auth-login">Iniciar sesión</button>';
 if(state.hasCustomer===false)return '<p>'+(state.role==='admin'?'Tu acceso editorial es gratuito. ':'')+'Esta cuenta no tiene una suscripción de pago. No hay renovaciones que cancelar.</p>';
 if(state.hasCustomer!==true)return '<p>No hemos podido comprobar si esta cuenta tiene una suscripción. Recarga la página para volver a consultarlo.</p><button class="button" type="button" data-reload-offer>Volver a comprobar</button>';
 if(review?.error)return '<p role="alert">'+esc(review.error)+'</p><button type="button" class="button" data-renewal="retry">Volver a comprobar</button>';
 if(!review?.result)return '<p>Consultando tu suscripción…</p>';
 if(review.result.status!=='available')return renewalResult(review.result);
 if(review.saving)return '<p>Guardando la baja…</p>';
 return '<h4>¿Confirmas la baja de tu suscripción?</h4><p>Podrás jugar hasta el <strong>'+esc(renewalDate(review.result.effectiveAt))+'</strong>. Si confirmas, se detendrán las próximas renovaciones. Conservarás tu cuenta y tus partidas.</p><div class="renewal-buttons"><button class="button renewal-confirm" type="button" data-renewal="confirm">Confirmar la baja</button><a class="button" href="/#suscripcion" data-renewal="back">Mantener mi suscripción</a></div>';
}
function renewalControls(){
 if(!renewalRequested()){
  const status=state.hasCustomer===true&&state.renewal?.status!=='none'?renewalResult(state.renewal):'';
  return '<section class="renewal-controls" aria-label="Baja de la suscripción"><a class="button renewal-open" href="/'+renewalRoute+'" data-renewal="review">'+renewalTitle+'</a>'+status+'</section>';
 }
 return '<section class="renewal-controls" aria-labelledby="baja-titulo"><h3 id="baja-titulo" tabindex="-1">'+renewalTitle+'</h3><div class="renewal-status" aria-live="polite">'+renewalMessage()+'</div></section>';
}
function refreshRenewalMessage(){
 const label=document.querySelector('.renewal-status');
 if(!label)return;
 const refocus=label.contains(document.activeElement);
 label.innerHTML=renewalMessage();
 if(refocus||document.activeElement===document.body)document.getElementById('baja-titulo')?.focus({preventScroll:true});
}
async function checkRenewal(entry,confirmation){
 try{
  const bridge=root.GameAccountBridge,path='/api/billing/cancellation';
  const result=confirmation?await bridge.request(path,{confirm:true,confirmation},'POST'):await bridge.request(path,undefined,'GET');
  if(review!==entry||!renewalRequested())return;
  if(result?.status==='available'&&!confirmation&&typeof result.confirmation==='string'&&result.confirmation&&renewalDate(result.effectiveAt)){
   entry.result=result;
  }else if(renewalResult(result)){
   entry.result=result;
   state={...state,renewal:{status:result.status,effectiveAt:result.effectiveAt}};
  }else throw Error('No hemos podido verificar el estado de tu suscripción.');
 }catch(error){
  if(review!==entry||!renewalRequested())return;
  entry.error=error.message||'No hemos podido verificar el estado de tu suscripción.';
  entry.result=null;
 }
 if(review===entry&&renewalRequested()){entry.saving=false;refreshRenewalMessage();}
}
function mountRenewal(){
 if(!renewalRequested()){review=null;return;}
 const heading=document.getElementById('baja-titulo');
 if(!heading)return;
 heading.focus({preventScroll:true});
 heading.scrollIntoView({block:'start',behavior:'instant'});
 if(root.GameAccountBridge?.isSignedIn?.()&&state.hasCustomer===true&&!review){
  review={};
  checkRenewal(review);
 }
}
if(typeof document!=='undefined')document.addEventListener('click',event=>{
 const button=event.target.closest?.('[data-renewal]');
 if(!button||!renewalRequested())return;
 if(button.dataset.renewal==='retry'){review=null;refreshRenewalMessage();mountRenewal();}
 if(button.dataset.renewal==='confirm'&&review?.result?.status==='available'&&!review.saving){
  review.saving=true;refreshRenewalMessage();checkRenewal(review,review.result.confirmation);
 }
});
function presentOffer(number,held,offer,reviewing,focused,signed,returnToPass){
 const access=state.seasonAccess,paid=catalogPaid(access);
 const ready=configStatus==='ready',eligible=!signed||!access||Boolean(offer);
 const open=ready&&config.checkoutAvailable===true;
 const waiting=ready&&!open&&!state.ownAccess&&!paid&&eligible;
 const nextBill=duesRemaining(access,held);
 const qualified=Boolean(signed&&state.ownAccess&&nextBill&&partnerTerms()&&state.partnerOffer?.eligible===true&&state.partnerOffer?.status==='eligible');
 const block=offer?.number===number&&offer.blocks?.length?offer.blocks[0]:Math.max(1,...(held?.paidBlocks||[]));
 const goBack='<a href="/suscripcion/">Volver al pase</a>',help='<a href="/#planes?seccion=preguntas">Preguntas frecuentes</a>';
 const terms=[['Condiciones',config.termsUrl,'/condiciones.html'],['Política de privacidad',config.privacyUrl,'/privacidad.html'],['Desistimiento',null,'/desistimiento.html']]
   .map(([label,configured,path])=>{
     const href=typeof configured==='string'&&/^https:\/\//i.test(configured)?configured:path;
     return `<a href="${esc(href)}" rel="noopener" target="_blank">${label}</a>`;
   }).join(' · ');
 const completedSeason=state.ownAccess&&access?.billingPlan==='season'&&!nextBill;
 const returning=state.ownAccess||paid||(!eligible&&ready);
 let action;
 if(returning){
  action=state.ownAccess?'<a class="button primary" href="/#suscripcion">Gestionar mi suscripción</a>':`<a class="button primary" href="/#${seasonRoutes[number-1]}">Volver a ${seasonNames[number-1]}</a>`;
 }else if(!ready){
  action=configStatus==='error'?'<button type="button" class="button" data-reload-offer>Volver a consultar</button>':'<span role="status">Consultando disponibilidad…</span>';
 }else if(waiting){
  action=focused?interest(false):`<a class="button primary" href="/#alta-club">${noticeReceipt||state.waitlist?openingAction().label:'Avisarme de la apertura'}</a>`;
 }else if(returnToPass){
  action='<button type="button" class="button primary" data-action="auth-login">Entrar para revisar mi suscripción</button>';
 }else{
  action=`<button type="button" class="button primary" data-action="billing-checkout" data-season="${number}" data-plan="four-boards-v1">${reviewing?'Continuar al pago seguro':!signed&&focused?'Crear mi cuenta y continuar':'Suscribirme'}</button>`;
 }
 const status=paid?'Los 48 juegos están abonados. Los cobros del catálogo han terminado.':completedSeason?'Has abonado los doce juegos. Los cobros de este pase de temporada han terminado.':state.ownAccess?(access?.billingPlan==='season'?'Tu pase de temporada termina cuando abones los tres bloques.':'Cada renovación confirmada abona el siguiente bloque de cuatro juegos.') : !eligible?'Consulta los juegos y bloques disponibles en tu cuenta.':waiting?'La contratación aún está cerrada. El aviso es gratuito y no requiere tarjeta.':configStatus==='error'?'No hemos podido consultar si la contratación está abierta.':open?'La primera cuota se cobra al contratar.':'';
 const detail=paid||completedSeason?'Puedes terminar a tu ritmo las temporadas abonadas, en orden.':state.ownAccess&&access?.billingPlan==='season'?'Puedes cancelar antes del siguiente cobro. Tu pase conserva su calendario original.':'Puedes cancelar antes del siguiente cobro. Si continúas, la suscripción termina automáticamente al abonar los 48 juegos de las cuatro temporadas.';
 const price=returning?'':'<p class="pase-cuota"><strong>'+monthlyPrice()+'</strong> <span>por persona al mes · IVA incluido</span></p>';
 const partner=paid||completedSeason||['scheduled','ended','ending'].includes(state.renewal?.status)||!partnerTerms()?'':partnerOfferCard(signed,qualified);
 const duo=returning?'':partner||'<section class="pase-pareja"><h3>Para jugar en pareja</h3><p>Cada persona necesita su propia cuenta y su propio pase. Si empezáis a la vez, la primera cuota de los dos suma <strong>59,90 €</strong>. Elegíos mutuamente en el perfil y abrid el mismo juego en dos pantallas.</p></section>';
 const first=number===1&&block===1;
 const titles=first?'El especial «Mi más sentido pésame» y los tres primeros capítulos de «El club de las coartadas».':'Cuatro casos del bloque '+block+' de «'+seasonNames[number-1]+'».';
 const timing='Cada cuota añade cuatro juegos. Para entrar en la siguiente temporada debéis terminar la anterior.';
 const benefit=returning?'':'<p>'+titles+'</p><p>'+timing+'</p>';
 const demo='<a class="pase-muestra pase-demo" href="/pareja/?caso=1">Probar el prólogo en pareja</a>';
 const login=signed?'':'<button type="button" class="pase-login" data-action="auth-login">Ya tengo cuenta · Entrar</button>';
 if(focused){
   const heading=returning?'Tu pase':waiting?'Aviso de apertura':reviewing?'Revisa tu suscripción':returnToPass?'Recupera tu pase':open?'Tu suscripción mensual':'Consulta el pase';
   const next=waiting?'Solo necesitas tu correo. Apuntarte no activa una suscripción.':returning?'':returnToPass?'Entra con tu cuenta para revisar la oferta disponible.':!open?'':signed?'El pago se confirma en Stripe. Antes de continuar, comprueba el importe y las condiciones.':'Primero crea tu cuenta y verifica tu correo. Podrás revisar el importe antes de pasar al pago.';
   return `<section class="pase-temporada pase-alta"><p class="pase-links">${goBack}</p>
   <div class="pase-check"><article class="pase-ficha" aria-labelledby="pass-review-title">
    <p class="pase-supra">${waiting?'Lista de espera':reviewing?'Antes del pago':'Pase personal'}</p>
    <h1 id="pass-review-title" tabindex="-1">${heading}</h1>
    ${status?'<p role="status">'+status+'</p>':''}${!waiting?price:''}
    ${next?'<p>'+next+'</p>':''}
    <div class="pase-decision">${action}${!signed&&open&&!returnToPass&&!returning?login:''}</div>
    ${waiting?'<a class="pase-demo-espera" href="/pareja/?caso=1">Mientras tanto, probad el prólogo gratis</a>':''}
    <p class="pase-terms">${terms}</p>
   </article><aside class="pase-resumen"><h2>${waiting?'Cuando abramos':returning?'Tu acceso':'Qué incluye el pase'}</h2>
    ${waiting?price:''}${benefit}${returning?partner:duo}
    <p>${detail}</p></aside></div><p class="pase-links">${help} · ${renewalLink()}</p></section>`;
 }
 const title=paid?'Tu catálogo está abonado':returning?'Tus juegos de '+seasonNames[number-1]:'Cuatro noches, <em>dos miradas.</em>';
 const primary=signed&&open&&!returning&&offer?.number===number?'<a href="/#planes?revisar='+number+'" class="button primary">Suscribirme</a>':action;
 return `<section class="pase-temporada pase-cine" data-season="${number}"><header class="pase-portadilla">
    <picture class="pase-escenario"><source media="(max-width: 700px)" srcset="/pase-mesa-movil.jpg"><img src="/pase-mesa.jpg" width="1536" height="1024" alt="" fetchpriority="high"></picture>
    <div class="pase-oferta">
    <p class="pase-supra">${returning?'Tu colección':'Suscripción mensual'}</p><h1>${title}</h1>
    <p class="pase-premisa">${returning?status:'<strong>Cuatro casos por cuota.</strong> Investigad desde dos pantallas. Cada uno tiene pistas que el otro necesita. También puedes jugar a solas y explorar ambos papeles.'}</p>
    <div class="pase-precio-accion">${price}
    ${!returning&&status?'<p class="pase-disponibilidad" role="status">'+status+'</p>':''}
    <div class="pase-acciones">${primary}${signed?'<a class="pase-muestra" href="/#archivo">Volver a mis partidas</a>':demo}</div>
    ${!returning?'<p class="pase-salida">Renovación mensual · Puedes cancelar antes del siguiente cobro.</p>':''}
    </div></div></header>
    ${returning?partner:duo}
    ${blockGames(number,block)}
    <div class="pase-letra"><section class="pase-renovacion"><h2>Cómo funciona la suscripción</h2>
    <p>${detail}</p><details><summary>Cómo se abren las temporadas</summary>${passMap(number,held)}</details>
    <details><summary>¿Qué incluye cada juego?</summary><p>Dos escenas de prólogo y seis de continuación. Podéis guardar el progreso, pedir pistas con llaves y tomar decisiones distintas en cada pantalla. <a href="/prologos/">Explorar los 48 prólogos</a></p></details></section>
    <section class="pase-documentos"><h2>${returning?'Tu cuenta':'Antes de suscribirte'}</h2>
    ${returning?'':'<p>'+titles+'</p>'}<p class="pase-terms">${terms}</p>
    <div class="pase-acciones">${!returning&&ready?'<a class="button primary" href="/#alta-club">'+(waiting?(noticeReceipt||state.waitlist?openingAction().label:'Avisarme de la apertura'):'Ver el alta')+'</a>':''}<a class="pase-muestra" href="/cinta-87.html">Jugar a La cinta 87 gratis</a></div></section></div>
    <p class="pase-links">${help} · ${renewalLink()} · <a href="/#casos">Explorar juegos</a>${login}</p></section>`;
}
function catalogCase(id){
 return id<=12?root.ValdemarCatalog?.get(id):root.MundosCatalogo?.find(item=>item.id===id);
}
function upcomingGames(unlock){
 if(!Array.isArray(unlock?.caseIds)||!unlock.caseIds.length)return '';
 const games=unlock.caseIds.map(catalogCase);
 if(games.some(game=>!game?.title))return '';
 return '<ul aria-label="Juegos de la próxima cuota">'+games.map(game=>'<li>'+esc(game.title)+'</li>').join('')+'</ul>';
}
function paymentReturn(signed){
 if(!signed||!state.ownAccess){
   const action=signed?'<button type="button" class="button primary" data-action="billing-refresh">Comprobar mi pago</button>':'<button type="button" class="button primary" data-action="auth-login">Entrar para ver mi pase</button>';
   return `<section class="pase-temporada pase-sencillo"><article class="pase-ficha" role="status"><h1>Estamos comprobando tu pase</h1><p>Tus juegos se abrirán cuando recibamos la confirmación del pago.</p><div class="pase-acciones">${action}<a href="/#perfil">Abrir mi perfil</a></div></article></section>`;
 }
 const access=state.seasonAccess;
 const finished=new Set(access?.completed||[]);
 const id=access?.availableCases?.find(id=>!finished.has(id));
 const item=id?catalogCase(id):null;
 const href=item?'/#'+(id<=12?'valdemar-jugar':'mundos-jugar')+'?id='+id:'/#casos';
 const label=item?(id===1?'Empezar ':'Abrir ')+esc(item.title):'Ver mis juegos';
 return `<section class="pase-temporada pase-sencillo"><article class="pase-ficha" role="status"><h1>Tu pase está activo</h1><p>Tu pago está confirmado. ${item?'Ya puedes abrir tu siguiente misterio.':'Puedes consultar los juegos de tu pase.'}</p><div class="pase-acciones"><a class="button primary" href="${href}">${label}</a><a href="/#perfil">Abrir mi perfil</a></div></article></section>`;
}
// The account page uses the existing billing controls without offering a new
// checkout for the retired catalogue. Access still comes from the server.
function miramarPass(standalone,signed){
 const tag=standalone?'h1':'h2';
 const card=body=>'<section class="account-card cm-pase"><'+tag+'>Mi suscripción</'+tag+'>'+body+'</section>';
 if(renewalRequested())return card(renewalControls()+'<p><a href="#suscripcion">Volver a mi suscripción</a></p>');
 if(!signed)return card('<p>Entra para ver tu pase o gestionar las renovaciones.</p><div class="account-actions"><button class="button primary" data-action="auth-login">Iniciar sesión</button><a class="button" href="/#la-otra-hija">Probar gratis</a></div>');
 const editorial=state.role==='admin',customer=state.hasCustomer===true;
 const summary=editorial?'Acceso editorial a La otra hija.':state.ownAccess?'Tienes acceso a La otra hija.':
   'La primera prueba de La otra hija es gratuita. La venta de nuevos pases aún no está abierta.';
 if(!standalone)return card('<p>'+summary+'</p><a class="button" href="#suscripcion">Consultar mi pase</a>');
 const active=state.renewal?.status==='active';
 const next=active&&state.nextRenewalAt>Date.now()?renewalDate(state.nextRenewalAt):'';
 const until=renewalDate(state.periodEnd);
 const period=next?'<p>Próxima renovación prevista el '+esc(next)+'.</p>':
   until&&state.periodEnd>Date.now()?'<p>Periodo abonado hasta el '+esc(until)+'.</p>':'';
 const discount=active&&!editorial&&state.ownAccess&&state.partnerOffer?.eligible===true&&
   state.partnerOffer.status==='eligible'&&state.partnerOffer.percentOff===50;
 const invoice=customer?'<button class="button" data-action="billing-portal">Ver facturas y métodos de pago</button>':'';
 const billing=state.hasCustomer===false?'<p>Esta cuenta no tiene una suscripción de pago.</p>':renewalControls();
 // Editorial access unlocks the historical catalogue without a purchase.
 const history=customer&&!editorial?(state.seasonAccess?.seasons||[]).filter(s=>s.paidBlocks?.length)
   .map(s=>'<li>Temporada '+esc(s.number)+' · '+s.paidBlocks.length+' de 3 bloques abonados</li>').join(''):'';
 const records=history?'<details><summary>Pagos del catálogo anterior</summary><ul>'+history+'</ul></details>':'';
 const info=discount?'Tienes un 50 % de descuento para tu próxima renovación.':
   'El pase personal cuesta 29,95 € al mes, IVA incluido. Al vincular las dos cuentas, cada persona paga un 50 % menos desde su siguiente renovación mientras ambos pases sigan activos y vinculados.';
 return card('<p><strong>'+summary+'</strong></p>'+period+billing+records+
   '<div class="account-actions">'+invoice+'<a class="button" href="/#la-otra-hija">Ir a La otra hija</a></div>'+
   '<h3>Jugar en pareja</h3><p>'+info+'</p><a href="#perfil?seccion=pareja">Gestionar mi pareja</a>'+
   '<p><a href="#planes?gestion=aviso">Gestionar avisos de apertura</a> · <a href="/condiciones.html">Condiciones</a></p>');
}
function plans(){
 const hash=typeof location==='undefined'?'#planes':location.hash;
 const [page,query]=hash.split('?'),params=new URLSearchParams(query||'');
 const help='<a href="/#planes?seccion=preguntas">Preguntas frecuentes</a>';
 const back='<a href="/suscripcion/">Volver al pase</a>';
 const signed=root.GameAccountBridge?.isSignedIn?.()===true;
 if(params.get('gestion')==='aviso')return noticeManagement();
 if(root.CuadernoMiramar)return miramarPass(true,signed);
 if(params.get('seccion')==='preguntas')return '<div class="pase-temporada pase-ayuda"><nav class="pase-links" aria-label="Gestiones de suscripción">'+back+' '+renewalLink()+'</nav>'+questions()+'</div>';
 if(params.get('checkout')==='complete')return paymentReturn(signed);
 if(state.role==='admin'&&!renewalRequested())return adminCard(true);
 if(page==='#suscripcion'||(page==='#alta-club'&&signed&&state.ownAccess)){
   if(signed)return '<section class="pase-temporada pase-sencillo"><h1>Mi suscripción</h1>'+root.ClubAccess.account(true)+'<p class="pase-links">'+help+'</p></section>';
   return '<section class="pase-temporada pase-sencillo"><article class="pase-ficha"><h1>Mi suscripción</h1>'+(!renewalRequested()?'<p>Entra para consultar tus bloques y gestionar tu pase personal.</p><button class="button primary" data-action="auth-login">Entrar con mi cuenta</button>':'')+renewalControls()+'<p class="pase-links"><a href="/suscripcion/">Ver el pase</a></p></article></section>';
 }
 const access=state.seasonAccess;
 const offer=access?.nextPurchase;
 const current=access?.seasons?.filter(s=>s.paidBlocks.length && s.previousReady!==false).at(-1);
 const number=(state.ownAccess && current ? current.number : offer?.number)||current?.number||1;
 const held=current?.number===number ? current : null;
 const requested=params.get('revisar');
 const reviewing=Boolean(requested && signed && config.checkoutAvailable && offer?.number===Number(requested) && !state.ownAccess);
 const returnToPass=!signed&&/^[1-4]$/.test(requested||'');
 const focused=page==='#alta-club'||reviewing||returnToPass;
 return presentOffer(number,held,offer,reviewing,focused,signed,returnToPass);
}
root.ClubAccess={plans,enrollment:plans,mountRenewal,renewalRequested,get offerAction(){return publicOfferAction();},gate(){
 const signed=root.GameAccountBridge?.isSignedIn?.()===true;
 if(root.CuadernoMiramar)return miramarPass(true,signed);
 const action=configStatus==='ready'&&!config.checkoutAvailable?'Ver el pase y pedir el aviso':'Ver la suscripción mensual';
 return '<section class="pase-temporada pase-acceso"><div class="pase-ficha"><h1>Este juego forma parte de la suscripción</h1><p>Cuatro juegos por '+monthlyPrice()+' por persona al mes, IVA incluido. Cada temporada reúne doce juegos.</p><div class="pase-acciones"><a class="button primary" href="/suscripcion/">'+action+'</a>'+(signed?'<a class="button" href="/#archivo">Ver mis partidas</a>':'<button type="button" class="button" data-action="auth-login">Ya tengo cuenta · Entrar</button>')+'<a href="/cinta-87.html">Jugar la demo gratuita</a></div></div></section>';
},banner(){
 if(root.CuadernoMiramar)return '';
 if(state.role!=='admin')return '';
 const page=typeof location==='undefined'?'':location.hash.split('?')[0];
 if(!page&&/^\/suscripcion\/?$/.test(root.location?.pathname||''))return '';
 if(['#planes','#alta-club','#suscripcion','#gestion'].includes(page))return '';
 return '<aside class="paid-banner" aria-label="Acceso editorial"><span class="paid-dot" aria-hidden="true"></span><p><strong>Acceso editorial</strong> · 48 aventuras disponibles.</p></aside>';
},get partnerDiscountAvailable(){return Boolean(partnerTerms());},get salesState(){return configStatus==='ready'?(config.checkoutAvailable?'open':'waitlist'):'unknown';},get price(){return monthlyPrice();},get checkoutAvailable(){return config.checkoutAvailable===true;},get canPlay(){return state.canPlay===true;},get state(){return state;},set(value){if(!value||state.hasCustomer!==value.hasCustomer)review=null;state=value||{canPlay:false};},account(standalone=false){
 if(root.CuadernoMiramar)return miramarPass(standalone,root.GameAccountBridge?.isSignedIn?.()===true);
 if(state.role==='admin') return adminCard();
 const access=state.seasonAccess;
 const current=access?.seasons?.filter(s=>s.paidBlocks.length && s.previousReady!==false).at(-1);
 const next=access?.nextPurchase;
 const canFinish=current?.finishAccess && current.completed<12;
 const title=catalogPaid(access)?'Catálogo abonado':state.renewal?.status==='scheduled'?'Tu periodo abonado':state.renewal?.status==='ended'?'Tu suscripción ha finalizado':state.renewal?.status==='active'?'Tu suscripción está activa':current?.finishAccess&&current.completed===12?'Temporada completada':state.ownAccess?'Tu temporada está activa':canFinish?'Tu temporada está pendiente de terminar':current?'Tu pase está en pausa':'Cuenta gratuita';
 const progress=(access?.seasons||[]).filter(s=>s.paidBlocks.length).map(s=>{
   const name=seasonNames[s.number-1];
   const paid=s.finishAccess?'Temporada abonada':s.paidBlocks.length+' de 3 bloques abonados';
   if(s.previousReady===false)return '<p><strong>'+name+'</strong> · '+paid+' · Termina la temporada anterior para acceder.</p>';
   return '<p><strong>'+name+'</strong> · '+paid+' · '+s.completed+' de 12 juegos terminados.</p><a class="button" href="#'+seasonRoutes[s.number-1]+'">Volver a '+name+'</a>';
 }).join('');
 const noticeLink='<p><a href="/#planes?gestion=aviso">Gestionar avisos de apertura</a> · <a href="/privacidad.html">Privacidad y datos</a></p>';
 const nextLink=!state.ownAccess&&next?'<a class="button" href="#planes">Ver la suscripción mensual</a>':'';
 const renewalAt=state.nextRenewalAt??state.nextUnlock?.at;
 const renewed=standalone&&state.renewal?.status==='active'&&Number.isFinite(renewalAt)&&renewalAt>Date.now()?renewalDate(renewalAt):'';
 const nextGames=renewed&&state.nextUnlock?.at===renewalAt?upcomingGames(state.nextUnlock):'';
 const period=renewed?'<p><strong>Próxima renovación prevista el '+esc(renewed)+'.</strong> Ese día se abonarán cuatro juegos más si se confirma el pago. Si pertenecen al siguiente tablero, podrás jugarlos cuando completes el anterior.</p>'+nextGames:state.periodEnd?'<p>Periodo abonado hasta el '+esc(renewalDate(state.periodEnd))+'.</p>':'';
 const billing=state.hasCustomer?'<button class="button" data-action="billing-portal">Ver facturas y métodos de pago</button>':'';
 const subtitle=standalone?'':'<span class="club-kicker">Mi suscripción</span>';
 const personalOffer=standalone&&!['scheduled','ended','ending'].includes(state.renewal?.status)&&state.ownAccess&&duesRemaining(access,current)&&partnerTerms()&&state.partnerOffer?.eligible===true&&state.partnerOffer?.status==='eligible'?partnerOfferCard(true,true):'';
 const action=!current&&!billing&&!nextLink?'<a class="button" href="/suscripcion/">Ver plan y disponibilidad</a>':'';
 return '<section class="account-card">'+subtitle+'<h2>'+title+'</h2>'+(catalogPaid(access)?'<p>Las doce cuotas están cubiertas. Puedes seguir jugando sin nuevas renovaciones.</p>':'')+renewalControls()+progress+period+personalOffer+billing+nextLink+action+noticeLink+'</section>';
}};
if(typeof fetch==='function')fetch('/api/billing/config',{cache:'no-store'}).then(async response=>{
 if(!response.ok)throw Error('config');
 const value=await response.json();
 if(typeof value.checkoutAvailable!=='boolean')throw Error('config');
 config=value;configStatus='ready';
}).catch(()=>{configStatus='error';}).finally(()=>{root.GameAccountBridge?.render();root.dispatchEvent?.(new Event('club-offer-ready'));});
})(globalThis);

