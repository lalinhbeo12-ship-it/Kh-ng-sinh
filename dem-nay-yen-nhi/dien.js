/* dien.js — THÊM TƯ THẾ VÀ BIỂU CẢM cho đúng con chibi gốc. Đầu không bao giờ bị kéo, nghiêng hay vẽ lại; mặt luôn cân hai bên; tay luôn ngắn và không che mặt. */
(function (G) {
  'use strict'; const C = G.CAST, E = C.EXPR, Y = C.EYES, M = C.MOUTH, P = C.POSES, PR = C.PROPS;
  const both = f => [...f(5, -1), ...f(13, 1)], f = (ms, o) => ({ ms, b: 0, h: 0, hx: 0, L: 0, R: 0, ll: 0, lr: 0, ...o });
  /* ---------- MẮT ---------- vẫn trong đúng ô mắt cũ */
  Y.nham = both(x => [[x - 1, 10, 'e'], [x, 11, 'e'], [x + 1, 11, 'e'], [x + 2, 10, 'e']]);
  Y.sang = both(x => [[x, 9, 'e'], [x + 1, 9, 'e'], [x, 10, 'w'], [x + 1, 10, 'e'], [x, 11, 'e'], [x + 1, 11, 'e']]);
  Y.nhay = [[5, 10, 'w'], [6, 10, 'e'], [5, 11, 'e'], [6, 11, 'e'], [13, 10, 'e'], [14, 10, 'e'], [12, 11, 'e'], [15, 11, 'e']];
  Y.mo = both(x => [[x, 10, 'e'], [x + 1, 10, 'e'], [x, 11, 'e'], [x + 1, 11, 'e']]);
  M.meo = [[8, 14, 'm'], [11, 14, 'm'], [9, 15, 'm'], [10, 15, 'm'], [9, 14, 's'], [10, 14, 's']]; M.nho = [[9, 15, 'm'], [10, 15, 'm']]; M.luoi = [[8, 14, 'm'], [9, 14, 'm'], [10, 14, 'm'], [11, 14, 'm'], [9, 15, 'r'], [10, 15, 'r'], [9, 16, 'r'], [10, 16, 'r']];
  /* miệng há: trong miệng tối, lưỡi ở dưới (trước đây trông như môi) */ M.o = [[9, 13, 'm'], [10, 13, 'm'], [8, 14, 'm'], [9, 14, 'm'], [10, 14, 'm'], [11, 14, 'm'], [8, 15, 'm'], [9, 15, 'r'], [10, 15, 'r'], [11, 15, 'm']];
  const HONG = both((x, s) => [[x + (s < 0 ? -1 : 2), 13, 'p'], [x + (s < 0 ? 0 : 1), 13, 'p'], [x + (s < 0 ? -1 : 2), 12, 'p'], [x + (s < 0 ? 0 : 1), 12, 'p']]), LE = both((x, s) => [[x + (s < 0 ? -1 : 2), 12, 'T']]), MH = [[16, 7, 'T'], [16, 8, 'T'], [15, 8, 'T']];
  Object.assign(E, {
    diudang: { vn: 'Dịu dàng', eyes: 'nham', mouth: 'smile' }, longlanh: { vn: 'E thẹn', eyes: 'open', mouth: 'smile', add: HONG }, nguong: { vn: 'Ngượng', eyes: 'down', mouth: 'nho', add: HONG }, nhaymat: { vn: 'Nháy mắt', eyes: 'nhay', mouth: 'smile' },
    hihung: { vn: 'Hí hửng', eyes: 'happy', mouth: 'smile', add: HONG }, treu: { vn: 'Lè lưỡi', eyes: 'happy', mouth: 'luoi' }, quyettam: { vn: 'Quyết tâm', eyes: 'open', mouth: 'smile', brow: 'flat' }, thophao: { vn: 'Thở phào', eyes: 'nham', mouth: 'open' },
    metcuoi: { vn: 'Mệt mà vẫn cười', eyes: 'tired', mouth: 'smile' }, nhinkhoc: { vn: 'Nhịn khóc', eyes: 'wet', mouth: 'nho', brow: 'sad' }, doi: { vn: 'Dỗi', eyes: 'open', mouth: 'frown', add: HONG }, boiroi: { vn: 'Bối rối', eyes: 'open', mouth: 'nho', add: MH },
    ngo: { vn: 'Ngơ ngác', eyes: 'wide', mouth: 'tiny' }, ngap: { vn: 'Ngáp', eyes: 'shut', mouth: 'o', add: LE }, ngungon: { vn: 'Ngủ ngon', eyes: 'nham', mouth: 'nho' }, buonthiu: { vn: 'Buồn thiu', eyes: 'down', mouth: 'frown' }
  });
  /* ---------- THÂN VẼ TAY ---------- 26 cột, hàng cuối chạm đất */
  const CO = ['.......occtsssstcco.......', '......occSttssttScco......'], THAN = [...CO, '......occSttqqttScco......', '......occMccttccBBco......', '......occcccccccccco......', '......occcccCCccccco......'], VAT = '......oCCCCCCCCCCCCo......';
  const T = {
    bogoi: [...CO, '.....ooooooooooooooooo....', '....occonnnnoonnnnocco....', '....occonnnnoonnnnocco....', '....ocCsccccssccccsCco....', '.....oosccCCssCCccsoo.....', '......oNNNNNooNNNNNo......', '......okkkkkookkkkko......', '......oooooo..oooooo......'],
    xepbang: [...CO, '.....occcSttqqttSccco.....', '.....ocoMccttccBBcoco.....', '.....ococcccCCccccoco.....', '.....oscoccccccccocso.....', '....onnnsonnnnnnosnnno....', '...onnnnnnnNNNNnnnnnnno...', '...okkNNNNNnnnnNNNNNkko...', '....oooooooooooooooooo....'],
    ngoicam: [...CO, '......occSttqqttScco......', '......occMccttccBBco......', '......occcccCCccccco......', '......occccccccccccco.....'.slice(0, 19) + 'o......', '....onnnnnnnnnnnnnnnno....', '...onnnnnnnNNNNnnnnnnno...', '...okkNNNNNnnnnNNNNNkko...', '....oooooooooooooooooo....'],
    ngoibet: [...CO, '.....occcSttqqttSccco.....', '....occoMccttccBBcocco....', '....occocccCCcccccocco....', '...osoooccCCCCCCccoooso...', '....oo.onnnNooNnnno.oo....', '......onnnnNooNnnnno......', '.....okkkkko..okkkkko.....', '.....ooooooo..ooooooo.....'],
    quy: [...THAN, VAT, '......onnnNoonnnnnnoo.....', '....oonnnNNo.ooonnnNo.....', '..okknNNNoo.....onnNo.....', '..ookNNoo......okkkko.....', '...oooo........oooooo.....'],
    chay1: [...THAN, '......oCCCCCCCCCCCCoo.....', '.....onnnnnnooonnnnnno....', '...oonnnNoo...ooonnnNkko..', '..okknNoo........ooNNkko..', '..okkoo............oookko.', '...oo.................oo..'],
    chay2: [...THAN, VAT, '.......onnnnnnnnnNo.......', '........onnnNonnNNo.......', '.......ookNNo.onnNo.......', '......okkkoo..okkkko......', '......oooo....oooooo......'],
    nhay: [...THAN, VAT, '.....onnnNoooooonnnNo.....', '....onnNoo......ooNnno....', '...okkko..........okkko...', '...oooo............oooo...'],
    dan: [...THAN, VAT, '.....onnnNoooooonnnNo.....', '.....onnNo......onnNo.....', '....okkkko......okkkko....', '....oooooo......oooooo....'],
    chan: ['.....ooooooooooooooooo....', '....oUVUVUVUVUVUVUVUVUo...', '...oUVUVUVUVUVUVUVUVUVUo..', '...oVUUUVUUUVUUUVUUUVUUo..', '...oUVUVUVUVUVUVUVUVUVUo..', '...oUUVUUUVUUUVUUUVUUUVo..', '...oUVUVUVUVUVUVUVUVUVUo..', '...oWWWWWWWWWWWWWWWWWWWo..', '....ooooooooooooooooooo...']
  };
  for (const k in T) T[k] = T[k].map(r => (r + '.'.repeat(26)).slice(0, 26));
  Object.assign(C.BASE, { U: '#D9605E', V: '#C94B52', W: '#F4E9D0' });
  PR.coc = ['oooooo.', 'owwwgoo', 'orrrgwo', 'owwwgoo', 'oooooo.']; PR.to = ['oooooooo', 'oyyryyyo', 'owwwwwgo', '.owwwgo.', '..oooo..']; PR.goi = ['.oooooooooo.', 'obBBBBBBBBbo', 'oBBwBBBBwBBo', 'oBBBBBBBBBBo', 'oBBwBBBBwBBo', 'obBBBBBBBBbo', '.oooooooooo.']; PR.thung = ['oooooooooooo', 'oyyyyccyyyyo', 'oYYYYccYYYYo', 'oyyyyccyyyyo', 'oyyyyyyyyyyo', 'oyyyyyyyyyyo', 'oYYYYYYYYYYo', 'oooooooooooo']; PR.laptop = ['oooooooooooo', 'okkkkkkkkkko', 'okkkkwwkkkko', 'okkkkkkkkkko', 'oooooooooooo', 'oggggggggggo', 'oooooooooooo']; PR.hoa = ['.rr.yy.', 'rrryyyr', '.rryyrr', '..ObO..'.replace(/O/g, 'o'), '..owo..', '..owo..', '...o...']; PR.tim = ['.rr.rr.', 'rwrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'];
  const d = (n, vn, ex, fr) => { P[n] = { vn, ex, fr: () => fr }; };
  d('khoanh', 'Khoanh tay', 'quyettam', [f(1200, { L: [1, 22, 10, 20], R: [18, 22, 7, 21] }), f(1200, { h: 1, L: [1, 22, 10, 20], R: [18, 22, 7, 21] })]);
  d('hong', 'Chống hông', 'hihung', [f(1000, { map: T.dan, L: [0, 21, 3, 23], R: [19, 21, 15, 23] }), f(1000, { map: T.dan, h: 1, L: [0, 21, 3, 23], R: [19, 21, 15, 23] })]);
  d('duttui', 'Đút tay túi áo', 'lang', [f(1300, { L: [1, 22, 4, 23], R: [18, 22, 14, 23] }), f(1300, { h: 1, L: [1, 22, 4, 23], R: [18, 22, 14, 23] })]);
  d('coLen', 'Cố lên!', 'quyettam', [f(260, { L: [1, 23, 5, 19], R: [17, 23, 13, 19] }), f(200, { b: -2, ll: 1, lr: 1, L: [1, 22, 5, 18], R: [17, 22, 13, 18] })]);
  d('chaptay', 'Chắp tay', 'nguong', [f(900, { L: [2, 22, 8, 19], R: [17, 22, 10, 19] }), f(900, { h: 1, L: [2, 22, 8, 19], R: [17, 22, 10, 19] })]);
  d('taynguc', 'Tay lên ngực', 'nhinkhoc', [f(1000, { R: [18, 22, 10, 20] }), f(1000, { h: 1, R: [18, 22, 10, 20] })]);
  d('chitay', 'Chỉ tay', 'ngo', [f(900, { R: [19, 20, 21, 18] }), f(220, { R: [19, 20, 22, 18] })]);
  d('vay', 'Vẫy tay', 'happy', [f(190, { R: [20, 18, 20, 11] }), f(190, { R: [20, 18, 22, 11] })]);
  d('giatminh', 'Giật mình', 'shock', [f(110, { map: T.nhay, b: -4, L: [-1, 19, 0, 15], R: [19, 19, 18, 15] }), f(110, { map: T.nhay, b: -2, L: [-1, 19, 0, 15], R: [19, 19, 18, 15] }), f(1200, { map: T.dan, L: [-1, 20, 0, 16], R: [19, 20, 18, 16] })]);
  d('nhaymung', 'Nhảy mừng', 'happy', [f(130, { h: 1, L: [0, 22, 1, 23], R: [18, 22, 17, 23] }), f(90, { map: T.nhay, b: -4, L: [-1, 17, -1, 11], R: [19, 17, 19, 11] }), f(180, { map: T.nhay, b: -7, L: [-2, 16, -2, 10], R: [20, 16, 20, 10] }), f(90, { map: T.nhay, b: -4, L: [-1, 17, -1, 11], R: [19, 17, 19, 11] })]);
  d('chayvoi', 'Chạy vội', 'boiroi', [f(95, { map: T.chay1, b: -1, L: [0, 21, -1, 18], R: [19, 21, 17, 19] }), f(95, { map: T.chay2, L: [0, 22, 2, 21], R: [19, 21, 20, 22] }), f(95, { map: T.chay1, b: -2, L: [0, 22, 2, 20], R: [19, 20, 20, 18] }), f(95, { map: T.chay2, L: [0, 21, -1, 22], R: [19, 22, 17, 21] })]);
  d('cuichao', 'Cúi chào', 'diudang', [f(900, {}), f(140, { h: 2 }), f(1000, { h: 4 }), f(140, { h: 2 })]);
  d('quy', 'Quỳ một gối', 'longlanh', [f(1000, { map: T.quy, L: [0, 21, 1, 24], R: [18, 21, 17, 23] }), f(1000, { map: T.quy, h: 1, L: [0, 21, 1, 24], R: [18, 21, 17, 23] })]);
  d('bogoi', 'Bó gối', 'buonthiu', [f(1300, { map: T.bogoi, h: 1 }), f(1300, { map: T.bogoi, h: 2 })]);
  d('xepbang', 'Ngồi xếp bằng', 'smile', [f(1100, { map: T.xepbang }), f(1100, { map: T.xepbang, h: 1 })]);
  d('ngoibet', 'Ngồi bệt thở', 'thophao', [f(520, { map: T.ngoibet }), f(520, { map: T.ngoibet, h: 1 })]);
  d('trumchan', 'Trùm chăn', 'ngungon', [f(1400, { map: T.chan }), f(1400, { map: T.chan, h: 1 })]);
  d('nguga', 'Ngủ gà', 'ngungon', [f(1000, { map: T.xepbang, h: 1 }), f(800, { map: T.xepbang, h: 2 }), f(600, { map: T.xepbang, h: 3 }), f(160, { map: T.xepbang })]);
  d('cuoibo', 'Cười lăn', 'laugh', [f(90, { map: T.ngoicam, h: 0, L: [1, 22, 6, 22], R: [18, 22, 12, 22] }), f(90, { map: T.ngoicam, h: 1, hx: 1, L: [1, 22, 6, 22], R: [18, 22, 12, 22] })]);
  d('omcoc', 'Ôm cốc ấm', 'diudang', [f(1200, { L: [1, 22, 5, 21], R: [18, 22, 13, 21], p2: ['coc', 7, 18, 1] }), f(1200, { h: 1, L: [1, 22, 5, 21], R: [18, 22, 13, 21], p2: ['coc', 7, 18, 1] })]);
  d('anmi', 'Ăn mì', 'happy', [f(600, { map: T.ngoicam, L: [1, 22, 4, 21], R: [18, 22, 14, 21], p2: ['to', 6, 18, 1] }), f(300, { map: T.ngoicam, h: 1, L: [1, 22, 4, 21], R: [18, 22, 14, 21], p2: ['to', 6, 18, 1] })]);
  d('omgoi', 'Ôm gối', 'longlanh', [f(1200, { map: T.ngoicam, L: [0, 22, 5, 21], R: [19, 22, 13, 21], prop: ['goi', 4, 18, 1] }), f(1200, { map: T.ngoicam, h: 1, L: [0, 22, 5, 21], R: [19, 22, 13, 21], prop: ['goi', 4, 18, 1] })]);
  d('bethung', 'Bê thùng thuốc', 'quyettam', [f(300, { L: [1, 22, 4, 23], R: [18, 22, 14, 23], prop: ['thung', 4, 18, 1] }), f(300, { h: 1, L: [1, 22, 4, 23], R: [18, 22, 14, 23], prop: ['thung', 4, 18, 1] })]);
  d('gomay', 'Gõ máy', 'focus', [f(140, { map: T.ngoicam, h: 1, L: [1, 22, 3, 24], R: [18, 22, 15, 24], prop: ['laptop', 4, 18, 1] }), f(140, { map: T.ngoicam, h: 1, L: [1, 22, 3, 23], R: [18, 22, 15, 24], prop: ['laptop', 4, 18, 1] })]);
  d('camhoa', 'Cầm bó hoa', 'nguong', [f(1100, { L: [1, 22, 7, 21], R: [18, 22, 11, 21], prop: ['hoa', 7, 17, 1] }), f(1100, { h: 1, L: [1, 22, 7, 21], R: [18, 22, 11, 21], prop: ['hoa', 7, 17, 1] })]);
  d('thatim', 'Thả tim', 'nhaymat', [f(700, { L: [1, 22, 5, 20], R: [18, 22, 13, 20], p2: ['tim', 7, 17, 1] }), f(300, { b: -1, L: [1, 22, 5, 20], R: [18, 22, 13, 20], p2: ['tim', 7, 16, 1] })]);
  G.DIEN = { T, tuthe: ['khoanh', 'hong', 'duttui', 'coLen', 'chaptay', 'taynguc', 'chitay', 'vay', 'giatminh', 'nhaymung', 'chayvoi', 'bogoi', 'xepbang', 'ngoibet', 'trumchan', 'nguga', 'cuoibo', 'omcoc', 'anmi', 'omgoi', 'bethung', 'gomay', 'camhoa', 'thatim'], mat: ['diudang', 'longlanh', 'nguong', 'nhaymat', 'hihung', 'treu', 'quyettam', 'thophao', 'metcuoi', 'nhinkhoc', 'doi', 'boiroi', 'ngo', 'ngap', 'ngungon', 'buonthiu'] };
})(window);
