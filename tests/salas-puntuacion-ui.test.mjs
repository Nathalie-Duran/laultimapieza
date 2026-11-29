import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const source = await readFile(new URL('../web/mansion-arcade.js', import.meta.url), 'utf8');
const finding = { id: 'archivo', note: 'El registro conserva una hoja del inventario.' };

function mountRoom(withPoints) {
  const events = [];
  const proposals = [];
  const elements = new Map();
  const board = {
    mount: () => ({ update() {} })
  };
  if (withPoints) {
    board.trialScore = score => ({ textContent: score.available + ' puntos' });
    board.trialFeedback = score => score.available + ' puntos disponibles.';
  }
  class Element {
    slots = new Map();
    children = [];
    closest() { return null; }
    contains() { return true; }
    hasAttribute() { return false; }
    append(...nodes) { this.children.push(...nodes); }
    replaceChildren(...nodes) { this.children = nodes; }
    querySelector(selector) {
      if (selector === 'dialog[open]') return null;
      if (!this.slots.has(selector)) this.slots.set(selector, new Element());
      return this.slots.get(selector);
    }
    querySelectorAll() { return []; }
    focus() {}
    dispatchEvent(event) { events.push(event.type); }
  }
  const account = {
    playerId: () => 'ana',
    isSignedIn: () => true,
    async request(path, data, method) {
      assert.equal(path, '/api/valdemar/mansion/arcade');
      if (method !== 'POST') {
        return { games: [{ id: 'archivo', title: 'El archivo cifrado', prize: 0, solved: false }], findings: [] };
      }
      assert.equal(data.id, 'archivo');
      proposals.push([...data.attempt]);
      const correct = data.attempt[1] === 'SEGUNDA';
      return {
        correct, awarded: 0, findings: correct ? [finding] : [],
        ...(withPoints ? { score: { max: 10, available: 8, solved: correct, awarded: correct ? 8 : 0 } } : {})
      };
    }
  };
  runInNewContext(source, {
    document: { createElement: () => new Element() },
    window: { MesaDeJuego: board, GameAccountBridge: account },
    HTMLElement: Element,
    CustomEvent: class { constructor(type) { this.type = type; } },
    customElements: { get: id => elements.get(id), define: (id, component) => elements.set(id, component) },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} }
  });
  const Room = elements.get('mansion-arcade');
  return { room: new Room(), proposals, events };
}

for (const withPoints of [false, true]) {
  test('Ada guarda el hallazgo al confirmar el archivo ' + (withPoints ? 'con lector de puntos' : 'sin lector de puntos'), async () => {
    const { room, proposals, events } = mountRoom(withPoints);
    const press = (act, value) => room.clickControl({ target: { closest: () => ({ dataset: { act, value } }) } });
    const enter = (field, value) => room.inputControl({ target: { dataset: { field }, value } });
    await room.load();
    press('open', 'archivo');
    enter('word0', 'PRIMERA');
    enter('word1', 'ENSAYO');
    await room.check();
    assert.equal(room.games[0].solved, false);
    assert.doesNotMatch(room.notice, /hallazgo registrado/i);
    enter('word1', 'SEGUNDA');
    await room.check();
    assert.deepEqual(proposals, [['PRIMERA', 'ENSAYO'], ['PRIMERA', 'SEGUNDA']]);
    assert.match(room.notice, /hallazgo registrado/i);
    assert.doesNotMatch(room.notice, /llave/i);
    if (withPoints) assert.match(room.notice, /8 puntos disponibles/);
    assert.deepEqual(events, []);
    press('back');
    assert.ok(room.innerHTML.includes(finding.note));
    assert.match(room.innerHTML, /data-act="parte"[^>]*disabled/);
  });
}
