// Transparent stage lighting. All coordinates refer to the uncut photograph.
(()=>{
  'use strict';
  const {PI,sin,cos,pow,exp,max,min,random}=Math, tau=2*PI;
  const unit=x=>max(0,min(x,1));
  const fract=x=>x-Math.floor(x);
  const ease=x=>{x=unit(x);return x*x*(3-2*x)};
  const gold='255,194,88',sky='149,222,255',white='247,249,240';
  const noop=()=>{};
  const stopped={destroy:noop,hit:noop,resolve:noop};
  const stages=['verja','salon','pozo','mesa','astros','riego','tunel','camara'];
  window.DosCine=(container,{art='',role='A',fx}={})=>{
    const canvas=document.createElement('canvas'), c=canvas.getContext('2d');
    if(!c)return stopped;
    const html=document.documentElement;
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const ruin=String(role).toUpperCase()==='B';
    const world=ruin?sky:gold;
    const set=/mansion-(?:room|ruin)-(\d)\.webp/.exec(art);
    fx=fx||stages[set?.[1]-1]||'mesa';
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText='position:absolute;inset:0;pointer-events:none;width:100%;height:100%;z-index:1;display:block';
    container.append(canvas);
    const ghost=(fx==='verja'&&ruin||fx==='insomnio')?new Image():null;
    if(ghost)ghost.src='/juegos-de-misterio/abrigo.png';
    // Independent particle phases keep the same world when a player resizes.
    const field=Array.from({length:166},()=>[random(),random(),random(),random()]);
    let active=true,visible=true,frame=0,last=null,t=0,prevPoint=[500,300],ping=-2,done=-2;
    const enabled=()=>!motion.matches&&!html.classList.contains('lup-still')&&html.dataset.fxMotion!=='off';
    const rgba=(color,a)=>'rgba('+color+','+unit(a)+')';
    function oval(x,y,w,h,ink){
      c.fillStyle=ink;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill();
    }
    function ring(x,y,w,h,ink,thickness=1){
      c.strokeStyle=ink;c.lineWidth=thickness;
      c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.stroke();
    }
    function glow(x,y,w,h,color,alpha){
      if(alpha<.005)return;
      c.save();c.translate(x,y);c.scale(w,h);
      const g=c.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,rgba(color,alpha));g.addColorStop(.4,rgba(color,alpha*.42));
      g.addColorStop(1,rgba(color,0));c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
    }
    function point(x,y,color,k,r=5){
      glow(x,y,r*3.4,r*3.4,color,k*.55);
      oval(x,y,r*.54,r*.54,rgba(white,k));
    }
    function wick(x,y,r){
      const pulse=.74+.13*sin(t*4.3+x)+.08*cos(12*t+y)+.05*sin(17*t+y);
      glow(x,y,r,r*1.1,gold,.46*pulse);
      glow(x,y,r*.34,r*.42,'255,221,136',.55*pulse);
    }
    function dust(x,y,rx,ry,qty=36){
      for(let i=0;i<qty;i++){
        const [p,q,d,k]=field[i];
        const a=fract(q+t*(.016+.014*k)),b=fract(p+t*(.007+.013*d));
        const x1=x+(2*b-1)*rx+sin(t*.72+p*17)*11,y1=y+(1-2*a)*ry+8*sin(t*.4+d*tau);
        const alpha=sin(a*PI)*sin(b*PI)*(.34+.22*cos(t*1.7+d*24));
        const r=.68+d*d*1.68;
        oval(x1,y1,r,r,rgba(white,alpha));
        if(d>.88)glow(x1,y1,r*4,r*4,world,alpha*.5);
      }
    }
    function rain(intensity=1){
      const breeze=5+sin(t*.83)*2.1;
      for(let i=0;i<field.length;i++){
        const [p,q,k,d]=field[i],z=.44+d*d*1.4;
        const y=fract(q+t*(.64+.65*z))*680-40;
        const x=p*1100-breeze*y*.017;
        c.lineWidth=.48+z*.57;c.strokeStyle=rgba('218,237,251',(.074+.14*k)*intensity);
        c.beginPath();c.moveTo(x,y);c.lineTo(x-z*breeze,y+z*18);c.stroke();
      }
    }
    function reflection(x,y,w,h,color){
      for(let i=0;i<34;i++){
        const [p,q,d]=field[i],len=1+q*w*.65;
        const px=x+(p-.5)*w*(.8+d)+sin(t*3+12*q)*3;
        const py=y+h*d+cos(4*t+17*p)*1.25;
        oval(px,py,len,.8+d,rgba(color,(.14+.11*cos(t*5+23*p))*(1-.65*d)));
      }
    }
    function gate(){
      if(!ruin){
        wick(542,350,68);wick(664,350,68);
        glow(605,366,52,77,gold,.16+.1*sin(t*1.42));
        reflection(603,482,31,104,gold);
        for(const [x,y] of [[376,257],[493,257],[605,249],[493,365],[377,365]]){
          const light=.16+.14*cos(t*1.47+x*2.7);
          glow(x,y,34,40,'255,177,70',light);
        }
      }else{
        const u=(t+1.6)%14;
        const presence=ease((u-2.7)/1.5)*(1-ease((u-5)/1.6));
        glow(788,35,162,165,sky,.18+.08*sin(t*.55));
        if(ghost?.naturalWidth&&presence>0){
          c.save();c.globalAlpha=.78*presence;
          glow(539,494,26,6,'5,19,36',.9);
          c.drawImage(ghost,506,400,63,95);c.restore();
        }
        for(let i=0;i<6;i++){
          const [p,q]=field[i],s=fract(p+t*.051);
          glow(320+460*s,449+52*q+sin(t+i)*7,146,26+38*p,'181,199,211',sin(PI*s)*.14);
        }
      }
      // One soft cloud glow rather than repeated, full-field flashes.
      const pulse=exp(-pow(((t+9)%15-12)/.43,2));
      glow(562,17,720,493,'190,219,251',.39*pulse);
      rain();
    }
    function threshold(){
      // Rain clings to the panes and does not spill over the wooden frames.
      const top=ruin?101:92, pane=ruin?88:82, pitch=ruin?97:90;
      c.save();c.beginPath();
      for(const x of [0,119])for(let row=0;row<3;row++)c.rect(x,top+row*pitch,86,pane);
      c.clip();
      for(let i=0;i<65;i++){
        const [p,q,d,z]=field[i],u=fract(q+t*(.026+.11*d*d));
        const y=top+u*(pitch*3)+5*sin(u*29+p*9),x=206*p+1.2*sin(17*u+z);
        const r=1+2*d;
        const trail=c.createLinearGradient(x,y-48*z-4,x,y);
        trail.addColorStop(0,'#e4f9ff00');trail.addColorStop(1,'#e4f9ff42');
        c.fillStyle=trail;c.fillRect(x-1,y-48*z-4,r,48*z+4);
        oval(x,y,r,r*1.42,'#08273549');oval(x-.4*r,y-.58*r,r*.59,r*.67,'#eeffffa3');
      }
      c.restore();
      if(!ruin){wick(967,120,165);reflection(59,490,49,114,sky);}
      glow(91,212,204,256,sky,.13+.075*cos(1.46*t));
    }
    function salon(){
      if(ruin){
        // Dust carried through the diagonal shaft of window light.
        c.save();c.translate(776,248);c.rotate(-.53);
        glow(0,0,352,74,sky,.105+.032*cos(.6*t));dust(12,0,257,93,65);c.restore();
        return;
      }
      wick(42,172,78);wick(855,340,128);wick(698,112,37);
      c.save();c.globalCompositeOperation='lighter';
      for(let i=0;i<16;i++){
        const [p,d,k]=field[i],a=fract(p+t*(.54+k*.64));
        const x=820+74*d+sin(7*a+d*12)*7;
        const y=347-(66+29*p)*a;
        glow(x,y,(1-a)*13+1,19,'255,126,37',.22*sin(PI*a));
        if(a>.24)oval(x,y,1,1.9,rgba('255,196,98',.7*sin(PI*a)));
      }
      c.restore();dust(215,157,190,154,22);
    }
    function ripples(x,y,w,h,count){
      for(let i=0;i<count;i++){
        const [p,q,k]=field[i],a=fract(p+t*(.74+k*.48)),r=(2+a*19)*(.52+k*.8);
        const cx=x+w*(q-.5),cy=y+h*(k-.5);
        ring(cx,cy,r,r*.18,rgba(white,.42*(1-a)*(1-a)),1.24);
        if(a<.14)oval(cx,cy-5*sin(a*22),1.2,3,rgba(white,.42*(1-a*5)));
      }
    }
    function courtyard(){
      if(ruin){glow(694,28,139,170,sky,.17);ripples(158,526,266,108,14);}
      else{wick(361,232,72);wick(930,158,56);reflection(357,420,39,160,gold);ripples(333,518,282,133,14);}
      const x=ruin?478:693, y=ruin?357:362;
      const drop=fract(.66*t),dy=unit((drop-.28)*2.1);
      if(dy<1)oval(x,y-110+110*dy*dy,1.9,2+dy*3,rgba(white,min(1,drop*4)*(1-dy*.54)));
      if(drop>.76)ring(x,y,104*(drop-.76)+1,19*(drop-.76)+1,rgba(white,.6*(1-drop)*4));
      rain(.57);
    }
    function greenhouse(){
      const x=ruin?685:595;
      if(!ruin){wick(558,126,68);reflection(594,419,43,172,gold);}
      glow(x,288,128,154,world,.1+.04*cos(1.2*t));
      ripples(x,519,221,139,17);
      for(let i=0;i<10;i++){
        const [p,q,d]=field[i],u=fract(t*(.36+.44*d)+p),v=unit((u-.56)/.44);
        const px=x+166*(q-.5),py=51+93*p+v*v*(420-49*p);
        oval(px,py,1.2,2+v*5,rgba(white,.76*u));
        glow(px,py,5,7+v*3,sky,.36*u);
      }
      const sweep=fract(t*.076);
      c.save();c.translate(1100-1250*sweep,282);c.rotate(.55);
      glow(0,0,61,524,sky,.125*sin(PI*sweep));c.restore();
    }
    function orrery(){
      if(ruin)glow(213,82,113,182,sky,.2);
      else wick(44,366,92);
      const centers=ruin?[[493,319,41],[609,305,60],[744,319,38]]:[[457,293,51],[623,285,79],[785,292,52]];
      for(const [i,[x,y,r]] of centers.entries()){
        c.save();c.translate(x,y);c.rotate(i===1&&!ruin ? .32 : -.36);
        const a=t*(i===1 ? .58 : .83)+i*2;
        ring(0,0,r,r*.32,rgba(world,.19));
        c.beginPath();c.ellipse(0,0,r,r*.32,0,a-.66,a);
        c.lineWidth=1.6;c.strokeStyle=rgba(world,.66);c.stroke();
        point(cos(a)*r,sin(a)*.32*r,world,.72+.26*sin(a),5+2*sin(a));c.restore();
      }
      dust(542,276,357,210);
    }
    function echoes(){
      if(!ruin)wick(104,354,151);
      const x=ruin?446:289,y=ruin?214:202;
      glow(x,y,116,132,sky,.11+.06*sin(t));
      for(let i=0;i<3;i++){
        const u=fract(t*.21+i*.093),r=28+182*u*u;
        const alpha=.24*sin(u*PI);
        ring(x,y+u*u*50,r,r*1.26,rgba(world,alpha),.8+1.6*u);
      }
      dust(x,y,126,168,24);
    }
    function chamber(){
      const x=ruin?506:526,y=ruin?246:262;
      if(!ruin)wick(945,147,86);
      c.save();c.translate(x,y);c.scale(1,ruin?1:.27);
      for(let i=0;i<2;i++){
        const r=(ruin?139:171)+i*17,angle=t*(i?-.77:.49)+i*PI;
        const glowColor=i?sky:gold;
        for(let k=0;k<23;k++){
          c.beginPath();c.arc(0,0,r,angle+.073*k,angle+.073*(k+1));
          c.lineWidth=ruin?3:6;c.strokeStyle=rgba(glowColor,.76*(k+1)/23);c.stroke();
        }
        const a=angle+.073*23;point(r*cos(a),r*sin(a),glowColor,.96,10);
      }
      c.restore();
      glow(x,y,101,135,world,.24+.11*cos(t*1.26));
      dust(x,238,202,210,47);
    }
    function desk(){
      if(/room-4\.webp/.test(art))wick(30,249,115);
      glow(ruin?850:151,225,279,277,world,.1+.06*sin(.76*t));
      dust(492,249,505,282,60);
    }
    // Independent lighting cues for the four stories. No image stretching.
    function glass(){
      rain(.74);
      for(let i=0;i<40;i++){
        const [p,q,d,k]=field[i];
        const v=fract(q+t*(.017+.12*d*d)),x=1000*p+1.7*sin(17*v+k),y=690*v-40;
        const film=c.createLinearGradient(x,y-48*k-6,x,y);
        film.addColorStop(0,'#def7ff00');film.addColorStop(1,'#e8ffff48');
        c.fillStyle=film;c.fillRect(x-1,y-48*k-6,1+d*2,48*k+6);
        oval(x,y,1.3+d,2+d*2,'#06131e50');oval(x-.4,y-.7,.6+d,.8+d,'#d7f0ff94');
      }
      const u=fract(t*.09);
      glow(1060-1250*u,210,270,500,sky,.16*sin(PI*u));
    }
    function tide(){
      const v=.5+.5*cos(.94*t);
      const wave=(x,j)=>551+22*v+j*6+5*sin(x*.016+t+j)+4*sin(.039*x-t*1.35);
      for(let j=0;j<7;j++){
        c.beginPath();c.moveTo(0,600);
        for(let x=0;x<=1000;x+=5)c.lineTo(x,wave(x,j));
        c.lineTo(1000,600);c.fillStyle=rgba('38,139,145',.09);c.fill();
        c.strokeStyle=rgba('188,251,242',.12+.05*cos(t+j));c.lineWidth=1.1;c.stroke();
      }
      for(let i=0;i<62;i++){
        const [p,q,d,k]=field[i],x=1000*fract(p+.008*d*t),y=wave(x,6*q);
        oval(x,y,1+k*12,.8,rgba(sky,.22+.21*cos(t*3+d*17)));
      }
      glow(720,550,430,135,sky,.13+.07*v);
    }
    function visitor(){
      const u=fract(t/18),presence=ease((u-.35)/.09)*(1-ease((u-.48)/.12));
      if(ghost?.naturalWidth&&presence>0){
        c.save();c.globalAlpha=.55*presence;c.drawImage(ghost,626,323,93,140);c.restore();
      }
      for(let i=0;i<14;i++){
        const [p,q,d]=field[i],v=fract(p+t*(.026+.03*d));
        glow(1250*v-110,410+155*q+sin(t*.72+i)*12,282,64+43*d,'174,181,232',sin(PI*v)*.16);
      }
      glow(670,352,164,217,'205,184,255',.24*presence);
    }
    function desert(){
      const wind=.7+.3*sin(t*.84);
      glow(960,165,362,396,'255,158,78',.12+.09*wind);
      for(const [p,q,d,k] of field){
        const v=fract(p+t*(.04+.17*d)),x=1080*v-40,y=606*q-6+11*sin(v*11+d*12+t);
        oval(x,y,.9+2*k,.55+.6*k,rgba('255,208,132',(.22+.46*wind)*sin(PI*v)));
      }
      dust(340,195,328,202,45);
    }
    // The light is decorative. All information for play remains in the readable cards.
    function orfeo(){
      const amber='255,180,83',blue='115,217,236';
      for(const i of [0,1]){
        const x=i?820:170,sway=.2*sin(.45*t+4*i),tint=i?blue:amber;
        c.save();c.translate(x,-64);c.rotate((i?.42:-.42)+sway);
        const beam=c.createLinearGradient(0,0,0,750);
        beam.addColorStop(0,rgba(tint,.21));beam.addColorStop(.58,rgba(tint,.052));beam.addColorStop(1,rgba(tint,0));
        c.fillStyle=beam;c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);
        c.lineTo(168,740);c.lineTo(-168,740);c.closePath();c.fill();
        glow(0,118,60,205,tint,.085);c.restore();
        glow(x,5,220,82,tint,.13+.04*sin(.8*t+i));
      }
      dust(505,302,490,308,75);
      for(const x of [30,970])for(let i=0;i<5;i++){
        const fade=sin(.45*t+i*.83+x)**6;
        glow(x+cos(t*.65+i)*13,80+113*i,33,49,amber,.3*fade);
      }
    }
    function martes(){
      // Paper in the draught of a pneumatic tube.
      const mint='132,248,203',apricot='255,188,107';
      glow(135,45,345,193,mint,.12);glow(936,500,310,190,apricot,.13);
      for(let i=0;i<13;i++){
        const [p,q,d,k]=field[i];
        const u=fract(t*(.046+.036*d)+p),x=1150*u-75,y=100+411*q+68*sin(u*tau+5*p)-35*u;
        c.save();c.translate(x,y);c.rotate(.7*sin(t*1.7+p*tau)-.33);
        c.scale((.25+.75*d)*(.12+.88*Math.abs(sin(1.38*t+k*10))),.25+.75*d);
        c.fillStyle=rgba(i%3?white:apricot,.48*sin(PI*u));c.beginPath();
        c.moveTo(-8,-5);c.quadraticCurveTo(2,-8,8,-5);c.lineTo(8,5);c.quadraticCurveTo(2,2,-8,5);c.fill();
        c.restore();
      }
      const u=fract(t*.135),x=1160*u-80;
      glow(x,582,151,53,mint,.27*sin(PI*u));glow(1000-x,13,135,49,apricot,.25*sin(PI*u));
    }
    function curva(){
      rain(.57);
      for(let i=0;i<20;i++){
        const [p,q,d]=field[i],u=fract(p+t*(.015+.025*d));
        glow(1360*u-175,320+211*q+sin(t*.72+i)*18,280+38*q,52+62*d,'194,224,210',sin(PI*u)*.136);
      }
      // Headlamps pass through the mist and die out behind the bend.
      const approach=fract(t/15+.46);
      if(approach<.34){
        const f=approach/.34,light=sin(PI*f)**3;
        const x=(ruin?1040:-40)+(ruin?-1:1)*1200*f*f;
        glow(x,445,125+280*f,88+70*f,'255,233,180',light*.33);
        glow(x,557,94+163*f,42,'249,211,167',light*.15);
      }
      glow(1000,316,204,182,'255,82,57',.09*(1+sin(2*t)));
    }
    function monzon(){
      // Phases travel shorewards. The foam thins as each wave runs out.
      const teal='131,235,237';
      for(let j=0;j<3;j++){
        const u=fract(t*.128+j/3),a=sin(PI*u);
        const height=x=>615-81*u+12*sin(.012*x+5*u)+5*sin(.031*x-4*u+j)+2*cos(x*.061+6*u);
        c.beginPath();c.moveTo(0,600);
        for(let x=0;x<=1000;x+=5)c.lineTo(x,height(x));
        c.lineTo(1000,600);c.closePath();c.fillStyle=rgba('77,182,193',.14*a);c.fill();
        for(let i=0;i<50;i++){
          const [p,q,d,k]=field[i+j*50],x=p*1000+12*sin(t+q*7);
          const y=height(x)+21*d-44*k*a*(1-u);
          oval(x,y,1+12*q*a,.5+2*d,rgba(white,a*(.13+.22*d)));
        }
      }
      glow(196+62*sin(t*.4),541,430,200,teal,.14+.05*cos(t));
      glow(894,46,242,190,gold,.17+.05*sin(.54*t));dust(279,255,381,215,22);
    }
    // The poster is cropped in the lobby and finale. Its image has object-position 90% 50%.
    function sanTelmo(){
      const ratio=canvas.width/canvas.height/(1921/819);
      const sx=max(1,1/ratio),sy=max(1,ratio);
      c.save();c.translate(900*(1-sx),300*(1-sy));c.scale(sx,sy);
      wick(672,299,45);wick(884,299,51);wick(936,214,44);
      glow(807,271,55,90,gold,.17+.06*cos(.75*t));
      reflection(678,430,16,154,gold);reflection(886,448,21,140,gold);
      ripples(816,507,49,116,7);
      glow(400,249,75,29,white,.43*pow(.5+.5*cos(.94*t),5));
      glow(540,45,249,167,sky,.18*pow(.5+.5*cos(.76*t),6));
      c.restore();rain(.77);
    }
    let reward=-3;
    function reception(){
      wick(566,114,74);wick(364,185,43);
      glow(447,243,40,28,'255,221,167',.26+.12*cos(t*1.25));
      dust(557,171,170,155,42);reflection(365,288,11,101,gold);
      // Only a narrow strip of the glass is wet, behind the bell and the card.
      for(let i=0;i<28;i++){
        const [p,q,d,k]=field[i],a=fract(q+t*(.07+.32*k*k));
        const x=405+286*p+sin(a*14+d)*.9,y=a*187;
        const alpha=sin(PI*a)*(.11+.45*d);
        c.fillStyle=rgba(white,alpha*.3);c.fillRect(x-.4,y-8-30*k,1,8+30*k);
        oval(x,y,.8+d,1.5+d,rgba(gold,alpha));
      }
      // Lift the top-right perforated corner of the actual stamp.
      const age=t-reward;
      if(age>=2.2)return;
      const lift=ease(age/.58)*(1-ease((age-1.6)/.6));
      const w=17+44*lift,h=w*1.33;
      c.save();c.translate(917,217);c.rotate(-.11);c.globalAlpha=lift;
      c.beginPath();c.moveTo(0,0);c.lineTo(-w,0);c.lineTo(0,h);c.closePath();
      c.fillStyle='#b69265';c.fill();
      const paper=c.createLinearGradient(-w,h,0,0);
      paper.addColorStop(0,'#805e47');paper.addColorStop(.31,'#ead5aa');paper.addColorStop(.52,'#fff3d4');paper.addColorStop(1,'#755638');
      c.shadowColor='#210b01cb';c.shadowBlur=6;c.shadowOffsetY=4;
      c.beginPath();c.moveTo(-w,0);c.lineTo(0,h);c.quadraticCurveTo(-w*.8,h*.74,-w,h);c.quadraticCurveTo(-w*.75,h*.5,-w,0);c.fillStyle=paper;c.fill();c.restore();
    }
    function records(){
      wick(455,285,70);
      glow(395,400,233,128,gold,.12+.04*cos(t));
      dust(384,369,226,137,45);
      c.save();c.beginPath();c.rect(671,0,63,306);c.rect(744,0,57,232);c.clip();
      glow(767,72,137,242,sky,.18+.08*sin(.9*t));rain(.89);c.restore();
      const age=t-reward;
      if(age>=1.14)return;
      for(let i=0;i<16;i++){
        const [p,q,k]=field[i],u=unit(age*(.9+.38*k));
        c.save();c.translate(170+(p-.5)*230*u,528-520*q*u*(1-u)+66*u);
        c.rotate(p*9+u*7);oval(0,0,2+3*k,1.6,rgba('255,228,175',1-u));c.restore();
      }
    }
    function serviceGate(){
      wick(621,122,89);
      reflection(884,342,17,175,gold);ripples(429,523,118,84,8);
      const beam=pow(.5+.5*cos(.97*t),4);
      glow(235,156,62,34,white,.48*beam);
      c.save();c.translate(235,156);c.rotate(.19*sin(.97*t));
      const lamp=c.createLinearGradient(0,0,-253,0);
      lamp.addColorStop(0,rgba('255,241,207',beam*.48));lamp.addColorStop(1,rgba(white,0));
      c.fillStyle=lamp;c.beginPath();c.moveTo(0,-2);c.lineTo(-253,-32);c.lineTo(-253,32);c.lineTo(0,2);c.fill();c.restore();
      const age=t-reward;
      if(age<1.38){
        const k=sin(age*PI/1.38);
        glow(731,300,75,45,gold,.7*k);
        c.fillStyle=rgba('255,227,144',k);c.fillRect(716,297,30,4);
      }
      rain(.9);
    }
    function blueprint(){
      c.save();c.translate(500,234);c.rotate(.37);
      for(let i=-1;i<=1;i++)glow(0,i*49,525,19,'255,211,137',.11+.045*cos(t*.76+i));
      dust(-91,10,406,133,61);c.restore();
      glow(804,380,145,111,sky,.14+.05*sin(.9*t));
      const age=t-reward;
      if(age>=1.42)return;
      c.save();c.beginPath();c.moveTo(698,317);c.lineTo(911,332);c.lineTo(863,459);c.lineTo(651,454);c.closePath();c.clip();
      c.translate(636+311*age/1.42,384);c.rotate(.33);
      glow(0,0,56,201,sky,.6*sin(age*PI/1.42));c.restore();
    }
    const scene=({sanTelmo,reception,records,serviceGate,blueprint,orfeo,martes,curva,monzon,lluvia:glass,puerto:tide,insomnio:visitor,desierto:desert,verja:gate,umbral:threshold,salon,pozo:courtyard,riego:greenhouse,
      astros:orrery,tunel:echoes,camara:chamber})[fx]||desk;
    function feedback(){
      const [x,y]=prevPoint,p=(t-ping)/.58;
      if(p<1){
        const r=13+64*(1-(1-p)**3);
        ring(x,y,r,r,rgba(world,.92*(1-p)),2.35);
        glow(x,y,68,68,world,.29*(1-p));
      }
      const a=(t-done)/.76;
      if(a>=1)return;
      const u=ease(a*1.46);
      for(let i=28;i>=0;i--){
        const k=unit(u-i*.014),h=1-k;
        const px=x*h+500*k,py=y*h+300*k-420*k*h;
        const alpha=(1-i/29)*(1-ease((a-.68)*3.125));
        if(!i)point(px,py,gold,alpha,10);
        else oval(px,py,4*alpha,4*alpha,rgba(i%2?white:gold,.7*alpha));
      }
      if(a>.56){
        const k=(a-.56)/.44,r=10+125*k;
        glow(500,300,r,r,gold,.57*sin(PI*k));
        ring(500,300,r,r,rgba(white,.74*(1-k)),2);
      }
    }
    function tick(now){
      frame=0;
      if(!active||!visible||document.hidden||!container.isConnected||!canvas.width||!canvas.height)return;
      if(last===null||now-last>=32){
        if(last!==null)t+=min(.085,(now-last)/1000);
        last=now;c.clearRect(0,0,1000,600);scene();feedback();
      }
      frame=requestAnimationFrame(tick);
    }
    function sync(){
      if(frame)cancelAnimationFrame(frame);
      frame=0;last=null;
      if(!active)return;
      if(!enabled()){c.clearRect(0,0,1000,600);ping=done=-2;reward=-3;return;}
      if(visible&&!document.hidden)frame=requestAnimationFrame(tick);
    }
    function layout(){
      if(!active)return;
      const d=min(window.devicePixelRatio||1,1.6);
      canvas.width=Math.round(container.clientWidth*d);canvas.height=Math.round(container.clientHeight*d);
      if(canvas.width&&canvas.height)c.setTransform(canvas.width/1000,0,0,canvas.height/600,0,0);
      sync();
    }
    const observer=new MutationObserver(sync);
    observer.observe(html,{attributes:true,attributeFilter:['class','data-fx-motion']});
    const size=new ResizeObserver(layout);size.observe(container);
    const inView=window.IntersectionObserver&&new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;sync();
    });
    inView?.observe(container);
    motion.addEventListener?.('change',sync);
    document.addEventListener('visibilitychange',sync);
    layout();
    return {
      hit(x,y,reveal=false){
        if(!active||!enabled()||!Number.isFinite(x)||!Number.isFinite(y))return;
        if(reveal)reward=t;
        ping=t;prevPoint=[unit(x/100)*1000,unit(y/100)*600];
      },
      resolve(){if(active&&enabled())done=t;},
      destroy(){
        active=false;sync();observer.disconnect();size.disconnect();inView?.disconnect();
        motion.removeEventListener?.('change',sync);document.removeEventListener('visibilitychange',sync);
        canvas.remove();
      }
    };
  };
})();
