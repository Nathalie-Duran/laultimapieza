(() => {
  'use strict';
  const stories=globalThis.Prologos, {empty,move,solved,bag}=globalThis.Pruebas;
  const root=document.getElementById('stage');
  const worlds=['Código Valdemar','La ruta prohibida','El tercer jugador','La ira de Ra'];
  const tags=['Misterio','Aventuras','Terror psicológico','Antiguo Egipto'];
  const pad=n=>String(n).padStart(2,'0');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const query=new URLSearchParams(location.search);
  const game=stories.find(s=>s.id===Number(query.get('caso')));
  const world=game?Math.floor((game.id-1)/12):Math.max(0,Math.min(3,Number.parseInt(query.get('temporada'),10)-1||0));
  const key=id=>'lup:prologo:1:'+id;
  try{
    localStorage.removeItem(key(1));
    if(localStorage.getItem('lup:duo:edition-1')!=='3'){
      for(const field of ['recent-1','done-1','until-1'])localStorage.removeItem('lup:duo:'+field);
    }
  }catch{}
  if(game?.id===1){location.replace('/pareja/?caso=1');return;}
  if(root.dataset)root.dataset.world=String(world+1);
  function read(s){try{const n=Number(localStorage.getItem(key(s.id)));return Number.isInteger(n)&&n>=0&&n<=s.steps.length?n:0;}catch{return 0;}}
  function save(){try{localStorage.setItem(key(game.id),String(level));}catch{persistent=false;}}
  const entry=id=>'/pareja/?caso='+id;
  function progress(g){
    try{
      const latest=localStorage.getItem('lup:duo:recent-'+g.id);
      if(latest&&Number(localStorage.getItem('lup:duo:until-'+g.id))>Date.now()){
        return localStorage.getItem('lup:duo:done-'+g.id)===latest?'Resuelto en pareja':'Retomar la sala';
      }
    }catch{}
    return read(g)===g.steps.length?'Resuelto a solas':read(g)?'En curso a solas':'Prólogo '+pad((g.id-1)%12+1);
  }
  const shelf=idx=>'/prologos/?temporada='+(idx+1);
  const detail=id=>id<=12?'/valdemar/'+pad(id)+'/':'/#'+['','expedicion','umbravia','necropolis'][world]+'?lugar='+((id-1)%12+1)+'&amp;seccion=ficha';
  const btn=(act,label,other='',style='')=>'<button type="button" class="'+style+'" data-act="'+act+'" '+other+'>'+label+'</button>';
  if(!game){
    const group=stories.slice(world*12,world*12+12);
    root.innerHTML='<p class="eyebrow">48 prólogos gratuitos</p><h1>Elige una escena</h1><p>Cread una sala en dos dispositivos. La novia de Valdemar se juega entre dos. En los demás casos también puedes elegir jugar a solas. Cada prólogo es independiente de la partida completa.</p>'+
      '<nav class="seasons" aria-label="Temporadas">'+worlds.map((w,i)=>'<a href="'+shelf(i)+'" '+(world===i?'aria-current="page"':'')+'>'+w+'</a>').join('')+'</nav>'+
      '<section class="grid" aria-label="'+worlds[world]+'">'+group.map(g=>'<a href="'+entry(g.id)+'"><img alt="" loading="lazy" src="'+g.art+'"><span class="eyebrow">'+progress(g)+'</span><strong>'+esc(g.name)+'</strong></a>').join('')+'</section>';
    window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
    return;
  }
  document.title=game.name+' · Prólogo · La Última Pieza';
  let level=read(game), spot=-1, held='', puzzle=null, selection=[], notice='', hint=false, persistent=true, confirm=false;
  const done=()=>level===game.steps.length;
  const current=()=>game.steps[level];
  const ready=()=>!done() && current().at===spot && (current().use||'')===held;
  const renderSpot=(s,i)=>btn('spot',i+1,'data-n="'+i+'" aria-label="'+esc(s[0])+'" aria-pressed="'+(spot===i)+'" style="left:'+s[1]+'%;top:'+s[2]+'%"','spot');
  root.innerHTML='<div class="top"><a href="'+shelf(world)+'">Todos los prólogos</a><a class="primary" href="'+entry(game.id)+'">Jugar en dos pantallas</a><a href="'+detail(game.id)+'">Ficha del juego</a></div>'+
    '<p class="eyebrow">'+worlds[world]+' · Prólogo en solitario</p><h1>'+esc(game.name)+'</h1><p class="intro">'+esc(game.intro)+'</p>'+
    '<div class="board"><section aria-label="Explorar"><div class="scene"><img alt="Escenario de '+esc(game.name)+'" src="'+game.art+'">'+game.spots.map(renderSpot).join('')+'</div>'+
    '<div class="places">'+game.spots.map((s,i)=>btn('spot','<b>'+(i+1)+'</b> '+esc(s[0]),'data-n="'+i+'" aria-pressed="false"')).join('')+'</div>'+
    '<div id="bag"></div></section><section class="journal" aria-label="Cuaderno de investigación" tabindex="-1"></section></div>'+
    '<div class="info"><details><summary>Cómo jugar a solas o en pareja</summary><p>Examina los puntos de la imagen y lee el cuaderno. Si encuentras un objeto, selecciónalo en el inventario y toca el lugar donde quieras usarlo. Pulsa el objeto otra vez para soltarlo. Puedes volver sobre tus pasos sin perder hallazgos.</p><p>Para investigar juntos, elegid «Jugar en dos pantallas». Una persona crea la sala y la otra introduce el código en su dispositivo.</p></details><a href="/cinta-87.html">Jugar a La cinta 87</a></div>';
  const journal=root.querySelector('.journal');
  const invite=document.createElement('section');
  invite.className='invitation';
  invite.innerHTML='<div><h2>¿Y si lo investigáis juntos?</h2><p>En pareja, una pantalla tiene las notas y la otra los mandos. Compartid el código de la sala y contad en voz alta lo que veis.</p></div><a class="primary" href="'+entry(game.id)+'">Crear una sala</a>';
  root.append(invite);
  function enigma(p) {
    const labels={order:'Pulsa las opciones en orden. Repite una para quitarla.',pick:'Marca todas las que correspondan.',talk:'Elige una respuesta.',balance:'Combina los valores hasta alcanzar el objetivo.',dial:'Toca cada rueda para cambiarla.',route:'Traza el camino por lados. Pulsa un punto visitado para volver.'};
    let html='<h2>'+esc(current().verb)+'</h2><p>'+esc(p.q)+'</p><p class="note">'+labels[p.type]+'</p>';
    if(p.type==='route'){
      html+='<div class="route" style="--n:'+p.grid.length+'">'+p.grid.join('').split('').map((cell,i)=>{
        const order=selection.indexOf(i), name=cell==='S'?'Inicio':cell==='F'?'Meta':cell==='#'?'Obstáculo':order>=0?'Paso '+order:'Paso libre';
        return btn('choose',cell==='S'?'S':cell==='F'?'F':cell==='#'?'':order>=0?order:'·','data-n="'+i+'" aria-label="'+name+', fila '+(1+Math.floor(i/p.grid.length))+', columna '+(1+i%p.grid.length)+'" aria-pressed="'+(order>=0)+'" '+(cell==='#'?'disabled':''));}).join('')+'</div>';
    }else if(p.type==='dial'){
      html+='<div class="wheels">'+p.labels.map((label,i)=>btn('choose',esc(label)+'<strong>'+esc(p.options[selection[i]]??'—')+'</strong>','data-n="'+i+'"')).join('')+'</div>';
    }else{
      if(p.type==='balance')html+='<p class="meter">Total '+selection.reduce((n,i)=>n+p.weights[i],0)+' / '+p.target+'</p>';
      html+='<div class="options">'+p.options.map((option,i)=>{
        const pos=selection.indexOf(i), ordinal=p.type==='order'&&pos>=0?(pos+1)+' · ':'';
        return btn('choose',ordinal+esc(option)+(p.type==='balance'?' · '+p.weights[i]:''),'data-n="'+i+'" aria-pressed="'+(pos>=0)+'"');
      }).join('')+'</div>';
    }
    return html+'<div class="row">'+btn('verify',p.type==='talk'?'Responder':'Comprobar','','primary')+btn('reset','Limpiar')+btn('back','Examinar la escena','','text')+'</div>';
  }
  function continueStory(){
    const block=Math.floor(((game.id-1)%12)/4)+1;
    const when=game.id<=4
      ?'Este caso y otros tres forman parte del primer mes de Código Valdemar.'
      :'Este caso pertenece al bloque '+block+' de '+worlds[world]+'. El primer mes incluye los cuatro primeros casos de Código Valdemar.';
    return '<div class="after"><h3>¿Seguimos la pista?</h3><p>'+esc(when)+'</p>'+
      '<div class="row"><a class="primary" href="'+detail(game.id)+'">Descubrir el caso completo</a>'+
      '<a class="price-link" href="/suscripcion/">Ver precio y disponibilidad</a></div>'+
      '<a class="more" href="'+shelf(world)+'">Probar otro prólogo gratis</a></div>';
  }
  function render(focus=''){
    const items=bag(game,level);
    root.querySelectorAll('[data-act="spot"]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.n===spot)));
    root.querySelector('#bag').innerHTML='<span class="eyebrow">Inventario</span>'+(items.length?items.map((item,i)=>btn('hold',esc(item),'data-n="'+i+'" aria-pressed="'+(held===item)+'"')).join(''):'<span class="note">'+(done()?'Sin objetos pendientes':'Examina los puntos para recoger objetos.')+'</span>');
    let html='<div class="progress"><span>'+(done()?'Resuelto':'Exploración')+'</span><progress value="'+level+'" max="'+game.steps.length+'" aria-label="Progreso"></progress><span>'+level+' / '+game.steps.length+'</span></div>';
    if(done()) {
      html+='<h2>Fin del prólogo</h2><p>'+esc(game.steps.at(-1).result)+'</p><p>'+esc(game.end)+'</p>'+continueStory();
    }else if(puzzle)html+=enigma(puzzle);
    else{
      if(level)html+='<p class="outcome">'+esc(game.steps[level-1].result)+'</p>';
      if(spot<0)html+='<h2>'+(held?'¿Dónde lo usarías?':'Explora la escena')+'</h2><p>'+(held?'Tienes en la mano «'+esc(held)+'». Elige un punto para usarlo.':'Toca un punto de la imagen o elige su nombre para examinarlo.')+'</p>';
      else html+='<h2>'+esc(game.spots[spot][0])+'</h2><p>'+esc(game.spots[spot][3])+'</p>';
      if(ready())html+=btn('use',esc(current().verb),'','primary');
      else if(spot>=0 && held)html+='<p class="note">Aquí no encaja. Prueba en otro lugar o desmarca el objeto.</p>';
      else if(spot>=0 && current().at===spot && current().use)html+='<p class="note">Te falta utilizar un objeto del inventario.</p>';
    }
    html+='<div role="status" class="notice">'+esc(notice)+'</div>';
    if(!done())html+=btn('hint',hint?'Ocultar pista':'Pedir una pista','aria-expanded="'+hint+'"','text')+(hint?'<p class="hint">'+esc(current().hint)+'</p>':'');
    if(level)html+='<details><summary>Hallazgos anteriores</summary><ol>'+game.steps.slice(0,level).map(s=>'<li>'+esc(s.result)+'</li>').join('')+'</ol></details>';
    html+='<div class="save">'+(persistent?'Progreso local':'No se puede guardar en este navegador')+(level?btn('again',done()?'Volver a jugar':'Reiniciar','','text'):'')+'</div>';
    if(confirm)html+='<p>¿Empezar este prólogo desde cero?</p><div class="row">'+btn('cancel','Conservar progreso')+btn('restart','Empezar de nuevo')+'</div>';
    journal.innerHTML=html;
    if(focus==='journal'){journal.focus({preventScroll:true});if(window.innerWidth<=850)journal.scrollIntoView({block:'start'});}
    else if(focus==='scene'){const first=root.querySelector('.spot');first.focus({preventScroll:true});root.querySelector('.scene').scrollIntoView({block:'nearest'});}
    else if(focus)root.querySelector(focus)?.focus({preventScroll:true});
  }
  function advance(){
    const step=current();
    level++; save(); spot=-1; held=''; hint=false; puzzle=null;selection=[];
    notice=step.get?'Has recogido «'+step.get+'». Selecciónalo en el inventario para usarlo.':'';
  }
  root.addEventListener('click',e=>{
    const button=e.target.closest('button[data-act]');if(!button||button.disabled)return;
    const act=button.dataset.act, n=Number(button.dataset.n);
    let focus='journal';confirm=false;notice='';
    switch(act){
      case 'spot':
        if(done())return;
        spot=n; puzzle=null;
        if(window.innerWidth>850)focus='';
        break;
      case 'hold':
        if(done())return;
        puzzle=null;
        {const item=bag(game,level)[n];held=held===item?'':item;spot=-1;}
        focus='scene';break;
      case 'use':
        if(!ready())return;
        puzzle=current().puzzle;
        if(puzzle)selection=empty(puzzle);else advance();
        break;
      case 'choose':{
        if(!puzzle)return;
        const next=move(puzzle,selection,n);
        if(next===selection)notice='Solo puedes avanzar a una casilla libre que comparta un lado.';
        selection=next;
        focus='[data-act="choose"][data-n="'+n+'"]';break;
      }
      case 'verify':
        if(!puzzle)return;
        if(solved(puzzle,selection)){
          const reply=puzzle.replies?.[selection[0]];
          advance();if(reply)notice=reply+' '+notice;
        }else notice=puzzle.replies?.[selection[0]]||'Aún no encaja. Revisa las pistas y vuelve a intentarlo.';
        break;
      case 'reset':selection=empty(puzzle);break;
      case 'back':puzzle=null;focus='scene';break;
      case 'hint':hint=!hint;focus='[data-act="hint"]';break;
      case 'again':confirm=true;focus='[data-act="cancel"]';break;
      case 'cancel':break;
      case 'restart':level=0;held='';hint=false;puzzle=null;spot=-1;save();focus='scene';break;
      default:return;
    }
    render(focus);
  });
  render();
})();
