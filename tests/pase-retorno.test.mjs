import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createContext, runInContext} from 'node:vm';
import {shop as editions} from '../series.mjs';

const scripts=await Promise.all(['membership-flow','experience-actions'].map(file=>
  readFile(new URL('../web/'+file+'.js',import.meta.url),'utf8')));

const offerPolicy={percentOff:50,regularAmountCents:2995,amountCents:null,currency:'eur'};
const catalogs=await Promise.all(['valdemar-catalog','mundos-catalogo'].map(name=>readFile(new URL('../web/'+name+'.js',import.meta.url),'utf8')));

async function storefront(salesOpen=true,partnerOffer=offerPolicy,links={}){
  let signedIn=false, opened=[];
  const clickHandlers=[], requests=[];
  const location={hash:'#planes',search:'',assign(url){this.destination=url;}};
  const bridge={
    isSignedIn:()=>signedIn, render(){}, toast(){},
    async request(path,payload){requests.push({path,...payload});return {url:'https://checkout.stripe.com/pay/test'};}
  };
  const page=createContext({location,URL,URLSearchParams,GameAccountBridge:bridge,
    history:{replaceState(_state,_title,url){location.hash=new URL(url,'https://ejemplo.test/suscripcion/').hash;}},
    document:{body:{dataset:{}},addEventListener(type,handler){if(type==='click')clickHandlers.push(handler);}},
    AccountUI:{open(mode){opened.push(mode);}},ValdemarCatalog:{items:[]},addEventListener(){},
    fetch:async()=>({ok:true,json:async()=>({checkoutAvailable:salesOpen,partnerOffer,...links})})});
  page.window=page;
  for(const script of [...catalogs,...scripts])runInContext(script,page);
  await new Promise(resolve=>setImmediate(resolve));
  return {
    page,location,requests,opened:()=>opened.length,openedMode:()=>opened.at(-1),
    login(nextSeason,personalOffer){
      signedIn=true;
      page.ClubAccess.set({partnerOffer:personalOffer,seasonAccess:{seasons:[],nextPurchase:{number:nextSeason,remainingCycles:3}}});
    },
    async click(season){
      const button={dataset:{action:'billing-checkout',season:String(season),plan:'four-boards-v1'},disabled:false};
      const target={closest(selector){return selector==='[data-action]'?button:null;}};
      for(const fn of clickHandlers)await fn({target});
    }
  };
}

test('Entrar desde el pase recupera su resumen y espera a la confirmación para abrir Stripe',async()=>{
  const shop=await storefront();
  await shop.click(1);
  assert.equal(shop.opened(),1);
  assert.equal(shop.openedMode(),'register');
  assert.equal(shop.location.hash,'#planes?revisar=1');
  assert.match(shop.page.ClubAccess.plans(),/data-action="auth-login">Entrar para revisar mi suscripción/);
  assert.doesNotMatch(shop.page.ClubAccess.plans(),/data-action="billing-checkout"/);
  shop.login(1);
  assert.match(shop.page.ClubAccess.plans(),/Revisa tu suscripción/);
  assert.equal(shop.requests.length,0);
  await shop.click(1);
  assert.match(shop.page.ClubAccess.plans(),/data-plan="four-boards-v1"/);
  assert.deepEqual(shop.requests,[{path:'/api/billing/checkout',season:1,plan:'four-boards-v1'}]);
  assert.equal(shop.location.destination,'https://checkout.stripe.com/pay/test');
});
test('El alta por correo mantiene la revisión del pase y el acceso normal conserva su formulario',async()=>{
  const source=await readFile(new URL('../web/account-ui.js',import.meta.url),'utf8');
  const handlers=new Map(),location={hash:'#planes?revisar=1'};
  let modal='',notify,focused=false;
  const auth={ready:Promise.resolve(true),returnRoute:()=>location.hash,subscribe(fn){notify=fn;},
    async register(){this.user={uid:'persona',email:'prueba@example.test',emailVerified:false};}};
  const page=createContext({location,AccountAccess:auth,addEventListener(){},
    FormData:class {get(key){return {name:'Ada',email:'prueba@example.test',password:'solo-para-un-test'}[key];}},
    document:{addEventListener(key,fn){handlers.set(key,fn);},querySelector:()=>null,
      getElementById(){return {focus(){focused=true;}};}}});
  page.window=page;
  runInContext(source,page);
  await page.AccountUI.start({cloud(){},loading(){},reset(){},render(){},async load(){},close(){},toast(){},modal(html){modal=html;}});
  page.AccountUI.open('register');
  assert.match(modal,/Crea tu cuenta para suscribirte/);
  assert.match(modal,/Crear mi cuenta y continuar/);
  assert.match(modal,/Ya tengo cuenta/);
  const submit={disabled:false};
  await handlers.get('submit')({preventDefault(){},target:{id:'account-form',dataset:{mode:'register'},querySelector:()=>submit}});
  assert.match(modal,/Confirma tu correo/);
  assert.match(modal,/revisar tu suscripción antes del pago/);
  location.hash='#perfil';
  auth.user.emailVerified=true;
  await notify(auth.user);
  assert.equal(location.hash,'#planes?revisar=1');
  assert.equal(focused,true);
  location.hash='#perfil';
  page.AccountUI.open();
  assert.match(modal,/Entra en tu cuenta/);
});

test('Cambiar entre acceso, alta y recuperación conserva el correo y descarta la contraseña',async()=>{
  const source=await readFile(new URL('../web/account-ui.js',import.meta.url),'utf8');
  const location={hash:'',pathname:'/valdemar/01/'};
  let html='',fields;
  const document={
    addEventListener(){},
    querySelector(selector){
      if(!fields||!['#modal[open] #account-form','#modal #account-form'].includes(selector))return null;
      return {elements:{namedItem:name=>fields[name]}};
    }
  };
  const page=createContext({location,document,addEventListener(){},AccountAccess:{ready:Promise.resolve(true),subscribe(){}}});
  page.window=page;
  runInContext(source,page);
  await page.AccountUI.start({cloud(){},loading(){},modal(value){
    html=value;
    fields={email:{value:''}};
    if(html.includes('name="password"')){
      fields.password={value:''};
      fields.remember={checked:false};
    }
  }});
  page.AccountUI.open();
  assert.match(html,/autocomplete="current-password"/);
  fields.email.value='jugadora@example.test';
  fields.password.value='solo-para-el-test';
  fields.remember.checked=true;
  page.AccountUI.open('register');
  assert.equal(fields.email.value,'jugadora@example.test');
  assert.equal(fields.password.value,'');
  assert.equal(fields.remember.checked,true);
  assert.match(html,/autocomplete="new-password"/);
  page.AccountUI.open('reset');
  assert.equal(fields.email.value,'jugadora@example.test');
  assert.equal(fields.password,undefined);
  assert.match(html,/Volver a iniciar sesión/);
  page.AccountUI.open();
  assert.equal(fields.email.value,'jugadora@example.test');
  assert.equal(fields.password.value,'');
  assert.equal(location.pathname,'/valdemar/01/');
  assert.equal(location.hash,'');
});

test('El enlace de revisión respeta tanto la temporada elegible como la preapertura',async()=>{
  const active=await storefront();
  await active.click(1);
  active.login(2);
  assert.doesNotMatch(active.page.ClubAccess.plans(),/Revisa tu suscripción/);
  assert.match(active.page.ClubAccess.plans(),/Suscribirme/);
  const waiting=await storefront(false);
  await waiting.click(1);
  assert.equal(waiting.opened(),0);
  waiting.location.hash='#planes?revisar=1';
  waiting.login(1);
  assert.match(waiting.page.ClubAccess.plans(),/Avisarme de la apertura/);
  assert.doesNotMatch(waiting.page.ClubAccess.plans(),/data-action="billing-checkout"/);
  assert.equal(waiting.requests.length,0);
});

test('Las condiciones, privacidad y desistimiento acompañan la oferta aunque esté cerrada o cargando',async()=>{
  for(const availability of [false,true,null]){
    const shop=await storefront(availability);
    for(const hash of ['#planes','#alta-club']){
      shop.location.hash=hash;
      const html=shop.page.ClubAccess.plans();
      for(const url of ['/condiciones.html','/privacidad.html','/desistimiento.html'])assert.ok(html.includes('href="'+url+'"'));
    }
  }
  const shop=await storefront(true,offerPolicy,{termsUrl:'https://ejemplo.test/terminos',privacyUrl:'javascript:alert(1)'});
  assert.match(shop.page.ClubAccess.plans(),/href="https:\/\/ejemplo\.test\/terminos"/);
  assert.match(shop.page.ClubAccess.plans(),/href="\/privacidad\.html"/);
});

test('La ayuda y la retirada del aviso están disponibles sin contratar',async()=>{
  for(const salesOpen of [false,true]){
    const shop=await storefront(salesOpen);
    shop.location.hash='#planes?seccion=preguntas';
    const faq=shop.page.ClubAccess.plans();
    assert.match(faq,/<h1[^>]*>Preguntas frecuentes<\/h1>/);
    assert.match(faq,/href="\/privacidad.html"/);
    assert.doesNotMatch(faq,/data-action="billing-checkout"/);
    shop.location.hash='#planes?gestion=aviso';
    assert.match(shop.page.ClubAccess.plans(),/Este navegador no conserva el resguardo/);
    shop.login(1);
    assert.match(shop.page.ClubAccess.plans(),/Retirar los avisos de mi correo verificado/);
    assert.equal(shop.requests.length,0);
  }
});

test('La cuota muestra cuatro juegos enlazados y tres bloques en la temporada',async()=>{
  const shop=await storefront(false);
  const guest=shop.page.ClubAccess.plans();
  assert.deepEqual([...guest.matchAll(/class="pase-bloque-juegos">Juegos<\/span><strong>([\d–]+)<\/strong>/g)].map(match=>match[1]),['1–4','5–8','9–12']);
  assert.match(guest,/Suscripción mensual<\/p><h1>Cuatro noches, <em>dos miradas/);
  assert.match(guest,/Cuatro casos por cuota\.<\/strong> Investigad desde dos pantallas/);
  assert.match(guest,/<picture class="pase-escenario">/);
  assert.equal((guest.match(/class="pase-cartela"/g)||[]).length,4);
  assert.match(guest,/href="\/#tableros">Ver las temporadas/);
  for(const id of ['01','02','03','04'])assert.ok(guest.includes('href="/valdemar/'+id+'/"'));
  assert.match(guest,/El club de las coartadas/);
  assert.match(guest,/La cena de mañana/);
  assert.match(guest,/<h2 id="pase-juegos">Tu primer mes<\/h2>/);
  assert.match(guest,/automáticamente al abonar los 48 juegos/);
  assert.match(guest,/Ya tengo cuenta · Entrar/);
  assert.equal((guest.match(/29,95 €/g)||[]).length,1);
  assert.match(guest,/por persona al mes · IVA incluido/);
  assert.match(guest,/href="\/#alta-club"/);
  assert.doesNotMatch(guest,/class="pase-preguntas"|data-notice="join"|pase-peliculas/);
  shop.login(1);
  assert.match(shop.page.ClubAccess.plans(),/Volver a mis partidas/);
  for(const [index,world] of ['expedicion','umbravia','necropolis'].entries()){
    shop.login(index+2);
    const page=shop.page.ClubAccess.plans();
    for(let id=1;id<=4;id++)assert.ok(page.includes('href="/#'+world+'?lugar='+id+'&amp;seccion=ficha"'));
  }
});

test('las 12 cuotas muestran las 48 historias con su portada, ficha y ocho escenas',async()=>{
  const shop=await storefront();
  shop.login(1);
  assert.equal(editions.length,48);
  for(let month=1;month<=12;month++){
    const number=Math.ceil(month/3), block=(month-1)%3+1;
    shop.page.ClubAccess.set({seasonAccess:{seasons:[],nextPurchase:{number,blocks:[block]}}});
    const page=shop.page.ClubAccess.plans();
    const cards=[...page.matchAll(/<li><a href="([^"]+)"><img src="([^"]+)"[^>]*><div class="pase-cartela"><small>Juego (\d+) · 8 escenas<\/small><strong>([^<]+)<\/strong><p>([^<]+)<\/p>/g)];
    assert.equal(cards.length,4,'mes '+month);
    for (const [index,[,url,image,id,title,premise]] of cards.entries()){
      const item=editions[(month-1)*4+index];
      assert.equal(Number(id),item.id);
      assert.equal(title,item.title);
      assert.equal(image,item.art);
      assert.equal(premise,item.hook);
      assert.ok(page.includes(item.world));
      assert.equal(url,number===1?'/valdemar/'+id+'/':'/#'+item.slug+'?lugar='+(item.id-(number-1)*12)+'&amp;seccion=ficha');
    }
  }
});

test('alta, gestión y preguntas muestran solo las acciones del destino',async()=>{
  const waiting=await storefront(false);
  waiting.location.hash='#alta-club';
  assert.match(waiting.page.ClubAccess.plans(),/data-notice="join"/);
  assert.doesNotMatch(waiting.page.ClubAccess.plans(),/pase-recorrido|pase-preguntas|billing-checkout/);
  waiting.location.hash='#suscripcion';
  assert.match(waiting.page.ClubAccess.plans(),/data-action="auth-login"/);
  assert.doesNotMatch(waiting.page.ClubAccess.plans(),/data-notice|pase-recorrido/);
  waiting.login(1);
  waiting.page.ClubAccess.set({ownAccess:true,hasCustomer:true,seasonAccess:{seasons:[]}});
  assert.match(waiting.page.ClubAccess.plans(),/data-action="billing-portal"/);
  assert.doesNotMatch(waiting.page.ClubAccess.plans(),/pase-recorrido|billing-checkout/);
  waiting.location.hash='#planes?seccion=preguntas';
  const faq=waiting.page.ClubAccess.plans();
  assert.match(faq,/<h2>Juego en pareja<\/h2>/);
  assert.match(faq,/<h2>Desbloqueos y llaves<\/h2>/);
  waiting.location.hash='#desafios';
  assert.equal(waiting.page.ClubAccess.banner(),'');
  waiting.page.ClubAccess.set({role:'admin',canManage:true});
  assert.match(waiting.page.ClubAccess.banner(),/Acceso editorial/);
  assert.doesNotMatch(waiting.page.ClubAccess.banner(),/<a\b/);
});

test('El primer cobro y la recontratación siempre muestran el precio íntegro',async()=>{
  const policy={percentOff:50,regularAmountCents:2995,amountCents:null,currency:'eur'};
  const shop=await storefront(true,policy);
  assert.match(shop.page.ClubAccess.plans(),/La primera cuota se cobra al contratar/);
  for(const status of ['no_partner','saved','eligible']){
    shop.login(1,{...policy,status,eligible:status==='eligible'});
    const quote=shop.page.ClubAccess.plans();
    assert.match(quote,/29,95 €<\/strong> <span>por persona al mes/);
    assert.match(quote,/próxima renovación/);
    assert.doesNotMatch(quote,/data-partner-offer|Tu próxima renovación tiene|14,9[78]/);
    await shop.click(1);
    assert.deepEqual(shop.requests.at(-1),{path:'/api/billing/checkout',season:1,plan:'four-boards-v1'});
  }
  shop.page.ClubAccess.set({ownAccess:true,hasCustomer:true,partnerOffer:{...policy,status:'eligible',eligible:true},
    seasonAccess:{seasons:[{number:1,paidBlocks:[1],completed:2,finishAccess:false}],nextPurchase:null}});
  const quote=shop.page.ClubAccess.plans();
  assert.match(quote,/Tu próxima renovación tiene un 50 %/);
  assert.match(quote,/suscripción personal activa/);
  assert.doesNotMatch(quote,/data-action="billing-checkout"|14,9[78]/);
  const waiting=await storefront(false,policy);
  waiting.login(1,{...policy,status:'eligible',eligible:true});
  assert.match(waiting.page.ClubAccess.plans(),/contratación aún está cerrada/);
  assert.doesNotMatch(waiting.page.ClubAccess.plans(),/data-action="billing-checkout"/);
});

test('La vuelta de Stripe abre el siguiente juego disponible solo cuando el pago está confirmado',async()=>{
  const shop=await storefront();
  shop.login(1);
  shop.location.hash='#planes?checkout=complete';
  const pending=shop.page.ClubAccess.plans();
  assert.match(pending,/Estamos comprobando tu pase/);
  assert.match(pending,/href="\/#perfil"/);
  assert.doesNotMatch(pending,/Tu pase está activo/);
  shop.page.ClubAccess.set({ownAccess:true,canPlay:true});
  assert.match(shop.page.ClubAccess.plans(),/Tu pase está activo/);
  assert.match(shop.page.ClubAccess.plans(),/href="\/#casos">Ver mis juegos/);
  shop.page.ClubAccess.set({ownAccess:true,seasonAccess:{availableCases:[1,2,3,4],completed:[]}});
  assert.match(shop.page.ClubAccess.plans(),/href="\/#valdemar-jugar\?id=1">Empezar Mi más sentido pésame/);
  shop.page.ClubAccess.set({ownAccess:true,seasonAccess:{availableCases:[1,2,3,4,5],completed:[1,2,3,4]}});
  assert.match(shop.page.ClubAccess.plans(),/href="\/#valdemar-jugar\?id=5">Abrir El peso del aplauso/);
  shop.page.ClubAccess.set({ownAccess:true,seasonAccess:{availableCases:[12,13],completed:[12]}});
  assert.match(shop.page.ClubAccess.plans(),/href="\/#mundos-jugar\?id=13">Abrir Se vende un minuto suelto/);
  shop.page.ClubAccess.set({ownAccess:true,seasonAccess:{availableCases:[1,2],completed:[1,2]}});
  assert.match(shop.page.ClubAccess.plans(),/href="\/#casos">Ver mis juegos/);
  assert.deepEqual(shop.requests,[]);
});

test('La renovación muestra títulos confirmados del próximo bloque en Mi suscripción',async()=>{
  const shop=await storefront();
  shop.login(1);
  shop.location.hash='#suscripcion';
  const at=Date.UTC(2090,0,10,23,30);
  const member={ownAccess:true,renewal:{status:'active'},seasonAccess:{seasons:[]},nextRenewalAt:at};
  const current=nextUnlock=>{shop.page.ClubAccess.set({...member,nextUnlock});return shop.page.ClubAccess.plans();};
  assert.match(current({at,caseIds:[5,6,7,8]}),/11 de enero de 2090/);
  for(const id of [5,6,7,8])assert.ok(current({at,caseIds:[5,6,7,8]}).includes(shop.page.ValdemarCatalog.get(id).title));
  assert.match(current({at,caseIds:[13,14,15,16]}),/Se vende un minuto suelto/);
  for(const unlock of [null,{at,caseIds:[101]},{at:at+1,caseIds:[5,6,7,8]}])assert.doesNotMatch(current(unlock),/Juegos de la próxima cuota/);
  shop.page.ClubAccess.set({...member,renewal:{status:'scheduled'},nextUnlock:{at,caseIds:[5,6,7,8]}});
  assert.doesNotMatch(shop.page.ClubAccess.plans(),/Juegos de la próxima cuota/);
});

test('La ayuda separa la elección mutua del papel y de la renovación',async()=>{
  const shop=await storefront(false);
  shop.location.hash='#planes?seccion=preguntas';
  const html=shop.page.ClubAccess.plans();
  assert.match(html,/En la demo La cinta 87 podéis jugar sin cuenta desde dos dispositivos/);
  assert.ok(html.includes('href="/pareja/?caso=87">Jugar en pareja'));
  assert.match(html,/crea la sala y la otra entra con el código/);
  assert.match(html,/En las aventuras del pase, cada persona entra con su propia cuenta/);
  assert.match(html,/Cada caso tiene dos escenas de prólogo y seis de continuación/);
  assert.match(html,/<summary>¿Cómo se reparten los papeles en las aventuras del pase\?/);
  assert.match(html,/un solo compañero a la vez/);
  assert.match(html,/primero que pulsa «En pareja» en ese caso lleva el papel 1/);
  assert.match(html,/pulsa «En pareja», recibe el papel 2/);
  assert.match(html,/primera cuota personal es de 29,95/);
  assert.match(html,/ambos tenéis una suscripción personal activa/);
  assert.match(html,/facturas ya emitidas conservan su importe/);
  assert.match(html,/href="\/#perfil\?seccion=pareja">Elegir a mi compañero/);
  assert.match(html,/href="\/#perfil\?seccion=pareja">Gestionar mi compañero/);
  assert.doesNotMatch(html,/correo.*otro para ese caso|elegir una pareja distinta|acepta desde su perfil/);
  shop.location.hash='#planes';
  assert.match(shop.page.ClubAccess.plans(),/59,90 € entre ambos/);
  assert.doesNotMatch(shop.page.ClubAccess.plans(),/href="\/#perfil\?seccion=pareja">Elegir a mi compañero/);
  shop.login(1);
  assert.match(shop.page.ClubAccess.plans(),/href="\/#perfil\?seccion=pareja">Ver mi compañero de juego/);
  shop.page.Colecciones={menu:()=>''};
  shop.page.ClubAccess.set({role:'admin'});
  assert.match(shop.page.ClubAccess.plans(),/href="\/#perfil\?seccion=pareja">Ver mi compañero de juego/);
});

test('El catálogo abonado, el plan antiguo y el acceso editorial no ofrecen otra compra',async()=>{
  const shop=await storefront(true);
  shop.login(1);
  const seasons=Array.from({length:4},(_,index)=>({number:index+1,paidBlocks:[1,2,3],previousReady:index===0,completed:0,finishAccess:false}));
  for(const ownAccess of [true,false]){
    shop.page.ClubAccess.set({ownAccess,hasCustomer:true,partnerOffer:{status:'eligible',eligible:true},seasonAccess:{seasons,nextPurchase:null,billingPlan:'four-boards-v1'}});
    for(const target of ['#planes','#suscripcion']){
      shop.location.hash=target;
      const page=shop.page.ClubAccess.plans();
      assert.match(page,/catálogo (está )?abonado|Catálogo abonado/i);
      assert.doesNotMatch(page,/billing-checkout|Tu próxima renovación tiene|data-notice="join"/);
    }
  }
  shop.location.hash='#planes';
  shop.page.ClubAccess.set({ownAccess:true,seasonAccess:{seasons:[seasons[0]],billingPlan:'season'}});
  assert.match(shop.page.ClubAccess.plans(),/cobros de este pase de temporada han terminado/);
  shop.page.ClubAccess.set({role:'admin'});
  assert.match(shop.page.ClubAccess.plans(),/48 juegos abiertos/);
  assert.doesNotMatch(shop.page.ClubAccess.plans(),/billing-checkout|data-notice|Suscribirme/);
});

test('el acceso editorial da prioridad a jugar y solo ofrece facturas cuando se conoce el cliente',async()=>{
  const shop=await storefront(false);
  shop.login(1);
  shop.location.pathname='/suscripcion/';shop.location.hash='';
  shop.page.ClubAccess.set({role:'admin',hasCustomer:false});
  assert.equal(shop.page.ClubAccess.banner(),'');
  for(const hash of ['','#planes','#suscripcion']){
    shop.location.hash=hash;
    const page=shop.page.ClubAccess.plans();
    assert.match(page,/<h1>48 juegos abiertos<\/h1>/);
    for(const href of ['/#casos','/#archivo','/#tableros','/#perfil?seccion=pareja'])assert.ok(page.includes('href="'+href+'"'));
    assert.match(page,/acceso editorial es gratuito/);
    assert.doesNotMatch(page,/billing-portal|data-renewal="review"|billing-checkout/);
  }
  shop.page.ClubAccess.set({role:'admin',hasCustomer:true,renewal:{status:'scheduled'}});
  assert.match(shop.page.ClubAccess.plans(),/data-action="billing-portal"/);
  assert.match(shop.page.ClubAccess.plans(),/Baja programada/);
});

test('Una configuración sin disponibilidad confirmada ofrece reintentar y conserva la demo',async()=>{
  const shop=await storefront(null);
  assert.equal(shop.page.ClubAccess.salesState,'unknown');
  assert.match(shop.page.ClubAccess.plans(),/Volver a consultar/);
  assert.match(shop.page.ClubAccess.plans(),/href="\/cinta-87.html"/);
  assert.doesNotMatch(shop.page.ClubAccess.plans(),/billing-checkout|Avisarme de la apertura/);
});

test('Al retomar, el resumen corresponde al bloque que se puede abonar',async()=>{
  const shop=await storefront(true);
  shop.login(2);
  shop.page.ClubAccess.set({seasonAccess:{seasons:[{number:2,paidBlocks:[1],previousReady:true,completed:4}],nextPurchase:{number:2,blocks:[2,3],remainingCycles:2}}});
  const page=shop.page.ClubAccess.plans();
  assert.match(page,/Tus juegos del mes 5/);
  assert.match(page,/href="\/#expedicion\?lugar=5&amp;seccion=ficha"/);
  assert.doesNotMatch(page,/href="\/valdemar\/01\//);
});

test('Portada y pase comparten la disponibilidad y la tarifa general configurada',async()=>{
  for(const open of [true,false]){
    const shop=await storefront(open,offerPolicy);
    assert.equal(shop.page.ClubAccess.salesState,open?'open':'waitlist');
    assert.equal(shop.page.ClubAccess.price,'29,95 €');
    assert.ok(shop.page.ClubAccess.plans().includes('<strong>'+shop.page.ClubAccess.price+'</strong>'));
  }
});

test('Mi suscripción identifica la baja, los avisos y las facturas con acciones distintas',async()=>{
  const shop=await storefront(false);shop.login(1);shop.location.hash='#suscripcion';
  const member={ownAccess:true,hasCustomer:true,seasonAccess:{seasons:[],billingPlan:'four-boards-v1'}};
  shop.page.ClubAccess.set({...member,renewal:{status:'active'}});
  const active=shop.page.ClubAccess.plans();
  assert.match(active,/data-renewal="review">Dar de baja mi suscripción/);
  assert.match(active,/billing-portal">Ver facturas y métodos de pago/);
  assert.match(active,/Gestionar avisos de apertura/);
  assert.doesNotMatch(active,/Confirmar la baja/);
  for(const [status,label] of [['scheduled','Baja programada'],['ended','Suscripción finalizada']]){
    shop.page.ClubAccess.set({...member,renewal:{status,effectiveAt:1805000000000}});
    const page=shop.page.ClubAccess.plans();
    assert.ok(page.includes(label));assert.match(page,/data-renewal="review"/);
  }
  for(const account of [{hasCustomer:false},{...member,renewal:{status:'none'}},{role:'admin'}]){
    shop.page.ClubAccess.set(account);assert.match(shop.page.ClubAccess.plans(),/data-renewal="review"/);
  }
});

test('La FAQ lleva a la baja de cualquier cuenta y conserva la gestión tras iniciar sesión',async()=>{
  const shop=await storefront(false);
  assert.match(shop.page.ClubAccess.plans(),/Preguntas frecuentes<\/a> · <a href="\/#suscripcion\?seccion=baja">Dar de baja mi suscripción/);
  shop.location.hash='#planes?seccion=preguntas';
  const faq=shop.page.ClubAccess.plans();
  const link=/<a href="\/(#suscripcion\?seccion=baja)">Dar de baja mi suscripción<\/a>/;
  assert.match(faq.match(/<nav[^>]+aria-label="Gestiones de suscripción"[\s\S]*?<\/nav>/)[0],link);
  const inside=faq.match(/<details><summary>¿Cómo gestiono o cancelo mi suscripción\?[\s\S]*?<\/details>/)[0];
  shop.location.hash=inside.match(link)[1];
  assert.match(shop.page.ClubAccess.plans(),/id="baja-titulo"[^>]*>Dar de baja mi suscripción/);
  assert.match(shop.page.ClubAccess.plans(),/Inicia sesión con la cuenta/);
  shop.login(1);
  for(const role of ['admin','member']){
    shop.page.ClubAccess.set({role,hasCustomer:false});
    const view=shop.page.ClubAccess.plans();
    assert.match(view,/No hay renovaciones que cancelar/);
    assert.doesNotMatch(view,/Confirmar la baja|billing-portal/);
  }
  shop.page.ClubAccess.set({role:'admin'});
  assert.match(shop.page.ClubAccess.plans(),/No hemos podido comprobar/);
  assert.deepEqual(shop.requests,[]);
});

test('La espera pide consentimiento, distingue el aviso del pase y deja probar un prólogo',async()=>{
  const shop=await storefront(false);
  shop.location.hash='#alta-club';
  const page=shop.page.ClubAccess.plans();
  assert.match(page,/El aviso es gratuito y no requiere tarjeta/);
  assert.match(page,/Apuntarte no activa una suscripción/);
  assert.match(page,/name="consent" required/);
  assert.match(page,/href="\/pareja\/\?caso=1"/);
  assert.ok(page.indexOf('data-notice="join"')<page.indexOf('class="pase-resumen"'));
  assert.doesNotMatch(page,/billing-checkout|auth-login/);
  assert.deepEqual(shop.requests,[]);
});

test('El pase distingue dos cuotas de alta y solo anuncia descuentos confirmados',async()=>{
  for (const policy of [offerPolicy,null]){
    const shop=await storefront(true,policy);
    shop.login(1);
    const page=shop.page.ClubAccess.plans();
    assert.match(page,/href="\/#planes\?revisar=1"/);
    assert.doesNotMatch(page,/billing-checkout/);
    shop.location.hash='#planes?revisar=1';
    const review=shop.page.ClubAccess.plans();
    assert.match(review,/Continuar al pago seguro/);
    assert.match(review,/29,95 €<\/strong> <span>por persona al mes/);
    assert.match(review,/Mi más sentido pésame/);
    assert.match(review,/Puedes cancelar antes del siguiente cobro/);
    shop.location.hash='#planes?seccion=preguntas';
    const help=shop.page.ClubAccess.plans();
    if(policy){
      assert.match(review,/59,90 € entre ambos/);
      assert.match(review,/descuento empieza en la próxima renovación/);
      assert.match(help,/50 %/);
    }else{
      assert.doesNotMatch(page+review+help,/50 %/);
      assert.match(review,/Cada persona necesita su propia cuenta y su propio pase/);
    }
    assert.deepEqual(shop.requests,[]);
  }
});
