// ---------- FESTAS: postais de Natal (18–26 dez) e de Ano Novo (27 dez – 2 jan) ----------
// Cada signo tem a sua constelação, a sua mensagem e, no Ano Novo, a sua cor e o seu ritual.
// Duas cores, sempre explicadas: a do ano, para todos (Aqua Splash, cor Pantone de 2027), e a do signo.
const FES_AQUA = '#7fd3cf', FES_OURO = '#f2c76e';
// constelações simplificadas (0–1): [estrelas, ligações]
const FES_CONS = [
  [[[.12, .62], [.42, .44], [.64, .46], [.86, .62]], [[0, 1], [1, 2], [2, 3]]],
  [[[.5, .62], [.42, .5], [.34, .4], [.58, .5], [.66, .4], [.16, .16], [.84, .2], [.48, .74]], [[0, 1], [1, 2], [2, 5], [0, 3], [3, 4], [4, 6], [0, 7]]],
  [[[.3, .14], [.32, .4], [.35, .64], [.3, .86], [.62, .12], [.63, .38], [.66, .62], [.72, .84]], [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 4], [1, 5]]],
  [[[.5, .48], [.48, .16], [.26, .8], [.76, .82], [.58, .38]], [[0, 4], [4, 1], [0, 2], [0, 3]]],
  [[[.24, .3], [.3, .17], [.43, .14], [.47, .3], [.39, .45], [.5, .56], [.82, .5], [.78, .72], [.48, .74]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 5]]],
  [[[.12, .28], [.28, .34], [.44, .4], [.55, .56], [.71, .5], [.88, .34], [.5, .76], [.66, .88]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7]]],
  [[[.5, .14], [.28, .42], [.72, .42], [.24, .78], [.76, .74]], [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4]]],
  [[[.1, .22], [.16, .34], [.25, .44], [.38, .5], [.5, .58], [.58, .7], [.67, .8], [.8, .84], [.9, .74], [.06, .36]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [1, 9]]],
  [[[.3, .44], [.46, .38], [.62, .44], [.62, .64], [.46, .7], [.3, .64], [.78, .3], [.14, .54]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [2, 6], [0, 7], [1, 4]]],
  [[[.12, .3], [.28, .56], [.52, .74], [.74, .62], [.9, .36], [.5, .4]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]],
  [[[.16, .22], [.32, .3], [.48, .24], [.55, .44], [.44, .6], [.6, .76], [.76, .6], [.88, .8]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]],
  [[[.14, .2], [.24, .34], [.34, .5], [.5, .76], [.64, .56], [.74, .42], [.86, .3], [.92, .42], [.82, .48], [.08, .32], [.2, .1]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 5], [0, 9], [0, 10]]]
];
// mensagens de Natal: uma por signo, escritas para quem recebe
const FES_NATAL = [
  'Que este Natal te dê o que raramente te dás: tempo para parar. Que o teu fogo aqueça quem está à tua volta e que o novo ano te encontre cheio de coragem.',
  'Ninguém transforma um momento simples num abrigo como tu. Que a tua mesa esteja cheia, a tua casa quente e o teu coração tranquilo.',
  'Que este Natal te traga conversas que aquecem a alma e gargalhadas que ficam para sempre. Obrigado por tornares tudo mais leve.',
  'Tu és casa para tanta gente. Que neste Natal sejas tu a receber todo o colo que dás aos outros.',
  'Que este Natal brilhes como a estrela no topo da árvore, porque é isso que és para quem te ama.',
  'Que neste Natal te permitas não fazer tudo perfeito. Obrigado por cuidares de todos nos pequenos detalhes que só tu vês.',
  'Que o teu Natal seja tão bonito e harmonioso como o teu coração. O mundo fica mais doce quando estás por perto.',
  'Para quem ama com toda a profundidade: que este Natal te devolva essa intensidade em abraços verdadeiros.',
  'Que este Natal te traga uma aventura nova, um sorriso maior e a certeza de que o melhor ainda está para vir.',
  'Trabalhaste tanto este ano. Que o Natal te lembre que também mereces descansar e ser mimado.',
  'Para a pessoa mais original que conheço: que este Natal seja tão único como tu e cheio de gente que te entende.',
  'Que este Natal tenha a magia dos sonhos bonitos que guardas. Obrigado por esse coração enorme que sente tudo.'
];
// Ano Novo: [cor do signo, hex, ritual (curto), ritual (frase), desejo]
const FES_ANO = [
  ['vermelho', '#e0453a', 'Pé direito, de um salto!', 'Entra em 2027 com o pé direito, e de um salto.', 'Que 2027 te dê batalhas que valham a pena e vitórias para celebrar com quem amas.'],
  ['verde', '#4fae6a', 'Uma nota nova na carteira', 'À meia-noite, guarda uma nota na carteira (e não a gastes em janeiro!).', 'Que 2027 seja estável, saboroso e cheio de conforto.'],
  ['amarelo', '#f2cf3a', '12 desejos em 12 papelinhos', 'Escreve 12 desejos em 12 papelinhos e lê um a cada passa.', 'Que 2027 te traga ideias novas e as melhores conversas.'],
  ['prateado', '#c9d2de', 'Um abraço na 12.ª badalada', 'Na 12.ª badalada, abraça quem mais amas.', 'Que 2027 seja colo, casa e família.'],
  ['dourado', '#f2c76e', 'Brinda de pé, copo bem alto', 'Brinda de pé, de copo bem alto, no meio da sala.', 'Que 2027 seja o teu palco.'],
  ['bege', '#d9c3a0', 'Carteira arrumada à meia-noite', 'Antes da meia-noite, arruma a carteira e deixa só o que importa.', 'Que 2027 te traga calma e coisas bem feitas.'],
  ['rosa', '#f2a7c3', 'Brinda com a mão do coração', 'Brinda com a mão esquerda, a do coração.', 'Que 2027 traga amor e equilíbrio.'],
  ['bordô', '#9b2742', 'Rasga o que fica para trás', 'Escreve o que queres deixar em 2026 e rasga o papel antes da meia-noite.', 'Que 2027 seja um renascimento.'],
  ['roxo', '#8a5ad6', 'Uma volta à casa com a mala', 'Dá uma volta à casa com uma mala: 2027 é para viajar.', 'Que 2027 te leve longe.'],
  ['castanho', '#a0703f', 'Sobe a uma cadeira à meia-noite', 'À meia-noite, sobe a uma cadeira: é para subir na vida.', 'Que 2027 te traga o reconhecimento que mereces.'],
  ['azul-elétrico', '#3a7bf2', 'Uma mensagem a um velho amigo', 'Manda uma mensagem a alguém com quem não falas há muito.', 'Que 2027 te traga liberdade e amigos novos.'],
  ['lilás', '#b89be6', 'Mãos na água logo no dia 1', 'No dia 1, molha as mãos (ou os pés, no mar!) para lavar o ano velho.', 'Que 2027 realize um sonho teu.']
];
// o que cada cor chama, segundo a tradição da passagem de ano (mesma ordem de FES_ANO); é simbólico, não é promessa
const FES_CHAMA = ['paixão e coragem', 'esperança e equilíbrio', 'alegria e dinheiro', 'proteção e serenidade', 'prosperidade e sucesso', 'calma e simplicidade', 'amor e ternura', 'força e paixão', 'intuição e sabedoria', 'estabilidade e segurança', 'liberdade e ideias novas', 'sonhos e inspiração'];
// fundos opcionais em imagem (festas/noite.jpg, bola.jpg, fogo.jpg): se existirem, substituem o céu e a paisagem desenhados
const FES_IMG = {}; let FES_IMGP = null;
function fesImgs() { if (!FES_IMGP) FES_IMGP = Promise.all(['noite', 'bola', 'fogo', 'porto'].map(k => new Promise(r => { const im = new Image(); im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 2; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 2, 2); c.toDataURL(); FES_IMG[k] = im; } catch (e) { /* imagem «suja» (file://): fica o desenho */ } r(); }; im.onerror = () => r(); im.src = 'festas/' + k + '.jpg'; }))); return FES_IMGP; }
const fesD = () => { const d = todayStr(); return { m: +d.slice(5, 7), d: +d.slice(8, 10) }; };
function fesKind() { const { m, d } = fesD(); if (m === 12 && d >= 18 && d <= 26) return 'natal'; if ((m === 12 && d >= 27) || (m === 1 && d <= 2)) return 'ano'; return ''; }
const fesYear = () => { const { m } = fesD(), y = +todayStr().slice(0, 4); return m === 1 ? y : y + 1; };
const fesE = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), fesEase = v => 1 - Math.pow(1 - v, 3);
function fesStar(x, px, py, R, col, glow) { if (glow) { const g = x.createRadialGradient(px, py, 0, px, py, R * 4); g.addColorStop(0, col.replace(')', ',.55)').replace('rgb', 'rgba')); g.addColorStop(1, 'rgba(255,220,140,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, R * 4, 0, 6.283); x.fill(); }
  x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(px, py, R, 0, 6.283); x.fill(); x.strokeStyle = 'rgba(255,250,235,.7)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(px - R * 2.6, py); x.lineTo(px + R * 2.6, py); x.moveTo(px, py - R * 2.6); x.lineTo(px, py + R * 2.6); x.stroke(); }
// constelação a acender-se estrela a estrela (t0 = início, dur = tempo para acender tudo)
function fesConst(x, si, cx, cy, S, t, t0, dur) {
  const [P, E] = FES_CONS[si], n = P.length, at = k => t0 + dur * k / n, pt = k => [cx - S / 2 + P[k][0] * S, cy - S / 2 + P[k][1] * S];
  x.lineCap = 'round'; E.forEach(([a, b]) => { const s = fesE(t, Math.max(at(a), at(b)), Math.max(at(a), at(b)) + .45); if (!s) return; const A = pt(a), B = pt(b); x.strokeStyle = 'rgba(242,199,110,.75)'; x.lineWidth = 3; x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s); x.stroke(); });
  P.forEach((_, k) => { const s = fesE(t, at(k), at(k) + .35); if (!s) return; const [px, py] = pt(k), tw = 1 + .15 * Math.sin(t * 3 + k * 1.7); x.save(); x.globalAlpha = s; fesStar(x, px, py, (5 + (k % 3) * 1.6) * tw * (1 + .6 * Math.sin(Math.PI * s)), 'rgb(255,224,150)', true); x.restore(); });
}
function fesSnow(x, W, H, t, n, seed) { x.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < n; k++) { const v = .8 + (k * 7 % 9) * .22, yy = ((k * 613 + seed) % H + t * 55 * v) % (H + 20) - 10, xx = (k * 977 + seed) % W + Math.sin(k + t * 1.1) * 20; x.beginPath(); x.arc(xx, yy, 1.4 + (k % 4) * .9, 0, 6.283); x.fill(); } }
function fesSky(x, W, H, top, bot, n, t) { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, W, H); for (let k = 0; k < n; k++) { const a = .35 + .35 * Math.sin(t * 2 + k * 2.3); x.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`; x.beginPath(); x.arc((k * 389) % W, (k * 211) % (H * .62), .7 + (k % 3) * .6, 0, 6.283); x.fill(); } }
// bloco de texto do postal: título, para quem, mensagem, assinatura
function fesText(x, o, y, t, t0, title, col) { // o bloco cabe sempre entre y e a linha da marca (1815): a letra encolhe e, se preciso, o bloco sobe
  const W = 1080, a = fesEase(fesE(t, t0, t0 + .9)); if (!a) return; const BOT = 1815, to = (o.to || '').trim(), de = (o.de || '').trim();
  let fs = 56, L = [], h = 0; const head = (title ? 92 : 0) + (to ? 74 : 0), tail = de ? 78 : 0;
  for (; fs >= 34; fs -= 2) { x.font = `600 ${fs}px "Cormorant Garamond"`; L = ritLinhas(x, o.msg || '', 900).slice(0, 7); h = head + L.length * fs * 1.22 + tail; if (y + h <= BOT) break; }
  if (y + h > BOT) y = Math.max(900, BOT - h);
  x.save(); x.globalAlpha = a; x.translate(0, (1 - a) * 30); x.textAlign = 'center'; x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 18;
  let yy = y; if (title) { x.fillStyle = col || '#ffd98a'; x.font = 'italic 700 120px "Cormorant Garamond"'; x.fillText(title, W / 2, yy); yy += 92; }
  if (to) { x.fillStyle = '#fff'; x.font = 'italic 600 58px "Cormorant Garamond"'; x.fillText(to + ',', W / 2, yy); yy += 74; }
  x.fillStyle = '#fdf6e8'; x.font = `600 ${fs}px "Cormorant Garamond"`; L.forEach((l, i) => x.fillText(l, W / 2, yy + i * fs * 1.22)); yy += (L.length - 1) * fs * 1.22;
  if (de) { x.fillStyle = '#ffe9a8'; x.font = 'italic 600 50px "Cormorant Garamond"'; x.fillText('— ' + de, W / 2, yy + 78); }
  x.restore();
}
function fesShade(x, y0, y1, a) { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(8,12,34,0)'); g.addColorStop(1, `rgba(8,12,34,${a})`); x.fillStyle = g; x.fillRect(0, y0, 1080, y1 - y0); x.fillStyle = `rgba(8,12,34,${a})`; x.fillRect(0, y1, 1080, 1920 - y1); }
function fesBrand(x, t, t0) { const a = fesE(t, t0, t0 + .8); if (!a) return; x.save(); x.globalAlpha = a; x.fillStyle = 'rgba(8,12,34,.55)'; rr(x, 230, 1830, 620, 56, 28); x.fill(); x.textAlign = 'center'; x.fillStyle = 'rgba(255,233,168,.9)'; x.font = '700 28px Cinzel'; x.fillText('✨ POSTAL FEITO EM CEUDEHOJE.COM', 540, 1868); x.restore(); }
// 1) Noite Estrelada: a constelação do signo acende-se sobre uma casinha com neve
function fesNoite(x, t, o) { fesNoiteBg(x, t, o.si, .5); fesText(x, o, 1400, t, 2.9, 'Feliz Natal'); fesBrand(x, t, 3.4); }
// fumo da chaminé (sobre a imagem da casa): baforadas suaves que sobem, crescem, ondulam e se desfazem
function fesSmoke(x, t, cx, cy) { x.save(); for (let k = 0; k < 16; k++) { const p = (t * .14 + k / 16) % 1, sw = Math.sin(p * 5 + k * 1.7) * (8 + 22 * p), px = cx + sw + Math.max(0, p - .35) * Math.max(0, p - .35) * 420, py = cy - 6 - p * 480, r = 14 + p * 78, a = .5 * Math.sin(Math.PI * Math.min(1, p * 1.1)) * (1 - p * .45);
  if (a <= .01) continue; const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(236,240,250,${a.toFixed(3)})`); g.addColorStop(.6, `rgba(214,222,240,${(a * .45).toFixed(3)})`); g.addColorStop(1, 'rgba(210,220,240,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill(); } x.restore(); }
function fesNoiteBg(x, t, si, c0, raw, tr) { if (tr == null) tr = t; /* tr = tempo contínuo do fumo e da neve (no reel, t recomeça a cada signo) */ const IMG = FES_IMG.noite; if (si < 0 && !raw) { fesNoiteBg(x, t, 0, c0, true); fesBigStar(x, 540, 470, t, c0); if (IMG) { fesShade(x, 1050, 1480, .8); fesSnow(x, 1080, 1920, t, 90, 0); } else { const ng = x.createLinearGradient(0, 1120, 0, 1420); ng.addColorStop(0, 'rgba(20,30,72,0)'); ng.addColorStop(1, 'rgba(20,30,72,.96)'); x.fillStyle = ng; x.fillRect(0, 1120, 1080, 300); x.fillStyle = 'rgba(20,30,72,.96)'; x.fillRect(0, 1419, 1080, 501); fesSnow(x, 1080, 1920, t, 120, 0); } return; }
  const W = 1080, H = 1920, o = { si }; if (IMG) { x.drawImage(IMG, 0, 0, W, H); fesSmoke(x, tr, 797, 1012); } else { fesSky(x, W, H, '#0f1a44', '#22306a', 90, t);
  const mg = x.createRadialGradient(860, 230, 0, 860, 230, 190); mg.addColorStop(0, 'rgba(255,246,220,.5)'); mg.addColorStop(1, 'rgba(255,246,220,0)'); x.fillStyle = mg; x.beginPath(); x.arc(860, 230, 190, 0, 6.283); x.fill();
  x.fillStyle = '#fff6dc'; x.beginPath(); x.arc(860, 230, 62, 0, 6.283); x.fill(); x.fillStyle = '#1a2656'; x.beginPath(); x.arc(884, 214, 56, 0, 6.283); x.fill(); }
  if (!raw) { fesConst(x, o.si, 540, 470, 600, t, c0, 2.2);
  const nm = fesE(t, c0 + 1.9, c0 + 2.6); if (nm) { x.save(); x.globalAlpha = nm; x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '700 34px Cinzel'; x.fillText(`${SIGNS[o.si].g}︎  ${SIGNS[o.si].n.toUpperCase()}`, 540, 820); x.restore(); } }
  // colinas, pinheiros e casinha
  if (!IMG) { x.fillStyle = '#e9eef8'; x.beginPath(); x.moveTo(0, 1060); x.quadraticCurveTo(300, 960, 620, 1040); x.quadraticCurveTo(880, 1100, 1080, 1010); x.lineTo(1080, 1920); x.lineTo(0, 1920); x.fill();
  x.fillStyle = '#d4dcec'; x.beginPath(); x.moveTo(0, 1130); x.quadraticCurveTo(420, 1060, 1080, 1150); x.lineTo(1080, 1920); x.lineTo(0, 1920); x.fill();
  const tree = (tx, ty, s) => { x.fillStyle = '#17324a'; for (let k = 0; k < 3; k++) { const w = (70 - k * 16) * s, yb = ty - k * 46 * s; x.beginPath(); x.moveTo(tx - w, yb); x.lineTo(tx, yb - 80 * s); x.lineTo(tx + w, yb); x.fill(); } x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.moveTo(tx - 20 * s, ty - 150 * s); x.lineTo(tx, ty - 172 * s); x.lineTo(tx + 20 * s, ty - 150 * s); x.fill(); };
  tree(150, 1110, 1.1); tree(250, 1090, .8); tree(930, 1100, 1.2); tree(830, 1120, .85);
  const hx = 450, hy = 1000; x.fillStyle = '#5a3424'; x.fillRect(hx, hy, 190, 120); x.fillStyle = '#f4f6fb'; x.beginPath(); x.moveTo(hx - 24, hy + 6); x.lineTo(hx + 95, hy - 78); x.lineTo(hx + 214, hy + 6); x.fill();
  x.fillStyle = '#3e2418'; x.fillRect(hx + 140, hy - 60, 26, 50);
  const fl = .85 + .15 * Math.sin(t * 7) * Math.sin(t * 3.1), wg = x.createRadialGradient(hx + 60, hy + 55, 0, hx + 60, hy + 55, 120); wg.addColorStop(0, `rgba(255,190,90,${(.55 * fl).toFixed(2)})`); wg.addColorStop(1, 'rgba(255,190,90,0)'); x.fillStyle = wg; x.beginPath(); x.arc(hx + 60, hy + 55, 120, 0, 6.283); x.fill();
  x.fillStyle = `rgba(255,${200 + Math.round(20 * fl)},120,1)`; x.fillRect(hx + 38, hy + 34, 44, 44); x.fillStyle = '#5a3424'; x.fillRect(hx + 58, hy + 34, 4, 44); x.fillRect(hx + 38, hy + 54, 44, 4); x.fillStyle = '#2d1a10'; x.fillRect(hx + 118, hy + 50, 40, 70);
  for (let k = 0; k < 5; k++) { const p = ((t * .35 + k / 5) % 1); x.fillStyle = `rgba(230,236,248,${(.35 * (1 - p)).toFixed(2)})`; x.beginPath(); x.arc(hx + 153 + Math.sin(p * 6 + k) * 14, hy - 70 - p * 160, 10 + p * 22, 0, 6.283); x.fill(); } }
  if (raw) return; if (IMG) { fesShade(x, 1050, 1480, .8); if (!raw) fesSnow(x, W, H, tr, 90, 0); return; } const ng = x.createLinearGradient(0, 1120, 0, 1420); ng.addColorStop(0, 'rgba(20,30,72,0)'); ng.addColorStop(1, 'rgba(20,30,72,.96)'); x.fillStyle = ng; x.fillRect(0, 1120, W, 300); x.fillStyle = 'rgba(20,30,72,.96)'; x.fillRect(0, 1419, W, 501); if (!raw) fesSnow(x, W, H, t, 120, 0);
}
// 2) Bola de Natal: bola dourada com o símbolo do signo, a baloiçar à luz da lareira
function fesBola(x, t, o) { const IMG = FES_IMG.bola;
  const W = 1080, H = 1920; if (IMG) x.drawImage(IMG, 0, 0, W, H); else { const g = x.createRadialGradient(540, 700, 80, 540, 900, 1300); g.addColorStop(0, '#7a1f2b'); g.addColorStop(.6, '#3d0d16'); g.addColorStop(1, '#16060a'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let k = 0; k < 26; k++) { const r = 30 + (k * 37) % 70, px = (k * 331) % W, py = 120 + (k * 557) % 1200, a = .08 + .1 * (.5 + .5 * Math.sin(t * 1.4 + k)); const bg2 = x.createRadialGradient(px, py, 0, px, py, r); bg2.addColorStop(0, `rgba(255,200,110,${a.toFixed(2)})`); bg2.addColorStop(1, 'rgba(255,200,110,0)'); x.fillStyle = bg2; x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill(); }
  // ramo de pinheiro
  x.strokeStyle = '#2f5a3a'; x.lineWidth = 6; x.beginPath(); x.moveTo(-20, 120); x.quadraticCurveTo(540, 60, 1100, 140); x.stroke();
  for (let k = 0; k < 90; k++) { const u = k / 90, bx = -20 + u * 1120, by = 120 - Math.sin(u * Math.PI) * 50 + (u - .5) * 20, ang = (k % 2 ? 1 : -1) * (.6 + (k % 5) * .1); x.strokeStyle = k % 3 ? '#2f6a40' : '#3f7d4f'; x.lineWidth = 4; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + Math.cos(ang + 1.57) * 40, by + Math.sin(ang + 1.57) * 40); x.stroke(); } } if (o.raw) return;
  const sw = Math.sin(t * 1.6) * .09 * Math.max(.35, 1 - t / 12), drop = fesEase(fesE(t, 0, 1.1)), L = 420 + 40 * drop, bx = 540, by = 110;
  x.save(); x.translate(bx, by); x.rotate(sw); x.strokeStyle = '#d9b25e'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, L - 175); x.stroke();
  x.translate(0, L); const R = 215;
  const sg = x.createRadialGradient(-60, -70, 20, 0, 0, R); sg.addColorStop(0, '#fff1c4'); sg.addColorStop(.35, '#f2c76e'); sg.addColorStop(.8, '#a8792a'); sg.addColorStop(1, '#6b4a14'); x.fillStyle = sg; x.beginPath(); x.arc(0, 0, R, 0, 6.283); x.fill();
  x.fillStyle = '#c9a24a'; x.fillRect(-34, -R - 26, 68, 34); x.strokeStyle = '#d9b25e'; x.lineWidth = 4; x.beginPath(); x.arc(0, -R - 34, 14, 0, 6.283); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 3; [-.35, .35].forEach(k => { x.beginPath(); x.ellipse(0, R * k * 1.6, R * .98, 18, 0, 0, 6.283); x.stroke(); });
  const gp = fesE(t, .9, 2); x.globalAlpha = gp; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#5a1420'; x.font = `185px ${SYMF}`; x.fillText(o.si >= 0 ? SIGNS[o.si].g + '︎' : '✦︎', 0, 8); x.globalAlpha = 1; x.textBaseline = 'alphabetic';
  x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(-70, -80, 34, 20, -.6, 0, 6.283); x.fill(); x.restore();
  const sh = .5 + .5 * Math.sin(t * 2.2); x.save(); x.globalAlpha = .4 + .5 * sh; fesStar(x, 540 + Math.sin(sw) * L + 110, 110 + L - 120, 6, 'rgb(255,240,200)', true); x.restore();
  const nm = fesE(t, 1.6, 2.3); if (nm && o.si >= 0) { x.save(); x.globalAlpha = nm; x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '700 34px Cinzel'; x.fillText(SIGNS[o.si].n.toUpperCase(), 540, 880); x.restore(); }
  if (IMG) fesShade(x, 1420, 1720, .6); fesSnow(x, W, H, t, 60, 300); fesText(x, o, 1180, t, 2.1, 'Feliz Natal', '#ffe2a0'); fesBrand(x, t, 2.6);
}
// 3) Ano Novo: fogo de artifício em Aqua Splash e dourado, e o símbolo do signo a desenhar-se no céu
// painel «usa estas cores»: diz o que é cada bolinha. si < 0 (livre) mostra só a cor do ano. minha = cartão na primeira pessoa
function fesDuas(x, y, si, minha) { const A = si >= 0 ? FES_ANO[si] : null, yr = fesYear(); x.save(); x.textBaseline = 'alphabetic'; x.fillStyle = 'rgba(8,10,34,.62)'; rr(x, 70, y, 940, 194, 32); x.fill(); x.strokeStyle = 'rgba(242,199,110,.45)'; x.lineWidth = 2; rr(x, 70, y, 940, 194, 32); x.stroke();
  x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '800 28px Manrope'; x.fillText(A ? (minha ? '🎨 À MEIA-NOITE, VOU USAR ESTAS DUAS CORES' : '🎨 À MEIA-NOITE, USA ESTAS DUAS CORES') : (minha ? '🎨 À MEIA-NOITE, VOU USAR ALGO DESTA COR' : '🎨 À MEIA-NOITE, USA ALGO DESTA COR'), 540, y + 44);
  const col = (ox, hex, l1, l2, l3) => { fesEsfera(x, ox, y + 122, 42, hex); x.textAlign = 'left'; x.fillStyle = '#ffe9a8'; x.font = '800 24px Manrope'; x.fillText(l1, ox + 62, y + 90); x.fillStyle = '#fff'; x.font = '800 42px Manrope'; x.fillText(l2, ox + 60, y + 134); x.fillStyle = 'rgba(255,255,255,.9)'; x.font = '600 26px Manrope'; x.fillText(l3, ox + 62, y + 170); };
  if (A) { col(172, FES_AQUA, `COR DE ${yr}`, 'azul-água', 'para todos'); col(645, A[1], minha ? 'A MINHA COR' : 'A TUA COR', A[0], `de ${SIGNS[si].n}`); x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '700 54px Manrope'; x.fillText('+', 540, y + 140); } else col(320, FES_AQUA, `COR DE ${yr}, PARA TODOS`, 'azul-água', 'turquesa claro ou verde-água'); x.restore(); }
// linha curta dos posts: bolinha + «azul-água, a cor do ano»
function fesTodos(x, y, px, s, font) { x.save(); x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.font = `${font || '700'} ${px}px ${font ? '"Cormorant Garamond"' : 'Manrope'}`; const r = px * .52, w = x.measureText(s).width + r * 2 + 16, l = 540 - w / 2; fesEsfera(x, l + r, y - px * .33, r, FES_AQUA); x.fillStyle = '#fff'; x.fillText(s, l + r * 2 + 16, y); x.restore(); }
function fesFogo(x, t, o) { const IMG = FES_IMG.fogo;
  const W = 1080, H = 1920; if (IMG) x.drawImage(IMG, 0, 0, W, H); else fesSky(x, W, H, '#07091f', '#1b1840', 70, t); const A = o.si >= 0 ? FES_ANO[o.si] : ['dourado', '#f2c76e', '', 'À meia-noite, fecha os olhos, pede um desejo e abraça quem está ao teu lado.', ''], yr = String(o.year || fesYear());
  const bursts = [[.3, 260, 300, FES_AQUA], [.9, 820, 260, FES_OURO], [1.5, 540, 180, A[1]], [2.2, 200, 520, FES_OURO], [2.7, 880, 560, FES_AQUA], [3.6, 330, 240, A[1]], [4.4, 760, 330, FES_AQUA], [5.2, 540, 420, FES_OURO]];
  if (!o.raw) bursts.forEach(([t0, bx, by, col], bi) => { if (t < t0) return; const p = (t - t0) % 4.4; if (p > 2.2) return; if (p < .45) { const q = p / .45, y0 = 1000, y1 = y0 - (y0 - by) * q; x.strokeStyle = 'rgba(255,230,180,.8)'; x.lineWidth = 3; x.beginPath(); x.moveTo(bx, Math.min(y0, y1 + 140)); x.lineTo(bx, y1); x.stroke(); return; }
    const q = (p - .45) / 1.75, r = 40 + 210 * fesEase(Math.min(1, q * 1.4)), a = Math.max(0, 1 - q); for (let k = 0; k < 28; k++) { const ang = k / 28 * 6.283 + bi, px = bx + Math.cos(ang) * r, py = by + Math.sin(ang) * r + q * q * 60; x.globalAlpha = a; x.fillStyle = col; x.beginPath(); x.arc(px, py, 4.5 - q * 2.5, 0, 6.283); x.fill(); x.globalAlpha = a * .35; x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.moveTo(bx + Math.cos(ang) * r * .6, by + Math.sin(ang) * r * .6); x.lineTo(px, py); x.stroke(); } x.globalAlpha = 1; });
  // símbolo do signo desenhado a brilho
  const gs = o.raw ? 0 : fesE(t, 1.2, 2.4); if (gs) { x.save(); x.globalAlpha = gs; x.textAlign = 'center'; x.shadowColor = A[1]; x.shadowBlur = 40; x.fillStyle = '#fff8ea'; x.font = `260px ${SYMF}`; if (o.si >= 0) SJC(x, SIGNS[o.si], 540, 700); else x.fillText('✦︎', 540, 700); x.shadowBlur = 0; if (o.si >= 0) { x.fillStyle = '#ffd98a'; x.font = '700 34px Cinzel'; x.fillText(SIGNS[o.si].n.toUpperCase(), 540, 790); } x.restore(); }
  // cidade
  if (!IMG) { x.fillStyle = '#05061a'; let cx0 = 0; for (let k = 0; cx0 < W; k++) { const w = 60 + (k * 53) % 90, h = 120 + (k * 97) % 260; x.fillRect(cx0, 1300 - h, w, h + 700); for (let j = 0; j < 8; j++) if ((k * 7 + j * 3) % 5 === 0) { x.fillStyle = 'rgba(255,200,120,.55)'; x.fillRect(cx0 + 12 + (j % 3) * 16, 1300 - h + 20 + Math.floor(j / 3) * 30, 8, 12); x.fillStyle = '#05061a'; } cx0 += w + 4; } }
  if (IMG) { if (!o.raw) fesShade(x, 820, 1250, .78); } else { x.fillStyle = 'rgba(5,6,26,.75)'; x.fillRect(0, 1290, W, 630); } if (o.raw) return;
  const ca = fesEase(fesE(t, 2.6, 3.4)); if (ca) { x.save(); x.globalAlpha = ca; x.textAlign = 'center'; x.fillStyle = '#ffe9a8'; x.font = 'italic 700 112px "Cormorant Garamond"'; x.fillText('Feliz ' + yr, 540, 952);
    fesDuas(x, 1004, o.si, false); x.restore(); }
  const ra = o.reel ? 0 : fesEase(fesE(t, 3.4, 4.2)); if (ra) { x.save(); x.globalAlpha = ra; x.textAlign = 'center'; x.fillStyle = 'rgba(255,255,255,.08)'; rr(x, 70, 1220, 940, 164, 32); x.fill(); x.fillStyle = '#ffd98a'; x.font = '800 26px Manrope'; x.fillText('✨ O TEU RITUAL DA MEIA-NOITE', 540, 1270); x.fillStyle = '#fff'; x.font = '600 40px "Cormorant Garamond"'; ritLinhas(x, A[3], 880).slice(0, 2).forEach((l, i, L) => x.fillText(l, 540, (L.length > 1 ? 1316 : 1332) + i * 44)); x.restore(); }
  if (!o.reel) { fesText(x, { to: o.to, msg: o.msg, de: o.de }, 1470, t, 4.2, '', '#fff'); fesBrand(x, t, 4.6); }
}
// mensagens para o postal livre (sem signo) e para o botão «outra mensagem»: doces, com humor e sensíveis
const FES_MSGS = { natal: [
  'Que este Natal te traga tudo o que não se compra: tempo, abraços e gargalhadas à mesa. 🎄', 'Obrigado por seres luz este ano. Que o teu Natal seja tão bonito como tu.', 'Que a tua casa se encha de cheiro a canela, de gente boa e de paz. Feliz Natal!', 'Este ano a melhor prenda foi ter-te por perto. Feliz Natal ✨', 'Desejo-te um Natal calmo, quentinho e cheio de pequenas alegrias.', 'Que nunca te faltem motivos para sorrir, nem pessoas para abraçar. Feliz Natal!', 'Que a estrela mais brilhante desta noite te guie em todos os teus sonhos.',
  'Este ano portei-me bem. Mais ou menos. Pronto, tentei. Feliz Natal! 😅', 'Que o teu Natal tenha mais bacalhau do que perguntas sobre namorados. 😂', 'Feliz Natal! Lembra-te: as calorias do Natal não contam. É ciência. 🍰', 'Desejo-te um Natal sem fios de luzes enrolados e sem discussões à mesa. 🎄', 'Que o teu Natal seja como as rabanadas: doce, quentinho e a acabar depressa demais.', 'Se não te ligar, é porque estou a comer. Feliz Natal! 🦃', 'Este postal é grátis, mas o carinho é de marca. Feliz Natal! 😉', 'Feliz Natal! Este ano o Pai Natal vem de trotinete: as renas estão de baixa. 🛴', 'No Natal toda a gente se lembra do Pai Natal… e ninguém se lembra das renas que puxam o trenó. Mas eu não me esqueci de ti. Feliz Natal! 🦌', 'Que o teu Natal tenha menos meias de presente e mais chocolates. 🧦🍫', 'Desejo-te um Natal com a família toda… e um sítio calmo para fugir depois do almoço. 😴', 'Feliz Natal! Se o bolo-rei tiver fava, a culpa não é minha. 👑', 'Que a tua única dieta este Natal seja de preocupações. 😄',
  'Para quem tem saudades de alguém este Natal: que a lembrança aqueça mais do que dói. 🤍', 'Mesmo longe, estás no meu coração e na minha mesa de Natal.', 'Nem todos os anos são fáceis. Que este Natal te dê descanso e esperança para o que vem.', 'Há pessoas que são casa. Tu és uma delas. Feliz Natal.', 'Que a magia do Natal te lembre do quanto és importante.', 'Que esta noite tenha a paz que mereces e o amor que dás aos outros.', 'A distância não apaga o que se sente. Feliz Natal, de coração.',
  'Às pessoas que tornam a vida mais leve: obrigado. Feliz Natal à minha gente!', 'Que nunca nos falte uma mesa cheia, uma lareira acesa e uma boa conversa. Feliz Natal!'] };
// Ano Novo: três estilos; {A} = o ano que entra, {B} = o que acaba. Servem para quem escreve e para quem recebe, homem ou mulher.
const FES_ANO_MSG = {
  doces: ['Que {A} te traga coragem para os sonhos grandes e calma para os dias difíceis. 🥂',
    'Há pessoas que fazem um ano inteiro valer a pena. Tu és uma delas. 💛',
    'Guardei para ti o primeiro abraço de {A}. É só vires buscá-lo. 🤗',
    'Que {A} te trate com o mesmo carinho com que tratas os outros.',
    'Brindo a ti, às nossas histórias e às que ainda vamos viver. 🥂',
    'Doze passas, doze desejos: que todos se cumpram contigo. Feliz Ano Novo!',
    'Que {A} tenha mais sofá, mais mar e mais tempo com quem gostas. 🌊',
    'Novo ano, nova página. Escreve-a com coisas boas. ✨',
    'Se à meia-noite ouvires uma rolha a saltar, sou eu a brindar a ti. 🍾',
    'Que nunca te falte gente boa à volta nem luz por dentro. Feliz {A}!',
    'Que o novo ano seja leve, bonito e cheio de primeiras vezes.',
    'Que o novo ano te traga paz, saúde e uma boa razão para sorrir todos os dias.'],
  divertidas: ['Que {A} te traga saúde, amor e a tampa certa para cada caixa da cozinha. 😂',
    'Este ano não faço resoluções novas. As de {B} ainda estão na embalagem. 😅',
    'Que em {A} encontres sempre lugar para estacionar à primeira. 🚗',
    'Feliz {A}! Este ano vou organizar a minha vida. A partir de segunda. Ou da outra. 📅',
    'Que o teu ano tenha mais fins de semana e menos reuniões que podiam ser um e-mail. 📧',
    'Comi as 12 passas em três segundos e pedi os desejos todos de uma vez. Seja o que Deus quiser. 🍇',
    'Este ano prometo: ginásio, poupança e dormir cedo. Rimo-nos disto em fevereiro? 😂',
    'Que em {A} encontres o par de todas as meias perdidas. Eu já desisti das minhas. 🧦',
    'Feliz {A}! Agora é escrever {B} em todo o lado até março. ✍️',
    'Que as tuas resoluções durem mais do que as passas. 🍇',
    'Que em {A} o teu telemóvel tenha sempre bateria e o teu coração sempre motivos. 🔋',
    'Quem se for deitar antes da meia-noite lava a loiça. Feliz {A}! 🍽️',
    'Resolução para {A}: rir mais, stressar menos e responder às mensagens (às vezes). 😅',
    'Que {A} te dê saúde, gargalhadas e segundas-feiras mais simpáticas. 😄'],
  sentidas: ['Que o ano que chega seja mais gentil contigo do que o que parte.',
    'Chegaste até aqui, mesmo nos dias em que não parecia possível. Isso merece um brinde. 🥂',
    'Se este ano faltar alguém à mesa, que a saudade venha acompanhada de um abraço. 🤍',
    'Não sei o que {A} nos vai trazer. Sei que quero cá estar, para o ver contigo.',
    'Que {A} te devolva, em dobro, tudo o que deste sem ninguém ver.',
    'À meia-noite estamos em sítios diferentes, mas o brinde é o mesmo. Estou aí contigo. 🤍',
    'A meia-noite é só um minuto. O que importa é quem está ao teu lado. Feliz Ano Novo!',
    'Que {A} seja o ano em que fazes aquilo que andas a adiar. Eu acredito em ti.',
    'Para quem fechou um ano difícil: o melhor ainda está para vir. 🤍',
    'Fecha os olhos à meia-noite e pensa no que conseguiste. Depois, no que ainda vais conseguir. ✨',
    'Que bom teres feito parte do meu ano. Que o próximo seja ainda melhor, contigo.',
    'Há abraços que o tempo não apaga. O teu é um deles. Feliz {A}. 🤍'] };
// e, em cada signo, uma divertida e uma sentida (a doce é a de FES_ANO)
const FES_ANO_SIG = { divertidas: ['Que em {A} chegues sempre primeiro… e esperes por nós à chegada. 😄',
    'Que em {A} não te falte mesa posta, sofá livre e ninguém a mexer no teu prato. 🍽️',
    'Que em {A} tenhas bateria para todas as conversas que vais começar ao mesmo tempo. 📱',
    'Que {A} te traga muitos abraços e nenhuma vontade de reler mensagens antigas. 😅',
    'Que em {A} todas as fotos de grupo te apanhem do teu melhor lado. 📸',
    'Que em {A} esteja tudo no sítio. E, se não estiver, que ninguém te conte. 😂',
    'Que em {A} escolhas o restaurante à primeira. Ou à terceira, vá. ⚖️',
    'Que {A} te guarde muitas surpresas boas. Das outras, já sabias tudo. 🕵️',
    'Que em {A} tenhas sempre a mala feita. E que não percas o avião. ✈️',
    'Que em {A} tires férias. A sério. Sem e-mail. Nós vamos confirmar. 🏖️',
    'Que em {A} as tuas ideias malucas deem certo. Todas as 47. 💡',
    'Que em {A} te lembres sempre de onde deixaste as chaves. 🔑😄'],
  sentidas: ['A tua coragem abre caminho a muita gente. Que {A} te abra caminho a ti.',
    'És chão firme para tanta gente. Que {A} te dê o descanso que dás aos outros.',
    'Contigo, nenhuma conversa é pequena. Que {A} te traga quem te saiba ouvir.',
    'Cuidas de todos sem pedir nada. Em {A}, deixa que cuidem de ti. 🤍',
    'A tua luz aquece quem está perto. Que em {A} nunca duvides dela.',
    'Reparas no que mais ninguém vê. Que em {A} reparem em tudo o que fazes.',
    'Trazes paz aonde chegas. Que {A} te devolva essa paz, inteira.',
    'Já recomeçaste mais vezes do que contas. Que {A} te trate com doçura.',
    'Por mais longe que vás, tens aqui um lugar teu. Que {A} te leve longe e te traga de volta.',
    'Carregas muito e queixas-te pouco. Que {A} te deixe pousar o peso. 🤍',
    'Não há ninguém como tu, e ainda bem. Que em {A} te sintas sempre em casa.',
    'Sentes tudo em dobro. Que {A} te dê alegrias à tua medida. 🤍'] };
// lista de mensagens de um postal: a do signo primeiro (se houver) e depois as soltas
function fesMsgs(kind, si, tipo) { if (kind !== 'ano') { const P = FES_MSGS.natal; return si >= 0 ? [FES_NATAL[si], ...P] : P; }
  const T = tipo ? [tipo] : ['doces', 'divertidas', 'sentidas'], L = si >= 0 ? T.map(t => t === 'doces' ? FES_ANO[si][4] : FES_ANO_SIG[t][si]) : []; for (let k = 0; k < 20; k++) T.forEach(t => { if (FES_ANO_MSG[t][k]) L.push(FES_ANO_MSG[t][k]); }); // sem estilo escolhido: uma de cada, à vez
  return L.map(m => m.replace(/\{A\}/g, fesYear()).replace(/\{B\}/g, fesYear() - 1)); }
// postal livre: uma estrela grande no lugar da constelação do signo
function fesBigStar(x, cx, cy, t, t0, col) { const a = fesE(t, t0, t0 + 1.2); if (!a) return; const pul = 1 + .05 * Math.sin(t * 2.4); x.save(); x.globalAlpha = a; const g = x.createRadialGradient(cx, cy, 0, cx, cy, 260); g.addColorStop(0, 'rgba(255,236,180,.55)'); g.addColorStop(1, 'rgba(255,220,140,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 260, 0, 6.283); x.fill();
  x.translate(cx, cy); x.scale(pul, pul); x.fillStyle = col || '#fff6d8'; x.shadowColor = '#ffd98a'; x.shadowBlur = 40; x.beginPath(); for (let k = 0; k < 16; k++) { const r = k % 2 ? 16 : (k % 4 ? 70 : 120), an = k / 16 * 6.283 - 1.5708; x.lineTo(Math.cos(an) * r, Math.sin(an) * r); } x.closePath(); x.fill(); x.restore(); }
// 4) «A minha cor de 2027»: cartão sobre a própria pessoa, para o estado do WhatsApp ou a story (si < 0: as cores do ano, para todos)
// dourado e prateado com brilho de metal: uma cor lisa parece bege ou cinzento; as outras cores ficam lisas
function fesTinta(x, hex, x0, y0, x1, y1) { const M = { '#f2c76e': ['#fff6c8', '#f3cf5b', '#c98e16', '#ffeb9c', '#b57a0c'], '#c9d2de': ['#ffffff', '#cfd8e4', '#8d99ab', '#f6f9ff', '#7f8b9e'] }[hex]; if (!M) return hex; const g = x.createLinearGradient(x0, y0, x1, y1); [0, .28, .52, .72, 1].forEach((p, i) => g.addColorStop(p, M[i])); return g; }
// mistura uma cor com branco (f > 0) ou com um tom escuro (f < 0)
const fesMix = (h, f) => { const T = f > 0 ? [255, 255, 255] : [14, 8, 34], k = Math.abs(f); return 'rgb(' + [1, 3, 5].map((i, j) => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(v + (T[j] - v) * k); }).join() + ')'; };
// bola de porcelana (ou de metal, no dourado e no prateado): desenhada uma vez por cor e reutilizada
const FES_ESF = {};
function fesEsfera(x, cx, cy, r, hex) {
  let c = FES_ESF[hex]; if (!c) { c = FES_ESF[hex] = document.createElement('canvas'); c.width = c.height = 360; const g = c.getContext('2d'), R = 130, C = 180; let q;
    const met = { '#f2c76e': ['#fffbe0', '#ffe27a', '#eab52e', '#b8780c', '#6e4204', '#ffd66b'], '#c9d2de': ['#ffffff', '#eef3fa', '#b9c4d3', '#76839a', '#3c475c', '#e6eefb'] }[hex];
    q = g.createRadialGradient(C, C + 26, R * .7, C, C + 26, R * 1.28); q.addColorStop(0, 'rgba(0,0,0,.5)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 360, 360); // sombra
    g.save(); g.beginPath(); g.arc(C, C, R, 0, 6.2832); g.clip();
    q = g.createRadialGradient(C - 42, C - 50, 8, C - 6, C - 4, R * 1.12); (met ? [[0, met[0]], [.24, met[1]], [.52, met[2]], [.8, met[3]], [1, met[4]]] : [[0, fesMix(hex, .62)], [.3, fesMix(hex, .2)], [.6, hex], [.86, fesMix(hex, -.34)], [1, fesMix(hex, -.58)]]).forEach(([a, k]) => q.addColorStop(a, k)); g.fillStyle = q; g.fillRect(0, 0, 360, 360);
    q = g.createRadialGradient(C + 30, C + 118, 4, C + 22, C + 96, 92); q.addColorStop(0, met ? met[5] : fesMix(hex, .5)); q.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = met ? .85 : .5; g.fillStyle = q; g.fillRect(0, 0, 360, 360); g.globalAlpha = 1; // luz refletida em baixo
    g.save(); g.translate(C - 38, C - 66); g.rotate(-.5); q = g.createRadialGradient(0, 0, 2, 0, 0, 58); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(.45, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.scale(1, .56); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 58, 0, 6.2832); g.fill(); g.restore(); // brilho do vidrado
    g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(C + 40, C - 78, 7, 0, 6.2832); g.fill(); g.restore();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 3; g.beginPath(); g.arc(C, C, R - 2, 3.4, 5.6); g.stroke(); }
  const S = r / 130 * 360; x.drawImage(c, cx - S / 2, cy - S / 2, S, S); }
const fesClaro = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return r * .299 + g * .587 + b * .114 > 140; };
function fesCor(x, t, o) { const W = 1080, H = 1920, IMG = FES_IMG.fogo, yr = fesYear(), S = o.si >= 0 ? SIGNS[o.si] : null, A = S ? FES_ANO[o.si] : ['', '#f2c76e', '', 'À meia-noite, fecha os olhos, pede um desejo e abraça quem está ao teu lado.'], nome = (o.de || '').trim();
  if (IMG) x.drawImage(IMG, 0, 0, W, H); else fesSky(x, W, H, '#07091f', '#1b1840', 70, t); x.fillStyle = 'rgba(6,8,28,.66)'; x.fillRect(0, 0, W, H);
  const halo = x.createRadialGradient(540, 470, 40, 540, 470, 620); halo.addColorStop(0, A[1] + '55'); halo.addColorStop(1, A[1] + '00'); x.fillStyle = halo; x.fillRect(0, 0, W, 1150);
  // poeira das três cores a subir devagar
  const cols = S ? [FES_AQUA, FES_OURO, A[1]] : [FES_AQUA, FES_OURO]; for (let k = 0; k < 44; k++) { const p = ((k * .137 + t * (.018 + (k % 5) * .004)) % 1), px = (k * 271) % W + Math.sin(t * .8 + k) * 18, a = .55 * Math.sin(Math.PI * p); x.globalAlpha = a; x.fillStyle = cols[k % cols.length]; x.beginPath(); x.arc(px, H - p * H, 3 + (k % 4) * 1.6, 0, 6.283); x.fill(); } x.globalAlpha = 1;
  x.save(); x.textAlign = 'center'; const vis = (a, b) => fesEase(fesE(t, a, b));
  x.globalAlpha = vis(.1, .8); x.fillStyle = '#ffd98a'; x.font = '700 36px Cinzel'; x.fillText(S ? (o.outro ? `A COR PARA ${yr}` : `A MINHA COR DE ${yr}`) : `A COR DE ${yr}`, 540, 150); x.globalAlpha = 1;
  if (S) fesConst(x, o.si, 540, 445, 470, t, .5, 2.2); else fesBigStar(x, 540, 445, t, .5);
  if (S) { x.globalAlpha = vis(2.2, 2.9); x.fillStyle = '#ffd98a'; x.font = `84px ${SYMF}`; SJC(x, S, 540, 748); x.font = '700 36px Cinzel'; x.fillText(S.n.toUpperCase(), 540, 822); }
  // frase e cor
  x.globalAlpha = vis(2.8, 3.6); x.fillStyle = '#fff'; let f = 72; const fr = S ? (nome ? `${nome} entra em ${yr} de` : (o.outro ? `${S.n} entra em ${yr} de` : `Entro em ${yr} de`)) : (nome ? `${nome} entra em ${yr} de` : `Entra em ${yr} com algo`); do { x.font = `italic 700 ${f}px "Cormorant Garamond"`; f -= 3; } while (x.measureText(fr).width > 940 && f > 36); x.fillText(fr, 540, 920);
  if (S) { const pop = vis(3.4, 4.2); x.globalAlpha = pop; x.font = '800 78px Manrope'; const w = x.measureText(A[0]).width + 110; x.shadowColor = A[1]; x.shadowBlur = 40; const metal = A[1] === '#f2c76e' || A[1] === '#c9d2de'; if (metal) x.fillStyle = fesTinta(x, A[1], 540 - w / 2, 965, 540 + w / 2, 1091); else { const pg = x.createLinearGradient(0, 965, 0, 1091); pg.addColorStop(0, fesMix(A[1], .42)); pg.addColorStop(.3, fesMix(A[1], .1)); pg.addColorStop(.62, A[1]); pg.addColorStop(1, fesMix(A[1], -.36)); x.fillStyle = pg; } rr(x, 540 - w / 2, 965, w, 126, 63); x.fill(); x.shadowBlur = 0; if (!metal) { const gl = x.createLinearGradient(0, 971, 0, 1022); gl.addColorStop(0, 'rgba(255,255,255,.62)'); gl.addColorStop(1, 'rgba(255,255,255,.04)'); x.fillStyle = gl; rr(x, 540 - w / 2 + 16, 971, w - 32, 50, 25); x.fill(); } { const p = ((t - 3.6) % 3.4) / 1.3; if (t > 3.6 && p < 1) { x.save(); rr(x, 540 - w / 2, 965, w, 126, 63); x.clip(); const sx = 540 - w / 2 - 90 + p * (w + 180), sg = x.createLinearGradient(sx - 60, 965, sx + 60, 1005); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, metal ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.45)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = sg; x.fillRect(540 - w / 2, 965, w, 126); x.restore(); } } x.fillStyle = fesClaro(A[1]) ? '#1a1430' : '#fff'; x.fillText(A[0], 540, 1055); x.globalAlpha = vis(4.1, 4.9); x.fillStyle = '#ffe9a8'; let q = 40; const ch = `${o.outro ? 'Algo' : 'Vou usar algo'} ${A[0]}: chama ${FES_CHAMA[o.si]}`; do { x.font = `700 ${q}px Manrope`; q -= 2; } while (x.measureText(ch).width > 960 && q > 26); x.fillText(ch, 540, 1152); }
  else { x.globalAlpha = vis(3.4, 4.2); fesBotao(x, 'azul-água', FES_AQUA, 540, 965, 126, 78); x.fillStyle = '#ffe9a8'; x.font = '700 40px Manrope'; x.fillText('a cor do ano, para todos', 540, 1152); }
  // as cores do ano
  { const a = vis(5, 5.9); if (a) { x.globalAlpha = a; fesDuas(x, 1186, o.si, !o.outro && !!(S || nome)); } }
  // ritual
  const ra = vis(6, 6.9); if (ra) { x.globalAlpha = ra; x.fillStyle = 'rgba(255,255,255,.09)'; rr(x, 70, 1398, 940, 214, 36); x.fill(); x.fillStyle = '#ffd98a'; x.font = '800 30px Manrope'; x.fillText(S ? (o.outro ? '✨ O TEU RITUAL DA MEIA-NOITE' : '✨ O MEU RITUAL DA MEIA-NOITE') : '✨ RITUAL DA MEIA-NOITE', 540, 1450); x.fillStyle = '#fff'; x.font = '600 48px "Cormorant Garamond"'; ritLinhas(x, A[3], 860).slice(0, 3).forEach((l, i, L) => x.fillText(l, 540, (L.length > 2 ? 1498 : L.length > 1 ? 1512 : 1538) + i * 50)); }
  const qa = vis(8, 8.8); if (qa) { x.globalAlpha = qa; x.fillStyle = '#fff'; x.font = '800 50px Manrope'; x.fillText('E tu, qual é a tua cor?', 540, 1690); x.fillStyle = '#ffd98a'; x.font = '700 40px Manrope'; x.fillText('ceudehoje.com/postal', 540, 1752); }
  x.restore();
}
// onde arranjar cada cor: ideias simples (o que já há em casa ou custa pouco), pela ordem dos signos
const FES_IDEIA = ['um batom ou verniz vermelho, umas meias, um guardanapo de Natal', 'um raminho de louro no bolso, um lenço, umas uvas verdes na mão', 'umas meias, uma flor, uma fita amarela no pulso', 'uns brincos ou um relógio, uma fita de presente, uma estrela de papel de alumínio', 'um anel ou brinco, uma moeda dourada no bolso, a fita dos bombons', 'uma camisola de malha, um cachecol, uma rolha de cortiça no bolso', 'um verniz, um batom, uma flor ou um elástico do cabelo', 'uma gravata, um verniz escuro, um copo de vinho tinto na mão', 'um lenço, umas uvas pretas, a fita de um embrulho', 'um cinto ou sapatos, um pau de canela no bolso, um quadrado de chocolate', 'um verniz, uma caneta azul viva no bolso, uns atacadores', 'um raminho de alfazema, um verniz, um lenço claro'];
// a palavra de cada signo para o ano (publicação de 1 de janeiro): [palavra, para quê, o gesto de hoje], pela ordem dos signos
const FES_PALAVRA = [
  ['Coragem', 'para começares o que andas a adiar', 'Escreve uma coisa que queres começar. Só uma.'],
  ['Sabor', 'para aproveitares melhor o que já tens', 'Come devagar algo de que gostas, sem o telemóvel ao lado.'],
  ['Conversa', 'para te rires e aprenderes pelo caminho', 'Liga a alguém, em vez de mandares mensagem.'],
  ['Colo', 'para dares, e também para receberes', 'Um abraço bem demorado. Ou uma manta e um chá: também conta.'],
  ['Brilho', 'para seres tu, sem pedires licença', 'Veste algo de que gostes muito, mesmo para ficar em casa.'],
  ['Leveza', 'porque nem tudo tem de ser perfeito', 'Deixa uma coisa por arrumar. De propósito.'],
  ['Escolha', 'para dizeres o que tu queres', 'Escolhe tu o filme. E ninguém discute.'],
  ['Confiança', 'para abrires a porta a quem a merece', 'Conta a alguém uma coisa boa que costumas guardar para ti.'],
  ['Aventura', 'para ires longe, nem que seja a pé', 'Dá uma volta por uma rua onde nunca passaste.'],
  ['Descanso', 'para chegares lá acima com fôlego', 'Hoje não se fazem planos. O ano espera por ti.'],
  ['Liberdade', 'para seres diferente sem dares explicações', 'Faz uma coisa ao contrário do costume.'],
  ['Sonho', 'para lhe dares um passo, e não só um suspiro', 'Escreve o que sonhaste esta noite. Se não te lembras, inventa.']
];
const fesPalavraCap = y => `🌅 A palavra de cada signo para ${y}, e um gesto para hoje\n\n${SIGNS.map((s, i) => `${s.g} ${s.n}: ${FES_PALAVRA[i][0]}, ${FES_PALAVRA[i][1]}`).join('\n')}\n\n📜 Porquê uma palavra? No primeiro dia do ano, os romanos procuravam dizer só boas palavras. Acreditavam que os começos dão o tom ao que vem a seguir. Quem o conta é o poeta Ovídio, há 2000 anos.\n\nDiz a tua em voz alta e guarda-a: é o primeiro papelinho do teu frasco de ${y} 🫙\n👉 ceudehoje.com/frasco (grátis, sem registo)\n\nFeliz ano novo! 💛\nAs palavras fomos nós que as escolhemos, com carinho. É brincadeira, mas faz bem ✨\n\n#anonovo #signos #palavradoano #${y} #portugal`;
const FES_IDEIA_AGUA = [['🔎', 'Na loja, procura por', '«turquesa claro» ou «verde-água»: quase nenhuma etiqueta diz Aqua Splash'], ['🏠', 'Em casa', 'a pulseira ou o lenço da praia, um elástico, uma toalha de rosto'], ['🛍️', 'Por pouco dinheiro', 'um verniz, umas meias ou um metro de fita numa retrosaria'], ['⏰', 'À última hora', 'um guardanapo dessa cor ou a fita à volta do copo do brinde']];
// ---- «Prepara-te para 2027»: imagens 4:5 para publicação (álbum no Facebook: um signo por imagem; carrossel no Instagram: dois por imagem) ----
function fesBotao(x, nome, hex, cx, y, h, px) { x.save(); x.textAlign = 'center'; x.font = `800 ${px}px Manrope`; const w = x.measureText(nome).width + h * .9, l = cx - w / 2, metal = hex === '#f2c76e' || hex === '#c9d2de'; x.shadowColor = hex; x.shadowBlur = 34;
  if (metal) x.fillStyle = fesTinta(x, hex, l, y, l + w, y + h); else { const g = x.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, fesMix(hex, .42)); g.addColorStop(.3, fesMix(hex, .1)); g.addColorStop(.62, hex); g.addColorStop(1, fesMix(hex, -.36)); x.fillStyle = g; } rr(x, l, y, w, h, h / 2); x.fill(); x.shadowBlur = 0;
  if (!metal) { const g = x.createLinearGradient(0, y + 5, 0, y + h * .45); g.addColorStop(0, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,.04)'); x.fillStyle = g; rr(x, l + h * .13, y + 5, w - h * .26, h * .4, h * .2); x.fill(); }
  x.fillStyle = fesClaro(hex) ? '#1a1430' : '#fff'; x.fillText(nome, cx, y + h / 2 + px * .35); x.restore(); }
function fesFit(x, txt, cx, y, max, px, est, fam) { let q = px; do { x.font = `${est} ${q}px ${fam}`; q -= 2; } while (x.measureText(txt).width > max && q > 22); x.fillText(txt, cx, y); }
function fesPostBg(x, hex) { const I = FES_IMG.porto; if (I) x.drawImage(I, 0, 0, 1080, 1350); else fesSky(x, 1080, 1350, '#07091f', '#1b1840', 60, 9); { const v = x.createLinearGradient(0, 0, 0, 1350); [[0, .5], [.3, .56], [.36, .74], [.85, .74], [1, .5]].forEach(([p, a]) => v.addColorStop(p, `rgba(6,8,28,${a})`)); x.fillStyle = v; } x.fillRect(0, 0, 1080, 1350); if (hex) { const g = x.createRadialGradient(540, 340, 30, 540, 340, 620); g.addColorStop(0, hex + '66'); g.addColorStop(1, hex + '00'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1000); } }
function fesPostPe(x) { x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '700 36px Manrope'; x.fillText('Faz o teu cartão grátis em ceudehoje.com', 540, 1298); }
function fesPostSigno(x, si, nome) { const A = FES_ANO[si], S = SIGNS[si]; fesPostBg(x, A[1]); x.textAlign = 'center'; x.fillStyle = '#ffd98a'; fesFit(x, `${(nome || '').trim() ? nome.trim().toUpperCase() + ', ' : ''}PREPARA-TE PARA ${fesYear()}`, 540, 92, 980, 38, '700', 'Cinzel');
  x.save(); x.globalAlpha = .4; fesConst(x, si, 540, 315, 390, 99, 0, 1); x.restore(); x.save(); x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 30; x.shadowOffsetY = 12; x.textBaseline = 'middle'; x.fillStyle = '#ffd98a'; x.font = `300px ${SYMF}`; SJC(x, S, 540, 320); x.restore(); x.fillStyle = '#fff'; x.font = '700 76px Cinzel'; x.fillText(S.n.toUpperCase(), 540, 612);
  x.fillStyle = 'rgba(255,255,255,.92)'; x.font = 'italic 700 58px "Cormorant Garamond"'; x.fillText('entra no ano com algo', 540, 688); fesBotao(x, A[0], A[1], 540, 722, 128, 80); x.fillStyle = '#ffe9a8'; fesFit(x, `a tua cor: chama ${FES_CHAMA[si]}`, 540, 914, 960, 44, '700', 'Manrope'); fesTodos(x, 988, 38, 'e azul-água, a cor do ano para todos');
  x.fillStyle = 'rgba(255,255,255,.1)'; rr(x, 70, 1030, 940, 205, 36); x.fill(); x.fillStyle = '#ffd98a'; x.font = '800 30px Manrope'; x.fillText('✨ RITUAL DA MEIA-NOITE', 540, 1084); x.fillStyle = '#fff'; x.font = '600 48px "Cormorant Garamond"'; const L = ritLinhas(x, A[3], 870).slice(0, 2); L.forEach((l, i) => x.fillText(l, 540, (L.length > 1 ? 1140 : 1165) + i * 54)); fesPostPe(x); }
function fesPostPar(x, a, b) { fesPostBg(x); x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '700 32px Cinzel'; x.fillText(`PREPARA-TE PARA ${fesYear()}`, 540, 50); fesTodos(x, 98, 30, 'Para todos: azul-água, a cor do ano. E a cor do teu signo:'); [a, b].forEach((si, k) => { const A = FES_ANO[si], S = SIGNS[si], y = 120 + k * 572; x.fillStyle = 'rgba(12,12,40,.62)'; rr(x, 50, y, 980, 548, 40); x.fill(); x.strokeStyle = 'rgba(242,199,110,.45)'; x.lineWidth = 2; rr(x, 50, y, 980, 548, 40); x.stroke();
    x.save(); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffd98a'; x.font = `235px ${SYMF}`; SJC(x, S, 225, y + 200); x.restore(); x.textAlign = 'center'; x.fillStyle = '#fff'; fesFit(x, `${S.n.toUpperCase()}`, 690, y + 92, 600, 62, '700', 'Cinzel'); x.fillStyle = 'rgba(255,255,255,.9)'; x.font = 'italic 700 46px "Cormorant Garamond"'; x.fillText('entra com algo', 690, y + 152); fesBotao(x, A[0], A[1], 690, y + 180, 108, 64); x.fillStyle = '#ffe9a8'; fesFit(x, `chama ${FES_CHAMA[si]}`, 690, y + 345, 610, 38, '700', 'Manrope');
    x.fillStyle = 'rgba(255,255,255,.09)'; rr(x, 80, y + 385, 920, 138, 28); x.fill(); x.fillStyle = '#fff'; x.font = '600 42px "Cormorant Garamond"'; const L = ritLinhas(x, '✨ ' + A[3], 860).slice(0, 2); L.forEach((l, i) => x.fillText(l, 540, y + (L.length > 1 ? 442 : 467) + i * 50)); }); fesPostPe(x); }
function fesPostCapa(x) { fesPostBg(x, '#f2c76e'); x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '700 40px Cinzel'; x.fillText('CÉU DE HOJE', 540, 110); x.fillStyle = '#fff'; x.font = 'italic 700 112px "Cormorant Garamond"'; x.fillText('Prepara-te', 540, 260); x.fillText(`para ${fesYear()}`, 540, 368); x.fillStyle = '#ffe9a8'; x.font = '700 50px Manrope'; x.fillText('Usa duas cores: a tua e a do ano ✨', 540, 456);
  for (let i = 0; i < 12; i++) { const cx = 165 + (i % 4) * 250, cy = 600 + Math.floor(i / 4) * 210; fesEsfera(x, cx, cy, 66, FES_ANO[i][1]); x.fillStyle = '#fff'; x.font = '700 31px Manrope'; x.fillText(SIGNS[i].n, cx, cy + 112); } x.fillStyle = 'rgba(255,255,255,.92)'; x.font = 'italic 700 50px "Cormorant Garamond"'; { const s = 'E para todos: azul-água, a cor do ano', w = x.measureText(s).width; fesEsfera(x, 540 - w / 2 - 12, 1206, 30, FES_AQUA); x.fillText(s, 572, 1222); } fesPostPe(x); }
// a cor do ano, que é a mais difícil de encontrar: o que é e onde arranjar
function fesPostAgua(x) { fesPostBg(x, FES_AQUA); x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '700 36px Cinzel'; x.fillText(`A COR DO ANO ${fesYear()}, PARA TODOS`, 540, 92); fesEsfera(x, 540, 235, 95, FES_AQUA); fesBotao(x, 'azul-água', FES_AQUA, 540, 365, 124, 78); x.fillStyle = '#fff'; x.font = 'italic 700 50px "Cormorant Garamond"'; x.fillText('entre o turquesa claro e o verde-água', 540, 560); x.fillStyle = '#ffe9a8'; x.font = '700 42px Manrope'; x.fillText('Onde é que eu arranjo isto? 😅', 540, 636);
  FES_IDEIA_AGUA.forEach(([e, h, t], i) => { const y = 672 + i * 142; x.fillStyle = 'rgba(12,12,40,.66)'; rr(x, 60, y, 960, 128, 28); x.fill(); x.textAlign = 'center'; x.font = `54px ${EMOJI_F}`; x.fillStyle = '#fff'; x.fillText(e, 125, y + 83); x.textAlign = 'left'; x.fillStyle = '#9fe6e2'; x.font = '800 29px Manrope'; x.fillText(h, 190, y + 38); x.fillStyle = '#fff'; x.font = '600 29px Manrope'; linesOf(x, t, 800).slice(0, 2).forEach((l, k) => x.fillText(l, 190, y + 76 + k * 36)); }); fesPostPe(x); }
// lembrete de dia 31 (story 9:16)
function fesPostHoje(x) { const I = FES_IMG.fogo; if (I) x.drawImage(I, 0, 0, 1080, 1920); else fesSky(x, 1080, 1920, '#07091f', '#1b1840', 60, 9); x.fillStyle = 'rgba(6,8,28,.66)'; x.fillRect(0, 0, 1080, 1920); x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '700 42px Cinzel'; x.fillText('CÉU DE HOJE', 540, 300);
  x.fillStyle = '#fff'; x.font = 'italic 700 124px "Cormorant Garamond"'; x.fillText('É hoje,', 540, 450); x.fillText('à meia-noite!', 540, 570); x.fillStyle = '#ffe9a8'; x.font = '700 54px Manrope'; x.fillText(`Já tens a tua cor para ${fesYear()}?`, 540, 680);
  for (let i = 0; i < 12; i++) { const cx = 165 + (i % 4) * 250, cy = 850 + Math.floor(i / 4) * 236; fesEsfera(x, cx, cy, 70, FES_ANO[i][1]); x.fillStyle = '#fff'; x.font = '700 32px Manrope'; x.fillText(SIGNS[i].n, cx, cy + 116); x.fillStyle = 'rgba(255,233,168,.95)'; x.font = '600 28px Manrope'; x.fillText(FES_ANO[i][0], cx, cy + 152); } x.fillStyle = '#ffd98a'; x.font = '700 44px Manrope'; { const s = 'E para todos: azul-água, a cor do ano'; x.font = 'italic 700 50px "Cormorant Garamond"'; x.fillStyle = '#fff'; fesEsfera(x, 540 - x.measureText(s).width / 2 - 12, 1559, 30, FES_AQUA); x.fillText(s, 572, 1575); } x.fillStyle = '#ffd98a'; x.font = '700 44px Manrope'; x.fillText('ceudehoje.com', 540, 1670); }
const fesHojeCap = () => `⏰ É hoje à meia-noite! Já tens a tua cor para ${fesYear()}?\n\nAinda vais a tempo: uma fita, umas meias, um brinco ou um guardanapo dessa cor também contam 😉\n\n${SIGNS.map((s, i) => `${s.g} ${s.n}: ${FES_ANO[i][0]}`).join('\n')}\n\n🌊 E para todos: azul-água (turquesa claro ou verde-água)\n\n🕯️ E o ritual do teu signo? Está em ceudehoje.com/ritual\n\nAvisa quem anda distraído 💛 Boas entradas! 🥂`;
// todas as imagens, por ordem: capa, 12 signos e 6 pares → [[nome, canvas]]
async function fesPostImgs() { await fontsReady(); await fesImgs(); const N = CAL_SLUG, out = [], mk = (n, f) => { const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; f(c.getContext('2d')); out.push([n, c]); }; mk('00-capa', fesPostCapa); mk('00-azul-agua', fesPostAgua); for (let i = 0; i < 12; i++) mk(String(i + 1).padStart(2, '0') + '-' + N[i], x => fesPostSigno(x, i)); for (let i = 0; i < 12; i += 2) mk('par-' + (i / 2 + 1), x => fesPostPar(x, i, i + 1)); { const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; fesPostHoje(c.getContext('2d')); out.push(['hoje-story', c]); } return out; }
const fesPostCap = () => `💫 Prepara-te para ${fesYear()}: entra em grande, com duas cores\n\nÀ meia-noite, usa algo da cor do teu signo e algo azul-água, a cor do ano para todos: uma camisola, um brinco, até umas meias 😉\n\n${SIGNS.map((s, i) => `${s.g} ${s.n}: ${FES_ANO[i][0]}, chama ${FES_CHAMA[i]}`).join('\n')}\n\n🌊 E para todos: azul-água, a cor Pantone do ano (Aqua Splash). Na segunda imagem dizemos-te onde a arranjar 😉\n\nQual é a tua? E a da tua cara-metade? 💛\n\nFaz o teu cartão com o teu nome: https://ceudehoje.com/postal\nÉ tradição e brincadeira, mas fica bonito ✨\n\n#anonovo #signos #astrologia #reveillon #portugal`;
const fesPostLeg = i => `${SIGNS[i].g} ${SIGNS[i].n}, entra em ${fesYear()} com algo ${FES_ANO[i][0]}: chama ${FES_CHAMA[i]} ✨\n\n💡 Ideias simples: ${FES_IDEIA[i]}.\n\n🌊 E junta algo azul-água, a cor do ano para todos.\n\nFaz o teu cartão: https://ceudehoje.com/cor/${CAL_SLUG[i]}`;
const fesPostLegAgua = () => `🌊 Azul-água, a cor do ano ${fesYear()} para todos\n\n${FES_IDEIA_AGUA.map(([e, h, t]) => `${e} ${h}: ${t}`).join('\n')}`;
const FES_DES = { natal: [['noite', '🌙 Noite estrelada', fesNoite, 17], ['bola', '🎄 Bola de Natal', fesBola, 16]], ano: [['fogo', '🎆 Enviar um postal', fesFogo, 19], ['cor', '🎨 A minha cor', fesCor, 15]] };
// os postais têm as suas próprias cores: não mudam com o tema da app
Object.values(FES_DES).flat().forEach(d => { const f = d[2]; d[2] = (x, ...a) => { x.__noTheme = true; return f(x, ...a); }; });
function fesMsg(kind, si) { return kind === 'ano' ? FES_ANO[si][4] : FES_NATAL[si]; }
function fesCap(kind, si) { if (si < 0) return kind === 'ano' ? `🥂 Feliz ${fesYear()}! ✨\n\n💌 Faz o teu postal de Ano Novo em ${APP_URL}postal` : `🎄 Feliz Natal! ✨\n\n💌 Faz o teu postal de Natal em ${APP_URL}postal`; return kind === 'ano' ? `🥂 Feliz ${fesYear()}! ${SIGNS[si].g} ${SIGNS[si].n}: à meia-noite, usa algo azul-água (a cor de ${fesYear()}, para todos) e algo ${FES_ANO[si][0]} (a cor do teu signo). O ritual: ${FES_ANO[si][3]}\n\n✨ Faz o teu postal em ${APP_URL}postal` : `🎄 Feliz Natal! ✨\n\n💌 Faz o teu postal de Natal com o signo de quem gostas em ${APP_URL}postal`; }
function fesCorCap(si, outro, nome) { const yr = fesYear(); if (si < 0) return `🎨 A cor de ${yr}, para todos: azul-água. À meia-noite, usa algo turquesa claro ou verde-água.\n\nVê também a cor do teu signo: ${APP_URL}postal`; const S = SIGNS[si], A = FES_ANO[si], url = `${APP_URL}cor/${CAL_SLUG[si]}`; nome = (nome || '').trim();
  return outro ? `🎨 ${nome ? nome + ', entra' : S.g + ' ' + S.n + ', entra'} em ${yr} com algo ${A[0]}: chama ${FES_CHAMA[si]} ✨\n\n💡 Onde arranjar: ${FES_IDEIA[si]}.\n\n🌊 E junta algo azul-água, a cor do ano para todos.\n\nFaz o teu cartão: ${url}` : `🎨 ${S.g} ${S.n}: vou entrar em ${yr} com algo ${A[0]}, que chama ${FES_CHAMA[si]}, e algo azul-água, a cor do ano ✨\n\nQual é a tua cor? ${APP_URL}postal`; }
function fesCorPost(si, nome) { const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d'); x.__noTheme = true; if (si >= 0) fesPostSigno(x, si, nome); else fesPostCapa(x); return c; }
// janela do postal
function openFesta(kind, ini = {}) {
  kind = kind || fesKind() || 'natal'; fesImgs().then(() => { try { upd(); } catch (e) { } }); let dlg = $('#fesDlg'); if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'fesDlg'; dlg.className = 'advdlg fesdlg'; document.body.appendChild(dlg); }
  const me = P.get() || {}, mySi = me.d ? profSign(me) : -1, D = FES_DES[kind]; const euN = (me.name || '').split(' ')[0] || ''; let st = { si: ini.si >= 0 ? ini.si : mySi, des: ini.des || D[0][0], to: '', de: euN, mi: 0, auto: true, outro: false }; st.msg = fesMsgs(kind, st.si)[0];
  const bg = Nav.leva('postal'); if (bg) { if (Number.isInteger(bg.si) && bg.si >= -1 && bg.si < 12) st.si = bg.si; if (D.some(d => d[0] === bg.des)) st.des = bg.des; if (['doces', 'divertidas', 'sentidas'].includes(bg.tipo)) st.tipo = bg.tipo; st.to = Nav.txt(bg.to, 24); st.de = Nav.txt(bg.de, 24); st.msg = Nav.txt(bg.msg, 240) || fesMsgs(kind, st.si)[0]; st.auto = false; st.outro = !!bg.outro; }
  dlg.innerHTML = `<canvas class="advsnow"></canvas><div class="advwrap"><div class="advhead"><h2>${kind === 'ano' ? `🥂 Postal de Ano Novo` : '🎁 Postal de Natal'}</h2><button class="icon" data-x aria-label="Fechar">✕</button></div>
    <p class="advt">${kind === 'ano' ? `Escolhe o signo de quem vai receber: leva a cor e o ritual do signo para entrar em ${fesYear()}.` : 'Escolhe o signo de quem vai receber: a constelação e a mensagem são só desse signo.'} Não sabes o signo? Escolhe ✨ Livre.</p>
    ${kind === 'ano' ? `<div class="fesdes">${D.map(d => `<button class="fchip${d[0] === st.des ? ' on' : ''}" data-des="${d[0]}">${d[1]}</button>`).join('')}</div>` : ''}<div class="fessig"><button class="fchip fesfree${st.si < 0 ? ' on' : ''}" data-si="-1" aria-label="Livre, sem signo">✨<small>Livre · sem signo</small></button>${SIGNS.map((s, i) => `<button class="fchip${i === st.si ? ' on' : ''}" data-si="${i}" aria-label="${s.n}">${SJ(s)}<small>${s.n}</small></button>`).join('')}</div>
    ${D.length > 1 && kind !== 'ano' ? `<div class="fesdes">${D.map(d => `<button class="fchip${d[0] === st.des ? ' on' : ''}" data-des="${d[0]}">${d[1]}</button>`).join('')}</div>` : ''}
    <label class="fesl fesmsg">Para (opcional)<input id="fesTo" maxlength="24" placeholder="Ex.: Mãe, Rita, Avó…"></label>
    ${kind === 'ano' ? `<div class="fesdes festp fesmsg">${[['', '🎲 Todas'], ['doces', '💛 Doces'], ['divertidas', '😂 Divertidas'], ['sentidas', '🤍 Sentidas']].map(([k, n], i) => `<button class="fchip${i ? '' : ' on'}" data-tp="${k}" type="button">${n}</button>`).join('')}</div>` : ''}<label class="fesl fesmsg">Mensagem<textarea id="fesMsg" rows="4" maxlength="240"></textarea></label><button class="btn fesnext fesmsg" id="fesNext" type="button">🎲 Outra mensagem</button>
    ${kind === 'ano' ? '<div class="fesdes" id="fesQm"><button class="fchip on" data-qm="0" type="button">🙋 É para mim</button><button class="fchip" data-qm="1" type="button">💛 Para outra pessoa</button></div>' : ''}<label class="fesl"><span id="fesDeL">De</span><input id="fesDe" maxlength="24" placeholder="O teu nome (opcional)"></label>
    <img id="fesPrev" class="advprev" alt="Pré-visualização do postal">
    <div class="note" id="fesIdeia" hidden></div>
    ${kind === 'ano' ? '<button class="btn" id="fesPost" type="button" style="width:100%" hidden>🖼️ Post normal, para o Facebook ou o Instagram</button>' : ''}
    <div class="drow"><button class="btn main" id="fesVid">🎬 Enviar vídeo</button><button class="btn" id="fesImg">🖼️ Enviar imagem</button></div>
    <p class="note">Dica: no WhatsApp, carrega em «HD» antes de enviar para o vídeo ficar nítido.</p></div>`;
  $('#fesMsg').value = st.msg; $('#fesDe').value = st.de; $('#fesTo').value = st.to; dlg.querySelectorAll('[data-qm]').forEach(z => z.classList.toggle('on', (z.dataset.qm === '1') === st.outro)); if (st.tipo) dlg.querySelectorAll('[data-tp]').forEach(z => z.classList.toggle('on', z.dataset.tp === st.tipo));
  dlg._mala = () => ['postal-' + kind, { si: st.si, des: st.des, tipo: st.tipo, to: st.to, de: st.de, msg: st.msg, outro: st.outro }]; Nav.faixaEnvio(dlg);
  const cor = () => st.des === 'cor', modo = () => { dlg.querySelectorAll('.fesmsg').forEach(e => { e.style.display = cor() ? 'none' : ''; }); if ($('#fesPost')) $('#fesPost').hidden = !cor(); if ($('#fesQm')) $('#fesQm').style.display = cor() ? '' : 'none'; $('#fesDeL').textContent = cor() ? (st.outro ? 'O nome dessa pessoa (opcional)' : 'O teu nome (opcional)') : 'De'; const p = dlg.querySelector('.advt'); if (!p.dataset.o) p.dataset.o = p.textContent; p.textContent = cor() ? (st.outro ? `Um cartão para ofereceres: escolhe o signo da cara-metade, da família ou dos amigos.` : `Um cartão sobre ti, para o estado do WhatsApp ou a story: a tua cor e o teu ritual para ${fesYear()}. Escolhe o teu signo.`) : p.dataset.o; };
  const ideia = () => { const e = $('#fesIdeia'); e.hidden = !cor(); if (cor()) e.innerHTML = `${st.si >= 0 ? `<p>💡 <b>Onde arranjar algo ${FES_ANO[st.si][0]}:</b> ${FES_IDEIA[st.si]}.</p>` : ''}<p>🌊 <b>E azul-água, a cor do ano?</b></p>${FES_IDEIA_AGUA.map(([k, h, t]) => `<p>${k} <b>${h}:</b> ${t}.</p>`).join('')}`; };
  const des = () => D.find(d => d[0] === st.des) || D[0];
  let tm = 0; const upd = () => { clearTimeout(tm); ideia(); tm = setTimeout(async () => { await fontsReady(); const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const d = des(); d[2](c.getContext('2d'), d[3], st); $('#fesPrev').src = c.toDataURL('image/jpeg', .82); }, 150); };
  const quem = v => { if (st.outro === v) return; st.outro = v; if (v && st.de === euN) st.de = ''; if (!v) st.de = euN; $('#fesDe').value = st.de; dlg.querySelectorAll('[data-qm]').forEach(z => z.classList.toggle('on', (z.dataset.qm === '1') === v)); modo(); upd(); };
  dlg.querySelectorAll('[data-qm]').forEach(b => b.onclick = () => quem(b.dataset.qm === '1'));
  const setMsg = () => { const L = fesMsgs(kind, st.si, st.tipo); st.mi = st.mi % L.length; st.msg = L[st.mi]; $('#fesMsg').value = st.msg; st.auto = true; };
  $('#fesNext').onclick = () => { st.mi++; setMsg(); upd(); };
  dlg.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => { st.tipo = b.dataset.tp; st.mi = 0; setMsg(); dlg.querySelectorAll('[data-tp]').forEach(z => z.classList.toggle('on', z === b)); upd(); });
  dlg.querySelectorAll('[data-si]').forEach(b => b.onclick = () => { const was = st.auto; st.si = +b.dataset.si; if (cor() && mySi >= 0) quem(st.si >= 0 && st.si !== mySi); if (was) { st.mi = 0; setMsg(); } dlg.querySelectorAll('[data-si]').forEach(z => z.classList.toggle('on', z === b)); upd(); });
  dlg.querySelectorAll('[data-des]').forEach(b => b.onclick = () => { st.des = b.dataset.des; if (!cor()) { if (st.outro) { if (!st.to && st.de) { st.to = st.de; $('#fesTo').value = st.to; } /* o nome passa a ser de quem recebe */ quem(false); } } else if (mySi >= 0 && st.si >= 0 && st.si !== mySi) quem(true); modo(); dlg.querySelectorAll('[data-des]').forEach(z => z.classList.toggle('on', z === b)); upd(); });
  $('#fesTo').oninput = e => { st.to = e.target.value; upd(); }; $('#fesDe').oninput = e => { st.de = e.target.value; upd(); }; $('#fesMsg').oninput = e => { st.msg = e.target.value; st.auto = false; upd(); };
  dlg.querySelector('[data-x]').onclick = () => dlg.close();
  $('#fesImg').onclick = async () => { await fontsReady(); const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const d = des(); d[2](c.getContext('2d'), d[3], st); await shareCanvases([{ c, name: cor() ? 'a-minha-cor' : kind === 'ano' ? 'postal-ano-novo' : 'postal-de-natal' }], cor() ? fesCorCap(st.si, st.outro, st.de) : fesCap(kind, st.si)); };
  if ($('#fesPost')) $('#fesPost').onclick = async () => { await fontsReady(); await fesImgs(); await shareCanvases([{ c: fesCorPost(st.si, st.outro ? st.de : ''), name: 'cor-post' }], fesCorCap(st.si, st.outro, st.de)); };
  $('#fesVid').onclick = async () => { const b = reelBusy(); try { await fontsReady(); const d = des(), r = await recordAnim((x, t) => d[2](x, t, st), d[3], 1080, 1920, b, '🎬 A criar o postal…', navigator.webdriver ? '' : kind === 'ano' ? 'musica/ano-novo.mp3' : 'musica/natal.mp3'); if (r) showReel(r, cor() ? fesCorCap(st.si, st.outro, st.de) : fesCap(kind, st.si), cor() ? 'a-minha-cor' : kind === 'ano' ? 'postal-ano-novo' : 'postal-de-natal'); } finally { b.remove(); } };
  modo(); if (!dlg.open) dlg.showModal(); upd(); advSnow(dlg); if (bg) setTimeout(() => { toast('O teu postal veio contigo. Já o podes enviar 💛', 5000); $('#fesPrev').scrollIntoView({ block: 'center' }); }, 900);
}
// botão no topo (ao lado da árvore): 🎁 no Natal, 🥂 no Ano Novo
// link direto para o postal (/postal ou #postal-natal / #postal-ano): devolve a festa a abrir, só dentro da época; com «limpa» tira-o do endereço
let FES_LK = null;
function fesLink(limpa) { if (FES_LK === null) { const m = /^#postal(?:-(natal|ano))?$/.exec(location.hash), k = fesKind() || (ritEpoca() ? 'ano' : ''); FES_LK = m ? (k ? (m[1] === 'ano' ? 'ano' : k) : 'fora') : ''; } if (limpa) history.replaceState(null, '', location.pathname + location.search); return FES_LK; }
function fesBtnInit() { try { const k = fesKind(), b = $('#fesBtn'); if (!b) return; b.hidden = !k; if (!k) return; b.textContent = k === 'ano' ? '🥂' : '🎁'; b.setAttribute('aria-label', k === 'ano' ? 'Postal de Ano Novo' : 'Postal de Natal'); b.onclick = () => openFesta(k); } catch (e) { } }

// ---------- robô: reels de Natal e de Ano Novo ----------
// percorre os 12 signos (constelação ou símbolo), acaba com o convite para fazer o postal
async function fesReel(kind) {
  await fontsReady(); await fesImgs(); const per = kind === 'ano' ? 5 : 4, n = 12, T1 = 1.6, Tend = T1 + n * per;
  const draw = (x, t) => { const W = 1080, H = 1920, k = Math.min(n - 1, Math.max(0, Math.floor((t - T1) / per))), lt = t - T1 - k * per;
    if (kind === 'ano') { fesFogo(x, t < T1 ? 0 : 3.4 + lt, { si: k, msg: '', reel: 1 }); if (t >= T1) { x.save(); x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = '600 54px "Cormorant Garamond"'; x.fillText(`${SIGNS[k].n}: entra com algo ${FES_ANO[k][0]}`, 540, 1290); x.fillStyle = '#ffe9a8'; x.font = 'italic 600 44px "Cormorant Garamond"'; ritLinhas(x, FES_ANO[k][3], 900).slice(0, 2).forEach((l, i) => x.fillText(l, 540, 1360 + i * 50)); x.restore(); } }
    else { fesNoiteBg(x, t < T1 ? 0 : lt * 1.4 + .3, k, .3, false, t); x.save(); x.textAlign = 'center'; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 16; x.fillStyle = '#ffe9a8'; x.font = 'italic 700 120px "Cormorant Garamond"'; x.fillText('Feliz Natal', 540, 1420); if (t >= T1) { x.shadowBlur = 0; x.fillStyle = '#fff'; x.font = '600 52px "Cormorant Garamond"'; x.fillText('a todos os ' + ['Carneiros', 'Touros', 'Gémeos', 'Caranguejos', 'Leões', 'Virgens', 'Balanças', 'Escorpiões', 'Sagitários', 'Capricórnios', 'Aquários', 'Peixes'][k] + ' ✨', 540, 1510); } x.restore(); }

    const e = fesE(t, Tend - .2, Tend + .6); if (e) { x.save(); x.globalAlpha = e; x.fillStyle = 'rgba(8,10,30,.88)'; rr(x, 70, 1300, 940, 330, 40); x.fill(); x.strokeStyle = 'rgba(242,199,110,.6)'; x.lineWidth = 3; rr(x, 70, 1300, 940, 330, 40); x.stroke(); x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = '700 56px "Cormorant Garamond"';
      (kind === 'ano' ? ['Cada signo tem a sua cor', 'e o seu ritual para a meia-noite 🥂'] : ['Envia um postal com a constelação', 'do signo de quem gostas 💌']).forEach((l, i) => x.fillText(l, 540, 1410 + i * 66)); x.fillStyle = '#ffd98a'; x.font = '700 36px Manrope'; x.fillText('Grátis em ceudehoje.com', 540, 1580); x.restore(); }
    brandFoot(x, 1080, 1920); drawHook(x, t, kind === 'ano' ? 'Qual é a cor do\nteu signo para 2027? 🥂' : 'A tua constelação\nde Natal ✨'); };
  const r = await recordAnim(draw, Tend + 6, 1080, 1920, null, '');
  const cap = kind === 'ano' ? `🥂 Feliz ${fesYear()}!\n\nUsa duas cores à meia-noite: azul-água, a cor de ${fesYear()} para todos (Aqua Splash, da Pantone), e a do teu signo:\n${SIGNS.map((s, i) => `${s.g} ${s.n}: ${FES_ANO[i][0]}`).join('\n')}\n\n💌 Faz um postal de Ano Novo com o signo de quem gostas: ceudehoje.com\n\n#anonovo #signos #astrologia #reveillon #portugal`
    : `🎄 Feliz Natal! ✨\n\nCada signo tem a sua constelação no céu de Natal. Encontraste a tua?\n\n💌 Envia um postal de Natal com a constelação do signo de quem gostas, grátis: ceudehoje.com\n\n#natal #feliznatal #signos #astrologia #portugal`;
  return r ? { r, cap } : null;
}
// reel do robô a mostrar como se faz um postal na app (3 passos, devagar)
async function fesPromo(kind) {
  await fontsReady(); await fesImgs(); const ano = kind === 'ano', W = 1080, H = 1920, T0 = 3.8, ST = 5.2, NP = ano ? 4 : 3, Tend = T0 + NP * ST;
  const card = document.createElement('canvas'); card.width = W; card.height = H; const cx = card.getContext('2d');
  const msgs = fesMsgs(ano ? 'ano' : 'natal', -1), sw = [-1, 4, 10, 2];
  const steps = ano ? [['1', 'Escolhe o signo de quem recebe', 'ou ✨ Livre, se não souberes'], ['2', 'Toca em 🎲 para outra mensagem', 'doces, divertidas ou sentidas'], ['3', 'Envia em vídeo pelo WhatsApp', 'com música de Ano Novo 🎷'], ['4', 'Descobre a tua cor de ' + fesYear(), 'e a cor do ano, para todos']]
    : [['1', 'Escolhe o signo de quem recebe', 'ou ✨ Livre, se não souberes'], ['2', 'Toca em 🎲 para outra mensagem', 'doces, divertidas ou sentidas'], ['3', 'Envia em vídeo pelo WhatsApp', 'com neve, música e tudo 🎄']];
  const draw = (x, t) => {
    // fundo: o próprio postal, escurecido
    if (ano) fesFogo(x, 0, { si: -1, raw: 1 }); else fesNoiteBg(x, t, 0, 0, true); x.fillStyle = 'rgba(6,8,26,.62)'; x.fillRect(0, 0, W, H);
    x.save(); x.textAlign = 'center';
    if (t < T0) { const a = Math.min(fesE(t, .2, 1), 1 - fesE(t, T0 - .6, T0)); x.globalAlpha = a; x.fillStyle = '#ffe9a8'; x.font = 'italic 700 104px "Cormorant Garamond"'; x.fillText(ano ? 'Postal de Ano Novo' : 'Postal de Natal', 540, 820); x.fillStyle = '#fff'; x.font = '600 52px Manrope'; x.fillText('feito por ti, em 1 minuto', 540, 910); x.fillStyle = '#f2c76e'; x.font = '700 44px Manrope'; x.fillText('grátis 🎁', 540, 990); x.restore(); brandFoot(x, W, H); return; }
    if (t < Tend) { const k = Math.min(NP - 1, Math.floor((t - T0) / ST)), lt = t - T0 - k * ST, a = Math.min(fesE(lt, 0, .6), 1 - fesE(lt, ST - .5, ST)), S = steps[k];
      // número e texto do passo
      x.globalAlpha = a; x.fillStyle = '#f2c76e'; x.beginPath(); x.arc(540, 190, 52, 0, 6.283); x.fill(); x.fillStyle = '#1a1206'; x.font = '800 60px Manrope'; x.fillText(S[0], 540, 211);
      x.fillStyle = '#fff'; x.font = '800 54px Manrope'; x.fillText(S[1], 540, 320); x.fillStyle = 'rgba(255,255,255,.82)'; x.font = '500 40px Manrope'; x.fillText(S[2], 540, 378);
      // o postal, em pequeno, dentro de uma moldura de telemóvel
      const si = k === 0 ? sw[Math.min(3, Math.floor(lt / 1.3))] : k === 1 ? -1 : 4, mi = k === 1 ? Math.min(3, Math.floor(lt / 1.25)) : 0, o = { si, to: k === 2 ? 'Mãe' : '', msg: si >= 0 && k !== 1 ? fesMsgs(ano ? 'ano' : 'natal', si)[0] : msgs[mi], de: k === 2 ? 'Rita' : '' };
      if (k === 3) fesCor(cx, 6 + lt, { si: lt < ST / 2 ? 4 : 10, de: 'Rita' }); else if (ano) fesFogo(cx, 6 + lt, o); else (k === 2 ? fesBola : fesNoite)(cx, 5 + lt, o);
      const sc = .58, cw = W * sc, ch = H * sc, px = (W - cw) / 2, py = 450 + (1 - a) * 30; x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 50; x.fillStyle = '#0b0b18'; rr(x, px - 18, py - 18, cw + 36, ch + 36, 54); x.fill(); x.shadowBlur = 0;
      x.save(); rr(x, px, py, cw, ch, 40); x.clip(); x.drawImage(card, px, py, cw, ch); x.restore(); x.strokeStyle = 'rgba(242,199,110,.7)'; x.lineWidth = 3; rr(x, px - 18, py - 18, cw + 36, ch + 36, 54); x.stroke();
      x.restore(); brandFoot(x, W, H); return; }
    // fecho
    const a = fesE(t, Tend, Tend + .7); x.globalAlpha = a; x.fillStyle = 'rgba(8,10,30,.88)'; rr(x, 70, 640, 940, 560, 44); x.fill(); x.strokeStyle = 'rgba(242,199,110,.8)'; x.lineWidth = 3; rr(x, 70, 640, 940, 560, 44); x.stroke();
    x.fillStyle = '#fff'; x.font = '800 56px Manrope'; x.fillText(ano ? 'Faz o teu postal' : 'Faz o teu postal', 540, 760); x.fillText('de ' + (ano ? 'Ano Novo 🥂' : 'Natal 🎄'), 540, 830);
    x.fillStyle = '#f2c76e'; x.font = '700 60px Cinzel'; x.fillText('ceudehoje.com', 540, 960); x.fillStyle = 'rgba(255,255,255,.85)'; x.font = '500 38px Manrope'; x.fillText(`toca no ${ano ? '🥂' : '🎁'} no topo da app`, 540, 1040); x.fillText('grátis, sem registo', 540, 1100);
    x.restore(); brandFoot(x, W, H); };
  const dur = Tend + 6.5, r = await recordAnim(draw, dur, W, H, null, '');
  const cap = ano ? `🥂 Postais de Ano Novo grátis, feitos por ti\n\n1️⃣ Escolhe o signo de quem recebe (ou ✨ Livre)\n2️⃣ Toca em 🎲 para outra mensagem: há doces, divertidas e sentidas\n3️⃣ Envia em vídeo, com música, pelo WhatsApp\n4️⃣ E descobre a tua cor para entrar em ${fesYear()} 🎨\n\n👉 https://ceudehoje.com/postal (botão 🥂 no topo da app). Sem registo 💌\n\n#anonovo #postal #signos #portugal`
    : `🎁 Postais de Natal grátis, feitos por ti\n\n1️⃣ Escolhe o signo de quem recebe (ou ✨ Livre)\n2️⃣ Toca em 🎲 para outra mensagem: há doces, divertidas e sentidas\n3️⃣ Envia em vídeo, com neve e música, pelo WhatsApp\n\n👉 https://ceudehoje.com/postal (botão 🎁 no topo da app). Sem registo 💌\n\n#natal #postaldenatal #feliznatal #signos #portugal`;
  return r ? { r, cap } : null;
}
// grelhas para o robô: a cor de cada signo e o ritual de cada signo (estrutura das cartas a virar)
const FES_COR_TH = 'e a cor para entrar em 2027', FES_RIT_TH = 'e o ritual da meia-noite';
function fesGridCap(th) { return th === FES_COR_TH ? `🎨 A cor de cada signo para entrar em ${fesYear()}\n\nUsa algo da cor do teu signo à meia-noite: uma peça de roupa, um brinco, até umas meias 😉\n\n${SIGNS.map((s, i) => `${s.g} ${s.n}: algo ${FES_ANO[i][0]}, chama ${FES_CHAMA[i]}`).join('\n')}\n\nE para todos: azul-água (Aqua Splash, a cor Pantone de 2027). É tradição e brincadeira, mas fica bonito ✨\n\nJá tens a roupa da passagem de ano? 🥂\n\n#anonovo #signos #astrologia #corDoAno #portugal`
  : `✨ O ritual de cada signo para a meia-noite\n\n${SIGNS.map((s, i) => `${s.g} ${s.n}: ${FES_ANO[i][3]}`).join('\n')}\n\nGuarda para a passagem de ano 🥂\n\n#anonovo #signos #astrologia #reveillon #portugal`; }
