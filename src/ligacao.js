// ===== Ligação entre o Eu e os Aniversários =====
// As pessoas vivem numa lista só (família e agenda são a mesma). Os animais têm a sua ficha no Eu e aparecem também na agenda.
// Aqui: reconhece quem já lá está, junta sem perder nada e pergunta quando não tem a certeza.
const Liga = (() => {
  const BD = 'ceu_bdays', PT = 'ceu_pets', NAO = 'ceu_liga_nao', limpo = s => norm2(String(s || '')).replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim(), cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const BICHO = [['cao', /\b(cao|cadela|caozinho|cadelinha|cachorr[oa])\b/], ['gato', /\b(gat[oa]|gatinh[oa])\b/], ['coelho', /\bcoelh[oa]\b/], ['ave', /\b(passaro|canario|periquito|papagaio|ave)\b/], ['hamster', /\bhamster\b/], ['tartaruga', /\btartaruga\b/], ['peixe', /\bpeixe\b/], ['cavalo', /\b(cavalo|egua)\b/], ['outro', /\b(animal|patudo|patuda|pet|bicho)\b/]];
  // que animal é (ou '' se for uma pessoa); «cão da Rita» é de outra pessoa e fica sossegado na agenda
  function bicho(x) { if (!x || x.alheio) return ''; if (x.rel === 'cao' || x.rel === 'gato') return x.rel; if (x.rel === 'pet') return 'outro'; const t = limpo(x.relTxt); if (!t || / d[aeo]s? /.test(t + ' ')) return ''; const b = BICHO.find(r => r[1].test(t)); return b ? b[0] : ''; }
  const nomesBatem = (a, b) => { const A = limpo(a).split(' '), B = limpo(b).split(' '); if (!A[0] || !B[0]) return 0; if (A.join(' ') === B.join(' ')) return 2; const [c, l] = A.length < B.length ? [A, B] : [B, A]; return c[0] === l[0] && c.every(w => l.includes(w)) ? 1 : 0; };
  const UM = ['pai', 'mae', 'marido', 'mulher'];
  // 2 = é a mesma pessoa; 1 = parece, mas pergunta; 0 = não
  function mesma(a, b) { if (!a.d || !b.d || !!bicho(a) !== !!bicho(b)) return 0; const n = nomesBatem(a.name, b.name); if (a.d === b.d) return n === 2 ? 2 : n === 1 || (a.rel === b.rel && UM.includes(a.rel)) ? 1 : 0; return n === 2 && a.d.slice(5) === b.d.slice(5) ? 1 : 0; }
  const mesmoBicho = (a, x) => { const e = bicho(x), s = spOf(a)[0]; if (!e || nomesBatem(a.name, x.name) !== 2 || (e !== 'outro' && s !== 'outro' && e !== s)) return 0; return a.d === x.d ? 2 : 1; };
  const junta = (velho, novo) => { const o = { ...velho }; for (const k in novo) if (novo[k] !== '' && novo[k] != null && k !== 'name') o[k] = novo[k]; if (novo.rel && novo.rel !== velho.rel && !novo.relTxt) o.relTxt = ''; return o; };
  const quando = x => `${+x.d.slice(8)} de ${MESES[+x.d.slice(5, 7) - 1]} de ${x.d.slice(0, 4)}`;
  const copia = () => { if (!store.get('ceu_liga_copia')) store.set('ceu_liga_copia', JSON.stringify({ em: todayStr(), b: P.list(BD), p: P.list(PT) })); }; // antes da primeira junção automática
  const momentos = (de, para) => { if (de === para) return; try { const M = P.list('ceu_moments'); let n = 0; M.forEach(m => { if (m.who === de) { m.who = para; n++; } }); if (n) P.setList('ceu_moments', M); } catch (e) { } };
  const avisos = () => { try { syncAlertData(); } catch (e) { } };
  // guarda uma pessoa nova: se já existir, junta à que lá está. Devolve { i, junto }
  function guarda(o, calado) { const L = P.list(BD); let i = L.findIndex(x => mesma(x, o) === 2), junto = i >= 0; if (!junto && !calado) { i = L.findIndex(x => mesma(x, o) === 1); junto = i >= 0 && confirmBox(`Já tens ${L[i].name} (${relLabel(L[i])}), ${quando(L[i])}. É a mesma pessoa que ${o.name}?\n\nOK: junto as duas. Cancelar: são pessoas diferentes.`); }
    if (junto) { const era = L[i]; L[i] = calado ? { ...era, t: era.t || o.t || '' } : junta(era, o); P.setList(BD, L); } else { L.push(o); i = L.length - 1; P.setList(BD, L); } avisos(); return { i, junto, nome: L[i].name }; }
  // guarda um animal novo: reconhece-o na lista de animais e também na agenda
  function guardaBicho(o) { const A = P.list(PT), L = P.list(BD), virtual = { name: o.name, d: o.d, rel: { cao: 'cao', gato: 'gato' }[o.sp] || 'pet' }; let i = A.findIndex(a => mesmoBicho(a, virtual) === 2), junto = i >= 0;
    if (!junto) { i = A.findIndex(a => mesmoBicho(a, virtual) === 1); junto = i >= 0 && confirmBox(`Já tens ${A[i].name} nos teus animais, ${quando(A[i])}. É o mesmo?\n\nOK: junto os dados. Cancelar: são dois animais.`); }
    if (junto) A[i] = junta(A[i], o); else { A.push(o); i = A.length - 1; }
    const j = L.findIndex(x => { const m = mesmoBicho(o, x); return m === 2 || (m === 1 && confirmBox(`${x.name} já está nos aniversários, ${quando(x)}. É o mesmo animal?\n\nOK: fica com a data que escreveste agora.`)); }); let daAgenda = false;
    if (j >= 0) { const x = L[j]; A[i] = { ...A[i], t: A[i].t || x.t || '', agenda: x }; L.splice(j, 1); P.setList(BD, L); momentos('p:' + x.name, 'pet:' + A[i].name); daAgenda = true; }
    P.setList(PT, A); avisos(); return { i, junto, daAgenda }; }
  // ao abrir a app: o mesmo animal (nome, espécie e data iguais) escrito nos dois lados passa a ser um só
  function arruma() { try { const A = P.list(PT), L = P.list(BD); let n = 0; for (let j = L.length - 1; j >= 0; j--) { const i = A.findIndex(a => mesmoBicho(a, L[j]) === 2); if (i < 0) continue; if (!n) copia(); n++; A[i] = { ...A[i], t: A[i].t || L[j].t || '', agenda: L[j] }; momentos('p:' + L[j].name, 'pet:' + A[i].name); L.splice(j, 1); } if (n) { P.setList(PT, A); P.setList(BD, L); } } catch (e) { console.warn('ligação', e); } }
  const nega = () => { try { const v = JSON.parse(store.get(NAO) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }, par = (a, b) => [a, b].map(x => limpo(x.name) + '|' + x.d).sort().join('&');
  // o que falta ligar: um animal só na agenda, ou a mesma pessoa duas vezes
  function pendente() { const L = P.list(BD), A = P.list(PT), j = L.findIndex(x => x.d && bicho(x)); if (j >= 0) { const i = A.findIndex(a => mesmoBicho(a, L[j]) === 1); return { t: 'bicho', j, x: L[j], a: i >= 0 ? A[i] : null, i }; } const N = nega(), dia = {}; for (let b = 0; b < L.length; b++) { if (!L[b].d) continue; const G = dia[String(L[b].d).slice(5)] = dia[String(L[b].d).slice(5)] || []; for (const a of G) if (mesma(L[a], L[b]) && !N.includes(par(L[a], L[b]))) return { t: 'pessoa', a, b, x: L[a], y: L[b] }; G.push(b); } return null; } // só compara quem faz anos no mesmo dia
  function cartao() { const q = pendente(); if (!q) return ''; const b = (r, t, m) => `<button class="btn${m ? ' main' : ''}" type="button" data-liga="${r}">${t}</button>`;
    if (q.t === 'pessoa') return `<div class="box liga"><h3>👥 É a mesma pessoa?</h3><p><b>${esc(q.x.name)}</b> (${esc(relLabel(q.x))}) e <b>${esc(q.y.name)}</b> (${esc(relLabel(q.y))}), ${q.x.d === q.y.d ? quando(q.x) : `${quando(q.x)} e ${quando(q.y)}`}.</p><div class="two">${b('junta', 'Sim, juntar', 1)}${b('dif', 'São duas pessoas')}</div></div>`;
    return q.a ? `<div class="box liga"><h3>🐾 É o mesmo animal?</h3><p>Nos teus animais, <b>${esc(q.a.name)}</b> nasceu a ${quando(q.a)}. Nos aniversários está a ${quando(q.x)}.</p><div class="two">${b('igual', 'É o mesmo', 1)}${b('outro', 'São dois animais')}</div></div>` : `<div class="box liga"><h3>🐾 ${esc(q.x.name)} é teu?</h3><p>Está nos aniversários, mas ainda não tem ficha nos teus animais. Com ficha tem o dia dele, a Carta da Alma e a caderneta.</p><div class="two">${b('meu', 'Sim, criar ficha', 1)}${b('alheio', 'É de outra pessoa')}</div></div>`; }
  document.addEventListener('click', e => { const B = e.target.closest && e.target.closest('[data-liga]'); if (!B) return; const q = pendente(), r = B.dataset.liga; if (!q) return render(); const L = P.list(BD), A = P.list(PT); copia();
    if (r === 'junta') { const [f, o] = isKid(q.y) && !isKid(q.x) ? [q.b, q.a] : [q.a, q.b], x = { ...L[f] }; for (const k in L[o]) if (x[k] === '' || x[k] == null) x[k] = L[o][k]; momentos('p:' + L[o].name, (isKid(x) ? 'kid:' : 'p:') + x.name); momentos('kid:' + L[o].name, 'kid:' + x.name); L[f] = x; L.splice(o, 1); P.setList(BD, L); toast('Já é uma só pessoa 💛'); }
    else if (r === 'dif') { const N = nega(); N.push(par(q.x, q.y)); store.set(NAO, JSON.stringify(N.slice(-200))); }
    else if (r === 'alheio' || (r === 'outro')) { L[q.j].alheio = 1; P.setList(BD, L); toast('Certo: fica só nos aniversários'); }
    else if (r === 'igual') { A[q.i] = { ...A[q.i], t: A[q.i].t || q.x.t || '', agenda: q.x }; momentos('p:' + q.x.name, 'pet:' + q.a.name); L.splice(q.j, 1); P.setList(PT, A); P.setList(BD, L); toast(`Fica a data da ficha: ${quando(q.a)}`, 4000); }
    else if (r === 'meu') { const sp = bicho(q.x); if (sp === 'outro') { openPet(0, true, false, { name: q.x.name, sp, d: q.x.d, t: q.x.t || '' }); return; } A.push({ name: q.x.name, sp, breed: '', mix: null, d: q.x.d, t: q.x.t || '', adopt: '', agenda: q.x }); momentos('p:' + q.x.name, 'pet:' + q.x.name); L.splice(q.j, 1); P.setList(PT, A); P.setList(BD, L); toast(`${q.x.name} já tem ficha no Eu 🐾`, 4000); }
    avisos(); render(); });
  return { bicho, mesma, mesmoBicho, guarda, guardaBicho, arruma, cartao, pendente };
})();
