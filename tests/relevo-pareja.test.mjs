import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {runInNewContext} from 'node:vm';
import {readHour,checkReport} from '../valdemar-hour.mjs';

// These fixtures exercise the presentation and validation rules without accessing
// any protected story, real player, payment provider or deployment database.
const controls=await readFile(new URL('../web/valdemar-hour.js',import.meta.url),'utf8');
const polling=await readFile(new URL('../web/modalidad-juego.js',import.meta.url),'utf8');
const options=['q','r','s','t'].map(id=>({id,label:'Ficha '+id}));
const materials=['A','B'].map(role=>({id:role,role,body:'Privado '+role,label:'Documento '+role}));
const base={title:'Prueba',task:'Contrasta los partes',materials,options};
const stages=[
  {...base,mode:'multi',answer:['r','s','t']},
  {...base,mode:'order',answer:['t','s','q']},
  {...base,mode:'single',answer:['s']},
  {...base,mode:'single',answer:['t'],corroboration:{prompt:'Compara los dos documentos.',answer:['A','B']}},
  {...base,mode:'multi',answer:['q']}
];
const contributions=[['r'],['t'],['r'],['A','B'],['q']];

test('una mesa antigua sin distractores no exige eliminar la única opción correcta',()=>{
  const stage={...base,mode:'single',answer:['q'],options:options.slice(0,1)};
  const story={id:25,hour:{stages:[stage]}};
  assert.equal(readHour(story,{},'A',true).stage.relay.kind,'fact');
  assert(checkReport(stage,['q']));
  assert(!checkReport(stage,['r']));
});

test('las dos pantallas alternan funciones en cada etapa de los casos 7 a 48',()=>{
  for(let id=7;id<=48;id++){
    const story={id,hour:{stages}};
    for(let i=0;i<5;i++){
      const step={hourStep:i},reporter=i%2?'B':'A',other=i%2?'A':'B';
      const solo=readHour(story,step),preview=readHour(story,step,reporter);
      assert.equal(solo.stage.relay,undefined);assert.equal(preview.stage.relay,undefined);
      const own=readHour(story,step,reporter,true),partner=readHour(story,step,other,true);
      assert.equal(own.stage.relay.reporter,reporter);
      assert.equal(own.stage.relay.kind,['fact','first','exclude','sources','fact'][i]);
      assert(!JSON.stringify(own).includes('Privado '+other));
      assert(!JSON.stringify(partner).includes('Privado '+reporter));
      assert.equal(partner.stage.relay.options,undefined);
      assert.equal(own.stage.answer,undefined);
      assert.equal(own.stage.relay.answer,undefined);
      if(id>=13&&stages[i].mode==='multi')assert.equal(own.stage.requiredCount,stages[i].answer.length);
      assert(checkReport(stages[i],contributions[i]));
      for(const invalid of [[],['xx'],['q','q'],[['q'],['s'],['s'],['A'],['t']][i]]){
        assert(!checkReport(stages[i],invalid));
      }
      step.teamReport={step:i+1,ids:contributions[i]};
      const resumed=readHour(story,step,other,true);
      assert.equal(resumed.reportStep,i+1);
      assert.equal(resumed.stage.relay.finding.length,contributions[i].length);
      assert(!JSON.stringify(resumed).includes('Privado '+reporter));
      step.hourStep=i+1;
      assert.equal(readHour(story,step,other,true).stage?.relay.finding,undefined);
    }
  }
});

function element(tag){
  return {tag,children:[],events:{},dataset:{},append(...nodes){this.children.push(...nodes)},
    replaceChildren(...nodes){this.children=nodes},
    setAttribute(k,v){this[k]=v},addEventListener(k,fn){this.events[k]=fn}};
}
function nodes(node){return [node,...node.children.flatMap(nodes)];}
function screen(role,hour,submit){
  const context={window:{addEventListener(){}},document:{createElement:element,addEventListener(){}}};
  runInNewContext(controls,context);runInNewContext(polling,context);
  const form=context.window.ValdemarHour.decision(hour.stage,0,{role,caseId:30,submit},()=>{});
  const select=(name,value)=>{
    const item=nodes(form).find(n=>n.name===name&&n.value===value);
    item.checked=true;item.events.change();
  };
  return {form,select,button:nodes(form).find(n=>n.type==='submit'),sync:context.window.ModalidadJuego.syncProgress};
}

test('recibir el hallazgo en la segunda pantalla conserva la selección de tres indicios y habilita la entrega',async()=>{
  const story={id:30,hour:{stages}},record={};
  const report=readHour(story,record,'A',true),receiver=readHour(story,record,'B',true);
  const messages=[];
  const submit=async(i,choice,ids)=>{messages.push([i,[...choice],ids&&[...ids]]);return {correct:true,hour:receiver}};
  const a=screen('A',report,submit),b=screen('B',receiver,submit);
  for(const id of ['r','s','t'])b.select('vhour-choice',id);
  assert(b.button.disabled);
  a.select('vhour-source','s');assert(!a.button.disabled);
  await a.form.events.submit({preventDefault(){}});
  assert.deepEqual(messages,[[0,[],['s']]]);
  record.teamReport={step:1,ids:['s']};
  const updated=readHour(story,record,'B',true);
  const previous={hour:receiver,progress:{}},next={hour:updated,progress:{}};
  const view={receiveFinding(hour){b.form.receiveFinding(hour.stage.relay);return true;}};
  assert(b.sync(previous,next,view,()=>{}));
  assert(!b.sync(previous,next,view,()=>{}));
  assert(!b.button.disabled);
  await b.form.events.submit({preventDefault(){}});
  assert.deepEqual(messages[1],[0,['r','s','t'],undefined]);
});
