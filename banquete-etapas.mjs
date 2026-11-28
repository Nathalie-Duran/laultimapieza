// Edición del expediente 10. Las decisiones conservan los identificadores
// empleados en el guardado, y los documentos generales mantienen título y papel.
const documentos={
  'Recepción de los sobres':'La jefa de sala guarda los envoltorios retirados. «El adhesivo se ha vuelto quebradizo. Cuando llegaron a las mesas, cada carta llevaba una funda limpia. Guardé ambos juegos de sobres para que pudierais comparar el papel».',
  'Álbum del aniversario':'Hay anotaciones de varias manos al dorso de las fotos del aniversario. El fotógrafo conserva además dos pruebas de impresión con unos segundos de diferencia. En el canto de las copias aparecen el código de un mismo carrete y dos números de fotograma consecutivos.',
  'Reverso de la receta':'El papel está doblado bajo la instrucción del merengue. En el margen asoman dos rúbricas y una vieja mancha de almíbar. La cocinera anota en la ficha de conservación que los dobleces deben abrirse sobre una superficie limpia.',
  'Fotograma del salón':'Una tira del álbum y una copia del sistema de recepción han acabado en la misma funda. La primera tiene perforaciones en el borde. En la segunda aparecen dígitos de un reloj de cámara. El fotógrafo pide que se fechen por separado.'
};
const filas={naranjos:[2,3,1],espejo:[5,4,6]};
const asientos=lado=>filas[lado].join(' | ');
const disposicion='PARED DE LOS NARANJOS: puestos '+asientos('naranjos')+'\nPARED DEL ESPEJO: puestos '+asientos('espejo')+'\nEl ventanal de la masía queda en el extremo izquierdo de este plano, junto a los puestos 2 y 5. Los puestos se enfrentan en columnas.';
const revisiones={
  motivos:{
    brief:'A primera vista, quien escribe en el mostrador parece responsable de las cartas. Antes de atribuir una letra, seguid el paquete. Comparad el sello y los timbrazos de recepción con los resguardos. Después pasad las horas de las cámaras al reloj oficial: cada una tenía su propio desfase.',
    task:'Firma dos asientos del traslado de hoy. Identifica quién recogió el envío y a qué hora oficial se dejó en el carro.',
    textos:{
      motivos:'Resguardo | Marca del lote | Asiento en recepción\n18 | Rosa de seis hojas, boda de hoy | Entrega, firma Álex\n21 | Rosa de seis hojas, boda de hoy | Recogida, firma Noa\n24 | Laurel, servicio de la plaza | Recogida, firma Pau\n29 | Rosa de cuatro hojas, sala superior | Recogida de otro servicio\nEl protocolo del mostrador usa un timbrazo para registrar una entrega y dos para una recogida. Cada señal registra un movimiento de paquete, cualquiera que sea su contenido.',
      camaras:'Cámara | Hora interna | Gesto visible\nVestíbulo | 16:43 | Un solo paquete; rosa de seis hojas. Tras el roce del papel suenan dos timbrazos y el paquete cambia de manos.\nSalón | 16:41 | La misma persona deja el paquete cerrado junto al carro de té.\nCocina | 16:50 | La pastelera abre ese paquete en el carro, junto al termo.'
    },
    retry:'Elige el asiento del mismo sello y del mismo tipo de movimiento. Para cada fotograma calcula cuánto adelantaba o atrasaba su propio reloj al sonar la señal oficial.'
  },
  espejo:{
    brief:'En el álbum antiguo se ven dos cierres sucesivos del mismo cuaderno de cocina. En cada cierre hay una hoja distinta entre las páginas. El almíbar y la harina se conservaron en alturas diferentes. ¿Qué piezas tocaron realmente la receta y cuáles estaban sueltas en la carpeta?',
    task:'Marca los dos papeles que encajan con las transferencias, uno por cada cierre del cuaderno.',
    textos:{
      huellas:'Pieza | Cara que tocó otra superficie | Huellas verificadas\nPapel avellana | derecha del cuaderno | almíbar F-arriba y D-abajo\nPapel gris | derecha del cuaderno | almíbar D-arriba y F-abajo\nPapel granate | izquierda del cuaderno | harina A-centro\nPapel del menú | izquierda del cuaderno | harina C-centro\nPapel crema | sin posición registrada | adhesivo claro, sin harina ni almíbar',
      bandeja:'Dos contactos del álbum antiguo, anteriores al ensobrado. Primero hay un papel suelto sobre la página derecha. El cuaderno se cierra. En el siguiente contacto ese papel ha salido y otro ocupa la página izquierda para el segundo cierre. Al cerrar se conserva la altura de cada marca.'
    },
    opciones:{gris:'Papel gris',gran:'Papel granate',menu:'Papel del menú',crema:'Papel crema',ave:'Papel avellana'},
    corroboration:{prompt:'¿Qué dos documentos permiten pasar de una marca en la receta a una pieza concreta de la carpeta?',answer:['espejo','huellas']},
    retry:'Mantén la altura y cambia de página al plegar. El papel de la derecha recibió las manchas de la izquierda; en el segundo cierre ocurrió al revés.'
  },
  muestras:{
    task:'Atribuye primero la carta avellana y después la granate. En cada carta deben coincidir dos rasgos observables con la misma muestra firmada.',
    textos:{
      muestras:'Muestra firmada | Letra o al cerrar | Barra de la t | Punto final\nAbuela | deja un pequeño hueco arriba | cruza al momento | apoya dos veces\nAbuelo | cierra la o | cruza las tes al terminar cada renglón | una presión\nPastelera | deja un pequeño hueco arriba | cruza al momento | una presión\nNovia | cierra la o | cruza las tes al terminar cada renglón | apoya dos veces',
      pulso:'«En aquellas dedicatorias algunos volvían sobre el renglón cuando ya estaba completo. Conservé dos fotos consecutivas porque una sola no permite ver ese movimiento. En cambio, cambiar de tinta era muy habitual durante la sobremesa».'
    },
    corroboration:{prompt:'¿Qué dos materiales vinculan las marcas de las cartas anónimas con muestras de procedencia conocida?',answer:['muestras','lupa']},
    retry:'Dos personas comparten cada detalle útil. Busca en cada fragmento el segundo rasgo que distingue entre esas dos muestras.'
  },
  puestos:{
    brief:'La copia de barra y la orden firmada dan indicaciones distintas. Además, el fotógrafo miraba las sillas desde el extremo contrario al del plano. Orienta el ventanal y ambas paredes, localiza a los destinatarios y contrasta la orden antes de llevar cada carta a su puesto.',
    textos:{
      puestos:disposicion,
      reservas:'Abuela | pared de los naranjos | en la fotografía ocupa la silla del extremo derecho; a su izquierda se ven las otras dos del mismo lado\nAbuelo | pared del espejo | sentado enfrente de la abuela\nReceta | debajo de la instrucción del merengue | «En la primera boda de nuestros nietos, deja la carta de cada uno en el sitio del otro». Lleva dos firmas.\nFotografía | tomada desde el extremo contrario al plano | el ventanal de la masía está a la derecha de la imagen.'
    },
    retry:'Al girar la fotografía cambian izquierda y derecha. Usa el ventanal para orientar la esquina y las dos paredes para reconocer a quién pertenece ese sitio. Después aplica la orden firmada.'
  },
  orden:{
    brief:'El brindis puede esperar. En la mesa quedan la hoja de la pastelera y dos imágenes separadas por treinta años. Contrastad cada frase con una marca material, una anotación y el momento al que pertenece. Los abuelos decidirán después si desean compartir las cartas.',
    textos:{
      orden:'Hoja de trabajo de la pastelera\nPOR LA MAÑANA · Se sustituyeron los dos sobres despegados antes de sellar el paquete. Resguardos de la rosa: Álex firma la entrega y Noa la recogida.\nGRAFÍAS · Abuela y pastelera dejan hueco al cerrar la o. En las muestras de ambas, la primera apoya dos veces el punto y la segunda una sola vez.\nREPARTO · En la orden consta «la de cada uno en el sitio del otro». Plano del salón visto desde el pasillo, ventanal de la masía a la izquierda:\nNaranjos: '+asientos('naranjos')+'\nEspejo: '+asientos('espejo'),
      contacto:'«En el negativo antiguo, la pastelera recibe las cartas junto con la receta. En la ampliación avellana se ven una o abierta y dos centros de tinta en el punto. En la toma de hoy el paquete pasa del mostrador al carro cerrado y la pastelera lo abre ya en cocina. En la foto de las sillas, la abuela está en el extremo de los naranjos junto al ventanal y el abuelo está enfrente».'
    },
    retry:'Distingue el cambio de fundas de la apertura en cocina, un único rasgo de dos coincidencias y el puesto de quien escribe del puesto donde debe dejarse su carta.'
  }
};

function adaptarEtapa(stage){
  const key=stage.materials.find(item=>Object.hasOwn(revisiones,item.id))?.id;
  if(!key)return stage;
  const {textos,opciones,...cambios}=revisiones[key];
  const etapa={
    ...stage,...cambios,
    materials:stage.materials.map(item=>textos[item.id] ? {...item,body:textos[item.id]} : item),
    options:opciones ? stage.options.map(option=>({...option,label:opciones[option.id]??option.label})) : stage.options
  };
  if(key==='puestos' && stage.instrument?.data?.sides){
    const sides=stage.instrument.data.sides.map(side=>({...side,seats:filas[side.label.includes('naranjos')?'naranjos':'espejo']}));
    etapa.instrument={...stage.instrument,data:{...stage.instrument.data,sides}};
  }
  return etapa;
}

export function banqueteStory(story){
  if(Number(story?.id)!==10 || !story.hour?.stages)return story;
  return {
    ...story,
    intro:'Al ocupar sus sillas en la boda, dos abuelos que llevan treinta años sin hablarse encuentran sendos sobres nuevos. Las hojas de dentro conservan pliegues antiguos. Con permiso de ambos, la jefa de sala os lleva al mostrador para averiguar por qué han aparecido allí esta tarde.',
    hints:['Ordena las horas de hoy con la señal de las 16:40. La hora del salón y la del vestíbulo tienen desfases distintos.','Para reconstruir el destino de una carta, separa la firma que lleva del lugar donde debía dejarse. Orienta el ventanal antes de leer los puestos.'],
    deduction:'La doble presión del punto y la o abierta de la avellana coinciden con la muestra de la abuela. La granate conserva la barra tardía y el punto sencillo del abuelo. La receta firmada encargó la entrega cruzada para la primera boda de sus nietos. Noa trasladó el paquete hasta el carro y la pastelera lo abrió en cocina para cumplir el encargo.',
    evidenceCards:story.evidenceCards?.map(card=>documentos[card.title] ? {...card,body:documentos[card.title]} : card),
    hour:{...story.hour,stages:story.hour.stages.map(adaptarEtapa)}
  };
}
