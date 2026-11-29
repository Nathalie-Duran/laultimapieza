(() => {
  function render(view, role, el, act) {
    const panel = el('section','ada-relojero');
    if (view.phase === 'solved') {
      panel.append(el('p','ar-finding',view.finding));
      return panel;
    }
    function button(label,action,value,disabled) {
      const item = el('button','ar-button',label);
      item.type = 'button';
      item.disabled = Boolean(disabled);
      item.addEventListener('click',()=>act(action,value));
      return item;
    }
    const intro = el('header','ar-heading');
    intro.append(el('h3','',role === 'A' ? 'Banco del regulador' : 'Tambor de registro'));
    intro.append(el('p','',role === 'A'
      ? 'En el registro de la tormenta, alguien tachó las horas. Da cuerda al reloj y pide que comparen su marcha con la del patrón de la otra casa.'
      : 'Dos punzones marcan la tira a la vez. Uno cuenta los pulsos del patrón y el otro, los del reloj de Ada. Averigua cómo se separan sus marcas.'));
    panel.append(intro);
    const status = el('p','ar-status',view.status);
    status.setAttribute('role','status');
    if (role === 'A') {
      const bench = el('div','ar-bench');
      const dial = el('div','ar-scale');
      dial.setAttribute('aria-label','Posición de la tuerca del péndulo');
      for (let division = view.shortest; division <= view.longest; division++) {
        const mark = el('span',division === view.position ? 'ar-current' : '',division > 0 ? '+' + division : String(division));
        mark.setAttribute('aria-hidden','true');
        dial.append(mark);
      }
      bench.append(dial,el('p','ar-position','División de la tuerca · ' + view.position));
      const actions = el('div','ar-actions');
      actions.append(button('Acortar una división','regular','acortar',!view.canAdjust || view.position <= view.shortest),
        button('Alargar una división','regular','alargar',!view.canAdjust || view.position >= view.longest));
      bench.append(actions,el('p','ar-plate',view.plate));
      panel.append(bench,status,button('Dar cuerda y ensayar la marcha','ensayar',null,!view.canTest));
    } else {
      if (view.strip) {
        const table = el('table','ar-strip');
        const caption = el('caption','', 'Tira del ensayo ' + view.trial + ' · pulsos acumulados');
        const head = el('thead'), titles = el('tr');
        ['Mecanismo','Salida','Señal intermedia','Señal final'].forEach(title => {
          const cell = el('th','',title);
          cell.scope = 'col';
          titles.append(cell);
        });
        head.append(titles);
        const body = el('tbody');
        for (const [label,readings] of [['Patrón',view.strip.reference],['Reloj de Ada',view.strip.clock]]) {
          const row = el('tr'), name = el('th','',label);
          name.scope = 'row';
          row.append(name);
          readings.forEach(value => row.append(el('td','',String(value))));
          body.append(row);
        }
        table.append(caption,head,body);
        panel.append(table);
      }
      panel.append(status);
      if (view.canLift) panel.append(button('Levantar la tira ahumada','levantar',null,false));
      if (view.canRead) {
        const verdict = el('fieldset','ar-verdict');
        verdict.append(el('legend','','¿Qué marcha registra la tira?'));
        const actions = el('div','ar-actions');
        view.verdicts.forEach(option => actions.append(button(option.label,'dictaminar',option.id,false)));
        verdict.append(actions);
        panel.append(verdict);
      }
    }
    return panel;
  }
  window.AdaStations ??= {};
  window.AdaStations.relojero = {render};
})();
