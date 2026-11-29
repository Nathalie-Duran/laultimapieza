import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,view,move} from '../ada-parte.mjs';

const steps = [
  {folio:'papeles',pieza:'calco',marca:'desvio',testigo:'aforo',lectura:'dos-resguardos'},
  {folio:'socorro',pieza:'lista',marca:'orientar',testigo:'vale',lectura:'dos-preparativos'},
  {folio:'senales',pieza:'tira',marca:'ventana',testigo:'postigo',lectura:'orden-parcial'}
];
const post = (state,role,action,value)=>move(state,role,{action,value});

test('cada folio exige la cita de A y el dictamen de B, conserva ambas mesas al reanudar y firma una vez',()=>{
  let state = initial();
  assert.equal(view(state,'A').ledger.length,0);
  for(const [i,entry] of steps.entries()){
    const before = structuredClone(state);
    assert.equal(post(state,'B','dictaminar',entry).changed,false);
    assert.equal(post(state,'B','citar',entry).changed,false);
    assert.deepEqual(state,before);
    assert.equal(post(state,'A','citar',entry).changed,true);
    state = JSON.parse(JSON.stringify(state));
    assert.equal(view(state,'A').citedPiece,entry.pieza);
    assert.equal(view(state,'A').phase,'review');
    assert.equal(view(state,'B').citedPiece,undefined);
    const signed = structuredClone(state);
    assert.equal(post(state,'A','citar',entry).changed,false);
    assert.equal(post(state,'A','dictaminar',entry).changed,false);
    assert.deepEqual(state,signed);
    const result = post(state,'B','dictaminar',entry);
    assert.equal(result.changed,true);
    assert.equal(result.solved,i === 2 ? true : undefined);
    state = JSON.parse(JSON.stringify(state));
    assert.equal(view(state,'A').ledger.length,i+1);
    assert.deepEqual(view(state,'A').ledger,view(state,'B').ledger);
    if(i < 2) assert.equal(view(state,'B').phase,'cite');
    else assert.equal(result.message,view(state,'A').finding);
  }
  const completed = structuredClone(state);
  assert.equal(view(state,'B').phase,'solved');
  assert.equal(post(state,'B','dictaminar',steps[2]).changed,false);
  assert.deepEqual(completed,state);
});

test('por folio hay un solo cotejo válido por casa; una deducción incorrecta deja el folio recuperable',()=>{
  const state = initial();
  for(const entry of steps){
    for(const role of ['A','B']){
      const info = view(state,role), isA = role === 'A';
      let valid = 0, ruledOut = 0;
      for(const source of info.sources){
        for(const option of info.options){
          const attempt = structuredClone(state);
          const payload = {folio:entry.folio,...(isA ? {pieza:source.id,marca:option.id} : {testigo:source.id,lectura:option.id})};
          const result = post(attempt,role,isA ? 'citar' : 'dictaminar',payload);
          if(result.changed) valid++;
          else {
            assert.equal(result.judged,true);
            assert.deepEqual(attempt,state);
            ruledOut++;
          }
        }
      }
      assert.equal(valid,1);
      assert.equal(ruledOut,8);
      assert.equal(post(state,role,isA ? 'citar' : 'dictaminar',entry).changed,true);
    }
  }
});

test('el registro y los testigos son privados, con los seis documentos representados al cerrar el parte',()=>{
  const state = initial(), a = view(state,'A'), b = view(state,'B');
  assert.deepEqual(a.sources.map(item=>item.id).sort(),['calco','lista','tira']);
  assert.deepEqual(b.sources.map(item=>item.id).sort(),['aforo','postigo','vale']);
  assert.equal(a.request,undefined);
  assert.match(b.request,/sobres del semillero/);
  assert.doesNotMatch(JSON.stringify(a),/la inspección los dejó cerrados/i);
  assert.doesNotMatch(JSON.stringify(b),/primero el golpe, después el cristal/);
  assert.equal(a.finding,undefined);
  assert.equal(b.finding,undefined);
  for(const entry of steps){
    post(state,'A','citar',entry);
    post(state,'B','dictaminar',entry);
  }
  const notes = view(state,'A').ledger.map(item=>item.text);
  assert.match(notes[0],/campana de cristal.*desagüe.*sobres/);
  assert.match(notes[1],/atril.*lente.*faro/);
  assert.match(notes[2],/golpe antes que el cristal.*espejo.*ventana/);
});

test('las revisiones de un folio anterior y los controles ajenos no cambian el parte',()=>{
  const state = initial();
  post(state,'A','citar',steps[0]);
  post(state,'B','dictaminar',steps[0]);
  const before = structuredClone(state);
  assert.equal(view(state,'solo'),null);
  for(const [role,action,value] of [
    ['A','citar',steps[0]],['B','dictaminar',steps[0]],['solo','citar',steps[1]],
    ['A','inventar',steps[1]],['A','citar',null],['A','citar',{}],['A','citar',[]],
    ['A','citar',{...steps[1],pieza:'desconocida'}],['A','citar',{...steps[1],marca:'desconocida'}]
  ]) assert.equal(post(state,role,action,value).changed,false);
  assert.deepEqual(state,before);
  const a = view(state,'A');
  a.sources[0].text = 'Otra historia';
  a.options[0].label = 'Otra pregunta';
  assert.notEqual(view(state,'A').sources[0].text,'Otra historia');
  assert.notEqual(view(state,'A').options[0].label,'Otra pregunta');
});
