import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {runInNewContext} from 'node:vm';
import {acquisitionReport,attribution,metricKey,withdrawSource} from '../acquisition.mjs';
import {createGameApi} from '../game-api.mjs';
import {readAnalytics} from '../analytics.mjs';

test('el prólogo solo registra etapas con permiso expreso y sin identificar la sala ni enviar cookies',async()=>{
  const script=await readFile(new URL('../web/marketing-medicion.js',import.meta.url),'utf8');
  const listeners={},stored=new Map(),calls=[];
  const ctx={URL,URLSearchParams,location:new URL('https://local.test/?via=invitacion&code=PRIVADO'),
    document:{referrer:'',querySelector:()=>null,querySelectorAll:()=>[],addEventListener:(k,v)=>{listeners[k]=v;}},
    sessionStorage:{getItem:k=>stored.get(k)||null,setItem:(k,v)=>stored.set(k,v),removeItem:k=>stored.delete(k)},
    fetch:async(path,options)=>{calls.push({path,options});return {ok:true};},
    addEventListener:(k,v)=>{listeners[k]=v;}};
  ctx.window=ctx;runInNewContext(script,ctx);
  const click=(medicion,href)=>listeners.click({target:{closest:()=>({dataset:{medicion},href,hasAttribute:()=>false})}});
  const advance=phase=>ctx.MedicionComercial.pareja(phase);
  ctx.MedicionComercial.consent('true');click('prologo');advance('inicio');
  assert.equal(stored.size,0);assert.equal(calls.length,0);
  ctx.MedicionComercial.consent(true);
  click('prologo','https://outside.test/');assert.equal(calls.length,1);
  click('prologo');click('prologo');advance('PRIVADO');advance('constructor');
  advance('sala');advance('sala');
  ctx.location=new URL('https://local.test/pareja/#PRIVADO');
  runInNewContext(script,ctx);
  for(const phase of ['inicio','avance','resuelto']){advance(phase);advance(phase);}
  ctx.location.hash='#suscripcion';listeners.hashchange();listeners.hashchange();
  click('oferta');click('aviso');
  const bodies=calls.map(c=>JSON.parse(c.options.body));
  assert.deepEqual(bodies.map(b=>b.event),['llegada','clic_prologo','sala_espera','inicia_demo','duo_inicio','duo_avance','duo_resuelto','planes','pase_tras_duo','oferta','aviso']);
  assert.ok(calls.every(({path,options})=>path==='/api/metrics'&&options.credentials==='omit'&&options.referrerPolicy==='no-referrer'));
  assert.ok(bodies.every(b=>b.consent===true&&b.channel==='invitacion'&&Object.keys(b).sort().join(',')==='channel,consent,event,route'));
  assert.ok(!JSON.stringify([calls,[...stored.values()]]).includes('PRIVADO'));
  ctx.MedicionComercial.consent(false);advance('inicio');click('prologo');
  assert.equal(calls.length,bodies.length);assert.equal(stored.size,0);
  ctx.location.hash='';
  ctx.MedicionComercial.consent(true);advance('resuelto');
  assert.equal(JSON.parse(calls.at(-1).options.body).event,'duo_resuelto');
  assert.equal(calls.length,bodies.length+2);
});

test('el servidor descarta identificadores, rechaza cobros simulados y protege el informe',async()=>{
  const origin='https://local.test',counts=[];
  const api=createGameApi({origins:[origin],verify:async()=>({userId:'lector',emailVerified:true}),
    withStore:fn=>fn({metric:event=>counts.push(event)})});
  const send=(event,consent)=>api(new Request(origin+'/api/metrics',{method:'POST',headers:{origin,'content-type':'application/json'},
    body:JSON.stringify({event,consent,channel:'dato privado',route:'demo',code:'sala privada'})}));
  for(const consent of [false,'true',null])assert.deepEqual(await (await send('duo_inicio',consent)).json(),{recorded:false});
  for(const step of ['checkout','firstPaid','renewals'])assert.equal((await send(step,true)).status,400);
  assert.equal((await send('duo_inicio',true)).status,200);
  assert.deepEqual(counts,['mkt.duo_inicio.desconocido.demo']);
  assert.equal((await api(new Request(origin+'/api/admin/analytics',{headers:{origin}}))).status,403);
});

test('captación separa cuentas y pagos, no suma por duplicado los recorridos ni convierte renovaciones o revocaciones en altas',async()=>{
  const day=86400000,today=Math.floor(Date.now()/day)*day;
  const dates=n=>new Date(today-n*day).toISOString().slice(0,10);
  const invoice=(id,n,extra={})=>({id,amountPaid:100,paidAt:today-n*day,subscription:'s',...extra});
  const query=async sql=>{
    if(sql.startsWith('SELECT COUNT('))return [{total:0}];
    if(sql.includes('FROM lup_reporting_since'))return [{started_at:today-100*day}];
    if(sql.includes('LEFT(p.created_at,10) AS day_key'))return [{day_key:dates(1),total:6}];
    if(sql.includes('FROM lup_metrics'))return [
      {day_key:dates(8),event_key:'mkt.duo_inicio.instagram.demo',total:11},
      {day_key:dates(5),event_key:'mkt.duo_inicio.instagram.demo',total:3},
      {day_key:dates(2),event_key:'mkt.duo_inicio.youtube.demo',total:2},
      {day_key:dates(1),event_key:'mkt.duo_resuelto.youtube.demo',total:1},
      {day_key:dates(0),event_key:'mkt.checkout.instagram.demo',total:4}];
    if(sql.includes('AS acquisition_sources'))return [
      {cycles:[invoice('a',2),invoice('b',1,{renewal:true})],acquisition_sources:{s:{consent:true,channel:'instagram',route:'demo'}}},
      {cycles:[invoice('c',1,{revoked:true})]},
      {cycles:[invoice('d',10)],progress:{1:{startedAt:today-9*day}}}];
    if(sql.includes('AS verified_cycles'))return [
      [invoice('e',31)],[invoice('f',31,{renewal:true})],[invoice('g',31,{revoked:true})],[]]
      .map((verified_cycles,account_key)=>({account_key,registered_at:today-34*day,verified_cycles}));
    return [];
  };
  const report=await readAnalytics(query,{days:7,billingEnabled:true,stories:[]});
  assert.equal(report.totals.accounts,6);
  const {totals,firstDuoDay,activation}=report.acquisition;
  assert.equal(totals.duo_inicio,5);assert.equal(firstDuoDay,dates(5));
  assert.equal(totals.duo_resuelto,1);assert.equal(totals.checkout,4);
  assert.equal(totals.firstPaid,1);assert.equal(totals.renewals,1);
  assert.deepEqual(activation,{eligible:1,played:1,unknown:0});
  assert.equal(report.activation.accounts,4);assert.equal(report.activation.paid,1);
  const source=await readFile(new URL('../management.js',import.meta.url),'utf8');
  const nodes=new Map();
  function querySelector(selector){
    if(selector==='form')return null;
    if(!nodes.has(selector))nodes.set(selector,{dataset:{},addEventListener(){},setAttribute(){},querySelector,querySelectorAll:()=>[]});
    return nodes.get(selector);
  }
  const window={ClubAccess:{state:{canManage:true}},location:{hash:'#gestion?seccion=captacion'},
    GameAccountBridge:{request:async()=>report}};
  runInNewContext(source,{window,URLSearchParams,document:{getElementById:querySelector}});
  window.ManagementUI.view();window.ManagementUI.mount();
  await new Promise(resolve=>setImmediate(resolve));
  const html=querySelector('[data-mg-acquisition]').innerHTML;
  assert.match(html,/Cuentas creadas<\/dt><dd>6<\/dd>/);
  assert.match(html,/Primeras cuotas cobradas<\/dt><dd>1<\/dd>/);
  assert.match(html,/1 de 4 cuentas/);
  assert.match(html,/max="4" value="1"/);
  assert.doesNotMatch(html,/undefined|NaN|Infinity/);
  assert.match(querySelector('[data-mg-overview]').innerHTML,/data-mg-capture/);
  assert.match(querySelector('.mg-status').textContent,/Actualizado el/);
});

test('el embudo distingue pagos, renovaciones, reintentos y cohortes maduras sin inventar el canal',()=>{
  const day=86400000, now=40*day, first=now-15*day;
  const known={consent:true,channel:'instagram',route:'demo'};
  assert.equal(metricKey('oferta',{...known,channel:'valor-libre'}),'mkt.oferta.desconocido.demo');
  assert.deepEqual(attribution({...known,consent:false}),{channel:'desconocido',route:'desconocida'});
  const invoice=(id,paidAt,extra={})=>({id,paidAt,amountPaid:2995,subscription:'s',renewal:false,...extra});
  const firstInv=invoice('a',now-10*day);
  const base={cycles:[firstInv,firstInv,invoice('b',now-2*day,{renewal:true})],sources:{s:known},progress:{1:{startedAt:firstInv.paidAt+day}}};
  const report=acquisitionReport([{event_key:'mkt.checkout.instagram.demo',total:1},{event_key:'demo_complete',total:5}],[
    base,{...base,cycles:[invoice('c',now-day)],sources:{}},{...base,cycles:[invoice('d',now-8*day,{revoked:true})]},
    {...base,cycles:[invoice('e',now-11*day)],resetAt:now-day}
  ],{first,now,since:day});
  assert.equal(report.byChannel.instagram.firstPaid,2);
  assert.equal(report.byChannel.instagram.checkout,1);
  assert.equal(report.byRoute.demo.renewals,1);
  assert.equal(report.byChannel.desconocido.firstPaid,1);
  assert.deepEqual(report.activation,{eligible:1,played:1,unknown:1});
  const member={...base,acquisitionSources:{s:{...known}},orderSources:{pending:{}}};
  withdrawSource(member,now-5*day);
  withdrawSource(member,now-day);
  assert.equal(member.orderSources,undefined);
  const withdrawn=acquisitionReport([], [{...member,sources:member.acquisitionSources}],{first,now,since:day});
  assert.equal(withdrawn.byChannel.instagram.firstPaid,1);
  assert.equal(withdrawn.byChannel.instagram.renewals,0);
  assert.equal(withdrawn.byChannel.desconocido.renewals,1);
});

test('medición apagada al entrar, solo categorías tras aceptarla, y retirada inmediata',async()=>{
  const script=await readFile(new URL('../web/marketing-medicion.js',import.meta.url),'utf8');
  const counts=[],stored=new Map(),listeners={};
  const ctx={URL,URLSearchParams,location:new URL('https://local.test/?utm_source=instagram&utm_campaign=un-dato-libre'),
    document:{referrer:'',querySelector:()=>null,querySelectorAll:()=>[],addEventListener:(k,v)=>{listeners[k]=v;}},
    sessionStorage:{getItem:k=>stored.get(k)||null,setItem:(k,v)=>stored.set(k,v),removeItem:k=>stored.delete(k)},
    fetch:async(path,options)=>{assert.equal(path,'/api/metrics');counts.push(JSON.parse(options.body));return {ok:true};},
    addEventListener(){}};
  ctx.window=ctx;runInNewContext(script,ctx);
  const link={href:'https://local.test/#alta-club',hasAttribute:k=>k==='data-c87-offer'};
  const click=()=>listeners.click({target:{closest:()=>link}});
  click();assert.equal(counts.length,0);assert.equal(stored.size,0);
  ctx.MedicionComercial.consent(true);ctx.MedicionComercial.demo();click();click();
  assert.deepEqual(counts.map(c=>c.event),['llegada','inicia_demo','oferta','plans_view']);
  assert.ok(counts.every(c=>c.channel==='instagram' && c.consent===true));
  assert.ok(!JSON.stringify(counts).includes('un-dato-libre'));
  assert.equal(counts[2].route,'demo');
  ctx.MedicionComercial.consent(false);click();
  assert.equal(counts.length,4);assert.equal(stored.size,0);
});

test('la atribución de Google separa señales orgánicas, anuncios y fuentes sin desglose', async () => {
  const script = await readFile(new URL('../web/marketing-medicion.js', import.meta.url), 'utf8');
  const cases = [
    ['', 'https://www.google.es/', 'google_org'],
    ['?utm_source=google&utm_medium=organic', '', 'google_org'],
    ['?gclid=MARCADOR_PRIVADO', 'https://www.google.com/', 'google_pago'],
    ['?wbraid=MARCADOR_PRIVADO', '', 'google_pago'],
    ['?utm_source=google&utm_medium=CPC', '', 'google_pago'],
    ['?utm_source=google', '', 'google'],
    ['?utm_campaign=marca', 'https://www.google.com/', 'google'],
    ['', 'https://mail.google.com/', 'google'],
    ['', 'https://www.google.com/maps', 'google'],
    ['', 'https://google.es.ejemplo.test/', 'desconocido']
  ];
  for (const [query, referrer, expected] of cases) {
    const events = [];
    const stored = new Map();
    const ctx = {
      URL, URLSearchParams, location: new URL('https://local.test/' + query),
      document: {referrer, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}},
      sessionStorage: {getItem: k => stored.get(k), setItem: (k,v) => stored.set(k,v), removeItem: k => stored.delete(k)},
      fetch: async (path, options) => { events.push(JSON.parse(options.body)); return {ok:true}; },
      addEventListener() {}
    };
    ctx.window = ctx;
    runInNewContext(script, ctx);
    assert.equal(events.length, 0);
    assert.equal(stored.size, 0);
    ctx.MedicionComercial.consent(true);
    assert.equal(events[0].channel, expected, query + ' ' + referrer);
    assert.ok(!JSON.stringify([events, [...stored.values()]]).includes('MARCADOR_PRIVADO'));
    assert.equal(metricKey('llegada',events[0]), 'mkt.llegada.' + expected + '.directa');
  }
  const channels = ['google', 'google_pago', 'google_org'];
  const metrics = channels.map((channel, index) => ({event_key:'mkt.llegada.' + channel + '.directa',total:index+1}));
  const report = acquisitionReport(metrics, [], {first:0,now:1,since:0});
  assert.deepEqual(channels.map(channel => report.byChannel[channel].llegada), [1,2,3]);
});
