# Próxima tarea El arranque de 17 segundos

Estado: **preparado para producir; vídeo y audio pendientes**. Runway está autenticado con la cuenta de Nathalie, pero el plan Free observado bloquea ambas generaciones. Retomar después del cambio de plan y de comprobar el acceso y el saldo.

## Resultado que se va a realizar

Vera contesta una llamada, bebe café y oye la misma toma de su voz mientras tiene la boca ocupada. La narración aparece sobre su reacción; el negro y el título entran después. Es el comienzo del episodio aprobado, no una historia nueva.

| Tiempo de montaje | Plano | Imagen | Sonido |
|---|---|---|---|
| 00:00–00:02 | P01 | Mano izquierda que descuelga la centralita; rótulo pequeño FICCIÓN ORIGINAL. | El timbre termina al descolgar. |
| 00:02–00:05 | P02 | Boca visible; auricular en la izquierda y taza en la derecha, aún lejos de los labios. | Vera: «Estoy aquí. Le escucho.» Conservar respiración y roce de manga. |
| 00:05–00:09 | P03 | Vera bebe; la taza ocupa su boca. | Copia exacta de la toma anterior desde el teléfono. |
| 00:09–00:14 | P04 | Baja la taza y escucha. Mantiene el teléfono en la misma mano. | Narración: «Yo tenía la boca llena de café.» |
| 00:14–00:17 | P05 | Negro y título NO ME DEJES EN ESPERA. | Final del aire grabado y lluvia distante. |

Estos intervalos fijan la intención del montaje. Deben comprobarse con las tomas reales; no ralentizar sistemáticamente la voz para rellenar tiempo.

## Archivos que usar

- [Guion, secuencia 01](../guion/guion_audiovisual_v2.json).
- [Texto de Vera para la secuencia 01](../voces/S01_VERA.txt).
- [Índice de grabación](../voces/indice_de_grabacion.json).
- [Tomas fuente y ecos](../voces/tomas_fuente_y_ecos.json): `v_presencia`, `r_presencia_1` y `ROCE_VERA_01`.
- [Instrucciones P01 a P05](../prompts/planos_clave.json).
- [Referencia horizontal de Vera](../referencias/Vera_recepcion_16x9.png).
- [Referencia vertical de Vera](../referencias/Vera_cafe_9x16.png), reservada para la composición del Short; no sustituye automáticamente al plano horizontal.

## Secuencia de realización

1. Consultar plan, saldo y capacidades sin generar. Comprobar el coste aplicable a las operaciones elegidas; no ejecutar compras ni recargas desde el repositorio.
2. Elegir la voz de Vera y obtener por separado la frase original y la narración. Guardar la toma original limpia; construir el eco copiando esa toma, incluida su huella sonora, sin volver a sintetizar la frase.
3. Preparar P01 a P04 con la identidad y el vestuario de referencia. Para P02, confirmar una vía real de sincronía con audio propio; Character Script to Video es una opción en la web si la conexión no expone esa función.
4. Crear P05 como rótulo de montaje. No necesita una generación de vídeo para representar un fondo negro con texto.
5. Montar las voces, la copia telefónica, los ambientes y la imagen. Comprobar que durante el eco Vera bebe y no articula las palabras.
6. Guardar el arranque aceptado y sus fuentes en almacenamiento duradero. Anotar ubicación, tomas utilizadas, versión, duración medida y consumo observado en `docs/continuidad.md` antes de continuar.

## Criterios de cierre

- La contradicción se entiende en imagen y sonido sin una explicación añadida.
- La toma repetida conserva palabras, respiración y roce idénticos.
- La boca se ve al pronunciar la frase original y permanece ocupada durante el eco.
- Rostro, vestuario, manos, cable y taza conservan continuidad entre planos.
- La narración se oye sobre la reacción; el título entra después.
- El montaje se revisa a velocidad normal y se registra su duración real.

El arranque no se publica automáticamente al terminar. El siguiente bloque se decide a partir del material aceptado y del alcance de producción acordado.
