import {icon,objectIcon,escape,tip} from './aventura.js';

const labels={
  map:'Trazado',code:'Combinación',dial:'Ruedas',signal:'Telégrafo',
  choose:'Elección',order:'Secuencia',multi:'Selección'
};
const positions=Array.from({length:16},(_,i)=>'ABCD'[i%4]+(1+Math.floor(i/4)));
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 15 7-7 7 7"/></svg>';
const duration=bit=>bit?0.36:0.11;
const button=(action,body,attrs='',cls='')=>`<button type="button" class="mm-btn ${cls}" data-mm="${action}" ${attrs}>${body}</button>`;
const aria=text=>`aria-label="${escape(text)}"`;
const adjacent=(a,b)=>Math.abs(a.charCodeAt(0)-b.charCodeAt(0))+Math.abs(a[1]-b[1])===1;

export function mountControls(host,{desk,progress={},onCheck,onTone}){
  const {type,items=[],count:total}=desk;
  const wheel=type==='dial',order=type==='order';
  const empty=()=>wheel?Array(total).fill(-1):[];
  const state=progress.controls??={picks:empty(),misses:0,history:[]};
  const root=document.createElement('section');
  root.className='mm-control mm-'+type;
  root.setAttribute('aria-label',labels[type]);
  root.innerHTML='<div class="mm-panel"></div><div class="mm-message" role="status" aria-live="polite"></div><div class="mm-actions"></div>';
  host.replaceChildren(root);
  const [panel,status,actions]=root.children;
  let sorting=false,playing=false,timer,locked=false;

  function tone(seconds){
    try{onTone?.(seconds);}catch{/* El destello sigue siendo visible sin audio. */}
  }
  function stop(){
    clearTimeout(timer);
    playing=false;
    root.classList.remove('mm-lit');
    root.querySelector('.mm-playing')?.classList.remove('mm-playing');
    const play=panel.querySelector('.mm-play');
    if(play)play.innerHTML=icon('sound')+' Reproducir';
  }
  function flash(bit){
    root.classList.add('mm-lit');
    tone(duration(bit));
    timer=setTimeout(()=>root.classList.remove('mm-lit'),duration(bit)*1000);
  }
  function replay(){
    stop();
    playing=true;
    panel.querySelector('.mm-play').innerHTML=icon('close')+' Detener';
    const seq=[...state.picks];
    let i=0;
    function pulse(){
      if(!root.isConnected||!playing)return;
      if(i===seq.length){stop();return;}
      const bit=seq[i],slot=panel.querySelectorAll('.mm-slot')[i++];
      slot.classList.add('mm-playing');
      root.classList.add('mm-lit');
      tone(duration(bit));
      timer=setTimeout(()=>{
        root.classList.remove('mm-lit');
        slot.classList.remove('mm-playing');
        timer=setTimeout(pulse,170);
      },duration(bit)*1000);
    }
    pulse();
  }
  // Two views of the same selection. Keep the choice tray in its original
  // order, so a player can describe a position to the other investigator.
  function sequence(picks){
    return '<ol class="mm-strip">'+picks.map((v,i)=>{
      const move=(op,label,off)=>button(op+':'+i,arrow,aria(label+' '+items[v])+(off?' disabled':''),'mm-'+op);
      return `<li><span>${escape(items[v])}</span>${move('up','Adelantar',i===0)}${move('down','Retrasar',i===picks.length-1)}</li>`;
    }).join('')+'</ol>';
  }
  function cards(picks){
    const toggle=order?button('sort',icon('swap')+(sorting?'Volver a las fichas':'Revisar el orden'),'aria-expanded="'+sorting+'"'+(picks.length<2?' disabled':''),'mm-sort'):'';
    if(sorting)return toggle+sequence(picks);
    return toggle+'<div class="mm-cards">'+items.map((s,i)=>{
      const index=picks.indexOf(i),on=index!==-1;
      const mark=on?(type==='order'?index+1:'✓'):'';
      const indexLabel=on&&type==='order'?' · posición '+(index+1):'';
      return button('item:'+i,`${objectIcon(s,i)}<span>${escape(s)}</span><b>${mark}</b>`,
        `aria-pressed="${on}" ${aria(s+indexLabel)}`,'mm-card');
    }).join('')+'</div>';
  }
  function slots(picks){
    return '<div class="mm-slots" aria-label="Secuencia">'+Array.from({length:total},(_,i)=>{
      const v=picks[i];
      const shown=v==null?'':type==='code'?v:v?'━':'●';
      const label=v==null?'Vacía':type==='code'?v:v?'Largo':'Corto';
      return `<span role="img" aria-label="${i+1} · ${label}" class="mm-slot">${shown}</span>`;
    }).join('')+'</div>';
  }
  function keypad(picks){
    return slots(picks)+'<div class="mm-pad">'+[1,2,3,4,5,6,7,8,9,0].map(x=>
      button('item:'+x,x,'aria-keyshortcuts="'+x+'"','mm-key')
    ).join('')+'</div>';
  }
  function wheels(picks){
    return '<div class="mm-wheels">'+picks.map((v,i)=>{
      const name=v<0?'Sin ajustar':items[v],label='Rueda '+(i+1)+' · '+name;
      return `<div class="mm-wheel">
        ${button('prev:'+i,arrow,aria(label+' · anterior'),'mm-prev')}
        ${button('next:'+i,(v<0?icon('help'):objectIcon(name,v))+'<span>'+escape(name)+'</span>',aria(label+' · avanzar'),'mm-reel')}
        ${button('down:'+i,arrow,aria(label+' · siguiente'),'mm-down')}
      </div>`;
    }).join('')+'</div>';
  }
  function route(picks){
    const points=picks.map(v=>{
      const i=positions.indexOf(v);
      return (i%4*25+12.5)+','+(Math.floor(i/4)*25+12.5);
    }).join(' ');
    return `<div class="mm-grid">${positions.map((v,i)=>{
      const step=picks.indexOf(v),on=step!==-1;
      return button('cell:'+i,`<span>${v}</span>${on?'<b>'+(step+1)+'</b>':''}`,
        `aria-pressed="${on}" ${aria(v+(on?' · paso '+(step+1):''))}`,'mm-cell');
    }).join('')}<svg class="mm-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${points}" vector-effect="non-scaling-stroke"/></svg></div>`;
  }
  function signal(picks){
    return slots(picks)+`<div class="mm-lamp"><i></i></div><div class="mm-taps">
      ${button('item:0','<b>●</b>Corto','aria-keyshortcuts="."','mm-key')}
      ${button('item:1','<b>━</b>Largo','aria-keyshortcuts="-"','mm-key')}
    </div>`+button('play',icon('sound')+' Reproducir',picks.length?'':'disabled','mm-play');
  }
  function render(focus){
    const {picks,history}=state;
    if(picks.length<2)sorting=false;
    const n=wheel?picks.filter(v=>v>=0).length:picks.length;
    const body=({map:route,code:keypad,dial:wheels,signal}[type]||cards)(picks);
    panel.innerHTML=`<div class="mm-head"><span>${labels[type]}</span><span>${n} / ${total}</span></div>${body}`;
    const tool=(action,symbol,text,off)=>button(action,icon(symbol)+text,off?'disabled':'','mm-tool');
    actions.innerHTML=`<div class="mm-tools">
       ${tool('undo','undo','Deshacer',!history.length)}
       ${tool('clear','close','Borrar',!n)}
       ${button('tip',icon('help')+' Ayuda','aria-expanded="'+!!state.tip+'"','mm-tool')}
     </div>
     ${state.tip?'<p class="mm-help">'+escape(tip[type])+(order?' Con dos o más fichas puedes revisar el orden y moverlas con las flechas.':'')+'</p>':''}
     ${button('confirm','Confirmar mi parte '+icon('next'),n===total?'':'disabled','mm-confirm')}`;
    if(focus){
      const target=root.querySelector('[data-mm="'+focus+'"]:not(:disabled)')||panel.querySelector('button:not(:disabled)');
      target?.focus({preventScroll:true});
    }
  }
  function edit(next,focus,record=true){
    if(record){
      state.history.push(state.picks);
      if(state.history.length>40)state.history.shift();
    }
    state.picks=next;
    status.classList.remove('mm-position');
    status.textContent='';
    render(focus);
  }
  async function handle(command){
    if(locked)return;
    const [op,key]=command.split(':'),i=Number(key),p=[...state.picks];
    const warn=text=>{status.classList.remove('mm-position');status.textContent=text;};
    if(op==='play'){if(playing)stop();else if(p.length)replay();return;}
    stop();
    if(op==='confirm'){
      if(p.length!==total||p.includes(-1))return;
      locked=true;
      const confirm=actions.querySelector('.mm-confirm');
      root.setAttribute('aria-busy','true');
      confirm.setAttribute('aria-disabled','true');
      confirm.textContent='Comprobando…';
      status.textContent='';
      let accepted=false;
      try{
        const ok=await onCheck(p);
        if(!root.isConnected)return;
        if(ok===true){
          accepted=true;
          confirm.textContent='Tu parte está lista';
          return;
        }
        if(ok!==false)throw Error();
        state.misses++;
        if(state.misses>1)state.tip=true;
        render(command);
        warn(state.misses===1?'Algo no encaja. Comparad las pistas de nuevo.':'Todavía no encaja. Podéis consultar «Pista» bajo el panel.');
      }catch{
        if(!root.isConnected)return;
        render(command);
        warn('No se pudo comprobar. Tu selección sigue aquí. Vuelve a confirmar.');
      }finally{
        locked=accepted;
        root.removeAttribute('aria-busy');
      }
      return;
    }
    if(op==='tip'||op==='sort'){
      if(op==='tip')state.tip=!state.tip;
      else sorting=!sorting;
      render(command);
      return;
    }
    if(op==='undo'){if(state.history.length)edit(state.history.pop(),command,false);return;}
    if(op==='clear'){edit(empty(),command);return;}
    if(sorting){
      if(op!=='up'&&op!=='down')return;
      const next=i+(op==='up'?-1:1);
      if(next<0||next>=p.length)return;
      [p[next],p[i]]=[p[i],p[next]];
      edit(p,(next===0?'down':next===p.length-1?'up':op)+':'+next);
      warn(items[p[next]]+' · posición '+(next+1)+' de '+p.length+'.');
      status.classList.add('mm-position');
      return;
    }else if(wheel){
      const dir=op==='prev'?-1:1;
      p[i]=p[i]===-1?(dir===1?0:items.length-1):(p[i]+dir+items.length)%items.length;
    }else if(type==='map'){
      const v=positions[i];
      if(p.includes(v))p.splice(p.indexOf(v));
      else if(p.length&&!adjacent(p.at(-1),v))return warn('Avanza una casilla cada vez, en horizontal o vertical.');
      else p.push(v);
    }else if(type==='choose'){
      p.splice(0,1,...(p[0]===i?[]:[i]));
    }else if((type==='order'||type==='multi')&&p.includes(i)){
      p.splice(p.indexOf(i),1);
    }else p.push(i);
    if(p.length>total)return warn('Ya está completo. Deshaz un paso para cambiarlo.');
    edit(p,command);
    if(type==='signal')flash(i);
  }
  root.addEventListener('click',event=>{
    const btn=event.target.closest('button[data-mm]');
    if(btn&&!btn.disabled)handle(btn.dataset.mm);
  });
  root.addEventListener('keydown',event=>{
    if(locked||event.altKey||event.metaKey||event.ctrlKey)return;
    const k=event.key;
    const [op,key]=(event.target.closest('button')?.dataset.mm||'').split(':');
    let command;
    if(k==='Backspace')command='undo';
    else if(k==='Delete')command='clear';
    else if(type==='code'&&/^[0-9]$/.test(k))command='item:'+k;
    else if(type==='signal'&&['.','-'].includes(k))command=k==='.'?'item:0':'item:1';
    else if(type==='map'&&op==='cell'&&k.startsWith('Arrow')){
      const i=Number(key),next=i+({ArrowUp:-4,ArrowDown:4,ArrowLeft:-1,ArrowRight:1}[k]);
      event.preventDefault();
      if(positions[next]&&adjacent(positions[i],positions[next]))root.querySelector('[data-mm="cell:'+next+'"]').focus();
      return;
    }else if(wheel&&key!=null&&k.startsWith('Arrow')){
      if(k==='ArrowUp'||k==='ArrowDown')command=(k==='ArrowUp'?'prev:':'down:')+key;
      else{
        const i=(Number(key)+(k==='ArrowLeft'?total-1:1))%total;
        event.preventDefault();
        root.querySelector('[data-mm="'+op+':'+i+'"]').focus();
        return;
      }
    }else if(!sorting&&!wheel&&items.length&&/^[1-9]$/.test(k)&&+k<=items.length)command='item:'+(Number(k)-1);
    if(command){event.preventDefault();handle(command);}
  });
  render();
  return stop;
}
