(()=>{
 const banner=document.querySelector('.misterio-portada');
 if(!banner)return;
 const canvas=document.createElement('canvas'),bar=document.createElement('div');
 canvas.className='lienzo';canvas.setAttribute('aria-hidden','true');
 bar.className='atmosfera';bar.setAttribute('role','group');bar.setAttribute('aria-label','Escena de portada');
 bar.innerHTML='<button>Ver el faro</button><button>Activar sonido</button><button>Pausar</button>';
 banner.querySelector('img.escenario').after(canvas);banner.append(bar);
 const [view,sound,motion]=bar.children,c=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let sea=false,play=!reduce.matches,w=canvas.clientWidth,h=canvas.clientHeight,t=0,last=0,frame,visible=true;
 const N=Math.random,pi=Math.PI,cos=Math.cos,sin=Math.sin;
 const drops=Array.from({length:138},()=>[N(),N(),N(),N()]),waves=Array.from({length:150},()=>[N(),N(),N()]);
 function line(color,width,points,fill){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  c.strokeStyle=color;c.lineWidth=width;if(fill){c.closePath();c.fillStyle=color;c.fill();}else c.stroke();
 }
 function glow(x,y,r,light){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,light);g.addColorStop(1,'#e1e5d600');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
 }
 const lighthouse=new Image(),traveler=new Image();
 lighthouse.onload=traveler.onload=()=>{if(sea)paint()};
 function coast(){
  if(!lighthouse.naturalWidth||w===0||h===0)return;
  const scale=Math.max(w/1983,h/793),ox=(w-1983*scale)*(w<740? .91:.78),oy=(h-793*scale)*.25;
  c.save();c.translate(ox,oy);c.scale(scale,scale);
  c.drawImage(lighthouse,0,0,1983,793);
  const a=t*.54,dx=1800*cos(a),raise=38*sin(a);
  c.save();c.translate(1544,201);
  c.globalAlpha=.6+.19*sin(a);
  const beam=c.createLinearGradient(0,0,dx||1,-85);
  beam.addColorStop(0,'#ffd57cc2');beam.addColorStop(.38,'#ffecad54');beam.addColorStop(1,'#ffebc100');
  c.globalCompositeOperation='screen';
  line(beam,1,[[0,-11],[dx,-152+raise],[dx,85+raise],[0,9]],true);
  glow(0,0,100+90*sin(a),'#ffd577bf');
  c.restore();
  // Salt spray rises from the breaking wave in three staggered bursts.
  for(const [j,k,l] of waves){
   const b=Math.floor(j*3),u=(t*.235+b*.33)%1,life=u*(.84+k*.24);
   const cx=[845,1120,1263][b],cy=[668,547,632][b];
   const xx=cx+u*(52-k*160),yy=cy+23*(k-.5)-Math.sin(life*Math.PI)*(47+l*47);
   c.globalAlpha=Math.max(0,Math.sin(life*Math.PI))*.65;
   c.fillStyle='#d2f3f6';c.beginPath();c.arc(xx,yy,.8+k*1.25,0,pi*2);c.fill();
   if(j>.8)glow(xx,yy,12+l*15,'#c8f2f429');
  }
  c.globalAlpha=1;
  const fog=(.5+.5*cos(t*.68));
  if(traveler.naturalWidth){
   c.globalAlpha=.03+.97*fog;
   c.fillStyle='#061116cc';c.beginPath();c.ellipse(1741,601,21,5,-.05,0,pi*2);c.fill();
   c.drawImage(traveler,1687,442,108,162);
  }
  c.globalAlpha=1;
  for(let i=0;i<16;i++){
   const x=1710+sin(i*3.71+t*.16)*430,y=515+cos(i*9.1)*105;
   glow(x,y,140+i*6,'rgba(155,191,185,'+(.055+.17*(1-fog))+')');
  }
  c.restore();
 }
 function paint(){
  c.clearRect(0,0,w,h);if(sea)coast();
  for(const [a,b,d,k] of drops){
    const y=((b+t*(.016+k*k*.113))%1)*h,x=w*a+sin(y/31+d*44)*1.25;
    const r=1+d*2.7;
    c.globalAlpha=(.15+d*.42)*(a<.45? .35:1);c.lineCap='round';
    const trail=c.createLinearGradient(x,y-48*k,x,y);trail.addColorStop(0,'#eaffff00');trail.addColorStop(1,'#eaffff50');
    line(trail,r,[[x,y-48*k],[x-1,y-22*k],[x,y]]);
    c.beginPath();c.ellipse(x,y,r*.75,r*1.35,0,0,2*pi);c.fillStyle='#0b1c28a8';c.fill();c.strokeStyle='#cadde298';c.lineWidth=.65;c.stroke();
    c.fillStyle='#fff';c.fillRect(x-r*.35,y-r*.8,r*.53,1.35);c.globalAlpha=1;
  }
 }
 function tick(ts){if(!play||!visible||document.hidden)return;if(ts-last>39){t+=Math.min(.08,(ts-last)/1000);last=ts;paint()}frame=requestAnimationFrame(tick)}
 function run(){cancelAnimationFrame(frame);motion.textContent=play?'Pausar':'Animar';paint();frame=requestAnimationFrame(tick)}
 new ResizeObserver(()=>{w=canvas.clientWidth;h=canvas.clientHeight;const d=Math.min(1.5,devicePixelRatio);canvas.width=w*d;canvas.height=h*d;c.setTransform(d,0,0,d,0,0);run()}).observe(canvas);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(canvas);
 view.onclick=()=>{sea=!sea;if(sea&&!lighthouse.src){lighthouse.src='/juegos-de-misterio/faro.jpg';traveler.src='/juegos-de-misterio/abrigo.png';}view.textContent=sea?'Ver la casa':'Ver el faro';run()};
 motion.onclick=()=>{play=!play;run()};
 let ac,bus,timer,enabled=false;
 const tape=banner.parentNode.querySelector('audio');
 function level(){if(!ac)return;bus.gain.setTargetAtTime(enabled&&!document.hidden&&(!tape||tape.paused)? .34:0,ac.currentTime,.08)}
 function compose(){
  ac=new AudioContext();bus=ac.createGain();bus.gain.value=0;bus.connect(ac.destination);
  const src=ac.createBufferSource(),data=ac.createBuffer(1,ac.sampleRate*6,ac.sampleRate),array=data.getChannelData(0);
  for(let i=0;i<array.length;i++)array[i]=N()*2-1;
  src.buffer=data;src.loop=true;src.start();
  for(const f of [440,3600]){const filter=ac.createBiquadFilter(),gain=ac.createGain();filter.type='lowpass';filter.frequency.value=f;src.connect(filter).connect(gain).connect(bus);gain.gain.value=f===440? .23:.045;
   if(f===440){const tide=ac.createOscillator(),depth=ac.createGain();tide.frequency.value=.165;depth.gain.value=.18;tide.connect(depth).connect(gain.gain);tide.start()}}
  let n=0;
  function note(){if(!enabled||document.hidden)return;let f=[220,329.63,261.63,246.94,164.81,329.63,349.23,246.94][n++%8];
   [1,2.001,3.01,4.02].forEach((ratio,i)=>{const a=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;a.frequency.value=f*ratio;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.17/(1+i*3),t+.011);g.gain.exponentialRampToValueAtTime(.0001,t+4/(1+i*.7));a.connect(g).connect(bus);a.start(t);a.stop(t+4.1);});
  }
  note();timer=setInterval(note,2300);
 }
 sound.onclick=async()=>{enabled=!enabled;try{if(!ac)compose();await ac.resume();level();sound.textContent=enabled?'Silenciar':'Activar sonido';sound.setAttribute('aria-pressed',String(enabled));}catch{enabled=false;sound.textContent='Reintentar sonido'}};
 for(const event of ['play','pause','ended'])tape?.addEventListener(event,level);
 document.addEventListener('visibilitychange',()=>{run();level()});
})();