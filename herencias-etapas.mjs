// Revisión del expediente de las dos cocinas. Los IDs de la edición original
// siguen identificando objetos, decisiones, fuentes y etapas guardadas.
const revisions = {
  sol: {
    brief: 'Lucía y Mara dejaron dos dibujos sin firmar. La maqueta sitúa las ventanas y las pilas; los dibujos conservan las manillas y las letras que vieron las niñas. Comparad la vista desde cada extremo con la declaración de su autora para devolver a cada hoja su pie de foto.',
    task: 'Elige un pie para la hoja gris y otro para la ocre. En los dos deben encajar el nombre, la cocina y la forma de mirar.',
    options: {
      a:'Gris: Lucía, desde Olmo, por reflejo del depósito.',
      b:'Gris: Lucía, desde Hiedra, por reflejo del depósito.',
      c:'Ocre: Mara, desde Hiedra, mirando los tejados directamente.',
      d:'Ocre: Mara, desde Olmo, mirando los tejados directamente.',
      e:'Ocre: Lucía, desde Hiedra, por reflejo del depósito.',
      f:'Gris: Mara, desde Olmo, mirando los tejados directamente.'
    },
    retry:'Comprobad por separado a qué lado de la casa se ve cada paisaje y qué detalle del dibujo distingue un espejo de una ventana.'
  },
  pasos: {
    brief:'La bolsa entró por Hiedra y Mara firmó la entrega en Olmo cinco minutos después. La tira de la panadería sitúa a la repartidora en el centro, pero hasta allí se podía llegar por más de una puerta. El parte del miércoles permite descartar los pasos que estaban cerrados en esos cinco minutos.',
    task:'Traza las cuatro estancias visitadas después de entrar en Hiedra. La última debe ser la cocina donde firmó Mara.',
    bodies:{
      pasos:'Cada flecha es una puerta que existía aquel miércoles. Se podía atravesar en ambos sentidos cuando estaba abierta.\nPortal este ↔ cocina Hiedra ↔ lavadero ↔ cuarto central ↔ despensa ↔ cocina Olmo ↔ portal oeste.\nAtajos: Hiedra ↔ jardín ↔ despensa. Jardín ↔ cuarto central. Lavadero ↔ cocina Olmo por la puerta de chapa.',
      horas:'Puerta de chapa | miércoles 11:20 | precintada hasta el viernes\nPaso del jardín a despensa | miércoles 14:10 | cerrado hasta las 17:40\nPuerta del jardín al cuarto central | miércoles 14:05 | precintada hasta las 16:05\nPortal oeste | miércoles 13:00 | cerrado hasta las 18:20\nCerraduras interiores del cuarto central | miércoles 15:00 | llaves disponibles hasta las 16:30. Los precintos de obra prevalecen.',
      tira:'15:38. Entrega de una bolsa con anís en Hiedra por el portal este. A las 15:43, Mara firma la misma bolsa en la mesa de Olmo. La panadera dejó anotado: «Me crucé con el cubo en el cuarto central; seguí con la bolsa hasta la cocina, sin volver a salir a la calle». El jardín quedaba dentro de la finca.'
    },
    corroboration:{prompt:'¿Qué dos registros permiten pasar de los trayectos posibles a un recorrido transitable en los minutos de la entrega?',answer:['pasos','horas']},
    retry:'Sigue sólo las puertas dibujadas y contrástalas con las incidencias vigentes entre las 15:38 y las 15:43. Un precinto en una puerta no cierra todas las demás del mismo cuarto.'
  },
  impulsos: {
    brief:'En el armario queda un ramal unido al pulsador de prueba. El instalador registraba la respuesta eléctrica en un cuaderno y marcaba la porcelana por el reverso. Años después se cambiaron los manguitos. Cotejad el sonido y el grabado antes de identificar el borne.',
    task:'Consulta «Cuaderno de continuidad» y «Placa de los bornes» en Evidencias. ¿Qué borne coincide con la cadencia del ensayo y con el grabado del reverso?',
    retry:'Parte de una sola pulsación. Separa los bornes compatibles con lo que oyes de los compatibles con lo que ves en el reverso. Busca la intersección.'
  },
  corte: {
    brief:'Unas marcas quedaron ocultas bajo el papel. Otras lo atraviesan. El corte de la jamba muestra qué trabajo se hizo sobre qué otro. Los partes del taller tienen letras y carecen de fecha. Relacionad las operaciones con sus letras y reconstruid la secuencia de la obra.',
    task:'Ordena los cuatro partes del más antiguo al más reciente. Asigna a cada trabajo su referencia de taller.',
    options:{m:'Parte M',p:'Parte P',t:'Parte T',r:'Parte R'},
    bodies:{
      carta:'«En casa hablábamos de la obra como si todo se hubiera hecho el mismo verano. Cuando nos mudamos ya estaban el papel verde, el tabique y el rodapié. Guardamos los cuatro partes, aunque ninguno lleva fecha».'
    },
    corroboration:{prompt:'¿Qué fuentes enlazan la posición física de las capas con las letras de los cuatro partes?',answer:['corte','cargos']},
    retry:'Una perforación atraviesa algo que ya existía. Una capa intacta es posterior a la marca que tapa. Usa estas relaciones para ordenar las operaciones y después sustituye cada una por la letra de su parte.'
  },
  ficha: {
    task:'Firma tres asientos del acta: uno sobre la entrega de pan, otro sobre las capas y otro sobre el ensayo de los portales. Cada afirmación debe poder reconstruirse al cotejar los anexos.',
    bodies:{
      ficha:'Anexos del aparejador\nREPARTO · Desde Hiedra se entraba en el lavadero o en el jardín. Desde el jardín había un paso a despensa y otro al cuarto central. Desde el lavadero se podía llegar a Olmo por la puerta de chapa o atravesar el cuarto central y la despensa.\nPARED · El cerco de la jamba corta el papel verde. Una franja de ese papel continúa por detrás del cerco.\nINSTALACIÓN · En el parte de recepción, cada fila corresponde a un solo ensayo. La segunda y la tercera columnas registran la señal de los portales este y oeste, respectivamente.',
      firmas:'Cotejo de originales\nMara firmó en Olmo a las 15:43 la bolsa recibida en Hiedra a las 15:38. El portal oeste y la puerta de chapa seguían cerrados. Los pasos desde el jardín al cuarto central y a la despensa permanecieron cerrados durante toda la entrega.\nLa cata muestra el taladro del cable bajo una zona intacta del papel verde.\nEn el parte de 1973, la fila del tirador de servicio lleva dos marcas: una en la segunda columna y otra en la tercera.'
    },
    retry:'Separa lo que demuestra el croquis, lo que demuestra una superposición de capas y lo que significan dos marcas dentro de una misma fila.'
  }
};

export function herenciasStages(stages) {
  return stages.map(stage=>{
    const key=stage.materials.find(material=>Object.hasOwn(revisions,material.id))?.id;
    if(!key)return stage;
    const {bodies,options,...changes}=revisions[key];
    return {
      ...stage,...changes,
      materials:bodies ? stage.materials.map(material=>Object.hasOwn(bodies,material.id)
        ? {...material,body:bodies[material.id]} : material) : stage.materials,
      options:options ? stage.options.map(option=>({...option,label:options[option.id]??option.label})) : stage.options
    };
  });
}

const documentBodies = new Map([
  ['Plano de Lucía', '«Sobre papel de envolver dibujé la hilera de azulejos azules que había junto a la pila. Cuando el cristal se empañaba, seguía las juntas con un dedo. Sigo recordando el olor del jabón».'],
  ['Plano de Mara', '«Me sentaba en el alféizar con una rodilla recogida. En mi cocina también había un azulejo azul. Cuando lo pinté de memoria, le dejé un pequeño desconchón en la esquina».'],
  ['Factura del instalador', '1973. Instalación de avisos en los portales este y oeste. El instalador cobró por separado el material y la visita de comprobación. Los resultados quedaron en el parte de recepción.'],
  ['Expediente de reforma', 'La propiedad pidió guardar las muestras retiradas al reformar el paso de servicio. Los partes se archivaron por oficio. Ninguno lleva fecha.']
]);

export function herenciasStory(story, stages) {
  return {
    ...story,
    evidenceCards: story.evidenceCards?.map(card=>documentBodies.has(card.title)
      ? {...card,body:documentBodies.get(card.title)} : card),
    deduction: 'El depósito reflejado sitúa a Lucía en Hiedra y los tejados sitúan a Mara en Olmo. El recibo, las puertas y sus horarios explican cómo llegó el pan por el cuarto de servicio. En el parte de recepción de 1973, el tirador de servicio hizo responder a los dos circuitos en un mismo ensayo. Las hermanas podían oír la llamada desde lados distintos de la pared.',
    hour: {...story.hour,stages:herenciasStages(stages)}
  };
}
