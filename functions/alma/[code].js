// Céu de Hoje — link curto e bonito da Carta da Alma: ceudehoje.com/alma/<código>
// Quem abre vai para a app (o próprio index.html troca o endereço para /#alma=…).
// Os robôs do WhatsApp, Facebook e Messenger leem aqui um título e uma descrição com o nome da pessoa.
const SIGNOS = ['Carneiro', 'Touro', 'Gémeos', 'Caranguejo', 'Leão', 'Virgem', 'Balança', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'];
const RE = /^([0-9ab])([0-9ab])([1-9])([0-9a-l])([0-9abx])([0-9A-Z]{8})~(.{1,240})$/;

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const page = await env.ASSETS.fetch(new URL('/', url));
  let raw = url.pathname.replace(/^\/alma\//, '').replace(/\/+$/, ''), code = raw;
  try { code = decodeURIComponent(raw); } catch (e) { }
  const m = code.match(RE);
  if (!m) return page; // código estranho: abre a app normalmente
  let first = m[7], pet = '';
  const pk = first.match(/^(.*)~([a-z]{2,10})$/); if (pk) { first = pk[1]; pet = pk[2]; }
  first = [...first.replace(/[<>~"]/g, '').trim()].slice(0, 16).join('') || 'alguém';
  const sol = SIGNOS[parseInt(m[1], 36)] || '', lua = SIGNOS[parseInt(m[2], 36)] || '';
  const title = pet ? `🐾 A Carta da Alma de ${first}` : `💫 A Carta da Alma de ${first}`;
  const desc = pet
    ? `Sol em ${sol}, Lua em ${lua}. ${first} procura o humano da sua alma. Serás tu? Descobre grátis em 1 minuto.`
    : `Sol em ${sol}, Lua em ${lua}. Só uma alma no mundo tem a outra metade desta constelação. Serás tu? Descobre grátis em 1 minuto.`;
  const canon = `https://ceudehoje.com/alma/${raw}`;
  const set = v => ({ element(e) { e.setAttribute('content', v); } });
  const out = new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(`${title} · Céu de Hoje`); } })
    .on('meta[name="description"]', set(desc))
    .on('meta[property="og:title"]', set(title))
    .on('meta[property="og:description"]', set(desc))
    .on('meta[property="og:url"]', set(canon))
    .on('meta[property="og:image:alt"]', set(`A Carta da Alma de ${first}`))
    .transform(page);
  const h = new Headers(out.headers); h.set('Cache-Control', 'public, max-age=300'); h.set('X-Robots-Tag', 'noindex'); // as cartas das pessoas não aparecem no Google
  return new Response(out.body, { status: 200, headers: h });
}
