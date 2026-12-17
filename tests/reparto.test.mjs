import {test} from 'node:test';
import assert from 'node:assert/strict';
import {discoveredCast,validateCast} from '../web/miramar/reparto.js';
import {teaser} from '../web/miramar/mundos.js';
test('Cada mundo presenta únicamente su primera ficha',()=>{
 assert.match(teaser(2),/Beltrán Peñafiel/);
 assert.match(teaser(3),/Carlota Montfort/);
 assert.doesNotMatch(teaser(3),/Tristan|Bárbara|Manon/);
 assert.match(teaser(4),/Berta Zúñiga/);
 assert.doesNotMatch(teaser(4),/Bárbara/);
 assert.equal(discoveredCast('todas-las-vidas').length,0);
 assert.equal(discoveredCast('la-otra-hija',['hermana']).length,0);
 const cast=discoveredCast('todas-las-vidas',['protagonista','fotografo','exmarido','hermana','amiga','librero','joven']);
 assert.deepEqual(cast.map(c=>c.name),['Carlota Montfort','Tristan Delorme','Rodrigo Peñalver','Colette Delorme','Bárbara Junyent','Gaspard Bellanger','Manon']);
 assert.deepEqual(cast.map(c=>c.age),[49,51,53,47,49,78,26]);
});
test('Nombres únicos y apellidos de una sola familia dentro del mismo mundo',()=>{
 assert.ok(validateCast());
 assert.throws(()=>validateCast({a:[['1','Gabriel','Otro']]}),/Nombre/);
 assert.throws(()=>validateCast({a:[['1','Zoe','Valdes']]}),/Apellido/);
 assert.throws(()=>validateCast({a:[['1','Bárbara','Zúñiga']],b:[['2','Barbara','Junyent']]}),/Nombre/);
 assert.throws(()=>validateCast({a:[['1','Tristan','Delorme',51,'','d']],b:[['2','Colette','Delorme',47,'','d']]}),/Apellido/);
});
