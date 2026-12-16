// The original role pair in case-thread-data.json describes the instrument stage.
// Each null marks that stage in the same order as the five desks in ruta-expediciones.js.
// Keep directions separate from evidence, answer keys and persistent game state.
const rolesByStage = {
  13: [
    ['Localiza la marca que distingue este billete del resto de salidas.',
     'Comprueba con tus señales de servicio qué embarque admite esa marca.'],
    ['Señala qué hora indica cada reloj del muelle para el mismo suceso.',
     'Sitúa el paso dentro del turno y comprueba qué canales seguían abiertos.'],
    null,
    ['Anota el peso del bulto y qué más se pesó con él.',
     'Busca qué anotación de entrega encaja con esa pesada.'],
    ['Lee la marca del recibo que permite seguir la valija.',
     'Contrasta esa marca con el justificante de destino. ¿Pueden describir el mismo porte?']
  ],
  14: [
    ['Describe el dibujo que forman las estrellas sin cambiar la orientación del negativo.',
     'Busca el rasgo que distingue esa figura de las demás tomas.'],
    ['Sitúa el comienzo y el final de la exposición en el reloj.',
     'Compara ese intervalo con las tomas que registra el diario.'],
    ['Señala qué huella pasa de una copia a la siguiente.',
     'Ordena las copias a partir de esas huellas. ¿Qué paso no se puede invertir?'],
    null,
    ['Distingue quién firma cada pieza del expediente.',
     'Contrasta las firmas con la secuencia de trabajo antes de atribuir el hallazgo.']
  ],
  15: [
    ['Compara las tiras de humedad. ¿Dónde aparece el primer rastro de agua?',
     'Busca qué entrada podría mojar esa zona antes que las demás.'],
    null,
    ['Sigue las uniones de la canaleta desde la entrada de agua.',
     'Comprueba el orden en que se mojarían las terrazas según cada recorrido.'],
    ['Describe los rastros que dejó el agua en cada terraza.',
     'Busca en las muestras qué condición de riego reproduce cada rastro.'],
    ['Observa dónde se apoya el eje de la rueda y qué podría mover.',
     'Contrasta cada uso posible de la rueda con el reparto de agua que has reconstruido.']
  ],
  16: [
    ['Compara la huella del eje con los ramales posibles.',
     'Busca qué maniobra habría dejado esa huella en la vía.'],
    ['Señala una misma llamada en las dos referencias horarias.',
     'Averigua cuánto hay que corregir el reloj del puesto B y en qué sentido.'],
    null,
    ['Describe la muestra del andén sin ponerle aún un nombre.',
     'Busca qué bultos del manifiesto podrían dejar ese rastro.'],
    ['Relaciona el orden de los vagones con el lugar donde quedó la carga.',
     'Contrasta esa posición con los resguardos antes de sellar el del turno.']
  ],
  17: [
    ['Coloca el calco de la base y describe dónde se apoya el perno.',
     'Comprueba qué orientación del arco conserva esas marcas.'],
    null,
    ['Sitúa a los canteros desde los lugares donde podían ver la señal.',
     'Reconstruye quién debía recibir cada aviso antes de repetirlo.'],
    ['Traslada el contorno de la sombra sin cambiar el punto de apoyo.',
     'Contrasta el borde de la plantilla con la posición de quien observaba el relevo.'],
    ['Señala en la fotografía qué detalle ubica al observador.',
     'Busca qué documento vincula esa posición con el relevo de los aprendices.']
  ],
  18: [
    ['Distingue el peso del lote del peso de la caja vacía.',
     'Comprueba qué pesada incluye el embalaje antes de comparar cifras.'],
    ['Describe la impronta de cada pieza sin asumir que su cifra sea fiable.',
     'Contrasta lo que indica cada sello con las pesadas de control.'],
    null,
    ['Sigue la marca de custodia de un puesto al siguiente.',
     'Coloca cada recibo en esa cadena y localiza cuándo cambia la pesada.'],
    ['Describe el estado del lacre y qué parte del cierre protege.',
     'Relaciona el precinto con los comprobantes de las dos pesadas.']
  ],
  19: [
    null,
    ['Señala en el mapa desde qué puntos se podía oír la segunda señal.',
     'Comprueba qué características de la respuesta permiten elegir entre esos puntos.'],
    ['Traza qué puestos podían comunicarse sin cruzar el puente.',
     'Ordena las tiras de escucha y comprueba qué aviso recibió cada puesto antes de responder.'],
    ['Busca un aviso que permita comparar los relojes de las guardias.',
     'Calcula cuánto tiempo queda entre llamadas tras ajustar las horas.'],
    ['Contrasta cada texto de la placa con la ruta posible por el barranco.',
     'Busca qué parte de la secuencia de voces confirma o contradice esa versión.']
  ],
  20: [
    null,
    ['Localiza el tramo del cuaderno en que cambia el nivel exterior.',
     'Busca qué turno de los guardianes coincide con ese intervalo.'],
    ['Sigue las conexiones entre las pozas y la cámara en el corte de la gruta.',
     'Comprueba qué recorrido permite el paso del agua a los niveles anotados.'],
    ['Distingue las marcas de las jarras antes de ordenar las muestras.',
     'Asocia cada muestra con el turno en que se recogió.'],
    ['Describe dónde termina el borde húmedo y por qué lado pudo escurrir el agua.',
     'Contrasta esa huella con la sucesión de lecturas de los guardianes.']
  ],
  21: [
    ['Distingue los rasgos de la cápsula que sobreviven al prensado.',
     'Compara las descripciones de los sobres con esos rasgos.'],
    ['Sigue el rastro de la semilla desde la muestra original.',
     'Ordena los préstamos y las devoluciones. ¿Qué sobre pudo proceder de cuál?'],
    ['Describe qué señal de cultivo o de injerto distingue una muestra de otra.',
     'Localiza en qué bandeja de ensayo aparece cada señal.'],
    null,
    ['Comprueba qué sobre conserva los rasgos observados en el herbario.',
     'Revisa si su recorrido por las dos aldeas es compatible con los registros.']
  ],
  22: [
    null,
    ['Señala una referencia común a las dos guardias.',
     'Usa esa referencia para traducir una hora al reloj del otro puesto.'],
    ['Mide el recorrido que exige cada interpretación de la carta.',
     'Calcula las provisiones que consumiría cada trayecto y compáralas con el inventario.'],
    ['Busca en los sellos qué marca corresponde a cada paso del sobre.',
     'Ordena esos pasos sin recurrir a las siluetas de la salina.'],
    ['Señala en los acetatos qué detalles permanecen juntos al invertir el perfil.',
     'Contrasta la interpretación de las siluetas con los horarios y el recorrido postal.']
  ],
  23: [
    ['Compara el último compás de las copias de la partitura.',
     'Busca en las indicaciones del apuntador qué final debe contrastarse con el registro.'],
    null,
    ['Describe qué bocas de la cornisa comunican con los tubos elegidos.',
     'Comprueba desde qué dirección debía entrar el viento para alcanzar esas bocas.'],
    ['Sigue el movimiento de la polea y señala qué acciones dependen de otras.',
     'Reconstruye en qué orden cerró la función la compañía y cómo dejó el mecanismo.'],
    ['Describe la posición de las compuertas durante cada ensayo.',
     'Busca en las bandas qué sonido corresponde a cada configuración.']
  ],
  24: [
    ['Describe dónde se concentra el desgaste y en qué dirección corre.',
     'Compara la huella de cada útil del taller con esas marcas.'],
    ['Sitúa las improntas en los bordes del marco y señala cuáles son contiguas.',
     'Contrasta la posición de cada marca con las atribuciones del taller.'],
    ['Identifica los puntos de apoyo de las guías y qué piezas debían estar ya colocadas.',
     'Ordena las operaciones del taller distinguiendo las piezas provisionales de las que permanecen.'],
    null,
    ['Compara qué se ve al centrar los marcos y al desplazarlos.',
     'Busca en el acta qué forma de usar el tablero concuerda con esas observaciones.']
  ]
};

export function routeStageRoles(id, index) {
  return rolesByStage[id]?.[index];
}

