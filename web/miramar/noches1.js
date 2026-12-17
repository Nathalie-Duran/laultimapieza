export default [
{
  n:1,title:'La postal imposible',
  intro:'Barcelona, 3 de noviembre de 2026. A Clara Valdés, restauradora de fotografías, le llega una postal de su hermana. Vera desapareció en San Elías hace veintisiete años. En la foto sigue teniendo once. El periódico que sostiene es el de hoy.',
  steps:[
    {
      type:'postal',title:'La postal imposible',
      intro:'El día 14 van a demoler el faro. Clara llama a Marcos, su amigo de infancia, ahora policía en San Elías. Le pide que busque la serie original en el archivo del estudio de su padre.',
      reveal:'En la tercera toma Vera sostenía una cartulina en blanco. La portada del periódico estaba pegada encima. La copia se entregó el 2 de noviembre en el Hotel Miramar, habitación 24. Hay una reserva a nombre de Clara.\n«Dejad dos llaves. Mi hermana llegará primero».\nClara guarda intacta la ventana de papel y reserva el primer vuelo a Galicia.',
      keepsake:'La ventana de papel'
    },
    {
      title:'La habitación que no existe',
      intro:'Beatriz Salvatierra le entrega a Clara una llave con el número 23. Donde debería estar la 24 termina el pasillo. Marcos abre dos planos del Miramar, uno de antes de la reforma y otro de después.',
      a:{
        source:'El armario de la 23',
        clues:['La manilla está a la derecha. Hay tres huecos para los adornos.','Directorio del hotel. Las extensiones coinciden con el número de la habitación. La 23 es la última impar.','El vuelo de las golondrinas empieza junto al suelo. La de la derecha está a media altura. La del centro toca el techo.'],
        task:'Pide a Marcos la posición de la manilla y la fila de latón. Reconstruye de izquierda a derecha los tres adornos tal y como deben quedar en el armario.',
        type:'dial',items:['Ancla','Barco','Luna','Estrella'],answer:[1,0,2]
      },
      b:{
        source:'El plano y el espejo del Miramar',
        clues:['Al superponer la escalera y la bajante, falta un cuarto entero junto a la 23.','La foto se tomó frente al espejo. En el reflejo, la manilla queda a la izquierda.','Fila de latón del reflejo, de izquierda a derecha. Luna, ancla y barco.'],
        task:'Desde la 23, llama al cuarto que sigue en la numeración. Cuando suene, pulsa las tres golondrinas de abajo arriba. Clara ve las alturas.',
        type:'order',items:['Ave central','Marcar 23','Ave izquierda','Marcar 24','Ave derecha','Marcar 25'],answer:[3,2,4,0]
      },
      reveal:'El timbre suena detrás del armario. Al pulsar la última golondrina se aparta el fondo. Hay dos camas pequeñas, un televisor de tubo y un abrigo infantil. Clara cruza el umbral. El panel se cierra a su espalda.',
      keepsake:'La planta que falta'
    },
    {
      title:'Al otro lado de la puerta',
      intro:'La puerta no tiene pomo. Clara arrastra la lámpara hasta las camas. Al levantar un oso de peluche oye algo metálico. Marcos encuentra una foto de esa habitación en 1999.',
      a:{
        source:'Los marcos de las diapositivas',
        clues:['Por el lado mate se leen los números. El hotel lleva un 4 y la linterna del faro un 3.','La playa lleva un 1. La escalera de caracol, un 7.','En el vídeo hay una ranura del tamaño de la cinta que guarda la caja.'],
        task:'Marcos tiene la ruta de la excursión y sabe dónde buscar la llave del proyector. Coloca las diapositivas en el orden del viaje.',
        type:'order',items:['Linterna del faro','Playa','Hotel','Escalera'],answer:[2,1,3,0]
      },
      b:{
        source:'El paseo de las niñas',
        clues:['Bajo el lazo del oso hay una costura distinta. En ese bolsillo guardaban la llave del proyector.','Salieron del hotel, recogieron conchas en la arena y subieron por la escalera de caracol.','La excursión terminó en la linterna del faro.'],
        task:'Clara lee los números de los marcos. Abre la caja con las cuatro cifras en el orden de la excursión para poder reproducir la cinta.',
        type:'code',answer:[4,1,7,3]
      },
      reveal:'La cinta entra en el vídeo y el pestillo interior se suelta. Clara deja una zapatilla en el umbral. En la pantalla, dos niñas esperan a que una mujer termine de hablar.',
      keepsake:'La cinta del proyector'
    },
    {
      title:'La cinta olvidada',
      intro:'La más pequeña de las niñas mira a la cámara. Detrás se distinguen tres mujeres. Se cierra una ventana. La imagen se llena de nieve justo cuando alguien contesta al teléfono.',
      a:{
        source:'La imagen del salón',
        clues:['El reloj del salón marca las 22:26 en el instante en que el marco golpea la ventana.','Tras el golpe quedan doce segundos de vídeo. Luego solo hay nieve.','Se ven los labios de Elena, Beatriz y Alicia. Ninguna tiene el teléfono en la mano.'],
        task:'Usa el parte horario de Marcos para corregir el reloj del salón. Ajusta el desfase y escoge cuántos segundos de sonido conservar después del último fotograma.',
        type:'choose',items:['Adelantar 10 min · 18 s','Atrasar 10 min · 30 s','Atrasar 10 min · 18 s','Atrasar 12 min · 10 s'],answer:[2]
      },
      b:{
        source:'La copia de sonido',
        clues:['El parte da las 22:16 al mismo tiempo que el golpe de la ventana.','Desde ese golpe hasta la última sílaba de la grabación hay treinta segundos de sonido.','Tras las tres mujeres se oye a un hombre al teléfono.'],
        task:'Sitúa el golpe de la ventana en la pista de imagen. Clara tiene el reloj sin corregir. Marca la hora que se ve en pantalla en cuatro cifras.',
        type:'code',answer:[2,2,2,6]
      },
      reveal:'Al hacer coincidir el golpe, se oye a Gabriel al teléfono. Pasan dieciocho segundos que nadie dejó en el vídeo. Una voz infantil dice «Clara, si lo encuentras, busca lo que dejó Alicia en consigna». En la funda hay un resguardo doblado.',
      keepsake:'Los dieciocho segundos'
    },
    {
      title:'El equipaje de Alicia',
      intro:'Tres maletas verdes, tres etiquetas intercambiadas. Clara deja el resguardo junto a los cierres. En una esquina del papel queda media ala estampada en tinta azul.',
      a:{
        source:'El depósito de equipajes',
        clues:['El asa está arriba. Por fuera la maleta mide seis centímetros más de lo que permite el interior.','Al apartar el forro, la esquina junto al asa a la izquierda cede. La de enfrente, a la derecha, está rígida.','Abajo ocurre lo contrario.'],
        task:'Usa la ficha de Marcos para elegir la costura, recuperar la llave y reconstruir el sello. Ordena un paso de cada clase.',
        type:'order',items:['Ave vertical','Costura recta','Abrir la contera','Costura en cruz','Ave tumbada','Desenroscar el mango'],answer:[3,5,0]
      },
      b:{
        source:'Ficha de depósito 17',
        clues:['En la esquina se cruzan dos pespuntes en forma de aspa.','La llave se guarda en la rosca del mango curvo del paraguas.','El sello circular se completa cuando el ave del resguardo queda erguida sobre la otra mitad.'],
        task:'Clara ha retirado el forro. Señala las dos esquinas que ceden para liberar el doble fondo. Orienta el asa hacia arriba.',
        type:'multi',items:['Abajo izquierda','Arriba izquierda','Arriba derecha','Abajo derecha'],answer:[1,3]
      },
      reveal:'Bajo el forro aparecen dos pulseras de hospital, una fotografía de Alicia Montenegro y una autorización firmada por Elena. Clara guarda las pulseras por separado. De momento no sabe a quién pertenece cada una.',
      keepsake:'Las dos pulseras'
    },
    {
      title:'La última huésped',
      intro:'—La habitación se cerró en 2001 y nadie ha reclamado la maleta —dice Beatriz.\nClara pone la reserva sobre el mostrador. Marcos tiene abierto el registro del hotel. Conviene empezar por algo que Beatriz pueda comprobar.',
      a:{
        source:'Las respuestas de Beatriz',
        clues:['Tengo la reserva de la 24 y el resguardo de la maleta de Alicia, con el número 17.','Debajo del secante hay dos mitades de sello. En la del ancla se adivina una firma. La del barco está en blanco.','Beatriz baja la voz. «Primero enséñame lo que tienes tú. Luego que me diga Marcos qué pone en el libro».'],
        task:'Pregunta a Marcos qué dos documentos corresponden a los tuyos. Presenta las parejas como pide Beatriz, primero la habitación y después la maleta. Termina separando los talones.',
        type:'order',items:['Resguardo','Consulta de Gabriel','Separar talones','Reserva','Duplicado reciente','Acusar a Beatriz'],answer:[3,4,0,1,2]
      },
      b:{
        source:'El registro de recepción',
        clues:['La llave de la 24 tiene un duplicado de esta semana. Gabriel preguntó por la maleta 17.','Dos talones se han quedado pegados. El de consigna dice «Una caja». El de alojamiento solo tiene un 12.','En la matriz de consigna queda media ancla. En la de alojamiento asoma la proa de un barco.'],
        task:'Pide a Clara las otras mitades de los sellos. ¿Qué firmó la persona que dejó su nombre y qué queda por preguntarle a Beatriz?',
        type:'choose',items:['Alojamiento · ¿De quién es la caja?','Consigna · ¿Quién ocupó la 21?','Consigna · ¿Quién ocupó la 12?','Alojamiento · ¿Quién ocupó la 12?'],answer:[2]
      },
      reveal:'El ancla encaja. La firma de Irene Costa corresponde al depósito de una caja. En el talón de la 12 falta el nombre.\n—Irene Costa dejó esto para ti —dice Beatriz.\n—¿Y la 12?\nBeatriz mira hacia la escalera.\n—La mujer que acaba de subir llevaba un vestido rojo.\nClara extiende doce sobres sobre la colcha. Dentro del primero hay una copia de la reserva. «Cuando oigas el timbre de la 12, abre el segundo sobre». En la otra mesilla, el cerco de una taza sigue húmedo.\n—Marcos, ¿has encontrado a Irene Costa?\n—Hay varias. Necesito algo más.\nUna llave roza la cerradura. Clara mira por la mirilla. Al doblar la esquina, el vuelo de un vestido rojo roza la barandilla. Portazo. Suena una campanilla en recepción. Otra le responde desde la planta de servicio. Clara guarda la postal con las pulseras y se mete el segundo sobre en el bolsillo.',
      keepsake:'Dos llaves'
    }
  ],
  decision:{
    prompt:'Marcos pregunta si la mujer del pasillo pudo enviar la postal. El matasellos empieza a correrse.',
    options:[
      ['Mandarle una foto de la postal completa','Marcos amplía el matasellos. —Dejemos la firma en una inicial hasta que podamos leerla mejor.',1],
      ['Guardarla en la funda por ahora','—Solo he visto el vestido —dice Clara. Marcos apunta «Irene Costa» junto a la caja y «Huésped sin identificar» junto a la 12.',0]
    ]
  }
},
{
  n:2,title:'La mujer del vestido rojo',
  intro:'4 de noviembre. Por un instante, el espejo del ascensor devuelve la espalda de la mujer del vestido rojo. Un reloj le cuelga de la muñeca izquierda. Las puertas se cierran. Del carro de la ropa cuelga una bufanda gris. El segundo sobre contiene una tira de papel perforado. «Cuando éramos pequeñas sabíamos quién pedía el desayuno sin mirar el número de la habitación. ¿Te acuerdas de cómo?».',
  steps:[
    {
      title:'El huésped invisible',
      intro:'El cristal de la puerta todavía vibra. Al sonar el timbre, tres banderas de metal saltan sobre el mostrador. Una cuarta campanada parece venir de la escalera.',
      a:{
        source:'El llamador y la tira perforada',
        clues:['La primera bandera se alza con una nota grave. Las dos siguientes se mueven con notas agudas.','La cuarta campanada no levanta ninguna bandera. Tras una pausa larga se oye un timbre sostenido.','Una tubería con una cesta dibujada termina en la lavandería. La de la tetera va a la cocina.'],
        task:'Marcos tiene el código de las habitaciones. Reproduce el ritmo de la 12 con golpes largos para las notas graves y cortos para las agudas. Omite el eco.',
        type:'signal',answer:[1,0,0]
      },
      b:{
        source:'Muestrario de campanas',
        clues:['21 · grave, aguda. 24 · aguda, aguda, grave.','12 · una grave seguida de dos agudas. El eco no mueve los indicadores.','Un timbre sostenido pide ropa limpia. Un doble timbre corto pide desayuno.'],
        task:'Pide a Clara los golpes que movieron las banderas y el aviso tras la pausa. Elige la habitación y sigue la tubería del servicio solicitado.',
        type:'choose',items:['24 · cesta','12 · tetera','21 · cesta','12 · cesta','24 · tetera'],answer:[3]
      },
      reveal:'La hebra de lana gris encaja en el diente roto del carro que ha bajado a la lavandería. La ficha de la 12 sigue sin firma. Clara levanta la bufanda. Lleva la etiqueta del hotel. Debajo hay tres abrigos del almacén de objetos perdidos.',
      keepsake:'La llamada de la 12'
    },
    {
      title:'Las prendas olvidadas',
      intro:'El carrusel de perchas avanza a tirones. Clara detiene un abrigo con la trabilla nueva. En un bolsillo, una fotografía se ha quedado pegada al forro.',
      a:{
        source:'El revés de la fotografía',
        clues:['Al soltar el broche interior se levanta el forro. En el reverso de la foto se lee «1999».','Tres iniciales debajo de las tres figuras. De izquierda a derecha, E., B. y A.','La mujer de en medio lleva las llaves de recepción.'],
        task:'Marcos tiene el libro de arreglos. Reproduce las tres puntadas que identifican la reparación de la trabilla para abrir la costura correcta.',
        type:'signal',answer:[1,1,0]
      },
      b:{
        source:'Libro de arreglos y visitas',
        clues:['Para un puño se dan dos puntadas cortas y una larga. El cuello se marca con una corta entre dos largas.','La trabilla lleva dos largas y una corta. Abre el broche por dentro y levanta el forro en vez de tirar de la foto.'],
        task:'Cruza las iniciales que ve Clara con las visitas y el personal de 1999. Coloca a las tres mujeres de izquierda a derecha. La propietaria del hotel lleva las llaves.',
        type:'order',items:['Alicia Montenegro','Beatriz Salvatierra','Lucía Salvatierra','Elena'],answer:[3,1,0]
      },
      reveal:'Elena, Beatriz y Alicia, juntas en 1999. Al fondo de la foto hay un montacargas. Clara da la vuelta al carro y descubre la misma palanca que asoma detrás de Elena, con unas sábanas dibujadas.',
      keepsake:'Las tres mujeres'
    },
    {
      title:'El montacargas',
      intro:'Una flecha sube y baja sin que el cajón llegue a ninguna planta. La botonera tiene dibujos en vez de números. La luz ámbar sigue encendida.',
      a:{
        source:'Las dos caras del cajón',
        clues:['La fotografía está tomada desde atrás. Se ve la hoja trasera abierta y la primera luz ámbar.','En el reflejo de la cocina se abre la hoja delantera y se enciende la segunda luz.','El cartel del piso superior dice «Para abrir, espere a que la flecha se apague».'],
        task:'Pide a Marcos los tres pisos en orden de servicio. Con las puertas aseguradas, acciona los botones que llevan el cajón desde la parada más baja hasta correspondencia.',
        type:'order',items:['Paloma','Campana','Cesta','Cazuela'],answer:[2,3,0]
      },
      b:{
        source:'Manual de mantenimiento',
        clues:['El primer viaje baja a la lavandería, identificada con una cesta.','La siguiente parada es la cocina. La cazuela solo responde tras cerrar la compuerta del lado opuesto.','Arriba está correspondencia. El correo lleva el dibujo de una paloma.'],
        task:'Clara ve qué compuerta se abre en cada parada. Ordena los dos cierres y, ya en la planta superior, las dos operaciones para acceder al cajón.',
        type:'order',items:['Abrir arriba','Cerrar delantera','Esperar flecha apagada','Cerrar trasera','Abrir en cocina'],answer:[3,1,2,0]
      },
      reveal:'El cajón se detiene a ras del suelo. En una cesta hay paquetes de cartas atados por años. El nombre del primer sobre está escrito con una tinta violeta que Clara recuerda haber elegido en una papelería. Clara Valdés.',
      keepsake:'La cesta del correo'
    },
    {
      title:'Las cartas que nunca recibí',
      intro:'Al desplegar la primera carta se deshace el borde del papel. Marcos pide a Clara que acerque a la luz las mitades de los sellos. Tiene delante los acuses de San Elías.',
      a:{
        source:'Cartas desde Oporto',
        clues:['Cambio de colegio. Dos perforaciones y media concha en el sello.','Primer carrete. Una sola perforación y la punta de un ancla.','Primera exposición en Barcelona. Tres perforaciones y un ala.'],
        task:'Usa los matasellos de salida de Marcos. Reconstruye las tres cartas desde la primera que se envió hasta la última. Las devoluciones llevan otra fecha.',
        type:'order',items:['Exposición','Colegio','Carrete'],answer:[1,2,0]
      },
      b:{
        source:'Matasellos de salida',
        clues:['Oporto, 2000. Dos perforaciones. Devuelta en 2004.','Oporto, 2003. Una perforación. Recibida por un familiar.','Oporto, 2011. Tres perforaciones. Recibida por un familiar.'],
        task:'Pide a Clara los dibujos de los sellos. Une los acuses a colegio, carrete y exposición, en ese orden. Todos deben corresponder al domicilio de Gabriel en San Elías.',
        type:'order',items:['Ala · familiar','Concha · rehusado','Concha · Oporto','Ancla · familiar'],answer:[1,3,0]
      },
      reveal:'Las tres cartas llegaron a la casa de Gabriel. También la que lleva el sello de «Rehusado». En el margen de la última, la letra se aprieta para que quepa una frase más. «Si quieres que deje de escribirte, dímelo tú». Clara busca una respuesta suya. Solo encuentra fotocopias de recibos.',
      keepsake:'Los tres acuses'
    },
    {
      title:'La firma de Clara',
      intro:'Los tres acuses llevan la firma de Clara. Puede desplazar cada acetato o girarlo. Al estirarlo, la copia deja de servir para una comparación.',
      a:{
        source:'La mesa de calco',
        clues:['El recibo auténtico no tiene mancha. Los tres acuses repiten una fibra del papel escolar junto a la rúbrica.','La hoja de recogida va unida al albarán 17. El 71 es un justificante de devolución.','En el albarán 17 se leen las iniciales G. V.'],
        task:'Pregunta a Marcos por los dos rasgos de la autorización escolar. Elige el ajuste que permite comprobar la misma huella en las tres copias sin alterar su tamaño.',
        type:'choose',items:['Alinear por la C · mancha derecha','Estirar la raya · mancha izquierda','Alinear por la raya · mancha izquierda','Girar el recibo · sin mancha'],answer:[2]
      },
      b:{
        source:'La autorización escolar',
        clues:['Hay una mancha aislada a la izquierda de la C.','La raya bajo el apellido es una referencia fija. Al superponerla, las tres manchas deben coincidir.','El impreso es anterior al primer envío desde Portugal.'],
        task:'Elige dos pruebas, una sobre cómo se hizo la firma y otra sobre quién recogió el correo. Clara conoce el papel y el albarán.',
        type:'multi',items:['Tres firmas independientes','Recogida 71 · Gabriel','Firma reproducida','Recogida 17 · Gabriel','Recogida 17 · Elena'],answer:[2,3]
      },
      reveal:'Coinciden la mancha y hasta una fibra del impreso escolar. Gabriel recogía las cartas y devolvía a la remitente una copia de la firma de Clara. Al separar los acetatos cae una llave plana.',
      keepsake:'La firma reproducida'
    },
    {
      title:'La habitación 12',
      intro:'La llave abre el escritorio de la 12. Dentro hay un billete de barco, una cinta de Elena y una foto a la que le falta una esquina. Marcos frota con grafito el relieve de un parte de guardia.',
      a:{
        source:'La cinta de Elena',
        clues:['En la foto, el ancla queda partida por la esquina que falta. El billete solo acredita una reserva.','Al final de la grabación Elena dice «Andrade llevará a las niñas».','El nombre debe aparecer en el registro de la patrulla del puerto.'],
        task:'Marcos ve el calco del parte. Elige la esquina que completa el ancla y el relieve para recuperar la frase final de la cinta.',
        type:'choose',items:['Ancla a la izquierda · dos aros','Ancla a la derecha · un aro','Ancla a la izquierda · un aro','Ancla a la derecha · dos aros'],answer:[3]
      },
      b:{
        source:'Relevo de la patrulla',
        clues:['La punta del ancla que falta en la foto mira a la derecha.','El sello en relieve tiene dos aros concéntricos. En el billete solo hay uno.'],
        task:'Pide a Clara la última frase exacta de Elena. Selecciona al agente y el documento que lo sitúa de guardia para abrir el registro.',
        type:'choose',items:['Andrade · billete','Andrade · parte de patrulla','Costa · parte de patrulla','Salvatierra · lista de reservas'],answer:[1]
      },
      reveal:'El inspector Andrade, padre de Marcos, ayudó a preparar una salida por mar. Vibran dos teléfonos.\nEn la foto que recibe Clara, Marcos está sentado frente a una mujer de vestido rojo. A ella solo se le ve la espalda. En la mesa del Café del Puerto, una placa de latón con el seis. «Antes de contarle lo de las cartas, pregúntale por qué estaba con ella».\nA Marcos le llega una foto de Clara entrando sola en la 24, tomada mientras hablaba con él. «¿Te ha dicho qué encontró en la maleta?».\n—¿Sigues ahí?\n—Sí.\n—¿Pasa algo?',
      keepsake:'Lo que cada uno sabe'
    }
  ],
  decision:{
    prompt:'Cada teléfono conserva una fotografía y la hora a la que llegó. ¿Cuándo queréis enseñároslas?',
    options:[
      ['Compartir las dos fotografías ahora','Al llegar al café, Clara acerca su silla a la de Marcos. Juntos amplían el encuadre que recibieron la víspera.',1],
      ['Esperar a estar cara a cara','Clara se queda de pie hasta que Marcos le enseña la foto de la 24. Solo entonces deja la suya sobre la mesa.',0]
    ]
  }
}
];
