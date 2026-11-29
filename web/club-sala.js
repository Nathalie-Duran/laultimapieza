(() => {
  'use strict';

  const phases = [
    {action:'Orientar la fotografía', sign:'↻'},
    {action:'Reconstruir las retiradas', sign:'♞'},
    {action:'Ensayar el tanteo', sign:'±'},
    {action:'Leer el tablero desde la grada', sign:'▦'},
    {action:'Completar el acta', sign:'✎'}
  ];
  const objects = new Set(['mesa','neg','peon','onda','tiras','marca','reglas','valores',
    'variantes','papeletas','descanso','cora','copias','editor','talon']);
  const scene = index => phases[index] && '/club-escena-' + (index + 1) + '.webp';
  const object = id => objects.has(id) ? '/club-objeto-' + id + '.webp' : null;

  function picture(src, className) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.className = className;
    img.decoding = 'async';
    return img;
  }
  function toolThumbnail(action, id, index) {
    if (action === 'decision') {
      const sign = document.createElement('span');
      sign.className = 'club-tool-sign';
      sign.setAttribute('aria-hidden', 'true');
      sign.textContent = phases[index]?.sign || '✎';
      return sign;
    }
    const image = action === 'material' ? object(id) : scene(index) || scene(4);
    return image ? picture(image, 'mansion-find-photo') : null;
  }
  function routeStop(slot, index, current) {
    const control = slot.firstElementChild;
    const view = scene(index);
    if (!control || !view) return;
    const title = document.createElement('strong');
    title.textContent = control.textContent;
    const progress = document.createElement('small');
    progress.textContent = index === current ? 'En curso' : index < current ? 'Investigada' : 'Por descubrir';
    const text = document.createElement('span');
    text.append(title, progress);
    control.replaceChildren(picture(view, 'club-route-photo'), text);
  }
  function openBag(summary, body, room, count, role) {
    const name = document.createElement('strong');
    name.textContent = 'Cartera del club';
    const tally = document.createElement('span');
    tally.textContent = count + (count === 1 ? ' prueba guardada' : ' pruebas guardadas');
    summary.replaceChildren(name, tally);
    const location = document.createElement('section');
    location.className = 'club-inventory-room';
    const portrait = scene(room.index);
    if (portrait) location.append(picture(portrait, 'club-room-photo'));
    const controls = document.createElement('div');
    controls.className = 'club-room-controls';
    const title = document.createElement('h3');
    title.textContent = room.place;
    controls.append(title);
    if (!room.visited) {
      const hint = document.createElement('p');
      hint.textContent = role === 'A' || role === 'B'
        ? 'Explora esta sala para recoger las pruebas de tu carpeta.'
        : 'Explora esta sala para recoger las pruebas de las dos carpetas.';
      controls.append(hint);
    }
    location.append(controls);
    body.append(location);
    return controls;
  }
  function thumbnail(item) {
    const image = item.canCollect === false ? null : object(item.id);
    return image ? picture(image,'club-item-photo') : null;
  }
  window.ClubDeJuegos = Object.freeze({action:index=>phases[index]?.action, toolThumbnail, routeStop, openBag, thumbnail});
  window.EscenasDeCaso ||= {};
  window.EscenasDeCaso[11] = scene;
})();
