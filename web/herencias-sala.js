(() => {
  'use strict';
  const selector = '#valdemar-player [data-vd-case="09"]';
  const places = [
    ['cocinas', 'Mesa de las transparencias y maqueta de la casa'],
    ['reparto', 'Zaguán desde el que se distribuía el pan'],
    ['timbres', 'Armario de timbres del instalador'],
    ['pared', 'Cata de la pared en el dormitorio de costura'],
    ['archivo', 'Archivo en el cuarto de servicio']
  ];
  const materials = {
    sol: ['croquis', 'Croquis del patio'],
    muesca: ['dibujos', 'Dos dibujos sin firma'],
    voz: ['grabadora', 'Nota de voz de la visita'],
    pasos: ['recorrido', 'Recorrido que marcó el aparejador'],
    horas: ['incidencias', 'Incidencias del miércoles 12'],
    tira: ['panaderia', 'Tira de la panadería'],
    impulsos: ['continuidad', 'Cuaderno de continuidad'],
    caja: ['bornes', 'Placa de los bornes'],
    vuelta: ['cable', 'El cable que falta'],
    corte: ['jamba', 'Corte de la jamba central'],
    cargos: ['partes', 'Promesas sin fecha'],
    carta: ['carta', 'Carta de las hermanas'],
    ficha: ['anexos', 'Tres anexos independientes'],
    firmas: ['acta', 'Criterio acordado al entrar']
  };
  const documentArt = new Map([
    ['Plano de Lucía', 'dibujos'],
    ['Plano de Mara', 'ventana'],
    ['Factura del instalador', 'pulsador'],
    ['Expediente de reforma', 'carpeta']
  ]);
  const src = key => '/herencias-' + key + '.webp';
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
    scene.closest('[data-vd-case="09"]').style.setProperty('--hc-stage', 'url("' + src(room[0]) + '")');
    setPhoto(scene.querySelector('.ae-image'), 'escena-' + room[0], room[1]);
    const points = [...scene.querySelectorAll('.ae-marker')];
    scene.querySelectorAll('.mansion-find').forEach((button, i) => {
      const point = points[i];
      const image = materials[point?.dataset.material]?.[0] || materialFor(button.textContent);
      setPhoto(button.querySelector('img'), image || (point?.dataset.action === 'decision' ? 'anexos' : room[0]), '');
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
    bag.style.setProperty('--hc-place', 'url("' + src(key) + '")');
    const explore = bag.querySelector('button[data-visit-room]');
    const summary = bag.querySelector(':scope > summary');
    if (summary && summary.textContent.startsWith('Explorar e inventario')) {
      summary.textContent = summary.textContent.replace('Explorar e inventario', 'Carpeta de la casa');
    }
    const empty = /\b0\s+(?:pruebas?|objetos?)\b/i.test(summary?.textContent || '');
    if (explore && empty && !bag.querySelector('.hc-first-visit')) {
      note(explore.parentElement, 'Explora el lugar para recoger tu primer objeto de la casa.', 'hc-first-visit');
    }
    const held = bag.querySelector('.inventario-objetos .inventario-ficha')?.parentElement;
    if (held && !held.parentElement.querySelector('.hc-combine-guide')) {
      const p = document.createElement('p');
      p.className = 'hc-combine-guide';
      p.textContent = 'Marca dos pruebas de este lugar para crear una ficha de contraste.';
      held.before(p);
    }
    for (const thumb of bag.querySelectorAll('.inventario-objetos .archivo-objeto')) {
      const row = thumb.parentElement;
      const id = row.querySelector('input[data-focus-key]')?.dataset.focusKey?.replace(/^item:/, '');
      const itemKey = materials[id]?.[0] || materialFor(row.textContent);
      if (!itemKey) continue;
      thumb.style.setProperty('--hc-object', 'url("' + src(itemKey) + '")');
      thumb.classList.add('hc-object');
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
        card.classList.add('hc-document');
        card.style.setProperty('--file-art', 'url("' + src(key) + '")');
      }
    }
  }
  let observer;
  function connect() {
    observer?.disconnect();
    const [view, query] = location.hash.slice(1).split('?');
    if (view !== 'valdemar-jugar' || Number(new URLSearchParams(query).get('id')) !== 9) return;
    observer = new MutationObserver(mark);
    observer.observe(document.body, {subtree:true, childList:true});
    mark();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', connect, {once:true});
  else connect();
  window.addEventListener('hashchange', connect);
})();
