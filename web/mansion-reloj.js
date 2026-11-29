(() => {
  'use strict';
  const romans=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];

  function node(tag,cls,text){
    const element=document.createElement(tag);element.className=cls;
    if(text)element.textContent=text;
    return element;
  }

  function point(position,radius){
    const angle=position*Math.PI/6;
    return [150+radius*Math.sin(angle),150-radius*Math.cos(angle)].map(n=>n.toFixed(2)).join(' ');
  }

  function illustration(trace){
    if(!trace||!['hour','minute'].includes(trace.hand)||!Number.isInteger(trace.position)||trace.position<0||trace.position>11)return '';
    const position=trace.position,hour=trace.hand==='hour';
    // An hour sector preserves which numeral has passed without publishing the minute reading.
    const traceMark=hour?
      '<path d="M150 150 L'+point(position,86)+' A86 86 0 0 1 '+point(position+1,86)+' Z" fill="#a86728" fill-opacity=".38"/>'+
      '<path d="M'+point(position,86)+' A86 86 0 0 1 '+point(position+1,86)+'" fill="none" stroke="#81501e" stroke-width="6" stroke-dasharray="2 3"/>'+
      '<path d="M'+point(position,50)+' L'+point(position,87)+'" stroke="#63431f" stroke-width="4"/>':
      '<path d="M150 150 L'+point(position,94)+'" fill="none" stroke="#fff9d9" stroke-linecap="round" stroke-width="8"/>'+
      '<path d="M150 150 L'+point(position,94)+'" fill="none" stroke="#314b4c" stroke-linecap="round" stroke-width="3" stroke-dasharray="14 3"/>';
    const shades=hour?['#fff2cf','#ecd5a5','#c3a16e']:['#eef5ed','#d5e0d9','#9aaea6'];
    const ticks=Array.from({length:60},(_,i)=>'<path d="M'+point(i/5,i%5?122:119)+' L'+point(i/5,127)+'" stroke="#705d40" stroke-width="'+(i%5?1:2)+'"/>').join('');
    const nums=romans.map((label,i)=>{
      const [x,y]=point(i,106).split(' ');
      return '<text x="'+x+'" y="'+y+'" dy=".34em">'+label+'</text>';
    }).join('');
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">'+
      '<defs><radialGradient id="ivory"><stop stop-color="'+shades[0]+'"/><stop offset=".79" stop-color="'+shades[1]+'"/><stop offset="1" stop-color="'+shades[2]+'"/></radialGradient></defs>'+
      '<circle cx="150" cy="150" r="145" fill="#403725" stroke="#b99b62" stroke-width="3"/>'+
      '<circle cx="150" cy="150" r="136" fill="url(#ivory)" stroke="#c09a56" stroke-width="7"/>'+ticks+traceMark+
      '<g text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="19" fill="#342c23">'+nums+'</g>'+
      '<circle cx="150" cy="150" r="6" fill="#70532b" stroke="#ead79c" stroke-width="2"/></svg>';
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }

  function reading(clue,world,mode,draft,onRead){
    const section=node('section','mansion-clock-reading');
    const hours=world==='A';
    section.append(node('h4','mansion-clock-heading',hours?'La marca de la aguja corta':'El rastro del minutero'));
    const inspect=node('button','mansion-secondary mansion-clock-examine');inspect.type='button';
    const figure=node('figure','mansion-clock-figure');
    const graphic=node('img','mansion-clock-imprint');
    graphic.src=illustration(clue.clockTrace);graphic.alt=clue.imageAlt||clue.text;graphic.width=300;graphic.height=300;
    figure.append(graphic,node('figcaption','mansion-clock-observation',clue.text));
    function show(){
      figure.hidden=!draft.clockExamined;
      inspect.setAttribute('aria-expanded',String(!figure.hidden));
      inspect.textContent=figure.hidden?(hours?'Examinar la marca en la esfera':'Ver la huella en el cristal'):'Cerrar el detalle';
    }
    inspect.addEventListener('click',()=>{
      draft.clockExamined=!draft.clockExamined;show();
      if(draft.clockExamined)return onRead?.(clue);
    });
    show();section.append(inspect,figure);
    const direction=hours?
      (mode==='duo'?'Dile a tu pareja cuál es la última hora que alcanzó la aguja corta. Pídele la cifra que marca el cristal de su casa.':'Anota la última hora que alcanzó la aguja corta. Cambia a la casa abandonada para examinar el cristal y ajustar la hora.'):
      (mode==='duo'?'Dile a tu pareja a qué cifra romana llega el trazo largo. Pídele la última hora que alcanzó la aguja corta.':'Anota a qué cifra romana llega el trazo largo. Cambia a la casa habitada para leer la hora y ajustar los minutos.');
    section.append(node('p','mansion-clock-exchange',direction));
    const rule=hours?
      'Para ajustar el minutero, empieza en XII (00) y cuenta cinco minutos por cada cifra. Por ejemplo, II corresponde a 10 minutos.':
      'Para ajustar la aguja corta, usa la cifra donde empieza el sector en sentido horario. Por ejemplo, entre VI y VII ya han dado las seis.';
    section.append(node('p','mansion-clock-rule',rule));return section;
  }
  window.MansionReloj=Object.freeze({illustration,reading});
})();
