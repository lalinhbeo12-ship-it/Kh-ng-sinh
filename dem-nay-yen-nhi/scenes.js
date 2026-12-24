/* scenes.js — các bối cảnh
   Mỗi cảnh: base = nền và đồ đạc (vẽ bằng màu ban ngày), props = đồ có chiều sâu, anim = thứ chuyển động,
   light = bản đồ ánh sáng, emit = thứ tự phát sáng (vẽ sau ánh sáng). s = {time, year, rain, alarm} */
(function (G) {
  'use strict';
  const { Px, hash, bay } = G.PX, O = '#3A2E4A';
  const SKY = {
    dem: ['#0C0F2C', '#141A44', '#1F2A5E', '#2F3E7A', '#4A5A94'], binhminh: ['#2B2F6B', '#5A4A8C', '#A8628F', '#EE8D7A', '#FFC27D', '#FFE9B0'],
    ngay: ['#4C9ADB', '#6FB3E8', '#97CBF0', '#C2E2F6', '#E6F4FA'], hoanghon: ['#3A2F6E', '#7A3F7E', '#C9536F', '#F4805A', '#FFB45E', '#FFDF8A']
  };
  const TIMES = { dem: 'Đêm', binhminh: 'Bình minh', ngay: 'Ngày', hoanghon: 'Hoàng hôn' };
  const night = s => s.time === 'dem';
  function stars(p, x, y, w, h, n) { for (let i = 0; i < n; i++) { const a = x + Math.floor(hash(i, 1, 5) * w), b = y + Math.floor(hash(i, 2, 5) * h * hash(i, 3, 5)); p.p(a, b, hash(i, 4, 5) > .7 ? '#FFFFFF' : '#8E9AD0'); } }
  function cloud(p, x, y, w, c1, c2) { for (let i = 0; i < 5; i++) { const cx = x + w * (i + .5) / 5, r = 2 + hash(i, x | 0, 3) * 4 + (i === 2 ? 3 : 0); p.ell(cx, y, w / 7, r, c2); } for (let i = 0; i < 5; i++) { const cx = x + w * (i + .5) / 5, r = 1 + hash(i, x | 0, 3) * 4 + (i === 2 ? 2 : 0); p.ell(cx - 1, y - 1, w / 8, r, c1); } p.r(x, y + 2, w, 9, 'rgba(0,0,0,0)'); }
  /* dãy nhà: màu, đỉnh, chân; cửa sổ sáng trả về để phát sáng ban đêm */
  function city(p, x0, x1, ybase, hmin, hmax, wmin, wmax, col, edge, win, seed, lit) {
    let x = x0, i = 0; while (x < x1) { const w = Math.min(x1 - x, wmin + Math.floor(hash(i, seed, 1) * (wmax - wmin))), h = hmin + Math.floor(hash(i, seed, 2) * (hmax - hmin)), y = ybase - h; p.r(x, y, w, h, col); if (edge) p.r(x, y, 1, h, edge); if (hash(i, seed, 4) > .6) p.r(x + (w >> 1), y - 4, 1, 4, col); if (hash(i, seed, 5) > .7) p.r(x + 2, y - 3, 4, 3, col);
      for (let b = y + 3; b < ybase - 3; b += 4) for (let a = x + 2; a < x + w - 2; a += 3) { const q = hash(a, b, seed); if (q > 1 - win) { p.r(a, b, 1, 2, hash(a, b, 9) > .5 ? '#FFD98A' : '#FFB95E'); if (lit) lit.push([a, b]); } else if (q < .3 && edge) p.r(a, b, 1, 2, edge); } x += w; i++; }
  }
  const nightCity = s => night(s) ? ['#1A2150', '#232C62', .3] : s.time === 'ngay' ? ['#8FB2CC', '#A9C6DA', 0] : s.time === 'binhminh' ? ['#6E5488', '#86659A', .1] : ['#5F3C6C', '#7A4E80', .22];
  const tree = (p, x, y, s) => { for (let i = 0; i < 9; i++) p.ell(x + (hash(i, 1, x) - .5) * 14 * s, y - 6 * s + (hash(i, 2, x) - .5) * 12 * s, 4 * s, 3 * s, i % 3 ? '#3E8A5C' : '#5BAA6E'); };
  function plantPot(p, x, y, n) { p.rbox(x - 4, y - 7, 9, 7, '#C86B4A'); p.r(x - 3, y - 6, 7, 1, '#E08A62'); for (let i = 0; i < n; i++) { const a = -1.2 + i * 2.4 / Math.max(1, n - 1), L = 5 + n * .9; const ex = x + Math.sin(a) * L * .8, ey = y - 8 - Math.cos(a) * L; p.line(x, y - 8, ex, ey, '#3E8A5C'); p.ell(ex, ey, 2, 1, i % 2 ? '#5BAA6E' : '#7CC47F'); } }
  function clock(p, x, y, r, hh, mm, face) { p.ell(x, y, r + 1, r + 1, O); p.ell(x, y, r, r, '#D8483E'); p.ell(x, y, r - 1, r - 1, face || '#FFF8E8'); for (let i = 0; i < 12; i += 3) p.p(x + Math.round(Math.sin(i * Math.PI / 6) * (r - 2)), y - Math.round(Math.cos(i * Math.PI / 6) * (r - 2)), '#6A5E78'); const a = (hh % 12 + mm / 60) * Math.PI / 6, b = mm * Math.PI / 30; p.line(x, y, x + Math.sin(a) * (r - 5), y - Math.cos(a) * (r - 5), O); p.line(x, y, x + Math.sin(b) * (r - 3), y - Math.cos(b) * (r - 3), O); p.p(x, y, '#D8483E'); }
  function stool(p, x, y, c1, c2) { p.r(x - 6, y - 12, 13, 1, O); p.rbox(x - 6, y - 12, 13, 4, c1); p.r(x - 5, y - 11, 11, 1, c2); p.r(x - 1, y - 10, 3, 1, O); for (const a of [-5, 4]) { p.r(x + a, y - 8, 2, 8, c1); p.r(x + a - (a < 0 ? 1 : -2), y - 8, 1, 8, O); } p.r(x - 3, y - 4, 7, 1, c1); p.r(x - 5, y, 2, 1, O); p.r(x + 4, y, 2, 1, O); }
  function scribble(p, x, y, w, col, seed) { let a = x; while (a < x + w) { const n = 1 + Math.floor(hash(a, y, seed) * 4); p.r(a, y + (hash(a, y, seed + 1) > .5 ? 1 : 0), n, 1, col); if (hash(a, y, seed + 2) > .6) p.p(a, y - 1, col); a += n + 1 + (hash(a, y, seed + 3) > .75 ? 2 : 0); } }

  const BIG = { C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'], 'Ơ': ['.....##', '.###..#', '#...##.', '#...#..', '#...#..', '#...#..', '#...#..', '.###...'], M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'] };
  const big = (p, ch, x, y, col) => p.map(BIG[ch], { '#': col }, x, y + 8 - BIG[ch].length);
  /* ============ 1. QUÁN CƠM ĐÊM ============ */
  const quan = {
    id: 'quan', name: 'Quán cơm đêm', where: 'Cổng sau bệnh viện', times: ['dem', 'binhminh'], floor: [128, 172, 20, 312], hour: '02:45',
    essence: 'Vùng sáng ấm đặt cạnh phố đêm lạnh. Tương phản nóng lạnh kéo mắt về phía bàn ăn.',
    years: { 1: 'Quạt cũ, cơm 30K, mèo con, vài dòng chữ trên tường', 2: 'Quạt mới, cơm 35K, mèo lớn, chữ nhiều thêm', 3: 'Cơm 40K, mèo già, chữ kín tường' },
    spots: { lila: [146, 140], ngan: [178, 140], ngocanh: [210, 140], duc: [254, 154] }, seats: 1,
    base(p, s) {
      const Y = s.year;
      /* tường vữa */ p.r(0, 0, 320, 74, '#F0DCA8'); p.dith(0, 0, 320, 16, '#DDBF82', (a, b) => .7 - b * .8); p.noise(0, 0, 320, 74, '#E2C98F', .05, 3); for (const [a, b, w] of [[24, 60, 26], [236, 20, 20], [98, 62, 18]]) p.dith(a, b, w, 10, '#DDBF82', .35);
      /* gạch men chân tường */ p.r(0, 74, 320, 44, '#4F9484'); for (let y = 0; y < 5; y++) for (let x = 0; x < 34; x++) { const X = x * 10 + (y % 2 ? -5 : 0), v = hash(x, y, 7); p.r(X, 75 + y * 9, 9, 8, v > .85 ? '#7DBBA6' : v < .1 ? '#5C9F8C' : '#69AE99'); p.r(X, 75 + y * 9, 8, 1, '#93CDB8'); } p.r(0, 73, 320, 2, '#3E7467'); p.r(0, 116, 320, 2, '#3E7467');
      /* sàn gạch bông */ p.r(0, 118, 320, 62, '#D9B690'); for (let y = 0; y < 5; y++) for (let x = 0; x < 17; x++) { const X = x * 20 - (y % 2) * 10, YY = 118 + y * 13; p.r(X, YY, 20, 13, (x + y) % 2 ? '#CFA880' : '#DDBC97'); p.r(X, YY, 20, 1, '#B98F6A'); p.r(X, YY, 1, 13, '#B98F6A'); const c = '#B5605A'; p.r(X + 9, YY + 5, 3, 3, c); p.p(X + 10, YY + 3, c); p.p(X + 10, YY + 9, c); p.p(X + 6, YY + 6, c); p.p(X + 14, YY + 6, c); p.p(X + 3, YY + 3, '#6A8F86'); p.p(X + 17, YY + 9, '#6A8F86'); } p.dith(0, 118, 320, 7, '#A87E5C', (a, b) => .8 - b);
      /* bảng giá */ p.box(92, 14, 46, 42, '#33473F'); p.r(93, 15, 44, 1, '#8A5636'); p.r(91, 13, 48, 2, '#8A5636'); p.r(91, 55, 48, 2, '#8A5636'); big(p, 'C', 104, 20, '#FFE9B0'); big(p, 'Ơ', 111, 20, '#FFE9B0'); big(p, 'M', 120, 20, '#FFE9B0'); const g = [30, 35, 40][Y - 1]; [[0, g + 'K'], [1, (g + 5) + 'K'], [2, (g - 10) + 'K']].forEach(([i, t]) => { scribble(p, 97, 34 + i * 7, 18, '#D9E4DC', 20 + i); p.num(t, 121, 32 + i * 7, '#FFD166'); });
      /* đồng hồ */ clock(p, 156, 24, 10, ...(s.gio || [2, 45]));
      /* chữ khách viết trên tường */ const n = [3, 8, 15][Y - 1], ink = ['#7A6A8A', '#A8455A', '#3E6F9A', '#6B8A4E']; for (let i = 0; i < n; i++) scribble(p, 98 + Math.floor(hash(i, 1, 40) * 78), 60 + (i % 3) * 4, 10 + hash(i, 2, 40) * 18, ink[i % 4], 50 + i);
      /* lịch bloc */ p.box(74, 36, 14, 18, '#FFF8E8'); p.r(75, 37, 12, 4, '#D8483E'); p.num(Y === 3 ? '30' : Y === 2 ? '12' : '14', 78, 44, O); p.r(75, 51, 12, 1, '#D9C9A8');
      /* ảnh dán tường từ năm hai */ if (Y > 1) { p.box(148, 40, 17, 14, '#FFF8E8'); p.r(150, 42, 13, 8, '#6E5A7A'); p.r(152, 44, 2, 2, '#FFDCC4'); p.r(156, 44, 2, 2, '#FFDCC4'); p.r(160, 44, 2, 2, '#FFDCC4'); p.r(152, 46, 2, 4, '#fff'); p.r(156, 46, 2, 4, '#fff'); p.r(160, 46, 2, 4, '#8E5AA8'); p.p(156, 40, '#D8483E'); }
      /* tủ mát */ p.rbox(194, 44, 32, 74, '#C8D4DC'); p.r(195, 45, 30, 8, '#D8483E'); p.r(195, 45, 30, 1, '#F07A6E'); p.txt('', 0, 0, O); p.r(199, 47, 22, 1, '#FFE9B0'); p.r(202, 49, 16, 1, '#FFE9B0'); p.box(197, 55, 26, 52, '#2C4A58'); for (let r = 0; r < 4; r++) { p.r(198, 66 + r * 13, 24, 1, '#8CA6B4'); for (let i = 0; i < 6; i++) { const c = ['#D8483E', '#5BAA6E', '#F2A03D', '#E9F2F6', '#7A4A2E'][(i + r * 2) % 5]; p.r(199 + i * 4, 58 + r * 13, 2, 8, c); p.r(199 + i * 4, 57 + r * 13, 1, 1, c); p.p(199 + i * 4, 60 + r * 13, '#FFFFFF'); } } p.r(221, 74, 1, 12, '#E9F2F6'); p.r(196, 110, 28, 6, '#9FB0BB'); p.r(198, 112, 24, 1, '#7A8A96');
      /* khung cửa ra phố */ this.street(p, s);
      /* quầy kính */ p.rbox(4, 84, 84, 46, '#B4C1C9'); p.r(5, 85, 82, 2, '#E3EBEF'); p.r(5, 98, 82, 1, '#8FA0AB'); for (let i = 0; i < 3; i++) { p.r(8 + i * 27, 102, 24, 24, '#A3B2BC'); p.r(8 + i * 27, 102, 24, 1, '#CBD6DC'); p.r(30 + i * 27, 112, 1, 5, '#6E7F8B'); } p.r(4, 130, 84, 2, '#8A6A54');
    },
    street(p, s) {
      const x = 240, w = 80, S = SKY[s.time]; p.r(x - 4, 0, w + 4, 122, '#6B4A38'); p.grad(x, 12, w, 60, S.slice(0, 5)); if (night(s)) stars(p, x, 14, w, 24, 12);
      const [c, e, win] = nightCity(s); city(p, x, 320, 84, 14, 34, 9, 16, c, e, win * .7, 31);
      /* bệnh viện bên kia đường */ const hb = night(s) ? '#3E4A82' : '#C9B7B8', hd = night(s) ? '#2E386A' : '#A8939C'; p.r(262, 30, 44, 60, hb); p.r(262, 30, 2, 60, hd); p.r(258, 27, 52, 4, hd); for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) p.r(266 + i * 7, 45 + r * 8, 4, 5, hash(i, r, 12) > .45 ? '#FFE3A0' : (night(s) ? '#232C5C' : '#8D8AA8')); p.r(278, 31, 11, 11, '#FFFFFF'); p.r(282, 32, 3, 9, '#D8483E'); p.r(279, 35, 9, 3, '#D8483E');
      /* vỉa hè, lòng đường */ p.r(x, 84, w, 38, night(s) ? '#39406A' : '#8D8794'); p.r(x, 84, w, 3, night(s) ? '#565E8E' : '#B4ADB6'); p.noise(x, 88, w, 34, night(s) ? '#444C7A' : '#9B95A2', .12, 8); for (let i = 0; i < 4; i++) p.r(x + 4 + i * 22, 101, 12, 2, '#C9C2A4');
      /* cột đèn, dây điện */ p.r(252, 20, 2, 66, '#2A2740'); p.r(252, 20, 12, 1, '#2A2740'); p.r(261, 21, 5, 2, '#FFE9B0'); p.line(240, 24, 320, 17, '#1D1B33'); p.line(240, 28, 320, 23, '#1D1B33'); p.line(240, 31, 320, 27, '#1D1B33');
      /* xe máy */ const mx = 288, my = 116; p.ell(mx, my, 5, 5, '#1D1B2B'); p.ell(mx, my, 2, 2, '#8A8FA6'); p.ell(mx + 20, my, 5, 5, '#1D1B2B'); p.ell(mx + 20, my, 2, 2, '#8A8FA6'); p.r(mx + 2, my - 8, 16, 5, '#B8322E'); p.r(mx + 8, my - 11, 12, 3, '#26212E'); p.line(mx, my - 3, mx - 2, my - 14, '#8A8FA6'); p.r(mx - 5, my - 15, 6, 2, '#26212E'); p.r(mx - 3, my - 12, 3, 3, '#FFE9B0'); p.r(mx + 3, my - 5, 12, 3, '#7E2420');
      /* cửa cuốn + khung */ p.r(x - 4, 0, w + 4, 13, '#7D8C94'); for (let i = 0; i < 6; i++) p.r(x - 4, i * 2 + 1, w + 4, 1, '#A7B4BA'); p.r(x - 4, 12, w + 4, 2, O); p.r(x - 6, 0, 6, 122, '#8A5636'); p.r(x - 5, 0, 1, 122, '#B47A50'); p.r(x - 1, 0, 1, 122, O);
    },
    anim(p, s, t) {
      if (s.rain) { p.c.fillStyle = '#9FB4E8'; for (let i = 0; i < 34; i++) { const a = 241 + hash(i, 1, 60) * 78, b = 14 + (hash(i, 2, 60) * 100 + t * .16) % 104; p.c.fillRect(a | 0, b | 0, 1, 4); } for (let i = 0; i < 7; i++) { const k = (t / 130 + i * 3) % 9; if (k < 3) p.r(243 + hash(i, (t / 1170 + i / 3) | 0, 61) * 72, 94 + hash(i, 3, 62) * 24, 1 + k, 1, '#C3D2F6'); } }
      /* quạt */ const fx = 210, fy = 28; if (s.year === 1) { p.ell(fx, fy, 10, 10, '#7C8878'); p.ell(fx, fy, 8, 8, '#E8DDBF'); } else { p.ell(fx, fy, 10, 10, '#3D7BD9'); p.ell(fx, fy, 8, 8, '#F4F8FB'); } const a = t / (s.year === 1 ? 190 : 70); for (let i = 0; i < 3; i++) { const q = a + i * 2.094; for (let r = 1; r < 7; r++) for (let k = -1; k < 2; k++) p.p(fx + Math.cos(q + k * .16) * r, fy + Math.sin(q + k * .16) * r, s.year === 1 ? '#8B9A86' : '#8FBBEA'); } p.ell(fx, fy, 1, 1, O); p.r(fx - 1, fy + 10, 3, 5, O); if (s.year === 1) { p.p(fx - 6, fy + 6, '#B5764A'); p.p(fx + 7, fy - 3, '#B5764A'); }
      /* cô chủ quán sau quầy */ if (!s.vang) G.CAST.hanh(p, 42, 74, t);
      /* tủ kính */ const x0 = 6, y0 = 67; p.r(x0, y0 + 16, 80, 2, '#C8D4DC'); const food = [['#8E4E2E', '#B5683C', '#F4D9A8'], ['#F6E7B4', '#FFFFFF', '#F2B53D'], ['#3E8A4C', '#5BAA5E', '#8CCB72'], ['#D8703A', '#E9935A', '#FFD9A0'], ['#E9C46A', '#F2DA94', '#C79A3E']]; for (let i = 0; i < 5; i++) { const x = x0 + 2 + i * 16; p.r(x, y0 + 12, 13, 5, '#8FA0AB'); p.r(x + 1, y0 + 9, 11, 5, food[i][0]); for (let k = 0; k < 7; k++) p.r(x + 1 + ((k * 5) % 10), y0 + 9 + (k % 4), 2, 1, food[i][1 + k % 2]); }
      p.c.fillStyle = 'rgba(214,240,246,.22)'; p.c.fillRect(x0, y0 + 2, 80, 14); p.r(x0, y0, 80, 2, '#DCE6EC'); p.r(x0, y0 + 2, 1, 15, '#E9F4F8'); p.r(x0 + 79, y0 + 2, 1, 15, '#8FA0AB'); p.c.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 14; i++) p.c.fillRect(x0 + 10 + i, y0 + 15 - i, 2, 1);
      /* nồi cơm + hơi */ p.rbox(70, 68, 18, 16, '#DCE4E8'); p.r(71, 69, 16, 3, '#FFFFFF'); p.r(71, 79, 16, 2, '#D8483E'); p.r(77, 65, 4, 3, O); p.r(74, 75, 3, 2, '#F2A03D');
      for (let i = 0; i < 6; i++) { const k = ((t / 1900) + i / 6) % 1; p.c.fillStyle = `rgba(255,255,255,${.5 * (1 - k)})`; const sx = 79 + Math.sin(k * 6 + i) * 3; p.c.fillRect(sx | 0, 64 - k * 26 | 0, 2 + (k * 3 | 0), 2); }
    },
    props(s) {
      return [
        { y: 147.5, draw: (p, t, st) => {       /* bàn inox, che chân người ngồi */
          for (const x of [146, 178, 210]) { stool(p, x, 159, '#C9443B', '#E8665C'); if (st && st.actors.some(a => Math.abs(a.x - x) < 9 && a.y < 147 && !a.to && a.pose !== 'walk' && a.pose !== 'cheer')) for (const d of [-5, 1]) { p.r(x + d, 144, 5, 11, O); p.r(x + d + 1, 144, 3, 10, '#4A5070'); p.r(x + d, 154, 6, 3, O); p.r(x + d + 1, 154, 4, 2, '#26212E'); } }
          p.r(122, 137, 112, 1, O); p.rbox(121, 137, 114, 7, '#D5DFE4'); p.r(122, 138, 112, 2, '#F3F8FA'); p.r(122, 142, 112, 1, '#9FB0BB'); for (const x of [126, 228]) { p.r(x, 144, 3, 19, '#9FB0BB'); p.r(x, 144, 1, 19, '#D5DFE4'); p.r(x + 3, 144, 1, 19, O); p.r(x - 1, 144, 1, 19, O); } p.r(129, 155, 99, 2, '#8494A0');
          for (const x of [146, 178, 210]) { p.ell(x, 136, 8, 2, O); p.ell(x, 135, 7, 2, '#FFFFFF'); p.ell(x - 1, 134, 4, 1, '#FFF3D6'); p.r(x + 1, 133, 4, 2, '#A85A34'); p.r(x - 5, 134, 3, 1, '#5BAA5E'); p.p(x + 2, 132, '#D98A5A'); for (let i = 0; i < 2; i++) { const k = ((t / 1500) + i / 2 + x * .1) % 1; p.c.fillStyle = `rgba(255,255,255,${.45 * (1 - k)})`; p.c.fillRect(x - 2 + i * 4 + Math.sin(k * 5) * 2 | 0, 131 - k * 11 | 0, 1, 3); } }
          p.rbox(160, 127, 6, 10, '#D8483E'); for (let i = 0; i < 4; i++) p.r(161 + i, 121 + i % 2, 1, 6, '#C89A62'); p.r(193, 126, 4, 11, '#8A4A22'); p.r(194, 124, 2, 2, '#D8483E'); p.r(193, 129, 4, 3, '#FFE9B0'); p.rbox(225, 130, 7, 7, '#FFF0F2'); p.p(228, 131, '#E8A9B4'); } },
        { y: 170, draw: p => stool(p, 214, 176, '#3D7BD9', '#7FB0EE') }, { y: 158, draw: p => stool(p, 296, 160, '#D8483E', '#F07A6E') },
        { y: 160, draw: (p, t) => G.CAST.cat(p, s.year, 98, 164, t) }
      ];
    },
    light(s) {
      const a = night(s) ? [.46, .43, .6] : [.66, .6, .68]; return { amb: a, L: [
        { x: 178, y: 58, rx: 168, ry: 140, c: '#FFCB86', i: .86, glow: .08 }, { x: 46, y: 60, rx: 92, ry: 74, c: '#FFD9A0', i: .5, glow: .06 }, { x: 210, y: 80, rx: 34, ry: 52, c: '#BFEFFF', i: .32, glow: .1 },
        { x: 264, y: 22, rx: 40, ry: 104, c: '#FFD98A', i: night(s) ? .5 : .1, cone: 1, glow: night(s) ? .14 : 0 }, ...(night(s) ? [] : [{ x: 300, y: 70, rx: 150, ry: 120, c: '#FFAF80', i: .55, glow: .1 }])] };
    },
    emit(p, s, t) {
      /* đèn chao trên bàn */ const on = !(((t / 90) | 0) % 97 === 3); p.r(178, 0, 1, 40, '#2A2233'); p.r(173, 40, 11, 1, O); p.r(171, 41, 15, 2, '#2F6B5E'); p.r(169, 43, 19, 2, '#3F8574'); p.r(168, 45, 21, 1, O); p.r(175, 46, 7, 3, on ? '#FFF6D0' : '#C9A860'); p.r(176, 49, 5, 1, on ? '#FFE08A' : '#8A7040');
      /* đèn tuýp quầy */ p.r(18, 26, 54, 3, '#6E6A78'); p.r(20, 29, 50, 2, '#FFF6DC');
      if (night(s)) { for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) if (hash(i, r, 12) > .45 && !(hash(i, r, (t / 5000) | 0) > .93)) p.r(266 + i * 7, 45 + r * 8, 4, 5, '#FFE3A0'); p.r(282, 32, 3, 9, '#FF5A4E'); p.r(279, 35, 9, 3, '#FF5A4E'); p.r(261, 21, 5, 2, '#FFF3C4'); }
      /* hộp đèn CƠM ngoài cửa */ const f = (t / 60 | 0) % 53 < 2; p.box(240, 40, 14, 40, f ? '#8A2A28' : '#E0483C'); ['C', 'Ơ', 'M'].forEach((c, i) => big(p, c, 244, 42 + i * 12, f ? '#C98A5A' : '#FFF3C4'));
    }
  };

  /* ============ 2. PHÒNG TRỰC ============ */
  const phongtruc = {
    id: 'phongtruc', name: 'Phòng trực', where: 'Tầng 3, khoa Hồi sức', times: ['dem', 'binhminh', 'ngay', 'hoanghon'], floor: [132, 172, 14, 306], hour: '18:40',
    essence: 'Vệt sáng cửa sổ chia phòng làm hai nửa. Thời gian hiện lên ở đồ vật: cây lớn, giấy nhớ nhiều dần.',
    years: { 1: 'Phòng còn trống, cây mới nảy', 2: 'Giấy nhớ kín bảng, mì gói chất đống', 3: 'Cây lớn, thùng đồ xếp cạnh bàn' },
    spots: { lila: [128, 150], ngan: [196, 146], ngocanh: [226, 158], duc: [160, 160] },
    base(p, s) {
      const Y = s.year; p.r(0, 0, 320, 122, '#CFE0D6'); p.dith(0, 0, 320, 18, '#B3CBC1', (a, b) => .8 - b); p.r(0, 84, 320, 38, '#8FB7AE'); p.r(0, 82, 320, 3, '#6E988F'); p.r(0, 82, 320, 1, '#B9D6CD'); p.noise(0, 4, 320, 78, '#C2D6CB', .04, 2); p.r(0, 118, 320, 5, '#5F857D'); p.r(0, 118, 320, 1, '#7FA59C');
      p.r(0, 123, 320, 57, '#D8C6A6'); for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) { const X = x * 40 - (y % 2) * 20; p.r(X, 123 + y * 12, 39, 11, hash(x, y, 4) > .5 ? '#DECDAE' : '#D3C09E'); p.r(X, 123 + y * 12, 39, 1, '#E9DCC2'); } p.dith(0, 123, 320, 6, '#A8926F', (a, b) => .8 - b);
      /* cửa sổ */ const wx = 116, wy = 16, ww = 76, wh = 52; p.rbox(wx - 4, wy - 4, ww + 8, wh + 8, '#8A6A54'); p.r(wx - 3, wy - 3, ww + 6, 1, '#B48C6C'); p.grad(wx, wy, ww, wh, SKY[s.time]); if (night(s)) { stars(p, wx, wy, ww, 26, 16); p.ell(wx + 58, wy + 11, 5, 5, '#FFF3D0'); p.ell(wx + 60, wy + 10, 4, 4, '#1C2553'); } else if (s.time !== 'ngay') p.ell(wx + 24, wy + 34, 7, 7, '#FFF3C4'); else { cloud(p, wx + 6, wy + 14, 26, '#FFFFFF', '#D8ECF8'); cloud(p, wx + 42, wy + 22, 28, '#FFFFFF', '#D8ECF8'); }
      const [c, e, w] = nightCity(s); p.c.save(); p.c.beginPath(); p.c.rect(wx, wy, ww, wh); p.c.clip(); city(p, wx, wx + ww, wy + wh, 10, 26, 7, 13, c, e, w, 77); p.c.restore(); p.r(wx + 37, wy, 2, wh, '#8A6A54'); p.r(wx, wy + 24, ww, 2, '#8A6A54'); p.r(wx - 6, wy + wh + 3, ww + 12, 4, '#B48C6C'); p.r(wx - 6, wy + wh + 7, ww + 12, 1, O);
      /* rèm */ for (const [x, d] of [[wx - 12, 1], [wx + ww - 2, -1]]) { p.r(x, wy - 8, 15, wh + 14, '#E9A44C'); for (let i = 0; i < 4; i++) p.r(x + 1 + i * 4, wy - 8, 1, wh + 14, '#C97F32'); for (let i = 0; i < 3; i++) p.r(x + 3 + i * 4, wy - 6, 1, wh + 10, '#F6C27A'); p.r(x, wy + wh + 5, 15, 1, '#A8642A'); } p.r(wx - 16, wy - 10, ww + 34, 2, '#6B4A38');
      /* giường tầng */ const F = '#6F7F9C', f2 = '#94A4C0', bl = ['#E86A8A', '#4A9CF0']; for (const [y, c] of [[52, bl[0]], [98, bl[1]]]) { p.r(8, y, 82, 5, F); p.r(8, y, 82, 1, f2); p.rbox(10, y - 9, 78, 10, '#F4F0E6'); p.rbox(34, y - 11, 54, 12, c); p.r(35, y - 10, 52, 2, c === bl[0] ? '#F596AC' : '#86C0F8'); for (let i = 0; i < 6; i++) p.r(40 + i * 8, y - 7, 1, 6, c === bl[0] ? '#C24A6C' : '#2C72C4'); p.rbox(13, y - 14, 18, 7, '#FFFFFF'); p.r(14, y - 9, 16, 1, '#D2DBEA'); } for (const x of [6, 88]) { p.r(x, 26, 4, 104, F); p.r(x, 26, 1, 104, f2); p.r(x + 4, 26, 1, 104, O); p.r(x, 24, 4, 2, '#4A5670'); } p.r(8, 34, 82, 2, F); for (let i = 0; i < 4; i++) p.r(80, 60 + i * 9, 9, 2, f2); p.r(79, 56, 1, 42, F); p.dith(10, 103, 78, 24, '#4F6F68', .55); p.rbox(20, 113, 30, 14, '#B9875A'); p.r(21, 114, 28, 2, '#D6A574'); p.r(33, 118, 4, 3, '#6B4A38');
      /* bảng lịch trực */ p.box(206, 14, 72, 48, '#F7FAFA', '#8494A0'); p.r(207, 15, 70, 1, '#FFFFFF'); p.txt('LỊCH TRỰC', 242, 13, '#3E5F9A', { mid: 1 }); for (let i = 0; i < 6; i++) p.r(210 + i * 11, 30, 1, 28, '#B9C6D0'); for (let i = 0; i < 5; i++) p.r(210, 30 + i * 7, 56, 1, '#B9C6D0'); const mg = ['#2BA59E', '#4A9CF0', '#E86A8A', '#C4A4EC']; for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) if (hash(i, r, 90 + Y) > .22) p.r(213 + i * 11, 32 + r * 7, 5, 4, mg[Math.floor(hash(i, r, 91 + Y) * 4)]); p.r(268, 36, 6, 1, '#D8483E'); p.r(268, 40, 5, 1, '#D8483E'); p.r(226, 62, 12, 2, '#8494A0');
      const notes = [2, 9, 6][Y - 1]; for (let i = 0; i < notes; i++) { const x = 282 + (i % 3) * 9, y = 18 + Math.floor(i / 3) * 10; p.r(x, y, 7, 7, ['#FFD166', '#FF9FB2', '#9EDBC0'][i % 3]); scribble(p, x + 1, y + 2, 4, '#6A5E78', i); p.r(x + 1, y + 5, 3, 1, '#6A5E78'); }
      /* bàn */ p.rbox(206, 92, 104, 6, '#C58A5C'); p.r(207, 93, 102, 1, '#E3AE7E'); p.r(210, 98, 4, 32, '#8A5636'); p.r(302, 98, 4, 32, '#8A5636'); p.rbox(270, 98, 32, 28, '#B47A50'); for (let i = 0; i < 2; i++) { p.r(272, 101 + i * 12, 28, 10, '#C58A5C'); p.r(284, 105 + i * 12, 5, 1, O); } p.dith(214, 98, 56, 24, '#4F6F68', .5);
      p.rbox(222, 66, 34, 23, '#3B3A48'); p.r(236, 89, 6, 3, '#3B3A48'); p.r(231, 91, 16, 1, '#26212E'); p.r(224, 89, 1, 1, O); p.r(228, 94, 22, 2, '#E9EEF4');
      /* đèn bàn, sách, cốc, mì */ p.r(296, 90, 10, 2, '#D8483E'); p.line(301, 89, 296, 78, '#8A2A28'); p.line(296, 78, 290, 74, '#8A2A28'); p.r(284, 72, 9, 4, '#D8483E'); p.r(283, 76, 11, 1, O); ['#3E6F9A', '#A8455A', '#5BAA6E', '#E9A44C'].slice(0, Y + 1).forEach((c, i) => { p.r(262, 88 - i * 4, 18 - i, 4, c); p.r(262, 88 - i * 4, 18 - i, 1, '#FFFFFF55'); p.r(278 - i, 89 - i * 4, 1, 2, '#F4E9D0'); }); p.rbox(212, 85, 7, 7, '#FFFFFF'); p.r(214, 87, 2, 2, '#D8483E'); if (Y > 1) for (let i = 0; i < 5; i++) { p.rbox(280 + (i % 3) * 9 - (i > 2 ? -4 : 0), 119 - (i > 2 ? 9 : 0), 8, 9, i % 2 ? '#F2A03D' : '#D8483E'); p.r(281 + (i % 3) * 9 - (i > 2 ? -4 : 0), 121 - (i > 2 ? 9 : 0), 6, 2, '#FFF3D6'); }
      /* móc áo blouse */ p.r(94, 38, 18, 2, '#8A5636'); p.r(100, 40, 1, 3, O); p.rbox(95, 42, 12, 32, '#FFFFFF'); p.r(100, 44, 1, 28, '#D2DBEA'); p.r(96, 60, 4, 5, '#E4EAF3'); p.r(95, 46, 1, 24, '#D2DBEA');
      /* cây con trên bậu cửa */ plantPot(p, 180, 71, [2, 4, 7][Y - 1]);
      /* thảm, dép */ p.rbox(112, 146, 84, 24, '#A8455A'); p.r(114, 148, 80, 20, '#C25F6E'); for (let i = 0; i < 10; i++) { p.r(118 + i * 8, 151, 4, 1, '#F2C98A'); p.r(114 + i * 8, 165, 4, 1, '#F2C98A'); } p.ell(154, 158, 14, 5, '#D67C84'); p.ell(154, 158, 9, 3, '#F2C98A');
      if (Y === 3) { p.rbox(284, 112, 28, 20, '#C99A66'); p.r(285, 113, 26, 2, '#E3BC8C'); p.r(296, 112, 4, 20, '#E9DCB8'); p.rbox(290, 100, 20, 13, '#C99A66'); p.r(298, 100, 3, 13, '#E9DCB8'); }
    },
    anim(p, s, t) { if (night(s) && (t / 700 | 0) % 2) p.p(138, 22, '#FFFFFF'); const x = 98; for (const [a, b] of [[x, 126], [x + 9, 128]]) { p.r(a, b, 7, 3, '#2C5E9E'); p.r(a, b, 6, 2, '#5CA4EE'); p.r(a + 1, b, 3, 1, '#A4D0FF'); } },
    props(s) { return [...(s.banh ? [{ y: 100, draw: (p, t) => { const x = 252, y = 92; p.ell(x, y, 9, 2, '#FFFFFF'); p.r(x - 6, y - 7, 13, 7, O); p.r(x - 5, y - 6, 11, 5, '#F2C98A'); p.r(x - 5, y - 7, 11, 3, '#FFF3E4'); for (let i = 0; i < 4; i++) p.p(x - 4 + i * 3, y - 6, '#E8426A'); p.r(x, y - 12, 1, 5, '#8AC8E0'); if (s.banh === 1) { const k = (t / 160 | 0) % 2; p.r(x, y - 15 - k, 1, 2 + k, '#FFB03A'); p.p(x, y - 14, '#FFF6C0'); } else if (s.banh === 2) for (let i = 0; i < 4; i++) { const u = ((t / 1600) + i / 4) % 1; p.r(x + Math.sin(u * 7) * 2, y - 13 - u * 14, 1, 2, `rgba(230,230,240,${.7 * (1 - u)})`); } } }] : []), ...(s.chonggiay ? [{ y: 153, draw: p => { for (let i = 0; i < 8; i++) { const d = [0, 1, 0, -1, 0, 1, 0, -1][i]; p.r(229 + d, 150 - i * 4, 21, 4, O); p.r(230 + d, 150 - i * 4, 19, 3, i % 3 ? '#FFFFFF' : '#FFE9B0'); p.r(232 + d, 151 - i * 4, 9, 1, '#B4BFD0'); } } }] : [])]; },
    light(s) {
      const n = night(s), sky = { dem: ['#6F86E0', .42], binhminh: ['#FFB38A', .72], ngay: ['#FFF6E0', .6], hoanghon: ['#FF8A5E', .72] }[s.time], amb = { dem: [.36, .38, .6], binhminh: [.56, .5, .66], ngay: [.86, .88, .92], hoanghon: [.6, .46, .58] }[s.time];
      return { amb, L: [{ x: 154, y: 40, rx: 130, ry: 90, c: sky[0], i: sky[1] * .5, glow: .06 }, { x: 154, y: 70, rx: 40, rx2: 70, ry: 106, sx: s.time === 'hoanghon' ? -40 : 40, beam: 1, c: sky[0], i: sky[1] * .62, glow: .07 }, ...(s.time === 'ngay' ? [] : [{ x: 288, y: 76, rx: 88, ry: 72, c: '#FFC070', i: n ? .85 : .5, glow: .22 }, { x: 239, y: 78, rx: 46, ry: 40, c: '#7FD8FF', i: .4, glow: .12 }])] };
    },
    emit(p, s, t) {
      p.r(224, 68, 30, 18, '#16324A'); for (let i = 0; i < 5; i++) p.r(226, 71 + i * 3, 6 + hash(i, (t / 2600) | 0, 6) * 18, 1, i === 1 ? '#FFD166' : '#7FD8FF'); if ((t / 500 | 0) % 2) p.r(248, 83, 2, 1, '#FFFFFF'); if (s.time !== 'ngay') { p.r(285, 76, 7, 2, '#FFF3C4'); }
      if (night(s)) { p.c.save(); p.c.beginPath(); p.c.rect(116, 16, 76, 52); p.c.clip(); p.ell(174, 27, 5, 5, '#FFF3D0'); p.ell(176, 26, 4, 4, '#151C48'); p.c.restore(); }
    }
  };

  /* ============ 3. PHÒNG HỒI SỨC ============ */
  const hoisuc = {
    id: 'hoisuc', name: 'Phòng hồi sức', where: 'Khoa Hồi sức', times: ['dem', 'ngay'], floor: [140, 174, 14, 306], hour: '23:52',
    essence: 'Màu lạnh, ánh sáng dồn hết vào giường, xung quanh tối đi. Mắt người xem không có chỗ nào khác để nhìn.',
    years: { 1: 'Cảnh này chưa đổi theo năm', 2: 'Cảnh này chưa đổi theo năm', 3: 'Cảnh này chưa đổi theo năm' },
    spots: { lila: [120, 160], ngan: [262, 158], ngocanh: [84, 156], duc: [206, 164] },
    base(p, s) {
      p.r(0, 0, 320, 116, '#CBE3E2'); p.dith(0, 0, 320, 20, '#A9CBCB', (a, b) => .8 - b); p.r(0, 78, 320, 38, '#A8CFCD'); p.r(0, 76, 320, 3, '#3F8F8C'); p.r(0, 76, 320, 1, '#7CC0BC'); for (let i = 0; i < 9; i++) p.r(i * 40 + 20, 0, 1, 76, '#B9D6D5'); p.r(0, 113, 320, 4, '#4F7F85'); p.r(0, 113, 320, 1, '#7FB0B4');
      p.r(0, 117, 320, 63, '#B4CBD2'); p.grad(0, 117, 320, 63, ['#9DB9C3', '#B9D0D7', '#C6DAE0']); for (let y = 0; y < 5; y++) p.r(0, 119 + y * y * 3, 320, 1, '#A3BDC7'); for (let i = -6; i < 12; i++) p.line(160 + (i - 3) * 26, 117, 160 + (i - 3) * 60, 180, '#A3BDC7');
      /* kính nhìn ra hành lang */ p.rbox(108, 14, 84, 44, '#5E8A94'); p.grad(111, 17, 78, 38, night(s) ? ['#26365E', '#34507A', '#4A6E8E'] : ['#D9F0F2', '#C2E2E8', '#A9D0D8']); p.r(149, 14, 2, 44, '#5E8A94'); for (let i = 0; i < 9; i++) p.r(111, 19 + i * 4, 78, 1, night(s) ? '#1F2E52' : '#EAF7F8'); p.r(126, 34, 8, 21, night(s) ? '#1C2A4A' : '#8FB4C0'); p.ell(130, 31, 3, 3, night(s) ? '#1C2A4A' : '#8FB4C0');
      /* bảng khí đầu giường */ p.rbox(94, 62, 112, 12, '#E9F2F4'); p.r(95, 63, 110, 1, '#FFFFFF'); [['#4F9A5E', 104], ['#E9C23C', 118], ['#3D7BD9', 132]].forEach(([c, x]) => { p.ell(x, 68, 3, 3, O); p.ell(x, 68, 2, 2, c); }); for (let i = 0; i < 4; i++) { p.r(150 + i * 12, 66, 7, 5, '#C2D2D8'); p.p(152 + i * 12, 68, O); p.p(154 + i * 12, 68, O); }
      /* rèm */ p.r(0, 8, 74, 2, '#7F98A4'); for (let i = 0; i < 9; i++) { const x = i * 5; p.r(x, 10, 5, 116, i % 2 ? '#4FA8A0' : '#6EC0B6'); p.r(x, 10, 1, 116, '#8AD2C8'); p.p(x + 2, 9, '#E9F2F4'); } p.r(45, 10, 1, 116, O); p.r(0, 126, 46, 1, '#2F7A74');
      /* máy thở */ const v = 58; p.rbox(v, 52, 24, 20, '#E4ECF0'); p.r(v + 1, 53, 22, 1, '#FFFFFF'); p.box(v + 3, 55, 18, 12, '#12283A'); p.r(v + 4, 69, 2, 1, '#4F9A5E'); p.r(v + 8, 69, 2, 1, '#E9C23C'); p.rbox(v + 2, 72, 20, 38, '#B9C9D2'); p.r(v + 3, 73, 18, 1, '#DCE6EC'); p.r(v + 5, 80, 6, 8, '#8FA6B2'); p.r(v + 13, 80, 6, 8, '#8FA6B2'); p.r(v + 5, 94, 14, 1, '#8FA6B2'); p.r(v - 2, 122, 28, 3, '#5B6B78'); p.r(v + 10, 110, 4, 12, '#5B6B78'); p.ell(v, 126, 2, 1, O); p.ell(v + 24, 126, 2, 1, O);
      /* xe cấp cứu đỏ */ p.rbox(268, 78, 42, 50, '#D8483E'); p.r(269, 79, 40, 2, '#F07A6E'); for (let i = 0; i < 4; i++) { p.r(271, 84 + i * 11, 36, 9, '#C23A32'); p.r(271, 84 + i * 11, 36, 1, '#F07A6E'); p.r(284, 87 + i * 11, 10, 2, '#F4E9D0'); } p.ell(274, 130, 2, 2, O); p.ell(304, 130, 2, 2, O); p.rbox(272, 62, 22, 16, '#F2F4F5'); p.box(275, 65, 12, 8, '#17303A'); p.r(289, 66, 3, 3, '#F2A03D'); p.r(289, 71, 3, 3, '#4F9A5E'); p.rbox(297, 70, 10, 8, '#FFFFFF'); p.r(301, 71, 2, 6, '#D8483E'); p.r(299, 73, 6, 2, '#D8483E');
      /* bồn rửa, hộp găng */ p.rbox(272, 20, 14, 8, '#7FB8E8'); p.rbox(288, 20, 14, 8, '#C4A4EC'); p.r(276, 27, 6, 1, '#FFFFFF'); p.r(292, 27, 6, 1, '#FFFFFF');
      /* đồng hồ số */ p.rbox(230, 12, 34, 13, '#26212E');
      /* tay treo monitor */ p.r(246, 28, 3, 10, '#5B6B78');
    },
    anim(p, s, t) {
      /* cây truyền + bơm */ p.r(206, 34, 2, 92, '#8FA0AB'); p.r(206, 34, 1, 92, '#D5DFE4'); p.r(196, 34, 22, 2, '#8FA0AB'); p.r(200, 126, 14, 2, '#5B6B78'); p.rbox(195, 37, 10, 16, '#E3F6FA'); p.r(196, 44, 8, 8, '#9FD8EA'); p.rbox(209, 37, 9, 13, '#FFF3D6'); p.r(210, 43, 7, 6, '#F2C98A'); const k = (t / 700) % 1; p.r(199, 53, 1, 19, '#C9E4EC'); p.p(199, 54 + k * 17, '#5FB8D8'); p.r(213, 50, 1, 22, '#E9DCC0'); p.rbox(201, 78, 13, 10, '#F2F4F5'); p.rbox(201, 89, 13, 10, '#F2F4F5');
    },
    props(s) {
      return [{ y: 142, draw: (p, t) => {
        const br = Math.sin(t / 1100 * Math.PI) > .2 ? 1 : 0, bx = 98, by = 96;
        p.dith(bx + 4, by + 40, 104, 6, '#4F6A78', .5); p.r(bx + 12, by + 30, 88, 4, '#6E8290'); p.r(bx + 20, by + 34, 3, 8, '#5B6B78'); p.r(bx + 90, by + 34, 3, 8, '#5B6B78'); p.ell(bx + 21, by + 43, 3, 3, O); p.ell(bx + 91, by + 43, 3, 3, O); p.p(bx + 21, by + 43, '#C2D2D8'); p.p(bx + 91, by + 43, '#C2D2D8');
        p.rbox(bx + 4, by + 20, 106, 10, '#F4F8FA'); p.r(bx + 5, by + 28, 104, 1, '#C2D2D8'); p.rbox(bx, by - 2, 5, 34, '#8FA6B2'); p.r(bx + 1, by - 1, 1, 32, '#C2D2D8'); p.rbox(bx + 109, by + 6, 4, 26, '#8FA6B2');
        /* gối, bệnh nhân nằm */ p.rbox(bx + 7, by + 13, 24, 9, '#FFFFFF'); p.r(bx + 8, by + 19, 22, 1, '#D2DBEA');
        const hx = bx + 13, hy = by + 3; p.ell(hx + 7, hy + 7, 8, 7, O); p.ell(hx + 7, hy + 7, 7, 6, '#EBC3A2'); p.r(hx, hy + 4, 2, 7, '#D9D5DC'); p.r(hx + 1, hy + 2, 3, 3, '#EFEDF0'); p.r(hx + 2, hy + 12, 6, 1, '#D9D5DC'); p.r(hx + 7, hy + 5, 2, 1, O); p.r(hx + 11, hy + 5, 2, 1, O); p.r(hx + 6, hy + 3, 3, 1, '#D9D5DC'); p.r(hx + 11, hy + 3, 3, 1, '#D9D5DC'); p.r(hx + 8, hy + 10, 4, 1, '#A8706A'); p.p(hx + 10, hy + 7, '#D2A080');
        /* dây oxy */ p.r(hx + 6, hy + 8, 8, 1, '#8AD2E8'); p.line(hx + 14, hy + 9, hx + 20, hy + 12, '#8AD2E8');
        /* chăn */ p.rbox(bx + 30, by + 8 - br, 79, 16 + br, '#7FB8D8'); p.r(bx + 31, by + 9 - br, 77, 2, '#A9D6EC'); p.r(bx + 31, by + 9 - br, 9, 14 + br, '#F4F8FA'); p.r(bx + 40, by + 9 - br, 1, 14 + br, '#5E98BA'); for (let i = 0; i < 5; i++) p.r(bx + 50 + i * 12, by + 13 + (i % 2) * 3, 6, 1, '#5E98BA'); p.r(bx + 97, by + 5, 10, 4, O); p.r(bx + 98, by + 6 - 1, 8, 4, '#7FB8D8');
        /* tay + dây truyền */ p.rbox(bx + 46, by + 15, 16, 5, '#EBC3A2'); p.r(bx + 56, by + 16, 3, 3, '#FFFFFF'); p.line(bx + 58, by + 15, bx + 101, by - 8, '#C9E4EC'); p.r(bx + 60, by + 17, 3, 2, '#D8483E');
        p.r(bx + 34, by + 25, 60, 2, '#B4C4CE'); for (let i = 0; i < 6; i++) p.r(bx + 36 + i * 11, by + 25, 1, 6, '#B4C4CE');
      } }];
    },
    light(s) { const n = night(s); return { amb: n ? [.34, .42, .56] : [.84, .9, .94], L: [{ x: 152, y: 10, rx: 92, ry: 172, c: '#EAFBFF', i: n ? .78 : .2, cone: 1, glow: n ? .1 : 0 }, { x: 246, y: 56, rx: 64, ry: 52, c: s.alarm ? '#FF6A5A' : '#6EF2C4', i: n ? .5 : .12, glow: .12 }, { x: 70, y: 62, rx: 36, ry: 30, c: '#7FD8FF', i: n ? .35 : .08, glow: .08 }, ...(s.alarm ? [{ x: 236, y: 40, rx: 210, ry: 150, c: '#FF4A3E', i: .34, glow: .1 }] : [])] }; },
    emit(p, s, t) {
      p.r(128, 4, 48, 3, '#8FA6B2'); p.r(130, 7, 44, 2, '#F4FDFF');
      const C = '#FF5A4E'; p.txt(s.clock || '23:52', 247, 10, C, { mid: 1 }); if ((t / 1000 | 0) % 2) { p.r(246, 14, 3, 8, '#26212E'); }
      /* monitor sống */ p.rbox(222, 36, 50, 38, '#2B3442'); p.r(223, 37, 48, 1, '#4C586A'); p.r(225, 39, 44, 31, '#071512'); /* máy đã tắt: màn hình tối, không còn số nào */ if (s.maytat) { p.r(200, 78, 14, 9, '#12333A'); p.r(200, 89, 14, 9, '#12333A'); p.r(60, 56, 20, 11, '#1B2A3A'); return; }
      const bpm = s.hr || (s.alarm ? 138 : 52), sp = 26, W = 28, head = (t / 1000 * sp) % W, beat = 60 / bpm * sp;
      const ecg = u => { const q = ((u % beat) + beat) % beat / beat; return q < .06 ? -1 : q < .1 ? 1 : q < .15 ? -7 : q < .2 ? 3 : q > .36 && q < .56 ? (s.alarm ? -1 : -3) : 0; };
      for (let i = 0; i < W; i++) { const gap = (i - head + W) % W; if (gap < 3) continue; const u = t / 1000 * sp - ((head - i + W) % W), y = 48 + ecg(u), y2 = 48 + ecg(u - 1); p.r(226 + i, Math.min(y, y2), 1, Math.abs(y - y2) + 1, s.alarm ? '#FF6A5A' : '#5CF2A0'); const v = 57 - Math.max(0, Math.sin((u % beat) / beat * Math.PI * 1.3)) * 3; p.p(226 + i, v, '#6FD8FF'); if (226 + i < (s.bp && s.bp.length > 5 ? 239 : 247)) p.p(226 + i, 65 - Math.sin(u / 5) * 2, '#FFE27A'); }
      p.num(s.hr || (s.alarm ? 138 : 52), 257 - ((s.hr || (s.alarm ? 138 : 52)) > 99 ? 2 : 0), 41, s.alarm ? '#FF6A5A' : '#5CF2A0'); p.num(s.sp || (s.alarm ? 84 : 94), 257, 50, '#6FD8FF'); p.num(s.bp || '86/50', s.bp && s.bp.length > 5 ? 241 : 249, 62, '#FFFFFF'); if (s.alarm && (t / 260 | 0) % 2) p.r(222, 32, 50, 3, '#FF4A3E'); 
      /* máy thở */ for (let i = 0; i < 16; i++) { const u = (i + t / 90) % 26; p.p(62 + i, 64 - (u < 10 ? Math.min(6, u * 1.4) : Math.max(0, 6 - (u - 10))), '#7FD8FF'); }
      p.num('8.0', 203, 80, '#FFB45E'); p.num('5.0', 203, 91, '#5CF2A0'); p.r(276, 66, 10, 6, '#12333A'); p.r(277, 69, 8, 1, '#5CF2A0');
    }
  };

  /* ============ 4. SÂN THƯỢNG ============ */
  const santhuong = {
    id: 'santhuong', name: 'Sân thượng', where: 'Tầng thượng bệnh viện', times: ['binhminh', 'ngay', 'hoanghon', 'dem'], floor: [140, 174, 14, 306], hour: '05:43',
    essence: 'Trời chiếm hơn nửa khung, người thành bóng nhỏ. Tỉ lệ này tạo cảm giác rộng và lặng.',
    years: { 1: 'Chậu cây nhỏ, ghế nhựa mới', 2: 'Cây lớn hơn, thêm một ghế', 3: 'Giàn cây xanh, đủ bốn ghế' },
    spots: { lila: [132, 146], ngan: [160, 146], ngocanh: [188, 146], duc: [104, 146] }, backs: 1,
    base(p, s) {
      const T = s.time; p.grad(0, 0, 320, 98, SKY[T]); if (T === 'dem') stars(p, 0, 0, 320, 80, 90);
      if (T === 'binhminh' || T === 'hoanghon') { const sx = T === 'binhminh' ? 168 : 236; for (const [r, c] of [[26, 'rgba(255,214,140,.22)'], [19, 'rgba(255,226,160,.35)'], [12, '#FFF0C0'], [10, '#FFFBE6']]) p.ell(sx, 88, r, r, c); }
      const cl = { dem: ['#2B3670', '#232C60'], binhminh: ['#FFC9A0', '#C9728A'], ngay: ['#FFFFFF', '#D4E8F6'], hoanghon: ['#FFB98A', '#A8527A'] }[T]; for (const [x, y, w] of [[16, 30, 60], [92, 20, 40], [210, 26, 74], [150, 44, 50], [270, 52, 46], [40, 56, 40]]) { for (let k = 0; k < 4; k++) { const w2 = w * (1 - k * .22), o = hash(x, k, 2) * 10; p.r(x + o, y - k * 2, w2, 2, k ? cl[0] : cl[1]); } p.r(x + 6, y + 2, w * .6, 1, cl[1]); }
      /* biển + cảng */ const sea = { dem: ['#1B2658', '#2A3A74'], binhminh: ['#D98A86', '#8C6496'], ngay: ['#7FBCE0', '#5EA0CC'], hoanghon: ['#E88A5E', '#8A4E7A'] }[T]; p.grad(0, 92, 320, 32, [sea[0], sea[1]]); if (T !== 'ngay') { const sx = T === 'hoanghon' ? 236 : T === 'dem' ? 262 : 168; for (let y = 93; y < 123; y++) { const w = 3 + (y - 92) * .8; for (let k = 0; k < 3; k++) p.r(sx - w + hash(y, k, 3) * w * 2, y, 2 + hash(y, k, 4) * 4, 1, T === 'dem' ? '#8E9AD0' : '#FFF0C0'); } } else p.noise(0, 93, 320, 20, '#A9D6EC', .05, 6); if (T === 'dem') { p.ell(262, 26, 9, 9, '#FFF3D0'); p.ell(259, 24, 1, 1, '#E3D2A4'); p.ell(265, 29, 2, 1, '#E3D2A4'); }
      const far = { dem: '#1A2150', binhminh: '#A8628F', ngay: '#A3C4DA', hoanghon: '#8A3F6E' }[T]; for (const x of [18, 44, 286]) { p.r(x, 76, 2, 20, far); p.line(x - 9, 78, x + 16, 74, far); p.line(x, 70, x + 16, 74, far); p.line(x, 70, x - 9, 78, far); p.r(x + 13, 75, 1, 8, far); p.r(x - 3, 94, 8, 2, far); } p.r(226, 90, 20, 3, far); p.r(230, 86, 4, 4, far); p.r(238, 87, 6, 3, far);
      /* thành phố hai lớp */ const a = { dem: ['#202A62', '#2B3676', .22], binhminh: ['#8A5688', '#A66A92', .06], ngay: ['#9DBCD2', '#B4CEE0', 0], hoanghon: ['#74396C', '#8E4A7A', .16] }[T], b = { dem: ['#171D4A', '#232C62', .3], binhminh: ['#5E4478', '#7A5688', .1], ngay: ['#7FA2BC', '#98B8CE', 0], hoanghon: ['#4E2C5C', '#6A3C70', .25] }[T]; city(p, 0, 150, 120, 14, 40, 9, 18, a[0], a[1], a[2], 11); city(p, 196, 320, 120, 12, 38, 9, 18, a[0], a[1], a[2], 12); city(p, 0, 320, 134, 8, 26, 12, 24, b[0], b[1], b[2], 13);
      /* lan can */ p.r(0, 124, 320, 14, '#C9B9AE'); p.r(0, 122, 320, 4, '#E9DDD0'); p.r(0, 126, 320, 1, '#A8978E'); p.noise(0, 127, 320, 11, '#B8A79C', .12, 5); p.r(0, 137, 320, 2, '#8D7D78');
      /* sàn xi măng */ p.r(0, 139, 320, 41, '#B9ADA8'); for (let i = 0; i < 5; i++) p.r(i * 72 + 20, 139, 1, 41, '#A39590'); p.r(0, 156, 320, 1, '#A39590'); p.noise(0, 139, 320, 41, '#AA9D98', .08, 9); p.dith(0, 139, 320, 5, '#8D7D78', (u, v) => .8 - v); p.ell(226, 168, 24, 4, '#9C98AC'); p.ell(224, 167, 20, 3, { dem: '#4A5A94', binhminh: '#E9A490', ngay: '#A9CDE4', hoanghon: '#E8885E' }[T]); p.r(212, 166, 14, 1, '#FFF0D0');
      /* bồn nước inox */ for (const x of [10, 40]) { p.r(x + 2, 116, 2, 24, '#5B5566'); p.r(x + 20, 116, 2, 24, '#5B5566'); p.r(x, 114, 25, 3, '#5B5566'); p.rbox(x, 86, 25, 29, '#C9D2DA'); p.r(x + 3, 87, 3, 27, '#FFFFFF'); p.r(x + 7, 87, 2, 27, '#E3EAEF'); p.r(x + 17, 87, 6, 27, '#8F9AA8'); for (let i = 0; i < 4; i++) p.r(x + 1, 91 + i * 6, 23, 1, '#A3AEBB'); p.rbox(x + 8, 82, 9, 5, '#A3AEBB'); } p.r(36, 110, 4, 2, '#5B5566'); p.r(66, 112, 6, 2, '#5B5566'); p.r(71, 112, 2, 27, '#5B5566');
      /* ăng-ten */ p.r(306, 84, 1, 40, '#5B5566'); for (let i = 0; i < 4; i++) p.r(300 + i, 88 + i * 4, 13 - i * 2, 1, '#5B5566');
      /* chậu cây */ for (let i = 0; i < 1 + s.year; i++) plantPot(p, 88 - i * 0 + (i > 1 ? 210 : 0) - (i % 2) * 12, 142, 2 + s.year * 2); 
      if (s.year > 1) plantPot(p, 280, 143, 3 + s.year);
    },
    anim(p, s, t) {
      if (s.time !== 'dem') for (let i = 0; i < 4; i++) { const x = (t * .008 + i * 13 + (i % 2) * 5) % 360 - 20, y = 46 + i * 4 + Math.sin(t / 900 + i) * 2, w = (t / 170 + i | 0) % 2, c = s.time === 'ngay' ? '#5B7A94' : '#5E4478'; p.p(x, y, c); p.p(x - 1, y - w, c); p.p(x + 1, y - w, c); p.p(x - 2, y - w * 2 + 1, c); p.p(x + 2, y - w * 2 + 1, c); }
      /* dây phơi blouse */ p.r(214, 92, 2, 48, '#6B5A60'); p.r(300, 92, 2, 48, '#6B5A60'); for (let x = 215; x < 301; x++) p.p(x, 95 + Math.sin((x - 215) / 86 * Math.PI) * 5, '#4A3E50');
      [[226, '#FFFFFF', '#D2DBEA'], [246, '#8E5AA8', '#6E4088'], [264, '#FFFFFF', '#D2DBEA'], [282, '#2BA59E', '#1E7F7A']].forEach(([x, c, d], i) => { const top = 96 + Math.sin((x + 6 - 215) / 86 * Math.PI) * 5; for (let j = 0; j < 23; j++) { const w = Math.round(Math.sin(t / 520 + j / 7 + i) * (j / 12)); const W = j < 5 ? 14 : 11; const X = x + w - (j < 5 ? 1 : 0); p.r(X - 1, top + j, 1, 1, O); p.r(X, top + j, W, 1, c); p.r(X + W - 3, top + j, 3, 1, d); p.r(X + W, top + j, 1, 1, O); if (c === '#FFFFFF' && j > 3) p.r(X + 5, top + j, 1, 1, d); if (j === 22) p.r(X, top + 23, W, 1, O); } p.r(x + 1, top - 2, 1, 4, '#D8483E'); p.r(x + 9, top - 2, 1, 4, '#D8483E'); });
    },
    props(s) { return [[70, '#3D7BD9', '#7FB0EE'], [252, '#D8483E', '#F07A6E'], [276, '#3D7BD9', '#7FB0EE'], [46, '#D8483E', '#F07A6E']].slice(0, 1 + s.year).map(([x, a, b], i) => ({ y: 160 + (i % 2) * 6, draw: p => stool(p, x, 164 + (i % 2) * 6, a, b) })); },
    light(s) { const T = s.time, sx = T === 'binhminh' ? 168 : 236; return { amb: { dem: [.42, .46, .72], binhminh: [.86, .72, .8], ngay: [1, 1, 1], hoanghon: [.84, .62, .68] }[T], L: T === 'ngay' ? [] : T === 'dem' ? [{ x: 262, y: 26, rx: 130, ry: 120, c: '#BFD0FF', i: .34, glow: .08 }, { x: 160, y: 130, rx: 220, ry: 34, c: '#FFB870', i: .2, glow: .05 }] : [{ x: sx, y: 88, rx: 190, ry: 110, c: '#FFCF8A', i: .42, glow: .14 }, { x: sx, y: 120, rx: 26, rx2: 110, ry: 60, sx: 0, beam: 1, c: '#FFC27D', i: .3, glow: .06 }] }; },
    emit(p, s, t) { if (night(s)) { p.ell(262, 26, 9, 9, '#FFF3D0'); p.ell(259, 24, 1, 1, '#E3D2A4'); p.ell(265, 29, 2, 1, '#E3D2A4'); for (let i = 0; i < 46; i++) { const x = hash(i, 1, 71) * 318, y = 104 + hash(i, 2, 71) * 16; if (hash(i, (t / 3400) | 0, 72) > .1) p.r(x, y, 1, 2, i % 3 ? '#FFD98A' : '#FFB95E'); } if ((t / 900 | 0) % 2) for (const x of [18, 44, 286]) p.p(x, 69, '#FF5A4E'); } }
  };

  /* ============ 5. SẢNH CÓ CÂY ĐÀN ============ */
  const sanh = {
    id: 'sanh', name: 'Sảnh có cây đàn', where: 'Tầng trệt bệnh viện', times: ['dem', 'binhminh', 'ngay'], floor: [136, 174, 14, 306], hour: '02:00',
    essence: 'Cảnh để trống nhiều, vệt trăng dẫn mắt tới cây đàn.',
    years: { 1: 'Đàn phủ bụi, nắp đóng', 2: 'Nắp mở, có tập nhạc', 3: 'Thêm một bức tranh treo tường' },
    spots: { lila: [92, 154], ngan: [66, 150], ngocanh: [214, 150], duc: [128, 162] },
    base(p, s) {
      p.r(0, 0, 320, 118, '#DDD3C8'); p.dith(0, 0, 320, 16, '#C2B4A6', (a, b) => .8 - b); for (const x of [0, 104, 208, 312]) { p.r(x - 6, 0, 14, 118, '#C9BBAC'); p.r(x - 6, 0, 2, 118, '#EDE4DA'); p.r(x + 6, 0, 2, 118, '#A89888'); p.r(x - 8, 110, 18, 8, '#A89888'); }
      for (const x of [16, 120]) { p.rbox(x, 14, 80, 94, '#6E7F94'); p.grad(x + 3, 17, 74, 88, SKY[s.time]); if (night(s)) { stars(p, x + 3, 17, 74, 50, 24); if (x > 100) { p.ell(x + 50, 34, 7, 7, '#FFF3D0'); } } else if (s.time === 'binhminh' && x > 100) p.ell(x + 40, 78, 9, 9, '#FFF3C4'); const [c, e, w] = nightCity(s); p.c.save(); p.c.beginPath(); p.c.rect(x + 3, 17, 74, 88); p.c.clip(); city(p, x + 3, x + 77, 105, 16, 40, 9, 15, c, e, w, 21 + x); for (const u of [10, 40, 66]) tree(p, x + u, 104, 1); p.c.restore(); p.r(x + 26, 14, 2, 94, '#6E7F94'); p.r(x + 52, 14, 2, 94, '#6E7F94'); p.r(x, 50, 80, 2, '#6E7F94'); p.r(x + 1, 15, 78, 1, '#A9B8CA'); p.r(x - 2, 107, 84, 3, '#EDE4DA'); }
      p.r(0, 115, 320, 4, '#8A7A6E'); p.grad(0, 119, 320, 61, ['#B7A99C', '#CDBFB1', '#D8CCBF']); for (let y = 0; y < 5; y++) p.r(0, 121 + y * y * 3, 320, 1, '#BDAFA1'); for (let i = -7; i < 13; i++) p.line(160 + (i - 3) * 22, 119, 160 + (i - 3) * 54, 180, '#BDAFA1');
      /* bóng cửa sổ trên sàn */ p.dith(30, 121, 60, 10, '#EDE4DA', .3); p.dith(134, 121, 60, 10, '#EDE4DA', .3);
      /* biển cấp cứu */ p.r(258, 0, 1, 14, O); p.r(300, 0, 1, 14, O); p.rbox(248, 14, 64, 17, '#D8483E');
      /* ghế chờ */ for (let i = 0; i < 4; i++) { const x = 18 + i * 17; p.rbox(x, 98, 15, 16, '#4A86C8'); p.r(x + 1, 99, 13, 2, '#7FB0EE'); p.rbox(x, 112, 15, 5, '#3A6CA8'); } p.r(18, 117, 66, 2, '#5B6B78'); p.r(24, 119, 2, 8, '#5B6B78'); p.r(76, 119, 2, 8, '#5B6B78');
      /* đàn dương cầm */ const x = 232, y = 74; p.rbox(x, y, 62, 50, '#4A2F2A'); p.r(x + 1, y + 1, 60, 2, '#7A5246'); p.rbox(x - 2, y - 3, 66, 4, '#5E3C34'); p.r(x - 1, y - 2, 64, 1, '#8E6252'); p.r(x + 4, y + 6, 54, 14, '#3E2622'); p.r(x + 5, y + 7, 52, 1, '#6B463C'); p.rbox(x - 3, y + 24, 68, 6, '#5E3C34'); p.r(x + 4, y + 31, 54, 18, '#3E2622'); p.r(x + 27, y + 45, 3, 2, '#E9C23C'); p.r(x + 32, y + 45, 3, 2, '#E9C23C'); for (const a of [-2, 60]) { p.r(x + a, y + 30, 4, 22, '#5E3C34'); p.r(x + a - 1, y + 51, 6, 2, O); }
      if (s.year > 1) { p.r(x - 1, y + 21, 64, 3, '#FFFFFF'); for (let i = 0; i < 32; i++) if (![2, 6].includes(i % 7)) p.r(x + i * 2, y + 21, 1, 2, '#26212E'); p.r(x - 1, y + 24, 64, 1, '#D2C8C0'); p.rbox(x + 20, y + 8, 22, 13, '#FFF8E8'); p.r(x + 31, y + 9, 1, 11, '#C9BBAC'); for (let i = 0; i < 4; i++) { p.r(x + 22, y + 10 + i * 2.6, 7, 1, '#8D8298'); p.r(x + 34, y + 10 + i * 2.6, 6, 1, '#8D8298'); } } else { p.r(x - 1, y + 21, 64, 3, '#6B463C'); p.dith(x, y - 3, 62, 2, '#C9BBAC', .4); p.dith(x + 2, y + 21, 58, 2, '#C9BBAC', .35); }
      if (s.year === 3) { p.box(218, 40, 24, 20, '#FFF8E8', '#8A5636'); p.r(221, 43, 8, 6, '#9EDBC0'); p.r(231, 43, 7, 9, '#FF9FB2'); p.r(221, 51, 8, 5, '#FFD166'); p.line(229, 47, 231, 47, '#D8483E'); p.line(225, 49, 225, 51, '#D8483E'); p.p(234, 55, '#D8483E'); }
      /* cây cảnh */ p.rbox(202, 104, 16, 18, '#E9E2DA'); p.r(203, 105, 3, 16, '#FFFFFF'); for (let i = 0; i < 9; i++) { const a = -1.3 + i * .325; for (let k = 0; k < 20; k++) { const u = k / 20; p.p(210 + Math.sin(a) * k * 1.0, 104 - k * 1.25 * Math.cos(a * .8) + u * u * 9, i % 2 ? '#3E8A5C' : '#5BAA6E'); p.p(211 + Math.sin(a) * k * 1.0, 104 - k * 1.25 * Math.cos(a * .8) + u * u * 9, '#2F6E4A'); } }
    },
    anim(p, s, t) { if (s.time !== 'ngay') for (let i = 0; i < 16; i++) { const k = (t / 9000 + hash(i, 1, 81)) % 1; const x = 150 + hash(i, 2, 81) * 70 + k * 30, y = 60 + k * 100; if (hash(i, (t / 400) | 0, 82) > .35) p.p(x, y, '#FFFFFF'); } },
    props(s) { return [...(s.go ? [{ y: 156, draw: p => { for (const [x, y, w, c] of [[222, 157, 44, '#B87848'], [226, 153, 38, '#A8683C'], [220, 161, 40, '#C88A54']]) { p.rbox(x, y, w, 4, c); p.r(x + 1, y + 1, w - 2, 1, '#E6B07C'); } p.r(198, 160, 18, 1, O); p.r(198, 157, 18, 3, '#C9D2DE'); p.rbox(192, 155, 8, 7, '#D8483E'); } }] : []), { y: 146, draw: p => { p.rbox(248, 134, 28, 6, '#3E2622'); p.r(249, 135, 26, 2, '#A8455A'); p.r(250, 140, 2, 9, '#5E3C34'); p.r(272, 140, 2, 9, '#5E3C34'); } }]; },
    light(s) { const T = s.time, c = { dem: '#8FA8FF', binhminh: '#FFB98A', ngay: '#FFFFFF' }[T], k = { dem: .72, binhminh: .7, ngay: .2 }[T]; return { amb: { dem: [.3, .33, .56], binhminh: [.58, .5, .62], ngay: [.9, .9, .92] }[T], L: [{ x: 56, y: 20, rx: 36, rx2: 46, ry: 156, sx: 46, beam: 1, c, i: k * .7, glow: .07 }, { x: 160, y: 20, rx: 36, rx2: 50, ry: 156, sx: 70, beam: 1, c, i: k * .9, glow: .09 }, { x: 263, y: 96, rx: 62, ry: 56, c: '#FFD9A0', i: T === 'ngay' ? .1 : .4, glow: .07 }, { x: 280, y: 22, rx: 60, ry: 40, c: '#FF6A5A', i: T === 'ngay' ? .05 : .35, glow: .16 }] }; },
    emit(p, s, t) { p.rbox(248, 14, 64, 17, '#E0483C'); p.txt('CẤP CỨU', 280, 14, '#FFF8E8', { mid: 1 }); if (s.time === 'dem') p.ell(170, 34, 7, 7, '#FFF3D0'); if (s.play) for (let i = 0; i < 4; i++) { const k = (t / 2600 + i / 4) % 1; G.PX && p.map(['.oo', '.o.', 'oo.', 'oo.'], { o: ['#FFD166', '#C4A4EC', '#7FD8FF', '#FF9FB2'][i] }, 238 + i * 12 + Math.sin(k * 7 + i) * 4, 66 - k * 44); } }
  };

  const SCENES = { quan, phongtruc, hoisuc, santhuong, sanh };
  G.SCENES = { SCENES, SKY, TIMES };
})(window);
