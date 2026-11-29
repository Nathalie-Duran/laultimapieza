const tankCapacity=12;
const measures={grande:5,pequeno:3};
const beds={
  grava:{name:'Bancal de grava',litresPerCm:2,line:2},
  juncos:{name:'Bancal de juncos',litresPerCm:1,line:2}
};
const windows=[
  {id:'umbral',name:'Mirilla del umbral',mark:'Garza'},
  {id:'muro',name:'Mirilla del muro',mark:'Rueda'}
];
const revealed='Los dos ramales levantan el aliviadero. El agua de la tormenta rodea el semillero por el desagüe exterior. Bajo la mesa, los sobres que guardó Ada siguen secos.';
const routes=[
  ['cisterna','grande'],['cisterna','pequeno'],['grande','pequeno'],['pequeno','grande'],
  ['grande','grava'],['pequeno','grava'],['grande','juncos'],['pequeno','juncos'],
  ['grande','cisterna'],['pequeno','cisterna'],['grava','cisterna'],['juncos','cisterna']
];

export function initial(){
  return {water:{cisterna:tankCapacity,grande:0,pequeno:0,grava:0,juncos:0},
    sounded:{grava:false,juncos:false},lastBed:null,testWindow:null,solved:false};
}

export function view(state,role){
  const common={solved:state.solved,reveal:state.solved?revealed:null};
  if(role==='A'){
    const test=windows.find(item=>item.id===state.testWindow);
    return {...common,tank:{amount:state.water.cisterna,capacity:tankCapacity},
      jugs:Object.fromEntries(Object.entries(measures).map(([id,capacity])=>[id,{amount:state.water[id],capacity}])),
      sondasListas:Object.keys(beds).every(id=>state.sounded[id]),testMark:test?.mark||null};
  }
  if(role==='B'){
    return {...common,beds:Object.entries(beds).map(([id,bed])=>{
      const reading=state.sounded[id]?{height:state.water[id]/bed.litresPerCm,line:bed.line,litresPerCm:bed.litresPerCm,maxHeight:tankCapacity/bed.litresPerCm}:null;
      return {id,name:bed.name,reading};
    }),testRunning:Boolean(state.testWindow),windows:windows.map(item=>({...item}))};
  }
  return null;
}

const unchanged=message=>({changed:false,message});
const changed=message=>({changed:true,message});

function pour(state,value){
  if(state.testWindow)return unchanged('Cierra el caudal de ensayo antes de mover el agua.');
  const route=routes.find(([from,to])=>value===from+'-'+to);
  if(!route)return unchanged('Elige uno de los trasvases disponibles.');
  const [from,to]=route;
  const amount=Math.min(state.water[from],(measures[to]||tankCapacity)-state.water[to]);
  if(!amount)return unchanged('El recipiente de origen está vacío o el de destino está lleno.');
  state.water[from]-=amount;
  state.water[to]+=amount;
  if(Object.hasOwn(beds,to))state.lastBed=to;
  return changed('Han pasado '+amount+(amount===1?' litro.':' litros.'));
}

function release(state){
  if(state.testWindow)return unchanged('La descarga está en marcha. Comunica la marca del testigo.');
  if(!Object.keys(beds).every(id=>state.sounded[id]))return unchanged('Falta medir los dos bancales desde el puesto de observación.');
  if(!Object.entries(beds).every(([id,bed])=>state.water[id]===bed.line*bed.litresPerCm))
    return {...unchanged('El aliviadero no abre. Pide que comprueben la altura del agua frente a cada raya de aforo.'),judged:true};
  // The last pilot branch to reach working pressure lifts its own inspection flag.
  const window=state.lastBed==='grava'?windows[0]:windows[1];
  state.testWindow=window.id;
  return changed('El aliviadero ha abierto. Comunica qué figura ha subido en el testigo para que observen la descarga.');
}

export function move(state,role,input){
  if(state.solved)return unchanged('Ada dejó seco el semillero. El ensayo ya está resuelto.');
  const {action,value}=input||{};
  if(role==='A'){
    if(action==='trasvasar')return pour(state,value);
    if(action==='ensayar')return release(state);
    if(action==='cerrar'&&state.testWindow){
      state.testWindow=null;
      return changed('Caudal de ensayo cerrado. El agua dosificada permanece en ambos bancales.');
    }
  }
  if(role==='B'&&action==='sondar'&&typeof value==='string'&&Object.hasOwn(beds,value)){
    if(state.sounded[value])return unchanged('La regla sigue colocada y muestra el nivel actual.');
    state.sounded[value]=true;
    return changed('La regla ha tocado fondo. Lee la marca de aforo y su equivalencia en litros.');
  }
  if(role==='B'&&action==='observar'&&windows.some(item=>item.id===value)){
    if(!state.testWindow)return unchanged('Espera a que se abra el caudal de ensayo.');
    const correct=value===state.testWindow;
    state.testWindow=null;
    if(!correct)return {...changed('Por esta mirilla solo se ve la pared seca. Pide otra descarga y contrasta el testigo con la placa.'),judged:true};
    state.solved=true;
    return {changed:true,solved:true,judged:true,message:revealed};
  }
  return unchanged('Ese mando no está disponible en este puesto.');
}
