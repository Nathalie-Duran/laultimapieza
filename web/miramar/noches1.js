export default [
{
  n:1,title:'La postal',
  intro:'Barcelona, 3 de noviembre de 2026. Clara Valdés abre el buzón y se le cae la compra. En la postal, su hermana Vera sostiene el periódico de hoy. Sigue teniendo los once años que tenía cuando desapareció.',
  steps:[
    {
      type:'postal',title:'La postal imposible',
      intro:'«Mamá tenía razón. Papá sabe dónde estoy. Ven sola. Y recuerda lo que hicimos con el pájaro». Clara llama a San Elías, a Marcos Andrade, hijo del inspector que buscó a Vera hasta el día de su muerte. Gabriel Valdés, el padre de las niñas, acaba de vender los terrenos del faro. Van a demolerlo el día 14.',
      reveal:'Vera sostenía una cartulina en blanco. Alguien pegó el periódico encima. El remite lleva el sello del Hotel Miramar, en San Elías. Hay una reserva pagada a nombre de Clara en la habitación 24.\n«Dejad dos llaves. Mi hermana llegará primero».'
    },
    {
      title:'La habitación que no existe',
      intro:'Esa noche, después del último vuelo a Galicia, Clara recorre el pasillo del Miramar. Las puertas saltan de la 23 a la 25. En la 23, al correr las perchas de un armario, descubre cuatro adornos de bronce.\n—Marcos, ¿sigues en el archivo?\n—Tengo una foto de tu habitación. Y hay una puerta donde estás tú.',
      a:{
        source:'Armario de la 23',
        clues:['De frente, en el extremo izquierdo, hay un pez de bronce.','En el extremo derecho, una luna.','La bisagra de arriba está rota. La de abajo aún gira.'],
        task:'La foto de Marcos muestra el armario en un espejo. Pídele las cuatro cifras de izquierda a derecha y márcalas en el orden que tendrían frente a ti.',
        type:'code',answer:[6,1,8,3]
      },
      b:{
        source:'Archivo municipal · Miramar, 1962',
        clues:['«Interior de la 23 visto en el espejo del tocador».','Bajo los adornos se leen, de izquierda a derecha, 3 · 8 · 1 · 6.','En la reforma taparon las cifras con pintura.'],
        task:'Clara te describe el armario de frente. Elige la ampliación del espejo que muestra los dos adornos extremos en el orden reflejado y la bisagra rota a la altura correcta.',
        type:'choose',items:['Pez · luna · arriba','Luna · pez · abajo','Luna · sol · arriba','Luna · pez · arriba','Pez · luna · abajo'],answer:[3]
      },
      reveal:'El fondo del armario se desliza sobre un carril. Al otro lado hay una cama hecha, un teléfono y dos vasos de agua. Del picaporte interior cuelga un disco de latón. Habitación 24.',
      keepsake:'Fotografía del armario'
    },
    {
      title:'Al otro lado de la puerta',
      intro:'El armario se cierra a la espalda de Clara. La llamada se corta. Suena el teléfono de la mesilla.\n—Clara, soy Marcos. He bajado a recepción. Te oigo respirar en el auricular, ¿me oyes tú?',
      a:{
        source:'Carril de emergencia bajo la cama',
        clues:['La palanca arranca en D1.','El surco baja hasta D3 y gira hacia la izquierda.','Dos casillas después, sube una hasta el resorte.'],
        task:'Pide a Marcos las tres marcas del cierre. Ajusta las ruedas de la puerta de izquierda a derecha, empezando por la marca del pestillo superior.',
        type:'dial',items:['Ancla','Pino','Pez','Luna','Barco'],answer:[3,2,0]
      },
      b:{
        source:'Cuadro de desbloqueo en recepción',
        clues:['Pestillo superior · cuarto menguante.','En el centro hay un animal con escamas.','Abajo, el hierro que sujeta un barco al fondo.'],
        task:'Mueve la palanca por el surco que describe Clara. Marca la casilla de partida y cada paso hasta el resorte.',
        type:'map',answer:['D1','D2','D3','C3','B3','B2']
      },
      reveal:'El armario cede. Clara encaja una silla entre las hojas y vuelve al teléfono. Marcos la espera en el rellano con las manos vacías. Del auricular cuelga aún una voz de mujer.\n—Pedid la cinta de anoche. Antes de que graben encima.',
      keepsake:'Llamada a la 24'
    },
    {
      title:'La cinta olvidada',
      intro:'En recepción, el monitor marca las 22:10. Una mujer deja una maleta sobre el mostrador y mueve los labios en silencio. El sonido se grabó aparte, en una cinta que aún gira bajo el escritorio.',
      a:{
        source:'Cámara de recepción · anoche',
        clues:['22:06 · el conserje baja la persiana.','22:08 · un vaso se hace añicos.','22:10 · la mujer acerca la boca al micrófono.'],
        task:'Marcos escucha la cinta. Señala los dos sonidos que aparecen también en la imagen. Son las únicas marcas fiables para sincronizar ambos registros.',
        type:'multi',items:['Portazo','Persiana','Campanilla','Rotura de cristal','Sirena','Pasos'],answer:[1,3]
      },
      b:{
        source:'Contador de la grabadora',
        clues:['22:09 · traqueteo de una persiana al bajar.','22:11 · estalla un vaso y alguien barre el cristal.','El reloj de la cinta mantiene siempre el mismo desfase.'],
        task:'Compara con Clara la hora de cada ruido en los dos relojes. Introduce la hora y los minutos que marcará tu grabadora cuando la mujer se acerque al micrófono.',
        type:'code',answer:[2,2,1,3]
      },
      reveal:'La voz por fin encaja con los labios.\n—Guárdeme el equipaje de Alicia. Vendrá a buscarlo una de las hijas de Elena.\n—¿Cómo voy a saber cuál?\n—Pregúntele por el pájaro.',
      keepsake:'Cinta de recepción · 22:10'
    },
    {
      title:'El equipaje de Alicia',
      intro:'—Vera y yo encontramos una golondrina herida. Mamá nos dejó cuidarla en una caja de zapatos.\nEl conserje reconoce la historia y les trae una maleta. Sobre el cuero gastado resalta un escudo de esmalte.',
      a:{
        source:'Remaches del asa',
        clues:['Hay dos remaches redondos junto a la costura y uno alargado a su derecha.','Tras el corte del cuero, uno redondo y dos alargados.','Una flecha va desde la costura hacia el cierre.'],
        task:'Marcos tiene el dibujo del escudo familiar. Pulsa solo sus tres emblemas, desde la punta superior hasta la base.',
        type:'order',items:['Concha','Ancla','Faro','Golondrina','Luna'],answer:[2,3,0]
      },
      b:{
        source:'Escudo en el resguardo de equipaje',
        clues:['En la punta, una torre que guía a los barcos.','En el centro, el ave que cuidaron las hermanas.','A sus pies, una vieira abierta.'],
        task:'Clara ve los remaches del asa. Repite el patrón en el pulsador desde la costura. Da un toque corto por cada remache redondo y uno largo por cada alargado.',
        type:'signal',answer:[0,0,1,0,1,1]
      },
      reveal:'Dentro hay una foto de un recién nacido y dos pulseras de hospital. Ambas llevan el código SL-860312-04. En la grande aún se lee «Alicia». En la pequeña, «Niña · 12 de marzo de 1986 · 03:17 · 3.120 g».\nClara vuelve la foto. Alguien ha escrito una sola palabra. «Perdóname».',
      keepsake:'Pulseras y foto del bebé'
    },
    {
      title:'La última huésped',
      intro:'El conserje asegura que anoche solo se alojaron cuatro personas. Clara pausa el vídeo justo cuando una manga roja cruza el mostrador.\n—Entonces, ¿a quién le dio esa llave?',
      a:{
        source:'Segunda declaración del conserje',
        clues:['«Primero llegó el músico, con un violín bajo el brazo».','«Después, dos hermanas en una sola habitación. Compartían un paraguas».','«Al marinero le regalé mi pipa. Luego ya vino ella».'],
        task:'Marcos ha examinado el recibo de la mujer. Pídele la hora y averigua cómo pagó. Elige la habitación que encaja con los dos datos.',
        type:'choose',items:['11 · 22:10 · tarjeta','15 · 22:01 · efectivo','12 · 22:10 · efectivo','18 · 22:15 · tarjeta','16 · 22:15 · efectivo'],answer:[2]
      },
      b:{
        source:'Libro de caja del Miramar',
        clues:['En la esquina del recibo se lee 22:10.','Solo se admite tarjeta o efectivo. Quien paga con tarjeta siempre firma.','El recibo está sin firmar.'],
        task:'Clara ha conseguido que el conserje recuerde quién llegó antes que la mujer. Ajusta una rueda por habitación con los objetos de esos huéspedes, por orden de llegada.',
        type:'dial',items:['Pipa','Paraguas','Maleta','Violín','Bastón'],answer:[3,1,0]
      },
      reveal:'El conserje se quita las gafas.\n—Cinco personas. Cuatro habitaciones. La del abrigo rojo se quedó en la 12. Me pagó una noche más para que dejara la cama tal como estaba.\nEn la planta de arriba alguien arrastra un mueble.',
      keepsake:'Recibo de la habitación 12'
    }
  ],
  decision:{
    prompt:'El conserje quiere saber qué había en la maleta. Al otro lado del cristal, un hombre levanta el móvil para hacer una foto.',
    options:[
      ['Guardar las pulseras y pedir una copia del vídeo','Marcos anota la hora y protege la fotografía con un sobre. El conserje les guarda la cinta original.',1],
      ['Mostrarle la foto delante del cristal','El hombre baja el móvil. Antes de que Marcos llegue a la puerta, el coche ya ha doblado la esquina.',0]
    ]
  }
},

{
  n:2,title:'La mujer del abrigo rojo',
  intro:'4 de noviembre. Todo el día ha colgado de la 12 un cartel de «No molestar». Al caer la noche, Clara ve en el espejo del pasillo cómo una mano con la manga roja lo gira del revés. Cuando dobla la esquina, solo queda un carrito de llaves.',
  steps:[
    {
      title:'El huésped invisible',
      intro:'El carrito sigue rodando por el pasillo. Marcos lo detiene con el pie. Entre las llaves cuelgan dos fichas de servicio todavía mojadas.',
      a:{
        source:'Huellas en la alfombra',
        clues:['Junto a la 12, la suela estampó una estrella de cinco puntas.','A mitad del pasillo dejó una media luna.','La última huella, junto al carrito, parece una ola.'],
        task:'Pregunta a Marcos cómo se distinguen las llaves del personal de noche. Separa las dos que cumplen ambas condiciones.',
        type:'multi',items:['Cobre · lisa','Latón · rayada','Hierro · rayada','Latón · lisa','Cobre · rayada','Latón · doble raya'],answer:[1,5]
      },
      b:{
        source:'Inventario bajo la bandeja',
        clues:['Huéspedes · cobre. Mantenimiento · hierro. Servicio · latón.','Turno de día · sin marcas. De noche se graba una raya por cada copia, una o dos.'],
        task:'El cierre del carrito tiene tres ruedas. Reconstruye el recorrido que ve Clara en la alfombra, desde la habitación hasta el carrito.',
        type:'dial',items:['Luna','Sol','Ola','Estrella','Ancla','Caracola'],answer:[3,0,2]
      },
      eco:'llave',
      reveal:'En el doble fondo del carrito hay una llave de latón envuelta en hilo rojo. Abre la antigua lavandería. Clara roza el hilo con el pulgar.\n—Mamá marcaba así mis cosas para el colegio. Las de Vera iban en verde.',
      keepsake:'Llave de la lavandería'
    },
    {
      title:'Las prendas olvidadas',
      intro:'Detrás de la calandra se balancea una hilera de perchas. El abrigo rojo gotea sobre las baldosas. Alguien lo ha colgado entre prendas que llevan años acumulando polvo.',
      a:{
        source:'Etiquetas cosidas al forro',
        clues:['Lino · tres puntadas rojas y una verde.','Algodón · seis puntadas, dos de ellas verdes.','Lana · dos rojas y tres verdes.'],
        task:'Marcos tiene la tabla de clasificación. Ordena las cinco prendas de la barra empezando por la que se plancha a menor temperatura. Resuelve los empates con la norma del bolsillo.',
        type:'order',items:['Falda · algodón','Abrigo · lana','Blusa · seda','Camisa · algodón','Mantel · lino'],answer:[2,1,3,0,4]
      },
      b:{
        source:'Tabla de planchado',
        clues:['De menor a mayor calor · seda, lana, algodón y lino.','Para el mismo tejido, primero las prendas con bolsillo.','Solo la camisa y el abrigo tienen bolsillo.'],
        task:'Clara ve las etiquetas del lote rojo. Cuenta únicamente sus puntadas rojas. Introduce una cifra por tejido en este orden, lana, algodón y lino.',
        type:'code',answer:[2,4,3]
      },
      reveal:'Una lengüeta de metal cae del bolsillo del abrigo. En el reverso lleva una flecha y dos letras grabadas a punta de tijera. C. V.\nEn el hueco del montacargas, una campana da un solo golpe.',
      keepsake:'Ficha del abrigo rojo'
    },
    {
      title:'El montacargas',
      intro:'Marcos separa las hojas de la reja. La cabina se ha quedado entre dos pisos. Por la rendija asoma la esquina de un sobre con una dirección de Barcelona.',
      a:{
        source:'Guía del contrapeso',
        clues:['El cable parte del gancho de A4.','Pasa dos poleas hacia la derecha y dos hacia arriba.','Vuelve una a la izquierda y sube otra hasta el freno.'],
        task:'Marcos puede leer la placa del motor. Elige la palanca que trae la cabina a la lavandería sin perder el sobre. Fíjate en el sentido y en la carga.',
        type:'choose',items:['Subir · ligera','Bajar · pesada','Subir · pesada','Bajar · ligera','Parada'],answer:[3]
      },
      b:{
        source:'Placa del motor',
        clues:['La lavandería ocupa la parada más baja.','Solo lleva papeles. Con menos de un kilo se usa la marcha de carga ligera.','El selector de carga pesada hace saltar la bandeja al frenar.'],
        task:'Pide a Clara que siga el cable en el esquema. Marca el gancho, cada polea intermedia y el freno para liberar el contrapeso.',
        type:'map',answer:['A4','B4','C4','C3','C2','B2','B1']
      },
      reveal:'El sobre cae en la palma de Clara. Detrás vienen otros cinco, atados con una goma de pelo. Todos llevan su nombre y direcciones donde vivió. En el remite, la misma V que su hermana dibujaba como un pájaro en vuelo.',
      keepsake:'Seis sobres para Clara'
    },
    {
      title:'Las cartas que nunca recibí',
      intro:'«Te vi salir del examen. Me dio tanta alegría que aprobara mi hermana que casi se lo cuento a la chica de la papelería». Clara dobla el papel por la misma línea que marcaron otros dedos.',
      a:{
        source:'Matasellos de las seis cartas',
        clues:['Los sobres están numerados por fecha.','Del primero al tercero · Galicia, fuera de Galicia, fuera de Galicia.','Del cuarto al sexto · Galicia, Galicia, fuera de Galicia.'],
        task:'Marcos ha ordenado los recuerdos de las cartas. Elige los tres objetos que corresponden a momentos de tu vida que la remitente presenció en persona.',
        type:'multi',items:['Ramo de boda','Permiso de conducir','Llave del piso','Foto de clase','Caja de mudanza','Pulsera de hospital'],answer:[1,2,4]
      },
      b:{
        source:'Fragmentos escritos a mano',
        clues:['«Estaba junto a la autoescuela cuando te dieron el carné».','«Te vi probar la llave del primer piso en que viviste sola».','«El día de la mudanza se te abrió una caja en el portal. Todavía me acuerdo de los libros bajo la lluvia».'],
        task:'Vera dibujó una clave en el sexto sobre. Pide a Clara los matasellos en orden. Envía un destello corto por cada carta sellada en Galicia y uno largo por cada carta sellada fuera.',
        type:'signal',answer:[0,1,1,0,0,1]
      },
      reveal:'Entre dos cartas hay una respuesta. «Vera, deja de buscarme. Me das miedo». Debajo se distingue la firma de Clara.\n—Marcos, yo nunca escribí esto.',
      keepsake:'Cartas sin entregar'
    },
    {
      title:'La firma de Clara',
      intro:'La respuesta está fechada en 2007. Marcos apoya el papel en la ventana y sujeta encima una ficha del hotel que Clara sí recuerda haber firmado. Las dos rúbricas encajan hasta en el temblor del último trazo.',
      a:{
        source:'Ficha de hospedaje original',
        clues:['Entrada · 8 de julio de 2007.','Clara firmó al devolver la llave, dos días después.','La tinta azul ha dejado un pequeño borrón al final de la firma.'],
        task:'Superpón la firma de la carta sobre el cristal siguiendo las marcas que ve Marcos. Pulsa desde el primer contacto de la pluma hasta el borrón, sin saltar casillas.',
        type:'map',answer:['A2','B2','B3','C3','D3','D2','D1']
      },
      b:{
        source:'Cuadrícula sobre la supuesta respuesta',
        clues:['La pluma toca el papel en A2, pasa a B2 y baja una fila.','Cruza la tercera fila hacia la derecha hasta el margen.','Sube junto al borde hasta la primera fila, donde aparece el borrón.'],
        task:'Pide a Clara la fecha de la firma auténtica, no la fecha de entrada. Busca la hoja de calco con el día seguido del mes, dos cifras por dato.',
        type:'code',answer:[1,0,0,7]
      },
      reveal:'En el papel carbón aparece la frase invertida. Hasta el borrón azul se copió a lápiz. En 2007 alguien falsificó la respuesta de Clara para que Vera dejara de escribirle.\nEn el margen hay una instrucción. «Devolver la cámara a la 12».',
      keepsake:'Respuesta falsificada de 2007'
    },
    {
      title:'La habitación 12',
      intro:'Esta vez la puerta está abierta. Una cinta de vídeo espera sobre la almohada. Alguien ha dibujado en la moqueta, con tiza de costura, el contorno de cuatro muebles.',
      a:{
        source:'Estuche de la cinta',
        clues:['Cámara de viaje · entrada redonda.','Junto al conector se lee 6 V.','«Adaptadores de repuesto en el tocador de la 24».'],
        task:'Marcos reconoce qué mueble bloquea a cuál. Ordénalos según debéis apartarlos para acceder al hueco de la pared.',
        type:'order',items:['Escritorio','Armario','Silla','Biombo'],answer:[3,2,0,1]
      },
      b:{
        source:'Marcas en la moqueta',
        clues:['El biombo tapa el respaldo de la silla.','La silla está encajada bajo el escritorio.','La pata del escritorio impide abrir el armario. Hay un hueco en la pared detrás.'],
        task:'Al volver a la 24 tendréis que encender la cámara. Pide a Clara los dos datos del estuche y recupera del tocador el adaptador compatible.',
        type:'choose',items:['Redondo · 9 V','Plano · 6 V','Redondo · 6 V','Cuadrado · 9 V','Plano · 12 V'],answer:[2]
      },
      reveal:'Tras el armario encuentran la cámara. De vuelta en la 24, Marcos conecta el adaptador y Clara pulsa reproducción. Elena se acerca al objetivo, tan cerca que se oye el roce de su pelo.\n—Intenté llevaros a las dos. Pase lo que pase, tu hermana nunca te abandonó.\nLa pantalla se funde a negro. Después, una última imagen. Una servilleta escrita a mano. «Mañana, a las nueve. Cafetería del puerto. Mesa 6».',
      keepsake:'Grabación de Elena'
    }
  ],
  decision:{
    prompt:'Clara quiere llevar la cinta a la cita. Marcos encuentra un vídeo con una cinta en blanco conectado al televisor.',
    options:[
      ['Llevar el original a la mesa 6','Clara guarda la única grabación de su madre en el bolso. En el ascensor, una mano detiene las puertas y vuelve a retirarse.',0],
      ['Hacer una copia y guardar el original','Marcos se queda a grabarla. Clara le pide que rebobine un momento. Quiere oír una vez más cómo su madre dice «las dos».',1]
    ]
  }
}
];
