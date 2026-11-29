import assert from 'node:assert/strict';
import test from 'node:test';
import {useInventory} from '../expedition.mjs';
import {oficinaStory} from '../oficina-etapas.mjs';
import {evaluateHourStage,readHour,requireHourComplete} from '../valdemar-hour.mjs';

// Contrato de la edición anterior para verificar las partidas ya guardadas.
const mesas = [
  ['multi',10,['senal:A','pasajeros:B','matriz:A'],['qa','ba','qb','bc','to','qc'],['qb','bc']],
  ['order',13,['circuito:B','trafico:A','sello:B'],['dar','bar','tal','cor','vin','pue'],['cor','pue','dar','tal']],
  ['single',14,['oido:A','marcas:A','central:B'],['a','b','c','d','e'],['b']],
  ['order',12,['cortes:A','libreta:B','vecina:A'],['cal','sal','yes','nie','tiz'],['nie','tiz','cal']],
  ['multi',11,['pliego:B','acta:A','archivo:AB'],['mis','rut','son','pac','tor','bil'],['rut','son','tor']]
];
const fuentesPorPapel=[['senal','pasajeros'],['trafico','circuito'],['marcas','central'],['cortes','libreta'],['acta','pliego']];

function edicion() {
  const stages=mesas.map(([mode,minutes,docs,ids,answer],i)=>({
    mode,minutes,answer,title:'Mesa '+(i+1),
    options:ids.map(id=>({id,label:id})),
    materials:docs.map(doc=>{
      const [id,role]=doc.split(':');
      return {id,role,kind:'text',label:id,body:'Declaración de la edición'};
    })
  }));
  stages[2].corroboration={prompt:'Contrasta las fuentes',answer:['marcas','central']};
  stages[2].instrument={id:12,data:{marks:[35,275,575]}};
  return {
    id:12,hour:{stages},
    evidenceCards:['Cinta del paso','Tira de fotografías','Billetes de la línea','Parte del relojero'].map(title=>({title,body:'Pista adelantada'})),
    hypotheses:['h1','h2','h3'].map(id=>({id,label:id})),
    choices:[{id:'a'},{id:'b'}]
  };
}

function* elecciones(ids, cantidad, ordenadas, previas=[], inicio=0) {
  if (previas.length===cantidad) { yield previas; return; }
  for (let i=inicio; i<ids.length; i++) {
    if (!previas.includes(ids[i])) yield* elecciones(ids,cantidad,ordenadas,[...previas,ids[i]],ordenadas?0:i+1);
  }
}

test('la oficina conserva los sellos, el punto de reanudación y las dos decisiones de archivo',()=>{
  const original=edicion(),antes=structuredClone(original),historia=oficinaStory(original);
  assert.deepEqual(original,antes);
  assert.deepEqual(oficinaStory(historia),historia);
  const otro={...original,id:13};
  assert.equal(oficinaStory(otro),otro);
  assert.equal(oficinaStory(null),null);
  assert.deepEqual(historia.hour.stages.map(s=>s.answer),original.hour.stages.map(s=>s.answer));
  assert.deepEqual(historia.hypotheses.map(h=>h.id),['h1','h2','h3']);
  assert.deepEqual(historia.choices,original.choices);
  assert.equal(historia.hour.stages.reduce((s,e)=>s+e.minutes,0),60);
  assert.doesNotMatch(JSON.stringify([historia.intro,historia.evidenceCards]),/18:0[2369]|Pista adelantada|Puente de Barcas/);
  assert.equal(readHour(historia,{hourStep:3}).stage.title,'Mesa 4');
  assert.equal(readHour(historia,{choice:'b'}).stage,null);
  assert.throws(()=>requireHourComplete(historia,{hourStep:4}));
  assert.doesNotThrow(()=>requireHourComplete(historia,{choice:'a'}));
});

test('las cinco rectificaciones aceptan una sola deducción y un solo contraste; los reintentos mantienen el diario',()=>{
  const historia=oficinaStory(edicion()),partida={};
  for(const [index,stage] of historia.hour.stages.entries()) {
    const sources=fuentesPorPapel[index];
    const intento=(choice,sources)=>evaluateHourStage(historia,{hourStep:index},{index,choice,sources}).correct;
    const ids=stage.options.map(o=>o.id);
    const posibles=[...elecciones(ids,stage.answer.length,stage.mode==='order')];
    const aciertos=posibles.filter(choice=>intento(choice,sources));
    assert.equal(aciertos.length,1);
    assert.deepEqual(stage.mode==='multi'?new Set(aciertos[0]):aciertos[0],stage.mode==='multi'?new Set(stage.answer):stage.answer);
    const alternativas=[...elecciones(stage.materials.map(m=>m.id),2,false)];
    const pares=alternativas.filter(par=>intento(stage.answer,par));
    assert.equal(pares.length,1);
    assert.deepEqual(new Set(pares[0]),new Set(sources));
    assert.equal(intento(stage.answer,undefined),false);
    const input={index,choice:stage.answer,sources};
    assert.equal(evaluateHourStage(historia,partida,input).advanced,true);
    assert.equal(evaluateHourStage(historia,partida,input).advanced,false);
    assert.equal(readHour(historia,partida).journal.length,index+1);
  }
  assert.doesNotThrow(()=>requireHourComplete(historia,partida));
});

test('cada pareja puede compartir un hallazgo sin entregar al otro las fuentes privadas ni las marcas del carrete',()=>{
  const historia=oficinaStory(edicion());
  for(const [index,[a,b]] of fuentesPorPapel.entries()) {
    const registro={hourStep:index},visible=role=>readHour(historia,registro,role).stage;
    const ids=role=>visible(role).materials.map(m=>m.id);
    assert(ids('A').includes(a) && !ids('B').includes(a));
    assert(ids('B').includes(b) && !ids('A').includes(b));
    assert.deepEqual(new Set(ids(null)),new Set([...ids('A'),...ids('B')]));
    if(index===2) {
      assert.equal(visible('B').instrument,undefined);
      assert.deepEqual(visible(null).instrument,visible('A').instrument);
      assert.equal(visible('A').instrument.id,12);
    }
    useInventory(historia,registro,'A',{operation:'visit',index});
    useInventory(historia,registro,'A',{operation:'collect',index,item:a});
    useInventory(historia,registro,'B',{operation:'collect',index,item:b});
    useInventory(historia,registro,'B',{operation:'combine',index,items:[a,b]});
    const room=readHour(historia,registro,'B').inventory.rooms[index];
    assert.equal(room.fieldNote.finding,historia.hour.stages[index].fieldLink.finding);
    assert.equal(room.items.find(m=>m.id===a).detail,undefined);
  }
});

test('la hora de emisión y las distancias del carrete descartan cronologías distintas al combinar los papeles',()=>{
  const cronologias=oficinaStory(edicion()).hour.stages[2].options.map(({id,label})=>({
    id,minutos:[...label.matchAll(/18:(\d\d)/g)].map(m=>Number(m[1]))
  }));
  const emision=cronologias.filter(({minutos:[,timbre]})=>timbre===6);
  const intervalos=cronologias.filter(({minutos:[cierre,timbre,subida]})=>timbre-cierre===4&&subida-timbre===5);
  assert(emision.length>1 && intervalos.length>1);
  assert.deepEqual(emision.filter(x=>intervalos.includes(x)).map(x=>x.id),['b']);
});

test('el cajón opcional admite el código antiguo en el ensayo matinal sin adelantar la cronología del viaje',()=>{
  const original=edicion();
  original.fieldTool={answer:'4358',instrument:{kind:'lock',title:'El minuto que no pertenece al expediente'}};
  const historia=oficinaStory(original),registro={};
  useInventory(historia,registro,null,{operation:'visit',index:0});
  const {instrument}=readHour(historia,registro).inventory.rooms[0];
  assert.doesNotMatch(JSON.stringify(instrument),/18:/);
  const fichas=instrument.tables.flatMap((table,i)=>table.rows.map(([hora,id])=>{
    const [h,m]=hora.split(':').map(Number);
    return {minutos:h*60+m+(i===0?-3:2),id};
  })).sort((a,b)=>a.minutos-b.minutos);
  const anterior=fichas.filter(f=>f.minutos<600).at(-1), posterior=fichas.find(f=>f.minutos>611);
  const answer=anterior.id+posterior.id;
  assert.equal(answer,original.fieldTool.answer);
  useInventory(historia,registro,null,{operation:'instrument',index:0,answer});
  assert.equal(readHour(historia,registro).inventory.rooms[0].instrumentSolved,true);
});
