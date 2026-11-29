const evidence={
  A:{
    title:'El bordado del vestíbulo',
    text:'Un hilo dorado recorre la tela de izquierda a derecha. Junto al comienzo hay una pluma negra de cañón largo. Más adelante, cuatro almohadillas pequeñas rodean una ancha y hay una marca de uña delante de cada una de las cuatro. El recorrido del hilo da el orden de los huecos I y II.',
    image:'/mansion-indicio-bordado.svg',
    imageAlt:'El hilo pasa primero por una pluma negra de cañón largo y después por una huella de cuatro dedos con uñas.'
  },
  B:{
    title:'La placa de bronce',
    text:'El bronce conserva las marcas de dos medallones. Bajo el número III hay dos discos oculares de frente y, entre ellos, un pico corto y curvo. Bajo el IV suben dos surcos separados. Cada uno se divide en varias puntas.',
    image:'/mansion-indicio-bronce.svg',
    imageAlt:'En III se ven dos discos oculares frontales con un pico curvo. En IV se ven dos surcos que se ramifican hacia arriba.'
  }
};
const parts={
  A:{objective:'Coloca los medallones de III y IV según las marcas que se conservan en la otra casa.',
    feedback:'Revisa qué marca corresponde al III y cuál al IV. Compara cada descripción con el relieve del medallón.',
    success:'Los medallones III y IV encajan. Cede el pestillo derecho del cajetín.'},
  B:{objective:'Coloca los medallones de I y II según el recorrido del hilo que conserva la otra casa.',
    feedback:'Vuelve a seguir el hilo desde su comienzo. Comprueba tanto el motivo como el puesto que ocupa.',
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
  const revised={...level,title:'El llavero del vestíbulo',
    brief:'El llavero de la pared tiene un cajetín rotulado «Salón» y cuatro huecos para medallones. Los dos primeros se mueven en la casa abandonada y los otros dos en la habitada. Cada casa conserva una pista sobre la otra mitad.',
    arrival:'El cajetín se abre y deja caer la llave del salón. Al girarla en la puerta, se oye pasar una página.',
    controls:level.controls.map(field=>{
      const place=['I','II','III','IV'][Number(field.id.slice(-1))-1];
      return place?{...field,label:'Medallón '+place}:field;
    }),
    evidence:level.evidence.map(item=>revisedEntries.get(item)||item),contributions};
  return {...edition,levels:[revised,...edition.levels.slice(1)],
    rooms:edition.rooms.map(room=>room[0]===level.room?[
      ...room.slice(0,3),
      'A la derecha de la puerta del salón hay un llavero de pared. Bajo las cuatro posiciones se lee «Salón». Junto al llavero cuelga una tela bordada.',
      'En la pared del vestíbulo quedan el llavero y su cajetín. Una placa de bronce conserva dos marcas que han desaparecido de la madera.',
      ...room.slice(5)]:room),
    hints:[[
      'Observa primero el indicio de tu casa. Identifica dos rasgos distintos y anota cuál va primero. Esa información corresponde al mecanismo de la otra casa.',
      'El bordado se lee desde el comienzo del hilo y ocupa I y II. La placa lleva las cifras III y IV. Asocia cada motivo con un único medallón antes de colocarlo.'
    ],...edition.hints.slice(1)],
    explanations:[solution('B')+' '+solution('A')+' Al encajar los cuatro medallones, los pestillos liberan el cajetín de la llave del salón.',...edition.explanations.slice(1)]};
}
