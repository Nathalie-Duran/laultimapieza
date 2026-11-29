(()=>{
  'use strict';
  const el=id=>document.getElementById(id);
  const form=el('withdraw-form'),review=el('review'),receiptPanel=el('receipt');
  let requestId,submitted,receiptText='',receivedId;
  form.hidden=false;
  function goto(section){
    for(const node of [form,review,receiptPanel])node.hidden=node!==section;
    section.querySelector('h2,input')?.focus();
    el('withdraw-status').textContent='';
  }
  const fields=()=>Object.fromEntries(['name','contractRef','email'].map(key=>[key,form.elements[key].value.trim()]));
  async function keyFor(fields){
    const signature=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(fields)))),n=>n.toString(16).padStart(2,'0')).join('');
    try{
      const stored=JSON.parse(sessionStorage.getItem('lup.withdrawal.draft'));
      if(stored?.signature===signature&&stored.requestId)return stored.requestId;
      const fresh=crypto.randomUUID();
      sessionStorage.setItem('lup.withdrawal.draft',JSON.stringify({signature,requestId:fresh}));
      return fresh;
    }catch{return crypto.randomUUID();}
  }
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    const values=fields();
    if(!requestId||JSON.stringify(submitted)!==JSON.stringify(values))requestId=await keyFor(values);
    submitted=values;
    for(const node of review.querySelectorAll('[data-field]'))node.textContent=submitted[node.dataset.field];
    goto(review);
  });
  el('edit').addEventListener('click',()=>goto(form));
  el('confirm').addEventListener('click',async()=>{
    if(el('confirm').disabled||!submitted)return;
    el('confirm').disabled=el('edit').disabled=true;
    el('withdraw-status').textContent='Enviando tu declaración…';
    try{
      const response=await fetch('/api/withdrawals',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...submitted,requestId,confirmed:true})});
      const data=await response.json();
      if(!response.ok)throw Error(data.error||'No se ha podido enviar la declaración.');
      const r=data.receipt;
      const stamp=new Date(r.submittedAt).toLocaleString('es-ES',{timeZone:'Europe/Madrid',dateStyle:'long',timeStyle:'long'});
      receiptText=['La Última Pieza · Justificante de desistimiento',r.declaration,'Nombre: '+r.name,'Contrato: '+r.contractRef,'Correo: '+r.email,'Recibido: '+stamp+' (hora de Madrid)','Número: '+r.receipt].join('\n\n');
      receivedId=r.receipt;el('receipt-copy').textContent=receiptText;
      goto(receiptPanel);
    }catch(error){
      el('withdraw-status').textContent=(error instanceof TypeError?'No se ha podido confirmar la recepción.':error.message)+' Puedes reintentar el envío con los mismos datos o escribir a info@laultimapieza.es.';
    }finally{el('confirm').disabled=el('edit').disabled=false;}
  });
  el('download').addEventListener('click',()=>{
    if(!receivedId)return;
    const blob=URL.createObjectURL(new Blob([receiptText],{type:'text/plain;charset=utf-8'}));
    const anchor=document.createElement('a');anchor.href=blob;anchor.download='justificante-desistimiento-'+receivedId+'.txt';anchor.click();
    setTimeout(()=>URL.revokeObjectURL(blob),3000);
  });
})();
