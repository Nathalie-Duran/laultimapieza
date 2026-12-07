// These prompts describe the work at each station. The evidence, controls,
// player confirmations and actual answers remain in the authenticated edition.
const objectives = {
  escudo1: {
    goal:'Encaja los cuatro medallones del llavero para recuperar la llave del salón.',
    A:['Examina el cojín y coloca los medallones III y IV.', 'Observa qué figura está junto al nudo y cuál junto al cabo suelto. Gira la foto de la carta.', 'Describe el bordado de tu cojín a la otra casa. Para tus dos huecos, pide las horas, las visitas y la nota de Ada del cuaderno del guarda.'],
    B:['Lee el cuaderno del guarda y coloca los medallones I y II.', 'Anota qué pasó de noche y qué encontró el guarda al alba. Lee la nota al pie.', 'Cuenta a tu pareja las dos visitas. Pídele que examine el cojín y gire la fotografía en la casa habitada para que puedas ordenar tus piezas.'],
    together:'¿Desde qué extremo seguía Elías el hilo del cojín? ¿Qué dos visitas quiso recordar Ada en los últimos huecos?'
  },
  figura: {
    goal:'Ayuda a Elías a recuperar la figura de Ada y a completar la página de su álbum.',
    A:['Habla con Elías y entrégale la figura de papel.', 'Escucha qué hacía y qué oía mientras su hermana doblaba el papel. ¿Dónde podían estar jugando?', 'Comunica a la otra casa dónde jugaban y qué detalle te ayudó a situarlos. Pide que te describan el dibujo de Ada y entrega a Elías la figura que coincide.'],
    B:['Gira la fotografía y anota el lugar del recuerdo en el álbum.', 'Mira el dibujo que trazó Ada en el reverso de la fotografía. Fíjate en la silueta que forman los pliegues.', 'Describe la figura a la otra casa. Pregunta dónde jugaban los hermanos aquella tarde y anota ese lugar en el álbum.'],
    together:'¿Qué figura hizo Ada para su hermano y dónde jugaban cuando dobló la hoja?'
  },
  puerta: {
    goal:'Recupera la llave del pozo y averigua qué puerta abre.',
    A:['Monta la sonda, regula el torno y escoge una cerradura.', 'Lee cuánto cordón se suelta por vuelta. Tras recuperar la llave, compara las placas del registro.', 'Pide las dos alturas a la otra casa para calcular el descenso. Cuando tengas la descripción de la llave, elige la placa que coincida en forma y muescas.'],
    B:['Mide la repisa, recupera la llave y lee su punzón.', 'Examina el cajón y la escala de piedra. ¿Desde dónde empieza a contar cada altura?', 'Comunica tus dos medidas. Cuando el torno esté ajustado, confirma la extracción y describe tanto la forma del punzón como las muescas.'],
    together:'Una vez recuperada, ¿en qué cerradura encaja la llave?'
  },
  agujaHoras: {
    goal:'Reconstruye la hora en que se detuvo el reloj del estudio.',
    A:['Lee la esfera romana y ajusta el minutero.', 'Observa el arco oscuro del latón. Al recorrerlo en sentido horario, la primera cifra señala la hora que ya había empezado.', 'Describe su posición. Convierte la marca de la aguja larga que te indiquen en minutos y ajusta el minutero.'],
    B:['Examina las marcas del cristal y ajusta la aguja de las horas.', 'Sigue la raya del cristal desde el centro hasta el borde. Lee la cifra romana donde termina.', 'Comunica esa marca y usa la posición de la aguja corta que te describan para ajustar la hora.'],
    together:'¿Qué hora completa explican las dos marcas?'
  },
  elementosIzq: {
    goal:'Abre el cajón del químico reconstruyendo la secuencia de sus cuatro ruedas.',
    A:['Examina la placa y ajusta las ruedas III y IV.', 'Observa hacia dónde apunta la flecha y qué forma acompaña a cada uno de los seis números.', 'Describe las marcas a la otra casa en el sentido de la flecha. Pide los símbolos de los dos últimos puestos y ajusta III y IV.'],
    B:['Consulta la tarjeta del químico y ajusta las ruedas I y II.', 'Lee la leyenda de las marcas y localiza la tabla de números y símbolos.', 'Explica qué marcas cuentan. Traduce los cuatro números que te comuniquen en orden, comparte la lectura y ajusta I y II.'],
    together:'¿Qué cuatro marcas pertenecen al cierre y qué símbolo ocupa cada rueda?'
  },
  ajuste: {
    goal:'Alinea las dos placas de la galería y localiza el objeto desaparecido.',
    A:['Lee los clavos de referencia y señala dónde falta el objeto.', 'Anota en qué columna y fila cae cada clavo de tu placa. Conserva también la posición de los objetos.', 'Comunica las dos coordenadas. Cuando la otra casa confirme la alineación, compara los objetos que ve con los tuyos y señala la casilla del que falta.'],
    B:['Alinea la copia y describe los objetos que siguen visibles.', 'Busca ambos clavos en la cuadrícula y anota la columna y la fila de cada uno.', 'Pide las posiciones de los dos clavos de referencia. Mueve la copia hasta que ambos coincidan y confirma. Después, comunica las casillas donde aún ves objetos.'],
    together:'Una vez alineados los dos clavos, ¿qué objeto falta en la copia y qué casilla ocupaba?'
  },
  pulso1: {
    goal:'Usa el telégrafo del invernadero para llevar la vagoneta al semillero.',
    A:['Programa la lámpara y transmite los tres destellos.', 'Busca la muesca izquierda de cada tira. Compara los contornos y lee cómo alternan los destellos.', 'Pide a la otra casa que describa la silueta del cristal. Elige la tira con ese contorno, programa sus tres destellos desde la muesca y transmite.'],
    B:['Describe la marca del cristal y guía la vagoneta.', 'Fíjate en el borde de la silueta y en la leyenda que lleva cada una de las tres agujas.', 'Describe la silueta a la otra casa. Cuando el receptor guarde la señal, lee los destellos en orden. Consulta la leyenda de cada aguja, coloca los tres desvíos y envía la vagoneta.'],
    together:'¿Qué señal corresponde a la silueta y cómo dirige cada destello la vagoneta?'
  },
  exterior: {
    goal:'Devuelve a cada figura del planetario su lugar.',
    A:['Interpreta el cuaderno y elige la figura del centro.', 'Busca en la divisa y en el dibujo las referencias a los anillos.', 'Comparte esas referencias y usa la descripción de las huellas de la otra casa para ajustar el centro.'],
    B:['Examina la cubeta y coloca las figuras de los dos anillos.', 'Observa la forma de las huellas del centro y contrástala con el catálogo.', 'Describe lo que encaja en la cubeta. Usa el dibujo que conserva la otra casa para colocar las dos figuras restantes.'],
    together:'¿Cómo se distribuyen las tres figuras desde el borde hasta el centro?'
  },
  planta: {
    goal:'Identifica la planta que sigue viva y haz que el agua llegue a su maceta.',
    A:['Repara la unión, identifica la planta y describe el plano.', 'En el herbario, compara la forma de las hojas y el segundo rasgo de cada ejemplar. Busca en el plano dónde termina cada tubo dibujado.', 'Instala la junta que se recoge en la otra casa. Elige la etiqueta usando los dos rasgos que se ven en la rama y comunica qué ramales vuelven al depósito o a la bomba.'],
    B:['Recupera la junta, describe la rama y lleva el agua hasta su maceta.', 'Observa dos rasgos de la rama y las marcas de las llaves. En el cajón hay un repuesto para la unión agrietada.', 'Recoge la junta y comunica ambos rasgos. Cuando la planta tenga etiqueta, usa los destinos que te indique la otra casa para descartar los retornos y abrir el paso hacia la maceta.'],
    together:'¿Qué planta queda viva y qué recorrido lleva el agua hasta ella?'
  },
  correo: {
    goal:'Recupera el recado de Ada usando un paraguas en el correo del túnel.',
    A:['Monta el paraguas, envíalo por la boca del correo y recoge el envío.', 'Examina el motivo que se repite en el exlibris de Ada y el emblema que lo separa. Observa las insignias de las bocas.', 'Toma el paraguas y el hilo y átalos. Pide la insignia de la boca por la que pasaron cartas y cuelga allí el paraguas. Describe el exlibris para que la otra casa reconozca el sobre. Recoge el envío cuando vuelva.'],
    B:['Identifica la boca del correo y devuelve el sobre de Ada.', 'Examina los rastros de las tres bocas. Busca restos de papel y lacre, y recuerda la insignia de la boca en que aparecen.', 'Comunica la insignia. Cuando llegue el paraguas, frota los sellos de los sobres. Compara el motivo repetido y el emblema intermedio con la descripción del exlibris y devuelve el sobre que coincida.'],
    together:'¿Qué boca usó el correo y qué sobre lleva la marca de Ada?'
  },
  via1: {
    goal:'Envía el recipiente en el vagón hasta la puerta de retorno.',
    A:['Carga el vagón y ajusta el último desvío.', 'Sigue el plano de salida y localiza los desvíos que permiten llegar al sector final.', 'Carga el recipiente. Describe la salida y usa el plano de llegada de la otra casa para ajustar el último cambio.'],
    B:['Examina la llegada y ajusta los dos primeros desvíos.', 'En el plano de llegada, comprueba dónde termina cada vía del último cambio.', 'Explica qué ramal lleva a la puerta de retorno. Ajusta los dos primeros cambios siguiendo el plano que te describan.'],
    together:'¿Qué recorrido une los tres cambios sin acabar en un tope?'
  },
  eco: {
    goal:'Despeja la pasarela que lleva al laboratorio y cruza el túnel.',
    A:['Localiza la corriente de aire y cruza cuando se aparte la sombra.', 'Compara las cintas cuando arranca el extractor. Fíjate en la referencia física de cada paso.', 'Indica a la otra casa por dónde corre el aire del laboratorio. Cuando te comuniquen que el eco está fijo, observa hacia dónde se aparta la sombra y cruza.'],
    B:['Ensaya las dos bocas acústicas y fija el eco lejos del cruce.', 'Observa las huellas en el polvo después de golpear un conducto. Repite con el otro y compara las referencias del plano.', 'Pide la referencia del paso por el que corre aire y fija el conducto que movió las huellas hacia el otro lado. Comunica qué pasarela queda libre.'],
    together:'¿Cómo atraer la sombra lejos de la pasarela que conduce al laboratorio?'
  },
  sonido: {
    goal:'Atrae a la presencia lejos de la pasarela que conduce al laboratorio.',
    A:['Suelta el cordel y escoge la pasarela para cruzar.', 'Distingue de qué lado llegan la voz y el aire del laboratorio. Fíjate en las referencias físicas de cada pasarela.', 'Suelta el cordel, comunica esas referencias y prepara el señuelo con la campanilla. Usa el plano de la otra casa para escoger el paso.'],
    B:['Recoge la campanilla y elige dónde hacer sonar el señuelo.', 'En el plano, sigue las tuberías y sitúa las referencias de las dos pasarelas.', 'Recoge la campanilla. Cuando el señuelo esté montado, usa las observaciones de la otra casa para dirigir el sonido lejos del cruce.'],
    together:'¿Por qué tubería debe sonar el señuelo y qué pasarela queda libre para cruzar?'
  },
  frecuencia: {
    goal:'Recupera la llamada de Ada entre las interferencias del laboratorio.',
    A:['Lee la última marca de la antena y sintoniza la emisora.', 'Abre el cristal de la antena y enciende la luz rasante. La raya indica qué lectura necesita el otro puesto.', 'Comunica la marca. Cuando el taller te devuelva la división corregida, búscala en la tabla de sintonía y ajusta los kHz.'],
    B:['Mide el desfase y calibra el receptor del taller.', 'Pulsa el contacto de prueba y compara el patrón con la aguja. La tarjeta explica qué hacer con la diferencia.', 'Pide la marca del cristal de la casa habitada. Corrígela, fija la división y comunica el resultado.'],
    together:'¿A qué frecuencia se oye la llamada cuando las dos casas compensan el desfase?'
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
    goal:'Enclava los dos paneles de la cámara de resonancia para reunir las dos realidades.',
    A:['Lee la escala de la casa habitada y enclava tu panel.', 'En tu escala, localiza las dos marcas y el orden indicado para el contacto de la casa abandonada.', 'Comunica tus marcas y su orden. Usa la lectura que recibas de la otra casa para introducir el código de tu contacto.'],
    B:['Lee la escala de la casa abandonada y enclava tu panel.', 'En tu escala, localiza las dos marcas y el orden indicado para el contacto de la casa habitada.', 'Comunica la lectura de tu escala. Regula tu contacto con las marcas y el orden que te indiquen desde la otra casa.'],
    together:'¿Qué secuencia necesita cada panel según la escala situada en la otra casa?'
  }
};

// One player can visit both houses, keeping each station's own controls.
const soloActions={
  eco:['Anota dónde se levanta la cinta. Cambia al puesto de escucha y fija el eco para apartar la sombra del cruce. Vuelve a las pasarelas y cruza hacia el laboratorio.', 'Golpea los conductos de uno en uno y observa las huellas. Consulta dónde se levanta la cinta en la casa habitada. Fija el eco en el otro paso y cambia de casa para cruzar.'],
  correo:['Monta el paraguas con el hilo. Examina las tres bocas en la casa abandonada y vuelve con la insignia de la que conserva rastros del correo. Cuelga el paraguas ahí y anota el exlibris. Cuando regrese, recoge el envío.', 'Examina las bocas y apunta la insignia de la que tiene papel y lacre. Envía el paraguas desde la casa habitada. Frota los sobres, compara sus marcas con el exlibris de la otra casa y devuelve la carta que encaje.'],
  pulso1:['Examina la marca del cristal en la casa abandonada. Vuelve a las tiras, busca ese contorno y transmite los tres destellos desde la muesca.', 'Anota la silueta del cristal y cambia a la casa habitada para transmitir. Vuelve al receptor, lee los destellos y ajusta cada aguja según su propia leyenda.'],
  escudo1:['Examina el cojín y gira la foto. Usa esa lectura para I y II en la casa abandonada. Allí encontrarás el cuaderno que explica tus huecos III y IV.', 'Lee el folio del guarda para III y IV. Para colocar aquí I y II, visita la casa habitada y compara los dos bordados con el recuerdo del reverso de la foto.'],
  figura:['Habla con Elías para averiguar dónde jugaban. Cambia a la casa abandonada, mira el dibujo del reverso y vuelve para entregarle esa figura.', 'Gira la fotografía para reconocer la figura. Escucha a Elías en la casa habitada y vuelve al álbum para anotar dónde jugaban los hermanos.'],
  puerta:['Recoge el cordón y lee la placa del torno. Consulta las dos alturas en la casa abandonada y regresa para ajustar las vueltas. Después de recuperar la llave, elige aquí su cerradura.', 'Recoge el imán del cajón y mide la repisa desde el fondo. Ajusta el torno en la casa habitada y vuelve para confirmar la extracción. Anota el punzón y las muescas de la llave.'],
  agujaHoras:['Localiza la aguja corta. Consulta la marca del cristal en la otra casa y usa su numeral para ajustar el minutero.', 'Observa la marca de la aguja larga. Ajusta la aguja de las horas con la posición que viste en la esfera de la casa habitada.'],
  elementosIzq:['Anota las formas y los números en el sentido de la flecha. Consulta la tarjeta de la casa abandonada, identifica los símbolos del cierre y vuelve para ajustar III y IV.', 'Lee la leyenda de la tarjeta y contrástala con las marcas de la placa en la casa habitada. Busca en la tabla los dos primeros números del cierre y ajusta I y II.'],
  ajuste:['Examina la referencia y recuerda los dos clavos. Pasa a la otra casa para alinear la copia. Cuando hayas comparado los objetos, vuelve y marca aquí la casilla del que falta.', 'Examina ambos vidrios desde sus casas. Mueve la copia hasta que sus dos clavos coincidan con los de referencia. Confirma y anota qué objetos siguen en sus casillas.'],
  exterior:['Lee la divisa del cuaderno. Inspecciona después la cubeta en la otra casa y usa sus huellas para elegir la figura del centro.', 'Examina el rastro de la cubeta. Consulta el dibujo de la casa habitada antes de colocar las figuras de los dos anillos.'],
  planta:['Instala la junta recuperada y compara los dos rasgos de la rama con el herbario. Confirma la etiqueta y lee en el plano dónde acaban los otros tubos.', 'Recoge la junta y observa la rama. Tras colocar la etiqueta en la otra casa, usa su plano para elegir el paso hacia la maceta.'],
  via1:['Carga el recipiente y lee el plano de salida. Usa el plano de llegada de la otra casa para colocar el último cambio.', 'Lee el plano de llegada. Ajusta los dos primeros cambios según el trayecto que viste en el plano de salida.'],
  sonido:['Suelta el cordel y escucha las dos pasarelas. Con la campanilla de la otra casa, monta el señuelo y elige el paso según el plano.', 'Recoge la campanilla. Compara tu plano con la pasarela por la que llega el aire del laboratorio y dirige el señuelo lejos de ella.'],
  frecuencia:['Ilumina el cristal y recuerda la marca. Cambia a la casa abandonada para corregirla. Cuando vuelvas, busca esa división en la tabla y sintoniza sus kHz.', 'Prueba el contacto y compara las agujas. Corrige la marca que viste en la casa habitada y fija la división. Vuelve a la emisora para ajustar los kHz.'],
  llamada:['Escucha o lee la segunda emisión. Consulta en la otra casa el protocolo de acuse y devuelve el grupo que pide.', 'Traduce con la clave de tu placa los grupos de la segunda emisión de la casa habitada. Introduce el destino y lee la instrucción de acuse.'],
  orientacion:['Examina el repuesto de cobre y envíalo. Monta el repuesto de vidrio que enviaste desde la casa abandonada y oriéntalo según su ensayo de luz.', 'Examina el repuesto de vidrio y envíalo. Monta el repuesto de cobre que enviaste desde la casa habitada y conecta el hilo según su ensayo.'],
  copia:['Anota cuándo cambió el sello. Revisa las dos copias de la otra casa y marca la que contradice la cronología del libro.', 'Comprueba fecha, sello y firma de cada copia. Una vez contrastadas con el libro de la casa habitada, introduce el apellido que firma la copia incompatible.'],
  panel:['Lee las marcas de esta escala para el otro contacto. Examina la escala de la casa abandonada y usa su lectura en tu panel.', 'Lee las marcas de esta escala para el otro contacto. Usa en este panel las marcas y el orden de la casa habitada.']
};

export function mansionGuide(level,role) {
  const key=level.sceneEncounter==='pozo'?'puerta':level.sceneEncounter==='placas'?'ajuste':
    ['correo','eco'].includes(level.sceneEncounter)?level.sceneEncounter:level.controls.find(control=>Object.hasOwn(objectives,control.id))?.id;
  const objective=objectives[key];
  if(!objective)return null;
  const houses={};
  for(const side of ['A','B']){
    if(role===side||role==='solo'){
      const [,observe,act]=objective[side];
      houses[side]={observe,act:role==='solo'?soloActions[key][side==='A'?0:1]:act};
      if(key==='escudo1'){
        const solo=role==='solo';
        houses[side].find=side==='A'?'Examina el cojín bordado y gira la fotografía de Ada.':'Lee el folio del guarda y la nota de Ada al pie.';
        houses[side].place=side==='A'?
          (solo?'Usa las dos visitas del cuaderno de la casa abandonada para colocar III y IV.':'Pide a tu pareja las dos visitas del cuaderno para colocar III y IV.'):
          (solo?'Usa el bordado y el reverso de la foto de la casa habitada para colocar I y II.':'Pide a tu pareja los detalles del bordado y de la foto para colocar I y II.');
      }
    }
  }
  return {goal:objective.goal,roles:{A:objective.A[0],B:objective.B[0]},houses,together:objective.together};
}

