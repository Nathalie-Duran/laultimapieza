(() => {
  'use strict';
  const marks={
    estrella:['✧','Estrella'],luna:['☾','Media luna'],'media luna':['☾','Media luna'],
    'media-luna':['☾','Media luna'],rombo:['◇','Rombo'],circulo:['○','Círculo'],'círculo':['○','Círculo'],
    triangulo:['△','Triángulo'],'triángulo':['△','Triángulo'],cruz:['✚','Cruz'],sol:['☼','Sol'],
    cuadrado:['□','Cuadrado'],onda:['≈','Onda'],raya:['―','Raya']
  };
  function element(tag,cls,text){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function icon(mark){
    const value=String(mark),entry=marks[value.toLocaleLowerCase('es')]||[value,value];
    const symbol=element('span','diary-mark');
    const shape=element('span','diary-symbol',entry[0]);
    shape.setAttribute('aria-hidden','true');
    symbol.append(shape,element('span','diary-mark-name',entry[1]));
    return symbol;
  }
  function command(text,listener){
    const node=element('button','diary-apply',text);
    node.type='button';node.addEventListener('click',listener);return node;
  }
  function windows(holder,values){
    holder.replaceChildren();
    for(const [i,mark] of values.entries()){
      const space=element('li','diary-window');
      space.append(element('span','diary-row-number','Línea '+(i+1)),icon(mark));
      holder.append(space);
    }
  }
  function stationA(data,perform,draft){
    const panel=element('section','diary-station');
    panel.append(element('h4',null,'La hoja de papel secante'),
      element('p',null,'Desde aquí falta el borde de la página. Pide a la casa abandonada que describa el desgarro y gira el secante para hacerlo coincidir.'));
    const paper=element('div','diary-sheet diary-blotter');
    const heading=element('p','diary-caption','Hoja de cotejo · Ada Valdemar');
    const trail=element('ol','diary-windows');
    trail.setAttribute('aria-label','Marcas visibles en las tres ventanas');
    paper.append(heading,trail);
    const notes=element('p','diary-position');notes.setAttribute('aria-live','polite');
    const choices=element('fieldset','diary-orientations');
    choices.append(element('legend',null,'Orientación del secante'));
    const angles=data.angles||[];
    let selected=angles.find(a=>a.value===(data.fixedOrientation??draft.orientation));
    const paint=()=>{
      const active=data.fixed?(data.fixedMarks||selected?.marks):selected?.marks;
      if(active?.length){
        windows(trail,active);paper.dataset.orientation=selected?.value||'';
        notes.textContent=data.fixed?'Plantilla fijada. Comunica las marcas a la otra casa de arriba abajo.':'La plantilla muestra estas tres marcas. Contrasta su orientación con el borde que conserva la otra casa.';
      }else{
        trail.replaceChildren();paper.dataset.orientation='';
        for(let i=1;i<=3;i++)trail.append(element('li','diary-window diary-window-empty','Ventana '+i));
        notes.textContent='Escoge una orientación para ver qué queda bajo las ventanas.';
      }
    };
    const apply=command('Fijar la orientación',()=>{if(selected&&!data.fixed)return perform({id:'diario-fijar'},{orientation:selected.value});});
    apply.disabled=!selected||data.fixed;
    for(const angle of angles){
      const label=element('label','diary-angle'),radio=element('input');
      radio.type='radio';radio.name='diario-orientacion';radio.value=angle.value;
      radio.checked=angle===selected;radio.disabled=Boolean(data.fixed);
      radio.addEventListener('change',()=>{
        if(!radio.checked)return;
        selected=angle;draft.orientation=angle.value;apply.disabled=false;paint();
      });
      label.append(radio,element('span',null,angle.label));
      choices.append(label);
    }
    panel.append(paper,notes);
    if(!data.fixed)panel.append(choices,apply);
    paint();return panel;
  }
  function stationB(data,perform,draft){
    const panel=element('section','diary-station');
    panel.append(element('h4',null,'El folio del diario'),
      element('p',null,'Examina el borde que se ha conservado y describe el desgarro. Cuando la otra casa fije su secante, pídele una marca para cada línea.'));
    const paper=element('div','diary-sheet diary-folio');
    const tear=element('div','diary-tear');
    tear.append(element('span','diary-caption','Borde del folio'),element('p',null,data.tear||'Examina el borde de la hoja.'));
    paper.append(tear);
    const rows=data.rows||[],selected=Array.isArray(draft.fragments)?draft.fragments.slice():[];
    const strip=element('p','diary-reading');strip.setAttribute('aria-live','polite');
    const apply=command('Leer los tres fragmentos',()=>{
      if(data.fixed&&rows.length===3&&rows.every((_,i)=>selected[i]))return perform({id:'diario-descifrar'},{fragments:selected.slice(0,3)});
    });
    const update=()=>{
      const ready=rows.length===3&&rows.every((_,i)=>selected[i]);
      apply.disabled=!data.fixed||!ready;
      const words=rows.map((row,i)=>row.cells.find(cell=>cell.value===selected[i])?.label||'…');
      strip.textContent=words.join(' / ');
    };
    for(const [i,row] of rows.entries()){
      const field=element('fieldset','diary-line');
      field.append(element('legend',null,row.label||'Línea '+(i+1)));
      const cells=element('div','diary-cells');
      for(const cell of row.cells){
        const label=element('label','diary-cell'),radio=element('input');
        radio.type='radio';radio.name='diario-linea-'+i;radio.value=cell.value;
        radio.disabled=!data.fixed;radio.checked=selected[i]===cell.value;
        radio.addEventListener('change',()=>{
          if(!radio.checked||!data.fixed)return;
          selected[i]=cell.value;draft.fragments=selected.slice();update();
        });
        label.append(radio,icon(cell.mark),element('span','diary-fragment',cell.label));cells.append(label);
      }
      field.append(cells);paper.append(field);
    }
    panel.append(paper);
    if(!data.fixed)panel.append(element('p','diary-position','Falta que la casa habitada fije el secante. Mientras tanto puedes examinar las tres líneas.'));
    else panel.append(element('p','diary-position','Selecciona el fragmento bajo la marca que te han comunicado para cada línea.'),strip,apply);
    update();return panel;
  }
  function render({mission,world,perform,draft={}}){
    const status=mission?.diary,house=status?.houses?.[world];
    if(!house||!['A','B'].includes(world))return null;
    const data={...house,fixed:status.fixed};
    const frame=element('div','diary-game');frame.dataset.world=world;
    frame.append(world==='A'?stationA(data,perform,draft):stationB(data,perform,draft));
    return frame;
  }
  window.MansionDiario=Object.freeze({render});
})();
