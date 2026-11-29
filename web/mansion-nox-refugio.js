(() => {
  'use strict';
  const points = {
    A:[['gato','Nox',18,42],['cortina','Cortina',40,61],['rejilla','Rejilla',32,88],['banco','Banco bajo',75,52]],
    B:[['alfeizar','Alféizar',15,61],['cortina','Cortina',40,61],['rejilla','Rejilla',32,88],['banco','Banco bajo',75,52]]
  };
  function render({mission,world,mode,draft,move,el,button}) {
    const data=mission.nox, own=data[world];
    const section=el('section','mansion-puzzle nox-refuge');
    const title=el('h3','mansion-puzzle-title',world==='A'?'El salón que Nox recuerda':'Los rastros del salón');
    title.tabIndex=-1;section.append(title);
    if(!own)return section;
    const brief=world==='A'?'Escucha al gato y observa qué le hace avanzar o retroceder. Acondiciona el banco con lo que descubra la otra casa.'
      :'Examina los cuatro puntos del salón. Hay rastros en la tela y en el hierro. Averigua cuál seguía Nox con la ayuda de la casa habitada.';
    section.append(el('p','nox-brief',brief));
    const scene=el('div','nox-scene');
    const photo=el('img','nox-photo');
    photo.src='/mansion-nox-refugio-'+world+'.webp';
    photo.alt=world==='A'?'Nox junto a la ventana del salón. Entre la ventana y el banco hay una cortina de tela y una rejilla de hierro.'
      :'El mismo salón, treinta años después. El polvo conserva marcas en la ventana, la tela, la rejilla y el banco.';
    photo.width=960;photo.height=540;scene.append(photo);
    const panel=el('div','nox-examination');
    panel.setAttribute('aria-live','polite');
    let active=draft.noxPoint || (world==='A'?'gato':null);
    const pins=new Map();
    function command(label,action,extra={},style='nox-key') {
      return button(label,()=>move({op:'act',action,...extra}),style);
    }
    for(const [id,label,x,y] of points[world]){
      const pin=button(label,()=>{
        draft.noxPoint=active=id;
        const clue=world==='B'&&own.places.find(place=>place.id===id);
        if(clue&&!clue.text)return move({op:'act',action:'nox-examinar',place:id});
        detail();
      },'nox-pin');
      pin.style.setProperty('--nox-x',x+'%');pin.style.setProperty('--nox-y',y+'%');
      pins.set(id,pin);scene.append(pin);
    }
    function detail(){
      panel.replaceChildren();
      for(const [id,pin] of pins)pin.setAttribute('aria-pressed',String(id===active));
      if(world==='B'){
        const clue=own.places.find(place=>place.id===active);
        if(!clue){panel.append(el('p',null,'Toca un rastro de la escena para verlo de cerca.'));return;}
        panel.append(el('h4',null,clue.title),el('p',null,clue.text||'Examina este punto del salón.'));
        return;
      }
      if(active==='gato'){
        panel.append(el('h4',null,'Nox en el alféizar'),el('p',null,own.observation||'Tiene las patas juntas y gira una oreja hacia el interior del salón.'),
          command(own.observation?'Volver a escuchar a Nox':'Escuchar a Nox','nox-escuchar'));
      }else if(active==='cortina'){
        panel.append(el('h4',null,'La cortina'),el('p',null,own.curtain?'La tela caída oculta el trayecto entre la ventana y el banco.':'La cortina está recogida. El tramo de suelo queda al descubierto.'),
          command(own.curtain?'Recoger la cortina':'Bajar la cortina',own.curtain?'nox-recoger-cortina':'nox-bajar-cortina'));
      }else if(active==='rejilla'){
        panel.append(el('h4',null,'La rejilla'),el('p',null,own.wedge?'La cuña de corcho inmoviliza el hierro.':'El hierro baila en su marco. Sobre el banco queda una cuña de corcho.'),
          command(own.wedge?'Retirar la cuña':'Calzar la rejilla',own.wedge?'nox-retirar-cuna':'nox-calzar-rejilla'));
      }else{
        panel.append(el('h4',null,'El banco bajo'),el('p',null,own.blanket?'La manta está extendida bajo el asiento.':'La manta sigue enrollada encima del banco.'),
          command(own.blanket?'Enrollar la manta':'Extender la manta',own.blanket?'nox-enrollar-manta':'nox-extender-manta'));
        if(own.blanket){
          const ends=el('fieldset','nox-entries');ends.append(el('legend',null,'¿Qué lado del banco dejas libre?'));
          for(const [id,label] of [['ventana','Dejar libre el lado de la ventana'],['puerta','Dejar libre el lado de la puerta']]){
            const key=command(label,'nox-entrada-'+id);key.setAttribute('aria-pressed',String(own.entry===id));ends.append(key);
          }
          panel.append(ends);
        }
      }
    }
    const grid=el('div','nox-grid');grid.append(scene,panel);section.append(grid);detail();
    const bench=el('div','nox-work');
    const partner=mode==='solo'?'Cambia de casa':'Habla con tu pareja';
    if(world==='A'){
      bench.append(el('h4',null,'El refugio bajo el banco'),
        el('p',null,[own.curtain?'Cortina baja':'Cortina recogida', own.wedge?'Rejilla calzada':'Rejilla suelta',own.blanket?'Manta extendida':'Manta enrollada',...(own.entry?['Entrada hacia la '+own.entry]:[])].join(' · ')));
      const wait=button('Esperar a Nox',()=>move({op:'solve',answers:{refugio:'esperar'}}),'mansion-primary');
      bench.append(wait);
      if(own.behavior){const note=el('p','nox-feedback',own.behavior);note.setAttribute('role','status');bench.append(note);}
      bench.append(el('p','nox-exchange',data.confirmed?partner+' para averiguar por qué lado entraba bajo el banco.':partner+' para comparar los rastros con la reacción que has oído.'));
    }else{
      bench.append(el('h4',null,'Reconstruye el recorrido'));
      const labels=Object.fromEntries(own.places.map(place=>[place.id,place.title]));
      const trail=el('ol','nox-trail');
      for(let i=0;i<3;i++)trail.append(el('li',null,labels[own.trail[i]]||'Sin marcar'));
      bench.append(trail);
      if(!data.confirmed){
        const keys=el('div','nox-keys');
        for(const place of own.places){
          const key=command('Marcar '+place.title.toLocaleLowerCase('es'),'nox-trazar',{place:place.id});
          key.disabled=!place.text||own.trail.includes(place.id)||own.trail.length===3;keys.append(key);
        }
        const clear=command('Borrar el recorrido','nox-borrar');clear.disabled=!own.trail.length;
        const send=command('Confirmar el recorrido','nox-confirmar',{},'mansion-primary');send.disabled=own.trail.length!==3;
        keys.append(clear,send);bench.append(keys);
      }
      if(own.feedback){const note=el('p','nox-feedback',own.feedback);note.setAttribute('role','status');bench.append(note);}
      bench.append(el('p','nox-exchange',data.confirmed?partner+' y comunica en qué pata del banco viste el pelo.':
        data.heard?partner+' para saber si Nox siguió la tela o el hierro.':partner+' para que se escuche a Nox en el salón habitado.'));
    }
    section.append(bench);return section;
  }
  window.MansionNox=Object.freeze({render});
})();
