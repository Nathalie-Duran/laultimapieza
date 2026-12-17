import {ApiError} from './auth-provider.mjs';
import {pilot, pilotScenes} from './piloto.mjs';
import club from './atlas1.mjs';
import oficina from './atlas2.mjs';
import curva from './atlas3.mjs';
import monzon from './atlas4.mjs';

// Keep the pilot's original world, cast, stages, hints and saved-game format.
export const editionFor = id => Number(id) === 1 ? 4 : 5;
export const worlds = [{...club,cases:[pilot,...club.cases]},oficina,curva,monzon];
const codename=['valdemar','expedicion','umbravia','necropolis'];
export const catalog = worlds.flatMap((w,i)=>w.cases.map(c=>c.id===1?pilot:{
  ...c,roles:w.roles,world:w.title,worldNum:i+1,slug:codename[i],tagline:w.tagline,
  logline:w.logline,epilogue:w.epilogue,art:'/escena-'+c.id+'.jpg'
}));
export const getCase=id=>catalog.find(c=>c.id===id);
// Only the jacket copy and art are part of the public catalogue.
export const shop=catalog.map(({id,title,hook,open,art,roles,world,worldNum,slug,tagline,logline})=>({id,title,hook,open,art,roles,world,worldNum,slug,tagline,logline,month:Math.ceil(id/4)}));
const tools={
 orden:['Papel de calco','Busca qué debe ocurrir antes o después de cada hecho. Si hay dos posiciones posibles, deja esa pieza para el final.'],
 seleccion:['Visor de bolsillo','Tacha primero lo que contradice una condición. Conserva solo las piezas que cumplan todas las demás. El orden es libre.'],
 diales:['Lupa graduada','Lee los nombres de las ruedas en voz alta. Resuelve cada cifra por separado y conserva los ceros iniciales.'],
 discos:['Plantilla de giro','Gira de una muesca en una. Un cuarto de vuelta abarca dos muescas. Un reflejo cambia de lado, un giro cambia de orientación.'],
 piano:['Diapasón','Usa las teclas blancas en orden ascendente de Do a Si. Ensaya la frase por grupos y fíjate en las repeticiones.'],
 pulso:['Lámina perforada','Distingue los golpes cortos de los largos. Acuerda con tu pareja cómo separar los grupos y repítelos despacio.'],
 ruta:['Papel vegetal','A–E son las columnas de izquierda a derecha. Las filas van de 1 a 5 desde arriba. Parte del punto que ya está marcado.'],
 peso:['Balanza de mano','Descuenta cualquier tara. Prueba primero con la pesa mayor que no supere el objetivo. Si no cuadra, retírala y prueba con la siguiente.'],
 cielo:['Máscara de puntos','Localiza el primer punto con tu pareja. Sigue el orden de las señales sin pulsar ninguna dos veces.']
};
const settings={
 diales: Array.from({length:10},(_,i)=>String(i)),
 discos: ['N','NE','E','SE','S','SO','O','NO'],
 pulso:['Corto','Largo'], piano:['Do','Re','Mi','Fa','Sol','La','Si'],ruta:[]
};
function puzzle([type,object,clue,task,list,key]){
 const answer=Array.isArray(key)?[...key]:Array.from(String(key),Number);
 const parts=list?list.split('|').map(s=>s.trim()):[];
 const device={type,options:settings[type]||parts,count:answer.length};
 if(type==='ruta')Object.assign(device,{size:5,start:answer[0]});
 if(type==='peso'){
   device.weights=parts.map(parseFloat);
   device.quantity=!/(?:\bgramos?\b|\d\s*g\b|\bg\s+de\b)/i.test(clue+' '+task+' '+list);
   device.options=device.weights.map(w=>String(w)+(device.quantity?'':' g'));
 }
 if(type==='diales'||type==='discos')device.labels=parts;
 return {object,clue,task,device,answer,hint:device.quantity?'Averigua el total y descuenta lo ya pagado o retirado. Cada ficha puede usarse una sola vez.':tools[type][1]};
}
const points=[[23,54,76,33],[67,34,32,68],[30,40,77,64],[77,65,21,35],[35,66,68,31],[75,39,23,49],[26,33,65,66],[66,62,24,36]];
const sounds=['salon','mesa','riego','tunel','pozo','astros','camara','mesa'];
function scene(c,[title,brief,result,a,b],i){
 const desk=(self,other,p)=>{
   const [x,y,u,v]=points[(i+4*p)%8],medium=other.device.type;
   return {
     art:i===0||i===4||i===7?'/escena-'+(49+3*(c.worldNum-1)+p)+'.jpg':
       (i+p)%2?c.art:'/escena-'+(51+3*(c.worldNum-1))+'.jpg',
     from:[other.object,x,y],to:[self.object,u,v],item:other.device.quantity?'Fichas de recuento':tools[medium][0],medium,
     clue:other.clue,strip:[],task:self.task,device:self.device,answer:self.answer,hint:self.hint,
     negative:c.worldNum!==4&&['cielo','orden','seleccion'].includes(medium)
   };
 };
 const A=puzzle(a),B=puzzle(b);
 return {title,brief,result,fx:sounds[i],A:desk(A,B,0),B:desk(B,A,1)};
}
// A returning object belongs in its particular scene. Preserve the discovery
// for after both players solve the puzzle, even if several objects return.
const returnsAt={
 2:[1,'Compara los tornillos con el reflejo del cristal de la calle.'],
 3:[1,'¿A quién le corresponde reclamar el premio de la mesa azul?'],
 4:[3,'Escucha el silencio entre las palabras. ¿Reconoces un ruido del estreno?'],
 5:[5,'Localiza en la partitura el momento de repetir la última frase.'],
 6:[1,'Vuelve al bolsillo que nadie registró. ¿Por qué había uno de más?'],
 7:[3,'Cuenta las fundas y los dedos por separado.'],
 8:[1,'Alinea los palcos en miniatura. Comparad qué se ve desde cada uno.'],
 9:[3,'Compara la fecha de contratación de los figurantes con la del robo.'],
 10:[5,'¿Qué señal debería conservar el cesto original?'],
 11:[4,'Usad el reflejo para enlazar las dos imágenes del mismo instante.'],
 13:[1,'Prueba la muesca en el cierre de la caja de fichar.'],
 14:[1,'¿Qué marca de la imprenta queda al leerlo al revés?'],
 15:[1,'Dirige el chorro sin mojar el engranaje abierto.'],
 16:[5,'Examina el canto de la medalla. ¿Tiene una junta?'],
 17:[1,'Junta los dos bordes para cortar papel con copia.'],
 18:[1,'Comparad el trazo de la cola con la marca del precinto.'],
 19:[1,'Mira detrás del aislamiento sin desmontar el depósito.'],
 20:[1,'¿Se permite cambiar las reglas con el ejercicio en marcha?'],
 21:[2,'Deja salir una sola gota. No apartes la vista mientras el contador gira.'],
 22:[3,'¿Quién tiene derecho a confirmar la entrega?'],
 23:[6,'Prueba la puerta de la cabina. Os quedó algo pendiente.'],
 25:[2,'Prueba a pedir una señal que no se pueda haber grabado.'],
 26:[1,'Compara el corte en zigzag con el borde del descarte.'],
 27:[1,'Dale la vuelta y mide la marca que dejó el envoltorio.'],
 28:[1,'La esquina te indica en qué sentido entra la tarjeta.'],
 29:[1,'Fíjate en lo que le falta al manillar.'],
 30:[1,'Presiona el margen sin mojar el papel.'],
 31:[1,'Superpón la suela a cada una de las huellas.'],
 32:[1,'Busca las iniciales del mango en los objetos de Nela.'],
 33:[3,'Utiliza su ángulo como soporte de la prensa.'],
 34:[4,'Recordad las dos notas que habíais convenido con Lino.'],
 35:[3,'Compara al tacto la muesca de entrada y la de salida.'],
 37:[1,'Busca el mismo pez en las cajas de la remesa.'],
 38:[1,'¿En qué sentido permitía girar la antigua cerradura?'],
 39:[1,'Cuenta las puntas al final de cada surco.'],
 40:[3,'Leed por separado qué demuestra el pago y qué exige la unanimidad.'],
 41:[1,'El margen conserva una contraseña de las guardias de Aya.'],
 42:[5,'Mira con cuidado los bordes de la firma.'],
 43:[3,'Busca la página que falta en el libro de caja.'],
 44:[1,'Recupera las dos enfilaciones anteriores al cambio de luces.'],
 45:[1,'Lee el parte de carpintería y fecha el cambio de la cerradura.'],
 46:[1,'¿A quién beneficia que el barco no llegue?'],
 47:[1,'Compara las fechas de los dos ejemplares del acta.']
};
const plays=new Map([[1,pilotScenes]]);
export function getStages(id,preview=false){
 if(!Number.isInteger(id)||!getCase(id))throw new ApiError(400,'Este caso no existe.');
 if(!plays.has(id))plays.set(id,getCase(id).beats.map((b,i)=>scene(getCase(id),b,i)));
 return preview?plays.get(id).slice(0,2):plays.get(id).slice(2);
}
export function inicio(preview=false,id=1){
 getStages(id,preview);
 return {version:editionFor(id),id,preview:preview===true,current:1,completed:false,revision:0,items:[],flags:[],missions:[],panels:[],votes:{},...(id>1&&!preview?{disclosed:{}}:{})};
}
const script=s=>getStages(s.id,s.preview);
const withSecrets=s=>s.id>1&&!s.preview;
const secret=(c,r)=>c.secret[r==='A'?0:1];
function received(s,c,role){
 const from=role==='solo'?['A','B']:[role==='A'?'B':'A'];
 return from.filter(r=>s.disclosed?.[r]).map(r=>c.roles[r==='A'?0:1]+' · '+secret(c,r)).join(' ');
}
function bond(s){
 const {A,B}=s.disclosed||{};
 if(!A&&!B)return s.completed?'Al despediros, ambos empezáis a decir «Hay algo que…». Ninguno acaba la frase.':'Os queda algo por contar.';
 if(!A||!B)return s.completed?'«Ahora te toca a ti». La respuesta se queda en el aire.':'Una confidencia. El otro aún guarda silencio.';
 if(Math.max(A,B)<=2)return s.completed?'«Gracias por contármelo antes de que tuviéramos que elegir».':'Os habéis confiado lo más difícil al empezar.';
 if(Math.max(A,B)===6)return s.completed?'«Espera… ¿lo sabías cuando tomamos la decisión?»':'Hay algo que debéis hablar antes de cerrar el caso.';
 return A===B?'Lo habéis dicho a la vez. Por fin.':'«Me habría gustado saberlo antes. Gracias por decírmelo».';
}
function end(s,role){
 const c=getCase(s.id);
 if(s.preview)return {title:c.beats[2][0],text:c.beats[2][1],last:'Habéis resuelto el prólogo. El caso completo continúa a partir de este hallazgo.'};
 const n=s.votes.A===s.votes.B?Number(s.votes.A):2;
 return {title:n===2?'Dos caminos':c.dilemma[n],text:c.endings[n],last:s.id%12===0?'El epílogo se abre al cerrar los doce casos de este mundo.':'A continuación · '+getCase(s.id+1).title,
   ...(withSecrets(s)?{received:received(s,c,role),bond:bond(s)}:{})};
}
function spoken(d){
 return d.answer.map((v,i)=>d.device.type==='ruta'?String.fromCharCode(65+v%d.device.size)+(1+Math.floor(v/d.device.size)):
   (d.device.labels?d.device.labels[i]+' ':'')+d.device.options[v]).join(' · ');
}
export function ayuda(s,role,tier){
 const step=script(s)[s.current-1];
 return (role==='solo'?['A','B']:[role]).map(r=>{
  const d=step[r];
  return (role==='solo'?r+' · ':'')+(tier==='solution'?spoken(d):tier==='second'?d.hint:s.id!==1?'Examina «'+d.from[0]+'» con «'+d.item+'» para encontrar la pista de tu pareja. Pídele la suya y manipula «'+d.to[0]+'».':'Recoge «'+d.item+'» en '+d.from[0]+' y úsalo en '+d.to[0]+'. Cruza la pista con la de tu pareja.');
 }).join(' / ');
}
export function vista(s,role){
 const all=script(s),step=all[s.current-1],c=getCase(s.id);
 const state={version:editionFor(s.id),id:s.id,roles:c.roles,world:c.world,title:c.title,open:c.open,preview:s.preview,role,current:s.current,total:all.length,revision:s.revision,missions:[],
   history:all.slice(0,s.completed?all.length:s.current-1).map(x=>({title:x.title,result:x.result})),stage:null,ending:null};
 if(s.completed)return {...state,ending:end(s,role)};
 const desks={};
 for(const r of role==='solo'?['A','B']:[role]){
   const {answer,hint,...publicData}=step[r];
   desks[r]={...publicData,...(s.preview?{hint}:{})};
   if(withSecrets(s))Object.assign(desks[r],{
     secret:secret(c,r),sharedAt:s.disclosed?.[r]||0,received:received(s,c,r)
   });
 }
 const vote=!s.preview&&s.current===all.length;
 const recap=!s.preview&&s.current===1?c.beats.slice(0,2).map(b=>b[2]).join(' ')+' ':'';
 state.stage={title:step.title,brief:recap+step.brief,fx:step.fx,desks,ready:[...s.panels],vote,dilemma:vote?c.dilemma:null,parcel:false};
 if(withSecrets(s)){
   state.stage.bond=bond(s);
   if(vote)state.stage.souvenir=c.keepsake[0];
   state.stage.relics=catalog.filter(x=>x.keepsake?.[1]===c.id&&returnsAt[x.id][0]===s.current)
     .map(x=>({item:x.keepsake[0],origin:x.title,use:returnsAt[x.id][1]}));
 }
 return state;
}
export function jugar(s,role,input){
 const {world,stage,answers}=input;
 if(!['A','B'].includes(world)||role!=='solo'&&role!==world)throw new ApiError(403,'Esa mesa corresponde a tu pareja.');
 if(stage!==s.current||s.completed||s.panels.includes(world))return {changed:false,correct:false,message:'Esa acción ya está registrada.'};
 const tray=answers?.tray;
 if(!Array.isArray(tray)||tray.length>25||!tray.every(v=>Number.isSafeInteger(v)&&v>=0&&v<25))throw new ApiError(400,'Revisa el mando y vuelve a intentarlo.');
 const all=script(s), expected=all[stage-1][world].answer;
 const unordered=['seleccion','peso'].includes(all[stage-1][world].device.type);
 const attempt=unordered?[...tray].sort((a,b)=>a-b):tray;
 const trialAnswer={world,tray:attempt};
 if(tray.length!==expected.length||!expected.every((v,i)=>v===attempt[i])){
  return {changed:false,correct:false,adjudicated:true,trialAnswer,message:'Algo no encaja. Comprobad el orden y las indicaciones de la otra pantalla.'};
 }
 if(!s.preview&&stage===all.length){
  if(typeof answers.air!=='boolean')throw new ApiError(400,'Elige qué hacer antes de confirmar.');
  s.votes[world]=answers.air;
 }
 // A failed attempt or a duplicate must never publish a confidence.
 if(withSecrets(s)&&answers.share===true){
    s.disclosed||={};
    s.disclosed[world]??=stage;
 }
 s.panels.push(world);s.revision++;
 if(s.panels.length===1)return {changed:true,correct:true,message:'Tu parte está lista. Ayuda a completar la otra mesa.'};
 s.panels=[];
 if(s.current===all.length)s.completed=true;
 else s.current++;
 return {changed:true,correct:true,trialAnswer,completed:s.completed,stageCompleted:stage,message:all[stage-1].result};
}

