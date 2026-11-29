// Each stop keeps its authored puzzle identity. Old notebooks store evidence IDs,
// so moving a stop to its own room also moves previously recorded puzzle clues.
const areas = {
  gabinete: {
    title:'Gabinete del químico', wing:'estudio',
    entry:'Una puerta lateral del estudio da al gabinete donde Ada guardaba los reactivos.',
    A:'El cajón de reactivos ocupa el centro de la mesa. En su frente hay cuatro ruedas y una placa cubierta de cera.',
    B:'Los frascos están vacíos. En el cajón abierto se conserva la tarjeta con la que el químico identificaba sus muestras.'
  },
  observatorio: {
    title:'Observatorio', wing:'galeria',
    entry:'Al otro lado de la galería, la luz de la claraboya cae sobre un planetario de latón.',
    A:'En la mesa del observatorio hay un cuaderno abierto junto a las figuras del planetario.',
    B:'La claraboya está rota. Bajo los anillos del planetario se distinguen las huellas que dejaron las figuras.'
  },
  semillero: {
    title:'Pabellón del semillero', wing:'invernadero',
    entry:'Una vía estrecha entra por la puerta del semillero. La campanilla del telégrafo suena al fondo.',
    A:'Una vagoneta para semillas espera al lado del manipulador. Sobre el banco se conservan las tiras del jardinero.',
    B:'La luz atraviesa un cristal tallado. Junto al carril hay tres agujas que permiten desviar la vagoneta.'
  },
  pasarelas: {
    title:'Pasarelas del túnel', wing:'tunel',
    entry:'Más allá de las vías, el suelo se interrumpe. Dos pasarelas cruzan el hueco hacia el laboratorio.',
    A:'Las pasarelas se separan junto al farol. Por debajo discurren los conductos hacia el otro lado del hueco.',
    B:'En el puesto de escucha desembocan los tubos. Desde la barandilla se distinguen marcas en el polvo de las pasarelas.'
  },
  'cabina-telegrafia': {
    title:'Cabina de telegrafía', wing:'laboratorio',
    entry:'El cable de la radio sube por la escalera. En la cabina de telegrafía, una cinta de papel empieza a correr al ritmo de la llamada.',
    A:'Aquí se oyen los grupos de pulsos en el receptor. Frente al asiento hay un manipulador para devolver el acuse.',
    B:'Una placa de equivalencias está fijada al puesto telegráfico. Junto a ella se conserva la instrucción de acuse de Ada.'
  },
  'taller-optico': {
    title:'Taller óptico', wing:'laboratorio',
    entry:'El acuse del telégrafo libera la esclusa de repuestos. Su otra compuerta se abre en el taller óptico.',
    brief:'El banco óptico y el inductor están averiados. Cada casa conserva la pieza que le falta a la otra. Usad la esclusa para intercambiarlas y los ensayos de ambos puestos para montar los repuestos.',
    A:'El banco óptico mira hacia la compuerta. Hay un soporte vacío delante de la lámpara y una bobina al alcance de la mano.',
    B:'Sobre el banco del inductor hay una lente suelta. La ranura de la esclusa admite piezas pequeñas de una en una.'
  },
  'archivo-actas': {
    title:'Archivo de actas', wing:'laboratorio',
    entry:'Al ponerse en marcha los aparatos se ilumina el rótulo del archivo. Allí se custodian el acta y su copia.',
    brief:'Dos copias del acta dan versiones incompatibles. Contrastad la fecha, el sello y la firma con el libro de guardia para identificar el documento alterado y a quien lo certificó.',
    A:'El libro de guardia permanece abierto sobre la mesa. En el margen se anotaban los cambios de sello.',
    B:'En la mesa del archivo se conservan dos copias de un acta. Aún se distinguen fecha, marca y firma de cada una.'
  },
  'camara-sincronizacion': {
    title:'Cámara de resonancia', wing:'laboratorio',
    entry:'El acta identifica el puesto de mando. La puerta del archivo conduce a la cámara que enlaza las dos casas.',
    brief:'Las dos épocas convergen en esta cámara. Cada panel lleva grabada la información para activar el contacto del otro. Enclavad los dos paneles para sincronizar las casas.',
    A:'Una escala graduada rodea el contacto de mando. Al fondo se distingue el contorno de un segundo panel.',
    B:'El cable del panel se pierde en el muro. Bajo el polvo de la escala aún se distinguen las marcas del contacto.'
  }
};

function areaOf(level,number) {
  const identity=level.identityNumber??number;
  if(identity===5&&level.room==='estudio')return 'gabinete';
  if(identity===7&&level.room==='invernadero'&&level.sceneEncounter==='invernadero')return 'semillero';
  if(identity===7&&level.room==='galeria')return 'observatorio';
  if(identity===10&&level.room==='tunel')return 'pasarelas';
  if(level.room==='laboratorio')return ({12:'cabina-telegrafia',13:'taller-optico',14:'archivo-actas',15:'camara-sincronizacion'})[identity];
}

export function roomEdition(edition) {
  const radio=edition.levels[10];
  if(radio?.room!=='laboratorio'||!(radio.title==='La frecuencia de Ada'||radio.controls?.some(field=>field.id==='frecuencia'))||
    edition.rooms.length!==8||!edition.rooms.some(([id])=>id==='vestibulo'))return edition;
  const levels=edition.levels.map((level,index)=>{
    const room=areaOf(level,index+1);
    return room?{...level,formerRoom:level.room,room,...(areas[room].brief?{brief:areas[room].brief}:{})}:level;
  });
  const original=new Map(edition.rooms.map(row=>[row[0],row]));
  const seen=new Set(), rooms=[];
  for(const [index,level] of levels.entries()){
    const id=level.room;
    if(seen.has(id))continue;
    seen.add(id);
    const area=areas[id];
    if(area)rooms.push([id,area.title,index+1,area.A,area.B,{wing:area.wing,entry:area.entry}]);
    else {
      const row=original.get(id);
      if(!row)return edition;
      rooms.push([...row.slice(0,5),{wing:id}]);
    }
  }
  for(const row of edition.rooms)if(!seen.has(row[0]))rooms.push([...row.slice(0,5),{wing:row[0]}]);
  return {...edition,rooms,levels:levels.map((level,index)=>{
    const next=areas[levels[index+1]?.room];
    if(!next)return level;
    return {...level,arrival:level.arrival||next.entry};
  })};
}
