(() => {
  'use strict';

  const guidePath='/#como-se-juega';
  const objects=[
    {name:'Magnetófono',role:'Restauración',photo:'/c87-magnetofono.webp',detail:'En la transcripción del ejemplo hay dos chasquidos y una pausa. Pregunta qué precinto corresponde a esa señal.'},
    {name:'Libro de salidas',role:'Archivo',photo:'/c87-registro.webp',detail:'El libro del ejemplo asocia un chasquido al precinto azul y dos al precinto rojo. ¿Cuántos oye tu pareja?'}
  ];
  const modes={
    reto:'Los retos son opcionales. Cada reto indica su objetivo y ofrece su premio al resolverlo por primera vez.',
    demo:'En La cinta 87 puedes investigar las dos carpetas a solas. Para jugar en pareja, usad dos dispositivos. Una persona crea la sala y la otra entra con el código. No hace falta una cuenta.',
    relevo:'Esta partida guardada de La cinta 87 se juega por turnos en una pantalla. Pasad el dispositivo al cambiar de papel. Para investigar en dos pantallas, abrid una sala nueva.',
    solo:'En solitario puedes consultar la documentación de ambos papeles. Cambia de carpeta si una observación queda sin explicar.',
    duo:'Cada persona consulta su carpeta desde su propia cuenta. Describe lo que ves y escucha qué añade la otra carpeta.',
    archivo:'En los expedientes de Marta y Tomás podéis repartiros la lectura en una pantalla. El marcador se conserva en el mismo navegador.',
    clasico:'Sigue la escena y revisa el expediente antes de votar. En una partida compartida, cada participante registra su decisión.',
    sala:'Puedes investigar las seis estaciones a solas o con dos cuentas vinculadas. En la Sala de Ada, reúne los seis hallazgos y resuelve la deducción final para ganar una llave de «El club de las coartadas». En las otras salas, cada estación entrega su premio de temporada la primera vez que la resuelves.',
    temporada:'Puedes investigar con las dos carpetas en solitario o emparejar dos cuentas con acceso al mismo juego.'
  };

  function view(){
    const member=window.ClubAccess?.canPlay===true;
    const action=member?{href:'/#casos',label:'Elegir un juego'}:window.ClubAccess?.offerAction||{href:'/#planes',label:'Ver la suscripción'};
    const price=window.ClubAccess?.price;
    const offer=member?'':`<p>Cada cuota abre cuatro juegos. En tres bloques completas los doce de una temporada.${price?' La cuota es de '+price+' por persona al mes.':''}</p>`;
    return `<article class="how-guide" aria-labelledby="how-title">
      <header class="how-heading">
        <a class="how-home" href="/">← Volver al inicio</a>
        <h1 id="how-title">Cómo se juega</h1>
        <p>En tu pantalla hay un mensaje. En la de tu pareja, la clave para entenderlo. Hablad sin enseñaros las pantallas y resolved el caso entre los dos.</p>
        <nav class="how-start" aria-label="Probar sin cuenta"><a href="/prologos/">Elegir un prólogo gratis</a><a href="/pareja/?caso=87">Jugar a La cinta 87 en pareja</a></nav>
      </header>
      <ol class="how-steps" aria-label="Empezar en dos pantallas">
        <li><strong>Abrid el mismo prólogo</strong>Usad dos dispositivos. Si estáis lejos, haced una llamada.</li>
        <li><strong>Compartid el código</strong>Una persona crea la sala y la otra entra con el código. No hace falta registrarse.</li>
        <li><strong>Contad lo que veis</strong>Cada papel tiene información distinta. Los dos tenéis que resolver vuestra parte para avanzar.</li>
      </ol>
      <section class="how-practice" aria-labelledby="how-practice-title"><div><h2 id="how-practice-title">¿De qué color es el precinto?</h2><p>Practica aquí con dos objetos de <em>La cinta 87</em>. Toca uno, piensa qué dato te falta y abre el otro. En pareja, cada pista aparecería en una pantalla.</p></div>
        <guide-comparison><div class="how-objects" role="group" aria-label="Objetos que puedes inspeccionar">${objects.map((item,index)=>`<button type="button" data-inspect="${index}" aria-pressed="false"><img src="${item.photo}" alt="" width="512" height="320" decoding="async"><span><small>${item.role}</small><strong>${item.name}</strong></span></button>`).join('')}</div>
        <p class="how-finding" data-insight role="status" aria-live="polite" aria-atomic="true">Elige un objeto para inspeccionarlo.</p></guide-comparison>
      </section>
      <section class="how-roles" aria-labelledby="how-role-title"><h2 id="how-role-title">Elige cómo investigar</h2><dl><div><dt>En pareja</dt><dd>Las dos primeras escenas de cada caso se pueden probar gratis. Para continuar con el juego completo, cada persona necesita su propia cuenta y una suscripción con acceso al mismo caso. Vinculaos en <a href="/#perfil?seccion=pareja">Mi cuenta</a>.</dd></div><div><dt>En solitario</dt><dd>Llevas ambos papeles. Cambia de carpeta para contrastar las pistas. Puedes empezar sin cuenta con <a href="/cinta-87.html">La cinta 87</a>.</dd></div></dl></section>
      <section class="how-actions" aria-labelledby="how-actions-title"><h2 id="how-actions-title">Durante la partida</h2><ol>
        <li><strong>Explora la escena.</strong> Lee tu objetivo y abre un lugar marcado. Examina los objetos y guarda en el inventario los que puedas recoger.</li>
        <li><strong>Compara las pruebas.</strong> Lee las dos fichas y busca un detalle común. Cuando el juego permita combinarlas, selecciona ambas y comprueba qué explica su relación.</li>
        <li><strong>Contrasta tu respuesta.</strong> Vuelve a la pregunta y busca una prueba que respalde tu decisión. Si necesitas una pista, mira cuántas llaves cuesta antes de abrirla. En la demo puedes pedir ayuda gratis.</li>
      </ol><details><summary>¿Qué es el hallazgo de la aventura?</summary><p>En cada juego de temporada puedes identificar una muestra, por ejemplo una roca o un objeto del escenario. Lee las observaciones, elige qué has encontrado y señala el detalle que te permitió reconocerlo. El primer acierto suma 10 puntos de observación y guarda la ficha en <a href="/#perfil?seccion=coleccion&ver=hallazgos">Mi cuenta · Colección · Mis hallazgos</a>. Puedes continuar con la historia si prefieres dejarlo para después.</p></details></section>
      <section class="how-reference" aria-labelledby="how-return-title"><h2 id="how-return-title">Seguir otro día</h2>
      <p>Si juegas a La cinta 87 a solas, vuelve desde el mismo navegador. Para retomar un juego de temporada, entra en la misma cuenta y abre <a href="/#archivo">Mis partidas</a>. Espera a que el juego confirme tu última acción antes de salir.</p>
      <details><summary>¿Para qué sirven los retos extra?</summary><p>En <a href="/#desafios">Retos extra</a> encontrarás las salas de seis minijuegos, el reto propio de cada aventura y el calendario común. Las llaves que consigas sirven para pedir pistas en tus juegos de temporada. La cinta 87 tiene pistas gratuitas. Al completarla en solitario, guardas un recuerdo en este navegador.</p><p>Si abres una sala desde una aventura, pulsa «Volver a mi aventura» para recuperar la mesa que estabas usando. En pareja, abrid la misma estación y elegid «Jugar en pareja». Cada uno confirma su observación antes de comprobar juntos la solución.</p></details>
      </section>
      <section class="how-reference" aria-labelledby="how-start-title"><h2 id="how-start-title">${member?'Tu próxima investigación':'Las historias completas'}</h2>${offer}<nav class="how-start" aria-label="Elegir una partida"><a href="${action.href}">${action.label}</a><a href="/prologos/">Ver todos los prólogos</a><a href="/ayuda.html">Ayuda y contacto</a></nav></section>
    </article>`;
  }

  function comparisonState(control) {
    const chosen=[...control.querySelectorAll('[data-inspect][aria-pressed="true"]')].map(button=>Number(button.dataset.inspect));
    if(chosen.length===2)return 'El precinto es rojo. Los dos chasquidos solo tienen sentido con el registro del archivo. Habéis combinado ambos indicios.';
    return chosen.length?objects[chosen[0]].detail:'Elige un objeto para inspeccionarlo.';
  }

  function appendText(parent,tag,text){
    const node=parent.ownerDocument.createElement(tag);
    node.textContent=text;parent.append(node);
    return node;
  }

  function open(trigger,options={}){
    const doc=trigger?.ownerDocument||document;
    const existing=doc.querySelector('dialog.how-quick[open]');
    if(existing){existing.querySelector('.how-quick-actions button')?.focus();return;}
    const dlg=doc.createElement('dialog');dlg.className='how-quick';dlg.setAttribute('aria-labelledby','how-quick-title');
    const heading=appendText(dlg,'h2','Cómo se juega');heading.id='how-quick-title';
    const detail=typeof options.text==='string'?options.text.trim():'';
    if(detail)appendText(dlg,'p',detail);
    appendText(dlg,'p',modes[options.context]||modes.temporada);
    const defaults=options.context==='sala'?['Elige una estación y lee su objetivo.','Prueba sus controles y comprueba el resultado antes de cambiar de estación.']:['Lee el objetivo de la escena y examina un lugar u objeto marcado.',
      'Guarda las pruebas que puedas recoger. Compara las dos carpetas para justificar tu respuesta.',
      options.context==='demo'?'En pareja, contad a la otra persona qué aparece en vuestra pantalla. En solitario, abre las dos carpetas para cotejar los indicios.':['relevo','archivo'].includes(options.context)?'Vuelve al juego cuando quieras continuar. El avance se conserva en este navegador.':options.context==='clasico'?'Consulta las opciones disponibles en tu expediente. Puedes volver a las partidas de tu cuenta desde Mis partidas.':'Si te atascas, consulta el coste de una pista. Puedes retomar después desde Mis partidas.'];
    const steps=Array.isArray(options.steps)?options.steps.filter(step=>typeof step==='string'&&step.trim()):[];
    const list=doc.createElement('ol');dlg.append(list);
    for(const step of steps.length?steps:defaults)appendText(list,'li',step);
    const preferences=doc.createElement('details');preferences.className='how-sound-settings';
    appendText(preferences,'summary','Ajustar sonido y transcripciones');
    preferences.append(doc.createElement('game-audio-preferences'));dlg.append(preferences);
    const actions=doc.createElement('div');actions.className='how-quick-actions';dlg.append(actions);
    const back=appendText(actions,'button','Volver al juego');back.type='button';back.autofocus=true;back.addEventListener('click',()=>dlg.close());
    const more=appendText(actions,'a','Guía completa (otra pestaña)');more.href=guidePath;more.target='_blank';more.rel='noopener';
    dlg.addEventListener('cancel',event=>event.stopPropagation());
    dlg.addEventListener('close',()=>{
      const active=doc.activeElement;
      const restore=!active||active===doc.body||active===doc.documentElement||dlg.contains(active);
      dlg.remove();
      if(restore&&trigger?.isConnected)trigger.focus({preventScroll:true});
    },{once:true});
    doc.body.append(dlg);dlg.showModal();back.focus({preventScroll:true});
  }

  if(window.customElements&&!window.customElements.get('guide-comparison')){
    window.customElements.define('guide-comparison',class extends HTMLElement{
      connectedCallback(){
        if(this.bound)return;this.bound=true;
        this.addEventListener('click',event=>{
          const button=event.target.closest('[data-inspect]');
          if(!button||!this.contains(button))return;
          button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
          this.querySelector('[data-insight]').textContent=comparisonState(this);
        });
      }
    });
  }
  if(window.customElements&&!window.customElements.get('gameplay-help')){
    window.customElements.define('gameplay-help',class extends HTMLElement{
      connectedCallback(){
        if(this.firstElementChild)return;
        const button=appendText(this,'button','Cómo se juega');button.type='button';button.setAttribute('aria-haspopup','dialog');
        button.addEventListener('click',()=>open(button,{context:this.getAttribute('context')}));
      }
    });
  }
  window.ComoSeJuega=Object.freeze({view,open});
})();
