(() => {
  'use strict';
  const columns='ABCD',cells=[1,2,3].flatMap(row=>Array.from(columns,col=>col+row));
  const origin={x:0,y:0};
  const directions=[
    ['↖','Arriba izq.'],['↑','Arriba'],['↗','Arriba der.'],
    ['←','Izquierda'],['⊙','Centro'],['→','Derecha'],
    ['↙','Abajo izq.'],['↓','Abajo'],['↘','Abajo der.']
  ];
  const directionIndex=offset=>(offset.y+1)*3+offset.x+1;
  function node(tag,cls,text){
    const part=document.createElement(tag);
    if(cls)part.className=cls;
    if(text!==undefined)part.textContent=text;
    return part;
  }
  function valid(item){
    return item?.kind==='photo-grid'&&['A','B'].includes(item.role)&&Array.isArray(item.marks);
  }
  function motif(mark){
    const name=String(mark.label||'').toLocaleLowerCase('es');
    if(mark.kind==='pin'||name.includes('clavo'))return 'pin';
    if(name.includes('retrato'))return 'portrait';
    if(name.includes('farol'))return 'lamp';
    if(name.includes('florero'))return 'vase';
    return 'other';
  }
  function pinNumber(mark){return /(?:\b|^)([12])$/.exec(String(mark.label))?.[1];}
  function layer(item){
    const glass=node('div','mansion-evidence-slide plate-glass');
    glass.dataset.role=item.role;
    glass.setAttribute('aria-hidden','true');
    for(const mark of item.marks){
      if(!cells.includes(mark.cell))continue;
      const token=node('span','mansion-evidence-object');
      token.dataset.kind=motif(mark);
      if(token.dataset.kind==='pin'&&pinNumber(mark))token.append(node('b','plate-pin-id',pinNumber(mark)));
      if(token.dataset.kind==='other')token.textContent=mark.label;
      token.style.left=(columns.indexOf(mark.cell[0])+.5)*25+'%';
      token.style.top=(Number(mark.cell[1])-.5)*100/3+'%';
      glass.append(token);
    }
    return glass;
  }
  function positions(item,offset=origin){
    const contents=new Map(),outside=[];
    for(const mark of item.marks){
      if(!cells.includes(mark.cell))continue;
      const x=columns.indexOf(mark.cell[0])+offset.x,y=Number(mark.cell[1])+offset.y;
      if(x<0||x>=columns.length||y<1||y>3){outside.push(mark.label);continue;}
      const key=columns[x]+y;
      if(!contents.has(key))contents.set(key,[]);
      contents.get(key).push(mark.label);
    }
    return {contents,outside};
  }
  function axes(){
    const frame=node('div','plate-frame'),x=node('div','plate-columns'),y=node('div','plate-rows');
    for(const col of columns)x.append(node('span',null,col));
    for(const row of [1,2,3])y.append(node('span',null,String(row)));
    x.setAttribute('aria-hidden','true');y.setAttribute('aria-hidden','true');
    const grid=node('div','plate-grid mansion-evidence-aperture');
    frame.append(x,y,grid);
    return {frame,grid};
  }
  function reading(){
    const note=node('details','plate-transcript'),table=node('table','plate-coordinates');
    note.append(node('summary',null,'Leer las posiciones en texto'),table);
    const head=node('thead'),top=node('tr');
    for(const name of ['Fila',...columns]){
      const th=node('th',null,name);th.scope='col';top.append(th);
    }
    const body=node('tbody'),outside=node('p','plate-outside');
    head.append(top);table.append(head,body);note.append(outside);
    function update(entries){
      body.replaceChildren();
      for(let row=1;row<=3;row++){
        const tr=node('tr'),label=node('th',null,String(row));label.scope='row';tr.append(label);
        for(const col of columns){
          const names=entries.flatMap(({name,positions})=>(positions.contents.get(col+row)||[]).map(mark=>entries.length>1?name+' · '+mark:mark));
          tr.append(node('td',null,names.join(' / ')||'—'));
        }
        body.append(tr);
      }
      const clipped=entries.flatMap(entry=>entry.positions.outside);
      outside.textContent=clipped.length?'Fuera de la cuadrícula · '+clipped.join(', '):'';
      outside.hidden=!clipped.length;
    }
    return {note,update};
  }
  function evidence(item){
    if(!valid(item))return null;
    const figure=node('figure','mansion-plate-figure');
    const {frame,grid}=axes(),text=reading();
    grid.append(layer(item));
    text.update([{positions:positions(item)}]);
    figure.append(node('figcaption',null,item.title||(item.role==='A'?'Placa de referencia':'Placa de la copia')),frame,text.note);
    return figure;
  }
  function thumbnail(item){
    if(!valid(item))return '';
    const icons={
      pin:'<circle r="3.3" fill="#dbc894" stroke="#302e24" stroke-width="1"/><path d="m-1.6 1.4 3-3" stroke="#544638"/>',
      portrait:'<rect x="-7" y="-8" width="14" height="17" fill="#c29a58"/><rect x="-5" y="-6" width="10" height="13" fill="#493c34"/><circle cy="-2" r="2.4" fill="#f6deab"/><path d="M-4 5q4-7 8 0" fill="#d2ad78"/>',
      lamp:'<path d="M-5-6h10l-1 11h-8z" fill="#e6b563" stroke="#6e5433"/><path d="M-6-6h12L0-11z M-6 7h12" fill="#a38459" stroke="#9e825e"/><path d="M0-6v10" stroke="#715939"/>',
      vase:'<path d="M-4-8h8l-2 5c0 4 7 4 5 10q-7 4-14 0c-2-6 5-6 5-10z" fill="#b7d4cd" stroke="#a0aba2"/>',
      other:'<rect x="-4" y="-4" width="8" height="8" fill="#d8dfc3"/>'
    };
    let art='<rect width="120" height="90" fill="#4c4435"/><rect x="4" y="3" width="112" height="84" fill="#25382f"/>';
    for(let k=0;k<=4;k++)art+='<path d="M'+(4+28*k)+' 3v84" stroke="#958e6f"/>';
    for(let k=0;k<=3;k++)art+='<path d="M4 '+(3+28*k)+'h112" stroke="#958e6f"/>';
    for(const mark of item.marks)if(cells.includes(mark.cell)){
      const x=18+28*columns.indexOf(mark.cell[0]),y=17+28*(Number(mark.cell[1])-1);
      art+='<g transform="translate('+x+' '+y+')">'+icons[motif(mark)]+'</g>';
      if(motif(mark)==='pin'&&pinNumber(mark))art+='<text x="'+(x+5)+'" y="'+(y-3)+'" font-family="Arial,sans-serif" font-size="8" fill="#fff5cb">'+pinNumber(mark)+'</text>';
    }
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90">'+art+'</svg>');
  }
  function workbench({stage,world,mode,draft,submit,clue}){
    const board=node('section','mansion-plate-workbench'),copy=world==='B';
    const item=valid(clue)&&clue.role===world?clue:stage.evidence?.find(item=>valid(item)&&item.role===world);
    if(!item)return board;
    const field=stage.controls?.find(field=>field.role===world);
    const status=stage.plateStatus||{},confirmed=Boolean(stage.contributions?.[world]?.done);
    const other=mode==='solo'&&status.canOverlay===true?stage.evidence.find(entry=>valid(entry)&&entry.role!==world):null;
    const {frame,grid}=axes(),active=layer(item),companion=other?layer(other):null,text=reading();
    const overlay=node('input'),selection=node('div','plate-cell-selection');
    overlay.type='checkbox';overlay.checked=!!other&&draft.plateOverlay===true;
    if(companion)grid.append(companion);
    grid.append(active);
    board.append(frame);
    if(other){
      const label=node('label','plate-overlay-choice');
      overlay.setAttribute('data-plate-overlay','');
      label.append(overlay,node('span',null,'Superponer la placa de la otra casa'));
      overlay.addEventListener('change',()=>{draft.plateOverlay=overlay.checked;draw();});
      board.append(label);
    }
    const options=copy?field?.options||[]:[],choices=[];
    const send=node('button','mansion-primary plate-confirm',copy?'Confirmar alineación':'Confirmar casilla');
    send.type='button';
    const available=Boolean(field)&&!confirmed&&(copy?!status.aligned:status.aligned);
    if(available){
      if(copy){
        const group=node('fieldset','plate-shift-choices'),pad=node('div','plate-shift-pad');
        group.append(node('legend',null,'Desplazamiento desde la posición inicial'),pad);
        const ordered=[...options].sort((a,b)=>directionIndex(a.offset)-directionIndex(b.offset));
        for(const option of ordered){
          const {x,y}=option.offset;
          const [glyph,label]=directions[directionIndex(option.offset)];
          const pick=node('button','mansion-secondary plate-shift'),arrow=node('span','plate-shift-arrow',glyph);pick.type='button';
          arrow.setAttribute('aria-hidden','true');
          pick.setAttribute('aria-label',option.label);pick.title=option.label;
          pick.style.gridColumn=String(x+2);pick.style.gridRow=String(y+2);
          pick.append(arrow,node('span','plate-shift-label',label));
          pick.dataset.plateShift=String(option.value);
          pick.addEventListener('click',()=>choose(option.value));choices.push([pick,option.value]);pad.append(pick);
        }
        board.append(group);
      }else{
        const coords=positions(item).contents;
        selection.setAttribute('role','group');selection.setAttribute('aria-label','Casilla donde cambia el objeto');
        for(const [index,cell] of cells.entries()){
          const pick=node('button','plate-cell',cell);
          pick.type='button';pick.dataset.plateCell=cell;
          pick.setAttribute('aria-label',cell+' · '+(coords.get(cell)?.join(', ')||'sin marcas'));
          pick.addEventListener('click',()=>choose(cell));
          pick.addEventListener('keydown',event=>{
            const steps={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
            if(!Object.hasOwn(steps,event.key))return;
            event.preventDefault();
            const [dx,dy]=steps[event.key],col=index%4+dx,row=Math.floor(index/4)+dy;
            if(col>=0&&col<4&&row>=0&&row<3)choices[row*4+col][0].focus();
          });
          choices.push([pick,cell]);selection.append(pick);
        }
        grid.append(selection);
      }
      send.addEventListener('click',()=>{
        const value=draft[field.id];
        if(choices.some(([,option])=>value===option))return submit({[field.id]:value});
      });
      board.append(send);
    }
    board.append(text.note);
    function choose(value){draft[field.id]=value;draw();}
    function draw(){
      const selected=field?draft[field.id]:null;
      const shift=status.aligned&&status.shift?status.shift:options.find(option=>option.value===selected)?.offset||origin;
      function move(glass,isCopy){
        const offset=isCopy?shift:origin;
        glass.style.transform='translate('+(offset.x*25)+'%, '+(offset.y*100/3)+'%)';
      }
      move(active,copy);
      const records=[{name:copy?'Copia':'Referencia',positions:positions(item,copy?shift:origin)}];
      if(companion){
        companion.hidden=!overlay.checked;move(companion,!copy);
        active.className='mansion-evidence-slide plate-glass'+(overlay.checked?' mansion-evidence-overlay':'');
        if(overlay.checked)records.push({name:copy?'Referencia':'Copia',positions:positions(other,copy?origin:shift)});
      }
      for(const [button,value] of choices)button.setAttribute('aria-pressed',String(value===selected));
      send.disabled=!choices.some(([,option])=>option===selected);
      text.update(records);
    }
    draw();return board;
  }
  window.MansionPlacas=Object.freeze({evidence,thumbnail,workbench});
})();
