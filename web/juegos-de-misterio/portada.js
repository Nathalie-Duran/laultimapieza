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
  trigger.hidden = false;
  trigger.addEventListener('click', () => modal.showModal());
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
  clue.addEventListener('click', () => {
    note.textContent = 'Fíjate en el borde izquierdo. Sigue la manga del abrigo.';
  });
  modal.querySelectorAll('.respuestas button').forEach(button => button.addEventListener('click', () => {
    if (!button.hasAttribute('data-acierto')) {
      note.textContent = 'Ahí solo se ve parte de la casa. Busca un gesto entre dos personas.';
      return;
    }
    modal.querySelector('.mesa-foto i').hidden = false;
    note.textContent = 'Exacto. Una mano adulta descansa sobre el hombro del niño. ¿Por qué quedó esa persona fuera del encuadre?';
    button.classList.add('correcta');
    clue.hidden = true;
    modal.querySelector('.boton').hidden = false;
    modal.querySelectorAll('.respuestas button').forEach(option => {option.disabled = true;});
    modal.querySelector('.boton').focus();
  }));
}
initCases();
initPhotograph();
