// ---------- Céu do Advento (1 a 24 de dezembro): uma estrela por dia, um gesto de Natal e o toque do teu signo ----------
// As 24 estrelas formam uma árvore de Natal; a do dia 24 é a do topo. Fica tudo guardado só no telemóvel.
const ADV_GESTOS = [
  'Manda uma mensagem a alguém de quem tens saudades.',
  'Faz um elogio sincero a um desconhecido: a quem te atende, a quem te serve o café.',
  'Deixa um bilhete simpático a alguém lá de casa.',
  'Liga aos teus avós, ou a alguém mais velho, só para conversar.',
  'Deixa alguém passar à tua frente na fila, ou oferece o teu lugar.',
  'Separa uma peça de roupa ou um brinquedo para doar.',
  'Agradece a alguém que te ajuda todos os dias e quase nunca ouve «obrigado».',
  'Prepara um chá ou um café para alguém, sem que to peçam.',
  'Escreve três coisas boas que te aconteceram este ano.',
  'Dá um mimo extra ao teu patudo, ou a um animal da rua.',
  'Cumprimenta pelo nome, com um sorriso, o primeiro vizinho que vires.',
  'Faz as pazes com alguém, ou manda aquele «desculpa» que estava guardado.',
  'Desliga o telemóvel uma hora e passa esse tempo com quem gostas.',
  'Deixa uma avaliação boa a um pequeno negócio de que gostes.',
  'Oferece uma flor à tua metade, a um amigo… ou a ti.',
  'Ajuda alguém com os sacos, com uma porta ou com uma escada.',
  'Partilha uma receita de família com alguém.',
  'Escreve um postal de Natal à mão e envia-o pelo correio.',
  'Elogia em voz alta o trabalho de um colega.',
  'Ouve alguém até ao fim, sem interromper nem olhar para o telemóvel.',
  'Ajuda quem está na rua: um gorro, luvas, comida quente, ou contribui para quem o faz.',
  'Surpreende alguém com um doce feito por ti.',
  'Liga a quem vai passar o Natal sozinho.',
  'Diz «gosto muito de ti» a quem precisa de o ouvir hoje.'
];
// sugestão de mensagem para o cartão de cada dia (a pessoa pode apagar e escrever a sua)
const ADV_MSG = [
  'Lembrei-me de ti hoje e fiquei com saudades. Quando é que nos vemos? 💛',
  'Só para te dizer: és das pessoas que tornam os meus dias melhores ✨',
  'Obrigado por estares sempre aí. A casa é mais bonita contigo 🏡',
  'Liguei-te só para ouvir a tua voz. Gosto muito de ti 💛',
  'Hoje deixei alguém passar à frente na fila. Um gesto pequeno, um sorriso grande 😊 Alinhas?',
  'Separei hoje uma coisa para doar. O Natal é mais bonito quando chega a todos 🎁 Fazes o mesmo?',
  'Obrigado por tudo o que fazes, mesmo quando ninguém repara. Eu reparo 🙏',
  'Hoje o café é por minha conta ☕ Só porque sim.',
  'Este ano tive coisas boas, e tu és uma delas 💛',
  'Hoje o meu patudo levou mimos a dobrar 🐾 Os teus também merecem!',
  'Bom dia, vizinho! Que tenhas um dia cheio de coisas boas 😊',
  'Desculpa por aquilo. Gosto muito de ti e não quero que nada fique entre nós 💛',
  'Desliguei o telemóvel para estar contigo. Esta hora é nossa ✨',
  'Hoje deixei uma avaliação de 5 estrelas a um negócio de que gosto. Os pequenos também merecem ⭐',
  'Uma flor para ti, só porque mereces 🌷',
  'Hoje ajudei alguém com os sacos. Pequenos gestos aquecem o inverno 🧣',
  'Vai aqui a receita lá de casa. Agora também é tua 🍲',
  'Um postal à moda antiga, escrito com carinho: Feliz Natal! 🎄',
  'Tenho de te dizer: fazes um trabalho incrível, e toda a gente devia saber 👏',
  'Estou aqui para te ouvir, sem pressa. Conta-me tudo 💛',
  'Este Natal ninguém devia passar frio. Ajudas-me a ajudar? 🧤',
  'Fiz um doce a pensar em ti. Passa cá para o provares 🍪',
  'Lembrei-me de ti. Este Natal não estás sozinho: estou aqui 💛',
  'Gosto muito de ti. Precisava de te dizer hoje ❤️'
];
const ADV_TOQUE = [
  ['Faz isto logo de manhã: ninguém tem a tua energia.', 'Lidera pelo exemplo e arrasta alguém contigo.'],
  ['Junta-lhe um toque de conforto: um doce, um chá, uma manta.', 'Faz com calma e carinho, como só tu sabes.'],
  ['Usa as palavras: uma mensagem tua muda o dia de alguém.', 'Conta a ideia a alguém e espalha-a.'],
  ['Começa por casa: quem te está perto merece primeiro.', 'Deixa o coração falar: é o teu superpoder.'],
  ['Faz com brilho: um gesto teu aquece a sala inteira.', 'Hoje dá o palco a outra pessoa.'],
  ['Repara no pormenor que mais ninguém vê.', 'Ajudar de forma prática é a tua magia.'],
  ['Faz alguém sentir-se bonito e em paz.', 'Junta duas pessoas que andavam afastadas.'],
  ['Faz em segredo: o mistério torna-o especial.', 'Vai a fundo: uma conversa verdadeira vale ouro.'],
  ['Leva o teu espírito de aventura: surpreende!', 'Partilha o teu otimismo com quem anda em baixo.'],
  ['Cumpre até ao fim: és de confiança.', 'Um gesto discreto e firme diz muito de ti.'],
  ['Pensa em quem ninguém se lembra.', 'Faz diferente: um gesto original fica na memória.'],
  ['Segue a intuição: vais saber a quem o fazer.', 'A tua ternura é o melhor presente.']
];
// posições na árvore (caixa 360×470): topo = dia 24; filas de 2 a 6 estrelas; tronco com 3
const ADV_POS = (() => { const P = [[180, 52]], rows = [2, 3, 4, 5, 6]; rows.forEach((n, r) => { const y = 112 + r * 56, w = 34 + r * 31.5; for (let i = 0; i < n; i++) P.push([180 - w + 2 * w * i / (n - 1), y]); }); P.push([180, 390], [158, 428], [202, 428]); return P; })();
// que dia fica em que estrela (o 24 é sempre o topo; os outros espalhados, sempre da mesma maneira)
const ADV_DAY = (() => { const r = seeded('advento'), d = []; for (let i = 1; i <= 23; i++) d.push(i); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return [24, ...d]; })();
const ADV_EDGES = (() => { const E = [], row = [[0], [1, 2], [3, 4, 5], [6, 7, 8, 9], [10, 11, 12, 13, 14], [15, 16, 17, 18, 19, 20]];
  row.forEach((R, k) => { for (let i = 0; i + 1 < R.length; i++) E.push([R[i], R[i + 1]]); if (k) { E.push([row[k - 1][0], R[0]], [row[k - 1][row[k - 1].length - 1], R[R.length - 1]]); } });
  E.push([17, 21], [18, 21], [21, 22], [21, 23], [22, 23]); return E; })();
const advKey = () => 'ceu_advento_' + todayStr().slice(0, 4);
function advSt() { try { return JSON.parse(localStorage.getItem(advKey()) || '{}'); } catch (e) { return {}; } }
function advSave(s) { try { localStorage.setItem(advKey(), JSON.stringify(s)); } catch (e) { } }
function advToday() { const d = todayStr(); return d.slice(5, 7) === '12' ? +d.slice(8, 10) : 0; } // dia de dezembro (0 fora de dezembro)
const advSeason = () => { const d = todayStr().slice(5); return d >= '12-01' || d <= '01-06'; }; // o calendário fica visível até aos Reis
function advSign() { try { const me = P.get() || {}; return me.d ? sunSignAt(me.d, me.t, me.c) : -1; } catch (e) { return -1; } }
function advMaxDay() { const t = advToday(); return t ? Math.min(t, 24) : (advSeason() ? 24 : 0); }
// abre sozinho uma vez por dia, de 1 a 24 de dezembro, ao abrir a app
function adventAuto() { const t = advToday(); if (!t || t > 24) return false; const s = advSt(); if (s.seen === todayStr()) return false; s.seen = todayStr(); advSave(s); openAdvent(); return true; }
function openAdvent(day) {
  let dlg = $('#advDlg'); if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'advDlg'; dlg.className = 'advdlg'; document.body.appendChild(dlg); }
  const s = advSt(), max = advMaxDay(), open = s.open || {}, done = s.done || {}, nOpen = Object.keys(open).length, nDone = Object.keys(done).length;
  const lit = i => !!open[ADV_DAY[i]];
  const lines = ADV_EDGES.map(([a, b]) => `<line x1="${ADV_POS[a][0]}" y1="${ADV_POS[a][1]}" x2="${ADV_POS[b][0]}" y2="${ADV_POS[b][1]}" class="${lit(a) && lit(b) ? 'on' : ''}"/>`).join('');
  const stars = ADV_POS.map(([x, y], i) => { const d = ADV_DAY[i], st = done[d] ? 'done' : open[d] ? 'open' : d <= max ? (d === advToday() ? 'today' : 'past') : 'lock', R = i === 0 ? 17 : 13;
    return `<g class="advs ${st}" data-d="${d}" transform="translate(${x} ${y})"><circle r="${R + 9}" class="halo"/><path d="${advStarPath(R)}" class="pt"/>${advCaps(R, i)}<text y="${R + 17}" class="n">${d}</text></g>`; }).join('');
  dlg.innerHTML = `<button class="tx" id="advX" aria-label="Fechar">✕</button><div class="advhd"><small>CÉU DE HOJE</small><h2>🎄 Céu do Advento</h2><p>${advToday() && advToday() <= 24 ? 'Toca na estrela de hoje: cada uma traz um gesto para deixar o dia de alguém mais bonito.' : advToday() > 24 || !advToday() ? 'A tua árvore de estrelas deste Natal.' : ''}</p></div>
    <svg class="advsvg" viewBox="0 0 360 470" role="img" aria-label="Árvore de estrelas"><g class="ln">${lines}</g>${stars}</svg>
    <div class="advbar">⭐ ${nOpen} de 24 estrelas abertas · 💛 ${nDone} ${nDone === 1 ? 'gesto feito' : 'gestos feitos'}${nOpen ? '<br><button class="btn" id="advReel">🎬 Partilhar a minha árvore (reel)</button>' : ''}</div><div id="advCard"></div><canvas class="advsnow" aria-hidden="true"></canvas>`;
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; $('#advX').onclick = () => dlg.close(); advSnow(dlg);
  if ($('#advReel')) $('#advReel').onclick = advReel;
  dlg.querySelectorAll('.advs').forEach(g => g.onclick = () => { const d = +g.dataset.d; if (d > max) { toast(`🎁 Esta estrela abre no dia ${d} de dezembro.`); return; } advOpenDay(d, g); });
  if (day) { advCard(day); if (day === 24 || advToday() > 24) advFinal(true); } else if (nOpen && (advToday() > 24 || !advToday())) advFinal();
}
function advStarPath(R) { let p = ''; for (let k = 0; k < 10; k++) { const r = k % 2 ? R * .45 : R, a = -Math.PI / 2 + k * Math.PI / 5; p += (k ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); } return p + 'Z'; }
function advOpenDay(d, g) {
  const s = advSt(); s.open = s.open || {}; const novo = !s.open[d]; s.open[d] = 1; advSave(s); advRing();
  if (novo && g) { g.classList.add('burst'); setTimeout(() => openAdvent(d), 650); } else openAdvent(d);
}
function advCard(d) {
  const s = advSt(), si = advSign(), feito = !!(s.done || {})[d], g = ADV_GESTOS[d - 1], toq = si >= 0 ? ADV_TOQUE[si][d % 2] : '';
  $('#advCard').innerHTML = `<div class="advcard"><small>⭐ Estrela do dia ${d}</small><h3>${esc(g)}</h3>${si >= 0 ? `<p class="advt"><b>O teu toque de ${SIGNS[si].n} ${SG(si)}:</b> ${esc(toq)}</p>` : '<p class="note">Põe a tua data no perfil e cada estrela traz também o toque do teu signo.</p>'}
    <div class="drow advbtns"><button class="btn${feito ? '' : ' main'}" id="advDone">${feito ? '💛 Feito! (tocar para desmarcar)' : '✓ Já fiz'}</button><button class="btn" id="advMsg">💌 Enviar cartão</button><button class="btn" id="advSh">📤 Desafiar alguém</button></div></div>`;
  $('#advMsg').onclick = () => advCompose(d);
  $('#advDone').onclick = () => { const t = advSt(); t.done = t.done || {}; if (t.done[d]) delete t.done[d]; else { t.done[d] = 1; toast('💛 Que bonito! Mais uma estrela a brilhar.'); } advSave(t); openAdvent(d); };
  $('#advSh').onclick = () => { const txt = `🎄 O meu gesto de Natal de hoje (estrela ${d}): ${g}\nAlinhas? Abre o teu Céu do Advento em ${APP_URL} ✨`; (async () => { try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { if (e && e.name === 'AbortError') return; } copyAny(txt); })(); };
  setTimeout(() => { const c = $('#advCard'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
}
// cartão de Natal: mensagem sugerida (editável), pré-visualização e envio (WhatsApp ou outra app); enviar conta como gesto feito
function advCompose(d) {
  const me = (P.get() || {}).name || '', first = me.split(' ')[0] || '';
  $('#advCard').innerHTML = `<div class="advcard"><small>💌 Cartão da estrela ${d}</small><p class="advt">Deixámos uma sugestão: muda-a à vontade ou escreve a tua.</p>
    <textarea id="advTxt" rows="4" maxlength="220">${esc(ADV_MSG[d - 1])}</textarea><input id="advDe" maxlength="24" placeholder="Assinatura (opcional)" value="${esc(first)}">
    <img id="advPrev" alt="Pré-visualização do cartão" class="advprev"><div class="drow"><button class="btn main" id="advSend">📲 Enviar o cartão</button><button class="btn" id="advBack">↩ Voltar</button></div></div>`;
  let tm = 0; const upd = () => { clearTimeout(tm); tm = setTimeout(async () => { await fontsReady(); $('#advPrev').src = advCardImg(d, $('#advTxt').value, $('#advDe').value).toDataURL('image/jpeg', .85); }, 200); };
  $('#advTxt').oninput = upd; $('#advDe').oninput = upd; upd(); $('#advBack').onclick = () => advCard(d);
  $('#advSend').onclick = async () => { const txt = $('#advTxt').value.trim(); if (!txt) { toast('Escreve uma mensagem primeiro 💌'); return; } await fontsReady(); const c = advCardImg(d, txt, $('#advDe').value);
    await shareCanvases([{ c, name: 'cartao-de-natal' }], `${txt}\n\n🎄 Feito no Céu do Advento: ${APP_URL}`); const t = advSt(); t.done = t.done || {}; if (!t.done[d]) { t.done[d] = 1; advSave(t); toast('💛 Cartão enviado: gesto feito!'); } openAdvent(d); };
  setTimeout(() => { const c = $('#advCard'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
}
function advCardImg(d, txt, de) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 1350); g.addColorStop(0, '#1d2a5a'); g.addColorStop(1, '#070b1c'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  const r = seeded('cartao' + d); x.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 110; k++) { x.beginPath(); x.arc(r() * 1080, r() * 1350, .8 + r() * 2.6, 0, 6.283); x.fill(); }
  const sc = 1.05, ox = 540 - 180 * sc, oy = 90; x.lineWidth = 2; x.strokeStyle = 'rgba(242,199,110,.55)'; ADV_EDGES.forEach(([a, b]) => { x.beginPath(); x.moveTo(ox + ADV_POS[a][0] * sc, oy + ADV_POS[a][1] * sc); x.lineTo(ox + ADV_POS[b][0] * sc, oy + ADV_POS[b][1] * sc); x.stroke(); });
  ADV_POS.forEach(([px, py], i) => { x.save(); x.translate(ox + px * sc, oy + py * sc); x.fillStyle = ADV_DAY[i] === d ? '#fff3c4' : '#f2c76e'; const R = (i === 0 ? 17 : 11) * sc * (ADV_DAY[i] === d ? 1.5 : 1); x.fill(new Path2D(advStarPath(R))); x.restore(); });
  x.fillStyle = 'rgba(10,14,36,.78)'; rr(x, 70, 640, 940, 560, 44); x.fill(); x.strokeStyle = 'rgba(242,199,110,.6)'; x.lineWidth = 3; rr(x, 70, 640, 940, 560, 44); x.stroke();
  x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '700 34px Cinzel'; x.fillText('FELIZ NATAL', 540, 715);
  let fs = 64, L; for (; fs >= 40; fs -= 4) { x.font = `700 ${fs}px "Cormorant Garamond"`; L = linesOf(x, String(txt || ''), 840); if (L.length * fs * 1.18 <= 340) break; } L = L.slice(0, 7);
  x.fillStyle = '#fff'; const y0 = 930 - (L.length - 1) * fs * 1.18 / 2; L.forEach((l, i) => x.fillText(l, 540, y0 + i * fs * 1.18));
  if ((de || '').trim()) { x.fillStyle = '#ffe9a8'; x.font = 'italic 600 44px "Cormorant Garamond"'; x.fillText('— ' + de.trim(), 540, 1150); }
  x.fillStyle = '#f2c76e'; x.font = '700 26px Cinzel'; x.fillText('CÉU DO ADVENTO · CEUDEHOJE.COM', 540, 1290); return c;
}
// anel dourado à volta do botão 🎄 enquanto a estrela de hoje não for aberta
function advRing() { try { const b = $('#advBtn'), t = advToday(); if (b) b.classList.toggle('advring', t >= 1 && t <= 24 && !(advSt().open || {})[t]); } catch (e) { } }
function advFinal(add) { const s = advSt(), o = Object.keys(s.open || {}).length, n = Object.keys(s.done || {}).length;
  const h = `<div class="advcard"><small>🎄 Feliz Natal!</small><h3>Em dezembro abriste ${o} de 24 estrelas${n ? ` e fizeste ${n} ${n === 1 ? 'gesto' : 'gestos'} de Natal` : ''}.</h3><p class="advt">Cada estrela acesa foi um bocadinho de luz no dia de alguém. Obrigado ✨</p><div class="drow"><button class="btn main" id="advReel2">🎬 Partilhar a minha árvore (reel)</button></div></div>`;
  const c = $('#advCard'); if (add) c.insertAdjacentHTML('beforeend', h); else c.innerHTML = h; $('#advReel2').onclick = advReel; }
// neve nas pontas das estrelas: vai crescendo ao longo de dezembro
function advCaps(R, i) { const t = advToday() || 24, k = .45 + .55 * Math.min(t, 24) / 24, dl = (i * 37 % 23) / 10, f = (x, y, rx, ry) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(rx * k).toFixed(1)}" ry="${(ry * k).toFixed(1)}" class="cap" style="animation-delay:${dl}s"/>`;
  return f(0, -R + 1.2, R * .32, R * .17) + f(-R * .9, -R * .28, R * .22, R * .12) + f(R * .9, -R * .28, R * .22, R * .12); }
// neve a cair devagar atrás das estrelas (leve: ~70 flocos, pára quando a janela fecha)
function advSnow(dlg) {
  const cv = dlg.querySelector('.advsnow'); if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return; const x = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
  let W = 0, H = 0; const fit = () => { W = dlg.clientWidth; H = Math.max(dlg.scrollHeight, dlg.clientHeight); cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px'; x.setTransform(dpr, 0, 0, dpr, 0, 0); }; fit();
  const F = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .7 + Math.random() * 1.9, v: .18 + Math.random() * .45, a: Math.random() * 6.28, s: .3 + Math.random() * .7 }));
  const flake = (f) => { if (f.r < 1.8) { x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill(); return; } x.save(); x.translate(f.x, f.y); x.rotate(f.a); x.beginPath(); for (let k = 0; k < 6; k++) { x.moveTo(0, 0); x.lineTo(0, -f.r * 1.7); x.rotate(Math.PI / 3); } x.stroke(); x.restore(); };
  cancelAnimationFrame(dlg._snow); const tick = () => { if (!dlg.open || !dlg.contains(cv)) return; if (cv.height !== Math.round(Math.max(dlg.scrollHeight, dlg.clientHeight) * dpr)) fit();
    x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.85)'; x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = .8;
    F.forEach(f => { f.y += f.v; f.a += .01; f.x += Math.sin(f.a) * f.s * .3; if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; } flake(f); }); dlg._snow = requestAnimationFrame(tick); }; tick();
}
// reel da árvore: as estrelas abertas acendem-se pela ordem dos dias, com neve, e o resumo no fim
async function advReel() {
  const s = advSt(), open = s.open || {}, done = s.done || {}, days = Object.keys(open).map(Number).sort((a, b) => a - b), o = days.length, n = Object.keys(done).length; if (!o) return;
  const b = reelBusy(); try { await fontsReady(); const W = 1080, H = 1920, sc = 2.55, ox = 540 - 180 * sc, oy = 470, idx = d => ADV_DAY.indexOf(d), P = i => [ox + ADV_POS[i][0] * sc, oy + ADV_POS[i][1] * sc];
    const flakes = Array.from({ length: 140 }, (_, k) => ({ x: (k * 977) % W, y: (k * 613) % H, r: 1.5 + (k % 5), v: 1.2 + (k % 7) * .35, a: k }));
    const T1 = 1.2, step = Math.min(.42, 5.2 / o), Tend = T1 + o * step;
    const draw = (x, t) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d2a5a'); g.addColorStop(1, '#070b1c'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(255,255,255,.8)'; flakes.forEach(f => { const yy = (f.y + t * 60 * f.v) % (H + 20), xx = f.x + Math.sin(f.a + t * 1.3) * 18; x.beginPath(); x.arc(xx, yy, f.r * .9, 0, 6.283); x.fill(); });
      x.textAlign = 'center'; x.fillStyle = '#f2c76e'; x.font = '700 40px Cinzel'; x.fillText('CÉU DE HOJE', 540, 210); x.fillStyle = '#fff'; x.font = '700 92px "Cormorant Garamond"'; x.fillText('O meu Céu do Advento', 540, 320);
      const litAt = d => T1 + days.indexOf(d) * step, isLit = d => open[d] && t >= litAt(d);
      x.lineWidth = 4; ADV_EDGES.forEach(([a, c]) => { const A = P(a), C = P(c), on = isLit(ADV_DAY[a]) && isLit(ADV_DAY[c]); x.strokeStyle = on ? 'rgba(242,199,110,.9)' : 'rgba(255,255,255,.12)'; x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(C[0], C[1]); x.stroke(); });
      ADV_POS.forEach((_, i) => { const d = ADV_DAY[i], [px, py] = P(i), R = (i === 0 ? 17 : 13) * sc, lit = isLit(d), pop = lit ? Math.min(1, (t - litAt(d)) / .35) : 0;
        if (lit) { const gl = x.createRadialGradient(px, py, 0, px, py, R * 2.2); gl.addColorStop(0, done[d] ? 'rgba(255,224,138,.55)' : 'rgba(242,199,110,.35)'); gl.addColorStop(1, 'rgba(242,199,110,0)'); x.fillStyle = gl; x.beginPath(); x.arc(px, py, R * 2.2, 0, 6.283); x.fill(); }
        x.save(); x.translate(px, py); x.scale(1 + .5 * Math.sin(Math.PI * pop), 1 + .5 * Math.sin(Math.PI * pop)); x.fillStyle = lit ? (done[d] ? '#ffe08a' : '#f2c76e') : 'rgba(255,255,255,.18)'; x.fill(new Path2D(advStarPath(R))); x.restore(); });
      const e = Math.max(0, Math.min(1, (t - Tend - .3) / .6)); if (e > 0) { x.save(); x.globalAlpha = e; x.fillStyle = '#fff'; x.font = '700 64px "Cormorant Garamond"'; x.fillText(`⭐ ${o} ${o === 1 ? 'estrela aberta' : 'estrelas abertas'}`, 540, 1690); x.fillStyle = '#ffe9a8'; x.font = '600 46px Manrope'; x.fillText(n ? `💛 ${n} ${n === 1 ? 'gesto' : 'gestos'} de Natal feitos` : 'Um gesto de Natal por dia', 540, 1770); x.restore(); }
      brandFoot(x, W, H); };
    const r = await recordAnim(draw, Tend + 3.2, W, H, b, '🎬 A criar o reel…');
    if (r) showReel(r, `🎄 O meu Céu do Advento: ${o} ${o === 1 ? 'estrela aberta' : 'estrelas abertas'}${n ? ` e ${n} ${n === 1 ? 'gesto' : 'gestos'} de Natal` : ''} em dezembro ✨\nUma estrela por dia, um gesto para deixar o dia de alguém mais bonito. Abre o teu em ceudehoje.com\n\n#natal #advento #signos #astrologia #ceudehoje`, 'ceu-do-advento');
  } finally { b.remove(); }
}

// ---------- divulgação nas redes (robô): reel do Advento e story do gesto do dia ----------
function advScene(x, t, o) { // o: { days:[...] acesas por ordem, done:{}, T1, step, title, sub }
  const W = 1080, H = 1920, sc = 2.55, ox = 540 - 180 * sc, oy = o.oy || 470, P = i => [ox + ADV_POS[i][0] * sc, oy + ADV_POS[i][1] * sc];
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d2a5a'); g.addColorStop(1, '#070b1c'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 140; k++) { const v = 1.2 + (k % 7) * .35, yy = ((k * 613) % H + t * 60 * v) % (H + 20), xx = (k * 977) % W + Math.sin(k + t * 1.3) * 18; x.beginPath(); x.arc(xx, yy, (1.5 + k % 5) * .9, 0, 6.283); x.fill(); }
  x.textAlign = 'center'; x.fillStyle = '#f2c76e'; x.font = '700 40px Cinzel'; x.fillText('CÉU DE HOJE', 540, 210); x.fillStyle = '#fff'; x.font = '700 92px "Cormorant Garamond"'; x.fillText(o.title, 540, 320);
  if (o.sub) { x.fillStyle = '#ffe9a8'; x.font = 'italic 600 46px "Cormorant Garamond"'; x.fillText(o.sub, 540, 390); }
  const litAt = d => o.T1 + o.days.indexOf(d) * o.step, isLit = d => o.days.includes(d) && t >= litAt(d), done = o.done || {};
  x.lineWidth = 4; ADV_EDGES.forEach(([a, c]) => { const A = P(a), C = P(c), on = isLit(ADV_DAY[a]) && isLit(ADV_DAY[c]); x.strokeStyle = on ? 'rgba(242,199,110,.9)' : 'rgba(255,255,255,.12)'; x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(C[0], C[1]); x.stroke(); });
  ADV_POS.forEach((_, i) => { const d = ADV_DAY[i], [px, py] = P(i), R = (i === 0 ? 17 : 13) * sc, lit = isLit(d), pop = lit ? Math.min(1, (t - litAt(d)) / .35) : 0;
    if (lit) { const gl = x.createRadialGradient(px, py, 0, px, py, R * 2.2); gl.addColorStop(0, done[d] ? 'rgba(255,224,138,.55)' : 'rgba(242,199,110,.35)'); gl.addColorStop(1, 'rgba(242,199,110,0)'); x.fillStyle = gl; x.beginPath(); x.arc(px, py, R * 2.2, 0, 6.283); x.fill(); }
    x.save(); x.translate(px, py); const k = 1 + .5 * Math.sin(Math.PI * pop); x.scale(k, k); x.fillStyle = lit ? (done[d] ? '#ffe08a' : '#f2c76e') : 'rgba(255,255,255,.18)'; x.fill(new Path2D(advStarPath(R)));
    x.fillStyle = 'rgba(255,255,255,.9)'; [[0, -R + 3, R * .32, R * .16], [-R * .9, -R * .28, R * .2, R * .1], [R * .9, -R * .28, R * .2, R * .1]].forEach(([cx, cy, rx, ry]) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 6.283); x.fill(); }); x.restore(); });
}
// reel de divulgação: a árvore acende-se até ao dia de hoje e mostra o gesto do dia
async function advPromo() {
  await fontsReady(); const d = Math.min(Math.max(advToday(), 1), 24), days = Array.from({ length: d }, (_, i) => i + 1), g = ADV_GESTOS[d - 1], T1 = 1, step = Math.min(.35, 3.2 / d), Tg = T1 + d * step + .4;
  const draw = (x, t) => { advScene(x, t, { days, T1, step, title: 'Céu do Advento', sub: 'Uma estrela por dia até ao Natal' });
    const e = Math.max(0, Math.min(1, (t - Tg) / .6)); if (e > 0) { x.save(); x.globalAlpha = e; x.fillStyle = 'rgba(10,14,36,.82)'; rr(x, 70, 1540, 940, 270, 36); x.fill(); x.strokeStyle = 'rgba(242,199,110,.6)'; x.lineWidth = 3; rr(x, 70, 1540, 940, 270, 36); x.stroke();
      x.textAlign = 'center'; x.fillStyle = '#ffd98a'; x.font = '800 34px Manrope'; x.fillText(`⭐ GESTO DE HOJE · DIA ${d}`, 540, 1600); x.fillStyle = '#fff'; x.font = '700 50px "Cormorant Garamond"'; linesOf(x, g, 860).slice(0, 3).forEach((l, i) => x.fillText(l, 540, 1668 + i * 56)); x.restore(); }
    brandFoot(x, 1080, 1920); drawHook(x, t, HOOKS.advento, 1250); };
  const r = await recordAnim(draw, Tg + 5.5, 1080, 1920, null, '');
  return r ? { r, cap: `🎄 Céu do Advento: uma estrela por dia até ao Natal.\n\n⭐ Gesto de hoje (dia ${d}): ${g}\n\nCada estrela traz um gesto para deixar o dia de alguém mais bonito, e o toque do teu signo. Vamos espalhar o amor em dezembro? 💛\nAbre o teu na app Céu de Hoje: ceudehoje.com\n\n#natal #advento #signos #astrologia #bondade` } : null;
}
// story do gesto do dia (vídeo curto, sem texto na legenda)
async function advStory() {
  await fontsReady(); const d = Math.min(Math.max(advToday(), 1), 24), g = ADV_GESTOS[d - 1], days = Array.from({ length: d }, (_, i) => i + 1);
  const draw = (x, t) => { advScene(x, t, { days, T1: -99, step: 0, title: 'Gesto de Natal de hoje', sub: `Estrela ${d} de 24`, oy: 420 }); x.save(); x.globalAlpha = Math.min(1, t / .6);
    x.fillStyle = 'rgba(10,14,36,.85)'; rr(x, 60, 1460, 960, 330, 40); x.fill(); x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = '700 58px "Cormorant Garamond"'; linesOf(x, g, 880).slice(0, 3).forEach((l, i) => x.fillText(l, 540, 1550 + i * 64));
    x.fillStyle = '#ffd98a'; x.font = '700 36px Manrope'; x.fillText('Alinhas? Abre o teu Céu do Advento 🎄', 540, 1750); x.restore(); brandFoot(x, 1080, 1920); };
  return recordAnim(draw, 8, 1080, 1920, null, '');
}
