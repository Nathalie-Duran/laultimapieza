(() => {
  'use strict';

  function create(send, remember, caseId) {
    if (typeof send !== 'function') return null;
    const node = document.createElement('details');
    node.className = 'vhour-fold expedition-inventory';
    const summary = document.createElement('summary');
    const desk = window.ArchivoObjetos?.desk?.(caseId);
    const valdemar = caseId >= 2 && caseId <= 12;
    const thumbnail = (item,index) => desk?.thumbnail(item) || window.ArchivoObjetos?.thumbnail(item,caseId,index);
    const body = document.createElement('div');
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.tabIndex = -1;
    node.append(summary, body, status);
    let model, current, selectedRoom, busy = false;
    let picks = [], folder='all';

    function element(tag, label) {
      const item = document.createElement(tag);
      item.textContent = label;
      return item;
    }
    function button(label, run) {
      const control = element('button', label);
      control.type = 'button';
      control.dataset.focusKey = 'button:' + label;
      control.disabled = busy;
      control.addEventListener('click', run);
      return control;
    }
    function selectRoom(index) {
      selectedRoom = index;
      picks = [];
      status.textContent = '';
      render();
    }
    async function act(payload, message) {
      if (busy) return;
      const index = selectedRoom;
      const previousFinding = model.rooms.find(room => room.index === index)?.fieldNote?.finding;
      let discovered = false;
      busy = true;
      render();
      try {
        const result = await send({index, ...payload});
        if (!node.isConnected) return;
        if (result.inventory.revision >= model.revision) {
          model = result.inventory;
          remember(model);
        }
        if (payload.operation === 'combine') picks = [];
        const note = model.rooms.find(room => room.index === index)?.fieldNote;
        discovered = !previousFinding && Boolean(note?.finding);
        status.textContent = discovered ? '' : message;
      } catch (error) {
        status.textContent = error.message || 'No se ha podido guardar. Vuelve a intentarlo.';
      } finally {
        busy = false;
        render();
        if (node.isConnected && (document.activeElement === document.body || node.contains(document.activeElement))) {
          const visited = payload.operation === 'visit' && model.rooms.find(room => room.index === index)?.visited;
          const next = visited ? body.querySelector('.vd-taller h4') || body.querySelector('button') : null;
          const finding = discovered && body.querySelector('[data-inventory-finding]');
          if (finding) finding.focus();
          else (next || status).focus({preventScroll:true});
        }
      }
    }
    function render() {
      const key = node.contains(document.activeElement) ? document.activeElement.dataset.focusKey : null;
      draw();
      if (key && !busy) {
        const target = [...body.querySelectorAll('[data-focus-key]')].find(item => item.dataset.focusKey === key);
        (target || summary).focus({preventScroll:true});
      }
    }
    function draw() {
      if (!model) return;
      const room = model.rooms.find(room => room.index === selectedRoom);
      const count = model.rooms.reduce((total, room) => total + room.items.filter(item => item.held).length, 0);
      summary.textContent = 'Explorar e inventario · ' + count + (valdemar ? (count === 1 ? ' objeto guardado' : ' objetos guardados') : (count === 1 ? ' prueba guardada' : ' pruebas guardadas'));
      body.replaceChildren();
      if (!room) return;
      let controls=desk ? desk.openBag(summary,body,room,count,model.role) : body;
      if([3,4,5,6].includes(caseId)){
        summary.replaceChildren(element('strong',caseId===6?'Estuche de la consignataria':caseId===5?'Baúl de la cooperativa':caseId===4?'Archivo de cabina':'Maletín de viaje'),element('span',count+(count===1?' objeto guardado':' objetos guardados')));
        const desk=element('div','');desk.className='rail-bag-desk';
        const site=element('section','');site.className='rail-bag-stop';
        const placePhoto=element('img','');placePhoto.alt='';placePhoto.src=caseId===6?window.Subasta.escena(room.index):caseId===5?window.ConsejoIsla.escena(room.index):caseId===4?'/investigacion-radio-'+(room.index+1)+'.webp':room.index===0?'/billetes-del-recetario.svg':'/investigacion-tren-'+(room.index+1)+'.webp';
        controls=element('div','');controls.className='rail-bag-controls';controls.append(element('h3',room.place));site.append(placePhoto,controls);
        const tray=element('section','');tray.className='rail-bag-tray';tray.append(element('h3',model.role?'Objetos de tu carpeta':'Objetos guardados'));
        const gathered=model.rooms.flatMap(r=>r.items.filter(i=>i.held&&(!model.role||!i.role||i.role==='AB'||i.role===model.role)).map(item=>({item,index:r.index})));
        if(!gathered.length){const empty=element('p','Explora el lugar y recoge tu primer objeto.');empty.className='rail-bag-empty';tray.append(empty);}
        else {const list=element('ul','');for(const {item,index} of gathered){const li=element('li','');const pic=thumbnail(item,index);if(pic)li.append(pic);li.append(element('span',item.label));list.append(li);}tray.append(list);}
        desk.append(site,tray);body.append(desk);
      }
      const label = element('label', 'Lugar de investigación ');
      const places = document.createElement('select');
      places.disabled = busy;
      places.dataset.focusKey = 'places';
      for (const room of model.rooms) {
        const option = element('option', room.place);
        option.value = room.index;
        option.selected = room.index === selectedRoom;
        places.append(option);
      }
      places.addEventListener('change', () => selectRoom(Number(places.value)));
      label.append(places);
      if(![3,4,5,6].includes(caseId) || model.rooms.length>1)controls.append(label);
      if (!room.visited) {
        const explore=button('Explorar ' + room.place, () => act({operation:'visit'}, 'Lugar explorado.'));
        explore.dataset.visitRoom='true';
        if([3,4,5,6].includes(caseId))explore.textContent='Explorar este lugar →';
        controls.append(explore);
        return;
      }
      if (room.fieldNote) {
        const note = document.createElement('section');
        note.className = 'inventory-field-note';
        note.append(element('h4', room.fieldNote.finding ? 'Hallazgo de campo' : 'Qué puedes descubrir aquí'));
        const text = element('p', room.fieldNote.finding || room.fieldNote.objective);
        if (room.fieldNote.finding) {
          text.dataset.inventoryFinding = '';
          text.tabIndex = -1;
        }
        note.append(text);
        body.append(note);
      }
      if(room.instrument && window.FieldInstruments) {
        window.FieldInstruments.render(body,room.instrument,room.instrumentSolved,async answer=>{
          const result=await send({operation:'instrument',index:room.index,answer});
          if (!node.isConnected) return true;
          if(result.inventory.revision >= model.revision){
            model=result.inventory;
            remember(model);
            render();
          }
          status.textContent='Instrumento resuelto. Consulta la anotación recuperada.';
          status.focus({preventScroll:true});
          return true;
        });
        const title = body.querySelector('.vd-taller h4');
        if (title) title.tabIndex = -1;
        if(room.recovered) {
          const recovered=element('details','');
          recovered.append(element('summary','Anotación recuperada · '+room.recovered.label),element('blockquote',room.recovered.fragment));
          body.append(recovered);
        }
      }
      if (room.assignment) {
        const mission = document.createElement('section');
        const {prize,complete,fragments,paired} = room.assignment;
        const amount = prize + (prize === 1 ? ' llave' : ' llaves');
        mission.append(element('h4','Misión de archivo · ' + amount));
        if (complete) {
          mission.append(element('p','Ficha de archivo verificada. Recompensa registrada.'));
        } else {
          mission.append(element('p','Localiza el origen de los fragmentos y reúne sus dos pruebas en una ficha de contraste.'));
          if (paired) mission.append(element('p','Cada persona debe aportar su prueba desde su papel. Intercambiad lo que habéis leído.'));
          for (const excerpt of fragments) mission.append(element('blockquote',excerpt));
        }
        body.append(mission);
      }
      const papers=room.items.some(item=>item.role==='A'||item.role==='B');
      if(papers){
        const fixed=model.role==='A'||model.role==='B';
        const folders=element('div','');folders.className='inventory-folders';folders.setAttribute('role','group');folders.setAttribute('aria-label','Carpetas de objetos');
        const options=fixed?[[model.role,'Mi carpeta'],['all','Mesa compartida']]:[['A','Papel 1'],['B','Papel 2'],['all','Mesa de comparación']];
        for(const [key,title] of options){
          const pick=button(title,()=>{folder=key;picks=[];render();});
          pick.setAttribute('aria-pressed',String(folder===key));folders.append(pick);
        }
        body.append(folders);
      }
      const visibleItems=room.items.filter(item=>!papers||folder==='all'||!item.role||item.role==='AB'||item.role===folder);
      const loose=element('div','');
      loose.className='inventario-objetos';
      for (const item of visibleItems.filter(item => !item.held && item.canCollect)) {
        const collect=button('Recoger ' + item.label, () => act({operation:'collect', item:item.id}, valdemar ? 'Objeto guardado.' : 'Prueba guardada.'));
        const image=thumbnail(item,room.index);
        if(image)collect.prepend(image);
        loose.append(collect);
      }
      if(loose.childElementCount)body.append(loose);
      const held = visibleItems.filter(item => item.held);
      if (!held.length) {
        body.append(element('p', room.items.length ? (valdemar ? 'Recoge un objeto para guardarlo en tu inventario.' : 'Recoge una prueba para guardarla en tu inventario.') : 'Tu compañero puede recoger los materiales de este lugar.'));
        return;
      }
      const field = document.createElement('fieldset');
      field.append(element('legend', valdemar ? 'Objetos recogidos en este lugar' : 'Pruebas recogidas en este lugar'));
      const collection=element('div','');
      collection.className='inventario-objetos';
      field.append(collection);
      const combine = button('Crear ficha de contraste', () => act({operation:'combine', items:picks.slice()}, 'Ficha de contraste guardada.'));
      function ready() { combine.disabled = busy || picks.length !== 2; }
      for (const item of held) {
        const line = document.createElement('section');
        line.className='inventario-ficha';
        const name = document.createElement('label');
        const tick = document.createElement('input');
        tick.type = 'checkbox';
        tick.dataset.focusKey = 'item:' + item.id;
        tick.checked = picks.includes(item.id);
        tick.disabled = busy;
        tick.addEventListener('change', () => {
          if (tick.checked && picks.length === 2) {
            tick.checked = false;
            status.textContent = 'Desmarca una de las dos pruebas seleccionadas para cambiarla.';
            return;
          }
          picks = tick.checked ? [...picks, item.id] : picks.filter(id => id !== item.id);
          ready();
        });
        const image=thumbnail(item,room.index);
        if(image)name.append(image);
        name.append(tick, document.createTextNode(' ' + item.label));
        line.append(name); collection.append(line);
        if (!item.contributed && item.canCollect) {
          line.append(button('Aportar mi observación de ' + item.label, () => act({operation:'collect', item:item.id}, 'Tu observación está guardada.')));
        }
        if (item.detail) {
          const detail = document.createElement('details');
          detail.append(element('summary','Examinar ' + item.label),element('p',item.detail));
          line.append(detail);
        }
      }
      body.append(field);
      if (held.length >= 2) {
        ready();
        body.append(element('p','Selecciona dos pruebas para compararlas en una ficha.'),combine);
      }
      for (const ids of room.links) {
        const sources = ids.map(id => held.find(item => item.id === id));
        if (sources.some(item => !item)) continue;
        const link = document.createElement('details');
        link.append(element('summary','Ficha · ' + sources.map(item => item.label).join(' + ')));
        for (const item of sources) {
          link.append(element('h5', item.label), element('p', item.detail || 'Tu compañero tiene esta fuente. Pídele que contraste lo que ha encontrado.'));
        }
        body.append(link);
      }
    }

    function update(value, index) {
      if(!model||model.role!==value.role)folder=value.role==='A'||value.role==='B'?value.role:'all';
      if (current !== index || !value.rooms.some(room => room.index === selectedRoom)) {
        selectedRoom = Math.min(index, value.rooms.length - 1);
        picks = [];
      }
      current = index;
      model = value;
      render();
    }
    function startExploring() {
      const room = model?.rooms.find(room => room.index === current);
      if (!room) return false;
      if (selectedRoom !== current) selectRoom(current);
      if (room.visited && (!room.instrument || room.instrumentSolved)) return false;
      node.open = true;
      const target = body.querySelector('[data-visit-room]') || body.querySelector('.vd-taller h4') || summary;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'center'});
      return true;
    }
    function openBag(){
      node.open=true;
      summary.focus({preventScroll:true});
      summary.scrollIntoView({block:'center'});
    }
    return {node, update, startExploring, openBag};
  }
  window.ExpeditionInventory = Object.freeze({create});
})();
