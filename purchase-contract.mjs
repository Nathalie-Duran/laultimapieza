import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {publicOperatorText} from './legal-operator.mjs';

// Freeze the same document the customer can read before paying.
export function purchaseContract(env, termsUrl, purchaseDescription) {
  const page = readFileSync(new URL('./web/condiciones.html', import.meta.url), 'utf8');
  const main = page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!main) throw new Error('Falta el texto de las condiciones de contratación.');
  const sections = main[1].replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, '');
  const paragraphs = [...sections.matchAll(/<(h[1-6]|p|li|summary)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(([, , html]) =>
    html.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) =>
      href.startsWith('mailto:') ? label : label + ' (' + new URL(href, termsUrl).href + ')'
    ).replace(/<[^>]+>/g, '').replace(/&(?:amp|nbsp|quot|lt|gt|#39);/g, entity =>
      ({'&amp;':'&','&nbsp;':' ','&quot;':'"','&lt;':'<','&gt;':'>','&#39;':"'"})[entity]
    ).replace(/\s+/g, ' ').trim()
  ).filter(Boolean);
  if (!paragraphs.length) throw new Error('Las condiciones de contratación están vacías.');
  const copy = [purchaseDescription, ...publicOperatorText(env), 'Correo de atención: info@laultimapieza.es', ...paragraphs];
  return {key:createHash('sha256').update(JSON.stringify(copy)).digest('hex'), copy};
}
