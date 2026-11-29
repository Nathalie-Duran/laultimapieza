(() => {
  'use strict';
  const titles={
    senal:'Banco de puesta en hora',pasajeros:'Los dos testimonios',matriz:'La copia de ventanilla',
    circuito:'Mesa de itinerarios',trafico:'Partes del martes',sello:'Los dos billetes',
    oido:'Escucha del paso a nivel',marcas:'Sincronizador de la cinta',central:'Acuses de servicio',
    cortes:'Mesa de luz de la caseta',libreta:'Cuaderno de laboratorio',vecina:'La declaración completa',
    pliego:'Mesa de rectificación',acta:'Las voces del acta',archivo:'Registro de procedencia'
  };
  function node(tag,cls,text){
    const n=document.createElement(tag);
    if(cls)n.className='of-'+cls;
    if(text!==undefined)n.textContent=text;
    return n;
  }
  function control(label,fn){
    const b=node('button','key',label);b.type='button';
    b.addEventListener('click',fn);return b;
  }
  function choice(names,fn){
    const menu=node('div','choices');
    names.forEach((label,i)=>{
      const b=control(label,()=>{
        [...menu.children].forEach((key,j)=>key.setAttribute('aria-pressed',String(i===j)));
        fn(i);
      });
      b.setAttribute('aria-pressed',String(i===0));menu.append(b);
    });
    return menu;
  }
  function status(){
    const p=node('p','readout');p.setAttribute('role','status');p.setAttribute('aria-atomic','true');return p;
  }
  const split=row=>row.split('|').map(cell=>cell.trim());
  function seconds(value){
    const hit=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(value||'');
    return hit?Number(hit[1])*3600+Number(hit[2])*60+Number(hit[3]||0):null;
  }
  function clockTime(value,withSeconds=false){
    const normalized=((value%86400)+86400)%86400;
    const nums=[Math.floor(normalized/3600),Math.floor(normalized/60)%60,normalized%60];
    return nums.slice(0,withSeconds?3:2).map(n=>String(n).padStart(2,'0')).join(':');
  }
  function dial(value,label){
    const figure=node('figure','dial-instrument'),face=node('div','dial');
    const time=seconds(value);
    face.style.setProperty('--hour',((time/3600)%12)*30+'deg');
    face.style.setProperty('--minute',((time/60)%60)*6+'deg');face.setAttribute('aria-hidden','true');
    [12,3,6,9].forEach(number=>face.append(node('span','n'+number,String(number))));
    face.append(node('i','hour'),node('i','minute'));
    figure.append(face,node('figcaption','dial-label',label+' · '+value));return figure;
  }
  function calibration(body,lines){
    const rows=lines.filter(line=>line.includes('|')).map(split);
    const official=rows.shift()?.[0].match(/\b(\d{2}:\d{2})\b/)?.[1];
    if(!official||!rows.length||rows.some(r=>r.length<3||seconds(r[1])===null))return false;
    const faces=node('div','dials'),behavior=node('p','note'),label=node('label','field','Lectura anotada por el testigo');
    const input=node('input');input.type='time';label.append(input);
    const read=status();let selected=0;
    function calculate(){
      const [,atSignal,observation]=rows[selected];
      const time=seconds(input.value);
      if(time===null){read.textContent='Introduce la lectura de un testigo para contrastarla con la señal.';return;}
      if(/dej[oó] de avanzar|detuvo|parado|inm[oó]vil/i.test(observation)){
        read.textContent='Este instrumento se detuvo. Una lectura posterior a la parada necesita otro comprobante.';return;
      }
      const delta=seconds(official)-seconds(atSignal);
      read.textContent='Lectura introducida '+input.value+' · Hora oficial según esta calibración '+clockTime(time+delta)+'.';
    }
    function select(i){
      selected=i;
      const [name,time,condition]=rows[i];
      faces.replaceChildren(dial(official,'Señal oficial'),dial(time,name));
      behavior.textContent=condition;calculate();
    }
    const menu=choice(rows.map(r=>r[0]),select);
    input.addEventListener('input',calculate);body.append(menu,faces,behavior,label,read);select(0);return true;
  }
  function itinerary(body,lines){
    const timed=line=>[...line.matchAll(/(?:\(|\b)(\d+)\s*min\b/gi)].map(m=>Number(m[1]));
    const first=lines.find(line=>/Mercado/i.test(line)&&/Corcho/i.test(line)&&timed(line).length);
    const find=re=>lines.find(line=>re.test(line)&&timed(line).length);
    const ordinary=find(/ordinario/i),aux=find(/auxiliar/i),long=find(/largo/i);
    if(!first||!ordinary||!aux||!long)return false;
    const start=timed(first)[0],extra=timed(ordinary),a=timed(aux),l=timed(long);
    if(![1,2].includes(extra.length)||a.length!==3||l.length!==3)return false;
    const branches=[
      {name:'Ordinario',legs:extra.length===2?[['Barrera principal',extra[0]],['Talleres',extra[1]]]:[['Barrera principal y Talleres',extra[0]]]},
      {name:'Auxiliar',legs:[['Puente de Barcas',a[0]],['Dársena',a[1]],['Talleres',a[2]]]},
      {name:'Largo',legs:[['Viñedos',l[0]],['Dársena',l[1]],['Talleres',l[2]]]}
    ];
    const stations=node('div','stops'),read=status(),foot=lines.find(line=>/peatonal|solo a pie|pasarela/i.test(line));
    let branch=0,cursor=0;
    const back=control('Retroceder una parada',()=>{cursor--;draw();});
    const next=control('Avanzar una parada',()=>{cursor++;draw();});
    function draw(){
      const legs=[['Mercado',0],['Plaza del Corcho',start],...branches[branch].legs];
      stations.replaceChildren();
      legs.forEach(([name,minutes],i)=>{
        const stop=control(name+(minutes?' · '+minutes+' min':''),()=>{cursor=i;draw();});
        stop.dataset.visited=String(i<=cursor);stop.setAttribute('aria-pressed',String(i===cursor));stations.append(stop);
      });
      const elapsed=legs.slice(0,cursor+1).reduce((sum,[,minutes])=>sum+minutes,0);
      read.textContent=legs[cursor][0]+' · '+elapsed+' min de marcha desde Mercado, antes de sumar esperas.';
      back.disabled=cursor===0;next.disabled=cursor===legs.length-1;
    }
    const nav=node('div','choices');nav.append(back,next);
    body.append(choice(branches.map(b=>b.name),i=>{branch=i;cursor=0;draw();}),stations,nav,read);
    if(foot)body.append(node('p','note',foot));draw();return true;
  }
  function tapeSync(body,lines){
    const rows=lines.map(split).filter(row=>/^\d{2}:\d{2}$/.test(row[0]));
    if(rows.length<2||rows.some(row=>row.length<2))return false;
    const indexes=rows.map(([time])=>{const [m,s]=time.split(':').map(Number);return m*60+s;});
    const ruler=node('ol','timestamps'),label=node('label','field','Hora del acuse que asocias a esta marca');
    const field=node('input');field.type='time';field.step='1';label.append(field);
    const read=status();let anchor=null;
    function draw(){
      ruler.replaceChildren();field.disabled=anchor===null;const official=anchor===null?null:seconds(field.value);
      rows.forEach(([time,sound],i)=>{
        const row=node('li','timestamp');row.dataset.anchor=String(i===anchor);
        const b=control(time,()=>{anchor=i;draw();});
        b.setAttribute('aria-label','Tomar como referencia la marca '+time);b.setAttribute('aria-pressed',String(i===anchor));
        row.append(b,node('span','description',sound));
        if(official!==null)row.append(node('output','clock-tag',clockTime(official+indexes[i]-indexes[anchor],true)));
        ruler.append(row);
      });
      read.textContent=official===null?'Ancla una de las marcas al acuse que hayas identificado en central.':'Alineación de prueba · '+rows[anchor][0]+' del carrete coincide con '+clockTime(official,true)+' del reloj oficial.';
    }
    field.addEventListener('input',draw);body.append(ruler,label,read);draw();return true;
  }
  function reading(body,lines){
    const data=lines.filter(line=>line.includes('|')).map(split);
    const headed=/^(?:comprobante|parte del martes|hora oficial|destino impreso|billete)$/i.test(data[0]?.[0]||'');
    const headings=headed?data.shift():null;
    if(data.length<2)return false;
    const list=node('div','receipts'),menu=node('div','choices');
    let active=0,held=null;
    const pin=control('Fijar comprobante',()=>{held=held===active?null:active;draw();});
    function receipt(i){
      const row=data[i],card=node('article','receipt');
      if(held===i)card.append(node('small',null,'Comprobante fijado'));
      card.append(node('strong',null,row[0]));
      row.slice(1).forEach((cell,j)=>{
        if(headings?.[j+1])card.append(node('small',null,headings[j+1]));
        card.append(node('p',null,cell));
      });
      return card;
    }
    function draw(){
      [...menu.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
      list.replaceChildren();if(held!==null&&held!==active)list.append(receipt(held));list.append(receipt(active));
      pin.textContent=held===active?'Soltar comprobante':'Fijar comprobante';pin.setAttribute('aria-pressed',String(held===active));
    }
    data.forEach((row,i)=>menu.append(control(row.length>1?row[0]:'Comprobante '+(i+1),()=>{active=i;draw();})));
    body.append(menu,list,pin);
    for(const note of lines.filter(line=>!line.includes('|')))body.append(node('p','note',note));
    draw();return true;
  }
  function contacts(body,lines){
    const frames=lines.map(split).filter(row=>row.length===5&&/^[A-ZÁÉÍÓÚÑ]{2,}$/.test(row[0]));
    if(frames.length<3)return false;
    const rail=node('div','choices'),desk=node('div','lighttable');
    let active=0,fixed=null;
    const pin=control('Dejar este contacto en la mesa',()=>{fixed=fixed===active?null:active;draw();});
    function frame(i){
      const [name,seal,entry,exit,info]=frames[i],film=node('article','contact');
      if(fixed===i)film.append(node('small',null,'Contacto fijado'));
      film.append(node('h6',null,name));
      const symbol=node('span','edge-mark',/sol/i.test(seal)?'☼':'☾');
      symbol.setAttribute('aria-hidden','true');
      const band=node('div','edge');band.append(symbol,node('span',null,seal));film.append(band);
      const edges=node('div','notches');
      [[entry,'Entrada'],[exit,'Salida']].forEach(([detail,side])=>{
        const swatch=node('div','perforation');
        const notches=/tres/i.test(detail)?3:/dos/i.test(detail)?2:0;
        for(let n=0;n<notches;n++)swatch.append(node('i'));
        const block=node('div','edge-sample');block.append(swatch,node('span',null,side+' · '+detail));edges.append(block);
      });
      film.append(edges);
      if(/ventana/i.test(info)){
        const facade=node('div','facade');
        facade.setAttribute('aria-hidden','true');
        if(/redonda/i.test(info))facade.append(node('i','round-window'));
        else if(/dos ventanas estrechas/i.test(info))facade.append(node('i'),node('i'));
        if(facade.childElementCount)film.append(facade);
      }
      film.append(node('p',null,info));
      return film;
    }
    function draw(){
      [...rail.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
      desk.replaceChildren();if(fixed!==null&&fixed!==active)desk.append(frame(fixed));desk.append(frame(active));
      pin.textContent=fixed===active?'Retirar el contacto fijado':'Dejar este contacto en la mesa';pin.setAttribute('aria-pressed',String(fixed===active));
    }
    frames.forEach(([name],i)=>rail.append(control(name,()=>{active=i;draw();})));body.append(rail,desk,pin);draw();return true;
  }
  function listening(body,item,renderRecording){
    if(!renderRecording||item.clip||!/golpe[\s\S]+cuatro minutos[\s\S]+timbre[\s\S]+cinco minutos[\s\S]+motor/i.test(item.body))return false;
    const player=renderRecording({...item,clip:'/oficina-paso-nivel.wav'});
    const audio=player.querySelector('audio');audio.setAttribute('aria-label','Recreación de la cinta con los silencios abreviados');
    const passages=[['Golpe de cierre',0],['Timbre',1.8],['Motor de apertura',4.05]],info=status();
    const rail=choice(passages.map(p=>p[0]),i=>{audio.currentTime=passages[i][1];info.textContent='Punto de escucha · '+passages[i][0]+'. Pulsa reproducir para escucharlo.';});
    body.append(node('p','note','Los silencios están abreviados. Para medir minutos, consulta el contador continuo.'),player,rail,info);return true;
  }
  const instruments={senal:calibration,matriz:reading,circuito:itinerary,trafico:reading,sello:reading,marcas:tapeSync,central:reading,cortes:contacts,libreta:reading,pliego:reading,archivo:reading};
  window.OficinaEvidencias={
    describe(id){return Object.hasOwn(titles,id)?{title:titles[id],image:'/oficina-objeto-'+id+'.webp'}:null;},
    render({body,lines,item,original,renderRecording}){
      const built=item.id==='oido'?listening(body,item,renderRecording):instruments[item.id]?.(body,lines);
      if(!built)return false;
      if(item.id==='oido')original.forEach(n=>n.remove());
      else{
        const source=node('details','source');source.append(node('summary',null,'Consultar el documento completo'),...original);body.append(source);
      }
      return true;
    }
  };
})();
