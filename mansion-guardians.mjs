const sleeve={
  intro:'Sobre el banco del vestíbulo hay un cojín de lino. Ada unió los dos bordados con un hilo dorado. Acércate a cada figura y mira cómo termina el hilo.',
  closeup:'/mansion-bordado-ada.webp',
  ends:[
    {label:'La huella',detail:'Cuatro dedos con uñas marcan la tela. Bajo la huella, el cabo suelto se deshace en hebras.'},
    {label:'La pluma',detail:'La pluma es negra hasta la punta. En la base, el hilo dorado forma un nudo tan grueso que se reconoce al tacto.'}
  ],
  slip:'Ada, hoy he vuelto a intentarlo con los ojos cerrados. Mis dedos aún reconocen los dos bordados. Lo que he olvidado es por cuál empezábamos. Menos mal que lo escribiste detrás de nuestra foto. —Elías'
};
const watchLog={
  folio:'Folio 17',
  entries:[
    {time:'23:10',place:'Bajo el alero',text:'Desde la viga llegó un «uh-ú». Alcé el farol y vi dos ojos redondos. El ave abrió las alas y pasó tan cerca que le rozó el pelo a Elías. Ni él ni yo oímos el vuelo.'},
    {time:'06:15',place:'Junto al portón',text:'Seguí unas huellas de pezuña partida hasta el zarzal. Entre las ramas encontré una cuerna de cinco puntas. Ada se la llevó al salón. «Así Elías me creerá cuando se despierte».'}
  ],
  note:'Elías, cuando vuelvas a abrir el salón, pon en III a quien oíste de noche. En IV, a quien me dejó su regalo al alba. —Ada'
};
const evidence={
  A:{
    title:'El cojín bordado de Ada',
    sleeve,
    text:[sleeve.intro,...sleeve.ends.map(end=>end.detail),'En el forro hay una nota. '+sleeve.slip].join(' '),
    image:'/mansion-cojin-ada.jpg',
    imageAlt:'Cojín de lino sobre un banco. Un hilo dorado une dos bordados, una huella a la izquierda y una pluma negra a la derecha.'
  },
  B:{
    title:'El cuaderno del guarda',
    watchLog,
    text:[watchLog.folio,...watchLog.entries.map(entry=>entry.time+'. '+entry.place+'. '+entry.text),'Al margen, Ada escribió: '+watchLog.note].join(' '),
    audio:'/mansion-folio17-guarda.mp3',
    image:'/mansion-parte-guarda.svg?v=folio17',
    imageAlt:'Folio 17 abierto por las anotaciones de las 23:10 y las 06:15, con una nota de Ada al pie.'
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
  B:{objective:'Usa el bordado del cojín y el recuerdo del reverso de la foto para ordenar I y II.',
    memory:'La puerta del salón lleva treinta años cerrada. La madera está húmeda. Al apoyar la oreja se distingue, imposible pero nítido, el roce de una página.',
    guidance:{open:'Para I y II necesitas dos recuerdos de la casa habitada. El cojín indica qué figuras buscas. El reverso de la fotografía explica en qué orden leerlas.',
      second:'Localiza el nudo y el cabo suelto en el cojín. En I va el animal bordado junto al nudo, donde Ada ponía el pulgar de Elías. Sigue el hilo hasta el otro animal para II.'},
    feedback:'Los medallones no sueltan el pestillo. Mira dónde apoyaba Elías el pulgar en el reverso de la foto. Pon en I el motivo de ese extremo del cojín y en II el del extremo opuesto.',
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
    const entry=candidates.find(item=>item.title===oldTitle||item.title===evidence[world].title||(world==='A'&&item.title==='La funda bordada de Ada'))||
      (candidates.length===1?candidates[0]:null);
    if(!entry)return edition;
    revisedEntries.set(entry,{...entry,...evidence[world]});
  }
  // The letter starts at the knot (feather) and follows the thread to the paw.
  const answers={...level.solution};
  for(const [id,animal] of [['escudo1','cuervo'],['escudo2','lobo']]){
    const options=level.controls.find(field=>field.id===id).options||[];
    const medal=options.find(option=>[option.label,option.value].some(name=>String(name).trim().toLowerCase()===animal));
    if(medal)answers[id]=medal.value;
  }
  function solution(world){
    return partsByHouse[world].controlIds.map(id=>{
      const field=level.controls.find(item=>item.id===id),value=answers[id];
      const name=field.options?.find(option=>option.value===value)?.label||value;
      const position=['I','II','III','IV'][Number(id.slice(-1))-1];
      return 'En '+position+' coloca el medallón de '+name+'.';
    }).join(' ');
  }
  const reason={A:'El folio del guarda asigna la visita nocturna a III y la cuerna del alba a IV.',B:'La pluma está junto al nudo, el punto de partida que recuerda Ada. El hilo termina en la huella.'};
  const contributions=Object.fromEntries(['A','B'].map(world=>[world,{...partsByHouse[world],...parts[world],solutionHint:solution(world)+' '+reason[world]+' Así se libera ese lado del cajetín.'}]));
  const clues=level.evidence.map(item=>item.kind==='letter-back'?{...item,...reverseClue}:revisedEntries.get(item)||item);
  if(!clues.some(item=>item.kind==='letter-back'))clues.push(reverseClue);
  const revised={...level,title:'El llavero del vestíbulo',solution:answers,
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
      'A la derecha de la puerta del salón hay un llavero de pared. Bajo las cuatro posiciones se lee «Salón». En el banco de al lado descansa el cojín de lino que bordó Ada.',
      'En la pared del vestíbulo quedan el llavero y su cajetín. Por la rendija que hay detrás de la madera asoma una hoja doblada del cuaderno del guarda.',
      ...room.slice(5)]:room),
    explanations:[contributions.B.solutionHint+' '+contributions.A.solutionHint,...edition.explanations.slice(1)]};
}
