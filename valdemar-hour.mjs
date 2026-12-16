import {caseThread} from './case-thread.mjs';
import {requireHotelDesk} from './hotel-guardia.mjs';
import {inspectInventory} from './expedition.mjs';
import {ApiError} from './auth-provider.mjs';
import './web/motor-aventuras.js';

// These controls describe how to handle the edition's existing evidence.
// The answer, evidence IDs and scoring remain those of the release.
const presentation={
  2:{index:0,mode:'order',cue:'centralita',kind:'centralita'},
  13:{index:2,mode:'order',cue:'boyas',kind:'boyas'},
  25:{index:0,mode:'single',cue:'habitación',kind:'puertas'},
  37:{index:1,mode:'multi',cue:'improntas',kind:'improntas'}
};

const islandDesks = [
  {
    "title": "El rollo del mareógrafo",
    "a": "La perforación redonda fija el encendido de Bruma. La siguiente marca vertical señala el paso por la boya exterior. El papel avanza dos milímetros por minuto.",
    "b": "El rollo se montó con el origen recortado. La marca redonda está en 17 mm y la vertical en 37 mm. La cabina registró la boya a las 21:06 y adelantaba cuatro minutos.",
    "fields": [
      [
        "Minutos transcurridos",
        "number"
      ],
      [
        "Encendido en hora del puerto",
        "time"
      ]
    ],
    "answer": [
      "10",
      "20:52"
    ],
    "hint": "Mide la distancia entre marcas. Convierte primero la hora de cabina y retrocede desde la boya."
  },
  {
    "title": "La alidada del mirador",
    "a": "El limbo de la alidada aumenta en sentido horario. Una visual al norte verdadero (000°) da una lectura de 012°. El farero ha anotado dos lecturas sin corregir.",
    "b": "El patrón centró el visor en la luz fija desde la boya exterior y anotó 082°. Tras el giro apuntó a los tres destellos y anotó 157°. Son lecturas directas del instrumento.",
    "fields": [
      [
        "Rumbo verdadero desde la boya exterior (0–359°)",
        "number"
      ],
      [
        "Rumbo verdadero después del giro (0–359°)",
        "number"
      ]
    ],
    "answer": [
      "70",
      "145"
    ],
    "hint": "Obtén el error de índice al apuntar al norte. Aplica la misma corrección a ambas lecturas."
  },
  {
    "title": "El negativo gemelo",
    "a": "Para identificar una toma utiliza los mellados del borde. Al girar el negativo media vuelta, el orden se invierte. Corta (C) y larga (L) conservan su longitud. El negativo de referencia lleva C–L–L–C–L.",
    "b": "Las copias están giradas media vuelta respecto al original. Copia I: L–C–L–L–C. Copia II: C–L–C–L–L. Copia III: L–L–C–L–C. Dos impresiones del mismo negativo cuentan como una observación.",
    "fields": [
      [
        "Copia que procede del negativo de referencia",
        [
          "I",
          "II",
          "III"
        ]
      ],
      [
        "Observaciones independientes entre la referencia y esa copia",
        [
          "Una",
          "Dos"
        ]
      ]
    ],
    "answer": [
      "I",
      "Una"
    ],
    "hint": "Lee las cinco marcas desde el extremo opuesto y comprueba si la segunda impresión añade otro testigo."
  },
  {
    "title": "El atraque de prueba",
    "a": "Ensayo de los arreglos parciales. Bruma abre con marea alta de 06:40 a 07:10. Junco abre con marea baja de 12:20 a 12:55. El desembarque ocupa doce minutos completos en cada muelle.",
    "b": "Partes de llegada propuestos. Mañana: 06:35, 06:55 o 07:04. Mediodía: 12:16, 12:37 o 12:49. Por la corriente, el ferry debe iniciar el desembarque al llegar. Elige una maniobra que quepa entera en cada ventana.",
    "fields": [
      [
        "Llegada a Bruma",
        [
          "06:35",
          "06:55",
          "07:04"
        ]
      ],
      [
        "Llegada a Junco",
        [
          "12:16",
          "12:37",
          "12:49"
        ]
      ]
    ],
    "answer": [
      "06:55",
      "12:37"
    ],
    "hint": "Comprueba el inicio y el final de cada desembarque. Llegar antes de la apertura también invalida la maniobra."
  },
  {
    "title": "Los sellos del acta",
    "a": "Protocolo de archivo: en cada tira se recorta la casilla situada bajo el orificio del sello. El orificio de navegación está en la tercera posición desde la izquierda. El de obras, en la segunda desde la derecha.",
    "b": "Las dos tiras se leen con la muesca arriba. Navegación: VELA · NIEBLA · RELEVO · REGRESO. Obras: CIERRE · TORRE · TURNOS · RESERVA. Los términos recuperados encabezan los dos apartados del acta.",
    "fields": [
      [
        "Sello de navegación",
        [
          "VELA",
          "NIEBLA",
          "RELEVO",
          "REGRESO"
        ]
      ],
      [
        "Sello de obras",
        [
          "CIERRE",
          "TORRE",
          "TURNOS",
          "RESERVA"
        ]
      ]
    ],
    "answer": [
      "RELEVO",
      "TURNOS"
    ],
    "hint": "Orienta las dos tiras igual y cuenta desde el margen que indica cada sello."
  }
];
const auctionDesks = [
  {
    "title": "Reconstruir el talón rasgado",
    "a": "La mitad del talón del taller termina en picos de altura 2 · 4 · 1 · 3, de izquierda a derecha. Ambas mitades llevan la palabra ARRIBA en el mismo margen.",
    "b": "El talón se cortó a cinco cuadros de ancho. En cada columna los picos de una mitad y las hendiduras de la otra completan cinco cuadros. Los tres recortes conservan el margen superior.",
    "fields": [
      [
        "Recorte que encaja",
        [
          "A · 3 1 4 2",
          "B · 2 4 1 3",
          "C · 2 1 4 3"
        ]
      ]
    ],
    "answer": [
      "A · 3 1 4 2"
    ],
    "hint": "Alinea los márgenes superiores. Comprueba las cuatro columnas, también la última."
  },
  {
    "title": "Ajustar el calibre de costura",
    "a": "El molde de comparación tiene cuatro orificios. La distancia diagonal entre centros es de seis divisiones del ocular. La lupa duplica las medidas lineales.",
    "b": "Cada división del ocular equivale a un milímetro en la imagen ampliada. La galga del taller se ajusta a la distancia real. Sus posiciones son 2, 3, 6 y 12 mm.",
    "fields": [
      [
        "Abertura real de la galga",
        [
          "2 mm",
          "3 mm",
          "6 mm",
          "12 mm"
        ]
      ]
    ],
    "answer": [
      "3 mm"
    ],
    "hint": "Primero mide la imagen ampliada. Divide su tamaño por el aumento de la lupa."
  },
  {
    "title": "Descifrar las paletas del rematador",
    "a": "Las paletas de cabina llevan una raya, un aro o una cruz. La raya abre el turno, el aro mantiene la reserva y la cruz retira la oferta. Dos paletas idénticas seguidas indican una única orden sostenida.",
    "b": "En el ensayo previo, el aprendiz dibujó estas paletas de izquierda a derecha: aro, aro, raya, cruz, cruz. Reconstruye las tres órdenes efectivas para poder seguir la sesión.",
    "fields": [
      [
        "Primera orden",
        [
          "Abrir",
          "Reservar",
          "Retirar"
        ]
      ],
      [
        "Segunda orden",
        [
          "Abrir",
          "Reservar",
          "Retirar"
        ]
      ],
      [
        "Tercera orden",
        [
          "Abrir",
          "Reservar",
          "Retirar"
        ]
      ]
    ],
    "answer": [
      "Reservar",
      "Abrir",
      "Retirar"
    ],
    "hint": "Agrupa primero los signos repetidos que estén juntos. Después traduce cada grupo."
  },
  {
    "title": "Preparar el sobre de caución",
    "a": "Ensayo en la mesa auxiliar. Hay tres fichas de muestra. Antes de pujar, la casa aparta una ficha y la conserva para autenticar el resguardo al final. Solo se recuperan las fichas de los lotes descartados antes del cierre de la ronda.",
    "b": "De tus tres fichas, una está reservada y otra está depositada en un lote que sigue abierto. El depósito del lote de ensayo cuesta dos. Decide qué hacer primero y cuántas fichas quedan libres después de constituir el depósito y apartar la reserva.",
    "fields": [
      [
        "Primera operación",
        [
          "Cerrar la ronda",
          "Retirar la ficha del otro lote",
          "Depositar dos fichas"
        ]
      ],
      [
        "Saldo libre al terminar",
        [
          "0",
          "1",
          "2"
        ]
      ]
    ],
    "answer": [
      "Retirar la ficha del otro lote",
      "0"
    ],
    "hint": "Distingue las fichas libres, las depositadas y la ficha que exige la autenticación."
  },
  {
    "title": "Enhebrar el botón de muestra",
    "a": "En la cara interior del botón de práctica, los orificios están marcados A y B arriba, C y D abajo. La hebra clara parte de A y atraviesa la diagonal. La oscura parte de B y debe cruzar a la clara.",
    "b": "El dibujo del aprendiz representa la cara exterior. La flecha superior queda arriba al volver el botón como la página de un libro: se intercambian izquierda y derecha. Anota en el dibujo exterior dónde sale primero la hebra clara y después la oscura.",
    "fields": [
      [
        "Salida de la hebra clara",
        [
          "Superior izquierda",
          "Superior derecha",
          "Inferior izquierda",
          "Inferior derecha"
        ]
      ],
      [
        "Salida de la hebra oscura",
        [
          "Superior izquierda",
          "Superior derecha",
          "Inferior izquierda",
          "Inferior derecha"
        ]
      ]
    ],
    "answer": [
      "Inferior izquierda",
      "Inferior derecha"
    ],
    "hint": "Traza ambas diagonales en la cara interior y refleja sus extremos de izquierda a derecha."
  }
];
function islandDesk(index, role, handoff, desks=islandDesks) {
  const {title,a,b,fields} = desks[index];
  const reporter = index % 2 ? 'B' : 'A';
  return {title, fields, north: role !== 'B' || (handoff && reporter==='A') ? a : null, south: role !== 'A' || (handoff && reporter==='B') ? b : null};
}
function outline({title,place,minutes}) {
  return {title,place,minutes};
}

function visibleMaterial({id,label,kind,body,role,clip}) {
  const material={id,label,kind,body,role};
  if (kind==='audio' && typeof clip==='string' && clip.length<=1500000 &&
      /^data:audio\/wav;base64,UklGR[A-Za-z0-9+/]+={0,2}$/.test(clip)) material.clip=clip;
  return material;
}

export function roleMaterials(items,role) {
  if(role!=='A' && role!=='B')return items;
  const number=role==='A'?1:2;
  return items.filter(item=>item.role==null || item.role==='AB' || item.role===role || item.role===number);
}

function reading(stage,role) {
  const {brief,task,materials} = stage;
  return {...outline(stage),brief,task,materials:roleMaterials(materials,role).map(visibleMaterial)};
}

function savedCount(record,total) {
  return Number.isInteger(record?.hourStep) ? Math.max(0,Math.min(total,record.hourStep)) : 0;
}

// A paired reading uses the same evidence and answers as the released edition.
// The first player can establish a partial finding but cannot close the stage.
function reportTask(stage) {
  if(stage.corroboration?.answer?.length) return {
    kind:'sources', prompt:stage.corroboration.prompt || '¿Qué fuentes respaldan la hipótesis?',
    count:stage.corroboration.answer.length, options:stage.materials
  };
  if(stage.mode==='order') return {kind:'first', prompt:'Identifica el primer paso de la secuencia.',count:1,options:stage.options};
  // Some older instruments offer a single verifiable finding, without a distractor.
  if(stage.mode==='multi' || stage.options.length===1) return {kind:'fact', prompt:'Elige una afirmación que podáis demostrar.',count:1,options:stage.options};
  return {kind:'exclude',prompt:'Descarta una opción que contradiga las pruebas.',count:1,options:stage.options};
}

export function relayFor(story,index) {
  return story.id>=7 && story.id<=48 && story.hour?.stages?.[index] ? (index%2?'B':'A') : null;
}

export function checkReport(stage,ids) {
  const task=reportTask(stage);
  if(!Array.isArray(ids) || ids.length!==task.count || new Set(ids).size!==task.count ||
      !ids.every(id=>task.options.some(option=>option.id===id))) return false;
  if(task.kind==='sources')return ids.every(id=>stage.corroboration.answer.includes(id));
  if(task.kind==='first')return ids[0]===stage.answer[0];
  if(task.kind==='fact')return stage.answer.includes(ids[0]);
  return !stage.answer.includes(ids[0]);
}

function visibleRelay(stage,record,index,reporter,role) {
  const {kind,prompt,count,options}=reportTask(stage);
  const entry=record.teamReport?.step===index+1?record.teamReport:null;
  const finding=entry?.ids.map(id=>options.find(option=>option.id===id)?.label).filter(Boolean);
  // Only release the titles explicitly picked by the partner. Never send the source bodies.
  return {reporter,kind,prompt,count,...(entry?{finding}:{}),
    ...(role===reporter&&!entry?{options:options.map(({id,label})=>({id,label}))}:{})};
}

export function readHour(story,record,role=null,paired=false) {
  if (!story.hour) return null;
  const {stages,hotel} = story.hour;
  const count = savedCount(record,stages.length);
  // An existing permanent ending remains accessible across this content revision.
  const current = record?.choice ? stages.length : count;
  const active = stages[current];
  const stage = active ? {...reading(active,role),mode:active.mode,options:active.options.map(({id,label}) => ({id,label}))} : null;
  if(stage){
    const thread=caseThread(story,current,role,stage.materials);
    if(thread)stage.thread=thread;
  }
  const design=presentation[story.id];
  if(stage&&design?.index===current&&design.mode===stage.mode&&stage.task.toLowerCase().includes(design.cue)){
    stage.interaction=design.kind;
  }
  if (stage?.mode === 'order' || (story.id>=13 && stage?.mode==='multi')) stage.requiredCount = active.answer.length;
  const privatePlan = ([8,12].includes(story.id) && current === 2) || (story.id === 10 && current === 3);
  const hasRouteMap = !privatePlan || role !== 'B';
  if (active?.instrument && hasRouteMap) stage.instrument = active.instrument;
  if (active?.corroboration) {
    stage.corroboration = {
      prompt: active.corroboration.prompt,
      count: active.corroboration.answer.length,
      options: active.materials.map(({id,label}) => ({id,label}))
    };
  }
  const journal = stages.slice(0,count).map((value,index) => ({index,...reading(value,role),success:value.success}));
  if(stage && [4,5,6].includes(story.id) && record?.radioHandoff?.step===current+1)stage.radioHandoff=record.radioHandoff;
  if(stage && story.id===6)stage.auctionDesk=islandDesk(current,role,stage.radioHandoff,auctionDesks);
  if(stage && story.id===5)stage.islandDesk=islandDesk(current,role,stage.radioHandoff);
  if(stage && story.id===3)stage.trainOpened=record?.trainMechanism===current+1;
  const reporter=paired && relayFor(story,current);
  if(stage && reporter)stage.relay=visibleRelay(active,record,current,reporter,role);
  return {...(paired && story.id>=7?{reportStep:record?.teamReport?.step||0}:{}),...([4,5,6].includes(story.id)?{radioStep:record?.radioHandoff?.step||0}:{}),...(story.id===3?{trainMechanism:record?.trainMechanism||0}:{}),stages:stages.map(outline),current,stage,journal,inventory:inspectInventory(story,record,role),...(hotel ? {hotel} : {})};
}

export function requireHourComplete(story,record) {
  const stages = story.hour?.stages;
  if (stages && !record.choice && savedCount(record,stages.length) < stages.length) {
    throw new ApiError(409,'Completa las etapas de investigación antes de cerrar la deducción.','HOUR_STAGES_REQUIRED');
  }
}

export function evaluateHourStage(story,record,input) {
  const stages = story.hour?.stages;
  if (!stages) throw new ApiError(404,'Esta edición del expediente no incluye etapas.');
  const {index} = input || {};
  let choice=input?.choice;
  if (!Number.isInteger(index) || index < 0 || index >= stages.length) throw new ApiError(400,'Indica una etapa válida.');
  const count = savedCount(record,stages.length);
  if (index > count || (record.choice && index >= count)) {
    throw new ApiError(409,'Vuelve al cuaderno para consultar la etapa actual.','HOUR_STAGE_CHANGED');
  }
  const stage = stages[index];
  if(story.id===2 && story.hour?.hotel && index===count) {
    requireHotelDesk(story,record,index);
    if(input.choice?.length===1 && input.choice[0]==='guardia-completa'){
      choice=stage.answer;
      input={...input,sources:stage.corroboration?.answer};
    }
  }
  if ([5,6].includes(story.id)) {
    const task=(story.id===6?auctionDesks:islandDesks)[index];
    const prefix=story.id===6?'subasta/':'isla/';
    const readings=Array.isArray(choice)?choice.filter(id=>typeof id==='string' && id.startsWith(prefix)):[];
    if (index===count && (!task.answer.every((value,i)=>readings[i]===prefix+i+'/'+value) || readings.length!==task.answer.length)) return {advanced:false, correct:false, feedback:readings.length?task.hint:'Completa la prueba de la mesa. Si no aparece, actualiza la página.'};
    choice=choice.filter(id=>!readings.includes(id));
  }
  const allowed = new Set(stage.options.map(option => option.id));
  if (!Array.isArray(choice) || !choice.length || choice.length > allowed.size ||
      (stage.mode === 'single' && choice.length !== 1) ||
      new Set(choice).size !== choice.length || !choice.every(id => allowed.has(id))) {
    throw new ApiError(400,'Elige las opciones del expediente que quieres contrastar.');
  }
  const {answer} = stage;
  const evaluate=globalThis.MotorAventuras.evaluarPrueba;
  const hypothesisMatches=stage.mode==='single'
    ? evaluate({tipo:'seleccion',respuesta:answer[0]},choice[0])
    : evaluate({tipo:stage.mode==='multi'?'conjunto':'secuencia',respuesta:answer},choice);
  const corroboration = stage.corroboration;
  let sourcesMatch = true;
  if (corroboration && index === count) {
    const sources = input.sources;
    if (sources === undefined) {
      return {advanced:false,correct:false,feedback:'Esta etapa incluye un contraste de fuentes. Actualiza la página para ver la mesa completa. Tu avance está guardado.'};
    }
    const evidenceIds = new Set(stage.materials.map(material => material.id));
    if (!Array.isArray(sources) || sources.length !== corroboration.answer.length ||
        new Set(sources).size !== sources.length || !sources.every(id => evidenceIds.has(id))) {
      throw new ApiError(400,'Selecciona las fuentes que pide la etapa.');
    }
    sourcesMatch=evaluate({tipo:'conjunto',respuesta:corroboration.answer},sources);
  }
  const correct = hypothesisMatches && sourcesMatch;
  const advanced = index === count && correct;
  if (advanced) record.hourStep = count + 1;
  const retry = sourcesMatch ? stage.retry : 'Vuelve a comprobar la deducción y qué observación aporta cada fuente que has elegido.';
  return {advanced,correct,feedback:correct ? stage.success : retry};
}
