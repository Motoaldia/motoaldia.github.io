#!/usr/bin/env node
// Generador de fichas estáticas por modelo (SEO) para MotoAlDía.
// Uso: node tools/gen-motos.mjs [raíz-del-sitio]   (por defecto, la carpeta padre de tools/)
// Lee `const MODELS=[...]` de index.html (solo lectura), lo evalúa en un sandbox de vm
// sin acceso a nada, y escribe /motos/<slug>/index.html, /motos/index.html,
// /sitemap-motos.xml, /sitemap-main.xml, /sitemap.xml y /robots.txt.
// También genera /guias/ (contenido en tools/gen-guias.mjs) y /sitemap-guias.xml.
// Para añadir motos: añade su `id` de MODELS a la lista IDS de abajo y vuelve a ejecutarlo.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { buildGuias } from './gen-guias.mjs';

const ROOT = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const SITE = 'https://motoaldia.es';
const LASTMOD = '2026-12-20';
// Fecha del último cambio de la app (index.html), para sitemap-main.xml.
const APP_LASTMOD = '2026-12-22';
// Fecha de las guías que aún no llevan `modified` propio: no cambia al regenerar las fichas.
const GUIAS_LASTMOD = '2026-12-13';
// Las fichas de motos con cadena cambiaron este día (enlace a la guía de la cadena).
const CADENA_LASTMOD = '2026-12-21';
const conCadena = m => /cadena/i.test(m.tx);
// Todas las fichas cambiaron este día (enlace a la guía de frío y hielo).
const HIELO_LASTMOD = '2026-12-22';

// Los más matriculados según ANESDOR (orden de aparición en las páginas).
const IDS = [
  'yamaha-nmax125', 'honda-pcx125', 'honda-forza125', 'honda-sh125i', 'honda-adv350',
  'yamaha-xmax125', 'kymco-agilitys125', 'yamaha-mt07', 'kawasaki-z900', 'honda-cb500',
  // Ampliación: scooters 125 y motos de carné A2 muy matriculadas en España.
  'vespa-primavera125', 'piaggio-liberty125', 'sym-symphonysr125', 'kymco-skytown125', 'kymco-dtx125',
  'zontes-125x', 'zontes-368g', 'honda-forza350', 'kawasaki-z650', 'yamaha-mt03',
  'honda-cl500', 'honda-cb750hornet', 'triumph-trident660', 'yamaha-tracer7', 'suzuki-vstrom650',
  'benelli-trk502', 'voge-625dsx', 'voge-ds800xrally', 'yamaha-tenere700', 'honda-nc750x',
];
// Máximo de fichas en «Otras motos» de cada página (mismo tipo/carné primero).
const OTRAS_MAX = 9;

// ---------- Lectura de datos de la app ----------
const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

// Saca el literal que empieza en el corchete tras `marker`, respetando cadenas y comentarios.
function literal(marker, open = '[') {
  const close = open === '[' ? ']' : '}';
  const i = src.indexOf(marker);
  if (i < 0) throw new Error('No encuentro ' + marker + ' en index.html');
  const start = src.indexOf(open, i + marker.length - 1);
  let d = 0, q = null;
  for (let j = start; j < src.length; j++) {
    const c = src[j];
    if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '/' && src[j + 1] === '*') { j = src.indexOf('*/', j + 2) + 1; continue; }
    if (c === open) d++;
    else if (c === close && --d === 0) {
      const code = src.slice(start, j + 1);
      if (code.includes('${')) throw new Error('Literal con interpolación en ' + marker);
      return vm.runInNewContext('(' + code + ')', Object.create(null), { timeout: 1000 });
    }
  }
  throw new Error('Literal sin cerrar: ' + marker);
}
const MODELS = literal('const MODELS=[');
const TASKS = literal('const TASKS=[');
// Intervalo de aceite comprobado en el manual, por modelo: { id: [km, 'manual'] }. El resto usa el orientativo de TASKS.
const OIL_MAN = literal('OIL_MAN={', '{');
// Litros de aceite leídos en el manual oficial (22-12-2026), con año y página impresa. Solo motos con manual leído:
// SH125i y NMAX 125 añadidas el 23-12-2026 (manuales de Honda UK y Yamaha Europa). La NMAX solo tiene una cifra (sin «con»).
// NMAX 125: norma corregida el 24-12-2026 a «JASO MA o MB», como dice su manual (p. 8-1).
// XMAX 125 añadida el 23-12-2026 (manual 2DM de 2016, Yamaha Europa, en portugués). Forza 125: sin manual oficial descargable, no se añade.
const OIL_CAP = {
  'honda-pcx125': { man: 'manual del propietario PCX125 (WW125/A) de 2024, Honda España', pag: 'p. 94 y 161', u: 'https://motos.honda.es/wp-content/uploads/manuales/WW125A_OM_35K1YC20_spa_WEB.pdf',
    sin: '0,8 L', con: '0,85 L si además se limpia el filtro tamiz', conQ: 'con limpieza del filtro tamiz' },
  'yamaha-mt07': { man: 'manual del propietario MT-07 de septiembre de 2014, Yamaha Europa (en inglés)', pag: 'p. 8-1', u: 'https://cdn.yamaha-motor.eu/owner-manuals/Motorcycles/P1WS28199E2E.PDF',
    sin: '2,3 L', con: '2,6 L si también cambias el filtro de aceite', conQ: 'con cambio de filtro' },
  'kawasaki-z900': { man: 'manual del propietario Z900 de 2016, Kawasaki (edición en español publicada por Auteco)', pag: 'p. 27 y 119', u: 'https://blog.auteco.com.co/wp-content/uploads/2020/06/Manual-de-propietario_z900.pdf',
    sin: '3,2 L', con: '3,6 L si también cambias el filtro de aceite', conQ: 'con cambio de filtro' },
  'honda-sh125i': { man: 'manual del propietario SH125i/SH150i de 2021, Honda Reino Unido (en inglés)', pag: 'p. 101 y 153', u: 'https://www.honda.co.uk/motorcycles/my-bike/honda-motorcycles-owners-manuals/_jcr_content/par1/textcolumnwithimagem/textColumn/richtextdownload_90f/file.res/SH125_SH150%2021YM%20Owners%20Manual.pdf',
    sin: '0,8 L', con: '0,9 L si además se limpia el filtro tamiz', conQ: 'con limpieza del filtro tamiz' },
  'yamaha-nmax125': { man: 'manual del propietario NMAX 125 (GPD125-A) de diciembre de 2016, Yamaha Europa (en inglés)', pag: 'p. 8-1', u: 'https://cdn2.yamaha-motor.eu/prod/owner-manuals/Scooters/PBV3F8199E1E.PDF',
    sin: '0,90 L', nota: 'Es el manual de la primera NMAX 125, que pide aceite API SG o superior con norma JASO MA o MB; si la tuya es de 2021 o posterior, comprueba cifra y norma en su manual.' },
  'yamaha-xmax125': { man: 'manual del propietario XMAX 125 (YP125RA, 2DM) de abril de 2016, Yamaha Europa (en portugués)', pag: 'p. 6-12 y 8-1', u: 'https://cdn2.yamaha-motor.eu/prod/owner-manuals/Scooters/P2DMF819DP3P_1.pdf',
    sin: '1,40 L', con: '1,50 L si también cambias el filtro de aceite', conQ: 'con cambio de filtro', nota: 'Es el manual de la XMAX 125 de 2014 a 2017, que pide aceite API SG o superior con norma JASO MA; si la tuya es de 2018 o posterior, comprueba cifra y norma en su manual.' },
};
const capCon = c => c.con ? c.con.split(' si ')[0] : '';
// Tiendas afiliadas (solo lectura). Se usan las activas (on) de neumáticos, como en la app.
const AFF = literal('const AFF={', '{');
const awin = (st, u) => st.amz ? u : 'https://www.awin1.com/cread.php?awinmid=' + st.mid + '&awinaffid=' + AFF.id + '&ued=' + encodeURIComponent(u);
const TIRE_STORES = (AFF.stores || []).filter(x => x.on && (x.cats || []).includes('neum') && x.mid !== 10499); // 10499: no sale en las fichas
// Amazon activo para una categoría (aceite, cadena…), o null. Para los botones de las fichas.
const amzFor = cat => (AFF.stores || []).find(x => x.amz && x.on && x.q && (x.cats || []).includes(cat)) || null;
const AMZ_NOTE = ' En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.';
// Atributos de Umami de cada botón de tienda de las fichas (sin datos personales).
const umAff = (tienda, cat) => `data-umami-event="afiliado-clic" data-umami-event-tienda="${esc(tienda)}" data-umami-event-cat="${esc(cat)}" data-umami-event-origen="ficha"`;
// Texto de la ITV tal como lo dice la app
const ITV_TXT = (src.match(/Las motos pasan la primera ITV a los 4 años y después cada 2\./) || [])[0];
const ITV_CIC = (src.match(/Los ciclomotores pasan la primera ITV a los 3 años y después cada 2\./) || [])[0];
if (!ITV_TXT) throw new Error('No encuentro el texto de la ITV en index.html');
// Umami: copiado tal cual de index.html
const UMAMI = (src.match(/<script defer src="https:\/\/cloud\.umami\.is\/script\.js"[^>]*><\/script>/) || [])[0];
if (!UMAMI) throw new Error('No encuentro el script de Umami en index.html');

// ---------- Aceite verificado en fuente del fabricante ----------
// MODELS (index.html) sigue diciendo «Pendiente de verificar» en estas motos; aquí va el dato
// comprobado en fuente oficial, con su fuente y la fecha de comprobación.
// `lastmod` es la fecha en que cambió la ficha (para el sitemap). Solo datos con fuente.
const OIL_OK = {
  'honda-forza350': {
    lastmod: '2026-12-14', checked: '14 de diciembre de 2026',
    oil: '10W-30 JASO MB', km: 12000,
    items: [
      '<b>Norma completa:</b> SAE 10W-30, JASO T 903 MB, API SG o superior. Sin la etiqueta «Energy Conserving» ni «Resource Conserving».',
      '<b>Cantidad:</b> 1,3 L tras el vaciado; 1,5 L si cambias también el filtro; 1,8 L tras desmontar el motor (es la cifra que da Honda España en su ficha técnica).',
      '<b>Cuándo cambiarlo:</b> el indicador de cambio de aceite avisa por primera vez a los 1.000 km y después cada 12.000 km (versiones europeas).',
    ],
    note: 'Según el manual europeo de 2021 (en inglés, pp. 31, 87 y 149); comprueba el de tu año. Honda España no publica en PDF el manual de la Forza 350: pídelo en tu concesionario.',
    src: [
      ['Honda España: ficha técnica de la Forza 350', 'https://www.honda.es/motorcycles/range/scooter/forza-350/specifications.html'],
      ['Manual del propietario Honda Forza 350 2021, edición europea en inglés (alojado por el distribuidor de Honda en Rumanía)', 'https://honda-moto.ro/wp-content/uploads/OM_Forza350_2021_EN.pdf'],
    ],
  },
};

const byId = new Map(MODELS.map(m => [m.id, m]));
const REQ = ['b', 'n', 'k', 'cc', 'lic', 'y', 'tf', 'tr', 'oil', 'tx', 'used'];
const missing = [];
const motos = IDS.map(id => {
  const m = byId.get(id);
  if (!m) throw new Error('No existe en MODELS: ' + id);
  REQ.forEach(f => { if (m[f] == null || m[f] === '' || (Array.isArray(m[f]) && !m[f].length)) missing.push(id + ': falta ' + f); });
  const ok = OIL_OK[id];
  return { ...m, ...(ok ? { oil: ok.oil, oilOk: ok } : {}), lastmod: [LASTMOD, ok ? ok.lastmod : '', conCadena(m) ? CADENA_LASTMOD : '', HIELO_LASTMOD].sort().pop(), slug: slugify(m.b + ' ' + m.n), full: m.b + ' ' + m.n };
});
const maxDate = ds => ds.reduce((a, b) => (b > a ? b : a), LASTMOD);

// ---------- Utilidades ----------
function slugify(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtKm = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const url = m => `${SITE}/motos/${m.slug}/`;
const jsonLd = o => JSON.stringify(o).replace(/</g, '\\u003c');

function title(m) {
  const opts = [
    `${m.full}: aceite, neumáticos y mantenimiento | MotoAlDía`,
    `${m.full}: aceite, neumáticos y mantenimiento`,
    `${m.full}: aceite y neumáticos | MotoAlDía`,
    `${m.full}: aceite y neumáticos`,
  ];
  return opts.find(t => t.length <= 60) || opts[opts.length - 1];
}
function description(m) {
  const base = `${m.full}: aceite ${m.oil}; neumáticos ${m.tf} delante y ${m.tr} detrás.`;
  const tails = [
    ' Mantenimiento orientativo, cuándo pasa la ITV y qué revisar si la compras de segunda mano.',
    ' Mantenimiento orientativo, ITV y qué revisar si la compras de segunda mano.',
    ' Mantenimiento, ITV y qué revisar si la compras de segunda mano.',
    ' Mantenimiento orientativo, ITV y qué revisar de segunda mano.',
    ' Mantenimiento, cuándo pasa la ITV y qué revisar de segunda mano.',
    ' Mantenimiento, ITV y qué revisar de segunda mano.',
    ' Mantenimiento, ITV y segunda mano.',
    ' Mantenimiento e ITV.',
  ];
  // La más larga que no pase de 160 caracteres (objetivo: 140–160).
  const ok = tails.map(t => base + t).filter(d => d.length <= 160).sort((a, b) => b.length - a.length);
  return ok[0] || base;
}

function maintenance(m) {
  return TASKS.filter(t => (!t.skip || t.skip !== m.t) && (!t.only || t.only === m.t)).map(t => {
    const p = [], man = t.id === 'aceite' ? OIL_MAN[m.id] : null;
    if (man) return `<li><b>${esc(t.n)}</b>: cada ${fmtKm(man[0])} km o cada año, lo que llegue antes (los km, según el manual: ${esc(man[1])}; si la tuya es de otro año, mira el suyo)</li>`;
    if (t.km) p.push(`cada ${fmtKm(t.km)} km`);
    if (t.mo) p.push(t.mo % 12 === 0 ? `${t.mo / 12 === 1 ? 'cada año' : 'cada ' + t.mo / 12 + ' años'}` : `cada ${t.mo === 1 ? 'mes' : t.mo + ' meses'}`);
    const extra = t.id === 'aceite' ? ` (orientativo: manda tu manual${m.oilOk && m.oilOk.km ? `; el europeo de 2021 dice ${fmtKm(m.oilOk.km)} km` : ', y muchas motos piden menos km'})` : '';
    return `<li><b>${esc(t.n)}</b>: ${t.rev ? 'revisarla ' : ''}${p.join(' o ')}${t.km && t.mo ? ', lo que llegue antes' : ''}${extra}</li>`;
  }).join('');
}

// ---------- Plantilla ----------
const CSS = `:root{color-scheme:light dark;--bg:#F4F5F2;--card:#fff;--ink:#1B2023;--mute:#586165;--line:#D5DAD6;--y:#F2C200;--r:#E8392F;--a:#B3261E}
@media (prefers-color-scheme:dark){:root{--bg:#14181A;--card:#1E2427;--ink:#ECEFEA;--mute:#9AA5A8;--line:#333D41;--a:#FF8A80}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow-wrap:anywhere}
header{background:#1B2023;color:#ECEFEA;border-bottom:4px solid var(--y)}
.w{max-width:760px;margin:0 auto;padding:0 16px}
header .w{display:flex;align-items:center;gap:10px;padding-top:10px;padding-bottom:10px}
header a{color:#ECEFEA;text-decoration:none;font-weight:700}header img{display:block}
nav.bc{font-size:14px;color:var(--mute);margin:14px 0 4px}nav.bc a{color:inherit}
h1{font-size:34px;line-height:1.1;margin:6px 0 12px}
h2{font-size:22px;line-height:1.2;margin:0 0 10px;padding-left:10px;border-left:5px solid var(--y)}
a{color:var(--a)}
section{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px;margin:14px 0}
dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:0}dt{color:var(--mute)}dd{margin:0;font-weight:600}
ul{margin:0;padding-left:20px}li{margin:4px 0}
.v{font-size:22px;font-weight:700;margin:0}.n{color:var(--mute);font-size:15px;margin:8px 0 0}
.cta{background:#1B2023;color:#ECEFEA;border:0;border-top:5px solid var(--r)}
.cta h2{border-color:var(--r)}.cta p{margin:0 0 12px}
.btn{display:inline-block;background:var(--y);color:#1B2023;font-weight:700;text-decoration:none;padding:11px 16px;border-radius:8px;margin:4px 8px 4px 0}
.btn.o{background:transparent;color:#ECEFEA;border:2px solid var(--y)}
.aff{margin:12px 0 0}.aff .btn{margin-right:8px}.btn.o2{background:transparent;color:var(--ink);border:2px solid var(--y)}
.ls{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}
.ls li{margin:0}.ls a{display:block;padding:10px 12px;border:1px solid var(--line);border-radius:8px;text-decoration:none;color:var(--ink);background:var(--bg)}
.ls a span{display:block;color:var(--mute);font-size:14px}
h3{font-size:18px;line-height:1.3;margin:14px 0 4px}.lead{font-size:18px}
.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:15px;overflow-wrap:normal;hyphens:auto}th,td{text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid var(--line)}th{color:var(--mute);font-weight:600}
footer{color:var(--mute);font-size:14px;padding:18px 0 36px;text-align:center}footer a{color:inherit}`;

function page({ title: t, desc, canon, crumbs, body, extraLd = [], ogImage = '', css = '' }) {
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: c[1] })),
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage', name: t, description: desc, url: canon, inLanguage: 'es-ES',
      isPartOf: { '@type': 'WebSite', name: 'MotoAlDía', url: SITE + '/' },
    },
    ...extraLd,
  ];
  const bc = crumbs.map((c, i) => i < crumbs.length - 1 ? `<a href="${esc(c[1].replace(SITE, ''))}">${esc(c[0])}</a>` : `<span aria-current="page">${esc(c[0])}</span>`).join(' › ');
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canon}">
<meta property="og:type" content="website">
<meta property="og:image" content="${ogImage || SITE + '/icon-512.png'}">
<meta property="og:locale" content="es_ES">
<meta name="theme-color" content="#1B2023">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${UMAMI}
<style>${CSS}${css}</style>
${ld.map(o => `<script type="application/ld+json">${jsonLd(o)}</script>`).join('\n')}
</head>
<body>
<header><div class="w"><a href="/"><img src="/favicon.svg" width="28" height="28" alt=""></a><a href="/">MotoAlDía</a></div></header>
<main class="w">
<nav class="bc" aria-label="Migas de pan">${bc}</nav>
${body}
</main>
<footer class="w"><p><a href="/motos/">Fichas de motos</a> · <a href="/guias/">Guías</a> · <a href="/">App MotoAlDía</a> · <a href="/legal.html">Aviso legal y privacidad</a></p><p>MotoAlDía — de moteros para moteros</p></footer>
</body>
</html>
`;
}

function affTires(m) {
  if (!TIRE_STORES.length) return '';
  const links = TIRE_STORES.map((x, i) => {
    const u = x.q ? x.q.replace('{q}', encodeURIComponent(x.amz ? 'neumatico moto ' + m.tr : m.tr)) : x.url;
    return `<a class="btn${i ? ' o2' : ''}" href="${esc(awin(x, u))}" target="_blank" rel="sponsored noopener" data-aff="${esc(x.n)}" data-cat="neum" ${umAff(x.n, 'neum')}>Buscar neumáticos para tu moto (detrás: ${esc(m.tr)}) en ${esc(x.n)}</a>`;
  }).join('');
  return `<p class="aff">${links}</p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti.${TIRE_STORES.some(x => x.amz) ? ' En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.' : ''}</p>`;
}

// Botón de aceite: viscosidad y norma JASO de la ficha; nada si el aceite está pendiente de verificar.
function affOil(m) {
  const st = amzFor('aceite');
  const vis = (String(m.oil).match(/\b\d{1,2}W-\d{2}\b/) || [])[0];
  if (!st || !vis || /pendiente/i.test(m.oil)) return '';
  const jaso = (String(m.oil).match(/JASO (MA2|MA|MB)\b/) || [])[0];
  const what = vis + (jaso ? ' ' + jaso : '');
  const u = st.q.replace('{q}', encodeURIComponent('aceite moto ' + what));
  return `<p class="aff"><a class="btn o2" href="${esc(u)}" target="_blank" rel="sponsored noopener" data-aff="Amazon" data-cat="aceite" ${umAff('Amazon', 'aceite')}>Buscar aceite ${esc(what)} en Amazon</a></p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti.${AMZ_NOTE}</p>`;
}
// Botón de kit de limpieza de cadena, solo en motos con cadena.
function affChain(m) {
  const st = amzFor('cadena');
  if (!st || !conCadena(m)) return '';
  const u = st.q.replace('{q}', encodeURIComponent('kit limpieza cadena moto'));
  return `<p class="aff"><a class="btn o2" href="${esc(u)}" target="_blank" rel="sponsored noopener" data-aff="Amazon" data-cat="cadena" ${umAff('Amazon', 'cadena')}>Buscar kit de limpieza de cadena en Amazon</a></p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti.${AMZ_NOTE}</p>`;
}

// Grupo de carné para agrupar «Otras motos».
const licGroup = l => /^B|A1/.test(l) ? 'A1' : /A2/.test(l) ? 'A2' : 'A';
function otras(m) {
  const g = licGroup(m.lic);
  return motos.filter(o => o.id !== m.id)
    .map((o, i) => ({ o, i, s: (o.t === m.t ? 2 : 0) + (licGroup(o.lic) === g ? 1 : 0), d: Math.abs(o.cc - m.cc) }))
    .sort((a, b) => b.s - a.s || a.d - b.d || a.i - b.i)
    .slice(0, OTRAS_MAX).map(x => x.o);
}

const list = (arr) => `<ul class="ls">${arr.map(o => `<li><a href="/motos/${o.slug}/">${esc(o.full)}<span>${esc(o.k)} · ${o.cc} cc · carné ${esc(o.lic)}</span></a></li>`).join('')}</ul>`;

function fichaHTML(m) {
  const t = title(m), d = description(m), canon = url(m);
  const isScooter = m.t === 'scooter';
  const body = `<h1>${esc(m.full)}</h1>
<section aria-labelledby="s-res"><h2 id="s-res">Resumen</h2>
<dl><dt>Tipo</dt><dd>${esc(m.k)}</dd><dt>Cilindrada</dt><dd>${m.cc} cc</dd><dt>Carné</dt><dd>${esc(m.lic)}</dd><dt>Años en venta</dt><dd>${esc(m.y)}</dd></dl>
<p class="n">¿Dudas con el carné? <a href="/guias/carne-a2-que-moto/">Qué moto puedes llevar con el A2, el A1 o el B</a>.</p></section>
<section aria-labelledby="s-oil"><h2 id="s-oil">Aceite recomendado</h2>
<p class="v">${esc(m.oil)}</p>${hasOil(m) ? `
<p class="n"><a href="/motos/${m.slug}/aceite/">Qué aceite lleva la ${esc(m.full)} y cada cuánto se cambia</a>.</p>` : ''}
${m.oilOk ? `<ul>${m.oilOk.items.map(x => `<li>${x}</li>`).join('')}</ul>
<p class="n">${esc(m.oilOk.note)}</p>
<p class="n">Fuentes: ${m.oilOk.src.map(([n, u]) => `<a href="${esc(u)}" rel="noopener" target="_blank">${esc(n)}</a>`).join(' · ')}. Comprobado el ${esc(m.oilOk.checked)}.</p>${affOil(m)}</section>` : `<p class="n">Viscosidad y norma recomendadas para el motor. La cantidad y el intervalo exactos, en el libro de mantenimiento de tu moto.</p>${affOil(m)}</section>`}
<section aria-labelledby="s-neu"><h2 id="s-neu">Neumáticos</h2>
<dl><dt>Delantero</dt><dd>${esc(m.tf)}</dd><dt>Trasero</dt><dd>${esc(m.tr)}</dd></dl>
<p class="n">Medidas de serie. Comprueba siempre la que figura en la ficha técnica de tu unidad y la presión en el manual. <a href="/motos/${m.slug}/neumaticos/">Qué significa cada número de la medida</a>.</p>
${affTires(m)}</section>
<section aria-labelledby="s-tx"><h2 id="s-tx">Transmisión</h2>
<p class="v">${esc(m.tx)}</p>
<p class="n">${isScooter ? 'En los scooter, la correa y el variador se revisan por kilómetros; no lleva cadena que engrasar.' : 'La cadena pide engrase y tensión frecuentes; el kit (cadena, piñón y corona) se cambia completo.'}${conCadena(m) ? ' <a href="/guias/engrasar-cadena-moto/">Cada cuánto engrasar la cadena y cómo hacerlo</a>.' : ''}</p>
${affChain(m)}</section>
<section aria-labelledby="s-mant"><h2 id="s-mant">Mantenimiento orientativo</h2>
<ul>${maintenance(m)}</ul>
<p class="n">Intervalos generales que usa MotoAlDía para avisarte, no datos específicos de la ${esc(m.full)}${OIL_MAN[m.id] ? ' (salvo el del aceite)' : ''}. Consulta el libro de mantenimiento de tu moto: manda lo que diga el fabricante.</p>
<p class="n">¿Le cuesta arrancar por las mañanas? <a href="/guias/moto-no-arranca-en-frio/">Qué hacer si la moto no arranca en frío</a>. ¿Hay helada? <a href="/guias/moto-frio-hielo/">Cómo conducir con frío o hielo</a>. ¿Vas a comprar cargador? <a href="/guias/cargador-bateria-moto/">Cuál elegir para la batería</a>.</p></section>
<section aria-labelledby="s-itv"><h2 id="s-itv">Cuándo pasa la ITV una moto</h2>
<p>${esc(ITV_TXT)}${ITV_CIC ? ' ' + esc(ITV_CIC) : ''}</p>
<p class="n">Regla general: cuenta desde la fecha de primera matriculación. Apunta la fecha en MotoAlDía y te avisa a tiempo. Más detalles en la <a href="/guias/itv-moto/">guía de la ITV de la moto</a>. ¿Te ha salido desfavorable? <a href="/guias/itv-desfavorable-moto/">Qué hacer y qué plazo tienes</a>.</p></section>
<section aria-labelledby="s-used"><h2 id="s-used">Qué revisar si la compras de segunda mano</h2>
<ul>${m.used.map(u => `<li>${esc(u)}</li>`).join('')}</ul>
<p class="n">Antes de pagar, lee la <a href="/guias/moto-segunda-mano/">guía para comprar una moto de segunda mano</a>. Para ponerla a tu nombre: <a href="/guias/transferencia-moto/">transferencia de una moto, paso a paso</a>.</p></section>
<section class="cta" aria-labelledby="s-cta"><h2 id="s-cta">Lleva el mantenimiento de tu ${esc(m.n)} en MotoAlDía — gratis, sin registro</h2>
<p>Avisos de ITV, seguro y revisiones, y el historial de tu moto en el móvil.</p>
<a class="btn" href="${SITE}/">Abrir MotoAlDía</a><a class="btn o" href="${SITE}/">Tienda dentro de la app</a></section>
<section aria-labelledby="s-otras"><h2 id="s-otras">Otras motos</h2>
${list(otras(m))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`;
  return page({ title: t, desc: d, canon, crumbs: [['Inicio', SITE + '/'], ['Motos', SITE + '/motos/'], [m.full, canon]], body });
}

function indexHTML() {
  const t = 'Fichas de motos: aceite, neumáticos y ITV | MotoAlDía';
  const d = 'Fichas de las motos más matriculadas en España: aceite recomendado, medidas de neumáticos, transmisión, mantenimiento, ITV y qué revisar de segunda mano.';
  const canon = SITE + '/motos/';
  const body = `<h1>Fichas de motos</h1>
<p>Aceite, neumáticos, transmisión y qué mirar de segunda mano de las motos más matriculadas en España.</p>
<section aria-labelledby="s-l"><h2 id="s-l">Modelos</h2>${list(motos)}</section>
<section class="cta" aria-labelledby="s-cta"><h2 id="s-cta">Lleva el mantenimiento de tu moto en MotoAlDía — gratis, sin registro</h2>
<p>Busca tu modelo entre miles de motos dentro de la app.</p><a class="btn" href="${SITE}/">Abrir MotoAlDía</a><a class="btn o" href="${SITE}/">Tienda dentro de la app</a></section>`;
  return { html: page({ title: t, desc: d, canon, crumbs: [['Inicio', SITE + '/'], ['Motos', canon]], body }), t, d };
}

// ---------- Página «Qué aceite lleva la …» (una por moto con aceite verificado, 22-12-2026) ----------
// Responde a la búsqueda «aceite <moto>». Solo con los datos de la ficha (MODELS/OIL_OK/OIL_MAN); nada nuevo sin fuente.
const ACEITE_LASTMOD = '2026-12-22';
const hasOil = m => !/pendiente/i.test(m.oil) && /\b\d{1,2}W-\d{2}\b/.test(m.oil);
const oilUrl = m => `${SITE}/motos/${m.slug}/aceite/`;
function oilTitle(m) {
  if (OIL_CAP[m.id]) { const c = [`Qué aceite lleva la ${m.full} y cuántos litros`, `Aceite de la ${m.full}: cuál y cuántos litros`]; return c.find(t => t.length <= 60) || c[c.length - 1]; }
  const o = [`Qué aceite lleva la ${m.full} | MotoAlDía`, `Qué aceite lleva la ${m.full}`, `Aceite de la ${m.full}`];
  return o.find(t => t.length <= 60) || o[o.length - 1];
}
function oilDesc(m) {
  const man = OIL_MAN[m.id] || (m.oilOk && m.oilOk.km ? [m.oilOk.km, 'manual europeo de 2021'] : null);
  const short = String(m.oil).split(/ \(|;/)[0];
  const j = /JASO/.test(m.oil);
  const cp = OIL_CAP[m.id];
  if (cp) return cp.con ? `La ${m.full} lleva ${short}: ${cp.sin} al cambiarlo y ${capCon(cp)} ${cp.conQ}, según su manual. Cada cuánto y qué comprar.` : `La ${m.full} lleva ${short}: ${cp.sin} al cambiarlo, según su manual. Qué significa la norma JASO y qué comprar.`;
  return `La ${m.full} lleva aceite ${short}. Qué significa ${j ? 'la norma JASO' : 'lo que pone en el envase'}${man ? ', cada cuántos km se cambia según el manual' : ''} y qué mirar al comprarlo.`;
}
function aceiteHTML(m) {
  const t = oilTitle(m), d = oilDesc(m), canon = oilUrl(m);
  const man = OIL_MAN[m.id] || (m.oilOk && m.oilOk.km ? [m.oilOk.km, 'manual europeo de 2021'] : null);
  const vis = (String(m.oil).match(/\b\d{1,2}W-\d{2}\b/) || [])[0];
  const jaso = (String(m.oil).match(/JASO (MA2|MA|MB)\b/) || [])[1];
  const st = amzFor('aceite');
  const cap = OIL_CAP[m.id];
  const what = vis + (jaso ? ' JASO ' + jaso : '');
  // Si el manual admite las dos normas («JASO MA o MB»), se busca MA y se dice que vale cualquiera.
  const ambas = /JASO MA o MB\b/.test(String(m.oil));
  const whatTxt = ambas ? vis + ' JASO MA o JASO MB' : what;
  const btn = st ? `<p class="aff"><a class="btn" href="${esc(st.q.replace('{q}', encodeURIComponent('aceite moto ' + what)))}" target="_blank" rel="sponsored noopener" data-aff="Amazon" data-cat="aceite" data-umami-event="afiliado-clic" data-umami-event-tienda="Amazon" data-umami-event-cat="aceite" data-umami-event-origen="pagina-aceite">Buscar aceite ${esc(what)} en Amazon</a></p>
<p class="n">Enlace de afiliado: el botón abre una búsqueda, no un aceite concreto. Mira en el envase que ponga ${esc(whatTxt)}. Si compras, MotoAlDía puede llevarse una comisión sin coste para ti.${AMZ_NOTE}</p>` : '';
  const cuando = man
    ? `<p>Según el manual (${esc(man[1])}), el aceite se cambia <b>cada ${fmtKm(man[0])} km</b>${OIL_MAN[m.id] ? ' o cada año, lo que llegue antes' : ''}. Si tu moto es de otro año, mira su manual: manda lo que diga.</p>`
    : `<p>El intervalo exacto está en el libro de mantenimiento de tu moto y cambia según el año. Si no lo tienes, MotoAlDía usa por defecto un aviso orientativo de cada 8.000 km o cada año; muchas motos piden menos km, así que apunta el de tu manual en cuanto lo tengas.</p>`;
  const jasoTxt = ambas
    ? `<li><b>JASO MA o MB:</b> su manual admite las dos: MA es de alta fricción y MB de baja. Otra norma distinta, no; y si tu manual es de otro año, mira cuál pide.</li>`
    : jaso
    ? `<li><b>JASO ${esc(jaso)}:</b> ${jaso === 'MB' ? 'aceite de baja fricción, el que usan algunos scooters de variador.' : 'aceite de alta fricción, que no hace patinar el embrague.'} MA y MA2 son de alta fricción y MB de baja: no los cambies por tu cuenta.</li>` : '';
  const capSec = cap ? `<section aria-labelledby="s-lit"><h2 id="s-lit">Cuántos litros lleva</h2>
<div class="tw"><table><thead><tr><th scope="col">Al cambiar el aceite</th><th scope="col">Cantidad</th></tr></thead><tbody>
<tr><td>Solo el aceite</td><td><b>${esc(cap.sin)}</b></td></tr>
${cap.con ? `<tr><td>${esc(cap.conQ[0].toUpperCase() + cap.conQ.slice(1))}</td><td><b>${esc(capCon(cap))}</b></td></tr>\n` : ''}</tbody></table></div>
<p>Dato del <a href="${esc(cap.u)}" rel="noopener" target="_blank">${esc(cap.man)}</a>, ${esc(cap.pag)}.${cap.nota ? ' ' + esc(cap.nota) : ''} Echa un poco menos, espera y mira el nivel en la mirilla o la varilla: tiene que quedar entre las marcas. Si tu moto es de otro año, manda su manual.</p></section>` : '';
  const faq = [
    ...(cap ? [[`¿Cuántos litros de aceite lleva la ${m.full}?`, cap.con ? `${cap.sin} al cambiar solo el aceite y ${capCon(cap)} ${cap.conQ}, según el ${cap.man} (${cap.pag}). Comprueba el nivel al terminar.` : `${cap.sin} al cambiar el aceite, según el ${cap.man} (${cap.pag}). ${cap.nota || ''} Comprueba el nivel al terminar.`.replace('  ', ' ')]] : []),
    [`¿Qué aceite lleva la ${m.full}?`, `${m.oil}. Es la viscosidad y la norma recomendadas para su motor; la cantidad exacta está en el manual de tu unidad.`],
    [`¿Cada cuánto se cambia el aceite de la ${m.full}?`, man ? `Según el manual (${man[1]}), cada ${fmtKm(man[0])} km. Si la tuya es de otro año, mira su manual.` : 'Lo dice el libro de mantenimiento de tu moto, y cambia según el año. Sin él, un aviso orientativo es cada 8.000 km o cada año, pero muchas motos piden menos.'],
    ['¿Puedo poner otro aceite?', 'Usa la viscosidad y la norma JASO que pide el fabricante. MA y MA2 son de alta fricción y MB de baja: cambiarlos por tu cuenta puede hacer patinar el embrague.'],
  ];
  const extraLd = [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  const body = `<h1>Qué aceite lleva la ${esc(m.full)}${cap ? ' y cuántos litros' : ''}</h1>
<p class="lead"><b>Respuesta corta:</b> la ${esc(m.full)} lleva aceite <b>${esc(m.oil)}</b>. ${cap ? `Al cambiarlo, <b>${esc(cap.sin)}</b>${cap.con ? `; <b>${esc(capCon(cap))}</b> ${esc(cap.conQ)}` : ''} (${esc(cap.man)}, ${esc(cap.pag)}). Si es de otro año, mira su manual.` : 'La cantidad exacta y el intervalo, en el manual de tu unidad: si es de otro año, puede cambiar.'}</p>
<section aria-labelledby="s-com"><h2 id="s-com">Qué comprar</h2>
<p class="v">${esc(m.oil)}</p>
${m.oilOk ? `<ul>${m.oilOk.items.map(x => `<li>${x}</li>`).join('')}</ul>
<p class="n">Fuentes: ${m.oilOk.src.map(([n, u]) => `<a href="${esc(u)}" rel="noopener" target="_blank">${esc(n)}</a>`).join(' · ')}. Comprobado el ${esc(m.oilOk.checked)}.</p>` : ''}
${btn}</section>${capSec ? '\n' + capSec : ''}
<section aria-labelledby="s-que"><h2 id="s-que">Qué significa lo que pone en el envase</h2>
<ul><li><b>${esc(vis)}:</b> la viscosidad. Busca exactamente esa cifra en el envase.</li>
${jasoTxt}</ul>
<p class="n">Todo explicado sin agobios en la <a href="/guias/aceite-moto/">guía del aceite de la moto</a>.</p></section>
<section aria-labelledby="s-cad"><h2 id="s-cad">Cada cuánto se cambia</h2>
${cuando}
<p class="n">Con el motor apagado y la moto recta, mira el nivel como diga el manual. Si baja entre cambios, añade del mismo aceite.</p></section>
<section aria-labelledby="s-faq"><h2 id="s-faq">Preguntas frecuentes</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}</section>
<section class="cta" aria-labelledby="s-cta"><h2 id="s-cta">Que no se te pase el cambio de aceite de tu ${esc(m.n)} — gratis, sin registro</h2>
<p>Apunta los km en MotoAlDía y la app te avisa antes de que toque.</p>
<a class="btn" href="${SITE}/?utm_source=aceite">Abrir MotoAlDía</a></section>
<section aria-labelledby="s-mas"><h2 id="s-mas">Más de la ${esc(m.full)}</h2>
<p>Neumáticos, transmisión, ITV y qué mirar de segunda mano en la <a href="/motos/${m.slug}/">ficha de la ${esc(m.full)}</a>.</p>
${list(otras(m).filter(hasOil).slice(0, 6).map(o => ({ ...o, slug: o.slug + '/aceite', full: 'Aceite de la ' + o.full })))}</section>`;
  return page({ title: t, desc: d, canon, crumbs: [['Inicio', SITE + '/'], ['Motos', SITE + '/motos/'], [m.full, url(m)], ['Aceite', canon]], body, extraLd });
}

// ---------- Página «Medida de neumáticos de la …» (una por moto, 22-12-2026) ----------
// Responde a la búsqueda «neumáticos <moto>». Medidas de serie de MODELS; cómo leerlas, según Michelin Reino Unido.
const MICH_SIZE = ['Michelin Reino Unido: cómo leer la medida de un neumático de moto (en inglés)', 'https://www.michelin.co.uk/motorbike/advice-motorbike/tyre-basics/motorcycle-tyre-size'];
const neuUrl = m => `${SITE}/motos/${m.slug}/neumaticos/`;
function neuTitle(m) {
  const o = [`Medida de neumáticos de la ${m.full} | MotoAlDía`, `Medida de neumáticos de la ${m.full}`, `Neumáticos de la ${m.full}`];
  return o.find(t => t.length <= 60) || o[o.length - 1];
}
const neuDesc = m => `La ${m.full} monta de serie ${m.tf} delante y ${m.tr} detrás. Qué significa cada número y dónde mirar la presión correcta.`;
function readSize(sz) {
  const x = String(sz).match(/^(\d{2,3})\/(\d{2,3})\s*(-|Z?R|B)\s*(\d{2})/);
  if (!x) return '';
  const tipo = x[3] === '-' ? 'el guion indica que es de construcción diagonal' : x[3] === 'B' ? 'la B indica construcción diagonal cinturada' : x[3] === 'ZR' ? 'la Z indica categoría de muy alta velocidad y la R, que es radial' : 'la R indica que es radial';
  return `<b>${esc(sz)}</b>: ${x[1]} mm de ancho; el ${x[2]} es la altura del flanco en porcentaje del ancho; ${tipo}; y la llanta es de ${x[4]} pulgadas.`;
}
function neumaticosHTML(m) {
  const t = neuTitle(m), d = neuDesc(m), canon = neuUrl(m);
  const btns = TIRE_STORES.map((x, i) => {
    const u = x.q ? x.q.replace('{q}', encodeURIComponent(x.amz ? 'neumatico moto ' + m.tr : m.tr)) : x.url;
    return `<a class="btn${i ? ' o2' : ''}" href="${esc(awin(x, u))}" target="_blank" rel="sponsored noopener" data-aff="${esc(x.n)}" data-cat="neum" data-umami-event="afiliado-clic" data-umami-event-tienda="${esc(x.n)}" data-umami-event-cat="neum" data-umami-event-origen="pagina-neumaticos">Buscar neumático trasero ${esc(m.tr)} en ${esc(x.n)}</a>`;
  }).join('');
  const aff = btns ? `<p class="aff">${btns}</p>
<p class="n">Enlace de afiliado: el botón abre una búsqueda por medida, no un neumático concreto. Si compras, MotoAlDía puede llevarse una comisión sin coste para ti.${TIRE_STORES.some(x => x.amz) ? AMZ_NOTE : ''}</p>` : '';
  const faq = [
    [`¿Qué neumáticos lleva la ${m.full}?`, `De serie, ${m.tf} delante y ${m.tr} detrás. Comprueba la medida en la ficha técnica de tu unidad: puede cambiar según el año o la versión.`],
    [`¿Qué presión llevan los neumáticos de la ${m.full}?`, 'La que dice el manual de tu moto o su pegatina, medida en frío; no la máxima del flanco. En muchas motos cambia si llevas pasajero.'],
    ['¿Puedo montar otra medida?', 'Lo seguro es montar la que figura en la ficha técnica de tu moto. Si dudas, pregunta en el taller antes de comprar.'],
  ];
  const extraLd = [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  const lee = [readSize(m.tf), readSize(m.tr)].filter(Boolean);
  const body = `<h1>Medida de neumáticos de la ${esc(m.full)}</h1>
<p class="lead"><b>Respuesta corta:</b> la ${esc(m.full)} monta de serie <b>${esc(m.tf)} delante</b> y <b>${esc(m.tr)} detrás</b>. Antes de comprar, mira la medida en la ficha técnica de tu unidad.</p>
<section aria-labelledby="s-med"><h2 id="s-med">Medidas de serie</h2>
<dl><dt>Delantero</dt><dd>${esc(m.tf)}</dd><dt>Trasero</dt><dd>${esc(m.tr)}</dd></dl>
${aff}</section>
${lee.length ? `<section aria-labelledby="s-lee"><h2 id="s-lee">Qué significa cada número</h2>
<ul>${lee.map(x => `<li>${x}</li>`).join('')}</ul>
<p class="n">Cómo se lee, según <a href="${esc(MICH_SIZE[1])}" rel="noopener" target="_blank">${esc(MICH_SIZE[0])}</a>. En el flanco verás además el índice de carga y de velocidad: que el nuevo no los tenga más bajos que los de tu ficha técnica.</p></section>` : ''}
<section aria-labelledby="s-pre"><h2 id="s-pre">La presión</h2>
<p>La correcta es la del <b>manual de tu moto o su pegatina</b>, medida <b>en frío</b>; no la máxima que pone en el flanco. Cómo medirla y cada cuánto, en la guía de la <a href="/guias/presion-neumaticos-moto/">presión de los neumáticos</a>.</p></section>
<section aria-labelledby="s-faq"><h2 id="s-faq">Preguntas frecuentes</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}</section>
<section class="cta" aria-labelledby="s-cta"><h2 id="s-cta">Lleva al día tu ${esc(m.n)} — gratis, sin registro</h2>
<p>MotoAlDía te avisa de la ITV, el seguro y el mantenimiento.</p>
<a class="btn" href="${SITE}/?utm_source=neumaticos">Abrir MotoAlDía</a></section>
<section aria-labelledby="s-mas"><h2 id="s-mas">Más de la ${esc(m.full)}</h2>
<p>${hasOil(m) ? `<a href="/motos/${m.slug}/aceite/">Qué aceite lleva</a> · ` : ''}<a href="/motos/${m.slug}/">Ficha completa de la ${esc(m.full)}</a></p>
${list(otras(m).slice(0, 6).map(o => ({ ...o, slug: o.slug + '/neumaticos', full: 'Neumáticos de la ' + o.full })))}</section>`;
  return page({ title: t, desc: d, canon, crumbs: [['Inicio', SITE + '/'], ['Motos', SITE + '/motos/'], [m.full, url(m)], ['Neumáticos', canon]], body, extraLd });
}

// ---------- Escritura ----------
const write = (rel, txt) => { const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, txt); return rel; };
const out = [];
const report = [];
for (const m of motos) {
  out.push(write(`motos/${m.slug}/index.html`, fichaHTML(m)));
  report.push(`${m.slug}  title=${title(m).length}  desc=${description(m).length}`);
}
for (const m of motos.filter(hasOil)) {
  out.push(write(`motos/${m.slug}/aceite/index.html`, aceiteHTML(m)));
  report.push(`${m.slug}/aceite  title=${oilTitle(m).length}  desc=${oilDesc(m).length}`);
}
for (const m of motos) {
  out.push(write(`motos/${m.slug}/neumaticos/index.html`, neumaticosHTML(m)));
  report.push(`${m.slug}/neumaticos  title=${neuTitle(m).length}  desc=${neuDesc(m).length}`);
}
const idx = indexHTML();
out.push(write('motos/index.html', idx.html));
report.push(`motos/  title=${idx.t.length}  desc=${idx.d.length}`);

// Cada URL lleva su propio lastmod (la fecha en que cambió esa página); por defecto, LASTMOD.
const urlset = items => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items.map(([u, d]) => `<url><loc>${u}</loc><lastmod>${d || LASTMOD}</lastmod></url>`).join('\n')}
</urlset>
`;
const motosUrls = [[SITE + '/motos/', LASTMOD], ...motos.map(m => [url(m), m.lastmod]), ...motos.filter(hasOil).map(m => [oilUrl(m), ACEITE_LASTMOD]), ...motos.map(m => [neuUrl(m), ACEITE_LASTMOD])];
out.push(write('sitemap-motos.xml', urlset(motosUrls)));
// Amazon (solo lectura de AFF): búsqueda de aceite para el bloque de afiliados de las guías.
const AMZ = (AFF.stores || []).find(x => x.amz && x.on && x.q && (x.cats || []).includes('aceite'));
const amazonSearch = AMZ ? q => AMZ.q.replace('{q}', encodeURIComponent(q)) : null;
const guias = buildGuias({ SITE, LASTMOD: GUIAS_LASTMOD, esc, page, list, motos, amazonSearch });
for (const g of guias) {
  out.push(write(g.rel, g.html));
  report.push(`${g.rel.replace('index.html', '')}  title=${g.title.length}  desc=${g.desc.length}`);
}
const guiasUrls = guias.map(g => [g.url, g.lastmod]);
out.push(write('sitemap-guias.xml', urlset(guiasUrls)));
// legal.html no va en el sitemap: lleva noindex y Google avisa de la contradicción.
// /lista-reyes/ es una página hecha a mano (no la genera este script): se conserva en el sitemap.
const LISTA_LASTMOD = '2026-12-22';
out.push(write('sitemap-main.xml', urlset([[SITE + '/', APP_LASTMOD], [SITE + '/lista-reyes/', LISTA_LASTMOD]])));
out.push(write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<sitemap><loc>${SITE}/sitemap-main.xml</loc><lastmod>${APP_LASTMOD}</lastmod></sitemap>
<sitemap><loc>${SITE}/sitemap-motos.xml</loc><lastmod>${maxDate(motosUrls.map(x => x[1]))}</lastmod></sitemap>
<sitemap><loc>${SITE}/sitemap-guias.xml</loc><lastmod>${guiasUrls.map(x => x[1]).reduce((a, b) => (b > a ? b : a))}</lastmod></sitemap>
</sitemapindex>
`));
out.push(write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`));

console.log('Escritos:\n ' + out.join('\n '));
console.log('Longitudes:\n ' + report.join('\n '));
if (missing.length) console.warn('Datos que faltan:\n ' + missing.join('\n '));
