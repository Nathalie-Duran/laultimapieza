import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

class Control {
  constructor(tag) {
    this.tag=tag; this.children=[]; this.events={}; this.attrs={};
    this.dataset={}; this.style={setProperty() {}};
  }
  setAttribute(key,value) { this.attrs[key]=String(value); }
  addEventListener(key,fn) { this.events[key]=fn; }
  append(...nodes) { this.children.push(...nodes); }
  nodes() { return [this,...this.children.flatMap(child=>child.nodes())]; }
}

const window={};
const document={createElement:tag=>new Control(tag)};
runInNewContext(await readFile(new URL('../web/mansion-atrezo.js',import.meta.url),'utf8'),{window,document});
const division={id:'division',label:'División corregida',options:[42,40,43,41].map(n=>({value:'marca-'+n,label:String(n)}))};
const button=(root,label)=>root.nodes().find(n=>n.tag==='button'&&n.textContent===label);

test('el comparador ordena las marcas por su grabado y conserva los identificadores privados como respuesta',()=>{
  const draft={};
  let control=window.MansionAtrezo.radio(division,draft);
  const refs=control.nodes().filter(n=>n.attrs['aria-label']?.startsWith('Fijar el testigo'));
  assert.deepEqual(refs.map(n=>n.textContent),['40','41','42','43','44']);
  assert.equal(draft.division,undefined);
  button(control,'44').events.click();
  assert.equal(draft.division,undefined);
  button(control,'−').events.click();
  assert.equal(draft.division,'marca-43');
  control=window.MansionAtrezo.radio(division,draft);
  assert.equal(button(control,'44').attrs['aria-pressed'],'true');
  assert.match(control.nodes().find(n=>n.tag==='output').textContent,/43.*-1/);
  button(control,'43').events.click();
  assert.equal(draft.division,undefined);
  button(control,'−').events.click();
  assert.equal(draft.division,'marca-42');
});

test('el receptor en reposo sólo registra una frecuencia cuando una persona mueve o toca el dial',()=>{
  const draft={};
  const control=window.MansionAtrezo.radio({id:'frecuencia',label:'Sintonía'},draft);
  const dial=control.nodes().find(n=>n.tag==='input'&&n.type==='range');
  assert.equal(dial.value,'600');
  assert.equal(draft.frecuencia,undefined);
  dial.events.click();
  assert.equal(draft.frecuencia,'600');
  dial.value='660'; dial.events.input();
  assert.equal(draft.frecuencia,'660');
});
