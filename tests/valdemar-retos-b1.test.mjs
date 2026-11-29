import assert from 'node:assert/strict';
import test from 'node:test';
import {verifyValdemarVictory} from '../valdemar-replay.mjs';

test('la recepción verifica las seis ventanas y permite corregir el parte',()=>{
  const assignment=[[0,2],[1,4],[2,3],[3,1],[4,5],[5,6]];
  assert.equal(verifyValdemarVictory(2,[...assignment.slice(0,5),6]),false);
  const mistaken=[[0,4],[1,2],...assignment.slice(2)];
  assert.equal(verifyValdemarVictory(2,[...mistaken,6]),false);
  assert.equal(verifyValdemarVictory(2,[...mistaken,6,[0,2],6]),true);
});

test('cada postal requiere un único puesto y rumbo, y se revelan las tres en orden',()=>{
  // Nine map stops, then north/east/south/west, then the shutter.
  const frames=[[0,9,13],[8,12,13],[6,11,13]];
  assert.equal(verifyValdemarVictory(3,[0,13]),false);
  assert.equal(verifyValdemarVictory(3,frames.flat().slice(0,-1)),false);
  for(let i=0;i<frames.length;i++){
    const start=frames.slice(0,i).flat(),end=frames.slice(i+1).flat();
    for(let stop=0;stop<9;stop++)for(let heading=9;heading<13;heading++){
      const matches=stop===frames[i][0]&&heading===frames[i][1];
      assert.equal(verifyValdemarVictory(3,[...start,stop,heading,13,...end]),matches,
        'Postal '+(i+1)+', puesto '+stop+', rumbo '+heading);
    }
  }
});

test('el secuenciador requiere dos mezclas, con giro en ambas direcciones y sin audio',()=>{
  // Listen buttons, three pairs of phase dials, then save.
  const first=[3,3,4,4,4,7,8];
  const second=[2,2,5,5,7,7,7,7,8];
  assert.equal(verifyValdemarVictory(4,first),false);
  assert.equal(verifyValdemarVictory(4,[...first,...second.slice(0,-2),8]),false);
  assert.equal(verifyValdemarVictory(4,[...first,...second]),true);
});
