// Céu de Hoje — link curto do ritual de Ano Novo: ceudehoje.com/ritual
// Abre a app no ritual (o index.html troca o endereço para /#ritual) e dá ao WhatsApp e ao Facebook um título e uma imagem próprios.
export async function onRequest({ request, env }) {
  const url = new URL(request.url), page = await env.ASSETS.fetch(new URL('/', url));
  const title = '✨ Qual é o teu ritual de Ano Novo?', desc = 'Um ritual antigo para cada signo, com a sua cor e a sua história. Toca no teu e envia-o a quem quiseres. Grátis e sem registo.';
  const img = 'https://ceudehoje.com/amuletos/og.jpg', set = v => ({ element(e) { e.setAttribute('content', v); } });
  const out = new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(`${title} · Céu de Hoje`); } })
    .on('meta[name="description"]', set(desc)).on('meta[property="og:title"]', set(title)).on('meta[property="og:description"]', set(desc))
    .on('meta[property="og:url"]', set('https://ceudehoje.com/ritual')).on('meta[property="og:image"]', set(img)).on('meta[name="twitter:image"]', set(img)).on('meta[property="og:image:alt"]', set(title))
    .on('link[rel="canonical"]', { element(e) { e.setAttribute('href', 'https://ceudehoje.com/ritual'); } })
    .transform(page);
  const h = new Headers(out.headers); h.set('Cache-Control', 'public, max-age=300');
  return new Response(out.body, { status: 200, headers: h });
}
