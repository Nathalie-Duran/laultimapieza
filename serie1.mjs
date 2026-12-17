export default {
  title: 'Los que cobraron mi muerte',
  tagline: 'Cada año me dan el pésame. Este año he venido a cobrar.',
  logline: 'Doce desconocidos se citan en un balneario a punto de cerrar. En el archivo del puerto, sus indemnizaciones llevan treinta años pagadas. Los doce han venido andando.',
  roles: ['Dentro del hotel', 'Archivo del puerto'],
  epilogue: '17 de octubre de 2026. Abre el quiosco del puerto. Una mujer de cuarenta y ocho años pide un helado de pistacho y doce postales. Va a invitar a comer a once personas. La última se la manda a sí misma. «Querida Inés, sigo aquí. Por cierto, te sienta muy bien el mar».',
  cases: [
    {
      id: 1, title: 'Mi más sentido pésame',
      hook: 'Cada 14 de octubre, Inés recibe una postal por su propia muerte. Este año viene firmada por su hijo. Inés nunca ha tenido hijos.',
      open: '14 de octubre de 2026. A Inés Vidal le gustaría ver el mar desde el hotel San Telmo. De momento ve un candado. El balneario cierra el viernes y la aseguradora la ha citado aquí para saldar una cuenta de 1996. Desde el archivo del puerto podéis ayudarla a entrar.',
      beats: [
        ['Un poco de saliva', 'Levantad la esquina del sello y buscad el mismo dibujo en las antiguas tarjetas de acceso.', 'La gaviota tiene un ala de más. Es la marca del personal de temporada. En el dorso se lee «Entra por donde salías a fumar».', 'Postal|Sello|Gaviota|Pase'],
        ['La puerta pequeña', 'Seguid el camino de las lavanderas en el plano y encajad la muesca del pase en la verja de servicio.', 'La puerta cede. A ambos lados del paseo hay coronas de flores. Inés cuenta doce. En la suya pone «Mamá, te espero en recepción. Joel».', 'Plano|Lavadero|Pase|Verja|Corona'],
        ['Una mala broma', 'Colocad las postales de pésame sobre las respuestas que Inés guardó de la compañía.', 'Cada vez que reclamó le dijeron que era un error de imprenta. En la última carta falta media línea. El papel carbón conserva el golpe de las letras.', 'Postal|Reclamación|Carta|Calco'],
        ['De qué murió Inés', 'Recuperad la frase del calco con el alfabeto de la máquina del muelle.', '«Muerta en acto de servicio. Baños de vapor». A Inés le entra la risa. «Yo vendía helados. En Soria».', 'Carrete|Tecla|Letra|Calco'],
        ['El cucurucho', 'Casad la ficha del quiosco con el talón de la última paga de aquel verano.', 'El mismo grupo explotaba el quiosco y el hotel. Alguien recortó la firma de Inés por la mitad de una mancha de helado de pistacho.', 'Quiosco|Talón|Mancha|Firma'],
        ['El borde verde', 'Buscad la mitad que falta en los recibos de socorro de la aseguradora y reconstruid el impreso.', 'Encaja en una solicitud de auxilio para huérfanos. El fondo del personal adelantaba dinero con un parte del director. Nunca se comunicó la muerte al Registro Civil.', 'Tijeras|Borde|Solicitud|Parte'],
        ['Doce ramos', 'Emparejad las cintas de las coronas con las nóminas de las sucursales del grupo.', 'Hay un empleado de cada establecimiento. Entran los otros once, vivos, mojados y de bastante mal humor. Eusebio, el jardinero de otra sucursal, es el único que no pregunta quién es Joel.', 'Cinta|Nómina|Sucursal|Corona'],
        ['Los hijos', 'Unid los talones del fondo a las dedicatorias y completad la hoja de beneficiarios.', 'Se entregaron doce ayudas a un hogar para niños. Cada una llevaba el nombre de un hijo distinto. En la foto del primero asoma un diente de leche sujeto con hilo rojo.', 'Talón|Cinta|Nombre|Retrato']
      ],
      dilemma: ['Leer los doce nombres en voz alta', 'Dar a cada cual su sobre cerrado'],
      endings: [
        'Al oír «Ángel», un hombre del grupo pide repetirlo. Así habría llamado a su hijo. La mesa se queda en silencio hasta que él mismo pide un café.',
        'El último en abrir su sobre es Eusebio, el jardinero. Le da la vuelta al retrato para que nadie vea que se le han empañado los ojos.',
        'Inés lee solo el suyo. Los demás le van pasando los sobres abiertos, uno a uno. «Vaya familia nos ha tocado», dice al fin.'
      ]
    },
    {
      id: 2, title: 'Servicio de cunas',
      hook: 'En el San Telmo se facturaron doce camas infantiles. La camarera que hizo las habitaciones jura que solo tuvo que cambiar una sábana.',
      open: 'En el mostrador del balneario os esperan tres llaves, un timbre y los retratos de doce supuestos huérfanos. La aseguradora pagó su estancia en 1996. Tere, la camarera de aquel turno, os pide que comprobéis algo antes de llamarla ladrona.',
      beats: [
        ['Las tres llaves', 'Comparad los dientes de las llaves con las improntas del taller del puerto y reponed sus etiquetas.', 'Las tres abren la misma habitación. Tere dice que las pidieron para un fotógrafo, un sastre y un dentista.', 'Llave|Cera|Molde|Etiqueta'],
        ['Que sonría', 'Alinead las sonrisas del álbum con las ampliaciones de la consulta dental.', 'El mismo incisivo cuelga del mismo hilo en las doce bocas. Suena el timbre. Un hombre de treinta y cinco años ha dejado un diente de leche en el mostrador.', 'Álbum|Lupa|Incisivo|Hilo|Timbre'],
        ['El hombre del diente', 'Componed el resguardo de la consulta y contrastad la fecha con la libreta de visitas.', 'Joel tenía cinco años. Aún guarda la caja donde su madre, Adela, le dejó una moneda por aquel diente. «Me pagaron mejor por las fotos».', 'Resguardo|Fecha|Visita|Caja'],
        ['Una tarde de modista', 'Vestid al niño de los retratos con las prendas que constan en la libreta del sastre.', 'Una chaqueta reversible, cuatro cuellos y una gorra dieron para doce hijos. En la última foto lleva un delantal de camarera prendido con alfileres.', 'Chaqueta|Cuello|Gorra|Delantal'],
        ['La maleta de Tere', 'Cotejad las iniciales bordadas en el delantal con las hojas de reparto de la lavandería.', 'El delantal era de Tere. Se lo quitaron durante el descanso. En el bolsillo llevaba la llave del armario de ropa limpia.', 'Bordado|Reparto|Bolsillo|Llave'],
        ['El peso de una mentira', 'Separad los fardos de toallas de los de sábanas con los pesajes del carro y las tarifas del lavadero.', 'Solo se lavó una sábana. Las otras once se cobraron como extraviadas y se descontaron del sueldo de Tere.', 'Carro|Toallas|Sábana|Descuento'],
        ['Servicio de noche', 'Levantad el fieltro del timbre y buscad en el libro de guardia quién autorizó el descuento.', 'Tere escondía allí las propinas. Queda una copia doblada de la orden de Andrés Salas, director del hotel. «Gastos de vestuario a cargo de pisos».', 'Timbre|Fieltro|Copia|Orden'],
        ['La propina', 'Reunid el recibo de vestuario y el sobre con el que pagaron a Joel.', 'El sueldo de Tere pagó las fotos. En el sobre de Joel hay dos billetes de tren y una nota para su madre. «Adela, procura que el chico no me llame papá en el vagón».', 'Recibo|Sobre|Billetes|Nota']
      ],
      dilemma: ['Pedir a Joel que le devuelva la moneda', 'Dejar la deuda a nombre del director'],
      endings: [
        'Joel pone la moneda en la palma de Tere. Ella le devuelve la caja. «Esto te lo pagó el ratoncito. A Salas ya le pasaré la factura».',
        'Tere abre una cuenta a nombre de Andrés Salas. En la casilla de cortesías escribe un cero tan grande que atraviesa la hoja.',
        'Tere toma el timbre y llama al director. Joel se queda a su lado. Durante un minuto largo los dos disfrutan del estruendo.'
      ]
    },
    {
      id: 3, title: 'Papá hasta la próxima parada',
      hook: 'El hombre al que Joel llamaba papá se bajó del tren sin despedirse. Atada al asiento dejó una maleta casi tan grande como el niño.',
      open: 'Joel reconoce la ventanilla del expreso de las salinas en una foto del hotel. En la mesa del vagón hay una carta. En el archivo tenéis el equipaje que nadie reclamó al llegar a destino.',
      beats: [
        ['La sal en el cristal', 'Prolongad el paisaje reflejado en la ventanilla con las fotos de los apeaderos.', 'La salina solo aparece a ese lado a la vuelta. La pareja de la foto ya regresaba al hotel. Joel recuerda haber vuelto solo.', 'Cristal|Salina|Apeadero|Foto'],
        ['Billete de menor', 'Reconstruid el trayecto con las perforaciones de los billetes y el libro del revisor.', 'El niño viajó gratis en el regazo de un adulto. En el parte consta que el adulto se apeó en una parada de servicio. El niño siguió con su maleta esposada al asiento.', 'Billete|Tenaza|Parte|Maleta'],
        ['La consigna', 'Identificad la maleta por las marcas de la cadena y encajad su ficha en el registro de objetos perdidos.', 'La maleta se guardó con el contenido intacto. Doce pijamas de niño, un bastón y una caja de cartón para tartas.', 'Cadena|Ficha|Bastón|Caja'],
        ['Merengue seco', 'Recuperad las letras de azúcar del fondo de la caja y completad el encargo de pastelería.', '«Feliz primer año, Hogar de Sal». El centro benéfico que cobró las doce ayudas estaba de aniversario antes de que muriera ninguna de las doce personas.', 'Merengue|Letras|Encargo|Tarta'],
        ['El bastón', 'Ajustad la longitud del bastón a las marcas de la puerta del vagón y cotejad el puño con el catálogo de atrezzo.', 'Es de goma. Una compañía de teatro lo alquiló para que un actor interpretase a un viudo en una colecta.', 'Bastón|Puerta|Puño|Catálogo'],
        ['Padre por horas', 'Haced coincidir el bigote del viudo con las pruebas de maquillaje que conserva la peluquería de la estación.', 'El actor era Juli Soler. «Tenía que llamarme papá en la función. Luego no había manera de que parase». La mujer de la foto es su compañera de reparto.', 'Bigote|Brocha|Espejo|Retrato'],
        ['Una carta sin abrir', 'Reconstruid la doblez de la carta de la mesa y cotejad la letra con los recibos de Juli.', 'Juli se apeó para avisar a Adela de que su hijo iba a participar en otra colecta. Un revisor debía acompañar a Joel hasta el puerto.', 'Carta|Pliegue|Recibo|Aviso'],
        ['El precio del regreso', 'Localizad el giro del revisor en las cuentas de la estación y seguid el talón hasta su emisora.', 'Juli gastó su caché entero en pagarle la escolta. El revisor mandó el cambio a Radio Salina. Al pie del giro anotó «No volváis a dejar al crío cerca de ese micrófono».', 'Giro|Taquilla|Cambio|Micrófono']
      ],
      dilemma: ['Pedir a Juli que venga a ver a Joel', 'Entregar a Joel la carta y el teléfono de Juli'],
      endings: [
        'Juli entra apoyado en un bastón de verdad. Joel prueba un «papá» muy bajito. «Ahora sí», contesta Juli. «Ya se ha bajado todo el mundo».',
        'Joel escribe una frase en el reverso de la carta antes de llamar. «Quiero que me cuentes el viaje desde el asiento de enfrente».',
        'Juli y Joel eligen el mismo bar sin consultarse. Los dos llegan con una caja de pasteles. Ninguno ha pedido merengue.'
      ]
    },
    {
      id: 4, title: 'Un minuto de pena',
      hook: 'El domingo que el pueblo entero lloró en la radio, alguien cobró por cada sollozo. Queda un micrófono abierto entre dos anuncios.',
      open: 'La hemeroteca conserva la lista de donantes de una maratón benéfica de 1996. La grabación del hotel lleva un aviso a lápiz. «Escuchar con la luz del estudio apagada». Averiguad qué compró el dinero de los oyentes.',
      beats: [
        ['A oscuras', 'Encajad la lámina del técnico sobre los pilotos de la mesa y seguid el canal que queda a la vista.', 'El técnico tapó con pintura el piloto del micrófono de invitados. A oscuras se filtra una raya de luz. Grababa incluso en las pausas.', 'Lámina|Piloto|Pintura|Canal'],
        ['Un niño al teléfono', 'Montad las pausas de los anuncios siguiendo las marcas del guion que se mandó a los comercios.', '«Otra vez, Joel. Esta vez di que se te ha olvidado la cara de tu madre». Se oye al niño contestar «Si la estoy viendo».', 'Guion|Anuncio|Pausa|Voz'],
        ['El otro lado del cristal', 'Cruzad el reflejo de la cabina con los asientos reservados en el programa de mano.', 'Adela, su madre, está sentada frente a él. Lleva la insignia de tesorera del Hogar de Sal. Joel aparta los auriculares.', 'Cristal|Butaca|Insignia|Programa'],
        ['Las seis lágrimas', 'Buscad las crestas idénticas en las ondas del estudio y en el disco de efectos de la emisora.', 'Una aguja que salta delata el mismo llanto seis veces. Procede de un sainete titulado El entierro de mi suegra.', 'Aguja|Disco|Surco|Onda'],
        ['El precio de llorar', 'Asociad los pases de ese sonido con los compromisos de pago de los patrocinadores.', 'Cada llanto disparaba una ronda de donativos. La fábrica de hielo ofreció pagar una plaza de comedor por cada llamada.', 'Pase|Llamada|Donativo|Plaza'],
        ['Menú infantil', 'Cotejad los vales de comedor con los recibos de pescado y pan de la lonja.', 'Se compró comida de verdad. Sesenta raciones diarias durante una huelga de treinta días. El albarán no menciona a los niños.', 'Vale|Pescado|Pan|Albarán'],
        ['Lo que quedó en caja', 'Repartid las fichas del recuento entre las entregas del comedor y los depósitos de la tesorera.', 'El dinero de la radio cubrió todas las comidas. Las doce ayudas por defunción seguían intactas. Alguien consiguió dos veces dinero para el mismo gasto.', 'Ficha|Comedor|Depósito|Saldo'],
        ['Petición del oyente', 'Recuperad la dedicatoria tapada por la sintonía y buscad la dirección del destinatario en el callejero.', '«Para los chicos del piquete, que coman caliente». La dirección es un embarcadero. Allí salía el barco que llevaba a los niños del Hogar de Sal a una isla.', 'Sintonía|Dedicatoria|Callejero|Muelle']
      ],
      dilemma: ['Emitir el truco del disco', 'Entregar la grabación a los donantes'],
      endings: [
        'La locutora pone el disco y cuenta el engaño. Una mujer llama para pedir el sainete entero. Fue la primera en donar y lleva treinta años sin reírse de aquello.',
        'El dueño de la fábrica de hielo escucha la pausa dos veces. Le pregunta a Joel si todavía le gusta la merluza. Le ha guardado un sitio en su mesa.',
        'La radio cede el micrófono a Joel. Dice su nombre y lo mantiene abierto un minuto, sin llorar. Nadie en la mesa se atreve a interrumpirle.'
      ]
    },
    {
      id: 5, title: 'El barco de los domingos',
      hook: 'Cada domingo un ferry llevaba a doce niños de excursión. La única vez que la capitana se negó a salir, los padres recibieron las fotos de la travesía igualmente.',
      open: 'En la terraza del hotel cuelga una foto de la excursión del Hogar de Sal. La capitana os envía el diario de aquel domingo, 13 de octubre de 1996. Si se demuestra que salió con el puerto cerrado, perderá el homenaje que el pueblo le ha organizado mañana.',
      beats: [
        ['Dos luces en la costa', 'Proyectad las luces de la foto sobre la carta de navegación del puerto.', 'La luz roja pertenece al espigón de tierra firme. En la foto el barco está de proa al puerto, aunque el pie dice «Rumbo a la isla».', 'Foto|Faro|Baliza|Proa'],
        ['La estela', 'Comparad la espuma de las fotos de ida y vuelta con los partes de oleaje.', 'Las dos estelas son idénticas. En una ampliación asoma una mano pequeña detrás del cristal. En otra, la misma mano cuelga de un clavo.', 'Espuma|Estela|Cristal|Clavo'],
        ['La tienda de disfraces', 'Reunid el recorte de la mano y los patrones que la escuela de teatro envió al muelle.', 'Una clase de plástica fabricó pasajeros de cartón para decorar el ferry en las fiestas. Después alguien los fotografió desde una lancha.', 'Recorte|Patrón|Cartón|Lancha'],
        ['El amarre', 'Reponed los precintos de temporal en la maqueta del embarcadero y cotejad sus números con la inspección del lunes.', 'Todos los precintos seguían enteros al amanecer. El barco pasó el domingo amarrado. Falta averiguar cuándo se hizo la foto.', 'Maqueta|Cabo|Precinto|Inspección'],
        ['Lo que marca el agua', 'Seguid la franja de óxido del casco hasta el nivel de marea que figura en la tabla de fiestas.', 'El barco zarpó el sábado. Llevaba un bulto tan pesado que el agua tapaba el borde de la pintura nueva.', 'Casco|Óxido|Marea|Pintura'],
        ['Olor a caldo', 'Separad el peso de las ollas del de los demás bultos según la báscula de carga.', 'La comida para los huelguistas bajó en el astillero. Para la isla quedó una sola caja de hierro, propiedad del balneario.', 'Báscula|Olla|Astillero|Caja'],
        ['La vuelta en seco', 'Reconstruid el traslado de la caja con el parte del marinero y las notas del encargado del hotel.', 'Un golpe de mar la tiró al agua. En el parte original, la capitana dictó «una caja al fondo». En la copia del hotel se lee «doce camas a bordo».', 'Grúa|Ola|Parte|Copia'],
        ['El reloj en tierra', 'Cotejad el reloj dibujado por la capitana con el catálogo de la venta de muebles del hotel.', 'Salas se quitó el reloj para tirarse a por la caja. Lo dejó en manos de un marinero. Treinta años después lo subastan con un gemelo y un botón azul.', 'Dibujo|Reloj|Gemelo|Botón']
      ],
      dilemma: ['Llevar los precintos al homenaje', 'Pedir que la capitana cuente el viaje del sábado'],
      endings: [
        'La capitana se cuelga los precintos junto a la medalla. A su nieta le explica que lo más difícil de llevar un barco es saber quedarse en tierra.',
        'La capitana cuenta lo de la caja. Desde la última fila un marinero grita que se ha saltado la parte en que Salas perdió los pantalones.',
        'El pueblo recibe un álbum de fotos con las fechas corregidas a mano. La capitana añade al pie de la última «Domingo libre. Ya tocaba».'
      ]
    },
    {
      id: 6, title: 'Una fortuna en el dobladillo',
      hook: 'La puja del reloj de oro se ha quedado en veinte euros. Por el botón de plástico de al lado ofrecen ocho mil. Quedan dos minutos para que caiga el martillo.',
      open: 'Venden el contenido del San Telmo. Inés quiere seguir el rastro de una caja de hierro que cayó al mar en 1996. El reloj que su dueño se quitó para rescatarla acaba de salir a subasta. Un comprador telefónico está haciendo algo muy raro.',
      beats: [
        ['La puja desplazada', 'Superponed las fichas del subastador a las fotografías remitidas a los compradores.', 'Han cambiado de lugar el reloj y el botón. El comprador pide ver el reverso del botón antes de subir la oferta.', 'Ficha|Foto|Reloj|Botón'],
        ['Una inicial de más', 'Ampliad los orificios del botón y comparad el grabado con las marcas de fábrica del puerto.', 'En la pasta azul hay un número de depósito. El comprador ofrece ocho mil euros y añade «Si lo abren, retiro la oferta».', 'Lupa|Orificio|Marca|Número'],
        ['El dueño de la voz', 'Cruzad la hora de la llamada con los comprobantes de cabina que dejó el encargado del hotel.', 'El comprador llama desde el vestíbulo. Andrés Salas lleva toda la tarde a seis pasos del martillo, escondido detrás de un periódico.', 'Llamada|Reloj|Cabina|Periódico'],
        ['Tres fichas de latón', 'Cotejad los cantos de las fichas con la tabla de tarifas del antiguo guardarropa de baños.', 'Una ficha daba derecho a una toalla. Dos, a una taquilla. Tres incluían el revelado del carrete de la excursión submarina.', 'Ficha|Toalla|Taquilla|Carrete'],
        ['La fotografía del lote', 'Reconstruid el traje del que se retiraron las tres piezas a partir de las fotos de inventario.', 'Del bolsillo del chaleco salió el reloj. El gemelo cerraba una manga. El botón iba cosido por dentro del dobladillo, lejos de cualquier ojal.', 'Chaleco|Reloj|Manga|Dobladillo'],
        ['El derecho de Tere', 'Buscad el resguardo de la prenda en la cesta de remiendos y cotejadlo con las reglas de la subasta.', 'El traje seguía pendiente de arreglo. Según las bases de la venta, el hotel solo puede vender sus muebles. La tasadora levanta el martillo y lo deja a un lado.', 'Cesta|Resguardo|Bases|Martillo'],
        ['Una uña de nácar', 'Ajustad los bordes de la tapa azul al dibujo del botón de muestra que usaba la sastrería.', 'Se abre como un pastillero. Dentro queda un vale para recoger negativos. Salas se acerca por fin. «Devuélvanme la única foto que tengo de mi hermana».', 'Muestra|Borde|Tapa|Vale'],
        ['Familia numerosa', 'Seguid el vale por las entregas del laboratorio y buscad el apellido de la mujer que firmó el encargo.', 'Adela Salas, hermana del director y madre de Joel, pagó por dos juegos de copias. Dejó uno en el laboratorio para cuando el niño fuese mayor.', 'Vale|Encargo|Firma|Copias']
      ],
      dilemma: ['Dejar que Salas vea las copias con su sobrino', 'Reservar el primer pase para Joel'],
      endings: [
        'Tío y sobrino se sientan juntos. Salas pregunta si puede fumar. «En el hotel, no», dice Joel. Es la primera vez que le prohíbe algo a su tío.',
        'Joel entra solo. Salas vuelve a desplegar su periódico. Inés se lo gira con delicadeza para que las letras queden del derecho.',
        'Joel deja a su tío a cargo del interruptor del pasillo. Durante el revelado, el antiguo director se toma muy en serio su nuevo oficio.'
      ]
    },
    {
      id: 7, title: 'Aguanta la respiración',
      hook: 'En las fotos de un rescate hay dos personas en el agua. La que parece estar ahogándose es la que lleva la cámara.',
      open: 'En el laboratorio del hotel os espera un rollo submarino de 1996. En el puerto conservan la carcasa de la cámara. Joel quiere saber por qué su madre, Adela, le dejó estas imágenes en lugar de una explicación.',
      beats: [
        ['Los agujeros de arrastre', 'Encajad la película cortada en la plantilla del laboratorio y restituid los márgenes de cada toma.', 'El primer fotograma muestra una caja hundida. En el siguiente, Andrés Salas estira el brazo hacia alguien que agita las piernas.', 'Película|Plantilla|Caja|Brazo'],
        ['Dos pares de aletas', 'Seguid las burbujas de las tomas y confrontadlas con el esquema de la carcasa panorámica.', 'La cámara mira delante y detrás a la vez. A un lado está Salas. Al otro, Adela se agarra al objetivo. Entre sus dientes lleva un fajo de billetes.', 'Aletas|Burbuja|Carcasa|Billetes'],
        ['El agua en los bolsillos', 'Relacionad las bandas de papel que flotan junto a Adela con las fajas numeradas de la caja de ahorros.', 'Son las doce ayudas del fondo de huérfanos. El cajero lo entregó el viernes, con los partes de defunción aún en blanco. La interventora aceptó que se rellenaran el lunes 14.', 'Banda|Número|Fajo|Recibo'],
        ['La tapa abierta', 'Alinead las bisagras de la caja con las posiciones de las manos en los positivos.', 'Salas abre la caja bajo el agua. Adela intenta que su hermano cierre la tapa. La corriente se lleva un paquete hacia el espigón.', 'Bisagra|Mano|Tapa|Paquete'],
        ['Un cabo entre los dos', 'Completad el recorrido de la cuerda con los fragmentos de las dos mitades de la imagen.', 'La correa de la cámara se engancha en un cabo. Adela suelta los billetes. Salas tiene una mano en la caja y otra en el tobillo de su hermana.', 'Correa|Cabo|Caja|Tobillo'],
        ['La última bocanada', 'Localizad las tomas veladas por el sol y comparad las sombras con las de los bañistas del muelle.', 'Salas sacó primero a Adela. En el muelle, la capitana recogió el paquete suelto con el salabre de un niño.', 'Sol|Sombra|Muelle|Salabre'],
        ['Papel secante', 'Recomponed las huellas de tinta de los billetes sobre el libro donde los pusieron a secar.', 'El dinero se recuperó entero. El rastro de las últimas pesetas cruza un dibujo de flores y un mensaje. «Esta parte es para las sesenta familias».', 'Billete|Tinta|Hoja|Flor'],
        ['Un rostro de este año', 'Separad los negativos antiguos de una copia reciente por las marcas del papel y ubicad el banco de la foto.', 'En el banco del invernadero hay una mujer con una cámara al cuello. En la mano sostiene el periódico del lunes pasado. Joel la reconoce. «Mamá lleva seis meses sin cogerme el teléfono».', 'Negativo|Copia|Banco|Periódico']
      ],
      dilemma: ['Enseñar a Salas la foto del rescate', 'Guardarla para Adela'],
      endings: [
        'Salas mira la foto. «Tenía que elegir», le dice a Joel. «Y elegí bien una vez. No me la quites». Joel le deja el positivo.',
        'En el sobre para su madre, Joel añade una pregunta. «¿Por qué nunca me contaste que el tío te salvó la vida?».',
        'Los hermanos reciben sendas ampliaciones. Las dos llevan el mismo corte por el centro de la caja. Para ver la foto entera tendrán que sentarse juntos.'
      ]
    },
    {
      id: 8, title: 'Las señoras de las camelias',
      hook: 'Sesenta mujeres pagaron religiosamente por una flor blanca que nunca se llevaron a casa. La última acaba de pedir que le devuelvan el jardín.',
      open: 'En el invernadero del San Telmo alguien ha dejado una camelia blanca sobre un banco. En el puerto guardan una libreta de pagos con sesenta firmas. Adela, la antigua tesorera del Hogar de Sal, ha prometido dar la cara cuando sepáis a quién corresponde esa flor.',
      beats: [
        ['La flor en el asiento', 'Comparad las vetas del banco con el croquis de las mesas que usaba el club de jardinería.', 'Debajo del asiento hay sesenta pequeños ganchos. En uno cuelga un sobre con la esquina recortada en forma de pétalo.', 'Banco|Veta|Gancho|Sobre'],
        ['La socia que faltaba', 'Casad el recorte con el borde de las hojas de pago y buscad la firma en el padrón de personal.', 'El sobre es de Tere. Contiene su último sueldo de camarera, en pesetas. «Me lo descontaron entero. Y encima me hicieron firmar que me gustaban las flores».', 'Pétalo|Hoja|Firma|Sueldo'],
        ['Un vivero sin tierra', 'Seguid los pedidos de plantas en los cuadernos del hotel y las entregas de la cooperativa agrícola.', 'Se compró una sola camelia para todo el club. Las mensualidades de las socias terminaban en una cuenta para adquirir el hotel entre todas.', 'Pedido|Maceta|Recibo|Cuenta'],
        ['La hora del riego', 'Orientad los espejos del invernadero con el esquema de luz que usaban las socias para avisarse.', 'Un destello alcanza la caseta. Sale Adela con una tetera. «Seis meses escondida de mi hijo por miedo a su jefa. Y mira quién nos ha reunido aquí».', 'Espejo|Cristal|Destello|Caseta'],
        ['La confesión de Adela', 'Contrastad las anotaciones del libro secante con los anticipos que cobró cada familia durante la huelga.', 'Adela repartió una de las doce ayudas entre las sesenta familias. «En la radio pagaron la comida. Con esto evitamos que nos echaran de los pisos».', 'Secante|Anticipo|Familia|Alquiler'],
        ['La deuda de las flores', 'Reunid los talones de devolución de las familias y aplicadlos a las páginas de la libreta.', 'Devolvieron hasta la última peseta. Salas siguió descontando dinero de las nóminas como aportación para comprar el hotel. A cambio prometía una participación por socia.', 'Talón|Página|Nómina|Acción'],
        ['La última mensualidad', 'Comparad la fecha del cierre de la cuenta del club con el último ingreso de Tere.', 'Su dinero llegó un día tarde. Adela lo guardó para devolverlo en persona. Tere se niega a aceptarlo. «Yo pagué a tiempo. Mira la fecha del sello del banco».', 'Cuenta|Ingreso|Sobre|Sello'],
        ['Una propietaria más', 'Unid el resguardo bancario con el acta de cierre y localizad dónde se archivó el pacto de compra.', 'Tere tiene razón. Falta su nombre en una copia del acta. El original se guardó en la sala de masajes. En el plano actual la sala termina en una pared.', 'Resguardo|Acta|Título|Pared']
      ],
      dilemma: ['Devolver el sobre a Tere', 'Confiarlo al club como prueba del último pago'],
      endings: [
        'Tere se mete el sobre en el delantal. A Adela le da la flor. «Te dejo regarla hasta que me enseñes dónde está mi parte del hotel».',
        'Sesenta mujeres vuelven a sentarse bajo los cristales. Por primera vez la que guarda la libreta es Tere. Adela se queda a servir el té.',
        'Tere separa las monedas del justificante. El club guarda el papel y ella echa a suertes las pesetas. Hoy le toca pagar el café a Adela.'
      ]
    },
    {
      id: 9, title: 'Se alquilan once centímetros',
      hook: 'El hotel lleva treinta años cobrando alquiler por el espacio que hay entre dos paredes. El último recibo incluye desayuno.',
      open: 'Jueves 15 de octubre. Las trabajadoras del San Telmo reunieron sus ahorros para comprar el hotel. Su título de participación se guardó en una sala de masajes que ya no existe. En el puerto queda el proyecto de reforma. En el dormitorio, un jarrón que nadie consigue mover.',
      beats: [
        ['Una casa encogida', 'Cuadrad las medidas de los postigos con las cotas del proyecto y situad la antigua puerta.', 'El muro nuevo está once centímetros por delante del viejo. En la factura de obra figura una habitación más de las que caben en la planta.', 'Postigo|Plano|Puerta|Muro'],
        ['Pensión completa', 'Seguid el número de la habitación por los recibos de alquiler y las órdenes del comedor.', 'La alquila el Hogar de Sal. Paga cada mes desde 1996. Esta misma mañana alguien ha pedido que le suban una tostada sin sal y un café hirviendo.', 'Número|Recibo|Café|Tostada'],
        ['La mancha de café', 'Emparejad el cerco de la bandeja con las manchas del alféizar y el itinerario del servicio.', 'La bandeja acaba en la ventana contigua. Allí desayuna Salas mientras firma los recibos del Hogar. La casa de los huérfanos tiene once centímetros de fondo.', 'Bandeja|Cerco|Ventana|Recibo'],
        ['El jarrón torcido', 'Alinead las flores pintadas en la porcelana con el dibujo del carpintero que montó la consulta.', 'El jarrón forma parte de un buzón giratorio. Los clientes dejaban el pago sin manchar de aceite las manos del masajista. Queda una llave dentro.', 'Flor|Jarrón|Buzón|Llave'],
        ['La cama vertical', 'Situad las guías de la vieja camilla en el alzado del dormitorio y localizad su cerradura.', 'La camilla se plegaba contra la pared. Al bajarla cae una carpeta plana con la esquina tostada y un sello de la aseguradora.', 'Guía|Cerradura|Camilla|Carpeta'],
        ['Once adelantos', 'Recomponed la página chamuscada y equilibrad las cantidades con los giros del fondo de huérfanos.', 'Once ayudas sirvieron de señal para comprar el hotel antes de que terminara la huelga. La duodécima pagó los alquileres de las familias. Las trabajadoras devolvieron luego todo el dinero.', 'Página|Giro|Señal|Alquiler'],
        ['Una compra a medias', 'Haced coincidir los sellos de las dos copias del pacto y añadid el anexo que guardaba el puerto.', 'El club pagó la mitad del hotel. Si devolvía los adelantos, cobraría la mitad de la futura venta. En la copia del director el beneficiario es el Hogar de Sal.', 'Sello|Pacto|Anexo|Copia'],
        ['Mancha de vino', 'Casad el borde roto del anexo con las invitaciones guardadas entre las hojas de la carpeta.', 'El cambio se hizo sobre una invitación de boda. En el reverso, una anotación de Tere. «Comprobad a quién le sirvieron el café en mi sitio».', 'Borde|Invitación|Vino|Anexo']
      ],
      dilemma: ['Clausurar la habitación ficticia', 'Pedir que mañana les sirvan allí a las socias'],
      endings: [
        'Inés retira el número de la pared. En el mostrador, Salas intenta cargar su desayuno a la empresa. Tere le acerca la carta de precios.',
        'El encargado acepta la reserva. Cuando Tere dice «sesenta», él pregunta en qué turno. «En el nuestro, para variar».',
        'En la puerta cuelga un cartel escrito en el mantel del desayuno. «Completo hasta nueva orden. Pregunten por las propietarias».'
      ]
    },
    {
      id: 10, title: 'El cubierto de la novia',
      hook: 'En la boda más cara del pueblo hubo dos mujeres con el mismo vestido. Una salió casada. La otra salió con el derecho a cobrar la mitad del hotel.',
      open: 'La foto de un banquete de 1996 preside el comedor del San Telmo. Esa noche alguien cambió a la beneficiaria de la futura venta del edificio. Tere sirvió el café y recuerda haberse cruzado dos veces con la novia en la misma escalera.',
      beats: [
        ['La mesa presidencial', 'Colocad a los comensales de la foto en el plano del banquete según los reflejos de las copas.', 'La novia está junto a su padre. En la copa del novio se ve otra manga blanca bordada de perlas, al otro lado de la mesa.', 'Plano|Copa|Manga|Perla'],
        ['Dos sobres', 'Reconstruid con las marcas de cera el destino de los sobres que había junto a la vela.', 'Uno guardaba dinero para el viaje. El otro contenía un poder para representar a las sesenta socias. Los dos sobres llevan el mismo nombre. Teresa.', 'Vela|Cera|Sobre|Poder'],
        ['La pequeña de la casa', 'Comparad el álbum del hotel con el anuncio de boda de la prensa local.', 'La novia era Tere. Se casó al acabar su turno y volvió con el uniforme puesto para servir el café. Le pagaban doble si trabajaba en su propia boda.', 'Álbum|Anuncio|Vestido|Uniforme'],
        ['Una prueba de talla', 'Unid los retales del taller con los encargos que el hotel pagó para el desfile de bodas.', 'Había dos vestidos de muestra. Tere cogió el que le quedaba corto. La segunda mujer se recoge el bajo para subir la escalera.', 'Retal|Pedido|Bajo|Escalera'],
        ['Las piernas de la novia', 'Ampliad los zapatos de la escalera y buscad el arreglo de la suela en las fichas del zapatero.', 'La media luna del tacón corresponde a Teresa Oria, interventora del fondo de huérfanos. Hoy dirige la liquidación del hotel.', 'Zapato|Suela|Tacón|Ficha'],
        ['La firma del padrino', 'Recuperad la impresión del poder en la carta de postres y comparad las rúbricas de los testigos.', 'El padrino firmó la entrega a una Teresa vestida de blanco sin levantarle el velo. Era Eusebio, el jardinero de otra sucursal. Su hija Tere aún no sabía que en el hotel daban por muerto a su padre.', 'Poder|Carta|Rúbrica|Velo'],
        ['El brindis', 'Contrastad las horas del brindis grabado en vídeo con las del sello del despacho del puerto.', 'Mientras Tere daba las gracias a las socias, Oria usaba el poder para sustituir al club por el Hogar de Sal. Ella misma acababa de adquirir esa sociedad por una peseta.', 'Vídeo|Brindis|Sello|Peseta'],
        ['El regalo que volvió', 'Levantad el forro del estuche de boda y emparejad las piezas sueltas con el inventario de regalos.', 'Eusebio regaló a los novios un ajedrez. Dentro hay treinta postales de pésame con jugadas escritas a lápiz. La última lleva la firma que Inés ha visto por primera vez este año. Joel.', 'Estuche|Forro|Caballo|Postal']
      ],
      dilemma: ['Que Eusebio se lo cuente a su hija', 'Que Tere vea la película antes de hablar con su padre'],
      endings: [
        'Eusebio pide perdón por no haber reconocido a su hija. «Papá, llevabas las gafas en mi bolso». Tere aún guarda allí el tornillo que se le cayó aquella noche.',
        'Tere detiene la película en el momento del brindis. Su padre aplaude con una mano contra el pecho porque en la otra le está guardando el ramo.',
        'Padre e hija ven la boda en silencio. Al llegar al baile, Eusebio se pone en pie. Tere se quita los zapatos. Esta vez no tiene que volver a servir el café.'
      ]
    },
    {
      id: 11, title: 'Jaque por correo',
      hook: 'Una partida de ajedrez ha durado treinta años. Ayer, por primera vez, los dos contrincantes movieron las blancas.',
      open: 'Eusebio conserva las copias de las postales que recibe Inés cada aniversario de su falsa muerte. En la sala de juegos hay dos caballos oscuros y ningún rey. La asociación de ajedrez del puerto todavía guarda el tablero de los torneos por correspondencia.',
      beats: [
        ['Dos caballos negros', 'Ajustad las bases de los caballos a las huellas en el paño y emparejadlas con las fotos del club.', 'Cada caballo pertenece a un tablero distinto. Una partida se jugaba en el hotel y la otra se reproducía en la mesa del archivo.', 'Caballo|Base|Paño|Foto'],
        ['La jugada imposible', 'Restituid la última posición a partir de las dos tarjetas recibidas el miércoles.', 'Las dos están escritas por blancas. Una está firmada por Joel y otra por su madre. En la segunda, Adela ha escrito «Mi hijo trabaja para Oria».', 'Tablero|Postal|Lápiz|Firma'],
        ['El acuerdo del jardín', 'Alinead las primeras postales con las hojas de partida y las altas de socios de 1996.', 'Al descubrir la estafa de Oria, Adela y Eusebio decidieron escribir a los supuestos muertos. El club guardaría copia de sus quejas anuales para demostrar que la aseguradora sabía que vivían.', 'Postal|Hoja|Socio|Matasellos'],
        ['Por qué el pésame', 'Seguid el recorrido del correo en el reglamento interno y localizad los envíos bloqueados en conserjería.', 'Oria revisaba el correo del club. La imprenta enviaba los pésames sin pasar por su mesa. Las jugadas de ajedrez escondían las referencias de cada giro bancario.', 'Carta|Bandeja|Imprenta|Buzón'],
        ['Los reyes ausentes', 'Situad los dos reyes en la fotografía del trofeo y buscad la caja en la que se entregaron al archivo.', 'En las bases huecas, Eusebio escondió los recibos de devolución de las doce ayudas. El dinero volvió a la cuenta que les indicó Oria. El fondo nunca lo recibió.', 'Rey|Trofeo|Base|Recibo'],
        ['Las negras abandonan', 'Cotejad los destinos de los giros con el directorio de cuentas del puerto.', 'Oria desvió las devoluciones al Hogar de Sal. Se quedó con el dinero y con el derecho a cobrar la mitad de la venta. Mañana vence el último pago del comprador.', 'Giro|Cuenta|Saldo|Vencimiento'],
        ['Un favor de familia', 'Reconstruid la hoja de encargo de Joel con los fragmentos de la trituradora y su copia de dietas.', 'Joel trabaja para la liquidación. Cobrará una prima por conseguir doce firmas. Tiene la lista de los supuestos muertos porque fue él quien preparó las citaciones.', 'Encargo|Dietas|Lista|Citación'],
        ['El movimiento del hijo', 'Comparad la carta modelo que aprobó Oria con las invitaciones que llegaron a los doce domicilios.', 'Oria los citó de uno en uno, con semanas de diferencia. Joel adelantó todas las citas al mismo día y firmó la postal de Inés. «Por separado habríais firmado. Yo también lo habría hecho».', 'Modelo|Fecha|Invitación|Postal']
      ],
      dilemma: ['Pedir a Joel que siga en su puesto', 'Pedirle que rechace la prima delante de los doce'],
      endings: [
        'Joel se pone la corbata de la aseguradora. Adela tarda dos intentos en hacerle el nudo. «Cuando te vea entrar, voy a fingir que no te conozco». Esta vez él está de acuerdo.',
        'Joel rompe el talón de la prima. Eusebio guarda las dos mitades en la caja del rey. «La experiencia me dice que conviene conservarlo todo».',
        'Joel deja la prima sin cobrar y la corbata en el respaldo de la silla. Se queda a terminar la partida de su madre. Por fin alguien mueve las negras.'
      ]
    },
    {
      id: 12, title: 'Firmen los difuntos',
      hook: 'Hay doce cheques sobre la mesa. Podéis salir con el dinero en diez minutos. Basta con certificar que una mujer de la limpieza jamás quiso ser dueña de un hotel.',
      open: 'Viernes 16 de octubre de 2026. El San Telmo se vende a mediodía. Teresa Oria quiere doce firmas antes de que entre el comprador. En la calle esperan sesenta trabajadoras y sus familias. Dentro, Inés acaba de descubrir cuánto vale su muerte.',
      beats: [
        ['La hora de salida', 'Sincronizad el reloj de la oficina con las campanadas del puerto y revisad la agenda de visitas.', 'El reloj del despacho adelanta veinte minutos. Oria acaba de anunciar que apenas queda tiempo para leer. En realidad os sobra un cuarto de hora.', 'Reloj|Campana|Agenda|Visita'],
        ['Un cheque en blanco', 'Desplegad el resguardo de cada cheque y contrastad el concepto con las anotaciones del fondo.', 'Cada cheque equivale a tres veranos de sueldo. En el recibo figura «Reparto voluntario». En la copia que se queda Oria pone «Deuda íntegramente satisfecha».', 'Cheque|Resguardo|Recibo|Copia'],
        ['La letra pequeña', 'Seguid la numeración de los folios entre las dos versiones del acuerdo y restituid la cláusula omitida.', 'Con las firmas, el dinero de las trabajadoras pasaría por un pago a los doce empleados de las sucursales. La participación del club quedaría fuera del reparto.', 'Folio|Cláusula|Firma|Reparto'],
        ['Un balance de treinta años', 'Enfrentad los ingresos de las socias a las salidas del Hogar de Sal y localizad el último saldo.', 'Los cheques saldrían de la cuenta donde Oria invirtió las devoluciones durante treinta años. Ella se quedaría con la mitad de la venta. Ni siquiera os estaba comprando con su dinero.', 'Ingreso|Giro|Saldo|Cheque'],
        ['Las dos Teresas', 'Armad la cadena de custodia del poder con la película de la boda, el libro de entradas y los recibos del club.', 'Aparece una copia de la autorización que Tere sí firmó. Limitaba el encargo a recoger las aportaciones de las socias. Oria cubrió la última línea con una tira de papel.', 'Película|Libro|Poder|Tira'],
        ['La mancha de pistacho', 'Haced coincidir la tira con los cortes del talón de Inés y con el reverso de la primera petición de auxilio.', 'En la otra cara se lee el nombre del empleado que hizo los recortes. Eusebio. «Me dijeron que las firmas avalarían la compra. Si no, las sesenta iban a la calle». Empezó por su nómina.', 'Tira|Talón|Mancha|Nómina'],
        ['El decimotercer sobre', 'Separad los sobres de pago del que lleva el sello del comprador y reconstruid sus instrucciones de cierre.', 'El comprador previó que dos partes pudieran reclamar el mismo dinero. Si recibe ambas reclamaciones antes de las doce, retendrá la mitad discutida hasta que se aclare de quién es.', 'Sobre|Sello|Contrato|Cláusula'],
        ['Fe de vida', 'Componed el expediente en la oficina y completad en el puerto el acuse que necesita el mensajero del comprador.', 'A las once y cincuenta y nueve llega el acuse. Nadie ha firmado los cheques. El comprador inmoviliza la mitad del precio. Tere cierra el despacho con llave y se la ofrece a Inés. «Nos queda decidir a quién le abrimos primero».', 'Expediente|Mensajero|Acuse|Llave']
      ],
      dilemma: ['Abrir a la prensa que espera en la calle', 'Abrir a las sesenta socias para que oigan a Eusebio'],
      endings: [
        'El fotógrafo pide que los muertos se junten un poquito. Inés agarra a Eusebio del brazo y le hace sitio. Él enseña las tijeras y dice su nombre completo. Salas intenta salir por la puerta de servicio. Esta vez la verja se abre hacia dentro.',
        'Las sesenta mujeres oyen la confesión de Eusebio. Tere es la última en votar que el acta recoja también lo que hizo su padre. Él firma con nombre y apellidos. Después le pide que le enseñe a preparar el café de la casa.',
        'Inés abre las dos hojas de la puerta. Las socias entran, los periodistas escuchan desde el pasillo. Adela toma el micrófono. «Tengo un solo hijo. Ahora os voy a contar cómo cobré por doce». Joel sostiene la puerta hasta que termina.'
      ]
    }
  ]
};
