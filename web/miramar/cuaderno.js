// Vista de solo lectura del progreso de este navegador. El pase se comprueba al jugar.
(function (root) {
  'use strict';

  const mundos = [
    ['la-otra-hija', 'I', 'Suspense', 'La otra hija'],
    ['habitacion-613', 'II', 'Terror psicológico', 'La habitación 613'],
    ['ultimo-meridiano', 'III', 'Aventuras', 'El último meridiano'],
    ['todas-las-vidas', 'IV', 'Romance', 'Todas las vidas que no vivimos'],
    ['division-cero', 'V', 'Policíaco paranormal', 'División Cero'],
    ['el-origen', 'VI', 'El origen', 'La última pieza']
  ];
  const primeros = mundos.slice(0, 5);
  const pieza = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><path d="M3 5h6c-2-5 7-5 5 0h5v5c5-2 5 6 0 5v6h-5c2-6-7-6-5 0H3v-6c6 2 6-7 0-5Z"/></svg>';
  const registro = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const paso = index => 'Sesión ' + (1 + Math.floor(index / 6)) + ' · Prueba ' + (1 + index % 6);

  function leer(key) {
    try { return JSON.parse(root.localStorage.getItem('miramar-' + key)); }
    catch { return null; }
  }

  // Solo necesitamos el lugar de la partida. Ni la sala, ni las respuestas, ni las notas.
  function partida(mode) {
    const saved = leer('sobres-' + mode);
    if (!registro(saved)) return null;
    const {index, phase, stamp, drafts, revision} = saved;
    if (!Number.isInteger(index) || index < 0 || index >= 72) return null;
    if (!['play', 'reveal', 'done'].includes(phase)) return null;
    if (phase === 'done' && (index !== 71 || ![0, 1, 2].includes(saved.history?.[11]))) return null;
    // Al abrir versiones previas, el juego vuelve a crear los dos puestos desde la segunda prueba.
    if ((revision === 2 || index === 0) && (!registro(drafts?.a) || !registro(drafts?.b))) return null;
    return {mode, index, phase, stamp: Number.isSafeInteger(stamp) && stamp > 0 ? stamp : 0};
  }

  function estado() {
    const runs = ['solo', 'duo'].map(partida).filter(Boolean);
    const recent = runs.filter(run => run.phase !== 'done').sort((a, b) => b.stamp - a.stamp)[0] || null;
    const earned = new Set(primeros.map(([id]) => id).filter(id => leer('pieza-' + id) === true));
    if (runs.some(run => run.phase === 'done')) earned.add(primeros[0][0]);
    return {earned, recent, pieces: earned.size};
  }

  function resumen() {
    const {recent, pieces} = estado();
    return {pieces, recent};
  }

  function mecanismo({earned, pieces}, full) {
    const slots = primeros.map(([id, n, , title]) => {
      const has = earned.has(id);
      const label = title + (has ? ' · Pieza obtenida' : ' · Pieza pendiente');
      return '<li class="cm-slot' + (has ? ' cm-earned' : '') + '" aria-label="' + label + '" title="' + label + '">' +
        pieza + '<span>' + n + '</span></li>';
    }).join('');
    const ready = pieces === primeros.length;
    const href = ready ? '/#el-origen' : full ? '/#mundos' : '#perfil?seccion=coleccion';
    const label = ready ? 'Entrar en El origen' : full ? 'Explorar los mundos' : 'Ver los seis mundos';
    const copy = ready ? 'Las cinco piezas encajan. El origen ya está abierto.' :
      'Cada historia te da una pieza. Reúne las cinco para abrir El origen.';
    return '<section class="cm-collection"><div class="cm-caption"><span class="cm-kicker">Mi colección</span>' +
      '<h2>' + pieces + ' de 5 piezas</h2><p>' + copy + '</p></div>' +
      '<ol class="cm-slots" aria-label="Piezas del mecanismo">' + slots + '</ol>' +
      '<a class="cm-link" href="' + href + '">' + label + '</a></section>';
  }

  const nota = '<p class="cm-note">Las partidas y las piezas se guardan en este navegador.</p>';
  function progreso() {
    const state = estado();
    const {recent, earned} = state;
    const finished = earned.has(primeros[0][0]);
    const count = recent ? recent.index + Number(recent.phase === 'reveal') : finished ? 72 : 0;
    const status = recent ? paso(recent.index) + (recent.mode === 'duo' ? ' · En pareja' : ' · A solas') :
      finished ? 'Historia completada · Pieza obtenida' : '12 sesiones · 72 pruebas';
    const title = recent ? 'Continuar partida' : finished ? 'Volver a jugar' : 'Probar gratis';
    const copy = recent ? 'Vuelve a San Elías y retoma la investigación donde la dejaste.' :
      finished ? 'El faro de San Elías guarda la primera pieza del mecanismo.' :
      'Tu hermana desapareció hace 27 años. Hoy te ha enviado una postal.';
    return '<div class="cm-dashboard"><section class="cm-hero">' +
      '<img class="cm-art" src="/miramar/umbral.jpg" alt="" fetchpriority="high">' +
      '<div class="cm-copy"><span class="cm-kicker">Mundo I · Suspense</span><h2>La otra hija</h2>' +
      '<p>' + copy + '</p><div class="cm-status">' + status + '</div>' +
      '<progress class="cm-meter" aria-label="Pruebas resueltas" max="72" value="' + count + '">' + count + ' de 72</progress>' +
      '<div class="cm-actions"><a class="cm-play" href="/#'+(recent?'retomar':'la-otra-hija')+'">' + title + '</a>' +
      '<a class="cm-link" href="/#jugar-en-pareja">Jugar en pareja</a></div></div></section>' +
      mecanismo(state, false) + nota + '</div>';
  }

  function coleccion() {
    const state = estado();
    const {recent, earned, pieces} = state;
    const cards = mundos.map(([id, n, genre, title], i) => {
      const origen = i === 5;
      const done = origen ? pieces === 5 && leer('origen-completo') === true : earned.has(id);
      let label;
      if (origen) label = done ? 'Volver a jugar' : pieces === 5 ? 'Desbloqueado' : 'Bloqueado';
      else if (done) label = 'Pieza obtenida';
      else if (i === 0) label = recent ? paso(recent.index) : 'Probar gratis';
      else label = 'Previsto';
      return '<a class="cm-world cm-w' + i + (done ? ' cm-earned' : '') + '" href="/#' + id + '">' +
        '<span class="cm-thumb cm-t' + i + '" aria-hidden="true"></span>' +
        '<div class="cm-world-info"><span class="cm-kicker">' + n + ' · ' + genre + '</span>' +
        '<h3>' + title + '</h3><span class="cm-state">' + label + '</span></div></a>';
    }).join('');
    return '<div class="cm-dashboard">' + mecanismo(state, true) +
      '<section class="cm-worlds" aria-label="Los seis mundos">' + cards + '</section>' + nota + '</div>';
  }

  // Keep the existing avatar identifiers in storage. The new artwork is shared by
  // the profile, the top bar and the editor so that no migration is needed.
  const emblemas = {
    cobre:['Faro','M6 21h12m-10 0 2-11h4l2 11M8 10h8M9 10V6l3-3 3 3v4M9 6h6M2 5l4 2m12 0 4-2M2 10l4-1m12 0 4 1m-10 8v3'],
    jade:['Brújula','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 3v2m0 14v2M3 12h2m14 0h2M16 8l-2.5 5.5L8 16l2.5-5.5L16 8Zm-5.5 2.5 3 3'],
    ambar:['Llave','M10 12a5 5 0 1 1 2-2l9 9-2 2-2-2-2 2-3-3 2-2-4-4ZM8 7a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z'],
    tinta:['Reloj','M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM10 3a2 2 0 1 1 4 0 2 2 0 1 1-4 0Zm2 2v1m0 3v5l4 2'],
    coral:['Rosa','M12 14c-6-4-1-8 2-6 4 3-2 9-7 6-7-5 0-13 6-10 8-4 11 7 5 10 0 6-10 7-11 0m5 5v3m0-2 8-2M7 6l-4-2 2 6'],
    plata:['Estrella','M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3L12 2Zm-5 5L5 5m12 2 2-2M5 19l2-2m10 0 2 2']
  };
  const nombres=Object.freeze({detective:'Iniciales',...Object.fromEntries(Object.entries(emblemas).map(([id,[label]])=>[id,label]))});
  function sello(id){
    if(!Object.hasOwn(emblemas,id))return '';
    return '<svg class="cm-seal" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="'+emblemas[id][1]+'"/></svg>';
  }
  root.CuadernoMiramar = Object.freeze({progreso, coleccion, resumen, nombres, sello});
})(window);
