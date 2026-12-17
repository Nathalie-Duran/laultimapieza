import tren from './series-tren.mjs';

// Each record is one perspective. Its evidence is used by the opposite desk.
// This file and all answer indices are strictly server-side.
const parts=s=>s.split('|');
const board=(type,options,keys,params={})=>{
  const answer=Array.from(keys,Number);
  return {answer,device:{type,options,count:answer.length,...params}};
};
const orden=(s,k)=>board('orden',parts(s),k);
const cielo=(s,k)=>board('cielo',parts(s),k);
const dial=(s,k)=>board('diales',Array.from('0123456789'),k,{labels:parts(s)});
const rosa=(s,k)=>board('discos',parts('N|NE|E|SE|S|SO|O|NO'),k,{labels:parts(s)});
const piano=k=>board('piano',parts('Do|Re|Mi|Fa|Sol|La|Si'),k);
const pulso=k=>board('pulso',['Corto','Largo'],k);
const peso=(weights,k)=>board('peso',weights.map(w=>w+' g'),k,{weights});
const ruta=steps=>board('ruta',[],steps,{size:5,start:steps[0]});
function p(search,clue,marks,task,command,hint,negative=false){
  const [from,item,to]=parts(search);
  return {from,item,to,clue,strip:marks?parts(marks):[],task,...command,hint,negative};
}
const hotel=[
  null,null,
  [
    p('Taco de postales|Pliego de respuestas|Ventana empañada',
      'Cada postal volvió de la compañía con un sello. Falta la fecha en las de lluvia y sol. La del sol se recibió justo antes de la del ancla.',
      'Ancla · 2003|Costa · 2008|Lluvia · después de Costa|Sol · antes de Ancla',
      'Lee la numeración que te dictarán. Ajusta cada año al último dígito del expediente que le corresponde.',
      dial('1999|2003|2008|2011','9284'),'Ojo con los duplicados. Hay un número para el original y otro para la copia.',true),
    p('Cajetín de incidencias|Carboncillo|Registro de devoluciones',
      'En cada línea el primer expediente es el original y el segundo, la copia enviada al hotel. Dicta solo el de la copia.',
      '2008 · 41 / 48|1999 · 37 / 39|2011 · 50 / 54|2003 · 40 / 42',
      'Ordena las postales por llegada de 1999 a 2011. Pide los sellos del hotel.',
      orden('Costa|Ancla|Lluvia|Sol','3102'),'Los dos años que faltan son los extremos. Solo una pieza puede cerrar la serie.')
  ],
  [
    p('Cajón de correspondencia|Papel carbón|Rodillo de la máquina',
      'La última línea del calco conserva la presión del mecanógrafo. Los surcos dobles corresponden a un golpe largo. La cinta ha quedado con el final a la izquierda.',
      'Doble|Simple|Doble|Doble|Simple|Simple',
      'Recompón las palabras del parte siguiendo las posiciones del teclado que dicte el archivo. Descarta los dos términos de otra fila.',
      orden('Alta|Servicio|En|Acto|Vapor|Baja','2314'),'El primer grupo es el más corto. Sin alinear el carro se cuelan palabras ajenas.'),
    p('Máquina del muelle|Guía del carro|Columna del parte',
      'El golpe del carro separa renglones. El papel se rompió por el segundo. Dicta esa línea, de izquierda a derecha.',
      'I · Alta, baja|II · En, acto, servicio, vapor|III · Turno, tarde',
      'Repite el picado del carbón del hotel, desde el principio de la frase hasta el final. Cambia el sentido de lectura si está invertido.',
      pulso('001101'),'El principio de la frase está a la derecha del calco.')
  ],
  [
    p('Puesto de helados|Talón recortado|Libreta de turnos',
      'Los helados salieron de la vitrina en este orden. A la mitad de la tarde se rompió la pala rosa y la reemplazaron por otra gris.',
      'Limón · 2|Fresa · 3|Pistacho · 1|Limón · 4',
      'Pon las agujas en la dirección en que se escurría cada mancha de helado. El archivo ha mirado el talón desde el reverso. Invierte izquierda y derecha.',
      rosa('Fresa|Limón|Pistacho','617'),'Las gotas que van hacia arriba no cambian de altura al mirar por detrás.'),
    p('Contratos de verano|Media nómina|Mesa de calco',
      'Dicta las tres manchas que ves desde atrás. La raya de café es posterior.',
      'Pistacho · NE|Café · S|Fresa · E|Limón · NO',
      'El archivo pide las ventas totales de cada sabor. Suma las tandas que lea el hotel. Cada muesca es un helado.',
      dial('Limón|Pistacho|Fresa','613'),'Un sabor se agotó y volvió a salir al final de la tarde.',true)
  ],
  [
    p('Papelera del despacho|Media firma|Cristal de firmas',
      'Las muescas se ven en el canto del recorte. Para juntar las dos mitades cada saliente necesita una entrada, y cada entrada, un saliente.',
      'Sale|Entra|Entra|Sale|Sale|Entra|Sale',
      'Monta las partes de la solicitud en orden de arriba abajo. Apóyate en las marcas compartidas de los bordes que lee tu pareja.',
      orden('Sello|Firma|Auxilio|Nombre|Reverso','2310'),'La cara posterior se queda fuera del montaje.',true),
    p('Carpeta de socorro|Cuatro fragmentos|Cristal de registro',
      'Un fragmento con margen superior dice Auxilio. Cada pareja de palabras que comparte corte se lee de arriba abajo.',
      'Firma · Sello|Auxilio · Nombre|Nombre · Firma',
      'Marca en el troquel tu mitad complementaria, sin darle la vuelta. Para una entrada, golpe corto. Para un saliente, largo.',
      pulso('0110010'),'Tú debes fabricar la pieza que encaja. Empieza por lo opuesto al primer borde.')
  ],
  [
    p('Corona de Inés|Cintas mojadas|Plancha de recepción',
      'Cada ramo lleva una sucursal y un precio. Al apilarlos habéis ocultado el orden de las nóminas. Pasad los precios al archivo.',
      'Puerto · 625|Salinas · 495|Hotel · 850|Quiosco · 710',
      'Dibuja el camino del jardinero sobre la cuadrícula del paseo. Partes de A5, arriba es el norte. Pide los dos tramos al archivo.',
      ruta([20,21,22,17,12,11,6,7,8,3]),'Del quiosco a la fuente hay cuatro pasos. Continúa desde la fuente, sin marcarla dos veces.'),
    p('Lomo de nóminas|Croquis de reparto|Parte del jardinero',
      'La fuente separa los dos recorridos. El jardinero salió del quiosco. En la copia del puerto los tramos han quedado cambiados de orden.',
      'Fuente → Hotel · O N E E N|Quiosco → Fuente · E E N N',
      'Enlaza los pilotos del clasificador en orden de precio, del ramo más caro al más barato. Tu pareja tiene las etiquetas.',
      cielo('Puerto|Salinas|Hotel|Quiosco','2301'),'Compara las centenas antes de tocar los pilotos.')
  ],
  [
    p('Ramos del pasillo|Cuatro dedicatorias|Cajón de recibos',
      'En cada tarjeta se conserva la edad del hijo en el verano de 1996. Las dedicatorias llegaron la misma mañana.',
      'Lía · 4|Biel · 8|Joel · 5|Noa · 7',
      'Busca la cifra de control de cada nombre. En los talones del archivo se suman los dos dígitos, se descartan las decenas.',
      dial('Joel|Noa|Lía|Biel','3072'),'Si los dos dígitos suman 13 el control es 3. Busca el de Joel primero.'),
    p('Libro del fondo|Talones de pago|Registro de menores',
      'La cifra de control se borró. De cada nombre solo quedan los dos dígitos que usaba contabilidad.',
      'Biel · 57|Lía · 25|Noa · 46|Joel · 49',
      'Compón la primera página del registro, del hijo más pequeño al mayor. Pregunta por las edades en el hotel.',
      orden('Biel|Joel|Lía|Noa','2130'),'Todos los nombres de este folio pertenecen al mismo verano.')
  ]
];
const cunas=[
 [
  p('Cajetín de llaves|Tres llaves|Taco de cera',
    'Una raya es un diente delgado. Dos, uno ancho. El latón dejó la imagen invertida, de la punta hacia el asa.',
    'II|I|I|II|I|II',
    'Etiqueta cada llave con el número del último piso que alcanzó su mozo. El taller tiene las subidas y bajadas desde la planta baja.',
    dial('Triángulo|Círculo|Cuadrado','423'),'Empieza en cero en cada viaje y resta las bajadas.'),
  p('Bolsa del taller|Tarjeta de botones|Libro de ascensores',
    'Cada emblema del llavero aparece en la tarjeta de un botones. Dicta al hotel las dos paradas de cada viaje.',
    'Cuadrado · sube 5, baja 2|Triángulo · sube 6, baja 2|Círculo · sube 3, baja 1',
    'Copia el molde desde el asa hasta la punta. Diente delgado, pulso corto. Diente ancho, pulso largo.',
    pulso('101001'),'Pide a recepción en qué extremo empezaba la marca.')
 ],
 [
  p('Álbum de huéspedes|Papel cebolla|Hoja de sonrisas',
    'El fotógrafo indicó el orden de las ampliaciones con el número de rayas al pie. Falta una copia, la de dos rayas.',
    'Gorro · III|Pajarita · I|Capa · V|Jersey · IV',
    'Abre las ventanas del visor en el orden que marque el odontólogo. Están rotuladas como si Joel mirase a cámara, con su izquierda a tu derecha.',
    cielo('Arriba I|Abajo D|Arriba D|Abajo I','2130'),'Conserva la fila de la boca y cambia solo el lado.',true),
  p('Mesa del dentista|Lente graduada|Esquema de incisivos',
    'El dentista comienza en la parte superior izquierda del niño, baja por el mismo lado y vuelve a subir por el lado derecho.',
    'I = izquierda|D = derecha',
    'Monta las cuatro fotos que llegaron a consulta según los números del fotógrafo. Omite la que no figura en el álbum de tu pareja.',
    orden('Jersey|Gorro|Capa|Pajarita|Lazo','3102'),'Los números indican orden creciente. Falta el segundo.')
 ],
 [
  p('Caja de Joel|Resguardo partido|Cuaderno de gastos',
    'Los sellos de la consulta están manchados. La silla vino después del espejo y antes del algodón. El cobro se estampó al final.',
    'Falta el sello de anestesia',
    'Fija la fecha del resguardo en día y mes con dos cifras cada uno. El archivo sabe cuándo volvió Joel y cuántos días tardó.',
    dial('Día ×10|Día ×1|Mes ×10|Mes ×1','1408'),'Resta los días al número que te dicten.'),
  p('Pestaña del dietario|Hoja de visitas|Calendario del puerto',
    'Joel volvió tres días después de perder el diente. Dicta la fecha de esa segunda visita y la demora.',
    'Revisión · 17 de agosto|Intervalo · 3 días',
    'Reconstruye el paso por la consulta con los sellos que se leen en el hotel. Deja fuera el que falta.',
    orden('Algodón|Silla|Espejo|Anestesia|Cobro','2104'),'La revisión con el espejo abre este parte.')
 ],
 [
  p('Perchero|Chaqueta con dos caras|Espejo del vestíbulo',
    'El fotógrafo usó cuatro cuellos en este orden. Solo volvió a poner al niño la gorra al final.',
    'Pico|Redondo|Marinero|Alto',
    'En las fotos Joel mira de frente. Coloca los alfileres de broche, manga y bajo como los vería el fotógrafo. El sastre dictará el dibujo desde dentro de la prenda. Intercambia este y oeste.',
    rosa('Broche|Manga|Bajo','751'),'Solo se invierte la horizontal. Norte y sur se mantienen.',true),
  p('Dedal de plata|Hilo de hilvanar|Patrón del sastre',
    'Los alfileres quedaron hacia el interior. El papel está extendido con el cuello arriba.',
    'Manga · SE|Bajo · NO|Broche · NE',
    'Busca la posición de cada cuello, del 1 al 4, en la sesión que vio el hotel.',
    dial('Alto|Pico|Marinero|Redondo','4132'),'El último de la tanda comparte fotografía con la gorra.')
 ],
 [
  p('Delantal prestado|Hilo blanco|Costura del bolsillo',
    'La bordadora cifró cada inicial con tres puntadas. En el pecho se leen dos grupos, sin invertir.',
    'Larga corta corta|Corta larga larga',
    'Busca el armario con el recorrido de la lavandería. Desde A1 sigue la ruta del carro limpio. El archivo solo tiene la vuelta. Retrocede paso a paso.',
    ruta([0,5,10,11,12,7,8,13,18]),'Toma la última flecha del regreso, invierte el sentido y sigue hacia la primera.'),
  p('Parte de lavandería|Papel vegetal|Plano del reparto',
    'Es el recorrido del armario al punto de partida. En el hotel tienen que hacer el viaje contrario.',
    '↑ ↑ ← ↓ ← ← ↑ ↑',
    'Introduce el bordado como lo verías por dentro del delantal. Lee las seis puntadas desde el final. El largo del hilo no cambia.',
    pulso('110001'),'El último grupo del hotel es el primero en el forro.')
 ],
 [
  p('Carro de pisos|Báscula portátil|Libreta de Tere',
    'El recibo valora la toalla en 12 pesetas, la sábana en 35 y la funda en 8. Para extravíos facturan el doble.',
    'Pérdida · dos tarifas',
    'Aísla el peso de la ropa de cama. Descuenta de la lectura del archivo el carro y las toallas. Usa tres pesas, en gramos.',
    peso([20,50,100,200,400,800],'014'),'Resta los dos pesos que no corresponden a sábanas.'),
  p('Fichero de entradas|Tique de pesaje|Balanza industrial',
    'El total está en gramos. Las toallas van en dos paquetes del mismo peso.',
    'Total · 3320|Carro vacío · 2450|Toallas · 200 por paquete',
    'Fija el cargo total en pesetas si se declararon extraviadas once sábanas. Pide la tarifa aplicable al hotel.',
    dial('Centenas|Decenas|Unidades','770'),'Multiplica primero la tarifa por once y luego aplica el recargo.')
 ],
 [
  p('Timbre de recepción|Trozo de fieltro|Luz del mostrador',
    'Bajo el fieltro hay una orden doblada. En el reverso figuran cuatro turnos con la duración de la guardia.',
    'Vega · 5 h|Salas · 8 h|Ruiz · 6 h|Gil · 4 h',
    'Acciona el timbre como pedía el responsable de la guardia más larga. Repite dos veces la llamada que figure junto a su nombre.',
    pulso('011011'),'Busca al responsable de las ocho horas antes de pedir la señal.'),
  p('Registro nocturno|Clave de llamadas|Panel de servicio',
    'El hotel busca el código de la persona que más horas trabajó. Cada punto representa un toque corto y cada raya uno largo.',
    'Vega · ━ • •|Salas · • ━ ━|Gil · • ━ •|Ruiz · ━ • ━',
    'Enciende las lámparas por duración del turno, de la guardia más corta a la más larga.',
    cielo('Ruiz|Gil|Salas|Vega','1302'),'Los dos turnos más cortos no llegan a seis horas.')
 ],
 [
  p('Sobre de Joel|Dos billetes|Lámpara de consulta',
    'Los billetes se pagaron con el mismo recibo que las fotos. En las esquinas de los billetes se conserva el precio del trayecto.',
    'Adulto · 375|Menor · gratis',
    'Coloca los papelitos del sobre por orden de expedición. Empieza por el documento de la hora más temprana.',
    orden('Billete|Nota|Fotos|Recibo|Copia','2301'),'El documento sin hora no se incluye en el expediente.',true),
  p('Libro de gastos|Tira de caja|Reloj de fichar',
    'El reloj del hotel adelantaba diez minutos en el momento de la nota. El resto de documentos ya lleva la hora local correcta.',
    'Recibo · 16.08|Nota · 16.26|Billete · 16.14|Fotos · 15.58',
    'La caja entregó 900 pesetas. Descuenta los dos viajes que constan en el hotel. Registra el importe que quedó para el fotógrafo.',
    dial('Centenas|Decenas|Unidades','525'),'En un billete infantil la tarifa puede ser cero.')
 ]
];
const radio=[
 [
  p('Mesa de sonido|Lámina negra|Marco de pilotos',
    'Con la lámpara apagada aún brillan cuatro pilotos. El azul parpadea siempre primero. El blanco le sigue. El ámbar va justo antes del rojo.',
    'Azul → Blanco|Ámbar → Rojo',
    'Busca la conexión del invitado en el plano. Parte de E5. El dibujo del archivo muestra la consola desde atrás. Invierte derecha e izquierda.',
    ruta([24,19,18,17,12,11,6,7,2]),'La primera flecha es vertical, las dos siguientes se invierten.',true),
  p('Manual de cabina|Acetato de conexiones|Plano de la mesa',
    'El técnico dibujó la derivación de la toma de invitados desde la cara de los cables. Lee todas las flechas tal como las ves.',
    '↑ → → ↑ → ↑ ← ↑',
    'Ilumina el circuito en el orden de encendido que vea el hotel. El piloto verde solo avisa del cambio de turno.',
    cielo('Rojo|Verde|Azul|Ámbar|Blanco','2430'),'El blanco es el segundo y el rojo el del cierre.')
 ],
 [
  p('Guantera del locutor|Cinta del programa|Cabezal de escucha',
    'Los anuncios se distinguen por dos sonidos. No se grabó el separador del final.',
    'Hielo · corto largo|Pan · largo largo|Sal · largo corto',
    'Monta los anuncios en orden de emisión, según el guion del archivo. Deja fuera el anuncio cancelado.',
    orden('Coches|Hielo|Pan|Sal','312'),'La hora prevista se mantuvo aunque una empresa se retrasó.'),
  p('Carpeta comercial|Guion anotado|Reloj de emisión',
    'La promoción de coches se cayó. Sal fue la primera en pagar y la última en entregar su cuña, pero conservó su horario.',
    'Hielo · 11.30|Pan · 11.42|Sal · 11.18',
    'Repite los sonidos de las tres cuñas según el orden de emisión. Pide al hotel qué suena en cada una.',
    pulso('100111'),'Cada empresa usa dos golpes. Enlázalos sin espacios.')
 ],
 [
  p('Panel del estudio|Hoja de butacas|Cristal de la cabina',
    'Es un reflejo. En la primera fila, de izquierda a derecha del cristal, hay un abrigo, una insignia, un hueco y dos flores.',
    'Abrigo|Insignia|Hueco|Clavel|Rosa',
    'Orienta las chapas como las vería Joel a través del cristal. El archivo te dicta cómo estaban en la sala. Conserva arriba y abajo.',
    rosa('Tesorera|Presidente|Vocal','670'),'Una chapa orientada al norte se queda así al reflejarla.',true),
  p('Programa de mano|Insignias de invitados|Lista de autoridades',
    'Los dibujos indican la dirección de las chinchetas en la sala.',
    'Vocal · N|Tesorera · E|Presidente · NE',
    'Numera las butacas de izquierda a derecha desde 1. Pide al hotel el reflejo e indica dónde estaban la insignia, el abrigo y la rosa en la sala.',
    dial('Insignia|Abrigo|Rosa','451'),'Hay cinco asientos, así que los extremos intercambian el 1 y el 5.')
 ],
 [
  p('Plato del estudio|Aguja de recambio|Disco de efectos',
    'La aguja ha retrocedido al mismo surco. Cada cresta alta del dibujo es un golpe largo, cada cresta baja uno corto.',
    'Alta|Baja|Baja|Alta|Baja|Alta',
    'Toca la melodía inmediatamente anterior al llanto. El disco adjunto se grabó una tecla blanca más alta. Baja cada nota una tecla, sin modificar el orden.',
    piano('32014'),'Si la copia dice Re, tú tocas Do. La afinación se corrige en todas las notas.'),
  p('Catálogo de efectos|Púa de nácar|Ficha del sainete',
    'En el sainete el personaje empieza a llorar justo al acabar la frase de piano. Dicta la frase tal como está impresa.',
    'Sol|Fa|Re|Mi|La',
    'Reconstruye la onda de la primera toma. El disco del hotel gira al revés desde el salto de aguja. Empieza por el final del dibujo.',
    pulso('101001'),'La última cresta del hotel se convierte en tu primer golpe.')
 ],
 [
  p('Pizarra del locutor|Tiza|Marcador de llamadas',
    'Tras cada llanto, el telefonista anotó cuántas personas llamaron. En el tercer pase marcaron dos veces una misma llamada.',
    'I · 14|II · 7|III · 11|IV · 9|V · 13|VI · 7',
    'Elige los patrocinadores que pagaban una cantidad por llamada. Ordénalos de menor a mayor aportación unitaria.',
    orden('Panadería|Hielo|Hotel|Astillero|Sal','401'),'Descarta a quienes pagaban cantidades fijas. Compara los importes de los otros tres.'),
  p('Buzón de donativos|Compromisos de pago|Libro de caja',
    'Los patrocinadores liquidaban sus aportaciones en fichas de 100 pesetas. Una plaza de comedor al mes costaba 30 fichas.',
    'Hotel · 80 fijas|Hielo · 1 plaza por llamada|Sal · 5 por llamada|Astillero · 200 fijas|Panadería · 15 por llamada',
    'La fábrica de hielo prometió una plaza por llamada distinta. Anota el total en dos cifras, descontando duplicados.',
    dial('Decenas|Unidades','60'),'Suma las seis tandas y descuenta una llamada del tercer pase.')
 ],
 [
  p('Caja de vales|Pinza de servicio|Talón de cocina',
    'Las entregas son por jornada. Cada bocadillo lleva un pan y dos filetes pequeños.',
    '120 filetes|60 panes|Turno · 30 jornadas',
    'Separa la ración individual según la báscula de la lonja. Emplea tres pesas para el pan y los dos filetes juntos, sin el papel.',
    peso([10,25,55,115,235,475],'024'),'Pide a la lonja el peso por filete, no el del par.'),
  p('Papel de envolver|Tique de lonja|Hoja de reparto',
    'Las etiquetas ya indican los gramos en limpio.',
    'Un filete · 95 g|Pan · 110 g|Papel · 10 g',
    'Introduce el número de comidas completas que permitieron preparar los suministros durante todo el turno, según los vales del hotel.',
    dial('Miles|Centenas|Decenas|Unidades','1800'),'Comprueba cuántos bocadillos se montaban cada día y multiplica por treinta.')
 ],
 [
  p('Caja fuerte|Fichas de recuento|Bandeja de aportaciones',
    'En la caja separaron los depósitos de la radio de las ayudas. Los recibos de radio llevan un micrófono.',
    'Micrófono · 980|Ancla · 420|Micrófono · 2300|Flor · 710',
    'Reconstruye el circuito de un donativo desde que sonaba el teléfono. Descarta los pasos que correspondían al fondo de defunciones.',
    orden('Lonja|Ayuda|Emisora|Comedor|Tesorera|Parte','2403'),'La lonja cobró antes de entregar la mercancía.'),
  p('Registro contable|Cinta de sumar|Máquina de caja',
    'Dos circuitos. La emisora entrega a la tesorera. La lonja cobra de la tesorera y entrega al comedor. El fondo requiere un parte para tramitar la ayuda.',
    'Radio · cuatro pasos|Fondo · dos pasos',
    'Calcula la parte que aportó la fábrica de hielo si los demás pusieron 1.480 fichas. Pide al hotel los depósitos con micrófono. Los otros ingresos pertenecen al fondo.',
    dial('Miles|Centenas|Decenas|Unidades','1800'),'De los ingresos de la radio hay que quitar la aportación del resto de patrocinadores.')
 ],
 [
  p('Magnetófono|Recorte de sintonía|Canal de la dedicatoria',
    'En medio de la dedicatoria el locutor da una dirección. La emisora orientaba sus planos con el mar abajo.',
    'Salida · C1|Mar|Mar|Oeste|Mar|Este|Este|Mar',
    'Anula la sintonía tocando la segunda voz. El archivo tiene la primera. Toca una tecla blanca superior a cada nota y al final repite la primera que hayas tocado.',
    piano('153421'),'Si la melodía comienza en Do, la segunda voz abre y cierra en Re.'),
  p('Archivo sonoro|Pauta del indicativo|Callejero del puerto',
    'La melodía que tapa la dedicatoria está copiada a mano en el margen del mapa. El calderón solo señala dónde termina.',
    'Do|Sol|Mi|Fa|Re',
    'Sigue las indicaciones del hotel. Parte de C1, con el norte arriba y una casilla por calle. Pide que te confirmen en qué lado del plano queda el mar.',
    ruta([2,7,12,11,16,17,18,23]),'El recorrido tiene siete pasos. Vuelve hacia el mar en la última calle.')
 ]
];

// Each venue uses the existing location photography, independently from the
// cover. In particular, a radio operator should never see the banquet scene.
const locations=[
  [],
  [null,null,['mansion-archivo-A','herencias-escena-archivo'],['mansion-cabina-A','mansion-telegrafo-habitada'],
    ['banquete-escena-mirador','mansion-optica-A'],['mansion-room-4','hotel-estancia-archivo'],
    ['valdemar-art-08','valdemar-art-09'],['banquete-escena-dedicatorias','valdemar-art-12']],
  [['valdemar-art-02','hotel-estancia-archivo'],['banquete-escena-album','mansion-optica-A'],
    ['hotel-estancia-recepcion','mansion-archivo-A'],['hotel-estancia-pasillo','hotel-mesa-archivo'],
    ['mansion-cuaderno-bordado','valdemar-art-09'],['herencias-escena-cocinas','mansion-room-4'],
    ['valdemar-art-02','hotel-estancia-centralita'],['mansion-taller-acta','valdemar-art-12']],
  [['valdemar-art-03','investigacion-tren-1'],['investigacion-tren-2','mansion-archivo-A'],
    ['investigacion-tren-3','hotel-estancia-archivo'],['banquete-escena-cocina','banquete-escena-mostrador'],
    ['investigacion-tren-4','mansion-room-4'],['mansion-optica-A','banquete-escena-album'],
    ['valdemar-art-03','mansion-taller-acta'],['investigacion-tren-5','mansion-cabina-A']],
  [['valdemar-art-04','investigacion-radio-1'],['mansion-cabina-A','valdemar-art-12'],
    ['investigacion-radio-2','hotel-mesa-archivo'],['investigacion-radio-3','mansion-cabina-B'],
    ['investigacion-radio-4','mansion-archivo-A'],['banquete-escena-cocina','herencias-escena-cocinas'],
    ['valdemar-art-06','mansion-room-4'],['investigacion-radio-5','valdemar-art-05']]
];
const stories=[null,hotel,cunas,tren({p,orden,dial,rosa,piano,pulso,peso,ruta,cielo}),radio];
export function escenaHotel(x,id,i){
  const pair=stories[id]?.[i];
  if(!pair)return x;
  for(const [role,index] of [['A',0],['B',1]]){
    const desk=pair[index],base=x[role];
    x[role]={...base,...desk,art:'/'+locations[id][i][index]+'.webp',from:[desk.from,...base.from.slice(1)],to:[desk.to,...base.to.slice(1)]};
  }
  return x;
}
