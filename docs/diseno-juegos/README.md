# Registro de pruebas cooperativas

Cada uno de los 48 juegos tiene un guion descargable. El inventario enlaza cada prueba con su juego, conserva la acción concreta de los dos puestos cuando está documentada y permite comparar diseños que piden a los jugadores hacer lo mismo.

[Abrir el inventario completo (CSV)](registro-pruebas.csv) · [Consultar las familias, coincidencias y criterios de alta](MECANICAS.md) · [Descargar el guion de la Sala de Ada](guiones/01-sala-de-ada.pdf)

## Cobertura de los guiones

| Temporada | Juegos | Principales | Retos opcionales | Instrumentos adicionales | Misiones opcionales | Estaciones Sala de Ada | Deducción de la sala | Variantes propuestas | Filas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Código Valdemar | 12 | 70 | 12 | 0 | 4 | 6 | 1 | 12 | 105 |
| La ruta prohibida | 12 | 60 | 12 | 0 | 0 | 0 | 0 | 12 | 84 |
| El tercer jugador | 12 | 60 | 12 | 0 | 0 | 0 | 0 | 12 | 84 |
| La ira de Ra | 12 | 60 | 12 | 1 | 0 | 0 | 0 | 12 | 85 |
| Total | 48 | 250 | 48 | 1 | 4 | 6 | 1 | 48 | 358 |

Las 250 pruebas principales, los 48 retos opcionales, el instrumento adicional, las cuatro misiones, las seis estaciones y la deducción final suman 310 entradas de juego. A ellas se añaden 48 variantes propuestas, una por título. El analizador del limo del juego 37 cuenta una vez como instrumento. El guion ampliado de la mansión sustituye la ficha breve del juego 01.

## Cómo leer una fila

La referencia conserva el número del juego y la posición dentro de su clase. Por ejemplo, `01-P12` identifica la duodécima prueba principal de la mansión. Las letras X, I, M, S, D y V identifican, respectivamente, reto opcional, instrumento adicional, misión opcional, estación de la Sala de Ada, deducción final de la sala y variante propuesta.

Las columnas **tipo_especifico** y **accion** conservan el mecanismo y la maniobra descritos en la ficha. **familia**, **clave_operacion** y **operacion_normalizada** permiten comparar títulos. **otros_juegos_con_la_operacion** cuenta los demás títulos que usan esa clave, incluidas las propuestas. El CSV utiliza comas y codificación UTF-8.

Las columnas de alcance indican si los papeles y el intercambio proceden de esa prueba, son un reparto editorial o describen el juego en general. Una celda de condición vacía indica que la ficha solo documenta la acción y su consecuencia. Las rutas de **fuentes** parten de la raíz del repositorio del juego. El estado identifica la evidencia de diseño o de implementación disponible en los guiones.

## Las misiones opcionales de la mansión

| Ref. | Misión | Intercambio y avance | Resultado |
| --- | --- | --- | --- |
| 01-M01 | Un refugio para Nox | A explica que Nox sigue la tela y retrocede ante el metal. B comunica que hay huellas bajo la pata del banco que da a la ventana. Con ambos datos, B traza el recorrido y A decide qué acceso al refugio debe quedar libre. | Nox entra y deja ver la llave. La misión concede una llave una sola vez. El capítulo principal continúa desde el mismo punto. |
| 01-M02 | El diario de Ada | B describe el desgarro para que A pueda fijar la plantilla en la orientación correcta. A le devuelve, en orden, las tres marcas que dejan ver las perforaciones. | La anotación de Ada vuelve a leerse. El hallazgo se guarda en el álbum y concede una sola llave. |
| 01-M03 | El jardín de los injertos | A comunica qué nudo ha marcado en cada ensayo. B le devuelve qué rama lleva ahora la cinta y qué ha quedado en ella. Así pueden seguir la misma rama en el árbol joven y el adulto. | El injerto del limonero recupera su etiqueta y el hallazgo del jardín concede una llave una sola vez. |
| 01-M04 | La habitación oculta | A describe la mitad del sello. B identifica el sobre compatible, pide la altura de su ventana y comunica el trazo que distingue el envío. A solo puede reconocer el resguardo correcto con esa descripción. | Dentro hay dos llaves cosidas al recado. Ada pide a Elías que los niños de la fotografía se esperen. Eligió el correo del muro después de oír su propia voz en la radio antes de haber hablado. Las dos llaves se reciben una sola vez. |

## Las seis estaciones de la Sala de Ada

Podéis empezar por cualquier mesa. Cada una aporta un hallazgo al parte de la tormenta. Con los seis se abre la deducción final. En pareja se reparten los puestos A y B. En solitario, la misma persona alterna entre ambos.

Cada mesa aporta una prueba y cero llaves. El cierre concede una sola llave por persona y ámbito de juego. Quien ya cobró alguna llave de esta sala conserva su saldo y puede descubrir el desenlace sin un nuevo abono. En el CSV, las dos columnas de abono de la Sala de Ada se aplican a estas siete referencias.

Las estaciones pertenecen al caso 01. Se registran por separado el reto «Dos vagonetas, un mando» (01-X01), las cuatro misiones de la mansión (01-M01 a 01-M04) y la variante propuesta (01-V01). [Leer el guion de las seis estaciones](guiones/01-sala-de-ada.pdf).

| Ref. | Estación | Qué intercambian los jugadores | Llaves |
| --- | --- | --- | --- |
| 01-S01 | El archivo cifrado | B facilita a A el motivo, la letra y los signos. A devuelve «LINO AZUL». B abre el sobre de lino con pespunte azul y dicta los cinco signos del segundo pliego para que A lea el escondite. | 0 |
| 01-S02 | El relojero de Valdemar | B comunica a A cuántos pulsos sobran o faltan. Al principio el reloj llega a 16 y el patrón a 12. A relaciona esos cuatro pulsos de más con las dos divisiones que debe alargar y repite la marcha. | 0 |
| 01-S03 | El museo de las sombras | A describe los dos apoyos y las tres rayas. B identifica la lente de Fresnel y devuelve el número 27. A abre ese vale y lee el encargo destinado al torrero. | 0 |
| 01-S04 | Las cartas de Ada | B localiza el final que nombra la fotografía y comunica a A que quedó bajo la campana de cristal. A lee el comienzo de esa misma hoja y comunica a B que ocurrió antes de que sonara la campana del patio. | 0 |
| 01-S05 | El jardín olvidado | B pide cuatro litros en la grava y dos en los juncos. Cuando se alcanza el nivel, A comunica si ha subido la garza o la rueda. B relaciona esa figura con la mirilla del umbral o la del muro. | 0 |
| 01-S06 | El espejo imposible | B comunica menos dos en la muesca izquierda y más dos en la derecha. A calcula cuatro divisiones de separación, elige el tope oblicuo y deja pasar el haz. B puede entonces ver seis pétalos alrededor de un punto. | 0 |

### 01-D01 · El parte de la tormenta

Resolved en orden los tres folios. En cada uno, vinculad un original con el detalle de un testimonio y firmad la conclusión que ambos registros permiten sostener. B comunica a A el detalle que figura en el testimonio. A devuelve el dato de su propia fuente. Con los dos, B distingue la conclusión documentada de lo que habría que suponer. Las dos casas firman el parte y dejan en blanco la hora del destello. Quien nunca cobró una llave de esta sala en ese ámbito recibe una. Quien ya la cobró conserva su saldo y descubre el mismo desenlace.

## Guiones por temporada

### Código Valdemar

| N.º | Guion PDF | Pruebas principales | Opcionales | Estaciones Sala de Ada | Deducción de la sala | Variantes propuestas |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | [El secreto de los dos mundos](guiones/01.pdf) | 15 | 5 | 6 | 1 | 1 |
| 02 | [Hotel Medianoche](guiones/02.pdf) | 5 | 1 | 0 | 0 | 1 |
| 03 | [Cita en otra vida](guiones/03.pdf) | 5 | 1 | 0 | 0 | 1 |
| 04 | [Frecuencia 23:17](guiones/04.pdf) | 5 | 1 | 0 | 0 | 1 |
| 05 | [El Consejo de la Isla](guiones/05.pdf) | 5 | 1 | 0 | 0 | 1 |
| 06 | [La subasta de los objetos perdidos](guiones/06.pdf) | 5 | 1 | 0 | 0 | 1 |
| 07 | [El negativo número 13](guiones/07.pdf) | 5 | 1 | 0 | 0 | 1 |
| 08 | [El jardín de las promesas](guiones/08.pdf) | 5 | 1 | 0 | 0 | 1 |
| 09 | [La casa de las dos herencias](guiones/09.pdf) | 5 | 1 | 0 | 0 | 1 |
| 10 | [El banquete de las sillas vacías](guiones/10.pdf) | 5 | 1 | 0 | 0 | 1 |
| 11 | [La partida que nadie ganó](guiones/11.pdf) | 5 | 1 | 0 | 0 | 1 |
| 12 | [La oficina de los finales pendientes](guiones/12.pdf) | 5 | 1 | 0 | 0 | 1 |

### La ruta prohibida

| N.º | Guion PDF | Pruebas principales | Opcionales | Estaciones Sala de Ada | Deducción de la sala | Variantes propuestas |
| --- | --- | --- | --- | --- | --- | --- |
| 13 | [Las tres bocas del estuario](guiones/13.pdf) | 5 | 1 | 0 | 0 | 1 |
| 14 | [El observatorio que perdió el norte](guiones/14.pdf) | 5 | 1 | 0 | 0 | 1 |
| 15 | [El jardín de las lluvias prestadas](guiones/15.pdf) | 5 | 1 | 0 | 0 | 1 |
| 16 | [El tren bajo la montaña](guiones/16.pdf) | 5 | 1 | 0 | 0 | 1 |
| 17 | [La puerta de las cien sombras](guiones/17.pdf) | 5 | 1 | 0 | 0 | 1 |
| 18 | [El mercado de los pesos huecos](guiones/18.pdf) | 5 | 1 | 0 | 0 | 1 |
| 19 | [Las voces del puente colgante](guiones/19.pdf) | 5 | 1 | 0 | 0 | 1 |
| 20 | [La cámara de la marea quieta](guiones/20.pdf) | 5 | 1 | 0 | 0 | 1 |
| 21 | [La biblioteca de las semillas](guiones/21.pdf) | 5 | 1 | 0 | 0 | 1 |
| 22 | [El espejismo de las dos caravanas](guiones/22.pdf) | 5 | 1 | 0 | 0 | 1 |
| 23 | [El teatro de los vientos](guiones/23.pdf) | 5 | 1 | 0 | 0 | 1 |
| 24 | [La última casilla de ámbar](guiones/24.pdf) | 5 | 1 | 0 | 0 | 1 |

### El tercer jugador

| N.º | Guion PDF | Pruebas principales | Opcionales | Estaciones Sala de Ada | Deducción de la sala | Variantes propuestas |
| --- | --- | --- | --- | --- | --- | --- |
| 25 | [El huésped del azogue](guiones/25.pdf) | 5 | 1 | 0 | 0 | 1 |
| 26 | [La última risa de la feria](guiones/26.pdf) | 5 | 1 | 0 | 0 | 1 |
| 27 | [La función de los ausentes](guiones/27.pdf) | 5 | 1 | 0 | 0 | 1 |
| 28 | [Las cartas bajo la lengua](guiones/28.pdf) | 5 | 1 | 0 | 0 | 1 |
| 29 | [El turno de las sombras](guiones/29.pdf) | 5 | 1 | 0 | 0 | 1 |
| 30 | [La frecuencia de los jueves](guiones/30.pdf) | 5 | 1 | 0 | 0 | 1 |
| 31 | [La casa que cabe en un cajón](guiones/31.pdf) | 5 | 1 | 0 | 0 | 1 |
| 32 | [Los pasajeros de la niebla](guiones/32.pdf) | 5 | 1 | 0 | 0 | 1 |
| 33 | [El jardín de los nombres prestados](guiones/33.pdf) | 5 | 1 | 0 | 0 | 1 |
| 34 | [El último toque de vísperas](guiones/34.pdf) | 5 | 1 | 0 | 0 | 1 |
| 35 | [La voz del fondo](guiones/35.pdf) | 5 | 1 | 0 | 0 | 1 |
| 36 | [Quien cierra el padrón](guiones/36.pdf) | 5 | 1 | 0 | 0 | 1 |

### La ira de Ra

| N.º | Guion PDF | Pruebas principales | Opcionales | Estaciones Sala de Ada | Deducción de la sala | Variantes propuestas |
| --- | --- | --- | --- | --- | --- | --- |
| 37 | [La barca que remontó la noche](guiones/37.pdf) | 5 | 2 | 0 | 0 | 1 |
| 38 | [La hora robada al sol](guiones/38.pdf) | 5 | 1 | 0 | 0 | 1 |
| 39 | [El nombre bajo la cal](guiones/39.pdf) | 5 | 1 | 0 | 0 | 1 |
| 40 | [El sello de las vendas azules](guiones/40.pdf) | 5 | 1 | 0 | 0 | 1 |
| 41 | [Las siete puertas del oeste](guiones/41.pdf) | 5 | 1 | 0 | 0 | 1 |
| 42 | [La noche de las estrellas inmóviles](guiones/42.pdf) | 5 | 1 | 0 | 0 | 1 |
| 43 | [El perfume que volvió con la crecida](guiones/43.pdf) | 5 | 1 | 0 | 0 | 1 |
| 44 | [El juicio de los fragmentos](guiones/44.pdf) | 5 | 1 | 0 | 0 | 1 |
| 45 | [La galería que contesta](guiones/45.pdf) | 5 | 1 | 0 | 0 | 1 |
| 46 | [La barca del sol partido](guiones/46.pdf) | 5 | 1 | 0 | 0 | 1 |
| 47 | [La sombra que dejó la reina](guiones/47.pdf) | 5 | 1 | 0 | 0 | 1 |
| 48 | [Cuando despierte el disco](guiones/48.pdf) | 5 | 1 | 0 | 0 | 1 |
