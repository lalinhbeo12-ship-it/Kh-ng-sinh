/* sang.js — ÁNH SÁNG. Ô pixel giữ nguyên; ánh sáng, loang, chỉnh màu do card đồ hoạ vẽ mịn trong một lượt.
   Mọi cảnh có đèn đều tự được dựng sáng từ bảng đèn cũ (scene.light). Cảnh đêm chính có bảng riêng trong CF.
   Máy không có WebGL, hoặc chạy không kịp, tự lùi về cách vẽ cũ trong stage.js. */
(function (G) {
  'use strict';
  const { Px, hash } = G.PX, C = G.CAST, FH = 212, mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255), kep = (v, a, b) => Math.max(a, Math.min(b, v)), mem = (a, b, x) => { const t = kep((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const O = '#3A2E4A', nhe = (c, x, y, r, col) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  const la = (c, x, y, n, L, col) => { c.fillStyle = col; for (let i = 0; i < n; i++) { const a = -1.15 + i * 2.3 / (n - 1), l = L * (.72 + hash(i, 1, 8) * .35); for (let u = 0; u < 1; u += .008) { const X = x + Math.sin(a) * l * u, Y = y - Math.cos(a) * l * u + u * u * 26 * Math.abs(a), w = Math.sin(Math.pow(u, .7) * 3.14) * 6.5 + .8; c.beginPath(); c.arc(X, Y, w * .62, 0, 7); c.fill(); } } };
  /* mưa trên kính: giọt đọng và vệt chảy */
  const kinhmua = (p, x, y, w, h, t, s) => { p.c.save(); p.c.beginPath(); p.c.rect(x, y, w, h); p.c.clip(); for (let i = 0; i < w * h / 80; i++) { const X = x + hash(i, 1, s) * w | 0, Y = y + hash(i, 2, s) * h | 0; p.r(X, Y, 1, 1, 'rgba(200,220,255,.55)'); if (hash(i, 3, s) > .7) p.r(X, Y + 1, 1, 1, 'rgba(255,255,255,.35)'); } for (let i = 0; i < w / 8; i++) { const k = (t / (2600 + hash(i, 5, s) * 3200) + hash(i, 6, s)) % 1, X = x + hash(i, 7, s) * w | 0, Y = y + k * (h + 14) - 6; for (let q = 0; q < 9; q++) p.r(X + (hash(i, (Y - q) / 5 | 0, 3) > .7 ? 1 : 0), Y - q, 1, 1, `rgba(190,215,255,${.6 * (1 - q / 9)})`); } p.c.restore(); };
  const boke = (c, L, t) => { c.globalCompositeOperation = 'lighter'; for (const [x, y, r, col, s] of L) nhe(c, x, y, r, col.replace('A)', (.5 + .12 * Math.sin(t / 900 + s)) + ')')); c.globalCompositeOperation = 'source-over'; };

  const CF = {
    /* HÀNH LANG ĐÊM: bớt đèn, chỉ còn một vũng sáng ấm trên hàng ghế */
    hanhlang: {
      duoi(p) { for (let y = 178; y < 212; y++) p.c.drawImage(p.cv, 0, 177, 320, 1, 0, y, 320, 1); p.r(0, 178, 320, 34, '#B9CFC4'); p.r(0, 196, 320, 1, '#9FB8AC'); p.dith(0, 178, 320, 34, '#AFC6BB', .3); },
      san: 121, guong: .34, nen: [.25, .3, .42], ven: [-1, '#FFD9A0', .7], khoa: [140, 36],
      den_: [{ x: 141, y: 20, rx: 112, ry: 140, c: '#FFD9A0', i: .86, g: .12, mu: 1.5 }, { x: 141, y: 146, rx: 96, ry: 34, c: '#FFCB86', i: .42, g: .05 }, { x: 141, y: 116, rx: 62, ry: 44, c: '#FFE6C4', i: .5, g: .02 }, { x: 252, y: 88, rx: 70, ry: 86, c: '#D2DCFF', i: .8, g: .02, mu: 1.3 }, { x: 246, y: 142, rx: 96, ry: 74, c: '#90A8F4', i: .5, g: .02, mu: 1.2 }, { x: 252, y: 58, rx: 30, ry: 22, c: '#3EF0A0', i: .3, g: .05 }, { x: 52, y: 50, rx: 40, ry: 34, c: '#FFC47A', i: .5, g: .06 }, { x: 52, y: 126, rx: 34, ry: 12, c: '#FFC47A', i: .7, g: .05 }],
      bong: [[106, 129, 72, 2, 7, .32], [180, 121, 15, 2, 5, .35], [110, 72, 58, 2, 7, .35], [26, 30, 3, 90, 6, .3], [0, 120, 320, 1, 5, .2]],
      them(p) {
        /* gạch sàn bóng, đường gạch nhạt */ p.c.globalAlpha = .5; for (let i = -8; i < 14; i++) p.line(141 + (i - 3) * 60, 180, 141 + (i - 3) * 77, 211, '#8FB4A4'); p.c.globalAlpha = 1;
        /* trần và máng đèn */ p.r(0, 0, 320, 30, '#A9B8B0'); p.r(0, 28, 320, 2, '#7C8E88'); for (let i = 0; i < 9; i++) p.line(141 + (i - 4) * 42, 28, 141 + (i - 4) * 62, 0, '#93A49C'); 
        /* đồng hồ treo tường */ p.ell(184, 50, 8, 8, O); p.ell(184, 50, 7, 7, '#F4F0E0'); p.line(184, 50, 184, 45, O); p.line(184, 50, 187, 52, O); p.p(184, 50, '#D8483E');
        /* cây nước */ p.rbox(180, 88, 15, 34, '#E4ECF0'); p.r(181, 89, 2, 32, '#FFFFFF'); p.rbox(182, 72, 11, 17, '#8FC4E8'); p.r(183, 78, 9, 10, '#5FA4D8'); p.r(184, 74, 2, 12, '#C8E8FA'); p.r(184, 97, 7, 5, '#5B6B78'); p.r(185, 98, 2, 2, '#D8483E'); p.r(188, 98, 2, 2, '#3D7BD9');
        /* chậu cây */ p.rbox(6, 106, 14, 16, '#C86B4A'); p.r(7, 107, 12, 2, '#E08A62'); for (let i = 0; i < 9; i++) { const a = -1.25 + i * .31, l = 22 + hash(i, 2, 4) * 12, X = 13 + Math.sin(a) * l * .8, Y = 106 - Math.cos(a) * l; for (let u = 0; u < 1; u += .05) { const x = 13 + (X - 13) * u, y = 106 + (Y - 106) * u + u * u * 8 * Math.abs(a); p.r(x - 1, y, 2 + (u > .3 && u < .85 ? 1 : 0), 1, i % 2 ? '#4E9A66' : '#3A7E56'); } }
        /* ô, túi cam bà để lại dưới ghế */ p.r(166, 118, 10, 8, O); p.r(167, 119, 8, 6, '#D8483E'); p.r(168, 119, 2, 6, '#F07A6E'); p.r(169, 116, 4, 2, O); p.ell(110, 124, 3, 3, O); p.ell(110, 124, 2, 2, '#F2A03D'); p.p(109, 123, '#FFD08A');
      },
      cho(p, t, s) { /* máng đèn giữa sáng, máng bên tắt */ const D = G.SANG.den(); for (const [x, on] of [[60, 0], [141, D > .05], [232, 0]]) { p.r(x - 26, 14, 52, 9, O); p.r(x - 25, 15, 50, 6, on ? '#FFF6DE' : '#5E6C78'); p.r(x - 25, 21, 50, 1, on ? '#FFE4AE' : '#4A5664'); } { /* đèn và cửa sổ trong hành lang sâu */ const n = (t / 90 | 0) % 97 < 2 ? .35 : 1; for (const [z, w, a] of [[2.15, 17, .95], [4.3, 17, .8]]) { const m = 1 / z, m2 = 1 / (z + .17), y = 88 - 54 * m, y2 = 88 - 54 * m2; for (let q = Math.floor(y); q < Math.ceil(y2 + .6); q++) p.r(252 - w * m, q, w * 2 * m, 1, `rgba(255,240,206,${a * (z > 4 ? n : 1)})`); } p.r(247, 81, 11, 10, 'rgba(176,200,255,.9)'); p.r(252, 81, 1, 10, 'rgba(70,90,150,.9)'); p.r(247, 86, 11, 1, 'rgba(70,90,150,.7)'); if (s.rain) for (let i = 0; i < 5; i++) p.r(247 + hash(i, 1, 9) * 10, 81 + (hash(i, 2, 9) * 9 + t * .02) % 9, 1, 2, 'rgba(240,246,255,.9)'); } /* biển thoát hiểm treo giữa hành lang */ p.r(246, 50, 1, 6, '#26304E'); p.r(258, 50, 1, 6, '#26304E'); p.r(243, 56, 19, 8, '#17885A'); p.r(243, 56, 19, 1, '#3EC48A'); p.r(247, 58, 1, 1, '#E8FFF2'); p.r(246, 59, 3, 1, '#E8FFF2'); p.r(245, 60, 2, 1, '#E8FFF2'); p.r(247, 60, 2, 1, '#E8FFF2'); p.r(246, 61, 1, 1, '#E8FFF2'); p.r(249, 61, 1, 1, '#E8FFF2'); p.r(253, 58, 6, 1, '#E8FFF2'); p.r(253, 60, 4, 1, '#E8FFF2'); p.r(42, 45, 19, 20, '#FFC27A'); p.r(42, 45, 19, 2, '#FFE8BE'); p.r(42, 58, 19, 7, '#F2A860'); p.ell(51, 55, 3, 3, '#A8683C'); p.r(47, 59, 9, 1, '#A8683C'); p.r(46, 60, 11, 5, '#A8683C'); p.r(45, 62, 13, 3, '#A8683C'); p.r(28, 121, 45, 1, '#FFD9A0'); },
      tia: [[141, 24, 24, 175, 74, 'rgba(255,225,170,A)', .13]], bui: [80, 30, 124, 130, '255,236,200'],
      gan(c) { /* lớp gần: mép cột tối bên trái, tán lá bên phải */ const g = c.createLinearGradient(0, 0, 20, 0); g.addColorStop(0, '#070B1E'); g.addColorStop(.62, '#0A1026'); g.addColorStop(1, 'rgba(10,16,38,0)'); c.fillStyle = g; c.fillRect(0, 0, 20, 212); la(c, 318, 216, 9, 70, '#080D20'); },
      mau: ['#FFD9A0', '#1B2A66', .3], toi: .55
    },
    /* PHÒNG TRỰC: đèn bàn ấm, trăng và mưa ngoài kính */
    phongtruc: {
      duoi(p) { for (let y = 4; y < 8; y++) for (let x = 0; x < 9; x++) { const X = x * 40 - (y % 2) * 20; if (123 + y * 12 < 171) continue; p.r(X, 123 + y * 12, 39, 11, hash(x, y, 4) > .5 ? '#DECDAE' : '#D3C09E'); p.r(X, 123 + y * 12, 39, 1, '#E9DCC2'); p.r(X + 39, 123 + y * 12, 1, 12, '#C4B08C'); p.r(X, 134 + y * 12, 40, 1, '#C4B08C'); } },
      san: 123, guong: .16, nen: [.34, .35, .56], ven: [1, '#FFC98A', .62], khoa: [288, 74],
      den_: [{ x: 288, y: 82, rx: 128, ry: 96, c: '#FFB868', i: 1.0, g: .16, mu: 1.9 }, { x: 262, y: 150, rx: 110, ry: 44, c: '#FFAE62', i: .42, g: .04 }, { x: 239, y: 78, rx: 40, ry: 36, c: '#7FD8FF', i: .42, g: .1 }, { x: 154, y: 42, rx: 92, ry: 66, c: '#6F86E8', i: .46, g: .08 }, { kieu: 'chum', x: 135, y: 68, h: 132, r0: 17, r1: 34, xien: -44, mo: 9, c: '#8098F4', i: .6, g: .05 }, { kieu: 'chum', x: 173, y: 68, h: 132, r0: 17, r1: 34, xien: -22, mo: 9, c: '#8098F4', i: .6, g: .05 }],
      bong: [[8, 124, 84, 3, 9, .35], [212, 128, 92, 3, 9, .35], [12, 60, 76, 26, 10, .22], [204, 62, 76, 2, 7, .3], [94, 74, 14, 2, 5, .3], [112, 169, 84, 2, 5, .4], [0, 121, 320, 1, 6, .22]],
      them(p) {
        /* chăn xô, gấu bông, ảnh dán đầu giường */ p.r(36, 92, 46, 1, '#2C72C4'); 
        p.r(20, 68, 11, 9, '#FFF8E8'); p.r(21, 69, 9, 6, '#7FB8D8'); p.r(34, 70, 9, 9, '#FFF8E8'); p.r(35, 71, 7, 6, '#F2A03D'); p.r(24, 67, 3, 2, '#E8426A99');
        /* dây đèn quanh cửa sổ */ for (let i = 0; i < 12; i++) { const x = 104 + i * 9, y = 9 + Math.sin(i / 11 * Math.PI * 3) * 2; p.r(x, y, 9, 1, '#4A3A40'); }
        /* đồ trên bàn */ p.rbox(256, 84, 7, 8, '#E8EEF2'); p.r(263, 86, 2, 4, '#B9C6D0'); p.r(257, 85, 5, 1, '#7A4A2E'); p.r(210, 90, 12, 2, '#FFF8E8'); p.r(212, 88, 11, 2, '#9EDBC0'); p.line(214, 92, 222, 90, '#D8483E'); 
        /* vân gỗ sàn */ for (let i = 0; i < 60; i++) p.r(hash(i, 1, 71) * 316, 126 + hash(i, 2, 71) * 82, 5 + hash(i, 3, 71) * 14, 1, '#C4B08C');
      },
      cho(p, t, s) { if (s.rain) { kinhmua(p, 116, 16, 37, 52, t, 7); kinhmua(p, 155, 16, 37, 52, t, 8); } p.r(153, 16, 2, 52, '#4A3E52'); p.r(116, 40, 76, 2, '#4A3E52'); for (let i = 0; i < 12; i++) { const x = 107 + i * 9, y = 11 + Math.sin(i / 11 * Math.PI * 3) * 2; p.r(x, y, 2, 2, ['#FFE08A', '#FFB0A0', '#A8E8D0', '#B8C8FF'][i % 4]); } for (let i = 0; i < 4; i++) { const k = (t / 2200 + i / 4) % 1; p.r(258 + Math.sin(k * 6 + i) * 2, 82 - k * 14, 1, 2, `rgba(255,240,220,${.6 * (1 - k)})`); } },
      boke: [[126, 58, 6, 'rgba(255,200,120,A)', 0], [142, 62, 5, 'rgba(255,150,120,A)', 1], [166, 60, 7, 'rgba(255,214,140,A)', 2], [184, 56, 5, 'rgba(150,200,255,A)', 3]],
      tia: [[135, 68, 14, 200, 30, 'rgba(140,165,255,A)', .11, -44], [173, 68, 14, 200, 30, 'rgba(140,165,255,A)', .11, -22]], bui: [226, 56, 84, 70, '255,220,160'],
      gan(c) { },
      mau: ['#FFC27A', '#1C2470', .34], toi: .5
    },
    /* HỒI SỨC: báo động đỏ nhịp theo máy, chỉ còn giường là sáng */
    hoisuc: {
      duoi(p) { p.r(0, 179, 320, 33, '#C6DAE0'); p.r(0, 194, 320, 1, '#A3BDC7'); for (let i = -6; i < 12; i++) p.line(160 + (i - 3) * 60, 180, 160 + (i - 3) * 77, 211, '#A3BDC7'); },
      san: 117, guong: .4, nen: [.27, .35, .49], ven: [0, '#D8F6FF', .75], khoa: [152, 70],
      den_: [{ kieu: 'chum', x: 152, y: 4, h: 190, r0: 26, r1: 92, xien: 0, mo: 34, c: '#E0F4FA', i: .7, g: .03 }, { x: 152, y: 112, rx: 84, ry: 56, c: '#F4F8F4', i: .16, g: 0 }, { x: 247, y: 56, rx: 74, ry: 62, c: '#6EF2C4', i: .4, g: .09 }, { x: 70, y: 62, rx: 40, ry: 34, c: '#7FD8FF', i: .45, g: .1 }],
      bong: [[116, 143, 70, 2, 9, .45], [268, 130, 42, 2, 7, .4], [54, 126, 32, 2, 6, .35], [0, 126, 46, 2, 6, .4], [94, 74, 112, 1, 5, .22], [222, 76, 50, 2, 7, .25], [0, 116, 320, 1, 5, .2]],
      them(p) { /* sàn bóng */ p.c.globalAlpha = .4; for (let i = 0; i < 40; i++) p.r(hash(i, 1, 33) * 310, 122 + hash(i, 2, 33) * 86, 8 + hash(i, 3, 33) * 22, 1, '#D6E8EE'); p.c.globalAlpha = 1; /* nếp rèm sâu */ for (let i = 0; i < 9; i++) { p.r(i * 5 + 3, 10, 1, 116, '#3A8A84'); } /* dây máy, cáp */ for (let i = 0; i < 30; i++) p.p(225 - i * 1.1, 74 + Math.sin(i / 29 * 3.14) * 20 + i * .5, '#3E5260'); for (let i = 0; i < 40; i++) p.p(82 + i * .9, 66 + Math.sin(i / 39 * 3.14) * 16, '#9CC4D4'); },
      tia: [[152, 8, 24, 172, 84, 'rgba(190,232,255,A)', .055]], bui: [96, 20, 112, 130, '224,246,255'],
      gan(c) { c.fillStyle = '#081624'; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(311 + i * 5, 90, 5, 150, .02, 0, 7); c.fill(); } },
      mau: ['#CFF4FF', '#0E2350', .3], toi: .62, bao: 1
    },
    /* SÂN THƯỢNG: trăng, thành phố mờ dần theo khoảng cách, dây đèn */
    santhuong: {
      duoi(p) { for (let y = 0; y < 32; y += 8) { p.c.drawImage(p.cv, 0, 171, 190, 8, 0, 179 + y, 190, 8); p.c.drawImage(p.cv, 20, 171, 130, 8, 190, 179 + y, 130, 8); } },
      san: 122, guong: .12, nen: [.33, .36, .56], ven: [1, '#C8D8FF', .8], khoa: [262, 30],
      den_: [{ x: 262, y: 26, rx: 150, ry: 110, c: '#A8BCFF', i: .5, g: .1 }, { x: 150, y: 110, rx: 150, ry: 60, c: '#FFC070', i: .52, g: .06, mu: 1.4 }, { x: 150, y: 166, rx: 130, ry: 40, c: '#FFB060', i: .3, g: .02 }, { x: 160, y: 118, rx: 260, ry: 26, c: '#FF9A6A', i: .3, g: .06 }],
      bong: [[8, 138, 60, 4, 10, .45], [68, 137, 24, 3, 7, .4], [0, 121, 320, 2, 5, .25], [62, 160, 18, 3, 6, .4], [244, 166, 16, 3, 6, .4]],
      them(p) { for (let i = 0; i < 120; i++) p.r(hash(i, 1, 44) * 316, 136 + hash(i, 2, 44) * 74, 2 + hash(i, 3, 44) * 7, 1, hash(i, 4, 44) > .5 ? '#A89AA6' : '#8E8296'); },
      cho(p, t, s) { p.c.clearRect(9, 86, 57, 32); p.c.clearRect(223, 96, 74, 32); /* dây đèn */ for (const [x0, x1, y0, y1, n, d] of [[-6, 212, 54, 50, 15, 26], [212, 326, 50, 62, 8, 12]]) for (let i = 0; i <= 90; i++) { const u = i / 90, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(u * 3.14) * d; p.r(x, y, 2, 1, '#1A1838'); if (i % Math.round(90 / n) === 2) { p.r(x, y + 1, 1, 2, '#1A1838'); p.r(x - 1, y + 3, 3, 3, '#FFE2A0'); p.p(x, y + 4, '#FFFFFF'); } } },
      suong: [[92, 34, 'rgba(255,150,120,.20)'], [104, 22, 'rgba(255,190,140,.16)']], bokesau: 1, boke: Array.from({ length: 11 }, (_, i) => [84 + i * 13 + hash(i, 1, 5) * 8, 108 + hash(i, 2, 5) * 9, 3 + hash(i, 3, 5) * 3, ['rgba(255,190,110,A)', 'rgba(255,140,120,A)', 'rgba(160,200,255,A)'][i % 3], i]),
      trang: [262, 34, 9], bui: [40, 70, 240, 80, '255,220,160'],
      gan(c) { la(c, 10, 214, 9, 74, '#090B26'); },
      mau: ['#B8C8FF', '#2A1A5E', .28], toi: .5
    }
  };

  /* mép sàn, độ bóng của sàn, bóng tiếp xúc dưới đồ đạc: dùng cho mọi giờ trong ngày */
  const SAN = { hanhlang: 121, phongtruc: 123, hoisuc: 117, santhuong: 122, sanh: 114, quan: 118, phongcuoi: 118, cong: 131 }, GUONG = { hanhlang: .3, phongtruc: .16, hoisuc: .36, santhuong: .1, sanh: .3, quan: .12, phongcuoi: .12, cong: .06 };
  const BONG = { sanh: [[18, 124, 66, 2, 8, .35], [230, 124, 66, 3, 9, .45], [201, 119, 18, 2, 6, .4], [250, 146, 26, 2, 6, .35], [0, 114, 320, 1, 6, .2]], quan: [[4, 131, 84, 3, 9, .45], [194, 118, 32, 3, 7, .4], [124, 164, 108, 3, 9, .35], [0, 118, 238, 1, 6, .22]], phongcuoi: [[8, 131, 16, 2, 7, .4], [256, 133, 60, 2, 8, .45], [90, 174, 140, 1, 5, .3], [0, 118, 320, 1, 7, .22]], cong: [[24, 137, 56, 1, 6, .35], [258, 163, 36, 1, 6, .4], [112, 131, 20, 1, 6, .35], [228, 131, 20, 1, 6, .35]] };
  const KHONG = { phim: 1, toanha: 1, kinh: 1, phongtoi: 1, khung: 1, giay: 1, hop: 1, tayong: 1, anhnhom: 1, anhcu: 1, dt: 1, luc: 1, om: 1, khac: 1, soi: 1, san: 1, ep: 1 };
  const LUI = { hanhlang: .24, phongtruc: .08, hoisuc: .1, santhuong: .18, sanh: .18, quan: .07, phongcuoi: .06, cong: .12 };
  /* bóng đèn trên ghế ông: yếu dần theo năm, tắt ở chương năm, sáng lại ở đoạn cuối */
  let nutcu = '', demcu = 1; const chuong = () => { const S = (G.MAY && G.MAY.S) || {}, n = S.node || ''; if (n === nutcu) return demcu; const c = /^c[2-5]/.test(n) ? +n[1] : /^(anh|ranh)[1-5]/.test(n) ? +n.slice(-1) : 1; nutcu = n; return demcu = S.mm || !G.NAMNHAT ? 1 : G.NAMNHAT.tt(c); }, den = () => { if (/^c5(ghe|lai)/.test(((G.MAY && G.MAY.S) || {}).node || '')) return 1; const c = chuong(); return [1, 1, .88, .74, .56, 0][c]; };

  /* bản đồ sáng mịn, nửa cỡ: nhân màu (A) và cộng sáng (B) */
  function nung(cf) {
    const W = 160, H = FH / 2, A = mk(W, H), B = mk(W, H), a = A.getContext('2d'), b = B.getContext('2d'), da = a.createImageData(W, H), db = b.createImageData(W, H), L = cf.den_.map(l => ({ ...l, k: rgb(l.c), g: l.g || 0 })), T = (cf.tia || []).map(v => ({ v, k: v[5].match(/\d+/g).slice(0, 3).map(q => q / 255) })), v = [0, 0, 0], g = [0, 0, 0];
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const x = i * 2 + 1, y = j * 2 + 1; v[0] = cf.nen[0]; v[1] = cf.nen[1]; v[2] = cf.nen[2]; g[0] = g[1] = g[2] = 0;
      for (const l of L) {
        let f = 0; if (l.kieu === 'chum') { const t = (y - l.y) / l.h; if (t < 0 || t > 1.15) continue; const cx = l.x + (l.xien || 0) * t, hw = l.r0 + (l.r1 - l.r0) * t, m = 2 + t * (l.mo || 16); f = (1 - mem(hw - m, hw + m, Math.abs(x - cx))) * (1 - .55 * t) * (1 - mem(.8, 1.15, t)); }
        else { const p = (x - l.x) / l.rx, q = (y - l.y) / l.ry, d = p * p + q * q; if (d >= 1) continue; f = Math.pow(1 - d, l.mu || 1.8); }
        const s = f * l.i, u = f * f * l.g; v[0] += l.k[0] * s; v[1] += l.k[1] * s; v[2] += l.k[2] * s; g[0] += l.k[0] * u; g[1] += l.k[1] * u; g[2] += l.k[2] * u;
      }
      for (const { v: [X, y0, w0, y1, w1, , al, xi], k } of T) { const t = (y - y0) / (y1 - y0); if (t < 0 || t > 1) continue; const f = (1 - mem(.45, 1, Math.abs(x - X - (xi || 0) * t) / (w0 + (w1 - w0) * t))) * (1 - t) * al * 1.7; g[0] += k[0] * f; g[1] += k[1] * f; g[2] += k[2] * f; }
      let o = 1; for (const [X, Y, w, h, r, m] of cf.bong || []) { const dx = Math.max(X - x, 0, x - X - w), dy = Math.max(Y - y, 0, y - Y - h) * 1.4; if (dx < r && dy < r) o *= 1 - m * (1 - mem(0, r, Math.hypot(dx, dy))); }
      const k = (j * W + i) * 4; for (let c = 0; c < 3; c++) { da.data[k + c] = 255 * v[c] * o; db.data[k + c] = 255 * g[c] * o; } da.data[k + 3] = db.data[k + 3] = 255;
    } a.putImageData(da, 0, 0); b.putImageData(db, 0, 0); return { A, B };
  }
  /* đổi bảng đèn cũ sang đèn mịn */
  const tudong = (S, st) => {
    const s = st.s, { amb, L } = S.light(s), dk = 1 - st.mood.dark * .35, w = st.mood.warm * .16, dem = s.time === 'dem', nen = [amb[0] * dk + w + .05, amb[1] * dk + w * .25 + .045, amb[2] * dk - w + .05].map(v => v * (dem ? .9 : .97) + (S.id === 'sanh' ? .09 : 0)); if (/binhminh|hoanghon/.test(s.time)) { const y = (nen[0] + nen[1] + nen[2]) / 3; for (let i = 0; i < 3; i++) nen[i] += (y - nen[i]) * .5; }
    const D = L.map(l => l.beam ? { kieu: 'chum', x: l.x, y: l.y, h: l.ry * 1.04, r0: l.rx, r1: l.rx2, xien: l.sx || 0, mo: 12, c: l.c, i: l.i, g: (l.glow || 0) * .8 } : l.cone ? { kieu: 'chum', x: l.x, y: l.y, h: l.ry * 1.02, r0: l.rx * .22, r1: l.rx * .86, mo: 26, c: l.c, i: l.i * 1.05, g: l.glow || 0 } : { x: l.x, y: l.y, rx: l.rx, ry: l.ry, c: l.c, i: l.i, g: l.glow || 0, mu: 1.5 });
    let K = null, m = -1; for (const l of D) { const q = l.i * (l.kieu ? .8 : 1) * Math.sqrt(l.rx || l.r1); if (q > m) { m = q; K = l; } } const kx = K ? K.kieu ? K.x - (K.xien || 0) * .6 : K.x : 160, ky = K ? K.y : 60;
    return { den_: D, nen, bong: BONG[S.id] || (CF[S.id] && CF[S.id].bong) || [], khoa: [kx, ky], ven: [0, K ? K.c : '#FFFFFF', dem ? .6 : .5], mau: [K ? K.c : '#FFFFFF', dem ? '#1B2466' : s.time === 'hoanghon' || s.time === 'binhminh' ? '#5A3A86' : '#5E86B8', dem ? .24 : .13], toi: dem ? .46 : .24, bao: S.id === 'hoisuc' };
  };

  /* ---------------- card đồ hoạ ---------------- */
  const cv = mk(4, 4); cv.id = 'gl'; let gl = null, pr = null, U = {}, T = {}, tat = false, muc = 0; try { muc = +sessionStorage.getItem('dem-muot') || 0; } catch (_) { }
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}', FS = `precision highp float;varying vec2 v;uniform sampler2D P,E,A,B,M,N,F;uniform vec2 goc,cua;uniform float bao,cong,loa,toi,chap;uniform vec3 m1,m2,kh;
    vec3 sl(vec3 a,vec3 b){vec3 d=mix(sqrt(a),((16.*a-12.)*a+4.)*a,step(a,vec3(.25)));return mix(a-(1.-2.*b)*a*(1.-a),a+(2.*b-1.)*(d-a),step(.5,b));}
    void main(){vec2 q=goc+v*cua,t=q/vec2(320.,212.),s=(floor(q)+.5)/vec2(320.,212.);vec4 pp=texture2D(P,s);vec3 A0=texture2D(A,t).rgb;float ng=clamp((1.-pp.a)*2.,0.,1.),M0=max(max(A0.r,A0.g),max(A0.b,.01));vec3 K0=mix(vec3(1.),A0/M0,.26)*clamp(M0*.42+.60,.60,1.);vec3 c=pp.rgb/max(pp.a,.01)*mix(A0,K0,ng);c*=1.-chap*(1.-smoothstep(20.,130.,distance(q,vec2(141.,100.))));
    if(bao>0.){float r=(.1+.28*bao)*pow(max(0.,1.-distance(q,vec2(247.,54.))/260.),1.2)+(.05+.12*bao)*max(0.,1.-distance(q,vec2(60.,150.))/170.)+(.1+.16*bao)*max(0.,1.-distance(q,vec2(236.,170.))/130.);c=1.-(1.-c)*(1.-r*vec3(1.,.18,.2));}
    c+=texture2D(B,t).rgb*cong*(1.-ng*.9);vec4 e=texture2D(E,s);c=c*(1.-e.a)+e.rgb;c+=(texture2D(M,t).rgb*.36+texture2D(N,t).rgb*.62)*loa*(1.-ng*.8);c=clamp(c,0.,1.);
    c=mix(c,sl(c,mix(m1,m2,smoothstep(10.,230.,distance(q,kh.xy)))),kh.z);vec4 f=texture2D(F,t);c=c*(1.-f.a)+f.rgb;
    float d=distance(q,goc+cua*.5);c=mix(c,vec3(.024,.031,.118),toi*smoothstep(92.,216.,d));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;gl_FragColor=vec4(c,1.);}`;
  const dungGL = () => {
    if (gl || tat) return !!gl; try { gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'default' }); if (!gl) throw 0; const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }; pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link'); gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      ['P', 'E', 'A', 'B', 'M', 'N', 'F'].forEach((n, i) => { const t = gl.createTexture(), m = i < 2 ? gl.NEAREST : gl.LINEAR; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, m], [gl.TEXTURE_MAG_FILTER, m], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(gl.getUniformLocation(pr, n), i); T[n] = { i, co: 0 }; });
      for (const n of ['goc', 'cua', 'bao', 'cong', 'loa', 'toi', 'chap', 'm1', 'm2', 'kh']) U[n] = gl.getUniformLocation(pr, n); return true; } catch (e) { gl = null; tat = true; return false; }
  };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; T = {}; cu = null; }); cv.addEventListener('webglcontextrestored', () => { gl = null; cu = null; dungGL(); });
  const nap = (n, im) => { const t = T[n]; gl.activeTexture(gl.TEXTURE0 + t.i); if (t.co === im.width) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, im); else { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); t.co = im.width; } };

  /* ---------------- dựng một khung ---------------- */
  const P = new Px(320, FH), E = new Px(320, FH), M1 = mk(80, 53), M2 = mk(32, 21), g1 = M1.getContext('2d'), g2 = M2.getContext('2d'), TRONG = mk(1, 1); g1.imageSmoothingQuality = g2.imageSmoothingQuality = 'high'; g1.globalCompositeOperation = g2.globalCompositeOperation = 'copy';
  const kho = new Map(), nho = (k, n, f) => { if (kho.has(k)) { const v = kho.get(k); kho.delete(k); kho.set(k, v); return v; } const v = f(); kho.set(k, v); let d = 0; for (const q of kho.keys()) if (q[0] === k[0]) d++; if (d > n) for (const q of kho.keys()) if (q[0] === k[0]) { kho.delete(q); break; } return v; };
  const xop = im => { const a = mk(160, 106), c = a.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(im, 0, 0, 160, 106); const b = mk(120, 80), d = b.getContext('2d'); d.imageSmoothingQuality = 'high'; d.drawImage(a, 0, 0, 120, 80); return b; };
  const bang = st => { const S = st.scene, s = st.s, r = s.time === 'dem' && CF[S.id]; if (st.cache.cf) return st.cache.cf; let cf; if (r) { const d = S.id === 'hanhlang' ? den() : 1; cf = d === 1 ? r : { ...r, nen: r.nen.map((v, i) => v + (1 - d) * [.05, .07, .1][i]), den_: r.den_.map((l, i) => i < 3 ? { ...l, i: l.i * d, g: l.g * d } : { ...l, i: l.i * (1 + (1 - d) * .35) }), ven: d < .3 ? [-1, '#9AB4F0', .6] : r.ven, tia: d < .3 ? [] : r.tia, khoa: d < .3 ? [252, 80] : r.khoa, mau: d < .3 ? ['#8FA8F0', '#141C50', .3] : r.mau }; } else cf = tudong(S, st); cf = { ...cf, san: SAN[S.id] || 0, guong: GUONG[S.id] || 0, rieng: !!r, d: S.id === 'hanhlang' ? den() : 1 }; cf.k = S.id + JSON.stringify([cf.den_, cf.nen, cf.bong.length]); return st.cache.cf = cf; };
  /* nền: đồ đạc + chi tiết thêm + sàn nối dài + hình soi trên sàn bóng */
  const nenve = (st, cf) => { const S = st.scene, b0 = st.base(); if (st.cache.nen && st.cache.nen.goc === b0) return st.cache.nen; const b = new Px(320, FH); if (G.SON && G.SON[S.id]) { b.c.drawImage(G.SON.lay(S.id, st.s), 0, 0); b.goc = b0; return st.cache.nen = b; } b.r(0, 0, 320, FH, '#5E6484'); b.img(b0, 0, 0); const r = CF[S.id]; if (r && r.duoi) r.duoi(b); else for (let y = 180; y < FH; y += 9) b.c.drawImage(b0.cv, 0, 171, 320, 9, 0, y, 320, 9); if (cf.rieng && r.them) r.them(b, st.s);
    if (cf.san && cf.guong) { const im = mk(320, 46); im.getContext('2d').drawImage(b.cv, 0, cf.san - 46, 320, 46, 0, 0, 320, 46); for (let j = 0; j < 46; j++) { b.c.globalAlpha = cf.guong * (1 - j / 46) * .8; b.c.drawImage(im, 0, 45 - j, 320, 1, 0, cf.san + j, 320, 1); } b.c.globalAlpha = 1; }
    if (cf.rieng && r.suong) for (const [y, h, col] of r.suong) { const g = b.c.createLinearGradient(0, y - h, 0, y + h * .6); g.addColorStop(0, col.replace(/[\d.]+\)$/, '0)')); g.addColorStop(1, col); b.c.fillStyle = g; b.c.fillRect(0, y - h, 320, 121 - y + h); } b.goc = b0; return st.cache.nen = b; };
  /* viền sáng và mảng khuất của từng khung hình nhân vật, nhớ lại theo khung */
  const VIEN = new WeakMap(), sac = (im, dx, col) => { const k = dx + col; let m = VIEN.get(im); if (!m) VIEN.set(im, m = {}); if (m[k]) return m[k]; const w = im.width, h = im.height, r = mk(w, h), c = r.getContext('2d'); c.drawImage(im, 0, 0); c.globalCompositeOperation = 'destination-out'; c.drawImage(im, -dx, 1); c.globalCompositeOperation = 'source-in'; c.fillStyle = col; c.fillRect(0, 0, w, h); const t = mk(w, h), q = t.getContext('2d'); q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-in'; const g = q.createLinearGradient(w / 2 + dx * 12, 0, w / 2 - dx * 13, 0); g.addColorStop(0, 'rgba(20,20,70,0)'); g.addColorStop(.45, 'rgba(20,20,70,.04)'); g.addColorStop(1, 'rgba(20,20,70,.3)'); q.fillStyle = g; q.fillRect(0, 0, w, h); const d = mk(w, h), e = d.getContext('2d'); e.drawImage(im, 0, 0); e.globalCompositeOperation = 'source-in'; e.fillStyle = '#0A0E28'; e.fillRect(0, 0, w, h); return m[k] = { vien: r, toi: t, den: d }; };
  const AX = C.ANCHOR.x, AY = C.ANCHOR.y;
  /* nhân vật vẽ riêng rồi mới đặt vào phòng, có dấu để đèn không ăn mất viền tím và màu gốc */
  const NV = new Px(320, FH), datnv = p => { p.c.drawImage(NV.cv, 0, 0); p.c.globalCompositeOperation = 'destination-out'; p.c.globalAlpha = .5; p.c.drawImage(NV.cv, 0, 0); p.c.globalAlpha = 1; p.c.globalCompositeOperation = 'source-over'; };
  function dung(st, them) {
    const S = st.scene, s = st.s, t = st.t, p = P, e = E, cf = bang(st), r = cf.rieng ? CF[S.id] : null; p.c.globalCompositeOperation = 'source-over'; p.c.globalAlpha = 1; p.img(nenve(st, cf), 0, 0); if (r && r.bokesau) boke(p.c, r.boke, t); S.anim(p, s, t); if (s.time === 'dem') { /* tường và cảnh xa lùi lại */ const lui = LUI[S.id]; if (lui) { const y = cf.san || 120; p.c.fillStyle = `rgba(14,18,52,${lui})`; p.c.fillRect(0, 0, 320, y); p.c.fillStyle = `rgba(14,18,52,${lui * .45})`; p.c.fillRect(0, y, 320, FH - y); } }
    const list = S.props(s).map(q => ({ y: q.y, d: () => q.draw(p, t, st) })), R = [];
    for (const a of st.actors) list.push({ y: a.z || a.y, d: () => {
      const x = Math.round(a.x), y = Math.round(a.y); if (a.bed) { NV.c.clearRect(0, 0, 320, FH); a.draw(NV); if (s.mask) C.mask(NV, x, y); datnv(p); return; } if (a.nga) { p.c.fillStyle = 'rgba(16,16,44,.36)'; p.c.fillRect(x - 17, y - 1, 34, 3); NV.c.clearRect(0, 0, 320, FH); G.NAM(NV, a.id, a.expr, a.x, a.y - 9, a.nga); datnv(p); return; }
      const im = a.khung(), dx = cf.ven[0] || (a.x < cf.khoa[0] ? 1 : -1), z = sac(im, dx, cf.ven[1]), w = im.width; if (cf.san) { const sl = kep((a.x - cf.khoa[0]) / 60, -1.3, 1.3); if (cf.guong > .1) for (let j = 0; j < 24; j++) { p.c.globalAlpha = cf.guong * 1.05 * (1 - j / 24); p.c.drawImage(im, 0, AY - 1 - j, w, 1, x - AX, y + 1 + j, w, 1); } for (let j = 0; j < AY; j++) { p.c.globalAlpha = .3 * (1 - j / (AY + 10)); p.c.drawImage(z.den, 0, AY - 1 - j, w, 1, Math.round(x - AX + j * sl * .8), Math.round(y - 1 + j * .34), w, 1); } p.c.globalAlpha = 1; }
      G.DUOI && G.DUOI(p, a, st); p.c.fillStyle = 'rgba(16,16,44,.38)'; for (const [q, u] of [[14, 0], [18, 1], [14, 2]]) p.c.fillRect(x - q / 2, y - 1 + u, q, 1); /* dừng bước thì nhún xuống một ô rồi bật lại */ NV.c.clearRect(0, 0, 320, FH); if (a.nhun > 0) { NV.c.drawImage(im, 0, AY - 10, w, im.height - AY + 10, x - AX, y - 10, w, im.height - AY + 10); NV.c.drawImage(im, 0, 0, w, AY - 9, x - AX, y - AY + 1, w, AY - 9); NV.c.globalAlpha = .4; NV.c.drawImage(z.toi, x - AX, y - AY + 1); NV.c.globalAlpha = 1; } else { NV.c.drawImage(im, x - AX, y - AY); NV.c.globalAlpha = .4; NV.c.drawImage(z.toi, x - AX, y - AY); NV.c.globalAlpha = 1; } (a.mang || a.nam) && G.TREN(NV, a, st); datnv(p); R.push([im, z.vien, x - AX, y - AY + (a.nhun > 0 ? 1 : 0)]); } });
    list.sort((a, b) => a.y - b.y).forEach(o => o.d());
    e.c.globalCompositeOperation = 'source-over'; e.c.globalAlpha = 1; e.c.clearRect(0, 0, 320, FH); if (!(r && S.id === 'hanhlang')) S.emit(e, s, t); e.c.globalAlpha = 1; if (r && r.cho) r.cho(e, t, s);
    e.c.globalCompositeOperation = 'destination-out'; for (const q of R) e.c.drawImage(q[0], q[2], q[3]); e.c.globalCompositeOperation = 'source-over'; 
    if (r && r.boke && !r.bokesau) boke(e.c, r.boke, t); if (r && r.bui) { const [x, y, w, h, col] = r.bui; for (let i = 0; i < 20; i++) { const u = (t / (11000 + hash(i, 4, 2) * 9000) + hash(i, 1, 2)) % 1; e.r(x + hash(i, 2, 2) * w + Math.sin(t / 1700 + i) * 5, y + h - u * h, 1, 1, `rgba(${col},${(.7 * Math.sin(u * 3.14)).toFixed(2)})`); } }
    for (const a of st.actors) a.top(e); if (them) them(e.c, t); return cf;
  }
  let cu = null;
  function ve(st, W, H, x0, y0, w, h, them) {
    const cf = dung(st, them), r = cf.rieng ? CF[st.scene.id] : null, t = st.t; nap('P', P.cv); nap('E', E.cv); g1.drawImage(E.cv, 0, 0, 320, FH, 0, 0, 80, 53); g2.drawImage(M1, 0, 0, 80, 53, 0, 0, 32, 21); nap('M', M1); nap('N', M2);
    if (cu !== cf.k) { cu = cf.k; const L = nho('L' + cf.k, 10, () => nung(cf)); nap('A', L.A); nap('B', L.B); nap('F', r && r.gan ? nho('F' + st.scene.id, 6, () => { const a = mk(320, FH); r.gan(a.getContext('2d')); return xop(a); }) : TRONG); const a = rgb(cf.mau[0]), b = rgb(cf.mau[1]); gl.uniform3f(U.m1, ...a); gl.uniform3f(U.m2, ...b); gl.uniform3f(U.kh, cf.khoa[0], cf.khoa[1] + 30, cf.mau[2]); gl.uniform1f(U.toi, cf.toi); }
    gl.viewport(0, 0, W, H); gl.uniform2f(U.goc, x0, y0); gl.uniform2f(U.cua, w, h); gl.uniform1f(U.bao, cf.bao && st.s.alarm ? .5 + .5 * Math.sin(t / 210) + .001 : 0); gl.uniform1f(U.cong, .9 + Math.sin(t / 700) * .06); gl.uniform1f(U.loa, muc > 1 ? 0 : 1);
    /* đêm bốn, bóng đèn chập chờn */ const d = cf.d, n = t / 90 | 0; gl.uniform1f(U.chap, d < .6 && d > .05 && !G.SANG.diu && hash(n >> 5, 3, 9) > .5 && hash(n, 1, 9) > .72 ? .42 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  /* theo dõi tốc độ: không kịp thì giảm nét, rồi bỏ loang, rồi về cách vẽ cũ */
  let dem = 0, tong_ = 0; const nhip = dt => { if (dt > 400 || G.__fast) { dem = tong_ = 0; return; } tong_ += dt; if (++dem < 100) return; const tb = tong_ / dem; dem = tong_ = 0; if (tb > 46 && muc < 3) { muc++; try { sessionStorage.setItem('dem-muot', muc); } catch (_) { } G.dispatchEvent(new Event('resize')); } };
  G.SANG = { cv, den, chuong, diu: matchMedia('(prefers-reduced-motion:reduce)').matches, dung: st => !!(st.scene && !KHONG[st.scene.id] && muc < 3 && (!G.__fast || G.__sang) && dungGL()), ve, nhip, get muc() { return muc; }, set muc(v) { muc = v; }, _: { CF, P, E, kho },
    /* ảnh 320 × 180 cùng ánh sáng, cho máy ảnh trong game */
    anh(st) { if (!this.dung(st)) return st.render(); const W = cv.width, H = cv.height; if (W < 320 || H < 180) { cv.width = 640; cv.height = 360; } ve(st, 320, 180, 0, 0, 320, 180); const o = mk(320, 180); o.getContext('2d').drawImage(cv, 0, cv.height - 180, 320, 180, 0, 0, 320, 180); return o; } };
})(window);
