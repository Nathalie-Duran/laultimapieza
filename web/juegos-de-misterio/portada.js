'use strict';

const player = document.querySelector('.reproductor');
const audio = player.querySelector('audio');
const button = player.querySelector('button');
const caption = player.querySelector('strong');
const status = player.querySelector('[role="status"]');
player.hidden = false;

function syncAudio() {
  const playing = !audio.paused && !audio.ended;
  player.classList.toggle('is-playing', playing);
  caption.textContent = playing ? 'Pausar la pista' : 'Escuchar una pista';
  button.setAttribute('aria-label', playing ? 'Pausar la pista de audio' : 'Escuchar la pista de audio');
}

button.addEventListener('click', async () => {
  if (!audio.paused) {
    audio.pause();
    return;
  }
  try {
    await audio.play();
    status.classList.add('sr');
    status.textContent = '';
  } catch {
    player.querySelector('details').open = true;
    status.classList.remove('sr');
    status.textContent = 'El audio no está disponible. Puedes leer la transcripción.';
  }
});
for (const event of ['play', 'pause', 'ended']) audio.addEventListener(event, syncAudio);

const offer = document.querySelector('[data-oferta]');
const availability = document.querySelector('[data-estado]');

function showOffer(open) {
  offer.href = new URL('/#alta-club', offer.href).href;
  offer.textContent = open ? 'Suscribirme' : 'Quiero que me aviséis';
  availability.textContent = open ? 'Revisa tu suscripción antes de confirmar el pago.' : 'Apúntate sin pagar. Te avisaremos por correo cuando se abra la suscripción.';
}

async function checkAvailability() {
  try {
    const response = await fetch('/api/billing/config', {cache:'no-store'});
    if (!response.ok) return;
    const config = await response.json();
    if (typeof config.checkoutAvailable === 'boolean') showOffer(config.checkoutAvailable);
  } catch {
    // The existing subscription link also handles availability on the official site.
  }
}

if (offer.dataset.preview === 'closed') showOffer(false);
else checkAvailability();

function initCases() {
  const selector = document.querySelector('.selector');
  const buttons = [...selector.querySelectorAll('[data-mes]')];
  const groups = [...document.querySelectorAll('.biblioteca .coleccion')];
  const status = document.getElementById('recuento');

  function selectMonth(month) {
    for (const [index, section] of groups.entries()) {
      section.hidden = month !== 0 && month !== index + 1;
    }
    for (const button of buttons) button.setAttribute('aria-pressed', Number(button.dataset.mes) === month);
    status.textContent = month ? 'Mes '+month+' de Código Valdemar. 4 casos.' : 'Los 12 casos de Código Valdemar.';
  }
  for (const button of buttons) button.addEventListener('click', () => {
    const month = Number(button.dataset.mes);
    selectMonth(month);
    history.replaceState({...history.state, valdemarMonth: month}, '');
  });
  const saved = history.state?.valdemarMonth;
  selectMonth([0,1,2,3].includes(saved) ? saved : 1);
  selector.hidden = false;
}

function initPhotograph() {
  const trigger = document.querySelector('.prueba');
  const modal = document.getElementById('fotografia');
  if (typeof modal.showModal !== 'function') return;
  const note = modal.querySelector('[role=status]');
  const clue = modal.querySelector('[data-pista]');
  const plate = modal.querySelector('.mesa-foto');
  const picture = plate.querySelector('img');
  const zoom = modal.querySelector('input[type="range"]');
  const invert = modal.querySelector('[data-negative]');
  const instruction = modal.querySelector('.desplazar');
  let dx=0, dy=0, pointer;
  const paint=()=>{
    const z=Number(zoom.value);
    const clamp=(n,span)=>Math.min(span*(z-1)/2,Math.max(-span*(z-1)/2,n));
    dx=clamp(dx,plate.clientWidth);dy=clamp(dy,plate.clientHeight);
    picture.style.transform='translate('+dx+'px,'+dy+'px) scale('+z+')';
    instruction.hidden=z===1;
    plate.classList.toggle('ampliada',z>1);
    plate.tabIndex=z>1?0:-1;
  };
  function negative(on){
    picture.classList.toggle('negativo',on);
    invert.setAttribute('aria-pressed',String(on));
    invert.textContent=on?'Ver positivo':'Ver negativo';
  }
  function reset(){negative(false);zoom.value=1;paint();}
  picture.draggable=false;
  zoom.addEventListener('input',paint);
  invert.addEventListener('click',()=>negative(invert.getAttribute('aria-pressed')!=='true'));
  modal.querySelector('[data-center]').addEventListener('click',reset);
  plate.addEventListener('pointerdown',e=>{
    if(Number(zoom.value)===1)return;
    pointer={x:e.clientX-dx,y:e.clientY-dy};plate.setPointerCapture(e.pointerId);
  });
  plate.addEventListener('pointermove',e=>{
    if(!pointer||!plate.hasPointerCapture(e.pointerId))return;
    dx=e.clientX-pointer.x;dy=e.clientY-pointer.y;paint();
  });
  plate.addEventListener('lostpointercapture',()=>pointer=null);
  plate.addEventListener('keydown',e=>{
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();dx+=e.key==='ArrowLeft'?28:e.key==='ArrowRight'?-28:0;
    dy+=e.key==='ArrowUp'?28:e.key==='ArrowDown'?-28:0;paint();
  });
  trigger.hidden = false;
  trigger.addEventListener('click', () => modal.showModal());
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
  clue.addEventListener('click', () => {
    note.textContent = 'Vuelve al positivo y amplía la mitad derecha de la foto. Sigue el brazo de Vera.';
  });
  modal.querySelectorAll('.respuestas button').forEach(button => button.addEventListener('click', () => {
    if (!button.hasAttribute('data-acierto')) {
      note.textContent = 'Busca un nudo rojo sobre la piel de Vera. Puedes ampliar la imagen y arrastrarla.';
      return;
    }
    reset();
    const circle = modal.querySelector('.mesa-foto i');
    Object.assign(circle.style,{left:'76%',top:'72%',transform:'translate(-50%, -50%)'});
    circle.hidden = false;
    zoom.disabled=true;
    note.textContent = 'La cinta roja rodea su muñeca. Vestuario ya puede copiarla. ¿Cómo distinguiréis ahora la grabación original de la reconstrucción?';
    button.classList.add('correcta');
    clue.hidden = true;
    modal.querySelector('.boton').hidden = false;
    modal.querySelectorAll('.respuestas button').forEach(option => {option.disabled = true;});
    modal.querySelector('.boton').focus();
  }));
}
initCases();
initPhotograph();

