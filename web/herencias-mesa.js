(() => {
  'use strict';
  function el(tag,cls,text) {
    const e=document.createElement(tag);
    if(cls)e.className=cls;
    if(text!==undefined)e.textContent=text;
    return e;
  }
  function btn(label,run) {
    const e=el('button','hc-btn',label);
    e.type='button';e.addEventListener('click',run);return e;
  }
  function status() {
    const e=el('p','hc-status');e.setAttribute('role','status');return e;
  }
  function lead(box,name,tip) {box.append(el('h6','',name),el('p','hc-instruction',tip));}
  function source(lines) {
    const e=el('details','hc-source');
    e.append(el('summary','','Consultar el original'));
    lines.forEach(line=>e.append(el('p','',line)));return e;
  }
  function rowsOf(lines) {return lines.filter(l=>l.includes('|')).map(l=>l.split('|').map(v=>v.trim()));}
  function mark(b,on){b.setAttribute('aria-pressed',String(on));}
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function kitchen(box,lines) {
    const [axis]=rowsOf(lines);
    if(axis?.length!==5||!axis[1].match(/cocina/i)||!axis[3].match(/cocina/i))return false;
    const ends=[axis[0].split('·').at(-1).trim(),axis[4].split('·')[0].trim()];
    lead(box,'Maqueta de las dos cocinas','Sitúate en una cocina y cambia de punto de vista. Observa a qué exterior corresponde la ventana y qué superficie tendrías delante al fregar.');
    const map=el('div','hc-floor'),controls=el('div','hc-tools'),readout=status(),compass=el('p','hc-compass','Oeste ← · Norte ↑ · → Este');
    let room=0,mirror=false;
    const rooms=[],views=[];
    function redraw() {
      rooms.forEach((b,i)=>mark(b,i===room));views.forEach((b,i)=>mark(b,i===Number(mirror)));
      readout.textContent=axis[room?3:1]+' · '+(room?'Este':'Oeste')+' · '+(mirror?'Desde la pila, el espejo refleja la ventana que da a ':'Desde el alféizar, la ventana da a ')+ends[room]+'.';
      map.dataset.room=String(room);
    }
    axis.forEach((slot,i)=>{
      if(i===1||i===3){
        const pos=i===1?0:1, b=btn(slot,()=>{room=pos;redraw();});
        rooms.push(b);map.append(b);
      }else map.append(el('span','hc-room',slot));
    });
    ['Mirar desde el alféizar','Mirar desde la pila'].forEach((name,i)=>{
      const b=btn(name,()=>{mirror=Boolean(i);redraw();});views.push(b);controls.append(b);
    });
    box.append(compass,map,controls,readout);redraw();return true;
  }
  function tracing(box,lines) {
    const [, ...pages]=rowsOf(lines),original=lines.find(l=>l.includes('se lee '))?.match(/se lee\s+([A-ZÁÉÍÓÚÑ]{2,})/)?.[1];
    if(!original||!pages.length||pages.some(row=>row.length!==3))return false;
    lead(box,'Calco del marco','Escoge una hoja y compara sus detalles con la chapa original. Si la hoja tiene letras, puedes leerlas en sentido contrario.');
    const holder=el('div','hc-tools'),panel=el('div','hc-tracing'),note=status(),buttons=[];
    let active=0,reverse=false;
    const flip=btn('Invertir la lectura',()=>{reverse=!reverse;paint();});
    function paint(){
      const [name,sketch,handle]=pages[active];
      const letters=sketch.match(/\b([A-ZÁÉÍÓÚÑ]{2,})\b/)?.[1];
      buttons.forEach((b,i)=>mark(b,i===active));
      panel.replaceChildren(el('small','','Hoja '+name),el('p','',sketch),el('p','',handle));
      if(letters){
        const strip=el('div','hc-letters');
        const shown=reverse?[...letters].reverse():[...letters];
        shown.forEach(c=>strip.append(el('span','',c)));panel.append(strip);
        note.textContent='Lectura '+(reverse?'en sentido contrario':'del dibujo')+' · '+shown.join('')+'. Inscripción de la chapa · '+original+'.';
      }else note.textContent='La hoja no incluye una inscripción para invertir.';
      flip.disabled=!letters;mark(flip,reverse&&!!letters);
    }
    pages.forEach(([name],i)=>{const b=btn('Hoja '+name,()=>{active=i;reverse=false;paint();});buttons.push(b);holder.append(b);});
    box.append(holder,panel,flip,note);paint();return true;
  }
  const clock=minute=>String(Math.floor(minute/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0');
  const minutes=t=>{const [h,m]=t.split(':').map(Number);return h*60+m;};
  function porter(box,lines) {
    const rows=rowsOf(lines);
    const notices=rows.map(([place,start,notice])=>{
      const begin=start?.match(/miércoles\s+(\d\d?:\d\d)/i),until=notice?.match(/hasta\s+(?:las?\s+)?(\d\d?:\d\d)/i);
      if(!begin||!notice)return null;
      return {place,start:minutes(begin[1]),end:until?minutes(until[1]):null,notice};
    });
    if(!notices.length||notices.includes(null))return false;
    lead(box,'Reloj de portería','Pon el reloj a la hora que figura en la entrega. Observa qué avisos estaban vigentes cuando la bolsa atravesó la casa.');
    const label=el('label','hc-time'),input=el('input');
    const precise=el('label','hc-time'),time=el('input','hc-dial');
    time.type='time';time.step='60';
    input.type='range';input.min='0';input.max='1439';input.step='1';input.value=String(Math.min(...notices.map(row=>row.start)));
    const controls=el('div','hc-time-controls');
    const prev=btn('− 1 min',()=>adjust(-1)),next=btn('+ 1 min',()=>adjust(1));
    const board=el('div','hc-notices'),summary=status();
    function adjust(delta){input.value=String(Math.max(0,Math.min(1439,Number(input.value)+delta)));show();}
    function show(){
      const point=Number(input.value);input.setAttribute('aria-valuetext',clock(point)+' del miércoles');
      time.value=clock(point);prev.disabled=point===0;next.disabled=point===1439;board.replaceChildren();
      let active=0;
      notices.forEach(n=>{
        const state= point<n.start?'Pendiente':n.end!==null&&point>=n.end?'Intervalo terminado':'Aviso vigente';
        const card=el('article','hc-notice');card.dataset.phase=point<n.start?'before':n.end!==null&&point>=n.end?'after':'during';
        if(card.dataset.phase==='during')active++;
        card.append(el('small','',state),el('strong','',n.place),el('p','',clock(n.start)+' · '+n.notice));board.append(card);
      });
      summary.textContent=clock(point)+' · '+active+(active===1?' aviso vigente.':' avisos vigentes.');
    }
    time.addEventListener('change',()=>{if(time.value){input.value=String(minutes(time.value));}show();});
    precise.append(el('span','','Hora del miércoles'),time);
    label.append(el('span','','Recorrer el día'),input);controls.append(prev,next);
    box.append(precise,label,controls,board,summary);input.addEventListener('input',show);show();return true;
  }
  function terminals(box,lines) {
    const entries=lines.map(line=>[...line.matchAll(/\[(\d+)\s*:\s*([^\]]+)\]/g)].map(m=>({label:m[1],seal:m[2].trim()}))).filter(row=>row.length);
    if(entries.length!==2||entries.some(row=>row.length!==2))return false;
    lead(box,'Frotado de la caja de bornes','Pasa el grafito sobre cada borne para obtener la impronta de su sello. Comunica los números que comparten el grabado del pulsador.');
    const board=el('div','hc-terminals'),note=status();
    entries.flat().forEach(({label,seal})=>{
      let rubbed=false;
      const b=btn('',()=>{rubbed=!rubbed;paint();note.textContent=rubbed?'Borne '+label+' · impronta de '+seal+'.':'Se ha levantado el calco del borne '+label+'.';});
      function paint(){
        mark(b,rubbed);b.replaceChildren(el('small','','Borne '+label));
        if(rubbed){
          const glyph=el('span','hc-stamp',norm(seal)==='sol'?'☀':norm(seal)==='luna'?'☾':'●');
          glyph.setAttribute('aria-hidden','true');b.append(glyph,el('strong','',seal));
        }else b.append(el('span','hc-rub','Frotar'));
      }
      board.append(b);paint();
    });
    box.append(board,note);return true;
  }
  function wall(box,lines) {
    const reports=lines.filter(l=>/^\s*[•*-]/.test(l)).map(l=>l.replace(/^\s*[•*-]\s*/,''));
    const vocabulary=['taladro','papel','cerco','rodapié','clavo'];
    const points=vocabulary.filter(word=>reports.some(r=>norm(r).includes(norm(word))));
    if(reports.length<2||points.length<3)return false;
    lead(box,'Cata de uniones','Elige dos elementos de la pared. La lupa muestra las observaciones donde aparecen juntos. Lee cuál atraviesa, recubre o remata contra el otro.');
    const controls=el('div','hc-tools'),focus=el('div','hc-crossing'),note=status(),buttons=[],selected=[];
    function examine(){
      buttons.forEach((b,i)=>{mark(b,selected.includes(i));b.disabled=selected.length===2&&!selected.includes(i);});
      focus.replaceChildren();
      if(!selected.length){note.textContent='Elige el primer elemento.';return;}
      const matches=reports.filter(text=>selected.every(i=>norm(text).includes(norm(points[i]))));
      note.textContent=matches.length===0?'El parte no menciona juntos estos dos elementos.':matches.length+' '+(matches.length===1?'observación de la cata.':'observaciones de la cata.');
      for(const match of matches){
        const p=el('p','hc-cut');
        for(const token of match.split(/(\s+|(?=[.,;:])|(?<=[.,;:]))/)){
          if(!token)continue;
          const part=selected.some(i=>norm(token)===norm(points[i]))?el('mark','',token):el('span','',token);
          p.append(part);
        }
        focus.append(p);
      }
    }
    points.forEach((name,i)=>{
      const b=btn(name,()=>{const n=selected.indexOf(i);if(n>=0)selected.splice(n,1);else selected.push(i);examine();});
      buttons.push(b);controls.append(b);
    });
    box.append(controls,focus,note);examine();return true;
  }
  function circuitRecord(box,lines) {
    const original=lines.find(l=>/^INSTALACIÓN\s*·/i.test(l));
    if(!original)return false;
    lead(box,'Papel carbón de recepción','Reconstruye las marcas que os comuniquen del parte. Coloca cada señal bajo su portal y en la fila del ensayo correspondiente.');
    const bench=el('table','hc-carbon'),head=el('thead'),headRow=el('tr'),tbody=el('tbody'),note=status();
    ['Ensayo','Este','Oeste'].forEach(name=>{const th=el('th','',name);th.scope='col';headRow.append(th);});
    head.append(headRow);bench.append(head,tbody);
    const active=[[false,false],[false,false]];
    function update(){
      const used=active.map(r=>r.some(Boolean)),together=active.some(r=>r.every(Boolean));
      note.textContent=together?'En tu reconstrucción, los dos portales tienen marca en una misma fila.':used.every(Boolean)?'En tu reconstrucción aparecen dos filas marcadas.':used.some(Boolean)?'En tu reconstrucción hay una fila con una sola señal.':'Calco sin marcas.';
    }
    for(let t=0;t<2;t++){
      const tr=el('tr');const heading=el('th','','Ensayo '+(t+1));heading.scope='row';tr.append(heading);
      for(let side=0;side<2;side++){
        const td=el('td');
        const b=btn('Sin marca',()=>{active[t][side]=!active[t][side];mark(b,active[t][side]);b.textContent=active[t][side]?'✓ Marca':'Sin marca';update();});
        b.setAttribute('aria-label','Marcar ensayo '+(t+1)+' · portal '+(side?'oeste':'este'));mark(b,false);td.append(b);tr.append(td);
      }
      tbody.append(tr);
    }
    const annexes=lines.filter(l=>l.includes('·')&&l!==original);
    for(const annex of annexes){
      const record=el('details','hc-source'), pos=annex.indexOf('·');
      record.append(el('summary','',annex.slice(0,pos).trim()),el('p','',annex.slice(pos+1).trim()));
      box.append(record);
    }
    box.append(el('p','hc-record',original),bench,note);update();return true;
  }
  const desks=[{sol:kitchen,muesca:tracing},{horas:porter},{caja:terminals},{corte:wall},{ficha:circuitRecord}];
  window.HerenciasValdemar={
    material({caseId,index,item,body,lines}) {
      if(Number(caseId)!==9)return false;
      const desk=desks[index]?.[item.id];if(typeof desk!=='function')return false;
      const box=el('section','hc-bench');
      if(!desk(box,lines))return false;
      box.append(source(lines));body.append(box);return true;
    }
  };
})();
