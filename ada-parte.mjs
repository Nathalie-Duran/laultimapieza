// Each desk receives a different set of original documents. Only a countersigned
// entry can be read in full from both desks.
const originals = [
  {id:'tira', title:'Registro del relojero', text:'El reloj mantiene el paso del patrón en las dos tomas. Al margen del registro de la tormenta, Ada anotó «primero el golpe, después el cristal». No hay una hora escrita junto a esa frase.'},
  {id:'calco', title:'Carta con filigrana', text:'En la junta restaurada se lee «Antes de que sonara la campana del patio, puse a cubierto… la fotografía de los dos niños bajo la campana de cristal». Las otras dos hojas hablan del libro de visitas y del cajón.'},
  {id:'lista', title:'Pliego del archivo', text:'El pliego de lino remite al atril. Debajo apareció la lista de quienes seguían en el ala norte durante el apagón. Ada la había escondido allí para la evacuación, para que nadie quedara atrás.'}
];
const witnesses = [
  {id:'vale', title:'Vale del préstamo del museo', text:'Del museo salió una lente de Fresnel para la linterna del faro. El torrero debía recibirla antes de que llegara la próxima embarcación. Serviría para que el barco de socorro reconociera la costa.'},
  {id:'postigo', title:'Prueba del espejo de la galería', text:'La luz del espejo pasó por el postigo de la roseta y alcanzó la ventana donde Ada esperaba una respuesta. La prueba del recorrido termina al llegar a esa ventana. No lleva una hora.'},
  {id:'aforo', title:'Inspección del desagüe del jardín', text:'Al subir los dos ramales, el aliviadero abrió el paso exterior. El agua rodeó el semillero. Los sobres que Ada había dejado bajo la mesa seguían secos; la inspección los dejó cerrados.'}
];
const folios = [
  {
    id:'papeles', title:'Lo que se salvó del agua',
    request:'Un borrador da por hecho que la fotografía de los niños estaba en los sobres del semillero. Busca una prueba de lo que ocurrió con el agua. Pide al registro el escrito que sitúa la fotografía en un lugar y en un momento.',
    margin:'¿Qué huella del agua consta en el testimonio que te han leído?',
    marks:[
      {id:'nivel',label:'La subida del agua alcanzó el borde de la mesa.'},
      {id:'desvio',label:'El caudal pasó alrededor del semillero por un desagüe exterior.'},
      {id:'cubierta',label:'La lluvia dejó su marca sobre una cubierta de cristal.'}
    ],
    question:'¿Hasta dónde permiten seguir el rastro de los dos papeles?',
    conclusions:[
      {id:'retrato-en-sobre',label:'Puede situarse la fotografía dentro de los sobres secos. Queda por fechar cuándo se metió allí.'},
      {id:'hora-del-agua',label:'Puede fecharse el desvío del agua antes de la campana del patio. Queda por situar la fotografía.'},
      {id:'dos-resguardos',label:'Puede fecharse el resguardo de la foto y explicarse por qué los sobres seguían secos. Queda por saber qué contenían.'}
    ],
    piece:'calco',mark:'desvio',witness:'aforo',conclusion:'dos-resguardos',
    record:'La foto ya estaba bajo la campana de cristal cuando sonó la del patio. En el jardín, el desagüe desvió el agua y los sobres bajo la mesa quedaron secos. Su contenido sigue sin identificar.',
    retryA:'Una casa puede situar un objeto preciso. La otra puede describir el camino del agua. Comprueba la fuente y la anotación de margen.',
    retryB:'Separad el papel que menciona el escrito del que inspeccionaron sin abrir. ¿A cuál de los dos se refiere la campana del patio?'
  },
  {
    id:'socorro', title:'A quién iba destinado el auxilio',
    request:'Alguien ha propuesto copiar los nombres del ala norte al libro de pasajeros. Localiza el documento que explica para qué salió una pieza del museo. Pide al registro que lea a quiénes contaba realmente la lista.',
    margin:'¿Para qué debía servir la pieza que salió de la casa?',
    marks:[
      {id:'contar',label:'Para contar a las personas que llegaban al andén.'},
      {id:'responder',label:'Para contestar una señal que venía de la galería.'},
      {id:'orientar',label:'Para que una embarcación reconociera la costa.'}
    ],
    question:'¿Qué anotación podrían sostener los dos documentos ante las familias?',
    conclusions:[
      {id:'ya-embarcaron',label:'La lista contaba a quienes ya habían embarcado. La lente debía orientar al barco. Queda por saber quién seguía en el ala.'},
      {id:'dos-preparativos',label:'La lista contaba a quienes seguían en el ala. La lente debía orientar al barco. Queda por saber quién llegó a embarcar.'},
      {id:'vieron-la-luz',label:'La lista contaba a quienes vieron la luz del faro. La lente debía orientar al barco. Queda por saber quién llegó a verla desde el ala.'}
    ],
    piece:'lista',mark:'orientar',witness:'vale',conclusion:'dos-preparativos',
    record:'La lista bajo el atril servía para evacuar a quienes seguían en el ala norte. Ada envió la lente al faro para orientar al barco de socorro. Ninguno de los documentos nombra a quienes embarcaron.',
    retryA:'Busca el documento que dice quiénes seguían en el edificio. Contrasta con la otra casa la finalidad concreta del préstamo.',
    retryB:'Una lista preparada para una evacuación y un registro de pasajeros se rellenan en momentos distintos. Pide que te lean la frase que identifica a las personas.'
  },
  {
    id:'senales', title:'El lugar del destello en la noche',
    request:'Entre el golpe y el cristal alguien dibujó una flecha para el destello. Busca hasta dónde pudo seguirse la luz. Pide al registro el único documento que ordena dos de los tres sucesos.',
    margin:'¿Dónde termina el recorrido de luz comprobado desde la otra casa?',
    marks:[
      {id:'faro',label:'En la linterna de la torre costera.'},
      {id:'ventana',label:'En la ventana donde Ada esperaba respuesta.'},
      {id:'patio',label:'En la campana que daba al patio.'}
    ],
    question:'¿Qué secuencia puede escribirse con los datos que han llegado a las dos mesas?',
    conclusions:[
      {id:'orden-parcial',label:'El golpe precedió al cristal. Falta situar el destello respecto a los dos.'},
      {id:'postigo-intermedio',label:'El golpe precedió al destello. Falta situar el cristal respecto a los dos.'},
      {id:'cristal-primero',label:'El cristal precedió al golpe. Falta situar el destello respecto a los dos.'}
    ],
    piece:'tira',mark:'ventana',witness:'postigo',conclusion:'orden-parcial',
    record:'El registro sitúa el golpe antes que el cristal. El espejo permite seguir el destello hasta la ventana de Ada. Falta una marca común que sitúe esa luz antes, después o entre los dos sucesos.',
    retryA:'Distingue el cristal que cubría la fotografía del cristal mencionado junto al golpe. Pide que te describan el último tramo de luz comprobado.',
    retryB:'Lee en voz alta los dos sucesos que une la palabra «después». El testimonio de la otra pieza permite situar el destello en un lugar. ¿También lo fecha?'
  }
];
const ending = 'El parte queda firmado por las dos casas. Ada puso la foto de los niños a cubierto antes de la campana del patio. El agua pasó alrededor del semillero y dejó secos los sobres. Bajo el atril aguardaba la lista para evacuar el ala norte. La lente iba destinada al faro para guiar al barco de socorro. En el registro queda escrito «primero el golpe, después el cristal». La luz alcanzó la ventana donde Ada esperaba. El espacio para la hora de esa luz queda en blanco.';
const copyOptions = options=>options.map(option=>({...option}));
const reject = (message,judged=false)=>({changed:false,message,...(judged ? {judged:true} : {})});

export function initial(){
  return {index:0,cited:false};
}

export function view(state,role){
  if(role !== 'A' && role !== 'B') return null;
  const ledger = folios.slice(0,state.index).map(folio=>({title:folio.title,text:folio.record}));
  const folio = folios[state.index];
  if(!folio) return {phase:'solved',ledger,finding:ending};
  const page = {phase:state.cited ? 'review' : 'cite',folio:folio.id,number:state.index+1,total:folios.length,ledger};
  if(role === 'A') return {...page,sources:copyOptions(originals),prompt:folio.margin,options:copyOptions(folio.marks),...(state.cited ? {citedPiece:folio.piece} : {})};
  return {...page,title:folio.title,request:folio.request,sources:copyOptions(witnesses),prompt:folio.question,options:copyOptions(folio.conclusions)};
}

export function move(state,role,input={}){
  const {action,value} = input ?? {};
  if(role !== 'A' && role !== 'B') return reject('Elige uno de los dos puestos del parte.');
  const folio = folios[state.index];
  if(!folio) return reject('El parte ya quedó firmado.');
  if(!value || typeof value !== 'object' || Array.isArray(value) || value.folio !== folio.id) return reject('Comprueba cuál es el folio abierto.');
  if(role === 'A' && action === 'citar'){
    if(state.cited) return reject('La cita ya está asentada. La otra casa puede revisar la conclusión.');
    if(!originals.some(source=>source.id === value.pieza) || !folio.marks.some(option=>option.id === value.marca)) return reject('Elige el original y el detalle que te han leído desde la otra mesa.');
    if(value.pieza !== folio.piece || value.marca !== folio.mark) return reject(folio.retryA,true);
    state.cited = true;
    return {changed:true,message:'La cita queda en el margen. Lee a la otra persona la frase del original que responde a su pregunta.'};
  }
  if(role === 'B' && action === 'dictaminar'){
    if(!state.cited) return reject('Comunica el encargo y el detalle de tu testigo. Falta la cita del otro puesto.');
    if(!witnesses.some(source=>source.id === value.testigo) || !folio.conclusions.some(option=>option.id === value.lectura)) return reject('Adjunta un testigo y elige la conclusión que sostienen las dos fuentes.');
    if(value.testigo !== folio.witness || value.lectura !== folio.conclusion) return reject(folio.retryB,true);
    state.index += 1;
    state.cited = false;
    if(state.index === folios.length) return {changed:true,judged:true,solved:true,message:ending};
    return {changed:true,message:'Folio firmado. La conclusión queda disponible en las dos mesas y se abre el siguiente encargo.'};
  }
  return reject('Esta acción corresponde al otro puesto del parte.');
}
