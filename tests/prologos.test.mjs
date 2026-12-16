import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
const web=new URL('../web/',import.meta.url);
const read=path=>readFileSync(new URL(path,web),'utf8');
function testScenes(data,rules,js){
 const assert=(ok,m)=>{if(!ok)throw Error(m)};
 const results={count:0,actions:0,types:{},resumed:0};
 const env={Prologos:data};new Function('globalThis',rules)(env);
 for(const game of data){
  let store={},root,handler,doc;
  function boot(){
   const areas={};
   const element=()=>({innerHTML:'',append(){},focus(){},scrollIntoView(){},querySelectorAll(){return []},querySelector(q){return areas[q]??=element()},addEventListener(k,h){if(k==='click')handler=h}});
   doc={createElement:element,getElementById:()=>root=element()};const u=class{get(k){return k==='caso'?String(game.id):null}};
   new Function('URL','globalThis','document','window','location','URLSearchParams','localStorage',js)(URL,env,doc,{innerWidth:390},{origin:'https://prueba.example',search:''},u,{getItem:k=>store[k],setItem:(k,v)=>{store[k]=v}});
  }
  const use=(act,n=0)=>{handler({target:{closest:()=>({dataset:{act,n}})}})};
  const journal=()=>root.querySelector('.journal').innerHTML;
  const {empty,solved,move,bag}=env.Pruebas;
  boot();
  for (const [i,s] of game.steps.entries()){
    const id=game.id+' paso '+i;
    assert(game.spots[s.at] && s.hint && s.result && s.verb,id+' sin datos');
    if(s.use){
      const slot=bag(game,i).indexOf(s.use);assert(slot>=0,id+' falta objeto');use('hold',slot);
    }
    use('spot',s.at);
    assert(journal().includes('data-act="use"'),id+' sin acción');use('use');
    if(s.puzzle){
     const p=s.puzzle;results.types[p.type]=(results.types[p.type]||0)+1;
     let seq=[];
     if(p.type==='route'){
      const q=[empty(p)],seen=new Set();
      while(q.length){let a=q.shift();if(solved(p,a)){seq=a.slice(1);break;}let last=a.at(-1);if(seen.has(last))continue;seen.add(last);
       for(let k=0;k<p.grid.length**2;k++){let b=move(p,a,k);if(b.length>a.length)q.push(b)}
      }
     }else if(p.type==='balance'){
      let matches=0;
      for(let mask=0;mask<2**p.weights.length;mask++){
        let a=p.weights.map((_,i)=>i).filter(i=>mask&(1<<i));
        if(solved(p,a)){seq=a;matches++;}
      }
      assert(matches===1,id+' balance '+matches)
     }else if(p.type==='dial') {seq=p.answer.flatMap((value,i)=>Array(value+1).fill(i));}
     else {seq=p.answer;}
     assert(seq?.length>0,id+' no solution');
     use('hint');use('reset');for(const k of seq){assert(journal().includes('data-n="'+k+'"'),id+' falta botón');use('choose',k);}
     use('verify');
    }
    results.actions++;
    assert(Object.values(store)[0]===String(i+1),id+' no avanzó');
    boot();results.resumed++;assert(journal().includes('value="'+(i+1)+'"'),id+' no guardado');
  }
  assert(journal().includes('Fin del prólogo'),game.id+' sin final');
  const ending=journal(), world=Math.floor((game.id-1)/12), number=(game.id-1)%12+1;
  const file=world===0?'/valdemar/'+String(number).padStart(2,'0')+'/':'/#'+['','expedicion','umbravia','necropolis'][world]+'?lugar='+number+'&amp;seccion=ficha';
  assert(ending.includes('href="'+file+'"'),game.id+' sin ficha');
  assert(ending.includes('href="/suscripcion/"'),game.id+' sin precio');
  assert(ending.includes('href="/prologos/?temporada='+(world+1)+'"'),game.id+' sin catálogo');
  assert(ending.includes(game.id<=4?'forman parte del primer mes':'bloque '+Math.ceil(number/4)+' de'),game.id+' bloque incorrecto');
  use('again');use('restart');assert(Object.values(store)[0]==='0','reset');
  results.count++;
 }
 return results;
}
test('Los 47 prólogos con modo individual se pueden jugar, retomar tras cada paso y reiniciar',()=>{
  const ctx={};vm.runInNewContext(read('prologos/historias.js'),ctx);
  const games=ctx.Prologos;
  assert.equal(games.length,48);
  games.forEach((game,i)=>{
    assert.equal(game.id,i+1);
    assert.ok(existsSync(new URL(game.art.slice(1),web)),game.art);
    if(game.id===1){assert.equal(game.duoOnly,true);assert.match(read('prologos/mesa.js'),/location\.replace\('\/pareja\/\?caso=1'\)/);return;}
    assert.ok(game.steps.some(s=>s.puzzle));
    assert.ok(game.steps.some(s=>s.use));
  });
  const result=testScenes(games.slice(1),read('prologos/reglas.js'),read('prologos/mesa.js'));
  assert.equal(result.count,47);
  assert.equal(Object.keys(result.types).length,6);
  assert.equal(result.actions,result.resumed);
});

