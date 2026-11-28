// Las claves coinciden con los materiales y opciones ya guardados en el juego 7.
const revisions = {
  prestamos: {
    brief: 'En el fotoclub han aparecido una tira suelta y la grabación de un obturador. El mismo modelo salió en más de una fecha. Cruza el sonido y el borde de la película con el libro de préstamos. La fecha se oye en el mensaje del fotógrafo. El laboratorio necesita tres datos para localizar la hoja.',
    task: '¿Qué caja, hoja y fecha hay que anotar en la solicitud al laboratorio?',
    roles: {'anexo-audio': 'B', 'anexo-visual': 'A', 'anexo-web': 'A'},
    retry: 'Escucha qué sucede con una sola pulsación. Comprueba el borde de la tira y vuelve a la fila que coincide con la fecha del mensaje.'
  },
  deriva: {
    brief: 'Seis tiras descansan sobre la mesa. Cuatro muestran una misma pelota a la deriva durante el rescate. Dos imágenes pertenecen a otros días. Identifica qué observación hizo el fotógrafo al borde de cada toma y contrástala con el croquis de la corriente.',
    observations: {
      contacto: 'Tira | Detalle del margen | En la escena\nDuna | La pelota rayada toca la boya amarilla. | Un uniforme se retira. El bañista se acerca al niño.\nVela | La pelota rayada roza la roca blanca. | Una mano descuelga el aro.\nMiel | La pelota rayada alcanza la cadena exterior. | El bañista remolca al niño. En el cristal se refleja alguien que regresa por el paseo.\nTiza | La pelota rayada pasa junto al poste verde. | En el cristal, una manga a rayas y las manos que ajustan el aro al niño.\nPez | Una pelota pintada sobre una tabla desconchada. | El borde lleva el marco de una postal de otro verano.\nAzul | Una pelota descansa en una balda del quiosco. | El sello tiene fecha del día siguiente.'
    },
    retry: 'Distingue la pelota que flota de la pintada y de la que está en la balda. Sigue su recorrido en el croquis antes de ordenar las tiras.'
  },
  puestos: {
    title: 'Cuatro testigos frente al cristal',
    brief: 'Los cuatro testigos cambiaron de puesto a las 17:25 del reloj del paseo. El reloj de la cámara llevaba otro ajuste. Averigua a qué lado del relevo cayó cada toma y cruza el parte de servicio con la visibilidad de los puestos.',
    task: 'Asigna un testigo a cada toma. Primero, quien podía ver cómo se colocó el aro. Después, quien podía ver la llegada a la escalerilla.',
    mode: 'order',
    answer: ['rosa','toni'],
    observations: {
      declaraciones: 'Testigo | Hasta el relevo | Desde el relevo\nRosa | B · Banco alto | L · Lavadero\nCelia | L · Lavadero | B · Banco alto\nToni | P · Patio de bebidas | C · Chiringuito\nMarcos | C · Chiringuito | P · Patio de bebidas\nCada testigo firmó su cambio de puesto a las 17:25, hora del paseo.'
    },
    retry: 'Convierte las horas de las dos tomas al reloj del paseo. Busca a cada testigo en el turno correspondiente y comprueba qué podía ver desde allí.'
  },
  franjas: {
    brief: 'El diario reservó diez centímetros para un positivo de doce. Desplaza la ventana de recorte sobre las franjas y compárala con el ejemplar impreso. Después comprueba en la ficha de la plancha en qué paso se perdió el reflejo. El encuadre y el momento de la pérdida son dos deducciones distintas.',
    retry: 'La ventana tiene que explicar todos los detalles visibles en el ejemplar. Consulta también la copia anterior a la composición.'
  },
  manga: {
    brief: 'Darío espera un pie de foto para la vitrina. El parte de vestuario permite poner nombre a la manga reflejada. Recupera después la secuencia y la prueba de composición para atribuir cada intervención y explicar qué ocurrió al imprimir. Firma únicamente las tres afirmaciones que puedes documentar.',
    task: '¿Qué tres afirmaciones puede publicar el fotoclub sobre la primera ayuda, la llegada a tierra y el recorte del diario?',
    options: {
      alba: 'Alba ajustó el aro al niño antes de que el bañista lo alcanzara.',
      hombre: 'El bañista llevó al niño, ya sujeto por el aro, hasta la escalerilla.',
      montaje: 'El reflejo del uniforme se perdió al componer la página del diario.',
      solo: 'El bañista colocó el aro al llegar a la boya.',
      nora: 'La manga que se ve en la última toma corresponde al momento de colocar el aro.',
      intencion: 'El fotógrafo ya había cortado el positivo cuando lo entregó al editor.'
    },
    retry: 'Distingue el gesto de colocar el aro del regreso por el paseo. La secuencia, el vestuario y la prueba de composición acreditan hechos distintos.'
  }
};

export function fotoclubStages(stages) {
  return stages.map(stage => {
    const key = stage.materials.find(material => Object.hasOwn(revisions, material.id))?.id;
    if (!key) return stage;
    const {roles, observations, options, ...changes} = revisions[key];
    return {
      ...stage,
      ...changes,
      materials: stage.materials.map(material => {
        if (roles?.[material.id]) return {...material, role:roles[material.id]};
        if (observations?.[material.id]) return {...material, body:observations[material.id]};
        return material;
      }),
      options: options
        ? stage.options.map(option => ({...option, label:options[option.id] ?? option.label}))
        : stage.options
    };
  });
}
