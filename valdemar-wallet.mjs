import { ApiError } from './auth-provider.mjs';
import { seasonBlocks, SEASON_NAMES } from './progression.mjs';
import { hasCaseActivity,recordCaseActivity } from './season-activity.mjs';
import { mansionArcadeCatalog } from './web/mansion-arcade-catalog.js';

export const WORLD_CASE_COUNT = SEASON_NAMES.length*12;
const CASES_PER_BLOCK = 4;
export const hintFees = Object.freeze({open:1,second:2,solution:3});
const hintFields = {open:'opened',second:'second',solution:'solution'};

// Cases in the final block of each board use the advanced reward.
export function parallelPrize(id) { return (id-1)%12 >= 8 ? 2 : 1; }

function createWallet() {
  return { welcomes: [], won: [], opened: [], second: [] };
}

function walletRecord(data, editorial) {
  data.valdemarSeasonOne ||= {};
  const scope = editorial ? 'editorial' : 'paid';
  const wallet=data.valdemarSeasonOne[scope] ||= createWallet();
  wallet.welcomes ||= [];
  wallet.won ||= [];
  wallet.opened ||= [];
  wallet.second ||= [];
  if(wallet.keyringVersion!==1)migrateKeyrings(wallet,data.cycles||[]);
  return wallet;
}

function ledger(wallet) {
  if (!wallet.entries) {
    wallet.legacyEnvelopes = [...wallet.opened];
    const historic = (kind,id,amount,caseId=null) => ({kind,id,amount,caseId,at:null});
    wallet.entries = [
      ...wallet.welcomes.slice(wallet.clearedWelcomes||0).map(id=>historic('welcome',id,1)),
      ...wallet.won.map(id=>historic('reward',id,1,id)),
      ...wallet.opened.map(id=>historic('open',id,-1,id)),
      ...wallet.second.map(id=>historic('second',id,0,id))
    ];
  }else if(!Array.isArray(wallet.legacyEnvelopes)){
    wallet.legacyEnvelopes=wallet.entries.filter(row=>row.kind==='open' && row.at==null && Number.isInteger(row.caseId)).map(row=>row.caseId);
  }
  return wallet.entries;
}

function caseSeason(caseId) {
  return Number.isInteger(caseId) && caseId>=1 && caseId<=WORLD_CASE_COUNT ? Math.ceil(caseId/12) : 1;
}

function cycleSeason(cycle) {
  return Number.isInteger(cycle?.worldBlock) && cycle.worldBlock>=1 && cycle.worldBlock<=SEASON_NAMES.length*3 ? Math.ceil(cycle.worldBlock/3) : 1;
}

function welcomeSeason(cycles,subscription) {
  const first=cycles.filter(c=>c.subscription===subscription && c.end>c.start)
    .sort((a,b)=>a.start-b.start)[0];
  return cycleSeason(first);
}

function keyBalances(entries) {
  const balances=SEASON_NAMES.map(()=>0);
  for(const row of entries){
    if(row.legacyFunding){
      row.legacyFunding.forEach((amount,index)=>balances[index]-=amount);
    }else balances[row.season-1]+=row.amount;
  }
  return balances;
}

function migrateKeyrings(wallet,cycles) {
  const entries=ledger(wallet);
  const byPeriod=new Map(cycles.map(cycle=>[renewalPeriod(cycle),cycle]));
  for(const row of entries){
    if(row.kind==='welcome')row.season=welcomeSeason(cycles,row.id);
    else if(row.kind==='renewal')row.season=cycleSeason(byPeriod.get(row.id));
    else row.season=caseSeason(row.caseId);
  }
  // Previously an unlocked hint could have been paid with keys from another
  // board. Allocate just the historical shortfall, keeping total credit and
  // purchased hints intact. Later transactions only use their own board.
  const balances=keyBalances(entries);
  for(const row of entries){
    const index=row.season-1;
    if(row.amount>=0||balances[index]>=0)continue;
    const funding=SEASON_NAMES.map(()=>0);
    funding[index]=-row.amount;
    for(let donor=0;donor<balances.length && balances[index]<0 && funding[index]>0;donor++){
      const amount=Math.min(Math.max(0,balances[donor]),-balances[index],funding[index]);
      if(!amount)continue;
      balances[donor]-=amount;balances[index]+=amount;
      funding[donor]+=amount;funding[index]-=amount;
    }
    if(funding[index]!==-row.amount)row.legacyFunding=funding;
  }
  wallet.keyringVersion=1;
}

function addEntry(wallet,kind,id,amount,caseId=null,at=Date.now(),season=caseSeason(caseId)) {
  const entries=ledger(wallet);
  if(entries.some(row=>row.kind===kind && row.id===id))return false;
  entries.push({kind,id,amount,caseId,at,season});
  return true;
}

export function creditSecretMission(data,scope,id,amount) {
  if(!Number.isInteger(id)||id<1||id>WORLD_CASE_COUNT||![1,2,3].includes(amount))throw new Error('Premio de misión no válido.');
  return addEntry(walletRecord(data,scope==='editorial'),'mission',id,amount,id);
}

export function creditMansionMission(data,scope,mission,amount) {
  if (!['nox','diario','jardin','puerta'].includes(mission) || ![1,2,3].includes(amount)) throw new Error('Premio de la mansión no válido.');
  return addEntry(walletRecord(data,scope==='editorial'),'mission','mansion/'+mission,amount,1);
}

function isEndingReceipt(entry) {
  return entry.kind==='adventureEnding'||(entry.kind==='mansionEnding'&&entry.caseId===1);
}

export function creditAdventureEnding(data,scope,caseId,{mansion=false,at=Date.now()}={}) {
  if(!Number.isInteger(caseId)||caseId<1||caseId>WORLD_CASE_COUNT||(mansion&&caseId!==1))throw new Error('Aventura no válida.');
  const wallet=walletRecord(data,scope==='editorial');
  if(ledger(wallet).some(row=>row.caseId===caseId && isEndingReceipt(row)))return false;
  return mansion ? addEntry(wallet,'mansionEnding','mansion',1,1,at) : addEntry(wallet,'adventureEnding',caseId,1,caseId,at);
}

function missingEndingRewards(data,scope) {
  const records=data.valdemarCaseProgress?.[scope]||{};
  const entries=data.valdemarSeasonOne?.[scope]?.entries||[];
  const rewarded=new Set(entries.filter(isEndingReceipt).map(row=>row.caseId));
  const missing=[];
  for(let id=1;id<=WORLD_CASE_COUNT;id++){
    const record=records[id];
    if(!record)continue;
    const mansion=id===1 && record.mansion?.completed===true;
    if(!mansion && (typeof record.choice!=='string'||!record.choice.trim()||record.choice==='mansion-sealed'))continue;
    if(!rewarded.has(id))missing.push({id,mansion,at:Number.isFinite(record.completedAt)?record.completedAt:null});
  }
  return missing;
}

export function settleEndingRewards(data,scope) {
  const missing=missingEndingRewards(data,scope);
  for(const item of missing)creditAdventureEnding(data,scope,item.id,item);
  return missing.length>0;
}

export function creditMansionArcade(data,scope,id,amount) {
  if (typeof id!=='string' || !id || ![1,2].includes(amount)) throw new Error('Premio de recreativa no válido.');
  return addEntry(walletRecord(data,scope==='editorial'),'mansionArcade',id,amount,1);
}

export function creditSeasonArcade(data,scope,caseId,id,amount) {
  if (![13,25,37].includes(caseId) || typeof id!=='string' || !id || ![1,2].includes(amount)) throw new Error('Premio de sala no válido.');
  return addEntry(walletRecord(data,scope==='editorial'),'seasonArcade',caseId+'/'+id,amount,caseId);
}

export function markRoomCooperation(data,scope,caseId,stationId) {
  const kind=caseId===1?'mansionArcade':'seasonArcade';
  const id=caseId===1?stationId:caseId+'/'+stationId;
  const receipt=data.valdemarSeasonOne?.[scope]?.entries?.find(row=>row.kind===kind && row.id===id && row.caseId===caseId);
  if(!receipt || receipt.cooperative===true)return false;
  receipt.cooperative=true;
  return true;
}

export function purchaseMansionHint(data,scope,stage,tier,quotedCost) {
  if(!Number.isInteger(stage) || stage<1 || stage>15 || !Object.hasOwn(hintFees,tier))throw new ApiError(400,'Elige una ayuda de esta prueba.');
  const wallet=walletRecord(data,scope==='editorial');
  const key=stage+'/'+tier;
  const owned=wallet.mansionHints ||= [];
  if(owned.includes(key))return false;
  const cost=hintFees[tier];
  if(quotedCost!==cost)throw new ApiError(409,'Comprueba el precio antes de abrir la ayuda.','HINT_PRICE_CHANGED');
  if(snapshot(wallet).balance<cost)throw new ApiError(409,'Te faltan llaves para esta ayuda. Puedes ganarlas en las misiones y recreativas.','NOT_ENOUGH_KEYS');
  addEntry(wallet,tier,'mansion/'+key,-cost,1);
  owned.push(key);
  return true;
}

export function creditPublishedChallenge(data,scope,challengeId,caseId,prize=1,calendar=false,title='',rewardType) {
  if(typeof challengeId!=='string'||!challengeId||!Number.isInteger(caseId)||caseId<1||caseId>WORLD_CASE_COUNT)throw new Error('Reto publicado no válido.');
  const amount=typeof prize==='boolean'?(prize?2:1):prize;
  if(![1,2,3].includes(amount))throw new Error('Premio de reto no válido.');
  const wallet=walletRecord(data,scope==='editorial');
  const earned=addEntry(wallet,calendar?'calendarChallenge':'challenge',challengeId,amount,caseId);
  if(earned){
    const receipt=wallet.entries.at(-1);
    if(typeof title==='string' && title.trim())receipt.title=title.trim().slice(0,90);
    if(rewardType==='mission')receipt.secret=true;
  }
  return earned;
}

// The caller owns the locked member record and commits the classic and Valdemar reset together.
export function resetValdemarProgress(data,{editorial=false,now=Date.now()}={}) {
  const subscriptions = (data.cycles || [])
    .filter(c=>!c.revoked && c.start<=now && c.end>c.start && typeof c.subscription==='string' && c.subscription)
    .map(c=>c.subscription);
  for(const scope of editorial ? ['paid','editorial'] : ['paid']){
    if(data.valdemarCaseProgress)delete data.valdemarCaseProgress[scope];
    const wallet=walletRecord(data,scope==='editorial');
    const welcomes=[...new Set([...wallet.welcomes,...(scope==='paid'?subscriptions:['editorial'])])];
    // Retain the identities of previously granted welcomes across repeated resets and billing sync.
    const ignoredRenewals=scope==='paid' ? [...new Set((data.cycles||[]).filter(c=>c.start<=now && c.renewal).map(renewalPeriod))] : [];
    data.valdemarSeasonOne[scope]={...createWallet(),welcomes,clearedWelcomes:welcomes.length,ignoredRenewals};
  }
}

function currentPaidSubscription(data, now) {
  if (data.active !== true || typeof data.subscription !== 'string' || !data.subscription) return null;
  const paidPeriod = (data.cycles || []).some(cycle =>
    cycle.subscription === data.subscription && !cycle.revoked &&
    cycle.start <= now && now < cycle.end
  );
  return paidPeriod ? data.subscription : null;
}

function renewalPeriod(cycle) { return cycle.subscription+'/'+cycle.start; }

export function worldSeasonAccess(data,{editorial=false,now=Date.now(),active=Boolean(currentPaidSubscription(data,now)),purchaseHeld=false}={}) {
  const paid = seasonBlocks(data.cycles || [],now).filter(c=>!c.revoked && c.start<=now);
  const records = data.valdemarCaseProgress?.[editorial?'editorial':'paid'] || {};
  const completed = [], availableCases = [], seasons = [];
  let previousReady = true, nextPurchase = null;
  for(let number=1;number<=SEASON_NAMES.length;number++){
    const base = (number-1)*12;
    const ids = Array.from({length:12},(_,i)=>base+i+1);
    const finished = ids.filter(id=>records[id]?.choice);
    const cycles = paid.filter(c=>Math.ceil(c.number/3)===number);
    const paidBlocks = cycles.map(c=>c.number-(number-1)*3);
    const finishAccess = !editorial && !active && previousReady && cycles.length===3 && cycles.every(c=>c.end<=now);
    const available = editorial ? ids : previousReady && (active || finishAccess)
      ? ids.filter(id=>paidBlocks.includes(Math.ceil((id-base)/CASES_PER_BLOCK))) : [];
    if(!editorial && !active && !purchaseHeld && previousReady && !nextPurchase && paidBlocks.length<3){
      const blocks = [1,2,3].filter(n=>!paidBlocks.includes(n));
      nextPurchase = {number,blocks,remainingCycles:blocks.length};
    }
    seasons.push({number,previousCompleted:number===1?12:seasons.at(-1).completed,previousReady,
      completed:finished.length,paidBlocks,availableCases:available,finishAccess,
      seal:{earned:finished.map(id=>id-base),complete:finished.length===12}});
    availableCases.push(...available);
    completed.push(...finished);
    previousReady = previousReady && finished.length===12;
  }
  return {availableCases,completed,seasons,nextPurchase,billingPlan:data.billingPlan||'season'};
}

// Called in the same locked member transaction as the verified Stripe update.
// The stable subscription ID survives renewals, retries and webhook replays.
export function creditValdemarWelcome(data, now = Date.now()) {
  const subscription = currentPaidSubscription(data, now);
  if (!subscription) return false;
  const wallet = walletRecord(data, false);
  let changed=false;
  if (!wallet.welcomes.includes(subscription)) {
    addEntry(wallet,'welcome',subscription,1,null,now,welcomeSeason(data.cycles,subscription));
    wallet.welcomes.push(subscription);
    changed=true;
  }
  for(const cycle of data.cycles||[]){
    if(cycle.plan==='four-boards-v1' && cycle.renewal && cycle.id && !cycle.revoked && cycle.start<=now &&
        !wallet.ignoredRenewals?.includes(renewalPeriod(cycle))) {
      changed=addEntry(wallet,'renewal',renewalPeriod(cycle),1,null,cycle.start,cycleSeason(cycle))||changed;
    }
  }
  return changed;
}

function snapshot(wallet,season=1) {
  const gift = Math.max(0,wallet.welcomes.length-(wallet.clearedWelcomes||0));
  const entries=ledger(wallet);
  const balances=keyBalances(entries);
  return {
    gift,
    season,balances,balance:balances[season-1],
    won: [...wallet.won],
    opened: [...wallet.opened],
    second: [...wallet.second],
    solution:[...(wallet.solution||[])],
    legacyEnvelopes:[...wallet.legacyEnvelopes],
    history:entries.map(({kind,id,caseId,amount,at,title,season,legacyFunding})=>{
      const entry={kind,caseId,amount,at,season};
      if(legacyFunding)entry.legacyFunding=[...legacyFunding];
      if(kind==='mansionArcade')title=mansionArcadeCatalog.find(game=>game.id===id)?.title;
      if(['challenge','calendarChallenge','mansionArcade'].includes(kind) && title)entry.activity=title;
      if(kind==='seasonArcade' && typeof id==='string' && id.startsWith(caseId+'/'))entry.station=id.slice(String(caseId).length+1);
      return entry;
    })
  };
}

// Caller supplies the authenticated owner and server-verified editorial role,
// checks access, and verifies the challenge before allowing "reward".
// getMemberData SELECTs FOR UPDATE and saveMemberData uses the same connection.
export async function valdemarWallet(store, ownerUid, { editorial = false, seasonAccess, summaryOnly = false, pair, checkPrice=false, quotedCost }, op = 'read', caseId) {
  if (!['read', 'reward', 'open', 'second','solution'].includes(op) ||
      (op !== 'read' && (!Number.isInteger(caseId) || caseId < 1 || caseId > WORLD_CASE_COUNT))) {
    throw new ApiError(400, 'Elige una acción y una historia de la temporada.');
  }
  const data = await store.getMemberData(ownerUid);
  const now = Date.now();
  const scope = editorial ? 'editorial' : 'paid';
  const priorWallet=data.valdemarSeasonOne?.[scope];
  let changed = Boolean(priorWallet && priorWallet.keyringVersion!==1);
  if (!editorial) {
    const access = seasonAccess || worldSeasonAccess(data,{now});
    const active = currentPaidSubscription(data, now);
    if (!active && !access.availableCases.length && !(summaryOnly && op==='read')) {
      throw new ApiError(402, 'Necesitas una suscripción activa para usar el llavero.', 'SUBSCRIPTION_REQUIRED');
    }
    if (op !== 'read' && !access.availableCases.includes(caseId)) {
      throw new ApiError(409, 'Esta historia se abrirá con su bloque mensual.', 'CASE_NOT_RELEASED');
    }
    changed = creditValdemarWelcome(data, now) || changed;
  }
  const wallet = walletRecord(data, editorial);
  const season=caseSeason(caseId);
  changed=settleEndingRewards(data,scope)||changed;
  const alreadyStarted = op !== 'read' && hasCaseActivity(data,scope,caseId);
  ledger(wallet);
  if (editorial && !wallet.welcomes.length) {
    addEntry(wallet,'welcome','editorial',1);
    wallet.welcomes.push('editorial');
    changed = true;
  }
  if (op === 'reward' && !wallet.won.includes(caseId)) {
    addEntry(wallet,'reward',caseId,parallelPrize(caseId),caseId);
    wallet.won.push(caseId);
    recordCaseActivity(data,scope,caseId,alreadyStarted,'reward',now);
    changed = true;
  }
  if (Object.hasOwn(hintFields,op) && !pair?.progress?.sharedHints?.includes(op)) {
    const purchased=wallet[hintFields[op]] ||= [];
    if (!purchased.includes(caseId)) {
      const price=op==='second' && wallet.legacyEnvelopes.includes(caseId) ? 0 : hintFees[op];
      if (keyBalances(wallet.entries)[season-1] < price)throw new ApiError(409,'Te faltan llaves de '+SEASON_NAMES[season-1]+' para esta pista.','NOT_ENOUGH_KEYS');
      if(checkPrice && price && price!==quotedCost)throw new ApiError(409,'Actualiza la página para consultar el precio actual de esta pista.','HINT_PRICE_CHANGED');
      addEntry(wallet,op,caseId,price ? -price : 0,caseId);
      purchased.push(caseId);
      recordCaseActivity(data,scope,caseId,alreadyStarted,op,now);
      changed=true;
    }
    if(pair) {
      (pair.progress.sharedHints ||= []).push(op);
      await store.savePartner(pair);
    }
  }
  if (changed) await store.saveMemberData(ownerUid, data);
  return snapshot(wallet,season);
}

// Only retry known rolled-back lock failures. A lost connection during COMMIT
// is ambiguous and the caller can replay the same idempotent user action.
export async function withValdemarTransaction(withStore, operation) {
  for (let attempt = 0; ; attempt++) {
    try { return await withStore(operation); }
    catch (error) {
      const retryable = error.code === 'ER_LOCK_DEADLOCK' || error.code === 'ER_LOCK_WAIT_TIMEOUT';
      if (!retryable || attempt >= 2) throw error;
      await new Promise(resolve => setTimeout(resolve, 15 * (attempt + 1)));
    }
  }
}
