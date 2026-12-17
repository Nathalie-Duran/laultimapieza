import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

// Each pair shares one short-lived room in this process. No accounts, IPs or free text.
const rooms = new Map();
const lifespan = 12 * 60 * 60 * 1000;
const maxRooms = 4000, stepsPerNight = 6, lastStep = 12 * stepsPerNight - 1;
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const actions = new Set(['create','join','sync','ready','next','signal']);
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
const seat = key => ({ hash:digest(key), calls:quota(240, 3), signals:quota(5, .5) });
const emptyReady = () => ({ a:false, b:false });
const emptyChoices = () => ({ a:null, b:null });
const reply = (data, status=200) => Response.json(data, {
  status, headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
    ...(status===405 ? {Allow:'POST'} : {}), ...(status===429 ? {'Retry-After':'2'} : {})}
});
const fail = (status, error) => reply({error},status);
const slowDown = () => fail(429,'Demasiadas solicitudes. Espera unos segundos y vuelve a intentarlo.');
function snapshot(room, role, key) {
  const {code,index,phase,ready,choices,history,signal} = room;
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

export async function miramarApi(request) {
  const url = new URL(request.url);
  if (url.pathname !== '/api/miramar') return fail(404,'Ruta no disponible.');
  if (request.method !== 'POST') return fail(405,'Utiliza POST para acceder a la sala.');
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
  // All mutations below are synchronous, including the claim on the second seat.
  if (action === 'create') {
    if (!Number.isInteger(index) || index < 0 || index > lastStep) return fail(400,'El paso inicial no es válido.');
    if (!allowCreate(now)) return slowDown();
    if (rooms.size >= maxRooms) return fail(503,'Todas las salas están ocupadas. Vuelve a intentarlo más tarde.');
    const code = newCode(), key = token();
    const room = {code,index,expires:now+lifespan,a:seat(key),b:null,phase:'play',
      ready:emptyReady(),choices:emptyChoices(),history:{},signal:null};
    // Both seats inherit the host's previous chapter decisions on resuming.
    for(let i=0; i<Math.floor(index/stepsPerNight); i++){
      const selected=data.history?.[i];
      if(Number.isInteger(selected)&&selected>=0&&selected<=3)room.history[i]=selected;
    }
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
    if (room.b) return fail(409,'Los dos puestos de esta sala están ocupados.');
    const key = token();
    room.b = seat(key);
    return snapshot(room,'b',key);
  }
  const key = data.token;
  const hash = typeof key === 'string' && key.length === 32 ? digest(key) : null;
  const role = hash && timingSafeEqual(hash,room.a.hash) ? 'a'
    : hash && room.b && timingSafeEqual(hash,room.b.hash) ? 'b' : null;
  if (!role) return allowGuest(now) ? fail(403,'El acceso a este puesto no es válido.') : slowDown();
  if (!room[role].calls(now)) return slowDown();
  if (action === 'sync') return snapshot(room,role,key);
  if (room.phase === 'done') return fail(409,'Esta partida ya ha terminado.');
  if (index !== room.index) return fail(409,'El paso ha cambiado. Sincroniza la partida.');
  if (action === 'signal') {
    if (![1,2,3].includes(signal)) return fail(400,'Elige una de las tres señales disponibles.');
    if (!room[role].signals(now)) return slowDown();
    room.signal = {role,id:signal,at:Math.max(now,(room.signal?.at || 0)+1)};
    return snapshot(room,role,key);
  }
  if (action === 'ready') {
    if (room.phase !== 'play') return fail(409,'Ya podéis leer el desenlace de este paso.');
    room.ready[role] = true;
    if (room.ready.a && room.ready.b) {
      room.phase = 'reveal';
      room.ready = emptyReady();
    }
  } else {
    if (room.phase !== 'reveal') return fail(409,'Antes de continuar, debéis resolver el paso los dos.');
    const nightEnds = (index+1) % stepsPerNight === 0;
    if (nightEnds) {
      if (!Number.isInteger(choice) || choice < 0 || choice > 3) return fail(400,'Elige una de las cuatro decisiones.');
      room.choices[role] = choice;
    }
    room.ready[role] = true;
    if (room.ready.a && room.ready.b && room.choices.a === room.choices.b) {
      if (nightEnds) room.history[Math.floor(index/stepsPerNight)] = room.choices.a;
      room.phase = index === lastStep ? 'done' : 'play';
      if (index !== lastStep) room.index++;
      room.ready = emptyReady();
      room.choices = emptyChoices();
      room.signal = null;
    }
  }
  return snapshot(room,role,key);
}
