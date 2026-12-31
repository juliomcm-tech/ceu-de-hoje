// Céu de Hoje — link curto do bolo-rei: ceudehoje.com/bolo-rei
// Abre a app no bolo-rei (o index.html troca o endereço para /#bolo-rei) e dá ao WhatsApp e ao Facebook um título e uma imagem próprios.
export async function onRequest({ request, env }) {
  const url = new URL(request.url), page = await env.ASSETS.fetch(new URL('/', url));
  const title = '👑 O que te sai no bolo-rei?', desc = 'Corta a tua fatia: há 12 brindes de ouro e uma fava. A quem sair, paga o próximo bolo! Grátis e sem registo.';
  const img = 'https://ceudehoje.com/bolo/og.jpg', set = v => ({ element(e) { e.setAttribute('content', v); } });
  const out = new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(`${title} · Céu de Hoje`); } })
    .on('meta[name="description"]', set(desc)).on('meta[property="og:title"]', set(title)).on('meta[property="og:description"]', set(desc))
    .on('meta[property="og:url"]', set('https://ceudehoje.com/bolo-rei')).on('meta[property="og:image"]', set(img)).on('meta[name="twitter:image"]', set(img)).on('meta[property="og:image:alt"]', set(title))
    .on('link[rel="canonical"]', { element(e) { e.setAttribute('href', 'https://ceudehoje.com/bolo-rei'); } })
    .transform(page);
  const h = new Headers(out.headers); h.set('Cache-Control', 'public, max-age=300');
  return new Response(out.body, { status: 200, headers: h });
}
