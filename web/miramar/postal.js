// La otra hija · Sesión 1. The host owns the two roles, audio and progression.
export function postal(host,{role,solo,onReady,onSwitch,onHome,onSound,onJournal,sound,progress={}}) {
  const doc=host.ownerDocument, marcos=role==='b';
  const tools=['Girar','Lupa','Luz rasante','Pinzas'];
  const sceneName=['','El escritorio de Clara','La postal de Vera','El archivo de Marcos'];
  const description=['',
    'Llueve sobre Barcelona. En la mesa hay una postal con un retrato junto al faro, una lupa, un ordenador, un móvil y un diario.',
    'Vera sonríe con los labios cerrados y la cabeza inclinada. Sostiene un periódico. Una lupa de latón cubre el borde superior derecho del papel.',
    'Mesa de luz con cuatro negativos en vertical, una copia del retrato y una ficha con tres montajes. En la copia Vera sostiene una cartulina.'];
  const initial=['','Clara · He recibido una foto de Vera. Sigue teniendo once años.',
    'Clara · ¿Qué sostiene Vera? Compara la foto con el archivo de Marcos.',
    'Marcos · Pregunta a Clara hacia dónde inclina Vera la cabeza y si se ríe o sonríe.'];
  const scene=marcos?3:progress.postalOpen?2:1;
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
  stage.append(photo,beam,lens);bar.append(msg,actions);area.append(stage,bar,panel);
  host.replaceChildren(area);
  const say=text=>{if(msg.textContent!==text)msg.textContent=text;};
  function button(parent,name,handler,cls='button'){
    const b=element('button',cls);
    b.type='button';
    if(cls==='spot'){
      b.setAttribute('aria-label',name);
      b.tabIndex=-1; // Each photographic target has a full-sized text control as well.
    }else b.textContent=name;
    b.addEventListener('click',handler);parent.append(b);return b;
  }
  function spot(name,x,y,width,height,fn){
    const b=button(stage,name,fn,'spot');
    Object.assign(b.style,{left:x+'%',top:y+'%',width:width+'%',height:height+'%'});
    return b;
  }
  function pop(title,body,options=[]){
    const heading=element('h2','heading',title);
    heading.id='p87-heading';
    const text=element('p','copy',body),buttons=element('div','answers');
    if(title==='Reverso de la postal')text.classList.add('p87-letter');
    panel.replaceChildren(element('small','chapter','La otra hija · Sesión 1'),heading,text,buttons);
    for(const [label,fn] of options)button(buttons,label,()=>{panel.close();fn();});
    button(buttons,'Volver',()=>panel.close(),'cancel');
    panel.showModal();
  }
  function view(open,chosen=''){
    progress.postalOpen=open;progress.claraTool=chosen;
    postal(host,{role,solo,onReady,onSwitch,onHome,onSound,onJournal,sound,progress});
    host.querySelector('.p87-msg')?.focus({preventScroll:true});
  }
  function hint(){
    const clue=marcos
      ? progress.film?'Abre la ficha de taller y pregunta a Clara por el símbolo y el número que esconde la postal.'
        :'Busca en la tira la sonrisa con los labios cerrados y la cabeza inclinada.'
      : progress.paper?'Pulsa el recorte y pregunta por la habitación que figura en la ficha.'
        :progress.found?'Con las pinzas, toca dentro de la lupa de latón. Marcos puede indicarte la dirección.'
        :'En la postal, elige Luz rasante y mueve la luz dentro de la lupa de latón.';
    pop('Una pista',clue,solo&&onSwitch?[[marcos?'Ver a Clara':'Ver a Marcos',onSwitch]]:[]);
  }
  function journal(){
    if(onJournal)return onJournal();
    const entry=marcos
      ?progress.log?'Serie 14 · Toma 3. La ficha de entrega indica Hotel Miramar, habitación 24.'
        :progress.film?'Serie 14 · Toma 3. La cartulina estaba en blanco.':'Localizar la toma que coincide con la postal.'
      :progress.paper?'Reverso del recorte · Golondrina, caja 7.'
        :progress.found?'La esquina superior derecha está levantada. Marcos tiene la ficha del montaje.'
        :'3 de noviembre de 2026 · El día 14 demuelen el faro. ¿Quién ha cambiado la fotografía?';
    pop('Diario de investigación',entry,marcos?[]:[['Examinar postal',()=>view(true)]]);
  }
  function negatives(){
    pop('Serie 14 · Cuatro tomas','Compara la inclinación de la cabeza y la sonrisa con la postal. Cuenta desde arriba, incluido el faro.',
      [1,2,3,4].map(n=>['Toma '+n,()=>frame(n-1)]));
  }
  function frame(i){
    const other=['Solo aparece el faro.','Vera tiene la barbilla levantada.','','Vera está riendo a carcajadas.'];
    if(i!==2)return pop('Toma '+(i+1),other[i]+' Comprueba la pose con Clara.',[['Revisar tira',negatives]]);
    progress.film=true;
    say('Marcos · Fotograma 3 confirmado. Abre la ficha de taller.');
    pop('La toma coincide','En el original de 1999 Vera sostiene una cartulina en blanco. Pide a Clara que busque una esquina despegada con la luz rasante.',[['Leer ficha',record]]);
  }
  function record(){
    if(!progress.film)return negatives();
    pop('Copias de ventana','La marca de la esquina superior derecha identifica el tercer montaje. Si Clara confirma que está levantada, debe tirar en diagonal hacia arriba y a la derecha. Pregúntale qué hay escrito detrás del recorte.',
      [['Buscar en el índice',index],...(solo&&onSwitch?[['Ver a Clara',onSwitch]]:[])]);
  }
  function index(){
    pop('Índice del estudio','¿Qué caja y qué símbolo figuran en el recorte?',
      ['Golondrina · 2','Gaviota · 7','Golondrina · 7','Gaviota · 2'].map((choice,i)=>[choice,()=>{
        if(i!==2)return pop('Caja de paisajes','Solo contiene vistas del puerto. Comprueba los dos datos.',[['Revisar',index]]);
        progress.log=true;delivery();
      }]));
  }
  function delivery(){
    pop('Caja 7 · Golondrina','Dentro hay una ficha de entrega del 2 de noviembre de 2026. Destino de la copia\nHotel Miramar, habitación 24.\nDíselo a Clara para que consulte su reserva.',
      [['Abrir ficha de entrega',()=>onReady()]]);
  }
  function note(){
    pop('Reservas del Miramar','¿A qué habitación enviaron la copia? Marcos tiene el índice del estudio.',
      [14,24,27,42].map(n=>['Hab. '+n,()=>n===24?onReady():say('Esa habitación está vacía. Comprueba la ficha de entrega.')]));
  }
  function reveal(){
    progress.paper=true;
    if(!stage.querySelector('.p87-peel'))button(stage,'Golondrina · Caja 7',note,'peel');
    say('Clara · Lee el recorte a Marcos. Tócalo para consultar las reservas.');
    choose('');
    area.querySelector('.p87-reservations').hidden=false;
  }
  function pull(){
    const wrong=()=>say('El papel ofrece resistencia. Prueba otra dirección con las pinzas.');
    pop('¿Hacia dónde tiro?','Consulta la orientación del montaje con Marcos.',
      [['Derecha',wrong],['Arriba',wrong],['Diagonal hacia arriba y a la derecha',reveal]]);
  }
  function inspect(x,y,press=false){
    if(!tool||y<12||y>88||x<0||x>100)return;
    const hit=scene===2&&x>53&&x<70&&y>37&&y<63;
    if(tool==='Lupa'){
      const {width,height}=stage.getBoundingClientRect();
      const radius=lens.offsetWidth/2;
      Object.assign(lens.style,{left:x+'%',top:y+'%',backgroundImage:'url("'+photo.src+'")',
        backgroundSize:width*2.35+'px auto',
        backgroundPosition:(radius-x*width*.0235)+'px '+(radius-y*height*.0235)+'px'});
      if(hit&&!progress.paper)say('Se ve un corte en el papel. Prueba a iluminar ese borde de lado.');
    }else if(tool==='Luz rasante'){
      beam.style.background='radial-gradient(circle at '+x+'% '+y+'%,#fff8cd 4%,#67533d 38%,#473c32)';
      if(hit&&!progress.paper){
        progress.found=true;
        say('La esquina superior derecha está levantada. ¿Qué indica la ficha de Marcos?');
      }
    }else if(tool==='Pinzas'&&press){
      if(progress.paper)return note();
      if(!progress.found)return say('Necesito localizar primero el borde suelto con la luz rasante.');
      if(!hit)return say('Aquí el papel sigue unido. Busca la esquina levantada.');
      pull();
    }
  }
  function point(event,press){
    const rect=stage.getBoundingClientRect();
    inspect((event.clientX-rect.left)*100/rect.width,(event.clientY-rect.top)*100/rect.height,press);
  }
  const marked=[];
  function toolButton(name,control){
    marked.push([name,control]);control.setAttribute('aria-pressed','false');
  }
  const targets=element('div','targets');
  function choose(name){
    if(name==='Girar')return pop('Reverso de la postal','Clara, mamá tenía razón. Papá sabe dónde estoy. El día 14 van a demoler el faro. Ven sola. Y recuerda lo que hicimos con el pájaro.\n\nV.');
    tool=name;
    progress[savedTool]=name;
    lens.hidden=name!=='Lupa';beam.hidden=name!=='Luz rasante';
    stage.classList.toggle('p87-tracking',!lens.hidden||!beam.hidden);
    marked.forEach(([label,b])=>b.setAttribute('aria-pressed',String(label===name)));
    targets.hidden=!name;
    if(!name)return;
    say(name==='Lupa'?'Desliza la lupa sobre la imagen para ampliar los detalles.'
      :name==='Pinzas'?'Toca la esquina levantada y elige hacia dónde tirar.'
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
      ['Cajón',76,88,22,12,()=>pop('Cajón','Entre los sobres hay un papel escrito a mano. «Las copias de ventana se abren en dirección a la esquina libre».')],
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
      spot('Inspeccionar fotografía',10,14,77,75,event=>{
        if(!tool)return say('Elige una herramienta de la barra inferior.');
        point(event,true);
      });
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
      if(progress.log)button(actions,'Ficha de entrega',delivery);
      targetControls([['Tira de negativos',19,55,'Hay cuatro tomas, incluido el faro.'],['Retrato',51,34,'Vera tiene la cabeza inclinada y sonríe con los labios cerrados.'],
        ['Cartulina',53,58,'La cartulina no tiene texto.'],['Ficha',83,38,'La ficha de taller distingue tres tipos de montaje.']]);
      if(progress.film)say('Marcos · Fotograma 3 confirmado. Abre la ficha de taller.');
    }
    if(tool)choose(tool);
  }
  if(scene!==1)button(actions,'Diario',journal);
  button(actions,'Pista',hint);
}
