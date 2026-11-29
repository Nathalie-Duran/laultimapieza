const sheets = [
  {id:'atrio', label:'Hoja con orla de tinta', profile:[-2,1,-1], edge:'Arriba hay una muesca profunda. En medio sobresale una lengüeta corta y abajo falta un trocito.', beginning:'Cuando paró la lluvia, guardé…', tail:'puente'},
  {id:'ribera', label:'Hoja con filigrana', profile:[1,-2,1], edge:'Entre dos lengüetas cortas falta un rectángulo profundo.', beginning:'Antes de que sonara la campana del patio, puse a cubierto…', tail:'trenza'},
  {id:'huerta', label:'Hoja con un ojal', profile:[-1,-1,2], edge:'Faltan dos trozos pequeños, uno sobre el otro. Al pie queda una lengüeta larga.', beginning:'Después del segundo trueno, dejé…', tail:'isla'}
];
const tails = [
  {id:'isla', label:'Margen con mancha de té', profile:[1,1,-2], edge:'Dos lengüetas pequeñas arriba y en medio. Abajo, una hendidura profunda.', ending:'…la carta del jardinero dentro del libro de visitas.'},
  {id:'puente', label:'Margen doblado', profile:[2,-1,1], edge:'Una lengüeta larga arriba, un entrante corto en medio y un saliente corto abajo.', ending:'…los sobres de repuesto en el cajón del aparador.'},
  {id:'trenza', label:'Margen mordido por la humedad', profile:[-1,2,-1], edge:'Una lengüeta larga en el centro, con dos huecos cortos a sus lados, uno arriba y otro abajo.', ending:'…la fotografía de los dos niños bajo la campana de cristal.'}
];
const locations = [
  {id:'libro',label:'Dentro del libro de visitas'},
  {id:'campana',label:'Bajo la campana de cristal'},
  {id:'cajon',label:'En el cajón del aparador'}
];
const moments = [
  {id:'lluvia',label:'Cuando paró la lluvia'},
  {id:'trueno',label:'Después del segundo trueno'},
  {id:'patio',label:'Antes de la campana del patio'}
];
const finding = 'Ada puso la fotografía de los dos niños bajo la campana de cristal antes de que sonara la del patio. Ahora se entiende por qué se conserva la foto aunque el agua deshiciera sus cartas.';

export function initial(){
  return {onPress:null, joined:[], where:false, when:false, solved:false};
}

export function view(state,role){
  if(role !== 'A' && role !== 'B') return null;
  if(state.solved) return {phase:'solved', finding};
  const phase = state.joined.length === sheets.length ? 'index' : 'press';
  const result = {phase, joined:state.joined.length, onPress:state.onPress, where:state.where, when:state.when};
  if(role === 'A'){
    return {...result,
      scraps:sheets.map(({id,label,profile,edge,beginning})=>{
        const joined = state.joined.includes(id);
        return {id,label,profile:[...profile],edge,joined,...(joined ? {reading:beginning} : {})};
      }),
      entries:phase === 'index' ? locations.map(item=>({...item})) : []};
  }
  return {...result,
    scraps:tails.map(({id,label,profile,edge,ending})=>{
      const sheet = sheets.find(item=>item.tail === id);
      const joined = state.joined.includes(sheet.id);
      return {id,label,profile:[...profile],edge,joined,...(joined ? {reading:ending, leftLabel:sheet.label} : {})};
    }),
    entries:phase === 'index' ? moments.map(item=>({...item})) : []};
}

export function move(state,role,input = {}){
  const unchanged = (message, judged = false)=>({changed:false, message, ...(judged ? {judged:true} : {})});
  if(role !== 'A' && role !== 'B') return unchanged('Elige un puesto de la mesa de restauración.');
  if(state.solved) return unchanged('La ficha de la fotografía ya está completa.');
  const {action, value} = input ?? {};
  if(action === 'tender' && role === 'A'){
    const sheet = sheets.find(item=>item.id === value);
    if(!sheet || state.joined.includes(value)) return unchanged('Escoge el comienzo de una hoja pendiente.');
    if(state.onPress === value) return unchanged('Esa hoja ya está en la prensa.');
    state.onPress = value;
    return {changed:true, message:'El comienzo de la hoja está sujeto. Describe la rotura desde el margen superior hasta el inferior.'};
  }
  if(action === 'unir' && role === 'B'){
    if(!state.onPress) return unchanged('Pide al otro puesto que tienda un comienzo en la prensa.');
    const tail = tails.find(item=>item.id === value);
    if(!tail || sheets.some(item=>item.tail === value && state.joined.includes(item.id))) return unchanged('Escoge un margen que siga suelto.');
    const sheet = sheets.find(item=>item.id === state.onPress);
    if(sheet.tail !== value) return unchanged('Una parte se monta sobre la otra y queda una zona sin papel. Comparad las tres alturas, de arriba abajo, y probad otro margen.',true);
    state.joined.push(sheet.id);
    state.onPress = null;
    return {changed:true, message:state.joined.length === sheets.length
      ? 'Las tres cartas han quedado tendidas. Comparad la lectura de sus dos mitades para completar la ficha de la fotografía.'
      : 'La junta queda plana y la tinta cruza la rotura. Cada casa puede leer su mitad. La prensa está libre.'};
  }
  if(action === 'anotar'){
    if(state.joined.length !== sheets.length) return unchanged('Para distinguir los tres sucesos, restaura primero las tres hojas.');
    const isA = role === 'A';
    const options = isA ? locations : moments;
    const key = isA ? 'where' : 'when';
    if(state[key]) return unchanged('Tu anotación ya figura en la ficha.');
    if(!options.some(item=>item.id === value)) return unchanged('Escoge una anotación de tu ficha.');
    if(value !== (isA ? 'campana' : 'patio')) return unchanged(isA
      ? 'Busca el final que habla de la fotografía. Pide que te lean dónde acabó ese objeto.'
      : 'Pide que te lean el comienzo de la hoja cuyo final habla de la fotografía. Las otras cartas fechan sucesos distintos.',true);
    state[key] = true;
    if(state.where && state.when){
      state.solved = true;
      return {changed:true, solved:true, judged:true, message:finding};
    }
    return {changed:true, message:'La anotación está asentada. Falta el dato que debe registrar el otro puesto.'};
  }
  return unchanged('Ese movimiento corresponde a otro puesto o instrumento.');
}
