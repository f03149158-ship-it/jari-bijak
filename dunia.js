'use strict';
/* LATAR DUNIA VOXEL: bukit, pokok, sekolah, awan dan murid daripada blok isometrik.
   Dilukis dengan kod sahaja, tanpa gambar. Berhenti apabila kamera digunakan. */
(() => {
  const kanvas = document.getElementById('dunia'), c = kanvas.getContext('2d');
  const tanah = document.createElement('canvas'), g = tanah.getContext('2d');
  const diam = matchMedia('(prefers-reduced-motion: reduce)');
  let W, H, w, lebarBlok, murid = [], awan = [], lalu = 0;

  const gelapkan = (hex, k) => '#' + [1, 3, 5].map(i => Math.min(255, parseInt(hex.slice(i, i + 2), 16) * k | 0).toString(16).padStart(2, '0')).join('');
  /* Satu blok: (x, y) ialah penjuru bawah hadapan, s separuh lebar, t tinggi */
  function blok(k, x, y, s, t, warna) {
    const muka = (f, ...p) => { k.fillStyle = k.strokeStyle = f; k.lineWidth = .6; k.beginPath(); p.forEach(([a, b], i) => i ? k.lineTo(a, b) : k.moveTo(a, b)); k.closePath(); k.fill(); k.stroke(); };
    const h = s / 2;
    muka(gelapkan(warna, .86), [x, y], [x - s, y - h], [x - s, y - h - t], [x, y - t]);
    muka(gelapkan(warna, .7), [x, y], [x + s, y - h], [x + s, y - h - t], [x, y - t]);
    muka(gelapkan(warna, 1.06), [x, y - t], [x - s, y - h - t], [x, y - s - t], [x + s, y - h - t]);
  }
  /* Nombor rawak tetap supaya dunia tidak berubah apabila saiz skrin ditukar */
  const rawak = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };

  function pokok(x, y) {
    const s = w * .32; blok(g, x, y, s, w * 1.1, '#a9714a');
    const d = rawak(x, y) > .6 ? '#ff9fc0' : '#4fc36a';
    blok(g, x, y - w * .8, w * .95, w * .9, d); blok(g, x, y - w * 1.7, w * .6, w * .7, gelapkan(d, 1.1));
  }
  function sekolah(x, y) {
    blok(g, x, y, w * 2.2, w * 1.9, '#fff1c9');
    blok(g, x, y - w * 1.9, w * 2.5, w * .4, '#ff7d6b'); blok(g, x, y - w * 2.5, w * 1.7, w * .4, '#ff8f7d'); blok(g, x, y - w * 3.05, w * .9, w * .4, '#ffa292');
    /* pintu dan tingkap pada muka kiri dan kanan */
    const p = (kx, a, b, t0, t1, f) => { g.fillStyle = f; g.beginPath(); [[a, t0], [b, t0], [b, t1], [a, t1]].forEach(([u, t], i) => { const X = x + kx * u * w, Y = y - u * w / 2 - t * w; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.fill(); };
    p(-1, .8, 1.4, 0, 1.1, '#a9714a'); p(-1, .2, .6, .7, 1.2, '#6fc6f5'); p(-1, 1.6, 2, .7, 1.2, '#6fc6f5');
    p(1, .3, .8, .7, 1.2, '#5bb0de'); p(1, 1.3, 1.8, .7, 1.2, '#5bb0de');
  }

  function bina() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; w = lebarBlok = Math.max(20, Math.min(38, W / 34));
    for (const k of [kanvas, tanah]) { k.width = W * d; k.height = H * d; k.getContext('2d').setTransform(d, 0, 0, d, 0, 0); }
    const asas = H * .66, U = Math.ceil(W / 2 / w) + 2, V = Math.ceil((H - asas) / (w / 2)) + 8;
    murid = [];
    const objek = [];
    for (let v = 0; v < V; v++) for (let u = -U; u <= U; u++) {
      if ((u + v) & 1) continue;
      const tepi = Math.abs(u) / U, r = rawak(u, v);
      let t = Math.round(Math.max(0, tepi * 3.6 - v * .28 + Math.sin(u * .7) * .7 + 1));
      const air = v > 5 && Math.abs(u + Math.sin(v * .8) * 1.5 - 2) < 2.2;
      if (air) t = 0;
      const x = W / 2 + u * w, y = asas + v * w / 2 + w, atas = y - t * w * .8;
      blok(g, x, y + w * 3, w, w * 3 + t * w * .8 - w * .35, '#c98d5f');
      blok(g, x, atas + w * .35, w, w * .35, air ? '#63c5f2' : r > .5 ? '#8fdc6b' : '#83d162');
      if (air) continue;
      const luar = Math.abs(x - W / 2) > Math.min(W * .36, 420) || y > H * .93;
      if (r > .95 && luar) pokok(x, atas - w / 2);
      else if (r < .1) blok(g, x, atas - w * .4, w * .16, w * .3, ['#ffd84d', '#ff8fb1', '#ffffff', '#c79bff'][r * 40 | 0]);
      if (v === 3 && u === -(U - 5 | 1) && W > 900) objek.push([x, atas]);
    }
    objek.forEach(([x, y]) => sekolah(x, y));
    const n = W > 900 ? 6 : 4;
    for (let i = 0; i < n; i++) murid.push({ x: W * (i + .5) / n + (i % 2 ? 14 : -14), y: H - w * (.35 + (i % 3) * .3), i });
    awan = Array.from({ length: W > 700 ? 6 : 4 }, (_, i) => ({ x: rawak(i, 3) * W, y: H * (.09 + rawak(i, 9) * .4), s: w * (.55 + rawak(i, 5) * .45), l: 5 + rawak(i, 7) * 8 }));
  }

  const BAJU = ['#ff7d6b', '#4fa8ee', '#ffd04a', '#a987f0', '#46c78a', '#ff8fbd'], KULIT = ['#f3c79d', '#c98f63', '#f7d8b5', '#a56f48'];
  function lukisMurid(m, ms) {
    const w = lebarBlok * 1.4, s = w * .42, y = m.y - Math.max(0, Math.sin(ms / 260 + m.i * 1.4)) * w * .4, x = m.x, kulit = KULIT[m.i % 4], tudung = m.i % 3 === 1, kain = m.i % 2 ? '#8fd0ff' : '#ffb3d1';
    c.fillStyle = 'rgba(18,50,79,.18)'; c.beginPath(); c.ellipse(x, m.y - s * .4, s * 1.1, s * .5, 0, 0, 7); c.fill();
    blok(c, x, y, s * .8, w * .4, '#35597a');
    blok(c, x + s * 1.5, y - w * .85, s * .3, w * 1.15, kulit);              // tangan diangkat
    blok(c, x, y - w * .4, s, w * .6, BAJU[m.i % 6]);
    blok(c, x - s * .95, y - w * .35, s * .28, w * .5, kulit);
    blok(c, x, y - w, s * 1.15, w * .8, tudung ? kain : kulit);
    blok(c, x, y - w * 1.72, s * 1.2, w * .2, tudung ? kain : '#3b2a24');
    const petak = (u, t, a, b, f) => { c.fillStyle = f; c.beginPath(); [[u, t], [u + a, t], [u + a, t + b], [u, t + b]].forEach(([p, q], i) => { const X = x - p * s, Y = y - w - p * s / 2 - q * w; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.fill(); };
    if (tudung) petak(.18, .12, .8, .5, kulit);
    petak(.3, .36, .17, .17, '#12324f'); petak(.72, .36, .17, .17, '#12324f'); petak(.42, .14, .36, .08, '#d9534f'); petak(.34, .2, .1, .08, '#d9534f'); petak(.76, .2, .1, .08, '#d9534f');
  }

  function lukis(ms) {
    const dt = Math.min(100, ms - lalu) / 1000; lalu = ms;
    c.clearRect(0, 0, W, H);
    blok(c, W * .13, H * .2, w * 1.3, w * 1.5, '#ffd84d');
    for (const a of awan) {
      if (!diam.matches) a.x += a.l * dt;
      if (a.x > W + a.s * 6) a.x = -a.s * 6;
      [[-2, 0], [0, -.35], [2, 0], [0, .55]].forEach(([p, q]) => blok(c, a.x + p * a.s, a.y + q * a.s, a.s * 1.5, a.s * .9, '#ffffff'));
    }
    c.drawImage(tanah, 0, 0, W, H);
    murid.forEach(m => lukisMurid(m, diam.matches ? 0 : ms));
  }
  function gelung(ms) {
    requestAnimationFrame(gelung);
    if (document.hidden || !document.getElementById('s-main').hidden || ms - lalu < 32 || (diam.matches && lalu)) return;
    lukis(ms);
  }
  addEventListener('resize', () => { if (innerWidth !== W || Math.abs(innerHeight - H) > 120) { bina(); lukis(performance.now()); } });
  bina(); requestAnimationFrame(gelung);

  /* Konfeti blok untuk skrin keputusan */
  window.konfeti = () => {
    if (diam.matches) return;
    const k = document.createElement('div'); k.className = 'konfeti'; k.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 50; i++) {
      const b = document.createElement('i');
      b.style.cssText = `left:${Math.random() * 100}%;background:${BAJU[i % 6]};animation-delay:${Math.random() * 1.2}s;animation-duration:${2 + Math.random() * 1.8}s`;
      k.append(b);
    }
    document.body.append(k); setTimeout(() => k.remove(), 5200);
  };
})();
