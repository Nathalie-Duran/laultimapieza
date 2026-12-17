import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {createContext,runInContext} from 'node:vm';

const catalog=await readFile(new URL('../web/valdemar-catalog.js',import.meta.url),'utf8');
const experience=await readFile(new URL('../web/experience-ui.js',import.meta.url),'utf8');
function homepage(salesState,member=false,overrides={}){
  const model={userId:member?'persona':null,canPlay:member,stories:[],sessions:[],...overrides};
  const context=createContext({Colecciones:{illustratedMap:()=>'<section id="mapa"></section>'}});
  context.window=context;
  if(salesState)context.ClubAccess={salesState,price:'29,95 €',offerAction:{href:'/#alta-club',label:salesState==='open'?'Suscribirme':'Avisarme de la apertura'}};
  runInContext(catalog,context);runInContext(experience,context);
  return context.ExperienceUI.home(model);
}

test('la portada ofrece un pase comprobado y conserva el prólogo de Inés en los tres estados comerciales',()=>{
  for(const status of [undefined,'waitlist','open']){
    const html=homepage(status);
    const action=html.match(/<a class="front-case-join" href="([^"]+)">([^<]+)<\/a>/);
    assert.deepEqual(action.slice(1),status==='open'?['/#alta-club','Suscribirme']:['/suscripcion/','Ver el pase']);
    assert.ok(html.includes('29,95 € por persona al mes')&&html.includes('50 % desde la siguiente renovación'));
    assert.match(html,/<h1[^>]*>Tú tienes una pista\. La persona con la que juegas tiene la otra\.<\/h1>/);
    assert.ok(html.includes('Escape room online para dos') && html.includes('Cuatro juegos de misterio al mes'));
    assert.match(html,/<a class="front-case-demo" href="\/pareja\/\?caso=1">[\s\S]*?Jugar gratis en pareja/);
    assert.ok(html.includes('/ines-san-telmo.jpg')&&html.includes('/valdemar-art-01.webp'));
    assert.ok(html.includes('Inés recibe una postal por su propia muerte')&&html.includes('Dos pantallas · Sin registro'));
    assert.doesNotMatch(html,/novia-valdemar\.jpg|cinta-87\.html|preview-open/);
    const cards=html.match(/<section class="front-cases"[\s\S]*?<\/section>/)[0];
    assert.deepEqual([...cards.matchAll(/href="(\/valdemar\/\d+\/)"/g)].map(m=>m[1]),['/valdemar/01/','/valdemar/02/','/valdemar/03/','/valdemar/04/']);
    assert.ok(html.indexOf(cards)<html.indexOf('id="mapa"'));
  }
});

test('la persona abonada vuelve al mapa y a su partida',()=>{
  const html=homepage('open',true);
  assert.ok(html.startsWith('<section id="mapa"></section><home-resume'));
  assert.ok(!html.includes('class="front-case-join"')&&html.includes('Elegir un juego'));
  assert.ok(html.includes('href="/prologos/"')&&html.includes('48 prólogos'));
});
test('una cuenta gratuita vuelve al pase sin desplazar accesos comprados, editoriales o partidas anteriores',()=>{
  const member={userId:'cuenta',membership:{canPlay:false}};
  assert.match(homepage('open',false,member),/^<section class="front-casefile"/);
  const cases=[
    {membership:{canPlay:false,role:'admin'}},
    {membership:{canPlay:false,hasCustomer:true}},
    {membership:{canPlay:false,seasonAccess:{availableCases:[1]}}},
    {membership:{canPlay:false,calendar:{unlockedCaseIds:[1]}}},
    {sessions:[{ownerId:'cuenta',members:[]}]},
    {membership:undefined}
  ];
  for(const data of cases)assert.match(homepage('open',false,{...member,...data}),/^<section id="mapa"/);
});
