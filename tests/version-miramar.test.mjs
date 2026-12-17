import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtemp,mkdir,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {basename,dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {versionPublicAssets} from '../version-public-assets.mjs';

const digest=source=>createHash('sha256').update(source).digest('hex').slice(0,12);
async function fixture(t){
  const tmp=resolve(tmpdir());
  const root=await mkdtemp(join(tmp,'miramar-cache-'));
  t.after(async()=>{
    assert.equal(dirname(resolve(root)),tmp);
    assert.match(basename(root),/^miramar-cache-[a-zA-Z0-9]+$/);
    await rm(root,{recursive:true,force:true});
  });
  return root;
}

test('Miramar actualiza el grafo ESM, los imports diferidos y la entrada HTML de manera estable',async t=>{
  const root=await fixture(t);
  const dir=join(root,'miramar');
  await mkdir(dir);
  const files={
    'index.html':'<script type="module" src="/miramar/mar.js"></script>',
    'mar.js':`import {label} from "./aventura.js?v=anterior";
      import './postal.js';
      export const show=async()=>label+' '+(await import( './origen.js' )).name;`,
    'aventura.js':"export {label} from './sesion.js';",
    'postal.js':"export const path='./sesion.js';",
    'origen.js':"export const name='El origen';",
    'sesion.js':"export const label='Noche';"
  };
  await writeFile(join(root,'package.json'),'{"type":"module"}');
  for(const [name,source] of Object.entries(files))await writeFile(join(dir,name),source);
  const build=async()=>{
    await versionPublicAssets(root);
    const read=name=>readFile(join(dir,name),'utf8');
    const entry=await read('mar.js'),child=await read('aventura.js');
    const version=entry.match(/aventura\.js\?v=([a-f0-9]{12})"/)[1];
    assert.ok(entry.includes("import './postal.js?v="+version+"'"));
    assert.ok(entry.includes("import( './origen.js?v="+version+"' )"));
    assert.ok(child.includes("'./sesion.js?v="+version+"'"));
    assert.equal(await read('postal.js'),files['postal.js']);
    const html=await read('index.html');
    assert.ok(html.includes('/miramar/mar.js?v='+digest(entry)));
    const module=await import(pathToFileURL(join(dir,'mar.js')).href+'?v='+digest(entry));
    return {entry,child,html,version,text:await module.show()};
  };
  const before=await build();
  assert.equal(before.text,'Noche El origen');
  assert.deepEqual(await build(),before);
  await writeFile(join(dir,'sesion.js'),"export const label='Sesión';");
  const after=await build();
  assert.notEqual(after.version,before.version);
  assert.notEqual(after.html,before.html);
  assert.equal(after.text,'Sesión El origen');
  await writeFile(join(dir,'origen.js'),"export const name='El faro';");
  const lazy=await build();
  assert.notEqual(lazy.version,after.version);
  assert.equal(lazy.text,'Sesión El faro');
  assert.deepEqual(await build(),lazy);
});

test('Otras páginas conservan sus propios hashes, incluso sin la carpeta miramar',async t=>{
  const root=await fixture(t);
  const js="import './otro.js';",css='body{margin:0}';
  await writeFile(join(root,'index.html'),'<script src="/inicio.js"></script><link href="/estilo.css">');
  await writeFile(join(root,'inicio.js'),js);
  await writeFile(join(root,'estilo.css'),css);
  await versionPublicAssets(root);
  assert.equal(await readFile(join(root,'inicio.js'),'utf8'),js);
  assert.equal(await readFile(join(root,'index.html'),'utf8'),
    '<script src="/inicio.js?v='+digest(js)+'"></script><link href="/estilo.css?v='+digest(css)+'">');
});
