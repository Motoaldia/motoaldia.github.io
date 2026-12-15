#!/usr/bin/env node
// Difusión automática de motoaldia.es (lo lanza .github/workflows/difundir.yml).
//
//   node .github/scripts/difundir.mjs push <sha-anterior>
//     Avisa a los buscadores (IndexNow: Bing, Yandex, Seznam, Naver...) de las páginas
//     nuevas o cambiadas en los sitemaps y anuncia en redes las páginas NUEVAS (máx. 2).
//   node .github/scripts/difundir.mjs diario
//     Publica en redes UNA página del sitio, rotando día a día (guías primero).
//
// Redes (cada una se activa sola si están sus secretos en GitHub; si no, se salta):
//   Bluesky:  BLUESKY_HANDLE, BLUESKY_APP_PASSWORD
//   Telegram: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID   (el bot debe ser admin del canal)
//   Mastodon: MASTODON_URL (p. ej. https://mastodon.social), MASTODON_TOKEN
// Solo publica en cuentas propias de MotoAlDía. Nada de foros, comentarios ni cuentas ajenas.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const SITE = 'https://motoaldia.es';
const HOST = 'motoaldia.es';
const INDEXNOW_KEY = '257b598392fd99c253ad01a2a297754b';
const SITEMAPS = ['sitemap-main.xml', 'sitemap-guias.xml', 'sitemap-motos.xml'];
const env = process.env;

const parse = xml => [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]*)<\/lastmod>)?<\/url>/g)]
  .map(m => ({ loc: m[1], lastmod: m[2] || '' }));
const readNow = f => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
const readAt = (sha, f) => {
  try { return execFileSync('git', ['show', `${sha}:${f}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); }
  catch { return ''; }
};
const urlsFrom = read => SITEMAPS.flatMap(f => parse(read(f)));

function info(loc) {
  const file = loc.replace(SITE, '.').replace(/\/$/, '/index.html');
  const html = readNow(file);
  const get = re => (html.match(re) || [])[1] || '';
  const dec = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  return {
    loc,
    title: dec(get(/<title>([^<]+)<\/title>/)).replace(/\s*\|\s*MotoAlDía$/, ''),
    desc: dec(get(/<meta name="description" content="([^"]*)"/)),
  };
}

const withUtm = (loc, src) => `${loc}?utm_source=${src}&utm_medium=social`;
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');

async function indexNow(urls) {
  if (!urls.length) return console.log('IndexNow: nada que avisar');
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList: urls.slice(0, 10000) }),
  });
  console.log(`IndexNow: ${urls.length} URL → HTTP ${r.status}`);
}

async function bluesky(p) {
  if (!env.BLUESKY_HANDLE || !env.BLUESKY_APP_PASSWORD) return;
  const api = 'https://bsky.social/xrpc/';
  const s = await (await fetch(api + 'com.atproto.server.createSession', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ identifier: env.BLUESKY_HANDLE, password: env.BLUESKY_APP_PASSWORD }),
  })).json();
  if (!s.accessJwt) throw new Error('Bluesky: no se pudo iniciar sesión');
  const url = withUtm(p.loc, 'bluesky');
  const text = clip(`🏍️ ${p.title}\n\n${p.desc}`, 290);
  const record = {
    $type: 'app.bsky.feed.post', text, createdAt: new Date().toISOString(), langs: ['es'],
    embed: { $type: 'app.bsky.embed.external', external: { uri: url, title: p.title, description: clip(p.desc, 300) } },
  };
  const r = await fetch(api + 'com.atproto.repo.createRecord', {
    method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${s.accessJwt}` },
    body: JSON.stringify({ repo: s.did, collection: 'app.bsky.feed.post', record }),
  });
  console.log(`Bluesky: HTTP ${r.status}`);
}

async function telegram(p) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return;
  const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: `🏍️ ${p.title}\n\n${p.desc}\n\n${withUtm(p.loc, 'telegram')}` }),
  });
  console.log(`Telegram: HTTP ${r.status}`);
}

async function mastodon(p) {
  if (!env.MASTODON_URL || !env.MASTODON_TOKEN) return;
  const r = await fetch(`${env.MASTODON_URL.replace(/\/$/, '')}/api/v1/statuses`, {
    method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${env.MASTODON_TOKEN}` },
    body: JSON.stringify({ status: clip(`🏍️ ${p.title}\n\n${p.desc}`, 420) + `\n\n${withUtm(p.loc, 'mastodon')}\n\n#moto #motos #motoristas`, language: 'es' }),
  });
  console.log(`Mastodon: HTTP ${r.status}`);
}

async function anunciar(p) {
  console.log(`Anuncio: ${p.title} (${p.loc})`);
  for (const red of [bluesky, telegram, mastodon]) {
    try { await red(p); } catch (e) { console.log(`${red.name}: ${e.message}`); }
  }
}

const [mode, before] = process.argv.slice(2);
const now = urlsFrom(readNow);

if (mode === 'push') {
  const prev = before && !/^0+$/.test(before) ? urlsFrom(f => readAt(before, f)) : [];
  const prevMap = new Map(prev.map(u => [u.loc, u.lastmod]));
  const changed = now.filter(u => prevMap.get(u.loc) !== u.lastmod).map(u => u.loc);
  const nuevas = now.filter(u => prev.length && !prevMap.has(u.loc) && !u.loc.endsWith('/guias/') && !u.loc.endsWith('/motos/'));
  try { await indexNow(changed); } catch (e) { console.log(`IndexNow: ${e.message}`); }
  // Guías antes que fichas de motos; como mucho 2 anuncios por subida.
  nuevas.sort((a, b) => (b.loc.includes('/guias/') - a.loc.includes('/guias/')));
  for (const u of nuevas.slice(0, 2)) await anunciar(info(u.loc));
} else if (mode === 'diario') {
  const pool = [
    ...now.filter(u => /\/guias\/.+\/$/.test(u.loc)),
    ...now.filter(u => /\/motos\/.+\/$/.test(u.loc)),
  ];
  if (!pool.length) process.exit(0);
  const day = Math.floor(Date.now() / 864e5);
  await anunciar(info(pool[day % pool.length].loc));
} else {
  console.error('Uso: difundir.mjs push <sha-anterior> | diario');
  process.exit(1);
}
