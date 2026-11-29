(() => {
  'use strict';
  const svgNS='http://www.w3.org/2000/svg';
  function svg(name,attrs,text){
    const n=document.createElementNS(svgNS,name);
    Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));
    if(text!=null)n.textContent=text;
    return n;
  }
  function disc(v,turn){
    const plate=svg('svg',{viewBox:'0 0 360 360',class:'ada-ar-disc','aria-hidden':'true',focusable:'false'});
    for(const [r,c] of [[171,'rim'],[163,'outer'],[118,'rim'],[112,'inner'],[76,'innercore']])
      plate.append(svg('circle',{cx:180,cy:180,r,class:'ada-ar-'+c}));
    const xy=(r,a)=>[180+Math.sin(a)*r,180-Math.cos(a)*r];
    for(let i=0;i<26;i++){
      const angle=i*Math.PI/13;
      const [x,y]=xy(145,angle),[a,b]=xy(95,angle),[t,u]=xy(160,angle+Math.PI/26),[w,z]=xy(124,angle+Math.PI/26);
      plate.append(svg('path',{d:'M'+t+' '+u+'L'+w+' '+z,class:'ada-ar-tick'}),
        svg('text',{x,y,class:'ada-ar-big'},v.outer[i]),
        svg('text',{x:a,y:b,class:'ada-ar-small'},v.inner[(i-turn+26)%26]));
    }
    plate.append(svg('path',{d:'M180 122 L187 166 L180 158 L173 166 Z M180 238 L173 194 L180 202 L187 194 Z',class:'ada-ar-compass'}),
      svg('path',{d:'M122 180 L166 173 L158 180 L166 187 Z M238 180 L194 187 L202 180 L194 173 Z',class:'ada-ar-compass'}),
      svg('circle',{cx:180,cy:180,r:8,class:'ada-ar-pin'}));
    return plate;
  }
  function render(v,role,el,act){
    const panel=el('section','ada-archivo');
    const makeButton=(text,fn,cls='')=>{
      const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;
    };
    function letterMenu(title,alphabet,current){
      const label=el('label','ada-ar-select');
      const select=el('select');
      for(const char of alphabet){const opt=el('option',null,char);opt.value=char;select.append(opt);}
      select.value=current;
      label.append(el('span',null,title),select);
      return {label,select};
    }
    function note(title,body){
      const n=el('aside','ada-ar-note');n.append(el('strong',null,title),el('p',null,body));return n;
    }
    if(v.finished){panel.append(el('h3',null,'La lista del ala norte'),el('p',null,v.ending));return panel;}
    if(role==='A'){
      panel.append(el('h3',null,'El disco de la archivera'),
        el('p',null,'Cada figura de lacre tenía su punzón. Pide a la otra casa el dibujo del sello y la letra que quedó en su raya.'));
      const spread=el('div','ada-ar-spread'),figure=el('figure','ada-ar-wheel'),left=el('div','ada-ar-face');
      const caption=el('figcaption',null,'Aro exterior oscuro · Letras del pliego. Aro interior claro · Letras de lectura.');
      figure.append(left,caption);spread.append(figure);
      const bench=el('div','ada-ar-bench'),table=el('dl','ada-ar-punches');
      for(const p of v.punches)table.append(el('dt',null,p.name),el('dd',null,p.letter));
      bench.append(el('h4',null,'Cuaderno de punzones'),table);
      const longForm=el('details','ada-ar-transcript');
      longForm.append(el('summary',null,'Leer las correspondencias sin el dibujo'));
      const plain=el('p');longForm.append(plain);
      function paint(turn){
        left.replaceChildren(disc(v,turn));
        plain.textContent=Array.from(v.outer,(c,i)=>c+' → '+v.inner[(i-turn+26)%26]).join(' · ');
      }
      paint(v.turn);
      if(!v.fixed){
        const controls=el('fieldset','ada-ar-control');controls.append(el('legend',null,'Enfrentar dos letras'));
        const out=letterMenu('Raya exterior',v.outer,v.outer[0]),ins=letterMenu('Punzón interior',v.inner,v.inner[(26-v.turn)%26]);
        const proposed=()=>(v.outer.indexOf(out.select.value)-v.inner.indexOf(ins.select.value)+26)%26;
        const spin=makeButton('Colocar el aro',()=>act('girar',proposed()),'ada-ar-submit');
        const pin=makeButton('Fijar el perno',()=>act('fijar',null),'ada-ar-submit');
        const changed=()=>{const n=proposed();paint(n);spin.disabled=n===v.turn;pin.disabled=n!==v.turn||!v.reading;};
        out.select.addEventListener('change',changed);ins.select.addEventListener('change',changed);
        controls.append(out.label,ins.label,spin,pin);bench.append(controls);
        changed();
        if(!v.reading)bench.append(el('p','ada-ar-tip','La otra casa puede levantar el pliego y leer la raya del lacre.'));
      }else bench.append(el('p','ada-ar-tip','El perno está fijado. La posición sirve para los dos sobres.'));
      spread.append(bench);panel.append(spread,longForm);
      if(v.recorded)panel.append(note('Lectura del primer sello',v.recorded+' · Dicta esas dos palabras para que la otra casa localice el sobre.'));
      if(v.fixed&&(!v.noted||v.opened)){
        const second=v.noted&&v.opened;
        const form=el('form','ada-ar-reader'),label=el('label','ada-ar-select'),input=el('input');
        input.type='text';input.maxLength=24;input.autocomplete='off';input.spellcheck=false;input.autocapitalize='characters';
        const output=el('output','ada-ar-result');output.setAttribute('aria-live','polite');
        const caption=second?'Letras del segundo pliego':'Letras del primer sello';
        label.append(el('span',null,caption),input);
        form.append(el('h4',null,second?'El escondite de Ada':'El primer descifrado'),
          el('p',null,'Pide la inscripción tal como aparece a la otra casa. El disco lee cada letra exterior en el aro interior.'),label,output);
        const go=el('button','ada-ar-submit',second?'Recuperar la lista':'Anotar y comunicar la lectura');go.type='submit';go.disabled=true;
        let result='';
        const update=()=>{
          const value=input.value.toUpperCase().trim();
          result=/^[A-Z]+(?: +[A-Z]+)*$/.test(value)
            ?Array.from(value,c=>c===' '?' ':v.inner[(v.outer.indexOf(c)-v.turn+26)%26]).join(''):'';
          output.textContent=result?'Lectura · '+result:(value?'Usa las letras A–Z y los espacios del pliego.':'La lectura aparecerá aquí.');
          go.disabled=!result;
        };
        input.addEventListener('input',update);update();
        form.addEventListener('submit',event=>{event.preventDefault();if(result)act(second?'recuperar':'anotar',result);});
        form.append(go);panel.append(form);
      }
    }else if(role==='B'){
      panel.append(el('h3',null,'La mesa de los sobres'),el('p',null,'Ada dejó un pliego lacrado y tres sobres sin destinatario. Solo la luz atraviesa las dos capas de papel.'));
      if(!v.reading){
        const wrapper=el('div','ada-ar-letter'),seal=el('span','ada-ar-wax','A');
        seal.setAttribute('aria-hidden','true');wrapper.append(seal,el('p',null,'El borde del sello ha atrapado una pestaña de papel vegetal.'),
          makeButton('Levantar el pliego a contraluz',()=>act('examinar','pliego'),'ada-ar-submit'));panel.append(wrapper);
      }else{
        const rubbing=el('div','ada-ar-letter'),r=v.rubbing;
        rubbing.append(el('h4',null,'Pliego a contraluz'),el('p',null,r.motif+'. La raya que cruza el lacre termina en la letra '+r.index+'.'),
          el('code','ada-ar-code',r.cipher),el('p',null,'Dicta el dibujo, la letra de la raya y la inscripción a la casa del disco.'));
        panel.append(rubbing);
      }
      if(v.packets&&!v.opened){
        const shelf=el('div','ada-ar-packets');panel.append(el('h4',null,'Los tres sobres'),
          el('p',null,'Pide las dos palabras del primer descifrado. Levanta las solapas para comparar el soporte y el hilo.'));
        v.packets.forEach(p=>{
          const details=el('details','ada-ar-packet');details.append(el('summary',null,p.label),el('p',null,p.description),
            makeButton('Abrir este sobre',()=>act('abrir',p.id),'ada-ar-submit'));shelf.append(details);
        });panel.append(shelf);
      }
      if(v.slip){
        const slip=note('La nota de Ada',v.slip.text);
        slip.append(el('code','ada-ar-code',v.slip.cipher),el('p',null,'Lee las cinco letras a la otra casa para identificar el escondite.'));panel.append(slip);
      }
    }
    return panel;
  }
  (window.AdaStations ||= {}).archivo={render};
})();
