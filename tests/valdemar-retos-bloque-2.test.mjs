import test from 'node:test';
import assert from 'node:assert/strict';
import {verifyValdemarVictory as victory} from '../valdemar-replay.mjs';

test('la pasarela se completa en cinco travesías y admite deshacer una salida',()=>{
  // Ema y Leo cruzan; Ema vuelve; Vera y Pau cruzan; Leo vuelve; ambos rápidos cruzan.
  const first=[0,1,4], rest=[0,2,1,2,3,0,3,0,1,2];
  assert.equal(victory(5,[...first,...rest]),true);
  assert.equal(victory(5,[...first,3,...first,...rest]),true);
  assert.equal(victory(5,[...first,...rest.slice(0,-1)]),false);
});

test('la subasta exige tres vitrinas y conserva las fichas de las pujas perdidas',()=>{
  // Tras dejar pasar la campanilla: postal (4), pasar el juguete, diapasón (2), plano (3).
  const remaining=[[1,3],2,3,[1,1],2,[1,2],2];
  assert.equal(victory(6,[3,...remaining]),true);
  assert.equal(victory(6,[[1,2],2,...remaining]),true); // Empatar en la campanilla conserva el presupuesto.
  assert.equal(victory(6,[3,...remaining.slice(0,-1)]),false);
});

test('el fotoclub contrasta dos negativos, el orden temporal y la dirección de la carga',()=>{
  const answer=[1,10,13,15];
  assert.equal(victory(7,answer),true);
  for(const wrong of [[0,10,13,15],[1,8,13,15],[4,7,13,15],[1,10,12,15],[15]]){
    assert.equal(victory(7,wrong),false);
    assert.equal(victory(7,[...wrong,...answer]),true);
  }
});

test('el vivero exige repartir ocho medidas y admite deshacer y corregir un trasvase',()=>{
  const transfers=[0,1,1,2,2,0,1,2,0,1,1,2,2,0];
  assert.equal(victory(8,[3,...transfers,3]),true);
  assert.equal(victory(8,[0,2,4,...transfers,3]),true);
  assert.equal(victory(8,[...transfers.slice(0,-2),3]),false);
  assert.equal(victory(8,[0,1,3]),false);
});

