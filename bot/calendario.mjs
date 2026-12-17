// Céu de Hoje — gera os calendários para subscrever (Google Calendar, iPhone, Outlook)
// Uso: node bot/calendario.mjs  → escreve cal/ceu.ics e cal/<signo>.ics (12)
// Usa o mesmo motor astronómico da app (src/astro.js). Voltar a correr antes de 2029.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = vm.createContext({ Math, Date });
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/astro.js'), 'utf8'), ctx, { filename: 'astro.js' });
const A = vm.runInContext('({ eventsBetween, moonLon, sunLon, lonOf, angDiff, bisect, msFromJd, jdFromMs })', ctx);

const DE = '2026-12-01', ATE = '2028-12-31';
const SIG = ['Carneiro', 'Touro', 'Gémeos', 'Caranguejo', 'Leão', 'Virgem', 'Balança', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'];
const GLY = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
const SLUG = ['carneiro', 'touro', 'gemeos', 'caranguejo', 'leao', 'virgem', 'balanca', 'escorpiao', 'sagitario', 'capricornio', 'aquario', 'peixes'];
const NOVA = ['coragem para começar', 'paciência e prazer', 'conversas e ideias novas', 'casa e família', 'brilho e criatividade', 'organização e saúde', 'equilíbrio e relações', 'transformação profunda', 'aventura e fé', 'metas sérias', 'liberdade e amizades', 'sonhos e intuição'];
const CHEIA = ['impulsos e decisões rápidas', 'dinheiro e conforto', 'notícias e conversas', 'emoções à flor da pele', 'orgulho e paixão', 'detalhes e rotinas', 'acordos e afetos', 'segredos que vêm à tona', 'verdades e viagens', 'carreira e responsabilidade', 'surpresas e mudanças', 'sensibilidade e perdão'];
const RX = { mercury: ['☿', 'Mercúrio', 'Revê mensagens, contratos e planos de viagem. Bom para voltar a contactar alguém do passado.'], venus: ['♀', 'Vénus', 'Afetos e gastos em revisão: ex que reaparecem, compras a pensar duas vezes.'], mars: ['♂', 'Marte', 'Energia mais lenta: termina o que começaste antes de arrancar com coisas novas.'] };
const URL = 'https://ceudehoje.com';
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

// data e hora em Lisboa
const LX = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const lx = jd => { const o = Object.fromEntries(LX.formatToParts(new Date(A.msFromJd(jd))).map(p => [p.type, p.value])); return { d: `${o.year}${o.month}${o.day}`, hm: `${o.hour}:${o.minute}`, day: +o.day, mon: +o.month }; };
const next = d => { const t = new Date(Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6, 8) + 1)); return t.toISOString().slice(0, 10).replace(/-/g, ''); };
const nice = d => `${+d.slice(6, 8)} ${MES[+d.slice(4, 6) - 1]}`;

// instante exato de mudança de signo e de estação (o motor dá o dia; aqui afina-se a hora)
const signAt = (p, jd) => Math.floor(A.lonOf(p, jd) / 30);
const exactIngress = (p, jd) => A.bisect(x => signAt(p, x) === signAt(p, jd) ? 1 : -1, jd - 1, jd);
const speed = (p, jd) => A.angDiff(A.lonOf(p, jd + 0.05), A.lonOf(p, jd - 0.05));
const exactStation = (p, jd) => A.bisect(x => (speed(p, x) < 0) === (speed(p, jd) < 0) ? 1 : -1, jd - 1, jd);

const evs = A.eventsBetween(DE, ATE, false, true);
const luas = evs.filter(e => e.type === 'lua' && (e.kind === 'nova' || e.kind === 'cheia'));
const sunIn = evs.filter(e => e.type === 'ingresso' && e.p === 'sun').map(e => ({ ...e, jd: exactIngress('sun', e.jd) }));
const stations = evs.filter(e => e.type === 'estacao' && RX[e.p]).map(e => ({ ...e, jd: exactStation(e.p, e.jd) }));
const rxSpans = [];
for (const p of Object.keys(RX)) { const st = stations.filter(e => e.p === p); st.forEach((e, i) => { if (e.rx) { const end = st.slice(i + 1).find(x => !x.rx); if (end) rxSpans.push({ p, a: e.jd, b: end.jd }); } }); }
// Lua em cada signo (para os calendários de signo)
const moonIn = []; { const j0 = A.jdFromMs(Date.parse(DE + 'T00:00Z')), j1 = A.jdFromMs(Date.parse(ATE + 'T23:59Z')); let prev = Math.floor(A.moonLon(j0) / 30), start = j0;
  for (let j = j0 + 0.05; j <= j1; j += 0.05) { const s = Math.floor(A.moonLon(j) / 30); if (s !== prev) { const t = A.bisect(x => Math.floor(A.moonLon(x) / 30) === prev ? 1 : -1, j - 0.05, j); moonIn.push({ sign: prev, a: start, b: t }); prev = s; start = t; } } }

// ---- escrita ICS ----
const esc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const fold = l => { const b = Buffer.from(l, 'utf8'); if (b.length <= 74) return l; const out = []; let cur = '', n = 0; for (const ch of l) { const k = Buffer.byteLength(ch); if (n + k > (out.length ? 73 : 74)) { out.push(cur); cur = ''; n = 0; } cur += ch; n += k; } out.push(cur); return out.join('\r\n '); };
const STAMP = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
function cal(name, events) {
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ceu de Hoje//Calendario do ceu//PT', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${esc(name)}`, 'X-WR-CALDESC:Luas\\, retrógrados e épocas dos signos. Para entretenimento. ceudehoje.com', 'X-WR-TIMEZONE:Europe/Lisbon', 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D'];
  events.sort((x, y) => x.d0.localeCompare(y.d0)).forEach(e => L.push('BEGIN:VEVENT', `UID:${e.uid}@ceudehoje.com`, `DTSTAMP:${STAMP}`, `DTSTART;VALUE=DATE:${e.d0}`, `DTEND;VALUE=DATE:${e.d1}`, `SUMMARY:${esc(e.t)}`, `DESCRIPTION:${esc(e.desc + '\n\n✨ ' + URL)}`, `URL:${URL}`, 'TRANSP:TRANSPARENT', 'END:VEVENT'));
  L.push('END:VCALENDAR'); return L.map(fold).join('\r\n') + '\r\n';
}
function build(s) { // s = índice do signo, ou null para o geral
  const out = [];
  for (const e of luas) { const t = lx(e.jd), mine = s !== null && e.sign === s, nova = e.kind === 'nova';
    const ecl = e.eclipse ? (e.eclipse === 'solar' ? 'Eclipse solar · ' : 'Eclipse lunar · ') : '';
    out.push({ uid: `lua-${e.kind}-${t.d}`, d0: t.d, d1: next(t.d), t: `${nova ? '🌑' : '🌕'} ${ecl}Lua ${nova ? 'nova' : 'cheia'} em ${SIG[e.sign]}${mine ? ' · no teu signo ✨' : ''} (${t.hm})`,
      desc: nova ? `Lua nova em ${SIG[e.sign]} às ${t.hm}: bom momento para começar e pedir. Energia de ${NOVA[e.sign]}.${mine ? ` É no teu signo: um novo ciclo começa para ti.` : ''}` : `Lua cheia em ${SIG[e.sign]} às ${t.hm}: algo chega ao auge. Atenção a ${CHEIA[e.sign]}.${mine ? ` É no teu signo: emoções intensas e conclusões.` : ''}` }); }
  for (const e of sunIn) { const t = lx(e.jd), mine = s !== null && e.sign === s;
    out.push({ uid: `sol-${t.d}`, d0: t.d, d1: next(t.d), t: mine ? `🎂 Começa a tua época, ${SIG[e.sign]}! ${GLY[e.sign]}` : `☀️ Começa a época de ${SIG[e.sign]} ${GLY[e.sign]}`,
      desc: mine ? `O Sol entra no teu signo às ${t.hm}. Feliz época de ${SIG[e.sign]}! São as tuas semanas de mais brilho e energia.` : `O Sol entra em ${SIG[e.sign]} às ${t.hm}. Parabéns a todos os ${SIG[e.sign]}!` }); }
  for (const r of rxSpans) { const a = lx(r.a), b = lx(r.b), [g, n, txt] = RX[r.p];
    out.push({ uid: `rx-${r.p}-${a.d}`, d0: a.d, d1: next(b.d), t: `${g} ${n} retrógrado (até ${nice(b.d)})`, desc: `${n} retrógrado de ${nice(a.d)} a ${nice(b.d)}. ${txt}` }); }
  if (s !== null) for (const m of moonIn.filter(x => x.sign === s)) { const a = lx(m.a), b = lx(m.b);
    out.push({ uid: `luasig-${SLUG[s]}-${a.d}`, d0: a.d, d1: next(b.d), t: `🌙 Lua em ${SIG[s]}: dias com mais energia para ti`, desc: `A Lua passa pelo teu signo (desde ${nice(a.d)} às ${a.hm} até ${nice(b.d)} às ${b.hm}). Mais intuição, vontade e brilho pessoal.` }); }
  return out;
}
fs.mkdirSync(path.join(ROOT, 'cal'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'cal/ceu.ics'), cal('Céu de Hoje', build(null)));
SIG.forEach((n, s) => fs.writeFileSync(path.join(ROOT, `cal/${SLUG[s]}.ics`), cal(`Céu de Hoje · ${n}`, build(s))));
console.log(`ok · ${luas.length} luas · ${sunIn.length} épocas · ${rxSpans.length} retrógrados · ${moonIn.length} passagens da Lua`);
