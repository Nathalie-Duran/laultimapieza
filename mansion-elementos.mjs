// IUPAC symbols in atomic-number order. Z=1 is H.
const periodic=('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn '+
  'Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu '+
  'Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr '+
  'Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' ');
const atomic=new Map(periodic.map((symbol,i)=>[symbol,i+1]));
const canon=text=>typeof text==='string'?text.charAt(0).toUpperCase()+text.slice(1).toLowerCase():'';
const shapeName={triangle:'triángulo',circle:'círculo'};

// Recover exactly two symbols. Uppercase/lowercase boundaries distinguish Si+N from S+In.
// Older editions may store the answer without standard capitalization or with separators.
export function elementPair(value,allowed){
  if(typeof value!=='string'||value.length>32)return null;
  const text=value.trim(),permitted=symbol=>atomic.has(symbol)&&allowed.includes(symbol);
  if(!/^[A-Za-z]+$/.test(text)){
    const split=text.split(/[\s·.,:;/+_|–—-]+/u).map(canon);
    return split.length===2&&split.every(permitted)?split:null;
  }
  const standard=text.match(/^([A-Z][a-z]?)([A-Z][a-z]?)$/);
  if(standard&&standard.slice(1).every(permitted))return standard.slice(1);
  // A correctly capitalized *single* symbol is a partial selection.
  if(permitted(text))return null;
  const pairs=[];
  for(const cut of [1,2]){
    const pair=[canon(text.slice(0,cut)),canon(text.slice(cut))];
    if(pair.every(permitted))pairs.push(pair);
  }
  return pairs.length===1?pairs[0]:null;
}

export function elementEdition(edition){
  const level=edition.levels[4],left=level.controls.find(field=>field.id==='elementosIzq');
  const right=level.controls.find(field=>field.id==='elementosDer')||
    (left&&level.controls.length===2?level.controls.find(field=>field!==left):null);
  if(!left||!right||level.controls.length!==2||!level.solution)return edition;
  const authored=[...new Set([left,right].flatMap(field=>field.symbols||[]).map(canon).filter(symbol=>atomic.has(symbol)))];
  const read=field=>elementPair(level.solution[field.id],authored)||elementPair(level.solution[field.id],periodic);
  const first=read(left),last=read(right);
  if(!first||!last)return edition;
  const order=[...first,...last],unique=[...new Set(order)];
  const other=[...new Set([...authored,'F','Mg','Na','Cl','O','Ca'])].filter(symbol=>!unique.includes(symbol)).slice(0,2);
  const tray=[...new Set([...authored,...unique,...other])].sort();
  const rows=tray.map(symbol=>({symbol,number:atomic.get(symbol)})).sort((a,b)=>a.number-b.number);
  const mark=(symbol,shape)=>({number:atomic.get(symbol),shape});
  const marks=[mark(order[3],'triangle'),mark(other[0],'circle'),mark(order[2],'triangle'),
    mark(order[1],'triangle'),mark(other[1],'circle'),mark(order[0],'triangle')];
  const strip='En el borde del cajón, la flecha apunta de derecha a izquierda. De izquierda a derecha aparecen estas seis marcas: '+
    marks.map(item=>shapeName[item.shape]+' '+item.number).join(', ')+'.';
  const legend=[{shape:'triangle',use:'Cerradura'},{shape:'circle',use:'Inventario'}];
  const index='El químico usaba el triángulo para la cerradura y el círculo para el inventario. Su tarjeta relaciona cada número atómico con un símbolo. '+
    rows.map(({number,symbol})=>number+' = '+symbol).join(', ')+'.';
  const clues={
    A:{role:'A',title:'La placa bajo la cera',text:strip,elementClue:{kind:'plate',direction:'right-to-left',marks}},
    B:{role:'B',title:'La tarjeta del químico',text:index,elementClue:{kind:'card',legend,rows}}
  };
  const owners=new Set();
  const evidence=level.evidence.map(({role})=>{
    if(Object.hasOwn(clues,role)&&!owners.has(role)){owners.add(role);return clues[role];}
    return {role,title:'El cajón del estudio',text:'El mecanismo tiene cuatro ruedas numeradas. Dos se manejan desde cada casa.'};
  });
  for(const world of ['A','B'])if(!owners.has(world))evidence.push(clues[world]);
  const contributions={
    A:{controlIds:[right.id],objective:'Examina las seis marcas. Averigua qué símbolos ocupan III y IV y ajusta esas dos ruedas.',
      feedback:'Comprueba con la otra casa qué marcas cuentan y qué símbolos corresponden a los dos últimos puestos.',
      success:'Las ruedas III y IV han encajado.',
      solutionHint:'Empieza por el extremo derecho de la placa y avanza hacia la punta de la flecha, a la izquierda. Describe la forma de cada marca. Pide la leyenda y la traducción a la otra casa para elegir tus dos símbolos.'},
    B:{controlIds:[left.id],objective:'Consulta la leyenda y la tabla. Averigua qué símbolos ocupan I y II y ajusta esas dos ruedas.',
      feedback:'Pide las primeras dos cifras que cumplen la leyenda, en el sentido del grabado. Verifica ambas filas en la tarjeta.',
      success:'Las ruedas I y II han encajado.',
      solutionHint:'Los triángulos señalan la cerradura y los círculos son referencias de inventario. Pide las cifras triangulares en el sentido de lectura de la placa. Traduce cada una con su fila de la tabla.'}
  };
  const controls=level.controls.map(field=>({id:field.id,type:'code',label:field===left?'Ruedas I y II':'Ruedas III y IV',
    symbols:tray,wheelPositions:field===left?[1,2]:[3,4],maxLength:4}));
  const revised={...level,sceneEncounter:'elementos',title:'El cajón de los elementos',
    brief:'Alguien dejó seis números en una placa para un cierre que solo tiene cuatro ruedas. La casa habitada conserva la placa. En la abandonada quedó la tarjeta con la que el químico interpretaba sus marcas.',
    controls,evidence,contributions,elementPairs:{[left.id]:first,[right.id]:last}};
  return {...edition,levels:edition.levels.map((item,i)=>i===4?revised:item),
    hints:edition.hints.map((tiers,i)=>i===4?['Examina la forma que acompaña a cada número. La tarjeta explica por qué seis inscripciones pueden servir para cuatro ruedas.',
      'Clasifica las marcas antes de traducir los números. Lee las que pertenecen al cierre en la dirección de la flecha y busca un símbolo por cada número.']:tiers),
    explanations:edition.explanations.map((text,i)=>i===4?'Lee solo los triángulos, de derecha a izquierda. La tabla da '+order.join(' · ')+'. Coloca los dos primeros símbolos en I y II y los dos últimos en III y IV.':text)};
}
