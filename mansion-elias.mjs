const dialogue=[
  'Soy Elías. Aquí guardaba una foto en la que salíamos mi hermana Ada y yo. Éramos niños y posábamos de la mano ante la verja. Ahora solo quedan las cuatro esquinas que sujetaban el retrato.',
  'Quiero guardar en este álbum algo que la cámara no vio. Aquella tarde yo dejaba correr la cuerda hasta oír el chapoteo del cubo. Ada decía mi nombre hacia abajo y esperábamos a que lo repitiera el eco. Luego se sentó a mi lado y dobló una hoja de papel.',
  'Me puso la figura en la mano. Ya no recuerdo qué forma tenía, pero Ada la dibujó detrás de la foto que falta. Si encuentras el retrato, ¿me ayudas a escoger una igual? Quisiera dejar escrito dónde jugábamos para que ese recuerdo se quede con ella.'
];
const inscription='Para mi hermano Elías, que siempre guarda sitio para mí. Ada.';
const frontAlt='Ada y Elías de niños, de la mano, junto a la verja de la casa.';
const drawing='Un dibujo a lápiz muestra los pliegues de dos alas triangulares, un cuello largo que termina en un pico fino y una cola levantada.';
const clues={
  A:{title:'Lo que recuerda Elías',dialogue,text:dialogue.map(line=>'«'+line+'»').join('\n\n'),
    image:'/mansion-salon-con-elias.webp',imageAlt:'Elías, sentado junto a la chimenea del salón, sostiene un álbum cerrado sobre las rodillas.'},
  B:{title:'Reverso de la fotografía',frontImage:'/mansion-photo.webp',frontAlt,
    inscription,image:'/mansion-evidence-reverso.webp',imageAlt:drawing,
    text:'En el retrato, Ada y Elías se dan la mano ante la verja. Por detrás, Ada escribió «'+inscription+'» y dibujó la figura de papel que hizo para su hermano. '+drawing}
};

// Keep the answer values, contribution flags and notebook IDs of saved editions.
export function eliasEdition(edition){
  const level=edition.levels[1],parts=level?.contributions;
  if(parts?.A?.controlIds?.length!==1||parts.A.controlIds[0]!=='figura'||parts.B?.controlIds?.length!==1)return edition;
  const placeId=parts.B.controlIds[0];
  if(!level.controls.some(field=>field.id==='figura')||!level.controls.some(field=>field.id===placeId))return edition;
  const revisedEntries=new Map();
  for(const world of ['A','B']){
    const candidates=level.evidence.filter(item=>item.role===world);
    const original=candidates.find(item=>world==='A'?/elías/i.test(item.title):/reverso|fotografía/i.test(item.title))||
      (candidates.length===1?candidates[0]:null);
    if(!original)return edition;
    revisedEntries.set(original,{...original,...clues[world]});
  }
  function answerLabel(id){
    const value=level.solution[id],field=level.controls.find(item=>item.id===id);
    return field.options?.find(option=>option.value===value)?.label||value;
  }
  const figureHint='El dibujo del reverso permite reconocer la figura que Ada dobló para Elías. Entrégale la opción «'+answerLabel('figura')+'».';
  const placeHint='Para guardar el lugar donde jugaban los dos hermanos, anota «'+answerLabel(placeId)+'» en el álbum.';
  const revised={...level,title:'El álbum de Elías',sceneEncounter:'elias',
    brief:'Tras cruzar el arco, encuentras a Elías, el hermano de Ada, en el salón de la casa habitada. A su álbum le falta una fotografía. En la casa abandonada, esa misma foto sigue sobre la mesa. Elías recuerda dónde jugaban aquella tarde. Ada dejó dibujada en el reverso la figura de papel que le regaló. Ayúdale a reunir las dos partes del recuerdo.',
    evidence:level.evidence.map(item=>revisedEntries.get(item)||item),
    controls:level.controls.map(field=>({...field,label:field.id==='figura'?'Figura de papel para Elías':'Lugar del recuerdo en el álbum'})),
    contributions:{
      A:{...parts.A,objective:'Habla con Elías y devuélvele la figura de papel que Ada dibujó.',
        feedback:'Comprueba la forma de los pliegues en el dibujo de Ada antes de elegir la figura.',
        success:'Elías reconoce la figura de papel que hizo su hermana.',solutionHint:figureHint},
      B:{...parts.B,objective:'Gira la fotografía y anota en el álbum el lugar donde Ada dobló el papel.',
        feedback:'Recuerda lo que hacía Elías mientras su hermana doblaba la hoja. Ese lugar es el que falta en el álbum.',
        success:'Has anotado en el álbum dónde jugaban los hermanos aquella tarde.',solutionHint:placeHint}
    }};
  return {...edition,levels:edition.levels.map((stage,index)=>index===1?revised:stage),
    rooms:edition.rooms.map(room=>room[0]===level.room?[
      ...room.slice(0,3),
      'Elías te hace sitio junto a la chimenea. Sostiene un álbum sobre las rodillas. Quiere contarte la historia de la fotografía que falta.',
      'Sobre la mesa del salón abandonado hay una fotografía suelta. En el anverso, los dos hermanos posan de la mano ante la verja.',
      ...room.slice(5)]:room),
    hints:edition.hints.map((tiers,index)=>index===1?[
      'La foto y el relato guardan dos detalles de la misma tarde. Mira qué cuenta Elías de la tarde en que Ada dobló el papel y qué quiso conservar ella detrás del retrato.',
      'Para elegir la figura, compara su silueta con el dibujo de Ada. Para elegir el lugar, vuelve a las acciones y a los sonidos que recuerda Elías.'
    ]:tiers),
    explanations:edition.explanations.map((text,index)=>index===1?figureHint+' '+placeHint:text)};
}
