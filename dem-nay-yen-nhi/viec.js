/* viec.js — bảng việc: mặt ngoài bệnh viện đêm mưa. Sáu ô cửa, ô nào sáng là có việc, nhìn vào thấy người đang ở đó.
   Tên việc khắc trên bệ cửa. Lưới vẽ 480 ô ngang, cùng cỡ với màn sân thượng (chon.js). */
(function (G) {
  'use strict';
  const { Px } = G.PX, C = G.CAST, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ss = u => (u = cl(u), u * u * (3 - 2 * u)), hs = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, u) => { const x = rgb(a), y = rgb(b); u = cl(u); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return c; };
  const MAU = { lila: ['#1f7fd0', '#7fe0ff'], duc: ['#f07a1e', '#ffc23c'], ngan: ['#e8427a', '#ff9fc0'], ngocanh: ['#7a48e0', '#c0a0ff'] };
  /* nơi chốn: đèn hắt ra màu gì, rèm màu gì, ấm thêm bao nhiêu */
  const NOI = { phongtruc: { d: '#ffc476', r: '#c98a3e', am: [1.02, .92, .80], k: .34 }, hoisuc: { d: '#8fe4f0', r: '#3f8f9a', am: [.80, .94, 1], k: .4 }, hanhlang: { d: '#e6f0b4', r: '#6f9a78', am: [.90, .94, .84], k: .3 }, santhuong: { d: '#a9b8ff', r: '#4a5290', am: [.72, .76, 1], k: .5 }, sanh: { d: '#ffd9a0', r: '#9a6a5a', am: [.98, .86, .82], k: .35 } };
  /* mỗi việc: [cảnh, tâm khung nhìn, ai đang ở đó, dấu hiện trên đầu]. Việc của người khác thì thấy người ấy, việc của mình thì thấy mình. */
  const PT = 'phongtruc', HL = 'hanhlang', HS = 'hoisuc', ST = 'santhuong', L = { look: -2 }, R = { look: 2 };
  const O = {
    g12: m => m === 'ngan' ? [HL, 238, [['ngan', 226, 150, 'book', 'worry']], '...'] : [HL, 238, [['ngan', 226, 150, 'phone', 'worry']], '!'],
    mi: m => m === 'duc' ? [PT, 160, [['lila', 160, 154, 'idle', 'worry']], '...'] : [PT, 160, [['duc', 158, 154, 'eat', 'happy']]],
    dua: () => [HS, 176, [['ong', 196, 150, 'idle', 'smile', { look: -2 }]], '...'],
    may: () => [HS, 104, [['ngocanh', 104, 156, 'tap', 'focus']], '...'],
    nuoc: m => m === 'ngan' ? [PT, 160, [['lila', 122, 152, 'idle', 'tired', R], ['duc', 154, 156, 'sit', 'normal'], ['ngocanh', 194, 153, 'idle', 'normal', L]]] : [PT, 226, [['ngan', 214, 151, 'wave', 'happy']]],
    ong: () => [HL, 128, [['ong', 131, 128, 'sit', 'smile']]],
    me: m => [ST, 236, [[m, 214, 150, 'phone', 'smile']]],
    vai: m => m === 'ngocanh' ? [PT, 236, [['lila', 246, 150, 'sit', 'worry', R]], '...'] : [PT, 208, [['ngocanh', 196, 154, 'tap', 'smile']]],
    ao: m => [PT, 216, [[m, 206, 151, 'idle', 'focus']], 'giot'],
    ngan: m => m === 'duc' ? ['sanh', 246, []] : ['sanh', 82, [['ngan', 84, 150, m === 'ngan' ? 'sit' : 'book', 'normal']]],
    ngu: m => [PT, 78, [['lila', 78, 150, 'doze', 'sleep']], 'zz'],
    chuong: () => [HL, 190, [['mai', 190, 152, 'idle', 'angry']], '!'],
    in: m => [HL, 176, [[m === 'ngocanh' ? 'lila' : 'ngocanh', 176, 152, 'idle', 'shock']], '!'],
    doi: () => [HL, 196, [['mai', 186, 152, 'idle', 'tired', L]]],
    ten: () => [HL, 168, [['ngan', 168, 150, 'book', 'smile']]],
    xe: () => [HS, 254, [['mai', 216, 156, 'idle', 'tired', R], ['ngocanh', 246, 157, 'tap', 'focus', R]]]
  };
  const N = { on: false, re: -1, sel: -1, ts: 0, o: Array(6).fill(null), luot: 1, tong: 5, ai: 'lila', odd: 1, mua: 1 };

  /* ---- bố cục: ba cột, hai tầng, bám theo chiều cao màn hình ---- */
  const TREN = 27, DUOI = 31, BEC = 23, geo = hh => { const rh = Math.floor((hh - TREN - DUOI) / 2), wh = rh - BEC - 7, G = { win: [], be: [], hh, wh }; for (let i = 0; i < 6; i++) { const x = 9 + (i % 3) * 157, y = TREN + (i / 3 | 0) * rh + 4; G.win.push([x + 2, y, 144, wh]); G.be.push([x - 1, y + wh + 2, 150, BEC]); } G.day = hh - DUOI + 1; G.odd = [288, G.day + 6, 183, 20]; return G; };
  N.geo = geo; N.hh = cv => Math.round(480 * cv.height / cv.width);

  /* ---- cảnh trong cửa ---- */
  const san = {}, stage = id => { if (!san[id]) { const s = san[id] = new G.Stage(); s.go(id, { year: 1, time: 'dem', rain: 1, alarm: 0, play: 0, hr: 62, sp: 98, bp: '120/80', pt: 'none', mask: 0, clock: '', phich: 0, thuyen: 0, marks: null, pics: null, key: 0, hush: 1 }); const l = s.scene.light(s.s).L.map(o => ({ ...o, i: o.i * NOI[id].k })), m = G.PX.lightmaps(320, 180, NOI[id].am, l); s.lights = () => m; } return san[id]; };
  function trong(q, h, t) {
    const [id, cx] = q.v, s = stage(id), dt = Math.min(400, t - (q.t || t - 30)); q.t = t; s.actors = q.a; s.t = t; for (const a of q.a) a.update(dt, t); if (q.v[3] && q.a[0] && t > (q.e || 0)) { q.a[0].emote(q.v[3], 1900); q.e = t + 5200 + Math.random() * 3000; }
    const im = s.render(), w = 144, day = q.a.length ? Math.max(...q.a.map(a => a.y)) : 150, y0 = Math.max(0, Math.min(180 - h, day + 5 + Math.round(Math.max(0, h - 46) * .16) - h)); if (!q.c || q.c.height !== h) q.c = mk(w, h); const c = q.c.getContext('2d'), x0 = Math.round(cl(cx - w / 2, 0, 320 - w)); c.globalAlpha = 1;
    if (q.nhoe) { const b = q.b = q.b || mk(24, 10), z = b.getContext('2d'); z.imageSmoothingEnabled = true; z.drawImage(im, x0, y0, w, h, 0, 0, 24, 10); c.imageSmoothingEnabled = true; c.drawImage(b, 0, 0, w, h); c.fillStyle = 'rgba(205,216,240,.26)'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.30)'; for (let i = 0; i < 34; i++) { const v = 2 + hs(i, 3) * 5; c.fillRect(hs(i, 1) * w | 0, (hs(i, 2) * h + (hs(i, 5) > .7 ? t / 1000 * v : 0)) % h | 0, 1, hs(i, 4) > .6 ? 3 : 1); } }
    else { c.imageSmoothingEnabled = false; c.drawImage(im, x0, y0, w, h, 0, 0, w, h);}
    q.ok = 1;
  }

  /* ---- mặt tường, dựng một lần cho mỗi chiều cao ---- */
  let tuong = null, tK = 0; const TU = '#3b4478';
  function veTuong(g) {
    if (tK === g.hh) return tuong; tK = g.hh; const p = new Px(480, g.hh); p.grad(0, 0, 480, 24, ['#0a1030', '#171f50']); for (let i = 0; i < 60; i++) if (hs(i, 1) < .39 || (hs(i, 1) > .60 && hs(i, 1) < .70)) p.p(hs(i, 1) * 480, hs(i, 2) * 18, hs(i, 3) > .7 ? '#e6ecff' : '#7f8cc8');
    p.grad(0, 22, 480, g.hh - 22, ['#434d86', TU, '#2f3768']); p.noise(0, 26, 480, g.hh - 26, '#2c3464', .07, 4); p.noise(0, 26, 480, g.hh - 26, '#535e9a', .035, 9);
    p.r(0, 19, 480, 5, '#6a76b2'); p.r(0, 19, 480, 1, '#a3afe2'); p.r(0, 24, 480, 2, '#262d5a');
    /* vệt nước mưa chảy, ống nước */ for (let i = 0; i < 26; i++) { const x = hs(i, 6) * 480 | 0, y = 27 + hs(i, 7) * (g.hh - 90), n = 14 + hs(i, 8) * 40; for (let j = 0; j < n; j++) if (hs(j, i) > .28) p.p(x, y + j, '#333b6c'); }
    for (const x of [159, 316]) { p.r(x, 24, 4, g.hh, '#2a3160'); p.r(x + 1, 24, 1, g.hh, '#6a76b2'); for (let y = 50; y < g.hh; y += 52) { p.r(x - 1, y, 6, 3, '#566199'); p.r(x - 1, y + 3, 6, 1, '#1f254c'); } }
    g.win.forEach(([x, y, w, h]) => { p.r(x - 4, y - 3, w + 8, h + 5, '#20264e'); p.r(x - 3, y - 2, w + 6, h + 4, '#8791c4'); p.r(x - 3, y - 2, w + 6, 1, '#b9c2ea'); p.r(x - 3, y - 2, 1, h + 4, '#a7b1de'); p.r(x + w + 2, y - 2, 1, h + 4, '#5a649c'); p.r(x - 1, y, w + 2, h + 1, '#20264e'); p.grad(x, y, w, h, ['#161c44', '#1d2553']); for (let k = 0; k < 3; k++) for (let j = 0; j < h; j++) { const a = x + 26 + k * 9 + (h - j) * .5 + (k === 2 ? 40 : 0); if (a > x && a < x + w - 5) p.r(a, y + j, k === 1 ? 2 : 5, 1, '#232c60'); } p.r(x + w / 2 - 1, y, 2, h, '#4b5690'); });
    /* bệ dưới cùng */ const d = g.day; p.r(0, d - 1, 480, 1, '#1b2148'); p.grad(0, d, 480, DUOI, ['#6d78b0', '#525d96', '#444e84']); p.r(0, d, 480, 1, '#a9b4e4'); p.noise(0, d + 2, 480, DUOI, '#3b4478', .09, 3); p.noise(0, d + 2, 480, DUOI, '#7a86be', .05, 8);
    return tuong = p.cv;
  }
  const hoc = (c, x, y, w, h, a) => { const R = (x, y, w, h, q) => { c.fillStyle = q; c.fillRect(x, y, w, h); }; R(x, y, w, h, mix(a, '#1a1238', .13)); R(x, y, w, 2, mix(a, '#140c30', .62)); R(x, y, 2, h, mix(a, '#140c30', .54)); R(x, y + 2, w, 1, mix(a, '#140c30', .34)); R(x, y + h, w, 1, mix(a, '#fff4dc', .6)); R(x + w, y, 1, h + 1, mix(a, '#fff4dc', .42)); };

  const lo = mk(480, 270); let vong = 0;
  N.ve = function (cx, cv, t) {
    const hh = N.hh(cv), g = N.g && N.g.hh === hh ? N.g : (N.g = geo(hh)); if (lo.height !== hh) lo.height = hh; const c = lo.getContext('2d'), T = calm ? 0 : t / 1000, F = (x, y, w, h, q) => { c.fillStyle = q; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }; c.imageSmoothingEnabled = false; c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.drawImage(veTuong(g), 0, 0);
    /* mỗi khung hình chỉ dựng lại hai ô cửa cho nhẹ máy */ const co = []; N.o.forEach((q, i) => q && co.push(i)); for (let n = 0; n < Math.min(2, co.length); n++) trong(N.o[co[vong++ % co.length]], g.wh, t);
    const chon = N.sel >= 0 ? ss((t - N.ts) / 320) : 0;
    N.o.forEach((q, i) => {
      const [x, y, w, h] = g.win[i], [bx, by, bw, bh] = g.be[i], n = q && NOI[q.v[0]], den = q ? cl((t - q.bat) / 90) * (t - q.bat < 260 && t - q.bat > 130 ? .45 : 1) : 0, a = q && q.ok ? den * (N.sel < 0 || N.sel === i ? 1 : 1 - chon * .82) : 0, re = N.re === i || N.sel === i;
      if (a > 0) { c.globalAlpha = a; c.drawImage(q.c, x, y); c.globalAlpha = 1; }
      /* rèm vén hai bên, bóng khung hắt vào trong */ if (a > 0) { for (let j = 0; j < h; j++) { const u = j / h, r = Math.round(9 - Math.sin(Math.min(1, u * 1.35) * 3.1) * 4 + u * 2); for (const s of [0, 1]) for (let k = 0; k < r; k++) { F(s ? x + w - 1 - k : x + k, y + j, 1, 1, mix(n.r, k % 3 === 1 ? '#fff0d0' : '#1a1238', k % 3 === 1 ? .22 : k % 3 ? .34 : .12)); } } c.globalAlpha = 1 - a; F(x, y, 12, h, '#1a2150'); F(x + w - 12, y, 12, h, '#1a2150'); c.globalAlpha = 1; F(x, y, w, 2, 'rgba(16,10,40,.45)'); F(x, y + 2, w, 1, 'rgba(16,10,40,.22)'); }
      else { for (const s of [0, 1]) for (let k = 0; k < 22; k++) { F(s ? x + w - 1 - k : x + k, y, 1, h, k % 4 === 1 ? '#2a3368' : '#1f2758'); } }
      /* ánh đèn hắt ra tường */ if (a > 0) { const q2 = c.createRadialGradient(x + w / 2, y + h * .7, 20, x + w / 2, y + h * .7, 108), m = n.d, k = (re ? .44 : .26) * a; q2.addColorStop(0, m + Math.round(k * 255).toString(16).padStart(2, '0')); q2.addColorStop(1, m + '00'); c.save(); c.beginPath(); c.rect(x - 34, y - 14, w + 68, h + BEC + 26); c.rect(x + w, y, -w, h); c.clip('evenodd'); c.globalCompositeOperation = 'screen'; c.fillStyle = q2; c.fillRect(x - 34, y - 14, w + 68, h + BEC + 26); c.restore(); if (re) { F(x - 3, y - 2, w + 6, 1, '#fff6dc'); F(x - 3, y - 2, 1, h + 4, '#fff6dc'); F(x + w + 2, y - 2, 1, h + 4, '#fff6dc'); } }
      /* bệ cửa: sáng lên theo đèn trong phòng */ const be = a > 0 ? mix('#5b659c', mix(n.d, '#c8a088', .34), .30 + .58 * a) : '#525c94'; F(bx, by + bh, bw, 2, '#1d2348'); F(bx, by, bw, bh, be); F(bx, by, bw, 1, mix(be, '#ffffff', .5)); F(bx, by + bh - 1, bw, 1, mix(be, '#1a1238', .35)); for (let k = 0; k < 40; k++) F(bx + hs(k, i + 1) * bw, by + 1 + hs(k, i + 9) * (bh - 3), 1, 1, mix(be, k % 2 ? '#1a1238' : '#ffffff', .16));
      if (q) { hoc(c, bx + 3, by + 2, bw - 7, bh - 5, be); if (a > 0 && re) { const m = MAU[N.ai], gr = c.createLinearGradient(0, by, 0, by + bh); gr.addColorStop(0, N.sel === i ? m[0] : '#ffb45a'); gr.addColorStop(1, N.sel === i ? m[1] : '#ffe3a4'); c.globalAlpha = N.sel === i ? .35 + .6 * chon : .7; c.fillStyle = gr; c.fillRect(bx + 5, by + 5, bw - 10, bh - 8); c.globalAlpha = 1; } }
    });
    /* bệ dưới: hốc cho câu cấm nói */ if (N.odd) { const [x, y, w, h] = g.odd; hoc(c, x, y, w, h, '#525d96'); if (N.re === 6) { c.globalAlpha = .75; F(x + 2, y + 3, w - 2, h - 3, '#d8483e'); c.globalAlpha = 1; } }
    /* đèn đếm lượt trên mái */ for (let i = 0; i < N.tong; i++) { const x = 470 - (N.tong - i) * 10, y = 7, qua = i + 1 < N.luot, nay = i + 1 === N.luot; F(x, y, 7, 8, '#20264e'); F(x + 1, y + 1, 5, 6, qua ? '#2b3468' : nay ? '#fff0b8' : '#e0a24a'); F(x + 3, y + 1, 1, 6, qua ? '#20264e' : '#a06a2a'); if (nay) { const k = .28 + .14 * Math.sin(T * 3), gr = c.createRadialGradient(x + 3.5, y + 4, 1, x + 3.5, y + 4, 15); gr.addColorStop(0, `rgba(255,220,130,${k + .3})`); gr.addColorStop(1, 'rgba(255,220,130,0)'); c.globalCompositeOperation = 'screen'; c.fillStyle = gr; c.fillRect(x - 12, 0, 32, 20); c.globalCompositeOperation = 'source-over'; } }
    /* mưa rơi trước mặt, bắn tung trên bệ */ c.save(); c.beginPath(); c.rect(0, 26, 480, g.day - 26); c.clip(); const nM = Math.round(110 * N.mua); for (let i = 0; i < nM; i++) { const v = 210 + hs(i, 2) * 120, l = 5 + hs(i, 4) * 6, y = (hs(i, 1) * (hh + 20) + T * v) % (hh + 20) - 12, x = (hs(i, 3) * 500 - y * .10 + 500) % 500 - 10; F(x, y, 1, l, `rgba(188,204,255,${.12 + hs(i, 5) * .20})`); } c.restore();
    if (T) for (let i = 0; i < 26 * N.mua; i++) { const f = (T * 1.7 + hs(i, 1)) % 1, s = Math.floor(T * 1.7 + hs(i, 1)), r = Math.floor(hs(i, s) * 7), [x, y, w] = r < 6 ? g.be[r] : [0, g.day, 480]; if (f < .16) { const X = x + hs(i, s + 3) * w; F(X, y - 1, 1, 1, '#c8d6ff'); if (f > .07) { F(X - 2, y - 2, 1, 1, '#c8d6ffaa'); F(X + 2, y - 2, 1, 1, '#c8d6ffaa'); } } }
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.imageSmoothingEnabled = false; cx.drawImage(lo, 0, 0, cv.width, cv.height);
  };
  /* đặt sáu ô: o = [{k, nhoe}|null]; ô nào giữ nguyên việc thì đèn cứ sáng, việc mới thì đèn mới bật */
  N.dat = (o, d) => { const now = performance.now(); let n = 0; N.o = o.map((q, i) => { if (!q) return null; const cu = N.on && N.o[i]; if (cu && cu.k === q.k && cu.ai === d.ai && cu.nhoe === q.nhoe) return cu; const v = (O[q.k] || O.ong)(d.ai); return { ...q, ai: d.ai, v, a: v[2].map(([id, x, y, pose, expr, e]) => new C.Actor(id, { x, y, pose, expr, ...(e || {}) })), bat: now + (N.on ? 250 : 650) + n++ * (d.cham ? 420 : 130) }; }); Object.assign(N, d); N.sel = N.re = -1; };
  N.chon = i => { N.sel = i; N.ts = performance.now(); };
  N.O = O; G.TOA = N;
})(window);
