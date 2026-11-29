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
    success:'Los medallones de III y IV han encajado en el arco.'},
  B:{objective:'Coloca los medallones de I y II según el recorrido del hilo que conserva la otra casa.',
    feedback:'Vuelve a seguir el hilo desde su comienzo. Comprueba tanto el motivo como el puesto que ocupa.',
    success:'Los medallones de I y II han encajado en el arco.'}
};

// Apply after opening the authenticated edition. Keep the stored answer, station
// identities, evidence order and contribution IDs used by existing checkpoints.
export function guardianEdition(edition){
  const level=edition.levels[0],partsByHouse=level.contributions;
  if(level.title!=='Los cuatro guardianes'||!partsByHouse?.A||!partsByHouse.B||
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
  const contributions=Object.fromEntries(['A','B'].map(world=>[world,{...partsByHouse[world],...parts[world],solutionHint:solution(world)}]));
  const revised={...level,brief:'Del arco se han soltado cuatro medallones. En la casa abandonada se pueden colocar I y II. En la habitada se pueden colocar III y IV. Cada casa conserva un indicio sobre los huecos de la otra.',
    evidence:level.evidence.map(item=>revisedEntries.get(item)||item),contributions};
  return {...edition,levels:[revised,...edition.levels.slice(1)],
    hints:[[
      'Observa primero el indicio de tu casa. Identifica dos rasgos distintos y anota cuál va primero. Esa información corresponde al mecanismo de la otra casa.',
      'El bordado se lee desde el comienzo del hilo y ocupa I y II. La placa lleva las cifras III y IV. Asocia cada motivo con un único medallón antes de colocarlo.'
    ],...edition.hints.slice(1)],
    explanations:[solution('B')+' '+solution('A'),...edition.explanations.slice(1)]};
}
