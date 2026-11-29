const evidence={
  A:{
    title:'El bordado del vestíbulo',
    text:'En la tela hay dos figuras unidas por un hilo dorado. A la izquierda, junto a un cabo suelto, cuatro almohadillas con marcas de uña rodean otra mayor. A la derecha, junto a un nudo, hay una pluma negra de cañón largo.',
    image:'/mansion-bordado-ada.webp',
    imageAlt:'Bordado de dos figuras. A la izquierda, cabo suelto y huella de cuatro dedos con uñas. A la derecha, pluma negra y nudo.'
  },
  B:{
    title:'La placa de bronce',
    text:'En las zonas gastadas del bronce aún se distingue dónde apoyaban los medallones. Bajo el III han quedado dos cercos redondos de frente, con una marca corta y curva entre ellos. Bajo el IV nacen dos surcos separados que se abren en varias puntas. ¿Qué relieve pudo dejar cada rastro?',
    image:'/mansion-indicio-bronce-fotografia.webp',
    imageAlt:'En la placa, la marca III tiene dos círculos frontales y una forma de pico corto. La IV muestra dos surcos separados y ramificados.'
  }
};
const reverseClue={
  role:'both',kind:'letter-back',sharedDiscovery:true,title:'La anotación de Ada en la fotografía',
  text:'Antes de que se separara la casa. Mamá me hacía cerrar los ojos y buscar el nudo con la yema del dedo. Desde allí contábamos las figuras del bordado. Ada'
};
const parts={
  A:{objective:'Coloca los medallones de III y IV según las marcas que se conservan en la otra casa.',
    feedback:'Revisa qué marca corresponde al III y cuál al IV. Compara cada descripción con el relieve del medallón.',
    success:'Los medallones III y IV encajan. Cede el pestillo derecho del cajetín.'},
  B:{objective:'Para colocar I y II, reúne lo que muestra el bordado y lo que Ada escribió detrás de la foto.',
    feedback:'Las dos figuras pueden leerse en ambos sentidos. Gira la foto de la carta y contrasta la anotación de Ada con los extremos del hilo.',
    success:'Los medallones I y II encajan. Cede el pestillo izquierdo del cajetín.'}
};

// Apply after opening the authenticated edition. Keep the stored answer, station
// identities, evidence order and contribution IDs used by existing checkpoints.
export function guardianEdition(edition){
  const level=edition.levels[0],partsByHouse=level.contributions;
  if(!['Los cuatro guardianes','El llavero del vestíbulo'].includes(level.title)||!partsByHouse?.A||!partsByHouse.B||
    !['escudo1','escudo2','escudo3','escudo4'].every(id=>level.controls.some(field=>field.id===id)))return edition;
  const revisedEntries=new Map();
  for(const [world,oldTitle] of [['A','Versos bordados por Ada'],['B','Dos escudos de bronce']]){
    const candidates=level.evidence.filter(item=>item.role===world);
    const entry=candidates.find(item=>item.title===oldTitle||item.title===evidence[world].title)||
      (candidates.length===1?candidates[0]:null);
    if(!entry)return edition;
    revisedEntries.set(entry,{...entry,...evidence[world]});
  }
  function solution(world){
    return partsByHouse[world].controlIds.map(id=>{
      const field=level.controls.find(item=>item.id===id),value=level.solution[id];
      const name=field.options?.find(option=>option.value===value)?.label||value;
      const position=['I','II','III','IV'][Number(id.slice(-1))-1];
      return 'En '+position+' coloca el medallón de '+name+'.';
    }).join(' ');
  }
  const contributions=Object.fromEntries(['A','B'].map(world=>[world,{...partsByHouse[world],...parts[world],solutionHint:solution(world)+' Esas dos posiciones liberan uno de los pestillos del cajetín.'}]));
  const clues=level.evidence.map(item=>revisedEntries.get(item)||item);
  if(!clues.some(item=>item.kind==='letter-back'))clues.push(reverseClue);
  const revised={...level,title:'El llavero del vestíbulo',
    brief:'El llavero de la pared tiene un cajetín rotulado «Salón» y cuatro huecos para medallones. Los dos primeros se mueven en la casa abandonada y los otros dos en la habitada. Cada casa conserva una pista sobre la otra mitad.',
    arrival:'El cajetín se abre y deja caer la llave. Ya puedes abrir la puerta del salón.',
    controls:level.controls.map(field=>{
      const place=['I','II','III','IV'][Number(field.id.slice(-1))-1];
      return place?{...field,label:'Medallón '+place}:field;
    }),
    evidence:clues,contributions};
  return {...edition,levels:[revised,...edition.levels.slice(1)],
    rooms:edition.rooms.map(room=>room[0]===level.room?[
      ...room.slice(0,3),
      'A la derecha de la puerta del salón hay un llavero de pared. Bajo las cuatro posiciones se lee «Salón». Junto al llavero cuelga una tela bordada.',
      'En la pared del vestíbulo quedan el llavero y su cajetín. Una placa de bronce conserva dos marcas que han desaparecido de la madera.',
      ...room.slice(5)]:room),
    hints:[[
      'Compara los extremos del hilo. En la fotografía que acompañaba la carta hay algo más que el retrato. Para la otra mitad, busca dos rastros diferentes en la placa de bronce.',
      'Gira la foto de la carta. El recuerdo de Ada permite elegir desde qué extremo leer el bordado para I y II. Para III y IV, compara las huellas del metal con el relieve de los medallones.'
    ],...edition.hints.slice(1)],
    explanations:[solution('B')+' '+solution('A')+' Los cuatro medallones abren el cajetín. Dentro está la llave de la puerta del salón.',...edition.explanations.slice(1)]};
}
