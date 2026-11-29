(() => {
  'use strict';
  const romans=['I','II','III'];
  const leaves={
    lobulada:{label:'Hoja de tres lóbulos redondeados',path:'M40 73C31 64 14 62 9 51C1 32 17 22 29 36C25 13 32 5 40 5C51 5 56 18 51 36C64 22 80 33 72 50C67 62 49 65 40 73Z'},
    dentada:{label:'Hoja de borde dentado',path:'M40 72L32 64 27 65 28 59 20 60 22 54 15 53 19 48 12 46 17 41 13 37 19 35 16 31 23 28 20 25 27 23 26 18 32 17 31 13 37 12 40 3 43 12 47 13 46 18 52 18 51 23 59 25 56 29 64 32 61 36 69 39 64 43 71 47 64 49 67 54 60 54 62 61 54 60 54 66 47 64Z'},
    aguja:{label:'Hoja larga y estrecha en aguja',path:'M40 75Q34 50 45 5Q45 53 40 75Z'}
  };
  const validPulse=value=>value==='corto'||value==='largo';
  const validSide=value=>value==='izquierda'||value==='derecha';
  const isLong=value=>value==='largo';
  const pulseLabel=value=>isLong(value)?'Largo':'Corto';
  function node(tag,cls,text){
    const result=document.createElement(tag);
    if(cls)result.className=cls;
    if(text!==undefined)result.textContent=text;
    return result;
  }
  function button(label,cls,action){
    const control=node('button',cls,label);control.type='button';
    control.addEventListener('click',action);return control;
  }
  function svg(width,height,art){
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" font-family="Georgia,serif">'+art+'</svg>');
  }
  function leafArt(shape){
    return '<path d="'+leaves[shape].path+'" fill="#638070" stroke="#342f20" stroke-width="1.7"/><path d="M40 79C42 63 40 43 40 18" fill="none" stroke="#d6d2a5" stroke-width="1.8"/>';
  }
  function leaf(shape){
    const image=node('img','greenhouse-leaf');
    image.src=svg(80,82,leafArt(shape));image.alt=leaves[shape].label;return image;
  }
  function stripValid(strip){
    return strip&&Object.hasOwn(leaves,strip.shape)&&Array.isArray(strip.pulses)&&strip.pulses.length===3&&strip.pulses.every(validPulse);
  }
  function validStrips(clue){return clue?.kind==='strips'&&Array.isArray(clue.strips)&&clue.strips.length===3&&clue.strips.every(stripValid);}
  function validGlass(clue){
    return clue?.kind==='glass'&&Object.hasOwn(leaves,clue.shape)&&clue.switches?.length===3&&
      clue.switches.every(entry=>Number.isInteger(entry.position)&&entry.position>=1&&entry.position<=3&&validSide(entry.corto)&&validSide(entry.largo));
  }
  function miniPulse(value){
    const part=node('span','greenhouse-mini-pulse'),line=node('i','greenhouse-mini-line');
    part.dataset.beat=isLong(value)?'long':'short';line.setAttribute('aria-hidden','true');
    part.append(line,node('span',null,pulseLabel(value)));
    return part;
  }
  function evidence(item){
    const clue=item?.greenhouseClue,figure=node('figure','greenhouse-evidence');
    if(validStrips(clue)){
      figure.dataset.kind='strips';
      figure.append(node('figcaption',null,'Tiras del manipulador'));
      const strips=node('div','greenhouse-strips');
      for(const strip of clue.strips){
        const row=node('div','greenhouse-strip'),picture=leaf(strip.shape),name=node('span','greenhouse-leaf-name',leaves[strip.shape].label);
        picture.alt='';row.append(picture,name);
        const beats=node('div','greenhouse-mini-tape');
        for(const pulse of strip.pulses)beats.append(miniPulse(pulse));
        row.append(beats);strips.append(row);
      }
      figure.append(strips);return figure;
    }
    if(validGlass(clue)){
      figure.dataset.kind='glass';
      figure.append(node('figcaption',null,'Grabado del cristal'));
      const pane=node('div','greenhouse-glass'),stamp=node('div','greenhouse-leaf-imprint'),picture=leaf(clue.shape);
      picture.alt='';stamp.append(picture,node('strong',null,leaves[clue.shape].label));
      const table=node('table','greenhouse-key'),head=node('thead'),titles=node('tr'),body=node('tbody');
      for(const label of ['Desvío','Corto','Largo']){
        const th=node('th',null,label);th.scope='col';titles.append(th);
      }
      head.append(titles);
      for(const entry of [...clue.switches].sort((a,b)=>a.position-b.position)){
        const tr=node('tr'),name=node('th',null,romans[entry.position-1]);name.scope='row';tr.append(name);
        for(const duration of ['corto','largo']){
          const value=entry[duration],td=node('td'),arrow=node('b','greenhouse-direction-icon',value==='izquierda'?'↙':'↘');
          arrow.setAttribute('aria-hidden','true');td.append(arrow,node('span',null,value));tr.append(td);
        }
        body.append(tr);
      }
      table.append(head,body);pane.append(stamp,table);figure.append(pane);return figure;
    }
    return null;
  }
  function thumbnail(item){
    const clue=item?.greenhouseClue;
    if(validStrips(clue)){
      let art='<rect width="180" height="120" fill="#5e5136"/>';
      for(const [r,strip] of clue.strips.entries()){
        const y=5+r*38;
        art+='<rect x="5" y="'+y+'" width="170" height="34" rx="4" fill="#dfc895"/><g transform="translate(16 '+y+') scale(.4)">'+leafArt(strip.shape)+'</g>';
        for(const [c,p] of strip.pulses.entries())art+='<rect x="'+(62+c*34)+'" y="'+(y+15)+'" width="'+(isLong(p)?23:7)+'" height="5" rx="2" fill="#463c2d"/>';
      }
      return svg(180,120,art);
    }
    if(validGlass(clue)){
      let art='<rect width="180" height="120" fill="#646856"/><rect x="5" y="5" width="170" height="110" rx="3" fill="#d1dace"/><g transform="translate(0 19)">'+leafArt(clue.shape)+'</g>';
      for(const entry of clue.switches){
        const y=25+32*(entry.position-1);
        art+='<text x="81" y="'+(y+4)+'" fill="#2b372d" font-size="13">'+romans[entry.position-1]+'</text>';
        for(const [i,p] of ['corto','largo'].entries()){
          const x=109+35*i,l=entry[p]==='izquierda'?-1:1;
          art+='<path d="M'+x+' '+(y-8)+'v5l'+(9*l)+' 10h'+(-6*l)+'m'+(6*l)+' 0v-6" fill="none" stroke="#334735" stroke-width="2.6"/>';
        }
      }
      return svg(180,120,art);
    }
    return '';
  }
  function signalPanel(title){
    const box=node('section','greenhouse-signal'),heading=node('h4','greenhouse-signal-title',title);
    const slots=node('ol','greenhouse-tape'),parts=[];
    for(let i=0;i<3;i++){
      const slot=node('li','greenhouse-beat'),ordinal=node('small',null,romans[i]);
      const line=node('i','greenhouse-duration'),name=node('span','greenhouse-beat-name');
      line.setAttribute('aria-hidden','true');
      slot.append(ordinal,line,name);slots.append(slot);parts.push({slot,name});
    }
    const status=node('p','greenhouse-play-status');status.setAttribute('role','status');
    let pulses=[],playing=false,timer=null;
    const replay=button('Reproducir despacio','mansion-secondary greenhouse-replay',()=>{
      if(playing){stop();status.textContent='Reproducción detenida.';return;}
      if(!pulses.length)return;
      const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches===true;
      playing=true;replay.textContent='Detener la reproducción';
      let index=0;
      function next(){
        if(box.isConnected===false){stop();return;}
        if(index>=pulses.length){stop();status.textContent='Fin de la señal.';return;}
        const pulse=pulses[index],{slot}=parts[index];
        slot.dataset.playing=reduced?'read':'lit';
        status.textContent='Pulso '+(index+1)+' de '+pulses.length+' · '+pulseLabel(pulse)+'.';
        timer=setTimeout(()=>{
          delete slot.dataset.playing;
          index++;timer=setTimeout(next,550);
        },isLong(pulse)?1800:750);
      }
      next();
    });
    function stop(){
      if(timer!==null)clearTimeout(timer);
      timer=null;playing=false;replay.textContent='Reproducir despacio';
      for(const {slot} of parts)delete slot.dataset.playing;
    }
    function update(values){
      stop();status.textContent='';pulses=[...values];
      parts.forEach(({slot,name},i)=>{
        const pulse=pulses[i];slot.dataset.beat=pulse?(isLong(pulse)?'long':'short'):'empty';
        name.textContent=pulse?pulseLabel(pulse):'Pendiente';
      });
      replay.disabled=!pulses.length;
    }
    box.append(heading,slots,replay,status);update([]);
    return {box,update};
  }
  function transmitter(stage,draft,submit){
    const panel=node('section','greenhouse-workbench greenhouse-transmitter');
    const fields=['pulso1','pulso2','pulso3'];
    const controls=stage.controls||[],status=stage.greenhouseStatus||{};
    const confirmed=Boolean(status.sent||stage.contributions?.A?.done);
    const signal=signalPanel(confirmed?'Señal transmitida':'Tu secuencia');
    const stored=confirmed&&Array.isArray(status.pulses)?status.pulses:draft.greenhousePulses;
    const values=Array.isArray(stored)?stored.filter(validPulse).slice(0,3):[];
    const lever=node('div','greenhouse-lever');
    lever.setAttribute('aria-hidden','true');
    for(const cls of ['lever-frame','lever-coil','lever-point','lever-pivot','lever-arm','lever-lamp'])
      lever.append(node('span',cls));
    const head=node('h4','greenhouse-desk-title','Palanca del telégrafo');
    panel.append(head,lever);
    if(confirmed){
      if(values.length===3){signal.update(values);panel.append(signal.box);}
      panel.append(node('p','greenhouse-receipt','Transmisión confirmada en la otra casa.'));
      return panel;
    }
    const pad=node('div','greenhouse-pulse-pad'),tools=node('div','greenhouse-edit');
    let stroke=0;
    const push=pulse=>{
      if(values.length>=3)return;
      values.push(pulse);
      stroke=1-stroke;lever.dataset.stroke=String(stroke);lever.dataset.duration=pulse;
      draw();
    };
    const keys=['corto','largo'].map(pulse=>{
      const key=button('Pulso '+pulse,'mansion-secondary greenhouse-pulse',()=>push(pulse));
      key.dataset.pulse=pulse;pad.append(key);return key;
    });
    const undo=button('Deshacer último','mansion-secondary greenhouse-undo',()=>{values.pop();draw();});
    const repeat=button('Repetir último','mansion-secondary greenhouse-repeat',()=>{if(values.length)push(values.at(-1));});
    const send=button('Transmitir los tres pulsos','mansion-primary greenhouse-transmit',()=>{
      if(values.length===3&&!send.disabled)return submit(Object.fromEntries(fields.map((id,i)=>[id,values[i]])));
    });
    tools.append(undo,repeat);panel.append(pad,tools,signal.box,send);
    function draw(){
      draft.greenhousePulses=[...values];signal.update(values);
      const full=values.length===3;
      for(const key of keys)key.disabled=full;
      undo.disabled=!values.length;repeat.disabled=!values.length||full;
      send.disabled=!full||!fields.every(id=>controls.some(field=>field.id===id));
    }
    draw();return panel;
  }

  function routePicture(values){
    const width=360,rows=[21,66,111,156],point=(level,index)=>width*(index+.5)/(2**level);
    let art='<rect width="360" height="187" rx="8" fill="#263c32"/><rect x="3" y="3" width="354" height="181" rx="7" fill="none" stroke="#b6ae84"/>';
    function branch(level,index,side){
      const start=point(level,index),end=point(level+1,2*index+side),a=rows[level],b=rows[level+1],mid=(a+b)/2;
      return 'M'+start+' '+a+'C'+start+' '+mid+' '+end+' '+mid+' '+end+' '+b;
    }
    for(let level=0;level<3;level++)for(let index=0;index<2**level;index++)for(let side=0;side<=1;side++){
      art+='<path d="'+branch(level,index,side)+'" fill="none" stroke="#7c9080" stroke-width="3"/>';
    }
    let paths=[0],complete=true;
    for(let level=0;level<3;level++){
      const choice=values[level],next=[];
      if(!validSide(choice))complete=false;
      for(const index of paths){
        art+='<circle cx="'+point(level,index)+'" cy="'+rows[level]+'" r="3.5" fill="#e1d9ba"/>';
        for(const side of [0,1]){
          if(validSide(choice)&&side!==(choice==='derecha'?1:0))continue;
          next.push(index*2+side);
          if(validSide(choice))art+='<path d="'+branch(level,index,side)+'" fill="none" stroke="#ffe397" stroke-width="4"'+(complete?'':' stroke-dasharray="4 3"')+'/>';
        }
      }
      paths=next;
    }
    for(let i=0;i<8;i++){
      const x=point(3,i),lit=complete&&paths.includes(i);
      art+='<circle cx="'+x+'" cy="157" r="6.5" fill="'+(lit?'#ffdf7f':'#637768')+'" stroke="'+(lit?'#fff6d3':'#a1ae99')+'" stroke-width="1.5"/>'+
        '<text x="'+x+'" y="177" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#f5eccd">'+(i+1)+'</text>';
    }
    return svg(width,187,art);
  }
  function receiver(stage,draft,submit){
    const panel=node('section','greenhouse-workbench greenhouse-receiver'),status=stage.greenhouseStatus||{};
    panel.append(node('h4','greenhouse-desk-title','Carril de la vagoneta'));
    const pulses=Array.isArray(status.pulses)&&status.pulses.length===3&&status.pulses.every(validPulse)?status.pulses:null;
    if(status.sent&&pulses){
      const signal=signalPanel('Señal recibida');signal.update(pulses);panel.append(signal.box);
    }else panel.append(node('p','greenhouse-wait','El receptor espera una transmisión de tres pulsos.'));
    const ids=['aguja1','aguja2','aguja3'],values=ids.map(id=>validSide(draft[id])?draft[id]:null);
    const route=node('figure','greenhouse-route'),image=node('img','greenhouse-track'),caption=node('figcaption','greenhouse-route-caption');
    const switches=node('div','greenhouse-switches'),choices=[];
    route.append(image,caption);panel.append(route);
    const confirmed=Boolean(stage.contributions?.B?.done);
    for(let i=0;i<3;i++){
      const control=button(undefined,'greenhouse-switch',()=>{
        if(confirmed)return;
        values[i]=values[i]==='izquierda'?'derecha':'izquierda';
        draft[ids[i]]=values[i];draw();
      });
      const name=node('small',null,'Desvío '+romans[i]),hand=node('span','greenhouse-switch-hand'),position=node('span','greenhouse-side');
      hand.setAttribute('aria-hidden','true');
      control.dataset.greenhouseSwitch=String(i+1);
      control.append(name,hand,position);control.disabled=confirmed;
      choices.push({control,position});switches.append(control);
    }
    panel.append(switches);
    const ready=Boolean(status.sent&&pulses&&ids.every(id=>stage.controls?.some(field=>field.id===id))&&!confirmed);
    const send=button('Confirmar el recorrido','mansion-primary greenhouse-confirm',()=>{
      if(ready&&values.every(validSide))return submit(Object.fromEntries(ids.map((id,i)=>[id,values[i]])));
    });
    if(!confirmed)panel.append(send);
    function draw(){
      const sides=values.map(value=>value||'sin ajustar');
      route.dataset.route=sides.join('|');
      image.src=routePicture(values);
      const full=values.every(validSide),terminal=full?values.reduce((n,value)=>2*n+(value==='derecha'?1:0),0)+1:null;
      image.alt='Recorrido desde la entrada. '+sides.map((value,i)=>romans[i]+' · '+value).join('. ')+'.';
      caption.textContent=full?'Tu recorrido llega a la salida '+terminal+'.':'Ajusta los tres desvíos para completar el recorrido.';
      choices.forEach(({control,position},i)=>{
        control.dataset.side=values[i]||'none';
        control.setAttribute('aria-label','Girar el desvío '+romans[i]+'. Posición actual · '+sides[i]+'.');
        position.textContent=sides[i];
      });
      send.disabled=!ready||!full;
    }
    draw();return panel;
  }
  function workbench({stage,world,draft,submit}){
    return world==='A'?transmitter(stage,draft,submit):receiver(stage,draft,submit);
  }
  window.MansionInvernadero=Object.freeze({evidence,thumbnail,workbench});
})();
