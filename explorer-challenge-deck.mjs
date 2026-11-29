// Server-side answer keys. The client receives only the authorized role, in shuffled order.
const specimens = {
  1: {
    category: "Materiales", location: "Alféizar exterior",
    description: "La pizarra se separa en láminas y se ha usado en cubiertas para evacuar la lluvia.",
    A: {
      clue: "Una arista rota deja ver capas finísimas superpuestas. La lluvia oscurece su gris uniforme.",
      names: ["Pizarra","Granito","Ladrillo"],
      signs: ["Capas finas y grises","Granos claros y oscuros entrelazados","Pasta rojiza con poros"]
    },
    B: {
      prompt: "Al repetir el ensayo con otra esquirla del alféizar, ¿qué comportamiento esperarías?",
      clue: "Las dos mitades del borde se separaron dejando caras planas que siguen la misma orientación. La bandeja quedó limpia, sin granos ni astillas curvas.",
      names: ["Separación en láminas","Desgranamiento","Fractura curva"],
      signs: ["Las nuevas caras quedan planas y paralelas","Los cristales se desprenden por separado","La superficie rota dibuja ondas concéntricas"]
    }
  },
  2: {
    category: "Objetos y materiales", location: "Mostrador del hotel",
    description: "El timbre permitía al huésped llamar a recepción.",
    A: {
      clue: "El pequeño botón de la cúpula baja y vuelve a subir. Algo golpea la campana desde dentro.",
      names: ["Timbre de sobremesa","Cerradura","Aldaba"],
      signs: ["Cúpula con botón de retorno","Ojo de llave y pestillo","Argolla que golpea una placa vertical"]
    },
    B: {
      prompt: "¿Qué mecanismo explica el sonido al apretar la pieza?",
      clue: "La base sigue quieta. Al empujar el pulsador, una pieza interior toca la cúpula y enseguida se aparta.",
      names: ["Percusión","Fricción","Soplado"],
      signs: ["Una pieza móvil golpea el metal por dentro","Dos superficies estriadas rozan entre sí","El aire pasa por una lengüeta"]
    }
  },
  3: {
    category: "Objetos y materiales", location: "Portaequipajes del vagón",
    description: "La etiqueta acompañaba a la maleta hasta su destino.",
    A: {
      clue: "Una cartulina tiene un ojal reforzado. Conserva el cordel que la abrazaba al asa.",
      names: ["Etiqueta de equipaje","Billete de asiento","Tarjeta postal"],
      signs: ["Ojal con cordel de sujeción","Fila y plaza impresas en el anverso","Dirección postal junto a una estampilla"]
    },
    B: {
      prompt: "¿Qué comprobación podría hacer el personal de la estación con este registro?",
      clue: "Una esquina perforada lleva un hilo. En el reverso hay casillas para nombre y destino, sin número de asiento ni importe de franqueo.",
      names: ["Relacionar una maleta con su destinatario","Asignar asiento a un viajero","Calcular el franqueo de una carta"],
      signs: ["El nombre y el destino siguen atados al asa","El número de coche coincide con el de la butaca","El sello indica el importe pagado"]
    }
  },
  4: {
    category: "Objetos y materiales", location: "Cabina de emisión",
    description: "La bobina conserva la cinta que recorría los cabezales de la emisora.",
    A: {
      clue: "Una tira parda y flexible sale de varias vueltas de cinta alrededor de un eje.",
      names: ["Bobina de cinta","Disco de vinilo","Cilindro de cera"],
      signs: ["Tira flexible enrollada","Surco tallado sobre un disco rígido","Superficie grabada sobre un cilindro"]
    },
    B: {
      prompt: "¿Qué parte del soporte recoge la grabación al rebobinar?",
      clue: "Dos platos ligeros están unidos por un eje corto. Al girarlos juntos, la tira flexible se recoge en el espacio entre ambos.",
      names: ["El núcleo central","El surco en espiral","La cara exterior de un cilindro"],
      signs: ["La tira forma vueltas entre dos platos","La aguja recorre un surco en un disco macizo","El sonido está grabado sobre un tambor de cera"]
    }
  },
  5: {
    category: "Símbolos", location: "Pasarela del muelle",
    description: "La rosa ayuda a orientar las cartas y a comunicar rumbos.",
    A: {
      clue: "Una estrella de puntas alternas está rodeada por letras N, E, S y O.",
      names: ["Rosa de los vientos","Escala de mareas","Marca de calado"],
      signs: ["Letras de los cuatro rumbos","Líneas de nivel sobre un poste","Cifras en el costado de un casco"]
    },
    B: {
      prompt: "¿Qué lectura puede trasladarse del dibujo a la carta?",
      clue: "Cada punta prolonga una dirección. Al alinear la punta del norte con el meridiano, las demás quedan orientadas sobre la carta.",
      names: ["Un rumbo","Una altura de agua","Una profundidad bajo la quilla"],
      signs: ["Una punta coincide con el norte de la carta","La marca de nivel sube por un poste","Una escala mide la parte sumergida del casco"]
    }
  },
  6: {
    category: "Objetos y materiales", location: "Mesa de examen de lotes",
    description: "La cadena permitía sujetar el reloj al chaleco.",
    A: {
      clue: "Una caja circular con tapa guarda dos agujas. La corona superior lleva una anilla pequeña.",
      names: ["Reloj de bolsillo","Broche","Gemelo"],
      signs: ["Esfera con agujas y corona","Aguja larga con cierre trasero","Dos botones unidos por un vástago"]
    },
    B: {
      prompt: "¿Qué impedía que la pieza cayera al sacarla para consultarla?",
      clue: "Tras el cristal se ve una esfera. De la anilla de la caja sale una serie de eslabones que llega hasta el chaleco.",
      names: ["Una cadena de sujeción","Un cierre de dos mordazas","Un pasador de ojal doble"],
      signs: ["Un eslabón enlaza con una anilla de la caja","Dos dientes aprietan el tejido","Un eje atraviesa ambos puños"]
    }
  },
  7: {
    category: "Objetos y materiales", location: "Mesa de copias fotográficas",
    description: "La película negativa sirve para obtener copias positivas.",
    A: {
      clue: "El soporte es una tira translúcida con perforaciones a ambos lados. Una luz aparece oscura.",
      names: ["Negativo fotográfico","Postal impresa","Hoja de contactos"],
      signs: ["Perforaciones junto a los fotogramas","Puntos de tinta sobre cartulina","Varias imágenes positivas en un papel"]
    },
    B: {
      prompt: "Al preparar una copia positiva, ¿qué transformación debe aplicarse a los tonos?",
      clue: "La tira conserva el orden de las tomas. A contraluz, el cielo de todos los fotogramas es oscuro y los objetos en sombra se ven claros.",
      names: ["Invertir luces y sombras","Invertir izquierda y derecha","Intercambiar el primer y el último fotograma"],
      signs: ["El cielo luminoso aparece oscuro en la película","Las letras aparecen escritas al revés","Los números de toma retroceden"]
    }
  },
  8: {
    category: "Plantas", location: "Bancal del sendero",
    description: "El helecho produce esporas en estructuras que pueden verse en el reverso de sus hojas.",
    A: {
      clue: "Cada fronda se divide en pequeñas láminas a los dos lados de un tallo central.",
      names: ["Helecho","Hiedra","Rosal"],
      signs: ["Fronda dividida en pequeñas láminas","Lóbulos unidos en una sola lámina","Folíolos con pequeñas espinas en la rama"]
    },
    B: {
      prompt: "¿Qué buscaría el vivero en las manchas del reverso?",
      clue: "La nota del vivero indica que esta planta se reproduce por esporas. Los puntitos pardos forman hileras en el envés de las frondas.",
      names: ["Estructuras con esporas","Capullos de flor","Bases de espinas"],
      signs: ["Los puntos se agrupan bajo los segmentos de la fronda","Los brotes nacen en el extremo de cada tallo","Los salientes leñosos apuntan hacia fuera"]
    }
  },
  9: {
    category: "Objetos y materiales", location: "Mesa de la entrada familiar",
    description: "El lacre conserva la impresión del sello que cerraba el sobre.",
    A: {
      clue: "Una gota endurecida fija la solapa del sobre. En su superficie quedó la huella de un anillo.",
      names: ["Lacre de sello","Tiza","Papel carbón"],
      signs: ["Gota endurecida sobre la solapa","Polvo blanco que se borra al rozarlo","Capa de pigmento en una lámina flexible"]
    },
    B: {
      prompt: "¿Qué alteración indicaría que se abrió el sobre después del sellado?",
      clue: "El material rojo une la solapa y el cuerpo del sobre. Las iniciales quedan a ambos lados de la fractura cuando se separan los bordes.",
      names: ["Rotura del cierre","Borrado de una anotación","Desprendimiento de una hoja de copia"],
      signs: ["La línea de apertura atraviesa el relieve de iniciales","El texto escrito a lápiz deja una mancha gris","La hoja inferior conserva caracteres transferidos"]
    }
  },
  10: {
    category: "Plantas", location: "Arreglo del salón",
    description: "La rama de olivo formaba parte del arreglo de mesa.",
    A: {
      clue: "La ramita lleva hojas estrechas enfrentadas y un pequeño fruto oval que comienza a oscurecer.",
      names: ["Rama de olivo","Rama de pino","Hoja de parra"],
      signs: ["Hojas estrechas enfrentadas","Agujas finas agrupadas por pares","Hoja ancha con lóbulos y zarcillos"]
    },
    B: {
      prompt: "¿En qué cara de la hoja tomarías una muestra para comparar el brillo plateado?",
      clue: "La ficha compara dos caras de la misma hoja: la superior es verde y la inferior, lisa y plateada. La ramita conserva un fruto oval.",
      names: ["En el envés","En el haz","En el borde cortado"],
      signs: ["Al girar la lámina, el verde deja paso al plateado","El brillo se concentra en el corte del pecíolo","La cara que recibe más luz sigue plateada"]
    }
  },
  11: {
    category: "Símbolos", location: "Vitrina del club",
    description: "El caballo es la pieza que puede saltar por encima de otras.",
    A: {
      clue: "La silueta de la pieza tiene crin y hocico. Su diagrama de movimientos dibuja una L.",
      names: ["Caballo de ajedrez","Torre de ajedrez","Alfil de ajedrez"],
      signs: ["Crin y movimiento en L","Remate con almenas y línea recta","Mitra con ranura y diagonal"]
    },
    B: {
      prompt: "¿Qué recurso táctico permite la pieza según su ficha?",
      clue: "El diagrama dibuja una L. Una casilla intermedia está ocupada y sin embargo la casilla final sigue señalada como destino posible.",
      names: ["Saltar una pieza intermedia","Avanzar por una columna despejada","Recorrer una diagonal sin obstáculos"],
      signs: ["El trayecto termina al otro lado de una casilla ocupada","La jugada exige que toda la fila esté vacía","El inicio y el destino están en una diagonal"]
    }
  },
  12: {
    category: "Objetos y materiales", location: "Sala del reloj municipal",
    description: "El péndulo proporciona una referencia regular al mecanismo del reloj.",
    A: {
      clue: "Una varilla con un peso al pie oscila a derecha e izquierda con cadencia regular.",
      names: ["Péndulo","Polea","Manivela"],
      signs: ["Peso inferior que oscila","Rueda acanalada con una cuerda","Empuñadura que gira en torno a un eje"]
    },
    B: {
      prompt: "¿Qué medida proporciona el movimiento que describe la ficha?",
      clue: "El extremo alto permanece sujeto. El peso inferior vuelve al mismo punto tras cada recorrido y los retornos siguen una cadencia regular.",
      names: ["Un intervalo repetible","El sentido de giro de una rueda","La altura alcanzada por una cuerda"],
      signs: ["El peso recorre el mismo arco de ida y vuelta","Una manivela completa vueltas en un solo sentido","Una marca asciende al enrollarse el cabo"]
    }
  },
  13: {
    category: "Animales", location: "Pilote del embarcadero",
    description: "El mejillón se fija al sustrato con filamentos de biso.",
    A: {
      clue: "Dos valvas oscuras, alargadas y cerradas, cuelgan juntas del pilote con filamentos resistentes.",
      names: ["Mejillón","Caracol","Cangrejo"],
      signs: ["Dos valvas oscuras y alargadas","Una sola concha enrollada","Caparazón con patas articuladas"]
    },
    B: {
      prompt: "¿Qué mantiene al animal en el pilote cuando cambia la marea?",
      clue: "Bajo la marca de marea se agrupan varias conchas. Entre la madera y la base del racimo se distinguen hebras tensas, sin patas ni pinzas.",
      names: ["Un haz de filamentos","Una pinza articulada","El borde de una concha enrollada"],
      signs: ["Varios hilos salen del racimo hacia el soporte","Dos dedos rígidos rodean la madera","La espiral encaja en un hueco del pilote"]
    }
  },
  14: {
    category: "Materiales", location: "Mesa de la cúpula",
    description: "El cobre dio nombre a la cúpula del observatorio.",
    A: {
      clue: "El borde pulido del aro tiene un tono rojizo metálico. En el exterior queda una pátina verde.",
      names: ["Cobre","Pizarra","Vidrio"],
      signs: ["Metal rojizo con pátina verde","Superficie gris separable en hojas","Canto traslúcido sin brillo metálico"]
    },
    B: {
      prompt: "¿Dónde compararías el color del metal con la ficha del taller?",
      clue: "El registro de taller identifica el aro como Cu. En la zona exterior queda una costra verde y opaca, mientras que el borde recién pulido muestra un brillo cálido.",
      names: ["En el borde pulido","En la pátina exterior","En un reflejo del cristal de la vitrina"],
      signs: ["La superficie recién expuesta conserva un brillo rojizo","La capa verde se mantiene intacta","El reflejo cambia al mover la lámpara"]
    }
  },
  15: {
    category: "Plantas", location: "Vivero de las terrazas",
    description: "La orquídea de las Terrazas de Musgo conserva el labelo que permitió reconocerla.",
    A: {
      clue: "La flor tiene una pieza inferior que se abre como un pequeño labio. El cartel del vivero llama labelo a ese pétalo.",
      names: ["Orquídea","Helecho","Musgo"],
      signs: ["Pétalo inferior en forma de labio","Puntos pardos en hojas sin flor","Almohadilla de tallos diminutos sin pétalos"]
    },
    B: {
      prompt: "¿Qué parte de la flor señalarías en el esquema del vivero?",
      clue: "En el esquema se llama labelo al pétalo modificado que forma un labio. La flor tiene simetría bilateral y una de sus piezas inferiores sobresale.",
      names: ["El labelo","El pedúnculo","Una raíz aérea"],
      signs: ["Uno de los pétalos forma una plataforma inferior","Un tallo sostiene toda la flor por debajo","Un cordón sale de la base de la planta"]
    }
  },
  16: {
    category: "Materiales", location: "Borde del andén",
    description: "El balasto sostiene la vía y deja que el agua drene.",
    A: {
      clue: "Bajo las traviesas hay piedras sueltas, angulosas y de tamaño semejante; entre ellas pasa el agua.",
      names: ["Balasto","Mortero","Adobe"],
      signs: ["Piedras sueltas bajo las traviesas","Masa continua que une los áridos","Bloque de tierra con fibras vegetales"]
    },
    B: {
      prompt: "¿Qué explica que el lecho de la vía permita el paso de agua?",
      clue: "Las piedras encajan por sus aristas, pero no están cementadas. El agua sale por los espacios que quedan entre ellas.",
      names: ["Huecos entre fragmentos","Poros de una masa continua","Una capa vegetal absorbente"],
      signs: ["El agua atraviesa las juntas entre piedras independientes","La muestra forma un bloque con burbujas cerradas","El agua queda retenida en fibras de paja"]
    }
  },
  17: {
    category: "Símbolos", location: "Patio de la cantera",
    description: "El reloj de sol convierte la posición de una sombra en una lectura horaria.",
    A: {
      clue: "Una varilla fija proyecta sombra sobre líneas con números de horas.",
      names: ["Reloj de sol","Veleta","Plomada"],
      signs: ["Sombra proyectada sobre horas","Flecha que gira con el viento","Peso que cuelga alineado con el suelo"]
    },
    B: {
      prompt: "¿Qué elemento se desplaza por la escala mientras pasa el día?",
      clue: "El índice está fijado a la placa. Al cambiar la luz, la zona oscura cae sobre otra graduación aunque no se mueva la varilla.",
      names: ["La sombra del índice","La punta de la varilla","Una aguja impulsada por el viento"],
      signs: ["La posición del límite oscuro cambia con la luz","El soporte gira dentro de su casquillo","Una ráfaga hace avanzar la marca"]
    }
  },
  18: {
    category: "Objetos y materiales", location: "Puesto del zoco",
    description: "Las pesas permiten comparar la masa de la mercancía.",
    A: {
      clue: "Un bloque macizo lleva una marca de gramos. Su base plana encaja en un platillo.",
      names: ["Pesa de balanza","Dedal","Cascabel"],
      signs: ["Masa marcada en gramos","Copa hueca para proteger el dedo","Esfera hueca con un badajo suelto"]
    },
    B: {
      prompt: "¿Qué magnitud compara el tendero en el platillo?",
      clue: "Una pieza compacta descansa en el platillo. El tendero añade mercancía al otro lado y busca el equilibrio con el patrón marcado en gramos.",
      names: ["La masa","El volumen","La longitud"],
      signs: ["La pieza se coteja con otra marcada en gramos","Se compara el nivel con marcas de capacidad","La lectura se toma entre dos rayas de una regla"]
    }
  },
  19: {
    category: "Materiales", location: "Barandilla del puente",
    description: "Los cordones trenzados distribuyen el esfuerzo a lo largo del cable.",
    A: {
      clue: "Al cortar una muestra del taller se ven varios haces de alambre retorcidos unos sobre otros.",
      names: ["Cable trenzado","Cadena","Vara de madera"],
      signs: ["Haces de alambre retorcidos","Eslabones que se cruzan de dos en dos","Vetas continuas en una pieza maciza"]
    },
    B: {
      prompt: "¿Qué construcción permite distinguir la muestra de una cadena?",
      clue: "La lupa permite seguir una hebra mientras rodea el eje y continúa hacia el extremo. No hay aros independientes ni superficies de encolado.",
      names: ["Cordones retorcidos entre sí","Anillos enlazados uno a uno","Listones encolados"],
      signs: ["Las hebras recorren la longitud en hélice continua","Las uniones forman óvalos separados","Las capas rectas acaban en juntas planas"]
    }
  },
  20: {
    category: "Minerales", location: "Vitrina de la gruta",
    description: "La cartela vincula la muestra de calcita con los depósitos de la gruta.",
    A: {
      clue: "La etiqueta de la vitrina registra carbonato cálcico. Una muestra partida enseña caras planas inclinadas.",
      names: ["Calcita","Cuarzo","Obsidiana"],
      signs: ["Carbonato cálcico registrado","Ficha de sílice y prisma cristalino","Masa vítrea de fractura curva"]
    },
    B: {
      prompt: "¿Qué composición respalda la ficha de análisis?",
      clue: "La cartela distingue el carbonato de calcio, CaCO₃, de la sílice, SiO₂, y de un vidrio volcánico. El análisis anota CaCO₃.",
      names: ["Carbonato de calcio","Dióxido de silicio","Vidrio volcánico"],
      signs: ["La fórmula incluye Ca y el grupo CO₃","El informe solo registra SiO₂","El informe describe una masa vítrea volcánica"]
    }
  },
  21: {
    category: "Plantas", location: "Mesa de semillas",
    description: "La vaina contenía semillas alineadas que se soltaron al madurar.",
    A: {
      clue: "La envoltura se divide en dos mitades alargadas. Quedan semillas redondas alineadas en una costura.",
      names: ["Vaina de leguminosa","Piña de conífera","Bellota"],
      signs: ["Semillas alineadas en una costura","Escamas leñosas superpuestas","Una sola semilla bajo una cúpula"]
    },
    B: {
      prompt: "¿Qué disposición de semillas reconstruye la costura de la envoltura?",
      clue: "La envoltura se abrió por dos bordes. En una de las mitades se repite la misma marca pequeña a intervalos sobre una sola línea.",
      names: ["Una hilera longitudinal","Varias coronas concéntricas","Un núcleo único central"],
      signs: ["Las cicatrices se alinean junto a un borde","Cada escama conserva una marca radial","Solo queda un alojamiento ancho en el centro"]
    }
  },
  22: {
    category: "Minerales", location: "Orilla de las salinas",
    description: "La halita es la forma mineral del cloruro de sodio.",
    A: {
      clue: "Sobre el borde evaporado quedan pequeños cubos transparentes. La hoja de muestra dice cloruro de sodio.",
      names: ["Halita","Mica","Azufre"],
      signs: ["Cristales cúbicos de sal","Láminas brillantes que se separan","Cristales amarillos sin caras cúbicas"]
    },
    B: {
      prompt: "¿Qué sustancia dejó la evaporación según el análisis?",
      clue: "La clave del laboratorio relaciona NaCl con cloruro de sodio, CaSO₄ con sulfato de calcio y S con azufre. Los cubos del borde llevan el código NaCl.",
      names: ["Cloruro de sodio","Sulfato de calcio","Azufre elemental"],
      signs: ["La etiqueta contiene Na y Cl","La ficha indica Ca y un grupo sulfato","El análisis presenta un solo elemento S"]
    }
  },
  23: {
    category: "Objetos y materiales", location: "Cornisa del anfiteatro",
    description: "La veleta del collado indica la procedencia del viento.",
    A: {
      clue: "Una flecha con cola gira alrededor de un eje vertical. Bajo ella hay letras cardinales.",
      names: ["Veleta","Reloj de arena","Anemómetro de cazoletas"],
      signs: ["Flecha giratoria sobre rumbos","Cazoletas que acumulan vueltas","Dos bulbos con un paso estrecho"]
    },
    B: {
      prompt: "¿Qué dato se puede registrar mirando la flecha?",
      clue: "La flecha se orienta y queda quieta sobre una letra cardinal. No hay copas de giro continuo ni contador de tiempo.",
      names: ["Procedencia del viento","Velocidad del viento","Duración de una ráfaga"],
      signs: ["La punta se alinea con una letra cardinal","Se cuentan vueltas por segundo","Se mide cuánto tarda en vaciarse un depósito"]
    }
  },
  24: {
    category: "Materiales", location: "Mesa del patio",
    description: "El ámbar conserva inclusiones procedentes de la resina original.",
    A: {
      clue: "En la pieza translúcida de color miel quedó atrapado un pequeño resto vegetal. La cartela dice «resina fósil».",
      names: ["Ámbar","Bronce","Porcelana"],
      signs: ["Resina fósil translúcida","Metal opaco con pátina","Pasta cerámica esmaltada"]
    },
    B: {
      prompt: "¿Qué explica la inclusión vegetal dentro de la pieza?",
      clue: "La ficha describe resina que endureció durante mucho tiempo. La luz atraviesa la pieza dorada y el resto vegetal aparece debajo de su superficie.",
      names: ["Una captura en resina antes de endurecerse","Una impresión sobre arcilla cocida","Un grabado posterior en metal"],
      signs: ["El resto queda encapsulado bajo una superficie translúcida","Solo hay una huella hundida en la cara exterior","Los bordes de un surco cortan la pátina"]
    }
  },
  25: {
    category: "Materiales", location: "Muestrario de la pensión",
    description: "La lámina metálica del espejo devuelve la luz hacia quien mira.",
    A: {
      clue: "En el canto se ve vidrio transparente delante de una película metálica opaca que devuelve tu reflejo.",
      names: ["Espejo plateado","Cristal de ventana","Vidriera pintada"],
      signs: ["Película reflectante tras el vidrio","Vidrio transparente sin revestimiento","Paños coloreados ensamblados con plomo"]
    },
    B: {
      prompt: "¿Qué capa devuelve la imagen a quien mira?",
      clue: "En un desconchón de la cara posterior el vidrio sigue entero, pero desaparece el reflejo. La ficha identifica una película de plata en las zonas que aún reflejan.",
      names: ["La película metálica trasera","La pintura de color delantera","Una segunda ventana al fondo"],
      signs: ["Donde falta el revestimiento desaparece la imagen","Las figuras dependen de manchas de color en la cara vista","Al mover el marco aparece detrás otro paisaje"]
    }
  },
  26: {
    category: "Objetos y materiales", location: "Taller del carrusel",
    description: "La figura formaba parte de una montura del carrusel.",
    A: {
      clue: "La talla tiene un paso vertical para la barra central y carece de patines curvos.",
      names: ["Caballo de tiovivo","Caballito de balancín","Marioneta de caballo"],
      signs: ["Paso vertical para una barra","Patines curvos bajo las patas","Hilos de control fijados al lomo"]
    },
    B: {
      prompt: "¿Cómo se fijaba la figura durante el movimiento?",
      clue: "Hay un paso vertical y dos abrazaderas alineadas. Su posición coincide con el poste de una plataforma giratoria.",
      names: ["Sujeta a un poste de la plataforma","Apoyada sobre dos patines curvos","Suspendida de hilos de mando"],
      signs: ["Las dos abrazaderas coinciden con el recorrido del poste","El desgaste sigue dos arcos en contacto con el suelo","Las anillas quedan libres encima del lomo"]
    }
  },
  27: {
    category: "Objetos y materiales", location: "Cabina del Cine Niebla",
    description: "El empalme une dos tramos para que pasen por el proyector.",
    A: {
      clue: "Una tira de película tiene un corte recto cubierto por cinta. Las perforaciones quedan enfrentadas.",
      names: ["Empalme de película","Entrada de cine","Diapositiva suelta"],
      signs: ["Corte unido con cinta","Cartón de entrada con número de fila","Un único fotograma en un marco"]
    },
    B: {
      prompt: "¿Qué alineación había que conservar para que la unión pasara por el proyector?",
      clue: "A ambos lados del empalme continúan los fotogramas. Hasta la junta y después de ella los orificios laterales guardan la misma distancia entre sí.",
      names: ["El paso de las perforaciones","El color de dos escenas","El ancho de un marco de cartón"],
      signs: ["Los agujeros mantienen el intervalo al cruzar la junta","Ambas escenas usan el mismo decorado","Dos cartones se solapan ocultando el fotograma"]
    }
  },
  28: {
    category: "Símbolos", location: "Mostrador de la estafeta",
    description: "El matasellos deja constancia de la admisión y cancela el franqueo.",
    A: {
      clue: "Un círculo de tinta con lugar y fecha cruza el sello y el papel del sobre.",
      names: ["Matasellos","Marca de agua","Lacre liso"],
      signs: ["Tinta que cruza sello y sobre","Dibujo que solo aparece a contraluz","Impronta en una gota endurecida"]
    },
    B: {
      prompt: "¿Qué operación postal documenta esta marca?",
      clue: "El círculo de tinta atraviesa el borde del sello y continúa en el papel. Dentro aparecen el nombre de la oficina y el día de admisión.",
      names: ["Admitir el envío y cancelar el sello","Certificar el pago en destino","Cerrar la solapa con un sello privado"],
      signs: ["La oficina y la fecha se imprimen sobre el franqueo","Un recibo firmado acompaña al cobro final","Un relieve une los dos bordes de la solapa"]
    }
  },
  29: {
    category: "Objetos y materiales", location: "Pila del lavadero",
    description: "Las estrías facilitaban frotar el tejido en el lavadero.",
    A: {
      clue: "Una tabla inclinada lleva estrías paralelas y redondeadas. Se apoya contra el borde de la pila.",
      names: ["Tabla de lavar","Criba","Tabla de cortar"],
      signs: ["Estrías paralelas redondeadas","Orificios que dejan pasar el grano","Superficie plana con cortes de cuchillo"]
    },
    B: {
      prompt: "¿Qué movimiento produjo el desgaste de la tabla?",
      clue: "La zona más usada es la parte acanalada junto a la pila: los resaltes están suavizados. No hay agujeros ni surcos de corte.",
      names: ["Frotar una tela de ida y vuelta","Tamizar material en seco","Cortar repetidamente con una hoja"],
      signs: ["Las crestas redondeadas se pulen por contacto","Partículas se atascan en una malla","Incisiones estrechas atraviesan la veta"]
    }
  },
  30: {
    category: "Objetos y materiales", location: "Estante de la emisora",
    description: "La válvula formaba parte de la electrónica del receptor.",
    A: {
      clue: "Una ampolla de vidrio encierra varios electrodos y un filamento. La base tiene varias patillas.",
      names: ["Válvula de radio","Fusible de cerámica","Altavoz"],
      signs: ["Electrodos dentro de una ampolla","Tubo cerámico con dos casquillos","Cono flexible montado frente a un imán"]
    },
    B: {
      prompt: "¿Qué conjunto representa el esquema dentro de la envoltura?",
      clue: "El esquema del receptor dibuja una ampolla al vacío. En ella hay un filamento junto a varios electrodos, con conexiones separadas a la base.",
      names: ["Filamento y electrodos","Lámina fusible entre tapas","Membrana y bobina móvil"],
      signs: ["Varios conductores internos llegan a patillas distintas","Un solo puente fino une dos bornes","Una espira está unida a un cono flexible"]
    }
  },
  31: {
    category: "Objetos y materiales", location: "Mesa de maquetas",
    description: "El escalímetro sirve para leer dimensiones de planos y maquetas.",
    A: {
      clue: "La regla triangular ofrece varias graduaciones. Una arista indica 1:50 y otra 1:100.",
      names: ["Escalímetro","Compás","Plomada"],
      signs: ["Regla con varias escalas","Dos brazos ajustados mediante bisagra","Peso suspendido de un hilo"]
    },
    B: {
      prompt: "¿Qué arista usarías para leer sin convertir las medidas de un plano a escala 1:100?",
      clue: "La regla tiene varias caras. El plano lleva 1:100 y, en dos aristas diferentes, pueden leerse 1:50 y 1:100. Cada graduación ya traduce la medida a su escala.",
      names: ["La graduada 1:100","La graduada 1:50","El lomo sin graduar"],
      signs: ["La inscripción de la cara coincide con la escala del plano","Las dos escalas tienen el mismo número de marcas","Basta con que la arista sea la más larga"]
    }
  },
  32: {
    category: "Símbolos", location: "Vía del apeadero",
    description: "La señal de brazo transmite una indicación mediante su posición.",
    A: {
      clue: "Una palanca mueve un brazo pintado que se ve desde la vía. El eje queda fijado a un poste.",
      names: ["Señal mecánica de brazo","Aguja de reloj","Veleta"],
      signs: ["Brazo ferroviario articulado","Dos agujas sobre una esfera","Flecha orientada por una cola móvil"]
    },
    B: {
      prompt: "¿Qué cambio visible transmite la indicación a la vía?",
      clue: "El poste permanece fijo. La persona que maneja la palanca baja el brazo y así cambia la indicación visible desde la vía.",
      names: ["La inclinación del brazo","La hora que marca una esfera","La orientación de una flecha al viento"],
      signs: ["El movimiento de la palanca baja el extremo del brazo","La posición cambia regularmente sin intervención","La ráfaga alinea una cola con el viento"]
    }
  },
  33: {
    category: "Plantas", location: "Banco del invernadero",
    description: "La hiedra se sujeta a las superficies mediante raíces adventicias.",
    A: {
      clue: "La planta trepa por la pared mediante pequeñas raíces adherentes. Las hojas jóvenes muestran lóbulos.",
      names: ["Hiedra","Junco","Rosal"],
      signs: ["Raicillas adheridas a la pared","Tallos huecos y verticales","Espinas curvas en un tallo de rosal"]
    },
    B: {
      prompt: "¿Qué órgano permite que el tallo se fije al muro?",
      clue: "A lo largo del tallo leñoso se ven puntos de anclaje formados por raicillas. El muro es plano: no hay un alambre que puedan rodear.",
      names: ["Raíces adherentes","Espinas curvadas","Zarcillos enrollados"],
      signs: ["Raicillas cortas permanecen pegadas al ladrillo","Los ganchos solo se traban en salientes","Un filamento rodea un soporte estrecho"]
    }
  },
  34: {
    category: "Objetos y materiales", location: "Sala de campanas",
    description: "El badajo hace vibrar la campana al golpearla.",
    A: {
      clue: "La pieza de hierro cuelga dentro de la campana. Su extremo engrosado lleva marcas de golpe.",
      names: ["Badajo","Clavija de órgano","Maza de piedra"],
      signs: ["Extremo golpeador suspendido","Espiga fija en una tabla del órgano","Piedra que golpea desde el exterior"]
    },
    B: {
      prompt: "¿Qué contacto origina el sonido?",
      clue: "El vástago cuelga dentro del vaso de bronce. Su zona engrosada describe un arco hasta la pared, justo donde aparecen las marcas de impacto.",
      names: ["El golpe interior contra el bronce","El roce continuo contra una cuerda","El aire que atraviesa una lengüeta"],
      signs: ["La zona golpeada coincide con el arco del vástago","La superficie lleva un surco recto y continuo","El paso del aire abre una ranura estrecha"]
    }
  },
  35: {
    category: "Objetos y materiales", location: "Brocal del aljibe",
    description: "La polea guía la cuerda al subir y bajar el cubo.",
    A: {
      clue: "Una rueda acanalada deja pasar la cuerda del cubo. Su eje descansa entre dos soportes.",
      names: ["Polea de pozo","Engranaje","Cerradura"],
      signs: ["Rueda con garganta para cuerda","Dientes que encajan en otra rueda","Ojo de llave y pestillo móvil"]
    },
    B: {
      prompt: "¿Qué función cumple la garganta de la rueda?",
      clue: "La cuerda rodea el borde de una rueda sin dientes. Al subir el cubo, el cabo cambia de dirección sin salirse de ese canal.",
      names: ["Guiar el cabo al cambiar de dirección","Engranar con otra rueda dentada","Bloquear la apertura de una tapa"],
      signs: ["La cuerda se asienta en un canal continuo del borde","Un diente entra en el hueco de la rueda contigua","Un pasador cruza una ranura cerrada"]
    }
  },
  36: {
    category: "Objetos y materiales", location: "Mesa del padrón",
    description: "El secante protegía las páginas del registro de manchas de tinta.",
    A: {
      clue: "Sobre la hoja porosa aparecen letras de tinta en espejo. El soporte absorbió el exceso de una firma.",
      names: ["Papel secante","Papel carbón","Papel vegetal"],
      signs: ["Firmas absorbidas en espejo","Una cara recubierta de pigmento","Lámina transparente para repasar líneas"]
    },
    B: {
      prompt: "¿Qué proceso deja la firma invertida en esta segunda hoja?",
      clue: "El papel mate se apoyó sobre la firma fresca. No tenía pigmento propio y aun así conservó la imagen invertida al levantarlo.",
      names: ["Absorción de tinta húmeda","Transferencia de un pigmento de copia","Transparencia por calco"],
      signs: ["La hoja porosa retira el exceso cuando se apoya","La cara entintada del soporte deja su propio color","La línea se ve solo mientras las hojas coinciden"]
    }
  },
  37: {
    category: "Objetos arqueológicos", location: "Atracadero de la barca",
    description: "La réplica permite observar cómo se transmitía el esfuerzo al agua.",
    A: {
      clue: "La pieza tiene una pala ancha en un extremo y empuñadura redonda en el otro; se conserva su gemela.",
      names: ["Réplica de remo","Réplica de ancla","Réplica de timón fijo"],
      signs: ["Pala y empuñadura en la misma pieza","Uñas preparadas para el fondeo","Pala fija a un eje de popa"]
    },
    B: {
      prompt: "¿Qué acción explica las marcas de roce del mango?",
      clue: "El mango roza en un punto de la borda; la pala ancha se mueve a un lado del casco. La colección conserva otra pieza equivalente para el lado contrario.",
      names: ["Impulsar la barca desde la borda","Fondear la embarcación","Mantener fijo el rumbo desde la popa"],
      signs: ["La pieza pivotaba en el apoyo al mover su pala","Una uña se clavaba en el fondo","Un eje vertical quedaba fijado a la popa"]
    }
  },
  38: {
    category: "Objetos arqueológicos", location: "Mesa de medición",
    description: "La clepsidra medía intervalos mediante el paso del agua.",
    A: {
      clue: "El recipiente graduado conserva un pequeño orificio para el agua. Las marcas interiores forman una escala.",
      names: ["Réplica de clepsidra","Reloj de arena","Cuenco de ofrendas"],
      signs: ["Marcas de nivel de agua","Dos depósitos de arena unidos por un cuello","Cuenco liso sin escala ni salida"]
    },
    B: {
      prompt: "¿Qué variable se usa para leer el intervalo transcurrido?",
      clue: "La ficha explica que el agua pasa por un orificio pequeño. El interior del vaso tiene marcas a distintas alturas y no hay agujas.",
      names: ["El nivel del agua","La altura de un montón de arena","El ángulo de una aguja"],
      signs: ["La superficie del líquido cruza marcas interiores","Los granos se acumulan en el bulbo inferior","Una rueda dentada hace avanzar la esfera"]
    }
  },
  39: {
    category: "Símbolos", location: "Muestrario de inscripciones",
    description: "El cartucho permite reconocer visualmente un grupo de signos asociado a un nombre real.",
    A: {
      clue: "Un contorno oval y alargado remata en un trazo recto. En el interior cabe un grupo de signos.",
      names: ["Cartucho","Espiral","Zigzag"],
      signs: ["Óvalo cerrado con remate recto","Curva abierta que gira sobre sí misma","Línea quebrada de tramos sucesivos"]
    },
    B: {
      prompt: "¿Qué señalan los límites del marco en la transcripción?",
      clue: "La cartela explica que los nombres reales se escribían dentro de un marco alargado. Los demás signos del texto continúan por fuera.",
      names: ["Los signos de un nombre real","El inicio de una nueva columna","El final de toda la inscripción"],
      signs: ["El óvalo envuelve solo un grupo de signos","Una raya separa dos columnas completas","El remate corta todas las líneas de escritura"]
    }
  },
  40: {
    category: "Materiales", location: "Telar del taller",
    description: "El telar conserva una muestra del tejido y de la fibra de la que procede.",
    A: {
      clue: "El muestrario conserva tallos largos y un haz de fibras paralelas extraídas de su interior. No se ve rizo de vellón ni rastro de capullo.",
      names: ["Lino","Lana","Seda"],
      signs: ["Fibras vegetales del tallo","Mechones animales cortos y rizados","Filamento continuo extraído de un capullo"]
    },
    B: {
      prompt: "¿De dónde se extrajo la fibra que acompaña al tejido?",
      clue: "La etiqueta indica origen vegetal y acompaña la muestra con el tallo del que se sacó la fibra. Las muestras contiguas se obtuvieron de vellón y capullo.",
      names: ["Del tallo de una planta","Del vellón de un animal","De un capullo de insecto"],
      signs: ["El muestrario conserva tallos junto a un haz de fibras","Aparecen mechones rizados sin restos de tallo","Un filamento se desenrolla de un capullo"]
    }
  },
  41: {
    category: "Símbolos", location: "Mesa de calcos de la capilla",
    description: "El calco recoge la forma de escarabajo del motivo tallado.",
    A: {
      clue: "La talla presenta seis patas y una línea longitudinal que separa dos cubiertas del ala.",
      names: ["Escarabajo","Halcón","Chacal"],
      signs: ["Seis patas y dorso oval","Pico curvo y plumas superpuestas","Hocico alargado y orejas erguidas"]
    },
    B: {
      prompt: "En el calco, ¿qué representan las dos cubiertas del dorso?",
      clue: "La guía llama élitros a las dos cubiertas rígidas que protegen las alas de este insecto. Una línea central separa las dos mitades del dorso en el calco.",
      names: ["Élitros protectores","Plumas de vuelo","Pliegues de una oreja"],
      signs: ["Las cubiertas se reúnen sobre las alas en una sutura central","Las barbas se alinean a ambos lados de una pluma","El reborde se abre junto a la cabeza"]
    }
  },
  42: {
    category: "Objetos y materiales", location: "Borde del estanque",
    description: "La plomada ofrece una referencia vertical para alinear instrumentos.",
    A: {
      clue: "Un peso puntiagudo cuelga de una cuerda. Cuando deja de oscilar señala la vertical.",
      names: ["Plomada","Vasija","Tamiz"],
      signs: ["Peso suspendido de una cuerda","Vaso que conserva una marca de nivel","Malla tensada en un aro"]
    },
    B: {
      prompt: "¿Qué alineación comprueba el instrumento cuando queda en reposo?",
      clue: "El peso pende libremente de la cuerda. Cuando deja de oscilar, el observador compara el hilo con el borde del soporte del instrumento.",
      names: ["La vertical","La horizontal de un líquido","El ángulo de una pendiente"],
      signs: ["El hilo tenso queda encima del peso inmóvil","El menisco coincide con una raya de nivel","Dos reglas articuladas se abren sobre una arista"]
    }
  },
  43: {
    category: "Plantas", location: "Estanque de la casa",
    description: "El cuaderno distingue el nenúfar del papiro que crece en las orillas.",
    A: {
      clue: "Las hojas redondas flotan sobre el agua. La lámina tiene una hendidura que llega hacia el centro.",
      names: ["Nenúfar","Papiro","Palmera"],
      signs: ["Hojas flotantes hendidas","Penacho en la punta de un tallo alto","Hojas divididas que nacen de una copa"]
    },
    B: {
      prompt: "¿En qué lugar tomarías la muestra de hoja descrita?",
      clue: "La ficha contrasta los tallos altos del papiro con esta planta: aquí la lámina ancha reposa sobre la superficie del estanque, junto a la flor.",
      names: ["En la superficie del agua","En lo alto de un tallo de la orilla","En una corona muy por encima del agua"],
      signs: ["La lámina descansa sobre el agua junto a la flor","La hoja corona un tallo alto y rígido","Los folíolos arqueados forman una copa elevada"]
    }
  },
  44: {
    category: "Objetos arqueológicos", location: "Mesa del archivo",
    description: "Un soporte reutilizado podía conservar cuentas, apuntes o ensayos de escritura.",
    A: {
      clue: "Un fragmento curvo de cerámica conserva una anotación en tinta. La rotura corta el borde de la antigua vasija.",
      names: ["Óstracon","Estela completa","Rollo de papiro"],
      signs: ["Fragmento cerámico con escritura","Placa de piedra con bordes completos","Fibras cruzadas de un rollo"]
    },
    B: {
      prompt: "¿Qué aprovechó quien dejó la anotación?",
      clue: "En el fragmento se reconoce parte de la curvatura de una vasija anterior. Sobre esa superficie de arcilla cocida alguien trazó después la anotación.",
      names: ["Un fragmento de vasija roto","Una losa tallada expresamente","Una hoja de fibras enrollable"],
      signs: ["La tinta se conserva en una cara curva de arcilla cocida","Los signos penetran una placa plana de piedra","Las fibras forman una hoja flexible y continua"]
    }
  },
  45: {
    category: "Materiales", location: "Nicho de la galería",
    description: "El adobe es una pieza de construcción de tierra sin cocción.",
    A: {
      clue: "Un bloque de tierra seca conserva paja en la pasta. Se distingue la huella del molde.",
      names: ["Adobe","Granito pulido","Bronce colado"],
      signs: ["Tierra con fibras de paja","Cristales entrelazados en piedra pulida","Metal solidificado con brillo en el borde"]
    },
    B: {
      prompt: "¿Cómo se endureció la pieza según el muestrario?",
      clue: "La ficha de elaboración anota tierra y paja prensadas en un molde. Después describe la exposición al sol y descarta el paso por un horno.",
      names: ["Por secado al sol","Por cocción en horno","Por enfriamiento tras una colada"],
      signs: ["La ficha registra tierra moldeada sin cocer","La superficie se vitrificó por calor intenso","El material líquido llenó un molde de fundición"]
    }
  },
  46: {
    category: "Objetos y materiales", location: "Banco del astillero",
    description: "La espiga enlaza dos piezas de madera mediante un encaje.",
    A: {
      clue: "Un saliente rectangular de madera encaja en el hueco de otra tabla. Las dos piezas se unen sin cabeza metálica.",
      names: ["Espiga de madera","Remache de cobre","Clavo de hierro"],
      signs: ["Lengüeta de madera rectangular","Cabeza de metal aplastada","Punta de hierro forjada"]
    },
    B: {
      prompt: "¿Qué parte recibe la lengüeta al unir las dos maderas?",
      clue: "El croquis llama mortaja al hueco rectangular de una tabla. La lengüeta de la otra ocupa ese hueco al juntar las piezas sin girar.",
      names: ["La mortaja","La cabeza del remache","La rosca de un tornillo"],
      signs: ["El hueco rectangular coincide con la sección del saliente","Una cabeza metálica se aplana al golpearla","La ranura helicoidal guía el giro"]
    }
  },
  47: {
    category: "Objetos arqueológicos", location: "Vitrina de la cámara",
    description: "La paleta reunía los pigmentos y los útiles para escribir.",
    A: {
      clue: "La réplica tiene dos cavidades con restos de colores y un canal largo para los útiles de escritura.",
      names: ["Paleta de escriba","Peine de hueso","Flauta"],
      signs: ["Cavidades para pigmentos","Hilera de púas talladas","Tubo perforado para producir notas"]
    },
    B: {
      prompt: "¿Qué se guardaba en el rebaje alargado?",
      clue: "La ficha de taller distingue los dos alojamientos redondos con pigmento del canal central más largo. Dentro de él aparecen los útiles de caña.",
      names: ["Las cañas de escritura","Las pastillas de pigmento","El cordel de cierre"],
      signs: ["El canal admite el largo de los útiles","Los dos pozos redondos conservan restos de color","Un ojal perforado guía un cabo"]
    }
  },
  48: {
    category: "Símbolos", location: "Atrio del santuario",
    description: "El motivo del disco alado forma parte de la decoración del santuario.",
    A: {
      clue: "El relieve muestra un círculo central y dos alas simétricas extendidas hacia los lados.",
      names: ["Disco solar alado","Serpiente enroscada","Luna creciente"],
      signs: ["Círculo flanqueado por dos alas","Escamas sobre una curva en espiral","Dos arcos sin cerrar el círculo"]
    },
    B: {
      prompt: "¿Qué detalle permite restaurar la parte perdida a la derecha del disco?",
      clue: "El calco antiguo conserva el círculo completo y plumas que se repiten simétricamente a ambos lados. En el relieve actual falta parte del lado derecho.",
      names: ["Un ala reflejada respecto de la izquierda","Una segunda media luna","Un tramo de serpiente enrollada"],
      signs: ["El calco conserva plumas a ambos lados del círculo","Dos arcos abiertos delimitan un creciente","Las escamas siguen una curva continua"]
    }
  }
};

export function competitiveSpecimen(caseId, role) {
  if (!Number.isInteger(caseId) || !Object.hasOwn(specimens, caseId) || !['A', 'B'].includes(role)) return null;
  const {category, location, description, [role]: card} = specimens[caseId];
  return {
    category, location, description,
    image: caseId === 1 ? '/mansion-hallazgo-alfeizar.webp' : '/hallazgo-campo-' + caseId + '.webp',
    imageAlt: 'Fotografía de contexto de la muestra. ' + location + '.',
    prompt: card.prompt || '¿Qué muestra explica los rasgos observados?',
    clue: card.clue, names: [...card.names], signs: [...card.signs]
  };
}

