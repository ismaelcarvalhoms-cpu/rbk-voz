(() => {
const $ = i => document.getElementById(i), KEY = 'louvor-v1';
const EXEMPLO = `Esta é uma letra de exemplo
Toque no botão azul e leia em voz alta
As palavras se acendem conforme a sua voz

Quando eu canto a tela vem comigo
Cada verso chega na hora certa
Se eu parar ela espera por mim

Agora toque no nome da música lá em cima
E cole a música da sua apresentação

Quando eu canto a tela vem comigo
Cada verso chega na hora certa
Se eu parar ela espera por mim`;
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const inicial = () => limpa({ title: 'Teste do microfone', text: EXEMPLO });

/* Dados: ficam só neste aparelho */
const limpa = s => ({
  id: String(s.id || novoId()), title: String(s.title || 'Sem nome'), text: String(s.text || ''),
  ...Object.fromEntries(['artist', 'composer', 'version', 'tone', 'cor', 'parceiro'].map(k => [k, String(s[k] || '')])),
  vozes: String(s.vozes || '').replace(/[^eot]/g, ''),
  times: Array.isArray(s.times) && s.times.length > 1 && s.times.every(t => Array.isArray(t) && t.length === 2 && t.every(Number.isFinite)) ? s.times : null
});
let st = { size: 36, cur: '', songs: [] };
try {
  const d = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (d && Array.isArray(d.songs)) st = { size: +d.size || 36, cur: String(d.cur || ''), songs: d.songs.map(limpa), draft: d.draft };
} catch {}
if (!st.songs.length) st.songs = [inicial()];
const atual = () => st.songs.find(s => s.id === st.cur) || st.songs[0];
let salvou = true;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); salvou = true; } catch { salvou = false; } };
const say = t => { $('msg').textContent = t; if (!t.startsWith('Ouvi')) mostra(); };

/* Cor de cada música: forte, clara e a do ícone por cima */
const CORES = {
  azul: ['#2f6dff', '#79a6ff', '#fff'], verde: ['#0e8a43', '#5fd991', '#fff'], roxo: ['#7f45f0', '#b89aff', '#fff'], amarelo: ['#ffc21a', '#ffd66b', '#1c1500'],
  rosa: ['#d62f80', '#ff8fc4', '#fff'], turquesa: ['#0b8494', '#62dcea', '#fff'], laranja: ['#cf4d08', '#ffa36c', '#fff'], branco: ['#f2f3f6', '#d5d9e3', '#0b0c10']
};
const NOMES = Object.keys(CORES);
function tema(s) {
  if (!CORES[s.cor]) s.cor = NOMES[Math.max(0, st.songs.indexOf(s)) % NOMES.length];
  ['--blue', '--sung', '--on'].forEach((v, i) => document.documentElement.style.setProperty(v, CORES[s.cor][i]));
}

/* Botões somem sozinhos; um toque na tela traz de volta */
var some = 0;
function mostra() {
  clearTimeout(some); document.body.classList.remove('oculta');
  if (!recT) some = setTimeout(() => document.body.classList.add('oculta'), on || playing ? 3000 : 8000);
}
document.addEventListener('click', () => mostra());
addEventListener('keydown', e => { if (e.key === 'Tab') mostra(); });

/* Avisos de fim e de entrada */
const nomeOutro = () => atual().parceiro || 'Outra pessoa';
function avisa(n) {
  const falta = TOT - 1 - SE[n], v = atual().vozes, a = $('aviso');
  let t = TOT < 3 ? '' : falta === 0 ? 'Última estrofe' : falta === 1 ? 'Penúltima estrofe' : '';
  if (v[n] === 'o' && v[n + 1] && v[n + 1] !== 'o') t = 'Sua vez em seguida';
  if (t === a.textContent && !a.hidden) return;
  a.hidden = true; a.textContent = t; a.className = t[0] === 'P' ? '' : 'forte';
  if (t) { void a.offsetWidth; a.hidden = false; }
}
function etiqueta(n) {
  const v = atual().vozes, m = document.createElement('small');
  if (!v.includes('o') && !v.includes('t')) return '';
  if (n && v[n] === v[n - 1] && SE[n] === SE[n - 1]) return '';
  m.className = 'quem'; m.dataset.v = v[n] || 'e';
  m.textContent = v[n] === 'o' ? nomeOutro() : v[n] === 't' ? 'Todos' : 'Você';
  return m;
}

const resumo = s => [s.artist, s.tone && 'tom ' + s.tone].filter(Boolean).join(', ');

/* Tela da letra */
let SE = [], TOT = 0, W = [], LN = [], els = [], p = 0, line = -1, hold = 0;
function build() {
  const { secs } = parse(atual().text), count = {}, seen = {}, box = $('song');
  const id = s => s.map(x => toWords(x).join(' ')).join('|');
  secs.forEach(s => { count[id(s)] = (count[id(s)] || 0) + 1; });
  SE = []; TOT = secs.length; W = []; LN = []; els = []; box.textContent = '';
  for (const s of secs) {
    const k = id(s), d = document.createElement('section');
    d.className = 's' + (count[k] > 1 ? ' r' : '');
    if (count[k] > 1) {
      seen[k] = (seen[k] || 0) + 1;
      const t = document.createElement('small');
      t.textContent = `Repete, ${seen[k]} de ${count[k]}`; d.append(t);
    }
    const falta = TOT - 1 - secs.indexOf(s);
    if (TOT > 2 && falta < 2) { const f = document.createElement('small'); f.className = 'fim'; f.textContent = falta ? 'Penúltima estrofe' : 'Última estrofe'; d.append(f); }
    for (const x of s) {
      const e = document.createElement('div'), n = LN.length, from = W.length;
      e.className = 'l'; e.tabIndex = 0;
      for (const w of x.split(/\s+/)) {
        const q = document.createElement('span'), v = norm(w);
        q.textContent = w; q.dataset.i = W.length; if (v) W.push(v); e.append(q, ' ');
      }
      if (W.length === from) W.push('');
      LN.push(from); SE.push(secs.indexOf(s)); els.push(e);
      e.dataset.v = atual().vozes[n] || 'e'; d.append(etiqueta(n), e);
      e.onclick = () => { if (!document.body.classList.contains('oculta')) manual(n); };
      e.onkeydown = v => { if (v.key === 'Enter') { v.preventDefault(); manual(n); } };
    }
    box.append(d);
  }
  tema(atual());
  $('ttl').textContent = atual().title;
  $('sub').textContent = resumo(atual());
  document.documentElement.style.setProperty('--f', st.size + 'px');
  line = -1; p = 0; show(); buttons();
}
function show() {
  let n = LN.length - 1; while (n > 0 && LN[n] > p) n--;
  if (n !== line) {
    line = n;
    els.forEach((e, i) => { e.className = 'l' + (i < n - 1 ? ' past' : i < n ? ' past p1' : i === n ? ' now' : i <= n + 2 ? ' n' + (i - n) : ''); });
    center(); avisa(n);
    if (recT) recording.push([Math.round(performance.now() - recT), n]);
  }
  els[line]?.querySelectorAll('span').forEach(q => { q.className = +q.dataset.i < p ? 'd' : +q.dataset.i === p ? 'c' : ''; });
}
function center() {
  const e = els[line], b = $('song'); if (!e) return;
  const topo = e.getBoundingClientRect().top - b.getBoundingClientRect().top + b.scrollTop;
  alvo = Math.max(0, Math.min(b.scrollHeight - b.clientHeight, topo - b.clientHeight * .28));
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { b.scrollTop = alvo; return; }
  if (!anda) { pos = b.scrollTop; vel = 0; antes = 0; anda = requestAnimationFrame(desliza); }
}
// Deslize com amortecimento: muda de destino no meio do caminho sem tranco.
let alvo = 0, pos = 0, vel = 0, anda = 0, antes = 0;
const SUAVE = .3;
function desliza(t) {
  const dt = Math.min(.05, antes ? (t - antes) / 1000 : .016), o = 2 / SUAVE, x = o * dt;
  antes = t;
  const k = 1 / (1 + x + .48 * x * x + .235 * x * x * x), d = pos - alvo, m = (vel + o * d) * dt;
  vel = (vel - o * m) * k; pos = alvo + (d + m) * k;
  if (Math.abs(pos - alvo) < .4 && Math.abs(vel) < 4) { $('song').scrollTop = alvo; anda = 0; return; }
  $('song').scrollTop = pos; anda = requestAnimationFrame(desliza);
}
for (const v of ['wheel', 'touchmove']) $('song').addEventListener(v, () => { cancelAnimationFrame(anda); anda = 0; }, { passive: true });
const versoDe = q => { let n = LN.length - 1; while (n > 0 && LN[n] > q) n--; return n; };
let duvida = -9;
addEventListener('resize', () => center());
function manual(n) {
  n = Math.max(0, Math.min(LN.length - 1, n)); hold = performance.now() + 900; p = LN[n] || 0;
  if (playing) { const t = atual().times.find(x => x[1] === n); if (t) base = performance.now() - t[0]; }
  show();
}
$('prev').onclick = () => manual(line - 1);
$('next').onclick = () => manual(line + 1);
addEventListener('keydown', e => {
  if ($('editor').open || $('lista').open || $('busca').open) return;
  if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && e.target.tagName !== 'BUTTON')) { e.preventDefault(); manual(line + 1); }
  if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); manual(line - 1); }
});

/* Tela sempre acesa durante o louvor */
let lock = null;
async function awake(v) {
  try { if (v) lock = await navigator.wakeLock.request('screen'); else { await lock?.release(); lock = null; } } catch {}
}

/* Voz */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const APP = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
$('safari').href = 'x-safari-' + location.href;
let sr = null, on = false, fails = 0, ouviu = false, vigia = 0;
const semVoz = () => {
  $('safari').hidden = !(IOS && APP);
  return IOS && APP ? 'No app instalado o iPhone pode bloquear a voz. Abra no Safari, ou use o toque e o tempo gravado.'
    : IOS ? 'Voz indisponível. Abra no Safari e ative o Ditado em Ajustes, Geral, Teclado.'
    : 'Voz indisponível. Use o Chrome ou o Edge e permita o microfone.';
};
function listen() {
  const me = sr = new SR();
  me.lang = 'pt-BR'; me.continuous = true; me.interimResults = true;
  me.onstart = () => { if (me === sr && !ouviu) say('Ouvindo. Pode cantar.'); };
  me.onresult = e => {
    if (!on || me !== sr) return;
    fails = 0; ouviu = true; $('safari').hidden = true;
    if (performance.now() < hold) return;
    const r = e.results, n = r.length - 1; let t = toWords(r[n][0].transcript);
    if (n && t.length < 4) {
      const q = toWords(r[n - 1][0].transcript);
      if (q.join(' ') !== t.slice(0, q.length).join(' ')) t = q.slice(-5).concat(t);
    }
    if (!t.length) return;
    say('Ouvi: ' + t.slice(-6).join(' '));
    const np = follow(W, p, t); if (np === p) return;
    // Salto de mais de um verso só vale quando a escuta confirma duas vezes.
    const v = versoDe(np);
    if (Math.abs(v - line) > 1 && Math.abs(v - duvida) > 1) { duvida = v; return; }
    duvida = -9; p = np; show();
  };
  me.onerror = e => {
    if (me !== sr) return;
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { parar(); say(semVoz()); }
    else if (e.error === 'audio-capture') { fails++; say('O microfone não respondeu. Avance pelo toque.'); }
    else if (e.error === 'network') { fails++; say('Sem internet para ouvir a voz. Avance pelo toque.'); }
  };
  me.onend = () => {
    if (!on || me !== sr) return;
    if (fails > 8) { parar(); say('A escuta caiu. Toque para tentar de novo.'); return; }
    setTimeout(() => { if (on && me === sr) listen(); }, fails ? 900 : 250);
  };
  try { me.start(); } catch { fails++; me.onend(); }
}
function ouvir() {
  if (!SR) { say(semVoz()); return; }
  on = true; fails = 0; ouviu = false; if (p >= W.length) { p = 0; show(); }
  buttons(); awake(true); listen();
  clearTimeout(vigia);
  vigia = setTimeout(() => { if (on && !ouviu && IOS && APP) say(semVoz()); }, 12000);
}

/* Tempo do ensaio */
let recT = 0, recording = [], playing = 0, base = 0;
function parar() {
  on = false; clearTimeout(vigia);
  const s = sr; sr = null; try { s?.abort(); } catch {}
  clearInterval(playing); playing = 0; awake(false); buttons();
}
function fimGravacao() {
  if (!recT) return; recT = 0;
  if (recording.length > 1) { atual().times = recording; save(); say('Tempo do ensaio salvo.'); }
  else say('Nada gravado: nenhum verso avançou.');
}
$('mic').onclick = () => {
  if (on || playing) { parar(); say('Parado.'); fimGravacao(); buttons(); } else ouvir();
};
$('rec').onclick = () => {
  if (recT) fimGravacao();
  else { p = 0; show(); recording = [[0, 0]]; recT = performance.now(); say('Gravando o tempo. Avance os versos no toque ou cantando.'); }
  buttons();
};
$('play').onclick = () => {
  const times = atual().times; if (!times) return;
  p = 0; show(); base = performance.now(); awake(true); say('Seguindo o ensaio. Toque num verso para corrigir.');
  playing = setInterval(() => {
    const t = performance.now() - base; let c = times[0];
    for (const x of times) if (x[0] <= t) c = x;
    if (c[1] !== line) { p = LN[c[1]] || 0; show(); }
    if (t > times[times.length - 1][0] + 20000) { parar(); say('Fim.'); }
  }, 80);
  buttons();
};
function buttons() {
  const live = on || !!playing;
  document.body.classList.toggle('live', live);
  document.body.classList.toggle('gravando', !!recT);
  $('mic').lastElementChild.textContent = live ? 'Parar' : 'Cantar';
  $('rec').lastElementChild.textContent = recT ? 'Terminar' : 'Gravar';
  $('play').disabled = !atual().times || !!recT;
  $('songs').disabled = !!recT;
  setTimeout(center, 60); mostra();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && (on || playing)) awake(true); });

/* Músicas */
const size = d => { st.size = Math.max(20, Math.min(110, st.size + d)); save(); document.documentElement.style.setProperty('--f', st.size + 'px'); center(); };
$('less').onclick = () => size(-4);
$('more').onclick = () => size(4);
function botao(txt, fn, cls = '') { const b = document.createElement('button'); b.textContent = txt; b.className = cls; b.onclick = fn; return b; }
function lista() {
  $('itens').textContent = '';
  for (const s of st.songs) {
    const d = document.createElement('div'); d.className = 'it';
    let certeza = false;
    const nome = botao(s.title, () => { st.cur = s.id; save(); $('lista').close(); build(); say('Pronto para cantar.'); }, s === atual() ? 'sel' : '');
    const det = [s.artist, s.composer && 'de ' + s.composer, s.version, s.tone && 'tom ' + s.tone].filter(Boolean).join(', ');
    if (det) { const m = document.createElement('small'); m.textContent = det; nome.append(m); }
    d.append(nome,
      botao('Editar', () => editar(s)),
      botao('Excluir', e => {
        if (!certeza) { certeza = true; e.target.textContent = 'Confirmar'; return; }
        st.songs = st.songs.filter(x => x !== s); if (!st.songs.length) st.songs = [inicial()];
        save(); build(); lista();
      }));
    d.style.setProperty('--c', (CORES[s.cor] || CORES[NOMES[st.songs.indexOf(s) % NOMES.length]])[0]);
    $('itens').append(d);
  }
}
$('songs').onclick = () => { lista(); $('bkmsg').textContent = ''; $('lista').showModal(); };
$('fechar').onclick = () => $('lista').close();
const CAMPOS = { name: 'title', artist: 'artist', composer: 'composer', version: 'version', tone: 'tone', txt: 'text' };
let edit = null, vindo = null, pedido = 0, cor = 'azul', vozes = '', pincel = 'o';
for (const k of NOMES) {
  const b = botao('', () => { cor = k; pintaCor(); guardaRascunho(); }); b.type = 'button'; b.dataset.cor = k;
  b.style.background = CORES[k][0]; b.setAttribute('aria-label', k); $('cores').append(b);
}
const pintaCor = () => $('cores').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cor === cor));
const versosDe = t => parse(t).secs.flat();
function listaVozes() {
  const q = $('versos'), y = $('vozes').scrollTop, { secs } = parse($('txt').value); q.textContent = ''; let n = 0;
  vozes = versosDe($('txt').value).map((x, i) => vozes[i] || 'e').join('');
  const marca = (a, z) => { vozes = [...vozes].map((v, i) => i >= a && i < z ? pincel : v).join(''); listaVozes(); };
  secs.forEach((s, i) => {
    const a = n, z = n + s.length; q.append(botao(`Marcar a estrofe ${i + 1} toda`, () => marca(a, z), 'toda'));
    for (const x of s) { const k = n++, b = botao(x, () => marca(k, k + 1), 'v'); b.dataset.v = vozes[k]; q.append(b); }
  });
  $('quem').querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.v === pincel); if (b.dataset.v === 'o') b.textContent = $('parceiro').value.trim() || 'Outra'; });
  $('vozes').scrollTop = y;
}
$('quem').querySelectorAll('button').forEach(b => { b.onclick = () => { pincel = b.dataset.v; listaVozes(); }; });
$('parceiro').oninput = listaVozes;
$('dividir').onclick = () => { if (!versosDe($('txt').value).length) { $('txt').focus(); return; } listaVozes(); $('vozes').showModal(); };
$('soeu').onclick = () => { vozes = ''; listaVozes(); };
$('vok').onclick = () => $('vozes').close();
$('vozes').onclose = () => guardaRascunho();
const cifra = () => { $('cifra').href = 'https://www.cifraclub.com.br/?q=' + encodeURIComponent(($('name').value + ' ' + $('artist').value).trim()); };
const guardaRascunho = () => {
  st.draft = { id: edit ? edit.id : '', vindo, v: Object.fromEntries(Object.entries(CAMPOS).map(([i, k]) => [k, $(i).value])) };
  Object.assign(st.draft.v, { cor, vozes, parceiro: $('parceiro').value.trim() }); save(); cifra();
};
// s: música já salva; v: valores a mostrar; novo: { text, times } vindos da busca
function editar(s, v, novo = null) {
  edit = s; vindo = novo; pedido++; v = v || s || {};
  for (const i in CAMPOS) $(i).value = v[CAMPOS[i]] || '';
  cor = CORES[v.cor] ? v.cor : NOMES[st.songs.length % NOMES.length]; pintaCor();
  vozes = v.vozes || ''; $('parceiro').value = v.parceiro || '';
  $('emsg').textContent = ''; cifra(); $('editor').showModal();
}
$('nova').onclick = () => editar(null);
for (const i in CAMPOS) $(i).oninput = guardaRascunho;
const semRascunho = () => { pedido++; delete st.draft; save(); };
$('editor').oncancel = semRascunho;
$('cancel').onclick = () => { semRascunho(); $('editor').close(); };
$('ok').onclick = () => {
  const text = $('txt').value, x = parse(text);
  if (!x.secs.length) { $('txt').focus(); return; }
  if (!edit) { edit = { id: novoId(), times: null }; st.songs.push(edit); }
  if (edit.text !== text) edit.times = vindo && vindo.text === text ? vindo.times : null;
  for (const i in CAMPOS) edit[CAMPOS[i]] = i === 'txt' ? text : $(i).value.trim();
  edit.cor = cor; edit.parceiro = $('parceiro').value.trim(); edit.vozes = vozes.length === x.secs.flat().length ? vozes : '';
  edit.title = edit.title || x.title || 'Sem nome'; st.cur = edit.id;
  semRascunho(); for (const d of ['editor', 'busca', 'lista']) if ($(d).open) $(d).close();
  build();
  say(!salvou ? 'Este navegador não deixou salvar. A letra some ao fechar.' : edit.times ? 'Pronto. Toque em Cantar, ou em Tempo junto com a gravação original.' : 'Letra salva. Toque em Cantar.');
};

/* Busca de letras: LRCLIB (letra e tempo) e MusicBrainz (compositor). Gratuitos, sem chave. */
const BUSCA = true;
$('buscar').hidden = !BUSCA;
if (BUSCA) $('nova').classList.remove('ok'); else $('nova').classList.add('ok');
const relogio = s => Math.floor(s / 60) + ':' + String(Math.round(s) % 60).padStart(2, '0');
async function pega(url) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
  try { const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); }
  finally { clearTimeout(t); }
}
// Junta a letra com o tempo de cada verso, quando existe.
function comTempo(r) {
  const s = [];
  for (const x of (r.syncedLyrics || '').split('\n')) {
    const m = x.match(/^\s*\[(\d+):(\d+(?:\.\d+)?)\](.*)$/);
    if (m && m[3].trim()) s.push([Math.round((+m[1] * 60 + +m[2]) * 1000), m[3].trim()]);
  }
  let text = (r.plainLyrics || '').trim();
  const chave = l => l.map(x => toWords(x).join(' ')).join('|'), linhas = t => parse(t).secs.flat();
  if (s.length < 2) return { text, times: null };
  const versos = s.map(x => x[1]);
  if (!text || chave(linhas(text)) !== chave(versos)) text = versos.join('\n');
  if (chave(linhas(text)) !== chave(versos)) return { text, times: null };
  return { text, times: [[0, 0], ...s.slice(1).map((x, i) => [x[0], i + 1])] };
}
async function compositor(titulo, cantor) {
  const c = x => x.replace(/\(.*?\)/g, ' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w ]/g, ' ').trim(), MB = 'https://musicbrainz.org/ws/2/recording';
  const e = x => c(x).split(/\s+/).map(w => '"' + w + '"').join(' AND ');
  const pede = async u => { try { return await pega(u); } catch { await new Promise(r => setTimeout(r, 2500)); return pega(u); } }; // costuma estar ocupado
  if (!c(titulo) || !c(cantor)) return '';
  const j = await pede(MB + '?fmt=json&limit=5&query=' + encodeURIComponent(`recording:(${e(titulo)}) AND artist:(${e(cantor)})`));
  const igual = (j.recordings || []).filter(x => toWords(c(x.title)).join(' ') === toWords(c(titulo)).join(' ')).slice(0, 2);
  for (const x of igual) {
    await new Promise(r => setTimeout(r, 1200)); // limite: 1 pedido por segundo
    const q = await pede(MB + '/' + x.id + '?fmt=json&inc=work-rels+work-level-rels+artist-rels');
    const n = (q.relations || []).flatMap(y => y.work?.relations || []).filter(y => ['composer', 'writer', 'lyricist'].includes(y.type)).map(y => y.artist?.name).filter(Boolean);
    if (n.length) return [...new Set(n)].join(', ');
  }
  return '';
}
async function escolher(r) {
  const n = comTempo(r);
  editar(null, { title: r.trackName, artist: r.artistName, version: r.albumName, text: n.text }, n);
  guardaRascunho();
  const meu = pedido, tempo = n.times ? 'O tempo dos versos veio junto. ' : '';
  $('emsg').textContent = tempo + 'Procurando o compositor.';
  let nome = ''; try { nome = await compositor(r.trackName, r.artistName); } catch {}
  if (meu !== pedido) return;
  if (nome && !$('composer').value) { $('composer').value = nome; guardaRascunho(); }
  $('emsg').textContent = tempo + (nome ? 'Confira o compositor e preencha o tom.' : 'Compositor não encontrado. Preencha à mão, junto com o tom.');
}
let vez = 0;
$('buscar').onclick = () => { $('busca').showModal(); $('q').focus(); };
$('bfechar').onclick = () => $('busca').close();
$('bform').onsubmit = async e => {
  e.preventDefault(); const q = $('q').value.trim(), eu = ++vez; if (!q) return;
  $('res').textContent = ''; $('bmsg').textContent = 'Buscando.';
  try {
    const j = await pega('https://lrclib.net/api/search?q=' + encodeURIComponent(q)); if (eu !== vez) return;
    const visto = new Set(), l = j.filter(r => (r.plainLyrics || r.syncedLyrics) && !r.instrumental).filter(r => {
      const k = [toWords(r.trackName || '').join(' '), toWords(r.artistName || '').join(' '), Math.round(r.duration)].join('|');
      return visto.has(k) ? false : visto.add(k);
    });
    $('bmsg').textContent = l.length ? 'Escolha a versão. A duração ajuda a achar a certa.' : 'Nada encontrado. Tente só o nome da música, ou use Colar letra.';
    for (const r of l) {
      const b = botao(r.trackName || 'Sem nome', () => escolher(r), 'r1'), s = document.createElement('small');
      s.textContent = [r.artistName, r.albumName !== r.artistName && r.albumName !== r.trackName ? r.albumName : '', r.duration ? relogio(r.duration) : ''].filter(Boolean).join(', ');
      if (r.syncedLyrics) { const i = document.createElement('i'); i.textContent = ' com tempo'; s.append(i); }
      b.append(s); $('res').append(b);
    }
  } catch (x) {
    if (eu !== vez) return;
    $('bmsg').textContent = x.message === '429' ? 'Muitas buscas seguidas. Espere um minuto.' : navigator.onLine ? 'A fonte de letras não respondeu. Tente de novo.' : 'Sem internet. As músicas salvas continuam funcionando.';
  }
};
$('copiar').onclick = async () => {
  const t = JSON.stringify(st.songs);
  try { await navigator.clipboard.writeText(t); $('bkmsg').textContent = 'Copiado.'; }
  catch { $('bk').value = t; $('bk').select(); $('bkmsg').textContent = 'Copie o texto do campo acima.'; }
};
$('restaurar').onclick = () => {
  try {
    const d = JSON.parse($('bk').value); if (!Array.isArray(d) || !d.length) throw 0;
    const novas = d.filter(s => s && typeof s.text === 'string').map(limpa); if (!novas.length) throw 0;
    for (const s of novas) { const i = st.songs.findIndex(x => x.id === s.id); if (i < 0) st.songs.push(s); else st.songs[i] = s; }
    save(); build(); lista(); $('bk').value = ''; $('bkmsg').textContent = `${novas.length} música(s) restaurada(s).`;
  } catch { $('bkmsg').textContent = 'Esse texto não é uma cópia de músicas válida.'; }
};

/* Instalar: passo a passo no iPhone, botão no Android; aparece sozinho só na primeira visita */
const ANDROID = /Android/.test(navigator.userAgent);
let convite = null;
const ICONE = {
  mais: '<circle class="f" cx="5" cy="12" r="2"/><circle class="f" cx="12" cy="12" r="2"/><circle class="f" cx="19" cy="12" r="2"/>',
  sobe: '<path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/>', soma: '<rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
  ok: '<path d="M5 13l4 4L19 7"/>', tres: '<circle class="f" cx="12" cy="5" r="2"/><circle class="f" cx="12" cy="12" r="2"/><circle class="f" cx="12" cy="19" r="2"/>'
};
function passos(l) { $('passos').innerHTML = l.map(([i, t]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONE[i]}</svg><span>${t}</span></li>`).join(''); }
function instalar() {
  const dentro = IOS && /FBAN|FBAV|Instagram|WhatsApp/.test(navigator.userAgent);
  $('ibaixar').hidden = !ANDROID;
  $('imsg').textContent = dentro ? 'Primeiro abra este link no Safari. Depois siga os passos.' : IOS ? 'São três toques e ele vira um aplicativo.' : 'Ele abre direto da tela inicial, como um aplicativo.';
  passos(IOS ? [['sobe', 'Toque em <b>Compartilhar</b>. Se não achar, toque antes nos três pontinhos.'], ['soma', 'Role e toque em <b>Adicionar à Tela de Início</b>.'], ['ok', 'Toque em <b>Adicionar</b>, no alto da tela.']] : []);
  if ($('lista').open) $('lista').close();
  $('instala').showModal();
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); convite = e; passos([]); });
addEventListener('appinstalled', () => { convite = null; $('baixar').hidden = true; if ($('instala').open) $('instala').close(); say('Aplicativo instalado.'); });
$('ibaixar').onclick = async () => {
  if (!convite) { passos([['tres', 'Toque nos <b>três pontinhos</b> do navegador.'], ['soma', 'Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.'], ['ok', 'Confirme em <b>Instalar</b>.']]); return; }
  const c = convite; convite = null; c.prompt();
  const r = await c.userChoice; if (r.outcome === 'accepted') $('instala').close();
};
$('idepois').onclick = () => $('instala').close();
$('baixar').onclick = instalar;
if ((IOS || ANDROID) && !APP) {
  $('baixar').hidden = false;
  let visto = '1'; try { visto = localStorage.getItem('instala-visto'); } catch {}
  if (!visto) setTimeout(() => {
    if (document.querySelector('dialog[open]')) return;
    try { localStorage.setItem('instala-visto', '1'); } catch {}
    instalar();
  }, 2000);
}

/* Desenvolvedor */
['devb', 'dev'].forEach(i => {
  const r = document.querySelector('#abre .rosto')?.cloneNode(true); if (!r) return;
  r.querySelector('mask').id = 'boca-' + i; r.querySelector('[mask]').setAttribute('mask', `url(#boca-${i})`); $(i).prepend(r);
});
$('devb').onclick = () => $('dev').showModal();
$('devx').onclick = () => $('dev').close();

build();
say(SR ? 'Toque em Cantar, ou em qualquer verso.' : semVoz());
if (Array.isArray(st.draft)) st.draft = { id: st.draft[0], v: { title: st.draft[1], text: st.draft[2] } };
if (st.draft && st.draft.v) editar(st.songs.find(s => s.id === st.draft.id) || null, st.draft.v, st.draft.vindo || null);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
