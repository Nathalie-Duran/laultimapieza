import test from 'node:test';
import assert from 'node:assert/strict';
import {mansionStory} from '../mansion-story.mjs';

function route(order,encounters={}) {
  return {title:'El secreto de los dos mundos',levels:order.map(identityNumber=>({
    identityNumber,sceneEncounter:encounters[identityNumber],
    evidence:[],controls:[],solution:{test:'original'},room:'room-'+identityNumber
  }))};
}

const originalOrder=Array.from({length:15},(_,index)=>index+1);
const modernOrder=[1,2,3,4,8,6,7,5,9,10,11,12,13,14,15];

test('el relato enlaza las quince pruebas sin alterar objetos, respuestas, orden o edición de origen',()=>{
  const source=route(originalOrder);
  const episode=mansionStory(source);
  assert.match(episode.story.premise,/fotografía/);
  assert.match(episode.story.aim,/tormenta/);
  assert.doesNotMatch(episode.story.aim+' '+episode.story.premise,/cámara de resonancia|reverso|primera pieza/i);
  assert.equal(source.story,undefined);
  for(const [index,level] of episode.levels.entries()){
    assert.equal(source.levels[index].story,undefined);
    assert.deepEqual(level.solution,source.levels[index].solution);
    assert.equal(level.evidence,source.levels[index].evidence);
    assert.equal(level.room,source.levels[index].room);
    for(const field of ['lead','finding'])assert.ok(level.story[field].length>20);
    if(index)assert.ok(level.story.question.length>20);
    else assert.equal(level.story.question,undefined);
  }
  assert.equal(new Set(episode.levels.map(level=>level.story.question)).size,15);
  const stories=episode.levels.map(level=>level.story);
  assert.match(stories[2].lead,/Elías/);
  assert.match(stories[5].lead,/cajón/);
  assert.match(stories[7].lead,/observatorio/);
  assert.match(stories[8].finding,/recipiente/);
  assert.match(stories[9].lead,/retorno/);
  assert.match(stories[10].finding,/cinta/);
  assert.match(stories[11].finding,/esclusa/);
  assert.match(stories[12].finding,/archivo/);
  assert.match(stories[13].finding,/cámara/);
  assert.match(stories[14].finding,/fotografía/);
  assert.deepEqual(mansionStory(episode),episode);
});

test('el hilo sigue las visitas reales al riego, al semillero, al químico y al correo',()=>{
  const source=route(modernOrder,{7:'invernadero',9:'correo',10:'eco'});
  const stories=mansionStory(source).levels.map(level=>level.story);
  assert.match(stories[4].lead,/reloj/);
  assert.match(stories[5].lead,/invernadero/);
  assert.match(stories[6].lead,/placas/);
  assert.match(stories[7].lead,/vagoneta/);
  assert.match(stories[8].lead,/químico/);
  assert.match(stories[8].finding,/carta/);
  assert.match(stories[9].lead,/carta para Ada/i);
  assert.doesNotMatch(stories[6].finding,/planetario/);
});

test('la historia respeta el título de otras ediciones y la identidad del control cuando cambia de posición',()=>{
  const source=route(originalOrder);
  const unrelated={...source,title:'Otra aventura'};
  assert.equal(mansionStory(unrelated),unrelated);
  const moved={...source,levels:source.levels.map((level,index)=>index===4?
    {...level,controls:[{id:'planta'}],identityNumber:undefined}:level)};
  assert.match(mansionStory(moved).levels[4].story.finding,/maceta/);
});
