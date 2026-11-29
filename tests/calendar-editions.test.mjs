import test from 'node:test';
import assert from 'node:assert/strict';
import {calendarEditions} from '../calendar-challenges.mjs';
import {playPublished} from '../published-challenges.mjs';
import {worldSeasonAccess} from '../valdemar-wallet.mjs';

const at=(value)=>Date.parse(value);
const schedule=(date,kind)=>calendarEditions(at(date)).find(item=>item.schedule.kind===kind);
test('el mes personal refleja las respuestas de una sola cuenta, el vencimiento y las llaves en su fecha real',async()=>{
  const members=new Map();
  let cases=[1];
  const store={getMemberData:async uid=>structuredClone(members.get(uid)||{}),saveMemberData:async(uid,value)=>members.set(uid,structuredClone(value))};
  const billing={membership:async()=>({seasonAccess:{availableCases:cases}})};
  const now=at('2026-12-23T23:01Z');
  const call=(uid,extra)=>playPublished(store,{uid,billing,calendar:true,now,...extra});
  const month=async(uid='A',extra={})=>call(uid,{month:'current',...extra});
  const first=await month(),day=first.days[23];
  assert.deepEqual([first.month,first.today,first.days.length],['2026-12','2026-12-24',31]);
  assert.equal(day.daily.state,'available');
  assert.equal(day.daily.rewardSeason,1);
  assert.equal(day.weekly.rewardSeason,1);
  assert.equal(day.event.rewardSeason,1);
  assert.equal(first.days[22].daily.state,'closed');
  assert.equal(first.days[24].daily.state,'upcoming');
  assert.equal(day.event.id,first.days[24].event.id);
  assert.equal(first.days[25].event,null);
  assert.doesNotMatch(JSON.stringify(first),/"options"|"answer"|"explanation"|"prompt"/);
  const personal=await call('A',{}), weekly=calendarEditions(now,'A')[1];
  assert.notDeepEqual(personal.items,(await call('B',{})).items);
  assert.deepEqual((await call('A',{})).items,personal.items);
  const steps=[weekly,...weekly.steps], answer=(index,option)=>({id:weekly.id,revision:weekly.revision,index,option});
  await call('A',{input:answer(0,(steps[0].answer+1)%steps[0].options.length)});
  assert.equal((await month()).days[23].weekly.state,'started');
  assert.equal((await month('B')).days[23].weekly.state,'available');
  for(const [index,stage] of steps.entries())await call('A',{input:answer(index,stage.answer)});
  assert.equal((await call('A',{input:answer(2,steps[2].answer)})).next.trialPoints,28);
  assert.equal((await call('A',{})).items.find(card=>card.id===weekly.id).trialPoints,28);
  cases=[];
  const history=await month('A',{month:'2026-12',now:at('2027-01-13T12:00Z')});
  const result=history.days[20].weekly;
  assert.equal(result.state,'completed');
  assert.equal(result.trialPoints,28);
  assert.equal(result.score.solved,true);
  assert.equal(result.rewardSeason,1);
  assert.deepEqual([result.completedOn,result.startedOn,result.completed,result.earned,result.playable],['2026-12-24','2026-12-24',3,2,false]);
  assert.equal(history.days[23].daily.state,'locked');
  assert.equal(members.get('A').valdemarSeasonOne.paid.entries.length,1);
  for(const invalid of ['2026-00','2026-13','x','9999-12','2026-1']){
    await assert.rejects(month('A',{month:invalid}),{status:400});
  }
  const leap=await month('A',{month:'2028-02'});
  assert.equal(leap.days.at(-1).date,'2028-02-29');
});

test('una edición ya empezada conserva sus pistas antiguas, su revisión y el mismo recibo',async()=>{
  const now=at('2026-11-29T18:00Z'),old=calendarEditions(now)[1],key='calendar/'+old.id;
  let data={editorialMiniProgress:{paid:{[key]:{completed:[],stageVisits:{},solved:false}}}};
  const store={getMemberData:async()=>structuredClone(data),saveMemberData:async(_id,value)=>{data=value;}};
  const call=extra=>playPublished(store,{uid:'antigua',billing:{membership:async()=>({seasonAccess:{availableCases:[1]}})},calendar:true,now,...extra});
  const [fresh,existing]=(await call({})).items;
  assert.equal(fresh.revision,2);
  assert.equal(existing.revision,1);
  assert.equal(existing.prompt,old.prompt);
  for(const [index,stage] of [old,...old.steps].entries()){
    await call({input:{id:old.id,revision:1,index,option:stage.answer}});
  }
  assert.equal(data.editorialMiniProgress.paid[key].calendarVersion,1);
  assert.equal(data.valdemarSeasonOne.paid.entries.length,1);
  const slot=(await call({month:'2026-11'})).days[28].weekly;
  assert.equal(slot.state,'completed');
  assert.equal(slot.startedOn,null);
});
test('el calendario exige acceso a la primera aventura y reconoce los accesos conservados',async()=>{
  const now=at('2026-11-28T12:00Z'),day=86400000;
  let data={active:false,cycles:[0,1,2].map(i=>({
    id:'cuota-'+i,subscription:'historica',start:now-(4-i)*30*day,end:now-(3-i)*30*day
  }))};
  let access=worldSeasonAccess(data,{now});
  assert.equal(access.seasons[0].finishAccess,true);
  const store={getMemberData:async()=>structuredClone(data),saveMemberData:async(_,record)=>{data=record;}};
  const billing={membership:async()=>({seasonAccess:access})};
  const play=input=>playPublished(store,{uid:'cuenta',billing,calendar:true,now,input});
  const [daily]=calendarEditions(now,'cuenta');
  const answer={id:daily.id,revision:daily.revision,index:0,option:daily.answer};
  assert.equal((await play()).items.find(item=>item.id===daily.id).rewardSeason,1);
  assert.equal((await play(answer)).correct,true);
  for(const nextCase of [13,25,37]){
    access={availableCases:[1,nextCase]};
    assert.equal((await play()).items.find(item=>item.id===daily.id).solved,true);
    await play(answer);
  }
  assert.equal(data.valdemarSeasonOne.paid.entries.length,1);
  assert.equal(data.valdemarSeasonOne.paid.entries[0].caseId,1);
  access={availableCases:[13,25,37]};
  assert.deepEqual((await play()).items,[]);
  await assert.rejects(play(answer),{status:404});
});
test('el título semanal permite buscar la valija sin revelar la sala de destino',()=>{
  const destinations=new Set();
  for(let week=0;week<53;week++){
    const atNoon=at('2026-01-05T12:00Z')+week*7*86400000;
    const weekly=calendarEditions(atNoon).find(item=>item.schedule.kind==='weekly');
    const room=weekly.options[weekly.answer].replace(/^Sala /,'');
    destinations.add(room);
    assert.equal(weekly.title.includes(room),false);
  }
  assert.equal(destinations.size,4);
});
test('las ediciones diarias, semanales y estacionales siguen el calendario de Madrid',()=>{
  assert.equal(schedule('2026-10-30T22:59Z','event'),undefined);
  assert.equal(schedule('2026-10-30T23:00Z','event').schedule.startsOn,'2026-10-31');
  assert.equal(schedule('2026-10-31T23:00Z','event'),undefined);
  assert.equal(schedule('2026-12-23T22:59Z','event'),undefined);
  const christmas=schedule('2026-12-23T23:00Z','event');
  assert.equal(christmas.id,schedule('2026-12-25T22:59Z','event').id);
  assert.equal(christmas.schedule.endsOn,'2026-12-25');
  assert.equal(schedule('2026-12-25T23:00Z','event'),undefined);
  assert.notEqual(christmas.id,schedule('2027-12-24T12:00Z','event').id);
  const a='2026-03-29T21:59Z',b='2026-03-29T22:00Z';
  for(const kind of ['daily','weekly'])assert.notEqual(schedule(a,kind).id,schedule(b,kind).id);
  assert.equal(schedule(b,'weekly').schedule.startsOn,'2026-03-30');
});

test('el calendario entrega el objetivo y dos pruebas consultables de cada paso sin revelar la respuesta',async()=>{
  const seen=new Set();
  for(const date of ['2026-10-28','2026-10-29','2026-10-30','2026-10-31','2026-12-24']){
    const now=at(date+'T12:00Z');
    const store={getMemberData:async()=>({})};
    const billing={membership:async()=>({seasonAccess:{availableCases:[1]}})};
    const visible=await playPublished(store,{uid:'lector',billing,calendar:true,now});
    for(const row of calendarEditions(now,'lector')){
      seen.add(row.title);
      const projection=visible.items.find(item=>item.id===row.id);
      assert.deepEqual(projection.materials,row.materials);
      for(const stage of [row,...row.steps]){
        assert.match(stage.objective,/^¿.+\?$/);
        assert.equal(stage.materials.length,2);
        for(const material of stage.materials){
          assert.deepEqual(Object.keys(material).sort(),['label','photo','text']);
          assert.ok(material.label&&material.text);
          assert.match(material.photo,/^\/[a-z0-9-]+\.webp$/);
        }
      }
    }
  }
  assert.equal(seen.size,7);
});

test('el calendario admite pausas, verifica cada prueba, premia una vez y conserva las llaves al caducar',async()=>{
  const now=at('2026-10-31T12:00Z');
  let data={};
  const store={getMemberData:async()=>structuredClone(data),saveMemberData:async(_uid,next)=>{data=next;}};
  const billing={membership:async()=>({seasonAccess:{availableCases:[1,2,3,4]}})};
  const play=(input,when=now,editorial=false)=>playPublished(store,{uid:'persona',billing,editorial,calendar:true,now:when,input});
  const list=await play();
  assert.deepEqual(list.items.map(i=>i.prize),[1,2,2]);
  assert.ok(list.items.every(i=>!('answer' in i)&&!('steps' in i)&&!('explanation' in i)));
  for(const privateRow of calendarEditions(now,'persona')){
    const post=(index,option)=>({id:privateRow.id,revision:privateRow.revision,index,option});
    const stages=[privateRow,...privateRow.steps];
    if(stages.length>1)await assert.rejects(play(post(1,0)),{status:409});
    for(const [i,stage] of stages.entries()){
      assert.equal((await play(post(i,(stage.answer+1)%stage.options.length))).correct,false);
      assert.equal((await play(post(i,stage.answer))).correct,true);
      assert.equal((await play()).items.find(item=>item.id===privateRow.id).index,Math.min(i+1,stages.length-1));
    }
    await play(post(stages.length-1,stages.at(-1).answer));
  }
  assert.equal(data.valdemarSeasonOne.paid.entries.reduce((sum,e)=>sum+e.amount,0),5);
  assert.ok((await play()).items.every(i=>i.solved));
  assert.ok((await play(undefined,now,true)).items.every(i=>!i.solved));
  const old=list.items[0],later=at('2027-02-16T12:00Z');
  await assert.rejects(play({id:old.id,revision:1,index:0,option:0},later),{status:404});
  const saved=structuredClone(data);
  assert.ok((await play(undefined,later)).items.every(i=>!i.solved));
  assert.deepEqual(data,saved);
  const blocked=await playPublished(store,{uid:'sinpase',billing:{membership:async()=>({seasonAccess:{availableCases:[]}})},calendar:true,now});
  assert.deepEqual(blocked.items,[]);
});

