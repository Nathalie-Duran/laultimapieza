export default [
{
  n:10,title:'La promesa del limonero',
  intro:'Elena baja la voz al teléfono. —Son dos hombres de vuestro padre. Voy a dejar la puerta trasera abierta.\nCuando llegáis a la casa, una rueda de la máquina ya ha aplastado el rosal.',
  steps:[
    {
      title:'Sin encender la cocina',
      intro:'Elena ha dejado el auricular junto a la ventana. Cada vez que un hombre mira hacia la casa, deja de cavar. Hay que entrar por detrás.',
      a:{
        source:'El espejo del tendedero',
        clues:['Los hombres ven la entrada del cobertizo en el espejo.','El haz de la furgoneta barre la verja y el pozo.','Tras el muro de la higuera no llega la luz.'],
        task:'Clara parte de A4. Traza hasta la casa la ruta que conserva Vera, incluida la salida. Une los giros en línea recta, casilla a casilla.',
        type:'map',answer:['A4','A3','B3','C3','C2','D2','D1']
      },
      b:{
        source:'Plano de las escondidas',
        clues:['Las esquinas de la senda llevan un punto a lápiz. En orden, A3 · C3 · C2 · D2.','La puerta de atrás está en D1.'],
        task:'Vera tiene que esperar fuera de la vista de ambos hombres y de los faros. Pide a Clara que revise el jardín. ¿Dónde te escondes?',
        type:'choose',items:['Pozo','Verja','Higuera','Cobertizo'],answer:[2]
      },
      reveal:'Clara empuja la puerta. Elena recoge tres tazas. —Les he dicho que hay café. En cuanto entren, tenéis lo que yo tarde en encontrar el azúcar.',
      keepsake:'Plano del jardín'
    },
    {
      title:'El aviso de Elena',
      intro:'Elena sale con la bandeja. Los hombres la siguen a la cocina. Por detrás de la cortina, la luz de la despensa empieza a parpadear.',
      a:{
        source:'Dibujo de las raíces',
        clues:['Vera dibujó una rueda alrededor del tronco. Arriba, una casa. A la derecha, el pozo. Abajo, una luna. A la izquierda, una hoja.','Una flecha va desde el pozo hasta la casa por el camino más largo.'],
        task:'Contesta con la linterna de Clara. Vera tiene la tira de destellos. Devuelve la secuencia al revés para indicar que has entendido el aviso.',
        type:'signal',answer:[0,1,1,0,1]
      },
      b:{
        source:'Cortina de la despensa',
        clues:['Primer grupo · luz sostenida, chispa.','Segundo grupo · dos luces sostenidas, chispa.','Una chispa dura un pulso corto.'],
        task:'La tapa del escondite tiene tres ruedas. Sigue la flecha que te describe Clara. Omite el punto de partida e incluye el de llegada.',
        type:'dial',items:['Casa','Luna','Pozo','Hoja','Pájaro'],answer:[1,3,0]
      },
      reveal:'Debajo de la primera raíz hay un tarro de crema. Dentro, dos tiras de papel y una pluma pegada al vidrio. —Aquí está el pájaro —susurra Clara.\n—No —dice Vera—. Tú misma le abriste la mano.',
      keepsake:'Pluma bajo el cristal'
    },
    {
      title:'Una cosa que volaba',
      intro:'El agua ha deshecho media página del cuaderno de las niñas. Clara conserva las viñetas. Vera, el reverso con las frases escritas a dos manos.',
      a:{
        source:'Costurero de muñecas',
        clues:['En la foto, el botón del abrigo de Vera es del color de la leche. Tiene dos agujeros.','A mi abrigo le falta uno de cuatro agujeros, azul como el borde del plato.'],
        task:'Coloca las cuatro viñetas del cuaderno de Clara siguiendo el relato de Vera. ¿Qué ocurrió antes de que enterraseis el tarro?',
        type:'order',items:['Mano abierta','Ala vendada','Dos botones','Caja de zapatos'],answer:[3,1,0,2]
      },
      b:{
        source:'Cuaderno de los domingos',
        clues:['«La trajimos en una caja con cordones y le atamos el ala con un lazo».','«Al soltarla de la mano de Clara dio tres vueltas al patio».','«Después nos arrancamos uno de cada vestido».'],
        task:'Vera ve cuatro botones dibujados en el margen. Pide a Clara color y número de agujeros. Elige los dos que las niñas enterraron.',
        type:'multi',items:['Azul de dos','Blanco de dos','Blanco de cuatro','Azul de cuatro'],answer:[1,3]
      },
      reveal:'La golondrina herida vivió. En su lugar enterraron dos botones, uno blanco y uno azul, y un papel que Vera todavía sabe de memoria. «Si alguna quiere escapar y la otra tiene miedo, nos veremos aquí».',
      keepsake:'La promesa'
    },
    {
      title:'La tierra de abajo',
      intro:'En el fondo del tarro quedan los dos círculos limpios donde descansaban los botones. Fuera, una raíz se pierde bajo las losas. Vera recuerda que cavaron otra vez.',
      a:{
        source:'Azulejos del patio',
        clues:['En el borde alto hay seis limones. Dos son amarillos y el resto verdes.','En el bajo hay tres hojas enteras y dos medias hojas que encajan entre sí.','El esmalte de una de las seis flores se ha desprendido.'],
        task:'Usa el croquis de Vera. Empieza en la baldosa D1, marca cada paso de la raíz y termina donde asoma el cordel.',
        type:'map',answer:['D1','C1','B1','B2','B3','A3','A4']
      },
      b:{
        source:'Calco de una raíz',
        clues:['Desde la esquina de arriba a la derecha, corre dos losas al oeste.','Baja dos, gira una a la izquierda y baja otra. Allí hay un hilo negro.'],
        task:'Los tres rodillos de la caja muestran un limón amarillo, una hoja y una flor esmaltada. Con el recuento de Clara, forma las hojas completas y descarta las flores sin esmalte.',
        type:'code',answer:[2,4,5]
      },
      reveal:'Tiran del hilo. Esta vez sale una caja de madera. El blanco y el azul siguen cosidos a la solapa de un sobre. —En el noventa y nueve los sacamos del tarro —dice Vera—. Alicia nos pidió que los volviéramos a enterrar con esto.',
      keepsake:'Los dos botones'
    },
    {
      title:'El peso de una recién nacida',
      intro:'El papel es tan fino que las fotografías se han pegado a la solapa. Clara tiene las copias sueltas. Vera lee las anotaciones diminutas del borde.',
      a:{
        source:'Talón de Santa Lucía',
        clues:['Sobre de maternidad. Insignia del sanatorio · una estrella dentro de un aro.','Serie de partos · borde dentado por arriba y dos taladros en el margen izquierdo.'],
        task:'Vera conserva la descripción del fotógrafo. Encuentra la copia que coincide en el lado de la pulsera y en el motivo de la manta.',
        type:'choose',items:['Izquierda · flores','Derecha · rayas','Izquierda · rayas','Derecha · flores'],answer:[2]
      },
      b:{
        source:'Anotación a lápiz azul',
        clues:['«La pulsera se ve a la izquierda de la copia, junto a la mano que la acuna».','«Las rayas de la manta han salido movidas. No repetir. La niña duerme».'],
        task:'Aísla las tres marcas de los negativos de maternidad que figuran en el talón de Clara.',
        type:'multi',items:['Aro con estrella','Borde liso','Dos taladros','Cruz roja','Dientes arriba'],answer:[0,2,4]
      },
      reveal:'«Santa Lucía, 1986». Detrás de los negativos hay una foto de Alicia Montenegro con Clara recién nacida. Tiene un dedo metido en aquel puño minúsculo.\n—Me dijeron que no había llegado a cogerme.\n—Pues mira cuánto te costaba soltarla.',
      keepsake:'Alicia con Clara'
    },
    {
      title:'Una letra en el forro',
      intro:'En el interior de la tapa alguien ha pegado una tira de inventario del estudio de Gabriel. La cola se abre en cuatro islas. El último trozo se le queda a Vera en el índice.',
      a:{
        source:'Clave de los cajones',
        clues:['Un sol identifica el estante del revelado. Una media luna, el del material sin abrir.','Un ojo tachado marca lo descartado. La estrella identifica las copias de encargo.','En la caja de material nuevo hay un dibujo de luna que parece una uña.'],
        task:'Recompón las cuatro etiquetas, desde el edificio hasta el recipiente, según las uniones que ve Vera.',
        type:'order',items:['Fondo','Lata','Estudio','Laboratorio'],answer:[2,3,0,1]
      },
      b:{
        source:'Cuatro retales húmedos',
        clues:['El papel de Estudio encaja con el lado izquierdo de Laboratorio.','Fondo va justo después de Laboratorio. El retal redondo cierra la fila y pone Lata.'],
        task:'Clara tiene la clave. En la pequeña cerradura, marca en orden revelado · descartado · material sin abrir.',
        type:'dial',items:['Luna','Ojo tachado','Estrella','Sol','Llave'],answer:[3,1,0]
      },
      reveal:'Un recado de Alicia, dirigido a la más pequeña. «Verita, si tu padre te pregunta por la cámara, dile que salió todo mal». Vera cierra la lata. —Así guardaba papá los carretes que no pensaba revelar. En el laboratorio. Bajo una etiqueta que decía «Defectuosos».',
      keepsake:'El recado de Alicia'
    }
  ],
  decision:{
    prompt:'Elena vuelve con tierra en las rodillas. Al ver la foto, se detiene en el umbral. —¿Me la dejas ver?',
    options:[
      ['Sentarnos las tres con la foto','Elena busca las gafas. —Siempre me pregunté a quién habías salido con esa manera de fruncir la nariz. Ahora lo sé.',1],
      ['Guardar la foto hasta mañana','Clara recoge el sobre con ambas manos. —Hoy necesito tenerla un rato para mí. Elena le deja encendida la luz del pasillo.',0]
    ]
  }
},
{
  n:11,title:'El negativo',
  intro:'La bombilla roja tarda tres intentos en encenderse. En el laboratorio de Gabriel sigue colgado el delantal que Vera usaba de niña. El bajo está sujeto con alfileres. Le queda por encima de las rodillas.',
  steps:[
    {
      title:'Todo lo que salió mal',
      intro:'El estante del fondo está lleno de latas de película. Gabriel guardaba hasta los errores por orden de entrada. El registro y las tapas llevan numeraciones distintas.',
      a:{
        source:'Registro de entrada',
        clues:['La fila de Vera lleva dos sellos. El primero es una V dentro de un cuadrado.','El segundo parece una flor. Al pasar la uña se notan cinco puntas de estrella.'],
        task:'En la balda de Clara, las latas llevan día y mes. Usa la regla de archivo que encontró Vera. Busca el rollo que se entregó el 14 de noviembre de 1999.',
        type:'choose',items:['13 NOV','14 NOV','15 NOV','16 NOV'],answer:[2]
      },
      b:{
        source:'Aviso en la puerta',
        clues:['«Turno de noche. Las entregas posteriores a las ocho se archivan con la fecha del día siguiente».','En la hoja del 14, la cámara de Vera figura a las 23.50.'],
        task:'Distingue los dos sellos de la lata entre las marcas del laboratorio. Clara tiene el calco.',
        type:'multi',items:['V en círculo','Estrella de cinco','Flor de seis','V en cuadrado','Media luna'],answer:[1,3]
      },
      eco:'simbolo',
      reveal:'«Defectuosos». Dentro, un carrete envuelto en papel negro y una tira de negativos. En el hueco de una de las perforaciones, Clara distingue un círculo abierto atravesado por una línea vertical. Inclina la tira y la marca desaparece.\nVera lee su letra infantil. «Para cuando sepamos estar las tres quietas».',
      keepsake:'La lata de Vera'
    },
    {
      title:'Diez segundos sin respirar',
      intro:'La cámara tiene una rueda atascada. Al moverla, algo zumba bajo la carcasa. Clara encuentra la fotografía del montaje. Vera despliega el manual.',
      a:{
        source:'Fotografía del trípode',
        clues:['El cable sale por el lado del reloj de arena y acaba bajo tres cuadros superpuestos.','Entre ambos se distingue la silueta de una campana. El rayo queda fuera del circuito.'],
        task:'Clara tiene un contador de tres cifras. Con el manual de Vera, marca los segundos entre pulsar el botón y la cuarta foto, contando también la espera inicial.',
        type:'code',answer:[0,1,6]
      },
      b:{
        source:'Manual de la cámara',
        clues:['El disparador automático espera diez segundos para la primera fotografía.','En ráfaga toma las siguientes cada dos segundos. El reloj no vuelve a cero.'],
        task:'Sigue con Clara el cable desde la rueda de demora hasta la ráfaga. Ajusta las tres ruedas en el orden del recorrido.',
        type:'dial',items:['Rayo','Campana','Reloj de arena','Tres cuadros','Ojo'],answer:[2,1,3]
      },
      reveal:'—La puse frente a la escalera para hacernos una foto de las tres. Le di al botón y corrí a colocarme. —Vera aparta la mano cuando salta el obturador—. Llegué hasta el tercer peldaño.',
      keepsake:'Disparador automático'
    },
    {
      title:'Lo que entró por el objetivo',
      intro:'La tira está cortada en dos. Hay grasa en el borde y una huella de pulgar en la emulsión. El reloj de la pared sale en todas las tomas.',
      a:{
        source:'Prueba de exposición',
        clues:['En la copia de prueba, el pasamanos baja de izquierda a derecha.','El reloj cuelga a la izquierda de la ventana. La puerta queda a la derecha de la ventana.'],
        task:'Ordena las copias de Clara por los segundos que marca el reloj en los fotogramas de Vera. Empezad antes del cambio de minuto.',
        type:'order',items:['Puerta abierta','Mano en la manga','Sombra en la puerta','Abrigo en el rellano'],answer:[2,0,3,1]
      },
      b:{
        source:'Segundero ampliado',
        clues:['Mano en la manga · 02. Sombra en la puerta · 56.','Abrigo en el rellano · 00. Puerta abierta · 58.','Las cuatro fotografías consecutivas duran seis segundos en total.'],
        task:'Tu negativo está volteado de izquierda a derecha respecto a la copia de Clara. Elige la posición del reloj y la pendiente del pasamanos en tu negativo.',
        type:'multi',items:['Reloj a la izquierda','Sube a la derecha','Baja a la derecha','Reloj a la derecha'],answer:[1,3]
      },
      reveal:'Entra Gabriel. Lleva el abrigo puesto. En la cuarta foto tiene a Clara agarrada por la manga. —Yo le llamé —dice Clara—. Tenía trece años. Creí que si venía, nadie tendría que irse.',
      keepsake:'Cuatro copias consecutivas'
    },
    {
      title:'Entre dos clics',
      intro:'Una sombra atraviesa el siguiente fotograma. Con la lupa se distinguen tres telas. En la esquina inferior aún se ve el primer tornillo de la barandilla.',
      a:{
        source:'Muestras de tela',
        clues:['Gabriel llevaba espiga oscura. El abrigo de Alicia tenía dos hileras de botones claros.','El jersey de Clara acababa en un puño de rayas.'],
        task:'Vera ha podido leer las marcas de tiempo. Ordena los cuatro detalles de la ampliación desde la última vez que la barandilla está entera.',
        type:'order',items:['Barandilla rota','Brazo extendido','Puño libre','Tornillo en su sitio'],answer:[3,2,1,0]
      },
      b:{
        source:'Reloj de la escalera',
        clues:['Segundo 10 · barandilla rota. Segundo 04 · tornillo en su sitio.','Segundo 08 · brazo extendido. Segundo 06 · puño libre.'],
        task:'Una manga de espiga termina en una mano apoyada en la espalda del abrigo de botones claros. Identifica a las dos personas en ese orden con las muestras de Clara.',
        type:'choose',items:['Clara y Alicia','Alicia y Gabriel','Gabriel y Clara','Gabriel y Alicia'],answer:[3]
      },
      reveal:'Alicia se interpone y Clara queda libre. Dos segundos después, Gabriel empuja a Alicia. La barandilla cede. En la última foto solo queda la mano de Vera, demasiado pequeña para alcanzarla.\n—Vuelve atrás —pide Clara.\nVera la abraza. —Ya lo he hecho. Durante veintisiete años.',
      keepsake:'Secuencia de la caída'
    },
    {
      title:'La luz del cuarto oscuro',
      intro:'En el doble fondo de la lata hay otro sobre. Una ampliación de la base del faro, el plano de una obra y una cinta de papel con el ritmo de la luz aquella noche.',
      a:{
        source:'Plano de obra',
        clues:['Desde la puerta del faro, C4, el conducto sube hasta C2.','Gira hacia el mar, a la izquierda, hasta A2. Desde allí baja una casilla hasta el muro rehecho.'],
        task:'Reproduce en la lámpara de Clara la secuencia registrada por Vera. Cada hueco pequeño es un destello corto y cada ranura, uno largo.',
        type:'signal',answer:[1,0,0,1,1,0]
      },
      b:{
        source:'Lector del faro',
        clues:['La cinta se lee desde la muesca. Primera mitad · ranura, hueco, hueco.','Después de la grapa · ranura, ranura, hueco.'],
        task:'Clara tiene el plano. Recorre el conducto desde la puerta del faro hasta el muro rehecho. Incluye la primera casilla y todas las intermedias.',
        type:'map',answer:['C4','C3','C2','B2','A2','A3']
      },
      reveal:'En el dorso, Julián escribió lo que vio al terminar la guardia. Tras la caída, llevaron el cuerpo de Alicia al faro y cerraron el hueco con ladrillo nuevo. La línea del mortero aún se ve en la ampliación. Mañana van a derribar ese muro.',
      keepsake:'El muro señalado'
    },
    {
      title:'El precio del silencio',
      intro:'Vera saca de su bolso una funda con el borde comido por la sal. A Clara le basta tocarla para saber que su hermana la ha abierto cientos de veces.',
      a:{
        source:'Marcas del estudio',
        clues:['El sello de Julián tiene una J en el casco de una barca. Gabriel usaba un ojo dentro de un rombo.','Las copias de seguridad llevan una esquina perforada. Las de escaparate llevan dos.'],
        task:'La funda lleva tres casillas, una por envío. Pide a Vera los destinos y marca el número de fotografías que terminaron en cada uno. Descuenta la devolución.',
        type:'code',answer:[3,1,2]
      },
      b:{
        source:'Recibos de correos',
        clues:['Por orden de salida · cuatro copias a Portugal, una a Barcelona y dos a San Elías.','Correos devolvió una sola fotografía, de la primera remesa.'],
        task:'Con el inventario de Clara, señala la funda de las copias de seguridad que Julián hizo llegar a Vera.',
        type:'choose',items:['Ojo · dos agujeros','J · un agujero','J · dos agujeros','Ojo · un agujero'],answer:[1]
      },
      reveal:'—Julián me hizo llegar las copias a Portugal. Le dije a papá que, si venía a buscarme, las haría públicas. Funcionó.\nVera vuelve la foto de Alba. Clara reconoce aquella trenza torcida. En el reverso, de puño y letra de Gabriel, la hora de salida del colegio.\n—Hasta que decidió buscarla a ella.',
      keepsake:'La fotografía de Alba'
    }
  ],
  decision:{
    prompt:'Vera deja sobre la mesa un sobre vacío. —Me gustaría que alguien más tuviera una copia. Llevo demasiados años durmiendo con esto debajo de la almohada.',
    options:[
      ['Preparar juntas una copia sin la foto de Alba','En el sobre escriben los dos nombres. Vera prueba el peso y sonríe. —Parece mentira que quepa en un bolsillo.',1],
      ['Aplazarlo hasta después de la vigilia','Vera guarda la funda. Deja el sobre vacío en la mesa, con una esquina doblada hacia Clara.',0]
    ]
  }
},
{
  n:12,title:'La última vigilia',
  intro:'14 de noviembre de 2026. A los pies del faro, la fundación reparte velas en vasos de cartón. Detrás del escenario hay una excavadora. Alguien le ha puesto una cinta blanca en el cucharón.',
  steps:[
    {
      title:'El programa de mano',
      intro:'Elena guarda sitio en la tercera fila. Vera dobla el programa por la línea de puntos. Hay dos horarios impresos y solo uno coincide con el de las cámaras.',
      a:{
        source:'Escaleta de televisión',
        clues:['El plano general dura desde la primera campana hasta el encendido de las velas.','Después vienen las flores. El primer plano de Gabriel empieza al terminar la ofrenda.','El coro cierra la emisión.'],
        task:'El reloj de la cabina está en hora. Calcula con Vera a qué hora real se encenderán las velas. Introduce horas y minutos en cuatro cifras.',
        type:'code',answer:[2,1,1,5]
      },
      b:{
        source:'Programa corregido',
        clues:['Velas · 21.30 en el programa del público.','Nota de regiduría · «La televisión adelanta todo el acto un cuarto de hora».'],
        task:'Coloca las cinco señales de regiduría en el orden que marca la escaleta de Clara. Empezad con el sonido que abre la emisión.',
        type:'order',items:['Flores','Campana','Coro','Velas','Gabriel'],answer:[1,3,0,4,2]
      },
      reveal:'A las nueve y cuarto, el plano general recogerá también la pared del faro. Vera marca el lugar donde debe ponerse Elena. —Si empiezan antes, me tocas el hombro. Como en el cine.',
      keepsake:'Escaleta corregida'
    },
    {
      title:'Nombres bajo la cera',
      intro:'Una vela se vuelca sobre la mesa de acreditaciones. Al retirar la cera, Clara encuentra los sobres de Santa Lucía. Con las etiquetas manchadas, solo se puede identificar el expediente por las piezas que contiene.',
      a:{
        source:'Ficha de entrega a Elena',
        clues:['En la copia de Elena figura la palabra «renuncia». No lleva la firma de Alicia.','El membrete tiene tres marcas en vertical. Arriba, una estrella. Debajo, el aro. Abajo, una cuna.'],
        task:'Elige las dos piezas de 1986 que Vera puede vincular a Alicia y a su bebé por la misma referencia. Deja fuera las incorporaciones posteriores.',
        type:'multi',items:['Negativo 86-G','Parte 86-C','Copia 99-G','Pulsera 86-G','Listado 26-G'],answer:[0,3]
      },
      b:{
        source:'Inventario de maternidad',
        clues:['Alicia Montenegro · referencia 86-G. El sanatorio le comunicó la muerte de su hija.','La referencia se repite en la pulsera de la niña y en el margen del negativo del nacimiento.'],
        task:'Las ruedas del archivador reproducen el membrete del documento de Elena de abajo arriba. Clara tiene el original.',
        type:'dial',items:['Flor','Aro','Cuna','Torre','Estrella'],answer:[2,1,4]
      },
      reveal:'Elena lee las dos versiones ante el micrófono de prueba. A Alicia le dijeron que Clara había muerto. A ella, que Alicia había renunciado. —Durante años me dio vergüenza haberla juzgado. Quiero que se oiga mi voz cuando diga su nombre.',
      keepsake:'Los dos expedientes'
    },
    {
      title:'La voz que falta',
      intro:'La técnica de sonido les ofrece un minuto de prueba. En la mesa hay cuatro grabaciones y tres canales. La cuarta pista se coló desde el vestuario.',
      a:{
        source:'Parte de microfonía',
        clues:['El canal de mesa tiene un punto de cinta azul. El de mano, dos. El de solapa, tres.','Para la prueba, la técnica pide primero el de solapa, luego el de mesa y por último el de mano.'],
        task:'Las tarjetas de Clara tienen nombres. Vera anotó los contenidos. Ordénalas para hablar primero de Santa Lucía, luego de la escalera y finalmente del escondite.',
        type:'order',items:['Julián','Vera','Elena','Presentador'],answer:[2,1,0]
      },
      b:{
        source:'Notas de escucha',
        clues:['Vera recuerda el disparador en la escalera. Elena lee la hoja que recibió del sanatorio.','Julián describe el muro. El presentador pregunta dónde ha dejado la corbata.'],
        task:'Identifica los canales que pide la técnica sin abrir los micrófonos al público. Pulsa en la lámpara los puntos de cada canal como destellos cortos y separa los grupos con uno largo.',
        type:'signal',answer:[0,0,0,1,0,1,0,0]
      },
      reveal:'Elena. Vera. Julián. En la pausa entre dos voces se oye el mar, tan claro que la técnica se quita los auriculares para comprobar de dónde viene. —Cuando queráis, está preparado.',
      keepsake:'Tres testimonios'
    },
    {
      title:'Fuera de cuadro',
      intro:'Vera abre la carpeta de imágenes que va a recibir la realizadora. La fotografía de Alba se ha quedado pegada por detrás a una de las copias. Clara retira la mano del botón de envío.',
      a:{
        source:'Lista de material reservado',
        clues:['Apartar todo lo que permita encontrar a Alba. El portal del colegio se ve en la toma del paraguas.','En el reverso de la postal moderna aparece su dirección. El horario va en una tarjeta aparte.'],
        task:'Vera ve las posiciones de las cámaras. Desde A1, sigue el paso que queda detrás de los focos hasta el puesto de realización. Marca cada casilla.',
        type:'map',answer:['A1','B1','B2','B3','C3','D3','D4']
      },
      b:{
        source:'Plano de los focos',
        clues:['Tramo a oscuras · A1 hasta B1. Gira hacia abajo hasta B3.','Sigue recto hacia la derecha hasta D3 y baja un paso.'],
        task:'Selecciona los tres documentos que Clara debe guardar en la carpeta privada antes de entregar las copias a televisión.',
        type:'multi',items:['Faro','Paraguas','Horario','Escalera','Postal moderna','Pulsera'],answer:[1,2,4]
      },
      reveal:'La realizadora recibe una carpeta limpia. Clara le devuelve a Vera la foto de la niña. —Le gustan los charcos —dice Vera.\n—A ti también. Entrabas por el centro para mojarnos a las dos.',
      keepsake:'Carpeta para la prensa'
    },
    {
      title:'Antes de la primera campana',
      intro:'El jefe de obra afirma que la excavadora solo va a retirar los andamios. Julián ha dejado dos líneas de tiza sobre el plano de demolición. Detrás de una de ellas está el hueco.',
      a:{
        source:'Anotación de Julián',
        clues:['Desde la puerta hasta el muro conté cinco filas de ladrillos.','La junta nueva ocupa dos filas menos. En el cemento quedaron cuatro huellas de la paleta.'],
        task:'Vera tiene las medidas del hueco. Escoge el paño que debe quedar visible en el plano general de la cámara.',
        type:'choose',items:['Norte · 2 m','Oeste · 3 m','Norte · 3 m','Oeste · 2 m'],answer:[3]
      },
      b:{
        source:'Hoja del aparejador',
        clues:['La pared que buscamos recibe el último sol de la tarde.','Son cuatro losas de medio metro de ancho cada una. La puerta queda fuera de esta medida.'],
        task:'El informe de Julián identifica el tramo con tres cifras. Introduce filas hasta el muro, filas de la junta nueva y huellas de paleta.',
        type:'code',answer:[5,3,4]
      },
      reveal:'La cámara gira. En el monitor aparece la junta, ampliada y nítida. El jefe de obra habla por teléfono y el motor de la excavadora se apaga. En ese silencio, un camarero pronuncia el nombre de Clara.',
      keepsake:'El encuadre del muro'
    },
    {
      title:'Dos copas',
      intro:'—Su padre la espera arriba. A usted sola.\nClara mira hacia la cabina de realización. Vera se aparta de la mesa y apoya dos dedos en el cristal. Aún se acuerda de la señal del limonero.',
      a:{
        source:'Marcas en la ventana',
        clues:['Vera dibujó al salir de casa un botón blanco y dos azules.','Debajo, después de la raya, un botón de cada color. Primero el blanco.'],
        task:'Antes de subir, Clara tiene que reconocer en la puerta los tres dibujos que Vera ha visto desde fuera. Alinea las ruedas de arriba abajo.',
        type:'dial',items:['Golondrina','Copa','Limón','Llave','Luna'],answer:[4,0,2]
      },
      b:{
        source:'Cristal de la galería',
        clues:['El dibujo más alto es una luna creciente.','La golondrina queda debajo de la luna y encima del fruto amarillo. La llave está en la puerta de al lado.'],
        task:'Pide a Clara las marcas de la ventana. Contesta con un destello largo por botón blanco y uno corto por botón azul. La raya es solo una pausa.',
        type:'signal',answer:[1,0,0,1,0]
      },
      reveal:'Gabriel espera junto al balcón con dos copas de vino. Abajo, Vera sigue mirando la ventana.\n—Dejo en paz a tu hermana. A Alba también. Y a Elena. Tienes mi palabra.\nAcerca una copa al lado de Clara.\n—A cambio, cuando se enciendan esas cámaras, tú y yo brindamos por la fundación. Y de Alicia no se dice una sola palabra.',
      keepsake:'La oferta de Gabriel'
    }
  ]
}
];
