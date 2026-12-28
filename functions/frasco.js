// Céu de Hoje — link curto do frasco do ano: ceudehoje.com/frasco
// Abre a app no frasco (o index.html troca o endereço para /#frasco) e dá ao WhatsApp e ao Facebook um título e uma imagem próprios.
export async function onRequest({ request, env }) {
  const url = new URL(request.url), page = await env.ASSETS.fetch(new URL('/', url));
  const title = '🫙 Dois frascos, um ano', desc = 'Um para as coisas boas, outro para as más. A 31 de dezembro abrem-se, contam-se e viram um filme. Grátis e sem registo.';
  const img = 'https://ceudehoje.com/frasco/og2.jpg', set = v => ({ element(e) { e.setAttribute('content', v); } });
  const out = new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(`${title} · Céu de Hoje`); } })
    .on('meta[name="description"]', set(desc)).on('meta[property="og:title"]', set(title)).on('meta[property="og:description"]', set(desc))
    .on('meta[property="og:url"]', set('https://ceudehoje.com/frasco')).on('meta[property="og:image"]', set(img)).on('meta[name="twitter:image"]', set(img)).on('meta[property="og:image:alt"]', set(title))
    .on('link[rel="canonical"]', { element(e) { e.setAttribute('href', 'https://ceudehoje.com/frasco'); } })
    .transform(page);
  const h = new Headers(out.headers); h.set('Cache-Control', 'public, max-age=300');
  return new Response(out.body, { status: 200, headers: h });
}
