// ===== Reel «O céu de amanhã»: o céu real por cima de Lisboa, do amanhecer à meia-noite, com os momentos do dia em linguagem simples =====
const AM_LAT = 38.72, AM_LON = -9.14, AM_TZ = 'Europe/Lisbon', AM_HOR = 1460, AM_W = 1080, AM_H = 1920;
const AM_LUA = ['dia de coragem e decisões rápidas', 'dia para mimos, boa comida e calma', 'dia de conversas, mensagens e novidades', 'dia de casa, família e emoções', 'dia de brilho, criatividade e diversão', 'dia de arrumar, organizar e cuidar de ti', 'dia de harmonia, beleza e acordos', 'dia intenso, de verdades e paixão', 'dia de otimismo e vontade de sair', 'dia de foco, trabalho e metas', 'dia de amigos, ideias e liberdade', 'dia sensível, de intuição e sonhos'];
const AM_ASP = { // [harmonioso, tenso, conjunção]
  sun: ['confiança em alta: bom para te mostrares', 'vontade e emoção em choque: respira fundo', 'recomeço emocional'],
  mercury: ['boa hora para conversas e mensagens', 'atenção a mal-entendidos: relê antes de enviar', 'cabeça cheia de ideias: escreve-as'],
  venus: ['momento doce para o amor e para mimos', 'carências à flor da pele: sê gentil contigo', 'romance no ar 💕'],
  mars: ['energia extra para despachar tarefas', 'pavio curto: evita discussões', 'coragem a dobrar: avança'],
  jupiter: ['sorte e otimismo no ar 🍀', 'cuidado com exageros (e com compras)', 'generosidade e boas notícias'],
  saturn: ['foco e paciência a teu favor', 'dia mais pesado: um passo de cada vez', 'hora de levar algo a sério'] };
const AM_PN = { sun: 'o Sol', mercury: 'Mercúrio', venus: 'Vénus', mars: 'Marte', jupiter: 'Júpiter', saturn: 'Saturno' };
const AM_PN2 = { mercury: 'Mercúrio', venus: 'Vénus', mars: 'Marte', jupiter: 'Júpiter', saturn: 'Saturno' };

// ---- posição no céu (altura e azimute) a partir da longitude eclíptica ----
function amAltAz(lon, jd) {
  const e = 23.4393 * D2R, l = lon * D2R, ra = Math.atan2(Math.sin(l) * Math.cos(e), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l));
  return amAltAzEq(ra, dec, jd);
}
function amAltAzEq(ra, dec, jd) {
  const lst = (280.46061837 + 360.98564736629 * (jd - 2451545) + AM_LON) * D2R, H = lst - ra, f = AM_LAT * D2R;
  const alt = Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(-Math.sin(H) * Math.cos(dec), Math.cos(f) * Math.sin(dec) - Math.sin(f) * Math.cos(dec) * Math.cos(H));
  return { alt: alt / D2R, az: norm(az / D2R) };
}
const amXY = (alt, az) => ({ x: (az - 45) / 270 * AM_W, y: AM_HOR - alt / 70 * 1120 });
const amSun = ms => amAltAz(sunLon(jdFromMs(ms)), jdFromMs(ms));
const amMoon = ms => amAltAz(moonLon(jdFromMs(ms)), jdFromMs(ms));

// ---- momentos do dia ----
function amCross(f, a, b, step = 6e5) { const out = []; let pa = f(a); for (let t = a + step; t <= b; t += step) { const pb = f(t); if ((pa < 0) !== (pb < 0)) { let lo = t - step, hi = t; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if ((f(m) < 0) === (f(lo) < 0)) lo = m; else hi = m; } out.push({ t: (lo + hi) / 2, up: pb > 0 }); } pa = pb; } return out; }
function amMoments(ds) {
  const [y, m, d] = dParts(ds), t0 = localToUtcMs(y, m, d, 6, 0, AM_TZ), t1 = t0 + 18 * 36e5, jd = ms => jdFromMs(ms), out = [];
  const sun = amCross(ms => amSun(ms).alt + 0.833, t0, t1), rise = sun.find(e => e.up), set = sun.find(e => !e.up);
  const mPh = ms => norm(moonLon(jd(ms)) - sunLon(jd(ms))), phNm = ms => moonPhaseName(mPh(ms)), ill = ms => Math.round((1 - Math.cos(mPh(ms) * D2R)) / 2 * 100);
  const msign = ms => Math.floor(moonLon(jd(ms)) / 30), sgn0 = msign(t0);
  if (rise) out.push({ t: rise.t, pr: 9, ico: '🌅', title: 'O Sol nasce', sub: `Com a Lua em ${SIGN_IN[sgn0]}: ${AM_LUA[sgn0]}.` });
  if (set) out.push({ t: set.t, pr: 9, ico: '🌇', title: 'O Sol põe-se', sub: `Esta noite: ${phNm(set.t).toLowerCase()}, ${ill(set.t)}% iluminada.` });
  // grandes acontecimentos do dia (lua cheia/nova, retrógrados, mudanças de signo)
  const exact = e => e.type === 'ingresso' ? bisect(x => Math.floor(lonOf(e.p, x) / 30) === Math.floor(lonOf(e.p, e.jd) / 30) ? -1 : 1, e.jd - 1, e.jd) : e.type === 'estacao' ? bisect(x => (angDiff(lonOf(e.p, x + .05), lonOf(e.p, x - .05)) < 0) === e.rx ? 1 : -1, e.jd - 1, e.jd) : e.jd;
  for (const e of eventsBetween(ds, dayStr(noonJd(ds) + 1), false, true)) { const t = msFromJd(exact(e)); if (t < t0 || t > t1) continue;
    if (e.type === 'lua' && (e.kind === 'cheia' || e.kind === 'nova')) out.push({ t, pr: 10, ico: e.kind === 'cheia' ? '🌕' : '🌑', title: `${e.eclipse ? 'Eclipse e ' : ''}Lua ${e.kind} em ${SIGN_IN[e.sign]}`, sub: e.kind === 'cheia' ? 'Algo chega ao auge: emoções fortes e conclusões.' : 'Um ciclo novo começa: pede um desejo ✨' });
    else if (e.type === 'estacao' && AM_PN2[e.p]) out.push({ t, pr: 10, ico: '🔄', title: `${AM_PN2[e.p]} ${e.rx ? 'fica retrógrado' : 'volta a andar para a frente'}`, sub: e.rx ? 'Tempo de rever, não de começar.' : 'O que estava parado volta a andar.' });
    else if (e.type === 'ingresso' && e.p === 'sun') out.push({ t, pr: 10, ico: '☀️', title: `Começa a época de ${SIGN_IN[e.sign]}`, sub: ({ 0: 'Equinócio da primavera. ', 3: 'Solstício de verão: o dia mais longo. ', 6: 'Equinócio de outono. ', 9: 'Solstício de inverno: a noite mais longa. ' }[e.sign] || '') + `Parabéns a todos os ${SIGN_IN[e.sign]}! 🎂` }); }
  for (const c of amCross(ms => { const s = msign(ms); return s === sgn0 ? 1 : -1; }, t0, t1, 9e5).slice(0, 1)) { const s = msign(c.t + 6e4); out.push({ t: c.t, pr: 7, ico: '🌙', title: `A Lua entra em ${SIGN_IN[s]}`, sub: AM_LUA[s][0].toUpperCase() + AM_LUA[s].slice(1) + '.' }); }
  for (const p of Object.keys(AM_ASP)) for (const A of [0, 60, -60, 90, -90, 120, -120, 180]) {
    if (p === 'sun' && (A === 0 || A === 180)) continue; // lua nova/cheia já entram acima
    for (const c of amCross(ms => angDiff(angDiff(moonLon(jd(ms)), lonOf(p, jd(ms))), A), t0, t1, 9e5)) { if (Math.abs(angDiff(angDiff(moonLon(jd(c.t)), lonOf(p, jd(c.t))), A)) > 2) continue;
      const k = A === 0 ? 2 : Math.abs(A) === 60 || Math.abs(A) === 120 ? 0 : 1, verb = k === 2 ? 'encontra' : k === 0 ? 'sorri a' : 'desafia';
      out.push({ t: c.t, pr: (p === 'venus' || p === 'jupiter' ? 6 : 5) - (k === 1 ? 0.5 : 0), ico: k === 1 ? '⚡' : k === 2 ? '💫' : '✨', title: `A Lua ${verb} ${AM_PN[p].replace(/^o /, '')}`.replace('sorri a Sol', 'sorri ao Sol').replace('desafia Sol', 'desafia o Sol'), sub: AM_ASP[p][k][0].toUpperCase() + AM_ASP[p][k].slice(1) + '.' }); } }
  for (const c of amCross(ms => amMoon(ms).alt - 0.1, t0, t1).filter(c => c.up).slice(0, 1)) out.push({ t: c.t, pr: 4, ico: '🌙', title: 'A Lua nasce', sub: `${phNm(c.t)}, ${ill(c.t)}% iluminada.` });
  // escolher no máximo 5 momentos, sem dois a menos de 50 minutos
  const pick = []; for (const e of out.sort((a, b) => b.pr - a.pr)) { if (pick.length >= 5) break; if (pick.some(p => Math.abs(p.t - e.t) < 50 * 6e4)) continue; pick.push(e); }
  return { t0, t1, ds, stops: pick.sort((a, b) => a.t - b.t).map(e => ({ ...e, hm: fmtHM(e.t, AM_TZ) })) };
}

// ---- cores do céu pela altura do Sol ----
const AM_SKY = [[-18, '#03041a', '#0a0d2c', '#101436'], [-10, '#070b2e', '#1a1a4a', '#2c2456'], [-4, '#141f55', '#4b3a78', '#d9767a'], [0, '#23407e', '#8a6aa0', '#f2a272'], [6, '#2f63a8', '#7fa6d6', '#f6c79a'], [18, '#2a6fc4', '#6fa8e0', '#bfe0f7'], [90, '#2265b8', '#5e9cdb', '#b3d8f4']];
const amHex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function amSkyCols(alt) { let i = 0; while (i < AM_SKY.length - 2 && alt > AM_SKY[i + 1][0]) i++; const a = AM_SKY[i], b = AM_SKY[i + 1], f = Math.max(0, Math.min(1, (alt - a[0]) / (b[0] - a[0])));
  return [1, 2, 3].map(k => { const A = amHex(a[k]), B = amHex(b[k]); return `rgb(${A.map((v, j) => Math.round(v + (B[j] - v) * f)).join(',')})`; }); }

// ---- cidade (silhueta) e estrelas, desenhadas uma vez ----
function amCity() {
  const c = document.createElement('canvas'); c.width = AM_W; c.height = AM_H - AM_HOR + 120; const x = c.getContext('2d'), r = seeded('lisboa-ceu'), top = 120;
  const lights = document.createElement('canvas'); lights.width = c.width; lights.height = c.height; const L = lights.getContext('2d');
  // colinas ao fundo
  x.fillStyle = '#121735'; x.beginPath(); x.moveTo(0, top + 40); for (let i = 0; i <= 24; i++) x.lineTo(i * 45, top + 30 - Math.sin(i * .7) * 26 - r() * 14); x.lineTo(AM_W, c.height); x.lineTo(0, c.height); x.fill();
  // casas e prédios
  x.fillStyle = '#090c22'; let px = -10;
  while (px < AM_W) { const w = 34 + r() * 60, h = 30 + r() * (px > 380 && px < 560 ? 120 : 75), y = top + 60 - h; x.fillRect(px, y, w, c.height);
    if (r() < .5) { x.beginPath(); x.moveTo(px - 3, y); x.lineTo(px + w / 2, y - 16 - r() * 10); x.lineTo(px + w + 3, y); x.fill(); }
    for (let wy = y + 10; wy < top + 52; wy += 16) for (let wx = px + 6; wx < px + w - 8; wx += 13) if (r() < .32) { L.fillStyle = r() < .8 ? '#ffd88a' : '#ffefc7'; L.fillRect(wx, wy, 5, 7); }
    px += w + r() * 4; }
  // a torre da Sé e o castelo, para lembrar Lisboa
  x.fillRect(470, top - 110, 26, 170); x.fillRect(520, top - 110, 26, 170); x.fillRect(470, top - 40, 76, 100); x.beginPath(); x.moveTo(466, top - 110); x.lineTo(483, top - 134); x.lineTo(500, top - 110); x.moveTo(516, top - 110); x.lineTo(533, top - 134); x.lineTo(550, top - 110); x.fill();
  for (let k = 0; k < 5; k++) x.fillRect(150 + k * 22, top - 18 - (k % 2) * 10, 16, 80);
  // rio ao fundo
  const g = x.createLinearGradient(0, top + 70, 0, c.height); g.addColorStop(0, '#0b1030'); g.addColorStop(1, '#03040f'); x.fillStyle = g; x.fillRect(0, top + 60, AM_W, c.height);
  return { c, lights, top };
}
function amStars() { const r = seeded('estrelas'), s = []; for (let i = 0; i < 340; i++) s.push({ ra: r() * Math.PI * 2, dec: Math.asin(r() * 1.5 - .5), m: .35 + Math.pow(r(), 3) * .9, tw: r() * 6.28 }); return s; }

function amDrawMoon(ctx, x, y, R, ph, sunX) { // ph: alongamento 0-360 (0 = nova)
  const k = (1 - Math.cos(ph * D2R)) / 2, waxing = ph < 180, litRight = sunX > x ? true : sunX < x ? false : waxing;
  ctx.save(); const g = ctx.createRadialGradient(x, y, R * .6, x, y, R * 3.2); g.addColorStop(0, `rgba(240,236,214,${.22 * k + .05})`); g.addColorStop(1, 'rgba(240,236,214,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R * 3.2, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(40,46,80,.85)'; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
  ctx.fillStyle = '#f4efd8'; ctx.beginPath(); ctx.arc(x, y, R, -Math.PI / 2, Math.PI / 2, !litRight); ctx.closePath(); ctx.fill();
  ctx.fillStyle = k > .5 ? '#f4efd8' : 'rgb(40,46,80)'; ctx.beginPath(); ctx.ellipse(x, y, Math.max(.5, Math.abs(1 - 2 * k) * R), R - .3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

// ---- o reel ----
async function amanhaReel(ds) {
  await fontsReady(); ds = ds || dayStr(noonJd(todayStr()) + 1);
  const M = amMoments(ds), S = M.stops, city = amCity(), stars = amStars(), TRAV = 2.3, HOLD = 3.6, INTRO = 3.8, OUT = 6.2;
  // linha do tempo: a hora do céu avança devagar nas paragens e mais depressa entre elas
  const seg = []; let tt = 0, prev = M.t0;
  seg.push({ a: 0, b: INTRO, m0: M.t0, m1: M.t0 + 15 * 6e4, k: 'intro' }); tt = INTRO; prev = M.t0 + 15 * 6e4;
  S.forEach((s, i) => { seg.push({ a: tt, b: tt + TRAV, m0: prev, m1: s.t - 4 * 6e4, k: 'trav', ease: 1 }); tt += TRAV; seg.push({ a: tt, b: tt + HOLD, m0: s.t - 4 * 6e4, m1: s.t + 6 * 6e4, k: 'stop', i }); tt += HOLD; prev = s.t + 6 * 6e4; });
  seg.push({ a: tt, b: tt + TRAV, m0: prev, m1: M.t1 - 20 * 6e4, k: 'trav', ease: 1 }); tt += TRAV; seg.push({ a: tt, b: tt + OUT, m0: M.t1 - 20 * 6e4, m1: M.t1, k: 'out' }); tt += OUT;
  const DUR = tt, ez = v => v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
  const at = t => { const s = seg.find(z => t >= z.a && t < z.b) || seg[seg.length - 1], f = Math.max(0, Math.min(1, (t - s.a) / (s.b - s.a))); return { s, f, ms: s.m0 + (s.m1 - s.m0) * (s.ease ? ez(f) : f) }; };
  const dateTxt = niceDate(ds), PL = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'];
  const draw = (ctx, t) => {
    const { s, f, ms } = at(t), jd = jdFromMs(ms), sun = amSun(ms), mo = amMoon(ms), sp = amXY(sun.alt, sun.az), night = Math.max(0, Math.min(1, (-sun.alt - 1) / 11));
    // céu
    const [c0, c1, c2] = amSkyCols(sun.alt), g = ctx.createLinearGradient(0, 0, 0, AM_HOR + 40); g.addColorStop(0, c0); g.addColorStop(.62, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, AM_W, AM_HOR + 60);
    if (sun.alt > -14 && sun.alt < 12) { const gl = ctx.createRadialGradient(sp.x, AM_HOR, 20, sp.x, AM_HOR, 700); const a = Math.max(0, 1 - Math.abs(sun.alt + 1) / 13) * .55; gl.addColorStop(0, `rgba(255,170,110,${a})`); gl.addColorStop(1, 'rgba(255,140,90,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, AM_W, AM_HOR + 60); }
    // estrelas (rodam com o céu verdadeiro)
    if (night > .02) for (const st of stars) { const p = amAltAzEq(st.ra, st.dec, jd); if (p.alt < 1) continue; const q = amXY(p.alt, p.az); if (q.x < -5 || q.x > AM_W + 5 || q.y < 0) continue;
      ctx.globalAlpha = night * st.m * (.75 + .25 * Math.sin(t * 2.2 + st.tw)); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(q.x, q.y, st.m * 2.3, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    // planetas visíveis à noite
    if (night > .25) for (const p of PL) { const a = amAltAz(lonOf(p, jd), jd); if (a.alt < 3) continue; const q = amXY(a.alt, a.az); if (q.x < 20 || q.x > AM_W - 20) continue;
      const br = p === 'venus' || p === 'jupiter' ? 1 : .7; ctx.globalAlpha = Math.min(1, (night - .25) * 2); const gg = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, 26 * br); gg.addColorStop(0, 'rgba(255,240,200,.9)'); gg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(q.x, q.y, 26 * br, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff7df'; ctx.beginPath(); ctx.arc(q.x, q.y, 4.5 * br + 1.5, 0, 7); ctx.fill(); ctx.font = '600 25px Manrope'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,236,190,.85)'; ctx.fillText(AM_PN2[p], q.x, q.y - 22); ctx.globalAlpha = 1; }
    // Sol
    if (sun.alt > -3) { ctx.save(); const hz = Math.max(0, 1 - sun.alt / 14), core = `rgb(255,${Math.round(236 - 70 * hz)},${Math.round(170 - 110 * hz)})`; const gs = ctx.createRadialGradient(sp.x, sp.y, 10, sp.x, sp.y, 230); gs.addColorStop(0, 'rgba(255,230,160,.65)'); gs.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = gs; ctx.beginPath(); ctx.arc(sp.x, sp.y, 230, 0, 7); ctx.fill(); ctx.fillStyle = core; ctx.shadowColor = core; ctx.shadowBlur = 40; ctx.beginPath(); ctx.arc(sp.x, sp.y, 38, 0, 7); ctx.fill(); ctx.restore(); }
    // Lua
    if (mo.alt > -3) { const mp = amXY(mo.alt, mo.az); amDrawMoon(ctx, mp.x, mp.y, 34, norm(moonLon(jd) - sunLon(jd)), sp.x); }
    // cidade
    ctx.drawImage(city.c, 0, AM_HOR - city.top); ctx.globalAlpha = Math.min(1, night * 1.3 + .05); ctx.drawImage(city.lights, 0, AM_HOR - city.top); ctx.globalAlpha = 1;
    { const dl = Math.max(0, Math.min(1, (sun.alt + 4) / 10)); if (dl > 0) { const wg = ctx.createLinearGradient(0, AM_HOR + 60, 0, AM_H); wg.addColorStop(0, c2); wg.addColorStop(1, c1); ctx.globalAlpha = dl * .28; ctx.fillStyle = wg; ctx.fillRect(0, AM_HOR + 62, AM_W, AM_H - AM_HOR); ctx.globalAlpha = 1; } } // o rio ganha a cor do céu de dia
    // reflexo do Sol e da Lua no rio
    { const W0 = AM_HOR + 70, refl = (x0, col, a) => { if (a <= 0 || x0 < 0 || x0 > AM_W) return; for (let k = 0; k < 26; k++) { const yy = W0 + 10 + k * 17, w = (150 - k * 4) * (.55 + .45 * Math.sin(t * 2.4 + k * 1.7)); ctx.globalAlpha = Math.min(1, a * 1.6) * (1 - k / 28); ctx.fillStyle = col; ctx.fillRect(x0 - w / 2, yy, w, 3); } ctx.globalAlpha = 1; };
      if (sun.alt > -2) refl(sp.x, '#ffcf8a', .5 * Math.min(1, (sun.alt + 2) / 6));
      if (mo.alt > 0 && night > .2) refl(amXY(mo.alt, mo.az).x, '#f4efd8', .45 * night); }
    // estrela cadente, de vez em quando, à noite
    if (night > .8) { const k = Math.floor(t / 7), ph = t - k * 7, r = seeded('cad' + k); if (ph < .9 && r() < .7) { const x0 = 150 + r() * 700, y0 = 320 + r() * 380, L = 260 * ph; ctx.save(); ctx.globalAlpha = Math.sin(ph / .9 * Math.PI); const gr = ctx.createLinearGradient(x0, y0, x0 + L, y0 + L * .45); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,.95)'); ctx.strokeStyle = gr; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + L, y0 + L * .45); ctx.stroke(); ctx.restore(); } }
    // cabeçalho e relógio
    const hg = ctx.createLinearGradient(0, 0, 0, 300); hg.addColorStop(0, 'rgba(4,5,20,.62)'); hg.addColorStop(1, 'rgba(4,5,20,0)'); ctx.fillStyle = hg; ctx.fillRect(0, 0, AM_W, 300);
    ctx.textAlign = 'left'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 36px Cinzel'; ctx.fillText('O CÉU DE AMANHÃ', 60, 110); ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.font = '500 32px Manrope'; ctx.fillText(`${dateTxt} · Lisboa`, 60, 160);
    ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.font = '700 74px Manrope'; ctx.fillText(fmtHM(ms, AM_TZ), AM_W - 60, 140); ctx.textAlign = 'left';
    // abertura
    if (s.k === 'intro') { const a = Math.min(1, t / .6) * (t > INTRO - .7 ? Math.max(0, (INTRO - t) / .7) : 1); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(8,8,30,.72)'; rr(ctx, 90, 700, 900, 360, 46); ctx.fill(); ctx.strokeStyle = 'rgba(242,199,110,.8)'; ctx.lineWidth = 3; rr(ctx, 90, 700, 900, 360, 46); ctx.stroke();
      ctx.fillStyle = '#f2c76e'; ctx.font = '700 40px Cinzel'; ctx.fillText('O CÉU DE AMANHÃ', 540, 790); ctx.fillStyle = '#fff'; ctx.font = '800 62px Manrope'; ctx.fillText('Hora a hora,', 540, 885); ctx.fillText('por cima de Lisboa 🌙', 540, 960); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = '500 32px Manrope'; ctx.fillText(`${S.length} momentos para saberes`, 540, 1020); ctx.restore(); }
    // momento do dia
    if (s.k === 'stop') { const e = S[s.i], a = Math.min(1, f * HOLD / .45) * Math.min(1, (1 - f) * HOLD / .45), up = (1 - Math.min(1, f * HOLD / .45)) * 30;
      ctx.save(); ctx.globalAlpha = a; const y0 = 1540 + up; ctx.fillStyle = 'rgba(10,9,32,.82)'; rr(ctx, 60, y0, 960, 330, 40); ctx.fill(); ctx.strokeStyle = 'rgba(242,199,110,.7)'; ctx.lineWidth = 3; rr(ctx, 60, y0, 960, 330, 40); ctx.stroke();
      ctx.font = `60px ${EMOJI_F}`; ctx.textAlign = 'left'; ctx.fillText(e.ico, 100, y0 + 98); ctx.fillStyle = '#f2c76e'; ctx.font = '700 50px Cinzel'; ctx.fillText(e.hm, 190, y0 + 92);
      ctx.fillStyle = '#fff'; ctx.font = '800 50px Manrope'; wrap(ctx, e.title, 100, y0 + 170, 880, 58, 1); ctx.fillStyle = 'rgba(255,255,255,.86)'; ctx.font = '500 36px Manrope'; wrap(ctx, e.sub, 100, y0 + 232, 880, 46, 2); ctx.restore();
      // marcador do momento: um brilho no ponto do céu, se for do Sol ou da Lua
      ctx.save(); ctx.globalAlpha = a * .9; ctx.fillStyle = 'rgba(242,199,110,.95)'; for (let k = 0; k < S.length; k++) { ctx.beginPath(); ctx.arc(540 - (S.length - 1) * 18 + k * 36, y0 - 34, k === s.i ? 8 : 5, 0, 7); ctx.globalAlpha = a * (k === s.i ? 1 : .4); ctx.fill(); } ctx.restore(); }
    // fecho
    if (s.k === 'out') { const a = Math.min(1, f * OUT / .6); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(8,8,30,.82)'; rr(ctx, 70, 1450, 940, 420, 46); ctx.fill(); ctx.strokeStyle = 'rgba(242,199,110,.85)'; ctx.lineWidth = 3; rr(ctx, 70, 1450, 940, 420, 46); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '800 54px Manrope'; ctx.fillText('O que isto traz', 540, 1550); ctx.fillText('ao teu signo? 👇', 540, 1620); ctx.fillStyle = '#f2c76e'; ctx.font = '700 46px Cinzel'; ctx.fillText('ceudehoje.com', 540, 1715); ctx.fillStyle = 'rgba(255,255,255,.82)'; ctx.font = '500 32px Manrope'; ctx.fillText('Segue para veres o céu de amanhã todas as noites 🌙', 540, 1795); ctx.restore(); }
    ctx.textAlign = 'left';
  };
  const cap = `🌙 O céu de amanhã, ${dateTxt.toLowerCase()}, por cima de Lisboa:\n\n${S.map(e => `${e.ico} ${e.hm} · ${e.title}: ${e.sub}`).join('\n')}\n\nO que isto traz ao teu signo? Vê em ceudehoje.com ✨\n\n#astrologia #signos #lua #ceudehoje #horoscopo`;
  return { draw, dur: DUR, cap, stops: S };
}
