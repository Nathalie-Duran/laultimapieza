import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createGameApi} from '../game-api.mjs';
import {localDuoStore} from '../duo-preview.mjs';
import {prologo,vista} from '../dos-mundos.mjs';

const context={};
runInNewContext(readFileSync(new URL('../web/prologos/historias.js',import.meta.url),'utf8'),context);
const games=structuredClone(context.Prologos);
const origin='https://www.laultimapieza.es';
const keys={a:'a'.repeat(48),b:'b'.repeat(48),c:'c'.repeat(48)};

// Exercise the real route with separate clients, JSON serialization and no account or purchases.
function client(withStore){
  const api=createGameApi({storageReady:Boolean(withStore),withStore,origins:[origin]});
  return async (role,params,status=200)=>{
    const response=await api(new Request(origin+'/api/duo',{
      method:'POST',headers:{origin,'Content-Type':'application/json'},
      body:JSON.stringify({key:keys[role],...params})
    }));
    const data=await response.json();
    assert.equal(response.status,status,params.op+' · '+role+' · '+(data.error||data.phase));
    assert.equal(response.headers.get('cache-control'),'no-store');
    if(status!==200){
      assert.deepEqual(Object.keys(data),['error']);
      assert.ok(data.error);
    }else{
      assert.equal(data.role,role);
      assertPrivate(data);
    }
    return data;
  };
}

function assertPrivate(data){
  const common='code id title role revision expires level total phase';
  const active='history errors chosen partnerReady desk task';
  const archive=(data.level%2===0)===(data.role==='a');
  const extra=data.id===1&&data.phase!=='wait'?'mansion changed correct message completed':{
    wait:'intro art',end:'history end art',
    radio:active+' fragment options art audio',
    search:active+(archive?' fragments hint annotation':' art spots items intro'),
    puzzle:active+(archive?' rule grid hint fragments':' type options labels weights width start')
  }[data.phase];
  assert.ok(extra,'Fase desconocida');
  const allowed=new Set((common+' '+extra).split(' '));
  for(const field of Object.keys(data))assert.ok(allowed.has(field),'Campo fuera de la vista privada: '+field);
  const wire=JSON.stringify(data);
  assert.doesNotMatch(wire,/"(?:answer|picks|order|steps|key|replies|target|partnerChoice)"\s*:/);
  for(const key of Object.values(keys))assert.ok(!wire.includes(key));
}

async function pair(id,store){
  const send=client(store);
  const created=await send('a',{op:'create',id});
  assert.equal(created.phase,'wait');
  if(id===1){
    assert.equal(created.title,'La novia de Valdemar');
    assert.match(created.intro,/Vera desapareció durante su boda/);
    assert.equal(created.mansion,undefined);
  }
  assert.match(created.code,/^[A-Z2-9]{10}$/);
  const call=(role,op,params={},status)=>send(role,{code:created.code,op,...params},status);
  assert.deepEqual(await call('a','join'),created,'El creador no puede ocupar ambos puestos');
  assert.deepEqual(await call('a','mark',{index:0,revision:0}),created);
  const joined=await call('b','join');
  assert.equal(joined.revision,1);
  assert.equal(joined.phase,id===1?'mansion':id===87?'radio':'search');
  const both=()=>Promise.all([call('a','sync'),call('b','sync')]);
  return {call,both,code:created.code};
}

// Derive routes from the visible grid and loads from the weights, independently of server validation.
function solution(p){
  if(p.type==='route'){
    const cells=p.grid.join(''),w=p.grid.length;
    const queue=[[cells.indexOf('S')]],seen=new Set();
    while(queue.length){
      const path=queue.shift(),k=path.at(-1);
      if(cells[k]==='F')return path;
      if(seen.has(k))continue;
      seen.add(k);
      for(const n of [k-1,k+1,k-w,k+w]){
        if(!cells[n]||cells[n]==='#'||Math.abs(k%w-n%w)>1)continue;
        queue.push([...path,n]);
      }
    }
    assert.fail('Laberinto sin salida');
  }
  if(p.type==='balance'){
    const matches=[];
    for(let i=1;i<2**p.weights.length;i++){
      const indices=p.weights.map((_,j)=>j).filter(j=>i&(1<<j));
      if(indices.reduce((sum,j)=>sum+p.weights[j],0)===p.target)matches.push(indices);
    }
    assert.equal(matches.length,1);
    return matches[0];
  }
  return p.answer;
}

test('Los prólogos 2 a 48 requieren dos puestos, alternan las pruebas y conservan la partida al volver',async()=>{
  assert.deepEqual(games.map(g=>g.id),Array.from({length:48},(_,i)=>i+1));
  const types=new Set();
  for(const game of games.filter(game=>game.id!==1)){
    const {call,both}=await pair(game.id);
    const history=[],items=[];
    for(const [level,step] of game.steps.entries()){
      const views=await both();
      const archive=views[level%2],scene=views[1-level%2];
      const label=game.name+' · '+(level+1);
      for(const v of views){
        assert.equal(v.phase,'search',label);
        assert.equal(v.level,level);
        assert.deepEqual(v.history,history);
        assert.equal(v.chosen,null);
        assert.equal(v.partnerReady,false);
      }
      assert.equal(archive.desk,'Archivo');
      assert.equal(archive.hint,step.hint);
      assert.deepEqual([...archive.fragments].sort(),game.spots.map(s=>s[3]).sort());
      assert.equal(scene.desk,'Escenario');
      assert.equal(scene.task,step.verb);
      assert.deepEqual(scene.spots,game.spots.map(s=>s.slice(0,3)));
      assert.deepEqual(scene.items,items);
      const revision=scene.revision;
      const index=archive.fragments.indexOf(game.spots[step.at][3]);
      assert.notEqual(index,-1,label);
      const mark={revision,index:step.at,item:step.use};
      if(step.use){
        assert.ok(items.includes(step.use),label);
        await call(scene.role,'mark',{...mark,item:''},422);
      }
      const pending=await call(archive.role,'mark',{revision,index});
      assert.equal(pending.chosen,index);
      assert.equal(pending.annotation,game.spots[step.at][0]);
      assert.equal(pending.level,level);
      assert.equal(pending.partnerReady,false);
      assert.deepEqual(await call(archive.role,'join'),pending);
      assert.deepEqual(await call(archive.role,'mark',{revision,index}),pending);
      const partner=await call(scene.role,'join');
      assert.equal(partner.partnerReady,true);
      assert.equal(partner.chosen,null);
      assert.equal(partner.level,level);
      // Both players can have submitted from the same revision.
      let after=await call(scene.role,'mark',mark);
      if(step.puzzle){
        const p=step.puzzle;
        types.add(p.type);
        assert.equal(after.phase,'puzzle',label);
        assert.equal(after.level,level);
        assert.equal(after.type,p.type);
        for(const field of ['options','labels','weights'])assert.deepEqual(after[field],p[field]);
        const book=await call(archive.role,'join');
        assert.equal(book.rule,p.q);
        assert.equal(book.hint,step.hint);
        assert.deepEqual(book.fragments,archive.fragments,'El cuaderno debe conservar los indicios al abrir el enigma');
        if(p.type==='route'){
          assert.deepEqual(book.grid,p.grid);
          assert.equal(after.width,p.grid.length);
          assert.equal(after.start,p.grid.join('').indexOf('S'));
        }
        const answer=solution(p);
        await call(archive.role,'solve',{revision:after.revision,answer},400);
        const wrong=await call(scene.role,'solve',{revision:after.revision,answer:[]});
        assert.equal(wrong.level,level);
        assert.equal(wrong.errors,1);
        assert.deepEqual(await call(scene.role,'join'),wrong);
        const solve={revision:wrong.revision,answer};
        after=await call(scene.role,'solve',solve);
        assert.deepEqual(await call(scene.role,'solve',solve),after,'El reenvío no resuelve el paso siguiente');
      }
      assert.equal(after.level,level+1,label);
      history.push(step.result);
      if(step.use)items.splice(items.indexOf(step.use),1);
      if(step.get)items.push(step.get);
    }
    for(const end of await both()){
      assert.equal(end.phase,'end');
      assert.deepEqual(end.history,history);
      assert.equal(end.end,game.end);
      assert.deepEqual(await call(end.role,'join'),end);
    }
  }
  assert.deepEqual([...types].sort(),['balance','dial','order','pick','route','talk']);
});

test('La novia de Valdemar requiere ambas pantallas en cada escena',async()=>{
  const store=localDuoStore(),{call,both,code}=await pair(1,store);
  const resumed=client(store);
  assert.equal(prologo.length,3);
  for(const [index,scene] of prologo.entries()){
    const stage=index+1;
    const [a,b]=await both();
    assert.equal(a.phase,'mansion');
    assert.equal(a.level,index);
    assert.equal(b.level,index);
    assert.equal(a.total,prologo.length);
    assert.notDeepEqual(a.mansion,b.mansion);
    const internal=await store(db=>db.readDuo(code));
    for(const client of [a,b]){
      const expected=vista(internal.mansion,client.role.toUpperCase());
      assert.deepEqual(client.mansion,JSON.parse(JSON.stringify(expected)));
      assert.equal(client.mansion.current,stage);
      assert.equal(client.mansion.version,3);
      assert.ok(!client.mansion.ending);
      assert.deepEqual(await resumed(client.role,{op:'sync',code}),client);
    }
    const entry=world=>({world,stage,revision:a.revision,answers:{tray:scene[world].answer}});
    await call('a','solve',entry('B'),403);
    await call('b','solve',entry('A'),403);
    await call('a','mark',{index:0,revision:a.revision},400);
    await call('c','join',{},409);
    await call('c','sync',{},404);
    assert.deepEqual(await both(),[a,b]);
    if(index===1){
      await Promise.all([call('b','solve',entry('B')),call('a','solve',entry('A'))]);
    }else{
      const pending=await call('a','solve',entry('A'));
      assert.equal(pending.correct,true);
      assert.equal(pending.level,index);
      assert.equal(pending.revision,a.revision+1);
      const retry=await call('a','solve',entry('A'));
      assert.equal(retry.revision,pending.revision);
      assert.equal(retry.level,index);
      await call('b','solve',entry('B'));
    }
    const [nextA,nextB]=await both();
    assert.equal(nextA.revision,a.revision+2);
    assert.equal(nextB.revision,a.revision+2);
    assert.equal(nextA.level,stage);
    assert.equal(nextB.level,stage);
    assert.deepEqual(await call('a','solve',entry('A')),nextA);
    assert.deepEqual(await call('b','solve',entry('B')),nextB);
  }
  for(const end of await both()){
    assert.equal(end.phase,'end');
    assert.ok(end.mansion.ending?.title);
    assert.deepEqual(await resumed(end.role,{op:'join',code}),end);
  }
});

test('Las antiguas salas de la mansión ya no se pueden retomar, aunque tengan tiempo disponible',async()=>{
  const store=localDuoStore(),{call,code}=await pair(1,store);
  await store(async db=>{
    const previous=await db.readDuo(code,true);
    delete previous.mansion;
    previous.phase='search';
    await db.writeDuo(previous,false);
  });
  await call('a','sync',{},404);
  await call('b','join',{},404);
});

test('La sala conserva la escena al sincronizar y confirma una acción enviada durante el sondeo',async()=>{
  const store=localDuoStore(),{code,call}=await pair(1,store);
  const player=client(store),mounted=Promise.withResolvers(),hold=Promise.withResolvers();
  const room={dataset:{},innerHTML:'',addEventListener(){},querySelector:()=>({}),querySelectorAll:()=>[]};
  const host={},net={textContent:''};
  const cache=new Map([['player',keys.a],['edition-1','3'],['recent-1',code]]);
  let poll,mounts=0,updates=0,last,delay=false,offline=false;
  const env={
    location:{search:'?caso=1',hash:'#'+code,pathname:'/pareja/'},history:{replaceState(){}},
    localStorage:{getItem:k=>cache.get(k.slice(8)),setItem:(k,v)=>cache.set(k.slice(8),v)},
    document:{getElementById:id=>({room,net,'dos-game':host})[id],addEventListener(){}},
    window:{DosMundos:{mount(el,config){
      assert.equal(el,host);mounts++;mounted.resolve(config);
      return {update(state){updates++;last=state;}};
    }}},
    URLSearchParams,AbortSignal,setTimeout:fn=>{poll=fn;},clearTimeout(){},
    fetch:async(url,{body})=>{
      assert.equal(url,'/api/duo');
      const request=JSON.parse(body);
      assert.equal(request.key,keys.a);
      if(offline)throw Error('offline');
      if(delay&&request.op==='sync')await hold.promise;
      const data=await player('a',request);
      return {ok:true,json:async()=>data};
    }
  };
  runInNewContext(readFileSync(new URL('../web/pareja/sala.js',import.meta.url),'utf8'),env);
  const config=await mounted.promise;
  assert.equal(config.role,'A');assert.equal(config.preview,true);
  assert.equal(config.state.current,1);
  assert.ok(room.innerHTML.includes('dos-game'));
  const input={op:'solve',stage:1,world:'A',answers:{tray:prologo[0].A.answer}};
  offline=true;
  await assert.rejects(config.act(input),/Reconectando/);
  offline=false;delay=true;
  const sync=poll(),submit=config.act(input);
  hold.resolve();await sync;
  const result=await submit;
  assert.equal(result.correct,true);
  assert.equal(result.mansion.current,1);
  assert.equal(mounts,1);
  await call('b','solve',{stage:1,revision:1,world:'B',answers:{tray:prologo[0].B.answer}});
  await poll();
  assert.equal(last.current,2);
  assert.equal(mounts,1);
  const seen=updates;
  await poll();
  assert.equal(updates,seen,'El sondeo sin cambios no reinicia controles ni animaciones');
});

test('La cinta 87 concede un solo avance por dos respuestas correctas, incluso con envíos simultáneos',async()=>{
  const {call,both}=await pair(87);
  const answers=[['Triangular','Corto · corto · largo'],['A la izquierda','La franja negra'],['C2','B6'],['En el andén','Un silbato']];
  for(const [level,labels] of answers.entries()){
    const [a,b]=await both();
    assert.equal(a.phase,'radio');
    assert.equal(b.phase,'radio');
    assert.equal(a.level,level);
    assert.equal(b.level,level);
    assert.equal(a.audio,level===0);
    assert.equal(b.audio,false);
    for(const [own,other] of [[a,b],[b,a]]){
      assert.deepEqual(own.history,other.history);
      assert.equal(own.history.length,level);
      assert.ok(own.fragment && own.task && own.options.length>=2);
      assert.ok(!JSON.stringify(own).includes(other.fragment));
      assert.ok(!JSON.stringify(own).includes(other.task));
    }
    const marks=[a,b].map((v,i)=>({revision:v.revision,index:v.options.indexOf(labels[i])}));
    assert.ok(marks.every(m=>m.index>=0));
    const first=await call('b','mark',marks[1]);
    assert.equal(first.level,level);
    assert.deepEqual(await call('b','mark',{...marks[1],revision:first.revision}),first);
    const retry=await call('a','mark',{...marks[0],index:(marks[0].index+1)%a.options.length});
    assert.equal(retry.level,level);
    assert.equal(retry.errors,1);
    assert.equal(retry.partnerReady,false);
    assert.equal(retry.chosen,null);
    assert.deepEqual(await call('a','mark',marks[0]),retry,'Una revisión antigua no cuenta como voto');
    const correct=marks.map(m=>({...m,revision:retry.revision}));
    await Promise.all([call('a','mark',correct[0]),call('b','mark',correct[1])]);
    for(const [i,v] of (await both()).entries()){
      assert.equal(v.level,level+1);
      assert.deepEqual(await call(v.role,'mark',correct[i]),v);
      assert.deepEqual(await call(v.role,'join'),v);
    }
  }
  for(const end of await both()){
    assert.equal(end.phase,'end');
    assert.equal(end.history.length,4);
    assert.match(end.end,/Valdemar/);
  }
});

test('El código identifica la sala, no sustituye al jugador ni admite un tercer puesto',async()=>{
  const {call,both}=await pair(2);
  const before=await both();
  await call('c','join',{},409);
  await call('c','sync',{},404);
  await call('c','mark',{revision:1,index:0},404);
  await call('c','solve',{revision:1,answer:[0]},404);
  await call('a','mark',{revision:1,index:-1},400);
  await call('b','solve',{revision:1,answer:[0]},400);
  assert.deepEqual(await both(),before);
  await Promise.all([call('b','mark',{revision:1,index:0}),call('b','mark',{revision:1,index:0})]);
  const [a,b]=await both();
  assert.equal(b.level,0);
  assert.equal(b.revision,2);
  assert.equal(b.chosen,0);
  assert.equal(a.chosen,null);
  assert.equal(a.partnerReady,true);
  assert.deepEqual(await call('b','join'),b);
});

test('Las dos personas pueden reconectar desde otra instancia, pero no al caducar la sala',async()=>{
  const store=localDuoStore();
  const {call,both,code}=await pair(87,store);
  await call('a','mark',{revision:1,index:1});
  const resumed=client(store);
  const [a,b]=await both();
  assert.deepEqual(await resumed('a',{op:'join',code}),a);
  assert.deepEqual(await resumed('b',{op:'sync',code}),b);
  await store(async db=>{
    const room=await db.readDuo(code,true);
    room.expires=Date.now()-1;
    await db.writeDuo(room,false);
  });
  await call('a','sync',{},404);
  await resumed('b',{op:'join',code},404);
});
