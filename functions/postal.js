// Céu de Hoje — link curto dos postais: ceudehoje.com/postal
// Abre a app diretamente na janela do postal da época (o index.html troca o endereço para /#postal).
// O WhatsApp, o Facebook e o Messenger leem aqui um título e uma imagem próprios do postal.
export async function onRequest({ request, env }) {
  const url = new URL(request.url), page = await env.ASSETS.fetch(new URL('/', url));
  const [m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number);
  const natal = m === 12 && d >= 18 && d <= 26, ano = (m === 12 && d >= 27) || (m === 1 && d <= 2);
  if (!natal && !ano) return page; // fora da época: a app abre normalmente
  const title = natal ? '🎁 Faz o teu postal de Natal' : '🥂 Faz o teu postal de Ano Novo';
  const desc = natal ? 'Escolhe a mensagem, põe o nome e envia em vídeo, com neve e música. Grátis e sem registo.' : 'Escolhe a mensagem, põe o nome e envia em vídeo, com fogo de artifício e música. Grátis e sem registo.';
  const img = `https://ceudehoje.com/festas/og-${natal ? 'natal' : 'ano'}.jpg`, set = v => ({ element(e) { e.setAttribute('content', v); } });
  const out = new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(`${title} · Céu de Hoje`); } })
    .on('meta[name="description"]', set(desc)).on('meta[property="og:title"]', set(title)).on('meta[property="og:description"]', set(desc))
    .on('meta[property="og:url"]', set('https://ceudehoje.com/postal')).on('meta[property="og:image"]', set(img)).on('meta[name="twitter:image"]', set(img)).on('meta[property="og:image:alt"]', set(title))
    .transform(page);
  const h = new Headers(out.headers); h.set('Cache-Control', 'public, max-age=300');
  return new Response(out.body, { status: 200, headers: h });
}
