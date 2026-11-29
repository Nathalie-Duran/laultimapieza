import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {competitiveSpecimen} from '../explorer-challenge-deck.mjs';

test('las 48 aventuras tienen dos pruebas de campo distintas, resolubles con su expediente y una foto contextual válida',async()=>{
  const clues=new Set(),targets=new Set();
  for(let id=1;id<=48;id++){
    const a=competitiveSpecimen(id,'A'),b=competitiveSpecimen(id,'B');
    assert.equal(a.location,b.location);
    assert.notEqual(a.prompt,b.prompt);
    assert.notEqual(a.names[0],b.names[0]);
    assert.notEqual(a.signs[0],b.signs[0]);
    for(const card of [a,b]){
      assert.ok(card.clue.length>=44);
      assert.ok(card.location&&card.category&&card.description);
      assert.deepEqual([card.names,card.signs].map(choices=>new Set(choices).size),[3,3]);
      assert.ok([...card.names,...card.signs].every(label=>typeof label==='string'&&label.trim()===label&&label));
      clues.add(card.clue);targets.add(card.names[0]);
      assert.match(card.imageAlt,/de contexto/);
    }
    const bytes=await readFile(new URL('../web'+a.image,import.meta.url));
    assert.equal(bytes.toString('ascii',0,4),'RIFF');
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
  }
  assert.equal(clues.size,96);
  assert.equal(targets.size,96);
});

test('el registro rechaza papeles y casos inexistentes y conserva las alternativas tras una mezcla local',()=>{
  for(const [id,role] of [[0,'A'],[49,'B'],[2.5,'A'],[1,'C'],[1,'toString']])assert.equal(competitiveSpecimen(id,role),null);
  competitiveSpecimen(1,'A').names.reverse();
  assert.equal(competitiveSpecimen(1,'A').names[0],'Pizarra');
  assert.equal(competitiveSpecimen(1,'B').names[0],'Separación en láminas');
});
