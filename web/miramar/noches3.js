export default [
{
  n:3,title:'El hombre en quien confías',
  intro:'5 de noviembre. En el Café del Puerto, Marcos deja el móvil boca arriba. El tercer sobre contiene un marco de cartón. «Hay una persona más en esta mesa. Mirad al otro lado de la calle».',
  steps:[
    {
      title:'La mesa seis',
      intro:'—Me citó aquí. Dijo que mi padre se había llevado algo del faro.\n—¿Era Vera?\n—Eso le pregunté. Apartó la taza, miró a la puerta y dijo «Ya ha llegado».\n—¿Quién?\nMarcos baja los ojos hacia el escaparate de enfrente.',
      a:{
        source:'El marco de cartón',
        clues:['En la ampliación hay dos tomas separadas por cuatro minutos. En la primera, el reloj del puerto marca las seis de la tarde.','Se ve el reloj entero. La cruz de la farmacia queda debajo, sin ocultar la farola.','El extremo de la farola roza el borde de la mesa. Las líneas se cortan por encima del escaparate.'],
        task:'Pide a Marcos los dos puntos de contacto que se ven desde la fachada correcta. Ajusta la silla hasta reproducirlos.',
        type:'choose',items:['Cruz sobre reloj · farola en mesa','Cruz bajo reloj · farola en suelo','Cruz bajo reloj · farola en mesa','Cruz tapa farola · reloj oculto'],answer:[2]
      },
      b:{
        source:'Plano de las fachadas',
        clues:['Desde el balcón de la pensión el reloj queda oculto. A pie de calle la cruz tapa la farola.','Desde el piso del estudio se ve la cruz justo debajo del reloj y la farola toca el borde de la mesa.'],
        task:'Descarta los puntos incompatibles con lo que ve Clara en el marco. Identifica el lugar desde donde se tomó la foto.',
        type:'choose',items:['Acera frente al café','Balcón de la pensión','Primer piso del estudio de Gabriel'],answer:[2]
      },
      reveal:'Las líneas se cruzan en el primer piso del antiguo estudio de Gabriel. Desde allí alguien observaba la mesa seis. Clara aparta el marco. En el cristal del escaparate queda otro encuadre.',
      keepsake:'La vista desde el estudio'
    },
    {
      title:'El escaparate',
      intro:'Al girar el filtro, la mano que sostiene una taza se desvanece. Quedan un gemelo y un bastón con una muesca. Marcos busca en su teléfono una foto de familia.',
      a:{
        source:'El cristal polarizado',
        clues:['El seis de la mesa se lee bien sin invertir la imagen. Solo el reflejo del cristal está al revés.','Al girar esa capa, la mano queda justo detrás del montante, en el único asiento que no se ve desde la calle.'],
        task:'Pide a Marcos los rasgos del bastón y el gemelo en la foto familiar. Elige la superposición que conserva el seis de la mesa y hace coincidir las dos marcas.',
        type:'choose',items:['6 · muesca alta · A','6 · muesca baja · A','6 · muesca baja · G','6 invertido · muesca baja · A'],answer:[1]
      },
      b:{
        source:'La fotografía familiar',
        clues:['Mi padre llevaba en el gemelo la inicial de Andrade.','El bastón se astilló al pie de la escalera. Lo arreglaron cerca del suelo y quedó una muesca en la parte baja.'],
        task:'Clara distingue el reflejo de la imagen directa. Elige qué capa invertir, dónde fijarla y qué asiento marcar, en ese orden.',
        type:'order',items:['Tras el montante','Fijar al marco','Voltear mesa y cristal','Junto a la barra','Voltear solo cristal'],answer:[4,1,0]
      },
      reveal:'El inspector Andrade también estuvo en la cita. Marcos retira la mano del ratón.\n—Me hizo prometer que no te diría que había venido.',
      keepsake:'El asiento oculto'
    },
    {
      title:'El laboratorio rojo',
      intro:'En el estudio, el agua de la cubeta aún está templada. En tres hojas de contactos se repite el mismo portal. Clara hace una tira de exposición bajo la luz roja.',
      a:{
        source:'La tira de prueba',
        clues:['En la franja clara se pierde el rótulo blanco. En la oscura se confunden la puerta y la pared.','En el centro se leen «Camelias» y un 17 azul junto al timbre. El 71 está pintado en el bordillo de enfrente.'],
        task:'Marcos sabe qué marca corresponde al encargo de la fundación. Elige su hoja y una exposición que conserve a la vez el blanco del rótulo y el detalle del portal.',
        type:'choose',items:['Ojo · clara','Anillos · media','Ojo · oscura','Ojo · media','Perfil · media'],answer:[3]
      },
      b:{
        source:'Registro de encargos',
        clues:['Los anillos indican bodas. El perfil identifica retratos y el ojo, seguimientos.','La fundación pagó tres carretes. Las tres facturas llevan dibujado un ojo.'],
        task:'Clara puede leer el rótulo de la pared. Marca el número del azulejo que pertenece a esa calle. Descarta los números del bordillo.',
        type:'code',answer:[1,7]
      },
      reveal:'Calle de las Camelias, 17. La fundación pagaba por una nueva serie de fotos cada cierto tiempo. Cambian los coches y el color de las hojas. La persiana del bajo está cerrada en todas.',
      keepsake:'El azulejo del portal'
    },
    {
      title:'La casa',
      intro:'La persona que custodia la casa les abre y espera fuera. Clara cruza el recibidor contando baldosas. En el plano de Marcos la alacena parece dibujada dos veces.',
      a:{
        source:'El recibidor',
        clues:['Entre la cocina y la calle hay catorce baldosas de treinta centímetros.','La chimenea está empotrada. La alacena se apoya contra la pared que queda detrás.','Todos los estantes tienen polvo menos el del centro. Detrás asoma una guía horizontal.'],
        task:'Marcos ha medido el exterior. Resta las catorce baldosas que ves a las que cabrían según el plano. Marca la anchura que falta en centímetros. Cada baldosa mide treinta.',
        type:'code',answer:[1,5,0]
      },
      b:{
        source:'La planta exterior',
        clues:['Desde la cocina hasta la calle, el exterior equivale a diecinueve baldosas.','Superpón los dos dibujos por la chimenea. La segunda alacena coincide con la franja que falta.'],
        task:'Clara distingue qué parte del mueble se ha usado. Elige el punto fijo del plano, el estante que debes retirar y la dirección en que se desliza la trasera.',
        type:'order',items:['Estante alto','Hacia un lado','Chimenea','Hacia arriba','Estante central','Ventana'],answer:[2,4,1]
      },
      reveal:'La trasera se desliza y deja libre una franja de metro y medio. Hay camas plegables, ropa de viaje y nueve carpetas. En el yeso, a la altura de la cintura de Clara, un niño pintó un pájaro.',
      keepsake:'El cuarto tras la alacena'
    },
    {
      title:'Las nueve carpetas',
      intro:'Las nueve carpetas pertenecen a mujeres desaparecidas. Un billete partido y la foto de una maleta acompañan a cada denuncia. En los acuses de llegada hay otros nombres.',
      a:{
        source:'Las costuras de las maletas',
        clues:['Ala y luna tienen corte recto. Faro y flor, corte en pico.','Ancla y hoja, corte ondulado. Pez, sol y barca, corte en escalón.','Para unir los reversos, sigue la costa desde el faro. Luego vienen playa, cala, puente, río y puerto.'],
        task:'Marcos tiene las otras mitades de los billetes. Marca únicamente las seis llegadas en las que coincidan tanto el dibujo cosido como la forma del corte. Deja las otras pendientes.',
        type:'multi',items:['Ala','Pez','Luna','Ancla','Flor','Hoja','Sol','Faro','Barca'],answer:[0,2,3,4,5,7]
      },
      b:{
        source:'Los resguardos de llegada',
        clues:['En los billetes con corte recto hay un ala y una luna. Los que tienen un pico llevan una flor y un faro.','Los dos bordes ondulados llevan un ancla y una hoja. No hay más confirmaciones de llegada.'],
        task:'Pregunta a Clara por el recorrido de la costa. Ordena los seis reversos por el paisaje que dibujan para leer el nombre de la operación.',
        type:'order',items:['Puente · GOL','Playa · RA','Puerto · RINA','Faro · OPE','Río · OND','Cala · CIÓN'],answer:[3,1,5,0,4,2]
      },
      reveal:'«Operación Golondrina». La casa daba refugio a mujeres que huían. Seis llegaron a destino. De las otras tres todavía no hay noticias. Clara aparta las direcciones actuales de las fotografías. Las nueve eran adultas. Estas carpetas pertenecen a un archivo distinto del de la clínica.',
      keepsake:'Operación Golondrina'
    },
    {
      title:'Lo que Marcos sabía',
      intro:'Clara deja sobre la mesa el billete y las dos pulseras. Marcos admite que ya había llamado a salvamento marítimo. Tiene el parte de salida, el de una incidencia y el de regreso.',
      a:{
        source:'El reverso del billete',
        clues:['El billete es para la madrugada del 15 de noviembre de 1999. La barca es la de Julián, el farero.','Una anotación junto al sello fija las 02:43 como hora de referencia. El aviso se recibió después.','La casilla de pasajeros del parte de salida está vacía.'],
        task:'Marcos conoce las personas que figuran en el aviso de socorro. Selecciona la combinación que describe la travesía sin inventar el nombre de la pasajera.',
        type:'choose',items:['Dos adultos · regreso','Un adulto y Vera · salida','Un adulto y una menor sin identificar · incidencia','Un solo adulto · salida'],answer:[2]
      },
      b:{
        source:'El registro de salvamento',
        clues:['En el aviso recibido durante la travesía se oyen dos voces. Un hombre adulto y una niña.','El operador no consiguió averiguar el nombre de la menor. No constan pasajeros en la salida.'],
        task:'Cruza la barca y la fecha del billete con el límite horario de Clara. Todos los avisos son de noviembre de 1999. Elige el único compatible.',
        type:'choose',items:['15 · Julián · 02:41','15 · Julián · 02:51','14 · Julián · 02:55','15 · Patrulla · 02:55'],answer:[1]
      },
      reveal:'Julián viajaba con una menor. Falta una imagen que permita identificarla. Clara y Marcos dejan las dos fotos del teléfono sobre la mesa.\n—Tú querías proteger a tu padre —dice Clara.\n—Sí. ¿Y tú?\n—Hasta ayer habría jurado que el mío había dedicado su vida a encontrarla.\nLlama Julián. Entre el mar y un golpe metálico se oye su voz. «Hay alguien en el faro. Han encontrado la cámara. Marcos, no dejes que se lleven el último carrete».\nLa llamada se corta. Al otro lado de la bahía se enciende una luz fuera de ritmo. En el marco de cartón hay dos perforaciones a la altura de los ojos.',
      keepsake:'El último carrete'
    }
  ],
  decision:{
    prompt:'De camino al faro, Marcos pregunta si Clara le dejará ver las pulseras de cerca.',
    options:[
      ['Dejar que las examine junto al parte','Marcos fotografía los cierres y devuelve las dos pulseras a Clara. —Esta vez te llamaré antes de hacer ninguna consulta.',1],
      ['Volver a guardarlas en la funda','—Primero quiero saber quién iba en esa barca. Marcos cierra el parte y le abre la puerta del coche.',0]
    ]
  }
},
{
  n:4,title:'La última fotografía',
  intro:'6 de noviembre. La puerta de la torre está abierta. Hay agua salada en la escalera. Desde abajo responde el golpe de una cadena. Clara sube hasta la linterna y Marcos despliega la carta náutica en la sala de guardia.',
  steps:[
    {
      title:'La luz equivocada',
      intro:'El cuarto sobre contiene una tira transparente con dos marcas. «¿Cuál de las luces se encendía cuando mamá quería que volviéramos a casa?». El marco del café encaja en el catalejo.',
      a:{
        source:'El catalejo',
        clues:['La linterna está en A2. Su visual pasa hacia el este por la boya de B2.','Hay una luz fija en el puerto, dos destellos en el espigón y tres cortos entre las rocas.','Desde la sala de guardia, la segunda visual pasa por el campanario antes de alcanzar el muelle.'],
        task:'Marcos tiene el libro de señales. Descarta las balizas oficiales y reproduce con el foco los destellos que quedan entre las rocas.',
        type:'signal',answer:[0,0,0]
      },
      b:{
        source:'La carta náutica antigua',
        clues:['El puerto usa una baliza fija. La del espigón da dos destellos. Son las únicas luces autorizadas.','Para contestar al muelle hay que repetir las pulsaciones que quedan sin identificar.'],
        task:'Traza desde la linterna por la boya que ve Clara. Detente al cruzar la vertical que sube desde la sala de guardia en C4 por el campanario en C3. Incluye la salida.',
        type:'map',answer:['A2','B2','C2']
      },
      reveal:'Tres destellos cortos. Julián alza el brazo. Una mujer de vestido rojo cruza el embarcadero y desaparece tras la caseta. Antes de que Clara pueda seguirla con el catalejo, alguien tira de la cadena dentro de la torre.',
      keepsake:'La señal del embarcadero'
    },
    {
      title:'El corazón del faro',
      intro:'Una cadena golpea el interior de la torre. Clara sujeta el freno con las dos manos. Cada vez que la corona da una vuelta, una muesca pasa junto a la aguja de bronce.',
      a:{
        source:'La cadena del contrapeso',
        clues:['La cadena pasa por la polea antes de llegar a los reguladores. Las dos marcas deben quedar a la misma altura.','Hay que soltar el freno solo hasta la primera muesca y volver a fijarlo antes de levantar el pestillo.'],
        task:'Marcos tiene el dibujo de mantenimiento. Ajusta el número de dientes desde la rueda motriz hasta la corona, pasando por la rueda intermedia.',
        type:'dial',items:['6','12','18','24'],answer:[1,0,3]
      },
      b:{
        source:'El dibujo de mantenimiento',
        clues:['La rueda motriz tiene doce dientes. La intermedia tiene la mitad y cambia el sentido del giro.','La corona tiene el doble de dientes que la motriz. Sigue la cadena desde el peso.'],
        task:'Clara ve las marcas y la aguja. Ordena las cinco operaciones para liberar la escalera sin dejar caer el contrapeso.',
        type:'order',items:['Fijar freno','Igualar marcas','Levantar pestillo','Cadena por polea','Soltar hasta primera muesca'],answer:[3,1,4,0,2]
      },
      reveal:'La escalera se separa de la pared. En el yeso aparecen dos rayas a distinta altura. «Clara · 13 años. Vera · 11 años». Debajo, escrito mucho después, «Volví a buscarte».',
      keepsake:'Las alturas de las niñas'
    },
    {
      title:'El túnel de las mareas',
      intro:'La escalera baja hasta una galería. Algunas puertas devuelven un golpe hueco. En otras, al pasar la mano por la cerradura, a Clara se le quedan los dedos manchados de pintura.',
      a:{
        source:'Las compuertas de madera',
        clues:['En la puerta de la concha se lee «Dar salida al agua hacia el mar».','En la del ancla, «Aislar la cisterna». La estrella tiene un piloto que se apaga cuando el suelo está seco.'],
        task:'Pide a Marcos los tres tramos transitables de la carta de mareas. Sigue las marcas desde la torre hasta la cámara seca.',
        type:'order',items:['Ancla','Faro','Estrella','Concha','Luna'],answer:[3,0,2]
      },
      b:{
        source:'El drenaje en bajamar',
        clues:['Con la salida al mar abajo, la primera galería seca está marcada con una concha.','La galería del ancla une la concha con la estrella. La estrella termina en la cámara.'],
        task:'Clara lee las compuertas. Acciona los dos desvíos y comprueba el indicador antes de dejarla pasar. Sigue el orden de la ruta.',
        type:'order',items:['Cerrar mar','Esperar suelo seco','Abrir cisterna','Abrir mar','Cerrar cisterna'],answer:[3,4,1]
      },
      reveal:'En la cámara seca hay una mochila infantil. Clara reconoce la correa de la cámara de Vera. El contador marca 36. Levanta la tapa y ve que alguien se ha llevado el carrete.',
      keepsake:'La cámara vacía'
    },
    {
      title:'Treinta y seis recuerdos',
      intro:'Julián los espera con seis fundas de seis huecos. Las tiras se fotografiaron desde ambos extremos de una mesa. En una de ellas el último hueco lo ocupa un trozo de papel negro.',
      a:{
        source:'Los bordes de la costa',
        clues:['El carrete empieza en la puerta del hotel y sigue por la playa. Las siguientes vistas son la cala y el espigón.','Después aparece el faro. La última imagen, ya en el muelle, lleva el número 35. El papel ocupa el hueco siguiente.'],
        task:'Pide a Marcos la numeración de cada paisaje. Ordena los seis tramos desde la salida del hotel hasta la entrega de la cámara en el muelle.',
        type:'order',items:['19–24','31–35','1–6','25–30','13–18','7–12'],answer:[2,5,4,0,3,1]
      },
      b:{
        source:'Los códigos del borde',
        clues:['Hotel · 1–6. Playa · 7–12. La tira de la cala aparece invertida, del 18 al 13.','Espigón · 19–24. Faro · 25–30. Muelle · 31–35. Gira todas las tiras para que los números crezcan hacia la derecha.'],
        task:'Clara tiene las imágenes inicial y final. Con todos los números en el mismo sentido, señala el paisaje que abre el carrete, el que lo cierra y el hueco reservado al papel.',
        type:'order',items:['Hueco 36','Playa','Muelle','Hotel','Hueco 35','Faro'],answer:[3,2,0]
      },
      reveal:'En la toma 35 una mano infantil entrega la cámara a una persona con el brazalete del Miramar. Alguien decidió guardar aparte la siguiente. En el papel negro que ocupa su lugar se distingue la silueta de una llave y cuatro perforaciones.',
      keepsake:'El papel del hueco 36'
    },
    {
      title:'El negativo perdido',
      intro:'En el fondo de la mochila, Clara encuentra una llave, un filtro rojo y una foto de la sala. Frente a Marcos hay dos filas de tres casilleros.',
      a:{
        source:'La mesa de luz',
        clues:['El filtro rojo elimina los números de la fila superior. Solo queda legible la de abajo.','Al cubrir las cuatro lámparas con las perforaciones, se apagan los extremos. La ventana central deja pasar la luz.'],
        task:'Sigue las indicaciones de Marcos para montar las cuatro capas desde la mesa hacia arriba. El filtro debe borrar los números impresos en rojo.',
        type:'order',items:['Ficha de inventario','Filtro rojo','Foto de la sala','Papel perforado'],answer:[2,3,0,1]
      },
      b:{
        source:'El inventario de la sala',
        clues:['Coloca primero la fotografía de la sala. Haz coincidir los agujeros del papel negro con las cuatro lámparas.','Sobre el papel se apoya la ficha de inventario. El filtro va por encima de todo.'],
        task:'Clara ve qué fila conserva los números y qué ventana deja pasar la luz. Elige ese casillero para abrirlo con la llave y retirar el cristal protector.',
        type:'choose',items:['Arriba · izquierda','Arriba · centro','Arriba · derecha','Abajo · izquierda','Abajo · centro','Abajo · derecha'],answer:[4]
      },
      reveal:'Bajo el cristal hay dos sobres separados. Cada uno contiene un fragmento del fotograma 36. En el de Clara se ve el reloj del muelle. En el de Marcos, una pasarela que baja hasta la barca.',
      keepsake:'Los dos fragmentos'
    },
    {
      title:'La última fotografía',
      intro:'Clara enfoca el lado izquierdo de la foto. Marcos amplía el derecho hasta que coinciden la cuerda y el horizonte. Ahora pueden aclarar las sombras de la pasarela.',
      a:{
        source:'La ventana de la caseta',
        clues:['En la pasarela se distingue la correa bordada con las iniciales de Vera. Junto a ella hay una chaqueta de guardia y un bastón con una muesca baja.','En tierra, el cristal refleja la mano que acciona el disparador. Lleva el brazalete del Miramar de la toma 35.','El billete es para la madrugada del 15 de noviembre.'],
        task:'Marcos puede leer el reflejo del reloj de agujas. Invierte la hora respecto a las doce, como en un espejo. Escribe cuatro cifras de la madrugada.',
        type:'code',answer:[0,2,4,3]
      },
      b:{
        source:'La pasarela ampliada',
        clues:['Al igualar la escala se ve la esfera reflejada en el cristal. En el reflejo marca las 09:17.','Las agujas de la imagen y las verdaderas son simétricas respecto al eje de las doce y las seis. Las dos horas suman doce horas exactas.'],
        task:'Pide a Clara las señas de la pasarela. Ordena a la niña, al farero de guardia, a quien la ayudó desde tierra con su bastón y a quien tomó la foto con el brazalete del hotel.',
        type:'order',items:['Inspector Andrade','Gabriel','Beatriz','Vera','Julián','Elena'],answer:[3,4,0,2]
      },
      reveal:'15 de noviembre de 1999, 02:43. Beatriz disparó la cámara. Vera llegó viva al embarcadero. El inspector la ayudó en tierra y Julián se la llevó en la barca.\n—La primera vez que vi esa foto me enfadé mucho con Beatriz. Le había dicho que no quería que pudieran seguirme.\nDetrás de Clara, una mujer con un impermeable azul marino se seca las manos en el jersey. Tiene treinta y ocho años.\n—¿Qué hicimos con el pájaro?\n—Abrimos la jaula. Tú querías quedarte despierta por si volvía. Yo me dormí en el suelo.\nClara recuerda el estampado de aquel pijama antes de reconocer la voz.\n—¿Vera?\n—Hola, Clara.\nClara intenta abrazarla y se detiene a medio camino. Vera cubre la distancia que falta. Marcos sale al rellano.\n—Entonces eras tú la mujer del vestido rojo.\n—¿Qué mujer?\n—La del hotel. La que se reunió con Marcos.\n—Clara, yo nunca me he reunido con Marcos.\n—Pero tengo una fotografía.\n—Enséñamela.\nVera la observa unos segundos.\n—No sé quién es esa mujer.\nClara baja el teléfono.\n—Tenemos que llamar a papá.\n—Clara, papá sabe dónde estoy. Lo sabe desde que tenía doce años.',
      keepsake:'Veintisiete años'
    }
  ],
  decision:{
    prompt:'El teléfono de Clara se ilumina. Vera mira el nombre de Gabriel en la pantalla.',
    options:[
      ['Contestar delante de Vera','Al oír la voz de su padre, Vera se aparta un paso y busca con la mirada el camino del hotel.',0],
      ['Silenciar el móvil y quedarte con ella','—He venido a escucharte.\nVera coge a Clara de la mano. Las dos se quedan mirando el mar.',1]
    ]
  }
}
];
