import {nights,saga,people,progressText,at,correct,ending,lastDecision,tip,pad,escape as e,icon as ic,objectIcon} from './aventura.js';
import {postal} from './postal.js';
import {mountControls} from './mandos.js';
import {worlds,collect,collection,complete,migrate,gallery,vault,teaser,vignette} from './mundos.js';

const $=s=>document.querySelector(s), root=$('#game'), modal=$('#modal');
const fresh=(index=0)=>({index,role:'a',phase:'play',history:{},ready:{a:false,b:false},notes:{},drafts:{a:{},b:{}},stamp:Date.now()});
const read=(key)=>{try{return JSON.parse(localStorage.getItem('miramar-'+key))}catch{return null}};
const put=(key,data)=>{try{localStorage.setItem('miramar-'+key, JSON.stringify(data));return true}catch{return false}};
let current=null,seat=null,coverOpen=true,poll=0,epoch=0,requesting=false,latestSignal=0,toast,choice=null,sound=false,ac,mainGain,nightFX,mutedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const saved=key=>{const s=read(key);return s&&Number.isInteger(s.index)&&s.index>=0&&s.index<72&&s.drafts?.a&&s.drafts?.b?s:null};
const peopleNow=()=>people(current.index);
const other=()=>current.role==='a'?'b':'a';
const night=()=>nights[Math.floor(current.index/6)];
const choiceNow=()=>night().decision||lastDecision;
const isLast=()=>current.index%6===5;
const say=msg=>{clearTimeout(toast);const out=$('#notice');out.textContent=msg;out.classList.add('visible');toast=setTimeout(()=>out.classList.remove('visible'),3800)};
const button=(id,label,style='',attrs='')=>`<button type="button" class="bt ${style}" data-do="${id}" ${attrs}>${label}</button>`;
const btnIcon=(id,k,label,style='')=>button(id,ic(k)+'<span>'+label+'</span>',style,'aria-label="'+label+'" title="'+label+'"');
const audioBtn=()=>btnIcon('sound','sound',sound?'Silenciar':'Sonido','audio '+(sound?'lit':''));
const textLines=txt=>e(txt).replaceAll('\n','<br>');
const photo=(n,cls='')=>`<div class="plate ${cls}" style="--still:url('/miramar/mar${Math.ceil(n/4)}.jpg');--x:${n%2?0:100}%;--y:${(n-1)%4>1?100:0}%" aria-hidden="true"></div>`;
const save=()=>{
  if(coverOpen||!current)return;
  current.stamp=Date.now();
  if(!put(seat?'duo':'solo',current)&&!current.warned){say('Este navegador no permite guardar el progreso.');current.warned=true}
  if(seat)put('seat',seat);
};
function tone(len=.075,frequency=490){
  if(!sound||!ac)return;
  const a=ac.createOscillator(),g=ac.createGain(),now=ac.currentTime;
  a.frequency.value=frequency;a.type='sine';g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.15,now+.012);g.gain.exponentialRampToValueAtTime(.0001,now+len+.035);
  a.connect(g);g.connect(mainGain);a.start();a.stop(now+len+.045);
}
function ambiance(){
  if(!sound||!ac)return;
  const k=current?.index??0;
  nightFX.frequency.setTargetAtTime([950,630,360,1270,810,450,730,1150,480,800,400,1200][Math.floor(k/6)],ac.currentTime,.5);
}
function toggleSound(){
  if(!window.AudioContext)return say('El sonido no está disponible en este navegador.');
  if(!ac){
    ac=new AudioContext();mainGain=ac.createGain();mainGain.gain.value=0;mainGain.connect(ac.destination);
    const rain=ac.createBufferSource(),buffer=ac.createBuffer(2,ac.sampleRate*6,ac.sampleRate);
    for(let n=0;n<2;n++){const x=buffer.getChannelData(n);let low=0;for(let i=0;i<x.length;i++){low=low*.986+(Math.random()-.5)*.084;x[i]=low+.21*(Math.random()-.5)}}
    rain.buffer=buffer;rain.loop=true;nightFX=ac.createBiquadFilter();nightFX.type='lowpass';rain.connect(nightFX);
    const level=ac.createGain();level.gain.value=.18;nightFX.connect(level);level.connect(mainGain);rain.start();
    const wave=ac.createOscillator(),swing=ac.createGain();wave.frequency.value=.111;swing.gain.value=.071;wave.connect(swing);swing.connect(level.gain);wave.start();
  }
  sound=!sound;ac.resume().catch(()=>{});mainGain.gain.setTargetAtTime(sound?.62:0,ac.currentTime,.13);ambiance();
  for(const a of document.querySelectorAll('.audio'))a.outerHTML=audioBtn();
  if(sound)tone(.5,295);
}
function popup(title,body,sub='La otra hija',type=''){
  if(modal.open)modal.close();
  modal.className=type;
  modal.innerHTML=`${button('close',ic('close'),'close','aria-label="Cerrar"')}<span class="over">${e(sub)}</span><h2 id="modal-heading">${e(title)}</h2>${body}`;
  modal.showModal();modal.scrollTop=0;
}
function how(){
  popup('Cómo se juega',`<p>Dos hermanas entraron en un faro durante una tormenta. Solo una volvió. Veintisiete años después llega una postal.</p>
  <h3>A solas</h3><p>Alterna entre ambos personajes con el botón de las dos flechas. Cada uno guarda una pista que el otro necesita. Resuelve las dos partes para avanzar.</p>
  <h3>En pareja</h3><p>Una persona crea una sala y la otra se une con el código en su dispositivo. Hablad en voz alta o por llamada. Describid lo que veis sin enseñaros las pantallas.</p>
  <h3>Al parar</h3><p>La partida se guarda en este navegador. La sala dura hasta 12 horas. Si caduca, quien tenga el último avance puede abrir otra desde ese punto. El sonido es opcional.</p>
  <p class="fine">Ficción de suspense para público adulto. La historia aborda la desaparición de menores, el maltrato y la pérdida familiar.</p>${button('close','Entendido','gold')}`)
}
let kept=true;
function leaveStory(){
  save();epoch++;clearInterval(poll);requesting=false;seat=null;coverOpen=true;current=null;choice=null;
  modal.close();window.scrollTo(0,0);
}
function recentGame(){
  return [saved('solo'),saved('duo')].filter(s=>s&&s.phase!=='done').sort((a,b)=>b.stamp-a.stamp)[0];
}
function atlas(){
  leaveStory();
  if(sound)toggleSound();
  document.body.dataset.view='atlas';
  document.title='La Última Pieza · Seis mundos';
  root.innerHTML=gallery(collection(read),recentGame(),read('origen-completo')===true);
}
function galleryHome(){
  history.replaceState(null,'',location.pathname+location.search);
  atlas();
}
function showVault(prize=false){
  const items=collection(read);
  popup(prize?'Una pieza de latón':worlds[5].title,vault(items,prize,kept),
    prize?'La otra hija · Mundo completado':'Mundo VI · El origen','atlas-collection');
}
async function openOrigin(){
  if(!complete(collection(read)))return showVault();
  const stamp=epoch;
  try{
    const {iniciarOrigen}=await import('./origen.js');
    if(stamp!==epoch||!modal.open||!complete(collection(read)))return;
    leaveStory();
    document.body.dataset.view='origin';
    document.title='El origen · La Última Pieza';
    iniciarOrigen(root,{salir:galleryHome,terminar:()=>{put('origen-completo',true);galleryHome()},tono:tone});
  }catch{say('No se pudo abrir la historia. Comprueba la conexión e inténtalo de nuevo.')}
}
function home(){
  leaveStory();document.body.dataset.view='cover';
  document.title='La otra hija · La Última Pieza';
  const recent=recentGame();
  const start='Comenzar la aventura';
  const extra=recent?button('resume','Continuar · '+progressText(recent.index),'continue'):'';
  root.innerHTML=`<section class="cover">
    <div class="landscape"><img src="/miramar/foto0.jpg" width="1672" height="941" fetchpriority="high" alt="Faro de San Elías sobre el acantilado. En el alféizar, una llave, un negativo y una fotografía rota.">
    <i class="lamp"></i><div class="drizzle" aria-hidden="true">${Array.from({length:48},(_,i)=>'<i style="left:'+(2+(i*43)%96)+'%;animation-delay:-'+((i*73)%100)*.022+'s;animation-duration:'+(1.15+i%7*.19)+'s"></i>').join('')}</div>
    <span class="edition">12 sesiones &nbsp; · &nbsp; 1 o 2 jugadores &nbsp; · &nbsp; 72 pruebas</span>
    ${button('start','','cover-hit','aria-label="'+start+'"')}${extra}</div>
    <div class="mobile-title"><span>Mundo I · Suspense</span><h1>La otra hija</h1><p>Creías conocer la historia de tu familia.</p><div class="smalltype">12 sesiones &nbsp; · &nbsp; 1 o 2 jugadores</div>${button('start',start+ic('next'),'gold')}${extra}</div>
    <nav class="cover-actions">${btnIcon('worlds','home','Seis mundos','to-atlas')}${btnIcon('how','help','Cómo jugar')}${audioBtn()}${button('motion',mutedMotion?'Activar lluvia':'Pausar lluvia','motion')}</nav>
  </section>`;
  window.scrollTo(0,0);
}
function menu(resume=false){
  const solo=saved('solo'),duo=saved('duo'),last=read('seat');
  const progress=s=>s.phase==='done'?'Desenlace':progressText(s.index);
  popup(resume?'Continuar la investigación':'La postal imposible',
    `<p>${resume?'Retoma una de las partidas guardadas en este dispositivo.':e(nights[0].intro)}</p>
    <div class="stack">
    ${solo?button('solo-continue',ic('book')+'Continuar a solas · '+progress(solo),'gold'):''}
    ${duo&&last?button('duo-continue',ic('swap')+'Volver a la sala · '+progress(duo),'gold'):''}
    ${duo&&duo.phase!=='done'&&duo.index>0?button('duo-new','Nueva sala desde '+progress(duo)):''}
    ${button('solo',ic('book')+(solo?'Nueva partida a solas':'Jugar a solas'),solo||duo?'':'gold')}
    ${button('create',ic('swap')+'Crear sala para dos')}
    ${button('join','Tengo un código de sala')}
    </div><p class="fine">El progreso se guarda en este navegador. Para jugar en pareja necesitáis dos dispositivos y hablar entre vosotros.</p>`,
    'San Elías · Noviembre de 2026')
}
function joinForm(prefill=''){
  popup('Unirme a una sala',`<p>Escribe el código de diez caracteres que aparece en la pantalla de tu pareja.</p><form id="enter">
  <input type="text" name="code" aria-label="Código de sala" placeholder="XXXXX XXXXX" maxlength="14" autocomplete="off" autocapitalize="characters" required value="${e(prefill)}">
  <button class="bt gold">Entrar en la sala</button></form><p id="join-error" role="alert"></p>`);
  $('#enter input').focus();
  $('#enter').onsubmit=event=>{event.preventDefault();const code=new FormData(event.target).get('code').toUpperCase().replace(/[\s-]/g,'');
    if(!/^[A-Z2-9]{10}$/.test(code))return $('#join-error').textContent='Comprueba los diez caracteres del código.';
    if(read('seat')?.code===code&&saved('duo'))return roomStart('sync');
    roomStart('join',{code});
  };
}
function startSolo(resume=false){
  current=resume?saved('solo'):fresh();if(!current)return menu();
  seat=null;coverOpen=false;modal.close();save();paint();
  if(!resume)instruction();
}
function instruction(){
  popup('Una foto imposible',`<p class="letter">«Clara, mamá tenía razón. Papá sabe dónde estoy. Dentro de doce noches van a destruir el faro. Ven sola. Y recuerda lo que hicimos con el pájaro.»<br><br>V.</p>
  <p>${current.role==='a'?'Examina la postal en el escritorio de Clara. Marcos tiene los negativos en el estudio del padre de Vera.':'Busca el retrato original entre los negativos. Clara te dirá cómo aparece Vera en la postal.'}</p><p class="fine">${seat?'Hablad sin mostraros las pantallas. Los dos debéis resolver vuestra parte.':'Puedes cambiar de personaje en cualquier momento con «Ver a Marcos» o «Ver a Clara».'}</p>
  ${button('close',current.role==='a'?'Abrir el escritorio':'Entrar en el archivo','gold')}`,'Sesión 1 · Barcelona y San Elías')
}
async function request(action,data){
  const r=await fetch('/api/miramar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data}),signal:AbortSignal.timeout(10500)});
  const answer=await r.json().catch(()=>null);
  if(!r.ok||!answer?.token)throw Object.assign(new Error(answer?.error||'No se ha podido abrir la sala.'),{status:r.status});
  return answer;
}
const errorText=err=>err.status?err.message:'Comprueba la conexión e inténtalo otra vez.';
async function roomStart(action,data={}){
  if(requesting)return;
  const stamp=++epoch;
  requesting=true;
  const from=action==='sync'?saved('duo'):null;
  try{
    const r=await request(action,action==='sync'?read('seat'):data);
    if(stamp!==epoch)return;
    seat={code:r.code,token:r.token};current=from||fresh(r.index);coverOpen=false;modal.close();
    latestSignal=r.signal?.at||0;syncState(r,true);
    clearInterval(poll);poll=setInterval(()=>{if(!document.hidden)roomAction('sync')},1900)
  }catch(err){
    if($('#join-error'))$('#join-error').textContent=errorText(err);
    else popup('No se pudo entrar','<p>'+e(errorText(err))+'</p>'+button('resume','Volver a las partidas','gold'));
  }finally{if(stamp===epoch)requesting=false}
}
const signals=['','Tengo la pista','Repite, por favor','Ya lo tengo'];
let readyAfterSync=null;
async function roomAction(action,data={}){
  if(!seat)return;
  if(requesting){
    // Keep an accepted puzzle answer if a poll is already in flight.
    if(action==='ready')readyAfterSync={epoch,index:current.index};
    else if(action!=='sync')say('Espera un instante y vuelve a pulsar.');
    return
  }
  requesting=true;const stamp=epoch;
  try{
    const r=await request(action,{...seat,index:current.index,...data});
    if(stamp!==epoch)return;
    if(action==='signal'){say('Señal enviada');modal.close()}
    syncState(r);
    $('#network')?.remove();
  }catch(err){
    if(stamp!==epoch)return;
    if(err.status===404||err.status===403){
      clearInterval(poll);
      readyAfterSync=null;
      popup('La sala se ha cerrado',`<p>${e(errorText(err))} Puedes crear otra sala desde la última prueba guardada.</p>${button('reset-room','Volver a la portada','gold')}`)
    }else if(action==='ready'){
      // Re-arm the confirm button while retaining all selections.
      paint(false);say(errorText(err));
    }else if(action!=='sync')say(errorText(err));
    else if(!$('#network'))root.insertAdjacentHTML('afterbegin','<div id="network" role="status">Reconectando con la otra pantalla…</div>');
  }finally{
    if(stamp===epoch){
      requesting=false;
      const queued=readyAfterSync;
      readyAfterSync=null;
      if(queued?.epoch===epoch&&queued.index===current.index&&current.phase==='play'&&!current.ready[current.role])roomAction('ready');
    }
  }
}
function syncState(r,opening=false){
  const old=current.index,joined=current.joined;
  const change=opening||old!==r.index||r.phase!==current.phase||joined!==r.joined||
      JSON.stringify(current.ready)!==JSON.stringify(r.ready)||JSON.stringify(current.choices)!==JSON.stringify(r.choices);
  const partnerOnly=!opening&&old===r.index&&r.phase==='play'&&r.phase===current.phase&&joined&&r.joined&&r.ready[r.role]===current.ready[r.role];
  if(old!==r.index){current.drafts={a:{},b:{}};choice=null}
  for(const k of ['index','phase','ready','choices','role','history','joined'])current[k]=r[k];
  if(r.signal&&r.signal.at>latestSignal&&r.signal.role!==r.role){
    latestSignal=r.signal.at;say(peopleNow()[other()]+' · '+signals[r.signal.id]);tone(.22,620);
  }
  if(change){
    save();
    if(partnerOnly&&$('#status'))$('#status').textContent=status();
    else{
      if(!opening&&r.joined&&joined===false||old!==r.index||r.phase!=='play')modal.close();
      paint();
      if(r.joined&&(!joined||opening)&&r.index===0&&r.phase==='play'&&!r.ready[r.role])instruction();
    }
  }
}
function status(){return current.ready[current.role]?'Tu parte está lista':current.ready[other()]?'Tu pareja ya lo tiene':'Sala para dos'}
function invitation(){return location.origin+'/#sala='+seat.code}
function roomCard(){
  return `<div class="room-display">${seat.code.slice(0,5)} ${seat.code.slice(5)}</div><p>En el otro dispositivo, abre esta web y elige «Tengo un código de sala». También puedes pasar el enlace.</p>
  <input class="invite" aria-label="Enlace de invitación" readonly value="${e(invitation())}">${button('copy','Copiar enlace','gold')}<p class="fine">La sala dura hasta 12 horas. Quien tenga el enlace podrá ocupar el segundo puesto.</p>`
}
function lobby(){
  return `<article class="scene interlude">${photo(night().n)}<div class="story-pane"><span class="over">${progressText(current.index)}</span><h1>Una pantalla para cada uno</h1>${roomCard()}<span class="wait">Esperando a tu pareja…</span></div></article>`
}

function topBar(){
  const name=peopleNow()[current.role],i=current.index,reading=current.phase!=='play';
  return `<header class="mast">${btnIcon('exit','home','Inicio','plain compact')}
  <div class="folio"><span>${progressText(i)}</span><strong>${e(night().title)}</strong></div>
  <div class="navtools">${!reading&&(!seat||current.joined)?`<div class="player">${e(name)}</div>`:''}
    ${!reading&&!seat?btnIcon('swap','swap','Ver a '+peopleNow()[other()],'accent'):''}
    ${seat&&current.joined?btnIcon('signals','sound','Señales','accent'):''}
    ${btnIcon('journal','book','Diario')}${audioBtn()}${btnIcon('how','help','Ayuda','compact')}
  </div></header>${seat&&current.joined&&current.phase==='play'?'<div class="paired" id="status">'+status()+'</div>':''}`
}
function investigation(){
  const i=current.index,n=night(),step=at(i),r=current.role,d=step[r],o=peopleNow()[other()],ready=current.ready[r];
  if(i===0&&!ready)return '<div id="postal"></div>';
  if(i===0)return `<section class="scene interlude">${photo(1)}<div class="story-pane"><span class="over">La postal imposible</span>
  <h1>Tu parte está lista</h1><p>${r==='a'?'Bajo el sello de la copia has encontrado una golondrina y la referencia de la caja 7.':'La ficha de entrega de la caja 7 confirma el destino de la copia. Hotel Miramar, habitación 24.'}</p>
  ${seat?'Díselo a '+o+'. Cuando confirme su parte, veréis qué hay en el registro.':btnIcon('swap','swap','Ver a '+o,'gold')}</div></section>`;
  const archive=current.drafts[r],seen=!!archive.seen;
  const last=nights[n.n-2]?.decision?.options[current.history[n.n-2]]?.[1];
  return `<section class="stage">
    <article class="workbench">
    <div class="story"><div class="n-track" aria-label="Prueba ${i%6+1} de 6">${Array.from({length:6},(_,j)=>'<i class="'+(j<i%6?'past':j===i%6?'here':'')+'"></i>').join('')}</div>
    <div class="over">${e(saga[Math.floor(i/24)])} &nbsp; / &nbsp; ${pad(i%6+1)} de 06</div>
    <h1 tabindex="-1">${e(step.title)}</h1>
    ${i%6===0?`<div class="night-open">${last?'<p class="prior">'+textLines(last)+'</p>':''}<p>${textLines(n.intro)}</p></div>`:''}
    <p>${textLines(step.intro)}</p></div>
    <div class="panes"><div class="exhibit">
      <button class="viewfinder ${seen?'seen':''}" data-do="inspect" aria-label="${seen?'Ampliar la escena':'Examinar '+e(d.source)}">${photo(n.n)}
        <span class="glass">${ic('show')}</span><span class="location">${seen?'Ampliar escena':'Examinar · '+e(d.source)}</span>
      </button>
      ${seen?`<article class="paper"><div class="paperstamp">${peopleNow()[r]} &nbsp; / &nbsp; ${pad(n.n)} · ${pad(i%6+1)}</div>
       <h2>${e(d.source)}</h2><p class="offer">Pistas para ${o} · Toca cada una al contarla</p>
       ${d.clues.map((l,j)=>`<button class="clue" data-do="mark" data-idx="${j}" aria-pressed="${!!archive.marks?.[j]}">${objectIcon(l,j)}<span>${textLines(l)}</span><i></i></button>`).join('')}</article>`:''}
    </div>
    <aside class="device">
      <span class="over">${e(peopleNow()[r])} · Tu parte</span><h2>${['','Panel de cifras','Mesa de montaje','Señales','Plano','Selector','Panel de pistas','Ruedas de ajuste'][['','code','order','signal','map','choose','multi','dial'].indexOf(d.type)]}</h2>
      <p>${textLines(d.task)}</p>
      ${!seen?`<p class="guidance">Primero examina la escena. Encontrarás las pistas que necesita ${o}.</p>${button('inspect',ic('show')+'Examinar la escena','gold')}`:ready?`<div class="solved">${ic('ribbon')} Tu parte está lista.</div><p>${seat?'Ayuda a '+o+' con tu documento. Cuando acierte, avanzaréis juntos.':'Cambia de personaje para resolver la otra mitad.'}</p>${seat?btnIcon('signals','sound','Enviar señal'):btnIcon('swap','swap','Ver a '+o,'gold')}`:
        `<div id="control"></div><div class="under">${btnIcon('hint','help','Pista','plain')}${btnIcon('notes','file','Mis notas','plain')}</div>`}
    </aside></div></article></section>`
}
function reveal(){
  const n=night(),r=current.role,i=current.index,step=at(i),read=current.ready[r];
  const options=choiceNow(),theirs=current.choices?.[other()],mine=current.choices?.[r];
  const disagree=mine!=null&&theirs!=null&&mine!==theirs;
  const linkLabel=read&&seat?'Esperando a '+peopleNow()[other()]+'…':i===71?'Terminar la historia':isLast()?'Pasar a la sesión '+(n.n+1):'Continuar';
  return `<section class="interlude scene">
  ${photo(n.n)}
  <div class="story-pane">
   <div class="over">${isLast()?'Fin de la sesión '+n.n:'Diario · '+pad(n.n)+' / '+pad(i%6+1)}</div>
   <h1>${e(step.keepsake||'Habitación 24')}</h1>
   <p>${textLines(step.reveal)}</p>${vignette(step.eco)}
   ${isLast()?`<div class="choices"><h3>${textLines(options.prompt)}</h3>
   ${options.options.map(([label],idx)=>button('choose-'+idx,e(label),'option','aria-pressed="'+((choice??mine)===idx)+'"')).join('')}</div>
   ${seat?`<p class="fine">${disagree?'Habéis elegido opciones distintas. Hablad y confirmad la misma decisión.':theirs!=null?'Tu pareja ha elegido «'+e(options.options[theirs]?.[0])+'».':'La decisión es conjunta. Acordad qué haréis.'}</p>`:''}`:''}
   ${button('next',(read&&seat&&choice!=null&&choice!==mine?'Cambiar mi decisión':linkLabel)+ic('next'),'gold',(isLast()&&(choice??mine)==null||read&&seat&&(choice==null||choice===mine))?'disabled':'')}
  </div></section>`
}
function finale(){
 const f=ending(current.history);
 kept=collect('la-otra-hija',put);
 return `<section class="interlude scene final">${photo(12)}<div class="story-pane"><div class="over">La otra hija · Epílogo</div>
 <h1>${e(f.title)}</h1><p>${textLines(f.text)}</p><p class="hand">Fin</p>
 <div class="finale-piece">${ic('ribbon')}Pieza I obtenida${!kept?' · Solo durante esta visita':''}</div>
 ${button('prize','Examinar la pieza'+ic('next'),'gold')} ${button('worlds','Seis mundos','plain')}</div></section>`
}
function paint(reset=true){
  if(coverOpen||!current)return;
  const {index,role,phase,drafts}=current;
  document.body.dataset.view='game';ambiance();
  root.innerHTML=topBar()+(seat&&!current.joined?lobby():phase==='done'?finale():phase==='reveal'?reveal():investigation());
  if($('#postal'))postal($('#postal'),{role,solo:!seat,onReady:resolved,onSwitch:swap,onSound:toggleSound,onHome:pause,sound,progress:drafts[role]});
  const board=$('#control');
  if(board){
    const desk=at(index)[role];
    mountControls(board,{desk,progress:drafts[role],onTone:tone,onCheck:picks=>{
      if(!correct(desk,picks))return false;
      resolved();return true;
    }});
  }
  if(reset)window.scrollTo(0,0);
}
function resolved(){
  tone(.26,544);
  if(seat)return roomAction('ready');
  current.ready[current.role]=true;
  if(current.ready[other()]){current.phase='reveal';current.ready={a:false,b:false}}
  else {current.role=other();say('Tu parte está lista. Ahora juega como '+peopleNow()[current.role]+'.')}
  save();paint()
}
function swap(){
  if(seat||current?.phase!=='play')return;
  modal.close();current.role=other();save();paint()
}
function advance(){
  if(current?.phase!=='reveal')return;
  const i=current.index;
  const value=choice??current.choices?.[current.role];
  if(isLast()&&value==null)return;
  if(seat)return roomAction('next',isLast()?{choice:value}:{});
  if(isLast())current.history[Math.floor(i/6)]=value;
  choice=null;
  if(i===71)current.phase='done';
  else current={...fresh(i+1),history:current.history,notes:current.notes};
  save();paint()
}
function journal(){
  const i=current.index,read= current.phase!=='play';
  const record=Array.from({length:i+(read?1:0)},(_,j)=>{
    const step=at(j),n=nights[Math.floor(j/6)];
    let decision=n.decision?.options[current.history[n.n-1]];
    return `<details><summary>${pad(n.n)}.${j%6+1} · ${e(step.keepsake||'La postal')}</summary>
    <p>${textLines(step.reveal)}</p>${vignette(step.eco)}${j%6===5&&decision?'<p class="prior">'+textLines(decision[1])+'</p>':''}</details>`;
  }).reverse().join('');
  popup(night().title,`<p>${textLines(night().intro)}</p>${button('notes',ic('file')+'Mis notas')}<div class="records">${record||'<p class="fine">Aquí aparecerán los hallazgos que hayáis contrastado.</p>'}</div>`,
   'Diario · '+progressText(i),'log')
}
function notes(){
  let k=Math.floor(current.index/6);
  popup('Mis notas',`<p>Solo se guardan en este navegador.</p><textarea maxlength="1800" rows="7" placeholder="Anota una fecha, una pista o lo que te dicten…" aria-label="Notas de esta sesión">${e(current.notes[k]||'')}</textarea>${button('close','Volver a la prueba','gold')}`,'Diario · Sesión '+(k+1));
  $('#modal textarea').oninput=event=>{current.notes[k]=event.target.value;save()}
}
function pause(){
  if(current.phase==='done')return home();
  popup('Pausa',`<p>${e(night().title)} · ${progressText(current.index)}</p>
  <p class="fine">Tu avance se guarda en este navegador. ${seat?'La sala sigue abierta para tu pareja mientras dure la sesión.':''}</p>
  <div class="stack">${button('close','Seguir jugando','gold')}${button('home','Guardar y volver a la portada')}</div>`)
}
function dispatch(id,b){
  if(id.startsWith('world-')){
    const i=Number(id.slice(6));
    if(i===5)return showVault();
    const w=worlds[i];
    return popup(w.title,teaser(i),'Mundo '+w.number+' · '+w.genre+' · Previsto','atlas-tease');
  }
  if(id.startsWith('choose-')){
    choice=Number(id.slice(7));paint(false);root.querySelector('[data-do="'+id+'"]')?.focus({preventScroll:true});return
  }
  if(id.startsWith('signal-'))return roomAction('signal',{signal:Number(id.slice(-1))});
  switch(id){
    case 'worlds':return galleryHome();
    case 'pieces':return showVault();
    case 'prize':return showVault(true);
    case 'unlock':return openOrigin();
    case 'motion':mutedMotion=!mutedMotion;document.body.classList.toggle('still',mutedMotion);b.textContent=mutedMotion?'Activar lluvia':'Pausar lluvia';return;
    case 'close':modal.close();return;
    case 'sound':return toggleSound();
    case 'how':return how();
    case 'start':return menu();
    case 'resume':return menu(true);
    case 'solo':return saved('solo')?popup('¿Empezar de nuevo?',`<p>Sustituirás el progreso en solitario de este navegador. La partida en pareja se conserva.</p>${button('new','Empezar de nuevo','gold')}${button('solo-continue','Retomar mi partida')}`):startSolo();
    case 'solo-continue':return startSolo(true);
    case 'new':return startSolo();
    case 'create':return saved('duo')?popup('Nueva sala',`<p>Esta sala sustituirá el guardado en pareja de este navegador. Puedes invitar a la otra persona a continuar desde tu última prueba.</p><div class="stack">${saved('duo').phase!=='done'?button('duo-new','Continuar desde '+progressText(saved('duo').index),'gold'):''}${button('begin-room','Empezar desde el principio')}</div>`):roomStart('create',{index:0});
    case 'begin-room':return roomStart('create',{index:0});
    case 'duo-continue':return roomStart('sync');
    case 'duo-new':{const s=saved('duo');return roomStart('create',{index:s.index,history:s.history})}
    case 'copy':{const f=$('.invite');f.select();navigator.clipboard?.writeText(invitation()).then(()=>say('Enlace copiado.')).catch(()=>say('Copia el enlace seleccionado.'));return}
    case 'join':return joinForm();
    case 'swap':return swap();
    case 'exit':return pause();
    case 'home':case 'reset-room':return home();
    case 'signals':return popup('Señales',`<p>La otra persona verá el mensaje en su pantalla.</p><div class="stack">${signals.slice(1).map((text,j)=>button('signal-'+(j+1),text)).join('')}</div><p class="fine">Sala ${seat.code} · ${e(status())}</p>`);
    case 'next':return advance();
    case 'journal':return journal();
    case 'notes':return notes();
    case 'hint':return popup('Pista de investigación',`<p>${e(tip[at(current.index)[current.role].type])}</p>
      <p>Contrasta lo que te cuente ${peopleNow()[other()]} con tu pregunta. Tu propio documento ayuda a resolver la otra parte.</p>${!seat?btnIcon('swap','swap','Ver a '+peopleNow()[other()]):''}`);
    case 'inspect':{
      const p=current.drafts[current.role];
      if(!p.seen){
        p.seen=true;tone(.12,234);paint(false);save();
        $('.panes').scrollIntoView({block:'start',behavior:mutedMotion?'auto':'smooth'});return;
      }
      popup(at(current.index)[current.role].source,photo(night().n)+button('close','Volver a la mesa','gold'),'San Elías · Archivo visual','enlarge');return
    }
    case 'mark':{
      const p=current.drafts[current.role];p.marks??={};
      const j=b.dataset.idx;p.marks[j]=!p.marks[j];b.setAttribute('aria-pressed',String(p.marks[j]));save();return
    }
  }
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-do]');
 if(!b||b.disabled)return;
 const id=b.dataset.do;
 if(!['sound','next'].includes(id))tone();
 dispatch(id,b)
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){save();if(sound)ac?.suspend()}
 else{if(sound)ac?.resume();if(seat)roomAction('sync')}
});
window.addEventListener('pagehide',save);
function invited(){
 const code=location.hash.match(/^#sala=([a-z0-9]{10})$/i)?.[1];
 if(!code){
   if(location.hash==='#la-otra-hija')home();
   else atlas();
   return;
 }
 home();history.replaceState(null,'',location.pathname+location.search+'#la-otra-hija');joinForm(code);
}
window.addEventListener('hashchange',invited);
document.body.classList.toggle('still',mutedMotion);
migrate(saved('solo'),saved('duo'),put);
window.addEventListener('storage',ev=>{
 if(ev.key?.startsWith('miramar-pieza-')&&document.body.dataset.view==='atlas'){
   root.innerHTML=gallery(collection(read),recentGame(),read('origen-completo')===true);
   if(modal.open&&modal.classList.contains('atlas-collection'))showVault();
 }
});
invited();
