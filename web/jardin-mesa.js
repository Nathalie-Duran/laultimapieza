(() => {
  'use strict';

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function action(label, handler) {
    const button = element('button','jv-button',label);
    button.type = 'button';
    button.addEventListener('click',handler);
    return button;
  }
  function message() {
    const region = element('p','jv-status');
    region.setAttribute('role','status');
    return region;
  }
  function intro(box,title,text) {
    box.append(element('h6','',title),element('p','jv-tip',text));
  }
  function table(lines) {
    return lines.filter(line => line.includes('|')).map(line => line.split('|').map(cell => cell.trim()));
  }
  function primary(lines) {
    const view = element('details','jv-source');
    view.append(element('summary','','Consultar la fuente completa'));
    for (const line of lines) view.append(element('p','',line));
    return view;
  }
  function pressed(button, on) {
    button.setAttribute('aria-pressed',String(on));
  }
  const coords = Array.from({length:16},(_,i) => 'ABCD'[Math.floor(i/4)] + (i%4+1));

  // Unfold one field in all municipal brochures for comparison; elimination is the reader's decision.
  function brochures(box,lines) {
    const rows = table(lines);
    const volumes = rows.map(row => {
      const [sound,appendix] = (row[2] || '').split(/;\s*/);
      if (!row[0] || !row[1] || !sound || !appendix) return null;
      return {title:row[0],parts:[row[1],sound,appendix].map(s=>s.replace(/^[^:]+:\s*/,''))};
    });
    if (volumes.length<2 || volumes.includes(null)) return false;
    intro(box,'Atril de los folletos','Despliega el mismo apartado en todas las ediciones. Aparta las que contradigan tus observaciones y vuelve a abrirlas si cambias de hipótesis.');
    const toggles = element('div','jv-tools');
    const shelf = element('div','jv-volumes'), status = message();
    const facets = ['Animal','Sonido','Apéndice'];
    const leaves = [], tabs = [];
    facets.forEach((name,i)=>{
      const tab = action(name,()=>examine(i));
      tabs.push(tab); toggles.append(tab);
    });
    const excluded = new Set();
    volumes.forEach((volume,i)=>{
      const book = element('article','jv-brochure');
      book.dataset.spine=String(i%4);
      const leaf = element('p','jv-leaf');
      const park = action('Apartar esta edición',()=>{
        if (excluded.has(i)) excluded.delete(i); else excluded.add(i);
        const aside = excluded.has(i);
        book.dataset.aside=String(aside); pressed(park,aside);
        park.textContent = aside ? 'Devolver al atril' : 'Apartar esta edición';
        status.textContent = (aside?'Has apartado ':'Has recuperado ') + volume.title + '. En el atril quedan ' + (volumes.length-excluded.size) + '.';
      });
      pressed(park,false); leaves.push(leaf);
      book.append(element('strong','',volume.title),leaf,park); shelf.append(book);
    });
    function examine(index) {
      tabs.forEach((tab,i)=>pressed(tab,i===index));
      leaves.forEach((leaf,i)=>{ leaf.textContent=facets[index]+' · '+volumes[i].parts[index]; });
    }
    box.append(toggles,shelf,status); examine(0); return true;
  }

  // Pins belong to old coordinates and rotate with the physical sheet.
  function rotatingPlan(box,lines) {
    if (!lines.join(' ').match(/media vuelta/i)) return false;
    intro(box,'Plano sobre pivote','Coloca hasta dos alfileres en las casillas del plano antiguo. Dale media vuelta y lee sus posiciones en el marco fijo del plano actual.');
    const frame = element('div','jv-plan'), head=element('p','jv-orientation'), status=message();
    const pins = [], buttons=[];
    let rotated=false;
    const turn=action('Girar media vuelta',()=>{ rotated=!rotated; paint(); announce(); });
    const clear=action('Quitar los alfileres',()=>{pins.splice(0);paint();announce();});
    function announce() {
      status.textContent = pins.length ? pins.map((p,i)=>'Alfiler '+(i+1)+' · antiguo '+coords[p]+' · marco '+coords[rotated?15-p:p]).join('. ')+'.' : 'Plano sin alfileres.';
    }
    function paint() {
      head.textContent= rotated?'Norte del plano ↑ · alineado con el actual':'Norte del plano ↓ · orientación antigua';
      turn.textContent=rotated?'Volver al plano antiguo':'Girar media vuelta';
      clear.disabled=!pins.length;
      buttons.forEach((button,slot)=>{
        const old=rotated?15-slot:slot, pin=pins.indexOf(old);
        button.replaceChildren(element('small','',coords[slot]),element('strong','',pin>=0?'● '+(pin+1):'·'));
        button.setAttribute('aria-label','Marco '+coords[slot]+', plano antiguo '+coords[old]+(pin>=0?', alfiler '+(pin+1):', libre'));
        pressed(button,pin>=0);
      });
    }
    coords.forEach((_,slot)=>{
      const button=action('',()=>{
        if(rotated) {status.textContent='Para cambiar los alfileres, vuelve primero al plano antiguo.';return;}
        const idx=pins.indexOf(slot);
        if(idx>=0) pins.splice(idx,1);
        else if(pins.length<2) pins.push(slot);
        else {status.textContent='Ya hay dos alfileres. Pulsa uno para quitarlo.';return;}
        paint();announce();
      });
      buttons.push(button);frame.append(button);
    });
    const tools=element('div','jv-tools');tools.append(turn,clear);
    box.append(head,frame,tools,status);paint();return true;
  }

  function inspectionPlan(box,lines) {
    const [, ...rows]=table(lines);
    if(!rows.length||rows.some(row=>!coords.includes(row[1])||!row[2]))return false;
    intro(box,'Plano de mantenimiento','Abre una ficha en su casilla para consultar la inspección. Comunica el código de la funda y la coordenada a quien tiene el plano antiguo.');
    const plan=element('div','jv-plan'),note=message(),buttons=[];
    coords.forEach(coord=>{
      const row=rows.find(r=>r[1]===coord);
      if(!row){plan.append(element('span','jv-vacant',coord));return;}
      const pin=action('',()=>{
        buttons.forEach(button=>pressed(button,button===pin));
        note.textContent=row.join(' · ');
      });
      pin.append(element('small','',coord),element('strong','',row[0]));
      pressed(pin,false);buttons.push(pin);plan.append(pin);
    });
    box.append(plan,note);return true;
  }

  function pathways(box,lines) {
    const roads=lines.filter(line=>line.includes(' — ')).map(line=>line.replace(/[.]$/,'').split(' — ').map(s=>s.trim()));
    if(!roads.length)return false;
    const links = new Map();
    for(const road of roads) {
      for(const station of road) if(!links.has(station))links.set(station,new Set());
      for(let i=1;i<road.length;i++){
        links.get(road[i-1]).add(road[i]);links.get(road[i]).add(road[i-1]);
      }
    }
    intro(box,'Cuaderno de senderos','Elige una parada de salida. A cada paso se abren sólo los senderos contiguos que aún no has recorrido. Puedes volver sobre tu última decisión.');
    const doors=element('div','jv-tools'),trail=element('ol','jv-trail'),status=message();
    const stops=[], buttons=new Map();
    const undo=action('Deshacer el último paso',()=>{
      const removed=stops.pop();paint();
      buttons.get(removed).focus();
    });
    function paint(){
      const last=stops.at(-1);
      for(const [name,button] of buttons) {
        const canVisit=!stops.includes(name)&&(!last||links.get(last).has(name));
        button.disabled=!canVisit;button.dataset.visited=String(stops.includes(name));
      }
      undo.disabled=!last;
      trail.replaceChildren(...stops.map((station,i)=>element('li','',(i+1)+' · '+station)));
      const possible=[...buttons.values()].filter(b=>!b.disabled);
      status.textContent = !last?'Elige la primera parada.':last+' · '+(possible.length?'Salidas disponibles: '+possible.map(b=>b.textContent).join(', ')+'.':'Aquí termina el sendero sin repetir paradas.');
    }
    for(const name of links.keys()){
      const station=action(name,()=>{
        stops.push(name);paint();
        ([...buttons.values()].find(b=>!b.disabled)||undo).focus();
      });
      doors.append(station);buttons.set(name,station);
    }
    box.append(trail,doors,undo,status);paint();return true;
  }

  function compareCopies(box,lines) {
    const [, ...rows]=table(lines);
    if(rows.length<2||rows.some(row=>row.length!==3))return false;
    intro(box,'Calco al trasluz','Coloca dos documentos sobre el cristal. Los primeros términos idénticos quedan subrayados. El resto conserva su tinta original.');
    const pair=element('div','jv-pair'),base=element('div','jv-fields'),status=message(),picks=[],sheets=[];
    for(let side=0;side<2;side++){
      const label=element('label','jv-field');
      const select=element('select');
      rows.forEach(([name],i)=>{const opt=element('option','',name);opt.value=String(i);select.append(opt);});
      select.value=String(side);
      label.append(element('span','',side?'Documento superior':'Documento inferior'),select);
      select.addEventListener('change',place);
      const sheet=element('article','jv-copy');
      picks.push(select);sheets.push(sheet);base.append(label);pair.append(sheet);
    }
    function place(){
      const chosen=picks.map(s=>rows[Number(s.value)]);
      const passages=chosen.map(row=>row[2].match(/«([^»]+)»/)?.[1]?.split(/\s+/)||[]);
      const word=token=>token.toLocaleLowerCase('es').replace(/^\p{P}+|\p{P}+$/gu,'');
      let shared=0;
      while(shared<passages[0].length&&shared<passages[1].length&&
        word(passages[0][shared])===word(passages[1][shared])) shared++;
      const same=picks[0].value===picks[1].value;
      chosen.forEach(([name,recipient,text],i)=>{
        const pane=sheets[i];pane.replaceChildren(element('strong','',name),element('small','',recipient));
        if(!passages[i].length||same){pane.append(element('p','',text));return;}
        const quote=element('blockquote');
        if(shared)quote.append(element('mark','',passages[i].slice(0,shared).join(' ')+' '));
        quote.append(element('span','',passages[i].slice(shared).join(' ')));
        pane.append(quote);
        const other=text.replace(/«[^»]+»/,'').replace(/^\s*[.]?\s*/,'').trim();
        if(other)pane.append(element('p','',other));
      });
      status.textContent=same?'Has colocado el mismo documento dos veces.':passages.some(p=>!p.length)?'Uno de estos documentos conserva una anotación, sin transcripción literal.':shared+' palabras iniciales coinciden.';
    }
    box.append(base,pair,status);place();return true;
  }

  function plateDraft(box,lines) {
    const [, ...rows]=table(lines);
    if(rows.length!==4||rows.some(row=>row.length!==2))return false;
    intro(box,'Prensa de la ficha municipal','Ensaya el texto de la placa con los cuatro datos del expediente. Puedes revisar el borrador antes de ordenar las piezas en Resolver.');
    const form=element('div','jv-fields'),inputs=[],proof=element('div','jv-proof'),status=message();
    for(const [name,description] of rows){
      const label=element('label','jv-field'),input=element('input');
      input.type='text';input.maxLength=80;
      input.addEventListener('input',()=>{proof.replaceChildren();status.textContent='Borrador en edición.';});
      label.append(element('strong','',name),element('span','',description),input);
      inputs.push(input);form.append(label);
    }
    const stamp=action('Sacar una prueba de la placa',()=>{
      const empty=inputs.findIndex(input=>!input.value.trim());
      if(empty>=0){status.textContent='Falta completar '+rows[empty][0]+'.';inputs[empty].focus();return;}
      const plate=element('dl','jv-plate');
      rows.forEach(([name],i)=>plate.append(element('dt','',name),element('dd','',inputs[i].value.trim())));
      proof.replaceChildren(plate);
      status.textContent='Prueba de la placa preparada. Contrasta sus cuatro campos con las fuentes antes de resolver.';
    });
    box.append(form,stamp,status,proof);return true;
  }
  const benches=[
    {biblioteca:brochures},{cuadricula:rotatingPlan,hoy:inspectionPlan},{red:pathways},{copias:compareCopies},{plantilla:plateDraft}
  ];
  window.JardinValdemar={
    material({body,lines,item,index,caseId}) {
      if(Number(caseId)!==8)return false;
      const render=benches[index]?.[item.id];
      if(typeof render!=='function')return false;
      const box=element('section','jv-bench');
      if(!render(box,lines))return false;
      box.append(primary(lines));body.append(box);return true;
    }
  };
})();
