# La Última Pieza Vídeos de YouTube

Proyecto de producción audiovisual de **La Última Pieza**, guardado en la carpeta `youtube/` de `Nathalie-Duran/laultimapieza`, rama `la-ultima-pieza`. Conserva el trabajo del canal y el punto desde el que continuar cada episodio.

El repositorio de destino es público: los guiones, sus desenlaces y las referencias de esta carpeta son visibles en GitHub.

El episodio 01, **No me dejes en espera**, tiene terminado su guion audiovisual, cuatro Shorts, las referencias visuales y el plan de realización. La generación de voz y vídeo está pendiente.

## Estado actual

La cuenta de Runway de **Nathalie está autenticada**. En la comprobación de esta sesión, el plan **Free bloquea la generación de vídeo y voz**. No se han consumido créditos ni se ha generado un MP4. El siguiente trabajo es producir el **arranque de 17 segundos** después de que Nat cambie el plan y se comprueben de nuevo el acceso y el saldo.

El estado operativo que debe consultarse al retomar el proyecto está en [docs/continuidad.md](docs/continuidad.md). Las condiciones de planes, modelos y precios se verifican en la cuenta antes de consumir créditos; este repositorio no fija una compra ni ejecuta pagos.

## Empezar por aquí

1. Leer [la continuidad del proyecto](docs/continuidad.md).
2. Abrir [el documento completo del episodio](entregables/La_Ultima_Pieza_E01_No_me_dejes_en_espera.docx).
3. Seguir [las tareas del arranque de 17 segundos](episodios/01-no-me-dejes-en-espera/produccion/pendientes_17s.md).
4. Mantener los audios fuente de los ecos y registrar qué tomas se aceptan antes de avanzar a la siguiente secuencia.

## Contenido

| Carpeta | Uso |
|---|---|
| `docs/` | Estado confirmado y trazabilidad de los archivos originales. |
| `episodios/01-no-me-dejes-en-espera/guion/` | Guion audiovisual completo en JSON y texto. |
| `episodios/01-no-me-dejes-en-espera/shorts/` | Cuatro guiones verticales completos en JSON y texto. |
| `episodios/01-no-me-dejes-en-espera/referencias/` | Cuatro PNG nativos: Vera, Mateo, encuadre vertical y miniatura. |
| `episodios/01-no-me-dejes-en-espera/prompts/` | Instrucciones de composición y movimiento para 22 planos clave. |
| `episodios/01-no-me-dejes-en-espera/voces/` | Texto por personaje y secuencia, índice de grabación y banco de ecos. |
| `episodios/01-no-me-dejes-en-espera/produccion/` | Métricas, próxima tarea y documentación histórica fechada. |
| `entregables/` | DOCX final revisado de 54 páginas. |

Los **43 archivos del kit final** se conservan una sola vez. Sus rutas, tamaños y huellas SHA-256 están en [el inventario de fuentes](docs/inventario_fuentes.json). No se incluye otro ZIP que vuelva a empaquetarlos.

## Episodio 01

El relato se desarrolla durante una noche en el Hotel Medianoche, con Vera en recepción y Mateo en el turno nocturno. Tiene un desenlace completo. La invitación al juego ofrece **otro misterio del mismo hotel** y no retiene el final del cuento.

| Parámetro | Previsión aprobada |
|---|---:|
| Secuencias | 15 |
| Palabras pronunciadas | 2.874 |
| Narración | 310 palabras |
| Montaje total | 30:00, incluido el cierre editorial |
| Voz | 21:31 |
| Acción sin diálogo | 8:29 |
| Shorts | 36, 35, 39 y 42 segundos |
| Planos clave preparados | 22 |

Los tiempos son objetivos de producción; deben medirse con el audio y el montaje reales.

## Documentación histórica y decisiones vigentes

`produccion/historico/` conserva sin alteraciones el plan, la investigación de plataformas y el LEEME del kit del **29 de noviembre de 2026**. Algunos describen un momento anterior a la autenticación de Runway. Sus precios y disponibilidades son referencias de aquella revisión, no condiciones vigentes garantizadas.

Para el estado de acceso y el siguiente paso, prevalece `docs/continuidad.md`. Para la historia y los diálogos, prevalecen los archivos del guion aprobado. Cualquier cambio creativo posterior debe quedar registrado antes de regenerar voces o planos.

## Separación respecto a la web

Esta carpeta contiene los vídeos y su preparación. Comparte repositorio con la web, pero se mantiene fuera de `web/` y del paquete público de la aplicación. La incorporación de estos materiales no modifica juegos, despliegues, cobros ni configuración del dominio. El vínculo editorial con la experiencia jugable se conserva en el guion y debe comprobarse antes del estreno.

## Archivos de producción y publicación

Las referencias PNG y el DOCX están versionados. `.gitignore` excluye credenciales, cachés y medios generados de gran tamaño, incluidos los MP4 y las pistas de audio. Los resultados aceptados deberán conservarse en un destino duradero y anotarse por toma; no usar una URL temporal como única copia.

La preparación del repositorio no programa publicaciones ni autoriza pagos, cambios de plan o consumo ilimitado. El estreno del episodio y los Shorts se realizará cuando exista un montaje revisado y se decida publicarlo.
