# Mecánicas y coincidencias entre juegos

[Volver al índice de guiones](README.md) · [Abrir las 358 filas del inventario](registro-pruebas.csv)

## Qué se compara

Cada fila tiene una técnica específica copiada de la ficha y una operación normalizada que describe la acción decisiva para avanzar. En una prueba compuesta, la clave corresponde a la acción que establece el resultado. Las otras acciones siguen visibles en la maniobra, los papeles y la condición de avance. Las familias reúnen operaciones afines, por ejemplo, girar una pieza, invertir una vista y superponer dos planos pertenecen a espacio, orientación y óptica.

Una coincidencia de **tipo específico** requiere el mismo texto tras ignorar mayúsculas, tildes, signos y espacios duplicados. Una coincidencia de **operación** exige la misma clave en dos juegos distintos. La cuenta por juego excluye repeticiones internas del mismo título. Las propuestas intervienen en la comparación para que una idea reservada siga visible al diseñar otra.

Se han documentado **355 tipos específicos distintos**, distribuidos en **51 operaciones** y **10 familias**. Hay **3 tipos específicos** que reaparecen en juegos distintos y **46 operaciones** compartidas entre juegos. Estas cifras se pueden reproducir agrupando el CSV por tipo normalizado y clave de operación, respectivamente.

## Coincidencias de tipo específico

| Tipo de la ficha | Juegos | Referencias y pruebas |
| --- | --- | --- |
| Reconstrucción espacial | 2 | 03-V01 «El andén dibujado de memoria» · 25-P01 «El calco de las puertas» |
| Corrección horaria | 2 | 16-P02 «Pon en hora el reloj del puesto B» · 31-P03 «El reloj del taller» |
| Equilibrio de cargas | 2 | 37-X01 «Pasajeros de barro» · 46-P03 «Equilibrar la cubierta» |

## Acciones que tienden a repetirse

Estas comparaciones muestran qué exige realmente cada prueba. La condición de avance y el intercambio entre los puestos permiten valorar la diferencia de diseño.

| Operación | Pruebas que se pueden comparar | Qué revisar |
| --- | --- | --- |
| Corregir un desfase | 16-P02 «Pon en hora el reloj del puesto B» · 31-P03 «El reloj del taller» · 25-P03 «El contador de la cámara» | Las dos primeras fichas usan el tipo «Corrección horaria». La tercera expresa la corrección en segundos. Comprobar quién aporta la referencia y qué decisión permite la lectura corregida. |
| Invertir una vista | 14-P04 «Proyecta el negativo» · 22-P01 «Voltea el perfil de los carros» · 26-P01 «La vuelta al carrusel» | Transformación geométrica, reflexión de perfiles e inversión de imagen tienen rótulos distintos. Comprobar qué lado ve el original y quién confirma la orientación. |
| Trabajar con peso y equilibrio | 18-P03 «Equilibra el lote» · 32-X01 «Reto extra · El equipaje al peso» · 37-X01 «Pasajeros de barro» · 46-P03 «Equilibrar la cubierta» | Las dos últimas fichas llaman a su operación «Equilibrio de cargas». Comparar las piezas disponibles y el criterio de equilibrio antes de reutilizar el mismo reparto de cargas. |
| Alinear capas | 01-P06 «Las dos placas de vidrio» · 01-M02 «El diario de Ada» · 39-X01 «El juego de la banda tejida» | En el diario de Ada, B entrega primero la posición del desgarro y recibe de A tres marcas para restaurar tres filas. Ese doble intercambio distingue el secante de otros ejercicios de superposición. |

## Recuento por familia

| Familia | Principales | Opcionales¹ | Estaciones Sala de Ada | Deducción de la sala | Variantes | Total | Juegos distintos |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Documentación y reconstrucción de hechos | 63 | 1 | 1 | 1 | 4 | 70 | 41 |
| Espacio, orientación y óptica | 36 | 12 | 1 | 0 | 15 | 64 | 32 |
| Tiempo, secuencia y sincronización | 46 | 7 | 0 | 0 | 5 | 58 | 36 |
| Observación y comparación de indicios | 29 | 3 | 0 | 0 | 2 | 34 | 24 |
| Sonido, señales y códigos | 17 | 6 | 1 | 0 | 7 | 31 | 16 |
| Medición y calibración | 14 | 6 | 1 | 0 | 4 | 25 | 15 |
| Experimentos y causalidad | 11 | 2 | 1 | 0 | 8 | 22 | 14 |
| Rutas y conexiones | 18 | 1 | 0 | 0 | 2 | 21 | 18 |
| Inventario, transmisión y montaje | 11 | 4 | 1 | 0 | 1 | 17 | 11 |
| Restricciones y recursos | 5 | 11 | 0 | 0 | 0 | 16 | 12 |

¹ Incluye los retos opcionales, las misiones de la mansión y el instrumento adicional de la excavación.

## Cómo se distinguen las estaciones del caso 01

| Ref. | Estación | Operación normalizada | Mecánica específica | Condición de éxito |
| --- | --- | --- | --- | --- |
| 01-S01 | El archivo cifrado | Descifrar o acusar recibo de un mensaje | Descifrado con disco de sustitución y selección de un sobre por materia y costura | Se han fijado los aros, anotado «LINO AZUL» y abierto el sobre correcto. A completa la nota con «ATRIL». |
| 01-S02 | El relojero de Valdemar | Calibrar una lectura con un patrón | Regulación de un péndulo por comparación de pulsos en una tira de registro | Con el regulador ajustado, las dos series marcan 0, 6 y 12. B levanta la nueva tira y certifica la coincidencia. |
| 01-S03 | El museo de las sombras | Seguir procedencia, entrega o custodia | Reconstrucción de un préstamo mediante improntas de vitrina, catálogo y vale | Tras observar con ambas luces e identificar la lente, A consulta el vale 27 y registra el faro como destino. |
| 01-S04 | Las cartas de Ada | Encajar o superponer fragmentos | Restauración de tres cartas por perfiles de rotura y anotación cruzada de lugar y momento | Las tres hojas están restauradas. A registra «Bajo la campana de cristal» y B registra «Antes de la campana del patio». Las dos anotaciones completan la ficha. |
| 01-S05 | El jardín olvidado | Ensayar circulación de agua, presión o nivel | Aforo de dos bancales por trasvases y observación de la descarga por una mirilla | Ambos bancales están sondados y tienen sus volúmenes exactos. Durante la descarga, B observa por la mirilla que corresponde al testigo del ensayo. |
| 01-S06 | El espejo imposible | Dirigir o reconstruir luz y sombras | Alineación de un espejo por desplazamiento de la mancha luminosa y lectura de un relieve | Las dos lecturas están registradas, A ha fijado el tope oblicuo y B abre el postigo de la roseta. |

### 01-D01 · Deducción final con los seis hallazgos

Redacción de un parte mediante tres cotejos de fuentes y conclusiones justificadas. Con los seis hallazgos reunidos, quedan validadas la aportación de A y la firma de B en cada uno de los tres cotejos. Cada mesa aporta una prueba y cero llaves. El cierre concede una sola llave por persona y ámbito de juego. Quien ya cobró alguna llave de esta sala conserva su saldo y puede descubrir el desenlace sin un nuevo abono.

| Folio | Fuentes del cotejo | Qué puede sostenerse por escrito |
| --- | --- | --- |
| Lo que se salvó del agua | Cartas y jardín | Ada guardó la fotografía bajo la campana antes de que sonara la del patio. El aliviadero mantuvo secos los sobres del semillero. Su contenido queda sin identificar. |
| A quién iba destinado el auxilio | Archivo y museo | La lista del ala norte sirvió para preparar la evacuación. La lente se envió al faro para orientar al barco de socorro. Los documentos dejan sin identificar a quienes llegaron a embarcar. |
| El lugar del destello en la noche | Relojero y espejo | El golpe precedió al cristal y el destello llegó a la ventana de Ada. Queda por situar esa luz antes, entre o después de los dos sucesos. |

## Diccionario de operaciones

La clave es estable y puede filtrarse directamente en el CSV. El ejemplo identifica una de las filas que la utiliza.

| Clave | Familia | Acción decisiva | Entradas de juego | Propuestas | Juegos distintos | Ejemplo |
| --- | --- | --- | --- | --- | --- | --- |
| rasgos | Observación y comparación de indicios | Reconocer un motivo por rasgos visibles | 6 | 0 | 6 | 01-P01 |
| huellas | Observación y comparación de indicios | Contrastar huellas, marcas o desgaste | 11 | 1 | 11 | 01-M01 |
| imagen | Observación y comparación de indicios | Examinar o comparar imágenes | 3 | 1 | 2 | 02-P03 |
| muestras | Observación y comparación de indicios | Identificar o emparejar muestras | 9 | 0 | 6 | 15-P01 |
| inspeccion | Observación y comparación de indicios | Inspeccionar un objeto o sección | 3 | 0 | 3 | 03-P01 |
| perspectiva | Espacio, orientación y óptica | Reconstruir una posición o punto de vista | 13 | 3 | 12 | 03-X01 |
| espejo | Espacio, orientación y óptica | Invertir una vista o un eje | 8 | 0 | 7 | 03-P03 |
| rotar | Espacio, orientación y óptica | Girar una pieza o un puntero | 7 | 0 | 7 | 09-X01 |
| superponer | Espacio, orientación y óptica | Alinear dos capas por sus referencias | 9 | 5 | 11 | 01-P06 |
| proyectar | Espacio, orientación y óptica | Dirigir o reconstruir luz y sombras | 6 | 6 | 9 | 01-S06 |
| cuadricula | Espacio, orientación y óptica | Localizar por coordenadas o referencias cruzadas | 6 | 1 | 6 | 11-P01 |
| desfase | Tiempo, secuencia y sincronización | Corregir una lectura aplicando un desfase | 12 | 1 | 12 | 05-P01 |
| ventana | Tiempo, secuencia y sincronización | Comparar ventanas temporales o ciclos | 4 | 0 | 3 | 20-P02 |
| orden | Tiempo, secuencia y sincronización | Ordenar piezas o hechos por continuidad | 24 | 1 | 21 | 03-P04 |
| estratos | Tiempo, secuencia y sincronización | Ordenar capas por su superposición | 5 | 1 | 5 | 09-P04 |
| intervalo | Tiempo, secuencia y sincronización | Medir una duración o un intervalo | 5 | 0 | 5 | 13-X01 |
| simultaneo | Tiempo, secuencia y sincronización | Coordinar en tiempo dos accionamientos | 3 | 2 | 4 | 01-P15 |
| ruta | Rutas y conexiones | Seguir u ordenar tramos de un recorrido | 9 | 1 | 9 | 03-P02 |
| red | Rutas y conexiones | Reconstruir conexiones entre puestos | 1 | 0 | 1 | 19-P03 |
| conmutar | Rutas y conexiones | Conmutar vías, retornos o líneas | 5 | 1 | 5 | 02-P01 |
| conducto | Rutas y conexiones | Recorrer un conducto bajo condiciones dadas | 4 | 0 | 4 | 15-P03 |
| escucha | Sonido, señales y códigos | Comparar señales o grabaciones | 9 | 0 | 8 | 04-P01 |
| eco | Sonido, señales y códigos | Determinar el origen o retorno de un sonido | 3 | 3 | 5 | 19-P02 |
| ritmo | Sonido, señales y códigos | Reconstruir un patrón rítmico | 6 | 0 | 6 | 04-X01 |
| codigo | Sonido, señales y códigos | Descifrar o acusar recibo de un mensaje | 4 | 0 | 2 | 01-P08 |
| emision | Sonido, señales y códigos | Emitir una señal para que otro puesto actúe | 1 | 4 | 5 | 01-P07 |
| frecuencia | Sonido, señales y códigos | Distinguir o sintonizar frecuencias | 1 | 0 | 1 | 23-P02 |
| escala | Medición y calibración | Convertir medidas entre escalas | 4 | 1 | 4 | 20-P01 |
| calibrar | Medición y calibración | Calibrar una lectura con un patrón | 6 | 1 | 4 | 01-P04 |
| peso | Medición y calibración | Calcular tara, masa o equilibrio | 11 | 2 | 9 | 13-P04 |
| ensamblar | Inventario, transmisión y montaje | Ensamblar piezas según su ajuste | 4 | 0 | 4 | 17-P01 |
| fragmentos | Inventario, transmisión y montaje | Encajar o superponer fragmentos | 6 | 0 | 6 | 01-S04 |
| intercambio | Inventario, transmisión y montaje | Intercambiar, transportar o entregar un objeto | 3 | 0 | 1 | 01-P09 |
| manipular | Inventario, transmisión y montaje | Accionar un mecanismo por sus efectos | 2 | 1 | 3 | 10-V01 |
| combinar | Inventario, transmisión y montaje | Combinar objetos para una acción posterior | 1 | 0 | 1 | 01-P03 |
| documentos | Documentación y reconstrucción de hechos | Cotejar dos fuentes documentales | 21 | 1 | 21 | 01-P14 |
| custodia | Documentación y reconstrucción de hechos | Seguir procedencia, entrega o custodia | 12 | 1 | 12 | 01-S03 |
| atribuir | Documentación y reconstrucción de hechos | Atribuir una marca, documento o acción | 6 | 0 | 6 | 06-P05 |
| fechar | Documentación y reconstrucción de hechos | Datar por indicios o registros | 4 | 0 | 4 | 04-P02 |
| informe | Documentación y reconstrucción de hechos | Elegir o redactar una conclusión respaldada | 11 | 0 | 11 | 01-D01 |
| texto | Documentación y reconstrucción de hechos | Restituir un texto o inscripción | 4 | 0 | 4 | 08-P05 |
| testigo | Documentación y reconstrucción de hechos | Obtener y contrastar un testimonio | 4 | 2 | 5 | 01-P02 |
| archivo | Documentación y reconstrucción de hechos | Localizar un registro por sus referencias | 4 | 0 | 4 | 06-P01 |
| caudal | Experimentos y causalidad | Ensayar circulación de agua, presión o nivel | 6 | 2 | 6 | 01-P05 |
| ensayo | Experimentos y causalidad | Variar una condición y observar su efecto | 3 | 3 | 4 | 01-P10 |
| vector | Experimentos y causalidad | Reconstruir un movimiento por fuerzas o derivas | 2 | 1 | 2 | 11-P03 |
| relevo | Experimentos y causalidad | Transmitir una acción entre puestos | 3 | 2 | 5 | 17-P03 |
| distribuir | Restricciones y recursos | Asignar piezas a posiciones con restricciones | 4 | 0 | 3 | 02-X01 |
| presupuesto | Restricciones y recursos | Administrar un recurso limitado | 8 | 0 | 6 | 05-P04 |
| estrategia | Restricciones y recursos | Elegir una jugada anticipando el resultado | 1 | 0 | 1 | 11-X01 |
| cadena | Restricciones y recursos | Encadenar piezas o intercambios por compatibilidad | 3 | 0 | 3 | 22-X01 |

## Cómo registrar una nueva prueba

1. Identifica el juego y la clase. Asigna una referencia libre dentro de esa clase y conserva las referencias que ya estén citadas en los guiones.

2. Describe la maniobra con un verbo y un objeto. Anota qué ve o manipula A, qué ve o manipula B, qué información u objeto pasa de uno a otro y qué debe quedar resuelto. Indica cuándo el reparto solo está documentado para el juego completo.

3. Conserva el nombre específico del mecanismo y selecciona en el diccionario la operación que determina el avance. Una operación nueva necesita un verbo distinto respaldado por la acción del jugador y una descripción que permita reconocerla en otras pruebas.

4. Busca primero el tipo específico y después la clave de operación. Al revisar también las variantes, compara la entrada más cercana por referencia, secuencia de acciones, reparto entre puestos y condición de éxito. Cuando coincidan los tres últimos elementos, registra la posible duplicación y qué cambio de juego la resolverá. Un cambio de nombre o de atrezo conserva la coincidencia.

5. Incorpora la fuente, el estado y el enlace al guion. Cuando la propuesta se implemente, conserva el historial y actualiza su clasificación para que una misma prueba no sume dos veces. Recalcula los totales y comprueba el enlace al PDF.
