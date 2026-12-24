/* bon5.js — lối chơi của chương năm: bốn người bốn việc, mở thuyền giấy, tìm ông trong ảnh cũ, ở lại, đẩy xe chậm, hát nốt cuối */
(function (G) {
  'use strict';
  const { Px, hash } = G.PX, C = G.CAST, S = G.SCENES.SCENES, V = G.SOIVE, O = '#3A2E4A', BON = G.BON = ['lila', 'duc', 'ngan', 'ngocanh'];
  C.CAST.cho = { ...C.CAST.thao, id: 'cho', name: 'Chị ngồi chờ', faces: null, pal: { ...C.CAST.thao.pal, h: '#6B4A38', H: '#9A6E54', x: '#5A3C2E', c: '#C98A5A', C: '#A86A40', S: '#C98A5A', M: '#C98A5A', B: '#A86A40' } };
  const MAU = { lila: ['#1F5E6E', '#3FA8A0', '#A8F0E0'], duc: ['#1F3F86', '#3D7BD9', '#BFE0FF'], ngan: ['#7A2E54', '#E26A86', '#FFD6DE'], ngocanh: ['#3E2C7E', '#7A5AC8', '#E2D2FF'] }, trong = { id: '', name: '', where: '', times: ['dem'], floor: [140, 170, 0, 320], hour: '', essence: '', years: { 1: '', 2: '', 3: '' }, spots: {}, props() { return []; }, light() { return { amb: [1, 1, 1], L: [] }; } };

  /* ================= BỐN KHUNG, BỐN NGƯỜI ================= */
  S.luc = {
    ...trong, id: 'luc', base(p) { p.r(0, 0, 320, 180, '#120E26'); },
    anim(p, s, t) {
      BON.forEach((id, i) => { const x = i * 80, m = MAU[id], on = s.ai === id, tat = (s.tat || {})[id], k = on ? Math.min(1, (t - s.tu) / 160) : 0; p.c.save(); p.c.beginPath(); p.c.rect(x + 1, 30, 78, 108); p.c.clip(); p.r(x, 30, 80, 108, tat ? '#16122C' : on ? m[1] : m[0]);
        if (!tat) for (let j = 0; j < 26; j++) { const y = 30 + hash(j, i, 31) * 108, l = 10 + hash(j, i, 32) * (on ? 46 : 16), q = (t / (on ? 260 : 1500) + hash(j, i, 33)) % 1; p.r(x + 84 - q * 130, y, l, on && j % 3 ? 2 : 1, j % 2 ? m[2] + (on ? 'AA' : '33') : m[1]); }
        if (!tat) p.ell(x + 40, 132, 26, 5, 'rgba(0,0,0,.28)'); const o = tat ? { look: 0 } : {}; V.nguoi(p, id, on ? (s.pose || 'idle') : 'idle', on ? (s.ex || 'focus') : tat ? 'sad' : 'focus', (x + 40) / 2 + (on ? Math.sin(t / 34) * .4 * (1 - k * .6) : 0), 66 - (on ? 1 : 0), t + i * 210, o); if (tat) p.r(x, 30, 80, 108, 'rgba(12,8,30,.66)'); p.c.restore(); p.r(x + 79, 30, 2, 108, '#0A0818'); if (on) { p.r(x + 1, 30, 78, 2, '#FFFFFF'); p.r(x + 1, 136, 78, 2, '#FFFFFF'); } });
    },
    emit(p, s, t) { if (s.con > 0) { p.r(60, 131, 200, 5, '#0A0818'); p.r(61, 132, 198 * s.con, 3, s.con < .3 ? '#FF6A5A' : '#FFD166'); } G.BAN(p, s.hoc); }
  };

  /* ================= CHIẾC THUYỀN LÀ MỘT TỜ GIẤY ================= */
  S.giay = {
    ...trong, id: 'giay', base(p) { p.r(0, 0, 320, 180, '#2A1E38'); p.noise(0, 0, 320, 138, '#34263F', .2, 6); for (let y = 24; y < 138; y += 22) p.r(0, y, 320, 1, '#201630'); },
    anim(p, s, t) {
      const n = s.nep || 0, G1 = '#F6F1E4', D1 = '#D9CFBC', B = '#8D8298'; if (n === 0) { const y = 92 + Math.round(Math.sin(t / 900)); for (let j = 0; j < 16; j++) p.r(104 + j * 2, y + 14 + j, 112 - j * 4, 1, j < 2 ? '#FFFFFF' : G1); for (let j = 0; j < 30; j++) p.r(160 - j, y + 14 - 30 + j, j * 2, 1, G1); for (let j = 0; j < 30; j++) p.r(160, y - 16 + j, j, 1, D1); p.r(104, y + 13, 112, 1, D1); p.line(116, y + 20, 200, y + 20, B); p.r(126, y + 24, 40, 1, B); return; }
      const K = [0, [54, 40], [54, 84], [112, 84], [168, 96]][n], [w, h] = K, x = 160 - (w >> 1), y = 86 - (h >> 1); p.r(x + 3, y + 4, w, h, 'rgba(0,0,0,.4)'); p.r(x, y, w, h, G1); for (const [a, b] of [[.25, 0], [.5, 0], [.75, 0]]) p.r(x + w * a, y, 1, h, D1); p.r(x, y + h * .5, w, 1, D1); p.r(x, y, w, 1, '#FFFFFF');
      if (n < 4) { for (let i = 0; i < h / 9 - 1; i++) p.r(x + 6, y + 7 + i * 9, w * (.4 + .4 * hash(i, n, 3)), 2, B); return; }
      p.txt('KẾT QUẢ NỘI SOI', 160, y + 1, '#8A2A28', { mid: 1 }); p.txt('Họ tên: Nguyễn Văn Đợi', x + 9, y + 20, O); p.txt('Tuổi: 74', x + 9, y + 36, O); p.r(x + 9, y + 57, 150, 1, '#B9AE98'); for (let i = 0; i < 3; i++) p.r(x + 9, y + 62 + i * 6, 146 - i * 26, 2, B); p.txt('Đề nghị: nhập viện', x + 9, y + 77, '#8A2A28');
    }, emit(p, s) { G.BAN(p, s.hoc); }
  };

  /* ================= TÌM ÔNG TRONG ẢNH CŨ ================= */
  S.anhcu = {
    ...trong, id: 'anhcu', emit() { }, base(p) { p.r(0, 0, 320, 180, '#2A1E38'); p.noise(0, 0, 320, 180, '#34263F', .2, 6); for (let y = 24; y < 180; y += 22) p.r(0, y, 320, 1, '#201630'); },
    anim(p, s, t) { const x = 67, y = 52; p.r(x - 3, y - 1, 194, 119, 'rgba(0,0,0,.45)'); p.r(x - 5, y - 4, 196, 118, '#FFFDF4'); if (s.im) p.c.drawImage(s.im, x, y, 186, 105); if (s.thay) { const [a, b] = s.thay, k = Math.min(1, (t - s.luc) / 500); for (let i = 0; i < 60 * k; i++) { const q = i / 60 * 6.283 - 1.5; p.r(x + a + Math.cos(q) * 21, y + b + Math.sin(q) * 21, 2, 2, '#D8483E'); } if (k >= 1) { p.c.imageSmoothingEnabled = false; p.r(8, 60, 54, 54, '#D8483E'); p.r(10, 62, 50, 50, '#FFFDF4'); p.c.drawImage(s.im, a - 12, b - 12, 24, 24, 11, 63, 48, 48); } } }
  };

  /* ================= SÂN VIỆN: xe lăn, cây khế ================= */
  S.san = {
    ...trong, id: 'san', times: ['ngay'],
    base(p) { V.doi(p, q => { q.grad(0, 0, 160, 40, ['#8CC4EA', '#C8E6F4', '#FFF2D6']); for (const [x, y, w] of [[12, 22, 22], [108, 19, 28]]) { q.r(x, y, w, 3, '#FFFFFF'); q.r(x + 4, y - 2, w - 10, 2, '#FFFFFF'); } q.r(0, 30, 160, 26, '#EAD8B4'); q.r(0, 30, 160, 2, '#FFF6DE'); for (let x = 6; x < 160; x += 22) { q.rbox(x, 36, 12, 12, '#8FC4DC'); q.r(x + 1, 37, 10, 2, '#DDF2FA'); } q.r(0, 55, 160, 14, '#7CBF72'); q.noise(0, 55, 160, 14, '#9AD488', .16, 4); q.r(0, 55, 160, 1, '#A8DC94'); q.r(0, 68, 160, 22, '#D8CBB4'); q.r(0, 68, 160, 1, '#F2E8D4');
        /* cây khế */ q.r(116, 34, 4, 26, '#7A5238'); q.r(117, 34, 1, 26, '#A8744A'); for (let i = 0; i < 26; i++) { const a = hash(i, 1, 9) * 6.28, r = hash(i, 2, 9); q.ell(118 + Math.cos(a) * r * 18, 25 + Math.sin(a) * r * 9, 5, 4, i % 3 ? '#3E8A5C' : '#5BAA6E'); } for (let i = 0; i < 9; i++) { const x = 104 + i * 3.4, y = 24 + hash(i, 3, 9) * 12; q.r(x, y, 2, 3, '#F2C23C'); q.p(x, y, '#FFE68A'); }
        /* ghế đá, chậu hoa */ q.rbox(20, 58, 26, 4, '#B9BDCA'); q.r(23, 62, 3, 6, '#9AA0B2'); q.r(40, 62, 3, 6, '#9AA0B2'); for (const x of [62, 72, 82]) { q.rbox(x, 60, 7, 6, '#C86B4A'); q.ell(x + 3, 57, 3, 3, '#5BAA6E'); q.p(x + 2, 56, '#FF9FB2'); q.p(x + 4, 57, '#FFD166'); } }); },
    anim(p, s, t) { const X = s.mex, y = 134; s.hx = s.hx === undefined ? X : s.hx + Math.sign(X - s.hx) * Math.min(.55, Math.abs(X - s.hx)); const x = Math.round(s.hx), di = Math.abs(X - s.hx) > .6, w = x * .21; p.r(x - 14, y - 25, 3, 19, '#5B6B78'); p.line(x - 13, y - 18, x - 20, y - 17, '#5B6B78'); G.ANHNHO(p, 'lila', di ? 'daydi' : 'day', 'smile', x - 33, y, t, { look: 2 }); p.r(x - 20, y - 18, 5, 2, '#3A3648'); p.rbox(x - 12, y - 12, 24, 5, '#3A5A8E'); G.ANHNHO(p, 'ong', 'sit', s.ex || 'smile', x + 1, y - 5, t, { look: s.look || 2 }); p.r(x - 12, y - 12, 25, 6, '#8A6AC0'); p.r(x - 12, y - 12, 25, 1, '#C4A4EC'); for (const [a, r] of [[-6, 8], [13, 4]]) { if (r > 5) for (let i = 0; i < 3; i++) { const q = w + i * 1.047, c = Math.cos(q) * (r - 1), e = Math.sin(q) * (r - 1); p.line(x + a - c, y - r + 2 - e, x + a + c, y - r + 2 + e, '#C2CCDA'); } for (let i = 0; i < 60; i++) { const q = i / 60 * 6.283; p.r(x + a + Math.cos(q) * r - .5, y - r + 2 + Math.sin(q) * r - .5, 2, 2, '#26212E'); } p.r(x + a - 1, y - r + 1, 3, 3, '#8A97AC'); } for (let i = 0; i < 5; i++) { const k = (t / 5200 + hash(i, 1, 5)) % 1; p.r(214 + i * 9 + Math.sin(k * 9 + i) * 8, 66 + k * 60, 3, 2, i % 2 ? '#7CC47F' : '#F2C23C'); } },
    light() { return { amb: [1, .98, .94], L: [{ x: 250, y: 20, rx: 220, ry: 160, c: '#FFE9B8', i: .2, glow: .04 }] }; }, emit(p, s) { G.BAN(p, s.hoc); }
  };

  /* ================= CÁI HỘP SẮT: MỌI CHIẾC THUYỀN ĐÃ ĐỔI ================= */
  const CT = [...Array(12)].map((_, i) => [46 + (i % 4) * 76, 72 + (i / 4 | 0) * 33]), CAN = { 1: '58', 4: '55', 8: '51', 10: '47' };
  S.hop = {
    ...trong, id: 'hop', base(p) { p.r(0, 0, 320, 180, '#3A2838'); for (let y = 30; y < 180; y += 22) { p.r(0, y, 320, 1, '#281A2C'); p.r(0, y + 1, 320, 1, '#4C3444'); } p.noise(0, 0, 320, 180, '#46303F', .16, 6); },
    anim(p, s, t) {
      for (const [i, b] of (s.mothuyen || []).entries()) {
        const [x, y] = CT[i]; if (b.g < 0) { const dy = Math.round(Math.sin(t / 700 + i * 1.7) * .8); p.r(x - 11, y + 9, 26, 3, 'rgba(0,0,0,.3)'); p.c.drawImage(BOAT(), x - 13, y - 11 + dy, 27, 21); continue; }
        const u = Math.min(1, (t - b.t) / 260), w = Math.round(22 + 24 * u), h = Math.round(12 + 16 * u), X = x - (w >> 1), Y = y - (h >> 1); p.r(X + 2, Y + 3, w, h, 'rgba(0,0,0,.36)'); p.r(X, Y, w, h, '#F6F1E4'); p.r(X, Y, w, 1, '#FFFFFF'); p.r(X + (w >> 1), Y, 1, h, '#DDD3C0'); p.r(X, Y + (h >> 1), w, 1, '#DDD3C0'); if (u < 1) continue;
        if (CAN[b.g]) { p.txt(CAN[b.g] + ' cân', x, y - 9, '#8A2A28', { mid: 1 }); continue; } if (b.g === 5) { p.r(X + 8, Y + 7, 30, 14, '#8D8298'); p.r(X + 9, Y + 8, 28, 12, '#F6F1E4'); p.r(X + 11, Y + 10, 24, 8, '#C9A06A'); p.r(X + 12, Y + 11, 22, 6, '#F6F1E4'); continue; }
        p.r(X + 8, Y + 4, 30, 2, '#8A2A28'); for (let k = 0; k < 3; k++) p.r(X + 5, Y + 10 + k * 4, 34 - hash(b.g, k, 3) * 14, 1, '#8D8298'); if (b.g > 6) p.line(X + 6, Y + 24, X + 30, Y + 22, '#5B6B78');
      }
    }, emit(p) { const g = p.c.createRadialGradient(160, 96, 40, 160, 100, 210); g.addColorStop(0, 'rgba(255,214,140,.10)'); g.addColorStop(1, 'rgba(12,6,24,.62)'); p.c.fillStyle = g; p.c.fillRect(0, 0, 320, 180); }
  };
  let boat = null; const BOAT = () => boat || (boat = (() => { const q = new Px(9, 7); C.boat(q, 0, 0); return q.cv; })());

  /* ================= HAI BÀN TAY ================= */
  S.tayong = {
    ...trong, id: 'tayong', base(p) { p.r(0, 0, 320, 180, '#1E2648'); },
    /* hàng nghìn ô tròn: chỉ vẽ lại khi bàn tay hoặc ánh sáng thật sự đổi */
    anim(p, s, t) { const lam = (v, n) => Math.round((v || 0) * n) / n, q = { sang: lam(s.sang, 48), tho: lam(s.tho, 4), buong: lam(s.buong, 26), siet: lam(s.siet, 2) }, k = JSON.stringify(q), N = this.nho || (this.nho = { p: new G.PX.Px(320, 180) }); if (N.k !== k) { N.k = k; this.ban(N.p, q, t); } p.c.drawImage(N.p.cv, 0, 0); },
    ban(p, s, t) {
      const g = s.sang || 0, tr = (a, b) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), f = k => Math.round((A >> k & 255) + ((B >> k & 255) - (A >> k & 255)) * g); return `rgb(${f(16)},${f(8)},${f(0)})`; }, h = Math.round((s.tho || 0) * 4), Y = 118 - h;
      /* tường, cửa sổ rạng dần */ p.r(0, 0, 320, 100, tr('#28325E', '#D9B9A8')); p.r(196, 0, 96, 78, tr('#141A3C', '#8A6A70')); for (let i = 0; i < 10; i++) p.r(199, 3 + i * 7, 90, 7, tr(['#1E2A5E', '#22306A', '#283A78', '#2E4486', '#385092', '#445E9C', '#566CA4', '#6C7CAC', '#8490B4', '#9AA2BC'][i], ['#8FB8E0', '#A4C4E4', '#BCD0E4', '#D4DCDF', '#ECE4D2', '#F8E4BE', '#FFDDA6', '#FFD290', '#FFC67E', '#FFBC72'][i])); p.r(242, 0, 4, 76, tr('#141A3C', '#8A6A70')); p.r(196, 34, 96, 3, tr('#141A3C', '#8A6A70')); p.r(192, 76, 104, 4, tr('#3A4676', '#F4DCC4'));
      /* chăn phập phồng */ for (let x = 0; x < 320; x += 2) { const u = Math.exp(-Math.pow((x - 118) / 96, 2)), y = Math.round(100 - u * (12 + h * 1.5) + Math.sin(x / 31) * 1.4); p.r(x, y, 2, 180 - y, tr('#4A6A9C', '#A9D2E8')); p.r(x, y, 2, 2, tr('#7C9CCB', '#E4F6FF')); p.r(x, y + 9, 2, 1, tr('#3E5C8C', '#94C2DC')); }
      for (const [a, b, w] of [[14, 142, 60], [60, 158, 80], [210, 146, 70], [250, 162, 56], [150, 168, 60]]) { p.r(a, b, w, 1, tr('#3A5684', '#8EBCD6')); p.r(a + 5, b + 1, w - 12, 1, tr('#5E80B2', '#C4E6F6')); }
      const D = tr('#B8948A', '#EBC3A2'), D2 = tr('#8E6E74', '#C99C7C'), D3 = tr('#CDAAA0', '#F8DAC0'), L = tr('#D2B0A8', '#FFDCC4'), L2 = tr('#A8868C', '#E8B79A'), L3 = tr('#E6CAC2', '#FFF0E4'), O1 = tr('#231E40', '#6A4650'), b = s.buong || 0, k = s.siet || 0;
      /* khối tròn nối nhau: viền, thân, mảng sáng ở trên */ const khoi = (Q, mau, toi_, sang_, vien) => { const ve = (dx, dy, dr, c) => { for (const [x0, y0, r0, x1, y1, r1] of Q) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 2)); for (let i = 0; i <= n; i++) { const u = i / n, r = r0 + (r1 - r0) * u + dr; if (r > .4) p.ell(Math.round(x0 + (x1 - x0) * u + dx), Math.round(y0 + (y1 - y0) * u + dy), Math.round(r), Math.round(r), c); } } }; if (vien) ve(0, 0, 1, vien); ve(0, 0, 0, toi_); ve(0, -1.6, -1.2, mau); if (sang_) ve(-.5, -4, -3.6, sang_); };
      p.ell(160, Y + 21, 92, 5, 'rgba(20,24,60,.24)');
      /* cánh tay ông: áo bệnh nhân kẻ sọc, cổ tay gầy */ khoi([[74, Y + 16, 8, 116, Y + 7, 8]], D, D2, D3, O1); khoi([[-14, Y + 34, 20, 70, Y + 17, 14]], tr('#7C90B8', '#E2EEF6'), tr('#62769E', '#BBD2E2'), null, O1); for (let i = 0; i < 6; i++) { const u = i / 6, x = 2 + u * 72, y = Y + 31 - u * 14, r = 17 - u * 5; for (let q = -r; q < r; q++) p.r(x + q * .18, y + q, 2, 1, tr('#5A72A2', '#9CC4DE')); }
      /* mu bàn tay ông */ khoi([[118, Y + 7, 10, 136, Y + 5, 13]], D, D2, D3, O1); for (const [x, y] of [[121, 2], [127, 9], [116, 8]]) p.r(x, Y + y, 2, 1, D2); p.line(112, Y + 4, 128, Y + 1, D2);
      /* đầu ngón tay ông ôm lấy từ phía dưới, lúc buông thì trễ xuống */ for (const [i, x] of [168, 179, 190].entries()) { const y = Y + 14 - i + Math.round(b * 5) - Math.round(k * .6); khoi([[x - 9, y + 5, 4, x, y, 4]], D, D2, D3, O1); }
      /* tay LiLa: ống tay áo trắng, mu bàn tay, bốn ngón phủ lên */ khoi([[204, Y - 1, 9, 236, Y + 6, 9]], L, L2, L3, O1); khoi([[240, Y + 7, 14, 336, Y + 30, 21]], tr('#A8B0CC', '#FFFFFF'), tr('#868EB2', '#CFD8E8'), null, O1); p.line(238, Y - 6, 235, Y + 19, tr('#868EB2', '#CFD8E8'));
      khoi([[182, Y - 2, 14, 202, Y - 1, 11]], L, L2, L3, O1); for (const [x, y, x1, y1] of [[178, 8, 152, 15], [174, 3, 144, 9], [173, -4, 141, 1], [176, -10, 145, -7]]) { khoi([[x, Y + y, 4.6, x1, Y + y1, 4]], L, L2, L3, O1); p.r(x1 - 4, Y + y1 - 1, 3, 3, tr('#E0C6C0', '#FFF4EC')); } khoi([[180, Y - 3, 11, 198, Y - 2, 9]], L, L2, L3, null); for (const y of [-9, -3, 4]) p.r(173, Y + y, 4, 1, L2);
      /* ngón cái của ông vắt lên tay LiLa; lúc buông thì trượt về */ khoi([[132, Y - 2, 5, 154 - b * 26, Y - 15 - k + b * 9, 4.4]], D, D2, D3, O1); if (b < .5) p.r(153 - b * 26, Y - 18 - k + b * 9, 4, 3, tr('#DCC0B6', '#FFE6D4'));
      /* nắng bò tới */ if (g > .05) { p.c.save(); p.c.globalCompositeOperation = 'lighter'; p.c.fillStyle = `rgba(255,196,120,${.11 * g})`; p.c.beginPath(); p.c.moveTo(200, 78); p.c.lineTo(292, 78); p.c.lineTo(292 - 60 * g, 180); p.c.lineTo(200 - 150 * g, 180); p.c.fill(); p.c.restore(); }
    },
    emit(p, s, t) { const g = p.c.createRadialGradient(160, 112, 70, 160, 112, 220); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,8,30,${.6 - .4 * (s.sang || 0)})`); p.c.fillStyle = g; p.c.fillRect(0, 0, 320, 180); for (let i = 0; i < 14; i++) { const k = (t / 9000 + hash(i, 1, 3)) % 1; if ((s.sang || 0) > .3) p.r(130 + hash(i, 2, 3) * 150, 150 - k * 110, 1, 1, `rgba(255,236,190,${.7 * Math.sin(k * 3.14) * s.sang})`); } }
  };

  G.BON5 = (M, s, am, cho) => {
    const { ui, st, $, scene, say, nar, sleep, buzz, act, set } = M, T = G.SO4(M, s, am, cho), ten = i => C.CAST[i].name;
    s.bon = async (i, to) => { const m = G.AM; if (!m.ctx) return; try { const b = m.buf.bonnot || (m.buf.bonnot = fetch('bonnot.mp3').then(r => r.arrayBuffer()).then(a => m.ctx.decodeAudioData(a))), f = await b, q = m.ctx.createBufferSource(), g = m.ctx.createGain(); q.buffer = f; g.gain.value = to || .9; q.connect(g).connect(m.out); q.start(0, i * 4, i === 4 ? 11.5 : 3.95); } catch (_) { } };
    const nut4 = f => BON.map(i => ({ t: ten(i), s: f ? f(i) : '', cls: 'mau' })), HAI = { lila: 'Tao chỉ biết chạy thôi, việc này không phải tao!', duc: 'Tay tao không làm nổi việc ấy. Đứa khác!', ngan: 'Tao đang giữ bà rồi! Đứa khác đi!', ngocanh: 'Tao không buông ra được. Đứa khác!' };
    /* bốn người bốn việc: chọn đúng đứa. Chậm quá thì đúng đứa ấy tự lao vào, không ai bỏ ai */
    T.luc = async L => {
      await scene('luc', { ai: '', tat: {}, con: 0, rain: 0 }, []);
      for (const o of L) { let xong = false; while (!xong) { if (G.__fast) { await sleep(1); xong = true; break; } st.s.ai = ''; const d = T.dung(null, o.t, nut4()), t0 = performance.now(), han = 8500; const k = await new Promise(res => { let het = false; const node = M.S.node, chay = () => { if (het) return; const u = 1 - (performance.now() - t0) / han; st.s.con = Math.max(0, u); if (M.S.node !== node) return; if (u <= 0) { het = true; return res(-1); } requestAnimationFrame(chay); }; chay(); d.e.forEach((e, i) => { e.onclick = () => { het = true; res(i); }; }); }); st.s.con = 0; ui.innerHTML = ''; if (k >= 0 && BON[k] !== o.ai) { s.no(); buzz(60); await say(BON[k], HAI[BON[k]], { e: 'worry' }); continue; } if (k < 0) await say(o.ai, 'Để tao!', { e: 'focus' }); xong = true; }
        Object.assign(st.s, { ai: o.ai, tu: st.t, pose: o.pose, ex: o.ex }); s.ok(); buzz([40, 40, 80]); if (!G.__fast) await M.shake(3); for (const [ai, t, e] of o.noi) await say(ai, t, { e: e || 'focus' }); }
      st.s.ai = ''; ui.innerHTML = '';
    };
    T.khongbiet = async (hoi, L) => { const con = new Set(BON); let cau = hoi; while (con.size) { const i = G.__fast ? BON.findIndex(b => con.has(b)) : await new Promise(res => { const d = T.dung('Chị Mai', cau, nut4(b => con.has(b) ? '' : '…')); d.e.forEach((e, i) => { if (!con.has(BON[i])) e.disabled = true; e.onclick = () => res(i); }); }), b = BON[i]; if (!con.has(b)) continue; ui.innerHTML = ''; Object.assign(st.s, { ai: b, tu: st.t, pose: 'idle', ex: 'normal' }); await say(b, L[b], { e: 'worry' }); con.delete(b); st.s.ai = ''; st.s.tat = { ...st.s.tat, [b]: 1 }; s.heart(); await sleep(500); cau = 'Tên trên giấy tờ ấy. Có đứa nào biết không?'; } cho.f = null; ui.innerHTML = ''; };
    T.motho = async cau => { await scene('giay', { nep: 0, rain: 0 }, []); for (let n = 0; n < 4; n++) { if (!G.__fast) { const d = T.dung(null, cau[n], [{ t: 'Mở một nếp' }], { hoc: [[90, 146, 140, 28]] }); await new Promise(r => { d.e[0].onclick = r; }); } ui.innerHTML = ''; s.paper(); st.s.nep = n + 1; if (n === 3) st.s.hoc = null; await sleep(n === 3 ? 2600 : 420); } cho.f = null; };
    T.tim = async L => {
      const td = e => { const a = $('#app'), r = a.getBoundingClientRect(), y0 = Math.max(0, 180 - Math.ceil(320 * $('#cv').height / $('#cv').width)); return a.style.transform.includes('rotate') ? [(e.clientY - r.top) / r.height * 320, (r.right - e.clientX) / r.height * 320 + y0] : [(e.clientX - r.left) / r.width * 320, (e.clientY - r.top) / r.width * 320 + y0]; };
      for (const [n, o] of L.entries()) { const im = await M.pic(o.src); await scene('anhcu', { im, thay: null, rain: 0 }, [], n > 0); s.paper(); if (!G.__fast) { const d = T.dung(null, n ? 'Còn tấm này?' : 'Trong ảnh này, ông ở đâu? Chạm vào ông.', []), v = document.createElement('div'); v.className = 'keo cham'; d.w.prepend(v); d.hot.push([v, 0, 0, 320, 180]); d.dat(); let sai = 0; await new Promise(res => { v.onpointerup = e => { const [x, y] = td(e); if (Math.hypot(x - 67 - o.x, y - 52 - o.y) < 23) return res(); s.no(); d.p.textContent = ++sai > 2 ? 'Nhìn ra phía sau bốn đứa. Góc trên, bên phải.' : ['Không phải chỗ ấy.', 'Đấy là bọn mình. Nhìn ra sau lưng xem.'][sai % 2]; }; }); } ui.innerHTML = ''; st.s.luc = st.t; st.s.thay = [o.x, o.y]; s.bon(n, .6); await sleep(1100); for (const [ai, t, e] of o.noi) await say(ai, t, { e }); } cho.f = null;
    };
    /* ở lại: giữ tay thì cảnh mới đi tiếp. Buông ra là mình lại đi mất */
    T.olai = async L => {
      if (G.__fast) { for (const [f] of L) f && f(); return sleep(1); } ui.innerHTML = ''; const b = document.createElement('button'), c = document.createElement('div'); b.className = 'giu'; b.innerHTML = '<i></i><span></span>'; c.className = 'olai'; b.lastChild.textContent = 'Giữ tay để ở lại thêm một chút'; ui.append(c, b); const f = b.firstChild; let u = 0, giu = false, n = -1; const bat = e => { e && e.preventDefault(); giu = true; }, tha = () => { giu = false; }, kd = e => { if (e.key === ' ' || e.key === 'Enter') bat(e); }; b.onpointerdown = bat; addEventListener('pointerup', tha); addEventListener('pointercancel', tha); addEventListener('keydown', kd); addEventListener('keyup', tha); const node = M.S.node, MOI = 4.6; let last = performance.now();
      while (u < L.length) { await new Promise(requestAnimationFrame); if (M.S.node !== node) break; const m = performance.now(), dt = Math.min(.1, (m - last) / 1000); last = m; if (giu) u += dt / MOI; else if (u > 0) b.lastChild.textContent = 'Giữ tay. Đừng đi vội.'; f.style.width = Math.min(1, u / L.length) * 100 + '%'; const k = Math.min(L.length - 1, Math.floor(u + .82)) - (u < .18 ? 1 : 0); if (k > n) { n = k; if (L[n]) { L[n][0] && L[n][0](); c.style.opacity = 0; setTimeout(() => { c.textContent = L[n][1]; c.style.opacity = 1; }, 180); } } }
      removeEventListener('pointerup', tha); removeEventListener('pointercancel', tha); removeEventListener('keydown', kd); removeEventListener('keyup', tha); b.remove(); await sleep(2600); ui.innerHTML = '';
    };
    /* đẩy xe thật chậm */
    T.dayxe = async L => { await scene('san', { time: 'ngay', mex: 56, hx: 56, rain: 0 }, []); if (G.__fast) return sleep(1); let n = 0, truoc = 0, cau = 'Đẩy từng bước. Chậm thôi.'; while (n < L.length) { const d = T.dung(null, cau, [{ t: 'Đẩy một bước' }], { hoc: [[90, 146, 140, 28]] }); await new Promise(r => { d.e[0].onclick = r; }); const m = performance.now(); if (truoc && m - truoc < 1700) { cau = ['“Từ từ thôi cháu. Tôi đang xem.”', 'Chân LiLa muốn chạy. Đợi ông một nhịp đã.', '“Có ai đuổi đâu mà vội.”'][n % 3]; s.no(); st.s.ex = 'laugh'; truoc = m; continue; } truoc = m; s.tick(); st.s.mex += 27; const o = L[n++]; cau = o[0]; st.s.ex = o[1] || 'smile'; d.p.textContent = cau; } st.s.hoc = null; ui.querySelectorAll('.tl').forEach(e => e.remove()); await sleep(3000); ui.innerHTML = ''; cho.f = null; };
    /* mở hết thuyền trong hộp. Mấy chiếc đầu tự tay mở, rồi giấy cứ thế bung ra */
    T.hop = async (tong) => {
      const n = Math.max(6, Math.min(12, tong)), TT = [0, 1, 2, 4, 7, 11, 9, 8, 10, 6, 3, 5].slice(0, n).sort((a, b) => a - b), GI = G.THUYEN.GIAY; ui.innerHTML = ''; await scene('hop', { rain: 0, mothuyen: [...Array(n)].map(() => ({ g: -1, t: 0 })) }, []); if (G.__fast) return sleep(1); const L = st.s.mothuyen; let k = 0; const d = T.dung(null, `${n} chiếc. Chạm để mở.`, []); d.p.style.fontSize = 'max(18px,calc(var(--q)*10.5))'; const v = document.createElement('div'); v.className = 'keo cham'; d.w.prepend(v); d.hot.push([v, 0, 0, 320, 180]); d.dat();
      const mo = i => { L[i].g = TT[k++]; L[i].t = st.t; s.paper(); d.p.textContent = GI[L[i].g]; }, gan = e => { const [x, y] = M.art(e); let g = -1, r = 34; L.forEach((b, i) => { const q = Math.hypot(x - CT[i][0], y - CT[i][1]); if (b.g < 0 && q < r) { r = q; g = i; } }); return g; };
      const cham = () => new Promise(res => { v.onpointerup = e => { const i = gan(e); if (i < 0) return; v.onpointerup = null; removeEventListener('keydown', kd); mo(i); res(); }; const kd = e => { if (e.key === ' ' || e.key === 'Enter') { const i = L.findIndex(b => b.g < 0); v.onpointerup = null; removeEventListener('keydown', kd); mo(i); res(); } }; addEventListener('keydown', kd); });
      while (k < Math.min(4, n - 2)) { await cham(); await sleep(450); } await sleep(1300); while (k < n - 1) { const c = L.map((b, i) => b.g < 0 ? i : -1).filter(i => i >= 0); mo(c[Math.floor(Math.random() * c.length)]); s.heart(); await sleep(Math.max(620, 1500 - k * 90)); } d.p.textContent = 'Còn một chiếc.'; await cham(); am.stop(2.5); await sleep(4200); cho.f = null; ui.innerHTML = '';
    };
    /* nắm tay. Nhịp thở thưa dần. Game không bảo lúc nào thì buông */
    T.nam = async () => {
      await scene('tayong', { rain: 0 }, []); if (G.__fast) return sleep(1); ui.innerHTML = '<div class="namt"><p class="on">Nắm tay ông.</p></div>'; const w = ui.firstChild, p = w.firstChild, node = M.S.node, CK = [3.8, 4, 4.4, 5, 6, 7.6, 10]; let g = false, i = 0, u = 0, last = performance.now(), lan = 0, het = 0, thoi = 0, hit = 0; const chu = t => { if (t) p.textContent = t; p.classList.toggle('on', !!t); };
      const bat = e => { e && e.preventDefault(); if (e && e.repeat) return; g = true; lan++; st.s.siet = 1; buzz(18); chu(''); }, tha = () => { if (!g) return; g = false; if (i < CK.length) chu('Tay ông vẫn ấm.'); }, kd = e => { if (e.key === ' ' || e.key === 'Enter') bat(e); }; w.onpointerdown = bat; w.oncontextmenu = e => e.preventDefault(); addEventListener('pointerup', tha); addEventListener('pointercancel', tha); addEventListener('keydown', kd); addEventListener('keyup', tha);
      while (M.S.node === node) {
        await new Promise(requestAnimationFrame); const m = performance.now(), dt = Math.min(.1, (m - last) / 1000); last = m;
        if (i < CK.length) { const T0 = CK[i]; if (!u) hit = 0; u += dt; const a = 1.5 + i * .12, b = 2 + i * .2; st.s.tho = u < a ? Math.sin(u / a * 1.571) : u < a + b ? Math.cos((u - a) / b * 1.571) : 0; if (!hit) { hit = 1; s.breath(1); if (g) buzz(Math.max(12, 46 - i * 5)); } if (hit === 1 && u > a) { hit = 2; s.breath(0); } st.s.sang += ((i + 1) / CK.length * .55 - st.s.sang) * dt * .12; if (u >= T0) { u = 0; if (g) i++; } if (i === CK.length) { st.s.tho = 0; am.stop(1); } continue; }
        het += dt; st.s.sang += (1 - st.s.sang) * dt * .22; if (het > 5) st.s.buong += (1 - st.s.buong) * dt * .7; if (het > 17 && g && !thoi) { thoi = 1; chu('Bà Hiền khẽ đặt tay lên tay bạn.'); } if ((!g && het > 7) || het > 40) break;
      }
      removeEventListener('pointerup', tha); removeEventListener('pointercancel', tha); removeEventListener('keydown', kd); removeEventListener('keyup', tha); chu(''); await sleep(2600); ui.innerHTML = '';
    };
    /* nốt thứ tư: im lặng, không chữ, không nút. Chạm vào đâu cũng thành tiếng, mỗi lần chạm thêm một đứa */
    T.hat = async () => {
      if (G.__fast) return sleep(1); ui.innerHTML = '<div class="nott"></div>'; const w = ui.firstChild, node = M.S.node; let n = 0, cuoi = performance.now(), goi = null; const vong = (x, y) => { const r = $('#app').getBoundingClientRect(), xoay = $('#app').style.transform.includes('rotate'), e = document.createElement('i'); e.style.left = (xoay ? y - r.top : x - r.left) + 'px'; e.style.top = (xoay ? r.right - x : y - r.top) + 'px'; w.append(e); setTimeout(() => e.remove(), 1500); };
      const hen = setInterval(() => { if (!goi && performance.now() - cuoi > 9000) { goi = document.createElement('i'); goi.className = 'goi'; w.append(goi); } }, 500);
      await new Promise(res => { const f = (x, y) => { const m = performance.now(); if (n && m - cuoi < 850 || n > 3 || M.S.node !== node) return; cuoi = m; if (goi) { goi.remove(); goi = null; } if (x !== undefined) vong(x, y); const b = BON[n++]; set(b, { expr: 'cry' }); M.emo(b, 'not', 1700); buzz(24 + n * 12); if (n < 4) s.bon(3, .2 + n * .17); else { s.bon(4, 1); removeEventListener('keydown', kd); res(); } }, kd = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) f(); } }; w.onpointerdown = e => f(e.clientX, e.clientY); addEventListener('keydown', kd); }); clearInterval(hen); await sleep(6200); ui.innerHTML = '';
    };
    return T;
  };
})(window);
