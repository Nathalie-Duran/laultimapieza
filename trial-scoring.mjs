import {createHash} from 'node:crypto';

export const trialSkills=Object.freeze(['Valentía','Inteligencia','Observación','Habilidad','Intuición','Cooperación','Perseverancia','Empatía']);
export const trialRules=Object.freeze({max:10,penalty:2});
const errorLimit=trialRules.max/trialRules.penalty;
const roomSkills={
  archivo:'Inteligencia',relojero:'Habilidad',museo:'Observación',cartas:'Inteligencia',jardin:'Habilidad',espejo:'Observación',
  luces:'Observación',portulano:'Inteligencia',compases:'Habilidad',atraques:'Inteligencia',calcos:'Observación',mareas:'Intuición',
  negativos:'Observación',bobina:'Inteligencia',focos:'Habilidad',guardarropa:'Intuición',domino:'Inteligencia','tercera-silla':'Intuición',
  improntas:'Observación',vasijas:'Habilidad',sombras:'Observación',balanza:'Inteligencia',lino:'Inteligencia',barca:'Habilidad'
};
const mansionMissions={nox:'Empatía',diario:'Inteligencia',jardin:'Observación',puerta:'Habilidad'};

function location(scope,caseId,key){
  if(!['paid','editorial'].includes(scope)||!Number.isInteger(caseId)||caseId<1||caseId>48||
      typeof key!=='string'||!key.length||key.length>200||Object.hasOwn(Object.prototype,key)){
    throw new TypeError('Identificador de prueba no válido.');
  }
}

// Metadata comes from the server's edition. A preference, route or player role cannot select the skill.
function trialSkill(caseId,key,meta){
  if(meta.skill!==undefined){
    if(!trialSkills.includes(meta.skill))throw new TypeError('Habilidad de prueba desconocida.');
    return meta.skill;
  }
  const [kind,id]=key.split('/');
  if(kind==='room'&&Object.hasOwn(roomSkills,id))return roomSkills[id];
  if(kind==='mansion-mission'&&Object.hasOwn(mansionMissions,id))return mansionMissions[id];
  if(kind==='deduction')return 'Intuición';
  if(kind==='explorer'||kind==='inventory')return 'Observación';
  if(kind==='instrument')return 'Habilidad';
  if(kind==='calendar'||kind==='published')return 'Inteligencia';
  if(kind==='side'){
    // Hotel assignment, the tide crossing, and the guests' agreements exercise different decisions.
    if(caseId===5)return 'Valentía';
    if(caseId===10)return 'Empatía';
    if(caseId===11)return 'Perseverancia'; // Two consecutive rounds against the farolero.
    if([3,7,25,32,45].includes(caseId))return 'Observación';
    if([4,8,9,16,18,23,35,40,42].includes(caseId))return 'Habilidad';
    return 'Inteligencia';
  }
  if(meta.testimony)return 'Empatía';
  if(meta.cooperative||meta.mode==='cooperative')return 'Cooperación';
  if(meta.mode==='order'||meta.mode==='multi')return 'Inteligencia';
  return 'Observación';
}

// Object field order is immaterial. The adjudicator canonicalizes unordered selections and
// spelling according to the particular puzzle; ordered sequences retain their exact order.
function canonical(value){
  if(Array.isArray(value))return value.map(canonical);
  if(value&&typeof value==='object'){
    return Object.fromEntries(Object.keys(value).sort().filter(key=>value[key]!==undefined).map(key=>[key,canonical(value[key])]));
  }
  return value;
}

function project(caseId,key,skill,entry,legacySolved){
  const legacy=entry?.legacy===true||(!entry&&legacySolved===true);
  const solved=legacy||Boolean(entry&&Object.hasOwn(entry,'awarded'));
  const errors=entry?.errors||0;
  const awarded=entry?.awarded||0;
  const available=legacy?0:solved?awarded:Math.max(0,trialRules.max-errors*trialRules.penalty);
  return {key,caseId,season:Math.ceil(caseId/12),skill:entry?.skill||skill,...trialRules,errors,available,awarded,solved,legacy,changed:false};
}

export function scoreFor(data,scope,caseId,key,meta={}){
  location(scope,caseId,key);
  const saved=data.trialScores?.[scope]?.[caseId]?.[key];
  const entry=saved||(key==='explorer'?discoveryScore(data,scope,caseId):null);
  return project(caseId,key,trialSkill(caseId,key,meta),entry,meta.legacySolved);
}

// Call only after validating a submitted answer, under the existing member-row lock.
// The caller saves this same member JSON in the transaction which advances game progress.
export function recordAttempt(data,scope,caseId,key,answer,correct,meta={}){
  if(typeof correct!=='boolean')throw new TypeError('Falta el resultado de la prueba.');
  const before=scoreFor(data,scope,caseId,key,meta);
  const existing=data.trialScores?.[scope]?.[caseId]?.[key];
  if(before.solved&&(existing||!before.legacy))return before;
  const entry=existing||{skill:before.skill,errors:0};
  if(before.legacy){
    entry.legacy=true;
  }else if(correct){
    entry.awarded=before.available;
    delete entry.wrong;
  }else{
    if(entry.errors>=errorLimit)return before;
    const encoded=JSON.stringify(canonical(answer));
    if(encoded===undefined)throw new TypeError('Falta la respuesta comprobada.');
    const fingerprint=createHash('sha256').update(encoded).digest('base64url').slice(0,22);
    const wrong=entry.wrong||[];
    if(wrong.includes(fingerprint))return before;
    entry.wrong=[...wrong,fingerprint];
    entry.errors++;
    if(entry.errors===errorLimit)delete entry.wrong;
  }
  const scopes=data.trialScores||={};
  const cases=scopes[scope]||={};
  const trials=cases[caseId]||={};
  trials[key]=entry;
  return {...project(caseId,key,entry.skill,entry,false),changed:true};
}

function totals(){
  return {points:0,solved:0,legacySolved:0,skills:Object.fromEntries(trialSkills.map(skill=>[skill,0]))};
}

// Earlier collection cards explicitly stored their observation points. Keys, stage counts,
// achievements and XP cannot establish the skill points an unscored historical trial earned.
function discoveryScore(data,scope,caseId){
  const card=data?.valdemarCaseProgress?.[scope]?.[caseId]?.explorerLup?.discovery;
  if(!card||card.caseId!==caseId||!Number.isInteger(card.points)||card.points<0||card.points>trialRules.max)return null;
  return {skill:'Observación',awarded:card.points};
}

export function trialTotals(data,scope){
  const seasons=Array.from({length:4},(_,index)=>({season:index+1,...totals(),cases:{}}));
  for(let caseId=1;caseId<=48;caseId++){
    const rows={...data?.trialScores?.[scope]?.[caseId]};
    if(!rows.explorer)rows.explorer=discoveryScore(data,scope,caseId);
    const season=seasons[Math.floor((caseId-1)/12)];
    for(const row of Object.values(rows)){
      if(!row||!trialSkills.includes(row.skill))continue;
      if(!row.legacy&&(!Number.isInteger(row.awarded)||row.awarded<0||row.awarded>trialRules.max))continue;
      const adventure=season.cases[caseId]||=totals();
      for(const total of [season,adventure]){
        if(row.legacy)total.legacySolved++;
        else{
          total.points+=row.awarded;
          total.skills[row.skill]+=row.awarded;
          total.solved++;
        }
      }
    }
  }
  return seasons;
}
