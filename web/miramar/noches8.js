export default [
  {
    n: 8,
    title: 'Las tres horas perdidas',
    intro: '10 de noviembre. En el Miramar, Clara y Vera vuelven a escuchar la quinta llamada del 14 de noviembre de 1999. Esta vez las dos tienen una mano en el botón de pausa.',
    steps: [
      {
        title: 'La llamada',
        intro: 'El borde de la moneda deja una hilera de dientes en el pulgar de Clara. En la cinta, una niña acaba de preguntar si podrá quedarse con mamá.',
        a: {
          source: 'Cabina · Canal de Clara',
          clues: [
            'Contador 1 · Cae la moneda. El reloj marca las once y catorce de la noche.',
            '3 · La niña respira. En el 4 se oye a Gabriel preguntar «¿En qué vais?».',
            '5 · «En la barca». En el 7, «Julián nos espera…». En el 9, «…en el embarcadero».'
          ],
          task: 'Alinea las dos monedas. Resta el retraso a las marcas de Vera. Desde la pregunta de Gabriel, alterna las dos voces y ordena los seis fragmentos.',
          type: 'order',
          items: ['En el embarcadero', '¿En qué vais?', 'Te quedarás con mamá', 'Julián nos espera', 'En la barca', '¿Quién os lleva?'],
          answer: [1, 4, 5, 3, 2, 0]
        },
        b: {
          source: 'Centralita · Retorno de Gabriel',
          clues: [
            'Contador 3 · Rebota la moneda. En el 6 apenas se distingue «¿En qué vais?».',
            '8 · «¿Quién os lleva?». En el 10 Gabriel baja la voz. «Te quedarás con mamá».',
            'Después de cada pregunta se pierde un trozo de la respuesta.'
          ],
          task: 'Pide a Clara la hora de la moneda y completa con ella las palabras que faltan sobre la barca y el punto de salida. Registra la hora de la llamada en cuatro cifras de 24 horas.',
          type: 'code',
          answer: [2, 3, 1, 4]
        },
        reveal: '23:14. «Julián nos espera en el embarcadero». Al otro lado de la línea, Gabriel se lo promete otra vez. Podrá quedarse con Elena.\n—¿Paramos? —pregunta Vera.\nClara afloja la mano. Le ha quedado la moneda dibujada en la piel.\n—Dame un segundo.',
        keepsake: 'La promesa de Gabriel'
      },
      {
        title: 'Dos niñas en la oscuridad',
        intro: 'Vera baja la lámpara hasta que el cerrojo de la verja queda a la altura de sus ojos. Las líneas del mapa vuelven a tener la anchura de un camino.',
        a: {
          source: 'A la altura de las niñas',
          clues: [
            'Desde la barca veo dos ventanas. Al dejar atrás el muro del huerto, solo una. Después viene la verja.',
            'Dos sombras pequeñas alcanzan la escalera seca. Una mujer se agacha para abrazarlas antes de que asomen los faros por arriba.',
            'El coche de Gabriel tarda diez minutos desde la llamada de las 23:14. En la pista de abajo solo hay agua.'
          ],
          task: 'Gira el plano de Vera hasta que las ventanas coincidan con lo que viste. Traza el camino a pie desde la barca hasta la escalera seca. Marca todas las casillas, incluida la salida.',
          type: 'map',
          answer: ['A4', 'A3', 'B3', 'B2', 'C2', 'D2', 'D1']
        },
        b: {
          source: 'Acetato · Marea alta',
          clues: [
            'Con las dos ventanas en la parte baja, la barca queda en A4. El atajo por B4 está sumergido.',
            'Sube una casilla y entra a la derecha, bajo el muro del huerto. Sube otra hasta ver una sola ventana.',
            'Cruza hacia la derecha hasta la verja de la columna D. La escalera seca queda una casilla más arriba.'
          ],
          task: 'Pregunta a Clara qué sombras llegan a la escalera y cuándo se ven los faros. Coloca tres fichas en orden de llegada. Para el coche, comprueba la pista y la hora.',
          type: 'order',
          items: ['Coche · arriba 23:14', 'Alicia', 'Coche · abajo 23:24', 'Las niñas', 'Coche · arriba 23:24'],
          answer: [3, 1, 4]
        },
        reveal: '23:24. En el plano, la pista de arriba termina en el mismo rellano que el camino del huerto.\n—Desde donde yo estaba se veían tus zapatos —dice Vera—. Llevabas uno de los cordones suelto.',
        keepsake: 'Los dos caminos del faro'
      },
      {
        title: 'El último abrazo',
        intro: 'En la primera foto todavía se ve el lazo deshecho. En la última, el zapato está de costado. Clara pide volver al principio.',
        a: {
          source: 'Contactos de Lucía · La escalera',
          clues: [
            'Cuando se apagan los faros, las botas aún están en el coche. Luego suben por la escalera.',
            'Gabriel intenta sujetarme. Mi sombra deja de moverse contra la pared. El pasamanos sigue entero.',
            'Alicia me cubre con el abrigo. La barandilla se dobla antes de que el cristal de la lámpara salte en pedazos.'
          ],
          task: 'Sincroniza con Vera la secuencia de un segundo por foto. ¿A qué segundos se detiene mi sombra y cede después la barandilla? Elige el par en ese orden, contando desde las 23:31:00.',
          type: 'choose',
          items: ['03 y 04', '04 y 06', '03 y 05', '05 y 06', '03 y 06'],
          answer: [2]
        },
        b: {
          source: 'Sonido de fondo · 23:31',
          clues: [
            'El contador arranca en 00 al pararse el motor. Tres segundos después se oye un golpe seco.',
            'Durante el segundo siguiente no se oye nada. El metal cruje en el primer segundo después del silencio.',
            'El cristal suena al final. No llegué a contar hasta diez.'
          ],
          task: 'Pide a Clara los movimientos que fijó Lucía. Ordena los cinco sonidos e intercala el silencio en el instante en que Alicia cubre a tu hermana.',
          type: 'order',
          items: ['Metal', 'Motor al pararse', 'Cristal', 'Golpe seco', 'Pasos', 'Silencio'],
          answer: [1, 4, 3, 5, 0, 2]
        },
        reveal: '23:31. Gabriel intenta sujetar a Clara y la niña se golpea la cabeza contra el muro. En el segundo de silencio, Alicia se inclina sobre ella para protegerla. El pasamanos cede. Alicia cae al otro lado.\n—¿Se ve lo que hizo papá con las manos?\nVera acerca la lupa. Las manos quedan fuera del encuadre.',
        keepsake: 'El segundo de silencio'
      },
      {
        title: 'La fecha de nacimiento',
        intro: 'Clara saca las pulseras de la maleta. Una es tan pequeña que, abrochada, apenas le pasa por dos dedos.',
        a: {
          source: 'Dos broches bajo luz rasante',
          clues: [
            'La pulsera pequeña lleva «SL». Tras el último guion se ve un cero seguido de un cuatro.',
            'En el broche sobresalen dos dientes redondos. El de la pulsera grande conserva dos huecos redondos y el apellido Montenegro.',
            'Una anotación de Gabriel en la maleta dice «La niña llegó a casa al día siguiente del parto».'
          ],
          task: 'Pide a Vera el formato de Santa Lucía y tu fecha de nacimiento. Tras las letras SL, monta los cuatro pares de cifras de la pulsera. Distingue la cuna del expediente.',
          type: 'order',
          items: ['12', '04', '01', '86', '03', '13'],
          answer: [3, 4, 0, 1]
        },
        b: {
          source: 'Santa Lucía · Libro de partos',
          clues: [
            'Después de SL se graban dos cifras del año, dos del mes y dos del día. Tras el guion va la cuna.',
            'Clara nació el 12 de marzo de 1986 a las 03:17. El número de expediente se añadió años más tarde.',
            'El índice del día recoge la llegada a casa. Las muescas del cierre están calcadas al margen.'
          ],
          task: 'Pide a Clara el número de cuna, la forma del cierre y cuándo llegó a casa. Elige la ficha materna que encaja. La fecha de cada opción indica la llegada a casa en marzo.',
          type: 'choose',
          items: ['Alicia Montenegro · 04 · ○○ · 12', 'Alicia Montenegro · 04 · ○○ · 13', 'Ana Montes · 04 · ○○ · 13', 'Alicia Montenegro · 04 · △△ · 13', 'Alicia Montenegro · 01 · ○○ · 13'],
          answer: [1]
        },
        eco: 'reloj',
        reveal: 'SL-860312-04. El broche encaja. La tinta del libro se ha corrido debajo del pulgar de quien lo cerró a las 03:17. Aún se lee el nombre entero. Alicia Montenegro.\nEl 12 de marzo de 1986 nació Clara. El 13 llegó a casa de Gabriel. Entre una fecha y otra cabe una sola noche.',
        keepsake: 'El registro de la cuna 04'
      },
      {
        title: 'Las dos madres',
        intro: 'Clara desdobla una hoja hasta reunir las dos mitades de una firma. En el otro lado de la mesa, Vera da la vuelta al casete de Elena.',
        a: {
          source: 'El pliegue de la autorización',
          clues: [
            'La renuncia iba dentro de una carta de Gabriel a Elena. Ambas llevan el sello de 1986.',
            'En 1999 Elena y Alicia usaron una misma hoja para preparar la denuncia. La firma de una termina donde empieza la de la otra.',
            'En el dorso, las dos iniciales junto al itinerario de huida. El recibo del hotel va suelto y solo lleva una firma.'
          ],
          task: 'Pide a Vera que identifique las voces y las fechas. Ajusta las tres ruedas para clasificar, por este orden, la noticia de la muerte, la renuncia y las notas de 1999.',
          type: 'dial',
          items: ['Elena', 'Gabriel', 'Plan común', 'Alicia', 'Sin atribuir'],
          answer: [3, 0, 2]
        },
        b: {
          source: 'Testimonio de Elena · Cara B',
          clues: [
            '«Cuando Alicia me enseñó el aviso de que la niña había muerto, lo primero que miré fue el año. El 86».',
            '«Ese año Gabriel me había enseñado a mí una renuncia. Me la creí».',
            '«En el 99 escribimos juntas lo que íbamos a hacer. No quería que una de las dos se quedara sin copia».'
          ],
          task: 'Pide a Clara que siga las firmas a ambos lados del pliegue. Pasa al plan compartido solo las dos anotaciones que redactaron juntas en 1999.',
          type: 'multi',
          items: ['Plan de denuncia', 'Aviso de muerte', 'Recibo del hotel', 'Renuncia', 'Ruta de huida'],
          answer: [0, 4]
        },
        reveal: 'La voz de Elena se interrumpe. Se oye el roce de un papel contra el micrófono.\n—La estás oyendo pasar la hoja —dice Clara—. Es esta.\nAl darle la vuelta, la firma de Elena queda justo debajo de la de Alicia. La cinta sigue corriendo.',
        keepsake: 'El plan de Alicia y Elena'
      },
      {
        title: 'Las tres horas perdidas',
        intro: 'En la mesa del hotel caben tres horas de película. Para ver también los extremos, Clara deja colgar la primera y la última tira por los bordes.',
        a: {
          source: 'Tira panorámica · 14 y 15 de noviembre',
          clues: [
            'Margen inicial · 23:14, cabina. Tres minutos más tarde se registra la denuncia. Gabriel llega diez minutos después de la llamada.',
            'El corte empieza con la caída a las 23:31. La tira mide tres horas exactas. Doce minutos después del corte final, Julián desata la barca.',
            'Lucía fechó las fotos del depósito el día 15. La primera lleva 00:24. La última, 01:05.'
          ],
          task: 'Vera tiene el parte y las fotos. Monta seis escenas en orden, desde la llamada hasta la salida. Coloca al inspector donde aparece en las imágenes, aunque su parte diga otra cosa.',
          type: 'order',
          items: ['Gabriel llega', 'Salida con Julián', 'Caída de Alicia', 'Cabina', 'Andrade en el depósito', 'Denuncia'],
          answer: [3, 5, 0, 2, 4, 1]
        },
        b: {
          source: 'Parte de Andrade y fotos de Lucía',
          clues: [
            'La denuncia se cursó después de la llamada, antes de que Gabriel llegara al faro. La escalera todavía estaba intacta.',
            'El inspector declara que no pasó por el depósito. Lucía lo fotografió allí junto a Gabriel después de la caída.',
            'La siguiente foto es la de Julián en el embarcadero. Tanto el depósito como la barca llevan fecha del día 15.'
          ],
          task: 'Pide a Clara los pies de foto del depósito. Calcula cuántos minutos faltan en el parte. Añade las dos cifras de los minutos del reloj al zarpar, tras las tres horas de película y el margen final.',
          type: 'code',
          answer: [4, 1, 4, 3]
        },
        reveal: '23:14 · Llamada. 23:17 · Denuncia. 23:24 · Llegada de Gabriel. 23:31 · Caída. La tira acaba a las 02:31 y la barca sale a las 02:43. Entre las 00:24 y la 01:05 faltan 41 minutos en el parte.\nMarcos proyecta las fotos sobre la pared del hotel. Gabriel sostiene a Alicia. Andrade alumbra el suelo. En la siguiente foto, la puerta del depósito se ha movido.\n—Mi padre firmó que no estuvo allí.\nQueda una diapositiva. Nueve cunas en dos filas. En el cristal, al revés, Clara lee SL-860312-04.\nEn otro despacho, Gabriel habla por teléfono.\n—¿Cuántos expedientes quedan? ¿Nueve?\nCierra la agenda.\n—Adelantad la demolición.\nEn la pared se ve el rectángulo claro que dejó una fotografía.',
        keepsake: 'Los 41 minutos y las nueve cunas'
      }
    ],
    decision: {
      prompt: 'Marcos va a pedir que protejan la zona. Se detiene en la foto de su padre con la linterna. «¿Qué adjunto a la solicitud?»',
      options: [
        ['La serie completa y el parte', 'Marcos guarda los originales y adjunta las copias. Clara se queda a su lado hasta que llegan los acuses de recibo.', 1],
        ['Solo la imagen de la puerta', 'Marcos envía la solicitud. En el sobre que guarda en el bolsillo, su padre sigue alumbrando el suelo.', 0]
      ]
    }
  },
  {
    n: 9,
    title: 'Alicia',
    intro: '11 de noviembre. En el antiguo pabellón de Santa Lucía, Vera apoya la diapositiva contra el cristal. A Clara le basta la distancia que hay entre dos barrotes para reconocer la sala.',
    steps: [
      {
        title: 'La sala de las cunas',
        intro: 'El linóleo ha vuelto a su sitio en casi toda la sala. Bajo la luz inclinada se ven pequeños surcos, como si las ruedas acabaran de pasar.',
        a: {
          source: 'Huellas en el suelo de la sala',
          clues: [
            'Mirando de frente la sala, el radiador queda a mi derecha. Una tubería cruza por debajo de la ventana.',
            'Junto al cristal cuento cinco sitios. Detrás hay uno menos.',
            'La marca doble está delante, en el segundo sitio contando desde el radiador. En la tarjeta queda un hilo del mismo color que en la primera ficha de Alicia.'
          ],
          task: 'Pide a Vera las tarjetas del reflejo y corrige su orientación. Ordena la fila del cristal de izquierda a derecha tal como la ves en la sala. Deja fuera la tarjeta de la fila posterior.',
          type: 'order',
          items: ['Cuna 04', 'Cuna 02', 'Cuna 06', 'Cuna 01', 'Cuna 05', 'Cuna 03'],
          answer: [3, 5, 1, 0, 4]
        },
        b: {
          source: 'Diapositiva de Lucía · Cristal',
          clues: [
            'En el reflejo, «Santa» se lee al revés y el radiador aparece a la izquierda.',
            'Desde el borde izquierdo del reflejo leo las tarjetas del cristal. 05 · 04 · 02 · 03 · 01.',
            'La tarjeta 06 asoma en la fila de atrás. Las otras tres están vueltas.'
          ],
          task: 'Pregunta a Clara por las huellas. Marca una cifra por fila, primero junto al cristal y luego al fondo. Añade las dos cifras de la cuna de rueda doble, vinculada a la primera ficha.',
          type: 'code',
          answer: [5, 4, 0, 4]
        },
        reveal: 'La rueda doble se asienta en los dos surcos. El hilo azul de la 04 pasa por el ojal de una ficha. Clara tira de él con cuidado y del bolsillo del archivador sale una golondrina de cartulina.',
        keepsake: 'La tarjeta de la cuna 04'
      },
      {
        title: 'El árbol de las nueve golondrinas',
        intro: 'Cada hoja del árbol se abre por la mitad. Por un lado asoma un nombre de mujer, por el otro la dirección de una casa. Clara sujeta un extremo del hilo y Vera desenreda el resto.',
        a: {
          source: 'Anversos · Últimas cuatro madres',
          clues: [
            'Alicia numeró las aves al coserlas. En la sexta, el parto fue el 7 de enero del 87. Cuna 02, media luna.',
            'Séptima y octava · 21 de mayo del 87. Primero la cuna 05 con una estrella. Luego la 03 con una cruz.',
            'Novena · 8 de abril del 88. Cuna 01 y una flor partida por la mitad.'
          ],
          task: 'Pide a Vera las cinco primeras altas, en el orden de los hilos. Une a cada una su golondrina. Las fichas muestran día, mes, año, cuna y mitad del sello. Empieza por Alicia.',
          type: 'order',
          items: ['18/06/85 · 03 · flor', '12/03/86 · 04 · luna', '02/10/86 · 02 · cruz', '04/09/84 · 01 · sol', '12/03/86 · 06 · sol'],
          answer: [1, 4, 3, 0, 2]
        },
        b: {
          source: 'Reversos · Primeros cinco hogares',
          clues: [
            'Los dos primeros hilos salen de la rama del 12 de marzo del 86. El de Alicia termina en la cuna 04 con media luna. El siguiente, en la 06 con medio sol.',
            'El tercero baja al 4 de septiembre del 84. Cuna 01, sol.',
            'El cuarto pasa por el 18 de junio del 85. Cuna 03, flor. El quinto vuelve al 2 de octubre del 86. Cuna 02, cruz.'
          ],
          task: 'Pide a Clara las aves sexta a novena, en ese orden. Enlaza cada una con el alta de un hogar por fecha, cuna y sello. Descarta el recorte que tiene un sello distinto.',
          type: 'order',
          items: ['21/05/87 · 03 · cruz', '07/01/87 · 02 · luna', '21/05/87 · 05 · cruz', '08/04/88 · 01 · flor', '21/05/87 · 05 · estrella'],
          answer: [1, 4, 0, 3]
        },
        reveal: 'El hilo que sale de Alicia llega a la casa de Gabriel. Al tensarlo se abre la ficha siguiente. Isabel. Vera recorre con el dedo la costura de las nueve aves.\n—Mira las alas.\nEn todas, la misma rúbrica de dirección cruza el sello del archivo.',
        keepsake: 'Nueve hilos entre dos familias'
      },
      {
        title: 'El archivo de las madres',
        intro: 'Varias madres hicieron la misma pregunta. En los márgenes de las respuestas, Alicia ha repasado con lápiz rojo el contorno de una firma hasta romper el papel.',
        a: {
          source: 'Avisos y renuncias · Mesa de Alicia',
          clues: [
            'En las nueve cartas se comunica un fallecimiento. Ninguna lleva el número de la inscripción que debería figurar también en el libro de salidas.',
            'Al superponer las renuncias, incluso la salpicadura encima de la firma cae siempre en el mismo sitio.',
            'Alicia dibujó la encuadernación original de Inés. Dos orificios redondos arriba y uno cuadrado abajo. El fotógrafo grapaba las copias.'
          ],
          task: 'Compara los nueve avisos con las salidas que lea Vera. Marca los tres hallazgos que requieren investigación. Una visita al estudio, por sí sola, no demuestra una entrega.',
          type: 'multi',
          items: ['Nueve altas con vida', 'Visita del fotógrafo', 'Defunciones sin asiento', 'Cambio de turno', 'Firmas calcadas', 'Una baja inscrita'],
          answer: [0, 2, 4]
        },
        b: {
          source: 'Libro de salidas y visitas',
          clues: [
            '001 a 003 · Tres altas con familia receptora. 004 a 006 · Otras tres, también con vida.',
            '007 a 009 · Tres salidas con recién nacido. La columna de defunciones está vacía en los nueve casos.',
            'Entre los originales de Inés, hermana de Beatriz, hay copias que dejó Gabriel al fotografiar el archivo.'
          ],
          task: 'Pide a Clara las marcas de encuadernación. Separa los dos originales de Inés que permiten contrastar las cartas con las salidas. Las marcas se leen de arriba abajo.',
          type: 'multi',
          items: ['Avisos · grapa', 'Salidas · ○○□', 'Avisos · ○○□', 'Salidas · grapa', 'Visitas · ○○□', 'Avisos · □○○'],
          answer: [1, 2]
        },
        reveal: 'Nueve avisos de muerte. Nueve altas con vida. Una sola firma repetida. En una hoja de visitas, Alicia rodeó el nombre de Gabriel.\n«Tenía fotos de lo que hacían. Les dijo qué quería a cambio».\nClara pasa la página. Allí está su nombre.',
        keepsake: 'Avisos de muerte y altas con vida'
      },
      {
        title: 'La vida de Alicia',
        intro: 'Debajo de los registros hay una entrada de exposición doblada por la mitad. Alicia usaba el reverso para anotar las fotos que quería aprender a hacer.',
        a: {
          source: 'Caja de papel fotográfico',
          clues: [
            'La primera nómina es del estudio de Gabriel. Grapada a ella hay una tira con el ruido del obturador dibujado a lápiz.',
            'En un sobre devuelto, «Preguntar en el archivo». Alicia imitó el sonido del sello con dos golpes de tinta.',
            'El dibujo de las cuatro sillas tiene una hoja de limonero pegada. «Para el vídeo que grabamos en el jardín de Elena».'
          ],
          task: 'Vera ha recuperado las frases de Alicia. Ordena seis momentos de su vida, desde el primer sueldo hasta lo que dejó junto al vídeo. Fíjate en cuándo pudo llamarte por tu nombre.',
          type: 'order',
          items: ['Buscar a su hija', 'Dibujar cuatro sillas', 'Nace su niña', 'Trabajar a los 19', 'Conocer a Elena', 'Recibir el aviso de muerte'],
          answer: [3, 2, 5, 0, 4, 1]
        },
        b: {
          source: 'La voz de Alicia · Tres cortes',
          clues: [
            '«Tenía diecinueve años cuando empecé a trabajar. Guardé la primera nómina para enseñársela un día a mi niña».',
            '«Después del parto me dijeron que había muerto. Empecé a buscarla en cuanto encontré la primera carta devuelta».',
            '«En el 99 conocí a Elena. Me dijo que te llamabas Clara. Después dibujé la mesa que pondría si un día veníais todas».'
          ],
          task: 'Relaciona con Clara los papeles y los sonidos. Ajusta las ruedas en el orden en que se oyen al pasar del primer empleo a la búsqueda y al vídeo del jardín.',
          type: 'dial',
          items: ['Sello', 'Pasos', 'Hojas', 'Obturador', 'Motor'],
          answer: [3, 0, 2]
        },
        reveal: 'La mesa tiene cuatro sillas. En la más pequeña, Alicia dibujó un cojín para que Vera llegara al plato. Clara coloca el dibujo junto al vídeo y por fin pulsa el botón de reproducción.',
        keepsake: 'La mesa para cuatro'
      },
      {
        title: 'La décima persona',
        intro: 'Al levantar la foto, Vera descubre en el reverso la marca redonda de una taza. Alguien apoyó el café sobre la copia todavía húmeda.',
        a: {
          source: 'Ampliación de la cucharilla',
          clues: [
            'Hay nueve sillas ocupadas. Al borde de la mesa cuento una taza más que sillas.',
            'La mano de la cucharilla aprieta el disparador. En la muñeca cuelga una tarjeta de la fundación.',
            'La ampliación está invertida de lado a lado. En el reflejo se leen las cifras 7 · 1 · 4.'
          ],
          task: 'Pide a Vera los datos del 002 y de la orden de vigilancia. Une la acreditación reflejada con la ficha de personal que coincide en número y segundo apellido.',
          type: 'choose',
          items: ['Inés · S… · 417', 'Isabel · R… · 714', 'Isabel · R… · 417', 'Isabel · S… · 417', 'Inés · R… · 471'],
          answer: [2]
        },
        b: {
          source: 'Personal de la fundación · Seguimiento',
          clues: [
            'Del segundo apellido de la titular del 002 queda la inicial R. En la nómina de Isabel se ve la misma inicial.',
            'La orden de vigilar a las hermanas lleva el número de la tarjeta de quien tomó la foto. Al final se conserva un 7.',
            'El borde de la hoja de seguimiento tiene la firma de Gabriel. El índice de nacimientos termina en el 009.'
          ],
          task: 'Pide a Clara que cuente a todas las personas presentes, incluida la que hizo la foto. Introduce esa cantidad y, detrás, las tres cifras de la tarjeta tal como se leen fuera del reflejo.',
          type: 'code',
          answer: [1, 0, 4, 1, 7]
        },
        reveal: 'Isabel reconoce la tarjeta 417. Era la décima persona en aquella reunión y la segunda niña en el archivo de Alicia. Las hermanas le enseñan las órdenes firmadas por Gabriel.\n—Me pedía que le dijera adónde ibais. Os voy a enseñar lo que le mandé.',
        keepsake: 'Las órdenes de vigilancia'
      },
      {
        title: 'El archivo del fotógrafo',
        intro: 'Inés extiende una mano sobre la mesa. Quedan dos pequeñas honduras en la palma, allí donde ha apretado las llaves del archivo durante todo el trayecto.',
        a: {
          source: 'Funda vacía · Santa Lucía, 1986',
          clues: [
            'Al trasluz se lee «Negativos originales». Una punta del plástico ha dejado una raya diagonal sobre la imagen de la tapa.',
            'En la primera toma la caja tiene una marca distinta, un arañazo en forma de V junto al cierre. En la segunda, la cámara cambia de manos.',
            'En el álbum familiar, Elena escribió «Limonero» bajo la única rama que sujetó con un pañuelo.'
          ],
          task: 'Pide a Vera las marcas del índice de Inés. Orienta el microfilm con la muesca de entrada a la izquierda y ajusta las tres ruedas en el sentido de proyección.',
          type: 'dial',
          items: ['Cruz', 'Círculo', 'Luna', 'Triángulo', 'Cuadrado'],
          answer: [3, 1, 0]
        },
        b: {
          source: 'Índice de custodia y película del jardín',
          clues: [
            'Santa Lucía · 1986. En el índice la muesca de entrada está a la derecha.',
            'De izquierda a derecha, en el papel de Inés, hay una cruz, un círculo y un triángulo.',
            'Tras el corte, la pala se acerca al suelo. Hay una segunda caja al pie de otra rama.'
          ],
          task: 'Compara con Clara el arañazo de la caja y la rama del limonero. Tras el cambio de cámara, detén la cinta en el primer contacto de la pala con la tierra.',
          type: 'choose',
          items: ['V · rama libre · toca', 'Raya · pañuelo · toca', 'V · pañuelo · en alto', 'V · pañuelo · toca', 'V · pañuelo · ya cavado'],
          answer: [3]
        },
        reveal: 'Inés entrega los originales y el índice. La funda de los negativos está vacía. La caja entra cerrada en la imagen y desaparece bajo la tierra.\nClara vuelve al principio del vídeo de Alicia. Lo para antes de la primera palabra.\n—Se mordía el interior del labio antes de hablar.\n—Tú haces lo mismo —dice Vera.\nEsta vez Clara lo ve hasta el final.\nLlega una imagen de la casa. Una excavadora en la entrada. Una cadena alrededor del limonero. Gabriel habla con el operario.\n—El árbol entero. Que no quede ninguna raíz.\nVera amplía el fotograma de las niñas.\n—Si hubiéramos querido esconder algo de papá, ¿lo habríamos enterrado justo donde él podía vernos desde la ventana?\n—A menos que quisiéramos que nos viera.',
        keepsake: 'El índice, el microfilm y la cinta'
      }
    ],
    decision: {
      prompt: 'Antes de salir hacia el jardín, Vera sostiene el sobre de Inés. «¿Nos llevamos todo esto a casa de papá?»',
      options: [
        ['Llevar todo en la misma bolsa', 'Clara guarda el microfilm junto al índice y la declaración de Isabel. Se cuelga la bolsa bajo el abrigo.', 0],
        ['Dejar una copia a resguardo', 'Inés guarda copias del índice, el microfilm y la declaración de Isabel. Vera se lleva los originales.', 1]
      ]
    }
  }
]
