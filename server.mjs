import {installEdition} from './miramar-deposito.mjs';
import {available,lastLetter,validFinal} from './miramar-edicion.mjs';
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { firebaseAuthProxy } from './firebase-proxy.mjs';
import { publicOperatorDetails } from './legal-operator.mjs';
import { miramarApi } from './miramar-api.mjs';
import { cover, servicePage, services, sitemap, retiredApi, retiredLink } from './miramar-routes.mjs';

const root = fileURLToPath(new URL('./public/', import.meta.url));
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8', '.png':'image/png', '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.webp':'image/webp', '.wav':'audio/wav', '.mp3':'audio/mpeg', '.webm':'video/webm', '.mp4':'video/mp4', '.vtt':'text/vtt; charset=utf-8', '.pdf':'application/pdf', '.ico':'image/x-icon', '.xml':'application/xml; charset=utf-8', '.txt':'text/plain; charset=utf-8' };

export function createApp({api,confirmMove,pase=api?.miramarPass,authProxy=firebaseAuthProxy,env=process.env} = {}) {
  return createServer(async (req, res) => {
    const reply = (status, message) => { res.writeHead(status, {'Content-Type':'text/plain; charset=utf-8'}); res.end(req.method === 'HEAD' ? undefined : message); };
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if(req.url?.startsWith('/__/auth/')||req.url?.startsWith('/__/firebase/init.json')){
      try{
        const chunks=[];let size=0;
        for await(const chunk of req){size+=chunk.length;if(size>131072)return reply(413,'Peticion demasiado grande');chunks.push(chunk);}
        const response=await authProxy(new Request('https://laultimapieza.es'+req.url,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:Buffer.concat(chunks)}:{})}));
        response.headers.forEach((value,key)=>res.setHeader(key,value));res.writeHead(response.status);res.end(Buffer.from(await response.arrayBuffer()));
      }catch{reply(502,'No se puede iniciar sesion ahora. Vuelve a intentarlo.');}
      return;
    }
    if(req.url?.split('?')[0]==='/miramar/instalar')return installEdition(req,res,reply);
    if (req.url?.startsWith('/api/')) {
      res.setHeader('Cache-Control', 'no-store');
      try {
        const chunks=[];let bytes=0;
        for await (const chunk of req) {bytes+=chunk.length;if(bytes>(req.url==='/api/billing/webhook'?1048576:16384))return reply(413,'Petición demasiado grande');chunks.push(chunk);}
        const request = new Request('https://laultimapieza.es'+req.url, {method:req.method,
          headers:req.headers, ...(!['GET','HEAD'].includes(req.method)?{body:Buffer.concat(chunks)}:{})});
        const path=new URL(request.url).pathname;
        const miramar=path==='/api/miramar'||path==='/api/miramar/pase';
        if(!miramar&&!retiredApi(path)&&!api)return reply(503,'Servicio de cuentas no disponible');
        const response=miramar?await miramarApi(request,pase,confirmMove):
          retiredApi(path)?Response.json({error:'Este juego ya no está disponible.'},{status:410}):await api(request);
        response.headers.forEach((value,key)=>res.setHeader(key,value));
        res.writeHead(response.status);res.end(Buffer.from(await response.arrayBuffer()));
      } catch { res.writeHead(503,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify({error:'El servicio no está disponible. Vuelve a intentarlo.'})); }
      return;
    }
    if (!['GET', 'HEAD'].includes(req.method)) { res.setHeader('Allow','GET, HEAD'); return reply(405, 'Método no permitido'); }
    let route;
    try { route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/\/{2,}/g,'/'); } catch { return reply(400, 'Ruta no válida'); }
    if(route==='/mansion-vestibulo-A.webp'){
      res.writeHead(308,{Location:'/mansion-vestibulo-cojin.webp'});
      return res.end();
    }
    if (/^\/juegos-de-misterio(?:\/(?:index\.html)?)?$/.test(route) || route==='/index.html') {
      res.writeHead(308,{Location:'/'+new URL(req.url,'http://localhost').search});
      return res.end();
    }
    if(route.includes('\0')||route.includes('\\')||route.includes(':')||route.split('/').some(p=>p.startsWith('.')))return reply(404,'No encontrado');
    const redirect=()=>{
      res.writeHead(302,{Location:'/','Cache-Control':'no-store','X-Robots-Tag':'noindex'});
      return res.end();
    };
    const sendDocument=(html,type=types['.html'])=>{
      const cache=route==='/aviso-legal.html'?'private, no-store':'no-cache';
      res.writeHead(200,{'Content-Type':type,'Cache-Control':cache,'Content-Length':Buffer.byteLength(html)});
      return res.end(req.method==='HEAD'?undefined:html);
    };
    if(/^\/miramar\/noches\d+\.js[. ]*$/i.test(route))return reply(410,'Edición retirada');
    if(/^\/miramar\/desenlace\.js[. ]*$/i.test(route)){
      if(route!=='/miramar/desenlace.js'||!validFinal(new URL(req.url,'http://localhost')))return reply(404,'Página cerrada');
      res.writeHead(200,{'Content-Type':types['.js'],'Cache-Control':'private, no-store','Content-Length':Buffer.byteLength(lastLetter)});
      return res.end(req.method==='HEAD'?undefined:lastLetter);
    }
    if(route==='/miramar/estado')return reply(available?200:503,available?'Los doce sobres · 12 sesiones listas':'Edición cerrada');
    if (route === '/health') return reply(200, 'ok');
    if (route === '/sitemap.xml')return sendDocument(sitemap,types['.xml']);
    if(route==='/como-se-juega'||route==='/como-se-juega/'){
      try{return sendDocument(await readFile(resolve(root,'miramar/golpe/sala.html'),'utf8'))}
      catch{return reply(503,'No se pudo cargar la sala.')}
    }
    if (route==='/'||services.has(route)) {
      try {
        const source=await readFile(resolve(root,route==='/'?'miramar/index.html':route.slice(1)),'utf8');
        if(route==='/')return sendDocument(cover(source));
        if(route!=='/aviso-legal.html')return sendDocument(servicePage(route,source));
        // Preview and the live site share hosting settings. Limit the notice
        // details to the site's own domains, even when both builds are running.
        const live=/^(?:www\.)?laultimapieza\.es(?::\d+)?$/i.test(req.headers.host || '');
        const page=servicePage(route,source,live?env:{});
        return sendDocument(page.replace('<!-- PUBLIC_OPERATOR -->',()=>live?publicOperatorDetails(env):''));
      }catch{return reply(503,'No se pudo cargar la página.');}
    }
    if(/^\/caso\/[^/]+\/portada\.png$/i.test(route))return reply(410,'Portada retirada');
    if(retiredLink(route))return redirect();
    let file = resolve(root, '.' + route);
    if (file !== resolve(root) && !file.startsWith(resolve(root) + sep)) return reply(404, 'No encontrado');
    try {
      let info = await stat(file);
      if (info.isDirectory()||/\.html?$/i.test(file))return redirect();
      if (!info.isFile()) return reply(404, 'No encontrado');
      const headers = { 'Content-Type':types[extname(file).toLowerCase()] || 'application/octet-stream', 'Accept-Ranges':'bytes', 'Cache-Control': /\.(html|js|css)$/.test(file) ? 'no-cache' : 'public, max-age=86400' };
      let start = 0, end = info.size - 1, status = 200;
      if (req.headers.range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
        if (!match || (!match[1] && !match[2])) { res.setHeader('Content-Range',`bytes */${info.size}`); return reply(416, 'Rango no válido'); }
        start = match[1] ? Number(match[1]) : Math.max(0, info.size - Number(match[2]));
        end = match[1] && match[2] ? Math.min(Number(match[2]), end) : end;
        if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= info.size) { res.setHeader('Content-Range',`bytes */${info.size}`); return reply(416, 'Rango no válido'); }
        status = 206; headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
      }
      headers['Content-Length'] = Math.max(0, end - start + 1);
      res.writeHead(status, headers);
      if (req.method === 'HEAD' || !info.size) return res.end();
      const stream = createReadStream(file, {start, end});
      stream.on('error', () => res.destroy());
      res.on('close', () => stream.destroy());
      stream.pipe(res);
    } catch (error) { reply(['ENOENT','ENOTDIR'].includes(error.code) ? 404 : 500, 'No se pudo cargar el recurso'); }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const {createRuntimeApi}=await import('./runtime-api.mjs');
  const api=await createRuntimeApi();
  setInterval(()=>api.processMail().catch(()=>console.error('MAIL_WORKER_UNAVAILABLE')),60000).unref();
  const reconcileOffers=()=>api.processPartnerOffers().catch(()=>console.error('PARTNER_PRICING_WORKER_UNAVAILABLE'));
  setInterval(reconcileOffers,60000).unref();
  reconcileOffers();
  createApp({api}).listen(Number(process.env.PORT || 3000), '0.0.0.0', () => console.log('La última pieza: servidor listo'));
}
