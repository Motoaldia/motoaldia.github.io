#!/usr/bin/env node
// Informe semanal de visitas de motoaldia.es (lo lanza .github/workflows/informe.yml).
// Lee Umami Cloud (plan gratis) por el enlace para compartir (secreto UMAMI_SHARE_ID, la parte final de
// https://cloud.umami.is/share/<id>) y abre un issue en GitHub con el resumen (le llega al dueño por correo).
const SHARE = process.env.UMAMI_SHARE_ID;
const SITE_ID = 'dfd2fe87-68e6-46e8-a160-28e0de2b4a8f';
const API = 'https://cloud.umami.is/analytics/eu/api';
if (!SHARE) { console.log('Falta UMAMI_SHARE_ID: no hay informe.'); process.exit(0); }
const share = await (await fetch(`${API}/share/${SHARE}`)).json();
if (!share.token) { console.log('Enlace de Umami no válido.'); process.exit(1); }

const DAY = 864e5;
const endAt = Date.now();
const startAt = endAt - 7 * DAY;
const get = async (path, extra = '') => {
  const r = await fetch(`${API}/websites/${SITE_ID}/${path}?startAt=${startAt}&endAt=${endAt}${extra}`,
    { headers: { 'x-umami-share-token': share.token, 'x-umami-share-context': '1', accept: 'application/json' } });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.json();
};
const val = v => (typeof v === 'object' && v !== null ? v.value : v) ?? 0;
const prev = (s, k) => (typeof s[k] === 'object' ? s[k].prev : s.comparison?.[k]) ?? null;

const s = await get('stats');
const [ref, urls, countries] = await Promise.all([
  get('metrics', '&type=referrer&limit=10').catch(() => []),
  get('metrics', '&type=path&limit=10').catch(() => []),
  get('metrics', '&type=country&limit=5').catch(() => []),
]);
const row = (k, label) => {
  const n = val(s[k]); const p = prev(s, k);
  const diff = p == null ? '' : ` (semana anterior: ${p}${p ? `, ${n >= p ? '+' : ''}${Math.round((n - p) / p * 100)} %` : ''})`;
  return `- **${label}:** ${n}${diff}`;
};
const list = (arr, empty) => arr.length ? arr.map(x => `- ${x.x || '(directo)'}: ${x.y}`).join('\n') : `- ${empty}`;
const fmt = d => new Date(d).toLocaleDateString('es-ES', { timeZone: 'Europe/Madrid', day: 'numeric', month: 'long' });

const body = `Semana del ${fmt(startAt)} al ${fmt(endAt)}.

${row('visitors', 'Personas')}
${row('visits', 'Visitas')}
${row('pageviews', 'Páginas vistas')}

### De dónde llegan
${list(ref, 'Nadie desde otra web: todo directo')}

### Páginas más vistas
${list(urls, 'Sin datos')}

### Países
${list(countries, 'Sin datos')}

Búsquedas en Google: https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fmotoaldia.es%2F

_Informe automático de cada lunes._`;

const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/issues`, {
  method: 'POST',
  headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json', 'content-type': 'application/json' },
  body: JSON.stringify({ title: `📊 Visitas de la semana (${fmt(endAt)})`, body, assignees: [process.env.GITHUB_REPOSITORY_OWNER] }),
});
console.log(`Issue: HTTP ${r.status}`);
console.log(body);
