(() => {
  'use strict';

  function element(tag, value, className) {
    const item = document.createElement(tag);
    if (value !== undefined) item.textContent = value;
    if (className) item.className = className;
    return item;
  }

  function control(label, action, key, disabled = false) {
    const item = element('button', label, 'pieza');
    item.type = 'button';
    item.disabled = disabled;
    if (key) item.dataset.control = key;
    item.addEventListener('click', action);
    return item;
  }

  function region(className, ...children) {
    const area = element('div', undefined, className);
    area.append(...children);
    return area;
  }

  function paint(host, ...children) {
    const focusKey = host.contains(document.activeElement) ? document.activeElement.dataset.control : '';
    host.replaceChildren(...children);
    if (!focusKey) return;
    const target = Array.from(host.querySelectorAll('[data-control]')).find(item => item.dataset.control === focusKey && !item.disabled);
    (target || host.querySelector('button:not([disabled]),select'))?.focus({preventScroll: true});
  }

  function status(text) {
    const item = element('p', text, 'estado');
    item.setAttribute('role', 'status');
    return item;
  }

  const railMaps = [['....', '.##.', '..#.', '....'], ['.#..', '...#', '#...', '..#.']];
  const targets = [15, 0];
  const directions = [['Norte', -1, 0], ['Sur', 1, 0], ['Oeste', 0, -1], ['Este', 0, 1]];
  const coord = index => 'ABCD'[index % 4] + (Math.floor(index / 4) + 1);

  function railMove(index, map, rowStep, colStep) {
    const row = Math.floor(index / 4) + rowStep;
    const col = index % 4 + colStep;
    if (row < 0 || row > 3 || col < 0 || col > 3 || map[row][col] === '#') return index;
    return row * 4 + col;
  }

  function railTable(era, position, map, target) {
    const table = element('table');
    table.append(element('caption', era + ' · vagoneta en ' + coord(position) + ' · destino ' + coord(target)));
    const head = element('tr');
    for (const letter of ['Fila', 'A', 'B', 'C', 'D']) head.append(element('th', letter));
    table.append(head);
    map.forEach((line, r) => {
      const tr = element('tr');
      tr.append(element('th', String(r + 1)));
      [...line].forEach((character, c) => {
        const index = r * 4 + c;
        const label = index === position ? 'V' : index === target ? 'M' : character === '#' ? '×' : '·';
        const td = element('td', label);
        td.setAttribute('aria-label', coord(index) + ', ' + (index === position ? 'vagoneta' : index === target ? 'muelle' : character === '#' ? 'muro' : 'vía libre'));
        if (index === position || index === target) td.style.fontWeight = 'bold';
        tr.append(td);
      });
      table.append(tr);
    });
    return table;
  }

  function railway(host, win, miss) {
    let positions = [0, 15], history = [], done = false;
    let notice = '1996 espera en A1; 2026 espera en D4.';
    function move(label, dr, dc) {
      const next = positions.map((value, era) => railMove(value, railMaps[era], dr, dc));
      if (next.every((value, era) => value === positions[era])) {
        notice = 'Las dos están bloqueadas hacia el ' + label.toLowerCase() + '. Prueba otra dirección.';
      } else {
        history.push(positions);
        positions = next;
        notice = '1996 en ' + coord(next[0]) + '. 2026 en ' + coord(next[1]) + '.';
      }
      done = positions.every((value, era) => value === targets[era]);
      if (done) notice = 'Los dos muelles reciben su correo en el mismo instante. Reto resuelto.';
      draw();
      if (done) win();
    }
    function draw() {
      const maps = region('opciones', ...railMaps.map((map, i) => railTable(i ? '2026' : '1996', positions[i], map, targets[i])));
      const moves = directions.map(([label, dr, dc]) => control(label, () => move(label, dr, dc), label, done));
      const undo = control('Deshacer movimiento', () => {
        positions = history.pop(); notice = 'Has vuelto una maniobra atrás.'; draw();
      }, 'atras', done || !history.length);
      paint(host, element('p', 'El mismo mando mueve dos vagonetas a través del tiempo. Lleva la de 1996 a D4 y la de 2026 a A1. Deben llegar a la vez. Si una encuentra un muro o el borde, espera mientras la otra avanza. Aprovecha esas paradas.'),
        element('p', 'V = vagoneta · M = muelle de destino · × = muro · punto = vía libre. El norte queda arriba.'), maps,
        region('opciones', ...moves, undo, control('Comprobar la llegada', () => {
          miss?.(positions.slice()); notice='Todavía no han llegado las dos vagonetas a sus muelles.'; draw();
        }, 'llegada', done)), status(notice));
    }
    draw();
  }

  const guests = ['Luisa', 'Carmen', 'Jon', 'Ivo', 'Vega', 'Vacía'];
  const hotelRules = [
    {text: 'Luisa duerme justo encima de Carmen.', names: ['Luisa','Carmen'], ok: (l,c) => l === c + 3},
    {text: 'Carmen pide una ventana que no dé a la calle.', names: ['Carmen'], ok: c => c % 3 !== 0},
    {text: 'Jon e Ivo quieren puertas contiguas en la misma planta para desayunar juntos.', names: ['Jon','Ivo'], ok: (j,i) => (j <= 3) === (i <= 3) && Math.abs(j - i) === 1},
    {text: 'Ivo se despierta con el reloj; pide una ventana de la columna central.', names: ['Ivo'], ok: i => i % 3 === 2},
    {text: 'Desde su ventana, Vega ve la de Jon en diagonal: otra planta y una columna de distancia.', names: ['Vega','Jon'], ok: (v,j) => (v <= 3) !== (j <= 3) && Math.abs((v - 1) % 3 - (j - 1) % 3) === 1},
    {text: 'La habitación vacía está arriba y su ventana no da al reloj.', names:['Vacía'], ok: e => e > 3 && e % 3 !== 2}
  ];
  const roomNames=['1 · baja, patio','2 · baja, reloj','3 · baja, calle','4 · alta, patio','5 · alta, reloj','6 · alta, calle'];

  function hotel(host, win, miss) {
    const sheet = Array(6).fill('');
    let notice = 'El libro de huéspedes está abierto.', done = false;
    function draw() {
      const rules = element('ul', undefined, 'hotel-notes');
      hotelRules.forEach(rule => rules.append(element('li', rule.text)));
      const board = element('div', undefined, 'hotel-facade');
      for(const view of ['Patio', 'Reloj', 'Calle']) board.append(element('strong', view, 'hotel-sign'));
      roomNames.forEach((room, index) => {
        const label = element('label', undefined, 'hotel-window');
        label.style.gridColumn = String(index % 3 + 1);
        label.style.gridRow = index < 3 ? '3' : '2';
        label.append(element('strong', 'N.º ' + (index + 1)), element('small', index < 3 ? 'Planta baja' : 'Planta alta'));
        label.setAttribute('title','Habitación '+room);
        const select = element('select');
        select.dataset.control = 'room' + index;
        select.setAttribute('aria-label','Habitación ' + room);
        select.disabled = done;
        for (const guest of ['', ...guests]) {
          const option = element('option', guest || 'Sin asignar');
          option.value = guest;
          select.append(option);
        }
        select.value = sheet[index];
        select.addEventListener('change', () => {
          const name = select.value, prior = sheet.indexOf(name);
          if (name && prior >= 0 && prior !== index) sheet[prior] = sheet[index];
          sheet[index] = name;
          notice = name ? 'Asignación anotada. Puedes revisar el reparto cuando quieras.' : 'La habitación está sin asignar.';
          draw();
        });
        label.append(select);
        board.append(label);
      });
      const review = control('Revisar el reparto', () => {
        const rooms = Object.fromEntries(sheet.map((guest,i) => [guest,i+1]));
        if(sheet.includes('')) { notice='Asigna los cinco nombres y marca la habitación vacía antes de entregar el parte.'; draw(); return; }
        const contradicted = hotelRules.filter(rule => rule.names.every(n => rooms[n]) && !rule.ok(...rule.names.map(n => rooms[n])));
        if (contradicted.length) miss?.(sheet.slice());
        if (contradicted.length) notice = 'El reparto contradice esta nota de recepción: «' + contradicted[0].text + '»';
        else {notice = 'Cinco huéspedes duermen donde pidieron. La sexta habitación queda lista para el turno de mañana.'; done = true;}
        draw();
        if (done) win();
      }, 'revisar', done);
      paint(host, element('p', 'El relevo de recepción dejó seis notas y ninguna reserva asignada. Reparte a cinco huéspedes y marca una habitación como vacía. Si mueves a alguien a una habitación ocupada, intercambia su sitio con el ocupante anterior.'), board, rules, review, status(notice));
    }
    draw();
  }

  // Nine central intersections can hold a camera. Read the three landmarks
  // one street ahead, from the photographer's left to right.
  const town=['MPFRT','RCPTM','TFCRM','PMTRF','CRPFT'];
  const landmarks={
    M:['Mercado','M2 9l2-5h16l2 5v2H2z M4 12v8h16v-8 M8 20v-5h4v5 M7 5l-1 5 m5-5v5 m5-5 2 5'],
    P:['Puente','M2 13h20 M3 20v-7 m18 7v-7 M4 13V7m16 6V7 M5 9q7 8 14 0 M8 12v2m8-2v2 M2 20q3-2 6 0t6 0t7 0'],
    F:['Fuente','M3 13q9 9 18 0z M12 17v3m-5 1h10 M12 13V6m0 5q-6-11-8-3m8 3q5-12 8-4 M12 5v-2'],
    R:['Reloj','M6 21h12l-1-13-5-5-5 5z M9 11a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M12 9v2l2 1'],
    T:['Teatro','M2 7l10-5 10 5z M4 9h16v11H4z M5 10q4 6 0 8m14-8q-4 6 0 8 M9 20v-5h6v5'],
    C:['Cine','M3 9h18v11H3z M3 8l16-5 1 4 M7 5l3 2m3-4 3 2 M10 12l5 3-5 3z']
  };
  const compass=[['Norte',-1,0],['Este',0,1],['Sur',1,0],['Oeste',0,-1]];
  const postcards=[
    ['Bajo el toldo','MPF'],
    ['A la salida del teatro','PTC'],
    ['La mañana del mercado','PRC']
  ];

  function landmark(code){
    const [name,path]=landmarks[code];
    const icon=element('span',undefined,'postal-landmark');
    // Fixed line drawings shared by the postcard and its map legend.
    icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+path+'"/></svg>';
    icon.append(element('small',name));
    return icon;
  }

  function cameraView(row,col,heading){
    const [,dr,dc]=compass[heading];
    return [-1,0,1].map(offset=>town[row+dr+offset*dc][col+dc-offset*dr]).join('');
  }

  function conversation(host,win, miss){
    let page=0, position=null, heading=null, notice='', finished=false;
    const coordinate=(row,col)=>'ABCDE'[col]+(row+1);
    function draw(){
      const [name,frame]=postcards[page];
      const print=element('div',undefined,'postal-print');
      print.append(element('strong','Postal '+(page+1)+' de 3 · '+name));
      const strip=region('postal-strip',...Array.from(frame,landmark));
      print.append(strip,element('small','Margen izquierdo → centro → margen derecho'));
      const board=element('div',undefined,'postal-map');
      for(let row=0;row<5;row++)for(let col=0;col<5;col++){
        const coord=coordinate(row,col);
        const playable=row>0&&row<4&&col>0&&col<4;
        const cell=playable?control('',()=>{
          position=[row,col];notice='';draw();
        },'puesto'+coord,finished):element('span');
        cell.className=playable?'postal-stop':'postal-edge';
        cell.append(element('small',coord),landmark(town[row][col]));
        if(playable){
          cell.setAttribute('aria-label','Parada '+coord+', '+landmarks[town[row][col]][0]);
          cell.setAttribute('aria-pressed',String(position?.[0]===row&&position[1]===col));
        }
        board.append(cell);
      }
      const bearings=compass.map(([label],i)=>{
        const b=control(label,()=>{heading=i;notice='';draw();},'giro'+i,finished);
        b.setAttribute('aria-pressed',String(heading===i));
        return b;
      });
      const check=control('Revelar mi encuadre',()=>{
        if(cameraView(...position,heading)!==frame){
          miss?.([page,...position,heading]);
          notice='La vista desde '+coordinate(...position)+' hacia el '+compass[heading][0].toLowerCase()+' muestra '+Array.from(cameraView(...position,heading),code=>landmarks[code][0]).join(', ')+'. Compara los dos márgenes de la postal.';
        }else if(page<postcards.length-1){
          page++;position=null;heading=null;notice='Encuadre confirmado. Ha aparecido la siguiente postal.';
        }else {finished=true;notice='Las tres postales tienen su punto de vista. El paseo ya está documentado.';}
        draw();if(finished)win();
      },'revelar',finished||!position||heading===null);
      paint(host,element('p','Tres postales han perdido su localización. Elige una de las nueve paradas del centro y decide hacia dónde miraba la cámara. En cada postal se ven los tres lugares de la calle inmediatamente de enfrente. El norte está arriba en el plano.'),print,board,region('opciones postal-compass',...bearings),check,status(notice||'Selecciona una parada y la orientación de la cámara.'));
    }
    draw();
  }

  const mixCases = [
    {name:'Sintonía de guardia', tracks:[[0,1,4],[0,3],[1,5,7]], solution:[2,5,1]},
    {name:'Cierre de madrugada', tracks:[[0,2,3],[1,4,6],[0,1]], solution:[6,2,4]}
  ];
  function mix(tracks, phases) {
    const pulses = Array(8).fill(0);
    tracks.forEach((track,i) => track.forEach(beat => {pulses[(beat + phases[i]) % 8] += 1;}));
    return pulses;
  }
  function beatRow(label,levels,reference){
    const row=element('div',undefined,'studio-grid');
    row.append(element('strong',label));
    levels.forEach((level,i)=>{
      const tile=element('span',String(level),'studio-beat');
      tile.dataset.level=String(level);
      if(reference&&level!==reference[i])tile.dataset.diff='true';
      tile.setAttribute('aria-label','Pulso '+(i+1)+': '+level+' golpes'+(reference&&level!==reference[i]?', distinto de la referencia':''));
      row.append(tile);
    });
    return row;
  }

  const trackNames = ['Péndulo', 'Marimba', 'Claqueta'];
  function mixer(host, win, miss) {
    let page=0, phases=[0,0,0], notice='', finished=false, audio=null;
    const listen = async levels => {
      try {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) throw Error('Audio no disponible');
        if(audio) await audio.close().catch(()=>{});
        const current = new Audio();
        audio=current;
        await current.resume();
        const start=current.currentTime+.06;
        levels.forEach((level, beat) => {
          if (!level) return;
          const osc=current.createOscillator(), gain=current.createGain(), t=start+beat*.31;
          osc.frequency.value=[0,330,495,660][level]; gain.gain.setValueAtTime(0,t);
          gain.gain.linearRampToValueAtTime(.12,t+.012); gain.gain.exponentialRampToValueAtTime(.001,t+.20);
          osc.connect(gain); gain.connect(window.GamePreferences?.audioOutput(current)||current.destination); osc.start(t); osc.stop(t+.22);
        });
        window.setTimeout(() => { if (audio===current) {current.close().catch(()=>{}); audio=null;} },2700);
      } catch { notice='Puedes completar la señal comparando las dos filas numéricas.'; draw(); }
    };
    function draw() {
      const sequence=mixCases[page], current=mix(sequence.tracks,phases), target=mix(sequence.tracks,sequence.solution);
      const detail=element('div',undefined,'studio-console');
      sequence.tracks.forEach((track,i) => {
        const hits=track.map(b=>(b+phases[i])%8+1).sort((a,b)=>a-b);
        const row=region('opciones',element('strong',trackNames[i]+' · pulsos '+hits.join(', ')));
        [-1,1].forEach(step=>row.append(control((step<0?'Adelantar ':'Retrasar ')+trackNames[i],()=>{
          phases[i]=(phases[i]+step+8)%8; notice=''; draw();
        },'dial'+i+(step<0?'a':'r'),finished)));
        detail.append(beatRow(trackNames[i],Array.from({length:8},(_,n)=>Number(hits.includes(n+1)))),row);
      });
      const check=control(page===0?'Guardar primera mezcla':'Guardar segunda mezcla',()=>{
        if(current.some((n,i)=>n!==target[i])) {miss?.([page,...current]);notice='La señal todavía difiere en '+current.filter((n,i)=>n!==target[i]).length+' pulsos.';draw();return;}
        if(page===0){page=1;phases=[0,0,0];notice='Primera sintonía guardada. Falta la despedida de madrugada.';draw();}
        else {finished=true;notice='Las dos sintonías vuelven a sonar. La emisora os guarda la cinta maestra.';draw();win();}
      },'guardar',finished);
      paint(host, element('p','Restaura dos sintonías de ocho pulsos. Cada canal repite un bucle: sus golpes se suman cuando coinciden. Desplaza los tres canales hasta que el número de golpes de cada pulso coincida con la grabación de referencia. Al pasar del 8, el bucle vuelve al 1.'),
        element('h4',sequence.name+' · '+(page+1)+' de 2'),
        region('studio-console',beatRow('Referencia',target),beatRow('Tu mezcla',current,target)),
        region('opciones',control('Escuchar referencia',()=>listen(target),'ref'),control('Escuchar mi mezcla',()=>listen(current),'actual')),
        detail,check,status(notice || 'De izquierda a derecha: pulsos 1 a 8. Un cero representa silencio.'));
    }
    draw();
  }

  Object.assign(window.Retos, {
    1:{title:'Dos vagonetas, un mando',pitch:'En la maqueta del museo están las vías de 1996 junto a las de 2026. La antigua palanca mueve las dos vagonetas a la vez, aunque las obras dejaron caminos distintos. Lleva cada una hasta su muelle.',mount:railway},
    2:{title:'El turno del conserje',pitch:'En el libro del turno ordinario quedan seis habitaciones y cinco huéspedes por alojar. Lee sus peticiones, asigna las habitaciones y deja una libre para el turno de mañana.',mount:hotel},
    3:{title:'Un paseo de nueve recuerdos',pitch:'Tres postales aparecen en el vagón sin dirección en el reverso. En el plano hay nueve paradas posibles. Reconstruye dónde estaba la cámara y hacia dónde miraba.',mount:conversation},
    4:{title:'La mesa de mezclas',pitch:'En el estante de continuidad quedan dos sintonías de la emisora desmontadas en bucles. Antes de devolverlas a antena, ajusta la percusión de tres canales hasta que cada pulso coincida con la referencia.',mount:mixer}
  });
})();

