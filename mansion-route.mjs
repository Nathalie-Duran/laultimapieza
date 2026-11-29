// Slot numbers are visible to players. Receipts, purchased hints, discoveries
// and action flags keep the identity from the original season release.
export function mansionTrialNumber(state,number){
  if(state?.routeVersion!==2)return number;
  return number===5?8:number===8?5:number;
}

export function mansionTrialCompleted(record,identity){
  const state=record?.mansion;
  return Boolean(state?.completed)||state?.settledTrials?.includes(identity)===true||Number(state?.current)>mansionTrialNumber(state,identity)||
    record?.mansionSoloStages?.includes(identity)===true||record?.mansionPairStages?.includes(identity)===true;
}

export function canStartGreenhouseRoute(state){
  return !state||state.routeVersion===2||(!state.completed&&state.current<5&&
    !state.flags?.some(flag=>/^(5|8):/.test(flag)));
}

export function sharedMansionCheckpoint(states){
  const [first,second]=[...states].sort((a,b)=>Number(a.completed)-Number(b.completed)||a.current-b.current);
  const checkpoint=structuredClone(first);
  checkpoint.panels=[];
  checkpoint.missions=first.missions.filter(id=>second.missions.includes(id));
  if((first.routeVersion===2)===(second.routeVersion===2)||first.current<5||first.current>8)return checkpoint;
  const common=id=>states.every(mansion=>mansionTrialCompleted({mansion},id));
  let next=1;
  while(next<first.current&&common(mansionTrialNumber(first,next)))next++;
  if(next===first.current)return checkpoint;

  // Both used the same ordinal for different trials. Resume at the first
  // actual gap, retaining later proofs they both solved and active controls
  // from the account that was working on that particular mechanism.
  checkpoint.current=next;
  checkpoint.lastCompletedSlot=next-1;
  checkpoint.settledTrials=[5,6,7,8].filter(id=>mansionTrialNumber(first,id)>=next&&common(id));
  const active=new Map();
  for(const state of [first,second]){
    const id=mansionTrialNumber(state,state.current);
    if(!active.has(id))active.set(id,state);
  }
  const flags=first.flags.filter(flag=>common(Number(flag.split(':')[0])));
  for(const [id,state] of active)flags.push(...state.flags.filter(flag=>flag.startsWith(id+':')));
  checkpoint.flags=[...new Set(flags)];
  checkpoint.items=[...new Set(states.flatMap(state=>state.items))];
  checkpoint.discoveries=[...new Set(states.flatMap(state=>state.discoveries||[]))];
  return checkpoint;
}

export function keepPersonalMansion(old,shared){
  if(!old||old.current<5||old.current>8||(old.routeVersion===2)===(shared.routeVersion===2))return false;
  return !mansionTrialCompleted({mansion:shared},mansionTrialNumber(old,old.current));
}

// The transformer receives the authored edition before the runtime registers
// its notebook and control tables. Custom, unrelated editions keep their order.
export function greenhouseRoute(edition){
  const levels=edition.levels,irrigation=levels[7],room=irrigation.room;
  if(irrigation.sceneEncounter!=='riego')return null;
  const reorder=rows=>rows.map((value,i)=>i===4?rows[7]:i===7?rows[4]:value);
  const rooms=edition.rooms.map(row=>row[0]===room?[row[0],row[1],Math.min(5,row[2]),...row.slice(3)]:row);
  const chapters=edition.chapters.map((title,i)=>i===1?'Las huellas de Ada':i===2?'Los mecanismos de la mansión':title);
  return {...edition,rooms,chapters,levels:reorder(levels).map((level,i)=>({...level,identityNumber:mansionTrialNumber({routeVersion:2},i+1)})),
    hints:reorder(edition.hints),explanations:reorder(edition.explanations),
    sideQuests:edition.sideQuests.map(quest=>quest.room===room&&quest.min===8?{...quest,min:5}:quest)};
}
