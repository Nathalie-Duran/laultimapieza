(() => {
  'use strict';
  const ns='http://www.w3.org/2000/svg';
  const scenes={
    A:{points:{horquilla:[22,40],espolon:[49,25],codo:[76,44]},
      limbs:['M235 192 Q225 160 183 144 T105 84 M146 122 Q136 98 142 69','M237 178 Q255 139 241 111 T235 50 M239 98 Q264 86 269 65','M250 166 Q297 140 334 125 T365 93 M321 132 Q322 95 311 80'],
      twigs:[[110,80],[138,69],[135,95],[232,49],[269,64],[256,84],[312,79],[363,91],[346,111]]},
    B:{points:{pozo:[23,31],muro:[76,39],senda:[49,16]},
      limbs:['M235 198 C210 171 216 141 164 122 S133 86 109 65 M161 119 Q136 122 99 105 M136 102 Q138 72 151 53','M240 167 Q264 118 226 81 T235 34 M234 97 Q194 92 186 65 M221 63 Q204 49 195 34','M251 174 Q288 152 315 115 S358 98 365 81 M310 123 Q297 89 312 60 M338 102 Q367 118 397 100'],
      twigs:[[93,103],[106,64],[126,81],[151,53],[180,64],[194,34],[231,34],[250,42],[299,62],[312,60],[366,78],[397,99]]}
  };
  const E=(name,cls,txt)=>{
    const n=document.createElement(name);
    if(cls)n.className=cls;
    if(txt!=null)n.textContent=txt;
    return n;
  };
  function S(name,attrs){
    const n=document.createElementNS(ns,name);
    for(const [key,value] of Object.entries(attrs))n.setAttribute(key,String(value));
    return n;
  }
  function button(txt,fn,cls){
    const b=E('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b;
  }
  function tree(world,items,marked,onPick,draftPoint){
    const scene=scenes[world];
    const figure=E('figure','graft-plan');
    const space=E('div','graft-plate');
    const svg=S('svg',{viewBox:'0 0 480 212','aria-hidden':'true',focusable:'false',preserveAspectRatio:'none'});
    svg.append(S('path',{d:'M8 198 Q109 188 170 196 T317 194 T474 197','class':'graft-earth'}));
    svg.append(S('path',{d:world==='A'?'M218 199 Q239 173 237 143 Q252 165 253 178 L267 199Z':'M202 199 Q230 182 224 145 L249 135 Q254 178 282 199Z','class':'graft-trunk'}));
    scene.limbs.forEach(d=>svg.append(S('path',{d,'class':'graft-limb'})));
    scene.twigs.forEach(([x,y],i)=>{
      for(const [offset,angle] of [[-3,-45],[5,36]]){
        const py=y+(i%3)*2;
        svg.append(S('ellipse',{cx:x+offset,cy:py,rx:4,ry:10,transform:'rotate('+angle+' '+(x+offset)+' '+py+')','class':'graft-leaf'}));
      }
    });
    if(world==='B')[[120,91],[227,58],[354,103],[339,92]].forEach(([cx,cy])=>svg.append(S('ellipse',{cx,cy,rx:4,ry:6,'class':'graft-fruit'})));
    if(marked&&scene.points[marked]){
      const [x,y]=scene.points[marked],cx=x*4.8,cy=y*2.12;
      svg.append(S('path',{d:'M'+(cx-11)+' '+(cy+10)+'l17 -7 m-7 3 q4 12 13 14 l-8 2 -5 -13','class':'graft-ribbon'}));
    }
    space.append(svg);
    items.forEach(item=>{
      const [x,y]=scene.points[item.id];
      const isMarked=item.id===marked;
      const b=button(item.name,()=>onPick(item.id),'graft-pin');
      b.style.left=x+'%';b.style.top=y+'%';b.dataset.point=item.id;
      b.setAttribute('aria-label',(world==='A'?'Seleccionar ':'Examinar ')+item.name+(isMarked?', con cinta':''));
      b.setAttribute('aria-pressed',String(item.id===draftPoint));
      if(isMarked)b.dataset.ribbon='true';
      space.append(b);
    });
    figure.append(space,E('figcaption',null,world==='A'?'Árbol joven · Tres nudos para una cinta':'Árbol adulto · Treinta años después'));
    return figure;
  }
  function useSelect(name,options,chosen,fn){
    const holder=E('label','graft-select');
    const sel=E('select');
    const blank=E('option',null,'Escoge una opción');blank.value='';sel.append(blank);
    for(const item of options){const op=E('option',null,item.name);op.value=item.id;sel.append(op);}
    sel.value=chosen||'';sel.addEventListener('change',()=>fn(sel.value));
    holder.append(E('span',null,name),sel);return {holder,sel};
  }
  function note(panel,title,txt){
    const box=E('aside','graft-note');
    box.append(E('strong',null,title),E('p',null,txt));panel.append(box);return box;
  }
  function young(panel,house,status,send,draft){
    panel.append(E('h4',null,'El árbol joven'),E('p',null,'Anuda la cinta a una rama. Pregunta en qué parte de la copa la encuentra la otra casa y qué cicatriz ve junto a ella.'));
    let point=house.buds.some(p=>p.id===draft.point)?draft.point:house.point;
    const commit=button('Atar la cinta',()=>point&&send('jardin-atar',{point}),'graft-go');
    const picker=useSelect('Nudo que vas a marcar',house.buds,point,pick);
    const plan=tree('A',house.buds,house.point,pick,point);
    function pick(value){
      if(status.confirmed)return;
      point=value;draft.point=value;picker.sel.value=value;
      plan.querySelectorAll('button[data-point]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.point===value)));
      commit.disabled=!point||point===house.point;
    }
    commit.disabled=!point||point===house.point;
    panel.append(plan);
    const ribbon=house.buds.find(p=>p.id===house.point);
    if(ribbon)panel.append(E('p','graft-reading','Cinta atada en '+ribbon.name.toLocaleLowerCase('es')+'.'));
    if(!status.confirmed){const tools=E('div','graft-tools');tools.append(picker.holder,commit);panel.append(tools);}
    else plan.querySelectorAll('button').forEach(b=>{b.disabled=true;});
    const book=note(panel,'Libreta de la jardinera','Las etiquetas del vivero quedaron anotadas junto al dibujo de cada nudo.');
    const notes=E('dl','graft-tags');
    house.buds.forEach(b=>notes.append(E('dt',null,b.name),E('dd',null,b.tag)));book.append(notes);
    if(status.confirmed){
      let label=draft.label||'';
      const glue=button('Colgar la etiqueta',()=>label&&send('jardin-etiquetar',{label}),'graft-go');
      const choose=useSelect('Etiqueta para el nudo conservado',house.labels,label,id=>{label=id;draft.label=id;glue.disabled=!id;});
      glue.disabled=!label;
      panel.append(E('p',null,'La otra casa ha reconocido la costura bajo la cinta. Consulta el nudo que marcaste y devuelve su etiqueta.'),
        choose.holder,glue);
    }
  }
  function mature(panel,house,status,send,draft){
    panel.append(E('h4',null,'La copa adulta'),E('p',null,'Localiza la cinta entre las ramas. Examina la corteza, compara el rastro con la nota de la jardinera y cuenta a la otra casa qué has visto.'));
    const ribbon=house.branches.find(b=>b.ribbon),seen=house.branches.find(b=>b.id===house.inspected);
    let branch=house.branches.some(b=>b.id===draft.branch)?draft.branch:seen?.id;
    function examine(id){if(!status.confirmed&&id&&ribbon){draft.branch=id;send('jardin-examinar',{branch:id});}}
    const plan=tree('B',house.branches,ribbon?.id,examine,seen?.id);panel.append(plan);
    if(!ribbon||status.confirmed)plan.querySelectorAll('button').forEach(b=>{b.disabled=true;});
    panel.append(E('p','graft-reading',ribbon?'La cinta rodea la '+ribbon.name.toLocaleLowerCase('es')+'.':'La jardinera espera la primera señal del árbol joven.'));
    note(panel,'El recuerdo de la última visita',house.memory);
    if(status.confirmed){panel.append(E('p',null,'La costura está confirmada. Avisa a la otra casa de que el último nudo marcado era el que buscabais.'));return;}
    if(!ribbon)return;
    const inspect=button('Examinar la corteza',()=>examine(branch),'graft-go');
    const chooser=useSelect('Rama que vas a examinar',house.branches,branch,id=>{branch=id;draft.branch=id;inspect.disabled=!id;});
    inspect.disabled=!branch;
    const tools=E('div','graft-tools');tools.append(chooser.holder,inspect);panel.append(tools);
    if(seen?.scar){
      note(panel,seen.name,seen.scar);
      if(seen.ribbon)panel.append(button('Confirmar la costura de la jardinera',()=>send('jardin-confirmar',{branch:seen.id}),'graft-go'));
    }
  }
  function render({mission,world,perform,draft={}}){
    const state=mission?.graft,house=state?.houses?.[world];
    if(!house||!['A','B'].includes(world))return null;
    const panel=E('section','graft-game');panel.dataset.world=world;
    const send=(id,value)=>perform({id},{...value,revision:state.revision});
    (world==='A'?young:mature)(panel,house,state,send,draft);
    return panel;
  }
  window.MansionJardin=Object.freeze({render});
})();
