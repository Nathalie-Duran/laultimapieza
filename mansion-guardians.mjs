const evidence={
  A:{
    title:'La funda bordada de Ada',
    text:'La funda de lino está vacía. Ada guardaba aquí los dos primeros medallones para que el metal no rayara la madera. En la solapa cosió una huella con uñas junto al cabo suelto y una pluma negra junto al nudo. Alguien escribió un recuerdo al dorso de la copia que acompaña la carta.',
    image:'/mansion-bordado-ada.webp',
    imageAlt:'En la izquierda de la tela, una huella de cuatro dedos con uñas junto al cabo suelto. En la derecha, una pluma negra junto al nudo.'
  },
  B:{
    title:'El cuaderno del guarda',
    text:'Del hueco que hay detrás del cajetín sobresale un folio doblado. A las 23:10 el guarda oyó un «uh-ú» bajo el alero. Vio dos ojos redondos y unas alas que se alejaron sin ruido. A las 06:15 siguió unas huellas de pezuña partida y recogió una cuerna de cinco puntas. Ada añadió al pie: «Para nuestro llavero: en III, el visitante de la noche. En IV, el del alba».',
    image:'/mansion-parte-guarda.svg',
    imageAlt:'Folio 17 del cuaderno del guarda. Hay dos observaciones, a las 23:10 y a las 06:15. La nota de Ada al pie asigna la visita nocturna a III y la del alba a IV.'
  }
};
const reverseClue={
  role:'both',kind:'letter-back',sharedDiscovery:true,title:'La anotación de Ada en la fotografía',
  text:'Elías, ¿te acuerdas de cómo vaciábamos la funda? Cerrabas los ojos y yo te ponía el nudo bajo el pulgar. La figura que tocabas allí iba en el primer hueco. Luego seguías el hilo hasta la otra para llenar el segundo. — Ada'
};
const parts={
  A:{objective:'Lee las dos visitas del cuaderno del guarda y coloca sus animales en III y IV.',
    feedback:'Relee las horas y la nota de Ada. ¿Cuál volaba sin ruido y cuál dejó una cuerna?',
    success:'Los medallones III y IV encajan. Cede el pestillo derecho del cajetín.'},
  B:{objective:'Usa la funda y el recuerdo del reverso de la foto para ordenar I y II.',
    feedback:'El bordado identifica las dos piezas. El recuerdo manuscrito de la foto dice por qué extremo empezaba Elías.',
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
      'A la derecha de la puerta del salón hay un llavero de pared. Bajo las cuatro posiciones se lee «Salón». De uno de los tiradores cuelga la funda de lino en la que Ada guardaba dos medallones.',
      'En la pared del vestíbulo quedan el llavero y su cajetín. Por la rendija que hay detrás de la madera asoma una hoja doblada del cuaderno del guarda.',
      ...room.slice(5)]:room),
    hints:[[
      'Compara los extremos del hilo. En la fotografía que acompañaba la carta hay algo más que el retrato. Para la otra mitad, lee las dos visitas del cuaderno del guarda y la nota que Ada añadió al pie.',
      'Gira la foto de la carta. El recuerdo de Ada permite elegir desde qué extremo leer el bordado para I y II. Para III y IV, identifica al visitante que salió volando y al que dejó una cuerna. La nota al pie te dice cuál buscaba Ada en cada hueco.'
    ],...edition.hints.slice(1)],
    explanations:[solution('B')+' '+solution('A')+' Los cuatro medallones abren el cajetín. Dentro está la llave de la puerta del salón.',...edition.explanations.slice(1)]};
}
