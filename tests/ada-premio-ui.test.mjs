import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {mansionArcadeCatalog} from '../web/mansion-arcade-catalog.js';

const source=await readFile(new URL('../web/mansion-arcade.js',import.meta.url),'utf8');
const ids=['archivo','relojero','museo','cartas','jardin','espejo'];
const oldReward=/ocho llaves|8 llaves|[12] llaves? al resolver|0 llaves|premio recibido|recompensa recibida|cada (?:estación|mesa|participante)[^.]*llaves/i;
const buttons=html=>[...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)].map(m=>({
  act:m[1].match(/\bdata-act="([^"]+)"/)?.[1],value:m[1].match(/\bdata-value="([^"]+)"/)?.[1],
  disabled:/\sdisabled(?:\s|=|$)/i.test(m[1]),text:m[2].replace(/<[^>]+>/g,' ')
}));
function readyState(completed,more={}){
  const games=mansionArcadeCatalog.map((g,i)=>({...g,solved:i<completed,prize:0}));
  const findings=games.filter(g=>g.solved).map(g=>({id:g.id,note:'Hallazgo de '+g.title}));
  return {games,findings,finale:{id:'parte',title:'El parte de la tormenta',prize:1,
    available:completed===6,solved:false,alreadyRewarded:false,description:'Contrasta las pruebas de las dos casas.'},...more};
}
function harness(data){
  const records=new Map(),elements=new Map(),updates=[],events=[],calls=[];
  let active;
  class Element{
    dataset={};children=[];attrs={};listeners={};innerHTML='';
    closest(){return null;}
    contains(){return true;}
    hasAttribute(name){return Object.hasOwn(this.attrs,name);}
    setAttribute(name,value){this.attrs[name]=String(value);}
    append(...nodes){this.children.push(...nodes);}
    querySelector(selector){
      if(selector==='dialog[open]')return this.children.find(x=>x.open&&!x.removed);
      if(!this.slots)this.slots=new Map();
      if(!this.slots.has(selector))this.slots.set(selector,new Element());
      return this.slots.get(selector);
    }
    querySelectorAll(){return buttons(this.innerHTML).map(b=>({dataset:{act:b.act,value:b.value},focus(){active=b.value||b.act;}}));}
    replaceChildren(...children){this.children=children;}
    addEventListener(name,callback){this.listeners[name]=callback;}
    dispatchEvent(event){events.push(event);}
    showModal(){this.open=true;}
    close(){this.open=false;this.listeners.close?.();}
    remove(){this.removed=true;}
    focus(){active=this;}
    after(){}
  }
  const window={GameAccountBridge:{isSignedIn:()=>true,playerId:()=>'jugadora',
    request:async(path,payload)=>{calls.push({path,payload});return data;}},
    MesaDeJuego:{mount:()=>({update:value=>updates.push(value)}),trialScore:()=>null}};
  const context={window,HTMLElement:Element,document:{createElement:()=>new Element()},
    customElements:{get:id=>elements.get(id),define:(id,C)=>elements.set(id,C)},
    CustomEvent:class{constructor(type,init){this.type=type;this.detail=init.detail;}},
    sessionStorage:{getItem:key=>records.get(key),removeItem:key=>records.delete(key),setItem:(key,val)=>records.set(key,val)}};
  runInNewContext(source,context);
  return {room:new (elements.get('mansion-arcade'))(),window,updates,records,events,calls,getActive:()=>active};
}
const press=(room,act,value)=>room.clickControl({target:{closest:()=>({dataset:{act,value}})}});

test('Ada: seis mesas con hallazgos, progreso accesible y un único cierre separado',async()=>{
  assert.deepEqual(mansionArcadeCatalog.map(g=>g.id),ids);
  assert.ok(mansionArcadeCatalog.every(g=>g.prize===0));
  for(const n of [0,5,6]){
    const {room}=harness(readyState(n));
    await room.load();
    const controls=buttons(room.innerHTML);
    assert.deepEqual(controls.filter(b=>b.act==='detail').map(b=>b.value),ids);
    const final=controls.filter(b=>b.act==='parte');
    assert.equal(final.length,1);
    assert.equal(final[0].disabled,n<6);
    assert.doesNotMatch(controls.filter(b=>b.act==='detail').map(b=>b.text).join(' '),oldReward);
    const meter=room.innerHTML.match(/<progress\b[^>]*>/)?.[0];
    assert.ok(meter,'El progreso de las mesas es legible por tecnologías de asistencia');
    assert.match(meter,/aria-label=/);
    assert.match(meter,/max="6"/);
    assert.ok(meter.includes('value="'+n+'"'));
    assert.match(room.innerHTML,/(?:la|una (?:sola |única )?|1)\s*llave/i);
    if(n===6)assert.doesNotMatch(room.innerHTML,/llave (?:ya )?(?:recibida|conseguida|concedida)|ya (?:has )?recibido la llave/i);
  }
});

test('Ada: detalle y mesa recuperada de una pareja explican el hallazgo sin anunciar un pago',async()=>{
  const data=readyState(1);
  data.coop={partnerId:'mesa',partnerName:'Eva',role:'B',stations:{cartas:{partnerJoined:true,joined:false,phase:'waiting'}}};
  const {room,window,updates,records,getActive}=harness(data);
  await room.load();
  assert.match(buttons(room.innerHTML).find(b=>b.value==='cartas').text,/espera/i);
  press(room,'detail','cartas');
  const dialog=room.children.find(x=>x.open);
  assert.ok(dialog);
  assert.equal(dialog.attrs['aria-label'],data.games[3].title);
  assert.match(dialog.innerHTML,/hallazgo/i);
  assert.doesNotMatch(dialog.innerHTML,oldReward);
  dialog.close();
  assert.equal(getActive(),'cartas');
  // A real per-member legacy draft selects the backward-compatible renderer.
  records.set(room.draftKey('cartas'),JSON.stringify({order:['l','z']}));
  let pairPanel;
  window.EstacionCompartida={mount:(_host,options)=>{pairPanel=options;}};
  press(room,'open','cartas');
  assert.ok(pairPanel);
  assert.doesNotMatch(JSON.stringify(updates.at(-1)),oldReward);
  pairPanel.onSolved();
  assert.doesNotMatch(room.notice,oldReward);
  assert.match(room.notice,/hallazgo|cuaderno/i);
});

test('Ada: el sexto hallazgo abre el parte y solo la confirmación del desenlace actualiza el llavero',async()=>{
  const {room,window,updates,events,getActive}=harness(readyState(5));
  let mounted;
  window.AdaStations={espejo:{},parte:{}};
  window.AdaWorkshop={entries:{},mount:(_host,options)=>{mounted=options;return ()=>{};}};
  await room.load();
  press(room,'parte');
  assert.equal(mounted,undefined);
  press(room,'open','espejo');
  assert.equal(mounted.id,'espejo');
  mounted.update({awarded:0,workshop:{mode:'solo',solved:true,ending:'El reflejo devuelve la señal.'},finale:{available:true}},false);
  assert.deepEqual(events,[]);
  press(room,'back');
  assert.equal(getActive(),'espejo');
  assert.match(room.innerHTML,/El reflejo devuelve la señal/);
  assert.equal(buttons(room.innerHTML).find(b=>b.act==='parte').disabled,false);

  press(room,'parte');
  assert.equal(mounted.id,'parte');
  assert.match(updates.at(-1).progress,/deducción/i);
  assert.deepEqual(events,[]);
  mounted.update({awarded:0,workshop:{mode:'solo',solved:false}},true);
  assert.equal(room.finale.solved,false);
  const finish={workshop:{mode:'solo',solved:true,ending:'Se ha reconstruido el parte.'},finale:{available:true,solved:true,alreadyRewarded:true}};
  mounted.update({...finish,awarded:1},false);
  press(room,'back');
  assert.equal(getActive(),'parte');
  assert.match(room.innerHTML,/ya recibió la recompensa/i);
  assert.match(buttons(room.innerHTML).find(b=>b.act==='parte').text,/volver/i);
  press(room,'parte');
  mounted.update({...finish,awarded:0},false);
  assert.deepEqual(events.map(e=>[e.type,e.detail.awarded]),[['mansion-arcade-reward',1]]);
});

test('Ada: quien ya cobró con las reglas antiguas conserva el acceso al parte sin otro premio',async()=>{
  const data=readyState(6);
  data.finale.alreadyRewarded=true;
  const {room,window,events}=harness(data);
  let panel;
  window.AdaStations={parte:{}};
  window.AdaWorkshop={entries:{},mount:(_host,options)=>{panel=options;return ()=>{};}};
  await room.load();
  assert.match(room.innerHTML,/ya recibió la recompensa/i);
  assert.equal(buttons(room.innerHTML).find(b=>b.act==='parte').disabled,false);
  for(const tile of buttons(room.innerHTML).filter(b=>b.act==='detail'))assert.doesNotMatch(tile.text,/llave|recompensa|premio/i);
  press(room,'parte');
  panel.update({awarded:0,workshop:{mode:'solo',solved:true},finale:{solved:true,alreadyRewarded:true}},false);
  assert.deepEqual(events,[]);
  press(room,'back');
  assert.match(buttons(room.innerHTML).find(b=>b.act==='parte').text,/volver/i);
});

test('Ada: la persona que observa el cierre en pareja actualiza su cuenta una sola vez',async()=>{
  const data=readyState(6);
  data.coop={partnerId:'mesa',partnerName:'Eva',role:'B',stations:{}};
  const {room,window,events}=harness(data);
  let panel;
  window.AdaStations={parte:{}};
  window.AdaWorkshop={entries:{},mount:(_host,options)=>{panel=options;return ()=>{};}};
  await room.load();
  press(room,'parte');
  assert.equal(panel.pair.role,'B');
  // The other player submitted. A passive response conveys completion, with no new award in this request.
  const observed={workshop:{mode:'duo',solved:true},finale:{solved:true,alreadyRewarded:true}};
  panel.update(observed,false);
  press(room,'back');
  press(room,'parte');
  panel.update(observed,false);
  assert.deepEqual(events.map(e=>[e.type,e.detail.awarded]),[['mansion-arcade-reward',0]]);
});

test('Ada: la invitación actual abre el taller compartido y el parte respeta la disponibilidad del servidor',async()=>{
  const data=readyState(6);
  data.finale.available=false;
  data.coop={partnerId:'mesa',partnerName:'Eva',role:'B',stations:{},
    workshops:{jardin:{partnerJoined:true,joined:false,phase:'waiting'}}};
  const {room,window}=harness(data);
  let panel;
  window.AdaStations={jardin:{},parte:{}};
  window.AdaWorkshop={entries:{},mount:(_host,opts)=>{panel=opts;return ()=>{};}};
  await room.load();
  assert.equal(buttons(room.innerHTML).find(b=>b.act==='parte').disabled,true);
  press(room,'parte');
  assert.equal(panel,undefined);
  assert.match(buttons(room.innerHTML).find(b=>b.value==='jardin').text,/pareja te espera/i);
  press(room,'open','jardin');
  assert.equal(panel.id,'jardin');
  assert.equal(panel.pair.workshops.jardin.partnerJoined,true);
});
