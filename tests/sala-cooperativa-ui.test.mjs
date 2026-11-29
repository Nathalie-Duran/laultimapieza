import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const source=await readFile(new URL('../web/sala-cooperativa.js',import.meta.url),'utf8');
const desk=await readFile(new URL('../web/mesa-de-juego.js',import.meta.url),'utf8');
function participant(){
  let Panel;const sent=[];
  let respond=()=>({correct:true,coop:room.coop});
  const window={GameAccountBridge:{request:async(path,payload)=>{sent.push({path,payload});return respond(payload);}}};
  const solo={hidden:false};
  const room={coop:{partnerId:'vinculo',partnerName:'Bea',role:'A',stations:{}},querySelector:()=>solo};
  class Element {
    constructor(){this.isConnected=true;this.children=[];this.parts={};}
    addEventListener(){}setAttribute(){}contains(){return false;}
    append(...items){this.children.push(...items);}
    replaceChildren(...items){this.children=items;}
    querySelector(key){return ['[data-coop-score]','[data-coop-status]'].includes(key)?this.parts[key]||=new Element():null;}
  }
  const document={activeElement:null,createElement:()=>new Element()};
  runInNewContext(desk,{window,document});
  runInNewContext(source,{window,document,HTMLElement:Element,customElements:{define(_tag,cls){Panel=cls;}}});
  const component=new Panel();component.configure({id:'luces',endpoint:'/api/valdemar/salas/2',room});
  return {component,sent,room,solo,replies(fn){respond=fn;}};
}
test('se juega a solas hasta aceptar; una ronda compartida exige preparación y envía la solución con su vínculo',async()=>{
  const {component,sent,room}=participant(),proposal=['norte','sur'];
  await component.solve(proposal);assert.equal(sent[0].payload.coop,undefined);
  room.coop.stations.luces={joined:true,phase:'prepare',round:'ronda',prepared:false};
  assert.throws(()=>component.solve(proposal),/ambos/);
  assert.equal(sent.length,1);
  room.coop.stations.luces.phase='play';
  await component.solve(proposal);
  assert.equal(sent[1].payload.coop.op,'solve');assert.equal(sent[1].payload.coop.round,'ronda');
  assert.equal(sent[1].payload.coop.partnerId,'vinculo');assert.deepEqual(sent[1].payload.attempt,proposal);
});
test('un logro remoto actualiza una vez la estación y una ronda nueva ofrece su propia preparación',()=>{
  const {component,room}=participant();let solved=0,replayed=0;
  component.options.onSolved=()=>solved++;component.options.onReplay=()=>replayed++;
  const next=(round,phase)=>({...room.coop,stations:{luces:{round,phase,joined:true}}});
  component.adopt(next('a','play'),true);component.adopt(next('a','solved'),true);component.adopt(next('a','solved'),true);
  assert.equal(solved,1);
  component.adopt(next('b','waiting'),true);assert.equal(replayed,1);
});

test('cada persona ve sus puntos antes de confirmar y conserva el saldo ante un reintento o un error de red',async()=>{
  const {component,room,solo,replies}=participant();
  room.coop.stations.luces={joined:true,phase:'prepare',round:'ronda',prepared:false,card:{material:['Una marca en el cristal.'],prompt:'Elige el cajón.',options:[{id:'2',label:'Cajón 2'}]}};
  const budget=component.querySelector('[data-coop-score]');
  const observed=()=>budget.children[0]?.children[1]?.textContent;
  const base={skill:'Observación',available:10,max:10,penalty:2,solved:false,awarded:0,changed:false};
  component.updateScore(base);component.paint();
  assert.equal(observed(),'10 de 10 puntos disponibles');assert.equal(solo.hidden,true);
  let current={...base,available:8,changed:true};
  replies(()=>({coop:room.coop,correct:false,score:current}));
  await component.act('prepare',{answer:'2'});
  assert.equal(observed(),'8 de 10 puntos disponibles');assert.match(component.note,/Error registrado.*8 de 10/);
  current={...current,changed:false};await component.act('prepare',{answer:'2'});
  assert.equal(observed(),'8 de 10 puntos disponibles');assert.match(component.note,/ya estaba registrada/);
  replies(()=>{throw Error('Sin conexión');});
  await assert.rejects(component.act('prepare',{answer:'2'}),/Sin conexión/);assert.equal(observed(),'8 de 10 puntos disponibles');
  room.coop.stations.luces.phase='play';
  const completed={...room.coop,stations:{luces:{joined:true,phase:'solved',round:'ronda'}}};
  replies(()=>({coop:completed,correct:true,score:{...current,solved:true,awarded:8,changed:true}}));
  await component.solve(['norte','sur']);
  assert.equal(observed(),'8 de 10 puntos conseguidos');
  assert.match(component.note,/Has conseguido 8 de 10 puntos de Observación/);
  component.soloRound='ronda';component.paint();assert.equal(solo.hidden,false);assert.equal(budget.children.length,0);
});

test('la cuenta que observa por sondeo recibe su propio premio al resolver su compañero',async()=>{
  const {component,room,replies}=participant(),won={skill:'Observación',available:6,max:10,penalty:2,solved:true,awarded:6,changed:false};
  room.coop.stations.luces={joined:true,phase:'play',round:'ronda'};
  const completed={...room.coop,stations:{luces:{joined:true,phase:'solved',round:'ronda'}}};
  const updates=[];let received;
  component.options.onScore=score=>updates.push(score);
  component.options.onSolved=score=>{received=score;};
  replies(()=>({games:[{id:'otra',score:{...won,awarded:10}},{id:'luces',score:won}],coop:completed}));
  await component.refresh();await component.refresh();
  assert.deepEqual(updates,[won]);assert.equal(received.awarded,6);
  assert.match(component.note,/Puntuación guardada.*6 de 10/);
  assert.equal(component.querySelector('[data-coop-score]').children[0].children[1].textContent,'6 de 10 puntos conseguidos');
});
