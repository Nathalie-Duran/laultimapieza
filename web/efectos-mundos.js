// One ambient track per device. The audio clues always take precedence.
(()=>{
  'use strict';
  const $=sel=>document.querySelector(sel),html=document.documentElement;
  if($('#lup-fx,.misterio-portada,.c87-standalone [data-radio-console]'))return;
  const modes={
    casa:[window.Cartelera?.[0]?.world||'El hotel','#a7d6d1','#f5bd72',146.83,820, [0,7,10,5]],
    orfeo:[window.Cartelera?.[1]?.world||'El club de las coartadas','#407f88','#ffbb63',146.83,560,[0,10,7,3,5,9,7,0]],
    ruta:[window.Cartelera?.[12]?.world||'La oficina de los martes','#87d5ac','#fbc775',196,680,[0,4,7,11,9,7,4,12,11,7]],
    sombra:[window.Cartelera?.[24]?.world||'La curva de los ausentes','#80a798','#d7ecdf',98,275,[0,7,1,8,7,0]],
    ra:[window.Cartelera?.[36]?.world||'La deuda del monzón','#478ba4','#ffdd8d',130.81,460,[0,7,12,10,3,7,14,12]],
    cinta:['Radio Valdemar','#91d7be','#eda664',123.47,1670,[0,7,3,10]]
  };
  const names=['casa','ruta','sombra','ra'];
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const get=k=>{try{return localStorage.getItem(k);}catch{return null;}};
  const put=(k,v)=>{try{localStorage.setItem(k,v);}catch{}};
  const key='lup-ambiente-v1', motionKey='lup-movimiento-v1';
  const bar=document.createElement('div');
  bar.id='lup-fx';bar.setAttribute('role','group');bar.setAttribute('aria-label','Ambiente del juego');
  bar.innerHTML='<canvas width="440" height="100" aria-hidden="true"></canvas><span class="fx-name"></span><div class="fx-tools"><button type="button" class="fx-toggle"><span class="fx-glyph" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span></span></button><button type="button" class="fx-toggle"></button></div>';
  const [sound,motion]=bar.querySelectorAll('button'),title=bar.querySelector('.fx-name');
  const g=bar.querySelector('canvas').getContext('2d');
  let world='',moving=false,active=false,audio=null,bus=null,track=null,beat=0,frame=0,last=0;
  let audioOn=get(key)==='on',animationOn=get(motionKey)!=='off',failed=false,playing=false,offscreen=false;
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)sound.hidden=true;
  // A miniature living landscape, drawn separately from the evidence photography.
  const motes=Array.from({length:64},()=>[Math.random()*440,Math.random()*120,.4+Math.random()]);
  function draw(t){
    if(!g||!world)return;
    const [,sky,light]=modes[world];
    const fill=(colour,x,y,w,h)=>{g.fillStyle=colour;g.fillRect(x,y,w,h);};
    function disk(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}
    function hill(colour,points){g.fillStyle=colour;g.beginPath();g.moveTo(0,100);for(const [x,y] of points)g.lineTo(x,y);g.lineTo(440,100);g.fill();}
    const grad=g.createLinearGradient(0,0,0,100);
    grad.addColorStop(0,'#0b1720');grad.addColorStop(1,sky);fill(grad,0,0,440,100);
    const moon=world==='ra'?light:'#f9f1d8';
    disk(200,40,31,moon+'18');disk(200,40,22,moon+'26');disk(200,40,15,moon);
    if(world==='orfeo'){
      fill('#10212b',0,0,440,100);
      for(let i=0;i<2;i++){
        g.beginPath();g.moveTo(64+i*205,-20);
        const x=168+61*Math.sin(.71*t+i*2.7);
        g.lineTo(x-51,100);g.lineTo(x+51,100);g.fillStyle=i?'#64bef333':'#ffc0653f';g.fill();
      }
      for(let i=0;i<22;i++)disk(i*20,94,4+Math.sin(2*t+i),light);
    }else if(world==='ruta'){
      for(let i=0;i<11;i++){
        const w=i*44,y=37+Math.cos(i*2.65)*14;
        fill('#164142',w,y,28,84);fill('#164142',w+8,y-10,12,11);
        for(let j=0;j<4;j++)fill(light,w+4,y+j*10+5,19,3);
      }
      fill('#0f2d30',0,81,440,20);
      const tram=(t*38)%544-100;
      fill('#ffd073',tram,52,98,26);
      for(let i=0;i<6;i++)fill('#214a4b',tram+5+15*i,57,11,10);
    }else if(world==='ra'){
      const x=110+20*Math.sin(t*.45),y=58+2*Math.cos(t*2);
      fill('#183d4e',0,63,440,38);fill('#1d2c37',x+18,y-53,2,56);
      g.beginPath();g.moveTo(x+16,y-51);g.lineTo(x-16,y-5);g.lineTo(x+16,y-5);
      g.moveTo(x+22,y-45);g.lineTo(x+45,y-5);g.lineTo(x+22,y-5);g.fillStyle='#ffdda5';g.fill();
      fill('#071922',x-24,y,78,11);
      for(let i=0;i<4;i++)for(let j=0;j<440;j+=5){
        fill(i%2?'#195061':'#31737c',j,66+10*i+4*Math.sin(j*.06+t*2+i),5,12);
      }
    }else if(world==='sombra'){
      hill('#102c2d',[[0,17],[100,39],[143,67],[206,34],[232,57],[323,19],[440,68]]);
      hill('#0b2222',[[0,76],[94,61],[222,83],[304,55],[440,64]]);
      for(const [x,y,z] of motes.slice(0,26))disk((x+7*t*z)%480-30,55+y*.43,20*z,'#dedffe10');
      const x=(t*28)%490-25;
      disk(x,77,11,'#ffb48528');disk(x,77,3,'#ffcc7c');disk(x+12,77,3,'#ffcc7c');
    }else if(world==='cinta'){
      fill('#071719',0,0,440,100);
      for(let x=0;x<440;x+=12)fill('#80c2a728',x,12,1,76);
      for(let y=14;y<=86;y+=18)fill('#80c2a728',0,y,440,1);
      for(let x=0;x<415;x+=5){
        const a=3+Math.abs(Math.sin(x*.025+t)*Math.cos(x*.17-t*.87))*34;
        fill(x<180?sky:light,x,50-a,2,2*a);
      }
    }else{
      hill('#192530',[[0,58],[127,82],[244,63],[440,71]]);
      hill('#0c171c',[[0,85],[33,77],[36,55],[85,32],[130,55],[130,78],[220,90],[440,70]]);
      for(const x of [49,69,89,109])fill(light,x,58,8,13);
      for(const [x,y,z] of motes){
        const py=(y+t*z*83)%125,px=x-.23*py;
        g.strokeStyle='#c2dfeb66';g.beginPath();g.moveTo(px,py-15);g.lineTo(px-2*z,py-15+9*z);g.stroke();
      }
    }
  }
  function loop(now){
    frame=0;if(!moving||document.hidden||!active||offscreen)return;
    if(now-last>65){draw(now/1000);last=now;}
    frame=requestAnimationFrame(loop);
  }
  function redraw(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    const reduced=media.matches||html.classList.contains('lup-still')||
      (!window.GamePreferences&&get('lup-display-preferences-v1')?.includes('"still":true'));
    moving=!reduced&&animationOn;
    motion.disabled=Boolean(reduced);
    motion.textContent=reduced?'Sin movimiento':moving?'Pausar escena':'Animar escena';
    motion.setAttribute('aria-pressed',String(moving));
    if(active)html.dataset.fxMotion=moving?'on':'off';
    draw(1.7);loop(performance.now());
  }
  if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{
    offscreen=!entry.isIntersecting;if(!offscreen&&!frame)loop(performance.now());
  }).observe(bar);
  motion.onclick=()=>{animationOn=!animationOn;put(motionKey,animationOn?'on':'off');redraw();};
  media.addEventListener?.('change',redraw);
  new MutationObserver(redraw).observe(html,{attributes:true,attributeFilter:['class']});

  function gain(node,volume){
    const v=audio.createGain();v.gain.value=volume;v.connect(node);return v;
  }
  function note(frequency,volume,duration,delay=0,shape='sine'){
    if(!playing||!audio||audio.state!=='running')return;
    const at=audio.currentTime+delay,voice=audio.createOscillator(),v=gain(bus,0);
    voice.frequency.value=frequency;voice.type=shape;voice.connect(v);
    v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(volume,at+.013);
    v.gain.exponentialRampToValueAtTime(.00001,at+duration);
    voice.start(at);voice.stop(at+duration+.01);
    voice.onended=()=>{v.disconnect();voice.disconnect();};
  }
  function stop(){
    playing=false;clearInterval(beat);
    if(track){track.stop();track.disconnect();track=null;}
    if(bus){bus.disconnect();bus=null;}
  }
  function start(){
    if(!audio||audio.state!=='running'||playing)return;
    const [,,,root,centre,notes]=modes[world];
    playing=true;
    const out=window.GamePreferences?.audioOutput(audio)||audio.destination;
    let level=.45;
    if(!window.GamePreferences){
      try{
        const prefs=JSON.parse(get('lup-game-media-v1'));
        for(const k of ['volume','effects'])if(Number.isFinite(prefs?.[k]))level*=Math.max(0,Math.min(1,prefs[k]));
      }catch{}
    }
    bus=gain(out,level);
    const length=audio.sampleRate*5,buffer=audio.createBuffer(1,length,audio.sampleRate),samples=buffer.getChannelData(0);
    for(let i=0;i<length;i++)samples[i]=Math.random()*2-1;
    const band=audio.createBiquadFilter();band.type='bandpass';band.frequency.value=centre;band.Q.value=.85;
    track=audio.createBufferSource();track.buffer=buffer;track.loop=true;
    const fader=gain(bus,0);fader.gain.setTargetAtTime(.08,audio.currentTime,.6);
    track.connect(band);band.connect(fader);track.start();
    let n=0;
    function phrase(){
      const f=root*2**(notes[n++%notes.length]/12);
      if(world==='orfeo'){
        note(root*.5,.047,1.45,0,'triangle');
        for(const at of [.96,1.92]){
          note(f,.042,1.25,at);note(f*1.5,.019,.88,at+.021);note(f*2.004,.012,.39,at+.036);
        }
      }else if(world==='ruta'){
        note(f,.04,.55);note(f*2.007,.016,.43,.01);
        note(root*2,.022,.09,.78,'triangle');
        if(n%5===0)note(root*3,.025,1.1,1.18);
      }else if(world==='sombra'){
        note(f,.047,5.1);note(f*1.011,.023,4.6,.38);note(root*.52,.037,5.2,.35);
        if(n%3===0)for(const d of [1.8,2.13,2.95])note(root*2,.03,.18,d,'triangle');
      }else if(world==='ra'){
        for(const [i,r] of [1,1.5,2,3].entries())note(f*r,.06/(1+i*.7),2.18-i*.28,.29*i,'triangle');
        fader.gain.setTargetAtTime(.055+.05*(n%2),audio.currentTime,.94);
      }else{
        note(f,.058,3.8);note(f*2.002,.021,1.9,.015);note(f*3.006,.009,1.05,.006);
        if(n%2)note(root*.5,.04,5,.24);
        if(n%3===0)note(f*1.5,.024,2.2,.7);
      }
      band.frequency.setTargetAtTime(centre*(.76+Math.random()*.52),audio.currentTime,1.2);
    }
    phrase();beat=setInterval(phrase,({sombra:5200,ruta:1560,orfeo:2880,ra:3250})[world]||3900);
  }
  const blocked=()=>!active||document.hidden||$('.md-game[data-silent=true]')||
    [...document.querySelectorAll('audio,video')].some(m=>!m.paused&&!m.ended);
  function sync(){
    const pause=blocked();
    if(!audioOn||pause)stop();else start();
    const caption=failed?'Reintentar sonido':!audioOn?'Activar sonido':pause?'Sonido en pausa':playing?'Silenciar':'Reanudar sonido';
    if(sound.lastChild.textContent!==caption)sound.lastChild.textContent=caption;
    sound.setAttribute('aria-pressed',String(audioOn));
    sound.setAttribute('aria-label',caption==='Silenciar'?'Silenciar el ambiente y los efectos del juego':caption==='Activar sonido'?'Activar sonido ambiental y efectos del juego':caption);
  }
  async function enable(){
    if(!AC||!audioOn||blocked())return;
    try{
      if(!audio||audio.state==='closed')audio=new AC();
      await audio.resume();failed=false;sync();
    }catch{failed=true;audioOn=false;sync();}
  }
  sound.onclick=()=>{
    audioOn=!audioOn||!playing&&!blocked();
    put(key,audioOn?'on':'off');if(audioOn)enable();sync();
  };
  for(const name of ['playing','play','pause','ended','emptied'])document.addEventListener(name,sync,true);
  document.addEventListener('visibilitychange',()=>{redraw();sync();});
  window.addEventListener('pagehide',()=>{stop();if(audio)audio.close().catch(()=>{});audio=null;});
  window.addEventListener('pageshow',()=>{redraw();sync();});
  window.addEventListener('storage',e=>{
    if(e.key===key){audioOn=get(key)==='on';sync();}
    if(e.key===motionKey)animationOn=get(motionKey)!=='off';
    if(e.key===motionKey||e.key==='lup-display-preferences-v1')redraw();
  });
  function cue(kind){
    if(!playing||blocked())return;
    const root=modes[world][3];
    if(kind==='found'){note(2*root,.12,.43);note(3*root,.105,.69,.1);}
    else if(kind==='solved'){[2,3,4,5].forEach((ratio,i)=>note(root*ratio,.105,1.3,.135*i));}
    else if(kind==='object'){note(420,.08,.08,0,'triangle');note(720,.075,.22,.07);}
    else note(260,.058,.09,0,'triangle');
  }
  function pulse(el){
    if(!el||!moving||!el.animate||document.hidden)return;
    el.animate([{outline:'2px solid transparent'},{outline:'2px solid var(--fx-gold)',offset:.23},{outline:'2px solid transparent'}],{duration:860});
  }
  document.addEventListener('click',e=>{
    if(!active||!e.isTrusted||bar.contains(e.target))return;
    const b=e.target.closest('button:not(:disabled),summary,[data-md-id]');
    if(!b||!b.closest('#stage,#room,.vd-player,.c87-page,.c87-dialog,.md-world,.vd-case-file'))return;
    if(audioOn&&!playing)enable();
    if(b.matches('[data-nv=read]'))cue('found');
    else if(b.matches('[data-nv^=spot-],[data-act=hold],[data-do=hold],[data-c87=take],[data-c87=arm],[data-c87=place-item],[data-hotel-object]'))cue('object');
    else if(b.matches('[data-edition="5"] .dm-turn,[data-edition="5"] .dm-gear:not([data-device=piano],[data-device=pulso]) .dm-pick'))cue('tick');
    else if(b.matches('[data-nv=invert],[data-nv=lights],.spot,[data-act=spot],[data-do=mark],[data-vh-value],[data-act=choose],[data-do=choose],[data-md-id],summary'))cue('tick');
  },true);

  let context='',progress=0,complete=false,scheduled=false;
  function refresh(){
    scheduled=false;
    const modal=$('#scene-preview.c87-dialog[open]'),stage=$('#stage'),room=$('#room');
    const target=modal||room||stage||$('#cinta87-standalone-host')||$('main');
    if(!target||(!modal&&!room&&!stage&&!$('.c87-standalone,.vd-case-file,.vd-player,.md-world,.vd-catalog,[data-md-world]'))){
      active=false;bar.remove();delete html.dataset.lupWorld;delete html.dataset.fxMotion;sync();return;
    }
    const host=modal||target.parentNode;
    if(bar.parentNode!==host){if(modal)modal.prepend(bar);else target.before(bar);}
    const query=new URLSearchParams(location.search);
    const route=new URLSearchParams(location.hash.split('?')[1]||'');
    const id=Number($('.ser-player')?.dataset.caseId||query.get('caso')||route.get('id')||route.get('caso')||location.pathname.match(/^\/valdemar\/(\d+)/)?.[1]);
    const edition=$('[data-md-world]')?.dataset.mdWorld||route.get('mundo')||location.hash.slice(1).split('?')[0];
    const theme=modal||$('.c87-standalone')||id===87?'cinta':
      room?.dataset.edition==='5'?['orfeo','ruta','sombra','ra'][Number(room.dataset.world)-1]:
      id>=2&&id<=12?'orfeo':
      ({__proto__:null,expedicion:'ruta',umbravia:'sombra',necropolis:'ra'})[edition]||
      names[Number(query.get('temporada'))-1]||names[Math.floor((id-1)/12)]||'casa';
    if(world!==theme||!active){
      stop();world=theme;active=true;html.dataset.lupWorld=world==='orfeo'?'casa':world;title.textContent=modes[world][0];redraw();
    }
    const stamp=world+':'+location.href;
    const solved=$('.nv-finale,#stage .after,#room .lobby .letter,.vhour-solved,.c87-ending');
    const step=Number($('.nv-game .nv-line .nv-kicker')?.textContent.match(/(\d+)\s*\//)?.[1]||$('#stage progress')?.value||$('#room .bar span')?.textContent.match(/\d+/)?.[0]||$('.vhour-chapter[data-stage]')?.dataset.stage||0);
    if(stamp===context){
      if(!complete&&solved){cue('solved');pulse(solved);}
      else if(step>progress&&progress>=0&&(stage||progress>0)){cue('found');pulse($('#room .bar,#stage .outcome,.vhour-table-head'));}
    }
    complete=Boolean(solved);progress=step;context=stamp;sync();
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh);}}
  new MutationObserver(records=>{if(records.some(r=>!bar.contains(r.target)))schedule();})
    .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','data-silent','data-stage','value']});
  window.addEventListener('hashchange',schedule);
  refresh();
})();
