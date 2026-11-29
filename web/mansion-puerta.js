(() => {
  'use strict';
  const e=(tag,cls,text)=>{
    const node=document.createElement(tag);if(cls)node.className=cls;
    if(text!==undefined&&text!==null)node.textContent=text;return node;
  };
  const key=(text,run,cls='door-command')=>{
    const node=e('button',cls,text);node.type='button';node.addEventListener('click',run);return node;
  };
  function note(title,text){
    const box=e('aside','door-paper');
    box.append(e('h5',null,title),e('p',null,text));return box;
  }
  function shaft(house,state){
    const well=e('ol','door-shaft');
    well.setAttribute('aria-label','Corte vertical del montacartas');
    for(const stop of [...house.stops].sort((a,b)=>b.id-a.id).concat({id:0,label:'Mesa de clasificación'})){
      const floor=e('li','door-landing'),aligned=Number(stop.id)===Number(state.notch);
      floor.dataset.cabin=String(aligned);floor.append(e('span','door-floor-name',stop.label));
      const carriage=e('span','door-carriage',aligned?'Cabina':'');
      if(!aligned)carriage.setAttribute('aria-hidden','true');
      floor.append(carriage);well.append(floor);
    }
    return well;
  }
  function lift(section,house,state,send,draft){
    section.append(e('h4',null,'El puesto de la polea'),e('p','door-intro','Describe la mitad de sello que conserva el escritorio. Envía la cabina a un descansillo y pregunta qué mirilla queda enfrente.'));
    const grid=e('div','door-grid'),desk=e('div','door-desk');
    grid.append(shaft(house,state),desk);section.append(grid);
    desk.append(note('El resguardo de Ada',house.stub));
    const stage=e('p','door-readout');stage.setAttribute('role','status');
    const sent=state.phase==='in-transit',arrived=state.phase==='at-desk';
    stage.textContent=arrived?'La cabina ha vuelto al escritorio con un envío.':sent?'La otra casa ha colocado un envío en la cabina.':
      state.phase==='at-window'?'La cabina está detenida ante un descansillo.':'La cabina espera vacía en el escritorio.';
    desk.append(stage);
    if(!arrived&&!sent){
      const floors=e('fieldset','door-choices');floors.append(e('legend',null,'Enviar la cabina a un descansillo'));
      for(const stop of house.stops){
        const selected=Number(stop.id)===Number(state.notch);
        const lever=key(stop.label,()=>send('puerta-subir',{notch:Number(stop.id)}),'door-stop');
        lever.setAttribute('aria-pressed',String(selected));lever.disabled=selected;
        floors.append(lever);
      }
      desk.append(floors);
      if(state.phase==='at-window')desk.append(key('Recoger la cabina vacía',()=>send('puerta-bajar'),'door-back'));
    }
    if(sent)desk.append(key('Bajar la cabina al escritorio',()=>send('puerta-bajar')));
    if(!arrived)return;
    if(house.parcel)desk.append(note('Envío recibido',house.parcel.label));
    desk.append(e('p',null,'Pide el trazo que acompañaba al envío en la otra casa. Compáralo con el libro de resguardos antes de abrir el cierre.'));
    const list=e('fieldset','door-receipts');list.append(e('legend',null,'Libro de resguardos'));
    let choice=house.receipts.find(item=>item.id===draft.receipt);
    const check=key('Cotejar con el libro',()=>{if(choice)return send('puerta-cotejar',{receipt:choice.id});});check.disabled=!choice;
    for(const item of house.receipts){
      const label=e('label','door-receipt'),radio=e('input');radio.type='radio';radio.name='puerta-resguardo';
      radio.value=item.id;radio.checked=choice===item;
      radio.addEventListener('change',()=>{if(!radio.checked)return;choice=item;draft.receipt=item.id;check.disabled=false;});
      label.append(radio,e('span',null,item.label),e('small',null,item.mark));list.append(label);
    }
    desk.append(list,check,key('Devolver el envío a su hueco',()=>{delete draft.receipt;return send('puerta-devolver');},'door-back'));
  }
  function windows(section,house,state,send){
    section.append(e('h4',null,'Las mirillas del tabique'),e('p','door-intro','Levanta las tapas y compara sus sellos con el resguardo del otro escritorio. Di ante qué mirilla se detiene la cabina y pide que cambien la altura hasta que llegue a tu envío.'));
    if(house.note)section.append(note('Anotación junto al conducto',house.note));
    const list=e('div','door-windows');section.append(list);
    for(const item of house.windows){
      const box=e('article','door-window');box.dataset.open=String(Boolean(item.inspected));box.dataset.aligned=String(Boolean(item.aligned));
      box.append(e('h5',null,item.label));
      const cavity=e('div','door-cavity');cavity.setAttribute('aria-hidden','true');cavity.append(e('span','door-envelope'));box.append(cavity);
      const pin=e('p','door-alignment',item.aligned?'Cabina alineada':'Hueco sin cabina');box.append(pin);
      if(item.inspected){
        if(item.seal)box.append(e('p','door-mark','Sello · '+item.seal));
        if(item.trace)box.append(e('p','door-mark','Trazo · '+item.trace));
      }else box.append(key('Examinar '+item.label.toLocaleLowerCase('es'),()=>send('puerta-mirar',{window:item.id}),'door-back'));
      if(item.inspected&&item.aligned&&!house.loaded&&state.phase==='at-window'){
        box.append(key('Cargar este envío',()=>send('puerta-cargar',{window:item.id})));
      }
      list.append(box);
    }
    if(house.loaded||state.phase==='at-desk')section.append(e('p','door-readout','El envío está en la cabina. Comunica el trazo a la casa habitada para que puedan cotejarlo con el libro.'));
  }
  function render({mission,world,perform,draft={}}){
    const state=mission?.door,house=state?.houses?.[world];
    if(!house||!['A','B'].includes(world))return null;
    const frame=e('section','door-game');frame.dataset.world=world;
    const send=(id,fields={})=>perform({id},{...fields,revision:state.revision});
    if(world==='A')lift(frame,house,state,send,draft);else windows(frame,house,state,send);
    return frame;
  }
  window.MansionPuerta=Object.freeze({render});
})();
