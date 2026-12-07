// The server cannot see URL fragments. Keep shared game links on the same origin
// and restore their original address before the app reads its route.
(() => {
  const app = document.currentScript.hasAttribute('data-aplicacion');
  if (app && location.pathname === '/aplicacion.html') {
    history.replaceState(history.state, '', '/' + location.search + location.hash);
  }

  function navigate() {
    const hash = location.hash;
    const home = hash.split('?')[0] === '#inicio';
    const root = location.pathname === '/' || location.pathname === '/index.html';
    if (app) {
      if (home || (root && (!hash || ['#contenido', '#juegos-incluidos', '#demo', '#pase'].includes(hash)))) {
        history.replaceState(history.state, '', '/' + location.search + (home ? '' : hash));
        location.reload();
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
  navigate();
})();
