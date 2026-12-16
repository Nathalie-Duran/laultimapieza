globalThis.Prologos=[
  {
    "id": 1,
    "intro": "En el dorso de la fotografía que te envió Ada hay una frase a lápiz. «Si vuelves cuando llueva, llama como antes». Caen las primeras gotas. Más allá de la verja, las ventanas parpadean.",
    "spots": [
      [
        "Pilar izquierdo",
        10,
        51,
        "En la boca del animal de piedra asoma una tira de cobre doblada. Alguien ha escrito «Para los días de lluvia»."
      ],
      [
        "Pilar derecho",
        90,
        51,
        "El animal de piedra tiene una ranura a la altura de los ojos. Desde aquí, el resplandor de todas las ventanas se confunde bajo la lluvia."
      ],
      [
        "Puerta iluminada",
        61,
        61,
        "La aldaba tiene tres ruedas numeradas. Junto a cada una hay un dibujo de una planta de la casa. A la altura de la cintura quedan huellas de manos pequeñas."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Desplegar la tira",
        "get": "Visor de cobre",
        "result": "El cobre está perforado como una película de fotos. Una lengüeta señala el ojo del animal del otro pilar.",
        "hint": "Mira qué guarda en la boca el animal de la izquierda."
      },
      {
        "at": 1,
        "verb": "Mirar por las perforaciones",
        "use": "Visor de cobre",
        "result": "El visor separa las luces en tres franjas. Reconoces el ritmo. ¡Era vuestra manera de llamar! Junto a la puerta, la aldaba lleva las mismas marcas.",
        "hint": "Selecciona el visor y encájalo en el pilar derecho."
      },
      {
        "at": 2,
        "verb": "Preparar la llamada",
        "puzzle": {
          "type": "dial",
          "q": "Por cada destello, un golpe. El desván parpadea dos veces. El salón da un destello más que el desván y el sótano, la mitad que el desván. ¿Cuántos golpes corresponden a cada rueda?",
          "labels": [
            "Sótano",
            "Salón",
            "Desván"
          ],
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "answer": [
            0,
            2,
            1
          ]
        },
        "result": "La aldaba repite los tres grupos de golpes, de abajo arriba. Tras una pausa, alguien responde con el mismo ritmo y descorre el cerrojo.",
        "hint": "Busca la aldaba en la puerta. Calcula cada grupo de destellos a partir de los dos del desván."
      }
    ],
    "end": "Un avión de papel aterriza a tus pies. En un ala reconoces tu letra de infancia. «Ada, te toca esconderte». Por dentro hay cuatro animales dibujados alrededor de un álbum.",
    "name": "El secreto de los dos mundos",
    "art": "/mansion-room-1.webp"
  },
  {
    "id": 2,
    "intro": "En tu primera guardia de noche, la recepcionista te deja cuatro recados y un aviso. «Si suena el teléfono de la suite 14, lee primero la copia que guardé bajo el timbre». La bandeja se ha atascado.",
    "spots": [
      [
        "Timbre de latón",
        51,
        44,
        "Bajo el timbre de latón hay una bandeja con cuatro pestañas. En el borde se lee «Archivar por orden de entrada para abrir» y, debajo, «Resguardo con las llaves»."
      ],
      [
        "Llave de la izquierda",
        25,
        82,
        "Debajo de la llave sobresale una esquina de cartulina con un dibujo de una butaca."
      ],
      [
        "Butaca junto a la lámpara",
        15,
        31,
        "La lámpara de lectura ilumina el bolsillo de la butaca. Allí hay una funda del turno de noche con una muesca en el cierre."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Sacar el resguardo",
        "get": "Resguardo de guardia",
        "result": "El resguardo de guardia lleva el dibujo de una butaca junto a una lámpara. Además tiene una curiosa muesca.",
        "hint": "Examina la esquina de papel que asoma por la llave izquierda."
      },
      {
        "at": 2,
        "verb": "Cotejar el turno",
        "use": "Resguardo de guardia",
        "result": "Dentro hay una hoja con cuatro avisos y sus horas tachadas. Al margen, la recepcionista comparó unos pedidos con otros. Eso bastará para ordenar la bandeja del timbre.",
        "hint": "Lleva el resguardo a la butaca del fondo, a la izquierda."
      },
      {
        "at": 0,
        "verb": "Archivar los recados",
        "puzzle": {
          "type": "order",
          "q": "Archiva del aviso más antiguo al más reciente. El taxi se pidió justo antes que el desayuno. Al encargar el periódico ya se había pedido el taxi, pero la plancha aún no.",
          "options": [
            "Plancha",
            "Desayuno",
            "Periódico",
            "Taxi"
          ],
          "answer": [
            3,
            1,
            2,
            0
          ]
        },
        "result": "La bandeja se abre. Sacas la última hoja del talonario, aparentemente en blanco. La punta del bolígrafo surcó el papel. Quizá con luz lateral…",
        "hint": "En la bandeja del timbre, trata el taxi y el desayuno como una pareja inseparable.",
        "get": "Hoja del talonario"
      },
      {
        "at": 2,
        "verb": "Inclinar la hoja bajo la lámpara",
        "result": "Al inclinar la hoja, las sombras dibujan las letras de un recado firmado por Candela.",
        "hint": "Selecciona la hoja y vuelve a la butaca junto a la lámpara.",
        "use": "Hoja del talonario"
      }
    ],
    "end": "«Antes de dejar subir a alguien, llámame. Han aparecido tres copias de mi llave». Sobre el mostrador ya hay tres. Suena el teléfono de la suite 14.",
    "name": "Hotel Medianoche",
    "art": "/valdemar-art-02.webp"
  },
  {
    "id": 3,
    "intro": "El último tren arranca al caer el sol. Mientras abres la carta que te confió tu madre, una esquina del sobre se despega. El pasajero de enfrente empieza a tararear la canción que ella te cantaba en los viajes.",
    "spots": [
      [
        "Pasajero de la izquierda",
        29,
        29,
        "Tararea una melodía. «En mi casa la cantábamos al cruzar el río. Siempre me tocaba la segunda mitad»."
      ],
      [
        "Carta",
        56,
        78,
        "En la solapa hay dos hojas de papel de seda cosidas entre sí. Por el hueco que se ha abierto asoman las primeras notas de una canción."
      ],
      [
        "Ventanilla",
        53,
        33,
        "El último sol atraviesa el cristal. En la mesa hay demasiada sombra para distinguir las filigranas."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Separar la hoja suelta",
        "get": "Papel de seda",
        "result": "En la seda hay puntadas tan finas que apenas se ven. Aún queda un poco de luz al otro lado del cristal.",
        "hint": "Examina la solapa de la carta sobre la mesa."
      },
      {
        "at": 2,
        "verb": "Mirar las puntadas a contraluz",
        "use": "Papel de seda",
        "result": "Aparecen las notas del estribillo y tres comienzos de estrofa. Si eliges el que cantaba tu madre, ¿sabrá el pasajero cómo sigue?",
        "hint": "Selecciona el papel y llévalo al sol de la ventanilla."
      },
      {
        "at": 0,
        "verb": "Empezar la canción",
        "puzzle": {
          "type": "talk",
          "q": "Tu madre cantaba primero un lugar y terminaba con una hora. En su canción nadie decía adiós. ¿Con qué verso pruebas a seguir la melodía del pasajero?",
          "options": [
            "A las siete en la estación.",
            "En el andén, adiós a las siete.",
            "Bajo el puente, a las siete."
          ],
          "answer": [
            2
          ],
          "replies": [
            "«En mi casa cantábamos la hora al final».",
            "«Mi padre nunca se despedía en esa canción».",
            "«Y en la vuelta, a las nueve…»"
          ]
        },
        "result": "El pasajero completa el verso sin mirar el papel. Le muestras la carta y se queda mirando la letra del sobre.",
        "hint": "Habla con el pasajero de la izquierda. Comprueba el comienzo y la última palabra de cada verso."
      }
    ],
    "end": "«Esta letra es de mi padre». Del bolsillo de su chaqueta saca un billete de hace veinticinco años. En el reverso, de la misma mano, hay una nota. «Debajo del reloj».",
    "name": "Cita en otra vida",
    "art": "/valdemar-art-03.webp"
  },
  {
    "id": 4,
    "intro": "Son las 23:16. Una oyente quiere volver a escuchar el sonido de su calle cuando era niña. Antes del boletín, busca la grabación del archivo y envíala solo a su auricular.",
    "spots": [
      [
        "Micrófono",
        82,
        29,
        "El micro tiene una tecla para hablar con la oyente en privado. La luz de antena está apagada. En la pinza hay un pequeño compartimento."
      ],
      [
        "Monitor de onda",
        24,
        50,
        "La cinta del archivo está detenida más allá de la marca de entrada. Una pegatina indica que primero hay que rebobinar."
      ],
      [
        "Mesa de mezclas",
        49,
        86,
        "El canal de retorno privado está marcado con una luna. El canal de antena debe permanecer cerrado."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Rebobinar la cinta",
        "puzzle": {
          "type": "balance",
          "q": "La cinta se ha detenido 14 segundos después del inicio de la toma. Cada tecla hace retroceder los segundos que indica y solo se puede usar una vez. ¿Qué teclas te devuelven al inicio exacto?",
          "options": [
            "Cuña",
            "Ráfaga",
            "Indicativo",
            "Sintonía"
          ],
          "weights": [
            7,
            3,
            5,
            9
          ],
          "target": 14
        },
        "result": "Aparece la marca de entrada. La ficha de la toma indica que el mando se guarda en la pinza del micrófono.",
        "hint": "Empieza por la onda del monitor. Busca tramos que sumen exactamente catorce segundos."
      },
      {
        "at": 0,
        "verb": "Soltar la pinza",
        "get": "Mando de la luna",
        "result": "En la base del mando brilla un cuarto creciente. Es la pieza que falta en el retorno privado de la mesa.",
        "hint": "Mira dónde se sujeta el micrófono."
      },
      {
        "at": 2,
        "verb": "Abrir el retorno privado",
        "use": "Mando de la luna",
        "result": "Suena la cinta en los dos auriculares. Un carrito traquetea sobre los adoquines y una niña canta los números de las casas. La voz se corta en el catorce.",
        "hint": "Selecciona el mando y colócalo en la mesa de mezclas."
      },
      {
        "at": 0,
        "verb": "Hablar por la línea privada",
        "result": "«Quince», canta la oyente. «Era yo. Mi padre grabó esa cinta». Le preguntas si recuerda cuándo.",
        "hint": "Cuando la oyente ya tenga la señal, usa el micro para hablar con ella."
      }
    ],
    "end": "El reloj cambia a las 23:17. Por una segunda línea entra la voz de un hombre. «Estoy grabando a mi hija. ¿Le podéis decir que vuelva a cantar el quince?».",
    "name": "Frecuencia 23:17",
    "art": "/valdemar-art-04.webp"
  },
  {
    "id": 5,
    "intro": "La barquera Mara te invita a repetir una maniobra antes del consejo de la isla. «Mi padre distinguía las dos orillas con los ojos cerrados. Ve a la caseta del cabo y busca la carta del ferry».",
    "spots": [
      [
        "Luz del cabo izquierdo",
        13,
        36,
        "Al pie de la torre hay una caseta de excursionistas. Una carta del litoral cuelga de un clavo."
      ],
      [
        "Ferry",
        57,
        53,
        "El patrón tiene una mesa de cartas con la línea de costa dibujada en el cristal."
      ],
      [
        "Luz roja",
        90,
        41,
        "Una vieja bocina de niebla mira hacia la bahía. Mara está a su lado esperando que le hagas una seña desde el ferry."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Descolgar la carta",
        "get": "Calco del litoral",
        "result": "El papel es transparente. Mara ha marcado el punto donde su padre oía la bocina dos veces. Falta superponerlo a la carta de a bordo.",
        "hint": "Busca la caseta que hay bajo la luz de la izquierda."
      },
      {
        "at": 1,
        "verb": "Superponer las costas",
        "use": "Calco del litoral",
        "result": "Ya en cubierta, fijas el calco al cristal de la mesa de cartas. Las manchas oscuras son bajos que cortan el paso. El patrón te pide que traces el rumbo.",
        "hint": "Lleva el calco a la mesa del ferry."
      },
      {
        "at": 1,
        "verb": "Marcar el recorrido",
        "puzzle": {
          "type": "route",
          "q": "Traza una ruta desde el ferry (S) hasta la marca de Mara (F). Evita los bajos y avanza solo entre casillas que compartan un lado.",
          "grid": [
            "S..#..",
            ".#.#.#",
            ".#...#",
            ".###..",
            "...##.",
            ".#.#F."
          ]
        },
        "result": "El patrón sigue tu ruta y detiene el ferry entre dos acantilados. Junto a la luz roja, Mara alza el brazo.",
        "hint": "En la mesa del ferry, sigue la costa desde la meta hacia atrás. ¿Por qué lado se llega al punto de Mara?"
      },
      {
        "at": 2,
        "verb": "Hacer una seña a Mara",
        "result": "Le haces la seña convenida y cierras los ojos. Suena la bocina. Un segundo después, el acantilado devuelve una copia casi perfecta.",
        "hint": "Busca a Mara en la torre de la derecha."
      }
    ],
    "end": "«¿De qué lado viene la segunda nota?», pregunta el patrón. Señalas el cabo de la izquierda. Al abrir los ojos ves a Mara junto a la luz roja, en el lado contrario. Desde tierra, ¿cómo sabrá ella qué habéis oído en el ferry?",
    "name": "El Consejo de la Isla",
    "art": "/valdemar-art-05.webp"
  },
  {
    "id": 6,
    "intro": "Amalia acaba de comprar tres fichas para la subasta. Al contarlas, la encargada se alarma. «He mezclado dos resguardos del guardarropa con las fichas de puja. Si me los traéis, os los cambio antes de empezar».",
    "spots": [
      [
        "Reloj de bolsillo",
        26,
        49,
        "La tapa del reloj tiene un espejo cóncavo que amplía los cantos de las fichas. Para que no se rayen, la casa exige usar una pinza de madera."
      ],
      [
        "Tres fichas",
        49,
        79,
        "Los anversos son idénticos. En los cantos hay dibujos minúsculos. Amalia señala el reflejo de la tapa del reloj. «¿Podremos verlos ahí?»."
      ],
      [
        "Martillo de subasta",
        84,
        14,
        "La encargada guarda aquí una bolsa de repuestos. Pide los dos resguardos del guardarropa para cambiarlos."
      ],
      [
        "Botón azul",
        78,
        54,
        "El botón descansa sobre el terciopelo. En el pliegue de la tela asoma el extremo de una pinza de madera."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Recoger la pinza",
        "get": "Pinza de madera",
        "result": "Con la pinza puedes sostener las fichas de canto junto al espejo del reloj sin tocar el metal.",
        "hint": "Mira en el pliegue junto al botón azul."
      },
      {
        "at": 0,
        "verb": "Ampliar los grabados",
        "use": "Pinza de madera",
        "result": "Anotas los tres grabados. El cartel del guardarropa muestra dos emblemas, el de esta temporada y el de la anterior. Ya puedes distinguir las fichas.",
        "hint": "Usa la pinza junto al reloj de bolsillo."
      },
      {
        "at": 1,
        "verb": "Apartar los resguardos",
        "puzzle": {
          "type": "pick",
          "q": "Desde el cambio de temporada, el paraguas sustituyó a la percha. Se aceptan ambos sellos del guardarropa, siempre rodeados por un círculo sin abertura. Aparta sus dos resguardos.",
          "options": [
            "Izquierda · percha en círculo",
            "Centro · percha en arco abierto",
            "Derecha · paraguas en círculo"
          ],
          "answer": [
            0,
            2
          ]
        },
        "result": "Queda una ficha de puja en la mesa. La encargada te hace una seña desde el martillo para que le lleves los dos resguardos.",
        "hint": "Vuelve a las tres fichas. El borde del emblema importa tanto como el dibujo.",
        "get": "Dos resguardos"
      },
      {
        "at": 2,
        "verb": "Pedir el cambio",
        "result": "La encargada comprueba los sellos y te entrega las dos fichas que faltaban. Amalia reúne las tres en la palma de la mano.",
        "hint": "Selecciona los dos resguardos y llévaselos a la encargada junto al martillo.",
        "use": "Dos resguardos"
      }
    ],
    "end": "«Solo tenemos estas tres. Uno de esos lotes perteneció a mi marido». Abre un viejo costurero. «Antes de pujar, fíjate en cómo están cruzados los hilos».",
    "name": "La subasta de los objetos perdidos",
    "art": "/valdemar-subasta-lotes.webp"
  },
  {
    "id": 7,
    "intro": "La técnica del laboratorio necesita comprobar el recorte de la ampliadora antes de abrir la caja del periódico. Ha colgado cuatro tomas de una misma ola, pero solo le sirve la última. El papel aún está húmedo.",
    "spots": [
      [
        "Lámpara roja",
        48,
        8,
        "De la pantalla cuelga una regla de cartón para medir los márgenes de una copia húmeda."
      ],
      [
        "Tendedero",
        76,
        23,
        "Los positivos se han pegado de dos en dos. Alguien ha dibujado unas flechas diminutas en los márgenes blancos."
      ],
      [
        "Tira de negativos",
        52,
        57,
        "La técnica ha anotado lo que entró en el visor en cada disparo. Con los márgenes de las copias a la vista podrás reconstruir la ráfaga."
      ],
      [
        "Cubeta",
        50,
        91,
        "La cubeta tiene una bandeja de escurrido. Aquí podrás examinar la última prueba a tamaño completo."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Desenganchar la regla",
        "get": "Regla de cartón",
        "result": "El canto es delgado y redondeado. En el reverso hay una indicación. «Para despegar las copias, deslizar entre los márgenes blancos».",
        "hint": "Examina la pantalla de la lámpara roja."
      },
      {
        "at": 1,
        "verb": "Separar las copias",
        "use": "Regla de cartón",
        "result": "Aparecen cuatro anotaciones, una por copia. Para entender las flechas hay que compararlas con la tira original.",
        "hint": "Usa la regla en las fotos que cuelgan del tendedero."
      },
      {
        "at": 2,
        "verb": "Reconstruir la ráfaga",
        "puzzle": {
          "type": "order",
          "q": "Ordena las copias del primer disparo al último. La boya se ve dos tomas antes que la gaviota. El remo aparece después de la espuma. La gaviota nunca salió en la última foto.",
          "options": [
            "Gaviota",
            "Remo",
            "Boya",
            "Espuma"
          ],
          "answer": [
            2,
            3,
            0,
            1
          ]
        },
        "result": "Recoges la última copia de la ráfaga por las esquinas. La técnica te pide que la dejes escurrir en la bandeja de la cubeta.",
        "hint": "En la tira, deja una copia entre la boya y la gaviota. Descarta los sitios donde la gaviota cerraría la serie.",
        "get": "Última copia"
      },
      {
        "at": 3,
        "verb": "Escurrir la última prueba",
        "result": "La imagen se alisa en la bandeja. En el borde derecho, una mano agarra el remo. La técnica desliza el marco de recorte de la ampliadora y la mano desaparece.",
        "hint": "Selecciona la última copia y llévala a la cubeta inferior.",
        "use": "Última copia"
      }
    ],
    "end": "Llega la caja del periódico. Sobre la foto del rescate alguien ha marcado a lápiz los límites del recorte. La técnica te deja el marco en las manos. «Mira primero qué quedó fuera».",
    "name": "El negativo número 13",
    "art": "/valdemar-art-07.webp"
  },
  {
    "id": 8,
    "intro": "Ha empezado a llover dentro del invernadero. El jardinero te entrega la camelia del banco de la entrada para que la lleves al banco del fondo sin mojar un solo pétalo. Junto al tallo hay una nota.",
    "spots": [
      [
        "Camelia",
        31,
        66,
        "Una hebra de lana sujeta al tallo un papel encerado. En una esquina pone «Para cuando llueva»."
      ],
      [
        "Techo de cristal",
        76,
        16,
        "Varios paños de cristal se han roto. Bajo los intactos queda un camino estrecho hasta el fondo."
      ],
      [
        "Banco del fondo",
        89,
        51,
        "Dos líneas de agua enmarcan una zona seca del asiento. Hay algo escrito en el respaldo."
      ],
      [
        "Helechos",
        50,
        37,
        "Un plano del techo sobresale entre las hojas. Le falta una lámina con la posición de las goteras."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Deshacer el lazo",
        "get": "Croquis de goteras",
        "result": "El papel encerado muestra puntos azules y la silueta de una hoja de helecho.",
        "hint": "Examina el tallo de la flor blanca."
      },
      {
        "at": 3,
        "verb": "Completar el plano",
        "use": "Croquis de goteras",
        "result": "Los puntos azules encajan sobre las placas rotas. Ahora puedes usar el dibujo del techo para llevar la flor hasta el otro banco.",
        "hint": "Coloca el croquis sobre el plano entre los helechos."
      },
      {
        "at": 1,
        "verb": "Seguir el camino cubierto",
        "puzzle": {
          "type": "route",
          "q": "Lleva la camelia desde la entrada (S) hasta el banco del fondo (F). Evita las goteras de las casillas bloqueadas. Solo se puede pasar de una casilla a la siguiente por un lado común.",
          "grid": [
            "S#...F",
            ".#.###",
            "...#..",
            "##.#.#",
            ".#...#",
            "...#.."
          ]
        },
        "result": "Llegas al banco del fondo con la flor seca. Entre dos regueros de agua distingues unas letras en el respaldo.",
        "hint": "Mira la cubierta de cristal. Antes de girar hacia el fondo, baja lo suficiente para rodear las placas rotas de la segunda columna."
      },
      {
        "at": 2,
        "verb": "Descifrar el respaldo",
        "result": "Dejas la camelia a resguardo y recorres las letras con el dedo. «Si llueve, espera aquí». Un hombre se acerca con una nota que dice exactamente lo mismo.",
        "hint": "Examina el respaldo del banco del fondo, a la derecha."
      }
    ],
    "end": "Una mujer os llama desde el banco de la entrada. Lleva otra camelia blanca. «¿Por qué has dejado la suya allí? Mi nota dice que espere aquí».",
    "name": "El jardín de las promesas",
    "art": "/valdemar-jardin-camelia.webp"
  },
  {
    "id": 9,
    "intro": "Lucía y Mara recuerdan que su madre escondía un dibujo detrás de la pared. Solo a última hora de la tarde un rayo de sol señalaba el escondite. Los postigos llevan años desajustados.",
    "spots": [
      [
        "Postigos",
        6,
        32,
        "Tres cordones regulan las lamas. Cada nudo que subes deja pasar una franja más de luz. Los lazos son iguales al que sobresale del jarrón."
      ],
      [
        "Puerta tapiada",
        51,
        49,
        "En la pared tapiada varios ladrillos llevan grabada una estrella. ¿Cuál de ellos oculta el dibujo?"
      ],
      [
        "Planos",
        83,
        57,
        "Una hoja de papel quebradizo cubre parte del plano. Puedes distinguir tres cordones dibujados, pero la letra es diminuta."
      ],
      [
        "Jarrón",
        17,
        56,
        "Entre las flores secas hay una lupa de costura. Del mango cuelga un lazo a juego con los cordones de la ventana."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Retirar la lupa",
        "get": "Lupa de costura",
        "result": "El cristal de la lupa está intacto. A lo mejor ahora puedes leer la nota del caballete sin tocar el papel.",
        "hint": "Mira entre las flores del jarrón."
      },
      {
        "at": 2,
        "verb": "Examinar las anotaciones",
        "use": "Lupa de costura",
        "result": "La madre anotó cómo regulaba los tres cordones de los postigos cada tarde. El sol todavía da en la pared.",
        "hint": "Selecciona la lupa y examina el papel de los planos."
      },
      {
        "at": 0,
        "verb": "Regular los postigos",
        "puzzle": {
          "type": "dial",
          "q": "Ajusta los nudos de los tres cordones. El central lleva el doble que el izquierdo. El derecho lleva un nudo menos que el central. Entre los tres suman nueve.",
          "labels": [
            "Izquierdo",
            "Central",
            "Derecho"
          ],
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "answer": [
            1,
            3,
            2
          ]
        },
        "result": "Un rayo de sol ilumina una sola estrella. En ese ladrillo, la junta de arriba deja ver el borde de un cajetín.",
        "hint": "Mira la ventana. Prueba los posibles valores pares del cordón central y comprueba la suma."
      },
      {
        "at": 1,
        "verb": "Tocar la estrella",
        "result": "Cede un pequeño cajetín del tamaño de una postal. Dentro queda un dibujo a dos colores.",
        "hint": "Busca el ladrillo iluminado de la puerta tapiada."
      }
    ],
    "end": "La casa está dibujada en azul. En rojo, una línea une dos manos a través de la pared. «Así nos dábamos las buenas noches», dice Mara. Lucía gira el dibujo. «Pero mi ventana no estaba ahí».",
    "name": "La casa de las dos herencias",
    "art": "/valdemar-art-09.webp"
  },
  {
    "id": 10,
    "intro": "Mientras preparan el banquete, el camarero ensaya el brindis con dos copas en la mesa de muestra. La novia le ha dejado un mensaje junto a los sobres. Descifra sus instrucciones sin abrirlos.",
    "spots": [
      [
        "Novia",
        21,
        31,
        "Intenta explicarte algo desde la mesa de honor. El cuarteto está ensayando y apenas se la oye."
      ],
      [
        "Sobre izquierdo",
        32,
        69,
        "El sobre está cerrado. Por debajo asoma el extremo de una cinta verde, como la del delantal del camarero."
      ],
      [
        "Vela",
        23,
        92,
        "El portavelas tiene letras recortadas en varios aros de papel. La luz mezcla las palabras."
      ],
      [
        "Copa derecha",
        83,
        66,
        "El camarero te mira por encima de la copa. «Dime qué quiere que haga cuando lleguen sus abuelos. Llevan treinta años sin hablarse»."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Leer sus gestos",
        "result": "La novia señala primero el sobre izquierdo y luego la vela. Alza las dos manos para que dejes los sobres cerrados.",
        "hint": "Empieza por la novia, en la mesa del fondo."
      },
      {
        "at": 1,
        "verb": "Tirar de la cinta",
        "get": "Cinta con ventanillas",
        "result": "La cinta sale entera sin mover el sobre. Sus ventanillas tienen la misma altura que los aros del portavelas.",
        "hint": "Busca la cinta que sobresale por debajo del sobre de la izquierda."
      },
      {
        "at": 2,
        "verb": "Alinear la cinta con el portavelas",
        "use": "Cinta con ventanillas",
        "result": "Las ventanillas aíslan dos frases en la proyección sobre el mantel. El camarero espera junto a la copa derecha.",
        "hint": "Selecciona la cinta y alinea sus ventanillas con los aros del portavelas."
      },
      {
        "at": 3,
        "verb": "Transmitir el recado",
        "puzzle": {
          "type": "talk",
          "q": "En la proyección se lee «Las copas, en la mesa hasta que estén los dos. La señal la darán mis abuelos». ¿Qué le dices al camarero?",
          "options": [
            "Al primer invitado, ofrécele su copa.",
            "Deja las dos copas y espera a que ellos las levanten.",
            "Cuando lleguen los dos, anuncia tú el brindis."
          ],
          "answer": [
            1
          ],
          "replies": [
            "«¿Y si tarda el segundo? La nota dice que espere».",
            "«Entendido. Ellos marcan el momento».",
            "«La señal la tienen que dar ellos»."
          ]
        },
        "result": "El camarero termina el ensayo. La jefa de sala llega con dos sobres nuevos. Una esquina de papel amarillento sobresale de cada uno.",
        "hint": "Habla junto a la copa derecha. Comprueba quién decide cuándo empieza el brindis."
      }
    ],
    "end": "La novia reconoce las manchas de almíbar. «Esos papeles llevaban treinta años en el recetario de mi abuela. ¿Quién los ha traído a mi boda?»",
    "name": "El banquete de las sillas vacías",
    "art": "/valdemar-art-10.webp"
  },
  {
    "id": 11,
    "intro": "Antes de la final, Alba y León enseñaron a los niños del club un truco para mirar el tablero desde la grada. El último ejercicio sigue montado y Cora echa de menos la postal que usaron en clase.",
    "spots": [
      [
        "Caballo oscuro",
        43,
        55,
        "Hay un disco de papel bajo el caballo. Lleva la letra C, el número 2 y un agujero central."
      ],
      [
        "Pieza clara",
        61,
        55,
        "Su base es un sello de goma. Tiene una flecha orientada hacia el borde del tablero."
      ],
      [
        "Borde del tablero",
        49,
        84,
        "La madera tiene una ranura redonda y una cuadrícula de ensayo de cuatro filas y cuatro columnas. Una flecha apunta hacia la grada."
      ],
      [
        "Lámpara",
        50,
        10,
        "En la pantalla se lee «Dos en una dirección y uno hacia un lado». Debajo hay una postal de muestra."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Extraer el disco",
        "get": "Disco C2",
        "result": "El disco lleva un dibujo de la ranura del borde. En el reverso, unas casillas sin tinta.",
        "hint": "Mira bajo el caballo oscuro."
      },
      {
        "at": 2,
        "verb": "Encajar el disco",
        "use": "Disco C2",
        "result": "El caballo parte de C2 en la mesa. Desde la grada, en el lado opuesto, la hoja se ve girada media vuelta. Cuatro casillas se iluminan al acercar la pieza clara.",
        "hint": "Selecciona el disco y encájalo en el borde inferior del tablero."
      },
      {
        "at": 1,
        "verb": "Sellar los saltos",
        "puzzle": {
          "type": "pick",
          "q": "En la mesa, el caballo está en C2. En la copia girada media vuelta de la grada, A cambia por D, B por C, 1 por 4 y 2 por 3, y al revés. De las cuatro casillas iluminadas en esa copia, marca las que alcanza en un solo salto. Mueve dos columnas y una fila o una columna y dos filas.",
          "options": [
            "D2",
            "A3",
            "A1",
            "D3"
          ],
          "answer": [
            0,
            2
          ]
        },
        "result": "Los dos sellos componen la silueta de una lámpara. Al mirar hacia arriba distingues una segunda postal.",
        "hint": "Examina la pieza clara. Convierte la posición de salida al punto de vista de la grada antes de contar las distancias. La letra cambia y el número también."
      },
      {
        "at": 3,
        "verb": "Girar la postal",
        "result": "Tras la pantalla aparece una postal con una foto del tablero tomada desde la grada. Reconoces la letra de Alba y León.",
        "hint": "Examina la pantalla de la lámpara."
      }
    ],
    "end": "«Cuando todos miren cómo juegan, fijaos en lo que dejan a la vista». Al dorso, el recorte de un periódico acusa a los dos finalistas de dejarse ganar.",
    "name": "La partida que nadie ganó",
    "art": "/valdemar-art-11.webp"
  },
  {
    "id": 12,
    "intro": "Es tu primer turno en el archivo municipal. Antes de abrir la ventanilla, la archivista te encarga localizar el resguardo de una fotógrafa. El cajón de fotografía no se mueve y hay una mancha de tinta en el registro.",
    "spots": [
      [
        "Reloj de pared",
        48,
        11,
        "El reloj da una campanada al abrir la oficina. La archivista sella los documentos de cada turno al oírla."
      ],
      [
        "Legajos",
        17,
        72,
        "El último paquete lleva el cordel flojo. Asoma la esquina azul de un papel doblado. Necesitas la referencia de la carpeta para saber si es el que buscas."
      ],
      [
        "Libro de entradas",
        46,
        83,
        "La tinta de un asiento se ha corrido. Se distingue media firma, pero falta el número de registro. Quizá se conserve una copia del talón."
      ],
      [
        "Fichero",
        93,
        56,
        "El cajón de fotografía tiene un cierre de balanza. Para abrirlo, hay que equilibrar los pesos de ambos brazos."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Equilibrar el cajón",
        "puzzle": {
          "type": "balance",
          "q": "El cajón cargado pesa 23 unidades y en el otro lado ya hay 6 fijas. Elige las pesas adicionales para dejar el brazo horizontal. Cada una se puede usar una vez.",
          "options": [
            "Latón",
            "Plomo",
            "Vidrio",
            "Hierro"
          ],
          "weights": [
            4,
            8,
            5,
            11
          ],
          "target": 17
        },
        "result": "El cajón se abre sin hacer ruido. La carpeta de la fotógrafa lleva un triángulo azul y una indicación. «Último legajo de la mesa».",
        "hint": "Ve al fichero. Resta las seis unidades fijas antes de escoger las pesas."
      },
      {
        "at": 1,
        "verb": "Aflojar el cordel",
        "get": "Copia del talón",
        "result": "En la copia al carbón se leen el número y media firma. La otra mitad debería estar en el libro de entradas.",
        "hint": "Desata el último paquete que descansa a la izquierda del libro."
      },
      {
        "at": 2,
        "verb": "Encajar las dos mitades de la firma",
        "use": "Copia del talón",
        "result": "Las dos mitades encajan. El número corresponde a una tira de fotografías del martes. Para cerrar el registro falta el sello del turno de apertura.",
        "hint": "Selecciona la copia del talón y compárala con la firma del libro abierto."
      },
      {
        "at": 0,
        "verb": "Esperar la campanada",
        "result": "A la primera campanada, la archivista sella el asiento y abre la ventanilla. Una mujer acerca una fotografía al cristal.",
        "hint": "Mira el reloj sobre las estanterías para terminar el registro."
      }
    ],
    "end": "«Ese autobús me llevó a la otra orilla», dice. Detrás de ella, la guardabarrera niega con la cabeza. «Pero si yo no había levantado la barrera».",
    "name": "La oficina de los finales pendientes",
    "art": "/valdemar-art-12.webp"
  },
  {
    "id": 13,
    "intro": "La valija del faro no ha llegado. Desde el embarcadero de Nácar ves a la barquera alejándose en su velero. Recupera el silbato del muelle y haz que vuelva.",
    "spots": [
      [
        "Nasa",
        11,
        63,
        "Un silbato de latón brilla dentro de la trampa. La tapa está cosida, pero por el embudo cabe un gancho."
      ],
      [
        "Poste del embarcadero",
        47,
        54,
        "Una tira de cuero abraza el poste. Del extremo cuelga un bichero corto."
      ],
      [
        "Escala de mareas",
        89,
        40,
        "Junto a las rayas queda un trozo de la partitura de llamadas. El viento levanta una esquina del papel."
      ],
      [
        "Velero",
        71,
        33,
        "La barquera te da la espalda. Con el viento de cara, no va a oírte gritar."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Soltar la tira",
        "get": "Bichero",
        "result": "El gancho tiene la anchura justa para pescar la anilla del silbato.",
        "hint": "Mira qué cuelga del poste de madera en mitad del muelle."
      },
      {
        "at": 0,
        "verb": "Pescar la anilla",
        "use": "Bichero",
        "get": "Silbato",
        "result": "El silbato lleva un dibujo de la escala de mareas. Ahí deben de estar las instrucciones para llamar a la barquera.",
        "hint": "Selecciona el bichero y vuelve a la nasa."
      },
      {
        "at": 2,
        "verb": "Reconstruir la señal",
        "result": "Has reconstruido la llamada de regreso. Solo falta hacerla sonar en dirección al velero.",
        "hint": "Lleva el silbato a la escala. Mantén juntos el doble y el largo y prueba dónde puede ir el corto.",
        "puzzle": {
          "type": "order",
          "q": "Hay que usar los cuatro signos una sola vez. El silencio cierra la llamada. El soplo doble va justo después del largo y nunca junto al corto. Ordena la partitura.",
          "options": [
            "Doble",
            "Silencio",
            "Corto",
            "Largo"
          ],
          "answer": [
            2,
            3,
            0,
            1
          ]
        },
        "use": "Silbato",
        "get": "Silbato listo"
      },
      {
        "at": 3,
        "use": "Silbato listo",
        "verb": "Llamar a la barquera",
        "result": "La barquera recoge la vela y atraca. «¿La valija? Me dieron este billete al entregarla». El sello aún mancha los dedos.",
        "hint": "Elige el silbato y toca el velero."
      }
    ],
    "end": "Sobre el banco de la barquera, una mancha de agua dibuja el contorno de un bulto. «Si el farero sigue esperando su valija, ¿quién ha estampado este sello?»",
    "name": "Las tres bocas del estuario",
    "art": "/mundo-13.webp"
  },
  {
    "id": 14,
    "intro": "Alguien ha escrito a la astrónoma para reclamar el descubrimiento de una estrella. Haz una toma de prueba antes de que se nuble el valle y comparadla con la foto que acompaña a la carta.",
    "spots": [
      [
        "Ventana iluminada",
        9,
        75,
        "La astrónoma prepara las placas al otro lado. El cristal está empañado a la altura de su frente."
      ],
      [
        "Abertura de la cúpula",
        33,
        26,
        "En el borde de la abertura está la caja que controla el disparador. Tiene tres ruedas, una por cada barra de luz."
      ],
      [
        "Ocular",
        33,
        67,
        "Un aro vacío y el aviso «Interponer vidrio azul». Al fondo del tubo se mueve una mancha de luz."
      ],
      [
        "Rueda dentada",
        50,
        73,
        "Una manivela acciona la cinta del disparador desde el pie del telescopio."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Pedir el filtro para el ocular",
        "get": "Filtro azul",
        "result": "«La placa ya está en la cámara». La astrónoma abre la ventana y te pasa un disco de vidrio azul.",
        "hint": "Busca a la astrónoma tras la ventana encendida."
      },
      {
        "at": 2,
        "verb": "Encajar el filtro",
        "use": "Filtro azul",
        "result": "Ves tres barras de luz a través del filtro. Las tres ruedas de la caja de la cúpula sirven para copiar sus alturas.",
        "hint": "Lleva el filtro al extremo estrecho del telescopio."
      },
      {
        "at": 1,
        "verb": "Programar el disparador",
        "result": "El disparador encaja en su posición. La cinta que lo acciona baja hasta la rueda dentada.",
        "hint": "Busca las tres alturas distintas que suman nueve. Entre ellas hay una pareja en la que una altura dobla a la otra.",
        "puzzle": {
          "type": "dial",
          "q": "Las tres barras tienen alturas distintas, entre una y cuatro divisiones. Juntas suman nueve. La central es el doble de alta que la izquierda. Ajusta las tres ruedas.",
          "labels": [
            "Izquierda",
            "Centro",
            "Derecha"
          ],
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "answer": [
            1,
            3,
            2
          ]
        }
      },
      {
        "at": 3,
        "verb": "Girar la manivela",
        "result": "El obturador chasquea. La astrónoma se lleva la placa al cuarto de revelado.",
        "hint": "La rueda dentada está justo debajo del tubo."
      }
    ],
    "end": "La astrónoma acerca la placa a la fotografía de la carta. «¿Ves ese triángulo de estrellas? En la otra foto está al otro lado del cielo».",
    "name": "El observatorio que perdió el norte",
    "art": "/mundo-14.webp"
  },
  {
    "id": 15,
    "intro": "Cada año, la última barquita de las Terrazas de Musgo lleva una invitación a la próxima fiesta. Ayuda a Inés a enviarla antes de que cierre el aljibe.",
    "spots": [
      [
        "Flores rosas",
        91,
        30,
        "De una rama cuelga una barquita de corteza con el nombre de Inés escrito en un pétalo."
      ],
      [
        "Torno de madera",
        42,
        48,
        "La rueda mueve las tablillas del canal de fiestas. Hay que elegir el recorrido antes de soltar la barca."
      ],
      [
        "Salto superior",
        63,
        43,
        "Una pequeña rampa de hojas se adentra en el agua. Aquí se botan las invitaciones."
      ],
      [
        "Desagüe",
        46,
        87,
        "Al pie de la compuerta hay una red tendida para recoger las barcas."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Abrir paso entre las terrazas",
        "result": "El canal ya comunica la rampa con la red. Inés señala las flores rosas que guardan su invitación.",
        "hint": "Empieza por el torno. Busca un paso entre las rocas sin saltar en diagonal.",
        "puzzle": {
          "type": "route",
          "q": "Abre un paso desde la toma S hasta la red F. Los bloques de piedra cierran el canal. Puedes volver a una casilla marcada para deshacer el recorrido.",
          "grid": [
            "S....",
            "##.#.",
            "..#..",
            "#...#",
            "..#.F"
          ]
        }
      },
      {
        "at": 0,
        "get": "Barquita de Inés",
        "verb": "Desatar la barquita",
        "result": "Dentro hay una invitación en papel encerado. El nombre del destinatario está en blanco. La rampa de salida está junto al salto superior.",
        "hint": "Toca las flores rosas del extremo derecho."
      },
      {
        "at": 2,
        "use": "Barquita de Inés",
        "verb": "Botar la invitación",
        "result": "La barquita entra de costado y desaparece bajo la compuerta. Algo tira de la red de abajo.",
        "hint": "Selecciona la barquita y déjala en la parte alta de la cascada."
      },
      {
        "at": 3,
        "verb": "Izar la red",
        "result": "Inés seca la invitación y la guarda bajo una maceta de la terraza alta. Luego cierra el aljibe y te entrega la llave.",
        "hint": "Mira el agua que sale al pie de la compuerta."
      }
    ],
    "end": "Días después, Inés te enseña la invitación empapada. «No ha llovido y el aljibe está vacío». Al alzar la maceta, descubres que la tierra también está húmeda.",
    "name": "El jardín de las lluvias prestadas",
    "art": "/mundo-15.webp"
  },
  {
    "id": 16,
    "intro": "El mozo de la estación de Pizarra se ha quedado sin voz. Te pide que entregues el parte de niebla a uno de los tres trabajadores que viajan en la cabina del último convoy.",
    "spots": [
      [
        "Murete del mirador",
        90,
        76,
        "El mozo te espera con el parte doblado. Lleva una pizarrita para hacerse entender."
      ],
      [
        "Boca del túnel",
        29,
        25,
        "Junto a la boca del túnel hay una placa que explica los bordados de las gorras. En el reverso del parte alguien ha copiado los tres dibujos."
      ],
      [
        "Ventana de la cabina",
        38,
        50,
        "Desde la ventanilla amarilla asoman tres trabajadores. Todos alargan la mano."
      ],
      [
        "Faro de la locomotora",
        53,
        49,
        "Desde el mirador se distinguen las sombras de las manos que se alzan ante la luz del faro."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Leer la pizarrita",
        "get": "Parte de niebla",
        "result": "El mozo te entrega el parte. En la pizarrita ha escrito «Para quien empieza ahora la guardia del túnel. Mira la placa de la entrada».",
        "hint": "Busca al mozo junto al murete del mirador."
      },
      {
        "at": 1,
        "verb": "Cotejar las insignias",
        "result": "La maquinista llama a Julián, el guardia de las dos lunas. Ya puedes entregarle el parte por la ventanilla.",
        "hint": "Compara el parte con la placa del túnel. Quien empieza el turno es el relevo.",
        "puzzle": {
          "type": "talk",
          "q": "Solo los dos guardias del túnel llevan lunas en la gorra. El que termina el turno lleva menos lunas que su relevo. La maquinista se asoma. «¿A quién buscas?»",
          "options": [
            "Al de una luna",
            "Al del sol",
            "Al de dos lunas"
          ],
          "answer": [
            2
          ],
          "replies": [
            "«Ese ya ha fichado la salida».",
            "«El valle empieza al otro lado».",
            "«¡Sal, Julián, que te traen el parte!»"
          ]
        },
        "use": "Parte de niebla",
        "get": "Parte para Julián"
      },
      {
        "at": 2,
        "use": "Parte para Julián",
        "verb": "Entregar el parte a Julián",
        "result": "Julián firma el recibo y te recuerda la costumbre del puesto. «Hazle una sombra al mozo cuando esté entregado».",
        "hint": "Selecciona el parte y acércalo a la ventanilla iluminada."
      },
      {
        "at": 3,
        "verb": "Saludar a contraluz",
        "result": "Levantas la mano frente al faro. El mozo asiente, pero en vez de guardar la pizarrita dibuja tres vagones y rodea el último.",
        "hint": "Elige la luz del faro para que tu saludo se distinga entre la niebla."
      }
    ],
    "end": "El tren arranca. Donde estaba el último vagón queda un rastro pegajoso en el andén. El mozo te enseña la pizarrita. «Este vagón tenía que ir vacío».",
    "name": "El tren bajo la montaña",
    "art": "/mundo-16.webp"
  },
  {
    "id": 17,
    "intro": "Una aprendiz dibujó al pie del arco una puerta del tamaño de una carta. Recupera el dibujo antes de que la sombra de mediodía abandone las dos piedras que lo enmarcan.",
    "spots": [
      [
        "Pilar izquierdo",
        20,
        48,
        "Una grieta guarda un estuche de carboncillos. En la tapa se lee «Devolver al terminar»."
      ],
      [
        "Sol del dintel",
        69,
        11,
        "El emblema del gremio se repite junto a unas instrucciones para encontrar los trazos de la aprendiz."
      ],
      [
        "Sombra en el suelo",
        54,
        82,
        "Entre las vetas de la piedra asoman varias marcas casi borradas. Al tacto, algunas están hundidas."
      ],
      [
        "Jamba derecha",
        90,
        52,
        "Una hoja sujeta a la jamba lleva media frase escrita a mano. Del papel sobresale una pestaña en forma de sol."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Leer la regla del gremio",
        "result": "Las dos señales válidas acotan el dibujo en la sombra. Necesitas un carboncillo del estuche del pilar izquierdo.",
        "hint": "Lee el emblema del sol. Descarta los relieves y no cuentes dos veces una misma marca.",
        "puzzle": {
          "type": "pick",
          "q": "El gremio marca cada extremo del dibujo con una estrella hundida. Entre las dos estrellas suman ocho puntas. Identifica las dos marcas.",
          "options": [
            "Tres puntas en relieve",
            "Cinco puntas hundidas",
            "Cuatro puntas hundidas",
            "Tres puntas hundidas",
            "Seis puntas hundidas",
            "Dos puntas en relieve"
          ],
          "answer": [
            1,
            3
          ]
        }
      },
      {
        "at": 0,
        "verb": "Tomar un carboncillo",
        "get": "Carboncillo",
        "result": "El carboncillo tiene un lado aplanado por el uso. Una tira de papel cubre la piedra entre ambas marcas.",
        "hint": "Abre el estuche que hay en el pilar de la izquierda."
      },
      {
        "at": 2,
        "use": "Carboncillo",
        "verb": "Sacar un calco y devolver el carbón",
        "get": "Calco de la puerta",
        "result": "Al frotar el papel aparecen una puerta, media frase y el contorno de un sol en el borde. El carboncillo vuelve a su estuche.",
        "hint": "Selecciona el carbón y frota la tira de papel en el suelo sombreado."
      },
      {
        "at": 3,
        "use": "Calco de la puerta",
        "verb": "Superponer los papeles",
        "result": "Las dos mitades de una frase se encuentran justo encima del diminuto umbral.",
        "hint": "Coloca el calco sobre el papel de la columna derecha."
      }
    ],
    "end": "«A mi hermana le debo una casa. De momento le he hecho la puerta». Al dorso, la aprendiz dejó una cita para el relevo de mediodía. ¿Qué abría aquel arco sin muro?",
    "name": "La puerta de las cien sombras",
    "art": "/mundo-17.webp"
  },
  {
    "id": 18,
    "intro": "Una mercadera recibe de vuelta su caja de ámbar y te pide que atiendas a una clienta mientras ella coteja el sello. Comprueba el pedido de sal y entrégale el recibo a la clienta.",
    "spots": [
      [
        "Plato de cobre",
        30,
        48,
        "En este plato se colocan las pesas de prueba. El pedido debe equilibrarlas al otro lado."
      ],
      [
        "Pesas pequeñas",
        65,
        79,
        "Cuatro pesas con nombres de oficios esperan en fila. Las cifras están grabadas en la base."
      ],
      [
        "Plato verdoso",
        74,
        55,
        "En el platillo verdoso hay una bolsa de sal con el pedido prendido al cordón. El platillo se inclina bajo el peso."
      ],
      [
        "Entrada del zoco",
        11,
        36,
        "La clienta espera junto a la cortina. Desconfía de todo recibo sin la marca de la balanza."
      ]
    ],
    "steps": [
      {
        "at": 2,
        "verb": "Consultar el pedido",
        "result": "El pedido es de once unidades de sal, con la bolsa incluida. Prepara las pesas de la mesa para comprobarlo.",
        "hint": "Empieza por el plato verdoso, donde está el encargo."
      },
      {
        "at": 1,
        "verb": "Reunir el contrapeso",
        "get": "Pesas del pedido",
        "result": "La clienta asiente al ver tu selección y señala el plato de cobre.",
        "hint": "Elige pesas de la fila inferior. Busca la que completa la del alfarero.",
        "puzzle": {
          "type": "balance",
          "q": "Prepara once unidades para comprobar la bolsa. Solo tienes una pesa de cada oficio.",
          "options": [
            "Orfebre",
            "Alfarero",
            "Curtidor",
            "Sastre"
          ],
          "weights": [
            2,
            7,
            8,
            4
          ],
          "target": 11
        }
      },
      {
        "at": 0,
        "use": "Pesas del pedido",
        "verb": "Comprobar el peso",
        "get": "Recibo sellado",
        "result": "Los platos se nivelan y la aguja estampa la marca de la balanza en el recibo. La clienta te espera en la entrada.",
        "hint": "Coloca las pesas en el plato de la izquierda."
      },
      {
        "at": 3,
        "use": "Recibo sellado",
        "verb": "Entregar el recibo",
        "result": "La clienta paga, recoge la sal y se marcha con su recibo. La mercadera te llama para que presencies otra pesada.",
        "hint": "Lleva el recibo al hueco de la cortina, a la izquierda."
      }
    ],
    "end": "La caja de ámbar conserva el sello intacto. La mercadera te enseña el recibo de la venta y señala la aguja de la balanza. «Ha vuelto más pesada de lo que salió».",
    "name": "El mercado de los pesos huecos",
    "art": "/mundo-18.webp"
  },
  {
    "id": 19,
    "intro": "El puente de la Garganta del Eco está cerrado. En la otra ladera alguien pide una nana con el código de los pastores. Ayuda a la pastora del puesto oeste a descifrar el mensaje sin pisar las tablas.",
    "spots": [
      [
        "Nudo de la baranda",
        14,
        76,
        "Una caja de música está encajada entre las vueltas de cuerda. Tiene una ranura para tarjetas y una bocina orientada hacia el otro lado."
      ],
      [
        "Cascada",
        32,
        50,
        "Junto a la cascada, la pastora ha anotado los golpes de la otra ladera y sus ecos en una tira de papel."
      ],
      [
        "Estribo lejano",
        84,
        21,
        "Una figura alza un pañuelo. Espera la respuesta desde la otra ladera."
      ],
      [
        "Tablas de la entrada",
        64,
        88,
        "Una carpeta de melodías cuelga de la primera tabla. Puedes alcanzarla desde aquí."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Separar los golpes del agua",
        "result": "La pastora reconoce la nana del mirlo, la canción número tres. Las tarjetas están al comienzo de la pasarela.",
        "hint": "Busca la tira junto a la cascada. El primer golpe es real. Tacha su eco y busca el segundo golpe real. Resta los números de esos dos golpes.",
        "puzzle": {
          "type": "talk",
          "q": "En una pausa del agua se oyen golpes en los pulsos 1, 3, 4 y 6. Cada golpe real produce un único eco dos pulsos después. El número de la nana es el tiempo transcurrido entre los dos golpes reales. ¿Cuántos pulsos han pasado?",
          "options": [
            "Dos",
            "Tres",
            "Cinco"
          ],
          "answer": [
            1
          ],
          "replies": [
            "«Esa es la distancia de un golpe a su eco».",
            "«Tres. Es la nana del mirlo».",
            "«Has contado hasta el último eco»."
          ]
        }
      },
      {
        "at": 3,
        "verb": "Extraer la nana del mirlo",
        "get": "Tarjeta perforada",
        "result": "El borde de la tarjeta indica de qué lado introducirla en la caja de música del nudo de la baranda.",
        "hint": "Mira la carpeta que cuelga de las primeras tablas."
      },
      {
        "at": 0,
        "use": "Tarjeta perforada",
        "verb": "Introducir la tarjeta y dar cuerda",
        "result": "La bocina lanza la nana por encima del agua. El pañuelo se agita al otro extremo del puente.",
        "hint": "Selecciona la tarjeta para introducirla en la caja del gran nudo."
      },
      {
        "at": 2,
        "verb": "Devolver el saludo",
        "result": "Al ver tu mano levantada, la figura canta el último verso de la nana. Su voz regresa más débil y con idéntica melodía.",
        "hint": "Toca el extremo lejano del puente."
      }
    ],
    "end": "Al amanecer, la pastora te trae el cilindro del aviso de cierre. También se oyen dos voces, pero hay un detalle que el barranco no sabe imitar.",
    "name": "Las voces del puente colgante",
    "art": "/mundo-19.webp"
  },
  {
    "id": 20,
    "intro": "La guardiana de las Tres Lunas ha perdido su colgante en la gruta. Lo vio hundirse bajo un círculo de luz que parpadeaba dos veces. Ilumina el fondo sin enturbiar el agua.",
    "spots": [
      [
        "Regla de latón",
        16,
        50,
        "De una abrazadera cuelga el pequeño espejo de la guardiana. Lleva un mango de corcho."
      ],
      [
        "Luz izquierda",
        34,
        51,
        "En el fondo se adivina un objeto plano. La luz se interrumpe antes de que puedas reconocerlo."
      ],
      [
        "Luz central",
        56,
        47,
        "En una tablilla junto al círculo central, la guardiana anotó el ritmo de los tres reflejos."
      ],
      [
        "Roca de la orilla",
        90,
        91,
        "Un sedal sale de una hendidura. Con algo de luz se podría ver dónde acaba."
      ]
    ],
    "steps": [
      {
        "at": 2,
        "verb": "Descifrar la tablilla",
        "result": "Ya sabes dónde buscar el colgante. La luz de la izquierda se enciende dos veces. La guardiana te presta el espejo colgado de la regla.",
        "hint": "Mira bajo la luz del medio. Empieza por el valor más alto.",
        "puzzle": {
          "type": "dial",
          "q": "Cada círculo emite de uno a tres destellos y ninguno repite cifra. El del centro emite tres. El de la izquierda emite uno más que el de la derecha.",
          "labels": [
            "Izquierda",
            "Centro",
            "Derecha"
          ],
          "options": [
            "1",
            "2",
            "3"
          ],
          "answer": [
            1,
            2,
            0
          ]
        }
      },
      {
        "at": 0,
        "get": "Espejo de corcho",
        "verb": "Descolgar el espejo",
        "result": "El espejo tiene un mango de corcho. La guardiana te ayuda a fijarlo a su pértiga para dirigir el reflejo hacia el agua.",
        "hint": "Mira la abrazadera de la regla a la izquierda de la gruta."
      },
      {
        "at": 1,
        "use": "Espejo de corcho",
        "verb": "Desviar el haz",
        "result": "La luz del espejo revela un sedal enganchado en la anilla del colgante. El hilo llega a la roca de la orilla.",
        "hint": "Usa el espejo sobre la primera mancha de luz en el agua."
      },
      {
        "at": 3,
        "verb": "Recoger el sedal",
        "result": "El colgante sube sin levantar barro. Al abrirlo encuentras un dibujo de la gruta con una raya de sal marcada en la pared.",
        "hint": "Tira del sedal que asoma por la roca inferior derecha."
      }
    ],
    "end": "La guardiana compara el dibujo con la escala. La raya coincide exactamente con el nivel del agua. «Lo dibujé en bajamar y el puerto acaba de anunciar la pleamar. ¿Cómo puede seguir ahí?»",
    "name": "La cámara de la marea quieta",
    "art": "/mundo-20.webp"
  },
  {
    "id": 21,
    "intro": "Hoy llegan al herbario los representantes de dos aldeas. La bibliotecaria te pide que devuelvas una flor prensada a su lámina antes de que empiece la visita.",
    "spots": [
      [
        "Libros apilados",
        8,
        85,
        "De entre las páginas sobresale un papel doblado. En el lomo pone «Ilustraciones sueltas»."
      ],
      [
        "Frascos de barro",
        30,
        57,
        "Cada tapón lleva dibujada una hoja. Los frascos sirven de índice a las láminas de la tapa."
      ],
      [
        "Tapa ilustrada",
        43,
        25,
        "Las hojas prensadas se ordenan de izquierda a derecha. Una conserva un hueco con la forma de un abanico."
      ],
      [
        "Cierre del mueble",
        68,
        89,
        "Un pestillo con cuatro botones mantiene el cristal de la tapa en su marco."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "get": "Pliego con la flor",
        "verb": "Desdoblar el papel",
        "result": "El pliego protege una flor en forma de abanico. Tiene cuatro ventanas recortadas y una nota. «Colocar sobre el índice de los tapones».",
        "hint": "Mira entre los libros de la izquierda."
      },
      {
        "at": 1,
        "verb": "Consultar el índice",
        "result": "Has copiado los cuatro símbolos en el pliego. Ahora sirve de plantilla para abrir el cristal sin sacar aún la flor.",
        "hint": "Pon el pliego sobre los tapones. La espiga sigue al abanico, así que la estrella solo puede tocar el abanico por un lado.",
        "puzzle": {
          "type": "order",
          "q": "El brote va antes de la estrella. La estrella y el abanico son vecinos. La espiga va inmediatamente después del abanico. Ordena los cuatro tapones.",
          "options": [
            "Abanico",
            "Espiga",
            "Estrella",
            "Brote"
          ],
          "answer": [
            3,
            2,
            0,
            1
          ]
        },
        "use": "Pliego con la flor",
        "get": "Plantilla del cierre"
      },
      {
        "at": 3,
        "verb": "Pulsar los cuatro botones",
        "result": "El cristal se alza y deja libre la lámina del abanico. Sacas con cuidado la flor del pliego.",
        "hint": "Selecciona la plantilla y llévala al cierre dorado del borde inferior del mueble.",
        "use": "Plantilla del cierre",
        "get": "Flor prensada"
      },
      {
        "at": 2,
        "use": "Flor prensada",
        "verb": "Restituir la flor",
        "result": "La flor encaja en el hueco. Dos mitades de una dedicatoria, una en el papel y otra sobre los pétalos, vuelven a leerse juntas.",
        "hint": "Coloca la flor sobre la lámina ilustrada de la tapa."
      }
    ],
    "end": "«Para mis dos casas». La bibliotecaria señala a los recién llegados. «La jardinera prometió la misma variedad a Loma y a Vega. Y aquí tengo tres sobres distintos».",
    "name": "La biblioteca de las semillas",
    "art": "/mundo-21.webp"
  },
  {
    "id": 22,
    "intro": "Una fotógrafa ha perdido una placa de vidrio en las Salinas del Espejo. Recupérala y localiza al mensajero del correo entre las siluetas de la caravana.",
    "spots": [
      [
        "Costra de sal",
        26,
        84,
        "Bajo una lámina de sal asoma una placa de vidrio con una muesca en la esquina."
      ],
      [
        "Grupo izquierdo",
        22,
        49,
        "Entre las siluetas de la izquierda asoma una caja. El emblema de la tapa queda oculto por el resplandor."
      ],
      [
        "Sol",
        56,
        32,
        "El sol está bajo. En el visor de la fotógrafa, una flecha indica dónde orientar la muesca."
      ],
      [
        "Grupo derecho",
        81,
        50,
        "A la derecha parpadea una mancha de luz plateada. A esta distancia no distingues si es una señal o un reflejo."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "get": "Placa de vidrio",
        "verb": "Levantar la costra",
        "result": "La placa está intacta. El borde tiene una instrucción grabada. «Orientar a contraluz».",
        "hint": "Busca el vidrio en la sal del primer plano."
      },
      {
        "at": 2,
        "use": "Placa de vidrio",
        "verb": "Montar la placa en el visor",
        "result": "La muesca encaja. Ahora hay que superponer las marcas del visor a las siluetas de la izquierda.",
        "hint": "Selecciona la placa y oriéntala hacia el sol."
      },
      {
        "at": 1,
        "verb": "Ajustar el encuadre",
        "result": "Aparece un mensajero con un sobre en la mano. Una ráfaga de luz oculta la silueta de la derecha.",
        "hint": "Encuadra el grupo de la izquierda. Invierte solo las posiciones altas y bajas.",
        "puzzle": {
          "type": "pick",
          "q": "El visor refleja la imagen en un solo eje. La muesca superior izquierda aparece abajo a la izquierda. En el vidrio hay un sello arriba a la izquierda y una hebilla abajo a la derecha. ¿Dónde se verán esas dos marcas en el visor?",
          "options": [
            "Sello abajo a la izquierda",
            "Hebilla arriba a la izquierda",
            "Sello abajo a la derecha",
            "Hebilla arriba a la derecha",
            "Sello arriba a la izquierda",
            "Hebilla abajo a la derecha"
          ],
          "answer": [
            0,
            3
          ]
        }
      },
      {
        "at": 3,
        "verb": "Examinar el destello",
        "result": "La fotógrafa hace sombra sobre el visor. A la derecha aparece la misma silueta de sobre, con el mismo sello.",
        "hint": "Busca el destello en el grupo de la derecha."
      }
    ],
    "end": "En el puesto de correo del islote, el empleado pasa el dedo por el registro una segunda vez. «Hoy solo ha entrado un sobre».",
    "name": "El espejismo de las dos caravanas",
    "art": "/mundo-22.webp"
  },
  {
    "id": 23,
    "intro": "El apuntador debe abrir las puertas del teatro mientras suena la llamada del órgano. En cuanto suelta el fuelle, la nota se corta. Consigue que dure los trece pulsos que tarda en abrir.",
    "spots": [
      [
        "Cintas del mástil",
        15,
        14,
        "Un paño rojo está atado al mástil más cercano. Su borde tiene una hebilla."
      ],
      [
        "Tubos del órgano",
        86,
        52,
        "En la base de los tubos hay una compuerta con una anilla. Si nadie la sujeta, se cierra y corta el aire."
      ],
      [
        "Gradas de piedra",
        35,
        49,
        "El apuntador ha escrito en la piedra la duración de cada soplo de ensayo."
      ],
      [
        "Centro del escenario",
        58,
        71,
        "Un círculo en el suelo marca el lugar donde mejor se oye la llamada."
      ]
    ],
    "steps": [
      {
        "at": 2,
        "verb": "Medir la llamada",
        "result": "El apuntador conecta las tres reservas en serie. Falta sujetar la anilla del fuelle. Una cinta resistente bastaría.",
        "hint": "Busca la cuenta del apuntador en las gradas. El soplo más corto forma parte del ensayo.",
        "puzzle": {
          "type": "balance",
          "q": "La llamada dura trece pulsos. Cada reserva de aire se utiliza una vez como máximo. Junta las reservas que dan la duración exacta.",
          "options": [
            "Brisa",
            "Poniente",
            "Levante",
            "Ráfaga",
            "Siroco"
          ],
          "weights": [
            2,
            4,
            7,
            10,
            5
          ],
          "target": 13
        }
      },
      {
        "at": 0,
        "get": "Cinta con hebilla",
        "verb": "Desatar el paño",
        "result": "La hebilla tiene la misma forma que la anilla del fuelle.",
        "hint": "Toma una cinta del mástil de la izquierda."
      },
      {
        "at": 1,
        "use": "Cinta con hebilla",
        "verb": "Sujetar la compuerta",
        "result": "El fuelle alimenta el órgano sin ayuda. El apuntador corre a abrir las puertas. Desde el centro del escenario puedes contar los pulsos.",
        "hint": "Elige la cinta y sujétala junto a los tubos de la derecha."
      },
      {
        "at": 3,
        "verb": "Escuchar desde el círculo",
        "result": "Trece pulsos exactos. El público entra y el apuntador te devuelve la cinta al acabar la función.",
        "hint": "Busca el centro del escenario, al pie de las gradas."
      }
    ],
    "end": "Ya de noche, con el escenario desmontado, el apuntador vuelve a buscarte. En el registro del collado ha quedado grabado un acorde que sonó cuando ya no había nadie.",
    "name": "El teatro de los vientos",
    "art": "/mundo-23.webp"
  },
  {
    "id": 24,
    "intro": "En el Patio de las Doce Manos, cada visitante recibe una ficha a cambio de su firma. El último aprendiz firmó, pero su ficha nunca llegó al tablero. Encuéntrala.",
    "spots": [
      [
        "Mano de la espiral",
        23,
        66,
        "Una espiral grabada en la palma conduce a un pequeño cajón. Bajo el tirador hay un plano de teselas."
      ],
      [
        "Pieza de ámbar",
        51,
        39,
        "En la superficie curva se amplían los detalles de cualquier papel que se acerque."
      ],
      [
        "Mano sobre fondo azul",
        31,
        87,
        "Los dedos dorados señalan una ranura de la anchura de una tarjeta. Tiene una mancha de tinta reciente."
      ],
      [
        "Verja del patio",
        54,
        12,
        "Una celosía guarda las fichas de visita en doce huecos. El último está cerrado con un sello de papel."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Recorrer las teselas",
        "get": "Tarjeta diminuta",
        "result": "El cajón se abre. Una tarjeta con un sol dibujado en una esquina lleva una frase tan diminuta que necesitarás la lupa de ámbar del centro.",
        "hint": "Empieza por la palma con una espiral. En el plano puedes retroceder un tramo si te cierran el paso.",
        "puzzle": {
          "type": "route",
          "q": "Traza un camino desde la palma S hasta el tirador F. Solo sirven las teselas enteras. Toca una tesela marcada para volver a ella.",
          "grid": [
            "S....",
            ".#..#",
            "..###",
            ".#...",
            "...#F"
          ]
        }
      },
      {
        "at": 1,
        "use": "Tarjeta diminuta",
        "get": "Tarjeta orientada",
        "verb": "Ampliar la escritura",
        "result": "El ámbar agranda una frase diminuta. «La esquina del sol debe entrar primero en la mano sobre fondo azul». Doblas esa esquina para reconocerla al tacto.",
        "hint": "Usa la tarjeta diminuta junto a la gran pieza de ámbar."
      },
      {
        "at": 2,
        "use": "Tarjeta orientada",
        "verb": "Deslizar la tarjeta",
        "result": "La tarjeta acciona un resorte. En la verja se oye un chasquido y se rasga el sello que lleva la firma del aprendiz.",
        "hint": "Selecciona la tarjeta orientada y busca la mano sobre fondo azul en primer plano."
      },
      {
        "at": 3,
        "verb": "Retirar el sello",
        "result": "Tras el papel aparece una ficha envuelta en tela. En el envoltorio, el aprendiz bordó su nombre y una pregunta.",
        "hint": "Mira el último hueco de la verja del fondo."
      }
    ],
    "end": "«¿Por qué tallaron doce casillas si mi ficha solo cabe en once?» Acercas la pieza al centro del tablero. No entra, ni siquiera de canto.",
    "name": "La última casilla de ámbar",
    "art": "/mundo-24.webp"
  },
  {
    "id": 25,
    "intro": "La patrona te pide que devuelvas la ficha de tu habitación. Anoche la dejaste junto a la cama. Esta mañana, en el espejo, ves a alguien escondiéndola en la caja de la ventana.",
    "spots": [
      [
        "Frasco",
        8,
        78,
        "La patrona guarda el papel secante bajo el frasco. Asoma una esquina con una marca ovalada."
      ],
      [
        "Espejo",
        38,
        42,
        "El vapor cubre el espejo. Bajo el vaho se adivina la caja de la ventana, pero no se distinguen los símbolos de la tapa."
      ],
      [
        "Ventana",
        74,
        29,
        "En el alféizar hay una caja con tres discos. «Gire los símbolos hasta reproducir la inscripción original de la tapa». Alguien ha raspado la inscripción."
      ],
      [
        "Cama",
        89,
        87,
        "Bajo la colcha hay un bolsillo cosido con tu inicial. El recibo solo sale al devolver la ficha."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Levantar el frasco",
        "get": "Papel secante",
        "result": "Una nota de la patrona en el papel dice «Seca el óvalo del marco. Dentro verás el reflejo de anoche».",
        "hint": "Examina el borde de papel que asoma bajo el frasco."
      },
      {
        "at": 1,
        "verb": "Secar el cristal",
        "use": "Papel secante",
        "result": "Despejas el óvalo. En el reflejo, la caja aún lleva la inscripción que ahora falta en la tapa. Ves una luna, una llave y un ojo.",
        "hint": "Aplica el papel al espejo empañado."
      },
      {
        "at": 2,
        "verb": "Ajustar la caja",
        "puzzle": {
          "type": "dial",
          "q": "En el reflejo, de izquierda a derecha, ves tres símbolos distintos. La luna está a la izquierda de la llave y el ojo ocupa el extremo derecho. ¿Cuál es el orden en la propia tapa?",
          "labels": [
            "Izquierda",
            "Centro",
            "Derecha"
          ],
          "options": [
            "Llave",
            "Ojo",
            "Sol",
            "Luna"
          ],
          "answer": [
            1,
            0,
            3
          ]
        },
        "get": "Ficha de salida",
        "result": "Recuperas la ficha. En el reverso, junto al dibujo de una cama, lees «Devuélvase bajo la colcha».",
        "hint": "En la ventana invierte el orden horizontal, sin cambiar el símbolo central."
      },
      {
        "at": 3,
        "verb": "Registrar la salida",
        "use": "Ficha de salida",
        "result": "El bolsillo devuelve un recibo tibio. Reconoces tu firma bajo la de alguien que ha dejado en depósito un anillo.",
        "hint": "Desliza la ficha en la ranura de la cama."
      }
    ],
    "end": "La patrona te lleva al pasillo. «Mira bien el número del recibo. ¿Cómo has podido dormir en el seis si nadie ha entrado en ese cuarto?»",
    "name": "El huésped del azogue",
    "art": "/mundo-25.webp"
  },
  {
    "id": 26,
    "intro": "En el Carrusel de las Zarzas, Boca de Tiza te enseña media entrada. «Me prometieron una última vuelta». La taquillera sacude la cabeza. «Sin la otra mitad no sube nadie».",
    "spots": [
      [
        "Zarzas",
        10,
        55,
        "En las espinas hay medias entradas de tres funciones. El reglamento exige comprobar la tirada antes de juntar los cortes."
      ],
      [
        "Boca de Tiza",
        58,
        25,
        "El autómata guarda la mitad izquierda de un billete azul con dos cortes redondos. Le falta el número de asiento."
      ],
      [
        "Caballo",
        84,
        62,
        "En la montura hay una pinza vacía con la inscripción «Fila C». La ranura admite una entrada completa."
      ],
      [
        "Guirnalda",
        94,
        17,
        "De la última bombilla cuelga un cordel. En la feria lo llaman el timbre del revisor."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Comparar resguardos",
        "puzzle": {
          "type": "pick",
          "q": "El cartón y las perforaciones identifican la tirada. Aparta todas las mitades derechas compatibles con el trozo de Boca de Tiza. La fila identifica el asiento, no la tirada.",
          "options": [
            "Azul · dos círculos · fila A",
            "Rojo · dos círculos · fila B",
            "Azul · dos cruces · fila A",
            "Azul · un círculo · fila C",
            "Azul · dos círculos · fila C",
            "Azul · tres círculos · fila B"
          ],
          "answer": [
            0,
            4
          ]
        },
        "result": "Desde su poste, Boca de Tiza señala una de las dos mitades. «Tráemelas. Todavía recuerdo de qué lado me sentaba».",
        "hint": "Mira el billete del autómata y después examina los papeles de las zarzas. La fila puede variar.",
        "get": "Dos medias entradas"
      },
      {
        "at": 1,
        "verb": "Comparar los desgarros",
        "get": "Entrada recompuesta",
        "result": "Solo el desgarro de la fila C encaja. Falta el número de asiento. La taquillera te indica el caballo de esa fila.",
        "hint": "Acerca las dos mitades de las zarzas a la que conserva el autómata.",
        "use": "Dos medias entradas"
      },
      {
        "at": 2,
        "verb": "Validar el viaje",
        "use": "Entrada recompuesta",
        "result": "El caballo se inclina. Un cartel indica que hay que avisar al revisor.",
        "hint": "Encaja la entrada en la pinza de la montura."
      },
      {
        "at": 3,
        "verb": "Tirar del cordel",
        "result": "Las bombillas se apagan una tras otra. La taquillera recorre las monturas a oscuras. El carrusel no se ha movido.",
        "hint": "El revisor atiende al timbre de la guirnalda."
      }
    ],
    "end": "«Un asiento vacío», dice al pasar junto al caballo. Boca de Tiza se ríe. La taquillera retrocede, vuelve a contar. La risa suena en el mismo sitio.",
    "name": "La última risa de la feria",
    "art": "/mundo-26.webp"
  },
  {
    "id": 27,
    "intro": "La acomodadora del Cine Niebla te ha guardado una butaca junto a la salida lateral. Antes de que corten la luz, busca las instrucciones para cruzar la sala sin interrumpir la proyección.",
    "spots": [
      [
        "Cabina",
        17,
        12,
        "Un haz blanco sale del cristal. Hay una trampilla para devolver las entradas usadas."
      ],
      [
        "Butacas",
        29,
        80,
        "El primer respaldo, junto a la entrada, tiene una funda de cuero. Al fondo hay butacas sujetas con alambre."
      ],
      [
        "Pasillo",
        62,
        85,
        "Un plano muestra las butacas precintadas y los tramos del pasillo que corta la luz del proyector. Ambos están rayados."
      ],
      [
        "Pantalla",
        61,
        40,
        "En el borde inferior de la pantalla asoma una fila de letras diminutas."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Abrir la funda",
        "get": "Gemelos de teatro",
        "result": "Una nota dentro de la funda dice «Lea las instrucciones al pie de la pantalla».",
        "hint": "Examina los respaldos antes de entrar al pasillo."
      },
      {
        "at": 3,
        "verb": "Enfocar las letras",
        "use": "Gemelos de teatro",
        "result": "«No pise las zonas rayadas del plano. Quien cruce el haz aparecerá en la pantalla». El plano está en el pasillo.",
        "hint": "Dirige los gemelos a la pantalla."
      },
      {
        "at": 2,
        "verb": "Cruzar la platea",
        "puzzle": {
          "type": "route",
          "q": "Cruza la platea de la entrada S a la salida lateral F. Las casillas rayadas corresponden al haz de luz o a butacas bloqueadas.",
          "grid": [
            "S#..F",
            ".#.#.",
            "...##",
            ".#...",
            "..##."
          ]
        },
        "get": "Entrada picada",
        "result": "Hay una entrada picada en tu butaca. El reverso dice «Al terminar la sesión, devuélvase a la cabina».",
        "hint": "Desde el pasillo, desciende dos filas antes de girar."
      },
      {
        "at": 0,
        "verb": "Devolver la entrada",
        "use": "Entrada picada",
        "result": "Depositas la entrada. El proyeccionista desenchufa el aparato y la acomodadora empieza a barrer. La sala se queda a oscuras.",
        "hint": "Lleva la entrada a la trampilla de la cabina."
      }
    ],
    "end": "Se oye el roce de una tela. En la pantalla aparece el perfil de una mujer. La acomodadora deja la escoba. «Hoy se ha sentado en tu fila».",
    "name": "La función de los ausentes",
    "art": "/mundo-27.webp"
  },
  {
    "id": 28,
    "intro": "En la estafeta de los Olmos, tu carta regresa al casillero cada vez que intentas echarla. Descubre qué le falta antes del último reparto.",
    "spots": [
      [
        "Casilleros",
        37,
        25,
        "En el casillero de devoluciones reconoces tu letra. Tu carta está atada a otras tres con una cinta."
      ],
      [
        "Boca del buzón",
        53,
        67,
        "El cartero ha grabado dos palabras en el latón. «Franqueo exacto»."
      ],
      [
        "Matasellos",
        84,
        68,
        "El mango del matasellos es un dispensador de sellos de varios valores. Un papel enrollado advierte «Una unidad de cada valor. No se da cambio»."
      ],
      [
        "Bandeja",
        9,
        88,
        "En la bandeja hay una tarifa antigua. Seis céntimos por el reparto nocturno y otros siete por el acuse de recibo."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Desatar el envío",
        "get": "Carta devuelta",
        "result": "El destinatario ha pedido reparto nocturno con acuse. Busca el coste de ambos servicios.",
        "hint": "Revisa los envíos devueltos en los casilleros."
      },
      {
        "at": 3,
        "verb": "Consultar la tarifa",
        "use": "Carta devuelta",
        "result": "La bandeja sujeta el sobre junto al matasellos. Hay que cubrir el reparto nocturno y el acuse. Probablemente queden sellos en el mango.",
        "hint": "Pon la carta junto a las tarifas de la bandeja."
      },
      {
        "at": 2,
        "verb": "Componer el franqueo",
        "puzzle": {
          "type": "balance",
          "q": "Combina los sellos para pagar ambos servicios. El matasellos rechaza el sobre si pagas de más. Solo queda un sello de cada valor.",
          "options": [
            "Olmo",
            "Río",
            "Puente",
            "Ermita",
            "Cigüeña"
          ],
          "weights": [
            2,
            4,
            7,
            10,
            8
          ],
          "target": 13
        },
        "get": "Sobre franqueado",
        "result": "Pegas los sellos en el sobre. El matasellos marca 14 NOV. Al recoger la carta de la bandeja, ves una fibra azul adherida a la solapa.",
        "hint": "Usa el dispensador del matasellos. El sello de diez dejaría un resto imposible."
      },
      {
        "at": 1,
        "verb": "Echar el sobre",
        "use": "Sobre franqueado",
        "result": "El sobre cae en la saca. Al cerrarse la boca del buzón, algo cruje en el casillero de devoluciones.",
        "hint": "Entrega el sobre a la boca de latón."
      }
    ],
    "end": "Es otra carta de tu puño y letra. Cuenta lo que hiciste en casa del vecino. La visita está prevista para mañana.",
    "name": "Las cartas bajo la lengua",
    "art": "/mundo-28.webp"
  },
  {
    "id": 29,
    "intro": "La encargada ha parado el lavadero. Un pañuelo bloquea el canal y las sombras de las lavanderas siguen trabajando. La rueda del farol controla la compuerta.",
    "spots": [
      [
        "Pila de la entrada",
        26,
        75,
        "La corriente tensa una madeja atrapada entre dos losas. Si tiras ahora, el hilo se romperá."
      ],
      [
        "Pila central",
        42,
        68,
        "Las losas señalan el orden del trabajo. El jabón va justo antes del cepillo."
      ],
      [
        "Última pila",
        56,
        60,
        "Alguien dibujó una gota para el aclarado y una espiral para el escurrido. La espiral cierra la jornada."
      ],
      [
        "Canal",
        77,
        76,
        "Bajo el reflejo de la luna se mueve una punta de tela."
      ],
      [
        "Farol",
        37,
        23,
        "Bajo el farol hay una rueda con cuatro símbolos. Una inscripción advierte «El cepillo se usa antes del aclarado»."
      ]
    ],
    "steps": [
      {
        "at": 4,
        "verb": "Reconstruir el turno",
        "puzzle": {
          "type": "order",
          "q": "Para cerrar la compuerta, reproduce el turno en la rueda. Las dos últimas pilas y la inscripción del farol dan las reglas.",
          "options": [
            "Espiral",
            "Cepillo",
            "Gota",
            "Jabón"
          ],
          "answer": [
            3,
            1,
            2,
            0
          ]
        },
        "result": "El canal se aquieta. Un hilo tenso une la tela con la pila de la entrada.",
        "hint": "Revisa las dos últimas pilas. En la rueda del farol termina por el escurrido."
      },
      {
        "at": 0,
        "verb": "Soltar la madeja",
        "get": "Hilo de lino",
        "result": "El hilo es de lino y aún está unido a la punta del pañuelo que asoma por el canal. «Recógelo despacio», dice la encargada.",
        "hint": "En la primera pila libera la madeja atrapada."
      },
      {
        "at": 3,
        "verb": "Recoger la tela",
        "use": "Hilo de lino",
        "get": "Pañuelo mojado",
        "result": "En la esquina del pañuelo, bajo una capa de jabón, ves una gota bordada. Queda una pila con agua limpia.",
        "hint": "Recoge el hilo junto al canal."
      },
      {
        "at": 2,
        "verb": "Aclarar el pañuelo",
        "use": "Pañuelo mojado",
        "result": "El jabón se disuelve y aparece una fecha. La encargada consulta la libreta de llaves de aquel día.",
        "hint": "Busca la pila marcada con el símbolo del aclarado y lleva el pañuelo."
      }
    ],
    "end": "Hay cuatro nombres en el turno. La encargada sube el nivel de la última pila. Sobre la cal de la pared se dibujan cinco mujeres escurriendo pañuelos.",
    "name": "El turno de las sombras",
    "art": "/mundo-29.webp"
  },
  {
    "id": 30,
    "intro": "Es miércoles y faltan cinco minutos para medianoche. Hoy cubres al técnico de la emisora de la Loma. Antes de que llegue la llamada de medianoche, debes encontrar la línea privada.",
    "spots": [
      [
        "Auriculares",
        17,
        78,
        "La etiqueta de los auriculares dice «Otra vez el repetidor. La línea privada devuelve un pulso menos de los que envías. Después, una pausa»."
      ],
      [
        "Micrófono",
        50,
        62,
        "Al pie del micrófono hay una toma para la clavija y un botón de prueba marcado con tres puntos."
      ],
      [
        "Consola",
        82,
        55,
        "La operadora anota señales junto a cuatro extensiones. Te pide que envíes una prueba antes de elegir."
      ],
      [
        "Antena",
        32,
        31,
        "La luz de la torre se enciende mientras el estudio emite. Puedes comprobarla sin mantener abierta la línea."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Ponerte los auriculares",
        "get": "Clavija de escucha",
        "result": "Te queda el cable suelto. El técnico solía conectarlo al pie del micrófono.",
        "hint": "Lee la etiqueta de los auriculares y recógelos."
      },
      {
        "at": 1,
        "verb": "Conectar la escucha",
        "use": "Clavija de escucha",
        "result": "Pulsas el botón de prueba. Salen tres pulsos. La operadora te llama a la consola para que identifiques qué señal vuelve por la línea privada.",
        "hint": "Enchufa la clavija en la base del micrófono."
      },
      {
        "at": 2,
        "verb": "Hablar con la operadora",
        "puzzle": {
          "type": "talk",
          "q": "«Ya tengo las cuatro respuestas. ¿Por qué línea te paso la llamada?» Aplica la advertencia de los auriculares a la prueba de tres pulsos.",
          "options": [
            "L1 · tres pulsos y una pausa",
            "L2 · dos pulsos y una pausa",
            "L3 · un pulso y una pausa",
            "L4 · dos pulsos seguidos de un tono continuo"
          ],
          "answer": [
            1
          ],
          "replies": [
            "«Por esa señal llega todo al aire. Prueba con otra».",
            "«De acuerdo. Te paso la llamada al dar las doce».",
            "«Se han perdido demasiados pulsos. Prueba con otra».",
            "«El número encaja. ¿Y el silencio?»."
          ]
        },
        "result": "Al dar las doce del jueves, la operadora te pide que compruebes la luz de la torre antes de contestar.",
        "hint": "Al enviar la prueba, la línea privada pierde un pulso. Recuerda qué debes oír a continuación."
      },
      {
        "at": 3,
        "verb": "Comprobar la emisión",
        "result": "La luz sigue apagada. Descuelgas. Oyes el indicativo de la emisora y, justo detrás, el ladrido de un perro.",
        "hint": "Mira la antena al otro lado de la ventana."
      }
    ],
    "end": "La operadora reconoce la voz de una locutora que lleva treinta años sin hablar en antena. «Perdona que te despierte. ¿Qué tiempo hizo mañana?»",
    "name": "La frecuencia de los jueves",
    "art": "/mundo-30.webp"
  },
  {
    "id": 31,
    "intro": "Hace tres minutos se encendió una ventana dentro del cajón de la maquetista. Desde la calle se oye girar la llave de una cerradura. «Ayúdame a apagarla antes de que salga alguien más».",
    "spots": [
      [
        "Herramientas",
        16,
        70,
        "Entre las gubias hay unas pinzas finísimas. La punta conserva una escama de pintura amarilla."
      ],
      [
        "Ventana amarilla",
        42,
        51,
        "Hay una cortina doblada bajo el alféizar. Solo unas pinzas cabrían en el hueco."
      ],
      [
        "Chimenea",
        53,
        28,
        "En la chimenea está grabada la regla de la fachada original. De arriba abajo, cada planta tiene una ventana más que la anterior."
      ],
      [
        "Tirador",
        61,
        92,
        "Hay tres ruedas en el tirador. «Anote todas las ventanas de cada planta, incluidas las tapiadas»."
      ],
      [
        "Fachada",
        46,
        74,
        "Al pie de la casa hay un interruptor del tamaño de una semilla. Una cubierta lo mantiene bloqueado. La cerradura está conectada al tirador."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Escoger las pinzas",
        "get": "Pinzas de precisión",
        "result": "En el metal queda el mismo amarillo que ves en la única ventana encendida.",
        "hint": "Busca entre las herramientas la más pequeña."
      },
      {
        "at": 1,
        "verb": "Apartar la cortina",
        "use": "Pinzas de precisión",
        "result": "La cortina oculta un plano antiguo. El edificio tenía nueve ventanas repartidas en tres plantas. La chimenea conserva la regla de distribución. Junto al tirador se lee «Apertura».",
        "hint": "Usa las pinzas en la ventana iluminada."
      },
      {
        "at": 3,
        "verb": "Ajustar las plantas",
        "puzzle": {
          "type": "dial",
          "q": "Cuenta las nueve ventanas del plano según la regla grabada en la chimenea. Ajusta cada rueda al número de ventanas de su planta.",
          "labels": [
            "Bajo",
            "Ático",
            "Primero"
          ],
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "answer": [
            3,
            1,
            2
          ]
        },
        "result": "Una cubierta se abre a ras de calle, junto a la puerta de la casa.",
        "hint": "Al bajar una planta se añade una ventana. Prueba qué valor central permite que las tres sumen nueve. Fíjate en las etiquetas de las ruedas."
      },
      {
        "at": 4,
        "verb": "Bajar el interruptor",
        "result": "El taller queda a oscuras. Al otro lado de la calle, alguien sale de una casa y cierra la puerta con llave.",
        "hint": "Mira la base de la fachada."
      }
    ],
    "end": "«Es la tercera vez», dice la maquetista. Abre otra vez el cajón. Ahora brilla una ventana que los albañiles tapiaron hace veinte años.",
    "name": "La casa que cabe en un cajón",
    "art": "/mundo-31.webp"
  },
  {
    "id": 32,
    "intro": "En la foto del apeadero del Tejo aún se ven las vías. Las arrancaron hace años. Cuando rozas la imagen, vuelves a aquel noviembre. Un silbido sale de la ventanilla de consigna.",
    "spots": [
      [
        "Tejo",
        87,
        46,
        "Una etiqueta de equipaje se ha enganchado en la corteza. Al dorso hay un dibujo del farol de la estación."
      ],
      [
        "Farol",
        65,
        46,
        "Bajo el cristal hay un pequeño plano del andén. Las marcas del resguardo solo se leen a contraluz."
      ],
      [
        "Andén",
        53,
        79,
        "La escarcha vuelve resbaladizo el andén. Hacia la ventanilla aún queda un camino de losas secas."
      ],
      [
        "Ventanilla",
        74,
        70,
        "La persiana tiene una muesca en forma de media luna. Detrás alguien silba."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Desenganchar la etiqueta",
        "get": "Resguardo oscuro",
        "result": "El resguardo tiene diminutas perforaciones y un farol impreso. En el borde pone «Haz coincidir las dos luces».",
        "hint": "Registra la corteza del tejo."
      },
      {
        "at": 1,
        "verb": "Leer a contraluz",
        "use": "Resguardo oscuro",
        "result": "Alineas los dos faroles. Las perforaciones señalan las losas secas. Guardas el resguardo y el jefe del apeadero te espera junto a la consigna.",
        "hint": "Intercala el resguardo entre tus ojos y la luz del farol.",
        "get": "Resguardo con el plano"
      },
      {
        "at": 2,
        "verb": "Seguir las losas",
        "puzzle": {
          "type": "route",
          "q": "Estás en S. Sigue las losas secas del andén hasta el jefe del apeadero, en F. Las casillas rayadas están cubiertas de escarcha.",
          "grid": [
            "...#F",
            ".#.#.",
            "##.#.",
            ".#.#.",
            "S...."
          ]
        },
        "get": "Talón de consigna",
        "result": "El jefe corta el resguardo en dos y te da la parte con la media luna. «Si silban, adelante».",
        "hint": "Usa el resguardo con el plano sobre el andén. Sigue la fila inferior hacia la derecha y busca una subida por el borde.",
        "use": "Resguardo con el plano"
      },
      {
        "at": 3,
        "verb": "Reclamar el equipaje",
        "use": "Talón de consigna",
        "result": "La persiana sube. Al recoger la maleta vuelves al presente, con la foto en la mano y la maleta sobre el andén sin vías.",
        "hint": "Mete el talón por la muesca de la ventanilla."
      }
    ],
    "end": "La etiqueta pide transbordo. Bajo tus pies hay otras seis maletas. En el libro del apeadero, el jefe escribió «El tren pasó de largo».",
    "name": "Los pasajeros de la niebla",
    "art": "/mundo-32.webp"
  },
  {
    "id": 33,
    "intro": "La jardinera te habla en voz baja. «Faltan dos etiquetas en la segunda hilera del bancal de la entrada. Ayúdame a encontrarlas. Y si ves un apellido, no lo pronuncies».",
    "spots": [
      [
        "Flor abierta",
        24,
        42,
        "El bancal de la entrada reúne las flores blancas. A cada maceta le corresponde una tarjeta con un pétalo blanco."
      ],
      [
        "Etiqueta de madera",
        35,
        73,
        "La tablilla más cercana a la entrada tiene una grapa oxidada. Detrás asoman varias tiras de cartón sin apellido."
      ],
      [
        "Segunda hilera",
        67,
        77,
        "En la segunda hilera, todas las tarjetas llevan un punto azul para indicar la hora de riego. Dos macetas están sin identificar."
      ],
      [
        "Cristal",
        70,
        21,
        "Pegadas al cristal hay copias de las tarjetas recogidas por todo el jardín. La jardinera distingue los bancales por el pétalo y las hileras por el punto."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Reconocer las tarjetas",
        "puzzle": {
          "type": "pick",
          "q": "Elige las dos tarjetas que faltan. Cruza el código del bancal de la entrada con el de la segunda hilera.",
          "options": [
            "Pétalo blanco · punto azul · 5",
            "Pétalo rojo · punto azul · 6",
            "Pétalo blanco · punto gris · 8",
            "Pétalo blanco · punto azul · 9",
            "Pétalo azul · punto blanco · 4",
            "Pétalo blanco · punto rojo · 2"
          ],
          "answer": [
            0,
            3
          ]
        },
        "result": "Buscas los números 5 y 9. La jardinera recuerda que guarda las tarjetas sueltas detrás de la tablilla de madera.",
        "hint": "Busca en el cristal la pareja con las dos marcas correctas, sin fijarte aún en la numeración."
      },
      {
        "at": 1,
        "verb": "Separar las dos etiquetas",
        "get": "Etiquetas 5 y 9",
        "result": "Retiras las tarjetas 5 y 9. En ambas ha quedado una mancha de humedad justo donde iba el apellido.",
        "hint": "Retira el cartón oculto tras la etiqueta de madera."
      },
      {
        "at": 2,
        "verb": "Reponer las etiquetas",
        "use": "Etiquetas 5 y 9",
        "result": "Al colocar las etiquetas, la jardinera desplaza una maceta. Una corriente de aire arrastra una tira de papel hasta la flor blanca de la entrada.",
        "hint": "Devuelve las etiquetas a la segunda hilera."
      },
      {
        "at": 0,
        "verb": "Mirar entre los pétalos",
        "result": "Recoges una tira de papel con el apellido de la jardinera. La mujer que acaba de entrar lo lee en voz alta. En el fondo se abre otra flor blanca.",
        "hint": "Examina la flor abierta junto a la entrada."
      }
    ],
    "end": "«Es mi hermana», te dice la jardinera. «Le presté el apellido una vez». Te enseña dos fotos de la flor recién abierta. En cada foto ocupa un extremo distinto del banco.",
    "name": "El jardín de los nombres prestados",
    "art": "/mundo-33.webp"
  },
  {
    "id": 34,
    "intro": "En el taller del campanero, el sacristán te enseña una fotografía de la torre tomada hace treinta años. «Reconstruye la ronda de aquel día», te pide antes de subir al campanario.",
    "spots": [
      [
        "Arco izquierdo",
        19,
        57,
        "Al dorso de la foto, el pregonero anotó que empezaba a hablar justo después del cierre de los puestos."
      ],
      [
        "Campana",
        42,
        44,
        "En la fotografía aún se ve el badajo. La libreta del campanero, sujeta al marco, indica que el toque de vísperas cerraba la ronda."
      ],
      [
        "Cuerda roja",
        63,
        54,
        "La cuerda roja de la foto sigue colgando junto a la puerta del taller. Tiene una presilla para enviar notas al sacristán, que te espera arriba."
      ],
      [
        "Arco derecho",
        77,
        41,
        "En este arco se distingue un pastor. Su declaración al margen dice «Cuando cerraban los puestos, mi rebaño ya había cruzado la plaza»."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Desprender la libreta",
        "get": "Cuaderno de ronda",
        "result": "En la libreta hay cuatro sonidos sin hora. Una flecha remite a la nota del pregonero junto al arco izquierdo.",
        "hint": "Mira la campana de la foto. La libreta está sujeta al marco."
      },
      {
        "at": 0,
        "verb": "Anotar la ronda",
        "use": "Cuaderno de ronda",
        "puzzle": {
          "type": "order",
          "q": "Ordena los sonidos a partir de las dos anotaciones de los arcos y de la regla del campanero.",
          "options": [
            "Pregón",
            "Vísperas",
            "Cencerros del rebaño",
            "Cierre de puestos"
          ],
          "answer": [
            2,
            3,
            0,
            1
          ]
        },
        "get": "Parte de la ronda",
        "result": "Al cerrar la libreta se suelta la hoja con tu reconstrucción. En el margen pone «Enviar a la torre por la cuerda roja».",
        "hint": "Lleva el cuaderno al arco izquierdo. Los cencerros se oyen antes del cierre y el pregón justo después."
      },
      {
        "at": 2,
        "verb": "Deslizar el parte",
        "use": "Parte de la ronda",
        "result": "El parte sube por la cuerda. El sacristán te abre la puerta. Al entrar oyes tres golpes en la campana pequeña.",
        "hint": "Coloca el parte en la presilla roja."
      }
    ],
    "end": "Alzas la vista y comparas la campana con la foto. Falta el badajo. «Lleva treinta años en el museo», dice el sacristán. «¿Has oído también el tercer golpe?»",
    "name": "El último toque de vísperas",
    "art": "/mundo-34.webp"
  },
  {
    "id": 35,
    "intro": "La guardesa te lleva a la galería del aljibe. El brocal de la plaza está sellado, pero desde aquí se ve la caja de música que se le cayó en la cesta de la polea. Aún se oye la nana.",
    "spots": [
      [
        "Arco izquierdo",
        28,
        39,
        "El cordel de la polea une dos cestas. Una acaba de hundirse con la caja de música. La otra espera vacía bajo el arco."
      ],
      [
        "Reflejo azul",
        65,
        68,
        "La cesta sumergida tiene un tirador de latón. En su placa se lee «Retorno en equilibrio. Once unidades con la caja dentro»."
      ],
      [
        "Pasarela",
        85,
        72,
        "El estuche de la pasarela tiene una pesa por cada útil de costura. La palanca solo subirá la cesta si equilibras los dos lados."
      ],
      [
        "Claraboya",
        70,
        10,
        "El único rayo de luz cruza el agua justo encima de lo que buscas."
      ]
    ],
    "steps": [
      {
        "at": 2,
        "verb": "Preparar la carga",
        "puzzle": {
          "type": "balance",
          "q": "Reúne las pesas para equilibrar la carga del aljibe. Solo puedes usar una vez cada pesa del estuche.",
          "options": [
            "Dedal",
            "Bobina",
            "Huso",
            "Lanzadera",
            "Aguja"
          ],
          "weights": [
            3,
            5,
            8,
            9,
            7
          ],
          "target": 11
        },
        "get": "Contrapeso ajustado",
        "result": "Has reunido el peso justo. Falta colocar las pesas en la cesta vacía del arco izquierdo.",
        "hint": "Observa el reflejo. En la pasarela prueba a combinar una pesa impar y la única par."
      },
      {
        "at": 0,
        "verb": "Equilibrar la cesta",
        "use": "Contrapeso ajustado",
        "result": "Colocas las pesas y accionas la palanca. La cesta de la caja llega a la superficie, justo en el reflejo azul.",
        "hint": "Pon el contrapeso en la cesta del arco izquierdo."
      },
      {
        "at": 1,
        "verb": "Recoger la caja",
        "get": "Caja de música",
        "result": "En la tapa hay una ranura y, en el interior, una lámina perforada. La guardesa quiere que la examines bajo la luz del techo.",
        "hint": "Busca la cesta que acaba de emerger en el reflejo azul."
      },
      {
        "at": 3,
        "verb": "Iluminar la lámina",
        "use": "Caja de música",
        "result": "Alineas la ranura de la tapa con la claraboya. Una palabra se proyecta en la pared. Antes de que puedas leerla en voz alta, la guardesa te tapa la boca.",
        "hint": "Coloca la caja bajo el haz de la claraboya."
      }
    ],
    "end": "Del pozo cerrado llega una voz que pronuncia la palabra. «Es el mote que me ponía mi hermana», susurra la guardesa. «Nunca se lo contamos a nadie».",
    "name": "La voz del fondo",
    "art": "/mundo-35.webp"
  },
  {
    "id": 36,
    "intro": "En el salón de plenos de Umbravía, la secretaria se niega a abrir los tres libros de evacuación hasta que comparezca un testigo. Una silla de la cabecera permanece vacía.",
    "spots": [
      [
        "Ventana",
        10,
        21,
        "La circular de la ventana exige que el testigo indique su oficio, sin decir su nombre. Cada oficio conserva una sola tarea durante el pleno."
      ],
      [
        "Campanilla",
        12,
        56,
        "La peana enumera las funciones. La secretaria certifica, el ujier entrega y el copista reproduce el texto. Una tira en la base indica tu tarea de hoy."
      ],
      [
        "Sillón",
        71,
        34,
        "La secretaria espera detrás del respaldo. Para expedir tu credencial debe comprobar en qué calidad vienes."
      ],
      [
        "Padrón",
        47,
        77,
        "En el margen del padrón hay una ranura estrecha con la forma de una credencial. La última línea sigue intacta."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Solicitar la palabra",
        "result": "En la tira de la peana lees «Se te encarga sacar una copia fiel de lo que se acuerde». Desde el sillón, la secretaria te pide que sigas la circular.",
        "hint": "Llama la atención de la mesa con la campanilla."
      },
      {
        "at": 2,
        "verb": "Declarar ante la mesa",
        "puzzle": {
          "type": "talk",
          "q": "«¿En calidad de qué comparece?» Identifica en la peana el oficio de tu encargo y respeta la norma de la circular.",
          "options": [
            "Como ujier de la mesa.",
            "En nombre de la secretaria.",
            "Comparezco como copista.",
            "Le doy mi nombre y luego mi oficio."
          ],
          "answer": [
            2
          ],
          "replies": [
            "«El ujier entrega los pliegos. Compruebe su encargo».",
            "«A mí me corresponde certificar. ¿Qué debe hacer usted?»",
            "«Concedido. Deje su acreditación en el margen».",
            "«Guarde su nombre. Aquí corre peligro»."
          ]
        },
        "get": "Credencial de testigo",
        "result": "Una tarjeta fina aparece sobre el asiento. Lleva el mismo corte que el margen del libro.",
        "hint": "La peana empareja cada tarea con un oficio. La circular indica qué dato debes omitir."
      },
      {
        "at": 3,
        "verb": "Acreditar la presencia",
        "use": "Credencial de testigo",
        "result": "Al introducir la credencial se desprende una hoja de calco. Apenas se ve una marca. Necesitas la luz de la ventana.",
        "hint": "Introduce la credencial junto al padrón.",
        "get": "Hoja de calco"
      },
      {
        "at": 0,
        "verb": "Examinar a contraluz",
        "result": "A contraluz aparecen tres columnas superpuestas con distintos encabezados. Una misma marca se repite al pie de las tres.",
        "hint": "Toma la hoja desprendida del padrón y sostenla ante la ventana.",
        "use": "Hoja de calco"
      }
    ],
    "end": "La secretaria abre los libros de evacuación y empieza a pasar lista. Al llegar a la última línea, todos se vuelven hacia la silla vacía.",
    "name": "Quien cierra el padrón",
    "art": "/mundo-36.webp"
  },
  {
    "id": 37,
    "intro": "Una barquera te detiene en el Muelle de las Dos Orillas. Su hijo vigila las amarras al otro lado del río. Ha caído la niebla y ella ha perdido el silbato con el que le pide que vuelva.",
    "spots": [
      [
        "Vasija sellada",
        13,
        65,
        "El sello está intacto. A los pies de la vasija, una anilla brilla en la rendija entre dos tablones. No cabe ni un dedo."
      ],
      [
        "Cuerda enrollada",
        33,
        88,
        "El cabo suelto de la cuerda es lo bastante fino para pasarlo por la rendija. Con un nudo corredizo podrías atrapar la anilla."
      ],
      [
        "Paño de la barca",
        59,
        63,
        "Al levantar el borde del paño encuentras una hilera bordada. El ave está en un extremo y el sol en el otro. Entre ambos hay dos remos cruzados. Una flecha nace junto al ave."
      ],
      [
        "Orilla entre la niebla",
        72,
        38,
        "El niño apenas se distingue. «Un soplo largo para el sol, uno corto para el ave y un golpe de lengua por cada remo», te enseña la barquera."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Hacer un lazo",
        "get": "Lazo de cuerda",
        "result": "El nudo corre con suavidad. Desde aquí ves la anilla de metal junto a la vasija.",
        "hint": "La cuerda enrollada tiene un cabo suelto."
      },
      {
        "at": 0,
        "verb": "Atrapar la anilla",
        "use": "Lazo de cuerda",
        "get": "Silbato de la barquera",
        "result": "Sale un silbato diminuto. La barquera señala el bordado de la barca y después la orilla de enfrente.",
        "hint": "Selecciona el lazo y examina el hueco al pie de la vasija."
      },
      {
        "at": 3,
        "verb": "Llamar al niño",
        "use": "Silbato de la barquera",
        "puzzle": {
          "type": "order",
          "q": "Sigue la flecha del bordado. Los remos cruzados forman una sola señal de dos golpes. Termina con un silencio para escuchar la respuesta.",
          "options": [
            "Soplo largo",
            "Silencio",
            "Soplo corto",
            "Dos golpes de lengua"
          ],
          "answer": [
            2,
            3,
            0,
            1
          ]
        },
        "result": "Un brazo se alza entre los juncos. El niño ha reconocido la llamada.",
        "hint": "Despliega el borde del paño y lee desde el nacimiento de la flecha. Con el silbato en la mano, pregunta en la orilla qué significa cada dibujo."
      }
    ],
    "end": "El niño contesta. Un segundo silbato le responde a tu espalda, desde la barca vacía. La cuerda del muelle empieza a tensarse.",
    "name": "La barca que remontó la noche",
    "art": "/mundo-37.webp"
  },
  {
    "id": 38,
    "intro": "Han acusado a la aprendiz de llegar tarde tres veces. Ella insiste en que se presentó justo al relevo. Comprueba el registro de la puerta antes de que la expulsen de la guardia.",
    "spots": [
      [
        "Jarra de la izquierda",
        10,
        46,
        "Del asa cuelga el registro de la puerta. En cada turno, una tira de lino tocó el agua dos veces, al empezar la espera y al entrar la aprendiz."
      ],
      [
        "Vaso superior",
        56,
        26,
        "El agua baja durante la espera. Rellenan el vaso antes de cada turno, pero el nivel de partida varía. La escala crece desde el fondo."
      ],
      [
        "Cuenco inferior",
        56,
        83,
        "Las gotas caen en el cuenco. Tres ruedas de piedra permiten grabar en una placa el descenso del agua en cada turno."
      ],
      [
        "Columna derecha",
        79,
        51,
        "La tabla oficial marca el momento del relevo desde el inicio de cada espera. Tres divisiones en la primera, cuatro en la segunda y dos en la última. Debajo hay una ranura para la placa."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Desatar la tira",
        "get": "Testigo de lino",
        "result": "El registro reúne las tres tiras en orden. Cada una conserva una marca de inicio y otra de entrada. Las manchas se leen en la escala del vaso superior.",
        "hint": "Busca una escala portátil en el asa de la jarra."
      },
      {
        "at": 1,
        "verb": "Cotejar las manchas",
        "use": "Testigo de lino",
        "result": "Las marcas del primer turno coinciden con el 9 y el 6, las del segundo con el 8 y el 4, las del tercero con el 6 y el 4. El cuenco permite grabar los descensos.",
        "hint": "Coloca el testigo de lino contra la escala del vaso superior."
      },
      {
        "at": 2,
        "verb": "Registrar las bajadas",
        "puzzle": {
          "type": "dial",
          "q": "Las parejas de marcas son 9 y 6, 8 y 4, 6 y 4. Graba en la placa cuánto descendió el agua en cada espera. No sumes los turnos.",
          "labels": [
            "Primer turno",
            "Segundo turno",
            "Tercer turno"
          ],
          "options": [
            "1",
            "2",
            "3",
            "4"
          ],
          "answer": [
            2,
            3,
            1
          ]
        },
        "result": "El cuenco libera la placa de turno. Su borde encaja en la ranura de la tabla oficial.",
        "get": "Placa de turno",
        "hint": "Vuelve al cuenco. Resta el nivel final al inicial de cada pareja."
      },
      {
        "at": 3,
        "verb": "Encajar la placa",
        "use": "Placa de turno",
        "result": "Los tres registros coinciden con los relevos. Quien la acusó había comparado solo las marcas finales, como si siempre llenaran el vaso hasta el mismo punto.",
        "hint": "Lleva la placa a la columna que conserva la advertencia de la maestra."
      }
    ],
    "end": "La maestra le devuelve el puesto. Luego desenrolla dos partes de guardia de la noche en que entró Neryt. «En ese caso, ¿qué hacemos con estas dos horas?»",
    "name": "La hora robada al sol",
    "art": "/mundo-38.webp"
  },
  {
    "id": 39,
    "intro": "A la dibujante se le han mezclado los calcos de dos patios. Algunos se ven del revés. Ayúdala a encontrar las copias del primer cartucho de este muro sin tocar la piedra.",
    "spots": [
      [
        "Cartucho izquierdo",
        20,
        61,
        "La curva del primer cartucho termina sobre un pie rectangular. Junto al pie asoma el extremo de un trazo que se pierde bajo la cal."
      ],
      [
        "Grieta",
        32,
        33,
        "La grieta baja a la derecha del primer cartucho, entre ese óvalo y el siguiente. Los calcos de ambos patios reproducen las roturas."
      ],
      [
        "Último cartucho",
        76,
        67,
        "Cuenta desde la izquierda. Los cinco cartuchos se apoyan en una base rectangular. Cerca del quinto hay un trazo que parece cortado por la mitad."
      ],
      [
        "Puerta del patio",
        93,
        53,
        "En el umbral descansa el tubo de los calcos. Cada hoja lleva una letra. La dibujante usó papeles de varios tonos en los dos patios."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Extender las hojas",
        "puzzle": {
          "type": "pick",
          "q": "Elige las hojas del primer cartucho que están ya orientadas como el muro. Comprueba la forma del pie y la posición de la grieta respecto al óvalo.",
          "options": [
            "A · Pie redondo, grieta a la derecha",
            "B · Pie rectangular, grieta a la derecha",
            "C · Pie rectangular, grieta a la izquierda",
            "D · Papel oscuro, grieta entre el primer óvalo y el segundo, pie rectangular",
            "E · Papel oscuro, pie redondo, grieta a la izquierda"
          ],
          "answer": [
            1,
            3
          ]
        },
        "result": "A contraluz coinciden los contornos de las dos hojas. La dibujante sujeta una de ellas frente al primer cartucho. Asoma una solapa doblada bajo el óvalo.",
        "hint": "Compara el primer óvalo y la grieta. Abre el tubo de la puerta. El color del papel no importa."
      },
      {
        "at": 0,
        "verb": "Desdoblar la solapa",
        "get": "Calco desplegado",
        "result": "La hoja desplegada llega hasta el quinto óvalo. En el margen derecho hay media firma. La dibujante señala el otro extremo del muro.",
        "hint": "Vuelve al cartucho más próximo a la grieta para revisar la doblez de su copia."
      },
      {
        "at": 2,
        "verb": "Alinear el extremo",
        "use": "Calco desplegado",
        "result": "Sostienes el calco a un palmo del muro. El trazo que asoma junto al quinto cartucho completa la firma y se pierde bajo la cal.",
        "hint": "Selecciona el calco y compara el borde derecho del muro."
      }
    ],
    "end": "La dibujante reconoce el pulso de su padre. «Él juró que nunca trabajó aquí». Bajo la firma distingue el sello de una cuadrilla.",
    "name": "El nombre bajo la cal",
    "art": "/mundo-39.webp"
  },
  {
    "id": 40,
    "intro": "Una tejedora quiere que su nieta aprenda el remate de las vendas del taller. El único modelo está en un fardo sellado. Reconstruye la muestra sin romper el sello.",
    "spots": [
      [
        "Vasija del taller",
        10,
        38,
        "La vasija guarda una lanzadera y cuatro pequeños ovillos de colores. El de hilo rojo ya está empezado."
      ],
      [
        "Sello de loto",
        38,
        81,
        "En el borde visible del sello hay dos líneas de color. La flecha apunta de la roja a la azul. «Estas dos pasadas van juntas», recuerda la nieta."
      ],
      [
        "Hilos del telar",
        60,
        25,
        "El hilo blanco se anuda al principio del remate. El dorado se reserva siempre para la última pasada."
      ],
      [
        "Paño del telar",
        80,
        72,
        "El paño nuevo sigue tendido en el telar. Faltan cuatro pasadas para terminarlo."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Recoger la lanzadera",
        "get": "Lanzadera",
        "result": "La lanzadera conserva un cabo rojo. La tejedora te da los cuatro ovillos para que puedas cambiar de color en cada pasada.",
        "hint": "Mira qué herramienta ha guardado la tejedora en la vasija."
      },
      {
        "at": 2,
        "verb": "Preparar la lanzadera",
        "use": "Lanzadera",
        "result": "La lanzadera se desliza entre los hilos tensos. La nieta te señala el sello de loto. «Abuela decía que la flecha es lo importante».",
        "hint": "Selecciona la lanzadera y llévala a los hilos verticales."
      },
      {
        "at": 3,
        "verb": "Tejer el remate",
        "puzzle": {
          "type": "order",
          "q": "El telar se lee de principio a fin. Usa una vez cada color y respeta el sentido de la flecha del sello.",
          "options": [
            "Azul",
            "Dorado",
            "Rojo",
            "Blanco"
          ],
          "answer": [
            3,
            2,
            0,
            1
          ]
        },
        "result": "Al apretar la última hebra aparece un loto. La nieta lo compara con el del sello.",
        "hint": "En los hilos del telar están los dos extremos. La flecha del sello fija el orden de las dos pasadas centrales. Vuelve al paño para tejer."
      }
    ],
    "end": "La niña cuenta los pétalos. En el sello hay uno más. Lo roza con la uña y el fardo devuelve un sonido hueco. «¿Eso también lo hace el lino?»",
    "name": "El sello de las vendas azules",
    "art": "/mundo-40.webp"
  },
  {
    "id": 41,
    "intro": "La guardiana ha olvidado su tablilla en el umbral iluminado. Acaban de pintar parte del suelo. Desde la entrada, prepara una ruta que te permita recuperarla sin dejar huella.",
    "spots": [
      [
        "Lámpara izquierda",
        8,
        90,
        "Desde aquí se distinguen losas húmedas y secas. Al pie de la lámpara, en el único tramo sin pintar de la entrada, hay una hoja enrollada."
      ],
      [
        "Puerta roja",
        36,
        56,
        "La guardiana te presta su calco de la puerta roja. El dibujo incluye la cuadrícula del suelo, pero faltan los puntos de partida y llegada."
      ],
      [
        "Umbral iluminado",
        50,
        78,
        "A través de la puerta central se ve una tablilla en el escalón. Tendrás que marcar el camino antes de pisar la primera losa."
      ],
      [
        "Lámpara derecha",
        92,
        90,
        "A la luz de la mecha se lee el aviso de la pintora. «Avanza por los lados de las losas. Ni un salto»."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Desenrollar la hoja",
        "get": "Plano transparente",
        "result": "Sobre la hoja hay dos puntos en esquinas opuestas. Su marco rojo reproduce el color de una de las puertas.",
        "hint": "Revisa el suelo junto a la lámpara de la izquierda."
      },
      {
        "at": 1,
        "verb": "Superponer el plano",
        "use": "Plano transparente",
        "result": "El inicio y la salida quedan marcados. Ya puedes trazar la ruta hasta el escalón de la puerta central.",
        "hint": "Con el plano seleccionado, examina la puerta roja para pedirle a la guardiana su calco."
      },
      {
        "at": 2,
        "verb": "Cruzar la capilla",
        "puzzle": {
          "type": "route",
          "q": "Traza la ruta desde S hasta F. Las losas rayadas están húmedas. Puedes deshacer pasos en el plano antes de cruzar.",
          "grid": [
            "S..#..",
            "##...#",
            "...#.#",
            ".##.##",
            "..#...",
            "#...#F"
          ]
        },
        "result": "Sigues tu ruta, recoges la tablilla y regresas por las mismas losas secas. La guardiana te espera en la entrada.",
        "hint": "En el umbral central traza la ruta. Tendrás que volver al extremo izquierdo a media altura."
      }
    ],
    "end": "La guardiana deja la tablilla a un lado. Hay huellas frescas en la pintura. Empiezan bajo una de las puertas que son solo piedra tallada.",
    "name": "Las siete puertas del oeste",
    "art": "/mundo-41.webp"
  },
  {
    "id": 42,
    "intro": "La vigía tiene un calco de tres puntos que no se movieron en toda la noche. Antes de decidir si eran estrellas, necesita comprobar qué aspecto tendría el reflejo de tres lámparas de prueba.",
    "spots": [
      [
        "Mira de horquilla",
        53,
        37,
        "La horquilla tiene una muesca central. Un hilo con un peso serviría para marcar la vertical y leer la escala de la mira."
      ],
      [
        "Plomada",
        65,
        91,
        "Una pesa de metal y su cuerda descansan sobre la piedra del borde."
      ],
      [
        "Agua del estanque",
        80,
        65,
        "Las lámparas de prueba se reflejan en el estanque. En la escala de la vigía, la superficie del agua es el cero."
      ],
      [
        "Luz de la izquierda",
        13,
        34,
        "La vigía te recuerda que un punto a dos divisiones por encima del agua se refleja dos divisiones por debajo."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Liberar el hilo",
        "get": "Plomada de bronce",
        "result": "El hilo cae recto en cuanto lo levantas. La vigía te pide que lo cuelgues en la mira.",
        "hint": "Busca la pequeña pesa metálica junto al borde del estanque."
      },
      {
        "at": 0,
        "verb": "Nivelar la mira",
        "use": "Plomada de bronce",
        "result": "La vertical queda fija. Las lámparas están a una, tres y dos divisiones por encima del agua, de izquierda a derecha.",
        "hint": "Selecciona la plomada y sitúala en la horquilla."
      },
      {
        "at": 2,
        "verb": "Situar los reflejos",
        "puzzle": {
          "type": "dial",
          "q": "La superficie marca cero. Las tres lámparas de prueba están a +1, +3 y +2 de izquierda a derecha. Sitúa sus reflejos en las mismas verticales.",
          "labels": [
            "Izquierda",
            "Centro",
            "Derecha"
          ],
          "options": [
            "−3",
            "−2",
            "−1",
            "0"
          ],
          "answer": [
            2,
            0,
            1
          ]
        },
        "result": "La vigía dibuja los reflejos de prueba en una hoja y superpone el calco de anoche. Dos puntos coinciden. El tercero queda por encima de tu marca.",
        "hint": "Escucha a la vigía junto a la luz de la izquierda y vuelve al agua. Cambia el signo de cada altura."
      }
    ],
    "end": "La vigía acerca la hoja a su lámpara. «En el tercer puesto hay dos firmas para una sola guardia. ¿Quién encendió esa luz?»",
    "name": "La noche de las estrellas inmóviles",
    "art": "/mundo-42.webp"
  },
  {
    "id": 43,
    "intro": "La perfumista prometió enviar a su hermana una muestra de la primera mezcla que hicieron juntas. Prepara el frasco antes de que la barquera zarpe.",
    "spots": [
      [
        "Mortero",
        14,
        54,
        "El mortero contiene una pasta de flores. La receta pide añadir veintiuna medidas de esencia sin dejar vasitos a medias."
      ],
      [
        "Flor abierta",
        23,
        85,
        "La perfumista separó una flor de loto. Sus pétalos son anchos y flexibles. Uno tiene el borde enrollado como el pico de una jarra."
      ],
      [
        "Frasco azul",
        50,
        50,
        "El frasco ya tiene el agua que pide la receta. El cuello es demasiado estrecho para verter en él la mezcla del mortero sin derramarla."
      ],
      [
        "Cuenco dorado",
        89,
        68,
        "Al levantar el cuenco dorado ves seis huecos, cada uno con un vasito de esencia. Las marcas indican cuántas medidas contiene cada uno."
      ],
      [
        "Tapón de vidrio",
        72,
        79,
        "El vidrio lleva dos iniciales entrelazadas. La perfumista y su hermana abrieron juntas el taller."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Dosificar la esencia",
        "puzzle": {
          "type": "balance",
          "q": "Vierte veintiuna medidas de esencia en el mortero. Cada vasito se vacía entero y solo una vez.",
          "options": [
            "Vasito de cobre",
            "Vasito de barro",
            "Vasito de vidrio",
            "Vasito de hueso",
            "Vasito de alabastro",
            "Vasito de madera"
          ],
          "weights": [
            3,
            5,
            8,
            7,
            10,
            12
          ],
          "target": 21
        },
        "result": "La pasta se licúa al mezclarla con la esencia. Necesitas un conducto ancho por arriba y estrecho por abajo para verterla sin perder ni una gota.",
        "hint": "Mira la receta del mortero y busca los dosificadores bajo el cuenco dorado."
      },
      {
        "at": 1,
        "verb": "Doblar un pétalo",
        "get": "Embudo de loto",
        "result": "El pétalo se sostiene doblado en forma de cono. La punta es del ancho de la boca del frasco azul.",
        "hint": "La flor abierta tiene un pétalo bastante ancho para formar un embudo."
      },
      {
        "at": 2,
        "verb": "Trasvasar la mezcla",
        "use": "Embudo de loto",
        "result": "Una hebra de perfume cae en el agua. La perfumista asiente y te pide que cierres el frasco.",
        "hint": "Lleva el embudo de loto hasta el frasco azul."
      },
      {
        "at": 4,
        "verb": "Ajustar el tapón",
        "result": "El tapón encaja. Las dos iniciales quedan a la altura de una tercera letra, casi oculta por un resto de lino atado al cuello.",
        "hint": "Busca el tapón de vidrio tumbado junto al frasco."
      }
    ],
    "end": "La perfumista retira el frasco de la cesta. «Esta letra solo la grabábamos en los envíos que ya habían vuelto del río. Y en el almacén aún dan este por perdido».",
    "name": "El perfume que volvió con la crecida",
    "art": "/mundo-43.webp"
  },
  {
    "id": 44,
    "intro": "En el Archivo de los Óstraca, la escriba debe decidir qué puede firmar su ayudante. En la mesa del alfarero hay dos fragmentos que parecen contar la misma historia.",
    "spots": [
      [
        "Cálamos",
        10,
        63,
        "El ayudante deja su cálamo en el vaso. «Cuando terminé el pico del ave y salí del taller, ese trozo de cielo estaba vacío». Tiene tinta negra en las manos."
      ],
      [
        "Fragmento del ave",
        43,
        56,
        "Un ave negra mira hacia un sol rojo. Su pico acaba en dos trazos paralelos, tan próximos que de lejos parecen uno."
      ],
      [
        "Fragmento de la derecha",
        89,
        84,
        "Un animal rojo corre hacia el borde. «Otra escriba me contó que el aprendiz usaba este rojo. Yo nunca lo vi pintar», añade el ayudante."
      ],
      [
        "Estantes del archivo",
        77,
        23,
        "La escriba espera junto al estante superior. Solo acepta testimonios directos para la primera hoja del acta."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Declarar ante la escriba",
        "puzzle": {
          "type": "talk",
          "q": "La escriba admite solo lo que el ayudante vio o hizo. ¿Qué frase puede firmar de primera mano?",
          "options": [
            "El aprendiz dibujó el sol.",
            "Cuando salí del taller tras dibujar el pico, aún no había sol sobre el ave.",
            "Una sola persona pintó el sol y el animal rojo."
          ],
          "answer": [
            1
          ],
          "replies": [
            "«¿Lo vio trabajar o se lo contaron?»",
            "«Eso sí lo puede firmar. Que señale su trazo».",
            "«Compartir el pigmento no prueba que compartan autor»."
          ]
        },
        "result": "La escriba te pide que tomes del vaso la herramienta del ayudante.",
        "hint": "Escucha al ayudante junto a los cálamos y en la pieza derecha. Regresa a los estantes y declara solo lo que presenció."
      },
      {
        "at": 0,
        "verb": "Escoger el cálamo",
        "get": "Cálamo del ayudante",
        "result": "La punta está partida en dos. Su dueño asegura que deja una línea doble hasta en los dibujos más finos.",
        "hint": "Busca la herramienta en el vaso a la izquierda de la mesa."
      },
      {
        "at": 1,
        "verb": "Comparar el trazo",
        "use": "Cálamo del ayudante",
        "result": "Sin tocar la pieza, alineas la punta doble con los trazos del pico. El ancho coincide. La escriba recoge el acta y te pide que vuelvas la pieza.",
        "hint": "Selecciona el cálamo y acércalo al fragmento del ave."
      }
    ],
    "end": "En el reverso, justo detrás del pico, empieza una pregunta del juicio. La escriba reconoce la letra y se niega a leerla en voz alta.",
    "name": "El juicio de los fragmentos",
    "art": "/mundo-44.webp"
  },
  {
    "id": 45,
    "intro": "Han cerrado la Galería de las Voces. Un guardián se ha quedado a oscuras en el patio del otro extremo. Dale la señal convenida desde el umbral y escucha su respuesta.",
    "spots": [
      [
        "Disco colgante",
        24,
        65,
        "La pátina está gastada en el centro y en el borde. En el centro suena grave. Cerca del borde, agudo."
      ],
      [
        "Soporte de madera",
        24,
        16,
        "Del soporte cuelga un percutor envuelto en tela. En la madera se lee «Tres golpes. Espera el eco antes de acercar el oído»."
      ],
      [
        "Primera franja de luz",
        52,
        80,
        "Una nota, en la primera franja de luz, dice «La señal empieza y termina en la misma nota. La más aguda suena una sola vez»."
      ],
      [
        "Puerta del fondo",
        69,
        49,
        "La galería está cerrada al paso. Desde aquí oyes pasos al otro lado de la puerta del fondo. Se detienen en cuanto te mueves."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Descolgar el percutor",
        "get": "Percutor de madera",
        "result": "El extremo de la tela está anudado al mango. Puedes probar el recorrido sin hacer sonar el disco.",
        "hint": "Fíjate en el soporte del que cuelga el disco."
      },
      {
        "at": 0,
        "verb": "Ensayar sin hacer ruido",
        "use": "Percutor de madera",
        "result": "Practicas los gestos con el percutor cubierto. Después retiras la tela y dejas el mango sujeto al cordel del disco. Una franja de luz ilumina una nota en el suelo.",
        "hint": "Selecciona el percutor y comprueba dónde golpear el disco."
      },
      {
        "at": 0,
        "verb": "Tocar la señal",
        "puzzle": {
          "type": "order",
          "q": "Hay tres golpes y una espera. El centro da la nota grave y el borde, la aguda. Ordena los gestos según la nota del suelo y la inscripción del soporte.",
          "options": [
            "Golpear el borde",
            "Esperar el eco",
            "Golpear el centro de nuevo",
            "Golpear el centro por primera vez"
          ],
          "answer": [
            3,
            0,
            2,
            1
          ]
        },
        "result": "Pasado el eco llega un único golpe, breve y seco, desde la puerta del fondo. Es la contraseña del guardián.",
        "hint": "Si solo hay un agudo y la primera y la última nota son iguales, ¿dónde va el agudo? Vuelve al disco para probar tu señal."
      },
      {
        "at": 3,
        "verb": "Escuchar la respuesta",
        "result": "Reconoces la voz del guardián al otro lado de la puerta. Te llama por tu nombre y te pide que no vuelvas a tocar el disco.",
        "hint": "Examina la puerta del fondo para oír lo que llega desde el otro lado."
      }
    ],
    "end": "Dejas el percutor en el suelo. Mucho después de apagarse el eco, los tres golpes suenan otra vez. Ahora salen de la pared que da a los patios de servicio.",
    "name": "La galería que contesta",
    "art": "/mundo-45.webp"
  },
  {
    "id": 46,
    "intro": "El carpintero ha corrido al puerto. La maqueta de la barca de Neryt se inclina cada vez más sobre el banco basculante. Sujeta la proa y nivela el banco antes de que caiga.",
    "spots": [
      [
        "Proa curva",
        16,
        70,
        "Una argolla permite amarrar la maqueta al banco. La proa queda en el aire y resbala cada vez que el banco se inclina."
      ],
      [
        "Tablas centrales",
        52,
        49,
        "Cada listón lleva grabado su peso. En el gancho opuesto a la proa cuelga un saco de trece unidades. No puedes retirarlo sin soltar el banco."
      ],
      [
        "Madeja de cuerda",
        85,
        84,
        "Un cabo corto sobresale de la madeja grande. Conserva un nudo en cada extremo."
      ],
      [
        "Banco del fondo",
        84,
        26,
        "Con la maqueta centrada y los dos ganchos vacíos, el banco queda horizontal. Los ganchos están a igual distancia del eje. Si igualas sus cargas, la proa bajará hasta el apoyo."
      ]
    ],
    "steps": [
      {
        "at": 2,
        "verb": "Sacar el cabo corto",
        "get": "Cabo con dos nudos",
        "result": "El cabo cabe en la argolla de proa. Asegúralo al banco con algo de holgura para que la maqueta pueda bajar hasta su apoyo.",
        "hint": "En la esquina inferior derecha hay una madeja grande. Examínala."
      },
      {
        "at": 0,
        "verb": "Asegurar la proa",
        "use": "Cabo con dos nudos",
        "result": "El cabo evita que la maqueta resbale. El gancho bajo la proa sigue en el aire. Comprueba los brazos del banco del fondo y escoge los listones para nivelarlo.",
        "hint": "Selecciona el cabo y ve a la pieza curva de la izquierda."
      },
      {
        "at": 1,
        "verb": "Nivelar el banco",
        "puzzle": {
          "type": "balance",
          "q": "El saco pesa trece unidades. Cuelga listones enteros del gancho de la proa. Los dos ganchos están a la misma distancia del eje. ¿Qué combinación nivela el banco?",
          "options": [
            "Cedro",
            "Acacia",
            "Palmera",
            "Sicómoro"
          ],
          "weights": [
            2,
            4,
            8,
            7
          ],
          "target": 13
        },
        "result": "La proa se posa en su apoyo. Al levantarse el extremo opuesto del banco, aparece el tirador de un cajón.",
        "hint": "Examina el banco del fondo. Vuelve a las tablas y busca una combinación de tres pesos."
      },
      {
        "at": 3,
        "verb": "Deslizar el cajón",
        "result": "Dentro encuentras un calco de la cubierta, envuelto en tela. La veta de las tablas coincide con la maqueta. En el calco hay pintado medio sol.",
        "hint": "Ve al banco del fondo ahora que las tablas han bajado."
      }
    ],
    "end": "El carpintero regresa sin aliento. Mira el calco desde el otro extremo del banco. «Dale la vuelta. ¿Aún dirías que eso es un sol?»",
    "name": "La barca del sol partido",
    "art": "/mundo-46.webp"
  },
  {
    "id": 47,
    "intro": "La portadora de la lámpara quiere guardar el perfil de Neryt antes de que se agote el aceite. Averigua qué dibujos antiguos sirven para comparar el contorno del tocado.",
    "spots": [
      [
        "Corona",
        24,
        28,
        "Si la lámpara se inclina, la punta de la corona puede quedar fuera de la tela. La portadora exige el contorno entero."
      ],
      [
        "Base del busto",
        24,
        86,
        "Un estuche de dibujo guarda una hoja fina de lino. Las marcas del borde encajan en sendas clavijas de la pared. Así todas las copias quedan a la misma distancia del busto."
      ],
      [
        "Lámpara",
        46,
        84,
        "La lámpara encaja en un soporte fijo. La mecha está a tres marcas de altura. «Compara solo las tomas hechas desde aquí y a esta altura. El color de la tinta me da igual»."
      ],
      [
        "Sombra del perfil",
        82,
        38,
        "La nariz de la sombra apunta hacia la derecha. Un dibujo que mire al otro lado se habrá calcado del revés."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Abrir el estuche",
        "get": "Lámina de lino",
        "result": "La tela deja pasar la luz. Basta sujetarla sobre la sombra sin cambiar de sitio la lámpara.",
        "hint": "Busca en la base de la estatua algo con lo que copiar el contorno."
      },
      {
        "at": 3,
        "verb": "Calcar el perfil",
        "use": "Lámina de lino",
        "result": "La portadora fija la tela en las clavijas. Tu copia mira a la derecha y recoge la corona entera. Junto a la lámpara esperan los dibujos antiguos.",
        "hint": "Lleva la lámina de lino al perfil que se proyecta en la pared."
      },
      {
        "at": 2,
        "verb": "Comparar las tomas",
        "puzzle": {
          "type": "pick",
          "q": "Todas las tomas usaron el mismo soporte. Elige los perfiles completos que coincidan con el tuyo en orientación y en altura de la llama.",
          "options": [
            "A · Derecha, corona entera, altura 3",
            "B · Derecha, corona cortada, altura 3",
            "C · Izquierda, corona entera, altura 3",
            "D · Derecha, corona entera, altura 2",
            "E · Tinta roja, altura 3, corona entera, nariz hacia la derecha"
          ],
          "answer": [
            0,
            4
          ]
        },
        "result": "Superpones las dos tomas antiguas. Coinciden. Al añadir tu calco aparece un pequeño saliente en el mismo borde de la corona.",
        "hint": "Regresa a la lámpara. Cuenta tres marcas de altura y descarta los dibujos invertidos o incompletos."
      },
      {
        "at": 0,
        "verb": "Seguir el borde",
        "result": "En el lugar del saliente descubres una pequeña reparación en relieve. El ocre del borde está todavía húmedo.",
        "hint": "Compara el extremo superior de la corona con la línea del dibujo."
      }
    ],
    "end": "La portadora baja la lámpara para ver mejor el ocre. En la pared, junto al perfil de Neryt, acaba de aparecer una mano.",
    "name": "La sombra que dejó la reina",
    "art": "/mundo-47.webp"
  },
  {
    "id": 48,
    "intro": "Los tres custodios de Yaru esperan ante el santuario. Para abrir las cajas de la mesa tienen que reunirse donde caiga la primera luz del día. El rayo se pierde en la arena. Guíalo hasta la marca de reunión.",
    "spots": [
      [
        "Cuenco izquierdo",
        21,
        65,
        "Hay una lámina bruñida apoyada en el borde. Una cara brilla como el oro y la otra está ennegrecida."
      ],
      [
        "Centro del disco",
        50,
        36,
        "El orificio del disco deja pasar un rayo muy fino. Su destino es una marca circular frente a la mesa. Apenas ilumina el suelo a tus pies."
      ],
      [
        "Haz sobre el suelo",
        50,
        90,
        "El suelo lleva una red de canales con espejos en los cruces. Varias celdas están cegadas por arena. Las celdas libres permiten girar el haz o dejarlo seguir recto."
      ],
      [
        "Cuenco derecho",
        79,
        65,
        "Al final del canal un soporte vacío apunta a la marca de reunión. La ranura admite una lámina del tamaño de una mano."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Seguir el rayo",
        "result": "El rayo llega al primer canal. Los custodios te marcan en el plano la entrada S y el soporte final F.",
        "hint": "Busca el origen de la luz en el centro del disco dorado."
      },
      {
        "at": 2,
        "verb": "Orientar los espejos",
        "puzzle": {
          "type": "route",
          "q": "Conduce el haz de S a F por los canales despejados. En cada cruce puedes dejarlo seguir de frente o desviarlo en ángulo recto. Las casillas rayadas tienen arena.",
          "grid": [
            "S#...",
            "...#.",
            ".##..",
            ".#..#",
            "..#.F"
          ]
        },
        "result": "La luz alcanza el soporte, pero atraviesa la ranura vacía. Hace falta la lámina que guarda el cuenco opuesto.",
        "hint": "Ve al haz sobre el suelo. Baja una casilla y busca un paso hacia la fila superior."
      },
      {
        "at": 0,
        "verb": "Tomar la lámina",
        "get": "Espejo de metal",
        "result": "El soporte solo admite la lámina en una posición. La cara bruñida debe recoger el rayo que llega por el último canal y dirigirlo hacia la marca de reunión.",
        "hint": "Mira en el cuenco izquierdo, al otro lado de la sala."
      },
      {
        "at": 3,
        "verb": "Devolver la luz",
        "use": "Espejo de metal",
        "result": "El círculo se ilumina. Cada custodio coloca su anilla en la marca. Se oyen tres chasquidos y las tapas de las cajas se levantan.",
        "hint": "Selecciona el espejo de metal y encájalo en el soporte del cuenco derecho."
      }
    ],
    "end": "Dentro de cada caja hay una pieza del disco. La custodia de mayor edad señala dos láminas perforadas y te cede su banco. «Ahora prueba a mirar desde aquí».",
    "name": "Cuando despierte el disco",
    "art": "/mundo-48.webp"
  }
];
