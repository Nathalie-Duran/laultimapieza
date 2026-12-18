import {writeFile,rename,unlink} from 'node:fs/promises';
import {privateFile,readEdition} from './miramar-archivo.mjs';
import {activate,available} from './miramar-edicion.mjs';

// One immutable release, authenticated by the private hosting key and the
// exact SHA-256 of the encrypted file. No filenames or paths from the client.
// The intake closes as soon as the signed edition is installed.
const panel=`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Instalación privada · La Última Pieza</title>
<style>body{background:#071418;color:#f6e5c4;font:1rem/1.6 system-ui;margin:10vh auto;padding:24px;max-width:38rem}h1{font:2.6rem Georgia}button,input{padding:14px;display:block;margin:20px 0}button{background:#e8c78a;border:0;border-radius:4px}</style>
<h1>Los doce sobres</h1><p>Instalación privada. Solo se admite el archivo cifrado de esta edición.</p>
<input type="file" aria-label="Edición cifrada" accept=".json"><button disabled>Instalar edición</button>
<p role="status"></p><script>
const input=document.querySelector('input'),btn=document.querySelector('button'),msg=document.querySelector('[role=status]');
input.onchange=()=>btn.disabled=!input.files.length;
btn.onclick=async()=>{btn.disabled=true;msg.textContent='Comprobando…';try{
 const r=await fetch('/miramar/instalar',{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:input.files[0]});
 msg.textContent=await r.text();btn.disabled=r.ok;
}catch{msg.textContent='No se ha podido conectar.';btn.disabled=false}}</script></html>`;
let writing=false;
export async function installEdition(req,res,reply){
 res.setHeader('X-Robots-Tag','noindex');
 res.setHeader('Cache-Control','no-store');
 if(available)return reply(200,'Edición instalada. Los doce sobres están listos.');
 const key=process.env.LUP_SOBRES_1812;
 if(!key)return reply(503,'Falta la clave del alojamiento.');
 if(req.method==='GET'){
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'"});
  return res.end(panel);
 }
 const host=req.headers.host;
 if(!['yxkiqfgt3l.preview.c35.airoapp.ai','www.laultimapieza.es','laultimapieza.es','yxkiqfgt3l.c35.airoapp.ai'].includes(host)||req.headers.origin!=='https://'+host)return reply(403,'Origen no válido.');
 if(req.method!=='POST'||req.headers['content-type']!=='application/octet-stream')return reply(400,'Usa el instalador de la edición.');
 if(writing)return reply(409,'Hay una instalación en curso.');
 let size=0;const chunks=[];
 try{
  for await(const part of req){
   size+=part.length;
   if(size>150000)return reply(413,'El paquete excede el límite.');
   chunks.push(part);
  }
 }catch{return reply(400,'Envío incompleto.');}
 const bytes=Buffer.concat(chunks);
 let opened;
 try{opened=readEdition(key,bytes);}catch{return reply(400,'El archivo no corresponde a esta edición o la clave no coincide.');}
 if(available||writing)return reply(409,'Esta edición ya se ha recibido.');
 writing=true;
 const temp=privateFile+'.new';
 try{
  await writeFile(temp,bytes,{mode:0o600});
  await rename(temp,privateFile);
  activate(opened);
  return reply(201,'Edición instalada. Los doce sobres están listos.');
 }catch{
  await unlink(temp).catch(()=>{});
  return reply(503,'No se ha podido escribir en el almacenamiento privado.');
 }finally{writing=false;}
}

