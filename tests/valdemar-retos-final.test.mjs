import assert from 'node:assert/strict';
import test from 'node:test';
import {verifyValdemarVictory as verify} from '../valdemar-replay.mjs';

test('el plano admite un recorrido fallido y permite girar hasta unir los dos pasos obligados', () => {
  const turns=[0,2,2,2,3,4,5,5,6,6,6,7];
  assert.equal(verify(9,[9]),false);
  assert.equal(verify(9,[...turns]),false);
  assert.equal(verify(9,[9,0,10,...turns,9]),true);
});

test('el banquete exige resolver simultáneamente las cuatro declaraciones', () => {
  const swaps=[1,5,2,4,3,5,4,5];
  assert.equal(verify(10,[6]),false);
  assert.equal(verify(10,[...swaps.slice(0,-2),6]),false);
  assert.equal(verify(10,[6,1,2,7,...swaps,6]),true);
});

function movesFrom(rows) {
  return rows.flatMap((n,row)=>Array.from({length:Math.min(3,n)},(_,i)=>({
    row,take:i+1,next:rows.map((count,k)=>k===row?count-i-1:count)
  })));
}

const memo=new Map();
function canWin(rows) {
  const key=rows.join(',');
  if(!memo.has(key))memo.set(key,movesFrom(rows).some(move=>!canWin(move.next)));
  return memo.get(key);
}

// The opponent takes the earliest winning move, or the first legal move if forced.
// Exhaustive minimax here derives a solution independently of the game's XOR rule.
function roundProof(rows) {
  const proof=[];
  while(rows.some(Boolean)){
    const legal=movesFrom(rows);
    const index=legal.findIndex(move=>!canWin(move.next));
    assert.notEqual(index,-1,'winning position for the player');
    proof.push(index);
    rows=legal[index].next;
    const replies=movesFrom(rows);
    if(replies.length)rows=(replies.find(move=>!canWin(move.next))||replies[0]).next;
  }
  return proof;
}

test('el duelo exige ganar las dos rondas y adaptar la estrategia a una tercera fila', () => {
  const first=roundProof([4,6]), second=roundProof([3,5,7]);
  assert.equal(verify(11,first),false);
  assert.equal(verify(11,[...first,0,...second.slice(0,-1)]),false);
  assert.equal(verify(11,[...first,0,...second]),true);
});

test('la imprenta exige prerrequisitos, cambios de tinta y plazos, incluso después de un retraso', () => {
  assert.equal(verify(12,[4]),false);
  assert.equal(verify(12,[0,1,2]),false);
  assert.equal(verify(12,[0,1,2,3]),false);
  assert.equal(verify(12,[0,1,2,5,5,2,3,1,4]),true);
});

