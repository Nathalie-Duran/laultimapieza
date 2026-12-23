
/* Transparent canvas overlay. All positions use an internal 1860 × 846 view. */
function worldAtmosphere(canvas) {
  'use strict';
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx){ const noop=()=>{}; return {setWorld:noop,setPointer:noop,suspend:noop,destroy:noop}; }
  const W=1860,H=846, PI=Math.PI, TAU=2*PI;
  const {sin,cos,pow,abs,min,max}=Math;
  const frac=x=>x-Math.floor(x), clamp=x=>max(0,min(1,x));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const fade=x=>ease((.58*W-x)/130)*ease((x+10)/34);
  let seed=20863;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const particles=Array.from({length:380},()=>({
    a:random(),b:random(),c:random(),d:random(),phi:TAU*random(),q:random(),j:random()
  }));
  function glow(rgb,core){
    const c=document.createElement('canvas');
    c.width=c.height=64;
    const g=c.getContext('2d'), col=a=>'rgba('+rgb+','+a+')';
    const grad=g.createRadialGradient(32,32,0,32,32,32);
    grad.addColorStop(0,core?'#fffad9':col(1));
    grad.addColorStop(.10,col(core?.93:.95));
    grad.addColorStop(.30,col(core?.34:.69));
    grad.addColorStop(.64,col(core?.065:.18));
    grad.addColorStop(1,col(0));
    g.fillStyle=grad;g.fillRect(0,0,64,64);
    return c;
  }
  const gold=glow('255,159,47',true), frost=glow('173,226,255',true);
  const sage=glow('185,255,190',true), steam=glow('162,207,225',false);
  function spark(stamp,x,y,r,alpha,ry=r){
    if(alpha<.005 || r<=0 || ry<=0)return;
    ctx.globalAlpha=clamp(alpha);
    ctx.drawImage(stamp,x-r,y-ry,r*2,ry*2);
  }
  function line(x1,y1,x2,y2,stroke,w,a){
    if(a<.004)return;
    ctx.lineWidth=w;ctx.globalAlpha=clamp(a);ctx.strokeStyle=stroke;
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  }
  function circle(x,y,r,fill,a){
    if(a<.005 || r<=0)return;
    ctx.globalAlpha=clamp(a);ctx.fillStyle=fill;ctx.beginPath();
    ctx.arc(x,y,r,0,TAU);ctx.fill();
  }
  let world=0,t=0,px=W/2,py=300,mx=px,my=py,hover=0,present=false;
  function rain(){
    ctx.globalCompositeOperation='screen';
    for(let i=0;i<175;i++){
      const p=particles[i],z=.19+.81*p.c,sy=250+715*z;
      const y=frac(p.a+t*sy/(H+60))*(H+60)-35;
      const x=p.b*1340-260+.30*y+8*sin(p.phi+t);
      const r=6+pow(z,3)*35;
      line(x,y,x+.30*r,y+r,'#b3dff1',.35+.85*z,fade(x+13)*(.036+.096*p.d));
    }
    for(let i=176;i<253;i++){
      const p=particles[i],k=frac(t*(.39+p.d*.51)+p.a);
      const x=20+p.b*795+k*105,y=(i%2===0?255:759)-147*sin(p.b*3.1)-p.j*93+340*k*(k-.65);
      spark(frost,x,y,1.9+p.d*3,sin(PI*k)*.5*fade(x));
    }
  }
  const lamps=[[140,175],[397,150],[560,206],[903,420],[108,348],[968,326]];
  function corridor(){
    ctx.globalCompositeOperation='lighter';
    lamps.forEach(([x,y],i)=>{
      const a=.091+.024*sin(t*3+i)+.01*sin(t*9.5+3*i);
      spark(i===3?frost:gold,x,y,103,a,146);
    });
    for(let i=0;i<177;i++){
      const p=particles[i],l=lamps[i%lamps.length],k=frac(t*(.061+.11*p.d)+p.a);
      const x=l[0]+(p.b-.5)*320+23*sin(p.phi+k*7);
      const y=l[1]+(k-.43)*358+29*cos(p.phi+k*6);
      const a=fade(x)*sin(PI*k)*(.24+.54*p.q)*(.63+.37*sin(t*2+p.phi));
      spark(i%6===3?frost:gold,x,y,1.3+4.4*pow(p.c,3),a);
    }
  }
  // Match the arc of the sand ribbon in the painting, from the turquoise to the sun.
  const orbit=[
    [381,419,393,347,474,275,601,282],
    [601,282,776,292,795,250,739,226],
    [739,226,673,188,548,190,545,151]
  ];
  function curve(q,j,s){
    const l=1-s;
    return l*l*l*q[j]+3*l*l*s*q[j+2]+3*l*s*s*q[j+4]+s*s*s*q[j+6];
  }
  const banks=[
    [493,598,513,698,13],[565,595,585,685,11],
    [506,711,519,789,13],[603,699,632,771,17]
  ];
  const flecks=[[527,280],[681,281],[403,361],[695,208],[454,600],[580,685],[523,794],[633,780],[394,429],[598,569]];
  function meridian(){
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<254;i++){
      const p=particles[i],k=frac(t*(.14+.09*p.c)+p.a);
      const n=k<.36?0:k<.70?1:2;
      const s=n===0?k/.36:n===1?(k-.36)/.34:(k-.70)/.30;
      const q=orbit[n],u=1-.72*k,wind=u*(p.q<.78?13:35);
      const x=curve(q,0,s)+wind*(p.b-.5+.33*sin(k*13+p.phi));
      const y=curve(q,1,s)+wind*(p.d-.5+.34*cos(k*14+p.phi));
      const a=sin(k*PI)**.38*(.37+.51*p.j)*(.77+.23*sin(p.phi+t*5));
      const r=(.57+1.25*p.q)*(1-.48*k);
      if(i%3===0)spark(gold,x,y,3.8*r,a*.77);
      circle(x,y,r*.79,p.q>.62?'#fff8c7':'#ffc04a',a);
    }
    // The two small streams spill over the upper rim and fall again from the lower lip.
    for(let i=254;i<354;i++){
      const p=particles[i],b=banks[i%4],k=frac(p.a+t*(1.9+.5*p.j));
      const dx=b[2]-b[0],x=b[0]+dx*(1-(1-k)**2)+b[4]*(p.b*2-1)+1.4*sin(7*k+p.phi);
      const y=b[1]+(b[3]-b[1])*(.26*k+.74*k*k);
      const a=sin(k*PI)*(.05+.22*p.q);
      line(x,y,x+1.6*(1-k),y+3+k*8,'#d3efff',.55+p.d,a);
      if(p.c>.6)spark(frost,x,y,2.1,a,3.6);
      if(i<302){
        const h=frac(p.d+t*(1.40+p.c));
        spark(frost,b[2]+(p.q-.5)*(b[4]+h*61),b[3]+3-42*h*(1-h)*p.d,1.3+p.b*1.4,sin(h*PI)*.5);
      }
    }
    flecks.forEach(([x,y],i)=>{
      const a=pow(.5+.5*cos(t*(1.86+i*.13)+i*2.35),22);
      const hue=i<4||i>7?gold:frost;
      spark(hue,x,y,4+10*a,.7*a);spark(hue,x,y,14,.62*a,1.6);
      spark(hue,x,y,1.5,.51*a,9);
    });
  }
  function paris(){
    // Snow exists only inside the winter reflection, not on the terrace.
    ctx.save();ctx.globalCompositeOperation='screen';
    ctx.beginPath();ctx.moveTo(768,158);ctx.lineTo(950,158);
    ctx.bezierCurveTo(953,266,969,351,859,405);
    ctx.bezierCurveTo(756,356,762,266,768,158);ctx.clip();
    for(let i=26;i<67;i++){
      const p=particles[i],k=frac(p.a+t*(.075+.13*p.j));
      const x=775+p.b*160+sin(k*10+p.phi)*9+cos(k*3+p.phi)*11;
      const y=157+k*222,r=.58+1.21*p.c,a=sin(k*PI)**.45*(.52+.46*p.d);
      circle(x,y,r,'#f3fcff',a);
      if(p.c>.63)spark(frost,x,y,3.5*r,a*.44);
    }
    ctx.restore();
    ctx.globalCompositeOperation='source-over';
    // Curved petals with a lit rim, a darker folded underside and individual tumbles.
    for(let i=0;i<23;i++){
      const p=particles[i],z=.25+.75*pow(i/22,1.7),v=.039+z*.051+p.c*.02;
      const k=frac(t*v+p.a),y=k*(H+165)-70;
      let x=p.b*1062+224*(k-.48)+sin(9*k+p.phi)*94+30*sin(16*k+p.phi);
      const a=fade(x+30)*(.4+.56*z);
      if(a<.015)continue;
      const ang=t*(.96+p.q*1.6)+p.phi;
      const facing=sin(ang), size=(6+21*z)*(.68+.57*p.j);
      ctx.save();ctx.translate(x,y);
      ctx.rotate(p.phi+sin(ang*.54)*1.13+cos(8*k)*.59);
      ctx.scale(size,size*(.10+.75*abs(facing)));
      ctx.globalAlpha=a;
      const g=ctx.createLinearGradient(-.5,-.87,.42,.71);
      g.addColorStop(0,facing>0?'#ff8b79':'#d92749');
      g.addColorStop(.21,facing>0?'#ec183c':'#a8082c');
      g.addColorStop(.74,'#9b0622');g.addColorStop(1,'#380614');
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-1,-.28);
      ctx.bezierCurveTo(-.52,-.65,.21,-1.03,.82,-.54);
      ctx.bezierCurveTo(1.34,.10,.53,.30,.40,.52);
      ctx.bezierCurveTo(-.09,.94,-.81,.50,-1,-.28);ctx.fill();
      ctx.fillStyle=facing>0?'#ff4352':'#6d0015';ctx.globalAlpha=a*.78;
      ctx.beginPath();ctx.moveTo(-.99,-.29);
      ctx.bezierCurveTo(-.52,-.16,.19,.32,.82,-.53);
      ctx.bezierCurveTo(.47,.32,-.24,.39,-.99,-.29);ctx.fill();ctx.restore();
    }
  }
  function glasshouse(){
    ctx.globalCompositeOperation='screen';
    for(let i=0;i<7;i++){
      const p=particles[i],x=380+280*cos(t*.17+p.phi);
      spark(steam,x,380+312*sin(p.phi+t*.099),149+118*p.d,.045+.02*cos(p.phi+t*.43),217);
    }
    for(let i=13;i<85;i++){
      const p=particles[i],k=frac(t*(.057+p.j*.069)+p.a),x=p.b*1010+24*sin(k*7+p.phi);
      spark(sage,x,727-634*k+31*sin(k*5+p.phi),1.8+p.c*4,fade(x)*(.20+.28*sin(p.phi+1.9*t))*sin(PI*k));
    }
    ctx.globalCompositeOperation='source-over';
    for(let i=88;i<199;i++){
      const p=particles[i],move=i%6===0;
      const k=frac(t*(move?.046+p.c*.037:.018)+p.a);
      const x=15+p.b*1020+(move?2.4*sin(k*18+p.phi):0);
      const y=move?k*H:22+p.d*798+6*k;
      const a=fade(x)*sin(k*PI)*(.34+p.c*.55),r=(move?2.4:1)+p.j*2.2;
      if(move){
        for(let j=1;j<=6;j++)line(x,y-8*(j-1),x,y-8*j,'#c1ebe6',r*.56,a*(7-j)*.018);
      }
      circle(x,y,r,'#011e21',a*.47);
      circle(x+r*.16,y+r*.25,r*.73,'#96cabc',a*.30);
      circle(x-r*.31,y-r*.33,r*.29,'#e8fffe',a*.85);
    }
  }
  const render=[()=>{},rain,corridor,meridian,paris,glasshouse];
  const rm=window.matchMedia('(prefers-reduced-motion: reduce)');
  let suspended=false,seen=false,dead=false,raf=0,previous=0,ready=false;
  function wipe(){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height)}
  function allowed(){return !dead&&!suspended&&world>0&&seen&&ready&&!document.hidden}
  function animate(now){
    raf=0;if(!allowed())return;
    if(!previous||now-previous>=30){
      const dt=previous?min(.058,(now-previous)/1000):0;
      previous=now;t+=dt;
      const rate=1-Math.exp(-dt*5.7);
      px+=(mx-px)*rate;py+=(my-py)*rate;hover+=((present?1:0)-hover)*rate;
      wipe();ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
      ctx.save();
      if(world>0){ctx.beginPath();ctx.rect(0,0,.58*W,H);ctx.clip()}
      render[world]();ctx.restore();
    }
    raf=requestAnimationFrame(animate);
  }
  function sync(){
    if(!allowed()){
      if(raf)cancelAnimationFrame(raf);
      raf=0;previous=0;wipe();return;
    }
    if(!raf)raf=requestAnimationFrame(animate);
  }
  function resize(){
    const dpr=min(window.devicePixelRatio||1,1.6,2560/max(1,canvas.clientWidth)),w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);
    ready=w>0&&h>0;
    if(ready&&(canvas.width!==w||canvas.height!==h)){canvas.width=w;canvas.height=h}
    sync();
  }
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
  const io=typeof IntersectionObserver==='function'?new IntersectionObserver(es=>{seen=es[es.length-1].isIntersecting;sync()}):null;
  ro?.observe(canvas);io?.observe(canvas);
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',sync);
  if(rm.addEventListener)rm.addEventListener('change',sync);else rm.addListener(sync);
  resize();
  return {
    setWorld(i){i=Number(i);if(!Number.isInteger(i)||i<0||i>5||dead)return;world=i;present=false;hover=0;wipe();sync()},
    setPointer(x,y){present=Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<=1&&y>=0&&y<=1;if(present){mx=x*W;my=y*H}},
    suspend(v){suspended=!!v;sync()},
    destroy(){
      dead=true;sync();ro?.disconnect();io?.disconnect();
      window.removeEventListener('resize',resize);
      document.removeEventListener('visibilitychange',sync);
      if(rm.removeEventListener)rm.removeEventListener('change',sync);else rm.removeListener(sync);
    }
  };
};

function worldLights(canvas){
 const c=canvas.getContext('2d',{alpha:true}),W=1860,H=846,pi=Math.PI,S=Math.sin;
 let seen=false,gone=false,id=0,t=0,last=0,frozen=false,world=0,aim=[-500,-500],x=-500,y=-500,enter=0;
 if(!c){const noop=()=>{};return {destroy:noop,setWorld:noop,highlight:noop,point:noop,suspend:noop}}
 const luminous=(a,b,r,col,o,sy=1)=>{if(o<=.001)return;c.save();c.globalAlpha=Math.min(o,1);c.translate(a,b);c.scale(1,sy);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(.28,col+'76');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore()};
 function shine(a,b,phase,scale){let p=Math.pow((1+S(t*1.72+phase))/2,12)*.87+.05;luminous(a,b,scale*39,'#ffb439',p);luminous(a,b,scale*85,'#fff5b3',p,.036);luminous(a,b,scale*6,'#ffffff',p,2.1)}
 function beam(a,b,len,amount,ang=.11,width=70){
 c.save();c.translate(a,b);c.rotate(ang);const g=c.createLinearGradient(0,0,len,0);
 g.addColorStop(0,'#fffbdd');g.addColorStop(.28,'#ffca76');g.addColorStop(1,'#ffce7000');c.fillStyle=g;
 for(let j=1;j<=7;j++){c.globalAlpha=amount*.15;c.beginPath();c.moveTo(0,-2);c.lineTo(len,-width*j/7);c.lineTo(len,width*j/7);c.lineTo(0,3);c.fill()}
 c.restore();luminous(a,b,len*.11,'#ffd695',amount*1.2)}
 function paint(){
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.clearRect(0,0,W,H);c.globalCompositeOperation='screen';
  if(!world||frozen)return;
  const pulse=.5+.5*S(t*1.54);
  if(world===1){
    beam(701,73,650,.1+.26*Math.pow(pulse,2),.185+.14*S(t*.96),110);
    shine(1040,165,.6,.77);shine(852,395,4,.78);shine(490,426,2,.8);
    luminous(481,28,282,'#c7e6ff',.26*Math.pow(Math.max(0,S(t*.93)),56))
  }else if(world===2){
    for(const [xx,yy] of [[315,104],[931,186],[1112,304],[796,395],[1027,395]])luminous(xx,yy,119,'#ff8b22',.18+.08*S(2*t+xx)+.067*S(t*6+yy));
    luminous(913,447,95,'#79d4ff',.23*pulse,1.97);
    shine(585,646,2,1.45);shine(278,237,0,.7);shine(692,269,3,.43);
  }else if(world===3){
    c.save();c.translate(547,90);c.strokeStyle='#ffae48';c.shadowColor='#ffbd56';c.shadowBlur=22;c.lineWidth=4;c.globalAlpha=.22+.47*pulse;c.beginPath();c.arc(0,0,64,0,pi*2);c.stroke();c.restore();
    const o=t*.42;luminous(547+64*Math.cos(o),90+64*S(o),51,'#ffb441',.8);shine(388,432,1,.95);shine(148,334,-1,.67);
  }else if(world===4){
    shine(580,144,1.7,.74);shine(799,145,-1,.76);shine(883,423,3,.55);shine(632,626,0,.7);
    luminous(160,235,114,'#ffc386',.28*pulse);luminous(853,194,44,'#c8dcff',.35*(1-pulse));
  }else if(world===5){
    beam(384,99,618,.11+.13*pulse,.75+.03*S(t*.47),90);
    luminous(429,458,136,'#abdcf4',.12*Math.pow(pulse,3));shine(436,297,0,1.12);shine(270,544,2,.62);
    luminous(128,101,103,'#bff8fc',.17*(1-pulse));
  }
  if(x>0&&x<1120)luminous(x,y,160,'#f8cb86',.16);
  if(enter<1)luminous(640,350,770,'#ffd9a6',Math.sin(enter*pi)*.14);
 }
 function loop(now){id=0;if(gone||!seen||!world||frozen||document.hidden)return;if(now-last<30){id=requestAnimationFrame(loop);return}let dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;enter+=dt*1.38;
 let k=1-Math.exp(-dt*9);
 x+=(aim[0]-x)*k;y+=(aim[1]-y)*k;paint();id=requestAnimationFrame(loop)}
 function sync(){if(id)cancelAnimationFrame(id);id=0;if(gone||!seen||!world)return;if(!frozen&&!document.hidden)id=requestAnimationFrame(loop);else paint()}
 function size(){let factor=Math.min(devicePixelRatio||1,1.7,2400/Math.max(1,canvas.clientWidth));canvas.width=Math.round(canvas.clientWidth*factor);canvas.height=Math.round(canvas.clientHeight*factor);paint()}
 const ro=new ResizeObserver(size),io=new IntersectionObserver(entries=>{seen=entries.at(-1).isIntersecting;sync()});
 ro.observe(canvas);io.observe(canvas);size();document.addEventListener('visibilitychange',sync);sync();
 return {destroy(){gone=true;sync();ro.disconnect();io.disconnect();document.removeEventListener("visibilitychange",sync)},point(u,v){aim=[u*W,v*H];if(u<0||x<0){x=aim[0];y=aim[1]}},setWorld(i){world=i;enter=0;x=y=-1;aim=[-1,-1];paint();sync()},suspend(v){frozen=v;sync()}};
}



const markup=`<style>
*{box-sizing:border-box}
:host{color-scheme:dark;--oro:#eac276;--tinta:#03090e;--ivory:#fff1cf}
:host{display:block;color:var(--ivory);font-family:Titular,Arial,sans-serif}
button{color:inherit;background:none;border:0;padding:0;cursor:pointer;font:inherit;touch-action:manipulation}
button:focus-visible{outline:2px solid #ffdc94;outline-offset:-3px}
svg{display:block;flex-shrink:0}
main{margin:auto;line-height:1.2;width:min(100%,max(72vw,calc((100svh - 84px) * 1.84)),2050px);container-type:inline-size;position:relative;isolation:isolate}
header{height:max(46px,4.7cqw);position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 3.2cqw;z-index:3;background:linear-gradient(180deg,#040a10,#081118);border-bottom:1px solid #caac722c}
.title,.return{white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:1.55cqw}
.title{font-size:max(25px,2.95cqw);line-height:1;font-family:Adagio,Georgia,serif;letter-spacing:-.03em}
.title:before,.title:after,.status:before,.status:after,.genre:before,.genre:after{content:'';flex:none;width:5.4cqw;height:1px;background:linear-gradient(90deg,transparent,#d9ab57)}
.title:after,.status:after,.genre:after{transform:rotate(180deg)}
.return{min-height:3.9cqw;font-size:max(12px,1.12cqw);gap:.8cqw;letter-spacing:.105em;text-transform:uppercase;color:#f3dcab}
.return svg{width:1.8cqw;transition:transform .34s}
.return:hover svg{transform:translateX(-22%)}
.toggle{justify-self:end;min-height:max(36px,3.8cqw);font-size:max(12px,1.05cqw);display:flex;gap:.67cqw;align-items:center;letter-spacing:.03em;color:#d0bf9f}
.toggle svg{width:max(19px,1.65cqw)}
.toggle[aria-pressed=true] svg{color:#ffdc91;filter:drop-shadow(0 0 6px #f4a52888)}
.toggle[aria-pressed=false] svg{color:#8f918d}
.toggle[aria-pressed=true] .across{display:none}
.toggle:hover,.return:hover{color:white}
[hidden]{display:none!important}
.viewport{position:relative;height:45.48387cqw;overflow:hidden;background:#03090e;isolation:isolate}
.world{position:absolute;inset:0;overflow:hidden;isolation:isolate;touch-action:pan-y}
.art,canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;user-select:none;display:block}
.art{visibility:hidden;object-fit:fill}
.art.shown{visibility:visible}
#lights{mix-blend-mode:screen}
.legend{position:absolute;z-index:2;inset:0 1.65% 0 auto;width:38.2%;height:76%;display:flex;justify-content:center;align-items:center;flex-direction:column;text-align:center;pointer-events:none;color:var(--ivory)}
.genre,.status{display:flex;align-items:center;justify-content:center;gap:1.02cqw;font-size:1.015cqw;font-weight:400;text-transform:uppercase;letter-spacing:.26em;color:#f4ce88;line-height:1.24}
.genre:before,.genre:after{width:2.3cqw}
h3{font:400 5.42cqw/.92 Adagio,Georgia,serif;letter-spacing:-.044em;text-wrap:balance;margin:1.24cqw 0 1.21cqw;text-shadow:0 1px 9px #0f0501;color:#fff4db}
[data-world="4"] h3{font-size:4.39cqw;line-height:.98}
[data-world="3"] h3{font-size:5.11cqw}
.whisper{margin:0;font:italic 1.55cqw/1.35 Sonata,Georgia,serif;color:#f8e6c6;text-shadow:0 1px 8px #000;max-width:94%;white-space:normal;text-wrap:balance}
.status{margin-top:2.5cqw;letter-spacing:.3em;font-size:.98cqw;color:#eac276}
.status:before,.status:after{width:4cqw}
.legend:not([hidden])>*{animation:appear .72s cubic-bezier(.22,.67,.29,1) both}
.legend h3{animation-delay:.06s}.legend .whisper{animation-delay:.13s}.legend .status{animation-delay:.22s}
@keyframes appear{from{transform:translateY(.9cqw);opacity:0}to{transform:none;opacity:1}}
nav{display:grid;grid-template-columns:repeat(5,1fr);height:4.346cqw;min-height:40px;position:relative;background:linear-gradient(to bottom,#0a1219,#03090e);border-top:1px solid #eac27647}
nav button{display:flex;align-items:center;justify-content:center;gap:.84cqw;position:relative;letter-spacing:.125em;font-size:clamp(9px,.88cqw,26px);color:#decfb4;text-transform:uppercase;transition:color .22s}
nav button:not(:last-child):after{position:absolute;right:0;width:1px;top:30%;bottom:30%;content:'';background:linear-gradient(transparent,#b2976766,transparent)}
nav svg{width:1.8cqw;height:1.8cqw;min-height:20px;min-width:20px;color:var(--oro);transition:transform .3s ease-out}
nav button:before{content:'';width:60%;height:2px;position:absolute;top:-1px;left:20%;background:linear-gradient(90deg,transparent,#ffdf94,transparent);transform:scaleX(0);transition:transform .28s}
nav button:is([aria-current=true],:focus-visible,.lit,:hover):before{transform:none}
nav button:is([aria-current=true],:focus-visible,.lit,:hover){color:#fff3d9;background:radial-gradient(ellipse at 50% 0,#e5af4320,transparent 71%)}
nav button:is([aria-current=true],:focus-visible,.lit,:hover) svg{filter:drop-shadow(0 0 5px #ffbd4970);transform:translateY(-3%);color:#ffe8b1}
.tip{white-space:nowrap;position:absolute;bottom:calc(100% + .35cqw);border:1px solid #d5b06a52;padding:.46em .87em;font:400 1.27cqw/1.1 Adagio,Georgia,serif;opacity:0;pointer-events:none;background:#05090df5;color:#fff2d6;transition:opacity .2s;letter-spacing:0;text-transform:none;z-index:3}
nav button:hover .tip,nav button:focus-visible .tip{opacity:1;transition-delay:.32s}
.sr{position:absolute;clip-path:inset(50%);overflow:hidden;width:1px;height:1px;white-space:nowrap}
.still *{animation:none!important;transition:none!important}
@media (max-aspect-ratio: 1/1),(max-width:680px) and (orientation:portrait){
main{width:min(100%,max(300px,calc((100svh - 106px) * .61)));margin:auto}
header{height:max(44px,13cqw);display:flex;justify-content:space-between;padding:0 3cqw}
.title{display:flex;font-size:7.7cqw}.toggle span,.title:before,.title:after{display:none}
.return{gap:1.6cqw;font-size:3.15cqw;min-height:44px}
.return svg{width:5.5cqw}
.toggle{width:10cqw;justify-content:center;min-height:44px}
.toggle svg{width:5.4cqw}
.viewport{height:133cqw;overflow:hidden}
.world{width:172%;height:auto;inset:0 auto auto 0;aspect-ratio:1860/846;transition:transform .55s cubic-bezier(.2,.8,.2,1)}
.viewport:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(0deg,#03090e 44%,transparent 56%)}
.mobile{display:block;position:absolute;z-index:2}

.legend{inset:auto 0 0;width:100%;height:58cqw;padding:0 2cqw;justify-content:center}
.genre,.status{gap:3cqw;letter-spacing:.2em;font-size:3.1cqw}
.genre:before,.genre:after,.status:before,.status:after{width:10cqw}
h3,[data-world="3"] h3{margin:3cqw 0;font-size:11.2cqw;line-height:.89}
[data-world="4"] h3{font-size:9.9cqw}
.whisper{font-size:4cqw}
.status{margin-top:6cqw;font-size:3cqw}
nav{height:max(44px,15cqw)}nav svg{width:7.4cqw;height:7.4cqw}
nav button .label,.tip{display:none}
}
@media (orientation:landscape) and (max-width:880px){nav button{font-size:max(9px,1.07cqw);letter-spacing:.055em} nav{min-height:32px} .toggle{font-size:max(11px,1.4cqw)}.return{font-size:1.4cqw}.genre,.status{font-size:1.24cqw}}

:host{background:var(--tinta);font-size:16px;line-height:1.2}
main:focus{outline:none}
header{background:#060e13;border-bottom:1px solid #caac722c}
.title,.return{grid-column:2;grid-row:1}
.toggle{grid-column:3;grid-row:1}
.loading{position:absolute;bottom:15%;z-index:5;left:50%;transform:translateX(-50%);background:#03090ef2;border:1px solid #dfb76875;box-shadow:0 6px 24px #000b;padding:.75em 1.4em;font-size:clamp(14px,1.3cqw,20px);color:var(--ivory);pointer-events:none;text-align:center}
nav button:nth-child(5) .tip{right:4%}
nav button:nth-child(1) .tip{left:4%}
nav svg{flex-shrink:0}
@media (max-aspect-ratio:1/1),(max-width:680px) and (orientation:portrait){
 .space{width:10cqw}
 .legend .whisper{font-size:clamp(13px,4cqw,24px);line-height:1.25}
 .whisper + .status{margin-top:4cqw}
 .toggle{min-width:42px}
 .status,.genre{font-size:max(11px,3.1cqw)}
 .return{font-size:max(12px,3.15cqw)}
 .title{letter-spacing:-.02em}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

/* La mesa permite comparar las cinco pistas sin abrir las historias. */
:host{background:#060e13;--ivory:#f6ead6;--oro:#dec38b}
main[data-world="0"]{width:min(94%,1660px);padding:clamp(20px,4.4svh,64px) 0 0}
[data-world="0"] .viewport,[data-world="0"] nav,main:not([data-world="0"]) .desk{display:none}
[data-world="0"] header{background:none;border:0;height:auto;padding:0 2cqw;min-height:44px}
[data-world="0"] .title{font:400 clamp(36px,3.8cqw,65px)/1.15 Adagio,Georgia,serif;letter-spacing:-.03em}
[data-world="0"] .title:before,[data-world="0"] .title:after{width:7.6cqw;opacity:.72}
.toggle{color:#d8cab4}
.desk{position:relative;margin:clamp(6px,1.8svh,26px) 0 0;isolation:isolate}
.desk::before{content:'';position:absolute;inset:-10% 0 0;z-index:-1;background:radial-gradient(ellipse at 50% 40%,#a0763811,transparent 71%)}
.desk .hits{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:start;position:relative;inset:auto;width:auto;height:auto;pointer-events:auto}
.desk .hits button{height:auto;position:relative;inset:auto;margin:0;padding:0 0 10px;width:100%;display:flex;flex-direction:column;align-items:center;text-align:center;cursor:pointer;outline-offset:0;border-radius:4px}
.desk .hits button:focus-visible{outline:1px solid #e6c89199}
.prop{position:relative;display:block;width:100%;aspect-ratio:1.04;isolation:isolate}
.still-life,.light{position:absolute;inset:0;pointer-events:none}
.still-life{background-image:url('/miramar/mesa-marfil.webp');background-repeat:no-repeat;background-size:var(--sprite-size,500%) auto;background-position:var(--pos) center;mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);transition:transform .65s cubic-bezier(.2,.8,.2,1),filter .52s ease;filter:saturate(.6) brightness(.93)}
.prop{mask-image:linear-gradient(transparent,#000 14%,#000 80%,transparent)}
.light{opacity:0;mix-blend-mode:screen;background:radial-gradient(ellipse at 50% 54%,#edbb6426,transparent 65%);transition:opacity .5s}
.hits button.lit .light{opacity:1}
.hits button.lit .still-life{filter:saturate(.77) brightness(1.16);transform:translateY(-1.5%) scale(1.045)}
.hits button.lit .light:after{content:'';position:absolute;inset:0;background:linear-gradient(114deg,transparent 42%,#ffe4b411 47%,#fff5ce2d 50%,transparent 55%) 100% center/250% 100% no-repeat;animation:ray .95s ease-in-out both;mask-image:radial-gradient(ellipse,#000 30%,transparent 66%)}
@keyframes ray{from{background-position:100% center}to{background-position:0 center}}
.kind{display:block;color:#d9bd88;font:400 clamp(11px,.945cqw,17px)/1.2 Titular,Arial,sans-serif;letter-spacing:.13em;text-transform:uppercase}
.name{margin:.5em 0 0;color:#f2e7d4;font:400 clamp(23px,2.1cqw,36px)/1.06 Adagio,Georgia,serif;max-width:92%;letter-spacing:-.02em;text-wrap:balance;transition:color .35s}
.hits button.lit .name{color:#ffdc95}
.availability{display:flex;align-items:center;justify-content:center;gap:21px;font:400 clamp(13px,1.07cqw,18px)/1.3 Titular,Arial,sans-serif;color:#d7bc85;text-transform:uppercase;letter-spacing:.25em;margin:clamp(18px,4svh,60px) auto 0}
.availability:before,.availability:after{content:'';height:1px;width:min(17vw,192px);background:linear-gradient(to right,transparent,#a88d5d9c)}
.availability:after{transform:rotate(180deg)}
.world .art{filter:saturate(.55) brightness(.94)}
.world canvas{opacity:.75}
#lights{opacity:.68}
.still .light,.still .light:after{display:none}
.still .hits button.lit .still-life{transform:none}
@media (max-width:990px) and (min-width:701px){
 .kind{font-size:clamp(10px,1.25cqw,13px);letter-spacing:.04em}
 .name{font-size:clamp(20px,2.72cqw,24px)}
}
@media (max-width:700px),(max-aspect-ratio:1/1) and (max-width:950px){
 main[data-world="0"]{width:min(96%,600px);padding-top:16px}
 [data-world="0"] .title{font-size:clamp(29px,8.5cqw,44px)}
 [data-world="0"] .toggle{width:42px}
 [data-world="0"] .toggle span,[data-world="0"] .title:before,[data-world="0"] .title:after{display:none}
 [data-world="0"] .space{width:42px}
 .desk{margin-top:5px}
 .desk .hits{grid-template-columns:repeat(4,1fr);row-gap:2px}
 .desk .hits button{grid-column:span 2;padding-bottom:7px}
 .desk .hits button:nth-child(5){grid-column:2 / span 2}
 .prop{width:76%;aspect-ratio:1.18}
 .kind{font-size:clamp(10px,2.85cqw,13px);letter-spacing:.075em}
 .name{font-size:clamp(19px,5.75cqw,30px);margin-top:.22em;max-width:98%}
 .availability{margin-top:12px;gap:12px;font-size:12px}
 .availability:before,.availability:after{width:12vw}
}
@media(max-height:500px) and (orientation:landscape){
 main[data-world="0"]{width:96%;padding-top:4px}
 .desk .hits{grid-template-columns:repeat(5,minmax(0,1fr))}
 .desk .hits button,.desk .hits button:nth-child(5){grid-column:span 1}
 .prop{width:92%;aspect-ratio:1.12}
 [data-world="0"] .title{font-size:27px}
 .kind{font-size:10px;letter-spacing:.025em}
 .name{font-size:clamp(16px,2.7cqw,22px)}
 .availability{margin:8px 0}
}
.hits button:nth-child(1){--pos:0%;--glow-x:60%;--glow-y:39%}
.hits button:nth-child(2){--pos:25%;--glow-x:27%;--glow-y:27%}
.hits button:nth-child(3){--pos:50%;--glow-x:42%;--glow-y:50%}
.hits button:nth-child(4){--pos:75%;--glow-x:46%;--glow-y:53%}
.hits button:nth-child(5){--pos:100%;--glow-x:39%;--glow-y:48%}
.still-life{mask-image:none;transform:none}
.hits button.lit .still-life{transform:none}
.light{background:radial-gradient(ellipse at var(--glow-x) var(--glow-y),#f6c48430,transparent 58%);mask-image:linear-gradient(to right,transparent,#000 17%,#000 82%,transparent)}
.prop{mask-image:linear-gradient(transparent,#000 12%,#000 84%,transparent);aspect-ratio:.69}
.kind{margin-top:5px}
@media(min-width:701px) and (min-aspect-ratio:1001/1000),(min-width:951px),(max-height:500px) and (orientation:landscape){
 main[data-world="0"]{width:min(94%,max(75vw,calc((100svh - 316px) * 3.5)),1660px)}
 .desk .hits{mask-image:linear-gradient(90deg,transparent 0,#000 2%,#000 98%,transparent 100%)}
 .desk .hits .still-life{filter:saturate(.67) brightness(.98)}
 .desk .hits button.lit .still-life{filter:saturate(.78) brightness(1.05)}
 .desk .hits .prop{width:100%}
 .availability{margin-top:clamp(12px,2.1svh,32px)}
 .name{max-width:89%}
}
@media(max-width:700px) and (min-height:501px),(max-aspect-ratio:1/1) and (max-width:950px){
 .prop{width:clamp(83px,15svh,35cqw);max-width:68%;aspect-ratio:.696;mask-image:linear-gradient(transparent,#000 12%,#000 84%,transparent)}
 .prop{width:min(30cqw,10.6svh)}
 .still-life{mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
 .hits button:nth-child(2){--pos:24.32%}
 .hits button:nth-child(3){--pos:48.24%}
 .hits button:nth-child(4){--pos:74.1%}
 .hits button:nth-child(5){--pos:98.61%}
 .kind{margin-top:.25em}
 .name{font-size:clamp(19px,5.55cqw,29px)}
}
@media(max-height:500px) and (orientation:landscape){
 main[data-world="0"]{width:min(86%,max(70vw,calc((100svh - 202px) * 3.3)))}
 .prop{aspect-ratio:.72}
 .availability{margin-top:1px}
}

</style><main role="group" tabindex="-1" data-world="0" aria-label="La Última Pieza">
<header>
<span class="space" aria-hidden="true"></span>
<div class="title">Elige tu mundo</div>
<button class="return" hidden><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M32 11H2m10-9L2 11l10 9"/></svg>Ver mundos</button>
<button class="toggle" aria-label="Efectos gráficos" aria-pressed="true" title="Activar o desactivar los efectos gráficos"><svg viewBox="0 0 32 32" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true"><path d="M14 4C13 13 11 15 3 16c8 1 10 3 11 12 1-9 3-11 11-12-8-1-10-3-11-12zM25 1v10m-5-5h10M25 22v8m-4-4h8"/><path class="across" d="M3 3l26 26"/></svg><span>Efectos</span></button>
</header>
<section class="desk" aria-label="Objetos de las cinco historias">
 <div class="hits" role="group" aria-label="Elige tu mundo"></div>
 <div class="availability">Próximamente</div>
</section>
<section class="viewport" aria-label="Escenas">
<div class="world"><span class="art placeholder"></span><img draggable="false" alt="" class="art " id="art1" data-src="/miramar/objeto-1.webp?v=galeria3"><img draggable="false" alt="" class="art " id="art2" data-src="/miramar/objeto-2.webp?v=galeria3"><img draggable="false" alt="" class="art " id="art3" data-src="/miramar/objeto-3.webp?v=galeria3"><img draggable="false" alt="" class="art " id="art4" data-src="/miramar/objeto-4.webp?v=galeria3"><img draggable="false" alt="" class="art " id="art5" data-src="/miramar/objeto-5.webp?v=galeria3"><canvas id="atmos" aria-hidden="true"></canvas><canvas id="lights" aria-hidden="true"></canvas></div>
<div class="legend" hidden><div class="genre"></div><h3></h3><p class="whisper"></p><div class="status">Próximamente</div></div>


</section>
<div class="loading" role="status" hidden></div>
<nav aria-label="Explorar las cinco historias"></nav>
<div class="sr" role="status" aria-live="polite"></div>
</main>`;
function mount(host,root,signal){
 const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
const names=['Elige tu mundo','La otra hija','La habitación 613','El último meridiano','Todas las vidas que no vivimos','División Cero'];
const genres=['','Suspense','Terror psicológico','Aventuras','Romance','Policíaco paranormal'];
const titles=['','La otra hija','La habitación<br>613','El último<br>meridiano','Todas las vidas<br>que no vivimos','División Cero'];
const clues=["","Creías conocer la historia de tu familia.","Hay habitaciones de las que nunca se sale. Incluso después de haber abandonado el hotel.","Hay lugares que desaparecieron de los mapas. Y otros que alguien se aseguró de que jamás aparecieran.","Hay personas que conocemos una sola vez y a las que echamos de menos durante toda una vida.","Hay personas que desaparecen sin dejar rastro. Otras dejan demasiados."];
const icons=[
'<g transform="rotate(-10 16 16)"><rect x="4" y="4" width="24" height="25" rx="1"/><path d="M4 23h24M7 20l5-6 4 4 4-6 5 7"/><circle cx="11" cy="10" r="2"/></g>',
'<path d="M19 15L6 28l-3-3 13-13M7 22l4 4m-1-7 2 2M22 4c4-3 8 1 6 5 4 4-1 9-5 7-5 4-10-2-7-6-2-4 2-8 6-6z"/><circle cx="22" cy="10" r="2"/>',
'<circle cx="16" cy="17" r="12"/><path d="M16 5V2m-2 0h4m-7 21 3-8 8-4-4 8zm3-8 4 4M16 7v2m0 16v2M6 17h2m16 0h2"/>',
'<rect x="2" y="7" width="28" height="19" rx="1"/><path d="m3 8 11 9m15-9L18 17m-6-1-9 9m17-9 9 9"/><circle cx="16" cy="18" r="2.8"/>',
'<rect x="2" y="9" width="28" height="18" rx="2"/><path d="m9 9 3-4h8l3 4M5 6h3m16 7h3"/><circle cx="16" cy="18" r="6"/><path d="M13 18a3 3 0 013-3"/>'];
const main=$('main'),viewport=$('.viewport'),world=$('.world'),hits=$('.hits'),legend=$('.legend'),nav=$('nav'),back=$('.return'),toggle=$('.toggle'),arts=$$('.art');
const mobile=matchMedia('(max-aspect-ratio: 1/1), (max-width:680px) and (orientation:portrait)');
const centers=[.112,.299,.497,.702,.889];
let scene=0,choice=0,anim=null,focusPiece=-1,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const atmosphere=worldAtmosphere($('#atmos')),light=worldLights($('#lights'));
function selectPiece(which){
 choice=(which+5)%5;
}
function mark(j){
 focusPiece=j;
 
 for(const [k,b] of [...hits.children].entries())b.classList.toggle('lit',j===k);
 for(const [k,b] of [...nav.children].entries())b.classList.toggle('lit',j===k);
}
function setStill(v){still=v;main.classList.toggle('still',v);toggle.setAttribute('aria-pressed',String(!v));atmosphere.suspend(v);light.suspend(v);if(v){anim?.finish();arts.forEach(el=>el.getAnimations?.().forEach(a=>a.finish()))}}
let requested=0,errorTimer=0;
const message=$('.loading');
function warm(i){
 const a=arts[i];
 if(!a.src)a.src=a.dataset.src;
}
function changeScene(to){
 if(!Number.isInteger(to)||to<0||to>5)return;
 requested=to;clearTimeout(errorTimer);
 message.hidden=true;
 if(to===scene)return;
 if(!to){displayScene(0);return}
 const image=arts[to];
 const show=()=>{
  if(signal.aborted||requested!==to)return;
  message.hidden=true;displayScene(to);
 };
 if(image.complete&&image.naturalWidth){show();return}
 message.textContent='Abriendo '+names[to]+'…';message.hidden=false;
 image.onload=()=>{image.onload=image.onerror=null;show()};
 image.onerror=()=>{
  image.onload=image.onerror=null;
  if(image.dataset.src)image.removeAttribute('src');
  if(signal.aborted||requested!==to)return;
  message.textContent='No se ha podido abrir la escena. Vuelve a intentarlo.';
  errorTimer=setTimeout(()=>{message.hidden=true},3800);
 };
 if(image.complete&&image.src)image.src=image.dataset.src||image.src;
 else warm(to);
}

function displayScene(to){
 if(to===scene||to<0||to>5)return;
 if(anim){anim.onfinish=null;anim.cancel();anim=null;}
 for(const a of arts){a.style.zIndex="";a.classList.toggle("shown",a===arts[scene]);}
 const old=scene;scene=to;
 const prev=arts[old],next=arts[to];
 main.dataset.world=String(to);
 const wasHit=hits.contains(root.activeElement)||root.activeElement===null;
 const wasBack=root.activeElement===back;
 hits.hidden=!!to;back.hidden=!to;$('.title').hidden=!!to;legend.hidden=true;void legend.offsetWidth;
 if(to){choice=to-1;$('.genre').textContent=genres[to];$('h3').innerHTML=titles[to];$('.whisper').textContent=clues[to];legend.hidden=false;}
 else selectPiece(choice);
 for(const [i,b] of [...nav.children].entries())b.setAttribute('aria-current',String(i===to-1));
 $('.sr').textContent=to?[names[to],genres[to],clues[to],'Próximamente'].join('. '):names[0];
 main.setAttribute('aria-label',names[to]);
 atmosphere.setWorld(to);light.setWorld(to);mark(-1);
 if(to)next.classList.add('shown');next.style.zIndex='0';prev.style.zIndex='-1';
 const finalize=()=>{prev.classList.remove('shown');prev.style.zIndex='';next.style.zIndex=''};
 if(to&&!still&&!mobile.matches&&next.animate){
   const mx=old?27:centers[to-1]*100;
   const my=old?51:30;
   const circle=n=>'circle('+n+'% at '+mx+'% '+my+'%)';
   anim=next.animate([{clipPath:circle(1),opacity:.1},{clipPath:circle(42),opacity:1,offset:.46},{clipPath:circle(160),opacity:1}],{duration:760,easing:'cubic-bezier(.18,.65,.26,1)'});
   anim.onfinish=()=>{if(scene===to){finalize();anim=null}};
 }else {finalize();if(to&&!still&&next.animate)next.animate([{opacity:.3},{opacity:1}],{duration:360})}
 const section=host.closest('#mundos');
 const bar=host.closest('.store').querySelector('.store-top');
 if(Math.abs(section.getBoundingClientRect().top-bar.getBoundingClientRect().bottom)>3){
   section.scrollIntoView({block:'start',behavior:'instant'});
 }
 if(wasHit&&to)back.focus({preventScroll:true});else if(wasBack&&!to)hits.children[choice].focus({preventScroll:true});
}
for(let j=0;j<5;j++){
 const i=j+1, h=document.createElement('button'),b=document.createElement('button');
 const object=['Fotografía','Llave','Brújula','Carta','Cámara'][j];
 h.setAttribute('aria-label',object+' · '+names[i]);
 h.innerHTML='<span class="prop" aria-hidden="true"><span class="still-life"></span><span class="light"></span></span><span class="kind">'+genres[i]+'</span><span class="name">'+names[i]+'</span>';b.setAttribute('aria-label',names[i]+' · '+genres[i]);
 b.innerHTML='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[j]+'</svg><span class="label">'+genres[i]+'</span><span class="tip">'+names[i]+'</span>';
 hits.append(h);nav.append(b);
 for(const el of [h,b]){
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){mark(j);warm(i)}});
  el.addEventListener('pointerleave',()=>mark(-1));
  el.addEventListener('focus',()=>{mark(j);warm(i)});el.addEventListener('blur',()=>mark(-1));
  el.addEventListener('click',()=>{if(swipeTime&&performance.now()-swipeTime<340)return;changeScene(i)});
 }
}
let swipeTime=0,initial=null;
world.addEventListener('pointermove',ev=>{const r=world.getBoundingClientRect();const x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;atmosphere.setPointer(x,y);light.point(x,y)});
world.addEventListener('pointerleave',()=>{atmosphere.setPointer(null,null);light.point(-1,-1)});
viewport.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')initial=[e.clientX,e.clientY]});
viewport.addEventListener('pointercancel',()=>initial=null);
function cycle(n){if(scene)changeScene(1+((scene-1+n+5)%5));else{selectPiece(choice+n);hits.children[choice].focus({preventScroll:true})}}
viewport.addEventListener('pointerup',e=>{if(!initial)return;const dx=e.clientX-initial[0],dy=e.clientY-initial[1];initial=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){swipeTime=performance.now();cycle(dx<0?1:-1)}});

back.onclick=()=>changeScene(0);toggle.onclick=()=>setStill(!still);
host.closest('#mundos').addEventListener('keydown',e=>{if(e.metaKey||e.altKey||e.ctrlKey)return;
if(e.key==='Escape'){changeScene(0);return}
if(/^[1-5]$/.test(e.key))changeScene(+e.key);
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(!scene&&focusPiece>=0)choice=focusPiece;cycle(e.key==='ArrowLeft'?-1:1)}
},{signal});
mobile.addEventListener('change',()=>{mark(-1)},{signal});
selectPiece(0);setStill(still);
matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>setStill(e.matches),{signal});
 const reset=()=>changeScene(0);
 host.closest('.store').querySelectorAll('[data-do="scroll-worlds"]').forEach(button=>button.addEventListener('click',reset,{signal}));
 signal.addEventListener('abort',()=>{anim?.cancel();clearTimeout(errorTimer);atmosphere.destroy();light.destroy()},{once:true});
}

if(typeof customElements!=='undefined'&&!customElements.get('lup-objetos')){
 customElements.define('lup-objetos',class extends HTMLElement {
  connectedCallback(){
   const root=this.shadowRoot||this.attachShadow({mode:'open'});
   this.lifecycle=new AbortController();
   root.innerHTML=markup;
   mount(this,root,this.lifecycle.signal);
  }
  disconnectedCallback(){this.lifecycle.abort()}
 });
}
