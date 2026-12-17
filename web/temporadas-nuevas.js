(()=>{
 'use strict';
 const el=id=>document.getElementById(id);
 const offer=el('offer');
 if(offer&&typeof fetch==='function'){
   fetch('/api/billing/config',{cache:'no-store'}).then(resp=>resp.ok?resp.json():null).then(cfg=>{
     if(cfg?.checkoutAvailable!==false)return;
     // Keep the offer page as the single source of prices and opening notices.
     offer.textContent='Ver el pase y pedir aviso →';
     el('access-copy').textContent='Altas en espera. Pedir el aviso es gratis.';
   }).catch(()=>{});
 }
 if(!el('rain')){
   const id=Number(new URLSearchParams(location.search).get('caso'));
   if(Number.isInteger(id)&&id>=1&&id<=48)location.replace('/pareja/?caso='+id+location.hash);
   const finder=el('find'), picker=el('pick'),result=el('count');
   if(!finder)return;
   const lower=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
   const groups=Array.from(document.querySelectorAll('section[id^="serie-"]')).map(group=>({
     root:group,copy:lower(group.querySelector('.show h2').textContent+' '+group.querySelector('.show .overline').textContent),cards:[...group.querySelectorAll('.card')]
   }));
   function filter(){
     const q=lower(finder.value).trim().split(/\s+/);
     const exact=groups.some(g=>g.cards.some(c=>lower(c.querySelector('h3').textContent)===q.join(' ')));
     let n=0;
     for(const g of groups){
       let visible=0;
       for(const card of g.cards){
         const text=g.copy+' '+lower(card.querySelector('h3').textContent+' '+card.querySelector('p').textContent+' '+card.querySelector('.photo span').textContent);
         card.hidden=exact?lower(card.querySelector('h3').textContent)!==q.join(' '):!q.every(term=>text.includes(term));
         if(!card.hidden){n++;visible++}
       }
       g.root.hidden=!visible;
     }
     result.textContent=n===0?'Sin resultados. Prueba otra pista.':n===1?'1 prólogo':n+' prólogos';
     picker.disabled=n===0;
   }
   finder.addEventListener('input',filter);
   for(const a of document.querySelectorAll('.selector a'))a.addEventListener('click',()=>{finder.value='';filter()});
   picker.onclick=()=>{
     const links=groups.flatMap(g=>g.cards.filter(c=>!c.hidden).map(c=>c.querySelector('a')));
     if(links.length)links[Math.floor(Math.random()*links.length)].click();
   };
   finder.closest('.finder').hidden=false;
   filter();
   return;
 }
 const dialog=el('carta');
 el('peek').onclick=()=>{if(dialog.dataset)delete dialog.dataset.result;el('feedback').textContent='';dialog.showModal();};
 for(const button of dialog.querySelectorAll('[data-option]'))button.onclick=()=>{
  if(dialog.dataset)dialog.dataset.result=button.dataset.option==='1'?'acierto':'revisa';
  el('feedback').textContent=button.dataset.option==='1'?'Sí. El sello es de hoy. Al levantar una esquina asoma el ala de una gaviota. El archivo del puerto tiene la otra mitad de la pista.':'El hotel sigue abierto hasta el viernes. Recuerda el día en que Inés recibe correo cada año.';
 };
 const c=el('rain'),g=c.getContext('2d'),query=matchMedia('(prefers-reduced-motion: reduce)');
 const drops=Array.from({length:95},()=>[Math.random(),Math.random(),0.05+Math.random()*.23,.2+Math.random()*.65]);
 let active=!query.matches,visible=true,last=0,frame;
 function size(){c.width=c.offsetWidth;c.height=c.offsetHeight;}
 function animate(now){
  if(!active||!visible||document.hidden)return;
  frame=requestAnimationFrame(animate);
  if(now-last<30)return;
  const dt=Math.min(.09,(now-last)/1000);last=now;
  const w=c.width,h=c.height;
  g.clearRect(0,0,w,h);
   // Two depths of rain and a thin veil of sea spray along the headland.
   const mist=g.createRadialGradient(w*(.43+.06*Math.sin(now/10900)),h*.63,0,w*.45,h*.63,w*.25);
   mist.addColorStop(0,'rgba(151,211,219,.09)');mist.addColorStop(1,'rgba(151,211,219,0)');
   g.fillStyle=mist;g.fillRect(0,0,w,h);
   for(let i=0;i<drops.length;i++){
     const d=drops[i];
     if(i%3){
       const y=(d[1]+now*.00037*(1+d[3]))%1.1*h,x=d[0]*(w+60)-y*.09;
       g.strokeStyle='rgba(200,225,230,'+(.055+.12*d[3])+')';g.lineWidth=.6+d[2];
       g.beginPath();g.moveTo(x,y);g.lineTo(x-1.6,y+9+d[3]*13);g.stroke();continue;
     }
    d[1]+=dt*d[2]*(.7+.3*Math.sin(d[1]*18));
    if(d[1]>1.14){d[0]=Math.random();d[1]=-.05;}
    const x=d[0]*w+Math.sin(d[1]*8)*2,y=d[1]*h;
    const glow=g.createLinearGradient(x,y-48,x,y);
    glow.addColorStop(0,'rgba(188,220,228,0)');glow.addColorStop(1,'rgba(208,239,243,'+(.35*d[3])+')');
    g.strokeStyle=glow;g.lineWidth=.6+d[3];g.beginPath();g.moveTo(x+2,y-48);g.quadraticCurveTo(x-1,y-15,x,y);g.stroke();
    g.beginPath();g.ellipse(x,y,1.5*d[3],3*d[3],.1,0,Math.PI*2);g.fillStyle=glow;g.fill();
  }
 }
 function play(){
  cancelAnimationFrame(frame);g.clearRect(0,0,c.width,c.height);
  document.documentElement?.classList.toggle('calm',!active);
  el('motion').textContent=active?'Pausar lluvia':'Activar lluvia';
  if(active&&visible&&!document.hidden)frame=requestAnimationFrame(animate);
 }
 el('motion').onclick=()=>{active=!active;play();};
 size();play();window.addEventListener('resize',size);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()}).observe(c);
 query.addEventListener?.('change',()=>{active=!query.matches;play()});
 let ctx,timer;
 const sound=el('sonar');
 function mute(){
  clearInterval(timer);ctx?.close().catch(()=>{});ctx=null;
  sound.setAttribute('aria-pressed','false');sound.textContent='Activar sonido';
 }
 sound.onclick=async()=>{
  if(ctx)return mute();
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)();await ctx.resume();
   const buff=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate);
   const v=buff.getChannelData(0);for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1;
   const rain=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
   rain.buffer=buff;rain.loop=true;filter.type='lowpass';filter.frequency.value=1650;gain.gain.value=.032;
   rain.connect(filter).connect(gain).connect(ctx.destination);rain.start();
   const score=()=>[220,329.63,349.23,261.63,164.81,246.94].forEach((f,i)=>{
    const at=ctx.currentTime+[0,1.15,1.85,4,6,6.65][i];
    for(const partial of [1,2,3]){
     const osc=ctx.createOscillator(),amp=ctx.createGain();
     osc.frequency.value=f*partial;osc.connect(amp).connect(ctx.destination);
     amp.gain.setValueAtTime(0,at);amp.gain.linearRampToValueAtTime(.052/(partial**2),at+.02);
     amp.gain.exponentialRampToValueAtTime(.00001,at+3.4);osc.start(at);osc.stop(at+3.6);
    }
   });
   score();timer=setInterval(score,12000);sound.setAttribute('aria-pressed','true');sound.textContent='Silenciar';
  }catch{mute();sound.textContent='Sonido no disponible';}
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)mute();play()});
 window.addEventListener('pagehide',mute);
})();
