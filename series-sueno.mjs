// Each riddle keeps its witness and its working instructions together here.
// Only the opposite desk receives the testimony (including any light pattern).
const places={
 espejo:[25,'Costura de la colcha',88,82,'Cristal ovalado',35,35,'Hilo de lana'],
 reflejo:[25,'Silla del espejo',49,62,'Pomo de cristal',9,66,'Esquirla de plata'],
 llamada:[30,'Auriculares',32,80,'Micrófono',46,43,'Clavija doble'],
 mesa:[25,'Frasco del tocador',10,75,'Costura del marco',23,30,'Polvo de talco'],
 luz:[25,'Cortina',90,26,'Borde del tocador',54,85,'Aguja de encaje'],
 cinta:[30,'Aguja del medidor',79,33,'Caja de madera',57,74,'Punta imantada'],
 reloj:[26,'Pecho del bufón',54,82,'Eje del tiovivo',63,46,'Piñón de latón'],
 mano:[26,'Casquete del bufón',41,26,'Mano de porcelana',66,59,'Cascabel hueco'],
 feria:[26,'Caballo del fondo',83,31,'Boca del bufón',55,38,'Ficha de feria'],
 casa:[31,'Virutas',18,80,'Ventana encendida',46,51,'Lupa del feriante'],
 palco:[27,'Lámpara del palco',8,44,'Pantalla',51,35,'Vidrio ahumado'],
 cine:[27,'Butaca de pasillo',39,76,'Haz del proyector',26,27,'Cola de película']
};
const make=(place,negative)=>{
 const [id,p,x,y,q,u,v,item]=places[place];
 return {art:'/mundo-'+id+'.webp',from:[p,x,y],to:[q,u,v],item,negative};
};
const piano={type:'piano',options:['Do','Re','Mi','Fa','Sol','La','Si']};
const pulse={type:'pulso',options:['Corto','Largo']};
const wheels=(...labels)=>({type:'diales',labels,options:Array.from('0123456789')});
const compass=(...labels)=>({type:'discos',labels,options:['N','NE','E','SE','S','SO','O','NO']});
const route=start=>({type:'ruta',size:5,start,options:[]});
const sequence=(...options)=>({type:'orden',options});
const lights=(...options)=>({type:'cielo',options});
const scale=(...weights)=>({type:'peso',weights,options:weights.map(n=>n+' g')});

export function noche(x,id,i){
 if(id!==25 && !([26,27].includes(id)&&i<2))return x;
 const set=(fx,a,b)=>{
   x.fx=fx;
   x.A=make(a,false);
   x.B=make(b,true);
 };
 function play(side,device,answer,task,hint,clue,strip,flash){
   Object.assign(x[side],{device:{...device,count:answer.length},answer,task,hint});
   Object.assign(x[side==='A'?'B':'A'],{clue,strip,...(flash?{flash}:{})});
 }
 if(id===25)switch(i){
 case 0:
   set('salon','espejo','reflejo');
   play('A',route(21),[21,16,11,12,13,8,7,2],
     'Partes del pliegue B5. Pide la trayectoria del bulto en el cristal. Sobre la colcha, derecha e izquierda se ven al revés. Arriba y abajo no cambian.',
     'Invierte cada flecha horizontal, conservando el orden en que se hunden los cuadros de la colcha.',
     'La costura se hunde cuadro a cuadro. Desde el espejo, lee el rastro tal y como lo ves, empezando por los pies. Deja que tu pareja compense el reflejo.',
     ['↑','↑','←','←','↑','→','↑']);
   play('B',sequence('Silla','Cortina','Cama','Frasco','Puerta'),[1,2,3,0],
     'Del otro lado oirás cuatro ruidos. Reconstruye qué objetos ha rozado la visita, en orden. El frasco es de cristal y la silla tiene patas de hierro. Sobra un objeto.',
     'La cama tiene muelles y la puerta un picaporte de latón. Busca el ruido que haría cada una al moverse.',
     'El cristal no deja pasar los sonidos de la habitación. Imita los cuatro que acabas de oír, del primero al último.',
     ['Anillas de tela','Muelles','Tintineo de vidrio','Hierro arrastrado']);
   break;
 case 1:
   set('mesa','llamada','mesa');
   play('A',pulse,[0,1,1,0,1,0],
     'El cable mezcla la señal y los chasquidos. Pide los grupos que se oyen al otro lado. Envía un golpe corto por cada «ta» y uno largo por cada «TAN». Omite los chasquidos.',
     'Las dos barras de ruido no cuentan. La primera pareja de sonidos tiene dos duraciones distintas.',
     'He apoyado el oído en la pared. Hay una tira de papel bajo el teléfono con la cadencia de la llamada. Lee todos los grupos. Distingue la sílaba «ta» de «TAN».',
     ['ta TAN','crac','TAN ta','crac','TAN ta']);
   play('B',wheels('Agente','Central','Casa'),[7,3,2],
     'Ajusta los tres contactos de la llamada. Los pilotos del auricular indican los impulsos que sí pasaron. A cada línea le falta un impulso por la rotura.',
     'Pregunta qué contacto corresponde a cada grupo de luces. Suma uno a cada grupo y reordena los valores por nombre.',
     'Cada grupo de destellos pertenece a una línea del auricular. Cuenta los pulsos de cada una. Da el nombre junto a su lectura.',
     ['Casa','Central','Agente'],[1,2,6]);
   break;
 case 2:
   set('mesa','luz','reflejo');
   play('A',wheels('Punta','Cruz','Luna','Anilla'),[3,7,4,6],
     'Para que suban los pestillos, cada diente y su hueco deben sumar diez. Calcula la profundidad del hueco que corresponde a cada marca de la llave de Elia.',
     'Un diente alto deja un hueco pequeño. Haz las cuatro restas por separado y busca las marcas en tus ruedas.',
     'Elia calca la llave en la plata del espejo. Estos son los dientes de su llave, medidos desde el metal sano. Lee el símbolo junto a su altura.',
     ['Luna 6','Anilla 4','Punta 7','Cruz 3']);
   play('B',compass('Cerrojo alto','Cerrojo bajo','Traba'),[6,1,4],
     'La llave se introduce por el lado contrario de la puerta. Refleja las tres orientaciones del otro lado como en un espejo vertical. El norte sigue arriba.',
     'Las piezas que apuntan al oeste pasan a mirar al este y viceversa. Una dirección sur queda como está.',
     'La aguja se atasca en tres posiciones. Lee cada marca con su orientación vista desde tu puerta.',
     ['Traba S','Cerrojo alto E','Cerrojo bajo NO']);
   break;
 case 3:
   set('salon','mesa','espejo');
   play('A',sequence('O','ÉS','M','Í','S','E'),[2,5,0,3,4],
     'En tu vidrio sobreviven «¿_E __S?». Pide las letras que llenan los tres huecos. Monta la pregunta completa, sin signos. Una pieza pertenece a otra frase.',
     'Conserva la E del primer término y la S del segundo. El acento va sobre una sola vocal.',
     'Solo quedan las letras que se empañaron más tarde. La M abre la pregunta. Una O y una Í con tilde empiezan la segunda palabra.',
     ['M_','OÍ_']);
   play('B',pulse,[1,0,0,1,1,0,1],
     'Envía el «sí» por el cristal. Un labio cerrado marca un golpe corto y una boca abierta uno largo. Repite la serie que ve tu pareja, pero salta la respiración.',
     'La pausa para coger aire divide la respuesta en dos partes. No la conviertas en otro golpe.',
     'Al decir «sí» tus labios siguen moviéndose solos. Dicta lo que hace la boca durante ese segundo, incluida la pausa.',
     ['Abre','Cierra','Cierra','Aire','Abre','Abre','Cierra','Abre']);
   break;
 case 4:
   set('mesa','reflejo','luz');
   play('A',scale(2,5,9,16,30,61),[0,2,4],
     'Imita el peso de la moneda que ha hecho sonar el fondo. El cajón ya contenía el forro y dos tornillos. Descuéntalos de la pesada final y elige tres pesas.',
     'Descuenta el forro una vez y el peso de un tornillo dos veces. El cajón está tarado sin esos accesorios.',
     'Se enciende la escala del cajón mientras el golpe aún vibra. Lee el peso al final y las dos líneas del inventario.',
     ['Final 58 g','Forro 11 g','Tornillo 3 g / unidad']);
   play('B',route(4),[4,9,8,13,18,17,16,11,10],
     'Haz rodar la moneda desde E1. Pide los dos tramos del surco. Une la boca con el nudo y luego el nudo con el tope. Usa un cuadro por cada flecha.',
     'El primer tramo acaba en D4. Desde allí sigue el segundo tramo sin saltar de casilla.',
     'El ruido en la madera dibuja dos tramos. La pieza que tiene el tope cayó primero sobre el espejo. Lee cada uno indicando sus extremos.',
     ['Nudo a tope ← ← ↑ ←','Boca a nudo ↓ ← ↓ ↓']);
   break;
 case 5:
   set('astros','reloj','mano');
   play('A',piano,[4,2,3,0,3,2],
     'El cilindro gira hacia atrás. Pide los dientes activos y toca desde el último hasta el primero. El diente inferior es Do, los demás suben una tecla blanca por nivel.',
     'Cuenta Do como nivel uno, Re como nivel dos y sigue así hasta Si. Lee la vuelta entera desde el final.',
     'El mecanismo de la caja se agranda hasta ocupar la habitación. Los dientes que brillan están numerados desde abajo. Dicta la vuelta en el orden grabado.',
     ['3','4','1','4','3','5']);
   play('B',lights('Crin','Riendas','Pata','Ojo','Silla'),[3,1,4,0,2],
     'Une los reflejos en el sentido de las agujas del reloj. Empieza por el ojo del caballo que acaba de bajar la cabeza. No vuelvas a tocarlo.',
     'Tu pareja ve la corona por detrás. Para ti cada marca tiene como siguiente la que iba antes en su lectura.',
     'Miras el reverso de la corona. Los reflejos se encienden en círculo. Desde el frente se vería girar en sentido contrario. Lee la serie sin cambiar nada.',
     ['Silla','Riendas','Ojo','Pata','Crin']);
   break;
 case 6:
   set('camara','espejo','cinta');
   play('A',wheels('Minutos','Decenas de segundo','Segundos'),[1,0,0],
     'La foto anterior marca las 03.00 y 47 segundos. Avanza un segundo por cada tic grabado hasta el último flash. Ajusta el minuto y las dos cifras de los segundos.',
     'Pide solo los tramos entre la foto anterior y el destello. Cuando llegues a sesenta, empieza un minuto nuevo.',
     'La cinta se frena al encenderse el flash. Cuenta exclusivamente los tics posteriores a la foto anterior y anteriores al nuevo fogonazo.',
     ['Foto anterior','5 tics','3 tics','5 tics','Flash','2 tics']);
   play('B',sequence('Círculo','Diente','Rayas','Estrella','Cruz','Rombo'),[1,4,3,0],
     'Reconstruye la huella de la suela desde el talón hasta la punta. Tu pareja tiene los negativos de la tela. Descarta los dos motivos tejidos en la colcha.',
     'Los negativos van de punta a talón. Antes de invertirlos elimina las dos formas que se repiten en la muestra de tela limpia.',
     'Fuera de la huella, la tela lleva rombos y rayas. El negativo de la marca pequeña está orientado desde la punta al talón. Describe los seis dibujos en ese orden.',
     ['Círculo','Rayas','Estrella','Cruz','Rombo','Diente']);
   break;
 case 7:
   set('mesa','cinta','llamada');
   play('A',sequence('Agente','Eco','Pausa','Súplica','Despedida','Reloj'),[5,3,2,1,4],
     'Monta las cinco tomas del canal privado. La voz del agente solo está en el canal público. Conserva todos los silencios del canal privado.',
     'Busca los dos extremos. La pausa y el eco forman un bloque que empieza justo después de la súplica.',
     'Elia espera a que suene el reloj para hablar. Después de la súplica hay una pausa. El eco le devuelve la voz justo antes de despedirse.',
     ['Primero el reloj','Pausa tras súplica','Eco tras pausa','Despedida al final']);
   play('B',wheels('Inicio','Final','Duración'),[2,8,6],
     'Aísla la última frase. El corte empieza al terminar el timbre y acaba al empezar el clic. Pon las dos posiciones y el tiempo que transcurre entre ellas, en segundos.',
     'La frase empieza al acabar el ruido del reloj, no al empezar ese ruido. La duración es la diferencia entre las dos posiciones.',
     'El reloj de la cinta arranca en cero. En esta toma el timbre ocupa los dos primeros segundos. El clic empieza un segundo antes del final de la grabación.',
     ['Inicio 0 s','Timbre 2 s','Fin de cinta 9 s']);
   break;
 }
 if(id===26 && i===0){
   set('mesa','feria','mano');
   play('A',pulse,[1,0,1,1,0,0],
     'Da cuerda al trinquete. Usa un impulso largo donde hay un diente entero y uno corto donde solo queda el hueco. Recorre la pieza desde la marca roja.',
     'Gira el disco de la marca al final y vuelve por el principio hasta justo antes de la marca.',
     'Esta es la rueda circular por la que pasa la ficha. Lee los dientes y huecos siguiendo el borde. Señala en qué diente hay pintura roja.',
     ['Diente','Diente','Hueco','Hueco','Diente rojo','Hueco']);
   play('B',sequence('Índice','Anular','Pulgar','Meñique','Corazón'),[2,0,4,1],
     'Libera los cuatro dedos que tienen hilo. Empieza por el que está junto a la muñeca. Tu pareja ve cómo se enlazan los hilos hasta la punta.',
     'Busca una cadena desde la muñeca. Si un dedo no tiene hilo, no lo fuerces.',
     'La cara interior de la ficha reproduce los hilos del puño por parejas. El hilo sale de la muñeca y en cada dedo sigue hacia el siguiente.',
     ['Índice a corazón','Muñeca a pulgar','Corazón a anular','Pulgar a índice']);
 }
 if(id===26 && i===1){
   set('camara','mano','casa');
   play('A',route(20),[20,21,22,17,12,13,8,3,4],
     'Desde A5 cruza la vitrina, primero hasta la muñeca y después hasta la luz. La lupa ha girado el dibujo media vuelta. Invierte todas las direcciones.',
     'Izquierda pasa a derecha. Abajo pasa a arriba. No cambies el orden de las flechas.',
     'En la lupa se distinguen dos líneas de huellas minúsculas. Lee los extremos y las flechas tal como están grabadas.',
     ['Muñeca a luz ← ↓ ↓ ←','Entrada a muñeca ← ← ↓ ↓']);
   play('B',compass('Tejado','Ventana','Cama'),[4,3,6],
     'Gira las tres lentes para enfocar el interior. Aplica un cuarto de vuelta hacia la derecha a cada marca de la montura.',
     'Cada cuarto de vuelta equivale a dos posiciones en sentido horario, contando también las diagonales.',
     'Las muescas de la montura señalan las partes de la miniatura que podéis ampliar. Dicta la marca junto al rumbo antes de corregir las lentes.',
     ['Ventana NE','Cama S','Tejado E']);
 }
 if(id===27 && i===0){
   set('camara','cine','palco');
   play('A',sequence('Beso','Ventana','Coche rojo','Pijama','Zapato','Coche azul'),[5,2,3,4,1,0],
     'Intercala la película casera entre el choque y el beso final. El coche rojo va detrás del azul. Pide el orden de las tres imágenes sin logotipo.',
     'Primero ordena los dos coches. Monta las tres imágenes de la otra copia antes del beso.',
     'El cristal ahumado descubre los tres planos añadidos. El zapato aparece justo después de los pantalones de pijama. La ventana se cierra al final del añadido.',
     ['Pijama antes de zapato','Ventana al final']);
   play('B',wheels('Azul','Rojo','Beso'),[2,5,7],
     'Regula el arrastre de cada toma del anuncio. Cuenta las perforaciones intactas. Las rasgadas se anotaron en el total y debes descontarlas.',
     'Calcula por separado el total menos las rotas de cada imagen. Después lee los nombres de las ruedas.',
     'Las perforaciones cambian según la toma. Pasa el recuento al palco con el nombre de la imagen, el total y las rotas.',
     ['Beso 9 · rotas 2','Azul 5 · rotas 3','Rojo 6 · rota 1']);
 }
 if(id===27 && i===1){
   set('camara','palco','cine');
   play('A',lights('Farol','Rueda','Portal','Cristal','Palco'),[2,0,3,1,4],
     'Dibuja la trayectoria de los destellos en la copia proyectada, empezando por el portal. La tira que tiene tu pareja salió del proyector marcha atrás.',
     'El reflejo que la otra persona ve en último lugar es el primero que verás tú.',
     'La cola de película brilla en cinco puntos al pasar el dedo por ella. Lee sus nombres según van apareciendo, sin compensar el rebobinado.',
     ['Palco','Rueda','Cristal','Farol','Portal']);
   play('B',route(22),[22,17,16,11,6,7,8,3],
     'Desde C5 sigue el reflejo de la cámara en los cristales de los coches. Compensa el espejo cambiando solo izquierda por derecha y derecha por izquierda.',
     'Conserva las flechas verticales. La primera desviación horizontal en tu tablero te lleva a la columna B.',
     'Desde el palco, el brillo del objetivo se desplaza por el escaparate. Dicta el reflejo sin corregir la orientación.',
     ['↑','→','↑','↑','←','←','↑']);
 }
 return x;
}
