// La final se reconstruye con los identificadores de la edición publicada.
// Las grabaciones y sus transcripciones se conservan juntas.
const documentos = {
  'Cuaderno de Alba': 'Hay roces de lápiz en las páginas enfrentadas del cuaderno. Alba dibujó las bases de sus fichas para reconocerlas después. Entre las dos mitades de la final dejó una página en blanco con la palabra «descanso».',
  'Cuaderno de León': 'León pegó un talón por cada ficha que presentó al árbitro. En varios márgenes anotó otros movimientos con la misma tinta. El sello del talón permite distinguir lo entregado de lo que siguió sobre la mesa.',
  'Cartel de la rifa': 'Los niños del club eligieron los dieciséis dibujos. Bajo cada pieza se ocultaba una casilla pintada. Un pequeño marco de madera sigue clavado al suelo en el lado desde el que miraba la grada.',
  'Acta del club': 'Se conserva el orden del día de aquella tarde. Después de la final, los socios debían decidir si la sala donde Alba y León daban clase los miércoles pasaría a usarse como almacén.'
};

const registroFinal = {
  id:'talon', role:'B', kind:'ledger', label:'Resguardos de secretaría',
  body:'Folio | Anotación al recibirlo\n34 | Entró una hoja doblada con tres firmas: dos jugadores y una alumna. El resguardo lleva sello de recepción del club.\n43 | Llegó una carpeta vacía con una solicitud posterior de copia. El casillero «copia del recuento entregada» quedó sin firmar.'
};

const etapas = {
  mesa: {
    brief:'La reproducción del periódico llegó sin el marco. Alba conserva la plantilla que se veía desde la tribuna. En el archivo de León está el positivo con el punto que trazó la fotógrafa. Orienta la hoja con las dos esquinas reconocibles. Luego lee en la plantilla el dibujo que quedó bajo ese punto.',
    task:'¿Qué dibujo hay bajo el punto de registro al encajar la foto en el tablero oficial?',
    // Si se imprime la coordenada al lado de cada respuesta, quien tiene el
    // positivo puede prescindir por completo del tablero de su compañero.
    etiquetas:{lie:'Liebre',far:'Farol',mol:'Molino',laz:'Lazo',anc:'Ancla'},
    corroboration:{prompt:'¿Qué dos piezas físicas puedes superponer para identificar el dibujo?',answer:['mesa','neg']},
    fieldLink:{items:['mesa','neg'],objective:'Coloca la copia en el marco de la tribuna. Busca dos esquinas que puedas reconocer en ambos objetos.',finding:'Al coincidir las dos esquinas, el registro señala un hueco interior. Lee ese hueco en el tablero pintado.'},
    retry:'El doblez y el dibujo de la esquina opuesta deben encajar a la vez. Localiza después la fila y la columna del punto, como si la hoja estuviera dentro del marco.'
  },
  onda: {
    brief:'En la bandeja hay talones sueltos. Alba calcó los sellos del carril en el que se fueron depositando; León guardó las tiras que identifican a cada jugador y cada pieza. La ranura también imprimía una marca cuando se movía una ficha sin retirarla. Reconstruye el paso de las piezas por la ventanilla del árbitro.',
    task:'Ordena únicamente las cuatro piezas que entraron en la bandeja, desde la primera entrega hasta el cierre de la vitrina.',
    textos:{
      tiras:'Cuaderno | Sellos que llevan las piezas\nLeón, hoja de la primera mitad | Su caballo lleva la espiga. En la página de Alba, el alfil lleva el anillo. Los talones se guardaron por jugador.\nAlba, hoja de la segunda mitad | La torre lleva trébol y el peón lleva aspa. Ambas marcas pasaron por la ranura.\nLeón, hoja de la segunda mitad | El peón lleva media luna. La torre de mi ensayo se quedó en el tablero y su talón carece de sello.',
      marca:'Calco de la ranura de registro, leído de izquierda a derecha. Antes del descanso: anillo, espiga. Después de la campana: trébol, aspa, media luna. Cada sonido de la cinta avanza una marca de esa segunda serie. Las cuatro almohadillas conservan la base de un alfil, un caballo, una torre y un peón. La ranura del casillero de ensayo también imprime una marca, pero carece de almohadilla.',
      tiras:'León | Espiga: caballo. Una anotación sobre mi torre se quedó sin sello.\nAlba | Aspa: peón. Trébol: torre.\nLeón | Media luna: peón. Guardé este talón con la espiga porque los dos son míos.\nAlba | Anillo: alfil. Los talones se guardaron por jugador, no por orden de uso.'
    },
    corroboration:{prompt:'¿Qué dos documentos permiten asignar propietario y pieza a cada marca del carril?',answer:['tiras','marca']},
    fieldLink:{items:['marca','tiras'],objective:'Reúne el calco del carril y los talones. Busca la marca de la ranura que avanzó sin dejar una pieza en la bandeja.',finding:'El carril recoge un movimiento por sonido. La almohadilla solo se hunde cuando entra una pieza. La campana sirve para alinear la cinta y la serie de tres marcas.'},
    retry:'Lee primero los dos sellos anteriores al descanso. Alinea los tres siguientes con los tres sonidos posteriores a la campana. Elimina el sello del clic antes de traducir las otras marcas a piezas.',
    success:'En la vitrina entraron el alfil de Alba y el caballo de León antes del descanso. Después entraron la torre de Alba y el peón de León. El clic intermedio correspondía al avance de un peón que permaneció en el tablero.'
  },
  reglas:{
    brief:'La hoja oficial registra lo que hicieron. En la pizarra, Alba dejó las otras rutas que se podían escoger ese mismo turno. En la carpeta de León hay una tarifa distinta según la ficha utilizada. Ensaya las seis rutas con el contador y decide si alguien tenía una salida ganadora antes de ceder su pieza.',
    task:'Marca las variantes que habrían ganado en el acto según el reglamento de la exhibición.',
    etiquetas:{l3:'L3 · Ensayo de León',a3:'A3 · Ensayo de Alba',l2:'L2 · Ensayo de León',a2:'A2 · Ensayo de Alba',a1:'A1 · Ensayo de Alba',l1:'L1 · Ensayo de León'},
    fieldLink:{items:['variantes','valores'],objective:'Combina la pizarra y la tabla de costes. Sigue una misma ruta desde la primera casilla hasta la cifra final del contador.',finding:'La columna de coste corresponde a la ficha con que se ensayó esa ruta. Dos rutas que comparten un dibujo pueden tener costes distintos.'},
    retry:'Lee la pieza y los dos dibujos de una sola variante. Lleva esos tres valores al contador y compáralo con el objetivo del reglamento. Haz el mismo ensayo con las otras cinco variantes.'
  },
  papeletas:{
    brief:'La escuela conservó el periódico al revés y tres tiras diferentes de la segunda mitad. En la copia de León, las coordenadas de los primeros contactos se anotaron tal como salió impresa. Alba conserva la posición de la primera ausencia al reanudarse la final en el tablero oficial. Reúne las dos mitades y reproduce en el tablero lo que pudo leer Cora desde la grada.',
    task:'Reconstruye la tira de Cora. Toca, en orden, las cuatro casillas oficiales que quedaron a la vista al retirar las piezas.',
    textos:{
      papeletas:'Contacto | Coordenada de la copia impresa | Lo que se ve\nAntes del descanso, tira suelta | D2 | León levanta el caballo. El alfil ya está en la bandeja.\nAntes del descanso, otra tira suelta | D1 | Alba levanta el alfil. El caballo sigue sobre el tablero.\nAnotaciones del impresor | Las coordenadas de esos dos contactos se escribieron sobre la copia girada, con la esquina doblada abajo a la derecha. En el marco oficial esa esquina va arriba a la izquierda.\nMargen de León | En mis notas de ensayo figuran los puntos de partida del alfil, el caballo, la torre y el peón: lazo, uva, nube, ancla.'
    },
    opcionesNuevas:[{id:'c2',label:'C2, molino'},{id:'a1',label:'A1, peonza'}],
    corroboration:{prompt:'¿Qué dos documentos reúnen los contactos de la primera mitad y las tres secuencias candidatas de la segunda?',answer:['papeletas','descanso']},
    fieldLink:{items:['papeletas','descanso'],objective:'Reúne los dos contactos impresos antes de la pausa y las tiras reconstruidas después. Distingue en qué orientación se anotó cada mitad.',finding:'Los dos contactos del periódico se orientan con el doblez. Las tres tiras ya utilizan las coordenadas oficiales. Para escoger una, recupera el ritmo de la cabina y busca su primer hueco en la ampliación.'},
    retry:'Ordena las dos fotos por la pieza que ya está en la bandeja. Gira sus coordenadas al marco oficial. Para las dos últimas, contrasta el primer hueco y el sonido de la cinta que encontrarás en el cuaderno de etapas resueltas.'
  },
  copias:{
    brief:'El periódico ha reservado un hueco para contar la final. En el archivo de Alba hay un índice de dos folios. En la carpeta de León están los resguardos de lo que realmente entró en secretaría. La grabación del presidente recuerda las tres tiras. Comprueba qué se puede atribuir a los jugadores y qué ocurrió con la documentación después de la partida.',
    task:'Elige los tres hechos que se podrían imprimir y cita los dos documentos que acreditan qué se archivó tras la final.',
    textos:{
      copias:'Índice de la secretaría del club\nMARCADOR · Parten de 8; vence quien llega a 12. A1: 5 + 1, coste 2. A3: 4 + 2, coste 3. L1: 1 + 2, coste 1. L2: 5 + 2, coste 3.\nRIFA · En los contactos anteriores al descanso se descubren azulejo y uva. En la ampliación posterior el primer hueco es B2, liebre. C1 corresponde al ancla. El fotógrafo anotó las cuatro casillas de partida en una tira aparte: lazo, uva, nube, ancla.\nORDEN DEL DÍA · Folio 34: escritos de los socios sobre la sala de la escuela. Folio 43: resultado del escrutinio. El índice señala el destino previsto para cada folio; la entrega se acredita con el resguardo.'
    },
    etiquetas:{
      reg:'Alba podía ganar con A1 y León con L2. Las dos trayectorias alcanzaban el umbral del reglamento.',
      voto:'Los tres firmantes certificaron por mayoría la continuidad de la escuela. El folio 34 contiene el resultado de la votación.',
      men:'La petición que leyó la grada quedó registrada entre los escritos sobre el aula. El resguardo de secretaría acredita la entrega.',
      sob:'Tras la campana, el clic separó la retirada del caballo de León y la de la torre de Alba.',
      clic:'Para situar la última retirada en C1 hay que combinar el primer hueco de la imagen con la posición del clic en la cinta.',
      cam:'El club entregó una copia certificada del recuento. El resguardo del folio 43 acredita esa entrega.'
    },
    materialNuevo:registroFinal,
    corroboration:{prompt:'¿Qué documentos juntos distinguen el destino asignado a un folio de la entrega que consta en secretaría?',answer:['copias','talon']},
    fieldLink:{items:['copias','talon'],objective:'Pon el índice junto a los resguardos y empareja los documentos por número de folio.',finding:'Una línea del índice reserva espacio para un resultado. Solo el resguardo permite saber si alguien llegó a entregar esa hoja.'},
    retry:'Vuelve a calcular las dos trayectorias. Para la última retirada necesitas una observación de la sala y un sonido. En secretaría compara el número de folio, lo recibido y la firma que acredita su entrega.',
    success:'Secretaría acepta vuestra reconstrucción. La petición entró en el folio 34 con tres firmas. Para el folio 43 solo queda una solicitud de copia sin atender. Nadie puede certificar cómo terminó la votación.'
  }
};

function revisarEtapa(stage) {
  const clave = stage.materials?.find(material => Object.hasOwn(etapas,material.id))?.id;
  if (!clave) return stage;
  const {textos, etiquetas, opcionesNuevas, materialNuevo, ...cambios} = etapas[clave];
  const materials = stage.materials.map(material => textos?.[material.id] ? {...material,body:textos[material.id]} : material);
  if (materialNuevo && !materials.some(material => material.id===materialNuevo.id)) materials.push(materialNuevo);
  const options = stage.options.map(option => etiquetas?.[option.id] ? {...option,label:etiquetas[option.id]} : option);
  for (const option of opcionesNuevas || []) if (!options.some(item => item.id===option.id)) options.push(option);
  return {...stage,...cambios,materials,options};
}

export function rifaStory(story) {
  if (story?.id!==11 || !Array.isArray(story.hour?.stages)) return story;
  return {
    ...story,
    intro:'Al abrir la vitrina del club, Cora encuentra cuatro almohadillas marcadas y una foto de la final entre Alba y León. El periódico acusa a los finalistas de haber entregado sus piezas a propósito. Antes de que el club cuelgue el recorte, Cora pide que alguien mire aquella tarde desde su asiento en la grada.',
    roles:['Trabajas con el cuaderno de Alba, el tablero oficial y las anotaciones del árbitro. Describe lo que ves para que la otra persona pueda contrastarlo con la copia de la final.','Trabajas con el archivo de León: fotografías, recibos y las notas recogidas desde la grada. Contrasta tus observaciones con el tablero y las anotaciones de Alba.'],
    solo:'Dispones de las dos carpetas. Puedes pasar del tablero y las anotaciones de Alba a las fotografías y recibos del archivo de León desde Evidencias.',
    challengePrompt:'Reconstruye las cuatro retiradas desde el punto de vista de la grada y decide qué propósito explica las jugadas de ambos finalistas.',
    evidenceCards:story.evidenceCards?.map(card => documentos[card.title] ? {...card,body:documentos[card.title]} : card),
    hypotheses:story.hypotheses?.map(option => ({...option,label:{
      h1:'La final servía para que la grada pudiera leer una petición sobre su escuela.',
      h2:'Los jugadores protestaban por el resultado de una votación que ya conocían al sentarse a jugar.',
      h3:'Las cuatro entregas mostraban a la escuela cómo alcanzar el tanteo de victoria durante la exhibición.'
    }[option.id] ?? option.label})),
    hints:['Empareja los dos objetos que registran un mismo gesto desde perspectivas distintas. La campana divide la partida en dos mitades.','En las fotos impresas, vuelve a poner el doblez arriba a la izquierda. Para leer el mensaje de Cora importa el dibujo que apareció al levantar la ficha.'],
    deduction:'Alba y León podían alcanzar los doce puntos. Optaron por retirar alfil, caballo, torre y peón en ese orden. Desde la grada, Cora vio aparecer azulejo, uva, liebre y ancla. Las iniciales formaban AULA. El club recibió la petición de los finalistas y su alumna sobre la sala de la escuela. El resultado de la votación sigue sin documentar.',
    hour:{...story.hour,stages:story.hour.stages.map(revisarEtapa)}
  };
}
