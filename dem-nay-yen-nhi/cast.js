/* cast.js — dàn nhân vật của game bốn người bạn nội trú
   QUY TẮC: dáng đầu của LiLa, Đức, Ngân là bản đã duyệt (12/2026). Không vẽ lại, chỉ thêm biểu cảm hoặc tư thế.
   Đầu = 17 hàng, thân = 8 hàng, chân = 4 hàng. Toạ độ tư thế tính trên lưới 20 cột, hàng 0 là đỉnh đầu. */
(function (G) {
  'use strict';
  const { Px } = G.PX;
  const W = 40, H = 44, OX = 10, HY = 9, TY = HY + 17, LY = HY + 25;   // khung hình một nhân vật
  const ANCHOR = { x: OX + 10, y: LY + 4 };                             // điểm chạm đất
  const mid = (rows, w) => rows.map(r => { const l = (w - r.length) >> 1; return ('.'.repeat(l) + r).padEnd(w, '.'); });

  const BASE = { o: '#3A2E4A', h: '#26212E', H: '#5E5274', x: '#4A4458', s: '#FFDCC4', d: '#F2BFA3', p: '#FF9C9C', m: '#8E2F48', r: '#F07A86', e: '#2A2233', w: '#FFFFFF', g: '#1F1A26', b: '#26212E', c: '#FFFFFF', C: '#D2DBEA', t: '#2BA59E', q: '#1E7F7A', S: '#555B74', M: '#C9D2DE', B: '#3D7BD9', n: '#4A5070', N: '#3A3F5C', k: '#26212E', T: '#7FD0F5', u: '#B98FA8' };

  const TORSO = ['....occtsssstcco....', '...occSttssttScco...', '...occSttqqttScco...', '...occMccttccBBco...', '...occcccccccccco...', '...occcccCCccccco...', '...occcccCCccccco...', '...oCCCCCCCCCCCCo...'];
  const TORSO_BACK = ['....occCCCCCCcco....', '...occcccccccccco...', '...occcccccccccco...', '...occcccCCccccco...', '...occcccCCccccco...', '...occcccCCccccco...', '...occcccCCccccco...', '...oCCCCCCCCCCCCo...'];
  const TORSO_SCRUB = ['....occtsssstcco....', '...occccttttcccco...'.slice(0, 20), '...occccctTccccco...'.replace('T', 't'), '...ocCccccccBBcCo...', '...ocCcccccccccCo...', '...ocCcccccccccCo...', '...ocCccccccccCCo...', '...oCCCCCCCCCCCCo...'];

  /* ---------- LiLa ---------- */
  const LILA = ['..........ooo.......', '........oohhho......', '......oohhhhHho.....', '....oohhhhhHHhhho...', '...ohhhhhhHHhhhhho..', '..ohhhhhhhHhhhhhhho.', '.oxhhhhhhHhhhhhhhxo.', '.oxhssssssssssshhxo.', '.oxssssssssssssssxo.', '.osggggggssggggggso.', '.osgswesggggswesgso.', '.osgseesgssgseesgso.', '.osggggggssggggggso.', '.osppssssssssssppso.', '.ossssssmwwmsssssso.', '..odssssmrrmssssdo..', '...oddsssmmsssddo...'];
  const LILA_BACK = LILA.slice(0, 7).concat(['.oxhhhhhHhhhhhhhhxo.', '.oxhhhhhHhhhhhhhhxo.', '.oxhhhhhhhhhhhhhhxo.', '.oxhhhhhhhhhhhhhhxo.', '.oxxhhhhhhhhhhhhxxo.', '.osxxhhhhhhhhhhxxso.', '.osxxxxhhhhhhxxxxso.', '..oxxxxxxxxxxxxxxo..', '...osxxxxxxxxxxso...', '....osssssssssso....']);
  /* ---------- Đức ---------- */
  const DUC = mid(['oooooooo', 'ooaaiaaaaiaaoo', 'oaaaaaaiaaaaaaao', 'oaaiaaaaaaaiaaao', 'oaaaaaaaaaaaaaaaao', 'oAAAAAAAAAAAAAAAAo', 'oxhhhhhhhhhhhhhhxo', 'oxssssssssssssssxo', 'oxsbbbssssssbbbsxo', 'osssssssssssssssso', 'ossswesssssswessso', 'ossseesssssseessso', 'osppssssssssssppso', 'osssssmwwwwmssssso', 'odssssmrrrrmssssdo', 'oddsssmmmmsssddo', 'ooddddddddoo'], 20);
  const DUC_BACK = DUC.slice(0, 5).concat(mid(['oaaaaaaaaaaaaaaaao', 'oaaaaiaaaaaaiaaaao', 'oaaaaaaaaaaaaaaaao', 'oAAAAAAaaaaAAAAAAo', 'oxhhhhAAAAAAhhhhxo', 'osxhhhhAAAAhhhhxso', 'osxxhhhahhahhhxxso', 'osxxhhhahhahhhxxso', 'osxxxxxxxxxxxxxxso', 'oddxxxxxxxxxxxxddo', 'oddxxxxxxxxxxddo'.slice(0, 16), 'oossssssssoo'], 20));
  /* ---------- Ngân (22 cột vì tóc dài) ---------- */
  const NTOP = ['......oooooooo......', '....oohhhhhhhhoo....', '...ohhhhhhHHhhhho...', '..ohhhhhhHHhhkkhho..', '.ohhhhhhHhhhhkkhhho.', '.ohhhhhhhhhhhhhhhho.', 'ohhhhhhhhhhhhhhhhhho', 'ohhhhhhhhhhhssshhhho', 'ohhhhhhhhsssssssshho'];
  const NFACE = ['.osssssssssssssssso.', '.ossswesssssswessso.', '.ossseesssssseessso.', '.osssssssssssssssso.', '.osppssssssssssppso.', '.osssssssmmssssssso.', '..odssssssssssssdo..', '...oddssssssssddo...'];
  const widen = (r, on) => { let L = ('.' + r + '.').split(''); if (on) { let j = 0; while (L[j] === '.') j++; for (let k = 1; k < j; k++) L[k] = 'h'; L[0] = 'o'; j = L.length - 1; while (L[j] === '.') j--; for (let k = j + 1; k < L.length - 1; k++) L[k] = 'h'; L[L.length - 1] = 'o'; } return L.join(''); };
  const NGAN = NTOP.map(r => widen(r)).concat(NFACE.map(r => widen(r, 1)));
  const NGAN_BACK = NTOP.map(r => widen(r.replace(/s/g, 'h').replace(/k/g, 'h'))).concat(['ohhhhhhhhHhhhhhhhhhhho', 'ohhhhhhhhHhhhhhhhhhhho', 'ohhhhhhhhhhhhhhHhhhhho', 'ohhhhHhhhhhhhhhHhhhhho', 'ohhhhHhhhhhhhhhhhhhhho', 'ohhhhhhhhhhhhhhhhhhhho', 'ohhhhhhhhhhHhhhhhhhhho', 'ohhhhhhhhhhHhhhhhhhhho']);
  /* ---------- Noan ---------- */
  const NA = mid(['oooooooo', 'ooaaiaaaaiaaoo', 'oaaaaaaiaaaaaaao', 'oaaiaaaaaaaiaaao', 'oaaaaaaaaaaaaaaaao', 'oAAAAAAAAAAAAAAAAo', 'ohhhhhHHhhhhhhhhho', 'ohhhhhhhhhhhhhhhho', 'ohhhshhssshhshhhho', 'ohhsssssssssssshho', 'ohhswesssssswebhho'.replace('b', 's'), 'ohhseesssssseeshho', 'ohhsssssssssssshho', 'ohhppsssssssspphho', 'ohhssssmssmsssshho', 'ohhdssssmmssssdhho', 'ohhodddddddddohho'.slice(0, 5) + 'ddddddd' + 'ohho'], 20);
  const NA_BACK = NA.slice(0, 5).concat(mid(['oaaaaaaaaaaaaaaaao', 'oaaaaiaaaaaaiaaaao', 'oAAAAAAaaaaAAAAAAo', 'ohhhhhAAAAAAhhhhho', 'ohhhhhhAAAAhhhhhho', 'ohhhhhhahhahhhhhho', 'ohhhHhhahhahhhhhho', 'ohhhHhhhhhhhhhhhho', 'ohhhhhhhhhhhhHhhho', 'ohhhhhhhhhhhhHhhho', 'ohhhhhhhhhhhhhhhho', 'oohhhhhhhhhhhhoo'], 20));

  const CAST = {
    lila: { id: 'lila', name: 'LiLa', role: 'BSNT Hồi sức cấp cứu', symbol: 'Đồng hồ đeo tay', gesture: 'watch', rhythm: 'Bước dài và nhanh hơn ba người kia.', breath: 1600, walk: 118, speed: 1.25, sway: 0, blink: [2200, 4600], normal: 'grin',
      head: LILA, back: LILA_BACK, torso: TORSO, tback: TORSO_BACK, pal: {} },
    duc: { id: 'duc', name: 'Hoàng', role: 'BSNT Hồi sức cấp cứu', symbol: 'Máy ảnh', gesture: 'camera', rhythm: 'Lười và lắc nhẹ, như đang đứng dựa. Cười thì rung cả người.', breath: 2000, walk: 150, speed: .9, sway: 1, blink: [2600, 5200], normal: 'grinWide', brows: 1,
      head: DUC, back: DUC_BACK, torso: TORSO, tback: TORSO_BACK, pal: { s: '#E8B48E', d: '#CF9670', p: '#E88A7A', h: '#2A1F1A', x: '#3E2E26', b: '#2A1F1A', a: '#4A9CF0', A: '#2C5FB8', i: '#FFFFFF', t: '#3B5BA8', q: '#2C4580', m: '#7A2A3A', r: '#E06A7A', B: '#FFD166' } },
    ngan: { id: 'ngan', name: 'Kina', role: 'BSNT Nội khoa', symbol: 'Sổ bìa vàng', gesture: 'book', rhythm: 'Bước nhỏ, nhanh.', breath: 1400, walk: 100, speed: 1.05, sway: 0, blink: [2200, 4200], normal: 'tiny', wide: 1, longHair: 1,
      head: NGAN, back: NGAN_BACK, torso: TORSO, tback: TORSO_BACK, pal: { h: '#2B1D24', H: '#6A3D52', k: '#26212E', K: '#FFD166', t: '#E86A8A', q: '#B84A6A', S: '#E9EEF6', M: '#FFFFFF', b: '#4A2F38' } },
    ngocanh: { id: 'ngocanh', name: 'Noan', role: 'BSNT Gây mê hồi sức', symbol: 'Máy đếm nhịp', gesture: 'tap', rhythm: 'Tĩnh, gần như không lắc. Bước nào cũng bằng nhau.', breath: 2200, walk: 250, speed: .8, sway: 0, blink: [3000, 5000], normal: 'smile', scrub: 1,
      head: NA, back: NA_BACK, torso: TORSO_SCRUB, tback: TORSO_BACK, pal: { h: '#231A26', H: '#54405E', x: '#231A26', a: '#C4A4EC', A: '#8A64C0', i: '#F7F0FF', c: '#8E5AA8', C: '#6E4088', t: '#5C3478', q: '#5C3478', S: '#8E5AA8', M: '#8E5AA8', B: '#FFD166', n: '#5C3478', N: '#48285F', b: '#3A2A40' } }
  };
  CAST.ngan.head = CAST.ngan.head.map(r => r.replace(/k/g, 'K'));

  /* ---------- BIỂU CẢM ---------- mắt trái cột 5–6, mắt phải 13–14, hàng 10–11 */
  const L = 5, R = 13;
  const both = f => [...f(L, -1), ...f(R, 1)];
  const EYES = {
    open: both(x => [[x, 10, 'w'], [x + 1, 10, 'e'], [x, 11, 'e'], [x + 1, 11, 'e']]),
    shut: both(x => [[x, 11, 'e'], [x + 1, 11, 'e']]),
    happy: both(x => [[x, 10, 'e'], [x + 1, 10, 'e'], [x - 1, 11, 'e'], [x + 2, 11, 'e']]),
    wide: both(x => [[x, 10, 'w'], [x + 1, 10, 'w'], [x, 11, 'e'], [x + 1, 11, 'w']]),
    tired: both(x => [[x, 10, 'd'], [x + 1, 10, 'd'], [x, 11, 'e'], [x + 1, 11, 'e'], [x, 12, 'u'], [x + 1, 12, 'u']]),
    down: both(x => [[x, 10, 'd'], [x + 1, 10, 'd'], [x, 11, 'e'], [x + 1, 11, 'e']]),
    wet: both(x => [[x, 10, 'w'], [x + 1, 10, 'e'], [x, 11, 'e'], [x + 1, 11, 'T']]),
    hard: both(x => [[x, 10, 'e'], [x + 1, 10, 'e'], [x, 11, 'e'], [x + 1, 11, 'w']])
  };
  const BROW = {
    none: [], flat: both(x => [[x - 1, 8, 'b'], [x, 8, 'b'], [x + 1, 8, 'b']]).map(a => a), up: both(x => [[x - 1, 7, 'b'], [x, 7, 'b'], [x + 1, 7, 'b']]),
    sad: [[7, 8, 'b'], [6, 8, 'b'], [5, 9, 'b'], [12, 8, 'b'], [13, 8, 'b'], [14, 9, 'b']], mad: [[4, 8, 'b'], [5, 8, 'b'], [6, 9, 'b'], [15, 8, 'b'], [14, 8, 'b'], [13, 9, 'b']]
  };
  const MOUTH = {
    grin: [[8, 14, 'm'], [9, 14, 'w'], [10, 14, 'w'], [11, 14, 'm'], [8, 15, 'm'], [9, 15, 'r'], [10, 15, 'r'], [11, 15, 'm'], [9, 16, 'm'], [10, 16, 'm']],
    grinWide: [[7, 13, 'm'], [8, 13, 'w'], [9, 13, 'w'], [10, 13, 'w'], [11, 13, 'w'], [12, 13, 'm'], [7, 14, 'm'], [8, 14, 'r'], [9, 14, 'r'], [10, 14, 'r'], [11, 14, 'r'], [12, 14, 'm'], [8, 15, 'm'], [9, 15, 'm'], [10, 15, 'm'], [11, 15, 'm']],
    smile: [[8, 14, 'm'], [11, 14, 'm'], [9, 15, 'm'], [10, 15, 'm']], tiny: [[9, 14, 'm'], [10, 14, 'm']], flat: [[8, 15, 'm'], [9, 15, 'm'], [10, 15, 'm']],
    o: [[9, 14, 'm'], [10, 14, 'm'], [8, 15, 'm'], [9, 15, 'r'], [10, 15, 'r'], [11, 15, 'm'], [9, 16, 'm'], [10, 16, 'm']], open: [[9, 14, 'm'], [10, 14, 'm'], [9, 15, 'r'], [10, 15, 'r']],
    frown: [[9, 14, 'm'], [10, 14, 'm'], [8, 15, 'm'], [11, 15, 'm']], wavy: [[8, 15, 'm'], [9, 14, 'm'], [10, 15, 'm'], [11, 14, 'm']], grit: [[7, 14, 'm'], [8, 14, 'w'], [9, 14, 'w'], [10, 14, 'w'], [11, 14, 'w'], [12, 14, 'm'], [8, 15, 'm'], [9, 15, 'm'], [10, 15, 'm'], [11, 15, 'm']]
  };
  const TEARS = both((x, s) => [[x + (s < 0 ? 0 : 1), 12, 'T'], [x + (s < 0 ? 0 : 1), 13, 'T'], [x + (s < 0 ? 0 : 1), 14, 'T']]);
  const SWEAT = [[16, 7, 'T'], [16, 8, 'T'], [15, 8, 'T']];
  const EXPR = {
    normal: { vn: 'Thường', eyes: 'open' }, lang: { vn: 'Lặng', eyes: 'open', mouth: 'flat' }, smile: { vn: 'Mỉm cười', eyes: 'open', mouth: 'smile' }, happy: { vn: 'Vui', eyes: 'happy', mouth: 'grin' }, laugh: { vn: 'Cười phá', eyes: 'happy', mouth: 'grinWide', brow: 'up' },
    shock: { vn: 'Sốc', eyes: 'wide', mouth: 'o', brow: 'up' }, worry: { vn: 'Lo', eyes: 'open', mouth: 'wavy', brow: 'sad', add: SWEAT }, sad: { vn: 'Buồn', eyes: 'down', mouth: 'frown', brow: 'sad' }, cry: { vn: 'Khóc', eyes: 'wet', mouth: 'wavy', brow: 'sad', add: TEARS },
    tired: { vn: 'Kiệt sức', eyes: 'tired', mouth: 'flat', noBlush: 1 }, angry: { vn: 'Giận', eyes: 'hard', mouth: 'grit', brow: 'mad' }, focus: { vn: 'Tập trung', eyes: 'open', mouth: 'flat', brow: 'mad' }, sleep: { vn: 'Ngủ', eyes: 'shut', mouth: 'tiny' }
  };

  /* ---------- ĐỒ VẬT CẦM TAY ---------- */
  const PP = { o: '#3A2E4A', k: '#3B3A48', K: '#5A5A6E', w: '#FFFFFF', b: '#4A7FA8', B: '#A9DCF2', y: '#FFD166', Y: '#D99A2B', r: '#D8483E', n: '#8A5636', N: '#6B3F28', c: '#F4E9D0', g: '#C9D2DE', s: '#FFDCC4' };
  const PROPS = {
    camera: ['...oooo...', 'ooookkoooo', 'oKKKKKKKyo', 'okkobbokko', 'okkbBBbkko', 'okkobbokko', 'oooooooooo'], bowl: ['..wcww..', '.wwwwww.', 'oooooooo', 'ogbgbgbo', '.oggggo.', '..oooo..'],
    book: ['oooooooo', 'oyyyyyYo', 'oycccyYo', 'oyyyyyYo', 'oyyyyyYo', 'oooooooo'], bookOpen: ['ooooooooooo', 'occccoccc' + 'co', 'ocggcocggco', 'occccocccco', 'ocggcocggco', 'oyyyyoyyyyo', 'ooooooooooo'],
    phone: ['ooo', 'oBo', 'oBo', 'obo', 'ooo'], metroL: ['..o.....', '..oooo..', '...oNno.', '..onoyno', '..onnono', '.onnnnoo', '.oyyyyyo', '.ooooooo'], metroR: ['.....o..', '..oooo..', '.onNo...', 'onyono..', 'ononno..', 'oonnnno.', 'oyyyyyo.', 'ooooooo.'],
    watch: ['oYYo', 'oywo', 'oYYo'], sticks: ['n.n', 'n.n', 'n.n', 'n.n'], chart: ['ooooooo', 'ocgggco', 'occccco', 'ocgggco', 'occccco', 'ocggcco', 'ooooooo'], peace: ['s.s', 's.s', 'sss', 'sso'], cup: ['oooo.', 'owwoo', 'owrwo', 'owwoo', 'oooo.']
  };

  /* ---------- TƯ THẾ ---------- tay: [khuỷu x, khuỷu y, bàn tay x, bàn tay y] hoặc 0 = buông */
  const f = (ms, o) => ({ ms, b: 0, h: 0, hx: 0, L: 0, R: 0, ll: 0, lr: 0, ...o });
  const POSES = {
    idle: { vn: 'Đứng thở', fr: c => [f(c.breath / 2, {}), f(c.breath / 2, { h: 1, hx: c.sway })] },
    walk: { vn: 'Đi', fr: c => [f(c.walk, {}), f(c.walk, { b: -1, ll: 1, aR: 1 }), f(c.walk, {}), f(c.walk, { b: -1, lr: 1, aL: 1 })] },
    wave: { vn: 'Vẫy tay', fr: () => [f(220, { R: [20, 17, 20, 8] }), f(220, { R: [20, 17, 22, 8] })] },
    cheer: { vn: 'Nhảy mừng', fr: () => [f(170, { L: [-1, 16, 0, 8], R: [19, 16, 18, 8] }), f(170, { b: -3, ll: 3, lr: 3, L: [-2, 14, -1, 6], R: [20, 14, 19, 6] })] },
    sit: { vn: 'Ngồi', fr: c => [f(c.breath / 2, { sit: 1 }), f(c.breath / 2, { sit: 1, h: 1 })] },
    eat: { vn: 'Ăn cơm', fr: () => [f(420, { sit: 1, h: 1, L: [2, 22, 5, 21], R: [17, 22, 13, 20], prop: ['bowl', 6, 18, 1], p2: ['sticks', 12, 15, 1] }), f(260, { sit: 1, L: [2, 22, 5, 21], R: [17, 20, 13, 17], prop: ['bowl', 6, 18, 1], p2: ['sticks', 11, 13, 1], ex: 'open' }), f(260, { sit: 1, h: 1, L: [2, 22, 5, 21], R: [17, 20, 13, 17], prop: ['bowl', 6, 18, 1], p2: ['sticks', 11, 13, 1] })] },
    phone: { vn: 'Nghe điện thoại', fr: () => [f(700, { R: [20, 19, 18, 13], p2: ['phone', 18, 9, 1] }), f(700, { h: 1, R: [20, 20, 18, 14], p2: ['phone', 18, 10, 1] })] },
    chart: { vn: 'Xem hồ sơ', fr: () => [f(900, { h: 1, L: [1, 22, 5, 21], R: [18, 22, 13, 21], prop: ['chart', 7, 18, 1], look: 'down' }), f(300, { h: 1, L: [1, 22, 5, 21], R: [18, 22, 13, 20], prop: ['chart', 7, 18, 1], look: 'down' })] },
    doze: { vn: 'Ngủ gật', fr: () => [f(900, { sit: 1, h: 1, ex: 'sleep' }), f(900, { sit: 1, h: 2, ex: 'sleep' }), f(500, { sit: 1, h: 3, ex: 'sleep' }), f(160, { sit: 1, h: 0, ex: 'sleep' })] },
    hide: { vn: 'Che mặt', fr: () => [f(600, { R: [18, 19, 12, 12] }), f(600, { h: 1, R: [18, 20, 12, 13] })] },
    /* cử chỉ riêng */
    watch: { vn: 'Xem đồng hồ', of: 'lila', fr: () => [f(160, { L: [0, 22, 3, 22] }), f(1100, { h: 1, L: [0, 23, 6, 20], prop: ['watch', 4, 19, 1], look: 'down' }), f(160, { L: [0, 22, 3, 22] }), f(700, {})] },
    camera: { vn: 'Giơ máy ảnh', of: 'duc', fr: () => [f(500, { L: [1, 22, 4, 21], R: [18, 22, 14, 21], prop: ['camera', 5, 17, 1] }), f(900, { h: 1, L: [0, 17, 3, 12], R: [19, 17, 15, 12], prop: ['camera', 5, 8, 1] }), f(110, { h: 1, L: [0, 17, 3, 12], R: [19, 17, 15, 12], prop: ['camera', 5, 8, 1], flash: 1 }), f(500, { h: 1, L: [0, 17, 3, 12], R: [19, 17, 15, 12], prop: ['camera', 5, 8, 1] })] },
    laugh: { vn: 'Cười rung người', of: 'duc', fr: () => [f(75, { hx: -1, ex: 'laugh' }), f(75, { hx: 1, b: -1, ex: 'laugh' })] },
    book: { vn: 'Mở sổ bìa vàng', of: 'ngan', fr: () => [f(500, { L: [1, 22, 4, 21], R: [18, 22, 14, 21], prop: ['book', 6, 18, 1] }), f(1300, { h: 1, L: [1, 22, 3, 21], R: [18, 22, 15, 21], prop: ['bookOpen', 5, 18, 1], look: 'down' }), f(140, { h: 1, L: [1, 22, 3, 21], R: [18, 22, 12, 20], prop: ['bookOpen', 5, 18, 1], look: 'down' })] },
    hair: { vn: 'Buộc lại tóc', of: 'ngan', fr: () => [f(300, { L: [-2, 17, 1, 13], R: [21, 17, 17, 13], armsBack: 1 }), f(420, { h: 1, L: [-3, 14, 1, 11], R: [22, 14, 17, 11], armsBack: 1 }), f(300, { L: [-3, 15, 1, 12], R: [22, 15, 17, 12], armsBack: 1 })] },
    tap: { vn: 'Kiểm tra lại', of: 'ngocanh', fr: () => [f(150, { R: [18, 22, 13, 19] }), f(130, { R: [18, 22, 14, 20] }), f(150, { R: [18, 22, 13, 19] }), f(300, { R: [18, 22, 14, 20] }), f(260, { h: 1 }), f(800, {})] },
    beat: { vn: 'Máy đếm nhịp', of: 'ngocanh', fr: () => [f(545, { L: [1, 22, 5, 22], R: [18, 22, 13, 22], prop: ['metroL', 6, 15, 1] }), f(545, { L: [1, 22, 5, 22], R: [18, 22, 13, 22], prop: ['metroR', 6, 15, 1] })] }
  };

  /* ---------- GHÉP HÌNH ---------- */
  const FEAT = /[gewpmrb]/;
  function split(head) {   // tách nét mặt khỏi đầu để nét mặt dời được khi quay
    const base = [], feat = []; head.forEach((row, y) => { let s = ''; for (let x = 0; x < row.length; x++) { const ch = row[x]; if (FEAT.test(ch)) { feat.push([x, y, ch]); s += 's'; } else s += ch; } base.push(s); }); return { base, feat };
  }
  const mkGrid = () => Array.from({ length: H }, () => Array(W).fill('.'));
  const put = (g, x, y, ch) => { if (ch !== '.' && x >= 0 && y >= 0 && x < W && y < H) g[y][x] = ch; };
  const stamp = (g, rows, x, y) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) put(g, x + i, y + j, r[i]); });
  function armRest(g, side, y, bare, kb) {
    const o = side < 0 ? OX : OX + 19, m = side < 0 ? OX + 1 : OX + 18, n = side < 0 ? OX + 2 : OX + 17;
    put(g, m, y, 'o'); put(g, n, y, 'o');
    const n5 = kb ? 3 : 5; for (let j = 1; j <= n5; j++) { const sk = bare && j > 2; put(g, o, y + j, 'o'); put(g, m, y + j, sk ? 's' : 'c'); put(g, n, y + j, sk ? 'd' : 'C'); }
    put(g, o, y + n5 + 1, 'o'); put(g, m, y + n5 + 1, 's'); put(g, n, y + n5 + 1, 's'); put(g, m, y + n5 + 2, 'o'); put(g, n, y + n5 + 2, 'o');
  }
  function armTo(g, side, a, dy, bare) {   // tay khớp: vai → khuỷu → bàn tay, tự viền
    const t = mkGrid(), sx = side < 0 ? 3 : 15, sy = 19, pts = [];
    const seg = (x0, y0, x1, y1, part) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) pts.push([Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), part]); };
    seg(sx, sy, a[0], a[1], 0); seg(a[0], a[1], a[2], a[3], 1);
    for (const [x, y, part] of pts) { const sk = bare && part; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) put(t, OX + x + i, HY + y + j + dy, j ? (sk ? 'd' : 'C') : (sk ? 's' : 'c')); }
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) put(t, OX + a[2] + i, HY + a[3] + j + dy, 's');
    const out = []; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (t[y][x] === '.' && (t[y - 1][x] !== '.' || t[y + 1][x] !== '.' || t[y][x - 1] !== '.' || t[y][x + 1] !== '.')) out.push([x, y]);
    const blend = (x, y) => (y - HY - dy) >= 18 && (side < 0 ? x < OX + 6 && x > OX + 3 : x > OX + 13 && x < OX + 16);  // chỗ nối vai không viền
    for (const [x, y] of out) if (!blend(x, y)) put(g, x, y, 'o');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) put(g, x, y, t[y][x]);
  }
  function leg(g, x, top, lift, right) {
    const sh = LY + 2 - lift, q = right ? 1 : 0; for (let y = top; y < sh; y++) { put(g, x, y, 'o'); put(g, x + 1, y, right ? 'n' : 'n'); put(g, x + 2, y, 'N'); put(g, x + 3, y, 'o'); }
    put(g, x - 1 + q, sh, 'o'); for (let i = 0; i < 3; i++) put(g, x + i + q, sh, 'k'); put(g, x + 3 + q, sh, 'o'); for (let i = 0; i < 3; i++) put(g, x + i + q, sh + 1, 'o');
  }
  function lap(g) {        // ngồi: đùi gấp về phía người xem, thân hạ 2 ô
    const y = LY + 1; for (const x of [OX + 4, OX + 10]) { for (let i = 0; i < 6; i++) { put(g, x + i, y, i === 0 || i === 5 ? 'o' : 'n'); put(g, x + i, y + 1, i === 0 || i === 5 ? 'o' : 'N'); } for (let i = 1; i < 5; i++) { put(g, x + i, y + 2, i === 1 || i === 4 ? 'o' : 'k'); put(g, x + i, y + 3, 'o'); } }
  }

  const cache = new Map(); let ver = 0;
  function frame(ch, pose, i, expr, o) {
    o = o || {}; const c = typeof ch === 'string' ? CAST[ch] : ch, P = POSES[pose] || POSES.idle, fr = P.fr(c), F = fr[i % fr.length];
    const key = [c.id, ver, pose, i % fr.length, expr, o.look || 0, o.back ? 1 : 0, o.blink ? 1 : 0, o.talk ? 1 : 0, o.be ? 1 : 0].join('|'); if (cache.has(key)) return cache.get(key);
    const g = mkGrid(), sit = F.sit ? 2 : 0, b = F.b + sit, bare = c.scrub, pal = { ...BASE, ...c.pal };
    const kb = o.be ? (F.map && !o.back ? (F.map.length > 9 ? 2 : 0) : 3) : 0, ngan = rows => kb ? rows.filter((_, j) => j < 2 || j >= 2 + kb) : rows;   // trẻ con: thân ngắn đi, tay, đầu, đồ cầm hạ theo cùng một số ô
    const map = F.map && !o.back ? ngan(F.map) : null, ha = (map ? 12 - map.length : kb);   // thân vẽ tay cho tư thế mới; đầu luôn là đầu gốc
    const arms = () => { if (F.L) armTo(g, -1, F.L, b + ha, bare); else armRest(g, -1, TY + 1 + b + (F.aL || 0) + (map ? 0 : kb), bare, kb); if (F.R) armTo(g, 1, F.R, b + ha, bare); else armRest(g, 1, TY + 1 + b + (F.aR || 0) + (map ? 0 : kb), bare, kb); };
    if (map) stamp(g, map, OX - 3, TY + b + ha); else if (sit) lap(g); else { leg(g, OX + 5, LY + F.b, F.ll); leg(g, OX + 11, LY + F.b, F.lr, 1); }
    if (!map) stamp(g, ngan(o.back ? c.tback : c.torso), OX, TY + b + kb);
    if (c.longHair) { const y = TY + b + ha + (F.h > 1 ? 1 : 0); for (const [x, s] of [[OX - 1, 1], [OX + 18, -1]]) { stamp(g, ['ohho', s > 0 ? 'ohho' : 'ohho', '.oo.'], x - (s > 0 ? 0 : 1) + (s > 0 ? 0 : 0), y); } if (o.back) stamp(g, ['.ohhhhhhhhhhhhhhhho.', '..ohhhhhhhhhhhhhho..', '...oooooooooooooo...'], OX, y); }
    if (F.armsBack || o.back) arms();
    if (!F.armsBack && !o.back && F.L && F.L[3] >= 16 || (!F.armsBack && !o.back && !F.L)) { }
    const hx = OX - (c.wide ? 1 : 0) + F.hx, hy = HY + b + F.h + ha;
    const high = v => v && v[3] < 17;                 // tay đưa lên mặt thì vẽ sau đầu
    if (!F.armsBack && !o.back) { if (!high(F.L)) { if (F.L) armTo(g, -1, F.L, b + ha, bare); else if (!map) armRest(g, -1, TY + 1 + b + (F.aL || 0) + kb, bare, kb); } if (!high(F.R)) { if (F.R) armTo(g, 1, F.R, b + ha, bare); else if (!map) armRest(g, 1, TY + 1 + b + (F.aR || 0) + kb, bare, kb); } }
    if (o.back) stamp(g, c.back, hx, hy);
    else {
      const { base, feat } = split(c.head), dx0 = Math.max(-2, Math.min(2, o.look || 0)), wide = c.wide ? 1 : 0, E = EXPR[F.ex && EXPR[F.ex] ? F.ex : expr] || EXPR.normal, custom = c.faces && c.faces[expr];
      stamp(g, base, hx, hy);
      const skin = (x, y) => { const r = base[y]; const ch = r && r[x]; return ch === 's' || ch === 'd'; };
      const feats = []; let dx = dx0; const thay = (x, y) => skin(x + wide + dx, y);
      for (const [x, y, k] of feat) if (k === 'g' || (k === 'p' && !E.noBlush)) feats.push([x - wide, y, k]);
      if (custom) feats.push(...custom); else {
        let ey = E.eyes; if (o.blink && (ey === 'open' || ey === 'wide' || ey === 'hard' || ey === 'wet')) ey = 'shut'; if (F.look === 'down' && ey === 'open') ey = 'down'; if (pose === 'camera' && i % fr.length) ey = 'open';
        let mo = E.mouth || c.normal; if (o.talk) mo = 'open'; if (F.ex === 'open') mo = 'o'; if (mo === 'grin' && c.id === 'duc') mo = 'grinWide';
        const br = E.brow || (c.brows ? 'flat' : 'none'); while (dx && EYES[ey].some(([x, y]) => !thay(x, y))) dx -= Math.sign(dx); const may = BROW[br].filter(([x, y]) => thay(x, y) && thay(19 - x, y) && !(c.id === 'lila' && y > 8)); feats.push(...(may.length === BROW[br].length ? may : []), ...EYES[ey].filter(([x, y]) => !(c.id === 'lila' && y < 10)), ...MOUTH[mo], ...(E.add || []).filter(([x, y, k]) => k !== 'p' || (thay(x, y) && thay(19 - x, y))));
      }
      for (const [x, y, k] of feats) { const X = x + wide + (k === 'T' && x === 16 ? 0 : dx); if (skin(X, y) || (k === 'g' && base[y] && base[y][X] !== '.' && base[y][X] !== 'o' && base[y][X] !== 'h')) put(g, hx + X, hy + y, k); }
    }
    const px = new Px(W, H);
    const flush = () => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = g[y][x]; if (k !== '.') px.p(x, y, pal[k] || '#f0f'); } for (const r of g) r.fill('.'); };
    flush();
    if (!o.back) {
      const props = [F.prop, F.p2].filter(Boolean), draw = p => px.map(PROPS[p[0]], { ...PP, s: pal.s }, OX + p[1], HY + p[2] + b + ha + (p[2] < 17 && !sit ? 0 : 0));
      props.forEach(draw);
      if (high(F.L)) armTo(g, -1, F.L, b + ha, bare); if (high(F.R)) armTo(g, 1, F.R, b + ha, bare); flush();
      if (F.prop && F.prop[0] !== 'camera' && F.prop[0] !== 'watch' || F.p2) for (const v of [F.L, F.R]) if (v && !high(v)) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) px.p(OX + v[2] + k, HY + v[3] + j + b + ha, j ? pal.d : pal.s);
      if (F.p2) draw(F.p2);
      if (F.flash) { px.c.fillStyle = '#fff'; for (const [x, y, w, h] of [[8, 6, 5, 5], [10, 1, 1, 15], [3, 8, 15, 1]]) px.c.fillRect(OX + x, HY + y + b, w, h); }
    }
    cache.set(key, px.cv); return px.cv;
  }

  /* ---------- BONG BÓNG CẢM XÚC ---------- */
  const EM = { '!': ['..r..', '..r..', '..r..', '.....', '..r..'], '?': ['.bb..', '...b.', '..b..', '.....', '..b..'], '...': ['.....', '.....', 'g.g.g', '.....', '.....'], tim: ['.r.r.', 'rrrrr', 'rrrrr', '.rrr.', '..r..'], zz: ['bbb..', '..b..', '.b.bb', 'bbb.b', '...bb'], not: ['..bbb', '..b.b', '..b.b', 'bbbbb', 'bb.bb'], sao: ['..y..', '.yyy.', 'yyyyy', '.yyy.', '.y.y.'], giot: ['..b..', '..b..', '.bbb.', '.bbb.', '..b..'] };
  const EP = { r: '#D8483E', b: '#3D7BD9', g: '#6A5E78', y: '#E8A020' };
  function emote(px, k, x, y) { px.rbox(x - 5, y - 11, 11, 10, '#FFF8E8'); px.r(x - 1, y - 2, 3, 1, '#FFF8E8'); px.p(x - 1, y - 1, '#3A2E4A'); px.p(x + 1, y - 1, '#3A2E4A'); px.p(x, y - 1, '#FFF8E8'); px.p(x, y, '#3A2E4A'); px.map(EM[k] || EM['!'], EP, x - 2, y - 9); }

  /* ---------- MỘT DIỄN VIÊN TRÊN SÂN KHẤU ---------- */
  class Actor {
    constructor(id, o) { this.id = id; this.c = CAST[id]; this.x = 160; this.y = 150; this.pose = 'idle'; this.expr = 'normal'; this.look = 0; this.back = false; this.i = 0; this.t = Math.random() * 900; this.bl = 1500 + Math.random() * 3000; this.bk = 0; this.em = null; this.live = 1500 + Math.random() * 4000; Object.assign(this, o || {}); /* nằm viện thì mặc áo bệnh nhân */ if (this.bed && id === 'ong') this.c = CAST.ongv || (CAST.ongv = { ...this.c, id: 'ongv', pal: { ...this.c.pal, c: '#CFE2EC', C: '#A9C4D4', t: '#E6F0F5', q: '#BCD2DE', S: '#CFE2EC', M: '#CFE2EC', B: '#A9C4D4' } }); this.home = { x: this.x, y: this.y, pose: this.pose, expr: this.expr, look: this.look, back: this.back }; }
    set(o) { if (o.pose && o.pose !== this.pose) { this.i = 0; this.t = 0; } Object.assign(this, o); return this; }
    update(dt, now) {
      const fr = POSES[this.pose].fr(this.c); this.t += dt; let n = 0; while (this.t >= fr[this.i % fr.length].ms && n++ < 20) { this.t -= fr[this.i % fr.length].ms; this.i = (this.i + 1) % fr.length; }
      this.bl -= dt; if (this.bl < 0) { this.bk = 125; const b = this.c.blink; this.bl = b[0] + Math.random() * (b[1] - b[0]); } if (this.bk > 0) this.bk -= dt; if (this.nhun > 0) this.nhun -= dt;
      if (this.em && (this.em.t -= dt) < 0) this.em = null;
      if (this.to) { const v = .042 * this.c.speed * dt, dx = this.to.x - this.x, dy = this.to.y - this.y, d = Math.hypot(dx, dy); if (d <= v) { this.x = this.to.x; this.y = this.to.y; const cb = this.to.cb; this.to = null; this.nhun = 170; this.set({ pose: 'idle', look: 0 }); cb && cb(); } else { this.x += dx / d * v; this.y += dy / d * v; this.look = Math.abs(dx) > 3 ? (dx > 0 ? 2 : -2) : 0; if (this.pose !== 'walk') this.set({ pose: 'walk' }); } }
    }
    walkTo(x, y, cb) { this.to = { x, y, cb }; }
    emote(k, t) { this.em = { k, t: t || 1800 }; }
    khung() { const f = frame(this.c, this.mang && G.TUTHE ? G.TUTHE(this) : this.pose, this.i, this.expr, { look: this.look, back: this.back, be: this.be, blink: this.bk > 0, talk: this.talk && Math.floor(this.t / 110) % 2 }); return f.cv || f; }
    draw(px) { px.img(this.khung(), Math.round(this.x) - ANCHOR.x, Math.round(this.y) - ANCHOR.y); }
    top(px) { if (this.em) emote(px, this.em.k, Math.round(this.x), Math.round(this.y) - 32 - (Math.floor(this.em.t / 300) % 2)); }
  }

  /* ---------- NHÂN VẬT PHỤ TRONG CẢNH ---------- */
  const CAT = { o: '#3A2E4A', a: '#E89A4E', A: '#C4742E', w: '#FFF3DF', p: '#F28C8C', e: '#2A2233', G: '#D9B48A' };
  const CATS = {
    1: [['.o...o.....', 'oao.oao....', 'oaaaaao..o.', 'oeaaaeo.oao', 'owwpwwo.oao', '.oaaaooooao', '..oaAaaAao.', '..owoooowo.', '..oo...oo..'], ['.o...o.....', 'oao.oao..o.', 'oaaaaao.oao', 'oeaaaeo.oao', 'owwpwwo.oao', '.oaaaooooao', '..oaAaaAao.', '..owoooowo.', '..oo...oo..']],
    2: [['.o..o.......', 'oaooao......', 'oaaaaao...o.', 'oeaaeao..oao', 'owppwao..oao', '.owwao..oao.', '.oaaaoooaao.', '.oaAaaAaaao.', '.oaaaaaaaao.', '.owwoooowwo.', '.ooo....ooo.'], ['.o..o.......', 'oaooao......', 'oaaaaao..o..', 'oeaaeao.oao.', 'owppwao.oao.', '.owwao..oaao', '.oaaaoooaao.', '.oaAaaAaaao.', '.oaaaaaaaao.', '.owwoooowwo.', '.ooo....ooo.']],
    3: [['................', '..o...o.........', '.oGo.oGo........', '.oaaaaao.ooooo..', 'oaaaaaaaoaaaaao.', 'oeeaaeeaaaAaaAao', 'owwppwwaaAaaAaao', '.owwwwaaaaaaaaao', '.owwaaaaaaaaaaoo', '..oooooooooooaao', '...........oooo.'], ['................', '..o...o.........', '.oGo.oGo........', '.oaaaaao.ooooo..', 'oaaaaaaaoaaaaao.', 'oeeaaeeaaaAaaAao', 'owwppwwaaAaaAaao', '.owwwwaaaaaaaaao', '.owwaaaaaaaaaaao', '..ooooooooooooo.', '................']]
  };
  function cat(px, year, x, y, t) { const s = CATS[year] || CATS[1], r = s[Math.floor(t / (year === 3 ? 1100 : 600)) % 2]; px.map(r, CAT, x, y - r.length); }
  const HANH = ['......oooooo......', '.....oGGgGGGo.....', '.....oGgGGGGo.....', '...oooGGGGGGooo...', '..oGGGgGGGGgGGGo..', '.oGGGgGGGGGGgGGGo.', '.oGGGssssssssGGGo.', '.oGGssssssssssGGo.', '.oGsssssssssssssGo'.slice(0, 18), '.osssweesssweesso.'.replace(/wee/g, 'ses'), '.osssesssssesssso.', '.ossssssssssssso..'.replace('so..', 'sso.'), '.osppsssssssppsso.', '..ossssmmmmsssso..', '..oddsssmmsssddo..', '...oodddddddoo....', '....orRrrrrRro....', '..oorrrRrrRrrroo..', '.orrrRrrrrrrRrrro.', '.orrkwbwbwbwbkrro.', '.orrkbwbwbwbwkrro.', '.orrkwbwbwbwbkrro.'];
  const HP = { o: '#3A2E4A', G: '#5E5866', g: '#C8C2CC', s: '#F3CDAE', d: '#DDAA88', p: '#EE9A8A', e: '#3A2E4A', m: '#8E2F48', r: '#A8455A', R: '#E7A0A8', k: '#F4EFE2', w: '#F4EFE2', b: '#8FB4DC' };
  function hanh(px, x, y, t) { const b = Math.floor(t / 900) % 2; px.map(HANH.concat(Array(8).fill(0).map((_, i) => i % 2 ? HANH[20] : HANH[21])), HP, x - 9, y - 22 + b); }

  function setHead(id, part, rows) { CAST[id][part] = rows; ver++; cache.clear(); }
  const ORIGIN = JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(CAST).map(([k, c]) => [k, { head: c.head, back: c.back, torso: c.torso, pal: c.pal }]))));
  G.CAST = { CAST, BASE, EXPR, EYES, BROW, MOUTH, POSES, PROPS, EM, W, H, ANCHOR, HANH, frame, Actor, emote, cat, hanh, setHead, ORIGIN, bump: () => { ver++; cache.clear(); }, posesOf: id => Object.keys(POSES).filter(k => !POSES[k].of || POSES[k].of === id) };
})(window);
