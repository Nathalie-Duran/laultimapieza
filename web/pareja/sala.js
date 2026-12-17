(()=>{
'use strict';
const room=document.getElementById('room'),net=document.getElementById('net');
const params=new URLSearchParams(location.search);
const requested=Number(params.get('caso')),id=requested===87||Number.isInteger(requested)&&requested>0&&requested<=48?requested:1;
const edition=n=>n===1?'4':'5';
const entry=id===87?{title:'La cinta 87',art:'/cinta87-mesa.webp',world:'Radio Valdemar'}:window.Cartelera?.find(c=>c.id===id);
const {title='Un misterio en pareja',art=''}=entry||{};
document.title=title+' · Prólogo en pareja · La Última Pieza';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(act,txt,cls='',n='')=>'<button type="button" class="'+cls+'" data-do="'+act+'" data-n="'+n+'">'+esc(txt)+'</button>';
const strip=code=>code.toUpperCase().replace(/[-\s]/g,'');
const valid=code=>/^[A-Z2-9]{10}$/.test(code);
const inviteCode=value=>{
 const code=strip(value);
 if(valid(code))return code;
 try{
   const url=new URL(value.trim());
   if(url.origin===location.origin&&/^\/pareja\/?$/.test(url.pathname))return strip(url.hash.slice(1));
 }catch{}
 return '';
};
const fmt=c=>c.slice(0,5)+' '+c.slice(5);
const caseName=n=>n===87?'Especial de radio':'Caso '+String(n).padStart(2,'0');
const glyphs={
  pair:'M2 5h8v14H2zM14 5h8v14h-8zM5 16h2m10 0h2',
  voice:'M3 9v6m4-10v14m5-16v18m5-16v14m4-10v6',
  solve:'m9 12 3 3 7-8m3 5a10 10 0 1 1-5-8',
  share:'M12 15V3m-4 4 4-4 4 4M6 10H3v11h18V10h-3',
  copy:'M8 8h12v13H8zM4 16H3V3h12v1',
  clue:'M10 3a7 7 0 1 1 0 14 7 7 0 1 1 0-14M15 15l6 6M7 10l2 2 4-4',
  repeat:'M3 9h12a6 6 0 0 1 0 12h-2M9 3 3 9l6 6',
  ready:'m2 12 4 4 9-10m-5 8 3 3L22 7',
  tones:'M2 14h3l2-7 3 12 3-15 3 13 2-7 2 4h2',
  layers:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
  reel:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M10 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M6 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  mic:'M9 5a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-4 0h8',
  next:'M3 12h17m-7-7 7 7-7 7'
};
const icon=name=>'<svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyphs[name]+'"/></svg>';
const action=(op,label,symbol='',style='')=>'<button class="duo-action '+style+'" type="button" data-do="'+op+'">'+esc(label)+(symbol?icon(symbol):'')+'</button>';
const read=k=>{try{return localStorage.getItem('lup:duo:'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('lup:duo:'+k,v);return true;}catch{return false}};
let key=read('player');
if(!key){key=Array.from(crypto.getRandomValues(new Uint8Array(24)),n=>n.toString(16).padStart(2,'0')).join('');save('player',key);}
let state,busy=false,timer,selection=[],held='',queued=null,quiet=0;
let dos=null,flight;
let ambient;
const presets={clue:'Tengo la pista',repeat:'Repite, por favor',ready:'Ya lo tengo'};
const signals=()=>'<div class="duo-signals" role="group" aria-label="Enviar una señal a tu pareja">'+
 Object.entries(presets).map(([kind,label])=>'<button type="button" data-do="signal" data-kind="'+kind+'" aria-label="Enviar a tu pareja · '+label+'">'+icon(kind)+label+'</button>').join('')+
 '</div><span class="duo-ready" id="duo-sent" role="status">Sala para dos</span>';
let liveStage='',incoming='',expiry,ackTimer,sending;
function showSignal(s){
 const received=document.getElementById('duo-received'),sent=document.getElementById('duo-sent');
 if(!received||!sent)return;
 const live=s.phase==='mansion'&&!s.mansion.ending;
 const stamp=live?s.code+'-'+s.mansion.current:'';
 if(!live||liveStage!==stamp){
  liveStage=stamp;sending=null;incoming='';
  window.clearTimeout(ackTimer);window.clearTimeout(expiry);
  received.textContent='';sent.textContent='Sala para dos';
  sent.hidden=!live;
  room.querySelector('.duo-signals').hidden=!live;
 }
 if(!live)return;
 const message=s.signal;
 const sig=message&&Object.hasOwn(presets,message.kind)?message.kind+message.until:'';
 if(incoming===sig)return;
 window.clearTimeout(expiry);incoming=sig;
 received.textContent=sig?'Tu pareja · '+presets[message.kind]:'';
 if(sig){
  quiet=0;
  // Six seconds in view, with a longer delivery window for a sleeping phone.
  expiry=window.setTimeout(()=>{received.textContent='';},Math.min(message.remaining,6000));
 }
}
async function notifyPartner(kind){
 if(!liveStage||sending||!Object.hasOwn(presets,kind)||state?.phase!=='mansion')return;
 const code=state.code,stage=state.mansion.current,stamp=liveStage;
 const sent=document.getElementById('duo-sent');
 sending=stamp;window.clearTimeout(ackTimer);sent.textContent='Enviando…';
 // This acknowledgement cannot replace a game view or delay a pending solution.
 try{
  const response=await fetch('/api/duo',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',
   body:JSON.stringify({op:'signal',key,code,stage,kind}),signal:AbortSignal.timeout(5500)});
  const result=await response.json();
  if(liveStage!==stamp)return;
  sent.textContent=!response.ok?'Señal no enviada':result.sent?'Señal enviada':'La escena ha cambiado';
 }catch{if(liveStage===stamp)sent.textContent='Señal no enviada';}
 finally{
  if(liveStage===stamp){
   sending=null;
   ackTimer=window.setTimeout(()=>{sent.textContent='Sala para dos';},2700);
  }
 }
}
function stopPoster(){ambient?.destroy();ambient=null;}
function poster(record){
 const art=(record.id||id)===1?'/portada-dos.jpg':record.art||entry?.art;
 if(!art)return '';
 const people=record.roles||window.Cartelera?.find(c=>c.id===record.id)?.roles||(record.id===id?entry?.roles:null);
 const part=(name,i)=>{
  const [person,...role]=name.split(' · ');
  return '<span class="duo-part"><b>'+(i?'B':'A')+'</b><span><strong>'+esc(person)+'</strong>'+(role.length?'<small>'+esc(role.join(' · '))+'</small>':'')+'</span></span>';
 };
 return '<figure class="duo-cover"><img fetchpriority="high" src="'+esc(art)+'" alt=""><span class="duo-stamp">'+caseName(record.id||id)+'</span>'+
   (people?'<figcaption>'+people.map(part).join('')+'</figcaption>':'')+'</figure>';
}
function animatePoster(){
 stopPoster();
 const scene=room.querySelector('.duo-cover');
 if(scene&&window.DosCine){
  const hotel=room.dataset.edition==='4';
  ambient=window.DosCine(scene,{art:hotel?'/portada-dos.jpg':state?.art||art,fx:hotel?'sanTelmo':room.dataset.edition==='5'?['orfeo','martes','curva','monzon'][Number(room.dataset.world)-1]:'lluvia'});
 }
}
let invite=strip(location.hash.slice(1));

function howTo(){
 const steps=[
   ['pair','Una pantalla cada uno','Cread una sola sala. La otra persona entra con el enlace o el código en su dispositivo.'],
   ['voice','Hablad sin mirar','Veréis pistas distintas. Contadlas en voz alta o por llamada sin enseñaros las pantallas.'],
   ['solve','Dos respuestas, un avance','Cada cual resuelve su parte con lo que le cuenta la otra persona. Al acertar los dos, avanzáis.']
 ];
 return '<ol class="duo-how" aria-label="Cómo se juega">'+steps.map(([symbol,label,text])=>'<li>'+icon(symbol)+'<div><strong>'+label+'</strong><p>'+text+'</p></div></li>').join('')+'</ol>';
}
function lobby(){
 liveStage='';incoming='';sending=null;
 room.dataset.world=String(id===87?1:Math.ceil(id/12));
 room.dataset.edition=id===87?'radio':edition(id);
 const last=(id===87||read('edition-'+id)===edition(id))&&read('recent-'+id),inviteOnly=valid(invite);
 const resume=last&&Number(read('until-'+id))>Date.now()&&read('done-'+id)!==last;
 const secondary=inviteOnly?'<a class="price-link" href="/pareja/?caso='+id+'">Crear una sala nueva</a>':
  id===87?'<a class="price-link" href="/cinta-87.html">Prefiero jugar a solas</a>':'';
 room.innerHTML='<div class="lobby duo-entry'+(inviteOnly?' duo-join':'')+'">'+poster(entry||{})+'<section class="duo-copy"><p class="eyebrow">'+(inviteOnly?'Tienes una invitación':esc(entry?.world||'Dos pantallas'))+'</p><h1>'+esc(title)+'</h1>'+
 '<p class="duo-hook">'+esc(entry?.hook||'Una grabación, dos versiones. Escuchad lo que se esconde entre las voces.')+'</p>'+
 '<p class="duo-terms"><strong>Prólogo gratis</strong><span>Sin registro</span><span>2 personas</span></p>'+
 (inviteOnly?'<p class="duo-directions">Ya tienes el código. Entra desde tu propia pantalla para que empiece la partida.</p>':
 '<div class="duo-open">'+(resume?action('resume','Retomar mi sala','next','primary'):'')+action('create','Crear sala para dos','next',resume?'':'primary')+'</div>'+
 '<p class="duo-directions">Al crearla recibirás un enlace para invitar a tu pareja. La sala dura 6 horas.</p>')+
 '<form id="enter"><label for="code">'+(inviteOnly?'Vuestro código':'¿Tienes un código?')+'</label><div class="row"><input id="code" maxlength="256" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXXX XXXXX" value="'+esc(inviteOnly?fmt(invite):'')+'" required><button type="submit" class="duo-action '+(inviteOnly?'primary':'')+'">Unirme</button></div></form>'+
 secondary+'</section></div>'+howTo();
 animatePoster();
 room.querySelector('form').onsubmit=e=>{
   e.preventDefault();
   const field=document.getElementById('code'),code=inviteCode(field.value);
   if(!valid(code)){net.textContent='Introduce los diez caracteres del código o pega el enlace de invitación.';field.focus();return;}
   field.value=fmt(code);send('join',{code});
 };
}
const linkToRoom=s=>location.origin+'/pareja/?caso='+s.id+'#'+s.code;
function invitation(){
 const share=typeof navigator!=='undefined'&&typeof navigator.share==='function';
 const expires=new Date(state.expires).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'});
 return '<div class="lobby duo-wait">'+poster(state)+'<section class="duo-copy"><p class="eyebrow duo-pulse" role="status">Esperando a tu pareja</p><h1 tabindex="-1">'+esc(state.title)+'</h1>'+
   '<p class="duo-hook">Invita a la otra persona a abrir este enlace en su móvil y pulsar «Unirme».</p>'+
   '<div class="duo-open">'+(share?action('share','Compartir invitación','share','primary'):'')+action('copy','Copiar enlace de la sala','copy',share?'':'primary')+'</div>'+
   '<details class="duo-link"><summary>Ver enlace</summary><input id="link" readonly aria-label="Enlace de invitación" value="'+esc(linkToRoom(state))+'"></details>'+
   '<section class="duo-ticket" aria-label="Código de la sala"><p>También puede entrar con este código</p><div><strong class="code">'+fmt(state.code)+'</strong>'+action('copy-code','Copiar código','copy')+'</div></section>'+
   '<span id="duo-feedback" role="status"></span><p class="duo-directions">Deja esta pantalla abierta. La partida empezará cuando entre tu pareja. La sala caduca a las '+esc(expires)+'.</p></section></div>'+howTo();
}
async function invitePartner(op){
 const current=state;
 if(current?.phase!=='wait')return;
 const feedback=document.getElementById('duo-feedback'),url=linkToRoom(current);
 const set=text=>{if(feedback?.isConnected)feedback.textContent=text;};
 if(op==='share'&&typeof navigator.share==='function'){
   try{
     await navigator.share({title:current.title,text:'¿Resolvemos «'+current.title+'» juntos? Abre el enlace en tu móvil y pulsa «Unirme».',url});
     return;
   }catch(error){if(error.name==='AbortError')return;}
 }
 const codeOnly=op==='copy-code';
 try{
   await navigator.clipboard.writeText(codeOnly?current.code:url);
   set(codeOnly?'Código copiado.':'Enlace copiado. Envíalo a tu pareja.');
 }catch{
   if(current.code!==state?.code||state.phase!=='wait')return;
   if(codeOnly){
     const code=room.querySelector('.code');
     if(code&&window.getSelection){
       const selection=window.getSelection();
       if(selection){selection.removeAllRanges();selection.selectAllChildren(code);}
     }
     set('Mantén pulsado el código o usa la opción Copiar.');
   }else{
     room.querySelector('.duo-link').open=true;
     const input=document.getElementById('link');
     input.focus();input.select();set('Enlace seleccionado. Usa la opción Copiar.');
   }
 }
}
const fragments=a=>a.map((text,i)=>button('mark',text,'fragment',i)).join('');
function map(g){
 return '<div class="map" aria-label="Plano de tu pareja" style="--w:'+g.length+'">'+g.join('').split('').map(v=>'<span class="'+(v==='#'?'wall':'')+'">'+({S:'Inicio',F:'Fin','#':'×','.':'·'}[v])+'</span>').join('')+'</div>';
}
function work(s){
 if(s.phase==='radio'){
  const [symbol,label]=[['tones','Señal de arranque'],['layers','Mesa de luz'],['reel','Bobina original'],['mic','Última emisión']][s.level];
  return '<div class="field"><img class="radio" alt="" src="'+s.art+'">'+(s.audio?'<audio controls preload="metadata" src="/cinta87-piloto.wav"></audio><details><summary>Leer la señal</summary><p>Dos tonos cortos y uno largo, seguidos de un soplo.</p></details>':'')+'<p class="letter">'+esc(s.fragment)+'</p></div><section class="journal"><div class="duo-radio-step">'+icon(symbol)+label+'</div><h2>'+esc(s.task)+'</h2><p>Dile a tu pareja qué has descubierto y pídele el dato que te falta.</p><div class="answers">'+s.options.map((x,i)=>button('mark',x,'',i)).join('')+'</div></section>';
 }
 if(s.phase==='puzzle'){
  if(s.rule)return '<div class="field"><p class="eyebrow">Solo tú ves esta pista</p><p class="letter">'+esc(s.rule)+'</p>'+(s.grid?map(s.grid)+'<p>Las cruces bloquean el camino. Indica los movimientos de casilla en casilla, sin diagonales.</p>':'')+'</div><section class="journal"><h2>Guía a tu pareja</h2><p>'+esc(s.task)+'</p><details><summary>Releer los fragmentos</summary>'+s.fragments.map(x=>'<p>'+esc(x)+'</p>').join('')+'</details><details><summary>Pista</summary><p>'+esc(s.hint)+'</p></details></section>';
  return '<div class="field"><p class="eyebrow">Solo tú tienes los mandos</p><h2>'+esc(s.task)+'</h2><p>Pide a tu pareja que te explique la pista. Cuéntale qué opciones tienes.</p><p>'+({dial:'Toca las ruedas para cambiar sus valores.',route:'Traza el recorrido por lados con ayuda del plano de tu pareja. Toca una casilla anterior para retroceder.',order:'Pulsa en orden. Vuelve a pulsar para retirar una opción.',balance:'Combina los pesos hasta igualar la cantidad que ve tu pareja.',talk:'Decidid juntos qué responder.',pick:'Elige todas las opciones que cumplan la regla.'}[s.type])+'</p></div><section class="journal"><div id="controls"></div><div class="row">'+button('solve','Comprobar','primary')+button('reset','Limpiar')+'</div></section>';
 }
 if(s.fragments)return '<div class="field"><p class="eyebrow">Solo tú ves estas anotaciones</p><h2>¿Qué fragmento encaja?</h2><p>'+esc(s.task)+'</p>'+(s.annotation?'<p class="letter">En el reverso se lee «'+esc(s.annotation)+'». Díselo a tu pareja.</p>':'')+'<details><summary>Pedir una pista</summary><p>'+esc(s.hint)+'</p></details></div><section class="journal answers">'+fragments(s.fragments)+'</section>';
 return '<div class="field"><div class="scene"><img src="'+s.art+'" alt="Escenario de '+esc(s.title)+'">'+s.spots.map(([name,x,y],i)=>'<button type="button" class="spot" data-do="mark" data-n="'+i+'" style="left:'+x+'%;top:'+y+'%" aria-label="'+esc(name)+'">'+(i+1)+'</button>').join('')+'</div></div><section class="journal"><p class="eyebrow">Acción que debes comunicar</p><h2>'+esc(s.task)+'</h2><p>Lee la acción en voz alta. Tu pareja tiene las notas que describen el lugar. ¿Dónde lo harías?</p>'+(s.items.length?'<div class="row tools"><strong>Inventario</strong>'+s.items.map((v,i)=>button('hold',v,'',i)).join('')+'</div>':'')+'<div class="answers">'+s.spots.map(([v],i)=>button('mark',(i+1)+' · '+v,'',i)).join('')+'</div></section>';
}
function controls(){
 const s=state,el=document.getElementById('controls');if(!el)return;
 if(s.type==='route')el.innerHTML='<div class="map" style="--w:'+s.width+'">'+Array.from({length:s.width**2},(_,i)=>button('choose',i===s.start?'Inicio':selection.includes(i)?selection.indexOf(i):'·',selection.includes(i)?'primary':'',i)).join('')+'</div>';
 else if(s.type==='dial')el.innerHTML='<div class="answers">'+s.labels.map((x,i)=>button('choose',x+'  ·  '+(s.options[selection[i]]??'—'),'',i)).join('')+'</div>';
 else el.innerHTML='<div class="answers">'+s.options.map((x,i)=>button('choose',(s.type==='order'&&selection.includes(i)?(selection.indexOf(i)+1)+' · ':'')+x+(s.weights?' · '+s.weights[i]:''),selection.includes(i)?'primary':'',i)).join('')+'</div>'+(s.weights?'<p>Peso total '+selection.reduce((n,i)=>n+s.weights[i],0)+'</p>':'');
 for(const b of el.querySelectorAll('button'))b.setAttribute('aria-pressed',String(s.type==='dial'?selection[b.dataset.n]>=0:selection.includes(+b.dataset.n)));
}
async function act(input){
 const code=state?.code;
 // Never discard a player action just because a background sync is pending.
 while(busy)await flight;
 if(!state?.mansion||code!==state.code)throw Error('La sala ya no está disponible.');
 if(input.stage!==state.mansion.current||state.mansion.ending)return {mansion:state.mansion,changed:false,correct:false,message:'La partida ya ha avanzado.'};
 const reply=await send('solve',{stage:input.stage,world:input.world,answers:input.answers});
 if(!reply?.mansion)throw Error(net.textContent||'No se ha podido confirmar tu acción. Vuelve a intentarlo.');
 const {mansion,changed=false,correct=false,message='',completed=false}=reply;
 return {mansion,changed,correct,message,completed};
}
function paint(){
 const s=state;
 window.MedicionComercial?.pareja?.(s.phase==='wait'?'sala':s.phase==='end'||s.mansion?.ending?'resuelto':(s.level>0||s.mansion?.current>1)?'avance':'inicio');
 document.title=s.title+' · Prólogo en pareja · La Última Pieza';
 room.dataset.world=String(s.id===87?1:Math.ceil(s.id/12));
 room.dataset.edition=s.id===87?'radio':edition(s.id);
 if(s.phase==='wait'){room.innerHTML=invitation();animatePoster();room.querySelector('h1')?.focus?.({preventScroll:true});return;}
 stopPoster();
 if(s.mansion){
  if(s.mansion.ending)save('done-'+s.id,s.code);
  if(dos){showSignal(s);dos.update(s.mansion);return;}
  room.innerHTML='<div class="top duo-team"><span class="eyebrow">'+caseName(s.id)+' · '+esc(s.title)+'</span>'+signals()+'</div><div class="duo-wire"><span id="duo-received" role="status" aria-atomic="true"></span></div><section id="dos-game"></section>';
  showSignal(s);
  dos=window.DosMundos.mount(document.getElementById('dos-game'),{state:s.mansion,role:s.role.toUpperCase(),act,preview:true});
  window.scrollTo?.(0,0);
  return;
 }
 const top='<div class="top"><span class="eyebrow">Pantalla '+s.role.toUpperCase()+' · '+esc(s.desk||'Resuelto')+'</span><span>Sala '+fmt(s.code)+'</span></div>';
 if(s.phase==='end'){
  save('done-'+s.id,s.code);
  const dest=s.id===87?'/prologos/':s.id<=12?'/valdemar/'+String(s.id).padStart(2,'0')+'/':'/#'+['','expedicion','umbravia','necropolis'][Math.floor((s.id-1)/12)]+'?lugar='+((s.id-1)%12+1)+'&amp;seccion=ficha';
  room.innerHTML=top+'<div class="lobby"><img alt="" src="'+s.art+'"><section><p class="eyebrow">Misterio resuelto entre los dos</p><h1>'+esc(s.title)+'</h1><p>'+esc(s.history.at(-1))+'</p><p class="letter">'+esc(s.end)+'</p><div class="row"><a class="duo-action primary" href="'+dest+'">'+(s.id===87?'Probar otro prólogo gratis':'Ver el caso completo')+'</a><a class="price-link" href="/suscripcion/">Ver la suscripción</a></div><a href="/pareja/?caso='+s.id+'">Crear otra sala</a></section></div>';return;
 }
 room.innerHTML=top+'<h1>'+esc(s.title)+'</h1><p class="intro">'+(s.level?'Hallazgo '+s.level+' · '+esc(s.history.at(-1)):esc(s.intro||'Contad en voz alta lo que veis. Las dos pantallas se necesitan para avanzar.'))+'</p>'+
 '<div class="bar" role="status"><span>Paso '+(s.level+1)+' de '+s.total+'</span><strong>'+(s.chosen!=null?'Pista marcada. Esperando a tu pareja.':s.partnerReady?'Tu pareja ya ha elegido. Te toca.':s.phase==='puzzle'?'Enigma compartido':'Cada uno debe elegir una pista')+'</strong></div>'+
 (s.errors?'<p class="warn" role="status">'+(s.phase==='puzzle'?'Esa respuesta no encaja. Volved a contrastar los datos.':'Las pistas no coinciden. Volved a hablar y elegid de nuevo.')+'</p>':'')+
 '<div class="board">'+work(s)+'</div><div id="feedback" aria-live="polite"></div>'+
 (s.history.length?'<details><summary>Vuestros hallazgos</summary><ol>'+s.history.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details>':'')+
 '<p class="note foot">Las tareas cambian al avanzar. Si se corta la conexión, volved a abrir el enlace en los mismos navegadores. La sala caduca a las '+new Date(s.expires).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})+'.</p>';
 for(const b of room.querySelectorAll('[data-do="mark"]')){
  b.disabled=s.chosen!=null;
  b.setAttribute('aria-pressed',String(s.chosen===+b.dataset.n));
 }
 for(const b of room.querySelectorAll('[data-do="hold"]')){b.disabled=s.chosen!=null;b.setAttribute('aria-pressed',String(s.items[+b.dataset.n]===held));}
 controls();
}
function reset(s){selection=s.type==='route'?[s.start]:s.type==='dial'?s.labels.map(()=>-1):[];}
function send(op,extra={}){
 if(busy){if(state&&['mark','solve'].includes(op))queued={op,extra,level:state.level,phase:state.phase};return;}
 return flight=transmit(op,extra);
}
async function transmit(op,extra){
 busy=true;clearTimeout(timer);
 const starting=!state;
 if(starting){
  room.setAttribute?.('aria-busy','true');
  for(const control of room.querySelectorAll('.duo-action'))control.disabled=true;
 }
 let retry=true;
 try{
  const response=await fetch('/api/duo',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({op,key,id,code:state?.code,revision:state?.revision,...extra}),signal:AbortSignal.timeout(12000)});
  const s=await response.json();
  if(!response.ok){
   net.textContent=s.error||'No se ha podido abrir la sala.';
   if(response.status===404){if(state||op==='resume'||op==='sync'){save('until-'+(state?.id||id),'0');dos?.destroy();dos=null;state=null;retry=false;invite='';history.replaceState(null,'',location.pathname+location.search);lobby();}}
   return;
  }
  if(state&&s.revision===state.revision&&s.code===state.code&&(!s.mansion||dos)){
   quiet++;if(s.mansion)showSignal(s);
   if(op==='solve'||net.textContent.startsWith('Reconectando'))net.textContent='';return s;
  }
  net.textContent='';
  if(!state){
   if(s.id!==87)save('edition-'+s.id,edition(s.id));
   save('recent-'+s.id,s.code);save('until-'+s.id,String(s.expires));
   history.replaceState(null,'','/pareja/?caso='+s.id+'#'+s.code);
  }
  quiet=0;
  const changed=state?.level!==s.level||state?.phase!==s.phase;
  if(changed){held='';reset(s);}
  const keep=!changed&&s.phase==='radio'?room.querySelector('audio'):null;
  const opened=[...room.querySelectorAll('details')].map(d=>d.open);
  state=s;paint();
  if(s.mansion)return s;
  if(!changed){
   room.querySelectorAll('details').forEach((d,i)=>d.open=!!opened[i]);
   if(keep)room.querySelector('audio')?.replaceWith(keep);
  }
  if(changed)window.scrollTo(0,0);
 }catch{net.textContent=state?'Reconectando… Conservamos la última pista confirmada.':'No se ha podido conectar. Comprueba tu conexión y vuelve a intentarlo.';}
 finally{
  busy=false;
  if(starting){
   room.removeAttribute?.('aria-busy');
   for(const control of room.querySelectorAll('.duo-action'))control.disabled=false;
  }
  const saved=queued;queued=null;
  if(saved&&state&&state.level===saved.level&&state.phase===saved.phase&&state.chosen==null){void send(saved.op,saved.extra);return;}
  if(retry&&state&&state.phase!=='end'&&!state.mansion?.ending)timer=setTimeout(()=>send('sync'),document.hidden?18000:quiet>28?6000:2400);
 }
}
room.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-do]');if(!b)return;
 if(state?.mansion){
  if(b.dataset.do==='signal')return notifyPartner(b.dataset.kind);
  return;
 }
 const op=b.dataset.do,n=Number(b.dataset.n),s=state;
 if(op==='create')return send('create');
 if(op==='resume')return send('sync',{code:read('recent-'+id)});
 if(op==='copy'||op==='copy-code'||op==='share')return invitePartner(op);
 if(op==='hold'){held=held===s.items[n]?'':s.items[n];for(const x of room.querySelectorAll('[data-do="hold"]'))x.setAttribute('aria-pressed',String(held===s.items[x.dataset.n]));return;}
 if(op==='mark')return send('mark',{index:n,item:held});
 if(op==='solve'){if(!selection.length||selection.includes(-1)){net.textContent='Completa la selección antes de comprobar.';return;}return send('solve',{answer:selection});}
 if(op==='reset')reset(s);net.textContent='';
 if(op==='choose'){
  if(s.type==='route'){
   const k=selection.at(-1),w=s.width;
   if(selection.includes(n))selection=selection.slice(0,selection.indexOf(n)+1);
   else if(Math.abs(k%w-n%w)+Math.abs(Math.floor(k/w)-Math.floor(n/w))===1)selection.push(n);
   else{document.getElementById('feedback').textContent='Avanza solo por un lado contiguo.';return;}
  }else if(s.type==='dial')selection[n]=(selection[n]+1)%s.options.length;
  else if(s.type==='talk')selection=[n];
  else selection=selection.includes(n)?selection.filter(k=>k!==n):[...selection,n];
 }
 const msg=document.getElementById('feedback');if(msg)msg.textContent='';
 controls();if(op==='choose')room.querySelector('[data-do="choose"][data-n="'+n+'"]')?.focus({preventScroll:true});
});
lobby();
if(valid(invite)&&read('recent-'+id)===invite)send('sync',{code:invite});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state&&state.phase!=='end'&&!state.mansion?.ending)send('sync');});
})();
