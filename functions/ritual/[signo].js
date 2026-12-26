// Céu de Hoje — um link por signo: ceudehoje.com/ritual/leao e ceudehoje.com/cor/leao
// Abre a app logo nesse signo (o index.html troca o endereço) e dá ao WhatsApp e ao Facebook o título e a imagem próprios.
const S = {
  carneiro: ['Carneiro', 'A primeira luz', 'vermelho'],
  touro: ['Touro', 'A primeira moeda', 'verde'],
  gemeos: ['Gémeos', 'Os doze papelinhos', 'amarelo'],
  caranguejo: ['Caranguejo', 'A porta e a chave', 'prateado'],
  leao: ['Leão', 'A folha de louro', 'dourado'],
  virgem: ['Virgem', 'A porta lavada', 'bege'],
  balanca: ['Balança', 'A rosa a dois', 'rosa'],
  escorpiao: ['Escorpião', 'Os sete bagos', 'bordô'],
  sagitario: ['Sagitário', 'A mala à porta', 'roxo'],
  capricornio: ['Capricórnio', 'O salto da cadeira', 'castanho'],
  aquario: ['Aquário', 'O tacho à janela', 'azul-elétrico'],
  peixes: ['Peixes', 'A água dos pés', 'lilás']
};
export async function onRequest({ request, env }) {
  const url = new URL(request.url), [, tipo, bruto] = url.pathname.split('/'), slug = (bruto || '').toLowerCase(), s = Object.hasOwn(S, slug) ? S[slug] : null, cor = tipo === 'cor';
  if (!s) return Response.redirect(url.origin + (cor ? '/postal' : '/ritual'), 302);
  const page = await env.ASSETS.fetch(new URL('/', url)), aqui = `https://ceudehoje.com/${cor ? 'cor' : 'ritual'}/${slug}`, img = `https://ceudehoje.com/signos/og-${cor ? 'cor' : 'ritual'}-${slug}.jpg`;
  const title = cor ? `🎨 ${s[0]}: entra no ano com algo ${s[2]}` : `✨ ${s[0]}: o teu ritual de Ano Novo`, desc = cor ? 'Vê o que esta cor chama, onde a arranjar e faz o cartão com o teu nome. Grátis e sem registo.' : `«${s[1]}»: o que fazer antes, à meia-noite e no dia 1, e a história por trás. Grátis e sem registo.`;
  const set = v => ({ element(e) { e.setAttribute('content', v); } });
  const out = new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(`${title} · Céu de Hoje`); } })
    .on('meta[name="description"]', set(desc)).on('meta[property="og:title"]', set(title)).on('meta[property="og:description"]', set(desc))
    .on('meta[property="og:url"]', set(aqui)).on('meta[property="og:image"]', set(img)).on('meta[name="twitter:image"]', set(img)).on('meta[property="og:image:alt"]', set(title))
    .on('link[rel="canonical"]', { element(e) { e.setAttribute('href', aqui); } })
    .transform(page);
  const h = new Headers(out.headers); h.set('Cache-Control', 'public, max-age=300');
  return new Response(out.body, { status: 200, headers: h });
}
