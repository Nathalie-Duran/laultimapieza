import {banqueteStory} from './banquete-etapas.mjs';
import {rifaStory} from './rifa-etapas.mjs';
import {oficinaStory} from './oficina-etapas.mjs';
import {herenciasStory} from './herencias-etapas.mjs';
import {jardinStages} from './jardin-etapas.mjs';
import {fotoclubStages} from './fotoclub-etapas.mjs';
import {secretArchive} from './secret-archive.mjs';
import './web/motor-aventuras.js';
import {trialEvent} from './aventuras-autor.mjs';
import {adventureScore,hourTrialMeta,saveAdventureAttempt} from './adventure-trial-scores.mjs';
import {explorerCollection,explorerCase} from './explorador-lup.mjs';
import {creditSecretMission,creditMansionMission,creditAdventureEnding,purchaseMansionHint} from './valdemar-wallet.mjs';
import {recordAttempt as scoreExtra,scoreFor as extraScore} from './trial-scoring.mjs';
import {confirmedFailure as extraMiss} from './trial-errors.mjs';
import {createMansionRules,startMansion} from './mansion-episode.mjs';
import {adjudicateInventory,decorateInventory} from './inventory-trial-scores.mjs';
import {readFile} from 'node:fs/promises';
import {ApiError} from './auth-provider.mjs';
import {CASE_ORDER} from './progression.mjs';
import {worldSeasonAccess, valdemarWallet, withValdemarTransaction, WORLD_CASE_COUNT, hintFees, parallelPrize} from './valdemar-wallet.mjs';
import {readValdemarRelease} from './valdemar-release.mjs';
import {evaluateHourStage,readHour,requireHourComplete,roleMaterials} from './valdemar-hour.mjs';
import {hasCaseActivity,recordCaseActivity} from './season-activity.mjs';
import {rememberStage,seasonCareer} from './season-career.mjs';
import {notifyEnding} from './play-notices.mjs';
import {endPair,hasGameConsent,partnerCases,partnerInfo,partnerScope,syncPairProgress} from './partner-api.mjs';

const files = new Map();
// Only versioned, server-owned files are passed here. No path comes from the request.
function asset(name) {
  if (!files.has(name)) {
    files.set(name, readFile(new URL(name, import.meta.url), 'utf8')
      .catch(error => { files.delete(name); throw error; }));
  }
  return files.get(name);
}

const formatNames={text:'el documento',testimony:'el testimonio',ledger:'el registro',visual:'la lámina',audio:'el audio',web:'el archivo web'};
const formatList=new Intl.ListFormat('es',{type:'conjunction'});
function visibleRoles(story,role){
  if(!role || !Array.isArray(story.roles))return story.roles;
  const ownIndex=role==='A'?0:1,otherRole=role==='A'?'B':'A';
  const materials=(story.hour?.stages||[]).flatMap(stage=>stage.materials||[]);
  const formats=[...new Set(materials.filter(item=>item.role===otherRole)
    .map(item=>formatNames[item.kind]).filter(Boolean))].slice(0,3);
  const task=formats.length
    ? 'A lo largo del caso, examina '+formatList.format(formats)+' de su carpeta y comparte lo que encuentre.'
    : 'Contrasta sus pruebas con las tuyas para decidir cómo resolver el caso.';
  return story.roles.map((description,index)=>index===ownIndex?description:task);
}

function visibleStory(story,role) {
  const {id,title,place,question,solo,intro,challengePrompt,evidenceCards,choices,hypotheses} = story;
  return {id,title,place,question,roles:visibleRoles(story,role),solo,intro,challengePrompt,
    evidenceCards:evidenceCards && roleMaterials(evidenceCards,role),choices,hypotheses};
}

function visibleProgress(record,story) {
  const choice = record?.choice === mansionEnding ? null : record?.choice || null;
  const deduced = record?.deduced === true;
  return {
    deduced, choice,
    deduction: deduced ? story.deduction : null,
    outcome: choice ? story.outcomes[choice] : null
  };
}

function caseHints(story,wallet,pair) {
  const shared=pair?.progress?.sharedHints||[];
  const values={open:story.hints[0],second:story.hints[1],solution:story.deduction};
  const owned={open:wallet.opened,second:wallet.second,solution:wallet.solution};
  return Object.entries(hintFees).map(([op,fee])=>{
    const visible=owned[op].includes(story.id)||shared.includes(op);
    return {op,cost:op==='second' && wallet.legacyEnvelopes.includes(story.id)?0:fee,
      text:visible?values[op]:null,shared:shared.includes(op)};
  });
}

const playModes = new Set(['solo','duo']);
const mansionEnding = 'mansion-sealed';

function hasOldStation(record, wallet) {
  if (typeof record?.mansionLegacy === 'boolean') return record.mansionLegacy;
  return Boolean(record?.mode || record?.hourStep || record?.deduced || record?.choice ||
    ['won','opened','second','solution'].some(field=>wallet?.[field]?.includes(1)));
}

async function personalGames(data,scope,access,store,loadRelease,pairedCases) {
  const records=data.valdemarCaseProgress?.[scope] || {};
  const wallet=data.valdemarSeasonOne?.[scope] || {};
  const sideProgress=new Set([...(wallet.won || []),...(wallet.opened || []),...(wallet.second || []),...(wallet.solution || [])]);
  const games=[];
  for(let id=1;id<=WORLD_CASE_COUNT;id++){
    const record=records[id] || {};
    const mode=record.mode==='duo' && scope==='paid' && !pairedCases.includes(id)?'solo':playModes.has(record.mode)?record.mode:null;
    const mansion=id===1 && record.mansionEdition==='mansion';
    const finished=mansion?Boolean(record.mansion?.completed):Boolean(record.choice && record.choice!==mansionEnding);
    const total=mansion?15:5;
    const current=mansion ? finished?15:(record.mansion?.current||1)-1
      : finished?5:Math.max(0,Math.min(5,Number.isInteger(record.hourStep)?record.hourStep:0));
    if(mode || current || record.deduced || sideProgress.has(id)){
      games.push({id,mode,current,total,finished,available:access.availableCases.includes(id),
        ...(mansion?{edition:'mansion',title:'El secreto de los dos mundos'}:id===1?{edition:'legacy',title:'Mundos cruzados · La estación'}:{}),
        ...(Number.isFinite(record.updatedAt)?{updatedAt:record.updatedAt}:{})});
    }
  }
  const latest=games.filter(game=>game.available&&!game.finished)
    .sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0)||b.current-a.current||a.id-b.id)[0];
  if(latest){
    try{
      const release=await loadRelease(store);
      const story=releasedStory(release,latest.id);
      if(latest.edition==='mansion'){
        const view=mansionRules(story).inspectMansion(records[1],'solo');
        latest.checkpoint={title:view.stage?.title||'La mansión',task:view.stage?.brief||'Continúa la investigación en la mansión.'};
        return {games,access,career:seasonCareer(data,scope),archive:secretArchive(data,scope,access)};
      }
      const stage=story?.hour?.stages?.[latest.current];
      if(stage && typeof stage.title==='string' && typeof stage.task==='string'){
        latest.checkpoint={title:stage.title,task:stage.task};
      }else if(story && latest.current===latest.total){
        const question=[story.question,story.challengePrompt].find(value=>typeof value==='string'&&value.trim());
        latest.checkpoint=records[latest.id]?.deduced
          ? {title:'Elige tu desenlace',task:'Decide qué hacer con lo que has descubierto.'}
          : {title:'Deducción final',task:question || 'Contrasta tu hipótesis con las pruebas del expediente.'};
      }
    }catch(err){
      if(err.code!=='VALDEMAR_RELEASE_PENDING')throw err;
    }
  }
  return {games,access,career:seasonCareer(data,scope),archive:secretArchive(data,scope,access)};
}

function releasedStory(release,id) {
  const story = (id>CASE_ORDER.length ? release.nuevos : release.stories)?.find(item=>item.id===id);
  if (id===10 && story?.hour?.stages) return banqueteStory(story);
  if (id===11 && story?.hour?.stages) return rifaStory(story);
  if (id===12 && story?.hour?.stages) return oficinaStory(story);
  if (id>=4 && id<=8 && story?.hour?.stages) {
    const stages=story.hour.stages.map((stage,index)=>{
      if (!stage.brief?.includes('Pruebas compartidas')) return stage;
      let brief=stage.brief.replace(/En (?:las )?Pruebas compartidas/g,'En Evidencias');
      if (id===5 && index===2) {
        brief=brief.replace('el audio del poste y la matrícula con el libro de salidas. Después usad el registro de turnos para separar',
          '«Prueba del embarcadero» y «Fotografías del amarre» con «Registro de servicios de la lonja» para separar');
      }
      if (id===7 && index===0) {
        brief=brief.replace('con el inventario.','con «Fotoclub de Valdemar · Inventario de préstamos».');
      }
      if (id===8 && index===2) {
        brief=brief.replace('La primera grabación, la de Pruebas compartidas, empezaba más adelante, en el banco.',
          'La primera grabación empezaba más adelante, en el banco. Para escucharla de nuevo, abre el «Cuaderno de etapas resueltas» en Evidencias y busca «Paseo desde el banco» dentro de «La excursión sin nombre».');
      }
      return {...stage,brief};
    });
    const revisedStages = id === 8 ? jardinStages(stages) : id === 7 ? fotoclubStages(stages) : stages;
    return {...story,hour:{...story.hour,stages:revisedStages}};
  }
  if (id!==9 || !story?.hour?.stages) return story;
  const stages=story.hour.stages.slice();
  const stage=stages[2];
  const sample=release.samples?.find(item=>item.id===id);
  if (stage?.task?.includes('Pruebas compartidas') && sample?.transcript && sample.panels?.length) {
    const materials=stage.materials.map(item=>{
      if (item.id==='impulsos') return {...item,body:item.body+'\nEnsayo registrado · '+sample.transcript};
      if (item.id==='caja') return {...item,body:[item.body,...sample.panels.map(view=>view.label+' · '+view.detail)].join('\n')};
      return item;
    });
    stages[2]={...stage,materials};
  }
  return herenciasStory(story,stages);
}

function mansionRules(story){
  if (!story?.mansionEdition) throw new ApiError(503,'La edición de la mansión está pendiente de activación.','VALDEMAR_RELEASE_PENDING');
  return createMansionRules(story.mansionEdition);
}

function availableKeyChallenge(access,wallet,id,release) {
  if (!wallet.won.includes(id)) return null;
  const boards=['mapa','expedicion','umbravia','necropolis'];
  const current=Math.floor((id-1)/12);
  const caseId=1+current*12;
  const kind=current===0?'mansionArcade':'seasonArcade';
  if(access.availableCases.includes(caseId) && wallet.history.filter(row=>row.kind===kind && row.caseId===caseId).length<6){
    return {room:boards[current],title:'la sala de minijuegos',href:'/#desafios?seccion=sala&mundo='+boards[current]};
  }
  if(current===0 && access.availableCases.includes(1))return {calendar:true,title:'el calendario de retos',href:'/#desafios?seccion=calendario&mundo='+boards[current]};
  const other = access.availableCases.find(candidate => candidate>1 && candidate>=caseId && candidate<caseId+12 && !wallet.won.includes(candidate) && releasedStory(release,candidate));
  if (!other) return null;
  const route = other <= CASE_ORDER.length ? 'valdemar-jugar' : 'mundos-jugar';
  return {id:other,title:releasedStory(release,other).side?.title||'otro reto de aventura',href:'#'+route+'?id='+other+'&seccion=reto&desde='+id+'&volver=pistas'};
}

function visibleSample(sample, role) {
  if (!sample) return null;
  const {id,task,soundTitle,sound,transcript,pictureTitle,panels,pictureAlt,
    noteTitle,note,siteTitle,rows,answers} = sample;
  if (Number(id)===10 && role==='A') return null;
  if (Number(id)===10 && role==='B') return {id,task,soundTitle,sound,transcript,pictureTitle,panels,pictureAlt};
  if ([7, 8].includes(Number(id)) && role === 'A') return {id,task,pictureTitle,panels,pictureAlt,siteTitle,rows};
  if ([7, 8].includes(Number(id)) && role === 'B') return {id,task,soundTitle,sound,transcript};
  return {id,task,soundTitle,sound,transcript,pictureTitle,panels,pictureAlt,
    noteTitle,note,siteTitle,rows,answers};
}

function visibleSide(side,role) {
  const {title,brief,task,mode} = side;
  return {title,brief,task,mode,
    options:side.options.map(({id,label}) => ({id,label})),
    materials:roleMaterials(side.materials,role).map(({id,label,kind,body,role}) => ({id,label,kind,body,role})),
    ...(mode === 'order' ? {requiredCount:side.answer.length} : {})};
}

function matchesSide(side,choice) {
  return globalThis.MotorAventuras.evaluarPrueba({
    tipo:side.mode==='multi'?'conjunto':'secuencia',respuesta:side.answer
  },choice);
}

function scoredHour(story,record,role,data,scope,pair){
  const hour=readHour(story,record,role);
  if(hour?.inventory)decorateInventory(hour.inventory,story,data,scope);
  if(hour?.stage)hour.score=adventureScore(data,scope,story.id,'hour/'+(hour.current+1),hourTrialMeta(story.hour.stages[hour.current],pair));
  return hour;
}

function deductionScore(story,data,scope,pair){
  return adventureScore(data,scope,story.id,'deduction',{skill:'Intuición',mode:pair?'duo':'solo',cooperative:Boolean(pair)});
}

async function progressAction(store,uid,scope,story,action,input,pair) {
  const data = await store.getMemberData(uid);
  const alreadyStarted = hasCaseActivity(data,scope,story.id);
  data.valdemarCaseProgress ||= {};
  const cases = data.valdemarCaseProgress[scope] ||= {};
  const stored = pair ? pair.progress : cases[story.id] || {};
  const keepMansionSeal = stored.choice === mansionEnding;
  const record = keepMansionSeal ? {...stored,choice:null} : stored;
  async function save(event){
    if(!pair)cases[story.id]=stored;
    if(keepMansionSeal)Object.assign(stored,record,{choice:record.choice || mansionEnding});
    if(pair)return syncPairProgress(store,pair,event);
    if(event==='end')creditAdventureEnding(data,scope,story.id);
    recordCaseActivity(data,scope,story.id,alreadyStarted,event);
    if(scope==='paid')await store.touchNoticeActivity?.(uid);
    if(event==='end' && !keepMansionSeal)await notifyEnding(store,uid,data,scope,story.id);
    await store.saveMemberData(uid,data);
  }
  if (action === 'inventory') {
    const role = partnerInfo(pair,uid)?.role;
    return adjudicateInventory({store,uid,scope,data,pair,story,record,role,input,save:async()=>{
      if (!pair && record.missionPrize) creditSecretMission(data,scope,story.id,record.missionPrize);
      await save('inventory');
    }});
  }
  if (action === 'stage') {
    const index=record.hourStep||0;
    const key='hour/'+(input.index+1);
    const meta=hourTrialMeta(story.hour?.stages[input.index],pair);
    const attempt=(answer,correct,advanced=false)=>saveAdventureAttempt({store,uid,scope,data,pair,caseId:story.id,key,answer,correct,meta,
      ...(!pair?{selfPreviouslySolved:index>input.index}:{}),deferSoloSave:advanced});
    if(([4,5,6].includes(story.id)) && pair && input.index===index && index<story.hour.stages.length){
      const reporter=index%2===0?'A':'B';
      const role=partnerInfo(pair,uid)?.role;
      if(input.radioSource){
        if(role!==reporter)throw new ApiError(409,'Tu papel contrasta la conclusión de este parte.');
        const source=roleMaterials(story.hour.stages[index].materials,role).find(m=>m.id===input.radioSource);
        const line=input.radioLine;
        if(!source || typeof line!=='string' || line.trim().length<2 || line.length>500 || !source.body.includes(line))throw new ApiError(400,'Elige un fragmento de una fuente de tu carpeta.');
        if(record.radioHandoff?.step!==index+1){record.radioHandoff={step:index+1,title:source.label,line};await save('inventory');}
        return {handoff:record.radioHandoff};
      }
      if(role===reporter || record.radioHandoff?.step!==index+1)return {correct:false,feedback:role===reporter?'Tu pareja cierra este parte.':'Espera la observación de tu pareja antes de cerrar el parte.'};
    }
    if(story.id===3 && input.index===index){
      const operator=index%2===0?'A':'B';
      const role=partnerInfo(pair,uid)?.role;
      if(Array.isArray(input.mechanism)){
        if(pair && role!==operator)throw new ApiError(409,'Tu pareja maneja este instrumento. A ti te corresponde cerrar la deducción.');
        const patterns=[["B-18"],["Norte","Taller","Puente","Andén"],[1,3,1],["22:06","22:10","22:14"],["Central","Fotografía del ramo","Apeadero del Río","Resguardo del padre"]];
        const solved=patterns[index] && JSON.stringify(input.mechanism)===JSON.stringify(patterns[index]);
        const pending=record.trainMechanism!==index+1;
        if(solved && pending){record.trainMechanism=index+1;await save('inventory');}
        const trainChoices=[['B-18','B-81','B-28','B-82'],['Norte','Taller','Patio','Puente','Andén'],null,
          ['22:06','22:08','22:10','22:12','22:14'],['Central','Apeadero del Río','Invitación sin estación','Resguardo del padre','Fotografía del ramo']];
        const complete=input.mechanism.length===patterns[index]?.length && (index===2
          ?input.mechanism.every((v,i)=>Number.isInteger(v)&&v>=0&&v<[2,4,3][i])
          :new Set(input.mechanism).size===input.mechanism.length&&input.mechanism.every(v=>trainChoices[index].includes(v)));
        const trialScore=!solved&&pending&&complete?await attempt({mechanism:input.mechanism},false):undefined;
        return {opened:Boolean(solved),feedback:solved?'Resultado compartido.':'Revisad las dos fuentes.',...(trialScore?{trialScore}:{})};
      }
      if(pair && (role===operator || record.trainMechanism!==index+1))return {correct:false,feedback:role===operator?'Tu pareja debe contrastar la conclusión desde su carpeta.':'Falta el resultado del instrumento de tu pareja.'};
    }
    const {advanced,correct,feedback,submission} = evaluateHourStage(story,record,input);
    const trialScore=submission && input.index===index?await attempt(submission,correct,advanced):
      input.index<index?adventureScore(data,scope,story.id,key,meta):undefined;
    if(index===input.index&&scope==='paid'&&(!pair||[pair.ownerId,pair.guestId].every(id=>partnerScope(pair,id)==='paid'))){
      await trialEvent(store,{game:'juego/'+story.id,edition:0,trial:'Etapa '+(index+1),participant:pair?'p/'+pair.id:'u/'+uid,solved:advanced});
    }
    if (advanced) {
      rememberStage(record,input.index,story.hour.stages[input.index],Boolean(pair));
      await save('advance');
    }
    return {correct,feedback,...(trialScore?{trialScore}:{}),deductionScore:deductionScore(story,data,scope,pair),
      hour:scoredHour(story,record,partnerInfo(pair,uid)?.role,data,scope,pair)};
  }
  if (action === 'deduce') {
    if (!record.deduced) requireHourComplete(story,record);
    if (!story.hypotheses.some(item => item.id === input.hypothesis)) {
      throw new ApiError(400,'Elige una de las hipótesis del expediente.');
    }
    const correct = input.hypothesis === story.correctHypothesis;
    const trialScore=record.deduced?deductionScore(story,data,scope,pair):
      await saveAdventureAttempt({store,uid,scope,data,pair,caseId:story.id,key:'deduction',answer:input.hypothesis,correct,
        meta:{skill:'Intuición',mode:pair?'duo':'solo',cooperative:Boolean(pair)},deferSoloSave:correct});
    if (correct && !record.deduced) {
      record.deduced = true;
      await save('deduce');
    }
    return {correct,progress:visibleProgress(record,story),trialScore,deductionScore:trialScore};
  }
  if (!record.deduced) throw new ApiError(409,'Resuelve primero la deducción del expediente.','DEDUCTION_REQUIRED');
  requireHourComplete(story,record);
  if (!story.choices.some(item => item.id === input.choice)) throw new ApiError(400,'Elige un desenlace disponible.');
  if (record.choice && record.choice !== mansionEnding && record.choice !== input.choice) {
    throw new ApiError(409,'Esta historia ya tiene una decisión guardada en tu álbum.','ENDING_SAVED');
  }
  if (!record.choice || record.choice === mansionEnding) {
    record.choice = input.choice;
    await save('end');
  }
  return {progress:visibleProgress(record,story)};
}

function copyMansionProgress(personal, shared) {
  if (!shared) return;
  const old = personal.mansion;
  const keep = old && (old.completed || (!shared.completed && (old.current > shared.current ||
    (old.current===shared.current && old.revision>shared.revision))));
  const merged = structuredClone(keep ? old : shared);
  merged.missions=[...new Set([...(old?.missions || []), ...shared.missions])];
  if(old?.discoveries || shared.discoveries) merged.discoveries=[...new Set([...(old?.discoveries||[]),...(shared.discoveries||[])])];
  personal.mansion = merged;
}

const mansionSkills=['Inteligencia','Empatía','Habilidad','Observación','Inteligencia','Observación','Inteligencia',
  'Observación','Inteligencia','Valentía','Habilidad','Inteligencia','Habilidad','Intuición','Cooperación'];
const mansionMissionSkills={nox:'Empatía',diario:'Inteligencia',jardin:'Observación',puerta:'Habilidad'};
function mansionTrialMeta(index,mission,pair){
  return {skill:mission?mansionMissionSkills[mission]:mansionSkills[index-1],mode:pair?'duo':'solo',cooperative:Boolean(pair)};
}

async function mansionSession({store,data,uid,scope,editorial,pair,mode,partner,waitingForPartner,input,method,access,loadRelease}) {
  let purse=await valdemarWallet(store,uid,{editorial,seasonAccess:access,pair});
  data=await store.getMemberData(uid);
  const personal = data.valdemarCaseProgress?.[scope]?.[1];
  const holder = pair ? pair.progress : personal;
  const legacy = pair ? (holder.mansionLegacy ?? hasOldStation(personal,data.valdemarSeasonOne?.[scope])) : hasOldStation(personal,data.valdemarSeasonOne?.[scope]);
  let edition = holder?.mansionEdition || (legacy ? 'choose' : 'mansion');
  const needsRules=(edition==='mansion' || input?.op==='start') && mode && !waitingForPartner;
  const rules=needsRules ? mansionRules(releasedStory(await loadRelease(store),1)) : null;
  const role = partner?.role || (editorial && mode==='duo' ? input?.paper==='B'?'B':'A' : 'solo');
  const names={};
  if(pair){
    const [owner,guest]=await Promise.all([store.getProfile(pair.ownerId),store.getProfile(pair.guestId)]);
    names.A=owner?.name||pair.ownerName;
    names.B=guest?.name||pair.guestName;
    partner={...partner,name:names[role==='A'?'B':'A']};
  }
  const view = record => {
    const mansion=edition==='mansion' && rules ? rules.inspectMansion(record||{},role,input?.roomId) : null;
    if(mansion){
      mansion.balance=purse.balance;
      if(mansion.stage)mansion.stage.score=adventureScore(data,scope,1,'mansion/'+mansion.current,mansionTrialMeta(mansion.current,null,pair));
      for(const mission of mansion.missions)mission.score=adventureScore(data,scope,1,'mansion-mission/'+mission.id,mansionTrialMeta(null,mission.id,pair));
      const owned=data.valdemarSeasonOne?.[scope]?.mansionHints || [];
      if(mansion.stage)mansion.stage.hintOptions=Object.entries(hintFees).map(([op,cost])=>{
        const key=mansion.current+'/'+op;
        const unlocked=owned.includes(key) || pair?.progress.mansionSharedHints?.includes(key);
        return {op,cost,text:unlocked?rules.mansionHint(record||{},op,role):null};
      });
    }
    return {edition,legacy,mode,partner,names,waitingForPartner,editorialPreview:editorial===true,
      mansionRevision:record?.mansion?.revision || 0,mansion};
  };
  if (method==='GET') return view(holder);
  const op = input?.op;
  if (op==='inspect') return view(holder);
  if (waitingForPartner)throw new ApiError(409,'Tu compañero debe confirmar la partida para entrar en la mansión.','MODE_REQUIRED');
  if (!mode && !['start','legacy'].includes(op)) throw new ApiError(409,'Elige la modalidad antes de entrar en la mansión.','MODE_REQUIRED');
  if (op==='legacy' && !legacy) throw new ApiError(409,'Esta cuenta carece de una partida anterior de la estación.','EDITION_UNAVAILABLE');
  if (!['legacy','start','act','solve','hint','observe'].includes(op)) throw new ApiError(400,'Elige una acción de la mansión.');
  if (!['legacy','start'].includes(op) && edition!=='mansion') throw new ApiError(409,'Abre la mansión antes de continuar.','EDITION_REQUIRED');
  const before = hasCaseActivity(data,scope,1);
  const records = (data.valdemarCaseProgress ||= {})[scope] ||= {};
  const record = pair ? pair.progress : records[1] ||= {};
  const previousStage = record.mansion?.current || 1;
  const priorMission=record.mansion?.missions?.includes(input.mission)===true;
  let result;
  if (op==='legacy' || op==='start') {
    edition = op==='legacy' ? 'legacy' : 'mansion';
    const needsStart=op==='start' && !record.mansion;
    if(needsStart)startMansion(record);
    result = {changed:needsStart || record.mansionEdition !== edition || record.mansionLegacy===undefined};
  } else if(op==='hint'){
    if(input.stage!==(record.mansion?.current||1) || record.mansion?.completed)throw new ApiError(409,'Actualiza la etapa antes de abrir una ayuda.');
    if(!Object.hasOwn(hintFees,input.tier))throw new ApiError(400,'Elige una ayuda disponible.');
    const key=input.stage+'/'+input.tier;
    const shared=pair && (pair.progress.mansionSharedHints ||= []);
    const bought=!shared?.includes(key) && purchaseMansionHint(data,scope,input.stage,input.tier,input.quotedCost);
    const share=shared && !shared.includes(key);
    if(share)shared.push(key);
    result={changed:Boolean(bought || share),correct:true,message:'Ayuda abierta.'};
    if(result.changed){startMansion(record);record.mansion.revision++;}
  } else result = rules.applyMansion(record,role,input);
  let trialScore;
  if(op==='solve' && (result.adjudicated||result.stageCompleted||result.missionReward)){
    const key=input.mission?'mansion-mission/'+input.mission:'mansion/'+input.stage;
    const normalized=Object.fromEntries(Object.entries(input.answers).map(([id,value])=>[id,value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ')]));
    // Role-specific controls have different field IDs. Panel submissions include their own panel ID.
    const answer={answers:normalized};
    trialScore=await saveAdventureAttempt({store,uid,scope,data,pair,caseId:1,key,answer,correct:!result.adjudicated,
      meta:mansionTrialMeta(input.stage,input.mission,pair),...(!pair?{selfPreviouslySolved:input.mission?priorMission:false}:{}),
      deferSoloSave:result.changed===true});
  }else if(op==='solve' && (input.stage<previousStage||record.mansion?.completed||input.mission&&priorMission)){
    const key=input.mission?'mansion-mission/'+input.mission:'mansion/'+input.stage;
    trialScore=adventureScore(data,scope,1,key,mansionTrialMeta(input.stage,input.mission,pair));
  }
  if (result.changed) {
    record.mansionEdition = edition;
    record.mansionLegacy = legacy;
    if (pair) await store.savePartner(pair);
    const members = pair ? [pair.ownerId,pair.guestId].sort() : [uid];
    for (const member of members) {
      const memberScope = pair ? partnerScope(pair,member) : scope;
      const account = member===uid ? data : await store.getMemberData(member);
      const started = pair ? hasCaseActivity(account,memberScope,1) : before;
      const cases = (account.valdemarCaseProgress ||= {})[memberScope] ||= {};
      const saved = cases[1] ||= {};
      if (pair) {
        saved.mansionLegacy ??= hasOldStation(saved,account.valdemarSeasonOne?.[memberScope]);
        saved.mansionEdition = edition;
        saved.mode = 'duo';
        copyMansionProgress(saved,record.mansion);
      }
      if (result.missionReward) creditMansionMission(account,memberScope,result.mission,result.missionReward);
      if (result.completed) creditAdventureEnding(account,memberScope,1,{mansion:true});
      if(result.stageCompleted){
        const stages=pair?(saved.mansionPairStages ||= []):(saved.mansionSoloStages ||= []);
        if(!stages.includes(result.stageCompleted))stages.push(result.stageCompleted);
      }
      const newlyClosed = result.completed && !saved.choice;
      if (newlyClosed) saved.choice = mansionEnding;
      recordCaseActivity(account,memberScope,1,started,newlyClosed?'end':'mansion');
      if (!saved.firstAdvancedAt && previousStage===1 && record.mansion?.current>1) saved.firstAdvancedAt=saved.updatedAt;
      if (memberScope==='paid') await store.touchNoticeActivity?.(member);
      if (newlyClosed) await notifyEnding(store,member,account,memberScope,1);
      await store.saveMemberData(member,account);
    }
  }
  if (result.missionReward || result.completed || op==='hint')purse=await valdemarWallet(store,uid,{editorial,seasonAccess:access,pair});
  const response={...view(record),...result,...(trialScore?{trialScore}:{})};
  if (result.missionReward || result.completed || op==='hint') response.wallet=purse;
  return response;
}

export async function valdemarRequest({path,method,input,uid,editorial,withStore,billing,loadRelease=readValdemarRelease}) {
  if(path==='/api/valdemar/explorer'){
    if(method!=='GET')throw new ApiError(405,'Método no permitido.');
    return withStore(async store=>explorerCollection(await store.getMemberData(uid,{readOnly:true}),editorial?'editorial':'paid'));
  }
  const explorer=/^\/api\/valdemar\/explorer\/([1-9]\d?)$/.exec(path);
  const room=/^\/api\/valdemar\/salas\/([234])$/.exec(path);
  if(room){
    const {seasonArcadeRequest}=await import('./salas-temporada.mjs');
    return seasonArcadeRequest({season:Number(room[1]),method,input,uid,editorial,withStore,billing});
  }
  if(path==='/api/valdemar/mansion/arcade') {
    const {mansionArcadeRequest}=await import('./mansion-arcade.mjs');
    return mansionArcadeRequest({method,input,uid,editorial,withStore,billing});
  }
  const walletRoute = path === '/api/valdemar/wallet';
  const seasonsRoute = path === '/api/valdemar/seasons';
  const gamesRoute = path === '/api/valdemar/partidas';
  const sealRoute = /^\/api\/valdemar\/seals\/([1-9]\d?)$/.exec(path);
  const match = /^\/api\/valdemar\/cases\/([1-9]\d?)(?:\/(reward|open|second|solution|sample|deduce|ending|stage|mode|inventory|pair-state|mansion))?$/.exec(path);
  const id = Number(explorer?.[1] || match?.[1]) || null;
  if ((!walletRoute && !seasonsRoute && !gamesRoute && !sealRoute && !match && !explorer) || id>WORLD_CASE_COUNT) throw new ApiError(404,'Esta historia no está disponible.');
  const newWorld = id > CASE_ORDER.length;
  const action = explorer?'explorer':match?.[2] || 'read';
  if(action==='mansion' && id!==1)throw new ApiError(404,'Esta mansión pertenece al primer caso.');
  if (action==='mansion' || explorer ? !['GET','POST'].includes(method) : method !== (action==='read' || action==='pair-state' ? 'GET' : 'POST')) throw new ApiError(405,'Método no permitido.');
  return withValdemarTransaction(withStore, async store => {
    const reservation=id && store.getCasePartner ? await store.getCasePartner(uid,id,Date.now()) : null;
    const poll=action==='pair-state';
    const membership = editorial ? null : poll && billing?.pollMembership ? await billing.pollMembership(store,uid) : await billing?.membership(store,uid,{readOnly:gamesRoute});
    const data = await store.getMemberData(uid,{readOnly:gamesRoute});
    const access = !editorial && membership?.seasonAccess || worldSeasonAccess(data,{editorial,active:!editorial && membership?.canPlay===true});
    const scope = editorial ? 'editorial' : 'paid';
    if (gamesRoute){
      const pairedCases=!editorial && store.listPairedCases ? await store.listPairedCases(uid) : [];
      return personalGames(data,scope,access,store,loadRelease,pairedCases);
    }
    if (sealRoute) {
      const number=Number(sealRoute[1]),season=access.seasons[number-1];
      if(!season)throw new ApiError(404,'Este sello no está disponible.');
      if(!editorial && !season.previousReady)throw new ApiError(409,'Completa antes las temporadas anteriores.','PREVIOUS_SEASON_REQUIRED');
      if(!season.seal.complete)throw new ApiError(409,'Guarda los doce desenlaces de este tablero para abrir su sello.','SEAL_INCOMPLETE');
      const release=await loadRelease(store);
      const seal=release.sellos?.find(s=>s.number===number);
      if(!seal || typeof seal.title!=='string' || typeof seal.epilogue!=='string' || !seal.epilogue.trim())throw new ApiError(503,'El epílogo está temporalmente fuera de servicio.','VALDEMAR_RELEASE_PENDING');
      return {number,title:seal.title,epilogue:seal.epilogue};
    }
    if (!editorial && !seasonsRoute && membership?.canPlay!==true && !access.availableCases.length) {
      throw new ApiError(402,'Necesitas un pase de temporada para jugar.','SUBSCRIPTION_REQUIRED');
    }
    if (id && !access.availableCases.includes(id)) {
      if (newWorld && !access.seasons[Math.floor((id-1)/12)].previousReady) {
        throw new ApiError(409,'Completa los doce desenlaces de la temporada anterior.','PREVIOUS_SEASON_REQUIRED');
      }
      throw new ApiError(409,'Esta historia se abre con el bloque de su mes.','CASE_NOT_RELEASED');
    }
    if (walletRoute || seasonsRoute) {
      const wallet = await valdemarWallet(store,uid,{editorial,seasonAccess:access,summaryOnly:seasonsRoute});
      if (seasonsRoute) return {...access,wallet,released:access.availableCases.length};
      const availableCases = access.availableCases.filter(caseId=>caseId<=CASE_ORDER.length);
      const completed = availableCases.filter(caseId=>access.completed.includes(caseId));
      return {wallet,released:availableCases.length,availableCases,completed};
    }
    const personal = data.valdemarCaseProgress?.[scope]?.[id];
    const waitingForPartner=hasGameConsent(reservation) && reservation.status==='pending' && reservation.ownerId===uid &&
      reservation.email===data.preferredPartnerEmail;
    const accepted=hasGameConsent(reservation) && reservation.status==='accepted' && partnerScope(reservation,uid)===scope ? reservation : null;
    let pair=null;
    if(accepted && (editorial || membership?.canPlay===true)){
      const other=accepted.ownerId===uid?accepted.guestId:accepted.ownerId;
      if((await partnerCases(store,billing,other,{poll,editorial:partnerScope(accepted,other)==='editorial'})).includes(id))pair=accepted;
    }
    if(method==='POST' && (input?.partnerId??null)!==(pair?.id??null)){
      throw new ApiError(409,'La pareja de esta partida ha cambiado. Vuelve a abrir el juego.','PAIR_CHANGED');
    }
    const partner=partnerInfo(pair,uid);
    const record=pair?pair.progress:personal;
    const mode=pair?'duo':accepted || !editorial && personal?.mode==='duo'?'solo':playModes.has(personal?.mode)?personal.mode:null;
    if(poll){
      if(!pair)return {partner:null,mode,waitingForPartner};
      const current=record.choice?5:record.hourStep||0;
      const mansion=id===1&&record.mansionEdition==='mansion'?record.mansion:null;
      const prior=mansion?(mansion.completed?15:mansion.current-1):current;
      const storedKey='hour/'+(current+1);
      const recorded=data.trialScores?.[scope]?.[id]?.[storedKey];
      return {partner,mode,waitingForPartner:false,sharedHintCount:record.sharedHints?.length||0,
        ...(id===1?{mansionRevision:record.mansion?.revision||0,edition:record.mansionEdition}:{}),
        ...(mansion&&!mansion.completed?{mansionScore:adventureScore(data,scope,id,'mansion/'+mansion.current,mansionTrialMeta(mansion.current,null,pair))}:{}),
        ...(prior>0?{lastTrialScore:adventureScore(data,scope,id,(mansion?'mansion/':'hour/')+prior)}:{}),
        deductionScore:deductionScore({id},data,scope,pair),
        hour:{...([4,5,6].includes(id)?{radioStep:record.radioHandoff?.step||0}:{}),...(id===3?{trainMechanism:record.trainMechanism||0}:{}),
          ...(recorded?{score:adventureScore(data,scope,id,storedKey)}:{}),current,inventory:{revision:record.inventoryRevision||0}},
        progress:{deduced:record.deduced===true,choice:record.choice||null}};
    }
    if(explorer){
      const story=releasedStory(await loadRelease(store),id);
      return explorerCase({store,uid,scope,data,story,record,role:partner?.role||(editorial&&mode==='duo'?'A':null),
        mode,waiting:waitingForPartner,pair,input,method});
    }
    if(action==='mansion')return mansionSession({store,data,uid,scope,editorial,pair,mode,partner,waitingForPartner,input,method,access,loadRelease});
    if (action==='mode') {
      const mode=input?.mode;
      if (!playModes.has(mode)) throw new ApiError(400,'Elige jugar en solitario o en pareja.','INVALID_PLAY_MODE');
      if(!editorial && mode==='duo' && !pair)throw new ApiError(409,'Para jugar en pareja, invita a la otra persona desde tu perfil. Ambos necesitáis acceso a este juego.','PAIR_REQUIRED');
      if(accepted && mode==='solo'){
        await endPair(store,accepted);
        return {mode,partner:null};
      }
      if(reservation && !accepted && mode==='solo')await endPair(store,reservation);
      if(pair)return {mode:'duo',partner};
      if (record?.mode!==mode) {
        const alreadyStarted = hasCaseActivity(data,scope,id);
        data.valdemarCaseProgress ||= {};
        const cases=data.valdemarCaseProgress[scope] ||= {};
        const saved=cases[id] ||= {};
        if(id===1 && input.mansionEntry && !alreadyStarted) {
          saved.mansionLegacy=false;
          saved.mansionEdition='mansion';
        }
        saved.mode=mode;
        recordCaseActivity(data,scope,id,alreadyStarted,'mode');
        await store.saveMemberData(uid,data);
      }
      return {mode};
    }
    const release = await loadRelease(store);
    const story = releasedStory(release,id);
    if (!story) throw new ApiError(503,'El expediente está temporalmente fuera de servicio.');
    if (action === 'inventory') {
      const result = await progressAction(store,uid,scope,story,action,input,pair);
      if (result.inventory?.rooms.some(room => room.assignment?.complete)) {
        result.wallet = await valdemarWallet(store,uid,{editorial,seasonAccess:access,pair},'read',id);
      }
      return result;
    }
    if (action === 'deduce' || action === 'ending' || action === 'stage') return progressAction(store,uid,scope,story,action,input,pair);
    const sample = newWorld ? null : release.samples.find(item => item.id === id);
    const sampleView=[9,11,12].includes(id)&&story.hour?null:visibleSample(sample,[7,8,10].includes(id)&&story.hour?partner?.role:null);
    if (action === 'sample') {
      if(!Array.isArray(sampleView?.answers)||!sampleView.answers.length){
        throw new ApiError(404,'Esta carpeta no incluye una prueba de muestra independiente.');
      }
      if (!Number.isInteger(input.answer) || input.answer < 0 || input.answer >= sampleView.answers.length) {
        throw new ApiError(400,'Elige una hipótesis de la mesa de pistas.');
      }
      const correct = globalThis.MotorAventuras.evaluarPrueba({tipo:'seleccion',respuesta:sample.correct},input.answer);
      const score=scoreExtra(data,scope,id,'sample',input.answer,correct);
      if(score.changed)await store.saveMemberData(uid,data);
      return {correct,score,explanation:correct ? sample.explain : null};
    }
    const sideMeta={legacySolved:Boolean(data.valdemarSeasonOne?.[scope]?.won?.includes(id))};
    let sideScore=extraScore(data,scope,id,'side',sideMeta);
    if (action === 'reward') {
      if (newWorld) {
        const choice=input?.proof?.choice,side=story.side;
        const valid=Array.isArray(choice)&&choice.length>0&&(side.mode==='multi'||choice.length===side.answer.length)&&new Set(choice).size===choice.length&&choice.every(value=>side.options.some(option=>option.id===value));
        const correct=valid&&matchesSide(side,choice);
        if(valid){
          sideScore=scoreExtra(data,scope,id,'side',side.mode==='multi'?[...choice].sort():choice,correct,sideMeta);
          if(sideScore.changed)await store.saveMemberData(uid,data);
        }
        if(!correct)return extraMiss(new ApiError(422,side.retry,'VICTORY_NOT_VERIFIED'),sideScore);
      } else {
        const {inspectValdemarAttempt} = await import('./valdemar-replay.mjs');
        const attempt=inspectValdemarAttempt(id,input?.proof?.moves);
        let changed=false;
        if(attempt.valid){
          for(const wrong of attempt.errors){
            sideScore=scoreExtra(data,scope,id,'side',wrong,false,sideMeta);
            changed||=sideScore.changed;
          }
          if(attempt.won){sideScore=scoreExtra(data,scope,id,'side',true,true,sideMeta);changed||=sideScore.changed;}
        }
        if(changed)await store.saveMemberData(uid,data);
        if(input?.checkOnly===true&&attempt.valid&&!attempt.won)return {correct:false,score:sideScore};
        if(!attempt.won)return extraMiss(new ApiError(422,'El recorrido del reto todavía no acredita la victoria.','VICTORY_NOT_VERIFIED'),sideScore);
      }
    }
    const wallet = await valdemarWallet(store,uid,{editorial,seasonAccess:access,pair,checkPrice:true,quotedCost:input?.quotedCost},action,id);
    const hintOptions=caseHints(story,wallet,pair);
    const hints=hintOptions.filter(option=>option.text).map(option=>option.text);
    const sharedHintCount=pair?.progress?.sharedHints?.length||0;
    const keyChallenge=availableKeyChallenge(access,wallet,id,release);
    if (action !== 'read') return {wallet,hints,keyChallenge,hintOptions,sharedHintCount,...(action==='reward'?{score:sideScore}:{}),...(newWorld && action==='reward' ? {feedback:story.side.success} : {})};
    const role=partner?.role;
    const legacyRecord=record?.choice===mansionEnding?{...record,choice:null}:record;
    const dossier = {story:visibleStory(story,role),hour:scoredHour(story,legacyRecord,role,data,scope,pair),deductionScore:deductionScore(story,data,scope,pair),wallet,hints,progress:visibleProgress(legacyRecord,story),
      mode,partner,waitingForPartner,keyChallenge,hintOptions,sharedHintCount,parallelPrize:parallelPrize(id),editorialPreview:editorial===true};
    dossier.sideScore=sideScore;
    if (newWorld) return {...dossier,side:visibleSide(story.side,role)};
    const gameScript = await asset('valdemar-challenges-'+Math.ceil(id/4)+'.js');
    // These cases already include the former sample in role-filtered stage materials.
    return {...dossier,sample:sampleView?.answers?.length?{...sampleView,score:extraScore(data,scope,id,'sample')}:sampleView,gameScript,stationScript:id===1 ? release.stationScript : null};
  });
}
