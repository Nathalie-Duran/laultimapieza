// Coda de El origen. Se monta después de abrir la cerradura de las cinco piezas.
const placas = [
  ['Faro', 'La otra hija', 'M4 35h32M14 35l3-19h6l3 19M14 16h12v-6l-6-4-6 4zM12 16h16M9 10l-6-3m6 6-6 2m28-5 6-3m-6 6 6 2M19 34v-6h2v6'],
  ['613', 'La habitación 613', 'M5 34h30M10 34V6h20v28M13 34V9h14v25M23 23h2M18 15h4'],
  ['Nilo', 'El último meridiano', 'M2 28 17 7l13 21H2m15-21 2 21M24 17l5-6 10 17h-9M4 33q4-3 8 0t8 0 8 0 8 0'],
  ['París', 'Todas las vidas que no vivimos', 'M3 32 19 16a8 8 0 1 1 5 5L8 37M8 27l5 5m-8-2 5 5M24 11a3 3 0 1 0 6 0 3 3 0 1 0-6 0'],
  ['División Cero', 'División Cero', 'M19 4 33 9v11q0 10-14 17Q5 30 5 20V9Z M19 11l2.2 5.3 5.8.4-4.4 4 1.4 5.8-5-3-5 3 1.4-5.8-4.4-4 5.8-.4z']
];
const ruta = [3,1,2,0,4];
const escenas = [
  {
    title:'Cinco negativos',
    intro:'La caja de madera se abre al encajar la quinta pieza. Dentro hay un visor y una llave de latón sin número. Al trasluz, cada pieza deja ver un negativo diminuto. En los cinco, la misma mujer de rojo, de espaldas.',
    nota:'«En París recibí una carta de la 613. Al salir del hotel, seguí el Nilo hasta ver el faro. Allí me esperaba un agente de una división que no existe».',
    tarea:'Coloca las piezas en el orden de su viaje. Si sois dos, una persona puede leer la nota y la otra montar el disco.',
    ayuda:'Sigue los lugares de la nota de izquierda a derecha. Empieza por París y termina con División Cero.',
    confirmar:'Mirar por el visor',
    error:'Los bordes de las fotos no casan. Sigue el viaje de la mujer. Puedes deshacer los últimos pasos.'
  },{
    title:'Los nueve minutos',
    intro:'Las fotos encajan. Son cinco vistas del mismo andén. Hay un banco vacío y una sombra larga sobre las baldosas. Donde debería estar la persona que la proyecta, el papel está raspado.',
    nota:'«En la última toma, mi reloj marca las 03:17. Entre la primera y la última pasaron exactamente nueve minutos. En la primera todavía se veía el cristal entero».',
    tarea:'Ajusta el reloj a la hora de la primera fotografía.',
    ayuda:'Resta nueve minutos a las 03:17. Ajusta la hora a 03 y los minutos a 08.',
    confirmar:'Revelar la primera toma',
    error:'La imagen sigue velada. Las 03:17 corresponden a la última toma. Retrocede nueve minutos.'
  },{
    title:'Al otro lado del cristal',
    intro:'Sobre el cristal empañado de la taquilla alguien ha trazado un círculo abierto con una raya. El negativo rojo lleva el mismo trazo. Detrás del cristal empieza a sonar un teléfono.',
    nota:'«El negativo rojo se deslizó dos muescas a la derecha y una hacia arriba. Si juntas las marcas, podrás pasar».',
    tarea:'Mueve la lámina roja para superponer su símbolo al dorado. Cada pulsación desplaza una muesca.',
    ayuda:'Desde la posición inicial, mueve el negativo dos muescas a la izquierda y una hacia abajo. «Reiniciar» devuelve la lámina al principio.',
    confirmar:'Abrir el paso',
    error:'Aún se ven dos marcas. Invierte los desplazamientos que describe la nota.'
  }
];
const decisiones = {
  atender: {
    accion:'Descolgar',
    titulo:'Al otro lado',
    escena:'El auricular está tibio. Oyes tu propia voz, un poco más cansada. «Llevo toda la noche llamando. ¿Sigues ahí?»',
    gesto:'Dices que sí. Al otro lado, alguien deja por fin de contener la respiración. Os quedáis un rato escuchando llover.'
  },
  esperar: {
    accion:'Dejar que suene',
    titulo:'El último timbrazo',
    escena:'El teléfono se calla. En el silencio oyes un golpecito contra el cristal. Luego otro. Descubres que llevas un rato marcando ese mismo ritmo con los dedos.',
    gesto:'Apartas la mano y esperas. Al otro lado, los golpes continúan. Acercas la silla al cristal.'
  },
  pasar: {
    accion:'Pasar el teléfono por la ventanilla',
    titulo:'La otra taquilla',
    escena:'Empujas el teléfono por el hueco donde antes se vendían billetes. Alguien tira despacio del cable. El timbre se corta a mitad de una nota.',
    gesto:'«Gracias», dice una voz detrás del cristal. Por la ranura vuelve un billete recién cortado. La casilla de destino está en blanco.'
  }
};
const boton = (id, label, cls='', extra='') =>
  `<button type="button" class="og-btn ${cls}" data-og="${id}" ${extra}>${label}</button>`;
const trazo = (i, color='currentColor') =>
  `<path d="${placas[i][2]}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const signo = '<path d="M-9-13a16 16 0 1 0 18 0M0-23V23" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
const fmt = n=>String(n).padStart(2,'0');
const gradientes = `<defs>
  <linearGradient id="og-bronce" x1="0" x2="1" y1="0" y2=".6">
    <stop stop-color="#805426"/><stop offset=".19" stop-color="#ddb36a"/><stop offset=".34" stop-color="#fff3ba"/><stop offset=".56" stop-color="#a2652b"/><stop offset=".84" stop-color="#ecce89"/><stop offset="1" stop-color="#986032"/>
  </linearGradient>
  <radialGradient id="og-cristal" cx=".35" cy=".2" r=".75">
    <stop stop-color="#274449"/><stop offset="1" stop-color="#060f12"/>
  </radialGradient>
  <radialGradient id="og-niebla" cx=".5" cy=".44" r=".67">
    <stop stop-color="#faeac1"/><stop offset=".4" stop-color="#9b9e8d"/><stop offset="1" stop-color="#21333a"/>
  </radialGradient>
</defs>`;
function esfera(interior){
  return `<svg class="og-dial" aria-hidden="true" viewBox="-160 -160 320 320">
    ${gradientes}
    <circle r="152" stroke="#674b2f" fill="#121719" />
    <circle r="145" stroke="url(#og-bronce)" stroke-width="8" fill="url(#og-cristal)"/>
    <circle r="138" stroke="#a9814a" fill="none"/>
    ${Array.from({length:60},(_,i)=>`<path transform="rotate(${i*6})" d="M0-134v${i%5?6:13}" stroke="#eac887" stroke-width="${i%5?1:2}"/>`).join('')}
    <circle r="118" fill="none" stroke="#a0855770"/>
    ${interior}
    <circle r="9" stroke="#442d19" stroke-width="3" fill="url(#og-bronce)"/>
    <path d="M-4-3 4 3" stroke="#60492f" stroke-width="2"/>
  </svg>`;
}
function disco(montaje){
  return esfera(Array.from({length:5},(_,i)=>{
    const angulo=72*i, pieza=montaje[i], puesta=pieza!=null;
    return `<g transform="rotate(${angulo})">
      <path d="M0 0-67.6-93a115 115 0 0 1 135.2 0Z" fill="${puesta?'url(#og-bronce)':'#091918'}" stroke="#574526" stroke-width="2"/>
      <g transform="translate(0 -77) rotate(${-angulo})">
        ${puesta?`<g transform="scale(1.35) translate(-20 -20)">${trazo(pieza,'#352613')}</g>`:`<text fill="#d0b680" y="9" text-anchor="middle" font-size="26">${i+1}</text>`}
      </g></g>`;
  }).join('')+'<circle r="36" fill="#172223" stroke="#edd09a" stroke-width="3"/><circle r="29" fill="none" stroke="#a67947" stroke-width="5" stroke-dasharray="3 2"/>');
}
function reloj(h,m){
  return esfera(`<circle r="72" stroke="#d7a3534d" fill="none"/>
    ${Array.from({length:12},(_,i)=>`<text font-size="19" text-anchor="middle" y="6" fill="#fae2ad" transform="rotate(${30*i}) translate(0 -102) rotate(${-30*i})">${i||12}</text>`).join('')}
    <g transform="rotate(${30*h+m/2})"><path fill="url(#og-bronce)" stroke="#fae4ab" d="M-4 14V-44L-8-55 0-75 8-55 4-44V14Z"/></g>
    <g transform="rotate(${6*m})"><path fill="#f3d7ac" d="M-3 23V-90L0-118 3-90V23Z"/></g>`);
}
function placa(x,y,final=false,decision=null){
  const u=x*22,v=y*22;
  const atendido=decision==='atender', pasado=decision==='pasar';
  return `<svg aria-hidden="true" class="og-foto" viewBox="0 0 400 288">
    ${gradientes}
    <rect width="400" height="288" fill="url(#og-niebla)"/>
    <path d="M0 208H400V288H0Z" fill="#283132"/>
    <path d="M0 80 200 13 400 80M-50 80 200 0 450 80M0 108 200 54 400 108M0 139 200 96 400 139M25 218V60M375 218V60M85 212V85M315 212V85" stroke="#112326" stroke-width="9" fill="none" opacity=".69"/>
    <path d="M0 240H400M0 268H400M35 288 160 208M365 288 240 208M200 288V208" opacity=".52" stroke="#a89976"/>
    <path d="M200 0V55m-14 16 9-16h10l9 16Z" stroke="#263339" fill="#273234"/>
    <path d="M195 72h10L338 238H62Z" fill="#fff3cd" opacity=".23"/>
    <circle cx="200" cy="73" r="5" fill="#fff5c3"/>
    <path d="M40 166h95v7H40zm0 10h95v7H40zm-3 11h101v6H37zm7 6h6v19h-6zm79 0h6v19h-6z" fill="#29302d"/>
    <path d="M98 206l13 1-28 44-48 18z" fill="#102226" opacity=".55"/>
    <g fill="#132127">
      <path d="M0 26h400v12H0zM8 32h10v190H8zM382 32h10v190h-10zM0 215h400v73H0z"/>
      <path d="M0 230h400v14H0z" fill="url(#og-bronce)" opacity=".42"/>
      <path d="M19 39h48L18 163zm63 0h7L18 201v-14zm255 0h25l-70 173h-28z" fill="#fff5c3" opacity=".11"/>
    </g>
    ${pasado?`<g transform="translate(145 201) rotate(-8)">
      <rect width="109" height="43" rx="3" fill="#f3d9aa"/>
      <path d="M80 0v43" stroke="#5d3026" stroke-dasharray="3 3"/>
      <path d="M7 8h64v26H7Z" stroke="#86503e" fill="none"/>
      <text x="96" y="27" text-anchor="middle" fill="#77403c" font-size="16">VI</text></g>`:`
    <g transform="translate(200 195) scale(${final?1:.73})">
      <ellipse cx="0" cy="32" rx="88" ry="7" fill="#070e11" opacity=".65"/>
      <path d="M46 4q57 42 98-6q15-24 75 4" stroke="#091619" stroke-width="4" fill="none"/>
      <path d="M-65 30l7-15 17-15 3-23h76L41 0l17 15 7 15z" fill="#722123" stroke="#491419" stroke-width="3"/>
      <ellipse cx="0" cy="6" rx="29" ry="20" fill="#311719" stroke="url(#og-bronce)" stroke-width="4"/>
      ${Array.from({length:10},(_,i)=>`<circle transform="translate(0 6) scale(1 .66) rotate(${i*32})" cy="-21" r="4.3" fill="#dbba88"/>`).join('')}
      <path transform="${atendido?'translate(92 -49) rotate(34)':''}" d="M-65-24q-7-14 3-19Q0-60 62-43q10 5 3 19l-26 4-7-12h-64l-7 12Z" fill="#9d3535" stroke="#48171b" stroke-width="3"/>
      ${!decision&&final?'<path class="og-pulso" d="M-76-24q-11-8-4-21m-5 28q-16-12-9-33M76-24q11-8 4-21m5 28q16-12 9-33" stroke="#ffe0a6" stroke-width="3" fill="none"/>':''}
    </g>`}
    ${final?'':`<rect x="${37+u}" y="${28+v}" width="326" height="232" fill="#8d242f15" stroke="#9e3739" stroke-width="2"/>
    <g transform="translate(200 143)" color="#513915"><circle r="27" fill="#16292a"/><g color="#ffe29a">${signo}</g></g>
    <g transform="translate(${200+u} ${143+v})" color="#f36a56"><circle r="27" fill="#57111433" stroke="#a63534"/>${signo}</g>`}
    <path d="M0 10H400M0 278H400" stroke="#1c1e1b" stroke-dasharray="8 12" stroke-width="9"/>
  </svg>`;
}

export function iniciarOrigen(host,{salir,terminar,tono}){
  let paso=0, montaje=[], hora=2, minuto=5, x=2, y=-1, decision=null;
  const escena=()=>escenas[paso];
  const raiz=host.ownerDocument.createElement('section');
  raiz.className='og-capitulo';
  host.replaceChildren(raiz);
  const buscar=s=>raiz.querySelector(s);
  const sonar=(s,n)=>tono?.(s,n);
  function mandos(){
    if(paso===0)return `<div class="og-placas">${[0,2,3,4,1].map(i=>boton('disco'+i,
      `<svg viewBox="0 0 40 40" aria-hidden="true">${trazo(i)}</svg>${placas[i][0]}`, '', `title="${placas[i][1]}" aria-pressed="${montaje.includes(i)}"`)).join('')}</div>
      ${boton('deshacer','Deshacer','og-texto',montaje.length?'':'disabled')}`;
    if(paso===1)return `<div class="og-hora">
      ${['hora','minuto'].map((u,i)=>`<div>${boton(u+'-','−','',`aria-label="Restar ${u}"`)}<b>${fmt(i?minuto:hora)}</b>${boton(u+'+','+','',`aria-label="Sumar ${u}"`)}<small>${i?'Minutos':'Hora'}</small></div>`).join('')}</div>`;
    const flecha=(id,signo,label,off)=>boton(id,signo,'',`aria-label="${label}" ${off?'disabled':''}`);
    return `<div class="og-flechas">${flecha('izq','←','Izquierda',x===-2)}${flecha('arr','↑','Arriba',y===-2)}${flecha('abj','↓','Abajo',y===2)}${flecha('der','→','Derecha',x===2)}</div>${boton('reset','Reiniciar','og-texto')}`;
  }
  function actualizar(foco){
    buscar('.og-grafico').innerHTML=paso===0?disco(montaje):paso===1?reloj(hora,minuto):placa(x,y);
    buscar('.og-mandos').innerHTML=mandos();
    const pos=(n,d1,d2)=>n?Math.abs(n)+' '+(n>0?d1:d2):'centrado';
    buscar('.og-estado').textContent=paso===0?(montaje.length?montaje.map(i=>placas[i][0]).join(' · '):'Disco vacío · 0 de 5'):
      paso===1?fmt(hora)+':'+fmt(minuto):x||y?'Desvío horizontal, '+pos(x,'a la derecha','a la izquierda')+'. Vertical, '+pos(y,'abajo','arriba')+'.':'Las marcas coinciden';
    buscar('.og-error').textContent='';
    if(foco){
      const b=buscar(`[data-og="${foco}"]`);
      (b&&!b.disabled?b:buscar('.og-estado')).focus({preventScroll:true});
    }
  }
  function dibujar(){
    const act=escena();
    const final=decisiones[decision];
    raiz.innerHTML=`<header class="og-cabecera">${boton('salir','← Mundos','og-texto')}<span>VI &nbsp; / &nbsp; El origen</span></header>
      ${act?`<article class="og-plano">
        <div class="og-relato"><span class="og-num">Prueba 0${paso+1} de 03</span>
          <h1 tabindex="-1">${act.title}</h1><p>${act.intro}</p>
          <blockquote>${act.nota}</blockquote>
          <p class="og-tarea">${act.tarea}</p>
          <details><summary>Ayuda</summary><p>${act.ayuda}</p></details>
        </div>
        <div class="og-caja"><div class="og-grafico"></div><div class="og-estado" role="status" tabindex="-1"></div>
          <div class="og-mandos"></div><div role="alert" class="og-error"></div>${boton('comprobar',act.confirmar,'og-confirmar')}
        </div>
      </article>`:`<article class="og-plano og-final">
        <div class="og-grafico">${placa(0,0,true,decision)}</div>
        <div class="og-relato">
          <span class="og-num">El andén &nbsp; / &nbsp; ${final?'03:18':'03:17'}</span>
          ${final?`<h1 tabindex="-1">${final.titulo}</h1>
          <p>${final.escena}</p><p>${final.gesto}</p>
          <blockquote>El minutero avanza. Le das la vuelta a la fotografía. En el papel, aún húmedo, acaba de aparecer lo que has hecho.</blockquote>
          ${boton('terminar','Volver a los seis mundos','og-confirmar')}`:`
          <h1 tabindex="-1">La última pieza</h1>
          <p>Estás dentro de la taquilla. El teléfono rojo suena a tu lado. Por debajo de la ventanilla se desliza una sexta foto. La tomaron desde el banco hace un instante.</p>
          <p>En el cristal reconoces tu reflejo. Al dorso hay una sola línea, escrita con tu letra.</p>
          <blockquote>«¿Qué significa realmente estar vivo?»</blockquote>
          <div class="og-decision">${Object.entries(decisiones).map(([id,d])=>boton(id,d.accion)).join('')}</div>`}
        </div></article>`}`;
    if(act)actualizar();
    buscar('h1').focus({preventScroll:true});
    raiz.scrollIntoView({block:'start'});
  }
  raiz.addEventListener('click',ev=>{
    const b=ev.target.closest('[data-og]');
    if(!b||b.disabled)return;
    const id=b.dataset.og;
    if(id==='salir')return decision?terminar():salir();
    if(paso===3){
      if(decision)return id==='terminar'?terminar():undefined;
      if(Object.hasOwn(decisiones,id)){
        decision=id;sonar(.36,392);dibujar();
      }
      return;
    }
    if(id==='comprobar'){
      const bien=paso===0?ruta.every((v,i)=>montaje[i]===v):paso===1?hora===3&&minuto===8:x===0&&y===0;
      if(!bien){
        buscar('.og-error').textContent=paso===0&&montaje.length<5?'Aún quedan piezas por colocar.':escena().error;
        sonar(.15,143);return;
      }
      paso++;sonar(.36,440+paso*58);dibujar();return;
    }
    if(id.startsWith('disco')){
      const i=Number(id.slice(5));
      if(montaje.includes(i))montaje=montaje.filter(v=>v!==i);
      else montaje.push(i);
    }
    if(id==='deshacer')montaje.pop();
    if(id==='hora+')hora=(hora+1)%24;
    if(id==='hora-')hora=(hora+23)%24;
    if(id==='minuto+')minuto=(minuto+1)%60;
    if(id==='minuto-')minuto=(minuto+59)%60;
    if(id==='izq')x--;
    if(id==='der')x++;
    if(id==='arr')y--;
    if(id==='abj')y++;
    if(id==='reset'){x=2;y=-1}
    sonar(.05,286);actualizar(id);
  });
  dibujar();
}
