import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const web=new URL('../web/',import.meta.url);
const source=file=>readFile(new URL(file,web),'utf8');

async function loader(failOnce){
  const requests=[];
  const context={window:new EventTarget(),location:new URL('https://juego.example/#casos'),URL,URLSearchParams,document:{
    readyState:'complete',
    currentScript:{src:'https://juego.example/archivo-objetos.js?v=prueba'},
    createElement:tag=>({tag,remove(){}}),
    head:{async append(asset){
      const url=new URL(asset.href||asset.src);
      requests.push(url);
      await Promise.resolve();
      try{
        if(failOnce===asset.tag){failOnce=null;throw new Error('Fallo temporal');}
        const text=await source(url.pathname.slice(1));
        if(asset.tag==='script')runInNewContext(text,context);
        asset.onload();
      }catch{asset.onerror();}
    }}
  }};
  runInNewContext(await source('archivo-objetos.js'),context);
  return {game:context.window,requests};
}

test('Jugar carga cada mesa de su temporada con su hoja de estilo y reutiliza los archivos',async()=>{
  const {game,requests}=await loader();
  const themes={7:'fotoclub',8:'jardin',9:'herencias',10:'banquete',11:'club',12:'oficina'};
  await game.ArchivoObjetos.open(1);
  assert.equal(requests.length,0);
  for(let id=2;id<=48;id++){
    const before=requests.length;
    await Promise.all([game.ArchivoObjetos.open(id),game.ArchivoObjetos.open(id)]);
    assert.equal(typeof game.MesasDeCaso[id],'function','Falta la mesa del juego '+id);
    assert.equal(typeof game.ArchivosDeCaso[id],'function','Falta el lector de evidencias del juego '+id);
    const themed=requests.slice(before).map(url=>url.pathname)
      .filter(path=>Object.values(themes).some(name=>path.startsWith('/'+name+'-')));
    const files=id===11 ? ['sala.css','sala.js'] : id===12 ? ['sala.css','evidencias.css','sala.js','evidencias.js'] : ['sala.css','archivo.css','mesa.css','sala.js','mesa.js'];
    const expected=themes[id] ? files.map(file=>'/'+themes[id]+'-'+file) : [];
    assert.deepEqual(themed.sort(),expected.sort(),'Recursos específicos del juego '+id);
    if(id===11){
      assert.deepEqual(requests.slice(before).filter(url=>url.pathname.startsWith('/valdemar-rifa.')).map(url=>url.pathname).sort(),['/valdemar-rifa.css','/valdemar-rifa.js']);
    }
  }
  assert.equal(new Set(requests.map(url=>url.href)).size,requests.length,'Un archivo se ha solicitado más de una vez');
  for(const url of requests){
    assert.equal(url.search,'?v=prueba');
    if(url.pathname.endsWith('.js')&&!url.pathname.endsWith('/tercer-jugador-evidencias.js')){
      assert.ok(requests.some(s=>s.pathname===url.pathname.replace(/\.js$/,'.css')));
    }
  }
});

test('Volver a abrir un juego después de un fallo recupera el módulo pendiente',async()=>{
  const {game,requests}=await loader('script');
  await assert.rejects(game.ArchivoObjetos.open(2),/cargar la mesa/);
  await game.ArchivoObjetos.open(2);
  assert.equal(typeof game.MesasDeCaso[2],'function');
  assert.deepEqual(requests.map(r=>r.pathname),['/hotel-investigacion.css','/hotel-cuaderno.css','/hotel-investigacion.js','/hotel-cuaderno.js','/hotel-investigacion.js']);
});

test('El club y la oficina comparten una hoja y conservan su lector al cambiar de juego',async()=>{
  for(const order of [[11,12],[12,11]]){
    const {requests,game}=await loader();
    const [first,second]=order;
    await game.ArchivoObjetos.open(first);
    const firstReader=game.ArchivosDeCaso[first];
    await game.ArchivoObjetos.open(second);
    const secondReader=game.ArchivosDeCaso[second];
    await game.ArchivoObjetos.open(first);
    assert.equal(typeof secondReader,'function');
    assert.notEqual(firstReader,secondReader);
    assert.equal(game.ArchivosDeCaso[first],firstReader);
    assert.equal(game.ArchivosDeCaso[second],secondReader);
    assert.equal(requests.filter(url=>url.pathname==='/sala-ilustrada.css').length,1);
  }
});

test('El cuaderno de recepción se carga únicamente al abrir Hotel Medianoche',async()=>{
  const {game,requests}=await loader();
  await game.ArchivoObjetos.open(3);
  assert.ok(!requests.some(r=>r.pathname.startsWith('/hotel-')));
  await game.ArchivoObjetos.open(2);
  const notebook=requests.filter(r=>r.pathname.startsWith('/hotel-cuaderno.'));
  assert.deepEqual(notebook.map(r=>r.pathname),['/hotel-cuaderno.css','/hotel-cuaderno.js']);
});
