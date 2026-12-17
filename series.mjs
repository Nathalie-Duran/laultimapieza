import {escenaHotel} from './series-hotel.mjs';
import {mar} from './series-mar.mjs';
import {noche} from './series-sueno.mjs';
import {nilo} from './series-nilo.mjs';
// The editorial files stay outside public/. Only one desk and resolved facts cross the wire.
import {ApiError} from './auth-provider.mjs';
import s1 from './serie1.mjs';
import s2 from './serie2.mjs';
import s3 from './serie3.mjs';
import s4 from './serie4.mjs';
export const worlds=[s1,s2,s3,s4];
const codename=['valdemar','expedicion','umbravia','necropolis'];
const epilogues=[
 'Al día siguiente, en el archivo del puerto, alguien ha dejado una pila de tarjetas en blanco. La primera va a nombre de Inés. Esta vez dice «Feliz cumpleaños».',
 'Al amanecer, un tejado y una barca tienen el mismo número pintado en la puerta. El cartero entrega la mitad de las cartas a cada lado.',
 'En la cama queda el hueco tibio de dos cuerpos. Por una vez, os permitís el lujo de cerrar los ojos a la vez.',
 'Alguien ha dejado dos huellas de pulgar en la misma arcilla. Entre una y otra han pasado tres mil años. En la vitrina, por fin, se tocan.'
];
const pad=n=>String(n).padStart(2,'0');
const img=id=>id===6?'/valdemar-subasta-lotes.webp':id===8?'/valdemar-jardin-camelia.webp':id<=12?'/valdemar-art-'+pad(id)+'.webp':'/mundo-'+id+'.webp';
export const catalog=worlds.flatMap((w,i)=>w.cases.map(c=>({...c,roles:w.roles,world:w.title,worldNum:i+1,slug:codename[i],tagline:w.tagline,logline:w.logline,epilogue:w.epilogue||epilogues[i],art:img(c.id)})));
export const getCase=id=>catalog.find(c=>c.id===id);
export const shop=catalog.map(({id,title,hook,open,art,roles,world,worldNum,slug,tagline,logline})=>({id,title,hook,open,art,roles,world,worldNum,slug,tagline,logline,month:Math.ceil(id/4)}));
const cycle=(a,n)=>a.slice(n).concat(a.slice(0,n));
const range=n=>Array.from({length:n},(_,i)=>i);
const letters=['Do','Re','Mi','Fa','Sol','La','Si'],winds=['N','NE','E','SE','S','SO','O','NO'];
const paths=[[20,21,16,11,12,13,8,7,2,3,4],[0,5,6,7,12,11,16,17,18,13,14],[24,23,18,19,14,9,8,7,12,11,6],[4,3,8,7,6,11,12,17,22,21,20]];
function randomizer(n){
 return q=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return Math.floor(n/4294967296*q)};
}
function shuffled(a,r){
 const v=a.slice();
 for(let i=v.length-1;i>0;i--){const j=r(i+1);[v[i],v[j]]=[v[j],v[i]];}
 return v;
}
const instruments=[
 ['Anotaciones del registro','Lectura de los sellos','Calcador de grafito'],
 ['Maletín de latón','Cerradura de rodillos','Hoja de control'],
 ['Funda de la partitura','Teclado de marfil','Cilindro perforado'],
 ['Costura del mapa','Rosa de los vientos','Aguja imantada'],
 ['Caja de muestras','Platillo de la balanza','Pesas de contraste'],
 ['Marca de salida','Plano de cuadrantes','Papel vegetal'],
 ['Tira de contactos','Pulsador de línea','Conector de cobre'],
 ['Papel fotosensible','Visor de puntos','Filtro de luz']
];
const directions={1:'→','-1':'←',5:'↓','-5':'↑'};
const opposite={'←':'→','→':'←','↑':'↓','↓':'↑'};
function instrument(kind,tokens,seed,hard){
 const r=randomizer(seed*7919+191), count=tokens.length, idx=shuffled(range(count),r), sorted=idx.map(i=>tokens[i]);
 const pack=(type,options,answer,source,strip,task,hint,extra={},more={})=>({
   device:{type,options,count:answer.length,...extra},answer,source,strip,task,hint,more,kind
 });
 switch(kind){
 case 0:{
   // The order of the four marks is fixed by adjacent pairs, not their layout on screen.
   const pairs=shuffled(sorted.slice(1).map((x,i)=>sorted[i]+' → '+x),r);
   return pack('orden',tokens,idx,'Son fragmentos de una misma secuencia. Cada flecha enlaza dos huellas consecutivas. Lee las parejas sin separarlas.',pairs,
     'Reconstruye la cadena completa de indicios a partir de los empalmes que tiene tu pareja. Cada pieza se usa una vez.',
     'Empieza por la pieza que nunca aparece a la derecha de una flecha. Su pareja te da la siguiente.');
 }
 case 1:{
   const shift=1+r(3), values=range(count).map(()=>r(10));
   const strip=idx.map(i=>tokens[i]+' · '+values[i]);
   return pack('diales',range(10).map(String),values.map(x=>(x+shift)%10),'El registro mezcla las etiquetas. Dicta cada objeto con el número anotado a su lado. En la otra mesa están las ruedas.',strip,
     'Busca el valor de cada rueda por su nombre. El contador se quedó '+shift+(shift===1?' paso corto':' pasos corto')+'. Suma '+shift+' a cada lectura. Después del 9 viene el 0.',
     'El orden lo dan tus ruedas. Si una suma da 12, la rueda se queda en 2.',{labels:tokens});
 }
 case 2:{
   const notes=range(hard?7:5).map(()=>r(6));
   const rev=seed%2===0;
   return pack('piano',letters,(rev?notes.slice().reverse():notes).map(n=>n+1),'Cada marca es una tecla blanca, contando desde Do como primera tecla. Dicta los números tal como aparecen.',notes.map(n=>'♩ '+(n+1)),
     'Toca la frase '+(rev?'desde el final hasta el principio':'de izquierda a derecha')+'. Sube cada nota una tecla blanca. Se pueden repetir.',
     'El 1 suena como Re y el 6 como Si. '+(rev?'Empieza por la última marca.':'Empieza por la primera marca.'));
 }
 case 3:{
   const read=range(count).map(()=>r(8)), offset=seed%2?2:6;
   return pack('discos',winds,read.map(n=>(n+offset)%8),'La brújula marcaba estas orientaciones. Dicta cada lectura asociada a su objeto.',idx.map(i=>tokens[i]+' · '+winds[read[i]]),
     'Orienta cada aguja según su etiqueta. Tu plano está girado un cuarto de vuelta hacia la '+(offset===2?'derecha':'izquierda')+'. Aplica ese giro a lo que te dicten.',
     'Una vuelta completa tiene ocho pasos. Avanza dos posiciones en sentido '+(offset===2?'horario. El norte pasa a este.':'antihorario. El norte pasa a oeste.'),{labels:tokens});
 }
 case 4:{
   const weights=shuffled([2,5,11,23,47,95],r);
   const answer=shuffled(range(6),r).slice(0,hard?4:3).sort((a,b)=>a-b);
   const target=answer.reduce((s,i)=>s+weights[i],0), tare=3+r(10);
   return pack('peso',weights.map(x=>x+' g'),answer,'Tu pareja necesita dos medidas. El peso total incluye la caja vacía. La carga lleva la marca «'+sorted[0]+'».',
     ['Total '+(target+tare)+' g','Caja '+tare+' g'],'Equilibra la muestra «'+sorted[0]+'» con '+answer.length+' pesas. Descuenta el envase de la lectura que te dicten.',
     'Resta la caja al total. Toma la mayor pesa que quepa en la diferencia y repite hasta llegar a cero.',{weights});
 }
 case 5:{
   const mirror=seed%2, turn=r(4);
   const route=paths[r(4)].slice(0,hard?11:8).map(p=>{
     let x=mirror?4-p%5:p%5,y=Math.floor(p/5);
     for(let i=0;i<turn;i++)[x,y]=[4-y,x];
     return 5*y+x;
   });
   const arrows=route.slice(1).map((p,i)=>directions[p-route[i]]);
   return pack('ruta',[],route,'Es el recorrido desde «'+sorted[0]+'». Dicta un movimiento por flecha. La orientación del plano la conoce la otra persona.',hard?arrows.map(x=>opposite[x]):arrows,
     'Desde la casilla marcada, sigue la pista hasta «'+sorted.at(-1)+'». '+(hard?'Tu plano está boca abajo. Invierte cada dirección sin cambiar el orden.':'Cada flecha mueve una casilla.'),
     'La marca inicial ya está seleccionada. '+(hard?'Si oyes arriba, baja. Si oyes derecha, ve a la izquierda.':'No se permiten diagonales.'),{size:5,start:route[0]});
 }
 case 6:{
   const bits=range(hard?8:6).map(()=>r(2));bits[0]=1-bits[1];
   const invert=hard||seed%2;
   return pack('pulso',['Corto','Largo'],invert?bits.map(n=>1-n):bits.slice().reverse(),'Un punto es corto y una raya es larga. Dicta la señal de izquierda a derecha. Tu pareja conoce el protocolo de respuesta.',bits.map(n=>n?'━':'•'),
     invert?'Responde a cada golpe con el contrario. Mantén el orden.':'Repite la señal empezando por el último golpe. Conserva las duraciones.',
     invert?'Un punto pide un golpe largo, una raya pide uno corto.':'Lee de derecha a izquierda. Un punto es un golpe corto.');
 }
 case 7:{
   const n=r(count-1)+1,answer=cycle(idx,n);
   return pack('cielo',tokens,answer,'Los puntos forman un circuito cerrado. Después de la última marca vuelve la primera. Dicta el ciclo y pregunta por el punto de entrada.',sorted,
     'Empieza por «'+tokens[answer[0]]+'». Traza el circuito que te describan. Detente justo antes de repetir el punto inicial.',
     'Al llegar al final de la lista continúa con la primera marca, sin perder el sentido del recorrido.');
 }
 }
}
const atmospheres=['salon','mesa','riego','tunel','pozo','astros','camara','mesa'];
function scene(c,beat,i){
 const [title,brief,result,list]=beat, tokens=list.split('|').map(t=>t.trim());
 const offset=(c.id-1)%12, wi=c.worldNum-1;
 const r=randomizer(c.id*301+7), order=shuffled([0,1,2,3,4,5,6,7],r);
 const a=instrument(order[i],tokens,19*c.id+7*i,i>2);
 const b=instrument(order[(i+3+wi)%8],tokens,23*c.id+9*i+1,i>2);
 const desk=(self,other,p)=>{
   const [from,to,item]=instruments[other.kind];
   const start=r(2),angle=22+r(20);
   return {
     art:img(12*wi+1+(offset+([0,1,3,5,8,2,6,0][i]+(p?7:0))%12)%12),
     from:[from,start?22:76,angle],to:[to,start?75:24,58+r(19)],item,
     clue:other.source,strip:other.strip,task:self.task,device:self.device,answer:self.answer,hint:self.hint,
     negative:other.kind===7||other.kind===0,...other.more
   };
 };
 const x={title,brief,result,fx:atmospheres[(i+wi)%8],A:desk(a,b,0),B:desk(b,a,1)};
 // Individually authored chain of custody for the hotel's first two puzzles.
 if(c.id===1&&i===0){
   x.fx='verja';
   Object.assign(x.A,{art:'/ines-san-telmo.jpg',from:['Borde de la postal',80,67],to:['Sello de luto',88,55],item:'Esquina despegada',negative:true,
     clue:'Bajo el sello hay tres gaviotas. La del centro tiene tres alas. Al pie, cuatro marcas de perforadora. Dicta las figuras al archivo, en orden.',
     strip:['Ola','Ala','Ala','Sol'],task:'La rueda del pase lleva tres gaviotas. A la primera y a la última les corresponden las alas normales. Pide al archivo el valor de cada tipo de ave.',
     device:{type:'diales',labels:['Izquierda','Centro','Derecha'],options:range(10).map(String),count:3},answer:[4,7,4],
     hint:'Compara el número de alas de cada gaviota con el registro del puerto. Las dos de los extremos tienen el mismo valor.'});
   Object.assign(x.B,{art:'/valdemar-art-12.webp',from:['Fichero de personal',22,46],to:['Perforadora',76,70],item:'Pase sin perforar',negative:false,
     clue:'El registro da el valor de cada ave según sus alas. Pregunta qué gaviotas hay bajo el sello y lee su equivalencia.',
     strip:['1 ala = 9','2 alas = 4','3 alas = 7'],task:'El sello del hotel tiene cuatro dibujos. Perfora sus equivalentes en este orden de lectura, de izquierda a derecha. La ola es un golpe largo, el ala uno corto y el sol uno largo.',
     device:{type:'pulso',options:['Corto','Largo'],count:4},answer:[1,0,0,1],hint:'Pregunta por el primer dibujo, después por los dos centrales y al final por el último. Las repeticiones cuentan.'});
 }
 if(c.id===1&&i===1){
   Object.assign(x.A,{art:img(1),from:['Hoja del pase',23,68],to:['Verja de servicio',52,69],item:'Pase de temporada',negative:false,clue:'El pase de lavandería lleva una marca en cada giro. Las marcas se leen del patio a la salida. Transmítelas al archivo.',strip:['Pila','Sábanas','Jabón','Patio'],
     task:'Sigue el recorrido del archivo. Cada tramo del plano empieza en el último punto del anterior. Partes de A5.',device:{type:'ruta',size:5,start:20,count:9,options:[]},answer:[20,15,10,11,12,7,8,9,4],hint:'Pide primero la ruta hasta el pozo y después la del pozo a la salida. No vuelvas a marcar la salida de un tramo.'});
   Object.assign(x.B,{art:img(9),from:['Folio de lavandería',27,31],to:['Plano doblado',72,68],item:'Calco de la verja',negative:true,clue:'Une el patio con el pozo y después el pozo con la verja. El calco está del revés. Cambia izquierda por derecha al dar las indicaciones.',strip:['Patio → pozo · ↑↑←←','Pozo → verja · ↑←←↑'],
     task:'Ordena el recorrido de vuelta. Las cuatro marcas del pase se leen al revés para regresar desde la verja.',device:{type:'orden',options:['Sábanas','Pila','Patio','Jabón'],count:4},answer:[2,3,0,1],hint:'La primera marca que te dicten será la última en tu recorrido.'});
 }
 if(c.id<=4)return escenaHotel(x,c.id,i);
 if(wi===1)return mar(x,c.id,i);
 if(wi===2)return noche(x,c.id,i);
 if(wi===3)return nilo(x,c.id,i);
 return x;
}
const plays=new Map();
export function getStages(id,preview=false){
 if(!Number.isInteger(id)||!getCase(id))throw new ApiError(400,'Este caso no existe.');
 if(!plays.has(id))plays.set(id,getCase(id).beats.map((b,i)=>scene(getCase(id),b,i)));
 return preview?plays.get(id).slice(0,2):plays.get(id).slice(2);
}
export function inicio(preview=false,id=1){
 getStages(id,preview);
 return {version:4,id,preview:preview===true,current:1,completed:false,revision:0,items:[],flags:[],missions:[],panels:[],votes:{}};
}
const script=s=>getStages(s.id,s.preview);
const end=s=>{
 const c=getCase(s.id);
 if(s.preview)return {title:c.beats[2][0],text:c.beats[2][1],last:'Habéis resuelto el prólogo. El caso completo continúa a partir de este hallazgo.'};
 const n=s.votes.A===s.votes.B?Number(s.votes.A):2;
 return {title:n===2?'Dos caminos':c.dilemma[n],text:c.endings[n],last:s.id%12===0?'El epílogo se abre al cerrar los doce casos de este mundo.':'A continuación · '+getCase(s.id+1).title};
};
function spoken(d){
 return d.answer.map((v,i)=>d.device.type==='ruta'?String.fromCharCode(65+v%d.device.size)+(1+Math.floor(v/d.device.size)):
   (d.device.labels?d.device.labels[i]+' ':'')+d.device.options[v]).join(' · ');
}
export function ayuda(s,role,tier){
 const step=script(s)[s.current-1];
 return (role==='solo'?['A','B']:[role]).map(r=>{
  const d=step[r];
  return (role==='solo'?r+' · ':'')+(tier==='solution'?spoken(d):tier==='second'?d.hint:'Recoge «'+d.item+'» en '+d.from[0]+' y úsalo en '+d.to[0]+'. Cruza la pista con la de tu pareja.');
 }).join(' / ');
}
export function vista(s,role){
 const all=script(s),step=all[s.current-1],c=getCase(s.id);
 const state={version:4,id:s.id,roles:c.roles,world:c.world,title:c.title,open:c.open,preview:s.preview,role,current:s.current,total:all.length,revision:s.revision,missions:[],
   history:all.slice(0,s.completed?all.length:s.current-1).map(x=>({title:x.title,result:x.result})),stage:null,ending:null};
 if(s.completed)return {...state,ending:end(s)};
 const desks={};
 for(const r of role==='solo'?['A','B']:[role]){
   const {answer,hint,...publicData}=step[r];
   desks[r]={...publicData,...(s.preview?{hint}:{})};
 }
 const vote=!s.preview&&s.current===all.length;
 const recap=!s.preview&&s.current===1?c.beats.slice(0,2).map(b=>b[2]).join(' ')+' ':'';
 state.stage={title:step.title,brief:recap+step.brief,fx:step.fx,desks,ready:[...s.panels],vote,dilemma:vote?c.dilemma:null,parcel:false};
 return state;
}
export function jugar(s,role,input){
 const {world,stage,answers}=input;
 if(!['A','B'].includes(world)||role!=='solo'&&role!==world)throw new ApiError(403,'Esa mesa corresponde a tu pareja.');
 if(stage!==s.current||s.completed||s.panels.includes(world))return {changed:false,correct:false,message:'Esa acción ya está registrada.'};
 const tray=answers?.tray;
 if(!Array.isArray(tray)||tray.length>25||!tray.every(v=>Number.isSafeInteger(v)&&v>=0&&v<25))throw new ApiError(400,'Revisa el mando y vuelve a intentarlo.');
 const all=script(s), expected=all[stage-1][world].answer;
 const trialAnswer={world,tray};
 if(tray.length!==expected.length||!expected.every((v,i)=>v===tray[i])){
  return {changed:false,correct:false,adjudicated:true,trialAnswer,message:'Algo no encaja. Comprobad el orden y las indicaciones de la otra pantalla.'};
 }
 if(!s.preview&&stage===all.length){
  if(typeof answers.air!=='boolean')throw new ApiError(400,'Elige qué hacer antes de confirmar.');
  s.votes[world]=answers.air;
 }
 s.panels.push(world);s.revision++;
 if(s.panels.length===1)return {changed:true,correct:true,message:'Tu parte está lista. Ayuda a completar la otra mesa.'};
 s.panels=[];
 if(s.current===all.length)s.completed=true;
 else s.current++;
 return {changed:true,correct:true,trialAnswer,completed:s.completed,stageCompleted:stage,message:all[stage-1].result};
}
