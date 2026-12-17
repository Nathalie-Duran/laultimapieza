import {fotos,notasDeCopia,visibleScene} from './indicios.js';
import {at,nights,escape as e,ending,pad} from './aventura.js';
import {ficha} from './sesiones.js';

// Each line belongs to the joint reveal of one puzzle, in narrative order.
// Initials here are internal keys. The UI only receives names already introduced.
const names={C:'Clara Valdés',V:'Vera',M:'Marcos',G:'Gabriel',A:'Alicia',E:'Elena',B:'Beatriz',I:'Irene Costa',R:'La mujer de rojo',D:'Inspector Andrade',J:'Julián',L:'Lucía',H:'Alba',S:'Isabel',F:'Inés',N:'Nicolás'};
const initial=[
 ['C','Restauradora de fotografías en Barcelona. Ha recibido una postal sin remitente.'],
 ['V','Hermana de Clara. Desapareció en San Elías hace 27 años, cuando tenía once.'],
 ['M','Amigo de infancia de Clara. Investiga desde el archivo de San Elías.'],
 ['G','Padre de Clara y Vera. Conservaba varias tomas de cada retrato en su estudio.']
];
const facts=`CV|La portada de hoy cubría una cartulina en blanco. La copia llegó a la habitación 24 antes que Clara.
C|El fondo del armario de la 23 oculta la entrada a la habitación 24.
C|La cinta libera el pestillo. Dos niñas esperan delante de la cámara.
GA|En los 18 segundos que faltan se oye a Gabriel. Una voz infantil pide buscar el equipaje de Alicia.
AE|La maleta contiene dos pulseras, una foto de Alicia Montenegro y una autorización firmada por Elena.
BI|Irene Costa firmó el depósito de una caja con doce sobres. El talón de la habitación 12 no lleva nombre.
C|La ficha de la 12 sigue sin firma. Bajo la bufanda gris hay tres abrigos del almacén de objetos perdidos.
EBA|Elena, Beatriz y Alicia posaron juntas en el Miramar en 1999.
C|En el montacargas había cartas para Clara agrupadas por años.
GC|Los acuses prueban que tres cartas llegaron a casa de Gabriel.
GC|Gabriel recogía el correo. La firma de Clara en los acuses es una copia.
MD|El inspector Andrade, padre de Marcos, ayudó a preparar una salida por mar.
MR|Alguien observó la cita de Marcos y la mujer de rojo desde el estudio de Gabriel.
DM|El reflejo del escaparate sitúa al inspector en la mesa del café. Marcos había prometido callarlo.
G|La fundación pagaba por vigilar el número 17 de la calle de las Camelias.
C|Tras la alacena hay un cuarto con camas, ropa de viaje y nueve carpetas.
C|La Operación Golondrina daba refugio a mujeres que huían. Hay seis llegadas confirmadas.
J|Julián viajaba con una menor. La ficha de salvamento no la identifica.
JR|Julián responde a la señal y una mujer de rojo cruza el embarcadero.
CV|Dos rayas en la pared marcan la altura de las hermanas. Alguien añadió «Volví a buscarte».
V|La cámara de Vera estaba en una mochila. Marcaba 36 y el carrete había desaparecido.
V|En la toma 35 una niña entrega la cámara a alguien con un brazalete del Miramar.
V|Los dos fragmentos de la toma 36 estaban guardados por separado.
VBCDJG|Beatriz fotografió a Vera a las 02:43. Andrade la ayudó a embarcar con Julián. Hoy Clara la ha vuelto a abrazar. Vera dice que Gabriel sabía dónde vivía.
VG|Las llamadas que recibía Vera procedían de presidencia.
V|Las fotografías de vigilancia muestran el domicilio de Vera en distintas fechas.
HG|El regalo para Alba, hija de Vera, salió de presidencia con una tarjeta del abuelo.
V|Un autorretrato de Vera se publicó como una supuesta recreación de su aspecto.
GV|El acuse de 2000 confirma que Gabriel conocía la dirección de Vera desde que tenía doce años.
HV|Una imagen de Alba figura en el material preparado para la gala.
H|El material para la sala y la copia de prensa se emiten por canales independientes.
V|La exposición incluye réplicas de los recuerdos de Vera.
V|Entre los materiales del regreso hay una supuesta petición de perdón de Vera.
V|El perdón se fabricó con tres grabaciones distintas.
B|La cesión que firmó Beatriz corresponde al salón de invierno.
HV|El teatro retiró el montaje y la imagen de Alba de los dos canales.
B|El espejo del salón del Miramar ocultaba una puerta de servicio.
L|En el bolsillo del uniforme de Lucía hay un plano del pasillo.
L|Lucía observaba la costa desde su habitación y anotó cuatro llamadas.
BG|A las 23:09 Beatriz reveló a Gabriel que estaban en la habitación 24.
BLG|Gabriel pagó el tratamiento de Lucía, hija de Beatriz, a cambio de la información.
C|Clara reconoce su propia voz en una quinta llamada a las 23:14.
CGJ|Clara indicó a Gabriel que Julián esperaba en el embarcadero. Tenía miedo de perder a su madre.
G|Gabriel llegó por la pista superior a las 23:24.
CAG|Gabriel intentó sujetar a Clara. Ella se golpeó la cabeza y Alicia cayó junto a la barandilla.
CA|La pulsera de la cuna 04 identifica a Alicia Montenegro como madre biológica de Clara.
AE|Alicia y Elena habían acordado proteger a las dos niñas. Sus firmas están en la misma hoja.
GDM|Gabriel ya conocía la ruta al denunciar la desaparición. Las fotos sitúan a Andrade junto al depósito. Faltan 41 minutos en el parte.
C|La cuna 04 corresponde a Clara, el primer expediente de la investigación de Alicia.
AS|El hilo del segundo expediente lleva hasta Isabel.
A|Alicia encontró nueve avisos de muerte que coincidían con nueve altas con vida.
ACE|El dibujo de Alicia reservaba sitio para las dos madres y las dos niñas.
SG|Isabel reconoce que informaba a Gabriel sobre los movimientos de las hermanas.
F|Inés entrega los originales y el índice. La funda de los negativos está vacía.
CV|Bajo la antigua sombra del limonero había una caja de galletas.
CV|Dentro guardaron dos botones y una entrada para su teatro.
CV|Las hermanas fingieron enterrar los negativos. El sobre volvió a entrar en casa.
CV|La canción de las niñas libera la llave del teatrillo.
CV|El caballo balancín escondía los negativos de Santa Lucía.
EN|Elena cuenta que su hijo Nicolás murió la semana en que nació Clara.
G|El reflejo en el cristal sitúa a Gabriel en la clínica.
NE|El décimo expediente documenta el fallecimiento de Nicolás.
DM|Marcos localiza una grabación guardada por su padre. El plano indica un acceso bajo el faro.
D|Entre las 00:24 y la 01:05 faltan 41 minutos en la declaración del inspector.
A|El equipo ha encontrado restos y un colgante en el depósito. La identificación sigue pendiente.
GAD|La grabación de Andrade recoge la confesión de Gabriel. Él empujó a Alicia.
EAG|Gabriel recortó la conversación. Elena pensaba marcharse con Alicia y las niñas.
CAEV|Clara quiso irse con Alicia y volver a buscar a Elena y a Vera.
ACEV|El reflejo del invernadero permite ver a Elena junto a Alicia y las dos niñas en la misma imagen.
CV|Las hermanas separaron las pruebas de los datos privados de los expedientes.
CV|Las dos vistas de la proyección coinciden. El material está preparado para la gala.
CV|Los botones revelan la promesa que las hermanas hicieron cuando abrieron la jaula.`.split('\n').map(line=>line.split('|'));
const questions=[
 [0,1,'¿Cómo puede Vera sostener el periódico de hoy?'],
 [1,2,'¿Dónde está la habitación 24?'],
 [4,5,'¿Qué dejó Alicia en la consigna?'],
 [5,46,'¿Qué relación tiene Clara con las pulseras del hospital?'],
 [6,25,'¿Quién es Irene Costa?'],
 [6,null,'¿Quién es la mujer de rojo?'],
 [9,11,'¿Por qué Clara nunca recibió las cartas?'],
 [12,14,'¿Quién más estuvo en la mesa seis?'],
 [18,24,'¿Quién viajaba con Julián?'],
 [24,29,'¿Desde cuándo podía Gabriel localizar a Vera?'],
 [30,36,'¿Qué ocurrirá con la imagen de Alba en la gala?'],
 [39,40,'¿Qué reveló la última llamada desde el salón?'],
 [42,43,'¿Qué le dijo Clara a Gabriel por teléfono?'],
 [45,66,'¿Cómo cayó Alicia?'],
 [48,64,'¿Cuánto tiempo falta en el parte y qué acceso se omitió?'],
 [54,59,'¿Dónde acabaron los negativos originales?'],
 [60,62,'¿A quién corresponde el décimo expediente?'],
 [66,68,'¿Qué le pidió Clara a Alicia antes de la llegada de Gabriel?']
];
export function notebook(state){
 const {index,phase,history={}}=state;
 const count=index+Number(phase==='reveal'||phase==='done');
 const metVera=index>=24;
 const entries=facts.slice(0,count).map(([keys,text],i)=>({keys,text,n:i+1,extra:[]}));
 const add=(n,keys,text)=>entries[n-1]?.extra.push({keys,text});

 add(6,'R','Clara vio un vestido rojo en el pasillo del Miramar. La huésped de la 12 sigue sin identificar.');
 if(index===11&&state.joined&&state.role==='b')add(12,'MC','Alguien fotografió a Clara en la 24 mientras hablaba con Marcos.');
 else add(12,'RM','Una foto muestra a la mujer de rojo con Marcos en la mesa seis.');
 add(24,'RV','Vera no reconoce a la mujer del café. Nunca se reunió con Marcos.');
 const identity='En Oporto, Vera trabaja como fotógrafa con el nombre de Irene Costa. Alba es su hija.';
 add(25,'RV','En las fotos del mismo día, Vera está trabajando en Oporto a las 17:00 y la mujer de rojo está en Galicia a las 18:00. Es el mismo instante.');
 for(const item of entries){
  for(const dato of notasDeCopia(state,item.n-1))add(item.n,[12,13].includes(item.n)?'R':'',dato);
 }
 add(66,'AE','Elena entrega una carta en la que Alicia recuerda una decisión de Clara.');
 const cards=new Map();
 function record(key,n,text){
  if(key==='I'&&metVera)key='V';
  const name=key==='A'&&count>=5?'Alicia Montenegro':key==='V'&&metVera?'Vera · Irene Costa':names[key];
  if(!cards.has(key))cards.set(key,{name,events:[]});
  cards.get(key).events.unshift({n,text});
 }
 initial.forEach(([key,text])=>record(key,0,text));
 for(const item of entries)for(const {keys,text} of [item,...item.extra])for(const key of keys)record(key,item.n,text);
 if(metVera)for(const key of "VH")record(key,24.5,identity);
 const cases=questions.filter(([since])=>count>=since&&!(since===12&&index===11&&state.joined&&state.role==='b')).map(([,until,q])=>({q,answer:until===25?(metVera?identity:null):until&&until<=count?entries[until-1].text:null}));
 return {count,entries:entries.reverse(),cards:[...cards.values()].sort((a,b)=>b.events[0].n-a.events[0].n),cases,final:phase==='done'?ending(history):null};
}
const source=n=>n===24.5?'Sesión 05 · Apertura':n?'Sesión '+pad(Math.ceil(n/6))+' · Prueba '+((n-1)%6+1):'Inicio';
export function journalBody(state,tab,opener=()=>""){
 const {count,entries,cards,cases,final}=notebook(state);
 const tabs=[['journal','Historia'],['cast','Personajes'],['questions','Preguntas'],['notes','Mis notas']];
 const nav='<nav class="diary-tabs" aria-label="Secciones del diario">'+tabs.map(([id,label])=>`<button data-do="${id}" ${tab===id?'aria-current="page"':''}>${label}</button>`).join('')+'</nav>';
 if(tab==='notes')return nav;
 if(tab==='cast')return nav+'<p class="fine">Las fichas más recientes aparecen primero. Abre un nombre para revisar su historia.</p>'+cards.map(({name,events})=>`<details class="dossier"><summary><span aria-hidden="true">${e(name[0])}</span><strong>${e(name)}</strong><small>${source(events[0].n)}</small></summary>${events.map(({n,text})=>`<div class="diary-line"><small>${source(n)}</small><p>${e(text)}</p></div>`).join('')}</details>`).join('');
 if(tab==='questions'){
  const open=cases.filter(x=>!x.answer),closed=cases.filter(x=>x.answer).reverse();
  return nav+'<h3>Por resolver</h3>'+open.map(({q})=>'<p class="diary-line">'+e(q)+'</p>').join('')+(closed.length?'<h3>Resueltas</h3>'+closed.map(({q,answer})=>'<details><summary>'+e(q)+'</summary><p>'+e(answer)+'</p></details>').join(''):'');
 }
 const latest=entries[0];
 const lead=final?final.text:latest?latest.text:nights[0].intro;
 let html=nav+personalClues(state)+'<div class="diary-lead"><small>'+e(final?.title|| (latest?'Último hallazgo · '+source(count):'3 de noviembre · Barcelona'))+'</small><p>'+e(lead)+'</p></div>';
 for(let k=Math.floor(state.index/6);k>=0;k--){
  const n=nights[k],items=entries.filter(item=>Math.ceil(item.n/6)===k+1);
  html+=`<details class="diary-session" ${k===Math.floor(state.index/6)?'open':''}><summary>${pad(k+1)} · ${e(n.title)}</summary>${count||k?'<p>'+e(n.intro)+'</p>':''}${opener(k+1)}`;
  if(k===11&&state.notes?.inscription)html+='<p>«'+e(state.notes.inscription) + '»</p>';
  for(const item of items){
   const j=item.n-1,step=at(j),decision=j%6===5?n.decision?.options[state.history?.[k]]:null;
   html+=`<details><summary>${j%6+1} · ${e(step.keepsake)}</summary><p>${e(item.text)}</p>${item.extra.map(x=>'<p>'+e(x.text)+'</p>').join('')}<details><summary>Leer la escena · ${e(ficha(j).title)}</summary><p class="diary-text">${e(visibleScene(state,j,step.reveal))}</p>${fotos(state,j)}<p>${e(ficha(j).scene)}</p></details>${decision?'<p class="prior">'+e(decision[1])+'</p>':''}</details>`;
  }
  html+='</details>';
 }
 return html;
}

// While the puzzle is open, only the active reader's own observations are visible.
function personalClues({index,role,phase,drafts}){
 const mine=drafts?.[role];
 if(!mine||phase!=='play')return '';
 let observations=[];
 if(index===0){
   if(role==='a'){
     if(mine.found)observations.push('La esquina superior derecha del recorte está levantada.');
     if(mine.paper)observations.push('En el reverso se lee «Golondrina · Caja 7».');
   }else{
     if(mine.film)observations.push('Serie 14 · Toma 3. Vera sostenía una cartulina en blanco.');
     if(mine.log)observations.push('La ficha de entrega indica Hotel Miramar, habitación 24.');
   }
 }else if(mine.seen){
   observations=[ficha(index)[role],...at(index)[role].clues];
 }
 return observations.length?'<section class="diary-lead"><small>Mis pistas · Prueba en curso</small>'+observations.map(s=>'<p>'+e(s)+'</p>').join('')+'</section>':'';
}
