import {createHash} from 'node:crypto';
import {readFile,readdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';

// The landing, demo and game pages share scripts. A file must have the same cache
// key on every entry page, including pages rendered at build time.
export async function versionPublicAssets(root){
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
