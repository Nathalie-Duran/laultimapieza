// The server sends only the active scene and the current player's perspective.
(()=>{
  'use strict';
  const esc=s=>String(s??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]));
  const worlds=['mapa','expedicion','umbravia','necropolis'];
  const file=id=>id<=12?'/valdemar/'+pad(id)+'/':'/#'+worlds[Math.floor((id-1)/12)]+'?lugar='+((id-1)%12+1)+'&amp;seccion=ficha';
  const pad=n=>String(n).padStart(2,'0');
  const label={piano:'Teclado',cielo:'Mapa de luces',ruta:'Plano de recorrido',orden:'Mesa de montaje',peso:'Balanza',discos:'Orientación',pulso:'Transmisor',diales:'Panel de ajuste'};
  const moves=()=>document.documentElement.dataset.fxMotion!=='off'&&!document.documentElement.classList.contains('lup-still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn=(id,text,c='')=>'<button type="button" class="nv-btn '+c+'" data-nv="'+id+'">'+esc(text)+'</button>';
  function mount(host,{state,role,act,preview=false}){
    let s=state,who=role==='solo'?'A':role,stage=s.stage,desk,root,dead=false,working=false,cinema,gear,turn=0;
    let selected=[],full=false,vote=null,mark=0,previewTimer,balance=s.balance,token=0;
    const solo=role==='solo';
    const id=s.id;
    const episode=window.Cartelera?.find(c=>c.id===id)||s;
    const worldNumber=Math.ceil(id/12);
    const names={A:s.roles[0],B:s.roles[1]};
    const following=window.Cartelera?.find(c=>c.id===id+1);
    const worldEffect=['lluvia','puerto','insomnio','desierto'][worldNumber-1];
    const local={},drafts={};
    const q=sel=>root.querySelector(sel);
    const all=sel=>[...root.querySelectorAll(sel)];
    const other=()=>who==='A'?'B':'A';
    const here=()=>stage?.ready.includes(who);
    const note=text=>{const el=q('.nv-note');if(el)el.textContent=text;};
    function clear(){
      clearTimeout(previewTimer);cinema?.destroy();gear?.destroy();gear=cinema=null;
      host.querySelectorAll('audio').forEach(x=>x.pause());
    }
    function journal(){
      return s.history.length?'<details class="nv-journal"><summary>Cuaderno de hallazgos · '+s.history.length+'</summary>'+
        s.history.map((h,i)=>'<div><b>'+pad(i+1)+' · '+esc(h.title)+'</b><p>'+esc(h.result)+'</p></div>').join('')+'</details>':'';
    }
    function hintBox(){
      if(preview)return '<details class="nv-help"><summary>Necesito una pista</summary><p>'+esc(desk.hint)+'</p></details>';
      return '<details class="nv-help"><summary>Pistas · '+esc(balance??0)+' llaves</summary><div class="nv-hints"></div></details>';
    }
    function refreshHints(){
      const el=q('.nv-hints');
      if(!el)return;
      q('.nv-help summary').textContent='Pistas · '+(balance??0)+' llaves';
      el.innerHTML=(stage.hintOptions||[]).map(h=>{
        const title={open:'Exploración',second:'Orientación',solution:'Solución de tu mesa'}[h.op];
        return h.text?'<p><b>'+title+'</b> · '+esc(h.text)+'</p>':btn('hint-'+h.op,title+' · '+h.cost+(h.cost===1?' llave':' llaves'));
      }).join('');
    }
    const namesOf=(el,i)=>'<button type="button" data-nv="spot-'+i+'" aria-label="Examinar '+esc(el[0])+'" class="nv-pin" style="left:'+el[1]+'%;top:'+el[2]+'%"><span></span></button>';
    function render(){
      clear();turn++;selected=[];full=false;vote=null;
      host.innerHTML='<div class="nv-game" data-series="'+worldNumber+'" data-role="'+who+'"></div>';root=host.firstElementChild;
      if(s.ending){
        const next=following?'<a class="nv-btn nv-go" href="'+file(following.id)+'">'+(id%12?'Siguiente caso':'Siguiente mundo')+' · '+esc(following.title)+'</a>':'<a class="nv-btn nv-go" href="/#tableros">Ver mis cuatro mundos</a>';
        const last=s.history.at(-1)?.result;
        root.innerHTML='<section class="nv-finale"><div class="nv-shot"><img src="'+esc(episode.art)+'" alt=""></div><article><span class="nv-kicker">'+
        (preview?'Fin del prólogo':'Desenlace')+' · '+esc(s.title)+'</span><h2 tabindex="-1">'+esc(s.ending.title)+'</h2>'+
        [last,s.ending.text,s.ending.last].map((p,i,parts)=>p&&parts.indexOf(p)===i?'<p'+(i===2?' class="nv-quote"':'')+'>'+esc(p)+'</p>':'').join('')+
        '<div class="nv-list">'+(preview?'<a class="nv-btn nv-go" href="'+file(id)+'">Descubrir el caso completo</a><a class="nv-btn" href="/pareja/?caso='+id+'">Otra sala</a>':next+'<a class="nv-btn" href="/#archivo">Mis partidas</a>')+'</div></article></section>'+journal();
        cinema=window.DosCine(q('.nv-shot'),{art:episode.art,role:who,fx:worldEffect});
        q('h2').focus({preventScroll:true});return;
      }
      stage=s.stage;desk=stage.desks[who];const last=s.history.at(-1);
      mark=here()?2:local[s.current+who]??0;
      const chapter=preview?'Prólogo':'Escena';
      root.innerHTML='<div class="nv-line"><span class="nv-kicker">'+esc(chapter)+' &nbsp; '+pad(s.current)+' / '+pad(s.total)+'</span><span class="nv-state" role="status"></span>'+
        (solo?btn('swap','Cambiar a '+names[other()]):'')+'</div>'+
        '<div class="nv-progress"><i style="width:'+100*(s.current/s.total)+'%"></i></div>'+
        '<div class="nv-title"><h2 tabindex="-1">'+esc(stage.title)+'</h2><span class="nv-location">'+who+' · '+esc(names[who])+'</span></div>'+
        (last||s.open?'<section class="nv-cut"><span class="nv-kicker">'+(last?'Vuestro hallazgo · '+esc(last.title):'El punto de partida')+'</span><p>'+esc(last?.result||s.open)+'</p></section>':'')+
        '<div class="nv-grid"><div class="nv-left"><div class="nv-shot"><img draggable="false" src="'+esc(desk.art)+'" alt="'+esc(names[who]+'. '+desk.from[0]+' y '+desk.to[0])+ '">'+
          [desk.from,desk.to].map(namesOf).join('')+'<span class="nv-rec" aria-hidden="true">● &nbsp; Papel '+who+'</span></div>'+
          '<div class="nv-list nv-tools">'+[desk.from,desk.to].map((p,i)=>btn('spot-'+i,p[0])).join('')+
          (desk.negative?btn('invert','Ver negativo'):'')+'</div><div class="nv-pocket"></div>'+
          '<section class="nv-discovery" hidden></section></div>'+
          '<div class="nv-right"><p class="nv-brief">'+esc(stage.brief)+'</p><div class="nv-quest"></div><p class="nv-note" aria-live="polite"></p>'+
          '<div class="nv-work" hidden><span class="nv-kicker">'+esc(label[desk.device.type])+'</span><p>'+esc(desk.task)+'</p><div class="nv-pad"></div>'+
          (stage.vote?'<fieldset class="nv-vote"><legend>¿Qué decides?</legend><p>Elige tu respuesta en privado. Una vez confirmada, no podrás cambiarla.</p>'+btn('vote-no',stage.dilemma[0])+btn('vote-yes',stage.dilemma[1])+'</fieldset>':'')+
          btn('send',stage.vote?'Confirmar mi decisión':'Confirmar mi parte','nv-go nv-commit')+'</div>'+ 
          '<div class="nv-pending" hidden></div>'+hintBox()+'</div></div>'+journal();
      cinema=window.DosCine(q('.nv-shot'),{art:desk.art,role:who,fx:['mesa','salon','astros','pozo','camara','riego','tunel','umbral'].includes(stage.fx)?stage.fx:worldEffect});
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
      found.innerHTML='<span class="nv-kicker">Pista para '+(solo?esc(names[other()]):'tu pareja')+'</span>'+
        '<p>'+esc(desk.clue)+'</p>'+
        (desk.strip?'<div class="nv-strip '+(desk.vertical?'nv-down':'')+(desk.strip.some(x=>String(x).length>14)?' nv-wide':'')+'">'+desk.strip.map(x=>'<i><span>'+esc(x)+'</span></i>').join('')+'</div>':'')+
        (desk.flash?'<div class="nv-lights">'+desk.flash.map(n=>'<span class="nv-lamp" aria-label="'+n+(n===1?' destello':' destellos')+'"></span>').join('')+'</div>'+btn('lights','Repetir señal'):'');
      if(desk.flash)runLights();
      if(here())return;
      q('.nv-work').hidden=false;
      gear=window.DosMandos(q('.nv-pad'),desk.device,(a,ok)=>{
        selected=[...a];full=ok;syncSubmit();
      },drafts[s.current+who]);
      if(stage.vote){
        vote=drafts[s.current+who]?.vote??null;
        all('.nv-vote button').forEach(x=>x.setAttribute('aria-pressed',String(vote!==null&&vote===(x.dataset.nv==='vote-yes'))));
        syncSubmit();
      }
    }
    function syncSubmit(){
      const b=q('.nv-commit');if(b)b.disabled=working||!full||stage.vote&&vote===null||here();
    }
    function status(){
      if(s.ending)return;
      const partner=stage.ready.includes(other());
      q('.nv-state').textContent=here()?'Tu parte está lista':partner?'La otra parte está lista':solo?'Alterna los dos papeles':'Jugáis en pareja';
      const box=q('.nv-pending');box.hidden=!here();
      if(here()){
        q('.nv-work').hidden=true;
        box.innerHTML='<b>Señal recibida</b><p>'+(solo?'Completa la escena desde la otra mesa.':'Tu parte encaja. Comparte la pista de tu pantalla mientras tu pareja completa la suya.')+'</p>'+(solo?btn('swap','Ir a '+names[other()],'nv-go'):'');
      }
      syncSubmit();
    }
    function update(next){
      if(!next||dead||next.revision<s.revision||s.ending||next.id!==id||next.role!==s.role)return;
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
      if(k==='swap'&&solo){if(gear)drafts[s.current+who]={...gear.snapshot(),vote};who=other();render();q('h2')?.focus();return;}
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
        if(mark===2&&desk.negative&&!q('.nv-shot').classList.contains('nv-invert')){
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
