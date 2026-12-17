(() => {
  'use strict';
  const endpoint='/api/valdemar/mansion/arcade';
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const finalInfo={id:'parte',title:'El parte de la tormenta',description:'Cruza las seis fuentes para reconstruir qué sucedió aquella noche.'};
  const clues=[
    'Peón de ébano con un arañazo en la cabeza.', 'Llave de bronce con el ojo cuadrado.',
    'Luna de plata con dos perforaciones en el borde.', 'Luna lisa con un engaste de cobre.',
    'Rueda de caja de música con un diente roto.', 'Caballo negro sobre una peana de nogal.',
    'Tijeras de bordar con una pluma grabada.', 'Ancla de latón con una cuerda enrollada.',
    'Torre de ajedrez con una ventana roja.', 'Ancla pequeña cuyo cabo fue cortado al ras.',
    'Aguja de solapa en forma de flor.', 'Caballo de marfil con la peana rajada.'
  ];
  const fragments=[
    ['h','Retiré el papel azul y encajé la hebilla en el broche del cuaderno.'],
    ['z','Fue en el zaguán donde encontré un sobre intacto. Todavía tenía el lacre.'],
    ['b','Oí el chasquido del broche. Guardé el cuaderno en el escritorio.'],
    ['l','Al levantar el lacre descubrí una hebilla envuelta en papel azul.']
  ];
  const rooms=[
    ['estrella de seis puntas'],['luna creciente','luna llena',9],['torre de ajedrez'],
    ['trébol','pica',10],['reloj de pared'],['sobre cerrado'],
    ['corona'],['dos notas musicales'],['ancla','llave',11]
  ];
  const pipes=[[1],[1,2],[2],[],[0,1,3],[0,1],[1],[1,2],[]];
  const joints=[1,4,5,7],directions=['norte','este','sur','oeste'];
  function specimen(sheet,index){
    return `<span class="ma-specimen ma-specimen-${sheet}" aria-hidden="true" style="background-position:${index%4*100/3}% ${Math.floor(index/4)*50}%"></span>`;
  }
  const initial={
    archivo:()=>({words:['',''],offset:0}),
    relojero:()=>({teeth:[0,0,0]}),
    museo:()=>({items:[],examined:null}),
    cartas:()=>({order:[],message:''}),
    jardin:()=>({turns:[0,0,0,0]}),
    espejo:()=>({items:[]})
  };
  const attempt={
    archivo:s=>s.words, relojero:s=>s.teeth, museo:s=>s.items,
    cartas:s=>({order:s.order,message:s.message}), jardin:s=>s.turns, espejo:s=>s.items
  };
  function restoreBoard(id,saved){
    const board=initial[id]();
    if(!saved||typeof saved!=='object')return board;
    const shortText=value=>typeof value==='string'?value.slice(0,24):'';
    const inRange=(value,limit)=>Number.isInteger(value)&&value>=0&&value<limit;
    if(id==='archivo'){
      board.words=board.words.map((_,i)=>shortText(saved.words?.[i]));
      if(inRange(saved.offset,26))board.offset=saved.offset;
    }else if(id==='relojero'){
      board.teeth=board.teeth.map((_,i)=>[12,18,24,30,36].includes(saved.teeth?.[i])?saved.teeth[i]:0);
    }else if(id==='cartas'){
      if(Array.isArray(saved.order))board.order=[...new Set(saved.order.filter(key=>fragments.some(([id])=>key===id)))];
      board.message=shortText(saved.message);
    }else if(id==='jardin'){
      board.turns=board.turns.map((_,i)=>inRange(saved.turns?.[i],4)?saved.turns[i]:0);
    }else{
      const limit=id==='museo'?clues.length:rooms.length;
      if(Array.isArray(saved.items))board.items=[...new Set(saved.items.filter(index=>inRange(index,limit)))].slice(0,3);
      if(id==='museo'&&inRange(saved.examined,limit))board.examined=saved.examined;
    }
    return board;
  }
  function ready(id,s){
    if(id==='archivo')return s.words.every(word=>word.trim());
    if(id==='relojero')return s.teeth.every(Boolean);
    if(id==='cartas')return s.order.length===4&&Boolean(s.message.trim());
    return id==='jardin'||s.items.length===3;
  }
  function archive(s) {
    const guide=[...alphabet].map((letter,i)=>'<span><small>'+letter+'</small><b>'+alphabet[(i+s.offset)%26]+'</b></span>').join('');
    return `<p>La archivera avanzaba una letra por cada muesca del sello. La primera tira lleva tres muescas. La segunda lleva cinco. Recupera las palabras originales con su alfabeto de 26 letras.</p>
      <label>Desplazamiento del alfabeto <select data-field="offset">${Array.from({length:26},(_,i)=>'<option value="'+i+'"'+(s.offset===i?' selected':'')+'>'+i+'</option>').join('')}</select></label>
      <p class="ma-small">Arriba, letra original. Abajo, letra cifrada.</p><div class="ma-alphabet">${guide}</div>
      <div class="ma-columns">${['OXQD','SFHFW'].map((text,i)=>`<label class="ma-slip"><small>Sello ${i+1} · ${i?5:3} muescas</small><strong>${text}</strong>Palabra original <input maxlength="24" autocomplete="off" data-field="word${i}" value="${esc(s.words[i])}"></label>`).join('')}</div>`;
  }
  function clock(s) {
    return `<p>La rueda de entrada tiene 12 dientes. La rueda central gira una vez por cada dos vueltas de la entrada. Su piñón gira con ella y da tres vueltas por cada vuelta de la salida. El grabado de la platina indica que los dientes del piñón y de la rueda de salida suman 48.</p>
      <div class="ma-gears">${['Rueda central','Piñón central','Rueda de salida'].map((label,i)=>`<label><span class="ma-gear" aria-hidden="true" style="--tooth-step:${360/(s.teeth[i]||18)}deg"><b>${s.teeth[i]||'·'}</b></span>${label}<select data-field="gear${i}"><option value="0">Elige los dientes</option>${[12,18,24,30,36].map(v=>'<option value="'+v+'"'+(v===s.teeth[i]?' selected':'')+'>'+v+' dientes</option>').join('')}</select></label>`).join('')}</div><p class="ma-small">En dos ruedas engranadas, la rueda con más dientes gira más despacio.</p>`;
  }
  function museum(s) {
    const item=(_,i)=>`<button type="button" data-act="look" data-value="${i}" aria-label="Examinar vitrina ${i+1}${s.items.includes(i)?', marcada':''}" class="ma-object ${s.items.includes(i)?'ma-selected':''}">${specimen('museo',i)}<small>Vitrina ${i+1}${s.items.includes(i)?' · marcada':''}</small></button>`;
    const i=s.examined;
    return `<p>El inventario pide una luna de plata con dos perforaciones, un ancla sin cabo y un caballo blanco con la peana rajada. Examina las vitrinas y marca las tres piezas de la lista.</p>
      <div class="ma-vitrines">${clues.map(item).join('')}</div>
      <div class="ma-inspect" aria-live="polite">${i===null?'Elige una vitrina para examinar la pieza.':`${specimen('museo',i)}<div><strong>Vitrina ${i+1}</strong><p>${clues[i]}</p> <button data-act="mark" type="button">${s.items.includes(i)?'Quitar marca':'Marcar pieza'}</button></div>`}</div><p class="ma-small">Piezas marcadas · ${s.items.length} de 3</p>`;
  }
  function letters(s) {
    return `<p>Los cuatro fragmentos son de la misma carta. Sigue el recorrido de los objetos para ordenar lo que hizo Ada. En el margen dejó una indicación manuscrita.</p>
      <blockquote>«Cuando vuelva a leerse mi relato, quédate con la primera letra de cada fragmento».</blockquote>
      <div class="ma-fragments">${fragments.map(([key,text])=>`<button type="button" data-act="letter" data-value="${key}" ${s.order.includes(key)?'disabled':''}>${text}</button>`).join('')}</div>
      <ol class="ma-letter-order">${s.order.map(key=>'<li>'+fragments.find(f=>f[0]===key)[1]+'</li>').join('')}</ol>
      <button type="button" data-act="undo" ${s.order.length?'':'disabled'}>Retirar el último fragmento</button>
      <label>Mensaje secreto <input data-field="message" maxlength="24" autocomplete="off" value="${esc(s.message)}"></label>`;
  }
  function garden(s) {
    const fixed={0:'Aljibe, salida este',2:'Rosal, toma sur',3:'Sendero de grava',6:'Lirios, toma este',8:'Sendero de grava'};
    const connection=ends=>`<span class="ma-pipe" aria-hidden="true">${ends.map(d=>'<i class="ma-arm ma-arm-'+d+'"></i>').join('')}${ends.length?'<i class="ma-pipe-hub"></i>':''}</span>`;
    return `<p>Gira las acequias para llevar el agua del aljibe al rosal y a los lirios. Cada boca de una acequia debe encajar con la boca de su vecina. El norte queda arriba.</p><div class="ma-garden">${pipes.map((ends,i)=>{
      const j=joints.indexOf(i);
      if(j===-1) return `<div class="ma-fixed" data-bed="${i}">${connection(ends)}<small>${fixed[i]}</small></div>`;
      const turned=ends.map(end=>(end+s.turns[j])%4).sort(), labels=turned.map(d=>directions[d]).join(', ');
      return `<button data-act="turn" data-value="${j}" type="button" aria-label="Girar acequia ${j+1}. Bocas al ${labels}">${connection(turned)}<small>${labels}</small></button>`;
    }).join('')}</div>`;
  }
  function mirror(s) {
    const pane=(reflected)=>`<div><h4>${reflected?'Reflejo':'Salón'}</h4><div class="ma-pane ${reflected?'ma-reflected':''}">${rooms.map(([desc,otherDesc,otherIndex],i)=>{
      const selected=s.items.includes(i), name=(reflected&&otherDesc)||desc, image=reflected&&otherDesc?otherIndex:i;
      return `<button type="button" data-act="difference" data-value="${i}" aria-pressed="${selected}" aria-label="${reflected?'Reflejo':'Salón'}, ${name}" class="${selected?'ma-selected':''}">${specimen('espejo',image)}<small>${name}</small></button>`;
    }).join('')}</div></div>`;
    return `<p>El espejo invierte las posiciones como corresponde, pero tres objetos cambian de identidad. Marca esas tres parejas en cualquiera de los dos lados.</p><div class="ma-mirror">${pane(false)}${pane(true)}</div><p class="ma-small">Diferencias marcadas · ${s.items.length} de 3</p>`;
  }
  const screens={archivo:archive,relojero:clock,museo:museum,cartas:letters,jardin:garden,espejo:mirror};
  const checks={archivo:'Descifrar los sellos',relojero:'Poner el reloj en marcha',museo:'Cotejar el inventario',cartas:'Leer la carta',jardin:'Abrir la compuerta',espejo:'Comprobar el reflejo'};
  const feedback={
    archivo:'Uno de los sellos sigue cerrado. Busca la letra cifrada en la fila inferior con el desplazamiento de su tira.',
    relojero:'El reloj pierde el compás. Comprueba las dos relaciones de giro y la suma de dientes de la última pareja.',
    museo:'El inventario sigue incompleto. Revisa los detalles de las tres piezas marcadas.',
    cartas:'Ada aún no reconoce la carta. Revisa la sucesión de objetos y las iniciales de sus frases.',
    jardin:'Queda una boca sin conectar o un bancal seco. Recorre las acequias desde el aljibe.',
    espejo:'El reflejo sigue siendo extraño. Compara cada objeto con el de la columna opuesta.'
  };
  const stationDetails={
    archivo:{kind:'Criptografía',text:'Sobre el escritorio hay dos tiras selladas. Gira el alfabeto de la archivera y anota las palabras que aparecen bajo cada sello.'},
    relojero:{kind:'Lógica mecánica',text:'El reloj se ha detenido con tres piezas fuera de su sitio. Lee las proporciones que grabó el relojero y reconstruye el mecanismo.'},
    museo:{kind:'Observación',text:'La conservadora necesita cerrar el inventario. Acércate a las vitrinas, examina cada objeto y marca las piezas que describen sus notas.'},
    cartas:{kind:'Deducción narrativa',text:'Ada ha dejado una carta en pedazos. Sigue los objetos que pasan de un fragmento a otro para recuperar el relato y leer su mensaje.'},
    jardin:{kind:'Orientación espacial',text:'El agua espera en el aljibe. Examina las bocas de las acequias y gira los tramos móviles hasta que el riego alcance los dos bancales.'},
    espejo:{kind:'Percepción visual',text:'El salón y su reflejo se parecen a primera vista. Compara ambos lados del cristal y señala los objetos que el espejo ha cambiado.'}
  };

  class MansionArcade extends HTMLElement {
    heading(title){
      const dedicated=Boolean(this.closest('.reto-sala')),tag=dedicated?'h1':'h2';
      return '<'+tag+' tabindex="-1">'+esc(title||'La sala de juegos de Ada')+'</'+tag+'>';
    }
    connectedCallback() {
      if(this.bound){if(this.needsRemount&&this.games){this.needsRemount=false;this.show();}return;}
      this.bound=true;
      this.states={};
      this.addEventListener('click',event=>this.clickControl(event));
      this.addEventListener('input',event=>this.inputControl(event));
      this.load();
    }
    disconnectedCallback(){
      if(this.closeWorkshop){this.closeWorkshop();this.closeWorkshop=null;this.needsRemount=true;}
    }
    async load() {
      this.closeWorkshop?.();this.closeWorkshop=null;
      const generation=this.generation=(this.generation||0)+1;
      this.states={};this.coop=null;this.coopControl=null;this.busy=false;this.findings=new Map();this.finale={...finalInfo};
      this.current=undefined;this.player=null;this.notice='';
      this.innerHTML='<section class="ma-panel">'+this.heading()+'<p role="status">Abriendo la sala de juegos…</p></section>';
      try {
        const signed=window.GameAccountBridge?.isSignedIn()===true;
        this.signed=signed;
        this.preview=!signed;
        if(signed){
          try {
            const response=await window.GameAccountBridge.request(endpoint);
            if(this.generation!==generation)return;
            this.games=response.games;this.coop=response.coop??null;this.player=window.GameAccountBridge.playerId?.();
            Object.assign(this.finale,response.finale);
            for(const item of response.findings||[])this.findings.set(item.id,item.note);
          }catch(error){if(this.generation!==generation)return;if(error.status!==403 && error.status!==402)throw error;this.preview=true;}
        }
        if(this.preview){
          const catalog=(await import('./mansion-arcade-catalog.js')).mansionArcadeCatalog;
          if(this.generation!==generation)return;
          this.games=catalog;
        }
        this.show();
      } catch(error) {
        if(this.generation!==generation)return;
        this.innerHTML='<section class="ma-panel">'+this.heading()+'<p role="status">'+esc(error.message)+'</p><button type="button" data-act="retry">Volver a consultar</button></section>';
      }
    }
    draftKey(id){return this.player?'lup.sala.v1.'+encodeURIComponent(this.player)+'.1.'+id:null;}
    draft(id){
      const key=this.draftKey(id);let saved;
      try{if(key)saved=JSON.parse(sessionStorage.getItem(key));}catch{}
      return restoreBoard(id,saved);
    }
    saveDraft(id,clear=false){
      const key=this.draftKey(id);if(!key)return;
      try{if(clear)sessionStorage.removeItem(key);else sessionStorage.setItem(key,JSON.stringify(this.states[id]));}catch{}
    }
    setScore(id,score){
      if(!score)return;
      const game=id==='parte'?this.finale:this.games.find(item=>item.id===id);
      if(!game)return;
      game.score=score;
      if(this.current!==id)return;
      const card=window.MesaDeJuego?.trialScore?.(score);
      if(card)this.querySelector('[data-room-trial-score]')?.replaceChildren(card);
    }
    canOpenPart(){
      return !this.preview&&this.games.filter(g=>g.solved===true).length===6&&this.finale?.available!==false;
    }
    focusControl(act,value) {
      const target=[...this.querySelectorAll('[data-act]')].find(el=>el.dataset.act===act && (value===undefined||el.dataset.value===String(value)));
      target?.focus();
    }
    lobby(back){
      const solved=this.games.filter(g=>g.solved===true);
      const progress=this.preview?'':`<section class="ma87-progress" aria-label="Tu progreso en la sala"><strong>${solved.length} de ${this.games.length} estaciones resueltas</strong><progress aria-label="Estaciones resueltas" max="${this.games.length}" value="${solved.length}"></progress></section>`;
      const tiles=this.games.map(g=>{
        const detail=window.AdaWorkshop?.entries[g.id]||stationDetails[g.id],shared=this.coop?.workshops?.[g.id]||this.coop?.stations?.[g.id];
        return `<button type="button" class="ma87-station" data-act="detail" data-value="${esc(g.id)}" aria-haspopup="dialog"><img loading="lazy" alt="" src="/sala-${esc(g.id)}.webp"><span><small>${esc(detail.kind)}</small><strong>${esc(g.title)}</strong>${shared?.partnerJoined&&!shared.joined&&shared.phase!=='solved'?'<small>Tu pareja te espera</small>':g.solved?'<small>Hallazgo registrado</small>':''}</span></button>`;
      }).join('');
      const explore=this.shared?'':'<button type="button" data-act="stations">Explorar las estaciones</button>';
      const pages=this.games.filter(g=>this.findings?.has(g.id)).map(g=>'<dt>'+esc(g.title)+'</dt><dd>'+esc(this.findings.get(g.id))+'</dd>').join('');
      const notebook=pages?'<details class="ada-notebook"><summary>Consultar los hallazgos</summary><dl>'+pages+'</dl></details>':'';
      const done=this.finale?.solved,eligible=this.canOpenPart();
      const reward=this.finale?.alreadyRewarded?'Tu cuenta ya recibió la recompensa de esta sala.':'La llave de la sala se gana al resolver el parte.';
      const closure='<section class="ada-final-card"><div><h3>El parte de la tormenta</h3><p>'+(!eligible?'Reúne los seis hallazgos. Después podrás cotejar los testimonios y reconstruir lo sucedido.':done?'Has reconstruido lo que ocurrió durante el apagón.':'Tienes los seis hallazgos. Ya puedes cotejar los testimonios.')+'</p><p>'+reward+'</p></div><button type="button" data-act="parte"'+(eligible?'':' disabled')+'>'+(done?'Volver al desenlace':'Reconstruir el parte')+'</button></section>';
      return `<section class="ma87-lobby"><header class="ma87-hero"><img class="ma87-scene" src="/sala-de-ada.webp" alt=""><div class="ma87-intro"><p>Casa de Ada · Los que cobraron mi muerte</p>${this.heading()}<p>Alguien arrancó del libro de guardia la página de la tormenta. Quedan seis mesas tal como las dejó Ada. Elige por dónde empezar. Cada hallazgo recupera una parte de aquella noche.</p>${explore}</div></header>${this.shared?'<div data-ma-mesa></div>':''}${progress}${notebook}<section class="ma87-section"><h2 tabindex="-1" data-stations>Las seis estaciones</h2><div class="ma87-stations">${tiles}</div></section>${closure}${back}</section>`;
    }
    showDetail(id){
      const game=this.games.find(g=>g.id===id);
      if(!game||!stationDetails[id]||this.querySelector('dialog[open]'))return;
      const detail=window.AdaWorkshop?.entries[id]||stationDetails[id],dialog=document.createElement('dialog');
      dialog.className='ma87-detail';
      dialog.setAttribute('aria-label',game.title);
      const access=this.preview?`<p class="ma87-access">${this.signed?'Tu cuenta necesita acceso al primer caso de Los que cobraron mi muerte para jugar.':'Puedes jugar con el pase desde el primer caso de Los que cobraron mi muerte.'}</p>`:'';
      const action=this.preview?`<a href="/#planes" class="ma87-primary">Ver el pase</a>${this.signed?'':'<button type="button" data-act="detail-login" data-action="auth-login">Entrar con mi cuenta</button>'}`:
        `<button type="button" class="ma87-primary" data-act="open" data-value="${esc(id)}">${game.solved?'Volver a jugar':'Jugar a esta estación'}</button>`;
      dialog.innerHTML=`<img src="/sala-${esc(id)}.webp" alt=""><div class="ma87-detail-copy"><small>${esc(detail.kind)}</small><h2 tabindex="-1">${esc(game.title)}</h2><p>${esc(detail.text)}</p><p>${game.solved?'Hallazgo registrado.':'Al resolverla se guarda un hallazgo en el cuaderno.'}</p>${access}<div class="ma87-actions">${action}<button type="button" data-act="close-detail">Volver a la sala</button></div></div>`;
      this.append(dialog);
      dialog.addEventListener('close',()=>{
        dialog.remove();
        if(!this.current&&dialog.dataset.restoreFocus!=='no')this.focusControl('detail',id);
      },{once:true});
      dialog.addEventListener('click',event=>{
        if(event.target!==dialog)return;
        const r=dialog.getBoundingClientRect();
        if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
      });
      dialog.showModal();
      dialog.querySelector('h2')?.focus();
    }
    show(focusTitle=false) {
      this.closeWorkshop?.();this.closeWorkshop=null;
      const isFinal=this.current==='parte';
      const game=isFinal?this.finale:this.games.find(g=>g.id===this.current);
      const workshop=game&&this.legacyRoom!==game.id&&window.AdaStations?.[game.id]&&window.AdaWorkshop;
      const detail=game&&(workshop?.entries?.[game.id]||stationDetails[game.id]||{kind:'Desenlace',text:finalInfo.description});
      if(!this.shared&&window.MesaDeJuego){
        this.mesaHost=document.createElement('div');
        this.shared=window.MesaDeJuego.mount(this.mesaHost,{family:'sala'});
      }
      const back=this.hasAttribute('embedded')?'<button type="button" class="ma-back" data-act="return">Volver a la aventura</button>':'';
      if(!game) {
        this.innerHTML=this.lobby(back);
      } else {
        this.innerHTML=`<section class="ma-panel ma87-panel" data-station="${esc(game.id)}"><header class="reto-cabecera"><img class="reto-foto" src="${isFinal?'/sala-de-ada.webp':'/sala-'+esc(game.id)+'.webp'}" width="768" height="512" alt="" decoding="async"><div class="reto-cabecera-copy"><p class="reto-procedencia">Sala de Ada · ${esc(detail.kind)}</p>${this.heading(game.title)}</div></header>${this.shared?'<div data-ma-mesa></div>':''}
          <div data-room-trial-score></div>${workshop?'<div data-ada-workshop></div>':isFinal?'<p role="status">Vuelve a abrir la sala para cargar el parte.</p>':screens[game.id](this.states[game.id])}<div class="ma-actions ma87-actions">${workshop||isFinal?'':'<button type="button" class="ma-check" data-act="check" '+(this.busy?'disabled':'')+'>'+checks[game.id]+'</button>'}
          ${this.shared?'':'<button type="button" data-act="back">Sala de minijuegos</button>'}${back}</div><p data-ma-feedback role="status" aria-live="polite">${esc(this.notice)}</p></section>`;
      }
      if(this.shared){
        this.querySelector('[data-ma-mesa]').append(this.mesaHost);
        const goToStations={label:'Explorar las estaciones',run:()=>this.querySelector('[data-stations]')?.focus()};
        const leave={id:'sala',label:'Volver a las estaciones',run:()=>this.backToStations()};
        const complete=game&&this.states[game.id]?.complete;
        this.shared.update({title:game?.title||'La sala de juegos de Ada',
          progress:game?(isFinal?(game.solved?'Parte reconstruido':'Deducción final'):game.solved?'Hallazgo registrado':'Estación de investigación'):'',
          objective:game?.description||'',help:{context:'sala',text:game?detail.text:'Cada estación es un juego independiente. Abre su ficha para ver en qué consiste.',
            steps:game?['Examina el material de la mesa.','Manipula los objetos y comprueba tu propuesta.','Puedes volver a las estaciones al terminar.']:[]},
          tools:game&&!complete?[leave]:[],next:!game?goToStations:complete?leave:null});
      }
      if(game)this.setScore(game.id,game.score);
      if(workshop){
        this.closeWorkshop=workshop.mount(this.querySelector('[data-ada-workshop]'),{id:game.id,pair:this.coop,player:this.player,
          resumePair:isFinal&&Boolean(this.coop?.workshops?.parte),
          update:(reply,scoreOnly)=>{
            const wasSolved=game.solved;
            if(reply.score)this.setScore(game.id,reply.score);
            if(reply.finale)Object.assign(this.finale,reply.finale);
            if(scoreOnly)return;
            game.solved=true;
            if(!isFinal&&reply.workshop.ending)this.findings.set(game.id,reply.workshop.ending);
            if(!isFinal&&!reply.finale&&!wasSolved)this.refreshFindings();
            if(isFinal&&(reply.awarded||!wasSolved&&reply.workshop.mode==='duo'))this.dispatchEvent(new CustomEvent('mansion-arcade-reward',{bubbles:true,detail:{awarded:reply.awarded||0}}));
          }});
      }else if(game&&!isFinal&&window.EstacionCompartida){
        const slot=document.createElement('div');this.querySelector('.reto-cabecera').after(slot);
        window.EstacionCompartida.mount(slot,{room:this,id:game.id,endpoint,score:game.score,onScore:score=>this.setScore(game.id,score),
          onSolved:()=>{game.solved=true;this.states[game.id].complete=true;this.saveDraft(game.id,true);this.notice='Habéis resuelto la estación. El hallazgo cuenta para el parte de la tormenta.';this.show();this.refreshFindings();},
          onReplay:()=>{this.states[game.id]=initial[game.id]();this.saveDraft(game.id,true);this.notice='';this.show();}
        });
      }
      if(focusTitle)this.querySelector('h1,h2')?.focus();
    }
    async refreshFindings(){
      const generation=this.generation;
      try{
        const state=await window.GameAccountBridge.request(endpoint);
        if(generation!==this.generation)return;
        for(const note of state.findings||[])this.findings.set(note.id,note.note);
        if(state.finale)Object.assign(this.finale,state.finale);
        if(!this.current)this.show();
      }catch{}
    }
    backToStations(){const old=this.current;this.current=null;this.show();if(old==='parte')this.focusControl('parte');else this.focusControl('detail',old);}
    inputControl(event) {
      const field=event.target.dataset.field, state=this.states[this.current];
      if(!state || !field)return;
      const value=event.target.value;
      if(field.startsWith('word'))state.words[Number(field.slice(-1))]=value;
      else if(field==='message')state.message=value;
      else {
        if(field==='offset')state.offset=Number(value);
        else if(field.startsWith('gear'))state.teeth[Number(field.slice(-1))]=Number(value);
        this.notice='';
        this.show();
        this.querySelector('[data-field="'+field+'"]')?.focus();
      }
      this.saveDraft(this.current);
    }
    async check() {
      if(this.busy)return;
      const id=this.current,generation=this.generation;
      if(!ready(id,this.states[id])){
        this.notice='Completa tu propuesta antes de comprobarla.';
        this.querySelector('[data-ma-feedback]').textContent=this.notice;return;
      }
      this.busy=true;
      const control=this.querySelector('[data-act="check"]');
      control.disabled=true;
      const status=this.querySelector('[data-ma-feedback]');
      status.textContent='Comprobando…';
      try {
        const proposal=attempt[id](this.states[id]);
        const result=await (this.coopControl?this.coopControl.solve(proposal):window.GameAccountBridge.request(endpoint,{id,attempt:proposal},'POST'));
        if(this.generation!==generation)return;
        this.setScore(id,result.score);
        if(result.correct){
          this.games.find(g=>g.id===id).solved=true;
          this.states[id].complete=true;
          this.saveDraft(id,true);
          if(result.finale)Object.assign(this.finale,result.finale);
          if(result.findings)for(const note of result.findings)this.findings.set(note.id,note.note);
          else this.refreshFindings();
        }
        if(this.current===id){
          const message=result.correct?'Hallazgo registrado para reconstruir el parte de la tormenta.':feedback[id];
          const receipt=this.coopControl?.mine?'':window.MesaDeJuego?.trialFeedback?.(result.score,result.correct);
          this.notice=[message,receipt].filter(Boolean).join(' ');
        }
      } catch(error) { if(this.generation===generation&&this.current===id)this.notice=error.message; }
      finally {
        if(this.generation===generation){
          this.busy=false;
          if(this.current===id){this.show();this.focusControl('check');}
          else if(this.current){const other=this.querySelector('[data-act="check"]');if(other)other.disabled=false;}
        }
      }
    }
    clickControl(event) {
      const btn=event.target.closest('button[data-act]');
      if(!btn || !this.contains(btn) || btn.disabled)return;
      const {act,value}=btn.dataset, state=this.states[this.current];
      if(act==='stations'){this.querySelector('[data-stations]')?.focus();return;}
      if(act==='detail'){this.showDetail(value);return;}
      if(act==='parte'){
        if(!this.canOpenPart())return;
        this.current='parte';this.legacyRoom=null;this.notice='';this.show(true);return;
      }
      if(act==='close-detail'||act==='detail-login'){
        const dialog=this.querySelector('dialog[open]');
        if(dialog){if(act==='detail-login')dialog.dataset.restoreFocus='no';dialog.close();}
        return;
      }
      if(act==='retry'){this.load();return;}
      if(act==='return'){
        const panel=this.closest('details');
        if(panel){panel.open=false;panel.querySelector('summary')?.focus();}
        this.dispatchEvent(new CustomEvent('mansion-arcade-close',{bubbles:true}));
        return;
      }
      if(act==='open'){
        if(this.preview||!this.games.some(game=>game.id===value)||!Object.hasOwn(initial,value))return;
        this.querySelector('dialog[open]')?.close?.();
        this.current=value;
        const oldRound=this.coop?.stations?.[value];
        let oldDraft;
        try{const key=this.draftKey(value);if(key)oldDraft=sessionStorage.getItem(key);}catch{}
        this.legacyRoom=oldDraft||oldRound?.joined&&oldRound.phase!=='solved'?value:null;
        if(!this.states[value] || this.states[value].complete)this.states[value]=this.draft(value);
        this.notice='';this.show(true);return;
      }
      if(act==='back'){this.backToStations();return;}
      if(act==='check'){this.check();return;}
      this.notice='';
      if(act==='look')state.examined=Number(value);
      if(act==='mark'||act==='difference'){
        const i=act==='mark'?state.examined:Number(value);
        if(state.items.includes(i))state.items=state.items.filter(n=>n!==i);
        else if(state.items.length<3)state.items.push(i);
        else this.notice='Ya hay tres marcas. Quita una para cambiar tu selección.';
      }
      if(act==='letter' && !state.order.includes(value))state.order.push(value);
      if(act==='undo')state.order.pop();
      if(act==='turn')state.turns[Number(value)]=(state.turns[Number(value)]+1)%4;
      this.saveDraft(this.current);
      this.show();
      if(act==='look')this.focusControl('mark');
      else if(act==='mark')this.focusControl('look',state.examined);
      else if(act==='letter')this.querySelector('[data-act="letter"]:not(:disabled),[data-act="undo"]')?.focus();
      else if(act==='difference' && btn.closest('.ma-reflected'))this.querySelector('.ma-reflected [data-value="'+value+'"]')?.focus();
      else this.focusControl(act,value);
    }
  }
  if(!customElements.get('mansion-arcade'))customElements.define('mansion-arcade',MansionArcade);
})();
