// Los sellos de la edición, el diario de la partida y los dos finales siguen
// usando los identificadores originales. Las horas de los billetes son oficiales.
const documentos = {
  'Cinta del paso':'Carrete entregado por la guardabarrera. En la caja anotó «martes, desde la caseta». El magnetófono tenía un contador de arrastre. La hora que figura en la caja es la de entrega al archivo.',
  'Tira de fotografías':'La fotógrafa guardó los contactos en un sobre de la oficina. Se soltó la cinta que los unía y aparecieron dos recortes sueltos en la misma carpeta. Las palabras a lápiz son nombres de papel de laboratorio.',
  'Billetes de la línea':'El billetero reconoce el troquel de su máquina. Una muesca queda en el billete del viajero y la otra en la matriz. Los dos originales están en fundas separadas para evitar que la tinta se transfiera.',
  'Parte del relojero':'La hoja de trabajo conserva el dibujo de la esfera y una nota del relojero: «Anotar por separado lo que se veía desde la calle y lo que comprobé al abrir la caja del mecanismo».'
};

const etapas = {
  senal: {
    brief:'La ventanilla conserva dos declaraciones y dos matrices sin hora. En la sala del reloj hay un certificado anterior a la venta. Cada aparato reaccionó de forma distinta a la señal oficial. Empareja cada declaración con su instrumento y calcula qué hora se debe anotar junto a cada matriz.',
    task:'Anota las dos horas oficiales de las observaciones, una para Mercado y otra para Talleres.',
    textos:{
      matriz:'Destino impreso | Comprobación material\nMercado | La guardabarrera reconoció la muesca de este billete cuando entregó su nota.\nTalleres | La muesca de esta matriz encaja con el billete que la pasajera llevaba al bajar.\nLa caja de archivo está numerada por llegada. El orden de los papeles dentro de la caja carece de valor horario.'
    },
    opciones:{qa:'Talleres · 18:17',ba:'Mercado · 17:59',qb:'Talleres · 18:09',bc:'Mercado · 18:03',to:'Mercado · 18:05',qc:'Talleres · 18:11'},
    corroboration:{prompt:'¿Qué dos fuentes permiten convertir la hora que vio cada testigo en una hora oficial?',answer:['senal','pasajeros']},
    fieldLink:{items:['senal','pasajeros'],objective:'Empareja las notas dictadas con el certificado del aparato que miró cada persona.',finding:'La desviación pertenece al aparato. Si adelantaba en la señal del certificado, resta ese adelanto al leer la nota del testigo.'},
    retry:'Parte de la misma señal oficial de las 17:50. Comprueba en qué sentido se desvía cada aparato, aplica la corrección a la hora que dictó quien lo miraba y vuelve a asociar el resultado con la parada.'
  },
  circuito: {
    brief:'Después de Mercado se abren tres recorridos para el autobús. En el plano, los tres caben en el mismo intervalo si no hay ninguna incidencia. Ese martes había una obra, una restricción de paso y una galga que limitaba el acceso al muelle. Reconstruye el recorrido efectivo del vehículo que consta en los billetes.',
    task:'Traza desde Mercado los cuatro puntos por los que pasó el vehículo hasta Talleres. Comprueba en la hoja del martes cada tramo que quieras utilizar.',
    textos:{
      circuito:'MERCADO, ESTE → Plaza del Corcho (1 min).\nDesde Corcho parten tres ramales, con estos tiempos de marcha sin paradas:\n• ordinario → barrera principal (2 min) → Talleres (3 min);\n• auxiliar → Puente de Barcas (2 min) → Dársena (1 min) → Talleres (2 min);\n• largo → Viñedos (2 min) → Dársena (1 min) → Talleres (2 min).\nDesde Mercado sale también una pasarela hasta Dársena. Su ficha está en el parte de servicio del martes.',
      trafico:'Parte del martes | Estado o condición de paso\nBarrera principal | Cerrada a vehículos durante las dos ventas.\nPuente de Barcas | Admite sin espera únicamente vehículos con la galga verde perforada.\nCarretera de Viñedos | Obras en la entrada. Tras los minutos de marcha del plano, hay que añadir al menos dos minutos de espera obligatoria.\nPasarela del convento | Pilonas fijas; paso exclusivamente peatonal.',
      sello:'Billete | Hora oficial | Parada | Vehículo y galga\n724 | 18:03 | Mercado, orilla este | Coche 16, perforación verde.\n729 | 18:09 | Talleres, orilla oeste | Coche 16, perforación verde.\nLos dos billetes salieron del mismo aparato instalado a bordo. El color corresponde al chasis autorizado y no a la tarifa del viajero.'
    },
    corroboration:{prompt:'¿Qué dos documentos dan la duración de los tramos y las restricciones que se aplicaban a esos tramos el martes?',answer:['circuito','trafico']},
    fieldLink:{items:['circuito','trafico'],objective:'Superpón al plano las condiciones del servicio del martes. Comprueba en los billetes qué galga llevaba ese vehículo.',finding:'El plano solo cuenta los minutos de marcha. En la ruta de las obras la espera se suma al tiempo de marcha, incluso cuando el autobús puede circular.'},
    retry:'Suma el primer minuto hasta Corcho en los tres recorridos. Añade la espera de las obras, descarta los pasos cerrados o peatonales y compara el color exigido con el que consta en los billetes.',
    success:'Del Mercado al Corcho transcurrió un minuto. El coche 16 estaba autorizado en el auxiliar: dos minutos al Puente de Barcas, uno a Dársena y dos a Talleres. La espera en Viñedos habría retrasado la segunda venta como mínimo hasta las 18:11.'
  },
  marcas: {
    brief:'Las marcas del carrete expresan el tiempo transcurrido desde el comienzo de la cinta. En la central hay varios sucesos fechados. Escoge una señal reconocible en ambos registros, ajusta su hora oficial y deja que las otras dos marcas se desplacen con ella.',
    task:'Ajusta la cinta y elige la cronología oficial de las tres maniobras, por este orden: barrera cerrada, timbre del autobús y arranque de subida.',
    // Cada mitad deja varias cronologías candidatas. El sensor fija un punto;
    // los dos intervalos de cinta fijan los restantes.
    opciones:{a:'18:01 · 18:06 · 18:10',b:'18:02 · 18:06 · 18:11',c:'18:01 · 18:05 · 18:10',d:'18:01 · 18:06 · 18:11',e:'18:03 · 18:07 · 18:12'},
    textos:{
      central:'Hora oficial | Registro recibido | Operación certificada\n18:03:00 | Máquina del coche 16 | Venta en Mercado.\n18:05:00 | Sensor auxiliar | Comprobación del indicador por el operador.\n18:06:00 | Sensor auxiliar | El conductor del coche 16 confirma su timbre en el puente.\n18:07:00 | Sensor auxiliar | Confirmación de recepción del mensaje por la oficina.\n18:09:00 | Máquina del coche 16 | Venta en Talleres.\nEl registro distingue la emisión de una señal, la prueba del equipo y el momento en que alguien acusó recibo.'
    },
    fieldLink:{items:['marcas','central'],objective:'Determina qué maniobra está identificada tanto en el contador continuo como en un asiento oficial de la central.',finding:'Puedes desplazar la escala del carrete entera hasta hacer coincidir el timbre con su emisión registrada. Las distancias entre marcas deben conservarse.'},
    retry:'Busca la emisión del timbre del coche 16: el ensayo del sensor y su acuse posterior son otros sucesos. Coloca la emisión bajo el contador de esa misma señal y conserva la distancia a las otras dos marcas.'
  },
  cortes: {
    brief:'Han llegado cinco contactos para una funda de tres. El laboratorio anotó el sello, los bordes y el fondo de cada imagen; la fotógrafa describió su cámara y las dos vistas que se confunden al mirar el cristal. Empalma las marcas de borde, identifica la cámara y descarta la toma que devuelve el autobús a la orilla de salida.',
    task:'Monta los tres contactos del martes en orden de exposición. Identifica la cámara del sobre y distingue la ventanilla de Talleres del cristal de Mercado.',
    textos:{
      cortes:'Fragmento | Sello | Borde de entrada | Borde de salida | Lo que muestra la foto\nNIEVE | media luna | liso | tres muescas | toldo de fruta, coche bajo la torre; barrera horizontal.\nSAL | sol | liso | tres muescas | toldo de fruta, coche bajo la torre; barrera horizontal.\nTIZA | media luna | tres muescas | dos muescas | montante del puente, coche junto al emisor; barrera horizontal.\nCAL | media luna | dos muescas | liso | dos ventanas estrechas, barrera iniciando la subida; en la esfera se leen las seis.\nYESO | media luna | dos muescas | liso | una ventana redonda, barrera iniciando la subida; en la esfera se leen las seis.',
      libreta:'Sobre del martes | Cámara fija de la caseta: sello de media luna. La portátil del muelle deja un sol.\nMargen de entrada | El sello va arriba. Una muesca de salida coincide con la misma muesca de entrada del siguiente fragmento. Los extremos de la tira terminan en corte liso.\nFondo al este | Una sola ventana redonda en la fachada de Mercado.\nFondo al oeste | Dos ventanas estrechas en la fachada de Talleres.\nLa última toma se disparó al arrancar el motor de apertura. El relojero ajustó después la torre, dentro de ese mismo minuto.'
    },
    corroboration:{prompt:'¿Qué dos piezas conservan las marcas de los cortes y la identificación de las cámaras y de ambas fachadas?',answer:['cortes','libreta']},
    fieldLink:{items:['cortes','libreta'],objective:'Acerca la libreta a los cinco contactos. Une bordes compatibles y busca dos tiras del mismo tamaño que todavía puedas confundir.',finding:'El sello identifica el aparato y el recorte del borde solo permite encajar las fotografías. Para distinguir los dos candidatos al último hueco debes identificar la fachada que se ve detrás del autobús.'},
    retry:'Hay dos comienzos con las mismas tres muescas: decide entre ellos por el sello. El contacto intermedio termina con dos muescas. Para el último hueco, contrasta la fachada con la orilla en la que terminó el viaje.',
    success:'La tira sigue al coche desde el toldo de Mercado hasta las ventanas de Talleres, pasando por el emisor del puente. En la última toma, la barrera acaba de iniciar la subida y la esfera de la torre todavía señala las seis.'
  },
  pliego: {
    brief:'La ficha enviada a imprenta mezcló el tiempo del trayecto con el del mecanismo, tomó una hora de quiosco por oficial y recortó la declaración de la pasajera. La oficina conserva por separado el texto de las voces y los comprobantes oficiales. Compón tres líneas verificables para el lector y después decide qué declaración íntegra acompañará la corrección.',
    task:'Firma tres anotaciones en el parte de rectificación. Contrasta la memoria de las voces con los comprobantes, y comprueba qué se ve realmente en la última fotografía.',
    textos:{
      pliego:'Comprobante | Asiento validado por secretaría\nBilletes 724 y 729 | Mercado a las 18:03; Talleres a las 18:09. Galga verde del coche 16 en ambos originales.\nHoja de ruta | En el recorrido autorizado: un minuto al Corcho, dos al Puente de Barcas, uno a Dársena y dos a Talleres.\nSensor | A las 18:06 se emitió la señal del coche 16 en el auxiliar. La central confirmó recepción un minuto después.\nCertificado | El quiosco marcó las 17:54 cuando la señal oficial dio las 17:50. Su reloj conservó el mismo ritmo.\nImprenta | En la edición de archivo la cita literal conserva la lectura que dictó el testigo. La hora oficial calculada se imprime fuera de las comillas.',
      archivo:'Ficha del negativo | CAL. La barrera empezaba a alzarse y en la torre todavía se leían las seis.\nNota del relojero | Puso la torre en hora unos segundos después de esa toma.\nInstrucciones de la oficina | Cada línea pública debe atribuir su dato al aparato, documento o testigo que lo registró. Las dos personas autorizaron adjuntar su declaración íntegra a la ficha corregida.'
    },
    opciones:{
      mis:'Ruta y timbre. El acuse de la central, un minuto después de la señal del coche, fecha el paso por Dársena y es el instante que se debe publicar como timbre.',
      rut:'Ruta y timbre. El coche alcanzó el Puente de Barcas tres minutos después de Mercado. La hora que fecha el timbre es la de emisión del sensor.',
      son:'Dos relojes. El cierre ocurrió un minuto antes de la venta de Mercado y el arranque de subida dos minutos después de la de Talleres.',
      pac:'Dos relojes. El expediente debe citar a la pasajera diciendo «18:09 en el quiosco», porque esa es la hora de llegada una vez hecha la conversión.',
      tor:'Pie de foto. En el comienzo de la subida seguían viéndose las seis. Puede anotarse la hora oficial al margen y conservar literalmente la lectura que dictó la pasajera.',
      bil:'Pie de foto. El último negativo se tomó en la subida después de poner en hora la torre, de modo que su esfera ya permite fechar la toma.'
    },
    corroboration:{prompt:'¿Qué dos fuentes permiten pasar de los índices que dicta la guardabarrera a la hora oficial del timbre y compararla con las ventas?',answer:['acta','pliego']},
    fieldLink:{items:['acta','pliego'],objective:'Pon la voz de la guardabarrera junto a los asientos de secretaría y marca un sonido que los dos registraran.',finding:'Los índices que dicta la guardabarrera miden cinta transcurrida. Secretaría anotó la emisión del timbre y su acuse por separado. Únicamente la emisión pertenece a la cronología de la maniobra.'},
    retry:'Comprueba qué se fechó en el sensor, a qué distancia están las dos maniobras en la cinta y cuándo se corrigió la torre respecto a la foto. Al citar un testimonio conserva las palabras dictadas.',
    success:'El archivo acepta tres líneas: el itinerario por el auxiliar, las dos maniobras del paso ordinario y una foto en que la torre todavía marca las seis. Queda decidir desde qué ventanilla se contará esta rectificación.'
  }
};

function revisarEtapa(stage) {
  const material=stage.materials?.find(item=>Object.hasOwn(etapas,item.id));
  if (!material) return stage;
  const {textos,opciones,...revision}=etapas[material.id];
  return {
    ...stage,...revision,
    materials:stage.materials.map(item=>textos?.[item.id] ? {...item,body:textos[item.id]} : item),
    options:stage.options.map(item=>opciones?.[item.id] ? {...item,label:opciones[item.id]} : item)
  };
}

function ensayoMatinal(fieldTool) {
  if (fieldTool?.instrument?.title!=='El minuto que no pertenece al expediente') return fieldTool;
  return {...fieldTool,instrument:{
    ...fieldTool.instrument,
    brief:'La semana anterior al viaje se ensayó la parada de un reloj de repuesto. Para abrir el cajón del taller, junta el número de la última ficha anterior a la parada con el de la primera ficha posterior. Busca en las dos hojas.',
    note:'La central dio por parado el reloj de repuesto desde las 10:00 hasta las 10:11, ambos minutos incluidos. Durante el ensayo, el reloj de fichar de la caseta adelantaba tres minutos y el de fichar de la oficina atrasaba dos. Los relojes de fichar siguieron marchando.',
    tables:[
      {caption:'Caseta del puente',headers:['Hora que marcaba la caseta','Ficha'],rows:[['10:02','43'],['10:03','16'],['10:13','36']]},
      {caption:'Oficina municipal',headers:['Hora que marcaba la oficina','Ficha'],rows:[['09:55','72'],['10:09','24'],['10:10','58']]}
    ]
  }};
}

export function oficinaStory(story) {
  if (story?.id!==12 || !Array.isArray(story.hour?.stages)) return story;
  const hipotesis={
    h1:'La barrera abierta permitió el paso del autobús por el cruce ordinario antes de la segunda venta.',
    h2:'Los billetes, la señal del vehículo y las imágenes encajan en un mismo viaje sin que la guardabarrera tuviese que abrir su paso.',
    h3:'Los billetes corresponden a dos coches distintos. La torre hizo parecer que los testigos recordaban un único viaje.'
  };
  return {
    ...story,
    intro:'En tu primer turno de archivo, la guardabarrera deja un carrete, el billetero vacía su talonario y una pasajera trae una foto sin sobre. Los tres quieren corregir la ficha del martes. La barrera seguía bajada, el autobús apareció en la otra orilla y, en la foto de la pasajera, la torre aún marcaba las seis. La imprenta espera la rectificación al cierre de la oficina.',
    roles:['Custodias la sala del reloj. Conservas la calibración, los partes de circulación, los índices de la cinta y los contactos sin clasificar.','Custodias la ventanilla del archivo. Tienes las lecturas que dictaron los testigos, el plano, los acuses y la libreta de la fotógrafa.'],
    solo:'Las dos carpetas están a tu disposición en Evidencias. Contrasta los aparatos de la sala del reloj con las notas y los documentos de ventanilla.',
    challengePrompt:'Reconstruye el trayecto y las maniobras del martes. Decide después qué rectificar en la ficha y qué lectura del testigo debe conservarse literalmente.',
    evidenceCards:story.evidenceCards?.map(card=>documentos[card.title] ? {...card,body:documentos[card.title]} : card),
    fieldTool:ensayoMatinal(story.fieldTool),
    hypotheses:story.hypotheses?.map(item=>hipotesis[item.id] ? {...item,label:hipotesis[item.id]} : item),
    hints:['Separa tres clases de anotación: lectura de un reloj, tiempo transcurrido y hora de recepción de un mensaje. Antes de comparar dos datos identifica qué aparato los produjo.','Empareja la emisión del timbre en el puente con su marca en el carrete. Conserva los intervalos al reconstruir la bajada y la subida; comprueba la última foto por sus bordes y por la fachada que quedó detrás del autobús.'],
    deduction:'El coche 16 vendió en Mercado a las 18:03 y en Talleres a las 18:09. En medio pasó por el Puente de Barcas; el sensor fechó allí su timbre a las 18:06. El cierre del paso ordinario fue a las 18:02 y el arranque de subida a las 18:11. La esfera seguía marcando las seis al tomar la última foto, segundos antes de su ajuste. Los tres relatos describen un mismo viaje desde tres lugares distintos.',
    hour:{...story.hour,stages:story.hour.stages.map(revisarEtapa)}
  };
}
