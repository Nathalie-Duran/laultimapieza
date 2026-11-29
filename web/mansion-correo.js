(() => {
  'use strict';
  function node(tag,cls,text){
    const n=document.createElement(tag);if(cls)n.className=cls;
    if(text!==undefined)n.textContent=text;return n;
  }
  function button(label,cls,run){
    const b=node('button',cls,label);b.type='button';b.addEventListener('click',run);return b;
  }
  function svg(view,inside){
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" fill="none" stroke-linejoin="round" stroke-linecap="round">'+inside+'</svg>');
  }
  function img(url,cls,alt=''){
    const n=node('img',cls);n.src=url;n.alt=alt;n.draggable=false;return n;
  }
  const metal='#d9bd7b',outline='#30291f';
  const emblems={
    golondrina:'<path d="M8 35c14 2 24-3 29-15l-1 14 17-6-13 11 19 5-23-1-15 7 8-10z" fill="currentColor"/>',
    pez:'<path d="M9 35q14-18 34-7l12-8-3 13 4 11-14-5q-17 12-33-4z" fill="currentColor"/><circle cx="19" cy="33" r="2" fill="#d9bd7b"/>',
    luna:'<path d="M43 14c-23 0-32 31-10 39 10 4 19-1 24-9-14 7-32-9-22-22z" fill="currentColor"/>'
  };
  const emName={golondrina:'golondrina',pez:'pez',luna:'luna'};
  function badge(icon){
    return svg('0 0 68 64','<ellipse cx="34" cy="34" rx="31" ry="21" fill="'+metal+'" stroke="'+outline+'" stroke-width="3"/><g color="'+outline+'">'+(emblems[icon]||'')+'</g>');
  }
  const objectArt={
    umbrella:svg('0 0 150 68','<g stroke="'+outline+'" stroke-width="3"><path d="M14 54Q42 27 87 15l17 1-7 10-10 6-66 22z" fill="#374749"/><path d="m21 51 72-33m-64 29 64-24" stroke="#71807b" stroke-width="2"/><path d="m17 54-7 4m92-40 17-7q10-4 12 3t-6 11" stroke="#ae8e59" stroke-width="5"/></g>'),
    thread:svg('0 0 80 66','<g stroke="'+outline+'" stroke-width="2"><path d="M18 18h34v26H18z" fill="#b68e4c"/><ellipse cx="35" cy="45" rx="22" ry="7" fill="#93703f"/><path d="M18 21q16 5 34 0v20q-17 5-34 0z" fill="#b9a281"/><path d="m18 23 33 4m-33 0 33 4m-33 0 33 4m-33 0 33 4" stroke="#786749"/><ellipse cx="35" cy="18" rx="22" ry="7" fill="#c49b5b"/><ellipse cx="35" cy="18" rx="5" ry="2" fill="#514232"/><path d="M47 39q17 13 22 4" fill="none" stroke="#c2ac84" stroke-width="3"/></g>'),
    tied:svg('0 0 110 94','<g transform="rotate(180 55 47)"><path d="M55 7v75q0 11 9 9t5-11" stroke="#ab8d5c" stroke-width="4"/><path d="M6 57q9-34 49-40 38 9 49 40-10-7-18 1-9-7-17 1-11-8-20 1-9-7-17 0-13-9-26-3z" fill="#405554" stroke="#262b28" stroke-width="2.5"/><path d="M55 17q-19 17-23 41m23-41q7 20 14 41" stroke="#788d80" stroke-width="2"/></g><path d="M56 1 44 8 51 15 56 7" stroke="#d3be96" stroke-width="2"/>'),
    bookplate:svg('0 0 100 72','<path d="m10 18 64-7 16 41-63 10z" fill="#e2d2ae" stroke="'+outline+'" stroke-width="3"/><path d="m20 22 49-6 13 32-48 8z" stroke="#88704f"/><path d="m37 36 24-4m-20 10 20-4" stroke="#544632" stroke-width="2"/>'),
    carbon:svg('0 0 100 58','<path d="m13 42 61-29 11 5-3 8-62 26z" fill="#35322c" stroke="#1d1c19" stroke-width="3"/><path d="m23 43 51-23" stroke="#676055" stroke-width="3"/>'),
    letter:svg('0 0 100 66','<path d="m8 16 75-6 6 40-76 8z" fill="#d2be98" stroke="'+outline+'" stroke-width="2.8"/><path d="m9 16 39 21 35-26m-70 46 23-25m53 18-23-20" stroke="#816b4e" stroke-width="2"/><circle cx="49" cy="35" r="5" fill="#71513c"/>'),
    capsule:svg('0 0 120 69','<g transform="rotate(-16 60 33)"><rect x="14" y="18" width="89" height="35" rx="14" fill="#9eb6ae" fill-opacity=".75" stroke="#342f26" stroke-width="3"/><path d="M23 26h62v19H23z" fill="#dfd0aa"/><path d="m24 27 30 10 30-11" stroke="#8f7855" stroke-width="2"/><path d="M99 17q10 2 10 18t-10 19h-8V17z" fill="#a28753" stroke="#493c28" stroke-width="2.5"/><path d="M23 22h59" stroke="#edfaf1" stroke-width="3"/></g>'),
    returnTube:svg('0 0 64 64','<circle cx="32" cy="32" r="20" fill="#312f27" stroke="'+metal+'" stroke-width="3"/><path d="m41 26-10 11-10-11m10 10V19" stroke="'+metal+'" stroke-width="4"/>'),
    tray:svg('0 0 64 64','<circle cx="32" cy="32" r="20" fill="#312f27" stroke="'+metal+'" stroke-width="3"/><path d="M19 35h26l-4 6H23zm13-14v11m-5-5 5 5 5-5" stroke="'+metal+'" stroke-width="2.5"/>')
  };
  function envelopeArt(letter){
    const blue=letter.label?.includes('azul'),ochre=letter.label?.includes('ocre');
    const paper=ochre?'#bc925d':'#dfceab',edge=blue?'#54718a':'#6b5641';
    return svg('0 0 100 66','<path d="m8 16 75-6 6 40-76 8z" fill="'+paper+'" stroke="'+edge+'" stroke-width="'+(blue?5:2.7)+'"/>'+
      '<path d="m9 16 39 21 35-26m-70 46 23-25m53 18-23-20" stroke="#816b4e" stroke-width="2"/><circle cx="49" cy="35" r="5" fill="#71513c"/>');
  }
  function sealImage(seal,book){
    if(!seal)return '';
    const leaf='<path d="M-8 8q-7-18 10-26 7 17-10 26zm0 1L0-10" fill="none" stroke="currentColor" stroke-width="2.2"/>';
    const feather='<path d="M-9 10q1-16 15-27 3 14-7 19l-3-1m-5 11 13-24m-5 12 8-5" stroke="currentColor" stroke-width="2.2" fill="none"/>';
    const divider=seal.divider==='estrella'?'<path d="m0-8 2 5 6 1-5 4 1 6-4-3-5 3 1-6-4-4 6-1z" fill="currentColor"/>':'<path d="M3-8C-6-8-9 4-2 8q5 2 8-2-8 2-7-7z" fill="currentColor"/>';
    const count=Math.max(1,Math.min(4,Number(seal.count)||1));
    const marks=Array.from({length:count},(_,i)=>{
      const side=i%2===0?-1:1,col=Math.floor(i/2);
      return '<g transform="translate('+(110+side*(22+col*19))+' 59) scale('+side+' 1)">'+(seal.motif==='hoja'?leaf:feather)+'</g>';
    }).join('');
    return svg('0 0 220 110',(book?'<rect x="3" y="3" width="214" height="104" rx="4" fill="#e6d6ac" stroke="#69543c" stroke-width="3"/><rect x="14" y="12" width="192" height="86" rx="2" stroke="#a48b62"/>':
      '<rect x="3" y="3" width="214" height="104" rx="4" fill="#d9c9a6" stroke="#6d5940" stroke-width="2"/><path d="m9 9 47 28m151-27-46 29" stroke="#9a8464"/><ellipse cx="110" cy="58" rx="68" ry="42" fill="#b6a17d" stroke="#836f50" stroke-width="2"/>')+
      '<g color="#483d2f">'+marks+'<g transform="translate(110 59)">'+divider+'</g></g>');
  }
  function sealText(seal){
    const leaves=seal.motif==='hoja',count=Number(seal.count);
    const noun=leaves?(count===1?'hoja':'hojas'):(count===1?'pluma':'plumas');
    return count+' '+noun+' y '+(seal.divider==='estrella'?'una estrella':'una luna')+' en el centro.';
  }
  const traceText={papel:'Hay fibras de papel atrapadas en el reborde.',hollín:'El interior está cubierto de hollín.',barro:'Hay barro seco en el borde del conducto.'};
  function evidence(item){
    const c=item?.mailClue;if(!c)return null;
    const fig=node('figure','mansion-mail-evidence');fig.dataset.kind=c.kind;
    if(c.kind==='bookplate'&&c.seal){
      fig.append(img(sealImage(c.seal,true),'mail-seal-image',''),node('figcaption',null,sealText(c.seal)));
    }else if(c.kind==='trace'&&c.mouth){
      fig.append(img(badge(c.mouth.icon),'mail-evidence-badge',''),node('figcaption',null,c.mouth.label+'. '+(item.text||traceText[c.mouth.trace]||'')));
    }else if(c.kind==='rubbing'&&c.letter?.seal){
      fig.append(img(sealImage(c.letter.seal,false),'mail-seal-image',''),node('figcaption',null,sealText(c.letter.seal)));
    }else if(c.kind==='mouths'){
      const row=node('div','mail-insignias');
      for(const mouth of c.mouths||[]){
        const stamp=node('div','mail-insignia');
        stamp.append(img(badge(mouth.icon),'mail-evidence-badge',''),node('span',null,mouth.label));row.append(stamp);
      }
      fig.append(row);
    }else return null;
    return fig;
  }
  function thumbnail(item){
    const clue=item?.mailClue;
    if(clue?.kind==='bookplate')return sealImage(clue.seal,true);
    if(clue?.kind==='trace')return badge(clue.mouth?.icon);
    if(clue?.kind==='rubbing')return sealImage(clue.letter?.seal,false);
    if(clue?.kind==='mouths')return badge(clue.mouths?.[0]?.icon);
    return '';
  }
  function scene({stage,world,mode,draft,perform,onRead}){
    const home=world==='A',solo=mode==='solo',facts=stage.mailPuzzle||{},state=stage.mailStatus||{};
    const memory=draft.mail||={verb:'mirar',held:null,target:null};
    const mouths=facts.mouths||[],letters=home?[]:facts.letters||[];
    const mouth=id=>mouths.find(item=>item.id===id),letter=id=>letters.find(item=>item.id===id);
    const rubbed=id=>state.rubbings?.includes(id),examined=id=>state.examined?.includes(id);
    const book=home?stage.evidence?.find(note=>note.role===world&&note.mailClue?.kind==='bookplate'):null;
    const seal=book?.mailClue.seal||facts.seal;
    const invNames={umbrella:'Paraguas roto',thread:'Carrete',tied:'Paraguas con hilo',carbon:'Carboncillo'};
    function heldItems(){
      if(home){
        if(state.hung)return [];
        if(state.tied)return ['tied'];
        return [state.umbrella&&'umbrella',state.thread&&'thread'].filter(Boolean);
      }
      return ['carbon',...(!state.returned&&letter(memory.pocket)?[memory.pocket]:[])];
    }
    if(memory.pending==='atar-paraguas'&&state.tied&&!state.hung){memory.held='tied';memory.verb='usar';}
    if(!heldItems().includes(memory.held))memory.held=null;
    const box=node('section','mansion-mail-scene');box.dataset.world=world;
    const guide=node('p','mail-guide');
    if(home){
      guide.textContent=state.returned?'Hay una cápsula en la bandeja. Ábrela y recoge la carta.':state.hung?
        (solo?'El paraguas está colgado. Mira el exlibris y cambia a Casa abandonada para comparar los sobres.':
          'El paraguas está colgado. Describe a tu pareja la marca del exlibris para que pueda reconocer la carta.'):
        (solo?'Recoge el paraguas y el carrete. Revisa las bocas en Casa abandonada para saber por cuál caían recados.':
          'Recoge el paraguas y el carrete. Tu pareja puede examinar las bocas al otro lado de los años y decirte por cuál caían recados.');
    }else{
      guide.textContent=state.returned?(solo?'La cápsula ha salido. Cambia a Casa habitada para recogerla en la bandeja.':'La cápsula ha salido. Avisa a tu pareja para que la recoja en la bandeja.'):
        state.hung?(solo?'Frota los sobres con el carboncillo. Compara las marcas con el exlibris de Casa habitada y devuelve la carta en la cápsula.':
          'Frota los sobres con el carboncillo. Pide a tu pareja la marca del exlibris para elegir qué carta devolver por el tubo.'):
        (solo?'Mira dentro de las bocas. Fíjate en la insignia de la que conserva restos de correo y vuelve a Casa habitada con ese dato.':
          'Mira dentro de las bocas. Dile a tu pareja qué insignia identifica la que recibía cartas.');
    }
    const toolbar=node('div','mail-verbs');toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Acción en el túnel');
    const verbs=new Map();
    const photo=node('div','mail-panorama');
    const backdrop=img(home?'/mansion-correo-habitada.webp':'/mansion-correo-abandonada.webp','mail-backdrop',
      home?'Estación de correo conservada, con tres bocas sobre una mesa y una bandeja a la derecha.':'La misma estación abandonada, con tres bocas de tubo sobre la mesa gastada.');
    backdrop.width=1152;backdrop.height=648;photo.append(backdrop);
    const inventory=node('div','mail-inventory');inventory.setAttribute('role','group');inventory.setAttribute('aria-label','Objetos que puedes usar');
    const detail=node('div','mail-detail'),feedback=node('p','mail-feedback');
    feedback.setAttribute('role','status');
    const targets=new Map();
    const props={umbrella:['Paraguas roto',28,76],thread:['Carrete de hilo',51,76],bookplate:['Exlibris',69,74],
      carbon:['Carboncillo',27,76],returnTube:['Tubo de retorno',18,57],tray:[state.returned&&home?'Cápsula en la bandeja':'Bandeja de llegada',90,68]};
    function target(id,label,x,y,art,size){
      const hit=button('','mail-hotspot',()=>interact(id));hit.dataset.target=id;hit.dataset.size=size;
      hit.style.left=x+'%';hit.style.top=y+'%';
      hit.setAttribute('aria-label',label);hit.title=label;
      hit.append(img(art,'mail-prop'),node('span','mail-target-label',label));photo.append(hit);
      targets.set(id,{label,hit});
    }
    function prop(id,size='item',art=objectArt[id]){
      const [label,x,y]=props[id];target(id,label,x,y,art,size);
    }
    if(home){
      if(!state.umbrella&&!state.tied&&!state.hung)prop('umbrella','long');
      if(!state.thread&&!state.tied&&!state.hung)prop('thread','small');
      prop('bookplate','item');
      prop('tray',state.returned?'item':'point',state.returned?objectArt.capsule:objectArt.tray);
    }else{
      prop('carbon','small');prop('returnTube','point');
    }
    for(const [i,item] of mouths.entries()){
      const x=[35,52,68][i];if(!x)continue;
      target(item.id,item.label,x,40,badge(item.icon),'mouth');
      if(state.hung&&state.mouth===item.id){
        const hanging=img(objectArt.tied,'mail-hanging','El paraguas abierto cuelga bajo '+item.label+'.');
        hanging.style.left=x+'%';hanging.style.top='45%';photo.append(hanging);
        if(!home&&!state.returned&&!memory.arrivalShown){
          memory.arrivalShown=true;
          const caught=img(objectArt.letter,'mail-caught');
          caught.style.left=x+'%';caught.style.top='56%';photo.append(caught);
        }
      }
    }
    if(!home&&state.hung&&!state.returned)for(const [i,item] of letters.entries()){
      target(item.id,item.label,[43,58,74][i]??60,76,envelopeArt(item),'envelope');
    }
    function invoke(action,extra={}){
      memory.pending=action;feedback.textContent='';
      return perform({id:action},extra);
    }
    function itemName(id){return invNames[id]||letter(id)?.label||id;}
    function equip(id){
      const old=memory.held;
      if(home&&((id==='thread'&&old==='umbrella')||(id==='umbrella'&&old==='thread'))){
        return invoke('atar-paraguas');
      }
      memory.verb='usar';memory.held=id;
      paint();feedback.textContent='Usar '+itemName(id)+'. Elige con qué objeto o lugar del túnel.';
    }
    function take(id){
      if(home&&id==='umbrella'&&!state.umbrella)return invoke('tomar-paraguas');
      if(home&&id==='thread'&&!state.thread)return invoke('tomar-hilo');
      if(home&&id==='tray'&&state.returned)return invoke('recoger-envio');
      if(!home&&id==='carbon'){equip(id);return;}
      if(!home&&letter(id)&&rubbed(id)){
        memory.pocket=id;equip(id);feedback.textContent=itemName(id)+' en la mano. Toca el tubo de retorno para enviarlo en la cápsula.';return;
      }
      feedback.textContent=letter(id)?'La cera está lisa. Frota el relieve con el carboncillo para poder distinguir este sobre.':
        mouth(id)?'Llevarte la pared entera exigiría bolsillos más grandes. Puedes examinar la boca.':
        id==='bookplate'?'El exlibris está pegado a la mesa. Puedes observar su marca aquí.':'La bandeja está vacía.';
    }
    function use(id){
      let held=memory.held;
      if(home&&state.tied&&!state.hung&&!held&&mouth(id))held='tied';
      if(id==='carbon'&&!home){equip('carbon');return;}
      if(held==='tied'&&home&&mouth(id)&&!state.hung)return invoke('colgar-paraguas',{mouth:id});
      if(held==='carbon'&&!home&&letter(id)&&!state.returned){
        if(!rubbed(id))return invoke('frotar-sobre',{letter:id});
        feedback.textContent='El calco ya muestra la marca de este sobre.';return;
      }
      if(!home&&id==='returnTube'&&letter(held)&&rubbed(held)&&!state.returned)return invoke('devolver-sobre',{letter:held});
      if(!held){feedback.textContent='Elige primero un objeto de tu inventario.';return;}
      feedback.textContent=held==='thread'?'El hilo no se ata solo, por mucho que lo mires. Prueba a combinarlo con el paraguas de tu inventario.':
        held==='carbon'?'Ese objeto ya tiene suficiente polvo. Busca un sobre con un relieve que puedas calcar.':
        held==='tied'?'Aquí sólo atraparía telarañas. Busca una boca por la que hayan caído recados.':
        'No encajan. El objeto sigue en tu inventario.';
    }
    function inspect(id){
      if(home&&id==='bookplate'&&book)return onRead?.(book);
      if(!home&&mouth(id)&&!examined(id))return invoke('examinar-boca',{mouth:id});
    }
    function interact(id){
      memory.target=id;feedback.textContent='';paint();
      if(memory.verb==='coger')return take(id);
      if(memory.verb==='usar')return use(id);
      return inspect(id);
    }
    function context(label,action){
      detail.append(button(label,'mansion-secondary mail-context-action',action));
    }
    function showDetail(){
      detail.replaceChildren();
      const id=memory.target;
      if(!id||!targets.has(id))return;
      detail.append(node('h4','mail-detail-title',targets.get(id).label));
      const copy=text=>detail.append(node('p','mail-description',text));
      if(id==='bookplate'){
        if(seal){detail.append(img(sealImage(seal,true),'mail-seal-image',''));copy(sealText(seal));}
        copy(solo?'Recuerda la marca para reconocer el sobre desde Casa abandonada.':'Describe a tu pareja los dibujos de los lados y la figura central.');return;
      }
      if(mouth(id)){
        const item=mouth(id);
        if(home){
          copy(state.hung&&state.mouth===id?'El paraguas queda abierto justo bajo esta boca.':
            'La insignia representa '+(item.icon==='pez'?'un ':'una ')+(emName[item.icon]||'figura')+'. Desde aquí los bordes del tubo están limpios.');
          if(state.tied&&!state.hung)context('Colgar el paraguas aquí',()=>invoke('colgar-paraguas',{mouth:id}));
        }else if(examined(id)&&item.trace){
          copy(item.text||traceText[item.trace]||item.trace);
        }else{
          copy('El interior queda en sombra. Acércate al reborde para ver lo que conserva.');
          context('Examinar el reborde',()=>invoke('examinar-boca',{mouth:id}));
        }
        return;
      }
      if(id==='umbrella'||id==='thread'){
        copy(id==='umbrella'?'La tela está entera, pero el mango está suelto. Abierto boca arriba podría recoger lo que caiga de un conducto.':
          'El hilo resiste un buen tirón. Hay bastante para suspender algo bajo las bocas.');
        context(id==='umbrella'?'Coger el paraguas':'Coger el carrete',()=>take(id));return;
      }
      if(id==='carbon'){
        copy('El carboncillo deja al descubierto los relieves al pasarlo de canto por el papel.');
        context('Usar el carboncillo',()=>equip('carbon'));return;
      }
      if(letter(id)){
        const data=letter(id);
        if(rubbed(id)&&data.seal){
          detail.append(img(sealImage(data.seal,false),'mail-seal-image',''));copy(sealText(data.seal));
          context('Coger este sobre',()=>take(id));
        }else{
          copy('La humedad ha borrado la tinta. Bajo el dedo se nota un relieve.');
          context('Frotar con el carboncillo',()=>{memory.held='carbon';memory.verb='usar';return invoke('frotar-sobre',{letter:id});});
        }return;
      }
      if(id==='returnTube'){
        copy(state.returned?'La cápsula ya viaja por el tubo.':'El conducto admite una cápsula de vidrio con un sobre dentro.');
        if(letter(memory.held)&&rubbed(memory.held)&&!state.returned)context('Enviar el sobre en la cápsula',()=>use(id));return;
      }
      if(id==='tray'){
        if(state.returned){
          copy(facts.delivery?.title||'Ha llegado una carta en la cápsula de vidrio.');
          if(facts.delivery?.text)copy(facts.delivery.text);
          context('Recoger la cápsula y la carta',()=>take(id));
        }else copy('Una bandeja acolchada espera la cápsula que llegue por el tubo de retorno.');
      }
    }
    function paint(){
      for(const [verb,control] of verbs)control.setAttribute('aria-pressed',String(verb===memory.verb));
      for(const [id,{hit}] of targets)hit.setAttribute('aria-pressed',String(id===memory.target));
      const previous=document.activeElement;
      const previousItem=inventory.contains(previous)?previous?.dataset?.item:null;
      inventory.replaceChildren(node('strong','mail-inventory-title','Inventario'));
      const items=heldItems();
      if(!items.length)inventory.append(node('span','mail-empty','Sin objetos en la mano.'));
      for(const id of items){
        const slot=button('','mail-item',()=>equip(id));slot.dataset.item=id;
        slot.setAttribute('aria-pressed',String(memory.held===id));
        slot.append(img(letter(id)?envelopeArt(letter(id)):objectArt[id],'mail-item-icon'),node('span',null,itemName(id)));inventory.append(slot);
        if(id===previousItem)slot.focus();
      }
      showDetail();
    }
    for(const [verb,name] of [['mirar','Mirar'],['coger','Coger'],['usar','Usar']]){
      const control=button(name,'mail-verb',()=>{
        memory.verb=verb;if(verb!=='usar')memory.held=null;paint();
        feedback.textContent=verb==='usar'?'Elige un objeto de tu inventario y después el lugar donde usarlo.':'Elige un punto del túnel para '+verb+'.';
      });
      control.dataset.verb=verb;verbs.set(verb,control);toolbar.append(control);
    }
    if(memory.pending==='atar-paraguas'&&state.tied)feedback.textContent='Has atado el hilo al paraguas. Ya puedes colgarlo bajo una boca.';
    if(memory.pending==='colgar-paraguas'&&state.hung)feedback.textContent='El paraguas ha quedado suspendido con la tela abierta.';
    if(memory.pending==='frotar-sobre'&&rubbed(memory.target))feedback.textContent='El carboncillo ha sacado a la luz la marca del sobre.';
    if(memory.pending==='devolver-sobre'&&state.returned)feedback.textContent='La cápsula se desliza por el tubo de retorno.';
    memory.pending=null;
    paint();box.append(guide,toolbar,photo,inventory,feedback,detail);return box;
  }
  window.MansionCorreo=Object.freeze({evidence,thumbnail,scene});
})();
