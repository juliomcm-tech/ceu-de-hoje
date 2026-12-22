// Gera as imagens «Prepara-te para o ano» (social/cores-AAAA/). Uso: node bot/cores-ano.mjs 2026-12-28
import { chromium } from 'playwright'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), dia = process.argv[2] || '2026-12-28', ano = +dia.slice(0, 4) + (dia.slice(5, 7) === '12' ? 1 : 0), dir = path.join(root, `social/cores-${ano}`); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ['--allow-file-access-from-files'] }), p = await (await b.newContext({ timezoneId: 'Europe/Lisbon' })).newPage(); await p.clock.setFixedTime(new Date(dia + 'T12:00Z'));
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?bot=1'); await p.waitForFunction(() => typeof fesPostImgs === 'function');
for (const [n, d] of await p.evaluate(async () => (await fesPostImgs()).map(([n, c]) => [n, c.toDataURL('image/jpeg', .93).split(',')[1]]))) fs.writeFileSync(path.join(dir, n + '.jpg'), Buffer.from(d, 'base64'));
console.log('ok', fs.readdirSync(dir).length); await b.close();
