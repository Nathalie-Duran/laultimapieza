(() => {
  'use strict';

  function el(tag, cls, text) {
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!=null)node.textContent=text;
    return node;
  }
  function button(label, run, cls='mansion-secondary') {
    const node=el('button',cls,label);node.type='button';
    node.addEventListener('click',run);return node;
  }
  const mechanisms=[
    ['escudos','El llavero del vestíbulo','⬟'],['guardian','El álbum de Elías','▣'],
    ['pozo','Aparejo del pozo','⚓'],['reloj','Reloj de la casa','◷'],
    ['elementos','Mesa de elementos','⚗'],['fotografias','Mesa de superposición','▧'],
    ['esferas','Tres esferas','◉'],['riego','Llaves de riego','✦'],
    ['vias','Cambio de vías','⌘'],['presencia','Detector de presencia','◎'],
    ['radio','Sintonizador','◒'],['morse','Telégrafo','· —'],
    ['intercambio','Bandejas de intercambio','⇄'],['acta','Acta de la casa','✎'],
    ['paneles','Paneles de los dos mundos','▥']
  ];
  const dialKinds=new Set(['reloj','esferas','riego','vias']);
  const guardianArt=new Map([['cuervo','cuervo'],['lobo','lobo'],['búho','buho'],['ciervo','ciervo']]);
  const roman=['I','II','III','IV'];
  const rackHouses={B:{title:'Casa abandonada',start:0,pair:'I y II'},A:{title:'Casa habitada',start:2,pair:'III y IV'}};

  function guardianMedal(option) {
    const image=el('img','guardian-relief');
    image.src='/mansion-guardian-'+guardianArt.get(option.value)+'.webp';
    image.alt='';image.width=256;image.height=256;image.decoding='async';
    return image;
  }

  function guardianLock(fields,draft,stage,world,mode,submit,playerName,guardianNotes=[]) {
    const form=el('form','guardian-form'),rack=el('div','guardian-arch');
    rack.dataset.world=world;
    const seats=new Map(fields.map(field=>[field.id,field]));
    const own=rackHouses[world],other=rackHouses[world==='A'?'B':'A'];
    const chosen=field=>field.options.find(option=>option.value===draft[field.id]);
    const number=field=>roman[Number(field.id.slice(-1))-1];
    const placedCount=()=>new Set(fields.filter(chosen).map(field=>draft[field.id])).size;
    function otherPosition(field,value){
      return fields.find(seat=>seat!==field&&draft[seat.id]===value);
    }
    const preferred=seats.get(draft.guardianSeat)||fields[0];
    const duplicate=chosen(preferred)&&otherPosition(preferred,draft[preferred.id]);
    if(duplicate)delete draft[duplicate.id];
    let active=seats.get(draft.guardianSeat)||fields.find(field=>!chosen(field))||fields[0];
    const note=el('p','guardian-announcement');note.setAttribute('role','status');
    const instructions=el('p','guardian-instructions');
    const clueSource=world==='A'?'las dos visitas que anotó el guarda':'el bordado de Ada y el reverso de la foto';
    instructions.append(el('strong',null,(playerName?playerName+', coloca':'Coloca')+' los medallones '+own.pair+'. '),
      el('span',null,'Elige un hueco y después un animal. '+(mode==='duo'?'Pregunta a tu pareja por '+clueSource+'.':'Consulta en Evidencias '+clueSource+'.')));
    rack.setAttribute('role','group');rack.setAttribute('aria-label','Llavero de pared con cuatro huecos para medallones, de izquierda a derecha. El cajetín inferior guarda la llave del salón.');
    const plate=el('span','guardian-room-plate','Salón');
    rack.append(plate);
    const houseKey=el('div','guardian-houses'),slotViews=[];
    for(const side of ['B','A']){
      const house=rackHouses[side],group=el('section','guardian-house'),sockets=el('div','guardian-sockets');
      group.dataset.own=String(side===world);
      const who=side===world?'Tus posiciones':mode==='duo'?'Posiciones de tu pareja':'Posiciones de la otra casa';
      const positions=el('ul','guardian-positions');
      group.append(el('h4','guardian-house-name',house.title),el('p','guardian-house-owner',who+' · '+house.pair),positions);
      sockets.setAttribute('role','group');sockets.setAttribute('aria-label',house.title+' · '+house.pair);
      for(let i=house.start;i<house.start+2;i++){
        const id='escudo'+(i+1),field=side===world?seats.get(id):null;
        const fixed=stage.contributions?.[side]?.done===true;
        const slot=field&&!fixed?button('',()=>{active=field;draft.guardianSeat=id;note.textContent='';draw();},'guardian-slot'):el('div','guardian-slot');
        slot.dataset.field=id;slot.dataset.movable=String(Boolean(field&&!fixed));
        const face=el('span','guardian-face'),status=el('span','guardian-setting');
        face.setAttribute('aria-hidden','true');
        const numeral=el('span','guardian-numeral',roman[i]);numeral.setAttribute('aria-hidden','true');
        slot.append(numeral,face);sockets.append(slot);
        if(!field||fixed)slot.setAttribute('role','img');
        const entry=el('li');entry.append(el('b',null,roman[i]+' '),status);positions.append(entry);
        slotViews.push({slot,field,face,status,fixed,medal:stage.contributions?.[side]?.medals?.[id],label:roman[i],house:house.title});
      }
      rack.append(sockets);houseKey.append(group);
    }
    const memory=stage.contributions?.[world]?.memory;
    if(memory)form.append(el('p','guardian-memory',memory));
    form.append(instructions);
    form.append(rack);
    const register=el('details','guardian-register');
    register.append(el('summary',null,'Posiciones de las dos casas'),houseKey);
    const bench=el('fieldset','guardian-bench'),legend=el('legend','guardian-legend'),tray=el('div','guardian-tray');
    bench.append(legend,tray);
    const latch=el('button','guardian-latch','Confirmar posiciones '+own.pair);latch.type='submit';
    const swap=button('Intercambiar mis medallones',()=>{
      if(fields.length!==2||placedCount()!==2)return;
      const [left,right]=fields;
      [draft[left.id],draft[right.id]]=[draft[right.id],draft[left.id]];
      draw();
      note.textContent='Has intercambiado '+number(left)+' y '+number(right)+'. Revisa el orden antes de confirmar.';
    },'guardian-swap');
    const footer=el('div','guardian-footer'),count=el('span','guardian-count');footer.append(count,swap,latch);
    form.append(bench,note,footer);
    if(mode==='solo'&&!stage.contributions?.[world==='A'?'B':'A']?.done){
      form.append(el('p','guardian-next-house','Para trabajar en '+other.pair+', cambia a '+other.title+'.'));
    }
    const journal=el('details','guardian-notes');
    journal.append(el('summary',null,'Mis indicios del vestíbulo'+(guardianNotes.length?' ('+guardianNotes.length+')':'')));
    if(guardianNotes.length){
      for(const clue of guardianNotes)journal.append(el('h4',null,clue.title),el('p',null,clue.text));
    }else{
      const first=world==='A'?'Examina el cojín bordado de Ada.':'Lee el folio del cuaderno del guarda.';
      journal.append(el('p',null,first+' Los indicios que examines se guardarán aquí.'));
    }
    form.append(journal,register);
    const chips=new Map();
    let trayField;
    function draw(){
      for(const {slot,field,face,status,fixed,medal,label,house} of slotViews){
        const selection=fixed?medal:field?chosen(field):null;
        slot.dataset.filled=String(Boolean(selection)||fixed);slot.dataset.fixed=String(Boolean(fixed));
        face.replaceChildren();
        if(selection)face.append(guardianMedal(selection));
        else if(fixed)face.textContent='✓';
        status.textContent=fixed?(medal?medal.label+' · ':'')+'Confirmada':selection?selection.label:field?'Vacía':'Pendiente';
        if(slot.dataset.movable==='true'){
          slot.setAttribute('aria-pressed',String(field===active));
          slot.setAttribute('aria-label','Editar posición '+number(field)+' · '+status.textContent);
        }else slot.setAttribute('aria-label',house+' · '+label+' · '+status.textContent);
      }
      const placed=placedCount();
      swap.hidden=placed!==2||fields.length!==2;
      count.textContent=placed+' de '+fields.length+' colocados';
      latch.disabled=placed!==fields.length||stage.ready===false;
      legend.textContent='Elige un medallón para la posición '+number(active);
      if(trayField!==active){
        trayField=active;tray.replaceChildren();chips.clear();
        for(const option of active.options){
          const chip=button('',()=>{
            const from=otherPosition(active,option.value);
            if(from)delete draft[from.id];
            draft[active.id]=option.value;draft.guardianSeat=active.id;draw();
            const next=fields.find(field=>!chosen(field));
            note.textContent=from?'Has movido '+option.label.toLocaleLowerCase('es')+' de la posición '+number(from)+' a la posición '+number(active)+'. La posición '+number(from)+' queda vacía.':
              option.label+' en la posición '+number(active)+'. '+(next?'Pulsa la posición '+number(next)+' para completarla.':'Revisa las dos posiciones y confirma tu elección.');
          },'guardian-medal');
          chip.dataset.value=option.value;
          chip.setAttribute('aria-label','Colocar '+option.label.toLocaleLowerCase('es')+' en la posición '+number(active));
          chip.append(guardianMedal(option),el('span','guardian-animal',option.label));tray.append(chip);chips.set(option.value,chip);
        }
      }
      for(const [value,chip] of chips)chip.setAttribute('aria-pressed',String(draft[active.id]===value));
    }
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(stage.ready===false||placedCount()!==fields.length)return;
      return submit(Object.fromEntries(fields.map(field=>[field.id,draft[field.id]])));
    });
    draw();return form;
  }

  function guardianResult(part,world,mode,continueLock,readEvidence){
    const own=rackHouses[world],nextWorld=world==='A'?'B':'A',other=rackHouses[nextWorld],solo=mode==='solo';
    const result=el('div','guardian-result'),pieces=el('ul','guardian-earned');
    pieces.setAttribute('aria-label','Medallones confirmados');
    for(let i=own.start;i<own.start+2;i++){
      const medal=part.medals?.['escudo'+(i+1)],piece=el('li');
      if(medal&&guardianArt.has(medal.value))piece.append(guardianMedal(medal));
      piece.append(el('span',null,roman[i]+' · '+(medal?.label||'Confirmado')));pieces.append(piece);
    }
    const destination=other.title.toLowerCase();
    result.append(pieces,el('p','guardian-result-next',solo?
      'La llave del salón sigue en el cajetín. Para liberarla, coloca los medallones '+other.pair+' en la '+destination+'.':
      'Tu parte está guardada. La llave del salón saldrá cuando tu pareja coloque los medallones '+other.pair+' en la '+destination+'.'));
    if(!solo)result.append(el('p','guardian-partner-clue',world==='A'?
      'Cuéntale qué ves en los extremos del bordado de Ada.':'Cuéntale las dos visitas que anotó el guarda.'));
    result.append(solo?button('Continuar en la '+destination,()=>continueLock(nextWorld),'guardian-continue'):
      button('Consultar mis evidencias',readEvidence,'guardian-continue'));
    return result;
  }

  function dial(field, draft, kind) {
    if(kind==='reloj'&&['agujaHoras','agujaMinutos'].includes(field.id)&&window.MansionAtrezo)return window.MansionAtrezo.clock(field,draft);
    const wrap=el('fieldset','mansion-control mansion-dial'), title=el('legend',null,field.label);
    const face=el('div','mansion-device'), needle=el('span','mansion-symbol');
    const read=el('output','mansion-readout');
    const entries=field.options;
    const initial=entries.findIndex(option=>String(option.value)===String(draft[field.id]));
    let position=initial;
    const symbols={escudos:'⬟',reloj:'↑',esferas:'◑',riego:'✣',vias:'┗'};
    needle.textContent=symbols[kind];
    needle.setAttribute('aria-hidden','true');face.append(needle);
    const clockHand=kind==='reloj'&&(field.id==='agujaHoras'||field.id==='agujaMinutos');
    if(clockHand){
      face.style.cssText='position:relative;width:8rem;height:8rem';face.setAttribute('aria-hidden','true');
      for(const [value,x,y] of [['XII',50,12],['III',88,50],['VI',50,88],['IX',12,50]]){
        const mark=el('span','',value);mark.style.cssText='position:absolute;left:'+x+'%;top:'+y+'%;transform:translate(-50%,-50%);font:600 .77rem Georgia,serif';face.append(mark);
      }
      needle.textContent='';needle.style.cssText='position:absolute;left:50%;bottom:50%;transform-origin:bottom center;background:var(--house-metal);border-radius:4px;width:4px;height:'+(field.id==='agujaHoras'?'23%':'34%');
    }
    const adjust=direction=>{position=(position<0?(direction>0?0:entries.length-1):(position+direction+entries.length)%entries.length);draw();};
    const back=button('−',()=>adjust(-1),'mansion-piece'),next=button('+',()=>adjust(1),'mansion-piece');
    back.setAttribute('aria-label','Retroceder en '+field.label);
    next.setAttribute('aria-label','Avanzar en '+field.label);
    const buttons=el('div','mansion-pieces');
    function draw() {
      if(position<0){read.textContent='Sin ajustar';if(clockHand)needle.hidden=true;return;}
      const option=entries[position];draft[field.id]=String(option.value);read.textContent=option.label;
      if(kind==='esferas'){
        const marks={luna:'☾',sol:'☀',estrella:'★'};
        needle.textContent=marks[option.value]||symbols[kind];
      }else if(clockHand){
        needle.hidden=false;needle.style.transform='translateX(-50%) rotate('+(Number(option.value)*(field.id==='agujaHoras'?30:6))+'deg)';
      }else needle.style.transform='rotate('+Math.round(position*360/entries.length)+'deg)';
    }
    read.setAttribute('aria-live','polite');buttons.append(back,read,next);wrap.append(title,face,buttons);draw();return wrap;
  }
  function tiles(field,draft,kind,onChange) {
    const group=el('fieldset','mansion-control');
    group.append(el('legend',null,field.label));
    const tiles=el('div','mansion-pieces');const buttons=[];
    for(const [index,option] of field.options.entries()){
      const item=button('',()=>{
        draft[field.id]=String(option.value);
        for(const [i,other] of buttons.entries())other.setAttribute('aria-pressed',String(i===index));
        onChange?.();
      },'mansion-piece');
      const value=String(option.value);
      if(kind==='elementos' && /^[a-z]{1,2}$/i.test(value))item.append(el('span','mansion-symbol',value));
      if(kind==='acta' && field.id==='copia'){
        item.style.borderInlineStart=value==='azul'?'6px solid #68a9df':'6px solid #bd8736';
        const seal=el('span','mansion-symbol','▤');seal.setAttribute('aria-hidden','true');item.append(seal);
      }
      item.append(el('span','mansion-piece-label',option.label));
      item.setAttribute('aria-pressed',String(String(draft[field.id])===value));buttons.push(item);tiles.append(item);
    }
    group.append(tiles);return group;
  }
  function tuned(field,draft){
    const group=el('fieldset','mansion-control');
    const label=el('label','mansion-control',field.label), input=el('input','mansion-range');
    const read=el('output','mansion-readout');
    input.type='range';input.min='0';input.max=String(field.options.length-1);input.step='1';
    const start=field.options.findIndex(option=>String(option.value)===String(draft[field.id]));
    input.value=String(Math.max(0,start));
    function update(){const value=field.options[Number(input.value)];draft[field.id]=String(value.value);read.textContent=value.label;input.setAttribute('aria-valuetext',value.label);}
    input.addEventListener('input',update);input.addEventListener('click',update);
    if(start>=0)update();else read.textContent='Pendiente de ajustar';
    label.append(input,read);group.append(label);return group;
  }
  function textField(field,draft){
    const label=el('label','mansion-control',field.label),input=el('input','mansion-code');
    input.type='text';input.autocomplete='off';input.spellcheck=false;
    if(field.maxLength)input.maxLength=field.maxLength;
    input.value=draft[field.id]||'';
    input.required=true;input.addEventListener('input',()=>{draft[field.id]=input.value;});label.append(input);
    return label;
  }
  function clock(field,draft){
    const box=el('fieldset','mansion-control mansion-clock');box.append(el('legend',null,field.label));
    const pad=n=>String(n).padStart(2,'0'),initial=String(draft[field.id]||'1200');
    const face=el('div','mansion-clock-face');face.setAttribute('aria-hidden','true');
    face.style.cssText='position:relative;width:9rem;height:9rem;border:2px solid currentColor;border-radius:50%;margin:.65rem auto';
    for(const [label,x,y] of [['XII',50,10],['III',90,50],['VI',50,90],['IX',10,50]]){
      const mark=el('span','',label);mark.style.cssText='position:absolute;transform:translate(-50%,-50%);left:'+x+'%;top:'+y+'%';face.append(mark);
    }
    function hand(length,width){
      const node=el('i');node.style.cssText='position:absolute;bottom:50%;left:50%;height:'+length+'%;width:'+width+'px;transform-origin:bottom;background:currentColor';face.append(node);return node;
    }
    const short=hand(22,4),long=hand(32,2);box.append(face);
    const controls=[],read=el('output','mansion-readout');
    function update(){const [hour,minutes]=controls.map(input=>Number(input.value));draft[field.id]=pad(hour)+pad(minutes);short.style.transform='rotate('+(hour*30+minutes/2)+'deg)';long.style.transform='rotate('+(minutes*6)+'deg)';read.textContent=pad(hour)+':'+pad(minutes);}
    for(const [i,name,max,start] of [[0,'Aguja de las horas',12,Number(initial.slice(0,2))],[1,'Aguja de los minutos',59,Number(initial.slice(2))]]){
      const label=el('label','mansion-control',name),input=el('input','mansion-range');
      input.type='range';input.min=i?'0':'1';input.max=String(max);input.value=String(start);input.step='1';input.addEventListener('input',update);
      controls.push(input);label.append(input);box.append(label);
    }
    box.append(read);update();return box;
  }
  function frequency(field,draft){
    const label=el('label','mansion-control',field.label),input=el('input','mansion-range'),read=el('output','mansion-readout');
    input.type='range';input.min='600';input.max='710';input.step='10';input.value=String(draft[field.id]||600);
    function turn(){draft[field.id]=input.value;read.textContent=input.value+' kHz';input.setAttribute('aria-valuetext',read.textContent);}
    input.addEventListener('input',turn);input.addEventListener('click',turn);
    if(draft[field.id])turn();else read.textContent='Dial sin ajustar';
    label.append(input,read);return label;
  }
  function sequence(field,draft,symbols){
    const box=el('fieldset','mansion-control');box.append(el('legend',null,field.label));
    const row=el('div','mansion-pieces'),read=el('output','mansion-readout');
    const tokens=draft[field.id+'Tokens']||[];draft[field.id+'Tokens']=tokens;
    function draw(){read.textContent=tokens.length?tokens.join(' · '):'Sin colocar';draft[field.id]=tokens.join('');}
    const limit=Math.min(4,Number(field.maxLength)||4);
    for(const symbol of symbols)row.append(button(symbol,()=>{if(tokens.length<limit){tokens.push(symbol);draw();}},'mansion-piece'));
    read.setAttribute('aria-live','polite');box.append(row,read,button('Retirar la última pieza',()=>{tokens.pop();draw();}));draw();return box;
  }
  function morse(field,draft){
    const wrap=el('fieldset','mansion-control');wrap.append(el('legend',null,field.label));
    const input=el('input','mansion-code');input.type='text';input.value=draft[field.id]||'';input.maxLength=field.maxLength||3;
    const label=el('label','mansion-control','Letras transcritas');label.append(input);
    const row=el('div','mansion-pieces'),out=el('output','mansion-readout');
    const groups=draft.morseGroups||[];
    draft.morseGroups=groups;
    let press=draft.morsePress||'';
    function show(){
      draft.morsePress=press;
      const tape=[...groups,press].filter(Boolean);
      out.textContent=tape.map(group=>[...group].map(mark=>mark==='.'?'corta':'larga').join(' · ')).join(' / ')||'Manipulador en reposo';
    }
    for(const [mark,name] of [['.','Pulsación corta ·'],['-','Pulsación larga —']])row.append(button(name,()=>{
      if(groups.length<input.maxLength&&press.length<4)press+=mark;
      show();
    },'mansion-piece'));
    row.append(button('Separar grupo',()=>{if(press&&groups.length<input.maxLength){groups.push(press);press='';show();}}),
      button('Deshacer última pulsación',()=>{if(!press)press=groups.pop()||'';press=press.slice(0,-1);show();}));
    input.addEventListener('input',()=>{draft[field.id]=input.value;});
    out.setAttribute('aria-live','polite');
    wrap.append(row,out,el('p',null,'Usa la clave impresa para pasar de grupos de pulsaciones a letras.'),label);
    show();return wrap;
  }
  function spatialPhoto(settings,world,evidence){
    const wrap=el('div','mansion-photo-table'),frame=el('div','mansion-photo-layers');
    const base=el('img','mansion-photo-base'),overlay=el('img','mansion-photo-overlay');
    base.src='/mansion-room-5.webp';base.alt='La placa de la galería en la casa habitada';
    overlay.src='/mansion-ruin-5.webp';overlay.alt='';overlay.setAttribute('aria-hidden','true');
    frame.style.cssText='position:relative;overflow:hidden;aspect-ratio:16/7';
    base.style.cssText='width:100%;height:100%;object-fit:cover;filter:grayscale(1)';
    overlay.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:sepia(.8) contrast(1.25)';
    const label=el('label','mansion-control','Superponer las dos fotografías');
    const slider=el('input','mansion-range');slider.type='range';slider.min='0';slider.max='100';slider.value=String(settings.exposure??50);
    function adjust(){const n=Number(slider.value);settings.exposure=n;overlay.style.clipPath='inset(0 '+(100-n)+'% 0 0)';slider.setAttribute('aria-valuetext',n+' por ciento de la segunda fotografía');}
    adjust();slider.addEventListener('input',adjust);frame.append(base,overlay);label.append(slider);wrap.append(frame,label);
    const table=el('table','mansion-photo-grid');table.style.cssText='width:100%;table-layout:fixed;border-collapse:collapse';
    table.append(el('caption',null,'Marcas de las placas sobre la cuadrícula'));
    const columns=el('tr'),top=el('thead');columns.append(el('th',null,'Fila'));
    for(const col of 'ABCD'){const head=el('th',null,col);head.scope='col';columns.append(head);}top.append(columns);table.append(top);
    const cells=el('tbody');table.append(cells);wrap.append(table);
    function redraw(){
      cells.replaceChildren();
      const shift=settings.ajuste||'', dx=shift.includes('izquierda')?-1:shift.includes('derecha')?1:0,dy=shift.includes('arriba')?-1:0;
      for(let row=1;row<=3;row++){
        const tr=el('tr'),rowHead=el('th',null,String(row));rowHead.scope='row';tr.append(rowHead);
        for(let col=0;col<4;col++){
          const cell=el('td');cell.style.cssText='border:1px solid currentColor;height:3.4rem;padding:.2rem;overflow-wrap:anywhere';
          const labels=[];
          for(const plate of evidence||[]){
            if(plate.kind!=='photo-grid')continue;
            const x=col-(plate.role==='B'?dx:0),y=row-(plate.role==='B'?dy:0);
            if(x<0||x>3)continue;
            for(const mark of plate.marks||[])if(mark.cell==='ABCD'[x]+y)labels.push(plate.role+' · '+mark.label);
          }
          cell.textContent=labels.length?labels.join(' / '):'—';tr.append(cell);
        }
        cells.append(tr);
      }
    }
    redraw();
    return {node:wrap,redraw};
  }
  function legacyWellMechanism(stage,actions,world,perform){
    const section=el('section','mansion-well'),frame=el('figure','mansion-well-view');
    const day=world==='A',recovered=stage.ready===true;
    const depth=stage.wellDepth;
    const state=day?'day':'night';
    frame.dataset.view=recovered?'recovered':state;
    const photo=el('img','mansion-well-photo');
    photo.src=day&&!recovered?'/mansion-room-3.webp':'/mansion-well-detail.webp';
    photo.alt=recovered?'La llave antigua que acabáis de recuperar.':day
      ?'El torno de la manivela, con tres marcas para detener el cordón.'
      :'El interior del pozo. La llave está en un saliente de la pared.';
    frame.append(photo);
    const label=el('figcaption','mansion-well-caption',recovered?'Llave recuperada':day?'Torno de la manivela':'Interior del brocal');
    frame.append(label);
    const reachLabels={above:'El imán cuelga por encima de la llave.',at:'El imán está a la altura del saliente.',below:'El imán ha pasado de largo y cuelga bajo la llave.'};
    const numerals=['','I','II','III'];
    if(!day&&!recovered){
      if(stage.wellMark){
        const notches=el('span','mansion-well-marks',numerals[stage.wellMark]);
        notches.setAttribute('aria-label',stage.wellMark+' incisiones en la piedra junto a la llave');
        notches.setAttribute('role','img');
        frame.append(notches);
      }
      if(depth){
        const rope=el('span','mansion-well-cord');
        rope.setAttribute('aria-hidden','true');
        rope.style.setProperty('--well-drop',['0%','24%','45%','72%'][depth]);
        rope.append(el('span','mansion-well-magnet'));frame.append(rope);
      }
    }
    section.append(frame);
    if(recovered){
      section.append(el('p','mansion-well-instruction','La llave salió del pozo. Prueba la cerradura que reconociste durante la investigación.'));
      return section;
    }
    const byId=new Map(actions.map(a=>[a.id,a]));
    const pickup=byId.get(day?'cordon':'iman'),combine=byId.get('atar'),fish=byId.get('pescar');
    const rigged=Boolean(combine?.done);
    const instruction=el('p','mansion-well-instruction');
    const choices=el('div','mansion-well-choices');
    const actuate=(action,label)=>choices.append(button(label||action.label,()=>perform(action),'mansion-action'));
    if(pickup&&!pickup.done){
      instruction.textContent=day?'Junto a la campana hay un cordón de algodón que soportaría el peso de la llave.':'El herrero dejó un imán en su cajón. Una viruta de hierro se pega a sus extremos.';
      actuate(pickup);
    }else if(!rigged){
      instruction.textContent=combine?.enabled?'Las piezas de las dos casas han llegado al brocal. Puedes montar la sonda.':day
        ?'El cordón está listo. Alguien debe buscar con qué sujetar la llave en la casa abandonada.'
        :'Tienes el imán. En la casa habitada hay que encontrar con qué bajarlo.';
      if(combine?.enabled)actuate(combine);
    }else if(day){
      instruction.textContent='La cuerda tiene tres marcas. Sujétala donde te indique quien ve la llave desde el otro lado.';
      const group=el('fieldset','mansion-well-depth');
      group.append(el('legend',null,'Marca de la cuerda'));
      const row=el('div','mansion-well-choices');
      for(const n of [1,2,3]){
        const control=button(numerals[n],()=>perform({id:'profundidad'},{depth:n}),'mansion-piece');
        control.setAttribute('aria-label','Sujetar la cuerda en la marca '+numerals[n]);
        control.setAttribute('aria-pressed',String(depth===n));row.append(control);
      }
      group.append(row);choices.append(group);
    }else{
      const title=stage.wellMark?'Junto a la llave hay '+stage.wellMark+' incisiones. ':'';
      instruction.textContent=title+(depth?(reachLabels[stage.wellReach]||'La cuerda cuelga frente al saliente.'):'La cuerda todavía está arriba. Comunica la marca a la casa habitada.');
      if(fish&&depth)actuate(fish,'Acercar el imán a la llave');
    }
    section.append(instruction,choices);
    return section;
  }
  function wellMechanism(stage,actions,world,mode,draft,perform,submit,onRead){
    const puzzle=stage.wellPuzzle,day=world==='A',solo=mode==='solo';
    const recovered=stage.ready===true,turns=stage.wellDepth;
    const section=el('section','mansion-well');
    if(!recovered){
      const frame=el('figure','mansion-well-view'),photo=el('img','mansion-well-photo');
      frame.dataset.view=day?'day':'night';
      photo.width=850;photo.height=560;
      photo.src=day?'/mansion-room-3.webp':'/mansion-well-detail.webp';
      photo.alt=day?'El torno de madera y la manivela del patio.':'La llave de hierro sobre una repisa del pozo.';
      frame.append(photo,el('figcaption','mansion-well-caption',day?'Torno de la manivela':'Interior del pozo'));
      section.append(frame);
    }
    const instruction=text=>section.append(el('p','mansion-well-instruction',text));
    const stampText=stamp=>stamp.symbol+' y '+stamp.notches+' muescas';
    const opened=draft.wellOpened||={};
    function detail(kind,cls,title,text){
      const clue=(stage.evidence||[]).find(item=>item.role===world&&item.wellDetail===kind);
      const sheet=el('details',cls+' well-detail');
      sheet.dataset.wellDetail=kind;sheet.open=Boolean(opened[kind]);
      sheet.append(el('summary',null,title));
      const figure=clue&&window.MansionPozo?.evidence(clue);
      if(figure)sheet.append(figure);
      else if(clue?.image){
        const print=el('img','well-detail-print');
        print.src=clue.image;print.alt=clue.imageAlt||'';print.decoding='async';sheet.append(print);
      }
      if(text)sheet.append(el('p','well-detail-text',text));
      let wasOpen=sheet.open;
      sheet.addEventListener('toggle',()=>{
        if(!sheet.isConnected||sheet.open===wasOpen)return;
        wasOpen=sheet.open;opened[kind]=wasOpen;
        if(wasOpen&&clue)return onRead?.(clue);
      });
      return sheet;
    }
    if(recovered){
      if(!day){
        const stamp=puzzle.keyStamp;
        if(stamp){
          section.append(detail('keyStamp','well-key-stamp','Examinar el sello de la llave','La llave lleva '+stampText(stamp)+'.'));
        }
        instruction(solo?'Retén el signo y el número de muescas. Cambia a Casa habitada y compara esos dos detalles con las tres cerraduras.':
          'Describe a tu pareja el signo y el número de muescas. En Casa habitada podrá cotejarlos con las tres cerraduras.');
        return section;
      }
      instruction(solo?'Examina en Casa abandonada el sello de la llave recuperada. Compara aquí su signo y sus muescas antes de probar una cerradura.':
        'Pide a tu pareja que describa el signo y las muescas de la llave. Busca la cerradura que comparte ambos detalles.');
      const locks=puzzle.locks||[];
      const field=stage.controls?.find(control=>(!control.role||control.role==='A')&&locks.every(lock=>control.options?.some(option=>option.value===lock.value)));
      if(!locks.length||!field)return section;
      const register=detail('locks','well-lock-register','Comparar las tres cerraduras');
      const form=el('form','mansion-controls well-lock-form'),group=el('fieldset','well-lock-choices');
      group.append(el('legend',null,'¿En qué cerradura encaja la llave?'));
      const row=el('div','well-lock-row'),confirm=el('button','mansion-primary well-lock-submit','Probar la cerradura');
      confirm.type='submit';
      const entries=[];
      function drawSelection(){
        for(const [option,node] of entries)node.setAttribute('aria-pressed',String(draft[field.id]===option.value));
        confirm.disabled=!locks.some(option=>option.value===draft[field.id]);
      }
      for(const lock of locks){
        const choice=button('',()=>{draft[field.id]=lock.value;drawSelection();},'well-lock-option');
        choice.dataset.lock=lock.value;
        if(['rombo','círculo'].includes(lock.symbol)){
          const rubbing=el('span','well-lock-imprint'),notches=el('span','well-lock-notches');
          rubbing.setAttribute('aria-hidden','true');
          const shape=el('span','well-lock-shape');
          shape.dataset.shape=lock.symbol;
          for(let n=0;n<lock.notches;n++)notches.append(el('i'));
          rubbing.append(shape,notches);choice.append(rubbing);
        }
        choice.append(el('strong',null,lock.label),el('span',null,stampText(lock)));
        row.append(choice);entries.push([lock,choice]);
      }
      drawSelection();group.append(row);form.append(group,confirm);
      form.addEventListener('submit',event=>{
        event.preventDefault();
        if(locks.some(lock=>lock.value===draft[field.id]))submit({[field.id]:draft[field.id]});
      });
      register.append(form);section.append(register);return section;
    }
    if(day&&puzzle.drum){
      section.append(detail('drum','well-drum','Leer la placa del torno','Una vuelta completa desenrolla '+puzzle.drum.segmentsPerTurn+' tramos de cordón.'));
    }else if(!day&&puzzle.scale){
      section.append(detail('scale','well-scale','Examinar la escala del pozo',
        'El fondo es el cero. El brocal está a '+puzzle.scale.total+' tramos y la repisa de la llave a '+puzzle.scale.ledgeHeight+' tramos del fondo.'));
    }
    const byId=new Map(actions.map(action=>[action.id,action]));
    const pickup=byId.get(day?'cordon':'iman'),tie=byId.get('atar'),fish=byId.get('pescar');
    function operation(action,label,extra){
      if(!action||action.done)return;
      const pick=button(label||action.label,()=>perform(action,extra),'mansion-action');
      pick.dataset.wellAction=action.id;pick.disabled=action.enabled===false;
      section.append(pick);
    }
    if(pickup&&!pickup.done){
      instruction(day?'Recoge el cordón de la campana para preparar la sonda.':'Recoge el imán del cajón del herrero para preparar la sonda.');
      operation(pickup);return section;
    }
    if(day){
      if(!tie?.done){
        instruction(tie?.enabled?'Ya tienes el cordón y el imán. Átalos para preparar la sonda.':solo?
          'El cordón está preparado. Cambia a Casa abandonada para recoger el imán y vuelve al torno.':
          'El cordón está preparado. En Casa abandonada, tu pareja puede recoger el imán.');
        if(tie?.enabled)operation(tie);
        return section;
      }
      instruction(solo?'Consulta en Casa abandonada las alturas de la boca y la repisa. Vuelve al torno, calcula el descenso y fija las vueltas. Prueba la extracción desde la otra casa.':
        'Pide a tu pareja las alturas de la boca y la repisa. Calcula el descenso y fija las vueltas. Avísale cuando pueda intentar la extracción.');
      const group=el('fieldset','mansion-well-depth'),row=el('div','mansion-well-choices');
      group.append(el('legend',null,'Ajuste del torno'));
      for(const n of [1,2,3]){
        const turn=button(n+(n===1?' vuelta':' vueltas'),()=>perform({id:'profundidad'},{depth:n}),'mansion-piece');
        turn.dataset.turns=String(n);turn.setAttribute('aria-pressed',String(n===turns));row.append(turn);
      }
      group.append(row);section.append(group);
    }else{
      instruction(solo?('Anota las dos alturas. '+(fish?.enabled&&turns?'El torno está ajustado. Intenta sacar la llave cuando hayas contrastado las medidas.':
        'Cambia a Casa habitada para montar y ajustar el torno. Vuelve aquí para intentar sacar la llave.')):
        ('Comunica a tu pareja las dos alturas medidas desde el fondo. '+(fish?.enabled&&turns?'El torno está ajustado. Confirmad que podéis intentar la extracción.':'Espera a que haya montado la sonda y ajustado el torno.')));
      if(fish?.enabled&&turns)operation(fish,'Intentar sacar la llave',{depth:turns});
    }
    return section;
  }
  function elementLock(stage,field,world,mode,draft,submit,onRead){
    const section=el('section','mansion-element-lock');
    const ownPositions=field.wheelPositions,symbols=field.symbols;
    const ownDone=Boolean(stage.contributions?.[world]?.done),solo=mode==='solo';
    const otherHouse=world==='A'?'Casa abandonada':'Casa habitada';
    const clue=stage.evidence?.find(item=>item.role===world&&item.elementClue);
    if(clue){
      const reading=el('details','element-reference');
      reading.open=Boolean(draft.elementReadingOpen);
      reading.append(el('summary',null,world==='A'?'Examinar la placa de cera':'Consultar la tarjeta del químico'));
      const figure=window.MansionElementos?.evidence(clue);
      if(figure)reading.append(figure);
      else reading.append(el('p','element-observation',clue.text));
      let wasOpen=reading.open;
      reading.addEventListener('toggle',()=>{
        if(!reading.isConnected||wasOpen===reading.open)return;
        wasOpen=reading.open;draft.elementReadingOpen=wasOpen;
        if(wasOpen)return onRead?.(clue);
      });
      section.append(reading);
    }
    const exchange=world==='A'?
      (solo?'Sigue la flecha de la placa y anota cada figura con su número. Cambia a Casa abandonada para consultar la tarjeta. Vuelve aquí con los símbolos de las ruedas III y IV.':
        'Sigue la flecha de la placa y dicta cada figura con su número. Pide a tu pareja los símbolos que corresponden a las ruedas III y IV.'):
      (solo?'Busca en la placa de Casa habitada las figuras y sus números. Usa la leyenda de tu tarjeta para elegir los que abren el cajón y tradúcelos a símbolos en ese orden. Aquí ajustas I y II.':
        'Pide a tu pareja las figuras y los números en el orden de la flecha. Usa tu tarjeta para identificar los que abren el cajón. Traduce sus números a símbolos, comunica la serie y ajusta I y II.');
    section.append(el('p','element-exchange',exchange));
    const form=el('form','element-form'),board=el('div','element-wheels');
    const tokens=draft[field.id+'Tokens']||=[];
    const wheels=new Map(),choices=new Map();
    let active=ownPositions.includes(draft.elementPosition)?draft.elementPosition:ownPositions[0];
    const status=el('p','element-status');status.setAttribute('role','status');
    const palette=el('fieldset','element-palette'),legend=el('legend');
    const confirm=el('button','mansion-primary element-submit','Confirmar ruedas '+ownPositions.map(n=>roman[n-1]).join(' y '));
    confirm.type='submit';
    function show(){
      for(const [position,parts] of wheels){
        const chosen=position===active,index=ownPositions.indexOf(position);
        parts.button.setAttribute('aria-pressed',String(chosen));
        parts.value.textContent=tokens[index]||'—';
        parts.button.setAttribute('aria-label','Rueda '+roman[position-1]+', '+(tokens[index]||'sin ajustar')+'. Seleccionar rueda');
      }
      for(const [symbol,choice] of choices)choice.setAttribute('aria-pressed',String(symbol===tokens[ownPositions.indexOf(active)]));
      legend.textContent='Símbolo de la rueda '+roman[active-1];
      confirm.disabled=!ownPositions.every((_,i)=>symbols.includes(tokens[i]));
    }
    for(const [house,positions] of [['B',[1,2]],['A',[3,4]]]){
      const half=el('div','element-half');
      half.dataset.house=house;
      half.append(el('strong','element-house',house==='A'?'Casa habitada':'Casa abandonada'));
      const pair=el('div','element-wheel-pair');
      for(const pos of positions){
        const mine=ownPositions.includes(pos);
        const wheel=mine&&!ownDone?button('',()=>{active=pos;draft.elementPosition=pos;show();},'element-wheel'):el('div','element-wheel');
        wheel.dataset.position=String(pos);wheel.dataset.house=house;
        const value=el('span','element-window');
        if(mine&&!ownDone)wheels.set(pos,{button:wheel,value});
        else{
          value.textContent=stage.contributions?.[house]?.done?'✓':'—';
          wheel.setAttribute('aria-label','Rueda '+roman[pos-1]+(stage.contributions?.[house]?.done?', confirmada':', pendiente en la otra casa'));
        }
        wheel.append(el('span','element-numeral',roman[pos-1]),value);
        pair.append(wheel);
      }
      half.append(pair);board.append(half);
    }
    form.append(board);
    if(ownDone){
      status.textContent=solo?'Tus dos ruedas están confirmadas. Cambia a '+otherHouse+' para ajustar las otras dos.':
        'Tus dos ruedas están confirmadas. Cuando tu pareja confirme las suyas se abrirá el cajón.';
      form.append(status);section.append(form);return section;
    }
    form.append(el('p','element-wheel-help','Elige una de tus dos ruedas, coloca un símbolo y repite con la otra. Puedes revisar las dos antes de confirmar.'));
    palette.append(legend);
    const row=el('div','element-symbols');
    for(const symbol of symbols){
      const choice=button(symbol,()=>{
        tokens[ownPositions.indexOf(active)]=symbol;
        status.textContent='Rueda '+roman[active-1]+' ajustada a '+symbol+'.';
        show();
      },'element-symbol');
      choice.dataset.symbol=symbol;choices.set(symbol,choice);row.append(choice);
    }
    palette.append(row);form.append(palette,status,confirm);show();
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!ownPositions.every((_,i)=>symbols.includes(tokens[i])))return;
      const answer=ownPositions.map((_,i)=>tokens[i]).join('');
      draft[field.id]=answer;submit({[field.id]:answer});
    });
    section.append(form);return section;
  }
  function plateStation(stage,world,mode){
    const reference=world==='A',solo=mode==='solo',aligned=Boolean(stage.plateStatus?.aligned);
    const clue=stage.evidence?.find(item=>item.role===world&&item.plateClue);
    const directions=reference?(aligned?
      (solo?'La copia está alineada. Consulta en Casa abandonada qué objetos se conservan y en qué casillas. Vuelve aquí y señala en tu placa la casilla del objeto que falta en la copia.':
        'La copia ya está alineada. Pide a tu pareja que nombre los objetos que ve y sus casillas. En tu placa, señala la casilla del objeto que falta en su copia.'):
      (solo?'Abre la placa de referencia y anota las casillas de los clavos. Cambia a Casa abandonada para alinear la copia con esas marcas.':
        'Abre la placa de referencia y comunica a tu pareja las casillas de los clavos. Cuando alinee su copia, podréis comparar los objetos.')):
      (aligned?(solo?'La copia está alineada. Fíjate en los objetos y sus casillas. Cambia a Casa habitada para señalar qué objeto falta en esta copia.':
        'La copia está alineada. Comunica a tu pareja qué objetos ves y en qué casillas han quedado, para que pueda señalar el que falta.'):
      (solo?'Consulta primero las casillas de los clavos en Casa habitada. Mueve esta copia hasta que los clavos coincidan y confirma su posición.':
        'Pide a tu pareja las casillas de los clavos de referencia. Mueve la copia, observa dónde quedan los clavos y confirma cuando coincidan.'));
    return {prefix:'plate',plugin:window.MansionPlacas,clue,directions,foldAfterRead:true,
      openLabel:reference?'Examinar mi placa de referencia':'Examinar mi copia de la placa',
      reopenLabel:reference?'Volver a ver la placa de referencia original':'Volver a ver la copia sin desplazar',
      deskLabel:latest=>reference?(latest.plateStatus?.aligned?'Señala el objeto que falta':'Placa fija de referencia'):
        (latest.plateStatus?.aligned?'Copia alineada':'Copia que puedes desplazar')};
  }
  function greenhouseStation(stage,world,mode){
    const lamp=world==='A',solo=mode==='solo',sent=Boolean(stage.greenhouseStatus?.sent);
    const clue=stage.evidence?.find(item=>item.role===world&&item.greenhouseClue);
    let directions;
    if(lamp&&sent){
      directions=solo?'Ya has transmitido la señal. Cambia a Casa abandonada para leer los destellos y preparar el recorrido del carro.':
        'Has transmitido la señal. Tu pareja puede leer los tres destellos y ajustar los desvíos del carro.';
    }else if(lamp){
      directions=solo?'Examina la hoja marcada en Casa abandonada. Vuelve aquí, busca su silueta en la libreta y compón sus tres destellos en la lámpara.':
        'Pide a tu pareja que describa la hoja marcada. Busca esa silueta en tu libreta, compón los tres destellos en orden y transmite la señal.';
    }else if(sent){
      directions='La lámpara ha transmitido tres destellos. Lee la señal recibida, consulta la regla del cristal y ajusta los tres desvíos antes de confirmar el recorrido del carro.';
    }else{
      directions=solo?'Observa el borde de la hoja marcada. Cambia a Casa habitada para identificarla en la libreta y enviar su señal. Después podrás guiar el carro desde aquí.':
        'Describe a tu pareja el borde de la hoja marcada. Mientras busca la señal en su libreta, examina los tres desvíos que guiarán el carro.';
    }
    return {prefix:'greenhouse',plugin:window.MansionInvernadero,clue,directions,
      openLabel:lamp?'Examinar la libreta de la lámpara':'Examinar la hoja marcada y el cristal',
      reopenLabel:lamp?'Consultar la libreta de la lámpara':'Consultar la hoja marcada y el cristal'};
  }
  function irrigationStation(stage,world,mode){
    const home=world==='A',solo=mode==='solo',clue=stage.evidence?.find(item=>item.role===world&&item.irrigationClue);
    const directions=home?(solo?
      'Examina en Casa abandonada la planta que sigue viva. Busca aquí en el herbario la hoja y la flor que observaste. El plano te servirá después para llevar el agua a su maceta.':
      'Pide a tu pareja que describa dos rasgos de la rama. Compáralos con el herbario y consulta en el plano adónde vuelven los ramales.'):
      (solo?'Fíjate en la forma de las hojas y busca un segundo rasgo, como la espiga o el borde. Recuerda ambos detalles para identificar la planta en el herbario de Casa habitada.':
        'Describe a tu pareja la forma de las hojas y otro rasgo de la rama. En su casa están el herbario y el plano de los retornos.');
    return {prefix:'irrigation',plugin:window.MansionRiego,clue,directions,
      openLabel:home?'Abrir el herbario y el plano del riego':'Examinar la rama y las llaves de riego',
      reopenLabel:home?'Consultar el herbario y el plano':'Consultar la rama y las marcas de las llaves'};
  }
  function inspectedStation({stage,world,mode,draft,observedEvidence,submit,perform,onRead},view){
    const {prefix,plugin,clue}=view,section=el('section','mansion-'+prefix+'-work');
    if(!clue)return section;
    const saved=observedEvidence?.some(item=>item.world===world&&item.id===clue.id);
    const memory=draft.stationReading||={};
    section.append(el('p',prefix+'-exchange',view.directions));
    const reading=el('details',prefix+'-reference');
    reading.open=Boolean(memory.open);
    const summary=el('summary',null,saved||memory.read?view.reopenLabel:view.openLabel);
    reading.append(summary);
    const illustration=plugin.evidence(clue);
    if(illustration)reading.append(illustration);
    else reading.append(el('p',null,clue.text));
    const message=el('p',prefix+'-read-status');message.setAttribute('role','status');
    const desk=el('div',prefix+'-desk');
    function showDesk(currentStage,currentNotes){
      const board=plugin.workbench({stage:currentStage,world,mode,draft,submit,perform,clue,observedEvidence:currentNotes});
      if(view.deskLabel)desk.replaceChildren(el('h4',prefix+'-desk-title',view.deskLabel(currentStage)),board);
      else desk.replaceChildren(board);
      desk.hidden=false;desk.inert=false;
    }
    desk.hidden=true;desk.inert=true;
    if(saved||memory.read)showDesk(stage,observedEvidence);
    let wasOpen=reading.open;
    reading.addEventListener('toggle',async()=>{
      if(!reading.isConnected||wasOpen===reading.open)return;
      wasOpen=reading.open;memory.open=wasOpen;
      if(!wasOpen)return;
      const firstReading=!memory.read&&!saved;
      const after=await onRead?.(clue);
      if(!reading.isConnected)return;
      if(!after?.stage){
        if(desk.hidden)message.textContent='La observación no se ha guardado. Cierra este detalle y vuelve a abrirlo para reintentar.';
        return;
      }
      if(after.stage.sceneEncounter!==stage.sceneEncounter)return;
      memory.read=true;
      message.textContent='';
      if(desk.hidden||Boolean(stage.plateStatus?.canOverlay)!==Boolean(after.stage.plateStatus?.canOverlay))
        showDesk(after.stage,after.observedEvidence);
      summary.textContent=view.reopenLabel;
      if(view.foldAfterRead&&firstReading&&reading.open){
        const focusInside=reading.contains(document.activeElement);
        wasOpen=false;memory.open=false;reading.open=false;
        if(focusInside)summary.focus();
      }
    });
    section.append(reading,message,desk);return section;
  }
  function salonEncounter(stage,world,mode,draft,spoken,readClue){
    const inhabited=world==='A',ownClues=(stage.evidence||[]).filter(item=>item.role===world);
    const clue=ownClues.find(item=>inhabited?item.dialogue?.length:item.inscription)||ownClues[0];
    const desk=el('section','mansion-salon-encounter');
    if(stage.brief)desk.append(el('p','mansion-encounter-brief',stage.brief));
    if(!inhabited&&window.MansionEvidence?.portrait){
      desk.append(window.MansionEvidence.portrait(draft,clue?[clue]:[],readClue));
    }else{
      const scene=el('figure','mansion-encounter-scene'),image=el('img','mansion-encounter-image');
      scene.append(image);desk.append(scene);
      const notes=el('div','mansion-encounter-dialogue');
      const inspect=button('',()=>{
        draft.turned=!draft.turned;paint();
        if(draft.turned)return readClue(clue);
      },'mansion-primary mansion-encounter-open');
      if(inhabited&&spoken)draft.turned=true;
      function paint(){
        const open=Boolean(draft.turned);
        image.src=inhabited?'/mansion-salon-con-elias.webp':open?clue?.image||'/mansion-evidence-reverso.webp':clue?.frontImage||'/mansion-photo.webp';
        image.alt=inhabited?'Elías, sentado junto al fuego en el salón, sostiene el álbum sobre las rodillas.':open?clue?.imageAlt||'Dibujo en el reverso de la fotografía.':clue?.frontAlt||'Retrato familiar de dos niños ante la verja.';
        notes.hidden=!open;notes.replaceChildren();
        if(open&&clue){
          if(inhabited){
            notes.append(el('h4','mansion-dialogue-speaker','Elías'));
            const lines=clue.dialogue?.length?clue.dialogue:[clue.text];
            for(const line of lines)if(line)notes.append(el('p',null,line));
          }else notes.append(el('p',null,clue.text));
        }
        inspect.textContent=inhabited?(open?'Cerrar conversación':'Hablar con Elías'):(open?'Ver el anverso':'Girar la fotografía');
        inspect.setAttribute('aria-expanded',String(open));
      }
      paint();desk.append(inspect,notes);
    }
    const directions=inhabited?(mode==='duo'?'Cuéntale a tu pareja dónde sitúa Elías el recuerdo. Pídele que describa el dibujo del reverso para elegir la figura que le entregarás.':
      'Fíjate en el lugar que recuerda Elías. En Casa abandonada, gira la fotografía. Vuelve aquí para elegir la figura que le entregarás.'):
      (mode==='duo'?'Describe a tu pareja el dibujo del reverso. Pregúntale dónde sitúa Elías el recuerdo para completar el álbum.':
        'Fíjate en el dibujo del reverso. En Casa habitada, habla con Elías. Vuelve aquí para anotar en el álbum el lugar que recuerda.');
    desk.append(el('p','mansion-encounter-exchange',directions));
    return desk;
  }
  function render({stage,draft,actions,submit,perform,world,mode,inventory,mission,onRead,observedEvidence,encounterRead,encounterSpoken,soundControls,playerName,guardianNotes,continueLock,readEvidence}) {
    const encounterKind={elias:'guardian',placas:'fotografias'}[stage.sceneEncounter]||stage.sceneEncounter;
    const standard=encounterKind?mechanisms.find(([key])=>key===encounterKind):mechanisms[Number(stage.number)-1];
    const [kind,title,symbol]=mission?['mission','Resolver la misión','◇']:encounterKind?
      [encounterKind,stage.title||standard?.[1],standard?.[2]||'◇']:standard||['mesa',stage.title,'◇'];
    const box=el('section','mansion-puzzle');box.dataset.kind=kind;
    const heading=el('h3','mansion-puzzle-title',kind==='guardian'?(world==='A'?'Conversación con Elías':'La fotografía del salón'):title);heading.tabIndex=-1;
    box.append(heading);
    const contribution=stage.contributions?.[world];
    const fields=(stage.controls||[]).filter(field=>!field.role||field.role==='both'||field.role===world);
    if(kind==='morse'&&fields.length===1&&window.MansionTelegraph){
      const station=window.MansionTelegraph.render({field:fields[0],stage,draft,world,mode,submit,soundControls,el,button});
      if(station){
        heading.textContent=world==='A'?'Receptor de la segunda transmisión':'Mesa de transcripción';
        box.dataset.telegraph='true';box.dataset.workbench='telegraph';
        box.append(station);
        return box;
      }
    }
    const adaRadio=kind==='radio'&&fields.some(field=>field.id==='division'||field.id==='frecuencia');
    if(adaRadio)heading.textContent=world==='B'?'Banco de calibración':'Receptor de onda media';
    if(!mission&&stage.sceneEncounter==='correo'&&window.MansionCorreo){
      box.dataset.workbench='correo';
      box.append(window.MansionCorreo.scene({stage,world,mode,draft,perform,onRead,observedEvidence}));return box;
    }
    if(!mission&&stage.sceneEncounter==='eco'&&window.MansionEco){
      box.dataset.workbench='eco';
      box.append(window.MansionEco.scene({stage,world,mode,draft,perform,onRead,observedEvidence}));
      return box;
    }
    let station;
    if(!mission&&stage.sceneEncounter==='placas'&&window.MansionPlacas)station=plateStation(stage,world,mode);
    if(!mission&&stage.sceneEncounter==='invernadero'&&window.MansionInvernadero)station=greenhouseStation(stage,world,mode);
    if(!mission&&stage.sceneEncounter==='riego'&&window.MansionRiego)station=irrigationStation(stage,world,mode);
    if(station){
      heading.textContent=stage.title;box.dataset.workbench=stage.sceneEncounter;
      box.append(inspectedStation({stage,world,mode,draft,observedEvidence,submit,perform,onRead},station));return box;
    }
    const wheelField=stage.sceneEncounter==='elementos'&&!mission&&fields.find(field=>field.wheelPositions?.length===2&&field.symbols?.length);
    if(wheelField){
      heading.textContent=stage.title;box.dataset.workbench='elementos';
      box.append(elementLock(stage,wheelField,world,mode,draft,submit,onRead));return box;
    }
    if(kind==='escudos' && fields.length && fields.every(field=>/^escudo[1-4]$/.test(field.id)&&field.options?.length&&field.options.every(option=>guardianArt.has(option.value)))){
      if(contribution?.done){
        box.dataset.guardianState='confirmed';
        heading.textContent='Has abierto el pestillo de la '+rackHouses[world].title.toLowerCase();
        box.append(guardianResult(contribution,world,mode,continueLock,readEvidence));return box;
      }
      heading.textContent='El llavero del vestíbulo';
      box.append(guardianLock(fields,draft,stage,world,mode,submit,playerName,guardianNotes));return box;
    }
    if(contribution?.objective&&kind!=='guardian')box.append(el('p','mansion-role-objective',contribution.objective));
    const clockClue=kind==='reloj'&&!mission&&stage.evidence?.find(clue=>clue.role===world&&clue.clockTrace);
    if(clockClue&&window.MansionReloj)box.append(window.MansionReloj.reading(clockClue,world,mode,draft,onRead));
    const realWell=kind==='pozo'&&Number.isInteger(stage.wellDepth);
    if(realWell&&stage.wellPuzzle){
      box.append(wellMechanism(stage,actions||[],world,mode,draft,perform,submit,onRead));return box;
    }
    if(realWell)box.append(legacyWellMechanism(stage,actions||[],world,perform));
    const plates=kind==='fotografias'?(window.MansionEvidence?.plates(draft,world,stage.evidence)??spatialPhoto(draft,world,stage.evidence)):null;
    if(plates)box.append(plates.node);
    let encounterForm;
    if(kind==='guardian'){
      const spoken=world==='A'&&encounterSpoken;
      if(encounterRead||spoken||draft.turned)draft.encounterRead=true;
      box.append(salonEncounter(stage,world,mode,draft,spoken||encounterRead,clue=>{
        draft.encounterRead=true;
        if(encounterForm){encounterForm.hidden=false;encounterForm.inert=false;}
        return clue?onRead?.(clue):undefined;
      }));
    }else if(mission&&stage.id==='nox'){
      const image=el('img','mansion-character');
      image.src='/mansion-nox.webp';image.alt='Nox en la mansión';
      image.style.cssText='display:block;width:min(100%,24rem);max-height:14rem;object-fit:cover';box.append(image);
    }
    if(kind==='acta'){
      const evidence=(stage.evidence||[]).filter(clue=>clue.role===world);
      const openCopies=draft.openCopies||={};
      for(const [index,clue] of evidence.entries()){
        const key=clue.id||String(index);
        const copy=el('details','mansion-reference');copy.append(el('summary',null,clue.title));
        copy.open=Boolean(openCopies[key]);
        copy.addEventListener('toggle',()=>{
          if(!copy.isConnected)return;
          openCopies[key]=copy.open;
          if(copy.open)return onRead?.(clue);
        });
        const parts=clue.text.split(/\s+(?=Copia (?:azul|ocre))/i);
        for(const part of parts)copy.append(el('blockquote',null,part));box.append(copy);
      }
    }
    if(!realWell&&['pozo','riego','vias','presencia','intercambio'].includes(kind)){
      const bench=el('div','mansion-device-rack'),objects=inventory||[];
      bench.append(el('h4',null,'Objetos sobre la mesa'));
      if(objects.length){
        const pieces=el('ul','mansion-pieces');
        for(const object of objects)pieces.append(el('li','mansion-piece',object.title));bench.append(pieces);
      }else bench.append(el('p','mansion-reference','La mesa está vacía.'));
      box.append(bench);
    }
    if(stage.panelStatus)box.append(el('p','mansion-readout',['A','B'].map(id=>'Panel '+id+' · '+(stage.panelStatus[id]?'enclavado':'pendiente')).join(' / ')));
    const actionBox=el('div','mansion-pieces');
    for(const action of realWell?[]:actions||[]){
      const control=button('',()=>perform(action),'mansion-action');
      const icon=el('span','mansion-symbol',symbol);icon.setAttribute('aria-hidden','true');
      control.disabled=action.done===true||action.enabled===false;
      if(action.reason)control.title=action.reason;
      control.append(icon,el('span','mansion-piece-label',action.label+(action.done?' · Hecho':'')));actionBox.append(control);
    }
    if(actionBox.childElementCount)box.append(actionBox);
    if(realWell&&!stage.ready)return box;
    if(contribution?.done){
      const other=world==='B'?'la casa habitada':'la casa abandonada';
      const nextHouse=mode==='solo'?'Cambia a '+other+' para completar la transmisión.':'Falta la confirmación de '+other+'.';
      const confirmation=el('p','mansion-readout',adaRadio?(world==='B'?'División calibrada. ':'Frecuencia fijada. ')+nextHouse:'Tu parte está resuelta. El mecanismo conserva tu ajuste mientras se resuelve la otra casa.');
      confirmation.setAttribute('role','status');box.append(confirmation);return box;
    }
    {
      const form=el('form','mansion-controls');
      if(kind==='guardian'){
        encounterForm=form;
        form.hidden=!draft.encounterRead;form.inert=form.hidden;
      }
      for(const original of fields){
        const field=kind==='paneles'&&original.id==='panel'?{...original,options:original.options.filter(option=>option.value===world)}:original;
        if(field.id==='panel' && !field.options?.length){
          box.append(el('p','mansion-readout','El panel de esta realidad está enclavado. El segundo panel se acciona desde la otra casa.'));return box;
        }
        const isChoice=Array.isArray(field.options)&&field.options.length;
        let control;
        if(!isChoice&&kind==='reloj')control=clock(field,draft);
        else if(adaRadio&&window.MansionAtrezo&&(field.id==='frecuencia'||field.id==='division'))control=window.MansionAtrezo.radio(field,draft);
        else if(!isChoice&&kind==='radio')control=frequency(field,draft);
        else if(!isChoice&&kind==='morse')control=morse(field,draft);
        else if(!isChoice&&kind==='elementos'&&field.symbols?.length)control=sequence(field,draft,field.symbols);
        else if(!isChoice&&kind==='fotografias'&&field.id==='casilla'){
          const cells=[1,2,3].flatMap(row=>['A','B','C','D'].map(col=>({value:col+row,label:col+row})));
          control=tiles({...field,options:cells},draft,kind);
        }else control=!isChoice?textField(field,draft):dialKinds.has(kind)?dial(field,draft,kind):kind==='radio'&&field.id==='frecuencia'?tuned(field,draft):tiles(field,draft,kind,field.id==='ajuste'?plates?.redraw:null);
        form.append(control);
      }
      const submitLabel=clockClue?(world==='A'?'Confirmar los minutos':'Confirmar la hora'):kind==='guardian'?(world==='A'?'Entregar la figura a Elías':'Anotar el lugar del recuerdo'):stage.submitLabel;
      const send=el('button','mansion-primary',submitLabel||(adaRadio?(world==='B'?'Fijar la división':'Fijar la frecuencia'):realWell?'Probar la cerradura':contribution?'Comprobar mi parte':'Comprobar el mecanismo'));send.type='submit';
      if(stage.ready===false){send.disabled=true;form.append(el('p','mansion-reference','Completa primero las manipulaciones del escenario en ambas casas.'));}
      const note=el('p','mansion-status');note.setAttribute('role','status');note.tabIndex=-1;
      form.append(send,note);
      form.addEventListener('submit',event=>{
        event.preventDefault();
        if(stage.ready===false||kind==='guardian'&&!draft.encounterRead)return;
        const names=fields.map(field=>field.id);
        const answers=Object.fromEntries(names.map(id=>[id,draft[id]]));
        const valid=window.MotorAventuras?.intentoValido?.({tipo:'campos',campos:names},answers)
          ?? names.every(id=>typeof answers[id]==='string'&&answers[id].trim());
        if(!valid){
          const missing=fields.find(field=>!String(answers[field.id]??'').trim());
          note.textContent=missing?'Falta ajustar '+missing.label+'.':'Revisa el ajuste del mecanismo.';
          note.focus();return;
        }
        submit(answers);
      });
      box.append(form);
    }
    return box;
  }
  window.MansionPuzzles=Object.freeze({render});
})();
