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
  function cardPoints(item){
    return Number.isInteger(item?.points)?item.points+' puntos de Observación':'Puntuación no registrada';
  }
  function showBudget(container,score){
    const budget=window.MesaDeJuego?.trialScore?.(score);if(budget)container.append(budget);
  }
  function identifiedCard(item){
    const article=element('article'),copy=element('div');
    article.className='campo-coleccion';
    const photo=item.caseId===1?fieldPhoto('alfeizar',item.name):specimenPhoto(item.caseId,item.name);
    photo.loading='lazy';
    copy.append(element('small',[item.category,item.location].filter(Boolean).join(' · ')),element('h4',item.name),element('p',item.description),element('small',[item.caseTitle,cardPoints(item)].filter(Boolean).join(' · ')));
    article.append(photo,copy);return article;
  }
  function identificationForm(model,selection,request,duel=false) {
    const form=element('form');form.className='campo-identificar';
    const send=element('button',duel?'Enviar mi respuesta':'Comprobar identificación');send.type='submit';
    const sync=()=>{send.disabled=!(selection.name&&selection.sign);};
    for(const [key,legend,options] of [['name',duel&&model.prompt||'¿Qué has encontrado?',model.names],['sign',duel?'¿Qué observación respalda tu respuesta?':'¿Qué detalle lo identifica?',model.signs]]){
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
  function duelDesk({model,selection,body,request,leave}){
    const duel=model.duel,desk=element('section');
    desk.className='campo-duelo';desk.dataset.state=duel.state;
    const players=duel.participants;
    const self=players.find(player=>player.role===duel.role);
    const other=players.find(player=>player.role!==duel.role);
    const myName=self?.name||'Tú',theirName=other?.name||'Tu pareja';
    const title=element('h3','Duelo de hallazgos');title.tabIndex=-1;
    const back=button('Volver a la aventura',leave);back.className='duelo-volver';
    desk.append(title,element('p',(myName==='Tú'?myName:myName+' (tú)')+' y '+theirName));body.append(desk);
    if(duel.state==='finished'){
      const result=duel.result;
      const heading=result.winner===null?'Empate':result.winner===duel.role?'Has ganado el duelo':theirName+' gana el duelo';
      desk.append(element('h4',heading),element('p','Marcador del duelo'));
      const scores=element('ul');scores.className='duelo-marcador';
      for(const player of players){
        const own=player.role===duel.role;
        const line=element('li');line.append(element('span',(player.name||('Papel '+player.role))+(own?' (tú)':'')),
          element('strong',result.scores[player.role]+'/2 puntos de duelo'));scores.append(line);
      }
      desk.append(scores,element('p','Tu respuesta es '+(result.own.identification?'correcta':'incorrecta')+' y el detalle elegido es '+(result.own.evidence?'correcto':'incorrecto')+'.'));
      if(model.discovery){
        const item=model.discovery;
        desk.append(element('p',item.name+' · '+cardPoints(item)+' · Ficha guardada en tu colección.'));
        const album=element('a','Ver mis hallazgos');album.href='/#perfil?seccion=coleccion&ver=hallazgos';desk.append(album);
      }else if(model.score){
        desk.append(element('p','Necesitas acertar la identificación y el detalle para guardar la ficha. Para este hallazgo quedan '+model.score.available+' de '+model.score.max+' puntos de '+model.score.skill+'.'));
      }
    }else if(duel.state==='waiting'){
      desk.append(element('h4','Respuesta guardada'),
        element('p','Falta la respuesta de '+theirName+'. Puedes seguir jugando. Al volver aquí verás el resultado cuando ambos hayáis respondido.'),
        button('Actualizar resultado',()=>request()));
    }else{
      desk.append(element('p','En el duelo hay 2 puntos en juego. Acertar la identificación vale 1 punto y acertar el detalle vale otro. Los dos aciertos te permiten guardar la ficha en tu colección.'));
      showBudget(desk,model.score);
      if(!model.examined){
        desk.append(element('p','Cada persona verá una pregunta distinta sobre la muestra. Los resultados se revelan cuando ambos habéis respondido.'),
          button('Examinar mi muestra',()=>request({op:'examine'})),back);return;
      }
      desk.append(element('h4','Tu muestra'));
      if(typeof model.image==='string'&&/^\/[\w./-]+\.(webp|png|jpe?g)$/i.test(model.image)&&!model.image.startsWith('//')){
        const img=element('img');img.src=model.image;img.alt=model.imageAlt||'Muestra del duelo';img.decoding='async';desk.append(img);
      }
      if(model.location)desk.append(element('p',model.location));
      for(const clue of model.clues||[])if(clue.text)desk.append(element('blockquote',clue.text));
      desk.append(element('p','Tienes un envío. Elige la identificación y el detalle antes de confirmar. Las puntuaciones se muestran cuando ambos habéis respondido.'),
        identificationForm(model,selection,request,true));
    }
    desk.append(back);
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
        element('p',cardPoints(item)+' · Guardado en tu colección'));
      const album=element('a','Ver mis hallazgos');album.href='/#perfil?seccion=coleccion&ver=hallazgos';copy.append(album,back);return;
    }
    copy.append(element('small',model.category),element('h4',model.location));
    showBudget(copy,model.score);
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
      const points=element('p',cardPoints(item));points.className='hallazgo-puntos';copy.append(points);
      const album=element('a','Ver mis hallazgos');album.href='/#perfil?seccion=coleccion&ver=hallazgos';copy.append(album,goBack);
      return;
    }
    showBudget(copy,model.score);
    if(!model.examined){
      copy.append(element('p','La lluvia ha dejado al descubierto un fragmento en el alféizar. Examínalo para abrir el cuaderno de campo.'),button('Examinar la muestra',()=>request({op:'examine'})),goBack);
      return;
    }
    const magnify=button('Ampliar el fragmento',()=>{
      const zoomed=magnify.getAttribute('aria-pressed')!=='true';
      frame.setAttribute('data-zoom',String(zoomed));magnify.setAttribute('aria-pressed',String(zoomed));
      magnify.textContent=zoomed?'Ver el alféizar completo':'Ampliar el fragmento';
    });
    magnify.setAttribute('aria-pressed','false');magnify.className='hallazgo-lupa';photoArea.append(magnify);
    for(const clue of model.clues){
      const note=element('blockquote');
      note.append(element('cite','Expediente '+clue.role),element('p',clue.text));copy.append(note);
    }
    const form=element('form');form.className='hallazgo-ficha';desk.append(form);
    const complete=element('button','Comprobar identificación');complete.type='submit';
    const nextStep=element('small');nextStep.setAttribute('aria-live','polite');
    const sync=()=>{
      complete.disabled=!(selection.name&&selection.sign);
      nextStep.textContent=!selection.name?'Selecciona una muestra de referencia.':!selection.sign?'Elige el detalle que respalda tu elección.':'Ya puedes comprobar tu identificación.';
    };
    for(const [key,title,options] of [['name','¿Qué material has encontrado?',model.names],['sign','¿Qué detalle lo identifica?',model.signs]]){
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
      if(this.firstElementChild){this.resumeFinding?.();return;}
      const collection=this.hasAttribute('collection');
      const standalone=this.hasAttribute('standalone');
      const id=Number(this.getAttribute('case-id'));
      if(!collection&&(!Number.isInteger(id)||id<1||id>48))return;
      const mansion=id===1&&!collection&&(this.closest('.mansion-game')||standalone);
      const seasonal=!collection&&id>=2&&id<=48;
      if(mansion)this.classList.add('hallazgo-mansion');
      if(seasonal)this.setAttribute('class',((this.getAttribute('class')||'')+' hallazgo-campo').trim());
      const selection={name:'',sign:''};
      const url='/api/valdemar/explorer'+(collection?'':'/'+id);
      const fold=element(standalone?'section':'details'),summary=element('summary');
      summary.append(element('strong',collection?'Mis hallazgos':'Hallazgo de la aventura'),
        element('span',collection?'Las muestras que has identificado en tus aventuras.':'Actividad opcional. Identifica una muestra del escenario para añadirla a tu colección.'));
      const body=element('div'),status=element('p');status.setAttribute('role','status');status.tabIndex=-1;
      if(!standalone)fold.append(summary);
      fold.append(body,status);this.append(fold);
      if(mansion){
        const thumb=fieldPhoto('alfeizar');thumb.className='hallazgo-miniatura';summary.prepend(thumb);
      }
      let sampleThumb;
      if(seasonal){sampleThumb=specimenPhoto('estuche');sampleThumb.className='campo-miniatura';summary.append(sampleThumb);}
      let busy=false,model=null,timer,generation=0,showingRetry=false;
      const leave=()=>{
        if(standalone){this.dispatchEvent(new CustomEvent('lup-finding-close',{bubbles:true}));return;}
        fold.open=false;
        const target=mansion?.querySelector?.('.mansion-device-back')||mansion?.querySelector?.('.mansion-room-title')||summary;
        target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});
      };
      const clearPoll=()=>{
        if(timer!==undefined)window.clearTimeout(timer);
        timer=undefined;
      };
      const schedule=()=>{
        clearPoll();
        if(this.isConnected&&fold.open&&model?.duel?.state==='waiting'&&window.setTimeout)
          timer=window.setTimeout(()=>{if(document.hidden)schedule();else request(null,true);},8000);
      };
      const field=(label,options,name)=>{
        const wrap=element('label',label),select=element('select');select.name=name;select.required=true;
        const blank=element('option','Elige una opción');blank.value='';select.append(blank);
        for(const option of options){const n=element('option',option.label);n.value=option.value;select.append(n);}
        wrap.append(select);return wrap;
      };
      const card=item=>{
        const article=element('article');article.append(element('p',[item.category,item.location].filter(Boolean).join(' · ')),
          element('h4',item.name),element('p',item.description),element('small',[item.caseTitle,cardPoints(item)].filter(Boolean).join(' · ')));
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
        if(model.duel&&!model.locked){
          duelDesk({model,selection,body,request,leave});return;
        }
        if(mansion&&!model.locked){
          visualFinding({model,selection,body,request,leave});return;
        }
        if(seasonal){
          const file=model.discovery||model.examined?id:'estuche';
          sampleThumb.src='/hallazgo-campo-'+file+'.webp';
          specimenDesk({id,model,selection,body,request,leave});return;
        }
        if(model.discovery){
          body.append(card(model.discovery));
          const album=element('a','Ver mis hallazgos');album.href='/#perfil?seccion=coleccion&ver=hallazgos';body.append(album);return;
        }
        if(model.locked){body.append(element('p','Encontrarás la muestra en la etapa '+model.stage+'. Puedes seguir con el objetivo de la aventura y volver aquí cuando llegues.'),
          button('Comprobar si ya está disponible',()=>request()));return;}
        body.append(element('h4',model.location),element('p',model.category));
        showBudget(body,model.score);
        if(!model.examined){body.append(button('Examinar la muestra',()=>request({op:'examine'})));return;}
        for(const clue of model.clues){const note=element('blockquote',clue.text);
          note.append(element('cite','Expediente '+clue.role));body.append(note);}
        const form=element('form');form.append(field('¿Qué has encontrado?',model.names,'name'),field('¿Qué detalle te permite reconocerlo?',model.signs,'sign'));
        const submit=element('button','Comprobar identificación');submit.type='submit';form.append(submit);
        form.addEventListener('submit',event=>{event.preventDefault();request({op:'identify',name:form.elements.namedItem('name').value,sign:form.elements.namedItem('sign').value});});
        body.append(form);
      };
      const request=async (input,background=false)=>{
        if(busy)return;
        clearPoll();
        const cycle=generation;
        busy=true;
        if(!background){
          fold.setAttribute('aria-busy','true');status.textContent=input?.op==='identify'&&model?.duel?'Enviando tu respuesta…':input?'Comprobando la muestra…':collection?'Abriendo tus hallazgos…':'Consultando la muestra…';
          for(const item of body.querySelectorAll('button,select,input'))item.disabled=true;
        }
        try{
          const next=await window.GameAccountBridge.request(url,input?{...input,partnerId:model?.partnerId||null}:null,input?'POST':'GET');
          if(!this.isConnected||generation!==cycle)return;
          const unchanged=background&&!showingRetry&&model?.duel?.state==='waiting'&&next.duel?.state==='waiting'&&model.partnerId===next.partnerId;
          const wasWaiting=model?.duel?.state==='waiting';
          const revealed=next.duel?.state==='finished'&&(wasWaiting||input?.op==='identify');
          const identified=next.duel?revealed&&next.duel.result?.own.identification&&next.duel.result?.own.evidence:
            input?.op==='identify'&&next.correct===true;
          const saved=identified&&next.discovery&&!model?.discovery&&!model?.score?.solved;
          if(model?.partnerId!==next.partnerId){selection.name='';selection.sign='';}
          model=next;
          showingRetry=false;
          if(!unchanged)draw();
          if(next.duel?.state==='waiting')status.textContent=input?'Respuesta guardada.':'';
          else if(saved)status.textContent='Hallazgo guardado en tu colección. '+cardPoints(next.discovery)+'.';
          else if(revealed)status.textContent='El resultado del duelo está disponible.';
          else status.textContent=[next.message,next.correct===false&&!next.duel&&window.MesaDeJuego?.trialFeedback?.(next.score,false)].filter(Boolean).join(' ');
          if(input){if(status.textContent)status.focus({preventScroll:true});else body.querySelector(next.duel?'input':mansion?'button.hallazgo-lupa':seasonal?'button.campo-lupa':'select')?.focus({preventScroll:true});}
          if(saved)this.dispatchEvent(new CustomEvent('lup-discovery',{bubbles:true,detail:{caseId:id,points:next.points}}));
        }catch(error){
          if(!this.isConnected||generation!==cycle)return;
          status.textContent=error?.message||(collection?'No se han podido cargar tus hallazgos.':'No se ha podido cargar la muestra.');
          if(!background){showingRetry=true;body.replaceChildren(button('Volver a consultar',()=>request()));}
        }finally{if(cycle===generation){busy=false;fold.removeAttribute('aria-busy');schedule();}}
      };
      this.pauseFinding=()=>{generation++;busy=false;clearPoll();};
      this.resumeFinding=()=>{if(fold.open)request();};
      if(!standalone)fold.addEventListener('toggle',()=>{if(fold.open&&!busy)request();else if(!fold.open)clearPoll();});
      if(standalone){fold.open=true;request();}
      else if(collection&&new URLSearchParams(location.hash.split('?')[1]).get('ver')==='hallazgos'){
        fold.open=true;
        requestAnimationFrame(()=>{if(this.isConnected){summary.focus({preventScroll:true});summary.scrollIntoView({block:'center'});}});
      }
    }
    disconnectedCallback(){this.pauseFinding?.();}
  }
  if(!customElements.get('lup-explorador'))customElements.define('lup-explorador',ExploradorLup);
})();
