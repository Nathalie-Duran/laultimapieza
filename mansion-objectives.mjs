// These prompts describe the work at each station. The evidence, controls,
// player confirmations and actual answers remain in the authenticated edition.
const objectives = {
  escudo1: {
    goal:'Devuelve los cuatro medallones a sus huecos para abrir el arco.',
    A:['Examina el bordado y coloca los medallones III y IV.', 'Sigue el hilo desde su comienzo. Anota un rasgo de cada motivo y el orden en que aparecen.', 'Describe el recorrido a la otra casa. Pide a tu pareja las marcas del III y del IV y coloca los medallones que encajen.'],
    B:['Examina el bronce y coloca los medallones I y II.', 'Compara las dos marcas de la placa. Anota un rasgo que distinga a cada una y la cifra que lleva.', 'Describe las marcas con sus cifras a la otra casa. Pide a tu pareja el orden de los motivos de la tela y coloca los dos primeros medallones.'],
    together:'¿Qué rasgo permite reconocer cada guardián y qué marca fija su puesto en el arco?'
  },
  figura: {
    goal:'Reconstruye el recuerdo de Elías para completar la fotografía de su hermana.',
    A:['Habla con Elías y escoge la figura de papel.', 'Abre «Lo que recuerda Elías» y fíjate en dónde sitúa el recuerdo. Distingue ese lugar de los demás que menciona.', 'Comunica el lugar a la otra casa. Pregunta qué figura aparece en la foto y escoge esa figura para Elías.'],
    B:['Gira la fotografía y completa el lugar del álbum.', 'Examina «Reverso de la fotografía». Busca el dibujo que acompaña la dedicatoria.', 'Describe la figura a la otra casa. Pregunta qué lugar recuerda Elías y selecciónalo para el pie de foto.'],
    together:'¿Qué figura y qué lugar pertenecen al mismo recuerdo?'
  },
  puerta: {
    goal:'Recupera la llave del pozo y averigua qué puerta abre.',
    A:['Examina la campana y maneja la manivela del pozo.', 'Busca algo aprovechable cerca de la campana. Fíjate en las marcas de la manivela.', 'Prepara la sonda con los materiales que encontréis en ambos patios. Ajusta la manivela a la altura que te indique la otra casa.'],
    B:['Examina el cajón del herrero y guía la sonda hasta la llave.', 'Inspecciona el cajón y busca una referencia de profundidad junto al saliente del pozo.', 'Recoge el material que pueda servir para la sonda. Indica la profundidad y trata de alcanzar la llave cuando esté a la altura correcta.'],
    together:'Una vez recuperada, ¿en qué cerradura encaja la llave?'
  },
  agujaHoras: {
    goal:'Pon los dos relojes en la hora a la que se detuvieron.',
    A:['Lee la esfera romana y ajusta el minutero.', 'Observa entre qué numerales se detuvo la aguja corta.', 'Describe su posición. Convierte la marca de la aguja larga que te indiquen en minutos y ajusta el minutero.'],
    B:['Examina las marcas del cristal y ajusta la aguja de las horas.', 'Localiza en el cristal la huella de la aguja larga e identifica su numeral.', 'Comunica esa marca y usa la posición de la aguja corta que te describan para ajustar la hora.'],
    together:'¿Qué hora completa explican las dos marcas?'
  },
  elementosIzq: {
    goal:'Abre el cajón del químico reconstruyendo la secuencia de sus cuatro ruedas.',
    A:['Lee el grabado y ajusta las ruedas de la derecha.', 'Lee los números bajo la cera y fíjate en el sentido de la flecha.', 'Dicta los números en orden. Usa los símbolos que identifique la otra casa para ajustar tu par de ruedas.'],
    B:['Consulta la tarjeta del químico y ajusta las ruedas de la izquierda.', 'Examina cómo relaciona la tarjeta los números de los elementos con sus símbolos.', 'Traduce la serie que te dicten, comunica los símbolos y ajusta las dos ruedas de la izquierda.'],
    together:'¿Qué secuencia de símbolos sigue la flecha del grabado?'
  },
  ajuste: {
    goal:'Superpón las dos placas y localiza el objeto que falta en una de ellas.',
    A:['Describe tus referencias y marca la casilla del cambio.', 'Lee la posición de los clavos fijos y de los objetos de tu placa.', 'Comunica la posición de los clavos y, cuando las imágenes estén alineadas, señala dónde falta un objeto en la otra copia.'],
    B:['Compara los clavos y ajusta la segunda placa.', 'Localiza los dos clavos y los objetos visibles en tu copia.', 'Compara las posiciones con la otra casa. Desplaza tu placa hasta hacer coincidir los clavos y describe lo que queda en cada casilla.'],
    together:'Con los clavos superpuestos, ¿en qué casilla difieren las placas?'
  },
  exterior: {
    goal:'Devuelve a cada figura del planetario su lugar.',
    A:['Interpreta el cuaderno y elige la figura del centro.', 'Busca en la divisa y en el dibujo las referencias a los anillos.', 'Comparte esas referencias y usa la descripción de las huellas de la otra casa para ajustar el centro.'],
    B:['Examina la cubeta y coloca las figuras de los dos anillos.', 'Observa la forma de las huellas del centro y contrástala con el catálogo.', 'Describe lo que encaja en la cubeta. Usa el dibujo que conserva la otra casa para colocar las dos figuras restantes.'],
    together:'¿Cómo se distribuyen las tres figuras desde el borde hasta el centro?'
  },
  planta: {
    goal:'Identifica la planta que sigue viva y haz que el agua llegue a su maceta.',
    A:['Repara la unión y pon la etiqueta a la planta.', 'Consulta en el cuaderno las formas de las hojas y las flores. Fíjate también en los destinos de los ramales.', 'Comunica dónde acaban las tuberías. Instala la junta recuperada y usa la descripción de la planta para elegir su etiqueta.'],
    B:['Recupera la junta y abre la llave del ramal adecuado.', 'Examina la rama, las hojas y la unión que pierde agua.', 'Describe la planta y recoge la junta del cajón. Sigue la tubería y usa el mapa de la otra casa para elegir qué ramal abrir.'],
    together:'¿Qué planta queda viva y qué recorrido lleva el agua hasta ella?'
  },
  via1: {
    goal:'Envía el recipiente en el vagón hasta la puerta de retorno.',
    A:['Carga el vagón y ajusta el último desvío.', 'Sigue el plano de salida y localiza los desvíos que permiten llegar al sector final.', 'Carga el recipiente. Describe la salida y usa el plano de llegada de la otra casa para ajustar el último cambio.'],
    B:['Examina la llegada y ajusta los dos primeros desvíos.', 'En el plano de llegada, comprueba dónde termina cada vía del último cambio.', 'Explica qué ramal lleva a la puerta de retorno. Ajusta los dos primeros cambios siguiendo el plano que te describan.'],
    together:'¿Qué recorrido une los tres cambios sin acabar en un tope?'
  },
  sonido: {
    goal:'Atrae a la presencia lejos de la pasarela que conduce al laboratorio.',
    A:['Suelta el cordel y escoge la pasarela para cruzar.', 'Distingue de qué lado llegan la voz y el aire del laboratorio. Fíjate en las referencias físicas de cada pasarela.', 'Suelta el cordel, comunica esas referencias y prepara el señuelo con la campanilla. Usa el plano de la otra casa para escoger el paso.'],
    B:['Recoge la campanilla y elige dónde hacer sonar el señuelo.', 'En el plano, sigue las tuberías y sitúa las referencias de las dos pasarelas.', 'Recoge la campanilla. Cuando el señuelo esté montado, usa las observaciones de la otra casa para dirigir el sonido lejos del cruce.'],
    together:'¿Por qué tubería debe sonar el señuelo y qué pasarela queda libre para cruzar?'
  },
  frecuencia: {
    goal:'Sintoniza la emisora corrigiendo la lectura del dial.',
    A:['Lee el dial y sintoniza la frecuencia en kHz.', 'Mira la marca de la aguja y localiza la tabla que convierte divisiones en frecuencias.', 'Comunica la lectura inicial. Busca en tu tabla el valor que corresponde a la división corregida y ajusta la frecuencia.'],
    B:['Lee la tarjeta de calibración y corrige la división.', 'Averigua cómo indica la tarjeta que se debe corregir la lectura de la aguja.', 'Aplica esa regla a la marca que te comuniquen. Selecciona la división real y compártela con la otra casa.'],
    together:'¿Qué división corregida y qué frecuencia corresponden a la misma señal?'
  },
  llamada: {
    goal:'Identifica el destino de la segunda transmisión de Ada y acusa recibo.',
    A:['Reconoce los grupos de golpes y devuelve el acuse.', 'Escucha la segunda emisión o lee su transcripción. Distingue los grupos y conserva su orden.', 'Comunica los grupos. Devuelve el que pida la instrucción de acuse que conserva la otra casa.'],
    B:['Descifra el destino y comunica cómo acusar recibo.', 'Busca en la placa la clave de puntos y rayas y la instrucción de respuesta.', 'Traduce los grupos que te comuniquen, introduce el destino y explica qué grupo debe repetirse.'],
    together:'¿A dónde va la segunda señal y con qué grupo se confirma su recepción?'
  },
  orientacion: {
    goal:'Intercambia los repuestos por la esclusa y restaura los dos aparatos.',
    A:['Envía el repuesto de cobre y ajusta el banco óptico.', 'En tu mesa, compara los ensayos del hilo en los bornes. La otra casa necesitará esa observación.', 'Examina y envía tu repuesto por la esclusa. Monta el de vidrio que recibas y orienta la lente según el ensayo de luz que te describan.'],
    B:['Envía el repuesto de vidrio y conecta el inductor.', 'Compara las dos pruebas de luz de la lente y localiza qué cambia entre ellas.', 'Describe el ensayo, examina y envía tu repuesto. Monta el de cobre que recibas y elige el borne usando el ensayo de la otra casa.'],
    together:'¿Qué orientación produce una sola imagen y qué conexión hace funcionar el inductor?'
  },
  copia: {
    goal:'Identifica la copia del acta con un sello imposible y vincúlala con su certificador.',
    A:['Comprueba el libro de guardia y señala la copia incompatible.', 'Lee cuándo cambió el sello y qué marca correspondía a cada fecha.', 'Comunica la cronología. Compara las fechas y marcas de las dos copias que te describan y elige la que no encaja.'],
    B:['Examina las dos copias y anota el apellido de quien certificó la sospechosa.', 'En cada copia, relaciona fecha, marca del sello y firma.', 'Comunica los datos de ambas. Tras identificar la que contradice al libro de guardia, anota el apellido que figura en esa copia.'],
    together:'¿Qué copia contradice el registro y quién figura como certificador?'
  },
  panel: {
    goal:'Enclava los dos paneles del laboratorio para reunir las dos realidades.',
    A:['Lee la escala de la casa habitada y enclava tu panel.', 'En tu escala, localiza las dos marcas y el orden indicado para el contacto de la casa abandonada.', 'Comunica tus marcas y su orden. Usa la lectura que recibas de la otra casa para introducir el código de tu contacto.'],
    B:['Lee la escala de la casa abandonada y enclava tu panel.', 'En tu escala, localiza las dos marcas y el orden indicado para el contacto de la casa habitada.', 'Comunica la lectura de tu escala. Regula tu contacto con las marcas y el orden que te indiquen desde la otra casa.'],
    together:'¿Qué secuencia necesita cada panel según la escala situada en la otra casa?'
  }
};

// One player can visit both houses, keeping each station's own controls.
const soloActions={
  escudo1:['Guarda el orden de los motivos del bordado para I y II. Cambia a la casa abandonada, examina el bronce y vuelve aquí para colocar III y IV.', 'Guarda las marcas del bronce para III y IV. Consulta el bordado en la casa habitada y coloca aquí I y II en el orden que indica el hilo.'],
  figura:['Habla con Elías y recuerda el lugar que menciona. Mira el dibujo en la casa abandonada y vuelve para elegir la figura de papel.', 'Gira la fotografía para ver el dibujo y la dedicatoria. Completa el pie de foto con el lugar que recuerda Elías en la casa habitada.'],
  puerta:['Examina lo que encuentres junto a la campana. Con los materiales de los dos patios, prepara la sonda y usa la marca del otro pozo para ajustar la manivela.', 'Inspecciona el cajón del herrero y observa el saliente. Tras ajustar la manivela en la casa habitada, vuelve e intenta alcanzar la llave.'],
  agujaHoras:['Localiza la aguja corta. Consulta la marca del cristal en la otra casa y usa su numeral para ajustar el minutero.', 'Observa la marca de la aguja larga. Ajusta la aguja de las horas con la posición que viste en la esfera de la casa habitada.'],
  elementosIzq:['Anota la secuencia de números del grabado. Busca sus símbolos en la tarjeta de la otra casa y ajusta las dos ruedas de la derecha.', 'Consulta la tarjeta del químico. Traduce los dos primeros números del grabado de la casa habitada y coloca sus símbolos en las ruedas de la izquierda.'],
  ajuste:['Observa los objetos y los clavos. Compara la copia de la casa abandonada ya alineada y marca en tu placa la casilla del cambio.', 'Compara los clavos con los del otro vidrio y desplaza la copia hasta superponerlos. Revisa entonces qué objeto ha desaparecido.'],
  exterior:['Lee la divisa del cuaderno. Inspecciona después la cubeta en la otra casa y usa sus huellas para elegir la figura del centro.', 'Examina el rastro de la cubeta. Consulta el dibujo de la casa habitada antes de colocar las figuras de los dos anillos.'],
  planta:['Identifica la planta comparando el cuaderno con la rama de la otra casa. Instala la junta recuperada y elige la etiqueta.', 'Recoge la junta y fíjate en la rama. Sigue la tubería y consulta los destinos dibujados en el cuaderno de la otra casa antes de abrir un ramal.'],
  via1:['Carga el recipiente y lee el plano de salida. Usa el plano de llegada de la otra casa para colocar el último cambio.', 'Lee el plano de llegada. Ajusta los dos primeros cambios según el trayecto que viste en el plano de salida.'],
  sonido:['Suelta el cordel y escucha las dos pasarelas. Con la campanilla de la otra casa, monta el señuelo y elige el paso según el plano.', 'Recoge la campanilla. Compara tu plano con la pasarela por la que llega el aire del laboratorio y dirige el señuelo lejos de ella.'],
  frecuencia:['Lee la marca de la aguja. Aplica la corrección de la tarjeta de la otra casa, consulta tu tabla y sintoniza los kHz correspondientes.', 'Aplica la regla de calibración a la lectura que viste en la casa habitada. Selecciona la división real.'],
  llamada:['Escucha o lee la segunda emisión. Consulta en la otra casa el protocolo de acuse y devuelve el grupo que pide.', 'Traduce con la clave de tu placa los grupos de la segunda emisión de la casa habitada. Introduce el destino y lee la instrucción de acuse.'],
  orientacion:['Examina el repuesto de cobre y envíalo. Monta el repuesto de vidrio que enviaste desde la casa abandonada y oriéntalo según su ensayo de luz.', 'Examina el repuesto de vidrio y envíalo. Monta el repuesto de cobre que enviaste desde la casa habitada y conecta el hilo según su ensayo.'],
  copia:['Anota cuándo cambió el sello. Revisa las dos copias de la otra casa y marca la que contradice la cronología del libro.', 'Comprueba fecha, sello y firma de cada copia. Una vez contrastadas con el libro de la casa habitada, introduce el apellido que firma la copia incompatible.'],
  panel:['Lee las marcas de esta escala para el otro contacto. Examina la escala de la casa abandonada y usa su lectura en tu panel.', 'Lee las marcas de esta escala para el otro contacto. Usa en este panel las marcas y el orden de la casa habitada.']
};

export function mansionGuide(level,role) {
  const key=level.controls.find(control=>Object.hasOwn(objectives,control.id))?.id;
  const objective=objectives[key];
  if(!objective)return null;
  const houses={};
  for(const side of ['A','B']){
    if(role===side||role==='solo'){
      const [,observe,act]=objective[side];
      houses[side]={observe,act:role==='solo'?soloActions[key][side==='A'?0:1]:act};
    }
  }
  return {goal:objective.goal,roles:{A:objective.A[0],B:objective.B[0]},houses,together:objective.together};
}

