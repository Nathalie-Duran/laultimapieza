// Shared story beats contain no answers or observations reserved for one house.
// A finding belongs in the journal only after that trial has been resolved.
const episodeStory = {
  premise:'En el sobre hay una carta firmada «A.» y una fotografía. Dos niños se dan la mano ante la verja de Valdemar. Una tercera mano apenas entra en el encuadre. En el reverso se lee «Antes de que se separara la casa». Al levantar la vista, las ventanas están encendidas en una Valdemar y tapiadas en la otra. Las separan treinta años.',
  aim:'Seguir el rastro de Ada hasta la cámara de resonancia, reunir las dos Valdemar y recuperar la primera pieza.',
  closing:'Al encajar los dos paneles, la casa vuelve a ocupar un solo lugar. Por primera vez se puede mirar entera la fotografía que puso en marcha la búsqueda.'
};

const beats = {
  arco:{
    lead:'La carta advierte que lo de aquella noche no fue un accidente. Ya en el vestíbulo, se oye pasar una página detrás de una puerta cerrada. A su lado, el llavero de pared tiene cuatro huecos vacíos y un cajetín rotulado «Salón».',
    question:'¿Cómo se abre el cajetín para averiguar quién lee al otro lado de la puerta?',
    finding:'Al encajar el cuarto medallón se abre el cajetín. La llave cae en la bandeja. Gira en la cerradura del salón y alguien deja de pasar páginas.'
  },
  album:{
    lead:'El lector es Elías. Al ver la puerta del salón abierta, levanta el álbum y señala cuatro esquinas vacías. Allí iba la foto de una tarde con su hermana Ada. Treinta años después, la fotografía sigue suelta sobre esa misma mesa.',
    question:'¿Puede Elías reconocer aquella tarde si le devuelven el detalle que falta?',
    finding:'El lugar que recuerda Elías y el dibujo de Ada pertenecen a la misma tarde. Al cerrar el álbum, Elías golpea suavemente el brazo del sillón. Así sonaba el cubo al rozar la piedra del pozo.'
  },
  pozo:{
    lead:'El golpe que recuerda Elías se oye desde el patio. Al asomarse al pozo se distingue algo metálico bajo el torno. Si Ada necesitó volver al interior de la casa aquella noche, la cerradura que le abrió el paso sigue aquí.',
    question:'¿Qué puerta permite seguir el camino desde el patio?',
    finding:'La llave ha salido del pozo y su cerradura ha cedido. En el silencio que deja el torno se oye, detrás de la puerta, un único tictac.'
  },
  reloj:{
    lead:'Tras la puerta hay un reloj detenido. La carta avisaba de que los relojes engañan. Una marca quedó en la esfera y otra en el cristal. Juntas pueden fijar un instante de aquella noche que ningún recuerdo consiga cambiar.',
    question:'¿En qué momento dejaron de contar el mismo tiempo las dos casas?',
    finding:'Las dos huellas de las agujas coinciden por fin en una hora. Elías podía confundir una tarde con otra. El cristal ha conservado un instante con el que contrastar lo que venga después.'
  },
  cajon:{
    lead:'Con la hora reconstruida hay una manera de ordenar los apuntes del estudio. Falta el registro del químico. El cajón donde lo guardaba está cerrado y su dueño dejó la placa y la tarjeta de lectura en casas distintas.',
    question:'¿Qué guardaba el químico que merecía repartir el cierre entre las dos casas?',
    finding:'El cajón se ha abierto. En el fondo, una anotación del químico menciona dos placas de vidrio y el conducto por el que recibía el material. Su mesa formaba parte de una instalación mayor.',
    after:{
      semillero:'El viaje de la vagoneta deja una pregunta. ¿Quién preparaba en el otro extremo lo que movía el jardinero? En el gabinete del químico queda un cajón cerrado y, sobre su placa, las marcas de muchas manos.',
      planetario:'Con las figuras colocadas, se distingue en la base del planetario una marca de taller. Es la misma que lleva el cajón del químico. Allí puede quedar la otra mitad del registro de sus ensayos.'
    }
  },
  riego:{
    lead:'A la hora que conserva el reloj, el jardinero revisaba el riego. En la casa abandonada sobrevive una sola rama. Si se averigua qué maceta la sostiene, se podrá seguir bajo tierra el ramal de servicio que usaba aquella noche.',
    question:'¿Por dónde seguía circulando el agua cuando el resto de la casa quedó en silencio?',
    finding:'El agua alcanza la maceta que conserva la rama. Bajo las baldosas vuelve a oírse la tubería. El ramal sigue mucho más allá de las mesas del invernadero.',
    after:{
      planetario:'A través del cristal del observatorio se ve una rama en la casa vacía. Alguien mantuvo el agua en circulación después de que la verja quedara cerrada. El herbario y los ramales pueden explicar cómo llegó hasta allí.',
      semillero:'La vagoneta ha llegado al semillero, pero en la casa vacía solo sobrevive una rama. El trabajo del jardinero también dependía del agua. Seguir la tubería permitirá averiguar qué parte de la instalación sigue en uso.'
    }
  },
  placas:{
    lead:'La anotación del cajón lleva a la galería. En sus dos placas hay una diferencia, aunque una de las imágenes se ha corrido dentro del marco. Antes de creer que algo desapareció hay que volver a mirar desde el mismo sitio.',
    question:'¿Qué cambió en la galería y qué parecía distinto porque el vidrio se había movido?',
    finding:'Una vez alineados los clavos, queda una diferencia real entre las dos placas. Por primera vez hay un cambio en la casa que se puede señalar con el dedo.',
    after:{
      riego:'El tubo sale del invernadero y se pierde bajo la galería. Dos placas muestran cómo era ese tramo en ambas épocas. Una se desplazó en el marco. Solo al alinearlas se verá qué cambió en realidad.'
    }
  },
  planetario:{
    lead:'Las placas han demostrado lo fácil que es colocar mal dos imágenes verdaderas. En el observatorio ocurrió algo parecido. Las figuras del planetario se soltaron, pero en una época quedaron los dibujos y en la otra las huellas de sus bases.',
    question:'¿Cómo estaba montado el instrumento antes de que se separaran sus piezas?',
    finding:'Las figuras han vuelto a ocupar el lugar que tenían en el dibujo. La mesa recupera su disposición original y deja ver el paso hacia la siguiente estancia.'
  },
  semillero:{
    lead:'La diferencia entre las placas conduce al pabellón del jardinero. Allí todavía hay una vagoneta con una cápsula. El jardinero daba instrucciones mediante destellos. La lámpara ha sobrevivido en una casa y el puesto de agujas en la otra.',
    question:'¿Puede llegar una orden del jardinero hasta la vagoneta después de treinta años?',
    finding:'La orden luminosa ha llegado al puesto de agujas y la vagoneta al semillero. Ya hay una prueba de que se pueden transmitir instrucciones entre ambas épocas.'
  },
  vagon:{
    lead:'El ramal de servicio desemboca en una vía. Aquí la casa trasladaba material que nadie podía llevar a mano. Hay que mandar un recipiente al otro extremo. Si llega, habrá una manera de alcanzar el paso bajo la mansión.',
    question:'¿Hasta dónde llega la vía que comunicaba los puestos de trabajo?',
    finding:'El recipiente ha salvado los desvíos y ha llegado al retorno. Más allá del tope, dos pasarelas cruzan el hueco del túnel.',
    after:{cajon:'La nota del químico habla de un conducto para recibir material. Bajo el gabinete, ese conducto desemboca en una vía de carga. Un recipiente aguarda el último viaje. Su llegada señalará por dónde continuar a pie.'}
  },
  correo:{
    lead:'El ramal de servicio llega al antiguo correo. Hay una carta dirigida a Ada que nunca llegó a su mesa. Para saber qué buscaba camino del laboratorio conviene leer lo que alguien trató de hacerle llegar.',
    question:'¿Qué recuerdo viaja dentro del envío para Ada?',
    finding:'La carta ha llegado seca. Quien la escribió recuerda haber oído los pasos de Ada después de perderla de vista. Nombra las pasarelas. Es la primera dirección escrita de su propio recorrido.',
    after:{cajon:'El registro del químico menciona un conducto por el que llegaba material. En el correo del túnel todavía espera un envío para Ada. Puede que esa carta explique por qué siguió adelante cuando los demás retrocedieron.'}
  },
  pasos:{
    lead:'Al otro lado del retorno hay dos pasarelas. Desde una puerta parece llegar una voz, justo lo que la carta aconsejaba poner en duda. El laboratorio está al otro lado del hueco. Conviene averiguar qué se mueve cuando hay ruido.',
    question:'¿Qué paso permite alcanzar el laboratorio sin seguir una voz a ciegas?',
    finding:'El señuelo ha apartado la presencia del cruce. Al llegar al laboratorio se distingue, entre el ruido de las máquinas, la estática de una emisora.',
    after:{correo:'La carta para Ada nombraba estas pasarelas y el sonido de sus pasos. Ahora algo responde desde donde ya no se ve el suelo. Del otro lado llega el rumor del extractor. Hay que distinguir el camino de aquello que imita una presencia.'}
  },
  radio:{
    lead:'Al salir de las pasarelas, la estática se mezcla con el extractor del laboratorio. En el cristal de la antena queda la huella de una llamada. Quien la hizo eligió una frecuencia concreta. Recuperarla permitirá oír quién estaba al otro lado.',
    question:'¿Qué se oye en el canal que quedó marcado en el cristal?',
    finding:'Al coincidir los dos ajustes se oye a Ada. Después de identificarse, cambia a pulsos. En la cabina de telegrafía empieza a correr la cinta.'
  },
  cabina:{
    lead:'La radio ha permitido reconocer a Ada. Tras su firma, la cinta que corre en la cabina recoge el destino de una segunda transmisión. El transmisor espera un acuse. Hasta que llegue, la esclusa del taller seguirá cerrada.',
    question:'¿Adónde dirige Ada la señal y cómo sabrá que ha llegado?',
    finding:'Se ha leído el destino y el acuse ha vuelto por la línea. Al fondo del taller se oye correr el pestillo de la esclusa de repuestos.'
  },
  taller:{
    lead:'El acuse ha abierto la esclusa a tiempo para descubrir su propósito. En una mesa hay un soporte sin lente. En la otra falta una bobina. Cada casa ha guardado justamente la pieza que sigue necesitando la otra.',
    question:'¿Qué pueden poner en marcha dos talleres que se envían lo que les falta?',
    finding:'Los repuestos han cruzado la esclusa y ambos aparatos funcionan. La luz del banco alcanza el rótulo del archivo de actas.'
  },
  acta:{
    lead:'La luz del taller hace legible el rótulo del archivo. Dentro hay dos copias del acta y un solo libro de guardia. Antes de tocar el puesto de mando hay que saber a qué documento se puede confiar una decisión así.',
    question:'¿Qué copia contradice el registro de aquella noche y quién la certificó?',
    finding:'La fecha del sello desmiente una copia. Su firma ha quedado identificada. Ya se puede seguir el acta contrastada hasta la cámara donde se gobiernan las dos casas.'
  },
  camara:{
    lead:'El acta contrastada lleva por fin a la cámara de resonancia. Los paneles están separados como lo estaban las dos mitades del recuerdo de Elías. En cada uno hay una marca que solo se ve desde el otro. Esta vez las casas tienen que responder juntas.',
    question:'¿Podrán los dos puestos devolver la mansión al mismo instante?',
    finding:'Ambos paneles han quedado enclavados. La casa habitada y la casa abandonada vuelven a coincidir y la fotografía se ve completa.'
  }
};

const identities = ['arco','album','pozo','reloj','cajon','placas','planetario','riego','vagon','pasos','radio','cabina','taller','acta','camara'];
const encounters = {elias:'album',pozo:'pozo',reloj:'reloj',elementos:'cajon',placas:'placas',invernadero:'semillero',riego:'riego',correo:'correo',eco:'pasos'};
const controlBeats = {escudo1:'arco',figura:'album',puerta:'pozo',agujaHoras:'reloj',elementosIzq:'cajon',ajuste:'placas',exterior:'planetario',planta:'riego',via1:'vagon',sonido:'pasos',frecuencia:'radio',llamada:'cabina',orientacion:'taller',copia:'acta',panel:'camara'};

export function mansionStory(edition) {
  if (edition?.levels?.length !== identities.length) return edition;
  const named = edition.title?.trim().toLocaleLowerCase('es') === 'el secreto de los dos mundos';
  const signature = !named && ['vestibulo','salon','tunel','laboratorio'].every(id=>edition.rooms?.some(room=>room[0]===id)) &&
    ['frecuencia','llamada','panel'].every((key,index)=>edition.levels[[10,11,14][index]]?.controls?.some(control=>control.id===key));
  if (!named && !signature) return edition;
  let previous;
  const levels = edition.levels.map((level,index) => {
    const field = level.controls?.find(control => Object.hasOwn(controlBeats,control.id));
    const id = encounters[level.sceneEncounter] ?? controlBeats[field?.id] ?? identities[(level.identityNumber ?? index+1)-1];
    const beat = beats[id];
    if (!beat) return level;
    const lead = beat.after?.[previous] ?? beat.lead;
    previous = id;
    return {...level,story:{lead,question:beat.question,finding:beat.finding}};
  });
  return {...edition,story:{...episodeStory},levels};
}
