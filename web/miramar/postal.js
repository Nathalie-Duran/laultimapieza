// La otra hija · Sesión 1. The host owns the two roles, audio and progression.
export function postal(host,{role,solo,onReady,onSwitch,onHome,onSound,onJournal,onCheck,onSave=()=>{},sound,progress={}}) {
  const doc=host.ownerDocument, marcos=role==='b';
  const tools=['Girar','Lupa','Luz rasante','Pinzas'];
  const sceneName=['','El escritorio de Clara','La postal de Vera','El archivo de Marcos'];
  const description=['',
    'Llueve sobre Barcelona. En la mesa hay una postal con un retrato junto al faro, una lupa, un ordenador, un móvil y un diario.',
    'Vera sonríe con los labios cerrados y la cabeza inclinada. Sostiene un periódico. Una lupa de latón cubre un borde del papel.',
    'Mesa de luz con cuatro negativos en vertical, una copia del retrato y una ficha con tres montajes.'];
  const initial=['','Clara · He recibido una foto de Vera. Sigue teniendo once años.',
    'Clara · ¿Qué sostiene Vera? Compara la foto con el archivo de Marcos.',
    'Marcos · Pregunta a Clara hacia dónde inclina Vera la cabeza y si se ríe o sonríe.'];
  const scene=marcos?3:progress.postalOpen?2:1;
  const clippings=progress.clippings??={};
  // Only retain completed stages accompanied by their returned evidence.
  progress.paper=!!clippings.pinzas_etiqueta;
  progress.film=!!clippings.toma_ficha;
  progress.log=!!clippings.caja_entrega;
  const savedTool=marcos?'marcosTool':'claraTool';
  let tool=scene===1?'':progress[savedTool]||'';
  const element=(tag,cls,text)=>{
    const node=doc.createElement(tag);
    if(cls)node.className='p87-'+cls;
    if(text!=null)node.textContent=text;
    return node;
  };
  const area=element('section','play'),stage=element('div','stage'),bar=element('div','bar');
  const msg=element('p','msg'),panel=element('dialog','dialog'),actions=element('div','actions');
  const beam=element('div','beam'),lens=element('div','lens'),photo=element('img','photo');
  const fold=element('span','fold'),grip=element('span','grip'),route=element('ol','route');
  route.setAttribute('aria-label','Tu investigación');
  function milestones(){
    const steps=marcos?['Negativos','Ficha de taller','Entrega']:['Postal','Recorte','Reserva'];
    const active=marcos?progress.log?2:progress.film?1:0:progress.paper?2:progress.found?1:0;
    route.replaceChildren(...steps.map((text,index)=>{
      const step=element('li',index<active?'visited':'step',text);
      if(index===active)step.setAttribute('aria-current','step');
      return step;
    }));
  }
  milestones();
  area.setAttribute('aria-label',sceneName[scene]);
  stage.setAttribute('role','group');stage.setAttribute('aria-label',sceneName[scene]);
  msg.setAttribute('role','status');msg.setAttribute('aria-live','polite');msg.tabIndex=-1;
  msg.id='p87-msg';
  panel.setAttribute('aria-labelledby','p87-heading');
  actions.setAttribute('role','group');actions.setAttribute('aria-label','Acciones de la escena');
  photo.src='/miramar/foto'+scene+'.jpg';photo.alt=description[scene];photo.draggable=false;
  photo.width=1672;photo.height=941;
  beam.hidden=true;lens.hidden=true;
  beam.setAttribute('aria-hidden','true');lens.setAttribute('aria-hidden','true');
  fold.hidden=grip.hidden=true;
  for(const node of [grip,fold])node.setAttribute('aria-hidden','true');
  stage.append(photo,beam,fold,grip,lens);bar.append(route,msg,actions);area.append(stage,bar,panel);
  host.replaceChildren(area);
  const say=text=>{if(msg.textContent!==text)msg.textContent=text;};
  // Only the current move goes to the host. A failed connection must never
  // turn a valid move into a misleading clue or a completed challenge.
  let busy=false;
  async function check(picks,success,failure){
    if(busy)return;
    busy=true;
    area.setAttribute('aria-busy','true');
    let response;
    try {response=await onCheck(picks);}
    catch {response=null;}
    finally {busy=false;area.removeAttribute('aria-busy');}
    if(!host.contains(area))return;
    if(response?.ok===true&&response.found){
      Object.assign(clippings,response.found);
      success();milestones();onSave();
    }
    else if(response?.ok===false)failure();
    else say('No he podido comprobar la pista. Vuelve a intentarlo en unos segundos.');
  }
  function button(parent,name,handler,cls='button'){
    const b=element('button',cls);
    b.type='button';
    if(cls==='spot'){
      b.setAttribute('aria-label',name);
      b.tabIndex=-1; // Each photographic target has a full-sized text control as well.
    }else b.textContent=name;
    b.addEventListener('click',event=>{if(!busy)handler(event);});parent.append(b);return b;
  }
  function spot(name,x,y,width,height,fn){
    const b=button(stage,name,fn,'spot');
    Object.assign(b.style,{left:x+'%',top:y+'%',width:width+'%',height:height+'%'});
    return b;
  }
  function pop(title,body,options=[],style=''){
    panel.dataset.sheet=style;
    const heading=element('h2','heading',title);
    heading.id='p87-heading';
    const text=element('p','copy',body),buttons=element('div','answers');
    if(title==='Reverso de la postal')text.classList.add('p87-letter');
    panel.replaceChildren(element('small','chapter','La otra hija · Sesión 1'),heading,text,buttons);
    for(const [label,fn,decorate] of options){
      const control=button(buttons,label,()=>{panel.close();fn();});
      if(decorate)decorate(control);
    }
    button(buttons,'Volver',()=>panel.close(),'cancel');
    panel.showModal();
  }
  function view(open,chosen=''){
    progress.postalOpen=open;progress.claraTool=chosen;
    onSave();
    postal(host,{role,solo,onReady,onSwitch,onHome,onSound,onJournal,onCheck,onSave,sound,progress});
    host.querySelector('.p87-msg')?.focus({preventScroll:true});
  }
  function hint(){
    const clue=marcos
      ? progress.film?clippings.toma_pista
        :'¿Qué sujetaba Vera antes de que alguien añadiera la portada de hoy? Fíjate en la inclinación de la cabeza.'
      : progress.paper?clippings.pinzas_pista
        :progress.found?'Con las pinzas, toca dentro de la lupa de latón. Marcos puede indicarte la dirección.'
        :'En la postal, elige Luz rasante y mueve la luz dentro de la lupa de latón.';
    pop('Una pista',clue,solo&&onSwitch?[[marcos?'Ver a Clara':'Ver a Marcos',onSwitch]]:[]);
  }
  function journal(){
    if(onJournal)return onJournal();
    const entry=marcos
      ?progress.log?clippings.caja_resumen
        :progress.film?clippings.toma_resumen:'Localizar la toma que coincide con la postal.'
      :progress.paper?clippings.pinzas_etiqueta
        :progress.found?'Hay una esquina levantada. Marcos tiene la ficha del montaje.'
        :'3 de noviembre de 2026 · El día 14 demuelen el faro. ¿Quién ha cambiado la fotografía?';
    pop('Diario de investigación',entry,marcos?[]:[['Examinar postal',()=>view(true)]]);
  }
  function negatives(){
    pop('Serie 14 · Cuatro tomas','Compara la inclinación de la cabeza y la sonrisa con la postal. Cuenta desde arriba, incluido el faro.',
      [1,2,3,4].map(n=>['Toma '+n,()=>frame(n-1),control=>{
        const slide=element('span','slide');
        slide.setAttribute('aria-hidden','true');
        // The original film strip is oblique. Centre each frame individually.
        slide.style.backgroundPosition=['17.9% 24%','16.8% 39.2%','15.7% 56%','14.3% 74%'][n-1];
        control.prepend(slide);
      }]),'film');
  }
  function frame(i){
    check(['toma',i+1],()=>{
      progress.film=true;
      say(clippings.toma_aviso);
      pop(clippings.toma_titulo,clippings.toma_hallazgo,[['Leer ficha',record]]);
    },()=>pop('Toma '+(i+1),'La postura no coincide. Pide a Clara que te describa la sonrisa de Vera y cómo inclina la cabeza.',[['Revisar tira',negatives]]));
  }
  function record(){
    if(!progress.film)return negatives();
    pop('Copias de ventana',clippings.toma_ficha,
      [['Buscar en el índice',index],...(solo&&onSwitch?[['Ver a Clara',onSwitch]]:[])],'card');
  }
  function index(){
    pop('Índice del estudio','¿Qué caja y qué símbolo figuran en el recorte?',
      ['Golondrina','Gaviota'].flatMap(bird=>[2,7].map(n=>[bird+' · '+n,()=>{
        check(['caja',bird,n],()=>{
          progress.log=true;delivery();
          deliveryButton.hidden=false;say(clippings.caja_aviso);
        },()=>pop('Caja de paisajes','Solo contiene vistas del puerto. Comprueba los dos datos.',[['Revisar',index]]));
      }])),'index');
  }
  function delivery(){
    pop(clippings.caja_titulo,clippings.caja_entrega,
      [['Abrir ficha de entrega',()=>onReady()]],'card');
  }
  function note(){
    pop('Reservas del Miramar',clippings.pinzas_pregunta,
      [14,24,27,42].map(n=>['Hab. '+n,()=>check(['reserva',n],()=>onReady(),()=>say('Esa habitación está vacía. Comprueba la ficha de entrega.'))]),'index');
  }
  function reveal(){
    progress.paper=true;
    if(!stage.querySelector('.p87-peel'))button(stage,clippings.pinzas_etiqueta,note,'peel');
    fold.hidden=true;
    say(clippings.pinzas_aviso);
    choose('');
    area.querySelector('.p87-reservations').hidden=false;
  }
  const directions=[
    ['N','Arriba','↑'],['NE','Diagonal hacia arriba y a la derecha','↗'],
    ['E','Derecha','→'],['SE','Diagonal hacia abajo y a la derecha','↘'],
    ['S','Abajo','↓'],['SO','Diagonal hacia abajo y a la izquierda','↙'],
    ['O','Izquierda','←'],['NO','Diagonal hacia arriba y a la izquierda','↖']
  ];
  function pull(index){
    check(['pinzas',directions[index][0]],reveal,()=>{
      say('El papel ofrece resistencia. Prueba otra dirección con las pinzas.');
      if(!area.closest('.lup-still,[data-still=true]')&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        fold.animate?.([{transform:'translateX(-20%)'},{transform:'translateX(20%)'},{transform:'none'}],{duration:190});
    });
  }
  function compass(){
    pop('¿Hacia dónde tiro?','Elige la dirección que indica la ficha de Marcos.',[7,0,1,6,2,5,4,3].map(i=>{
      const [,label,arrow]=directions[i];
      return [arrow,()=>pull(i),control=>{
        control.setAttribute('aria-label',label);control.title=label;
      }];
    }),'compass');
  }
  const isFold=(x,y)=>scene===2&&x>53&&x<71&&y>37&&y<64;
  function inspect(x,y,press=false){
    if(!tool||y<12||y>88||x<0||x>100)return;
    const hit=isFold(x,y);
    if(tool==='Lupa'){
      const {width,height}=stage.getBoundingClientRect();
      const radius=lens.offsetWidth/2;
      Object.assign(lens.style,{left:x+'%',top:y+'%',backgroundImage:'url("'+photo.src+'")',
        backgroundSize:width*2.35+'px auto',
        backgroundPosition:(radius-x*width*.0235)+'px '+(radius-y*height*.0235)+'px'});
      if(hit&&!progress.paper)say('Dos sombras en la esquina. Prueba a iluminar el borde de lado.');
    }else if(tool==='Luz rasante'){
      beam.style.background='radial-gradient(circle at '+x+'% '+y+'%,#fff8cd 4%,#67533d 38%,#473c32)';
      if(hit&&!progress.paper){
        if(!progress.found){progress.found=true;milestones();onSave();}
        fold.hidden=false;
        say('Este borde se despega del papel. ¿Qué indica la ficha de Marcos?');
      }
    }else if(tool==='Pinzas'&&press){
      if(progress.paper)return note();
      if(!progress.found)return say('Necesito localizar primero el borde suelto con la luz rasante.');
      if(!hit)return say('Aquí el papel sigue unido. Busca la esquina levantada.');
      compass();
    }
  }
  function point(event,press){
    const rect=stage.getBoundingClientRect();
    inspect((event.clientX-rect.left)*100/rect.width,(event.clientY-rect.top)*100/rect.height,press);
  }
  // A tap opens the same control used by keyboard users. Dragging gives
  // tactile feedback without requiring precision on a small touch screen.
  function tweezers(target){
    let start=null;
    target.addEventListener('pointerdown',event=>{
      if(tool!=='Pinzas'||busy||!progress.found||progress.paper||!event.isPrimary||event.button!==0)return;
      const box=stage.getBoundingClientRect(),x=event.clientX-box.left,y=event.clientY-box.top;
      if(!isFold(100*x/box.width,100*y/box.height))return;
      start={id:event.pointerId,x:event.clientX,y:event.clientY};
      target.setPointerCapture(event.pointerId);
      Object.assign(grip.style,{left:x+'px',top:y+'px',width:'0px'});
    });
    target.addEventListener('pointermove',event=>{
      if(start?.id!==event.pointerId)return;
      const x=event.clientX-start.x,y=event.clientY-start.y;
      grip.hidden=false;
      grip.style.width=Math.hypot(x,y)+'px';
      grip.style.transform='rotate('+Math.atan2(y,x)+'rad)';
    });
    const reset=()=>{start=null;grip.hidden=true;};
    target.addEventListener('lostpointercapture',reset);
    target.addEventListener('pointercancel',reset);
    target.addEventListener('pointerup',event=>{
      if(start?.id!==event.pointerId)return;
      const x=event.clientX-start.x,y=event.clientY-start.y;
      reset();
      if(Math.hypot(x,y)<15)return;
      // Suppress only the synthetic click following this completed drag.
      const cancel=e=>e.stopImmediatePropagation();
      target.addEventListener('click',cancel,{once:true,capture:true});
      setTimeout(()=>target.removeEventListener('click',cancel,true),350);
      pull((8+Math.round(Math.atan2(x,-y)*4/Math.PI))%8);
    });
  }
  const marked=[];
  function toolButton(name,control){
    marked.push([name,control]);control.setAttribute('aria-pressed','false');
  }
  const targets=element('div','targets');
  let deliveryButton;
  function choose(name){
    if(name==='Girar')return pop('Reverso de la postal','Clara, mamá tenía razón. Papá sabe dónde estoy. El día 14 van a demoler el faro. Ven sola. Y recuerda lo que hicimos con el pájaro.\n\nV.');
    tool=name;
    progress[savedTool]=name;
    lens.hidden=name!=='Lupa';beam.hidden=name!=='Luz rasante';
    stage.classList.toggle('p87-tracking',!!name);
    fold.hidden=!progress.found||!!progress.paper;
    marked.forEach(([label,b])=>b.setAttribute('aria-pressed',String(label===name)));
    targets.hidden=!name;
    if(!name)return;
    say(name==='Lupa'?'Desliza la lupa sobre la imagen para ampliar los detalles.'
      :name==='Pinzas'?'Arrastra desde la esquina levantada o tócala para elegir la dirección.'
      :'Mueve la luz sobre los bordes del periódico y toca donde veas el corte.');
    if(name!=='Pinzas')inspect(45,34);
  }
  function targetControls(points){
    targets.hidden=true;
    targets.append(element('span','target-label','Aplicar herramienta en'));
    for(const [label,x,y,detail] of points){
      button(targets,label,()=>{
        if(tool!=='Pinzas'&&(marcos||x<53))say(detail);
        inspect(x,y,true);
      });
    }
    bar.append(targets);
  }
  function pause(){
    pop('Pausa','Sesión 1 · '+sceneName[scene],onHome?[['Ir al inicio',onHome]]:[]);
  }
  say(initial[scene]);
  if(scene===1){
    const rain=element('div','rain');rain.setAttribute('aria-hidden','true');
    for(let i=0;i<36;i++){
      const drop=element('i','drop');
      drop.style.left=Math.random()*100+'%';drop.style.animationDelay=-Math.random()*2+'s';rain.append(drop);
    }
    stage.append(rain);
    const objects=[
      ['Examinar postal',34,48,34,32,()=>view(true)],
      ['Lupa',15,60,17,29,()=>view(true,'Lupa')],
      ['Lámpara',24,10,16,30,()=>view(true,'Luz rasante')],
      ['Ordenador',0,21,24,38,()=>pop('Archivo familiar','San Elías · Noviembre de 1999. Papá guardaba varias tomas de cada retrato en una misma tira.')],
      ['Móvil',0,68,13,22,()=>pop('Marcos · Mensaje','Estoy en el estudio de tu padre. Dime cómo sale Vera y buscaré la foto original.')],
      ['Mesa de luz',71,39,28,21,()=>pop('Negativos','Solo tengo paisajes. Los retratos se quedaron en San Elías.')],
      ['Cajón',76,88,22,12,()=>pop('Cajón','Entre los sobres hay un papel escrito a mano. «Las copias de ventana no se abren a la fuerza. Consultar la ficha del estudio».')],
      ['Cámara',75,23,14,13,()=>pop('Cámara','El compartimento del carrete está vacío.')],
      ['Diario',80,65,18,18,journal],
      ['Inventario',33,91,12,7,()=>pop('Inventario','Postal de Vera · Lupa · Pinzas'+(progress.paper?' · Recorte de la postal':''))]
    ];
    for(const data of objects)spot(...data);
    spot('Diario',45,91,12,7,journal);spot('Pistas',57,91,10,7,hint);
    spot(sound?'Silenciar':'Sonido',90,1,5,8,()=>onSound?.());
    spot('Pausa',95,1,5,8,pause);
    button(actions,objects[0][0],objects[0][5]);
    button(actions,'Explorar escritorio',()=>pop('El escritorio de Clara','Elige un objeto para examinarlo.',objects.slice(1).map(item=>[item[0],item[5]])));
  }else{
    spot('Cerrar',94,0,6,11,()=>marcos?journal():view(false));
    for(const type of ['pointermove','pointerdown'])stage.addEventListener(type,event=>{
      if(!panel.open&&tool)point(event,false);
    });
    if(!marcos){
      tools.forEach((name,i)=>{
        const run=()=>choose(name);
        const control=spot(name,[26,37,48,63][i],90,[11,11,15,12][i],10,run);
        const alt=button(actions,name,run);
        if(i>0){toolButton(name,control);toolButton(name,alt);}
      });
      tweezers(spot('Inspeccionar fotografía',10,14,77,75,event=>{
        if(!tool)return say('Elige una herramienta de la barra inferior.');
        point(event,true);
      }));
      const reservations=button(actions,'Leer el recorte',note);
      reservations.classList.add('p87-reservations');reservations.hidden=true;
      button(actions,'Escritorio',()=>view(false));
      targetControls([['Faro',31,30,'El faro queda detrás de Vera.'],['Retrato',46,33,'Vera sonríe con los labios cerrados y la cabeza inclinada.'],
        ['Periódico',48,67,'El recorte de prensa parece más reciente que el retrato.'],['Lupa de latón',65,51,'']]);
      if(progress.paper)reveal();
    }else{
      spot('Negativos',30,90,16,10,negatives);
      toolButton('Lupa',spot('Lupa',46,90,10,10,()=>choose('Lupa')));
      spot('Ficha de taller',56,90,15,10,record);spot('Abrir ficha',74,19,22,49,record);
      for(let i=0;i<4;i++)spot('Fotograma '+(i+1),14-i,20+15*i,10,14,()=>frame(i));
      spot('Examinar copia',26,22,45,54,()=>{if(tool!=='Lupa')negatives();});
      button(actions,'Negativos',negatives);
      toolButton('Lupa',button(actions,'Lupa',()=>choose('Lupa')));
      button(actions,'Ficha de taller',record);
      deliveryButton=button(actions,'Ficha de entrega',delivery);
      deliveryButton.hidden=!progress.log;
      targetControls([['Tira de negativos',19,55,'Hay cuatro tomas, incluido el faro.'],['Retrato',51,34,'Vera tiene la cabeza inclinada y sonríe con los labios cerrados.'],
        ['Cartulina',53,58,clippings.toma_resumen||'Compara lo que sujeta Vera con la postal de Clara.'],['Ficha',83,38,'La ficha de taller distingue tres tipos de montaje.']]);
      if(progress.film)say(progress.log?clippings.caja_aviso:clippings.toma_aviso);
    }
    if(tool)choose(tool);
  }
  if(scene!==1)button(actions,'Diario',journal);
  button(actions,'Pista',hint);
}
