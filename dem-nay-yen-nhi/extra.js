/* extra.js — nhân vật phụ và cảnh riêng của "Đêm nay yên nhỉ" */
(function (G) {
  'use strict';
  const C = G.CAST, S = G.SCENES.SCENES, { Px, hash } = G.PX, O = '#3A2E4A';
  const mid = (rows, w) => rows.map(r => { const l = (w - r.length) >> 1; return ('.'.repeat(l) + r).padEnd(w, '.'); });
  const LL = C.CAST.lila, F16 = '.osssssssssssssssso.', JAW = ['..odssssssssssssdo..', '...oddssssssssddo...'];
  const backOf = h => h.map((r, i) => i > 6 && i < 16 ? r.replace(/[sdpgewmr]/g, 'h') : r);
  const MAI = mid(['oooo', 'ohhhho', 'ohHhho', 'oohhhhoo', 'oohhhhhhhhoo', 'ohhhhHHhhhhhho', 'ohhhhHhhhhhhhhho', 'ohhhhhhhhhhhhhho', 'ohhssshhhhssshho', 'ohssssssssssssho', 'osssssssssssssso', 'osssssssssssssso', 'osssssssssssssso', 'osppssssssssppso', 'osssssssssssssso', 'oddssssssssddo', 'oodddddddoo'], 20);
  const ONG = ['......oooooooo......', '....oossssssssoo....', '...ossssssssssss'.padEnd(16, 's') + 'o...', '..osssssssssssssso..', '..osssssssssssssso..', '.ohssssssssssssssho.', '.ohssssssssssssssho.', '.ohhsssssssssssshho.', '.ohhsssssssssssshho.', '.ohssssssssssssssho.', F16, F16, '.osddssssssssssddso.', F16, F16, ...JAW];
  ONG[2] = '...osssssssssssso...';
  const BA = ['.......oooooo.......', '......ohhHhhho......', '......ohHhhhho......', '....oohhhhhhhhoo....', '...ohhhhHHhhhhhho...', '..ohhhhHhhhhhhhhho..', '.ohhhhHhhhhhhhhhhho.', '.ohhhhsssssssshhhho.', '.ohhsssssssssssshho.', '.ohssssssssssssssho.', F16, F16, '.osddssssssssssddso.', '.osppssssssssssppso.', F16, ...JAW];
  const add = (id, o) => { C.CAST[id] = { id, role: '', gesture: 'idle', breath: 1900, walk: 170, speed: .8, sway: 0, blink: [2400, 5000], normal: 'smile', torso: LL.torso, tback: LL.tback, back: backOf(o.head), ...o }; };
  add('mai', { name: 'Chị Mai', head: MAI, walk: 110, speed: 1.3, pal: { h: '#4A2C24', H: '#7A4A36', x: '#4A2C24', c: '#6FB6F2', C: '#4A86C8', t: '#DDF0FF', q: '#B5D8F5', S: '#6FB6F2', M: '#6FB6F2', B: '#FFFFFF', n: '#3E5F96', N: '#2F4A78' } });
  add('ong', { name: 'Ông cụ', head: ONG, brows: 1, walk: 260, speed: .5, breath: 2400, pal: { h: '#D9D5DE', H: '#F2EFF5', x: '#D9D5DE', s: '#EBC3A2', d: '#D2A080', b: '#EFEDF2', p: '#E8A08C', c: '#9A6B4A', C: '#7A5238', t: '#EFE6D2', q: '#D8CBB0', S: '#9A6B4A', M: '#9A6B4A', B: '#7A5238', n: '#5B5566', N: '#48424F' } });
  add('ba', { name: 'Bà Hiền', head: BA, breath: 2200, pal: { h: '#BDB7C6', H: '#E8E4EE', x: '#BDB7C6', s: '#F0CBAA', d: '#D6A888', b: '#9A93A6', p: '#EE9A8A', c: '#A9D6E4', C: '#84B8CC', t: '#A9D6E4', q: '#84B8CC', S: '#A9D6E4', M: '#A9D6E4', B: '#84B8CC', n: '#84B8CC', N: '#6FA0B4' } });
  add('me', { name: 'Mẹ', head: BA, pal: {} }); add('toan', { name: 'Anh Toàn', head: LL.head, pal: {} });

  /* giường có người: thêm bà cụ ngồi tựa, hoặc giường trống */
  const H = S.hoisuc, oldProps = H.props;
  /* giường quay mặt về phía người xem, cùng góc nhìn với nhân vật: đầu giường sát tường, bà ngồi tựa gối, chăn phủ từ bụng xuống */
  const GX = 150; C.GIUONG = { x: GX, y: 124, z: 126 };
  H.props = function (s) {
    if (!s.pt) return oldProps.call(this, s); const x = GX - 30, on = s.pt !== 'none';
    return [{ y: 120, draw: p => {
        p.dith(x - 4, 146, 70, 8, '#4F6A78', .5); p.rbox(x + 1, 82, 58, 30, '#8FA6B2'); p.r(x + 3, 84, 54, 2, '#C2D2D8'); p.r(x + 5, 88, 50, 22, '#6E8794'); for (let i = 0; i < 6; i++) p.r(x + 9 + i * 8, 88, 2, 22, '#8FA6B2');
        p.rbox(x + 2, 104, 56, 42, '#F4F8FA'); p.r(x + 3, 105, 54, 2, '#FFFFFF');
        if (on) { p.rbox(x + 11, 88, 38, 25, '#FFFFFF'); p.r(x + 12, 110, 36, 2, '#D2DBEA'); p.r(x + 13, 90, 2, 18, '#E6ECF4'); p.r(x + 45, 90, 2, 18, '#E6ECF4'); } else { p.rbox(x + 14, 96, 32, 13, '#FFFFFF'); p.r(x + 15, 106, 30, 2, '#D2DBEA'); } } },
      { y: 130, draw: (p, t, st) => {
        const nam = d => !!(st && st.actors.some(a => a.nam && a.look * d > 0)), y = on ? 118 : 116; p.rbox(x + 1, y, 58, 146 - y, '#7FB8D8'); p.rbox(x + 1, y, 58, 7, '#F4F8FA'); p.r(x + 2, y + 6, 56, 1, '#C2D2D8'); p.r(x + 2, y + 8, 56, 2, '#A9D6EC'); p.r(x + 56, y + 8, 2, 143 - y - 6, '#5E98BA');
        if (on) { p.r(x + 19, y + 11, 9, 1, '#A9D6EC'); p.r(x + 32, y + 11, 9, 1, '#A9D6EC'); p.r(x + 29, y + 11, 2, 12, '#5E98BA'); if (!nam(1)) p.rbox(x + 17, y - 1, 8, 5, '#F0CBAA'); if (!nam(-1)) p.rbox(x + 35, y - 1, 8, 5, '#F0CBAA'); } for (let i = 0; i < 5; i++) p.r(x + 7 + i * 10, y + 15 + (i % 2) * 5, 5, 1, '#5E98BA');
        for (const X of [x - 4, x + 59]) { p.rbox(X, 114, 5, 22, '#B4C4CE'); p.r(X + 1, 115, 1, 20, '#E9F2F4'); p.r(X + 1, 121, 3, 1, '#7F98A4'); p.r(X + 1, 128, 3, 1, '#7F98A4'); }
        p.rbox(x, 139, 60, 11, '#8FA6B2'); p.r(x + 1, 140, 58, 2, '#C2D2D8'); p.r(x + 22, 143, 16, 4, '#6E8794'); for (const X of [x + 5, x + 52]) { p.r(X, 150, 3, 3, '#5B6B78'); p.ell(X + 1, 154, 2, 2, O); } } }];
  };
  const PT = S.phongtruc, oldAnim = PT.anim; PT.anim = function (p, s, t) { oldAnim.call(this, p, s, t); if (s.key) { p.r(262, 90, 3, 2, '#FFD166'); p.p(263, 90, '#8A6A2A'); p.r(265, 90, 4, 1, '#FFD166'); p.p(267, 91, '#FFD166'); if ((t / 420 | 0) % 4 === 0) { p.r(263, 86, 1, 3, '#FFFFFF'); p.r(262, 87, 3, 1, '#FFFFFF'); } } };
  C.PROPS.cup = ['oooooo', 'oWWWWo', 'oBBBBo', 'oBBBBo', '.oooo.'];
  const fr = (ms, o) => ({ ms, b: 0, h: 0, hx: 0, L: 0, R: 0, ll: 0, lr: 0, ...o });
  C.POSES.vuon = { vn: 'Vươn vai', fr: () => [fr(1300, { L: [-1, 14, 1, 7], R: [20, 14, 17, 7] }), fr(500, { h: 1, L: [-2, 17, -2, 10], R: [21, 17, 20, 10] })] };
  C.POSES.uong = { vn: 'Uống nước', fr: () => [fr(420, { L: [1, 22, 5, 19], R: [18, 22, 13, 19], prop: ['cup', 7, 15, 1] }), fr(420, { h: -1, L: [1, 21, 5, 18], R: [18, 21, 13, 18], prop: ['cup', 7, 14, 1] })] };
  /* mặt nạ thở */
  C.mask = (px, x, y) => { px.rbox(x - 6, y - 19, 12, 9, '#CFF0F8'); px.r(x - 4, y - 17, 8, 2, '#FFFFFF'); px.r(x - 2, y - 12, 4, 3, '#7FB8D8'); px.r(x - 10, y - 17, 4, 1, '#5B8FA8'); px.r(x + 6, y - 17, 4, 1, '#5B8FA8'); px.line(x - 5, y - 11, x - 24, y - 8, '#7FB8D8'); px.line(x - 24, y - 8, x - 66, y - 30, '#7FB8D8'); };

  const tube = (p, x, on) => { p.r(x, 5, 46, 3, '#8FA6A8'); p.r(x + 2, 8, 42, 2, on ? '#FBFFF2' : '#6E7F86'); };
  /* ===== HÀNH LANG ===== */
  S.hanhlang = {
    id: 'hanhlang', name: 'Hành lang', where: 'Tầng 3', times: ['dem', 'ngay'], floor: [138, 174, 14, 306], hour: '', essence: '', years: { 1: '', 2: '', 3: '' }, spots: {},
    base(p, s) {
      p.r(0, 0, 320, 122, '#DCE6D2'); p.dith(0, 0, 320, 16, '#B9C9B0', (a, b) => .8 - b); p.r(0, 80, 320, 42, '#7FB09A'); p.r(0, 78, 320, 3, '#4F8A74'); p.r(0, 78, 320, 1, '#A4D0BC'); p.noise(0, 10, 320, 66, '#CCD8C2', .04, 4); p.dith(180, 58, 50, 18, '#C2CFB6', .3); p.r(0, 118, 320, 4, '#3F6F5E'); p.r(0, 98, 320, 4, '#C9A06A'); p.r(0, 98, 320, 1, '#E6C492'); p.r(0, 102, 320, 1, '#8A6A44');
      p.grad(0, 122, 320, 58, ['#A9B8AE', '#C4D0C4', '#D3DCCF']); for (let y = 0; y < 5; y++) p.r(0, 124 + y * y * 3, 320, 1, '#AEBDB0'); for (let i = -7; i < 13; i++) p.line(160 + (i - 3) * 24, 122, 160 + (i - 3) * 56, 180, '#AEBDB0');
      const door = (x, label, c) => { p.rbox(x - 3, 33, 48, 90, '#6B4A38'); p.r(x, 36, 42, 86, c); p.r(x, 36, 42, 1, '#FFFFFF55'); p.box(x + 11, 44, 20, 22, night(s) ? '#24345C' : '#CFE6EC', '#5E4032'); p.r(x + 12, 45, 18, 1, '#8FB0C0'); p.r(x + 4, 74, 34, 20, 'rgba(0,0,0,.08)'); p.r(x + 34, 82, 4, 3, '#E9C23C'); p.r(x + 35, 85, 2, 3, '#A8842A'); p.rbox(x - 6, 18, 54, 13, '#FFFFFF', '#3F6F5E'); p.txt(label, x + 21, 16, '#2F6B5E', { mid: 1 }); };
      door(30, 'P.TRỰC', '#C98A5A'); door(250, 'K. NỘI', '#8FB8C4');
      for (let i = 0; i < 4; i++) { const x = 104 + i * 19; p.rbox(x, 96, 17, 17, '#4A86C8'); p.r(x + 1, 97, 15, 2, '#7FB0EE'); p.rbox(x, 112, 17, 6, '#3A6CA8'); } p.r(104, 118, 74, 2, '#5B6B78'); for (const x of [110, 170]) { p.r(x, 120, 2, 9, '#5B6B78'); p.r(x - 2, 128, 6, 1, O); }
      p.box(112, 40, 54, 34, '#C99A66', '#6B4A38'); [['#FFFFFF', 116, 44], ['#FFE9B0', 131, 46], ['#CDE6F6', 146, 43], ['#FFD0D8', 120, 59], ['#FFFFFF', 140, 60]].forEach(([c, x, y], i) => { p.r(x, y, 12, 11, c); p.r(x + 2, y + 3, 8, 1, '#8D8298'); p.r(x + 2, y + 5, 6, 1, '#8D8298'); p.p(x + 6, y, '#D8483E'); });
      p.rbox(196, 34, 40, 40, '#6E7F94'); p.grad(199, 37, 34, 34, G.SCENES.SKY[s.time]); p.r(215, 34, 2, 40, '#6E7F94'); p.rbox(84, 86, 7, 16, '#D8483E'); p.r(85, 87, 2, 13, '#F07A6E'); p.r(86, 83, 4, 3, O); p.rbox(202, 104, 12, 16, '#B9C4C8'); p.r(203, 105, 10, 2, '#E3EBEE');
    },
    anim(p, s, t) { if (night(s) && s.rain) for (let i = 0; i < 9; i++) p.r(200 + hash(i, 1, 4) * 32, 37 + (hash(i, 2, 4) * 40 + t * .12) % 31, 1, 3, '#9FB4E8'); p.r(215, 34, 2, 40, '#6E7F94');
      if (s.phich) { p.rbox(178, 104, 9, 16, '#D8483E'); p.r(179, 105, 2, 14, '#F07A6E'); p.r(180, 101, 5, 3, '#E9F2F6'); p.r(186, 107, 3, 6, O); } if (s.thuyen) boat(p, 150, 109); },
    props(s) { return [...(s.chan ? [{ y: 129, draw: p => { p.r(118, 116, 26, 12, '#5A3E90'); p.r(119, 115, 24, 12, '#8A6AC0'); p.r(121, 114, 20, 2, '#A98ADC'); for (let i = 0; i < 5; i++) p.r(121 + i * 5, 117, 1, 10, '#C4A4EC'); } }] : []), ...(s.mu ? [{ y: s.mu[1], draw: p => G.MU(p, s.mu[0], s.mu[1]) }] : [])]; },
    light(s) { const n = night(s); return { amb: n ? [.4, .46, .5] : [.86, .9, .88], L: [{ x: 58, y: 6, rx: 78, ry: 170, c: '#F0FFE4', i: n ? .62 : .1, cone: 1, glow: n ? .06 : 0 }, { x: 178, y: 6, rx: 86, ry: 170, c: '#F0FFE4', i: n ? .66 : .1, cone: 1, glow: n ? .06 : 0 }, { x: 292, y: 60, rx: 60, ry: 80, c: '#6EF2A8', i: n ? .22 : 0, glow: .06 }] }; },
    emit(p, s, t) { tube(p, 35, 1); tube(p, 155, !night(s) || (t / 70 | 0) % 61 > 2); p.rbox(298, 40, 20, 10, '#1E7F4A'); p.r(301, 44, 8, 2, '#C9FFD9'); p.r(307, 42, 2, 6, '#C9FFD9'); p.r(312, 43, 3, 4, '#C9FFD9'); }
  };
  const night = s => s.time === 'dem';
  const boat = C.boat = (p, x, y) => p.map(['....o....', '...owo...', '..owwco..', 'ooowwcooo', 'owwwwcccо'.replace('о', 'o'), '.owwccco.', '..ooooo..'], { o: O, w: '#FFFFFF', c: '#CFDCEA' }, x, y);

  /* ===== TOÀ NHÀ BAN ĐÊM (bảng việc) ===== */
  S.toanha = {
    id: 'toanha', name: 'Bệnh viện', where: '', times: ['dem'], floor: [150, 176, 10, 310], hour: '', essence: '', years: { 1: '', 2: '', 3: '' }, spots: {},
    base(p) {
      p.grad(0, 0, 320, 150, G.SCENES.SKY.dem); for (let i = 0; i < 46; i++) p.p(hash(i, 1, 5) * 320, hash(i, 2, 5) * 60, hash(i, 4, 5) > .7 ? '#FFFFFF' : '#8E9AD0');
      let x = 0, i = 0; while (x < 320) { const w = 12 + hash(i, 3, 9) * 16 | 0, h = 24 + hash(i, 4, 9) * 34 | 0; p.r(x, 152 - h, w, h, '#1A2150'); for (let b = 156 - h; b < 146; b += 5) for (let a = x + 2; a < x + w - 2; a += 4) if (hash(a, b, 3) > .8) p.r(a, b, 1, 2, '#FFB95E'); x += w; i++; }
      p.r(58, 26, 204, 128, '#4A5690'); p.r(58, 26, 3, 128, '#6A78B4'); p.r(259, 26, 3, 128, '#38427A'); p.r(52, 21, 216, 6, '#5E6BA6'); p.r(52, 21, 216, 1, '#8794CC'); for (let f = 0; f < 4; f++) { p.r(58, 54 + f * 27, 204, 3, '#5E6BA6'); p.r(58, 57 + f * 27, 204, 1, '#38427A'); }
      p.rbox(143, 4, 34, 18, '#E9ECF6'); p.r(157, 6, 6, 14, '#D8483E'); p.r(153, 10, 14, 6, '#D8483E');
      for (let f = 0; f < 4; f++) for (let c = 0; c < 9; c++) { const X = 66 + c * 21.6, Y = 33 + f * 27; p.r(X - 1, Y - 1, 15, 17, '#38427A'); p.r(X, Y, 13, 15, '#27306A'); p.r(X, Y, 13, 2, '#1E2658'); p.r(X + 6, Y, 1, 15, '#38427A'); }
      p.r(0, 152, 320, 28, '#39406A'); p.r(0, 152, 320, 3, '#565E8E'); p.noise(0, 156, 320, 24, '#444C7A', .1, 8); for (let k = 0; k < 7; k++) p.r(8 + k * 48, 172, 22, 2, '#C9C2A4'); p.r(140, 138, 40, 16, '#2B3470'); p.rbox(134, 134, 52, 5, '#D8483E');
      p.rbox(22, 142, 34, 17, '#F4F6FA'); p.r(24, 144, 10, 6, '#7FB8D8'); p.r(38, 145, 3, 9, '#D8483E'); p.r(35, 148, 9, 3, '#D8483E'); p.r(22, 153, 34, 2, '#D8483E'); p.ell(30, 160, 4, 4, '#1D1B2B'); p.ell(48, 160, 4, 4, '#1D1B2B'); p.r(42, 139, 6, 3, '#D8483E');
    },
    anim(p, s, t) { if (s.rain) for (let i = 0; i < 60; i++) p.r(hash(i, 1, 60) * 320, (hash(i, 2, 60) * 180 + t * .17) % 176, 1, 4, '#8FA4DC'); },
    props() { return []; },
    light() { return { amb: [.78, .78, .92], L: [{ x: 160, y: 150, rx: 90, ry: 40, c: '#FFD98A', i: .4, glow: .12 }] }; },
    emit(p, s, t) {
      for (let f = 0; f < 4; f++) for (let c = 0; c < 9; c++) { const h = hash(c, f, 21); if (h > .56 && !(hash(c, f, (t / 6000) | 0) > .93)) { const X = 66 + c * 21.6 | 0, Y = 33 + f * 27; p.r(X, Y, 13, 15, h > .8 ? '#FFE3A0' : '#D9B86E'); p.r(X + 6, Y, 1, 15, '#A8844A'); p.r(X, Y, 13, 2, '#C99A54'); if (h > .86) { p.r(X + 3, Y + 7, 3, 8, '#8A6A4A'); p.r(X + 3, Y + 4, 3, 3, '#8A6A4A'); } } }
      p.r(141, 140, 38, 13, '#FFE9B0'); p.r(159, 140, 2, 13, '#C99A54'); if ((t / 450 | 0) % 2) p.r(42, 139, 6, 3, '#FF8A7E');
      (s.marks || []).forEach(([f, c, n], i) => { const X = 66 + c * 21.6 | 0, Y = 33 + f * 27, k = Math.sin(t / 260 + i) > 0 ? 1 : 0; p.r(X, Y, 13, 15, '#FFF3C4'); p.rbox(X - 1, Y - 5 - k, 15, 13, '#D8483E'); p.r(X + 5, Y + 7 - k, 3, 3, O); p.num(n, X + 5, Y - 1 - k, '#FFFFFF'); });
    }
  };

  /* ===== PHÒNG NỤ CƯỜI ===== */
  const SLOT = [[34, 22], [108, 14], [182, 22], [42, 66], [116, 60]];
  const st0 = () => G.MAY ? G.MAY.st.t : 0;
  S.phongcuoi = {
    id: 'phongcuoi', name: 'Phòng Nụ Cười', where: '', times: ['dem'], floor: [146, 176, 14, 306], hour: '', essence: '', years: { 1: '', 2: '', 3: '' }, spots: {}, SLOT,
    base(p) {
      p.r(0, 0, 320, 128, '#E8C79A'); for (let x = 0; x < 320; x += 20) { p.r(x, 0, 1, 128, '#C99E6C'); p.r(x + 1, 0, 1, 128, '#F4DCB4'); } p.noise(0, 0, 320, 128, '#DDB885', .05, 2); p.r(0, 118, 320, 10, '#A8744A'); p.r(0, 118, 320, 1, '#CE9A68');
      p.r(0, 128, 320, 52, '#B07A50'); for (let y = 0; y < 5; y++) { p.r(0, 128 + y * 11, 320, 1, '#8E5E3A'); for (let x = 0; x < 6; x++) p.r(x * 62 + (y % 2) * 30, 128 + y * 11, 1, 11, '#8E5E3A'); }
      p.rbox(90, 148, 140, 26, '#4F9484'); p.r(94, 151, 132, 20, '#69AE99'); for (let i = 0; i < 16; i++) p.r(97 + i * 8, 154, 4, 1, '#F2C98A');
      p.rbox(262, 100, 50, 14, '#D8483E'); p.r(263, 101, 48, 2, '#F07A6E'); p.rbox(258, 112, 58, 18, '#C23A32'); p.rbox(254, 108, 8, 24, '#D8483E'); p.r(260, 131, 4, 5, '#5E3C34'); p.r(308, 131, 4, 5, '#5E3C34'); p.rbox(284, 104, 14, 12, '#FFD166');
      for (const [x, y] of SLOT) { p.r(x + 24, y - 4, 2, 2, '#6B4A38'); p.dith(x + 3, y + 3, 48, 27, '#D2A873', .22); }
      p.rbox(8, 104, 16, 26, '#C86B4A'); for (let i = 0; i < 7; i++) { const a = -1.1 + i * .36; p.line(16, 104, 16 + Math.sin(a) * 17, 104 - Math.cos(a) * 24, '#3E8A5C'); p.ell(16 + Math.sin(a) * 17, 104 - Math.cos(a) * 24, 3, 2, i % 2 ? '#5BAA6E' : '#7CC47F'); }
    },
    anim(p, s) { (s.pics || []).forEach((im, i) => { if (im === undefined) return; const [x, y] = SLOT[i]; p.r(x + 24, y - 4, 1, 4, '#6B4A38'); p.rbox(x, y, 52, 31, '#8A5636'); p.r(x + 1, y + 1, 50, 1, '#C08A5C'); p.r(x + 2, y + 2, 48, 27, '#FFF8E8'); if (im) { p.c.imageSmoothingEnabled = true; p.c.drawImage(im, x + 2, y + 2, 48, 27); p.c.imageSmoothingEnabled = false; } else if (im === null) p.txt(String(i + 1), x + 26, y + 7, '#B79C80', { mid: 1, net: 1 }); }); /* ảnh cuối ca, dán băng dính */ (s.dan || []).forEach((im, i) => { if (!im) return; const x = 44 + i * 44, y = 101 + i % 2; p.r(x + 1, y + 1, 38, 25, '#A8744A88'); p.r(x, y, 38, 25, '#FFFDF4'); p.c.imageSmoothingEnabled = true; p.c.drawImage(im, x + 2, y + 2, 34, 19); p.c.imageSmoothingEnabled = false; p.r(x + 14, y - 2, 10, 4, '#FFE08ACC'); }); if (G.THUYEN) G.THUYEN.bay(p, st0()); G.THANG(p, s, st0()); },
    props() { return []; },
    light() { return { amb: [.56, .46, .46], L: [{ x: 160, y: 8, rx: 200, ry: 170, c: '#FFD08A', i: .62, glow: .08 }, { x: 60, y: 30, rx: 70, ry: 70, c: '#FFE0A8', i: .3, glow: .05 }] }; },
    emit(p, s, t) { for (let i = 0; i < 20; i++) { const x = 8 + i * 16, y = 5 + Math.sin(i * .9) * 2 + (i % 2); p.p(x, y - 1, '#6B4A38'); p.r(x, y, 2, 2, ['#FFE08A', '#FF9FB2', '#9EDBC0', '#A9CFFF'][(i + (t / 900 | 0)) % 4]); } }
  };
  G.boat = boat;
})(window);
