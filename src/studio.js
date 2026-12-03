// ===== Estúdio de posts, Tarot (3 cartas, casal, semana), ouvir o dia, ano astral, contagens, sonhos, visita guiada =====
const SG = i => SIGNS[i].g + VS;
const copyAny = async t => { try { await navigator.clipboard.writeText(t); toast('Legenda copiada 📋'); } catch (e) { if (copySync(t)) toast('Legenda copiada 📋'); else toast('Não deu para copiar'); } };
const TAGS = '#horoscopo #signos #astrologia #horoscopodiario #portugal'; // no máximo 5; #portugal ajuda a chegar a quem está cá
const mondayOf = ds => dayStr(noonJd(ds) - ((wdOf(ds) + 6) % 7));

// ---------- conteúdos ----------
const QUANDO = {
  'é segunda-feira': ['Já começou a semana a correr', 'Nem fala antes do café', 'Já mudou de plano três vezes', 'Saudades do sofá de domingo', 'Chega atrasado, mas com estilo', 'Já tem a semana numa lista', 'Não sabe que roupa vestir', 'Olhar que diz «nem penses»', 'Já marcou o fim de semana', 'Já trabalhou duas horas', 'Esqueceu-se que era segunda', 'Ainda está a sonhar'],
  'têm fome': ['Fica zangado em 3 segundos', 'Já está a comer', 'Só fala de comida', 'Cozinha para a família toda', 'Quer o restaurante mais caro', 'Lê os ingredientes todos', 'Não decide onde comer', 'Come em silêncio e não partilha', 'Prova tudo o que há', 'Primeiro acaba o trabalho', 'Inventa uma receita estranha', 'Come chocolate e chora'],
  'chega o Natal': ['Abre as prendas antes do tempo', 'Só pensa nos doces', 'Manda 200 mensagens de Boas Festas', 'Chora a ver fotos antigas', 'Quer a árvore mais bonita da rua', 'Embrulhos perfeitos, com laço', 'Decoração toda a condizer', 'Adivinha as prendas pelo peso', 'Passa o Natal noutro país', 'Fez o orçamento em julho', 'Natal alternativo, sem regras', 'Ainda acredita no Pai Natal'],
  'estão apaixonados': ['Declara-se no primeiro dia', 'Prepara um jantar romântico', 'Escreve mensagens enormes', 'Já imaginou o casamento', 'Quer ser o centro das atenções', 'Analisa cada palavra do outro', 'Anda nas nuvens o dia todo', 'Intenso, ciumento e leal', 'Leva-te numa aventura', 'Mostra amor com ações', 'Diz que não, mas está caidinho', 'Escreve poemas e vê filmes românticos'],
  'alguém lhes mexe nas coisas': ['Explode na hora', 'Silêncio que mete medo', 'Nem repara', 'Fica magoado uma semana', '«Isso é MEU!»', 'Sabe exatamente o que mudou', 'Diz que não faz mal (faz)', 'Nunca esquece', 'Empresta tudo, sem stress', 'Já tinha tudo trancado', 'Nem sabe onde tem as coisas', 'Pede desculpa por estar no caminho'],
  'ficam sem bateria': ['Pânico total', 'Nem dá por isso', 'Pede carregador a toda a gente', 'Liga à mãe antes que acabe', 'Tira a powerbank com estilo', 'Tem sempre carregador na mala', 'Não sabe o que fazer à vida', 'Aproveita para desaparecer', 'Ótimo, mais aventura', 'Carregou ontem à noite, claro', 'Aproveita para ler um livro', 'Nem sabe onde pôs o telemóvel'],
  'recebem o ordenado': ['Gasta metade no primeiro dia', 'Põe logo de parte para poupar', 'Já não sabe onde gastou', 'Paga as contas da família', 'Compra algo que dá nas vistas', 'Faz uma folha de Excel', 'Compra um mimo «merecido»', 'Ninguém sabe quanto ganha', 'Marca já uma viagem', 'Investe antes de gastar', 'Doa para uma causa', 'Esquece-se que recebeu'],
  'estão doentes': ['Vai trabalhar na mesma', 'Fica na cama com mantinha', 'Pesquisa os sintomas todos', 'Quer colo e sopa da mãe', 'Doente, mas com drama', 'Já tem o kit de farmácia', 'Pede desculpa por estar doente', 'Não diz a ninguém', 'Diz que é só uma constipação', 'Trabalha de casa com febre', 'Diz que vai a pé ao médico', 'Fica doente só de ouvir falar'],
  'vão de férias': ['Já está no aeroporto', 'Só pensa na comida do sítio', 'Leva 3 malas para 2 dias', 'Leva a casa inteira', 'Fotos para o Instagram', 'Plano ao minuto', 'Ainda não decidiu o destino', 'Destino secreto', 'Viagem de última hora', 'Responde a e-mails na praia', 'Vai para um sítio que ninguém conhece', 'Só quer ver o mar'],
  'discutem': ['Grita e esquece em 5 minutos', 'Não muda de ideias, nunca', 'Ganha pelo cansaço', 'Chora e depois faz as pazes', 'Tem sempre a última palavra', 'Corrige até a gramática', 'Evita a discussão a todo o custo', 'Guarda tudo para mais tarde', 'Diz a verdade sem filtro', 'Responde com factos e datas', 'Muda de assunto', 'Pede desculpa mesmo sem culpa'],
  'estão no trânsito': ['Buzina sem parar', 'Põe música e relaxa', 'Fala ao telefone o caminho todo', 'Liga a avisar que se atrasa', 'Canta alto de janela aberta', 'Já tinha visto o melhor caminho', 'Deixa passar toda a gente', 'Olha fixamente para o carro do lado', 'Inventa um atalho', 'Saiu de casa 1 hora mais cedo', 'Vai de trotinete', 'Perde-se a pensar na vida'],
  'é sexta-feira': ['Já está no jantar de grupo', 'Pizza e sofá', 'Tem três planos ao mesmo tempo', 'Fica em casa com a família', 'Põe a roupa mais bonita', 'Arruma a casa antes de sair', 'Não decide para onde ir', 'Desaparece até segunda', 'Diz sim a tudo', 'Ainda está a trabalhar', 'Festa num sítio alternativo', 'Série e mantinha'],
  'estão a fazer dieta': ['Desiste ao segundo dia', 'Dieta só a partir de segunda', 'Já experimentou cinco dietas', 'Faz dieta, mas cozinha para todos', 'Dieta com fotos no ginásio', 'Pesa tudo na balança', 'Só come salada à frente dos outros', 'Ninguém sabe que está de dieta', '«Só um bocadinho» de bolo', 'Plano de 12 semanas', 'Inventa a sua própria dieta', 'Come chocolate às escondidas'],
  'recebem uma mensagem': ['Responde 2 segundos depois', 'Viu, mas responde amanhã', 'Responde com 10 mensagens', 'Fica preocupado(a) com a resposta', 'Responde com um áudio de 5 minutos', 'Responde com a pontuação certa', 'Escreve, apaga, escreve outra vez', 'Viu e não vai responder', 'Responde com um meme', 'Responde só no horário de trabalho', 'Desliga as notificações', 'Esqueceu-se de responder há 3 dias'],
  'estão no ginásio': ['Levanta mais peso que todos', 'Vai pelo pequeno-almoço depois', 'Fala mais do que treina', 'Treina com a melhor amiga', 'Espelho e selfie', 'Treino escrito num caderno', 'Vai à aula de dança', 'Treino intenso em silêncio', 'Muda de modalidade todos os meses', 'Nunca falha um treino', 'Treina à noite, sozinho(a)', 'Faz ioga e respira'],
  'vão ao supermercado': ['Entra e sai em 5 minutos', 'Prova tudo o que dão a provar', 'Vai buscar pão e volta com 20 coisas', 'Compra para um mês inteiro', 'Só marcas boas', 'Lista por corredores', 'Fica meia hora a escolher iogurtes', 'Vai à hora a que não há ninguém', 'Experimenta produtos novos', 'Compara preços ao cêntimo', 'Compra coisas estranhas', 'Esquece o saco em casa'],
  'acordam de manhã': ['Salta da cama logo', 'Mais 5 minutinhos… 10 vezes', 'Já está no telemóvel', 'Faz o pequeno-almoço para todos', 'Uma hora ao espelho', 'Cama feita antes do café', 'Não decide o que vestir', 'Ninguém lhe pode falar', 'Acorda já a cantar', 'Acordou antes do despertador', 'Acordou com uma ideia genial', 'Ainda está a sonhar'],
  'estão com ciúmes': ['Diz tudo na cara', 'Fica calado(a) e amuado(a)', 'Faz-se de desentendido(a)', 'Chora às escondidas', 'Fica mais bonito(a) para provocar', 'Analisa todas as fotos', 'Finge que não liga', 'Investigação digna de detetive', 'Ri-se e segue em frente', 'Fica frio(a) como gelo', 'Diz que não acredita em ciúmes', 'Imagina mil cenários'],
  'vão a um casamento': ['Primeiro na pista de dança', 'Já está no buffet', 'Conhece toda a gente', 'Chora na cerimónia toda', 'Vai mais bonito(a) que os noivos', 'Chega 30 minutos mais cedo', 'Muda de roupa 3 vezes antes', 'Observa tudo do canto', 'Último a ir embora', 'Já está a pensar no trabalho', 'Faz amizade com o DJ', 'Chora no discurso dos pais'],
  'estão de mau humor': ['Explode com tudo', 'Só passa com comida', 'Fala sem parar para desabafar', 'Precisa de mimo', 'Quer que todos reparem', 'Arruma a casa toda', 'Disfarça com um sorriso', 'Ninguém se aproxima', 'Passa em 10 minutos', 'Trabalha ainda mais', 'Isola-se com música', 'Chora a ver um filme'],
  'é dia de anos deles': ['Quer festa e bolo gigante', 'Quer jantar bom e prendas', 'Faz duas festas diferentes', 'Festa só com a família', 'Conta os likes nas fotos', 'Organiza a festa ao pormenor', 'Quer que todos se deem bem', 'Ninguém sabe que faz anos', 'Faz uma viagem', 'Diz que é um dia normal', 'Festa temática original', 'Chora com as mensagens'],
  'veem uma aranha': ['Mata-a logo', 'Não se mexe do sofá', 'Grita e filma ao mesmo tempo', 'Chama alguém para ajudar', 'Sai da sala com drama', 'Limpa a casa toda a seguir', 'Pede com jeitinho para a tirarem', 'Fica a vigiá-la a noite toda', 'Leva-a lá para fora', 'Já tinha visto e ignorou', 'Dá-lhe um nome', 'Sente pena da aranha'],
  'vão às compras de roupa': ['Compra a primeira coisa', 'Só compra qualidade', 'Leva 10 peças para o provador', 'Compra para os filhos', 'Tudo o que brilha', 'Já sabe exatamente o que quer', 'Pede opinião a toda a gente', 'Compra tudo preto', 'Compra num país diferente', 'Só nos saldos', 'Loja vintage e única', 'Compra pela cor'],
  'perdem as chaves': ['Arromba a porta', 'Espera calmamente', 'Liga a 5 pessoas', 'Liga à mãe', 'Culpa toda a gente', 'Nunca perde as chaves', 'Procura em todos os bolsos', 'Sabe quem as levou', 'Estavam na mão o tempo todo', 'Tem cópias escondidas', 'Inventa um sistema novo', 'Estavam no frigorífico']
};
const ORDEM = {"teimoso": [1, 4, 7, 9, 0, 10, 5, 3, 8, 2, 6, 11], "romântico": [11, 6, 3, 1, 4, 7, 0, 5, 2, 8, 9, 10], "atrasado": [11, 8, 2, 6, 4, 10, 0, 3, 1, 7, 5, 9], "ciumento": [7, 1, 4, 3, 0, 9, 5, 11, 6, 2, 10, 8], "gastador": [4, 6, 8, 0, 1, 2, 11, 3, 10, 7, 5, 9], "dramático": [4, 3, 11, 7, 0, 6, 2, 1, 8, 5, 10, 9], "organizado": [5, 9, 1, 7, 3, 6, 10, 4, 0, 2, 8, 11], "aventureiro": [8, 0, 10, 2, 4, 7, 11, 6, 1, 9, 3, 5], "falador": [2, 8, 4, 6, 0, 10, 11, 3, 1, 5, 7, 9], "guloso": [1, 3, 4, 8, 11, 6, 0, 2, 7, 10, 5, 9], "sincero": [8, 0, 10, 5, 7, 9, 2, 4, 1, 6, 3, 11], "misterioso": [7, 11, 10, 9, 3, 5, 1, 6, 4, 2, 8, 0], "preguiçoso": [1, 11, 6, 3, 4, 2, 8, 10, 7, 0, 9, 5], "competitivo": [0, 4, 7, 9, 8, 1, 5, 10, 2, 6, 3, 11], "sensível": [11, 3, 6, 1, 4, 7, 5, 2, 0, 10, 8, 9]};
const PQUANDO = {"ouvem o saco dos biscoitos": ["Já está à porta da cozinha", "Senta-se sem ninguém pedir", "Ladra/mia para toda a casa", "Olhar de quem não come há dias", "Exige o biscoito maior", "Espera em fila, bem educado", "Faz a sua melhor pose", "Aparece do nada, em silêncio", "Salta até ao teto", "Calcula quantos ainda há", "Abre o saco sozinho", "Já sonhava com isto"], "é hora do banho": ["Foge a correr pela casa", "Finge-se de morto", "Negocia com o olhar", "Chora como se fosse o fim", "Adora: fica lindo depois", "Já se lavou sozinho", "Aceita, mas com cara de drama", "Planeia a vingança", "Transforma o banho em festa", "Aguenta com dignidade", "Desaparece antes de começar", "Adora água, salta para a banheira"], "vão ao veterinário": ["Entra a puxar a trela", "Agarra-se ao chão da entrada", "Faz amizade com a sala toda", "Treme no colo do dono", "Quer mimos de toda a equipa", "Fica imóvel e muito sério", "Encanta o veterinário", "Olha fixamente para a seringa", "Quer cheirar tudo", "Paciente, como um senhor", "Tenta abrir a porta para fugir", "Esconde a cabeça no braço do dono"], "chega uma visita": ["Primeiro a chegar à porta", "Só se mexe se houver comida", "Mostra todos os brinquedos", "Fica no colo do dono, desconfiado", "Faz um espetáculo na sala", "Cheira os sapatos todos", "Faz charme à visita", "Observa tudo debaixo do sofá", "Salta para cima da visita", "Ignora, tem mais que fazer", "Senta-se no lugar da visita", "Dá logo carinho a toda a gente"], "o dono sai de casa": ["Ladra/mia até a porta fechar", "Volta para a cama quentinha", "Fala com os vizinhos todos", "Espera à porta, o dia todo", "Ocupa o sofá inteiro", "Arruma os brinquedos (ou não)", "Fica à janela a suspirar", "Investiga o roupeiro", "Faz uma festa na casa vazia", "Dorme com horário certo", "Inventa uma travessura nova", "Dorme abraçado à camisola do dono"], "veem outro animal na rua": ["Avança logo para conhecer", "Nem levanta a cabeça", "Faz mil perguntas com o focinho", "Esconde-se atrás das pernas do dono", "Pavoneia-se a passar", "Avalia de cima a baixo", "Quer logo ser amigo", "Fixa o olhar, não pestaneja", "Quer brincar já!", "Segue em frente, com classe", "Faz um som que ninguém conhece", "Fica a sonhar com o novo amigo"]};
const COMO = {"como cafés": ["Bica escaldada, bebida de pé", "Galão com pastel de nata ao lado", "Meia de leite… e depois um chá", "Cevada da avó", "Cappuccino com coração desenhado", "Abatanado, sem açúcar, a horas", "Ainda está a escolher o café", "Café duplo, bem forte", "Café num aeroporto qualquer", "Bica rápida entre reuniões", "Café de aveia com canela", "Chocolate quente com natas"], "como doces portugueses": ["Bola de Berlim, sem esperar", "Pastel de nata, sempre dois", "Queijadas (uma de cada)", "Arroz-doce da avó", "Pão de ló bem dourado", "Ovos moles, perfeitos", "Travesseiro, elegante", "Bolo de chocolate negro", "Pastel comido na rua", "Bolo-rei: tradição é tradição", "Pastel de nata vegan", "Baba de camelo"], "como praias portuguesas": ["Nazaré, ondas gigantes", "Comporta, rede e petiscos", "Caparica, sempre a mexer", "A praia da aldeia, com a família", "Vilamoura, para ser visto", "Praia com bandeira azul", "A praia mais bonita do Algarve", "Praia escondida na falésia", "Ericeira, prancha no carro", "Cascais, tudo organizado", "Praia secreta na Costa Vicentina", "Porto Covo ao pôr do sol"], "como avós portuguesas": ["«Come, que estás magrinho!»", "Panela de sopa para 20", "Sabe as novidades da aldeia toda", "Guarda os desenhos dos netos", "Avó vaidosa, sempre de brincos", "Naperons engomados", "Faz as pazes na família", "Sabe tudo e não diz nada", "Avó que faz excursões", "Dinheiro guardado no colchão", "Usa o WhatsApp melhor que tu", "Chora a ver a novela"], "no grupo de WhatsApp da família": ["Responde «OK» em maiúsculas", "Só aparece para combinar almoços", "14 áudios seguidos", "«Bom dia» com flores e brilhos", "Manda selfies todos os dias", "Corrige os erros dos outros", "Põe 👍 em tudo", "Lê tudo e não responde", "Manda fotos de viagens", "Só fala de contas e datas", "Silenciou o grupo em 2019", "Partilha correntes da sorte"], "como pratos portugueses": ["Francesinha picante", "Cozido à portuguesa", "Petiscos: um pouco de tudo", "A sopa da mãe", "Leitão da Bairrada", "Bacalhau com natas no ponto", "Polvo à lagareiro, elegante", "Alheira com mistério", "Sardinhas no São João", "Bacalhau à Brás de sempre", "Francesinha vegetariana", "Arroz de marisco"], "num jantar a dividir a conta": ["Paga tudo para despachar", "Só paga o que comeu", "Esqueceu-se da carteira", "Leva o que sobrou para casa", "Pede o vinho mais caro", "Faz as contas na calculadora", "«Divide-se por todos, é justo»", "Lembra-se de quem ficou a dever", "Já está noutro bar", "Pede fatura com contribuinte", "Paga a todos por MB Way", "Paga a parte de quem não pode"], "na reunião de condomínio": ["Quer resolver tudo já", "Só vota se não pagar mais", "Faz conversa paralela", "Leva bolo para todos", "Quer ser administrador", "Leu a ata toda", "Tenta pôr todos de acordo", "Sabe quem deixa o lixo fora de horas", "Não aparece: está de viagem", "Traz o orçamento em Excel", "Propõe painéis solares", "Fica com pena da vizinha"], "a estacionar": ["Em 2 segundos, torto", "Só à sombra", "Ao telefone, a estacionar", "Volta 3 vezes para ver se trancou", "Só mesmo à porta", "Perfeito no meio das linhas", "Não decide entre dois lugares", "Espera o lugar de alguém, imóvel", "Deixa o carro em qualquer lado", "Parque pago, mais seguro", "Foi de trotinete", "Pede desculpa ao carro do lado"], "no jantar de Natal": ["Abre os presentes às 21h", "Terceira dose de bacalhau", "Fala com os primos todos", "Chora no brinde", "Camisola de Natal mais brilhante", "Pôs a mesa com régua", "Evita a discussão política", "Sabe os segredos da família", "Conta histórias de viagens", "Já fez as contas do ano", "Trouxe um prato «diferente»", "Adormece no sofá a ver filmes"], "a embrulhar presentes": ["Fita-cola por todo o lado", "Papel caro, laço perfeito", "Embrulha enquanto conversa", "Um cartão para cada um", "Embrulhos dourados enormes", "Cantos perfeitos, à régua", "Tudo a combinar com a árvore", "Ninguém adivinha o que é", "Saco de papel e pronto", "Comprou tudo em novembro", "Embrulha em jornal, ecológico", "Esquece-se de tirar o preço"], "no amigo secreto": ["Diz logo quem lhe saiu", "Passa sempre do orçamento", "Troca o papel com alguém", "Prenda feita à mão", "Quer a prenda maior", "Fez uma lista de desejos", "Pede opinião a toda a gente", "Já sabe quem saiu a todos", "Prenda de última hora", "Cumpre o valor ao cêntimo", "Oferece uma experiência", "Chora ao abrir a prenda"], "na passagem de ano": ["Primeiro a saltar da cadeira", "Come as 12 passas… e mais", "Deseja bom ano a 200 contactos", "Em casa, com a família", "Roupa nova, toda a brilhar", "Objetivos já escritos", "Beijo à meia-noite garantido", "Faz um pedido secreto", "Passa o ano noutro país", "Deita-se à meia-noite e meia", "Festa num sítio alternativo", "Chora com o fogo de artifício"], "com as resoluções de Ano Novo": ["Começa tudo no dia 1", "«A dieta começa segunda»", "15 resoluções, 0 cumpridas", "Ligar mais à família", "Ser ainda mais incrível", "Uma folha de Excel para tudo", "Ainda está a escolher", "Resoluções secretas", "Viajar mais, claro", "Cumpre todas até dezembro", "Mudar o mundo", "Sonhar mais alto"]};
const SEASON_TH = {"no jantar de Natal": [12], "a embrulhar presentes": [12], "no amigo secreto": [12], "na passagem de ano": [12], "com as resoluções de Ano Novo": [1]};
const SKY_TIPS = { rx: ['Confirma voos, reservas e mensagens', 'Lê bem antes de assinar', 'Faz cópias de segurança', 'Bom para rever e terminar coisas antigas'], cheia: ['Liberta o que já não te serve', 'Emoções à flor da pele: respira', 'Noite ótima para fotografar a Lua', 'Agradece o que já conseguiste'], nova: ['Escreve 3 desejos para este mês', 'Começa um projeto novo', 'Organiza a casa e a cabeça', 'Planta uma ideia e cuida dela'], ecl: ['Mudanças inesperadas abrem portas', 'Evita decisões precipitadas', 'Observa o que termina e o que começa', 'Nunca olhes para o Sol sem proteção'], dir: ['Mensagens e planos voltam a fluir', 'Bom para assinar o que adiaste', 'Retoma projetos parados', 'Ainda vai devagar uns dias: paciência'], sol: ['Nova energia no ar', 'Bom momento para recomeçar', 'Celebra os aniversariantes do signo', 'Ajusta os teus planos ao novo ritmo'] };
const POST_TYPES = [['sorte', '🍀 3 signos com mais sorte'], ['quando', '😂 Os signos quando…'], ['ordem', '🏆 Do mais ao menos…'], ['pquando', '🐾 Os patudos quando…'], ['como', '🇵🇹 Os signos como… (PT e Natal)'], ['pergunta', '🤔 Pergunta do signo'], ['resposta', '✨ A revelação da pergunta'], ['enigma', '🧩 Que signo sou eu?'], ['encontra', '🔎 Encontra o símbolo'], ['intruso', '🕵️ Qual é o intruso?'], ['escolhe', '🃏 Escolhe 1, 2 ou 3'], ['revela', '✨ Resposta do 1, 2 ou 3'], ['par', '💞 Identifica o teu par'], ['ceu', '🌕 Alerta do céu'], ['alma', '💫 Carta da Alma (4 cartões)']];
const POST_PLAN = [['ceu', 'Domingo: o céu da semana'], ['sorte', 'Segunda: começa a semana com sorte'], ['quando', 'Terça: humor para comentar'], ['pergunta', 'Quarta: pergunta do signo'], ['resposta', 'Quinta: a revelação (com o que responderam)'], ['par', 'Sexta: identifica o teu par'], ['quando', 'Sábado: humor de fim de semana']];
// ---------- desenho dos posts ----------
function postHead(ctx, W, kicker, title, y = 120) {
  ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 34px Cinzel'; ctx.fillText(kicker.toUpperCase(), W / 2, y);
  ctx.fillStyle = '#fff'; const fs = fitFont(ctx, title, W - 140, 74, 44, s => `700 ${s}px "Cormorant Garamond"`); ctx.font = `700 ${fs}px "Cormorant Garamond"`; const L = linesOf(ctx, title, W - 140).slice(0, 2); L.forEach((l, i) => ctx.fillText(l, W / 2, y + 80 + i * fs * 1.05)); return y + 80 + (L.length - 1) * fs * 1.05 + 40;
}
async function drawPost(type, opt = {}) {
  if (DES_T.includes(type)) return desafioPost(type, opt);
  if (type === 'dilema') { await fontsReady(); const S = dilemaSpec(todayStr()), c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'); x.drawImage(reelBg('dilema' + todayStr()), 0, 0); S.frame(x, 99, true); brandFoot(x, 1080, 1920); return { c, cap: S.cap }; }
  if (type === 'alma') { const cs = await soulPromoCanvases(); return { c: cs[0], cs, cap: `💫 Sabias que tens uma carta só tua no universo? Feita do teu nome e do momento em que nasceste, com um nº de série que mais ninguém tem.\n\n🛡️ No verso está o teu amuleto da alma: a tua fragilidade, a tua pedra, o teu metal, a tua planta e um selo feito com as letras do teu nome.\n\n👀 Algures existe a pessoa com a outra metade da tua constelação… 1 em cada 1300. Pode ser um amor, uma amizade para a vida ou alguém que te entende sem palavras.\n\nCria a tua grátis em ceudehoje.com e partilha-a no nosso grupo «Procuro a minha metade» 👥 facebook.com/groups/1868663767641653 💞\n\n#CartaDaAlma #ProcuroAMinhaMetade #almagemea #signos #astrologia` }; }
  await fontsReady(); const [c, ctx, W, H] = newCanvas(), t = todayStr(), seed = 'post' + type + t;
  const glyph = (i, x, y, s) => { ctx.font = `${s}px ${SYMF}`; ctx.fillStyle = elc(SIGNS[i]); ctx.fillText(SG(i), x, y); };
  if (type === 'sorte') {
    bg(ctx, W, H, seed, ['#2f8a4a', '#0a1f14']); const R = SIGNS.map((_, i) => readAny(i, t, 'semana', ST.modern)).sort((a, b) => b.overall - a.overall).slice(0, 3);
    let y = postHead(ctx, W, 'Esta semana', 'Os 3 signos com mais sorte') + 30; const md = ['🥇', '🥈', '🥉'];
    R.forEach((r, k) => { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.08)'; rr(ctx, 70, y, W - 140, 270, 34); ctx.fill(); ctx.restore(); ctx.textAlign = 'left'; ctx.font = `64px ${EMOJI_F}`; ctx.fillText(md[k], 100, y + 90); glyph(r.si, 230, y + 105, 96);
      ctx.fillStyle = '#fff'; ctx.font = '700 56px "Cormorant Garamond"'; ctx.fillText(SIGNS[r.si].n, 360, y + 85); ctx.fillStyle = '#ffe9a8'; ctx.font = '600 28px Manrope'; ctx.fillText(r.keyword, 360, y + 125);
      ctx.fillStyle = '#eef'; ctx.font = 'italic 500 30px Manrope'; wrap(ctx, `«${firstSentence(r.headline)}»`, 100, y + 180, W - 200, 38, 2, 'left'); y += 300; });
    brandFoot(ctx, W, H); return { c, cap: `🍀 Os 3 signos com mais sorte esta semana:\n🥇 ${SIGNS[R[0].si].n}\n🥈 ${SIGNS[R[1].si].n}\n🥉 ${SIGNS[R[2].si].n}\n\nO teu está na lista? Diz-nos se sentes essa sorte 🍀\n\n${TAGS}` };
  }
  if (type === 'quando' || type === 'pquando' || type === 'como') {
    const pet = type === 'pquando', pt = type === 'como', D = pet ? PQUANDO : pt ? COMO : QUANDO, K = Object.keys(D), th = D[opt.theme] ? opt.theme : K[Math.floor(seeded(seed)() * K.length)], L = D[th]; bg(ctx, W, H, seed, pet ? ['#2f8f6a', '#0a2a20'] : pt ? (SEASON_TH[th] ? ['#c23a3a', '#1a2a12'] : ['#2f6f9a', '#0a1a2a']) : ['#c2457a', '#2a0a20']);
    postHead(ctx, W, pet ? 'Os patudos de cada signo quando…' : pt ? 'Os signos…' : 'Os signos quando…', `…${th}`, 100); const cw = (W - 120) / 3, ch = 245;
    for (let i = 0; i < 12; i++) { const x = 60 + (i % 3) * cw, y = 290 + Math.floor(i / 3) * ch; ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.08)'; rr(ctx, x + 8, y, cw - 16, ch - 18, 26); ctx.fill(); ctx.restore(); ctx.textAlign = 'center'; glyph(i, x + cw / 2, y + 70, 54); ctx.fillStyle = '#f2c76e'; ctx.font = '700 24px Manrope'; ctx.fillText(SIGNS[i].n.toUpperCase(), x + cw / 2, y + 108); ctx.fillStyle = '#fff'; ctx.font = '500 25px Manrope'; wrap(ctx, L[i], x + cw / 2, y + 145, cw - 40, 31, 3, 'center'); }
    brandFoot(ctx, W, H); return { c, theme: th, cap: pt ? `${SEASON_TH[th] ? '🎄' : '🇵🇹'} Os signos ${th}\n\nQual destes és tu? 😂\n\n${TAGS} #humor${SEASON_TH[th] ? ' #natal' : ' #portugal'}` : pet ? `🐾 Os patudos de cada signo quando ${th}…\n\nO teu patudo também é assim? 🐾\n\n${TAGS} #caes #gatos #animaisdeestimacao` : `😂 Os signos quando ${th}…\n\nQual destes és tu? 😂\n\n${TAGS} #humor` };
  }
  if (type === 'evento') {
    const ev = opt.ev || botEventToday(); if (!ev) return drawPost('ceu', opt); const E = evInfo(ev); bg(ctx, W, H, seed, E.pal);
    postHead(ctx, W, E.kicker, E.title, 100); const cw = (W - 120) / 3, ch = 245;
    for (let i = 0; i < 12; i++) { const x = 60 + (i % 3) * cw, y = 290 + Math.floor(i / 3) * ch, h = ((ev.sign - i + 12) % 12); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.08)'; rr(ctx, x + 8, y, cw - 16, ch - 18, 26); ctx.fill(); ctx.restore(); ctx.textAlign = 'center'; glyph(i, x + cw / 2, y + 70, 54); ctx.fillStyle = '#f2c76e'; ctx.font = '700 24px Manrope'; ctx.fillText(SIGNS[i].n.toUpperCase(), x + cw / 2, y + 108); ctx.fillStyle = '#fff'; ctx.font = '500 25px Manrope'; wrap(ctx, `${E.verb} ${HOUSE_TH[h]}`, x + cw / 2, y + 145, cw - 40, 31, 3, 'center'); }
    brandFoot(ctx, W, H); return { c, theme: E.title, cap: `${E.ico} ${E.title} · ${E.when}: o que muda para cada signo\n\n${E.why}\n\nSentes isto no teu signo? A leitura completa, grátis, em ceudehoje.com 🌙\n\n#astrologia #signos #horoscopo ${E.tag} #ceu` };
  }
  if (type === 'ordem') {
    const K = Object.keys(ORDEM), th = ORDEM[opt.theme] ? opt.theme : K[Math.floor(seeded(seed)() * K.length)], O = ORDEM[th]; bg(ctx, W, H, seed, ['#d08a2a', '#2a1606']);
    postHead(ctx, W, 'Os signos', `Do mais ${th} ao menos ${th}`, 100); const y0 = 285, rh = 78, md = ['🥇', '🥈', '🥉'];
    O.forEach((si, k) => { const y = y0 + k * rh; ctx.save(); ctx.fillStyle = k < 3 ? 'rgba(255,215,120,.16)' : 'rgba(255,255,255,.07)'; rr(ctx, 70, y, W - 140, rh - 10, 20); ctx.fill(); ctx.restore();
      ctx.textAlign = 'left'; ctx.fillStyle = '#ffe9a8'; ctx.font = k < 3 ? `40px ${EMOJI_F}` : '700 34px Manrope'; ctx.fillText(k < 3 ? md[k] : (k + 1) + 'º', 96, y + 50); glyph(si, 230, y + 36, 44); ctx.fillStyle = '#fff'; ctx.font = '700 38px "Cormorant Garamond"'; ctx.fillText(SIGNS[si].n, 280, y + 50);
      const bw = (W - 140 - 560) * (1 - k / 12); ctx.save(); ctx.globalAlpha = .85; ctx.fillStyle = '#f2c76e'; rr(ctx, W - 100 - bw, y + 28, bw, 14, 7); ctx.fill(); ctx.restore(); });
    brandFoot(ctx, W, H); return { c, theme: th, rows: O.map((si, k) => [70, y0 + k * rh, W - 140, rh - 10]), cap: `🏆 Os signos, do mais ${th} ao menos ${th}:\n\n🥇 ${SIGNS[O[0]].n}\n🥈 ${SIGNS[O[1]].n}\n🥉 ${SIGNS[O[2]].n}\n…\n12º ${SIGNS[O[11]].n}\n\nConcordas com o 1.º lugar, ou o teu signo merecia o pódio? 🤔\n\n${TAGS} #humor` };
  }

  if (type === 'escolhe' || type === 'revela') {
    const ds = type === 'revela' ? dayStr(noonJd(t) - (wdOf(t) === 4 ? 1 : 0)) : t, r = seeded('fb3' + mondayOf(ds)), ids = []; while (ids.length < 3) { const k = Math.floor(r() * 22); if (!ids.includes(k)) ids.push(k); }
    bg(ctx, W, H, seed, ['#4a1d8a', '#0a0616']); const y0 = postHead(ctx, W, type === 'escolhe' ? 'Escolhe uma carta' : 'A tua resposta', type === 'escolhe' ? 'Escolhe 1, 2 ou 3' : 'O que te saiu?', 100);
    const cw = 290, gap = 35, x0 = (W - 3 * cw - 2 * gap) / 2, cy = y0 + 20;
    for (let k = 0; k < 3; k++) { const im = await cardImg(type === 'revela' ? ids[k] : 0, type !== 'revela'), x = x0 + k * (cw + gap); if (im) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 30; drawCardOn(ctx, im, type === 'revela' ? ids[k] : null, x, cy, cw); ctx.restore(); }
      ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 64px Cinzel'; ctx.fillText(String(k + 1), x + cw / 2, cy + cw * 5 / 3 + 75);
      if (type === 'revela') { ctx.fillStyle = '#fff'; ctx.font = '500 25px Manrope'; wrap(ctx, TDAY[ids[k]][3], x + cw / 2, cy + cw * 5 / 3 + 120, cw, 31, 3, 'center'); } }
    if (type === 'escolhe') { ctx.fillStyle = '#efeaff'; ctx.font = 'italic 600 40px "Cormorant Garamond"'; ctx.textAlign = 'center'; ctx.fillText('Respira e segue a intuição: qual te chama?', W / 2, H - 150); }
    brandFoot(ctx, W, H);
    return { c, cap: type === 'escolhe' ? `🃏 Tarot: qual destas 3 cartas te chama hoje?\n\nOlha para elas e segue a intuição. Amanhã revelo a mensagem de cada uma ✨\n\n${TAGS} #tarot` : `✨ A resposta de ontem:\n\n1️⃣ ${TAROT[ids[0]][0]}: ${TDAY[ids[0]][3]}\n2️⃣ ${TAROT[ids[1]][0]}: ${TDAY[ids[1]][3]}\n3️⃣ ${TAROT[ids[2]][0]}: ${TDAY[ids[2]][3]}\n\nQual escolheste? Bateu certo? 👇\n\n${TAGS}` };
  }
  if (type === 'par') {
    const si = Math.round(noonJd(t)) % 12, a = (si + 4) % 12, b = (si + 8) % 12, opp = (si + 6) % 12; bg(ctx, W, H, seed, [elc(SIGNS[si]), '#12081e']);
    postHead(ctx, W, 'Pares do zodíaco', `${SIGNS[si].n} combina com…`, 110);
    ctx.textAlign = 'center'; glyph(si, W / 2, 520, 200); ctx.fillStyle = '#fff'; ctx.font = '700 60px "Cormorant Garamond"'; ctx.fillText(SIGNS[si].n, W / 2, 610);
    ctx.font = `80px ${EMOJI_F}`; ctx.fillText('💞', W / 2, 730);
    [[a, W / 2 - 240], [b, W / 2 + 240]].forEach(([s, x]) => { glyph(s, x, 880, 130); ctx.fillStyle = '#fff'; ctx.font = '700 48px "Cormorant Garamond"'; ctx.fillText(SIGNS[s].n, x, 950); });
    ctx.fillStyle = '#ffe9a8'; ctx.font = '500 32px Manrope'; ctx.fillText(`e a atração dos opostos: ${SIGNS[opp].n} 🔥`, W / 2, 1050);
    ctx.fillStyle = '#fff'; ctx.font = 'italic 600 40px "Cormorant Garamond"'; ctx.fillText('Bate certo com quem tens ao lado? 💞', W / 2, 1150); brandFoot(ctx, W, H);
    return { c, cap: `💞 ${SIGNS[si].n} combina com ${SIGNS[a].n} e ${SIGNS[b].n} (do mesmo elemento), e sente a atração dos opostos com ${SIGNS[opp].n} 🔥\n\nÉs ${SIGNS[si].n}? Bate certo com quem tens ao lado? 💞\n\n${TAGS} #amor` };
  }
  // céu
  const A = skyAgenda(30), e = A.find(x => x.big) || A[0]; bg(ctx, W, H, seed, ['#1d3a8a', '#05060f']);
  if (!e) { postHead(ctx, W, 'O céu desta semana', 'Semana calma no céu'); brandFoot(ctx, W, H); return { c, cap: `🌌 Semana calma no céu. Aproveita!\n\n${TAGS}` }; }
  const k = /direto/.test(e.t) ? 'dir' : /retrógrado/.test(e.t) ? 'rx' : /Eclipse/.test(e.t) ? 'ecl' : /Cheia/.test(e.t) ? 'cheia' : /Nova/.test(e.t) ? 'nova' : 'sol', when = niceDate(e.d);
  let y = postHead(ctx, W, '⚠️ Alerta do céu', e.t, 110); ctx.textAlign = 'center'; ctx.font = `200px ${/[☿♀♂♃♄]/.test(e.ic) ? SYMF : EMOJI_F}`; ctx.fillStyle = '#f7e08a'; ctx.fillText(e.ic + (/[☿♀♂♃♄]/.test(e.ic) ? VS : ''), W / 2, y + 220);
  ctx.fillStyle = '#ffe9a8'; ctx.font = '700 44px Manrope'; ctx.fillText(cap1(when), W / 2, y + 320); y += 400;
  SKY_TIPS[k].forEach(tp => { ctx.textAlign = 'left'; ctx.fillStyle = '#f2c76e'; ctx.font = `40px ${EMOJI_F}`; ctx.fillText('✦', 130, y); ctx.fillStyle = '#fff'; ctx.font = '500 36px Manrope'; wrap(ctx, tp, 190, y, W - 300, 44, 2, 'left'); y += 95; });
  brandFoot(ctx, W, H); return { c, cap: `${e.ic} ${e.t}: ${when}!\n\n${SKY_TIPS[k].map(x => '✦ ' + x).join('\n')}\n\nGuarda este post e partilha com quem precisa de saber 🔔\n\n${TAGS}` };
}
const STU_TH = { quando: QUANDO, pquando: PQUANDO, ordem: ORDEM, como: COMO };
function openStudio(type) {
  const wd = wdOf(todayStr()), sug = POST_PLAN[wd][0]; type = type || ST.postType || sug; ST.postType = type;
  $('#infoTitle').textContent = '📣 Estúdio de posts e reels';
  $('#infoBody').innerHTML = `<div class="box stu"><p class="note">📅 Hoje (${WDAY[wd][0].toLowerCase()}) sugerimos: <b>${POST_TYPES.find(x => x[0] === sug)[1]}</b></p><div class="chips stc">${POST_TYPES.map(x => `<button class="qchip${x[0] === type ? ' on' : ''}" data-pt="${x[0]}">${x[1]}</button>`).join('')}</div>
    ${STU_TH[type] ? `<select id="stTh">${Object.keys(STU_TH[type]).map(k => `<option${k === ST.postTheme ? ' selected' : ''}>${type === 'ordem' ? 'Do mais ao menos ' + k : k}</option>`).join('')}</select>` : ''}
    <div class="stprev" id="stPrev"><p class="note">A desenhar…</p></div><label>Legenda (podes editar)<textarea id="stCap" rows="6"></textarea></label>
    <div class="drow"><button class="btn main" id="stSh">📤 Partilhar</button><button class="btn" id="stRl">🎬 Criar reel</button><button class="btn" id="stCp">📋 Copiar legenda</button></div><p class="note">🎬 O reel anima esta publicação. Escolhe a música já no Instagram ou no Facebook: dá mais alcance.</p></div>
    <div class="box"><h3>🗓️ O plano da semana</h3>${POST_PLAN.map((p, k) => `<p class="${k === wd ? 'today' : ''}">${k === wd ? '👉 ' : ''}${p[1]}</p>`).join('')}<p class="note">As imagens saem nas cores do teu ambiente e com o nome da tua página (Definições → Para quem publica). Os signos com sorte e os alertas são calculados com o céu real.</p></div>`;
  if (!$('#infoDlg').open) $('#infoDlg').showModal(); $('#infoDlg').scrollTop = 0;
  document.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => openStudio(b.dataset.pt));
  if ($('#stTh')) $('#stTh').onchange = () => { ST.postTheme = $('#stTh').value.replace(/^Do mais ao menos /, ''); openStudio(type); };
  drawPost(type, { theme: ST.postTheme }).then(r => { ST._post = r; $('#stPrev').innerHTML = r.cs ? `<div class="stmulti">${r.cs.map(x => `<img src="${stampOnce(x).toDataURL('image/jpeg', .8)}" alt="">`).join('')}</div><p class="note">4 cartões: publica-os juntos, em carrossel.</p>` : `<img src="${stampOnce(r.c).toDataURL('image/jpeg', .85)}" alt="">`; $('#stCap').value = r.cap; });
  $('#stSh').onclick = () => ST._post && shareCanvases(ST._post.cs ? ST._post.cs.map((c, i) => ({ name: `carta-da-alma-${i + 1}`, c })) : [{ name: 'post-' + type, c: ST._post.c }], $('#stCap').value);
  $('#stCp').onclick = () => copyAny($('#stCap').value);
  $('#stRl').onclick = () => { const r = ST._post; if (!r) return; const cap = $('#stCap').value; if (DES_T.includes(type)) return desafioReel(type, cap); if (type === 'dilema') return (async () => { const b = reelBusy(); try { const S = dilemaSpec(todayStr()), bgc = reelBg('dilema' + todayStr()); const rr2 = await recordAnim((ctx, t) => { ctx.drawImage(bgc, 0, 0); S.frame(ctx, t, false); brandFoot(ctx, 1080, 1920); drawHook(ctx, t, HOOKS.dilema, S.hookY); }, S.dur, 1080, 1920, b, '🎬 A criar o reel…'); if (rr2) showReel(rr2, cap, 'reel-dilema'); } finally { b.remove(); } })(); if ((type === 'quando' || type === 'pquando' || type === 'ordem' || type === 'evento' || type === 'como') && r.c) return quandoReel(r.c, cap, r.rows, HOOKS[type]); reelFromCards(r.cs || [r.c], cap, 'reel-' + type, null, null, HOOKS[type]); };
}
// «Os signos quando…» e «Do mais ao menos…» em vídeo: os cartões viram-se um a um (no ranking, do 12º ao 1º)
function buildQuandoReel(post, btn, rows, hook) {
  const bgc = reelBg('quando' + todayStr()), oy = 285, cw = 320, ch = 245, n = 12, t0 = 1.2, st = rows ? 1 : .9, dur = t0 + n * st + 2.4;
  const R = rows ? rows.map(r => [r[0], oy + r[1], r[2], r[3], 18]).reverse() : [...Array(12)].map((_, i) => [60 + (i % 3) * cw + 8, oy + 290 + Math.floor(i / 3) * ch, cw - 16, ch - 18, 26]);
  return recordAnim((ctx, t) => { ctx.drawImage(bgc, 0, 0); ctx.drawImage(post, 0, oy); if (t < 1.9) { drawHook(ctx, t, rows ? HOOKS.ordem : hook || HOOKS.quando, oy + 1350 + 40); }
    R.forEach(([x, y, w, h, rad], i) => { const p = Math.max(0, Math.min(1, (t - t0 - i * st) / .35)); if (p >= 1) return;
      ctx.save(); ctx.globalAlpha = 1 - p; ctx.fillStyle = '#1b1030'; rr(ctx, x, y, w, h, rad); ctx.fill(); ctx.fillStyle = '#f2c76e'; ctx.textAlign = 'center'; ctx.font = rows ? '700 44px Manrope' : '700 90px "Cormorant Garamond"'; ctx.fillText(rows ? (n - i) + 'º' : '?', x + w / 2, y + (rows ? h / 2 + 16 : 150)); ctx.restore(); });
    if (t > t0 + n * st + .3) { const e = Math.min(1, (t - t0 - n * st - .3) / .5); ctx.save(); ctx.globalAlpha = e; ctx.textAlign = 'center'; ctx.fillStyle = '#ffe9a8'; ctx.font = '700 48px Manrope'; ctx.fillText(rows ? 'Concordas com o pódio? 🤔' : 'Qual destes és tu? 😂', 540, oy + 1350 + 120); ctx.restore(); }
  }, dur, 1080, 1920, btn, '🎬 A criar o reel…');
}
async function quandoReel(post, cap, rows, hook) {
  const b = reelBusy(); let r; try { r = await buildQuandoReel(post, b, rows, hook); } finally { b.remove(); } if (!r) return;
  showReel(r, cap, 'reel-' + (rows ? 'do-mais-ao-menos' : 'os-signos-quando'));
}

// eventos do céu para o robô: luas novas e cheias, eclipses, estações (retrógrados) e entradas do Sol nos signos
const HOUSE_TH = ['tu e a tua imagem', 'dinheiro e valor próprio', 'conversas e ideias', 'casa e família', 'amor e criatividade', 'rotina e saúde', 'relações e parcerias', 'partilhas e intimidade', 'viagens e aprendizagem', 'carreira e objetivos', 'amigos e projetos', 'descanso e intuição'];
const PL_PT = { sun: 'Sol', mercury: 'Mercúrio', venus: 'Vénus', mars: 'Marte', jupiter: 'Júpiter', saturn: 'Saturno' };
const lisDay = jd => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date(msFromJd(jd)));
function refineIngress(e) { if (e.type !== 'ingresso') return e; let a = e.jd - 1, b = e.jd; const tgt = e.sign * 30; for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (Math.floor(lonOf(e.p, m) / 30) === e.sign) b = m; else a = m; } return { ...e, jd: b }; }
function botEventToday(d = todayStr()) {
  const j = noonJd(d), L = eventsBetween(dayStr(j - 1), dayStr(j + 1), false, true).map(refineIngress).filter(e => lisDay(e.jd) === d), pick = f => L.find(f);
  return pick(e => e.type === 'lua' && e.eclipse) || pick(e => e.type === 'estacao' && e.p === 'mercury') || pick(e => e.type === 'ingresso' && e.p === 'sun' && e.sign % 3 === 0) || pick(e => e.type === 'lua' && (e.kind === 'cheia' || e.kind === 'nova')) || pick(e => e.type === 'estacao' && PL_PT[e.p]) || pick(e => e.type === 'ingresso' && e.p === 'sun') || null;
}
function evInfo(ev) {
  const sg = SIGNS[ev.sign].n, d = lisDay(ev.jd), [y, m, dd] = d.split('-').map(Number), when = `${dd} de ${['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'][m - 1]} de ${y}`;
  if (ev.type === 'lua') { const full = ev.kind === 'cheia', ecl = ev.eclipse; return { ico: full ? '🌕' : '🌑', kicker: ecl ? (ecl === 'solar' ? 'Eclipse solar' : 'Eclipse lunar') : 'O céu de hoje', title: `${full ? 'Lua Cheia' : 'Lua Nova'} em ${sg}`, when, verb: ecl ? 'Viragem em' : full ? 'Culmina:' : 'Começa:', pal: full ? ['#c9b26a', '#1d1a3a'] : ['#3a3f7a', '#0a0c20'], tag: full ? '#luacheia' : '#luanova', why: ecl ? `Os eclipses marcam viragens: fecha-se uma porta para outra se abrir.` : full ? `A Lua Cheia ilumina e faz culminar o que vinha a crescer.` : `A Lua Nova é tempo de intenções e de começar algo novo.` }; }
  if (ev.type === 'estacao') { const pl = PL_PT[ev.p], rx = ev.rx; return { ico: '🔄', kicker: 'O céu de hoje', title: `${pl} ${rx ? 'fica retrógrado' : 'retoma o caminho'} em ${sg}`, when, verb: rx ? 'Rever:' : 'Avança:', pal: ['#5c7aff', '#0e1a4a'], tag: ev.p === 'mercury' ? '#mercurioretrogrado' : '#retrogrado', why: rx ? `Um retrógrado é tempo de rever, repensar e acabar o que ficou a meio, não de pressas.` : `${pl} volta a andar para a frente: o que estava parado começa a desbloquear.` }; }
  const solst = { 0: 'Equinócio da primavera', 3: 'Solstício de verão', 6: 'Equinócio de outono', 9: 'Solstício de inverno' }[ev.sign];
  return { ico: '☀️', kicker: solst || 'Começa uma nova época', title: `O Sol entra em ${sg}`, when, verb: 'Foco:', pal: ['#d08a2a', '#2a1606'], tag: '#epocadosigno', why: `${solst ? solst + ': ' : ''}começa a época de ${sg}, com um novo foco para cada signo.` };
}
// respostas automáticas a comentários: só quando a pessoa diz o signo (ou faz uma pergunta); texto variado, sem links
const SIGN_RX = [/\b(carneiro|aries)\b/, /\btouro\b/, /\bgemeos\b/, /\b(caranguejo|cancer)\b/, /\bleao\b/, /\bvirgem\b/, /\b(balanca|libra)\b/, /\bescorpiao\b/, /\bsagitario\b/, /\bcapricornio\b/, /\baquario\b/, /\bpeixes\b/];
function botReplyFor(text, id = '', ctx = {}) {
  const t = String(text || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''), r = seeded('rp' + id + todayStr()), pickR = a => a[Math.floor(r() * a.length)];
  let si = -1, at = 1e9; SIGN_RX.forEach((rx, i) => { const m = t.match(rx); if (m && m.index < at) { at = m.index; si = i; } }); // o primeiro signo que a pessoa escreveu
  const dz = dzReply(String(text || ''), si, String(ctx.cap || '').trim(), ctx.d || todayStr(), pickR); if (dz) return dz.slice(0, 300);
  if (si >= 0) { const d = readDay(si, todayStr()), S = SIGNS[si].n, area = pickR([['💞', d.love], ['💼', d.work], ['💰', d.money], ['⚡', d.energy]]), extra = area[1] ? ` ${area[0]} ${firstSentence(String(area[1]))}` : '';
    return pickR([`${S}, hoje: ${d.headline}${extra} 🌙`, `Para ${S} hoje: ${d.headline}${extra} ✨`, `${S}? ${d.headline}${extra} 💫`]).slice(0, 300); }
  if (/\?/.test(t) && t.length > 6) return pickR(['Boa pergunta! 🌙 Diz-nos o teu signo e contamos-te como está o teu dia.', 'Obrigado pela pergunta ✨ Se nos disseres o teu signo, respondemos com o teu dia de hoje.', 'Diz-nos o teu signo e vemos juntos o que o céu te traz hoje 💫']);
  return '';
}
// legenda curta para reels (o Instagram aceita no máximo 2200 caracteres)
function topReelCap() { computeTop(); const R = ST.rank, md = ['🥇', '🥈', '🥉']; if (ST.pets) return `🐾 Horóscopo dos animais, ${periodLabel()}: o Top dos patudos\n\n${R.slice(0, 3).map((r, i) => `${md[i]} ${r.sign.n}`).join('\n')}\n…\n12º ${R[11].sign.n}\n\nO teu patudo está no pódio? 🐾\nO dia do teu animal, grátis, em ceudehoje.com 🌙\n\n#caes #gatos #animaisdeestimacao #signos #horoscopo`; return `✨ Horóscopo de hoje, ${periodLabel()}: o Top dos signos\n\n${R.slice(0, 3).map((r, i) => `${md[i]} ${r.sign.n}`).join('\n')}\n…\n12º ${R[11].sign.n}\n\nO teu signo ficou bem ou mal hoje? 👀\nA leitura completa do teu signo, grátis, em ceudehoje.com 🌙\n\n#horoscopo #signos #astrologia #horoscopododia #zodiaco`; }
// robô de publicações: gera o vídeo e a legenda sem tocar no ecrã.
// kind: 'top' (Top do dia), 'patudos' (Top dos patudos), 'plano' (plano da semana) ou um tipo do estúdio (sorte, quando, pquando, ordem, par, ceu, escolhe, revela); opt.theme escolhe o tema
async function botMake(kind, opt = {}) {
  await fontsReady(); let o = null, name = '', theme = '', fmt = kind;
  let imgs = [], story = '';
  if (kind === 'topcurto') { ST.type = 'top'; ST.mode = 'dia'; ST.pets = false; o = await buildTopShortReel(null); name = 'topcurto-' + todayStr(); const k = ST.fmt; ST.fmt = 'feed'; computeTop(); imgs = [0, 1, 2].map(i => drawSign(ST.rank[i], i)); ST.fmt = k; }
  else if (kind === 'topdet' || kind === 'patudosdet') { ST.type = 'top'; ST.mode = 'dia'; ST.pets = kind === 'patudosdet'; o = await buildTopDetReel(null); name = kind + '-' + todayStr(); const k = ST.fmt; ST.fmt = 'feed'; computeTop(); imgs = [0, 1, 2].map(i => drawSign(ST.rank[i], i)); ST.fmt = k; ST.pets = false; }
  else if (/^lua:/.test(kind)) { const cat = kind.slice(4); ST.type = 'lua'; ST.mode = 'mes'; ST.luaCat = cat; const c = drawLuaCat(cat), bgc = reelBg('lua' + cat); const r = await recordAnim((ctx, t) => { cardsFrame(ctx, bgc, [c], t, 7); drawHook(ctx, t, HOOKS.lua); }, 8.6, 1080, 1920, null, ''); o = r ? { r, cap: capLuaCat(cat) } : null; imgs = [c]; name = 'lua-' + cat + '-' + todayStr(); fmt = 'lua'; theme = cat; }
  else if (kind === 'dilema') { const top = opt.comments ? dzPickTop(opt.comments) : (opt.top || []), S = dilemaSpec(todayStr(), { top, prev: opt.prev }), bgc = reelBg('dilema' + todayStr());
    const r = await recordAnim((ctx, t) => { ctx.drawImage(bgc, 0, 0); S.frame(ctx, t, false); brandFoot(ctx, 1080, 1920); drawHook(ctx, t, HOOKS.dilema, S.hookY); }, S.dur, 1080, 1920, null, '');
    o = r ? { r, cap: S.cap } : null; const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'); x.drawImage(bgc, 0, 0); S.frame(x, 99, true); brandFoot(x, 1080, 1920); imgs = [c]; name = 'dilema-' + todayStr();
    if (top.length && opt.prev) { const st = await dilemaStory(opt.prev, top); if (st) { const b = new Uint8Array(await st.blob.arrayBuffer()); let s2 = ''; for (let i = 0; i < b.length; i += 0x8000) s2 += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); story = btoa(s2); } } }
  else if (kind === 'advento') { o = await advPromo(); imgs = []; name = 'advento-' + todayStr(); }
  else if (DES_T.includes(kind)) { o = await desafioMake(kind, opt); imgs = o ? o.imgs : []; name = kind + '-' + todayStr(); }
  else if (kind === 'top' || kind === 'patudos') { ST.type = 'top'; ST.mode = 'dia'; ST.pets = kind === 'patudos'; o = await buildTopReel(null); name = kind + '-' + todayStr(); if (o) o.cap = topReelCap(); const k = ST.fmt; ST.fmt = 'feed'; computeTop(); imgs = [0, 1, 2].map(i => drawSign(ST.rank[i], i)); ST.fmt = k; ST.pets = false; }
  else { const type = kind === 'plano' ? POST_PLAN[wdOf(todayStr())][0] : kind; fmt = type; const post = await drawPost(type, { theme: opt.theme }); theme = post.theme || ''; name = type + '-' + todayStr();
    const r = (type === 'quando' || type === 'pquando' || type === 'ordem' || type === 'evento' || type === 'como') && post.c ? await buildQuandoReel(post.c, null, post.rows, HOOKS[type]) : await (async () => { const cards = post.cs || [post.c], seg = cards.length === 1 ? 7 : cards.length > 4 ? 4 : 5.5, bgc = reelBg(name); return recordAnim((ctx, t) => { cardsFrame(ctx, bgc, cards, t, seg); drawHook(ctx, t, HOOKS[type]); }, cards.length * seg + 1.6, 1080, 1920, null, ''); })();
    o = r ? { r, cap: post.cap } : null; imgs = (post.cs || [post.c]).filter(Boolean).slice(0, 4); }
  if (!o) throw new Error('não consegui gravar o vídeo');
  if (!story && (/^top/.test(kind) || kind === 'advento') && advToday() >= 1 && advToday() <= 24) { try { const st = await advStory(); if (st) { const b2 = new Uint8Array(await st.blob.arrayBuffer()); let s2 = ''; for (let i = 0; i < b2.length; i += 0x8000) s2 += String.fromCharCode.apply(null, b2.subarray(i, i + 0x8000)); story = btoa(s2); } } catch (e) { } } // dezembro: story do gesto do dia
  const buf = new Uint8Array(await o.r.blob.arrayBuffer()); let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return { story, b64: btoa(bin), ext: o.r.ext, cap: String(o.cap || '').slice(0, 2150), name, fmt, theme, imgs: imgs.map(c => c.toDataURL('image/jpeg', .9).split(',')[1]) };
}
const BOT_THEMES = () => ({ quando: Object.keys(QUANDO), pquando: Object.keys(PQUANDO), ordem: Object.keys(ORDEM), como: Object.keys(COMO), _season: SEASON_TH });

// ---------- Tarot: elementos, 3 cartas, casal, semana ----------
const PEL = { 'Urano e o elemento Ar': 'ar', 'Mercúrio': 'ar', 'a Lua': 'agua', 'Vénus': 'terra', 'Júpiter': 'fogo', 'Neptuno e o elemento Água': 'agua', 'Marte': 'fogo', 'o Sol': 'fogo', 'Plutão e o elemento Fogo': 'fogo', 'Saturno': 'terra' };
const cardEl = i => { const r = TRULE[i]; return typeof r === 'number' ? SIGNS[r].el : PEL[r]; };
const EL_N = { fogo: 'Fogo', terra: 'Terra', ar: 'Ar', agua: 'Água' };
const EL_DUO = { 'fogo+fogo': 'Paixão a dobrar: muita energia e entusiasmo, só cuidado com as faíscas.', 'terra+terra': 'Uma base sólida: confiança, rotina boa e planos concretos a dois.', 'ar+ar': 'Conversa sem fim: ideias, riso e cumplicidade mental.', 'agua+agua': 'Ligação profunda: sentem-se um ao outro sem precisar de palavras.', 'fogo+terra': 'Um sonha, o outro constrói: juntos tornam reais os planos.', 'ar+fogo': 'O ar aviva o fogo: aventura, novidade e muita química.', 'agua+fogo': 'Vapor! Emoção intensa: equilibrem paixão com ternura.', 'ar+terra': 'Ideias com os pés no chão: ótima dupla para decidir coisas.', 'agua+terra': 'A água faz a terra florescer: carinho, cuidado e segurança.', 'agua+ar': 'Coração e cabeça: ouçam-se com paciência e completam-se.' };
const elPair = (a, b) => EL_DUO[[a, b].sort().join('+')] || EL_DUO[[b, a].sort().join('+')] || '';
function spreadIds(seed) { const r = seeded(seed), ids = []; while (ids.length < 3) { const k = Math.floor(r() * 22); if (!ids.includes(k)) ids.push(k); } return ids; }
const POS3 = [['🕰️', 'Passado', 'O que te trouxe até aqui'], ['🌟', 'Presente', 'O que está a acontecer'], ['🔮', 'Futuro', 'Para onde caminhas']];
function openSpread() {
  const me = P.get() || {}, ids = spreadIds('t3' + (me.name || '') + todayStr()), key = 'ceu_tar3_' + todayStr(), done = (store.get(key) || '').split('').map(Number), dlg = $('#tarDlg');
  dlg.innerHTML = `<button class="tx" id="tarX" aria-label="Fechar">✕</button><div class="t3stage"><p class="thint">Pensa numa pergunta ou situação…<br><b>e vira as três cartas</b></p><div class="t3row">${ids.map((i, k) => `<div class="t3c"><small>${POS3[k][0]} ${POS3[k][1]}</small><div class="tflip t3f${done.includes(k) ? ' on' : ''}" data-k="${k}"><div class="tface tbk">${deckSVG(0, { back: true })}<span class="tsh"></span></div><div class="tface tfr">${cardHtml(i, 'tbig')}</div></div></div>`).join('')}</div><div class="tspk">${SPARK(14)}</div></div><div class="tinfo" id="t3Info"></div>`;
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; $('#tarX').onclick = () => dlg.close();
  const info = () => { const D = (store.get(key) || '').split('').map(Number); $('#t3Info').innerHTML = `<div class="tdet">${[0, 1, 2].filter(k => D.includes(k)).map(k => `<div class="t3r"><h4>${POS3[k][0]} ${POS3[k][1]}: ${TAROT[ids[k]][0]}</h4><small>${POS3[k][2]}</small><p>${TDAY[ids[k]][0]}</p>${k === 2 ? `<p class="tcy">✨ ${TDAY[ids[k]][3]}</p>` : ''}</div>`).join('')}${D.length === 3 ? `<div class="tfy"><h4>A tua leitura</h4><p>Vens de <b>${TAROT[ids[0]][0]}</b>, vives agora <b>${TAROT[ids[1]][0]}</b> e caminhas para <b>${TAROT[ids[2]][0]}</b>. Passas de uma energia de ${EL_N[cardEl(ids[1])]} para ${EL_N[cardEl(ids[2])]}: ${{ fogo: 'é tempo de agir com coragem.', terra: 'é tempo de construir com calma.', ar: 'é tempo de pensar, falar e decidir.', agua: 'é tempo de sentir e confiar na intuição.' }[cardEl(ids[2])]}</p></div><div class="drow"><button class="btn main" id="t3Sh">📤 Partilhar</button></div>` : ''}</div>`; if ($('#t3Sh')) $('#t3Sh').onclick = () => shareSpread(ids); };
  info();
  dlg.querySelectorAll('.t3f').forEach(el => el.onclick = () => { if (el.classList.contains('on')) return; el.classList.add('on'); const k = +el.dataset.k, D = (store.get(key) || '').split('').filter(Boolean); if (!D.includes(String(k))) D.push(String(k)); store.set(key, D.join('')); try { navigator.vibrate && navigator.vibrate(25); } catch (e) { } setTimeout(info, 700); });
}
async function shareSpread(ids) {
  await fontsReady(); const [c, ctx, W, H] = newCanvas(); bg(ctx, W, H, 't3' + ids.join(), ['#4a1d8a', '#07050f']);
  ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 36px Cinzel'; ctx.fillText('A MINHA TIRAGEM DE HOJE', W / 2, 110);
  const cw = 300, gap = 30, x0 = (W - 3 * cw - 2 * gap) / 2;
  for (let k = 0; k < 3; k++) { const im = await cardImg(ids[k]), x = x0 + k * (cw + gap); if (im) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 30; drawCardOn(ctx, im, ids[k], x, 190, cw); ctx.restore(); } ctx.fillStyle = '#ffe9a8'; ctx.font = '700 30px Manrope'; ctx.fillText(POS3[k][1].toUpperCase(), x + cw / 2, 190 + cw * 5 / 3 + 55); }
  drawSparkles(ctx, W, 760, 1.1, 18, 's3'); ctx.fillStyle = '#fff'; ctx.font = 'italic 600 46px "Cormorant Garamond"'; wrap(ctx, `«${TDAY[ids[2]][3]}»`, W / 2, 1010, W - 160, 56, 2, 'center');
  brandFoot(ctx, W, H); shareCanvases([{ name: 'tiragem-3-cartas', c }], `🃏 A minha tiragem de hoje:\n🕰️ Passado: ${TAROT[ids[0]][0]}\n🌟 Presente: ${TAROT[ids[1]][0]}\n🔮 Futuro: ${TAROT[ids[2]][0]}\n\nFaz a tua em ${APP_URL}`);
}
// carta do casal (link sem contas)
const b64e = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/, ''), b64d = s => JSON.parse(decodeURIComponent(escape(atob(s))));
function coupleSend() {
  const me = P.get() || {}, n = (me.name || '').split(' ')[0] || 'Alguém', i = dailyCard(me).i, url = APP_URL + '#casal=' + b64e({ n, i, d: todayStr() });
  const txt = `💑 Tirei uma carta para nós os dois. Agora tira tu a tua e vê a nossa leitura de hoje:\n${url}`;
  (async () => { try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { if (e && e.name === 'AbortError') return; } copyAny(txt); })();
}
function checkCoupleLink() {
  const m = location.hash.match(/casal=([A-Za-z0-9+/_-]+)/); if (!m) return; let o; try { o = b64d(m[1].replace(/-/g, '+').replace(/_/g, '/')); } catch (e) { return; }
  history.replaceState(null, '', location.pathname + location.search); if (!o || !Number.isInteger(o.i) || !TAROT[o.i] || (o.j != null && !(Number.isInteger(o.j) && TAROT[o.j]))) return; o.n = String(o.n || '').slice(0, 30); o.m = String(o.m || '').slice(0, 30); setTimeout(() => openCouple(o), 700);
}
function openCouple(o) {
  const me = P.get() || {}, mine = o.j != null ? o.j : dailyCard(me.name ? me : { name: 'par' + o.n }).i, back = o.j != null, dlg = $('#tarDlg'), myN = (me.name || '').split(' ')[0] || 'Tu';
  const A = back ? o.j : o.i, B = back ? o.i : mine, nA = back ? o.m : o.n, nB = back ? o.n : myN;
  dlg.innerHTML = `<button class="tx" id="tarX" aria-label="Fechar">✕</button><div class="t3stage"><p class="thint">💑 <b>${esc(o.n)}</b> tirou uma carta para vocês os dois.<br>${back ? 'E aqui está a resposta!' : 'Agora toca na tua.'}</p><div class="t3row two"><div class="t3c"><small>${esc(nA)}</small><div class="tflip t3f on"><div class="tface tbk">${deckSVG(0, { back: true })}</div><div class="tface tfr">${cardHtml(A, 'tbig')}</div></div></div><div class="t3c"><small>${esc(nB)}</small><div class="tflip t3f${back ? ' on' : ''}" id="cpMine"><div class="tface tbk">${deckSVG(0, { back: true })}<span class="tsh"></span></div><div class="tface tfr">${cardHtml(B, 'tbig')}</div></div></div></div><div class="tspk">${SPARK(14)}</div></div><div class="tinfo" id="cpInfo"></div>`;
  if (!dlg.open) dlg.showModal(); $('#tarX').onclick = () => dlg.close();
  const show = () => { const ea = cardEl(A), eb = cardEl(B); $('#cpInfo').innerHTML = `<div class="tdet"><h2>A vossa leitura</h2><small>${TAROT[A][0]} + ${TAROT[B][0]} · ${EL_N[ea]} e ${EL_N[eb]}</small><div class="tfy"><p>💞 ${elPair(ea, eb)}</p><p>✨ ${esc(nA)}: ${TDAY[A][1]}</p><p>✨ ${esc(nB)}: ${TDAY[B][1]}</p><p class="tcy">O conselho para os dois: ${TDAY[B][3].charAt(0).toLowerCase() + TDAY[B][3].slice(1)}</p></div><div class="drow">${back ? '' : `<button class="btn main" id="cpBack">💌 Responder a ${esc(o.n)}</button>`}<button class="btn" id="cpSh">🖼️ Partilhar a imagem</button></div><p class="note">${back ? '' : `«Responder» manda a ${esc(o.n)} o link com a tua carta, para verem a leitura juntos. `}«Partilhar a imagem» cria a imagem das vossas cartas para as stories ou para guardar.</p>${me.d ? '' : '<p class="note">Instala a Céu de Hoje e põe a tua data: amanhã há carta nova para ti ✨</p>'}</div>`;
    if ($('#cpBack')) $('#cpBack').onclick = () => { const url = APP_URL + '#casal=' + b64e({ n: myN, i: B, j: o.i, m: o.n, d: todayStr() }); const txt = `💌 Já tirei a minha! Vê a nossa leitura:\n${url}`; (async () => { try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { if (e && e.name === 'AbortError') return; } copyAny(txt); })(); };
    $('#cpSh').onclick = () => shareCouple(A, B, nA, nB); };
  if (back) show(); else $('#cpMine').onclick = () => { if ($('#cpMine').classList.contains('on')) return; $('#cpMine').classList.add('on'); setTimeout(show, 800); };
}
async function shareCouple(A, B, nA, nB) {
  await fontsReady(); const [c, ctx, W, H] = newCanvas(); bg(ctx, W, H, 'cp' + A + B, ['#b03a5b', '#12050c']); ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 36px Cinzel'; ctx.fillText('A NOSSA CARTA DE HOJE', W / 2, 110);
  const cw = 380, x0 = W / 2 - cw - 25; for (const [k, i, n] of [[0, A, nA], [1, B, nB]]) { const im = await cardImg(i), x = x0 + k * (cw + 50); if (im) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 30; drawCardOn(ctx, im, i, x, 170, cw); ctx.restore(); } ctx.fillStyle = '#fff'; ctx.font = '700 40px "Cormorant Garamond"'; ctx.fillText(n, x + cw / 2, 170 + cw * 5 / 3 + 55); }
  ctx.font = `70px ${EMOJI_F}`; ctx.fillText('💞', W / 2, 520); ctx.fillStyle = '#fff'; ctx.font = 'italic 600 40px "Cormorant Garamond"'; wrap(ctx, elPair(cardEl(A), cardEl(B)), W / 2, 1060, W - 150, 50, 3, 'center');
  brandFoot(ctx, W, H); shareCanvases([{ name: 'carta-do-casal', c }], `💑 A nossa carta de hoje: ${TAROT[A][0]} + ${TAROT[B][0]}\n${elPair(cardEl(A), cardEl(B))}\n\nFaz a vossa em ${APP_URL}`);
}
const weekCardI = () => Math.floor(seeded('wk' + ((P.get() || {}).name || '') + mondayOf(todayStr()))() * 22);

// ---------- Ouvir o meu dia ----------
function dayScript() {
  const me = P.get() || {}, t = todayStr(), s = skyFor(t), first = (me.name || '').split(' ')[0], out = [];
  out.push(`${new Date().getHours() < 13 ? 'Bom dia' : new Date().getHours() < 20 ? 'Boa tarde' : 'Boa noite'}${first ? ', ' + first : ''}. Hoje é ${niceDate(t).toLowerCase()}.`);
  if (me.d) { const si = profSign(me), r = readDay(si, t, ST.modern); out.push(`Para ${SIGNS[si].n}: ${r.headline}`); out.push(`No amor: ${firstSentence(r.love)}`); out.push(`No trabalho: ${firstSentence(r.work || r.trabalho || '')}`); }
  out.push(`A Lua está em ${SIGNS[s.moon.sign].n}, ${moonPhaseName(s.phase.elong)}.`);
  out.push(tarOpened() ? `A tua carta de hoje é ${TAROT[dailyCard(me).i][0]}. ${TDAY[dailyCard(me).i][3]}` : 'A tua carta de hoje está à tua espera. Abre-a quando quiseres.');
  try { const L = todaysBirthdays(); if (L.length) out.push(`Hoje faz anos: ${L.map(x => x.name || x.label).join(', ')}. Não te esqueças de dar os parabéns!`); } catch (e) { }
  out.push('Tem um dia bonito!'); return out.join(' ').replace(/\s+/g, ' ').replace(/[«»“”]/g, '');
}
// voz: a melhor voz de Portugal que o telemóvel tiver, leitura calma frase a frase e música suave por baixo
function getVoicesP() { const S = window.speechSynthesis; if (!S) return Promise.resolve([]); const v = S.getVoices(); if (v.length) return Promise.resolve(v); return new Promise(r => { const t = setTimeout(() => r(S.getVoices()), 1500); S.onvoiceschanged = () => { clearTimeout(t); r(S.getVoices()); }; }); }
const isPT = v => /^pt[-_]PT/i.test(v.lang), isPTany = v => /^pt/i.test(v.lang);
function voiceScore(v) { return (isPT(v) ? 100 : isPTany(v) ? 5 : 0) + (/natural|neural|online|enhanced|premium|melhorad|wavenet/i.test(v.name) ? 25 : 0) + (/joana|catarina|raquel|in[eê]s|fernanda|helia|beatriz|ana/i.test(v.name) ? 8 : 0) + (v.localService ? 2 : 0); }
async function bestVoice() { const V = (await getVoicesP()).filter(isPT), want = store.get('ceu_voice'), chosen = want && V.find(v => v.voiceURI === want); return chosen || null; } // null = pedir «pt-PT» ao telemóvel
const useSystemVoice = () => !store.get('ceu_voice'); // vazio = a voz escolhida nas definições do telemóvel
const AMB = { ctx: null, nodes: [], t: 0 };
function ambientStart() {
  ambientKill(); if (store.get('ceu_music') === '0') return; try {
    const C = AMB.ctx = new (window.AudioContext || window.webkitAudioContext)(), out = C.createGain(); try { C.resume && C.resume(); } catch (e) { } out.gain.value = 0; out.connect(C.destination); out.gain.linearRampToValueAtTime(+(store.get('ceu_mvol') || .16), C.currentTime + 2.5);
    const lp = C.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = .6; lp.connect(out);
    const lfo = C.createOscillator(), lg = C.createGain(); lfo.frequency.value = .07; lg.gain.value = 350; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    const chords = [[174.6, 261.6, 329.6, 440], [196, 293.7, 349.2, 440], [164.8, 246.9, 329.6, 392], [174.6, 261.6, 349.2, 440]];
    const voices = [0, 1, 2, 3].map(k => { const o = C.createOscillator(), g = C.createGain(); o.type = k ? 'sine' : 'triangle'; o.frequency.value = chords[0][k]; o.detune.value = (k - 1.5) * 4; g.gain.value = k ? .5 : .35; o.connect(g); g.connect(lp); o.start(); return o; });
    let ci = 0; AMB.t = setInterval(() => { ci = (ci + 1) % chords.length; voices.forEach((o, k) => o.frequency.setTargetAtTime(chords[ci][k], C.currentTime, 1.2)); const n = [523.3, 587.3, 659.3, 784, 880][Math.floor(Math.random() * 5)], b = C.createOscillator(), bg2 = C.createGain(); b.type = 'sine'; b.frequency.value = n; bg2.gain.setValueAtTime(0, C.currentTime); bg2.gain.linearRampToValueAtTime(.12, C.currentTime + .02); bg2.gain.exponentialRampToValueAtTime(.0005, C.currentTime + 3.5); b.connect(bg2); bg2.connect(out); b.start(); b.stop(C.currentTime + 3.6); }, 4200);
    AMB.nodes = [out, lfo, ...voices];
  } catch (e) { }
}
function ambientKill() { clearInterval(AMB.t); if (AMB.ctx) { try { AMB.ctx.close(); } catch (e) { } AMB.ctx = null; } } // nunca dois sons ao mesmo tempo
function ambientStop() { clearInterval(AMB.t); const C = AMB.ctx; if (!C) return; try { AMB.nodes[0].gain.cancelScheduledValues(C.currentTime); AMB.nodes[0].gain.setTargetAtTime(0, C.currentTime, .6); setTimeout(() => { try { C.close(); } catch (e) { } }, 2500); } catch (e) { } AMB.ctx = null; }
let _spkRun = 0, _spkBtn = null, _spkLbl = '';
function stopAll() { // cala tudo: leitura, respiração e música (ao fechar janelas, mudar de aba ou começar outra leitura)
  _spkRun = 0; try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) { }
  try { if (typeof _br !== 'undefined' && _br) { clearTimeout(_br.t); _br = null; const t = $('#bT'), c = $('#bC'); if (t) t.textContent = 'Toca para respirar'; if (c) c.className = 'bcirc'; } } catch (e) { }
  ambientStop(); if (_spkBtn) { _spkBtn.textContent = _spkLbl; _spkBtn.removeAttribute('aria-pressed'); _spkBtn = null; }
}
function voiceUnlock() { try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { } } // no iPhone a voz só pode começar dentro de um toque
function pickVoice() { // a voz escolhida; senão Portugal; sem voz de Portugal, a do Brasil (melhor do que inglês)
  const V = (window.speechSynthesis && speechSynthesis.getVoices()) || [], want = store.get('ceu_voice'), ch = want && V.find(v => v.voiceURI === want);
  if (ch) return ch; if (V.some(isPT) || !V.length) return null; const br = V.find(isPTany);
  if (br && !ST._noPtVoice) { ST._noPtVoice = 1; setTimeout(() => toast('Não há voz de Portugal neste telemóvel: uso a do Brasil. Em Definições → Voz explico como instalar.', 6000), 300); }
  return br || null;
}
function speakText(text, btn, label) {
  const S = window.speechSynthesis; if (!S) { toast('Este telemóvel não lê em voz alta'); return; }
  if (S.speaking || _spkRun) { const same = btn && _spkBtn === btn; stopAll(); if (same) return; } // tocar outra vez = parar; outro botão = troca de leitura
  const v = pickVoice(), run = ++_spkRun, parts = String(text).replace(/([^.])\.\.(?!\.)/g, '$1.').match(/[^.!?]+[.!?]*/g) || [text];
  if (btn) { _spkBtn = btn; _spkLbl = label; btn.textContent = '⏹️ Parar'; btn.setAttribute('aria-pressed', 'true'); }
  ambientStart();
  const say = k => { if (run !== _spkRun) return; if (k >= parts.length) { setTimeout(() => { if (run === _spkRun) stopAll(); }, 900); return; }
    const u = new SpeechSynthesisUtterance(parts[k].trim()); if (v) u.voice = v; u.lang = v ? v.lang : 'pt-PT'; u.rate = +(store.get('ceu_vrate') || .9); u.pitch = 1; u.volume = +(store.get('ceu_vvol') || .8);
    u.onend = () => setTimeout(() => say(k + 1), /[.!?]$/.test(parts[k].trim()) ? 420 : 150); u.onerror = () => say(k + 1); S.speak(u); };
  say(0); // já dentro do toque (o iPhone exige); a música entra devagar por baixo
}
function speakDay(btn) { return speakText(dayScript(), btn, '🔊 Ouvir o meu dia'); }
function voiceHelp(none) {
  $('#infoTitle').textContent = '🔊 Voz portuguesa';
  $('#infoBody').innerHTML = `<div class="box"><p>A app pede sempre <b>português de Portugal</b>. Se ouves sotaque do Brasil, é porque o motor de voz do telemóvel (muitas vezes o da Samsung) ainda não tem a voz de Portugal, e usa a do Brasil no lugar dela. Resolve-se uma vez, de graça:</p><div class="vsteps"><p><b>Passo 1:</b> nas Definições do telemóvel, procura <b>«texto para voz»</b> (nos Samsung: Gestão geral → Idioma → Texto para voz).</p><p><b>Passo 2:</b> em «Motor preferido», escolhe <b>Serviços de voz da Google</b> (Speech Services by Google). Se não aparecer, instala-o grátis na Play Store.</p><p><b>Passo 3:</b> toca na ⚙️ ao lado → Instalar dados de voz → <b>Português (Portugal)</b> → descarrega e escolhe a voz que mais gostares.</p><p><b>Passo 4:</b> no Idioma do texto para voz, escolhe <b>Português (Portugal)</b>.</p><p><b>Passo 5:</b> fecha a app e o Chrome por completo (nas apps recentes) e volta a abrir.</p><p class="note">No iPhone: Definições → Acessibilidade → Conteúdo falado → Vozes → Português (Portugal) → Joana ou Catarina (melhorada).</p></div></div>`;
  if (!$('#infoDlg').open) $('#infoDlg').showModal();
}
async function voiceMenu() {
  const box = $('#voiceMenu'); if (!box) return; const V = (await getVoicesP()).filter(isPT).sort((a, b) => voiceScore(b) - voiceScore(a)), cur = store.get('ceu_voice') || '';
  const nm = v => esc(v.name.replace(/Microsoft |Google |Online |\(.*?\)|\s*-\s*Portug.*$/g, '').trim() || v.name);
  box.innerHTML = `<select id="vSel"><option value=""${cur ? '' : ' selected'}>🇵🇹 Português (Portugal)</option>${V.map(v => `<option value="${esc(v.voiceURI)}"${cur === v.voiceURI ? ' selected' : ''}>🇵🇹 ${nm(v)}${/natural|neural|online|enhanced|premium|melhorad/i.test(v.name) ? ' ✨' : ''}</option>`).join('')}</select>
    <label>Velocidade<select id="vRate">${[['.82', 'Muito calma'], ['.9', 'Calma'], ['1', 'Normal']].map(r => `<option value="${r[0]}"${(store.get('ceu_vrate') || '.9') === r[0] ? ' selected' : ''}>${r[1]}</option>`).join('')}</select></label>
    <label class="chk"><input type="checkbox" id="vMus"${store.get('ceu_music') === '0' ? '' : ' checked'}> 🎵 Música suave por baixo</label>
    <label>🎵 Volume da música<select id="vMv">${[['.08', 'Baixo'], ['.16', 'Médio'], ['.28', 'Alto'], ['.4', 'Muito alto']].map(r => `<option value="${r[0]}"${(store.get('ceu_mvol') || '.16') === r[0] ? ' selected' : ''}>${r[1]}</option>`).join('')}</select></label>
    <label>🗣️ Volume da voz<select id="vVv">${[['.45', 'Suave'], ['.7', 'Médio'], ['1', 'Alto']].map(r => `<option value="${r[0]}"${(store.get('ceu_vvol') || '.7') === r[0] ? ' selected' : ''}>${r[1]}</option>`).join('')}</select></label><button class="btn" id="vTry" style="width:100%">▶️ Experimentar</button>
    <p class="note">A app pede sempre português de Portugal. Se mesmo assim ouvires sotaque do Brasil, é porque o telemóvel ainda não tem a voz de Portugal instalada. <button class="link" id="vHelp">Como instalar (2 minutos) ›</button></p>`;
  $('#vSel').onchange = () => { const v = $('#vSel').value; if (v) store.set('ceu_voice', v); else localStorage.removeItem('ceu_voice'); };
  $('#vRate').onchange = () => store.set('ceu_vrate', $('#vRate').value);
  $('#vMus').onchange = e => store.set('ceu_music', e.target.checked ? '1' : '0'); $('#vMv').onchange = () => { store.set('ceu_mvol', $('#vMv').value); if (AMB.ctx && AMB.nodes[0]) AMB.nodes[0].gain.setTargetAtTime(+$('#vMv').value, AMB.ctx.currentTime, .3); }; $('#vVv').onchange = () => store.set('ceu_vvol', $('#vVv').value);
  $('#vTry').onclick = e => speakText(`Olá${(P.get() || {}).name ? ', ' + P.get().name.split(' ')[0] : ''}. Esta é a voz do Céu de Hoje. Hoje a Lua está em ${SIGNS[skyFor(todayStr()).moon.sign].n}. Tem um dia bonito.`, e.currentTarget, '▶️ Experimentar');
  $('#vHelp').onclick = () => { $('#menu').close(); voiceHelp(false); };
}

// ---------- O meu ano astral (aniversário) ----------
const HOUSE_J = ['tu próprio(a): confiança e um novo começo', 'dinheiro e valor próprio', 'aprender, conversar e pequenas viagens', 'casa e família', 'amor, filhos e criatividade', 'saúde, rotina e trabalho do dia a dia', 'relações e parcerias', 'transformação e recursos partilhados', 'grandes viagens, estudos e fé', 'carreira e reconhecimento', 'amigos, grupos e sonhos', 'descanso, espiritualidade e fechar ciclos'];
function yearCardOf(d, y) { let n = +d.slice(8) + +d.slice(5, 7) + String(y).split('').reduce((a, b) => a + +b, 0); while (n > 22) n = String(n).split('').reduce((a, b) => a + +b, 0); return n === 22 ? 0 : n; }
const isMyBday = () => { const me = P.get(), t = todayStr(), y = +t.slice(0, 4), lp = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; return !!(me && me.d && (me.d.slice(5) === t.slice(5) || (me.d.slice(5) === '02-29' && !lp && t.slice(5) === '02-28'))); };
function yearAstral() {
  const me = P.get(); if (!me || !me.d) return null; const t = todayStr(), y = +t.slice(0, 4), lastB = (me.d.slice(5) <= t.slice(5) ? y : y - 1) + me.d.slice(4), s = skyFor(lastB.replace(/-02-29$/, '-02-28')), si = profSign(me);
  const hj = (s.jupiter.sign - si + 12) % 12, hs = (s.saturn.sign - si + 12) % 12, yc = yearCardOf(me.d, +lastB.slice(0, 4)), py = personalYear(me.d, +lastB.slice(0, 4));
  return { from: lastB, age: ageOn(me.d, lastB), yc, py, jup: [SIGNS[s.jupiter.sign].n, HOUSE_J[hj]], sat: [SIGNS[s.saturn.sign].n, HOUSE_J[hs]], moon: SIGNS[s.moon.sign].n };
}
function openYearAstral() {
  const Y = yearAstral(); if (!Y) return; const party = isMyBday();
  $('#infoTitle').textContent = '✨ O meu ano astral';
  $('#infoBody').innerHTML = `${party ? `<div class="party bigp">🎉 <b>Parabéns!</b> Hoje começa um ano novo só teu.</div>` : ''}<div class="box"><p class="note">De aniversário a aniversário: o teu ano dos ${Y.age} anos, desde ${niceDate(Y.from)} de ${Y.from.slice(0, 4)}.</p>
    <div class="tcrow">${cardHtml(Y.yc, 'tsm')}<div><small>A carta do teu ano</small><br><b class="tcn">${TAROT[Y.yc][0]}</b><p>${TDAY[Y.yc][0]}</p></div></div></div>
    <div class="box"><h3>🪐 Os planetas do teu ano</h3><p>♃ <b>Júpiter, o planeta da sorte</b>, estava em ${Y.jup[0]} no teu aniversário: o teu ano abre portas em <b>${Y.jup[1]}</b>.</p><p>♄ <b>Saturno, o professor</b>, estava em ${Y.sat[0]}: o trabalho e a lição do ano estão em <b>${Y.sat[1]}</b>.</p><p>🌙 A Lua estava em ${Y.moon}: o tom emocional do teu ano.</p></div>
    <div class="box"><h3>🔢 O teu ano pessoal: ${Y.py}</h3><p>${NUM_INFO && NUM_INFO.py && NUM_INFO.py[Y.py] ? NUM_INFO.py[Y.py] : (typeof DAY_MEAN !== 'undefined' ? cap1(DAY_MEAN[Y.py] || '') : '')}</p></div>
    <button class="btn main" id="yaSh" style="width:100%">📤 Partilhar o meu ano</button><p class="note">A «carta do ano» soma o teu dia e mês de nascimento com o ano do aniversário, como na tradição do Tarot.</p>`;
  if (!$('#infoDlg').open) $('#infoDlg').showModal(); $('#infoDlg').scrollTop = 0;
  if (party) confetti(); $('#yaSh').onclick = async () => { await fontsReady(); const im = await cardImg(Y.yc), [c, ctx, W, H] = newCanvas(); bg(ctx, W, H, 'ya' + Y.from, ['#c99a2a', '#140a02']); ctx.textAlign = 'center'; ctx.fillStyle = '#f2c76e'; ctx.font = '700 36px Cinzel'; ctx.fillText(party ? 'HOJE COMEÇA O MEU ANO' : 'O MEU ANO ASTRAL', W / 2, 110); if (im) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 40; drawCardOn(ctx, im, Y.yc, W / 2 - 200, 160, 400); ctx.restore(); } drawSparkles(ctx, W, 860, 1.4, 20, 'ya'); ctx.fillStyle = '#fff'; ctx.font = '600 36px Manrope'; ctx.fillText(`♃ Sorte em: ${Y.jup[1].split(':')[0]}`, W / 2, 940); ctx.fillText(`♄ Lição em: ${Y.sat[1].split(':')[0]}`, W / 2, 995); ctx.fillStyle = '#ffe9a8'; ctx.font = 'italic 600 44px "Cormorant Garamond"'; wrap(ctx, `«${TDAY[Y.yc][3]}»`, W / 2, 1090, W - 160, 52, 2, 'center'); brandFoot(ctx, W, H); shareCanvases([{ name: 'o-meu-ano-astral', c }], `✨ O meu ano astral: ${TAROT[Y.yc][0]}\n♃ Sorte em ${Y.jup[1].split(':')[0]}\n\nDescobre o teu em ${APP_URL}`); };
}
function confetti() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const box = document.createElement('div'); box.className = 'confetti'; box.innerHTML = Array.from({ length: 60 }, (_, k) => `<i style="left:${Math.random() * 100}%;background:${['#f2c76e', '#ff7aa8', '#7ad0ff', '#9be27a', '#c49aff'][k % 5]};animation-delay:${Math.random() * .8}s;animation-duration:${2.4 + Math.random() * 1.6}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join(''); document.body.appendChild(box); setTimeout(() => box.remove(), 4800); }

// ---------- Contagens decrescentes ----------
const CD = { all: () => { try { return JSON.parse(store.get('ceu_countdown') || '[]'); } catch (e) { return []; } }, save: L => store.set('ceu_countdown', JSON.stringify(L)) };
function cdBox() {
  const L = CD.all().filter(x => x.d >= todayStr()).sort((a, b) => a.d.localeCompare(b.d)), t = noonJd(todayStr());
  return `<div class="box cdb" id="sec-cd"><h3>⏳ Contagens</h3>${L.length ? L.map(x => { const n = Math.round(noonJd(x.d) - t); return `<div class="cdr" data-id="${x.id}"><span>${esc(x.e || '⏳')}</span><div><b>${esc(x.t)}</b><small>${niceDate(x.d)} ${x.d.slice(0, 4)} · ${moonEmoji(skyFor(x.d).phase.elong)} Lua em ${SIGNS[skyFor(x.d).moon.sign].n}</small></div><em>${n === 0 ? 'HOJE!' : n === 1 ? 'amanhã' : n + '<small>dias</small>'}</em></div>`; }).join('') : '<p class="note">O casamento, as férias, um concerto… conta os dias e partilha.</p>'}<button class="btn" id="cdNew" style="width:100%;margin-top:6px">＋ Nova contagem</button></div>`;
}
function cdForm(id) {
  const L = CD.all(), x = L.find(z => z.id === id) || { id: 'c' + Date.now(), t: '', d: '', e: '🎉' };
  $('#infoTitle').textContent = id ? '⏳ ' + x.t : '⏳ Nova contagem';
  $('#infoBody').innerHTML = `<div class="form"><label>O quê?<input type="text" id="cdT" maxlength="40" value="${esc(x.t)}" placeholder="Ex.: As nossas férias"></label><label>Quando?<input type="date" id="cdD" min="${todayStr()}" value="${x.d}"></label><div class="chips" id="cdE">${['🎉', '💍', '✈️', '🏖️', '🎂', '🎄', '🎵', '👶', '🏠', '🎓', '⚽', '💖'].map(e => `<button class="qchip${e === x.e ? ' on' : ''}">${e}</button>`).join('')}</div><button class="btn main" id="cdS">Guardar</button>${id ? '<div class="drow"><button class="btn" id="cdSh">📤 Partilhar</button><button class="btn" id="cdX">Apagar</button></div>' : ''}</div>`;
  if (!$('#infoDlg').open) $('#infoDlg').showModal();
  let em = x.e; $('#cdE').querySelectorAll('.qchip').forEach(b => b.onclick = () => { $('#cdE').querySelectorAll('.qchip').forEach(z => z.classList.remove('on')); b.classList.add('on'); em = b.textContent; });
  $('#cdS').onclick = () => { const t = $('#cdT').value.trim(), d = $('#cdD').value; if (!t || !d) { toast('Põe o nome e a data'); return; } const o = { id: x.id, t, d, e: em }, M = CD.all(), j = M.findIndex(z => z.id === x.id); if (j >= 0) M[j] = o; else M.push(o); CD.save(M); try { syncAlertData(); } catch (e) { } $('#infoDlg').close(); render(); toast('Guardado ⏳'); };
  if (id) { $('#cdX').onclick = () => { if (!confirmBox('Apagar esta contagem?')) return; CD.save(CD.all().filter(z => z.id !== id)); $('#infoDlg').close(); render(); }; $('#cdSh').onclick = () => shareCd(x); }
}
async function shareCd(x) {
  await fontsReady(); const n = Math.round(noonJd(x.d) - noonJd(todayStr())), [c, ctx, W, H] = newCanvas(); bg(ctx, W, H, 'cd' + x.id, ['#2a6fd1', '#060a1a']); ctx.textAlign = 'center';
  ctx.font = `150px ${EMOJI_F}`; ctx.fillText(x.e || '⏳', W / 2, 300); ctx.fillStyle = '#fff'; ctx.font = '700 64px "Cormorant Garamond"'; wrap(ctx, x.t, W / 2, 420, W - 160, 70, 2, 'center');
  ctx.fillStyle = '#f7e08a'; ctx.font = '700 280px Cinzel'; ctx.fillText(n === 0 ? 'HOJE' : String(n), W / 2, 800); ctx.fillStyle = '#fff'; ctx.font = '600 52px Manrope'; ctx.fillText(n === 0 ? 'é o grande dia!' : n === 1 ? 'dia… é amanhã!' : 'dias', W / 2, 890);
  ctx.fillStyle = '#d6e4ff'; ctx.font = '500 34px Manrope'; ctx.fillText(`${cap1(niceDate(x.d))} · Lua em ${SIGNS[skyFor(x.d).moon.sign].n}`, W / 2, 1000); brandFoot(ctx, W, H);
  shareCanvases([{ name: 'contagem', c }], `${x.e} ${x.t}: ${n === 0 ? 'é HOJE!' : n === 1 ? 'é já amanhã!' : `faltam ${n} dias!`}\n\n✨ Céu de Hoje ${APP_URL}`);
}
function cdAlerts() { return CD.all().flatMap(x => [{ d: dayStr(noonJd(x.d) - 1), t: `${x.e} É amanhã: ${x.t}!`, b: 'Está quase ✨', tag: 'cd1-' + x.id + x.d, url: './' }, { d: x.d, t: `${x.e} É hoje: ${x.t}!`, b: 'Aproveita cada momento 💛', tag: 'cd0-' + x.id + x.d, url: './' }]); }

// ---------- Diário de sonhos ----------
const DREAM_SYM = [['água|mar|rio|chuva|onda', '💧 Água: as tuas emoções. Calma = paz interior; agitada = algo a mexer contigo.'], ['voar|voava|voei|voámos|voando|asas', '🕊️ Voar: vontade de liberdade e de ultrapassar limites.'], ['cair|caía|caí|caiu|caindo|queda', '🍂 Cair: medo de perder o controlo ou insegurança num assunto.'], ['dente|dentes', '🦷 Dentes: preocupação com a imagem ou com mudanças.'], ['casa', '🏠 Casa: tu próprio(a). Cada divisão é uma parte da tua vida.'], ['cobra|serpente', '🐍 Cobra: transformação, cura ou algo escondido a vir ao de cima.'], ['cão|cachorro', '🐶 Cão: lealdade, amizade e proteção.'], ['gato', '🐱 Gato: independência e intuição.'], ['bebé|bebés|criança', '👶 Bebé: um começo novo, um projeto a nascer.'], ['casamento|noiva|noivo', '💍 Casamento: união de partes de ti, compromisso.'], ['morte|morrer|morreu|morri|morria|funeral', '🦋 Morte: nos sonhos, quase sempre é o fim de uma fase e o início de outra.'], ['perseguir|perseguido|fugir|perseguida|perseguiam|fugi|fugia|fugimos', '🏃 Ser perseguido(a): algo que estás a evitar enfrentar.'], ['exame|teste|escola', '📝 Exame: sentes-te avaliado(a) ou com medo de falhar.'], ['dinheiro|moedas|ouro', '💰 Dinheiro: valor próprio e segurança.'], ['fogo|incêndio|chamas', '🔥 Fogo: paixão, raiva ou purificação.'], ['carro|conduzir', '🚗 Carro: o rumo da tua vida e quem está ao volante.'], ['comboio|avião|viagem', '✈️ Viagem: mudança e caminho novo.'], ['nu|nua|despido', '🙈 Estar sem roupa: medo de te mostrares como és.'], ['ex|antigo namorado|antiga namorada', '💔 Ex: algo do passado ainda por arrumar, nem sempre a pessoa em si.'], ['grávida|gravidez', '🤰 Gravidez: algo a crescer dentro de ti, uma ideia ou um projeto.'], ['aranha', '🕷️ Aranha: criatividade, paciência ou sentir-te preso(a) numa teia.'], ['peixe|peixes', '🐟 Peixe: abundância e intuição.'], ['lua', '🌙 Lua: o teu lado intuitivo e emocional.'], ['sol', '☀️ Sol: alegria, clareza e sucesso.'], ['cabelo', '💇 Cabelo: força pessoal e imagem.'], ['porta|portas', '🚪 Porta: oportunidades e escolhas.'], ['escada|escadas', '🪜 Escadas: subir = progresso; descer = olhar para dentro.'], ['flor|flores|jardim', '🌸 Flores: beleza, amor e coisas a florescer.'], ['sangue', '🩸 Sangue: energia vital, paixão ou cansaço.'], ['perdido|perdida|perder-me', '🧭 Estar perdido(a): indecisão sobre o caminho.']];
const DR = { all: () => { try { return JSON.parse(store.get('ceu_dreams') || '[]'); } catch (e) { return []; } }, save: L => store.set('ceu_dreams', JSON.stringify(L.slice(-300))) };
const dreamSyms = txt => { const t = ' ' + (txt || '').toLowerCase() + ' '; return DREAM_SYM.filter(s => new RegExp('[^a-zà-ú](' + s[0] + ')[^a-zà-ú]').test(t)).map(s => s[1]); };
function openDreams(edit) {
  const L = DR.all().slice().reverse(), t = todayStr(), m = skyFor(dayStr(noonJd(t) - 1)), mn = `${moonEmoji(m.phase.elong)} Esta noite a Lua estava em ${SIGNS[m.moon.sign].n} (${moonPhaseName(m.phase.elong)}).`;
  $('#infoTitle').textContent = '🌙 Diário de sonhos';
  $('#infoBody').innerHTML = `<div class="box"><p class="note">${mn} Escreve logo ao acordar, antes que o sonho fuja.</p><textarea id="drT" rows="4" placeholder="Sonhei que…"></textarea><div id="drSy"></div><button class="btn main" id="drS" style="width:100%">Guardar o sonho</button></div>${L.length ? `<div class="box"><h3>Os teus sonhos</h3>${L.slice(0, 30).map(x => `<div class="drr"><small>${niceDate(x.d)} ${x.d.slice(0, 4)} · ${moonEmoji(skyFor(x.d).phase.elong)}</small><p>${esc(x.t)}</p>${dreamSyms(x.t).slice(0, 3).map(s => `<span class="dsy">${s.split(':')[0]}</span>`).join('')}</div>`).join('')}</div>` : ''}<p class="note">Os símbolos seguem leituras populares dos sonhos: servem para pensar, não são regras.</p>`;
  if (!$('#infoDlg').open) $('#infoDlg').showModal(); $('#infoDlg').scrollTop = 0;
  $('#drT').oninput = () => { const S = dreamSyms($('#drT').value); $('#drSy').innerHTML = S.map(s => `<p class="dsyp">${s}</p>`).join(''); };
  $('#drS').onclick = () => { const v = $('#drT').value.trim(); if (!v) { toast('Escreve o sonho'); return; } const M = DR.all(); M.push({ id: 'd' + Date.now(), d: t, t: v }); DR.save(M); toast('Sonho guardado 🌙'); openDreams(); };
}

// ---------- Arrumação: «Hoje para ti», atalhos e visita guiada ----------
function todayStrip() {
  const me = P.get(); if (!me || !me.d || ST.date !== todayStr() || ST.mode !== 'dia' || ST.pets) return '';
  const si = profSign(me), pos = (ST.rank || []).findIndex(r => r.si === si), s = skyFor(todayStr()), L = (() => { try { return todaysBirthdays(); } catch (e) { return []; } })(), first = (me.name || '').split(' ')[0];
  return `<div class="tstrip"><div class="tsh1"><b>${isMyBday() ? '🎂 Parabéns' : 'Olá'}${first ? ', ' + esc(first) : ''}!</b><span><button class="link" id="spk1">🔊 Ouvir</button></span></div><div class="tsg">
    <button data-go="sign"><span>${G(SIGNS[si].g)}</span><b>${pos >= 0 ? pos + 1 + '.º' : ''}</b><small>${SIGNS[si].n} hoje</small></button>
    <button data-go="tarot"><span>🃏</span><b>${tarOpened() ? TAROT[dailyCard(me).i][0].replace(/^(O|A|Os) /, '') : 'Abrir'}</b><small>a tua carta</small></button>
    <button data-go="lua"><span>${moonEmoji(s.phase.elong)}</span><b>${SIGNS[s.moon.sign].n}</b><small>Lua</small></button>
    <button data-go="anos"><span>🎂</span><b>${L.length || '—'}</b><small>${L.length === 1 ? 'faz anos' : 'aniversários'}</small></button></div>${isMyBday() ? '<button class="btn main" id="yaGo" style="width:100%;margin-top:8px">✨ Ver o meu ano astral</button>' : ''}${new Date().getHours() >= 20 || new Date().getHours() < 4 ? '<button class="btn nightb" id="ntGo" style="width:100%;margin-top:8px">🌙 Ritual da noite</button>' : ''}</div>`;
}
function bindTodayStrip() {
  if (!$('#spk1')) return; $('#spk1').onclick = e => speakText(dayScript(), e.currentTarget, '🔊 Ouvir'); if ($('#wk1')) $('#wk1').onclick = openWeekView; if ($('#yaGo')) $('#yaGo').onclick = openYearAstral; if ($('#ntGo')) $('#ntGo').onclick = openNight;
  document.querySelectorAll('.tsg [data-go]').forEach(b => b.onclick = () => { const g = b.dataset.go; if (g === 'tarot') openTarot(!tarOpened()); else if (g === 'sign') { const si = sunSignOf(P.get().d), el = document.querySelector(`.sc[data-i="${ST.rank.findIndex(r => r.si === si)}"]`); el && el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } else { ST.type = g; render(); scrollTo(0, 0); } });
  if (isMyBday() && !store.get('ceu_conf_' + todayStr())) { store.set('ceu_conf_' + todayStr(), '1'); setTimeout(confetti, 400); }
}
const EU_MAIN = [['💫', 'Alma', 'soul'], ['🃏', 'Carta', 'tarot'], ['🌙', 'Noite', 'night'], ['🐾', 'Animais', 'pets'], ['🌸', 'Ciclo', 'cyc']];
const EU_MORE = [['📅', 'A minha semana', 'week'], ['⏳', 'Contagens', 'cd'], ['💭', 'Sonhos', 'dreams'], ['✂️', 'Rotinas pela Lua', 'rout'], ['🔢', 'Números', 'num'], ['🔮', 'Oráculo', 'oracle'], ['🎁', 'Vídeo do ano', 'wrap'], ['✨', 'Ano astral', 'ya'], ['📣', 'Posts para redes', 'posts']];
function euChips() { return `<div class="euchips">${(isMan() ? EU_MAIN.map(c => c[2] === 'cyc' ? ['💭', 'Sonhos', 'dreams'] : c) : EU_MAIN).map(c => `<button data-jump="${c[2]}">${c[0]}<span>${c[1]}</span></button>`).join('')}<button data-jump="more">➕<span>Mais</span></button></div>`; } // 6 atalhos; o resto vive em «Mais»
function euMore() { // a lista «Mais»: tudo o que não precisa de estar sempre à vista
  $('#infoTitle').textContent = '➕ Mais no teu espaço';
  $('#infoBody').innerHTML = `<div class="eumore">${EU_MORE.map(c => `<button data-jm="${c[2]}"><b>${c[0]}</b><span>${c[1]}</span><i>›</i></button>`).join('')}</div>`;
  $('#infoBody').querySelectorAll('[data-jm]').forEach(b => b.onclick = () => { $('#infoDlg').close(); euJump(b.dataset.jm); });
  if (!$('#infoDlg').open) $('#infoDlg').showModal();
}
function bindEuChips() {
  document.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => euJump(b.dataset.jump));
  if ($('#cdNew')) $('#cdNew').onclick = () => cdForm(null); document.querySelectorAll('.cdr').forEach(r => r.onclick = () => cdForm(r.dataset.id));
  if ($('#t3Go')) $('#t3Go').onclick = openSpread; if ($('#cpGo')) $('#cpGo').onclick = coupleStart; if ($('#wkGo')) $('#wkGo').onclick = () => openTarot(!store.get('ceu_tarw_' + mondayOf(todayStr())), true);
}
function euJump(k) {
  { if (k === 'more') return euMore(); if (k === 'soul') return openSoul(); if (k === 'dreams') return openDreams(); if (k === 'night') return openNight(); if (k === 'week') return openWeekView(); if (k === 'wrap') return openWrapped(); if (k === 'posts') return openStudio(); if (k === 'ya') return openYearAstral();
    const el = { tarot: '.box.tarot', rout: '#sec-rout', cd: '#sec-cd', cyc: '.box.cyc', pets: '#sec-pets', num: '.box.num', oracle: '.box.oracle' }[k]; const n = el && document.querySelector(el); n && n.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}
const TOUR = [['✨', 'Bem-vindo(a) ao Céu de Hoje', 'O céu verdadeiro, calculado no teu telemóvel. Sem registo e sem anúncios: os teus dados ficam só contigo.'], ['🌟', 'Hoje', 'No início vês o teu signo, a tua carta do dia, a Lua e quem faz anos. Toca em «🔊 Ouvir o meu dia» e a app lê-te tudo.'], ['🧭', 'Em baixo, os separadores', 'Top dos signos, Pares, Lua, Aniversários, Horas e o teu espaço ✨ Eu, onde guardas o diário, o ciclo, livros, viagens e animais.']];
function maybeTour(force) {
  if (!force && (store.get('ceu_tour') || !P.get())) return; let k = 0; const d = $('#infoDlg');
  const show = () => { $('#infoTitle').textContent = ''; $('#infoBody').innerHTML = `<div class="tour"><span>${TOUR[k][0]}</span><h2>${TOUR[k][1]}</h2><p>${TOUR[k][2]}</p><div class="tdots">${TOUR.map((_, j) => `<i${j === k ? ' class="on"' : ''}></i>`).join('')}</div><button class="btn main" id="tNext">${k < TOUR.length - 1 ? 'Seguinte' : 'Começar ✨'}</button></div>`; $('#tNext').onclick = () => { if (++k >= TOUR.length) { store.set('ceu_tour', '1'); d.close(); } else show(); }; };
  show(); if (!d.open) d.showModal();
}

// ---------- Ficha de cada pessoa (igual aos animais: Hoje · Mapa · Mais, e Editar no fim) ----------
function openPersonSheet(k) {
  const L = P.list('ceu_bdays'), x = L[k]; if (!x) return; const si = x.t ? sunSignAt(x.d, x.t) : sunSignOf(x.d), S = SIGNS[si], cn = chineseSign(x.d), age = ageOn(x.d), dd = daysToBirthday(x.d), first = x.name.split(' ')[0];
  const rd = readDay(si, todayStr(), ST.modern), v = verdict(rd), tab = ST.perTab || 'hoje', me = P.get(), ms = me && me.d ? profSign(me) : null;
  const born = skyFor(x.d), isKid = /^(filho|filha|neto|neta)$/.test(x.rel);
  let h = `<div class="pethero" style="--c:${elc(S)}"><span class="em">${esc(relIcon(x))}</span><h3>${esc(x.name)}</h3><p>${esc(relLabel(x))} · <b>${G(S.g)} ${S.n}</b> · ${cn.e} ${cn.n} (${cn.el})</p><p>${age > 0 ? age + (age === 1 ? ' ano' : ' anos') : 'Menos de 1 ano'} · ${dd === 0 ? '🎂 <b>faz anos hoje!</b>' : dd === 1 ? '🎂 faz anos <b>amanhã</b>' : `🎂 anos em ${dd} dias`}</p></div>
    <div class="seg2 ptabs"><button data-xt="hoje"${tab === 'hoje' ? ' class="on"' : ''}>☀️ Hoje</button><button data-xt="mapa"${tab === 'mapa' ? ' class="on"' : ''}>🪐 Mapa</button><button data-xt="mais"${tab === 'mais' ? ' class="on"' : ''}>💞 Mais</button></div>`;
  if (tab === 'hoje') {
    let pair = ''; if (ms != null) { const p = pairsDay(todayStr(), ST.modern).pairs.find(q => (q.a === Math.min(ms, si) && q.b === Math.max(ms, si))); pair = `<div class="box"><h3>💞 Tu e ${esc(first)} hoje</h3><p class="bigpct">${p ? p.score : bond(ms, si).pct}%</p><p>${BOND_TIP[bond(ms, si).k]}</p><button class="btn" id="xPair" style="width:100%">Ver a compatibilidade completa</button></div>`; }
    h += `<button class="link spkx" id="xSpk">🔊 Ouvir o dia de ${esc(first)}</button><div class="vd ${v.k}"><b>${v.icon}</b> ${esc(v.txt)}</div><p class="ph">“${esc(rd.headline)}”</p><div class="ar4" style="--c:${elc(S)}">${AREAS4(rd).map(([l, kk, t]) => `<div><span>${l}</span>${starsH(rd.stars[kk])}<p>${esc(firstSentence(t))}</p></div>`).join('')}</div>${pair}${dd <= 14 ? giftBox(x) : ''}`;
  }
  if (tab === 'mapa') {
    const nn = nameNum(x.name), lp = lifePath(x.d);
    h += coupleMapBox(x) + `<div class="trios"><div class="trio"><span>Sol</span><b>${G(S.g)}</b><em>${S.n}</em></div><div class="trio"><span>Lua</span><b>${G(SIGNS[born.moon.sign].g)}</b><em>${SIGNS[born.moon.sign].n}</em></div><div class="trio"><span>Elemento</span><b>${{ fogo: '🔥', terra: '🌿', ar: '💨', agua: '💧' }[S.el]}</b><em>${{ fogo: 'Fogo', terra: 'Terra', ar: 'Ar', agua: 'Água' }[S.el]}</em></div></div>
      <div class="box"><h3>🌙 Lua de nascimento</h3><p>Nasceu em ${moonPhaseName(born.phase.elong)}, com a Lua em ${SIGNS[born.moon.sign].n}${x.t ? '' : ' (sem a hora, a Lua pode estar no signo vizinho)'}: ${{ fogo: 'sente tudo com intensidade e entusiasmo', terra: 'precisa de segurança e de gestos concretos', ar: 'precisa de conversa e de liberdade', agua: 'é muito sensível e intuitivo(a)' }[SIGNS[born.moon.sign].el]}.</p></div>
      <div class="box num"><h3>🔢 Numerologia</h3><div class="nums"><div><b>${lp}</b><span>Número da vida</span></div><div><b>${nn}</b><span>Número do nome</span></div><div><b>${personalYear(x.d, +todayStr().slice(0, 4))}</b><span>Ano pessoal</span></div></div></div>
      <div class="box">${signExtras(rd)}</div>`;
  }
  if (tab === 'mais') {
    h += `<div class="tools"><button class="btn main" id="xMsg">💬 Mensagem de parabéns pronta</button><button class="btn" id="xPoster">🎉 Criar cartaz de parabéns</button><button class="btn" id="xGift">🎁 Ideias de prenda</button>${x.tel ? `<a class="btn" href="${waLink(x)}" target="_blank" rel="noopener">💬 Dar os parabéns no WhatsApp</a>` : ''}<button class="btn" id="xCard2">🪪 Enviar o cartão (a pessoa guarda na app dela)</button>${isKid ? '<button class="btn" id="xKid">👶 Ficha completa da criança</button>' : ''}<button class="btn" id="xEdit">✏️ Editar</button><button class="btn" id="xDel">🗑️ Apagar</button></div>`;
  }
  $('#perTitle').textContent = ''; $('#perBody').innerHTML = h; $('#perSave').hidden = true; $('#perDel').hidden = true;
  document.querySelectorAll('[data-xt]').forEach(b => b.onclick = () => { ST.perTab = b.dataset.xt; openPersonSheet(k); $('#perDlg').scrollTop = 0; });
  if ($('#xPair')) $('#xPair').onclick = () => { $('#perDlg').close(); openPair(ms, si, [((me && me.name) || '').split(' ')[0], first]); };
  if ($('#xPoster')) $('#xPoster').onclick = () => { $('#perDlg').close(); ST.type = 'anos'; ST.anosView = 'criar'; render(); showBday({ name: x.name, rel: x.rel, d: x.d, t: x.t, showAge: true, from: ((me && me.name) || '').split(' ')[0] }, false); };
  if ($('#xCard2')) $('#xCard2').onclick = () => sharePerson(x);
  if ($('#xMsg')) $('#xMsg').onclick = () => openBdMsg(k); if ($('#xGift')) $('#xGift').onclick = () => { $('#infoTitle').textContent = '🎁 Ideias de prenda'; $('#infoBody').innerHTML = giftBox(x); $('#infoDlg').showModal(); };
  if ($('#cmSh')) $('#cmSh').onclick = () => shareCoupleMap(x);
  if ($('#xSpk')) $('#xSpk').onclick = e => speakText(`${first}, ${S.n}. ${rd.headline}. No amor: ${firstSentence(rd.love)} No trabalho: ${firstSentence(rd.work || '')}`, e.currentTarget, '🔊 Ouvir o dia de ' + first);
  if ($('#xKid')) $('#xKid').onclick = () => { $('#perDlg').close(); const i = kids().findIndex(z => z.name === x.name && z.d === x.d); openKid(i >= 0 ? i : 0); };
  if ($('#xEdit')) $('#xEdit').onclick = () => openPerson(k);
  if ($('#xDel')) $('#xDel').onclick = () => { if (!confirmBox(`Apagar ${x.name}?`)) return; const M = P.list('ceu_bdays'); M.splice(k, 1); P.setList('ceu_bdays', M); $('#perDlg').close(); render(); };
  if (!$('#perDlg').open) $('#perDlg').showModal();
}
// carta do casal: primeiro viras a tua, depois envias
function coupleStart() {
  const me = P.get() || {}, i = dailyCard(me).i, dlg = $('#tarDlg'), pr = P.list('ceu_bdays').find(x => /^(mulher|marido|namorada|namorado|noiva|noivo|companheira|companheiro)$/.test(x.rel)), pn = pr ? pr.name.split(' ')[0] : 'o teu par';
  dlg.innerHTML = `<button class="tx" id="tarX" aria-label="Fechar">✕</button><div class="tstage"><p class="thint">💑 A carta do casal<br><b>Pensa em ${esc(pn)}… e toca na carta</b></p><div class="tglow"></div><div class="tflip" id="cpFlip"><div class="tface tbk">${deckSVG(0, { back: true })}<span class="tsh"></span></div><div class="tface tfr">${cardHtml(i, 'tbig')}</div></div><div class="tspk">${SPARK(16)}</div><div class="tburst" id="cpBurst"></div></div><div class="tinfo" id="cpI"></div>`;
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; $('#tarX').onclick = () => dlg.close();
  $('#cpFlip').onclick = () => { const st = dlg.querySelector('.tstage'); if (st.classList.contains('open')) return; st.classList.add('open'); try { navigator.vibrate && navigator.vibrate([20, 40, 30]); } catch (e) { }
    $('#cpBurst').innerHTML = Array.from({ length: 22 }, (_, k) => `<b style="--a:${k * 360 / 22}deg;--d:${120 + (k % 5) * 30}px"></b>`).join('');
    setTimeout(() => { dlg.querySelector('.thint').innerHTML = `<b>${TAROT[i][0]}</b>`; $('#cpI').innerHTML = `<div class="tdet"><p>A tua carta para o casal hoje é <b>${TAROT[i][0]}</b>: ${TDAY[i][1]}</p><div class="tfy"><h4>Agora é a vez de ${esc(pn)}</h4><p>Envia-lhe a tua carta. Quando ${esc(pn)} virar a carta, aparece a vossa leitura a dois 💞</p></div><button class="btn main" id="cpSend" style="width:100%">💌 Enviar a ${esc(pn)}</button></div>`; $('#cpSend').onclick = coupleSend; }, 900);
  };
}
