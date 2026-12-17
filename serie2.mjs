// Sirga, de una marea viva a la siguiente. Los dos primeros hallazgos de cada
// caso forman el prólogo. Cada cierre conserva el hecho que enlaza los capítulos.
export default {
  title:'El mar de los tejados',
  tagline:'Subió la ciudad. Se dejaron una calle.',
  logline:'En Sirga las casas flotan al subir la marea. Una calle entera sigue clavada al fondo. Desde los tejados y a ras del agua, seguid una barca de reparto hasta descubrir quién decidió que aquella gente sabía nadar.',
  epilogue:'Años después, en la pared del horno todavía hay dos rayas a lápiz. Una marca hasta dónde llegó el mar. La otra, unos centímetros más arriba, lleva la fecha del día en que Teo entró corriendo para gritar «¡Abuela, ya soy más alto que la riada!».',
  roles:['En los tejados','A ras de agua'],
  cases:[
    {
      id:13, title:'Pan para un barrio hundido',
      hook:'Cada mañana, una barca sin tripulación devuelve el cambio de cuarenta y tres barras de pan. Hoy trae también un diente de leche envuelto en papel de estraza.',
      open:'Hace once días que el Ayuntamiento da por evacuada la calle del Dedal. Ro, la panadera, sigue haciendo el reparto. «Mi nieto Teo tiene seis años y un mellado nuevo. Traedme al crío. El vuelto os lo podéis quedar».',
      beats:[
        ['Un paquete para el ratón','Desdoblad la envoltura y buscad en el toldo del horno los agujeros que le faltan al dibujo.','A contraluz aparece una boca desdentada. Entre los dientes Teo ha pintado una escalera que baja desde el muelle.','Estraza|Toldo|Boca|Escalera'],
        ['La propina','Seguid la escala de la marea desde el tejado y tantead con el bichero bajo el último peldaño.','Un hilo tira del bichero. Sube una lata con un papel recién escrito. «Abuela, hoy manda el pan cortado. Ya nos llega el agua a la mesa».','Escala|Peldaño|Hilo|Lata'],
        ['Una barca con ombligo','Buscad la estela desde arriba y comparadla con los roces de la quilla.','Un cable sin fin arrastra la barca. Los sacos caben por un desagüe donde nadie podría pasar de pie.','Estela|Quilla|Cable|Desagüe'],
        ['El pasajero de corcho','Vestid una boya con el delantal de Ro y vigilad por qué respiradero asoma la tela.','Una mano agita el delantal desde el tejado de la antigua escuela, detrás de la empalizada.','Boya|Delantal|Respiradero|Escuela'],
        ['La campana sorda','Despejad el badajo desde la azotea y pescad la cuerda que flota junto al campanario.','Han envuelto el bronce en la banda de inauguración de las salinas. La campana vuelve a oírse en toda la bahía.','Badajo|Cuerda|Banda|Bronce'],
        ['Una calle de chimeneas','Trazad la fila de tejados con harina y localizad por el olor la chimenea de la cocina escolar.','Huele a tortilla quemada. «¡Está así por los dos lados!», grita Teo desde el tiro. «¡Dice mamá que eso tiene mérito!».','Harina|Tejados|Cocina|Tortilla'],
        ['El cestillo del carbón','Tended la cuerda del campanario hasta la polea de la cocina y alinead el cesto con la ventana.','Sube Teo, empapado, con una lista de vecinos en el forro. Su madre, Iria, se ha quedado cuidando la casa de bombas.','Cuerda|Polea|Cesto|Ventana|Lista'],
        ['Una raya de manteca','Extended la lista sobre el libro de reparto y sacad un calco de las marcas del margen.','Cuarenta y tres hogares se han refugiado en la escuela. Junto al sello de «calle vacía» hay una nota de Iria. «Buscadnos en el cielo».','Lista|Libro|Calco|Sello|Cielo']
      ],
      dilemma:['Tocar a rebato','Llevar la lista al muelle'],
      endings:[
        'Ro tira de la cuerda hasta que salen los remolcadores. El puerto entero ve al primer superviviente pedir una segunda tortilla.',
        'Los estibadores reconocen los apodos de sus familias. En menos de una hora el muelle se convierte en un comedor de campaña.',
        'Teo se cansa de esperar y subasta su diente entre los marineros. El precio de salida es una lancha. Consigue dos.'
      ]
    },
    {
      id:14, title:'La constelación de los tendederos',
      hook:'En la cúpula del monte hay una astrónoma castigada por dibujar calzoncillos en una carta del cielo. Quiere que le traigáis unos de rayas.',
      open:'Hay familias atrapadas en la escuela del Dedal. Las lanchas necesitan una ruta entre tejados y cables sumergidos. Sol, la astrónoma de Sirga, asegura que desde su observatorio puede ver las calles incluso en la oscuridad.',
      beats:[
        ['Ropa de gala','Colgad una prenda de rayas en el puerto y buscad su gemela en el cristal ahumado de la cúpula.','Las rayas aparecen cabeza abajo entre dos estrellas. Sol lleva años dibujando los tendederos para medir cuánto sube cada calle.','Prenda|Pinzas|Cristal|Rayas'],
        ['Bajo la Osa','Haced coincidir las manchas de humedad de dos placas tomadas antes y después del temporal.','Todas las casas han ascendido dos pisos salvo las del Dedal. En la última foto hay alguien de uniforme serrando el cable de alarma.','Humedad|Placas|Casas|Uniforme|Sierra'],
        ['La gaviota tuerta','Rastread el destello de una veleta y buscad en su reflejo la cara que oculta la gorra.','El ojo de latón devuelve un pico de madera. El supuesto funcionario es un espantapájaros que se ha enredado en la sierra del astillero.','Veleta|Destello|Gorra|Pico|Paja'],
        ['Por debajo del teatro','Enhebrad con hilo luminoso el arco del teatro y separad su brillo del de las luces de posición.','Una franja negra interrumpe el hilo. Se ha desprendido el telón de hierro y tapa el canal de entrada.','Hilo|Arco|Luces|Telón'],
        ['Opera prima','Casad las borlas del palco con las anillas del canal y usad el viejo torno de los decorados.','Sube el telón entre aplausos de la escuela. Detrás espera una hilera de remos alzados. Son los vecinos marcando los bajos.','Borlas|Anillas|Torno|Telón|Remos'],
        ['Las osas pequeñas','Reproducid en la carta de Sol las posiciones de los remos y confrontadlas con las boyas a la deriva.','La línea despejada termina en la enfermería. La primera lancha recoge a Jacinta y sus dos mellizos, nacidos durante el temporal.','Remos|Carta|Boyas|Lancha|Mellizos'],
        ['La estrella que gotea','Localizad el punto que parpadea en pleno día y recoged el agua que cae bajo su reflejo.','Es el rebosadero de la cisterna de la escuela. Un pez de mar coletea en el cubo. Los vecinos llevan dos días racionando el agua dulce.','Punto|Reflejo|Cisterna|Cubo|Pez'],
        ['Placa de familia','Revelad el negativo entero y cotejad su borde con el reverso de la orden de evacuación.','El funcionario que certificó la evacuación estaba en la inauguración de las salinas a esa misma hora. Se ve hasta el perejil entre los dientes.','Negativo|Borde|Orden|Inauguración|Perejil']
      ],
      dilemma:['Exhibir la placa','Dársela a Sol'],
      endings:[
        'La ampliación ocupa una vela del puerto. Antes del desayuno el funcionario admite que firmó el parte desde la mesa del banquete.',
        'Sol guarda el original en el archivo celeste. En su declaración ante el juez pide que conste la distancia exacta entre el banquete y la escuela.',
        'La astrónoma entrega la placa al juez y hace circular el dibujo. En Sirga se pone de moda pedir la sopa sin perejil.'
      ]
    },
    {
      id:15, title:'Un pez en el vaso de agua',
      hook:'En los jardines de la colina, la fuente de los deseos está devolviendo todas las monedas. Los que pidieron amor aún esperan respuesta.',
      open:'La escuela inundada necesita agua dulce hasta que salgan las familias. En la cima, una jardinera llamada Uma jura que el manantial sigue corriendo. Abajo, de los grifos salen camarones.',
      beats:[
        ['La devolución','Recoged las monedas escupidas por el surtidor y superponed sus costras a los cercos de la pileta.','Las piezas recién arrojadas han vuelto cubiertas de arena de playa. Cada golpe de mar hace correr la fuente al revés.','Monedas|Costras|Pileta|Arena'],
        ['El ojo de la carpa','Reunid los trozos de cerámica de una boca de riego y mirad por la pupila hueca del pez.','Al otro lado hay un hombre encajado en el aliviadero. Os enseña una pizarra. «Como abráis el agua, me vais a regar a mí».','Cerámica|Riego|Pupila|Hombre|Pizarra'],
        ['Un impermeable amarillo','Acordad qué manga asoma por la celosía y seguid las puntadas amarillas hasta la rejilla que la aprisiona.','Liberáis a Silvio, fontanero municipal. Bajo el brazo lleva una válvula nueva con la bisagra montada del lado equivocado.','Manga|Celosía|Puntadas|Rejilla|Válvula'],
        ['La ninfa del revés','Comparad el molde de la fuente y el vientre de la pieza que trae Silvio.','El taller copió un grabado invertido. Silvio se mira en el agua. «Pues ahora entiendo lo de la ninfa zurda».','Molde|Vientre|Grabado|Ninfa'],
        ['El río de bolsillo','Ensayad en la maqueta de los jardines dos maneras de orientar la compuerta y seguid una hoja de laurel.','La hoja queda en el lado de la montaña cuando el mar empuja. Silvio corrige la bisagra. El manantial vuelve a llenar el depósito limpio.','Maqueta|Compuerta|Laurel|Bisagra|Depósito'],
        ['El camino de las tazas','Reconstruid con azulejos el recorrido del antiguo canal de té y buscad su extremo en la cocina escolar.','La tubería de servicio sigue aislada de la cisterna salobre. Uma reconoce la boca por una taza azul que ella misma empotró de niña.','Azulejos|Canal|Cocina|Taza'],
        ['Café para cuarenta y tres','Cotejad las marcas sanitarias de los bidones de reserva con el precinto de la conducción auxiliar.','Silvio entrega el agua de reserva mientras analizan el manantial. Por primera vez en días el café sabe únicamente a café malo.','Bidones|Precinto|Conducción|Café'],
        ['La flor de hierro','Sacad la rejilla decorativa que vibra en la pared y localizad el mismo motivo en el mapa del ferrocarril.','Tras el muro resopla una máquina. La vieja vía del té pasa por encima de la inundación y llega al desván de la escuela.','Rejilla|Pared|Mapa|Máquina|Desván']
      ],
      dilemma:['Devolver las monedas','Comprar otra válvula'],
      endings:[
        'Uma abre una ventanilla de deseos fallidos. Silvio recupera un cobre de su infancia. «Pedí ser músico. Aún tengo tiempo».',
        'La fundición acepta el cobre y entrega la pieza de repuesto. Esta vez Uma dibuja una flecha en la barriga de la ninfa.',
        'La jardinera monta una tómbola. Quien acierta cuántos camarones salieron del grifo decide el destino del bote. Gana un camarón.'
      ]
    },
    {
      id:16, title:'El tren que entró por la ventana',
      hook:'Para sacar a todo un barrio de la inundación hay que conseguir que un tren de mercancías pare en el segundo piso de una escuela.',
      open:'El acceso por mar solo permite evacuar a unas pocas personas por marea. En la montaña queda una locomotora de la cosecha del té. Su maquinista, Lúa, exige un andén, un revisor y, si puede ser, un tren.',
      beats:[
        ['La locomotora en conserva','Buscad en el inventario del museo las piezas prestadas al restaurante y señalad dónde encajan en el motor expuesto.','El asador de pollos devuelve su manivela. La máquina silba con tal entusiasmo que el cocinero presenta una queja.','Museo|Asador|Manivela|Motor|Silbato'],
        ['Una vía de ida','Enfrentad la planta del túnel al perfil de las aulas y prolongad con tiza los raíles ocultos.','La vía entra por el ventanal del aula de música y sale por un boquete en el acantilado. Lúa señala el letrero del freno. «Pieza cedida».','Túnel|Aulas|Tiza|Ventanal|Freno'],
        ['Un préstamo con plumas','Rastread la placa del préstamo entre las casetas del monte y haced girar el carrusel que grazna.','La rueda del freno mueve una bandada de cisnes de feria. La feriante la entrega a cambio del primer viaje.','Placa|Caseta|Carrusel|Cisnes|Rueda'],
        ['El pupitre de las faltas','Identificad desde fuera los tabiques de papel y despejad desde dentro el hueco del viejo cargadero.','El encerado se pliega formando una pasarela. Una nota del conserje prohíbe expresamente aparcar trenes durante el dictado.','Tabiques|Hueco|Encerado|Pasarela|Nota'],
        ['Ensayo con patatas','Seguid las manchas de harina del vagón de pruebas y trasladad al plano los puntos donde vibra el carril.','Lúa corrige el desvío y comprueba los frenos. Se salva el cargamento, salvo una patata que solicita quedarse en el colegio.','Harina|Vagón|Carril|Desvío|Frenos'],
        ['Todos los apellidos','Cruzad el padrón que trajo Teo con los billetes del embarcadero y las plazas de cada coche.','Cada familia tiene asiento. Falta Iria. La última vez que la vieron bajaba sola a la casa de bombas con un martillo de calafate.','Padrón|Billetes|Asientos|Bombas|Martillo'],
        ['La pasajera de barro','Seguid por los tubos el golpeteo de Iria y haced pasar el ascensor de carga por el nivel del andén.','Iria sube con las manos en carne viva. Abraza a Teo en la estación alta. Han salido todos. Del bolsillo le cae una cuña de piedra.','Tubos|Golpes|Ascensor|Andén|Cuña'],
        ['El autógrafo','Ajustad la cuña a la muesca de una foto de los flotadores del Dedal y completad la firma del cantero.','La piedra corresponde al bloqueo que dejó abajo la calle. Iria reconoce la marca. «La encargué yo. Con el agua a la cintura, la volvería a poner».','Cuña|Muesca|Flotadores|Firma']
      ],
      dilemma:['Pedir explicaciones en el andén','Acompañar a Iria a casa de Ro'],
      endings:[
        'Los vecinos rodean a Iria. «Mirad al otro lado de la vía». El pabellón del hospital conserva en la fachada la huella de un tejado. Nadie vuelve a gritar.',
        'En la cocina, Iria dibuja con migas la calle a la deriva y la ventana del hospital donde dormían los mellizos. Ro le sirve sopa sin decir palabra.',
        'Teo arrastra dos vagones de juguete hasta que uno choca contra la casita del médico. «Mamá paró este». Iria se sienta en el suelo a jugar con él.'
      ]
    },
    {
      id:17, title:'Se vende calle, poco uso',
      hook:'Las familias del Dedal vuelven del refugio y encuentran un anuncio en la cantera. Alguien vende sus casas al peso. Con las sábanas tendidas.',
      open:'Durante el temporal, Iria bloqueó la plataforma de su calle para que la corriente no la estrellara contra el hospital. Ahora la Compañía de la Cal alega que, al permanecer fija, la calle ha pasado a formar parte de sus terrenos.',
      beats:[
        ['Un solar con ruedas','Unid las esquinas del anuncio con el plano de concesiones clavado en el pórtico de la cantera.','Las lindes de la parcela atraviesan la escuela. En el margen han escrito «Entregar sin vecinos antes de la marea viva».','Anuncio|Plano|Pórtico|Escuela|Margen'],
        ['La fecha bajo la cola','Leed al trasluz el papel encolado y comparad el sello seco con los turnos del impresor.','Encargaron el anuncio una semana antes del temporal. Entonces ni siquiera Iria sabía que iba a inmovilizar la calle.','Papel|Cola|Sello|Turnos|Fecha'],
        ['Un sol a ras de suelo','Reconstruid con los huecos del dintel la sombra de la herramienta tallada en el suelo.','La silueta corresponde a una larga espátula. Un cantero la introduce bajo el relieve y levanta la tapa del archivo gremial.','Dintel|Sombra|Espátula|Relieve|Tapa'],
        ['La letra del abuelo','Casad los trazos del contrato tallado en la pared con los surcos del fragmento que sirve de escalón.','«En marea de socorro, la casa conserva su bandera». Una excepción protege las viviendas si se recuperan sus matrículas de bronce.','Pared|Surcos|Escalón|Bandera|Bronce'],
        ['La cantera canta','Escuchad los ecos del pozo y observad por las juntas qué bloque vibra cuando pasa el carro de piedra.','El bloque gira. Una galería de servicio comunica la cantera con las guías que mantienen cada calle en su sitio al subir.','Pozo|Juntas|Carro|Bloque|Galería'],
        ['El arañazo blanco','Comparad las estrías del carril del Dedal con los moldes originales del taller.','La guía estaba entera. La corriente lateral arrancó de la roca hasta los anclajes. Iria os enseña dónde consiguió trabar el flotador.','Estrías|Carril|Molde|Anclajes|Flotador'],
        ['La hora del chatarrero','Cotejad las sombras de las fotografías de evacuación con las rodadas frescas de la galería.','Mientras salía el tren, un carro entró vacío y salió cargado de metal. De las casas solo cuelgan tornillos desnudos.','Sombras|Fotos|Rodadas|Carro|Tornillos'],
        ['Prueba de imprenta','Tomad la huella de las letras hundidas en la caja del carro y probad su encaje en el cartel del remate.','Las matrículas se ofrecen esta tarde como «bronce sin dueño» en la lonja. El impresor conserva la orden de venta firmada por la directora de la salina, Elba Llor.','Letras|Caja|Cartel|Lonja|Firma']
      ],
      dilemma:['Tapar el anuncio con el contrato','Llevar al impresor ante el juez'],
      endings:[
        'El barrio entero acude a calcar la excepción. La primera copia la hace una niña en el dorso del cartel de su propia casa.',
        'El impresor declara que Elba le pagó por adelantado. El juez suspende la venta de la calle, pero necesita las matrículas para resolver a quién pertenece.',
        'El cantero deja libre una pared para que los vecinos escriban sus nombres. Al amanecer tiene también números de portal, un menú del día y dos ofertas de piano.'
      ]
    },
    {
      id:18, title:'La puja del señor Sardina',
      hook:'Os hacen falta cuarenta y tres matrículas de barco y solo tenéis dinero para una. Por suerte, la subasta admite reclamaciones de propietarios. Incluso si el propietario es un gato.',
      open:'Para demostrar que las casas del Dedal siguen siendo de sus vecinos hay que recuperar sus placas navales antes de que las fundan. El registro de la lonja reconoce un único testigo de la carga. El señor Sardina duerme sobre un saco de arenques.',
      beats:[
        ['Un testigo con bigotes','Buscad en el collar la chapita de embarque y cotejad su número con los permisos de cubierta.','El gato figura como patrón de una gabarra. Los estibadores lo inscribieron para ridiculizar el carísimo examen de navegación. Lo aprobó a la primera.','Collar|Chapa|Permiso|Gabarra|Examen'],
        ['El peso de un nombre','Colocad el modelo de una matrícula en la balanza de la lonja y señalad en el catálogo el lote que le corresponde.','A la vista hay cuarenta y tres placas. Según la balanza, solo una es de bronce. Ya han encendido el horno del patio.','Modelo|Balanza|Catálogo|Placas|Horno'],
        ['Una denuncia de pescado','Enlazad el sello de la gabarra con la huella de su patrón en la entrega del metal.','La lonja concede al gato un turno para reclamar la carga. Sardina aprovecha su turno para lamerse el culo. La puja queda en suspenso.','Sello|Gabarra|Huella|Entrega|Puja'],
        ['La matrícula viuda','Comparad el brillo de los bordes a contraluz con las vetas que dejan las piezas en el paño de pulir.','La auténtica lleva una media luna roída. Es la matrícula de Ro. Las otras son réplicas de yeso pintado.','Bordes|Vetas|Paño|Luna|Yeso'],
        ['El cajón de las especias','Seguid el polvo de yeso del tapiz hasta los cajoncillos que la subastadora acaba de mover.','En el cajón del comino aparece una hoja de envío. La partida de bronce salió de la lonja disfrazada de pesas de mercado.','Polvo|Tapiz|Comino|Envío|Pesas'],
        ['Treinta kilos de aire','Contrastad las pesas en la mesa del afinador con el repique que se oye en el patio.','Las pesas huecas tintinean al rodar. Antes de que entren en el horno, los mozos separan las que llevan placas enrolladas dentro.','Afinador|Repique|Patio|Pesas|Placas'],
        ['El vecindario en fila','Juntad los dibujos de los dinteles con las siluetas de las chapas recuperadas y comprobadas por el escribano.','Cuarenta y dos en la mesa y la de Ro en el bolsillo. El escribano devuelve las cuarenta y tres matrículas a sus dueños.','Dinteles|Siluetas|Mesa|Bolsillo|Escribano'],
        ['El falso fondo','Unid el fondo de cartón de una pesa con la mitad de un resguardo encontrado en el lote.','El papel es un porte de la salina. Un topógrafo cobró por medir la corriente antes del temporal. En lugar de firma dibujó el puente colgante.','Cartón|Resguardo|Salina|Corriente|Puente']
      ],
      dilemma:['Premiar a Sardina con la comisión','Pagar la defensa del barrio'],
      endings:[
        'El patrón recibe una renta vitalicia en arenques. En la primera factura aparece una espina clavada a modo de recibí.',
        'La comisión paga a una abogada recién licenciada. Su primera victoria consiste en conseguir que la lonja reconozca al gato como cliente.',
        'La lonja divide el premio en dos sobres. Al ver el pescado, el gato entrega a la abogada el que contiene dinero. Se entienden de maravilla.'
      ]
    },
    {
      id:19, title:'El hombre que pesaba un río',
      hook:'Un topógrafo lleva tres noches viviendo en mitad de un puente. Ha cobrado por medir el río y ahora lo acusa de haber adelgazado.',
      open:'Antes de la riada, la salina encargó unas mediciones al viejo Damián. Desde entonces se niega a abandonar el puente. El último mensajero que volvió de allí traía un zapato de menos y una carta para una mujer que vive debajo.',
      beats:[
        ['Calzado de ida y vuelta','Localizad el tacón entre las tablas y reconoced su dibujo en las huellas de barro de la orilla.','El zapato cuelga de un hilo de pesca. Damián lo usó para enviar la comida de su esposa, Berta, a la plataforma inferior.','Tacón|Tablas|Huellas|Hilo|Zapato'],
        ['La señora del puente','Seguid el hilo desde la cesta de Damián mientras hacéis visible con un espejo la escalera de Berta.','La escalera se interrumpe en el aire. Berta lleva horas atrapada en un saliente. Su cesta vuelve con un agujero y una nota. «Deja de echarme sopa».','Cesta|Espejo|Escalera|Saliente|Nota'],
        ['La costura del barranco','Alinead las viejas argollas del transbordador con la cesta que espera en la estación de abajo.','La cesta de pasajeros llega al saliente. Berta sube con un remo en cada brazo y una madeja de pelo de cabra.','Argollas|Cesta|Estación|Saliente|Remos'],
        ['Un aforo a dos voces','Usad los nudos de la madeja para reconstruir las distancias entre las señales que pintaron en ambos remos.','El río lleva menos agua bajo el puente de la que debería. La diferencia se pierde entre el molino y la costa.','Nudos|Madeja|Señales|Remos|Molino'],
        ['El bolsillo del río','Comparad las hojas que flotan junto al molino con las que quedan pegadas a la pared del barranco.','Encontráis ramas secas dentro de una boca de piedra. Hay un cauce antiguo a espaldas de la montaña y algo lo está taponando.','Hojas|Molino|Pared|Ramas|Boca'],
        ['El testamento de la cuerda','Haced un calco por ambas caras de la tabla donde Damián enrolla las sondas.','Aparecen dos informes. En el enviado a la ciudad alguien raspó la advertencia «La avenida descargará de costado contra el Dedal».','Calco|Tabla|Sondas|Informes|Raspadura'],
        ['La tinta de Berta','Comparad la filigrana del informe intacto con la factura de la salina guardada en el forro de la carta.','Elba recibió el aviso y contestó en el mismo pliego. «El viejo desagüe está seco. Allí no cabe un río». Berta había reservado el original para el juez.','Filigrana|Factura|Forro|Pliego|Respuesta'],
        ['Los tres agujeros','Proyectad en la pared el perfil de las cumbres y buscad las entradas que se iluminan al mismo tiempo.','Tres manchas de sol se mueven sobre una corriente subterránea. Berta os presta su piragua. Al despedirse, abraza a Damián y le entrega el zapato lleno de sopa.','Cumbres|Pared|Entradas|Sol|Piragua']
      ],
      dilemma:['Publicar el pronóstico de Damián','Guardar la carta para la vista'],
      endings:[
        'El puerto difunde la advertencia y aparta las embarcaciones del costado expuesto. Por primera vez la firma de Berta aparece al lado de la de su marido.',
        'La carta queda en depósito judicial. Berta se lleva a Damián a casa con una condición. En la mesa no se habla de caudales.',
        'El matrimonio dicta un aviso al puerto sin citar la carta. Nadie se atreve a interrumpirlos. Berta aún lleva el segundo remo.'
      ]
    },
    {
      id:20, title:'El cuarto de baño del océano',
      hook:'En la gruta donde confluyen las aguas hay tres pozos de luz, una bañera con patas y un tapón que pesa más que el Ayuntamiento.',
      open:'Mientras el Dedal siga expuesto a la corriente lateral nadie podrá liberar sus casas. Los topógrafos os envían a una cueva bajo las salinas para averiguar quién cegó el desagüe que protegía la ciudad.',
      beats:[
        ['Un baño con vistas','Emparejad los círculos de luz de la bóveda con las marcas de cal que rodean una bañera varada.','Una bañera de hierro se desliza por carriles bajo cada abertura. Dentro hay un salvavidas con el nombre de la directora de las salinas.','Bóveda|Cal|Bañera|Carriles|Salvavidas'],
        ['El mensaje del jabón','Leed las estrías de la jabonera con las letras en relieve que muestra la cara inferior del asiento.','«Mamá, no cierres aquí». La inscripción lleva la firma de Iria. A vuestra espalda, Elba baja por la escalera y llama a su hija.','Jabonera|Letras|Asiento|Firma|Escalera'],
        ['La bañera de las Llor','Restituid la posición de las patas y localizad por dónde corría la rueda que falta.','Elba e Iria medían juntas el fondo en este trasto. Se distanciaron cuando Elba decidió convertir el antiguo brazo de mar en salinas.','Patas|Rueda|Fondo|Brazo|Salinas'],
        ['Un tapón de porcelana','Recomponed la sección de la gruta con los azulejos de la bañera y las cotas grabadas en la roca.','El dique nuevo cierra la salida al llano. Cuando sube la marea del río, todo el empuje se concentra contra la guía del Dedal.','Gruta|Azulejos|Cotas|Dique|Guía'],
        ['El contrato de recompra','Unid el talón de la venta anticipada con la hoja empapada que Elba saca de la chaqueta.','Elba pensaba comprar la calle a precio de derribo y pagar el traslado de los vecinos con la primera cosecha de sal. «¿Y si quería quedarme?», pregunta Iria.','Talón|Venta|Hoja|Traslado|Sal'],
        ['Las pisadas en el techo','Rastread con luz rasante las huellas de aves sobre una losa desprendida y buscad su continuación en la bóveda.','Las losas son placas de barro cocido colocadas del revés. En el dorso llevan el sello de los antiguos cultivadores de marisma.','Luz|Huellas|Losa|Barro|Sello'],
        ['El plano sin calles','Deslizad la bañera bajo los haces de luz y encajad los tres reflejos del esmalte sobre el techo.','Surge un mapa de canales cubierto de dibujos de plantas. Uno bordea la salina y termina en una cuenca que todos daban por seca.','Bañera|Haces|Esmalte|Mapa|Cuenca'],
        ['La herencia de los juncos','Frotad sobre papel el emblema del último canal y buscad el mismo motivo en los objetos de la expedición.','Coincide con el colgante de Iria. Elba lo abre por la bisagra oculta. Dentro guarda una semilla y el resguardo de un depósito a nombre de Teo.','Papel|Emblema|Colgante|Bisagra|Semilla']
      ],
      dilemma:['Pedir a Elba que declare hoy','Exigir que entregue sus planos'],
      endings:[
        'Elba graba su declaración en la cueva. Se oye también a Iria decirle «Esa parte cuéntala otra vez, mamá, que al final has bajado mucho la voz».',
        'Elba abre la caja de la compañía y entrega los originales a la cooperativa. Iria reserva la bañera para la exposición de pruebas.',
        'Madre e hija firman por separado un inventario de lo encontrado. Coinciden hasta en la descripción de la bañera. «De dos plazas, si se llevan bien».'
      ]
    },
    {
      id:21, title:'El niño que heredó un charco',
      hook:'Teo acaba de heredar una finca en la que solo se puede entrar con los pies mojados. Según el inventario, incluye doce patos. Falta uno.',
      open:'Un mapa de la gruta señala un canal capaz de desviar la crecida. Para leerlo necesitáis identificar sus plantas. Teo os acompaña al semillero con el resguardo de su herencia y una condición. Él se queda con los patos.',
      beats:[
        ['Un recibo con raíz','Comparad el grano del colgante de Iria con las improntas en cera de los cajones del semillero.','El cajón de la salicornia contiene una escritura. La madre de Elba dejó a su primer bisnieto el uso de una laguna de cría.','Grano|Cera|Cajón|Salicornia|Escritura'],
        ['El pato desertor','Contad las aves marcadas en la escritura y seguid las pisadas húmedas que salen de la última caja.','El duodécimo pato está vivo. Llega nadando por debajo de un armario desde una finca que figura como desierto desde hace treinta años.','Aves|Caja|Pisadas|Armario|Pato'],
        ['Una lengua de cristal','Alinead las láminas del herbario con el perfil de las hojas grabadas en el plano de la gruta.','Cada especie delimita una franja de salinidad. La lengua de cristal que atraviesa el dibujo es un canal de agua salobre.','Láminas|Hojas|Plano|Franja|Canal'],
        ['Mudanza de caracoles','Emparejad las conchas del lodo de las patas con las de los frascos fechados por la bisabuela.','Uno de los frascos conserva un croquis de las huertas. La laguna se alimenta por una galería que pasa bajo las eras de secado.','Conchas|Lodo|Frascos|Huertas|Galería'],
        ['Once patos quietos','Buscad la sombra de las once figuras de cobre sobre la maqueta y reconoced los tramos enterrados.','Esos patos son tiradores de pequeñas esclusas. Falta el de la laguna. El pato de verdad asiste a la investigación con muestras de desprecio.','Sombra|Figuras|Maqueta|Tiradores|Laguna'],
        ['El huevo de latón','Haced encajar los perfiles de dos cascarones del archivo y buscad dónde apoya su pie aplanado.','El huevo se convierte en el tirador perdido. Teo abre la laguna de juguete. El agua rodea las salinas sin arrastrar las casas.','Perfiles|Cascarones|Pie|Tirador|Agua'],
        ['La cláusula de los pies mojados','Unid el borde festoneado de la escritura con el del reglamento para visitantes que cuelga en la entrada.','Cualquier vecino puede pedir la apertura del cauce si la laguna aún recibe aves. Uma fotografía al testigo mientras roba un rábano.','Borde|Escritura|Reglamento|Aves|Rábano'],
        ['El nido en la costra','Comparad la fotografía con las señales pintadas por los arrieros en las cajas de semillas.','En el ala del pato hay un manchón de tinte violeta. La caravana de la tarde cruza la cuenca por donde tendrá que pasar el agua.','Fotografía|Cajas|Ala|Tinte|Caravana']
      ],
      dilemma:['Encargar la laguna a la escuela','Confiarla a las familias salineras'],
      endings:[
        'La escuela acepta cuidar la laguna. Teo consigue que la primera excursión figure como inspección oficial y que el bocadillo sea obligatorio.',
        'Las salineras se ofrecen a contar cada nidada. Por primera vez podrán demostrar en qué meses hace falta dejar descansar el llano.',
        'Los niños se turnarán con las familias en el observatorio de aves. La primera anotación de Teo dice «Un pato, de momento. Come como doce».'
      ]
    },
    {
      id:22, title:'Los camellos no saben leer mapas',
      hook:'Dos caravanas se acercan por la sal. Una trae el sueldo de todo un pueblo. La otra es un espejismo. Los dos guías insisten en cobrar.',
      open:'Hay que despejar el antiguo cauce antes de abrirlo al mar. Entre la calima avanzan los últimos arrieros de la salina. Los espera una multitud que lleva tres meses trabajando a crédito.',
      beats:[
        ['Una raya violeta','Comprobad qué estacas conservan el tinte de las alforjas y buscad en el horizonte la misma franja de color.','Las dos hileras de camellos llevan sacos violetas. En una de ellas el guía camina descalzo boca abajo por el cielo.','Estacas|Tinte|Alforjas|Franja|Guía'],
        ['Dos hombres y un sombrero','Seguid con el catalejo el saludo del hombre invertido y recoged la voz que llega por la acequia.','Hay dos guías de carne y hueso. Uno está en el llano y el otro, bajo vuestros pies. «Sacadme antes de que me coma la paga».','Catalejo|Saludo|Acequia|Voz|Paga'],
        ['La mula de madera','Desplegad el viejo trineo de los salineros y localizad por los ecos el brocal que cubre la costra.','El equipo de la salina saca a Nico del hundimiento. Sale abrazado a una rueda de queso más grande que él.','Trineo|Ecos|Brocal|Costra|Queso'],
        ['La nómina se derrite','Cotejad las marcas de las cortezas con los vales extendidos en la tienda de la compañía.','Elba pagaba en vales. Nico cambió la última entrega por comida al enterarse de que la tienda iba a cerrar. El dinero de verdad va en la otra recua.','Cortezas|Vales|Tienda|Comida|Recua'],
        ['A la sombra del dromedario','Trazad el avance real de los animales con sus sombras y descontad del recorrido los charcos que duplican las patas.','Van hacia un paso cortado. Al ver el toldo del horno de Ro desplegado sobre el balcón, la guía desvía la recua a la calzada.','Sombras|Charcos|Paso|Toldo|Calzada'],
        ['El impuesto de las moscas','Localizad el saco rodeado de insectos y casad sus sellos con las etiquetas del libro de portes.','Es miel de contrabando. Las monedas viajan en un doble fondo del libro. La guía se llama Berta y está muy orgullosa de su sistema.','Saco|Insectos|Sellos|Miel|Libro'],
        ['La cuenta de las manos','Reunid los jornales grabados en tablillas con los nombres bordados en las mangas de faena.','Se reparte el salario atrasado. Los arrieros retiran hasta el último animal. Con el suelo despejado se ven las antiguas compuertas bajo la sal.','Jornales|Tablillas|Nombres|Mangas|Compuertas'],
        ['Una entrada para la riada','Completad con el papel de los envoltorios el cartel que cubre la caseta de peaje.','Hay sesión extraordinaria en el teatro romano. El consejo votará el destino del cauce al ponerse el sol. Al Dedal le han asignado cuarenta y tres asientos bajo el agua.','Papel|Cartel|Peaje|Teatro|Asientos']
      ],
      dilemma:['Ceder la miel a las familias','Venderla para el viaje de vuelta'],
      endings:[
        'Nico corta el queso y Berta sirve la miel. Cuando llega el inspector de aduanas lo único que queda por declarar es que estaba buenísima.',
        'Una confitera compra la miel y contrata a los arrieros. La próxima caravana llevará almendras y por primera vez volverá con todos los sueldos pagados.',
        'La mitad se reparte en la mesa y la otra se subasta. Un camello se come el acta. La aduana acepta una copia con marcas de dientes.'
      ]
    },
    {
      id:23, title:'Derecho a voz y a trombón',
      hook:'El consejo votará al anochecer. Han reservado el mejor palco para los vecinos del Dedal. Todos los asientos están bajo el agua.',
      open:'La ciudad necesita permiso para reabrir el cauce y soltar las casas del Dedal. El reglamento exige votar desde la propia calle. Aprovechando la bajamar, los representantes del barrio han vuelto en tren al desván de la escuela. Arriba, en el teatro, ya se está pasando lista.',
      beats:[
        ['La última fila','Buscad bajo las gradas los nombres de las calles y seguid el tubo que asoma por la pared de la escuela.','El teatro se construyó sobre un sistema de altavoces de bronce. Cada barrio tenía un palco acústico, incluso durante las inundaciones.','Gradas|Nombres|Tubo|Escuela|Palco'],
        ['Una voz de ultratumba','Ajustad la embocadura del palco a las juntas de la tubería y anotad qué se oye cuando Ro pide la palabra.','Una voz de hombre responde «El Dedal renuncia a votar». La misma frase sale otra vez, con el mismo estornudo.','Embocadura|Juntas|Tubería|Voz|Estornudo'],
        ['Un orador de cera','Seguid el surco del sonido en el graderío y cotejad las vueltas de una veleta con la repetición del estornudo.','El viento mueve un cilindro de fonógrafo conectado al palco. Bajo la tapa hay una factura del funcionario que dio el barrio por vacío.','Surco|Graderío|Veleta|Cilindro|Factura'],
        ['El estornudo original','Comparad la frase del cilindro con el acta de la anterior sesión conservada en la taquilla.','El acta completa dice «El Dedal renuncia a votar el color de las cortinas». El consejo anula la renuncia. La taquillera recupera el cilindro como prueba.','Frase|Acta|Taquilla|Cortinas|Prueba'],
        ['La coral de los desagües','Haced viajar un tarareo entre balcones y tubos para localizar los ramales obstruidos por nidos viejos.','Los tramoyistas conectan los tubos libres. Se oyen las cuarenta y tres casas. Una señora pregunta si también se oyó lo de las cortinas.','Tarareo|Balcones|Tubos|Nidos|Casas'],
        ['La maqueta se moja','Combinad el modelo del semillero con las últimas mediciones del puente e imitad la subida de la marea.','La corriente se reparte entre la laguna y el canal antiguo. Un solo edificio quedará en el paso de la crecida. El almacén particular de Elba.','Modelo|Mediciones|Marea|Laguna|Almacén'],
        ['La dueña del almacén','Reunid las firmas del permiso de paso con el sello de la puerta de carga y los linderos grabados en la escritura.','Elba firma la cesión. «Mi madre ya me dijo que allí no pusiera nada que no supiera nadar». Los mozos empiezan a sacar las herramientas.','Firmas|Sello|Puerta|Linderos|Cesión'],
        ['La votación de los paraguas','Contrastad las voces que llegan del Dedal con los paraguas abiertos en el graderío para registrar cada voto.','Se aprueba la apertura. Al plegar el último paraguas queda al descubierto el plano de una plaza circular. El alcalde pide que traigan al niño que tiene el huevo.','Voces|Paraguas|Votos|Plano|Plaza']
      ],
      dilemma:['Hacer que Elba lea el acuerdo','Pasar el micrófono a Iria'],
      endings:[
        'Elba lee hasta la cláusula que la obliga a costear la reparación del carril. El aplauso llega desde la escuela con un pequeño retraso.',
        'Iria pronuncia uno a uno los nombres de quienes sujetaron la plataforma durante el temporal. En el teatro se levanta hasta el apuntador.',
        'Ro se apodera del micrófono. «¿Quién ha pedido cuarenta y tres barras y ha olvidado indicar a qué altura las quiere mañana?»'
      ]
    },
    {
      id:24, title:'Una calle para volver andando',
      hook:'La suerte de Sirga depende de un juego infantil tallado en una plaza. Para ganar hay que dejar que el mar se lleve la pieza más cara.',
      open:'Llega la marea viva. El carril del Dedal ya está reparado y el almacén, vacío. Para que las casas vuelvan a flotar tenéis que devolverle al mar su antiguo camino antes de retirar la cuña de Iria.',
      beats:[
        ['Palmas de colores','Haced corresponder las manos de mosaico de la plaza con las palmas de cobre de las antiguas compuertas.','Cada mano gobierna un tramo de canal. En el centro del tablero hay una enorme pieza de vidrio con una hendidura en forma de huevo.','Mosaico|Palmas|Canal|Vidrio|Hendidura'],
        ['Una partida amañada','Probad el tirador de latón en el molde del centro y buscad a través de la pieza la mano que falta en el borde.','En el vidrio aparece una casa que se hunde cada vez que las demás suben. En el dintel lleva grabado el apellido de Iria.','Latón|Molde|Vidrio|Casa|Apellido'],
        ['El apellido viajero','Enfrentad la escena del vidrio con el registro familiar de embarcaciones y las huellas de las quillas en el llano.','La primera casa de los Llor era una barcaza. El almacén se construyó encima. El edificio más caro del puerto tiene un casco bajo el suelo.','Escena|Registro|Quillas|Barcaza|Casco'],
        ['El truco de la bisabuela','Comparad la maqueta de los patos con los surcos que salen de la pieza central del tablero.','La casa sumergida es un contrapeso. Sus depósitos admiten agua y el descenso de la barcaza levanta las puertas de la marisma.','Maqueta|Surcos|Pieza|Depósitos|Puertas'],
        ['Lo único que quiso salvar','Buscad en el suelo del almacén las marcas de una cuna que coinciden con la talla de las manos más pequeñas.','Elba recupera una tabla con las estaturas de su hija. «Aquí dejaste de dejarme medirte». Iria añade a lápiz la altura de Teo. Salen juntas del almacén.','Cuna|Manos|Tabla|Lápiz|Altura'],
        ['La jugada más cara','Repartid el agua en la maqueta y transmitid a los operarios la posición de las compuertas que veis abrirse desde cada altura.','El almacén baja hasta que la veleta besa el agua. La laguna se llena. El pato del semillero adelanta a la primera lancha de inspección.','Agua|Maqueta|Compuertas|Veleta|Laguna'],
        ['La cuña','Confrontad las dos lecturas del medidor del muelle con los testigos de tensión que Iria pintó en la guía.','Las marcas vuelven a coincidir. Iria retira la piedra. La calle asciende despacio, con una hilera de sábanas grises que Ro jura que eran blancas.','Medidor|Testigos|Guía|Piedra|Sábanas'],
        ['La última entrega','Tended el cable de reparto a la nueva altura y casad el resguardo de Teo con la dirección escrita bajo el banco de la barca.','La barca atraca en la puerta del horno. Teo baja de un salto y cruza la calle en zapatillas. En la mano lleva una moneda. «Abuela, el ratón te debe once días de alquiler».','Cable|Resguardo|Banco|Horno|Moneda']
      ],
      dilemma:['Devolver la barca a la panadería','Convertirla en el primer autobús del canal'],
      endings:[
        'Un año después, del horno salen cuarenta y cuatro barras. La última es para Elba, que vive con su hija y hace el reparto a pie. El letrero de la barca dice «Hoy también hemos llegado».',
        'La barca estrena una parada frente a cada casa. Ro viaja gratis de por vida. El primer billete lo paga Teo con la moneda del ratón y lo guarda entre las dos páginas del mapa donde antes había un desierto.',
        'A las seis la barca lleva pan y a las ocho lleva niños. Durante la primera semana desaparecen siete barras en el cambio de turno. Ro abre una investigación. Solo acepta detectives que trabajen en pareja.'
      ]
    }
  ]
};
