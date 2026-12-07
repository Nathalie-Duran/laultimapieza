const evidence={
  A:{
    title:'La funda bordada de Ada',
    text:'La funda de lino aún tiene dos bolsillos del tamaño de una moneda. En uno, Ada bordó una huella de cuatro dedos con uñas junto al cabo suelto. En el otro, una pluma negra junto al nudo. Los dos motivos están unidos por el mismo hilo. Del forro sobresale una esquina de papel con la letra de Elías: «Siempre olvido por dónde empezábamos. Mira detrás de la foto».',
    image:'/mansion-bordado-ada.webp',
    imageAlt:'En la izquierda de la tela, una huella de cuatro dedos con uñas junto al cabo suelto. En la derecha, una pluma negra junto al nudo.'
  },
  B:{
    title:'El cuaderno del guarda',
    text:'Folio 17. A las 23:10 el guarda alzó el farol al oír un «uh-ú». En la viga brillaron dos ojos redondos. El visitante desplegó las alas y cruzó el patio sin un solo aleteo. A las 06:15, junto al portón, unas pezuñas partidas lo llevaron hasta una cuerna de cinco puntas. La dejó en el alféizar para los niños. Al pie, con otra letra: «Para nuestro llavero: en III, el visitante de la noche. En IV, el del alba. —Ada».',
    image:'/mansion-parte-guarda.svg',
    imageAlt:'Folio 17 del cuaderno del guarda. Hay dos observaciones, a las 23:10 y a las 06:15. La nota de Ada al pie asigna la visita nocturna a III y la del alba a IV.'
  }
};
const reverseClue={
  role:'both',kind:'letter-back',sharedDiscovery:true,title:'La anotación de Ada en la fotografía',
  text:'Elías, aún me acuerdo de tus manos. Yo te ponía el nudo bajo el pulgar y tú, con los ojos cerrados, encajabas aquella figura en el primer hueco. Seguías el hilo hasta la otra y llenabas el segundo. Entonces me dejabas pasar la página. Guárdame el sitio. —Ada'
};
const parts={
  A:{objective:'Lee las dos visitas del cuaderno del guarda y coloca sus animales en III y IV.',
    memory:'Elías espera detrás de la puerta. Oyes el roce de una página y después su voz: «Me acuerdo del cuento. Lo que he olvidado es quién venía a escucharlo».',
    guidance:{open:'Para III y IV, busca el folio del guarda en la casa abandonada. Apunta qué rastro dejó cada visita y a qué hora ocurrió.',
      second:'La visita de las 23:10 tenía ojos redondos y alas silenciosas. La de las 06:15 dejó una cuerna. La nota de Ada reserva III para la noche y IV para el alba.'},
    feedback:'El cajetín sigue cerrado. Vuelve al folio 17: ¿qué visitante vio el guarda con el farol? Ada le reservó el hueco III. El rastro junto al portón corresponde a IV.',
    success:'Cede el pestillo derecho. Desde el salón, Elías susurra: «Esos dos los vio el guarda de verdad».'
  },
  B:{objective:'Usa la funda y el recuerdo del reverso de la foto para ordenar I y II.',
    memory:'La puerta del salón lleva treinta años cerrada. La madera está húmeda. Al apoyar la oreja se distingue, imposible pero nítido, el roce de una página.',
    guidance:{open:'Para I y II necesitas dos recuerdos de la casa habitada. La funda indica qué figuras buscas. El reverso de la fotografía explica en qué orden leerlas.',
      second:'Localiza el nudo y el cabo suelto en la funda. En I va el animal bordado junto al nudo, donde Ada ponía el pulgar de Elías. Sigue el hilo hasta el otro animal para II.'},
    feedback:'Los medallones no sueltan el pestillo. Mira dónde apoyaba Elías el pulgar en el reverso de la foto. Pon en I el motivo de ese extremo de la funda y en II el del extremo opuesto.',
    success:'Cede el pestillo izquierdo. En la habitación vacía suena la risa de una niña. Por un instante parece venir del otro lado de la puerta.'}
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
  const reason={A:'El folio del guarda asigna la visita nocturna a III y la cuerna del alba a IV.',B:'La pluma está junto al nudo, el punto de partida que recuerda Ada. El hilo termina en la huella.'};
  const contributions=Object.fromEntries(['A','B'].map(world=>[world,{...partsByHouse[world],...parts[world],solutionHint:solution(world)+' '+reason[world]+' Así se libera ese lado del cajetín.'}]));
  const clues=level.evidence.map(item=>item.kind==='letter-back'?{...item,...reverseClue}:revisedEntries.get(item)||item);
  if(!clues.some(item=>item.kind==='letter-back'))clues.push(reverseClue);
  const revised={...level,title:'El llavero del vestíbulo',
    brief:'Ada y Elías tenían una regla para las tardes de tormenta. El cuento del salón empezaba cuando llegaban los cuatro animales. Sus medallones aún abren el cajetín de la llave. La casa abandonada conserva los huecos I y II, y la habitada, III y IV.',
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
    explanations:[contributions.B.solutionHint+' '+contributions.A.solutionHint,...edition.explanations.slice(1)]};
}
