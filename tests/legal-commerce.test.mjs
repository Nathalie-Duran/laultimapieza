import test from 'node:test';
import assert from 'node:assert/strict';
import {createBilling} from '../billing.mjs';
import {createApp} from '../server.mjs';
import {request} from './http-harness.mjs';

const operator = {
  LEGAL_OPERATOR_NAME: 'Titular ficticio <QA>',
  LEGAL_TAX_ID: 'FICTICIO',
  LEGAL_BUSINESS_ADDRESS: 'Dirección ficticia de pruebas',
  LEGAL_CONTACT_PHONE: 'Teléfono de pruebas'
};
const sale = {
  BILLING_ENABLED: 'true',
  STRIPE_SECRET_KEY: 'solo-pruebas',
  STRIPE_WEBHOOK_SECRET: 'solo-pruebas',
  STRIPE_PRICE_ID: 'price_prueba',
  STRIPE_PORTAL_CONFIGURATION: 'portal_prueba',
  BILLING_TERMS_URL: 'https://www.laultimapieza.es/condiciones.html',
  BILLING_PRIVACY_URL: 'https://www.laultimapieza.es/privacidad.html'
};

test('La contratación con las condiciones propias requiere todos los datos públicos de la titular', () => {
  const available = env => createBilling(env).publicConfig().checkoutAvailable;
  assert.equal(available({...sale, ...operator}), true);
  for (const key of Object.keys(operator)) {
    assert.equal(available({...sale, ...operator, [key]: ' '}), false, key);
  }
  assert.equal(available({...sale, ...operator, BILLING_PRIVACY_URL: '/sin-publicar'}), false);
});

test('El aviso presenta los datos profesionales escapados y HEAD cuenta el mismo documento que GET', async () => {
  const server = createApp({env: {...sale, ...operator, PRIVATE_TEST: 'ficticio-reservado'}});
  try {
    const get = await request(server, '/aviso-legal.html');
    const head = await request(server, '/aviso-legal.html', {method: 'HEAD'});
    const html = await get.text();
    assert.equal(get.status, 200);
    assert.match(html, /Titular ficticio &lt;QA&gt;/);
    assert.match(html, /FICTICIO/);
    assert.doesNotMatch(html, /ficticio-reservado|solo-pruebas|PUBLIC_OPERATOR/);
    assert.equal(head.status, 200);
    assert.equal(Number(head.headers.get('content-length')), Buffer.byteLength(html));
    assert.equal(await head.text(), '');
  } finally { server.close(); }
});
