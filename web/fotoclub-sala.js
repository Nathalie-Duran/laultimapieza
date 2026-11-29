(() => {
  'use strict';
  const rooms = [
    ['taquilla', 'Taquilla y equipo del fotoclub'],
    ['contactos', 'Hojas de contacto en el laboratorio'],
    ['caseta', 'Caseta de vigilancia junto al mar'],
    ['marginador', 'Marginador bajo la ampliadora'],
    ['edicion', 'Mesa de edición fotográfica']
  ];
  const materialArt = {
    prestamos: 'prestamos', vuelta: 'grabadora', clave: 'taquilla',
    contacto: 'contactos', puestos: 'croquis', declaraciones: 'grabadora',
    plancha: 'plancha', franjas: 'regla', manga: 'uniforme'
  };
  const frameSelector = '#valdemar-player [data-vd-case="07"]';
  const urlFor = name => '/fotoclub-' + name + '.webp';
  function artFor(text) {
    if (/pr[eé]stamo|inventario|registro|archivo de pel[ií]cula/i.test(text)) return 'prestamos';
    if (/obturador/i.test(text)) return 'obturador';
    if (/estuche|funda/i.test(text)) return 'funda';
    if (/empalme/i.test(text)) return 'empalme';
    if (/sello/i.test(text)) return 'sellos';
    if (/turno|relevo/i.test(text)) return 'turnos';
    if (/cartela/i.test(text)) return 'cartela';
    if (/manga|uniforme/i.test(text)) return 'uniforme';
    if (/croquis/i.test(text)) return 'croquis';
    if (/carta\b/i.test(text)) return 'carta';
    if (/mensaje|voz|grabaci[oó]n|testi|contestador|declaraci[oó]n/i.test(text)) return 'grabadora';
    if (/torre|caseta|socorrista|puesto|quiosco/i.test(text)) return 'caseta';
    if (/borde|perforaci[oó]n/i.test(text)) return 'borde';
    if (/tira|negativo/i.test(text)) return 'negativos';
    if (/plancha|m[aá]scara|marginador|franja/i.test(text)) return 'marginador';
    if (/contacto/i.test(text)) return 'contactos';
    if (/pie|edici[oó]n|portada/i.test(text)) return 'edicion';
    return 'mesa';
  }
  function setImage(image, key, alt) {
    if (!image || image.dataset.materialPhoto) return;
    const url = urlFor(key);
    if (image.getAttribute('src') !== url) image.src = url;
    if (image.alt !== alt) image.alt = alt;
  }
  function sync(frame) {
    const scene = frame.querySelector('[data-case-pane="escenario"]');
    const stops = Array.from(scene?.querySelectorAll('.ae-route li') || []);
    const current = stops.findIndex(item => item.querySelector('[aria-current="step"]'));
    const room = rooms[current];
    if (room && scene) {
      setImage(scene.querySelector('.ae-image'), ...room);
      const points = Array.from(scene.querySelectorAll('.ae-marker'));
      const objects = scene.querySelectorAll('.mansion-find');
      objects.forEach((button, i) => {
        const point = points[i];
        const key = point?.dataset.action === 'inspect' ? room[0]
          : point?.dataset.action === 'decision' ? 'edicion'
          : materialArt[point?.dataset.material] || artFor(button.textContent);
        setImage(button.querySelector('img'), key, '');
      });
    }
    const inventory = frame.querySelector('.expedition-inventory');
    if (inventory) {
      const place = inventory.querySelector('select[data-focus-key="places"]');
      const selected = place ? Number(place.value) : current;
      const chosen = rooms[selected] || rooms[0];
      inventory.style.setProperty('--fc-place', 'url("' + urlFor(chosen[0]) + '")');
      const visit = inventory.querySelector('button[data-visit-room]');
      const firstVisit = visit && /\b0\s+(?:pruebas?|objetos?)\b/i.test(inventory.querySelector('summary')?.textContent || '');
      if (firstVisit && !visit.parentElement.querySelector('.fc-first-visit')) {
        const guide = document.createElement('p');
        guide.className = 'fc-first-visit';
        guide.textContent = 'Explora el lugar y recoge un objeto para examinarlo en tu carpeta.';
        visit.parentElement.prepend(guide);
      }
      for (const thumb of inventory.querySelectorAll('.inventario-objetos .archivo-objeto')) {
        const name = thumb.parentElement;
        const key = artFor(name.textContent);
        thumb.style.backgroundImage = 'url("' + urlFor(key) + '")';
        thumb.style.backgroundPosition = 'center';
        thumb.style.backgroundSize = 'cover';
      }
    }
  }
  // Only follow the SPA while the player is in this case. Observe rebuilt views,
  // including role changes and saved rooms, without replacing any game controls.
  let observer;
  function connect() {
    observer?.disconnect();
    const [route, query] = location.hash.slice(1).split('?');
    if (route !== 'valdemar-jugar' || Number(new URLSearchParams(query).get('id')) !== 7) return;
    const update = () => {
      const frame = document.querySelector(frameSelector);
      if (frame) sync(frame);
    };
    observer = new MutationObserver(update);
    observer.observe(document.body, {subtree: true, childList: true});
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', connect, {once:true});
  else connect();
  window.addEventListener('hashchange', connect);
})();
