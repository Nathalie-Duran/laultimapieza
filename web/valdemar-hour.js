(() => {
  'use strict';

  function el(tag, text, className) {
    const item = document.createElement(tag);
    if (text != null) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  function control(label, handler, className) {
    const item = el('button',label,className);
    item.type = 'button';
    item.addEventListener('click',handler);
    return item;
  }
  function live() {
    const region = el('p',null,'vhour-status');
    region.setAttribute('role','status');
    return region;
  }
  function head(tag, text) {
    const title = el(tag,text);
    title.tabIndex = -1;
    return title;
  }
  function fold(name, ...children) {
    const node = el('details',null,'vhour-fold');
    node.append(el('summary',name),...children);
    return node;
  }
  function pressed(button, value) {
    button.setAttribute('aria-pressed',String(value));
  }
  const roleNames = {A:'Papel 1',B:'Papel 2',1:'Papel 1',2:'Papel 2',AB:'Ambos papeles'};
  const kinds = {text:'Documento',testimony:'Testimonio',ledger:'Registro',visual:'Lámina',audio:'Audio',web:'Archivo web'};
  const normalize = text => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const playingStates = new Set();
  function stopVoice(state) {
    if (state.voice) {
      const current = state.voice;
      state.voice = null;
      playingStates.delete(state);
      if (current.audio) current.audio.pause();
      else if (window.speechSynthesis) window.speechSynthesis.cancel();
      current.reset();
    }
  }
  function pauseAll() {
    for(const state of playingStates)stopVoice(state);
  }
  window.addEventListener('pagehide',pauseAll);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAll();});
  function recording(item,state) {
    const node=el('div',null,'vhour-recording');
    const audio=el('audio',null,'vhour-audio');
    audio.controls=true;audio.preload='none';audio.src=item.clip;
    audio.setAttribute('aria-label',item.label);
    const status=live();
    const transcript=fold('Leer la transcripción',el('p',item.body,'vhour-prose'));
    const entry={button:audio,audio,reset:()=>{}};
    audio.addEventListener('play',()=>{
      if(!node.isConnected||document.hidden||audio.closest('[hidden], [data-silent="true"], details:not([open])')){audio.pause();return;}
      pauseAll();
      state.voice=entry;playingStates.add(state);
    });
    function finish(){
      if(state.voice===entry){state.voice=null;playingStates.delete(state);}
    }
    audio.addEventListener('pause',finish);audio.addEventListener('ended',finish);
    audio.addEventListener('error',()=>{
      finish();transcript.open=true;status.textContent='La grabación no se ha podido reproducir. Puedes leer la transcripción.';
    });
    node.append(audio,status,transcript);
    return node;
  }
  function voiceCard(body, state, transcriptShown=false) {
    const node = el('div',null,'vhour-recording');
    const available = window.speechSynthesis && window.SpeechSynthesisUtterance;
    const status = live();
    if (available) {
      const button = control('Escuchar lectura',() => {
        if (state.voice?.button === button) { stopVoice(state); return; }
        pauseAll();
        const voice = new window.SpeechSynthesisUtterance(body);
        voice.lang = 'es-ES';
        const voices = window.speechSynthesis.getVoices().filter(v => /^es(?:[-_]|$)/i.test(v.lang));
        const spanish = voices.find(v=>v.localService)||voices[0];
        if (spanish) voice.voice = spanish;
        window.GamePreferences?.audioVoice(voice);
        const reset = () => {button.textContent='Escuchar lectura';pressed(button,false);};
        const entry = {button,reset,voice};
        state.voice = entry;playingStates.add(state);
        button.textContent = 'Detener lectura'; pressed(button,true);
        function finish(failed) {
          if (state.voice !== entry) return;
          state.voice = null;playingStates.delete(state);reset();
          status.textContent = failed ? 'La voz de este dispositivo no está disponible. Puedes leer la transcripción.' : 'Lectura terminada.';
        }
        voice.onend = () => finish(false); voice.onerror = () => finish(true);
        status.textContent='Lectura con la voz del dispositivo.';
        try {window.speechSynthesis.speak(voice);} catch {finish(true);}
      },'vhour-listen');
      pressed(button,false); node.append(button,status);
    } else if(!transcriptShown) {
      node.append(el('p','Este navegador puede mostrar la transcripción. La lectura en voz alta requiere una voz del dispositivo.','vhour-muted'));
    }
    if(!transcriptShown){
      const source = fold('Leer la transcripción',el('p',body,'vhour-prose'));
      source.dataset.gameTranscript=''; source.open = !available || window.GamePreferences?.transcripts===true;
      node.append(source);
    }
    return node;
  }
  function table(rows, name) {
    const wrap = el('div',null,'vhour-table-wrap');
    wrap.tabIndex=0; wrap.setAttribute('role','region');wrap.setAttribute('aria-label',name);
    const t = el('table'); const body = el('tbody');
    const width=Math.max(...rows.map(r=>r.length));
    for (const row of rows) {
      const tr = el('tr');
      for(let col=0;col<width;col++) {
        const cell=el(col===0?'th':'td',row[col]||'');
        if(col===0)cell.scope='row';
        tr.append(cell);
      }
      body.append(tr);
    }
    t.append(body);wrap.append(t);
    return wrap;
  }
  const lines = s => s.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  const cells = line => line.replace(/^\|\s*|\s*\|$/g,'').split('|').map(s=>s.trim());
  function evidenceTable(item) {
    const wrap = el('div',null,'vhour-evidence-body');
    let rows=[];
    const flush = () => {if(rows.length){wrap.append(table(rows,item.label));rows=[];}};
    for(const line of lines(item.body)) {
      if(line.includes('|')&&!/^[-\s:|]+$/.test(line))rows.push(cells(line));
      else if(!/^[-\s:|]+$/.test(line)){flush();wrap.append(el('p',line));}
    }
    flush();
    return wrap;
  }
  function records(item) {
    const wrap = el('div',null,'vhour-index');
    const search = el('input');search.type='search';search.placeholder='Buscar en los registros';
    search.setAttribute('aria-label','Buscar en '+item.label);
    const result = el('div'), count=live();
    const raw=lines(item.body);
    const rows=raw.filter(line=>line.includes('|')&&!/^[-\s:|]+$/.test(line));
    const entries=rows.length?rows:raw;
    if(rows.length)for(const text of raw.filter(line=>!line.includes('|')))wrap.append(el('p',text,'vhour-prose'));
    function filter() {
      const term=normalize(search.value||'').trim();
      const found=entries.filter(line=>normalize(line).includes(term));
      count.textContent=found.length+' de '+entries.length+' registros.';
      result.replaceChildren();
      if(found.length)result.append(table(found.map(cells),item.label));
      else result.append(el('p','Ningún registro coincide. Prueba otra palabra.'));
    }
    search.addEventListener('input',filter);
    wrap.append(search,count,result); filter();
    return wrap;
  }
  function calibration(figure, source) {
    const pulses = [
      source.match(/Original:.*?en (\d+).*?en (\d+)/i),
      source.match(/Copia roja:.*?en (\d+) y (\d+)/i),
      source.match(/Copia azul:.*?en (\d+) y (\d+)/i)
    ];
    if(pulses.some(p=>!p))return;
    const max=Math.max(...pulses.flatMap(p=>p.slice(1).map(Number)));
    if(!max)return;
    const graph=el('div',null,'vhour-pulses');
    graph.setAttribute('aria-hidden','true');
    pulses.forEach((p,i)=>{
      const row=el('div',null,'vhour-pulse-row'),strip=el('span',null,'vhour-trace');
      for(const tick of p.slice(1)){
        const mark=el('i');
        mark.style.left=(Number(tick)/max*100)+'%';
        strip.append(mark);
      }
      row.append(el('span',['Original','Copia roja','Copia azul'][i]),strip);
      graph.append(row);
    });
    figure.append(graph);
  }
  function diagram(item) {
    const figure=el('figure',null,'vhour-plate');
    if(item.body.includes('|')){figure.append(evidenceTable(item));return figure;}
    calibration(figure,item.body);
    const content=el('div',null,'vhour-diagram');
    for(const original of lines(item.body)){
      const steps=/[→↔]| — /.test(original) ? original.replace(/([.;])\s+(?=[A-ZÁÉÍÓÚÜÑ•])/g,'$1\n').split('\n') : [original];
      for(const line of steps){
        const parts=line.split(/\s*(→|↔| — )\s*/).filter(Boolean);
        if(parts.length>=3){
          const row=el('div',null,'vhour-flow');
          for(const [i,part] of parts.entries()){
            row.append(el('span',part.trim(),i%2?'vhour-edge':'vhour-stop'));
          }
          content.append(row);
        } else if(/\[[^\]]+\].*\[[^\]]+\]/.test(line)) {
          const row=el('div',null,'vhour-flow');
          for(const piece of line.split(/(\[[^\]]+\])/).map(x=>x.trim()).filter(Boolean))
            row.append(el('span',piece,piece.startsWith('[')?'vhour-stop':'vhour-map-label'));
          content.append(row);
        } else content.append(el('p',line));
      }
    }
    figure.append(content);
    return figure;
  }
  function material(item,state) {
    const node=el('details',null,'vhour-material');
    node.dataset.kind=item.kind;
    node.dataset.material=item.id;
    const summary=el('summary');
    const name=el('span',null,'vhour-material-name');
    const thumbnail=el('span',null,'vhour-format-photo');
    thumbnail.setAttribute('aria-hidden','true');
    name.append(el('small',kinds[item.kind]||'Prueba'),el('strong',item.label),el('span',roleNames[item.role]||'Ambos papeles','vhour-role'));
    summary.append(thumbnail,name);
    let content;
    if(item.kind==='audio' && item.clip)content=recording(item,state);
    else if(item.kind==='web')content=records(item);
    else if(item.kind==='audio'||item.kind==='testimony')content=voiceCard(item.body,state);
    else if(item.kind==='ledger')content=evidenceTable(item);
    else if(item.kind==='visual')content=diagram(item);
    else content=el('p',item.body,'vhour-prose');
    if(state.station && (item.id==='croquis'||item.id==='onda')){
      const image=el('img',null,'vd-station-plate');
      image.src=item.id==='croquis'?'/croquis-deposito.png':'/tiras-calibracion.png';
      image.alt=item.label;
      image.loading='lazy';
      node.append(summary,image,fold('Leer la descripción de la lámina',content));
    }else node.append(summary,content);
    node.addEventListener('toggle',()=>{if(!node.open && state.voice && node.contains(state.voice.button))stopVoice(state);});
    return node;
  }
  const shelfFilters=new WeakMap();
  const shelfModes=new WeakMap();
  let readingGroup=0;
  function illustrateShelf(context){
    window.ArchivosDeCaso?.[context.caseId]?.(context);
    window.CompletarFuentesDeCaso?.[context.caseId]?.(context);
    window.ValdemarMesa?.illustrate?.(context);
  }
  function filterByRole(root,role) {
    for(const shelf of root.querySelectorAll('.vhour-shelf')){
      const mode=role||'all';
      if(shelfModes.get(shelf)===mode)continue;
      shelfModes.set(shelf,mode);
      if(shelf.dataset.roleFilter!==mode)shelfFilters.get(shelf)?.(role);
    }
  }
  function proofShelf(items,state,assignedRole,caseId) {
    const shelf=el('div',null,'vhour-shelf');
    const tools=el('div',null,'vhour-shelf-tools');
    const heading=el('h4',null,'vhour-shelf-title');
    tools.append(heading);
    const fixedRole=assignedRole==='A'||assignedRole==='B'?assignedRole:null;
    const visibleFor=(item,role)=>!role || item.role==null || item.role==='AB' || item.role===role || item.role===(role==='A'?1:2);
    const records=items.filter(item=>visibleFor(item,fixedRole)).map(item=>({item,card:material(item,state)}));
    const filters=el('div',null,'vhour-filter');
    const noun=caseId>=1&&caseId<=12?'evidencia':'prueba';
    filters.setAttribute('role','group');
    filters.setAttribute('aria-label','Filtrar las '+noun+'s por papel');
    const buttons=[];
    function select(requestedRole) {
      const role=fixedRole || requestedRole;
      for(const entry of buttons)pressed(entry.button,entry.role===role);
      let visible=0;
      for(const {item,card} of records){
        card.hidden=!visibleFor(item,role);
        if(!card.hidden)visible++;
        if(card.hidden && state.voice && card.contains(state.voice.button))stopVoice(state);
      }
      shelf.dataset.roleFilter=role||'all';
      if(shelf.dataset.readingTable==='true'&&!records.some(({card})=>!card.hidden&&card.open)){
        const first=records.find(({card})=>!card.hidden);
        if(first)first.card.open=true;
      }
      shelf.dataset.visibleCount=stack.dataset.visibleCount=String(visible);
      const count=visible===1?'Una '+noun:visible+' '+noun+'s';
      heading.textContent=fixedRole?roleNames[fixedRole]+' · '+count:count;
    }
    if(!fixedRole && items.some(m=>['A','B',1,2].includes(m.role))) {
      for (const [role,label] of [['','Todas las '+noun+'s'],['A','Papel 1'],['B','Papel 2']]){
        const b=control(label,()=>select(role));b.dataset.vhourRole=role||'all';buttons.push({role,button:b});filters.append(b);
      }
      tools.append(filters);
    }
    shelf.append(tools);
    const stack=el('div',null,'vhour-stack');
    stack.append(...records.map(r=>r.card));shelf.append(stack);
    shelfFilters.set(shelf,select);select('');
    return shelf;
  }
  function corroborationField(spec,sources,onChange) {
    const field=el('fieldset',null,'vhour-corroboration');
    const legend=el('legend',spec.prompt||'¿Qué pruebas lo sostienen?');
    const list=el('div',null,'vhour-source-list');
    const count=el('p',null,'vhour-source-count');
    count.setAttribute('role','status');
    count.setAttribute('aria-atomic','true');
    const inputs=[];
    function update() {
      const full=sources.size===spec.count;
      for(const input of inputs)input.disabled=full && !input.checked;
      count.textContent=sources.size+' de '+spec.count+(spec.kind && spec.kind!=='sources'?' opciones.':' fuentes seleccionadas.')+
        (full?' Desmarca una para cambiarla.':'');
    }
    for(const option of spec.options) {
      const label=el('label',null,'vhour-source'),input=el('input');
      input.type='checkbox';input.name='vhour-source';input.value=option.id;
      input.addEventListener('change',()=>{
        if(input.checked && sources.size<spec.count)sources.add(option.id);
        else if(!input.checked)sources.delete(option.id);
        input.checked=sources.has(option.id);
        update();onChange();
      });
      inputs.push(input);
      label.append(input,el('span',option.label));
      list.append(label);
    }
    field.append(legend,count,list);
    update();
    return field;
  }
  function switchboard(field,stage,selected,change) {
    const slots=Array(stage.requiredCount).fill(null);
    let active=0;
    const rack=el('div',null,'vh-switchboard'),contacts=el('div',null,'vh-contacts'),message=live();
    const sockets=slots.map((_,index)=>{
      const socket=control('',()=>{active=index;paint();},'vh-socket');
      rack.append(socket);return socket;
    });
    const choices=stage.options.map(option=>{
      const key=control(option.label,()=>{
        const previous=slots.indexOf(option.id);
        if(previous!==-1)slots[previous]=null;
        slots[active]=option.id;
        const next=slots.indexOf(null);
        if(next!==-1)active=next;
        paint();
      },'vh-contact');
      key.dataset.vhValue=option.id;contacts.append(key);return key;
    });
    const unplug=control('Desconectar la toma elegida',()=>{slots[active]=null;paint();});
    function paint(){
      selected.splice(0,selected.length,...slots.filter(value=>value!==null));
      sockets.forEach((socket,index)=>{
        const option=stage.options.find(row=>row.id===slots[index]);
        socket.textContent='Toma '+(index+1)+' · '+(option?.label||'Libre');
        pressed(socket,index===active);socket.dataset.connected=String(Boolean(option));
      });
      choices.forEach((key,i)=>pressed(key,slots.includes(stage.options[i].id)));
      message.textContent=selected.length===slots.length?'Las tomas están conectadas. Puedes cambiar una conexión.':'Elige un contacto para la toma '+(active+1)+'.';
      unplug.disabled=slots[active]===null;change();
    }
    field.append(el('h5','Centralita de guardia'),el('p','El aviso decide el orden de servicio. Elige una toma y conecta la actuación que corresponde. Puedes mover cualquier contacto a otra toma.'),
      rack,contacts,unplug,message);paint();
  }
  function buoyRoute(field,stage,selected,change) {
    const board=el('div',null,'vh-buoy-board'),caption=live();
    const svgNs='http://www.w3.org/2000/svg';
    const chart=document.createElementNS(svgNs,'svg'),trace=document.createElementNS(svgNs,'polyline');
    chart.setAttribute('viewBox','0 0 100 100');chart.setAttribute('preserveAspectRatio','none');
    chart.setAttribute('aria-hidden','true');chart.append(trace);board.append(chart);
    const coordinates=[[23,24],[76,24],[76,75],[23,75]];
    const markers=stage.options.map((option,index)=>{
      const marker=control(option.label,()=>{
        const previous=selected.indexOf(option.id);
        if(previous>=0)selected.splice(previous,1);
        else if(selected.length<stage.requiredCount)selected.push(option.id);
        else {caption.textContent='Retira una boya de la ruta antes de marcar otra.';return;}
        paint();
      },'vh-buoy');
      marker.dataset.vhValue=option.id;
      marker.style.left=coordinates[index][0]+'%';marker.style.top=coordinates[index][1]+'%';
      board.append(marker);return marker;
    });
    function paint(){
      const indices=selected.map(id=>stage.options.findIndex(option=>option.id===id));
      trace.setAttribute('points',indices.map(i=>coordinates[i].join(',')).join(' '));
      markers.forEach((marker,index)=>{
        const lead=indices.indexOf(index),name=stage.options[index].label;
        marker.textContent=(lead>=0?(lead+1)+' · ':'')+name;pressed(marker,lead>=0);
      });
      caption.textContent=indices.length?'Tu ruta · '+indices.map(i=>stage.options[i].label).join(' → '):'Ruta sin trazar.';
      change();
    }
    field.append(el('h5','Traza la ruta de las boyas'),el('p','Consulta la carta del práctico. Marca cada boya por orden de paso. Vuelve a tocar una para retirarla del trazado.'),board,caption);
    paint();
  }
  function materialRows(stage) {
    return stage.materials.filter(m=>m.kind==='visual').flatMap(m=>
      m.body.split(/\r?\n/).map(line=>line.split('|').map(c=>c.trim())));
  }
  function doorLineup(field,stage,selected,change) {
    const rows=materialRows(stage),lineup=el('div',null,'vh-door-lineup'),note=live();
    const doors=stage.options.map(option=>{
      const number=option.label.match(/\d+/)?.[0];
      const row=rows.find(cells=>number&&cells[0]===number&&cells.length===4);
      const door=control('',()=>{
        selected.splice(0,selected.length,option.id);
        for(const item of doors)pressed(item,item===door);
        note.textContent=row?option.label+' · Bisagras a la '+row[1]+', ventana a '+row[2]+', marca en el zócalo: '+row[3]+'.':option.label+' seleccionada. Contrasta tu prueba con la de tu compañero.';
        change();
      },'vh-door');
      const drawing=el('span',null,'vh-door-drawing');drawing.setAttribute('aria-hidden','true');
      if(row){
        drawing.dataset.hinge=row[1];drawing.dataset.mark=row[3];
        drawing.append(el('i',null,'vh-door-hinge'),el('i',null,'vh-door-mark'));
      }
      door.dataset.vhValue=option.id;pressed(door,false);
      door.append(drawing,el('span',option.label));lineup.append(door);return door;
    });
    field.append(el('h5','Inspecciona las puertas de la pensión'),el('p','Compara las puertas con el negativo de Violeta. Toca una para examinarla y proponer la habitación.'),lineup,note);change();
  }
  function rubbingDesk(field,stage,selected,change) {
    const rows=materialRows(stage),choices=el('div',null,'vh-rubbing-choices'),plate=el('div',null,'vh-rubbing-plate'),note=live();
    let overlap=false;
    const traces=new Map();
    for(const opt of stage.options){
      const row=rows.find(cells=>cells[0]==='Ojo '+opt.label);
      if(row?.[1])traces.set(opt.id,row[1]);
    }
    const buttons=stage.options.map(opt=>{
      const b=control('Ojo '+opt.label,()=>{
        const at=selected.indexOf(opt.id);
        if(at>=0)selected.splice(at,1);
        else if(selected.length<2)selected.push(opt.id);
        else{note.textContent='Retira uno de los dos calcos antes de colocar otro.';return;}
        overlap=false;paint();
      },'vh-rubbing-choice');b.dataset.vhValue=opt.id;choices.append(b);return b;
    });
    const overlay=control('Superponer calcos',()=>{overlap=!overlap;paint();},'vh-overlay');
    function paint(){
      buttons.forEach((b,i)=>pressed(b,selected.includes(stage.options[i].id)));
      const captions=[];
      plate.dataset.overlap=String(overlap);
      plate.replaceChildren(...selected.map((id,index)=>{
        const label='Ojo '+stage.options.find(o=>o.id===id).label,mark=traces.get(id);
        const sheet=el('div',null,'vh-rubbing-sheet');
        sheet.dataset.layer=String(index);
        const grooves=Number(mark?.match(/(\d+)\s+estrías/i)?.[1]||0);
        if(grooves>0&&grooves<=12){
          const drawing=el('span',null,'vh-grooves');drawing.setAttribute('aria-hidden','true');
          drawing.dataset.height=mark.includes('roce bajo')?'bajo':'alto';
          for(let i=0;i<grooves;i++)drawing.append(el('i'));
          sheet.append(drawing);
        }
        sheet.setAttribute('aria-hidden','true');sheet.append(el('span',label));
        captions.push(label+(mark?' · '+mark:''));return sheet;
      }));
      overlay.disabled=selected.length!==2||!selected.every(id=>traces.has(id));
      overlay.textContent=overlap?'Separar los calcos':'Superponer calcos';pressed(overlay,overlap);
      note.textContent=captions.length?captions.join('. ')+'.':'Mesa vacía.';
      change();
    }
    field.append(el('h5','Mesa de improntas'),el('p',traces.size?'Coloca dos calcos en la mesa. Superpón sus marcas para comparar la altura del roce y las estrías.':'Usa el registro de ensayos y pide a tu compañero que describa las improntas. Elige los dos ojos que corresponden al cabo.'),
      choices,plate,overlay,note);paint();
  }
  function decision(stage,index,controller,refresh) {
    const form=decisionControls(stage,index,controller,refresh);
    if(controller.side||!stage.score)return form;
    form.updateScore=score=>window.MesaDeJuego?.showTrial?.(form,score);
    form.updateScore(stage.score);
    return form;
  }
  function relayText(relay,reporting){
    if(!relay.finding)return reporting
      ? 'Tú envías la primera pista. Pregunta qué ha encontrado tu pareja y contrástalo con tus evidencias.'
      : 'Tú resuelves esta etapa. Describe tus evidencias a tu pareja para que pueda enviar la primera pista desde su pantalla.';
    const title={sources:'Fuentes contrastadas',first:'Primer paso',fact:'Indicio confirmado',exclude:'Opción descartada'}[relay.kind];
    return title+' · '+relay.finding.join(' · ')+'. '+(reporting
      ? 'Tu pareja ya puede resolver la prueba. Explícale cómo llegaste a esa conclusión.'
      : 'Tu pareja ha enviado su hallazgo. Combínalo con tus evidencias para cerrar la etapa.');
  }
  function decisionControls(stage,index,controller,refresh) {
    if(controller.caseId===2 && controller.hotelShift && window.HotelGuardia)
      return window.HotelGuardia({stage,index,controller,refresh});
    const form=el('form',null,'vhour-task');
    form.dataset.mode=stage.mode;
    const field=el('fieldset'), legend=el('legend',stage.task);
    field.append(legend);
    const selected=[];
    const list=el('div',null,'vhour-options'), order=el('ol',null,'vhour-order');
    const status=live();
    const relay=stage.relay,reporting=relay && controller.role===relay.reporter;
    const question=reporting?relay:relay?null:stage.corroboration;
    const submit=el('button',reporting?'Enviar mi hallazgo':'Contrastar respuesta','vd-primary');submit.type='submit';
    let reportReceived=Boolean(relay?.finding);
    if(relay){
      const notice=live();
      notice.textContent=relayText(relay,reporting);
      form.append(el('h4',reporting?'Tu parte de la investigación':'Tu turno de resolver','vhour-decision-title'),notice);
      if(!reporting)form.receiveFinding=value=>{
        reportReceived=true;notice.textContent=relayText(value,false);submit.disabled=!ready();
      };
    }
    const options=stage.options||[];
    const ordering=stage.mode==='order';
    const required = Number.isInteger(stage.requiredCount) && stage.requiredCount>0 && stage.requiredCount<=options.length
      ? stage.requiredCount : null;
    const sources=new Set();
    const ready=()=>{
      if(reporting)return sources.size===question.count;
      if(relay&&!reportReceived)return false;
      const count=required||Number(field.dataset.requiredChoices)||(stage.interaction==='improntas'?2:0);
      return (count?selected.length===count:selected.length>0) &&
        (!question || sources.size===question.count);
    };
    let sending=false;
    const special={centralita:switchboard,boyas:buoyRoute,puertas:doorLineup,improntas:rubbingDesk}[stage.interaction];
    const supported=special&&Array.isArray(stage.materials)&&
      (stage.interaction!=='boyas'||options.length===4)&&(!ordering||required);
    const change=()=>{status.textContent='';submit.disabled=!ready();};
    const mounted=window.MesasDeCaso?.[controller.caseId]?.({
      field,stage,index,caseId:controller.caseId,role:controller.role,selected,change,controller
    });
    if(mounted){
      form.dataset.vhPrueba=field.dataset.vhPrueba||'mesa-de-caso';
      change();
    }else if(supported){
      form.dataset.vhPrueba=stage.interaction;
      special(field,stage,selected,()=>{status.textContent='';submit.disabled=!ready();});
    }else if(ordering) {
      const summary=el('div',null,'vhour-order-summary'), count=el('span',null,'vhour-order-count');
      count.setAttribute('role','status');
      summary.append(el('h5','Tu secuencia'),count);
      const undo=control('Deshacer el último paso',()=>{
        const id=selected.pop();
        status.textContent='';
        sync();
        if(!selected.length)picks.find(p=>p.opt.id===id)?.b.focus();
      },'vhour-order-undo');
      const picks=options.map(opt=>{
        const b=control(opt.label,()=>{
          if(selected.includes(opt.id)||(required && selected.length>=required))return;
          selected.push(opt.id);
          status.textContent='';
          sync();
        },'vhour-order-pick');
        list.append(b);return {opt,b};
      });
      function sync(){
        for(const {opt,b} of picks){
          const position=selected.indexOf(opt.id);
          const chosen=position!==-1;
          pressed(b,chosen);
          // The action can be inspected by keyboard after being placed in the sequence.
          if(chosen){
            b.dataset.position=String(position+1);
            b.setAttribute('aria-label',opt.label+(/[.!?…]$/.test(opt.label.trim())?' ':'. ')+'Paso '+(position+1)+' de tu secuencia.');
          }else{
            delete b.dataset.position;
            b.setAttribute('aria-label',opt.label);
          }
          b.setAttribute('aria-disabled',String(chosen||Boolean(required && selected.length>=required)));
        }
        const steps=selected.map((id,i)=>{
          const step=el('li',options.find(opt=>opt.id===id).label,'vhour-order-step');
          step.dataset.position=String(i+1);
          return step;
        });
        if(required && selected.length<required){
          for(let i=selected.length;i<required;i++){
            const step=el('li',i===selected.length?'Elige el siguiente paso':'Pendiente','vhour-order-next');
            step.dataset.position=String(i+1);
            steps.push(step);
          }
        }else if(!required && selected.length<options.length){
          steps.push(el('li',selected.length?'Puedes añadir otro paso.':'Elige la primera acción.','vhour-order-next'));
        }
        order.replaceChildren(...steps);
        const amount=selected.length;
        count.textContent=required?amount+' de '+required+' pasos':amount+(amount===1?' paso elegido':' pasos elegidos');
        undo.disabled=!amount;submit.disabled=!ready();
      }
      order.setAttribute('aria-label','Secuencia elegida');
      const workspace=el('div',null,'vhour-order-workspace');
      const candidates=el('div',null,'vhour-order-candidates');
      const draft=el('div',null,'vhour-order-draft');
      candidates.append(el('h5','Acciones disponibles','vhour-order-list-label'),list);
      draft.append(summary,order,undo);
      workspace.append(candidates,draft);
      field.append(el('p','Añade las acciones en el orden que propones. Puedes deshacer la última antes de contrastar.','vhour-muted'),
        workspace);
      sync();
    } else {
      const multi=stage.mode==='multi';
      if(multi)field.append(el('p','Puedes marcar varias opciones.','vhour-muted'));
      for(const opt of options){
        const label=el('label',null,'vhour-option'),input=el('input');
        input.type=multi?'checkbox':'radio';input.name='vhour-choice';input.value=opt.id;
        input.addEventListener('change',()=>{
          status.textContent='';
          if(!multi)selected.length=0;
          const at=selected.indexOf(opt.id);
          if(input.checked && at<0)selected.push(opt.id);
          if(!input.checked && at>=0)selected.splice(at,1);
          submit.disabled=!ready();
        });
        label.append(input,el('span',opt.label));list.append(label);
      }
      field.append(list);submit.disabled=true;
    }
    if(reporting){
      // Keep role-specific instruments available even when the partner submits the full solution.
      form.append(el('p',stage.task),fold('Probar la hipótesis con mis instrumentos',field));
      if(reportReceived){
        form.addEventListener('submit',event=>event.preventDefault());
        return form;
      }
    }else form.append(el('h4','Tu hipótesis','vhour-decision-title'),field);
    let sourceField;
    if(question) {
      sourceField=corroborationField(question,sources,()=>{
        status.textContent='';submit.disabled=!ready();
      });
      form.append(sourceField);
    }
    form.append(submit,status);
    const islandReadings=controller.caseId===6?window.Subasta.montar({form,field,stage,index,controller,submit}):controller.caseId===5?window.ConsejoIsla.montar({form,field,stage,index,controller,submit}):null;
    form.addEventListener('submit',async event=>{
      event.preventDefault();if(sending||!ready())return;
      sending=true;submit.disabled=true;field.disabled=true;
      if(sourceField)sourceField.disabled=true;
      status.textContent='Contrastando la respuesta…';
      try {
        const choice=reporting?[]:islandReadings?[...selected,...islandReadings()]:selected.slice();
        const reply=await (sourceField
          ? controller.submit(index,choice,Array.from(sources))
          : controller.submit(index,choice));
        if(reply.correct)refresh(reply.hour,reply.feedback);
        else if(reply.hour?.current!==index && reply.hour)refresh(reply.hour,reply.feedback);
        else{
          if(reply.trialScore)form.updateScore?.(reply.trialScore);
          status.textContent=[reply.feedback||'Revisa las pruebas e inténtalo de nuevo.',window.MesaDeJuego?.trialFeedback?.(reply.trialScore,false)].filter(Boolean).join(' ');
        }
      } catch(e) {
        if(e.trialScore){
          form.updateScore?.(e.trialScore);
          status.textContent=[e.message,window.MesaDeJuego?.trialFeedback?.(e.trialScore,false)].filter(Boolean).join(' ');return;
        }
        if(e?.status===409 && controller.reload){
          try{
            const restored=await controller.reload();
            if(restored?.current!==index && restored){refresh(restored,'Se ha recuperado el avance guardado.');return;}
          }catch { /* La próxima respuesta puede reintentarse. */ }
        }
        status.textContent=e.message||'No se ha podido guardar. Vuelve a intentarlo.';
      } finally {
        sending=false;submit.disabled=!ready();field.disabled=false;
        if(sourceField)sourceField.disabled=false;
      }
    });
    return form;
  }
  function hotelMap(hotel,state,initial,save) {
    const wrap=el('section',null,'vhour-hotel');
    wrap.append(el('h3','Explorar el hotel'));
    const scene=el('div',null,'vhour-lobby');
    const img=el('img');img.src='/valdemar-hotel-lobby.webp';img.alt='Recepción nocturna del Servicio de cunas. Los lugares visitables se indican en el plano.';scene.append(img);
    const spots=el('div',null,'vhour-spots');
    spots.setAttribute('aria-label','Lugares del hotel');
    const pane=el('div',null,'vhour-location');
    const locations=hotel.locations||[],objects=hotel.objects||[],witnesses=hotel.witnesses||[];
    let current=locations[0];
    let held=new Set(initial?.hotel?.objects), learnt=new Set(initial?.hotel?.witnesses), pending=false;
    let witnessScores=initial?.witnessScores||{};
    function update(snapshot){
      if(!snapshot?.hotel)return;
      held=new Set(snapshot.hotel.objects);learnt=new Set(snapshot.hotel.witnesses);
      witnessScores=snapshot.witnessScores||witnessScores;
      display();
    }
    async function act(input,message){
      if(pending)return;
      pending=true;stopVoice(state);display();
      try {
        const reply=await save(input);
        record.textContent=[message,window.MesaDeJuego?.trialFeedback?.(reply?.trialScore,true)].filter(Boolean).join(' ');
      } catch(error) {
        if(input.witness&&error.trialScore)witnessScores[input.witness]=error.trialScore;
        record.textContent=[error.message||'No se ha podido guardar la prueba.',window.MesaDeJuego?.trialFeedback?.(error.trialScore,false)].filter(Boolean).join(' ');
      }
      finally {pending=false;display();}
    }
    const pins=[];
    const record=live();
    function located(item,i){
      if(item.location && locations.some(l=>l.id===item.location))return item.location;
      return locations[i%Math.max(locations.length,1)]?.id;
    }
    function display(moveFocus=false) {
      if(!current)return;
      for(const pin of pins)pressed(pin.button,pin.id===current.id);
      pane.replaceChildren();
      const title=head('h4',current.name);
      pane.append(title,el('p',current.blurb));
      for(const [i,obj] of objects.entries()){
        if(located(obj,i)!==current.id)continue;
        const pick=control(held.has(obj.id)?'En tu carpeta: '+obj.label:'Examinar '+obj.label,()=>{
          act({operation:'hotel-collect',object:obj.id},'Guardado en tu carpeta: '+obj.label+'.');
        });
        pick.dataset.hotelObject=obj.id;
        pick.disabled=pending||held.has(obj.id);pane.append(pick);
        if(held.has(obj.id)){
          pane.append(el('p',obj.detail,'vhour-clipping'));
          const plate=window.FotosHotel?.(obj);
          if(plate)pane.append(plate);
        }
      }
      for(const [i,w] of witnesses.entries()){
        if(located(w,i)!==current.id)continue;
        const talk=el('div',null,'vhour-witness');talk.append(el('h5',w.name),el('p',w.first,'vhour-quote'),voiceCard(w.first,state,true));
        const score=window.MesaDeJuego?.trialScore?.(witnessScores[w.id]);if(score)talk.append(score);
        if(learnt.has(w.id)){
          talk.append(el('h6','Después de ver la prueba'),el('p',w.again,'vhour-quote'),voiceCard(w.again,state,true));
        } else if(!held.size) {
          talk.append(el('p','Recoge una prueba del hotel para mostrársela.','vhour-muted'));
        } else {
          const select=el('select'); select.setAttribute('aria-label','Prueba para '+w.name);
          for(const obj of objects.filter(x=>held.has(x.id))){
            const option=el('option',obj.label);option.value=obj.id;select.append(option);
          }
          const result=live();
          const show=control('Mostrar la prueba',()=>{
            act({operation:'hotel-testimony',object:select.value,witness:w.id},w.name+' amplía su declaración.');
          });
          show.disabled=pending;talk.append(select,show,result);
        }
        pane.append(talk);
      }
      if(held.size){
        const bag=el('div');
        for(const obj of objects.filter(o=>held.has(o.id)))bag.append(el('strong',obj.label),el('p',obj.detail));
        pane.append(fold('Objetos recogidos · '+held.size,bag));
      }
      window.HotelCuaderno?.room({wrap,scene,spots,pane,current,locations,objects,witnesses,held,learnt});
      if(moveFocus)title.focus({preventScroll:true});
    }
    for(const place of locations){
      const b=control(place.name,()=>{stopVoice(state);current=place;record.textContent='';display(true);},'vhour-pin');
      b.dataset.place=place.id;
      pins.push({id:place.id,button:b});spots.append(b);
    }
    scene.append(spots);wrap.append(scene,pane,record);display();
    return {node:wrap,update};
  }
  function caseThreadNode(stage,selectedRole) {
    const thread=stage?.thread;
    if(!thread?.lead)return null;
    const card=el('section',null,'vhour-case-thread');
    card.setAttribute('aria-label','Hilo de la investigación');
    const lead=el('p',thread.lead,'vhour-thread-lead');
    card.append(lead);
    const parts=thread.positions.filter(part=>!['A','B'].includes(selectedRole)||part.role===selectedRole);
    if(parts.length){
      const notes=el('details',null,'vhour-thread-roles');
      notes.append(el('summary',parts.length===1?'Qué compartir desde mi puesto':'Qué aporta cada puesto'));
      const list=el('ul');
      for(const part of parts){
        const item=el('li');
        const task=part.task.replace(/^El puesto [AB] /u,'');
        const text=task.charAt(0).toLocaleUpperCase('es')+task.slice(1);
        item.append(el('strong','Puesto '+part.role+' · '),el('span',text));
        if(part.source)item.append(el('small','Fuente de esta etapa · '+part.source));
        list.append(item);
      }
      notes.append(list);
      card.append(notes);
    }
    return card;
  }
  function mount(node,initial,controller) {
    const state={voice:null,station:controller.station};
    let hour=initial;
    if(initial.inventory?.shift)controller.hotelShift=()=>hour.inventory;
    const main=el('div',null,'vhour-chapter');
    const inventory=window.ExpeditionInventory?.create(controller.inventory, value=>{hour.inventory=value;},controller.caseId);
    let hotel,currentShelf,currentTask,showActivePane,tableTitle;
    const screens=controller.screens||controller.hotelScreens;
    function stageShelf(stage,index){
      const sources=window.ValdemarMesa?.materials?.(controller.caseId,index,controller.sample)||[];
      const displayStage=sources.length?{...stage,materials:[...(stage.materials||[]),...sources]}:stage;
      const shelf=proofShelf(displayStage.materials||[],state,controller.role,controller.caseId);
      illustrateShelf({stage:displayStage,index,caseId:controller.caseId,role:controller.role,shelf,controller,
        renderRecording:item=>recording(item,state)});
      return shelf;
    }
    const refreshHotelBag=initial.hotel&&inventory?window.HotelCuaderno?.bag({node:inventory.node,hotel:initial.hotel,read:()=>hour.inventory?.hotel,visit:controller.visitHotel}):null;
    if(initial.hotel)hotel=hotelMap(initial.hotel,state,initial.inventory,async input=>{
      const result=await controller.inventory(input),snapshot=result.inventory;
      if(snapshot.revision>=(hour.inventory?.revision||0)){
        hour.inventory=snapshot;currentTask?.refreshShift?.(snapshot);hotel.update(snapshot);inventory?.update(snapshot,hour.current);refreshHotelBag?.();
      }
      return result;
    });
    node.classList.add('vhour');
    if(!screens)node.append(main);
    if(hotel)(controller.hotelNode||node).append(hotel.node);
    let hotelThread=null;
    function render(data,feedback='',focus=false) {
      stopVoice(state);
      hour=data;
      hotel?.update(hour.inventory);
      refreshHotelBag?.();
      main.replaceChildren();
      const stages=hour.stages||[],index=hour.current,stage=hour.stage;
      if(hotelThread){hotelThread.remove();hotelThread=null;}
      if(stage&&hotel&&controller.hotelNode){
        hotelThread=caseThreadNode(stage,controller.role);
        if(hotelThread)controller.hotelNode.prepend(hotelThread);
      }
      if(stage)main.dataset.stage=String(index+1);
      else delete main.dataset.stage;
      if(!screens&&!controller.sceneRoute){
        const nav=el('ol',null,'vhour-timeline');nav.setAttribute('aria-label','Recorrido de la investigación');
        nav.tabIndex=0;
        for(const [i,step] of stages.entries()){
          const entry=el('li',null,i<index?'is-done':i===index?'is-current':'');
          if(i===index)entry.setAttribute('aria-current','step');
          const number=el('span',String(i+1).padStart(2,'0'),'vhour-number');
          entry.append(number,el('span',step.place||step.title));nav.append(entry);
        }
        main.append(nav);
      }
      if(inventory && hour.inventory){
        inventory.update(hour.inventory,index);
        if(screens){screens.bag.replaceChildren(inventory.node);inventory.node.open=true;}
        else main.append(inventory.node);
      }
      if(feedback&&!screens){const message=live();message.className='vhour-status vhour-solved';message.textContent=feedback;main.append(message);}
      if(stage) {
        let heading,workbench;
        if(!screens){
          main.append(el('p',(controller.sceneBack?'':'Etapa '+(index+1)+' de '+stages.length+' · ')+stage.minutes+' min orientativos','vhour-kicker'));
          heading=head('h3',controller.sceneBack?'Pruebas de la etapa':stage.title);
          if(!controller.present){
            main.append(heading);
            if(!hotelThread){
              const thread=caseThreadNode(stage,controller.role);
              if(thread)main.append(thread);
            }
          }
          if(!controller.present&&stage.brief&&stage.brief!==stage.task)main.append(el('p',stage.brief,'vhour-lead'));
          if(hotel && controller.visitHotel && !controller.sceneBack)main.append(control(index===3?'Volver a interrogar a los huéspedes':'Explorar la recepción',controller.visitHotel,'vhour-visit'));
          workbench=el('div',null,'vhour-workbench');
          workbench.dataset.stage=String(index+1);
        }
        const shelf=stageShelf(stage,index);
        const instrument=stage.instrument;
        const makeTool=instrument && window.ValdemarTalleres?.[instrument.id];
        if(typeof makeTool==='function') {
          const tool=makeTool(instrument.data);
          const title=tool?.querySelector?.('h2,h3,h4,h5,h6')?.textContent || tool?.getAttribute?.('aria-label');
          if(title) {
            const drawer=el('details',null,'vhour-instrument');
            drawer.open=window.matchMedia?.('(min-width: 64rem)').matches ?? true;
            drawer.append(el('summary',title),tool);
            shelf.append(drawer);
          } else if(tool)shelf.append(tool);
        }
        const task=decision({...stage,score:hour.score},index,controller,(next,note)=>{controller.change(next);render(next,note,true);});
        currentShelf=shelf;currentTask=task;
        if(controller.station){
          const cards=()=>Array.from(shelf.querySelectorAll('.vhour-material')).filter(card=>!card.hidden);
          const inspect=(card)=>{
            card.open=true;
            const label=card.querySelector('summary');
            label.focus({preventScroll:true});label.scrollIntoView({block:'start'});
          };
          const first=control('Abrir mi primera prueba',()=>{
            const card=cards()[0];if(card)inspect(card);
          },'vd-primary');
          main.append(first);
          for(const card of shelf.querySelectorAll('.vhour-material')){
            const next=control('Continuar',()=>{
              const list=cards(),target=list[list.indexOf(card)+1];
              if(target)inspect(target);
              else{const title=task.querySelector('h4');title.tabIndex=-1;title.focus();title.scrollIntoView({block:'start'});}
            },'vd-station-next');
            card.addEventListener('toggle',()=>{
              if(card.open){next.textContent=cards().at(-1)===card?'Responder a la hipótesis':'Abrir la siguiente prueba';}
            });
            card.append(next);
          }
        }
        if(workbench)workbench.append(shelf,task);
        if(screens){
          shelf.dataset.readingTable='true';
          const group='documentos-etapa-'+(++readingGroup);
          for(const card of shelf.querySelectorAll('.vhour-material'))card.setAttribute('name',group);
          const first=[...shelf.querySelectorAll('.vhour-material')].find(card=>!card.hidden);
          if(first)first.open=true;
          const evidenceGuide=el('p',stage.relay
            ? (controller.role===stage.relay.reporter?'En Resolver te toca enviar una pista.':'En Resolver te toca cerrar la prueba con la pista de tu pareja.')+' Cada uno ve su propio expediente. Hablad sin enseñaros las pantallas.'
            :'En Evidencias puedes volver a consultar todas las pistas que has reunido para esta prueba. Compara sus detalles antes de responder.');
          const evidenceNodes=[head('h2',stage.title),evidenceGuide,el('p',stage.task,controller.screens?'case-consigna':'hotel-consigna'),shelf];
          if(controller.screens&&stage.brief&&stage.brief!==stage.task)evidenceNodes.push(fold('Leer el encargo',el('p',stage.brief)));
          if(initial.hotel&&index===3&&controller.visitHotel)evidenceNodes.push(control('Volver a entrevistar a los testigos',controller.visitHotel,'vd-link'));
          if(feedback){const message=live();message.className='vhour-status vhour-solved';message.textContent=feedback;evidenceNodes.push(message);}
          screens.reading.replaceChildren(...evidenceNodes);
          screens.problem.replaceChildren(head('h2',stage.title),task);

        }else if(controller.present){
          shelf.dataset.readingTable='true';
          const table=el('section',null,'vhour-case-table');
          tableTitle=head('h2',stage.title||stage.place);
          const header=el('header',null,'vhour-table-head');
          const tabs=el('div',null,'vhour-table-switch');
          tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Mesa de investigación');
          const read=control('Examinar evidencias',()=>showActivePane('evidence'));
          const solve=control('Resolver la prueba',()=>showActivePane('decision'));
          const brief=stage.brief&&stage.brief!==stage.task?el('details',null,'vhour-brief'):null;
          if(brief)brief.append(el('summary','Leer el encargo'),el('p',stage.brief));
          header.append(tableTitle,tabs);tabs.append(read,solve);
          table.append(header);
          const thread=caseThreadNode(stage,controller.role);
          if(thread)table.append(thread);
          table.append(workbench);if(brief)table.append(brief);
          showActivePane=kind=>{
            const resolving=kind==='decision';
            shelf.hidden=resolving;task.hidden=!resolving;
            pressed(read,!resolving);pressed(solve,resolving);
          };
          const group='documentos-etapa-'+(++readingGroup);
          for(const card of shelf.querySelectorAll('.vhour-material'))card.setAttribute('name',group);
          const first=[...shelf.querySelectorAll('.vhour-material')].find(card=>!card.hidden);
          if(first)first.open=true;
          showActivePane(first?'evidence':'decision');controller.present(table);
        }else main.append(workbench);
        if(focus&&!screens){const target=controller.present?tableTitle:heading;target.focus({preventScroll:true});target.scrollIntoView?.({block:'start',behavior:'instant'});}
      } else {
        currentShelf=null;currentTask=null;showActivePane=null;tableTitle=null;controller.present?.(null);
        if(screens){screens.reading.replaceChildren(head('h2',initial.hotel?'Evidencias del hotel':'Evidencias de la aventura'));screens.problem.replaceChildren();}
        else{
          const heading=head('h3','Investigación completada');
          main.append(heading,control('Ir a la resolución',controller.finish,'vd-primary'));
          if(focus)heading.focus({preventScroll:true});
        }
      }
      const notes=hour.journal||[];
      if(notes.length) {
        const box=el('div',null,'vhour-journal');
        for(const note of notes){
          const shelf=stageShelf(note,note.index);
          box.append(fold(note.title,el('p',note.success||note.brief,'vhour-clipping'),shelf));
        }
        (screens?.reading||main).append(fold('Cuaderno de etapas resueltas · '+notes.length,box));
      }
      controller.onScene?.(hour,main);
    }
    render(hour);
    function focusStage(){
      const heading=tableTitle||screens?.reading.querySelector('h2')||main.querySelector('h3');
      if(!heading)return;
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start',behavior:'instant'});
    }
    return {
      update:next=>render(next),
      receiveFinding(next){
        if(hour.current!==next.current||!currentTask?.receiveFinding||!next.stage?.relay?.finding)return false;
        // Do not discard the receiver's draft or interrupt a recording when the message arrives.
        hour.reportStep=next.reportStep;
        hour.stage.relay=next.stage.relay;
        currentTask.receiveFinding(next.stage.relay);
        return true;
      },
      updateScore(score){
        if(!score||hour.score?.key!==score.key||hour.score.errors>score.errors)return;
        hour.score=score;currentTask?.updateScore?.(score);
      },
      updateInventory:value=>{hour.inventory=value;currentTask?.refreshShift?.(value);hotel?.update(value);inventory?.update(value,hour.current);refreshHotelBag?.();},
      pause:()=>stopVoice(state),
      focusStage,
      open(kind,id){
        if(kind==='journal'){
          const journal=(screens?.reading||main).querySelector('.vhour-journal'),entry=(hour.journal||[]).findIndex(note=>note.index===id);
          const chapter=journal?.children[entry];
          if(chapter){journal.parentElement.open=true;chapter.open=true;controller.sceneBack?.(chapter);const title=chapter.querySelector('summary');title.focus({preventScroll:true});title.scrollIntoView({block:'center'});return;}
        }
        if(kind==='bag'&&inventory&&hour.inventory){inventory.openBag();controller.sceneBack?.(inventory.node);return;}
        if(!hour.stage){controller.finish();return;}
        if(kind==='inspect'){
          if(inventory?.startExploring()){controller.sceneBack?.(inventory.node);return;}
          if(inventory&&hour.inventory){inventory.openBag();controller.sceneBack?.(inventory.node);return;}
        }
        const allCards=[...(currentShelf?.querySelectorAll('.vhour-material')||[])];
        if(kind==='material'&&screens&&currentShelf&&!controller.role&&
            !['A','B'].includes(shelfModes.get(currentShelf))&&allCards.some(card=>card.dataset.material===String(id)&&card.hidden)){
          shelfFilters.get(currentShelf)?.('');
        }
        const cards=allCards.filter(card=>!card.hidden);
        const card=kind==='material'?cards.find(item=>item.dataset.material===String(id)):kind==='evidence'?(cards.find(item=>item.open)||cards[0]):null;
        if(card){showActivePane?.('evidence');card.open=true;controller.sceneBack?.(card);const title=card.querySelector('summary');title.focus({preventScroll:true});title.scrollIntoView({block:'start'});return;}
        if(kind==='decision'){
          showActivePane?.('decision');
          const heading=currentTask?.querySelector('h4');
          if(heading){controller.sceneBack?.(heading.parentElement);heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:'center'});return;}
        }
        focusStage();
      },
      enter(){
        if(!hour.stage){controller.finish();return;}
        if(!inventory?.startExploring())focusStage();
      }
    };
  }
  window.ValdemarHour={mount,proofShelf,decision,stopVoice,filterByRole,caseThreadNode};
})();
