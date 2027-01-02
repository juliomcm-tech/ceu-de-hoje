// Robô de publicações do Céu de Hoje
// Gera o reel do dia com o próprio código da app (index.html) e publica-o como Reel
// na Página do Facebook e no Instagram, pela API oficial da Meta.
// Uso: node bot/run.mjs top|plano      (top = Top do dia; plano = publicação do plano da semana)
// Segredos (GitHub → Settings → Secrets → Actions): META_PAGE_ID, META_PAGE_TOKEN, IG_USER_ID
// Sem segredos, ou com DRY_RUN=1, só gera o vídeo e a legenda (pasta out/) e não publica nada.
import { chromium } from 'playwright';
import { readFile, writeFile, mkdir, unlink } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { writeFileSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const KIND = process.argv[2] || 'manha'; // manha / plano (tarde): o cérebro escolhe; ou um formato fixo (top, topdet, quando, ordem, pquando, patudos, sorte, par, pergunta, resposta, enigma, encontra, intruso, lua:cabelo…)
// o GitHub às vezes atrasa os agendamentos horas a fio: se chegar muito tarde, não publica fora de horas (as respostas a comentários correm sempre)
{ const m = String(process.env.SLOT || '').match(/^(\d+) (\d+) \* \* \*$/); if (m) { const now = new Date(), slot = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), +m[2], +m[1]); let late = (now - slot) / 60000; if (late < -60) late += 1440;
  if (late > 150) { console.log(`⏰ O GitHub atrasou este agendamento ${Math.round(late)} minutos: não publico fora de horas.`); process.exit(0); } } }
const API = 'https://graph.facebook.com/v25.0';
const { META_PAGE_ID: PAGE_ID, META_PAGE_TOKEN: TOKEN, IG_USER_ID: IG_ID } = process.env;
let PTOKEN = TOKEN; // token da página (o robô vai buscá-lo se o segredo tiver o token pessoal)
const DRY = process.env.DRY_RUN === '1' || !PAGE_ID || !TOKEN;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const safe = t => String(t).replace(/EAA[A-Za-z0-9]{10,}/g, '[token escondido]').split(TOKEN || '\u0000').join('[token escondido]').split(PTOKEN || '\u0000').join('[token escondido]').split(PAGE_ID || '\u0000').join('[página]');

async function make() {
  const browser = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ['--allow-file-access-from-files'] });
  try {
    const ctx = await browser.newContext({ timezoneId: 'Europe/Lisbon', locale: 'pt-PT', viewport: { width: 412, height: 900 } });
    const page = await ctx.newPage();
    page.on('pageerror', e => console.log('erro na página:', e.message));
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?bot=1');
    await page.waitForFunction(() => typeof botMake === 'function', null, { timeout: 60000 });
    await page.waitForTimeout(2500);
    let job = { kind: KIND === 'tarde' ? 'plano' : KIND === 'manha' ? 'top' : KIND, theme: '' };
    if (KIND === 'dilema') await dilemaRelatorio(page).catch(e => console.log('ℹ️ Sem relatório dos dilemas (' + safe(e.message).slice(0, 100) + ')'));
    if (KIND === 'dilema') { const q = await dilemaOntem().catch(e => { console.log('ℹ️ Não consegui ler o dilema de ontem (' + safe(e.message).slice(0, 120) + ')'); return null; }); if (q && q.found) { console.log(`🎬 Comentários ao dilema de ontem: ${q.items.length}`); job = { kind: 'dilema', theme: '', comments: q.items, prev: q.date }; } }
    if (KIND === 'manha') job = await decideMorning().catch(e => { console.log('🧠 Cérebro indisponível (' + e.message + '): publico o Top.'); return { kind: 'top', theme: '' }; });
    else if (KIND === 'plano' || KIND === 'tarde') job = await decide(await page.evaluate(() => BOT_THEMES()), await page.evaluate(() => { const e = botEventToday(); return e ? { big: !!(e.eclipse || (e.type === 'estacao' && e.p === 'mercury') || (e.type === 'ingresso' && e.p === 'sun' && e.sign % 3 === 0)), title: evInfo(e).title } : null; })).catch(e => { console.log('🧠 Cérebro indisponível (' + e.message + '): sigo o plano da semana.'); return { kind: 'plano', theme: '' }; });
    if (job.kind === 'dilema' && KIND !== 'dilema') { await dilemaRelatorio(page).catch(e => console.log('ℹ️ Sem relatório dos dilemas (' + safe(e.message).slice(0, 100) + ')'));
      const q = await dilemaOntem().catch(e => { console.log('ℹ️ Não consegui ler o dilema anterior (' + safe(e.message).slice(0, 120) + ')'); return null; }); if (q && q.found) { console.log(`🎬 Comentários ao dilema anterior: ${q.items.length}`); job = { kind: 'dilema', theme: '', comments: q.items, prev: q.date }; } }
    console.log(`🎯 A criar: ${job.kind}${job.theme ? ' · ' + job.theme : ''}`);
    return await page.evaluate(j => botMake(j.kind, { theme: j.theme, answers: j.answers || [], date: j.date || '', comments: j.comments, prev: j.prev || '', pessoa: j.pessoa, ano: j.ano }), job.kind === 'meuano' ? { ...job, ano: 2026, pessoa: JSON.parse(await readFile(path.join(root, 'bot/pessoa-ines.json'), 'utf8')) } : job);
  } finally { await browser.close(); }
}

// ---------- Cérebro: aprende com o que resulta melhor ----------
// Lê as últimas publicações do Instagram e as estatísticas de cada uma (alcance, gostos, comentários, guardados, partilhas),
// reconhece o formato pela legenda e escolhe o formato da tarde: quase sempre o que está a resultar melhor, às vezes experimenta outro.
const FMT_OF = cap => { const c = (cap || '').trim();
  if (/^🎬 Dilema do dia/.test(c)) return ['dilema', ''];
  { const SU = [['animais', /^🐾 Os signos como animais/], ['cao', /^🐶 O horóscopo de hoje, escrito pelo cão/], ['gato', /^🐈 O horóscopo de hoje, escrito pelo gato/], ['confissoes', /^🙊 Confissões dos signos/], ['magia', /^🪄 Cada signo numa escola de magia/], ['aviso', /^⚠️ Comunicado do céu/], ['curiosidade', /^🤯 Sabias que/], ['sorteio', /^🎲 Sorteio do universo/]].find(([, re]) => re.test(c)); if (SU) return ['surpresa', SU[0]]; }
  if (/^🌙 O céu de amanhã/.test(c)) return ['amanha', ''];
  if (/^🎄 Feliz Natal! ✨[^\n]*\n\nCada signo/.test(c)) return ['natal', ''];
  if (/^🎁 Postais de Natal grátis/.test(c)) return ['postal', ''];
  if (/^🥂 Postais de Ano Novo grátis/.test(c)) return ['postalano', ''];
  if (/^🥂 Feliz \d{4}!/.test(c)) return ['ano', ''];
  if (/^🎨 A cor de cada signo|^✨ O ritual de cada signo/.test(c)) return ['como', ''];
  if (/^🎬 E se o teu \d{4} coubesse/.test(c)) return ['meuano', '']; if (/^📖 E se o teu \d{4} fosse/.test(c)) return ['livroano', ''];
  if (/^💫 Prepara-te para \d{4}|^⏰ É hoje à meia-noite/.test(c)) return ['cores', '']; if (/^🥂 O teu ritual de Ano Novo|^🕯️ 12 signos, 12 rituais/.test(c)) return ['rituais', ''];
  if (/^🌅 A palavra de cada signo/.test(c)) return ['palavra', '']; if (/^👑 O que te sai no bolo-rei/.test(c)) return ['bolo', ''];
  if (/^🎄 Céu do Advento/.test(c)) return ['advento', ''];
  if (/^💫 Sabias que tens uma carta/.test(c)) return ['alma', ''];
  if (/^🤔 Pergunta do signo/.test(c)) return ['pergunta', ''];
  if (/^✨ A revelação/.test(c)) return ['resposta', ''];
  if (/^🧩 Que signo sou eu/.test(c)) return ['enigma', ''];
  if (/^🔎 Encontra o/.test(c)) return ['encontra', ''];
  if (/^🕵️ Qual é o intruso/.test(c)) return ['intruso', ''];
  if (/^🔮 O horóscopo de hoje/.test(c)) return ['topdet', ''];
  if (/^🐾 O horóscopo dos patudos/.test(c)) return ['patudosdet', ''];
  if (/^\S+ [A-ZÁÉÍÓÚÂÊÔÃÕÇ ]{4,} · /.test(c) && /calendariolunar/.test(c)) return ['lua', ''];
  if (/^✨ Top dos signos de hoje|^🐾 Top dos patudos de hoje/.test(c)) return ['topcurto', ''];
  if (/^✨ O Top dos signos|^✨ Horóscopo de hoje, .*o Top dos signos/.test(c)) return ['top', ''];
  if (/^🐾 O Top dos patudos|^🐾 Horóscopo dos animais/.test(c)) return ['patudos', ''];
  if (/: o que muda para cada signo/.test(c.split('\n')[0])) return ['evento', ''];
  let m = c.match(/^🐾 Os patudos de cada signo quando (.+?)…/); if (m) return ['pquando', m[1]];
  m = c.match(/^😂 Os signos quando (.+?)…/); if (m) return ['quando', m[1]];
  m = c.match(/^🏆 Os signos, do mais (.+?) ao menos/); if (m) return ['ordem', m[1]];
  m = c.match(/^(?:🇵🇹|🎄|❄️) Os signos (.+)$/m); if (m && c.indexOf(m[0]) === 0) return ['como', m[1].trim()];
  if (/^🍀 Os 3 signos/.test(c)) return ['sorte', ''];
  if (/^💞 /.test(c)) return ['par', ''];
  if (/^🃏 Escolhe|^🃏 Tarot: qual destas/.test(c)) return ['escolhe', ''];
  return ['outro', ''];
};
const CANDIDATOS = ['quando', 'ordem', 'pquando', 'como', 'patudos', 'sorte', 'par', 'enigma', 'encontra', 'intruso', 'amanha'];
{ const _n = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Lisbon' })), _m = +process.env.BOT_MONTH || _n.getMonth() + 1, _dd = +process.env.BOT_DOM || _n.getDate(); if (_m === 12 && _dd <= 24) CANDIDATOS.push('advento'); } // dezembro: o Céu do Advento entra na roda
async function igStats() {
  const L = await graph(`/${IG_ID}/media`, { fields: 'id,caption,timestamp', limit: '40' }, 'GET');
  const posts = (L.data || []).map(x => ({ ...x, f: FMT_OF(x.caption) })), now = Date.now(), stats = {};
  for (const x of posts.filter(x => now - Date.parse(x.timestamp) > 20 * 3600e3).slice(0, 30)) {
    try { const ins = await graph(`/${x.id}/insights`, { metric: 'reach,likes,comments,saved,shares' }, 'GET'); const v = {}; (ins.data || []).forEach(d => v[d.name] = (d.values && d.values[0] ? d.values[0].value : d.total_value && d.total_value.value) || 0);
      let wt = 0; try { const w = await graph(`/${x.id}/insights`, { metric: 'ig_reels_avg_watch_time' }, 'GET'); const d = (w.data || [])[0]; wt = ((d && (d.values ? d.values[0].value : d.total_value && d.total_value.value)) || 0) / 1000; } catch (e) { }
      (stats[x.f[0]] = stats[x.f[0]] || []).push(((v.likes || 0) + (v.comments || 0) + 3 * (v.saved || 0) + 4 * (v.shares || 0)) / Math.max(v.reach || 0, 50) * 100 + Math.min(wt, 15)); } catch (e) { }
  }
  // nota de cada formato: mediana (não se deixa levar por um dia de sorte) puxada para a mediana geral quando há poucas publicações (encolhimento, k = 3)
  const med = a => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; }, all = Object.values(stats).flat(), G = all.length ? med(all) : 0;
  const avg = f => stats[f] && stats[f].length ? (stats[f].length * med(stats[f]) + 3 * G) / (stats[f].length + 3) : null;
  return { posts, stats, avg };
}
// publicações da página: o feed e também os reels (que nem sempre aparecem no feed)
async function fbPosts(limit = 8) {
  const out = [], seen = new Set();
  try { const P = await graph(`/${PAGE_ID}/feed`, { fields: 'id,message,created_time', limit: String(limit) }, 'GET', PTOKEN); (P.data || []).forEach(p => { out.push(p); seen.add((p.message || '').slice(0, 80) + '|' + p.created_time.slice(0, 13)); }); } catch (e) { console.log('ℹ️ Facebook (feed): ' + safe(e.message).slice(0, 120)); }
  try { const R = await graph(`/${PAGE_ID}/video_reels`, { fields: 'id,description,created_time,updated_time', limit: String(limit) }, 'GET', PTOKEN);
    (R.data || []).forEach(r => { const ct = r.created_time || r.updated_time || ''; const k = (r.description || '').slice(0, 80) + '|' + ct.slice(0, 13); if (ct && !seen.has(k)) out.push({ id: r.id, message: r.description || '', created_time: ct }); }); } catch (e) { }
  return out;
}
const lisDate = ts => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date(ts));
// a pergunta do signo publicada nas últimas 40 horas e os comentários (uma resposta por pessoa, Instagram e Facebook)
async function perguntaRecente() {
  if (!PAGE_ID || !TOKEN) return null;
  const since = Date.now() - 40 * 3600e3, seen = new Map(); let date = '', found = false;
  const add = (who, txt) => { if (txt && !seen.has(who)) seen.set(who, String(txt).slice(0, 300)); };
  if (IG_ID) { const M = await graph(`/${IG_ID}/media`, { fields: 'id,caption,timestamp', limit: '10' }, 'GET');
    for (const m of (M.data || []).filter(x => Date.parse(x.timestamp) > since && FMT_OF(x.caption)[0] === 'pergunta')) { found = true; date = date || lisDate(m.timestamp);
      const C = await graph(`/${m.id}/comments`, { fields: 'text,username', limit: '100' }, 'GET'); (C.data || []).forEach(c => add('ig:' + c.username, c.text)); } }
  try { const pg = await graph(`/${PAGE_ID}`, { fields: 'access_token' }, 'GET'); if (pg.access_token) { PTOKEN = pg.access_token; if (process.env.GITHUB_ACTIONS) console.log('::add-mask::' + PTOKEN); } } catch (e) { }
  try { const P = { data: await fbPosts(10) };
    for (const p of (P.data || []).filter(x => Date.parse(x.created_time) > since && FMT_OF(x.message)[0] === 'pergunta')) { found = true; date = date || lisDate(p.created_time);
      const C = await graph(`/${p.id}/comments`, { fields: 'message,from', limit: '100' }, 'GET', PTOKEN); (C.data || []).forEach(c => { if ((c.from && c.from.id) !== PAGE_ID) add('fb:' + ((c.from && c.from.id) || c.id), c.message); }); } } catch (e) { console.log('ℹ️ Facebook: não li os comentários da pergunta (' + safe(e.message).slice(0, 120) + ')'); }
  return { found, date, answers: [...seen.values()] };
}
// sondagem automática: que dilemas e que temas tiveram mais interação (Instagram: gostos, comentários, guardados, partilhas, por pessoa alcançada)
async function dilemaRelatorio(page) {
  if (!IG_ID || !TOKEN) return;
  const L = await graph(`/${IG_ID}/media`, { fields: 'id,caption,timestamp', limit: '50' }, 'GET'), rows = [];
  for (const x of (L.data || []).filter(x => FMT_OF(x.caption)[0] === 'dilema' && Date.now() - Date.parse(x.timestamp) > 20 * 3600e3).slice(0, 30)) {
    try { const ins = await graph(`/${x.id}/insights`, { metric: 'reach,likes,comments,saved,shares' }, 'GET'), v = {}; (ins.data || []).forEach(d => v[d.name] = (d.values && d.values[0] ? d.values[0].value : d.total_value && d.total_value.value) || 0);
      const q = (x.caption || '').split('\n')[0].replace(/^🎬 Dilema do dia: /, ''); rows.push({ q, c: v.comments || 0, sc: ((v.likes || 0) + 2 * (v.comments || 0) + 3 * (v.saved || 0) + 4 * (v.shares || 0)) / Math.max(v.reach || 0, 50) * 100 }); } catch (e) { }
  }
  if (!rows.length) { console.log('📊 Dilemas: ainda sem dados.'); return; }
  const cats = await page.evaluate(qs => qs.map(q => { const x = DILEMAS.find(d => d[1] === q) || (DIL_SEASON.find(d => d[3] === q) || []).slice(2); return x && x[0] ? DIL_CAT[x[0]][1] : '?'; }), rows.map(r => r.q));
  rows.forEach((r, i) => r.cat = cats[i]); rows.sort((a, b) => b.sc - a.sc);
  console.log(`📊 Dilemas com mais interação (últimos ${rows.length}):`); rows.slice(0, 5).forEach((r, i) => console.log(`   ${i + 1}. ${r.sc.toFixed(1)} pts · ${r.c} coment. · [${r.cat}] ${r.q.slice(0, 70)}`));
  if (rows.length > 5) { console.log('   …os que resultaram menos:'); rows.slice(-3).forEach(r => console.log(`   · ${r.sc.toFixed(1)} pts · [${r.cat}] ${r.q.slice(0, 70)}`)); }
  const by = {}; rows.forEach(r => (by[r.cat] = by[r.cat] || []).push(r.sc));
  console.log('📊 Por tema: ' + Object.entries(by).map(([k, a]) => [k, a.reduce((x, y) => x + y, 0) / a.length, a.length]).sort((a, b) => b[1] - a[1]).map(([k, m, n]) => `${k} ${m.toFixed(1)} (${n})`).join(' · '));
}
// o dilema publicado entre 12 e 36 horas atrás e os comentários com gostos e respostas (para o top 3)
async function dilemaOntem() {
  if (!PAGE_ID || !TOKEN) return null;
  const now = Date.now(), ok = ts => now - Date.parse(ts) > 12 * 3600e3 && now - Date.parse(ts) < 80 * 3600e3, items = []; let date = '', found = false;
  if (IG_ID) { const me = await graph(`/${IG_ID}`, { fields: 'username' }, 'GET').catch(() => ({})), M = await graph(`/${IG_ID}/media`, { fields: 'id,caption,timestamp', limit: '10' }, 'GET');
    for (const m of (M.data || []).filter(x => ok(x.timestamp) && FMT_OF(x.caption)[0] === 'dilema').slice(0, 1)) { found = true; date = date || lisDate(m.timestamp);
      const C = await graph(`/${m.id}/comments`, { fields: 'text,username,like_count,replies{username}', limit: '100' }, 'GET');
      (C.data || []).filter(c => c.username !== me.username).forEach(c => items.push({ t: c.text, likes: c.like_count || 0, replies: ((c.replies && c.replies.data) || []).filter(r => r.username !== me.username).length, user: 'ig:' + c.username })); } }
  try { const pg = await graph(`/${PAGE_ID}`, { fields: 'access_token' }, 'GET'); if (pg.access_token) { PTOKEN = pg.access_token; if (process.env.GITHUB_ACTIONS) console.log('::add-mask::' + PTOKEN); } } catch (e) { }
  try { const P = { data: await fbPosts(10) };
    for (const p of (P.data || []).filter(x => ok(x.created_time) && FMT_OF(x.message)[0] === 'dilema').slice(0, 1)) { found = true; date = date || lisDate(p.created_time);
      const C = await graph(`/${p.id}/comments`, { fields: 'id,message,from,like_count,comment_count', limit: '100' }, 'GET', PTOKEN);
      (C.data || []).filter(c => (c.from && c.from.id) !== PAGE_ID).forEach(c => items.push({ t: c.message, likes: c.like_count || 0, replies: c.comment_count || 0, user: 'fb:' + ((c.from && c.from.id) || c.id) })); } } catch (e) { console.log('ℹ️ Facebook: não li os comentários do dilema (' + safe(e.message).slice(0, 120) + ')'); }
  return { found, date, items };
}
// stories (top 3 de ontem): Instagram e Facebook; se falhar, não estraga a publicação principal
async function storyInstagram(buf) {
  const c = await graph(`/${IG_ID}/media`, { media_type: 'STORIES', upload_type: 'resumable' });
  await rupload(c.uri || `https://rupload.facebook.com/ig-api-upload/v25.0/${c.id}`, buf);
  for (let i = 0; i < 40; i++) { await sleep(+process.env.BOT_POLL_MS || 15000); const st = await graph(`/${c.id}`, { fields: 'status_code' }, 'GET'); if (st.status_code === 'FINISHED') break; if (st.status_code === 'ERROR' || st.status_code === 'EXPIRED' || i === 39) throw new Error('story não processada: ' + st.status_code); }
  return (await graph(`/${IG_ID}/media_publish`, { creation_id: c.id })).id;
}
async function storyFacebook(buf) {
  const s = await graph(`/${PAGE_ID}/video_stories`, { upload_phase: 'start' }, 'POST', PTOKEN);
  await rupload(s.upload_url || `https://rupload.facebook.com/video-upload/v25.0/${s.video_id}`, buf, {}, PTOKEN);
  const f = await graph(`/${PAGE_ID}/video_stories`, { upload_phase: 'finish', video_id: s.video_id }, 'POST', PTOKEN); return f.post_id || s.video_id;
}
const lisbon = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Lisbon' }));
// manhã: Top rápido (ranking animado) ou Top detalhado (todos os signos) — o que resultar melhor, alternando de vez em quando
async function decideMorning() {
  if (!IG_ID || !TOKEN) throw new Error('sem Instagram ligado');
  const { posts, stats, avg } = await igStats(), M = new Date() < new Date('2026-12-17') ? ['topdet', 'topcurto'] : ['top', 'topdet', 'topcurto']; // até 17/12: experiência sem o Top simples (segurava só 1,8 s)
  M.forEach(f => console.log(`🧠 manhã · ${f}: ${avg(f) === null ? 'ainda sem dados' : avg(f).toFixed(2) + ` (${stats[f].length})`}`));
  const last = (posts.find(x => M.includes(x.f[0])) || { f: [''] }).f[0], fresh = M.filter(f => !stats[f] || stats[f].length < 3);
  const pool = M.filter(f => f !== last), kind = fresh.length ? fresh.find(f => f !== last) || fresh[0] : Math.random() < 0.25 ? pool[Math.floor(Math.random() * pool.length)] : M.reduce((a, b) => (avg(b) > avg(a) ? b : a));
  console.log(`🧠 Escolha da manhã: ${kind} (ontem: ${last || '—'})`); return { kind, theme: '' };
}
// dias especiais (publicações marcadas à mão): tarde = reel; foto = publicação de imagem numa das voltas das respostas, a partir da hora indicada
const ESPECIAIS = { /* espera: true = pronto mas só sai quando o Júlio der luz verde */ '2026-12-26': { plano: { kind: 'surpresa', theme: 'magia' } }, '2026-12-27': { plano: { kind: 'surpresa', theme: 'curiosidade' }, foto: { album: 'https://ceudehoje.com/social/cores-2027', desde: 11, cap: 'fesPostCap()', legendas: 'SIGNS.map((s, i) => fesPostLeg(i))', prefixo: '💫 Prepara-te para 2027' } }, '2026-12-22': { plano: { kind: 'postal', theme: '' } }, '2026-12-29': { plano: { kind: 'postalano', theme: '' }, foto: { album: 'https://ceudehoje.com/social/rituais-2027', semAgua: true, desde: 11, cap: 'ritPostCap()', legendas: 'SIGNS.map((s, i) => ritCap(i))', prefixo: '🕯️ 12 signos, 12 rituais' } }, '2026-12-23': { plano: { kind: 'amanha', theme: '' } }, '2026-12-24': { plano: { kind: 'natal', theme: '' } }, '2026-12-25': { plano: { kind: 'como', theme: 'no jantar de Natal' } }, '2026-12-28': { plano: { kind: 'corano', theme: '' } }, '2026-12-30': { plano: { kind: 'rituais', theme: '' } }, '2026-12-31': { plano: { kind: 'ano', theme: '' }, foto: { lembrete: 'https://ceudehoje.com/social/cores-2027', desde: 10, cap: 'fesHojeCap()', prefixo: '⏰ É hoje à meia-noite', original: '💫 Prepara-te para 2027' } }, '2027-01-01': { plano: { kind: 'como', theme: 'com as resoluções de Ano Novo' }, foto: [{ reel: 'social/palavra-2027/palavra-do-signo.mp4', url: 'https://ceudehoje.com/social/palavra-2027/palavra-do-signo.mp4', capa: 'social/palavra-2027/capa.jpg', desde: 10, prefixo: '🌅 A palavra de cada signo para 2027', cap: 'fesPalavraCap(2027)' }, { reel: 'social/frascos-2027/dois-frascos.mp4', url: 'https://ceudehoje.com/social/frascos-2027/dois-frascos.mp4', capa: 'social/frascos-2027/capa.jpg', desde: 11, prefixo: '🫙 Hoje abrem os frascos de 2027', texto: '🫙 Hoje abrem os frascos de 2027!\n\nUm para as coisas boas, outro para as más. Durante o ano vais pondo papelinhos, sem limites. A 31 de dezembro abrem-se: as más vão com o vento, as boas viram estrelas, e o céu deixa-te uma mensagem para o teu signo ✨\n\nO vídeo é um exemplo de como vai ser, com papelinhos inventados 🎬\n\nComeça hoje, é grátis e sem registo: ceudehoje.com/frasco\n\nQue coisa boa já te trouxe o primeiro dia do ano? 💛\n\n#frasco2027 #desafio2027 #signos #anonovo #ceudehoje' }] }, '2027-01-02': { plano: { kind: 'meuano', theme: '' } }, '2027-01-03': { foto: { album: 'https://ceudehoje.com/social/livro-2026', lista: ['00-capa', '01-livro', '02-palavra', '03-leituras', '04-caminhos', '05-pessoas', '06-diario', '07-momentos', '08-carta', '09-como-se-faz'], desde: 11, cap: 'livroAnoCap(2026)', prefixo: '📖 E se o teu 2026 fosse um livro' } }, '2027-01-04': { plano: { kind: 'como', theme: 'no regresso ao trabalho' } }, '2027-01-05': { foto: { reel: 'social/bolo-rei-2027/bolo-rei.mp4', url: 'https://ceudehoje.com/social/bolo-rei-2027/bolo-rei.mp4', capa: 'social/bolo-rei-2027/capa.jpg', desde: 10, prefixo: '👑 O que te sai no bolo-rei', cap: 'Bolo.legenda()' } }, '2027-01-06': { plano: { kind: 'como', theme: 'no Dia de Reis' } }, '2027-01-18': { plano: { kind: 'como', theme: 'na Blue Monday' } }, '2026-12-05': { plano: { kind: 'como', theme: 'e a prenda ideal no amigo secreto' }, foto: { url: 'https://ceudehoje.com/social/amigo-secreto-2026.jpg', desde: 16, prefixo: '🎁 Amigo secreto', cap: 'amigoCap()' } } };
const temEspecialAmanha = () => { const d = new Date(hojeYMD() + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); const k = d.toISOString().slice(0, 10); return !!(ESPECIAIS[k] && ESPECIAIS[k].plano) || +k.slice(8) <= 7; }; // a pergunta promete resposta «amanhã»: só sai se amanhã houver lugar para ela
const hojeYMD = () => process.env.BOT_YMD || new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date());
async function decide(themes, ev) {
  const now0 = lisbon(), wd = process.env.BOT_WD ? +process.env.BOT_WD : now0.getDay(), dom = process.env.BOT_DOM ? +process.env.BOT_DOM : now0.getDate();
  const LUA = ['cabelo', 'unhas', 'pele', 'depilacao', 'fertilidade', 'romance', 'horta']; // 1.ª semana do mês: o calendário lunar para cada tipo de negócio
  { const E = ESPECIAIS[hojeYMD()]; if (E && E.plano && !E.plano.espera) { console.log('📌 Dia especial: ' + E.plano.kind + ' · ' + E.plano.theme); return E.plano; } }
  if (ev && ev.big) return { kind: 'evento', theme: '' };   // eclipse, Mercúrio retrógrado/direto, solstício ou equinócio
  if (dom <= 7) return { kind: 'lua:' + LUA[dom - 1], theme: '' };
  if (ev) return { kind: 'evento', theme: '' };               // Lua Cheia/Nova, entrada do Sol num signo, outro retrógrado
  if (wd === 0) return { kind: 'ceu', theme: '' };
  if (wd === 6) return { kind: 'alma', theme: '' };      // sábado: Carta da Alma e o grupo «Procuro a minha metade»       // domingo: o céu da semana
  if (wd === 3 && !temEspecialAmanha()) return { kind: 'pergunta', theme: '' };  // quarta: pergunta do signo…
  if (wd === 4) { const q = await perguntaRecente().catch(e => { console.log('ℹ️ Não consegui ler a pergunta de ontem (' + safe(e.message).slice(0, 120) + ')'); return null; });   // …quinta: a revelação, com o que as pessoas responderam
    if (q ? q.found : dom !== 8) { if (q) console.log(`🤔 Respostas à pergunta de ontem: ${q.answers.length} comentários`); return { kind: 'resposta', theme: '', answers: q ? q.answers : [], date: q ? q.date : '' }; }
    console.log('🤔 Ontem não houve pergunta do signo: o cérebro escolhe outro formato.'); }
  // experiência (até 18 dez): à noite sai o dilema do dia, com o top 3 das respostas ao anterior; os dias especiais acima continuam primeiro
  if (hojeYMD() < '2026-12-19' && !process.env.BOT_BRAIN) { console.log('🎬 Experiência: dilema à noite (até 18 dez)'); return { kind: 'dilema', theme: '' }; }
  if (!IG_ID || !TOKEN) throw new Error('sem Instagram ligado');
  const { posts, stats, avg } = await igStats();
  { // surpresas: 1 a 2 por semana, em dias ao acaso, no lugar da publicação da noite (nunca duas seguidas da mesma)
    const SURP = ['animais', 'cao', 'gato', 'confissoes', 'aviso', 'curiosidade', 'sorteio'], last = posts.find(x => x.f[0] === 'surpresa'), dias = last ? (Date.now() - Date.parse(last.timestamp)) / 864e5 : 99, recent = posts.filter(x => x.f[0] === 'surpresa').slice(0, 3).map(x => x.f[1]);
    if (!process.env.BOT_SEM_SURPRESA && dias >= 3 && Math.random() < 0.3) { const P = SURP.filter(k => !recent.includes(k)), sub = P[Math.floor(Math.random() * P.length)]; console.log(`🎁 Surpresa de hoje: ${sub} (a última foi há ${dias === 99 ? 'nunca' : dias.toFixed(1) + ' dias'})`); return { kind: 'surpresa', theme: sub }; } }
  try { const me = await graph(`/${IG_ID}`, { fields: 'followers_count,media_count' }, 'GET'); console.log(`👥 Seguidores no Instagram: ${me.followers_count} · publicações: ${me.media_count}`); } catch (e) { }
  console.log('🧠 Resultados por formato (pontos por 100 pessoas alcançadas):'); CANDIDATOS.forEach(f => console.log(`   ${f}: ${avg(f) === null ? 'ainda sem dados' : avg(f).toFixed(2) + ` (${stats[f].length} ${stats[f].length === 1 ? "publicação" : "publicações"})`}`));
  const lastTarde = posts.find(x => CANDIDATOS.includes(x.f[0])), last = lastTarde ? lastTarde.f[0] : '';
  const pool = CANDIDATOS.filter(f => f !== last), fresh = pool.filter(f => !stats[f] || stats[f].length < 3);
  let kind, why;
  if (fresh.length) { kind = fresh[Math.floor(Math.random() * fresh.length)]; why = 'a experimentar um formato com menos de 3 publicações'; }
  else if (Math.random() < 0.25) { kind = pool[Math.floor(Math.random() * pool.length)]; why = 'exploração (25% das vezes experimenta outro)'; }
  else { kind = pool.reduce((a, b) => (avg(b) > avg(a) ? b : a)); why = 'o que está a resultar melhor'; }
  const month = process.env.BOT_MONTH ? +process.env.BOT_MONTH : now0.getMonth() + 1, season = Object.keys(themes._season || {}).filter(t => themes._season[t].includes(month)).filter(t => !(month === 12 && dom > 25 && /Natal|presentes|amigo secreto/.test(t)) && !(month === 12 && dom < 20 && /passagem de ano|2027|meia-noite/.test(t)) && !(month === 1 && /Reis|Blue Monday|regresso/.test(t))); // datas certas: estes saem nos dias especiais
  const seasonUsed = new Set(posts.filter(x => x.f[0] === 'como').slice(0, 30).map(x => x.f[1])), seasonFree = season.filter(t => !seasonUsed.has(t)), lastComo = posts.findIndex(x => x.f[0] === 'como');
  if (seasonFree.length && (lastComo === -1 || lastComo >= 4) && last !== 'como') { const t = seasonFree[Math.floor(Math.random() * seasonFree.length)]; console.log(`🎄 Tema da época: ${t}`); return { kind: 'como', theme: t }; }
  let theme = '';
  if (themes[kind]) { const used = new Set(posts.filter(x => x.f[0] === kind).slice(0, 20).map(x => x.f[1])), free = themes[kind].filter(t => !used.has(t)); const P = free.length ? free : themes[kind]; theme = P[Math.floor(Math.random() * P.length)]; }
  console.log(`🧠 Escolha: ${kind}${theme ? ' · ' + theme : ''} (${why}; ontem: ${last || '—'})`);
  return { kind, theme };
}

async function graph(p, params, method = 'POST', tok = TOKEN) {
  const u = new URL(API + p); const body = new URLSearchParams({ ...params, access_token: tok });
  const r = await fetch(method === 'GET' ? u + '?' + body : u, method === 'GET' ? {} : { method, body });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(safe(`${p}: ${JSON.stringify(j.error || j)}`));
  return j;
}
async function rupload(url, buf, extra = {}, tok = TOKEN) {
  const r = await fetch(url, { method: 'POST', headers: { Authorization: 'OAuth ' + tok, offset: '0', file_size: String(buf.length), ...extra }, body: buf });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error || j.success === false) throw new Error(safe(`upload: ${JSON.stringify(j.error || j)}`));
  return j;
}

// ---------- Facebook: o link à vista (antes do «Ver mais») e um comentário com o link. No Instagram os links não funcionam: fica tudo igual ----------
const SITIO = cap => /a tua cor|cor de cada signo|^💫 Prepara-te/.test(String(cap || '').split('\n')[0]) ? 'ceudehoje.com/postal' : (String(cap || '').match(/ceudehoje\.com\/(postal|ritual|frasco|parabens|alma|bolo-rei)\b/) || ['ceudehoje.com'])[0];
// junta o link à primeira frase, sem mudar o início (é por ele que o robô reconhece as publicações)
function comLink(cap) { const c = String(cap || ''), i = c.indexOf('\n'), l = i < 0 ? c : c.slice(0, i), s = SITIO(c); return s === 'ceudehoje.com' || /ceudehoje\.com/.test(l) || l.length + s.length > 95 ? c : `${l.trimEnd()} 👉 ${s}${i < 0 ? '' : c.slice(i)}`; }
function comentarioDe(cap) {
  const c = String(cap || ''), l = c.split('\n')[0], f = FMT_OF(c)[0], y = (l.match(/\b20\d\d\b/) || [''])[0], s = SITIO(c), v = a => a[Math.floor(Date.parse(hojeYMD() + 'T12:00:00Z') / 864e5) % a.length];
  if (/^🫙/.test(l)) return `🫙 Abre aqui os teus dois frascos, grátis e sem registo: ceudehoje.com/frasco\nQual vai ser o teu primeiro papelinho? 👇`;
  if (f === 'bolo') return '👑 Corta aqui a tua fatia, grátis e sem registo: ceudehoje.com/bolo-rei\nO que te saiu? Conta-nos, sem vergonha se for a fava 😂👇';
  if (f === 'palavra') return `🌅 Guarda a tua palavra no teu frasco${y ? ' de ' + y : ''}, grátis e sem registo: ceudehoje.com/frasco\nJá disseste a tua em voz alta? 💛`;
  if (/^🎨 A cor de cada signo/.test(l) || f === 'cores') return `🎨 Faz o teu cartão com o teu nome e a tua cor${y ? ' para ' + y : ''}, grátis e sem registo: ceudehoje.com/postal\nE tu, de que signo és? Diz-nos e contamos-te a tua cor 👇`;
  if (f === 'rituais') return '🕯️ O ritual completo do teu signo está aqui, grátis e sem registo: ceudehoje.com/ritual\nE tu, de que signo és? Diz-nos e contamos-te o teu 👇';
  if (f === 'ano' || f === 'postalano') return '🥂 Faz um postal de Ano Novo para quem gostas, com o nome e o signo, grátis e sem registo: ceudehoje.com/postal\nA quem vais enviar o primeiro? 💛';
  if (f === 'natal' || f === 'postal') return '🎄 Faz um postal de Natal para quem gostas, grátis e sem registo: ceudehoje.com/postal';
  if (f === 'meuano' || f === 'livroano') return '📖 Começa hoje a guardar o teu ano, grátis e sem registo: ceudehoje.com\nQue momento não querias esquecer? 💛';
  if (/^patudos|^pquando/.test(f)) return '🐾 Vê o dia do teu patudo, grátis e sem registo: ceudehoje.com\nComo se chama o teu? 👇';
  if (/^top/.test(f)) return v(['🌙 A leitura completa do teu signo para hoje, grátis e sem registo: ceudehoje.com\nO teu signo ficou bem ou mal? 👇', '✨ O teu dia no amor, no trabalho e no dinheiro, grátis e sem registo: ceudehoje.com\nE tu, de que signo és? 👇', '💫 Vê como está hoje o teu signo e o de quem gostas, grátis e sem registo: ceudehoje.com\nDiz-nos o teu signo e contamos-te o teu dia 👇']);
  if (f === 'lua') return '🌙 O calendário completo da Lua está aqui, grátis e sem registo: ceudehoje.com';
  if (/^(como|evento|quando|ordem|sorte|surpresa|amanha|par)$/.test(f)) return v(['✨ Vê o teu dia, grátis e sem registo: ceudehoje.com\nE tu, de que signo és? 👇', '🌙 O que te diz o céu hoje? Vê aqui, grátis e sem registo: ceudehoje.com\nQue signo és tu? 👇']);
  return f === 'outro' ? '' : `✨ Há mais todos os dias, grátis e sem registo: ${s}`;
}
// nunca pode falhar para fora: se o comentário não sair, a publicação já está feita (a ronda seguinte tenta outra vez)
async function comentaLink(id, cap) {
  const t = comentarioDe(cap); if (!t) return false;
  for (let i = 0; i < 3; i++) try { if (i) await sleep(+process.env.BOT_POLL_MS || 15000); await graph(`/${id}/comments`, { message: t }, 'POST', PTOKEN); console.log(`🔗 Facebook: comentário com o link («${t.split('\n')[0].slice(0, 70)}…»)`); return true; }
    catch (e) { if (i === 2 || /#200|#190|#368|Permissions/.test(e.message)) { console.log('ℹ️ Facebook: o comentário com o link fica para a próxima ronda (' + safe(e.message).slice(0, 120) + ')'); return false; } }
}
// rondas: publicações das últimas 20 horas sem nenhum comentário com o link (o do Júlio também conta)
async function linksEmFalta() {
  const dia = Date.now() - 20 * 3600e3, P = (await fbPosts(8)).filter(p => Date.parse(p.created_time) > dia && comentarioDe(p.message)); if (!P.length) return;
  const R = (await graph(`/${PAGE_ID}/video_reels`, { fields: 'id,description', limit: '10' }, 'GET', PTOKEN)).data || []; // sem estas leituras não se comenta nada (evita repetidos)
  for (const p of P) { const ids = new Set([p.id, ...R.filter(r => (r.description || '').slice(0, 60) === (p.message || '').slice(0, 60)).map(r => r.id)]); let tem = false;
    for (const id of ids) if (((await graph(`/${id}/comments`, { fields: 'message', filter: 'toplevel', limit: '100' }, 'GET', PTOKEN)).data || []).some(c => /ceudehoje\.com/i.test(c.message || ''))) { tem = true; break; }
    if (tem) continue; if (DRY) console.log('🧪 Ensaio: comentaria «' + comentarioDe(p.message).slice(0, 80) + '…»'); else await comentaLink(p.id, p.message); }
}
async function publishFacebook(buf, cap0, imgs) {
  const cap = comLink(cap0);
  try {
    const s = await graph(`/${PAGE_ID}/video_reels`, { upload_phase: 'start' }, 'POST', PTOKEN);
    await rupload(s.upload_url || `https://rupload.facebook.com/video-upload/v25.0/${s.video_id}`, buf, {}, PTOKEN);
    await graph(`/${PAGE_ID}/video_reels`, { upload_phase: 'finish', video_id: s.video_id, video_state: 'PUBLISHED', description: cap, title: cap0.split('\n')[0].replace(/[#].*$/, '').slice(0, 90).trim() }, 'POST', PTOKEN);
    if (THUMB) { for (let i = 0; i < 4; i++) { try { await sleep(i ? (+process.env.BOT_POLL_MS || 20000) : 8000); const f = new FormData(); f.append('access_token', PTOKEN); f.append('is_preferred', 'true'); f.append('source', new Blob([THUMB], { type: 'image/jpeg' }), 'capa.jpg');
      const r = await fetch(`${API}/${s.video_id}/thumbnails`, { method: 'POST', body: f }); const j = await r.json().catch(() => ({})); if (r.ok && !j.error) { console.log('🖼️ Facebook: capa do reel definida'); break; } if (i === 3) console.log('ℹ️ Facebook: não deu para definir a capa (' + safe(JSON.stringify(j.error || j)).slice(0, 140) + ')'); } catch (e) { } } }
    await comentaLink(s.video_id, cap); return 'reel ' + s.video_id;
  } catch (e) { // plano B: o mesmo vídeo como publicação de vídeo normal na página
    console.log('ℹ️ O Facebook recusou o Reel (' + safe(e.message).slice(0, 200) + '). A publicar como vídeo normal…');
    const fd = new FormData(); fd.append('access_token', PTOKEN); fd.append('description', cap); fd.append('source', new Blob([buf], { type: 'video/mp4' }), 'reel.mp4');
    const r = await fetch(`https://graph-video.facebook.com/v25.0/${PAGE_ID}/videos`, { method: 'POST', body: fd }); const j = await r.json().catch(() => ({}));
    if (r.ok && !j.error) return 'vídeo ' + j.id;
    console.log('ℹ️ O Facebook recusou o vídeo (' + safe(JSON.stringify(j.error || j)).slice(0, 160) + '). A publicar os cartões como fotos…');
    if (!imgs || !imgs.length) throw new Error('sem cartões para publicar como fotos');
    const ids = [];
    for (const [i, b64] of imgs.entries()) { const f = new FormData(); f.append('access_token', PTOKEN); f.append('published', 'false'); f.append('source', new Blob([Buffer.from(b64, 'base64')], { type: 'image/jpeg' }), `cartao-${i + 1}.jpg`);
      const rr = await fetch(`${API}/${PAGE_ID}/photos`, { method: 'POST', body: f }); const jj = await rr.json().catch(() => ({})); if (!rr.ok || jj.error) throw new Error(safe('fotos: ' + JSON.stringify(jj.error || jj))); ids.push(jj.id); }
    const params = { message: cap }; ids.forEach((id, i) => params[`attached_media[${i}]`] = JSON.stringify({ media_fbid: id }));
    const p = await graph(`/${PAGE_ID}/feed`, params, 'POST', PTOKEN);
    return 'fotos ' + p.id;
  }
}
// no Instagram os endereços na legenda não abrem: aponta para o link da bio (a primeira linha fica igual, para o robô reconhecer o formato)
const igCap = cap => { const c = String(cap || ''); if (/link na bio/i.test(c)) return c; const i = c.search(/ceudehoje\.com(?![\/\w])/); if (i > c.indexOf('\n') && i >= 0) return c.slice(0, i) + 'ceudehoje.com (🔗 link na bio)' + c.slice(i + 'ceudehoje.com'.length); const k = c.search(/\n\s*#/); return k > 0 ? c.slice(0, k) + '\n\n🔗 App grátis: link na bio' + c.slice(k) : c + '\n\n🔗 App grátis: link na bio'; };
// o Instagram só aceita envios diretos até 60 s (medido a 28/12/2026); os mais longos têm de ir por endereço público: sobem a um «release» do repositório e saem de lá no fim
const duraDe = buf => { const f = path.join(out, '_dur.mp4'); try { writeFileSync(f, buf); return parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString()) || 0; } catch (e) { return 0; } finally { try { unlinkSync(f); } catch (e) { } } };
const REPO = process.env.GITHUB_REPOSITORY || 'juliomcm-tech/ceu-de-hoje', ghCli = (...a) => execFileSync('gh', [...a, '-R', REPO], { stdio: ['ignore', 'pipe', 'pipe'] }).toString();
async function enderecoDe(buf) { const nome = `reel-${Date.now()}.mp4`, f = path.join(out, nome); writeFileSync(f, buf); try { try { ghCli('release', 'view', 'videos'); } catch (e) { ghCli('release', 'create', 'videos', '--title', 'Vídeos do robô', '--notes', 'Passagem temporária dos reels com mais de 60 segundos para o Instagram.', '--latest=false'); } ghCli('release', 'upload', 'videos', f); } finally { unlinkSync(f); }
  const url = `https://github.com/${REPO}/releases/download/videos/${nome}`; for (let i = 0; i < 10; i++) { const r = await fetch(url, { method: 'HEAD' }).catch(() => null); if (r && r.ok && +r.headers.get('content-length') === buf.length) break; if (i === 9) throw new Error('o endereço do vídeo não abriu'); await sleep(3000); } return { url, apaga: () => { try { ghCli('release', 'delete-asset', 'videos', nome, '-y'); } catch (e) { } } }; }
async function publishInstagram(buf, cap, url = '', soTeste = false, porEnd = false) {
  await mkdir(out, { recursive: true }); const d = duraDe(buf); let longo = d > 59.5 || porEnd, end = null; // longo = vai por endereço
  try { if (longo && !url) { end = await enderecoDe(buf); url = end.url; } if (longo) console.log(`🔗 Vídeo de ${d.toFixed(0)} s: vai para o Instagram por endereço`);
  cap = igCap(cap);
  const collab = (process.env.IG_COLLABORATORS || '').split(',').map(x => x.trim().replace(/^@/, '')).filter(Boolean).slice(0, 3);
  // o envio às vezes falha do lado do Instagram: tenta até 3 vezes com um envio novo. Publicar (a seguir) nunca se repete, para não sair a dobrar
  let c; for (let v = 1; ; v++) try {
    c = await graph(`/${IG_ID}/media`, { media_type: 'REELS', ...(longo ? { video_url: url } : { upload_type: 'resumable' }), caption: cap, share_to_feed: 'true', thumb_offset: '3000', audio_name: 'Céu de Hoje · música original', ...(collab.length ? { collaborators: JSON.stringify(collab) } : {}) });
    if (!longo) await rupload(c.uri || `https://rupload.facebook.com/ig-api-upload/v25.0/${c.id}`, buf);
    for (let i = 0; i < 40; i++) { // o Instagram processa o vídeo antes de deixar publicar
      await sleep(+process.env.BOT_POLL_MS || 15000); const st = await graph(`/${c.id}`, { fields: 'status_code' }, 'GET');
      if (st.status_code === 'FINISHED') break;
      if (st.status_code === 'ERROR' || st.status_code === 'EXPIRED') throw new Error('Instagram recusou o vídeo: ' + st.status_code);
      if (i === 39) throw new Error('Instagram demorou demasiado a processar o vídeo');
    }
    break;
  } catch (e) { if (v >= 4 || /demorou demasiado/.test(e.message)) throw e; console.log(`ℹ️ Instagram, tentativa ${v}: ${safe(e.message).slice(0, 160)}. Tento outra vez…`);
    // o envio direto falha às vezes do lado deles (28 e 29/12, 2/1); por endereço nunca falhou: a partir da 2.ª tentativa vai por aí
    if (!longo) try { if (!url) { end = await enderecoDe(buf); url = end.url; } longo = true; console.log('🔗 Instagram: agora por endereço'); } catch (x) { console.log('ℹ️ Sem endereço (' + safe(x.message).slice(0, 100) + '): continuo pelo envio direto'); }
    await sleep(+process.env.BOT_POLL_MS || v * 45000); }
  if (soTeste) return 'aceite (teste, não publicado)';
  const p = await graph(`/${IG_ID}/media_publish`, { creation_id: c.id });
  return p.id;
  } finally { if (end) end.apaga(); }
}

// rede de segurança: se o Instagram falhar mesmo, o vídeo fica guardado no «release» e as rondas seguintes publicam-no (até 8 horas depois)
const PEND = /^pendente-(\d+)\.mp4$/;
function guardaPendente(buf, cap) { const t = Date.now(), v = path.join(out, `pendente-${t}.mp4`), x = path.join(out, `pendente-${t}.txt`); writeFileSync(v, buf); writeFileSync(x, cap); try { try { ghCli('release', 'view', 'videos'); } catch (e) { ghCli('release', 'create', 'videos', '--title', 'Vídeos do robô', '--notes', 'Passagem temporária dos reels para o Instagram.', '--latest=false'); } ghCli('release', 'upload', 'videos', x); ghCli('release', 'upload', 'videos', v); } finally { for (const f of [v, x]) try { unlinkSync(f); } catch (e) { } } }
async function recuperaInstagram() {
  let L = []; try { L = JSON.parse(ghCli('release', 'view', 'videos', '--json', 'assets')).assets.map(a => a.name).filter(n => PEND.test(n)).sort(); } catch (e) { return; } // ainda não há «release»: nada pendente
  for (const n of L) { const t = +PEND.exec(n)[1], horas = (Date.now() - t) / 36e5, txt = n.replace('.mp4', '.txt'), apaga = () => { for (const k of [n, txt]) try { ghCli('release', 'delete-asset', 'videos', k, '-y'); } catch (e) { } };
    if (horas > 8) { console.log('🗑️ Instagram: um reel por publicar passou da hora, já não sai.'); if (!DRY) apaga(); continue; }
    await mkdir(out, { recursive: true }); ghCli('release', 'download', 'videos', '-p', n, '-p', txt, '-D', out, '--clobber'); const buf = await readFile(path.join(out, n)), cap = (await readFile(path.join(out, txt))).toString(), l1 = cap.split('\n')[0].slice(0, 60);
    // se a resposta do Instagram se perdeu mas o reel saiu, não repete (se esta leitura falhar, também não publica)
    const M = (await graph(`/${IG_ID}/media`, { fields: 'caption,timestamp', limit: '10' }, 'GET')).data || []; if (M.some(x => Date.parse(x.timestamp) > t - 40 * 6e4 && (x.caption || '').startsWith(l1))) { console.log('📌 Instagram: o reel pendente afinal já tinha saído.'); if (!DRY) apaga(); continue; }
    if (DRY) { console.log('🧪 Ensaio: publicaria no Instagram o reel pendente «' + l1 + '»'); continue; }
    try { console.log('♻️ Instagram: reel que tinha falhado,', await publishInstagram(buf, cap, '', false, true)); apaga(); } catch (e) { console.log('⚠️ Instagram: ainda não deu (' + safe(e.message).slice(0, 160) + ')'); if (horas > 5) falhou = 1; } }
}
let falhou = 0;

// música original (sem direitos de autor): acordes suaves que mudam a cada 4 s; a progressão muda conforme o dia
function musica() {
  const PROG = [[[220, 261.63, 329.63], [174.61, 220, 261.63], [261.63, 329.63, 392], [196, 246.94, 293.66]], [[293.66, 349.23, 440], [233.08, 293.66, 349.23], [261.63, 329.63, 392], [220, 277.18, 329.63]], [[246.94, 311.13, 369.99], [207.65, 246.94, 311.13], [185, 233.08, 277.18], [220, 277.18, 329.63]]];
  const P = PROG[new Date().getDate() % PROG.length], idx = k => `eq(mod(floor(t/4),4),${k})`;
  const freq = n => P.map((c, k) => `${c[n]}*${idx(k)}`).join('+'), env = '(0.55-0.45*cos(2*PI*mod(t,4)/4))';
  const voice = n => `sin(2*PI*(${freq(n)})*t)`;
  return `aevalsrc='0.05*${env}*(${voice(0)}+0.8*${voice(1)}+0.6*${voice(2)})+0.018*sin(2*PI*(${freq(0)})/2*t)':s=48000:c=stereo:d=90`;
}
// ---------- Respostas a comentários (corre de 3 em 3 horas) ----------
// álbum «Prepara-te para o ano»: Facebook = capa + azul-água + 12 signos (cada foto com o seu texto, para se partilhar sozinha); Instagram = carrossel de 8 (capa + azul-água + 6 pares, o máximo são 10)
async function albumEspecial(page, F) {
  const cap = await page.evaluate(F.cap), leg = F.lista ? [] : await page.evaluate(F.legendas), dia = Date.now() - 20 * 3600e3, ens = DRY, onde = process.env.ONDE || 'ambos', pares = [1, 2, 3, 4, 5, 6].map(i => `par-${i}`);
  const agua = await page.evaluate('fesPostLegAgua()'), signos = await page.evaluate(() => CAL_SLUG.map((n, i) => String(i + 1).padStart(2, '0') + '-' + n)), u = n => `${F.album}/${n}.jpg`, dois = F.semAgua ? [] : [['00-azul-agua', agua]];
  if (onde !== 'instagram') try {
    /* lê o feed diretamente: se a leitura falhar, não publica (evita repetidos) */ if (((await graph(`/${PAGE_ID}/feed`, { fields: 'id,message,created_time', limit: '12' }, 'GET', PTOKEN)).data || []).some(x => Date.parse(x.created_time) > dia && (x.message || '').startsWith(F.prefixo))) console.log('📌 Álbum já publicado no Facebook.');
    else if (ens) console.log('🧪 Ensaio: publicaria no Facebook ' + (signos.length + 1 + dois.length) + ' imagens');
    else { const junta = async L => { const P = { message: comLink(cap) }; for (const [i, [n, t]] of L.entries()) { const r = await graph(`/${PAGE_ID}/photos`, { url: u(n), published: 'false', ...(t ? { caption: t } : {}) }, 'POST', PTOKEN); P[`attached_media[${i}]`] = JSON.stringify({ media_fbid: r.id }); } return (await graph(`/${PAGE_ID}/feed`, P, 'POST', PTOKEN)).id; };
      let id; try { id = await junta(F.lista ? F.lista.map(n => [n, '']) : [['00-capa', ''], ...dois, ...signos.map((n, i) => [n, leg[i]])]); } catch (e) { if (F.lista) throw e; console.log('ℹ️ 14 imagens recusadas (' + safe(e.message).slice(0, 120) + '): vou com 8'); id = await junta([['00-capa', ''], ...dois, ...pares.map(n => [n, ''])]); }
      console.log('📌 Facebook: álbum ' + id); }
  } catch (e) { console.log('ℹ️ Álbum no Facebook: ' + safe(e.message).slice(0, 160)); }
  if (onde !== 'facebook' && IG_ID) try {
    const pronto = async id => { for (let i = 0; i < 20; i++) { const st = await graph(`/${id}`, { fields: 'status_code' }, 'GET'); if (st.status_code === 'FINISHED') return; if (st.status_code === 'ERROR' || st.status_code === 'EXPIRED') throw new Error('imagem recusada: ' + st.status_code); await sleep(+process.env.BOT_POLL_MS || 4000); } throw new Error('demorou demasiado'); };
    const M = await graph(`/${IG_ID}/media`, { fields: 'caption,timestamp', limit: '10' }, 'GET');
    if ((M.data || []).some(x => Date.parse(x.timestamp) > dia && (x.caption || '').startsWith(F.prefixo))) console.log('📌 Álbum já publicado no Instagram.');
    else if (ens) console.log('🧪 Ensaio: publicaria no Instagram um carrossel de ' + (F.lista ? F.lista.length : 7 + dois.length) + ' imagens');
    else { const ids = []; for (const n of F.lista || ['00-capa', ...dois.map(d => d[0]), ...pares]) { const c = await graph(`/${IG_ID}/media`, { image_url: u(n), is_carousel_item: 'true' }); await pronto(c.id); ids.push(c.id); }
      const c = await graph(`/${IG_ID}/media`, { media_type: 'CAROUSEL', children: ids.join(','), caption: igCap(cap) }); await pronto(c.id); console.log('📌 Instagram: carrossel ' + (await graph(`/${IG_ID}/media_publish`, { creation_id: c.id })).id); }
  } catch (e) { console.log('ℹ️ Carrossel no Instagram: ' + safe(e.message).slice(0, 160)); }
}
// lembrete de dia 31: no Facebook partilha o álbum de dia 27 (volta ao topo da página); nos dois, uma story com as 12 cores
async function lembreteEspecial(page, F, h) {
  const cap = await page.evaluate(F.cap), onde = process.env.ONDE || 'ambos', dia = Date.now() - 20 * 3600e3;
  const feed = (await graph(`/${PAGE_ID}/feed`, { fields: 'id,message,created_time,permalink_url', limit: '50' }, 'GET', PTOKEN)).data || []; // sem esta leitura não se publica nada (evita repetidos)
  if (feed.some(x => Date.parse(x.created_time) > dia && (x.message || '').startsWith(F.prefixo))) { console.log('📌 Lembrete já publicado.'); return; }
  const orig = feed.find(x => (x.message || '').startsWith(F.original) && x.permalink_url);
  if (DRY) { console.log('🧪 Ensaio: publicaria o lembrete' + (orig ? ' com o álbum' : ' com a capa')); return; }
  if (onde !== 'instagram') { let id = ''; if (orig) try { id = (await graph(`/${PAGE_ID}/feed`, { message: comLink(cap), link: orig.permalink_url }, 'POST', PTOKEN)).id; } catch (e) { console.log('ℹ️ Não deu para partilhar o álbum (' + safe(e.message).slice(0, 120) + '): vai a capa'); }
    if (!id) id = (await graph(`/${PAGE_ID}/photos`, { url: `${F.lembrete}/00-capa.jpg`, caption: comLink(cap) }, 'POST', PTOKEN)).id; console.log('📌 Facebook: lembrete ' + id); }
  if (h >= F.desde + 3 && !process.env.BOT_YMD) return; // stories só na primeira volta, para nunca repetirem
  const img = `${F.lembrete}/hoje-story.jpg`;
  if (onde !== 'instagram') try { const f = await graph(`/${PAGE_ID}/photos`, { url: img, published: 'false' }, 'POST', PTOKEN); await graph(`/${PAGE_ID}/photo_stories`, { photo_id: f.id }, 'POST', PTOKEN); console.log('📱 Facebook: story do lembrete'); } catch (e) { console.log('ℹ️ Story no Facebook: ' + safe(e.message).slice(0, 140)); }
  if (onde !== 'facebook' && IG_ID) try { const c = await graph(`/${IG_ID}/media`, { media_type: 'STORIES', image_url: img }); for (let i = 0; i < 15; i++) { if ((await graph(`/${c.id}`, { fields: 'status_code' }, 'GET')).status_code === 'FINISHED') break; await sleep(+process.env.BOT_POLL_MS || 4000); } await graph(`/${IG_ID}/media_publish`, { creation_id: c.id }); console.log('📱 Instagram: story do lembrete'); } catch (e) { console.log('ℹ️ Story no Instagram: ' + safe(e.message).slice(0, 140)); }
}
// reel já feito, guardado no repositório: publica-se uma vez em cada rede; se não der para ler o que já saiu, não publica (evita repetidos)
async function reelEspecial(F) {
  const buf = await readFile(path.join(root, F.reel)), dia = Date.now() - 20 * 3600e3, onde = process.env.ONDE || 'ambos', saiu = (L, c, t) => (L.data || []).some(x => Date.parse(x[t]) > dia && (x[c] || '').startsWith(F.prefixo));
  if (onde !== 'instagram') try {
    const [A, B] = [await graph(`/${PAGE_ID}/video_reels`, { fields: 'id,description,created_time', limit: '10' }, 'GET', PTOKEN), await graph(`/${PAGE_ID}/feed`, { fields: 'id,message,created_time', limit: '12' }, 'GET', PTOKEN)];
    if (saiu(A, 'description', 'created_time') || saiu(B, 'message', 'created_time')) console.log('📌 Reel especial já publicado no Facebook.');
    else if (DRY) console.log(`🧪 Ensaio: publicaria no Facebook o reel especial (${(buf.length / 1e6).toFixed(1)} MB)`);
    else { const t0 = THUMB; try { THUMB = await readFile(path.join(root, F.capa)); console.log('📌 Facebook: reel especial ' + await publishFacebook(buf, F.texto)); } finally { THUMB = t0; } }
  } catch (e) { console.log('ℹ️ Reel especial no Facebook: ' + safe(e.message).slice(0, 160)); }
  if (onde !== 'facebook' && IG_ID) try {
    if (saiu(await graph(`/${IG_ID}/media`, { fields: 'caption,timestamp', limit: '10' }, 'GET'), 'caption', 'timestamp')) console.log('📌 Reel especial já publicado no Instagram.');
    else if (DRY) console.log('🧪 Ensaio: publicaria no Instagram o reel especial');
    else console.log('📌 Instagram: reel especial ' + await publishInstagram(buf, F.texto, F.url || ''));
  } catch (e) { console.log('ℹ️ Reel especial no Instagram: ' + safe(e.message).slice(0, 160)); }
}
// um dia pode ter mais do que uma publicação especial: se uma falhar, as outras saem na mesma
async function fotoEspecial(page) { const E = ESPECIAIS[hojeYMD()]; for (const F of [].concat((E && E.foto) || [])) await umaEspecial(page, F).catch(e => console.log('ℹ️ Publicação especial: ' + safe(e.message).slice(0, 160))); }
async function umaEspecial(page, F) {
  const h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', hour: 'numeric', hourCycle: 'h23' }).format(new Date());
  if (!F || F.espera || (h < F.desde && !process.env.BOT_YMD)) return; if (F.album) return albumEspecial(page, F); if (F.lembrete) return lembreteEspecial(page, F, h); if (F.reel) return reelEspecial(F.texto ? F : { ...F, texto: await page.evaluate(F.cap) }); const cap = await page.evaluate(F.cap); const dia = Date.now() - 20 * 3600e3;
  if ((process.env.ONDE || 'ambos') !== 'facebook' && IG_ID) { const M = await graph(`/${IG_ID}/media`, { fields: 'caption,timestamp', limit: '10' }, 'GET'); if ((M.data || []).some(x => Date.parse(x.timestamp) > dia && (x.caption || '').startsWith(F.prefixo))) console.log('📌 Foto especial já publicada no Instagram.');
    else if ((process.env.DRY_RUN === '1')) console.log('🧪 Ensaio: publicaria a foto especial no Instagram'); else { const c = await graph(`/${IG_ID}/media`, { image_url: F.url, caption: igCap(cap) }); for (let i = 0; i < 10; i++) { const st = await graph(`/${c.id}`, { fields: 'status_code' }, 'GET'); if (st.status_code === 'FINISHED') break; await sleep(+process.env.BOT_POLL_MS || 5000); } console.log('📌 Instagram: foto especial ' + (await graph(`/${IG_ID}/media_publish`, { creation_id: c.id })).id); } }
  if ((process.env.ONDE || 'ambos') !== 'instagram') { const P = await fbPosts(8); if (P.some(x => Date.parse(x.created_time) > dia && (x.message || '').startsWith(F.prefixo))) console.log('📌 Foto especial já publicada no Facebook.');
    else if ((process.env.DRY_RUN === '1')) console.log('🧪 Ensaio: publicaria a foto especial no Facebook'); else console.log('📌 Facebook: foto especial ' + (await graph(`/${PAGE_ID}/photos`, { url: F.url, caption: cap }, 'POST', PTOKEN)).id); }
}
async function respostas() {
  if (!PAGE_ID || !TOKEN) { console.log('Sem chaves: nada a fazer.'); return; }
  const browser = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ['--allow-file-access-from-files'] });
  const ctx = await browser.newContext({ timezoneId: 'Europe/Lisbon', locale: 'pt-PT' }), page = await ctx.newPage();
  await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?bot=1'); await page.waitForFunction(() => typeof botReplyFor === 'function', null, { timeout: 60000 });
  const reply = (t, id, c = {}) => page.evaluate(([t, id, c]) => botReplyFor(t, id, c), [t, id, c]), MAX = 25, old = Date.now() - 5 * 864e5, done = new Set(); let n = 0;
  const pause = () => sleep(DRY ? 0 : 8000 + Math.random() * 17000);
  try { const pg = await graph(`/${PAGE_ID}`, { fields: 'access_token' }, 'GET'); if (pg.access_token) { PTOKEN = pg.access_token; if (process.env.GITHUB_ACTIONS) console.log('::add-mask::' + PTOKEN); } } catch (e) { }
  if (IG_ID && (process.env.ONDE || 'ambos') !== 'facebook') await recuperaInstagram().catch(e => console.log('ℹ️ Reel pendente: ' + safe(e.message).slice(0, 160)));
  await fotoEspecial(page).catch(e => console.log('ℹ️ Publicação especial: ' + safe(e.message).slice(0, 160)));
  if (IG_ID) try {
    const me = await graph(`/${IG_ID}`, { fields: 'username' }, 'GET'), M = await graph(`/${IG_ID}/media`, { fields: 'id,timestamp,caption', limit: '16' }, 'GET');
    for (const m of (M.data || []).filter(x => Date.parse(x.timestamp) > old)) {
      const C = await graph(`/${m.id}/comments`, { fields: 'id,text,username,timestamp,replies{username}', limit: '50' }, 'GET');
      for (const c of C.data || []) {
        if (n >= MAX) break; if (done.has(c.id)) continue; done.add(c.id); if (c.username === me.username || ((c.replies && c.replies.data) || []).some(r => r.username === me.username)) continue;
        const txt = await reply(c.text, c.id, { cap: m.caption || '', d: lisDate(m.timestamp) }); if (!txt) continue;
        console.log(`💬 Instagram · @${c.username}: «${safe(c.text).slice(0, 60)}» → «${txt.slice(0, 80)}…»`);
        if (!DRY) await graph(`/${c.id}/replies`, { message: txt }); n++; await pause();
      }
    }
  } catch (e) { console.log('ℹ️ Instagram: não consegui responder (' + safe(e.message).slice(0, 160) + '). Falta a permissão instagram_manage_comments?'); }
  try {
    const P = { data: await fbPosts(18) };
    for (const p of (P.data || []).filter(x => Date.parse(x.created_time) > old)) {
      const C = await graph(`/${p.id}/comments`, { fields: 'id,message,from,comments{from}', order: 'reverse_chronological', limit: '100' }, 'GET', PTOKEN);
      for (const c of C.data || []) {
        if (c.from && c.from.id === PAGE_ID && /ceudehoje\.com/i.test(c.message || '') && c.comments) { // quem responde por baixo do nosso comentário: um gosto da página marca os que já tiveram resposta
          try { const N = (await graph(`/${c.id}/comments`, { fields: 'id,message,from,user_likes', limit: '100' }, 'GET', PTOKEN)).data || [];
            for (const k of N) { if (n >= MAX) break; if (done.has(k.id) || (k.from && k.from.id === PAGE_ID) || k.user_likes !== false) continue; done.add(k.id); const txt = await reply(k.message, k.id, { cap: p.message || '', d: lisDate(p.created_time) }); if (!txt) continue;
              console.log(`💬 Facebook (por baixo do link): «${safe(k.message).slice(0, 60)}» → «${txt.slice(0, 80)}…»`);
              if (!DRY) { await graph(`/${k.id}/likes`, {}, 'POST', PTOKEN); await graph(`/${k.id}/comments`, { message: txt }, 'POST', PTOKEN); } n++; await pause(); }
          } catch (e) { console.log('ℹ️ Facebook: respostas por baixo do link (' + safe(e.message).slice(0, 120) + ')'); } }
        const fk = 'fb:' + ((c.from && c.from.id) || c.id) + ':' + (c.message || ''); if (n >= MAX) break; if (done.has(c.id) || done.has(fk)) continue; done.add(c.id); done.add(fk); if ((c.from && c.from.id) === PAGE_ID || ((c.comments && c.comments.data) || []).some(r => r.from && r.from.id === PAGE_ID)) continue;
        const txt = await reply(c.message, c.id, { cap: p.message || '', d: lisDate(p.created_time) }); if (!txt) continue;
        console.log(`💬 Facebook: «${safe(c.message).slice(0, 60)}» → «${txt.slice(0, 80)}…»`);
        if (!DRY) try { await graph(`/${c.id}/comments`, { message: txt }, 'POST', PTOKEN); } catch (e) { if (/#200|#190|#368|Permissions/.test(e.message)) throw e; console.log('ℹ️ Facebook: um comentário ficou por responder (' + safe(e.message).slice(0, 120) + ')'); continue; } n++; await pause();
      }
    }
  } catch (e) { console.log('ℹ️ Facebook: não consegui responder (' + safe(e.message).slice(0, 160) + '). Falta a permissão pages_manage_engagement?'); }
  if ((process.env.ONDE || 'ambos') !== 'instagram') await linksEmFalta().catch(e => console.log('ℹ️ Links em falta: ' + safe(e.message).slice(0, 120)));
  await browser.close(); console.log(`✅ Respostas ${DRY ? '(ensaio) ' : ''}feitas: ${n}`);
}
// teste: envia ao Instagram o próximo reel especial pelo caminho verdadeiro, mas NUNCA publica
if (KIND === 'testereel') { const reels = k => [].concat((ESPECIAIS[k] && ESPECIAIS[k].foto) || []).filter(f => f.reel), dias = Object.keys(ESPECIAIS).sort().filter(d => d >= hojeYMD() && reels(d).length); if (!dias.length) console.log('🔬 Não há nenhum reel especial marcado.'); await mkdir(out, { recursive: true });
  for (const k of dias) for (const F of reels(k)) try { const buf = await readFile(path.join(root, F.reel)); console.log(`🔬 Reel de ${k} · ${path.basename(F.reel)}: ${duraDe(buf).toFixed(1)} s, ${(buf.length / 1e6).toFixed(1)} MB${F.espera ? ' (em espera)' : ''}`); console.log('🔬', await publishInstagram(buf, F.texto || F.prefixo, F.url || '', true)); } catch (e) { console.log('🔬 ❌', safe(e.message).slice(0, 300)); process.exitCode = 1; } console.log('🔬 Fim do teste: nada foi publicado.'); process.exit(); }
if (KIND === 'respostas') { await respostas(); process.exit(falhou); }
// estatísticas (só leitura): Instagram e Facebook, por publicação e por formato; grava out/estatisticas.json
if (KIND === 'estatisticas') {
  const R = { quando: new Date().toISOString(), ig: {}, fb: {}, erros: [] }, tryG = async (k, f) => { try { return await f(); } catch (e) { R.erros.push(k + ': ' + safe(e.message).slice(0, 160)); return null; } };
  { try { const pg = await graph(`/${PAGE_ID}`, { fields: 'access_token' }, 'GET'); if (pg.access_token) { PTOKEN = pg.access_token; if (process.env.GITHUB_ACTIONS) console.log('::add-mask::' + PTOKEN); } } catch (e) { }
    const V = await tryG('fb reels estado', () => graph(`/${PAGE_ID}/video_reels`, { fields: 'id,created_time,status,published,permalink_url,description', limit: '6' }, 'GET', PTOKEN));
    (V && V.data || []).forEach(v => console.log('🎞️ FB reel', v.created_time, 'publicado=' + v.published, JSON.stringify(v.status || {}).slice(0, 220), (v.description || '').split('\n')[0].slice(0, 50)));
    const F = await tryG('fb feed', () => graph(`/${PAGE_ID}/feed`, { fields: 'id,created_time,message,is_published', limit: '6' }, 'GET', PTOKEN));
    (F && F.data || []).forEach(v => console.log('📰 FB feed', v.created_time, (v.message || '').split('\n')[0].slice(0, 50))); }
  if (IG_ID) {
    R.ig.conta = await tryG('ig conta', () => graph(`/${IG_ID}`, { fields: 'username,followers_count,follows_count,media_count' }, 'GET'));
    const M = await tryG('ig media', () => graph(`/${IG_ID}/media`, { fields: 'id,caption,timestamp,media_type,media_product_type,like_count,comments_count', limit: '60' }, 'GET'));
    R.ig.posts = [];
    for (const m of (M && M.data) || []) { const v = {}; const reel = m.media_product_type === 'REELS';
      for (const met of (reel ? ['reach', 'views', 'saved', 'shares', 'ig_reels_avg_watch_time', 'ig_reels_video_view_total_time'] : ['reach', 'views', 'saved', 'shares'])) {
        const ins = await tryG('ig ins ' + met, () => graph(`/${m.id}/insights`, { metric: met }, 'GET')); if (ins && ins.data && ins.data[0]) { const d = ins.data[0]; v[met] = (d.values && d.values[0] ? d.values[0].value : d.total_value && d.total_value.value) || 0; } }
      R.ig.posts.push({ ts: m.timestamp, fmt: FMT_OF(m.caption)[0] || '?', tipo: m.media_product_type, likes: m.like_count || 0, coment: m.comments_count || 0, ...v, cap: (m.caption || '').split('\n')[0].slice(0, 70) }); }
    const now = Math.floor(Date.now() / 1000);
    for (const met of ['reach', 'follower_count', 'profile_views', 'accounts_engaged', 'total_interactions'])
      R.ig['dia_' + met] = await tryG('ig conta ' + met, () => graph(`/${IG_ID}/insights`, { metric: met, period: 'day', since: String(now - 28 * 86400), until: String(now), ...(met === 'reach' || met === 'follower_count' ? {} : { metric_type: 'total_value' }) }, 'GET'));
  }
  try { const pg = await graph(`/${PAGE_ID}`, { fields: 'access_token' }, 'GET'); if (pg.access_token) { PTOKEN = pg.access_token; if (process.env.GITHUB_ACTIONS) console.log('::add-mask::' + PTOKEN); } } catch (e) { R.erros.push('fb token'); }
  R.fb.pagina = await tryG('fb pagina', () => graph(`/${PAGE_ID}`, { fields: 'name,followers_count,fan_count' }, 'GET', PTOKEN));
  const posts = await fbPosts(40); R.fb.posts = [];
  for (const p of posts) { const d = await tryG('fb post', () => graph(`/${p.id}`, { fields: 'reactions.summary(true).limit(0),comments.summary(true).limit(0),shares' }, 'GET', PTOKEN));
    const iv = {}; for (const met of ['post_total_media_view_unique', 'post_media_view', 'post_impressions_unique', 'post_video_views']) { try { const vi = await graph(`/${p.id}/insights`, { metric: met }, 'GET', PTOKEN); ((vi && vi.data) || []).forEach(x => iv[x.name] = x.values && x.values[0] ? x.values[0].value : 0); } catch (e) { } }
    R.fb.posts.push({ ts: p.created_time, fmt: FMT_OF(p.message)[0] || '?', reac: d && d.reactions ? d.reactions.summary.total_count : 0, coment: d && d.comments ? d.comments.summary.total_count : 0, partilhas: d && d.shares ? d.shares.count : 0, alcance: iv.post_total_media_view_unique || iv.post_impressions_unique || 0, vistas: iv.post_media_view || iv.post_video_views || 0, cap: (p.message || '').split('\n')[0].slice(0, 70) }); }
  for (const met of ['page_impressions_unique', 'page_post_engagements', 'page_video_views', 'page_daily_follows_unique', 'page_views_total'])
    R.fb['dia_' + met] = await tryG('fb ' + met, () => graph(`/${PAGE_ID}/insights`, { metric: met, period: 'day', date_preset: 'last_28d' }, 'GET', PTOKEN));
  await mkdir(out, { recursive: true }); await writeFile(path.join(out, 'estatisticas.json'), JSON.stringify(R, null, 1));
  const c = R.ig.conta || {}, f = R.fb.pagina || {}; console.log(`📊 Instagram @${c.username || '?'}: ${c.followers_count ?? '?'} seguidores, ${c.media_count ?? '?'} publicações · Facebook: ${f.followers_count ?? '?'} seguidores`);
  console.log(`📊 Publicações lidas: IG ${R.ig.posts ? R.ig.posts.length : 0}, FB ${R.fb.posts.length} · erros: ${R.erros.length}`); R.erros.slice(0, 12).forEach(e => console.log('   ℹ️ ' + e));
  console.log('📊 IG por publicação (data · formato · alcance · vistas · gostos · coment · guard · partilhas · seg. vistos):');
  (R.ig.posts || []).forEach(x => console.log(`   ${x.ts.slice(5, 16)} ${String(x.fmt).padEnd(9)} alc ${x.reach ?? '-'} · vis ${x.views ?? '-'} · ♥ ${x.likes} · 💬 ${x.coment} · 🔖 ${x.saved ?? '-'} · ↗ ${x.shares ?? '-'} · ⏱ ${x.ig_reels_avg_watch_time != null ? (x.ig_reels_avg_watch_time / 1000).toFixed(1) + 's' : '-'}`));
  console.log('📊 FB por publicação (data · formato · alcance · vistas · reações · coment · partilhas):');
  R.fb.posts.forEach(x => console.log(`   ${x.ts.slice(5, 16)} ${String(x.fmt).padEnd(9)} alc ${x.alcance} · vis ${x.vistas} · 👍 ${x.reac} · 💬 ${x.coment} · ↗ ${x.partilhas}`));
  for (const k of Object.keys(R.ig).concat(Object.keys(R.fb).map(k => 'fb.' + k))) { const v = k.startsWith('fb.') ? R.fb[k.slice(3)] : R.ig[k]; if (!/dia_/.test(k) || !v || !v.data) continue; const d = v.data[0] || {}; const vals = (d.values || []).map(x => x.value); const tot = d.total_value ? d.total_value.value : vals.reduce((a, b) => a + (+b || 0), 0); console.log(`📊 ${k}: total 28 dias = ${tot}${vals.length ? ' · por dia: ' + vals.slice(-14).join(',') : ''}`); }
  process.exit(0);
}

const v = await make();
await mkdir(out, { recursive: true });
const raw = path.join(out, `${v.name}-sem-som.${v.ext}`), file = path.join(out, `${v.name}.${v.ext}`);
await writeFile(raw, Buffer.from(v.b64, 'base64')); await writeFile(path.join(out, `${v.name}.txt`), v.cap); for (const [i, b] of (v.imgs || []).entries()) await writeFile(path.join(out, `${v.name}-cartao-${i + 1}.jpg`), Buffer.from(b, 'base64'));
// música das festas (Suno, original): Natal 18–26 dez e nos reels «natal»; Ano Novo 27 dez – 1 jan e nos reels «ano»
// fora das festas: a música da Céu de Hoje (Suno, afinada a 432 Hz), alternando por dia e começando num trecho diferente
const DIA = Math.floor(Date.parse(hojeYMD() + 'T12:00:00Z') / 864e5);
const musFesta = nm => { const md = hojeYMD().slice(5), f = /^natal/.test(nm) || (md >= '12-18' && md <= '12-26') ? 'natal' : /^ano-/.test(nm) || md >= '12-27' || md <= '01-01' ? 'ano-novo' : `ceu-${1 + DIA % 2}`; return fileURLToPath(new URL(`../musica/${f}.mp3`, import.meta.url)); };
const durOf = f => { try { return parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString()) || 0; } catch (e) { return 0; } };
const comMusica = (src, dst, nm) => { const m = musFesta(nm); if (!m) return false; try { const d = durOf(src), md = durOf(m); if (!d || !md) return false; const fo = Math.max(0, d - 2.5).toFixed(2), off = md > d + 15 && !/natal|ano-novo/.test(m) ? Math.round((DIA * 37.7) % (md - d - 8)) : 0;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-ss', String(off), '-i', m, '-i', m, '-filter_complex', `[1:a][2:a]acrossfade=d=3[mm];[mm]atrim=0:${d.toFixed(2)},afade=t=in:d=0.6,afade=t=out:st=${fo}:d=2.5[a]`, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', dst]);
  console.log('🎵 Música: ' + path.basename(m) + (off ? ` (a partir de ${off} s)` : '')); return true; } catch (e) { console.log('ℹ️ Sem música própria (' + String(e.message).slice(0, 80) + ')'); return false; } };
try { // pista de áudio e «faststart»: o Instagram aceita melhor
  if (!comMusica(raw, file, v.name)) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-f', 'lavfi', '-i', musica(), '-filter:a', 'lowpass=f=2400,aecho=0.8:0.7:140|380:0.25|0.18,afade=t=in:d=1.2,volume=4.5', '-shortest', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', file]);
} catch (e) { console.log('ffmpeg não disponível: publico o vídeo sem pista de áudio'); await writeFile(file, await readFile(raw)); }
const buf = await readFile(file); await unlink(raw).catch(() => {});
/* var: o reel especial usa-a antes de o ficheiro chegar aqui */ var THUMB = null; try { const tf = path.join(out, `${v.name}-capa.jpg`); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '2.6', '-i', file, '-frames:v', '1', '-q:v', '3', tf]); THUMB = await readFile(tf); } catch (e) { } // capa do reel no Facebook (um fotograma já sem o gancho)
let storyBuf = null; if (v.story) { const sr = path.join(out, `${v.name}-story-sem-som.mp4`), sf = path.join(out, `${v.name}-story.mp4`); await writeFile(sr, Buffer.from(v.story, 'base64'));
  try { if (!comMusica(sr, sf, v.name)) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', sr, '-f', 'lavfi', '-i', musica(), '-filter:a', 'lowpass=f=2400,afade=t=in:d=1,volume=4.5', '-shortest', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', sf]); } catch (e) { await writeFile(sf, await readFile(sr)); }
  storyBuf = await readFile(sf); await unlink(sr).catch(() => {}); console.log(`📱 Story: ${path.basename(sf)} (${(storyBuf.length / 1e6).toFixed(1)} MB)`); }
console.log(`🎬 ${path.basename(file)} (${(buf.length / 1e6).toFixed(1)} MB)\n--- legenda ---\n${v.cap}\n---------------`);
if (v.ext !== 'mp4') throw new Error('o vídeo não saiu em MP4; não publico');
if (!DRY && (!/^\d{5,}$/.test(PAGE_ID) || (IG_ID && !/^\d{5,}$/.test(IG_ID)))) { console.error('❌ O segredo META_PAGE_ID (ou IG_USER_ID) não é um número. Confirma que o token está no META_PAGE_TOKEN e não no META_PAGE_ID.'); process.exit(1); }
// diagnóstico: manda o reel ao Instagram pelo caminho verdadeiro, SEM o publicar (o envio expira sozinho em 24 h)
if (process.env.TESTE_IG) { for (const porEnd of [false, true]) try { console.log('🔬', porEnd ? 'por endereço:' : 'envio direto:', await publishInstagram(buf, v.cap, '', true, porEnd)); } catch (e) { console.log('🔬 ❌', safe(e.message).slice(0, 300)); } console.log('🔬 Fim do teste: nada foi publicado.'); process.exit(0); }
if (DRY) { console.log('Modo de ensaio: não publiquei nada.'); process.exit(0); }
try { const pg = await graph(`/${PAGE_ID}`, { fields: 'access_token' }, 'GET'); if (pg.access_token) { PTOKEN = pg.access_token; if (process.env.GITHUB_ACTIONS) console.log('::add-mask::' + PTOKEN); console.log(pg.access_token === TOKEN ? '🔑 O segredo já tem o token da página.' : '🔑 Fui buscar o token da página a partir do teu token.'); } } catch (e) { console.log('🔑 Não consegui obter o token da página (' + safe(e.message).slice(0, 120) + '); uso o do segredo.'); }
let fail = 0; const ONDE = process.env.ONDE || 'ambos';
if (ONDE !== 'instagram') { try { console.log('✅ Facebook:', await publishFacebook(buf, v.cap, v.imgs)); } catch (e) { fail++; console.error('❌ Facebook:', safe(e.message)); } }
if (IG_ID && ONDE !== 'facebook') { try { console.log('✅ Instagram:', await publishInstagram(buf, v.cap)); } catch (e) { console.error('❌ Instagram:', safe(e.message)); try { guardaPendente(buf, v.cap); console.log('♻️ Instagram: o reel ficou guardado e sai sozinho na próxima ronda.'); } catch (x) { fail++; console.error('❌ Não deu para guardar o reel:', safe(x.message).slice(0, 160)); } } }
if (storyBuf && !fail) {
  if (ONDE !== 'instagram') { try { console.log('📱 Story no Facebook:', await storyFacebook(storyBuf)); } catch (e) { console.log('ℹ️ Story no Facebook falhou (' + safe(e.message).slice(0, 160) + ')'); } }
  if (IG_ID && ONDE !== 'facebook') { try { console.log('📱 Story no Instagram:', await storyInstagram(storyBuf)); } catch (e) { console.log('ℹ️ Story no Instagram falhou (' + safe(e.message).slice(0, 160) + ')'); } }
}
process.exit(fail ? 1 : 0);
