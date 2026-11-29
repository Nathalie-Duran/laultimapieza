import test from 'node:test';
import assert from 'node:assert/strict';
import {valdemarRequest} from '../valdemar-api.mjs';
import {adjudicateInventory} from '../inventory-trial-scores.mjs';

function edition(id){
  const materials=[['a','A'],['b','B'],['c','AB'],['d','AB']].map(([id,role])=>({id,role,label:id,kind:'text',body:'Nota de campo '+id}));
  const stage={title:'Una mesa',place:'Archivo',task:'Cruza las fichas',mode:'single',materials,
    options:[{id:'ok',label:'Cerrar'}],answer:['ok'],retry:'Revisa',success:'Hecho',
    fieldLink:{items:['c','d'],finding:'Coinciden',objective:'Cotejar las etiquetas'}};
  const hotel={objects:[{id:'ficha'},{id:'sobre'}],witnesses:[{id:'guarda',object:'ficha'}]};
  return {id,title:'Archivo de guardia',hour:{stages:[stage],...(id===2?{hotel}:{})},
    evidenceCards:[],roles:['A','B'],choices:[],hints:[],hypotheses:[],side:{materials:[],options:[],answer:[]}};
}
function harness(id){
  let saved={};
  const story=edition(id);
  const withStore=async action=>{
    let tx=structuredClone(saved);
    const result=await action({getMemberData:async()=>structuredClone(tx),saveMemberData:async(_,value)=>{tx=structuredClone(value);}});
    saved=tx;
    return result;
  };
  const ask=(action,input)=>valdemarRequest({path:'/api/valdemar/cases/'+id+(action?'/'+action:''),
    method:action?'POST':'GET',input,uid:'persona',editorial:true,withStore,loadRelease:async()=>({stories:[story],nuevos:[story],samples:[]})});
  return {ask,inventory:(operation,rest={})=>ask('inventory',{index:0,operation,...rest})};
}
test('el expediente distingue el instrumento, la nota de campo y la misión de archivo, incluidas las respuestas en orden inverso',async()=>{
  const {inventory,ask}=harness(1);
  let room=(await inventory('visit')).inventory.rooms[0];
  for(const score of [room.instrumentScore,room.fieldNote.score,room.assignment.score])assert.equal(score.available,10);
  await assert.rejects(inventory('instrument',{answer:''}),e=>e.status===422&&!e.trialScore);
  await assert.rejects(inventory('instrument',{answer:'1111'}),e=>e.trialScore?.available===8);
  await assert.rejects(inventory('instrument',{answer:' 1111 '}),e=>e.trialScore?.changed===false);
  assert.equal((await inventory('instrument',{answer:'0734'})).trialScore.awarded,8);
  for(const item of ['a','b','c','d'])assert.equal((await inventory('collect',{item})).trialScore,undefined);
  assert.equal((await inventory('combine',{items:['a','c'],trial:'assignment'})).trialScore.available,8);
  assert.equal((await inventory('combine',{items:['c','a'],trial:'assignment'})).trialScore.changed,false);
  room=(await inventory('combine',{items:['c','d'],trial:'assignment'})).inventory.rooms[0];
  assert.equal(room.fieldNote.score.awarded,10);
  assert.equal(room.assignment.score.available,8);
  room=(await inventory('combine',{items:['a','b'],trial:'field'})).inventory.rooms[0];
  assert.equal(room.assignment.score.awarded,8);
  const reopened=(await ask()).hour.inventory.rooms[0];
  assert.equal(reopened.assignment.score.awarded,8);
  assert.equal(reopened.instrumentScore.awarded,8);
});

test('el testigo y la mesa del hotel descuentan solo entregas completas y sus aciertos parciales no regalan la etapa',async()=>{
  const {inventory}=harness(2);
  await assert.rejects(inventory('hotel-testimony',{object:'sobre',witness:'guarda'}),e=>e.status===409&&!e.trialScore);
  for(const object of ['sobre','ficha'])await inventory('hotel-collect',{object});
  await assert.rejects(inventory('hotel-testimony',{object:'sobre',witness:'guarda'}),e=>e.trialScore?.available===8);
  const receipt=await inventory('hotel-testimony',{object:'ficha',witness:'guarda'});
  assert.equal(receipt.inventory.witnessScores.guarda.awarded,8);
  await assert.rejects(inventory('hotel-archive',{desk:'A',order:[0,1]}),e=>!e.trialScore);
  await assert.rejects(inventory('hotel-archive',{desk:'A',order:[0,1,2,3]}),e=>e.trialScore?.key==='hour/1'&&e.trialScore.available===8);
  await assert.rejects(inventory('hotel-archive',{desk:'A',order:['0','1','2','3']}),e=>e.trialScore?.changed===false);
  assert.equal((await inventory('hotel-archive',{desk:'A',order:[2,1,3,0]})).trialScore,undefined);
  await assert.rejects(inventory('hotel-operate',{desk:'A',positions:[0,0,0]}),e=>e.trialScore?.available===6);
  assert.equal((await inventory('hotel-operate',{desk:'A',positions:[2,0,1]})).trialScore,undefined);
});

test('con dos carpetas, completar más tarde la aportación de B otorga el encargo a ambos una sola vez',async()=>{
  const story=edition(2),record={},members={a:{},b:{}},pair={ownerId:'a',guestId:'b',ownerScope:'paid',guestScope:'paid'};
  const store={getMemberData:async uid=>members[uid],saveMemberData:async(uid,data)=>{members[uid]=data;}};
  const play=(uid,operation,extra={})=>adjudicateInventory({story,record,store,uid,data:members[uid],scope:'paid',pair,
    role:uid.toUpperCase(),input:{operation,index:0,...extra},save:async()=>{}});
  await play('a','visit');
  await play('a','collect',{item:'a'});
  record.inventory[0].items.push('b'); // Already held, but still lacks B's individual contribution.
  const pending=await play('a','combine',{trial:'assignment',items:['a','b']});
  assert.equal(pending.trialScore,undefined);
  assert.equal(pending.inventory.rooms[0].assignment.score.available,10);
  const complete=await play('b','collect',{item:'b'});
  assert.equal(complete.trialScore.awarded,10);
  for(const data of Object.values(members))assert.equal(data.trialScores.paid[2]['inventory/assignment'].awarded,10);
  assert.equal((await play('b','collect',{item:'b'})).trialScore,undefined);
});
