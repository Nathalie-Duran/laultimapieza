(() => {
  function render(view,role,el,act) {
    const pane = el('section','ada-parte');
    function appendLedger() {
      if (!view.ledger.length) return;
      const ledger = el('details','ap-ledger');
      ledger.append(el('summary','', 'Folios firmados · ' + view.ledger.length));
      view.ledger.forEach(entry => {
        const folio = el('article','ap-entry');
        folio.append(el('h4','',entry.title),el('p','',entry.text));
        ledger.append(folio);
      });
      pane.append(ledger);
    }
    if (view.phase === 'solved') {
      pane.append(el('p','ap-brief',view.finding));
      appendLedger();
      return pane;
    }
    const isA = role === 'A';
    const header = el('header','ap-header');
    header.append(el('small','ap-counter','Folio ' + view.number + ' de ' + view.total),
      el('h3','',isA ? 'Mesa de originales' : view.title),
      el('p','',isA
        ? 'En la otra casa conservan el borrador y los testimonios. Pide que te lean qué se discute en este folio y qué detalle han podido comprobar.'
        : view.request));
    pane.append(header);
    const ready = isA ? view.phase === 'cite' : view.phase === 'review';
    const form = el('form','ap-form');
    const evidence = el('fieldset','ap-sources');
    evidence.append(el('legend','',isA ? 'Originales del registro' : 'Testimonios conservados'));
    const papers = el('div','ap-papers');
    const sourceInputs = [];
    view.sources.forEach(item => {
      const active = isA && view.citedPiece === item.id;
      const card = el(ready ? 'label' : 'div', 'ap-paper' + (active ? ' ap-stamped' : ''));
      const title = el('span','ap-paper-title');
      if (ready) {
        const input = el('input');
        input.type = 'radio'; input.name = 'fuente'; input.value = item.id;
        title.append(input);
        sourceInputs.push(input);
      }
      title.append(el('strong','',item.title));
      card.append(title,el('span','ap-text',item.text));
      if (active) card.append(el('span','ap-seal','Cita asentada'));
      papers.append(card);
    });
    evidence.append(papers);
    form.append(evidence);
    if (ready) {
      const judgment = el('fieldset','ap-ruling');
      judgment.append(el('legend','',view.prompt));
      const optionInputs = [];
      view.options.forEach(option => {
        const label = el('label','ap-option');
        const input = el('input');
        input.type = 'radio'; input.name = 'lectura'; input.value = option.id;
        label.append(input,el('span','',option.label));
        judgment.append(label);
        optionInputs.push(input);
      });
      const submit = el('button','ap-sign',isA ? 'Asentar la cita y su margen' : 'Firmar el folio');
      submit.type = 'submit';
      const checked = inputs=>inputs.find(input=>input.checked)?.value;
      function update() { submit.disabled = !checked(sourceInputs) || !checked(optionInputs); }
      update();
      form.addEventListener('change',update);
      form.addEventListener('submit',event=>{
        event.preventDefault();
        const source = checked(sourceInputs), reading = checked(optionInputs);
        if (!source || !reading) return;
        if (isA) act('citar',{folio:view.folio,pieza:source,marca:reading});
        else act('dictaminar',{folio:view.folio,testigo:source,lectura:reading});
      });
      form.append(judgment,submit);
    } else {
      const status = el('p','ap-brief',isA
        ? 'Tu original lleva la cita asentada. Lee su frase en voz alta para que la otra casa pueda decidir qué conclusión cabría firmar.'
        : 'Localiza el testimonio que responde al encargo y comunica su detalle. Podrás firmar este folio cuando la otra casa asiente su cita.');
      status.setAttribute('role','status');
      form.append(status);
    }
    pane.append(form);
    appendLedger();
    return pane;
  }
  window.AdaStations ??= {};
  window.AdaStations.parte = {render};
})();
