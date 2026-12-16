(() => {
  'use strict';
  function empty(p) {
    if (p.type==='route') return [p.grid.join('').indexOf('S')];
    if (p.type==='dial') return p.labels.map(()=>-1);
    return [];
  }
  function move(p,selection,index){
    if (p.type==='route'){
      const w=p.grid.length, last=selection.at(-1);
      if (selection.includes(index)) return selection.slice(0,selection.indexOf(index)+1);
      if (Math.abs(index%w-last%w)+Math.abs(Math.floor(index/w)-Math.floor(last/w))!==1 || p.grid.join('')[index]==='#') return selection;
      return [...selection,index];
    }
    if (p.type==='talk') return [index];
    if (p.type==='dial') {
      const result=[...selection]; result[index]=(result[index]+1)%p.options.length; return result;
    }
    return selection.includes(index)?selection.filter(i=>i!==index):[...selection,index];
  }
  function solved(p,s){
    if(p.type==='route')return p.grid.join('')[s.at(-1)]==='F';
    if(p.type==='balance')return s.reduce((n,x)=>n+p.weights[x],0)===p.target;
    if(p.type==='pick')return s.length===p.answer.length && p.answer.every(i=>s.includes(i));
    return s.join(',')===p.answer.join(',');
  }
  function bag(game,level) {
    const items=[];
    for (const step of game.steps.slice(0,level)){
      if (step.use) items.splice(items.indexOf(step.use),1);
      if (step.get) items.push(step.get);
    }
    return items;
  }
  globalThis.Pruebas={empty,move,solved,bag};
})();