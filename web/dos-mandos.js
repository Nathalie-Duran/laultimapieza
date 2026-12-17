// Las soluciones y la otra perspectiva permanecen en el servidor.
(() => {
  'use strict';
  const pictures = {
    undo:'M9 5 3 11l6 6M4 11h11a6 6 0 0 1 6 6v2',
    clear:'M4 7h16M8 7V4h8v3M6 7l1 14h10l1-14m-8 4v6m4-6v6',
    up:'M5 15l7-7 7 7', down:'M5 9l7 7 7-7',
    star:'M12 1c0 8 3 11 11 11-8 0-11 3-11 11 0-8-3-11-11-11 8 0 11-3 11-11ZM4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3',
    weight:'M8 7a4 4 0 1 1 8 0 4 4 0 0 1-8 0ZM4 10h16l2 11H2z',
    key:'M2 19h20M6 19v-5l12-5m-4-1 7-2 1 3-7 2ZM4 15a2 2 0 1 1 4 0 2 2 0 1 1-4 0Z'
  };
  function icon(name){
    return '<svg class="dm-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+pictures[name]+'"/></svg>';
  }
  function add(parent,tag,cls,label) {
    const node=document.createElement(tag);
    node.className='dm-'+cls;
    if(label!=null)node.textContent=label;
    parent.append(node);
    return node;
  }
  function button(parent,cls,label,action,symbol) {
    const el=add(parent,'button',cls);
    el.type='button';
    if(symbol)el.innerHTML=icon(symbol);
    if(label)add(el,'span','label',label);
    el.onclick=action;
    return el;
  }
  const patterns={
    4:[[22,20],[76,12],[23,68],[79,62]],
    5:[[17,15],[78,12],[49,43],[18,70],[82,68]],
    6:[[16,24],[48,11],[82,31],[17,65],[50,76],[81,65]]
  };
  const playMotion=()=>!document.documentElement.matches('[data-fx-motion=off],.lup-still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pulse(el){
    if(playMotion())el.animate?.([{filter:'brightness(1.7)'},{filter:'brightness(1)'}],{duration:280});
  }
  function soundOn(){
    return !document.hidden && document.querySelector('#lup-fx .fx-toggle[aria-pressed=true] .fx-glyph')
      && !document.querySelector('.md-game[data-silent=true]') &&
      ![...document.querySelectorAll('audio,video')].some(item=>!item.paused&&!item.ended);
  }
  const natural=[0,2,4,5,7,9,11];
  const noteIndex=['do','re','mi','fa','sol','la','si'];
  window.DosMandos=function(host,device,onChange,draft){
    const {type,options=[],size=5,start=0,weights=[],labels=[]}=device;
    const wheels=type==='diales'||type==='discos', route=type==='ruta', repeat=type==='piano'||type==='pulso';
    const pick=type==='seleccion';
    const count=(wheels&&labels.length)||device.count||options.length;
    const name=i=>route?String.fromCharCode(65+i%size)+(Math.floor(i/size)+1):String(options[i]??'—');
    const pilotWeight=type==='peso'&&!device.quantity&&!host.closest?.('.nv-game[data-edition="5"]');
    const showWeight=i=>type==='peso'&&(pilotWeight||!name(i).includes(String(weights[i])));
    let active=true,vals=[],ac=null,history=[],timers=[];
    function stopPlayback(){
      for(const timer of timers)clearTimeout(timer);
      timers=[];
    }
    const root=add(host,'div','gear');
    root.dataset.device=type;
    const hints={
      diales:'Gira cada rueda con las flechas.',discos:'Orienta cada aguja con las flechas.',
      piano:'Toca la melodía. Puedes repetir notas.',pulso:'Transmite los signos en orden. Puedes repetirlos.',
      ruta:'Avanza por un lado. Toca una casilla anterior para volver.',
      cielo:'Toca las estrellas en orden para unirlas.',peso:device.quantity?'Elige las cantidades que completan el total. Toca otra vez para retirarlas.':'Coloca las pesas en la balanza. Tócalas para retirarlas.',
      orden:'Pulsa las piezas en orden.',
      seleccion:count===1?'Elige una pieza. Puedes cambiar de idea antes de confirmar.':'Elige '+count+' piezas en cualquier orden. Toca otra vez para desmarcar.'
    };
    add(root,'div','tip',hints[type]);
    const board=add(root,'div','board'),keys=[],meters=[];
    let path,points,balance,total,announce='';
    function tone(i){
      if(!soundOn())return;
      try{
        const AC=window.AudioContext||window.webkitAudioContext;
        if(!AC)return;
        if(!ac)ac=new AC();
        if(ac.state==='suspended')ac.resume().catch(()=>{});
        const target=window.GamePreferences?.audioOutput?.(ac)||ac.destination;
        const n=noteIndex.indexOf(name(i).toLowerCase());
        const midi=n===-1?natural[i%7]+12*Math.floor(i/7):natural[n]+(i>=7?12:0);
        const f=type==='piano'?261.63*2**(midi/12):645;
        const span=type==='piano'?1.4:(i===0?.1:.29);
        let level=.095;
        if(!window.GamePreferences){
          try{const prefs=JSON.parse(localStorage.getItem('lup-game-media-v1'));
            for(const k of ['volume','effects'])if(Number.isFinite(prefs?.[k]))level*=Math.max(0,Math.min(1,prefs[k]));
          }catch{}
        }
        const now=ac.currentTime;
        for(const [h,mix] of (type==='piano'?[[1,1],[2.001,.3],[3.007,.14],[4.02,.08]]:[[1,.65]])){
          const osc=ac.createOscillator(),v=ac.createGain();
          osc.frequency.value=f*h;
          osc.connect(v).connect(target);
          const end=now+span/Math.sqrt(h);
          v.gain.setValueAtTime(0,now);
          v.gain.linearRampToValueAtTime(level*mix,now+.009);
          v.gain.exponentialRampToValueAtTime(.00001,end);
          osc.start(now);osc.stop(end+.03);
          osc.onended=()=>{osc.disconnect();v.disconnect();};
        }
      }catch{/* La secuencia y el orden siempre tienen representación visual. */}
    }
    function change(next){
      stopPlayback();
      history.push(vals);
      if(history.length>80)history.shift();
      vals=next;
      announce='';
      paint();
    }
    function turn(i,delta){
      const after=vals.slice(),n=options.length;
      after[i]=after[i]<0?(delta===1?0:n-1):(after[i]+delta+n)%n;
      change(after);
      pulse(meters[i].number);
    }
    function select(i){
      const index=vals.indexOf(i);
      if(route){
        if(index!==-1){
          if(index<vals.length-1)change(vals.slice(0,index+1));
          return;
        }
        const last=vals.at(-1);
        if(Math.abs(i%size-last%size)+Math.abs(Math.floor(i/size)-Math.floor(last/size))!==1){
          announce='Elige una casilla contigua a '+name(last)+'.';
          paint();return;
        }
      }else if(!repeat&&index!==-1){
        change(vals.filter(x=>x!==i));return;
      }
      if(pick&&count===1){change([i]);pulse(keys[i]);return;}
      if(vals.length>=count){
        announce=pick?'Ya has elegido '+count+' piezas. Desmarca una para sustituirla.':'Secuencia completa. Deshaz el último paso para cambiarla.';
        paint();return;
      }
      if(repeat)tone(i);
      change([...vals,i]);pulse(keys[i]);
    }
    if(wheels){
      board.style.setProperty('--dm-cols',count===4?2:Math.min(count,3));
      for(let i=0;i<count;i++){
        const wrap=add(board,'div','dial');
        const title=labels[i]||'Rueda '+(i+1);
        add(wrap,'div','title',title);
        const up=button(wrap,'turn','',()=>turn(i,1),'up');
        const face=add(wrap,'div','face');
        face.style.setProperty('--dm-step',(360/options.length)+'deg');
        const needle=add(face,'i','needle');
        const number=add(face,'span','number');
        const down=button(wrap,'turn','',()=>turn(i,-1),'down');
        for(const b of [up,down])b.onkeydown=e=>{
          const dir=({ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1})[e.key];
          if(dir){e.preventDefault();turn(i,dir);}
        };
        meters.push({title,up,down,needle,number,angle:0});
      }
    }else{
      let tray=board;
      if(route||type==='cielo'){
        if(route){
          const cols=add(board,'div','cols'),rows=add(board,'div','rows');
          board.style.setProperty('--dm-side',size);
          for(let i=0;i<size;i++){
            add(cols,'span','axis',String.fromCharCode(65+i));
            add(rows,'span','axis',i+1);
          }
          tray=add(board,'div','cells');
          points=Array.from({length:size*size},(_,i)=>[(i%size+.5)*100/size,(Math.floor(i/size)+.5)*100/size]);
        }else points=patterns[options.length]||options.map((_,i)=>[50+34*Math.sin(2*Math.PI*i/options.length),42-30*Math.cos(2*Math.PI*i/options.length)]);
        tray.insertAdjacentHTML('beforeend','<svg aria-hidden="true" class="dm-lines" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline pathLength="100" fill="none" stroke="currentColor" stroke-linejoin="round" vector-effect="non-scaling-stroke" stroke-width="2"/></svg>');
        path=tray.querySelector('polyline');
      }
      if(type==='peso'){
        const scale=add(board,'div','scale');
        if(!device.quantity){
          scale.innerHTML='<svg aria-hidden="true" viewBox="0 0 244 84" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M92 80h60m-46-4h32l-7-6h-18zm10-6 4-50h4l4 50M122 4l4 6-4 5-4-5z"/><g class="dm-beam"><path d="M36 21Q84 7 122 19q39-12 86 2M42 20q-8 7-13 0m173 0q8 7 13 0"/><circle cx="122" cy="19" r="5" fill="#192d31"/><g class="dm-left"><path d="M7 56L36 22l29 34zm0 0q29 23 58 0" fill="#caa47622"/></g><g class="dm-right"><path d="M179 56l29-34 29 34zm0 0q29 23 58 0" fill="#caa47622"/></g></g></svg>';
          balance=scale.querySelector('svg');
        }
        total=add(scale,'span','sum');
        tray=add(board,'div','mass');
      }
      const limit=route?size*size:options.length;
      for(let i=0;i<limit;i++){
        const symbol=({cielo:'star',peso:device.quantity?'':'weight',pulso:'key'})[type];
        const b=button(tray,'pick',route?'':name(i),()=>select(i),symbol);
        keys.push(b);
        if(type==='cielo'){
          b.style.left=points[i][0]+'%';b.style.top=points[i][1]+'%';
        }
        if(showWeight(i))add(b,'span','grams',weights[i]);
        if(type==='piano'&&i<limit-1&&![2,6].includes(i%7))b.classList.add('dm-accidental');
        if(!repeat)add(b,'span','badge');
        b.onkeydown=e=>{
          const side=route?size:1;
          const dx=({ArrowLeft:-1,ArrowRight:1,ArrowUp:-side,ArrowDown:side})[e.key];
          if(dx&&keys[i+dx]){e.preventDefault();keys[i+dx].focus();}
        };
      }
    }
    const tape=add(root,'div','strip');
    tape.setAttribute('aria-hidden','true');
    const text=add(root,'div','read');
    text.setAttribute('role','status');
    const tools=add(root,'div','tools');
    const undo=button(tools,'tool','Deshacer',()=>{if(history.length){stopPlayback();vals=history.pop();announce='';paint();}},'undo');
    const clear=button(tools,'tool','Borrar',()=>reset(),'clear');
    const replay=repeat?button(tools,'tool','Repetir',()=>{
      stopPlayback();
      let delay=0;
      for(const i of vals){
        timers.push(setTimeout(()=>{
          if(!active||document.hidden)return;
          tone(i);pulse(keys[i]);
        },delay));
        delay+=type==='piano'?470:i===0?265:510;
      }
    }):null;
    function paint(initial=false){
      if(!active)return;
      const done=vals.filter(i=>i>=0).length;
      const full=done===count;
      const arranged=type==='peso'||pick?vals.slice().sort((a,b)=>a-b):vals.slice();
      if(wheels){
        meters.forEach((meter,i)=>{
          const label=name(vals[i]),a=360*vals[i]/options.length;
          meter.angle+=((a-meter.angle)%360+540)%360-180;
          meter.needle.style.transform='rotate('+meter.angle+'deg)';
          meter.needle.hidden=vals[i]<0;
          meter.number.textContent=label;
          meter.up.setAttribute('aria-label',meter.title+' · '+label+' · Siguiente');
          meter.down.setAttribute('aria-label',meter.title+' · '+label+' · Anterior');
        });
      }else{
        keys.forEach((b,i)=>{
          if(repeat)return;
          const ix=vals.indexOf(i),isStart=route&&start===i;
          b.setAttribute('aria-pressed',String(ix>=0));
          b.setAttribute('aria-label',name(i)+(type==='peso'?(showWeight(i)?' · '+weights[i]:''):isStart?' · Inicio':!pick&&ix>=0?' · Paso '+(ix+1):''));
          b.querySelector('.dm-badge').textContent=ix<0?'':isStart?'◆':type==='peso'||pick?'✓':ix+1;
        });
        if(path){
          path.setAttribute('points',vals.map(i=>points[i].join(',')).join(' '));
          if(playMotion())path.animate?.([{strokeDasharray:'100',strokeDashoffset:100/Math.max(1,vals.length-1)},{strokeDasharray:'100',strokeDashoffset:0}],{duration:300,easing:'ease-out'});
        }
        if(total){
          const weight=arranged.reduce((n,i)=>n+weights[i],0);
          if(balance)balance.style.setProperty('--dm-tilt',(done/count*10-5)+'deg');
          total.textContent=(device.quantity?'Suma · ':'Peso total · ')+weight;
        }
      }
      // Render the live attempt, never the expected solution.
      tape.replaceChildren();
      const phrase=arranged.map(n=>n<0?'':name(n));
      for(let pos=0;pos<count;pos++){
        const value=phrase[pos];
        const slot=add(tape,'span','slot',value||'');
        slot.dataset.filled=String(Boolean(value));
        if(value&&type==='pulso'){slot.dataset.duration=String(arranged[pos]);slot.textContent='';}
        if(value&&type==='piano')slot.style.setProperty('--pitch',(arranged[pos]+1)/7*100+'%');
        if(value&&type==='discos')slot.style.setProperty('--angle',arranged[pos]*45+'deg');
      }
      undo.disabled=!history.length;
      if(replay)replay.disabled=!done;
      clear.disabled=done<=(route?1:0);
      text.classList.toggle('dm-full',full);
      text.textContent=announce||done+' / '+count+'   '+(done?arranged.map(name).join(' · '):'');
      onChange(initial?[]:arranged,initial?false:full);
    }
    function reset(){
      stopPlayback();
      vals=wheels?Array(count).fill(-1):route?[start]:[];
      announce='';history=[];paint(true);
    }
    if(draft?.vals){vals=draft.vals;history=draft.history;paint();}
    else reset();
    return {reset,snapshot(){return {vals:vals.slice(),history:history.slice()};},destroy(){
      active=false;stopPlayback();root.remove();
      if(ac&&ac.state!=='closed')ac.close().catch(()=>{});
    }};
  };
})();
