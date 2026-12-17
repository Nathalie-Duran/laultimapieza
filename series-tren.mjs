export default function pruebas({p,orden,dial,rosa,piano,pulso,peso,ruta,cielo}) {
  return [
    [
      p('Marco de la foto|Tira de paisaje|Ventanilla',
        'El cristal devuelve las siluetas de la costa de izquierda a derecha. En el reflejo, el principio del viaje queda a la derecha.',
        'Molino|Barca|Pino|Salina',
        'Orienta la luz de cada apeadero tal como sale en el cristal. El reflejo cambia este por oeste y conserva norte y sur.',
        rosa('Pino|Salina|Molino','712'),'Refleja una sola vez. El noreste queda al noroeste.',true),
      p('Álbum de la línea|Foto de apeadero|Mapa del expreso',
        'El fotógrafo indicó hacia dónde apunta el foco de cada estación. Lee la posición original sin reflejarla.',
        'Molino · O|Pino · NE|Salina · NO',
        'Monta el panorama desde la primera parada hasta la última. Pregunta en qué lado del cristal empieza el viaje y descarta la imagen que sobra.',
        orden('Pino|Faro|Molino|Salina|Barca','3042'),'En la ventanilla hay cuatro siluetas. El álbum tiene una de más.',true)
    ],
    [
      p('Forro de la carta|Medio billete|Pinza del tren',
        'Dos tenazas perforaron el mismo billete. Los huecos con dos mordiscos son de transbordo. Los demás son de paso.',
        'Doble · simple · doble|Simple · simple · doble',
        'El menor solo figura en los tramos que comparten los dos billetes. Marca el primer y último kilómetro en que ambos siguen juntos, con dos cifras cada uno.',
        dial('Inicio 1|Inicio 2|Fin 1|Fin 2','1843'),'Toma la salida más tardía y la llegada más temprana.'),
      p('Libro del revisor|Banda de papel|Perforadora',
        'El revisor anotó el punto donde subió cada pasajero y el lugar donde dejó su asiento. Los valores son kilómetros desde la capital.',
        'Adulto · 12 a 43|Menor · 18 a 65',
        'Copia las perforaciones desde el borde izquierdo. El revisor marca con presión larga cada transbordo y corta cada parada de paso.',
        pulso('101001'),'Pregunta qué mordisco corresponde al cambio de tren. No se repite el golpe aunque haya dos muescas.')
    ],
    [
      p('Cadena del asiento|Eslabón rayado|Fotografía de la consigna',
        'La cadena dejó una raya por baldosa. El primer tramo empieza en la puerta. El último acaba en el mostrador.',
        'Banco a báscula · → ↑ ↑|Báscula a mostrador · ← ↑ →|Puerta a banco · ↑ → →',
        'El llavero del hotel tiene un número por pieza. Pide los números sin enmiendas. Conserva solo la cifra de unidades de cada ficha.',
        dial('Cadena|Caja|Bastón|Pijama','9627'),'Descarta la primera numeración si aparece tachada.'),
      p('Archivo de bultos|Copia de resguardos|Plano de taquillas',
        'Estas son las únicas fichas válidas del equipaje sujeto con cadena. La tinta roja anula las antiguas.',
        'Pijama · 57|Bastón · 32|Caja · 41 tachado, 26 nuevo|Cadena · 19',
        'Reproduce en las baldosas el arrastre de la maleta desde la puerta A5. Pide los tramos y enlázalos por su destino.',
        ruta([20,15,16,17,18,13,8,7,2,3]),'Llega al banco antes de pasar por la báscula. La meta está en la primera fila.')
    ],
    [
      p('Tapa de la caja|Letras de azúcar|Papel de envolver',
        'Las cinco letras se pegaron al papel al cerrar la caja. Se ven desde su reverso. Hay una miga en forma de media luna junto a la última.',
        'R · A · G · O · H',
        'Calcula lo que queda del merengue original. Resta a la caja llena el cartón y las velas que pesaron en la confitería. Reúne cuatro pesas.',
        peso([2,5,11,23,47,95],'0234'),'Separa primero el cartón y luego el juego completo de velas. Empieza por la mayor pesa que quepa.',true),
      p('Mostrador de objetos perdidos|Recibo de confitería|Libro de pedidos',
        'Hay un pesaje del bulto cerrado y otro de los materiales que se devuelven a la tienda. Las velas vienen pesadas juntas.',
        'Caja llena · 132 g|Cartón · 31 g|Velas · 18 g',
        'Recompón la primera palabra del nombre del cliente. El papel está visto desde el reverso. La media luna indica dónde empieza la palabra en el pastel.',
        orden('A|O|R|H|G|S','31402'),'Usa las cinco letras en sentido contrario a la lectura del papel.')
    ],
    [
      p('Puerta del vagón|Cinta de costura|Sombras del bastón',
        'El pomo tiene tres aros. Desde la contera hasta cada aro medimos estas alturas. El bastón estaba extendido.',
        'Latón · 76 cm|Plata · 82 cm|Cobre · 79 cm',
        'El puño se gira cada vez que cambia de mano el personaje. Pide los perfiles de catálogo y gira cada uno media vuelta para representar al actor zurdo.',
        rosa('Luto|Baile|Paseo|Saludo','2635'),'El cambio de mano coloca la punta justo enfrente de su orientación original.'),
      p('Catálogo del teatro|Lámina del viudo|Regla de utilería',
        'Los cuatro grabados muestran la curva del puño con el bastón en la mano derecha.',
        'Paseo · NO|Saludo · NE|Luto · O|Baile · E',
        'Cada aro marca la altura de una escena. ¿Cuántos centímetros hay que extender el bastón desde su posición cerrada de 74 cm para alcanzar cada uno?',
        dial('Cobre|Latón|Plata','528'),'Resta la misma altura cerrada a cada medida. No sumes las extensiones entre sí.')
    ],
    [
      p('Perfil del viudo|Bigote recortado|Espejo del tocador',
        'La peluquera hizo una prueba de luz a cada lado. El círculo del espejo se lee desde la sien derecha en sentido horario.',
        'Sien derecha|Bigote|Mentón|Lunar|Sien izquierda',
        'El actor ensayaba una entrada por cada brochazo. Pide las notas del salón. Toca solo el primer sonido de cada pareja y después repite esos tres sonidos en sentido inverso.',
        piano('250052'),'Toma una nota de cada ensayo. La tercera sonará dos veces seguidas.',true),
      p('Caja de colorete|Cuaderno de ensayos|Retrato de reparto',
        'Cada pareja de notas marca un brochazo y el golpe de la brocha contra el lavabo. Di ambas sin invertir el orden.',
        'Ensayo 1 · Mi, Re|Ensayo 2 · La, Do|Ensayo 3 · Do, Sol',
        'Enlaza los puntos del retrato como se ven fuera del espejo. Empieza en el lunar y recorre el círculo en sentido contrario a la lista. No repitas el lunar.',
        cielo('Mentón|Sien izquierda|Bigote|Lunar|Sien derecha','30241'),'Desde el lunar toma la marca inmediatamente anterior en el espejo. Al llegar al inicio pasa al final.')
    ],
    [
      p('Sobre de la mesa|Carta sin abrir|Vidrio de la ventana',
        'Juli dobló la hoja antes de secarse la firma. Cada flecha enlaza las letras que se mancharon una tras otra en el reverso.',
        'L → J|S → U|O → I|I → L|U → O',
        'Despliega la carta desde la última doblez. Una esquina doblada hacia ti dejó un trazo corto. Una doblada hacia fuera dejó uno largo. Pide la secuencia de doblado.',
        pulso('0110100'),'Empieza por la última doblez del recibo y retrocede una a una.',true),
      p('Recibos de Juli|Papel cebolla|Libro de firmas',
        'Estos recibos iban plegados como la carta. «Dentro» es hacia quien dobla y «fuera» en sentido contrario. Lee desde la primera doblez.',
        'Dentro · dentro|Fuera · dentro|Fuera · fuera · dentro',
        'Reconstruye el orden en que se transfirió la tinta, distinto del orden de las letras al firmar. Usa los seis trazos y todos los enlaces de la carta.',
        orden('L|S|O|I|J|U','152304'),'Empieza por la letra que nunca aparece después de una flecha. Cada mancha conduce a la siguiente.')
    ],
    [
      p('Cartera del actor|Talón de escolta|Lámpara del vagón',
        'La cuenta de Juli recoge el dinero que adelantó y dos gastos. El revisor giró el resto después de pagar el viaje.',
        'Caché · 4300|Escolta · 2750|Billete · 925',
        'Sigue el giro en el orden de los cuños. El sello de la mañana siguiente es el último. Omite las oficinas que rechazaron el envío.',
        orden('Emisora|Correos|Consigna|Taquilla|Central|Hotel','3140'),'Hay tres sellos de la misma noche y uno tras el cambio de día.'),
      p('Caja de estación|Copia de giro|Registro de la emisora',
        'Los sellos son de la noche del viaje y del amanecer siguiente. Dos oficinas rechazaron el envío y tacharon su nombre.',
        'Central · 23.50|Hotel · tachado|Emisora · 06.10|Correos · 23.00|Consigna · tachado|Taquilla · 22.30',
        'Anota la cantidad que se devolvió a la radio después de ambos gastos. La máquina exige cuatro cifras, con un cero a la izquierda si hace falta.',
        dial('Millares|Centenas|Decenas|Unidades','0625'),'El adelanto cubre la escolta y el billete. No añadas ninguna comisión.')
    ]
  ];
}
