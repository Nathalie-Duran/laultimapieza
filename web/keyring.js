(() => {
  'use strict';
  const titles={open:'Pista orientativa',second:'Pista detallada',solution:'Solución explicada',
    reward:'Reto de aventura',challenge:'Reto publicado',calendarChallenge:'Desafío del calendario',mansionArcade:'Minijuego de la sala de Ada',seasonArcade:'Minijuego de la sala de temporada',mansionEnding:'Primer desenlace de la mansión',adventureEnding:'Primer desenlace de la aventura',mission:'Misión secreta',renewal:'Renovación mensual',welcome:'Bienvenida'};
  const keys=n=>n+(n===1?' llave':' llaves');
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const seasonName=number=>window.Colecciones?.seasons?.[number-1]?.name||'Temporada '+number;
  const seasonFor=id=>Number.isInteger(id)&&id>=1&&id<=48?Math.ceil(id/12):null;
  const balanceFor=(wallet,number)=>wallet.balances?.[number-1]??(number===wallet.season?wallet.balance:null);
  const keyGlyph='<svg class="kr-key" aria-hidden="true" focusable="false" viewBox="0 0 30 18"><path fill="currentColor" fill-rule="evenodd" d="M8 1a8 8 0 1 0 7.4 11H19v3h4v-3h3V9h3V6H15.4A8 8 0 0 0 8 1Zm0 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"/></svg>';
  function seasonWallet(wallet,id){
    const number=seasonFor(id);
    if(!number)return '';
    const balance=balanceFor(wallet,number);
    const status=Number.isInteger(balance)?keys(balance)+(balance===1?' disponible':' disponibles'):'Saldo sin consultar';
    return '<span class="kr-compact" data-season="'+number+'" data-empty="'+(balance===0)+'">'+keyGlyph+
      '<span>'+escape(seasonName(number))+' · '+status+'</span></span>';
  }
  function keySet(count,state){
    if(!count)return '';
    const shown=Math.min(count,4);
    return '<span class="kr-keyset kr-'+state+'">'+keyGlyph.repeat(shown)+
      (count>shown?'<span>+'+(count-shown)+'</span>':'')+'</span>';
  }
  function summary(wallet){
    const spent=[0,0,0,0];
    for(const entry of wallet.history||[]){
      if(entry.amount>=0)continue;
      if(Array.isArray(entry.legacyFunding)){
        entry.legacyFunding.forEach((amount,index)=>{spent[index]+=amount;});
      }else if(Number.isInteger(entry.season)&&entry.season>=1&&entry.season<=4){
        spent[entry.season-1]-=entry.amount;
      }
    }
    const cards=spent.map((used,i)=>{
      const number=i+1,balance=balanceFor(wallet,number);
      const ready=Number.isInteger(balance)&&balance>=0;
      const icons=ready?(keySet(balance,'available')+keySet(used,'spent')||'<span class="kr-empty">'+keyGlyph+'</span>'):'';
      return '<li class="kr-season" data-season="'+number+'"><h3>'+escape(seasonName(number))+'</h3>'+
        '<div class="kr-icons" aria-hidden="true">'+icons+'</div>'+
        (ready?'<p><strong>'+keys(balance)+(balance===1?' disponible':' disponibles')+'</strong><span>'+used+(used===1?' gastada':' gastadas')+'</span></p>':
          '<p>Saldo sin consultar</p>')+'</li>';
    });
    return '<p class="kr-help">Las llaves de cada temporada abren pistas en sus aventuras.</p><ul class="kr-seasons" aria-label="Llaves por temporada">'+cards.join('')+'</ul>';
  }
  function node(tag,label) {
    const element=document.createElement(tag);
    if(label!=null)element.textContent=label;
    return element;
  }
  function history(wallet) {
    const details=node('details'),list=node('ol');
    details.append(node('summary','Historial de llaves'));
    const movements=[...(wallet.history||[])].reverse().sort((a,b)=>(b.at||0)-(a.at||0));
    for(const entry of movements) {
      const value=(entry.amount>0?'+':'')+entry.amount;
      const id=entry.caseId,seasonIndex=Math.floor((id-1)/12),season=window.Colecciones?.seasons?.[seasonIndex];
      const station=entry.station && window.SalasMundosCatalogo?.[seasonIndex+1]?.games.find(game=>game.id===entry.station);
      const challenge=entry.kind==='reward' && id>1 && window.RetosTemporada?.ficha(id);
      const activity=entry.activity || station?.title || challenge?.title;
      let context='';
      if(id && entry.kind!=='calendarChallenge'){
        const room=entry.kind==='mansionArcade'||entry.kind==='seasonArcade';
        context=room && season?' · '+season.name:' · '+(season?season.name+' · Aventura '+((id-1)%12+1):'Aventura '+id);
      }
      if(!context && Number.isInteger(entry.season))context=' · '+seasonName(entry.season);
      if(Array.isArray(entry.legacyFunding)){
        const funding=entry.legacyFunding.flatMap((amount,index)=>amount>0?[keys(amount)+' de '+seasonName(index+1)]:[]);
        if(funding.length)context+=' · Saldo compartido anterior ('+funding.join(', ')+')';
      }
      const when=entry.at?' · '+new Date(entry.at).toLocaleDateString('es-ES'):'';
      list.append(node('li',value+' · '+(activity||titles[entry.kind]||'Movimiento de llaves')+context+when));
    }
    details.append(list.childElementCount?list:node('p','Aún no tienes movimientos.'));
    return details;
  }
  function update(data,result) {
    for(const field of ['wallet','hints','hintOptions','keyChallenge','sharedHintCount']){
      if(Object.hasOwn(result,field))data[field]=result[field];
    }
  }
  function render(body,{id,data,buy,play,buttonClass}) {
    const button=(label,action)=>{
      const el=node('button',label);el.type='button';el.className=buttonClass;
      el.addEventListener('click',()=>action(el));return el;
    };
    const status=node('p');status.setAttribute('role','status');
    let busy=false;
    async function choose(control,hint) {
      if(busy)return;
      busy=true;control.disabled=true;
      try {await buy(hint.op,hint.cost);} catch(err) {status.textContent=err.message;control.disabled=false;} finally {busy=false;}
    }
    const current=node('p');current.innerHTML=seasonWallet(data.wallet,id);body.append(current);
    if(data.partner)body.append(node('p','Si abres una pista, se descuenta de tu saldo y ambos podéis leerla en esta partida.'));
    const tray=node('div');
    tray.className='archivo-pistas';
    for(const hint of data.hintOptions||[]) {
      const line=node('section');
      line.className='archivo-pista';
      const pictures={open:'lupa',second:'cuaderno',solution:'carta'};
      if(pictures[hint.op]){
        const photo=node('img');photo.src='/mansion-pista-'+pictures[hint.op]+'.webp';photo.alt='';
        photo.loading='lazy';line.append(photo);
      }
      if(hint.text){
        line.append(node('h3',titles[hint.op]),node('p',hint.text));
        if(data.partner&&!hint.shared)line.append(button('Compartir esta pista con mi pareja',el=>choose(el,hint)));
      } else {
        const price=hint.cost?keys(hint.cost):'incluida en tu sobre';
        const action=button(titles[hint.op]+' · '+price,el=>choose(el,hint));
        action.disabled=data.wallet.balance<hint.cost;
        line.append(action);
        if(action.disabled)line.append(node('p','Te '+(hint.cost-data.wallet.balance===1?'falta ':'faltan ')+keys(hint.cost-data.wallet.balance)+'.'));
      }
      tray.append(line);
    }
    if(tray.childElementCount)body.append(tray);
    if(!data.wallet.won.includes(id)){
      body.append(button('Jugar el reto de aventura · +'+keys(data.parallelPrize),play));
    } else if(data.keyChallenge) {
      const offer=data.keyChallenge;
      const title=(offer.room&&window.Colecciones?.sala?.(offer.room)?.title)||(offer.id&&window.RetosTemporada?.ficha(offer.id)?.title)||offer.title;
      const next=node('a','Ganar llaves en '+title);
      next.href=offer.href;next.className=buttonClass;
      if(offer.room)next.dataset.visitRoom=offer.room;
      if(offer.calendar)next.dataset.visitCalendar='true';
      body.append(next);
    }
    body.append(status,history(data.wallet));
  }
  window.Keyring=Object.freeze({history,update,render,seasonWallet,summary});
})();
