'use strict';
/* LAGU DAN KESAN BUNYI: gubahan asal, dijana dengan Web Audio tanpa fail audio.
   Ubah KUAT untuk melaraskan kelantangan (0 hingga 1). */
const Audio2 = (() => {
  const KUAT = { menu: .7, main: .34, kesan: .8 };
  let ctx, induk, salurLagu, salurKesan, hingar, lagu = 'menu', lagukah = true, kesankah = true, langkah = 0, masa = 0;

  function sedia() {
    if (ctx) return;
    ctx = new AudioContext();
    induk = ctx.createDynamicsCompressor(); induk.connect(ctx.destination);
    salurLagu = ctx.createGain(); salurLagu.gain.value = 0; salurLagu.connect(induk);
    salurKesan = ctx.createGain(); salurKesan.gain.value = KUAT.kesan; salurKesan.connect(induk);
    hingar = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate);
    const d = hingar.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    laras(); setInterval(jadual, 90);
  }
  const hz = n => 440 * 2 ** ((n - 69) / 12);

  /* Satu not: nombor MIDI n, masa m, panjang p, kuat v; ke = nada akhir jika meluncur */
  function not(ke, n, m, p, v, jenis = 'triangle', luncur) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = jenis; o.frequency.setValueAtTime(hz(n), m);
    if (luncur != null) o.frequency.exponentialRampToValueAtTime(hz(luncur), m + p);
    g.gain.setValueAtTime(.0001, m); g.gain.linearRampToValueAtTime(v, m + .008); g.gain.exponentialRampToValueAtTime(.0001, m + p);
    o.connect(g).connect(ke); o.start(m); o.stop(m + p + .02);
  }
  function desir(ke, m, p, v, f) {
    const s = ctx.createBufferSource(), t = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = hingar; t.type = 'highpass'; t.frequency.value = f;
    g.gain.setValueAtTime(v, m); g.gain.exponentialRampToValueAtTime(.0001, m + p);
    s.connect(t).connect(g).connect(ke); s.start(m); s.stop(m + p);
  }

  /* LAGU: setiap bar 8 langkah (not lapan). 0 = senyap. Kord: [bes, tiga not] */
  const LAGU = {
    menu: { bpm: 116, kord: [[48, 64, 67, 72], [43, 62, 67, 71], [45, 64, 69, 72], [41, 65, 69, 72], [48, 64, 67, 72], [43, 62, 67, 71], [41, 65, 69, 72], [43, 62, 67, 71]],
      melodi: [[76, 0, 79, 76, 72, 0, 74, 76], [74, 0, 71, 74, 79, 0, 0, 0], [72, 0, 76, 72, 69, 0, 72, 74], [72, 69, 67, 69, 72, 0, 0, 0],
        [76, 0, 79, 76, 84, 0, 83, 79], [79, 0, 74, 76, 79, 0, 0, 0], [81, 0, 79, 76, 74, 0, 72, 69], [71, 0, 74, 79, 72, 0, 0, 0]] },
    main: { bpm: 104, kord: [[45, 64, 69, 72], [41, 65, 69, 72], [48, 64, 67, 72], [43, 62, 67, 71]],
      melodi: [[69, 0, 0, 72, 0, 0, 76, 0], [72, 0, 0, 69, 0, 0, 0, 0], [67, 0, 0, 72, 0, 0, 76, 0], [74, 0, 0, 71, 0, 0, 0, 0]] }
  };
  function jadual() {
    if (!lagukah || !lagu || ctx.state !== 'running') return;
    const L = LAGU[lagu], p = 30 / L.bpm;
    if (masa < ctx.currentTime) masa = ctx.currentTime + .06;
    for (; masa < ctx.currentTime + 1.3; masa += p, langkah++) {
      const bar = (langkah >> 3) % L.kord.length, i = langkah % 8, k = L.kord[bar], n = L.melodi[bar][i], S = salurLagu;
      if (n) { not(S, n, masa, p * 1.7, .2); not(S, n + 12, masa, p * .7, .05, 'sine'); }   // marimba
      if (i % 4 === 0) not(S, k[0], masa, p * 2.4, .3);                                      // bes
      if (i === 6) not(S, k[0] + 7, masa, p * 1.2, .18);
      if (i % 2) not(S, k[1 + (i >> 1) % 3], masa, p, .07, 'sine');                          // kord berpecah
      if (i === 0 || i === 3 || i === 4) not(S, 52, masa, .16, .24, 'sine', 33);             // pukulan ala kompang
      if (i === 2 || i === 6) desir(S, masa, .07, .08, 2200);
      if (lagu === 'menu' && i % 2) desir(S, masa, .03, .035, 7000);
    }
  }
  function laras(cepat = .25) {
    if (!ctx) return;
    salurLagu.gain.setTargetAtTime(lagukah && lagu ? KUAT[lagu] : 0, ctx.currentTime, cepat);
  }

  const siri = (nots, jarak, p, v, jenis) => m => nots.forEach((n, i) => not(salurKesan, n, m + i * jarak, p, v, jenis));
  const KESAN = {
    klik: m => { not(salurKesan, 79, m, .07, .22, 'triangle', 84); },
    sentuh: m => not(salurKesan, 88, m, .09, .16, 'sine'),
    kira: m => { not(salurKesan, 67, m, .18, .35); desir(salurKesan, m, .04, .1, 3000); },
    mula: siri([72, 76, 79, 84], .06, .35, .28),
    betul: m => { siri([76, 79, 84, 88], .075, .3, .3)(m); siri([88, 91, 96], .05, .2, .08, 'sine')(m + .28); },
    salah: m => { not(salurKesan, 60, m, .2, .3, 'triangle', 57); not(salurKesan, 55, m + .18, .38, .3, 'triangle', 48); },
    tamat: m => {
      siri([67, 72, 76, 79], .13, .3, .28)(m);
      [72, 76, 79, 84].forEach(n => not(salurKesan, n, m + .56, 1.3, .17));
      for (let i = 0; i < 8; i++) desir(salurKesan, m + .56 + i * .09, .12, .12 - i * .012, 3500);   // tepukan
      siri([84, 88, 91, 96], .07, .3, .1, 'sine')(m + .75);
    }
  };

  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
  /* Pelayar hanya membenarkan bunyi selepas pengguna klik atau sentuh kali pertama */
  const buka = () => { try { sedia(); ctx.resume(); } catch { /* tiada audio */ } };
  ['pointerup', 'keydown'].forEach(e => addEventListener(e, buka, true));

  return {
    kesan(nama) {
      if (!kesankah || !ctx || ctx.state !== 'running') return;
      const m = ctx.currentTime + .01;
      KESAN[nama](m);
      if (nama === 'betul' || nama === 'salah' || nama === 'tamat') {   // perlahankan lagu seketika
        const g = salurLagu.gain; g.setTargetAtTime((lagukah && lagu ? KUAT[lagu] : 0) * .3, m, .04);
        g.setTargetAtTime(lagukah && lagu ? KUAT[lagu] : 0, m + (nama === 'tamat' ? 1.7 : .7), .3);
      }
    },
    lagu(nama) { if (nama !== lagu) { lagu = nama; langkah = 0; laras(); } },
    tetap(k, l) { kesankah = k; lagukah = l; laras(.05); },
    /* untuk ujian */
    get nod() { return { ctx, induk, salurLagu, salurKesan }; }
  };
})();
