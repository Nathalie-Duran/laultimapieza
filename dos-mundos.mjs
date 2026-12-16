// La novia de Valdemar. The score sheets, other role and future evidence never
// travel to a player. A private room carries only checkpoints, not the script.
import {ApiError} from './auth-provider.mjs';

const image=name=>name.startsWith('/')?name:'/mansion-'+name+'.webp';
const side=(art,from,to,item,clue,task,device,answer,hint,extra={})=>({
  art:image(art),from,to,item,clue,task,device:{...device,count:answer.length},answer,hint,...extra
});
const scene=(title,brief,fx,A,B,result)=>({title,brief,fx,A,B,result});
const order=(...options)=>({type:'orden',options});
const dial=(labels,options=['0','1','2','3','4','5','6','7','8','9'])=>({type:'diales',labels,options});
const route=(start,size=5)=>({type:'ruta',size,start});
const stars=(...options)=>({type:'cielo',options});
const piano={type:'piano',options:['Do','Re','Mi','Fa','Sol','La','Si']};
const signal=(...options)=>({type:'pulso',options});
const discs=(labels,options=['N','NE','E','SE','S','SO','O','NO'])=>({type:'discos',labels,options});
const mass=weights=>({type:'peso',weights,options:weights.map(n=>n+' g')});
const wedding='/novia-valdemar.jpg';

export const prologo=[
  scene('Una llamada a cobro revertido',
    'Faltan tres minutos para el directo. En el plató se enciende una extensión que nadie ha conectado. En la finca, un teléfono suena bajo una sábana. Si la centralita no recibe las dos señales, la llamada se corta.',
    'verja',
    side('room-1',['Pilar de piedra',10,57],['Puerta encendida',61,59],'Clavija de latón',
      'El piloto de la finca repite tres grupos. Cada destello vale una unidad. Lee los grupos de izquierda a derecha a quien está en la finca.',
      'Devuelve la llamada con golpes cortos y largos. Pide la tira que ha salido en la finca.',
      signal('Corto','Largo'),[1,0,0,1,0],'Cada raya larga pide un golpe largo. Cada punto, uno corto.',{flash:[2,4,1]}),
    side('ruin-1',['Pilar derecho',92,54],['Portero de la verja',20,60],'Fusible de porcelana',
      'La impresora de la centralita escupe la llamada que tiene que repetir el plató. Lee una raya como un golpe largo y un punto como uno corto.',
      'Ajusta los tres canales según los grupos de luces del plató.',
      dial(['Línea I','Línea II','Línea III'],['1','2','3','4']),[1,3,0],'Pide cuántas veces parpadea cada grupo, en orden.',{strip:['━','•','•','━','•']}),
    '«Soy Vera. No colguéis». Se oye cómo alguien aparta una silla. «En el sobre de la foto hay algo que no salió en los periódicos».'),
  scene('El hilo de la novia',
    'Hay miles de copias de esta foto. La mujer al teléfono asegura que solo ella y el pianista saben qué pasó un segundo antes. «Mirad mi muñeca. Era nuestra manera de pedir un bis».',
    'mesa',
    side(wedding,['Extremo del velo',82,32],['Muñeca de Vera',76,72],'Lupa de montaje',
      'En el hilo aparecen cinco nudos. Cada uno señala la posición de una tecla blanca contando desde Do, que es la primera. Dicta las posiciones a la finca.',
      'Ordena las fotos de la ráfaga. Desde la finca pueden leerte el dorso del contacto.',
      order('Velo','Risa','Nudo','Silencio'),[2,1,0,3],'Haz caso al orden temporal del dorso. El último gesto es el que aparece en el periódico.',{strip:['3','5','3','2','1'],negative:true}),
    side('ruin-4',['Cajita del escritorio',79,69],['Copias sobre la mesa',50,77],'Pinzas de fotografía',
      'En el reverso, Tomás escribió «Se ató el nudo y se echó a reír. Una ráfaga le levantó el velo. Después pidió silencio». Cuéntaselo al plató.',
      'Interpreta el bis con las posiciones del hilo. Do es la primera tecla blanca.',
      piano,[2,4,2,1,0],'Numera solo las teclas blancas de izquierda a derecha. La misma tecla puede sonar dos veces.'),
    'Sin que se lo preguntéis, la mujer canta el bis exacto. «Tomás me lo dedicó cuando me vio llorar. Ahora le van a hacer cargar con mi muerte».'),
  scene('El sobre sin abrir',
    'El presentador ya tiene su primera frase. «Esta noche pondremos nombre al asesino de Vera». Ella os pide que comprobéis si la cinta del programa corresponde a la toma del muelle que se filmó desde el jardín.',
    'mesa',
    side('cabina-A',['Bobina izquierda',16,53],['Lámpara verde',67,41],'Cola de película',
      'En el margen hay una flecha hacia arriba. Lee esta tira de abajo arriba para dar a la finca el orden de los dibujos.',
      'Encuentra la única caja que cumple ambas condiciones y marca sus tres cifras. La cámara del jardín usaba un sello circular. Solo la emulsión original lleva muesca doble.',
      dial(['Centena','Decena','Unidad']),[4,1,7],'Descarta en la lista de tu pareja las cajas sin círculo o sin emulsión original.',{strip:['Sol','Llave','Luna','Anillo'],vertical:true}),
    side('cabina-B',['Cajón izquierdo',13,82],['Rebobinador',15,48],'Plantilla de cartón',
      '417, círculo y dos muescas. 174, círculo y una. 471, triángulo y dos. Lee las tres al plató.',
      'Reconstruye el sello de la bobina en el sentido de la flecha que solo ve el plató.',
      order('Anillo','Sol','Luna','Llave'),[0,2,3,1],'La película se enhebra desde el extremo que la otra pantalla ve abajo.'),
    'En la caja 417 hay una factura de hoy. Alguien pagó por quitar nueve segundos del montaje de emisión. La firma de autorización es la del novio.')
];

const ACT1=[
  scene('Una silla de más',
    'El sábado 12 de junio de 1999, Vera se casó con León en una isla. Él asegura que Tomás se la llevó en el último ferry, a las 23.50. Hoy trabajáis en la reconstrucción televisada de aquella noche. Una voz entra por la línea privada. «Soy Vera. Si enseñáis el espejo, León sabrá dónde encontrarme». En el plató han puesto una silla que no figura en las fotos.',
    'umbral',
    side('vestibulo-cojin',['Cojín bordado',76,67],['Cajón de los invitados',65,31],'Tarjeta de sitio',
      'En la tarjeta de mesa hay seis muescas. La azafata señalaba una butaca por cada muesca, sin contar el pasillo. El plano de la finca empieza en A1. Guíala con las flechas.',
      'Sienta a los cuatro invitados de izquierda a derecha según el plano original. El asiento de Vera queda en el extremo izquierdo.',
      order('León','Operadora','Vera','Tomás'),[2,3,0,1],'Sitúa primero a Vera. Solo Tomás puede ocupar la silla entre ella y León.',{strip:['→','↓','↓','→','↑','→']}),
    side('vestibulo-B',['Plato de la consola',83,83],['Marco de madera',64,35],'Calco a carboncillo',
      'El plano dice «La operadora, en el extremo opuesto a Vera. Tomás entre los novios. León pegado a la operadora». Dicta la distribución al plató.',
      'Recorre la fila de mesas desde A1 siguiendo las marcas que ha encontrado tu pareja.',
      route(0),[0,1,6,11,12,7,8],'Empieza arriba a la izquierda. Cada flecha desplaza una sola casilla.'),
    'La silla extra lleva un cable oculto. La operadora, Lola, grababa con una cámara diminuta prendida en su chaqueta. El plató ha reproducido hasta el agujero del objetivo.'),
  scene('Tocadla otra vez',
    'Tomás ha venido a defenderse. No quiere sentarse bajo los focos. Apoya dos dedos en la mesa y os pregunta si sabéis tocar la segunda parte del bis de la novia. En la finca todavía se conserva el piano.',
    'salon',
    side('salon-con-elias',['Álbum de Tomás',43,78],['Reloj de caja',48,28],'Hoja de ensayo',
      'Cada nota de la respuesta abre una pestaña del piano original. Fa es el centro. Sus vecinas son Mi a la izquierda y Sol a la derecha. Lee a la finca el movimiento que parte de Fa, sin tocar la salida.',
      'Repite la frase de Tomás. En la finca queda una indicación sobre cómo tocar el bis.',
      piano,[0,3,1,2,4],'La frase está anotada en la finca. En un espejo, la última nota pasa a ser la primera.',{strip:['→','→','←','←','←','→']}),
    side('ruin-2',['Sillón de la ventana',76,66],['Atril roto',46,59],'Tiza de afinador',
      'En la madera asoma la frase de Tomás. El bis se toca del final al principio. Lee esta anotación al plató.',
      'Parte de Fa sin pulsarlo y sigue las indicaciones del ensayo. Cada movimiento equivale a una tecla blanca.',
      piano,[4,5,4,3,2,3],'Desplázate a partir de la última tecla que tocaste, sin volver al centro.',{strip:['Sol','Mi','Re','Fa','Do']}),
    'Tomás os deja acercaros. «León dice que me vio arrastrarla al ferry. Me vio cargar algo, sí. Un baúl de partituras. Vera metió dentro un vestido para que él me siguiera a mí».'),
  scene('Lo que pesaba el vestido',
    'En el plano de rodaje, la caja del pianista hace de contrapeso en el viejo pozo del patio. Tomás se interrumpe al ver la foto. «La mía llevaba mis iniciales. Esa lleva las de Lola».',
    'pozo',
    side('room-3',['Leñera',29,57],['Torno del pozo',66,47],'Gancho de la báscula',
      'La polea de la finca tiene tres marcas. El primer tope vale la mitad de ocho. El segundo es uno menos que el primero. El tercero suma los dos anteriores.',
      'Equilibra la caja vacía con tres pesas. Pregunta por la tara escrita en el patio original.',
      mass([1,4,9,15,28]),[1,2,3],'Resta el peso del vestido del peso bruto. Elige exactamente tres piezas.'),
    side('ruin-3',['Rueda del cobertizo',83,58],['Pretil de piedra',47,57],'Manivela suelta',
      'La balanza del plató usa una maqueta a escala. Peso total de la maqueta, 41 g. Vestido, 13 g. Dicta ambos valores.',
      'Sube el cubo ajustando los tres topes de la polea. Pide las relaciones a la otra pantalla.',
      dial(['Fondo','Agua','Brocal']),[4,3,7],'Los topes se ajustan de abajo arriba. El último es la suma de los dos primeros.'),
    'Del pozo sube una caja de película estanca. Dentro hay una bolsa para cartas y una llave de hotel con el número 14. En el forro alguien ha cosido un trozo de gasa roja.'),
  scene('Fuera de cuadro',
    'Bajo la gasa se esconde una diapositiva. En la copia del plató, Vera parece mirar al mar. En el cristal original mira en sentido contrario. Una de las dos copias está invertida.',
    'mesa',
    side('optica-A',['Cajones bajos',12,71],['Cristal de proyección',29,57],'Filtro carmesí',
      'La luz proyecta cuatro formas sobre la pared, de izquierda a derecha. Alguien ha rotulado «Vista en espejo». Dale la fila a la finca para que recomponga la original.',
      'Orienta los tres espejos de la ampliadora. El negativo de la finca da las direcciones vistas en espejo. Cambia este por oeste y conserva norte y sur.',
      discs(['Foco','Vidrio','Papel']),[7,2,5],'En un espejo vertical, NE se convierte en NO. El norte sigue arriba.',{strip:['Ola','Velo','Copa','Faro'],negative:true}),
    side('optica-B',['Cajón de filtros',35,66],['Marco de la pared',81,45],'Cristal esmerilado',
      'Las flechas vistas a través del negativo señalan NE, O y SE, en ese orden. El plató debe corregir únicamente el reflejo lateral.',
      'Reconstruye la fila original que proyecta el plató. La copia está invertida de izquierda a derecha.',
      order('Ola','Faro','Velo','Copa'),[1,3,2,0],'Empieza por el símbolo del extremo derecho de la proyección.',{negative:true}),
    'No hay mar frente a Vera. Es el reflejo del ferry en una puerta de cristal. Detrás de ella, en el invernadero, Lola sigue filmando después de que suene la sirena.'),
  scene('Las flores de la solapa',
    'El plano termina en una camelia blanca. Lola llevaba una cámara en la solapa, pero la camelia que la tapaba sigue en la finca. Tomás reconoce el truco. «Las flores eran de tela. Las regábamos para saber dónde habían escondido los cables».',
    'riego',
    side('room-6',['Flor blanca',14,68],['Tubería',86,53],'Boquilla fina',
      'La flor destiñe sobre el plano de la finca. Traza el cable desde abajo a la izquierda. Los huecos en la tinta son tramos rectos de una casilla.',
      'Abre las válvulas de los tres tiestos. Necesitas la lectura del manómetro de la finca y su norma de riego.',
      dial(['Rosa','Lirio','Dalia'],['1','2','3','4','5','6']),[2,5,1],'Cada flor tarda un tiempo distinto. El lirio recibe el doble que la rosa.',{strip:['↑','↑','→','↑','→','↓','→','→']}),
    side('ruin-6',['Rueda del agua',15,45],['Maceta al fondo',70,50],'Válvula de retorno',
      'El manómetro marca once litros en total. El lirio bebe el doble que la rosa y la dalia uno menos que la rosa. Lee la receta al plató.',
      'Sigue el cable que ha marcado el agua. Empieza en A5. Toca cada codo y cada casilla intermedia.',
      route(20),[20,15,10,11,6,7,12,13,14],'Pide la secuencia completa a la otra pantalla. No saltes casillas.'),
    'Al tirar del cable, cae del falso techo una foto del banquete. En el auricular, Vera os pide una cosa extraña. «Buscad la luna. Si esa noche hubo dos lunas, aún puedo demostrar que salí de allí por mi pie».')
];

const ACT2=[
  scene('Dos lunas en junio',
    'La tarta de boda tenía una luna de azúcar. Cuando la fotógrafa apagó los focos, en el ventanal aparecieron dos. Tomás señala la segunda con el dedo. «Cuando se encendía esa luz ya no había manera de salir de la isla».',
    'astros',
    side('room-5',['Lámpara de la vitrina',12,57],['Esfera central',55,47],'Visor del planetario',
      'En el techo del decorado hay tres anillos pintados. El exterior apunta al oeste. El medio avanza dos octavos de vuelta en sentido horario desde el exterior. El interior queda justo enfrente del medio.',
      'Traza el perfil del puerto de izquierda a derecha. La finca conserva el orden de los tejados.',
      stars('Torre','Muelle','Faro','Arco','Casa'),[3,1,4,0,2],'El arco abre la línea y el faro la cierra. La casa queda justo antes de la torre.'),
    side('ruin-5',['Patas del mueble',54,72],['Anillos de latón',58,48],'Disco del horizonte',
      'La leyenda empieza en el arco y acaba en el faro. La casa toca la torre por su izquierda. El muelle va justo después del arco. Describe la silueta al plató.',
      'Gira las tres esferas según el techo de la réplica. Cada octavo equivale a una posición de la brújula.',
      discs(['Ext.','Med.','Int.']),[6,0,4],'Sitúa el oeste a la izquierda. Dos marcas en sentido horario desde allí llevan arriba.'),
    'La segunda luna es la luz redonda que se encendía al cerrar el puerto. En la boda pudo confundirse con un reflejo. Necesitáis una referencia horaria que León no pueda discutir.'),
  scene('Entrega en mano',
    'Solo quedan unos metros entre el plató y la finca, levantados a ambos lados de la vieja lavandería. Sus tubos de correo siguen unidos. En un extremo hay una llave. En el otro, una caja con dos cerraduras.',
    'mesa',
    side('correo-habitada',['Bandeja de entrada',89,67],['Boca central',52,48],'Cápsula con la llave',
      'Los tubos están cruzados. La caja de la finca se arma en este orden de origen. Izquierda, centro, derecha, centro, izquierda. En el destino, izquierda y derecha cambian de sitio.',
      'Encamina la cápsula a la finca. Sigue el orden de colores que lee tu pareja, pero salta las dos etiquetas de devolución.',
      order('Azul','Rojo','Verde','Blanco','Ocre','Gris'),[4,0,3,2],'Solo las entradas con la palabra «ida» llevan la llave a la finca. Conserva su orden.'),
    side('correo-abandonada',['Canastilla del suelo',90,72],['Boca izquierda',36,49],'Pasador de cierre',
      'La lista va de arriba abajo. Ocre de ida, gris de vuelta, azul de ida, blanco de ida, rojo de vuelta, verde de ida. Da el orden al plató.',
      'Prepara el receptor. Invierte izquierda y derecha del recorrido del plató. Así podrás devolver la segunda llave.',
      signal('Izq.','Centro','Der.'),[2,1,0,1,2],'El centro sigue en el centro. La salida izquierda se recibe a la derecha.'),
    'Las dos llaves abren el estuche de Lola. Un billete doblado hace de separador en el diario de la cámara. «Nunca tires una toma después de que digan corten. Es cuando dicen la verdad».'),
  scene('El pasajero sin nombre',
    'En el archivo del muelle, la lista de pasajeros lleva una corrección. Junto al nombre de Vera, una mancha de tinta fresca. Si ella subió al ferry, tuvo que pasar por la báscula del embarcadero.',
    'mesa',
    side('archivo-A',['Fichero de pasajeros',18,52],['Libro en el atril',76,59],'Papel secante',
      'La oficina del puerto cerró el manifiesto con un sello de hora. El primer número del sello es la suma de las cifras de 23. El segundo es la mitad de ocho. El tercero es su diferencia positiva.',
      'Ordena los resguardos por hora de salida. En la isla han encontrado el libro del empleado.',
      order('Equipaje','Pasajeros','Cierre','Recuento'),[0,1,3,2],'Primero va la carga. No se cuenta el pasaje hasta que todo el mundo esté a bordo.'),
    side('archivo-B',['Lomo del libro',73,63],['Cajones del puerto',17,58],'Sello de control',
      'El encargado escribió «Primero la carga. Hice el recuento en cuanto subió el pasaje y solo entonces cerré el barco». Cuéntaselo a tu pareja.',
      'Estampa las tres cifras de control según la hoja que se lee en el plató.',
      dial(['Salida','Turno','Resto']),[5,4,1],'Primero suma 2 y 3. Luego divide ocho entre dos. Por último resta el menor del mayor.'),
    'A las 23.50 subieron Tomás y una caja. El supuesto billete de Vera se vendió a la mañana siguiente. Hay otra línea escrita por Lola. «Grabé el sorteo de medianoche en el televisor del bar».'),
  scene('El premio de medianoche',
    'La víspera de las fiestas se sorteaba una barca. Los números salían en directo y el ganador los repetía en orden inverso. En la cinta hay cuatro voces superpuestas. Entre ellas, la de Vera.',
    'mesa',
    side('cabina-A',['Archivador bajo la ventana',51,67],['Grabadora de bobinas',15,49],'Cinta de referencia',
      'El locutor canta «cuatro, nueve, dos, seis». El ganador lo devuelve al revés. En la finca hay que introducir las cifras del ganador, en el orden en que las pronunció.',
      'Monta las cuatro voces en el orden de la primera emisión, antes de que el técnico repitiera el final.',
      order('Vera','Ganador','Locutor','Lola'),[2,1,0,3],'Primero habla quien saca las bolas. Lola es la última.'),
    side('cabina-B',['Caja bajo el tejado',88,55],['Magnetófono',15,51],'Cabezal de lectura',
      'Lola dice «Ya lo tengo» justo después de Vera. Vera interrumpe los aplausos al ganador. El locutor presentó al ganador. En cuanto el ganador terminó su frase, estallaron los aplausos. Dicta la secuencia al plató.',
      'Marca la respuesta del ganador que quedó registrada por tu pareja.',
      dial(['Bola 1','Bola 2','Bola 3','Bola 4']),[6,2,9,4],'El ganador repite desde la última cifra a la primera.'),
    'Vera se ríe en la grabación. «¡Si es el número del coche de tu madre!». Son las 00.04 y Tomás lleva catorce minutos en el mar. Pero una risa en una cinta se puede pegar. Falta verla decirlo.'),
  scene('Equipaje de mano',
    'León os envía un mensaje por el canal de dirección. «Saltad al plano del ferry. El público se está enfriando». En el margen del diario, una vagoneta dibujada a lápiz lleva la palabra ORIGINAL.',
    'tunel',
    side('room-7',['Farol',13,60],['Cambio de agujas',70,64],'Palanca de vía',
      'La cinta con su precinto pesaba 47 gramos. El precinto pesaba cinco. Retira ese peso y da la cifra a la finca para equilibrar la compuerta.',
      'Lleva el vagón desde el carril de la esquina superior derecha hasta el cajón. En la finca conocen los desvíos.',
      route(4),[4,9,8,7,12,17,16,11,10,15],'Pide la lista de giros tal como aparece escrita, de arriba abajo. Cada flecha vale un tramo.'),
    side('ruin-7',['Palanca oxidada',12,66],['Bifurcación',52,70],'Mapa de mantenimiento',
      'Un viajero dibujó la vía desde la posición del maquinista del plató. Dicta las señales tal y como están dibujadas.',
      'Equilibra la puerta de carga con tres piezas. Pregunta por el peso neto de la cinta.',
      mass([3,5,11,18,26,38]),[1,2,4],'No cuentes el precinto. La pesa mayor no cabe en la combinación de tres.',{strip:['↓','←','←','↓','↓','←','↑','←','↓']}),
    'Dentro del vagón está la cinta de Lola. El precinto de 1999 sigue intacto. En la copia que tiene la productora de León solo hay imágenes del muelle. Lola escondió aquí el único original del bar.')
];

const ACT3=[
  scene('Vera al otro lado',
    '«Abridme. Estoy en el pasillo». Es la voz de Vera. Suena a la vez en la finca y en el plató. Si la mujer acaba de llamar desde otro lugar, ¿quién está pidiendo entrar?',
    'tunel',
    side('eco-habitada',['Tubo de pared',91,53],['Arco de piedra',26,48],'Micrófono de contacto',
      'El aparato del plató registra cada golpe y su eco más débil. A la finca le interesan solo los golpes fuertes, las letras mayúsculas. C es corto y L es largo.',
      'Aísla el canal de la voz verdadera. El técnico de la finca ha anotado los intervalos entre las repeticiones del bucle.',
      dial(['Pausa I','Pausa II','Pausa III']),[3,5,4],'Calcula lo que tarda la frase en volver. No marques los tiempos absolutos.',{strip:['C','l','L','c','C','c','C','L','l']}),
    side('eco-abandonada',['Rejilla de pared',91,52],['Escalones de madera',70,58],'Rollo de cable',
      'La voz repite la misma respiración en los segundos 2, 5, 10 y 14. La mesa de sonido del plató necesita las tres diferencias.',
      'Cancela la pista automática repitiendo el patrón de golpes reales. Tu pareja puede distinguirlos de los ecos.',
      signal('Corto','Largo'),[0,1,0,0,1],'Pide las letras grandes del registro, sin las pequeñas.'),
    'Detrás de la puerta no hay nadie. Un altavoz repite una toma de la boda. En el guion de esta noche ya figuraba vuestra reacción, palabra por palabra. Hasta aquí el programa quería que encontrarais la cinta.'),
  scene('Fuera de guion',
    'Vera vuelve a llamar. Tomás le propone improvisar como hacían de jóvenes. Uno de vosotros le dará el ritmo y el otro preparará la respuesta en la línea privada, lejos del control de León.',
    'mesa',
    side('telegrafo-habitada',['Bandeja de papel',50,57],['Pulsador de cobre',26,70],'Lengüeta de contacto',
      'La operadora arranca la pauta del ensayo. La finca debe responder al ritmo que sigue, pero cambiando cada corto por largo y cada largo por corto. El punto es corto.',
      'Toca la respuesta de Tomás. La finca tiene su tablatura y la clave para transportarla.',
      piano,[1,3,5,4,3,1],'Toca una tecla blanca más a la derecha que cada nota escrita. Do se convierte en Re.',{strip:['•','•','━','•','━','━']}),
    side('telegrafo-abandonada',['Bombilla mate',17,45],['Tecla del extremo',86,65],'Puente de cobre',
      'La frase del plató es Do, Mi, Sol, Fa, Mi, Do. Tomás pide subir cada nota una tecla blanca. Léela antes de que él empiece.',
      'Invierte la pauta nueva de la operadora. Un punto suena corto y una raya suena larga.',
      signal('Corto','Largo'),[1,1,0,1,0,0],'Mantén el orden y cambia solo la duración de cada golpe.'),
    'Vera se adelanta una nota y suelta una carcajada. «Otra vez he entrado antes de tiempo, Tomi». El pianista se quita las gafas. «Veintisiete años sin oír cómo me llamabas». Después ella os pide que tapéis el espejo del bar.'),
  scene('El nombre del refugio',
    'La cinta vuelve a correr. Vera cruza el bar sin velo. Su cara y las bolas del sorteo se ven en el mismo plano. El espejo devuelve el nombre de la casa que le dio refugio. Ahora Vera trabaja allí y acoge a otras mujeres.',
    'mesa',
    side('optica-A',['Paño de la bancada',41,77],['Objetivo',28,54],'Máscara de encuadre',
      'Es un espejo de nueve sectores, numerados por filas desde la esquina superior izquierda. Deben taparse los tres sectores de la columna izquierda del reflejo, de arriba abajo. La finca los ve invertidos de izquierda a derecha.',
      'Orienta los tres filtros según los ángulos de la finca. Los motores del plató están desplazados un cuarto de vuelta en sentido horario. Añádelo a cada lectura.',
      discs(['Rojo','Verde','Azul']),[2,5,7],'Cada cuarto de vuelta suma dos posiciones de brújula. Empieza por el norte.',{negative:true}),
    side('optica-B',['Mesa de luz',38,76],['Ventana del fondo',81,42],'Marco opaco',
      'El rojo apunta al norte. El verde al sureste. El azul al suroeste. El plató tendrá que compensar el desplazamiento de sus motores.',
      'Tapa tres sectores en el orden que indique el plató. Invierte solo las columnas del espejo.',
      order('1','2','3','4','5','6','7','8','9'),[2,5,8],'La columna izquierda de la otra pantalla es tu columna derecha.',{negative:true}),
    'Con el rótulo tapado se distingue otro rostro en el espejo. Es León. A las 00.04 estaba de pie detrás de Vera. Cuando dijo que Tomás se la llevó en el ferry, mintió.'),
  scene('El micrófono abierto',
    'Lola dejó una pista en la caja de sonido. «El novio me pidió que borrara nueve segundos. Los dejé en el canal que nadie escucha». En el plató, León levanta la mano y empieza la cuenta atrás.',
    'mesa',
    side('cabina-A',['Lámpara del operador',68,42],['Selector de línea',91,58],'Adaptador estéreo',
      'La cuadrícula de sonido de la finca tiene cinco columnas. Empieza abajo a la derecha. Sigue las agujas del vúmetro de una en una. Pasa las posiciones a la finca.',
      'Ordena las cinco entradas originales del mezclador. El parte de la finca da su posición relativa.',
      order('Piano','Novio','Vera','Mar','Sorteo'),[3,0,4,2,1],'El mar es el primero y León el último. Encaja las demás entradas en el hueco.',{strip:['←','↑','←','←','↑','→','↑','→','→']}),
    side('cabina-B',['Interruptor derecho',87,57],['Pista de cinta',18,54],'Auricular de control',
      'El mar empieza antes que todo. El sorteo entra justo después del piano. Vera habla inmediatamente antes del novio, que cierra la toma. Reconstruid el orden.',
      'Aísla la pista de retorno a partir de E5. Conserva cada avance que veas en el medidor del plató.',
      route(24),[24,23,18,17,16,11,12,7,8,9],'Recorre una casilla por flecha. La ruta acaba en el extremo derecho de la segunda fila.'),
    'Los nueve segundos se oyen con nitidez. «Déjala que se vaya, Lola. Con que me guardes la cara de Tomás subiendo al barco me basta». En la consola de hoy, una orden nueva. «Si encuentran la cinta del bar, quiero el espejo a pantalla completa. Que el público lea el rótulo».'),
  scene('Nueve segundos en directo',
    'El presentador mira a cámara. «Tomás, ¿qué hizo usted con Vera?». Él busca con la mirada el piloto de vuestra mesa. Tenéis dos salidas independientes. Una para el público y otra para el archivo. Decidid qué queréis que se oiga esta noche.',
    'camara',
    side('room-8',['Carcasa del banco',69,84],['Mesa de emisión',12,64],'Selector de programa',
      'La línea de archivo conserva las pruebas por orden de creación. Primero se grabó el muelle. Lola filmó después el bar. La orden del novio se grabó tras la risa de Vera y antes de la factura de montaje de hoy.',
      'Monta la salida pública con las cuatro pistas seguras que te indique la finca. Ni el espejo ni la línea privada pueden ir al aire.',
      order('Vera','Despedida','Espejo','Sorteo','Línea privada','Ferry'),[5,3,0,1],'La partida del ferry abre la emisión. Termina con la despedida de Tomás.'),
    side('ruin-8',['Caja de la mesa',83,75],['Consola del archivo',13,56],'Llave de custodia',
      'El guion de continuidad necesita la salida del barco, las bolas con la hora, la risa de Vera y la despedida del pianista, por ese orden. Que el plató no añada la llamada ni el reflejo.',
      'Guarda el material en el archivo privado de Lola, por orden temporal. Tu pareja conserva las fechas.',
      order('Factura','Orden del novio','Muelle','Bar'),[2,3,1,0],'El documento que se firmó hoy va al final. Las dos primeras tomas son exteriores y después interiores.'),
    'La imagen del bar ocupa la pantalla. En el televisor del fondo cae la última bola. Vera celebra el número con los brazos en alto. A su lado aparece la hora de salida del barco. Tomás ya estaba en el mar.')
];

export const escenas=[...ACT1,...ACT2,...ACT3];
export function inicio(preview=false){
  return {version:3,preview:preview===true,current:1,completed:false,revision:0,items:[],flags:[],missions:[],panels:[],votes:{}};
}
const script=s=>s.preview?prologo:escenas;
const end=s=>s.preview?{
  title:'Los nueve segundos que faltan',
  text:'«No dejéis que emitan el original entero. En el espejo se ve dónde estoy». Vera cuelga. Del otro lado del cristal, León, su marido, señala el piloto encendido. «¿Quién llama por la línea privada?».',
  last:'La luz roja se enciende. Estáis en directo.'
}:{
  title:s.votes.A&&s.votes.B?'El novio pide la palabra':'Un bis para Vera',
  text:s.votes.A&&s.votes.B?
    'Dejáis pasar los nueve segundos de León. El presentador se vuelve hacia él y le acerca el micrófono. Por primera vez en veintisiete años, la pregunta es para el novio. «Entonces, ¿por qué dijo que los vio marcharse juntos?». León se quita los auriculares. El micro de la solapa sigue abierto.':
    'Reserváis los nueve segundos para la investigación. Cuando León intenta intervenir, el presentador se quita el auricular y le deja el sitio a Tomás. «Perdóname», dice el pianista. «Pensé que si no volvías era porque te habíamos fallado». En la línea privada, Vera contesta. «Tocaste lo bastante alto para que nadie me oyera salir».',
  last:'La dirección del refugio nunca sale al aire. Lola, la operadora que os envió el sobre, recoge el original para entregarlo bajo custodia. Al amanecer llega una postal para Tomás. En la foto de la boda, donde antes había un nudo rojo, alguien ha cosido dos. Él vuelve al piano y empieza otra vez.'
};
function spoken(d){
  return d.answer.map((v,i)=>d.device.type==='ruta'?String.fromCharCode(65+v%d.device.size)+(1+Math.floor(v/d.device.size)):
    (d.device.labels?d.device.labels[i]+' ':'')+d.device.options[v]).join(' · ');
}
export function ayuda(s,role,tier){
  const step=script(s)[s.current-1];
  return (role==='solo'?['A','B']:[role]).map(r=>{
    const d=step[r];
    return (role==='solo'?r+' · ':'')+(tier==='solution'?spoken(d):tier==='second'?d.hint:'Recoge «'+d.item+'» en '+d.from[0]+' y úsalo en '+d.to[0]+'. Comparte el hallazgo en voz alta.');
  }).join(' / ');
}
export function vista(s,role){
  const all=script(s),step=all[s.current-1];
  const state={version:3,preview:s.preview,role,current:s.current,total:all.length,revision:s.revision,missions:[],
    history:all.slice(0,s.completed?all.length:s.current-1).map(x=>({title:x.title,result:x.result})),
    stage:null,ending:null};
  if(s.completed)return {...state,ending:end(s)};
  const desks={};
  for(const r of role==='solo'?['A','B']:[role]){
    const {answer,hint,...publicData}=step[r];
    desks[r]={...publicData,...(s.preview?{hint}:{})};
  }
  state.stage={title:step.title,brief:step.brief,fx:step.fx,desks,ready:[...s.panels],
    vote:!s.preview&&s.current===15,parcel:!s.preview&&s.current===7};
  return state;
}
export function jugar(s,role,input){
  const {world,stage,answers}=input;
  if(!['A','B'].includes(world)||role!=='solo'&&role!==world)throw new ApiError(403,'Esa mesa corresponde a tu pareja.');
  if(stage!==s.current||s.completed||s.panels.includes(world))return {changed:false,correct:false,message:'Esa toma ya está registrada.'};
  const tray=answers?.tray;
  if(!Array.isArray(tray)||tray.length>25||!tray.every(v=>Number.isSafeInteger(v)&&v>=0&&v<25))throw new ApiError(400,'Revisa el mando y vuelve a intentarlo.');
  const all=script(s), expected=all[stage-1][world].answer;
  const trialAnswer={world,tray};
  if(tray.length!==expected.length||!expected.every((v,i)=>v===tray[i])){
    return {changed:false,correct:false,adjudicated:true,trialAnswer,message:'La señal no encaja. Contrasta el orden con la otra pantalla y corrige tu mesa.'};
  }
  if(!s.preview&&stage===15)s.votes[world]=answers.air===true;
  s.panels.push(world);s.revision++;
  if(s.panels.length===1)return {changed:true,correct:true,message:'Tu parte está lista. Ayuda a completar la otra mesa.'};
  s.panels=[];
  if(s.current===all.length)s.completed=true;
  else s.current++;
  return {changed:true,correct:true,trialAnswer,completed:s.completed,stageCompleted:stage,message:all[stage-1].result};
}
