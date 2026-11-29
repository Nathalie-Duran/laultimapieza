import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {runInNewContext} from 'node:vm';
import {acquisitionReport,attribution,metricKey,withdrawSource} from '../acquisition.mjs';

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
