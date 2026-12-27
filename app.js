'use strict';
/* TETAPAN: boleh diubah oleh guru */
const MASA_TAHAN = 1000;    // berapa lama jari perlu ditahan (ms)
const MASA_MAKLUM = 1700;   // berapa lama jawapan betul/salah dipaparkan (ms)
const MP = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const XLSX_URL = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';

const $ = id => document.getElementById(id);
const el = (tag, kelas, teks) => { const e = document.createElement(tag); if (kelas) e.className = kelas; if (teks != null) e.textContent = teks; return e; };
const acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rawak = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const baca = (k, asal) => { try { return JSON.parse(localStorage.getItem('jb_' + k)) ?? asal; } catch { return asal; } };
const simpan = (k, v) => { try { localStorage.setItem('jb_' + k, JSON.stringify(v)); return true; } catch { return false; } };

/* ---------- Bahasa ---------- */
let bhs = baca('bahasa', 'ms');
if (!TEKS[bhs]) bhs = 'ms';
const t = k => TEKS[bhs][k] ?? TEKS.ms[k] ?? k;
/* Nilai soalan: teks biasa, senarai bahasa, atau { k: kunci antara muka } */
const nilai = v => typeof v === 'string' ? v
  : Array.isArray(v) ? (v[(v.length > 6 ? KOSA_BAHASA : URUTAN_BAHASA).indexOf(bhs)] ?? v[0]) : t(v.k);

function guna() {
  const b = SENARAI_BAHASA.find(x => x.kod === bhs);
  document.documentElement.lang = b.html;
  document.documentElement.dir = b.rtl ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  $('notaDraf').hidden = !b.draf;
  $('keluar').setAttribute('aria-label', t('batal'));
  lukisBunyi(); lukisTopik(); lukisSenarai();
  if (!$('s-tamat').hidden) lukisTamat();
}
SENARAI_BAHASA.forEach(b => { const o = el('option', '', b.nama); o.value = b.kod; $('bahasa').append(o); });
$('bahasa').value = bhs;
$('bahasa').onchange = e => { bhs = e.target.value; simpan('bahasa', bhs); $('mesejFail').textContent = $('mesejBorang').textContent = ''; guna(); };

/* ---------- Bunyi ---------- */
let bunyi = baca('bunyi', true), muzik = baca('muzik', true);
function lukisBunyi() {
  const papar = (id, ikon, label, on) => { $(id).textContent = ikon; $(id).setAttribute('aria-label', t(label)); $(id).title = t(label); $(id).setAttribute('aria-pressed', on); };
  papar('btnBunyi', bunyi ? '🔊' : '🔇', 'bunyi', bunyi);
  papar('btnMuzik', '🎵', 'muzik', muzik);
  papar('senyap', bunyi || muzik ? '🔊' : '🔇', 'bunyi', bunyi || muzik);
  Audio2.tetap(bunyi, muzik);
}
function tukarBunyi(b, m) { bunyi = b; muzik = m; simpan('bunyi', b); simpan('muzik', m); lukisBunyi(); }
$('btnBunyi').onclick = () => tukarBunyi(!bunyi, muzik);
$('btnMuzik').onclick = () => tukarBunyi(bunyi, !muzik);
$('senyap').onclick = () => { const on = !(bunyi || muzik); tukarBunyi(on, on); };
addEventListener('click', e => { if (e.target.closest('button:not(.jwp), .btn')) Audio2.kesan('klik'); });

/* ---------- Navigasi ---------- */
let mod = 1, bil = baca('bil', 5) === 10 ? 10 : 5;
function tunjuk(nama) {
  ['menu', 'topik', 'bina', 'main', 'tamat'].forEach(s => { $('s-' + s).hidden = s !== nama; });
  $('bar').hidden = nama === 'main';
  Audio2.lagu(nama === 'main' ? 'main' : 'menu');
  $('btnKembali').hidden = nama === 'menu';
  scrollTo(0, 0);
}
$('btnKembali').onclick = $('keMenu').onclick = () => tunjuk('menu');
$('m1').onclick = () => { mod = 1; tunjuk('topik'); };
$('m2').onclick = () => { mod = 2; tunjuk('topik'); };
$('mBina').onclick = () => tunjuk('bina');
$('mCara').onclick = () => $('cara').showModal();

/* ---------- Topik dan soalan ---------- */
const TOPIK = [['matematik', '🔢', 'Matematik'], ['sains', '🔬', 'Sains'], ['geografi', '🗺️', 'Geografi'], ['sejarah', '🏛️', 'Sejarah'],
  ['inggeris', '🔤', 'Inggeris'], ['kosa', '🖼️', 'Kosa'], ['jawi', '✍️', 'Jawi'], ['cikgu', '🧑‍🏫', 'Cikgu']];
let kuiz = baca('kuiz', []);
if (!Array.isArray(kuiz)) kuiz = [];

function lukisTopik() {
  document.querySelectorAll('[data-bil]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.bil === bil));
  $('senaraiTopik').replaceChildren(...TOPIK.map(([id, ikon, kunci]) => {
    const b = el('button', 'topik'), d = el('span');
    d.append(el('b', '', t('t' + kunci)), el('small', '', t('d' + kunci) + (id === 'cikgu' ? ` (${kuiz.length})` : '')));
    b.append(el('i', '', ikon), d);
    b.onclick = () => id === 'cikgu' && !kuiz.length ? tunjuk('bina') : mula(id);
    return b;
  }));
}
document.querySelectorAll('[data-bil]').forEach(b => { b.onclick = () => { bil = +b.dataset.bil; simpan('bil', bil); lukisTopik(); }; });

function soalanKira() {
  const op = ['+', '−', '×'][rawak(0, 2)];
  let a = op === '×' ? rawak(2, 12) : rawak(5, 50), b = op === '×' ? rawak(2, 9) : rawak(2, 40);
  if (op === '−' && b > a) [a, b] = [b, a];
  const h = op === '+' ? a + b : op === '−' ? a - b : a * b, set = new Set([h]);
  while (set.size < 4) { const x = h + rawak(-6, 6); if (x >= 0) set.add(x); }
  return { s: { k: 'qKira' }, besar: `${a} ${op} ${b}`, j: [...set].map(String) };
}
function binaSoalan(id) {
  let bank;
  if (id === 'matematik') {
    const m = new Map();
    while (m.size < bil) { const q = soalanKira(); m.set(q.besar, q); }
    bank = [...m.values()];
  } else if (id === 'kosa' || id === 'jawi') {
    bank = KOSA_KATA.map(k => {
      const j = [k, ...acak(KOSA_KATA.filter(x => x !== k)).slice(0, 3)];
      return id === 'kosa' ? { s: { k: 'qGambar' }, besar: k[0], j: j.map(x => x.slice(1)) }
        : { s: { k: 'qJawi' }, besar: k[1], j: j.map(x => x[2]) };
    });
  } else bank = id === 'cikgu' ? kuiz : BANK[id];
  return acak(bank).slice(0, bil);
}

/* ---------- Bina kuiz ---------- */
function semakSoalan(s, j) {
  s = String(s ?? '').trim(); j = j.map(x => String(x ?? '').trim());
  if (!s || j.some(x => !x)) return 'isiSemua';
  if (new Set(j.map(x => x.toLowerCase())).size < 4) return 'jawapanSama';
  return { s, j };
}
const simpanKuiz = () => { const ok = simpan('kuiz', kuiz); lukisSenarai(); lukisTopik(); return ok; };
function lukisSenarai() {
  $('bilSenarai').textContent = kuiz.length;
  $('kosong').hidden = kuiz.length > 0;
  $('mainKuiz').hidden = $('padamSemua').hidden = !kuiz.length;
  $('senarai').replaceChildren(...kuiz.map((q, i) => {
    const li = el('li'), s = el('bdi', '', q.s), j = el('div', '', '✓ '), p = el('button', 'pautan', t('padam'));
    j.append(el('bdi', '', q.j[0]));
    p.onclick = () => { kuiz.splice(i, 1); simpanKuiz(); };
    li.append(s, j, p); return li;
  }));
}
$('borang').onsubmit = e => {
  e.preventDefault();
  const f = e.target, h = semakSoalan(f.s.value, [f.b.value, f.x1.value, f.x2.value, f.x3.value]);
  if (typeof h === 'string') { $('mesejBorang').textContent = t(h); return; }
  kuiz.push(h); f.reset(); f.s.focus();
  $('mesejBorang').textContent = simpanKuiz() ? '✓' : t('simpanGagal');
};
$('padamSemua').onclick = () => { if (confirm(t('sahPadam'))) { kuiz = []; simpanKuiz(); } };
$('k1').onclick = () => { mod = 1; mula('cikgu'); };
$('k2').onclick = () => { mod = 2; mula('cikgu'); };

let janjiXlsx;
const muatXlsx = () => janjiXlsx ??= new Promise((ok, gagal) => {
  const s = el('script'); s.src = XLSX_URL; s.onload = () => ok(window.XLSX);
  s.onerror = () => { janjiXlsx = null; gagal(new Error('xlsx')); }; document.head.append(s);
});
const LAJUR = [['soalan', 'question', 'pertanyaan'], ['betul', 'correct', 'benar'], ['salah1', 'wrong1'], ['salah2', 'wrong2'], ['salah3', 'wrong3']];
$('fail').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  $('mesejFail').textContent = '…';
  try {
    const X = await muatXlsx();
    /* CSV dibaca sebagai UTF-8 supaya Jawi, Mandarin dan Tamil tidak rosak */
    const wb = /\.csv$/i.test(f.name) ? X.read(await f.text(), { type: 'string', raw: true }) : X.read(await f.arrayBuffer());
    const baris = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: '', blankrows: false });
    const kepala = (baris.shift() || []).map(x => String(x).replace(/^\uFEFF/, '').toLowerCase().replace(/[\s_]/g, ''));
    const idx = LAJUR.map(n => kepala.findIndex(k => n.includes(k)));
    if (idx.includes(-1)) throw new Error('lajur');
    const semua = baris.map(r => semakSoalan(r[idx[0]], idx.slice(1).map(i => r[i])));
    const sah = semua.filter(x => typeof x !== 'string');
    kuiz.push(...sah);
    const ok = simpanKuiz(), langkau = semua.length - sah.length;
    $('mesejFail').textContent = `${t('importOk')} ${sah.length}` + (langkau ? ` · ${t('importLangkau')} ${langkau}` : '') + (ok ? '' : ` · ${t('simpanGagal')}`);
  } catch (err) { console.warn(err); $('mesejFail').textContent = t('importGagal'); }
  e.target.value = '';
};
$('templat').onclick = async () => {
  try {
    const X = await muatXlsx(), wb = X.utils.book_new();
    const ws = X.utils.aoa_to_sheet([['soalan', 'betul', 'salah1', 'salah2', 'salah3'], ['Apakah ibu negeri Perak?', 'Ipoh', 'Kangar', 'Seremban', 'Kuantan']]);
    ws['!cols'] = [{ wch: 45 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }];
    X.utils.book_append_sheet(wb, ws, 'Soalan'); X.writeFile(wb, 'templat-jari-bijak.xlsx');
  } catch { $('mesejFail').textContent = t('importGagal'); }
};

/* ---------- Permainan ---------- */
const WARNA = ['#3b9ae0', '#f08a98'];
let main = null, sesi = 0, topikAkhir;

async function mula(id) {
  topikAkhir = id;
  const no = ++sesi, soalan = binaSoalan(id);
  main = { soalan, sisi: Array.from({ length: mod }, (_, p) => ({ p, i: 0, betul: 0, salah: [], kunci: true, isi: 0, pilih: -1, luput: 0 })) };
  $('arena').className = mod === 2 ? 'dua' : 'satu';
  $('arena').replaceChildren(...main.sisi.map(s => { s.el = el('div', 'sisi'); s.el.style.setProperty('--warna', WARNA[s.p]); return s.el; }));
  tunjuk('main');
  $('lapisan').hidden = false; $('kadKamera').hidden = false; $('kiraan').hidden = true; $('putar').hidden = false; $('cubaLagi').hidden = true;
  $('tKamera').textContent = t('muatkan'); $('nKamera').textContent = t('muatkanNota');
  try { await hidupKamera(no); if (no === sesi) kira(no); }
  catch (err) {
    if (no !== sesi) return;
    console.warn('Kamera:', err); matiKamera();
    $('putar').hidden = true; $('tKamera').textContent = t('kameraGagal'); $('nKamera').textContent = t(sebabKamera(err)); $('cubaLagi').hidden = false;
  }
}
/* Terangkan masalah sebenar supaya guru tahu apa yang perlu dibuat */
const sebabKamera = e => !window.isSecureContext || !navigator.mediaDevices ? 'kPelayar'
  : ({ NotAllowedError: 'kDitolak', NotFoundError: 'kTiada', NotReadableError: 'kSibuk', AbortError: 'kSibuk' })[e?.name] ?? 'kameraNota';
$('cubaLagi').onclick = () => mula(topikAkhir);
$('tanpaKamera').onclick = () => { matiKamera(); kira(++sesi); };
$('batal').onclick = $('keluar').onclick = () => { sesi++; matiKamera(); main = null; tunjuk('topik'); };
$('lagi').onclick = () => mula(topikAkhir);

const tunggu = ms => new Promise(r => setTimeout(r, ms));
async function kira(no) {
  $('kadKamera').hidden = true; $('kiraan').hidden = false;
  for (let n = 3; n; n--) { $('noKiraan').textContent = n; Audio2.kesan('kira'); await tunggu(800); if (no !== sesi) return; }
  $('lapisan').hidden = true; Audio2.kesan('mula');
  main.sisi.forEach(papar);
}

function papar(s) {
  const q = main.soalan[s.i], n = main.soalan.length;
  const soal = el('div', 'soal'), info = el('div', 'info');
  info.dir = document.documentElement.dir;
  info.append(el('span', '', (mod === 2 ? `${t('pemain')} ${s.p + 1} · ` : '') + `${t('markah')}: ${markah(s)}`),
    el('span', '', `${t('soalan')} ${Math.min(s.i + 1, n)}/${n}`));
  soal.append(info);
  s.butang = []; s.pilih = -1; s.isi = 0;
  if (!q) { s.el.replaceChildren(soal, el('div', 'siap', t('tunggu'))); return; }
  const teks = el('div', 'teks', nilai(q.s)); teks.dir = 'auto'; soal.append(teks);
  if (q.besar) { const b = el('div', 'besar', q.besar); b.dir = 'ltr'; soal.append(b); }
  s.butang = acak([0, 1, 2, 3]).map(a => {
    const b = el('button', 'jwp'), sp = el('span', '', nilai(q.j[a]));
    sp.dir = 'auto'; b.append(sp); b.jawapan = a; b.onclick = () => jawab(s, b); return b;
  });
  s.el.replaceChildren(soal, ...s.butang);
  s.kunci = false; s.sekat = null; s.sedia = performance.now() + 500;
}
const markah = s => Math.round(s.betul / main.soalan.length * 100);

async function jawab(s, b) {
  if (s.kunci) return;
  const no = sesi, betul = b.jawapan === 0;
  s.kunci = true;
  s.butang.forEach(x => { x.disabled = true; x.style.setProperty('--isi', 0); if (x.jawapan === 0) x.classList.add('betul'); });
  if (betul) { s.betul++; Audio2.kesan('betul'); } else { b.classList.add('salah'); s.salah.push(main.soalan[s.i]); Audio2.kesan('salah'); }
  await tunggu(MASA_MAKLUM);
  if (no !== sesi) return;
  s.i++;
  if (main.sisi.every(x => x.i >= main.soalan.length)) { sesi++; matiKamera(); lukisTamat(); tunjuk('tamat'); konfeti(); Audio2.kesan('tamat'); }
  else papar(s);
}

function lukisTamat() {
  const [a, b] = main.sisi;
  $('tajukTamat').textContent = !b ? t('tamat') : a.betul === b.betul ? t('seri') : `${t('pemain')} ${a.betul > b.betul ? 1 : 2} ${t('menang')}`;
  $('markahAkhir').replaceChildren(...main.sisi.map(s => {
    const d = el('div', '', b ? `${t('pemain')} ${s.p + 1}` : t('markah')); d.style.setProperty('--warna', WARNA[s.p]);
    d.append(el('strong', '', markah(s))); return d;
  }));
  const salah = main.soalan.filter(q => main.sisi.some(s => s.salah.includes(q)));
  $('semakan').replaceChildren(...(salah.length ? salah.map(q => {
    const p = el('p'), s = el('bdi', '', nilai(q.s));
    p.append(s); if (q.besar) p.append(' ', el('bdi', '', q.besar));
    p.append(' — ', Object.assign(el('b'), { textContent: nilai(q.j[0]) })); return p;
  }) : [el('p', '', t('semuaBetul'))]));
}

/* ---------- Kamera dan pengesanan jari ---------- */
let pengesan, strim = null;
const video = $('video');
/* Dimuat sekali sahaja; jika gagal, percubaan seterusnya akan memuat semula */
const muatPengesan = () => pengesan ??= (async () => {
  const { FilesetResolver, HandLandmarker } = await import(MP + '/vision_bundle.mjs');
  const fail = await FilesetResolver.forVisionTasks(MP + '/wasm');
  const cipta = delegate => HandLandmarker.createFromOptions(fail, { baseOptions: { modelAssetPath: MODEL, delegate }, runningMode: 'VIDEO', numHands: 4 });
  return cipta('GPU').catch(() => cipta('CPU'));
})().catch(e => { pengesan = null; throw e; });

async function hidupKamera(no) {
  matiKamera();
  if (!navigator.mediaDevices) throw new Error('Perlukan HTTPS atau localhost');
  const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 30 } }, audio: false });
  if (no !== sesi) { s.getTracks().forEach(x => x.stop()); return; }
  /* Fokus automatik berterusan supaya imej tajam, jika kamera menyokongnya */
  const trek = s.getVideoTracks()[0];
  if (trek.getCapabilities?.().focusMode?.includes('continuous')) trek.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {});
  strim = s; video.srcObject = s; await video.play();
  const p = await muatPengesan();
  if (no !== sesi || strim !== s) return;
  let masaVideo = -1, lalu = performance.now();
  const gelung = () => {
    if (strim !== s) return;
    requestAnimationFrame(gelung);
    if (video.currentTime === masaVideo || video.readyState < 2) return;
    masaVideo = video.currentTime;
    const kini = performance.now(), dt = Math.min(kini - lalu, 200); lalu = kini;
    const titik = p.detectForVideo(video, kini).landmarks.map(l => keSkrin(l[8]));
    lukisTitik(titik); main?.sisi.forEach(x => tahan(x, titik, dt, kini));
  };
  gelung();
}
function matiKamera() {
  strim?.getTracks().forEach(x => x.stop());
  strim = null; video.srcObject = null; $('penunjuk').replaceChildren();
}
/* Titik 8 = hujung jari telunjuk. Ambil kira object-fit: cover dan imej cermin. */
function keSkrin(l) {
  const w = video.clientWidth, h = video.clientHeight, k = Math.max(w / video.videoWidth, h / video.videoHeight);
  return { x: w - ((l.x - .5) * video.videoWidth * k + w / 2), y: (l.y - .5) * video.videoHeight * k + h / 2 };
}
function lukisTitik(titik) {
  const p = $('penunjuk');
  while (p.children.length < titik.length) p.append(el('i'));
  while (p.children.length > titik.length) p.lastChild.remove();
  titik.forEach((q, i) => { p.children[i].style.transform = `translate(${q.x}px,${q.y}px)`; });
}
function tahan(s, titik, dt, kini) {
  if (s.kunci || kini < s.sedia) return;
  const kena = s.butang.map(b => { const r = b.getBoundingClientRect(); return titik.some(q => q.x >= r.left && q.x <= r.right && q.y >= r.top && q.y <= r.bottom); });
  /* Jari yang masih berada dalam kotak dari soalan lepas mesti keluar dahulu */
  s.sekat ??= [...kena];
  kena.forEach((k, i) => { if (!k) s.sekat[i] = false; else if (s.sekat[i]) kena[i] = false; });
  if (s.pilih >= 0 && kena[s.pilih]) { s.isi += dt; s.luput = 0; }
  else if (s.pilih >= 0 && !kena.includes(true) && (s.luput += dt) < 250) return; // jari hilang seketika
  else { s.pilih = kena.indexOf(true); s.isi = s.luput = 0; if (s.pilih >= 0) Audio2.kesan('sentuh'); }
  s.butang.forEach((b, i) => b.style.setProperty('--isi', i === s.pilih ? Math.min(s.isi / MASA_TAHAN, 1) : 0));
  if (s.pilih >= 0 && s.isi >= MASA_TAHAN) jawab(s, s.butang[s.pilih]);
}

guna();
tunjuk('menu');
