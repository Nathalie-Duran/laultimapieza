export function practica(modal){
 const root=modal.querySelector('#practica').attachShadow({mode:'open'});
 let pair=false,side=0,step=0,seq=[],angle=90,hint=0,panel='',message='';
 const hints=[
 ['Lee la lámina de izquierda a derecha.','Empieza por la luna. Después busca la figura partida por una línea.','Pulsa luna, rombo y triángulo. Después comprueba la secuencia.'],
 ['Fíjate en el punto relleno.','Coloca el punto dorado bajo la flecha.','Gira el disco hasta que el punto dorado esté arriba y pulsa Comprobar.'],
 ['Has conseguido un objeto al girar el disco.','Busca en el inventario la forma que coincide con la ranura.','Abre Inventario y pulsa Usar pieza en la vista de acción.']
 ];
 const labels=['Luna','Rombo','Triángulo','Sol','Ondas','Círculo'];
 const paths=['M26 4A17 17 0 1 0 36 28A16 16 0 0 1 26 4Z','M20 2 35 20 20 38 5 20Z M5 20H35','M20 4 37 34H3Z','M20 2V38M2 20H38M7 7 33 33M7 33 33 7M30 20a10 10 0 1 1-20 0a10 10 0 1 1 20 0','M3 11q8-7 17 0t17 0M3 20q8-7 17 0t17 0M3 29q8-7 17 0t17 0','M36 20a16 16 0 1 1-32 0a16 16 0 1 1 32 0M22 20a2 2 0 1 1-4 0a2 2 0 1 1 4 0'];
 const glyph=i=>`<svg role="img" aria-label="${labels[i]}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.7"><path d="${paths[i]}"/></svg>`;
 const btn=(id,label,state)=>`<button data-id="${id}" ${state===undefined?'':'aria-pressed="'+state+'"'}>${label}</button>`;
 const symbols=[0,1,2].map(glyph).join('');
 const css=`<style>
 :host{display:block;color:#f5ead8;font:15px/1.45 system-ui;text-align:center;--gold:#e7c58c}
 *{box-sizing:border-box}button{font:inherit;font-size:14px;cursor:pointer;background:#171919;border:1px solid #806c48;color:var(--gold);border-radius:5px;padding:9px 13px;min-height:44px}
 button:hover,button[aria-pressed=true]{background:#352c1d;border-color:#e4c487;color:#ffdfa7}
 button:focus-visible{outline:2px solid white;outline-offset:2px}
 button[data-id=check],button[data-id=use],button[data-id=next]{background:linear-gradient(120deg,#efd6a8,#c39a5c);color:#161511;font-weight:bold}
 header,nav,footer,.row,.slots{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}
 header{display:grid;grid-template-columns:1fr 1fr}
 header button{font:20px Georgia;padding:12px 4px}small{display:block;font:12px/1.5 system-ui;color:#c5bdaf;margin-top:5px}
 nav{position:sticky;top:0;background:#111412;z-index:3;justify-content:space-between;margin:10px 0;padding:6px 0;border-block:1px solid #51432f}
 b{font:600 11px system-ui;letter-spacing:1.6px;color:var(--gold);text-transform:uppercase}
 h3{font:normal clamp(22px,4vw,30px) Georgia;margin:12px 0 5px}
 p{margin:6px auto 12px;color:#d4cfc5;font-size:14px;max-width:510px}
 section{display:flex;gap:20px;align-items:center;justify-content:center;flex-wrap:wrap;margin:18px auto}
 article{background:radial-gradient(#eadbb8,#c4a878);color:#432e18;box-shadow:0 6px 16px #0006;outline:1px solid #8b714e;outline-offset:-7px;padding:22px 14px;transform:rotate(-1.5deg);width:min(235px,96%);font:17px/1.4 Georgia}
 article svg{margin:8px 5px}svg{width:37px;vertical-align:middle}
 .wheel{width:210px;height:210px;border-radius:50%;border:1px solid #b0925c;box-shadow:0 0 0 4px #181916,0 0 0 5px #715934,inset 0 0 24px #000a;background:radial-gradient(circle,#423421,#121314 69%);position:relative;display:grid;place-items:center;color:var(--gold);font:32px Georgia}
 .wheel button{position:absolute;transform:translate(-50%,-50%);border-radius:50%;width:48px;height:48px;padding:8px}
 .wheel button svg,.slots svg{width:28px}.slots span{width:42px;height:42px;border:1px solid #826742;color:var(--gold);display:grid;place-items:center}
 .slots{margin:10px}.wheel>svg{width:80%}.wheel i{position:absolute;top:0;font:15px system-ui}
 aside{background:#30281b;padding:12px;border-left:2px solid #dcb376;margin:8px auto;color:#edd6ac}aside .row{margin-top:8px}
 footer{margin-top:14px;border-top:1px solid #4f432f;padding-top:12px}
 output{display:block;color:#f4cd86;font-size:14px;margin-top:9px}
 @media(max-width:520px){header button{font-size:17px}small{font-size:11px}button{font-size:13px;padding:8px}article{padding:12px;font-size:15px}article svg{margin:3px}section{gap:16px;margin:12px auto}b{letter-spacing:1px;font-size:10px}}
 </style>`;
 function draw(focus){
 const see=!pair||!side,act=!pair||side;
 const disc=`<svg viewBox="0 0 120 120" stroke="currentColor" fill="none" style="transform:rotate(${angle}deg)"><circle cx="60" cy="60" r="52"/><path d="M60 8V112M8 60H112M60 32 88 60 60 88 32 60Z"/>${[[60,22],[98,60],[60,98],[22,60]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="8" fill="${i?'#181714':'#f3c679'}"/>`).join('')}</svg>`;
 const note=['De izquierda a derecha<br>'+symbols,'La marca rellena indica el norte.<br>↑','La ranura tiene esta forma.<br>'+glyph(1)][step];
 const wheel=step===0?'✧'+[3,1,4,0,5,2].map((i,n)=>`<button aria-label="${labels[i]}" data-id="g${i}" style="top:${50-35*Math.cos(n*Math.PI/3)}%;left:${50+35*Math.sin(n*Math.PI/3)}%">${glyph(i)}</button>`).join(''):step===1?'<i>▼</i>'+disc:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" stroke="currentColor" stroke-dasharray="2 4" fill="none"/><path d="M50 10 83 50 50 90 17 50Z M17 50H83" stroke="#b48b52" fill="#060706" stroke-dasharray="4 3"/></svg>';
 const tools=panel==='hint'?`<aside>${hint===3?'Solución':'Pista '+hint+' de 2'} · ${hints[step][hint-1]}<div class="row">${hint<3?btn('more',hint===1?'Otra pista':'Mostrar solución'):''}${btn('back','Ocultar')}</div></aside>`:
 panel==='book'?`<aside>Diario · ${see?note:'El jugador 1 tiene la lámina.'}${step>0?'<br>Secuencia resuelta.':''}${step===2?'<br>Pieza dorada recogida.':''}<br>${btn('back','Volver')}</aside>`:
 panel==='bag'?`<aside>${step===2?glyph(1)+' Pieza dorada '+(act?btn('use','Usar pieza'):'El jugador 2 puede colocarla.'):'Aún no has recogido objetos.'} ${btn('back','Volver')}</aside>`:'';
 root.innerHTML=css+(step===3?`<div style="color:#e6c382">${glyph(1)}</div><h3>Ya sabes cómo se juega</h3><p>${pair?'Habéis compartido pistas y resuelto las tres pruebas.':'Has resuelto las tres pruebas.'}</p><div class="row">${btn('other',pair?'Probar en solitario':'Probar en pareja')}${btn('reset','Repetir práctica')}${btn('exit','Cerrar')}</div>`:
 `<header>${btn('solo','En solitario<small>Todas las pistas</small>',!pair)}${btn('pair','En pareja<small>Dos perspectivas</small>',pair)}</header>
 <nav><b>0${step+1} / 03 · ${['Observar','Manipular','Combinar'][step]}</b>${btn('hint','✧ Pedir pista')}</nav>
 ${tools}<h3>${['Descifra la secuencia','Orienta el mecanismo','Encaja la última pieza'][step]}</h3>
 <p>${pair?'En la partida usáis dos pantallas. Aquí podéis alternar las vistas y contaros lo que veis.':['Pulsa los símbolos de la lámina en orden.','Gira el disco hasta alinear la marca con la flecha.','Has conseguido una pieza. Busca dónde colocarla.'][step]}</p>
 ${pair?'<div class="row">'+btn('one','Jugador 1 · Pista',!side)+btn('two','Jugador 2 · Acción',!!side)+'</div>':''}
 <section>${see?'<article>'+note+'</article>':''}${act?'<div class="wheel">'+wheel+'</div>':''}</section>
 ${!act?btn('next','Pasar al jugador 2 →'):step===0?'<div class="slots">'+[0,1,2].map(i=>'<span>'+(seq[i]===undefined?'·':glyph(seq[i]))+'</span>').join('')+'</div><div class="row">'+btn('undo','Deshacer')+btn('check','Comprobar')+'</div>':step===1?'<div class="row">'+btn('left','↶ Izquierda')+btn('right','↷ Derecha')+btn('check','Comprobar')+'</div>':'<p>Abre el inventario para colocar la pieza.</p>'}
 <output role="status">${message}</output><footer>${btn('book','Diario')}${btn('bag','Inventario · '+(step===2?1:0))}${btn('reset','Reiniciar')}</footer>`);
 root.querySelector('[data-id="'+focus+'"]')?.focus({preventScroll:true});
 }
 function start(n){step=n;side=0;seq=[];angle=90;hint=0;panel='';modal.scrollTop=0}
 root.addEventListener('click',ev=>{
 let id=ev.target.closest('button')?.dataset.id;
 if(!id)return;
 message='';
 if(id==='exit')return modal.close();
 if(id==='reset'||id==='other'){if(id==='other')pair=!pair;start(0)}
 if(id==='solo'||id==='pair'){pair=id==='pair';side=0;panel=''}
 if(['one','two','next'].includes(id)){side=id==='one'?0:1;panel='';if(side)id='two'}
 if(id==='hint'||id==='more'){hint=id==='more'?Math.min(3,hint+1):hint||1;panel='hint'}
 if(id==='bag'||id==='book')panel=id;
 if(id==='back')panel='';
 if(/^g[0-5]$/.test(id)){if(seq.length<3)seq.push(+id[1]);else message='Pulsa Deshacer para cambiar el último símbolo.'}
 if(id==='undo')seq.pop();
 if(id==='left'||id==='right')angle+=id==='left'?-90:90;
 if(id==='check'){
 if(step===0?seq.join()==='0,1,2':angle%360===0){start(step+1);id='hint'}
 else message=step===0?(seq.length<3?'Elige tres símbolos.':'Revisa el orden. Puedes deshacer los últimos símbolos.'):'La marca dorada aún no está arriba.';
 }
 if(id==='use'&&step===2&&(!pair||side)){start(3);id='other'}
 draw(id);
 if(panel&&['hint','more','book','bag'].includes(id))root.querySelector('aside').scrollIntoView({block:'center'});
 });
 draw();
}
