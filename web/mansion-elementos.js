(() => {
  'use strict';

  const shapes={
    triangle:{glyph:'△',label:'triángulo'},
    circle:{glyph:'○',label:'círculo'}
  };
  const atomicNumber=value=>Number.isInteger(value)&&value>=1&&value<=118;
  function isPlate(clue){
    return ['right-to-left','left-to-right'].includes(clue.direction)&&Array.isArray(clue.marks)&&clue.marks.length===6&&
      clue.marks.every(mark=>mark&&atomicNumber(mark.number)&&Object.hasOwn(shapes,mark.shape));
  }
  function isCard(clue){
    return Array.isArray(clue.legend)&&clue.legend.length&&
      clue.legend.every(mark=>mark&&Object.hasOwn(shapes,mark.shape)&&typeof mark.use==='string')&&
      Array.isArray(clue.rows)&&clue.rows.length&&clue.rows.every(row=>row&&atomicNumber(row.number)&&/^[A-Z][a-z]?$/.test(row.symbol));
  }
  function cardRows(clue){
    // The reference card uses its own reading order, independent of the sequence on the lock.
    const sorted=[...clue.rows].sort((a,b)=>a.number-b.number);
    return [...sorted.filter((_,i)=>i%2===1),...sorted.filter((_,i)=>i%2===0)];
  }

  function element(tag,cls,text){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function shapeIcon(shape){
    const icon=element('span','element-stamp element-stamp-'+shape,shapes[shape].glyph);
    icon.setAttribute('aria-hidden','true');
    return icon;
  }
  function transcript(label){
    const details=element('details','element-transcript');
    details.append(element('summary',null,label));
    return details;
  }
  function plate(clue){
    const marks=clue.marks;
    if(!isPlate(clue))return null;
    const reverse=clue.direction==='right-to-left';
    const figure=element('figure','mansion-element-figure');
    figure.dataset.kind='plate';
    const engraving=element('div','element-engraving');
    engraving.setAttribute('aria-hidden','true');
    const row=element('div','element-mark-row');
    for(const mark of marks){
      const cell=element('div','element-mark');
      cell.append(shapeIcon(mark.shape),element('span','element-number',String(mark.number)));
      row.append(cell);
    }
    const guide=element('div','element-direction');
    guide.dataset.direction=clue.direction;
    guide.append(element('span','element-edge',reverse?'Fin':'Inicio'),element('span','element-arrow'),
      element('span','element-edge',reverse?'Inicio':'Fin'));
    engraving.append(row,guide);
    const text=transcript('Leer el grabado en texto');
    const sequence=reverse?[...marks].reverse():marks;
    text.append(element('p',null,reverse?
      'El inicio de la flecha está a la derecha y la punta a la izquierda.':
      'El inicio de la flecha está a la izquierda y la punta a la derecha.'));
    const list=element('ol','element-sequence');
    list.setAttribute('aria-label','Marcas en el sentido de la flecha');
    for(const mark of sequence)list.append(element('li',null,shapes[mark.shape].label+' · '+mark.number));
    text.append(list);
    figure.append(element('figcaption',null,'Grabado sobre la placa'),engraving,text);
    return figure;
  }
  function card(clue){
    if(!isCard(clue))return null;
    const figure=element('figure','mansion-element-figure');
    figure.dataset.kind='card';
    const sheet=element('div','element-sheet');
    const legend=element('div','element-key');
    for(const entry of clue.legend){
      const term=element('span','element-legend-entry');
      term.append(shapeIcon(entry.shape),element('span',null,entry.use));
      term.setAttribute('aria-label',shapes[entry.shape].label+' · '+entry.use);
      legend.append(term);
    }
    const rows=cardRows(clue);
    const grid=element('div','element-reference-grid');
    grid.setAttribute('aria-hidden','true');
    for(const entry of rows){
      const tile=element('div','element-reference-tile');
      tile.append(element('span','element-atomic',String(entry.number)),element('strong','element-card-symbol',entry.symbol));
      grid.append(tile);
    }
    sheet.append(legend,grid);
    const text=transcript('Leer la leyenda y la tabla en texto');
    for(const entry of clue.legend)text.append(element('p',null,shapes[entry.shape].label+' · '+entry.use));
    const table=element('table','element-reference-table');
    const head=element('thead'),header=element('tr'),body=element('tbody');
    for(const title of ['Número atómico','Símbolo']){
      const th=element('th',null,title);th.scope='col';header.append(th);
    }
    head.append(header);
    for(const entry of rows){
      const tr=element('tr'),key=element('th',null,String(entry.number));key.scope='row';
      tr.append(key,element('td',null,entry.symbol));body.append(tr);
    }
    table.append(head,body);text.append(table);
    figure.append(element('figcaption',null,'Tarjeta de correspondencias'),sheet,text);
    return figure;
  }
  function evidence(item){
    const clue=item?.elementClue;
    if(clue?.kind==='plate')return plate(clue);
    if(clue?.kind==='card')return card(clue);
    return null;
  }
  function thumbnail(item){
    const clue=item?.elementClue;
    let art='',height=144;
    if(clue?.kind==='plate'&&isPlate(clue)){
      art='<rect width="200" height="144" fill="#523f2a"/><rect x="4" y="15" width="192" height="114" rx="5" fill="#d9b780" stroke="#f6dcac" stroke-width="2"/>';
      for(const [index,mark] of clue.marks.entries()){
        const x=22+index*31;
        const shape=mark.shape==='circle'?'<circle cx="'+x+'" cy="54" r="9"/>':
          '<path d="M'+x+' 43 l10 19 h-20 z"/>';
        art+='<g fill="none" stroke="#412e1d" stroke-width="2.5">'+shape+'</g><text x="'+x+'" y="85" font-size="17">'+mark.number+'</text>';
      }
      art+='<g fill="none" stroke="#412e1d" stroke-width="3"><path d="M22 104H178"/>'+
        (clue.direction==='right-to-left'?'<path d="m32 96-11 8 11 8 M178 96v16"/>':'<path d="m167 96 11 8-11 8 M22 96v16"/>')+'</g>';
    }else if(clue?.kind==='card'&&isCard(clue)){
      const rows=cardRows(clue),columns=Math.min(4,rows.length),width=176/columns;
      height=Math.max(144,45+Math.ceil(rows.length/columns)*31);
      art='<rect width="200" height="'+height+'" fill="#82765f"/><rect x="4" y="4" width="192" height="'+(height-8)+'" rx="4" fill="#eee8d5"/>';
      const title='<text x="100" y="29" font-size="15">Ficha del químico</text>';
      art+=title;
      for(const [index,row] of rows.entries()){
        const x=12+index%columns*width,y=40+Math.floor(index/columns)*31;
        art+='<rect x="'+x+'" y="'+y+'" width="'+(width-3)+'" height="28" fill="#fff9e9" stroke="#857860"/>'+
          '<text x="'+(x+4)+'" y="'+(y+10)+'" text-anchor="start" font-size="9">'+row.number+'</text>'+
          '<text x="'+(x+width*.56)+'" y="'+(y+22)+'" font-size="16">'+row.symbol+'</text>';
      }
    }else return '';
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 '+height+'" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" fill="#33291d">'+art+'</svg>';
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }
  window.MansionElementos=Object.freeze({evidence,thumbnail});
})();
