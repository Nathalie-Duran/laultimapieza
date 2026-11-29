(() => {
  'use strict';
  const selector = '#valdemar-player [data-vd-case="08"]';
  const places = [
    ['biblioteca', 'Biblioteca de los paseos, junto a la puerta vieja del parque'],
    ['planos', 'Mesa de planos de la escuela'],
    ['senderos', 'Sendero del jardín entre las cancelas'],
    ['invitaciones', 'Caseta de correspondencia del parque'],
    ['banco', 'Banco de la curva sur']
  ];
  const materials = {
    biblioteca: ['folletos', 'Biblioteca de los paseos'],
    encargo: ['grabadora', 'Audio de la hija del jardinero'],
    fechas: ['reforma', 'Fecha de la reforma'],
    cuadricula: ['cuadricula', 'Dos cuadrículas de cuatro por cuatro'],
    antiguo: ['ceramica', 'Plantilla de cerámica de 1991'],
    hoy: ['inspeccion', 'Fichero de inspecciones del plano actual'],
    red: ['actual', 'Senderos caminables el día de la promesa'],
    paseos: ['cancela', 'Ensayo con la grabadora'],
    normas: ['acustica', 'Croquis acústico de la jardinera'],
    dos: ['telefono', 'Mensajes de voz al conserje'],
    copias: ['sobres', 'Inventario de correspondencia'],
    lindes: ['casillero', 'Instrucción de reparto'],
    plantilla: ['ficha', 'Ficha del archivo con cuatro huecos'],
    norma: ['cuaderno', 'Criterio de archivo'],
    verano: ['placa', 'Inscripción reciente de mantenimiento']
  };
  const src = key => '/jardin-' + key + '.webp';
  function setPhoto(image, key, alt) {
    if (!image || image.dataset.materialPhoto) return;
    if (image.getAttribute('src') !== src(key)) image.src = src(key);
    if (image.alt !== alt) image.alt = alt;
  }
  function materialFor(text) {
    return Object.values(materials).find(([,label]) => text.includes(label))?.[0];
  }
  function refreshScene(scene) {
    const stops = Array.from(scene.querySelectorAll('.ae-route li'));
    const active = stops.findIndex(stop => stop.querySelector('[aria-current="step"]'));
    const room = places[active];
    if (!room) return;
    setPhoto(scene.querySelector('.ae-image'), ...room);
    const points = [...scene.querySelectorAll('.ae-marker')];
    scene.querySelectorAll('.mansion-find').forEach((button, i) => {
      const point = points[i];
      const image = materials[point?.dataset.material]?.[0] || materialFor(button.textContent);
      setPhoto(button.querySelector('img'), image || (point?.dataset.action === 'decision' ? 'ficha' : room[0]), '');
    });
  }
  function note(parent, text, className) {
    const p = document.createElement('p');
    p.className = className;
    p.textContent = text;
    parent.prepend(p);
    return p;
  }
  function refreshBag(bag) {
    const place = bag.querySelector('select[data-focus-key="places"]');
    const key = places[Number(place?.value || 0)]?.[0] || places[0][0];
    bag.style.setProperty('--jp-place', 'url("' + src(key) + '")');
    const explore = bag.querySelector('button[data-visit-room]');
    const empty = /\b0\s+(?:pruebas?|objetos?)\b/i.test(bag.querySelector('summary')?.textContent || '');
    if (explore && empty && !bag.querySelector('.jp-first-visit')) {
      note(explore.parentElement, 'Explora el lugar para recoger tu primer objeto del jardín.', 'jp-first-visit');
    }
    const held = bag.querySelector('.inventario-objetos .inventario-ficha')?.parentElement;
    if (held && !held.parentElement.querySelector('.jp-combine-guide')) {
      const p = document.createElement('p');
      p.className = 'jp-combine-guide';
      p.textContent = 'Marca dos pruebas de este lugar para crear una ficha de contraste.';
      held.before(p);
    }
    for (const thumb of bag.querySelectorAll('.inventario-objetos .archivo-objeto')) {
      const row = thumb.parentElement;
      const id = row.querySelector('input[data-focus-key]')?.dataset.focusKey?.replace(/^item:/, '');
      const itemKey = materials[id]?.[0] || materialFor(row.textContent);
      if (!itemKey) continue;
      thumb.style.setProperty('--jp-object', 'url("' + src(itemKey) + '")');
      thumb.classList.add('jp-object');
    }
  }
  function mark() {
    const frame = document.querySelector(selector);
    if (!frame) return;
    const scene = frame.querySelector('[data-case-pane="escenario"]');
    if (scene) refreshScene(scene);
    const bag = frame.querySelector('.expedition-inventory');
    if (bag) refreshBag(bag);
  }
  let observer;
  function connect() {
    observer?.disconnect();
    const [view, query] = location.hash.slice(1).split('?');
    if (view !== 'valdemar-jugar' || Number(new URLSearchParams(query).get('id')) !== 8) return;
    observer = new MutationObserver(mark);
    observer.observe(document.body, {subtree:true, childList:true});
    mark();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', connect, {once:true});
  else connect();
  window.addEventListener('hashchange', connect);
})();
