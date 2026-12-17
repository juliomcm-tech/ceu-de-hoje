// Céu de Hoje — pesquisa de filmes (TMDB) sem expor a chave na app.
// A chave fica guardada na Cloudflare (Pages → Definições → Variáveis e segredos → TMDB_KEY, tipo Segredo).
// Sem chave responde 503 e a app continua a funcionar (o filme escreve-se à mão).
// «This product uses the TMDB API but is not endorsed or certified by TMDB.»
export async function onRequestGet({ request, env }) {
  const q = (new URL(request.url).searchParams.get('q') || '').trim().slice(0, 80);
  const json = (o, s = 200, cache = 'no-store') => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache } });
  if (q.length < 2) return json([]);
  const key = env.TMDB_KEY;
  if (!key) return json({ erro: 'sem-chave' }, 503);
  const bearer = key.length > 60; // aceita a chave v3 (curta) ou o «token de leitura» v4 (longo)
  const u = new URL('https://api.themoviedb.org/3/search/movie');
  u.searchParams.set('query', q); u.searchParams.set('language', 'pt-PT'); u.searchParams.set('include_adult', 'false');
  if (!bearer) u.searchParams.set('api_key', key);
  const r = await fetch(u, { headers: bearer ? { Authorization: 'Bearer ' + key, accept: 'application/json' } : { accept: 'application/json' }, cf: { cacheTtl: 86400, cacheEverything: true } });
  if (!r.ok) return json({ erro: 'tmdb', estado: r.status }, 502);
  const j = await r.json();
  const out = (j.results || []).slice(0, 6).map(m => ({ title: m.title || m.original_title || '', orig: m.original_title !== m.title ? m.original_title || '' : '', year: (m.release_date || '').slice(0, 4), cover: m.poster_path ? 'https://image.tmdb.org/t/p/w342' + m.poster_path : '', tmdb: m.id }));
  return json(out, 200, 'public, max-age=86400');
}
