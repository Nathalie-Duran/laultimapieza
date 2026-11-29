const mouths=[['golondrina','Golondrina'],['pez','Pez'],['luna','Luna']];
const traceText={papel:'Tiras de papel seco y una gota de lacre pegada al borde.',hollín:'Polvo de hollín. El negro se deshace al tocar el borde.',barro:'Una costra de barro en la boca y gotas de agua en el fondo.'};
const parcel={title:'La carta para Ada',text:'«Ada, me acuerdo del regreso por las pasarelas. Cuando ya no alcanzaba a verte, todavía oía tus pasos». El papel llega seco dentro de la cápsula de vidrio.'};
export const mailObjects={umbrella:'correo-paraguas-roto',thread:'correo-carrete-hilo',tied:'correo-paraguas-atado',letter:'correo-carta-ada'};
const actions={
  'tomar-paraguas':'A','tomar-hilo':'A','atar-paraguas':'A','colgar-paraguas':'A','recoger-envio':'A',
  'examinar-boca':'B','frotar-sobre':'B','devolver-sobre':'B'
};
const sealText=seal=>'Dos '+(seal.motif==='hoja'?'hojas':'plumas')+' separadas por una '+seal.divider+'.';
function capsuleId(edition,level){
  const next=edition.levels[9];
  const needed=[...new Set((next?.actions||[]).flatMap(action=>[...(action.needs||[]),...(action.take||[])]))];
  const glass=id=>typeof id==='string'&&/recipiente|capsula|cápsula|frasco|vidrio|botella/i.test(id+' '+(edition.objects?.[id]?.[0]||''));
  return needed.find(glass)||(needed.includes(level.onWin?.give)?level.onWin.give:null)||[level.onWin?.give,...(level.actions||[]).map(a=>a.give)].find(glass)||'correo-capsula-vidrio';
}
function seedFor(level){
  return ['via1','via2','via3'].map(id=>String(level.solution[id])).join('|').split('').reduce((total,c)=>(total*31+c.charCodeAt(0))>>>0,7);
}
function clues(level,boxes,letters,seal){
  const plaques=boxes.map(({id,icon,label})=>({id,icon,label}));
  const book={role:'A',title:'El exlibris del destinatario',text:'En el exlibris que conserva Ada hay un motivo repetido y una pequeña figura entre ambas estampas. '+sealText(seal),mailClue:{kind:'bookplate',seal,mouths:plaques}};
  const pipes={role:'B',title:'Las tres bocas del correo',text:'Golondrina, pez y luna identifican tres tubos. Examina el borde de cada boca para saber por cuál llegaron cartas.',mailClue:{kind:'mouths',mouths:plaques}};
  const found=new Set();
  const entries=(level.evidence||[]).map(entry=>{
    if(['A','B'].includes(entry.role)&&!found.has(entry.role)){found.add(entry.role);return entry.role==='A'?book:pipes;}
    return {role:entry.role||'both',title:'El banco del antiguo correo',text:'Las bocas del conducto conservan pequeñas placas de metal.'};
  });
  if(!found.has('A'))entries.push(book);if(!found.has('B'))entries.push(pipes);
  for(const mouth of boxes)entries.push({role:'B',title:'El borde de la boca · '+mouth.label,text:traceText[mouth.trace],mailClue:{kind:'trace',mouth:{...mouth}}});
  for(const letter of letters)entries.push({role:'B',title:'Calco · '+letter.label,text:sealText(letter.seal),mailClue:{kind:'rubbing',letter}});
  return entries;
}
export function mailEdition(edition){
  const level=edition.levels[8];
  if(!level||level.sceneEncounter==='correo'||!['via1','via2','via3'].every(id=>level.controls?.some(field=>field.id===id)&&Object.hasOwn(level.solution||{},id)))return edition;
  const seed=seedFor(level),goodMouth=seed%3,goodSeal=Math.floor(seed/3)%3;
  const boxes=mouths.map(([icon,label],i)=>({id:'boca-'+(i+1),icon,label,trace:['papel','hollín','barro'][(i-goodMouth+3)%3]}));
  const seal={motif:Math.floor(seed/9)%2?'pluma':'hoja',count:2,divider:Math.floor(seed/18)%2?'luna':'estrella'};
  const seals=[seal,{...seal,divider:seal.divider==='luna'?'estrella':'luna'},{...seal,motif:seal.motif==='hoja'?'pluma':'hoja'}];
  const letters=['Sobre de papel crema','Sobre con canto azul','Sobre de papel ocre'].map((label,i)=>({id:'sobre-'+(i+1),label,seal:seals[(i-goodSeal+3)%3]}));
  const capsule=capsuleId(edition,level),objects={...edition.objects,[mailObjects.umbrella]:['Paraguas roto','A'],[mailObjects.thread]:['Carrete de hilo','A'],
    [mailObjects.tied]:['Paraguas con el mango atado','A'],[mailObjects.letter]:['La carta para Ada','A']};
  objects[capsule]||=['Cápsula de vidrio del correo','both'];
  const rule={boxes,letters,seal,receiver:boxes[goodMouth].id,original:letters[goodSeal].id,capsule};
  const updated={...level,title:'El paraguas de los recados',sceneEncounter:'correo',brief:'El antiguo correo del túnel dejó de sonar hace años. Ada busca una carta que nunca llegó a su mesa. Las bocas del correo comunican las dos casas, separadas por el tiempo.',
    controls:[],solution:{},contributions:undefined,actions:[],requires:[],evidence:clues(level,boxes,letters,seal),mailRule:rule};
  return {...edition,objects,levels:edition.levels.map((item,i)=>i===8?updated:item),
    rooms:edition.rooms.map(row=>row[0]===level.room?[row[0],row[1],row[2],'El eco recorre los tubos de la pared. Un mango dejó un cerco en el mostrador del correo.','Las bocas oxidadas desembocan junto al mostrador. En la oscuridad resuena un leve golpe de vidrio.',...row.slice(5)]:row),
    hints:edition.hints.map((item,i)=>i===8?['Compara los residuos de las bocas antes de elegir dónde tender el paraguas.','El sello tiene dos detalles. Frota el papel sobre cada relieve y compara ambos con el exlibris.']:item),
    explanations:edition.explanations.map((item,i)=>i===8?'La boca con papel seco y lacre es la que llevaba cartas. El único sobre cuyo relieve reproduce ambos detalles del exlibris contiene el envío de Ada.':item)};
}

function saved(state,step,name){return state.flags?.includes(step+':correo-'+name)===true;}
export function mailEvidenceAvailable(level,state,entry,step=9){
  const clue=entry?.mailClue;
  if(clue?.kind==='trace')return Boolean(level?.mailRule&&saved(state,step,'boca-vista-'+clue.mouth.id));
  if(clue?.kind==='rubbing')return Boolean(level?.mailRule&&saved(state,step,'frotado-'+clue.letter.id));
  return true;
}
export function mailView(level,state,role,step=9){
  const rule=level.mailRule;if(!rule)return {};
  const has=name=>saved(state,step,name),forB=role!=='A',forA=role!=='B';
  const examined=rule.boxes.filter(mouth=>has('boca-vista-'+mouth.id)).map(mouth=>mouth.id);
  const rubbings=rule.letters.filter(letter=>has('frotado-'+letter.id)).map(letter=>letter.id);
  const hung=has('colgado'),returned=has('devuelto'),collected=has('recogido');
  const mailStatus={umbrella:has('paraguas'),thread:has('hilo'),tied:has('atado'),hung,returned,sent:returned,collected,
    ...(hung?{mouth:rule.receiver}:{}),examined:forB?examined:[],rubbings:forB?rubbings:[]};
  const mouthView=rule.boxes.map(({id,icon,label,trace})=>({id,icon,label,...(forB&&examined.includes(id)?{trace,text:traceText[trace]}:{})}));
  const mailPuzzle={mouths:mouthView,...(forA?{seal:rule.seal}:{}),
    ...(forB&&hung?{letters:rule.letters.map(({id,label,seal})=>({id,label,...(rubbings.includes(id)?{seal,text:sealText(seal)}:{})}))}:{}),
    ...(forA&&returned?{delivery:parcel}:{})};
  return {mailStatus,mailPuzzle};
}

const blocked=message=>({valid:false,changed:false,message});
const repeated=message=>({valid:true,changed:false,message});
export function mailMove(level,state,role,input,step=9){
  const rule=level.mailRule,id=input.action;if(!rule||input.op!=='act'||!Object.hasOwn(actions,id))return null;
  const world=input.world||role;
  if((role!=='solo'&&role!==world)||actions[id]!==world)return {...blocked('Esa maniobra pertenece a la otra casa.'),forbidden:true};
  const has=name=>saved(state,step,name),ok=(name,message,effects={})=>({valid:true,changed:true,message,flags:[step+':correo-'+name],...effects});
  if(id==='tomar-paraguas')return has('paraguas')?repeated('Ya recogiste el paraguas.'):ok('paraguas','Has recogido el paraguas roto.',{give:mailObjects.umbrella});
  if(id==='tomar-hilo')return has('hilo')?repeated('Ya recogiste el hilo.'):ok('hilo','Has recogido el carrete de hilo.',{give:mailObjects.thread});
  if(id==='atar-paraguas'){
    if(has('atado'))return repeated('El mango ya está sujeto.');
    if(!has('paraguas')||!has('hilo'))return blocked('Recoge el paraguas y el carrete de hilo.');
    return ok('atado','El mango queda sujeto al hilo. Ya puedes colgar el paraguas boca arriba.',{take:[mailObjects.umbrella,mailObjects.thread],give:mailObjects.tied});
  }
  if(id==='examinar-boca'||id==='colgar-paraguas'){
    const mouth=rule.boxes.find(option=>option.id===input.mouth);
    if(!mouth)return blocked('Elige una de las tres bocas marcadas.');
    if(id==='examinar-boca')return has('boca-vista-'+mouth.id)?repeated(traceText[mouth.trace]):ok('boca-vista-'+mouth.id,traceText[mouth.trace],{observedMouth:mouth.id});
    if(has('colgado'))return repeated('El paraguas ya está colgado bajo la boca del correo.');
    if(!has('atado'))return blocked('Ata el hilo al mango antes de colgar el paraguas.');
    const correct=mouth.id===rule.receiver,decision={field:'correo-boca',value:mouth.id,correct};
    if(!correct)return {...repeated('El paraguas queda vacío. Contrasta la insignia con la boca que conserva papel seco y lacre.'),decision};
    return ok('colgado','El hilo sostiene el paraguas boca arriba. En la otra casa han ido cayendo sobres en la tela.',{take:[mailObjects.tied],decision});
  }
  if(id==='frotar-sobre'||id==='devolver-sobre'){
    if(!has('colgado'))return blocked('El paraguas aún no ha llegado a esta casa.');
    const letter=rule.letters.find(option=>option.id===input.letter);
    if(!letter)return blocked('Elige uno de los sobres que han caído en el paraguas.');
    if(id==='frotar-sobre')return has('frotado-'+letter.id)?repeated(sealText(letter.seal)):ok('frotado-'+letter.id,'En el calco aparece el relieve. '+sealText(letter.seal),{observedLetter:letter.id});
    if(has('devuelto'))return repeated('La cápsula ya salió por el tubo de retorno.');
    if(!has('frotado-'+letter.id))return blocked('Frota este sobre con el carboncillo para examinar su sello.');
    const correct=letter.id===rule.original,decision={field:'correo-sobre',value:letter.id,correct};
    if(!correct)return {...repeated('La marca no coincide con el exlibris. Comprueba tanto el motivo repetido como el emblema central.'),decision};
    return ok('devuelto','La cápsula de vidrio emprende el viaje de vuelta con el sobre dentro.',{decision});
  }
  if(has('recogido'))return repeated('La carta ya está en poder de Ada.');
  if(!has('devuelto'))return blocked('El tubo de retorno todavía está vacío.');
  return ok('recogido','Ada guarda la carta y la cápsula de vidrio en el inventario.',{completed:true,give:rule.capsule,extraGive:mailObjects.letter});
}

export function mailHint(level,state,tier,role,step=9){
  if(!level.mailRule)return null;
  const has=name=>saved(state,step,name);
  if(has('devuelto'))return 'La cápsula llegó por el tubo de retorno. Recoge la carta en Casa habitada.';
  if(has('colgado')){
    if(role==='A')return 'Observa el exlibris. Describe tanto el motivo repetido como la figura que aparece entre sus dos estampas.';
    if(tier==='open')return 'Pon una hoja de papel sobre el relieve de cada sobre y frótala con carboncillo.';
    return 'Compara los calcos con los dos rasgos del exlibris. El sobre elegido debe compartir el motivo repetido y la figura central.';
  }
  if(role==='B')return tier==='open'?'Mira el borde de las tres bocas. ¿Qué restos dejarían unas cartas antiguas?':'El papel seco y el lacre identifican la boca del correo. Comunica la insignia grabada en esa boca.';
  return tier==='open'?'Necesitas un recipiente abierto que pueda quedar suspendido bajo un tubo. Mira qué objetos hay en el banco.':'Recoge el paraguas y el carrete. Ata el hilo al mango y cuélgalo bajo la insignia de la boca que conserva papel seco y lacre en la otra casa.';
}
