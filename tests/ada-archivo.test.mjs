import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,view,move} from '../ada-archivo.mjs';

const apply=(s,role,action,value)=>move(s,role,{action,value});
const decode=(v,cipher)=>Array.from(cipher,c=>c===' '?' ':v.inner[(v.outer.indexOf(c)-v.turn+26)%26]).join('');

test('el disco permite deducir las dos lecturas con las pruebas de ambas casas',()=>{
  const s=initial();
  assert.equal(view(s,'B').rubbing,undefined);
  assert.equal(view(s,'A').packets,undefined);
  assert.equal(new Set(view(s,'A').inner).size,26);
  assert.equal(apply(s,'B','examinar','pliego').changed,true);
  const {rubbing}=view(s,'B'),desk=view(s,'A');
  const punch=desk.punches.find(p=>rubbing.motif.endsWith(p.name.slice(3)));
  const turn=(desk.outer.indexOf(rubbing.index)-desk.inner.indexOf(punch.letter)+26)%26;
  assert.equal(apply(s,'A','girar',turn).changed,true);
  assert.equal(apply(s,'A','fijar').changed,true);
  const first=decode(view(s,'A'),rubbing.cipher);
  assert.equal(first,'LINO AZUL');
  assert.equal(apply(s,'A','anotar','  '+first.toLowerCase()+'   ').changed,true);
  assert.equal(view(s,'A').recorded,first);
  assert.equal(view(s,'B').recorded,undefined);
  assert.equal(view(s,'B').inner,undefined);
  assert.equal(view(s,'A').slip,undefined);
  const packet=view(s,'B').packets.find(p=>p.description.includes('del lino')&&p.description.includes('azul'));
  assert.ok(packet);
  assert.equal(apply(s,'B','abrir',packet.id).changed,true);
  const resumed=JSON.parse(JSON.stringify(s));
  const place=decode(view(resumed,'A'),view(resumed,'B').slip.cipher);
  assert.equal(place,'ATRIL');
  assert.equal(apply(resumed,'A','recuperar',place).solved,true);
  for(const role of ['A','B'])assert.match(view(resumed,role).ending,/ala norte/);
  assert.equal(apply(resumed,'A','recuperar',place).solved,undefined);
});
test('sincroniza los papeles, rechaza los adelantos y permite rectificar antes de gastar un sobre',()=>{
  const s=initial();
  const denied=(role,action,value)=>{
    const backup=structuredClone(s),res=apply(s,role,action,value);
    assert.equal(res.changed,false);assert.deepEqual(backup,s);return res;
  };
  for(const role of [null,'solo','C'])assert.deepEqual(view(s,role),{});
  denied('A','examinar','pliego');denied('B','girar',6);
  denied('A','girar',1.2);denied('A','girar',26);denied('A','girar','6');
  denied('A','fijar');denied('A','recuperar','ATRIL');denied('B','abrir','sobre-cerco');
  apply(s,'B','examinar','pliego');
  assert.equal(denied('A','fijar').judged,true);
  apply(s,'A','girar',6);apply(s,'A','fijar');
  denied('A','girar',7);assert.equal(denied('A','anotar','papel azul').judged,true);
  apply(s,'A','anotar','LINO AZUL');
  assert.equal(denied('B','abrir','sobre-onda').judged,true);
  denied('A','recuperar','ATRIL');
  apply(s,'B','abrir','sobre-cerco');
  denied('B','recuperar','ATRIL');assert.equal(denied('A','recuperar','ATRIO').judged,true);
});
