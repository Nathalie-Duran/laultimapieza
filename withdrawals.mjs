import {randomUUID} from 'node:crypto';
import {ApiError} from './auth-provider.mjs';
import {mailKey} from './mail-service.mjs';

const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const declaration='Comunico mi decisión de desistir del contrato de suscripción de La Última Pieza identificado en esta declaración.';

export const withdrawalSchema=`CREATE TABLE IF NOT EXISTS lup_withdrawals (
  request_id CHAR(36) CHARACTER SET ascii PRIMARY KEY, receipt CHAR(36) CHARACTER SET ascii NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL, contract_ref VARCHAR(180) NOT NULL, email VARCHAR(254) NOT NULL,
  declaration_text VARCHAR(300) NOT NULL, submitted_at CHAR(24) CHARACTER SET ascii NOT NULL, reviewed_at CHAR(24) CHARACTER SET ascii NULL,
  INDEX lup_withdrawals_queue (reviewed_at,submitted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`;

const projection='receipt, name, contract_ref AS contractRef, email, declaration_text AS declaration, submitted_at AS submittedAt';
export function withdrawalStore(query){
  return {
    async recordWithdrawal(requestId,data){
      await query(`INSERT INTO lup_withdrawals (request_id,receipt,name,contract_ref,email,declaration_text,submitted_at)
        VALUES (?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE request_id=request_id`,
      [requestId,data.receipt,data.name,data.contractRef,data.email,data.declaration,data.submittedAt]);
      const [receipt]=await query('SELECT '+projection+' FROM lup_withdrawals WHERE request_id=? FOR UPDATE',[requestId]);
      return receipt;
    },
    pendingWithdrawals(){return query('SELECT '+projection+' FROM lup_withdrawals WHERE reviewed_at IS NULL ORDER BY submitted_at,receipt LIMIT 51');},
    async completeWithdrawal(receipt){
      if(!uuid.test(receipt))throw new ApiError(400,'Revisa el número del justificante.');
      const [row]=await query('SELECT receipt FROM lup_withdrawals WHERE receipt=? FOR UPDATE',[receipt]);
      if(!row)throw new ApiError(404,'No se ha encontrado esa solicitud.');
      await query('UPDATE lup_withdrawals SET reviewed_at=COALESCE(reviewed_at,?) WHERE receipt=?',[new Date().toISOString(),receipt]);
    }
  };
}

export function withdrawalInput(input){
  const field=(key,max)=>{
    const value=typeof input[key]==='string'?input[key].trim():'';
    if(!value||value.length>max||/[\x00-\x1f\x7f]/u.test(value))throw new ApiError(400,'Revisa el nombre, el contrato y tu correo de confirmación.');
    return value;
  };
  const name=field('name',120),contractRef=field('contractRef',180),email=field('email',254).toLowerCase();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)||input.confirmed!==true||typeof input.requestId!=='string'||!uuid.test(input.requestId)){
    throw new ApiError(400,'Revisa los datos y confirma el desistimiento.');
  }
  return {requestId:input.requestId.toLowerCase(),name,contractRef,email};
}

export async function acceptWithdrawal(store,input,checkNew,operator){
  const {requestId,...fields}=input;
  const fresh={...fields,receipt:randomUUID(),submittedAt:new Date().toISOString(),declaration};
  const record=await store.recordWithdrawal(requestId,fresh);
  if(!record||Object.keys(fields).some(key=>record[key]!==fields[key]))throw new ApiError(409,'Los datos han cambiado. Vuelve a revisarlos antes de confirmar.');
  if(record.receipt===fresh.receipt){
    checkNew();
    await store.enqueueMail(mailKey('withdrawal_receipt',record.receipt),record.email,'withdrawal_receipt',record);
    await store.enqueueMail(mailKey('withdrawal_operator',record.receipt),operator,'withdrawal_operator',{receipt:record.receipt,submittedAt:record.submittedAt});
  }
  return record;
}

export function newWithdrawalLimiter(){
  let minute=0,count=0;
  const recipients=new Map();
  return email=>{
    const now=Date.now();
    if(minute<=now){
      minute=now+60_000;count=0;
      for(const [address,slot] of recipients)if(slot.until<=now)recipients.delete(address);
    }
    const slot=recipients.get(email);
    if(count>=80||(slot?.until>now&&slot.count>=4))throw new ApiError(429,'Hay varias solicitudes recientes. También puedes ejercer el desistimiento en info@laultimapieza.es.');
    recipients.set(email,slot?.until>now?{...slot,count:slot.count+1}:{until:now+3600_000,count:1});
    count++;
  };
}
