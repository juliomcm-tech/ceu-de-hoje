// Céu de Hoje — contador próprio e anónimo de visitas (sem cookies, sem IP, sem nada pessoal).
// Guarda só números por dia no KV «CONTADOR» (Pages → Definições → Associações → KV). Sem KV ligado, não faz nada.
// Leitura: no painel da Cloudflare, Workers e Pages → KV → contador → chaves «d:AAAA-MM-DD».
const FONTES = ['parabens', 'postal', 'play', 'app', 'facebook', 'instagram', 'whatsapp', 'google', 'outro', 'direto'];
export async function onRequestPost({ request, env }) {
  const kv = env.CONTADOR; if (!kv) return new Response(null, { status: 204 });
  let b = {}; try { b = JSON.parse((await request.text()).slice(0, 300)); } catch (e) { return new Response(null, { status: 204 }); }
  const src = FONTES.includes(b.s) ? b.s : 'outro', dia = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date()), key = 'd:' + dia;
  const o = (await kv.get(key, 'json')) || { aberturas: 0, novos: 0, alma: 0, fontes: {} };
  o.aberturas++; if (b.n === 1) o.novos++; if (b.a === 1) o.alma++; if (b.f === 1) o.frasco = (o.frasco || 0) + 1; if (b.b === 1) o.bolo = (o.bolo || 0) + 1; o.fontes[src] = (o.fontes[src] || 0) + 1;
  await kv.put(key, JSON.stringify(o), { expirationTtl: 60 * 60 * 24 * 400 });
  return new Response(null, { status: 204 });
}
