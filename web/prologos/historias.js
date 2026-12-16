globalThis.Prologos=[
  {
    "id": 1,
    "intro": "En el dorso de la foto de Ada hay una frase escrita a lápiz. «Si vuelves cuando llueva, llama como antes». Averigua cómo avisar a la casa.",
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
        "El relieve tiene un corte muy fino a la altura de los ojos. Desde aquí se ven las ventanas de la finca."
      ],
      [
        "Puerta iluminada",
        61,
        61,
        "La aldaba tiene tres ruedas con puntos en lugar de cifras. La madera conserva marcas de manos pequeñas."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Desplegar la tira",
        "get": "Visor de cobre",
        "result": "El cobre está perforado como una película de fotos. Una lengüeta señala el ojo del otro animal.",
        "hint": "Mira qué guarda en la boca el animal de la izquierda."
      },
      {
        "at": 1,
        "verb": "Mirar por las perforaciones",
        "use": "Visor de cobre",
        "result": "Encaja. Ahora ves los destellos que la hiedra ocultaba. Anotas los de cada planta para ajustar la aldaba.",
        "hint": "Selecciona el visor y encájalo en el pilar derecho."
      },
      {
        "at": 2,
        "verb": "Preparar la llamada",
        "puzzle": {
          "type": "dial",
          "q": "Un destello equivale a un punto. Ves dos en el desván, uno más en el salón que en el desván y la mitad que en el desván en el sótano. Ajusta cada rueda.",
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
        "result": "La aldaba da cinco golpes y luego uno más, muy débil. Alguien descorre el cerrojo.",
        "hint": "Busca la aldaba en la puerta. Calcula cada grupo de destellos a partir de los dos del desván."
      }
    ],
    "end": "Por la rendija sale un avión de papel. Al abrirlo reconoces tu letra de cuando aprendías a escribir. «Ada, te toca esconderte».",
    "name": "El secreto de los dos mundos",
    "art": "/mansion-room-1.webp"
  },
  {
    "id": 2,
    "intro": "Es tu primera noche de guardia. La recepcionista se ha marchado a toda prisa y te ha dejado cuatro recados sin archivar. Recupera el orden en que llegaron antes de que suene el teléfono.",
    "spots": [
      [
        "Timbre de latón",
        51,
        44,
        "El timbre lleva una bandeja giratoria. En el borde quedan cuatro pestañas sin ordenar."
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
        "En el bolsillo de la butaca hay una funda de turno. Solo se abre al introducir el resguardo de guardia."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Sacar el resguardo",
        "get": "Resguardo de guardia",
        "result": "La cartulina tiene una muesca con forma de lámpara y un número de asiento.",
        "hint": "Examina la esquina de papel que asoma por la llave izquierda."
      },
      {
        "at": 2,
        "verb": "Cotejar el turno",
        "use": "Resguardo de guardia",
        "result": "La funda se abre. La recepcionista guardaba aquí el orden de los avisos que van debajo del timbre.",
        "hint": "Lleva el resguardo a la butaca del fondo, a la izquierda."
      },
      {
        "at": 0,
        "verb": "Archivar los recados",
        "puzzle": {
          "type": "order",
          "q": "Del aviso más antiguo al más reciente. El taxi se pidió justo antes que el desayuno. La plancha se pidió después del desayuno. El periódico llegó entre el desayuno y la plancha.",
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
        "result": "Las pestañas bajan de golpe. En el hueco queda un quinto recado, en blanco, con una marca de presión.",
        "hint": "En la bandeja del timbre, trata el taxi y el desayuno como una pareja inseparable."
      },
      {
        "at": 2,
        "verb": "Leer a contraluz",
        "result": "Con la luz de la lámpara, las hendiduras de la cartulina se convierten en letras.",
        "hint": "Busca la luz junto a la butaca para leer las marcas."
      }
    ],
    "end": "«Si llama Candela, pregúntale por la canción». En ese momento, del teléfono de recepción sale un tarareo.",
    "name": "Hotel Medianoche",
    "art": "/valdemar-art-02.webp"
  },
  {
    "id": 3,
    "intro": "Al caer el sol se despega una esquina de la carta. Dentro del pliegue hay un mensaje para quien sepa terminar una vieja frase de despedida. Averigua si tu compañero de viaje la conoce.",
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
        "Sobre la solapa han cosido dos papeles finísimos. El de arriba se ha soltado."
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
        "verb": "Traslucir las puntadas",
        "use": "Papel de seda",
        "result": "Las puntadas dibujan un pentagrama. La primera estrofa está completa. Para la segunda, tendrás que pedirle ayuda al pasajero.",
        "hint": "Selecciona el papel y llévalo al sol de la ventanilla."
      },
      {
        "at": 0,
        "verb": "Empezar la canción",
        "puzzle": {
          "type": "talk",
          "q": "El viajero recuerda la regla de su padre. «Empezaba con un lugar, terminaba con una hora y jamás decía adiós». ¿Qué verso de la hoja le cantas?",
          "options": [
            "A las siete en la estación.",
            "En el andén, adiós a las siete.",
            "Bajo el puente, a las siete."
          ],
          "answer": [
            2
          ],
          "replies": [
            "«La hora venía después. Eso lo recuerdo».",
            "«Esa palabra estaba prohibida en casa».",
            "«Y en la vuelta, a las nueve». Se le quiebra la voz."
          ]
        },
        "result": "El viajero completa el verso sin mirar la carta. Luego pide ver las puntadas.",
        "hint": "Habla con el pasajero de la izquierda. Comprueba el comienzo y la última palabra de cada verso."
      }
    ],
    "end": "«Mi padre cosía fatal. Mira, aquí se le enredó el hilo». Justo donde señala hay un nudo diminuto.",
    "name": "Cita en otra vida",
    "art": "/valdemar-art-03.webp"
  },
  {
    "id": 4,
    "intro": "Han quedado unos segundos de silencio antes del boletín. Una oyente ha pedido escuchar el sonido de su calle a esa hora. Recupera la grabación de ambiente y dale paso.",
    "spots": [
      [
        "Micrófono",
        82,
        29,
        "Un papel pegado al pie dice «Hoy presenta la calle». La luz de directo sigue apagada."
      ],
      [
        "Monitor de onda",
        24,
        50,
        "La cinta de ambiente está en pausa. Hay que devolver el cursor al comienzo de la toma."
      ],
      [
        "Mesa de mezclas",
        49,
        86,
        "Falta el mando del canal exterior. La guía metálica tiene impresa una pequeña luna."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Rebobinar la cinta",
        "puzzle": {
          "type": "balance",
          "q": "Has pasado el inicio del ambiente por 14 segundos. Cada tecla hace retroceder un tramo y solo se puede pulsar una vez. ¿Cuáles te devuelven al inicio exacto?",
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
        "result": "En la base del mando brilla un cuarto creciente. Es la pieza del canal exterior.",
        "hint": "Mira dónde se sujeta el micrófono."
      },
      {
        "at": 2,
        "verb": "Abrir el canal exterior",
        "use": "Mando de la luna",
        "result": "La grabación sale al aire. Un carrito traquetea sobre los adoquines y una niña canta los números de las casas.",
        "hint": "Selecciona el mando y colócalo en la mesa de mezclas."
      },
      {
        "at": 0,
        "verb": "Dar paso a la oyente",
        "result": "Abres el micro para saludarla. La mujer contesta cantando el número siguiente.",
        "hint": "Vuelve al micrófono cuando la calle esté en antena."
      }
    ],
    "end": "«Soy la niña», te dice. Quieres contarle cuándo grabasteis la cinta, pero al otro lado del teléfono sigues oyendo el carrito.",
    "name": "Frecuencia 23:17",
    "art": "/valdemar-art-04.webp"
  },
  {
    "id": 5,
    "intro": "Antes de que se reúna el consejo, Mara quiere que oigas una vieja bocina desde la cubierta del ferry. Para encontrar el punto exacto, te ha dejado dos señales en la costa.",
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
        "Una bocina de niebla en desuso mira hacia la bahía. Mara está a su lado esperando tu señal."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Descolgar la carta",
        "get": "Calco del litoral",
        "result": "La costa está trazada en papel transparente. Mara ha señalado el lugar donde su padre oía la bocina dos veces.",
        "hint": "Busca la caseta que hay bajo la luz de la izquierda."
      },
      {
        "at": 1,
        "verb": "Superponer las costas",
        "use": "Calco del litoral",
        "result": "El calco coincide con el cristal de la mesa. Las manchas oscuras son bajos que cortan el paso.",
        "hint": "Lleva el calco a la mesa del ferry."
      },
      {
        "at": 1,
        "verb": "Marcar el recorrido",
        "puzzle": {
          "type": "route",
          "q": "Traza en la carta un recorrido desde el ferry hasta la marca de Mara. Evita los bajos y avanza solo entre casillas que compartan un lado.",
          "grid": [
            "S.#..",
            "#.#.#",
            "#...#",
            "###.#",
            "...F#"
          ]
        },
        "result": "El patrón reconoce el punto donde las dos paredes del acantilado se enfrentan. Mara levanta el brazo junto a la luz roja.",
        "hint": "Vuelve al ferry. Para bordear el primer bajo, desciende por la segunda columna."
      },
      {
        "at": 2,
        "verb": "Hacer una seña a Mara",
        "result": "Suena la bocina. Un segundo después, el acantilado devuelve una copia casi perfecta.",
        "hint": "Busca a Mara en la torre de la derecha."
      }
    ],
    "end": "Cuando ya os alejáis llega una tercera nota, más grave y sostenida. Mara te enseña por videollamada las dos manos vacías.",
    "name": "El Consejo de la Isla",
    "art": "/valdemar-art-05.webp"
  },
  {
    "id": 6,
    "intro": "Amalia te pide un favor antes de la subasta. Alguien le ha devuelto dos fichas del guardarropa entre las de puja. Sepáralas sin gastar ni una sola de las buenas.",
    "spots": [
      [
        "Reloj de bolsillo",
        26,
        49,
        "El interior de la tapa es un espejo cóncavo. Si acercas mucho las fichas podrás ver sus cantos ampliados."
      ],
      [
        "Tres fichas",
        49,
        79,
        "Los tres anversos parecen iguales. En los cantos hay unos dibujos tan pequeños como granos de arena."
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
        "El botón descansa sobre una gamuza negra. Debajo asoma el extremo de una pinza de madera."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Recoger la pinza",
        "get": "Pinza de madera",
        "result": "Con la pinza puedes sostener las fichas de canto junto al espejo del reloj sin tocar el metal.",
        "hint": "Mira debajo de la gamuza del botón azul."
      },
      {
        "at": 0,
        "verb": "Ampliar los grabados",
        "use": "Pinza de madera",
        "result": "En la tapa distingues los dibujos de las tres piezas. Amalia recuerda que el guardarropa cambió de emblema a mitad de temporada.",
        "hint": "Usa la pinza junto al reloj de bolsillo."
      },
      {
        "at": 1,
        "verb": "Apartar los resguardos",
        "puzzle": {
          "type": "pick",
          "q": "El guardarropa marcaba una percha o un paraguas, siempre dentro de un círculo cerrado. Elige las dos fichas que cumplen la norma completa.",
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
        "result": "La pieza que queda en el centro tiene el peso justo. La encargada te llama desde el martillo.",
        "hint": "Vuelve a las tres fichas. El borde del emblema importa tanto como el dibujo."
      },
      {
        "at": 2,
        "verb": "Pedir el cambio",
        "result": "La encargada te devuelve dos fichas legítimas y un abrigo que nadie había reclamado.",
        "hint": "Pide los repuestos en la mesa del martillo."
      }
    ],
    "end": "Amalia retira una pelusa de la solapa. «Le cosí yo ese bolsillo». Mete la mano dentro y te pide que esperes antes de pujar.",
    "name": "La subasta de los objetos perdidos",
    "art": "/valdemar-subasta-lotes.webp"
  },
  {
    "id": 7,
    "intro": "Antes de abrir la caja del periódico, la fotógrafa te pide que rescates una prueba de luz del tendedero. Hay cuatro copias de una misma ola. Solo sirve la última.",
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
        "Los positivos se han pegado de dos en dos. Sus márgenes tienen números de exposición y unas flechas diminutas."
      ],
      [
        "Tira de negativos",
        52,
        57,
        "La fotógrafa ha marcado los bordes de la tira por orden de disparo. Sostiene el último extremo entre los dedos."
      ],
      [
        "Cubeta",
        50,
        91,
        "La cubeta tiene una bandeja de escurrido. La fotógrafa pide que dejes la última prueba a secar aquí."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Desenganchar la regla",
        "get": "Regla de cartón",
        "result": "El canto es delgado y redondeado. Puedes deslizarlo entre los papeles húmedos sin arañar la imagen.",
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
          "q": "Ordena las copias del primer disparo al último. La espuma aparece justo antes que la gaviota. La boya aparece antes que la espuma. El remo aparece después de la gaviota.",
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
        "result": "La última copia aún gotea. La fotógrafa te señala la bandeja de escurrido.",
        "hint": "En la tira, mantén juntas la espuma y la gaviota. Luego mira qué tiene que precederlas."
      },
      {
        "at": 3,
        "verb": "Escurrir la última prueba",
        "result": "La imagen se alisa en la bandeja. Al perder el brillo del agua, se ve un detalle bajo el remo.",
        "hint": "Busca la cubeta de la parte inferior."
      }
    ],
    "end": "Bajo el remo flota una cámara con la correa rota. La fotógrafa se queda mirando la suya. «¿Quién más estaba haciendo fotos aquel día?»",
    "name": "El negativo número 13",
    "art": "/valdemar-art-07.webp"
  },
  {
    "id": 8,
    "intro": "El jardinero ha encontrado una camelia recién cortada sobre un banco empapado. Está seca hasta el último pétalo. Averigua por dónde la han traído sin que la alcance la lluvia.",
    "spots": [
      [
        "Camelia",
        31,
        66,
        "Una hebra de lana sujeta al tallo un papel doblado. En una esquina pone «Para cuando llueva»."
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
        "result": "Los puntos azules encajan sobre las placas rotas. Levantas la vista hacia la cubierta.",
        "hint": "Coloca el croquis sobre el plano entre los helechos."
      },
      {
        "at": 1,
        "verb": "Seguir el camino cubierto",
        "puzzle": {
          "type": "route",
          "q": "Lleva la flor desde la entrada hasta el banco del fondo pasando bajo los cristales enteros. Las casillas bloqueadas tienen goteras. Avanza por los lados.",
          "grid": [
            "S#..F",
            "...##",
            "##..#",
            "...##",
            ".###."
          ]
        },
        "result": "El único tramo cubierto desemboca delante del banco del fondo. La lluvia apenas roza el respaldo.",
        "hint": "Mira la cubierta de cristal. Baja primero y vuelve a subir en cuanto hayas pasado la primera gotera."
      },
      {
        "at": 2,
        "verb": "Descifrar el respaldo",
        "result": "Repasas con el dedo unas letras talladas. Bajo la capa de barniz hay una segunda línea.",
        "hint": "Examina el banco más alejado de la camelia."
      }
    ],
    "end": "La primera línea dice «Si llueve, espera aquí». La segunda, de otra mano, pregunta «¿Hasta cuándo?».",
    "name": "El jardín de las promesas",
    "art": "/valdemar-jardin-camelia.webp"
  },
  {
    "id": 9,
    "intro": "Lucía y Mara piden que les devuelvas el dibujo que su madre escondía de niñas. Cada tarde la luz de la ventana señalaba un ladrillo. Hoy los postigos están torcidos.",
    "spots": [
      [
        "Postigos",
        6,
        32,
        "Tres cordones regulan las lamas. Cada nudo que subes deja pasar una franja más de luz."
      ],
      [
        "Puerta tapiada",
        51,
        49,
        "Algunos ladrillos son más pálidos que los demás. Solo uno lleva una estrella diminuta grabada en el canto."
      ],
      [
        "Planos",
        83,
        57,
        "Alguien ha pegado encima de las cotas un papel escrito a mano. Al intentar levantarlo, el borde se deshace."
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
        "result": "Al mirar el papel del caballete a través de la lente puedes distinguir la letra sin despegarlo.",
        "hint": "Mira entre las flores del jarrón."
      },
      {
        "at": 2,
        "verb": "Examinar las anotaciones",
        "use": "Lupa de costura",
        "result": "La madre anotó cuántos nudos soltaba en cada cordón. Hay que volver a tensarlos con la misma medida.",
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
        "result": "Una franja de luz se detiene justo en la estrella grabada sobre la pared.",
        "hint": "Mira la ventana. Prueba los posibles valores pares del cordón central y comprueba la suma."
      },
      {
        "at": 1,
        "verb": "Tocar la estrella",
        "result": "Cede un pequeño cajetín del tamaño de una postal. Dentro queda un dibujo a dos colores.",
        "hint": "Busca el ladrillo iluminado de la puerta tapiada."
      }
    ],
    "end": "La casa está dibujada en azul. En rojo, una línea une dos manos a través de la pared. Una de las hermanas murmura «Así nos dábamos las buenas noches».",
    "name": "La casa de las dos herencias",
    "art": "/valdemar-art-09.webp"
  },
  {
    "id": 10,
    "intro": "Un camarero lleva dos copas de vino a las sillas vacías. La novia le había dado una instrucción muy concreta para el brindis. Recupera sus palabras antes de que suene la música.",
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
        "La invitación está cerrada. Por debajo asoma el extremo de una cinta verde, como la del delantal del camarero."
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
        "El camarero te mira por encima de la copa. «Dime la frase tal y como te la ha dicho y lo haré»."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Leer sus gestos",
        "result": "La novia señala primero el sobre izquierdo y luego la vela. Alza las dos manos para que dejes las invitaciones cerradas.",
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
        "verb": "Envolver el portavelas",
        "use": "Cinta con ventanillas",
        "result": "Dos instrucciones se encienden sobre el mantel. El camarero espera junto a la copa derecha.",
        "hint": "Selecciona la cinta y colócala alrededor de la vela."
      },
      {
        "at": 3,
        "verb": "Transmitir el recado",
        "puzzle": {
          "type": "talk",
          "q": "La luz proyecta «Copas en la mesa hasta que estén los dos. La señal será de ellos». ¿Qué le dices al camarero?",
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
        "result": "El camarero retira las manos de las copas. Una silla se mueve unos centímetros.",
        "hint": "Habla junto a la copa derecha. Comprueba quién decide cuándo empieza el brindis."
      }
    ],
    "end": "Llega un anciano con dos corbatas idénticas. Dobla una sobre el respaldo de la silla de al lado y le hace un guiño a la novia.",
    "name": "El banquete de las sillas vacías",
    "art": "/valdemar-art-10.webp"
  },
  {
    "id": 11,
    "intro": "Antes de la final, Alba y León enseñaban a los niños del club un truco para mirar el tablero desde la grada. Recupera la postal escondida en su último ejercicio.",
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
        "La madera tiene una ranura redonda y una cuadrícula de ensayo de cinco filas y cinco columnas."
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
        "result": "El centro del ejercicio queda en C2. Cuatro puntos de la cuadrícula se iluminan al acercar la pieza clara.",
        "hint": "Selecciona el disco y encájalo en el borde inferior del tablero."
      },
      {
        "at": 1,
        "verb": "Sellar los saltos",
        "puzzle": {
          "type": "pick",
          "q": "Desde C2, marca todos los destinos posibles de un solo salto de caballo. Cambia dos columnas y una fila o bien una columna y dos filas. Las columnas van de A a E y las filas de 1 a 5.",
          "options": [
            "A3",
            "B3",
            "D4",
            "E4"
          ],
          "answer": [
            0,
            2
          ]
        },
        "result": "Los dos sellos componen la silueta de una lámpara. Al mirar hacia arriba distingues una segunda postal.",
        "hint": "Examina la pieza clara. Cuenta cuánto cambia la letra y cuánto cambia el número respecto a C2."
      },
      {
        "at": 3,
        "verb": "Girar la postal",
        "result": "Hay una fotografía tomada desde la última fila de la grada. En la primera fila todos se han puesto de pie.",
        "hint": "Examina la pantalla de la lámpara."
      }
    ],
    "end": "Por encima de las cabezas, una niña sostiene el dibujo de un caballo. Detrás de la foto, con letra de adulto, pone «Hoy nos toca a nosotros».",
    "name": "La partida que nadie ganó",
    "art": "/valdemar-art-11.webp"
  },
  {
    "id": 12,
    "intro": "La oficina va a cerrar. Una fotógrafa afirma que ha depositado una imagen que aún no figura en el libro. Localiza el resguardo para que mañana puedan buscarla.",
    "spots": [
      [
        "Reloj de pared",
        48,
        11,
        "El minutero tiembla con cada golpe del fichero. La archivista anota el turno al oír la campanada de cierre."
      ],
      [
        "Legajos",
        17,
        72,
        "El último paquete lleva el cordel flojo. Hay un talón de entrega atrapado en el nudo."
      ],
      [
        "Libro de entradas",
        46,
        83,
        "Dos primeras páginas se han calcado una sobre otra. Una hoja de carbón separaría las firmas de los números."
      ],
      [
        "Fichero",
        93,
        56,
        "Cada cajón solo se abre cuando el contrapeso compensa exactamente la carga. El cajón de fotografía está al fondo."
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
        "result": "El cajón se abre sin hacer ruido. La carpeta de la fotógrafa remite al último paquete de la mesa.",
        "hint": "Ve al fichero. Resta las seis unidades fijas antes de escoger las pesas."
      },
      {
        "at": 1,
        "verb": "Aflojar el cordel",
        "get": "Talón con papel carbón",
        "result": "La copia conserva tinta en el reverso. El número de entrada se puede recuperar si encaja con la firma del libro.",
        "hint": "Desata el último paquete que descansa a la izquierda del libro."
      },
      {
        "at": 2,
        "verb": "Intercalar el talón",
        "use": "Talón con papel carbón",
        "result": "El número reaparece bajo la firma de la fotógrafa. Falta certificar el turno. La archivista alza la vista al reloj.",
        "hint": "Selecciona el talón y colócalo entre las páginas del libro abierto."
      },
      {
        "at": 0,
        "verb": "Esperar la campanada",
        "result": "El reloj da la hora. La archivista estampa el sello y, al levantarlo, aparece una segunda firma.",
        "hint": "Mira el reloj sobre las estanterías para terminar el registro."
      }
    ],
    "end": "Una de las firmas es de la fotógrafa. La otra es tuya. La archivista te devuelve el talón y pregunta «¿Esta vez te vas a quedar hasta el final?».",
    "name": "La oficina de los finales pendientes",
    "art": "/valdemar-art-12.webp"
  },
  {
    "id": 13,
    "intro": "La barquera te ha guardado un sitio en el velero. Recupera el silbato del muelle para que sepa que sigues en tierra.",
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
        "Junto a las rayas hay una leyenda de llamadas. Las gaviotas han picoteado el papel."
      ],
      [
        "Velero",
        71,
        33,
        "La mujer de cubierta mira a los canales. Un momento más y el viento te dejará sin pasaje."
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
        "result": "Pruébalo solo cuando sepas la llamada. En el mango pone «Ver escala de mareas».",
        "hint": "Selecciona el bichero y vuelve a la nasa."
      },
      {
        "at": 2,
        "verb": "Reconstruir la señal",
        "result": "Ya tienes la llamada de pasajero. Apunta hacia la vela.",
        "hint": "Lee las marcas de la escala. Los dos soplos centrales forman una pareja.",
        "puzzle": {
          "type": "order",
          "q": "La llamada empieza con el soplo más corto y acaba en silencio. Entre ambos van dos soplos seguidos, el largo antes del doble. Ordena la partitura.",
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
        }
      },
      {
        "at": 3,
        "use": "Silbato",
        "verb": "Llamar a la barquera",
        "result": "La mujer se vuelve, recoge vela y atraca. Te deja pasar sin mirar el billete.",
        "hint": "Elige el silbato y toca el velero."
      }
    ],
    "end": "«Hoy eres mi segundo pasajero», dice. En la lista solo figura tu nombre, escrito dos veces con distinta letra.",
    "name": "Las tres bocas del estuario",
    "art": "/mundo-13.webp"
  },
  {
    "id": 14,
    "intro": "La astrónoma ha apagado el reloj de la cúpula. Necesita una fotografía del primer claro antes de que las nubes cubran el valle.",
    "spots": [
      [
        "Ventana iluminada",
        7,
        78,
        "La astrónoma prepara las placas al otro lado. El cristal está empañado a la altura de su frente."
      ],
      [
        "Abertura de la cúpula",
        33,
        26,
        "Por el hueco asoma la caja de un disparador. Dentro se ve una cinta con tres agujeros."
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
        "verb": "Pedir una placa de prueba",
        "get": "Filtro azul",
        "result": "«La placa ya está en la cámara. Te falta esto». La astrónoma desliza un disco por debajo del marco.",
        "hint": "Busca a la astrónoma tras la ventana encendida."
      },
      {
        "at": 2,
        "verb": "Encajar el filtro",
        "use": "Filtro azul",
        "result": "El claro se recorta entre dos franjas oscuras. El reflejo dibuja tres barras en el cristal. La caja de la cúpula usa el mismo dibujo.",
        "hint": "Lleva el filtro al extremo estrecho del telescopio."
      },
      {
        "at": 1,
        "verb": "Programar el disparador",
        "result": "Los agujeros se alinean. Solo falta hacer avanzar la cinta desde la montura.",
        "hint": "Abre la caja de la cúpula. Calcula la barra del centro antes de la derecha.",
        "puzzle": {
          "type": "dial",
          "q": "Copia el patrón de luz del cristal. La barra izquierda ocupa dos divisiones. La central ocupa el doble y la derecha una menos que la central.",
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
    "end": "El cielo sale nítido. En primer plano se distingue la sombra de otro telescopio justo donde termina el precipicio.",
    "name": "El observatorio que perdió el norte",
    "art": "/mundo-14.webp"
  },
  {
    "id": 15,
    "intro": "En la fiesta de las Terrazas de Musgo, la primera invitación siempre viaja por el agua. Ayuda a Inés a hacerla llegar hasta la salida del jardín.",
    "spots": [
      [
        "Flores rosas",
        94,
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
        "result": "El agua llega a la rampa sin formar remolinos. Inés señala las flores rosas que guardan su invitación.",
        "hint": "Empieza por el torno. Busca un paso entre las rocas sin saltar en diagonal.",
        "puzzle": {
          "type": "route",
          "q": "Guía el agua desde la toma hasta la red del jardín. Los bloques de piedra la desvían. Solo pasa entre casillas que comparten un lado.",
          "grid": [
            "S.#..",
            "#.#.#",
            "#...#",
            "###.#",
            "....F"
          ]
        }
      },
      {
        "at": 0,
        "get": "Barquita de Inés",
        "verb": "Desatar la barquita",
        "result": "Dentro hay una entrada de papel encerado. El nombre del invitado sigue en blanco. La rampa espera junto al salto superior.",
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
        "result": "Inés abre la entrada. El agua ha oscurecido unas letras que parecían invisibles.",
        "hint": "Mira el agua que sale al pie de la compuerta."
      }
    ],
    "end": "La invitación va dirigida a «Quien cuida el jardín de noche». Inés deja de sonreír. Ella tiene la única llave.",
    "name": "El jardín de las lluvias prestadas",
    "art": "/mundo-15.webp"
  },
  {
    "id": 16,
    "intro": "El mozo de Pizarra se ha quedado sin voz. Desde el andén, averigua a quién debes entregar el parte de niebla antes de que salga el tren.",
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
        "Tres placas nombran los puestos de guardia. Al lado de cada nombre hay un dibujo de su insignia."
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
        "El reflejo del faro convierte la niebla en una pantalla. Una señal de mano se vería desde el mirador."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Leer la pizarrita",
        "get": "Parte de niebla",
        "result": "«Busca al relevo del túnel. Su insignia está en la entrada». El mozo te deja el papel.",
        "hint": "Busca al mozo junto al murete del mirador."
      },
      {
        "at": 1,
        "verb": "Cotejar las insignias",
        "result": "El relevo lleva dos lunas bordadas. Ahora puedes llamarlo por su puesto.",
        "hint": "Mira las placas de la boca del túnel y distingue el puesto saliente del entrante.",
        "puzzle": {
          "type": "talk",
          "q": "La maquinista pregunta a quién llamas. En las placas se lee «Una luna, guardia saliente. Dos lunas, relevo del túnel. Sol, relevo del valle». ¿Qué le dices?",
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
        }
      },
      {
        "at": 2,
        "use": "Parte de niebla",
        "verb": "Entregar el parte a Julián",
        "result": "Julián firma el recibo y te recuerda la costumbre del puesto. «Hazle una sombra al mozo cuando esté entregado».",
        "hint": "Selecciona el parte y acércalo a la ventanilla iluminada."
      },
      {
        "at": 3,
        "verb": "Saludar a contraluz",
        "result": "Levantas la mano desde el andén. El mozo contesta escribiendo algo en la pizarrita.",
        "hint": "Elige la luz del faro para que tu saludo se distinga entre la niebla."
      }
    ],
    "end": "«¿Julián?». El mozo borra el nombre con la manga. «Pero si acaba de salir de aquí en el tren de vuelta».",
    "name": "El tren bajo la montaña",
    "art": "/mundo-16.webp"
  },
  {
    "id": 17,
    "intro": "Una aprendiz dibujó al pie del arco una puerta del tamaño de una carta. Consigue que vuelva a verse antes de que la sombra cambie de sitio.",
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
        "Un rectángulo de papel está sujeto al pie de esta columna. Tiene una pestaña en forma de sol."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Leer la regla del gremio",
        "result": "Las dos señales válidas acotan el dibujo en la sombra. Necesitas un carboncillo del estuche del pilar izquierdo.",
        "hint": "Fíjate en el sol de piedra. Hay dos condiciones que cada marca debe cumplir.",
        "puzzle": {
          "type": "pick",
          "q": "La aprendiz dejó su firma en dos piedras. Sus marcas están hundidas y todas tienen un número impar de puntas. Elige ambas.",
          "options": [
            "Tres puntas en relieve",
            "Cinco puntas hundidas",
            "Cuatro puntas hundidas",
            "Tres puntas hundidas"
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
        "result": "El palo tiene un lado aplanado por el uso. Una tira de papel cubre la piedra entre ambas firmas.",
        "hint": "Abre el estuche que hay en el pilar de la izquierda."
      },
      {
        "at": 2,
        "use": "Carboncillo",
        "verb": "Sacar un calco y devolver el carbón",
        "get": "Calco de la puerta",
        "result": "Aparece una puerta con una muesca en forma de sol. Encaja con la pestaña de la jamba derecha.",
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
    "end": "«A mi hermana le debo una casa. De momento le he hecho la puerta». Al dorso hay una dirección en mitad de la cantera.",
    "name": "La puerta de las cien sombras",
    "art": "/mundo-17.webp"
  },
  {
    "id": 18,
    "intro": "El mercader te ofrece su puesto durante un minuto. Si despachas el pedido de la primera clienta, te dejará examinar la caja que nadie quiere comprar.",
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
        "Una clienta ha depositado aquí una bolsa de sal. El platillo se inclina bajo el peso."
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
        "result": "La clienta pagó por once unidades de sal, bolsa incluida. Prepara las pesas de la mesa.",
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
        "result": "Los platos se nivelan y la aguja marca el papel. La clienta ya está en la entrada.",
        "hint": "Coloca las pesas en el plato de la izquierda."
      },
      {
        "at": 3,
        "use": "Recibo sellado",
        "verb": "Entregar el recibo",
        "result": "La clienta recoge la sal y paga con una moneda partida. El mercader cumple su palabra.",
        "hint": "Lleva el recibo al hueco de la cortina, a la izquierda."
      }
    ],
    "end": "Cuando abre el cajón de la caja de ámbar para darte el cambio, encuentras la otra mitad de la moneda.",
    "name": "El mercado de los pesos huecos",
    "art": "/mundo-18.webp"
  },
  {
    "id": 19,
    "intro": "El puente está cerrado. Al otro lado, alguien pide una canción de cuna con el código de los pastores. Averigua cuál sin poner un pie en las tablas.",
    "spots": [
      [
        "Nudo de la baranda",
        14,
        76,
        "Entre las vueltas de cuerda hay una cajita de música con una ranura para tarjetas."
      ],
      [
        "Cascada",
        32,
        50,
        "En las pausas del agua se distinguen los golpes que llegan del otro lado."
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
        "result": "El mensaje pide la canción número tres. Las tarjetas están al comienzo de la pasarela.",
        "hint": "Escucha junto a la cascada. Cuenta los golpes secos e ignora cada repetición débil.",
        "puzzle": {
          "type": "talk",
          "q": "La pastora te enseñó a contar solo los golpes secos. Se oye «TAC, tac débil, TAC, tac débil, TAC». ¿Qué número le dirías?",
          "options": [
            "Dos",
            "Tres",
            "Cinco"
          ],
          "answer": [
            1
          ],
          "replies": [
            "«Ese es el número de ecos».",
            "«Tres. Es la nana del mirlo».",
            "«Has contado hasta los ecos»."
          ]
        }
      },
      {
        "at": 3,
        "verb": "Extraer la nana del mirlo",
        "get": "Tarjeta perforada",
        "result": "El borde dentado conserva fibras de la cuerda de la baranda.",
        "hint": "Mira la carpeta que cuelga de las primeras tablas."
      },
      {
        "at": 0,
        "use": "Tarjeta perforada",
        "verb": "Dar cuerda a la caja",
        "result": "Suena una melodía tan fina que hasta los pájaros se callan. El pañuelo se agita en el otro extremo.",
        "hint": "Selecciona la tarjeta para introducirla en la caja del gran nudo."
      },
      {
        "at": 2,
        "verb": "Devolver el saludo",
        "result": "Al ver tu mano levantada, la figura da un paso atrás. Le siguen otras dos.",
        "hint": "Toca el extremo lejano del puente."
      }
    ],
    "end": "Las tres figuras cantan el último verso a la vez. A tu espalda, una cuarta voz lo termina una palabra antes.",
    "name": "Las voces del puente colgante",
    "art": "/mundo-19.webp"
  },
  {
    "id": 20,
    "intro": "La guardiana de las Tres Lunas ha perdido su colgante en la gruta. Ilumina el fondo sin enturbiar el agua.",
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
        "El primer círculo pulsa al paso de las nubes. Algo plano devuelve un destello desde abajo."
      ],
      [
        "Luz central",
        56,
        47,
        "Una tablilla hundida indica cómo leer los reflejos en las tres columnas de luz."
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
        "result": "La columna que da dos destellos es la izquierda. Para prolongar su luz, busca el espejo de la regla.",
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
        "result": "El corcho lo mantiene a flote. Puedes colocarlo sobre el primer círculo con la pértiga de la guardiana.",
        "hint": "Mira la abrazadera de la regla a la izquierda de la gruta."
      },
      {
        "at": 1,
        "use": "Espejo de corcho",
        "verb": "Desviar el haz",
        "result": "La luz rasante descubre un hilo que pasa por la anilla del colgante y termina en la roca de la orilla.",
        "hint": "Usa el espejo sobre la primera mancha de luz en el agua."
      },
      {
        "at": 3,
        "verb": "Recoger el sedal",
        "result": "El colgante sube sin levantar barro. La guardiana te pide que abras el cierre.",
        "hint": "Tira del sedal que asoma por la roca inferior derecha."
      }
    ],
    "end": "Dentro hay un retrato de la gruta. En el techo aparecen cuatro aberturas, y alguien ha tachado una con tinta negra.",
    "name": "La cámara de la marea quieta",
    "art": "/mundo-20.webp"
  },
  {
    "id": 21,
    "intro": "El herbario abre con una visita de las dos aldeas. Devuelve una flor prensada a su lámina antes de que llegue la bibliotecaria.",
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
        92,
        "Un pestillo con cuatro botones mantiene el cristal de la tapa en su marco."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "get": "Flor prensada",
        "verb": "Desdoblar el papel",
        "result": "La flor se abre como un abanico. Una nota dice «Busca el índice en los tapones».",
        "hint": "Mira entre los libros de la izquierda."
      },
      {
        "at": 1,
        "verb": "Consultar el índice",
        "result": "Los botones del cierre siguen el mismo orden. Puedes abrir el marco.",
        "hint": "En los frascos, encuentra primero las dos hojas que van juntas en el centro.",
        "puzzle": {
          "type": "order",
          "q": "El brote abre la serie. La espiga cierra la fila. El abanico va justo después de la estrella. Recompón la secuencia de tapones.",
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
        }
      },
      {
        "at": 3,
        "verb": "Pulsar los cuatro botones",
        "result": "El cristal se alza un dedo y libera la lámina del abanico.",
        "hint": "Busca el pestillo dorado en el borde inferior del mueble."
      },
      {
        "at": 2,
        "use": "Flor prensada",
        "verb": "Restituir la flor",
        "result": "Los pétalos encajan en el papel. Entre dos de ellos se lee una dedicatoria.",
        "hint": "Coloca la flor sobre la lámina ilustrada de la tapa."
      }
    ],
    "end": "«Para mis dos casas». La bibliotecaria lee la dedicatoria y cierra las puertas. «Necesito que veas el registro de préstamos».",
    "name": "La biblioteca de las semillas",
    "art": "/mundo-21.webp"
  },
  {
    "id": 22,
    "intro": "Una fotógrafa ha dejado dos exposiciones en la misma placa de sal. Recupera la imagen del mensajero antes de que el sol borre su silueta.",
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
        "El primer camello lleva una caja con el emblema del correo. Hay que encuadrar al grupo entero."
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
        "Un pequeño destello plateado responde a los reflejos que envías desde la orilla."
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
        "result": "Aparecen dos marcas de encuadre. Debes alinear la caravana de la izquierda con el reflejo del visor.",
        "hint": "Selecciona la placa y oriéntala hacia el sol."
      },
      {
        "at": 1,
        "verb": "Ajustar el encuadre",
        "result": "Al superponer las marcas aparece un mensajero levantando un espejo. A la derecha alguien devuelve su señal.",
        "hint": "Encuadra el grupo de la izquierda. Invierte solo las posiciones altas y bajas.",
        "puzzle": {
          "type": "pick",
          "q": "El vidrio invierte arriba y abajo, conservando cada lado. La placa muestra un sello arriba a la izquierda y una hebilla abajo a la derecha. Marca sus dos posiciones en el visor.",
          "options": [
            "Sello abajo a la izquierda",
            "Hebilla arriba a la izquierda",
            "Sello abajo a la derecha",
            "Hebilla arriba a la derecha"
          ],
          "answer": [
            0,
            3
          ]
        }
      },
      {
        "at": 3,
        "verb": "Fijar el destello",
        "result": "La fotógrafa retira la placa y deja que la imagen se asiente en la sombra.",
        "hint": "Busca el destello en el grupo de la derecha."
      }
    ],
    "end": "El mensajero sostiene un sobre a la altura de los ojos. En la ampliación distingues el sello de una oficina que todavía no ha abierto.",
    "name": "El espejismo de las dos caravanas",
    "art": "/mundo-22.webp"
  },
  {
    "id": 23,
    "intro": "El apuntador ha perdido la nota con la que llama al público. Haz que el órgano del collado la sostenga hasta que se abran las puertas.",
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
        "La boca de cada tubo lleva una cifra. La compuerta del fuelle se cierra al soltarla."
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
        "result": "Con esos tres soplos la nota dura hasta que se abran las puertas. Falta sujetar la compuerta con una cinta.",
        "hint": "Busca la cuenta del apuntador en las gradas. El soplo más corto forma parte del ensayo.",
        "puzzle": {
          "type": "balance",
          "q": "La llamada dura trece pulsos. Cada reserva de aire se utiliza una vez como máximo. Junta las reservas que dan la duración exacta.",
          "options": [
            "Brisa",
            "Poniente",
            "Levante",
            "Ráfaga"
          ],
          "weights": [
            2,
            4,
            7,
            10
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
        "result": "El fuelle alimenta los tubos. Alguien te hace señas desde el círculo del escenario.",
        "hint": "Elige la cinta y sujétala junto a los tubos de la derecha."
      },
      {
        "at": 3,
        "verb": "Escuchar desde el círculo",
        "result": "Cuentas trece pulsos. Las puertas se abren al extinguirse la nota.",
        "hint": "Busca el centro del escenario, al pie de las gradas."
      }
    ],
    "end": "Los primeros espectadores entran tarareando una segunda voz. El apuntador te enseña la partitura. Esa línea está en blanco.",
    "name": "El teatro de los vientos",
    "art": "/mundo-23.webp"
  },
  {
    "id": 24,
    "intro": "En el Patio de las Doce Manos, cada visitante recibe una ficha a cambio de una firma. Encuentra dónde dejó la suya el último aprendiz.",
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
        90,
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
        "result": "El cajón se abre. La letra de la tarjeta es tan pequeña que necesitarás la lupa de ámbar del centro.",
        "hint": "Empieza por la palma con una espiral. En el plano puedes retroceder un tramo si te cierran el paso.",
        "puzzle": {
          "type": "route",
          "q": "Sigue las teselas enteras hasta el tirador. Las rotas dejan huecos. Avanza por los lados de cada pieza.",
          "grid": [
            "S#...",
            "...#.",
            "####.",
            "..#..",
            "#...F"
          ]
        }
      },
      {
        "at": 1,
        "use": "Tarjeta diminuta",
        "get": "Tarjeta orientada",
        "verb": "Ampliar la escritura",
        "result": "«El lado corto hacia la mano sobre fondo azul». Doblas una esquina para recordar la orientación.",
        "hint": "Usa la tarjeta diminuta junto a la gran pieza de ámbar."
      },
      {
        "at": 2,
        "use": "Tarjeta orientada",
        "verb": "Deslizar la tarjeta",
        "result": "La tarjeta vuelve con una huella de tinta. El sello de la verja se parte justo por la firma del aprendiz.",
        "hint": "Selecciona la tarjeta orientada y busca la mano sobre fondo azul en primer plano."
      },
      {
        "at": 3,
        "verb": "Retirar el sello",
        "result": "Tras el papel aparece una ficha envuelta en tela. El nombre del aprendiz está bordado en el reverso.",
        "hint": "Mira el último hueco de la verja del fondo."
      }
    ],
    "end": "En el anverso de la tela hay un mensaje para ti. «La próxima vez que llegues a este patio, cuenta también las manos de quien juega».",
    "name": "La última casilla de ámbar",
    "art": "/mundo-24.webp"
  },
  {
    "id": 25,
    "intro": "La patrona exige que dejes el cuarto tal como lo encontraste. Hay un problema. En el espejo, la cama sigue hecha. Recupera la ficha que acredita tu salida.",
    "spots": [
      [
        "Frasco",
        8,
        78,
        "El tapón de cristal tiene una cara plana. Un borde de papel asoma por la base."
      ],
      [
        "Espejo",
        38,
        42,
        "El azogue se empaña al acercarte. La patrona usaba papel para copiar las marcas del marco."
      ],
      [
        "Ventana",
        74,
        29,
        "En el alféizar hay una caja con tres discos. Su tapa dice «Como se ve desde la calle»."
      ],
      [
        "Cama",
        89,
        87,
        "Bajo la colcha hay un bolsillo cosido con tu inicial. Alguien ha dejado una ranura para fichas."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Levantar el frasco",
        "get": "Papel secante",
        "result": "En la hoja queda una mancha ovalada. Encaja en el marco del espejo.",
        "hint": "Busca algo con lo que absorber la humedad bajo el frasco."
      },
      {
        "at": 1,
        "verb": "Tomar la impresión",
        "use": "Papel secante",
        "result": "Al retirar la hoja lees el reflejo de la caja. De izquierda a derecha ves luna, llave y ojo. Debes volver a mirarla desde fuera.",
        "hint": "Aplica el papel al espejo empañado."
      },
      {
        "at": 2,
        "verb": "Ajustar la caja",
        "puzzle": {
          "type": "dial",
          "q": "El reflejo muestra luna, llave y ojo, en ese orden. ¿Cómo quedaban los discos antes de reflejarse?",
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
        "result": "En el reverso de la ficha se lee «Deposite bajo la colcha».",
        "hint": "En la ventana invierte el orden horizontal, sin cambiar el símbolo central."
      },
      {
        "at": 3,
        "verb": "Registrar la salida",
        "use": "Ficha de salida",
        "result": "El bolsillo devuelve un recibo tibio. Lo has firmado dos veces.",
        "hint": "Desliza la ficha en la ranura de la cama."
      }
    ],
    "end": "La patrona compara ambas firmas. «La de arriba la hiciste hoy. La de abajo lleva aquí desde que compré la pensión».",
    "name": "El huésped del azogue",
    "art": "/mundo-25.webp"
  },
  {
    "id": 26,
    "intro": "Un niño de madera te pide que le devuelvas su turno en el carrusel. Solo conserva la mitad de una entrada.",
    "spots": [
      [
        "Zarzas",
        10,
        55,
        "Alguien ha pinchado varios resguardos entre las espinas."
      ],
      [
        "Boca de Tiza",
        58,
        25,
        "La figura guarda un billete azul con dos cortes redondos. Le falta la mitad de la derecha."
      ],
      [
        "Caballo",
        84,
        62,
        "Bajo la montura hay una pinza vacía. La ranura admite un billete completo."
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
          "q": "Elige todos los billetes de la misma tirada que el de Boca de Tiza. Deben coincidir el color, la cantidad y la forma de los cortes.",
          "options": [
            "Azul · dos círculos · fila A",
            "Rojo · dos círculos · fila B",
            "Azul · dos cruces · fila A",
            "Azul · dos círculos · fila C",
            "Azul · un círculo · fila C"
          ],
          "answer": [
            0,
            3
          ]
        },
        "result": "Una punta de madera señala la fila C. El niño recuerda en qué caballo se sentaba.",
        "hint": "Mira el billete del autómata y después examina los papeles de las zarzas. La fila puede variar."
      },
      {
        "at": 1,
        "verb": "Preguntar por la fila C",
        "get": "Entrada recompuesta",
        "result": "«Siempre junto a la crin blanca». Une su mitad con la de la fila C y te entrega las dos.",
        "hint": "Vuelve a Boca de Tiza con la fila que acaba de señalar."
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
        "result": "Las bombillas se apagan una tras otra. Oyes al revisor pedirte el billete.",
        "hint": "El revisor atiende al timbre de la guirnalda."
      }
    ],
    "end": "«Una vuelta para el niño y otra para ti. ¿Qué hacemos con quien está sentado entre los dos?»",
    "name": "La última risa de la feria",
    "art": "/mundo-26.webp"
  },
  {
    "id": 27,
    "intro": "La acomodadora del Cine Niebla te ha guardado una butaca. Encuentra la fila sin cruzar el haz del proyector.",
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
        "Varias están plegadas y sujetas con alambre. En el respaldo más próximo hay una funda de cuero."
      ],
      [
        "Pasillo",
        62,
        85,
        "Un plano de la platea señala los asientos abatidos y los huecos por donde se puede pasar."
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
        "result": "Una advertencia recorre las lentes. «Lea las instrucciones al pie de la pantalla».",
        "hint": "Examina los respaldos antes de entrar al pasillo."
      },
      {
        "at": 3,
        "verb": "Enfocar las letras",
        "use": "Gemelos de teatro",
        "result": "La fila reservada está junto a la salida lateral. Usa el plano del pasillo para llegar sin levantarte.",
        "hint": "Dirige los gemelos a la pantalla."
      },
      {
        "at": 2,
        "verb": "Cruzar la platea",
        "puzzle": {
          "type": "route",
          "q": "Avanza entre filas por los pasos libres. Rodea las butacas cerradas hasta la salida lateral.",
          "grid": [
            "S#..F",
            ".#.##",
            "...#.",
            "##...",
            "...##"
          ]
        },
        "get": "Entrada picada",
        "result": "Tu butaca ya está caliente. Encuentras la entrada del ocupante anterior. Hay que devolverla a la cabina.",
        "hint": "Desde el pasillo, desciende dos filas antes de girar."
      },
      {
        "at": 0,
        "verb": "Devolver la entrada",
        "use": "Entrada picada",
        "result": "El proyeccionista cierra la trampilla y corta la luz.",
        "hint": "Lleva la entrada a la trampilla de la cabina."
      }
    ],
    "end": "Una frase cruza la pantalla a oscuras. «Por favor, deje de ocupar mi sitio».",
    "name": "La función de los ausentes",
    "art": "/mundo-27.webp"
  },
  {
    "id": 28,
    "intro": "Por la ranura de la estafeta vuelve una carta cada vez que intentas echarla. Descubre qué le falta para salir de los Olmos.",
    "spots": [
      [
        "Casilleros",
        37,
        25,
        "En el casillero de devoluciones hay un sobre con un canto en blanco."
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
        "El mango lleva escondido un dispensador de sellos de distinto valor."
      ],
      [
        "Bandeja",
        9,
        88,
        "Una tabla asigna seis céntimos al reparto nocturno y otros siete al acuse de recibo."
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
        "result": "El sobre queda sujeto en la bandeja. Los dos servicios suman trece céntimos. En el mango del matasellos hay sellos sueltos.",
        "hint": "Pon la carta junto a las tarifas de la bandeja."
      },
      {
        "at": 2,
        "verb": "Componer el franqueo",
        "puzzle": {
          "type": "balance",
          "q": "Paga exactamente el porte nocturno y el acuse con los sellos disponibles, en céntimos.",
          "options": [
            "Olmo",
            "Río",
            "Puente",
            "Ermita"
          ],
          "weights": [
            2,
            4,
            7,
            10
          ],
          "target": 13
        },
        "get": "Sobre franqueado",
        "result": "La tinta se seca. Por primera vez la boca del buzón permanece abierta.",
        "hint": "Usa el dispensador del matasellos. El sello de diez dejaría un resto imposible."
      },
      {
        "at": 1,
        "verb": "Echar el sobre",
        "use": "Sobre franqueado",
        "result": "Del fondo del buzón llega el sonido de alguien rasgando papel.",
        "hint": "Entrega el sobre a la boca de latón."
      }
    ],
    "end": "Una voz al otro lado empieza a leer en alto. Reconoces cada palabra, incluida la frase que tachaste.",
    "name": "Las cartas bajo la lengua",
    "art": "/mundo-28.webp"
  },
  {
    "id": 29,
    "intro": "La encargada se niega a cerrar el lavadero hasta recuperar el pañuelo que el agua ha escondido entre las pilas.",
    "spots": [
      [
        "Pila de la entrada",
        26,
        75,
        "Una madeja se ha enganchado en una grieta. El hilo conserva la humedad del canal."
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
        "Del farol pende una rueda con los cuatro símbolos del turno. El cepillo precede al aclarado."
      ]
    ],
    "steps": [
      {
        "at": 4,
        "verb": "Reconstruir el turno",
        "puzzle": {
          "type": "order",
          "q": "Toca los símbolos según la rutina descrita en las dos últimas pilas y en el farol.",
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
        "result": "La encargada señala el reflejo de la luna. «Recoge el hilo despacio o volverá a hundirse».",
        "hint": "En la primera pila libera la madeja atrapada."
      },
      {
        "at": 3,
        "verb": "Recoger la tela",
        "use": "Hilo de lino",
        "get": "Pañuelo mojado",
        "result": "En una esquina aparece una gota bordada. Quedan restos de jabón.",
        "hint": "Recoge el hilo junto al canal."
      },
      {
        "at": 2,
        "verb": "Aclarar el pañuelo",
        "use": "Pañuelo mojado",
        "result": "La última espuma deja ver una fecha bordada en blanco.",
        "hint": "Busca la pila marcada con el símbolo del aclarado y lleva el pañuelo."
      }
    ],
    "end": "La encargada reconoce la fecha de su primer turno. «Ese día me dieron este pañuelo. Con él me taparon los ojos».",
    "name": "El turno de las sombras",
    "art": "/mundo-29.webp"
  },
  {
    "id": 30,
    "intro": "La emisora de la Loma acaba de quedarse sin técnico. Contesta la llamada de prueba sin mandar al aire una conversación privada.",
    "spots": [
      [
        "Auriculares",
        17,
        78,
        "Una etiqueta indica que el canal privado se reconoce por dos pulsos seguidos de una pausa."
      ],
      [
        "Micrófono",
        50,
        62,
        "Al pie hay una conexión de escucha y un pequeño conmutador de retorno."
      ],
      [
        "Consola",
        82,
        55,
        "Tres líneas esperan respuesta. La operadora pregunta a cuál debe pasarte."
      ],
      [
        "Antena",
        32,
        31,
        "La luz de la torre se enciende mientras el estudio emite. Ahora está apagada."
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
        "result": "La consola da tres señales. Elige la línea con dos pulsos seguidos de una pausa.",
        "hint": "Enchufa la clavija en la base del micrófono."
      },
      {
        "at": 2,
        "verb": "Hablar con la operadora",
        "puzzle": {
          "type": "talk",
          "q": "«Si te equivocas, te oirá todo el valle. ¿A qué línea te paso?»",
          "options": [
            "A la del pulso largo y la pausa",
            "A la de dos pulsos y silencio",
            "A la de tres pulsos sin pausa"
          ],
          "answer": [
            1
          ],
          "replies": [
            "«Esa es continuidad. Escucha otra vez».",
            "«Adelante. Solo te oigo yo».",
            "«Esa entra en directo. Te la corto»."
          ]
        },
        "result": "Al otro lado una mujer te pide que mires la luz de la torre.",
        "hint": "Pide en la consola la secuencia exacta de la etiqueta."
      },
      {
        "at": 3,
        "verb": "Comprobar la emisión",
        "result": "La antena sigue apagada. Sin embargo, oyes tu saludo desde una casa del valle.",
        "hint": "Mira la antena al otro lado de la ventana."
      }
    ],
    "end": "«No te preocupes», susurra la operadora. «Es una repetición. Te grabamos el jueves que viene».",
    "name": "La frecuencia de los jueves",
    "art": "/mundo-30.webp"
  },
  {
    "id": 31,
    "intro": "La maquetista te pide que apagues la única habitación encendida. Cada vez que intenta cerrar el cajón, alguien enciende otra luz.",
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
        "En la piedra del tejado se lee una regla. Cada piso tiene una ventana más que el piso superior."
      ],
      [
        "Tirador",
        61,
        92,
        "El pomo oculta tres ruedas de ajuste, una por planta."
      ],
      [
        "Fachada",
        46,
        74,
        "Al pie de la casa hay un interruptor del tamaño de una semilla. Una cubierta lo mantiene bloqueado."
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
        "result": "La tela es un plano doblado. El ático tiene dos ventanas. La regla de la chimenea permite reconstruir las demás.",
        "hint": "Usa las pinzas en la ventana iluminada."
      },
      {
        "at": 3,
        "verb": "Ajustar las plantas",
        "puzzle": {
          "type": "dial",
          "q": "El ático tiene dos ventanas. Al bajar un piso se añade una. Ajusta las ruedas en el orden que indica cada etiqueta.",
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
        "hint": "El tirador pide primero la planta con más ventanas. El primer piso queda entre el bajo y el ático."
      },
      {
        "at": 4,
        "verb": "Bajar el interruptor",
        "result": "La maqueta se apaga. En la calle de verdad se oye cerrarse una puerta.",
        "hint": "Mira la base de la fachada."
      }
    ],
    "end": "La maquetista no mira el cajón. Mira hacia arriba. «¿Desde cuándo tiene techo el cielo?»",
    "name": "La casa que cabe en un cajón",
    "art": "/mundo-31.webp"
  },
  {
    "id": 32,
    "intro": "El jefe del apeadero ha dejado una consigna abierta para el último viajero. Lleva el resguardo a la ventanilla antes de que la niebla borre el camino.",
    "spots": [
      [
        "Tejo",
        87,
        46,
        "Una etiqueta de equipaje se ha enganchado en la corteza. Al dorso hay un dibujo de un farol."
      ],
      [
        "Farol",
        65,
        46,
        "Se distingue un pequeño plano bajo el cristal. El papel oscuro solo se lee a contraluz."
      ],
      [
        "Andén",
        53,
        79,
        "Las baldosas húmedas resbalan. Se conserva un paso de losas secas hacia la ventanilla."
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
        "result": "El jefe escribió «Mira a través de mí». El farol del dibujo está encendido.",
        "hint": "Registra la corteza del tejo."
      },
      {
        "at": 1,
        "verb": "Leer a contraluz",
        "use": "Resguardo oscuro",
        "result": "Sobre el mapa aparecen las losas aún secas. El jefe sale a recogerte al otro lado del andén.",
        "hint": "Intercala el resguardo entre tus ojos y la luz del farol."
      },
      {
        "at": 2,
        "verb": "Seguir las losas",
        "puzzle": {
          "type": "route",
          "q": "Lleva el resguardo hasta la consigna. Pisa solo las losas libres, sin saltar en diagonal.",
          "grid": [
            "..#F.",
            ".#.#.",
            "...#.",
            "##.#.",
            "S...."
          ]
        },
        "get": "Talón de consigna",
        "result": "El jefe corta el resguardo en dos y te da la parte con la media luna. «Si silban, adelante».",
        "hint": "En el andén sigue la fila inferior hacia la derecha y busca una subida por el borde."
      },
      {
        "at": 3,
        "verb": "Reclamar el equipaje",
        "use": "Talón de consigna",
        "result": "La persiana sube. Una maleta cae a tus pies.",
        "hint": "Mete el talón por la muesca de la ventanilla."
      }
    ],
    "end": "Tu nombre está en la etiqueta. En el asa aún cuelga la pulsera que llevas puesta.",
    "name": "Los pasajeros de la niebla",
    "art": "/mundo-32.webp"
  },
  {
    "id": 33,
    "intro": "Antes de dejarte pasar, la jardinera quiere recuperar las dos etiquetas que una visita cambió de sitio. No pronuncies los apellidos.",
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
        "Una tira de cartón está prendida detrás. Alguien ha tachado el apellido."
      ],
      [
        "Segunda hilera",
        67,
        77,
        "En la segunda hilera todas las tarjetas llevan un punto azul para indicar la hora de riego."
      ],
      [
        "Cristal",
        70,
        21,
        "Pegadas al cristal hay copias de las tarjetas de la segunda hilera del bancal de flores blancas."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Reconocer las tarjetas",
        "puzzle": {
          "type": "pick",
          "q": "Separa las dos tarjetas que llevan las marcas de la flor abierta y de la segunda hilera a la vez.",
          "options": [
            "Pétalo blanco · punto azul · 5",
            "Pétalo rojo · punto azul · 6",
            "Pétalo blanco · punto gris · 8",
            "Pétalo blanco · punto azul · 9"
          ],
          "answer": [
            0,
            3
          ]
        },
        "result": "Faltan el cinco y el nueve. La jardinera dice que sujeta las etiquetas perdidas a la primera tablilla.",
        "hint": "Busca en el cristal la pareja con las dos marcas correctas, sin fijarte aún en la numeración."
      },
      {
        "at": 1,
        "verb": "Desprender el cartón",
        "get": "Etiquetas 5 y 9",
        "result": "La tira se separa en dos. Ha quedado una huella húmeda donde antes figuraba el apellido.",
        "hint": "Retira el cartón oculto tras la etiqueta de madera."
      },
      {
        "at": 2,
        "verb": "Reponer las etiquetas",
        "use": "Etiquetas 5 y 9",
        "result": "La segunda hilera se inclina hacia la flor más cercana a la entrada. Algo cae entre los pétalos.",
        "hint": "Devuelve las etiquetas a la segunda hilera."
      },
      {
        "at": 0,
        "verb": "Mirar entre los pétalos",
        "result": "Encuentras un anillo de papel con el apellido de la jardinera.",
        "hint": "Examina la flor abierta junto a la entrada."
      }
    ],
    "end": "La jardinera niega con la cabeza. «Ese apellido se lo presté a mi hermana. Ahora ya sabes dónde buscarla».",
    "name": "El jardín de los nombres prestados",
    "art": "/mundo-33.webp"
  },
  {
    "id": 34,
    "intro": "El sacristán tiene las manos ocupadas y te encarga anotar la ronda de vísperas. Si el orden es correcto, abrirá la puerta de la torre.",
    "spots": [
      [
        "Arco izquierdo",
        19,
        57,
        "En la plaza, el pregonero empieza justo después del cierre de los puestos."
      ],
      [
        "Campana",
        42,
        44,
        "El toque de vísperas es el último sonido de la ronda. Una pequeña libreta cuelga del borde de bronce."
      ],
      [
        "Cuerda roja",
        63,
        54,
        "Hay una presilla para pasar la libreta al sacristán que espera al pie de la torre."
      ],
      [
        "Arco derecho",
        77,
        41,
        "Un pastor te cuenta que el rebaño siempre cruza la plaza antes de que cierren los puestos."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Descolgar la libreta",
        "get": "Cuaderno de ronda",
        "result": "La primera página pide los sonidos de la plaza en orden. El pregonero te espera en el arco izquierdo.",
        "hint": "Busca la libreta en el bronce."
      },
      {
        "at": 0,
        "verb": "Anotar la ronda",
        "use": "Cuaderno de ronda",
        "puzzle": {
          "type": "order",
          "q": "Escucha a los testigos de ambos arcos y recuerda qué sonido cierra la ronda.",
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
        "get": "Parte firmado",
        "result": "El pregonero firma tu hoja y la dobla para que quepa en la presilla de la cuerda roja.",
        "hint": "Lleva el cuaderno al arco izquierdo. Los cencerros se oyen antes del cierre y el pregón justo después."
      },
      {
        "at": 2,
        "verb": "Deslizar el parte",
        "use": "Parte firmado",
        "result": "El papel desciende por la cuerda. Oyes al sacristán abrir la puerta de abajo.",
        "hint": "Coloca el parte en la presilla roja."
      }
    ],
    "end": "Al pasar junto a ti, el sacristán se detiene. «¿Quién ha firmado? A mi padre lo enterramos el invierno pasado».",
    "name": "El último toque de vísperas",
    "art": "/mundo-34.webp"
  },
  {
    "id": 35,
    "intro": "La guardesa perdió una cajita de música en el aljibe. Quiere recuperarla antes de que termine de sonar la nana.",
    "spots": [
      [
        "Arco izquierdo",
        28,
        39,
        "Una cuerda de cáñamo acaba en una cesta de contrapesos. El otro extremo está sumergido."
      ],
      [
        "Reflejo azul",
        65,
        68,
        "Bajo el agua brilla un tirador de latón. En su placa se lee «Carga de retorno 11»."
      ],
      [
        "Pasarela",
        85,
        72,
        "En una hendidura de la piedra hay pesas con forma de útiles de costura."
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
          "q": "Compensa la carga indicada en el tirador sumergido. La cesta debe pesar exactamente 11 unidades.",
          "options": [
            "Dedal",
            "Bobina",
            "Huso",
            "Lanzadera"
          ],
          "weights": [
            3,
            5,
            8,
            9
          ],
          "target": 11
        },
        "get": "Contrapeso ajustado",
        "result": "Has reunido la carga de retorno. Al tocar la cuerda, una cesta oscila bajo el arco izquierdo.",
        "hint": "Observa el reflejo. En la pasarela prueba a combinar una pesa impar y la única par."
      },
      {
        "at": 0,
        "verb": "Equilibrar la cesta",
        "use": "Contrapeso ajustado",
        "result": "El tirador emerge del agua en la franja azul. La nana suena un poco más deprisa.",
        "hint": "Pon el contrapeso en la cesta del arco izquierdo."
      },
      {
        "at": 1,
        "verb": "Recuperar la caja",
        "get": "Caja de música",
        "result": "La tapa tiene una diminuta perforación. La guardesa quiere que la alinees con la abertura del techo.",
        "hint": "Tira del asa en el reflejo azul."
      },
      {
        "at": 3,
        "verb": "Alinear las aberturas",
        "use": "Caja de música",
        "result": "Un círculo de luz se proyecta en la pared. En su interior se distingue una palabra.",
        "hint": "Coloca la caja bajo el haz de la claraboya."
      }
    ],
    "end": "La guardesa se tapa los oídos. «No la leas, por favor». La música se detiene antes de la última nota.",
    "name": "La voz del fondo",
    "art": "/mundo-35.webp"
  },
  {
    "id": 36,
    "intro": "La secretaria ha dejado el padrón en blanco y una silla vacía en la cabecera. Consigue que te admita como testigo del último pleno.",
    "spots": [
      [
        "Ventana",
        10,
        21,
        "Una circular pegada al vidrio exige que los testigos se identifiquen por su oficio. El nombre se reserva para el secretario."
      ],
      [
        "Campanilla",
        12,
        56,
        "En la peana figura el oficio que te han asignado para esta sesión. «Copista»."
      ],
      [
        "Sillón",
        71,
        34,
        "Una voz detrás del respaldo exige tus credenciales. La secretaria no acepta apellidos."
      ],
      [
        "Padrón",
        47,
        77,
        "En el margen hay una ranura estrecha con la forma de una credencial. La última línea sigue intacta."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Solicitar la palabra",
        "result": "La secretaria responde desde el sillón. «Identifíquese según la circular de la ventana». Tu oficio figura en la peana.",
        "hint": "Llama la atención de la mesa con la campanilla."
      },
      {
        "at": 2,
        "verb": "Declarar ante la mesa",
        "puzzle": {
          "type": "talk",
          "q": "«¿En calidad de qué comparece?» La circular indica el tipo de respuesta y la peana contiene el dato.",
          "options": [
            "Soy quien hizo la llamada.",
            "Comparezco como secretario.",
            "Comparezco como copista.",
            "Doy mi nombre de pila."
          ],
          "answer": [
            2
          ],
          "replies": [
            "«Eso describe una acción. Le pido su oficio».",
            "«Mi puesto está cubierto. Lea la peana».",
            "«Concedido. Deje su acreditación en el margen».",
            "«Guarde su nombre. Aquí corre peligro»."
          ]
        },
        "get": "Credencial de testigo",
        "result": "Una tarjeta fina aparece sobre el asiento. Lleva el mismo corte que el margen del libro.",
        "hint": "Lee la circular y el oficio de la campanilla. Contesta en el sillón."
      },
      {
        "at": 3,
        "verb": "Acreditar la presencia",
        "use": "Credencial de testigo",
        "result": "Al introducir la tarjeta se levanta una segunda hoja. Conserva la marca de una mano.",
        "hint": "Introduce la credencial junto al padrón."
      },
      {
        "at": 0,
        "verb": "Examinar a contraluz",
        "result": "La luz de la ventana atraviesa cuatro de los cinco dedos. El quinto está escrito a mano.",
        "hint": "Vuelve a la ventana para ver la filigrana a contraluz."
      }
    ],
    "end": "La secretaria cierra el libro. «Ya tenemos testigo. Ahora falta averiguar quién convocó el pleno».",
    "name": "Quien cierra el padrón",
    "art": "/mundo-36.webp"
  },
  {
    "id": 37,
    "intro": "La barquera ha perdido el silbato con el que llama a su hijo desde el muelle. Encuéntralo antes de que la niebla borre la otra orilla.",
    "spots": [
      [
        "Vasija sellada",
        13,
        65,
        "La barquera apoya aquí las cosas pequeñas. El sello sigue entero, pero algo brilla en el hueco entre la vasija y los tablones."
      ],
      [
        "Cuerda enrollada",
        33,
        88,
        "El extremo está remetido bajo la última vuelta. Una lazada pequeña bastaría para pescar algo entre los tablones."
      ],
      [
        "Paño de la barca",
        59,
        63,
        "Hay tres dibujos bordados de izquierda a derecha. Un ave, dos remos cruzados y un sol."
      ],
      [
        "Orilla entre la niebla",
        72,
        38,
        "Al otro lado espera un niño. Su madre te explica que el sol suena largo, el ave corto y cada remo da un golpe de lengua."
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
          "q": "Lee el bordado de izquierda a derecha. Los dos remos juntos se tocan de un tirón. Termina con un silencio para escuchar la respuesta.",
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
        "result": "Una mano se alza entre los juncos. El niño ha oído la señal.",
        "hint": "Mira los tres dibujos del paño. Selecciona el silbato y vuelve a la orilla."
      }
    ],
    "end": "El niño contesta con un silbido. Un segundo silbato le responde a tu espalda, desde el fondo de la barca vacía.",
    "name": "La barca que remontó la noche",
    "art": "/mundo-37.webp"
  },
  {
    "id": 38,
    "intro": "La aprendiz de guardia ha llegado tarde por tercera vez. Te pide que compruebes su reloj de prácticas antes de que la despidan.",
    "spots": [
      [
        "Jarra de la izquierda",
        10,
        46,
        "Del asa cuelga una tira de lino. En una punta pone «Inicio» y en la otra, «Final»."
      ],
      [
        "Vaso superior",
        56,
        26,
        "El agua va bajando. Las divisiones están numeradas desde el fondo hacia arriba."
      ],
      [
        "Cuenco inferior",
        56,
        83,
        "Aquí cae el agua. Tres ruedas de piedra registran cuánto ha bajado el nivel del vaso superior en cada turno."
      ],
      [
        "Columna derecha",
        79,
        51,
        "Hay una advertencia de la maestra. «No sumes los turnos. Una rueda para cada turno, del primero al último»."
      ]
    ],
    "steps": [
      {
        "at": 0,
        "verb": "Desatar la tira",
        "get": "Testigo de lino",
        "result": "Tres pares de manchas cruzan el lino. La separación coincide con las divisiones del vaso superior.",
        "hint": "Busca una escala portátil en el asa de la jarra."
      },
      {
        "at": 1,
        "verb": "Cotejar las manchas",
        "use": "Testigo de lino",
        "result": "Al extender la tira lees los tres descensos del agua. Las ruedas del cuenco han quedado a cero.",
        "hint": "Coloca el testigo de lino contra la escala del vaso superior."
      },
      {
        "at": 2,
        "verb": "Registrar las bajadas",
        "puzzle": {
          "type": "dial",
          "q": "El nivel pasó de 9 a 6 en el primer turno, de 8 a 4 en el segundo y de 6 a 4 en el último. Registra las divisiones que perdió en cada turno.",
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
        "result": "El cuenco libera una pequeña placa. Lleva el mismo dibujo que la columna de la derecha.",
        "get": "Placa de turno",
        "hint": "Vuelve al cuenco. Resta el nivel final al inicial de cada pareja."
      },
      {
        "at": 3,
        "verb": "Encajar la placa",
        "use": "Placa de turno",
        "result": "Las tres marcas coinciden con la hora de entrada. La aprendiz llegó puntual las tres veces.",
        "hint": "Lleva la placa a la columna que conserva la advertencia de la maestra."
      }
    ],
    "end": "La maestra le devuelve el puesto. A ti te pide que te quedes. En el reverso de la placa figura la hora de entrada de la reina.",
    "name": "La hora robada al sol",
    "art": "/mundo-38.webp"
  },
  {
    "id": 39,
    "intro": "A la dibujante se le han mezclado los calcos de dos patios. Ayúdala a identificar los de este muro sin tocar la piedra.",
    "spots": [
      [
        "Cartucho izquierdo",
        20,
        61,
        "Este óvalo es el más próximo a la rotura. El dibujo del borde termina en una curva y un pie rectangular."
      ],
      [
        "Grieta",
        32,
        33,
        "La grieta baja a la derecha del primer cartucho. La dibujante ha marcado su trazo en los calcos completos."
      ],
      [
        "Último cartucho",
        76,
        67,
        "El quinto óvalo termina muy cerca del extremo derecho. En este patio todos los óvalos tienen un pie rectangular."
      ],
      [
        "Puerta del patio",
        95,
        53,
        "En el umbral descansa el tubo de los calcos. Cada hoja lleva una letra."
      ]
    ],
    "steps": [
      {
        "at": 3,
        "verb": "Extender las hojas",
        "puzzle": {
          "type": "pick",
          "q": "Escoge todas las hojas que reproducen la parte izquierda del muro sin invertirla. Fíjate en el pie del primer cartucho y en el lado por el que baja la grieta.",
          "options": [
            "A · Pie redondo, grieta a la derecha",
            "B · Pie rectangular, grieta a la derecha",
            "C · Pie rectangular, grieta a la izquierda",
            "D · Pie rectangular, grieta a la derecha, papel más oscuro"
          ],
          "answer": [
            1,
            3
          ]
        },
        "result": "La dibujante pone las dos hojas a contraluz. Una de ellas tiene una solapa doblada bajo el primer óvalo.",
        "hint": "Compara el primer óvalo y la grieta. Abre el tubo de la puerta. El color del papel no importa."
      },
      {
        "at": 0,
        "verb": "Desdoblar la solapa",
        "get": "Calco desplegado",
        "result": "El dibujo continúa hasta el quinto óvalo. En el margen queda media firma.",
        "hint": "Vuelve al cartucho más próximo a la grieta para revisar la doblez de su copia."
      },
      {
        "at": 2,
        "verb": "Alinear el extremo",
        "use": "Calco desplegado",
        "result": "La otra mitad de la firma coincide con una marca diminuta al pie del último cartucho.",
        "hint": "Selecciona el calco y compara el borde derecho del muro."
      }
    ],
    "end": "La dibujante reconoce la firma de su padre. Había jurado que nunca trabajó en este patio.",
    "name": "El nombre bajo la cal",
    "art": "/mundo-39.webp"
  },
  {
    "id": 40,
    "intro": "La tejedora quiere dejar una muestra de su oficio a su nieta. Reconstruye el remate de un paño sin abrir el fardo que sirve de modelo.",
    "spots": [
      [
        "Vasija del taller",
        10,
        38,
        "Dentro queda una lanzadera pequeña con un resto de hilo rojo."
      ],
      [
        "Sello de loto",
        38,
        81,
        "En el reverso asoma una pauta. Los dos hilos oscuros van juntos, primero rojo y después azul."
      ],
      [
        "Hilos del telar",
        60,
        25,
        "La primera hebra del remate es blanca. La maestra siempre cierra la labor con una hebra dorada."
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
        "result": "Cabe justo entre los hilos tensos. La tejedora te enseña a pasarla de una mano a otra.",
        "hint": "Mira qué herramienta ha guardado la tejedora en la vasija."
      },
      {
        "at": 2,
        "verb": "Enhebrar el telar",
        "use": "Lanzadera",
        "result": "La urdimbre se abre. El sello del fardo guarda la pauta de los colores centrales.",
        "hint": "Selecciona la lanzadera y llévala a los hilos verticales."
      },
      {
        "at": 3,
        "verb": "Tejer el remate",
        "puzzle": {
          "type": "order",
          "q": "Ordena las cuatro pasadas del paño. Combina la costumbre de la maestra con la pauta grabada en el sello de loto.",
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
        "hint": "Examina el sello y los hilos. Vuelve al paño del telar para empezar por el blanco."
      }
    ],
    "end": "La niña cuenta los pétalos. En el sello hay uno más. «Ese es el que la abuela nunca me deja dibujar».",
    "name": "El sello de las vendas azules",
    "art": "/mundo-40.webp"
  },
  {
    "id": 41,
    "intro": "Una guardiana ha dejado su tablilla en la capilla. El suelo acaba de pintarse. Encuentra un camino seco hasta el umbral iluminado.",
    "spots": [
      [
        "Lámpara izquierda",
        8,
        90,
        "El reflejo revela losas brillantes. La pintura aún está fresca. Junto al pie de la lámpara hay una hoja enrollada."
      ],
      [
        "Puerta roja",
        36,
        56,
        "En la jamba hay una cuadrícula con varias casillas oscurecidas. Le falta una lámina que indique dónde empieza el paso."
      ],
      [
        "Umbral iluminado",
        50,
        78,
        "La tablilla descansa sobre el escalón de la puerta central."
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
        "result": "La hoja lleva dos puntos en esquinas opuestas. Sus márgenes encajan en la jamba roja.",
        "hint": "Revisa el suelo junto a la lámpara de la izquierda."
      },
      {
        "at": 1,
        "verb": "Superponer el plano",
        "use": "Plano transparente",
        "result": "El inicio y la salida quedan marcados. Ya puedes trazar la ruta hasta el escalón de la puerta central.",
        "hint": "Selecciona el plano y busca la puerta de color rojo."
      },
      {
        "at": 2,
        "verb": "Cruzar la capilla",
        "puzzle": {
          "type": "route",
          "q": "Llega hasta la tablilla por las losas secas. Evita las recién pintadas y avanza solo por lados contiguos.",
          "grid": [
            "S..##",
            "##..#",
            "...##",
            ".##..",
            "....F"
          ]
        },
        "result": "Recoges la tablilla sin dejar una sola pisada en la pintura.",
        "hint": "En el umbral central traza la ruta. Tendrás que volver al extremo izquierdo a media altura."
      }
    ],
    "end": "Cuando regresas, la guardiana no mira la tablilla. Mira unas huellas frescas que salen de la pared.",
    "name": "Las siete puertas del oeste",
    "art": "/mundo-41.webp"
  },
  {
    "id": 42,
    "intro": "La vigía tiene que entregar una copia del cielo antes del alba. Ayúdala a ajustar la mira para que pueda distinguir el cielo de su reflejo.",
    "spots": [
      [
        "Mira de horquilla",
        53,
        37,
        "Hay una muesca en el centro de la horquilla para colgar un hilo que marque la vertical."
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
        "Tres señales de la orilla se duplican en el agua. El nivel del estanque marca el cero."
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
        "result": "Por la horquilla ves tres marcas. De izquierda a derecha están a una, tres y dos divisiones por encima del agua.",
        "hint": "Selecciona la plomada y sitúala en la horquilla."
      },
      {
        "at": 2,
        "verb": "Situar los reflejos",
        "puzzle": {
          "type": "dial",
          "q": "Las luces están a +1, +3 y +2 de izquierda a derecha. El agua es el cero. ¿Dónde quedará su imagen en cada vertical?",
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
        "result": "Los tres reflejos terrestres quedan marcados en la copia. La vigía acerca la hoja a su lámpara.",
        "hint": "Escucha a la vigía junto a la luz de la izquierda y vuelve al agua. Cambia el signo de cada altura."
      }
    ],
    "end": "La vigía dobla el dibujo por la línea del agua. Dos puntos que nadie había marcado atraviesan el papel como quemaduras.",
    "name": "La noche de las estrellas inmóviles",
    "art": "/mundo-42.webp"
  },
  {
    "id": 43,
    "intro": "La perfumista prometió a su hermana un frasco de su primera mezcla. Prepara la muestra antes de que la barquera zarpe.",
    "spots": [
      [
        "Mortero",
        14,
        54,
        "Hay una pasta de flores en el fondo. La receta pide once medidas de esencia repartidas entre varios cuencos enteros."
      ],
      [
        "Flor abierta",
        23,
        85,
        "Un pétalo ancho y limpio puede servirte para recoger la última gota del mortero."
      ],
      [
        "Frasco azul",
        50,
        50,
        "El frasco contiene el agua de la receta. El cuello es demasiado estrecho para verter la mezcla directamente desde el mortero."
      ],
      [
        "Cuenco dorado",
        89,
        68,
        "Bajo el cuenco hay cuatro vasitos dosificadores. Solo se puede usar una vez cada uno."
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
          "q": "Elige los vasitos cuyo contenido sume las once medidas del mortero. Se vierten completos, sin repetir ninguno.",
          "options": [
            "Vasito de cobre",
            "Vasito de barro",
            "Vasito de vidrio",
            "Vasito de hueso"
          ],
          "weights": [
            3,
            5,
            8,
            7
          ],
          "target": 11
        },
        "result": "Al caer la esencia, la pasta del mortero se vuelve líquida. Falta algo para verterla por el cuello del frasco.",
        "hint": "Mira la receta del mortero y busca los dosificadores bajo el cuenco dorado."
      },
      {
        "at": 1,
        "verb": "Doblar un pétalo",
        "get": "Embudo de loto",
        "result": "En forma de cono, el pétalo conserva una abertura del mismo tamaño que la boca del frasco.",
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
        "result": "El tapón encaja y las iniciales quedan alineadas con una tercera letra en el cuello.",
        "hint": "Busca el tapón de vidrio tumbado junto al frasco."
      }
    ],
    "end": "La perfumista aparta el frasco de la cesta. «Esta letra la grabábamos en los envíos que ya habían vuelto del río».",
    "name": "El perfume que volvió con la crecida",
    "art": "/mundo-43.webp"
  },
  {
    "id": 44,
    "intro": "La escriba ha dejado una copia del juicio en la mesa del alfarero. Distingue lo que vio su ayudante de lo que solo ha oído contar.",
    "spots": [
      [
        "Cálamos",
        10,
        63,
        "El ayudante tiene las manos manchadas de tinta. «Yo dibujé el ave. Cuando salí, el sol aún no estaba»."
      ],
      [
        "Fragmento del ave",
        43,
        56,
        "Un ave negra mira hacia un sol rojo. Los dos dibujos están completos, pero ninguno lleva firma."
      ],
      [
        "Fragmento de la derecha",
        89,
        84,
        "Un animal rojo corre hacia el borde. El ayudante cuenta que otra escriba le habló de un aprendiz que usaba ese pigmento."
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
          "q": "La escriba pregunta qué puede afirmar el ayudante de primera mano. Contrasta sus palabras junto a los cálamos y en la pieza de la derecha.",
          "options": [
            "El aprendiz dibujó el sol.",
            "Yo dibujé el ave antes de que apareciera el sol.",
            "Una sola persona pintó todos los dibujos rojos."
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
        "result": "Sin rozar el dibujo, compruebas que la doble punta coincide con las dos líneas del pico. La escriba recoge el acta.",
        "hint": "Selecciona el cálamo y acércalo al fragmento del ave."
      }
    ],
    "end": "Una segunda línea se adivina bajo el pico. Es el principio de una pregunta que la escriba reconoce y se niega a leer en voz alta.",
    "name": "El juicio de los fragmentos",
    "art": "/mundo-44.webp"
  },
  {
    "id": 45,
    "intro": "El guardián de la galería se ha quedado al otro extremo sin luz. Hazle llegar la señal convenida para que sepa que sigues aquí.",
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
        "Sobre el soporte hay un pequeño percutor envuelto en tela. Una marca indica que se empieza por el centro."
      ],
      [
        "Primera franja de luz",
        52,
        80,
        "Una nota en el suelo dice que entre los dos golpes graves va el único agudo. Después hay que esperar el eco."
      ],
      [
        "Puerta del fondo",
        69,
        49,
        "Desde el umbral lejano llegan unos pasos. Se detienen en cuanto te mueves."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Desenvolver el percutor",
        "get": "Percutor de madera",
        "result": "La cabeza redonda encaja con las marcas del disco. La tela que lo envolvía amortiguará los golpes de prueba.",
        "hint": "Fíjate en el soporte del que cuelga el disco."
      },
      {
        "at": 0,
        "verb": "Ensayar sin hacer ruido",
        "use": "Percutor de madera",
        "result": "Sigues los dos círculos de desgaste con el percutor cubierto. Queda sujeto al cordel del disco. Hay instrucciones en el suelo.",
        "hint": "Selecciona el percutor y comprueba dónde golpear el disco."
      },
      {
        "at": 0,
        "verb": "Tocar la señal",
        "puzzle": {
          "type": "order",
          "q": "El centro da la nota grave y el borde, la aguda. Ordena los gestos de la señal que figura en la primera franja de luz.",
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
        "result": "Un golpe breve y seco llega desde la puerta del fondo. La contraseña del guardián.",
        "hint": "Lee la nota iluminada. Regresa al disco y deja el golpe del borde entre los dos del centro."
      },
      {
        "at": 3,
        "verb": "Escuchar la respuesta",
        "result": "El guardián dice tu nombre y te pide que no vuelvas a tocar el disco.",
        "hint": "Escucha junto a la última puerta del corredor."
      }
    ],
    "end": "Obedeces. Aun así, los tres golpes vuelven a sonar. Esta vez llegan desde el interior del muro.",
    "name": "La galería que contesta",
    "art": "/mundo-45.webp"
  },
  {
    "id": 46,
    "intro": "El carpintero se marcha al puerto y te confía la maqueta de la barca. Inmoviliza la proa antes de que el peso de las tablas la haga volcar.",
    "spots": [
      [
        "Proa curva",
        16,
        70,
        "Una argolla permite fijar la maqueta al banco. La proa sigue en el aire y hace falta un cabo resistente."
      ],
      [
        "Tablas centrales",
        52,
        49,
        "Los listones llevan grabado su peso. En el lado opuesto del banco ya cuelga un saco de trece unidades."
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
        "El maestro dejó allí un larguero con dos ganchos a igual distancia del centro. Si ambos lados pesan lo mismo, la proa bajará hasta el apoyo."
      ]
    ],
    "steps": [
      {
        "at": 2,
        "verb": "Sacar el cabo corto",
        "get": "Cabo con dos nudos",
        "result": "Puedes pasar un extremo por la argolla de proa y el otro por el banco. Deja un poco de holgura para nivelarlo.",
        "hint": "En la esquina inferior derecha hay una madeja grande. Examínala."
      },
      {
        "at": 0,
        "verb": "Asegurar la proa",
        "use": "Cabo con dos nudos",
        "result": "La maqueta deja de oscilar. Para bajarla necesitas escoger los listones que igualen el peso del saco.",
        "hint": "Selecciona el cabo y ve a la pieza curva de la izquierda."
      },
      {
        "at": 1,
        "verb": "Nivelar el banco",
        "puzzle": {
          "type": "balance",
          "q": "El saco pesa trece unidades. Los dos ganchos están a la misma distancia del centro. Elige las tablas que lo equilibren.",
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
        "result": "La proa se posa en su apoyo. El larguero del fondo deja a la vista un cajón estrecho.",
        "hint": "Examina el banco del fondo. Vuelve a las tablas y busca una combinación de tres pesos."
      },
      {
        "at": 3,
        "verb": "Deslizar el cajón",
        "result": "Dentro hay una maqueta más pequeña envuelta en tela. En la cubierta lleva pintado medio sol.",
        "hint": "Ve al banco del fondo ahora que las tablas han bajado."
      }
    ],
    "end": "El carpintero regresa sin aliento. Al ver el dibujo vuelve a cerrar el cajón. «Esa es la barca que juramos no construir».",
    "name": "La barca del sol partido",
    "art": "/mundo-46.webp"
  },
  {
    "id": 47,
    "intro": "La portadora de la lámpara quiere guardar el perfil de Neryt antes de que se agote el aceite. Averigua qué dibujos puede reunir en una misma lámina.",
    "spots": [
      [
        "Corona",
        24,
        28,
        "La parte superior del tocado queda fuera del dibujo cuando la lámpara se inclina. La portadora solo acepta perfiles completos."
      ],
      [
        "Base del busto",
        24,
        86,
        "Un estuche de dibujo guarda una hoja fina de lino. Su borde inferior lleva dos marcas para sujetarla a la pared."
      ],
      [
        "Lámpara",
        46,
        84,
        "La portadora anota la altura de la mecha en cada ensayo. Solo pueden compararse dibujos tomados a la misma altura que la llama actual, tres marcas."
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
        "result": "La portadora sujeta la tela. Tienes una copia completa que mira a la derecha. Ahora toca buscar las otras tomas compatibles.",
        "hint": "Lleva la lámina de lino al perfil que se proyecta en la pared."
      },
      {
        "at": 2,
        "verb": "Comparar las tomas",
        "puzzle": {
          "type": "pick",
          "q": "Selecciona todos los perfiles completos que miren a la derecha y se hayan trazado a la altura de la llama actual.",
          "options": [
            "A · Derecha, completo, altura 3",
            "B · Derecha, sin corona, altura 3",
            "C · Izquierda, completo, altura 3",
            "D · Derecha, completo, altura 2",
            "E · Derecha, completo, altura 3, tinta roja"
          ],
          "answer": [
            0,
            4
          ]
        },
        "result": "Al superponer las copias, las dos coronas coinciden casi por completo. En el borde asoma una raya.",
        "hint": "Regresa a la lámpara. Cuenta tres marcas de altura y descarta los dibujos invertidos o incompletos."
      },
      {
        "at": 0,
        "verb": "Seguir el borde",
        "result": "La raya continúa sobre el tocado. Es un pequeño surco que el escultor rellenó con pigmento.",
        "hint": "Compara el extremo superior de la corona con la línea del dibujo."
      }
    ],
    "end": "La portadora apaga la lámpara. La raya de la corona sigue brillando en la oscuridad.",
    "name": "La sombra que dejó la reina",
    "art": "/mundo-47.webp"
  },
  {
    "id": 48,
    "intro": "Tres custodios esperan para entrar en el santuario. Debes hacer llegar la primera luz del día hasta la marca de reunión, antes de que el sol se eleve.",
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
        "El orificio del disco deja pasar un rayo muy fino. Aún no llega a la marca de reunión."
      ],
      [
        "Haz sobre el suelo",
        50,
        90,
        "El suelo lleva una red de canales con espejos en los cruces. Varias celdas están cegadas por arena."
      ],
      [
        "Cuenco derecho",
        79,
        65,
        "Un pequeño soporte aguarda una placa reflectante en la última parada del rayo. Tres anillas descansan a su lado."
      ]
    ],
    "steps": [
      {
        "at": 1,
        "verb": "Seguir el rayo",
        "result": "El hilo de luz baja en vertical hasta el primer canal. Cada espejo del suelo permite dirigirlo hacia una celda vecina.",
        "hint": "Busca el origen de la luz en el centro del disco dorado."
      },
      {
        "at": 2,
        "verb": "Orientar los espejos",
        "puzzle": {
          "type": "route",
          "q": "Conduce el haz por la red hasta el soporte de la derecha. Evita la arena. Los espejos solo desvían el rayo en ángulo recto o lo dejan seguir de frente.",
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
        "result": "Una muesca indica la orientación. La cara brillante debe mirar hacia el disco desde el cuenco derecho.",
        "hint": "Mira en el cuenco izquierdo, al otro lado de la sala."
      },
      {
        "at": 3,
        "verb": "Devolver la luz",
        "use": "Espejo de metal",
        "result": "Sobre la piedra aparece un círculo de luz. Los tres custodios entran y depositan sus anillas en él.",
        "hint": "Selecciona el espejo de metal y encájalo en el soporte del cuenco derecho."
      }
    ],
    "end": "Las tres anillas proyectan cuatro círculos. La custodia de mayor edad señala el que sobra y te hace sitio entre los demás.",
    "name": "Cuando despierte el disco",
    "art": "/mundo-48.webp"
  }
];
