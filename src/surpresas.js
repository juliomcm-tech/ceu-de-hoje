// ===== Surpresas do robô: publicações inesperadas, 1 a 2 por semana, no lugar da publicação da noite =====
// Cada uma tem um começo de legenda único, para o robô medir qual resulta melhor (bot/run.mjs → FMT_OF).
const SURP = {
  animais: { cap: '🐾 Os signos como animais', kick: 'OS SIGNOS COMO', title: 'animais 🐾', pal: ['#2f8f6a', '#0a2018'], sets: [
    ['🐐 Cabra da montanha: salta tudo sem pensar', '🐈 Gato de sofá: não sai da manta', '🦜 Papagaio: fala, fala, fala', '🐢 Tartaruga: a casa vai sempre com ela', '🦚 Pavão: cauda aberta o dia todo', '🐜 Formiga: tudo arrumado em fila', '🦢 Cisne: elegante até a comer', '🐍 Cobra: calma… até deixar de estar', '🐎 Cavalo selvagem: ninguém o prende', '🦫 Castor: trabalha mesmo ao domingo', '🦉 Coruja: ideias às 3 da manhã', '🐬 Golfinho: a sonhar entre as ondas'],
    ['🐕 Cão atrás da bola, sem parar', '🐼 Panda: come, dorme, repete', '🐒 Macaco: nunca está quieto', '🐧 Pinguim: fiel à família para sempre', '🦁 Leão, claro. Nem havia dúvida', '🐝 Abelha: produtiva e perfeccionista', '🦩 Flamingo: pose perfeita numa perna só', '🐈‍⬛ Gato preto: misterioso e ofendido', '🦅 Águia: sempre a voar para longe', '🐐 Cabra-montesa: sobe a qualquer cume', '🦄 Unicórnio: não há outro igual', '🐠 Peixinho: já se esqueceu do que ia fazer']] },
  cao: { cap: '🐶 O horóscopo de hoje, escrito pelo cão', kick: 'O HORÓSCOPO DE HOJE', title: 'escrito pelo cão 🐶', pal: ['#b07a3a', '#201206'], sets: [
    ['Corres atrás de três bolas ao mesmo tempo. Ganhas todas.', 'Mereces 3 biscoitos. Exige-os com o olhar.', 'Ladras a tudo o que mexe. E ao que não mexe.', 'Dormes na cama dos humanos. Eles fingem que não deixam.', 'Na rua vão dizer que és lindo. Têm razão.', 'Mudaram a tua manta de sítio. Inaceitável.', 'Dás a pata a toda a gente. Diplomacia acima de tudo.', 'Sabes onde está escondido o chouriço. Aguardas.', 'O passeio de hoje vai ser o melhor da tua vida (como todos).', 'Guardas a casa com seriedade. O carteiro que se cuide.', 'Inventas um caminho novo no passeio. Os humanos que te sigam.', 'Sonhas que estás a correr. As patas mexem a dormir.']] },
  gato: { cap: '🐈 O horóscopo de hoje, escrito pelo gato', kick: 'O HORÓSCOPO DE HOJE', title: 'escrito pelo gato 🐈', pal: ['#6a4ab0', '#120a24'], sets: [
    ['Atiras um copo da mesa só para ver o que acontece.', 'A tigela está meio vazia. É uma tragédia.', 'Miaus às 5 da manhã. Tens muito para contar.', 'Ficas ao colo até as pernas do humano adormecerem.', 'És o rei da casa. O humano é só o mordomo.', 'Passas 3 horas a lavar-te. Vale a pena.', 'Escolhes a caixa de cartão e não a cama de 40 euros.', 'Olhas fixamente para um canto vazio. Sabes coisas.', 'Fugiste para a varanda. Aventura!', 'Sobes ao ponto mais alto da casa. É o teu escritório.', 'Dormes de pernas para o ar. Ninguém percebe.', 'Caçaste um raio de sol. Foi lindo.']] },
  confissoes: { cap: '🙊 Confissões dos signos', kick: 'CONFISSÕES', title: 'dos signos 🙊', pal: ['#b0406a', '#200a14'], sets: [
    ['Já mandei a mensagem e só depois pensei.', 'Já fingi que estava doente para não sair do sofá.', 'Já troquei as mensagens de duas conversas.', 'Ainda guardo bilhetes de cinema de 2009.', 'Já tirei 47 selfies para publicar uma.', 'Já arrumei a gaveta da casa de outra pessoa.', 'Demorei 20 minutos a escolher um emoji.', 'Já vi a story e fingi que não vi.', 'Já marquei uma viagem sem ter dinheiro para ela.', 'Já respondi a emails de trabalho nas férias.', 'Já desliguei o telemóvel para ninguém me encontrar.', 'Já chorei com um anúncio de supermercado.']] },
  aviso: { cap: '⚠️ Comunicado do céu', pal: ['#c25a2a', '#1a0a06'], items: [
    ['⚠️', 'Comunicado oficial do céu', 'Hoje Mercúrio está ótimo. Não tens desculpa para aquela mensagem.'],
    ['🐈', 'Erro no sistema', 'O horóscopo de hoje foi escrito pelo gato. Diz apenas: «comida». Pedimos desculpa.'],
    ['🌙', 'Aviso da Lua', 'A Lua pede para não culpares os astros por tudo. Às vezes é mesmo do sono.'],
    ['🔄', 'Atualização do universo', 'O universo está a instalar atualizações. O teu dia pode reiniciar sozinho. Não desligues.'],
    ['💕', 'Comunicado de Vénus', 'Se visualizou e não respondeu, o problema não é astrológico.'],
    ['🪐', 'Aviso de Saturno', 'Aquela tarefa que adias desde março não se faz sozinha. Saturno está a ver.'],
    ['🍰', 'Boletim do céu', '80% de probabilidade de comeres um doce hoje. Os astros aprovam.'],
    ['🔥', 'Comunicado de Marte', 'Discutir no grupo da família não conta como exercício.'],
    ['🌕', 'Nota da Lua', 'A Lua está cheia… de paciência contigo. Respira.'],
    ['☀️', 'Aviso do Sol', 'Beber água também é autocuidado. O Sol agradece.']] },
  curiosidade: { cap: '🤯 Sabias que…', pal: ['#2a5ab0', '#060a1e'], items: [
    ['🪐', 'Em Vénus, o dia é mais longo que o ano', 'Vénus demora 243 dias a dar uma volta sobre si próprio, mas só 225 a dar a volta ao Sol.'],
    ['🌙', 'A Lua está a afastar-se de nós', 'Todos os anos fica cerca de 3,8 centímetros mais longe da Terra.'],
    ['☀️', 'A luz do Sol tem 8 minutos', 'A luz que te aquece agora saiu do Sol há cerca de 8 minutos e 20 segundos.'],
    ['🔄', 'Mercúrio retrógrado é uma ilusão', 'O planeta não anda para trás: só parece, visto da Terra, porque o ultrapassamos.'],
    ['🌗', 'Vemos sempre a mesma face da Lua', 'A Lua demora o mesmo tempo a girar sobre si e a dar a volta à Terra.'],
    ['🛁', 'Saturno flutuava numa banheira', 'É menos denso do que a água. Só falta uma banheira do tamanho certo.'],
    ['🎂', 'Um ano em Neptuno dura 165 anos', 'Desde que foi descoberto, em 1846, Neptuno só deu uma volta completa ao Sol.'],
    ['🌑', 'O eclipse é uma coincidência perfeita', 'O Sol é cerca de 400 vezes maior do que a Lua, mas está cerca de 400 vezes mais longe.'],
    ['🌪️', 'Júpiter tem uma tempestade maior que a Terra', 'A Grande Mancha Vermelha sopra há pelo menos 190 anos.'],
    ['⭐', 'A Estrela Polar não é a mais brilhante', 'A mais brilhante do céu noturno é Sírius. A Polar é famosa por estar quase parada sobre o norte.'],
    ['🌋', 'Marte tem o maior vulcão conhecido', 'O Monte Olimpo tem mais do dobro da altura do Evereste.']] },
  sorteio: { cap: '🎲 Sorteio do universo', pal: ['#c29a2a', '#1a1206'] } };
// escola de magia: aproveita a estreia da série (só ideias nossas: sem nomes de personagens, casas, feitiços nem imagens da marca)
SURP.magia = { cap: '🪄 Cada signo numa escola de magia', kick: 'CADA SIGNO NUMA', title: 'escola de magia 🪄', pal: ['#5a3a9a', '#0c0820'], q: 'E tu, que aluno eras? 🪄', extra: () => `📺 A série de Harry Potter já estreou! Já viste? Guarda-a na tua estante do Céu de Hoje: no fim de ${(new Date()).getFullYear() + ((new Date()).getMonth() === 11 ? 1 : 0)}, entra no resumo do teu ano, com os teus livros e viagens.\n\n(Brincadeira de fãs, sem ligação à série.)`, tags: '#harrypotter #hbomax #signos #astrologia #ceudehoje', sets: [['Partiu a varinha no primeiro dia. Foi sem querer.', 'Só foi pela comida do banquete.', 'Fala com os quadros nos corredores.', 'Já escreveu três cartas para casa.', 'Fez um feitiço só para ter mais luz.', 'Decorou o manual antes de as aulas começarem.', 'Demorou uma hora a escolher a varinha.', 'Encontrou a sala secreta. Não conta a ninguém.', 'Perdeu-se na floresta. Adorou.', 'Quer ser diretor até março.', 'Inventou um feitiço. Explodiu.', 'Adotou uma coruja e chora com ela.']] };
const SURP_K = Object.keys(SURP).filter(k => k !== 'magia');

async function surpresaMake(sub, ds) {
  await fontsReady(); ds = ds || todayStr(); const S = SURP[sub] || SURP.aviso, r = seeded('surp' + sub + ds), W = 1080, H = 1920;
  const bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H; bg(bgc.getContext('2d'), W, H, 'surp' + sub + ds, S.pal);
  const fade = (t, a, d = .6) => Math.max(0, Math.min(1, (t - a) / d)), F = (ctx, f) => { ctx.font = f; };
  const head = (ctx, t, kick, title) => { ctx.save(); ctx.globalAlpha = fade(t, .1); ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; F(ctx, '700 34px Cinzel'); ctx.fillText('✦ SURPRESA DO CÉU ✦', W / 2, 150); ctx.fillStyle = 'rgba(255,255,255,.85)'; F(ctx, '700 40px Cinzel'); ctx.fillText(kick, W / 2, 240); ctx.fillStyle = '#fff'; F(ctx, '800 76px Manrope'); ctx.fillText(title, W / 2, 330); ctx.restore(); };
  const foot = (ctx, t, a0, txt) => { const a = fade(t, a0, .7); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(10,8,30,.84)'; rr(ctx, 110, 1660, 860, 120, 60); ctx.fill(); ctx.strokeStyle = '#f2c76e'; ctx.lineWidth = 3; rr(ctx, 110, 1660, 860, 120, 60); ctx.stroke(); ctx.fillStyle = '#fff'; F(ctx, '800 44px Manrope'); ctx.fillText(txt, W / 2, 1735); ctx.restore(); };
  let draw, dur, cap;
  if (S.sets) { // grelha dos 12 signos, que aparecem um a um, devagar
    const L = S.sets[Math.floor(r() * S.sets.length)], cw = 300, chh = 285, gx = 30, x0 = (W - 3 * cw - 2 * gx) / 2, y0 = 420, STEP = .55, T0 = 1.2;
    dur = T0 + 12 * STEP + 6.5;
    draw = (ctx, t) => { ctx.drawImage(bgc, 0, 0); head(ctx, t, S.kick, S.title);
      for (let i = 0; i < 12; i++) { const a = fade(t, T0 + i * STEP, .5); if (a <= 0) continue; const x = x0 + (i % 3) * (cw + gx), y = y0 + Math.floor(i / 3) * (chh + 22) + (1 - a) * 24;
        ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(12,10,34,.78)'; rr(ctx, x, y, cw, chh, 28); ctx.fill(); ctx.strokeStyle = 'rgba(242,199,110,.45)'; ctx.lineWidth = 2; rr(ctx, x, y, cw, chh, 28); ctx.stroke();
        // signo numa só linha; nos animais, o animal em grande; texto maior para se ler bem no telemóvel
        ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; F(ctx, '700 28px Cinzel'); const nm = SIGNS[i].n.toUpperCase(), nw = ctx.measureText(nm).width; ctx.fillText(nm, x + cw / 2 + 17, y + 50); F(ctx, '34px "Noto Sans Symbols","Noto Sans Symbols 2","Segoe UI Symbol",sans-serif'); ctx.fillText(SIGNS[i].g + '\uFE0E', x + cw / 2 - nw / 2 - 8, y + 52);
        const em = sub === 'animais' ? (L[i].match(/^(\S+)\s/) || [])[1] : '', txt = em ? L[i].slice(em.length).trim() : L[i];
        if (em) { F(ctx, `60px ${EMOJI_F}`); ctx.fillText(em, x + cw / 2, y + 128); }
        ctx.fillStyle = '#fff'; F(ctx, "600 31px Manrope, sans-serif"); wrap(ctx, txt, x + cw / 2, y + (em ? 182 : 102), cw - 30, 37, em ? 3 : 5, 'center'); ctx.restore(); }
      foot(ctx, t, T0 + 12 * STEP + 1.2, S.q || (sub === 'confissoes' ? 'Qual é a tua? 🙊' : 'Qual é o teu? 👇')); brandFoot(ctx, W, H); };
    cap = `${S.cap}\n\n${SIGNS.map((s, i) => `${s.g} ${s.n}: ${L[i]}`).join('\n')}\n\n${S.q || (sub === 'confissoes' ? 'Qual é a tua? 🙊' : 'Acertámos no teu? 👇')}\n\n${S.extra ? S.extra() + '\n\n' : ''}✨ ceudehoje.com\n${S.tags || '#signos #astrologia #humor #ceudehoje'}`;
  } else if (sub === 'sorteio') { // roleta de signos que abranda até parar no signo da sorte
    const k = Math.floor(r() * 12), T1 = 1.6, T2 = 6.4; dur = 13.5;
    draw = (ctx, t) => { ctx.drawImage(bgc, 0, 0); head(ctx, t, 'O UNIVERSO ESCOLHEU', 'um signo à sorte 🎲');
      const p = Math.max(0, Math.min(1, (t - T1) / (T2 - T1))), turns = 36 + k, pos = t < T1 ? 0 : Math.floor((1 - Math.pow(1 - p, 3)) * turns), cur = t >= T2 ? k : pos % 12, done = t >= T2, pop = done ? 1 + .18 * Math.exp(-(t - T2) * 4) * Math.cos((t - T2) * 14) : 1;
      ctx.save(); ctx.textAlign = 'center'; ctx.globalAlpha = fade(t, .6); ctx.fillStyle = done ? 'rgba(242,199,110,.16)' : 'rgba(255,255,255,.07)'; ctx.beginPath(); ctx.arc(W / 2, 820, 260, 0, 7); ctx.fill(); ctx.strokeStyle = '#f2c76e'; ctx.lineWidth = 6; ctx.stroke();
      ctx.translate(W / 2, 820); ctx.scale(pop, pop); ctx.fillStyle = '#f2c76e'; F(ctx, '230px "Noto Sans Symbols","Noto Sans Symbols 2","Segoe UI Symbol",sans-serif'); ctx.fillText(SIGNS[cur].g + '\uFE0E', 0, 80); ctx.restore();
      ctx.save(); ctx.textAlign = 'center'; ctx.globalAlpha = done ? fade(t, T2, .5) : fade(t, .6) * .7; ctx.fillStyle = '#fff'; F(ctx, '800 84px Manrope'); ctx.fillText(SIGNS[cur].n, W / 2, 1200);
      if (done) { ctx.globalAlpha = fade(t, T2 + .6, .6); F(ctx, '600 44px Manrope'); ctx.fillStyle = '#f2c76e'; ctx.fillText('tem o dia mais bonito de hoje 🍀', W / 2, 1290); ctx.fillStyle = 'rgba(255,255,255,.85)'; F(ctx, '500 36px Manrope'); wrap(ctx, 'Não saíste? Amanhã pode ser o teu dia 👀', W / 2, 1420, 880, 48, 2, 'center'); }
      ctx.restore(); foot(ctx, t, T2 + 2.4, 'Qual é o teu signo? 💛'); brandFoot(ctx, W, H); };
    cap = `${S.cap}: hoje o universo tirou um signo à sorte e calhou a… ${SIGNS[k].g} ${SIGNS[k].n}! 🍀\n\nNão saíste? Amanhã pode ser o teu dia 👀\nConheces alguém de ${SIGNS[k].n}? Hoje é o dia dessa pessoa 💛\n\n✨ ceudehoje.com\n#signos #astrologia #sorte #ceudehoje`;
  } else { // cartão único: comunicado ou curiosidade
    const it = S.items[Math.floor(r() * S.items.length)], cur = sub === 'curiosidade'; dur = 12;
    const mc = document.createElement('canvas').getContext('2d'), nl = (txt, f) => { mc.font = f; let n = 1, line = ''; for (const w of txt.split(' ')) { const tt = line ? line + ' ' + w : w; if (mc.measureText(tt).width > 840 && line) { n++; line = w; } else line = tt; } return n; }, BH = 110 + nl(it[1], '800 56px Manrope, sans-serif') * 66 + 50 + nl(it[2], '500 44px Manrope, sans-serif') * 58 + 40;
    draw = (ctx, t) => { ctx.drawImage(bgc, 0, 0); head(ctx, t, cur ? 'SABIAS QUE…' : 'ÚLTIMA HORA', cur ? 'o céu é incrível 🤯' : 'aviso dos astros 📣');
      const a = fade(t, .9, .7), bob = Math.sin(t * 1.6) * 10; ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; F(ctx, `200px ${EMOJI_F}`); ctx.fillText(it[0], W / 2, 760 + bob); ctx.restore();
      ctx.save(); ctx.globalAlpha = fade(t, 1.8, .7); ctx.fillStyle = 'rgba(12,10,34,.82)'; rr(ctx, 80, 880, 920, BH, 40); ctx.fill(); ctx.strokeStyle = '#f2c76e'; ctx.lineWidth = 3; rr(ctx, 80, 880, 920, BH, 40); ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; F(ctx, "800 56px Manrope, sans-serif"); const yb = wrap(ctx, it[1], W / 2, 990, 840, 66, 3, 'center'); ctx.globalAlpha = fade(t, 3, .8); ctx.fillStyle = '#fff'; F(ctx, "500 44px Manrope, sans-serif"); wrap(ctx, it[2], W / 2, yb + 50, 840, 58, 6, 'center'); ctx.restore();
      foot(ctx, t, 8, cur ? 'Já sabias? 🤯' : 'Já te aconteceu? 😂'); brandFoot(ctx, W, H); };
    cap = `${S.cap} ${it[1]}${cur ? '' : ':'}\n\n${it[2]}\n\n${cur ? 'Já sabias? 🤯' : 'Já te aconteceu? 😂'}\n\n✨ ceudehoje.com\n#astrologia #signos #${cur ? 'curiosidades' : 'humor'} #ceudehoje`;
  }
  const rec = await recordAnim(draw, dur, W, H, null, ''); if (!rec) return null;
  const still = document.createElement('canvas'); still.width = W; still.height = H; draw(still.getContext('2d'), dur - .5);
  return { r: rec, cap, imgs: [still] };
}
