// The server cannot see URL fragments. Keep shared game links on the same origin
// and restore their original address before the app reads its route.
(() => {
  const app = document.currentScript.hasAttribute('data-aplicacion');
  if (app && location.pathname === '/aplicacion.html') {
    history.replaceState(history.state, '', '/' + location.search + location.hash);
  }

  let leaving = false;
  function openHome(anchor = '') {
    if (leaving) return;
    leaving = true;
    history.replaceState(history.state, '', '/' + location.search + anchor);
    location.reload();
  }
  if (app) window.openSiteHome = openHome;

  function navigate() {
    const hash = location.hash;
    if (hash === '#planes') {
      location.replace('/suscripcion/' + location.search);
      return;
    }
    const oldCase = /^#valdemar\?id=(0?[1-9]|1[0-2])$/.exec(hash);
    if (oldCase) {
      location.replace('/valdemar/' + oldCase[1].padStart(2,'0') + '/' + location.search);
      return;
    }
    const home = hash.split('?')[0] === '#inicio';
    const root = location.pathname === '/' || location.pathname === '/index.html';
    if (app) {
      if (home || (root && (!hash || ['#contenido', '#juegos-incluidos', '#demo', '#pase'].includes(hash)))) {
        openHome(home ? '' : hash);
      }
      return;
    }

    if (home) {
      history.replaceState(history.state, '', '/' + location.search);
      window.scrollTo(0, 0);
    } else if (hash && !hash.startsWith('#:~:text=') && !document.getElementById(hash.slice(1))) {
      location.replace('/aplicacion.html' + location.search + hash);
    }
  }

  window.addEventListener('hashchange', navigate);
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    leaving = false;
    navigate();
  });
  navigate();
})();
