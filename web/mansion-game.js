(() => {
  'use strict';
  const rooms=['vestibulo','salon','patio','estudio','galeria','invernadero','tunel','laboratorio'];
  const atlasOrder=['vestibulo','salon','patio','estudio','invernadero','galeria','tunel','laboratorio'];
  function atlasRooms(list){
    if(list.some(room=>room.wing))return list;
    const rank=id=>atlasOrder.includes(id)?atlasOrder.indexOf(id):atlasOrder.length;
    return list.slice().sort((a,b)=>rank(a.id)-rank(b.id));
  }
  const chapters=['I','II','III','IV','V'];
  const labels={A:'Casa habitada',B:'Casa abandonada'};
  // Ada's correspondence follows the room, including in older saved editions.
  const houseLetters={
    vestibulo:['He dejado encendida la luz del recibidor. Desde el salón se oyen tus pasos.','Treinta años después, quizá crujan las mismas tablas cuando entres. Yo reconocería tus pasos.'],
    salon:['Cuando Elías abre el álbum, siempre me hace sitio a su lado. Hoy ese sitio es tuyo.','Hay una tarde entera en esa fotografía. A veces pienso que seguimos allí.'],
    patio:['De pequeños nos asomábamos al pozo sólo para oír cómo nos devolvía la voz.','El brocal seguirá frío, incluso al sol. Aún recuerdo su tacto en las manos.'],
    estudio:['El reloj del estudio se oye hasta en el pasillo. Me ha acompañado mientras te escribía.','Intento recordar esta habitación en silencio. En mi memoria el reloj sigue sonando.'],
    gabinete:['El químico siempre acaba con una mancha de tinta en el pulgar. Hoy me ha pasado a mí.','Si encuentras una mancha azul en este papel, es mía. Nunca aprendí a escribir sin mancharme.'],
    galeria:['Al cruzar la galería despacio, los retratos parecen devolverte la mirada.','Lo que más recuerdo de la galería son las caras. Podría dibujarlas con los ojos cerrados.'],
    observatorio:['A Elías le gusta fingir que el cielo entero cabe en esta mesa. A mí también.','Aquí mirábamos las estrellas incluso de día. Para eso teníamos nuestro pequeño cielo de latón.'],
    invernadero:['Te escribo entre las macetas. Aquí dentro huele a tierra aunque fuera no llueva.','Echo de menos el olor a tierra mojada. Es lo primero que me viene al pensar en este lugar.'],
    semillero:['La campanilla del semillero acaba de sonar. Desde aquí parece el timbre de una bicicleta.','Qué sonido tan pequeño tenía aquella campanilla para un lugar que ahora imagino tan grande.'],
    tunel:['Bajo la casa, hasta el roce de mi abrigo contra la pared parece un paso detrás de mí.','Aquí abajo siempre contaba mis pasos. Era mi manera de hacerme compañía.'],
    pasarelas:['Escribo con el farol a mis pies. Mi sombra llega antes que yo a la otra pasarela.','Me pregunto cómo recordará este lugar alguien que nunca lo vio a la luz de aquel farol.'],
    laboratorio:['Me he acercado tanto a la radio que el borde de la mesa se ha marcado en mis brazos.','Cuando pienso en esta mesa, todavía llevo un instante la mano al dial.'],
    'cabina-telegrafia':['Al oír el telégrafo, Elías tamborilea en la mesa como si estuviera contestando.','Bastan dos golpecitos en la madera para que vuelva a acordarme de esta cabina.'],
    'taller-optico':['Desde este lado del banco la luz me calienta los dedos. Ojalá pudiera pasártela.','Lo extraño de este taller era sentir tan cerca a quien trabajaba al otro lado del muro.'],
    'archivo-actas':['Las hojas del archivo suenan como alas cuando paso el pulgar por el borde.','Siempre pensé que alguien acabaría leyendo estas páginas después de nosotros.'],
    'camara-sincronizacion':['He llegado hasta aquí. Después de tantas habitaciones, ya casi reconozco tus pasos junto a los míos.','Si has llegado hasta aquí, ya conoces las dos casas en las que he vivido. Gracias por volver.']
  };
  function displayName(value){
    if(typeof value!=='string')return '';
    const name=value.trim().replace(/\s+/gu,' ');
    return name.includes('@')?'':name;
  }
  const coordinates=[
    [[32,54],[66,44],[48,31]],[[53,45],[25,48],[72,62]],[[48,54],[28,46],[72,51]],[[59,52],[30,55],[74,34]],
    [[49,46],[25,48],[69,54]],[[49,60],[25,54],[73,39]],[[53,56],[24,54],[73,39]],[[51,51],[25,56],[72,52]]
  ];
  const devices=[
    ['Examinar el llavero'],['Hablar con Elías','Girar la fotografía'],
    ['Examinar la manivela','Mirar dentro del pozo'],['Ajustar el reloj'],['Abrir el cajón'],
    ['Comparar las placas'],['Girar los anillos'],['Examinar el riego'],['Ajustar los desvíos'],
    ['Preparar el señuelo'],['Sintonizar la emisora','Calibrar el receptor'],['Examinar el receptor'],
    ['Examinar el banco óptico','Examinar el inductor'],['Examinar el acta'],['Accionar el panel']
  ];
  function el(tag,cls,text){
    const node=document.createElement(tag);if(cls)node.className=cls;if(text!=null)node.textContent=text;return node;
  }
  function button(label,fn,cls='mansion-secondary'){
    const node=el('button',cls,label);node.type='button';node.addEventListener('click',fn);return node;
  }
  function roleAllowed(x,world){return !x?.role||x.role==='both'||x.role==='AB'||x.role===world;}
  const areaScenes={
    vestibulo:[['mansion-vestibulo-A',67.5,46.5],['mansion-vestibulo-B',67.5,46.5]],
    gabinete:[['mansion-taller-elementos',45,57],['mansion-cuaderno-cajon',58,48]],
    observatorio:[['sala-de-ada',66,58],['mansion-taller-esferas',27,40]],
    semillero:[['mansion-telegrafo-habitada',24,65],['mansion-telegrafo-abandonada',79,73]],
    pasarelas:[['mansion-eco-habitada',26,58],['mansion-eco-abandonada',91,49]],
    'cabina-telegrafia':[['mansion-cabina-A',17,58],['mansion-cabina-B',87,61]],
    'taller-optico':[['mansion-optica-A',28,58],['mansion-optica-B',88,49]],
    'archivo-actas':[['mansion-archivo-A',75,63],['mansion-archivo-B',10,66]],
    'camara-sincronizacion':[['mansion-sincronia-A',22,52],['mansion-sincronia-B',78,52]]
  };
  function areaScene(id,world){return areaScenes[id]?.[world==='B'?1:0];}
  const areaControls={
    'cabina-telegrafia':['Examinar la cinta y el transmisor','Consultar la placa del receptor'],
    'taller-optico':['Examinar el banco óptico','Accionar la esclusa de repuestos'],
    'archivo-actas':['Consultar el libro de guardia','Abrir el cajón de las copias'],
    'camara-sincronizacion':['Accionar el panel izquierdo','Accionar el panel derecho']
  };

  function roomImage(id,world='A'){
    const scene=areaScene(id,world);if(scene)return '/'+scene[0]+'.webp';
    
    if(id==='salon'&&world==='A')return '/mansion-salon-con-elias.webp';
    const index=rooms.indexOf(id);return index>=0?'/mansion-'+(world==='B'?'ruin':'room')+'-'+(index+1)+'.webp':null;
  }
  const evidencePrints=[
    ['cuaderno-bordado','cuaderno-bronce'], ['elias','cuaderno-reverso'],
    ['cuaderno-nudo','cuaderno-cajon'], ['instrument-reloj','instrument-reloj'],
    ['taller-elementos','cuaderno-tarjeta'], ['cuaderno-placa','cuaderno-placa'],
    ['taller-esferas','taller-esferas'], ['cuaderno-herbario','taller-riego'],
    ['taller-vias','taller-vias'], ['taller-presencia','taller-presencia'],
    ['ada-tabla','ada-calibracion'], ['cuaderno-cilindro','taller-morse'],
    ['taller-intercambio','taller-intercambio'], ['cuaderno-libro','taller-acta'],
    ['taller-paneles','taller-paneles']
  ];
  const albumPrints={carta:'cuaderno-carta',nox:'nox',diario:'cuaderno-libro',jardin:'cuaderno-herbario',
    puerta:'estancias-plano',foto:'finale',rosa:'cuaderno-radio-laton',radio:'instrument-radio',final:'cuaderno-cilindro'};
  const guardianPhotos={
    '/mansion-indicio-bordado.svg':'/mansion-bordado-ada.webp',
    '/mansion-indicio-bronce.svg':'/mansion-parte-guarda.svg',
    '/mansion-indicio-bronce-fotografia.webp':'/mansion-parte-guarda.svg'
  };
  function isGuardNotebook(item){
    return Boolean(item.watchLog)||item.title==='El cuaderno del guarda'&&(item.role||item.world)==='B';
  }
  function isGuardianClue(item){
    return isGuardNotebook(item)||Boolean(item.sleeve)||Object.hasOwn(guardianPhotos,item.image)||Object.values(guardianPhotos).includes(item.image);
  }
  function isRoomDescription(item){
    return /-entorno-[AB]$/.test(item.id||'')||item.title===labels.A||item.title===labels.B;
  }
  function guardianSource(perspective){
    return perspective==='A'?'Casa habitada · Para I y II en la casa abandonada':'Casa abandonada · Para III y IV en la casa habitada';
  }
  function telegraphPhoto(world){
    return world==='B'?'/mansion-telegrafo-abandonada.webp':'/mansion-telegrafo-habitada.webp';
  }
  function tunnelPhoto(encounter,world){
    return '/mansion-'+encounter+'-'+(world==='B'?'abandonada':'habitada')+'.webp';
  }
  function scenePhoto(id,perspective,stage){
    if(stage?.room===id&&!areaScene(id,perspective)){
      if(['correo','eco'].includes(stage.sceneEncounter))return tunnelPhoto(stage.sceneEncounter,perspective);
      if(stage.sceneEncounter==='invernadero')return telegraphPhoto(perspective);
    }
    return roomImage(id,perspective);
  }
  function evidencePhoto(item,placeId,world){
    if(item.echoClue)return window.MansionEco?.thumbnail(item)||tunnelPhoto('eco',world);
    if(item.mailClue)return window.MansionCorreo?.thumbnail(item)||tunnelPhoto('correo',world);
    if(item.irrigationClue&&window.MansionRiego){
      const drawing=window.MansionRiego.thumbnail(item);
      if(drawing)return drawing;
    }
    if(item.greenhouseClue&&window.MansionInvernadero){
      const drawing=window.MansionInvernadero.thumbnail(item);
      if(drawing)return drawing;
    }
    if(item.kind==='photo-grid'&&window.MansionPlacas){
      const drawing=window.MansionPlacas.thumbnail(item);
      if(drawing)return drawing;
    }
    if(item.elementClue&&window.MansionElementos){
      const drawing=window.MansionElementos.thumbnail(item);
      if(drawing)return drawing;
    }
    if(item.clockTrace&&window.MansionReloj){
      const drawing=window.MansionReloj.illustration(item.clockTrace);
      if(drawing)return drawing;
    }
    if(item.image)return guardianPhotos[item.image]||item.image;
    const stageId=String(item.id||'').match(/^prueba-(\d+)-\d+$/);
    const print=stageId?evidencePrints[Number(stageId[1])-1]?.[(item.role||world)==='B'?1:0]:Object.hasOwn(albumPrints,item.id)?albumPrints[item.id]:null;
    return print?'/mansion-'+print+'.webp':roomImage(item.roomId||placeId,world)||'/mansion-cuaderno-libro.webp';
  }
  function presentationState(state){
    const stage=state?.stage;
    if(stage?.number!==1||stage.title!=='Los cuatro guardianes')return state;
    const abandoned=stage.contributions?.B;
    // Older in-flight responses can still carry the first release's title and brief.
    const brief='El cajetín del llavero guarda la llave del salón. Cada casa conserva una pista para colocar dos medallones en la otra.';
    const objective=abandoned?.objective?.replace('Para girar los dos escudos','Para colocar los dos medallones');
    return {...state,stage:{...stage,title:'El llavero del vestíbulo',brief,contributions:abandoned?
      {...stage.contributions,B:{...abandoned,objective}}:stage.contributions}};
  }
  const photographedBenches=new Set(['elementos','esferas','riego','vias','presencia','morse','intercambio','acta','paneles']);
  function directPositions(puzzle,fields,draft){
    const kind=puzzle.dataset.kind;
    if(kind!=='esferas'&&kind!=='vias')return;
    const dials=Array.from(puzzle.querySelectorAll('.mansion-dial'));
    for(const dial of dials){
      const legend=dial.querySelector('legend');
      const field=fields.find(field=>field.label===legend?.textContent&&field.options?.length);
      if(!field)continue;
      const positions=el('div','mansion-index-positions');
      for(const option of field.options){
        const key=el('label','mansion-position');
        const input=el('input');input.type='radio';input.name='mansion-position-'+field.id;
        input.value=String(option.value);input.checked=String(draft[field.id]??'')===input.value;
        input.addEventListener('change',()=>{if(input.checked)draft[field.id]=input.value;});
        const mark=el('span','mansion-engraving');mark.dataset.mark=input.value;mark.setAttribute('aria-hidden','true');
        key.append(input,mark,el('span','mansion-position-name',option.label));positions.append(key);
      }
      dial.className='mansion-control mansion-index-selector';dial.replaceChildren(legend,positions);
    }
  }
  function dressWorkbench(puzzle,fields,draft){
    if(puzzle.dataset.workbench||!photographedBenches.has(puzzle.dataset.kind))return puzzle;
    directPositions(puzzle,fields,draft);
    const surface=el('div','mansion-bench-surface');
    const desk=el('div','mansion-bench-console');
    let inventory=null;
    const contents=Array.from(puzzle.children);
    puzzle.replaceChildren();
    for(const child of contents){
      if(child.className==='mansion-puzzle-title'||child.className==='mansion-role-objective'){
        puzzle.append(child);
      }else if(child.className==='mansion-device-rack'){
        const pieces=child.querySelector('ul');
        if(pieces){
          inventory=el('details','mansion-bench-inventory');
          inventory.append(el('summary',null,'Material disponible ('+pieces.childElementCount+')'),pieces);
        }
      }else if(child.className==='mansion-pieces'){
        child.className+=' mansion-bench-handles';surface.append(child);
      }else desk.append(child);
    }
    surface.append(desk);puzzle.append(surface);
    if(inventory)puzzle.append(inventory);
    return puzzle;
  }
  function mount(host,options){
    let state=presentationState(options.state?.mansion||options.state),role=options.role||state?.role;
    const paired=role==='A'||role==='B';
    const reader=displayName(options.playerName)||(paired&&!options.editorialRolePreview?displayName((options.names||state?.names)?.[role]):'');
    let world=paired?role:'A',tab='scene',onMap=true,disposed=false,busy=false,requestId=0,activeDevice=false,selectedEvidence=null;
    let encounterSpoken=false;
    let mapArrival='',salonArrival=null;
    let openMission=null,missionSource=null,roomId=state?.explore?.id||state?.stage?.room||rooms[0],notice='',noticeError=false,saveText=options.resumed?'Partida recuperada':'';
    let explore=state?.explore?.id===roomId?state.explore:null;
    const perspectiveKey=options.playerId&&!paired?'lup.mansion.perspectiva.'+encodeURIComponent(options.playerId):null;
    if(perspectiveKey){
      try{const previous=JSON.parse(sessionStorage.getItem(perspectiveKey));if(previous?.stage===state?.current&&previous.world==='B')world='B';}catch{}
    }
    const drafts=new Map(),seen=new Map(),audioPlayers=new Set();
    let devicePreviewOrigin='';
    let letterViewer=null;
    const savingNotes=new Map();
    let lastWrite=Promise.resolve();
    function sendAction(input){
      const reply=lastWrite.then(()=>options.act(input));
      lastWrite=reply.catch(()=>{});
      return reply;
    }
    let pendingHint=null;
    const root=el('section','mansion-game'), header=el('header','mansion-header'),tabs=el('div','mansion-tabs');
    const panel=el('div','mansion-panel'),message=el('p','mansion-status');
    const narrowMap=window.matchMedia?.('(max-width:879px)');
    let compactMapOpen=false, directoryOpen=false;
    narrowMap?.addEventListener('change',placeRoomLocator);
    message.setAttribute('role','status');message.tabIndex=-1;
    root.setAttribute('aria-label','El secreto de los dos mundos');tabs.setAttribute('role','tablist');
    tabs.setAttribute('aria-label','Cuaderno de la mansión');panel.setAttribute('role','tabpanel');panel.id='mansion-content';
    const mesaHost=el('div','mansion-objective mj-mansion-host');
    const shared=window.MesaDeJuego?.mount(mesaHost,{family:'mansion',title:state?.title||'El secreto de los dos mundos'});
    const dock=el('aside','mj-objective-dock');dock.hidden=true;dock.setAttribute('aria-label','Objetivo de la aventura');
    const toolbar=el('div','mansion-primary-actions');
    toolbar.append(tabs);
    const extras=options.activitiesHost||(options.blockEntry?el('div','mansion-extra-actions'):toolbar);
    if(options.blockEntry&&!options.activitiesHost){
      extras.setAttribute('role','group');extras.setAttribute('aria-label','Actividades de la aventura');
      toolbar.append(extras);
    }
    if(options.blockEntry){tabs.classList.add('vd-block-tools');root.append(toolbar,header,dock,panel);}
    else root.append(header,dock,toolbar,panel);
    host.replaceChildren(root);shared?.dockObjective?.(dock);
    const journey=el('div','mansion-journey');
    const journeyCount=el('strong','mansion-journey-count');
    const journeyStage=el('span','mansion-journey-stage');
    const journeyPercent=el('span','mansion-journey-percent');
    journeyPercent.setAttribute('aria-hidden','true');
    const journeyBar=el('progress','mansion-journey-bar');
    journeyBar.setAttribute('aria-label','Progreso de la aventura');
    journey.append(journeyCount,journeyStage,journeyPercent,journeyBar);
    const stageGuide=el('section','mansion-stage-guide');
    let resolverGuide=null;
    const expandedClues=new Set();
    stageGuide.setAttribute('aria-label','Objetivo de la prueba');
    dock.append(stageGuide);
    const sections={scene:'escenario',bag:'inventario',evidence:'evidencias',hints:'pistas'};
    let lastSection,restoringSection=false;
    function currentSection(){
      if(tab==='scene'&&state?.ending)return 'desenlace';
      if(tab==='scene'&&activeDevice&&state?.stage?.room===roomId)return 'resolver';
      return sections[tab];
    }
    const finding=window.AventuraEscena?.mountExplorer?.(extras,null,1);
    if(options.activitiesHost){
      const shortcut=extras.querySelector('.ae-finding-trigger');
      if(shortcut){
        shortcut.title='Abrir Hallazgo de la aventura';
        shortcut.setAttribute('aria-label',shortcut.title);
      }
    }
    if(options.roomEntry)extras.append(options.roomEntry);
    function setBalance(amount){
      if(disposed||!Number.isInteger(amount)||amount===state.balance)return;
      state.balance=amount;
      if(tab==='hints')draw();
    }
    const builtTabs=new Map();
    for(const [id,label] of [['scene','Escenario'],['bag','Inventario'],['evidence','Evidencias'],['hints','Pistas']]){
      const control=button(label,()=>switchTab(id),'mansion-tab');control.id='mansion-tab-'+id;
      control.setAttribute('role','tab');control.setAttribute('aria-controls',panel.id);
      control.addEventListener('keydown',event=>{
        const order=[...builtTabs.keys()],index=order.indexOf(id);
        let next;
        if(event.key==='ArrowRight')next=order[(index+1)%order.length];
        else if(event.key==='ArrowLeft')next=order[(index+order.length-1)%order.length];
        else if(event.key==='Home')next=order[0];else if(event.key==='End')next=order.at(-1);else return;
        event.preventDefault();switchTab(next);builtTabs.get(next).focus();
      });
      builtTabs.set(id,control);tabs.append(control);
    }
    function stopAudio(){
      for(const item of audioPlayers){item.pause?.();item.close?.().catch?.(()=>{});}
      audioPlayers.clear();
      if(speaking){window.speechSynthesis?.cancel();speaking=false;}
    }
    let speaking=false;
    function switchTab(id){
      if(tab==='scene'&&id!=='scene')mapArrival='';
      stopAudio();say('');missionSource=null;pendingHint=null;tab=id;draw();
    }
    function say(text,error=false){notice=text||'';noticeError=error;message.textContent=notice;message.dataset.error=String(error);}
    function focusTarget(selector,block='nearest'){
      const target=panel.querySelector(selector);
      if(target){target.focus({preventScroll:true});target.scrollIntoView?.({block});}
    }
    const noteKey=(item,perspective)=>[perspective,item.id||item.title+'|'+item.text].join('|');
    function observations(){return Array.isArray(state.notebook)?state.notebook:[...seen.values()];}
    function apply(incoming){
      const next=incoming?.mansion||incoming?.state||incoming;
      if(!next||!Array.isArray(next.rooms))return;
      if(Number.isFinite(state?.revision)&&Number.isFinite(next.revision)&&next.revision<state.revision)return;
      const advanced=next.current!==state?.current||Boolean(next.ending)!==Boolean(state?.ending);
      state=presentationState(next);
      if(advanced){
        stopAudio();onMap=true;tab='scene';roomId=state.stage?.room||roomId;
        directoryOpen=false;
        salonArrival=state.stage?.sceneEncounter==='elias'?{score:''}:null;
        mapArrival=state.rooms.find(room=>room.id===state.stage?.room)?.entry||state.journal?.findings?.at(-1)?.text||'';
        activeDevice=false;selectedEvidence=null;openMission=null;missionSource=null;pendingHint=null;
      }
      if(next.explore?.id===roomId)explore=next.explore;
      else if(explore?.id!==roomId)explore=null;
      return advanced;
    }
    const focusArrival=()=>focusTarget(state.ending?'.mansion-ending h3':'.mansion-map-heading');
    async function act(input,after,afterDraw){
      if(busy||disposed)return;
      const id=++requestId,stageAtStart=state.current,endingAtStart=Boolean(state.ending);
      busy=true;root.setAttribute('aria-busy','true');say('');saveText='Guardando…';shared?.update({saved:saveText});
      try {
        const result=await sendAction(input);
        if(disposed||id!==requestId)return;
        apply(result);
        const stageChanged=state.current!==stageAtStart||Boolean(state.ending)!==endingAtStart;
        const failed=result?.correct===false;
        saveText=failed?'Respuesta comprobada':'Progreso guardado';
        const feedback=result?.message||result?.feedback;
        if(stageChanged&&mapArrival===feedback)mapArrival='';
        const score=window.MesaDeJuego?.trialFeedback?.(result?.trialScore,!failed)||'';
        const confirmed=!failed&&!stageChanged&&input.op==='solve'&&!input.mission&&partialRack(state.stage)&&state.stage.contributions[input.world]?.done;
        if(stageChanged&&salonArrival)salonArrival.score=score;
        say(confirmed||(stageChanged&&salonArrival)?'':[feedback,score].filter(Boolean).join(' '),failed);
        if(!failed&&!stageChanged)after?.(result);
        draw();
        if(stageChanged)focusArrival();
        else if(confirmed)focusTarget('.mansion-puzzle-title','start');
        else if(!failed&&afterDraw)afterDraw();
        else if(notice)message.focus({preventScroll:true});
      }catch(err){if(!disposed&&id===requestId){saveText='Última acción sin confirmar';shared?.update({saved:saveText});say(err?.message||'No se ha podido guardar. Puedes volver a intentarlo.',true);message.focus();}}
      finally{if(!disposed&&id===requestId){busy=false;root.removeAttribute('aria-busy');}}
    }
    async function travel(id,openDevice=false,fromHistory=false){
      if(busy||disposed)return;
      if(!state.rooms.some(room=>room.id===id&&room.unlocked))return;
      stopAudio();
      await act({op:'inspect',roomId:id},result=>{
        const incoming=result?.mansion||result?.state||result;
        mapArrival='';salonArrival=null;
        roomId=id;explore=incoming.explore||null;onMap=false;activeDevice=openDevice&&id===state.stage?.room&&!['elias','invernadero','riego'].includes(state.stage?.sceneEncounter);selectedEvidence=null;tab='scene';devicePreviewOrigin='';
        if(fromHistory)lastSection=currentSection();
      },()=>{
        if(state.stage?.sceneEncounter==='elias'&&roomId===state.stage.room)focusTarget('.mansion-meeting-title','start');
        else focusTarget(activeDevice?'.mansion-puzzle-title':'.mansion-room-title');
      });
    }
    function showMap(){
      stopAudio();onMap=true;activeDevice=false;selectedEvidence=null;tab='scene';say('');draw();focusArrival();
    }
    function evidenceGuide(){
      const note=el('p','mansion-evidence-guide');
      note.append(el('strong',null,'Evidencias'),el('span',null,' reúne, por estancia, todas las pistas que has encontrado para resolver la prueba. '));
      if(!paired)note.append(el('span',null,'En «Mis observaciones» puedes comparar lo que ya has examinado en las dos casas. '));
      else{
        note.append(el('span',null,'En «Mis observaciones» verás las pistas de la '+labels[world].toLowerCase()+'. '));
        if(!options.editorialRolePreview)note.append(el('span',null,'Compáralas con las de tu pareja antes de responder. '));
      }
      note.append(el('strong',null,'Pistas'),el('span',null,' ofrece ayuda opcional para la prueba.'));
      return note;
    }
    function drawStageGuide(stage){
      resolverGuide=null;
      stageGuide.replaceChildren();
      const atObjective=stage&&tab==='scene'&&!onMap&&stage.room===roomId;
      const guide=atObjective?stage.guide:null;
      const resolving=Boolean(atObjective&&activeDevice);
      stageGuide.hidden=!guide&&!resolving;
      dock.hidden=!shared&&stageGuide.hidden;
      if(!guide){if(resolving)stageGuide.append(evidenceGuide());return;}
      stageGuide.dataset.mode=paired?'duo':'solo';
      const names=options.names||state.names||{};
      const preview=paired&&options.editorialRolePreview===true;
      if(resolving){
        stageGuide.append(el('h2','mansion-guide-title',partialRack(stage)?'Dos de cuatro medallones encajados':guide.goal));
        resolverGuide=buildResolverGuide(stage,guide,names,preview);
        return;
      }
      const directions=el('details','mansion-trial-directions');
      const directionsKey='guide-'+stage.number;
      directions.open=expandedClues.has(directionsKey);
      directions.addEventListener('toggle',()=>{
        if(!root.contains(directions))return;
        if(directions.open)expandedClues.add(directionsKey);else expandedClues.delete(directionsKey);
      });
      directions.append(el('summary',null,'Instrucciones de la prueba'));
      stageGuide.append(el('h2','mansion-guide-title',stage.sceneEncounter==='elias'?'El álbum de Elías':guide.goal),directions);
      if(resolving)directions.append(evidenceGuide());
      if(!paired){
        const mode=(reader?reader+', en':'En')+' solitario haces las dos partes.';
        directions.append(el('p','mansion-guide-mode',resolving||tab==='evidence'?mode:mode+' Usa los botones Casa habitada y Casa abandonada para cambiar de casa. Reúne lo que descubras en ambas antes de confirmar la solución.'));
      }else if(preview){
        directions.append(el('p','mansion-guide-mode','Vista editorial del papel de la '+labels[role].toLowerCase()+'.'));
      }
      const homes=el('div','mansion-guide-houses');
      const confirmed=id=>stage.contributions?.[id]?.done??stage.panelStatus?.[id];
      for(const id of ['A','B']){
        const home=el('section','mansion-guide-house');
        home.dataset.house=id;home.dataset.current=String(id===world);
        const name=paired&&!preview&&typeof names[id]==='string'?names[id].trim():'';
        const owner=name?name+(id===role?' (tú)':''):null;
        home.append(el('h3',null,(owner?owner+' · ':'')+labels[id]));
        const task=(!paired||id===role)?guide.houses?.[id]:null;
        if(task?.act||guide.roles?.[id])home.append(el('p','mansion-guide-action',task?.act||guide.roles[id]));
        if(task?.observe){
          const tip=el('details','mansion-guide-observation'),key=stage.number+'-'+id;
          tip.open=expandedClues.has(key);
          tip.append(el('summary',null,'Qué observar'),el('p',null,task.observe));
          tip.addEventListener('toggle',()=>{if(tip.open)expandedClues.add(key);else expandedClues.delete(key);});
          home.append(tip);
        }
        if(confirmed(id)===true)home.append(el('small','mansion-guide-confirmed','Parte confirmada'));
        homes.append(home);
      }
      directions.append(homes);
      if(guide.together){
        const conclusion=el('p','mansion-guide-joint');
        conclusion.append(el('strong',null,paired&&!preview?'Juntos, resolved esta pregunta. ':'Compara ambas casas y resuelve la pregunta. '),el('span',null,guide.together));
        directions.append(conclusion);
      }
      const other=world==='A'?'B':'A';
      if(confirmed(world)===true&&confirmed(other)===false){
        const who=paired&&!preview&&typeof names[other]==='string'?names[other].trim():'';
        const next=paired&&!preview?'Falta la confirmación '+(who?'de '+who+' en ':'de ')+labels[other]+'.':'Continúa desde '+labels[other]+'.';
        stageGuide.append(el('p','mansion-guide-confirmed','Tu parte está guardada. '+next));
      }
    }
    function buildResolverGuide(stage,guide,names,preview){
      const sheet=el('section','mansion-field-guide'),key='guide-'+stage.number;
      sheet.id='mansion-resolver-guide';sheet.setAttribute('aria-labelledby','mansion-field-title');
      const title=el('h3','mansion-field-title','Guía de la prueba');
      title.id='mansion-field-title';title.tabIndex=-1;
      const toggle=button('Instrucciones de la prueba',()=>setOpen(sheet.hidden,true),'mansion-field-toggle');
      toggle.setAttribute('aria-controls',sheet.id);stageGuide.append(toggle);
      function setOpen(open,moveFocus){
        sheet.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
        if(open)expandedClues.add(key);else expandedClues.delete(key);
        if(moveFocus){
          if(open){title.focus({preventScroll:true});sheet.scrollIntoView?.({block:'nearest'});}
          else if(panel.querySelector('.mansion-puzzle-title'))focusTarget('.mansion-puzzle-title','start');
          else toggle.focus();
        }
      }
      sheet.append(title);
      const other=world==='A'?'B':'A';
      for(const id of [world,other]){
        const current=id===world;
        const card=el(current?'section':'details','mansion-field-house');card.dataset.house=id;
        const heading=el(current?'header':'summary','mansion-field-cover');
        const task=(!paired||id===role)?guide.houses?.[id]:null;
        const art=(!paired||current)?scenePhoto(stage.room,id,stage):null;
        if(art){const img=el('img');img.src=art;img.alt='';img.loading='lazy';heading.append(img);}
        const copy=el(current?'div':'span','mansion-field-caption');
        const owner=paired&&!preview&&names[id]?names[id]:current?reader:'';
        copy.append(el('small',null,current?(owner?'Tu casa · '+owner:'Tu casa'):(owner?'Casa de '+owner:'La otra casa')),el(current?'h4':'strong',null,labels[id]));
        heading.append(copy);card.append(heading);
        const body=el('div','mansion-field-notes');
        if(task?.find&&task.place){
          const notes=el('dl');
          notes.append(el('dt',null,'Busca aquí'),el('dd',null,task.find),el('dt',null,'Coloca aquí'),el('dd',null,task.place));body.append(notes);
        }else if(task?.act||guide.roles?.[id])body.append(el('p',null,task?.act||guide.roles[id]));
        if(task?.observe){
          const tip=el('details','mansion-field-tip');
          tip.append(el('summary',null,'Qué observar'),el('p',null,task.observe));body.append(tip);
        }
        if((stage.contributions?.[id]?.done??stage.panelStatus?.[id])===true)body.append(el('strong','mansion-field-saved','Parte confirmada'));
        card.append(body);sheet.append(card);
      }
      if(guide.together){
        const joint=el('details','mansion-field-question');
        joint.append(el('summary',null,'Qué comparar entre las dos casas'),el('p',null,guide.together));sheet.append(joint);
      }
      const actions=el('div','mansion-field-actions');
      actions.append(button(stage.room==='vestibulo'&&stage.number===1?'Volver al llavero':'Volver a la prueba',()=>setOpen(false,true),'mansion-field-back'),
        button('Ver evidencias',()=>{switchTab('evidence');builtTabs.get('evidence').focus();},'mansion-field-evidence'));
      sheet.append(actions);setOpen(expandedClues.has(key),false);
      return sheet;
    }
    function partialRack(stage){
      return stage?.number===1&&stage.title==='El llavero del vestíbulo'&&Boolean(stage.contributions?.A?.done||stage.contributions?.B?.done);
    }
    function selectHouse(id,focusPuzzle=false){
      if(paired||world===id||busy)return;
      stopAudio();say('');world=id;selectedEvidence=null;
      if(['elias','invernadero','riego'].includes(state.stage?.sceneEncounter))activeDevice=false;
      try{if(perspectiveKey)sessionStorage.setItem(perspectiveKey,JSON.stringify({stage:state.current,world}));}catch{}
      draw();
      if(focusPuzzle)focusTarget('.mansion-puzzle-title','start');
      else root.querySelector('.mansion-worlds')?.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
    }
    function drawHeader(){
      header.replaceChildren();root.dataset.world=world;root.dataset.tab=tab;
      root.dataset.location=state.ending?'ending':onMap?'map':'room';
      root.dataset.encounter=state.stage?.sceneEncounter||'';
      root.dataset.device=String(tab==='scene'&&activeDevice&&state.stage?.room===roomId);
      const chapter=Math.max(1,Math.min(5,Number(state.stage?.chapter)||Math.ceil(Math.min(state.current||1,15)/3)));
      const total=Number.isInteger(state.total)&&state.total>0?state.total:15;
      const completed=state.ending?total:Math.max(0,Math.min(total,(state.current||1)-1));
      const count=completed+' de '+total+' pruebas resueltas';
      journeyCount.textContent=count;
      journeyStage.textContent=state.ending?'Aventura completada':state.stage?.title||'';
      journeyPercent.textContent=Math.round(100*completed/total)+' %';
      journeyBar.max=total;
      journeyBar.value=completed;
      journeyBar.setAttribute('aria-valuetext',count);
      const details=el('div','mansion-heading-group');
      details.append(el('p','mansion-eyebrow','Capítulo '+chapters[chapter-1]+(state.stage?.chapter?' · '+state.stage.chapter:'')));
      if(!options.blockEntry)details.append(el('h1','mansion-title',state.title||'El secreto de los dos mundos'));
      header.append(details);
      drawStageGuide(state.stage);
      if(shared){
        dock.insertBefore(journey,stageGuide);
        const stage=state.stage;
        shared.update({saved:saveText,
          objective:stage?.guide||(tab==='scene'&&onMap&&!state.ending)?'':stage?.brief||'Revisa la fotografía final y lee el desenlace que has guardado.',
        tutorial:stage&&!stage.guide&&tab==='scene'&&!onMap&&completed===0&&!activeDevice?'Examina los objetos de esta casa. Lo que descubras quedará en Evidencias. '+(paired?'Coméntalo con tu pareja y colocad los medallones en el llavero.':'Cambia de casa para comparar lo que has encontrado.'):'',help:{context:paired?'duo':'solo',
            text:({bag:'Aquí ves los objetos que has recogido en esta casa y las misiones opcionales disponibles.',evidence:'El cuaderno guarda las observaciones de tu casa y las grabaciones que ya has descubierto.',hints:'Elige hasta dónde quieres que te ayude Ada. Verás el coste en llaves antes de confirmar.'})[tab]||(paired?'Cada persona observa una realidad de la casa. Comparad lo que ocurre en la misma habitación.':'Puedes alternar entre la casa habitada y la abandonada para comparar la misma habitación.'),
            steps:tab==='scene'?(onMap?['Elige la estancia marcada para abrir la prueba en tu casa.']:['Examina los detalles de la sala y consulta tus anotaciones en Evidencias.','Vuelve al plano para visitar otra estancia abierta.']):[]},
          next:stage&&tab==='scene'&&!onMap&&stage.room!==roomId?{label:'Ir al objetivo',run:()=>travel(stage.room,!state.rooms.some(room=>room.id===stage.room&&room.wing))}:null});
      }else header.append(journey);
      const worlds=el('div','mansion-worlds');worlds.setAttribute('role','group');worlds.setAttribute('aria-label',paired?'Tu casa asignada':'Época de la mansión');
      const names=options.names||state.names;
      for(const id of paired?[world]:['A','B']){
        const control=paired?el('span','mansion-world-name'):button('',()=>selectHouse(id),'mansion-world-choice');
        if(!paired)control.setAttribute('aria-pressed',String(world===id));
        const image=el('img','mansion-world-photo'),exterior=id==='A'?'/mansion-room-1.webp':'/mansion-ruin-1.webp';
        image.src=onMap||state.ending?exterior:scenePhoto(roomId,id,state.stage)||exterior;
        image.alt='';image.width=160;image.height=90;image.decoding='sync';
        control.append(image,el('span','mansion-world-caption',labels[id]));
        if(id===world){
          const mark=el('span','mansion-world-current');mark.setAttribute('aria-hidden','true');
          control.append(mark);control.title=paired?'Tu casa asignada':'Casa seleccionada';
        }
        worlds.append(control);
      }
      if(worlds.childElementCount)header.append(worlds);
      if(paired&&!state.stage?.guide&&names && typeof names==='object'){
        const shown=['A','B'].filter(id=>typeof names[id]==='string'&&names[id].trim()).map(id=>names[id]+(paired&&world===id?' (tú)':'')+' · '+labels[id]);
        if(shown.length)header.append(el('p','mansion-names',shown.join(' / ')));
      }
      if(options.onExit)header.append(button('Volver al expediente',options.onExit,'mansion-exit'));
    }
    function soundControls(item){
      if(!item.text&&!item.signal&&!item.audio&&!item.src)return null;
      const group=el('div','mansion-audio');
      const source=item.audio||item.src;
      if(typeof source==='string'&&/^\/[^/]/.test(source)){
        const player=el('audio');player.controls=true;player.preload='none';player.src=source;
        player.addEventListener('play',()=>{audioPlayers.delete(player);stopAudio();audioPlayers.add(player);});group.append(player);
      }else if(item.signal&&/^[.\-–—\s/]+$/.test(item.signal)&&(window.AudioContext||window.webkitAudioContext)){
        group.append(button('Escuchar señal',async()=>{
          stopAudio();
          try{
            const Audio=window.AudioContext||window.webkitAudioContext,ctx=new Audio();audioPlayers.add(ctx);await ctx.resume();
            let time=ctx.currentTime+.04,unit=.13;
            for(const ch of item.signal){
              if(ch==='/'||ch===' '){time+=unit*(ch==='/'?4:2);continue;}
              const duration=unit*(ch==='.'?1:3),osc=ctx.createOscillator(),gain=ctx.createGain();
              osc.frequency.value=620;gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(.10,time+.009);
              gain.gain.exponentialRampToValueAtTime(.0001,time+duration);osc.connect(gain);gain.connect(window.GamePreferences?.audioOutput(ctx)||ctx.destination);
              osc.start(time);osc.stop(time+duration+.01);time+=duration+unit;
            }
          }catch{say('Puedes consultar la transcripción de la señal.',true);}
        }));
      }else if(window.speechSynthesis&&window.SpeechSynthesisUtterance&&item.text){
        group.append(button('Escuchar lectura',()=>{
          stopAudio();const speech=new window.SpeechSynthesisUtterance(item.text);speech.lang='es-ES';window.GamePreferences?.audioVoice(speech);
          speaking=true;speech.onend=()=>{speaking=false;};window.speechSynthesis.speak(speech);
        }));
      }
      if(group.childElementCount&&!group.querySelector('audio'))group.append(button('Detener audio',stopAudio));
      return group.childElementCount?group:null;
    }
    function archivedLetter(){
      const album=state.album||[];
      return album.find(item=>item.id==='carta')||(state.recordings?.carta?album[0]:null);
    }
    function isLetterBack(item){return item.kind==='letter-back'||Boolean(item.id&&item.id===archivedLetter()?.reverseClue?.id);}
    function letterTrigger(showPhoto=false){
      const letter=archivedLetter();
      const recording=state.recordings?.carta;
      const reverseClue=letter?.reverseClue||state.stage?.evidence?.find(isLetterBack);
      if(!letter&&!recording)return null;
      const trigger=button('',()=>{
        if(letterViewer?.open)return;
        const dialog=el('dialog','mansion-letter-viewer');
        const head=el('header','mansion-letter-head'),title=el('h2',null,'La carta de Ada');
        title.id='mansion-letter-viewer-title';title.tabIndex=-1;
        dialog.setAttribute('aria-labelledby',title.id);
        head.append(title,button('Cerrar la carta',()=>dialog.close(),'mansion-letter-close'));
        const desk=el('div','mansion-letter-desk'),sheet=el('article','mansion-letter-paper');
        sheet.setAttribute('aria-label','Transcripción de la carta');
        const body=String(recording?.text||letter?.text||'').trim().replace(/^[«“"]|[»”"]$/g,'').trim();
        const transcript=body.replace(/(?:\s*[—–]\s*|(?:^|\n)\s*|(?<=[.!?…])[ \t]+)(?:A\.|Ada\.?)$/u,'').trimEnd();
        for(const paragraph of transcript.split(/\n\s*\n/))if(paragraph.trim())sheet.append(el('p',null,paragraph.trim()));
        sheet.append(el('p','mansion-letter-signature','A.'));
        const figure=el('figure','mansion-letter-photo'),photo=el('img');
        photo.src='/mansion-photo.webp';photo.width=718;photo.height=537;
        photo.alt='Dos niños se dan la mano ante la verja de Valdemar. Una mano adulta descansa en el hombro del niño.';
        const face=el('span','mansion-letter-face'),action=el('span','mansion-letter-flip-label','Dar la vuelta a la fotografía');
        const ink=el('span','mansion-letter-inscription',reverseClue?.text||'Antes de que se separara la casa');
        const saved=el('p','mansion-letter-save');saved.setAttribute('role','status');saved.hidden=true;
        photo.id='mansion-letter-photo-front';ink.id='mansion-letter-photo-back';
        action.id='mansion-letter-flip-label';
        const turn=button('',()=>{
          const reverse=figure.dataset.face!=='back';
          figure.dataset.face=reverse?'back':'front';
          face.replaceChildren(reverse?ink:photo);
          action.textContent=reverse?'Volver al anverso':'Dar la vuelta a la fotografía';
          turn.setAttribute('aria-describedby',reverse?ink.id:photo.id);
          saved.hidden=!reverse||!reverseClue?.id;
          if(reverse&&reverseClue?.id){
            saved.textContent='Anotando el reverso en Evidencias…';
            return Promise.resolve(rememberClue({...reverseClue,kind:'letter-back'},world,reverseClue.roomId||'vestibulo',state.current)).then(result=>{
              if(figure.dataset.face==='back')saved.textContent=result?'Reverso guardado en Evidencias.':'La anotación no se ha guardado. Vuelve a girar la fotografía para reintentarlo.';
            });
          }
        },'mansion-letter-flip');
        turn.setAttribute('aria-labelledby',action.id);turn.setAttribute('aria-describedby',photo.id);
        face.setAttribute('aria-live','polite');face.setAttribute('aria-atomic','true');
        face.append(photo);turn.append(face,action);figure.append(turn);
        const playback=el('div','mansion-letter-playback'),nativeAudio=el('audio');
        const src=recording?.audio||recording?.src;
        nativeAudio.src=typeof src==='string'&&/^\/[^/]/.test(src)?src:'/mansion-ada-letter.wav';
        nativeAudio.controls=true;nativeAudio.preload='metadata';nativeAudio.setAttribute('aria-label','Escuchar la carta de Ada');
        nativeAudio.addEventListener('play',()=>{audioPlayers.delete(nativeAudio);stopAudio();audioPlayers.add(nativeAudio);});
        playback.append(el('span',null,'Escuchar la carta'),nativeAudio);
        desk.append(sheet,figure);dialog.append(head,desk,saved,playback);
        dialog.addEventListener('keydown',event=>{if(event.key==='Escape')event.stopPropagation();});
        dialog.addEventListener('cancel',event=>event.stopPropagation());
        dialog.addEventListener('close',()=>{
          nativeAudio.pause?.();audioPlayers.delete(nativeAudio);dialog.remove();letterViewer=null;
          if(!disposed)(trigger.isConnected?trigger:root.querySelector('.mansion-letter-trigger'))?.focus({preventScroll:true});
        },{once:true});
        letterViewer=dialog;root.append(dialog);dialog.showModal();(showPhoto?turn:title).focus();
      },showPhoto?'guardian-photo-link':'mansion-letter-trigger');
      trigger.setAttribute('aria-haspopup','dialog');
      const envelope=el('img');envelope.src=showPhoto?'/mansion-photo.webp':'/mansion-cuaderno-carta.webp';envelope.width=96;envelope.height=72;envelope.alt='';
      trigger.append(envelope,el('span',null,showPhoto?'Ver la fotografía de Ada':'Abrir la carta de Ada'));
      return trigger;
    }
    function evidencePlate(marks){
      const detail=el('details','mansion-note-detail'),table=el('table','mansion-note-grid');
      detail.append(el('summary',null,'Ver las posiciones en mi placa'));
      table.setAttribute('aria-label','Objetos visibles en la placa, por fila y columna');
      const top=el('tr');top.append(el('td'));
      for(const column of 'ABCD'){
        const head=el('th',null,column);head.scope='col';top.append(head);
      }
      table.append(top);
      for(let row=1;row<=3;row++){
        const line=el('tr'),head=el('th',null,String(row));head.scope='row';line.append(head);
        for(const column of 'ABCD'){
          const values=marks.filter(mark=>mark.cell===column+row).map(mark=>mark.label);
          const cell=el('td',null,values.join(' · ')||'—');
          if(values.length)cell.className='mansion-note-mark';
          line.append(cell);
        }
        table.append(line);
      }
      detail.append(table);return detail;
    }
    function radioBenchTest(probe){
      const bench=el('div','mansion-radio-test'),scale=el('div','mansion-test-scale');
      scale.setAttribute('aria-hidden','true');
      const ticks=probe.marks.map(mark=>{
        const tick=el('span','mansion-test-tick',String(mark));
        scale.append(tick);return tick;
      });
      const readout=el('p','mansion-test-reading','');
      readout.setAttribute('role','status');
      const trigger=button(probe.button,()=>{
        ticks.forEach((tick,index)=>{
          const mark=probe.marks[index];
          if(mark===probe.reference)tick.dataset.reference='true';
          if(mark===probe.reading)tick.dataset.reading='true';
        });
        readout.textContent=probe.result;
      },'mansion-primary');
      bench.append(scale,trigger,readout);
      return bench;
    }
    function guardNotebookCard(item){
      let log=item.watchLog;
      if(!log){
        // Some saved views only carry the spoken transcript of the folio.
        const match=/^(Folio \d+)\.?\s+(\d\d:\d\d)\. ([^.]+)\. ([\s\S]+?)\s+(\d\d:\d\d)\. ([^.]+)\. ([\s\S]+?)\s+Al margen, Ada escribió:\s*([\s\S]+)$/.exec(item.text||'');
        if(match)log={folio:match[1],entries:[{time:match[2],place:match[3],text:match[4]},{time:match[5],place:match[6],text:match[7]}],note:match[8]};
      }
      const card=el('article','mansion-note-sheet guardian-evidence guardian-logbook');
      const head=el('header','guardian-book-head'),titles=el('div','guardian-book-titles');
      const cover=el('img','guardian-book-cover');
      cover.src='/mansion-pista-cuaderno.webp';cover.alt='';cover.width=120;cover.height=104;
      const title=el('h4','mansion-note-title',item.title);title.tabIndex=-1;
      titles.append(el('small','guardian-folio-number',log?.folio||'Casa abandonada'),title);
      head.append(cover,titles);card.append(head);
      const folio=el('div','guardian-folio');
      if(log){
        const entries=el('div','guardian-log-entries');
        for(const entry of log.entries){
          const page=el('section','guardian-log-entry'),time=el('time',null,entry.time);
          time.setAttribute('datetime',entry.time);
          page.append(time,el('h5',null,entry.place),el('p',null,entry.text));entries.append(page);
        }
        const note=el('aside','guardian-margin-note');
        note.append(el('strong',null,'Nota de Ada'),el('blockquote',null,log.note));
        folio.append(entries,note);
      }else folio.append(el('p','guardian-book-transcript',item.text));
      card.append(folio);
      const foot=el('footer','guardian-book-foot'),audio=soundControls(item);
      foot.append(el('p',null,paired?'Comparte estas anotaciones con quien abre el llavero en la casa habitada.':'Estas anotaciones te sirven para los medallones III y IV de la casa habitada.'));
      if(audio)foot.append(audio);
      card.append(foot);
      return card;
    }
    function sleeveInspection(item){
      const sleeve=item.sleeve,body=el('div','guardian-sleeve'),frame=el('div','guardian-fabric-frame');
      const photo=el('img');photo.src=item.image;photo.alt=item.imageAlt;photo.decoding='async';frame.append(photo);
      const choices=el('div','guardian-detail-choices'),caption=el('p','guardian-detail-caption');
      choices.setAttribute('role','group');choices.setAttribute('aria-label','Examinar el bordado');
      caption.setAttribute('role','status');
      const views=[{label:'Cojín entero',detail:sleeve.intro},...sleeve.ends];
      const controls=views.map((view,index)=>button(view.label,()=>select(index),'guardian-detail-choice'));
      function select(index){
        frame.dataset.view=['all','paw','feather'][index];
        photo.src=index?(sleeve.closeup||item.image):item.image;
        photo.alt=index?'Detalle del bordado: '+views[index].label.toLowerCase():item.imageAlt;
        controls.forEach((control,i)=>control.setAttribute('aria-pressed',String(i===index)));
        caption.textContent=views[index].detail;
      }
      choices.append(...controls);select(0);
      const slip=el('aside','guardian-margin-note');
      slip.append(el('strong',null,'Una nota en el forro'),el('blockquote',null,sleeve.slip));
      const trigger=letterTrigger(true);if(trigger)slip.append(trigger);
      body.append(frame,choices,caption,slip);return body;
    }
    function evidenceCard(item,placeId=roomId,latest=false){
      if(isGuardNotebook(item))return guardNotebookCard(item);
      const card=el('article','mansion-note-sheet'),body=el('div','mansion-note-body');
      if(item.sleeve){
        card.className+=' mansion-illustrated-clue guardian-evidence';
        const header=el('header','guardian-evidence-head'),title=el('h4','mansion-note-title',item.title);
        title.tabIndex=-1;
        header.append(title,el('small','guardian-origin',guardianSource(item.role)));
        card.append(header,sleeveInspection(item));
        const audio=soundControls(item);if(audio)card.append(audio);
        return card;
      }
      if(isLetterBack(item)){
        const title=el('h4','mansion-note-title',item.title);
        card.classList.add('mansion-illustrated-clue');
        card.append(title,el('blockquote','mansion-letter-inscription mansion-notebook-letter-back',item.text));
        return card;
      }
      if(item.image==='/mansion-indicio-bordado.svg'){
        const detail='En la tela, el cabo suelto queda junto a la huella de la izquierda. A la derecha, el hilo se anuda junto al cañón de una pluma.';
        item={...item,image:guardianPhotos[item.image],imageAlt:detail,text:'El hilo dorado une los dos motivos del bordado. Sus extremos son distintos.'};
      }
      const image=el('img','mansion-note-print');
      image.src=evidencePhoto(item,placeId,labels[item.world]?item.world:world);image.alt=item.imageAlt||(item.clockTrace?item.text:'')||'';image.loading='lazy';image.decoding='async';
      const diagram=item.echoClue?window.MansionEco?.evidence(item):item.mailClue?window.MansionCorreo?.evidence(item):item.irrigationClue?window.MansionRiego?.evidence(item):item.greenhouseClue?window.MansionInvernadero?.evidence(item):item.kind==='photo-grid'?window.MansionPlacas?.evidence(item):item.elementClue?window.MansionElementos?.evidence(item):item.wellDetail?window.MansionPozo?.evidence(item):null;
      const name=item.title===labels.A||item.title===labels.B?'Vista de la estancia':item.title||'Observación';
      const title=el('h4','mansion-note-title',name);title.tabIndex=-1;
      if(latest)body.append(el('small','mansion-note-recent','Última observación'));
      if(item.echoClue||item.mailClue)body.append(el('small','mansion-note-recent',item.echoClue?'Túnel · Las pasarelas':'Túnel · El correo neumático'));
      if(diagram||item.clockTrace||item.imageAlt&&item.image){
        card.classList.add('mansion-illustrated-clue');
        if(item.clockTrace)card.classList.add('mansion-clock-sheet');
        card.append(title);
        if(isGuardianClue(item))card.append(el('small','mansion-note-recent',guardianSource(item.world||item.role||world)));
        if(!item.radioTest)card.append(diagram||image);
      }else{
        body.append(title);card.append(image);
      }
      if(item.text)body.append(el('p','mansion-note-copy',item.text));
      if(isGuardianClue(item)&&image.src.indexOf('mansion-parte-guarda')<0){
        const detail=el('details','mansion-clue-closeup'),views=el('div','mansion-clue-ends');
        for(const side of ['izquierdo','derecho']){
          const figure=el('figure'),view=el('span'),crop=el('img');
          crop.src=image.src;crop.alt='';crop.loading='lazy';
          view.append(crop);figure.append(view,el('figcaption',null,'Extremo '+side));views.append(figure);
        }
        detail.append(el('summary',null,'Examinar el detalle'),views,el('p',null,item.imageAlt));body.append(detail);
      }
      if(item.radioTest)body.append(radioBenchTest(item.radioTest));
      if(item.signal)body.append(el('p','mansion-signal',item.signal));
      if(!diagram&&item.kind==='photo-grid'&&Array.isArray(item.marks))body.append(evidencePlate(item.marks));
      const audio=soundControls(item);
      if(audio)body.append(audio);
      card.append(body);return card;
    }
    function recording(entry){
      const details=el('details','mansion-recording');
      details.append(el('summary',null,entry.title),soundControls(entry),el('p','mansion-reference','Transcripción · '+entry.text));
      return details;
    }
    function plateReadState(){
      return {stage:state.stage,observedEvidence:observations().map(({id,world})=>({id,world}))};
    }
    function rememberClue(item,perspective,place,step){
      if(!item||disposed||state.current!==step||!roleAllowed(item,perspective))return;
      const shared=isLetterBack(item),house=shared?'both':perspective,key=noteKey(item,house);
      const recorded=()=>observations().some(note=>note.id===item.id&&(shared||note.world===perspective));
      if(!Array.isArray(state.notebook)){
        seen.set(key,{...item,world:house,roomId:place});return Promise.resolve(plateReadState());
      }
      if(!item.id)return;
      if(recorded())return Promise.resolve(plateReadState());
      if(savingNotes.has(key))return savingNotes.get(key);
      const request=sendAction({op:'observe',stage:step,world:perspective,roomId:place,evidenceId:item.id}).then(reply=>{
        if(disposed)return;
        const hadFocus=!letterViewer?.open&&root.contains(document.activeElement);
        const advanced=apply(reply,true);
        if(advanced){draw();if(hadFocus)focusArrival();}
        else if(advanced===false&&tab==='evidence')draw();
        if(recorded())return plateReadState();
      }).catch(error=>{
        if(!disposed)say(error?.message||'No se ha guardado el indicio. Vuelve a abrirlo para reintentarlo.',true);
      }).finally(()=>savingNotes.delete(key));
      savingNotes.set(key,request);return request;
    }
    function displayPuzzle(stage,mission=false){
      const key=(mission?'mission-'+stage.id:'stage-'+stage.number)+'-'+world;
      if(!drafts.has(key))drafts.set(key,{});
      const params={stage:state.stage?.number||Math.min(state.current||15,15),...(mission?{mission:stage.id}:{})};
      if(mission&&(stage.diary||stage.graft||stage.door)) {
        const instrument=stage.diary?window.MansionDiario:stage.graft?window.MansionJardin:window.MansionPuerta;
        if(!instrument)return el('p','mansion-readout','Vuelve a abrir la misión para cargar sus objetos.');
        const bench=instrument.render({mission:stage,world,draft:drafts.get(key),
          perform:(action,extra={})=>act({...extra,op:'act',...params,action:action.id,world})});
        if(!bench)return el('p','mansion-readout','Este puesto no está disponible para esta casa.');
        const heading=bench.querySelector('h3,h4')||bench;
        heading.classList.add('mansion-mission-focus');
        heading.tabIndex=-1;
        window.MesaDeJuego?.showTrial?.(bench,stage.score);
        return bench;
      }
      if(mission&&stage.kind==='nox-refugio'){
        if(!window.MansionNox)return el('p','mansion-readout','No se ha cargado el salón de Nox. Vuelve a abrir la misión.');
        const scene=window.MansionNox.render({mission:stage,world,mode:paired?'duo':'solo',draft:drafts.get(key),el,button,
          move:input=>act({...input,...params,world})});
        window.MesaDeJuego?.showTrial?.(scene,stage.score);return scene;
      }
      const observed=new Set(observations().map(clue=>clue.title+'|'+clue.text));
      const shownStage={...stage,controls:(stage.controls||[]).filter(control=>roleAllowed(control,world)),
        evidence:(stage.evidence||[]).filter(clue=>!isLetterBack(clue))};
      const perspective=world,place=roomId,step=state.current;
      if(stage.number===6&&stage.sceneEncounter!=='placas')shownStage.evidence=(stage.evidence||[]).filter(clue=>observed.has(clue.title+'|'+clue.text));
      const puzzle=window.MansionPuzzles.render({
        soundControls,playerName:reader,
        guardianNotes:!mission && stage.number===1 ? observations().filter(item=>
          isLetterBack(item) || (isGuardianClue(item) && (!paired || (item.world||item.role)===world))) : [],
        stage:shownStage,mission,world,mode:paired?'duo':'solo',inventory:state.inventory,draft:drafts.get(key),actions:(stage.actions||[]).filter(item=>roleAllowed(item,world)),
        continueLock:id=>selectHouse(id,true),
        readEvidence:()=>{switchTab('evidence');builtTabs.get('evidence')?.focus();},
        encounterSpoken:world==='A'&&encounterSpoken,
        encounterRead:stage.sceneEncounter==='elias'&&(stage.evidence||[]).some(item=>
          item.role===world&&(item.dialogue||item.frontImage)&&observed.has(item.title+'|'+item.text)),
        observedEvidence:plateReadState().observedEvidence,
        onRead:item=>rememberClue(item,perspective,place,step),
        perform:(action,extra={})=>act({...extra,op:'act',...params,action:action.id,world}),
        submit:answers=>act({op:'solve',...params,answers,world})
      });
      const bench=dressWorkbench(puzzle,shownStage.controls,drafts.get(key));
      if(bench.dataset.guardianState!=='confirmed')window.MesaDeJuego?.showTrial?.(bench,stage.score);
      return bench;
    }
    function appendStory(parent,showClosing=false){
      const journal=state.journal;
      if(!journal?.findings?.length&&!journal?.closing)return;
      const box=el('section','mansion-story');
      const notes=el('details','mansion-story-notes');
      notes.append(el('summary',null,'La historia hasta aquí'));
      const trail=el('ol','mansion-story-trail');
      for(const finding of journal.findings||[]){
        const entry=el('li');
        entry.append(el('strong',null,finding.title),el('span',null,finding.text));
        trail.append(entry);
      }
      if(trail.childElementCount)notes.append(trail);
      if(journal.closing)(showClosing?box:notes).append(el('p','mansion-story-lead',journal.closing));
      box.append(notes);parent.append(box);
    }

    function mapMessage(){
      const message=el('p','mansion-map-message');message.hidden=true;
      message.setAttribute('role','status');return message;
    }
    function lockedNotice(room,prior){
      const opens=room.opensAt||(room.wing?state.rooms.indexOf(room)+1:null);
      if(opens>1)return room.title+' está cerrada. Completa la prueba '+(opens-1)+(prior?' en '+prior.title:'')+' para abrirla.';
      return room.title+' está cerrada. Sigue el recorrido desde la prueba '+state.current+' para abrir más estancias.';
    }
    function routeDoors(current){
      const compact=Boolean(current),list=atlasRooms(state.rooms);
      const route=el('ol',compact?'mansion-pocket-route':'mansion-named-route');
      route.setAttribute('aria-label','Estancias por orden de recorrido');
      const message=mapMessage();
      for(const [index,room] of list.entries()){
        const number=String(index+1).padStart(2,'0');
        const here=room.id===current?.id,active=room.id===state.stage?.room;
        const status=here?'Estás aquí':active?'Prueba actual':room.unlocked?'Abierta':'Cerrada';
        const item=el('li');item.dataset.wing=room.wing||room.id;
        const choice=button('',()=>{
          if(room.unlocked)return travel(room.id,!compact&&active&&!room.wing);
          const prior=room.opensAt?list.find(place=>place.opensAt===room.opensAt-1):list[index-1];
          message.textContent=lockedNotice(room,prior);message.hidden=false;item.append(message);
        },compact?'mansion-locator-pin mansion-door':'mansion-room mansion-route-stop mansion-wing-pin mansion-door');
        choice.dataset.room=room.id;
        choice.dataset.roomState=here?'current':active?'next':room.unlocked?'open':'locked';
        choice.setAttribute('aria-label',number+' · '+room.title+' · '+status);
        if(here||(!compact&&active))choice.setAttribute('aria-current',here?'location':'step');
        if(!compact){
          choice.id='mansion-map-room-'+room.id;
          const src=roomImage(room.id,world);
          if(src){
            const picture=el('img','mansion-door-portrait');
            picture.src=src;picture.alt='';picture.loading='lazy';choice.append(picture);
          }
        }
        choice.append(el('span','mansion-door-number',number),el('span','mansion-door-title',room.title),
          el('span','mansion-door-state',status));
        item.append(choice);route.append(item);
      }
      return route;
    }
    function areaAtlas(count){
      const sheet=el('details','mansion-route-sheet');
      sheet.open=directoryOpen;
      const summary=el('summary','mansion-directory-toggle');
      summary.append(el('strong',null,'Mapa de la mansión'),el('span',null,count));
      sheet.addEventListener('toggle',()=>{if(root.contains(sheet))directoryOpen=sheet.open;});
      const view=el('details','mansion-architect-plan'),art=el('img');
      art.src='/mansion-estancias-plano.webp';art.alt='Plano antiguo de las dos galerías de la mansión';art.loading='lazy';
      const drawing=el('div','mansion-floor-drawing'),doors=routeDoors(null);
      drawing.append(art);
      const names=['Vestíbulo','Salón','Patio','Estudio','Galería','Invernadero','Túnel','Laboratorio'];
      const reset=button('Ver todas las estancias',()=>filter(''),'mansion-filter-reset');
      const wingButtons=[];
      function filter(id){
        for(const item of doors.children)item.hidden=Boolean(id)&&item.dataset.wing!==id;
        for(const mark of wingButtons)mark.setAttribute('aria-pressed',String(mark.dataset.wing===id));
        reset.hidden=!id;
      }
      rooms.forEach((wing,index)=>{
        if(!state.rooms.some(room=>(room.wing||room.id)===wing))return;
        const mark=button(names[index],()=>filter(mark.getAttribute('aria-pressed')==='true'?'':wing),'mansion-wing-zone');
        mark.dataset.wing=wing;mark.setAttribute('aria-label','Mostrar estancias de '+names[index]);
        mark.style.setProperty('--wing-x',[16,39,62,84][index%4]+'%');
        mark.style.setProperty('--wing-y',(index<4?36:77)+'%');mark.setAttribute('aria-pressed','false');
        drawing.append(mark);wingButtons.push(mark);
      });
      reset.hidden=true;
      view.append(el('summary',null,'Explorar el plano por zonas'),drawing,reset);
      view.addEventListener('toggle',()=>{if(!view.open)filter('');});
      sheet.append(summary,view,doors);return sheet;
    }
    function roomLocator(current){
      const locator=el('details','mansion-room-locator'),summary=el('summary','mansion-locator-heading');
      summary.append(el('strong',null,'Mapa de la mansión'),el('span','mansion-locator-current','Estás en '+current.title));
      locator.append(summary,routeDoors(current));
      locator.addEventListener('toggle',()=>{if(root.contains(locator))compactMapOpen=locator.open;});
      return locator;
    }
    function placeRoomLocator(){
      const locator=panel.querySelector('.mansion-room-locator');
      if(!locator)return;
      if(narrowMap?.matches){
        const nav=panel.querySelector('.mansion-view-switch');
        if(nav&&nav.nextElementSibling!==locator)panel.insertBefore(locator,nav.nextElementSibling);
        locator.open=compactMapOpen;
      }else{
        const tools=panel.querySelector('.mansion-scene-tools');
        if(tools&&tools.children[0]!==locator)tools.insertBefore(locator,tools.children[0]);
        locator.open=compactMapOpen;
      }
      if(resolverGuide){
        const tools=panel.querySelector('.mansion-scene-tools');
        if(narrowMap?.matches){panel.insertBefore(resolverGuide,locator.nextElementSibling);}
        else if(tools){tools.insertBefore(resolverGuide,tools.children[0]||null);}
      }
    }
    function drawMap(){
      const map=el('section','mansion-map mansion-atlas mansion-map-home');
      map.dataset.world=world;
      map.setAttribute('aria-labelledby','mansion-map-title');
      const heading=el('h2','mansion-map-heading');heading.id='mansion-map-title';heading.tabIndex=-1;
      const unlocked=state.rooms.filter(room=>room.unlocked).length;
      const count=unlocked+' de '+state.rooms.length+' estancias abiertas';
      const stage=state.stage,target=state.rooms.find(place=>place.id===stage?.room);
      heading.textContent=target?.title||'Explora la mansión';
      const card=el('div','mansion-next-room'),copy=el('div','mansion-next-copy');
      const step=el('div','mansion-trial-meta');
      const worlds=header.querySelector('.mansion-worlds');
      if(worlds)step.append(worlds);
      if(stage){
        journeyStage.textContent='Prueba '+stage.number+' de '+journeyBar.max;
        step.append(journey);
      }
      const salon=stage?.sceneEncounter==='elias';
      if(salon&&salonArrival){
        const result=el('div','mansion-salon-unlock');
        result.append(el('strong',null,'Llavero resuelto'),el('span',null,'Has conseguido la llave del salón.'));
        if(salonArrival.score){
          const score=el('details','mansion-salon-score');
          score.append(el('summary',null,'Ver puntuación'),el('p',null,salonArrival.score));result.append(score);
        }
        copy.append(result);
      }
      copy.append(heading);
      const route=el('p','mansion-map-route');
      route.id='mansion-map-next';heading.setAttribute('aria-describedby',route.id);
      const firstLock=target?.id==='vestibulo'&&stage?.number===1&&Boolean(state.journal||stage.title==='El llavero del vestíbulo');
      if(target){
        const objective=firstLock?'El llavero de la pared guarda la llave del salón. Examina sus cuatro medallones.':stage.guide?.goal||stage.title;
        const salonEntry=world==='A'?'Tras la puerta, Elías te hace sitio en el sofá. Tiene un álbum abierto sobre las rodillas.':'La puerta cede. En el salón vacío, una fotografía descansa sobre la mesa donde Elías guardaba su álbum.';
        route.append(el('span',null,salon?salonEntry:objective));
      }
      if(target&&mapArrival&&!salon)route.append(el('span','mansion-route-cause',' '+mapArrival));
      copy.append(route);
      if(target?.unlocked){
        const action=firstLock?'Examinar el llavero':salon?'Entrar en el salón':'Explorar la estancia';
        const enter=button(action,()=>travel(target.id,firstLock||!target.wing),'mansion-enter-current');
        enter.setAttribute('aria-label',action+' · '+target.title);
        copy.append(enter);
      }
      card.append(copy);
      const art=target&&scenePhoto(target.id,world,stage);
      if(art){
        const image=el('img','mansion-next-photo');image.src=art;image.alt='';image.width=800;image.height=500;image.decoding='async';image.fetchPriority='high';
        card.append(image);
      }
      if(target){
        const lines=houseLetters[target.id]||houseLetters[target.wing];
        if(lines){
          const letter=el('aside','mansion-ada-note');
          const recipient=reader?'Para '+reader:'Para ti';
          letter.setAttribute('aria-label','Nota de Ada');
          letter.append(el('p','mansion-note-recipient',recipient),
            el('p','mansion-note-ink',lines[world==='B'?1:0]),el('p','mansion-note-signature','Ada'));
          card.append(letter);
        }
      }
      map.append(step,card,areaAtlas(count));appendStory(map);return map;
    }
    function drawScene(){
      const stage=state.stage;
      if(state.ending){
        const end=el('article','mansion-ending'),reveal=el('img','mansion-finale');reveal.src='/mansion-finale.webp';
        reveal.alt=state.ending.imageAlt||'La fotografía completa';reveal.style.cssText='width:100%;display:block;max-height:26rem;object-fit:cover';
        const title=el('h3',null,state.ending.title);title.tabIndex=-1;
        end.append(reveal,title,el('p',null,state.ending.text));
        appendStory(end,true);
        if(state.ending.recording)end.append(recording(state.ending.recording));
        const rewards=el('aventura-resumen');rewards.dataset.case='1';end.append(rewards);
        panel.append(end);return;
      }
      if(onMap){panel.append(drawMap());return;}
      const room=state.rooms.find(entry=>entry.id===roomId)||state.rooms[0];if(!room)return;
      const localStage=stage?.room===room.id;
      const viewNav=el('nav','mansion-view-switch');viewNav.setAttribute('aria-label','Vistas de la estancia');
      viewNav.append(button('Volver al plano',showMap,'mansion-secondary mansion-map-return'));panel.append(viewNav);
      const evidence=(explore?.id===room.id?explore.evidence:localStage?stage.evidence:[])||[];
      const related=localStage?(stage.evidence||[]):[];
      const allowed=[...related,...evidence].filter(item=>roleAllowed(item,world));
      const inVestibule=room.id==='vestibulo';
      const description=inVestibule&&allowed.find(isRoomDescription);
      const localItems=allowed.filter((item,i)=>!isLetterBack(item)&&(!inVestibule||!isRoomDescription(item))&&allowed.findIndex(other=>noteKey(other,world)===noteKey(item,world))===i);
      const scene=el('section','mansion-stage'),frame=el('div','mansion-scene'),photo=el('img','mansion-photo');
      const meetingHere=localStage&&stage.sceneEncounter==='elias';
      const salonAction=world==='A'?'Hablar con Elías':'Examinar la fotografía';
      let salonPreview=null;
      const clockHere=localStage&&stage.sceneEncounter==='reloj';
      const drawerHere=localStage&&stage.sceneEncounter==='elementos';
      const platesHere=localStage&&stage.sceneEncounter==='placas';
      const tunnelHere=localStage&&['correo','eco'].includes(stage.sceneEncounter);
      const irrigationHere=localStage&&stage.sceneEncounter==='riego';
      const greenhouseHere=localStage&&stage.sceneEncounter==='invernadero';
      const imagePlane=room.id==='vestibulo'||meetingHere||clockHere||drawerHere||platesHere||greenhouseHere||irrigationHere?el('div','mansion-object-plane'):frame;
      if(imagePlane!==frame)frame.append(imagePlane);
      photo.src=scenePhoto(room.id,world,stage);
      photo.alt=tunnelHere?(stage.sceneEncounter==='correo'?'Mostrador del correo neumático con tres bocas en la pared.':'Dos pasarelas cruzan el túnel, una junto a un farol y otra con barandilla de cuerda.') :greenhouseHere?(world==='A'?'Una lámpara de señales y su palanca de latón descansan sobre el banco de semillas del invernadero.':'Los raíles de un carro de semillas y sus palancas siguen en pie bajo los cristales rotos.') :room.id==='salon'&&world==='A'?'Elías, el hermano de Ada, está sentado junto a la chimenea con un álbum sobre las rodillas.':(room.title||'Sala')+' · '+labels[world];
      photo.width=960;photo.height=room.id==='salon'&&world==='A'?640:540;photo.decoding='async';imagePlane.append(photo);
      if(room.id==='vestibulo')photo.alt=world==='A'
        ?'Vestíbulo de la casa habitada. En la pared se ve el llavero de los cuatro medallones.'
        :'El mismo vestíbulo treinta años después. El llavero sigue en su sitio.';
      const map=coordinates[rooms.indexOf(room.wing||room.id)]||coordinates[0];
      const viewKey=room.id+'/'+world+'/'+stage?.number;
      function addPreview(control,src,cls,crop){
        const caption=el('span','mansion-preview-label',control.textContent);
        const frame=el('span','mansion-preview-image'),thumb=el('img',cls==='mansion-room-preview'?'mansion-photo':null);
        thumb.alt='';thumb.src=src;thumb.width=128;thumb.height=78;thumb.decoding='async';
        if(crop){frame.dataset.crop='true';thumb.style.setProperty('transform-origin',crop[0]+'% '+crop[1]+'%');}
        frame.append(thumb);
        control.className='mansion-view-preview '+cls;control.replaceChildren(frame,caption);viewNav.append(control);
      }
      const details=el('div','mansion-examine');details.setAttribute('role','group');details.setAttribute('aria-label','Objetos y lugares que puedes examinar');
      function marker(label,point,handler,n,detail=null){
        const primary=localStage&&n===1;
        const control=button('',handler,'mansion-marker'+(primary?' mansion-device-pin':' mansion-find'));
        if(Number.isInteger(n))control.id='mansion-place-object-'+n;
        control.style.setProperty('--x',point[0]+'%');control.style.setProperty('--y',point[1]+'%');
        if(primary){
          const dot=el('span','mansion-dot');dot.setAttribute('aria-hidden','true');
          control.append(dot,el('span','mansion-marker-label',label));imagePlane.append(control);
          if(point[0]>68)control.className+=' mansion-pin-end';
        }else{
          if(detail){
            const photo=el('img','mansion-find-photo');photo.alt='';photo.width=80;photo.height=64;photo.loading='lazy';
            photo.src=evidencePhoto(detail,roomId,world);control.append(photo);
          }
          control.append(el('span','mansion-find-label',label));details.append(control);
        }
        return control;
      }
      function returnButton(index,extra=false){
        return button('Volver al escenario',()=>{
          const fromPreview=activeDevice&&devicePreviewOrigin===viewKey;
          activeDevice=false;selectedEvidence=null;devicePreviewOrigin='';stopAudio();draw();
          if(extra){const list=panel.querySelector('.mansion-room-notes');if(list)list.open=true;}
          const target=fromPreview?panel.querySelector('.mansion-device-preview'):extra?panel.querySelectorAll('.mansion-extra-find')[index]:panel.querySelector('#mansion-place-object-'+(index+1));
          target?.focus({preventScroll:true});target?.scrollIntoView?.({block:'center'});
        });
      }
      if(localStage){
        const names=areaControls[room.id]||devices[stage.number-1]||[];
        const subject=meetingHere&&related.find(item=>item.role===world&&(item.dialogue||item.frontImage));
        const point=areaScene(room.id,world)?.slice(1)||(irrigationHere?(world==='A'?[85,56]:[23,45]):greenhouseHere?(world==='A'?[24,65]:[79,73]):meetingHere?(world==='A'?[32,56]:[56,62]):clockHere?[72,62]:drawerHere?(world==='A'?[70,87]:[62,83]):stage.number===3?(world==='A'?[83,47]:[48,61]):stage.number===11?(world==='A'?[17,49]:[86,69]):map[0]);
        const label=tunnelHere?(stage.sceneEncounter==='correo'?'Explorar el correo neumático':world==='A'?'Examinar las pasarelas':'Acercarse a los conductos'):irrigationHere?(world==='A'?'Reparar la unión':'Examinar la maceta y el riego'):greenhouseHere?(world==='A'?'Programar la lámpara':'Examinar el carro de semillas'):platesHere?(world==='A'?'Examinar la placa fija':'Examinar la placa móvil'):drawerHere?'Examinar la cerradura del cajón':meetingHere&&world==='B'?'Examinar la fotografía':names[world==='B'?1:0]||names[0]||'Examinar el mecanismo';
        const openDevice=fromPreview=>{
          activeDevice=true;selectedEvidence=null;devicePreviewOrigin=fromPreview?viewKey:'';
          if(subject?.dialogue){
            encounterSpoken=true;
            rememberClue(subject,world,roomId,state.current);
          }
          draw();focusTarget('.mansion-puzzle-title');
        };
        const pin=marker(label,point,()=>openDevice(false),1);
        if(!activeDevice&&selectedEvidence==null){
          const imageAction=button('',()=>openDevice(false),'mansion-scene-open');
          imageAction.setAttribute('aria-label',label);imageAction.title=label;
          // The marked object on this photograph provides the same keyboard action.
          imageAction.tabIndex=-1;imagePlane.insertBefore(imageAction,photo);imageAction.append(photo);
          const rackPhoto=world==='A'?'/mansion-llavero-fondo.webp':'/mansion-vestibulo-B.webp';
          const dedicated=stage.number===1?rackPhoto:subject?.frontImage||
            (subject?.dialogue?'/mansion-elias.webp':clockHere?'/mansion-instrument-reloj.webp':stage.number===11?'/mansion-instrument-radio.webp':null);
          const target=button(stage.number===1?'Ampliar el llavero':meetingHere?salonAction:'Ver de cerca',()=>openDevice(true));
          target.setAttribute('aria-label',stage.number===1?'Ampliar el llavero del vestíbulo':meetingHere?salonAction:'Ver de cerca · '+label);
          if(stage.number===1&&world==='B')target.dataset.oldRack='true';
          addPreview(target,dedicated||photo.src,'mansion-device-preview',dedicated?null:point);
          if(meetingHere)salonPreview=target;
        }
        if(platesHere){
          const plate=related.find(entry=>entry.role===world&&entry.kind==='photo-grid');
          const preview=plate&&window.MansionPlacas?.thumbnail(plate);
          if(preview){
            const glass=el('img','mansion-glass-object');glass.alt='';glass.src=preview;
            pin.classList.add('mansion-glass-pin');pin.insertBefore(glass,pin.firstElementChild);
          }
        }
        if(drawerHere)pin.classList.add('mansion-drawer-pin');
        if(clockHere){
          pin.className+=' mansion-clock-pin';
          const body=el('img','mansion-clock-case');body.src='/mansion-instrument-reloj.webp';body.alt='';
          pin.insertBefore(body,pin.firstElementChild);
        }
        if(subject?.dialogue)pin.className+=' mansion-elias-pin';
        if(subject?.frontImage){
          pin.className+=' mansion-photo-pin';
          const print=el('img','mansion-scene-print');print.src=subject.frontImage;print.alt='';
          pin.insertBefore(print,pin.firstElementChild);
        }
      }
      function inspectItem(item,index){
        if(busy)return;
        const place=roomId,perspective=world,step=state.current;
        const open=()=>{
          if(tab!=='scene'||onMap||roomId!==place||world!==perspective||state.current!==step)return;
          selectedEvidence=index;activeDevice=false;
          if(!Array.isArray(state.notebook))seen.set(noteKey(item,world),{...item,world,roomId:place});
        };
        if(item.id&&Array.isArray(state.notebook)&&!state.notebook.some(e=>e.id===item.id&&e.world===world)){
          return act({op:'observe',stage:state.current,roomId:place,world,evidenceId:item.id},open,()=>focusTarget('.mansion-inspection h4'));
        }
        open();draw();focusTarget('.mansion-inspection h4');
      }
      function itemLabel(item){
        return item.title===labels[world]?(roomId==='patio'?'Observar el patio':'Observar la habitación'):item.title||'Examinar un objeto';
      }
      function markReading(control,item){
        const read=observations().some(e=>noteKey(e,e.world||world)===noteKey(item,world));
        if(read){control.dataset.read='true';control.setAttribute('aria-label','Volver a examinar · '+itemLabel(item));}
      }
      for(const [i,item] of localItems.slice(0,2).entries()){
        if(localStage&&stage.sceneEncounter==='elias'&&(item.dialogue||item.frontImage))continue;
        const control=marker(itemLabel(item),map[i+1],()=>inspectItem(item,i),i+(localStage?2:1),item);
        markReading(control,item);
        if(isGuardianClue(item)){
          control.classList.add('mansion-clue-entry');
          const copy=control.querySelector('.mansion-find-label');
          copy.append(el('small','mansion-clue-source',guardianSource(world)));
          control.setAttribute('aria-label',(control.dataset.read?'Volver a examinar ':'Examinar ')+itemLabel(item)+' · '+guardianSource(world));
        }
      }
      const encounter=(state.missions||[]).find(m=>m.available&&m.room===room.id);
      if(encounter){
        const pin=marker(encounter.title,[24,23],()=>{
          stopAudio();activeDevice=false;selectedEvidence=null;openMission=encounter.id;missionSource=encounter.id;tab='bag';
          draw();focusTarget('.mansion-encounter-title');
        },'✦');
        pin.className+=' mansion-mission-pin';pin.setAttribute('aria-label','Misión opcional · '+encounter.title);
      }
      const caption=el('div','mansion-caption'),location=el('h3','mansion-room-title',room.title);
      location.tabIndex=-1;
      caption.append(el('span','mansion-location-world',reader?labels[world]+' · '+reader:labels[world]),location);
      frame.append(caption);
      if(meetingHere&&!activeDevice){
        const story=el('header','mansion-meeting-story');
        const title=el('h3','mansion-meeting-title',world==='A'?'Una página vacía':'La fotografía de la mesa');title.tabIndex=-1;
        const line=world==='A'?'Elías sujeta la página para que no se cierre. «Aquí iba la de aquella tarde». Pídele que te cuente qué recuerda.':'La luz de la ventana cae sobre una foto de los dos hermanos. Levántala para descubrir qué dejó Ada en el reverso.';
        story.append(el('span','mansion-salon-place',labels[world]+' · Salón de Elías'),title,el('p',null,line));
        if(salonPreview)story.append(salonPreview);
        scene.append(story);
      }
      scene.append(frame);
      const tools=el('aside','mansion-objective mansion-scene-tools');
      const onDevice=localStage&&activeDevice;
      if(!onDevice)panel.append(scene);
      if(inVestibule){
        const setting=el('details','mansion-room-description');
        setting.append(el('summary',null,'Descripción del vestíbulo'),el('p',null,description?.text||(world==='A'?'El cojín bordado de Ada está sobre el banco, junto al llavero.':'Junto al viejo llavero, una esquina de papel asoma detrás del cajetín.')));
        tools.append(setting);
      }
      if(stage){
        const heading=el('h3','mansion-tools-heading',inVestibule?'Indicios del vestíbulo':onDevice?room.title:'Objetos de esta casa');
        tools.append(heading);
        const task=localStage&&!onDevice&&!stage.guide&&(stage.contributions?.[world]?.objective||(stage.number===3?
          (world==='A'?'Desde aquí controlas la manivela. La otra casa tiene una vista del interior del pozo.':'Desde aquí ves el fondo del pozo. La manivela se conserva en la otra casa.'):''));
        if(meetingHere&&!onDevice)tools.append(el('p','mansion-paper-task',world==='A'?
          'Habla con Elías. Fíjate en lo que hacía mientras Ada doblaba el papel.':
          'Examina la fotografía de la mesa y dale la vuelta para ver qué dibujó Ada.'));
        else if(irrigationHere&&!onDevice)tools.append(el('p','mansion-paper-task',world==='A'?
          'Tu herbario identifica las plantas y tu plano indica adónde van los tubos. Pide a la otra casa que te describa el brote.':
          'Observa las hojas y la punta del tallo. Describe ambos rasgos a la otra casa y recupera la junta del cajón.'));
        else if(greenhouseHere&&!onDevice)tools.append(el('p','mansion-paper-task',world==='A'?
          'Tu lámpara llega hasta el otro invernadero. Pide que te describan la hoja del cristal y busca su señal en el cuaderno.':
          'Mira qué forma tiene la hoja del cristal y descríbela a la casa habitada. Cuando llegue su señal, podrás guiar el carro.'));
        else if(platesHere&&!onDevice)tools.append(el('p','mansion-paper-task',world==='A'?
          'Empieza por los dos clavos de la placa fija. Lee la letra y el número de cada uno para que la casa abandonada pueda alinear su copia.':
          'Localiza los dos clavos en tu copia. Necesitas sus posiciones en la placa fija para saber hacia dónde moverla.'));
        else if(drawerHere&&!onDevice)tools.append(el('p','mansion-paper-task',world==='A'?
          'Examina la tira de cera del escritorio. Para saber qué marcas leer te hará falta la leyenda de la casa abandonada.':
          'Examina la tarjeta del químico. La leyenda te permite distinguir las marcas del cajón y la tabla te da el símbolo de cada número.'));
        else if(clockHere&&!onDevice)tools.append(el('p','mansion-paper-task',world==='A'?
          'Examina la huella de la aguja corta. La otra casa necesita saber qué hora acababa de pasar.':
          'Mira a qué cifra llega la raya del cristal. Tu pareja la necesita para colocar el minutero.'));
        else if(localStage&&!onDevice&&stage.sceneEncounter==='pozo')tools.append(el('p','mansion-paper-task',world==='A'?
          'Inspecciona el torno y el cordón. La escala que necesitas para calcular el descenso se ve desde la casa abandonada.':
          'Busca el imán en el cajón y mira la escala del pozo. Quien maneja el torno necesita tus dos medidas.'));
        else if(task)tools.append(el('p','mansion-paper-task',task));
      }
      if(details.childElementCount)tools.append(details);
      if(selectedEvidence!=null&&localItems[selectedEvidence]){
        const extra=selectedEvidence>=2;
        const inspection=el('section','mansion-inspection');
        const item=localItems[selectedEvidence];
        const back=returnButton(extra?selectedEvidence-2:selectedEvidence+(localStage?1:0),extra);
        inspection.append(evidenceCard(item));
        if(item.mailClue||item.echoClue||item.irrigationClue||item.greenhouseClue||platesHere&&item.kind==='photo-grid'||item.elementClue||item.wellDetail||item.clockTrace||item.imageAlt&&item.image){
          scene.replaceChildren(inspection);
          back.setAttribute('aria-label','Volver al escenario · '+room.title);
          addPreview(back,photo.src,'mansion-room-preview');
          if(localStage&&(tunnelHere&&(item.mailClue||item.echoClue)||irrigationHere&&item.irrigationClue||greenhouseHere&&item.greenhouseClue||platesHere&&item.kind==='photo-grid'||drawerHere&&item.elementClue||stage.sceneEncounter==='pozo'&&item.wellDetail))inspection.append(button(tunnelHere?'Volver a la escena':irrigationHere?(world==='A'?'Volver a la unión':'Volver a las válvulas'):greenhouseHere?(world==='A'?'Programar la lámpara':'Examinar el carro de semillas'):platesHere?'Volver a la mesa de luz':drawerHere?'Ajustar mis dos ruedas':'Examinar el aparejo',()=>{
            selectedEvidence=null;activeDevice=true;stopAudio();draw();focusTarget('.mansion-puzzle-title');
          },'mansion-primary'));
          if(localStage&&item.clockTrace)inspection.append(button('Ajustar mi aguja',()=>{
            selectedEvidence=null;activeDevice=true;stopAudio();draw();focusTarget('.mansion-puzzle-title');
          },'mansion-primary'));
          if(localStage&&isGuardianClue(item)){
            const useOtherLock=isGuardNotebook(item)&&!paired&&world==='B'&&!stage.contributions?.A?.done;
            const label=useOtherLock?'Ir al llavero de la casa habitada':'Examinar el llavero';
            inspection.append(button(label,()=>{
              selectedEvidence=null;activeDevice=true;stopAudio();
              if(useOtherLock)selectHouse('A',true);
              else{draw();focusTarget('.mansion-puzzle-title');}
            },'mansion-primary'));
          }
          if(localStage&&stage.number===11)inspection.append(button(devices[10][world==='A'?0:1],()=>{
            selectedEvidence=null;activeDevice=true;stopAudio();draw();focusTarget('.mansion-puzzle-title');
          },'mansion-primary'));
        }else{inspection.append(back);tools.append(inspection);}
      }
      if(stage){
        if(shared&&!options.blockEntry)tools.append(mesaHost);
        else if(!shared&&!stage.guide) {
          const objective=el('section','mansion-objective');
          objective.append(el('p','mansion-eyebrow','Objetivo actual'),el('h3',null,stage.title),el('p',null,stage.brief));
          if(!localStage)objective.append(button('Ir al objetivo',()=>travel(stage.room,!state.rooms.some(room=>room.id===stage.room&&room.wing)),'mansion-primary'));
          tools.append(objective);
        }else if(!localStage){
          tools.append(button('Ir al objetivo',()=>travel(stage.room,!state.rooms.some(room=>room.id===stage.room&&room.wing)),'mansion-primary'));
        }
        if(onDevice){
          const back=returnButton(0);back.setAttribute('aria-label','Volver al escenario · '+room.title);
          addPreview(back,photo.src,'mansion-room-preview');
          const puzzle=displayPuzzle(stage);
          panel.append(puzzle,message);
        }
      }
      if(roomId==='vestibulo'){const letter=letterTrigger();if(letter)tools.append(letter);}
      tools.insertBefore(roomLocator(room),tools.children[0]);
      panel.append(tools);
      placeRoomLocator();
      if(localStage&&stage?.recording)panel.append(recording(stage.recording));
      if(localItems.length>2){
        const ledger=el('details','mansion-room-notes');ledger.append(el('summary',null,'Otras observaciones de la sala'));
        for(const [offset,clue] of localItems.slice(2).entries()){
          const extra=button('',()=>inspectItem(clue,offset+2),'mansion-secondary mansion-extra-find');
          const thumb=el('img','mansion-find-photo');thumb.src=evidencePhoto(clue,roomId,world);thumb.alt='';thumb.width=80;thumb.height=64;thumb.loading='lazy';
          extra.append(thumb,el('span','mansion-find-label',itemLabel(clue)));
          markReading(extra,clue);
          ledger.append(extra);
        }
        panel.append(ledger);
      }
    }
    const inventoryObjects={
      iman:[3,'El hierro forma una herradura. Los dos extremos están pulidos por el uso.'],
      cordon:[3,'Cordón trenzado de la campana. Se puede anudar.'],
      sonda:[3,'La cuerda sujeta el imán por el arco y deja libres sus dos puntas.'],
      llave:[3,'Una llave de metal con el vástago largo y los dientes gastados.'],
      junta:[8,'Un aro flexible de caucho para sellar una unión.'],
      frasco:[9,'Un recipiente vacío de vidrio. La luz atraviesa sus paredes.'],
      recipiente:[10,'Un recipiente de vidrio grueso. La luz atraviesa sus paredes.'],
      tirador:[10,'Un tramo de cordel que se puede tensar con la mano.'],
      campanilla:[10,'Una pequeña campana con un punto de sujeción en la parte superior.'],
      reclamo:[10,'La campanilla y el cordel forman ahora una sola pieza.'],
      bobinaA:[13,'Alambre de cobre enrollado alrededor de un núcleo.'],
      bobinaB:[13,'La bobina de cobre ha cruzado la esclusa.'],
      lenteB:[13,'Una pieza de vidrio curvado que concentra la luz.'],
      lenteA:[13,'La lente de vidrio ha cruzado la esclusa.']
    };
    function inventoryImage(src,cls){
      const photo=el('img',cls);
      photo.alt='';photo.src=src;photo.loading='lazy';photo.decoding='async';
      return photo;
    }
    function inventoryReturn(){
      switchTab('scene');
      if(onMap||state.ending)focusArrival();
      else focusTarget(activeDevice?'.mansion-puzzle-title':'.mansion-room-title');
    }
    async function inventoryMechanism(){
      const stage=state.stage;
      if(!stage||busy)return;
      if(onMap||roomId!==stage.room)await travel(stage.room,true);
      if(onMap||roomId!==stage.room||state.stage?.number!==stage.number)return;
      activeDevice=true;selectedEvidence=null;switchTab('scene');focusTarget('.mansion-puzzle-title');
    }
    function inventoryCard(item){
      const artId=item.id==='llave-del-pozo'?'llave':item.id;
      const entry=Object.hasOwn(inventoryObjects,artId)?inventoryObjects[artId]:null;
      const card=el('details','mansion-inventory-object');
      const top=el('summary'),name=el('span','inventory-object-name',item.title||'Objeto recogido');
      const copy=el('div','inventory-object-copy');
      const src=entry?'/inventario-ada-'+artId.toLowerCase()+'.webp':'/inventario-ada-maletin.webp';
      const photo=inventoryImage(src,'inventory-object-img');
      photo.width=384;photo.height=384;
      top.append(photo,name,el('span','inventory-object-verb','Examinar'));
      const context=labels[item.world]||(item.world==='both'?'Compartido entre las dos casas':'');
      if(context)copy.append(el('span','inventory-object-world',context));
      const description=item.description||item.text||entry?.[1];
      if(description)copy.append(el('p',null,description));
      if(state.stage&&entry?.[0]===state.stage.number)copy.append(button('Abrir el mecanismo de esta prueba',inventoryMechanism,'mansion-secondary'));
      card.append(top,copy);return card;
    }
    function missions(){
      const list=el('section','mansion-missions'),intro=el('header','inventory-mission-heading');
      intro.append(el('h3',null,'Misiones opcionales'),el('p',null,'Completa estas historias para conseguir llaves de Código Valdemar.'));
      list.append(intro);
      for(const mission of state.missions||[]){
        const section=el('article','mansion-card');
        const expanded=openMission===mission.id&&mission.available&&!mission.completed;
        section.dataset.open=String(expanded);
        section.dataset.state=mission.completed?'complete':mission.available?'available':'locked';
        const known=['nox','diario','jardin','puerta'].includes(mission.id);
        const photo=inventoryImage(mission.kind==='nox-refugio'?'/mansion-nox-refugio-'+world+'.webp':known?'/mision-ada-'+mission.id+'.webp':roomImage(mission.room,world)||'/inventario-ada-maletin.webp','inventory-mission-img');
        const cover=el('div','inventory-mission-cover'),body=el('div','inventory-mission-body');
        cover.append(photo);
        if(mission.reward)cover.append(el('span','inventory-mission-reward',mission.reward+(mission.reward===1?' llave':' llaves')));
        section.append(cover,body);
        const heading=el('h4',missionSource===mission.id?'mansion-encounter-title':null,mission.title);
        heading.tabIndex=-1;body.append(heading);
        if(mission.completed){
          body.append(el('p','inventory-mission-status','Misión completada'));
        }else if(!mission.available){
          body.append(el('p','inventory-mission-status',mission.brief||'Aún por descubrir'));
        }else{
          if(mission.brief)body.append(el('p',null,mission.brief));
          const open=button(expanded?'Cerrar misión':'Abrir misión',()=>{
            openMission=expanded?null:mission.id;draw();
            if(openMission)focusTarget('.mansion-missions .mansion-mission-focus, .mansion-missions .mansion-puzzle-title');
            else focusTarget('.inventory-mission-button-'+mission.id);
          });
          open.className+=' inventory-mission-button-'+mission.id;
          open.setAttribute('aria-expanded',String(expanded));body.append(open);
          if(expanded){
            const work=el('div','inventory-mission-work');
            for(const clue of (mission.evidence||[]).filter(item=>roleAllowed(item,world)))work.append(evidenceCard(clue,mission.room));
            work.append(displayPuzzle(mission,true));section.append(work);
          }
        }
        if(missionSource===mission.id)body.append(button('Volver al lugar del hallazgo',()=>{
          openMission=null;switchTab('scene');focusTarget('.mansion-mission-pin');
        }));
        list.append(section);
      }
      return list;
    }
    function drawBag(){
      const items=(state.inventory||[]).filter(item=>!labels[item.world]||item.world===world);
      const header=el('header','inventory-heading'),title=el('div');
      title.append(el('h3',null,'Inventario'),el('p',null,labels[world]+' · '+items.length+(items.length===1?' objeto':' objetos')));
      header.append(title);
      if(items.length)header.append(button('Volver al escenario',inventoryReturn));
      panel.append(header);
      if(items.length){
        const shelf=el('div','inventory-shelf');shelf.setAttribute('aria-label','Objetos recogidos');
        for(const item of items)shelf.append(inventoryCard(item));
        panel.append(shelf);
      }else{
        const empty=el('section','inventory-empty'),content=el('div','inventory-empty-copy');
        const photo=inventoryImage('/inventario-ada-maletin.webp','inventory-empty-img');photo.loading='eager';
        const actions=el('div','inventory-empty-actions');
        actions.append(button('Volver al escenario',inventoryReturn,'mansion-primary'),
          button('Ver evidencias',()=>{switchTab('evidence');builtTabs.get('evidence').focus();},'mansion-secondary'));
        content.append(el('h4',null,'El maletín está vacío'),
          el('p',null,'Aquí se guardan los objetos que recojas en esta casa. Los indicios que examines quedan en Evidencias.'),actions);
        empty.append(photo,content);panel.append(empty);
      }
      if(state.missions?.length)panel.append(missions());
    }
    function drawEvidence(){
      const notebook=el('section','mansion-notebook'),heading=el('header','mansion-notebook-heading');
      const layout=el('div','mansion-notebook-layout'),pages=el('section','mansion-notebook-pages'),album=el('section','mansion-notebook-archive');
      const places=state.rooms||[],grouped=new Map(),unique=new Set(),heard=new Set();
      const entries=Object.entries(state.recordings||{});
      const normalize=text=>String(text||'').trim().replace(/^[«“"]+|[»”"]+$/g,'').trim();
      const visible=item=>roleAllowed(item,world)&&(!labels[item.world]||item.world===world);
      function addRecord(item){
        const record=entries.find(([,entry])=>normalize(entry.text)===normalize(item.text));
        if(!record)return item;
        heard.add(record[0]);return {...item,audio:record[1].audio};
      }
      for(const item of observations().slice().reverse()){
        const house=isLetterBack(item)?'both':labels[item.world]?item.world:labels[item.role]?item.role:world;
        if((paired&&!visible(item))||!roleAllowed(item,house))continue;
        const key=noteKey(item,house);
        if(unique.has(key))continue;
        unique.add(key);
        const id=places.some(room=>room.id===item.roomId)?item.roomId:'';
        if(!grouped.has(id))grouped.set(id,[]);
        grouped.get(id).push(addRecord({...item,world:house}));
      }
      function backToRoom(room,exploreFirst){
        const female=room.id==='galeria';
        const placeName=room.title.slice(0,1).toLocaleLowerCase('es')+room.title.slice(1);
        const label=(exploreFirst?(female?'Explorar la ':'Explorar el '):(female?'Volver a la ':'Volver al '))+placeName;
        return button(label,async()=>{
          if(busy)return;
          if(room.id===roomId&&!onMap){activeDevice=false;selectedEvidence=null;switchTab('scene');}
          else await travel(room.id);
          if(tab==='scene')focusTarget('.mansion-room-title');
        },'mansion-note-return');
      }
      const context=paired?'Indicios de la '+labels[world].toLowerCase()+' agrupados por estancia.':'Compara los indicios de las dos casas en cada estancia.';
      heading.append(el('h3',null,'Evidencias'),el('p',null,context));
      pages.append(el('h4','mansion-notebook-section','Mis observaciones'));
      if(!grouped.size){
        const empty=el('div','mansion-notebook-empty'),body=el('div','mansion-notebook-empty-copy');
        const room=places.find(item=>item.id===roomId&&item.unlocked)||places.find(item=>item.unlocked);
        body.append(el('p',null,'Examina un punto marcado del escenario para guardar tu primera observación en esta casa.'));
        if(room)body.append(backToRoom(room,true));
        empty.append(body);pages.append(empty);
      }
      const latestRoom=grouped.keys().next().value;
      const openRoom=grouped.has(roomId)?roomId:latestRoom;
      for(const [id,notes] of grouped){
        const room=places.find(place=>place.id===id),group=el('details','mansion-notebook-room');
        const summary=el('summary'),list=el('div','mansion-notebook-entries');
        const clues=notes.filter(item=>!isRoomDescription(item)),surroundings=notes.filter(isRoomDescription);
        summary.append(el('span',null,room?.title||'Anotaciones guardadas'),el('small',null,clues.length+(clues.length===1?' indicio':' indicios')));
        group.open=id===openRoom;
        for(const house of paired?['both',world]:['both','A','B']){
          const houseClues=clues.filter(item=>item.world===house);
          if(!houseClues.length)continue;
          const shelf=el('section','mansion-notebook-house');
          shelf.dataset.house=house;
          shelf.append(el('h5',null,labels[house]||'Compartido entre las dos casas'));
          for(const item of houseClues)shelf.append(evidenceCard(item,id,clues.length>1&&id===latestRoom&&item===clues[0]));
          list.append(shelf);
        }
        if(surroundings.length){
          const text=el('details','mansion-room-description');
          text.append(el('summary',null,'Descripciones de la estancia'));
          for(const item of surroundings)text.append(el('p',null,labels[item.world]+' · '+item.text));
          list.append(text);
        }
        if(room?.unlocked)list.append(backToRoom(room,false));
        group.append(summary,list);pages.append(group);
      }
      album.append(el('h4','mansion-notebook-section','Archivo de la aventura'));
      const letter=letterTrigger();if(letter){album.append(letter);heard.add('carta');}
      const archived=archivedLetter();
      for(const item of (state.album||[]).filter(item=>item!==archived&&visible(item)))album.append(evidenceCard(addRecord(item),null));
      for(const [id,entry] of entries){
        if(heard.has(id)||!visible(entry))continue;
        album.append(evidenceCard({...entry,id},null));
      }
      appendStory(album);
      layout.append(pages);if(album.childElementCount>1)layout.append(album);
      notebook.append(heading,layout);panel.append(notebook);
    }
    function drawHints(){
      const stage=state.stage;
      if(!stage){
        const desk=el('section','mansion-hint-desk'),cover=el('header','mansion-hint-cover');
        const picture=el('img','mansion-hint-scene'),intro=el('div','mansion-hint-intro');
        picture.src=state.ending?'/mansion-finale.webp':roomImage(roomId,world)||'/mansion-room-1.webp';picture.alt='';
        intro.append(el('p','mansion-hint-location','Pistas'),el('h3',null,state.ending?'Investigación completada':'La mansión'),
          button(state.ending?'Ver el desenlace':'Volver al escenario',()=>{switchTab('scene');builtTabs.get('scene').focus();},'mansion-secondary mansion-hint-return'));
        cover.append(picture,intro);desk.append(cover);panel.append(desk);return;
      }
      const tiers=stage.hintOptions||[];
      const keys=n=>n+(n===1?' llave':' llaves');
      const fundsKnown=Number.isInteger(state.balance);
      const desk=el('section','mansion-hint-desk');
      const cover=el('header','mansion-hint-cover'),intro=el('div','mansion-hint-intro');
      const mechanisms=[null,null,'well-detail','instrument-reloj','taller-elementos',null,'taller-esferas',
        'taller-riego','taller-vias','taller-presencia','instrument-radio','taller-morse','taller-intercambio','taller-acta','taller-paneles'];
      const mechanism=['invernadero','riego'].includes(stage.sceneEncounter)?null:stage.sceneEncounter==='elementos'?'taller-elementos':mechanisms[stage.number-1],picture=el('img','mansion-hint-scene');
      const source=['correo','eco'].includes(stage.sceneEncounter)?tunnelPhoto(stage.sceneEncounter,world):stage.sceneEncounter==='invernadero'?telegraphPhoto(world):mechanism?'/mansion-'+mechanism+'.webp':roomImage(stage.room,world);
      if(source){picture.src=source;picture.alt='';picture.decoding='async';cover.append(picture);}
      intro.append(el('p','mansion-hint-location','Pistas · Prueba '+stage.number+' de '+(state.total||15)),
        el('h3',null,stage.title));
      if(fundsKnown)intro.append(el('p','mansion-hint-balance','Código Valdemar · '+keys(state.balance)));
      intro.append(button('Volver a la prueba',inventoryMechanism,'mansion-secondary mansion-hint-return'));
      cover.append(intro);desk.append(cover);
      const guide={
        open:{title:'Orientación',detail:'Te indica en qué fijarte primero.',art:'lupa'},
        second:{title:'Pista detallada',detail:'Te ayuda a relacionar los indicios.',art:'cuaderno'},
        solution:{title:'Solución explicada',detail:paired?'Revela la respuesta que necesitas para tu parte.':'Revela cómo resolver esta prueba.',art:'carta'}
      };
      const list=el('div','mansion-hint-cards');
      for(const tier of tiers){
        const info=guide[tier.op];
        if(!info)continue;
        const amount=keys(tier.cost),need=fundsKnown&&state.balance<tier.cost;
        const card=el('section','mansion-hint-card');
        const art=el('img','mansion-hint-art');
        art.src='/mansion-pista-'+info.art+'.webp';art.alt='';art.decoding='async';
        const content=el('div','mansion-hint-copy');
        content.append(el('h4',null,info.title));
        if(tier.text){
          const clue=el('p','mansion-hint-answer mansion-hint-read-'+tier.op,tier.text);clue.tabIndex=-1;
          content.append(el('small','mansion-hint-owned','Pista abierta'),clue);
        }else{
          content.append(el('p','mansion-hint-purpose',info.detail));
          if(need)content.append(el('span','mansion-hint-price','Requiere '+amount));
          else if(pendingHint===tier.op){
            const sentence=tier.cost===1?'Se descontará 1 llave de Código Valdemar.':'Se descontarán '+amount+' de Código Valdemar.';
            const confirm=button('Confirmar · '+amount,()=>act({op:'hint',stage:stage.number,tier:tier.op,quotedCost:tier.cost},
              ()=>{pendingHint=null;},()=>focusTarget('.mansion-hint-read-'+tier.op)),'mansion-primary mansion-hint-confirm');
            const cancel=button('Cancelar',()=>{pendingHint=null;draw();focusTarget('.mansion-hint-buy-'+tier.op);},'mansion-secondary');
            content.append(el('p','mansion-hint-quote',sentence+' Podrás releerla cuando quieras durante esta prueba.'),confirm,cancel);
          }else{
            const buy=button('Abrir por '+amount,()=>{pendingHint=tier.op;draw();focusTarget('.mansion-hint-confirm');},
              'mansion-secondary mansion-hint-buy-'+tier.op);
            buy.setAttribute('aria-label','Abrir '+info.title.toLowerCase()+' por '+amount);content.append(buy);
          }
        }
        card.append(art,content);list.append(card);
      }
      desk.append(list);
      if(!tiers.length)desk.append(el('p',null,'Esta prueba se resuelve con los indicios del escenario.'),
        button('Consultar mis evidencias',()=>{switchTab('evidence');builtTabs.get('evidence').focus();}));
      if(tiers.some(tier=>!tier.text&&fundsKnown&&tier.cost>state.balance)){
        const vault=el('aside','mansion-hint-keys');
        const door=el('a','mansion-secondary','Visitar la Sala de Ada');
        door.href='/#desafios?seccion=sala&mundo=mapa';door.dataset.visitRoom='mapa';door.setAttribute('aria-haspopup','dialog');
        vault.append(el('p',null,'Reúne los seis hallazgos de la Sala de Ada y resuelve la deducción final. La primera vez que la resuelvas recibirás una llave de Código Valdemar.'),door);
        desk.append(vault);
      }
      panel.append(desk);
    }
    function draw(){
      if(disposed||!state)return;
      const mapPage=onMap&&tab==='scene'&&!state.ending;
      // Keep the route to the next room ahead of the detailed objectives in keyboard order.
      if(mapPage&&root.lastElementChild!==dock)root.append(dock);
      else if(!mapPage){
        const afterDock=options.blockEntry?panel:toolbar;
        if(dock.nextElementSibling!==afterDock)root.insertBefore(dock,afterDock);
      }
      if(options.blockEntry){
        const beforeHeader=mapPage?panel:toolbar;
        if(beforeHeader.nextElementSibling!==header)root.insertBefore(header,beforeHeader.nextElementSibling);
      }
      drawHeader();
      for(const [key,node] of builtTabs){node.setAttribute('aria-selected',String(tab===key));node.tabIndex=tab===key?0:-1;}
      panel.setAttribute('aria-labelledby','mansion-tab-'+tab);
      panel.replaceChildren();
      if(tab!=='scene'||!activeDevice||state.stage?.room!==roomId)panel.append(message);
      if(tab==='scene')drawScene();else if(tab==='bag')drawBag();else if(tab==='evidence')drawEvidence();else drawHints();
      if(shared&&(options.blockEntry||tab!=='scene'||!state.stage||mapPage))header.append(mesaHost);
      message.textContent=notice;message.dataset.error=String(noticeError);
      const section=currentSection();
      if(lastSection&&section!==lastSection&&!restoringSection)options.onSection?.(section);
      lastSection=section;
    }
    function openSection(section,focus=false){
      if(section==='reto'||section==='extra'){
        options.openRoom?.();
        return;
      }
      const id=Object.keys(sections).find(key=>sections[key]===section)||'scene';
      if(section==='resolver'&&state.stage&&!state.ending&&(onMap||roomId!==state.stage.room)){
        return travel(state.stage.room,true,true);
      }
      if(id==='scene')activeDevice=!onMap&&section==='resolver'&&Boolean(state.stage)&&roomId===state.stage.room;
      restoringSection=true;
      try{switchTab(id);}finally{restoringSection=false;}
      if(focus)builtTabs.get(id).focus();
    }
    function update(value){
      const next=value?.mansion||value?.state||value;
      if(!next)return;
      if(next.revision===state?.revision&&next.current===state?.current&&Boolean(next.ending)===Boolean(state?.ending)){
        if(next.stage?.score&&next.stage.score.errors>(state.stage?.score?.errors??-1)){
          state={...state,stage:{...state.stage,score:next.stage.score}};
          if(tab==='scene'&&activeDevice)window.MesaDeJuego?.showTrial?.(panel.querySelector('.mansion-puzzle'),next.stage.score);
        }
        return;
      }
      const previousFocus=document.activeElement;
      const mayFocus=!previousFocus||previousFocus===document.body||
        !previousFocus.closest?.('dialog[open]')&&root.contains(previousFocus);
      const signalArriving=world==='B'&&tab==='scene'&&activeDevice&&
        previousFocus?.closest?.('.mansion-greenhouse-work')&&
        !state.stage?.greenhouseStatus?.sent&&next.stage?.greenhouseStatus?.sent;
      const readingSignalClue=signalArriving&&previousFocus.closest('.greenhouse-reference');
      const advanced=apply(value);
      if(advanced===undefined)return;
      if(!advanced&&onMap&&tab==='scene'&&!state.ending){
        // Partner activity updates the objectives; room access depends only on the stage.
        drawStageGuide(state.stage);return;
      }
      draw();
      if(advanced&&mayFocus)focusArrival();
      else if(signalArriving&&mayFocus){
        const target=panel.querySelector(readingSignalClue?'.greenhouse-reference summary':'.greenhouse-receiver .greenhouse-signal-title');
        if(target){if(!readingSignalClue)target.tabIndex=-1;target.focus({preventScroll:true});}
      }
    }
    function destroy(){disposed=true;requestId++;narrowMap?.removeEventListener('change',placeRoomLocator);letterViewer?.close();stopAudio();finding?.destroy();shared?.destroy();root.remove();}
    if(state)draw();
    return {update,setBalance,destroy,openSection,openHints(){switchTab('hints');builtTabs.get('hints').focus();}};
  }
  window.MansionGame=Object.freeze({mount});
})();
