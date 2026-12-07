import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';

const source=await readFile(new URL('../web/entrada.js',import.meta.url),'utf8');
function browser(path,app=false){
  const url=new URL(path,'https://prueba.example');
  const events=new Map(), transitions=[];
  url.replace=path=>transitions.push(path);
  url.reload=()=>transitions.push('reload');
  const context={
    location:url, history:{replaceState:(_state,_title,path)=>{url.href=new URL(path,url);}},
    document:{currentScript:{hasAttribute:()=>app},getElementById:id=>['demo','contenido','juegos-incluidos','pase'].includes(id)},
    window:{addEventListener:(name,fn)=>events.set(name,fn),scrollTo(){}}
  };
  runInNewContext(source,context);
  return {url,transitions,openHome:context.window.openSiteHome,restore(){events.get('pageshow')({persisted:true});},visit(hash){url.hash=hash;events.get('hashchange')();}};
}
test('inicio, enlaces de campaña y apartados de la landing se quedan en la portada',()=>{
  for(const path of ['/','/?utm_source=ig','/#inicio','/#demo','/#contenido','/#juegos-incluidos']){
    const visit=browser(path);
    assert.deepEqual(visit.transitions,[]);
    if(path==='/#inicio')assert.equal(visit.url.hash,'');
  }
});
test('los enlaces compartidos abren su destino y conservan la dirección y los parámetros',()=>{
  for(const route of ['#casos','#perfil','#archivo','#alta-club','#valdemar-jugar?id=1&retomar=1&seccion=escenario','#mundos-jugar?id=48']){
    const home=browser('/?utm_source=ig');
    home.visit(route);
    assert.deepEqual(home.transitions,['/aplicacion.html?utm_source=ig'+route]);
    const game=browser(home.transitions[0],true);
    assert.equal(game.url.pathname+game.url.search+game.url.hash,'/?utm_source=ig'+route);
    assert.deepEqual(game.transitions,[]);
    game.visit('#inicio');
    assert.deepEqual(game.transitions,['reload']);
    assert.equal(game.url.hash,'');
  }
});
test('entrar en una ficha o en precios por su enlace directo conserva su página',()=>{
  for(const path of ['/valdemar/01/','/suscripcion/']){
    const view=browser(path,true);
    assert.deepEqual(view.transitions,[]);
    view.visit('#inicio');
    assert.equal(view.url.pathname,'/');
    assert.deepEqual(view.transitions,['reload']);
  }
});
test('la aplicación abre inicio una sola vez y reacciona al historial restaurado',()=>{
  const app=browser('/aplicacion.html?utm_source=ig#perfil',true);
  app.visit('#inicio');
  app.openHome();
  assert.deepEqual(app.transitions,['reload']);
  assert.equal(app.url.pathname+app.url.search,'/?utm_source=ig');
  app.url.hash='#tableros';
  app.restore();
  assert.deepEqual(app.transitions,['reload']);
  app.url.hash='#inicio';
  app.restore();
  assert.deepEqual(app.transitions,['reload','reload']);
});

test('los enlaces antiguos simples abren la suscripción y la ficha vigentes sin interferir con las gestiones',()=>{
  for(const app of [true,false]){
    assert.deepEqual(browser('/?utm_source=ig#planes',app).transitions,['/suscripcion/?utm_source=ig']);
    assert.deepEqual(browser('/?via=carta#valdemar?id=5',app).transitions,['/valdemar/05/?via=carta']);
  }
  for(const hash of ['#planes?revisar=1','#planes?gestion=aviso','#planes?checkout=complete','#suscripcion','#valdemar-jugar?id=1&retomar=1']){
    assert.deepEqual(browser('/'+hash,true).transitions,[]);
  }
});
