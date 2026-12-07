import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createDatabase} from '../database.mjs';
import {partnerRequest} from '../partner-api.mjs';
import '../web/motor-aventuras.js';

// Se ejecuta exclusivamente con el servicio MySQL desechable del flujo de pruebas.
const [action] = process.argv.slice(2);
const target = process.env.DB_NAME;
if (!['sembrar','verificar'].includes(action) || process.env.DB_HOST !== '127.0.0.1' ||
    target !== (action === 'sembrar' ? 'lup_qa' : 'lup_qa_restore')) {
  throw Error('Esta prueba requiere una base local de ensayo o su restauración.');
}
const store = createDatabase(process.env);
const account = 'ensayo-interno';
const sample = {valdemarCaseProgress:{paid:{2:{hourStep:2,inventory:['ficha']}}},
  valdemarSeasonOne:{paid:{entries:[{kind:'challenge',id:'ensayo',amount:1,caseId:2}]}},
  censoDeEnsayo:'sin datos personales'};
const definition = globalThis.MotorAventuras.plantilla();
const participant = createHash('sha256').update(account).digest('hex');

if (action === 'sembrar') {
  const identity=id=>({userId:id,email:id+'@example.test',name:id+' Apellido',emailVerified:true});
  const preferred='/api/partners/preferred', contacts='/api/partners/contacts';
  const request=(id,path,input)=>partnerRequest({withStore:store,user:identity(id),path,method:input?'POST':'GET',input});
  await store(async db=>{for(const id of ['Ada','Luz','Mar'])await db.ensureProfile(identity(id));});
  await request('Ada',preferred,{email:'luz@example.test'});
  const [invitation]=(await request('Luz',contacts)).incoming;
  assert.equal(invitation.name,'Ada');
  assert.equal((await request('Mar',contacts)).incoming.length,0);
  await assert.rejects(request('Mar',contacts,{decision:'accept',id:invitation.id,expectPreferredEmail:null}));
  await request('Luz',contacts,{decision:'decline',id:invitation.id});
  assert.equal((await request('Luz',contacts)).incoming.length,0);
  await request('Ada',preferred,{email:null});
  await request('Ada',preferred,{email:'luz@example.test'});
  const [renewed]=(await request('Luz',contacts)).incoming;
  assert.notEqual(renewed.id,invitation.id);
  await request('Luz',contacts,{decision:'accept',id:renewed.id,expectPreferredEmail:null});
  assert.equal((await request('Luz',preferred)).preferredEmail,'ada@example.test');
  assert.equal((await request('Ada',contacts)).outgoing,'accepted');
  assert.equal((await request('Luz',contacts)).incoming.length,0);
  await store(async db => {
    await db.getMemberData(account);
    await db.saveMemberData(account,sample);
    await db.saveAuthorDraft({id:definition.id,caseId:2,definition,version:0,publish:true});
    await db.noteTrial({game:'ensayo',trial:'primera-prueba',edition:1,participant,at:10,solved:false});
    await db.noteTrial({game:'ensayo',trial:'primera-prueba',edition:1,participant,at:20,solved:true});
  });
  await assert.rejects(store(async db => {
    await db.saveMemberData(account,{});
    throw Error('Ensayo de reversión');
  }),/Ensayo de reversión/);
}
await store(async db => {
  assert.deepEqual(await db.getMemberData(account,{readOnly:true}),sample);
  const release=await db.authorRelease(definition.id,1);
  assert.deepEqual(release.definition,definition);
  assert.equal(release.caseId,2);
  const report=await db.trialReport(0,30);
  const row=report.find(item=>item.game==='ensayo');
  assert.equal(Number(row?.started),1);
  assert.equal(Number(row?.solved),1);
});
console.log('Verificados partida, inventario, llave, edición publicada y prueba resuelta en '+target+'.');
