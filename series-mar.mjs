// En cada pareja la muestra se extrae en una orilla y se interpreta en la otra.
function mesa(foto,objetos,pista,muestra,tarea,tipo,piezas,solucion,pista2){
  const [from,item,to]=objetos.split('|'), answer=typeof solucion==='string'?[...solucion].map(Number):solucion;
  const device={type:tipo,count:answer.length,options:piezas.split('|')};
  if(tipo==='ruta')Object.assign(device,{size:5,start:answer[0],options:[]});
  if(tipo==='diales'||tipo==='discos'){
    device.labels=device.options;
    device.options=(tipo==='discos'?'N NE E SE S SO O NO':'0 1 2 3 4 5 6 7 8 9').split(' ');
  }
  if(tipo==='pulso')device.options=['Corto','Largo'];
  if(tipo==='piano')device.options='Do Re Mi Fa Sol La Si'.split(' ');
  if(tipo==='peso'){device.weights=device.options.map(Number);device.options=device.options.map(n=>n+' g');}
  return {art:'/mundo-'+foto+'.webp',from,item,to,clue:pista,strip:muestra.split('|'),task:tarea,device,answer,hint:pista2,negative:tipo==='cielo'||tipo==='orden'};
}
const m=mesa;
const scenes={
  13:[
    [
      m(13,'Borde del toldo|Hilo de harina|Costura de Ro','El toldo tiene un agujero por cada diente. Dicta de izquierda a derecha los huecos grandes y pequeños.','Grande|Pequeño|Pequeño|Grande|Pequeño','En cada fila del toldo caben seis dientes. Pide cuántos conserva el dibujo de Teo y anota los que faltan.','diales','Arriba|Centro|Abajo','243','Resta a seis cada fila por separado. Fíjate en los nombres.'),
      m(13,'Cabo del muelle|Estraza doblada|Luz del agua','Teo pintó tres filas de dientes en el papel. Estas son las piezas que aún se ven.','Centro · 2|Abajo · 3|Arriba · 4','La estampa quedó al revés. Perfora desde el extremo derecho del toldo hacia el izquierdo. Da un golpe largo por cada hueco grande y corto por cada pequeño.','pulso','','01001','Empieza por el último agujero que te describan. Conserva su tamaño.')
    ],
    [
      m(13,'Escala de marea|Marca de tiza|Borde del muelle','Empieza en la raya del agua. Cada balón dibujado por Teo señala un peldaño que baja. Cada pez señala uno que sube.','Balón · balón|Pez · balón|Balón · balón','Reúne las piezas enganchadas al bichero desde la punta hasta la mano. Tu pareja ve las uniones bajo el agua.','orden','Hilo|Lata|Corcho|Anzuelo','3021','Empieza por la pieza que está unida a la punta. El corcho queda entre el hilo y la lata.'),
      m(20,'Roca sumergida|Bichero|Escalón bajo el agua','Lee los empalmes de la punta hacia el mango. La corriente separó los tramos.','Hilo → corcho|Punta → anzuelo|Corcho → lata|Anzuelo → hilo','La raya del agua está en el peldaño 3. Al bajar aumenta el número. Registra el peldaño al final de cada una de las tres parejas de dibujos de Teo.','diales','Primer par|Segundo par|Tercer par','557','Cada par empieza donde acabó el anterior. Un pez y un balón se compensan.')
    ],
    [
      m(13,'Barandilla|Hilo de esparto|Sombra de la barca','La estela parte de la barca. Cada tramo acaba en un poste. Dicta las curvas desde el inicio.','↑ ↑ →|→ ↓ →|↑ ↑ →','Orienta las poleas según los arañazos de la quilla. La ranura de salida está justo en la dirección opuesta a la entrada.','discos','Proa|Centro|Popa','704','Cada media vuelta equivale a cuatro posiciones.'),
      m(20,'Borde de la quilla|Cera de vela|Surcos del casco','Al frotar la cera se marca el ángulo de entrada del cable en cada polea.','Centro · S|Popa · N|Proa · SE','Sigue la estela desde la barca en A5. El espejo de agua invierte izquierda y derecha en el dibujo de arriba. Tu carta ya corrige esa inversión. Sigue las flechas tal como te las leen.','ruta','',[20,15,10,11,12,17,18,13,8,9],'Cada flecha avanza una casilla. Las separaciones señalan los postes, sin pausa adicional.')
    ],
    [
      m(19,'Nudo del puente|Hebilla de Ro|Balanza de reparto','Ro pesó el conjunto al salir del horno. La boya ya lleva delantal, pero abajo están calculando solo el peso de la tela mojada.','Conjunto · 188 g|Boya · 74 g|Hebilla · 13 g','Seguid el viaje de la boya. Une los respiraderos según lo que ven abajo. Empieza por el del molino y cierra antes de volver a él.','cielo','Horno|Huerto|Escuela|Molino|Fonda','34102','Localiza primero la salida del molino. Encadena los otros pares por su extremo común.'),
      m(18,'Costura del delantal|Boya vestida|Platillo oxidado','El agua tiñe de azul los respiraderos por parejas. Pasa los tramos a la azotea en el sentido de la corriente.','Huerto → horno|Fonda → huerto|Horno → escuela|Molino → fonda','Compensa la tela mojada. Resta al peso del conjunto la boya y la hebilla. Pon tres pesas en la balanza.','peso','3|7|15|31|63|127','134','Prueba primero la mayor que no se pase. Quedarán dos pesas para completar la carga.')
    ],
    [
      m(23,'Varilla en el tejado|Jirón de seda|Badajo','La banda lleva bordados los tirones que hay que dar abajo. Una espiga ocupa un tiempo y una ola ocupa dos.','Espiga · ola|Ola · espiga|Espiga · espiga · ola','El teclado está unido al carillón. Reproduce el ensayo que oyeron abajo, saltando los ecos. Sube cada nota una tecla blanca para tensar la cuerda.','piano','','13542','Do pasa a Re. Los ecos se reconocen por los paréntesis.'),
      m(13,'Poste del embarcadero|Gancho de cobre|Cuerda flotante','El agua devuelve ecos más débiles, aquí entre paréntesis. Dicta la frase completa al campanario.','Do · (Do) · Mi|Sol · Fa · (Fa)|Re','Da un tirón corto por un tiempo y uno largo por dos. La banda rodea el bronce desde el extremo libre al nudo. Desátala desde el nudo hacia fuera.','pulso','','1000110','Invierte la serie completa, no solo el orden de los grupos.')
    ],
    [
      m(23,'Alero de tejas|Puñado de harina|Veleta torcida','El reguero de harina marca las chimeneas de oeste a este. Cada letra es la inicial de una cocina.','Pan · P|Huevo · H|Sardina · S|Ajo · A','Traza el recorrido del humo desde el tiro de la cocina en B5. El mapa de abajo señala cómo sopla el aire. Dobla cada flecha marcada con un dos.','ruta','',[21,16,11,12,13,8,7,2,3,4],'Repite solo los pasos que llevan número. Sube dos casillas antes de girar.'),
      m(13,'Manga del bote|Cinta de viento|Vela de proa','La cinta se mueve desde la escuela hacia los tejados. Dicta la flecha y su duración.','↑2 · →2|↑ · ←|↑ · →2','La tortilla requiere huevo y ajo. Primero localiza ambos olores en el reguero de harina. Después marca las otras dos cocinas. Dentro de cada grupo avanza de oeste a este.','orden','Sardina|Pan|Ajo|Huevo','3210','Los dos primeros ingredientes sirven para la tortilla. El que quede más al oeste va antes.')
    ],
    [
      m(19,'Garfio de hierro|Cuerda trenzada|Polea de la cocina','Tres cabos tienen nudos. Las cifras indican cuántas vueltas entran en la polea por arriba.','Rojo · 8|Gris · 3|Azul · 6','Orienta los tres rodillos de retorno. El cable da un cuarto de vuelta hacia la izquierda respecto a la salida que ve la barca.','discos','Gris|Azul|Rojo','306','Resta dos pasos a cada orientación en el sentido de la brújula. El norte se convierte en oeste.'),
      m(13,'Amarre del bote|Pasador del cesto|Guías de la ventana','Asoma el pasador por la salida de cada rodillo. Anota el color y su dirección.','Azul · E|Rojo · N|Gris · SO','Debéis dejar diez vueltas repartidas entre ambos lados de cada cabo. Ajusta las de abajo. En el último dial suma los tres valores de abajo y usa solo la cifra de unidades.','diales','Gris|Rojo|Azul|Control','7243','Resta cada valor a diez. Si la suma final fuese 16, anotarías un 6.')
    ],
    [
      m(21,'Libro del horno|Papel de seda|Margen grasiento','La manteca transparenta dos entregas de pan en cada calle. Las dos de cada fila iban a hogares distintos.','Mar · 8 y 6|Sol · 9 y 7|Cal · 5 y 8','Las marcas del reparto se leen al revés en el calco. Pide la ruta de Iria. Traza el regreso desde la última casa, sin incluir las casas tapiadas.','cielo','Sal|Junco|Torre|Pozo|Olmo|Peña','15302','Tacha la dirección cerrada antes de volver sobre los pasos de Iria.'),
      m(13,'Forro del cesto|Lista de Teo|Cristal de la barca','La ruta de Iria va del primer nombre al último. Olmo tiene una cruz de casa tapiada.','Torre → Sal|Pozo → Olmo|Peña → Junco','Suma los hogares de ambos turnos por calle. Marca solo la cifra de unidades de cada subtotal. En los dos últimos diales anota el total completo de las tres calles.','diales','Cal|Mar|Sol|Decenas|Unidades','34643','Cada calle aporta más de diez hogares. Conserva los subtotales completos para la suma final.')
    ]
  ],
  14:[
    [
      m(14,'Borde de la cúpula|Cristal ahumado|Ocular del telescopio','Las pinzas proyectan sus sombras de izquierda a derecha sobre la placa. Se distinguen por el recorte de cada mango.','Luna · Pato|Hoja · Barco','El telescopio gira media vuelta la ropa. Pide la anchura de las rayas desde el cuello hasta el bajo. Toca de abajo arriba. Fina es corto y gruesa es largo.','pulso','','011001','La raya del bajo entra primero. Da un toque por franja.'),
      m(13,'Cabo del muelle|Jersey de rayas|Tendedero','El jersey de Sol lleva seis franjas. Estas van del cuello al bajo.','Gruesa · fina|Fina · gruesa|Gruesa · fina','Cuelga las pinzas del puerto como aparecerían sin la inversión del telescopio. La izquierda del cristal corresponde a tu derecha.','orden','Hoja|Luna|Barco|Pato','2031','Las dos pinzas de los extremos del cristal intercambian sus lugares. También las del centro.')
    ],
    [
      m(14,'Atlas de Sol|Placa seca|Lámpara de la cúpula','Altura de las ventanas antes del temporal, en pisos. Dicta también la casa del fondo.','Duna · 2|Dedal · 5|Junco · 1|Sal · 4','Superpón los cuatro arañazos de la placa mojada. La emulsión está cara abajo. Empieza en el ancla y recorre el contorno en sentido contrario al que dicta el puerto.','cielo','Sierra|Osa|Ancla|Gorra','2130','Gira la lista para empezar por el ancla y recórrela hacia atrás. La última marca enlaza con la primera.'),
      m(13,'Ventana del bote|Placa húmeda|Marco de latón','Las marcas forman un círculo. Al final se vuelve a la primera. Léelas en sentido horario.','Gorra|Osa|Ancla|Sierra','Compara las alturas con la placa seca. Ahora Duna está en el piso 4, Sal en el 6, Dedal en el 5 y Junco en el 3. Mide cuánto ha subido cada casa.','diales','Sal|Junco|Dedal|Duna','2202','Resta al piso actual el anterior de la misma casa. Un piso que no varía deja un cero.')
    ]
  ],
  15:[
    [
      m(15,'Borde del surtidor|Monedas con arena|Canal de retorno','Tres piezas de cobre y una de plata. El precio acuñado en cada una es el peso en gramos del metal limpio.','Cobre · 5, 2, 1|Plata · 10','Toca la secuencia de la pileta empezando por el último cerco del agua. Una costra lisa da un golpe corto y una rugosa uno largo.','pulso','','100110','El primer cerco que dejó la corriente es el último que se toca.'),
      m(18,'Pieza de plata|Costra salina|Balanza del surtidor','Las monedas dejan estos cercos por orden de llegada. Dos piezas dieron un segundo bote y dejaron otra marca. Cuenta los seis cercos.','Liso · rugoso|Rugoso · liso|Liso · rugoso','Las cuatro piezas del surtidor pesan juntas 67 g con la arena. Resta el metal limpio y equilibra la arena con tres pesas.','peso','1|3|7|15|31|63','134','Suma primero los tres valores del cobre y añade la plata una vez.')
    ],
    [
      m(15,'Canal de riego|Escama de cerámica|Ojo de la carpa','Cada junta conecta dos azulejos del pez. El dibujo corre desde la cabeza hasta la cola.','Aleta → Lomo|Ojo → Branquia|Lomo → Cola|Branquia → Aleta','Alinea los agujeros de las escamas con el reflejo del agua. Invierte norte y sur conservando el lado este u oeste que te dicten.','discos','Ojo|Lomo|Cola','356','Al reflejarse, el noreste pasa a sureste. El oeste sigue en el oeste.'),
      m(20,'Boca del aliviadero|Espejo de agua|Piedra de la fuente','En el reflejo asoman tres orificios. Cada uno tiene un ángulo de luz distinto.','Cola · O|Ojo · NE|Lomo · NO','Reconstruye la carpa desde la cola hacia la cabeza. Usa los bordes que encajan en el mosaico de arriba.','orden','Branquia|Lomo|Ojo|Aleta|Cola','41302','Para volver desde la cola, busca la pieza que la precede en los empalmes.')
    ]
  ]
};
export function mar(x,id,i){
  const pair=scenes[id]?.[i];
  if(!pair)return x;
  for(const [k,s] of ['A','B'].entries()){
    const b=pair[k],flip=(i+k)%2;
    x[s]={...b,from:[b.from,flip?74:25,38],to:[b.to,flip?24:72,65]};
  }
  return x;
}
