(() => {
  'use strict';
  const signed=n=>n>0?'+'+n:String(n);
  const notches={izquierda:'Izquierda',centro:'Centro',derecha:'Derecha'};
  function render(view,role,el,act){
    const station=el('section','ada-mirror');
    const key=(text,action,value,on)=>{
      const b=el('button','mirror-key',text);b.type='button';
      if(on!==undefined)b.setAttribute('aria-pressed',String(on));
      b.addEventListener('click',()=>act(action,value));return b;
    };
    station.append(el('h3',null,role==='A'?'Bastidor del espejo':'Pantalla de la galería'));
    if(view.done){station.append(el('p','mirror-feedback','La galería devuelve el destello de Ada a la ventana de la roseta.'));return station;}
    if(role==='A'){
      station.append(el('p',null,'El espejo se desplazó durante la tormenta. Envía luz desde los dos extremos del carro y pide a la otra casa las dos posiciones del reflejo.'));
      const apparatus=el('div','mirror-source');
      const pic=el('img','mirror-photo');pic.src='/sala-espejo.webp';pic.alt='Galería de Valdemar en la que está instalado el bastidor.';
      const track=el('div','mirror-carriage');track.append(el('span','mirror-rail'));
      for(const n of view.notches){
        const b=key(n.label,'emitir',n.id,n.id===view.lamp);b.disabled=view.aligned;track.append(b);
      }
      apparatus.append(pic,track);station.append(apparatus);
      const status=el('p','mirror-feedback',view.measured.length?'La otra casa ha anotado '+view.measured.map(n=>notches[n].toLowerCase()).join(' y ')+'.':'La lámpara está lista. Falta registrar su reflejo.');
      status.setAttribute('role','status');station.append(status);
      const chart=el('fieldset','mirror-choices');chart.append(el('legend',null,'Carta de geometría del bastidor'),
        el('p',null,'Cuenta los intervalos que separan las marcas de los dos extremos. Fija el tope que corresponde a esa distancia.'));
      for(const setting of view.settings){
        const b=key(setting.name+' · '+setting.span+' intervalos','inclinar',setting.id);b.disabled=!view.ready||view.aligned;chart.append(b);
      }
      station.append(chart);
      if(view.aligned)station.append(el('p','mirror-feedback','El espejo está sujeto en su tope. La persona que ve la pantalla puede identificar el postigo iluminado.'));
      return station;
    }
    station.append(el('p',null,'La mancha de luz se desplaza cuando mueven la lámpara en la otra casa. Anota la marca que toca en cada extremo y comunica ambas cifras a quien ajusta el espejo.'));
    const screen=el('div','mirror-screen');
    screen.setAttribute('aria-hidden','true');
    const ruler=el('div','mirror-ruler');
    for(let n=-3;n<=3;n++){
      const tick=el('span','mirror-tick',signed(n));
      if(view.reading===n)tick.dataset.lit='true';
      ruler.append(tick);
    }
    screen.append(ruler);station.append(screen);
    const live=el('p','mirror-feedback',view.lamp?'Muesca '+notches[view.lamp].toLowerCase()+'. El centro de la mancha cae en '+signed(view.reading)+'.':'La pantalla está a oscuras. Pide a la otra casa que sitúe la lámpara.');
    live.setAttribute('role','status');station.append(live);
    const measure=key('Anotar la posición del reflejo','medir',view.lamp);measure.disabled=!view.lamp||Object.hasOwn(view.series,view.lamp)||view.aligned;station.append(measure);
    if(Object.keys(view.series).length){
      const record=el('dl','mirror-log');
      for(const id of Object.keys(notches))if(Object.hasOwn(view.series,id))record.append(el('dt',null,'Muesca '+notches[id].toLowerCase()),el('dd',null,signed(view.series[id])));
      station.append(record);
    }
    if(view.aligned){
      station.append(el('p','mirror-relief',view.projection));
      const shutters=el('fieldset','mirror-choices');shutters.append(el('legend',null,'Abrir el postigo que alcanza la luz'));
      for(const shutter of view.shutters)shutters.append(key(shutter.label,'abrir',shutter.id));
      station.append(shutters);
    }
    return station;
  }
  window.AdaStations??={};window.AdaStations.espejo={render};
})();
