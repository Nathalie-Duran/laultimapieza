export default [
  {
    n: 3,
    title: 'El hombre en quien confías',
    intro: '5 de noviembre, nueve en punto. Clara deja la cinta de Elena sobre la mesa seis. Marcos ha pedido dos cafés y ha dejado libre la silla que mira a la puerta.\n—Tu padre se sentaba siempre ahí, Clara.\n—¿Y el tuyo?\n—El mío le hacía creer que estaba leyendo el periódico.',
    steps: [
      {
        title: 'La mesa seis',
        intro: 'Entre las hojas de un periódico viejo, el inspector guardó una foto de esta mesa. En el espejo del fondo se ve una mano alzando una persiana. Clara prueba a ponerse de pie. La mano desaparece detrás de una columna.',
        a: {
          source: 'Foto tomada desde la mesa seis',
          clues: [
            'En el espejo hay una taza a la izquierda, una columna en medio y un toldo a rayas a la derecha.',
            'La mano se ve justo entre el toldo y la columna.',
            'Se lee al revés hasta el nombre del café.'
          ],
          task: 'Pide a Marcos las dos líneas de visión. Elige el asiento desde el que el inspector podía ver a la vez la puerta y la persiana en el espejo.',
          type: 'choose',
          items: ['Sofá del fondo', 'Silla de la barra', 'Banco de la ventana', 'Taburete alto'],
          answer: [2]
        },
        b: {
          source: 'Croquis bajo el periódico',
          clues: [
            'Se ve la puerta desde el banco de la ventana, la silla de la barra y el taburete alto.',
            'La persiana solo aparece en el espejo desde el sofá del fondo y el banco de la ventana.'
          ],
          task: 'Pregunta a Clara qué tres referencias ve en la foto y en qué orden. Corrige el reflejo para situarlas de izquierda a derecha tal como se verían de frente.',
          type: 'order',
          items: ['Columna', 'Taza', 'Toldo'],
          answer: [2, 0, 1]
        },
        reveal: 'Marcos ocupa el asiento del inspector. En el espejo ve el local de enfrente. La mano estaba levantando la persiana del estudio de Gabriel. Mientras Clara se vuelve para mirarlo, la persiana sube unos centímetros.',
        keepsake: 'La vista del inspector'
      },
      {
        title: 'El escaparate',
        intro: 'El estudio lleva quince años cerrado. En el cristal quedan los cercos de los retratos que Gabriel retiró al marcharse. Clara pega la frente al vidrio y ve dos veces la misma ventana.',
        a: {
          source: 'Marcas en el cristal',
          clues: [
            'La primera lámina lleva grabado un ojo. Por su otra cara se ve el dibujo de un peine.',
            'La lámina del medio tiene un peine en una cara y una estrella en la otra.',
            'La última une la estrella con una luna. La luna debe mirar hacia la calle.'
          ],
          task: 'Marcos observa el cristal desde ambos extremos. Pídele qué dibujos cambian de sitio respecto al marco. Señala los dos que son reflejos.',
          type: 'multi',
          items: ['Ancla', 'Barco', 'Farol', 'Sombrero', 'Flor de lis'],
          answer: [0, 3]
        },
        b: {
          source: 'Dos vistas de la vitrina',
          clues: [
            'Desde la puerta, el ancla tapa la proa del barco. Desde la esquina se desplaza hasta la popa.',
            'El sombrero, antes sobre el farol, se aparta de él al caminar.',
            'Barco, farol y flor de lis siguen en las mismas marcas del marco.'
          ],
          task: 'Pide a Clara las dos caras de cada lámina. Une los dibujos iguales. En las tres ruedas coloca lo que muestra cada lámina hacia la calle, empezando por la más cercana a la acera.',
          type: 'dial',
          items: ['Peine', 'Ojo', 'Sol', 'Luna', 'Estrella'],
          answer: [3, 4, 0]
        },
        reveal: 'Dos cristales inclinados duplicaban la luz de la ventana. Detrás del falso fondo hay un sobre con la letra de Clara, la de cuando escribía la erre al revés. «Por si papá vuelve a dejarse la llave». La llave sigue dentro.',
        keepsake: 'Llave del estudio'
      },
      {
        title: 'El laboratorio rojo',
        intro: 'La llave gira sin hacer ruido. En el cuarto oscuro hay una ampliadora, tres cubetas y una tira de prueba todavía húmeda. Alguien ha estado trabajando aquí esta noche.',
        a: {
          source: 'Tira de exposición',
          clues: [
            'Cinco franjas de prueba. En cada una aparece una figura al encender la lámpara roja.',
            'Desde el extremo con la pinza se ven una torre, dos ventanas, otra torre y una última ventana.',
            'Las torres son altas. Las ventanas tienen la mitad de altura.'
          ],
          task: 'Pregunta a Marcos por las cubetas y el orden de trabajo. Reconstruye el recorrido del papel fotográfico, desde la ampliadora hasta que se cuelga.',
          type: 'order',
          items: ['Fijador', 'Pinza', 'Ampliadora', 'Lavado', 'Revelador', 'Baño de paro'],
          answer: [2, 4, 5, 0, 3, 1]
        },
        b: {
          source: 'Cuaderno de prácticas',
          clues: [
            'El papel sale de la ampliadora y entra en el revelador.',
            'El baño de paro separa el revelador del fijador.',
            'Después del fijador se lava la copia. La pinza va al final.'
          ],
          task: 'Pide a Clara que lea la tira desde la pinza. Reproduce en la lámpara una exposición larga por figura alta y una corta por figura baja.',
          type: 'signal',
          answer: [1, 0, 0, 1, 0]
        },
        reveal: 'En el papel aparece una fachada de piedra. Hay una bicicleta en la entrada y un hombre de espaldas podando camelias.\n—Es mi padre —dice Marcos—. Esa tarde me castigó por dejar la bici fuera. Me acuerdo de lo que llovió.\nEn el reverso, Gabriel había anotado la hora a la que el inspector salía de casa.',
        keepsake: 'La copia aún húmeda'
      },
      {
        title: 'La casa de las camelias',
        intro: 'Marcos abre la puerta de la casa de piedra con el hombro. En el recibidor, un calendario de sobremesa sigue abierto por noviembre. Clara le pregunta dónde guardaba su padre lo que no quería llevar a comisaría.',
        a: {
          source: 'La rutina del inspector',
          clues: [
            'Un lunes rodeado en rojo. «Volver a casa a las 19:35».',
            'La caminata de regreso duraba veinte minutos.',
            'Sobre el revistero, un reloj con una placa. «A la hora a la que salgo de comisaría».'
          ],
          task: 'Marcos recuerda el orden de las habitaciones. Sigue los pasos de su padre desde el recibidor hasta donde guardaba el periódico. Incluye todas las baldosas.',
          type: 'map',
          answer: ['A4', 'A3', 'B3', 'C3', 'C2', 'C1', 'B1']
        },
        b: {
          source: 'El recorrido de vuelta',
          clues: [
            'Entraba en A4. Subía una baldosa para colgar el abrigo.',
            'Cruzaba a la derecha hasta la columna C para soltar las llaves.',
            'Subía hasta la primera fila y daba un paso a la izquierda para guardar el periódico.'
          ],
          task: 'Pide a Clara la hora a la que tu padre debía estar en casa y cuánto tardaba andando. Marca en el reloj las cuatro cifras de su hora de salida de comisaría.',
          type: 'code',
          answer: [1, 9, 1, 5]
        },
        reveal: 'La aguja de los minutos se detiene en el cuarto. Marcos retira el revistero. Uno de los ladrillos tiene el canto negro de tinta de periódico. Al sacarlo, el resto de la hilera se inclina hacia fuera.',
        keepsake: 'El escondite del revistero'
      },
      {
        title: 'Las nueve carpetas',
        intro: 'En el hueco hay nueve carpetas de cartón atadas con una media de nailon. Cada una tiene un nombre y una fecha. Marcos encuentra una nota de su padre. «Si vuelves a abrirlas, empieza por las fechas que alguien corrigió».',
        a: {
          source: 'Papel carbón del registro',
          clues: [
            'En la copia de carbón, el primer ingreso es del año 1985.',
            'La última anotación se hizo en 1999. Las dos pertenecen a la misma serie.',
            'La etiqueta del lomo usaba solo las dos últimas cifras de cada año.'
          ],
          task: 'Pide a Marcos las señales de manipulación. Aparta los dos expedientes donde coinciden una fecha raspada y una corrección en tinta violeta.',
          type: 'multi',
          items: ['Carpeta 1', 'Carpeta 3', 'Carpeta 5', 'Carpeta 7', 'Carpeta 9'],
          answer: [1, 4]
        },
        b: {
          source: 'Fechas a contraluz',
          clues: [
            'Los números 1, 3 y 9 tienen fibras levantadas donde se raspó el año.',
            'Bajo la lámpara, las correcciones de las carpetas 3, 5 y 9 se vuelven violetas.',
            'La 7 conserva el sello de entrada intacto.'
          ],
          task: 'Pregunta a Clara cómo fechaba tu padre las series en el lomo. Introduce primero las cifras del año más antiguo y después las del último.',
          type: 'code',
          answer: [8, 5, 9, 9]
        },
        reveal: 'Nueve mujeres desaparecidas entre 1985 y 1999. En las carpetas hay denuncias por malos tratos y copias de partes del sanatorio de Santa Lucía. Una mujer dejó escrito dónde recoger a su hija al salir del colegio. El inspector subrayó el nombre de la persona autorizada para hacerlo. Alicia Montenegro.',
        keepsake: 'Los nombres de las nueve'
      },
      {
        title: 'Lo que Marcos sabía',
        intro: 'Clara abre el diario del inspector por el pliegue más gastado. Marcos saca del bolsillo una carta que lleva doblada en cuatro.\n—¿Desde cuándo la tienes?\n—Desde antes de que me llamaras.',
        a: {
          source: 'Diario del inspector',
          clues: [
            'El inspector usaba un barco para las diligencias del puerto y una casa para las visitas a domicilio.',
            'Una pluma señalaba las cartas privadas.',
            'La única entrada con una esquina quemada lleva tres marcas. Visita, carta, visita.'
          ],
          task: 'En el diario hay dos entradas. Junto a la pluma se lee «G. V. ← A. M.». Junto a la casa, «G. V. → A. M.». Pide a Marcos la clave de las flechas. ¿Quién visitó a quién?',
          type: 'choose',
          items: ['El inspector visitó a Alicia', 'Gabriel visitó a Marcos', 'Gabriel visitó a Alicia', 'Alicia visitó a Gabriel'],
          answer: [2]
        },
        b: {
          source: 'Margen de la carta',
          clues: [
            '«G. V. es el fotógrafo, Gabriel Valdés. A. M. es Alicia Montenegro».',
            '«En las cartas la punta de la flecha señala al destinatario. En las visitas señala a quien abre la puerta».'
          ],
          task: 'Pide a Clara las tres anotaciones de la página quemada y la leyenda del inspector. Gira los símbolos del cierre en orden de lectura.',
          type: 'dial',
          items: ['Barco', 'Casa', 'Pluma', 'Llave', 'Cruz'],
          answer: [1, 2, 1]
        },
        reveal: 'Clara lee el diario. «Gabriel sospecha que una de las niñas no es quien cree ser. Alicia conserva los documentos».\nMarcos le entrega la carta. «Si aparece Irene Costa, no llames a Gabriel. Antes de llevar a Clara hasta ella, asegúrate de que ha dejado de confiar en su padre».\nEn el sobre, una foto del faro tomada desde el puerto. Dos luces brillan a distinta altura.',
        keepsake: 'La advertencia del inspector'
      }
    ],
    decision: {
      prompt: 'Marcos deja la carta entre los dos. «Te he contado lo que me pidió. ¿Me dejas leer lo que escribió sobre las niñas?»',
      options: [
        ['Cerrar el diario por ahora', 'Clara envuelve el cuaderno en su bufanda. Marcos recoge su taza sin levantarse de la mesa.', 0],
        ['Leer juntos la página entera', 'Clara le acerca la silla. Marcos reconoce una llamada a pie de página y la copia en el reverso de la foto.', 1]
      ]
    }
  },
  {
    n: 4,
    title: 'La última fotografía',
    intro: '6 de noviembre. A la hora en que el fotógrafo tomó la imagen, Clara y Marcos vuelven al puerto. La linterna del faro barre la bahía. Un poco más abajo, una luz diminuta parece contestarle.',
    steps: [
      {
        title: 'La luz equivocada',
        intro: 'Clara apoya la foto del inspector en el pretil. Marcos corre hasta la lonja con el plano abierto. Desde allí, la luz que parecía salir del agua se ve encima del tejado de una caseta.',
        a: {
          source: 'Prueba de luz del inspector',
          clues: [
            'La señal de la linterna grande se repite en grupos de tres destellos iguales.',
            'La pequeña empieza con una raya. Después hay dos puntos entre esa raya y otra.',
            'Una última raya cierra el grupo de la luz pequeña.'
          ],
          task: 'Pide a Marcos las dos líneas de visión del plano. Localiza el único punto donde se cortan para saber de dónde sale la luz baja.',
          type: 'choose',
          items: ['Azotea de la lonja', 'Espigón', 'Boya del canal', 'Ventana del faro', 'Muelle viejo'],
          answer: [3]
        },
        b: {
          source: 'Dos líneas sobre la carta del puerto',
          clues: [
            'Desde el pretil, la visual pasa por el muelle viejo, la boya y una ventana baja del faro.',
            'Desde la lonja se alinean el espigón, la ventana baja del faro y la caseta del motor.'
          ],
          task: 'Pregunta a Clara qué destellos da la luz que se distingue de la linterna grande. Devuelve un pulso largo por raya y uno corto por punto.',
          type: 'signal',
          answer: [1, 0, 0, 1, 1]
        },
        reveal: 'La luz baja responde al instante. Marcos echa a correr por las escaleras del faro. Al llegar a la ventana encuentra una linterna de bolsillo sujeta al mecanismo de giro con una cinta del pelo. Clara recuerda el tirón que daba Vera para quitársela de la coleta.',
        keepsake: 'La cinta del pelo'
      },
      {
        title: 'El corazón del faro',
        intro: 'Se va la luz. El haz da media vuelta por inercia y se detiene. Desde el interior del pedestal, algo golpea la chapa una vez por segundo.',
        a: {
          source: 'Esquema de la maqueta de guardia',
          clues: [
            'La manivela mueve la rueda grande mediante una correa.',
            'La rueda acciona un piñón pequeño y el piñón arrastra la leva.',
            'La campanilla solo suena cuando la leva la toca.'
          ],
          task: 'Pide a Marcos que cuente los golpes entre dos campanadas y las vueltas que necesita el mecanismo. Introduce los golpes de una vuelta y, detrás, el total de golpes, con dos cifras por dato.',
          type: 'code',
          answer: [1, 2, 3, 6]
        },
        b: {
          source: 'Anotación del farero',
          clues: [
            'Desde que suena la campana hasta que vuelve a sonar hay doce golpes. Es una vuelta completa.',
            'Para que salga el cajón hacen falta tres vueltas seguidas, siempre en el mismo sentido.'
          ],
          task: 'Pide a Clara que siga el movimiento en el dibujo de la maqueta. Ordena las piezas desde la que se gira con la mano hasta la que emite el sonido.',
          type: 'order',
          items: ['Leva', 'Rueda', 'Campana', 'Manivela', 'Piñón', 'Correa'],
          answer: [3, 5, 1, 4, 0, 2]
        },
        reveal: 'El golpe se interrumpe. Sale un cajón tan estrecho que apenas cabe una mano. En el fondo hay un croquis de las galerías bajo el faro. Una frase escrita con bolígrafo azul sigue la línea del agua. «Solo a la vuelta de la marea».',
        keepsake: 'El croquis de las galerías'
      },
      {
        title: 'El túnel de las mareas',
        intro: 'El agua ha dejado una cenefa de algas en la pared. En cada cruce hay una flecha de tiza y otra arañada en la piedra. Nunca apuntan en la misma dirección.',
        a: {
          source: 'Leyenda del embarcadero',
          clues: [
            'La tiza indica la entrada desde el agua. Las incisiones en piedra conducen en sentido contrario, hacia el mar.',
            'En la primera bifurcación, la piedra señala un pez. En la segunda, una caracola.',
            'En la tercera, la piedra repite el primer dibujo. La tiza señala un ancla.'
          ],
          task: 'Marcos tiene la ruta que parte de la escalera. Dibuja el trayecto completo hasta la hornacina. Marca la salida y cada casilla por la que pasas.',
          type: 'map',
          answer: ['B4', 'B3', 'A3', 'A2', 'A1', 'B1', 'C1', 'C2']
        },
        b: {
          source: 'Trazado de la galería seca',
          clues: [
            'La escalera desemboca en B4. Sube una casilla y toma la salida de la izquierda hasta la columna A.',
            'Sigue por esa columna hasta la fila 1.',
            'Cruza dos casillas a la derecha y baja una hasta el hueco en la roca.'
          ],
          task: 'Avanzáis hacia el mar. Pregunta a Clara qué marcas seguir. Coloca en el cierre de la hornacina los tres dibujos que indican el camino de salida.',
          type: 'dial',
          items: ['Ancla', 'Caracola', 'Gaviota', 'Pez', 'Faro'],
          answer: [3, 1, 3]
        },
        reveal: 'Una caja de hojalata, sellada con cera, guarda una cámara infantil. En la correa hay dos iniciales bordadas en amarillo. V. V.\n—Se me cayó una vez —dice Clara—. Le dije a Vera que había sido el perro.\nPasa el pulgar por la abolladura. Sigue ahí.',
        keepsake: 'La cámara de Vera'
      },
      {
        title: 'Treinta y seis recuerdos',
        intro: 'Al otro extremo del túnel hay un embarcadero. Julián espera con una lámpara de pesca a sus pies. Al reconocer la cámara, pasa la mano por un banco y os hace sitio entre las redes.',
        a: {
          source: 'La funda de la cámara',
          clues: [
            'En el forro, Vera dibujó una barca sobre dos rayas onduladas.',
            'En las esquinas de sus tiras de prueba hacía dos agujeros juntos y uno separado.',
            'Los rollos del estudio llevaban una sola raya y tres agujeros seguidos.'
          ],
          task: 'Pide a Marcos que lea las notas de Julián. Ordena las cuatro fotos del embarcadero según lo que va cambiando en la barca.',
          type: 'order',
          items: ['Barca vacía y suelta', 'Cuerda en el poste', 'Remo en el agua', 'Cuerda en la borda'],
          answer: [1, 3, 0, 2]
        },
        b: {
          source: 'El cuaderno de Julián',
          clues: [
            'Al llegar, la cuerda seguía en el poste.',
            'Julián la soltó y la apoyó un instante en la borda antes de guardarla en el muelle.',
            'La barca quedó vacía y suelta. Solo entonces subió Julián y metió el remo en el agua.'
          ],
          task: 'Pide a Clara los dos rasgos que distinguen las tiras de Vera. Separa las dos fundas de su carrete de las que pertenecen al estudio.',
          type: 'multi',
          items: ['A · dos olas · •• / •', 'B · una ola · •••', 'C · dos olas · •••', 'D · una ola · •• / •', 'E · dos olas · •• / •'],
          answer: [0, 4]
        },
        reveal: '—Me pidió que lo revelara yo —dice Julián—. Se quedó a mi lado hasta que se secó la última tira.\nLas fundas son de un carrete de treinta y seis fotos. Clara cuenta treinta y cinco negativos. El último está cortado a ras del número.',
        keepsake: 'El carrete incompleto'
      },
      {
        title: 'El negativo perdido',
        intro: 'En la hoja de inventario, Julián escribió «cámara, funda, correa, placa». Clara vuelve a vaciar la caja. Le sobran dos tornillos y le falta una placa.',
        a: {
          source: 'Dibujo de la base de la cámara',
          clues: [
            'Mirando la base de frente, a la izquierda hay un tornillo de cruz. En el centro, una ranura recta.',
            'A la derecha se distingue un hueco triangular.',
            'La tapa debe apoyarse boca abajo para que la placa resbale. Al darle la vuelta se intercambian izquierda y derecha.'
          ],
          task: 'Pide a Marcos que te describa las muescas del resorte, desde el extremo del objetivo. Para liberar la placa, imita las profundas con pulsos largos y las superficiales con cortos.',
          type: 'signal',
          answer: [0, 1, 0, 0, 1, 1]
        },
        b: {
          source: 'Resorte de la correa',
          clues: [
            'Del lado del objetivo hay una muesca superficial seguida de otra profunda.',
            'En el centro hay dos superficiales juntas.',
            'En el extremo más alejado se hunden los dos últimos dientes hasta el fondo.'
          ],
          task: 'Pide a Clara las formas del dibujo y cómo hay que apoyar la tapa. Ajusta las tres ruedas de izquierda a derecha tal como quedan en la posición de apertura.',
          type: 'dial',
          items: ['Cruz', 'Círculo', 'Triángulo', 'Ranura', 'Cuadrado'],
          answer: [2, 3, 0]
        },
        reveal: 'La placa cae sobre las rodillas de Clara. En la cara interior hay dos mitades de película protegidas por papel de seda. Junto al corte se lee «36».\n—Esta la sacó la cámara sola —dice Julián—. Vera puso el disparador y vino corriendo.',
        keepsake: 'Las dos mitades del negativo'
      },
      {
        title: 'La última fotografía',
        intro: 'Clara ilumina la mitad izquierda. Marcos apoya la derecha sobre el cristal de la lámpara. El corte se llevó una franja de imagen, pero las sombras continúan a ambos lados.',
        a: {
          source: 'Mitad izquierda · Las figuras',
          clues: [
            'El borde de abajo conserva el sello de la denuncia. 14 de noviembre de 1999, 23:17.',
            'Julián anotó junto al marco el intervalo hasta la foto. Tres horas y veintiséis minutos.',
            'Los dos puntos del reloj separan horas de minutos. El primer dígito se ha velado.'
          ],
          task: 'Pregunta a Marcos por el reflejo del agua. Ordena de izquierda a derecha las tres figuras reales, empezando por la que queda más lejos de la barca. Debes corregir el orden de su tira.',
          type: 'order',
          items: ['Niña con caja', 'Hombre de gorra', 'Hombre de abrigo'],
          answer: [2, 0, 1]
        },
        b: {
          source: 'Mitad derecha · El puerto',
          clues: [
            'La barca está a la derecha. En el reflejo se distinguen los pies de tres figuras junto a la borda.',
            'Leí la tira desde la barca hacia tierra, de derecha a izquierda.',
            'Primero el hombre de gorra. Después, una niña con una caja. Al final, el hombre del abrigo.'
          ],
          task: 'Clara tiene la hora de la denuncia y el tiempo que pasó hasta esta foto. Reconstruye las cuatro cifras del reloj del puerto en formato de 24 horas. Ten en cuenta el cambio de día.',
          type: 'code',
          answer: [0, 2, 4, 3]
        },
        eco:'abrigo',
        reveal: '15 de noviembre de 1999, 02:43. Tres horas y veintiséis minutos después de la denuncia, Vera seguía viva. Sonríe, con el abrigo blanco y una caja de madera en los brazos. Julián y el inspector Andrade la ayudan a subir a la barca rumbo a Portugal.\n—¿Qué hicimos con el pájaro, Clara?\nLa voz viene de detrás de ella.\n—Abrimos la jaula. Y enterramos los botones bajo el limonero. Tú el blanco. Yo el azul.\nUna mujer de abrigo rojo se aparta el pelo de la ceja izquierda. Clara reconoce la cicatriz.\n—Hola, Clarita.\nSe abrazan. Cuando se separan, Vera sigue sujetándola por los codos.',
        keepsake: 'Fotografía 36'
      }
    ],
    decision: {
      prompt: 'Frente al mar, el móvil de Clara empieza a sonar. Es Gabriel. Vera mira la pantalla.\n—¿Sigues contándole todo a papá?',
      options: [
        ['Contestar delante de Vera', 'Al oír la voz de su padre, Vera se aparta un paso y busca con la mirada el camino del hotel.', 0],
        ['Silenciar el móvil y quedarte con ella', '—He venido a escucharte.\nVera coge a Clara de la mano. Las dos se quedan mirando el mar.', 1]
      ]
    }
  }
]
