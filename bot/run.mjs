// Robô de publicações do Céu de Hoje
// Gera o reel do dia com o próprio código da app (index.html) e publica-o como Reel
// na Página do Facebook e no Instagram, pela API oficial da Meta.
// Uso: node bot/run.mjs top|plano      (top = Top do dia; plano = publicação do plano da semana)
// Segredos (GitHub → Settings → Secrets → Actions): META_PAGE_ID, META_PAGE_TOKEN, IG_USER_ID
// Sem segredos, ou com DRY_RUN=1, só gera o vídeo e a legenda (pasta out/) e não publica nada.
import { chromium } from 'playwright';
import { readFile, writeFile, mkdir, unlink } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const KIND = process.argv[2] === 'plano' ? 'plano' : 'top';
const API = 'https://graph.facebook.com/v25.0';
const { META_PAGE_ID: PAGE_ID, META_PAGE_TOKEN: TOKEN, IG_USER_ID: IG_ID } = process.env;
const DRY = process.env.DRY_RUN === '1' || !PAGE_ID || !TOKEN;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function make() {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    const ctx = await browser.newContext({ timezoneId: 'Europe/Lisbon', locale: 'pt-PT', viewport: { width: 412, height: 900 } });
    const page = await ctx.newPage();
    page.on('pageerror', e => console.log('erro na página:', e.message));
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?bot=1');
    await page.waitForFunction(() => typeof botMake === 'function', null, { timeout: 60000 });
    await page.waitForTimeout(2500);
    return await page.evaluate(k => botMake(k), KIND);
  } finally { await browser.close(); }
}

async function graph(p, params, method = 'POST') {
  const u = new URL(API + p); const body = new URLSearchParams({ ...params, access_token: TOKEN });
  const r = await fetch(method === 'GET' ? u + '?' + body : u, method === 'GET' ? {} : { method, body });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(`${p}: ${JSON.stringify(j.error || j)}`);
  return j;
}
async function rupload(url, buf, extra = {}) {
  const r = await fetch(url, { method: 'POST', headers: { Authorization: 'OAuth ' + TOKEN, offset: '0', file_size: String(buf.length), ...extra }, body: buf });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error || j.success === false) throw new Error(`upload: ${JSON.stringify(j.error || j)}`);
  return j;
}

async function publishFacebook(buf, cap) {
  const s = await graph(`/${PAGE_ID}/video_reels`, { upload_phase: 'start' });
  await rupload(s.upload_url || `https://rupload.facebook.com/video-upload/v25.0/${s.video_id}`, buf);
  await graph(`/${PAGE_ID}/video_reels`, { upload_phase: 'finish', video_id: s.video_id, video_state: 'PUBLISHED', description: cap });
  return s.video_id;
}
async function publishInstagram(buf, cap) {
  const c = await graph(`/${IG_ID}/media`, { media_type: 'REELS', upload_type: 'resumable', caption: cap, share_to_feed: 'true' });
  await rupload(c.uri || `https://rupload.facebook.com/ig-api-upload/v25.0/${c.id}`, buf);
  for (let i = 0; i < 40; i++) { // o Instagram processa o vídeo antes de deixar publicar
    await sleep(15000); const st = await graph(`/${c.id}`, { fields: 'status_code' }, 'GET');
    if (st.status_code === 'FINISHED') break;
    if (st.status_code === 'ERROR' || st.status_code === 'EXPIRED') throw new Error('Instagram recusou o vídeo: ' + st.status_code);
    if (i === 39) throw new Error('Instagram demorou demasiado a processar o vídeo');
  }
  const p = await graph(`/${IG_ID}/media_publish`, { creation_id: c.id });
  return p.id;
}

const v = await make();
await mkdir(out, { recursive: true });
const raw = path.join(out, `${v.name}-sem-som.${v.ext}`), file = path.join(out, `${v.name}.${v.ext}`);
await writeFile(raw, Buffer.from(v.b64, 'base64')); await writeFile(path.join(out, `${v.name}.txt`), v.cap);
try { // pista de áudio silenciosa e «faststart»: o Instagram aceita melhor
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-shortest', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', file]);
} catch (e) { console.log('ffmpeg não disponível: publico o vídeo sem pista de áudio'); await writeFile(file, await readFile(raw)); }
const buf = await readFile(file); await unlink(raw).catch(() => {});
console.log(`🎬 ${path.basename(file)} (${(buf.length / 1e6).toFixed(1)} MB)\n--- legenda ---\n${v.cap}\n---------------`);
if (v.ext !== 'mp4') throw new Error('o vídeo não saiu em MP4; não publico');
if (DRY) { console.log('Modo de ensaio: não publiquei nada.'); process.exit(0); }
let fail = 0;
try { console.log('✅ Facebook:', await publishFacebook(buf, v.cap)); } catch (e) { fail++; console.error('❌ Facebook:', e.message); }
if (IG_ID) { try { console.log('✅ Instagram:', await publishInstagram(buf, v.cap)); } catch (e) { fail++; console.error('❌ Instagram:', e.message); } }
process.exit(fail ? 1 : 0);
