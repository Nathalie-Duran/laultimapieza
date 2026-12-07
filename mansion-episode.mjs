import {ApiError} from './auth-provider.mjs';
import {isDoorMission,doorView,doorAlbum,playDoor} from './mansion-puerta.mjs';
import {isAdaDiary,diaryView,diaryAlbum,playDiary} from './mansion-diario.mjs';
import {isGraftMission,graftView,graftAlbum,playGraft} from './mansion-jardin.mjs';
import {isNoxMission,noxAlbum,noxMission,noxMove} from './mansion-nox.mjs';
import {createMansionNotebook} from './mansion-notebook.mjs';
import {mansionGuide} from './mansion-objectives.mjs';
import {radioEdition} from './mansion-radio.mjs';
import {roomEdition} from './mansion-rooms.mjs';
import {mansionStory} from './mansion-story.mjs';
import {guardianEdition} from './mansion-guardians.mjs';
import {eliasEdition} from './mansion-elias.mjs';
import {clockEdition} from './mansion-reloj.mjs';
import {elementEdition,elementPair} from './mansion-elementos.mjs';
import {platesEdition,plateReading} from './mansion-placas.mjs';
import {greenhouseEdition,greenhouseHint,greenhouseReading} from './mansion-invernadero.mjs';
import {irrigationEdition,irrigationHint,irrigationStatus} from './mansion-riego.mjs';
import {mailEdition,mailEvidenceAvailable,mailHint,mailMove,mailView} from './mansion-tunel.mjs';
import {echoEdition,echoEvidenceAvailable,echoHint,echoMove,echoReplay,echoStatus} from './mansion-eco.mjs';
import {canStartGreenhouseRoute,greenhouseRoute} from './mansion-route.mjs';
import {wellDecision,wellEdition,wellEvidenceAvailable,wellGuide,wellHint,wellPlates,wellRecovered,wellView} from './mansion-pozo.mjs';
import './web/motor-aventuras.js';

const A='A', B='B', both='both';
export const MANSION_MISSION_REWARDS=Object.freeze({nox:1,diario:1,jardin:1,puerta:2});
const freshState = modern => ({version:1,...(modern?{routeVersion:2}:{}),current:1,completed:false,items:[],flags:[],missions:[],panels:[],revision:0});
export function startMansion(record,modern=false) {
  if (!record.mansion) record.mansion = freshState(modern);
  else if(modern)record.mansion.routeVersion=2;
  return record.mansion;
}

// The edition is parsed JSON from the authenticated season release.
export function createMansionRules(edition) {
  if (edition?.version!==1 || edition.levels?.length!==15 || edition.rooms?.length!==8 ||
      edition.chapters?.length!==5 || edition.hints?.length!==15 || edition.explanations?.length!==14 ||
      edition.sideQuests?.length!==4 || !edition.panelAnswers || !edition.panelHints ||
      !edition.letterEntry || !edition.conclusion || !edition.endingEntries || !edition.objects ||
      !edition.recordings?.carta || !edition.recordings?.radio || !edition.recordings?.final) {
    throw new ApiError(503,'Esta edición de la mansión todavía no está disponible.','MANSION_EDITION_UNAVAILABLE');
  }
  const mansion=platesEdition(elementEdition(clockEdition(wellEdition(eliasEdition(guardianEdition(edition))))));
  const projected=radioEdition(irrigationEdition(greenhouseEdition(mansion)));
  const updated=greenhouseRoute(projected);
  const previous=mailRoute(projected,false);
  const modern=updated?mailRoute(updated,true):null;
  const route=record=>(modern&&canStartGreenhouseRoute(record?.mansion)?modern:previous)(record?.mansion);
  return {
    startMansion:record=>startMansion(record,Boolean(modern)&&canStartGreenhouseRoute(record.mansion)),
    inspectMansion:(record,...args)=>route(record).inspectMansion(record,...args),
    applyMansion:(record,...args)=>route(record).applyMansion(record,...args),
    mansionHint:(record,...args)=>route(record).mansionHint(record,...args)
  };
}

function mailRoute(edition,modern){
  const revised=echoEdition(mailEdition(edition));
  const rules=compileMansion(revised,modern);
  if(revised.levels[8].sceneEncounter!=='correo')return ()=>rules;
  const source=edition.levels[8];
  const markers=['part-A','part-B',...(source.requires||[]),...(source.actions||[]).map(action=>action.id)].map(id=>'9:'+id);
  let older;
  return state=>{
    const flags=state?.flags||[];
    if(flags.some(flag=>flag.startsWith('9:correo-')))return rules;
    if(!markers.some(flag=>flags.includes(flag))&&!(state?.current>9))return rules;
    return older||=compileMansion(echoEdition({...edition,objects:{...revised.objects,...edition.objects}}),modern);
  };
}

function compileMansion(edition,modern){
  const {title:episodeTitle,chapters,letterEntry,conclusion,endingEntries,recordings:media,panelAnswers,panelHints,
    rooms,objects,levels,hints,explanations,sideQuests,story}=mansionStory(roomEdition(edition));
  const availableEvidence=(state,entry)=>wellEvidenceAvailable(levels[2],state,entry)&&mailEvidenceAvailable(levels[8],state,entry,9)&&echoEvidenceAvailable(state,entry);
  const notebook=createMansionNotebook(rooms,levels,availableEvidence);
  const reverse=levels[0].evidence.find(entry=>entry.role===both&&entry.kind==='letter-back');
  const openingLetter=reverse?{...letterEntry,reverseClue:{...reverse,id:notebook.idFor(reverse),roomId:levels[0].room}}:letterEntry;
  const assignments=new Map();
  for(const level of levels.filter(item=>item.contributions)){
    const fields=new Map();
    for(const world of [A,B]){
      const part=level.contributions[world];
      if(!part?.objective || !Array.isArray(part.controlIds) || !part.controlIds.length)
        throw new ApiError(503,'Falta preparar uno de los papeles de esta prueba.','MANSION_EDITION_UNAVAILABLE');
      for(const id of part.controlIds){
        if(fields.has(id) || !level.controls.some(control=>control.id===id) || !Object.hasOwn(level.solution||{},id))
          throw new ApiError(503,'Los mandos de esta prueba están pendientes de revisión.','MANSION_EDITION_UNAVAILABLE');
        fields.set(id,world);
      }
    }
    if(fields.size!==level.controls.length || fields.size!==Object.keys(level.solution).length)
      throw new ApiError(503,'Esta prueba tiene una decisión sin asignar.','MANSION_EDITION_UNAVAILABLE');
    assignments.set(level,fields);
  }
  const permitted = (role,world) => role === 'solo' || world === both || world === role;
  function checkRole(role) {
    if (!['solo',A,B].includes(role)) throw new ApiError(403,'Este puesto no tiene acceso a la mansión.');
  }
  const seenBy = (all,role,state) => all.filter(entry => permitted(role,entry.role)&&availableEvidence(state,entry)).map(entry=>{
    const id=notebook.idFor(entry);
    return {...entry,...(id?{id}:{}),world:entry.role};
  });
  const identity=stage=>levels[stage-1].identityNumber||stage;
  const flagFor = (stage,id) => identity(stage) + ':' + id;
  const hasAction = (s,id) => s.flags.includes(flagFor(s.current,id));
  function plateObserved(level,s,world){
    const entry=level.evidence.find(item=>item.role===world&&item.plateClue);
    return Boolean(entry&&s.discoveries?.includes(world+':'+notebook.idFor(entry)));
  }
  function mansionHint(record,tier,role='solo') {
    checkRole(role);
    const s=record.mansion || freshState(modern);
    if (s.completed) throw new ApiError(409,'El episodio ya ha terminado.');
    const level=levels[s.current-1];
    if(level.sceneEncounter==='invernadero'){
      const text=greenhouseHint(level,tier,role,hasAction(s,'part-A'));
      if(text)return text;
    }
    if(level.sceneEncounter==='riego'&&['open','second','solution'].includes(tier))
      return irrigationHint(level,s,tier,role,identity(s.current));
    if(level.sceneEncounter==='correo'&&['open','second','solution'].includes(tier))
      return mailHint(level,s,tier,role,identity(s.current));
    if(level.sceneEncounter==='eco'&&['open','second','solution'].includes(tier))
      return echoHint(level,s,tier,role);
    if(level.sceneEncounter==='pozo'){
      const text=wellHint(level,s,tier,role);
      if(text)return text;
    }
    if(level.contributions?.A?.guidance && level.contributions.B?.guidance && (tier==='open'||tier==='second')){
      const sides=role==='solo'?[B,A].filter(side=>!hasAction(s,'part-'+side)):[role];
      return sides.map(side=>level.contributions[side].guidance[tier]).join('\n\n');
    }
    if (tier==='open') return hints[s.current-1][0];
    if (tier==='second') return hints[s.current-1][1];
    if (tier!=='solution') throw new ApiError(400,'Ese nivel de pista no existe.');
    if (level.contributions && role!=='solo'){
      const part=level.contributions[role];
      if(part.solutionHint) return part.solutionHint;
      return part.controlIds.map(id=>{
        const control=level.controls.find(field=>field.id===id);
        const answer=level.solution[id];
        const label=control.options?.find(option=>option.value===answer)?.label||answer;
        return control.label+' · '+label;
      }).join('. ')+'.';
    }
    if(level.well && role===A) return 'Une el cordón con el imán. Sujeta la manivela en la marca que se ve junto a la llave en la otra casa.';
    if(level.well && role===B) return 'El saliente lleva la marca '+['','I','II','III'][level.well.target]+'. Indica esa profundidad a quien maneja la manivela y recoge la llave con el imán.';
    if (s.current!==15) return explanations[s.current-1];
    const {A:first,B:second}=panelHints;
    if (role===A) return first;
    if (role===B) return second;
    return first+' '+second;
  }
  const available = (s,action) => (action.needs || []).every(item => s.items.includes(item));
  const actionRole=(level,action)=>level.well && action.id==='pescar'?B:
    level.sceneEncounter==='pozo'&&['cordon','atar'].includes(action.id)?A:level.sceneEncounter==='pozo'&&action.id==='iman'?B:action.role;
  function actionViews(level,s,role) {
    return (level.actions || []).filter(action=>permitted(role,actionRole(level,action))).map(action=>{
      const done=hasAction(s,action.id)||(level.sceneEncounter==='pozo'&&action.id==='pescar'&&wellRecovered(level,s));
      const ready=available(s,action)&&(level.sceneEncounter!=='pozo'||action.id!=='pescar'||hasAction(s,'atar'));
      const world=actionRole(level,action);
      return {id:action.id,label:action.label,role:world,world,enabled:!done&&ready,done,
        ...(action.irrigationOp?{irrigationOp:action.irrigationOp}:{}),
        reason:done?'Ya se ha realizado.':ready?'':'Falta un objeto en el inventario compartido.'};
    });
  }
  function controlViews(level,s,role) {
    if(level.sceneEncounter==='pozo'){
      if(role===B||!wellRecovered(level,s))return [];
      return [{id:level.well.controlId,type:'select',role:A,label:'Elige la placa que coincide con la llave.',
        options:wellPlates(level).map(({value,label})=>({value,label}))}];
    }
    const fields=assignments.get(level);
    if(fields) return level.controls.filter(control=>permitted(role,fields.get(control.id))&&
      (level.sceneEncounter!=='placas'||fields.get(control.id)!==A||hasAction(s,'part-B'))&&
      (!['invernadero','riego'].includes(level.sceneEncounter)||fields.get(control.id)!==B||hasAction(s,'part-A')))
      .map(control=>({...control,role:fields.get(control.id)}));
    if (level !== levels[14]) return level.controls;
    return level.controls.map(control => control.id === 'panel' ?
      {...control,options:control.options.filter(opt=>permitted(role,opt.value)&&!s.panels.includes(opt.value))} : control);
  }
  const optionalPuzzles = [
    {matches:isAdaDiary,view:diaryView,album:diaryAlbum,play:playDiary},
    {matches:isGraftMission,view:graftView,album:graftAlbum,play:playGraft},
    {matches:isDoorMission,view:doorView,album:doorAlbum,play:playDoor}
  ];
  function optionalPuzzle(mission) {
    if(episodeTitle!=='El secreto de los dos mundos')return;
    return optionalPuzzles.find(puzzle=>puzzle.matches(mission));
  }
  function missionAlbum(q,s) {
    if(isNoxMission(episodeTitle,q))return noxAlbum(s);
    return optionalPuzzle(q)?.album(q,s)??q.album;
  }
  function missionView(q,s,role,session) {
    if(isNoxMission(episodeTitle,q))return noxMission(q,s,role,session);
    const open=s.current>=q.min;
    const puzzle=optionalPuzzle(q);
    if(open&&puzzle)return puzzle.view(q,s,role,session);
    return {id:q.id,title:q.title,room:q.room,available:open,completed:s.missions.includes(q.id),
      brief:open?q.brief:'Se abre al llegar a la prueba '+q.min+'.',reward:MANSION_MISSION_REWARDS[q.id],
      evidence:open?seenBy(q.evidence,role,s):[],controls:open?q.controls:[],actions:[]};
  }

  function inspectMansion(record,role='solo',roomId,session) {
    checkRole(role);
    const s=record.mansion || freshState(modern), level=levels[s.current-1];
    const room=rooms.find(r=>r[0]===(roomId || level.room));
    if (!room) throw new ApiError(404,'Ese lugar no figura en el plano.');
    if (room[2]>s.current) throw new ApiError(409,'Ese lugar todavía está cerrado.');
    const [id,title]=room;
    const stage=s.completed?null:{number:s.current,chapter:chapters[Math.floor((s.current-1)/3)],title:level.title,
      room:level.room,brief:level.brief,evidence:seenBy(level.evidence,role,s),controls:controlViews(level,s,role),
      actions:actionViews(level,s,role),guide:level.sceneEncounter==='pozo'?wellGuide(level,s,role):mansionGuide(level,role),
      ...(level.sceneEncounter?{sceneEncounter:level.sceneEncounter}:{}),
      ready:level.sceneEncounter==='pozo'?wellRecovered(level,s):(level.requires || []).every(action=>hasAction(s,action))};
    if (stage && s.current===15) stage.panelStatus={A:s.panels.includes(A),B:s.panels.includes(B)};
    if(stage&&level.sceneEncounter==='riego')stage.irrigationStatus=irrigationStatus(level,s,identity(s.current));
    if(stage&&level.sceneEncounter==='correo')Object.assign(stage,mailView(level,s,role,identity(s.current)));
    if(stage&&level.sceneEncounter==='eco')stage.echoStatus=echoStatus(level,s,role);
    if(stage&&level.sceneEncounter==='invernadero'){
      const sent=hasAction(s,'part-A');
      stage.greenhouseStatus={sent,...(sent&&role!==A?{pulses:[...level.greenhouseRule.pulses]}:{})};
    }
    if(stage&&level.sceneEncounter==='placas'){
      const aligned=hasAction(s,'part-B');
      stage.plateStatus={aligned,canOverlay:role==='solo'&&plateObserved(level,s,A)&&plateObserved(level,s,B),
        ...(aligned&&role!==A?{shift:{...level.plateRule.correct}}:{})};
    }
    if(stage && level.contributions) {
      stage.contributions=Object.fromEntries([A,B].map(world=>{
        const part=level.contributions[world],done=hasAction(s,'part-'+world);
        const view={done};
        if(permitted(role,world)){
          view.objective=part.objective;
          if(part.memory)view.memory=part.memory;
          if(done&&level===levels[0]&&level.title==='El llavero del vestíbulo'){
            view.medals=Object.fromEntries(part.controlIds.map(id=>{
              const value=level.solution[id],control=level.controls.find(field=>field.id===id);
              return [id,{value,label:control.options.find(option=>option.value===value)?.label||value}];
            }));
          }
        }
        return [world,view];
      }));
    }
    if(stage && level.well) {
      const depth=s.wellDepth||0,target=level.well.target;
      stage.wellDepth=depth;
      if(level.sceneEncounter==='pozo')stage.wellPuzzle=wellView(level,s,role);
      else if(role!==A){
        stage.wellMark=target;
        stage.wellReach=!depth?null:depth===target?'at':depth<target?'above':'below';
      }
    }
    const activeTunnel=level.room===id&&['correo','eco'].includes(level.sceneEncounter);
    const placeEvidence=activeTunnel?level.evidence:[notebook.roomPlace(id,A),notebook.roomPlace(id,B),
      ...levels.slice(0,s.current).filter(visited=>visited.room===id).flatMap(visited=>visited.evidence)];
    const recordings={carta:media.carta};
    if (s.current>=12) recordings.radio=media.radio;
    if (s.current===12 && stage) stage.recording=media.radio;
    if (s.completed) recordings.final=media.final;
    const journal=story?{
      premise:story.premise,aim:story.aim,
      current:stage&&level.story?{lead:level.story.lead,...(level.story.question?{question:level.story.question}:{})}:null,
      findings:levels.slice(0,s.completed?levels.length:s.current-1)
        .filter(entry=>entry.story).map(entry=>({title:entry.title,text:entry.story.finding})),
      ...(s.completed?{closing:story.closing}:{})
    }:null;
    return {title:episodeTitle,intro:letterEntry.text,role,recordings,current:s.current,total:15,...(journal?{journal}:{}),
      completed:s.completed,revision:s.revision,stage,notebook:notebook.known(s,role),
      rooms:rooms.map(([id,title,min,,,route])=>({id,title,opensAt:min,unlocked:min<=s.current,...(route?{wing:route.wing,entry:route.entry}:{})})),
      explore:{id,title,evidence:seenBy(placeEvidence,role,s),actions:stage?.room===id?stage.actions:[]},
      inventory:s.items.filter(key=>!['A','B'].includes(role)||!['A','B'].includes(objects[key][1])||objects[key][1]===role).map(key=>({
        id:levels[2].sceneEncounter==='pozo'&&key===levels[2].well.keyItem?'llave-del-pozo':key,title:objects[key][0],world:objects[key][1]})),
      missions:sideQuests.map(q=>missionView(q,s,role,session)),
      album:[openingLetter,...sideQuests.filter(q=>s.missions.includes(q.id)).map(q=>missionAlbum(q,s)),...(s.completed?endingEntries:[])],
      ending:s.completed?{...conclusion,recording:media.final}:null};
  }

  const unchanged = (message,correct=false) => ({changed:false,correct,message});
  function rejectedSubmission(message,answers,solution,controls){
    const keys=Object.keys(solution);
    const complete=plain(answers)&&Object.keys(answers).length===keys.length&&keys.every(id=>{
      const value=answers[id],field=controls.find(control=>control.id===id);
      if(typeof value!=='string'||!value.trim()||value.length>100||!field)return false;
      if(field.options)return field.options.some(option=>option.value===value);
      return !field.maxLength||value.trim().length<=field.maxLength;
    });
    return {...unchanged(message),...(complete?{adjudicated:true}:{})};
  }
  function commit(record,s,result) {
    if(modern)s.routeVersion=2;
    s.revision++;
    record.mansion=s;
    return {changed:true,correct:true,...result};
  }
  function updateItems(s,effect) {
    if (!effect) return;
    if (effect.take) s.items=s.items.filter(id=>!effect.take.includes(id));
    if (effect.give && !s.items.includes(effect.give)) s.items.push(effect.give);
  }
  const plain = x => x!==null && typeof x==='object' && !Array.isArray(x);
  function radioCall(level) {
    const signal=level?.evidence?.find(entry=>typeof entry.signal==='string')?.signal;
    if(!signal||!Object.hasOwn(level.solution,'llamada'))return null;
    const pulses=signal.split('/').map(group=>group.trim());
    const key={};
    for(const entry of level.evidence){
      for(const [,letter,pattern] of (entry.text||'').matchAll(/\b([A-ZÑ])\s+([·–—-]+)(?=[;,.\s]|$)/gu)){
        key[pattern.replace(/·/g,'.').replace(/[–—]/g,'-')]=letter;
      }
    }
    if(!pulses.every(pulse=>Object.hasOwn(key,pulse)))return null;
    const rule={tipo:'mecanica',mecanica:'morse',parametros:{pulsos:pulses,tabla:key}};
    // Older or custom editions may use a different alphabet and keep their authored reading.
    return globalThis.MotorAventuras.evaluarPrueba(rule,level.solution.llamada)?rule:null;
  }
  function matches(answers,solution,level) {
    if(!plain(answers)||Object.values(answers).some(value=>typeof value!=='string'||value.length>100))return false;
    const engine=globalThis.MotorAventuras;
    if(level?.sceneEncounter==='invernadero'){
      const world=Object.hasOwn(solution,'pulso1')?A:B;
      return greenhouseReading(level,world,answers)?.correct===true;
    }
    if(level?.sceneEncounter==='placas'){
      const ids=Object.keys(solution);
      return engine.intentoValido({tipo:'campos',campos:ids},answers)&&ids.every(id=>plateReading(level,id,answers[id])?.correct);
    }
    if(level?.sceneEncounter==='elementos'){
      const ids=Object.keys(solution);
      if(!engine.intentoValido({tipo:'campos',campos:ids},answers))return false;
      return ids.every(id=>{
        const pair=elementPair(answers[id],level.controls.find(field=>field.id===id).symbols);
        return pair?.every((symbol,i)=>symbol===level.elementPairs[id][i])===true;
      });
    }
    const radio=Object.keys(solution).length===1&&Object.hasOwn(solution,'llamada')?radioCall(level):null;
    if(radio){
      return engine.intentoValido({tipo:'campos',campos:['llamada']},answers)&&
        engine.evaluarPrueba(radio,answers.llamada.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,''));
    }
    return engine.evaluarPrueba({tipo:'campos',respuesta:solution,normalizacion:'texto'},answers);
  }
  function finishStage(record,s,level) {
    const stageCompleted=s.current;
    updateItems(s,level.onWin);
    s.current++;
    if(s.settledTrials?.length){
      s.lastCompletedSlot=stageCompleted;
      while(s.current<15&&s.settledTrials.includes(identity(s.current)))s.current++;
    }
    return commit(record,s,{stageCompleted,message:level.story?.finding||level.arrival||'Prueba resuelta. Se ha abierto el siguiente paso.'});
  }
  function submitContribution(record,s,level,role,input) {
    const world=input.world??role;
    if(world!==A && world!==B) throw new ApiError(400,'Elige la casa desde la que estás actuando.');
    if(!permitted(role,world)) throw new ApiError(403,'Ese mecanismo se maneja desde la otra casa.');
    if(hasAction(s,'part-'+world)) return unchanged('Tu parte ya está resuelta y guardada.',true);
    if(level.sceneEncounter==='invernadero'&&world===B&&!hasAction(s,'part-A'))
      return unchanged('El receptor espera los tres destellos de la casa habitada. Después podrás confirmar las agujas.');
    if(level.sceneEncounter==='riego'&&world===B&&!hasAction(s,'part-A'))
      return unchanged('Confirma primero la etiqueta en la casa habitada. Después podrás abrir el paso hacia la maceta.');
    if(level.sceneEncounter==='placas'){
      if(world===A&&!hasAction(s,'part-B'))return unchanged('La copia aún no está alineada. Espera a que encajen los dos clavos antes de señalar una casilla.');
      if(!plateObserved(level,s,world)&&!level.plateRule.oldIds.some(id=>hasAction(s,id)))
        return unchanged('Examina la placa de tu casa antes de confirmar la lectura.');
    }
    const part=level.contributions[world];
    const expected=Object.fromEntries(part.controlIds.map(id=>[id,level.solution[id]]));
    if(!matches(input.answers,expected,level)){
      if(level.sceneEncounter==='invernadero'){
        const reading=greenhouseReading(level,world,input.answers);
        if(!reading)return unchanged(world===A?'Programa los tres destellos antes de transmitir.':'Coloca las tres agujas antes de enviar la vagoneta.');
        return {...unchanged(part.feedback),adjudicated:true,trialAnswer:{answers:reading.fingerprint}};
      }
      if(level.sceneEncounter==='placas'){
        const [id]=part.controlIds;
        const reading=plain(input.answers)&&Object.keys(input.answers).length===1&&plateReading(level,id,input.answers[id]);
        if(!reading)return unchanged('Selecciona una posición de la placa antes de confirmar.');
        return {...unchanged(part.feedback),adjudicated:true,trialAnswer:{answers:{[id]:reading.key.toLowerCase()}}};
      }
      if(level.sceneEncounter==='elementos'){
        const [id]=part.controlIds,field=level.controls.find(control=>control.id===id);
        const pair=plain(input.answers)&&Object.keys(input.answers).length===1&&elementPair(input.answers[id],field.symbols);
        if(!pair)return unchanged('Elige un símbolo para cada una de tus dos ruedas antes de confirmar.');
        const joined=pair.join('').toLowerCase();
        const fingerprint=elementPair(joined,field.symbols)?joined:pair.join('·');
        return {...unchanged(part.feedback),adjudicated:true,trialAnswer:{answers:{[id]:fingerprint}}};
      }
      return rejectedSubmission(part.feedback||'Revisa las pistas de tu mecanismo.',input.answers,expected,level.controls);
    }
    s.flags.push(flagFor(s.current,'part-'+world));
    if(hasAction(s,'part-'+(world===A?B:A))) return finishStage(record,s,level);
    return commit(record,s,{message:part.success||'Tu parte está resuelta. Falta la maniobra de la otra casa.'});
  }
  function wasSubmitted(s,role,input){
    if(input.op!=='solve'||input.mission!==undefined||!Number.isInteger(input.stage)||input.stage<1||input.stage>=s.current)return false;
    const world=input.world??role,previous=levels[input.stage-1];
    if((world!==A&&world!==B)||!permitted(role,world)||!previous.contributions)return false;
    if(!s.flags.includes(flagFor(input.stage,'part-'+world)))return false;
    const expected=Object.fromEntries(previous.contributions[world].controlIds.map(id=>[id,previous.solution[id]]));
    return matches(input.answers,expected,previous);
  }
  function setDepth(record,s,role,input) {
    if(role===B || input.world===B) throw new ApiError(403,'La manivela se maneja desde la casa habitada.');
    if(!Number.isInteger(input.depth) || input.depth<1 || input.depth>3) throw new ApiError(400,'Elige una de las tres marcas de la cuerda.');
    const level=levels[s.current-1];
    if(hasAction(s,'pescar')||level.sceneEncounter==='pozo'&&wellRecovered(level,s))return unchanged('La llave ya está en el inventario.',true);
    if(!hasAction(s,'atar')) return unchanged('Sujeta primero el imán al cordón.');
    if(s.wellDepth===input.depth) return unchanged('La cuerda ya está sujeta en esa marca.',true);
    s.wellDepth=input.depth;
    return commit(record,s,{message:level.sceneEncounter==='pozo'?'Torno ajustado a '+s.wellDepth+(s.wellDepth===1?' vuelta.':' vueltas.'):
      'La cuerda ha quedado sujeta en la marca '+['','I','II','III'][s.wellDepth]+'.'});
  }
  function finishPanel(record,s,role,answers) {
    const panel=answers?.panel;
    if (panel!==A && panel!==B) return unchanged('Selecciona el panel que vas a enclavar.');
    if (!permitted(role,panel)) throw new ApiError(403,'Este panel se opera desde la otra casa.');
    if (s.panels.includes(panel)) return unchanged('Este panel ya está enclavado. Falta el de la otra casa.',true);
    const expected={panel,secuencia:panelAnswers[panel]};
    if (!matches(answers,expected)) return rejectedSubmission('El panel no retiene la señal. Comprueba el orden de las marcas.',answers,expected,levels[14].controls);
    s.panels.push(panel);
    if (s.panels.length===1) return commit(record,s,{message:'La señal queda retenida. Falta enclavar el panel de la otra casa.'});
    s.completed=true;
    return commit(record,s,{message:'Los dos paneles se han sincronizado.',stageCompleted:15,completed:true});
  }

  function applyMansion(record,role,input,session) {
    checkRole(role);
    if (!plain(input) || !['observe','act','solve'].includes(input.op)) throw new ApiError(400,'Operación de la mansión desconocida.');
    const s=record.mansion || freshState(modern);
    if(s.current>10&&input.stage===10&&input.mission===undefined&&levels[9].sceneEncounter==='eco'){
      const world=input.world??role;
      if(![A,B].includes(world)||!permitted(role,world))throw new ApiError(403,'Esa maniobra pertenece a la otra casa.');
      if(echoReplay(levels[9],s,world,input))return {...unchanged('El cruce del túnel ya está guardado.',true),trialReplay:true};
    }
    if(s.current>9&&input.stage===9&&levels[8].sceneEncounter==='correo'&&input.op==='act'&&input.action==='recoger-envio'&&input.mission===undefined){
      if(role===B||input.world===B)throw new ApiError(403,'El envío se recoge en la casa habitada.');
      if(mailView(levels[8],s,A,9).mailStatus.collected)return {...unchanged('El envío ya está en el inventario.',true),trialReplay:true};
    }
    if(s.current>3&&input.stage===3&&input.mission===undefined&&levels[2].sceneEncounter==='pozo'){
      if(input.op==='solve'&&role!==B&&input.world!==B&&wellDecision(levels[2],input.answers)?.correct)return unchanged('La cerradura ya está abierta.',true);
      if(input.op==='act'&&input.action==='pescar'&&role!==A&&input.world!==A)return unchanged('La llave ya se recuperó.',true);
    }
    if(wasSubmitted(s,role,input))return unchanged('Tu parte de esa prueba ya está resuelta y guardada.',true);
    if (input.stage!==s.current) throw new ApiError(409,'La prueba ha cambiado. Actualiza el episodio antes de continuar.');
    if(input.op==='observe') {
      const plantHouse=levels[6];
      const legacyRoom=plantHouse.sceneEncounter==='invernadero'&&input.roomId===plantHouse.greenhouseRule.oldRoom&&/^prueba-7-\d+$/.test(input.evidenceId);
      const result=notebook.observe(s,role,legacyRoom?{...input,roomId:plantHouse.room}:input);
      return result.changed?commit(record,s,result):result;
    }
    if (input.mission!==undefined) {
      const mission=sideQuests.find(q=>q.id===input.mission);
      if (!mission) throw new ApiError(404,'Esta misión no figura en el cuaderno.');
      if (s.current<mission.min) throw new ApiError(409,'El lugar de la misión todavía está cerrado.');
      const puzzle=optionalPuzzle(mission);
      if(puzzle) {
        const result=puzzle.play(mission,s,role,input,session);
        return result.changed?commit(record,s,result):result;
      }
      if(isNoxMission(episodeTitle,mission)){
        const result=noxMove(s,role,input,session);
        return result.changed?commit(record,s,result):result;
      }
      if (input.op!=='solve') throw new ApiError(400,'Esta misión requiere una respuesta.');
      if (s.missions.includes(mission.id)) return unchanged('La misión ya figura en el álbum.',true);
      if (!matches(input.answers,mission.solution)) return rejectedSubmission('Las dos pistas todavía no encajan con esa respuesta.',input.answers,mission.solution,mission.controls);
      s.missions.push(mission.id);
      return commit(record,s,{message:mission.album.text,mission:mission.id,missionReward:MANSION_MISSION_REWARDS[mission.id]});
    }
    if (s.completed) return unchanged('El desenlace ya está guardado en el álbum.',true);
    const level=levels[s.current-1];
    if(level.sceneEncounter==='eco'){
      const world=input.world??role;
      if(![A,B].includes(world))throw new ApiError(400,'Elige la casa desde la que actúas.');
      if(!permitted(role,world))throw new ApiError(403,'Esa maniobra pertenece a la otra casa.');
      const move=echoMove(level,s,world,input);
      if(!move)throw new ApiError(400,'Esa interacción no está disponible en las pasarelas.');
      if(move.forbidden)throw new ApiError(403,move.message);
      if(!move.changed)return {...unchanged(move.message,Boolean(move.correct)),...(move.adjudicated?{adjudicated:true,trialAnswer:move.trialAnswer}:{})};
      for(const flag of move.flags)if(!s.flags.includes(flag))s.flags.push(flag);
      if(move.test){
        const entry=level.evidence.find(item=>item.echoClue?.kind==='test'&&item.echoClue.duct===move.test);
        notebook.observe(s,role,{world:B,roomId:level.room,evidenceId:notebook.idFor(entry)});
      }
      if(move.completed)return {...finishStage(record,s,level),message:move.message,trialAnswer:{crossing:'completo'}};
      return commit(record,s,{message:move.message});
    }
    if(level.sceneEncounter==='correo'){
      if(input.op!=='act')return unchanged('Usa los objetos del túnel para enviar y recuperar el paraguas.');
      const world=input.world??role;
      if(![A,B].includes(world))throw new ApiError(400,'Elige la casa desde la que actúas.');
      if(!permitted(role,world))throw new ApiError(403,'Ese objeto está en la otra casa.');
      const move=mailMove(level,s,world,input,identity(s.current));
      if(!move)throw new ApiError(400,'Esa interacción no está disponible en el túnel.');
      if(move.forbidden)throw new ApiError(403,move.message);
      if(move.valid&&move.decision&&!move.decision.correct)return {...unchanged(move.message),adjudicated:true,
        trialAnswer:{answers:{[move.decision.field]:move.decision.value}}};
      if(!move.valid||!move.changed)return unchanged(move.message,Boolean(move.valid));
      for(const flag of move.flags||[])if(!s.flags.includes(flag))s.flags.push(flag);
      if(move.observedMouth||move.observedLetter){
        const observation=level.evidence.find(({mailClue})=>
          mailClue?.kind==='trace'&&mailClue.mouth.id===move.observedMouth||
          mailClue?.kind==='rubbing'&&mailClue.letter.id===move.observedLetter);
        if(observation)notebook.observe(s,role,{world:B,roomId:level.room,evidenceId:notebook.idFor(observation)});
      }
      updateItems(s,move);
      if(move.extraGive)updateItems(s,{give:move.extraGive});
      if(move.completed)return {...finishStage(record,s,level),message:move.message,trialAnswer:{delivery:'recogida'}};
      return commit(record,s,{message:move.message});
    }
    if (input.op==='act') {
      if(level.well && input.action==='profundidad') return setDepth(record,s,role,input);
      if(level.sceneEncounter==='placas'&&level.plateRule.oldIds.includes(input.action)){
        const world=input.world??role;
        if(![A,B].includes(world)||!permitted(role,world))return unchanged('Examina tu placa desde el marco de su casa.');
        const clue=level.evidence.find(entry=>entry.role===world&&entry.plateClue);
        const result=notebook.observe(s,role,{world,roomId:level.room,evidenceId:notebook.idFor(clue)});
        return result.changed?commit(record,s,result):result;
      }
      const action=(level.actions || []).find(a=>a.id===input.action);
      if (!action) throw new ApiError(400,'Esa interacción no está disponible en esta prueba.');
      const actor=actionRole(level,action);
      if (!permitted(role,actor) || (input.world!==undefined && !permitted(input.world,actor)))
        throw new ApiError(403,'Esa interacción pertenece a la otra casa.');
      if (hasAction(s,action.id)||level.sceneEncounter==='pozo'&&action.id==='pescar'&&wellRecovered(level,s))return unchanged('La interacción ya está guardada.',true);
      if (!available(s,action)) return unchanged('Busca los objetos que faltan antes de hacer eso.');
      if(level.sceneEncounter==='pozo'&&action.id==='pescar'){
        if(!hasAction(s,'atar')||!s.wellDepth)return unchanged('Monta la sonda y ajusta la cuerda antes de confirmar la extracción.');
        if(input.depth!==undefined&&input.depth!==s.wellDepth)throw new ApiError(409,'El torno ha cambiado. Comprueba el ajuste antes de confirmar la extracción.');
        if(s.wellDepth!==level.well.target)return {...unchanged((s.wellDepth<level.well.target?'El imán se ha quedado por encima de la repisa.':'El imán ha bajado más allá de la repisa.')+' Comprobad las dos medidas y el ajuste del torno.'),
          adjudicated:true,trialAnswer:{extractionTurns:s.wellDepth}};
      }
      if(level.well && action.id==='pescar' && s.wellDepth!==level.well.target) {
        if(!s.wellDepth) return unchanged('La cuerda sigue enrollada en la otra casa.');
        return unchanged(s.wellDepth<level.well.target?'La sonda se balancea por encima del saliente.':'La sonda ha pasado de largo.');
      }
      updateItems(s,action);
      s.flags.push(flagFor(s.current,action.id));
      return commit(record,s,{message:action.give?'Has obtenido '+objects[action.give][0]+'.':'La interacción ha quedado guardada.'});
    }
    if (s.current===15) return finishPanel(record,s,role,input.answers);
    if(level.sceneEncounter==='pozo'){
      if(role===B||input.world===B)throw new ApiError(403,'La cerradura se maneja desde la casa habitada.');
      if(!wellRecovered(level,s))return unchanged('Recupera primero la llave para comparar el punzón con el registro.');
      const decision=wellDecision(level,input.answers);
      if(!decision)return unchanged('Selecciona una placa del registro para comprobarla.');
      if(!decision.correct)return {...unchanged('La llave no encaja. Compara el punzón y el número de muescas.'),adjudicated:true,trialAnswer:decision.trialAnswer};
      return finishStage(record,s,level);
    }else if(!(level.requires||[]).every(key=>hasAction(s,key)))return unchanged('Aún hay una interacción pendiente en la sala.');
    if(level.contributions) return submitContribution(record,s,level,role,input);
    if (!matches(input.answers || {},level.solution,level)) return rejectedSubmission('El mecanismo no responde. Contrasta otra vez las pistas de las dos casas.',input.answers,level.solution,level.controls);
    return finishStage(record,s,level);
  }
  return {inspectMansion,applyMansion,mansionHint};
}
