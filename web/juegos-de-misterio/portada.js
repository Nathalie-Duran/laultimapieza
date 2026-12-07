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
  offer.textContent = open ? 'Suscribirme al pase' : 'Avisarme de la apertura';
  availability.textContent = open ? 'Revisa tu suscripción antes de confirmar el pago.' : 'Las altas están cerradas. Te avisamos por correo.';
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
