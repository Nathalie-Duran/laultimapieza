export default [
  {
    n: 8,
    title: 'Las tres horas perdidas',
    intro: 'Elena os espera en el faro. Deja una caja de dibujos en el suelo y se sienta junto a ella, con las piernas cruzadas, como cuando os leía en la cama.\n—Antes de abrirla, Clara, quiero que sepas una cosa. Tenías trece años.',
    steps: [
      {
        title: 'La llamada',
        intro: 'Vera reconoce la caja de lápices. Alguien ha pegado una cinta de contestador al fondo, bajo un plano del puerto que las niñas llenaron de golondrinas.',
        a: {
          source: 'Plano de las golondrinas',
          clues: [
            'La única golondrina posada está en B1. Lleva un hilo rojo en el pico.',
            'El hilo baja hasta la fila 3 y cruza a la izquierda hasta el borde.',
            'Desde allí baja una casilla y sigue toda la fila hacia el mar, a la derecha.'
          ],
          task: 'Pide a Vera los ruidos de la cinta. Ordena los tres que llegan de la calle, sin incluir el mecanismo del teléfono.',
          type: 'order',
          items: ['Cadena', 'Moneda', 'Campana', 'Bocina', 'Disco de marcar'],
          answer: [3, 0, 2]
        },
        b: {
          source: 'Cinta del contestador',
          clues: [
            'Una moneda cae en la ranura. Gira el disco de marcar.',
            'Se oye una bocina. Al apagarse, una cadena golpea el mástil.',
            'La campana del muelle tapa el último golpe de la cadena. Una niña toma aire.'
          ],
          task: 'Pide a Clara dónde empieza el hilo y sigue su recorrido, casilla a casilla, hasta la cabina del muelle.',
          type: 'map',
          answer: ['B1', 'B2', 'B3', 'A3', 'A4', 'B4', 'C4', 'D4']
        },
        reveal: '—Papá, soy Clara. Nos vamos por el embarcadero de Julián. Si vienes ahora, todavía puedes alcanzarnos.\nLa Clara de trece años espera a que alguien coja el teléfono. La de ahora le pide en voz baja que cuelgue.',
        keepsake: 'La voz de Clara'
      },
      {
        title: 'Dos niñas en la oscuridad',
        intro: '14 de noviembre de 1999. El camino del acantilado se ha quedado sin luz. En el margen del dibujo, Vera le ha puesto pestañas al faro.',
        a: {
          source: 'Piedras pintadas',
          clues: [
            'Desde el puerto, la primera piedra tiene pintada una casa sin tejado. Solo queda un cuadrado.',
            'La marca del recodo es el mismo cuadrado partido por una diagonal. Se conserva la mitad, un triángulo.',
            'Junto al faro, la tiza ha dejado un aro blanco sin nada dentro.'
          ],
          task: 'Recupera el saludo de Vera. Pídele los trazos de la linterna y léelos desde el borde que lleva la estrella. Los puntos son destellos cortos y las rayas, largos.',
          type: 'signal',
          answer: [0, 1, 1, 0, 0]
        },
        b: {
          source: 'El dibujo de la linterna',
          clues: [
            'Los trazos de luz ocupan una tira de papel arrancada de un cuaderno.',
            'De izquierda a derecha hay dos puntos, dos rayas y un punto.',
            'La estrella está en el extremo derecho. En el izquierdo queda un agujero de la espiral.'
          ],
          task: 'Pregunta a Clara qué figuras se conservan en las piedras. Ajusta las tres ruedas en el sentido de la subida desde el puerto.',
          type: 'dial',
          items: ['Círculo', 'Estrella', 'Cuadrado', 'Cruz', 'Triángulo'],
          answer: [2, 4, 0]
        },
        reveal: 'Vera tenía once años. Hacía las señales con la mano dentro de la manga para que el plástico de la linterna no le quemara los dedos. Arriba las esperaba Alicia con el abrigo abierto. Cabían las dos.',
        keepsake: 'El saludo de la linterna'
      },
      {
        title: 'El último abrazo',
        intro: 'Las dos recordáis el olor a lana mojada. Después, cada una recuerda un lado de la escalera. Elena os pide que tendáis los dibujos en el suelo.',
        a: {
          source: 'Astillas de la barandilla',
          clues: [
            'El borde que quedó en el muro tiene una mella en forma de V y una gota de pintura verde intacta.',
            'La otra mitad debe tener una punta que entre en la V.',
            'En el corte se ve la mitad de un clavo de cobre. La pintura verde no llega hasta la rotura.'
          ],
          task: 'Pide a Vera las relaciones entre las cuatro viñetas. Reconstruye lo que pasó en los escalones, desde la llegada de las botas hasta el último dibujo.',
          type: 'order',
          items: ['Mano en la manga', 'Barandilla rota', 'Botas en el rellano', 'Cabeza contra el muro'],
          answer: [2, 0, 3, 1]
        },
        b: {
          source: 'Cuatro viñetas sin fecha',
          clues: [
            'Cuando aparecen las botas en el rellano, la manga de Clara todavía cuelga libre.',
            'Una mano agarra la manga. La cabeza de Clara golpea el muro mientras la mano sigue ahí.',
            'En el momento del golpe la barandilla aún está entera.'
          ],
          task: 'Haz que Clara te describa la rotura. Elige la astilla que completaría el borde del muro y el clavo partido.',
          type: 'choose',
          items: ['Punta y hierro', 'Mella y cobre', 'Punta y cobre', 'Corte recto verde'],
          answer: [2]
        },
        reveal: 'Gabriel cogió a Clara por la manga. Ella perdió pie y se golpeó la cabeza. Alicia se interpuso. Cuando él la apartó, la madera cedió.\n—Yo tenía su abrigo agarrado —dice Vera—. Mucho rato después de que se cayera, aún lo tenía agarrado.',
        keepsake: 'La rotura del pasamanos'
      },
      {
        title: 'La fecha de nacimiento',
        intro: 'Elena le pide a Clara la pulsera que encontró la primera noche. En una foto de maternidad, una mujer sostiene a una recién nacida. Las dos llevan una pulsera igual.',
        a: {
          source: 'Pulsera de la primera noche',
          clues: [
            'En el plástico se lee SL-860312-04. El plástico está áspero junto al cierre.',
            'En el reverso, un esquema explica los seis dígitos centrales. Año · mes · día, dos cifras por dato.',
            'En las pulseras de madre e hija coinciden la fecha y el número de cuna, las dos cifras finales.'
          ],
          task: 'Vera tiene las anotaciones del parto y de la foto. Pídele la hora de nacimiento. Marca cuatro cifras, con el cero inicial.',
          type: 'code',
          answer: [0, 3, 1, 7]
        },
        b: {
          source: 'Reverso del retrato',
          clues: [
            'En lápiz azul, «Primera respiración, tres y diecisiete de la madrugada».',
            'La tinta roja corresponde al fotógrafo. «Toma junto a la ventana, 08:40».',
            'En el margen han estampado el peso, 3.120 g.'
          ],
          task: 'Pídele a Clara cómo descifrar la pulsera. Elige la ficha materna que coincide tanto en la fecha como en la cuna.',
          type: 'choose',
          items: ['3 dic 86 · 04', '12 mar 86 · 40', '12 mar 88 · 04', '12 mar 86 · 04', '3 dic 86 · 40'],
          answer: [3]
        },
        eco:'reloj',
        reveal: 'SL-860312-04. 12 de marzo de 1986. Niña, 3.120 gramos. Padre, Gabriel Valdés. Madre, Alicia Montenegro.\nEn la foto ya es de día. El reloj de la pared está detenido a las 03:17, la hora en que nació Clara.\nClara abre la carta que Alicia cerró en 1986 creyendo que su hija había muerto. «Te he tenido tan poco rato que aún llevo el brazo doblado para no despertarte».',
        keepsake: 'La carta de Alicia'
      },
      {
        title: 'Las dos madres',
        intro: '—¿Cómo averiguaste que me estaba buscando?\nElena vacía dos sobres. Unas hojas llevan el membrete del sanatorio. Otras, el dibujo de una golondrina en el doblez.',
        a: {
          source: 'La carpeta de Elena',
          clues: [
            'En 1986, Gabriel le entregó la copia de una renuncia. El espacio de la firma está vacío.',
            'En 1999, Elena encontró a Alicia. Compararon sus papeles antes de pedir cita para denunciar.',
            'Al volver de pedir la cita compraron los billetes. Los guardaron doblados dentro de la solicitud.'
          ],
          task: 'Pregunta a Vera por las hojas reunidas por Alicia. Separa las dos que contradicen la versión de que entregó a su hija por voluntad propia.',
          type: 'multi',
          items: ['Factura de la sala', 'Petición de ver a la niña', 'Recibo de lavandería', 'Aviso de fallecimiento', 'Hoja de comidas'],
          answer: [1, 3]
        },
        b: {
          source: 'La carpeta de Alicia',
          clues: [
            'Junto a las facturas, una petición de puño y letra. «Quiero que me traigan a mi hija».',
            'Un aviso del sanatorio dice que la recién nacida murió durante la madrugada.',
            'La cuenta de la habitación incluye las comidas y la ropa de cama.'
          ],
          task: 'Pide a Clara que reconstruya los pasos de Elena. Ordena los documentos y encuentros desde 1986 hasta la víspera de la huida.',
          type: 'order',
          items: ['Billetes', 'Copia sin firma', 'Cita para denunciar', 'Comparar papeles'],
          answer: [1, 3, 2, 0]
        },
        reveal: 'Gabriel le dijo a Elena que Alicia había renunciado a Clara. A Alicia le dijeron que su hija había muerto. En 1999 las dos mujeres preparaban la denuncia y la huida con las niñas.\n—¿Y ella cómo me llamaba?\n—Clara. En todas las cartas te llamaba Clara.',
        keepsake: 'Los dos sobres'
      },
      {
        title: 'Las tres horas perdidas',
        intro: 'Los relojes del hotel y del faro no se ven desde la cabina. Esta vez tenéis los partes de ambos. En el centro de la mesa quedan seis espacios vacíos.',
        a: {
          source: 'Libro del Miramar',
          clues: [
            '22:16 · Gabriel llama al hotel. Beatriz descuelga.',
            '23:09 · Beatriz facilita el número de habitación, la 24.',
            '23:10 · Lucía corre por el pasillo para avisar a las niñas.'
          ],
          task: 'Pide a Vera que sitúe la llamada de la cabina, la denuncia y la llegada al faro. Ordena los tres hechos que ocurrieron después del aviso de Lucía.',
          type: 'order',
          items: ['Llegada al faro', 'Llamada de Clara', 'Denuncia de Gabriel'],
          answer: [1, 2, 0]
        },
        b: {
          source: 'Registro de emergencias',
          clues: [
            'La llamada de Clara desde la cabina quedó registrada a las 23:14.',
            'Tres minutos después, Gabriel denunció la desaparición. Mandó buscar a las niñas en dirección contraria al puerto.',
            'El reloj del faro marca las 23:24 cuando Gabriel cruza su puerta.'
          ],
          task: 'Pide a Clara la hora de la primera llamada de Gabriel al hotel y la del aviso de Lucía. Calcula los minutos transcurridos y añade detrás las dos cifras de la habitación.',
          type: 'code',
          answer: [5, 4, 2, 4]
        },
        reveal: 'A las 23:14 Clara le contó a su padre por dónde iban. A las 23:17 él ya desviaba la búsqueda. Siete minutos después llegó al faro.\n—Si yo no hubiera llamado…\n—Habrías seguido teniendo trece años —dice Vera—. Y él habría seguido siendo quien nos buscaba.\nAquella noche Vera consiguió huir a Portugal.',
        keepsake: 'La cronología del faro'
      }
    ],
    decision: {
      prompt: 'Clara guarda la carta de Alicia. Elena se levanta para dejaros solas. ¿Qué le dices?',
      options: [
        ['«Quédate. Quiero leértela».', 'Elena vuelve a sentarse. Cuando a Clara le falla la voz, Vera le acerca el vaso de agua.', 1],
        ['«Hoy necesito estar con Vera».', 'Elena deja el abrigo sobre la silla y espera fuera. Clara dobla la carta por las líneas gastadas.', 0]
      ]
    }
  },
  {
    n: 9,
    title: 'Alicia',
    intro: 'En Santa Lucía han tapiado la puerta principal. Por la de servicio todavía se entra en la sala de las cunas. Clara saca la foto de 1986 y la sostiene a la altura de los ojos.\n—Vera, ponte donde estaba ella.',
    steps: [
      {
        title: 'La sala de las cunas',
        intro: 'A través de los cristales esmerilados, la luz de la calle dibuja cuadrados sobre el suelo. En la foto de Alicia hay una esquina del cuarto que ya no existe.',
        a: {
          source: 'Fotografía de marzo de 1986',
          clues: [
            'Con la ventana al fondo, Alicia queda junto a la pared izquierda.',
            'Detrás de su hombro, un radiador de hierro. En el suelo se ve una baldosa con una estrella.',
            'La cruz de la farmacia aparece al otro lado de la sala.'
          ],
          task: 'Pide a Vera el recorrido por las baldosas del plano. Sigue todas las casillas desde la puerta de servicio hasta el hueco de la antigua pared.',
          type: 'map',
          answer: ['D4', 'D3', 'C3', 'B3', 'B2', 'B1', 'A1']
        },
        b: {
          source: 'Plano de la reforma',
          clues: [
            'Puerta de servicio en D4. Sube una baldosa hasta el pasillo.',
            'Gira a la izquierda y cruza dos baldosas. Sube en línea recta hasta la primera fila.',
            'La pared antigua empezaba una baldosa más a la izquierda.'
          ],
          task: 'Averigua qué dos detalles de la foto señalan el lugar exacto donde posó Alicia. Conserva solo lo que está junto a ella.',
          type: 'multi',
          items: ['Cruz de farmacia', 'Baldosa con estrella', 'Biombo', 'Lavabo', 'Radiador'],
          answer: [1, 4]
        },
        reveal: 'Vera se agacha junto a los tubos cortados del radiador. A la altura a la que una madre sentada podría apoyar la mano, el yeso se descascarilla. Debajo asoma la punta azul de un ala.',
        keepsake: 'La baldosa de la estrella'
      },
      {
        title: 'El árbol de las nueve golondrinas',
        intro: 'Al retirar el papel pintado aparece un árbol. Hay tres nidos, nueve golondrinas y, en el tronco, una pequeña puerta de madera que alguien pintó para disimularla.',
        a: {
          source: 'Los tres nidos',
          clues: [
            'El nido de abajo tiene una pluma cruzada sobre el borde.',
            'En el de arriba hay una hoja. El del centro está vacío salvo por la cáscara partida de un huevo.',
            'Una flecha arranca en las raíces y termina en la copa.'
          ],
          task: 'Vera puede ver cómo se reparten las aves. Marca las tres cantidades de abajo arriba. Cuenta también las que solo se ven con luz lateral.',
          type: 'code',
          answer: [2, 4, 3]
        },
        b: {
          source: 'Las alas bajo el barniz',
          clues: [
            'En la rama más baja se ven dos siluetas enteras.',
            'En la del centro hay tres picos. Con luz lateral aparece una cuarta ave bajo el barniz.',
            'En la rama superior hay una pareja y un polluelo.'
          ],
          task: 'Averigua con Clara qué hay en cada nido y dónde empieza la flecha. Ajusta las tres ruedas siguiendo la dirección del dibujo.',
          type: 'dial',
          items: ['Hoja', 'Flor', 'Huevo roto', 'Pluma', 'Llave'],
          answer: [3, 2, 0]
        },
        reveal: 'La puerta se abre hacia dentro. Una lata de carrete cae en la palma de Vera. Tiene un mechón de pelo pegado con esparadrapo y una advertencia diminuta. «Haced copias antes de preguntar por nosotras».',
        keepsake: 'El carrete del mural'
      },
      {
        title: 'El archivo de las madres',
        intro: 'En la primera tira hay cunas numeradas. En la segunda, nueve mujeres. Vera pone las dos filas una debajo de la otra y enseguida tiene que separarlas.',
        a: {
          source: 'Talones de ingreso',
          clues: [
            'Los expedientes de ingreso se numeraron del 001 al 009 entre 1986 y 1988.',
            'La pulsera SL-860312-04 está grapada al primer talón. La ficha de Isabel lleva el número siguiente.',
            'Al margen de la tercera ficha alguien anotó «copia», pero la cuna era distinta.'
          ],
          task: 'Pregunta a Vera qué distingue los dos inventarios. Elige la única conclusión que permiten los documentos, sin deducir parentescos por la posición de las fotos.',
          type: 'choose',
          items: ['Nueve madres identificadas', 'Dos series independientes', 'Dieciocho cunas', 'Un expediente duplicado'],
          answer: [1]
        },
        b: {
          source: 'Reversos de las dos tiras',
          clues: [
            'Una serie lleva números de cuna y fechas de parto. En la otra solo hay nombres de mujeres y fechas de desaparición.',
            'Los números de los negativos empiezan desde uno en cada carrete.',
            'Ningún documento identifica a una mujer con una cuna concreta.'
          ],
          task: 'Pregunta a Clara qué pulsera figura en el primer talón. Es la que llevaba Clara. Marca las últimas cifras de su expediente, del de Isabel y del último de la serie, en ese orden.',
          type: 'code',
          answer: [1, 2, 9]
        },
        reveal: 'Nueve bebés sustraídos en Santa Lucía entre 1986 y 1988. Clara figura como 001. Isabel, como 002. Las nueve mujeres desaparecidas tienen un archivo aparte.\n—Me gustaría ver una foto suya sin un número debajo —dice Clara.\nEn la funda del carrete está la dirección de Alicia.',
        keepsake: 'Dos inventarios de nueve'
      },
      {
        title: 'La vida de Alicia',
        intro: 'En el piso de Alicia, un cuenco de loza guarda todas las llaves que ya no abren nada. En el cajón de los cubiertos hay una tira de fotos de una niña en bicicleta.',
        a: {
          source: 'Fotos del patio',
          clues: [
            'En la primera foto, la cadena cuelga fuera del plato. En la siguiente hay una mano manchada de grasa.',
            'La misma mano sujeta después el sillín. En la última foto la niña ya pedalea sola.',
            'El sello del laboratorio es del 9 de noviembre de 1999.'
          ],
          task: 'Pide a Vera los rasgos que Alicia repetía al pintar. Elige los dos que identificarían su trabajo en el cuarto del bebé.',
          type: 'multi',
          items: ['Cola en V', 'Cinco estrellas', 'Pico dorado', 'Ala con tres puntos', 'Nido rojo'],
          answer: [0, 3]
        },
        b: {
          source: 'Cuaderno de muestras',
          clues: [
            'Alicia probó tres siluetas de golondrina. En todas, la cola se abre como la letra V.',
            'La punta de cada ala lleva tres puntos blancos. El pico es negro.',
            'Una nota junto a la pintura azul dice «Para el cuarto de la niña».'
          ],
          task: 'Pide a Clara que describa las fotos de la bicicleta. Ordena las cuatro ampliaciones desde la avería hasta que la niña sigue su camino.',
          type: 'order',
          items: ['Mano en el sillín', 'Cadena suelta', 'Pedalear sola', 'Grasa en la mano'],
          answer: [1, 3, 0, 2]
        },
        reveal: '—La señora de la bicicleta —dice Clara—. Me arregló la cadena unos días antes de lo del faro. Me preguntó si me apetecía que me acompañara a casa. Le dije que ya era mayor.\nEn el cuarto del bebé, Alicia había pintado las golondrinas tan bajas que se podían tocar desde la cuna.',
        keepsake: 'La tira del patio'
      },
      {
        title: 'La décima persona',
        intro: 'En la foto de una comida hay nueve personas sentadas. El cristal del aparador devuelve un pequeño destello azul justo donde termina el encuadre.',
        a: {
          source: 'Ampliación del aparador',
          clues: [
            'Del cuello de la persona que está de pie cuelga una media luna con una piedra azul.',
            'En el reflejo, la piedra está en la punta izquierda de la luna.',
            'Junto a la mano se distingue una carpeta con el sello de la dirección administrativa.'
          ],
          task: 'Pregunta a Vera por las marcas de vasos. Toca una vez por cada una de las cinco marcas del mantel superior, desde la esquina bordada. Usa un pulso largo para un cerco entero y uno corto para un arco.',
          type: 'signal',
          answer: [1, 0, 1, 0, 0]
        },
        b: {
          source: 'Mantel de la comida',
          clues: [
            'Hay cinco cercos en la mitad inferior y otros cinco en la superior. Ninguno se solapa.',
            'En la mitad superior, desde la esquina bordada, se ven un círculo completo, un arco y otro círculo completo.',
            'Los dos últimos de esa fila son arcos. Uno conserva la marca del carmín.'
          ],
          task: 'Pide a Clara la descripción del colgante. Corrige el efecto del espejo y busca la joya en las fotos del personal. Todas las piedras son azules.',
          type: 'choose',
          items: ['Beatriz · luna izquierda', 'Isabel · estrella', 'Inés · luna derecha', 'Alicia · luna sin piedra'],
          answer: [2]
        },
        reveal: 'Diez vasos. La mujer que falta en la mesa es Inés Salvatierra, hermana de Beatriz y directora administrativa de Santa Lucía. En el reverso, Alicia escribió «Inés me avisó. Me hizo prometer que no diría su nombre».',
        keepsake: 'La luna de Inés'
      },
      {
        title: 'El archivo del fotógrafo',
        intro: 'En un falso fondo del archivador hay un microfilm enrollado en el eje de una bobina vacía. Cuando por fin encontráis el principio, alguien llama a la puerta del piso.',
        a: {
          source: 'Índice del fotógrafo',
          clues: [
            'Los trabajos se ordenan por fecha. El retrato de la niña fue el 12 de marzo de 1986.',
            'El documento que buscáis se firmó a la mañana siguiente.',
            'Para elegir entre copias del mismo día, buscad el marco con una perforación arriba y dos abajo.'
          ],
          task: 'Pide a Vera las marcas del microfilm. Ajusta las ruedas en el orden en que pasan por la lente, desde la cola suelta hasta el eje.',
          type: 'dial',
          items: ['Tijeras', 'Luna', 'Cámara', 'Sobre', 'Ojo', 'Árbol'],
          answer: [4, 2, 3]
        },
        b: {
          source: 'Borde del microfilm',
          clues: [
            'Junto al eje hay un sobre dibujado. A medio camino aparece una cámara con el fuelle abierto.',
            'En la punta libre hay un ojo. Las tijeras están impresas fuera de la película, en la funda.'
          ],
          task: 'Pregunta a Clara por la fecha y las perforaciones de la copia que debéis ampliar. Cada ficha indica día de marzo de 1986 y agujeros arriba y abajo.',
          type: 'choose',
          items: ['12 · 1 y 2', '13 · 2 y 1', '14 · 1 y 2', '13 · 1 y 2', '12 · 2 y 1'],
          answer: [3]
        },
        reveal: '13 de marzo de 1986. Gabriel fotografió las irregularidades del sanatorio y ofreció su silencio a cambio de Clara.\nIsabel espera en la puerta. Trabaja en la fundación y lleva tiempo pasando información. Trae una cinta de Alicia. En la pantalla, dos niñas entierran un botón blanco, otro azul y un sobre negro de negativos al pie del limonero.\nElena llama. Detrás de su voz ruge un motor.\n—¡Están arrancando el limonero!',
        keepsake: 'La cinta de Alicia'
      }
    ],
    decision: {
      prompt: 'En la puerta, Isabel sigue sujetando la funda vacía. Os ofrece guardar una copia del contrato mientras corréis al jardín.',
      options: [
        ['Llevar el contrato y la cinta juntas.', 'Clara cierra el bolso. Isabel se hace a un lado para dejarla pasar.', 0],
        ['Dejarle una copia y llevar el original.', 'Vera le pasa la copia. Isabel la guarda bajo el abrigo y se queda al teléfono con Elena.', 1]
      ]
    }
  }
]
