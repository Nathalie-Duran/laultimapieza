const DAY = 86400000;
export const channels = ['google_org', 'google_pago', 'google', 'instagram', 'youtube', 'invitacion', 'desconocido'];
const routes = ['directa','demo','desconocida'];
// Only these counters may come from the browser. Billing and confirmed
// payments remain exclusively server-side.
export const browserSteps = ['llegada','inicia_demo','oferta','aviso','planes',
  'clic_prologo','sala_espera','duo_inicio','duo_avance','duo_resuelto','pase_tras_duo'];

export function attribution(input) {
  return {
    channel: input?.consent === true && channels.includes(input.channel) ? input.channel : 'desconocido',
    route: input?.consent === true && routes.includes(input.route) ? input.route : 'desconocida'
  };
}
export function metricKey(step, source) {
  const {channel,route}=attribution(source);
  return ['mkt',step,channel,route].join('.');
}
export function withdrawSource(member, now) {
  delete member.orderSources;
  for(const source of Object.values(member.acquisitionSources||{})){
    if(!source.until)source.until=now;
  }
}
export function acquisitionReport(metrics, members, {first, now, since}) {
  const blank = () => Object.fromEntries([...browserSteps,'checkout','firstPaid','renewals'].map(step=>[step,0]));
  const byChannel = Object.fromEntries(channels.map(channel=>[channel,blank()]));
  const byRoute = Object.fromEntries(routes.map(route=>[route,blank()]));
  for(const {event_key, total} of metrics){
    const [prefix,step,channel,route]=event_key.split('.');
    if(prefix!=='mkt'||![...browserSteps,'checkout'].includes(step)||!channels.includes(channel)||!routes.includes(route))continue;
    byChannel[channel][step]+=Number(total);
    byRoute[route][step]+=Number(total);
  }
  const activation={eligible:0,played:0,unknown:0};
  for(const member of members){
    const invoices = [...new Map(member.cycles.filter(c=>c.id && Number.isFinite(c.paidAt) && c.paidAt>0 && c.paidAt<=now && c.amountPaid>0).map(c=>[c.id,c])).values()]
      .sort((a,b)=>a.paidAt-b.paidAt||String(a.id).localeCompare(String(b.id)));
    const firstInvoice = invoices[0];
    for(const invoice of invoices){
      if(invoice.revoked || invoice.paidAt<first)continue;
      const kind=invoice===firstInvoice&&!invoice.renewal?'firstPaid':invoice.renewal?'renewals':null;
      if(!kind)continue;
      const source=member.sources[invoice.subscription];
      const {channel,route}=attribution(source?.until && invoice.paidAt>=source.until?null:source);
      byChannel[channel][kind]++;
      byRoute[route][kind]++;
    }
    if(!firstInvoice || firstInvoice.revoked || firstInvoice.renewal || firstInvoice.paidAt<first-DAY*7 ||
      firstInvoice.paidAt>now-DAY*7)continue;
    const start=firstInvoice.paidAt, end=start+DAY*7;
    if(!since || start<since || member.resetAt>=start || Object.values(member.progress).some(p=>p && !p.startedAt && (p.mode||p.hourStep||p.choice))){activation.unknown++;continue;}
    activation.eligible++;
    if(Object.values(member.progress).some(p=>p?.startedAt>=start && p.startedAt<end))activation.played++;
  }
  return {byChannel,byRoute,activation};
}
