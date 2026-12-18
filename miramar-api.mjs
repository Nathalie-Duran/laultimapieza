import {available,finding,openLetters,verifyMove} from './miramar-edicion.mjs';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

// Each pair shares one short-lived room in this process. Paid seats keep
// a digest of their player's verified ID, never a bearer token or an email.
const rooms = new Map();
const lifespan = 12 * 60 * 60 * 1000;
const maxRooms = 4000, stepsPerNight = 6, lastStep = 12 * stepsPerNight - 1;
const gestureStep = lastStep - stepsPerNight + 1, projectionStep = lastStep - 1;
const validGesture = value => Number.isInteger(value) && value >= 0 && value <= 3;
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const privateChoice=i=>i===11||i===lastStep;
const actions = new Set(['leer','comprobar','create','join','sync','ready','next','signal']);
const digest = value => createHash('sha256').update(value).digest();
const token = () => randomBytes(24).toString('base64url');
function newCode() {
  let code;
  do {
    code = Array.from(randomBytes(10), byte => alphabet[byte & 31]).join('');
  } while (rooms.has(code));
  return code;
}
function expire(now) {
  // Fixed lifetimes keep the map ordered by expiration.
  for (const [code, room] of rooms) {
    if (room.expires > now) break;
    rooms.delete(code);
  }
}
setInterval(() => expire(Date.now()), 60000).unref();

// Bounded token buckets. Invalid guesses never consume either player's allowance.
function quota(capacity, perSecond) {
  let left = capacity, last = 0;
  return now => {
    left = Math.min(capacity, left + Math.max(0, now - last) * perSecond / 1000);
    last = now;
    if (left < 1) return false;
    left--;
    return true;
  };
}
const allowCreate = quota(48, 1), allowGuest = quota(150, 3);
const seat = (key,owner) => ({ hash:digest(key),owner,calls:quota(240, 3),signals:quota(5, .5) });
const emptyReady = () => ({ a:false, b:false });
const emptyChoices = () => ({ a:null, b:null });
const reply = (data, status=200) => Response.json(data, {
  status, headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Authorization',
    ...(status===429 ? {'Retry-After':'2'} : {})}
});
const fail = (status, error) => reply({error},status);
const slowDown = () => fail(429,'Demasiadas solicitudes. Espera unos segundos y vuelve a intentarlo.');
const needsPass = () => fail(402,'Para seguir jugando, cada persona necesita una cuenta con acceso activo.');
const samePlayer = () => fail(409,'Cada persona debe entrar con su propia cuenta.');

// Use the very same identity and billing providers as the account API. Check
// identity before consulting this per-user cache, including on every room poll.
export function createMiramarPass({verify,isAdministrator,withStore,billing,clock=Date.now}){
  const cached=new Map();
  return async request=>{
    if(!request.headers.has('authorization'))return null;
    let user;
    try { user=await verify(request); }
    catch(error){ if(error.status===401||error.status===403)return null; throw error; }
    if(!user?.userId||user.emailVerified!==true)return null;
    const uid=user.userId;
    if(isAdministrator(user))return uid;
    const id=digest(uid).toString('hex');
    let check=cached.get(id);
    if(!check||check.until<=clock()){
      if(cached.size>=4000)cached.delete(cached.keys().next().value);
      // Share concurrent lookups. A transient provider failure never grants
      // access or becomes a cached negative answer.
      check={until:clock()+60000,result:withStore(store=>billing.canPlay({store,uid}))};
      cached.set(id,check);
    }
    try{
      if(await check.result===true)return uid;
      check.until=Math.min(check.until,clock()+4000);
      return null;
    }catch(error){
      if(cached.get(id)===check)cached.delete(id);
      throw error;
    }
  };
}
async function passOwner(request,pase){
  if(!pase||!request.headers.has('authorization'))return null;
  const uid=await pase(request);
  return typeof uid==='string'&&uid.length?digest(uid).toString('hex'):null;
}
function snapshot(room, role, key) {
  const {code,index,phase,ready,history,signal} = room;
  // Clara and Vera choose separately. Never expose a pending answer through sync or signals.
  const choices = privateChoice(index) && phase !== 'done'
    ? {...emptyChoices(),[role]:room.choices[role]} : room.choices;
  return reply({code,token:key,role,index,phase,ready,choices,history,joined:!!room.b,signal});
}
function sameOrigin(request, url) {
  // server.mjs builds a canonical URL even for local requests. Host is the actual authority.
  const host = (request.headers.get('host') || url.host).toLowerCase();
  const origin = request.headers.get('origin');
  if (['www.laultimapieza.es','laultimapieza.es','yxkiqfgt3l.preview.c35.airoapp.ai'].includes(host)) return origin === 'https://' + host;
  if (!/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/.test(host)) return false;
  return origin === 'http://' + host || origin === 'https://' + host;
}
const oversized = Symbol('oversized');
async function payload(request) {
  if (!request.body || request.bodyUsed || request.body.locked) return null;
  const reader = request.body.getReader(), chunks = [];
  let size = 0;
  try {
    for (;;) {
      const {done,value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 1024) {
        reader.cancel().catch(()=>{});
        return oversized;
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch { return null; }
  finally { reader.releaseLock(); }
}

const verified=(room,role)=>room[role].verified===room.index;
function editionCall(data,role,room){
  const {index,action,picks}=data;
  if(!Number.isInteger(index)||index<0||index>lastStep)return fail(400,'Prueba fuera de la historia.');
  if(action==='comprobar'){
    if(!['a','b'].includes(role))return fail(400,'Elige un personaje.');
    const ok=verifyMove(index,role,picks);
    if(ok&&room&&(index>0||['reserva','caja'].includes(picks[0])))room[role].verified=index;
    return reply(ok&&index===0?{ok,found:finding(picks[0])}:{ok});
  }
  if(!available)return fail(503,'La historia está en mantenimiento.');
  const phase=room?.phase??data.phase;
  if(!['play','reveal','done'].includes(phase)||phase==='done'&&index!==lastStep)return fail(400,'Revisa el punto guardado.');
  const from=data.from===Math.floor(index/6)?data.from:0;
  return reply(openLetters(index,phase,room?role:null,from,room?.history));
}
export async function miramarApi(request,pase,confirm=verified) {
  const url = new URL(request.url);
  if(url.pathname==='/api/miramar/pase'){
    if(request.method!=='GET'){
      const res=reply({access:false},405);
      res.headers.set('Allow','GET');
      return res;
    }
    try{ return reply({access:!!await passOwner(request,pase)}); }
    catch{ return reply({access:false},503); }
  }
  if (url.pathname !== '/api/miramar') return fail(404,'Ruta no disponible.');
  if (request.method !== 'POST') {
    const res=fail(405,'Utiliza POST para acceder a la sala.');
    res.headers.set('Allow','POST');
    return res;
  }
  if (!sameOrigin(request,url)) return fail(403,'Abre la sala desde la página del juego.');
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type')||'')) {
    return fail(415,'La solicitud debe enviarse en formato JSON.');
  }
  const data = await payload(request);
  if (data === oversized) return fail(413,'La solicitud es demasiado grande.');
  if (!actions.has(data?.action)) return fail(400,'La acción de juego no es válida.');
  const {action,index,choice,signal} = data;
  const now = Date.now();
  expire(now);
  if((action==='leer'||action==='comprobar')&&!data.code&&!data.token){
    if(index!==0&&!await passOwner(request,pase))return needsPass();
    return editionCall(data,data.role);
  }
  if (action === 'create') {
    if (!Number.isInteger(index) || index < 0 || index > lastStep) return fail(400,'El paso inicial no es válido.');
    if (!allowCreate(now)) return slowDown();
    const owner=index>0?await passOwner(request,pase):null;
    if(index>0&&!owner)return needsPass();
    if (rooms.size >= maxRooms) return fail(503,'Todas las salas están ocupadas. Vuelve a intentarlo más tarde.');
    const code = newCode(), key = token();
    const room = {code,index,expires:Date.now()+lifespan,a:seat(key,owner),b:null,phase:'play',
      ready:emptyReady(),choices:emptyChoices(),history:{},signal:null};
    // Both seats inherit the host's previous chapter decisions on resuming.
    for(let i=0; i<Math.floor(index/stepsPerNight); i++){
      const selected=data.history?.[i];
      if(Number.isInteger(selected)&&selected>=0&&selected<=3)room.history[i]=selected;
    }
    if(index>11&&[0,1].includes(data.history?.clara))room.history.clara=data.history.clara;
    if(index>gestureStep)room.history.gesto=validGesture(data.history?.gesto)?data.history.gesto:1;
    // Permission for the projection belongs to this pair only.
    if(index===lastStep)Object.assign(room.history,{audio:false,foto:false});
    rooms.set(code,room);
    return snapshot(room,'a',key);
  }
  const code = typeof data.code === 'string' ? data.code.replace(/[\s-]/g,'').toUpperCase() : '';
  const room = rooms.get(code);
  if (!room || room.expires <= now) {
    if (!allowGuest(now)) return slowDown();
    return fail(404,'La sala no existe o ha caducado. Comprueba el código o crea otra sala.');
  }
  if (action === 'join') {
    if (!allowGuest(now)) return slowDown();
    const owner=room.index>0?await passOwner(request,pase):null;
    if(room.index>0&&!owner)return needsPass();
    if(owner&&owner===room.a.owner)return samePlayer();
    // The seat claim must be atomic *after* any asynchronous entitlement check.
    if(room.expires<=Date.now()||rooms.get(code)!==room)return fail(404,'La sala ha caducado.');
    if (room.b) return fail(409,'Los dos puestos de esta sala están ocupados.');
    const key = token();
    room.b = seat(key,owner);
    return snapshot(room,'b',key);
  }
  const key = data.token;
  const hash = typeof key === 'string' && key.length === 32 ? digest(key) : null;
  const role = hash && timingSafeEqual(hash,room.a.hash) ? 'a'
    : hash && room.b && timingSafeEqual(hash,room.b.hash) ? 'b' : null;
  if (!role) return allowGuest(now) ? fail(403,'El acceso a este puesto no es válido.') : slowDown();
  if (!room[role].calls(now)) return slowDown();
  // Only the first puzzle and its reveal are public. Use the actual room index,
  // including when sync omits the index or a client submits a stale one.
  if(room.index>0||action==='next'){
    const owner=await passOwner(request,pase);
    if(!owner)return needsPass();
    if(room.expires<=Date.now()||rooms.get(code)!==room)return fail(404,'La sala ha caducado.');
    if(room[role].owner&&room[role].owner!==owner)return fail(403,'Este puesto pertenece a otra cuenta.');
    if(room[role==='a'?'b':'a']?.owner===owner)return samePlayer();
    if(room.index===0&&index===0&&room.phase==='reveal')room[role].owner=owner;
  }
  if (action === 'sync') return snapshot(room,role,key);
  if (action==='leer'&&index===room.index)return editionCall(data,role,room);
  if (room.phase === 'done') return fail(409,'Esta partida ya ha terminado.');
  if (index !== room.index) return fail(409,'El paso ha cambiado. Sincroniza la partida.');
  if(action==='comprobar'&&room.phase==='play')return editionCall(data,role,room);
  if(action==='comprobar'||action==='leer')return fail(409,'Actualiza la partida.');
  if (action === 'signal') {
    if (![1,2,3].includes(signal)) return fail(400,'Elige una de las tres señales disponibles.');
    if (!room[role].signals(now)) return slowDown();
    room.signal = {role,id:signal,at:Math.max(now,(room.signal?.at || 0)+1)};
    return snapshot(room,role,key);
  }
  if (action === 'ready') {
    if (room.phase !== 'play') return fail(409,'Ya podéis leer el desenlace de este paso.');
    if(!confirm(room,role))return fail(409,'Comprueba primero tu parte de la prueba.');
    room.ready[role] = true;
    if (room.ready.a && room.ready.b) {
      room.phase = 'reveal';
      room.ready = emptyReady();
    }
  } else {
    if (room.phase !== 'reveal') return fail(409,'Antes de continuar, debéis resolver el paso los dos.');
    const nightEnds = (index+1) % stepsPerNight === 0;
    if (index===gestureStep && role==='a') {
      const {gesto=1}=data;
      if (!validGesture(gesto)) return fail(400,'Elige uno de los cuatro gestos.');
      room.history.gesto=gesto;
    }
    if (index===projectionStep) {
      const {audio=false,foto=false}=data;
      if (typeof audio!=='boolean'||typeof foto!=='boolean')return fail(400,'Revisa el permiso del audio y de la fotografía.');
      room[role].projection={audio,foto};
    }
    if (nightEnds) {
      if(index===11&&![0,1].includes(choice))return fail(400,'Elige qué hacer con tu foto.');
      if (index===lastStep && ![0,1,2].includes(choice)) return fail(400,'Elige una de las tres decisiones.');
      if (!Number.isInteger(choice) || choice < 0 || choice > 3) return fail(400,'Elige una de las cuatro decisiones.');
      room.choices[role] = choice;
    }
    room.ready[role] = true;
    if (room.ready.a && room.ready.b && (privateChoice(index) || room.choices.a === room.choices.b)) {
      if(index===projectionStep){
        const a=room.a.projection,b=room.b.projection;
        room.history.audio=a.audio&&b.audio;
        room.history.foto=a.foto&&b.foto;
        delete room.a.projection;
        delete room.b.projection;
      }
      if (nightEnds) room.history[Math.floor(index/stepsPerNight)] = room.choices.a;
      if(index===11){room.history.clara=room.choices.a;room.history[1]=room.choices.b;}
      if (index===lastStep) room.history.vera=room.choices.b;
      room.phase = index === lastStep ? 'done' : 'play';
      if (index !== lastStep) room.index++;
      room.ready = emptyReady();
      room.choices = emptyChoices();
      room.signal = null;
    }
  }
  return snapshot(room,role,key);
}
