(() => {
  'use strict';
  const element=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
  const button=(label,handler)=>{const node=element('button',label);node.type='button';node.addEventListener('click',handler);return node;};
  const materialPhotos=new Map([['Pizarra','material-a'],['Granito','material-b'],['Ladrillo','material-c']]);
  function fieldPhoto(file,description=''){
    const photo=element('img');photo.src='/mansion-hallazgo-'+file+'.webp';photo.alt=description;photo.decoding='async';
    return photo;
  }
  function specimenPhoto(id,description=''){
    const img=element('img');img.src='/hallazgo-campo-'+id+'.webp';img.alt=description;img.decoding='async';return img;
  }
  function identifiedCard(item){
    const article=element('article'),copy=element('div');
    article.className='campo-coleccion';
    const photo=item.caseId===1?fieldPhoto('alfeizar',item.name):specimenPhoto(item.caseId,item.name);
    photo.loading='lazy';
    copy.append(element('small',item.category+' · '+item.location),element('h4',item.name),element('p',item.description),element('small',item.caseTitle+' · '+item.points+' puntos de observación'));
    article.append(photo,copy);return article;
  }
  function identificationForm(model,selection,request) {
    const form=element('form');form.className='campo-identificar';
    const send=element('button','Comprobar identificación');send.type='submit';
    const sync=()=>{send.disabled=!(selection.name&&selection.sign);};
    for(const [key,legend,options] of [['name','¿Qué has encontrado?',model.names],['sign','¿Qué detalle lo identifica?',model.signs]]){
      const field=element('fieldset'),list=element('div');list.className='campo-opciones';
      field.append(element('legend',legend),list);
      // A folder opened with another partner can have different evidence.
      if(!options.some(o=>o.value===selection[key]))selection[key]='';
      for(const option of options){
        const label=element('label'),control=element('input');control.type='radio';control.name=key;control.value=option.value;control.checked=selection[key]===option.value;control.required=true;
        control.addEventListener('change',()=>{selection[key]=option.value;sync();});
        label.append(control,element('span',option.label));list.append(label);
      }
      form.append(field);
    }
    form.append(send);sync();
    form.addEventListener('submit',e=>{e.preventDefault();if(!send.disabled)request({op:'identify',name:selection.name,sign:selection.sign});});return form;
  }
  // Inspection points are cropped positions on the unlabelled plate; observations and
  // candidate names enter the page exclusively through the player's authorized dossier.
  const inspectionPoints=[
    [[50,25],[50,69]],[[33,36],[62,57]],[[67,60],[50,38]],[[50,45],[50,24]],
    [[57,56],[74,31]],[[22,48],[56,49]],[[42,41],[70,59]],[[57,54],[38,50]],
    [[45,46],[70,49]],[[48,35],[51,66]],[[52,64],[47,23]],
    [[48,48],[42,65]],[[57,61],[61,44]],[[51,48],[57,44]],[[40,60],[60,47]],
    [[56,43],[38,64]],[[51,43],[54,64]],[[37,44],[63,50]],[[57,51],[41,51]],
    [[66,52],[34,48]],[[57,56],[40,44]],[[62,40],[42,60]],[[55,49],[42,65]],
    [[60,49],[32,55]],[[52,59],[51,41]],[[51,51],[73,48]],[[57,48],[40,60]],
    [[50,54],[64,57]],[[50,44],[51,62]],[[42,48],[65,51]],[[48,39],[56,52]],
    [[49,49],[66,57]],[[52,55],[46,43]],[[50,47],[36,49]],[[56,43],[41,60]],
    [[59,54],[37,49]],[[42,46],[59,58]],[[48,53],[54,42]],[[56,47],[38,55]],
    [[54,47],[36,56]],[[47,57],[55,35]],[[56,52],[37,48]],[[48,43],[59,59]],
    [[53,50],[38,63]],[[49,50],[65,51]],[[40,48],[62,53]],[[50,48],[70,50]]
  ];
  function specimenDesk({id,model,selection,request,leave,body}){
    const layout=element(model.discovery?'article':'section');layout.className='campo-ficha';body.append(layout);
    const cover=element('div'),imageBox=element('div'),copy=element('div');
    cover.className='campo-mesa';imageBox.className='campo-visor';copy.className='campo-notas';
    const isOpen=model.examined||model.discovery;
    const photo=specimenPhoto(isOpen?id:'estuche',model.discovery?.name||(isOpen?'Muestra en '+model.location:'Estuche de observación cerrado'));
    imageBox.append(photo);cover.append(imageBox,copy);layout.append(cover);
    const back=button('Volver a la aventura',leave);back.className='campo-volver';
    if(model.locked){
      copy.append(element('h4','Muestra por descubrir'),element('p','Podrás examinarla al llegar a la etapa '+model.stage+'.'),
        button('Comprobar disponibilidad',()=>request()),back);return;
    }
    if(model.discovery){
      const item=model.discovery;
      copy.append(element('small',item.location+' · '+item.category),element('h4',item.name),element('p',item.description),
        element('p',item.points+' puntos de observación · Guardado en tu colección'));
      const album=element('a','Ver mis hallazgos');album.href='/#perfil?seccion=coleccion&ver=hallazgos';copy.append(album,back);return;
    }
    copy.append(element('small',model.category+' · '+model.reward+' puntos de observación'),element('h4',model.location));
    if(!model.examined){
      copy.append(element('p','Abre el estuche para inspeccionar la muestra de este lugar. Después podrás identificarla por uno de sus rasgos.'),
        button('Examinar la muestra',()=>request({op:'examine'})),back);return;
    }
    const clues=model.clues||[],controls=element('div'),detail=element('div'),note=element('blockquote');
    controls.className='campo-vistas';detail.className='campo-detalle';note.setAttribute('aria-live','polite');
    const points=inspectionPoints[id-2]||[[40,50],[60,50]];
    let active=clues.find(c=>c.role===selection.role)||clues[0],zoom=Boolean(selection.zoom),origin;
    const lens=button('Ampliar detalle',()=>{
      zoom=!zoom;selection.zoom=zoom;establish(active,true);
    });lens.className='campo-lupa';
    const panning=element('div');panning.className='campo-desplazar';
    const move=(dx,dy)=>{
      if(!zoom || !origin)return;
      origin=[Math.max(5,Math.min(95,origin[0]+dx)),Math.max(5,Math.min(95,origin[1]+dy))];paint();
    };
    for(const [label,dx,dy] of [['Arriba',0,-14],['Izquierda',-14,0],['Derecha',14,0],['Abajo',0,14]]){
      const b=button(label,()=>move(dx,dy));b.setAttribute('aria-label','Mover la lupa hacia '+label.toLowerCase());panning.append(b);
    }
    imageBox.addEventListener('click',event=>{
      if(!zoom)return;
      const rect=imageBox.getBoundingClientRect();
      origin=[Math.max(5,Math.min(95,100*(event.clientX-rect.left)/rect.width)),Math.max(5,Math.min(95,100*(event.clientY-rect.top)/rect.height))];paint();
    });
    function paint(){
      imageBox.dataset.zoom=String(zoom);photo.style.transformOrigin=origin.join('% ')+'%';
      panning.hidden=!zoom;lens.setAttribute('aria-pressed',String(zoom));lens.textContent=zoom?'Ver muestra completa':'Ampliar detalle';
    }
    function establish(clue,keep){
      if(!clue)return;
      active=clue;selection.role=clue.role;
      if(!keep||!origin)origin=points[clue.role==='B'?1:0].slice();
      note.replaceChildren(element('cite','Expediente '+clue.role),element('p',clue.text));
      for(const b of controls.children)b.setAttribute('aria-pressed',String(b.dataset.role===clue.role));paint();
    }
    if(clues.length>1){
      controls.setAttribute('aria-label','Observaciones del cuaderno');
      for(const clue of clues){
        const b=button('Observación '+clue.role,()=>establish(clue,false));b.dataset.role=clue.role;controls.append(b);
      }
      copy.append(controls);
    }
    detail.append(note,lens,panning);
    copy.append(detail,back);establish(active,false);
    layout.append(identificationForm(model,selection,request));
  }
  function windowDesk({model,selection,body,request,leave}){
    const desk=element('section');desk.className='destellos';body.append(desk);
    const intro=element('header'),copy=element('div'),photo=fieldPhoto('alfeizar','La losa suelta bajo la ventana de Ada, después de la lluvia.');
    intro.className='destellos-intro';copy.append(element('small','Hallazgo del vestíbulo'),element('h3',model.discovery?'La nota de los tres destellos':'Tres destellos en la ventana'));
    intro.append(photo,copy);desk.append(intro);
    if(model.discovery){
      copy.append(element('p','El tercer cristal cede. En el marco hay un cajón tan estrecho como un sobre.'));
      const note=element('blockquote',model.discovery.description);note.className='destellos-letter';
      const album=element('a','Ver mis hallazgos');album.href='/#perfil?seccion=coleccion&ver=hallazgos';
      desk.append(note,album,button('Volver a la partida',leave));return;
    }
    copy.append(element('p','Bajo la pizarra del alféizar aparecen tres tiras de papel encerado. Ada dibujó la ventana desde el patio. «Si vuelvo a faltar, repetid mis tres luces desde dentro».'));
    const work=element('div');work.className='destellos-work';desk.append(work);
    const order=selection.strips??=(model.strips||[]).map(strip=>strip.id);
    const route=selection.route??=[];
    const marks=new Map(model.marks.map(mark=>[mark.id,mark]));
    const numeral=['','I','II','III'];
    if(model.strips){
      const sheet=element('section');sheet.className='destellos-paper';
      sheet.append(element('small','Casa abandonada · Vista desde el patio'),element('h4','El dibujo rasgado'),
        element('p','Toca dos tiras para intercambiarlas. Reconstruye los adornos de los bordes. Los números indican cuándo brilló cada cristal.'));
      const pieces=element('div');pieces.className='destellos-pieces';
      const status=element('p');status.className='destellos-caption';status.setAttribute('aria-live','polite');
      const pattern={Marco:'║',Hoja:'❧',Espiral:'◎'};
      function renderPieces(focus){
        const buttons=order.map((id,i)=>{
          const strip=model.strips.find(s=>s.id===id);
          const node=button('',()=>{
            if(selection.pick==null)selection.pick=i;
            else{
              const first=selection.pick;
              [order[first],order[i]]=[order[i],order[first]];
              selection.pick=null;
            }
            renderPieces(i);
          });
          node.className='destellos-strip';node.setAttribute('aria-pressed',String(selection.pick===i));
          const prefix='Tira '+(i+1)+', '+strip.edges.join(' a ')+'. ';
          const lit=strip.lights.findIndex(Boolean);
          node.setAttribute('aria-label',prefix+'Destello '+numeral[strip.lights[lit]]+' en la fila '+['superior','central','inferior'][lit]+'.');
          const edges=element('span');edges.className='destellos-edges';
          for(const edge of strip.edges){const mark=element('span',pattern[edge]);mark.title=edge;edges.append(mark);}
          node.append(edges);
          for(const n of strip.lights){const pane=element('span',numeral[n]);pane.className=n?'destellos-pane encendido':'destellos-pane';node.append(pane);}
          return node;
        });
        pieces.replaceChildren(...buttons);
        status.textContent=selection.pick!=null?'Tira '+(selection.pick+1)+' seleccionada. Toca la tira con la que quieres intercambiarla.':'En el patio, el postigo de hierro queda a la derecha.';
        if(focus!=null)buttons[focus].focus();
      }
      renderPieces();sheet.append(pieces,status);
      if(!model.inside)sheet.append(element('p','Describe a tu pareja la fila y la columna de cada destello. Su cristalera lleva los emblemas.'));
      work.append(sheet);
    }
    const room=element('section');room.className='destellos-room';
    room.append(element('small',model.inside?'Casa habitada · Vista desde la habitación':'Respuesta de la casa habitada'),
      element('h4',model.inside?'La cristalera interior':'Los emblemas del cristal'),
      element('p',model.inside?(model.strips?'El postigo de hierro queda a la izquierda. Toca los tres cristales en el orden que anotó Ada.':'El postigo de hierro queda a la izquierda. Pide a tu pareja las posiciones que ve desde el patio y toca los tres cristales en orden.'):'Pide a tu pareja los nombres de los tres emblemas que coinciden con tus destellos. Márcalos en ese orden.'));
    const glass=element('div');glass.className=model.inside?'destellos-glass':'destellos-glass destellos-list';
    const tracker=element('p');tracker.setAttribute('aria-live','polite');tracker.className='destellos-tracker';
    const undo=button('Quitar el último',()=>{route.pop();paint();});
    const submit=button('Abrir el cajón de Ada',()=>{if(route.length===3)request({op:'trace',route:[...route],strips:[...order]});});
    const actions=element('div');actions.className='destellos-actions';actions.append(undo,submit);
    const keys=(model.inside||model.marks.map(mark=>mark.id)).map(id=>{
      const mark=marks.get(id);
      const key=button('',()=>{if(route.length<3&&!route.includes(id))route.push(id);paint();});
      key.setAttribute('aria-label',mark.label);key.append(element('b',mark.mark),element('span',mark.label));glass.append(key);return {id,key};
    });
    function paint(){
      for(const {id,key} of keys){const n=route.indexOf(id);key.setAttribute('aria-pressed',String(n!==-1));key.dataset.step=n<0?'':numeral[n+1];}
      tracker.textContent=route.length?route.map((id,i)=>numeral[i+1]+' · '+marks.get(id).label).join('   →   '):'Tres cristales por pulsar.';
      undo.disabled=!route.length;submit.disabled=route.length!==3;
    }
    paint();room.append(glass,tracker,actions);work.append(room);
    const hint=element('details');hint.className='destellos-hint';hint.append(element('summary','Una pista de Elías'),element('p','«Apoya la palma sobre la mesa y luego levántala frente a la luz. El pulgar cambia de lado. Con una ventana pasa lo mismo. La fila sí se conserva».'));
    desk.append(hint);
    if(!model.credited)desk.append(element('small','La primera vez que recuperes la nota ganarás '+model.reward+' puntos de observación.'));
  }
  function visualFinding({model,selection,body,request,leave}){
    const desk=element('section');desk.className='hallazgo-mesa';
    body.append(desk);
    const photoArea=element('figure');photoArea.className='hallazgo-placa';
    const frame=element('div');frame.className='hallazgo-encuadre';
    frame.append(fieldPhoto('alfeizar','Un fragmento oscuro sobre el alféizar mojado, junto a la ventana de la mansión.'));
    photoArea.append(frame);desk.append(photoArea);
    const copy=element('div');copy.className='hallazgo-cuaderno';
    const heading=element('h4',model.location||model.discovery?.location);
    copy.append(heading);desk.append(copy);
    const goBack=button('Volver al escenario',leave);goBack.className='hallazgo-volver';
    if(model.discovery){
      const item=model.discovery;
      copy.append(element('small','Guardado en tu colección'),element('h5',item.name),element('p',item.description));
      const points=element('p',item.points+' puntos de observación');points.className='hallazgo-puntos';copy.append(points);
      const album=element('a','Ver mis hallazgos');album.href='/#perfil?seccion=coleccion&ver=hallazgos';copy.append(album,goBack);
      return;
    }
    const reward=element('p',model.reward+' puntos de observación por el primer hallazgo.');reward.className='hallazgo-puntos';copy.append(reward);
    if(!model.examined){
      copy.append(element('p','Bajo la ventana de Ada hay una esquirla empapada. Recógela y compárala con las muestras del estuche para averiguar de qué está hecha.'),button('Examinar la muestra',()=>request({op:'examine'})),goBack);
      return;
    }
    copy.append(element('p',model.clues.length===1?'Inspecciona tu lado del fragmento. Cuéntale a tu pareja qué ves y comparad las dos observaciones con las muestras del estuche.':'Examina la superficie y el canto de la esquirla. Después busca en el estuche el material que presenta la misma fractura.'));
    const views=element('div'),note=element('p');
    views.className='hallazgo-vistas';views.setAttribute('role','group');views.setAttribute('aria-label','Detalles de la muestra');
    note.className='hallazgo-nota';note.setAttribute('aria-live','polite');
    const showDetail=clue=>{
      selection.detail=clue?.role;
      frame.dataset.zoom=String(Boolean(clue));frame.dataset.side=clue?.role||'';
      note.textContent=clue?.text||'Selecciona un detalle para acercar la lupa.';
      for(const control of views.children)control.setAttribute('aria-pressed',String(control.dataset.side===selection.detail));
      magnify.hidden=!clue;
    };
    const magnify=button('Ver el alféizar completo',()=>{showDetail(null);views.querySelector('button')?.focus();});
    magnify.className='hallazgo-lupa';photoArea.append(magnify);
    for(const clue of model.clues){
      const inspect=button(clue.role==='A'?'Superficie mojada':'Canto roto',()=>showDetail(clue));
      inspect.dataset.side=clue.role;views.append(inspect);
    }
    copy.append(views,note);
    showDetail(model.clues.find(clue=>clue.role===selection.detail));
    const form=element('form');form.className='hallazgo-ficha';desk.append(form);
    const complete=element('button','Comprobar identificación');complete.type='submit';
    const nextStep=element('small');nextStep.setAttribute('aria-live','polite');
    const sync=()=>{
      complete.disabled=!(selection.name&&selection.sign);
      nextStep.textContent=!selection.name?'Selecciona una muestra de referencia.':!selection.sign?'Elige el detalle que respalda tu elección.':'Ya puedes comprobar tu identificación.';
    };
    for(const [key,title,options] of [['name','Compara la esquirla con tu estuche',model.names],['sign','¿Qué rasgo confirma tu elección?',model.signs]]){
      const group=element('fieldset');group.className='hallazgo-grupo hallazgo-'+key;
      group.append(element('legend',title));
      const choices=element('div');choices.className='hallazgo-opciones';group.append(choices);
      if(!options.some(option=>option.value===selection[key]))selection[key]='';
      for(const option of options){
        const label=element('label'),input=element('input');input.type='radio';input.name=key;input.value=option.value;
        input.required=true;input.checked=selection[key]===option.value;
        input.addEventListener('change',()=>{if(input.checked){selection[key]=input.value;sync();}});
        label.append(input);
        const image=key==='name'&&materialPhotos.get(option.label);
        if(image)label.append(fieldPhoto(image));
        label.append(element('span',option.label));choices.append(label);
      }
      form.append(group);
    }
    sync();
    const actions=element('div');actions.className='hallazgo-acciones';actions.append(nextStep,complete,goBack);form.append(actions);
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(selection.name&&selection.sign)request({op:'identify',name:selection.name,sign:selection.sign});
    });
  }
  class ExploradorLup extends HTMLElement {
    connectedCallback(){
      if(this.firstElementChild)return;
      const collection=this.hasAttribute('collection');
      const id=Number(this.getAttribute('case-id'));
      if(!collection&&(!Number.isInteger(id)||id<1||id>48))return;
      const mansion=id===1&&!collection;
      const standalone=this.hasAttribute('standalone');
      const seasonal=!collection&&id>=2&&id<=48;
      if(mansion)this.classList.add('hallazgo-mansion');
      if(seasonal)this.setAttribute('class',((this.getAttribute('class')||'')+' hallazgo-campo').trim());
      const selection={name:'',sign:''};
      const url='/api/valdemar/explorer'+(collection?'':'/'+id);
      const fold=element('details'),summary=element('summary');
      summary.append(element('strong',collection?'Mis hallazgos':'Hallazgo de la aventura'),
        element('span',collection?'Las muestras que has identificado en tus aventuras.':mansion?'Descifra los tres destellos de la ventana de Ada.':'Actividad opcional. Identifica una muestra del escenario para añadirla a tu colección.'));
      const body=element('div'),status=element('p');status.setAttribute('role','status');status.tabIndex=-1;
      fold.append(summary,body,status);this.append(fold);
      if(mansion){
        const thumb=fieldPhoto('alfeizar');thumb.className='hallazgo-miniatura';summary.prepend(thumb);
      }
      let sampleThumb;
      if(seasonal){sampleThumb=specimenPhoto('estuche');sampleThumb.className='campo-miniatura';summary.append(sampleThumb);}
      let busy=false,model=null;
      const field=(label,options,name)=>{
        const wrap=element('label',label),select=element('select');select.name=name;select.required=true;
        const blank=element('option','Elige una opción');blank.value='';select.append(blank);
        for(const option of options){const n=element('option',option.label);n.value=option.value;select.append(n);}
        wrap.append(select);return wrap;
      };
      const card=item=>{
        const article=element('article');article.append(element('p',item.category+' · '+item.location),
          element('h4',item.name),element('p',item.description),element('small',item.caseTitle+' · '+item.points+' puntos de observación'));
        return article;
      };
      const draw=()=>{
        body.replaceChildren();
        if(collection){
          body.append(element('p',model.total+' '+(model.total===1?'descubrimiento':'descubrimientos')+' · '+model.points+' puntos de observación'));
          if(!model.total){
            body.append(element('p','Para conseguir la primera, abre «Hallazgo de la aventura» durante un juego de temporada.'));
            const games=element('a','Ver mis partidas');games.href='/#archivo';body.append(games);
          }
          else for(const entry of model.entries)body.append(Number.isInteger(entry.caseId)&&entry.caseId>=1&&entry.caseId<=48?identifiedCard(entry):card(entry));
          return;
        }
        if(mansion&&!model.locked){
          const showFinding=model.windowCase?windowDesk:visualFinding;
          showFinding({model,selection,body,request,leave:()=>{
            if(standalone){this.dispatchEvent(new CustomEvent('lup-finding-close',{bubbles:true}));return;}
            fold.open=false;
            const room=this.closest('.mansion-game');
            const target=room?.querySelector('.mansion-room-preview')||room?.querySelector('.mansion-room-title')||summary;
            target.focus();target.scrollIntoView({block:'center'});
          }});return;
        }
        if(seasonal){
          const file=model.discovery||model.examined?id:'estuche';
          sampleThumb.src='/hallazgo-campo-'+file+'.webp';
          specimenDesk({id,model,selection,body,request,leave:()=>{
            fold.open=false;summary.focus({preventScroll:true});summary.scrollIntoView({block:'nearest'});
          }});return;
        }
        if(model.discovery){
          body.append(card(model.discovery));
          const album=element('a','Ver mis hallazgos');album.href='/#perfil?seccion=coleccion&ver=hallazgos';body.append(album);return;
        }
        if(model.locked){body.append(element('p','Encontrarás la muestra en la etapa '+model.stage+'. Puedes seguir con el objetivo de la aventura y volver aquí cuando llegues.'),
          button('Comprobar si ya está disponible',()=>request()));return;}
        body.append(element('h4',model.location),element('p',model.category+' · '+model.reward+' puntos de observación por el primer acierto.'));
        if(!model.examined){body.append(button('Examinar la muestra',()=>request({op:'examine'})));return;}
        for(const clue of model.clues){const note=element('blockquote',clue.text);
          note.append(element('cite','Expediente '+clue.role));body.append(note);}
        const form=element('form');form.append(field('¿Qué has encontrado?',model.names,'name'),field('¿Qué detalle te permite reconocerlo?',model.signs,'sign'));
        const submit=element('button','Comprobar identificación');submit.type='submit';form.append(submit);
        form.addEventListener('submit',event=>{event.preventDefault();request({op:'identify',name:form.elements.namedItem('name').value,sign:form.elements.namedItem('sign').value});});
        body.append(form);
      };
      const request=async input=>{
        if(busy)return;
        busy=true;fold.setAttribute('aria-busy','true');status.textContent=mansion?(input?'Comprobando el recorrido…':'Abriendo el hallazgo…'):input?'Comprobando la muestra…':collection?'Abriendo tus hallazgos…':'Consultando la muestra…';
        for(const item of body.querySelectorAll('button,select,input'))item.disabled=true;
        try{
          const next=await window.GameAccountBridge.request(url,input?{...input,partnerId:model?.partnerId||null}:null,input?'POST':'GET');
          if(!this.isConnected)return;
          model=next;
          draw();
          status.textContent=next.awarded?'Hallazgo guardado en tu colección. Has ganado '+next.awarded+' puntos de observación.':next.message||'';
          if(input){if(status.textContent)status.focus({preventScroll:true});else body.querySelector(model.windowCase?'.destellos-work button':mansion?'.hallazgo-vistas button':seasonal?'button.campo-lupa':'select')?.focus({preventScroll:true});}
          if(next.awarded)this.dispatchEvent(new CustomEvent('lup-discovery',{bubbles:true,detail:{caseId:id,points:next.points}}));
        }catch(error){
          if(!this.isConnected)return;
          status.textContent=error?.message||(collection?'No se han podido cargar tus hallazgos.':'No se ha podido cargar la muestra.');
          body.replaceChildren(button('Volver a consultar',()=>request()));
        }finally{busy=false;fold.removeAttribute('aria-busy');}
      };
      fold.addEventListener('toggle',()=>{if(fold.open&&!busy)request();});
      if(mansion&&standalone)fold.open=true;
      if(collection&&new URLSearchParams(location.hash.split('?')[1]).get('ver')==='hallazgos'){
        fold.open=true;
        requestAnimationFrame(()=>{if(this.isConnected){summary.focus({preventScroll:true});summary.scrollIntoView({block:'center'});}});
      }
    }
  }
  if(!customElements.get('lup-explorador'))customElements.define('lup-explorador',ExploradorLup);
})();
