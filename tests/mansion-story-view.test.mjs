import assert from 'node:assert/strict';
import test from 'node:test';
import {createMansionRules,startMansion} from '../mansion-episode.mjs';
import {mansionFixture} from './mansion-fixture.mjs';

test('el diario reconstruye una partida anterior y revela cada consecuencia solo al resolverla',()=>{
  const edition=structuredClone(mansionFixture);
  edition.title='El secreto de los dos mundos';
  const game=createMansionRules(edition), record={};
  const start=game.inspectMansion(record,'solo');
  assert.deepEqual(start.journal.findings,[]);
  assert.match(start.journal.premise,/fotografía/i);
  assert.doesNotMatch(start.journal.premise+' '+start.journal.aim,/resonancia|reverso|primera pieza/i);
  assert.equal(start.journal.current.question,undefined);
  assert.equal(start.journal.closing,undefined);
  startMansion(record).current=11;
  for(const role of ['solo','A','B']){
    const journal=game.inspectMansion(record,role).journal;
    assert.equal(journal.findings.length,10);
    assert.match(journal.current.lead,/antena/i);
    assert.deepEqual(Object.keys(journal.current).sort(),['lead','question']);
  }
  assert.equal(game.applyMansion(record,'A',{op:'solve',stage:11,answers:{token:'wrong'}}).correct,false);
  assert.equal(game.inspectMansion(record).journal.findings.length,10);
  const solved=game.applyMansion(record,'A',{op:'solve',stage:11,answers:{token:'test-11'}});
  const next=game.inspectMansion(structuredClone(record),'B');
  assert.equal(next.journal.findings.length,11);
  assert.equal(next.journal.findings.at(-1).text,solved.message);
  assert.match(next.journal.current.lead,/cabina/i);
  record.mansion.current=15;record.mansion.completed=true;
  const end=game.inspectMansion(record);
  assert.equal(end.journal.findings.length,15);
  assert.equal(end.journal.current,null);
  assert.match(end.journal.closing,/fotografía/i);
  assert.equal(end.ending.text,edition.conclusion.text);
});
