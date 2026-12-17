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
    intro:'La llave de latón abre una caja de madera. Dentro hay un visor. Al trasluz, cada pieza deja ver un negativo diminuto. En todos aparece la mujer del abrigo rojo.',
    nota:'«En París me dieron dos llaves. Una abría la 613. Al salir, seguí el Nilo hasta ver el faro. Allí me esperaba un agente de una división que no existe».',
    tarea:'Coloca las piezas en el orden de su viaje. Si sois dos, una persona puede leer la nota y la otra montar el disco.',
    ayuda:'Sigue los lugares de la nota de izquierda a derecha. Empieza por París y termina con División Cero.',
    confirmar:'Mirar por el visor',
    error:'Los bordes de las fotos no casan. Sigue el viaje de la mujer. Puedes deshacer los últimos pasos.'
  },{
    title:'Los nueve minutos',
    intro:'Las cinco fotos encajan. Son cinco vistas del mismo andén. En todas, alguien ha raspado del papel la figura de una niña. Bajo el banco se lee una hora. Las 03:17.',
    nota:'«Todos los relojes se pararon cuando mi hija desapareció. Solo estuvo nueve minutos en el andén. Quiero verla llegar otra vez».',
    tarea:'Ajusta el reloj al minuto exacto en que la niña llegó al andén.',
    ayuda:'Resta nueve minutos a las 03:17. Mueve la aguja corta hasta el 3 y la larga hasta el minuto 08.',
    confirmar:'Revelar la primera toma',
    error:'El andén sigue vacío. Las 03:17 corresponden a su desaparición. Busca el instante anterior de su llegada.'
  },{
    title:'Al otro lado del cristal',
    intro:'La niña dibuja un círculo abierto con una raya en el cristal. Años después, una mujer traza el mismo signo desde el otro lado. Sus manos casi se tocan.',
    nota:'«El negativo rojo se deslizó dos muescas a la derecha y una hacia arriba. Si consigues que las dos marcas coincidan, podrá verme».',
    tarea:'Mueve la lámina roja para superponer su símbolo al dorado. Cada pulsación desplaza una muesca.',
    ayuda:'Desde la posición inicial, mueve el negativo dos muescas a la izquierda y una hacia abajo. «Reiniciar» devuelve la lámina al principio.',
    confirmar:'Abrir el paso',
    error:'Aún se ven dos marcas. Invierte los desplazamientos que describe la nota.'
  }
];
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
function placa(x,y,final=false){
  const u=x*22,v=y*22;
  return `<svg aria-hidden="true" class="og-foto" viewBox="0 0 400 288">
    ${gradientes}
    <rect width="400" height="288" fill="url(#og-niebla)"/>
    <path d="M0 208H400V288H0Z" fill="#283132"/>
    <path d="M0 80 200 13 400 80M-50 80 200 0 450 80M0 108 200 54 400 108M0 139 200 96 400 139M25 218V60M375 218V60M85 212V85M315 212V85" stroke="#112326" stroke-width="9" fill="none" opacity=".69"/>
    <path d="M0 240H400M0 268H400M35 288 160 208M365 288 240 208M200 288V208" opacity=".52" stroke="#a89976"/>
    <path d="M200 0V55m-14 16 9-16h10l9 16Z" stroke="#263339" fill="#273234"/>
    <circle cx="200" cy="73" r="5" fill="#fff5c3"/>
    <g transform="translate(${final?33:0} 0)" fill="#15242a">
      <circle cx="153" cy="161" r="10"/><path d="M145 162q-6-7-10 5 7 0 10-5M148 171l12-1 6 9 23-25 5 4-26 35-6-3 9 24h-35l7-32-3 20-6-3 4-21Zm-5 42h7l-4 23h-9zm12 0h8l6 23h-8z"/>
    </g>
    <g transform="translate(${u-(final?34:0)} ${v})">
      <path d="M232 133q1-18 17-17 16 4 12 22l6 12-36-5Z" fill="#251920"/>
      <path d="M238 142h19l9 9 11 42-9 4-7-24 8 49h-52l18-61-18 12-10-17 6-5 6 8Z" fill="#852528" stroke="#5d181b"/>
      <path d="M230 222h9l-3 14h-10zm18 0h11l5 14h-10Z" fill="#221f20"/>
    </g>
    ${final?'':`<rect x="${37+u}" y="${28+v}" width="326" height="232" fill="#8d242f15" stroke="#9e3739" stroke-width="2"/>
    <g transform="translate(200 143)" color="#513915"><circle r="27" fill="#16292a"/><g color="#ffe29a">${signo}</g></g>
    <g transform="translate(${200+u} ${143+v})" color="#f36a56"><circle r="27" fill="#57111433" stroke="#a63534"/>${signo}</g>`}
    <path d="M0 10H400M0 278H400" stroke="#1c1e1b" stroke-dasharray="8 12" stroke-width="9"/>
  </svg>`;
}

export function iniciarOrigen(host,{salir,terminar,tono}){
  let paso=0, montaje=[], hora=2, minuto=5, x=2, y=-1;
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
        <div class="og-grafico">${placa(0,0,true)}</div>
        <div class="og-relato">
          <span class="og-num">El andén &nbsp; / &nbsp; 03:18</span>
          <h1 tabindex="-1">La última pieza</h1>
          <p>Por primera vez, el minutero avanza. La niña atraviesa el cristal y su madre la envuelve en el abrigo rojo.</p>
          <p>—¿Cómo sabías por dónde iba a volver?<br>—No lo sabía, cariño. Dejé una luz encendida en cada casa.</p>
          <p>La caja expulsa una sexta fotografía. El faro, el hotel, el Nilo, la ventana de París y el archivo de División Cero dan al mismo andén. Al dorso, la letra que ya conoces.</p>
          <blockquote>«Cada vez que cruzaba, perdía un recuerdo de mi hija. Dejé uno a salvo en cada mundo. Necesitaba a alguien que pudiera recordarlos todos a la vez. Por eso te busqué. Tú eras la última pieza».</blockquote>
          ${boton('terminar','Cerrar la caja','og-confirmar')}
        </div></article>`}`;
    if(act)actualizar();
    buscar('h1').focus({preventScroll:true});
    raiz.scrollIntoView({block:'start'});
  }
  raiz.addEventListener('click',ev=>{
    const b=ev.target.closest('[data-og]');
    if(!b||b.disabled)return;
    const id=b.dataset.og;
    if(id==='salir')return salir();
    if(id==='terminar'&&paso===3)return terminar();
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
