import test from 'node:test';
import assert from 'node:assert/strict';
import {readHour} from '../valdemar-hour.mjs';
import {caseThread} from '../case-thread.mjs';
import data from '../case-thread-data.json' with {type:'json'};
import {runInNewContext} from 'node:vm';
import {readFileSync} from 'node:fs';

const materials=['A','B'].map(role=>({id:role,label:'Fuente privada '+role,role,kind:'text',body:'Documento '+role}));
const samples=Array.from({length:5},(_,i)=>({title:'Etapa '+i,place:'Estancia '+i,minutes:6,brief:'Contexto',task:'Contrastar documentos',materials,mode:'single',options:[{id:'x',label:'Prueba'}],answer:['x'],success:'Etapa resuelta'}));
const edition=id=>({id,hour:{stages:samples},roles:[],inventory:[]});

test('los 47 expedientes ofrecen un hilo desde su punto de entrada y tras reanudar cualquiera de las cinco etapas',()=>{
  for(let id=2;id<=48;id++){
    for(let index=0;index<5;index++){
      const record={hourStep:index};
      const result=readHour(edition(id),record,'B');
      assert.equal(result.current,index);
      assert.equal(result.stage.thread.lead,index?data[id].steps[index].previous:data[id].opening);
      assert.equal(result.stage.thread.positions.length,1);
      assert.equal(result.stage.thread.positions[0].source,'Fuente privada B');
      assert.equal(result.stage.thread.positions[0].role,'B');
      assert.deepEqual(record,{hourStep:index});
      assert.ok(!result.journal.some(entry=>entry.thread));
      if(index<4)assert.ok(!JSON.stringify(result).includes(data[id].steps[index+1].previous));
    }
  }
});

test('respeta solitario, la casa asignada, las partidas finalizadas y las ediciones alternativas',()=>{
  for(const role of ['A','B'])assert.deepEqual(caseThread(edition(6),2,role,materials).positions.map(item=>item.role),[role]);
  assert.deepEqual(caseThread(edition(6),2,null,materials).positions.map(item=>item.role),['A','B']);
  assert.equal(caseThread(edition(1),0,'B',materials),null);
  assert.equal(caseThread(edition(49),0,null,materials),null);
  assert.equal(caseThread({id:3,hour:{stages:[]}},0,null,materials),null);
  assert.equal(readHour(edition(7),{choice:'old ending'}).stage,null);
});

test('al alternar un puesto de solitario, el bloque muestra solo la aportación elegida y conserva la alternativa de ver ambas',()=>{
  class Element {
    constructor(){this.nodes=[];this.textContent='';}
    append(...children){this.nodes.push(...children);}
    setAttribute(){}
    allText(){return [this.textContent,...this.nodes.map(n=>n.allText())].join(' ');}
  }
  const window={addEventListener(){}};
  runInNewContext(readFileSync(new URL('../web/valdemar-hour.js',import.meta.url),'utf8'),{window,document:{createElement:()=>new Element(),addEventListener(){}}});
  const stage={thread:caseThread(edition(8),1,null,materials)};
  const node=window.ValdemarHour.caseThreadNode(stage,'A');
  assert.match(node.allText(),/Fuente privada A/);
  assert.doesNotMatch(node.allText(),/Fuente privada B/);
  const solo=window.ValdemarHour.caseThreadNode(stage,null);
  assert.match(solo.allText(),/Fuente privada B/);
  assert.equal(window.ValdemarHour.caseThreadNode({},null),null);
});
