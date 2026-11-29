(() => {
  // The profile describes the edge held by this player, from top to bottom.
  function silhouette(profile,role) {
    const outer = role === 'A' ? 0 : 100;
    const seam = role === 'A' ? 75 : 25;
    const side = role === 'A' ? 1 : -1;
    const path = [outer + '% 0%', seam + '% 0%'];
    profile.forEach((depth,index) => {
      const top = 8 + 33 * index, bottom = top + 15;
      const cut = seam + depth * 11 * side;
      path.push(seam + '% ' + top + '%',cut + '% ' + top + '%',cut + '% ' + bottom + '%',seam + '% ' + bottom + '%');
    });
    path.push(seam + '% 100%',outer + '% 100%');
    return 'polygon(' + path.join(',') + ')';
  }
  function render(view,role,el,act) {
    const panel = el('section','ada-cartas');
    if (view.phase === 'solved') {
      panel.append(el('p','ac-finding',view.finding));
      return panel;
    }
    function button(label,action,value) {
      const item = el('button','ac-button',label);
      item.type = 'button';
      item.addEventListener('click',()=>act(action,value));
      return item;
    }
    const isA = role === 'A';
    const heading = el('header','ac-heading');
    heading.append(el('h3','',isA ? 'Prensa de correspondencia' : 'Márgenes de las cartas'),
      el('p','',isA
        ? 'El agua deshizo tres cartas de Ada. Tiende cada comienzo con el texto hacia arriba. Describe sus entrantes y salientes de arriba abajo para que la otra casa complete la hoja.'
        : 'Tus tres márgenes guardan el final de las cartas. En la prensa, una lengüeta debe llenar un hueco de la misma profundidad y altura. Pide que te describan el borde tendido.'));
    const status = el('p','ac-status',view.phase === 'index'
      ? 'Las tres cartas están restauradas. Ambas casas pueden consultar las lecturas que conservan.'
      : 'Cartas restauradas · ' + view.joined + ' de 3. ' + (view.onPress
        ? 'Hay un comienzo sujeto en la prensa.' : 'La prensa está libre.'));
    status.setAttribute('role','status');
    panel.append(heading,status);
    const scraps = el('div','ac-scraps');
    view.scraps.forEach(scrap => {
      const card = el('article','ac-scrap');
      const top = el('div','ac-scrap-heading');
      const sample = el('span','ac-sample');
      sample.style.clipPath = silhouette(scrap.profile,role);
      sample.setAttribute('aria-hidden','true');
      top.append(sample,el('h4','',scrap.label));
      card.append(top);
      if (scrap.joined) {
        if (scrap.leftLabel) card.append(el('p','ac-match', 'Comienzo unido · ' + scrap.leftLabel));
        card.append(el('blockquote','ac-reading',scrap.reading));
      } else {
        card.append(el('p','ac-edge',scrap.edge));
        if (isA && view.onPress === scrap.id) {
          card.append(el('p','ac-set','Sujeta en la prensa'));
        } else {
          const pick = button(isA ? 'Tender esta hoja' : 'Unir este margen',isA ? 'tender' : 'unir',scrap.id);
          pick.disabled = !isA && !view.onPress;
          card.append(pick);
        }
      }
      scraps.append(card);
    });
    panel.append(scraps);
    if (view.phase === 'index') {
      const ledger = el('fieldset','ac-index');
      ledger.append(el('legend','','Ficha de la fotografía de los niños'));
      if (isA ? view.where : view.when) {
        ledger.append(el('p','',isA ? 'El lugar ya figura en la ficha. Falta registrar el momento.' : 'El momento ya figura en la ficha. Falta registrar el lugar.'));
      } else {
        ledger.append(el('p','',isA ? '¿Dónde puso Ada a salvo la foto?' : '¿Cuándo la puso a salvo?'));
        const actions = el('div','ac-actions');
        view.entries.forEach(option=>actions.append(button(option.label,'anotar',option.id)));
        ledger.append(actions);
      }
      panel.append(ledger);
    }
    return panel;
  }
  window.AdaStations ??= {};
  window.AdaStations.cartas = {render};
})();
