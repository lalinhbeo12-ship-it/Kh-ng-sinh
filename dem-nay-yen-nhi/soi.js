/* soi.js — "Để ý": ca bệnh cho ai cũng suy luận được. Không hỏi kiến thức, chỉ cần nhìn:
   1. chạm vào đồ vật trong cảnh cận, mỗi manh mối rơi vào một hốc trên mép bàn
   2. bảng phấn vẽ một hình ảnh đời thường (bập bênh, chai nước), người chơi nối ba manh mối lại
   3. trả lời sai thì được chỉ đúng manh mối nói ngược lại. Cảnh cận vẽ ở lưới 160×90 rồi phóng đôi. */
(function (G) {
  'use strict';
  const { Px, hash } = G.PX, C = G.CAST, O = '#3A2E4A', S = G.SCENES.SCENES, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ong = C.CAST.ong; C.CAST.tu = { ...ong, id: 'tu', name: 'Bác Tư', head: C.CAST.lila.head.map((r, y) => y > 8 && y < 13 ? ong.head[10] : r), back: C.CAST.lila.back, pal: { ...ong.pal, h: '#8E8A98', H: '#B9B5C2', x: '#7C7886', b: '#6E6A78', c: '#CFE3EE', C: '#A8C4D4', t: '#CFE3EE', q: '#A8C4D4', S: '#CFE3EE', M: '#CFE3EE', B: '#A8C4D4', n: '#A8C4D4', N: '#8FAEC0' } };
  C.CAST.tu.head = ong.head.map((r, y) => y < 5 ? ['......oooooooo......', '....oohhhhhhhhoo....', '...ohhHHhhhhhhho....'.slice(0, 16) + 'o...', '..ohhhhhhhhhhhhhho..', '.ohhhhsssssssshhhho.'][y] : r); C.CAST.tu.head[2] = '...ohhHHhhhhhhho....';
  /* vẽ nhỏ rồi phóng đôi */
  const doi = (p, f) => { const q = new Px(160, 90); f(q); p.c.drawImage(q.cv, 0, 0, 320, 180); };
  const nguoi = (p, id, pose, ex, x, y, t, o) => { const fr = C.POSES[pose].fr(C.CAST[id]); let T = 0; for (const f of fr) T += f.ms; let m = t % T, i = 0; while (m >= fr[i].ms) m -= fr[i++].ms; const im = C.frame(id, pose, i, ex, { blink: t % 3900 < 130, ...(o || {}) }); p.c.drawImage(im, (x - C.ANCHOR.x) * 2, (y - C.ANCHOR.y) * 2, im.width * 2, im.height * 2); };
  const giot = (p, x, y) => { p.r(x, y, 2, 2, '#7FD0F5'); p.r(x, y + 2, 2, 3, '#BDEBFF'); };
  const gan = (q, a, b) => { q.r(0, 0, 160, 56, a); q.r(0, 40, 160, 16, b); q.r(0, 39, 160, 1, '#FFFFFF66'); q.grad(0, 56, 160, 34, ['#93A79C', '#B4C2B6']); };
  const cua = (q, x, y, sang) => { q.rbox(x, y, 32, 30, '#7C8CA4'); q.grad(x + 2, y + 2, 28, 26, sang ? ['#F7B98A', '#FFD9A0', '#FFF0C8'] : ['#10183E', '#222C66']); if (!sang) for (let i = 0; i < 9; i++) q.p(x + 3 + hash(i, 1, 3) * 26, y + 3 + hash(i, 2, 3) * 18, '#E6ECFF'); else q.ell(x + 20, y + 20, 4, 4, '#FFFBE4'); q.r(x + 15, y + 1, 2, 28, '#7C8CA4'); };
  const tuDau = (q, x, w) => { q.rbox(x, 50, w, 20, '#C98A5A'); q.r(x + 1, 51, w - 2, 2, '#E6B07C'); q.rbox(x + 4, 57, w - 8, 9, '#B87848'); q.r(x + (w >> 1) - 3, 60, 6, 2, '#F0D08A'); };
  const hopThuoc = (q, x, y, w, h, c, d) => { q.rbox(x, y, w, h, c); q.r(x + 1, y + 1, w - 2, 1, '#FFFFFF88'); q.r(x + 1, y + h - 5, w - 2, 4, d); };
  const den = (q, x, y) => { q.rbox(x, y, 15, 6, '#4B5568'); q.r(x + 1, y + 1, 13, 1, '#8A97AC'); q.rbox(x + 14, y - 1, 5, 8, '#8A97AC'); q.r(x + 6, y + 1, 3, 2, '#D8483E'); }, banh = (q, x, y) => { q.rbox(x, y, 22, 11, '#E9A23C'); q.r(x + 1, y + 1, 20, 2, '#FFD166'); q.ell(x + 7, y + 6, 3, 3, '#A8642A'); q.p(x + 6, y + 5, '#5E3418'); q.p(x + 8, y + 7, '#5E3418'); q.r(x + 13, y + 5, 7, 4, '#FFF8E8'); q.r(x + 14, y + 6, 5, 1, '#D8483E'); }, lo = (q, x, y) => { q.rbox(x + 1, y, 9, 4, '#F4F0E6'); q.rbox(x, y + 3, 11, 13, '#D98A3A'); q.r(x + 1, y + 4, 2, 11, '#F2B46A'); q.r(x + 3, y + 8, 6, 5, '#C47628'); for (const [a, b] of [[3, 13], [6, 12], [8, 13]]) q.r(x + a - 1, y + b, 2, 1, '#FFFFFF'); };

  const CANH = {
    '12': {
      am: [.90, .90, .98], L: [{ x: 214, y: 20, rx: 120, ry: 110, c: '#FFE0A8', i: .32, glow: .05 }],
      nen(p) { doi(p, q => { gan(q, '#CFDDC9', '#8FB8A6'); cua(q, 3, 12, 0); q.rbox(20, 33, 66, 36, '#A9B6CC'); q.r(22, 35, 62, 2, '#D6DEEC'); for (let i = 0; i < 6; i++) q.r(26 + i * 11, 38, 2, 18, '#8C9AB4'); q.rbox(33, 38, 40, 17, '#FFFFFF'); q.r(34, 52, 38, 2, '#D5DDEA');
        q.rbox(103, 20, 26, 18, '#FFFDF2', '#B07A4A'); for (let i = 0; i < 5; i++) { q.ell(107 + i * 4.5, 28, 1.6, 1.6, ['#F2A65A', '#E8708A', '#69AE99', '#7FB8D8', '#C49AE8'][i]); q.r(107 + i * 4.5, 30, 1, 4, '#5B5566'); } q.r(106, 23, 5, 1, '#FFD166'); tuDau(q, 92, 62);
        /* khay cơm còn nguyên */ q.rbox(94, 47, 32, 4, '#C9D2DE'); q.rbox(96, 41, 12, 7, '#FFFFFF'); q.r(97, 38, 10, 4, '#FFFFFF'); q.r(98, 37, 8, 1, '#E6ECF2'); q.r(97, 44, 10, 1, '#7FB0EE'); q.rbox(110, 43, 13, 5, '#FFFFFF'); q.r(111, 42, 11, 2, '#8AB85A'); q.r(113, 42, 4, 1, '#E8703A');
        /* hộp thuốc ba ngăn, ngăn cuối trống */ q.rbox(130, 43, 22, 8, '#7FC4E8'); for (let i = 0; i < 3; i++) { q.r(132 + i * 6.5, 45, 5, 4, i === 2 ? '#2E4A68' : '#E8F6FF'); } q.r(145, 40, 6, 3, '#BDE4F6'); }); },
      dong(p, s, t) { const r = calm ? 0 : (t / 90 | 0) % 2; nguoi(p, 'tu', 'idle', 'tired', 53 + r * .5, 62, t, { look: (t / 1700 | 0) % 2 ? 1 : -1 }); doi2(p, 22, 54, 62, 15, '#7FB0DC', '#5E8EC0'); for (let i = 0; i < 4; i++) { const u = (t / 1500 + i * .27) % 1; giot(p, 88 + [0, 34, 8, 27][i], 74 + u * 26); } },
      bang(p, s, t) { const k = s.kq ? 1 : .55 + Math.sin(t / 900) * .06, a = k * .30; const cx = 160, cy = 96, L = 58, dx = Math.cos(a) * L, dy = Math.sin(a) * L; for (let i = 0; i < 9; i++) p.r(cx - i, cy + 3 + i, i * 2 + 1, 1, '#E9E4D0'); for (const o of [0, 1]) p.line(cx - dx, cy + dy + o, cx + dx, cy - dy + o, '#FFF3D6'); const lx = cx - dx, ly = cy + dy, rx = cx + dx, ry = cy - dy; p.rbox(lx - 11, ly - 11, 22, 10, '#FF9C9C', '#FFF3D6'); p.r(lx, ly - 10, 10, 8, '#FFFFFF'); for (let x = -10; x <= 10; x += 3) { p.p(rx + x, ry - 10, '#B9E0C4'); if (Math.abs(x) < 8) p.p(rx + x, ry - 2, '#B9E0C4'); } p.p(rx - 9, ry - 6, '#B9E0C4'); p.p(rx + 9, ry - 6, '#B9E0C4'); }
    },
    ba: {
      am: [1.02, .96, .90], L: [{ x: 40, y: 40, rx: 170, ry: 130, c: '#FFD9A0', i: .30, glow: .06 }],
      nen(p) { doi(p, q => { gan(q, '#F2E2C4', '#A9CDBE'); cua(q, 3, 12, 1); q.rbox(22, 34, 70, 36, '#A9B6CC'); q.r(24, 36, 66, 2, '#D6DEEC'); /* ba cái gối */ q.rbox(30, 44, 54, 10, '#CFE0F2'); q.rbox(32, 36, 50, 10, '#FFFFFF'); q.rbox(35, 28, 44, 10, '#FFE3B8'); q.r(36, 35, 42, 1, '#E8C48C'); q.r(33, 43, 48, 1, '#D5DDEA'); q.r(31, 51, 52, 1, '#A8C0DA');
        tuDau(q, 100, 54); /* lọ dưa muối */ q.rbox(105, 32, 15, 5, '#D8483E'); q.rbox(104, 36, 17, 15, '#DCEFE4'); q.r(105, 43, 15, 7, '#C8C24A'); for (const [a, b] of [[106, 44], [111, 46], [115, 44], [108, 48], [116, 48]]) q.r(a, b, 3, 1, '#8FA03A'); q.r(105, 37, 2, 13, '#FFFFFF'); /* mũ của ông */ q.rbox(130, 44, 16, 6, '#8A6A4A'); q.rbox(126, 48, 24, 3, '#6E523A'); q.r(131, 47, 14, 1, '#4E3828'); }); },
      dong(p, s, t) { nguoi(p, 'ba', 'idle', 'smile', 57, 63, t); doi2(p, 24, 55, 66, 8, '#A9D6E4', '#84B8CC'); /* hai bàn chân ló khỏi chăn */ for (const x of [47, 61]) { p.rbox(x * 2, 124, 20, 12, '#F0CBAA'); p.r(x * 2 + 2, 126, 16, 2, '#FFE0C6'); p.r(x * 2 + 1, 130, 18, 1, '#C08A6C'); p.r(x * 2 + 1, 131, 18, 5, '#FFFFFF'); p.r(x * 2 + 1, 133, 18, 1, '#D8483E'); } },
      bang(p, s, t) { const v = '#FFF3D6', n = '#6FB8E8', nn = '#A9DCF8', w = calm ? 0 : Math.sin(t / 500), phoi = (x, y) => { p.r(x, y, 7, 10, '#FF9C9C'); p.r(x + 9, y, 7, 10, '#FF9C9C'); }; /* chai dựng */ p.rbox(94, 64, 28, 46, '#23483E', v); p.r(102, 58, 12, 7, v); p.r(104, 60, 8, 6, '#23483E'); p.r(95, 92, 26, 17, n); p.r(95, 92 + (w > 0 ? 0 : 1), 26, 1, nn); phoi(100, 72); /* chai nằm */ p.rbox(182, 78, 54, 30, '#23483E', v); p.r(175, 86, 8, 13, v); p.r(177, 88, 7, 9, '#23483E'); p.r(183, 92, 52, 15, n); p.r(183, 92 + (w > 0 ? 1 : 0), 52, 1, nn); p.r(188, 84, 13, 6, '#FF9C9C'); p.r(188, 92, 13, 6, s.kq ? '#E8566A' : '#C08AA8'); p.r(188, 90, 13, 2, n); p.r(148, 88, 10, 2, '#FFD166'); p.r(155, 85, 2, 8, '#FFD166'); p.r(157, 87, 2, 4, '#FFD166'); }
    },
    thuoc: {
      am: [.92, .92, .92], L: [{ x: 180, y: 20, rx: 170, ry: 130, c: '#FFF0C8', i: .3, glow: .05 }],
      nen(p) { doi(p, q => { gan(q, '#DCE6D2', '#7FB09A'); q.r(0, 50, 160, 40, '#B87848'); q.r(0, 50, 160, 2, '#E6B07C'); q.r(0, 52, 160, 1, '#7A4A2A'); hopThuoc(q, 54, 27, 31, 23, '#F07A3E', '#FFF8E8'); hopThuoc(q, 90, 29, 33, 21, '#3D7BD9', '#FFF8E8'); q.rbox(127, 44, 11, 6, '#F07A3E'); q.r(134, 43, 5, 3, '#7FB09A'); q.r(133, 45, 2, 1, '#FFFFFF'); q.rbox(143, 40, 11, 10, '#FFFFFF'); q.rbox(153, 42, 4, 6, '#DCE6D2'); q.r(144, 41, 9, 2, '#6B3F28'); }); for (const x of [112, 184]) { p.r(x, 92, 38, 1, '#8D8298'); p.r(x, 95, 26, 1, '#8D8298'); } },
      dong(p, s, t) { nguoi(p, 'mai', 'idle', 'tired', 28, 58, t, { look: 2 }); doi2(p, 0, 50, 52, 40, '#B87848', '#B87848', '#E6B07C'); for (let i = 0; i < 3; i++) { const u = (t / 1600 + i / 3) % 1; p.r(294 + Math.sin(u * 7 + i) * 3, 78 - u * 22, 2, 3, `rgba(255,255,255,${.5 - u * .5})`); } },
      bang(p, s, t) { const v = '#FFF3D6'; p.rbox(66, 66, 60, 22, '#C85A26', v); p.rbox(194, 66, 64, 22, '#2C5CAE', v); const o = calm ? 0 : (t / 140 | 0) % 6; for (let i = 0; i < 7; i++) { p.r(104 + i * 4, 90 + i * 1.5, 2, 2, (i + 6 - o) % 6 < 2 ? '#FFD166' : '#8FB0A4'); p.r(214 - i * 4, 90 + i * 1.5, 2, 2, (i + 6 - o) % 6 < 2 ? '#FFD166' : '#8FB0A4'); } }
    },
    tu: {
      am: [.84, .92, 1], L: [{ x: 160, y: 10, rx: 170, ry: 130, c: '#D9F4FF', i: .3, glow: .04 }],
      nen(p) { doi(p, q => { gan(q, '#BFD6DE', '#6FA3B0'); q.rbox(6, 50, 124, 40, '#B8383A'); q.r(7, 51, 122, 3, '#E86A60'); q.rbox(12, 57, 112, 11, '#9A2A30'); q.r(62, 61, 12, 3, '#E3EBEE'); banh(q, 48, 39); lo(q, 83, 34); q.rbox(104, 38, 22, 12, '#7FC4E8'); q.r(105, 39, 20, 2, '#BDE4F6'); q.rbox(110, 35, 9, 5, '#F4F8FF'); q.r(112, 33, 2, 3, '#F4F8FF'); q.r(116, 34, 2, 3, '#F4F8FF'); den(q, 14, 43); }); },
      dong(p, s, t) { const k = (t / 110 | 0) % 17 === 0 ? .15 : .42; p.c.globalAlpha = k; for (let i = 0; i < 26; i++) p.r(66 + i, 88 - i * .35, 1, 8 + i * .7, '#F2B83C'); p.c.globalAlpha = 1; nguoi(p, 'ngocanh', 'tap', 'focus', 145, 66, t, { look: -2 }); },
      bang(p) { const v = '#FFF3D6'; doi(p, q => { den(q, 42, 42); banh(q, 71, 39); lo(q, 107, 36); }); for (const x of [102, 163, 225]) for (let a = 0; a < 44; a++) { const u = a / 44 * 6.283; p.p(x + Math.cos(u) * 28, 88 + Math.sin(u) * 22, a % 4 ? v : '#23483E'); } p.p(0, 0, v); }
    }
  };
  /* chữ trong cảnh và trên bảng phấn: [chữ, tâm x, tâm y, màu, cỡ] */
  CANH['12'].cb = [['đường trong máu', 160, 72, '#FFD166'], ['thuốc', 80, 108, '#FFC9C4'], ['cơm?', 238, 74, '#B9E0C4']]; CANH.ba.cb = [['ngồi', 78, 88, '#FFF3D6'], ['nằm', 254, 93, '#FFF3D6'], ['phổi', 78, 76, '#FF9C9C', 5]];
  CANH.thuoc.cn = [['CẢM TAN', 139, 66, '#FFFFFF', 8], ['HẾT NHỨC', 213, 70, '#FFFFFF', 8]]; CANH.thuoc.cb = [['CẢM TAN', 96, 77, '#FFFFFF', 7.5], ['HẾT NHỨC', 226, 77, '#FFFFFF', 7.5], ['paracetamol', 160, 107, '#FFD166', 8]];
  /* cô Hạnh: cận mặt, phóng ba. s.lam = đang làm theo lời: cuoi | tay | noi. s.do = đã đỡ */
  { const A = C.CAST.ba.head, H = C.HANH; C.CAST.hanh = { ...C.CAST.ba, id: 'hanh', name: 'Cô Hạnh', head: H.slice(0, 9).map(r => ('.' + r + '.').replace(/G/g, 'h').replace(/g/g, 'H')).concat(A.slice(9)), pal: { ...C.CAST.ba.pal, h: '#5E5866', H: '#C8C2CC', x: '#4E4856', s: '#F3CDAE', d: '#DDAA88', p: '#EE9A8A', c: '#E7A0A8', C: '#A8455A', t: '#F4EFE2', q: '#D8CBB0', S: '#E7A0A8', M: '#E7A0A8', B: '#A8455A' } }; C.CAST.hanh.back = C.CAST.ba.back;
    const g = (ms, o) => ({ ms, b: 0, h: 0, hx: 0, L: 0, R: 0, ll: 0, lr: 0, ...o }); C.POSES.tay2 = { vn: 'Giơ hai tay', fr: () => [g(900, { L: [-3, 21, -7, 18], R: [22, 21, 26, 18] })] }; C.POSES.tay1 = { vn: 'Một tay rơi', fr: () => [g(900, { L: [-3, 21, -7, 18], R: [20, 24, 22, 28] })] }; C.POSES.om = { vn: 'Ôm đồ', fr: c => [g(c.breath / 2, { L: [1, 21, 5, 20], R: [18, 21, 14, 20] }), g(c.breath / 2, { h: 1, L: [1, 21, 5, 20], R: [18, 21, 14, 20] })] }; C.POSES.omdi = { vn: 'Ôm đồ đi', fr: c => C.POSES.walk.fr(c).map(f => ({ ...f, L: [1, 21, 5, 20], R: [18, 21, 14, 20] })) }; }
  CANH.mat = {
    am: [1, .92, .82], L: [{ x: 160, y: 30, rx: 190, ry: 150, c: '#FFCB86', i: .3, glow: .06 }],
    nen(p) { doi(p, q => { q.r(0, 0, 160, 90, '#F0DCA8'); q.noise(0, 0, 160, 44, '#E2C98F', .05, 3); q.r(0, 40, 160, 50, '#69AE99'); for (let y = 0; y < 5; y++) for (let x = 0; x < 17; x++) { const X = x * 10 - (y % 2) * 5; q.r(X, 41 + y * 9, 9, 8, hash(x, y, 7) > .82 ? '#7DBBA6' : '#5C9F8C'); q.r(X, 41 + y * 9, 9, 1, '#93CDB8'); } q.r(0, 39, 160, 1, '#3E7467'); q.rbox(116, 20, 32, 28, '#33473F', '#8A5636'); for (let i = 0; i < 3; i++) q.r(120, 27 + i * 6, 14 + i * 3, 1, '#D9E4DC'); }); },
    dong(p, s, t) { const lam = s.lam, u = (t - (s.lam0 || 0)) / 1000, pose = lam === 'tay' ? (u < .9 || s.do ? 'tay2' : 'tay1') : 'idle', im = C.frame('hanh', pose, (t / 1100 | 0) % 2, lam === 'cuoi' ? 'smile' : lam === 'noi' ? ((t / 240 | 0) % 2 ? 'shock' : 'normal') : s.do ? 'smile' : 'tired', { blink: t % 4300 < 130 }), K = 4, X = 160 - C.ANCHOR.x * K, Y = 13; p.c.drawImage(im, X, Y, im.width * K, im.height * K);
      if (!s.do) { const f = (x, y, w, h, c) => p.r(X + (10 + x) * K, Y + (9 + y) * K, w * K, h * K, c), h = C.POSES[pose].fr(C.CAST.hanh)[0].h || ((t / 1100 | 0) % 2 && pose === 'idle' ? 1 : 0), y = h; f(8, 13 + y, 6, 4, '#F3CDAE'); if (lam === 'cuoi') { f(7, 13 + y, 1, 1, '#8E2F48'); f(8, 14 + y, 3, 1, '#8E2F48'); f(11, 15 + y, 2, 1, '#8E2F48'); f(13, 16 + y, 1, 1, '#8E2F48'); } else if (lam === 'noi') { const o = (t / 240 | 0) % 2; f(8, 14 + y, 4, 1 + o, '#8E2F48'); f(12, 15 + y, 1, 1, '#8E2F48'); } else { f(8, 14 + y, 3, 1, '#8E2F48'); f(11, 15 + y, 2, 1, '#8E2F48'); } } },
    bang(p, s, t) { const v = '#FFF3D6'; p.ell(120, 88, 34, 23, v); p.ell(120, 88, 32, 21, '#C98A94'); for (const [a, b, w] of [[98, 80, 14], [102, 90, 12], [96, 98, 16], [126, 78, 16], [130, 88, 14], [126, 98, 14]]) { p.r(a, b, w, 2, '#9A5A68'); p.r(a + w - 2, b, 2, 6, '#9A5A68'); } p.r(119, 66, 2, 44, v); p.line(98, 110, 106, 88, '#D8483E'); p.line(99, 110, 107, 88, '#D8483E'); const k = (t / 400 | 0) % 2; p.r(103, 91, 6, 6, k ? '#26212E' : '#5B3A40'); p.dith(90, 72, 26, 20, '#3A2E4A', .3); const o = calm ? 0 : (t / 120 | 0) % 7; [[74], [90], [106]].forEach(([y], j) => { for (let i = 0; i < 13; i++) p.r(156 + i * 5, 88 + (y - 88) * i / 12, 2, 2, (i + 7 - o) % 7 < 2 && s.kq !== 1 ? '#FFD166' : '#6F8F84'); p.r(220, y - 1, 5, 1, '#FF9C9C'); p.r(222, y - 3, 1, 5, '#FF9C9C'); }); }
  };
  CANH.mat.cb = [['mặt', 243, 75, '#FFF3D6'], ['tay', 243, 91, '#FFF3D6'], ['lời nói', 250, 107, '#FFF3D6'], ['não', 72, 88, '#FFC9C4']];
  function doi2(p, x, y, w, h, c, d, e) { x *= 2; y *= 2; w *= 2; h *= 2; p.r(x, y, w, h, c); p.r(x, y, w, e ? 4 : 2, e || '#FFFFFF99'); if (!e) { p.r(x, y + h - 2, w, 2, d); for (let i = 1; i < 4; i++) p.r(x + i * w / 4, y + 4, 2, h - 6, d); p.r(x, y, 2, h, O); p.r(x + w - 2, y, 2, h, O); } }

  /* ---- mép bàn gỗ, ba hốc khắc chìm ---- */
  const MY = 138, HOC = [[6, 147, 100, 27], [110, 147, 100, 27], [214, 147, 100, 27]], sang = [0, 0, 0];
  function ban(p, s) {
    p.r(0, MY, 320, 42, '#8A5636'); p.r(0, MY - 1, 320, 1, O); p.r(0, MY, 320, 2, '#D09A66'); p.r(0, MY + 2, 320, 1, '#A86E46'); for (let y = MY + 4; y < 178; y += 1) for (let x = 0; x < 320; x += 4) { const h = hash(x >> 2, y, 5); if (h > .86) p.r(x, y, 4 + h * 9, 1, h > .93 ? '#9C6440' : '#7A4A2E'); }
    HOC.forEach(([x, y, w, h], i) => { const co = s.co && s.co[i]; sang[i] += ((co ? 1 : 0) - sang[i]) * .16; const a = sang[i]; p.r(x, y, w, h, '#6E4128'); p.r(x, y, w, 2, '#46281A'); p.r(x, y, 2, h, '#4E2E1E'); p.r(x, y + h, w, 1, '#C08A58'); p.r(x + w, y, 1, h + 1, '#B07A4C'); if (a > .02) { p.c.globalAlpha = a; p.r(x + 2, y + 3, w - 3, h - 4, s.cai === i ? '#FFB0A0' : '#F6DDA6'); p.r(x + 2, y + 3, w - 3, 1, '#C99A5A'); p.c.globalAlpha = 1; } });
  }
  S.soi = {
    id: 'soi', name: '', where: '', times: ['dem', 'ngay'], floor: [140, 170, 0, 320], hour: '', essence: '', years: { 1: '', 2: '', 3: '' }, spots: {},
    base(p, s) { if (s.ban) { p.r(0, 0, 320, 180, '#23483E'); p.noise(0, 0, 320, 180, '#2C5549', .10, 3); p.noise(0, 0, 320, 180, '#1D3E35', .10, 7); for (let i = 0; i < 5; i++) p.dith(hash(i, 1, 2) * 240, 46 + hash(i, 2, 2) * 70, 90, 10, '#355F52', .3); } else CANH[s.can].nen(p, s); },
    anim(p, s, t) { if (s.ban) CANH[s.can].bang(p, s, t); else CANH[s.can].dong(p, s, t); }, props() { return []; },
    light(s) { return s.ban ? { amb: [.93, .94, .95], L: [] } : { amb: CANH[s.can].am, L: CANH[s.can].L }; }, emit(p, s) { ban(p, s); }
  };

  G.SOIVE = { doi, nguoi, gan, cua, tuDau, doi2, MY };
  /* ---- lối chơi ----
     ca = { can, vat: [{x, y, ten, noi: [[ai, câu, biểu cảm], …], g: 'manh mối' }], buoc: [{ hoi, ops: [{ t, ok, m: hốc nói ngược lại, who, why }], dung: [câu…] }] }
     nho = số thứ tự manh mối mà Kina đã nhớ sẵn, kèm câu của Kina */
  G.SOI = (M, s, cho) => async (ca, o) => {
    o = o || {}; const { ui, st, $, scene, say, nar, sleep } = M, cv = $('#cv'), can = ca.vat.filter(v => v.g), co = can.map(() => null), xem = new Set(); let khong = [], hot = [];
    const oy = () => Math.max(0, 180 - Math.ceil(320 * cv.height / cv.width)), dat = () => { const y0 = oy(); for (const [e, x, y, w, h] of hot) Object.assign(e.style, { left: `calc(var(--u)*${x})`, top: `calc(var(--u)*${y - y0})`, width: `calc(var(--u)*${w})`, height: `calc(var(--u)*${h})` }); }; cho.f = dat;
    const khung = (h, p) => { ui.innerHTML = ''; hot = []; const w = document.createElement('div'); w.className = 'san soi'; const t = document.createElement('div'); t.className = 'dau'; t.innerHTML = h; if (p) { const q = document.createElement('p'); q.textContent = p; t.append(q); } w.append(t); co.forEach((g, i) => { const e = document.createElement('div'); e.className = 'manh' + (g ? '' : ' trong') + (st.s.cai === i ? ' cai' : ''); e.textContent = g || '?'; hot.push([e, ...HOC[i]]); w.append(e); }); for (const [c, x, y, m, z] of CANH[ca.can][st.s.ban ? 'cb' : 'cn'] || []) { const e = document.createElement('b'); e.className = 'chu'; e.textContent = c; e.style.color = m; e.style.fontSize = `calc(var(--u)*${z || 6.4})`; hot.push([e, x - 45, y - 6, 90, 12]); w.append(e); } ui.append(w); return w; };
    const cs = () => { st.s.co = co.map(Boolean); };
    await scene('soi', { can: ca.can, ban: 0, kq: 0, co: [0, 0, 0], cai: -1, time: o.time || 'dem', rain: 0 }, []); sang.fill(0);
    if (o.nho) { const i = o.nho[0]; await nar(o.nho[1]); co[i] = can[i].g; xem.add(ca.vat.indexOf(can[i])); cs(); s.paper(); }
    while (co.some(g => !g)) {
      const w = khung(`<h2>${ca.dau || 'Để ý xem có gì lạ'}</h2>`, ca.dau ? ca.phu : `Chạm vào thứ bạn thấy đáng chú ý. Còn ${co.filter(g => !g).length} manh mối.`), con = ca.vat.map((v, i) => i).filter(i => !xem.has(i));
      const i = await new Promise(r => { for (const k of con) { const v = ca.vat[k], e = document.createElement('button'); e.className = v.lenh ? 'tl' : 'diem'; e.setAttribute('aria-label', v.ten || v.lenh); e.innerHTML = v.lenh ? `<span>${v.lenh}</span>` : '<i></i>'; e.style.setProperty('--tre', (k * .35) + 's'); e.onclick = () => { s.tick(); r(k); }; hot.push(v.lenh ? [e, 6 + k * 104, 116, 100, 20] : [e, v.x - 23, v.y - 19, 46, 38]); w.append(e); } dat(); if (G.__pick) setTimeout(() => r(con[G.__pick('soi', con)]), 2); }); ui.innerHTML = '';
      const v = ca.vat[i]; if (v.g && o.liec && o.liec()) { await nar('LiLa liếc qua, định bước tiếp. Khoan. Nhìn lại lần nữa đã.'); continue; }
      xem.add(i); if (v.lam) { st.s.lam = v.lam; st.s.lam0 = st.t; await sleep(1700); } for (const [ai, c, e] of v.noi) await say(ai, c, { e }); if (v.g) { co[can.indexOf(v)] = v.g; cs(); s.paper(); }
    }
    st.s.lam = 0; khung(`<h2>${ca.dau || 'Để ý xem có gì lạ'}</h2>`, 'Đủ ba manh mối rồi. Thử nối lại xem.'); dat(); await sleep(1500);
    st.set({ ban: 1 }); s.tick();
    for (const b of ca.buoc) {
      st.s.kq = 0; let ops = b.ops.map((q, i) => ({ ...q, i })).sort((x, y) => ((x.i * 7 + b.hoi.length) % 5) - ((y.i * 7 + b.hoi.length) % 5)); if (o.gach) { const g = ops.find(q => !q.ok); g.k = 'Noan đã gạch'; }
      while (true) {
        const w = khung(''); const h = document.createElement('p'); h.className = 'hoi'; h.textContent = b.hoi; w.firstChild.append(h); const q = await new Promise(r => { ops.forEach((q, i) => { const e = document.createElement('button'); e.className = 'tl' + (q.k ? ' het' : ''); e.innerHTML = q.k ? `<span>${q.t}</span><small>${q.k}</small>` : `<span>${q.t}</span>`; if (q.k) e.setAttribute('aria-disabled', 'true'); e.onclick = () => q.k ? s.no() : (s.tick(), r(q)); hot.push([e, 6 + i * 104, 116, 100, 20]); w.append(e); }); dat(); if (G.__pick) setTimeout(() => { const L = ops.filter(q => !q.k); r(L[G.__pick(b.hoi, L)]); }, 2); });
        ui.innerHTML = ''; st.s.cai = -1; if (q.ok) { s.ok(); st.s.kq = 1; for (const c of b.dung) await nar(c); break; } s.no(); if (G.THUYEN) G.THUYEN.mat(5); if (q.m !== undefined) st.s.cai = q.m; await say(q.who || 'mai', q.why, { e: 'worry' }); q.k = 'Không khớp với manh mối';
      }
    }
    st.s.cai = -1; ui.innerHTML = ''; cho.f = null;
  };
})(window);
