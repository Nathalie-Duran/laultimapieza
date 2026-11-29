import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const source=await readFile(new URL('../web/keyring.js',import.meta.url),'utf8');
const seasons=['Código Valdemar','La ruta prohibida','El tercer jugador','La ira de Ra'].map(name=>({name}));
const window={Colecciones:{seasons}};
runInNewContext(source,{window});
const wallet={season:1,balance:10,balances:[10,0,1,0],history:[{amount:-3,season:1},{amount:-1,season:2}]};

test('el gasto anterior compartido se atribuye a los llaveros que aportaron sus llaves',()=>{
  const historic={balances:[0,0,0,0],history:[{kind:'solution',amount:-3,season:4,caseId:39,legacyFunding:[2,0,1,0]}]};
  const cards=Array.from(window.Keyring.summary(historic).matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g),match=>match[1]);
  assert.match(cards[0],/2 gastadas/);
  assert.match(cards[2],/1 gastada/);
  assert.match(cards[3],/0 gastadas/);
  const document={createElement:()=>({children:[],get childElementCount(){return this.children.length;},append(...children){this.children.push(...children);}})};
  const context={Colecciones:{seasons}};
  runInNewContext(source,{window:context,document});
  const row=context.Keyring.history(historic).children[1].children[0];
  assert.match(row.textContent,/La ira de Ra · Aventura 3/);
  assert.match(row.textContent,/2 llaves de Código Valdemar, 1 llave de El tercer jugador/);
});

test('cada temporada muestra sus llaves disponibles y gastadas sin exigir distinguir colores',()=>{
  const cards=Array.from(window.Keyring.summary(wallet).matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g),match=>match[1]);
  assert.equal(cards.length,4);
  assert.match(cards[0],/10 llaves disponibles/);
  assert.match(cards[0],/3 gastadas/);
  assert.match(cards[0],/kr-available/);assert.match(cards[0],/kr-spent/);
  assert.match(cards[1],/0 llaves disponibles/);assert.match(cards[1],/1 gastada/);
  assert.doesNotMatch(cards[1],/kr-available/);
  assert.match(cards[2],/1 llave disponible/);assert.match(cards[2],/0 gastadas/);
  assert.match(cards[3],/kr-empty/);
  assert.ok(cards.every((card,index)=>card.includes(seasons[index].name)));
});

test('el saldo compacto de la ficha usa la temporada de la aventura, incluso al recibir el resumen',()=>{
  assert.match(window.Keyring.seasonWallet(wallet,1),/Código Valdemar · 10 llaves disponibles/);
  assert.match(window.Keyring.seasonWallet(wallet,24),/La ruta prohibida · 0 llaves disponibles/);
  assert.match(window.Keyring.seasonWallet(wallet,25),/El tercer jugador · 1 llave disponible/);
  assert.match(window.Keyring.seasonWallet(wallet,48),/La ira de Ra · 0 llaves disponibles/);
  assert.equal(window.Keyring.seasonWallet(wallet,49),'');
  assert.doesNotMatch(window.Keyring.summary({season:1,balance:4}),/0 llaves disponibles/);
});
