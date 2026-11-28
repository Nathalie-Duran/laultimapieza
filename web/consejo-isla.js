(() => {
  'use strict';
  const acciones=['Sincronizar los relojes','Trazar la visibilidad','Cotejar los testimonios','Distribuir el presupuesto','Preparar el acta'];
  const fotos=['valdemar-art-05.webp','atlas-puerto.webp','marea-quieta.jpg','c87-registro.webp','mansion-cuaderno-libro.webp'];
  const herramientas=['mansion-instrument-reloj.webp','hotel-carpeta-reverso-plano.webp','inventario-ada-lentea.webp','c87-fichero.webp','mansion-cuaderno-carta.webp'];
  const escena=i=>'/'+(fotos[i]||fotos[0]);
  function material(id,label=''){
    const text=id+' '+label;
    if(/radio|cinta|audio|canal cuatro/i.test(text))return '/c87-magnetofono.webp';
    if(/foto|negativo|matrícula/i.test(text))return '/hotel-medianoche-negativo.webp';
    if(/plano|carta de navegación|mapa/i.test(text))return '/atlas-puerto.webp';
    if(/guardia|turno|registro|libro|coste/i.test(text))return '/c87-registro.webp';
    return '/mansion-pista-cuaderno.webp';
  }
  function objeto(tipo,id,i){return tipo==='inspect'?escena(i):tipo==='decision'?'/'+herramientas[i]:material(id);}
  function el(tag,text,cls){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;}
  function label(text,input){const l=el('label',text);l.append(input);return l;}
  function select(entries){const s=el('select');for(const [value,text] of entries){const o=el('option',text);o.value=value;s.append(o);}return s;}
  function out(){const o=el('output');o.setAttribute('aria-live','polite');return o;}
  function clock(box){
    const t=el('input');t.type='time';t.value='21:04';const adjust=select(Array.from({length:17},(_,i)=>[i-8,(i-8>0?'+':'')+(i-8)+' min']));adjust.value='0';const result=out();
    function update(){if(!t.value){result.textContent='Introduce una hora local.';return;}const [h,m]=t.value.split(':').map(Number),n=(h*60+m+Number(adjust.value)+1440)%1440;result.textContent='Hora del puerto · '+[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':');}
    box.append(el('p','Consulta la cinta y los registros de guardia. Prueba la corrección de cada reloj antes de ordenar los hitos.'),label('Hora anotada',t),label('Corrección',adjust),result);t.oninput=adjust.onchange=update;update();
  }
  function chart(box){
    const point=select([['exterior','Boya exterior'],['risco','Tras el risco'],['atraque','Boya de atraque']]);const result=out();const map=el('div',null,'isla-chart');
    for(const [i,name] of ['Mar abierto','Risco','Atraque'].entries()){const stop=el('span',name);stop.dataset.pos=String(i);map.append(stop);}
    const notes=['Desde mar abierto la línea de visión pasa por encima del risco. Contrasta la altura de la luz con la carta.','El risco se interpone entre el canal sur y la torre alta. Busca qué luz queda a nivel del agua.','La bitácora describe tres destellos bajos antes del atraque. Contrasta la señal con la entrega de material.'];
    function update(){[...map.children].forEach((p,i)=>p.classList.toggle('here',i===point.selectedIndex));result.textContent=notes[point.selectedIndex];}box.append(map,label('Posición del ferry',point),result);point.onchange=update;update();
  }
  function budget(box){const a=el('input');a.type='range';a.min=0;a.max=60;a.step=1;a.value=30;const result=out();function update(){result.textContent='Bruma · '+a.value+' créditos   /   Junco · '+(60-Number(a.value))+' créditos';}box.append(el('p','Ensaya un reparto de los sesenta créditos. Contrasta tu borrador con los costes, las mareas y los turnos del expediente.'),label('Créditos asignados a Bruma',a),result);a.oninput=update;update();}
  function comparison(box,stage,index){const docs=(stage.materials||[]).filter(m=>typeof m.body==='string');const wrap=el('div',null,'isla-compare');for(let i=0;i<Math.min(2,docs.length);i++){const s=select(docs.map((m,j)=>[j,m.label]));s.selectedIndex=i;const quote=el('blockquote');function show(){quote.textContent=docs[s.selectedIndex].body;}show();const side=el('section');side.append(label(index===2?(i?'Fuente de contraste':'Primera fuente'):(i?'Prueba de apoyo':'Documento para el acta'),s),quote);s.onchange=show;wrap.append(side);}box.append(wrap);}
  function relay(box,field,submit,stage,index,controller){const role=controller.role;if(!['A','B'].includes(role))return;const writes=role===(index%2?'B':'A');const panel=el('section',null,'isla-relay');box.append(panel);const close=!!stage.radioHandoff&&!writes;field.hidden=submit.hidden=!close;
    function received(note){panel.replaceChildren(el('h5','Anotación para el consejo · '+note.title),el('blockquote',note.line),el('p',writes?'Tu pareja contrasta esta fuente y firma el acta.':'Contrasta esta fuente con tu carpeta antes de firmar.'));}
    if(stage.radioHandoff){received(stage.radioHandoff);return;}if(!writes){panel.append(el('p','Examina tu carpeta. La otra guardia te enviará un fragmento para que cierres la etapa.'));return;}
    const options=[],pick=el('select');for(const m of stage.materials||[]){if(typeof m.body!=='string')continue;const group=el('optgroup');group.label=m.label;for(const part of m.body.split(/\r?\n|(?<=[.!?])\s+/)){const text=part.trim().slice(0,500);if(text.length<2)continue;const o=el('option',text);o.value=options.length;options.push([m.id,text]);group.append(o);}if(group.children.length)pick.append(group);}
    const b=el('button','Entregar al consejo'),status=out();b.type='button';b.disabled=!options.length;b.onclick=async()=>{b.disabled=true;try{const [id,line]=options[Number(pick.value)];const res=await controller.shareRadio(index,id,line);received(res.handoff);}catch(e){status.textContent=e.message;b.disabled=false;}};panel.append(label('Fragmento para la otra guardia',pick),b,status);
  }
  function workbench(box,desk){
    const panel=el('section',null,'isla-ensayo');
    panel.append(el('h4',desk.title));
    for(const [place,note] of [['Puerto Norte',desk.north],['Cala Sur',desk.south]]){
      if(!note)continue;
      const card=el('blockquote');card.append(el('strong',place),el('p',note));panel.append(card);
    }
    const controls=desk.fields.map(([name,type])=>{
      const input=Array.isArray(type)?select([['','Elige una lectura'],...type.map(v=>[v,v])]):el('input');
      if(!Array.isArray(type))input.type=type;
      panel.append(label(name,input));return input;
    });
    box.append(panel);
    return ()=>controls.map((input,i)=>'isla/'+i+'/'+input.value);
  }
  function montar({form,field,stage,index,controller,submit}){const box=el('section',null,'isla-bench');const head=el('header');head.style.setProperty('--isla-photo',"url('"+escena(index)+"')");head.append(el('h4',acciones[index]));box.append(head);const tools=el('div',null,'isla-tools');box.append(tools);form.insertBefore(box,field);if(index===0)clock(tools);else if(index===1)chart(tools);else if(index===3)budget(tools);else comparison(tools,stage,index);const readings=stage.islandDesk?workbench(tools,stage.islandDesk):()=>[];relay(box,field,submit,stage,index,controller);return readings;}
  window.ConsejoIsla={acciones,escena,objeto,montar};
  window.ArchivosDeCaso ||= {};window.ArchivosDeCaso[5]=({shelf,stage})=>{for(const c of shelf.querySelectorAll('.vhour-material')){const m=stage.materials.find(v=>String(v.id)===c.dataset.material),thumb=c.querySelector('.vhour-format-photo');if(m&&thumb){thumb.style.backgroundImage="url('"+material(m.id,m.label)+"')";thumb.classList.add('isla-thumb');}}};
})();
