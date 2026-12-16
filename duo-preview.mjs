// Public two-screen investigations. Only the current private view crosses the wire.
import {randomBytes,randomInt,createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {inicio,vista,jugar,prologo} from './dos-mundos.mjs';
import {ApiError} from './auth-provider.mjs';
const storyContext={};
for(const file of ['historias','reglas'])runInNewContext(readFileSync(new URL('./web/prologos/'+file+'.js', import.meta.url),'utf8'),storyContext);
const games=storyContext.Prologos, rules=storyContext.Pruebas;
const radio={
 id:87,name:'La cinta 87',art:'/cinta87-mesa.webp',
 intro:'Faltan minutos para la última emisión. Identificad la bobina original antes de que el tren abandone la estación.',
 steps:[
 {a:['Cabina de escucha','Guarda silencio tras el tercer tono. El soplo señala dónde empieza la toma. Cuéntale a Archivo el ritmo que oyes.', '¿Qué precinto lleva una grabación original?', ['Circular','Triangular','Cuadrado'],1,'/c87-magnetofono.webp'],
  b:['Archivo','Parte de cierre. Las copias de escucha salieron con precinto circular. Las tomas originales del andén llevan precinto triangular.', 'Anota la señal de la cabina.', ['Corto · largo · largo','Largo · corto · corto','Corto · corto · largo'],2,'/c87-registro.webp'],
  result:'Coinciden el ritmo de arranque y el precinto de un original. Falta encontrar la caja.'},
 {a:['Mesa de luz','El acetato tiene una raya fina junto al margen de lectura. Solo encaja sobre la franja negra. Ignora los agujeros de archivado.', '¿Hacia dónde desplazas el acetato?', ['Arriba','A la derecha','A la izquierda'],2,'/c87-acetato.webp'],
  b:['Fichero de traslados','La hoja tiene una franja negra en el borde izquierdo. Los agujeros están en el derecho. En la parte de arriba hay números escritos a mano.', '¿Qué marca de la hoja debe coincidir con la raya del acetato?', ['La franja negra','Los números','Las perforaciones'],0,'/c87-fichero.webp'],
  result:'Al superponer las hojas desaparece la tinta del turno anterior. Cada puesto puede leer una columna distinta.'},
 {a:['Registro de tonos','A4 y C2 empiezan con dos tonos cortos y uno largo. B6 empieza con uno corto y dos largos. El piloto sonaba corto, corto, largo.', 'Con la columna de Archivo, ¿qué caja debes abrir?', ['B6','A4','C2'],2,'/c87-magnetofono.webp'],
  b:['Registro de precintos','A4 lleva círculo. B6 y C2 llevan triángulo. Solo un triángulo puede ser original.', 'Entre las cajas con triángulo, ¿cuál descarta la señal que oyen en cabina?', ['B6','C2'],0,'/c87-registro.webp'],
  result:'Dentro de C2 aparece la cinta de la jefa de andén. Antes de su despedida hay un silencio de siete segundos.'},
 {a:['Cabina de escucha','En la pausa se cuela una segunda voz. «Deja que el último viajero salga antes de cerrar». Después se oye un silbato.', '¿Dónde estaba el otro micrófono cuando grabaron esa frase?', ['En la taquilla','En el andén','En el estudio'],1,'/c87-magnetofono.webp'],
  b:['Cuaderno de guardia','Solo quedó conectado un segundo micrófono, el del andén. En cabina se anotaban los sonidos, pero la casilla siguiente a la última frase está en blanco.', '¿Qué ruido quedó grabado justo después de la voz?', ['Un reloj','Una puerta','Un silbato'],2,'/c87-registro.webp'],
  result:'La despedida no se grabó en un estudio vacío. Alguien seguía esperando al último pasajero.'}
 ],
 end:'Al rebobinar descubrís un billete dentro de la funda. Tiene un destino escrito a lápiz. Valdemar.'
};
const mansion={
 id:1,name:'La novia de Valdemar',art:'/novia-valdemar.jpg',steps:prologo,
 intro:'Hace 27 años, Vera desapareció durante su boda. Hoy vais a reconstruir la última noche en directo. Una pantalla sigue el rodaje. La otra recibe una llamada de la novia.'
};
const gameOf=id=>id===1?mansion:id===87?radio:games.find(g=>g.id===id);
const digest=s=>createHash('sha256').update(s).digest('hex');
const problem=(status,message)=>{throw Object.assign(new Error(message),{duoStatus:status})};
const invalid=()=>problem(400,'Revisa el código o la acción.');
const missing=()=>problem(404,'Esa sala no está disponible. Comprueba el código o crea otra sala.');
const next=(room,game)=>{
 room.picks={};room.errors=0;room.phase=game.id===87?'radio':'search';
 room.order=(game.spots||[]).map((_,i)=>i);
 for(let i=room.order.length-1;i>0;i--){const j=randomInt(i+1);[room.order[i],room.order[j]]=[room.order[j],room.order[i]];}
};
function view(room,role){
 const game=gameOf(room.id), level=room.level, step=game.steps[level];
 const shared={code:room.code,id:game.id,title:game.name,role,revision:room.revision,expires:room.expires,level,total:game.steps.length};
 if(!room.b)return {...shared,phase:'wait',intro:game.intro,art:game.art};
 if(game===mansion){
  const personal=vista(room.mansion,role.toUpperCase());
  return {...shared,phase:personal.ending?'end':'mansion',level:personal.ending?shared.total:personal.current-1,mansion:personal};
 }
 const history=game.steps.slice(0,level).map(s=>s.result);
 if(!step)return {...shared,phase:'end',history,end:game.end,art:game.id===87?'/c87-caja-bobina.webp':game.art};
 const state={...shared,phase:room.phase,history,errors:room.errors,chosen:room.picks[role]??null,partnerReady:room.picks[role==='a'?'b':'a']!=null};
 if(game.id===87){
  const [desk,fragment,task,options,,art]=step[role];
  return {...state,desk,fragment,task,options,art,audio:level===0&&role==='a'};
 }
 const archive=(level%2===0)===(role==='a');
 if(room.phase==='puzzle'){
  const p=step.puzzle;
  if(archive)return {...state,desk:'Cuaderno de pistas',task:'Explica la regla a tu pareja. Solo su pantalla tiene los mandos.',rule:p.q,grid:p.grid,hint:step.hint,fragments:room.order.map(i=>game.spots[i][3])};
  return {...state,desk:'Mesa de trabajo',task:step.verb,type:p.type,options:p.options,labels:p.labels,weights:p.weights,width:p.grid?.length,start:p.grid?.join('').indexOf('S')};
 }
 if(archive)return {...state,...(state.chosen==null?{}:{annotation:game.spots[room.order[state.chosen]][0]}),desk:'Archivo',task:'Pregunta qué acción tiene tu pareja. Busca el fragmento que la explica y descríbele el lugar.',fragments:room.order.map(i=>game.spots[i][3]),hint:step.hint};
 return {...state,desk:'Escenario',task:step.verb,art:game.art,spots:game.spots.map(s=>s.slice(0,3)),items:rules.bag(game,level),intro:game.intro};
}
function solveMansion(room,input,role){
 if(!room.b)return;
 if(input.op!=='solve'||!Number.isSafeInteger(input.stage)||!Number.isSafeInteger(input.revision)||
    input.revision<1||input.revision>room.revision||!['A','B'].includes(input.world))invalid();
 const world=role.toUpperCase();
 if(input.world!==world)problem(403,'Esa acción corresponde a la otra pantalla.');
 // The room lock serializes submissions. Each player may use the revision they
 // saw before their partner acted, but never replay a move or skip a scene.
 if(input.stage!==room.mansion.current||room.mansion.completed||input.revision<=room.last[role])return;
 let result;
 try{
  result=jugar(room.mansion,world,{op:'solve',stage:input.stage,world,answers:input.answers});
 }catch(error){
  if(error instanceof ApiError)problem(error.status,error.message);
  throw error;
 }
 if(result.changed){
  room.last[role]=room.revision;
  room.revision++;
 }
 const {changed,correct,message,completed}=result;
 return {changed,correct,message,completed};
}
function act(room,input,role){
 const game=gameOf(room.id),step=game.steps[room.level];
 const simultaneous=input.op==='mark'&&input.revision===room.revision-1&&room.picks[role]==null&&room.picks[role==='a'?'b':'a']!=null;
 if(!step||!room.b||(!simultaneous&&input.revision!==room.revision))return;
 const archive=(room.level%2===0)===(role==='a');
 const advance=()=>{room.level++;next(room,game)};
 if(room.phase==='puzzle'){
  if(archive||input.op!=='solve')invalid();
  const p=step.puzzle, a=input.answer;
  if(!Array.isArray(a)||a.length>80||!a.every(x=>Number.isSafeInteger(x)&&x>=0))invalid();
  let ok;
  if(p.type==='route'){
   let route=rules.empty(p);
   ok=a[0]===route[0] && a.slice(1).every(i=>{
    if(i>=p.grid.length**2)return false;
    const after=rules.move(p,route,i);if(after.length!==route.length+1)return false;
    route=after;return true;
   })&&rules.solved(p,route);
  }else{
   if(a.some(i=>i>=p.options.length)||p.type!=='dial'&&new Set(a).size!==a.length)invalid();
   ok=rules.solved(p,a);
  }
  if(ok)advance();else room.errors++;
 }else{
  if(input.op!=='mark'||!Number.isInteger(input.index))invalid();
  let choice=input.index;
  if(game.id===87){
   if(choice<0||choice>=step[role][3].length)invalid();
  }else{
   if(choice<0||choice>=game.spots.length)invalid();
   if(!archive&&((step.use||'')!==(input.item||''))){problem(422,step.use?'Selecciona el objeto que necesitas en el inventario.':'Prueba sin objeto esta vez.');}
  }
  if(room.picks[role]!=null)return;
  room.picks[role]=choice;
  const {a,b}=room.picks;
  if(a!=null&&b!=null){
   const ok=game.id===87?a===step.a[4]&&b===step.b[4]:
      room.order[room.level%2?b:a]===step.at&&(room.level%2?a:b)===step.at;
   room.picks={};
   if(!ok)room.errors++;
   else if(step.puzzle){room.phase='puzzle';room.errors=0;}
   else advance();
  }
 }
 room.revision++;
}
export const duoSchema=`CREATE TABLE IF NOT EXISTS lup_sample_rooms (
 code CHAR(10) CHARACTER SET ascii PRIMARY KEY, expires BIGINT NOT NULL,
 state_json TEXT NOT NULL, INDEX lup_sample_expiry (expires)) ENGINE=InnoDB`;
export function duoStore(query){
 return {
  async readDuo(code,lock){
   const [entry]=await query('SELECT state_json FROM lup_sample_rooms WHERE code=?'+(lock?' FOR UPDATE':''),[code]);
   return entry?JSON.parse(entry.state_json):null;
  },
  async writeDuo(room,fresh){
   if(fresh){
    await query('DELETE FROM lup_sample_rooms WHERE expires<? LIMIT 32',[Date.now()]);
    await query('INSERT INTO lup_sample_rooms (code,expires,state_json) VALUES (?,?,?)',[room.code,room.expires,JSON.stringify(room)]);
   }else await query('UPDATE lup_sample_rooms SET state_json=? WHERE code=?',[JSON.stringify(room),room.code]);
  }
 };
}
export function localDuoStore(){
 const rooms=new Map();
 let tail=Promise.resolve();
 return callback=>{
  const result=tail.then(()=>callback({readDuo:async code=>structuredClone(rooms.get(code)),writeDuo:async room=>{
   if(rooms.size>=2000)for(const [id,r] of rooms)if(r.expires<Date.now())rooms.delete(id);
   if(rooms.size>=2000&&!rooms.has(room.code))problem(429,'Inténtalo más tarde.');
   rooms.set(room.code,structuredClone(room));
  }}));
  tail=result.catch(()=>{});return result;
 };
}
export function makeDuo(withStore){
 let resets=0,count=0;
 return async input=>{
  if(!input||typeof input.key!=='string'||!/^[a-f0-9]{48}$/.test(input.key))invalid();
  const hash=digest(input.key),now=Date.now();
  if(input.op==='create'){
   if(!gameOf(input.id))invalid();
   if(now>resets){count=0;resets=now+60000;}
   if(++count>120)problem(429,'Hay muchas salas nuevas. Vuelve en un minuto.');
   const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
   const code=Array.from(randomBytes(10),b=>alphabet[b%32]).join('');
   const room={code,id:input.id,a:hash,b:null,revision:0,expires:now+21600000,level:0};
   if(room.id===1){room.mansion=inicio(true);room.last={a:0,b:0};}
   else next(room,gameOf(room.id));
   await withStore(store=>store.writeDuo(room,true));return view(room,'a');
  }
  if(typeof input.code!=='string'||!/^[A-Z2-9]{10}$/.test(input.code)||!['join','sync','mark','solve'].includes(input.op))invalid();
  return withStore(async store=>{
   const room=await store.readDuo(input.code,input.op!=='sync');
   if(!room||now>=room.expires||room.id===1&&room.mansion?.version!==3)missing();
   const before=room.revision;
   if(input.op==='join'&&!room.b&&room.a!==hash){room.b=hash;room.revision++;}
   const role=room.a===hash?'a':room.b===hash?'b':null;
   if(!role){if(input.op==='join')problem(409,'Ya hay dos personas en esta sala.');missing();}
   let outcome;
   if(input.op==='mark'||input.op==='solve'){
    if(room.id===1)outcome=solveMansion(room,input,role);
    else act(room,input,role);
   }
   if(room.revision!==before)await store.writeDuo(room,false);
   return {...view(room,role),...outcome};
  });
 };
}
