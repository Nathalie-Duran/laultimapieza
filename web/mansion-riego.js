(() => {
  'use strict';
  const ink='#322e24',paper='#ece4ca',botanical='#456249';
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[c]);
  function el(tag,cls,text){
    const part=document.createElement(tag);
    if(cls)part.className=cls;
    if(text!==undefined)part.textContent=text;
    return part;
  }
  function button(label,cls,action){
    const control=el('button',cls,label);control.type='button';
    control.addEventListener('click',action);return control;
  }
  function imageUri(w,h,art){
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+
      '" font-family="Georgia,serif" fill="'+ink+'"><rect width="100%" height="100%" fill="'+paper+'"/>'+art+'</svg>');
  }
  function picture(uri,alt,width,height){
    const img=el('img','irrigation-illustration');img.src=uri;img.alt=alt;img.width=width;img.height=height;return img;
  }
  const tracks={
    norte:{y:40,d:'M65 102H105Q118 102 118 90V53Q118 40 132 40H260'},
    centro:{y:102,d:'M65 102H260'},
    sur:{y:162,d:'M65 102H105Q118 102 118 114V149Q118 162 132 162H260'}
  };
  function pipeDiagram(branches,selected){
    const metal='#667160',water='#276f86';
    const wheel='<g transform="translate(57 102)" stroke="'+ink+'" stroke-width="3"><circle r="13" fill="#b89d67"/><path d="m-10-7 20 14m-20 0 20-14m-10-5v24" fill="none"/><circle r="3.5" fill="#e8d8ac"/></g>';
    const paths=Object.values(tracks).map(({d})=>'<path d="'+d+'" fill="none" stroke="'+metal+'" stroke-width="9"/>').join('');
    let labels='',flow='';
    for(const branch of branches){
      const track=tracks[branch.direction];
      if(!track)continue;
      const labelY=track.y-10;
      labels+='<text x="151" y="'+labelY+'" font-size="16">'+escape(branch.label)+'</text>';
      if(branch.end)labels+='<path d="M260 '+track.y+'h13" stroke="'+ink+'" stroke-width="2"/><text x="277" y="'+(track.y+5)+'" font-size="16">'+escape(branch.end)+'</text>';
      if(branch.direction===selected)flow='<path d="'+track.d+'" fill="none" stroke="'+water+'" stroke-width="4" stroke-linecap="round" pathLength="36" stroke-dasharray="5 4" class="water"/>';
    }
    const width=branches.some(branch=>branch.end)?410:282;
    const art='<style>.water{animation:flow 1.5s linear 2}@keyframes flow{to{stroke-dashoffset:-36}}@media(prefers-reduced-motion:reduce){.water{animation:none}}</style>'+
      '<g stroke="'+ink+'" fill="none"><path d="M17 91v22h26V91z" fill="#beac7d"/><path d="M24 86v-6h13v6" stroke-width="3"/></g>'+
      paths+flow+wheel+labels;
    return imageUri(width,196,art);
  }
  const leaves={
    oval:'M0 0C-20-7-24-29-2-49C19-34 23-13 0 0Z',
    lance:'M0 0Q-11-23 4-59Q12-23 0 0Z',
    narrow:'M0 0Q-4-26 5-62Q10-19 0 0Z',
    toothed:'M0 0l-8-4-2-4-7-2 1-5-6-3 3-6-4-5 5-3-1-7 6-2 1-5 5 1 4-8 5 8 5-1 1 6 6 3-2 5 5 5-4 4 2 6-5 2-1 6-6 2-1 4Z',
    heart:'M0 0C-24-8-29-30-18-37Q-8-44 0-33Q11-48 23-36C33-19 10-1 0 0Z',
    lobed:'M0 0C-8-3-23-8-22-15Q-19-20-11-18Q-28-33-22-37Q-14-41-6-31Q-10-49 0-55Q11-45 7-32Q18-43 24-37Q29-31 12-20Q21-22 24-16Q20-7 0 0Z'
  };
  function leafArt(shape,x,y,angle,scale){
    const start='<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+scale+')">';
    if(shape==='frond'){
      let blades='';
      for(let i=0;i<7;i++){
        const height=-7*i,width=19-2*i;
        blades+='<path d="M0 '+height+'q-'+width+'-3 -'+width+'-14Q-4 '+(height-11)+' 0 '+height+'m0-2q'+width+'-4 '+width+'-14Q2 '+(height-11)+' 0 '+(height-2)+'" fill="'+botanical+'" stroke="#425d40"/>';
      }
      return start+'<path d="M0 2Q-2-29 3-53" fill="none" stroke="#466344" stroke-width="1.8"/>'+blades+'</g>';
    }
    const veins=shape==='narrow'?'M0 0 4-44':'M0 0Q2-17 0-33m0 11-7-6m8-2 6-6';
    return start+'<path d="'+leaves[shape]+'" fill="'+botanical+'" stroke="#324d35" stroke-width="1.5"/>'+
      '<path d="'+veins+'" fill="none" stroke="#b6c19a" stroke-width="1.25"/></g>';
  }
  function blossom(shape,label){
    const rose='#a26358',light='#d19c86',outline='#724c41',gold='#a48037';
    const layer=(n,rx,ry,reach,fill)=>Array.from({length:n},(_,i)=>
      '<ellipse transform="rotate('+i*360/n+')" cy="'+(-reach)+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+outline+'" stroke-width=".9"/>').join('');
    if(shape==='none')return leafArt('frond',0,7,3,.6);
    if(shape==='edge')return leafArt('toothed',0,4,8,.65);
    if(shape==='spike'){
      let whorls='';
      for(let i=0;i<6;i++){
        const y=13-i*7,rx=4.6-i*.35;
        for(const side of [-1,1])whorls+='<ellipse cx="'+(3*side)+'" cy="'+y+'" rx="'+rx+'" ry="4.5" transform="rotate('+(30*side)+' '+(3*side)+' '+y+')" fill="'+(i%2?'#75628f':'#9175a5')+'" stroke="#584769" stroke-width="1"/>';
      }
      return '<path d="M0 20V-25" stroke="#607255" stroke-width="2"/>'+whorls;
    }
    if(shape==='layered')return layer(9,7.7,12,11,rose)+layer(7,6,8.5,7.5,light)+layer(5,4.5,6,4,'#dbb39a')+'<circle r="3" fill="'+gold+'"/>';
    if(shape==='star')return Array.from({length:5},(_,i)=>'<path d="M-4 0Q-5-9 0-23Q7-10 4 1Z" transform="rotate('+i*72+')" fill="'+light+'" stroke="'+outline+'" stroke-width="1.4"/>').join('')+'<circle r="4" fill="'+gold+'"/>';
    if(shape==='bell')return '<path d="M-9-15q11-9 17 2c9 8 2 20 12 27l-7 2-6-3-6 5-6-3-7 3q8-14 4-26z" fill="'+light+'" stroke="'+outline+'" stroke-width="1.7"/><path d="m6 9 3 13" stroke="'+gold+'" stroke-width="2"/>';
    if(shape==='trumpet'&&label?.includes('columna'))return layer(5,10,13,9,rose)+'<path d="m0 1 7-18" stroke="'+gold+'" stroke-width="3"/><circle cx="7" cy="-17" r="3" fill="#b18b47"/>';
    if(shape==='trumpet')return '<path d="M-15 14q8-24 22-26l11-3-1 6 7 2-6 5 2 7Q1 1-10 19z" fill="'+light+'" stroke="'+outline+'" stroke-width="2"/><path d="M-10 13Q2-4 16-7" fill="none" stroke="'+outline+'"/>';
    return '<g fill="'+light+'" stroke="'+outline+'" stroke-width="1">'+
      [[-11,5],[-2,8],[8,5],[14,-2],[6,-6],[-4,-7],[-13,-4],[1,-16]].map(([x,y])=>
        '<g transform="translate('+x+' '+y+')"><circle cy="-3" r="4"/><circle cx="3" r="4"/><circle cx="-3" r="4"/><circle cy="3" r="4"/><circle r="1.7" fill="'+gold+'"/></g>').join('')+'</g>';
  }
  function specimenUri(plant){
    if(!(Object.hasOwn(leaves,plant.leaf?.shape)||plant.leaf?.shape==='frond')||!['layered','bell','star','trumpet','cluster','spike','edge','none'].includes(plant.flower?.shape))return '';
    const stem='<path d="M80 145Q74 103 83 60l7-24M79 99 52 88m27-8 25-23" fill="none" stroke="#536446" stroke-width="3.4" stroke-linecap="round"/>';
    const art=stem+leafArt(plant.leaf.shape,61,92,-50,.95)+leafArt(plant.leaf.shape,84,76,52,.9)+
      leafArt(plant.leaf.shape,79,121,-69,.64)+'<g transform="translate(90 35)">'+blossom(plant.flower.shape,plant.flower.label)+'</g>';
    return imageUri(160,148,art);
  }
  function traits(plant){return [plant.leaf?.label,plant.flower?.label].filter(Boolean).join(' · ');}
  const marks={'círculo':'○','triángulo':'△','cuadrado':'□','rombo':'◇','estrella':'☆','cruz':'+'};
  function markRow(values){
    const list=el('span','irrigation-marks');
    for(const name of values){
      const mark=el('span','irrigation-mark',marks[name]||String(name));
      mark.setAttribute('role','img');mark.setAttribute('aria-label','Marca de '+name);list.append(mark);
    }
    return list;
  }
  const branchNames={norte:'Norte',centro:'Central',sur:'Sur'};
  function routes(data){
    return Object.keys(tracks).map(direction=>{
      const item=(data.returns||[]).find(branch=>branch.direction===direction);
      return {direction,label:branchNames[direction],end:item?.destination};
    });
  }
  function herbarium(data){
    const sheet=el('div','irrigation-herbarium');
    const plants=el('div','irrigation-plant-list');
    for(const plant of data.plants||[]){
      const card=el('div','irrigation-plant');
      const art=specimenUri(plant);
      if(art)card.append(picture(art,'',160,148));
      card.append(el('strong','irrigation-species',plant.name),el('span','irrigation-traits',traits(plant)));
      if(plant.marks?.length)card.append(markRow(plant.marks));
      plants.append(card);
    }
    sheet.append(plants);
    for(const valve of data.valves||[]){
      const returns=(data.returns||[]).filter(record=>record.id===valve.id);
      if(!returns.length)continue;
      const map=el('div','irrigation-map');
      map.append(el('strong',null,data.valves.length>1?'Plano parcial · '+valve.label:'Plano parcial del riego'));
      if(returns.every(branch=>Object.hasOwn(tracks,branch.direction))){
        map.append(picture(pipeDiagram(routes({returns}),null),'',410,196));
      }
      const table=el('ul','irrigation-returns');
      for(const record of returns){
        const entry=el('li');
        entry.append(markRow([record.mark]),el('span',null,record.branch+' — '+record.destination));
        table.append(entry);
      }
      map.append(table);sheet.append(map);
    }
    return sheet;
  }
  function sample(data){
    const sample=el('div','irrigation-specimen');
    const art=specimenUri(data);
    if(art)sample.append(picture(art,'',160,148));
    sample.append(el('p','irrigation-traits',traits(data)));
    const legend=el('div','irrigation-valve-legend');
    for(const valve of data.valves||[]){
      const row=el('section','irrigation-engraving');
      row.append(el('strong',null,valve.label));
      const items=el('ul');
      for(const option of valve.options||[]){
        const entry=el('li');entry.append(markRow([option.mark]),el('span',null,option.label));items.append(entry);
      }
      row.append(items);legend.append(row);
    }
    if(legend.childElementCount)sample.append(legend);
    return sample;
  }
  function evidence(item){
    const data=item?.irrigationClue;
    if(!['herbarium','specimen'].includes(data?.kind))return null;
    const figure=el('figure','mansion-irrigation-figure');figure.dataset.kind=data.kind;
    figure.append(data.kind==='herbarium'?herbarium(data):sample(data));return figure;
  }
  function thumbnail(item){
    const data=item?.irrigationClue;
    if(data?.kind==='specimen')return specimenUri(data);
    if(data?.kind==='herbarium')return '/mansion-cuaderno-herbario.webp';
    return '';
  }
  function jointAction(box,stage,world,op,perform){
    const mine=(stage.actions||[]).filter(action=>!action.role||action.role===world||action.role==='both');
    const action=mine.find(action=>action.irrigationOp===op)||mine.find(action=>!action.done&&action.enabled!==false);
    if(!action||action.done)return;
    const control=button(action.label,'mansion-primary irrigation-joint',()=>{if(!control.disabled)perform(action);});
    control.dataset.irrigationAction=op;control.disabled=action.enabled===false;box.append(control);
  }
  function installModel(box,world,status){
    const joint=el('div','irrigation-gasket');
    const image=el('img','irrigation-gasket-photo');
    image.src='/inventario-ada-junta.webp';image.alt='';image.width=72;image.height=72;
    joint.append(image,el('span',null,status.installed?'Junta instalada en la unión.':world==='B'&&!status.collected?
      'Junta de goma en el cajón del taller.':'Junta recuperada para la unión que pierde agua.'));
    box.append(joint);
  }
  function optionsFor(field,material,world){
    if(world==='A')return field.options?.length?field.options:(material.plants||[]).map(plant=>({value:plant.value,label:plant.name}));
    const marks=material.valves?.find(valve=>valve.id===field.id)?.options||[];
    const options=field.options?.length?field.options:marks;
    return options.map(option=>({...marks.find(mark=>mark.value===option.value),...option}));
  }
  function answersPanel(box,stage,world,draft,material,submit){
    const isLabel=world==='A';
    const fields=(stage.controls||[]).filter(field=>!field.role||field.role===world);
    if(!fields.length)return;
    const form=el('form','irrigation-form'),buttonLabel=isLabel?'Confirmar etiqueta':'Girar la llave y abrir el agua';
    const confirm=el('button','mansion-primary irrigation-confirm',buttonLabel);confirm.type='submit';
    const controls=fields.map(field=>({field,options:optionsFor(field,material,world)}));
    const valid=()=>controls.every(({field,options})=>options.some(option=>option.value===draft[field.id]));
    controls.forEach(({field,options})=>{
      const group=el('fieldset','irrigation-selector'),row=el('div','irrigation-choices');
      group.append(el('legend',null,isLabel?'Etiqueta de la maceta':field.label));
      const preview=el('div','irrigation-preview');
      const status=el('p','irrigation-route-status');status.setAttribute('role','status');
      const drawn=options.length===3&&options.every(option=>Object.hasOwn(tracks,option.direction));
      const pipes=options.map(option=>({direction:option.direction,label:branchNames[option.direction]}));
      const controlsByOption=new Map();
      function draw(){
        const selected=options.find(option=>option.value===draft[field.id]);
        for(const [option,control] of controlsByOption)control.setAttribute('aria-pressed',String(option===selected));
        if(!isLabel){
          if(drawn){
            const diagram=picture(pipeDiagram(pipes,selected?.direction),'Vista de los tres ramales de la llave.',282,196);
            preview.replaceChildren(diagram);
          }
          status.textContent=selected?'En la prueba, el agua sigue «'+selected.label+'». La llave permanece cerrada hasta que confirmes.':
            'Elige un ramal para seguir su recorrido antes de abrir la llave.';
        }
        confirm.disabled=!valid();
      }
      for(const option of options){
        const choice=button('',isLabel?'irrigation-label':'irrigation-branch',()=>{draft[field.id]=option.value;draw();});
        if(isLabel)choice.dataset.plant=option.value;
        else{
          choice.dataset.branch=option.value;
          if(option.mark!=null)choice.append(markRow([option.mark]));
        }
        choice.append(el('span',null,option.label));row.append(choice);controlsByOption.set(option,choice);
      }
      group.append(row);
      if(!isLabel)group.append(preview,status);
      draw();form.append(group);
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!valid()||!stage.irrigationStatus?.installed||!isLabel&&!stage.irrigationStatus.labelled)return;
      submit(Object.fromEntries(fields.map(field=>[field.id,draft[field.id]])));
    });
    form.append(confirm);box.append(form);
  }
  function workbench({stage,world,mode,draft,perform,submit,clue}){
    const box=el('section','mansion-irrigation-bench'),status=stage.irrigationStatus||{};
    const home=world==='A',solo=mode==='solo';
    const note=text=>box.append(el('p','irrigation-next',text));
    if(!status.collected){
      if(home)note(solo?'Cambia a Casa abandonada para examinar la rama y recuperar la junta del cajón.':
        'La unión pierde agua. En Casa abandonada, tu pareja puede recuperar la junta del cajón.');
      else{
        installModel(box,world,status);
        note(solo?'Recoge la junta. Después cambia a Casa habitada para instalarla.':'Recoge la junta para que tu pareja pueda montarla en la unión.');
        jointAction(box,stage,world,'collect',perform);
      }
      return box;
    }
    if(!status.installed){
      installModel(box,world,status);
      if(home){note('Encaja la junta en la unión de la tubería. Después podrás colocar la etiqueta de la planta.');jointAction(box,stage,world,'install',perform);}
      else note(solo?'Cambia a Casa habitada para instalar la junta y consultar el herbario.':'La junta ya está disponible para tu pareja. Describe la hoja y la flor mientras repara la unión.');
      return box;
    }
    if(!status.labelled){
      if(home){
        note('La unión está reparada. Compara los rasgos de la rama con las láminas del herbario y elige su etiqueta.');
        answersPanel(box,stage,world,draft,clue.irrigationClue,submit);
      }else note(solo?'La junta está instalada. Ve a Casa habitada para comparar la rama con el herbario y confirmar la etiqueta de la maceta.':
        'La unión está reparada. Tu pareja tiene el herbario. Comunícale los dos rasgos de la rama para que confirme la etiqueta.');
      return box;
    }
    if(home)note(solo?'La maceta ya tiene etiqueta. Anota qué ramales vuelven al depósito y a la bomba. Cambia a Casa abandonada para poner en marcha el riego.':
      'La maceta ya tiene etiqueta. Usa el plano para comunicar qué ramales son de retorno y qué marcas tienen. Tu pareja puede abrir la llave que lleva agua a la planta.');
    else{
      note(solo?'La maceta está identificada. Compara las marcas de esta llave con el plano que viste en Casa habitada y prueba el recorrido.':
        'La maceta está identificada. Pide a tu pareja las marcas de los retornos. Sigue en el dibujo el ramal que queda para regar la planta.');
      answersPanel(box,stage,world,draft,clue.irrigationClue,submit);
    }
    return box;
  }
  window.MansionRiego=Object.freeze({evidence,thumbnail,workbench});
})();
