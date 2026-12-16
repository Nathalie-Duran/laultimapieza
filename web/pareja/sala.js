(()=>{
'use strict';
const room=document.getElementById('room'),net=document.getElementById('net');
const params=new URLSearchParams(location.search);
const requested=Number(params.get('caso')),id=requested===87||Number.isInteger(requested)&&requested>0&&requested<=48?requested:1;
const cases=[["La novia de Valdemar","/novia-valdemar.jpg"],["Hotel Medianoche","/valdemar-art-02.webp"],["Cita en otra vida","/valdemar-art-03.webp"],["Frecuencia 23:17","/valdemar-art-04.webp"],["El Consejo de la Isla","/valdemar-art-05.webp"],["La subasta de los objetos perdidos","/valdemar-subasta-lotes.webp"],["El negativo número 13","/valdemar-art-07.webp"],["El jardín de las promesas","/valdemar-jardin-camelia.webp"],["La casa de las dos herencias","/valdemar-art-09.webp"],["El banquete de las sillas vacías","/valdemar-art-10.webp"],["La partida que nadie ganó","/valdemar-art-11.webp"],["La oficina de los finales pendientes","/valdemar-art-12.webp"],["Las tres bocas del estuario","/mundo-13.webp"],["El observatorio que perdió el norte","/mundo-14.webp"],["El jardín de las lluvias prestadas","/mundo-15.webp"],["El tren bajo la montaña","/mundo-16.webp"],["La puerta de las cien sombras","/mundo-17.webp"],["El mercado de los pesos huecos","/mundo-18.webp"],["Las voces del puente colgante","/mundo-19.webp"],["La cámara de la marea quieta","/mundo-20.webp"],["La biblioteca de las semillas","/mundo-21.webp"],["El espejismo de las dos caravanas","/mundo-22.webp"],["El teatro de los vientos","/mundo-23.webp"],["La última casilla de ámbar","/mundo-24.webp"],["El huésped del azogue","/mundo-25.webp"],["La última risa de la feria","/mundo-26.webp"],["La función de los ausentes","/mundo-27.webp"],["Las cartas bajo la lengua","/mundo-28.webp"],["El turno de las sombras","/mundo-29.webp"],["La frecuencia de los jueves","/mundo-30.webp"],["La casa que cabe en un cajón","/mundo-31.webp"],["Los pasajeros de la niebla","/mundo-32.webp"],["El jardín de los nombres prestados","/mundo-33.webp"],["El último toque de vísperas","/mundo-34.webp"],["La voz del fondo","/mundo-35.webp"],["Quien cierra el padrón","/mundo-36.webp"],["La barca que remontó la noche","/mundo-37.webp"],["La hora robada al sol","/mundo-38.webp"],["El nombre bajo la cal","/mundo-39.webp"],["El sello de las vendas azules","/mundo-40.webp"],["Las siete puertas del oeste","/mundo-41.webp"],["La noche de las estrellas inmóviles","/mundo-42.webp"],["El perfume que volvió con la crecida","/mundo-43.webp"],["El juicio de los fragmentos","/mundo-44.webp"],["La galería que contesta","/mundo-45.webp"],["La barca del sol partido","/mundo-46.webp"],["La sombra que dejó la reina","/mundo-47.webp"],["Cuando despierte el disco","/mundo-48.webp"]];
const title=id===87?'La cinta 87':cases[id-1][0], art=id===87?'/cinta87-mesa.webp':cases[id-1][1];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(act,txt,cls='',n='')=>'<button type="button" class="'+cls+'" data-do="'+act+'" data-n="'+n+'">'+esc(txt)+'</button>';
const strip=code=>code.toUpperCase().replace(/[-\s]/g,'');
const fmt=c=>c.slice(0,5)+' '+c.slice(5);
const read=k=>{try{return localStorage.getItem('lup:duo:'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('lup:duo:'+k,v);return true;}catch{return false}};
let key=read('player');
if(!key){key=Array.from(crypto.getRandomValues(new Uint8Array(24)),n=>n.toString(16).padStart(2,'0')).join('');save('player',key);}
let state,busy=false,timer,selection=[],held='',queued=null,quiet=0;
let dos=null,flight;
if(id===1&&read('edition-1')!=='3'){
 try{for(const name of ['recent-1','done-1','until-1'])localStorage.removeItem('lup:duo:'+name);}catch{}
}
let invite=strip(location.hash.slice(1));
const solo=id===87?'/cinta-87.html':'/prologos/?caso='+id+'&solo=1';
function lobby(){
 room.dataset.world=String(id===87?1:Math.ceil(id/12));
 const last=read('recent-'+id),inviteOnly=invite.length===10;
 const secondary=inviteOnly?'<a class="price-link" href="/pareja/?caso='+id+'">Crear una sala nueva</a>':
  id===1?'':'<a class="price-link" href="'+solo+'">Prefiero jugar a solas</a>';
 room.innerHTML='<div class="lobby"><img src="'+art+'" alt=""><section><p class="eyebrow">En pareja · Dos pantallas</p><h1>'+esc(title)+'</h1>'+
 (id===1?'<p>Hace 27 años, Vera desapareció durante su boda. Hoy vais a reconstruir la última noche en directo. Una pantalla sigue el rodaje. La otra recibe una llamada de la novia.</p>':'')+
 '<p>Cada uno verá una parte de la historia. Hablad en voz alta o por teléfono. No os enseñéis las pantallas.</p>'+
 (inviteOnly?'<p>Ya tienes una invitación. Únete desde tu propio dispositivo.</p>':'<div class="row">'+button('create','Crear sala para dos','primary')+(last&&Number(read('until-'+id))>Date.now()?button('resume','Retomar mi sala'):'')+'</div>')+
 '<form id="enter"><label for="code">'+(inviteOnly?'Vuestro código':'¿Tienes un código?')+'</label><div class="row"><input id="code" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXXX XXXXX" value="'+esc(inviteOnly?fmt(invite):'')+'" required><button type="submit" class="'+(inviteOnly?'primary':'')+'">Unirme</button></div></form>'+
 '<p class="note">Gratis · Sin cuenta · La sala dura 6 horas.</p>'+secondary+'</section></div>';
 room.querySelector('form').onsubmit=e=>{e.preventDefault();const code=strip(document.getElementById('code').value);if(!/^[A-Z2-9]{10}$/.test(code)){net.textContent='Introduce las diez letras o números del código.';return;}send('join',{code});};
}
function invitation(){
 const url=location.origin+'/pareja/?caso='+state.id+'#'+state.code;
 return '<div class="lobby"><img alt="" src="'+state.art+'"><section><p class="eyebrow">Sala abierta · Esperando a tu pareja</p><h1>'+esc(state.title)+'</h1>'+(state.id===1?'<p>'+esc(state.intro)+'</p>':'')+'<p>En el otro dispositivo, abre el enlace que vas a compartir o escribe este código en «Unirme».</p><strong class="code">'+fmt(state.code)+'</strong><div class="row">'+button('copy','Copiar enlace de la sala','primary')+'</div><input id="link" readonly aria-label="Enlace de invitación" value="'+esc(url)+'"><p class="note">Deja abierta esta pantalla. La partida empezará al entrar la segunda persona.</p></section></div>';
}
const fragments=a=>a.map((text,i)=>button('mark',text,'fragment',i)).join('');
function map(g){
 return '<div class="map" aria-label="Plano de tu pareja" style="--w:'+g.length+'">'+g.join('').split('').map(v=>'<span class="'+(v==='#'?'wall':'')+'">'+({S:'Inicio',F:'Fin','#':'×','.':'·'}[v])+'</span>').join('')+'</div>';
}
function work(s){
 if(s.phase==='radio')return '<div class="field"><img class="radio" alt="" src="'+s.art+'">'+(s.audio?'<audio controls preload="metadata" src="/cinta87-piloto.wav"></audio><details><summary>Leer la señal</summary><p>Dos tonos cortos y uno largo, seguidos de un soplo.</p></details>':'')+'<p class="letter">'+esc(s.fragment)+'</p></div><section class="journal"><h2>'+esc(s.task)+'</h2><p>Dile a tu pareja qué has descubierto y pídele el dato que te falta.</p><div class="answers">'+s.options.map((x,i)=>button('mark',x,'',i)).join('')+'</div></section>';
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
 room.dataset.world=String(s.id===87?1:Math.ceil(s.id/12));
 if(s.phase==='wait'){room.innerHTML=invitation();return;}
 if(s.mansion){
  if(s.mansion.ending)save('done-1',s.code);
  if(dos){dos.update(s.mansion);return;}
  room.innerHTML='<div class="top"><span class="eyebrow">Prólogo · Dos pantallas</span><span>Sala '+fmt(s.code)+'</span></div><section id="dos-game"></section>';
  dos=window.DosMundos.mount(document.getElementById('dos-game'),{state:s.mansion,role:s.role.toUpperCase(),act,preview:true});
  window.scrollTo?.(0,0);
  return;
 }
 const top='<div class="top"><span class="eyebrow">Pantalla '+s.role.toUpperCase()+' · '+esc(s.desk||'Resuelto')+'</span><span>Sala '+fmt(s.code)+'</span></div>';
 if(s.phase==='end'){
  save('done-'+s.id,s.code);
  const dest=s.id===87?'/prologos/':s.id<=12?'/valdemar/'+String(s.id).padStart(2,'0')+'/':'/#'+['','expedicion','umbravia','necropolis'][Math.floor((s.id-1)/12)]+'?lugar='+((s.id-1)%12+1)+'&amp;seccion=ficha';
  room.innerHTML=top+'<div class="lobby"><img alt="" src="'+s.art+'"><section><p class="eyebrow">Misterio resuelto entre los dos</p><h1>'+esc(s.title)+'</h1><p>'+esc(s.history.at(-1))+'</p><p class="letter">'+esc(s.end)+'</p><div class="row"><a class="primary" href="'+dest+'">'+(s.id===87?'Investigar otro caso':'Descubrir el caso completo')+'</a><a class="price-link" href="/suscripcion/">Ver el pase</a></div><a href="/pareja/?caso='+s.id+'">Crear otra sala</a></section></div>';return;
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
 let retry=true;
 try{
  const response=await fetch('/api/duo',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({op,key,id,code:state?.code,revision:state?.revision,...extra}),signal:AbortSignal.timeout(12000)});
  const s=await response.json();
  if(!response.ok){
   net.textContent=s.error||'No se ha podido abrir la sala.';
   if(response.status===404){if(state||op==='resume'||op==='sync'){save('until-'+(state?.id||id),'0');dos?.destroy();dos=null;state=null;retry=false;invite='';history.replaceState(null,'',location.pathname+location.search);lobby();}}
   return;
  }
  if(state&&s.revision===state.revision&&s.code===state.code&&(!s.mansion||dos)){quiet++;if(op==='solve'||net.textContent.startsWith('Reconectando'))net.textContent='';return s;}
  net.textContent='';
  if(!state){
   if(s.id===1)save('edition-1','3');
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
  const saved=queued;queued=null;
  if(saved&&state&&state.level===saved.level&&state.phase===saved.phase&&state.chosen==null){void send(saved.op,saved.extra);return;}
  if(retry&&state&&state.phase!=='end')timer=setTimeout(()=>send('sync'),document.hidden?18000:quiet>28?6000:2400);
 }
}
room.addEventListener('click',async e=>{
 if(state?.mansion)return;
 const b=e.target.closest('button[data-do]');if(!b)return;
 const op=b.dataset.do,n=Number(b.dataset.n),s=state;
 if(op==='create')return send('create');
 if(op==='resume')return send('sync',{code:read('recent-'+id)});
 if(op==='copy'){
  const link=document.getElementById('link');
  try{await navigator.clipboard.writeText(link.value);b.textContent='Enlace copiado';}catch{link.select();b.textContent='Seleccionado para copiar';}return;
 }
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
if(invite.length===10&&read('recent-'+id)===invite)send('sync',{code:invite});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state&&state.phase!=='end')send('sync');});
})();
