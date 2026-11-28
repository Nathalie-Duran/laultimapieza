(() => {
  'use strict';
  function el(tag,cls,text) {
    const e=document.createElement(tag);
    if(cls)e.className=cls;
    if(text!==undefined)e.textContent=text;
    return e;
  }
  function button(label,run){
    const b=el('button','bq-button',label);b.type='button';b.addEventListener('click',run);return b;
  }
  function press(b,on){b.setAttribute('aria-pressed',String(on));}
  function status(){const e=el('p','bq-status');e.setAttribute('role','status');return e;}
  function lead(box,title,prompt){box.append(el('h6','',title),el('p','bq-prompt',prompt));}
  function field(caption,control){const label=el('label','bq-field');label.append(el('span','',caption),control);return label;}
  function source(lines){
    const d=el('details','bq-original');d.append(el('summary','','Consultar la fuente completa'));
    lines.forEach(l=>d.append(el('p','',l)));return d;
  }
  const table=lines=>lines.filter(l=>l.includes('|')).map(l=>l.split('|').map(s=>s.trim()));
  const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const minutes=time=>Number(time.slice(0,2))*60 + Number(time.slice(3,5));
  const clock=m=>{const n=(m%1440+1440)%1440;return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');};
  function sealCase(box,lines){
    const views=lines.filter(l=>l.includes(' · ')).map(l=>{const [name,...text]=l.split(' · ');return [name,text.join(' · ')];});
    if(!views.some(([,text])=>/rosa de seis hojas/i.test(text)))return false;
    lead(box,'Inspección del envío','Examina el envoltorio, la impresión del cuño y el resguardo. En la vista del sello puedes señalar cada hoja del tallo para llevar la cuenta.');
    const tools=el('div','bq-tools'),study=el('figure','bq-stamp-study'),note=status(),selected=new Set(),tabs=[];
    function inspect(index){
      tabs.forEach((b,i)=>press(b,i===index));
      const [name,text]=views[index];study.replaceChildren();note.textContent='';
      if(/rosa de seis hojas/i.test(text)){
        const plant=el('div','bq-rose');
        plant.setAttribute('role','group');plant.setAttribute('aria-label','Cuño de rosa con seis hojas en el tallo');
        const flower=el('span','bq-blossom');flower.setAttribute('aria-hidden','true');plant.append(flower);
        for(let i=0;i<6;i++){
          const side=i%2?'derecha':'izquierda',tier=['superior','central','inferior'][Math.floor(i/2)];
          const leaf=button('',()=>{
            if(selected.has(i))selected.delete(i);else selected.add(i);
            press(leaf,selected.has(i));leaf.textContent=selected.has(i)?'✓':'';
            note.textContent=selected.size+(selected.size===1?' hoja señalada.':' hojas señaladas.');
          });
          leaf.className='bq-leaf';leaf.dataset.side=side;leaf.style.top=(38+Math.floor(i/2)*17)+'%';
          leaf.setAttribute('aria-label','Hoja '+tier+' '+side);press(leaf,selected.has(i));
          leaf.textContent=selected.has(i)?'✓':'';plant.append(leaf);
        }
        study.append(plant);
      }else{
        const shape=el('div',/resguardo/i.test(name)?'bq-torn-stub':'bq-parcel');
        shape.setAttribute('aria-hidden','true');study.append(shape);
      }
      study.append(el('figcaption','',text));
    }
    views.forEach(([name],i)=>{const b=button(name,()=>inspect(i));tabs.push(b);tools.append(b);});
    box.append(tools,study,note);inspect(0);return true;
  }
  function timecode(box,lines){
    const [, ...rows]=table(lines);
    if(rows.length<2||rows.some(r=>r.length!==3||!/^\d{2}:\d{2}$/.test(r[1])))return false;
    lead(box,'Montaje de las tres cámaras','Anota la hora oficial de la señal y qué marcaba cada cámara al oírla. La mesa ordenará únicamente los fotogramas que hayas sincronizado.');
    const reference=el('input'),inputs=[],rack=el('div','bq-rack'),timeline=el('ol','bq-timeline'),message=status();
    reference.type='time';reference.step='60';reference.addEventListener('change',draw);
    for(const [site,stamp,gesture] of rows){
      const card=el('article','bq-monitor'),cal=el('input');
      cal.type='time';cal.step='60';cal.addEventListener('change',draw);inputs.push(cal);
      card.append(el('strong','',site),el('span','bq-timecode',stamp),el('p','',gesture),field('Lectura de la cámara al sonar la señal',cal));
      rack.append(card);
    }
    function draw(){
      timeline.replaceChildren();
      if(!reference.value){message.textContent='Falta la hora oficial de referencia.';return;}
      const sync=[];
      rows.forEach(([site,stamp,gesture],i)=>{
        if(!inputs[i].value)return;
        let delta=minutes(stamp)-minutes(inputs[i].value);
        if(delta>720)delta-=1440;
        if(delta< -720)delta+=1440;
        sync.push({site,gesture,at:minutes(reference.value)+delta});
      });
      sync.sort((a,b)=>a.at-b.at);
      sync.forEach(({site,gesture,at})=>{
        const li=el('li');li.append(el('strong','',clock(at)+' · '+site),el('span','',gesture));timeline.append(li);
      });
      message.textContent=sync.length+' de '+rows.length+' cámaras sincronizadas con la señal que has introducido.';
    }
    timeline.setAttribute('aria-label','Cronología con horas oficiales');
    box.append(field('Hora oficial de la señal',reference),rack,message,timeline);draw();return true;
  }
  function notebook(box,lines){
    const line=lines.find(l=>l.includes('PÁGINA IZQUIERDA:')&&l.includes('PÁGINA DERECHA:'));
    const evidence=lines.find(l=>l.includes('almíbar')&&l.includes('harina'));
    if(!line||!evidence)return false;
    const halves=line.split('|').map(x=>x.split(':')[1]?.replace(/\.$/,'').trim().split(/\s+/));
    if(halves.length!==2||halves.some(h=>h?.length!==3))return false;
    const marks=[];
    for(const sentence of evidence.split(/[.;]/)){
      const kind=sentence.includes('almíbar')?'almíbar':sentence.includes('harina')?'harina':'';
      if(kind)for(const m of sentence.matchAll(/\b([A-Z])-((?:arriba|centro|abajo))\b/gi))marks.push({column:m[1].toUpperCase(),height:m[2].toLowerCase(),kind});
    }
    if(!marks.length)return false;
    lead(box,'Prensa del recetario','Coloca un papel limpio sobre una de las páginas y cierra el cuaderno. Compara la altura y el lado de las huellas que recibe con el inventario de papeles.');
    let right=true,closed=false;
    const holder=el('div','bq-tools'),spread=el('div','bq-spread'),result=status(),places=[];
    ['Papel en la izquierda','Papel en la derecha'].forEach((name,i)=>{
      const b=button(name,()=>{right=Boolean(i);closed=false;draw();});places.push(b);holder.append(b);
    });
    const fold=button('Cerrar el cuaderno',()=>{closed=!closed;draw();});
    function draw(){
      spread.replaceChildren();places.forEach((b,i)=>press(b,i===Number(right)));
      const transfer=[];
      const target=Number(right), donor=1-target;
      for(const mark of marks){
        const index=halves[donor].indexOf(mark.column);
        if(index>=0)transfer.push({...mark,column:halves[target][2-index]});
      }
      halves.forEach((columns,page)=>{
        const paper=el('div','bq-paper'),grid=el('div','bq-stains');
        paper.append(el('strong','',page?'Página derecha':'Página izquierda'));
        if(page===target)paper.append(el('small','',closed?'Papel después del cierre':'Papel limpio, listo para cerrar'));
        const shown=page===target ? (closed?transfer:[]) : marks.filter(m=>columns.includes(m.column));
        for(const h of ['arriba','centro','abajo'])for(const column of columns){
          const found=shown.find(m=>m.column===column&&m.height===h);
          const cell=el('div','bq-cell');cell.dataset.stain=found?.kind||'';
          cell.append(el('small','',column+' · '+h),el('span','',found?.kind||'—'));grid.append(cell);
        }
        paper.append(grid);spread.append(paper);
      });
      fold.textContent=closed?'Ensayar con papel limpio':'Cerrar el cuaderno';
      result.textContent=closed?'Impresión en el papel: '+transfer.map(m=>m.kind+' '+m.column+'-'+m.height).join(' · ')+'.':'Cuaderno abierto.';
    }
    box.append(holder,spread,fold,result);draw();return true;
  }
  function glyph(type,description) {
    const token=el('div','bq-glyph');token.setAttribute('aria-hidden','true');
    const text=plain(description);
    let sign='';
    if(type===0 && /hueco|cierra la o/.test(text))sign=text.includes('hueco')?'open':'closed';
    if(type===1 && /al momento|terminar|al acabar/.test(text))sign=/terminar|al acabar/.test(text)?'late':'now';
    if(type===2 && /dos|una presion|un solo/.test(text))sign=text.includes('dos')?'double':'single';
    token.dataset.trace=sign;token.textContent=type===1?(sign==='late'?'ı  →  t':'t'):sign?'':'—';
    return token;
  }
  function inkSamples(box,lines){
    const [head,...rows]=table(lines);
    if(head?.length!==4||rows.length<2||rows.some(r=>r.length!==4))return false;
    lead(box,'Muestrario de plumas','Elige un gesto para examinarlo en las cuatro muestras firmadas. La o, la barra y el punto están representados a partir de la descripción del muestrario.');
    const rail=el('div','bq-tools'),views=el('div','bq-signatures'),tabs=[];
    function draw(n){
      tabs.forEach((b,i)=>press(b,i===n));views.replaceChildren();
      for(const row of rows){
        const card=el('article','bq-ink');
        card.append(el('strong','',row[0]),glyph(n,row[n+1]),el('p','',row[n+1]));views.append(card);
      }
    }
    head.slice(1).forEach((name,i)=>{const b=button(name,()=>draw(i));tabs.push(b);rail.append(b);});
    box.append(rail,views);draw(0);return true;
  }
  function magnifier(box,lines){
    const records=lines.map(l=>l.match(/^([A-ZÁÉÍÓÚÑ]+):\s*(.*)$/u)).filter(Boolean);
    if(records.length!==2)return false;
    const rows=records.map(m=>[m[1],m[2].split(/(?<=[.!?])\s+/)]);
    lead(box,'Lupa sobre el renglón','Recorre las ampliaciones de cada carta. Conserva a la vista un detalle de cada una para describirlos a quien custodia las firmas.');
    const display=el('div','bq-spread');
    for(const [name,observations] of rows){
      const sheet=el('section','bq-slide'),paper=el('blockquote','bq-observation'),count=el('small'),tools=el('div','bq-tools');
      let pos=0;
      const back=button('Anterior',()=>{pos--;draw();}),next=button('Siguiente',()=>{pos++;draw();});
      back.setAttribute('aria-label','Detalle anterior de '+name);next.setAttribute('aria-label','Detalle siguiente de '+name);
      paper.setAttribute('aria-live','polite');
      function draw(){paper.textContent=observations[pos];count.textContent='Ampliación '+(pos+1)+' de '+observations.length;back.disabled=!pos;next.disabled=pos===observations.length-1;}
      tools.append(back,next);sheet.append(el('strong','',name),count,paper,tools);display.append(sheet);draw();
    }
    box.append(display);return true;
  }
  function diningRoom(box,lines) {
    const walls=lines.filter(l=>l.includes('puestos')&&l.includes('|')).map(l=>({name:l.split(':')[0],seats:l.split(':')[1]?.match(/\d+/g)}));
    if(walls.length!==2||walls.some(w=>w.seats?.length!==3))return false;
    lead(box,'Maqueta del salón','Escoge una carta y colócala sobre el plano. Gira la maqueta para mirar desde la otra puerta. Los números permanecen unidos a los puestos.');
    const windowPosition=lines.join(' ').match(/(?:ventanal|masía)[^.]*?puestos\s+(\d+)\s+y\s+(\d+)/i);
    const windowSide=windowPosition ? walls[0].seats.indexOf(windowPosition[1]) : -1;
    const papers=['Avellana','Granate'],slots=['',''],selectors=[],tools=el('div','bq-tools'),room=el('div','bq-dining'),message=status();
    let active=0,turned=false;
    papers.forEach((name,i)=>{const b=button(name,()=>{active=i;draw();});selectors.push(b);tools.append(b);});
    const spin=button('Girar el plano',()=>{turned=!turned;draw();});
    const lift=button('Retirar la carta elegida',()=>{slots[active]='';draw();});
    function draw(focusSeat){
      room.replaceChildren();selectors.forEach((b,i)=>press(b,i===active));press(spin,turned);lift.disabled=!slots[active];
      let toFocus;
      const order=turned?walls.slice().reverse():walls;
      if(windowSide===0||windowSide===2){
        const windowAtLeft=(windowSide===0)!==turned;
        const landmark=el('strong','bq-window',windowAtLeft?'← Ventanal de la masía':'Ventanal de la masía →');
        landmark.style.textAlign=windowAtLeft?'start':'end';room.append(landmark);
      }
      for(const wall of order){
        const strip=el('div','bq-wall');room.append(el('small','bq-wall-label',wall.name),strip);
        const seats=turned?wall.seats.slice().reverse():wall.seats;
        for(const seat of seats){
          const recipient=slots.indexOf(seat),b=button('',()=>{
            if(recipient>=0&&recipient!==active){message.textContent='Ese puesto ya tiene la otra carta. Retírala para dejarlo libre.';return;}
            slots[active]=seat;draw(seat);
          });
          b.append(el('strong','','Puesto '+seat),el('span','',recipient<0?'Libre':papers[recipient]));
          b.dataset.card=recipient<0?'':papers[recipient];
          strip.append(b);if(seat===focusSeat)toFocus=b;
        }
      }
      if(toFocus)toFocus.focus();
      message.textContent=(turned?'Vista desde la otra puerta. ':'Plano del personal. ')+papers.map((name,i)=>name+' · '+(slots[i]?'puesto '+slots[i]:'sin colocar')).join('. ')+'.';
    }
    tools.append(spin,lift);box.append(tools,room,message);draw();return true;
  }
  function toastDesk(box,lines){
    const notes=[];
    for(const line of lines){
      const m=line.match(/^([\p{Lu}\s]+)\s+·\s*(.*)$/u);
      if(m)notes.push({name:m[1].trim(),text:m[2]});
      else if(notes.length)notes.at(-1).text+='\n'+line;
    }
    if(notes.length<2)return false;
    lead(box,'Preparar el brindis','Escoge un pasaje de la hoja de trabajo y anota lo que hay que contrastar con el fotógrafo. Cada asunto tiene su propia ficha de ensayo.');
    const tools=el('div','bq-tools'),stage=el('div','bq-caption'),tabs=[],reminders=notes.map(()=>''),prompt=status();
    let active=0;
    function draw(i){
      active=i;stage.replaceChildren();tabs.forEach((b,j)=>press(b,i===j));
      const text=el('p','bq-verbatim',notes[i].text),input=el('textarea');
      input.rows=2;input.maxLength=300;input.value=reminders[i];
      input.addEventListener('input',()=>{reminders[i]=input.value;prompt.textContent='';});
      const read=button('Ver el pie de foto',()=>{
        const claim=reminders[active].trim();
        if(!claim){prompt.textContent='Escribe primero el pie de foto que quieres contrastar.';input.focus();return;}
        prompt.textContent='Para leer en el brindis · «'+claim+'»';
      });
      stage.append(text,field('Pie de foto provisional',input),read);prompt.textContent='';
    }
    notes.forEach((n,i)=>{const b=button(n.name,()=>draw(i));tabs.push(b);tools.append(b);});
    box.append(tools,stage,prompt);draw(0);return true;
  }
  const desks=[{camaras:timecode,'anexo-visual':sealCase},{espejo:notebook},{muestras:inkSamples,lupa:magnifier},{puestos:diningRoom},{orden:toastDesk}];
  window.BanqueteValdemar={
    material({body,lines,item,index,caseId}){
      if(Number(caseId)!==10)return false;
      const render=desks[index]?.[item.id];if(typeof render!=='function')return false;
      const box=el('section','bq-bench');
      if(!render(box,lines))return false;
      box.append(source(lines));body.append(box);return true;
    }
  };
})();
