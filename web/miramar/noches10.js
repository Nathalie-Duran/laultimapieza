export default [
  {
    n:10,title:'La promesa del limonero',
    intro:'La cadena ha arrancado un poco de corteza. Al otro lado de la ventana, el operario espera. En el dibujo de las niñas, el árbol todavía cabe debajo de un pañuelo.',
    steps:[
      {
        title:'El jardín de las sombras',
        intro:'La punta de la vara recorre la maqueta y choca con el muro. Vera mira la película de 1999. —Ahí no habríamos podido clavar la pala.',
        a:{
          source:'Maqueta de piedra',
          clues:['El tronco está en A3, justo donde empieza el borde del parterre.','La sombra del pañuelo recorría ese borde hacia el este. En la maqueta, la punta cae a dos losas del tronco.'],
          task:'Ajusta el jardín de 1999 con las referencias de Vera. Fija primero el punto inmóvil, después la rama y por último el sol con la sombra del banco.',
          type:'order',items:['Banco · losa 3','Rama alta','Fuente','Banco · losa 2','Rama baja','Pañuelo'],answer:[2,4,0]
        },
        b:{
          source:'Marcas del invernadero',
          clues:['La taza de la fuente conserva un desconchón justo en el cruce de los dos ejes.','El pañuelo estaba a la altura de la bisagra inferior. Hoy queda por encima del cristal.','La sombra del banco cubre dos losas enteras y la mitad de la siguiente.'],
          task:'Pide a Clara las coordenadas. Marca el tronco y sigue la sombra por el borde del parterre hasta la punta del pañuelo, losa a losa.',
          type:'map',answer:['A3','B3','C3']
        },
        reveal:'Clara limpia la tapa con la manga. Debajo del óxido se lee «Galletas de mantequilla». —Las llevamos al colegio en una bolsa para que quedase libre la caja. —Me comí hasta las migas de tu bolsillo.',
        keepsake:'La caja de galletas'
      },
      {
        title:'Las cuatro estaciones',
        intro:'Cada disco tiene un dibujo por fuera y una pequeña incisión en el canto. Al girarlos, las plumas de una golondrina se rompen en cuatro.',
        a:{
          source:'Cantos de los discos',
          clues:['La línea sale de las flores por arriba. Del fruto sale por el centro y de la lluvia por abajo.','Cada unión lleva un pasador con tres alturas. La pluma tiene que entrar a la misma altura a la que ha salido.'],
          task:'Desde el centro hacia fuera, coloca las cuatro vistas del árbol en el orden de las ventanas de Vera.',
          type:'order',items:['Lluvia','Flores','Cinta','Fruto verde'],answer:[1,3,0,2]
        },
        b:{
          source:'Ventanas pintadas',
          clues:['En la primera hay pétalos pegados al cristal. En la siguiente, limones pequeños, todavía del color de las hojas.','Las gotas de la tercera caen sobre el lazo que anudamos al árbol en Nochebuena, en la cuarta.'],
          task:'Con las salidas que ve Clara, ajusta las tres uniones del ala. Una rueda por cada salto de disco desde el centro.',
          type:'dial',items:['Centro','Abajo','Arriba'],answer:[2,0,1]
        },
        reveal:'Clara se guarda el azul en la palma. Vera se abrocha el blanco en el puño para que no se pierda. —¿Y los negativos? —A ver… ¿qué podía ver papá desde arriba?',
        keepsake:'Dos botones y una entrada'
      },
      {
        title:'Cómo engañar a papá',
        intro:'La película del jardín no tiene sonido en el invernadero. En la ventana de Gabriel, en cambio, se oye un golpe seco. Clara lo hace sonar otra vez.',
        a:{
          source:'Película de la ventana',
          clues:['El contador avanza a 24 fotogramas por segundo. La pala empieza a caer en el segundo 12, fotograma 09.','Se oye la tapa justo ocho fotogramas después. El reflejo de la tapa en el cristal tiene que coincidir con ese golpe.'],
          task:'Sigue el sobre blanco en el reflejo que describe Vera. Marca desde el banco hasta la última baldosa de la escalera, sin saltar casillas.',
          type:'map',answer:['D3','C3','B3','B2','B1','C1']
        },
        b:{
          source:'Reflejo en el cristal',
          clues:['Banco · D3. El blanco del sobre cruza dos losas a la izquierda y desaparece bajo un jersey.','El jersey sube dos peldaños hacia el borde superior y gira uno a la derecha, al desván.'],
          task:'Ajusta tu reflejo al golpe que oye Clara. Introduce el segundo y el fotograma del golpe, dos cifras por cada uno.',
          type:'code',answer:[1,2,1,7]
        },
        reveal:'En la ventana, dos niñas entierran una caja. En el cristal, una de ellas vuelve a casa con el sobre bajo el jersey. —Y él mismo nos había enseñado a hacerlo. —Nos faltó cobrarle la entrada.',
        keepsake:'El camino del sobre'
      },
      {
        title:'La canción de las hermanas',
        intro:'El desván huele a alcanfor. La caja de música tiene dos hileras de teclas, tan juntas que las hermanas vuelven a rozarse los nudillos.',
        a:{
          source:'Esmalte de la tapa',
          clues:['Primer verso · «Abre la ventana, deja el ala al viento».','Sobre la ventana hay un punto de esmalte. Sobre el ala hay dos. Un toque por punto.'],
          task:'Toca la segunda mitad de la canción. Vera ve el verso que falta y cuántas veces hay que pulsar cada dibujo.',
          type:'dial',items:['Ala','Estrella','Ventana','Luna'],answer:[3,3,1]
        },
        b:{
          source:'Papel a contraluz',
          clues:['Segundo verso · «Luna en el tejado, estrella en el cuento».','Dos puntos perforan la luna. Una sola picadura atraviesa la estrella. Cada agujero marca una nota.'],
          task:'Toca las tres primeras notas siguiendo el esmalte de Clara. Repite el dibujo que lleve dos marcas.',
          type:'dial',items:['Ala','Luna','Ventana','Estrella'],answer:[2,0,0]
        },
        reveal:'Ventana, ala, ala. Luna, luna, estrella. Al apagarse la última nota cae una llavecita. Vera dobla la partitura y se la guarda en el puño, junto al botón.',
        keepsake:'La llave del teatrillo'
      },
      {
        title:'El teatro de sombras',
        intro:'El cordón del telón sigue anudado a una pata de la mesa. Vera introduce la llave. La manivela da un cuarto de vuelta y se atasca.',
        a:{
          source:'Partitura y siluetas',
          clues:['Primero, una niña con la rodilla vendada mira unos barrotes. La hermana abre la jaula en la escena siguiente a los barrotes.','El ave liberada vuelve a la ventana. Al final, dos niñas esconden la estrella a cuatro manos.'],
          task:'Prepara la linterna con las indicaciones de Vera. Selecciona, en orden, el botón izquierdo, el derecho y el objeto donde enfocar la estrella.',
          type:'order',items:['Blanco','Baúl','Caballo','Azul','Ventana','Cuna'],answer:[3,0,2]
        },
        b:{
          source:'Tarjeta de taquilla',
          clues:['«Clara paga a la izquierda, Vera a la derecha». El hilo azul cuelga de la entrada de Clara y el blanco de la mía.','Al estirar el hilo, la punta de la estrella toca un patín curvo de madera. Encima hay una crin de lana.'],
          task:'Pasa las cinco siluetas por el hilo. Sigue las miradas y el vuelo que Clara reconoce en la partitura.',
          type:'order',items:['Vuelta a la ventana','Jaula','Dos niñas y estrella','Hermana abre','Niña herida'],answer:[4,1,3,0,2]
        },
        reveal:'La goma del sobre de Santa Lucía se ha deshecho. Por la abertura asoma el borde dentado de una película. El caballo se balancea una vez más. Alguien acaba de pisar el último peldaño.',
        keepsake:'Los originales de Santa Lucía'
      },
      {
        title:'El regreso de Gabriel',
        intro:'—Me alegra que lo hayáis encontrado —dice Gabriel desde la puerta. Tiene la mano abierta. Clara baja el sobre por debajo del borde de la mesa.',
        a:{
          source:'Índice de Inés',
          clues:['Dos hileras de cinco pestañas. En la última alguien ha raspado el nombre.','Una tira suelta lleva el número de la toma siguiente al 10. Va al visor, fuera del índice.'],
          task:'Mientras Vera retiene a Gabriel, reparte los papeles según las marcas que ella ve al trasluz. Escoge las dos entregas correctas.',
          type:'multi',items:['Padre · película','Marcos · originales','Marcos · funda vacía','Padre · índice copiado','Padre · índice original'],answer:[1,3]
        },
        b:{
          source:'Marcas al trasluz',
          clues:['La película y los papeles con sello en relieve encajan en la funda de custodia de Marcos.','Solo una hoja lleva la palabra «Copia». Es una lista de nombres. Esa puedes enseñársela a papá.'],
          task:'Coteja con Clara las pestañas de expediente y aparta la toma sin ficha. Introduce el total de expedientes y luego el número de toma, ambos con dos cifras.',
          type:'code',answer:[1,0,1,1]
        },
        reveal:'Vera recupera el botón blanco del teatrillo. Clara llama a Elena. Al pronunciar el nombre oye cómo una taza golpea el fregadero.\n—Nicolás nació la misma semana que tú. Era mi hijo. Vivió muy poco tiempo. Cuando me dijeron que otra madre no podía cuidar a su hija, quise creerlo.\n—Mamá, hay diez expedientes.\n—Entonces habéis encontrado el suyo.\nCuando llega Elena, Clara le pone el botón azul en la mano. Ella se lo devuelve. —Este te lo cosí tres veces. Siempre te empeñabas en arrancarlo para jugar.\nEn el visor de Vera se solapan dos imágenes casi idénticas del pasillo de la clínica.',
        keepsake:'El nombre que faltaba'
      }
    ],
    decision:{
      prompt:'Elena se queda en el umbral. —¿Queréis que me quede un rato?',
      options:[
        ['Hacerle sitio entre las dos','Vera le acerca un taburete. Elena apoya una mano en cada rodilla de sus hijas.',1],
        ['Pedirle un rato a solas','—Déjanos mirar esto primero, mamá. Elena baja despacio, cogida a la barandilla.',0]
      ]
    }
  },
  {
    n:11,title:'El negativo',
    intro:'En la mesa de luz hay dos copias del mismo pasillo. Vera encaja el visor de cartón. Al abrir el segundo ojo, el cristal de la puerta se aleja de golpe.',
    steps:[
      {
        title:'El negativo número once',
        intro:'La figura del pasillo parece pegada al cristal. A Clara le basta cerrar un ojo para que la mano vuelva a quedar dentro de la pared.',
        a:{
          source:'Ampliación del estudio',
          clues:['La correa de la cámara de papá se rompió por donde roza la hebilla. En la foto del estudio se distinguen dos puntadas blancas en aspa.','El cuero es oscuro. La hebilla queda a la izquierda de la costura, mirando la foto de frente.'],
          task:'Corrige el visor en el orden que exige la copia de Vera. Conserva la diferencia horizontal entre las dos vistas.',
          type:'order',items:['Unir puerta','Centrar mano','Fijar reloj','Ampliar cámara','Ajustar marco','Borrar reflejo'],answer:[2,4,0,3]
        },
        b:{
          source:'Mitad derecha del visor',
          clues:['Solo la esfera del reloj no se desplaza. Desde ella puedo nivelar el marco, que se ve un poco más alto en mi copia.','Una vez nivelado, acerca las dos puertas hasta ver una sola. La mano sigue en el cristal. Amplía lo que sujeta.'],
          task:'Busca en el reflejo el equipo de Gabriel. Compara cuero, hebilla y remiendo con la foto que conserva Clara. Lee las fichas de izquierda a derecha.',
          type:'choose',items:['Negra · XX · hebilla','Clara · hebilla · XX','Negra · hebilla · XX','Negra · hebilla · X','Clara · XX · hebilla'],answer:[2]
        },
        reveal:'En el reflejo de la toma 11, Clara distingue el remiendo de la correa de Gabriel. Vera retira el visor. —La correa se le rompió una vez en la playa. Mamá se pasó la noche remendándosela con hilo de vela.',
        keepsake:'La cámara en el reflejo'
      },
      {
        title:'El hijo de Elena',
        intro:'En el sobre de la clínica hay un mechón tan corto que al principio Clara lo confunde con un hilo. Elena pide que lo dejen donde está.',
        a:{
          source:'Pulseras de maternidad',
          clues:['Pulsera de Nicolás · SL-860311-02. El resguardo de Elena lleva grabados el mismo día y la misma cuna.','Pulsera de la maleta · SL-860312-04. El broche encaja con el de Alicia Montenegro. En los partes solo se lee el número de cuna.'],
          task:'Reconstruye con Vera los cuatro hechos fechados de aquella semana. Sitúa la entrega a Elena en relación con la muerte de Nicolás.',
          type:'order',items:['Muere Nicolás','Nace Nicolás','Entregan a Clara','Nace Clara'],answer:[1,3,0,2]
        },
        b:{
          source:'Dos líneas en el registro',
          clues:['11 de marzo · parte de nacimiento de Nicolás. El 12, en otra sala, nace Clara.','El 13 por la mañana se inscribe la defunción del niño. Esa tarde se firma la entrega de la niña a Elena.'],
          task:'Pide a Clara el número de cuna de cada pulsera. Vincula los papeles de Nicolás a Elena y marca los dos documentos contradictorios que deben conservarse juntos en el expediente de la hija de Alicia.',
          type:'multi',items:['04 · Salida viva','02 · Defunción','02 · Despedida','04 · Aviso de muerte','02 · Ingreso'],answer:[0,3]
        },
        reveal:'Vera coloca la pulsera, el parte y la despedida de Nicolás junto al nombre de Elena. Clara sostiene las otras dos hojas a la vez. A la hora en que Alicia leía que su hija había muerto, alguien ya la había sacado viva por la puerta.',
        keepsake:'Dos pulseras'
      },
      {
        title:'El despacho de las mentiras',
        intro:'Clara saca el último cajón y lo apoya de canto en el hueco. Sobran cuatro dedos de madera. Al fondo se oye rodar algo pesado.',
        a:{
          source:'Reverso del cajón',
          clues:['Una flecha va del tirador izquierdo al derecho. En el izquierdo queda una huella con cinco puntas. En el otro, un arco fino con dos cuernos.','La tabla lleva dos siluetas de papel. Una muestra el depósito del faro. La otra tiene doce separadores, uno por mes, y el año 2018.'],
          task:'Con el esquema de Vera, abre el doble fondo. Ordena los cuatro movimientos, empezando por la pieza que bloquea el mecanismo.',
          type:'order',items:['Guía derecha','Sacar bandeja','Quitar zócalo','Guía izquierda','Levantar tabla','Soltar el peso'],answer:[1,3,0,4]
        },
        b:{
          source:'Esquema del secreter',
          clues:['La bandeja de arriba inmoviliza las dos guías. El contrapeso se libera cuando se ajusta primero la izquierda y después la derecha.','Con el peso suelto, levanta la tabla inferior. No hay que desmontar nada más.'],
          task:'Ajusta los dos signos que distingue Clara, de izquierda a derecha. En la tercera rueda indica qué documento cotejar con el plano del depósito y el mensaje de Marcos.',
          type:'dial',items:['Sol','Luna','Libro de caja','Estrella','Agenda 2018','Agenda 1999'],answer:[3,1,4]
        },
        reveal:'Marcos devuelve la llamada. —Era una de las pocas cosas que mi padre se llevó del despacho al jubilarse. Se oye el ruido de una puerta metálica. Mirad si Lucía llegó a fotografiarla.',
        keepsake:'El plano del depósito'
      },
      {
        title:'Cuarenta y un minutos',
        intro:'Al voltear la hoja de contactos, la señal de tráfico rota parece cambiar de acera. Vera coloca el parte del inspector junto a la ampliación.',
        a:{
          source:'Contactos de Lucía',
          clues:['La primera foto de la puerta lleva hora, 00:24. En la última se lee 01:05. Las dos llevan fecha del día siguiente al 14.','El inspector dibujó la carretera alta y el paseo. En la foto de vuelta se ve el dorso de la señal rota desde el acceso bajo al depósito.'],
          task:'Ordena las cuatro fotos por lo que cambia en el recorrido de Vera. Conserva sin hora las dos que carecen de reloj.',
          type:'order',items:['Puerta cerrada','Traslado','Paseo alto','Entrada','Luz interior'],answer:[3,1,4,0]
        },
        b:{
          source:'Trayecto del inspector',
          clues:['En la ida se ve la entrada despejada. Después cruzan dos hombres cargados y la señal queda a sus espaldas.','Solo cuando entran se enciende el foco bajo. La última imagen muestra el candado otra vez en su sitio.'],
          task:'Calcula con Clara el intervalo omitido en el acceso al depósito. Introduce el día del mes y los minutos transcurridos entre las dos fotos, dos cifras por dato.',
          type:'code',answer:[1,5,4,1]
        },
        reveal:'Clara dibuja un círculo alrededor del acceso bajo, ausente del parte. Desde las 00:24 hasta la una van treinta y seis minutos. Después, cinco más. En el plano nuevo, una línea de puntos corta la puerta por la mitad.',
        keepsake:'El acceso omitido'
      },
      {
        title:'Bajo el faro',
        intro:'Un especialista sujeta la sonda. Clara y Vera siguen el avance en un monitor. Cada vez que la lente roza el muro, la pantalla se llena de cal blanca.',
        a:{
          source:'Monitor de inspección',
          clues:['El primer arco tiene ladrillo nuevo y junta recta. En el segundo hay una hilada de sillares antiguos con una muesca triangular.','Una tubería cruza la piedra justo debajo de la muesca. Detrás se distingue un hueco.'],
          task:'Dirige la cámara según el plano de Vera. Marca la boca, el ramal inferior y cada tramo de conducción hasta el muro. Detente antes de la obra cerrada.',
          type:'map',answer:['A1','A2','A3','B3','C3','D3']
        },
        b:{
          source:'Plano anterior a las obras',
          clues:['Boca en A1. La galería baja hasta la primera bifurcación en A2. La inferior queda una casilla más abajo.','Desde la inferior, la tubería va recta hacia la derecha hasta la columna D. Tras ese muro la línea es de puntos.'],
          task:'Indica al equipo qué arco del plano coincide con la cavidad que ve Clara. Comprueba material, marca y altura del tubo.',
          type:'choose',items:['Ladrillo · tubo alto','Piedra · bajo △','Piedra · sobre △','Piedra · bajo ○','Ladrillo · sin tubo'],answer:[1]
        },
        reveal:'El especialista tapa el monitor con la mano antes de apartar la cámara. —Vamos a dejar trabajar al equipo. Vera se queda con los auriculares puestos. Al otro lado, alguien pide una bolsa pequeña para el colgante.',
        keepsake:'La cavidad del depósito'
      },
      {
        title:'La última imagen',
        intro:'La copia del carrete tiene una quemadura blanca junto a la barandilla. Marcos manda la grabación de 2018 sin recortar. Durante siete segundos solo se oye un vaso rodando sobre la mesa.',
        a:{
          source:'Carrete y hoja de escucha',
          clues:['En el margen del carrete, Andrade anotó su pregunta. «¿Qué le hiciste?». En la transcripción, la contestación empieza con un verbo en primera persona.','Después de «porque» viene una referencia al día siguiente. El final de la respuesta es «mi hija». El inspector vuelve a hablar solo después.'],
          task:'Contrasta los límites de la foto con lo que oye Vera. Marca solo los dos detalles que se pueden recuperar al aclarar la imagen sin reconstruir el borde.',
          type:'multi',items:['Antebrazo de Gabriel','Caída completa','Rostro de Alicia','Barandilla rota','Borde del vacío'],answer:[0,3]
        },
        b:{
          source:'Grabación de 2018',
          clues:['Andrade describe una manga remangada y el pasamanos partido. Dice que el negativo se quemó a partir de ahí.','No quedó registrada la caída ni se distingue a la mujer. El empujón se oye en el relato de una de las voces.'],
          task:'Recupera el turno completo de Gabriel. Empieza por la pregunta de Andrade que anotó Clara y enlaza las tres partes de la respuesta sin mezclar al inspector.',
          type:'order',items:['Porque al día siguiente','¿Quién te vio?','La empujé…','Clara seguía siendo mi hija','¿Qué le hiciste?','Yo cerré el paso'],answer:[4,2,0,3]
        },
        reveal:'Marcos confirma la entrega del audio íntegro, el carrete y el microfilm. Elena saca de un libro una foto de Alicia con las dos niñas.\n—Tenía miedo de que, si sabías lo que le habías pedido, quisieras irte de casa.\nDetrás hay una carta. «Si algo me ocurre esta noche, prométeme que cuidarás de las dos. Y prométeme que algún día le contarás a Clara lo que me pidió antes de que llegara Gabriel. Tiene derecho a saber que, cuando tuvo que elegir, eligió volver conmigo».\nA las 23:17 aparece Gabriel en el móvil. Sostiene una cinta pequeña. —La grabación completa de aquella noche. Tu hermana no fue la única que llevaba una cámara. Mañana, antes de la gala, quiero que vengáis las dos a casa. Todavía hay una persona a la que no habéis hecho la pregunta correcta.\n—¿A quién?\n—A tu madre.',
        keepsake:'La pregunta correcta'
      }
    ],
    decision:{
      prompt:'Vera mira la carta. —Antes de ver esa cinta, ¿me dejas leer lo que Alicia le escribió a mamá?',
      options:[
        ['Leerla a medias','Clara sujeta el pliegue. Cuando se le corta la voz, Vera sigue leyendo desde la misma palabra.',1],
        ['Guardarla por esta noche','—Mañana, Vera. Quiero leerla una vez en la que no oiga su voz por encima de la mía.',0]
      ]
    }
  },
  {
    n:12,title:'La última fotografía',
    intro:'A las 09:12, Clara encuentra el impermeable azul marino de Vera sobre la segunda cama del Miramar. Hay una nota. «He ido a comprar el desayuno. No sabía si seguías tomando el café con dos cucharadas de azúcar». A las once, las hermanas vuelven a la casa familiar con el último sobre de Vera. La puerta sigue abierta.',
    steps:[
      {
        title:'Lo que ocurrió entre dos frases',
        intro:'11:00 · Tres tazas de café. La vajilla de los domingos. Gabriel les enseña una cinta rotulada «14-XI-1999 · Original».\n—Antes de que decidáis destruir lo que queda de esta familia, creo que deberíais saber quién decidió separaros.\nEn pantalla, Elena llora. «A Clara la dejamos aquí. Llévate a Vera. Yo me ocuparé de que Clara no recuerde nada». Gabriel apaga el televisor. —Tu madre también sabía mentir. Tenéis hasta esta noche.\nSe cierra la puerta principal. —Rebobina —dice Vera.',
        a:{
          source:'Cortes de la cinta',
          clues:['Primera frase · «A Clara la dejamos aquí…». Al mover la cortina, Elena aún se señala el pecho.','Segunda · «Llévate a Vera». Empieza a sonar la campana y se abre la puerta.','Tercera · «Yo me ocuparé de que Clara no recuerde nada…». Con el vaso ya a medias se oye «…de lo que Gabriel le ha dicho sobre ti». Luego, un portazo.'],
          task:'Ordena seis de las ocho imágenes con la banda de sonido de Vera. Excluye la luz de la mañana y conserva la continuidad del vaso.',
          type:'order',items:['Vaso a medias','Primera campanada','Café · sol de frente','Vaso lleno','Puerta cerrada','Jardín · sol de frente','Cortina al viento','Puerta abierta'],answer:[3,6,1,7,0,4]
        },
        b:{
          source:'Audio continuo',
          clues:['La canción suena solo en las dos tomas con el sol de frente. Por la noche se oye servir el agua antes de que el aire agite la tela.','El primer tañido se cuela entre el aleteo de la cortina y el chirrido de las bisagras.','Con la puerta abierta alguien bebe. El golpe del cierre apaga el último eco.'],
          task:'Recupera los tres tramos de la conversación con lo que ve Clara en cada corte. Conserva la continuación de las frases cuando la haya.',
          type:'order',items:['Nada de lo que le dijo','Aquí, sola','Aquí, conmigo','Llévatelas','Llévate a Vera','Nada de esta noche'],answer:[2,4,0]
        },
        reveal:'—Si Gabriel descubre que nos hemos ido las tres, nos encontrará antes de llegar al puerto.\n—No voy a dejarla aquí.\n—A Clara la dejamos aquí, conmigo, hasta que Julián vuelva con el coche. Llévate a Vera. Yo me ocuparé de que Clara no recuerde nada de lo que Gabriel le ha dicho sobre ti. No quiero que siga creyendo que su madre la abandonó.\n—¿Y después?\n—Después nos iremos las cuatro. Y cuando estemos a salvo, se lo contaremos todo. Juntas.\nClara baja el mando. Vera susurra «Mamá también iba a venir». El encuadre se estrecha hasta el alféizar del faro.',
        keepsake:'La conversación recuperada'
      },
      {
        title:'La decisión de una niña',
        intro:'El piloto rojo sigue encendido. Detrás del cristal del faro hay dos mujeres con el mismo bolso. Una mueve la mano. La otra lo hace a la vez.',
        a:{
          source:'Maqueta del descansillo',
          clues:['El marco de la ventana sostiene la cámara. Desde ahí se lee la hora completa en el reloj del pasillo, las once de la noche.','El minutero pasa una raya del cuatro cuando las manos se tocan. Gabriel todavía no ha llegado.'],
          task:'Ajusta la cámara a la ventana y reconstruye las seis posiciones con el sonido de Vera. Descarta a la mujer del reflejo.',
          type:'order',items:['Alicia se agacha','Papel en la ventana','Entra Clara','Manos juntas','Dos Alicias','Giro al cristal','Alicia y el bolso'],answer:[2,5,0,3,6,1]
        },
        b:{
          source:'Canales de la videocámara',
          clues:['Pasos de niña en el umbral. La voz gira hacia el cristal. La de Alicia baja después hasta la altura de Clara.','Roce de manos. A continuación suena el broche del bolso y, por último, una hoja contra el alféizar.','Las dos manos de Alicia se mueven a la vez. La segunda tiene la pulsera en la muñeca contraria.'],
          task:'Aísla el diálogo en el instante en que se tocan las manos. Pide a Clara las agujas del reloj y marca hora y minuto en formato de 24 horas.',
          type:'code',answer:[2,3,2,1]
        },
        reveal:'—He llamado a papá. Le he dicho dónde estamos. Me dijo que, si me iba contigo, nunca volvería a ver a mamá.\n—Eso no es verdad.\n—¿Estás enfadada conmigo?\n—No.\n—¿Aunque haya llamado?\n—Aunque hayas llamado.\n—¿Todavía puedo irme contigo? ¿Y podemos volver a buscar a mamá? ¿Y Vera?\n—También.\n—Entonces quiero irme contigo.\nClara reconoce el pliegue de la carta antes de que aparezca la primera palabra.\n—Tenías trece años, Clara.\n—Llevo toda la vida intentando recordar qué hice mal. Y solo quería que nos fuéramos todas.',
        keepsake:'Las 23:21'
      },
      {
        title:'La fotografía que nunca existió',
        intro:'Al principio de la cinta, aquella misma mañana, Elena prepara café. Alicia llama a las niñas. —Venid, vamos a hacernos una fotografía las cuatro. Vera protesta porque todavía lleva el pijama. El disparador falla.\n—Bueno, mañana lo intentamos otra vez —dice Elena.\nLa videocámara siguió grabando.',
        a:{
          source:'Doce tiras a la luz',
          clues:['Segundo 06 · los dedos aún tocan la cámara. 07 · se ve una palma abierta en el cristal oscuro. 08 · el brazo ya está abajo.','Las dos tiras contiguas conservan el borde que falta al fondo. Primero se repara ese borde y se enderezan las líneas del cristal.','Solo queda en sombra el saludo que ya está en el reflejo. La silla junto al banco está vacía.'],
          task:'Ordena las doce tiras. Pide a Vera el recorrido de la taza por el jardín y cómo cruza cada objeto.',
          type:'order',items:['Jaula · llega','Mesa · sale','Trípode · tapa','Banco · sale','Mesa · llega','Banco · tapa','Trípode · sale','Trípode · llega','Jaula · tapa','Mesa · tapa','Banco · llega','Jaula · sale'],answer:[4,9,1,10,5,3,0,8,11,7,2,6]
        },
        b:{
          source:'El jardín visto desde el limonero',
          clues:['La taza parte de la mesa de desayuno y pasa por delante del banco. Su asa roza después una varilla de la jaula.','Termina junto al trípode, frente al cristal del invernadero. El sol avanza en la misma dirección.','En cada grupo la taza llega al objeto, lo tapa y sale del encuadre.'],
          task:'Localiza el segundo del saludo con Clara y restaura la imagen en cuatro pasos, incluido el instante elegido. Usa solo lo registrado en la cinta.',
          type:'order',items:['Unir fondos vecinos','Segundo 06','Aclarar reflejo','Segundo 07','Segundo 08','Enderezar cristal'],answer:[3,0,5,2]
        },
        reveal:'Solo se oye el rodillo de la impresora. Vera sostiene la copia por dos esquinas.\n—Yo también —dice Clara.\nLe da la vuelta. Por primera vez pueden escribir una dedicatoria para las cuatro en el mismo papel.',
        keepsake:'Una copia para las cuatro'
      },
      {
        title:'Las personas que todavía esperan',
        intro:'17:46 · Gabriel deja sobre la mesa la propuesta para que Clara presida la fundación. Si las dos van a la gala, promete mantener a Vera y a Alba fuera de los medios. Vera lee la declaración que él le ha escrito. «Hoy quiero agradecer públicamente a mi padre que nunca haya dejado de buscarme».\n—¿Desde cuándo sabes dónde vivo?\n—Desde que cumpliste doce años.\n—¿Y durante todo este tiempo has pedido dinero para encontrarme?\n—Gracias a ese dinero hemos encontrado a muchos niños.\n—¿Y a mí?\n—Tú siempre has sabido cómo volver.\nAl irse, deja una llave pequeña en la mano de Clara.',
        a:{
          source:'Carpeta de permisos',
          clues:['01 · La mujer pide que su marido no sepa dónde está. 02 · Dos autorizaciones llevan la misma mancha de tinta. 03 · Los negativos son de seguimientos privados.','04 · Hay aviso de que el menor del cartel ya apareció. 05 · Solo contacto por mediación. 06 · La familia retiró el permiso por escrito.','07 y 08 · Documentos económicos internos. 09 · Voz autorizada para esta gala, sin nombre. 10 · Lectura del texto aprobado. La foto queda fuera.','11 · El domicilio procede de una denuncia anónima. 12 · La foto sin fecha podría corresponder a dos personas. No hay permiso de difusión.'],
          task:'Conserva los 47 originales. Revisa con Vera las doce muestras y marca los siete destinos correctos para el equipo autorizado. Separa las sospechas de los hechos probados.',
          type:'multi',items:['01 · Investigar consultas','02 · Validar permisos','02 · Cotejar firmas','03 · Investigar y auditar','07 · Doble pago probado','07 · Auditar facturas','08 · Auditar transferencia','11 · Domicilio confirmado','11 · Verificar en privado','12 · Sin identificar','12 · Asignar identidad'],answer:[0,2,3,5,6,8,9]
        },
        b:{
          source:'Registro de consultas y pagos',
          clues:['01 · Seis consultas de ubicación después de su carta. 02 · Las firmas de los permisos parecen calcadas.','03 · El contrato y los negativos acreditan seguimientos. La factura los llama «jornadas educativas».','04 a 06 · Aviso de localización, contacto y versiones de permisos bajo custodia. 07 · Dos facturas con el mismo número e importe. Falta comprobar los pagos.','08 · Transferencia a una empresa del patronato. Hay contrato y justificante bancario. 09 y 10 · Testimonios.','11 · Ninguna prueba de la dirección. 12 · Dos identidades posibles. Los otros 35 casos esperan revisión individual.'],
          task:'Revisa con Clara los permisos. Marca cinco medidas para la bandeja de difusión, incluidas las retiradas y la protección de datos. Solo dos testimonios podrán usarse en la gala.',
          type:'multi',items:['02 · Mostrar imágenes','04 · Retirar cartel','05 · Publicar residencia','06 · Usar permiso antiguo','09 · Voz anónima','10 · Añadir foto','10 · Texto aprobado','11 · Mostrar dirección','05 · Solo mediación','06 · Aplicar retirada','12 · Difundir retrato'],answer:[1,4,6,8,9]
        },
        reveal:'Clara pone a salvo el aviso de localización, el contrato del fotógrafo y sus negativos. La factura va a auditoría con las de numeración repetida y el justificante de la transferencia. Guarda las dos versiones del permiso retirado. Los otros 35 expedientes esperan revisión individual. Bajo el teléfono, la carpeta de sucesión sigue sin firmar.',
        keepsake:'Los 47 expedientes'
      },
      {
        title:'La última proyección',
        intro:'20:00 · Teatro Real de San Elías. Terciopelo granate, molduras doradas, cientos de velas. En el programa, bajo la foto infantil de Vera, se lee «27 años sin dejar de buscarte».\n—Qué extraño.\n—¿El qué?\n—Ver a tanta gente echándome de menos sin conocerme.',
        a:{
          source:'Mesa de bastidores',
          clues:['La confesión de Gabriel y la foto del jardín tienen interruptores independientes. Cada uno exige permiso de las dos hermanas.','La regla de sala y prensa es la misma. Si falta un permiso, ese espacio se queda en negro. Los datos de Alba nunca entran en la lista.'],
          task:'Alinea los cuatro materiales de la cortina central en el orden de ajuste de Vera. Si ves doble el fondo, corrige la profundidad antes de tocar el zoom.',
          type:'order',items:['Recreación','Fondo vigilado','Ventana postal','Foto familiar','Negativo del caballo','Confesión'],answer:[2,4,1,0]
        },
        b:{
          source:'Dos proyectores y un monitor',
          clues:['La ventana de la postal da el marco central. Dentro se ajustan los bordes del negativo que salió del caballo.','Después entra la foto de vigilancia. La junta de las baldosas permite superponer por último la recreación sobre ese fondo.'],
          task:'Comprueba con Clara qué dos materiales requieren autorización conjunta por separado. Déjalos apagados al revisar la vista previa de sala y prensa.',
          type:'multi',items:['Postal','Confesión','Fondo de vigilancia','Recreación','Foto del jardín','Negativos'],answer:[1,4]
        },
        reveal:'Las dos vistas previas coinciden hasta en la pequeña grieta de la baldosa. Vera se aparta de la mesa de sonido. Desde la cabina ve a Clara al otro lado de la cortina. Le escribe un mensaje.',
        keepsake:'La pantalla en espera'
      },
      {
        title:'La última pieza',
        intro:'23:17 · El presentador entrega a Gabriel la golondrina dorada. Solo quedan encendidas las velas y la luz del atril.\n—Hace exactamente veintisiete años, a esta misma hora, comenzó la peor noche de mi vida. Una noche que todavía no ha terminado. Durante todos estos años he soñado con escuchar dos palabras. Dos palabras que cualquier padre debería poder escuchar.\nGabriel deja pasar el silencio que ensayó. —Hola, papá.\nEl público aplaude. En el móvil de Clara aparece el mensaje de Vera. «Estoy aquí. Esta vez no voy a desaparecer. Pero necesito saber que puedo elegir».',
        a:{
          source:'Cartulina del sobre 12',
          clues:['Con el banco abajo, la portezuela de la jaula se abre hacia la esquina superior derecha. Ahí va la marca blanca.','Bajo el blanco, arriba hay «quedarse» a la izquierda y «quieres» a la derecha. Abajo, «elegir» a la izquierda y «tienes» a la derecha.','Las flechas del borde giran como las agujas del reloj. Se lee primero el agujero marcado.'],
          task:'Gira el azul hacia la sombra del limonero que ve Vera. Ordena lo que aparece por tus cuatro agujeros desde la marca, en sentido horario. Leed luego un fragmento azul y uno blanco por turno.',
          type:'order',items:['a alguien,','si quiere','Si de verdad','que dejarle'],answer:[2,0,3,1]
        },
        b:{
          source:'Jardín del botón blanco',
          clues:['Con el banco abajo, la sombra del limonero cae en la esquina inferior izquierda. Ahí va la marca azul.','Bajo el azul, arriba hay «a alguien,» a la izquierda y «que dejarle» a la derecha. Abajo, «Si de verdad» a la izquierda y «si quiere» a la derecha.','La flecha va en sentido horario. El primer agujero coincide con la marca.'],
          task:'Gira el blanco hacia la puerta de la jaula que ve Clara. Lee desde allí en sentido horario y ordena los cuatro fragmentos. Intercala cada uno después de su azul.',
          type:'order',items:['elegir','quieres','quedarse','tienes'],answer:[1,3,0,2]
        },
        reveal:'Clara levanta el dedo del último agujero. Vera sigue al otro lado de la cortina. Por encima del aplauso, las dos oyen cómo el presentador se acerca al micrófono. Todavía pueden hablar entre ellas.',
        keepsake:'La promesa de las niñas'
      }
    ]
  }
];
