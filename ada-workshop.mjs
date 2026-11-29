import * as archivo from './ada-archivo.mjs';
import * as relojero from './ada-relojero.mjs';
import * as museo from './ada-museo.mjs';
import * as cartas from './ada-cartas.mjs';
import * as jardin from './ada-jardin.mjs';
import * as espejo from './ada-espejo.mjs';
import * as parte from './ada-parte.mjs';
import {adaCase,adaFinale,recordAdaFinding} from './ada-progress.mjs';
export {adaFindings,adaFinale,recordAdaFinding} from './ada-progress.mjs';
import {ApiError} from './auth-provider.mjs';
import {arcadePair,roomScore} from './arcade-cooperation.mjs';
import {partnerScope} from './partner-api.mjs';
import {creditMansionArcade,markRoomCooperation} from './valdemar-wallet.mjs';
import {trialEvent} from './aventuras-autor.mjs';

const stations={archivo,relojero,museo,cartas,jardin,espejo,parte};
const fresh=(rules,revision=0,joined=0)=>({revision,joined,solved:false,board:rules.initial()});

export async function adaWorkshop({store,uid,scope,billing,input,game}) {
  const q=input.workshop,rules=stations[game.id];
  if(!q||!['look','move','join','leave','replay'].includes(q.op)||!['duo','solo'].includes(q.mode))
    throw new ApiError(400,'Elige cómo quieres investigar esta mesa.');
  const duo=q.mode==='duo';
  const pair=duo?await arcadePair(store,billing,uid,1,scope):null;
  if(duo&&(!pair||q.partnerId!==pair.row.id))throw new ApiError(409,'Vuelve a abrir la sala con tu pareja actual.');
  const role=duo?pair.role:q.role;
  if(!['A','B'].includes(role)||duo&&q.role&&q.role!==role)
    throw new ApiError(403,'Este puesto pertenece a la otra persona.');
  const member=await store.getMemberData(uid,{readOnly:q.op==='look'});
  const final=game.id==='parte';
  const personal=adaCase(member,scope),holder=duo?pair.row.progress:personal;
  let run=holder?.adaStations?.[game.id];
  if(final){
    const status=adaFinale(member,scope);
    if(!status.available)throw new ApiError(409,'Completa las seis estaciones de tu cuenta para abrir el parte de la tormenta.');
    if(duo){
      const otherId=role==='A'?pair.row.guestId:pair.row.ownerId;
      const other=await store.getMemberData(otherId,{readOnly:true});
      if(!adaFinale(other,partnerScope(pair.row,otherId)).available)
        throw new ApiError(409,'Para abrir el parte en pareja, la otra persona también debe reunir los seis hallazgos en su cuenta.');
    }else if(!run&&status.solved&&status.ending){
      // A dossier co-signed in a previous pair remains readable in the personal notebook.
      run={...fresh(rules),solved:true,ending:status.ending};
    }
  }
  run??=fresh(rules);
  const bit=role==='A'?1:2;
  function view(){
    const ready=!duo||run.joined===3;
    return {mode:q.mode,role,revision:run.revision,solved:run.solved,ready,
      ...(duo?{joined:Boolean(run.joined&bit),partnerJoined:Boolean(run.joined&(3^bit))}:{}),
      ...(run.solved?{ending:run.ending}:ready?{material:rules.view(run.board,role)}:{})};
  }
  if(q.op==='look')return {workshop:view(),...(run.solved?{score:roomScore(member,scope,1,game.id,null,true,duo),finale:adaFinale(member,scope)}:{})};
  if(!Number.isSafeInteger(q.revision)||q.revision!==run.revision)
    return {workshop:view(),awarded:0,stale:true,message:'La mesa ha cambiado. Comprueba su nueva posición antes de continuar.',
      ...(run.solved?{finale:adaFinale(member,scope)}:{})};
  let changed=false,awarded=0,score,message='';
  if(q.op==='join'||q.op==='leave'){
    if(!duo)throw new ApiError(400,'Esta acción corresponde a una partida en pareja.');
    const joined=q.op==='join'?run.joined|bit:run.joined&~bit;
    changed=joined!==run.joined;
    if(changed)run={...run,joined};
  }else if(q.op==='replay'){
    if(!run.solved)throw new ApiError(409,'La mesa todavía está abierta.');
    run=fresh(rules,run.revision,duo?bit:0);changed=true;
  }else{
    if(run.solved)return {workshop:view(),awarded:0,finale:adaFinale(member,scope)};
    if(duo&&run.joined!==3)throw new ApiError(409,'Esperad a que los dos puestos estén ocupados.');
    if(typeof q.action!=='string'||q.action.length>64||JSON.stringify(q.value??null).length>600)
      throw new ApiError(400,'La maniobra no se puede aplicar a este instrumento.');
    const actionMaterial=q.value==null?rules.view(run.board,role):undefined;
    const result=rules.move(run.board,role,{action:q.action,value:q.value});
    changed=result.changed;
    message=result.message;
    if(result.solved||result.judged){
      const solved=Boolean(result.solved);
      const members=duo&&solved?[pair.row.ownerId,pair.row.guestId].sort():[uid];
      for(const id of members){
        const account=id===uid?member:await store.getMemberData(id);
        const ledgerScope=duo?partnerScope(pair.row,id):scope;
        const attempt={edition:'taller-ada',role,action:q.action,value:q.value??actionMaterial};
        const receipt=roomScore(account,ledgerScope,1,game.id,attempt,solved,duo);
        const earned=solved&&final&&creditMansionArcade(account,ledgerScope,'parte',1);
        const marked=solved&&duo&&markRoomCooperation(account,ledgerScope,1,game.id);
        const addedNote=solved&&recordAdaFinding(account,ledgerScope,game.id,message,duo);
        if((earned||marked||receipt.changed||addedNote)&&(duo||!solved&&!changed))await store.saveMemberData(id,account);
        if(id===uid){score=receipt;if(earned)awarded=1;}
      }
      if(scope!=='editorial')await trialEvent(store,{game:'juego/1',edition:0,trial:game.title,participant:'u/'+uid,solved});
      if(solved){run.solved=true;run.ending=message;changed=true;}
    }
  }
  if(changed){
    run.revision++;
    const target=duo?pair.row.progress:adaCase(member,scope,true);
    (target.adaStations??={})[game.id]=run;
    if(duo)await store.savePartner(pair.row);
    else await store.saveMemberData(uid,member);
  }
  return {workshop:view(),awarded,score,message,...(run.solved?{finale:adaFinale(member,scope)}:{})};
}
