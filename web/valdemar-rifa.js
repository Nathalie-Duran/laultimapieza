(() => {
  'use strict';
  const names=['peonza','golondrina','ancla','caracol','llave','liebre','molino','botón','uva','lazo','farol','nube','azulejo','pera','bota','faro'];
  const pieces=['alfil','caballo','torre','peón'];
  const el=(tag,cls,txt)=>{
    const node=document.createElement(tag);if(cls)node.className='rifa-'+cls;if(txt)node.textContent=txt;return node;
  };
  function btn(cls,txt,action){const node=el('button',cls,txt);node.type='button';node.addEventListener('click',action);return node;}
  const fold=(v)=>String(v||'').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const coord=(p)=>String.fromCharCode(65+p%4)+(1+Math.floor(p/4));
  const roleKey=role=>({1:'A',2:'B',A:'A',B:'B'}[role]||'');
  const publicFile=(m,role)=>m&&(!roleKey(role)||!roleKey(m.role)||roleKey(m.role)===roleKey(role));
  function icon(name){
    const i=names.findIndex(n=>fold(n)===fold(name)),p=pieces.findIndex(n=>fold(n)===fold(name)),span=el('span','icon');
    span.setAttribute('aria-hidden','true');
    if(i>=0 || p>=0){
      const index=i>=0?i:p,side=i>=0?4:2;span.dataset.sheet=i>=0?'simbolos':'piezas';
      span.style.backgroundPosition=(index%side/(side-1)*100)+'% '+(Math.floor(index/side)/(side-1)*100)+'%';
    }
    return span;
  }
  function line(root,text){const node=el('p','caption',text);root.append(node);return node;}
  function tokens(text,list){
    const clean=fold(text);
    return list.filter(word=>new RegExp('(?:^|[^a-z])'+fold(word)+'(?:$|[^a-z])').test(clean));
  }
  function notice(text){const n=el('p','readout',text);n.setAttribute('role','status');n.setAttribute('aria-atomic','true');return n;}
  function medal(name,sub){
    const wrap=el('div','medal');wrap.append(icon(name),el('strong',null,name));if(sub)wrap.append(el('small',null,sub));return wrap;
  }
  const stamps={anillo:'○',espiga:'',trébol:'♣',aspa:'×','media luna':'☾'};
  function stamp(name){
    const mark=el('span','stamp',stamps[name]);
    mark.setAttribute('aria-hidden','true');
    if(name==='espiga')mark.dataset.wheat='true';
    return mark;
  }
  function grid(m){
    const visual=el('div','board-reader'),official=m.id==='mesa',rotation=!official;
    const board=el('div','board'),plate=el('div','board-frame'),tools=el('div','tools'),details=notice('');
    const zoom=el('div','enlarged');
    board.setAttribute('role','group');board.setAttribute('aria-label',official?'Tablero oficial de dieciséis casillas':'Positivo tal como se imprimió en el periódico');
    plate.append(board);visual.append(plate,tools,zoom,details);
    const description=official?'Toca una casilla para ampliar su dibujo y leer su coordenada.':'La fotografía conserva dos dibujos legibles, un doblez y un punto de registro. Puedes girar el papel sobre la mesa.';
    const positions=new Map();
    if(official){
      // La etiqueta se toma de esta prueba; el atlas sólo traduce nombres de objetos en imágenes.
      for(const match of m.body.matchAll(/\b([A-D])([1-4])\s+([\p{L}]+)/gu)){
        const p=(Number(match[2])-1)*4+match[1].charCodeAt(0)-65;
        positions.set(p,match[3]);
      }
    }else{
      // Sólo las dos marcas que el reverso autoriza conocer en el papel del fotógrafo.
      if(/faro/i.test(m.body))positions.set(0,'faro');
      if(/peonza/i.test(m.body))positions.set(15,'peonza');
    }
    let turns=0,active=-1;
    const slots=Array.from({length:16},(_,p)=>{
      const label=positions.get(p),ref=!official&&p===5,crease=!official&&p===15;
      const tile=btn('tile','',()=>inspect(p));
      tile.dataset.square=String(p);tile.setAttribute('aria-pressed','false');
      if(official)tile.append(el('span','coord',coord(p)));
      if(label){tile.append(icon(label));if(official)tile.append(el('span','tile-label',label));}
      else if(!ref){const blur=el('span','ghost');blur.setAttribute('aria-hidden','true');tile.append(blur);}
      if(ref){tile.dataset.register='true';const dot=el('span','register');dot.setAttribute('aria-hidden','true');tile.append(dot);}
      if(crease)tile.dataset.crease='true';
      tile.setAttribute('aria-label',official?coord(p)+', '+(label||'sin identificación'):'Fila '+(1+Math.floor(p/4))+', columna '+(1+p%4)+' en la copia original. '+(label||'Dibujo ilegible')+(ref?'. Punto de registro':'')+(crease?'. Esquina doblada':''));
      tile.addEventListener('keydown',e=>{
        const deltas={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4},d=deltas[e.key];
        if(d===undefined)return;
        const order=[...board.children],at=order.indexOf(tile),next=order[at+d];
        if(next && (Math.abs(d)===4||Math.floor(at/4)===Math.floor((at+d)/4))){e.preventDefault();next.focus();}
      });
      return tile;
    });
    function rotateIndex(p,turn){
      let x=p%4,y=Math.floor(p/4);
      while(turn--){[x,y]=[3-y,x];}
      return 4*y+x;
    }
    function inspect(p){
      active=p;slots.forEach((s,j)=>s.setAttribute('aria-pressed',String(j===active)));
      const name=positions.get(p);
      zoom.replaceChildren();
      if(name)zoom.append(icon(name));
      const loc=rotateIndex(p,turns),place='fila '+(Math.floor(loc/4)+1)+', columna '+(loc%4+1);
      const words=official?coord(p)+' · '+(name||'Dibujo ilegible'):p===5?'Punto de registro':p===15?'Esquina doblada · '+(name||'dibujo ilegible'):name||'Emulsión ilegible';
      zoom.append(el('strong',null,words));details.textContent=official?'Tablero oficial, '+place+'.':'En la posición actual del papel, '+place+'.';
    }
    function paint(){
      const sorted=slots.map((tile,i)=>[rotateIndex(i,turns),tile]).sort((a,b)=>a[0]-b[0]);board.replaceChildren(...sorted.map(item=>item[1]));
      plate.dataset.turn=String(turns);plate.dataset.paper=official?'tablero':'positivo';
      if(active>=0)inspect(active);else details.textContent=description+(rotation&&turns?' Giro acumulado de '+(turns*90)+' grados.':'');
    }
    if(rotation){
      tools.append(btn('tool','Girar el positivo 90°',()=>{turns=(turns+1)%4;paint();}),btn('tool','Restablecer la orientación',()=>{turns=0;active=-1;zoom.replaceChildren();slots.forEach(t=>t.setAttribute('aria-pressed','false'));paint();}));
    }
    paint();return visual;
  }
  function beats(text){
    const wrap=el('div','beats');wrap.setAttribute('role','img');wrap.setAttribute('aria-label',text);
    const clean=fold(text).replace(/dos golpes(?: seguidos)?/g,'golpe golpe'),marks=clean.match(/campana(?:da)?|golpe|clic/g)||[];
    for(const mark of marks){const hit=el('span','beat');hit.dataset.sound=mark.startsWith('campana')?'campana':mark;hit.append(el('i'),el('small',null,mark));wrap.append(hit);}return wrap;
  }
  function tape(m,renderRecording) {
    const panel=el('div','shelf-paper');
    const extract=m.body.split('El árbitro')[0];
    line(panel,'Localiza la pausa entre las dos retiradas.');
    const pattern=beats(extract);
    // Only this transcription matches the four sounds in the reconstruction.
    const marks=[...pattern.children].map(mark=>mark.dataset.sound).join(' ');
    if(marks!=='campana golpe clic golpe'||m.clip||!renderRecording){panel.append(pattern);return panel;}
    const recording=renderRecording({...m,clip:'/club-cinta-descanso.wav'});
    recording.classList.add('rifa-tape');
    const audio=recording.querySelector('audio');
    audio.setAttribute('aria-label','Recreación de los cuatro sonidos de la cinta del descanso');
    const tools=el('div','tools');
    tools.setAttribute('role','group');tools.setAttribute('aria-label','Buscar un sonido en la cinta');
    const passages=[['Campana',0],['Primer golpe',1.28],['Clic',2.10],['Último golpe',2.86]];
    const readout=notice('La campana marca la reanudación de la partida.');
    function highlight(index) {
      [...tools.children].forEach((control,i)=>control.setAttribute('aria-pressed',String(i===index)));
      [...pattern.children].forEach((mark,i)=>mark.dataset.current=String(i===index));
    }
    passages.forEach(([name,time],i)=>{
      const control=btn('tool',name,()=>{
        audio.currentTime=time;highlight(i);
        readout.textContent=name+' · '+time.toLocaleString('es-ES')+' s. Pulsa reproducir para escuchar desde aquí.';
      });
      tools.append(control);
    });
    audio.addEventListener('timeupdate',()=>highlight(passages.findLastIndex(([,start])=>audio.currentTime>=start)));
    panel.append(recording,pattern,tools,readout);highlight(0);
    return panel;
  }
  function soundProof(m){
    const root=el('div','shelf-paper');
    // La grabación real y su transcripción permanecen en el reproductor original.
    if(m.id==='peon'){
      const paper=el('div','turn-paper'),sheet=el('div','paper-hinge','Hoja de ensayo');sheet.dataset.angle='0';
      const status=notice('Esquina doblada arriba a la izquierda en esta hoja de ensayo.');
      let t=0;paper.append(sheet);root.append(paper,btn('tool','Girar hoja de ensayo',()=>{t=(t+1)%4;sheet.style.transform='rotate('+t*90+'deg)';status.textContent='Esquina doblada '+['arriba a la izquierda','arriba a la derecha','abajo a la derecha','abajo a la izquierda'][t]+'.';}),status);
    }else{
      const clips=[...m.body.matchAll(/(?:La |«La )(primera|segunda|tercera)\b[^.]*?\b([A-D][1-4]) y ([A-D][1-4]), ([^.]+)/gi)];
      if(clips.length){
        line(root,'Tiras que compara el presidente');
        for(const [,name,start,end,description] of clips){
          const row=el('div','strip');
          row.append(el('strong',null,start+' → '+end),el('span',null,'Tira '+name),el('span',null,description));
          root.append(row);
        }
      }else line(root,m.body);
    }
    return root;
  }
  function receipts(m){
    const r=el('div','shelf-paper'),menu=el('div','tools'),tray=el('div','receipt-grid');
    const source=m.body.split('\n').map(row=>row.trim()).filter(Boolean);
    const rows=source.filter(row=>row.includes('|')).map(row=>row.split('|').map(cell=>cell.trim()));
    const hasHeader=/^(momento|contacto|cuaderno|folio|trayecto|recorrido|variante|turno)\b/i.test(rows[0]?.[0]||'');
    const columns=hasHeader?rows.shift():[];
    if(!rows.length){line(r,m.body);return r;}
    line(r,m.id==='talon'?'Abre un folio y fíjalo para cotejarlo con el otro.':'Abre un registro. Puedes fijarlo para contrastar dos declaraciones.');
    let active=0,fixed=null;
    const pin=btn('tool','Fijar registro',()=>{fixed=fixed===active?null:active;draw();});
    function slip(i){
      const record=rows[i],card=el('article','receipt');
      if(i===fixed)card.append(el('small',null,'Registro fijado'));
      card.append(el('strong',null,(m.id==='talon'?'Folio ':'')+record[0]));
      for(let c=1;c<record.length;c++){
        if(columns[c])card.append(el('small',null,columns[c]));
        card.append(el('span',null,record[c]));
      }
      const band=el('div','sample-row');
      for(const word of tokens(record.join(' '),Object.keys(stamps))){
        const impression=el('span','medal');impression.append(stamp(word),el('strong',null,word));band.append(impression);
      }
      for(const word of [...tokens(record.join(' '),pieces),...tokens(record.join(' '),names)])band.append(medal(word));
      if(band.childElementCount)card.append(band);
      return card;
    }
    function draw(){
      [...menu.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
      pin.setAttribute('aria-pressed',String(fixed===active));pin.textContent=fixed===active?'Soltar registro':'Fijar registro';
      tray.replaceChildren();if(fixed!==null&&fixed!==active)tray.append(slip(fixed));tray.append(slip(active));
    }
    rows.forEach((row,i)=>{
      const repeated=rows.some((other,j)=>i!==j&&other[0]===row[0]);
      const label=(m.id==='talon'?'Folio ':'')+row[0]+(repeated?' · '+(i+1):'');
      menu.append(btn('tab',label,()=>{active=i;draw();}));
    });
    r.append(menu,tray,pin);
    for(const extra of source.filter(row=>!row.includes('|')))line(r,extra);
    draw();return r;
  }
  function vitrine(m){
    const r=el('div','shelf-paper'),supports=el('div','case-slots'),info=notice('Examina una almohadilla de la vitrina.');
    const rows=[...m.body.matchAll(/(Antes del descanso|Después de la campana):\s*([^.]+)/gi)];
    if(rows.length){
      const rail=el('div','impressions');
      const readout=notice('Recorre los sellos en el orden en que quedaron impresos.');
      const stampsInRail=[];
      for(const [,period,list] of rows){
        const row=el('div','stamp-row');row.append(el('strong',null,period));
        for(const [i,value] of list.split(',').entries()){
          const name=value.trim().toLocaleLowerCase('es');
          if(!Object.hasOwn(stamps,name))continue;
          const key=btn('specimen','',()=>{
            for(const other of stampsInRail)other.setAttribute('aria-pressed',String(other===key));
            readout.textContent=period+' · sello '+(i+1)+' · '+name+'.';
          });
          key.setAttribute('aria-pressed','false');key.setAttribute('aria-label',period+', sello '+(i+1)+', '+name);
          key.append(stamp(name),el('span',null,name));stampsInRail.push(key);row.append(key);
        }
        rail.append(row);
      }
      r.append(rail,readout);
    }
    for(const p of tokens(m.body,pieces)){
      const key=btn('specimen','',()=>{info.textContent='La almohadilla conserva una marca de base de '+p+'.';
        for(const n of supports.children)n.setAttribute('aria-pressed',String(n===key));
      });
      key.setAttribute('aria-pressed','false');key.append(icon(p),el('span',null,p));supports.append(key);
    }
    const sample=btn('sample-click','Casillero de ensayo',()=>{info.textContent='La etiqueta dice «clic». Este casillero carece de almohadilla.';for(const n of supports.children)n.setAttribute('aria-pressed','false');});
    r.append(supports,sample,info);return r;
  }
  function scoreboard(m){
    const r=el('div','shelf-paper'),form=el('div','counter'),digits=[];
    const certified=/\b8\b/.test(m.body)&&/\b12\b/.test(m.body);
    if(!certified)return r;
    line(r,'Tanteo de un turno · salida de 8 puntos, meta de 12');
    const out=notice('Introduce los puntos de ambas casillas y el coste de la pieza.');
    for(const word of ['Primera casilla','Segunda casilla','Coste de la pieza']){
      const label=el('label','counter-part',word),n=el('input');n.type='number';n.min='0';n.max='12';n.step='1';n.placeholder='0';n.inputMode='numeric';label.append(n);form.append(label);digits.push(n);
    }
    const update=()=>{if(!digits.every(n=>n.value!==''&&n.validity.valid)){out.textContent='Completa las tres cifras con valores entre 0 y 12.';return;}
      const [a,b,c]=digits.map(n=>Number(n.value));out.textContent='Tu ensayo · 8 + '+a+' + '+b+' − '+c+' = '+(8+a+b-c)+' puntos.';};
    digits.forEach(n=>n.addEventListener('input',update));r.append(form,out);return r;
  }
  function values(m){
    const r=el('div','shelf-paper');
    for(const lineText of m.body.split('\n').slice(0,2)){
      const [head,body]=lineText.split(':');if(!body)continue;
      r.append(el('strong',null,head));const shelf=el('div','values');
      for(const match of body.matchAll(/([\p{L}]+)\s+(\d+)/gu)){shelf.append(medal(match[1],match[2]+(match[2]==='1'?' punto':' puntos')));}
      r.append(shelf);
    }
    return r;
  }
  function strips(m){
    const r=el('div','shelf-paper'),tools=el('div','tools'),desk=el('div','contact-desk');
    const rows=m.body.split('\n').map(row=>row.trim()).filter(Boolean);
    const strips=rows.filter(row=>row.startsWith('Tira ')).map(row=>row.split('|').map(cell=>cell.trim()));
    const notes=rows.filter(row=>!row.startsWith('Tira '));
    const contact=el('figure','contact'),caption=el('figcaption',null,notes.join(' '));
    const square=caption.textContent.match(/ausencia en ([A-D][1-4])\b/i)?.[1];
    if(square){
      const grid=el('div','contact-grid');grid.setAttribute('aria-hidden','true');
      for(let i=0;i<16;i++){
        const cell=el('span',null,coord(i));if(coord(i)===square)cell.dataset.absence='true';
        grid.append(cell);
      }
      contact.append(grid);
    }
    if(notes.length){contact.append(caption);desk.append(contact);}
    const strip=el('div','strip');strip.setAttribute('aria-live','polite');strip.setAttribute('aria-atomic','true');
    function place(i){
      const [name,frames,sound]=strips[i];
      [...tools.children].forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
      strip.replaceChildren(el('strong',null,name),el('span','frames',frames),beats(sound));
    }
    for(const [i,[name]] of strips.entries())tools.append(btn('tab',name,()=>place(i)));
    if(strips.length){line(r,'Coloca una tira junto a la fotografía de la reanudación. Compara el primer hueco y la secuencia de sonidos.');desk.append(strip);place(0);}
    r.append(tools,desk);
    return r;
  }
  function note(m){
    const r=el('div','shelf-paper'),row=el('div','word-rail');
    line(r,'Escribe la inicial que quedó a la vista en cada retirada.');
    const readout=notice('Quedan cuatro iniciales por anotar.');
    const fields=[];
    function read(){
      const empty=fields.filter(f=>!f.value.trim()).length;
      readout.textContent=empty?'Iniciales pendientes · '+empty:'Lectura desde la grada · '+fields.map(f=>f.value).join('').toLocaleUpperCase('es');
    }
    for(let i=0;i<4;i++){
      const label=el('label','letter',String(i+1)),field=el('input');
      field.type='text';field.maxLength=1;field.setAttribute('aria-label','Inicial de la retirada '+(i+1));field.autocomplete='off';
      field.addEventListener('input',read);fields.push(field);label.append(field);row.append(label);
    }
    r.append(row,readout);return r;
  }
  function revision(m){
    const r=el('div','shelf-paper');
    for(const item of m.body.split('\n').slice(1)){
      const split=item.split(' · ');if(split.length<2)continue;
      const d=el('details','revision'),s=el('summary',null,split[0]);d.append(s);
      if(split[0]==='MARCADOR')d.append(scoreboard({body:item}));
      if(split[0]==='RIFA'){const rail=el('div','sample-row');for(const word of tokens(item,names))rail.append(medal(word));d.append(rail);}
      d.append(el('p',null,split.slice(1).join(' · ')));r.append(d);
    }
    return r;
  }
  const plans={mesa:grid,neg:grid,peon:soundProof,onda:tape,tiras:receipts,marca:vitrine,reglas:scoreboard,valores:values,variantes:receipts,papeletas:receipts,descanso:strips,cora:note,copias:revision,editor:soundProof,talon:receipts};
  function create({stage,index,role,abrirDocumento,materialId,renderRecording}){
    const available=(stage?.materials||[]).filter(m=>publicFile(m,role)&&Object.hasOwn(plans,m.id));
    const relevant=materialId?available.filter(m=>m.id===materialId):available;
    if(!relevant.length)return null;
    const section=el('section','viewer'),pane=el('div','pane'),menu=el('div','library'),actions=el('div','tools');
    const heading=el('h4','heading');
    if(!materialId){section.append(heading);if(relevant.length>1)section.append(menu);}
    section.append(pane,actions);
    let current;
    function select(m){
      current=m;section.dataset.evidence=m.id;heading.textContent=m.label;
      for(const b of menu.children)b.setAttribute('aria-pressed',String(b.dataset.id===m.id));
      pane.replaceChildren(plans[m.id](m,renderRecording));actions.replaceChildren();
      if(!materialId && typeof abrirDocumento==='function')actions.append(btn('tool','Abrir el documento completo',()=>abrirDocumento(current.id)));
    }
    if(!materialId&&relevant.length>1)for(const m of relevant){
      const b=btn('tab',m.label,()=>select(m));b.dataset.id=m.id;menu.append(b);
    }
    // Las dos primeras lecturas se abren directamente sobre su evidencia más gráfica.
    const preferred=[['mesa','neg','peon'],['marca','tiras','onda'],['valores','variantes','reglas'],['descanso','papeletas','cora'],['copias','editor']][index]||[];
    select(preferred.map(id=>relevant.find(m=>m.id===id)).find(Boolean)||relevant[0]);return section;
  }
  window.ValdemarRifa={crear:create};
  window.ArchivosDeCaso ||= {};
  window.ArchivosDeCaso[11]=({stage,index,role,shelf,renderRecording})=>{
    for(const card of shelf.querySelectorAll('details[data-material]')){
      const materialId=card.dataset.material;
      if(card.dataset.clubMounted)continue;
      const node=create({stage,index,role,materialId,renderRecording});
      if(!node)continue;
      const title=card.querySelector('summary');
      if(!title)continue;
      card.dataset.clubMounted='true';
      const thumb=title.querySelector('.vhour-format-photo');
      if(thumb){
        const photo=el('img','photo');photo.src='/club-objeto-'+materialId+'.webp';
        photo.width=120;photo.height=88;photo.alt='';photo.loading='lazy';photo.decoding='async';
        thumb.replaceChildren(photo);
      }
      const original=[...card.children].filter(n=>n!==title);
      if(node.querySelector('.rifa-tape')){
        original.forEach(n=>n.remove());
      }else if(!original.some(n=>n.classList.contains('vhour-recording'))){
        const transcript=el('details','written'),summary=el('summary',null,materialId==='mesa'?'Leer las coordenadas en una tabla':'Consultar la fuente completa');
        transcript.append(summary,...original);card.append(transcript);
      }
      title.after(node);
    }
  };
})();
