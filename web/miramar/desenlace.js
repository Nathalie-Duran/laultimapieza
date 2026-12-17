// Las dos elecciones son independientes. Clara decide qué hará con la fundación.
// Vera conserva su propia voz en cualquier caso.
export const lastDecision={
  prompt:'Clara · Las pruebas ya están a salvo. ¿Qué quieres hacer esta noche?',
  options:[
    ['Entregar las pruebas y contar mi historia','Clara sube al escenario con sus propios documentos.',1],
    ['Aceptar la sucesión de Gabriel','Clara se prepara para dirigir la fundación.',0],
    ['Preservar la intimidad de la familia','Clara deja apagada la proyección pública.',0]
  ]
};
export const veraDecision={
  prompt:'Vera · «Esta vez no voy a desaparecer. Pero necesito saber que puedo elegir».',
  options:[
    ['Salir al escenario','Vera toma el segundo micrófono.',1],
    ['Hablar sin revelar mi identidad actual','Vera abre el canal de voz desde la cabina.',1],
    ['Permanecer fuera de la vida pública','Vera deja apagado el micrófono.',0]
  ]
};
export const endings=[
  {title:'La verdad',text:'La pantalla del teatro se apaga. Gabriel se gira. Una a una aparecen las fotografías originales, las supuestas recreaciones, las fechas y los documentos. A la prensa llega la misma copia protegida.'},
  {title:'La hija perfecta',text:'Clara acepta la dirección de la fundación. Cree que desde dentro podrá corregir lo que descubrió en el archivo. Vera abre por última vez la declaración de Gabriel.'},
  {title:'La versión oficial',text:'Las hermanas entregan las pruebas a las autoridades. Clara deja apagada la proyección pública. La pantalla del teatro se queda en negro.'}
];
export function ending(history={}){
  return endings[history[11]]||endings[2];
}

const recuerdos=[
  'Como en el desayuno, Clara le ofrece la mano. Esta vez es Vera quien le entrelaza los dedos.',
  'Vera le pasa un café. —Dos cucharadas de azúcar. Ahora ya me acuerdo.',
  'Clara se toca el bolsillo. El sobre que guardó esta mañana sigue allí. —Aún podemos poner algo dentro —dice Vera.',
  '—¿Y Alba? —vuelve a preguntar Clara. Vera le enseña la pantalla del móvil. —Se ha quedado dormida esperándote.'
];
const ausencias=[
  'Clara recuerda la mano que le tendió a Vera en el desayuno. Ahora solo tiene el botón en la palma.',
  'Dos cucharadas de azúcar. Clara recuerda el café de aquella mañana. El de hoy se ha quedado frío.',
  'Clara aún guarda el sobre que Vera le dio en el desayuno. No ha vuelto a meter nada dentro.',
  '«¿Y Alba?». Aquel día en el desayuno fue la primera en preguntar por ella. Ahora ni siquiera sabe cuánto habrá crecido.'
];

function teatro(f,h,v){
  if(f===endings[0])return [
    h.foto===true?f.text.replace('Una a una','Durante unos segundos se ve la fotografía del jardín. Después, una a una'):f.text,
    h.audio===true?'En el teatro se escucha la voz de Gabriel. «Desde que cumpliste doce años».':null,
    'Clara sube al escenario.\n—Mi padre lleva veintisiete años pidiendo ayuda para encontrar a mi hermana. Durante veintiséis de esos años sabía dónde estaba.',
    [
      'La cortina se abre. Vera, de espaldas al público y con el impermeable azul marino que llevaba en el faro, se acerca al segundo micrófono.\n—¿Vera?\nVera guarda silencio unos segundos.\n—Hola, papá. Ya puedes dejar de buscarme.\nDeja el micrófono en el atril y coge la mano de Clara. Salen juntas.',
      'Desde la cabina, una voz llega al teatro entero.\n—Hola, papá. Ya puedes dejar de buscarme.\nClara encuentra a su hermana entre bastidores.',
      'Clara cierra su carpeta.\n—Esta es mi declaración. La de mi hermana le pertenece a ella.\nNadie enfoca la cabina.'
    ][v],
    'En mitad del escenario queda la golondrina dorada que Gabriel ha dejado caer.'
  ];
  if(f===endings[1])return [
    f.text,
    [
      'Vera sale al escenario. Deja el papel en el atril.\n—Yo no escribí esto.\nAntes de que Gabriel pueda responder, regresa a la cabina.',
      'Una voz interrumpe el acto.\n—Yo no escribí esto.\nNinguna cámara muestra la cabina.',
      'Vera dobla el papel y lo deja bajo la consola. Nadie anuncia su presencia.'
    ][v],
    'Gabriel sube con Clara. Anuncia su retirada y presenta a su sucesora. El público se levanta para aplaudir.',
    'Vera observa a su hermana desde la cabina. Apaga los monitores. Deja el botón blanco sobre la mesa y se marcha.'
  ];
  return [
    f.text,
    [
      'Vera se acerca al micrófono.\n—Estoy viva. El resto quiero contarlo yo.',
      'Solo se abre el canal de voz. Desde la cabina, Vera dice unas palabras.\n—Estoy viva. El resto quiero contarlo yo.',
      'El técnico cierra ambos canales antes de que Vera salga de la cabina.'
    ][v],
    'Gabriel termina su discurso. Aplausos. Mañana la prensa publicará una fotografía del homenaje. Las hermanas salen por una puerta lateral, compran dos cafés y caminan hasta el faro.',
    '—¿Crees que algún día sabrán lo que pasó?\n—Supongo que algunas personas sí.\n—¿Y las demás?\n—Durante veintisiete años todo el mundo ha tenido una versión de mi vida. Me gustaría tener una que fuera solo mía.',
    'Clara coloca la foto restaurada entre las dos. Permanecen frente al mar hasta que empieza a amanecer.'
  ];
}
function despues(f,h,v){
  if(f===endings[0])return [
    'Se confirma que los restos pertenecen a Alicia Montenegro. Gabriel está en prisión provisional mientras continúa la investigación. Han intervenido la fundación. Beatriz ha declarado. Otras personas empiezan a conocer las circunstancias de su nacimiento. El faro permanece protegido.',
    'Clara llama al timbre de una casa de Oporto. Una niña abre la puerta.',
    '—¿Tú eres mi tía Clara?\n—Eso creo.\n—Mamá dice que haces fotos.\n—Las arreglo.\n—¿Y también sabes hacerlas?\nClara sonríe. —Podemos intentarlo.',
    recuerdos[h.gesto]
  ];
  if(f===endings[1])return [
    'La investigación judicial continúa. La fundación está sometida a auditorías. En el antiguo despacho de Gabriel, Clara ha cambiado los muebles, las fotografías y las cortinas. Sobre la mesa conserva la imagen de las cuatro bajo el limonero.',
    'Una empleada entra con una carpeta.\n—Hemos localizado a una de las personas que estábamos buscando. Ha pedido que no informemos a su familia.\n—Déjamelo aquí. Quiero revisarlo personalmente.',
    'La empleada sale. Clara abre el cajón. Dentro está el botón azul. Junto a la ventana hay una jaula decorativa. Está cerrada.',
    ausencias[h.gesto],
    'En el teléfono sigue el mensaje que envió a Vera hace ocho meses. «¿Podemos hablar?». Sigue sin respuesta. El sobre 12 permanece vacío junto al botón.'
  ];
  return [
    'La investigación judicial ha hecho públicas las irregularidades de Gabriel y la muerte de Alicia. La identidad actual de Vera continúa protegida.',
    v===2?'Algunos medios especulan con que murió. Otros dicen que vive fuera del país. Clara nunca responde a sus preguntas.':'Los periodistas repiten «Estoy viva. El resto quiero contarlo yo». Discuten por qué habló una sola vez. Nadie sabe dónde vive y Clara no responde a sus preguntas.',
    'Los domingos Clara recibe una videollamada desde Portugal. Alba le enseña sus dibujos. Vera le pregunta cuándo volverá a visitarlas. Y por primera vez en veintisiete años, Clara tiene planes para Navidad.'
  ];
}
const boton=(id,label,style='',attrs='')=>`<button type="button" class="dh-btn ${style}" data-dh="${id}" ${attrs}>${label}</button>`;
const accion=(id,label)=>boton(id,label,'dh-oro');
const parrafos=lines=>lines.filter(Boolean).map(s=>'<p>'+s.replaceAll('\n','<br>')+'</p>').join('');
const imagen=(n,extra='')=>`<span aria-hidden="true" class="dh-imagen dh-imagen-${n} ${extra}"></span>`;
const fotoAntigua='<span class="dh-antigua"><span>14 XI 1999</span></span>';
const lamina=(description,content)=>`<div class="dh-lamina" role="img" aria-label="${description}">${content}</div>`;
const atril=`<svg viewBox="0 0 640 360" aria-hidden="true" class="dh-teatro">
  <defs>
    <linearGradient id="dh-telon" spreadMethod="reflect" x2=".105" y2=".02"><stop stop-color="#270d11"/><stop offset=".64" stop-color="#6c1a21"/><stop offset="1" stop-color="#a24330"/></linearGradient>
    <linearGradient id="dh-luz" x2="0" y2="1"><stop stop-color="#ecdeae" stop-opacity=".07"/><stop offset="1" stop-color="#f8cb8e" stop-opacity=".42"/></linearGradient>
    <linearGradient id="dh-atril"><stop stop-color="#221816"/><stop offset=".65" stop-color="#5a3820"/><stop offset="1" stop-color="#392218"/></linearGradient>
    <g id="dh-ala"><path fill="url(#dh-telon)" d="M0 0h205Q197 135 59 203q30 47 60 136L0 350Z"/><path stroke="#deae65" stroke-width="3" fill="none" d="M202 0Q180 123 53 198M0 211l71-13M0 218l72-13M0 334l114-10"/></g>
  </defs>
  <rect width="640" height="360" fill="#121619"/>
  <path fill="url(#dh-luz)" d="M253 0h134l126 290H127Z"/>
  <ellipse cx="320" cy="290" rx="193" ry="15" fill="#f3bf85" opacity=".56"/>
  <use href="#dh-ala"/><use href="#dh-ala" transform="translate(640 0) scale(-1 1)"/>
  <path stroke="#201c1b" stroke-width="4" fill="none" d="M300 190v-37l-18-15m59 52v-37l18-15"/>
  <path stroke="#101214" stroke-width="9" stroke-linecap="round" d="M283 138l-11-8m86 8 11-8"/>
  <path stroke="#bb904f" fill="url(#dh-atril)" d="M278 195h84v99h-84zm-24-20h132v20H254Z"/>
  <path fill="#d2a967" d="M320 233q-8-16-28-14 16 6 22 17l-5 14 12-10 10 5-6-10q4-11 24-16-19-3-29 14"/>
  ${Array.from({length:26},(_,j)=>{
    const x=64+j*20.5,y=317+Math.sin(j*23)*17;
    return `<g transform="translate(${x} ${y})"><path d="M-3 21h6V0h-6Z" fill="#e2bb8a"/><ellipse cy="-6" rx="2.6" ry="5.6" fill="#ffecb7"/></g>`;
  }).join('')}
</svg>`;

const ventanal=`<span class="dh-ventana" aria-hidden="true">
  ${imagen(0)}
  <svg viewBox="0 0 640 360">
    <defs>
      <linearGradient id="dh-cristal" x2="1" y2=".6">
        <stop stop-color="#161615" stop-opacity=".73"/><stop offset=".58" stop-color="#fff3cd" stop-opacity=".05"/><stop offset="1" stop-color="#887965" stop-opacity=".36"/>
      </linearGradient>
    </defs>
    <path d="M0 0h640v360H0Z" fill="url(#dh-cristal)"/>
    <g fill="#251c14" stroke="#67472f" stroke-width="3">
      <path d="M0 95h640v11H0zM292 0h28v331h-28zM562 0h15v331h-15zM0 323h640v37H0Z"/>
      <path d="M0 0h127Q67 130 102 340H0Z"/>
    </g>
    <g fill="none" stroke="#23190e" stroke-width="4">
      <circle cx="176" cy="90" r="13"/>
      ${[20,40,59,73].map(r=>`<path d="M${176-r} 311V196q0-80 ${r}-93 ${r} 13 ${r} 93v115"/>`).join('')}
      <path d="M104 196h144M104 204h144M104 274h144M104 288h144"/>
      <path fill="#39281e" stroke="#27170e" d="M95 306h162v17H95Z"/>
      <path d="M154 274v-39a22 22 0 0 1 44 0v39" stroke="#95704a" stroke-width="3"/>
    </g>
  </svg></span>`;

// The same figure is visible only through the lens, in the chosen scene.
function lente(office){
  const label=office?'Ampliar el cristal de la ventana':'Usar la lupa en la fotografía';
  return boton('lupa',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
    <circle cx="10" cy="10" r="7"/><path d="m15 15 7 7M7 10h6M10 7v6"/></svg>`,'dh-lupa',
    `aria-label="${label}" title="${label}" aria-pressed="false"`);
}
function ampliacion(office){
  const description=office?'En el cristal se distingue a una mujer de espaldas, con vestido rojo, al otro lado de la verja.':
    'Entre dos ramas, detrás de la verja, hay una mujer de espaldas con vestido rojo. En primer plano siguen abrazadas Vera, Clara y Alba.';
  return `<span class="dh-aumento" id="dh-detalle" role="img" aria-label="${description}">
    ${imagen(0)}
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="dh-vestido"><stop stop-color="#58150e"/><stop offset=".44" stop-color="#b32718"/><stop offset=".64" stop-color="#87170f"/><stop offset="1" stop-color="#d24630"/></linearGradient>
      </defs>
      <g opacity=".95">
        <path fill="#5b3e31" d="M93 132h9l-3 31h-5zM105 132h8l2 31h-5z"/>
        <path fill="url(#dh-vestido)" d="M94 61q8-2 16 0l11 6 2 34-6 2-5-25-3 14q10 18 17 43-18 6-48 1l17-46-4-10-4 23-6-2 3-33Z"/>
        <path fill="#31170f" d="M93 52q0-13 10-13 10 0 10 14 0 9 5 18-12 6-28 1 4-9 3-20"/>
        <path d="M94 91h16m-10 5-9 41m14-41 8 41" fill="none" stroke="#561e10" stroke-opacity=".42" stroke-width="2"/>
      </g>
      <g fill="#201d15">
        ${Array.from({length:10},(_,i)=>`<path transform="translate(${i*22+3} 0)" d="M-1.6 200V98l-2-2L0 86l3.6 10-2 2v102Z"/>`).join('')}
        <path d="M0 103h200v4H0zM0 116h200v2H0z"/>
      </g>
      ${office?'<path fill="#dde2d8" opacity=".21" d="M0 0h80L10 200H0ZM184 0h16v68l-50 132h-32z"/>':
      '<path fill="#212212" d="M0 43Q65 55 116 5 61 48 0 28ZM200 73Q180 80 165 95l-7-51-4 60q-6 14-30 52 46-59 76-65Z"/><path fill="#3c451c" d="M74 24Q51 33 51 9 64 11 74 24M53 37Q37 66 16 60 22 45 53 37m106 49q-18-8-19-26 20 8 19 26m-26 43q18 5 34-10-5 17-34 10"/>'}
    </svg>
  </span>`;
}

export function montarFinal(host,{history={},final=ending(history),tono,terminar}){
  const doc=host.ownerDocument,root=doc.createElement('section');
  const voz=[0,1,2].includes(history.vera)?history.vera:2;
  const sucesion=final===endings[1],privado=final===endings[2];
  const buscar=s=>root.querySelector(s);
  const sonido=(seg,hz)=>tono?.(seg,hz);
  let reloj,escena,ocupado=false,banco=false,devuelta=false,zoom=0,despl=0;
  root.className='dh-fin';
  host.replaceChildren(root);
  // El tiempo en otra pestaña no consume los créditos. Al abandonar la escena se cancela la secuencia.
  function dentro(){return host.isConnected&&root.parentNode===host}
  function despuesDe(ms,fn){
    clearTimeout(reloj);
    const ahora=escena;
    function tick(){
      if(!dentro()||escena!==ahora)return;
      if(!doc.hidden&&!doc.querySelector('dialog[open]'))ms-=100;
      if(ms>0)reloj=setTimeout(tick,100);
      else fn();
    }
    reloj=setTimeout(tick,100);
  }
  function mostrar(id,html){
    clearTimeout(reloj);escena=id;
    root.innerHTML=`<article class="dh-escena dh-${id}">${html}</article>`;
    const foco=buscar('h1')||buscar('article');
    foco.tabIndex=-1;
    foco.focus({preventScroll:true});
    root.scrollIntoView({block:'start'});
  }
  function escenaTeatro(){
    const texto=teatro(final,history,voz);
    if(privado)texto.splice(3,0,recuerdos[history.gesto]);
    mostrar('lectura',`<div class="dh-postal">${lamina('Dos micrófonos en el escenario del Teatro Real de San Elías, a la luz de las velas.',atril)}<span>San Elías · 14 XI 2026</span></div>
      <div class="dh-guion"><span class="dh-sello">Teatro Real · 23:17</span>
      <h1>${final.title}</h1>${parrafos(texto)}${accion('despues',sucesion?'Un año después':'Seis meses después')}</div>`);
  }
  function epilogo(){
    const placa=sucesion?['Junto a la ventana del despacho hay una jaula cerrada.',ventanal]:privado?
      ['La luz del faro sobre el mar.',imagen(6)]:['El limonero y el banco de piedra.',imagen(0)];
    mostrar('lectura',`<div class="dh-postal"><div class="dh-marco">${lamina(...placa)}${sucesion?lente(true):''}</div><span>${sucesion?'14 XI 2027':'14 V 2027'}</span></div>
      <div class="dh-guion"><span class="dh-sello">${sucesion?'Un año después':'Seis meses después'}</span>
      <h1>${sucesion?'El despacho':privado?'Los domingos':'Oporto'}</h1>
      ${parrafos(despues(final,history,voz))}${sucesion?accion('titulos','Cerrar el cajón'):accion('jardin','Volver al jardín')}</div>`);
  }
  function visor(){
    return `<span class="dh-encuadre" style="--dh-z:${1.07+zoom*.055};--dh-d:${despl*2}%">
      ${imagen(0)}${imagen(1,'dh-familia')}${fotoAntigua}</span>`;
  }
  function jardin(){
    mostrar('jardin',`<span class="dh-sello">14 de noviembre de 2027</span><h1>El jardín</h1>
      <p>Sobre la mesa hay tres tazas. Alba corre por el césped y Vera coloca flores en un jarrón. Clara vuelve a montar el trípode.</p>
      <div class="dh-visor">${visor()}<i class="dh-reticula"></i><span class="dh-num" aria-hidden="true"></span></div>
      <div class="dh-linea" role="status"></div>
      <div class="dh-camara">
        ${boton('banco','Colocar la foto de 1999 en el banco','dh-copia')}
        <div class="dh-mandos" role="group" aria-label="Encuadre">
          ${boton('izq','←','','aria-label="Mover encuadre a la izquierda"')}
          ${boton('menos','−','','aria-label="Alejar la cámara"')}
          ${boton('disparo','<span></span>Disparador','dh-disparo','disabled')}
          ${boton('mas','+','','aria-label="Acercar la cámara"')}
          ${boton('der','→','','aria-label="Mover encuadre a la derecha"')}
        </div></div>`);
    ajustar();
  }
  function ajustar(){
    const marco=buscar('.dh-encuadre'),copiar=buscar('[data-dh="banco"]');
    marco.style.setProperty('--dh-z',1.07+zoom*.055);
    marco.style.setProperty('--dh-d',despl*2+'%');
    marco.classList.toggle('dh-con-copia',banco);
    copiar.textContent=banco?'Guardar la foto de 1999':'Colocar la foto de 1999 en el banco';
    buscar('.dh-linea').textContent=banco?'Las cuatro del limonero están otra vez en el banco.':devuelta?'Vera acaricia el hueco que ha quedado en el banco.':'Clara saca del bolsillo la foto de las cuatro.';
    for(const [id,off] of Object.entries({disparo:!banco,izq:despl===-1,der:despl===1,menos:zoom===0,mas:zoom===3})){
      buscar(`[data-dh="${id}"]`).disabled=off;
    }
  }
  function disparar(){
    if(!banco||ocupado)return;
    ocupado=true;
    buscar('.dh-camara').hidden=true;
    const vozEnOff=['Clara corre hacia su hermana.','Alba se coloca entre las dos.','Vera empieza a reírse.','Una golondrina se posa en una rama.'];
    function segundo(n){
      buscar('.dh-num').textContent=n||'';
      buscar('.dh-linea').textContent=n?vozEnOff[10-n]||'':'Clic.';
      if(n===6)buscar('.dh-visor').classList.add('dh-abrazo');
      if(n===0){
        sonido(.07,157);buscar('.dh-visor').classList.add('dh-revelada');
        despuesDe(1450,()=>{ocupado=false;reverso()});
      }else{
        sonido(.055,475);despuesDe(1000,()=>segundo(n-1));
      }
    }
    segundo(10);
  }
  function reverso(){
    mostrar('copia',`<span class="dh-sello">El jardín · 14 XI 2027</span>
      <div class="dh-papel">${lamina('Clara, Vera y Alba de espaldas, abrazadas. En el banco se ve la fotografía de las cuatro mujeres.',visor())}${lente(false)}</div>
      ${accion('girar','Girar la fotografía')}`);
  }
  function escritorio(dentroDelSobre=false){
    mostrar('mesa',`<span class="dh-sello">Barcelona · El escritorio de Clara</span>
      <h1>El último sobre</h1>
      <p>Doce sobres junto al cuaderno de investigación. La taza de café sigue en su sitio.</p>
      <div class="dh-escritorio ${dentroDelSobre?'dh-guardada':''}">
        <span class="dh-sobre"><i></i><strong>12</strong></span>
        <div class="dh-dorso">Esta vez estábamos todas.<small>14 XI 2027</small></div>
      </div>
      ${dentroDelSobre?accion('cerrar','Doblar la solapa'):accion('guardar','Introducir la foto en el sobre')}`);
  }
  const premio=()=>boton('fin','Examinar la pieza','dh-oro');
  function titulos(){
    mostrar('cierre',`<h1>La otra hija</h1><p>Creías conocer la historia de tu familia.</p><p>Ahora puedes decidir cómo continúa.</p>${premio()}`);
    despuesDe(4700,creditos);
  }
  function creditos(){
    const bloques=[
      ['La otra hija','Clara Valdés · Vera Valdés'],
      ['El álbum familiar','Alicia Montenegro · Elena · Alba'],
      ['San Elías','Marcos Andrade · Julián · Beatriz · Gabriel Valdés'],
      ['La Última Pieza','Gracias por jugar']
    ];
    mostrar('cierre',`<span class="dh-sello">Créditos</span><div class="dh-credito" aria-live="polite"></div>${premio()}`);
    function pagina(i){
      if(i===bloques.length){paquete();return}
      const [titulo,personas]=bloques[i];
      buscar('.dh-credito').innerHTML=`<div><h2>${titulo}</h2><p>${personas}</p></div>`;
      despuesDe(3600,()=>pagina(i+1));
    }
    pagina(0);
  }
  function paquete(){
    sonido(.3,592);
    mostrar('lectura',`<div class="dh-postal">${lamina('Una ampliadora en el estudio de restauración.',imagen(4))}<span>Barcelona</span></div>
      <div class="dh-guion"><span class="dh-sello">Una mañana en el estudio</span><h1>El paquete</h1>
      <p>Tras los cristales apenas se oye el tráfico. Clara termina de colocar una fotografía bajo un peso de latón. Suena el timbre.</p>
      <p>El paquete viene a nombre del estudio. Dentro hay siete fotografías antiguas de un hotel. En todas, la misma cama. La misma ventana. El mismo espejo.</p>
      ${accion('ordenar','Ordenar las copias por el número del dorso')}</div>`);
  }
  function ordenar(){
    mostrar('hotel',`<div class="dh-postal">${lamina('Habitación de hotel con un armario.',imagen(2)+'<span class="dh-rendija"></span>')}<span class="dh-fecha"></span></div>
      <div class="dh-guion"><span class="dh-sello">Estudio de restauración</span><h1>Las siete copias</h1>
      <p>Clara las ordena por el número escrito a lápiz en cada reverso. En cada fotografía la puerta del armario está un poco más abierta.</p>
      <div class="dh-tira" role="status"></div></div>`);
    function copia(n){
      buscar('.dh-fecha').textContent=n===7?'Hotel Bellavista · Habitación 613 · 17 de febrero de 1985':'Copia 0'+n;
      buscar('.dh-tira').insertAdjacentHTML('beforeend',`<span>0${n}</span>`);
      buscar('.dh-rendija').style.width=(n-1)*.86+'%';
      sonido(.08,165+n*11);
      if(n<7){despuesDe(670,()=>copia(n+1));return}
      buscar('.dh-guion').insertAdjacentHTML('beforeend',`<p>Debajo de las copias hay una nota.</p>
        <blockquote>«Estimada Clara, me gustaría que restaurase estas fotografías. Sobre todo, necesito que me explique por qué en la última aparece la habitación desde dentro del armario».</blockquote>
        ${accion('hotel','Girar la última fotografía')}`);
    }
    copia(1);
  }
  function puerta(){
    mostrar('dentro',lamina('La misma cama, la ventana y el espejo vistos desde el interior del armario. La habitación está vacía.',imagen(3)));
    despuesDe(4900,()=>{
      mostrar('cierre',`<p class="dh-puerta">Una puerta se abre lentamente.</p>${premio()}`);
      sonido(.75,104);despuesDe(410,()=>{sonido(.82,127);despuesDe(330,()=>sonido(.71,151))});
    });
  }
  root.addEventListener('click',ev=>{
    const b=ev.target.closest('[data-dh]');
    if(!b||b.disabled||ocupado)return;
    const id=b.dataset.dh;
    if(id==='lupa'){
      const lens=buscar('.dh-aumento');
      if(lens){
        lens.remove();
        b.removeAttribute('aria-describedby');
      }else{
        b.insertAdjacentHTML('beforebegin',ampliacion(sucesion));
        b.setAttribute('aria-describedby','dh-detalle');
      }
      b.setAttribute('aria-pressed',String(!lens));
      return;
    }
    if(id==='fin'){
      clearTimeout(reloj);ocupado=true;terminar();return;
    }
    if(id==='despues')return epilogo();
    if(id==='jardin')return jardin();
    if(id==='titulos')return titulos();
    if(id==='disparo')return disparar();
    if(id==='girar')return escritorio();
    if(id==='guardar')return escritorio(true);
    if(id==='cerrar'){
      ocupado=true;buscar('.dh-escritorio').classList.add('dh-cerrada');b.hidden=true;
      sonido(.12,165);despuesDe(1400,()=>{ocupado=false;titulos()});return;
    }
    if(id==='ordenar')return ordenar();
    if(id==='hotel')return puerta();
    if(escena!=='jardin')return;
    if(id==='banco'){banco=!banco;devuelta=!banco}
    if(id==='izq')despl--;
    if(id==='der')despl++;
    if(id==='menos')zoom--;
    if(id==='mas')zoom++;
    ajustar();
  });
  escenaTeatro();
}
