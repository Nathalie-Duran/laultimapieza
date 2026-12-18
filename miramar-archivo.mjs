import {createDecipheriv,createHash} from 'node:crypto';
import {brotliDecompressSync} from 'node:zlib';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
export const privateFile=resolve(process.env.LUP_PRIVATE_DIR||'/private','sobres-1812-876f0f60.json');
const digest='876f0f6066da71b682c57139e022e09a6c74d465395a966e0bab8b5f16d969cd';

// The hosted project holds the only runtime key. Neither the key nor the
// unwrapped edition belongs in source control, build output or client storage.
export function readEdition(key,source){
 if(!key)return null;
 try{
  if(!/^[a-f0-9]{64}$/.test(key))throw Error();
  const bytesIn=source??readFileSync(privateFile);
  if(createHash('sha256').update(bytesIn).digest('hex')!==digest)throw Error();
  const pack=JSON.parse(bytesIn);
  if(pack.version!==1||pack.algorithm!=='aes-256-gcm')throw Error();
  const bytes=s=>Buffer.from(s,'base64');
  const decrypt=createDecipheriv('aes-256-gcm',Buffer.from(key,'hex'),bytes(pack.iv));
  decrypt.setAuthTag(bytes(pack.tag));
  const compressed=Buffer.concat([decrypt.update(bytes(pack.ciphertext)),decrypt.final()]);
  if(createHash('sha256').update(compressed).digest('hex')!=='a3110f66624e2bde92da484fa1e9006a84f67ad5532e720ba62fcfe25f985e71')throw Error();
  const data=JSON.parse(brotliDecompressSync(compressed,{maxOutputLength:1024*1024}));
  if(data.nights.length!==12||data.sesiones.length!==12||!data.final.includes('montarFinal'))throw Error();
  for(let i=0;i<12;i++){
   const n=data.nights[i],s=data.sesiones[i];
   if(n.steps.length!==6||s.steps.length!==6||n.title!==s.title||n.steps.some((step,j)=>step.title!==s.steps[j].title||step.a?.answer||step.b?.answer))throw Error();
  }
  return data;
 }catch{throw Error('No se pudo abrir la edición protegida de Miramar.');}
}
export const archive=existsSync(privateFile)?readEdition(process.env.LUP_SOBRES_1812):null;

