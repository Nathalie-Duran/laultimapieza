// Revisión de autor del expediente 8. Los identificadores de las opciones y de
// los materiales se conservan para que las partidas guardadas sigan funcionando.
const revisions = {
  biblioteca: {
    title: 'El paseo de la primera cinta',
    brief: 'Cuando se abrieron las dos puertas del jardín, dos visitantes llamaron desde bancos distintos. Ambos llevaban una camelia blanca. El conserje os entrega una cinta grabada desde uno de los bancos y los detalles que alguien fotografió a sus pies. La biblioteca guarda cuatro folletos parecidos. Identificad el paseo por lo que se oye y lo que se ve. Después comprobad qué edición aún conserva la numeración anterior a las obras.',
    task: '¿Qué folleto habría que abrir para buscar el número que llevaba aquel banco antes de la reforma?',
    retry: 'La misma ruta tiene dos ediciones. Contrasta el animal y el orden de los sonidos, y comprueba en qué apéndice se registraban los bancos antes del traslado.'
  },
  cuadricula: {
    title: 'Las marcas que siguieron en el suelo',
    brief: 'El plano antiguo se dibujó entrando por una puerta y el actual, por la opuesta. Un plano clasifica los hitos por su posición en 1991 y el otro identifica cada inspección con un color. Localizad las dos piezas que siguieron en su cimentación y trasladad sus posiciones al plano actual. El banco y su placa tuvieron destinos distintos.',
    task: '¿Qué dos fundas de inspección contienen las coordenadas actuales de las piezas que siguieron en su cimentación?',
    bodies: {
      hoy: 'Código de ficha | Coordenada en el plano actual | Referencia del parte\nArcilla | C2 | Cuaderno II, hoja 16.\nPizarra | A3 | Cuaderno I, hoja 28.\nBronce | B3 | Cuaderno II, hoja 24.\nOcre | C3 | Cuaderno I, hoja 12.\nVerde | D2 | Cuaderno II, hoja 10.\nLos colores distinguen las fundas de archivo. Las descripciones físicas están en la plantilla antigua.'
    },
    retry: 'Al girar el plano cambian a la vez la fila y la columna. Comprueba primero dónde termina la puerta antigua A1 y después transforma cada hito.'
  },
  red: {
    title: 'El camino hasta el primer golpe de agua',
    brief: 'Esta vez el jardinero encendió la grabadora en la puerta del reloj. La cinta anterior empezaba ya en el banco. Aquí interesa el recorrido largo, desde la puerta hasta el primer golpe de agua detrás del muro. El plano muestra dos caminos de cuatro paradas. Escuchad qué rozó al pasar y qué barandilla quedó al otro lado.',
    task: 'Traza, en orden, las cuatro paradas desde la puerta del reloj hasta donde se oye por primera vez el surtidor.',
    bodies: {
      red: 'Reloj — Seto de boj — Curva sur — Fuente.\nReloj — Fuente — Olmos — Curva sur.\nSeto de boj — Olmos.\nSeto de boj — Umbráculo — Vivero.\nCada tramo de la lista era transitable en ambos sentidos aquel día. El jardinero siguió un camino sin repetir paradas.'
    },
    retry: 'Traza los dos recorridos de cuatro paradas que llegan por primera vez a la fuente. La grabación permite descartar el que pasa por la barandilla de madera.'
  },
  copias: {
    brief: 'El conserje tiene dos avisos de llegada y un cuaderno con las copias que remitió el archivo. Enric y Lia acudieron a la cita. Averiguad dónde está cada persona y qué línea dejó de copiarse al llegar al pliegue. El original sigue cerrado en conserjería.',
    task: 'Elige tres anotaciones para el acta: dónde espera Lia, dónde espera Enric y qué se perdió al preparar uno de los recordatorios.',
    corroboration: {
      prompt: '¿Qué dos fuentes permiten cotejar lo que recibió cada persona con lo que describió al llegar?',
      answer: ['dos','copias']
    },
    retry: 'La barandilla, los azulejos y el cartel pintado identifican lugares distintos. Compara después el texto de cada recordatorio con la descripción que dejó su destinatario.'
  },
  plantilla: {
    brief: 'Han de guardar de nuevo las cartas. Queda una tarea: registrar el banco de modo que pueda localizarse si la placa vuelve a cambiar de lugar. Tomad las cuatro casillas del impreso y rellenadlas con el folleto, la orientación de los planos y lo que se trasladó en 2004.',
    task: 'Completa la ficha del banco en el orden del impreso. Contrasta cada pieza con el parte de conservación.',
    bodies: {
      norma: 'Parte de conservación. La placa metálica llegó a los olmos en 2004 separada del asiento. El cartel se instaló ocho años después. La cerámica siguió empotrada en el suelo y mira hacia la base de la torre. El antiguo paseo figura en el folleto de la primera investigación.'
    },
    corroboration: {
      prompt: '¿Qué dos fuentes de esta mesa acreditan el orden de inscripción y el destino físico de las piezas?',
      answer: ['plantilla','norma']
    },
    retry: 'El impreso asigna un dato distinto a cada hueco. Usa el parte de conservación para distinguir lo que fija la posición del banco de lo que acabó en otro paseo.'
  }
};

// La pasarela evita que la longitud por sí sola revele el recorrido. El grafo
// del instrumento y la lista de senderos deben describir los mismos tramos.
function completeMap(instrument) {
  const edges = instrument?.data?.edges;
  if (!edges || edges.some(pair => pair.includes('seto') && pair.includes('olmos'))) return instrument;
  return {...instrument, data:{...instrument.data, edges:[...edges,['seto','olmos']]}};
}

export function jardinStages(stages) {
  return stages.map(stage => {
    const key = stage.materials.find(item => Object.hasOwn(revisions,item.id))?.id;
    if (!key) return stage;
    const {bodies, ...changes} = revisions[key];
    const materials = bodies ? stage.materials.map(item =>
      Object.hasOwn(bodies,item.id) ? {...item,body:bodies[item.id]} : item
    ) : stage.materials;
    return {
      ...stage, ...changes, materials,
      ...(key === 'red' && stage.instrument ? {instrument:completeMap(stage.instrument)} : {})
    };
  });
}
