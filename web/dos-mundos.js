// The studio and the original estate are separate server projections.
(()=>{
  'use strict';
  const esc=s=>String(s??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]));
  const names={A:'Plató de televisión',B:'Finca de Valdemar'};
  const pad=n=>String(n).padStart(2,'0');
  const label={piano:'Teclado',cielo:'Mapa de luces',ruta:'Plano de recorrido',orden:'Mesa de montaje',peso:'Balanza',discos:'Orientación',pulso:'Transmisor',diales:'Panel de ajuste'};
  const moves=()=>document.documentElement.dataset.fxMotion!=='off'&&!document.documentElement.classList.contains('lup-still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn=(id,text,c='')=>'<button type="button" class="nv-btn '+c+'" data-nv="'+id+'">'+esc(text)+'</button>';
  function mount(host,{state,role,act,preview=false}){
    let s=state,who=role==='solo'?'A':role,stage=s.stage,desk,root,dead=false,working=false,cinema,gear,turn=0;
    let selected=[],full=false,vote=null,mark=0,previewTimer,balance=s.balance,token=0;
    const solo=role==='solo';
    const local={};
    const q=sel=>root.querySelector(sel);
    const all=sel=>[...root.querySelectorAll(sel)];
    const other=()=>who==='A'?'B':'A';
    const here=()=>stage?.ready.includes(who);
    const note=text=>{const el=q('.nv-note');if(el)el.textContent=text;};
    function clear(){
      clearTimeout(previewTimer);cinema?.destroy();gear?.destroy();gear=cinema=null;
      host.querySelectorAll('audio').forEach(x=>x.pause());
    }
    function recovered(){
      if(preview||(!s.ending&&s.current<14))return '';
      return '<div class="nv-frame"><img src="/valdemar-corte-04.jpg" alt="Vera celebra el sorteo ante el televisor del bar. León aparece en el espejo."><span>CAM 02 &nbsp; 13 JUN 99 &nbsp; 00:04:09</span></div>';
    }
    function journal(){
      return s.history.length?'<details class="nv-journal"><summary>Cuaderno de rodaje · '+s.history.length+'</summary>'+
        s.history.map((h,i)=>'<div><b>'+pad(i+1)+' · '+esc(h.title)+'</b><p>'+esc(h.result)+'</p></div>').join('')+'</details>':'';
    }
    function hintBox(){
      if(preview)return '<details class="nv-help"><summary>Necesito una pista</summary><p>'+esc(desk.hint)+'</p></details>';
      return '<details class="nv-help"><summary>Ayuda de realización · '+esc(balance??0)+' llaves</summary><div class="nv-hints"></div></details>';
    }
    function refreshHints(){
      const el=q('.nv-hints');
      if(!el)return;
      q('.nv-help summary').textContent='Ayuda de realización · '+(balance??0)+' llaves';
      el.innerHTML=(stage.hintOptions||[]).map(h=>{
        const title={open:'Exploración',second:'Orientación',solution:'Solución de tu mesa'}[h.op];
        return h.text?'<p><b>'+title+'</b> · '+esc(h.text)+'</p>':btn('hint-'+h.op,title+' · '+h.cost+(h.cost===1?' llave':' llaves'));
      }).join('');
    }
    const namesOf=(el,i)=>'<button type="button" data-nv="spot-'+i+'" aria-label="Examinar '+esc(el[0])+'" class="nv-pin" style="left:'+el[1]+'%;top:'+el[2]+'%"><span></span></button>';
    function render(){
      clear();turn++;selected=[];full=false;vote=null;
      host.innerHTML='<div class="nv-game" data-role="'+who+'"></div>';root=host.firstElementChild;
      if(s.ending){
        root.innerHTML='<section class="nv-finale">'+(recovered()||'<div><img src="/novia-valdemar.jpg" alt="Vera con la cinta roja, junto al piano de Tomás"></div>')+'<article><span class="nv-kicker">'+
        (preview?'Fin del prólogo':'Fin de la emisión')+' · La novia de Valdemar</span><h2 tabindex="-1">'+esc(s.ending.title)+'</h2><p>'+esc(s.history.at(-1)?.result)+'</p><p>'+esc(s.ending.text)+'</p><p class="nv-quote">'+esc(s.ending.last)+'</p><div class="nv-list">'+
        (preview?'<a class="nv-btn nv-go" href="/valdemar/01/">Descubrir el caso completo</a><a class="nv-btn" href="/pareja/?caso=1">Otra sala</a>':'<a class="nv-btn nv-go" href="/valdemar/02/">Ver Hotel Medianoche</a><a class="nv-btn" href="/#archivo">Mis partidas</a>')+'</div></article></section>'+journal();
        q('h2').focus({preventScroll:true});return;
      }
      stage=s.stage;desk=stage.desks[who];const last=s.history.at(-1);
      mark=here()?2:local[s.current+who]??0;
      const chapter=preview?'Prólogo':s.current<=5?'I · El último ferry':s.current<=10?'II · Las dos lunas':'III · Fuera de antena';
      root.innerHTML='<div class="nv-line"><span class="nv-kicker">'+esc(chapter)+' &nbsp; '+pad(s.current)+' / '+pad(s.total)+'</span><span class="nv-state" role="status"></span>'+
        (solo?btn('swap','Cambiar a '+names[other()]):'')+'</div>'+
        '<div class="nv-progress"><i style="width:'+100*(s.current/s.total)+'%"></i></div>'+
        '<div class="nv-title"><h2 tabindex="-1">'+esc(stage.title)+'</h2><span class="nv-location">'+who+' · '+names[who]+'</span></div>'+
        (last?'<details class="nv-cut" open><summary>Lo que acabáis de descubrir</summary><p>'+esc(last.result)+'</p></details>':'')+
        (s.current===14?'<details class="nv-tape" open><summary>Ampliación de la toma de Lola · Detenerse en el espejo</summary>'+recovered()+'</details>':'')+
        '<div class="nv-grid"><div class="nv-left"><div class="nv-shot"><img draggable="false" src="'+esc(desk.art)+'" alt="'+esc(names[who]+'. '+desk.from[0]+' y '+desk.to[0])+ '">'+
          [desk.from,desk.to].map(namesOf).join('')+'<span class="nv-rec" aria-hidden="true">● &nbsp; CAM '+who+'</span></div>'+
          '<div class="nv-list nv-tools">'+[desk.from,desk.to].map((p,i)=>btn('spot-'+i,p[0])).join('')+
          (desk.negative?btn('invert','Ver negativo'):'')+'</div><div class="nv-pocket"></div>'+
          '<section class="nv-discovery" hidden></section></div>'+
          '<div class="nv-right"><p class="nv-brief">'+esc(stage.brief)+'</p><div class="nv-quest"></div><p class="nv-note" aria-live="polite"></p>'+
          '<div class="nv-work" hidden><span class="nv-kicker">'+esc(label[desk.device.type])+'</span><p>'+esc(desk.task)+'</p><div class="nv-pad"></div>'+
          (stage.vote?'<fieldset class="nv-vote"><legend>¿Dais a conocer también la voz del novio?</legend><p>Solo emitiremos los nueve segundos si ambos dais permiso. En cualquier caso, el original queda bajo custodia.</p>'+btn('vote-yes','Emitir su voz')+btn('vote-no','Reservarla')+'</fieldset>':'')+
          btn('send',stage.parcel?(who==='A'?'Enviar la cápsula':'Preparar el retorno'):stage.vote?'Confirmar mi decisión':'Confirmar mi parte','nv-go nv-commit')+'</div>'+
          '<div class="nv-pending" hidden></div>'+hintBox()+'</div></div>'+journal();
      cinema=window.DosCine(q('.nv-shot'),{art:desk.art,role:who,fx:stage.fx});
      refreshHints();explore();status();
    }
    function runLights(){
      const groups=all('.nv-lamp');
      const seq=[];
      groups.forEach((g,i)=>{
        const n=desk.flash[i];g.innerHTML='';
        for(let k=0;k<n;k++){
          const dot=document.createElement('i');g.append(dot);seq.push(dot);
        }
        seq.push(null);
      });
      if(!moves())return;
      
      seq.forEach((v,i)=>{if(v)v.animate([{opacity:.15},{opacity:.2,offset:.06},{opacity:1,boxShadow:'0 0 16px #ffcd72',offset:.65},{opacity:1}],{delay:240*i,duration:280,fill:'backwards'});});
      
    }
    function explore(){
      const item=q('.nv-pocket'),found=q('.nv-discovery');
      q('.nv-quest').innerHTML=mark===0?'<span class="nv-kicker">Explorar</span><p>Examina los dos puntos de luz. Busca un objeto que puedas usar en el otro punto.</p>':
        mark===1?'<span class="nv-kicker">Objeto en la mano</span><p>Has encontrado <b>'+esc(desk.item)+'</b>. Toca el lugar donde puedes usarlo.</p>':'';
      item.innerHTML=mark?'<span class="nv-kicker">'+(mark===1?'En la mano':'Utilizado')+'</span><strong>'+esc(desk.item)+'</strong>':'';
      for(const b of all('[data-nv^="spot-"]'))b.dataset.found=String(mark>Number(b.dataset.nv.slice(-1)));
      if(mark<2||!found.hidden)return;
      found.hidden=false;
      found.innerHTML='<span class="nv-kicker">Pista para '+(solo?names[other()]:'tu pareja')+'</span>'+
        '<p>'+esc(desk.clue)+'</p>'+
        (desk.strip?'<div class="nv-strip '+(desk.vertical?'nv-down':'')+'">'+desk.strip.map(x=>'<i>'+esc(x)+'</i>').join('')+'</div>':'')+
        (desk.flash?'<div class="nv-lights">'+desk.flash.map(n=>'<span class="nv-lamp" aria-label="'+n+(n===1?' destello':' destellos')+'"></span>').join('')+'</div>'+btn('lights','Repetir señal'):'');
      if(desk.flash)runLights();
      if(here())return;
      q('.nv-work').hidden=false;
      gear=window.DosMandos(q('.nv-pad'),desk.device,(a,ok)=>{
        selected=[...a];full=ok;syncSubmit();
      });
    }
    function syncSubmit(){
      const b=q('.nv-commit');if(b)b.disabled=working||!full||stage.vote&&vote===null||here();
    }
    function status(){
      if(s.ending)return;
      const partner=stage.ready.includes(other());
      q('.nv-state').textContent=here()?'Tu parte está lista':partner?'La otra mesa está lista':'Dos señales conectadas';
      const box=q('.nv-pending');box.hidden=!here();
      if(here()){
        q('.nv-work').hidden=true;
        box.innerHTML='<b>Señal recibida</b><p>'+(solo?'Completa la escena desde la otra mesa.':'Tu parte encaja. Comparte la pista de tu pantalla mientras tu pareja completa la suya.')+'</p>'+(solo?btn('swap','Ir a '+names[other()],'nv-go'):'');
      }
      if(stage.parcel&&partner&&!q('.nv-parcel')){
        const packet=document.createElement('p');packet.className='nv-parcel';
        packet.textContent=who==='A'?'El receptor de la finca se acaba de abrir.':'Una cápsula de latón acaba de caer en la bandeja.';
        q('.nv-left').append(packet);cinema?.hit(89,68);
      }
      syncSubmit();
    }
    function update(next){
      if(!next||dead||next.revision<s.revision||s.ending)return;
      const advanced=next.current!==s.current||Boolean(next.ending);
      if(next.balance!==undefined)balance=next.balance;
      s=next;
      if(advanced){
        const id=++token;
        cinema?.resolve();root.classList.add('nv-resolved');root.inert=true;
        clearTimeout(previewTimer);
        previewTimer=setTimeout(()=>{
          if(dead||token!==id)return;
          if(solo)who='A';
          render();
          if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'});
          q('h2')?.focus({preventScroll:true});
        },moves()?690:0);
      }else if(!root.inert){
        stage=s.stage;status();refreshHints();
      }
    }
    async function transmit(payload){
      if(working||dead||root.inert)return;
      working=true;syncSubmit();note('Conectando…');
      const id=turn;
      try{
        const result=await act(payload);
        if(dead||id!==turn)return;
        if(result.mansion)update(result.mansion);
        if(!root.inert){
          note(result.correct?'':result.message||'No se ha podido validar. Revisa la combinación.');
          if(result.correct)cinema?.hit(desk.to[1],desk.to[2]);
        }
      }catch(e){if(!dead&&id===turn)note(e.message||'Se ha perdido la señal. Vuelve a intentarlo.');}
      finally{working=false;if(!dead&&id===turn&&!root.inert)syncSubmit();}
    }
    function click(event){
      const b=event.target.closest('button[data-nv]');if(!b||working||root.inert)return;
      const k=b.dataset.nv;
      if(k==='swap'&&solo){who=other();render();return;}
      if(k==='invert'){
        const active=q('.nv-shot').classList.toggle('nv-invert');
        b.setAttribute('aria-pressed',String(active));b.textContent=active?'Ver positivo':'Ver negativo';return;
      }
      if(k==='lights'){runLights();return;}
      if(k.startsWith('spot-')){
        const i=+k.slice(-1),p=i?desk.to:desk.from;cinema?.hit(p[1],p[2]);
        if(i>mark){note('Aquí falta una pieza. Examina el otro punto de luz.');return;}
        if(i<mark){note(mark===2?'Ya has recuperado la pista. Busca la mesa de trabajo.':'El objeto ya está en tu mano.');return;}
        note('');mark++;local[s.current+who]=mark;explore();
        if(mark===2&&desk.negative&&s.current===2&&!q('.nv-shot').classList.contains('nv-invert')){
          q('.nv-shot').classList.add('nv-invert');const rev=q('[data-nv="invert"]');rev.textContent='Ver positivo';rev.setAttribute('aria-pressed','true');
        }
        if(mark===2&&matchMedia('(max-width: 820px)').matches)q('.nv-discovery').scrollIntoView({block:'nearest'});
      }
      if(k.startsWith('vote-')){
        vote=k==='vote-yes';all('.nv-vote button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));syncSubmit();
      }
      if(k==='send'&&full&&!here()&&(!stage.vote||vote!==null))void transmit({op:'solve',stage:s.current,world:who,answers:{tray:selected,air:vote}});
      if(k.startsWith('hint-')){
        const h=stage.hintOptions.find(x=>x.op===k.slice(5));
        if(!h||h.text)return;
        if(h.cost>balance){note('Esta ayuda requiere '+h.cost+' llaves. Te quedan '+balance+'.');return;}
        q('.nv-hints').innerHTML='<p>Se descontarán '+h.cost+(h.cost===1?' llave':' llaves')+' del saldo. La ayuda queda disponible para las dos personas.</p>'+btn('accept-'+h.op,'Confirmar y abrir')+btn('cancel','Cancelar');
      }
      if(k==='cancel')refreshHints();
      if(k.startsWith('accept-')){
        const h=stage.hintOptions.find(x=>x.op===k.slice(7));
        if(h&&!h.text)void transmit({op:'hint',tier:h.op,quotedCost:h.cost,stage:s.current});
      }
    }
    host.addEventListener('click',click);render();
    return {update,destroy(){dead=true;clear();host.removeEventListener('click',click);host.replaceChildren();},
      setBalance(n){balance=n;if(!s.ending)refreshHints();},
      openSection(name){if(name==='pistas'&&q('.nv-help'))q('.nv-help').open=true;else if(name==='diario'&&q('.nv-journal'))q('.nv-journal').open=true;}};
  }
  window.DosMundos={mount};
})();
