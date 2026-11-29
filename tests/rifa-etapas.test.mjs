import assert from 'node:assert/strict';
import test from 'node:test';
import {rifaStory} from '../rifa-etapas.mjs';
import {readHour, evaluateHourStage} from '../valdemar-hour.mjs';
import {useInventory} from '../expedition.mjs';

// IDs de la edición archivada, sin sus audios ni el contenido del lanzamiento.
const esquema = [
  ['single',10,['mesa:A','neg:B','peon:B'],['lie','far','mol','laz','anc'],['far']],
  ['order',12,['onda:A','tiras:B','marca:A'],['pe','cl','to','ca','al','cam'],['al','ca','to','pe']],
  ['multi',14,['reglas:A','valores:B','variantes:A'],['l3','a3','l2','a2','a1','l1'],['l2','a1']],
  ['order',13,['papeletas:B','descanso:A','cora:B'],['b3','c1','a3','d3','a4','b2'],['a4','a3','b2','c1']],
  ['multi',11,['copias:A','editor:B'],['reg','voto','men','sob','clic','cam'],['reg','men','clic']]
];

function edicion() {
  const stages=esquema.map(([mode,minutes,docs,ids,answer]) => ({
    mode,minutes,answer,
    materials:docs.map(doc => {
      const [id,role]=doc.split(':');
      return {id,role,kind:'text',label:id,body:'Texto archivado'};
    }),
    options:ids.map(id => ({id,label:id}))
  }));
  return {id:11,hour:{stages},evidenceCards:[{title:'Cuaderno de Alba',role:1,body:'Clave original'}],hypotheses:[{id:'h1',label:'AULA'}]};
}

function* elecciones(ids, cantidad, ordenadas, inicio = 0, previas = []) {
  if (previas.length === cantidad) { yield previas; return; }
  for (let i=inicio; i<ids.length; i++) {
    if (!previas.includes(ids[i])) yield* elecciones(ids,cantidad,ordenadas,ordenadas ? 0 : i+1,[...previas,ids[i]]);
  }
}

test('la final conserva los registros de la edición previa y no adelanta la solución en la apertura',()=>{
  const original=edicion(),antes=structuredClone(original),historia=rifaStory(original);
  assert.deepEqual(original,antes);
  assert.deepEqual(rifaStory(historia),historia);
  assert.equal(rifaStory(null),null);
  const otra={...original,id:12};
  assert.equal(rifaStory(otra),otra);
  assert.equal(historia.hour.stages.reduce((s,e)=>s+e.minutes,0),60);
  assert.deepEqual(historia.hour.stages.map(e=>e.answer),original.hour.stages.map(e=>e.answer));
  assert.doesNotMatch(JSON.stringify([historia.intro,historia.evidenceCards,historia.hypotheses]),/AULA|azulejo, uva, liebre/i);
  assert.deepEqual(historia.evidenceCards.map(e=>[e.title,e.role]),[['Cuaderno de Alba',1]]);
  assert.doesNotMatch(historia.hour.stages[0].options.map(o=>o.label).join(' '),/\b[A-D][1-4]\b/);
  assert.doesNotMatch(historia.hour.stages[2].options.map(o=>o.label).join(' '),/faro|nube|torre|caballo|azulejo/i);
  assert.equal(readHour(historia,{hourStep:2}).current,2);
  assert.equal(readHour(historia,{choice:'a'}).stage,null);
});

test('las cinco mesas se pueden terminar y reanudar con una única deducción y contraste por etapa',()=>{
  const historia=rifaStory(edicion()),registro={};
  const contrastes=[['mesa','neg'],['tiras','marca'],undefined,['papeletas','descanso'],['copias','talon']];
  for (const [index,etapa] of historia.hour.stages.entries()) {
    const fuentes=contrastes[index];
    const intento=(choice,sources)=>evaluateHourStage(historia,{hourStep:index},{index,choice,sources});
    const ids=etapa.options.map(opcion=>opcion.id);
    const validas=[...elecciones(ids,etapa.answer.length,etapa.mode==='order')].filter(choice=>intento(choice,fuentes).correct);
    assert.equal(validas.length,1,etapa.title);
    if (etapa.mode==='multi') assert.deepEqual(new Set(validas[0]),new Set(etapa.answer));
    else assert.deepEqual(validas[0],etapa.answer);
    if (fuentes) {
      const docs=etapa.materials.map(doc=>doc.id);
      const pares=[...elecciones(docs,fuentes.length,false)].filter(par=>intento(etapa.answer,par).correct);
      assert.equal(pares.length,1);
      assert.deepEqual(new Set(pares[0]),new Set(fuentes));
      assert.equal(intento(etapa.answer,undefined).advanced,false);
    }
    const input={index,choice:etapa.answer,sources:fuentes};
    assert.equal(evaluateHourStage(historia,registro,input).advanced,true);
    assert.equal(evaluateHourStage(historia,registro,input).advanced,false);
    assert.equal(readHour(historia,registro).journal.length,index+1);
  }
});

test('cada papel puede aportar su objeto al estuche y leer solo su fuente; el solitario recibe ambas carpetas',()=>{
  const historia=rifaStory(edicion());
  const pares=[['mesa','neg'],['marca','tiras'],['variantes','valores'],['descanso','papeletas'],['copias','talon']];
  for (const [index,[a,b]] of pares.entries()) {
    const registro={hourStep:index};
    const ids=role=>readHour(historia,registro,role).stage.materials.map(doc=>doc.id);
    assert(ids('A').includes(a) && !ids('B').includes(a));
    assert(ids('B').includes(b) && !ids('A').includes(b));
    assert.deepEqual(new Set(ids(null)),new Set([...ids('A'),...ids('B')]));
    useInventory(historia,registro,'A',{operation:'visit',index});
    useInventory(historia,registro,'A',{operation:'collect',index,item:a});
    useInventory(historia,registro,'B',{operation:'collect',index,item:b});
    useInventory(historia,registro,'A',{operation:'combine',index,items:[a,b]});
    const room=readHour(historia,registro,'A').inventory.rooms[index];
    assert.equal(room.fieldNote.finding,historia.hour.stages[index].fieldLink.finding);
    assert.equal(room.items.find(item=>item.id===b).detail,undefined);
  }
});
