(() => {
  'use strict';

  const symbols={grande:'Aforador de latón',pequeno:'Aforador de gres'};
  const format=n=>Number(n).toLocaleString('es-ES',{maximumFractionDigits:1});
  function render(view,role,el,act){
    const root=el('section','ada-jardin');
    const control=(label,action,value,disabled=false)=>{
      const node=el('button','ada-garden-button',label);
      node.type='button';node.disabled=disabled;
      node.addEventListener('click',()=>act(action,value));
      return node;
    };
    function meter(label,amount,capacity,unit,line){
      const level=el('div','ada-garden-meter');
      level.setAttribute('role','meter');level.setAttribute('aria-label',label);
      level.setAttribute('aria-valuemin','0');level.setAttribute('aria-valuemax',String(capacity));
      level.setAttribute('aria-valuenow',String(amount));level.setAttribute('aria-valuetext',format(amount)+' '+unit);
      level.style.setProperty('--ada-garden-step',(100/capacity)+'%');
      const water=el('span','ada-garden-water');
      water.style.height=(100*amount/capacity)+'%';level.append(water);
      if(line!==undefined){
        const notch=el('span','ada-garden-notch');
        notch.style.bottom=(100*line/capacity)+'%';notch.setAttribute('aria-hidden','true');level.append(notch);
      }
      return level;
    }
    if(view.solved){
      root.append(el('h3',null,'El aliviadero del semillero'),el('p','ada-garden-reveal',view.reveal));
      return root;
    }
    root.append(el('h3',null,role==='A'?'Puesto de compuertas':'Observatorio de los bancales'),
      el('p','ada-garden-premise','Durante la tormenta, Ada envió agua por dos ramales. El semillero estaba justo debajo. ¿Qué consiguió al abrir ambos?'));
    if(role==='A'){
      const running=Boolean(view.testMark);
      root.append(el('p',null,'Dosifica el agua con los aforadores. En cada trasvase el agua corre hasta vaciar el origen o llenar el destino. Las marcas que necesitas están en el otro puesto.'));
      const tank=el('div','ada-garden-tank');
      tank.append(el('strong',null,'Cisterna de ensayo'),el('span',null,format(view.tank.amount)+' de '+view.tank.capacity+' L'));
      root.append(tank);
      const deck=el('div','ada-garden-deck');
      for(const [id,name] of Object.entries(symbols)){
        const jug=view.jugs[id],other=id==='grande'?'pequeno':'grande';
        const card=el('section','ada-garden-vessel');
        card.setAttribute('aria-label',name);
        card.append(el('h4',null,name));
        const gauge=el('div','ada-garden-gauge');
        gauge.append(meter(name,jug.amount,jug.capacity,'litros'),el('strong',null,format(jug.amount)+' / '+jug.capacity+' L'));
        card.append(gauge);
        const commands=el('div','ada-garden-controls');
        const send=(label,to,disabled)=>commands.append(control(label,'trasvasar',id+'-'+to,running||!jug.amount||disabled));
        commands.append(control('Llenar desde la cisterna','trasvasar','cisterna-'+id,running||!view.tank.amount||jug.amount===jug.capacity));
        send('Trasvasar al '+(other==='grande'?'latón':'gres'),other,view.jugs[other].amount===view.jugs[other].capacity);
        send('Verter en grava','grava',false);send('Verter en juncos','juncos',false);
        send('Devolver a la cisterna','cisterna',false);
        for(const key of commands.children)key.setAttribute('aria-label',key.textContent+' · '+name);
        card.append(commands);deck.append(card);
      }
      root.append(deck);
      const returns=el('details','ada-garden-return');
      returns.append(el('summary',null,'Recircular un bancal'),el('p',null,'El retorno devuelve todo su contenido a la cisterna. Puedes repetir la medición.'));
      const row=el('div','ada-garden-line');
      row.append(control('Vaciar grava','trasvasar','grava-cisterna',running),control('Vaciar juncos','trasvasar','juncos-cisterna',running));
      returns.append(row);root.append(returns);
      const gate=el('div','ada-garden-gate');
      if(running){
        gate.append(el('strong',null,'Testigo levantado · '+view.testMark),
          el('p',null,'Comunica la figura. La otra persona tiene la placa que la relaciona con una mirilla.'),
          control('Cerrar el caudal','cerrar'));
      }else{
        gate.append(el('p',null,view.sondasListas?'Comprueba con el otro puesto las dos alturas antes de abrir el aliviadero.':'El otro puesto debe colocar las dos reglas de aforo. Puedes preparar los aforadores mientras tanto.'),
          control('Abrir caudal de ensayo','ensayar',undefined,!view.sondasListas));
      }
      root.append(gate);
    }else{
      root.append(el('p',null,'Coloca una regla en cada bancal. Multiplica la altura de su raya por los litros que corresponden a un centímetro. Comunica cuánto necesita cada ramal y observa cómo cambia el nivel.'));
      const deck=el('div','ada-garden-deck');
      for(const bed of view.beds){
        const card=el('section','ada-garden-vessel');card.append(el('h4',null,bed.name));
        if(!bed.reading){
          card.append(control('Sondear '+bed.name.toLocaleLowerCase('es'),'sondar',bed.id));
        }else{
          const reading=bed.reading;
          const gauge=el('div','ada-garden-gauge');
          gauge.append(meter(bed.name,reading.height,reading.maxHeight,'centímetros',reading.line),
            el('strong',null,'Nivel actual · '+format(reading.height)+' cm'));
          card.append(gauge,el('p',null,'Raya de aforo · '+format(reading.line)+' cm'),
            el('p',null,'Cada centímetro equivale a '+reading.litresPerCm+(reading.litresPerCm===1?' litro.':' litros.')));
        }
        deck.append(card);
      }
      root.append(deck);
      const lookout=el('section','ada-garden-gate');
      lookout.append(el('h4',null,'Mirillas del desagüe'),el('p',null,view.testRunning?'El agua ya corre. Pide la figura del testigo y abre su mirilla para seguir el recorrido.':'La placa identifica las mirillas. Cuando se abra el caudal, el puesto de compuertas verá qué testigo se levanta.'));
      const row=el('div','ada-garden-line');
      for(const item of view.windows)row.append(control(item.mark+' · '+item.name,'observar',item.id,!view.testRunning));
      lookout.append(row);root.append(lookout);
    }
    return root;
  }
  const stations=window.AdaStations??={};
  stations.jardin={render};
})();
