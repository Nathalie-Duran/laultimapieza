(function () {
  'use strict';

  function tag(name, text, className) {
    const element = document.createElement(name);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function control(label, action, className) {
    const element = tag('button', label, className);
    element.type = 'button';
    element.addEventListener('click', action);
    return element;
  }

  function gamePanel(host, instructions) {
    const section = tag('div', undefined, 'juego');
    const body = tag('div');
    const status = tag('p', '', 'estado');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    section.append(tag('p', instructions), body, status);
    host.replaceChildren(section);
    return { body, status };
  }

  function winOnce(callback) {
    let awarded = false;
    return () => {
      if (awarded) return;
      awarded = true;
      callback();
    };
  }

  function illustration(label, art, width, height) {
    const image = tag('img');
    image.alt = label;
    image.width = width;
    image.height = height;
    image.style.cssText = 'display:block;width:100%;height:auto;border-radius:6px;';
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'">'+art+'</svg>');
    return image;
  }

  function ferryPlan(positions, light, elapsed, chosen, crew) {
    const colors = ['#fed994','#9ad4dc','#e7b7aa','#d2c2ed'];
    const names = crew.map(p=>p.name.split(',')[0]);
    const legend = positions.map((side,i)=>names[i]+' en '+(side?'el embarcadero':'el pueblo')).join(', ');
    const crewTokens = positions.map((side,i)=>{
      const rank = positions.slice(0,i).filter(v=>v===side).length;
      const x = (side?447:23)+rank*40;
      return '<g transform="translate('+x+' 64)"><rect x="-2" y="-14" width="38" height="47" rx="5" fill="#21343c" stroke="'+(chosen.has(i)?'#ffbd55':'#61808a')+'" stroke-width="'+(chosen.has(i)?3:1)+'"/><circle cx="17" cy="-1" r="6" fill="'+colors[i]+'"/><path d="M7 13q0-12 10-12t10 12" fill="'+colors[i]+'"/><text x="17" y="27" text-anchor="middle" fill="#fff" font-size="12">'+names[i]+'</text></g>';
    }).join('');
    const x = light?451:177;
    return illustration('Plan de la travesía. '+legend+'. Farol en '+(light?'el embarcadero.':'el pueblo.'),
      '<rect width="620" height="115" rx="8" fill="#19383e"/><path d="M0 94h198l18-44h183l22 44h199v21H0" fill="#29616c"/><path d="M190 54h239m-239 10h239" stroke="#d2aa75" stroke-width="5"/><path d="M192 32q120 33 234 0" fill="none" stroke="#dbd1b0" stroke-width="2"/><path d="M203 32v35m213-35v35m-108-20v16" stroke="#b69268" stroke-width="4"/><g fill="#f2eee3" font-size="14" font-family="sans-serif"><text x="16" y="22">Pueblo</text><text x="448" y="22">Embarcadero</text><text x="306" y="99" text-anchor="middle">'+(15-elapsed)+' min hasta el ferry</text></g><g transform="translate('+x+' 34)"><rect x="-4" y="0" width="8" height="9" fill="#ffcf70"/><path d="M-5 0q5-12 10 0" fill="none" stroke="#ffd483"/></g>'+crewTokens,620,115);
  }

  function tidalBridge(host, award, miss) {
    const finish = winOnce(award);
    const {body, status} = gamePanel(host,
      'El ferry llega en 15 minutos de juego. La pasarela admite a una o dos personas con el único farol. Un cruce dura lo que tarde la persona más lenta. Lleva a las cuatro al embarcadero. Puedes pensar sin límite de tiempo y deshacer cualquier travesía.');
    const crew = [
      { name: 'Ema, la cartera', time: 1 },
      { name: 'Leo, el farero', time: 2 },
      { name: 'Vera, la ceramista', time: 5 },
      { name: 'Pau, el relojero', time: 8 }
    ];
    let positions = [0,0,0,0], light = 0, elapsed = 0;
    let chosen = new Set();
    const history = [];
    function paint() {
      const landed = positions.every(position => position === 1);
      const view = tag('div');
      const plan = tag('div');
      plan.append(ferryPlan(positions,light,elapsed,chosen,crew));
      view.append(plan,tag('p', 'Farol en '+(light ? 'el embarcadero' : 'el pueblo')+' · '+elapsed+' de 15 min empleados.'));
      for (const side of [0,1]) {
        const group = tag('fieldset');
        group.append(tag('legend', side ? 'Embarcadero' : 'Pueblo'));
        const row = tag('div', undefined, 'opciones');
        crew.forEach((person, index) => {
          if(positions[index] !== side) return;
          const label = person.name+' · '+person.time+' min';
          if(side !== light || landed) { row.append(tag('span', label, 'pieza')); return; }
          const choose = control(label, () => {
            if(chosen.has(index)) chosen.delete(index);
            else if(chosen.size < 2) chosen.add(index);
            else { status.textContent = 'Ya has elegido a dos. Quita a una persona antes de añadir otra.'; return; }
            choose.setAttribute('aria-pressed', String(chosen.has(index)));
            plan.replaceChildren(ferryPlan(positions,light,elapsed,chosen,crew));
            status.textContent = chosen.size ? 'Con el farol: '+[...chosen].map(i => crew[i].name.split(',')[0]).join(' y ')+'.' : 'Elige quién lleva el farol.';
          }, 'pieza');
          choose.setAttribute('aria-pressed', String(chosen.has(index)));
          row.append(choose);
        });
        if(!row.childElementCount) row.append(tag('span','Todavía no hay nadie.'));
        group.append(row);
        view.append(group);
      }
      const actions = tag('div', undefined, 'opciones');
      if(!landed) actions.append(control(light ? 'Volver al pueblo' : 'Cruzar al embarcadero', () => {
        if(!chosen.size){ status.textContent = 'Elige al menos una persona en la orilla del farol.'; return; }
        const cost = Math.max(...[...chosen].map(i => crew[i].time));
        if(elapsed + cost > 15){ miss?.([elapsed,light,...positions,...[...chosen].sort()]);status.textContent = 'Este cruce acabaría en el minuto '+(elapsed+cost)+'. Deshaz una travesía para probar otra combinación.'; return; }
        history.push({positions:[...positions],light,elapsed});
        light = 1-light; elapsed += cost;
        chosen.forEach(i => { positions[i] = light; });
        chosen.clear();
        const complete = positions.every(position => position === 1);
        status.textContent = complete ? '¡Los cuatro están en el embarcadero! El ferry los espera.' : 'Cruce completado en '+cost+' min. Quedan '+(15-elapsed)+'.';
        paint();
        if(complete) finish();
      }));
      if(history.length) actions.append(control('Deshacer último cruce', () => {
        ({positions, light, elapsed} = history.pop());
        chosen.clear(); status.textContent = 'Has regresado a la travesía anterior.'; paint();
      }, 'secundario'));
      view.append(actions);
      body.replaceChildren(view);
    }
    paint();
  }

  const auctionLots = [
    {label:'Campanilla del tranvía', category:'Sonido', range:[3,5], rival:3, detail:'El coleccionista del tranvía ha anotado un tope de 3 fichas.'},
    {label:'Postal de la modista', category:'Firma', range:[2,4], rival:3, detail:'El museo textil ha reservado 3 fichas para la firma de Adela.'},
    {label:'Juguete de hojalata de 1967', category:'Antigüedad', range:[3,5], rival:4, detail:'El hijo del fabricante ha traído 4 fichas para esta pieza.'},
    {label:'Diapasón del afinador', category:'Sonido', range:[1,2], rival:1, detail:'La academia de música dispone de 1 ficha para el diapasón.'},
    {label:'Plano de la dársena de 1951', category:'Antigüedad', range:[2,3], rival:2, detail:'El archivo cartográfico tiene 2 fichas libres para el plano.'},
    {label:'Programa firmado de la verbena', category:'Firma', range:[4,6], rival:5, detail:'La familia de la cantante ofrece hasta 5 fichas.'}
  ];
  const lotSketches = [
    '<path d="M24 58q10-6 10-20 1-19 17-19t18 19q0 14 10 20z"/><path d="M45 62q6 12 13 0M48 18v-5h7v5"/>',
    '<rect x="12" y="17" width="78" height="48" rx="2"/><path d="M54 21v39M18 51l11-13 8 8 7-7 5 10M61 44h19m-19 7h13"/><rect x="74" y="22" width="10" height="12"/>',
    '<path d="M13 53v-18h17l8-18h22l11 18h13l6 18zM28 35h42m-20-17v17"/><circle cx="30" cy="54" r="9"/><circle cx="72" cy="54" r="9"/>',
    '<path d="M37 12v26a14 14 0 0028 0V12M51 52v17" stroke-width="6"/>',
    '<path d="M10 24l25-10 28 7 27-9v44l-27 10-28-8-25 10zM35 14v44m28-37v45"/><path d="M15 47l14-8 16 2 13-11 21 3" stroke-dasharray="4 3"/>',
    '<path d="M17 10h66v58H17zM27 20h45m-45 7h26"/><path d="M30 52q9-22 8-7t7 1q4-13 4 1t11 1l11-2"/>'
  ];
  const categories = ['Sonido', 'Firma', 'Antigüedad'];
  function lostAuction(host, award, miss) {
    const finish = winOnce(award);
    const {body, status} = gamePanel(host,
      'Monta una exposición con tres piezas distintas: una que suene, una firmada y una anterior a 1970. Dispones de 10 fichas y dos inspecciones para leer el tope exacto de una puja rival. El empate favorece al rival. Solo pagas si ganas y pagas exactamente lo que ofreces.');
    let index, budget, passes, inspected, collection, history, bids;
    function reset(){
      index=0; budget=10; passes=2; inspected=new Set(); collection=new Set(); history=[]; bids=[];
      status.textContent='Se abre la sala. Puedes consultar los lotes de toda la sesión.'; paint();
    }
    function advance(offer){
      const lot = auctionLots[index];
      bids.push(offer);
      let feedback;
      if(offer === null) feedback='Pasaste el turno.';
      else if(offer > lot.rival){ budget-=offer; collection.add(lot.category); feedback='Adjudicado por '+offer+' fichas.'; }
      else feedback='El rival se lo lleva. Conservas tus fichas.';
      history.push(lot.label+' · '+feedback+' El rival ofrecía '+lot.rival+'.');
      index++;
      const won = categories.every(type => collection.has(type));
      if(won) status.textContent='Las tres vitrinas están completas. Sobran '+budget+' fichas.';
      else if(index === auctionLots.length) status.textContent='Cerró la subasta. Faltan: '+categories.filter(type => !collection.has(type)).join(', ')+'. Puedes volver a pujar desde el principio.';
      else status.textContent=history[history.length-1];
      if(!won&&index===auctionLots.length)miss?.(bids.slice());
      paint(); if(won) finish();
    }
    function paint(){
      const view=tag('div');
      const cases=tag('div',undefined,'opciones');
      categories.forEach((type,i)=>{
        const cabinet=tag('div',undefined,'pieza');
        const symbol=tag('strong',['♫','✒','◷'][i]);symbol.setAttribute('aria-hidden','true');
        cabinet.append(symbol,tag('span',' '+type+' · '+(collection.has(type)?'pieza adquirida':'vacía')));
        cases.append(cabinet);
      });
      view.append(cases,tag('p','Caja: '+budget+' fichas · Inspecciones: '+passes+'.'));
      const catalogue=tag('details');
      catalogue.open=index===0;
      catalogue.append(tag('summary','Catálogo completo y estimaciones'));
      const list=tag('ol');
      auctionLots.forEach(l=>list.append(tag('li',l.label+' · '+l.category+' · tope rival estimado de '+l.range[0]+' a '+l.range[1]+'.')));
      catalogue.append(list); view.append(catalogue);
      if(history.length) {
        const record=tag('details'), log=tag('ol');
        record.append(tag('summary','Resultados de los lotes anteriores')); history.forEach(entry => log.append(tag('li',entry))); record.append(log); view.append(record);
      }
      if(index < auctionLots.length && collection.size !== categories.length){
        const lot=auctionLots[index];
        const plate=illustration('Ilustración del lote '+(index+1)+': '+lot.label,
          '<rect width="102" height="76" fill="#263238"/><g stroke="#e7c58a" stroke-width="2.6" stroke-linejoin="round" fill="none">'+lotSketches[index]+'</g>',102,76);
        plate.style.cssText+='max-width:9rem;';view.append(plate);
        view.append(tag('h4','Lote '+(index+1)+' · '+lot.label),tag('p',lot.category+' · Tope rival estimado: '+lot.range.join(' a ')+' fichas.'));
        const actions=tag('div',undefined,'opciones');
        if(inspected.has(index))view.append(tag('p',lot.detail,'estado'));
        else if(passes>0) actions.append(control('Usar una inspección',()=>{passes--;inspected.add(index);status.textContent=lot.detail;paint();},'secundario'));
        const label=tag('label','Mi oferta en fichas '), select=tag('select');
        for(let n=1;n<=budget;n++){const option=tag('option',String(n));option.value=String(n);select.append(option);}
        label.append(select);
        if(budget>0)actions.append(label,control('Pujar por el lote',()=>advance(Number(select.value))));
        actions.append(control('Dejar pasar este lote',()=>advance(null),'secundario'));
        view.append(actions);
      }
      if(index > 0) view.append(control('Reiniciar la subasta',reset,'secundario'));
      body.replaceChildren(view);
    }
    reset();
  }

  const exposures = [
    {id:'A',reverse:true, rings:3, lit:false, cargo:'barca'},
    {id:'B',reverse:false,rings:3, lit:false, cargo:'barca'},
    {id:'C',reverse:false,rings:1, lit:true,  cargo:'barca'},
    {id:'D',reverse:false,rings:2, lit:false, cargo:'muelle'},
    {id:'E',reverse:false,rings:3, lit:true,  cargo:'muelle'},
    {id:'F',reverse:true, rings:3, lit:true,  cargo:'barca'}
  ];

  function dockExposure(photo){
    const waterline=75+(photo.rings-1)*5;
    const crane='<path d="M116 64V28l-28 11m28-11 11 9h-9M91 39v15q0 5 3 2" fill="none" stroke="#d3c9a7" stroke-width="2.7"/>';
    const tower='<path d="M13 66l3-30h10l3 30z" fill="#d8c8a4"/><path d="M13 35h16l-8-8z" fill="#b8c4c0"/><rect x="17" y="36" width="8" height="5" fill="'+(photo.lit?'#fff5ac':'#344751')+'"/>'+
      (photo.lit?'<path d="M16 37L0 29v15zM26 37l24-8v16z" fill="#f6e3a1" opacity=".6"/>':'');
    const landmarks=photo.reverse?'<g transform="translate(146) scale(-1 1)">'+tower+crane+'</g>':tower+crane;
    const boxX=photo.cargo==='barca'?70:27,boxY=photo.cargo==='barca'?waterline-13:63;
    const art='<rect width="146" height="102" fill="#445960"/><path d="M0 62l19-9 17 6 23-11 17 8 21-8 30 7 19-3v22H0" fill="#354a4d"/>'+landmarks+
      '<path d="M51 66V51l13-9 17 10v14z" fill="#c7c0a6"/><path d="M62 65V54h7v11" fill="#384548"/><rect x="0" y="'+waterline+'" width="146" height="30" fill="#6b969b"/><path d="M11 71h42v4H11zm5 3h3v20h-3zm30 0h3v20h-3z" fill="#b5a282"/>'+
      '<rect x="131" y="64" width="5" height="31" fill="#695e49"/>'+Array.from({length:photo.rings},(_,i)=>'<path d="M130 '+(72+i*5)+'h7" stroke="#f1eee0" stroke-width="2"/>').join('')+
      '<path d="M55 '+(waterline-4)+'h45l-7 7H63z" fill="#442f28"/><path d="M68 '+(waterline-4)+'v-7h10v7" fill="none" stroke="#d7d3bd"/>'+
      '<g transform="translate('+boxX+' '+boxY+')"><rect width="10" height="8" fill="#e4b975"/><path d="m1 1 8 6m0-6-8 6" stroke="#6a4d2b"/></g>';
    const description='Placa '+photo.id+'. De izquierda a derecha: '+(photo.reverse?'grúa, almacén y faro':'faro, almacén y grúa')+'. '+photo.rings+' anilla'+(photo.rings===1?'':'s')+
      ' sobre el agua. Faro '+(photo.lit?'encendido':'apagado')+'. Caja en '+(photo.cargo==='barca'?'la barca.':'el muelle.');
    return {image:illustration(description,art,146,102),description};
  }

  function contactSheet(host,award, miss){
    const finish=winOnce(award);
    const {body,status}=gamePanel(host,'Reconstruye las dos tomas del traslado de la caja. Escoge primero una placa anterior al encendido del faro y después la posterior. Compara la orientación, la marea y la carga.');
    const selected=[null,null];let conclusion=null,finished=false;
    const choices=['Del muelle a la barca','De la barca al muelle','La caja permaneció a bordo'];
    const grid=tag('div',undefined,'tablero');
    grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr));gap:.65rem;';
    const photos=exposures.map(photo=>{
      const card=tag('figure');card.style.cssText='margin:0;padding:.4rem;background:#243239;border:1px solid #748588;border-radius:6px;';
      const {image,description}=dockExposure(photo), reading=tag('details');
      reading.append(tag('summary','Descripción de la placa '+photo.id),tag('p',description));
      card.append(image,tag('figcaption','Placa '+photo.id),reading);grid.append(card);return photo.id;
    });
    const controls=[];
    function group(title,options,select){
      const field=tag('fieldset'),row=tag('div',undefined,'opciones'), buttons=[];
      field.append(tag('legend',title),row);
      options.forEach((label,i)=>{
        const key=control(label,()=>{select(i);buttons.forEach((item,n)=>item.setAttribute('aria-pressed',String(i===n)));status.textContent=title+' · '+label;},'pieza');
        key.setAttribute('aria-pressed','false');buttons.push(key);controls.push(key);row.append(key);
      });
      return field;
    }
    const check=control('Contrastar los negativos',()=>{
      if(finished)return;
      if(selected.includes(null)||conclusion===null){status.textContent='Escoge las dos placas y el sentido del traslado.';return;}
      const [a,b]=selected.map(i=>exposures[i]);
      if(a===b||a.reverse||b.reverse||a.rings!==3||b.rings!==3||a.lit||!b.lit||conclusion!==1)miss?.([...selected,conclusion]);
      if(a===b){status.textContent='Son dos exposiciones distintas. Revisa la luz.';return;}
      if(a.reverse||b.reverse){status.textContent='El punto de vista no coincide con la nota del espigón. Vuelve a situar el faro respecto al almacén.';return;}
      if(a.rings!==3||b.rings!==3){status.textContent='La marea cambió entre tus tomas o no corresponde al registro. Compara las anillas del poste.';return;}
      if(a.lit||!b.lit){status.textContent='El guardián encendió el faro entre la primera y la segunda exposición.';return;}
      if(conclusion!==1){status.textContent='Las dos placas coinciden con el registro. Localiza la caja con la cruz en cada una y revisa tu conclusión.';return;}
      finished=true;controls.forEach(item=>item.disabled=true);check.disabled=true;
      status.textContent='B y E corresponden a la misma bajamar. La caja estaba en la barca antes del encendido y en el muelle después.';finish();
    });
    body.append(tag('blockquote','Parte del fotoclub · «Desde el espigón, el faro quedaba a la izquierda del almacén. En ambas tomas se veían tres anillas en el poste de marea. Entre los dos disparos, el guardián encendió la lámpara».'),
      grid,group('Primera toma',photos,i=>selected[0]=i),group('Segunda toma',photos,i=>selected[1]=i),group('Sentido del traslado',choices,i=>conclusion=i),check);
  }

  function paperGarden(host,award, miss){
    const finish=winOnce(award);
    const {body,status}=gamePanel(host,'Una compuerta une cada pareja de depósitos. Al abrirla, el agua pasa hasta que se vacía el origen o se llena el destino. Resuelve el reparto sin añadir ni tirar agua. Puedes deshacer todos los trasvases.');
    const beds=[{name:'Rosal',capacity:8},{name:'Dalia',capacity:5},{name:'Semillero',capacity:3}];
    const amounts=[8,0,0],history=[];let source=null,solved=false;
    const tanks=tag('div',undefined,'tablero'), controls=tag('div',undefined,'opciones');
    tanks.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem;max-width:32rem;';
    body.append(tag('blockquote','Cuaderno de riego · «Tenemos ocho medidas. El rosal y las dalias necesitan la misma cantidad al abrir el riego. El semillero debe quedar vacío para recoger la lluvia».'),
      tanks,tag('p','Elige el depósito de origen y después el de destino.'),controls);
    const valves=beds.map((bed,i)=>{
      const tank=tag('div'); tank.style.cssText='min-width:0;text-align:center;';
      const meter=tag('div'), label=tag('strong',bed.name), level=tag('div');
      const gate=control('Elegir '+bed.name,()=>{
        if(source===i){source=null;status.textContent='Selección anulada. Elige otro depósito.';}
        else if(source===null){source=i;status.textContent='Origen: '+bed.name+'. Elige el depósito que recibirá el agua.';}
        else{
          const amount=Math.min(amounts[source],bed.capacity-amounts[i]);
          if(!amount){status.textContent='El depósito de destino está lleno. Elige otro.';return;}
          history.push(amounts.slice());amounts[source]-=amount;amounts[i]+=amount;
          status.textContent=beds[source].name+' → '+bed.name+' · '+amount+' medidas de agua.';source=null;
        }
        refresh();
      },'pieza');
      gate.style.cssText='max-width:100%;white-space:normal;';
      tank.append(meter,label,level,gate);tanks.append(tank);return {meter,level,gate};
    });
    const undo=control('Deshacer trasvase',()=>{
      const previous=history.pop();if(!previous)return;
      previous.forEach((v,i)=>amounts[i]=v);source=null;status.textContent='Trasvase deshecho.';refresh();
    },'secundario');
    const check=control('Abrir el riego',()=>{
      if(amounts[2]!==0||amounts[0]!==amounts[1]){
        miss?.(amounts.slice());
        status.textContent=amounts[2]?'El semillero aún contiene agua. Consérvalo vacío para la lluvia.':'El rosal y la dalia recibirían distintas cantidades. Revisa los niveles.';
        return;
      }
      solved=true;source=null;refresh();status.textContent='El rosal y las dalias reciben cuatro medidas cada uno. El semillero queda listo para la lluvia.';finish();
    });
    controls.append(check,undo);
    function refresh(){
      valves.forEach(({meter,level,gate},i)=>{
        const bed=beds[i],amount=amounts[i],height=bed.capacity*9,wet=amount*9;
        const ticks=Array.from({length:bed.capacity},(_,n)=>'<path d="M21 '+(84-n*9)+'h6" stroke="#dce9dc" stroke-width="1.3"/>').join('');
        const image=illustration('', '<rect width="80" height="100" rx="6" fill="#223b3b"/><rect x="19" y="'+(86-height)+'" width="42" height="'+height+'" fill="#374f50"/>'+
          '<rect x="20" y="'+(86-wet)+'" width="40" height="'+wet+'" fill="#69bcb9"/><path d="M19 '+(85-height)+'v'+(height+1)+'h42v-'+(height+1)+'" fill="none" stroke="#d9cbb2" stroke-width="3"/>'+ticks,80,100);
        meter.replaceChildren(image);level.textContent=amount+' de '+bed.capacity+' medidas';
        gate.disabled=solved||(source===null?amount===0:source!==i&&amount===bed.capacity);
        gate.setAttribute('aria-pressed',String(source===i));
        gate.textContent=source===null?'Tomar de '+bed.name:source===i?'Cancelar origen':'Verter en '+bed.name;
      });
      undo.disabled=solved||!history.length;check.disabled=solved;
    }
    refresh();
  }

  Object.assign(window.Retos, {
    5:{title:'La pasarela de la marea',pitch:'El consejo ensaya el acceso al embarcadero para la próxima llegada del ferry. Cuatro viajeros tienen quince minutos y un solo farol para cruzar la pasarela. Decide quién lo lleva y quién vuelve a buscar al resto.',mount:tidalBridge},
    6:{title:'Tres vitrinas, diez fichas',pitch:'La sala organiza otra puja para montar una exposición. La caja de la exposición tiene diez fichas propias. Las tres que te confió Amalia quedan reservadas para su encargo. Consigue una pieza para cada vitrina.',mount:lostAuction},
    7:{title:'El traslado de la caja',pitch:'Seis negativos del muelle registran mareas y puntos de vista distintos. Identifica las dos exposiciones tomadas desde el espigón y averigua en qué sentido se trasladó la caja.',mount:contactSheet},
    8:{title:'Las compuertas del vivero',pitch:'La balsa del vivero tiene ocho medidas de agua. Usa tres depósitos de distinto tamaño y sus compuertas para repartir la reserva entre el rosal y las dalias.',mount:paperGarden}
  });
})();

