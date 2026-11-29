// Public commercial details are supplied by the hosting environment.
const fields = [
  ['LEGAL_OPERATOR_NAME', 'Titular'],
  ['LEGAL_TAX_ID', 'NIF'],
  ['LEGAL_BUSINESS_ADDRESS', 'Domicilio profesional'],
  ['LEGAL_CONTACT_PHONE', 'Teléfono de atención']
];

export function operatorReady(env) {
  return fields.every(([key]) => typeof env[key] === 'string' && env[key].trim() !== '');
}

export function publicOperatorDetails(env) {
  const escape = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  return fields.filter(([key]) => env[key]?.trim()).map(([key, label]) =>
    '<p><strong>' + label + '</strong><br>' + escape(env[key].trim()) + '</p>'
  ).join('');
}

export function publicOperatorText(env) {
  return fields.filter(([key]) => env[key]?.trim()).map(([key, label]) =>
    label + ': ' + env[key].trim()
  );
}

export function usesOwnTerms(url) {
  if (!url) return false;
  const doc = new URL(url);
  return ['www.laultimapieza.es','laultimapieza.es'].includes(doc.hostname) && doc.pathname === '/condiciones.html';
}
