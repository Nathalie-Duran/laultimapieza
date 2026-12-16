import test from 'node:test';
import assert from 'node:assert/strict';
import {readHour} from '../valdemar-hour.mjs';
import {caseThread} from '../case-thread.mjs';
import data from '../case-thread-data.json' with {type:'json'};

const instrumentIndex = {13:2,14:3,15:1,16:2,17:1,18:2,19:0,20:0,21:3,22:0,23:1,24:3};
const stages = Array.from({length:5}, (_,i) => ({
  title:'Etapa '+i, place:'Mesa', minutes:6, brief:'Contexto', task:'Comparar',
  materials:[1,2].map(role=>({id:'m'+role,role,kind:'text',label:'Fuente '+i+'-'+role,body:'Documento'})),
  mode:'single', options:[{id:'p',label:'Pieza'}], answer:['p'], success:'Resuelto'
}));

test('La ruta prohibida reserva los instrumentos para su etapa y da cinco tareas distintas a cada puesto',()=>{
  for(let id=13;id<=24;id++){
    const edition={id,hour:{stages},roles:[],inventory:[]};
    const seen={A:new Set(),B:new Set()};
    for(let i=0;i<5;i++){
      const {positions}=caseThread(edition,i,null,stages[i].materials);
      assert.equal(positions.length,2);
      for(const [j,position] of positions.entries()){
        const role=j===0?'A':'B';
        assert.equal(position.role,role);
        assert.ok(position.task?.trim().length>0);
        assert.equal(position.task===data[id].parts[j],i===instrumentIndex[id],id+'/'+i+'/'+role);
        assert.equal(position.source,'Fuente '+i+'-'+(j+1));
        seen[role].add(position.task);
        const saved={hourStep:i};
        const result=readHour(edition,saved,role);
        assert.deepEqual(result.stage.thread.positions,[position]);
        assert.deepEqual(saved,{hourStep:i});
      }
    }
    assert.equal(seen.A.size,5);
    assert.equal(seen.B.size,5);
  }
});

test('las demás temporadas conservan sus tareas de etapa o de expediente',()=>{
  for(let id=2;id<=48;id++){
    if(id>=13&&id<=24)continue;
    for(let i=0;i<5;i++){
      const {positions}=caseThread({id,hour:{stages}},i,null,[]);
      const parts=data[id].steps[i].parts || data[id].parts;
      assert.deepEqual(positions.map(item=>item.task),parts);
    }
  }
});
