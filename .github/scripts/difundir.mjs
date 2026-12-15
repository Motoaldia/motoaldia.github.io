#!/usr/bin/env node
// Difusión automática de motoaldia.es (lo lanza .github/workflows/difundir.yml).
//
//   node .github/scripts/difundir.mjs push <sha-anterior>
//     Avisa a los buscadores (IndexNow: Bing, Yandex, Seznam, Naver...) de las páginas
//     nuevas o cambiadas en los sitemaps. No publica en redes.
//   node .github/scripts/difundir.mjs diario [AAAA-MM-DD]
//     Publica en redes el post de hoy (fecha de Madrid) de .github/difusion/posts.json,
//     con su tarjeta de imagen. Si no hay post para hoy, no publica nada.
//   node .github/scripts/difundir.mjs tarjeta AAAA-MM-DD salida.png
//     Solo genera la tarjeta de ese día (para revisarla).
//
// Redes (cada una se activa sola si están sus secretos en GitHub; si no, se salta):
//   Bluesky:  BLUESKY_HANDLE, BLUESKY_APP_PASSWORD
//   Telegram: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID   (el bot debe ser admin del canal)
//   Mastodon: MASTODON_URL (p. ej. https://masto.es), MASTODON_TOKEN
// Solo publica en cuentas propias de MotoAlDía. Nada de foros, comentarios ni cuentas ajenas.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const SITE = 'https://motoaldia.es';
const HOST = 'motoaldia.es';
const INDEXNOW_KEY = '257b598392fd99c253ad01a2a297754b';
const SITEMAPS = ['sitemap-main.xml', 'sitemap-guias.xml', 'sitemap-motos.xml'];
const POSTS = '.github/difusion/posts.json';
const TARJETA = '.github/difusion/tarjeta.html';
const env = process.env;

const parse = xml => [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]*)<\/lastmod>)?<\/url>/g)]
  .map(m => ({ loc: m[1], lastmod: m[2] || '' }));
const readNow = f => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
const readAt = (sha, f) => {
  try { return execFileSync('git', ['show', `${sha}:${f}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); }
  catch { return ''; }
};
const urlsFrom = read => SITEMAPS.flatMap(f => parse(read(f)));
const hoyMadrid = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
const withUtm = (loc, src) => `${loc}${loc.includes('?') ? '&' : '?'}utm_source=${src}&utm_medium=social&utm_campaign=post`;
const enc = new TextEncoder();
const bytes = s => enc.encode(s).length;

async function indexNow(urls) {
  if (!urls.length) return console.log('IndexNow: nada que avisar');
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList: urls.slice(0, 10000) }),
  });
  console.log(`IndexNow: ${urls.length} URL → HTTP ${r.status}`);
}

async function tarjeta(p, out) {
  let chromium;
  try { ({ chromium } = await import('playwright')); } catch { console.log('Tarjeta: sin Playwright, se publica sin imagen'); return null; }
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    const hash = new URLSearchParams({ t: p.titular, s: p.subtitulo || '' }).toString();
    await page.goto(pathToFileURL(path.resolve(TARJETA)).href + '#' + hash, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: out, type: 'png' });
    return out;
  } finally { await browser.close(); }
}

function textoCompleto(p) {
  const tags = (p.etiquetas || []).map(e => '#' + e).join(' ');
  return tags ? `${p.texto}\n\n${tags}` : p.texto;
}

async function bluesky(p, img) {
  if (!env.BLUESKY_HANDLE || !env.BLUESKY_APP_PASSWORD) return;
  const api = 'https://bsky.social/xrpc/';
  const s = await (await fetch(api + 'com.atproto.server.createSession', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ identifier: env.BLUESKY_HANDLE, password: env.BLUESKY_APP_PASSWORD }),
  })).json();
  if (!s.accessJwt) throw new Error('no se pudo iniciar sesión');
  const auth = { authorization: `Bearer ${s.accessJwt}` };
  const text = textoCompleto(p);
  // Etiquetas clicables (las posiciones van en bytes UTF-8).
  const facets = [];
  for (const m of text.matchAll(/#([\p{L}\p{N}_]+)/gu)) {
    const start = bytes(text.slice(0, m.index));
    facets.push({ index: { byteStart: start, byteEnd: start + bytes(m[0]) }, features: [{ $type: 'app.bsky.richtext.facet#tag', tag: m[1] }] });
  }
  const external = { uri: withUtm(p.url, 'bluesky'), title: p.titular, description: p.subtitulo || '' };
  if (img) {
    const up = await fetch(api + 'com.atproto.repo.uploadBlob', {
      method: 'POST', headers: { ...auth, 'content-type': 'image/png' }, body: fs.readFileSync(img),
    });
    const j = await up.json();
    if (j.blob) external.thumb = j.blob; else console.log('Bluesky: imagen no subida', up.status);
  }
  const record = {
    $type: 'app.bsky.feed.post', text, facets, createdAt: new Date().toISOString(), langs: ['es'],
    embed: { $type: 'app.bsky.embed.external', external },
  };
  const r = await fetch(api + 'com.atproto.repo.createRecord', {
    method: 'POST', headers: { ...auth, 'content-type': 'application/json' },
    body: JSON.stringify({ repo: s.did, collection: 'app.bsky.feed.post', record }),
  });
  console.log(`Bluesky: HTTP ${r.status}${r.ok ? '' : ' ' + (await r.text()).slice(0, 300)}`);
}

async function telegram(p, img) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return;
  const caption = `${textoCompleto(p)}\n\n${withUtm(p.url, 'telegram')}`;
  const api = `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/`;
  let r;
  if (img) {
    const fd = new FormData();
    fd.append('chat_id', env.TELEGRAM_CHAT_ID);
    fd.append('caption', caption);
    fd.append('photo', new Blob([fs.readFileSync(img)], { type: 'image/png' }), 'tarjeta.png');
    r = await fetch(api + 'sendPhoto', { method: 'POST', body: fd });
  } else {
    r = await fetch(api + 'sendMessage', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: caption }),
    });
  }
  console.log(`Telegram: HTTP ${r.status}`);
}

async function mastodon(p, img) {
  if (!env.MASTODON_URL || !env.MASTODON_TOKEN) return;
  const base = env.MASTODON_URL.replace(/\/$/, '');
  const auth = { authorization: `Bearer ${env.MASTODON_TOKEN}` };
  const media_ids = [];
  if (img) {
    const fd = new FormData();
    fd.append('file', new Blob([fs.readFileSync(img)], { type: 'image/png' }), 'tarjeta.png');
    fd.append('description', `${p.titular}. ${p.subtitulo || ''}`.trim());
    const j = await (await fetch(`${base}/api/v2/media`, { method: 'POST', headers: auth, body: fd })).json();
    if (j.id) media_ids.push(j.id);
  }
  const status = `${p.texto}\n\n${withUtm(p.url, 'mastodon')}\n\n${(p.etiquetas || []).map(e => '#' + e).join(' ')}`.trim();
  const r = await fetch(`${base}/api/v1/statuses`, {
    method: 'POST', headers: { ...auth, 'content-type': 'application/json' },
    body: JSON.stringify({ status, media_ids, language: 'es' }),
  });
  console.log(`Mastodon: HTTP ${r.status}`);
}

function postDe(fecha) {
  const data = JSON.parse(readNow(POSTS) || '{"posts":[]}');
  return data.posts.find(p => p.fecha === fecha);
}

const [mode, arg, out] = process.argv.slice(2);

if (mode === 'push') {
  const prev = arg && !/^0+$/.test(arg) ? urlsFrom(f => readAt(arg, f)) : [];
  const prevMap = new Map(prev.map(u => [u.loc, u.lastmod]));
  const changed = urlsFrom(readNow).filter(u => prevMap.get(u.loc) !== u.lastmod).map(u => u.loc);
  try { await indexNow(changed); } catch (e) { console.log(`IndexNow: ${e.message}`); }
} else if (mode === 'diario' || mode === 'tarjeta') {
  const fecha = arg || hoyMadrid();
  const p = postDe(fecha);
  if (!p) { console.log(`Sin post para ${fecha}: hoy no se publica nada.`); process.exit(0); }
  const img = await tarjeta(p, out || path.join(env.RUNNER_TEMP || '/tmp', `tarjeta-${fecha}.png`)).catch(e => (console.log('Tarjeta:', e.message), null));
  if (mode === 'tarjeta') { console.log(img || 'sin imagen'); process.exit(0); }
  console.log(`Post ${fecha}: ${p.titular} (${p.url})`);
  for (const red of [bluesky, telegram, mastodon]) {
    try { await red(p, img); } catch (e) { console.log(`${red.name}: ${e.message}`); }
  }
} else {
  console.error('Uso: difundir.mjs push <sha-anterior> | diario [AAAA-MM-DD] | tarjeta AAAA-MM-DD salida.png');
  process.exit(1);
}
