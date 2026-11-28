(() => {
  'use strict';

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function button(text, action) {
    const element = node('button', 'fc-action', text);
    element.type = 'button';
    element.addEventListener('click', action);
    return element;
  }
  function field(title, values, change) {
    const label = node('label', 'fc-field');
    const select = node('select');
    for (const [value, text] of values) {
      const option = node('option', '', text);
      option.value = value;
      select.append(option);
    }
    select.addEventListener('change', change);
    label.append(node('span', '', title), select);
    return {label, select};
  }
  function output() {
    const text = node('p', 'fc-status');
    text.setAttribute('role', 'status');
    return text;
  }
  function columns(lines) {
    return lines.filter(line => line.includes('|')).map(line => line.split('|').map(cell => cell.trim()));
  }
  function source(lines) {
    const detail = node('details', 'fc-source');
    detail.append(node('summary', '', 'Consultar el documento completo'));
    lines.forEach(line => detail.append(node('p', '', line)));
    return detail;
  }
  function intro(box, title, prompt) {
    box.append(node('h6', '', title), node('p', 'fc-prompt', prompt));
  }

  // Each bench receives only the material already projected for the active role.
  function loanIndex(box, lines) {
    const rows = columns(lines);
    const loans = rows.map(([name, marks, entry]) => {
      const sign = marks?.split(';').map(s => s.trim());
      const date = entry?.match(/día\s+(\d+)/i)?.[1];
      return sign?.length === 2 && date ? {name, sound:sign[0], edge:sign[1], date, entry} : null;
    });
    if (!loans.length || loans.some(loan => !loan)) return false;
    intro(box, 'Fichero de préstamos', 'Cruza el sonido del obturador, el borde del carrete y el día del préstamo. Puedes empezar por cualquiera.');
    const rail = node('div', 'fc-fields');
    const selectors = [];
    const count = output();
    const cards = node('div', 'fc-loans');
    for (const [key, title] of [['sound','Obturador'], ['edge','Borde'], ['date','Día']]) {
      const choices = [...new Set(loans.map(loan => loan[key]))].map(value => [value,value]);
      const {label,select} = field(title,[['','Todos'], ...choices],draw);
      selectors.push([key, select]);
      rail.append(label);
    }
    function draw() {
      const visible = loans.filter(loan => selectors.every(([key, sel]) => !sel.value || loan[key] === sel.value));
      count.textContent = visible.length === 1 ? '1 ficha coincide.' : visible.length + ' fichas coinciden.';
      cards.replaceChildren();
      for (const loan of visible) {
        const card = node('article', 'fc-index-card');
        card.append(node('strong','',loan.name), node('span','',loan.sound + ' · ' + loan.edge), node('p','',loan.entry));
        cards.append(card);
      }
    }
    box.append(rail,count,cards);
    draw();
    return true;
  }

  function contactStrip(box, lines) {
    const [header,...rows] = columns(lines);
    if (header?.length !== 3 || rows.length < 4 || rows.some(row => row.length !== 3)) return false;
    intro(box, 'Tendedero de la ráfaga', 'Examina cada tira y cuelga las cuatro que quieras contrastar. Puedes retirarlas y cambiar su orden antes de resolver.');
    const select = node('div', 'fc-film-strip');
    const lamp = node('div', 'fc-lightbox');
    const detail = node('div', 'fc-frame-data');
    const queue = node('ol', 'fc-sequence');
    const status = output();
    let current = 0;
    const chosen = [];
    const chips = rows.map(([title], i) => {
      const chip = button(title, () => inspect(i));
      select.append(chip);
      return chip;
    });
    const add = button('Colgar esta tira', () => {
      chosen.push(current); redraw(); inspect(current);
      status.textContent = rows[current][0] + ' queda en la posición ' + chosen.length + '.';
    });
    function inspect(i) {
      current = i;
      chips.forEach((chip,j) => chip.setAttribute('aria-pressed',String(j === i)));
      detail.replaceChildren(node('strong','',rows[i][0]));
      for (let j=1;j<header.length;j++) detail.append(node('small','',header[j]),node('p','',rows[i][j]));
      add.disabled = chosen.includes(i) || chosen.length >= 4;
    }
    function redraw() {
      queue.replaceChildren();
      chosen.forEach((index, position) => {
        const row = node('li');
        const earlier = button('Adelantar', () => {
          [chosen[position-1], chosen[position]] = [chosen[position], chosen[position-1]];
          redraw(); chips[index].focus(); status.textContent = rows[index][0] + ' pasa a la posición ' + position + '.';
        });
        earlier.disabled = !position;
        earlier.setAttribute('aria-label','Adelantar ' + rows[index][0]);
        const remove = button('Retirar', () => {
          chosen.splice(position,1); redraw(); inspect(index); chips[index].focus();
          status.textContent = 'Has retirado ' + rows[index][0] + '.';
        });
        remove.setAttribute('aria-label','Retirar ' + rows[index][0]);
        row.append(node('strong','',rows[index][0]),earlier,remove); queue.append(row);
      });
    }
    queue.setAttribute('aria-label','Orden provisional de las tiras');
    lamp.append(detail,add);
    box.append(select,lamp,queue,status);
    inspect(0);
    return true;
  }

  function clockBench(box, lines) {
    const matches = [...lines.join(' ').matchAll(/\b([01]?\d|2[0-3]):([0-5]\d)\b/g)];
    if (matches.length !== 4) return false;
    const ticks = matches.slice(0,2).map(m => Number(m[1])*60 + Number(m[2]));
    intro(box, 'Sincronizador de relojes', 'Lee la referencia de calibración, elige qué ajuste aplicarías a la cámara y compara tus dos horas con el relevo.');
    box.append(node('p','fc-reference',lines.join(' ')));
    const offsets = [['','Elige un ajuste'], ...[-2,-1,0,1,2].map(n => [String(n),n === 0 ? 'Sin ajuste' : (n>0?'Sumar ':'Restar ') + Math.abs(n) + (Math.abs(n)===1?' minuto':' minutos')])];
    const tools = field('De hora de cámara a hora del paseo',offsets,draw);
    const clocks = node('div', 'fc-clocks');
    clocks.setAttribute('aria-live','polite');
    function draw() {
      clocks.replaceChildren();
      ticks.forEach((t,i) => {
        const strip = node('div','fc-clock');
        const minute = (t + Number(tools.select.value) + 1440) % 1440;
        const display = tools.select.value === '' ? '—' : String(Math.floor(minute/60)).padStart(2,'0') + ':' + String(minute%60).padStart(2,'0');
        strip.append(node('span','',(i?'Miel':'Tiza') + ' · Cámara ' + matches[i][0]),node('strong','',display),node('small','','Hora del paseo'));
        clocks.append(strip);
      });
    }
    box.append(tools.label,clocks); draw(); return true;
  }

  function cropDesk(box, lines) {
    const parts = lines.map(line => line.match(/^(.+?):\s*x=(\d+)\s+a\s+x=(\d+)\.?$/)).filter(Boolean);
    if (parts.length < 2 || !lines.some(line=>line.includes('12 cm'))) return false;
    intro(box,'Marginador de imprenta','Desplaza la ventana de diez centímetros. Las franjas rayadas quedan fuera de la copia. Comprueba cuánto conserva la ventana de cada rasgo.');
    const controls = field('Borde izquierdo de la ventana',[[0,'0 cm'],[1,'1 cm'],[2,'2 cm']],draw);
    const diagram = node('div','fc-margin');
    const ruler = node('div','fc-scale');
    for (let n=0;n<=12;n+=2) ruler.append(node('span','',''+n));
    diagram.append(ruler);
    const rows = parts.map(([,title,x,y])=>{
      const name = node('span','fc-strip-label',title);
      const track = node('div','fc-rule');
      const strip = node('span','fc-exposure');
      strip.style.left = Number(x)/12*100+'%'; strip.style.width = (Number(y)-Number(x))/12*100+'%';
      track.append(strip); diagram.append(name,track);
      return {name,title,x:Number(x),y:Number(y)};
    });
    const readout = output();
    function draw() {
      const start = Number(controls.select.value);
      diagram.style.setProperty('--cut-left',(start/12*100)+'%');
      diagram.style.setProperty('--cut-right',((2-start)/12*100)+'%');
      rows.forEach(({name,title,x,y})=>{
        const visible = Math.max(0,Math.min(start+10,y)-Math.max(start,x));
        name.textContent = title + ' · ' + visible + ' de ' + (y-x) + ' cm';
      });
      readout.textContent = 'Ventana de x=' + start + ' a x=' + (start+10) + ' cm.';
    }
    box.append(controls.label,diagram,readout); draw(); return true;
  }

  function uniformDesk(box, lines) {
    const [header,...rows] = columns(lines);
    if (header?.length !== 3 || rows.length < 2 || rows.some(row=>row.length!==3)) return false;
    intro(box,'Mesa de atribuciones','Reúne la ropa y el movimiento de cada ficha. Marca qué datos querrías citar cuando redactéis el pie de foto.');
    const board = node('div','fc-attributions');
    const result = node('ul','fc-extracts');
    const selections = new Map();
    const count = output();
    for (const [person,outfit,action] of rows) {
      const card = node('article','fc-person');
      card.append(node('strong','',person));
      for (const [label,value] of [[header[1],outfit],[header[2],action]]) {
        const key = person+' · '+label;
        const b = button(value,()=>{
          if (selections.has(key)) selections.delete(key); else selections.set(key,person+' · '+value);
          b.setAttribute('aria-pressed',String(selections.has(key)));
          result.replaceChildren(...[...selections.values()].map(v=>node('li','',v)));
          count.textContent = selections.size === 1 ? '1 dato marcado para el pie de foto.' : selections.size+' datos marcados para el pie de foto.';
        });
        b.setAttribute('aria-pressed','false'); card.append(node('small','',label),b);
      }
      board.append(card);
    }
    box.append(board,count,result); return true;
  }

  const benches = [
    ['prestamos',loanIndex], ['contacto',contactStrip], ['perito',clockBench],
    ['franjas',cropDesk], ['manga',uniformDesk]
  ];
  window.FotoclubValdemar = {
    material({body, lines, item, index, caseId}) {
      if (Number(caseId)!==7 || benches[index]?.[0]!==item.id) return false;
      const box = node('section','fc-bench');
      if (!benches[index][1](box,lines)) return false;
      if (item.id!=='perito') box.append(source(lines));
      body.append(box);
      return true;
    }
  };
})();
