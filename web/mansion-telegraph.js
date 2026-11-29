(() => {
  'use strict';

  function readGroups(signal) {
    if (typeof signal !== 'string') return [];
    const groups = signal.split('/').map(group => group.trim()
      .replace(/\s/g, '').replace(/[·•]/g, '.').replace(/[−–—]/g, '-'));
    return groups.every(group => /^[.-]+$/.test(group)) ? groups : [];
  }

  function pulseWords(group) {
    return Array.from(group, pulse => pulse === '.' ? 'corta' : 'larga').join(', ');
  }

  function showTransmission(groups, el, soundControls) {
    const section = el('section', 'telegraph-transmission');
    section.append(el('h4', null, 'Grupos recibidos'),
      el('p', null, 'Comunica las pulsaciones a la casa abandonada en este orden. Allí conservan la clave y el protocolo de respuesta.'));
    const list = el('ol', 'telegraph-tape');
    groups.forEach((group, index) => {
      const card = el('li', 'telegraph-group');
      const marks = el('span', 'telegraph-marks', group.replace(/\./g, '·').replace(/-/g, '−'));
      marks.setAttribute('aria-hidden', 'true');
      card.append(el('strong', null, 'Grupo ' + (index + 1)), marks, el('span', null, pulseWords(group)));
      const player = soundControls?.({signal: group});
      if (player) {
        const play = player.querySelector('button');
        if (play) play.textContent = 'Escuchar grupo ' + (index + 1);
        card.append(player);
      }
      list.append(card);
    });
    section.append(list);
    return section;
  }

  function showPlate(evidence, el) {
    const panel = el('section', 'telegraph-plate');
    for (const clue of evidence) {
      panel.append(el('h4', null, clue.title));
      for (const passage of clue.text.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«“])/u)) {
        const entries = passage.split(/\s*;\s*/);
        if (entries.length === 1) {
          panel.append(el('p', null, passage));
          continue;
        }
        const key = el('ul', 'telegraph-key');
        for (const entry of entries) {
          const item = el('li');
          const printed = /[·•−–—]/u.test(entry) ? entry.replace(/\.$/u, '') : entry;
          const pair = /^([\p{L}\d])\s+([·.•\-−–—]+)$/u.exec(printed);
          if (pair) {
            const marks = el('span', null, printed);
            marks.setAttribute('aria-hidden', 'true');
            const words = pulseWords(readGroups(pair[2])[0]);
            item.append(marks, el('span', 'telegraph-screen-reader', pair[1] + ': ' + words));
          } else {
            item.textContent = entry;
          }
          key.append(item);
        }
        panel.append(key);
      }
    }
    return panel;
  }

  function acknowledgement(field, draft, el) {
    const controls = el('fieldset', 'telegraph-choices');
    const feedback = el('p', 'telegraph-feedback');
    feedback.setAttribute('role', 'status');
    controls.append(el('legend', null, field.label),
      el('p', null, 'Cuando recibas la instrucción de la otra casa, elige el grupo que debes devolver.'));
    const report = option => {
      feedback.textContent = 'Acuse preparado: ' + option.label + '.';
    };
    for (const option of field.options) {
      const label = el('label', 'telegraph-choice');
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'telegraph-' + field.id;
      radio.value = option.value;
      radio.checked = draft[field.id] === option.value;
      if (radio.checked) report(option);
      radio.addEventListener('change', () => {
        if (!radio.checked) return;
        draft[field.id] = option.value;
        report(option);
      });
      label.append(radio, el('span', null, option.label));
      controls.append(label);
    }
    controls.append(feedback);
    return controls;
  }

  function translation(field, draft, el, button) {
    const controls = el('fieldset', 'telegraph-translation');
    const strip = el('div', 'telegraph-letter-strip');
    const feedback = el('p', 'telegraph-feedback');
    feedback.setAttribute('role', 'status');
    controls.append(el('legend', null, field.label),
      el('p', null, 'Escucha a la casa habitada. Busca cada grupo de pulsaciones en la placa y escribe su letra en la casilla correspondiente.'));
    const limit = Math.min(Number(field.maxLength) || 100, 100);
    const saved = draft.telegraphLetters || Array.from(draft[field.id] || '');
    const letters = draft.telegraphLetters = saved.slice(0, limit);
    while (letters.length < Math.min(3, limit)) letters.push('');

    function update() {
      let last = letters.length - 1;
      while (last >= 0 && !letters[last]) last--;
      const used = letters.slice(0, last + 1);
      const gap = used.indexOf('');
      draft[field.id] = gap === -1 ? used.join('') : '';
      feedback.textContent = gap >= 0 ? 'Falta la letra del grupo ' + (gap + 1) + '.'
        : draft[field.id] ? 'Tu lectura: ' + draft[field.id] : '';
    }
    function addBox(index) {
      const label = el('label', 'telegraph-letter');
      const input = el('input');
      input.type = 'text';
      input.maxLength = 1;
      input.autocomplete = 'off';
      input.setAttribute('autocapitalize', 'characters');
      input.spellcheck = false;
      input.value = letters[index];
      input.addEventListener('input', () => {
        letters[index] = Array.from(input.value.normalize('NFC').toLocaleUpperCase('es').trim())[0] || '';
        input.value = letters[index];
        update();
      });
      label.append(el('span', null, 'Grupo ' + (index + 1)), input);
      strip.append(label);
      return input;
    }
    for (let i = 0; i < letters.length; i++) addBox(i);
    controls.append(strip);
    if (letters.length < limit) {
      const more = button('Añadir casilla', () => {
        if (letters.length >= limit) return;
        letters.push('');
        addBox(letters.length - 1).focus();
        more.disabled = letters.length >= limit;
      });
      controls.append(more);
    }
    controls.append(feedback);
    update();
    return controls;
  }

  function render({field, stage, draft, world, mode, submit, soundControls, el, button}) {
    const evidence = (stage.evidence || []).filter(clue => (clue.world || clue.role) === world);
    const receiver = world === 'A';
    const groups = receiver ? readGroups(evidence.find(clue => clue.signal)?.signal) : [];
    const plate = evidence.filter(clue => typeof clue.text === 'string' && clue.text.trim());
    if (receiver ? !groups.length || !field.options?.length : field.options?.length || !plate.length) return null;
    const form = el('form', 'mansion-controls telegraph-station');
    form.append(receiver ? showTransmission(groups, el, soundControls) : showPlate(plate, el));
    if (stage.contributions?.[world]?.done) {
      const other = receiver ? 'la casa abandonada' : 'la casa habitada';
      const status = el('p', 'telegraph-feedback',
        (receiver ? 'Acuse enviado. ' : 'Destino confirmado. Comunica la instrucción de la placa. ') +
        (mode === 'solo' ? 'Continúa en ' + other + '.' : 'Falta la confirmación de ' + other + '.'));
      status.setAttribute('role', 'status');
      form.append(status);
      return form;
    }
    form.append(receiver ? acknowledgement(field, draft, el) : translation(field, draft, el, button));
    const send = el('button', 'mansion-primary', receiver ? 'Enviar el acuse' : 'Confirmar el destino');
    send.type = 'submit';
    send.disabled = stage.ready === false;
    const note = el('p', 'telegraph-feedback');
    note.setAttribute('role', 'status');
    note.tabIndex = -1;
    if (send.disabled) note.textContent = 'Completa las acciones pendientes del escenario para transmitir.';
    form.append(send, note);
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (send.disabled) return;
      const value = draft[field.id];
      if (typeof value !== 'string' || !value.trim()) {
        note.textContent = receiver ? 'Selecciona el grupo que te ha indicado la otra casa.'
          : 'Escribe la traducción de los grupos en orden, sin dejar casillas intermedias vacías.';
        note.focus();
        return;
      }
      note.textContent = '';
      return submit({[field.id]: value});
    });
    return form;
  }

  window.MansionTelegraph = {render};
})();
