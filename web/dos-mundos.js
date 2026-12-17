// The server sends only the active scene and the current player's perspective.
(()=>{
  'use strict';
  const esc=s=>String(s??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]));
  const worlds=['mapa','expedicion','umbravia','necropolis'];
  const file=id=>id<=12?'/valdemar/'+pad(id)+'/':'/#'+worlds[Math.floor((id-1)/12)]+'?lugar='+((id-1)%12+1)+'&amp;seccion=ficha';
  const pad=n=>String(n).padStart(2,'0');
  const label={piano:'Teclado',cielo:'Mapa de luces',ruta:'Plano de recorrido',orden:'Mesa de montaje',seleccion:'Mesa de selección',peso:'Balanza',discos:'Orientación',pulso:'Transmisor',diales:'Panel de ajuste'};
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
    const serial=s.version===5;
    const worldEffect=serial?['orfeo','martes','curva','monzon'][worldNumber-1]:'lluvia';
    const local={},drafts={},privateNotes={},sharing={},decoded={};
    const myKey=()=>s.current+who;
    const firstName=paper=>esc(names[paper].split('·')[0].trim());
    const q=sel=>root.querySelector(sel);
    const all=sel=>[...root.querySelectorAll(sel)];
    const other=()=>who==='A'?'B':'A';
    const messageFromPartner=value=>{
      const signature=names[other()]+' · ';
      return esc(value.startsWith(signature)?value.slice(signature.length):value);
    };
    const here=()=>stage?.ready.includes(who);
    const note=text=>{
      const el=q('.nv-note');
      if(el)el.textContent=text;
    };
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
    function confidences(){
      if(!serial||preview)return;
      const {secret,sharedAt,received}=desk;
      const write=q('.nv-write'),inbox=q('.nv-inbox'),trust=q('.nv-trust');
      if(!secret&&write.dataset.stamp){write.replaceChildren();delete write.dataset.stamp;}
      if(stage.bond&&trust.textContent!==stage.bond)trust.textContent=stage.bond;
      const stamp=String(sharedAt||0)+(here()?'-locked':'-editing');
      if(secret&&write.dataset.stamp!==stamp){
        write.dataset.stamp=stamp;
        const sent=sharedAt?'Compartido en la escena '+sharedAt:here()?'Esta vez has guardado silencio.':'Solo tú lo sabes';
        const open=write.querySelector('details')?.open;
        write.innerHTML='<details'+(open?' open':'')+'><summary>'+esc(sent)+'</summary><p>«'+esc(secret)+'»</p>'+
          (!here()&&!sharedAt?'<p class="nv-aside">'+(stage.vote?'Es tu última ocasión para contarlo.':'Confiárselo ahora o esperar cambiará vuestra relación.')+'</p>'+
            btn('confide','Contarlo al confirmar','nv-share')+'<p class="nv-decision" aria-live="polite"></p>':'')+'</details>';
        decision();
      }
      if(received&&inbox.dataset.delivered!=='yes'){
        inbox.dataset.delivered='yes';
        inbox.innerHTML='<span class="nv-kicker">'+firstName(other())+' te ha contado algo</span><p>«'+messageFromPartner(received)+'»</p>';
      }
    }
    function decision(){
      const button=q('.nv-share');
      if(!button)return;
      const chosen=Boolean(sharing[myKey()]);
      button.setAttribute('aria-pressed',String(chosen));
      q('.nv-decision').textContent=chosen?'Se enviará al acertar. Toca otra vez para guardarlo.':stage.vote?'Lo guardarás en secreto.':'Lo guardarás para después.';
    }
    function inventory(){
      const {relic,souvenir}=stage;
      return (stage.relics||(relic?[relic]:[])).map(relic=>'<details class="nv-keepsake"><summary>Recuperar · '+esc(relic.item)+'</summary><p class="nv-aside">De «'+esc(relic.origin)+'»</p><p>'+esc(relic.use)+'</p></details>').join('')+
        (souvenir?'<p class="nv-memento">Al cerrar el caso os llevaréis <strong>'+esc(souvenir)+'</strong>.</p>':'');
    }
    function afterword(){
      if(!serial||preview)return '';
      return (s.ending.received?'<div class="nv-inbox"><span class="nv-kicker">'+(solo?'Vuestras confidencias':firstName(other())+' te ha contado algo')+'</span><p>'+(solo?esc(s.ending.received):'«'+messageFromPartner(s.ending.received)+'»')+'</p></div>':'')+
        (s.ending.bond?'<p class="nv-trust">'+esc(s.ending.bond)+'</p>':'');
    }
    function prologueEnd(){
      const last=s.history.at(-1)?.result;
      return '<section class="nv-finale nv-encore"><div class="nv-shot"><img src="'+esc(episode.art)+'" alt="">'+
        '<span class="nv-finish-label">Prólogo resuelto</span></div><article>'+
        '<p class="nv-kicker">'+esc(s.title)+' · Vuestro hallazgo</p>'+
        (last?'<p class="nv-find">'+esc(last)+'</p>':'')+
        '<p class="nv-kicker">La siguiente escena</p><h2 tabindex="-1">'+esc(s.ending.title)+'</h2>'+
        '<p class="nv-next">'+esc(s.ending.text)+'</p>'+
        '<div class="nv-continue"><p>Os quedan seis escenas. Este caso forma parte del mes '+esc(episode.month||Math.ceil(id/4))+' de la suscripción.</p>'+
          '<div class="nv-list"><a class="nv-btn nv-go" href="'+file(id)+'">Ver el caso completo <span aria-hidden="true">→</span></a>'+
          '<a class="nv-btn" href="/suscripcion/">Ver la suscripción</a></div></div>'+
        '<div class="nv-options"><a href="/prologos/">Probar otro prólogo gratis</a><a href="/pareja/?caso='+id+'">Crear otra sala</a></div>'+
        '</article></section>'+journal();
    }
    function render(){
      clear();turn++;selected=[];full=false;vote=null;
      host.innerHTML='<div class="nv-game" data-series="'+worldNumber+'" data-role="'+who+'" data-edition="'+(serial?5:4)+'"></div>';root=host.firstElementChild;
      if(s.ending){
        const next=following?'<a class="nv-btn nv-go" href="'+file(following.id)+'">'+(id%12?'Siguiente caso':'Siguiente mundo')+' · '+esc(following.title)+'</a>':'<a class="nv-btn nv-go" href="/#tableros">Ver mis cuatro mundos</a>';
        const last=s.history.at(-1)?.result;
        root.innerHTML=preview?prologueEnd():'<section class="nv-finale"><div class="nv-shot"><img src="'+esc(episode.art)+'" alt=""></div><article><span class="nv-kicker">'+
        'Desenlace · '+esc(s.title)+'</span><h2 tabindex="-1">'+esc(s.ending.title)+'</h2>'+
        [last,s.ending.text,s.ending.last].map((p,i,parts)=>p&&parts.indexOf(p)===i?'<p'+(i===2?' class="nv-quote"':'')+'>'+esc(p)+'</p>':'').join('')+
        afterword()+'<div class="nv-list">'+next+'<a class="nv-btn" href="/#archivo">Mis partidas</a></div></article></section>'+journal();
        cinema=window.DosCine(q('.nv-shot'),{art:episode.art,role:who,fx:worldEffect});
        q('h2').focus({preventScroll:true});return;
      }
      stage=s.stage;desk=stage.desks[who];const last=s.history.at(-1);
      mark=here()?(serial?3:2):local[myKey()]??0;
      const chapter=preview?'Prólogo · Escena':'Escena';
      root.innerHTML='<div class="nv-line"><span class="nv-kicker">'+esc(chapter)+' &nbsp; '+pad(s.current)+' / '+pad(s.total)+'</span><span class="nv-state" role="status"></span>'+
        (solo?btn('swap','Cambiar a '+names[other()]):'')+'</div>'+
        '<div class="nv-progress"><i style="width:'+100*(s.current/s.total)+'%"></i></div>'+
        '<div class="nv-title"><h2 tabindex="-1">'+esc(stage.title)+'</h2><span class="nv-location">'+who+' · '+esc(names[who])+'</span></div>'+
        (last||s.open?'<section class="nv-cut"><span class="nv-kicker">'+(last?'Vuestro hallazgo · '+esc(last.title):'El punto de partida')+'</span><p>'+esc(last?.result||s.open)+'</p></section>':'')+
        (preview&&s.current===1?'<p class="nv-coach">Tu pista sirve para resolver la prueba de '+(serial?firstName(other()):'tu pareja')+'. Dísela en voz alta y pídele la suya. Para avanzar tenéis que acertar los dos.</p>':'')+
        '<div class="nv-grid"><div class="nv-left"><div class="nv-shot"><img draggable="false" src="'+esc(desk.art)+'" alt="'+esc(names[who]+'. '+desk.from[0]+' y '+desk.to[0])+ '">'+
          [desk.from,desk.to].map(namesOf).join('')+'<span class="nv-rec" aria-hidden="true">● &nbsp; Papel '+who+'</span></div>'+
          '<div class="nv-list nv-tools">'+[desk.from,desk.to].map((p,i)=>btn('spot-'+i,(serial?(i?'Manipular · ':'Examinar · '):'')+p[0])).join('')+
          (desk.negative?btn('invert','Ver negativo'):'')+'</div><div class="nv-pocket"></div>'+
          '<section class="nv-discovery" hidden></section>'+(serial?inventory():'')+'</div>'+
          '<div class="nv-right"><p class="nv-brief">'+esc(stage.brief)+'</p><div class="nv-quest"></div>'+(serial?'':'<p class="nv-note" aria-live="polite"></p>')+
          (serial&&!preview?'<div class="nv-inbox" aria-live="polite"></div><div class="nv-trust"></div><div class="nv-write"></div>':'')+
          '<div class="nv-work" hidden><span class="nv-kicker">'+esc(desk.device.quantity?'Cálculo de cantidades':label[desk.device.type])+'</span><p>'+esc(desk.task)+'</p><div class="nv-pad"></div>'+
          (stage.vote?'<fieldset class="nv-vote"><legend>¿Qué decides?</legend><p>Elige tu respuesta en privado. Una vez confirmada, no podrás cambiarla.</p>'+btn('vote-no',stage.dilemma[0])+btn('vote-yes',stage.dilemma[1])+'</fieldset>':'')+
          btn('send',stage.vote?'Confirmar mi decisión':'Confirmar mi parte','nv-go nv-commit')+'</div>'+ 
          '<div class="nv-pending" hidden></div>'+(serial?'<p class="nv-note" aria-live="polite"></p>':'')+hintBox()+'</div></div>'+journal();
      cinema=window.DosCine(q('.nv-shot'),{art:desk.art,role:who,fx:!serial&&['mesa','salon','astros','pozo','camara','riego','tunel','umbral'].includes(stage.fx)?stage.fx:worldEffect});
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
    // Let players physically examine a print or register two traces. A
    // button performs the same operation without dragging or using sound.
    function reader(type){
      if(type==='negative')return '<label class="nv-lab">Desliza la luz sobre el negativo<span class="nv-print"><img src="'+esc(desk.art)+'" alt=""><img src="'+esc(desk.art)+'" alt=""></span><input type="range" min="0" max="100" step="5" value="0" aria-label="Iluminar el negativo"></label>';
      const sound=['pulso','piano'].includes(type),map=['ruta','cielo','discos'].includes(type);
      if(!sound&&!map)return '';
      const path=sound?
        'M18 45h28q12 0 16 -18t16 0t14 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t14 18h32':
        'M40 43h12l16 -19l16 31l23 -15l21 8l19 -26l18 37l27 -19h30';
      const draw=(color,css)=>'<path d="'+path+'" class="'+css+'" stroke="'+color+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.8" fill="none"/>';
      return '<label class="nv-lab nv-register">Desliza hasta superponer '+(sound?'las dos ondas':'los trazos de los dos calcos')+'.'+
        '<svg aria-hidden="true" viewBox="0 0 268 78" preserveAspectRatio="xMidYMid meet">'+draw('#f6c471','nv-still')+draw('#7debe5','nv-shift')+'</svg>'+
        '<input type="range" min="0" max="100" step="5" value="0" aria-label="Alinear los trazos"></label>';
    }
    // Both sides of the desk are accessible in either order. The evidence
    // reveals the partner's information. The instrument keeps its own draft.
    function examine(){
      const item=q('.nv-pocket'),found=q('.nv-discovery'),quest=q('.nv-quest');
      for(const b of all('[data-nv^="spot-"]'))b.dataset.found=String(Boolean(mark&(1<<Number(b.dataset.nv.slice(-1)))));
      quest.innerHTML=mark===3?'':'<span class="nv-kicker">'+(mark?'En la escena':'Explorar')+'</span><p>'+
        (mark===2?'En «'+esc(desk.from[0])+'» tienes la pista que necesita '+firstName(other())+'.':
         mark===1?'Pide a '+firstName(other())+' su pista para manipular «'+esc(desk.to[0])+'».':
         'Examina «'+esc(desk.from[0])+'» para ayudar a '+firstName(other())+' y manipula «'+esc(desk.to[0])+'» con su pista.')+'</p>';
      if(mark&1&&found.hidden){
        found.hidden=false;
        const type=desk.negative?'negative':desk.medium;
        const action={peso:'Cotejar las marcas',orden:'Calcar',seleccion:'Examinar',diales:'Ampliar'}[type]||'Descifrar';
        const already=here()||decoded[myKey()];
        item.innerHTML='<span class="nv-kicker">En la mano</span><strong>'+esc(desk.item)+'</strong>';
        found.dataset.medium=type;
        const slider=already?'':reader(type);
        found.innerHTML='<span class="nv-kicker">Pista para '+firstName(other())+'</span><div class="nv-seal">'+slider+
          btn('read',slider?'Revelar directamente':action+' · '+desk.item,slider?'nv-auto':'nv-go')+'</div><div class="nv-evidence" hidden></div>';
        if(slider){
          const target=type==='negative'?100:30+10*((id+s.current+(who==='A'?0:2))%5);
          const range=found.querySelector('input');
          const slide=value=>{
            found.style.setProperty('--nv-light',value+'%');
            found.style.setProperty('--nv-shift',((value-target)*.29)+'px');
            range.setAttribute('aria-valuetext',type==='negative'?value+' % iluminado':
              Math.abs(value-target)<=5?'Alineado':value<target?'Desliza a la derecha':'Desliza a la izquierda');
          };
          slide(0);
          range.oninput=e=>{
            const value=Number(e.target.value);
            slide(value);
            if(type==='negative'?value===100:Math.abs(value-target)<=5)readClue();
          };
        }
        if(already)readClue(false);
      }
      if(mark&2&&!gear&&!here())instrument();
    }
    function readClue(focus=true){
      const cue=q('.nv-evidence');
      if(!cue||!cue.hidden)return;
      decoded[myKey()]=true;
      q('.nv-seal').hidden=true;
      cue.hidden=false;
      cue.innerHTML='<p tabindex="-1">'+esc(desk.clue)+'</p>'+
        '<details class="nv-padnote"><summary>Apuntar lo que me dicte '+firstName(other())+'</summary>'+
        '<label>Notas privadas de esta escena<textarea rows="3" maxlength="800" autocomplete="off"></textarea></label><small>Solo en esta pantalla hasta cambiar de escena o recargar.</small></details>';
      const notes=cue.querySelector('textarea');
      notes.value=privateNotes[myKey()]||'';
      notes.oninput=()=>{privateNotes[myKey()]=notes.value;};
      if(focus){
        cinema?.hit(desk.from[1],desk.from[2]);
        cue.querySelector('p').focus({preventScroll:true});
        if(matchMedia('(max-width: 820px)').matches)cue.scrollIntoView({block:'nearest'});
      }
    }
    function explore(){
      if(serial)return examine();
      const item=q('.nv-pocket'),found=q('.nv-discovery');
      q('.nv-quest').innerHTML=mark===0?'<span class="nv-kicker">Explorar</span><p>Examina los dos puntos de luz. Busca un objeto que puedas usar en el otro punto.</p>':
        mark===1?'<span class="nv-kicker">Objeto en la mano</span><p>Has encontrado <b>'+esc(desk.item)+'</b>. Toca el lugar donde puedes usarlo.</p>':'';
      item.innerHTML=mark?'<span class="nv-kicker">'+(mark===1?'En la mano':'Utilizado')+'</span><strong>'+esc(desk.item)+'</strong>':'';
      for(const b of all('[data-nv^="spot-"]'))b.dataset.found=String(mark>Number(b.dataset.nv.slice(-1)));
      if(mark<2||!found.hidden)return;
      found.hidden=false;
      found.innerHTML='<span class="nv-kicker">Pista para '+(solo?esc(names[other()]):'tu pareja')+'</span>'+
        '<p>'+esc(desk.clue)+'</p>'+
        (desk.strip?.length?'<div class="nv-strip '+(desk.vertical?'nv-down':'')+(desk.strip.some(x=>String(x).length>14)?' nv-wide':'')+'">'+desk.strip.map(x=>'<i><span>'+esc(x)+'</span></i>').join('')+'</div>':'')+
        (desk.flash?'<div class="nv-lights">'+desk.flash.map(n=>'<span class="nv-lamp" aria-label="'+n+(n===1?' destello':' destellos')+'"></span>').join('')+'</div>'+btn('lights','Repetir señal'):'');
      if(desk.flash)runLights();
      if(here())return;
      instrument();
    }
    function instrument(){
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
      confidences();
      const partner=stage.ready.includes(other());
      const partnerName=names[other()].split('·')[0].trim();
      q('.nv-state').textContent=preview?
        (here()?'Tu parte está lista. Falta la de '+(serial?partnerName:'tu pareja'):partner?(serial?partnerName:'Tu pareja')+' ya ha acertado. Te toca.':'Buscad las dos respuestas'):
        here()?'Tu parte está lista':partner?'La otra parte está lista':solo?'Alterna los dos papeles':'Jugáis en pareja';
      const box=q('.nv-pending');box.hidden=!here();
      if(here()){
        q('.nv-work').hidden=true;
        box.innerHTML='<b>'+(preview?'Has acertado':'Señal recibida')+'</b><p>'+(solo?'Completa la escena desde la otra mesa.':preview?'Ayuda a '+(serial?firstName(other()):'tu pareja')+' con tu pista. La escena avanzará sola cuando llegue la segunda respuesta correcta.':'Tu parte encaja. Comparte la pista de tu pantalla mientras tu pareja completa la suya.')+'</p>'+(serial?btn('spot-0','Ver mi pista'):'')+(solo?btn('swap','Ir a '+names[other()],'nv-go'):'');
      }
      syncSubmit();
    }
    function update(next){
      if(!next||dead||next.revision<s.revision||s.ending||next.id!==id||next.role!==s.role||next.version!==s.version)return;
      const advanced=next.current!==s.current||Boolean(next.ending);
      if(next.balance!==undefined)balance=next.balance;
      s=next;
      if(advanced){
        const id=++token;
        if(serial)for(const record of [privateNotes,drafts,decoded,local,sharing])for(const key of Object.keys(record))delete record[key];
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
        stage=s.stage;desk=stage.desks[who];status();refreshHints();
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
      if(k==='read'&&serial){readClue();return;}
      if(k==='confide'&&desk.secret&&!desk.sharedAt&&!here()){
        sharing[myKey()]=!sharing[myKey()];decision();return;
      }
      if(k.startsWith('spot-')){
        const i=+k.slice(-1),p=i?desk.to:desk.from;cinema?.hit(p[1],p[2]);
        if(serial){
          const repeat=mark&(1<<i);
          mark|=1<<i;local[myKey()]=mark;note('');examine();
          const target=q(i?(here()?'.nv-pending':'.nv-work'):'.nv-discovery');
          if(repeat||matchMedia('(max-width: 820px)').matches)target.scrollIntoView({block:i?'start':'nearest'});
          return;
        }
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
      if(k==='send'&&full&&!here()&&(!stage.vote||vote!==null)){
        const answers={tray:selected,air:vote};
        if(serial&&!preview&&desk.secret&&!desk.sharedAt)answers.share=Boolean(sharing[myKey()]);
        void transmit({op:'solve',stage:s.current,world:who,answers});
      }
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
