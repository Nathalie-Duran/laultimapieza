// Each field kit belongs to a physical spot in a different photograph.
const kit={
  37:[['Cabo de amarre',19,85],['Banco de la barca',65,63],'Hebra de cáñamo'],
  38:[['Pie del reloj',55,83],['Boca del embudo',51,28],'Tapón de barro'],
  39:[['Borde roto',15,43],['Cartela central',54,61],'Astilla de piedra'],
  40:[['Sello del loto',36,81],['Hilos del telar',76,26],'Cordón de lino'],
  42:[['Plomada',53,85],['Horquilla',52,32],'Hilo de observación'],
  43:[['Mortero',29,58],['Frasco azul',69,55],'Polvo de pétalos'],
  44:[['Casillero',78,24],['Fragmento pintado',49,67],'Calco de archivo'],
  45:[['Disco de bronce',15,64],['Paso del fondo',51,48],'Reflejo de luz'],
  46:[['Cesta de cuerda',85,72],['Tablas de proa',29,64],'Cabo de unión'],
  47:[['Lámpara de aceite',51,86],['Perfil del busto',34,35],'Luz rasante'],
  48:[['Franja de luz',53,81],['Centro del sol',52,40],'Haz reflejado']
};
const split=s=>s.split('|');
const pad=(type,options,answer,more={})=>({answer,device:{type,count:answer.length,options,...more}});
const dial=(names,a)=>pad('diales',Array.from('0123456789'),a,{labels:split(names)});
const compass=(names,a)=>pad('discos',split('N|NE|E|SE|S|SO|O|NO'),a,{labels:split(names)});
const path=a=>pad('ruta',[],a,{size:5,start:a[0]});
const pulse=a=>pad('pulso',['Corto','Largo'],a);
const chain=(s,a)=>pad('orden',split(s),a);
const stars=(s,a)=>pad('cielo',split(s),a);
const mass=(weights,a)=>pad('peso',weights.map(w=>w+' g'),a,{weights});
function desk(n,clue,strip,device,task,hint){
  const [from,to,item]=kit[n];
  return {art:'/mundo-'+n+'.webp',from,to,item,negative:[44,45,47].includes(n),clue,strip:split(strip),...device,task,hint};
}

export function nilo(x,id,i){
  const set=(fx,A,B)=>Object.assign(x,{fx,A,B});
  if(id===37)switch(i){
    case 0:
      set('riego',
        desk(37,'Leo necesita el ancho de tus dientes, desde el nudo hacia la barca. Al segundo le falta una punta de dos milímetros.',
          'Entero 4 mm|Entero 7 mm|Entero 3 mm',pulse([1,0,0,1,0]),
          'Para liberar el hilo, tira largo en cada nudo y corto en cada tramo liso. Leo ve el hilo en el guante. Pídele que empiece por la muñeca.',
          'Dos tramos lisos seguidos necesitan dos tirones cortos.'),
        desk(44,'En el guante, la hebra va de la muñeca al dedo. Dicta a Nara su relieve, incluidas las repeticiones.',
          'Nudo|Liso|Liso|Nudo|Liso',dial('Junto al nudo|Centro|Barca',[4,5,3]),
          'Ajusta cada surco al ancho real del diente que lo produjo, en milímetros. Nara conoce el tamaño original y cuánto perdió al romperse.',
          'Resta solo al diente roto el tamaño de la punta que falta.'));
      break;
    case 1:
      set('camara',
        desk(47,'Has dibujado un rostro en barro fresco. Dicta a Leo los lugares donde apoyaste el dedo. Él mira el reverso.',
          'Ojo izq.|Boca|Ojo dcho.|Nariz',chain('Mentón|Párpado|Ceja|Labio|Sien',[4,2,1,3,0]),
          'Rehaz la caricia que dio forma al pasajero. La cicatriz guía el dedo de Leo. Pídele los dos tramos y une el punto común una sola vez.',
          'El tramo que acaba en el mentón es el último.'),
        desk(43,'El polvo revela el gesto de tu mano sobre el rostro de arcilla. Cuenta a Nara qué puntos conecta cada surco, respetando las flechas.',
          'Párpado → Labio → Mentón|Sien → Ceja → Párpado',stars('Nariz|Ojo izq.|Boca|Ojo dcho.',[3,2,1,0]),
          'Toca las marcas de luz en el orden que indique Nara. Estás detrás de la cara. Intercambia solo izquierda y derecha.',
          'Tu derecha coincide con la izquierda de Nara. La nariz y la boca siguen en el centro.'));
      break;
    case 2:
      set('riego',
        desk(37,'En la piedra del puerto, las flechas apuntan río abajo desde los tres hitos. Leo debe marcar el sentido de regreso.',
          'Palmera · SO|Escalón · E|Poste · N',path([20,15,16,17,12,7,8,3,4]),
          'Desde A5, sigue por el canal las indicaciones del calco. El papel de Leo está vuelto de izquierda a derecha.',
          'Invierte izquierda y derecha, conserva arriba y abajo. Las flechas no se leen al revés.'),
        desk(42,'El calco muestra la ruta desde el embarcadero hasta la isla. Lee a Nara los tramos tal cual. Ella sabe corregir el papel.',
          '↑ ← ←|↑ ↑|← ↑ ←',compass('Poste|Palmera|Escalón',[4,1,6]),
          'Orienta las señales de vuelta en cada hito. Pide a Nara las direcciones de ida junto al nombre de cada marca.',
          'En el mismo lugar, la vuelta apunta al lado opuesto de la rosa.'));
      break;
    case 3:
      set('salon',
        desk(40,'En la franja del ajuar hay labios abiertos o cerrados. Los abiertos devuelven un contacto sostenido y los cerrados apenas un roce.',
          'Cerrados|Abiertos|Abiertos|Cerrados|Abiertos|Cerrados',mass([2,5,9,18,37,75],[1,2,4]),
          'Separa por peso los sellos que transmiten el tacto. Leo ha pesado el lote completo y las piezas mudas. Equilibra solo los sellos vivos con tres pesas.',
          'Quita al peso bruto tanto el envoltorio como las piezas mudas.'),
        desk(44,'La primera pesada incluye el lino. Las bocas sin respuesta se pesaron aparte y sin envolver.',
          'Lote 80 g|Lino 8 g|Mudas 21 g',pulse([0,1,1,0,1,0]),
          'Reproduce en tu palma la presión de los labios de la franja. Pregunta qué gesto corresponde a cada tipo de sello.',
          'Un roce es corto. Una presión sostenida es larga.'));
      break;
    case 4:
      set('mesa',
        desk(46,'El patrón del puerto llama a cada dueño con una flauta. Las muescas indican posiciones entre siete notas, desde Do hasta Si.',
          '3|6|5|3|2|4',dial('Pala|Mango|Pomo',[6,3,8]),
          'Inspecciona la numeración del remo. En las cuentas de Leo se suman los tramos desde la pala. Ajusta cada tramo por separado.',
          'El último tramo mide la diferencia entre el total y lo acumulado hasta el mango. Si tiene dos cifras, usa solo la última.'),
        desk(37,'Cada nudo cuenta una unidad. La cuerda registra el total desde la punta hasta el final de cada parte del remo.',
          'Mango 9|Pomo 17|Pala 6',pad('piano',split('Do|Re|Mi|Fa|Sol|La|Si'),[3,1,2,4,5,2]),
          'Haz responder al dueño con su llamada invertida. Toca de la última muesca a la primera. Do es la posición uno.',
          'Lee las posiciones desde el extremo final de la pauta, sin modificar la altura.'));
      break;
    case 5:
      set('astros',
        desk(48,'Los defectos del disco se ven desde la barca. En el reflejo del museo el este queda al oeste y el oeste al este.',
          'Golpe · NE|Rayón · SO|Mancha · O|Muesca · S',stars('Loto|Garza|Remo|Pez|Ojo',[2,1,3,0,4]),
          'Reconstruye el borde luminoso del disco desde el remo. Recorre el círculo en sentido contrario al que anotó Leo.',
          'Busca el símbolo anterior al remo y sigue retrocediendo hasta completar los cinco.'),
        desk(42,'En la foto, la luz recorre las marcas del sol en círculo. Después de la última se vuelve a la primera.',
          'Ojo|Loto|Pez|Garza|Remo',compass('Mancha|Golpe|Muesca|Rayón',[2,7,4,3]),
          'Señala dónde verás cada defecto en el reflejo. Nara sabe cómo cambia la dirección al mirar la cara opuesta.',
          'Norte y sur se mantienen. En las diagonales cambia solo la componente este u oeste.'));
      break;
    case 6:
      set('camara',
        desk(44,'La grieta solo atraviesa papeles de la primera excavación. Estos son los fragmentos de su cronología. La postal es posterior al envío.',
          'Foto antes del envío|Préstamo antes del hallazgo|Hallazgo antes de la foto',dial('Millares|Centenas|Decenas|Unidades',[1,9,6,8]),
          'Reconstruye el año del préstamo que Vela atribuye a su padre. Leo tiene la fecha de la foto del hallazgo y la diferencia entre las dos fechas.',
          'El préstamo que figura en el papel es anterior al hallazgo. Retrocede una década.'),
        desk(45,'El fotógrafo anotó el año del hallazgo en la caja de negativos. El préstamo de la familia Vela figura una década antes.',
          'Foto · 1978|Copia · 1992',chain('Postal|Foto|Préstamo|Hallazgo|Envío',[2,3,1,4,0]),
          'Coloca los documentos de más antiguo a más reciente, según las fechas que alegan. Nara debe contarte también cuándo se escribió la postal.',
          'El envío está entre la fotografía y la postal.'));
      break;
    case 7:
      set('tunel',
        desk(37,'Bajo el asiento se lee la ruta de huida. El plano antiguo pone el sur arriba. Dicta los giros tal como los ves.',
          '→ → ↓|→ ↓ ↓|← ↓ → →',mass([3,8,17,35,71,143],[0,2,3,4]),
          'Elige cuatro porciones de limo para que la barca pese lo mismo al quitar el pasajero. El peso de la barca vacía incluye ya el asiento.',
          'Resta el casco vacío del total. Prueba primero con la porción más grande que quepa.'),
        desk(46,'Los dos pesajes incluyen el asiento y los remos. El muñeco viajaba solo. Pasa a Nara los datos de la balanza.',
          'Con pasajero 367 g|Vacía 241 g',path([24,23,22,17,16,11,6,7,2,1,0]),
          'Saca el negativo desde E5. Al girar el plano antiguo media vuelta, cambia cada movimiento por el contrario. Mantén el orden que te dicten.',
          'Una flecha hacia la derecha se convierte en un paso hacia la izquierda. No inviertas la lista.'));
      break;
  }
  if(id===38&&i===0)set('riego',
    desk(38,'El tapón opone resistencia al subir la gota y cede al caer. Dicta a Leo el recorrido de la gota rebelde.',
      'Sube|Cae|Cae|Sube|Cae|Sube',dial('Pie|Borde|Tubo',[3,8,2]),
      'Ajusta los niveles antiguos del reloj. Cada lectura del aparato de Leo incluye dos marcas de más. Al bajar del cero se vuelve al nueve.',
      'Resta dos a cada valor. Si obtienes menos uno, marca nueve.'),
    desk(43,'El cristal del ensayo amplía el perfil del reloj. Anota dónde termina la curva del agua en cada sección.',
      'Tubo 4|Pie 5|Borde 0',pulse([1,0,0,1,0,1]),
      'Repite las presiones del tapón. Mantén un golpe largo cuando se resista y pulsa corto cuando ceda. Pregunta por cada gota.',
      'La dirección de la gota indica si debes sostener o soltar.'));
  if(id===38&&i===1)set('mesa',
    desk(44,'Cuando la barca gana un cuarto de hora, el mensajero llega un cuarto antes. El ensayo ha cedido tres cuartos.',
      'Recogida · 23.20|Cierre · 23.50',chain('Relevo|Furgón|Cuenco|Aviso|Canto',[3,2,4,0,1]),
      'Reconstruye el parte del sacerdote desde el primer aviso hasta que llega el furgón al laboratorio. Leo conserva las notas de ambos turnos.',
      'Al unir dos tramos, usa una sola vez el elemento que los conecta.'),
    desk(38,'Los dos partes comparten una anotación en el margen sobre el relevo. Transmite el orden que conserva cada uno.',
      'Aviso → Cuenco → Canto|Canto → Relevo|Relevo → Furgón',dial('Hora I|Hora II|Min I|Min II',[2,2,3,5]),
      'Adelanta la hora de recogida del transportista en tantos cuartos como habéis ganado. Introduce horas y minutos en formato de cuatro cifras.',
      'Resta cuarenta y cinco minutos al horario de recogida, no al de cierre.'));
  if(id===39&&i===0)set('camara',
    desk(39,'Las astillas llevan polvo del cincel de Sefu. Dicta en qué sentido se ensancha el corte de cada cartela vista desde el patio.',
      'Pez · N|Ojo · SE|Caña · SO|Ave · E',mass([4,7,15,32,65,131],[0,2,4]),
      'Aísla con tres pesas el peso de la piedra arrancada. Leo pesó el barrido del patio y, por separado, la arena limpia.',
      'Resta la arena al contenido del barrido. Uno de los pesos de Leo incluye bandeja.'),
    desk(44,'La arena limpia se pesó sin bandeja. En la primera pesada estaban mezclados los granos, el polvo y las astillas de piedra.',
      'Con bandeja 136 g|Bandeja 20 g|Arena 32 g',compass('Ave|Pez|Ojo|Caña',[0,6,1,3]),
      'Orienta la luz sobre los cortes. Desde la dirección que te dicten, gira un cuarto de vuelta hacia la izquierda para que aparezca la sombra.',
      'Retrocede dos posiciones en la brújula. El este se convierte en norte.'));
  if(id===39&&i===1)set('astros',
    desk(47,'Las sombras han copiado el pez que Tami traza de un solo gesto. Sigue el contorno desde el ojo hasta la cola, uniendo las líneas.',
      'Aleta → Lomo → Cola|Ojo → Boca → Aleta',chain('Cal|Marca|Condena|Firma|Pez',[4,2,0,3,1]),
      'Reconstruye las capas de la cartela empezando por la más antigua. Leo distingue el orden en que se fueron tapando las marcas.',
      'Lo que cubre una capa es más reciente. Empieza por lo que queda al fondo.'),
    desk(39,'De arriba abajo. La marca del nuevo cincel cruza la firma de Sefu. La firma está sobre la cal. La cal tapa la condena, que corta la cola del pez.',
      'Superficie · Marca|Fondo · Pez',stars('Cola|Aleta|Boca|Lomo|Ojo',[4,2,1,3,0]),
      'Traza el perfil luminoso del pez de Tami. Nara conoce el recorrido de cada trazo. Une la aleta una sola vez.',
      'Empieza por el ojo y termina por la cola, aunque el calco esté partido.'));
  return x;
}
