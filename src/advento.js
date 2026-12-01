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
    return `<g class="advs ${st}" data-d="${d}" transform="translate(${x} ${y})"><circle r="${R + 9}" class="halo"/><path d="${advStarPath(R)}" class="pt"/><text y="${R + 17}" class="n">${d}</text></g>`; }).join('');
  dlg.innerHTML = `<button class="tx" id="advX" aria-label="Fechar">✕</button><div class="advhd"><small>CÉU DE HOJE</small><h2>🎄 Céu do Advento</h2><p>${advToday() && advToday() <= 24 ? 'Toca na estrela de hoje: cada uma traz um gesto para deixar o dia de alguém mais bonito.' : advToday() > 24 || !advToday() ? 'A tua árvore de estrelas deste Natal.' : ''}</p></div>
    <svg class="advsvg" viewBox="0 0 360 470" role="img" aria-label="Árvore de estrelas"><g class="ln">${lines}</g>${stars}</svg>
    <div class="advbar">⭐ ${nOpen} de 24 estrelas abertas · 💛 ${nDone} gestos feitos</div><div id="advCard"></div>`;
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; $('#advX').onclick = () => dlg.close();
  dlg.querySelectorAll('.advs').forEach(g => g.onclick = () => { const d = +g.dataset.d; if (d > max) { toast(`🎁 Esta estrela abre no dia ${d} de dezembro.`); return; } advOpenDay(d, g); });
  if (day) advCard(day); else if (nOpen && advToday() > 24) advFinal();
}
function advStarPath(R) { let p = ''; for (let k = 0; k < 10; k++) { const r = k % 2 ? R * .45 : R, a = -Math.PI / 2 + k * Math.PI / 5; p += (k ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); } return p + 'Z'; }
function advOpenDay(d, g) {
  const s = advSt(); s.open = s.open || {}; const novo = !s.open[d]; s.open[d] = 1; advSave(s);
  if (novo && g) { g.classList.add('burst'); setTimeout(() => openAdvent(d), 650); } else openAdvent(d);
}
function advCard(d) {
  const s = advSt(), si = advSign(), feito = !!(s.done || {})[d], g = ADV_GESTOS[d - 1], toq = si >= 0 ? ADV_TOQUE[si][d % 2] : '';
  $('#advCard').innerHTML = `<div class="advcard"><small>⭐ Estrela do dia ${d}</small><h3>${esc(g)}</h3>${si >= 0 ? `<p class="advt"><b>O teu toque de ${SIGNS[si].n} ${SG(si)}:</b> ${esc(toq)}</p>` : '<p class="note">Põe a tua data no perfil e cada estrela traz também o toque do teu signo.</p>'}
    <div class="drow"><button class="btn${feito ? '' : ' main'}" id="advDone">${feito ? '💛 Feito! (tocar para desmarcar)' : '✓ Já fiz este gesto'}</button><button class="btn" id="advSh">📤 Desafiar alguém</button></div></div>`;
  $('#advDone').onclick = () => { const t = advSt(); t.done = t.done || {}; if (t.done[d]) delete t.done[d]; else { t.done[d] = 1; toast('💛 Que bonito! Mais uma estrela a brilhar.'); } advSave(t); openAdvent(d); };
  $('#advSh').onclick = () => { const txt = `🎄 O meu gesto de Natal de hoje (estrela ${d}): ${g}\nAlinhas? Abre o teu Céu do Advento em ${APP_URL} ✨`; (async () => { try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { if (e && e.name === 'AbortError') return; } copyAny(txt); })(); };
  setTimeout(() => { const c = $('#advCard'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
}
function advFinal() { const s = advSt(), n = Object.keys(s.done || {}).length; $('#advCard').innerHTML = `<div class="advcard"><small>🎄 Feliz Natal!</small><h3>${n ? `Fizeste ${n} ${n === 1 ? 'gesto' : 'gestos'} de Natal este ano.` : 'A tua árvore de estrelas deste ano.'}</h3><p class="advt">Cada estrela acesa foi um bocadinho de luz no dia de alguém. Obrigado ✨</p></div>`; }
