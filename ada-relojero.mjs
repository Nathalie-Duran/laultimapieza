const shortest = -2;
const longest = 4;
const reference = [0, 6, 12];
const verdicts = [
  {id:'adelanta', label:'El reloj adelanta'},
  {id:'atrasa', label:'El reloj atrasa'},
  {id:'coincide', label:'Las dos marchas coinciden'}
];
const waiting = {
  ready:'A puede dar cuerda y soltar el escape.',
  running:'La tira ha pasado por el tambor. B puede levantarla.',
  exposed:'B tiene a la vista las marcas de ambos relojes.',
  read:'El ensayo ha quedado asentado. A puede regular el péndulo y probarlo de nuevo.',
  solved:'El reloj conserva el paso en los dos intervalos.'
};
const plate = 'En doce segundos del patrón, alargar el péndulo una división quita dos pulsos al reloj. Acortarlo una división añade dos.';
const finding = 'Al margen del registro de la tormenta, Ada escribió «primero el golpe, después el cristal». El reloj ya guarda el paso del patrón y permite conservar el orden de esas dos anotaciones.';

export function initial(){
  return {position:0, trial:0, testedPosition:null, phase:'ready'};
}

function traces(position){
  const halfway = 8 - position;
  return [0, halfway, 2 * halfway];
}

export function view(state, role){
  if(role !== 'A' && role !== 'B') return null;
  const result = {phase:state.phase, trial:state.trial, status:waiting[state.phase]};
  if(state.phase === 'solved') return {...result, finding};
  if(role === 'A'){
    return {...result, position:state.position, shortest, longest, plate,
      canTest:state.phase === 'ready' || (state.phase === 'read' && state.position !== state.testedPosition),
      canAdjust:state.phase === 'read'};
  }
  const visible = state.phase === 'exposed' || state.phase === 'read';
  return {...result, canLift:state.phase === 'running', canRead:state.phase === 'exposed',
    strip:visible ? {reference:[...reference], clock:traces(state.testedPosition)} : null,
    verdicts:state.phase === 'exposed' ? verdicts.map(item=>({...item})) : []};
}

export function move(state, role, input = {}){
  const unchanged = (message, judged = false)=>({changed:false, message, ...(judged ? {judged:true} : {})});
  if(role !== 'A' && role !== 'B') return unchanged('Elige un puesto del taller.');
  if(state.phase === 'solved') return unchanged('El reloj ya ha quedado ajustado.');
  const {action, value} = input ?? {};
  if(action === 'ensayar' && role === 'A'){
    if(state.phase !== 'ready' && state.phase !== 'read') return unchanged('Falta que se lea el ensayo en el tambor.');
    if(state.phase === 'read' && state.position === state.testedPosition) return unchanged('La tuerca sigue en la posición del último ensayo. Gírala antes de repetir la marcha.');
    state.trial += 1;
    state.testedPosition = state.position;
    state.phase = 'running';
    return {changed:true, message:'El escape ha corrido doce segundos del patrón. El tambor de la otra casa ha recogido sus pulsos.'};
  }
  if(action === 'levantar' && role === 'B'){
    if(state.phase !== 'running') return unchanged('Primero tiene que pasar una tira nueva por el tambor.');
    state.phase = 'exposed';
    return {changed:true, message:'La tira sale entera. Lee cuántos pulsos llevaba cada mecanismo en las tres señales.'};
  }
  if(action === 'dictaminar' && role === 'B'){
    if(state.phase !== 'exposed' || !verdicts.some(entry=>entry.id === value)) return unchanged('Levanta la tira y elige la lectura que muestran sus dos series.');
    const last = traces(state.testedPosition)[2];
    const expected = last === reference[2] ? 'coincide' : last > reference[2] ? 'adelanta' : 'atrasa';
    if(value !== expected) return unchanged('Cada columna se tomó en el mismo instante para ambos relojes. Compara cuántos pulsos acumuló cada uno.',true);
    if(expected === 'coincide'){
      state.phase = 'solved';
      return {changed:true, solved:true, judged:true, message:finding};
    }
    state.phase = 'read';
    return {changed:true, message:'La lectura ha quedado asentada. Di al puesto del regulador cuántos pulsos sobran o faltan al final de la tira.'};
  }
  if(action === 'regular' && role === 'A'){
    if(state.phase !== 'read') return unchanged('Espera a que la otra casa lea la tira de esta marcha.');
    if(value !== 'alargar' && value !== 'acortar') return unchanged('Elige en qué sentido girar la tuerca.');
    const next = state.position + (value === 'alargar' ? 1 : -1);
    if(next < shortest || next > longest) return unchanged('La tuerca ha llegado al tope de la rosca.');
    state.position = next;
    return {changed:true, message:'La tuerca ha recorrido una división.'};
  }
  return unchanged('Ese movimiento corresponde a otro puesto o instrumento.');
}
