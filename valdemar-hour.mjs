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
    "b": "En este croquis, la torre fija está al 070° y la ventana baja al 145° desde los puestos de observación respectivos. El cuaderno anota 082° desde la boya exterior y 157° tras el giro.",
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
function islandDesk(index, role, handoff) {
  const {title,a,b,fields} = islandDesks[index];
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

export function readHour(story,record,role=null) {
  if (!story.hour) return null;
  const {stages,hotel} = story.hour;
  const count = savedCount(record,stages.length);
  // An existing permanent ending remains accessible across this content revision.
  const current = record?.choice ? stages.length : count;
  const active = stages[current];
  const stage = active ? {...reading(active,role),mode:active.mode,options:active.options.map(({id,label}) => ({id,label}))} : null;
  const design=presentation[story.id];
  if(stage&&design?.index===current&&design.mode===stage.mode&&stage.task.toLowerCase().includes(design.cue)){
    stage.interaction=design.kind;
  }
  if (stage?.mode === 'order') stage.requiredCount = active.answer.length;
  if (active?.instrument) stage.instrument = active.instrument;
  if (active?.corroboration) {
    stage.corroboration = {
      prompt: active.corroboration.prompt,
      count: active.corroboration.answer.length,
      options: active.materials.map(({id,label}) => ({id,label}))
    };
  }
  const journal = stages.slice(0,count).map((value,index) => ({index,...reading(value,role),success:value.success}));
  if(stage && [4,5].includes(story.id) && record?.radioHandoff?.step===current+1)stage.radioHandoff=record.radioHandoff;
  if(stage && story.id===5)stage.islandDesk=islandDesk(current,role,stage.radioHandoff);
  if(stage && story.id===3)stage.trainOpened=record?.trainMechanism===current+1;
  return {...([4,5].includes(story.id)?{radioStep:record?.radioHandoff?.step||0}:{}),...(story.id===3?{trainMechanism:record?.trainMechanism||0}:{}),stages:stages.map(outline),current,stage,journal,inventory:inspectInventory(story,record,role),...(hotel ? {hotel} : {})};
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
  if (story.id===5 && index===count) {
    const task=islandDesks[index];
    const readings=Array.isArray(choice)?choice.filter(id=>typeof id==='string' && id.startsWith('isla/')):[];
    if (!task.answer.every((value,i)=>readings[i]==='isla/'+i+'/'+value) || readings.length!==task.answer.length) return {advanced:false, correct:false, feedback:readings.length?task.hint:'Completa el instrumento de la isla. Si no aparece, actualiza la página.'};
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
