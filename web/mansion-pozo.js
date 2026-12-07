(() => {
  'use strict';
  const ink='#342d23',brass='#b69559',paper='#f1e6c9';
  function node(tag,cls,text){
    const item=document.createElement(tag);
    if(cls)item.className=cls;
    if(text!==undefined)item.textContent=text;
    return item;
  }
  function drawing(width,height,content,alt){
    const graphic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+
      '" font-family="Georgia,serif" fill="'+ink+'"><defs><linearGradient id="metal" x2="0" y2="1">'+
      '<stop stop-color="#e1c88c"/><stop offset=".43" stop-color="#be9c61"/><stop offset=".75" stop-color="#d3b77e"/><stop offset="1" stop-color="#ad8e58"/>'+
      '</linearGradient><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M-2 2 2-2m-1 11 8-8m-1 11 4-4" fill="none" stroke="#9f8e68" stroke-width="1"/></pattern></defs>'+
      '<rect width="100%" height="100%" fill="'+paper+'"/>'+content+'</svg>';
    const img=node('img','well-print-image');
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(graphic);
    img.width=width;img.height=height;img.decoding='async';img.alt=alt;
    return img;
  }
  function drum({segmentsPerTurn:n}){
    if(!Number.isInteger(n)||n<1||n>12)return null;
    const start=45,end=157,step=(end-start)/n;
    let knots='';
    for(let i=0;i<=n;i++){
      const y=start+i*step;
      knots+='<path d="M324 '+y+'h14" fill="none" stroke="'+ink+'" stroke-width="3"/>';
    }
    const art='<g stroke="'+ink+'" stroke-linejoin="round">'+
      '<path d="M57 154h128l-11-13H70z" fill="url(#hatch)" stroke-width="3"/>'+
      '<path d="M84 142V91h63v51m-78 5 15-33m80 33-17-34" fill="none" stroke-width="7"/>'+
      '<path d="M78 71l57-10q23 0 26 23t-21 30l-56 10z" fill="url(#metal)" stroke-width="3"/>'+
      '<g fill="none" stroke-width="2">'+
      '<path d="M89 70q19 20 3 50m7-52q19 20 4 50m6-52q19 20 4 50m6-51q19 19 4 49m6-51q19 20 4 49m6-51q18 19 3 49"/>'+
      '</g><ellipse cx="82" cy="98" rx="20" ry="27" fill="'+brass+'" stroke-width="3"/>'+
      '<path d="M81 100 58 107 53 89 39 92" fill="none" stroke-width="5" stroke-linecap="round"/>'+
      '<path d="M65 57c20-22 65-30 86-14" fill="none" stroke="#7e482d" stroke-width="4"/>'+
      '<path d="m150 35 9 13-16 1" fill="#7e482d" stroke="none"/>'+
      '<path d="M153 73q18-18 45-18h85q22 0 22-18 0-12 12-12t13 14v121" fill="none" stroke="#705632" stroke-width="5"/>'+
      '<path d="M331 44v115" fill="none" stroke="#e1bc79" stroke-width="1.5"/>'+knots+
      '<path d="M350 45h9v112h-9" fill="none" stroke-width="2"/></g>'+
      '<g font-size="20" text-anchor="middle"><text x="109" y="187">1 vuelta</text><text x="335" y="187">'+n+' tramos</text></g>';
    return drawing(420,206,art,'Una vuelta completa del torno libera '+n+' tramos de cuerda.');
  }
  function scale({total,ledgeHeight}){
    if(!Number.isInteger(total)||total<1||total>16||!Number.isInteger(ledgeHeight)||ledgeHeight<1||ledgeHeight>=total)return null;
    const bottom=213,top=30;
    const y=n=>bottom-(bottom-top)*n/total;
    let ticks='';
    for(let n=0;n<=total;n++)ticks+='<path d="M111 '+y(n)+'h'+(n%2===0?'18':'10')+'" stroke="'+ink+'" stroke-width="2"/>'+
      '<text x="99" y="'+(y(n)+5)+'" font-size="17" text-anchor="end">'+n+'</text>';
    const ledge=y(ledgeHeight);
    const art='<path d="M140 30h35v183h109v-19h21V30h28v207H140z" fill="url(#hatch)" stroke="'+ink+'" stroke-width="2.5"/>'+
      '<path d="M132 21h52v10h-52z M298 21h46v10h-46z" fill="'+brass+'" stroke="'+ink+'" stroke-width="2"/>'+
      '<path d="M305 '+ledge+'h-65l15 13h50" fill="url(#hatch)" stroke="'+ink+'" stroke-width="2.5"/>'+
      '<path d="M110 30v183" stroke="'+ink+'" stroke-width="2"/>'+ticks+
      '<g stroke="#6f644d" stroke-width="1.4" fill="none" stroke-dasharray="4 4">'+
      '<path d="M127 30h188m-188 '+(ledge-30)+'h161m-161 '+(213-ledge)+'h171"/></g>'+
      '<g fill="none" stroke="'+ink+'" stroke-width="3" transform="translate(260 '+(ledge-7)+') rotate(-5)"><ellipse rx="6" ry="4"/><path d="M6 0h15v4m-4-4v3"/></g>'+
      '<g font-size="18"><text x="349" y="35">Brocal</text><text x="349" y="'+(ledge+5)+'">Repisa</text><text x="349" y="219">Fondo</text></g>';
    return drawing(425,242,art,'Escala medida desde el fondo. Fondo 0, repisa '+ledgeHeight+' tramos y brocal '+total+' tramos.');
  }
  function marked(data){
    return data&&['rombo','círculo'].includes(data.symbol)&&[2,3].includes(data.notches);
  }
  function imprint({symbol,notches}){
    const sign=symbol==='rombo'?'<path d="m-31 0 18-18 18 18-18 18z"/>':'<circle cx="-13" r="15"/>';
    let cuts='';
    for(let n=0;n<notches;n++)cuts+='<path d="m'+(11+8*n)+' 9 5-18"/>';
    return '<g fill="none" stroke="'+ink+'" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">'+sign+cuts+'</g>';
  }
  function keyStamp(stamp){
    if(!marked(stamp))return null;
    const art='<g transform="translate(200 80)" stroke="'+ink+'" stroke-width="3">'+
      '<path d="M-69-51h83q21 0 33 21l13 16h82v35h-18v-10h-10v10h-11V9H60L42 36q-9 13-28 13h-83q-25 0-34-21l-8-28 8-30q10-21 34-21z" fill="url(#metal)"/>'+
      '<ellipse cx="-79" cy="-1" rx="12" ry="17" fill="'+paper+'"/>'+
      '<path d="M63-7h70M-53-37h64m-64 73h64" fill="none" stroke="#836e47" stroke-width="1.5"/>'+
      '<g transform="translate(-10 0) scale(1.24)">'+imprint(stamp)+'</g></g>';
    return drawing(400,157,art,'Ampliación del sello de la llave. Un '+stamp.symbol+' grabado junto a '+stamp.notches+' muescas.');
  }
  function plaqueImage(lock){
    if(!marked(lock)||typeof lock.label!=='string')return null;
    let outline='<rect x="24" y="7" width="92" height="92" rx="6"/>';
    if(lock.label.includes('ovalada'))outline='<ellipse cx="70" cy="53" rx="63" ry="41"/>';
    if(lock.label.includes('esquinas'))outline='<path d="M24 13h92l13 14v52l-13 14H24L11 78V27z"/>';
    const art='<g fill="url(#metal)" stroke="'+ink+'" stroke-width="2.5">'+outline+'</g>'+
      '<g fill="#64553d"><circle cx="30" cy="53" r="2.5"/><circle cx="110" cy="53" r="2.5"/></g>'+
      '<g transform="translate(69 53)">'+imprint(lock)+'</g>';
    return drawing(140,106,art,lock.symbol+' y '+lock.notches+' muescas.');
  }
  function plaque(lock){
    const image=plaqueImage(lock);
    if(!image)return null;
    const card=node('div','well-print-plaque');
    card.append(image,node('span',null,lock.label));
    return card;
  }
  function evidence(item){
    const kind=item?.wellDetail,data=item?.wellData;
    if(!data)return null;
    const figure=node('figure','mansion-well-figure');
    figure.dataset.detail=kind;
    if(kind==='locks'){
      if(!Array.isArray(data)||data.length!==3)return null;
      const cards=data.map(plaque);
      if(cards.some(card=>!card))return null;
      const register=node('div','well-print-register');
      register.append(...cards);figure.append(register);
    }else{
      const render={drum,scale,keyStamp}[kind];
      const graphic=render?.(data);
      if(!graphic)return null;
      figure.append(graphic);
    }
    return figure;
  }
  window.MansionPozo=Object.freeze({evidence,plaqueImage});
})();
