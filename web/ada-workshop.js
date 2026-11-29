(() => {
  'use strict';
  const api='/api/valdemar/mansion/arcade';
  const names={A:'Casa habitada',B:'Casa abandonada'};
  const entries={
    archivo:{kind:'Criptografía',text:'La archivera escondió una lista la noche de la tormenta. Calibra su disco y sigue la primera tira hasta el sobre que contiene el escondite.'},
    relojero:{kind:'Relojería',text:'Las horas del registro se contradicen. Prueba el reloj, compara su marcha con las marcas de la otra casa y corrige el desfase.'},
    museo:{kind:'Investigación de un préstamo',text:'Algo falta en una vitrina. Ilumina el hueco y coteja sus huellas con el registro de préstamos para averiguar adónde fue la pieza.'},
    cartas:{kind:'Restauración de correspondencia',text:'La carta de la fotografía quedó repartida entre dos casas. Reúne sus bordes y averigua qué pidió Ada que hicieran con la copia.'},
    jardin:{kind:'Distribución del agua',text:'La tormenta llenó los depósitos del jardín. Prueba las compuertas y contrasta el agua que llega con las huellas que dejó aquella noche.'},
    espejo:{kind:'Óptica',text:'El cristal ilumina un lugar distinto al que señala la lámpara. Mueve la luz y compara sus reflejos hasta descubrir qué quiso señalar Ada.'},
    parte:{kind:'Deducción final',text:'Reúne las pruebas de ambas casas y decide qué afirmación podéis respaldar en cada folio del parte.'}
  };
  function element(tag,cls,text){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function control(caption,fn){
    const node=element('button','ada-workshop-action',caption);
    node.type='button';node.addEventListener('click',fn);return node;
  }
  function mount(host,options){
    const {id,pair,player,update,resumePair}=options;
    const modeKey='lup.ada.puesto.'+encodeURIComponent(player||'')+'.'+id;
    let mode=resumePair&&pair?'duo':'solo',role='A',screen=null,pending=false,note='',timer,serial=0,disposed=false;
    try{
      const saved=JSON.parse(sessionStorage.getItem(modeKey));
      if(saved?.mode==='solo')mode='solo';
      else if(saved?.mode==='duo'&&pair&&saved.partnerId===pair.partnerId)mode='duo';
      if(saved?.role==='B')role='B';
    }catch{}
    if(mode==='duo')role=pair.role;
    function remember(){
      try{sessionStorage.setItem(modeKey,JSON.stringify({mode,role,partnerId:pair?.partnerId}));}catch{}
    }
    function later(){
      clearTimeout(timer);
      if(!disposed&&mode==='duo'&&host.isConnected)timer=setTimeout(()=>{if(host.isConnected)request('look',{},true);},2200);
    }
    async function request(op,fields={},passive=false){
      if(disposed||pending&&!passive)return;
      if(passive&&pending){later();return;}
      const turn=++serial;
      if(!passive){pending=true;host.setAttribute('aria-busy','true');}
      try{
        const reply=await window.GameAccountBridge.request(api,{id,workshop:{
          op,mode,role:mode==='duo'?pair?.role:role,partnerId:mode==='duo'?pair?.partnerId:undefined,
          revision:screen?.revision??0,...fields}},'POST');
        if(disposed||turn!==serial)return;
        const before=screen;
        screen=reply.workshop;
        if(!screen)throw new Error('Vuelve a abrir la estación para recuperar la mesa.');
        if(!passive)note=reply.workshop.solved?(reply.awarded?'Has ganado '+reply.awarded+(reply.awarded===1?' llave.':' llaves.'):''):reply.message||'';
        if(screen.solved&&!before?.solved)update(reply,false);
        else if(reply.score&&!passive)update(reply,true);
        if(!passive||before?.revision!==screen.revision){
          const changedForThisHouse=!before||before.ready!==screen.ready||before.solved!==screen.solved||
            before.joined!==screen.joined||before.partnerJoined!==screen.partnerJoined||
            JSON.stringify(before.material)!==JSON.stringify(screen.material);
          if(!passive||changedForThisHouse)draw(passive);
        }
      }catch(error){
        if(!disposed&&turn===serial){
          note=error.message||'No se pudo recuperar la mesa.';
          if(!passive||!screen)draw();
          else if(host.querySelector('[role="status"]'))host.querySelector('[role="status"]').textContent=note;
        }
      }finally{
        if(!disposed&&turn===serial){pending=false;host.removeAttribute('aria-busy');later();}
      }
    }
    function switchTo(nextMode,nextRole){
      if(pending)return;
      mode=nextMode;role=nextRole;screen=null;note='';remember();draw();request('look');
    }
    function draw(preserveDraft=false){
      const focus=host.contains(document.activeElement)?document.activeElement:null;
      const labelOf=node=>node?.getAttribute('aria-label')||node?.labels?.[0]?.textContent?.trim()||node?.textContent?.trim();
      const label=labelOf(focus);
      const fields='input[type="text"],textarea,select';
      const drafts=preserveDraft?new Map([...host.querySelectorAll(fields)].filter(n=>!n.disabled)
        .map(n=>[labelOf(n),n.value])):null;
      host.replaceChildren();
      const controls=element('div','ada-workshop-nav');
      const status=element('p','ada-workshop-status',note);status.setAttribute('role','status');
      if(mode==='solo'){
        const switcher=element('div','ada-houses');switcher.setAttribute('role','group');switcher.setAttribute('aria-label','Puesto en solitario');
        for(const house of ['A','B']){
          const c=control(names[house],()=>switchTo('solo',house));c.setAttribute('aria-pressed',String(house===role));switcher.append(c);
        }
        controls.append(switcher);
        if(pair)controls.append(control('Jugar con '+pair.partnerName,()=>switchTo('duo',pair.role)));
        else{
          const help=element('details','ada-workshop-pair'),summary=element('summary',null,'Jugar en pareja');
          const line=element('p',null,'Vinculad vuestras cuentas en Mi cuenta y elegid «En pareja» en el primer caso de Valdemar.');
          const link=element('a',null,'Abrir Mi cuenta');link.href='/#perfil?seccion=pareja';
          help.append(summary,line,link);controls.append(help);
        }
      }else{
        controls.append(element('strong',null,names[pair.role]+' · Con '+pair.partnerName),
          control('Ver mi mesa en solitario',()=>switchTo('solo',role)));
      }
      host.append(controls);
      if(!screen){
        host.append(element('p',null,note?'La mesa está pendiente de cargar.':'Abriendo la mesa…'));
        if(note)host.append(control('Volver a cargar',()=>request('look')));
      }else if(screen.solved){
        const final=element('section','ada-workshop-ending'),heading=element('h3',null,id==='parte'?'El parte reconstruido':'Hallazgo de la estación');
        final.append(heading,element('p',null,screen.ending),control('Volver a investigar',()=>request('replay')));
        host.append(final);
      }else if(mode==='duo'&&!screen.ready){
        host.append(element('p',null,screen.joined?'Tu puesto está preparado. Esperando a '+pair.partnerName+'.':
          screen.partnerJoined?pair.partnerName+' ya está en la mesa.':'Cada persona examina el material de su casa. Ocupad ambos puestos para empezar.'));
        host.append(screen.joined?control('Dejar libre mi puesto',()=>request('leave')):control('Ocupar mi puesto',()=>request('join')));
      }else{
        if(mode==='solo')host.append(element('p','ada-houses-note','En solitario puedes cambiar de casa. Lo que hagas en un puesto se conserva al pasar al otro.'));
        const station=window.AdaStations[id].render(screen.material,screen.role,element,(action,value)=>request('move',{action,value}));
        host.append(station);
      }
      host.append(status);
      if(drafts?.size){
        for(const field of host.querySelectorAll(fields)){
          const value=drafts.get(labelOf(field));
          if(field.disabled||value===undefined||field.value===value)continue;
          if(field.tagName==='SELECT'&&![...field.options].some(option=>option.value===value))continue;
          field.value=value;
          field.dispatchEvent(new Event(field.tagName==='SELECT'?'change':'input',{bubbles:true}));
        }
      }
      if(focus){
        const next=[...host.querySelectorAll('button,input,select,textarea')].find(n=>!n.disabled&&label&&labelOf(n)===label);
        if(next){
          next.focus({preventScroll:true});
        }
        else{status.tabIndex=-1;status.focus({preventScroll:true});}
      }
    }
    draw();request('look');
    return ()=>{disposed=true;serial++;clearTimeout(timer);};
  }
  window.AdaWorkshop={entries,mount};
})();
