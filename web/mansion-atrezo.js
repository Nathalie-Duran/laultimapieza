(() => {
  'use strict';
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function photograph(name) {
    const photo = element('img', 'atrezo-photo');
    photo.src = '/mansion-instrument-' + name + '.webp';
    photo.alt = '';
    photo.decoding = 'async';
    photo.draggable = false;
    return photo;
  }

  function clock(field, draft) {
    const shortHand = field.id === 'agujaHoras';
    const wrap = element('fieldset', 'mansion-control atrezo-control');
    const figure = element('div', 'atrezo-clock');
    const dial = element('div', 'atrezo-clock-dial');
    const hand = element('span', 'atrezo-clock-hand' + (shortHand ? ' short' : ''));
    const hub = element('span', 'atrezo-clock-hub');
    const readout = element('output', 'atrezo-readout');
    const buttons = [];
    const options = field.options;
    const roman = ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
    let active = options.findIndex(option => String(option.value) === String(draft[field.id]));
    dial.setAttribute('role', 'radiogroup');
    dial.setAttribute('aria-label', field.label);
    hand.setAttribute('aria-hidden', 'true');
    hub.setAttribute('aria-hidden', 'true');
    function show() {
      const tabStop = active < 0 ? 0 : active;
      for (const [index, button] of buttons.entries()) {
        button.tabIndex = index === tabStop ? 0 : -1;
        button.setAttribute('aria-checked', String(index === active));
      }
      hand.hidden = active < 0;
      if (active < 0) { readout.textContent = shortHand?'Elige la hora que te indica la otra casa.':'Elige los minutos que corresponden al numeral observado en la otra casa.'; return; }
      const option=options[active];
      const position=option.clockPosition??(shortHand?Number(option.value)%12:Number(option.value)/5);
      const value=shortHand?(position||12):position*5;
      hand.style.setProperty('--hand-angle', (position*30)+'deg');
      readout.textContent = (shortHand ? 'Hora elegida · ' : 'Minutos elegidos · ') + value;
    }
    function choose(index) {
      active = index;
      draft[field.id] = String(options[index].value);
      show();
    }
    for (const [index, option] of options.entries()) {
      const position=option.clockPosition??(shortHand?Number(option.value)%12:Number(option.value)/5);
      const value=shortHand?(position||12):position*5;
      const angle = position * Math.PI / 6;
      const button = element('button', 'atrezo-hour-mark', shortHand ? roman[position] : String(value).padStart(2, '0'));
      button.type = 'button';
      button.setAttribute('role', 'radio');
      button.setAttribute('aria-label', option.label);
      button.style.left = (50 + 40 * Math.sin(angle)) + '%';
      button.style.top = (50 - 40 * Math.cos(angle)) + '%';
      button.addEventListener('click', () => choose(index));
      button.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % options.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + options.length) % options.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = options.length - 1;
        else return;
        event.preventDefault();
        choose(next);
        buttons[next].focus();
      });
      buttons.push(button);
      dial.append(button);
    }
    dial.append(hand, hub);
    figure.append(photograph('reloj'), dial);
    wrap.append(element('legend', null, field.label), figure, readout);
    show();
    return wrap;
  }

  // The pilot tone demonstrates the receiver's pitch. Only the episode judges the station.
  async function soundPilot(index, count) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    let context;
    try {
      context = new Audio();
      await context.resume();
      const tone = context.createOscillator();
      const volume = context.createGain();
      tone.frequency.value = 220 + 330 * index / Math.max(1, count - 1);
      tone.type = 'triangle';
      tone.connect(volume);
      volume.connect(window.GamePreferences?.audioOutput(context) || context.destination);
      const start = context.currentTime;
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(0.06, start + 0.035);
      volume.gain.exponentialRampToValueAtTime(0.001, start + 0.5);
      const ended = new Promise(resolve => { tone.onended = resolve; });
      tone.start(start);
      tone.stop(start + 0.52);
      await ended;
      return true;
    } catch {
      return false;
    } finally {
      if (context && context.state !== 'closed') await context.close().catch(() => {});
    }
  }

  function radio(field, draft) {
    const calibration = field.id === 'division';
    const entries = (field.options?.length ? field.options : Array.from({length:12}, (_, i) => {
      const value = String(600 + i * 10);
      return {value, label:value};
    })).map(option => ({value:String(option.value), label:String(option.label)}));
    const divisionNumber = entry => Number(entry.label.match(/\d+/)?.[0]);
    entries.sort((a, b) => calibration ? divisionNumber(a) - divisionNumber(b) : Number(a.value) - Number(b.value));
    const last = entries.length - 1;
    const marks = calibration ? entries.map(entry => String(divisionNumber(entry))) : entries.map(entry => entry.label);
    if (calibration) marks.push(String(divisionNumber(entries[last]) + 1));
    const step = entries.length > 1 ? Number(entries[1].value) - Number(entries[0].value) : 0;
    const frequencyScale = !calibration && step > 0 && entries.every((entry,i) =>
      Number(entry.value) === Number(entries[0].value) + i * step);
    const previous = entries.findIndex(entry => entry.value === draft[field.id]);
    const storedReference = entries.find(entry => entry.value === draft.radioReference);
    let reference = marks.indexOf(storedReference ? String(divisionNumber(storedReference)) : draft.radioReference);
    let index = previous >= 0 ? previous : Math.max(reference, 0);
    let selected = previous >= 0;
    const wrap = element('fieldset', 'mansion-control atrezo-control ada-bench');
    const desk = element('div', 'ada-console');
    const controls = element('div', 'ada-controls');
    const figure = element('div', calibration ? 'ada-comparator' : 'atrezo-radio');
    const glass = element('div', 'atrezo-radio-scale');
    const ticks = element('span', 'atrezo-ticks');
    const needle = element('span', 'atrezo-radio-needle');
    const witness = element('span', 'ada-witness');
    const input = element('input', 'atrezo-tuner');
    const readout = element('output', 'atrezo-readout');
    const instructions = calibration
      ? 'Marca primero la lectura que se ve en la antena de la casa habitada. Después mueve la aguja según tu tarjeta.'
      : 'Busca en tu tabla la división que ha obtenido la otra casa. Desliza el dial hasta su frecuencia o gira el mando paso a paso.';
    function key(label, handler) {
      const node = element('button', 'ada-key', label);
      node.type = 'button';
      node.addEventListener('click', handler);
      return node;
    }
    function position(i) { return (100 * i / Math.max(1, marks.length - 1)) + '%'; }
    function format(entry) {
      if (calibration) return 'División ' + entry.label;
      return /kHz/i.test(entry.label) ? entry.label : entry.label + ' kHz';
    }
    function choose(i) {
      if (calibration && reference < 0) return;
      index = Math.max(0, Math.min(last, i));
      selected = true;
      draft[field.id] = entries[index].value;
      paint();
    }
    for (const item of [ticks, needle, witness]) item.setAttribute('aria-hidden', 'true');
    ticks.style.setProperty('--radio-intervals', String(Math.max(1, marks.length - 1)));
    marks.forEach((markValue, i) => {
      if (!calibration && entries.length > 6 && i % 3 && i !== last) return;
      const mark = element('span', 'atrezo-tick-label', markValue.replace(/\s*kHz$/i, ''));
      mark.style.left = position(i);
      ticks.append(mark);
    });
    input.type = 'range';
    input.min = frequencyScale ? entries[0].value : '0';
    input.max = frequencyScale ? entries[last].value : String(last);
    input.step = frequencyScale ? String(step) : '1';
    if (calibration) input.style.width = position(last);
    input.setAttribute('aria-label', field.label);
    const adjust = () => choose(frequencyScale ? entries.findIndex(entry => entry.value === input.value) : Number(input.value));
    input.addEventListener('input', adjust);
    input.addEventListener('click', adjust); // Also accept a deliberate tap on the current mark.
    input.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault(); adjust();
    });
    glass.append(ticks, witness, needle, input);
    const referenceKeys = [];
    if (calibration) {
      figure.append(element('strong','ada-plate-name','Comparador de agujas'), glass,
        element('span','ada-gauge-key','▼ Testigo de antena　│ Aguja del receptor'));
      const choices = element('fieldset','ada-reference');
      choices.append(element('legend',null,'Marca del testigo que te comunican'));
      const row = element('div','ada-keyrow');
      marks.forEach((mark, i) => {
        const pin = key(mark, () => {
          if (reference !== i) {
            reference = index = i;
            selected = false;
            delete draft[field.id];
            draft.radioReference = mark;
          }
          paint();
        });
        pin.setAttribute('aria-label','Fijar el testigo en ' + mark);
        referenceKeys.push(pin); row.append(pin);
      });
      choices.append(row); controls.append(choices);
    } else {
      figure.append(photograph('radio'), glass);
    }
    const minus = key('−', () => choose(index - 1));
    const plus = key('+', () => choose(index + 1));
    const unit = calibration ? 'una división' : 'una posición del dial';
    minus.setAttribute('aria-label', 'Bajar ' + unit);
    plus.setAttribute('aria-label', 'Subir ' + unit);
    const steps = element('div','ada-stepper');
    steps.append(minus,readout,plus); controls.append(steps);
    let playing = false;
    const sample = key('Escuchar el oscilador', async () => {
      if (!selected || playing) return;
      playing = sample.disabled = true;
      const startedAt = index;
      const played = await soundPilot(startedAt, entries.length);
      playing = false;
      sample.disabled = !selected;
      if (!played && startedAt === index) signalText.textContent = toneText() + ' · Audio no disponible.';
    });
    const pilot = element('div','ada-pilot');
    const signalText = element('span','ada-pilot-caption');
    const trace = element('span','ada-oscillogram');
    trace.setAttribute('aria-hidden','true');
    signalText.setAttribute('role','status');
    if (!calibration) {
      pilot.append(trace, signalText, sample);
      controls.append(pilot);
    }
    function toneText() {
      return 'Tono de prueba ' + (index < entries.length / 3 ? 'grave' : index < entries.length * 2 / 3 ? 'medio' : 'agudo');
    }
    function paint() {
      input.value = frequencyScale ? entries[index].value : String(Math.min(index,last));
      input.disabled = calibration && reference < 0;
      minus.disabled = input.disabled || (selected && index === 0);
      plus.disabled = input.disabled || index > last || (selected && index === last);
      input.setAttribute('aria-valuetext', selected ? format(entries[index]) : 'Pendiente de ajustar');
      needle.hidden = !selected;
      needle.style.left = position(index);
      witness.hidden = !calibration || reference < 0;
      if (reference >= 0) witness.style.left = position(reference);
      referenceKeys.forEach((node,i) => node.setAttribute('aria-pressed', String(i === reference)));
      if (selected) {
        const delta = index - reference;
        readout.textContent = format(entries[index]) + (calibration && reference >= 0
          ? ' · ' + (delta > 0 ? '+' : '') + delta + ' respecto al testigo' : '');
      } else {
        readout.textContent = calibration
          ? (reference < 0 ? 'Testigo sin fijar' : 'Testigo en ' + marks[reference] + ' · Aguja pendiente')
          : 'Dial sin ajustar';
      }
      if (!calibration) {
        sample.disabled = playing || !selected;
        signalText.textContent = selected ? toneText() : 'Oscilador en reposo';
        trace.dataset.active = String(selected);
        trace.style.setProperty('--ada-wavelength', (26 - 15 * index / Math.max(1,last)) + 'px');
      }
    }
    desk.append(figure,controls);
    wrap.append(element('legend',null,field.label),element('p','ada-instructions',instructions),desk);
    paint();
    return wrap;
  }
  window.MansionAtrezo = Object.freeze({clock, radio});
})();
