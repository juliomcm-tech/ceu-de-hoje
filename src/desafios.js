// ---------- Desafios para o robô e o estúdio: pergunta do signo (quarta), revelação com estatísticas (quinta), enigmas e puzzles ----------
// Cada pergunta tem 4 respostas, uma por elemento (f = Fogo, t = Terra, a = Ar, w = Água). As letras A–D são baralhadas por pergunta.
const PERGUNTAS = [
  { q: 'É sábado e não tens planos. O que fazes?', f: 'Pego no carro e vou à aventura', t: 'Sofá, manta e comida boa', a: 'Ligo aos amigos e combino algo', w: 'Um filme que me faça chorar' },
  { q: 'Ganhaste 1000 € de surpresa. O que fazes?', f: 'Marco uma viagem hoje mesmo', t: 'Vai tudo para a poupança', a: 'Um curso ou um gadget novo', w: 'Um presente para quem amo' },
  { q: 'Alguém te dá uma notícia surpresa. Como reages?', f: 'Reajo logo, sem pensar', t: 'Peço detalhes antes de reagir', a: 'Conto logo a três pessoas', w: 'Fico a sentir tudo por dentro' },
  { q: 'Escolhe a tua casa de sonho.', f: 'Loft na cidade, sempre a mexer', t: 'Quinta com horta e lareira', a: 'Apartamento com vista e muita luz', w: 'Casa à beira-mar' },
  { q: 'Num jantar de grupo, tu és…', f: 'Quem anima a mesa', t: 'Quem escolheu o restaurante', a: 'Quem fala com toda a gente', w: 'Quem ouve os desabafos' },
  { q: 'Férias perfeitas?', f: 'Desporto radical e adrenalina', t: 'Hotel bom e boa comida', a: 'Uma cidade nova para explorar', w: 'Praia deserta e pôr do sol' },
  { q: 'Discutiste com alguém. E agora?', f: 'Digo tudo na hora', t: 'Espero e resolvo com calma', a: 'Falamos até chegar a acordo', w: 'Fico magoado em silêncio' },
  { q: 'Escolhe um superpoder.', f: 'Força sobre-humana', t: 'Nunca ficar doente', a: 'Teletransporte', w: 'Ler pensamentos' },
  { q: 'O despertador toca. O que fazes?', f: 'Salto da cama a correr', t: 'Rotina certinha, sem pressas', a: 'Vejo as mensagens logo', w: 'Mais cinco minutos… ou dez' },
  { q: 'Num livro, preferes…', f: 'Ação do princípio ao fim', t: 'Histórias reais e úteis', a: 'Mistério e enigmas', w: 'Um romance que aperta o coração' },
  { q: 'Primeiro encontro ideal?', f: 'Karting ou escalada', t: 'Jantar num sítio bom', a: 'Museu e conversa sem fim', w: 'Passeio ao luar' },
  { q: 'Ficaste sem bateria o dia todo. Como te sentes?', f: 'Ótimo, mais tempo para viver', t: 'Tinha uma bateria extra', a: 'Pânico: e as conversas?', w: 'Aproveito para estar comigo' },
  { q: 'Que animal levavas para casa?', f: 'Um cavalo', t: 'Um gato tranquilo', a: 'Um papagaio que fala', w: 'Um aquário com peixes' },
  { q: 'Num trabalho de grupo, tu…', f: 'Lidero sem me pedirem', t: 'Faço a parte difícil, bem feita', a: 'Dou as ideias', w: 'Mantenho o grupo unido' },
  { q: 'Escolhe uma bebida.', f: 'Algo picante, com gengibre', t: 'Um bom vinho tinto', a: 'Algo que nunca provei', w: 'Um chá quentinho' },
  { q: 'Recebes «Precisamos de falar». O que fazes?', f: 'Ligo já: o que se passa?', t: 'Respiro e espero pela conversa', a: 'Respondo com 5 perguntas', w: 'Imagino logo o pior' },
  { q: 'Domingo de chuva. Qual é o plano?', f: 'Vou correr à chuva', t: 'Cozinho algo demorado', a: 'Séries com o chat aberto', w: 'Janela, chuva e pensamentos' },
  { q: 'Que presente adoras receber?', f: 'Uma experiência emocionante', t: 'Algo útil e de qualidade', a: 'Um livro ou um jogo', w: 'Uma carta escrita à mão' },
  { q: 'Numa festa, onde estás?', f: 'Na pista de dança', t: 'Perto da comida', a: 'A circular entre grupos', w: 'Numa conversa profunda, num canto' },
  { q: 'Perdeste-te numa cidade nova. E agora?', f: 'Ótimo: aventura!', t: 'Abro o mapa e volto ao plano', a: 'Pergunto e faço um amigo', w: 'Sigo a intuição' },
  { q: 'O que te tira do sério?', f: 'Lentidão', t: 'Desperdício', a: 'Tédio', w: 'Indiferença' },
  { q: 'Escolhe uma estação do ano.', f: 'Verão', t: 'Outono', a: 'Primavera', w: 'Inverno' },
  { q: 'Se a tua vida fosse um filme, era…', f: 'De ação', t: 'Um drama histórico', a: 'Uma comédia inteligente', w: 'Um romance' },
  { q: 'Na cozinha, tu és…', f: 'Tudo em lume forte', t: 'A receita da avó, ao grama', a: 'Invento combinações novas', w: 'Cozinho para mimar os outros' },
  { q: 'Tens um dia livre a meio da semana. O que fazes?', f: 'Um passeio radical', t: 'Arrumo a casa e fico em paz', a: 'Almoço com amigos', w: 'Spa e descanso' },
  { q: 'Como escolhes um restaurante?', f: 'O primeiro que aparecer', t: 'O de sempre, que nunca falha', a: 'O que tem melhores críticas', w: 'O que tem melhor ambiente' },
  { q: 'Alguém está triste ao teu lado. O que fazes?', f: 'Levo-o a sair para espairecer', t: 'Resolvo-lhe um problema prático', a: 'Converso e dou conselhos', w: 'Abraço e fico em silêncio' },
  { q: 'Que música pões a tocar?', f: 'Rock bem alto', t: 'Fado ou os clássicos', a: 'Pop e novidades', w: 'Baladas' },
  { q: 'Uma viagem longa de carro. Tu…', f: 'Conduzo eu, e depressa', t: 'Paragens planeadas e lanche', a: 'Playlist e conversa sem parar', w: 'Janela e paisagem' },
  { q: 'O teu estilo de roupa?', f: 'Arrojado, cores fortes', t: 'Clássico e confortável', a: 'Depende do dia', w: 'Romântico e suave' },
  { q: 'Tens um problema. O que fazes?', f: 'Ataco-o de frente', t: 'Faço um plano passo a passo', a: 'Peço opiniões a toda a gente', w: 'Deixo amadurecer e sigo o coração' },
  { q: 'Escolhe uma cor.', f: 'Vermelho', t: 'Verde', a: 'Amarelo', w: 'Azul' },
  { q: 'Que desporto escolhes?', f: 'Futebol, com garra', t: 'Caminhada', a: 'Ténis ou padel', w: 'Natação' },
  { q: 'Como está a tua secretária?', f: 'Um caos criativo', t: 'Impecável', a: 'Cheia de notas coladas', w: 'Com fotos e velas' },
  { q: 'Num parque de diversões, vais primeiro…', f: 'À montanha-russa', t: 'Às farturas', a: 'Aos jogos de prémios', w: 'À roda gigante' },
  { q: 'O que te faz mais feliz?', f: 'Ganhar', t: 'Sentir-me seguro', a: 'Novidade', w: 'Amor' },
  { q: 'No grupo de WhatsApp, tu…', f: 'Respondo logo, em maiúsculas', t: 'Leio tudo e respondo pouco', a: 'Mando memes e áudios', w: 'Mando corações a todos' },
  { q: 'Como aprendes uma coisa nova?', f: 'Atiro-me e aprendo a fazer', t: 'Com um manual, passo a passo', a: 'Vídeos, podcasts e perguntas', w: 'Com alguém que me inspire' },
  { q: 'Escolhe uma sobremesa.', f: 'Chocolate picante', t: 'Arroz-doce', a: 'Uma que nunca provei', w: 'Mousse de chocolate' },
  { q: 'Onde vivias durante um ano?', f: 'Nova Iorque', t: 'Uma aldeia em Trás-os-Montes', a: 'Tóquio', w: 'Uma ilha nos Açores' },
  { q: 'Num jogo de tabuleiro, tu…', f: 'Jogo para ganhar', t: 'Sei as regras todas', a: 'Faço alianças', w: 'Deixo os outros ganhar' },
  { q: 'Depois de um dia difícil…', f: 'Treino até esquecer', t: 'Jantar bom e cama cedo', a: 'Desabafo com os amigos', w: 'Banho quente e música' },
  { q: 'Se fosses chefe, eras…', f: 'Exigente e motivador', t: 'Organizado e justo', a: 'Aberto a ideias novas', w: 'Protetor da equipa' },
  { q: 'Escolhe uma hora do dia.', f: 'Meio-dia', t: 'Manhã cedo', a: 'Fim de tarde', w: 'Meia-noite' },
  { q: 'Um amigo pede-te um conselho. Dizes…', f: '«Vai em frente!»', t: '«Vamos ver prós e contras»', a: '«Olha por outro ângulo»', w: '«O que sente o teu coração?»' },
  { q: 'O dinheiro serve para…', f: 'Gastar e aproveitar', t: 'Poupar', a: 'Aprender coisas novas', w: 'Partilhar' },
  { q: 'Que foto publicas mais?', f: 'Eu em ação', t: 'O prato do almoço', a: 'Uma frase que me fez pensar', w: 'Um pôr do sol' },
  { q: 'Está frio lá fora. Tu…', f: 'Saio na mesma', t: 'Sopa e lareira', a: 'Café com amigos', w: 'Manta e chocolate quente' },
  // época: dezembro e janeiro
  { m: [12], q: 'Na noite de Natal, tu…', f: 'Abro as prendas antes da hora', t: 'Garanto o bacalhau perfeito', a: 'Animo a conversa à mesa', w: 'Emociono-me com a família junta' },
  { m: [12], q: 'Escolhe uma prenda para ti.', f: 'Um salto de paraquedas', t: 'Um casaco de qualidade', a: 'Um livro surpresa', w: 'Um álbum de fotos da família' },
  { m: [12], q: 'A árvore de Natal ideal?', f: 'Luzes a piscar por todo o lado', t: 'Clássica, verde e dourada', a: 'Diferente todos os anos', w: 'Enfeites cheios de memórias' },
  { m: [12], q: 'O teu doce de Natal favorito?', f: 'Rabanadas acabadas de fazer', t: 'Bolo-rei, tradição é tradição', a: 'Um doce de outro país', w: 'A aletria da avó' },
  { m: [12], q: 'No amigo secreto, tu…', f: 'Compro na véspera, à pressa', t: 'Cumpro o valor ao cêntimo', a: 'Invento uma prenda original', w: 'Faço algo à mão' },
  { m: [12], q: 'Onde passas a passagem de ano?', f: 'Na festa, com fogo de artifício', t: 'Em casa, com os de sempre', a: 'Numa cidade nova', w: 'Na praia, a olhar o mar' },
  { m: [1], q: 'Uma resolução para este ano?', f: 'Fazer o que nunca tive coragem', t: 'Poupar e organizar a vida', a: 'Aprender uma língua nova', w: 'Estar mais com quem amo' },
  { m: [1], q: 'Janeiro chegou. A primeira coisa que fazes?', f: 'Ginásio logo no dia 1', t: 'O orçamento do ano', a: 'Marco uma viagem', w: 'Escrevo as minhas intenções' }
];
// «Que signo sou eu?»: [signo, pista 1, pista 2, pista 3] — a última pista é a mais fácil
const ENIGMAS = [
  [0, 'Chego sempre primeiro, até à fila do café.', 'Paciência? Já ouvi falar.', 'Abro o ano astrológico, na primavera.'],
  [0, 'Se me dizes que não consigo, já estou a fazer.', 'Sou de Fogo e regido por Marte.', 'O meu símbolo tem chifres.'],
  [1, 'Uma boa refeição resolve quase tudo.', 'Mudar de ideias? Só com muito tempo.', 'Sou de Terra e regido por Vénus.'],
  [1, 'O meu sofá conhece-me melhor que ninguém.', 'Teimoso? Prefiro «determinado».', 'Faço anos entre abril e maio.'],
  [2, 'Tenho 14 conversas abertas ao mesmo tempo.', 'Mudo de opinião… e às vezes volto à primeira.', 'Sou de Ar e o meu símbolo são dois.'],
  [2, 'Sei um bocadinho de tudo.', 'Nunca me aborreço: arranjo sempre assunto.', 'Faço anos entre maio e junho.'],
  [3, 'Guardo fotos de tudo e de todos.', 'Casa e família estão em primeiro lugar.', 'Sou regido pela Lua.'],
  [3, 'Por fora pareço duro, por dentro sou um doce.', 'Choro com anúncios na televisão.', 'Começo no solstício de verão.'],
  [4, 'Entro numa sala e toda a gente repara.', 'Sou generoso, mas gosto de aplausos.', 'Sou regido pelo Sol.'],
  [4, 'Tenho sempre o melhor ângulo para a foto.', 'Sou leal até ao fim aos meus.', 'Faço anos em pleno verão, entre julho e agosto.'],
  [5, 'Reparo naquela vírgula fora do sítio.', 'Tenho uma lista… para organizar as listas.', 'Sou de Terra e regido por Mercúrio.'],
  [5, 'Ajudo toda a gente, mas à minha maneira.', 'O pó não sobrevive perto de mim.', 'Faço anos entre agosto e setembro.'],
  [6, 'Demoro 20 minutos a escolher o restaurante.', 'Detesto discussões: quero toda a gente bem.', 'Começo no equinócio de outono.'],
  [6, 'Tenho bom gosto e não o escondo.', 'Sou de Ar e regido por Vénus.', 'O meu símbolo é o único que não é um ser vivo.'],
  [7, 'Sei os teus segredos, mas não conto os meus.', 'Perdoo… mas não esqueço.', 'Sou de Água e regido por Plutão.'],
  [7, 'Um olhar meu diz tudo.', 'Ou é tudo, ou é nada.', 'Faço anos entre outubro e novembro.'],
  [8, 'Tenho sempre a mala meio feita.', 'Digo o que penso, às vezes sem filtro.', 'Sou de Fogo e regido por Júpiter.'],
  [8, 'Otimismo é o meu segundo nome.', 'Adoro aprender e conhecer lugares novos.', 'O meu símbolo é um arqueiro.'],
  [9, 'Tenho um plano a 5 anos (e um plano B).', 'Pareço sério, mas o meu humor seco é ótimo.', 'Começo no solstício de inverno.'],
  [9, 'Subo devagar, mas chego sempre ao topo.', 'Sou de Terra e regido por Saturno.', 'O meu símbolo é uma cabra com cauda de peixe.'],
  [10, 'Sou amigo de toda a gente, mas preciso do meu espaço.', 'As minhas ideias só fazem sentido daqui a 10 anos.', 'Sou de Ar, apesar de o meu símbolo levar água.'],
  [10, 'Ser diferente é o meu normal.', 'Gosto de causas e de mudar o mundo.', 'Faço anos entre janeiro e fevereiro.'],
  [11, 'Passo metade do dia a sonhar acordado.', 'Sinto o que os outros sentem, sem me dizerem.', 'Sou o último signo do zodíaco.'],
  [11, 'A música certa faz-me chorar.', 'Sou de Água e regido por Neptuno.', 'O meu símbolo nada em duas direções.']
];
// «Encontra o…»: símbolos parecidos (procurar, no meio de, nomes)
const ENC_PAIRS = [['♏', '♍', 'Escorpião', 'Virgem'], ['♍', '♏', 'Virgem', 'Escorpião'], ['☿', '♀', 'Mercúrio', 'Vénus'], ['♀', '☿', 'Vénus', 'Mercúrio'], ['♄', '♃', 'Saturno', 'Júpiter'], ['♃', '♄', 'Júpiter', 'Saturno']];
const DES_T = ['pergunta', 'resposta', 'enigma', 'encontra', 'intruso'];
const EL_ICO = { fogo: '🔥', terra: '🌱', ar: '🌬️', agua: '💧' }, EL_DO = { fogo: 'do Fogo', terra: 'da Terra', ar: 'do Ar', agua: 'da Água' }, EL_COLR = { fogo: '#ff8a55', terra: '#8fd47f', ar: '#8fd0ff', agua: '#7a9dff' };
const EL_MEAN = { fogo: 'Energia, impulso e vontade de viver já.', terra: 'Conforto, segurança e coisas bem feitas.', ar: 'Curiosidade, ideias e boa conversa.', agua: 'Emoção, ligação e intuição.' };
const DZ_MOD = ['cardinais: abrem as estações do ano', 'fixos: estão no meio das estações', 'mutáveis: fecham as estações'];
const dzEase = x => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
function dzStride(n) { for (const s of [7, 11, 13, 17, 19, 23, 29]) { let a = s, b = n; while (b) [a, b] = [b, a % b]; if (a === 1) return s; } return 1; }
function dzShuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const dzWeek = d => Math.floor(noonJd(mondayOf(d)) / 7), dzDay = d => Math.round(noonJd(d));
// a pergunta da semana (a mesma de segunda a domingo: a revelação de quinta usa a pergunta de quarta)
function perguntaFor(d = todayStr()) {
  const wk = dzWeek(d), mo = +dayStr(noonJd(mondayOf(d)) + 2).slice(5, 7), S = PERGUNTAS.filter(p => p.m && p.m.includes(mo)), G = PERGUNTAS.filter(p => !p.m);
  const p = S.length ? S[wk % S.length] : G[(wk * dzStride(G.length)) % G.length], K = { fogo: 'f', terra: 't', ar: 'a', agua: 'w' };
  return { q: p.q, opts: dzShuffle(['fogo', 'terra', 'ar', 'agua'], seeded('pg' + p.q)).map((el, k) => ({ L: 'ABCD'[k], el, t: p[K[el]] })) };
}
function enigmaFor(d = todayStr()) { const n = ENIGMAS.length; return ENIGMAS[(dzDay(d) * dzStride(n)) % n]; }
function encontraFor(d = todayStr()) { const r = seeded('enc' + d), p = ENC_PAIRS[Math.floor(r() * ENC_PAIRS.length)], cols = 7, rows = 9; return { find: p[0], among: p[1], nf: p[2], na: p[3], cols, rows, k: Math.floor(r() * cols * rows) }; }
function intrusoFor(d = todayStr()) {
  const r = seeded('int' + d), all = SIGNS.map((_, i) => i);
  if (r() < .6) { const e = ['fogo', 'terra', 'ar', 'agua'][Math.floor(r() * 4)], grp = all.filter(i => SIGNS[i].el === e), out = all.filter(i => SIGNS[i].el !== e), odd = out[Math.floor(r() * out.length)];
    return { set: dzShuffle([...grp, odd], r), odd, why: `os outros três são de ${EL_N[e]} ${EL_ICO[e]} e ${SIGNS[odd].n} é de ${EL_N[SIGNS[odd].el]} ${EL_ICO[SIGNS[odd].el]}` }; }
  const m = Math.floor(r() * 3), grp = dzShuffle([m, m + 3, m + 6, m + 9], r).slice(0, 3), out = all.filter(i => i % 3 !== m), odd = out[Math.floor(r() * out.length)];
  return { set: dzShuffle([...grp, odd], r), odd, why: `os outros três são signos ${DZ_MOD[m]}` };
}
// lê a resposta de um comentário: a letra (A–D) e o signo, se a pessoa o disser
const DZ_SG = 'carneiro|aries|touro|gemeos|caranguejo|cancer|leao|virgem|balanca|libra|escorpiao|sagitario|capricornio|aquario|peixes';
function dzLetter(raw) {
  const s = String(raw || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
  let m = s.match(/(?:^|[^A-Za-z])([BCD])(?![A-Za-z])/); if (m) return m[1];
  if (new RegExp(`(?:^|[^a-z])a(?=\\s*$|\\s*[,.!;:)\\-–—/]|\\s+(?:e\\s+)?sou\\b|\\s+(?:${DZ_SG})\\b|\\s*\\p{Extended_Pictographic})`, 'iu').test(s)) return 'A';
  m = s.match(/(?:^|[^A-Za-z])([bcd])(?![A-Za-z])/); return m ? m[1].toUpperCase() : '';
}
function dzSign(raw) { const t = String(raw || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); let si = -1, at = 1e9; SIGN_RX.forEach((rx, i) => { const m = t.match(rx); if (m && m.index < at) { at = m.index; si = i; } }); return si; }
// conta as respostas dos comentários de quarta: por letra e, quando dizem o signo, por signo
function dzTally(answers) {
  const S = { n: 0, by: {}, signs: {} };
  (answers || []).forEach(a => { const L = dzLetter(a); if (!L) return; S.n++; S.by[L] = (S.by[L] || 0) + 1; const si = dzSign(a); if (si >= 0) { const o = S.signs[si] = S.signs[si] || {}; o[L] = (o[L] || 0) + 1; } });
  S.top = Object.entries(S.signs).map(([si, o]) => { const L = Object.keys(o).sort((x, y) => o[y] - o[x])[0]; return { si: +si, L, n: Object.values(o).reduce((a, b) => a + b, 0) }; }).sort((a, b) => b.n - a.n).slice(0, 4);
  return S;
}
// ---------- desenho (1080×1920; os mesmos quadros servem para o vídeo e para as imagens) ----------
function dzHead(ctx, kicker, title, y, fs) {
  ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 40px Cinzel'; ctx.fillText(kicker.toUpperCase(), 540, y); if (!title) return y;
  ctx.fillStyle = '#fff'; ctx.font = `700 ${fs}px "Cormorant Garamond"`; const L = linesOf(ctx, title, 920).slice(0, 4); L.forEach((l, i) => ctx.fillText(l, 540, y + 90 + i * fs * 1.1)); return y + 90 + (L.length - 1) * fs * 1.1;
}
function dzCount(ctx, t, t0, dur, x, y, R) {
  const p = (t - t0) / dur; if (p < 0 || p > 1) return; ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#f2c76e'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - p)); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = '800 76px Manrope'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(Math.max(1, Math.ceil(dur * (1 - p)))), x, y + 4); ctx.restore();
}
function dzFit(ctx, text, maxW, start, min, tpl) { const s = fitFont(ctx, text, maxW, start, min, tpl); ctx.font = tpl(s); let t = text; while (ctx.measureText(t).width > maxW && t.length > 4) t = t.slice(0, -2); return t === text ? t : t.trim() + '…'; }
function dzFoot(ctx, txt, y, e) { if (e <= 0) return; ctx.save(); ctx.globalAlpha = e; ctx.textAlign = 'center'; ctx.fillStyle = '#ffe9a8'; ctx.font = '700 50px Manrope'; ctx.fillText(txt, 540, y); ctx.restore(); }
// cada desafio: duração, onde fica o gancho, o quadro no tempo t (still = imagem sem resposta; ans = imagem com a resposta) e a legenda
function desafioSpec(kind, d = todayStr(), opt = {}) {
  const T = (still, ans, t, a, b) => (ans ? 1 : still ? 0 : dzEase((t - a) / (b || .5)));
  if (kind === 'pergunta') {
    const P = perguntaFor(d);
    return { dur: 12, hookY: 1480, cap: `🤔 Pergunta do signo: ${P.q}\n\n${P.opts.map(o => `${o.L}) ${o.t}`).join('\n')}\n\nQual escolhias tu? E achas que bate certo com o teu signo? Amanhã revelo o que cada escolha diz de ti ✨\n\n#signos #astrologia #horoscopo #zodiaco #desafio`,
      frame(ctx, t, still) { let y = dzHead(ctx, 'Pergunta do signo', P.q, 270, 68) + 120; const bh = 190, gap = 40;
        P.opts.forEach((o, k) => { const a = still ? 1 : dzEase((t - 1.2 - k * .8) / .45); if (a <= 0) return; const yy = y + k * (bh + gap) + (1 - a) * 60; ctx.save(); ctx.globalAlpha = a;
          ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(ctx, 90, yy, 900, bh, 36); ctx.fill(); ctx.strokeStyle = 'rgba(242,199,110,.55)'; ctx.lineWidth = 3; rr(ctx, 90, yy, 900, bh, 36); ctx.stroke();
          ctx.fillStyle = '#f2c76e'; ctx.beginPath(); ctx.arc(178, yy + bh / 2, 52, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#1b1030'; ctx.font = '800 56px Manrope'; ctx.textAlign = 'center'; ctx.fillText(o.L, 178, yy + bh / 2 + 20);
          ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.font = '600 44px Manrope'; const L = linesOf(ctx, o.t, 700).slice(0, 2); L.forEach((l, i) => ctx.fillText(l, 262, yy + bh / 2 + 16 + (i - (L.length - 1) / 2) * 54)); ctx.restore(); });
        const e = still ? 1 : dzEase((t - 5) / .6); dzFoot(ctx, 'Qual escolhias tu? 👇', 1650, e); if (e > 0) { ctx.save(); ctx.globalAlpha = e; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = 'italic 600 46px "Cormorant Garamond"'; ctx.fillText('E bate certo com o teu signo?', 540, 1722); ctx.restore(); } } };
  }
  if (kind === 'resposta') {
    const P = perguntaFor(d), S = dzTally(opt.answers), tot = S.n >= 3 ? S.n : 0, hl = tot ? S.top.filter(x => x.n >= 1) : [];
    const pct = L => Math.round(100 * (S.by[L] || 0) / (tot || 1));
    return { dur: 13, hookY: 1500, cap: `✨ A revelação: ${P.q}\n\n${P.opts.map(o => `${o.L}) ${o.t} → alma ${EL_DO[o.el].replace(/^d[oa] /, 'de ')} ${EL_ICO[o.el]}${tot ? ` (${pct(o.L)}%)` : ''}`).join('\n')}\n\n${EL_ICO.fogo} Fogo: ${EL_MEAN.fogo}\n${EL_ICO.terra} Terra: ${EL_MEAN.terra}\n${EL_ICO.ar} Ar: ${EL_MEAN.ar}\n${EL_ICO.agua} Água: ${EL_MEAN.agua}\n${hl.length ? `\nNos comentários: ${hl.map(x => `${SIGNS[x.si].n} → ${x.L}`).join(' · ')}\n` : ''}\nBateu certo contigo? 👀\n\n#signos #astrologia #horoscopo #zodiaco #desafio`,
      frame(ctx, t, still) { const y = dzHead(ctx, 'A revelação', P.q, 230, 52) + 80, bh = 250, gap = 26;
        P.opts.forEach((o, k) => { const a = still ? 1 : dzEase((t - 1 - k * 1.4) / .5); if (a <= 0) return; const yy = y + k * (bh + gap) + (1 - a) * 50; ctx.save(); ctx.globalAlpha = a;
          ctx.fillStyle = 'rgba(255,255,255,.09)'; rr(ctx, 70, yy, 940, bh, 34); ctx.fill(); ctx.fillStyle = EL_COLR[o.el]; rr(ctx, 70, yy, 14, bh, 7); ctx.fill();
          ctx.textAlign = 'left'; ctx.fillStyle = '#f2c76e'; ctx.font = '800 46px Manrope'; ctx.fillText(o.L, 112, yy + 64); ctx.fillStyle = '#fff'; ctx.fillText(dzFit(ctx, o.t, tot ? 650 : 790, 36, 26, s => `600 ${s}px Manrope`), 170, yy + 62);
          ctx.font = `46px ${EMOJI_F}`; ctx.fillText(EL_ICO[o.el], 110, yy + 136); ctx.fillStyle = EL_COLR[o.el]; ctx.font = '700 46px "Cormorant Garamond"'; ctx.fillText('Alma ' + EL_DO[o.el].replace(/^d[oa] /, 'de '), 178, yy + 134);
          ctx.fillStyle = '#eef'; ctx.font = '500 31px Manrope'; ctx.fillText(EL_MEAN[o.el], 112, yy + 186);
          ctx.fillStyle = 'rgba(255,255,255,.62)'; ctx.font = `500 28px Manrope,${SYMF}`; ctx.fillText(SIGNS.map((s, i) => [s, i]).filter(([s]) => s.el === o.el).map(([s, i]) => SG(i) + ' ' + s.n).join('   '), 112, yy + 228);
          if (tot) { const pc = pct(o.L), bw = 170 * pc / 100; ctx.textAlign = 'right'; ctx.fillStyle = '#ffe9a8'; ctx.font = '800 50px Manrope'; ctx.fillText(pc + '%', 975, yy + 70); ctx.fillStyle = 'rgba(255,255,255,.15)'; rr(ctx, 805, yy + 96, 170, 12, 6); ctx.fill(); if (bw > 1) { ctx.fillStyle = '#f2c76e'; rr(ctx, 805, yy + 96, bw, 12, 6); ctx.fill(); } }
          ctx.restore(); });
        const e = still ? 1 : dzEase((t - 7.4) / .6); if (hl.length && e > 0) { ctx.save(); ctx.globalAlpha = e; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '600 34px Manrope'; ctx.fillText('Nos vossos comentários:', 540, 1612); ctx.font = `700 36px Manrope,${SYMF}`; ctx.fillStyle = '#ffe9a8'; const line = hl.map(x => `${SG(x.si)} ${SIGNS[x.si].n} → ${x.L}`).join('   '); ctx.fillText(dzFit(ctx, line, 960, 36, 26, s => `700 ${s}px Manrope,${SYMF}`), 540, 1664); ctx.restore(); }
        dzFoot(ctx, 'Bateu certo contigo? 👀', hl.length ? 1770 : 1690, still ? 1 : dzEase((t - 8.2) / .6)); } };
  }
  if (kind === 'enigma') {
    const E = enigmaFor(d), si = E[0];
    return { dur: 15, hookY: 1200, cap: `🧩 Que signo sou eu?\n\n1️⃣ ${E[1]}\n2️⃣ ${E[2]}\n3️⃣ ${E[3]}\n\nAdivinhaste antes do fim? A resposta aparece no vídeo 👀\n\n#signos #astrologia #adivinha #zodiaco #desafio`,
      frame(ctx, t, still, ans) { dzHead(ctx, 'Que signo sou eu?', '', 300); ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = 'italic 600 44px "Cormorant Garamond"'; ctx.fillText('Três pistas. Adivinhas à primeira?', 540, 370);
        for (let k = 0; k < 3; k++) { const a = still || ans ? 1 : dzEase((t - 1 - k * 2) / .5); if (a <= 0) continue; const yy = 450 + k * 230 + (1 - a) * 50; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(ctx, 90, yy, 900, 200, 36); ctx.fill();
          ctx.fillStyle = '#f2c76e'; ctx.font = '800 54px Manrope'; ctx.textAlign = 'left'; ctx.fillText(String(k + 1), 130, yy + 118); ctx.fillStyle = '#fff'; ctx.font = '600 42px Manrope'; const L = linesOf(ctx, E[k + 1], 740).slice(0, 2); L.forEach((l, i) => ctx.fillText(l, 210, yy + 116 + (i - (L.length - 1) / 2) * 52)); ctx.restore(); }
        const rv = ans ? 1 : still ? 0 : dzEase((t - 11.8) / .5);
        if (rv <= 0) { if (still) { ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 220px "Cormorant Garamond"'; ctx.fillText('?', 540, 1520); } else dzCount(ctx, t, 6.6, 5, 540, 1400, 100); if (!still && t > 6.6 && t < 11.6) { ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '600 40px Manrope'; ctx.fillText('Pensa… e diz nos comentários 👇', 540, 1580); } }
        else { ctx.save(); ctx.globalAlpha = rv; ctx.textAlign = 'center'; const s = .7 + .3 * rv; ctx.translate(540, 1420); ctx.scale(s, s); ctx.font = `230px ${SYMF}`; ctx.fillStyle = elc(SIGNS[si]); ctx.fillText(SG(si), 0, 0); ctx.restore(); ctx.save(); ctx.globalAlpha = rv; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '700 84px "Cormorant Garamond"'; ctx.fillText(SIGNS[si].n, 540, 1590); ctx.restore(); dzFoot(ctx, 'Acertaste? 🎯', 1700, rv); } } };
  }
  if (kind === 'encontra') {
    const G = encontraFor(d), cs = 128, x0 = (1080 - G.cols * cs) / 2, y0 = 560;
    return { dur: 13, hookY: 980, cap: `🔎 Encontra o ${G.find}${VS} (${G.nf}) no meio dos ${G.among}${VS} (${G.na})!\n\nQuanto tempo demoraste? ⏱️ A resposta aparece no fim do vídeo 👀\n\n#desafio #signos #astrologia #zodiaco #puzzle`,
      frame(ctx, t, still, ans) { ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 40px Cinzel'; ctx.fillText('ENCONTRA O', 540, 230); ctx.fillStyle = '#fff'; ctx.font = `150px ${SYMF}`; ctx.fillText(G.find + VS, 540, 400);
        ctx.fillStyle = '#ffe9a8'; ctx.font = `600 40px Manrope,${SYMF}`; ctx.fillText(`no meio dos ${G.among}${VS}`, 540, 470);
        const rv = ans ? 1 : still ? 0 : dzEase((t - 10.2) / .4), tb = still || ans ? -1 : (t - 1) / 9;
        if (tb >= 0 && tb <= 1) { ctx.fillStyle = 'rgba(255,255,255,.15)'; rr(ctx, 140, 505, 800, 14, 7); ctx.fill(); ctx.fillStyle = '#f2c76e'; rr(ctx, 140, 505, 800 * (1 - tb), 14, 7); ctx.fill(); }
        ctx.font = `86px ${SYMF}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (let i = 0; i < G.cols * G.rows; i++) { const x = x0 + (i % G.cols) * cs + cs / 2, y = y0 + Math.floor(i / G.cols) * cs + cs / 2, hit = i === G.k; ctx.globalAlpha = rv > 0 && !hit ? 1 - .75 * rv : 1; ctx.fillStyle = '#f5eedd'; ctx.fillText((hit ? G.find : G.among) + VS, x, y); }
        ctx.globalAlpha = 1; ctx.textBaseline = 'alphabetic';
        if (rv > 0) { const x = x0 + (G.k % G.cols) * cs + cs / 2, y = y0 + Math.floor(G.k / G.cols) * cs + cs / 2, pul = still || ans ? 0 : Math.sin(t * 8) * 6; ctx.save(); ctx.globalAlpha = rv; ctx.strokeStyle = '#f2c76e'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, 62 + pul, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
        dzFoot(ctx, rv > 0 ? 'Quanto tempo demoraste? ⏱️' : '', 1790, rv); } };
  }
  // intruso
  const I = intrusoFor(d);
  return { dur: 13, hookY: 900, cap: `🕵️ Qual é o intruso? ${I.set.map(i => SIGNS[i].n).join(', ')}\n\nUm destes signos não pertence ao grupo. Descobres qual e porquê? A resposta está no fim do vídeo 👀\n\n#signos #astrologia #zodiaco #desafio #puzzle`,
    frame(ctx, t, still, ans) { dzHead(ctx, 'Qual é o intruso?', 'Um destes signos não pertence ao grupo', 250, 60); const rv = ans ? 1 : still ? 0 : dzEase((t - 9.8) / .5), cw = 420, ch = 400;
      I.set.forEach((si, k) => { const a = still || ans ? 1 : dzEase((t - 1 - k * .5) / .4); if (a <= 0) return; const x = k % 2 ? 560 : 100, y = 520 + Math.floor(k / 2) * (ch + 40) + (1 - a) * 40, odd = si === I.odd; ctx.save(); ctx.globalAlpha = a * (rv > 0 && !odd ? 1 - .55 * rv : 1);
        ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(ctx, x, y, cw, ch, 40); ctx.fill(); if (odd && rv > 0) { ctx.strokeStyle = '#f2c76e'; ctx.lineWidth = 10 * rv; rr(ctx, x, y, cw, ch, 40); ctx.stroke(); }
        ctx.textAlign = 'center'; ctx.fillStyle = '#f5eedd'; ctx.font = `190px ${SYMF}`; ctx.fillText(SG(si), x + cw / 2, y + 230); ctx.fillStyle = '#fff'; ctx.font = '700 56px "Cormorant Garamond"'; ctx.fillText(SIGNS[si].n, x + cw / 2, y + 330);
        if (odd && rv > 0) { ctx.globalAlpha = rv; ctx.fillStyle = '#f2c76e'; rr(ctx, x + cw / 2 - 120, y - 28, 240, 58, 29); ctx.fill(); ctx.fillStyle = '#1b1030'; ctx.font = '800 32px Manrope'; ctx.fillText('INTRUSO', x + cw / 2, y + 12); } ctx.restore(); });
      if (rv <= 0) { if (!still) dzCount(ctx, t, 4.4, 5, 540, 1530, 90); else { ctx.textAlign = 'center'; ctx.fillStyle = '#ffe9a8'; ctx.font = '700 48px Manrope'; ctx.fillText('Descobres qual e porquê? 🕵️', 540, 1560); } }
      else { ctx.save(); ctx.globalAlpha = rv; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '600 42px Manrope'; linesOf(ctx, I.why.charAt(0).toUpperCase() + I.why.slice(1) + '.', 900).slice(0, 3).forEach((l, i) => ctx.fillText(l, 540, 1500 + i * 54)); ctx.restore(); dzFoot(ctx, 'Acertaste? 🕵️', 1720, rv); } } };
}
function dzImg(S, bgc, still, ans) { const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'); x.drawImage(bgc, 0, 0); S.frame(x, S.dur, still, ans); brandFoot(x, 1080, 1920); return c; }
// vídeo + legenda + imagens (pergunta e, nos enigmas, a resposta) para o robô e para o estúdio
async function desafioMake(kind, opt = {}, btn = null) {
  await fontsReady(); const d = opt.date || todayStr(), S = desafioSpec(kind, d, opt), bgc = reelBg(kind + d);
  const r = await recordAnim((ctx, t) => { ctx.drawImage(bgc, 0, 0); S.frame(ctx, t, false, false); brandFoot(ctx, 1080, 1920); drawHook(ctx, t, HOOKS[kind], S.hookY); }, S.dur, 1080, 1920, btn, '🎬 A criar o reel…');
  const imgs = [dzImg(S, bgc, true, false)]; if (kind === 'enigma' || kind === 'encontra' || kind === 'intruso') imgs.push(dzImg(S, bgc, false, true));
  return r ? { r, cap: S.cap, imgs } : null;
}
async function desafioReel(kind, cap) { const b = reelBusy(); let o; try { o = await desafioMake(kind, {}, b); } finally { b.remove(); } if (o) showReel(o.r, cap || o.cap, 'reel-' + kind); }
async function desafioPost(kind, opt = {}) { await fontsReady(); const d = opt.date || todayStr(), S = desafioSpec(kind, d, opt); return { c: dzImg(S, reelBg(kind + d), kind !== 'resposta', false), cap: S.cap }; }
// respostas automáticas próprias dos desafios (chamada por botReplyFor; devolve '' quando não se aplica)
function dzReply(text, si, cap, d, pickR) {
  if (/^🤔 Pergunta do signo/.test(cap)) { const L = dzLetter(text); if (!L) return ''; const o = perguntaFor(d).opts.find(x => x.L === L), el = o.el;
    if (si >= 0) { const S = SIGNS[si].n; return SIGNS[si].el === el ? pickR([`${L} é a escolha ${EL_DO[el]} ${EL_ICO[el]} e bate mesmo certo com ${S}! Amanhã revelamos tudo ✨`, `${L}, a resposta ${EL_DO[el]} ${EL_ICO[el]}: típico de ${S} 😄 Amanhã há revelação ✨`]) : pickR([`${L} é a escolha ${EL_DO[el]} ${EL_ICO[el]}… e és ${S}? Tens um lado surpreendente 😄 Amanhã revelamos tudo ✨`, `${S} a escolher ${L}? É a resposta ${EL_DO[el]} ${EL_ICO[el]}: o teu mapa deve ter muito desse elemento 👀`]); }
    return pickR([`${L}? Boa escolha ${EL_ICO[el]} Amanhã revelamos o que diz de ti ✨`, `${L}, anotado ${EL_ICO[el]} Amanhã vês se bate certo com o teu signo ✨`]); }
  if (/^🧩 Que signo sou eu/.test(cap) && si >= 0) { const E = enigmaFor(d); return si === E[0] ? pickR([`Acertaste! 🎯 Era mesmo ${SIGNS[si].n}.`, `Em cheio! 🎯 ${SIGNS[si].n}, claro.`]) : pickR(['Boa tentativa! 👀 A resposta aparece no fim do vídeo.', 'Quase! Vê o vídeo até ao fim 😉']); }
  if (/^🕵️ Qual é o intruso/.test(cap) && si >= 0) { const I = intrusoFor(d); return si === I.odd ? `Acertaste! 🕵️ Era ${SIGNS[si].n}: ${I.why}.` : pickR(['Boa tentativa! 👀 A resposta está no fim do vídeo.', 'Hmm, não é esse 😉 Vê o vídeo até ao fim.']); }
  if (/^🔎 Encontra o/.test(cap) && /\d/.test(text)) return pickR(['Rápido! ⚡ Estás mesmo atento 👀', 'Olho de lince! 🔎', 'Boa! Em breve há outro desafio 😉']);
  return '';
}
