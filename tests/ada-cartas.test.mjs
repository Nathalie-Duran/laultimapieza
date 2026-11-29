import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,view,move} from '../ada-cartas.mjs';

const pairs = [['ribera','trenza'],['atrio','puente'],['huerta','isla']];
for(const [i,order] of [pairs, [...pairs].reverse()].entries()){
  test('la prensa preserva los emparejamientos y cada casa registra el dato de su compañero · orden ' + i,()=>{
    let state = initial();
    const play = (role,action,value)=>move(state,role,{action,value});
    assert.equal(view(state,'A').phase,'press');
    assert.equal(view(state,'B').entries.length,0);
    assert.equal(play('B','unir','trenza').changed,false);
    assert.equal(play('A','anotar','campana').changed,false);
    for(const [first,last] of order){
      assert.equal(play('A','tender',first).changed,true);
      const pending = structuredClone(state);
      assert.equal(play('A','tender',first).changed,false);
      assert.equal(play('A','unir',last).changed,false);
      assert.deepEqual(state,pending);
      assert.equal(play('B','unir',last).changed,true);
      const beginning = view(state,'A').scraps.find(item=>item.id === first);
      const ending = view(state,'B').scraps.find(item=>item.id === last);
      assert.ok(beginning.reading);
      assert.ok(ending.reading);
      assert.equal(ending.leftLabel,beginning.label);
      assert.deepEqual(beginning.profile,ending.profile.map(n=>-n));
      state = JSON.parse(JSON.stringify(state));
      assert.equal(play('A','tender',first).changed,false);
    }
    const fronts = view(state,'A'), backs = view(state,'B');
    assert.equal(fronts.phase,'index');
    assert.equal(fronts.scraps.some(item=>item.reading.includes('la fotografía')),false);
    assert.equal(backs.scraps.some(item=>item.reading.includes('el segundo trueno')),false);
    assert.equal(fronts.scraps.some(item=>item.tail),false);
    const before = structuredClone(state);
    assert.equal(play('A','anotar','libro').judged,true);
    assert.equal(play('B','anotar','lluvia').judged,true);
    assert.deepEqual(state,before);
    const notes = i ? [['B','patio'],['A','campana']] : [['A','campana'],['B','patio']];
    assert.equal(play(notes[0][0],'anotar',notes[0][1]).solved,undefined);
    assert.equal(play(notes[0][0],'anotar',notes[0][1]).changed,false);
    state = JSON.parse(JSON.stringify(state));
    const end = play(notes[1][0],'anotar',notes[1][1]);
    assert.equal(end.solved,true);
    assert.equal(view(state,'A').finding,end.message);
    assert.equal(play('B','anotar','patio').solved,undefined);
  });
}

test('una junta equivocada o un mando ajeno se pueden corregir sin perder el progreso',()=>{
  const state = initial();
  const play = (role,action,value)=>move(state,role,{action,value});
  assert.equal(view(state,'otro'),null);
  assert.equal(play('B','tender','ribera').changed,false);
  assert.equal(play('otro','tender','ribera').changed,false);
  play('A','tender','ribera');
  const first = structuredClone(state);
  assert.equal(play('B','unir','isla').judged,true);
  assert.equal(play('B','unir',null).changed,false);
  assert.deepEqual(first,state);
  assert.equal(play('A','tender','huerta').changed,true);
  assert.equal(play('B','unir','isla').changed,true);
  assert.deepEqual(state.joined,['huerta']);
  assert.equal(view(state,'A').entries.length,0);
});
