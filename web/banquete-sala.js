(() => {
  'use strict';
  const selector = '#valdemar-player [data-vd-case="10"]';
  const places = [
    ['mostrador', 'Mostrador de recepción del salón de bodas'],
    ['album', 'Mesa de trabajo con el álbum abierto'],
    ['dedicatorias', 'Mesa de las dedicatorias'],
    ['mirador', 'Comedor del mirador preparado para el banquete'],
    ['cocina', 'Umbral de la cocina del salón']
  ];
  const materials = {
    motivos: ['motivos', 'Sellos y libros de la tarde'],
    camaras: ['camaras', 'Fotogramas del vestíbulo'],
    hora: ['hora', 'Grabación de la jefa de sala'],
    espejo: ['espejo', 'Esquema de la receta abierta'],
    huellas: ['huellas', 'Inventario de papeles'],
    bandeja: ['bandeja', 'Pie de la fotografía de cocina'],
    muestras: ['muestras', 'Muestrario con procedencia'],
    lupa: ['lupa', 'Lo que amplía la lupa'],
    pulso: ['pulso', 'Nota de voz del fotógrafo'],
    puestos: ['puestos', 'Plano numerado por el salón'],
    reservas: ['reservas', 'Cambios de última hora'],
    tirita: ['tirita', 'Tira para los camareros'],
    contacto: ['contacto', 'Último fotograma con sonido'],
    orden: ['orden', 'Inventario del encargo']
  };
  const documentArt = new Map([
    ['Recepción de los sobres', 'resguardo'],
    ['Álbum del aniversario', 'dedicatorias'],
    ['Reverso de la receta', 'espejo'],
    ['Fotograma del salón', 'contacto']
  ]);
  const src = key => '/banquete-' + key + '.webp';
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
    scene.closest('[data-vd-case="10"]').style.setProperty('--bq-stage', 'url("' + src(room[0]) + '")');
    setPhoto(scene.querySelector('.ae-image'), 'escena-' + room[0], room[1]);
    const points = [...scene.querySelectorAll('.ae-marker')];
    scene.querySelectorAll('.mansion-find').forEach((button, i) => {
      const point = points[i];
      const image = materials[point?.dataset.material]?.[0] || materialFor(button.textContent);
      setPhoto(button.querySelector('img'), image || (point?.dataset.action === 'decision' ? 'orden' : room[0]), '');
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
    bag.style.setProperty('--bq-place', 'url("' + src(key) + '")');
    const explore = bag.querySelector('button[data-visit-room]');
    const summary = bag.querySelector(':scope > summary');
    if (summary && summary.textContent.startsWith('Explorar e inventario')) {
      summary.textContent = summary.textContent.replace('Explorar e inventario', 'Álbum de la boda');
    }
    const empty = /\b0\s+(?:pruebas?|objetos?)\b/i.test(summary?.textContent || '');
    if (explore && empty && !bag.querySelector('.bq-first-visit')) {
      note(explore.parentElement, 'Explora el lugar para recoger tu primer objeto del banquete.', 'bq-first-visit');
    }
    const held = bag.querySelector('.inventario-objetos .inventario-ficha')?.parentElement;
    if (held && !held.parentElement.querySelector('.bq-combine-guide')) {
      const p = document.createElement('p');
      p.className = 'bq-combine-guide';
      p.textContent = 'Marca dos pruebas de este lugar para crear una ficha de contraste.';
      held.before(p);
    }
    for (const thumb of bag.querySelectorAll('.inventario-objetos .archivo-objeto')) {
      const row = thumb.parentElement;
      const id = row.querySelector('input[data-focus-key]')?.dataset.focusKey?.replace(/^item:/, '');
      const itemKey = materials[id]?.[0] || materialFor(row.textContent);
      if (!itemKey) continue;
      thumb.style.setProperty('--bq-object', 'url("' + src(itemKey) + '")');
      thumb.classList.add('bq-object');
    }
  }
  function mark() {
    const frame = document.querySelector(selector);
    if (!frame) return;
    const scene = frame.querySelector('[data-case-pane="escenario"]');
    if (scene) refreshScene(scene);
    const bag = frame.querySelector('.expedition-inventory');
    if (bag) refreshBag(bag);
    for (const card of frame.querySelectorAll('.case-registro .vd-document')) {
      const key = documentArt.get(card.querySelector(':scope > summary')?.textContent.trim());
      if (key) {
        card.classList.add('bq-document');
        card.style.setProperty('--file-art', 'url("' + src(key) + '")');
      }
    }
  }
  let observer;
  function connect() {
    observer?.disconnect();
    const [view, query] = location.hash.slice(1).split('?');
    if (view !== 'valdemar-jugar' || Number(new URLSearchParams(query).get('id')) !== 10) return;
    observer = new MutationObserver(mark);
    observer.observe(document.body, {subtree:true, childList:true});
    mark();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', connect, {once:true});
  else connect();
  window.addEventListener('hashchange', connect);
})();
