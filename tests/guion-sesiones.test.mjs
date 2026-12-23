// Full narrative checks require the private edition, never stored in public CI.
const protectedTest=process.env.LUP_SOBRES_1812?test:test.skip;
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sesiones,ficha} from '../web/miramar/sesiones.js';
import {nights,at} from '../web/miramar/aventura.js';
import {storefront,invitationPanel,tarifa} from '../web/miramar/portada.js';
import {servicePage} from '../miramar-routes.mjs';

protectedTest('La otra hija · el diario, los dos puestos y las 72 pruebas corresponden al mismo guion',()=>{
  assert.equal(sesiones.length,12);
  for(const [n,session] of sesiones.entries()){
    assert.equal(session.title,nights[n].title);
    assert.equal(session.steps.length,6);
    assert.ok(session.opener.trim() && session.date.trim());
    assert.equal(session.steps.reduce((sum,s)=>sum+s.min,0),session.min);
    for(const [j,entry] of session.steps.entries()){
      const i=n*6+j;
      assert.equal(entry,ficha(i));
      assert.equal(entry.title,at(i).title);
      assert.ok(entry.min>0);
      assert.notEqual(entry.a,entry.b);
      for(const field of ['a','b','hint','scene']){
        assert.ok(entry[field]?.trim(),entry.title+' · '+field);
        assert.doesNotMatch(entry[field],/\uFFFD|\bundefined\b/,entry.title);
      }
    }
  }
});

test('El aviso y la tarifa de pareja son idénticos en la portada y tras la prueba gratuita',()=>{
  const front=storefront([],null,'');
  assert.match(front,/Elegir mundo/);
  assert.match(front,/4 sesiones al mes/);
  assert.doesNotMatch(front,/Mis piezas|Ver mi colección|0\/5|data-do="pieces"/i);
  assert.equal((front.match(/class="montage-art montage-/g)||[]).length,5);
  assert.doesNotMatch(front,/montage-5|miramar\/umbral\.jpg/);
  assert.match(front,/Sin registro ni tarjeta/);
  for(const page of [front,invitationPanel()]){
    assert.ok(page.includes(tarifa));
    assert.match(page,/29,95 € .*al mes por persona/);
    assert.match(page,/50 % menos para cada uno/);
    assert.match(page,/siguiente renovación de cada pase/);
    assert.match(page,/perfil\?seccion=pareja/);
    assert.match(page,/La venta aún no está abierta/);
    assert.match(page,/data-aviso/);
  }
  const header='<h1>Condiciones de contratación</h1>';
  const terms=servicePage('/condiciones.html',header+'<p>Texto anterior</p>');
  assert.ok(terms.startsWith(header));
  assert.match(terms,/primera prueba es gratuita/);
  assert.ok(terms.endsWith('Condiciones del catálogo anterior</h2><p>Texto anterior</p>'));
});

