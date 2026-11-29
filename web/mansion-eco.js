(() => {
  'use strict';
  const names={farol:'farol',barandilla:'barandilla de cuerda'};
  const photo=kind=>'/mansion-eco-'+(kind==='walkways'?'habitada':'abandonada')+'.webp';
  function el(tag,cls,copy){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(copy!=null)node.textContent=copy;
    return node;
  }
  function button(label,handler,cls='eco-action'){
    const control=el('button',cls,label);control.type='button';
    control.addEventListener('click',handler);return control;
  }
  const refName=ref=>names[ref]||String(ref||'pasarela');
  const pathName=path=>'Pasarela '+(path.reference==='farol'?'del ':'de la ')+refName(path.reference);
  const describe=path=>path.text||(path.trace==='aire'?'Una cinta de tela se levanta con la corriente. Huele al laboratorio.':'La cinta cae inmóvil. Se oye la voz de Ada, pero la última sílaba se repite.');
  function thumbnail(item){return item?.echoClue?photo(item.echoClue.kind):null;}
  function evidence(item){
    const clue=item?.echoClue;if(!clue)return null;
    const fig=el('figure','eco-evidence'),pic=el('img');
    pic.src=photo(clue.kind);
    pic.alt=clue.kind==='walkways'?'Dos pasarelas con puntos de referencia distintos.':'Dos conductos de escucha y polvo ante los accesos.';
    fig.append(pic);
    const rows=el('dl','eco-notes');
    for(const path of clue.paths||[]){
      rows.append(el('dt',null,pathName(path)),el('dd',null,clue.kind==='walkways'?describe(path):'Punto de referencia en el plano del puesto de escucha.'));
    }
    fig.append(rows);return fig;
  }
  function listen(trace){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    let ctx;
    try{
      ctx=new Audio();
      const strikes=trace==='aire'?[0,.29]:[0,.28,.86];
      const play=()=>{
        const start=ctx.currentTime;
        for(const [i,offset] of strikes.entries()){
          const osc=ctx.createOscillator(),gain=ctx.createGain(),t=start+offset;
          osc.type='sine';osc.frequency.setValueAtTime(i===2?215:420,t);
          osc.frequency.exponentialRampToValueAtTime(i===2?150:235,t+.16);
          gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.075,t+.012);
          gain.gain.exponentialRampToValueAtTime(.0001,t+.23);
          osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+.24);
          if(i===strikes.length-1)osc.onended=()=>{ctx.close().catch(()=>{});};
        }
      };
      if(ctx.state==='suspended')ctx.resume().then(play).catch(()=>ctx.close().catch(()=>{}));else play();
    }catch{if(ctx)ctx.close().catch(()=>{});}
  }
  function scene({stage,world,mode,draft,perform,onRead,observedEvidence}){
    const inhabited=world==='A',clueItem=(stage.evidence||[]).find(item=>item.role===world&&item.echoClue);
    const clue=clueItem?.echoClue,progress=stage.echoStatus||{};
    const root=el('section','eco-scene');root.dataset.world=world;
    if(!clue)return root;
    const memory=draft.echoScene||={looked:[],selected:null};
    const visited=new Set(memory.looked);
    const alreadyRead=(observedEvidence||[]).some(note=>note.id===clueItem.id&&(!note.world||note.world===world));
    if(alreadyRead&&inhabited)for(const entry of clue.paths)visited.add(entry.id);
    const paths=clue.paths||[],ducts=clue.ducts||[],probes=progress.tests||[];
    const tested=duct=>probes.find(test=>test.duct===duct.id);
    const hint=el('p','eco-turn');
    const stageView=el('div','eco-view'),art=el('img','eco-room');
    art.src=photo(clue.kind);art.alt=inhabited?'Un cruce de pasarelas. Examina el farol y la barandilla.':'El puesto de escucha. Los golpes viajan por los caños y dejan un rastro de polvo al otro lado.';
    stageView.append(art);
    const feedback=el('section','eco-feedback');
    feedback.setAttribute('aria-live','polite');feedback.setAttribute('aria-atomic','true');
    const notes=el('section','eco-traces');
    const stepThrough=()=>mode==='solo'?' Cambia de casa para continuar.':'';
    function saveReading(){
      if(!alreadyRead&&onRead)Promise.resolve(onRead(clueItem)).catch(()=>{});
    }
    const choices=inhabited?paths:ducts;
    const propLabel=entry=>inhabited?pathName(entry):entry.label;
    const propButtons=[];
    function look(entry){
      memory.selected=entry.id;visited.add(entry.id);memory.looked=[...visited];
      for(const control of propButtons)control.setAttribute('aria-pressed',String(control.dataset.prop===entry.id));
      if(inhabited&&visited.size>=paths.length)saveReading();
      if(!inhabited)saveReading();
      fill();
    }
    for(const [i,entry] of choices.entries()){
      const control=button(propLabel(entry),()=>look(entry),'eco-hotspot');
      control.dataset.prop=entry.id;control.dataset.place=inhabited?entry.reference:String(i+1);
      control.setAttribute('aria-pressed',String(memory.selected===entry.id));propButtons.push(control);stageView.append(control);
    }
    const caption=el('p','eco-outcome');
    function fill(){
      const selected=choices.find(entry=>entry.id===memory.selected);
      hint.textContent=inhabited?(progress.fixed?'La presencia ha seguido el eco. Acordad por dónde cruzar.':'Examina las dos pasarelas. ¿Por cuál llega el aire del laboratorio?'):(progress.fixed?'El eco está fijado. Avisa a la otra casa de qué pasarela ha quedado libre.':'Prueba los dos conductos y observa dónde aparecen las pisadas.');
      feedback.replaceChildren();notes.replaceChildren();caption.textContent='';
      if(inhabited){
        if(progress.shadowAt){caption.textContent='Una sombra se detiene junto a '+(progress.shadowAt==='farol'?'la luz del farol.':'la barandilla de cuerda.');stageView.dataset.shadow=progress.shadowAt;}
        if(selected){
          feedback.append(el('h4',null,pathName(selected)),el('p',null,describe(selected)));
          feedback.append(button('Reproducir los golpes',()=>listen(selected.trace),'eco-audio'));
          if(progress.fixed){
            feedback.append(button('Cruzar por aquí',()=>perform({id:'cruzar-pasarela'},{walkway:selected.id})));
          }
        }else feedback.append(el('p',null,'Acércate a un punto de la pasarela para ver y oír lo que ocurre allí.'));
        if(visited.size===paths.length&&!progress.fixed)notes.append(el('p',null,'Describe a la otra casa el detalle de la pasarela por la que entra el aire.'+stepThrough()));
      }else{
        if(selected){
          const hit=tested(selected);
          feedback.append(el('h4',null,selected.label));
          feedback.append(el('p',null,hit?'El polvo conserva una huella junto a '+refName(hit.reference)+'.':'Hay polvo intacto al final del tubo. Un golpe hará vibrar la chapa.'));
          if(!progress.fixed)feedback.append(button(hit?'Volver a golpear':'Golpear el conducto',()=>{
            listen('voz');return perform({id:'ensayar-eco'},{duct:selected.id});
          }));
          if(probes.length>=ducts.length&&!progress.fixed)feedback.append(button('Mantener el eco en este conducto',()=>perform({id:'fijar-eco'},{duct:selected.id})));
        }else feedback.append(el('p',null,'Toca la boca de un conducto para probar cómo viaja el golpe.'));
        if(probes.length){
          notes.append(el('h4',null,'Rastros en el polvo'));
          const list=el('ul');for(const probe of probes){
            const duct=ducts.find(entry=>entry.id===probe.duct);
            if(duct)list.append(el('li',null,duct.label+' · Pisadas junto a '+refName(probe.reference)+'.'));
          }
          notes.append(list);
        }
        if(progress.free)caption.textContent='Ha quedado libre la pasarela '+(progress.free==='farol'?'del farol.':'de la barandilla de cuerda.')+stepThrough();
      }
    }
    root.append(hint,stageView,caption,feedback,notes);fill();return root;
  }
  window.MansionEco=Object.freeze({scene,evidence,thumbnail});
})();