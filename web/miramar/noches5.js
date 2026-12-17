export default [
  {
    n: 5,
    title: "Una desconocida llamada Vera",
    intro: "7 de noviembre. En el embarcadero suena el móvil de Vera. Es Alba, su hija de once años, que está en Oporto con su padre.\n—¿Estás enfadada con el abuelo? Me trae una cámara como la tuya.\n—¿Le has dicho dónde estás?\n—No. Ya lo sabía.",
    steps: [
      {
        title: "El quinto sobre",
        intro: "De vuelta en el Miramar, Clara extiende las cuatro cartas interceptadas y la respuesta falsa. Vera tarda un momento en reconocer el quinto sobre. «Lo llevaba a todas partes. Por si cambiabas de idea».",
        a: {
          source: "Recuerdos de Clara",
          clues: [
            "Vera tomaba dos terrones. Yo ni uno. Guardé las dos tazas y el libro azul.",
            "Dibujábamos el amanecer en el primer pliegue.",
            "En el segundo iba el barco de papel.",
            "En el último repetíamos el primero."
          ],
          task: "Pregunta a Vera qué recuerdo menciona la respuesta. Busca el detalle que delata a quien la escribió.",
          type: "choose",
          items: [
            "Dos tazas",
            "El libro azul",
            "Azúcar de Clara",
            "Barco de papel"
          ],
          answer: [
            2
          ]
        },
        b: {
          source: "La supuesta respuesta de Clara",
          clues: [
            "«Aún conservo el libro azul y las dos tazas del desayuno».",
            "«Yo sigo tomando dos terrones de azúcar. Tú, ninguno».",
            "«Si vuelves a escribirme, devolveré tu carta»."
          ],
          task: "Pide a Clara los dibujos de vuestro juego por orden de pliegue. Reprodúcelos en el cierre de la caja.",
          type: "dial",
          items: [
            "Luna",
            "Gaviota",
            "Libro",
            "Sol",
            "Barco"
          ],
          answer: [3,4,3]
        },
        reveal: "—Eras tú la de los dos terrones. Yo ni uno.\nEn la caja están los recibos. Gabriel recogió las cartas del cumpleaños y de la graduación en casa. Las de la muerte de la abuela y el primer piso se desviaron a la fundación.\n—Me pasé años odiándote por esa última frase.\n—Yo por tu silencio.",
        keepsake: "La respuesta falsificada"
      },
      {
        title: "La casa de Oporto",
        intro: "Cruzan la frontera en el coche de Vera. En Oporto la casa huele a café y a madera recién cortada. En la mesa hay una maqueta de cartón a la que le falta medio tejado.",
        a: {
          source: "Tejas de cartón",
          clues: [
            "Lado del río · cuatro filas de seis tejas.",
            "Lado del patio · dos filas de cinco.",
            "Alba marcó con lápiz rojo las ocho que faltan."
          ],
          task: "Pide a Vera los giros del plano de la maqueta y traza cada casilla desde el portal hasta el cuarto de la cámara.",
          type: "map",
          answer: ["D4","C4","B4","B3","B2","C2"]
        },
        b: {
          source: "Plano en papel de colegio",
          clues: [
            "Portal D4. Dos casillas a la izquierda por el recibidor.",
            "Sube dos por la escalera. La puerta queda una casilla a la derecha."
          ],
          task: "Pregunta a Clara por las tejas de cada lado. Marca el total del tejado completo en dos cifras y añade al final cuántas faltan.",
          type: "code",
          answer: [3,4,8]
        },
        reveal: "Bajo el tejado hay dos figuras y una diminuta cámara. «A minha mãe, Irene Costa. A minha tia, Clara».\n—Aquí me conocen por Irene. Alba se ha ido a dormir a casa de su padre. Antes de irse te ha dejado esto.\nA la figura de Clara le falta la cara.\n—Me preguntó de qué color tienes los ojos.",
        keepsake: "La casa de Alba"
      },
      {
        title: "El regalo del abuelo",
        intro: "En el cuarto de Alba, una cámara envuelta en papel de estrellas. La tarjeta dice «Para mi nieta, que ya tiene edad de hacer sus propias fotos». Vera trae la cámara que usó de niña en el túnel.",
        a: {
          source: "Despiece de la cámara de Vera",
          clues: [
            "En la mía había un objetivo, una pila y un carrete.",
            "En la de Alba veo además un pequeño emisor y una segunda lente.",
            "Las dos llevan disparador."
          ],
          task: "Vera ve el piloto que hay bajo la tapa. Repite sus cinco destellos, corto si es blanco y largo si es ámbar.",
          type: "signal",
          answer: [1,0,0,1,0]
        },
        b: {
          source: "Piloto bajo la tapa",
          clues: [
            "El primer destello es ámbar. Siguen dos blancos.",
            "Termina con uno ámbar y otro blanco. La cámara está apagada."
          ],
          task: "Pide a Clara que compare las cámaras. Señala las dos piezas que aparecen solo en el regalo de Alba.",
          type: "multi",
          items: [
            "Pila",
            "Emisor",
            "Carrete",
            "Disparador",
            "Segunda lente"
          ],
          answer: [1,4]
        },
        reveal: "Cada vez que alguien cruza el cuarto, el piloto se enciende. La segunda lente apunta a la puerta. Vera la cubre, guarda la cámara y llama al padre de Alba.\n—¿Puedes quedarte con ella unos días más?",
        keepsake: "La cámara de vigilancia"
      },
      {
        title: "El estudio de Irene Costa",
        intro: "En el estudio de Vera, los retratos cuelgan de una cuerda. Clara ve el mismo coche al fondo de varias tomas. Alguien encargó aquellas fotos y nunca vino a recogerlas.",
        a: {
          source: "Copias que nadie recogió",
          clues: [
            "El coche sale en la boda, el bautizo y la foto del coro.",
            "Las tomas desde la calle son la boda, el mercado y el coro.",
            "Solo en el coro se ve la matrícula completa."
          ],
          task: "Pide a Vera las horas y el orden de las citas. Coloca los cuatro encargos del más temprano al más tarde.",
          type: "order",
          items: [
            "Boda",
            "Mercado",
            "Bautizo",
            "Coro"
          ],
          answer: [2,0,3,1]
        },
        b: {
          source: "Agenda de encargos",
          clues: [
            "El bautizo fue la primera sesión, a las nueve.",
            "La boda fue antes que el coro. El mercado cerró la jornada."
          ],
          task: "Pregunta a Clara en qué foto hecha desde la calle se puede leer entera la matrícula del coche.",
          type: "choose",
          items: [
            "Mercado",
            "Boda",
            "Bautizo",
            "Coro"
          ],
          answer: [
            3
          ]
        },
        reveal: "La matrícula coincide con la del coche que repartía las invitaciones de la fundación. El mismo cliente pagó los cuatro encargos. Vera dobla el recibo hasta convertirlo en un cuadrado minúsculo.\n—Yo le mandaba las fotos. Y él, mientras tanto, me las hacía a mí.",
        keepsake: "La matrícula del coro"
      },
      {
        title: "Veintisiete cumpleaños",
        intro: "Clara abre el armario buscando una manta. Hay una hilera de paquetes con su nombre y el año en que debía haberlos abierto. Todos llevan un lazo menos uno.",
        a: {
          source: "Inventario de regalos",
          clues: [
            "Hay un regalo por cumpleaños, desde 2000 hasta 2026, ambos incluidos.",
            "El paquete que falta venía después del décimo.",
            "El cajón se abre con el año completo."
          ],
          task: "Pide a Vera las marcas del regalo perdido. Pon en las ruedas la figura de la tapa, la del fondo y la de la llave.",
          type: "dial",
          items: [
            "Pez",
            "Luna",
            "Flor",
            "Cámara",
            "Barco"
          ],
          answer: [4,0,2]
        },
        b: {
          source: "Boceto en una factura",
          clues: [
            "En la tapa de la caja de música navega un barco.",
            "En el fondo hay un pez. La llave tiene forma de flor."
          ],
          task: "Pide a Clara el primer año y el lugar que ocupaba el paquete perdido. Abre el cajón con el año de ese cumpleaños.",
          type: "code",
          answer: [2,0,1,0]
        },
        reveal: "—La caja de música la tengo en Barcelona. Papá me la dio el año que cumplí veinticuatro. Me dijo que le había costado mucho elegirla.\n—Me pasé tres sábados en una tienda de segunda mano para que me la reservaran.\nA las dos les da la risa. A Vera le dura muy poco.",
        keepsake: "Factura de la caja de música"
      },
      {
        title: "Las niñas que nunca crecieron",
        intro: "Al sacar la factura, se desprende el fondo del cajón. Bajo un cristal aparecen varias campañas de la fundación. En todas, las niñas tienen la misma edad.",
        a: {
          source: "Pliegos de imprenta",
          clues: [
            "Dos campañas llevan la golondrina en relieve, la vigilia y la gala.",
            "El perfil de Vera aparece en la vigilia, la gala y la cuestación.",
            "El cartel del museo solo muestra el faro."
          ],
          task: "Vera ha encontrado las marcas de imprenta. Ordena los tres pliegos según el desgaste de la imagen.",
          type: "order",
          items: [
            "Dos arañazos",
            "Sin marcas",
            "Una raya"
          ],
          answer: [1,2,0]
        },
        b: {
          source: "Pruebas de impresión",
          clues: [
            "El original está limpio. En la primera copia aparece una raya sobre la ceja.",
            "Al imprimir la siguiente, se añade un arañazo al otro lado. El anterior sigue ahí."
          ],
          task: "Pregunta qué pliegos reúnen el perfil de Vera y la golondrina en relieve. Marca los dos.",
          type: "multi",
          items: [
            "Gala",
            "Cuestación",
            "Museo",
            "Vigilia"
          ],
          answer: [0,3]
        },
        reveal: "Al superponer las copias, la cara de Vera no cambia. A su lado han impreso la de otra niña de once años. A Clara le tiembla el cristal entre los dedos.\n—¿Es Alba?\nVera señala la invitación de la gala del día siguiente. En letras de oro se lee «Gabriel Valdés. El hombre del año».",
        keepsake: "Las campañas de la fundación"
      }
    ],
    decision: {
      prompt: "Vera aparta la prueba de imprenta de Alba. «¿A quién vas a enseñársela?»",
      options: [
        [
          "Acordar con Vera qué parte se puede copiar",
          "Clara tapa la cara de Alba antes de fotografiar las marcas. Vera le acerca la lámpara.",
          1
        ],
        [
          "Guardar una copia entera por si hace falta",
          "—A mí también me dijeron que mis fotos se quedaban en un cajón.\nVera apaga la lámpara.",
          0
        ]
      ]
    }
  },
  {
    n: 6,
    title: "El hombre del año",
    intro: "8 de noviembre. De vuelta en San Elías, las hermanas entran por la puerta de proveedores. Un retrato de Gabriel Valdés preside la gala de su fundación. La placa agradece al fotógrafo su empeño en reunir a las familias.",
    steps: [
      {
        title: "El ensayo general",
        intro: "Un técnico os confunde con las encargadas del montaje. «El proyector se atasca justo cuando la niña se vuelve. Tenéis hasta el brindis».",
        a: {
          source: "Fotogramas del ensayo",
          clues: [
            "El telón se abre antes del primer flash.",
            "La niña gira tras el flash, justo antes del aplauso. La sala se oscurece al final."
          ],
          task: "Pide a Vera los destellos del proyector. Reproduce los blancos como pulsos cortos y los rojos como largos.",
          type: "signal",
          answer: [0,1,1,0,1,0]
        },
        b: {
          source: "Reflejo en la copa",
          clues: [
            "El piloto blanco se enciende primero. Siguen dos destellos rojos.",
            "En el último compás se ven blanco, rojo y blanco."
          ],
          task: "Pide a Clara las referencias de la película. Coloca los cinco fotogramas en orden.",
          type: "order",
          items: [
            "Aplauso",
            "Telón",
            "Oscuridad",
            "Giro",
            "Flash"
          ],
          answer: [1,4,3,0,2]
        },
        eco:'foto',
        reveal: "La película corre. La niña se vuelve y, por una fracción de segundo, tiene dos sombras. Vera detiene la imagen. Se distinguen las marcas de unas tijeras alrededor de la cabeza.\nEn la fotografía del montaje alguien ha borrado a la mujer que caminaba junto a la niña. Se le ha olvidado la sombra.",
        keepsake: "El fotograma de las dos sombras"
      },
      {
        title: "El museo de los recuerdos",
        intro: "Una guía repite ante las vitrinas la historia de la última mañana de Vera. «Nada ha cambiado de sitio desde que ella se fue». Vera está a dos pasos, leyendo las etiquetas.",
        a: {
          source: "Inventario de la vitrina",
          clues: [
            "El oso y el cuaderno se compraron en 2002. La peonza y la cinta son de 1997.",
            "La guía presenta las cuatro piezas como recuerdos de noviembre de 1999."
          ],
          task: "Vera conoce las costuras originales. Localiza el muñeco que salía en la foto familiar.",
          type: "choose",
          items: [
            "Ojo azul · cruz",
            "Ojo gris · luna",
            "Ojo azul · luna",
            "Ojo gris · cruz"
          ],
          answer: [
            2
          ]
        },
        b: {
          source: "Foto del dormitorio",
          clues: [
            "El ojo que faltaba se sustituyó por un botón azul.",
            "En la planta del pie, una media luna cosida por Elena."
          ],
          task: "Pregunta por los años de compra. Marca los dos objetos que aún no existían la noche de la desaparición.",
          type: "multi",
          items: [
            "Peonza",
            "Cuaderno",
            "Cinta",
            "Oso"
          ],
          answer: [1,3]
        },
        reveal: "—Al mío se le salía el relleno por la barriga. A este se le sale el precio.\nDentro de la funda del oso hay una etiqueta del taller de atrezo. La guía pasa a la siguiente vitrina. «Y esta es la voz de su hermana».",
        keepsake: "Etiqueta del taller de atrezo"
      },
      {
        title: "Entre bastidores",
        intro: "En los altavoces se oye a Clara pedir que devuelvan a Vera. Tiene la voz de una niña, pero el fondo musical es el de la gala de esta noche. Seguid el cable hasta la mesa de sonido.",
        a: {
          source: "Plano del telar",
          clues: [
            "La cortina roja se mueve solo al final.",
            "En la tira de ensayo, el contrapeso empieza a bajar antes de la señal de freno. La polea gira después de esa señal."
          ],
          task: "Vera ve las marcas del cable. Traza todas las casillas desde el altavoz hasta el control de sonido.",
          type: "map",
          answer: ["A1","A2","B2","C2","C3","C4","D4"]
        },
        b: {
          source: "Cinta adhesiva del escenario",
          clues: [
            "Altavoz A1. Baja una casilla y cruza dos a la derecha.",
            "Desde el cruce baja dos más. La mesa está una casilla a la derecha."
          ],
          task: "Pide a Clara las referencias del telar. Ordena los cuatro fotogramas del ensayo desde el primero hasta el último.",
          type: "order",
          items: [
            "Freno",
            "Cortina",
            "Contrapeso",
            "Polea"
          ],
          answer: [2,0,3,1]
        },
        reveal: "Tras el terciopelo se iluminan dos canales con el nombre de Clara. En uno se oye a una niña llorar. En el otro, una mujer toma aire y pregunta si puede empezar otra vez.",
        keepsake: "Las dos pistas de voz"
      },
      {
        title: "La voz de una hija",
        intro: "Clara reconoce la respiración de la segunda mujer. La técnica ha dejado los auriculares colgados del respaldo. Un hilo de música se escapa por las almohadillas.",
        a: {
          source: "Ondas de la entrevista",
          clues: [
            "En la pista del colegio hay dos picos altos seguidos de uno bajo.",
            "La entrevista de adulta empieza con un pico alto y dos bajos. Los empalmes se leen de izquierda a derecha."
          ],
          task: "Pide a Vera los tres ruidos que identifican los cortes. Ajusta las ruedas en el orden en que aparecieron.",
          type: "dial",
          items: [
            "Llanto",
            "Timbre",
            "Piano",
            "Tren",
            "Tos"
          ],
          answer: [3,1,4]
        },
        b: {
          source: "Ruidos entre palabras",
          clues: [
            "Antes de «papá» pasa un tren. Entre «es» y «mi» suena un timbre.",
            "Al terminar «héroe», alguien tose."
          ],
          task: "Pregunta a Clara por las ondas de las dos grabaciones. Reproduce primero la del colegio y luego la de adulta. Pico alto, largo. Pico bajo, corto.",
          type: "signal",
          answer: [1,1,0,1,0,0]
        },
        reveal: "Aisladas las pistas, vuelven las palabras que faltaban. «Papá no sabe dónde está». «Es mi hermana». «No me preguntéis otra vez si es un héroe». Clara se quita los auriculares.\n—Llevo media vida dando un discurso que nunca pronuncié.",
        keepsake: "Entrevistas sin montar"
      },
      {
        title: "Las nueve golondrinas",
        intro: "En el vestíbulo hay nueve golondrinas de latón. En la pantalla del técnico aparece su dibujo. Cada vez que un invitado cuelga el abrigo, una de las aves gira la cabeza.",
        a: {
          source: "Alas de latón",
          clues: [
            "De las nueve aves, las de arriba tienen el ala lisa. Las tres del centro tienen una muesca. Las de abajo, dos.",
            "En cada fila miran al mar la primera y la tercera. Solo las aves con una muesca y la mirada al mar liberan el pestillo."
          ],
          task: "Vera ha descubierto cómo se numeran las carpetas. Abre el primer expediente familiar con los tres dígitos de su sello.",
          type: "code",
          answer: [0,0,1]
        },
        b: {
          source: "Leyenda bajo el zócalo",
          clues: [
            "Cada sección comienza por el expediente uno.",
            "El sello tiene tres huecos. Los vacíos se completan con ceros por la izquierda."
          ],
          task: "Las aves se numeran del 1 al 9 por filas, desde arriba y de izquierda a derecha. Pide a Clara la condición del cierre y pulsa las dos aves correctas.",
          type: "multi",
          items: [
            "Ave 2",
            "Ave 4",
            "Ave 5",
            "Ave 6",
            "Ave 8"
          ],
          answer: [1,3]
        },
        reveal: "El panel cede. Detrás de los pájaros hay un armario lleno de expedientes. En el primero se lee «Familia Valdés. Seguimiento». Un álbum verde ocupa todo el fondo del cajón.",
        keepsake: "Expediente familiar 001"
      },
      {
        title: "El discurso del hombre del año",
        intro: "Los aplausos hacen vibrar el suelo. En cuanto Gabriel empiece a hablar, las cámaras del vestíbulo volverán a conectarse. Abrid el álbum antes de que el técnico cambie de plano.",
        a: {
          source: "Negativos del álbum",
          clues: [
            "El patio del instituto es anterior a la orla. La boda fue tres años después de la graduación.",
            "El primer día de colegio de Alba es posterior a la boda. La foto de las dos hermanas aún huele a fijador."
          ],
          task: "Vera tiene la escaleta. Introduce la hora exacta del discurso en cuatro cifras, con reloj de 24 horas.",
          type: "code",
          answer: [2,2,3,0]
        },
        b: {
          source: "Escaleta de la gala",
          clues: [
            "Brindis a las diez y cuarto de la noche.",
            "La intervención del homenajeado empieza un cuarto de hora después."
          ],
          task: "Pide a Clara las referencias de cada negativo. Ordena las cinco imágenes desde la más antigua hasta la recién revelada.",
          type: "order",
          items: [
            "Alba",
            "Orla",
            "Hermanas",
            "Instituto",
            "Boda"
          ],
          answer: [3,1,4,0,2]
        },
        reveal: "22.30. «Nunca he dejado de buscar a mi hija». Al fondo del álbum hay fotos de Vera en el instituto, en la graduación, el día de su boda. Alba con la trenza torcida a la puerta del colegio. Y las dos hermanas en el embarcadero, dos noches atrás.\n—Siempre supo dónde estaba.\nEn la última funda se lee «Miramar. Consultar a Beatriz Salvatierra».",
        keepsake: "Álbum de vigilancia"
      }
    ],
    decision: {
      prompt: "En la sala, Gabriel pide que su hija Clara suba al escenario. Vera le tiende el álbum.",
      options: [
        [
          "Guardar el álbum y salir juntas",
          "—Por una vez, que se quede esperando él.\nClara toma a Vera de la mano antes de cruzar el vestíbulo.",
          1
        ],
        [
          "Quedarte a escuchar el resto desde la puerta",
          "Los fotógrafos se vuelven hacia Clara. Cuando consigue salir, Vera ya está fuera, abrazada al álbum.",
          0
        ]
      ]
    }
  },
  {
    n: 7,
    title: "Los secretos del Miramar",
    intro: "9 de noviembre. Beatriz Salvatierra ha cerrado el hotel por primera vez en décadas. Sobre el mostrador hay tres tazas. Cuando Clara mueve una, Beatriz le sujeta la muñeca. «Dejadla ahí. Desde este lado del espejo no se ve».",
    steps: [
      {
        title: "El salón de invierno",
        intro: "En el salón se repite la lámpara del vestíbulo. También la puerta y los tres sillones. Sin embargo, Clara solo ve dos tazas en el reflejo.",
        a: {
          source: "Marco visto desde recepción",
          clues: [
            "La moldura tiene ocho posiciones. Arriba está el norte.",
            "En el espejo, las tres marcas apuntan al nordeste, al sur y al oeste, en ese orden."
          ],
          task: "Pregunta a Vera por el ángulo muerto del espejo. Elige el lugar desde el que podía vigilarse la recepción sin aparecer en el cristal.",
          type: "choose",
          items: [
            "Puerta roja",
            "Biombo verde",
            "Sillón azul",
            "Mostrador"
          ],
          answer: [
            1
          ]
        },
        b: {
          source: "Reflejo del salón",
          clues: [
            "La tercera taza desaparece al pasar por detrás de la tela verde plegada.",
            "Desde allí se ve el mostrador. El sillón azul y la puerta roja siempre se reflejan."
          ],
          task: "Pide a Clara las tres orientaciones del reflejo. Ajusta las marcas reales invirtiendo este y oeste, sin cambiar norte ni sur.",
          type: "dial",
          items: [
            "N",
            "NE",
            "E",
            "SE",
            "S",
            "SO",
            "O",
            "NO"
          ],
          answer: [7,4,2]
        },
        reveal: "El espejo gira y deja ver una cámara mirando hacia el mostrador. Beatriz baja la voz.\n—En mi declaración dije que había visto a las niñas en el acantilado. Mentí. Estaba aquí, mirando por este agujero.",
        keepsake: "El espejo de vigilancia"
      },
      {
        title: "El guardarropa de las desaparecidas",
        intro: "Detrás del cristal hay un pasillo estrecho. En los ganchos cuelgan prendas con etiquetas de lavandería. Clara reconoce la tela que Rosa había dejado a medio coser en Santa Lucía.",
        a: {
          source: "Etiquetas del guardarropa",
          clues: [
            "La falda, el pañuelo y la bata tienen el sello del sanatorio.",
            "En la falda y la bata hay un pespunte azul de lavandería. En el pañuelo, uno rojo.",
            "El abrigo azul procede del hotel."
          ],
          task: "Vera tiene las marcas de entrega. Reconstruye el camino que hacían las mujeres desde el ingreso hasta la salida por mar.",
          type: "order",
          items: [
            "Miramar",
            "Barca",
            "Sanatorio",
            "Embarcadero"
          ],
          answer: [2,0,3,1]
        },
        b: {
          source: "Cuaderno de ropa blanca",
          clues: [
            "Elena recogía a las mujeres en el sanatorio. Beatriz las escondía en las habitaciones en reforma del Miramar.",
            "Después bajaban al embarcadero. Allí las esperaba la barca de Julián."
          ],
          task: "Pregunta a Clara qué prendas llevan a la vez el sello de Santa Lucía y el pespunte azul. Marca las dos.",
          type: "multi",
          items: [
            "Bata",
            "Pañuelo",
            "Abrigo",
            "Falda"
          ],
          answer: [0,3]
        },
        reveal: "Los objetos eran para las hijas que vendrían después. En una manga queda una nota de Rosa. «Cuando llegue mi niña, que se lleve lo que quiera. Si no quiere nada, que no se sienta obligada».\nAl fondo hay una puerta con el nombre de Lucía.",
        keepsake: "El pespunte azul"
      },
      {
        title: "La habitación de Lucía",
        intro: "«Mi hija hizo este hotel con cajas de zapatos», dice Beatriz. En la casa de muñecas hasta las manchas de humedad están en su sitio. En el escritorio hay un diario cerrado con llave.",
        a: {
          source: "Ventanas de la maqueta",
          clues: [
            "Fachada · tres pisos de cuatro ventanas.",
            "Patio · dos ventanas tapiadas en total.",
            "El pequeño cajón lleva primero el número de ventanas de fachada y luego el de las tapiadas del patio."
          ],
          task: "Pide a Vera el recorrido por la casa de muñecas. Señala cada casilla desde la cama de Lucía hasta el escondite de la llave.",
          type: "map",
          answer: ["A4","A3","A2","B2","C2","C1","D1"]
        },
        b: {
          source: "Dibujo bajo la cama",
          clues: [
            "Cama A4. Sube dos casillas y cruza dos a la derecha hasta el piano.",
            "Desde allí sube una y gira una a la derecha."
          ],
          task: "Pregunta a Clara por las ventanas de la maqueta y el orden de las cifras. Abre el cajón del escondite.",
          type: "code",
          answer: [1,2,2]
        },
        reveal: "La llave está pegada al techo del cajón. En la última página del diario, Lucía ha dibujado un teléfono sin auricular. «Mamá dice que esa noche no habló con él. Yo era la que pasaba las llamadas».",
        keepsake: "Diario de Lucía"
      },
      {
        title: "Las cuatro llamadas",
        intro: "En el cuarto de la centralita, cuatro pilotos conservan el color de la última conexión. Beatriz acerca una silla. Esta parte prefiere escucharla sentada.",
        a: {
          source: "Cinta de la centralita",
          clues: [
            "Abre la serie una llamada de recepción.",
            "El faro llamó tras la cocina y justo antes de la última llamada, la del embarcadero.",
            "Las cuatro líneas se utilizaron una vez."
          ],
          task: "Vera ha encontrado las marcas de la bobina. Reproduce los seis pulsos, corto para una perforación y largo para dos.",
          type: "signal",
          answer: [1,0,1,1,0,0]
        },
        b: {
          source: "Borde de la bobina",
          clues: [
            "Guardia de noche · dos agujeros, uno, dos.",
            "Tras el empalme · dos agujeros, uno, uno. Cada grupo corresponde a un pulso."
          ],
          task: "Pide a Clara el orden de las conexiones. Coloca las cuatro clavijas desde la primera llamada hasta la última.",
          type: "order",
          items: [
            "Faro",
            "Cocina",
            "Embarcadero",
            "Recepción"
          ],
          answer: [3,1,0,2]
        },
        reveal: "La llamada de recepción se desvió al estudio de Gabriel. La del faro, a las 23.14, dura apenas unos segundos. En la ficha Lucía dibujó a una niña de abrigo azul de puntillas ante la ranura de las monedas.\n—Ese abrigo era mío —dice Clara.",
        keepsake: "Registro de las cuatro llamadas"
      },
      {
        title: "El precio de una mentira",
        intro: "En el libro de caja hay dos hojas pegadas. Beatriz separa los bordes con el cuchillo de la mantequilla. «Os parecerá muy poco», murmura.",
        a: {
          source: "Extractos de noviembre",
          clues: [
            "El abono del fotógrafo entró el día 14. La lavandería cobró el 12.",
            "El asiento de Gabriel no lleva factura y coincide con el día de la llamada.",
            "El 14 hay también una factura de carbón."
          ],
          task: "Pregunta a Vera por el importe anotado y la devolución. Introduce el saldo que quedó en caja, en miles de pesetas.",
          type: "code",
          answer: [1,2,5]
        },
        b: {
          source: "Recibo partido en dos",
          clues: [
            "En el primer trozo se lee «Entrega de 150.000 pesetas».",
            "El segundo lleva la nota «Devueltas 25.000». El libro se lleva en millares."
          ],
          task: "Pide a Clara la fecha y la anomalía del ingreso. Elige el asiento que corresponde al fotógrafo.",
          type: "choose",
          items: [
            "12 · con factura",
            "14 · con factura",
            "14 · sin factura",
            "15 · sin factura"
          ],
          answer: [
            2
          ]
        },
        reveal: "—Le avisé a Gabriel de que Elena se iba con vosotras. Me pagó por esa llamada. A los maridos de las mujeres les mandaba fotos para que pudieran encontrarlas.\nVera cierra el libro.\n—Nuestra madre te dejó las llaves de su habitación.\n—Sí. Y mi hija oyó lo que hice con ellas.",
        keepsake: "Recibo de Beatriz"
      },
      {
        title: "La mujer detrás de la cámara",
        intro: "La última foto del pasillo está tomada desde más abajo que las demás. Alguien tuvo que subirse a un taburete para alcanzar la cámara. Detrás del objetivo, una grabadora de bolsillo sigue conectada a la centralita.",
        a: {
          source: "Últimos fotogramas del pasillo",
          clues: [
            "En el primero, Lucía lleva la llave. En el siguiente se abre la puerta de servicio.",
            "Después pasan las dos niñas. Al final se ve a Lucía cerrando la puerta."
          ],
          task: "Pide a Vera las incisiones del mando. Ajusta los tres símbolos de la grabadora de izquierda a derecha.",
          type: "dial",
          items: [
            "Luna",
            "Llave",
            "Barca",
            "Ojo",
            "Faro"
          ],
          answer: [3,0,4]
        },
        b: {
          source: "Tapa de la grabadora",
          clues: [
            "A la izquierda hay un ojo abierto.",
            "En el centro, una luna. A la derecha, una torre que lanza luz sobre el mar."
          ],
          task: "Pregunta a Clara qué se ve en las fotos. Ordena los cuatro momentos de la salida de las niñas.",
          type: "order",
          items: [
            "Puerta cerrada",
            "Dos niñas",
            "Lucía con llave",
            "Puerta abierta"
          ],
          answer: [2,3,1,0]
        },
        reveal: "La voz de Lucía se oye muy cerca. «Mamá, te desobedecí. Saqué a las niñas por la puerta de servicio. De la llamada del faro queda otra copia».\nBeatriz entrega a Clara la cartera de Elena. Dentro hay una carta cerrada en 1986.\n—Quiere estar contigo cuando la abras.\nAl pie del faro, Elena está sentada en la escalera con una caja sobre las rodillas.",
        keepsake: "Carta cerrada de 1986"
      }
    ],
    decision: {
      prompt: "La carta cruje en la mano de Clara. Vera se ha quedado un paso atrás.",
      options: [
        [
          "Esperar a Vera y ofrecerle la mano",
          "Vera la toma. Las dos se acercan al primer peldaño.",
          1
        ],
        [
          "Acercarte a Elena por tu cuenta",
          "Vera se queda junto a la barandilla. Desde allí también puede oírlo todo.",
          0
        ]
      ]
    }
  }
];
