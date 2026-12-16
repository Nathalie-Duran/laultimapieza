import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const script=await readFile(new URL('../web/ra-excavaciones.js',import.meta.url),'utf8');

function bench(caseId,index,{label='A',body=''}={}){
  class Element {
    children=[]; events={}; dataset={}; selectedIndex=0;
    style={setProperty(name,value){this[name]=value;}};
    classList={add:(...names)=>{this.className=names.join(' ');}};
    constructor(tag){this.tag=tag;}
    setAttribute(name,value){this[name]=value;}
    addEventListener(name,fn){this.events[name]=fn;}
    add(child){this.append(child);}
    append(...children){this.children.push(...children);}
    replaceChildren(...children){this.children=children;}
    nodes(){return [this,...this.children.flatMap(n=>n.nodes())];}
  }
  const window={},field=new Element('div');
  runInNewContext(script,{window,document:{createElement:tag=>new Element(tag)}});
  const stage={mode:'single',options:[{label,id:'a'}],materials:[{body}]};
  assert.ok(window.MesasDeCaso[caseId]({caseId,index,field,stage,selected:[],change(){}}));
  return cls=>field.nodes().filter(n=>n.className===cls);
}

test('el punto y su reflejo comparten vertical y mantienen la misma distancia al agua',()=>{
  const find=bench(42,0);
  const [graph]=find('ra-water-line'), [result]=find('ra-result');
  const [point,water]=find('ra-selector').map(label=>label.children[0]);
  for(let p=-5;p<=5;p++)for(let w=-3;w<=3;w++){
    point.value=String(p); point.events.input();
    water.value=String(w); water.events.input();
    const marks=graph.children;
    assert.equal(marks.length,p===w?1:2);
    for(const mark of marks){
      assert.equal(mark.style.left,'50%');
      assert.ok(parseFloat(mark.style.top)>0 && parseFloat(mark.style.top)<100);
    }
    const line=parseFloat(graph.style['--water']);
    assert.equal(parseFloat(marks[0].style.top)+parseFloat(marks.at(-1).style.top),2*line);
    assert.equal(marks[0].style.top,(50-4*p)+'%');
    if(p===w)assert.match(result.textContent,/coinciden/);
    else assert.ok(result.textContent.endsWith('reflejo '+(2*w-p)));
  }
});

test('las direcciones se representan igual con mayúsculas y minúsculas',()=>{
  for(const north of ['Norte','norte']){
    const find=bench(37,0,{label:'Corriente '+north+' y casco sur'});
    assert.deepEqual(find('ra-arrow').map(n=>n.textContent),['↑','↓']);
  }
  const boat=bench(46,0,{body:'A: media luna Oeste, punta corta al norte. B: media luna Este, punta larga al norte.'});
  assert.equal(boat('ra-moon')[0].style.left,'25%');
  const select=boat('ra-selector')[0].children[0];
  select.selectedIndex=1;select.events.change();
  assert.equal(boat('ra-moon')[0].style.left,'75%');
});

test('el giro de la lámina cambia de lado la ranura lateral y mantiene la central',()=>{
  const find=bench(48,1,{body:'Ranura en fila 2, columna Izquierda; segunda ranura en fila 1, columna Central.'});
  const lit=()=>find('ra-light-grid')[0].children.flatMap((n,i)=>n.className==='ra-lit'?[i]:[]);
  assert.deepEqual(lit(),[1,3]);
  const face=find('ra-selector')[0].children[0];
  face.selectedIndex=1;face.events.change();
  assert.deepEqual(lit(),[1,5]);
  assert.doesNotMatch(find('ra-result')[0].textContent,/undefined/);
});
