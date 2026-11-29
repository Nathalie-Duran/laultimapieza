(() => {
  'use strict';
  function render(view,role,el,act){
    const station=el('section','ada-museum');
    const key=(label,action,value,current)=>{
      const b=el('button','museum-key',label);
      b.type='button';
      if(current!==undefined)b.setAttribute('aria-pressed',String(current));
      b.addEventListener('click',()=>act(action,value));return b;
    };
    const heading=el('h3',null,role==='A'?'El turno del museo':'El fichero de los préstamos');
    station.append(heading);
    if(view.done){station.append(el('p','museum-reading','La lente de Fresnel está anotada como préstamo al faro.'));return station;}
    if(role==='B'){
      station.append(el('p',null,'Durante el apagón se retiró una pieza. Las fichas del archivo describen su montura y su precinto. Pide al museo las dos marcas antes de identificarla.'));
      const shelf=el('div','museum-shelf');
      for(const item of view.catalog){
        const card=el('article','museum-card');
        card.append(el('h4',null,item.name),el('p',null,'Montura · '+item.supports),el('p',null,'Precinto · '+item.bars));
        const choose=key('Identificar '+item.name.toLocaleLowerCase('es'),'identificar',item.id);
        choose.disabled=!view.impressionReady||view.identified;card.append(choose);shelf.append(card);
      }
      station.append(shelf);
      const reading=el('p','museum-reading',view.receipt?'En el reverso de la ficha figura el vale '+view.receipt+'. Comunica el número al museo para que localice al destinatario.':
        view.impressionReady?'El museo ya ha hecho las dos lecturas. Contrasta sus marcas con las fichas.':'El museo aún tiene que leer las dos caras de la impronta.');
      reading.setAttribute('role','status');station.append(reading);return station;
    }
    station.append(el('p',null,'El vigilante oyó abrirse la vitrina bajo el reloj cuando se apagaron las lámparas. Ilumina el terciopelo y después mira el precinto desde el fondo.'));
    const grid=el('div','museum-bench');
    const exhibit=el('figure','museum-display');
    const photo=el('img','museum-photo');photo.alt='Galería del museo de Valdemar durante el apagón.';photo.src='/sala-museo.webp';
    const glass=el('div','museum-glass');glass.dataset.lamp=view.light;glass.setAttribute('aria-hidden','true');
    if(view.surface){
      for(let i=0;i<view.surface.count;i++)glass.append(el('i',view.surface.type==='rasante'?'museum-foot':'museum-score'));
    }
    const selected=view.cabinets.find(item=>item.id===view.selected);
    exhibit.append(photo,glass,el('figcaption',null,selected?.label||'Linterna de inspección'));
    const controls=el('div','museum-tools');
    function group(title,items,action,selected,disabled){
      const set=el('fieldset','museum-controls');set.append(el('legend',null,title));
      for(const item of items){const toggle=key(item.label,action,item.id,item.id===selected);toggle.disabled=disabled;set.append(toggle);}
      return set;
    }
    controls.append(group('Situar la linterna',view.cabinets,'vitrina',view.selected,false),
      group('Orientar la luz',view.lights,'luz',view.light,!view.selected));
    const reading=el('p','museum-reading',view.reading||'Acerca la lámpara a una vitrina.');
    reading.setAttribute('role','status');controls.append(reading);grid.append(exhibit,controls);station.append(grid);
    if(view.notes.length){
      const records=el('details','museum-notes'),list=el('ul');
      records.append(el('summary',null,'Improntas que has recogido'));
      for(const entry of view.notes)list.append(el('li',null,entry));
      records.append(list);station.append(records);
    }
    if(!view.identified){station.append(el('p',null,'Comunica los apoyos de la montura y las rayas del precinto a quien conserva las fichas.'));return station;}
    const ledger=el('section','museum-ledger');
    ledger.append(el('h4',null,'Talonario de salidas'),el('p',null,'Pide al archivo el número del vale. En su copia encontrarás la entrega que debes registrar.'));
    ledger.append(group('Abrir una copia',view.pages.map(id=>({id,label:'Vale '+id})),'consultar',view.page,false));
    if(view.pageText){
      ledger.append(el('blockquote','museum-transcript',view.pageText));
      ledger.append(group('Registrar el destino del préstamo',view.destinations,'anotar',undefined,false));
    }
    station.append(ledger);return station;
  }
  window.AdaStations??={};window.AdaStations.museo={render};
})();
