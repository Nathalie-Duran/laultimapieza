import test from 'node:test';
import assert from 'node:assert/strict';
import {isDoorMission,doorAlbum,doorView,playDoor} from '../mansion-puerta.mjs';

const mission={id:'puerta',title:'La habitación oculta',room:'laboratorio',min:11,album:{id:'puerta',title:'Recuerdo anterior'}};
function delivery(mode){
  let state={current:11,missions:[]};
  const role=world=>mode==='solo'?'solo':world;
  const session=world=>({uid:mode==='solo'?'una':world==='A'?'primera':'segunda',pairId:mode==='solo'?null:'equipo'});
  const view=world=>doorView(mission,state,role(world),session(world));
  const act=(world,action,args={})=>playDoor(mission,state,role(world),
    {op:'act',world,action,revision:view(world).door?.revision??0,...args},session(world));
  return {view,act,restore(){state=JSON.parse(JSON.stringify(state));},state:()=>state};
}
for(const mode of ['solo','pareja'])test('envío erróneo recuperable, reanudación y dos llaves una vez en '+mode,()=>{
  const game=delivery(mode),{view,act}=game;
  assert.equal(isDoorMission(mission),true);
  assert.equal(isDoorMission({...mission,title:'Otra misión'}),false);
  assert.equal(view('A').reward,2);
  assert.equal(view('A').door.phase,'at-base');
  assert.doesNotMatch(view('A').brief,/oí mi voz|una llave para cada niño/);
  assert.equal(act('B','puerta-cargar',{window:'rejilla'}).changed,false);
  assert.equal(act('A','puerta-cotejar',{receipt:'gris'}).changed,false);
  act('A','puerta-subir',{notch:2});
  assert.equal(act('B','puerta-cargar',{window:'rejilla'}).changed,false);
  act('B','puerta-mirar',{window:'rejilla'});
  assert.equal(act('B','puerta-cargar',{window:'oval'}).changed,false);
  act('B','puerta-cargar',{window:'rejilla'});
  act('A','puerta-bajar');
  assert.equal(act('A','puerta-cotejar',{receipt:'azul'}).correct,false);
  assert.ok(act('A','puerta-devolver').changed);
  assert.equal(view('B').door.houses.B.loaded,false);
  const previousRevision=view('A').door.revision;
  act('A','puerta-subir',{notch:3});
  assert.equal(act('B','puerta-mirar',{window:'oval',revision:previousRevision}).changed,false);
  assert.equal(view('B').door.houses.B.windows.find(w=>w.id==='oval').inspected,false);
  act('B','puerta-mirar',{window:'oval'});
  act('B','puerta-cargar',{window:'oval'});
  assert.equal(view('A').door.phase,'in-transit');
  game.restore();
  assert.equal(view('A').door.phase,'in-transit');
  assert.equal(view('B').door.houses.B.windows.find(w=>w.id==='oval').trace,'Dos rayas cortas sobre un solo punto.');
  act('A','puerta-bajar');
  assert.equal(act('A','puerta-cotejar',{receipt:'azul'}).correct,false);
  assert.equal(view('A').door.phase,'at-desk');
  const result=act('A','puerta-cotejar',{receipt:'pardo'});
  assert.equal(result.correct,true);
  assert.equal(result.missionReward,2);
  assert.deepEqual(game.state().missions,['puerta']);
  game.restore();
  assert.equal(view('B').door,undefined);
  assert.equal(view('B').completed,true);
  assert.equal(act('A','puerta-cotejar',{receipt:'pardo'}).missionReward,undefined);
  const letter=doorAlbum(mission,game.state()).text;
  assert.match(letter,/dos llaves/);
  assert.match(letter,/Elías, ayer oí mi voz en la radio/);
  assert.match(letter,/fotografía.*una llave para cada niño/);
  assert.equal(result.message,letter);
  assert.equal(game.state().current,11);
});

test('cada casa conserva su parte y los avisos de otra pareja no alteran el torno',()=>{
  const pair=delivery('pareja'),{view,act}=pair;
  assert.equal(view('A').door.houses.B,undefined);
  assert.equal(view('B').door.houses.A,undefined);
  assert.equal(view('B').door.houses.B.windows.some(w=>'seal' in w||'trace' in w),false);
  act('A','puerta-subir',{notch:1});
  act('B','puerta-mirar',{window:'cuadrada'});
  assert.doesNotMatch(JSON.stringify(view('A').door),/La cera conserva un borde liso/);
  assert.doesNotMatch(JSON.stringify(view('B').door),/Resguardo de papel pardo/);
  const session={uid:'primera',pairId:'equipo'},state=pair.state(),code=n=>e=>e.status===n;
  assert.throws(()=>playDoor(mission,state,'A',{op:'act',action:'puerta-mirar',world:'B',revision:2,window:'oval'},session),code(403));
  assert.throws(()=>playDoor(mission,state,'B',{op:'act',action:'puerta-mirar',world:'B',revision:2,window:'oval'},session),code(403));
  assert.throws(()=>act('B','puerta-subir',{notch:3}),code(403));
  assert.throws(()=>act('A','puerta-subir',{notch:9}),code(400));
  assert.throws(()=>act('B','puerta-mirar',{window:'inexistente'}),code(400));
  const second={uid:'tercera',pairId:'distinta'};
  assert.equal(doorView(mission,state,'A',second).door.notch,0);
  playDoor(mission,state,'A',{op:'act',world:'A',action:'puerta-subir',notch:3,revision:0},second);
  assert.equal(view('A').door.notch,1);
  assert.equal(doorView(mission,state,'A',second).door.notch,3);
});

test('la guardia de acceso y el álbum anterior se conservan incluso en partidas históricas completadas',()=>{
  const old={current:15,completed:true,missions:['puerta']};
  assert.deepEqual(doorAlbum(mission,old),mission.album);
  assert.equal(doorView(mission,old,'solo').completed,true);
  assert.equal(playDoor(mission,old,'solo',{world:'A',op:'solve'}).missionReward,undefined);
  const early={current:9,missions:[]};
  assert.equal(doorView(mission,early,'solo').door,undefined);
  assert.throws(()=>playDoor(mission,early,'solo',{world:'A',op:'act',revision:0,action:'puerta-subir',notch:1}),e=>e.status===409);
  const after={current:15,completed:true,missions:[]};
  assert.ok(doorView(mission,after,'solo').door);
});
