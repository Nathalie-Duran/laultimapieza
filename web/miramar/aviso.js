// Comparte el resguardo con la gestión de avisos de la cuenta. Nunca guarda
// direcciones en el navegador ni inicia una suscripción.
const key='lup-opening-notice-v1';
const valid=value=>typeof value==='string'&&/^[a-f0-9]{48}$/.test(value);
let receipt='',busy=false,temporary=false;

function readReceipt(){
  try{
    const stored=localStorage.getItem(key);
    receipt=valid(stored)?stored:'';
    temporary=false;
  }catch{temporary=true}
}
function saveReceipt(next){
  receipt=next;
  try{
    if(next)localStorage.setItem(key,next);
    else localStorage.removeItem(key);
    temporary=false;
  }catch{temporary=true}
}
const privacy='<a href="/privacidad.html#avisos" target="_blank" rel="noopener">Privacidad</a>';
const guidance='Si ya pediste el aviso, usa el navegador original o retíralo desde tu cuenta con ese correo verificado.';

function draw(form,message='',error=false){
  const action=receipt?'remove':'join';
  if(form.dataset.aviso!==action){
    form.dataset.aviso=action;
    form.innerHTML=(receipt?`
      <div class="aviso-ok"><strong>Has pedido el aviso de apertura.</strong>
        <span>Recibirás un único correo cuando se abra la suscripción.</span></div>
      <div class="aviso-gestion">
        <button class="aviso-retirar" type="submit">Retirar mi solicitud</button>
        ${privacy}
      </div>`:`
      <div class="aviso-fila">
        <input type="email" name="email" aria-label="Tu correo electrónico" placeholder="Tu correo electrónico"
          autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="none" maxlength="254" required>
        <button type="submit" class="aviso-alta">Avisadme al abrir</button>
      </div>
      <label class="aviso-permiso"><input type="checkbox" name="consent" required>
        <span>Quiero recibir un único correo cuando se abra la suscripción.</span></label>
      <div class="aviso-letra">Puedes retirar tu solicitud aquí. ${privacy}</div>`)+
      '<div class="aviso-local"></div><div class="aviso-estado" role="status" aria-live="polite" aria-atomic="true"></div>';
  }
  form.setAttribute('aria-busy',String(busy));
  for(const field of form.elements)field.disabled=busy;
  const status=form.querySelector('.aviso-estado');
  status.classList.toggle('aviso-error',error);
  status.textContent=busy?'Guardando…':message;
  form.querySelector('.aviso-local').textContent=temporary?
    'Este navegador no guarda el resguardo. Después de cerrar la página podrás retirar la solicitud desde tu cuenta verificada.':'';
}
function updateAll(message='',error=false){
  // Las pantallas anteriores se desmontan al cambiar de escena.
  for(const form of document.querySelectorAll('form.aviso-temporada'))draw(form,message,error);
}
function sync(){
  if(busy||temporary)return;
  readReceipt();
  updateAll();
}
if(typeof window!=='undefined'){
  window.addEventListener('storage',event=>{if(event.key===key||event.key===null)sync()});
  window.addEventListener('pageshow',event=>{if(event.persisted)sync()});
}

async function submit(event){
  event.preventDefault();
  if(busy)return;
  const form=event.currentTarget,joining=form.dataset.aviso==='join';
  if(joining===Boolean(receipt)){draw(form);return}
  const payload=joining?{email:form.elements.email.value.trim(),consent:form.elements.consent.checked}:{receipt};
  if(joining&&(!payload.consent||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))){
    draw(form,'Revisa el correo y confirma que quieres recibir el aviso.',true);
    return;
  }
  busy=true;
  updateAll();
  let message='',error=false;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),15000);
  try{
    const response=await fetch('/api/opening-notice',{
      method:joining?'POST':'PUT',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload),signal:controller.signal
    });
    const result=await response.json().catch(()=>null);
    if(response.status===409){
      // Un correo repetido desde otro navegador puede tener un resguardo
      // diferente. Nunca presentar esta respuesta como una baja confirmada.
      if(!joining)saveReceipt('');
      message=(joining?'No hemos podido guardar la solicitud. ':'Este resguardo no corresponde a una solicitud activa. ')+guidance;
      error=true;
    }else if(response.ok&&result?.accepted===true&&(!joining||valid(result.receipt))){
      saveReceipt(joining?result.receipt:'');
      message=joining?'Solicitud guardada. No se ha realizado ningún cobro.':'Has retirado la solicitud de aviso.';
    }else{
      message=response.status===429?'Espera un minuto y vuelve a intentarlo.':
        response.status===400?'Revisa el correo y confirma el aviso.':
        'No hemos podido guardar el cambio. Vuelve a intentarlo.';
      error=true;
    }
  }catch{
    message='No se ha podido confirmar el cambio. Comprueba tu conexión e inténtalo de nuevo.';
    error=true;
  }finally{
    clearTimeout(timer);
    busy=false;
    updateAll(message,error);
  }
}
readReceipt();
export function montarAviso(host){
  if(!host)return;
  const form=host.ownerDocument.createElement('form');
  form.className='aviso-temporada';
  form.setAttribute('aria-label','Aviso de apertura de la suscripción');
  form.addEventListener('submit',submit);
  draw(form);
  host.replaceChildren(form);
}
