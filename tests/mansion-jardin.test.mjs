import test from 'node:test';
import assert from 'node:assert/strict';
import {isGraftMission,graftAlbum,graftView,playGraft} from '../mansion-jardin.mjs';

const mission={id:'jardin',title:'El jardín de los injertos',min:8,room:'invernadero',album:{id:'jardin',title:'Etiqueta del limonero',text:'Recuerdo ya guardado'}};
function garden(mode='duo'){
  const state={current:8,missions:[]};
  const role=world=>mode==='solo'?'solo':world;
  const session=world=>({uid:mode==='solo'?'persona':world==='A'?'primera':'segunda',pairId:mode==='solo'?null:'par'});
  const view=world=>graftView(mission,state,role(world),session(world));
  const act=(world,action,values={})=>playGraft(mission,state,role(world),
    {op:'act',world,action,revision:state.graftGarden?.revision??0,...values},session(world));
  return {state,view,act};
}
for(const mode of ['solo','duo'])test('el experimento del injerto conserva los intentos y concede una sola llave en '+mode,()=>{
  const {state,view,act}=garden(mode);
  assert.equal(isGraftMission(mission),true);
  assert.equal(isGraftMission({...mission,title:'Otra misión de jardín'}),false);
  const before=structuredClone(state);
  const available=view('A');
  assert.equal(available.graft.revision,0);
  assert.deepEqual(state,before);
  if(mode==='duo'){
    assert.equal(available.graft.houses.B,undefined);
    assert.equal(view('B').graft.houses.A,undefined);
    assert.ok(!JSON.stringify(available).includes('dos medias lunas'));
    assert.ok(!JSON.stringify(view('B')).includes('limonero'));
  }
  assert.equal(act('B','jardin-examinar',{branch:'muro'}).changed,false);
  assert.equal(act('A','jardin-atar',{point:'horquilla'}).changed,true);
  assert.equal(act('A','jardin-atar',{point:'horquilla'}).changed,false);
  assert.equal(view('B').graft.houses.B.branches.find(b=>b.ribbon).id,'pozo');
  assert.equal(act('B','jardin-confirmar',{branch:'pozo'}).changed,false);
  assert.equal(act('B','jardin-examinar',{branch:'pozo'}).changed,true);
  assert.match(view('B').graft.houses.B.branches.find(b=>b.id==='pozo').scar,/cicatriz recta/);
  assert.equal(act('B','jardin-confirmar',{branch:'pozo'}).correct,false);
  assert.equal(act('A','jardin-etiquetar',{label:'limonero'}).missionReward,undefined);
  assert.equal(act('A','jardin-atar',{point:'espolon'}).changed,true);
  assert.equal(view('B').graft.houses.B.inspected,null);
  assert.equal(act('B','jardin-examinar',{branch:'pozo',revision:1}).changed,false);
  assert.equal(act('B','jardin-examinar',{branch:'muro'}).changed,true);
  assert.equal(act('B','jardin-confirmar',{branch:'muro'}).changed,true);
  assert.equal(act('B','jardin-confirmar',{branch:'muro'}).changed,false);
  assert.equal(act('A','jardin-atar',{point:'codo'}).changed,false);
  const failed=act('A','jardin-etiquetar',{label:'cidro'});
  assert.equal(failed.correct,false);
  assert.equal(failed.adjudicated,true);
  assert.deepEqual(failed.trialAnswer,{label:'cidro'});
  assert.deepEqual(state.missions,[]);
  const result=act('A','jardin-etiquetar',{label:'limonero'});
  assert.equal(result.missionReward,1);
  assert.equal(result.mission,'jardin');
  assert.deepEqual(result.trialAnswer,{label:'limonero'});
  assert.deepEqual(state.missions,['jardin']);
  assert.equal(view('A').completed,true);
  assert.deepEqual(act('A','jardin-etiquetar',{label:'limonero'}).missionReward,undefined);
  assert.equal(state.current,8);
  assert.match(graftAlbum(mission,state).text,/rama del muro/);
});
test('el jardín comprueba la casa, la cuenta y el par que hicieron la observación',()=>{
  const {state,act}=garden();
  const b=(world,action,session,extras={})=>playGraft(mission,state,world,{world,op:'act',action,revision:state.graftGarden?.revision??0,...extras},session);
  act('A','jardin-atar',{point:'espolon'});
  assert.throws(()=>b('B','jardin-atar',{uid:'segunda',pairId:'par'},{point:'codo'}),e=>e.status===403);
  assert.throws(()=>b('A','jardin-examinar',{uid:'primera',pairId:'par'},{branch:'muro'}),e=>e.status===403);
  assert.throws(()=>b('B','jardin-examinar',{uid:'primera',pairId:'par'},{branch:'muro'}),e=>e.status===403);
  assert.throws(()=>playGraft(mission,state,'A',{op:'act',action:'jardin-examinar',world:'B',branch:'muro',revision:1},{uid:'primera',pairId:'par'}),e=>e.status===403);
  const other=graftView(mission,state,'B',{uid:'tercera',pairId:'otra'});
  assert.equal(other.graft.revision,0);
  assert.equal(other.graft.houses.B.branches.some(br=>br.ribbon),false);
  assert.equal(b('B','jardin-confirmar',{uid:'tercera',pairId:'otra'},{branch:'muro'}).changed,false);
  assert.equal(graftView(mission,state,'solo',{uid:'primera'}).graft.revision,0);
});
test('una misión antigua completada conserva el recuerdo y las partidas cerradas ocultan las pistas',()=>{
  const old={current:12,missions:['jardin']};
  assert.equal(graftView(mission,old,'solo').completed,true);
  assert.deepEqual(graftAlbum(mission,old),mission.album);
  assert.equal(playGraft(mission,old,'solo',{op:'solve',world:'A'}).missionReward,undefined);
  for(const val of [{current:3,missions:[]},old]){
    assert.equal(graftView(mission,val,'solo').graft,undefined);
  }
  assert.throws(()=>playGraft(mission,{current:3,missions:[]},'solo',{world:'A',op:'act',action:'jardin-atar',point:'codo',revision:0}),e=>e.status===409);
});
