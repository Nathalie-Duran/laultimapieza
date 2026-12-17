export default [
  {
    n: 5,
    title: 'Una desconocida llamada Vera',
    intro: 'El faro de San Elías, 7 de noviembre. Vera abre la cartera. En su documento portugués figura el nombre de Irene Costa.\n—Dejé la caja en consigna y le pedí a Beatriz que hiciera sonar el timbre cuando llegaras. Era nuestro juego.\n—¿Sabías que se alojaba alguien en la 12?\n—Creía que seguía vacía.',
    steps: [
      {
        title: 'El quinto sobre',
        intro: 'Dos fotos del mismo día. En una, Vera trabaja en Oporto. Al otro lado del cristal, el reloj de la estación marca las cinco de la tarde. En la otra, la mujer de rojo está con Marcos en Galicia. Allí ya son las seis.\nClara levanta la solapa del sobre. La ventana de papel tiene exactamente el ancho de una línea de la factura.',
        a: {
          source: 'Recibos de la fundación · Galicia',
          clues: [
            'En el Café del Puerto eran las 18:00. La ventana de la postal deja ver una cifra de cada extensión. Un punto es un dígito tapado.',
            '10:12 · 7••   /   10:21 · 4••',
            '15:06 · •3•   /   15:16 · •8•',
            '19:45 · ••2   /   20:45 · ••1'
          ],
          task: 'Pide a Vera las tres horas locales y la diferencia entre relojes. Marca los recibos españoles que corresponden a sus llamadas.',
          type: 'multi', items: ['10:21', '19:45', '15:06', '10:12', '15:16', '20:45'], answer: [2,3,5]
        },
        b: {
          source: 'Agenda telefónica · Oporto',
          clues: [
            'Llamadas sin voz del mismo día, por orden de entrada.',
            'Mañana · 09:12. Tarde · 14:06. Noche · 19:45.',
            'En la foto de mi estudio son las 17:00. Cuando dan las doce en Oporto, en Galicia ya es la una de la tarde.'
          ],
          task: 'Averiguad qué tres recibos encajan. Pide a Clara la cifra que asoma en cada uno y su posición. Reconstruye la extensión común.',
          type: 'code', answer: [7,3,1]
        },
        reveal: 'Las cinco en Oporto, las seis en Galicia. Mientras Vera trabajaba en su estudio, otra mujer se sentó frente a Marcos. Las tres llamadas pasan por la misma extensión. Clara marca el número desde su móvil. «Presidencia. En este momento no podemos atenderle». Vera le indica cuándo va a oírse el clic. Acierta al segundo.',
        keepsake: 'Los tres recibos de presidencia'
      },
      {
        title: 'La casa de Oporto',
        intro: 'Una cucharilla golpea el cristal de la ventana del faro. Vera la aparta. En el portátil, al otro lado de la frontera, un tranvía amarillo cruza una calle tres veces.',
        a: {
          source: 'Ampliaciones del balcón verde',
          clues: [
            'A la altura del objetivo se ve el segundo piso. La chimenea asoma entera y hay un tranvía reflejado.',
            '2018 · dos barrotes juntos, uno suelto, maceta rota a la derecha.',
            '2020 · tres barrotes juntos, maceta a la derecha. 2022 · pareja y uno suelto, maceta rota a la derecha.',
            '2024 · pareja y uno suelto, maceta a la izquierda. 2026 · igual que en 2018.'
          ],
          task: 'Pide a Vera las vistas de cada ventana. Busca la que explica la altura, la chimenea y el reflejo. Marca desde dónde se hicieron las fotos.',
          type: 'choose', items: ['Portal', '1.º · vías', '2.º · patio', '2.º · centro', '2.º · vías'], answer: [4]
        },
        b: {
          source: 'Plano privado · fachada de enfrente',
          clues: [
            'Desde el portal la marquesina tapa la chimenea. Desde los pisos se ve entera.',
            'Solo el cristal del extremo de las vías recoge el reflejo del tranvía.',
            'Mi balcón tiene dos barrotes soldados y otro aparte. En el extremo derecho sigue la maceta que partió el granizo.'
          ],
          task: 'Compara con Clara la barandilla y la maceta de cada año. Selecciona solo las tres vistas de tu balcón para exportarlas con las coordenadas tapadas.',
          type: 'multi', items: ['2018', '2020', '2022', '2024', '2026'], answer: [0,2,4]
        },
        reveal: 'Tres hojas salen de la impresora. Donde iría la dirección, un rectángulo negro. En la última, un lazo despunta del buzón.\n—Ese paquete lo saqué yo. Me acuerdo de que pesaba poquísimo.',
        keepsake: 'Tres vistas sin coordenadas'
      },
      {
        title: 'El regalo del abuelo',
        intro: 'El padre de Alba apoya el teléfono en el azucarero. Al otro lado de la mesa hay una caja. Desliza una uña bajo la etiqueta y espera instrucciones.',
        a: {
          source: 'Talón de la tienda del museo',
          clues: [
            'Mitad izquierda del círculo · 48. En el papel del reenvío hay un cuadrado con el 84.',
            'El sello de compra está bajo las dos etiquetas. Se lee 03 · X.',
            'Salidas de presidencia · el número de pedido y la fecha de compra deben coincidir.'
          ],
          task: 'Pregunta a Vera qué cifras completan el círculo al juntar el talón y la etiqueta interior. Introduce el pedido entero de izquierda a derecha.',
          type: 'code', answer: [4,8,2,6]
        },
        b: {
          source: 'Videollamada · etiqueta a contraluz',
          clues: [
            'Mitad derecha del círculo · 26. Las perforaciones atraviesan las dos capas.',
            'Etiqueta exterior · 62 dentro de un cuadrado. Reenvío el 6 de octubre.',
            'En el calendario de la cocina hay once velas dibujadas el 9 de octubre.'
          ],
          task: 'Pide a Clara la otra mitad del pedido y el día de compra. Identifica la salida de presidencia, descartando el reenvío y el cumpleaños.',
          type: 'choose', items: ['8426 · 3 oct', '4826 · 9 oct', '4826 · 3 oct', '4862 · 6 oct', '4826 · 6 oct'], answer: [2]
        },
        reveal: 'El padre de Alba guarda el regalo con la tarjeta hacia abajo. En el pasillo suena una puerta.\n—¿Le digo que has llamado?\n—Sí. Y que me debe la revancha al dominó.',
        keepsake: 'El pedido de presidencia'
      },
      {
        title: 'El estudio de Irene Costa',
        intro: 'Clara cubre con el pulgar la cara de la mujer del folleto. A los pies de la silla queda una franja de suelo del ancho de una uña.',
        a: {
          source: 'Folleto de búsqueda · prueba de imprenta',
          clues: [
            'El extremo marcado de la junta apunta al sureste. La sombra del tendedero cae a un lado.',
            'Hay una raya por encima de la cuerda y una mota en la pinza rota. Las dos giran con la copia.',
            'Pie de foto · «Proyección de edad». Entrada en imprenta el 12 de junio de 2018.'
          ],
          task: 'Pregunta a Vera hacia dónde apunta el extremo marcado en el original. Gira la copia publicada por el camino más corto hasta que coincidan las juntas.',
          type: 'choose', items: ['90° a la derecha', 'Media vuelta', '90° a la izquierda', 'Sin giro'], answer: [2]
        },
        b: {
          source: 'Hoja de contactos · estudio Costa',
          clues: [
            'En el original el extremo señalado de la junta apunta al nordeste.',
            'A y C · raya encima de la cuerda, mota en la pinza rota. B · raya debajo, misma mota.',
            'D · raya arriba, pinza limpia. La fecha de cada copia figura en su ficha.'
          ],
          task: 'Pide a Clara los dos defectos y la fecha de imprenta. Elige la toma que ya existía y conserva los dos pies de foto.',
          type: 'choose', items: ['C · 8 jun 2018', 'A · 16 jun 2018', 'B · 7 jun 2018', 'D · 6 jun 2018'], answer: [0]
        },
        reveal: '«Autorretrato. Irene Costa». Debajo del pie de imprenta, Clara fija el original con dos esquinas de papel.\n—¿Cuántas personas tenían esa foto?\n—Yo. Y quienquiera que hubiese abierto el sobre de la exposición.',
        keepsake: 'El autorretrato y el folleto'
      },
      {
        title: 'Veintisiete cumpleaños',
        intro: 'Vera le pasa a Clara un taco de sobres sujetos con una goma de pelo. En medio se han quedado pegadas dos velas de cera.',
        a: {
          source: 'Acuses del Miramar · doce a treinta y ocho años',
          clues: [
            'Cada año tiene una casilla, del 2000 al 2026 incluidos. La primera corresponde a los doce años.',
            'Sello de ancla · 2000. Estrella · 2002. Faro · 2005. Hay acuses posteriores hasta 2026.',
            'El del ancla lleva dos sellos de entrada. El segundo es de la oficina de Gabriel.'
          ],
          task: 'Vera recuerda tres cumpleaños sin envío. Monta de izquierda a derecha las tres tiras de nueve años. Cada hueco ○ debe caer en un año sin carta.',
          type: 'order',
          items: ['●●● ●●○ ●●●', '●○● ●●● ●●●', '●●● ○●● ●●●', '●●● ●●● ●●●', '●●○ ●●● ●●●'], answer: [2,0,4]
        },
        b: {
          source: 'Sobres devueltos · Irene Costa',
          clues: [
            'Ni sello ni carta en 2003, 2014 y 2020. En todos los demás cumpleaños hubo envío.',
            'Remitente completo en los sobres del faro y del ancla. En el de la estrella solo hay iniciales.',
            'La goma ha dejado una línea roja sobre el acuse con dos sellos de entrada.'
          ],
          task: 'Pide a Clara los años de los sellos. Abre el primer acuse con nombre y dirección completos. Introduce las cuatro cifras de su año.',
          type: 'code', answer: [2,0,0,0]
        },
        reveal: 'La respuesta de presidencia reproduce hasta el error de Irene al escribir el piso. Un dos tachado y, encima, un tres.\n—Doce años —dice Clara.\nVera guarda la primera carta en la casilla de los doce. Esta vez se queda abierta.',
        keepsake: 'El acuse de 2000'
      },
      {
        title: 'Las niñas que nunca crecieron',
        intro: 'La niña del catálogo lleva el brazo izquierdo pegado al cuerpo. Vera busca en su teléfono una foto de una tarde de deberes. Pide a Clara que baje la persiana.',
        a: {
          source: 'Capas del catálogo de la gala',
          clues: [
            'Arriba · letras doradas sobre fondo transparente. En medio · la fotografía. Debajo · el nombre del proyecto.',
            'Para ver el pie original, oculta la capa de letras. La orden del teatro se abre al solicitar la retirada.',
            'El programa permite guardar una comparación privada antes de retirar la imagen.'
          ],
          task: 'Pide a Vera los detalles de la foto familiar. Alinea primero la costura, luego el borde de la mesa y al final el pliegue de la cartulina.',
          type: 'dial', items: ['Recto', 'Luna', 'Doble', 'Estrella', 'Mella', 'Simple'], answer: [1,4,2]
        },
        b: {
          source: 'Foto de Alba · archivo de preimpresión',
          clues: [
            'Una media luna remienda la manga. Al canto de la mesa le falta una astilla.',
            'Alba dobló dos veces la cartulina. En la ampliación se ven las dos líneas.',
            '«Vera, 1999» está en letras de oro. «Segunda Oportunidad» está en tinta negra.'
          ],
          task: 'Pregunta a Clara cómo descubrir el pie original y cuándo se abre la orden. Elige cuatro acciones en orden. Guarda la comparación antes de pedir la retirada.',
          type: 'order', items: ['Abrir orden', 'Ocultar «Vera, 1999»', 'Pedir retirada', 'Ocultar foto', 'Copia privada'], answer: [1,4,2,0]
        },
        reveal: 'Un asiento reservado\n\nVera llama a Oporto.\n—¿Ha cenado? ¿Ha hecho los deberes?\nSe queda escuchando.\n—Dile que el domingo me toca a mí leer el capítulo, que no se adelante.\nClara le alcanza un vaso de agua. En el programa de la Gala Anual de la Esperanza hay dos asientos de primera fila con sus nombres. El premio es para Gabriel. Su discurso se titula «El día en que mi hija volvió a casa».\n—¿Quieres que vaya contigo al teatro?\n—Quiero que vayas tú al escenario. Yo necesito llegar a la cabina antes de que enciendan la pantalla.',
        keepsake: 'La orden de emisión del teatro'
      }
    ],
    decision: {
      prompt: 'Alba está a salvo con su padre. Antes de cerrar el portátil, Clara vuelve a la promesa que le hizo a Vera. ¿Qué copia le pide permiso para guardar?',
      options: [
        ['Una copia con la imagen de Alba tapada', 'Vera comprueba que la manga sigue viéndose. Le da a Clara la copia y guarda el original en su estuche.', 1],
        ['La comparación completa en su móvil', '—Acordamos que se quedaba aquí, Clara.\nVera cierra la carpeta privada. En el móvil de Clara queda solo la orden del teatro.', 0]
      ]
    }
  },
  {
    n: 6,
    title: 'El hombre del año',
    intro: 'Teatro Real de San Elías, 8 de noviembre. En el escenario, Clara intenta encontrar a Vera en el cristal oscuro de la cabina. El intercomunicador le devuelve el ruido de su propia respiración.',
    steps: [
      {
        title: 'El ensayo general',
        intro: 'El primer telón se enreda en un pedal. Un tramoyista lo suelta de un tirón. Por un segundo, Clara ve dónde acaba una imagen y empieza la otra.',
        a: {
          source: 'Marcas de cinta · escenario',
          clues: [
            'Azul · la rueda entera. Blanca · el recorte de la niña.',
            'Al cortar el fondo se borra la rueda. Hasta que se apaga la sala sigo pisando el borde del recorte.',
            'Con los dos telones a oscuras, el recorte aún sale en el retorno de los periodistas.'
          ],
          task: 'Pide a Vera el protocolo de cabina. Elige cuatro pasos para aislar la figura, comprobar el retorno y detener el ensayo.',
          type: 'order', items: ['Cortar sala', 'Marca azul', 'Pedir pausa', 'Cortar fondo', 'Marca blanca', 'Cortar prensa'], answer: [4,3,0,2]
        },
        b: {
          source: 'Cabina · órdenes de emisión',
          clues: [
            'Para aislar a la niña, ocupa la marca del recorte. Corta primero el canal de la rueda y luego el del recorte.',
            'El retorno de prensa se deja encendido hasta pedir la pausa.',
            'Órdenes · 17 fondo, 23 sala, 31 prensa, 42 intercomunicador.'
          ],
          task: 'Pregunta a Clara qué se pierde en cada corte y qué queda en pantalla. Marca las dos órdenes que emiten la figura de la niña.',
          type: 'multi', items: ['Orden 31', 'Orden 17', 'Orden 42', 'Orden 23'], answer: [0,3]
        },
        reveal: 'El director levanta una mano. Se para la rueda. Al otro lado del cristal, Vera le ve escribir «PAUSA» dos veces en la hoja de ensayo.',
        keepsake: 'Las dos órdenes de emisión'
      },
      {
        title: 'El museo de los recuerdos',
        intro: 'La guía se aparta para que Clara pueda leer las placas. Por el auricular, Vera le pide que no pase la página del cuaderno.',
        a: {
          source: 'Vitrina · piezas anteriores a 1999',
          clues: [
            'La bicicleta lleva los dos frenos de fábrica. Número de cuadro · 742.',
            'En el forro de la chaqueta se lee «Costuras del Norte».',
            'La página 8 del cuaderno termina en dos picos desiguales. El más corto queda junto al lomo.'
          ],
          task: 'Pregunta a Vera por las fotos antiguas, el número de la factura y la fecha del taller. Marca los dos objetos que deben figurar como réplicas.',
          type: 'multi', items: ['Bicicleta', 'Cuaderno', 'Chaqueta'], answer: [0,2]
        },
        b: {
          source: 'Fotos de Vera y factura de atrezo',
          clues: [
            'El freno derecho de mi bici está reparado con alambre. La de la factura tiene el cuadro 742 y se compró en 2004.',
            'Costuras del Norte abrió en 2001.',
            'Guardé el trozo que falta en la página 8. Para encajar, el pico corto de la página debe quedar junto al lomo.'
          ],
          task: 'Pide a Clara los contornos y las etiquetas. Conserva la pieza original con el detalle que la identifica. El resto irá a la guía de montaje.',
          type: 'choose', items: ['Bici · alambre', 'Cuaderno · pico corto interior', 'Chaqueta · taller de 1998', 'Cuaderno · pico corto exterior'], answer: [1]
        },
        reveal: '—Ese trocito de papel era un billete de tren —dice Vera—. De tu cama a la mía.\nClara devuelve el cuaderno a la vitrina. En la guía de montaje encuentra un plano de los bastidores doblado en cuatro.',
        keepsake: 'La guía de montaje de las réplicas'
      },
      {
        title: 'Entre bastidores',
        intro: 'Un carro cruza el pasillo. Detrás deja dos líneas de polvo blanco que terminan en la pernera negra del director.',
        a: {
          source: 'Precintos bajo las cajas',
          clues: [
            'Caja de la huella doble · precinto de dos rayas, número 64.',
            'Caja de la huella ancha · precinto de una raya gruesa, número 27.',
            'Caja de la huella estrecha · precinto de hilo, número 72.'
          ],
          task: 'Pide a Vera las flechas de vuelta del tramo común de los dos carros de vídeo. Traza cada casilla en sentido inverso, desde el almacén hasta el escenario.',
          type: 'map', answer: ['D4','C4','C3','B3','B2','B1','A1']
        },
        b: {
          source: 'Parte de movimiento · carros de vídeo',
          clues: [
            'Prensa · rueda doble. Sala · ancha. Vestuario · estrecha y sin material audiovisual.',
            'Flechas hacia el almacén, desde el escenario A1 · → ↓ ↓ → ↓ →.',
            'En D4 se guardan las cajas. El técnico pide los precintos en el orden sala, prensa.'
          ],
          task: 'Averigua con Clara qué precintos corresponden a las dos huellas de vídeo. Elige el par en el orden que exige el técnico para apartar las copias.',
          type: 'choose', items: ['64 · 27', '72 · 64', '27 · 72', '27 · 64'], answer: [3]
        },
        reveal: 'El técnico saca los dos discos de las cajas y abre la hoja de sustitución. Al lado del título de la locución alguien ha anotado a lápiz «Dejar dos segundos para el abrazo».',
        keepsake: 'La hoja de sustitución'
      },
      {
        title: 'La voz de una hija',
        intro: 'La primera palabra le llega a Clara por el altavoz de la izquierda. Se quita un auricular. En el derecho, una niña se queda a mitad de una inspiración.',
        a: {
          source: 'Mesa de cortes · locución de la gala',
          clues: [
            '«Papá» · ola de dos tiempos y una aspiración de uno que se corta.',
            '«Perdóname» · dos golpes de un tiempo del motor del frigorífico.',
            '«Por haberte hecho sufrir» · dos olas de dos tiempos cada una. La respiración ya ha terminado.'
          ],
          task: 'Pide a Vera las frases originales. Devuelve cada fragmento a su grabación en el orden en que suena en el montaje.',
          type: 'order', items: ['Lectura escolar', 'Vídeo de playa', 'Ensayo de gala', 'Disculpa a Clara'], answer: [1,3,0]
        },
        b: {
          source: 'Tres grabaciones sin cortar',
          clues: [
            'Playa · «Papá…». Toma aire hasta el final. «¡Mira qué alto salto!»',
            'Cocina · «Clara, perdóname, te he roto el tren». Arranca el frigorífico.',
            'Lectura escolar · «Por haberte hecho sufrir, dijo el marinero». Al fondo suena el mar de una cinta.'
          ],
          task: 'Pide a Clara la duración de cada ruido en los tres cortes. Reproduce los seis pulsos en orden, corto para un tiempo y largo para dos. Señalarás el montaje en ambos canales.',
          type: 'signal', answer: [1,0,0,0,1,1]
        },
        reveal: 'Vera deja correr la cinta de la playa hasta que se oye el chapuzón. El director tacha la entrada del abrazo.\n—¿Tenéis algo que pueda buscar en el resto del material?\nClara abre el sobre y saca la transparencia.',
        keepsake: 'Las tres frases completas'
      },
      {
        title: 'Las nueve golondrinas',
        intro: 'La luz de la cabina atraviesa la lámina. Nueve sombras pequeñas se posan en las butacas. En la primera fila, una roza el respaldo que lleva el nombre de Vera.',
        a: {
          source: 'Transparencia · abertura de las colas',
          clues: [
            'Fila superior · A 22° · B 15° · C 32°.',
            'Fila central · D 6° · E 28° · F 10°.',
            'Fila inferior · G 40° · H 18° · I 36°.',
            'La cornisa se monta por filas, desde la abertura menor hasta la mayor.'
          ],
          task: 'El escenario queda arriba. Pide a Vera la orientación de los picos en cada fila. Voltea las tres aves que miran en dirección contraria.',
          type: 'multi', items: ['Ave A', 'Ave B', 'Ave C', 'Ave D', 'Ave E', 'Ave F', 'Ave G', 'Ave H', 'Ave I'], answer: [0,3,8]
        },
        b: {
          source: 'Diapositivas · picos y reversos',
          clues: [
            'Picos de izquierda a derecha, antes de voltear. Arriba · ↓ ↑ ↑.',
            'Centro · ↓ ↑ ↑. Abajo · ↑ ↑ ↓.',
            'En los reversos se distinguen siete letras y dos sellos de invierno. Cada fila lleva tres piezas.'
          ],
          task: 'Pide a Clara las aberturas y el sentido de montaje. Encaja las nueve diapositivas por filas. Lee los reversos seguidos para abrir el registro de cesiones.',
          type: 'order', items: ['A · M', 'B · R', 'C · R', 'D · M', 'E · A', 'F · I', 'G · Hielo', 'H · A', 'I · Nieve'], answer: [3,5,1,7,0,4,2,8,6]
        },
        reveal: 'MIR · AMA · R. Nieve y hielo. En el registro del salón de invierno se ven dos tintas. La firma de Beatriz es azul. La palabra «indefinida» tiene el negro brillante de una impresión reciente.',
        keepsake: 'La cesión del salón de invierno'
      },
      {
        title: 'El discurso del hombre del año',
        intro: 'Clara estira las cuartillas de su padre sobre el atril. Del margen cuelgan tres pestañas de colores. Vera tiene un único pase de prueba antes de que abran las puertas.',
        a: {
          source: 'Discurso · anotaciones de regiduría',
          clues: [
            '«Regreso» · abrir retrato de la niña. «Perdón» · subir la voz grabada.',
            '«Segunda oportunidad» · generar portada automática a partir del retrato.',
            'El plano del teatro y la música de entrada tienen autorización. El acta exige comprobar sala y prensa.'
          ],
          task: 'Pregunta a Vera qué señales carecen de permiso. Marca las tres frases que hay que tachar de la copia de regiduría.',
          type: 'multi', items: ['Gracias al teatro', 'Su regreso', 'A la orquesta', 'Me pidió perdón', 'Segunda oportunidad'], answer: [1,3,4]
        },
        b: {
          source: 'Panel de permisos · simulación de prensa',
          clues: [
            'Regreso y perdón · casilla de consentimiento vacía.',
            'Segunda oportunidad · hereda los permisos del regreso. La miniatura se regenera al simular la salida.',
            'Teatro y orquesta · cesión vigente. El aplauso entra en directo.'
          ],
          task: 'Pide a Clara qué activa cada señal sin permiso. Excluye los tres recursos de ambos pases, incluida la vista previa que vuelve a aparecer en prensa.',
          type: 'multi', items: ['Locución', 'Música', 'Foto de Alba', 'Plano de sala', 'Aplauso', 'Miniatura'], answer: [0,2,5]
        },
        reveal: 'El micrófono abierto\n\nSala y prensa, limpias. El director firma la retirada en los dos canales. Vera dobla el acta hasta que cabe en el bolsillo del impermeable azul marino. Es el primer papel que guarda con los dos nombres.\nPor el retorno del atril se oye a Gabriel ensayar a oscuras. «Durante todos estos años he soñado con escuchar dos palabras». Se detiene. «No, dejad que haya silencio aquí. Las cámaras tienen que estar sobre mí».\nSuena el teléfono del teatro. Es Beatriz.\n—Sé qué fotografías habéis encontrado. Venid al Miramar antes de que vuelva vuestro padre. Traed la de la escalera.\n—¿La de las niñas?\n—La de la mujer que se ve en el espejo.',
        keepsake: 'El acta de retirada de sala y prensa'
      }
    ],
    decision: {
      prompt: 'Para la vigilia del día 14, el director ofrece a Vera dos formas de acceso. La imagen de Alba queda bloqueada en ambos casos. ¿Cómo quiere entrar Vera?',
      options: [
        ['Identificarse a solas con el director', 'El director cierra la puerta y escucha a Vera. Le da un pase reservado, sin nombre por fuera. Clara lo guarda con el acta.', 1],
        ['Pedir el cotejo firmado por Clara', 'Clara firma el cotejo y recoge la orden de revisión documental. Vera comprueba que basta para entrar el día 14.', 0]
      ]
    }
  },
  {
    n: 7,
    title: 'Los secretos del Miramar',
    intro: 'Salón de invierno, 9 de noviembre. La lluvia ha dejado un reguero desde la entrada hasta la alfombra. La última huella se detiene justo delante de la pared.',
    steps: [
      {
        title: 'El salón de invierno',
        intro: 'Sobre el piano han dejado un vaso de agua. Cuando Clara empuja la primera pata, el agua forma pequeños círculos. Al otro lado de la sala algo roza la madera.',
        a: {
          source: 'Guía del espejo · moldura de latón',
          clues: [
            'En el cristal, la franja blanca queda a la izquierda de la chimenea.',
            'La sombra de la manilla corta la tercera de cinco juntas, contando desde abajo.',
            'El pestillo real está al otro lado de la imagen. Solo hay que invertir izquierda y derecha.'
          ],
          task: 'Pide a Vera las referencias de la foto. Elige las huellas de las patas, la orientación de la estrella y el objeto frente al que va el espejo.',
          type: 'dial', items: ['Sofá', 'Balcón', 'Dos marcas', 'Chimenea', 'Puerta', '4 huellas'], answer: [5,1,3]
        },
        b: {
          source: 'Copia de Beatriz · salón antes de la reforma',
          clues: [
            'Las cuatro patas del piano dejan círculos hundidos en el pelo de la alfombra.',
            'La estrella de la esquina apunta al balcón. En el centro del espejo se ve la boca de la chimenea.',
            'La manilla asoma en la franja blanca de la moldura.'
          ],
          task: 'Pide a Clara la posición reflejada de la franja y la altura de la manilla. Invierte la copia y presiona la junta real contando desde el suelo.',
          type: 'choose', items: ['Izquierda · 3', 'Derecha · 2', 'Izquierda · 4', 'Derecha · 3', 'Derecha · 4'], answer: [3]
        },
        reveal: 'El espejo gira y deja al descubierto una puerta de servicio. Una foto suelta asoma entre el cristal y el marco. Del otro lado de la puerta, las fichas del guardarropa aún cuelgan de los cordeles. La primera que roza Clara se da la vuelta. En el dorso hay dos iniciales bordadas una encima de otra.',
        keepsake: 'La puerta detrás del espejo'
      },
      {
        title: 'El guardarropa de las desaparecidas',
        intro: 'Hay nueve abrigos y un carrete de hilo azul. Beatriz le da a Vera una caja de talones partidos. En la tapa, una camelia prensada se deshace al abrirla.',
        a: {
          source: 'Talones de abrigo · cortes y agujeros',
          clues: [
            'Cada corte admite tres separaciones entre agujeros, de una, dos o tres rayas. El segundo agujero queda libre.',
            'Corte en V · el agujero libre es redondo, alargado y redondo, respectivamente.',
            'Corte recto · alargado, alargado, redondo.',
            'Corte en arco · redondo, redondo, alargado.'
          ],
          task: 'Pide a Vera las separaciones confirmadas para cada corte. Une a su talón las seis viajeras que llegaron a las Camelias. Deja aparte las tres pendientes.',
          type: 'multi', items: ['V · 1', 'V · 2', 'V · 3', 'Recto · 1', 'Recto · 2', 'Recto · 3', 'Arco · 1', 'Arco · 2', 'Arco · 3'], answer: [0,1,4,5,6,8]
        },
        b: {
          source: 'Casa de las Camelias · talones de viaje',
          clues: [
            'Por orden de llegada. Corte en V · una raya, dos rayas.',
            'Corte recto · dos rayas, tres rayas. Corte en arco · una raya, tres rayas.',
            'El cordón solo pasa por los agujeros libres de los talones con llegada confirmada.'
          ],
          task: 'Pregunta a Clara por la forma del agujero libre en cada pareja. Sigue el orden de llegada con una puntada corta para el redondo y larga para el alargado.',
          type: 'signal', answer: [0,1,1,0,0,1]
        },
        reveal: 'El hilo azul se tensa en la última percha. En el bolsillo del uniforme se lee «Lucía Salvatierra». Dentro, en una hoja de cuadros, la niña dibujó el pasillo que une el salón con su habitación. Contó hasta los pasos que hacen crujir el suelo.',
        keepsake: 'El plano del bolsillo de Lucía'
      },
      {
        title: 'La habitación de Lucía',
        intro: 'Clara levanta el visor de cartón. El borde está pulido en el punto exacto donde Lucía apoyaba la nariz. El cielo ocupa toda la ventanilla.',
        a: {
          source: 'Mesa de Lucía · instrucciones bajo el visor',
          clues: [
            'Primero, esconder la silla bajo la mesa. Las hendiduras del asiento encajan allí con las patas del trípode.',
            'El visor se abre a la altura elegida antes de girar hacia el horizonte.',
            'La tapa de la película queda libre al encajar la luna en el borde de la barandilla.'
          ],
          task: 'Pregunta a Vera qué dibujo encaja con la habitación. Ajusta el soporte del visor, la marca de altura y la dirección que hace tocarse luna y barandilla.',
          type: 'dial', items: ['Costa', 'I', 'Cama', 'III', 'Mesa', 'Patio', 'II'], answer: [4,6,0]
        },
        b: {
          source: 'Dibujos de Lucía · ventana y trípode',
          clues: [
            'La línea de base en los tres dibujos es el canto de la mesa. La cama queda por debajo.',
            'Hacia la costa · I muestra cielo. En II la barandilla roza la luna. En III la luna queda suelta.',
            'Hacia el patio · el depósito de agua ocupa las tres vistas.'
          ],
          task: 'Pide a Clara las instrucciones de montaje. Ordena los cuatro gestos que permiten abrir el alojamiento de la película.',
          type: 'order', items: ['Girar a la costa', 'Levantar tapa', 'Encajar silla', 'Abrir visor'], answer: [2,3,0,1]
        },
        reveal: 'Cuatro horas a lápiz. La última está escrita tan fuerte que ha traspasado el cartón. Vera apoya la oreja contra el tabique. Se oye a Beatriz pasar las hojas del libro.',
        keepsake: 'La tapa del visor de Lucía'
      },
      {
        title: 'Las cuatro llamadas',
        intro: 'Una taza volcada dejó un cerco en la mesa de la operadora. La mitad de la mancha sigue en las etiquetas. La otra mitad se fue con el papel de la máquina.',
        a: {
          source: 'Centralita · altura de las manchas',
          clues: [
            'Cocina · dos rayas. Puerto · una. Habitación 24 · cuatro. Exterior · tres.',
            'Cable exterior · el último enlace empieza en 6 y termina en 8. Entre ambas cifras hay un 4.',
            'El magnetófono se activa al escoger en el directorio el destino de la última salida.'
          ],
          task: 'Pide a Vera las alturas del cerco de café, de la primera llamada a la última. Conecta en orden las cuatro clavijas.',
          type: 'order', items: ['Puerto', 'Exterior', 'Cocina', 'Habitación 24'], answer: [2,3,0,1]
        },
        b: {
          source: 'Papel de la operadora · apuntes de Lucía',
          clues: [
            '21:48 · mancha a dos rayas. 22:16 · cuatro, a la hora del parte del VHS.',
            '22:52 · una raya. 23:09 · tres rayas.',
            'La última perforación cae bajo la línea de las 23:09. Las tres cifras de destino están en el cable.'
          ],
          task: 'Pregunta a Clara qué cable usaron a las 23:09 y cómo se leen sus cifras. Sigue la salida hasta su destino para reproducir la cinta.',
          type: 'choose', items: ['684 · Portería', '648 · Despacho de Gabriel', '468 · Recepción', '846 · Casa de Gabriel'], answer: [1]
        },
        reveal: '«Están arriba. En la veinticuatro».\nLa cinta deja oír dos golpes de porcelana. Beatriz recoge la taza del alféizar y vuelve a dejarla en el plato. Los mismos dos golpes.',
        keepsake: 'Centralita del salón · cuatro llamadas'
      },
      {
        title: 'El precio de una mentira',
        intro: 'Beatriz coloca la pulsera de Lucía encima de los papeles para que no se levanten las esquinas. La tira de plástico apenas rodea dos dedos de su madre.',
        a: {
          source: 'Facturas de Lucía · carta de Gabriel',
          clues: [
            'Clínica del Mar · tratamiento, 84.500 pesetas. Segunda factura · 37.800 pesetas.',
            'Carta del 12 de noviembre de 1999. «Me haré cargo del tratamiento». Firma de Gabriel.',
            'La llamada del hotel fue el 14. La clínica debía recibir el importe íntegro en un solo pago.'
          ],
          task: 'Pide a Vera la fecha y el destinatario del pago que cubre las facturas. Presenta solo los tres documentos de la historia, por fecha, antes de interrogar a Beatriz.',
          type: 'order', items: ['Pago a la clínica', 'Promesa de Gabriel', 'Anticipo a Beatriz', 'Llamada del hotel', 'Devolución'], answer: [1,3,0]
        },
        b: {
          source: 'Libro mayor · noviembre de 1999',
          clues: [
            '13 nov · anticipo a Beatriz, 12.000. El 15 se devuelve el anticipo.',
            '16 nov · dos pagos directos a la Clínica del Mar, 122.300 y 123.200 pesetas.',
            '17 nov · 122.300 a suministros del hotel. La cuenta de cada destinatario está sellada en su fila.'
          ],
          task: 'Pide a Clara los importes y el nombre del centro. Suma las facturas y elige la transferencia directa por la cantidad exacta.',
          type: 'choose', items: ['Hotel · 122.300', 'Clínica · 123.200', 'Beatriz · 12.000', 'Clínica · 122.300'], answer: [3]
        },
        reveal: '—¿Qué te pidió después? —pregunta Vera.\nBeatriz empuja la primera caja hacia ella.\n—Que cada vez que viniera alguien con una foto a preguntar por vosotras, le avisara a él primero.',
        keepsake: 'La promesa y el pago a la clínica'
      },
      {
        title: 'La mujer detrás de la cámara',
        intro: 'Dos tiras de película se han pegado por una esquina. Clara las separa al trasluz. Entre una y otra, el mar sube casi media torre.',
        a: {
          source: 'Negativos y tira de la centralita',
          clues: [
            '35 · brazalete en la mano que recibe la cámara. 36 · muelle a ras del agua, reloj corregido a las 02:43.',
            'Serie aparte · torre vista desde arriba, esquinas oscuras de un visor de cartón.',
            'En la hoja del salón, la última llamada está a las 23:09. Cada división a su derecha añade un minuto.'
          ],
          task: 'Pide a Vera las referencias de altura y equipo. Elige la atribución correcta, primero para la toma 36 y después para la serie elevada.',
          type: 'choose', items: ['Lucía · Beatriz', 'Beatriz · Beatriz', 'Lucía · Lucía', 'Beatriz · Lucía'], answer: [3]
        },
        b: {
          source: 'Horizontes de referencia · reverso de las tiras',
          clues: [
            'Beatriz · correa sujeta al brazalete del hotel. Desde el muelle la pasarela corta el horizonte.',
            'Lucía · visor de cartón con las esquinas dobladas. Desde su ventana se ve la torre desde arriba.',
            'Al superponer la hoja a la serie de la ventana, un quinto pulso queda cinco divisiones a la derecha del último. En la del muelle no encaja.'
          ],
          task: 'Pregunta a Clara la hora de la última llamada del salón y el valor de cada división. Introduce en cuatro cifras la hora del pulso ajeno al registro.',
          type: 'code', answer: [2,3,1,4]
        },
        reveal: 'Cinco minutos después\n\n—Yo le dije en qué habitación estaban. Cuando llegó al hotel, ya os habíais ido. Nunca entendí cómo supo por dónde ibais a salir.\nBeatriz saca una cinta del cajón.\n—Hasta que oí esto.\nPrimero suena una moneda devuelta. Después, una niña que intenta respirar sin que se note que está llorando.\n«Papá, soy yo. ¿Me prometes que si te lo digo vas a dejar que me quede con mamá?»\nVera mira a Clara. Clara pulsa pausa.\n—Esa soy yo.\nSe queda mirando el carrete inmóvil.\n—Me acuerdo de la moneda. Era de cien pesetas. No me acuerdo de qué le dije.',
        keepsake: 'La quinta llamada · línea de las 23:14'
      }
    ],
    decision: {
      prompt: 'La moneda sigue en el estuche. Clara la recoge. Vera guarda por separado las dos series de negativos y las dos cintas. ¿Qué le pide Clara?',
      options: [
        ['Que se quede con ella un momento', 'Vera acerca la silla. El carrete sigue inmóvil entre las dos.', 1],
        ['Que la deje a solas con el recuerdo', 'Vera sale al pasillo y deja la puerta entornada. Clara cierra la mano sobre la moneda.', 0]
      ]
    }
  }
];
