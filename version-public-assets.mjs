import {createHash} from 'node:crypto';
import {readFile,readdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';

// All of Miramar's relative module URLs must change when a nested chapter changes.
// Use a single revision for the graph, including lazy imports. Strip that revision
// before hashing so a second pass on an already built directory is stable.
async function versionMiramar(root){
  const dir=join(root,'miramar');
  let entries;
  try { entries=await readdir(dir,{withFileTypes:true}); }
  catch(error){ if(error.code==='ENOENT')return; throw error; }
  const names=entries.filter(e=>e.isFile()&&e.name.endsWith('.js')).map(e=>e.name).sort();
  const sources=new Map(await Promise.all(names.map(async name=>[name,await readFile(join(dir,name),'utf8')])));
  const specifier=/(\b(?:from\s*|import\s*(?:\(\s*)?)["'](?:\.\/|\/miramar\/))([\w.-]+\.js)(?:\?v=[\w.-]+)?(?=["'])/g;
  function rewrite(source,suffix){
    return source.replace(specifier,(original,start,name)=>sources.has(name)?start+name+suffix:original);
  }
  const hash=createHash('sha256');
  for(const [name,source] of sources)hash.update(JSON.stringify([name,rewrite(source,'')]));
  const suffix='?v='+hash.digest('hex').slice(0,12);
  for(const [name,source] of sources){
    const updated=rewrite(source,suffix);
    if(updated!==source)await writeFile(join(dir,name),updated);
  }
}

// The landing, demo and game pages share scripts. A file must have the same cache
// key on every entry page, including pages rendered at build time.
export async function versionPublicAssets(root){
  await versionMiramar(root);
  const versions=new Map();
  async function version(asset){
    if(!versions.has(asset)){
      versions.set(asset,readFile(join(root,asset.slice(1))).then(bytes=>
        createHash('sha256').update(bytes).digest('hex').slice(0,12)));
    }
    return versions.get(asset);
  }
  const resource=/(<(?:script\b[^>]*?\bsrc|link\b[^>]*?\bhref)\s*=\s*["'])(\/[\w./-]+\.(?:js|css))(?:\?v=[^"']*)?(?=["'])/gi;
  async function visit(dir){
    for(const entry of await readdir(dir,{withFileTypes:true})){
      const file=join(dir,entry.name);
      if(entry.isDirectory()){await visit(file);continue;}
      if(!entry.name.endsWith('.html'))continue;
      const html=await readFile(file,'utf8');
      const assets=new Map();
      for(const match of html.matchAll(resource))assets.set(match[2],await version(match[2]));
      const updated=html.replace(resource,(_tag,start,asset)=>start+asset+'?v='+assets.get(asset));
      if(updated!==html)await writeFile(file,updated);
    }
  }
  await visit(root);
}
