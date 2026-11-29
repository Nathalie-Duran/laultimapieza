import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {seasonCareer, rememberStage, mergeStageEvidence} from '../season-career.mjs';
import {recordAttempt} from '../trial-scoring.mjs';
import {readAnalytics} from '../analytics.mjs';
import {creditMansionArcade,creditSeasonArcade,creditPublishedChallenge,markRoomCooperation} from '../valdemar-wallet.mjs';

test('el marcador usa el premio confirmado, aísla las temporadas y conserva los hallazgos con puntuación histórica',()=>{
  const data={valdemarCaseProgress:{paid:{1:{choice:'saved',hourStep:5,
    explorerLup:{discovery:{caseId:1,points:10}}},13:{choice:'saved'}}}};
  recordAttempt(data,'paid',1,'mansion/3','a',false,{skill:'Empatía'});
  recordAttempt(data,'paid',1,'mansion/3','b',true,{skill:'Empatía'});
  recordAttempt(data,'paid',1,'mansion/3','b',true,{skill:'Empatía'});
  for(const answer of ['a','b','c'])recordAttempt(data,'paid',13,'hour/1',answer,false,{skill:'Empatía'});
  recordAttempt(data,'paid',13,'hour/1','d',true,{skill:'Empatía'});
  for(const answer of ['a','b','c','d','e'])recordAttempt(data,'paid',25,'hour/1',answer,false,{skill:'Empatía'});
  recordAttempt(data,'paid',25,'hour/1','f',true,{skill:'Empatía'});
  recordAttempt(data,'editorial',37,'deduction','z',true);
  const career=seasonCareer(data,'paid');
  assert.equal(career.specializationThreshold,5);
  assert.deepEqual(career.skillSeasons.map(s=>[s.points,s.solved]),[[18,2],[4,1],[0,1],[0,0]]);
  assert.deepEqual(career.skillSeasons.map(s=>s.skills.filter(skill=>skill.unlocked).map(skill=>skill.specialty)),
    [['Rastreo de indicios','Mediación'],[],[],[]]);
  assert.equal(career.skillSeasons[3].skills.length,8);
  assert.deepEqual(career.caseResults[13].skills,[{name:'Empatía',points:4}]);
  assert.equal(career.caseResults[1].skills.reduce((sum,s)=>sum+s.points,0),18);
  assert.equal(career.xp,650);
  assert.deepEqual(seasonCareer(data,'editorial').skillSeasons.map(s=>s.points),[0,0,0,10]);
  assert.deepEqual(seasonCareer(data,'paid'),career);
});

test('los KPI suman recibos de jugadores en la temporada correspondiente sin acumular fichas y recibos del mismo hallazgo',async()=>{
  const first={progress:{1:{explorerLup:{discovery:{caseId:1,points:10}}}},trial_scores:{1:{explorer:{skill:'Observación',awarded:8}}}};
  const second={trial_scores:{13:{'hour/2':{skill:'Observación',awarded:4}}}};
  const query=async sql=>{
    if(sql.includes('AS trial_scores')){
      assert.match(sql,/trialScores\.paid/);
      return [first,second];
    }
    return sql.startsWith('SELECT COUNT')?[{total:0}]:[];
  };
  const {rewards}=await readAnalytics(query,{days:7,billingEnabled:false,stories:[]});
  assert.deepEqual(rewards.skillSeasons.map(s=>s.skills['Observación']),[8,4,0,0]);
  assert.equal(rewards.skills,undefined);
});

test('Only verified progress from the current account scope earns season XP', () => {
  const data = {valdemarCaseProgress: {
    paid: {1: {mode:'duo', hourStep:2, choice:'close', deduced:true}},
    editorial: {2: {hourStep:4}}
  }, valdemarSeasonOne: {paid:{won:[1,1,0,49], opened:[1,2]}}, seasonEnding:'abrir'};
  const profile = seasonCareer(data,'paid');
  assert.equal(profile.xp, 20 + 300 + 50 + 20);
  assert.deepEqual(profile.skillSeasons.map(board=>[board.skills.length,board.points]),Array(4).fill([8,0]));
  assert.deepEqual(profile.pieces,[1,0,0,0]);
  assert.equal(seasonCareer(data,'editorial').xp,40);
  assert.deepEqual(seasonCareer(data,'paid'),profile);
});

test('One shared complex testimony stage earns 30 XP once across replays and merges', () => {
  const team = {hourStep:1}, solo = {hourStep:1};
  const stage = {mode:'multi',materials:[{kind:'testimony'}]};
  rememberStage(team,0,stage,true);
  rememberStage(team,0,stage,true);
  mergeStageEvidence(solo,team);
  mergeStageEvidence(solo,team);
  const career = seasonCareer({valdemarCaseProgress:{paid:{8:solo}}},'paid');
  assert.equal(career.xp,30);
  assert.equal(career.skillSeasons[0].points,0);
  assert.equal(career.modes.cooperative,1);
});

test('A board grants its seal only with twelve distinct endings', () => {
  const records = Object.fromEntries(Array.from({length:12},(_,i) => [i+1,{choice:'saved'}]));
  const data = {valdemarCaseProgress:{paid:records}};
  let career = seasonCareer(data,'paid');
  assert.equal(career.xp,12*300+1000+500);
  assert.deepEqual(career.pieces,[12,0,0,0]);
  assert.equal(career.level,11);
  assert.equal(career.nextLevelXp,5500);
  delete records[4];
  career = seasonCareer(data,'paid');
  assert.equal(career.xp,11*300);
  assert.equal(career.achievements.find(item => item.name === 'Colección completa').progress,0);
});

test('las 24 estaciones, los retos de edición y la cooperación cuentan una vez sin sumar compras o visitas',()=>{
  const data={valdemarCaseProgress:{paid:{13:{hourStep:1,mode:'duo',inventory:{0:{items:['a','a','b']}},stageEvidence:{0:{solo:true}}},25:{mode:'solo'}}}};
  const empty=seasonCareer(data,'paid');assert.deepEqual(empty.modes,{solo:1,cooperative:0,unknown:0});
  assert.deepEqual(empty.inventory,[0,2,0,0]);
  for(const id of [1,13,25,37]){
    for(let n=0;n<6;n++){
      const name='estacion-'+n,amount=n===3||n===5?2:1;
      for(let repeat=0;repeat<2;repeat++){
        if(id===1)creditMansionArcade(data,'paid',name,amount);
        else creditSeasonArcade(data,'paid',id,name,amount);
        if(n===0)markRoomCooperation(data,'paid',id,name);
      }
    }
  }
  const wallet=data.valdemarSeasonOne.paid;
  wallet.entries.push({id:'compra',kind:'renewal',amount:1},{id:'visita',kind:'open',amount:-1,caseId:13});
  const solveEditions=()=>{
    creditPublishedChallenge(data,'paid','diario',1,false,true);
    creditPublishedChallenge(data,'paid','semanal',1,true,true);
    creditPublishedChallenge(data,'paid','publicado',46,false,false);
  };
  solveEditions();solveEditions();
  const profile=seasonCareer(data,'paid');
  assert.equal(profile.xp,10+16*10+8*30+10+30+10);
  assert.deepEqual(profile.skillSeasons.map(board=>board.points),[0,0,0,0]);
  assert.equal(profile.achievements.find(a=>a.name==='Investigación en equipo').progress,4);
  assert.equal(profile.achievements.filter(a=>a.goal===6&&a.progress===6).length,4);
  assert.ok(profile.skillSeasons.every(board=>board.skills.every(skill=>!skill.unlocked)));
  assert.equal(seasonCareer(data,'editorial').xp,0);
  assert.equal(seasonCareer({valdemarCaseProgress:{paid:{1:{mode:'duo',inventory:{0:{items:[]}}}}}},'paid').xp,0);
});

test('una misión editorial entrega experiencia por su tipo aunque cambie su número de llaves',()=>{
  const data={};
  for(const importe of [1,2,3]){
    for(let i=0;i<3;i++)creditPublishedChallenge(data,'paid','edicion-prueba-'+importe,1,importe,false,'Ensayo','mission');
  }
  const career=seasonCareer(data,'paid');
  assert.equal(career.xp,60);
  assert.equal(career.achievements.find(a=>a.name==='Primera edición resuelta').progress,3);
});

test('Mi personaje abre la temporada disponible desde cero, cambia de tablero sin otra petición y admite el enlace del resumen',async()=>{
  const data={};
  recordAttempt(data,'paid',12,'deduction','correcta',true);
  const career=seasonCareer(data,'paid'), elements=new Map();
  const result={career,access:{seasons:[
    {number:1,previousReady:true,completed:12,availableCases:[12]},
    {number:2,previousReady:true,completed:0,availableCases:[13]}
  ]}};
  let reads=0;
  const window={location:{hash:'#perfil?seccion=trayectoria'},customElements:{get:k=>elements.get(k),define:(k,v)=>elements.set(k,v)},
    GameAccountBridge:{isSignedIn:()=>true,request:async()=>{reads++;return result;}}};
  runInNewContext(await readFile(new URL('../web/profile-notebook.js',import.meta.url),'utf8'),{window,HTMLElement:class{},Intl,URLSearchParams});
  const panel=new (elements.get('profile-collection'))(), picker={}, board={};
  Object.assign(panel,{isConnected:true,hasAttribute:key=>key==='data-career',
    querySelector:key=>key==='[data-skill-season]'?picker:board});
  await panel.connectedCallback();
  assert.match(panel.innerHTML,/<option value="2" selected>/);
  assert.match(panel.innerHTML,/<strong>0 puntos de habilidad<\/strong>/);
  assert.doesNotMatch(panel.innerHTML,/Especialización conseguida/);
  picker.value='1';picker.onchange();
  assert.match(board.innerHTML,/Temporada 1.*10 puntos de habilidad.*Deducción · Especialización conseguida/);
  picker.value='4';picker.onchange();
  assert.match(board.innerHTML,/Temporada 4.*0 puntos de habilidad/);
  assert.doesNotMatch(board.innerHTML,/Especialización conseguida/);
  assert.equal(reads,1);
  window.location.hash='#perfil?seccion=trayectoria&temporada=1';
  await panel.connectedCallback();
  assert.match(panel.innerHTML,/<option value="1" selected>/);
  assert.match(panel.innerHTML,/<strong>10 puntos de habilidad<\/strong>/);
});

test('Account navigation renders collectible progress and the key history for the signed-in owner', async () => {
  const elements = new Map(), paths = [];
  const wallet = {season:1,balance:2,balances:[2,0,9,1],history:[]};
  const historyNode = {};
  const career = seasonCareer({valdemarCaseProgress:{paid:{1:{choice:'completed',missionPrize:2}}}},'paid');
  assert.equal(career.xp,320);
  const window = {
    customElements:{get:key=>elements.get(key), define:(key,cls)=>elements.set(key,cls)},
    Colecciones:{seasons: Array.from({length:4},(_,i)=>({board:'board'+i,name:'Temporada '+i,seal:'Reliquia '+i}))},
    GameAccountBridge:{isSignedIn:()=>true,request:async path=>{ paths.push(path);return {wallet,career}; }},
    Keyring:{}
  };
  class HTMLElement {}
  runInNewContext(await readFile(new URL('../web/keyring.js',import.meta.url),'utf8'),{window});
  window.Keyring={...window.Keyring,history:value=>{assert.equal(value,wallet);return historyNode;}};
  runInNewContext(await readFile(new URL('../web/profile-notebook.js',import.meta.url),'utf8'),{window,HTMLElement,Intl});
  const collection = new (elements.get('profile-collection'))();
  collection.isConnected = true;
  collection.hasAttribute = () => false;
  await collection.connectedCallback();
  assert.match(collection.innerHTML,/Mis logros/);
  assert.doesNotMatch(collection.innerHTML,/Mis reliquias/);
  collection.hasAttribute=name=>name==='data-collection';
  await collection.connectedCallback();
  assert.doesNotMatch(collection.innerHTML,/Mis logros/);
  assert.match(collection.innerHTML,/Mis sellos de temporada/);
  for(let n=0;n<4;n++)assert.ok(collection.innerHTML.includes('href="#board'+n+'?seccion=sello"'));
  assert.match(collection.innerHTML,/1 de 12 piezas/);
  assert.match(collection.innerHTML,/Inventario de las aventuras/);
  collection.hasAttribute=name=>name==='data-career';
  const selector={},board={};
  collection.querySelector=selectorText=>selectorText==='[data-skill-season]'?selector:board;
  await collection.connectedCallback();
  for(const text of ['Mi trayectoria · experiencia total','Aprendiz','su especialización','En solitario','En cooperación','Mis habilidades de temporada']){
    assert.ok(collection.innerHTML.includes(text));
  }
  assert.equal(collection.innerHTML.match(/<option /g).length,4);
  selector.value='4';selector.onchange();
  assert.match(board.innerHTML,/Temporada 4/);
  assert.equal(board.innerHTML.match(/<li>/g).length,8);
  const keyring = new (elements.get('profile-collection'))();
  keyring.isConnected = true;
  keyring.hasAttribute = name => name === 'data-keys';
  keyring.querySelector = () => ({append:node=>assert.equal(node,historyNode)});
  await keyring.connectedCallback();
  assert.match(keyring.innerHTML,/2 llaves disponibles/);
  assert.match(keyring.innerHTML,/9 llaves disponibles/);
  assert.match(keyring.innerHTML,/0 llaves disponibles/);
  assert.match(keyring.innerHTML,/1 llave disponible/);
  assert.deepEqual(paths,['/api/valdemar/partidas','/api/valdemar/partidas','/api/valdemar/partidas','/api/valdemar/seasons']);
});

test('el resumen de cada aventura usa su propio expediente y respeta las llaves históricas sin desglose',()=>{
  for(let id=1;id<=48;id++){
    const data={valdemarCaseProgress:{paid:{[id]:{hourStep:2,choice:'saved',deduced:true,stageEvidence:{0:{complex:true,cooperative:true}}}},
      editorial:{[id]:{choice:'editorial-only'}}},
      valdemarSeasonOne:{paid:{won:[id],entries:[{caseId:id,amount:2},{caseId:id,amount:-1},{caseId:null,amount:1}]}}};
    const career=seasonCareer(data,'paid'), summary=career.caseResults[id];
    assert.equal(summary.xp,390);assert.equal(summary.completionXp,300);
    assert.equal(summary.earnedKeys,2);assert.deepEqual(summary.skills,[]);
    assert.equal(career.pieces[Math.floor((id-1)/12)],1);
    delete data.valdemarSeasonOne.paid.entries;
    assert.equal(seasonCareer(data,'paid').caseResults[id].earnedKeys,null);
    assert.equal(seasonCareer(data,'editorial').caseResults[id].xp,300);
  }
});

test('el cuaderno solo sugiere aventuras disponibles y muestra el papel de las parejas confirmadas',async()=>{
  const window={ValdemarCatalog:{get:id=>({title:'Caso '+id,question:'Prueba',image:'/imagen.webp'})},
    Colecciones:{seasons:[{name:'Código Valdemar',seal:'Reliquia',board:'mapa'}]}};
  runInNewContext(await readFile(new URL('../web/profile-notebook.js',import.meta.url),'utf8'),{window,Intl});
  const notes=window.PlayerNotebook, games=[{id:2,mode:'duo',finished:false,available:true,current:1,total:5,checkpoint:{task:'Encuentra el registro'}},
    {id:1,mode:'duo',finished:true,available:false},{id:3,mode:'duo',finished:false,available:false}];
  const entries=await notes.pairedGames(games,{request:async()=>({invitations:[
    {caseId:2,status:'accepted',direction:'received',partnerName:'<Diego>',partnerEmail:'privado@ejemplo.test'},
    {caseId:3,status:'pending',direction:'sent',partnerName:'Pendiente'}]})});
  assert.equal(entries[0].role,'B');assert.equal(entries[1].partnerName,undefined);assert.equal(entries[2].partnerName,undefined);
  assert.doesNotMatch(JSON.stringify(entries),/privado@/);
  const access={completed:[1],availableCases:[2]};
  assert.equal(notes.nextAdventure(entries,access,1).question,'Encuentra el registro');
  assert.equal(notes.nextAdventure(entries,{completed:[1],availableCases:[]},1),null);
  const career=seasonCareer({valdemarCaseProgress:{paid:{1:{choice:'saved'}}}},'paid');
  assert.equal(notes.caseRecap(2,{career,access},entries),'');
  const recap=notes.caseRecap(1,{career,access},entries);
  assert.match(recap,/300 XP/);assert.match(recap,/Continuar con Caso 2/);assert.doesNotMatch(recap,/Llaves ganadas en este caso/);
  assert.match(recap,/<p>Prueba<\/p>/);
  assert.equal((recap.match(/href="#valdemar-jugar\?id=2"/g)||[]).length,1);
  const closedHotel=notes.caseRecap(1,{career,access:{completed:[1],availableCases:[]}},entries);
  assert.doesNotMatch(closedHotel,/Continuar con Caso 2|<p>Prueba<\/p>/);
  const inline=notes.caseRecap(1,{career,access},entries,{inArchive:true});
  assert.match(inline,/300 XP/);assert.doesNotMatch(inline,/<h2>Aventura completada/);
  const inPlayer=notes.caseRecap(1,{career,access},entries,{sealNavigation:true});
  assert.match(inPlayer,/Ver mis habilidades de temporada/);assert.match(inPlayer,/seccion=trayectoria&temporada=1/);
  assert.doesNotMatch(inPlayer,/Continuar con Caso 2|Ver mi sello/);
});

test('la portada del cuaderno da prioridad a la partida pendiente más reciente y conserva los detalles en su página',async()=>{
  const elements=new Map(),overview={};
  const access={availableCases:[2,3],completed:[]},games=[{id:2,mode:'solo',current:2,total:5,available:true,checkpoint:{task:'Localiza el registro'}}];
  let recent={time:50,href:'#valdemar-jugar?id=2&retomar=1',image:'/portada.webp',title:'Caso dos'};
  const window={customElements:{define:(key,value)=>elements.set(key,value),get:key=>elements.get(key)},ExperienceUI:{seasonReturn:()=>recent},
    ValdemarCatalog:{get:id=>({title:'Caso '+id,question:'Pregunta del caso',image:'/portada.webp'})},Colecciones:{seasons:[{name:'Código Valdemar'}]},
    GameAccountBridge:{isSignedIn:()=>true,request:async()=>({games,access,career:{level:1,xp:0,nextLevelXp:500,pieces:[0,0,0,0]}})}};
  class HTMLElement{}
  runInNewContext(await readFile(new URL('../web/profile-notebook.js',import.meta.url),'utf8'),{window,HTMLElement,document:{activeElement:null},Intl});
  const node=new (elements.get('notebook-return'))();
  Object.assign(node,{isConnected:true,dataset:{classicTime:'60'},hasAttribute:key=>key==='data-classic-resume',
    closest:()=>({querySelector:()=>overview}),contains:()=>false,innerHTML:'Continuar la partida clásica'});
  await node.connectedCallback();
  assert.equal(node.innerHTML,'Continuar la partida clásica');
  assert.doesNotMatch(overview.innerHTML,/pn-relics|Mis reliquias/);
  node.dataset.classicTime='40';
  await node.connectedCallback();
  assert.match(node.innerHTML,/Localiza el registro/);
  assert.equal(node.innerHTML.match(/En solitario/g)?.length,1);
  recent=null;games.length=0;node.hasAttribute=()=>false;
  await node.connectedCallback();
  assert.match(node.innerHTML,/Siguiente aventura disponible/);
});

