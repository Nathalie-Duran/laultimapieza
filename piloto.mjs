// El piloto conserva íntegros su expediente y sus ocho escenas de la edición 4.
export const pilot={
 "id": 1,
 "title": "Mi más sentido pésame",
 "hook": "Cada 14 de octubre, Inés recibe una postal por su propia muerte. Este año viene firmada por su hijo. Inés nunca ha tenido hijos.",
 "open": "14 de octubre de 2026. A Inés Vidal le gustaría ver el mar desde el hotel San Telmo. De momento ve un candado. El balneario cierra el viernes y la aseguradora la ha citado aquí para saldar una cuenta de 1996. Desde el archivo del puerto podéis ayudarla a entrar.",
 "beats": [
  [
   "Un poco de saliva",
   "Levantad la esquina del sello y buscad el mismo dibujo en las antiguas tarjetas de acceso.",
   "La gaviota tiene un ala de más. Es la marca del personal de temporada. En el dorso se lee «Entra por donde salías a fumar».",
   "Postal|Sello|Gaviota|Pase"
  ],
  [
   "La puerta pequeña",
   "Seguid el camino de las lavanderas en el plano y encajad la muesca del pase en la verja de servicio.",
   "La puerta cede. A ambos lados del paseo hay coronas de flores. Inés cuenta doce. En la suya pone «Mamá, te espero en recepción. Joel».",
   "Plano|Lavadero|Pase|Verja|Corona"
  ],
  [
   "Una mala broma",
   "Colocad las postales de pésame sobre las respuestas que Inés guardó de la compañía.",
   "Cada vez que reclamó le dijeron que era un error de imprenta. En la última carta falta media línea. El papel carbón conserva el golpe de las letras.",
   "Postal|Reclamación|Carta|Calco"
  ],
  [
   "De qué murió Inés",
   "Recuperad la frase del calco con el alfabeto de la máquina del muelle.",
   "«Muerta en acto de servicio. Baños de vapor». A Inés le entra la risa. «Yo vendía helados. En Soria».",
   "Carrete|Tecla|Letra|Calco"
  ],
  [
   "El cucurucho",
   "Casad la ficha del quiosco con el talón de la última paga de aquel verano.",
   "El mismo grupo explotaba el quiosco y el hotel. Alguien recortó la firma de Inés por la mitad de una mancha de helado de pistacho.",
   "Quiosco|Talón|Mancha|Firma"
  ],
  [
   "El borde verde",
   "Buscad la mitad que falta en los recibos de socorro de la aseguradora y reconstruid el impreso.",
   "Encaja en una solicitud de auxilio para huérfanos. El fondo del personal adelantaba dinero con un parte del director. Nunca se comunicó la muerte al Registro Civil.",
   "Tijeras|Borde|Solicitud|Parte"
  ],
  [
   "Doce ramos",
   "Emparejad las cintas de las coronas con las nóminas de las sucursales del grupo.",
   "Hay un empleado de cada establecimiento. Entran los otros once, vivos, mojados y de bastante mal humor. Eusebio, el jardinero de otra sucursal, es el único que no pregunta quién es Joel.",
   "Cinta|Nómina|Sucursal|Corona"
  ],
  [
   "Los hijos",
   "Unid los talones del fondo a las dedicatorias y completad la hoja de beneficiarios.",
   "Se entregaron doce ayudas a un hogar para niños. Cada una llevaba el nombre de un hijo distinto. En la foto del primero asoma un diente de leche sujeto con hilo rojo.",
   "Talón|Cinta|Nombre|Retrato"
  ]
 ],
 "dilemma": [
  "Leer los doce nombres en voz alta",
  "Dar a cada cual su sobre cerrado"
 ],
 "endings": [
  "Al oír «Ángel», un hombre del grupo pide repetirlo. Así habría llamado a su hijo. La mesa se queda en silencio hasta que él mismo pide un café.",
  "El último en abrir su sobre es Eusebio, el jardinero. Le da la vuelta al retrato para que nadie vea que se le han empañado los ojos.",
  "Inés lee solo el suyo. Los demás le van pasando los sobres abiertos, uno a uno. «Vaya familia nos ha tocado», dice al fin."
 ],
 "roles": [
  "Dentro del hotel",
  "Archivo del puerto"
 ],
 "world": "Los que cobraron mi muerte",
 "worldNum": 1,
 "slug": "valdemar",
 "tagline": "Cada año me dan el pésame. Este año he venido a cobrar.",
 "logline": "Doce desconocidos se citan en un balneario a punto de cerrar. En el archivo del puerto, sus indemnizaciones llevan treinta años pagadas. Los doce han venido andando.",
 "epilogue": "17 de octubre de 2026. Abre el quiosco del puerto. Una mujer de cuarenta y ocho años pide un helado de pistacho y doce postales. Va a invitar a comer a once personas. La última se la manda a sí misma. «Querida Inés, sigo aquí. Por cierto, te sienta muy bien el mar».",
 "art": "/valdemar-art-01.webp"
};
export const pilotScenes=[
 {
  "title": "Un poco de saliva",
  "brief": "Levantad la esquina del sello y buscad el mismo dibujo en las antiguas tarjetas de acceso.",
  "result": "La gaviota tiene un ala de más. Es la marca del personal de temporada. En el dorso se lee «Entra por donde salías a fumar».",
  "fx": "verja",
  "A": {
   "art": "/ines-san-telmo.jpg",
   "from": [
    "Borde de la postal",
    80,
    67
   ],
   "to": [
    "Sello de luto",
    88,
    55
   ],
   "item": "Esquina despegada",
   "clue": "Bajo el sello hay tres gaviotas. La del centro tiene tres alas. Al pie, cuatro marcas de perforadora. Dicta las figuras al archivo, en orden.",
   "strip": [
    "Ola",
    "Ala",
    "Ala",
    "Sol"
   ],
   "task": "La rueda del pase lleva tres gaviotas. A la primera y a la última les corresponden las alas normales. Pide al archivo el valor de cada tipo de ave.",
   "device": {
    "type": "diales",
    "labels": [
     "Izquierda",
     "Centro",
     "Derecha"
    ],
    "options": [
     "0",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8",
     "9"
    ],
    "count": 3
   },
   "answer": [
    4,
    7,
    4
   ],
   "hint": "Compara el número de alas de cada gaviota con el registro del puerto. Las dos de los extremos tienen el mismo valor.",
   "negative": true
  },
  "B": {
   "art": "/valdemar-art-12.webp",
   "from": [
    "Fichero de personal",
    22,
    46
   ],
   "to": [
    "Perforadora",
    76,
    70
   ],
   "item": "Pase sin perforar",
   "clue": "El registro da el valor de cada ave según sus alas. Pregunta qué gaviotas hay bajo el sello y lee su equivalencia.",
   "strip": [
    "1 ala = 9",
    "2 alas = 4",
    "3 alas = 7"
   ],
   "task": "El sello del hotel tiene cuatro dibujos. Perfora sus equivalentes en este orden de lectura, de izquierda a derecha. La ola es un golpe largo, el ala uno corto y el sol uno largo.",
   "device": {
    "type": "pulso",
    "options": [
     "Corto",
     "Largo"
    ],
    "count": 4
   },
   "answer": [
    1,
    0,
    0,
    1
   ],
   "hint": "Pregunta por el primer dibujo, después por los dos centrales y al final por el último. Las repeticiones cuentan.",
   "negative": false
  }
 },
 {
  "title": "La puerta pequeña",
  "brief": "Seguid el camino de las lavanderas en el plano y encajad la muesca del pase en la verja de servicio.",
  "result": "La puerta cede. A ambos lados del paseo hay coronas de flores. Inés cuenta doce. En la suya pone «Mamá, te espero en recepción. Joel».",
  "fx": "mesa",
  "A": {
   "art": "/valdemar-art-01.webp",
   "from": [
    "Hoja del pase",
    23,
    68
   ],
   "to": [
    "Verja de servicio",
    52,
    69
   ],
   "item": "Pase de temporada",
   "clue": "El pase de lavandería lleva una marca en cada giro. Las marcas se leen del patio a la salida. Transmítelas al archivo.",
   "strip": [
    "Pila",
    "Sábanas",
    "Jabón",
    "Patio"
   ],
   "task": "Sigue el recorrido del archivo. Cada tramo del plano empieza en el último punto del anterior. Partes de A5.",
   "device": {
    "type": "ruta",
    "size": 5,
    "start": 20,
    "count": 9,
    "options": []
   },
   "answer": [
    20,
    15,
    10,
    11,
    12,
    7,
    8,
    9,
    4
   ],
   "hint": "Pide primero la ruta hasta el pozo y después la del pozo a la salida. No vuelvas a marcar la salida de un tramo.",
   "negative": false
  },
  "B": {
   "art": "/valdemar-art-09.webp",
   "from": [
    "Folio de lavandería",
    27,
    31
   ],
   "to": [
    "Plano doblado",
    72,
    68
   ],
   "item": "Calco de la verja",
   "clue": "Une el patio con el pozo y después el pozo con la verja. El calco está del revés. Cambia izquierda por derecha al dar las indicaciones.",
   "strip": [
    "Patio → pozo · ↑↑←←",
    "Pozo → verja · ↑←←↑"
   ],
   "task": "Ordena el recorrido de vuelta. Las cuatro marcas del pase se leen al revés para regresar desde la verja.",
   "device": {
    "type": "orden",
    "options": [
     "Sábanas",
     "Pila",
     "Patio",
     "Jabón"
    ],
    "count": 4
   },
   "answer": [
    2,
    3,
    0,
    1
   ],
   "hint": "La primera marca que te dicten será la última en tu recorrido.",
   "negative": true
  }
 },
 {
  "title": "Una mala broma",
  "brief": "Colocad las postales de pésame sobre las respuestas que Inés guardó de la compañía.",
  "result": "Cada vez que reclamó le dijeron que era un error de imprenta. En la última carta falta media línea. El papel carbón conserva el golpe de las letras.",
  "fx": "riego",
  "A": {
   "art": "/mansion-archivo-A.webp",
   "from": [
    "Taco de postales",
    22,
    25
   ],
   "to": [
    "Ventana empañada",
    75,
    63
   ],
   "item": "Pliego de respuestas",
   "clue": "Cada postal volvió de la compañía con un sello. Falta la fecha en las de lluvia y sol. La del sol se recibió justo antes de la del ancla.",
   "strip": [
    "Ancla · 2003",
    "Costa · 2008",
    "Lluvia · después de Costa",
    "Sol · antes de Ancla"
   ],
   "task": "Lee la numeración que te dictarán. Ajusta cada año al último dígito del expediente que le corresponde.",
   "device": {
    "type": "diales",
    "options": [
     "0",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8",
     "9"
    ],
    "count": 4,
    "labels": [
     "1999",
     "2003",
     "2008",
     "2011"
    ]
   },
   "answer": [
    9,
    2,
    8,
    4
   ],
   "hint": "Ojo con los duplicados. Hay un número para el original y otro para la copia.",
   "negative": true
  },
  "B": {
   "art": "/herencias-escena-archivo.webp",
   "from": [
    "Cajetín de incidencias",
    22,
    35
   ],
   "to": [
    "Registro de devoluciones",
    75,
    67
   ],
   "item": "Carboncillo",
   "clue": "En cada línea el primer expediente es el original y el segundo, la copia enviada al hotel. Dicta solo el de la copia.",
   "strip": [
    "2008 · 41 / 48",
    "1999 · 37 / 39",
    "2011 · 50 / 54",
    "2003 · 40 / 42"
   ],
   "task": "Ordena las postales por llegada de 1999 a 2011. Pide los sellos del hotel.",
   "device": {
    "type": "orden",
    "options": [
     "Costa",
     "Ancla",
     "Lluvia",
     "Sol"
    ],
    "count": 4
   },
   "answer": [
    3,
    1,
    0,
    2
   ],
   "hint": "Los dos años que faltan son los extremos. Solo una pieza puede cerrar la serie.",
   "negative": false
  }
 },
 {
  "title": "De qué murió Inés",
  "brief": "Recuperad la frase del calco con el alfabeto de la máquina del muelle.",
  "result": "«Muerta en acto de servicio. Baños de vapor». A Inés le entra la risa. «Yo vendía helados. En Soria».",
  "fx": "tunel",
  "A": {
   "art": "/mansion-cabina-A.webp",
   "from": [
    "Cajón de correspondencia",
    22,
    25
   ],
   "to": [
    "Rodillo de la máquina",
    75,
    63
   ],
   "item": "Papel carbón",
   "clue": "La última línea del calco conserva la presión del mecanógrafo. Los surcos dobles corresponden a un golpe largo. La cinta ha quedado con el final a la izquierda.",
   "strip": [
    "Doble",
    "Simple",
    "Doble",
    "Doble",
    "Simple",
    "Simple"
   ],
   "task": "Recompón las palabras del parte siguiendo las posiciones del teclado que dicte el archivo. Descarta los dos términos de otra fila.",
   "device": {
    "type": "orden",
    "options": [
     "Alta",
     "Servicio",
     "En",
     "Acto",
     "Vapor",
     "Baja"
    ],
    "count": 4
   },
   "answer": [
    2,
    3,
    1,
    4
   ],
   "hint": "El primer grupo es el más corto. Sin alinear el carro se cuelan palabras ajenas.",
   "negative": false
  },
  "B": {
   "art": "/mansion-telegrafo-habitada.webp",
   "from": [
    "Máquina del muelle",
    22,
    35
   ],
   "to": [
    "Columna del parte",
    75,
    67
   ],
   "item": "Guía del carro",
   "clue": "El golpe del carro separa renglones. El papel se rompió por el segundo. Dicta esa línea, de izquierda a derecha.",
   "strip": [
    "I · Alta, baja",
    "II · En, acto, servicio, vapor",
    "III · Turno, tarde"
   ],
   "task": "Repite el picado del carbón del hotel, desde el principio de la frase hasta el final. Cambia el sentido de lectura si está invertido.",
   "device": {
    "type": "pulso",
    "options": [
     "Corto",
     "Largo"
    ],
    "count": 6
   },
   "answer": [
    0,
    0,
    1,
    1,
    0,
    1
   ],
   "hint": "El principio de la frase está a la derecha del calco.",
   "negative": false
  }
 },
 {
  "title": "El cucurucho",
  "brief": "Casad la ficha del quiosco con el talón de la última paga de aquel verano.",
  "result": "El mismo grupo explotaba el quiosco y el hotel. Alguien recortó la firma de Inés por la mitad de una mancha de helado de pistacho.",
  "fx": "pozo",
  "A": {
   "art": "/banquete-escena-mirador.webp",
   "from": [
    "Puesto de helados",
    22,
    25
   ],
   "to": [
    "Libreta de turnos",
    75,
    63
   ],
   "item": "Talón recortado",
   "clue": "Los helados salieron de la vitrina en este orden. A la mitad de la tarde se rompió la pala rosa y la reemplazaron por otra gris.",
   "strip": [
    "Limón · 2",
    "Fresa · 3",
    "Pistacho · 1",
    "Limón · 4"
   ],
   "task": "Pon las agujas en la dirección en que se escurría cada mancha de helado. El archivo ha mirado el talón desde el reverso. Invierte izquierda y derecha.",
   "device": {
    "type": "discos",
    "options": [
     "N",
     "NE",
     "E",
     "SE",
     "S",
     "SO",
     "O",
     "NO"
    ],
    "count": 3,
    "labels": [
     "Fresa",
     "Limón",
     "Pistacho"
    ]
   },
   "answer": [
    6,
    1,
    7
   ],
   "hint": "Las gotas que van hacia arriba no cambian de altura al mirar por detrás.",
   "negative": false
  },
  "B": {
   "art": "/mansion-optica-A.webp",
   "from": [
    "Contratos de verano",
    22,
    35
   ],
   "to": [
    "Mesa de calco",
    75,
    67
   ],
   "item": "Media nómina",
   "clue": "Dicta las tres manchas que ves desde atrás. La raya de café es posterior.",
   "strip": [
    "Pistacho · NE",
    "Café · S",
    "Fresa · E",
    "Limón · NO"
   ],
   "task": "El archivo pide las ventas totales de cada sabor. Suma las tandas que lea el hotel. Cada muesca es un helado.",
   "device": {
    "type": "diales",
    "options": [
     "0",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8",
     "9"
    ],
    "count": 3,
    "labels": [
     "Limón",
     "Pistacho",
     "Fresa"
    ]
   },
   "answer": [
    6,
    1,
    3
   ],
   "hint": "Un sabor se agotó y volvió a salir al final de la tarde.",
   "negative": true
  }
 },
 {
  "title": "El borde verde",
  "brief": "Buscad la mitad que falta en los recibos de socorro de la aseguradora y reconstruid el impreso.",
  "result": "Encaja en una solicitud de auxilio para huérfanos. El fondo del personal adelantaba dinero con un parte del director. Nunca se comunicó la muerte al Registro Civil.",
  "fx": "astros",
  "A": {
   "art": "/mansion-room-4.webp",
   "from": [
    "Papelera del despacho",
    22,
    25
   ],
   "to": [
    "Cristal de firmas",
    75,
    63
   ],
   "item": "Media firma",
   "clue": "Las muescas se ven en el canto del recorte. Para juntar las dos mitades cada saliente necesita una entrada, y cada entrada, un saliente.",
   "strip": [
    "Sale",
    "Entra",
    "Entra",
    "Sale",
    "Sale",
    "Entra",
    "Sale"
   ],
   "task": "Monta las partes de la solicitud en orden de arriba abajo. Apóyate en las marcas compartidas de los bordes que lee tu pareja.",
   "device": {
    "type": "orden",
    "options": [
     "Sello",
     "Firma",
     "Auxilio",
     "Nombre",
     "Reverso"
    ],
    "count": 4
   },
   "answer": [
    2,
    3,
    1,
    0
   ],
   "hint": "La cara posterior se queda fuera del montaje.",
   "negative": true
  },
  "B": {
   "art": "/hotel-estancia-archivo.webp",
   "from": [
    "Carpeta de socorro",
    22,
    35
   ],
   "to": [
    "Cristal de registro",
    75,
    67
   ],
   "item": "Cuatro fragmentos",
   "clue": "Un fragmento con margen superior dice Auxilio. Cada pareja de palabras que comparte corte se lee de arriba abajo.",
   "strip": [
    "Firma · Sello",
    "Auxilio · Nombre",
    "Nombre · Firma"
   ],
   "task": "Marca en el troquel tu mitad complementaria, sin darle la vuelta. Para una entrada, golpe corto. Para un saliente, largo.",
   "device": {
    "type": "pulso",
    "options": [
     "Corto",
     "Largo"
    ],
    "count": 7
   },
   "answer": [
    0,
    1,
    1,
    0,
    0,
    1,
    0
   ],
   "hint": "Tú debes fabricar la pieza que encaja. Empieza por lo opuesto al primer borde.",
   "negative": false
  }
 },
 {
  "title": "Doce ramos",
  "brief": "Emparejad las cintas de las coronas con las nóminas de las sucursales del grupo.",
  "result": "Hay un empleado de cada establecimiento. Entran los otros once, vivos, mojados y de bastante mal humor. Eusebio, el jardinero de otra sucursal, es el único que no pregunta quién es Joel.",
  "fx": "camara",
  "A": {
   "art": "/valdemar-art-08.webp",
   "from": [
    "Corona de Inés",
    22,
    25
   ],
   "to": [
    "Plancha de recepción",
    75,
    63
   ],
   "item": "Cintas mojadas",
   "clue": "Cada ramo lleva una sucursal y un precio. Al apilarlos habéis ocultado el orden de las nóminas. Pasad los precios al archivo.",
   "strip": [
    "Puerto · 625",
    "Salinas · 495",
    "Hotel · 850",
    "Quiosco · 710"
   ],
   "task": "Dibuja el camino del jardinero sobre la cuadrícula del paseo. Partes de A5, arriba es el norte. Pide los dos tramos al archivo.",
   "device": {
    "type": "ruta",
    "options": [],
    "count": 10,
    "size": 5,
    "start": 20
   },
   "answer": [
    20,
    21,
    22,
    17,
    12,
    11,
    6,
    7,
    8,
    3
   ],
   "hint": "Del quiosco a la fuente hay cuatro pasos. Continúa desde la fuente, sin marcarla dos veces.",
   "negative": false
  },
  "B": {
   "art": "/valdemar-art-09.webp",
   "from": [
    "Lomo de nóminas",
    22,
    35
   ],
   "to": [
    "Parte del jardinero",
    75,
    67
   ],
   "item": "Croquis de reparto",
   "clue": "La fuente separa los dos recorridos. El jardinero salió del quiosco. En la copia del puerto los tramos han quedado cambiados de orden.",
   "strip": [
    "Fuente → Hotel · O N E E N",
    "Quiosco → Fuente · E E N N"
   ],
   "task": "Enlaza los pilotos del clasificador en orden de precio, del ramo más caro al más barato. Tu pareja tiene las etiquetas.",
   "device": {
    "type": "cielo",
    "options": [
     "Puerto",
     "Salinas",
     "Hotel",
     "Quiosco"
    ],
    "count": 4
   },
   "answer": [
    2,
    3,
    0,
    1
   ],
   "hint": "Compara las centenas antes de tocar los pilotos.",
   "negative": false
  }
 },
 {
  "title": "Los hijos",
  "brief": "Unid los talones del fondo a las dedicatorias y completad la hoja de beneficiarios.",
  "result": "Se entregaron doce ayudas a un hogar para niños. Cada una llevaba el nombre de un hijo distinto. En la foto del primero asoma un diente de leche sujeto con hilo rojo.",
  "fx": "mesa",
  "A": {
   "art": "/banquete-escena-dedicatorias.webp",
   "from": [
    "Ramos del pasillo",
    22,
    25
   ],
   "to": [
    "Cajón de recibos",
    75,
    63
   ],
   "item": "Cuatro dedicatorias",
   "clue": "En cada tarjeta se conserva la edad del hijo en el verano de 1996. Las dedicatorias llegaron la misma mañana.",
   "strip": [
    "Lía · 4",
    "Biel · 8",
    "Joel · 5",
    "Noa · 7"
   ],
   "task": "Busca la cifra de control de cada nombre. En los talones del archivo se suman los dos dígitos, se descartan las decenas.",
   "device": {
    "type": "diales",
    "options": [
     "0",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8",
     "9"
    ],
    "count": 4,
    "labels": [
     "Joel",
     "Noa",
     "Lía",
     "Biel"
    ]
   },
   "answer": [
    3,
    0,
    7,
    2
   ],
   "hint": "Si los dos dígitos suman 13 el control es 3. Busca el de Joel primero.",
   "negative": false
  },
  "B": {
   "art": "/valdemar-art-12.webp",
   "from": [
    "Libro del fondo",
    22,
    35
   ],
   "to": [
    "Registro de menores",
    75,
    67
   ],
   "item": "Talones de pago",
   "clue": "La cifra de control se borró. De cada nombre solo quedan los dos dígitos que usaba contabilidad.",
   "strip": [
    "Biel · 57",
    "Lía · 25",
    "Noa · 46",
    "Joel · 49"
   ],
   "task": "Compón la primera página del registro, del hijo más pequeño al mayor. Pregunta por las edades en el hotel.",
   "device": {
    "type": "orden",
    "options": [
     "Biel",
     "Joel",
     "Lía",
     "Noa"
    ],
    "count": 4
   },
   "answer": [
    2,
    1,
    3,
    0
   ],
   "hint": "Todos los nombres de este folio pertenecen al mismo verano.",
   "negative": false
  }
 }
];
