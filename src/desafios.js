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
        if (rv <= 0) { if (still) { ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 220px "Cormorant Garamond"'; ctx.fillText('?', 540, 1520); } else dzCount(ctx, t, 6.6, 5, 540, 1400, 100); if (!still && t > 6.6 && t < 11.6) { ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '600 40px Manrope'; ctx.fillText('Pensa bem… qual é a tua resposta? 👇', 540, 1580); } }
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
  if (/^🎬 Dilema do dia/.test(cap)) { if (si >= 0) { const S = SIGNS[si].n; return pickR([`Resposta típica de ${S}: ${DZ_VIBE[si]} As melhores saem no próximo dilema ✨`, `${S} a decidir ${DZ_VIBE[si]} Adorei! No próximo dilema mostramos as mais votadas ✨`, `Isto é muito ${S} 😄 No próximo dilema saem as mais votadas ✨`]); }
    return dzClean(text) ? pickR(['Adorei a resposta 😄 No próximo dilema mostramos as mais votadas ✨', 'Boa! 😄 E qual é o teu signo? As melhores respostas saem no próximo dilema ✨']) : ''; }
  if (/^🔎 Encontra o/.test(cap) && /\d/.test(text)) return pickR(['Rápido! ⚡ Estás mesmo atento 👀', 'Olho de lince! 🔎', 'Boa! Em breve há outro desafio 😉']);
  return '';
}
// ---------- Dilema do dia (todos os dias ao almoço): filmes, livros, trabalho, relações, «e se…» e épocas do ano ----------
// [categoria, pergunta, opção A, opção B] — sem opções, a pergunta é aberta. As de época repetem-se todos os anos nas mesmas datas.
const DIL_CAT = { f: ['🎬', 'Filmes', '#filmes'], l: ['📚', 'Livros', '#livros'], t: ['💼', 'Trabalho', '#trabalho'], r: ['💞', 'Relações', '#amor'], e: ['🤔', 'E se…', '#perguntas'], n: ['🎄', 'Natal', '#natal'], s: ['📅', 'Esta época', '#perguntas'], h: ['🪄', 'Magia', '#harrypotter'], v: ['📺', 'Séries', '#series'], c: ['🍳', 'Cozinha', '#culinaria'], a: ['🫶', 'Amizade', '#amizade'], p: ['🐾', 'Patudos', '#animais'], k: ['👶', 'Filhos', '#familia'], g: ['🏠', 'Família e casa', '#familia'], x: ['✈️', 'Viagens', '#viagens'] };
const DILEMAS = [
  ['f', 'Se fosses a Rose, no Titanic, partilhavas a porta com o Jack?', 'Claro, cabíamos os dois', 'Ficava com ela e chorava 80 anos'],
  ['f', 'Se fosses a Hermione, ficavas com o Ron ou apaixonavas-te pelo Harry?', 'Ron, sempre', 'Harry, claro'],
  ['f', 'Recebias a carta de Hogwarts aos 11 anos. Ias, ou ficavas com a família?', 'Ia a correr', 'Ficava em casa'],
  ['f', 'Se fosses a Rose, deixavas o noivo rico pelo rapaz que acabaste de conhecer no barco?', 'Seguia o coração', 'Pensava duas vezes'],
  ['f', 'No fim do Titanic, atiravas o colar ao mar?', 'Sim, era uma memória', 'Vendia e ajudava a família'],
  ['f', 'Em Matrix, tomavas o comprimido azul ou o vermelho?', 'Azul: vida tranquila', 'Vermelho: a verdade'],
  ['f', 'Como em Sozinho em Casa, esqueciam-se de ti em casa no Natal. O que fazias primeiro?', 'Festa e gelado', 'Ligava logo aos pais'],
  ['f', 'No Rei Leão, voltavas para enfrentar o Scar ou ficavas no Hakuna Matata?', 'Voltava e lutava', 'Hakuna Matata'],
  ['f', 'Em Mamma Mia, convidavas os três possíveis pais para o teu casamento?', 'Sim, drama é comigo', 'Nem pensar'],
  ['f', 'Se fosses a Bela, aceitavas ficar no castelo do Monstro?', 'Ficava, a biblioteca valia a pena', 'Fugia na primeira noite'],
  ['f', 'Com a máquina do Regresso ao Futuro, ias ao passado ou ao futuro?', 'Ao passado', 'Ao futuro'],
  ['f', 'No Diabo Veste Prada, aguentavas a Miranda como chefe durante um ano?', 'Aguentava, pela carreira', 'Saía na primeira semana'],
  ['f', 'Se tivesses o poder da Elsa, de Frozen, escondias ou mostravas ao mundo?', 'Mostrava tudo', 'Escondia'],
  ['f', 'No Senhor dos Anéis, levavas o anel até Mordor?', 'Levava, com os amigos', 'Passava-o a outro'],
  ['f', 'Como em Up, enchias a casa de balões e partias à aventura?', 'Partia hoje', 'Prefiro os pés no chão'],
  ['f', 'Em Notting Hill, namoravas uma estrela de cinema?', 'Sim, que romance!', 'Muita confusão para mim'],
  ['f', 'Como em Ghost, se pudesses falar uma última vez com alguém que partiu, o que lhe dizias?'],
  ['f', 'Que casa de Hogwarts te calhava, se o Chapéu Seletor te escolhesse hoje?'],
  ['f', 'Se tivesses o Vira-Tempo da Hermione, que momento da tua vida voltavas a viver?'],
  ['f', 'Num filme de terror, és quem vai ver o barulho na cave ou quem foge logo?', 'Ia ver', 'Fugia logo'],
  ['f', 'Como o Shrek: castelo sem amor ou pântano com quem amas?', 'Castelo', 'Pântano, feliz'],
  ['f', 'Se vivesses o mesmo dia para sempre, como no Feitiço do Tempo, o que fazias?'],
  ['f', 'Como o Forrest Gump, corrias pelo país sem destino?', 'Corria', 'Ficava no banco a contar histórias'],
  ['f', 'Se os teus brinquedos de infância falassem, como em Toy Story, o que diriam de ti?'],
  ['f', 'Em Pretty Woman, voltavas à loja que te desprezou, cheia de sacos, só para mostrar?', 'Voltava, claro', 'Deixava para lá'],
  ['f', 'No Titanic, se fosses o Jack, apostavas tudo naquele jogo de cartas?', 'Tudo ou nada', 'Ficava em terra'],
  ['f', 'Como o Kevin, em Sozinho em Casa, montavas armadilhas aos ladrões ou ligavas à polícia?', 'Armadilhas, claro', 'Ligava à polícia'],
  ['f', 'Perdido em Nova Iorque com o cartão do pai, como em Sozinho em Casa 2. Hotel de luxo ou ligavas logo?', 'Hotel de luxo e serviço de quarto', 'Ligava logo aos pais'],
  ['f', 'No Titanic: baile animado na 3.ª classe ou jantar elegante na 1.ª?', 'Baile na 3.ª', 'Jantar na 1.ª'],
  ['f', 'Em Interstellar, partias para salvar a humanidade, sabendo que os teus filhos envelheciam sem ti?', 'Partia', 'Ficava com eles'],
  ['f', 'Como em The Truman Show, descobres que a tua vida é um programa de televisão. Abres a porta e sais?', 'Saía, custasse o que custasse', 'Ficava no mundo que conheço'],
  ['f', 'Em Dirty Dancing, fazias aquele salto final com a sala inteira a ver?', 'Fazia', 'Nem pensar'],
  ['f', 'Como a Sandy, em Grease, mudavas o teu estilo por amor?', 'Mudava', 'Quem gosta, gosta como sou'],
  ['f', 'Escondias um extraterrestre no quarto, como no E.T.?', 'Escondia', 'Chamava logo alguém'],
  ['f', 'Visitavas um parque com dinossauros verdadeiros, como no Jurassic Park?', 'No primeiro dia', 'Nem com bilhete grátis'],
  ['f', 'Como em O Diário da Nossa Paixão, esperavas anos por um amor de verão?', 'Esperava', 'A vida continua'],
  ['f', 'Como em O Amor Acontece, declaravas-te com cartazes à porta de alguém?', 'Declarava', 'Guardava para mim'],
  ['f', 'Deixavas um rato cozinhar para ti, se fosse genial como em Ratatui?', 'Deixava', 'Nem que fosse o melhor chef'],
  ['f', 'Sozinho numa ilha, como em O Náufrago: que objeto seria o teu Wilson?'],
  ['f', 'Como em Divertida-Mente: que emoção manda mais na tua cabeça?'],
  ['f', 'Como em Coco: que pessoa da tua família nunca querias que fosse esquecida?'],
  ['f', 'Se fosses a Bella, no Twilight: Edward ou Jacob?', 'Edward', 'Jacob'],
  ['f', 'Como a Bella, ficavas imortal para sempre aos 18 anos, por amor?', 'Ficava', 'Prefiro envelhecer'],
  ['f', 'O teu namorado vê-te a dormir sem tu saberes, como o Edward. Romântico ou assustador?', 'Romântico', 'Assustador'],
  ['h', 'Usavas a Pedra da Ressurreição para ver alguém uma última vez?', 'Usava', 'Deixava ir em paz'],
  ['h', 'Olhavas para o Espelho dos Desejos, sabendo que te podia prender para sempre?', 'Só uma vez', 'Nunca'],
  ['h', 'No primeiro dia em Hogwarts: amigo do Harry ou do Draco?', 'Do Harry', 'Do Draco'],
  ['h', 'Manto da Invisibilidade ou Mapa do Salteador?', 'Manto', 'Mapa'],
  ['h', 'Que forma teria o teu Patrono?'],
  ['h', 'Que feitiço usavas todos os dias?'],
  ['h', 'Na Sala das Necessidades, o que aparecia para ti?'],
  ['h', 'Como o Neville, enfrentavas os teus amigos para fazer o que está certo?', 'Enfrentava', 'Ficava calado'],
  ['h', 'Bebias a Poção Polissuco para viver um dia como outra pessoa? Quem?'],
  ['h', 'Trocavas a varinha mais poderosa do mundo por uma vida tranquila?', 'Trocava', 'Ficava com a varinha'],
  ['h', 'Comias o Feijão de Todos os Sabores sem saber se calhava o de cera dos ouvidos?', 'Arriscava', 'Nem um'],
  ['h', 'Se pudesses guardar uma memória no Pensatório, qual escolhias?'],
  ['l', 'Como em 1984: traías quem amas para te salvares?', 'Nunca', 'Ninguém sabe até lá estar'],
  ['l', 'Como o Jean Valjean, em Os Miseráveis, roubavas pão para alimentar a família?', 'Roubava', 'Pedia ajuda'],
  ['l', 'Como em Crime e Castigo: confessavas um erro que ninguém ia descobrir?', 'Confessava', 'Levava o segredo'],
  ['l', 'Como o Dorian Gray, trocavas a alma por ficar sempre jovem?', 'Trocava', 'Rugas com orgulho'],
  ['l', 'Em O Monte dos Vendavais: paixão que destrói ou amor tranquilo e seguro?', 'Paixão', 'Amor tranquilo'],
  ['l', 'Como a Jane Eyre, ias embora ao descobrir o segredo de quem amas?', 'Ia embora', 'Ficava e ouvia'],
  ['l', 'Como o Gatsby, reinventavas a tua vida inteira para reconquistar alguém?', 'Reinventava', 'Quem me quiser, quer-me assim'],
  ['l', 'Como o Frankenstein: se pudesses criar vida, criavas?', 'Criava', 'Há limites'],
  ['l', 'Como o Ulisses, resistias ao canto das sereias ou pedias para te amarrarem?', 'Resistia sozinho', 'Amarrem-me já'],
  ['v', 'Em Friends: o Ross e a Rachel estavam ou não numa pausa?', 'Estavam numa pausa', 'Não estavam'],
  ['v', 'Em A Guerra dos Tronos: o Trono de Ferro ou uma vida tranquila em Winterfell?', 'O Trono', 'Winterfell'],
  ['v', 'Em A Casa de Papel, entravas no assalto do Professor?', 'Entrava', 'Ficava em casa a ver'],
  ['v', 'Como em Stranger Things, entravas no Mundo Invertido para salvar um amigo?', 'Entrava', 'Chamava a Eleven'],
  ['v', 'Um chefe como o Michael Scott, de The Office: rias-te ou pedias transferência?', 'Ria-me todos os dias', 'Pedia transferência'],
  ['v', 'Como em Bridgerton, casavas por conveniência numa temporada de bailes?', 'Casava', 'Só por amor'],
  ['v', 'És mais Carrie, Miranda, Charlotte ou Samantha?'],
  ['v', 'Em Gilmore Girls: Dean, Jess ou Logan?'],
  ['v', 'Namoravas um colega de trabalho, como na Anatomia de Grey?', 'Namorava', 'Nunca no trabalho'],
  ['v', 'Que série gostavas de esquecer só para a ver outra vez pela primeira vez?'],
  ['c', 'O bolo para a festa importante saiu abatido. O que fazes?', 'Chantilly por cima e ninguém nota', 'Compro um na pastelaria e digo que fui eu'],
  ['c', 'Já começaste a receita e faltam ovos. Vais à vizinha ou inventas?', 'Toco à vizinha', 'Faço sem ovos e logo se vê'],
  ['c', 'Abres o vinho do jantar com os sogros e está estragado. Ninguém reparou. Dizes?', 'Digo e abro outro', 'Sirvo e sorrio'],
  ['c', 'Queimaste o arroz com visitas em casa. E agora?', 'É «arroz tostado», receita especial', 'Peço pizzas'],
  ['c', 'Alguém elogia muito um prato que tu compraste feito. Confessas?', 'Confesso logo', 'Agradeço o elogio 😇'],
  ['c', 'A receita da avó tem «sal q.b.» e mais nada. Tu…', 'Ligo à avó', 'Vou a olho e rezo'],
  ['c', 'O teu par cozinha mal, mas adora fazer-te o jantar. Dizes a verdade?', 'Com jeitinho, digo', 'Como e digo que está ótimo'],
  ['c', 'Jantar para 10 e só tens 4 bifes. Tu…', 'Corto em tirinhas e faço um estufado', 'Corro ao supermercado'],
  ['c', 'O cheiro está ótimo, mas o aspeto é horrível. Serves ou começas de novo?', 'Sirvo, o que conta é o sabor', 'Começo de novo'],
  ['c', 'Qual foi o maior desastre que já fizeste na cozinha?'],
  ['c', 'Que prato da tua infância ainda te sabe a casa?'],
  ['r', 'O teu namorado diz que gosta mais da comida da mãe dele. Reages…', 'Rio-me e peço a receita', 'Amanhã cozinha ele'],
  ['r', 'O teu par chama-te pelo nome do ex. O que fazes?', 'Rio-me para não chorar', 'Vai dormir no sofá'],
  ['r', 'Encontras o ex no supermercado, de pijama e despenteado. Tu…', 'Cumprimento com classe', 'Escondo-me atrás das bananas'],
  ['r', 'O ex convida-te para o casamento dele. Vais?', 'Vou, e vou deslumbrante', 'Mando prenda e fico em casa'],
  ['r', 'O teu par ainda segue o ex nas redes sociais. Tu…', 'Não me faz diferença', 'Ou ele, ou eu'],
  ['r', 'Gostas de alguém que namora com uma amiga tua. O que fazes?', 'Guardo para mim', 'Afasto-me um tempo'],
  ['r', 'O teu par quer ver o telemóvel quando recebes uma mensagem. Tu…', 'Mostro, não tenho nada a esconder', 'Privacidade é sagrada'],
  ['r', 'Primeiro encontro e a pessoa é muito diferente das fotos. Tu…', 'Fico e dou uma oportunidade', 'Invento uma emergência'],
  ['r', 'O teu par esquece-se do vosso aniversário, mas lembra-se do jogo da bola. Tu…', 'Faço uma cena', 'Também me esqueci 😅'],
  ['r', 'Voltavas a falar com um ex só para ficarem amigos?', 'Sim, porque não', 'Ex amigo não existe'],
  ['a', 'A tua melhor amiga corta o cabelo e ficou horrível. Dizes a verdade?', 'Digo, com carinho', 'Está lindo! (mentira)'],
  ['a', 'O teu melhor amigo começa a namorar com alguém de quem não gostas. Dizes?', 'Digo logo', 'Fico calado e apoio'],
  ['a', 'Contas um segredo ao teu melhor amigo e ele conta a outra pessoa. Perdoas?', 'Perdoo, à primeira', 'Acabou a confiança'],
  ['a', 'Duas melhores amigas zangam-se e ambas querem que escolhas um lado. Tu…', 'Fico no meio', 'Escolho quem tem razão'],
  ['a', 'O teu melhor amigo pede-te dinheiro emprestado pela terceira vez. Tu…', 'Empresto, é amigo', 'Desta vez não'],
  ['a', 'Uma amiga cancela os planos à última hora pela quinta vez. Tu…', 'Já me habituei', 'Deixo de convidar'],
  ['a', 'Que amigo ligavas às 3 da manhã, sabendo que atendia?'],
  ['a', 'O que fez um amigo por ti que nunca vais esquecer?'],
  ['a', 'Descobres que o teu melhor amigo fala mal de ti. Confrontas?', 'Confronto logo', 'Afasto-me sem dizer nada'],
  ['p', 'Abres a porta ao carteiro e o gato foge. Estás de pijama. Tu…', 'Corro atrás dele de pijama', 'Chamo com o pacote de biscoitos'],
  ['p', 'O cão vê um gato e leva-te de arrasto. Largas a trela ou vais pelo chão?', 'Largo a trela', 'Vou de rastos, nunca largo'],
  ['p', 'O gato deita-se em cima do portátil a meio de uma reunião. Tu…', 'Deixo-o, é o chefe lá de casa', 'Tiro-o com mil desculpas'],
  ['p', 'O teu cão roubou a sandes de um desconhecido no parque. O que fazes?', 'Pago-lhe outra sandes', 'Finjo que o cão não é meu'],
  ['p', 'O gato parte a jarra preferida da tua mãe. Contas a verdade?', 'Conto a verdade', 'Foi o vento 😇'],
  ['p', 'O teu patudo dorme na tua cama?', 'Claro, a cama é dele', 'Nunca, tem a dele'],
  ['p', 'O cão do vizinho ladra a noite toda. Tu…', 'Falo com o vizinho', 'Ponho tampões e sofro'],
  ['p', 'O teu par não gosta do teu animal. E agora?', 'O par que se habitue', 'Tento que fiquem amigos'],
  ['p', 'Visitas lá em casa e o cão cheira toda a gente onde não deve. Tu…', 'Rio-me muito', 'Quero desaparecer'],
  ['p', 'Qual foi a maior asneira que o teu patudo já fez?'],
  ['p', 'Se o teu animal falasse por um dia, o que achas que te dizia?'],
  ['p', 'Gastas mais com o teu patudo do que contigo?', 'Muito mais', 'Ainda não… ainda'],
  ['a', 'A tua melhor amiga sai de casa com a maquilhagem toda exagerada. Avisas?', 'Aviso logo, com jeito', 'Não digo nada e gozo o dia todo 😂'],
  ['a', 'A tua amiga estreia um vestido que lhe fica mesmo mal, a caminho de um casamento. Dizes?', 'Digo e ajudo a trocar', 'Já não há tempo: está linda!'],
  ['a', 'O teu amigo tem espinafres nos dentes num encontro. Avisas por mensagem?', 'Aviso logo', 'Deixo, é para aprender'],
  ['a', 'A tua amiga canta muito mal e quer ir a um concurso de talentos. Tu…', 'Apoio, vou na primeira fila', 'Digo a verdade antes que seja tarde'],
  ['e', 'Tocam à campainha e estás de pijama. Abres?', 'Abro assim mesmo', 'Finjo que não está ninguém'],
  ['e', 'Cais na rua, à frente de toda a gente. Tu…', 'Levanto-me e faço uma vénia', 'Finjo que foi de propósito'],
  ['e', 'Acenas a alguém que afinal estava a acenar para quem estava atrás de ti. Tu…', 'Finjo que estava a ajeitar o cabelo', 'Aceno na mesma, com confiança'],
  ['k', 'O teu filho faz uma birra no meio do supermercado. Tu…', 'Respiro fundo e espero', 'Finjo que não é meu 😅'],
  ['k', 'O teu filho pergunta «de onde vêm os bebés?» à mesa, com visitas. Tu…', 'Respondo com calma', 'Mudo de assunto: quem quer sobremesa?'],
  ['k', 'O desenho do teu filho é… muito estranho. Dizes o quê?', '«É lindo!», e vai para o frigorífico', 'Pergunto o que é, a medo'],
  ['k', 'O teu filho adolescente diz que tu «não percebes nada». Tu…', 'Rio-me: eu também dizia isso', 'Lembro-lhe quem paga a internet'],
  ['k', 'Encontras o teu filho a comer chocolate às escondidas antes do jantar. Tu…', 'Ralho a sério', 'Peço um bocadinho'],
  ['k', 'O teu filho quer um animal e promete tratar dele. Acreditas?', 'Acredito, vamos lá', 'Já sei quem vai tratar dele…'],
  ['k', 'Os filhos (já crescidos) ligam só quando precisam de alguma coisa. Tu…', 'Fico feliz na mesma', 'Também passo a ligar só quando preciso 😄'],
  ['k', 'O teu filho quer seguir uma profissão de que não gostas. Tu…', 'Apoio, a vida é dele', 'Tento convencê-lo'],
  ['k', 'O teu filho apresenta-te o namorado (ou a namorada) pela primeira vez. Tu…', 'Simpático e descontraído', 'Interrogatório completo'],
  ['k', 'Os teus filhos discutem pela décima vez no carro. Tu…', 'Paro o carro', 'Aumento a música'],
  ['k', 'O teu filho apanha-te a dançar sozinho na cozinha. Tu…', 'Continuo a dançar', 'Finjo que estava a limpar'],
  ['k', 'Mentias ao teu filho sobre o Pai Natal?', 'Claro, faz parte da magia', 'Prefiro contar a verdade'],
  ['k', 'Qual foi a frase mais engraçada que um filho (ou sobrinho) te disse?'],
  ['k', 'O que gostavas que os teus filhos nunca esquecessem de ti?'],
  ['k', 'O que aprendeste com os teus filhos que nenhum livro te ensinou?'],
  ['k', 'Deixavas o teu filho de 16 anos ir sozinho a um festival de verão?', 'Deixava, com regras', 'Só se eu for também'],
  ['e', 'Mandaste um áudio de 5 minutos para o grupo errado. Tu…', 'Apago e rezo', 'Assumo e mando outro'],
  ['e', 'Chamaste «mãe» à chefe (ou à professora). Tu…', 'Rio-me primeiro', 'Mudo de país'],
  ['e', 'Ficas preso no elevador com o teu ex. Tu…', 'Converso como um adulto', 'Olho para o teto duas horas'],
  ['e', 'O empregado diz «bom apetite» e respondes «igualmente». Tu…', 'Rio-me de mim', 'Nunca mais lá volto'],
  ['e', 'Fechaste a porta com as chaves lá dentro. Tu…', 'Chamo o serralheiro', 'Entro pela janela, como nos filmes'],
  ['e', 'Dá-te um ataque de riso numa reunião muito séria. Tu…', 'Finjo que é tosse', 'Saio da sala a chorar de rir'],
  ['e', 'As calças rasgam-se no trabalho. Tu…', 'Casaco à cintura o dia todo', 'Anuncio a todos e rimo-nos'],
  ['e', 'Alguém te cumprimenta pelo nome e não fazes ideia de quem é. Tu…', '«Olá, tu!», com muito entusiasmo', 'Confesso que não me lembro'],
  ['e', 'Entras na casa de banho errada. Tu…', 'Saio de marcha-atrás, calado', 'Peço desculpa e rio-me'],
  ['e', 'Esqueces-te do nome de alguém a meio de uma apresentação. Tu…', '«Apresentem-se vocês!»', 'Invento um nome'],
  ['e', 'O telemóvel toca no cinema e o toque é ridículo. Tu…', 'Desligo sem olhar para ninguém', 'Atendo baixinho'],
  ['e', 'Comeste a sobremesa de outra pessoa no restaurante e só reparas no fim. Tu…', 'Confesso', 'Elogio a escolha dela'],
  ['e', 'Partes uma cadeira em casa de alguém. Tu…', 'Conto logo', 'Encosto-a à parede e saio de fininho'],
  ['e', 'Adormeces no autocarro e acordas no fim da linha. Tu…', 'Volto para trás como se nada fosse', 'Aproveito e exploro'],
  ['e', 'Mandas um meme a quem aparece no próprio meme. Tu…', '«Era um elogio!»', 'Desapareço da internet'],
  ['e', 'Dás um abraço a quem só queria um aperto de mão. Tu…', 'Abraço ainda mais forte', 'Transformo num aperto de mão'],
  ['e', 'Perder o telemóvel ou perder a carteira?', 'A carteira', 'O telemóvel'],
  ['e', 'O GPS manda-te por um caminho de terra e o carro fica atolado. Tu…', 'Empurro o carro', 'Peço ajuda ao primeiro trator'],
  ['e', 'Vais a cantar alto no carro e o do lado está a ver. Tu…', 'Canto ainda mais alto', 'Finjo que estou ao telefone'],
  ['e', 'Entornas café na camisa antes de uma entrevista. Tu…', 'Casaco bem abotoado', 'Vou assim, com estilo'],
  ['e', 'Esqueceste-te dos anos da tua melhor amiga. Tu…', 'Festa surpresa no dia seguinte', '«Estava só a testar-te»'],
  ['e', 'Ficas trancado fora de casa, de toalha. Tu…', 'Toco à vizinha', 'Espero escondido na escada'],
  ['e', 'Deste «gosto» sem querer numa foto de 2015 do teu ex. Tu…', 'Tiro logo e finjo que nada aconteceu', 'Deixo ficar, que se dane'],
  ['e', 'Contas uma piada e ninguém se ri. Tu…', 'Explico a piada', 'Rio-me sozinho'],
  ['e', 'Vem a conta do restaurante e esqueceste a carteira. Tu…', 'Ligo a alguém', 'Ofereço-me para lavar a loiça'],
  ['e', 'Prometeste ir ao ginásio e começa a chover. Tu…', 'Vou na mesma', 'Era um sinal do universo'],
  ['e', 'Encontras uma nota de 50 € no chão. Tu…', 'Procuro o dono', 'É o meu dia de sorte'],
  ['e', 'O vizinho canta no duche todas as manhãs, muito mal. Tu…', 'Faço coro', 'Compro tampões'],
  ['e', 'Que pequena mentira dizes mais vezes?'],
  ['e', 'Qual foi a maior figura triste que já fizeste em público?'],
  ['e', 'Que mania tens que achas que mais ninguém tem?'],
  ['t', 'O colega aquece peixe no micro-ondas do escritório todos os dias. Tu…', 'Falo com ele', 'Amanhã aqueço couves'],
  ['t', 'O chefe pede ideias e tu não estavas a ouvir. Tu…', '«Concordo com o que foi dito»', 'Confesso e peço para repetir'],
  ['t', 'Entrevista: «qual é o teu maior defeito?». Respondes…', '«Sou perfeccionista»', 'A verdade toda'],
  ['t', 'Alguém come o teu iogurte no frigorífico do trabalho. Tu…', 'Deixo um bilhete passivo-agressivo', 'Amanhã como o dele'],
  ['t', 'Ligas a câmara sem querer numa reunião, de pijama. Tu…', 'Finjo que é estilo', 'Desligo e culpo a internet'],
  ['t', 'Na entrevista de emprego, quem te entrevista é o teu ex. Tu…', 'Continuo, muito profissional', 'Levanto-me e saio'],
  ['t', 'O que escreves no cartão de anos do chefe?'],
  ['t', 'O colega fala alto ao telemóvel o dia todo. Tu…', 'Peço para baixar', 'Comento a conversa dele em voz alta'],
  ['t', 'Segunda-feira de manhã: cheio de energia ou café até ao meio-dia?', 'Cheio de energia', 'Café até ao meio-dia'],
  ['t', 'Ofereciam-te o dobro do salário para trabalhar ao fim de semana. Aceitas?', 'Aceito', 'Fins de semana são sagrados'],
  ['t', 'Que emprego de sonho tinhas aos 8 anos?'],
  ['t', 'Respondes a e-mails de trabalho nas férias?', 'Respondo', 'Nas férias não existo'],
  ['t', 'O sistema vai abaixo e ninguém consegue trabalhar. Tu…', 'Arrumo a secretária', 'Pausa para café coletiva'],
  ['t', 'Promovem um colega que trabalha menos do que tu. Tu…', 'Peço explicações', 'Atualizo o currículo'],
  ['t', 'Descreve o teu trabalho em três palavras, sem dizer qual é.'],
  ['r', 'O teu par ressona como um trator. Tu…', 'Tampões e paciência', 'Vou para o sofá'],
  ['r', 'Mensagem às 23h: «estás acordado?». Respondes?', 'Respondo logo', 'Vejo amanhã'],
  ['r', 'O teu par quer ver a bola e tu queres ver uma série. Quem ganha?', 'A bola', 'A série'],
  ['r', 'O teu par deixa as meias sujas no chão do quarto. Tu…', 'Apanho', 'Faço uma pilha artística'],
  ['r', 'Primeiro encontro e a pessoa chega com a mãe. Tu…', 'Fico, já é da família', 'Peço a conta'],
  ['r', 'O teu par pede a tua opinião sincera sobre o corte de cabelo novo. Tu…', 'Sincero', 'Está ótimo!'],
  ['r', 'Primeiro aniversário de namoro: jantar romântico ou viagem surpresa?', 'Jantar romântico', 'Viagem surpresa'],
  ['r', 'Discutir por mensagem ou ao vivo?', 'Por mensagem, penso melhor', 'Ao vivo, sempre'],
  ['r', 'Apaixonavas-te por alguém de um signo que «não combina» contigo?', 'Os signos que se aguentem', 'Ai não, ai não'],
  ['r', 'O teu par dança muito mal num casamento. Tu…', 'Danço com ele', 'Filmo para a posteridade'],
  ['r', 'Partilhar a sobremesa num jantar a dois?', 'Partilho', 'Cada um a sua'],
  ['r', 'O teu par quer almoçar em casa dos pais todos os domingos. Tu…', 'Adoro, comida boa', 'Domingo sim, domingo não'],
  ['r', 'Dizes «amo-te» primeiro ou esperas?', 'Digo primeiro', 'Espero'],
  ['r', 'Escreves uma carta de amor à mão?', 'Escrevo', 'Uma mensagem com corações chega'],
  ['r', 'O teu par oferece-te um eletrodoméstico nos anos. Tu…', 'Útil, adoro', 'Vai ser ele a usá-lo'],
  ['r', 'O teu par come a última fatia de pizza sem perguntar. Tu…', 'Perdoo', 'Isto é grave'],
  ['r', 'Qual é a coisa mais pirosa que já fizeste por amor?'],
  ['r', 'Como conheceste o amor da tua vida (ou como gostavas de o conhecer)?'],
  ['r', 'Um encontro às cegas marcado pela tua mãe. Vais?', 'Vou, por curiosidade', 'Nem pensar'],
  ['a', 'Um amigo vai cantar ao karaoke e é mesmo mau. Tu…', 'Subo e canto com ele', 'Filmo tudo'],
  ['a', 'Férias com os amigos: tu és…', 'Quem marca tudo', 'Quem só aparece'],
  ['a', 'Um amigo publica uma foto em que estás horrível. Tu…', 'Rio-me', 'Exijo que apague'],
  ['a', 'No grupo de amigos, és…', 'Quem organiza', 'Quem chega sempre atrasado'],
  ['a', 'Qual é o amigo mais antigo que tens e como se conheceram?'],
  ['a', 'A tua amiga liga a chorar às 2 da manhã por causa do ex. Tu…', 'Vou lá com gelado', 'Ouço ao telefone até adormecer'],
  ['a', 'Um amigo pede-te para fazeres o discurso no casamento dele. Tu…', 'Discurso épico', 'Pânico total'],
  ['a', 'Um amigo come sempre do teu prato. Tu…', 'Peço logo dois pratos', 'Defendo a comida com o garfo'],
  ['a', 'Descobres que o namorado de uma amiga anda com outra. Contas?', 'Conto', 'Não me meto'],
  ['a', 'Qual é a piada interna com os teus amigos que mais ninguém percebe?'],
  ['c', 'A tua sogra critica o teu bacalhau. Tu…', 'Peço-lhe a receita', 'Para o ano cozinha ela'],
  ['c', 'Ananás na pizza?', 'Sim, adoro', 'Nunca'],
  ['c', 'Comes o iogurte que passou o prazo há dois dias?', 'Como', 'Vai para o lixo'],
  ['c', 'A receita da internet não tem nada a ver com a foto. Tu…', 'Publico na mesma', 'Como às escondidas'],
  ['c', 'Batatas fritas: caseiras ou de pacote?', 'Caseiras', 'De pacote'],
  ['c', 'Jantar vegetariano para amigos que só comem carne: arriscas?', 'Arrisco', 'Faço churrasco'],
  ['c', 'Lambes a colher da massa do bolo?', 'Sempre', 'Nunca'],
  ['c', 'Esqueceste o forno ligado e o frango virou carvão. Tu…', 'Raspo o queimado', 'Encomendo frango'],
  ['c', 'Café: com açúcar ou sem?', 'Com açúcar', 'Sem'],
  ['c', 'O teu par usa a tua faca boa para abrir caixas. Tu…', 'Respiro fundo', 'Isto é crime'],
  ['c', 'Pequeno-almoço: doce ou salgado?', 'Doce', 'Salgado'],
  ['c', 'Que comida pedias como última refeição na Terra?'],
  ['c', 'Sopa no verão?', 'Sempre', 'Só no inverno'],
  ['c', 'Restaurante caro e a dose é minúscula. Tu…', 'Saboreio cada garfada', 'Vou comer uma bifana a seguir'],
  ['p', 'O gato acorda-te às 5 da manhã para comer. Tu…', 'Levanto-me', 'Finjo que morri'],
  ['p', 'O cão come os teus sapatos novos. Tu…', 'Rio-me', 'Choro'],
  ['p', 'Vestias o teu cão com uma camisola de rena no Natal?', 'Claro', 'Coitadinho'],
  ['p', 'Gato ou cão?', 'Gato', 'Cão'],
  ['p', 'Tens mais fotos do teu patudo do que de ti?', 'Muito mais', 'Ainda não'],
  ['p', 'Falas com o teu animal como se fosse gente?', 'Conversas inteiras', 'Não, é um animal'],
  ['p', 'Adotavas um animal velhinho que ninguém quer?', 'Adotava', 'Prefiro um bebé'],
  ['p', 'O cão faz cocó à porta do vizinho chato e não tens saco. Tu…', 'Volto com um saco', 'Assobio e sigo'],
  ['p', 'Que nome davas a um gato hoje?'],
  ['p', 'O que faz o teu animal que te derrete o coração?'],
  ['k', 'O teu filho de 5 anos diz uma asneira à frente da avó. Tu…', 'Rio-me às escondidas', '«Onde aprendeste isso?»'],
  ['k', 'O teu filho decidiu cortar o cabelo sozinho. Já cortou. Tu…', 'Fotografo e rio-me', 'Cabeleireiro de urgência'],
  ['k', 'Os trabalhos de matemática do teu filho e não sabes fazer. Tu…', 'Pesquiso às escondidas', '«Pergunta ao teu pai (ou à tua mãe)»'],
  ['k', 'O teu filho quer ser influencer. Tu…', 'Apoio', 'Primeiro o 12.º ano'],
  ['k', 'Sobrinhos lá em casa o fim de semana inteiro. Tu…', 'Tio fixe: tudo permitido', 'Regras da casa'],
  ['k', 'Comes o resto da comida do prato do teu filho?', 'Sempre', 'Nunca'],
  ['k', 'O teu filho diz que és o melhor do mundo… e logo a seguir pede uma coisa. Tu…', 'Dou, derreto-me', 'Já conheço o truque'],
  ['k', 'Que tradição de família queres passar aos teus filhos?'],
  ['g', 'A tua mãe liga cinco vezes seguidas. Tu…', 'Atendo em pânico', 'Era só para saber se comi'],
  ['g', 'Almoço de domingo em casa da avó: comes até rebentar?', 'Até rebentar', 'Recuso o terceiro prato'],
  ['g', 'A tia pergunta «então, quando é o casamento?». Respondes…', '«Quando me convidares»', 'Mudo de assunto'],
  ['g', 'O vizinho de cima arrasta móveis à meia-noite. Tu…', 'Bato com a vassoura no teto', 'Subo e ofereço ajuda'],
  ['g', 'Herdas a casa da avó: ficas ou vendes?', 'Fico', 'Vendo'],
  ['g', 'Fazes a cama todos os dias?', 'Sempre', 'Para quê, se logo me deito'],
  ['g', 'Limpezas: deitas tudo fora ou guardas «para o caso de»?', 'Deito fora', 'Guardo tudo'],
  ['g', 'Que objeto da casa dos teus avós gostavas de ter?'],
  ['x', 'Avião: janela ou corredor?', 'Janela', 'Corredor'],
  ['x', 'Perdem-te a mala nas férias. Tu…', 'Compro roupa nova, feliz', 'Fico furioso'],
  ['x', 'Volta ao mundo de mochila ou cruzeiro de luxo?', 'Mochila', 'Cruzeiro'],
  ['x', 'Num país novo, provas a comida mais estranha?', 'Provo tudo', 'Procuro pão com manteiga'],
  ['x', 'Fazes a mala na véspera ou uma semana antes?', 'Na véspera', 'Uma semana antes'],
  ['x', 'Voo de 10 horas ao lado de um bebé a chorar. Tu…', 'Faço caretas ao bebé', 'Auriculares e paciência'],
  ['x', 'Campismo ou hotel?', 'Campismo', 'Hotel'],
  ['x', 'Se pudesses viver em qualquer país, qual escolhias?'],
  ['x', 'Viagem de finalistas: o que aconteceu, fica lá?', 'Fica lá', 'Conto tudo'],
  ['x', 'Lua de mel: praia paradisíaca ou cidade cheia de vida?', 'Praia', 'Cidade'],
  ['x', 'Qual é a viagem que nunca vais esquecer?'],
  ['x', 'Interrail pela Europa aos 50 anos?', 'Claro que sim', 'Prefiro conforto'],
  ['f', 'Como em Sexta-Feira Louca, trocavas de corpo com a tua mãe (ou filha) por um dia?', 'Trocava', 'Nem pensar'],
  ['f', 'Como em Marley e Eu, adotavas o cão mais traquina do canil?', 'Adotava', 'Quero o mais calmo'],
  ['f', 'Como em Os Incríveis: qual era o superpoder de cada pessoa da tua família?'],
  ['f', 'Como a Mary Poppins: que objeto tiravas da tua mala mágica?'],
  ['f', 'Como em À Noite, no Museu: que peça de museu querias ver ganhar vida?'],
  ['f', 'Como em O Sexto Sentido, se visses quem já partiu, contavas a alguém?', 'Contava', 'Guardava segredo'],
  ['f', 'Como em Click, tinhas um comando para saltar as partes chatas da vida. Usavas?', 'Todos os dias', 'Nem as chatas quero perder'],
  ['f', 'Como a Mulan, partias no lugar do teu pai?', 'Partia', 'Ficava em casa'],
  ['f', 'O Timão e o Pumba convidam-te para comer insetos. Provas?', 'Provo', 'Hakuna Matata, mas não'],
  ['f', 'Como a Pequena Sereia, trocavas a tua voz por um amor?', 'Trocava', 'A voz é minha'],
  ['f', 'Como em Missão Impossível, aceitavas uma missão secreta sem saber o destino?', 'Aceitava', 'Primeiro quero o itinerário'],
  ['f', 'Como a Amélie, fazias boas ações em segredo a desconhecidos?', 'Fazia', 'Prefiro que saibam'],
  ['f', 'Como o Hachiko, esperavas por alguém todos os dias, anos a fio?', 'Esperava', 'A vida tem de seguir'],
  ['v', 'Como em Os Simpsons: quem da tua família é o Homer?'],
  ['v', 'Em Lost, ficavas na ilha ou tentavas voltar para casa?', 'Ficava na ilha', 'Voltava para casa'],
  ['v', 'Em The Walking Dead, sobrevivias uma semana?', 'Era o líder do grupo', 'Era o primeiro a cair'],
  ['v', 'Como em Black Mirror, davas estrelas a toda a gente na vida real?', 'Dava', 'Que pesadelo'],
  ['v', 'Como a Emily, em Emily in Paris, mudavas de país por um emprego de sonho?', 'Mudava amanhã', 'Fico por cá'],
  ['v', 'Aguentavas três meses fechado numa casa com câmaras, como no Big Brother?', 'Ganhava', 'Saía na primeira semana'],
  ['v', 'Que série da tua infância ainda sabes cantar o genérico de cor?'],
  ['v', 'Como a Wednesday, fazias aquela dança famosa no baile da escola?', 'Fazia', 'Ficava encostado à parede'],
  ['l', 'Como em O Alquimista, largavas tudo para seguir um sonho?', 'Largava', 'Sonho com os pés no chão'],
  ['l', 'Como em Admirável Mundo Novo, tomavas um comprimido para nunca ficares triste?', 'Tomava', 'A tristeza também ensina'],
  ['l', 'Como em A Volta ao Mundo em 80 Dias, aceitavas a aposta?', 'Aceitava', 'Prefiro 80 dias no sofá'],
  ['l', 'Como o Bilbo, em O Hobbit, saías de casa para uma aventura sem estar preparado?', 'Saía', 'Primeiro o lanche'],
  ['l', 'Como a Matilda, usavas os teus poderes contra os adultos maus?', 'Usava', 'Só para fazer o bem'],
  ['h', 'Em Hogwarts, jogavas Quidditch ou ficavas na bancada?', 'Jogava', 'Bancada e pipocas'],
  ['h', 'Se tivesses um elfo doméstico, libertavas logo?', 'Dava-lhe uma meia já', 'Só depois da loiça'],
  ['h', 'Em Hogwarts: Poções ou Defesa Contra a Magia Negra?', 'Poções', 'Defesa Contra a Magia Negra'],
  ['h', 'Ias à Floresta Proibida de noite, como o Harry?', 'Ia', 'Nem de dia'],
  ['h', 'Que objeto de Harry Potter querias ter em casa?'],
  ['h', 'O Chapéu Seletor põe-te na casa que não querias. Pedias para trocar?', 'Pedia', 'Aceitava o destino'],
  ['e', 'Viver no campo sem internet ou na cidade sem natureza?', 'Campo sem internet', 'Cidade sem natureza'],
  ['e', 'Saber todas as línguas do mundo ou tocar todos os instrumentos?', 'Todas as línguas', 'Todos os instrumentos'],
  ['e', 'Teletransporte ou voar?', 'Teletransporte', 'Voar'],
  ['e', 'Ser famoso ou ser rico em segredo?', 'Famoso', 'Rico em segredo'],
  ['e', 'Falar com os animais ou ler pensamentos?', 'Falar com os animais', 'Ler pensamentos'],
  ['e', 'Nunca mais sentir frio ou nunca mais sentir calor?', 'Nunca mais frio', 'Nunca mais calor'],
  ['e', 'Viver 100 anos no passado ou 100 anos no futuro?', 'No passado', 'No futuro'],
  ['e', 'Ficar sem música ou sem filmes para sempre?', 'Sem música', 'Sem filmes'],
  ['e', 'Um botão de pausa ou um botão para voltar atrás na vida?', 'Pausa', 'Voltar atrás'],
  ['e', 'Se fosses um sabor de gelado, qual eras?'],
  ['e', 'Que música tocava quando entras numa sala, se a tua vida tivesse banda sonora?'],
  ['e', 'Que conselho davas a quem está a ter um dia mau hoje?'],
  ['e', 'O que te faz sentir em casa, estejas onde estiveres?'],
  ['e', 'Qual foi a maior coragem que já tiveste?'],
  ['e', 'Que desconhecido te ajudou um dia e nunca esqueceste?'],
  ['e', 'Qual foi o elogio que mais te marcou?'],
  ['e', 'Se pudesses ter qualquer animal de estimação, mesmo selvagem, qual era?'],
  ['l', 'Se fosses a Elizabeth, de Orgulho e Preconceito, aceitavas o primeiro pedido do Mr. Darcy?', 'Nunca, que arrogante', 'Aceitava, via o potencial'],
  ['l', 'Como em O Principezinho, cuidavas da tua rosa mesmo sendo difícil?', 'Sempre', 'Ia ver outras rosas'],
  ['l', 'Seguias o Coelho Branco pela toca abaixo, como a Alice?', 'Seguia', 'Ficava a ler à sombra'],
  ['l', 'Em Peter Pan, ficavas na Terra do Nunca para nunca crescer?', 'Ficava', 'Voltava para crescer'],
  ['l', 'Nos Jogos da Fome, oferecias-te no lugar da tua irmã, como a Katniss?', 'Sem pensar', 'Não teria coragem'],
  ['l', 'N’Os Lusíadas, partias com Vasco da Gama para a Índia?', 'Partia já', 'Ficava a ver o mar'],
  ['l', 'Se tivesses o dom da Blimunda, do Memorial do Convento, de ver as pessoas por dentro, usavas?', 'Usava', 'Prefiro não saber'],
  ['l', 'No Ensaio sobre a Cegueira, se fosses a única pessoa a ver, contavas a alguém?', 'Contava', 'Guardava segredo'],
  ['l', 'Se o teu nariz crescesse como o do Pinóquio, quantas vezes crescia hoje?'],
  ['l', 'Se fosses a Cinderela, deixavas o sapato de propósito?', 'De propósito, claro', 'Foi azar'],
  ['l', 'No Feiticeiro de Oz, pedias coragem, coração ou cérebro? Porquê?'],
  ['l', 'Em Mulherzinhas, ficavas com o Laurie ou seguias o teu sonho, como a Jo?', 'Ficava com o Laurie', 'Seguia o meu sonho'],
  ['l', 'Se fosses o Conde de Monte Cristo, vingavas-te ou perdoavas?', 'Vingança, a frio', 'Perdoava e seguia'],
  ['l', 'Sozinho numa ilha, como o Robinson Crusoé: que três coisas levavas?'],
  ['l', 'Que livro gostavas de poder ler outra vez pela primeira vez?'],
  ['t', 'O chefe responde «ok.» com ponto final. O que pensas?', 'Vou ser despedido', 'Está só ocupado'],
  ['t', 'Ganhavas a lotaria. Ias trabalhar no dia seguinte?', 'Ia, para me despedir em grande', 'Nunca mais lá punha os pés'],
  ['t', 'Um colega fica com o mérito do teu trabalho numa reunião. O que fazes?', 'Corrijo ali mesmo', 'Falo com ele depois'],
  ['t', 'Reunião que podia ser um e-mail. Tu…', 'Digo-o em voz alta', 'Sorrio e faço a lista das compras'],
  ['t', 'Teletrabalho ou escritório?', 'Pijama e portátil', 'Café com os colegas'],
  ['t', 'Sexta, 17h55, o chefe pede «só uma coisinha». O que fazes?', 'Faço, que remédio', 'Já saí… em espírito'],
  ['t', 'Se pudesses ter qualquer profissão sem estudar, qual escolhias?'],
  ['t', 'Descobres que o colega novo ganha mais do que tu. O que fazes?', 'Peço aumento já', 'Começo a procurar outro emprego'],
  ['t', 'Na festa da empresa, és…', 'O rei da pista', 'Quem sai cedo'],
  ['t', 'O que aprendeste no teu primeiro emprego que nunca esqueceste?'],
  ['t', 'Mandaste uma mensagem sobre o chefe… ao próprio chefe. O que fazes?', 'Culpo o corretor', 'Assumo e rio-me'],
  ['t', 'Qual foi o trabalho mais estranho que já fizeste?'],
  ['r', 'O teu par esquece-se do teu aniversário. O que fazes?', 'Faço de conta que não reparei', 'Ele vai ouvir'],
  ['r', 'Espreitar o telemóvel do par: sim ou não?', 'Nunca', 'Só uma espreitadela'],
  ['r', 'Primeiro encontro: quem paga?', 'Divide-se', 'Quem convidou'],
  ['r', 'O ex manda «Olá, desaparecido» às 2 da manhã. Respondes?', 'Visto e não respondo', 'Respondo… por curiosidade'],
  ['r', 'Apaixonavas-te pelo teu melhor amigo?', 'Já aconteceu', 'Nunca, estragava tudo'],
  ['r', 'Qual foi o gesto mais bonito que alguém fez por ti?'],
  ['r', 'O teu par detesta o teu prato favorito. E agora?', 'Mudo a receita', 'Cada um come o seu'],
  ['r', 'Mensagem de bom dia todos os dias: amor ou exagero?', 'Amor', 'Exagero'],
  ['r', 'Pedido de casamento surpresa, em público?', 'Sim, com plateia', 'Nunca, só a dois'],
  ['r', 'A sogra aparece sem avisar ao domingo. Tu…', 'Ponho mais um prato', 'Finjo que não estou'],
  ['r', 'Para ti, o que é um amor para a vida?'],
  ['r', 'Depois de uma discussão, quem pede desculpa primeiro?', 'Eu, sempre', 'Nunca sou eu'],
  ['r', 'Voltavas para um ex se ele mudasse mesmo?', 'Segundas oportunidades existem', 'Ex é ex'],
  ['r', 'Que conselho davas a ti próprio no primeiro amor?'],
  ['r', 'Uma amiga pede-te para mentires ao namorado por ela. Tu…', 'Amigas primeiro', 'Não minto'],
  ['e', 'Se pudesses jantar com qualquer pessoa, de qualquer época, quem escolhias?'],
  ['e', 'Acordavas amanhã com 10 anos outra vez. O que fazias diferente?'],
  ['e', 'Se os animais falassem, qual seria o mais antipático?'],
  ['e', 'Ficas invisível durante um dia. O que fazes?'],
  ['e', 'Se pudesses dizer uma coisa a ti mesmo há 10 anos, o que dizias?'],
  ['e', 'Ganhas uma viagem, mas só podes ir sozinho. Vais?', 'Vou já', 'Sem companhia não'],
  ['e', 'Uma bola de cristal mostra o teu futuro. Olhavas?', 'Olhava', 'Prefiro a surpresa'],
  ['e', 'Se a tua vida fosse uma canção, qual era o título?'],
  ['e', 'Qual é a coisa pequena que te faz o dia melhor?'],
  ['e', 'Um mês sem telemóvel por 5000\u00a0€. Aceitas?', 'Aceito já', 'Nem pensar'],
  ['e', 'Nunca mais comer chocolate ou nunca mais beber café?', 'Adeus chocolate', 'Adeus café'],
  ['e', 'Encontras uma lâmpada mágica com um só desejo. O que pedes?'],
  ['e', 'Quem é a pessoa que mais te fez rir na vida?'],
  ['e', 'Se pudesses voltar a viver um dia da tua vida, qual era?'],
  ['e', 'Se escrevessem um livro sobre a tua vida, qual era o título?'],
  ['e', 'Uma noite sozinho num castelo assombrado por 1000\u00a0€?', 'Fico', 'Nem por um milhão'],
  ['e', 'Recebias uma carta de alguém do teu passado. De quem gostavas que fosse?'],
  ['e', 'Se tivesses mais uma hora por dia, o que fazias com ela?'],
  ['e', 'Qual foi o melhor conselho que alguém te deu?'],
  ['e', 'Se pudesses mudar de signo por um dia, qual escolhias?'],
  ['e', 'Vizinho com a música alta às 2 da manhã. Tu…', 'Bato à porta', 'Ponho a minha mais alta'],
  ['e', 'Qual é o cheiro que te leva logo à infância?'],
  ['e', 'Ganhavas um talento novo amanhã. Qual querias?']
];
// época: [início mmdd, fim mmdd, categoria, pergunta, A, B] — nestes dias alterna com as perguntas gerais
const DIL_SEASON = [
  ['1201', '1224', 'n', 'Vais ao jantar de Natal e ninguém fala contigo. O que fazes?', 'Vou para a cozinha ajudar', 'Lanço o tema mais polémico'],
  ['1201', '1224', 'n', 'O tio pergunta pela 10.ª vez «então, e namorados?». Respondes…', 'Com uma piada', 'Com outra pergunta'],
  ['1201', '1224', 'n', 'Recebes uma prenda horrível de quem gostas. O que fazes?', 'Adoro! (mentira)', 'Digo a verdade, com jeito'],
  ['1201', '1224', 'n', 'Na noite de Natal: bacalhau ou peru?', 'Bacalhau, sempre', 'Peru'],
  ['1201', '1224', 'n', 'Qual é a tua memória de Natal mais bonita?'],
  ['1201', '1224', 'n', 'Se o Pai Natal lesse as tuas mensagens deste ano, recebias prenda?', 'Claro, portei-me bem', 'Carvão, de certeza'],
  ['1201', '1224', 'n', 'Prendas: abrir na noite de 24 ou na manhã de 25?', 'Na noite de 24', 'Na manhã de 25'],
  ['1201', '1224', 'n', 'No amigo secreto calha-te o chefe. O que lhe ofereces?'],
  ['1201', '1224', 'n', 'Quem gostavas de ter este ano à mesa de Natal?'],
  ['1201', '1224', 'n', 'Árvore de Natal: verdadeira ou artificial?', 'Verdadeira, pelo cheiro', 'Artificial, dura anos'],
  ['1201', '1224', 'n', 'Como o Grinch: se tivesses de devolver o Natal a uma vila inteira, por onde começavas?'],
  ['1224', '1225', 'n', 'Noite de Natal: o que estás mesmo a pensar neste momento? 😄'],
  ['1224', '1225', 'n', 'Qual foi a prenda que mais te tocou este ano, dada ou recebida?'],
  ['1224', '1225', 'n', 'Natal de pijama no sofá ou mesa cheia com a família toda?', 'Pijama e sofá', 'Mesa cheia'],
  ['1226', '1231', 's', 'O que deixas neste ano e não levas para o próximo?'],
  ['1226', '1231', 's', 'Que desejo pedes nas 12 passas?'],
  ['1226', '1231', 's', 'Qual foi o melhor momento do teu ano?'],
  ['1226', '1231', 's', 'À meia-noite: beijo, abraço ou passas?'],
  ['0101', '0110', 's', 'Que resolução já sabes que não vais cumprir?'],
  ['0101', '0110', 's', 'Qual é a primeira coisa que queres fazer este ano?'],
  ['0207', '0214', 'r', 'Dia dos Namorados: jantar fora ou sofá e pizza?', 'Jantar fora', 'Sofá e pizza'],
  ['0207', '0214', 'r', 'Qual foi a declaração mais bonita (ou mais desastrada) que já recebeste?'],
  ['0207', '0214', 'r', 'Mandavas uma carta anónima a quem gostas?', 'Mandava', 'Nunca, digo na cara'],
  ['0315', '0319', 's', 'O que aprendeste com o teu pai, ou com quem fez esse papel?'],
  ['0425', '0505', 's', 'Que frase da tua mãe (ou da tua avó) ainda ouves na cabeça?'],
  ['0610', '0629', 's', 'Santos Populares: sardinha no pão ou bifana?', 'Sardinha no pão', 'Bifana'],
  ['0610', '0629', 's', 'O manjerico: dura o ano todo ou morre na mesma semana?', 'Dura o ano todo', 'Morre na semana'],
  ['0701', '0831', 's', 'Praia ou piscina?', 'Praia', 'Piscina'],
  ['0701', '0831', 's', 'Férias: tudo planeado ou ao sabor do vento?', 'Tudo planeado', 'Ao sabor do vento'],
  ['0701', '0831', 's', 'Qual é o cheiro que te lembra o verão?'],
  ['0901', '0915', 's', 'Que professor nunca esqueceste, e porquê?'],
  ['0901', '0915', 's', 'Na escola eras da primeira fila ou do fundo da sala?', 'Primeira fila', 'Fundo da sala'],
  ['1025', '1031', 's', 'Num filme de terror, eras o primeiro a desaparecer ou quem sobrevive?', 'O primeiro a desaparecer', 'Quem sobrevive'],
  ['1025', '1031', 's', 'Halloween: doce ou travessura?', 'Doce', 'Travessura']
];
function dilemaFor(d = todayStr()) {
  const n = dzDay(d), md = d.slice(5, 7) + d.slice(8, 10), S = DIL_SEASON.filter(x => md >= x[0] && md <= x[1]), D = S.filter(x => x[0] === '1224'), pack = x => ({ c: x[2], q: x[3], a: x[4] || '', b: x[5] || '' });
  if (D.length) return pack(D[n % D.length]);
  const G = {}; S.forEach(x => (G[x[0] + x[1]] = G[x[0] + x[1]] || []).push(x));
  for (const k in G) { const L = G[k], y = d.slice(0, 4), st = noonJd(`${y}-${k.slice(0, 2)}-${k.slice(2, 4)}`), len = noonJd(`${y}-${k.slice(4, 6)}-${k.slice(6, 8)}`) - st + 1, off = Math.round(noonJd(d) - st), sp = len >= 2 * L.length ? Math.floor(len / L.length) : 1;
    if (off % sp === 0 && off / sp < L.length) return pack(L[off / sp]); } // cada pergunta da época sai uma vez, espalhadas pela época
  const x = DILEMAS[(n * dzStride(DILEMAS.length)) % DILEMAS.length]; return { c: x[0], q: x[1], a: x[2] || '', b: x[3] || '' };
}
// os melhores comentários de ontem: mais gostos e respostas, e quem disse o signo; filtro de palavrões, links, @, telefones e e-mails
const DZ_BAD = /caralh|\bfod[aeio]|merd[ae]|\bputa|\bcona\b|\bpi[cç]a\b|cabr[aã]o|\bfdp\b|\bcrl\b|\bpqp\b|otári|paneleir|\bcu\b|porra/i;
function dzClean(t) { t = String(t || '').replace(/\s+/g, ' ').trim(); if (t.length < 6 || t.length > 260 || DZ_BAD.test(t) || /https?:|www\.|\.(com|pt|net)\b|@\w|\S+@\S+\.\S+|\d[\d .-]{6,}\d/i.test(t) || !/[a-zà-ÿ]{3}/i.test(t)) return ''; return t.length > 150 ? t.slice(0, 147).replace(/\s+\S*$/, '') + '…' : t; }
function dzPickTop(items) {
  const best = new Map();
  (items || []).forEach(c => { const t = dzClean(c.t); if (!t) return; const si = dzSign(t), sc = 2 * (c.likes || 0) + 3 * (c.replies || 0) + (si >= 0 ? 1.5 : 0) + Math.min(t.length, 80) / 80; const o = { t, si, likes: c.likes || 0, sc }; const k = c.user || t; if (!best.has(k) || best.get(k).sc < sc) best.set(k, o); });
  return [...best.values()].sort((a, b) => b.sc - a.sc).slice(0, 3);
}
const DZ_VIBE = ['coragem primeiro, perguntas depois 🔥', 'com calma e bom gosto 🌱', 'com duas ideias ao mesmo tempo 🌬️', 'com o coração na mão 💧', 'com estilo e muito brilho ☀️', 'com tudo bem pensado 🌱', 'sempre a procurar o equilíbrio 🌬️', 'com intensidade máxima 💧', 'à aventura, sem filtro 🔥', 'com um plano B no bolso 🌱', 'de forma única e diferente 🌬️', 'a sonhar acordado 💧'];
function dzTopPanel(ctx, P, top, y0, still, t, t0) {
  ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 38px Cinzel'; ctx.fillText('ONTEM PERGUNTÁMOS', 540, y0);
  ctx.fillStyle = '#fff'; ctx.font = '700 56px "Cormorant Garamond"'; const L = linesOf(ctx, P.q, 920).slice(0, 3); L.forEach((l, i) => ctx.fillText(l, 540, y0 + 80 + i * 62)); let y = y0 + 80 + (L.length - 1) * 62 + 90;
  ctx.fillStyle = '#ffe9a8'; ctx.font = '700 44px Manrope'; ctx.fillText('As vossas melhores respostas 🏆', 540, y); y += 60; const md = ['🥇', '🥈', '🥉'];
  top.forEach((c, k) => { const a = still ? 1 : dzEase((t - t0 - k * 1.1) / .5); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = 'italic 600 50px "Cormorant Garamond"'; const Q = linesOf(ctx, `«${c.t}»`, 770).slice(0, 4), h = 120 + Q.length * 58, yy = y + (1 - a) * 40;
    ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(ctx, 70, yy, 940, h, 34); ctx.fill(); ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = `60px ${EMOJI_F}`; ctx.fillText(md[k], 98, yy + 84);
    ctx.fillStyle = c.si >= 0 ? elc(SIGNS[c.si]) : '#f2c76e'; ctx.font = `700 38px Manrope,${SYMF}`; ctx.fillText(c.si >= 0 ? `${SG(c.si)} ${SIGNS[c.si].n}` : 'Alguém respondeu', 190, yy + 62);
    if (c.likes > 0) { ctx.textAlign = 'right'; ctx.fillStyle = '#ffd1dc'; ctx.font = '700 32px Manrope'; ctx.fillText('❤️ ' + c.likes, 975, yy + 62); ctx.textAlign = 'left'; }
    ctx.fillStyle = '#fff'; ctx.font = 'italic 600 50px "Cormorant Garamond"'; Q.forEach((l, i) => ctx.fillText(l, 190, yy + 128 + i * 58)); ctx.restore(); y += h + 34; });
  return y;
}
function dilemaSpec(d, opt = {}) {
  const P = dilemaFor(d), C = DIL_CAT[P.c], top = (opt.top || []).slice(0, 3), prev = opt.prev ? dilemaFor(opt.prev) : null, T1 = top.length && prev ? 10 : 0, dur = T1 ? 19.5 : 11;
  const cap = `🎬 Dilema do dia: ${P.q}\n\n${P.a ? `A) ${P.a}\nB) ${P.b}\n\n` : ''}E tu, o que farias? 👇 As respostas mais votadas aparecem no próximo dilema ✨\n\n#signos #astrologia #dilema #zodiaco ${C[2]}`;
  const frame = (ctx, t, still) => {
    const ph2 = T1 && !still ? dzEase((t - T1) / .6) : 0;
    if (ph2 < 1) { ctx.save(); ctx.globalAlpha = 1 - ph2; let y = dzHead(ctx, `${C[1]} · Dilema do dia`, '', 260); ctx.font = `90px ${EMOJI_F}`; ctx.textAlign = 'center'; ctx.fillText(C[0], 540, 400);
      ctx.fillStyle = '#fff'; ctx.font = '700 66px "Cormorant Garamond"'; const L = linesOf(ctx, P.q, 930).slice(0, 5); L.forEach((l, i) => ctx.fillText(l, 540, 530 + i * 74)); y = 530 + (L.length - 1) * 74 + 100;
      const opts = P.a ? [['A', P.a], ['B', P.b]] : [['✍️', 'Escreve a tua resposta']];
      opts.forEach(([k, txt], i) => { const a = still ? 1 : dzEase((t - 1.4 - i * .8) / .45); if (a <= 0) return; const yy = y + i * 220 + (1 - a) * 50; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(ctx, 90, yy, 900, 190, 38); ctx.fill(); ctx.strokeStyle = 'rgba(242,199,110,.55)'; ctx.lineWidth = 3; rr(ctx, 90, yy, 900, 190, 38); ctx.stroke();
        if (k.length === 1) { ctx.fillStyle = '#f2c76e'; ctx.beginPath(); ctx.arc(180, yy + 95, 52, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#1b1030'; ctx.font = '800 56px Manrope'; ctx.textAlign = 'center'; ctx.fillText(k, 180, yy + 115); } else { ctx.font = `60px ${EMOJI_F}`; ctx.textAlign = 'center'; ctx.fillText(k, 180, yy + 117); }
        ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.font = '600 44px Manrope'; const Lo = linesOf(ctx, txt, 700).slice(0, 2); Lo.forEach((l, j) => ctx.fillText(l, 262, yy + 111 + (j - (Lo.length - 1) / 2) * 54)); ctx.restore(); });
      const e = still ? 1 : dzEase((t - 4.6) / .6); dzFoot(ctx, 'E tu, o que farias? 👇', 1660, e); if (e > 0) { ctx.save(); ctx.globalAlpha *= e; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = 'italic 600 44px "Cormorant Garamond"'; ctx.fillText('As melhores respostas saem no próximo dilema ✨', 540, 1732); ctx.restore(); }
      ctx.restore(); }
    if (ph2 > 0) { ctx.save(); ctx.globalAlpha = ph2; dzTopPanel(ctx, prev, top, 250, false, t, T1 + .5); dzFoot(ctx, 'Obrigado por responderem 💛', 1790, dzEase((t - T1 - 4.5) / .6)); ctx.restore(); }
  };
  return { dur, hookY: 1250, cap, frame, P };
}
// story com o top 3 de ontem (vídeo curto, 9:16)
async function dilemaStory(prev, top) {
  const P = dilemaFor(prev), bgc = reelBg('story' + prev);
  const draw = (ctx, t) => { ctx.drawImage(bgc, 0, 0); ctx.save(); ctx.globalAlpha = dzEase(t / .5); dzTopPanel(ctx, P, top, 300, false, t, .4); ctx.restore(); dzFoot(ctx, 'O dilema de hoje já está no feed 👀', 1720, dzEase((t - 3.6) / .5)); brandFoot(ctx, 1080, 1920); };
  return recordAnim(draw, 8, 1080, 1920, null, '');
}
