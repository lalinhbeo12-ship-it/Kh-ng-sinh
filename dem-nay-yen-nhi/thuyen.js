/* thuyen.js — THUYỀN GIẤY, PHÚT RẢNH VÀ TRÍ NHỚ
   Thuyền giấy của ông cụ là thứ duy nhất nhặt được, đổi được. Phút rảnh là thứ duy nhất mất đi khi làm sai.
   Cuối đêm, còn bao nhiêu phút thì tiêu bấy nhiêu: ngồi với ông, đi nhặt thuyền, hoặc chợp mắt. Chương năm nhớ hết.
   Người viết sửa: GIAU (chỗ giấu thuyền), HANG (đồ ở chợ), NGOI (lời lúc ngồi cạnh ông), GIAY (chữ trong từng chiếc thuyền). */
(function (G) {
  'use strict';
  const M = G.MAY, C = G.CAST, { Px } = G.PX, { $, ui, st, NODES, scene, clock, say, nar, choose, sleep, set, emo, enter, walk, leave, face, act, buzz, go, save, card } = M, am = G.AM, s = am.s;
  const KEY = 'dem-nay-thuyen', DAU = 25, trong = () => ({ v: 1, co: {}, mua: {}, dem: {}, them: 0, biet: 0 });
  let D = trong(); try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v === 1) D = { ...trong(), ...d }; } catch (_) { }
  const ghi = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (_) { } };

  /* giá tính bằng số thuyền */
  const HANG = [
    { id: 'goi', t: 'Gối con cá', gia: 2 }, { id: 'den', t: 'Đèn mặt trăng', gia: 3 }, { id: 'am', t: 'Ấm trà, bốn cốc', gia: 3 }, { id: 'dai', t: 'Cái đài cũ', gia: 3 },
    { id: 'bien', t: 'Biển gỗ khắc tên', gia: 3 }, { id: 'meo', t: 'Ổ mèo, có mèo', gia: 4 }, { id: 'ghe', t: 'Cái ghế thứ năm', gia: 5 }];
  /* node: [cảnh, x, y] góc trên bên trái của chiếc thuyền, theo ô vẽ */
  const GIAU = {
    vao: ['phongtruc', 268, 77], khoa: ['hanhlang', 183, 62], lsang: ['hoisuc', 34, 127],
    c2om1: ['hanhlang', 95, 90], c2khung: ['sanh', 284, 90], c2xong: ['hanhlang', 183, 62],
    c3: ['phongtruc', 26, 105], c3ong: ['hanhlang', 95, 90], c3bo: ['santhuong', 34, 126],
    c4: ['phongtruc', 268, 77], c4khac: ['hanhlang', 183, 62], c4mo: ['hoisuc', 34, 127]
  };
  /* bốn câu, câu cuối ở lại lâu nhất */
  const NGOI = {
    1: ['Ông cụ nhích sang một bên, dù ghế vẫn còn rộng.', '“Ngồi đi cháu. Ghế này tôi ngồi thử rồi, không đau lưng.”', 'Tay ông ôm bụng. Thấy bạn nhìn, ông bỏ tay ra, phủi phủi vạt áo.', 'Hai người cùng nghe mưa. Không ai phải nói gì.'],
    2: ['Ông đếm lại mấy cái khung vừa đóng. Đếm hai lần.', '“Cháu tên gì nhỉ?” Bạn nói tên mình. Ông nhẩm theo cho nhớ.', 'Ông không nói tên ông. Bạn cũng quên hỏi.', 'Tay áo ông có mùi gỗ mới.'],
    3: ['“Tiếng chân đứa nào tôi cũng nhận ra. Chạy là LiLa. Đi hai lượt là Noan.”', 'Ông mở hộp cơm, xúc một thìa, rồi đậy lại. “Để dành sáng.”', 'Dưới ghế có hai chiếc thuyền gấp dở. Ông lấy chân đẩy vào trong.', 'Bạn ngồi thêm một lúc. Ông có vẻ không cần bạn nói gì cả.'],
    4: ['Ông ngủ rồi. Hay là đang nhắm mắt.', 'Đầu ông nghiêng dần, rồi tựa vào vai bạn.', 'Nhẹ quá. Nhẹ hơn mình tưởng nhiều.', 'Bạn ngồi thẳng lưng, không dám cử động.']
  };
  /* câu thứ ba đổi theo thứ tự đêm: đêm càng về sau, ông càng yếu */
  const ngoi = ch => { const g = G.NAMNHAT.tt(ch), L = NGOI[ch].slice(); if (ch === 1 && g > 2) L[2] = g === 3 ? 'Tay ông ôm bụng. Thấy bạn nhìn, mãi ông mới bỏ tay ra.' : 'Tay ông ôm bụng suốt. Lần này ông không giấu nữa.'; if (ch === 4) L[2] = ['', 'Vai áo ông rộng hơn người một chút.', 'Nhẹ hơn mình tưởng.', 'Nhẹ quá. Xương vai ông cấn vào tay bạn.', 'Nhẹ quá. Nhẹ hơn mình tưởng nhiều.'][g]; return L; };
  const GIAY = ['Giấy hẹn nhập viện. Phòng khám ngay sau ghế số hai.', 'Phiếu cân ở nhà thuốc: 58 cân.', 'Đơn thuốc dạ dày. Chưa mua.', 'Giấy hẹn lần hai. Có chữ bút chì: “bận”.', 'Phiếu cân: 55 cân.', 'Số đo năm cái khung ảnh. Tờ này không phải giấy khám.', 'Kết quả máu: thiếu máu. Đề nghị khám ngay.', 'Giấy hẹn. Mặt sau ghi: “Đợi bà ấy về nhà đã.”', 'Phiếu cân: 51 cân.', 'Giấy hẹn. “Thứ Hai.” Gạch đi. “Thứ Hai sau.”', 'Phiếu cân: 47 cân.', 'Mặt sau có chữ bút chì: “Hỏi thử mấy đứa nhỏ.” Rồi gạch đi.'];

  /* ---------------- túi thuyền và phút rảnh ---------------- */
  const tong = () => Object.values(D.co).reduce((a, b) => a + b, 0), tieu = () => HANG.reduce((a, h) => a + (D.mua[h.id] ? h.gia : 0), 0), so = () => tong() - tieu();
  const chuong = () => { const n = (M.S || {}).node || ''; return /^(title|chon|xemlai|thu)?$/.test(n) ? 0 : /^c?[2-5]/.test(n) ? +n.replace('c', '')[0] : /^(anh|ranh)[1-5]/.test(n) ? +n.slice(-1) : 1; };
  const con = () => { const S = M.S; if (S.con === undefined) { S.con = DAU + (D.them || 0); if (D.them && !S.xemlai) { D.them = 0; ghi(); } } return S.con; };
  const ve = (p, x, y) => C.boat(p, x, y), hinh = (() => { const p = new Px(9, 7); ve(p, 0, 0); return p.cv; })();
  const tui = document.createElement('div'); tui.id = 'tui'; tui.innerHTML = '<span class="ph"><canvas width="9" height="9"></canvas><b></b></span><span class="th"><canvas width="9" height="9"></canvas><b></b></span>'; $('#app').append(tui);
  { const [a, b] = tui.querySelectorAll('canvas'), g = a.getContext('2d'); ['..wwww...', '.wwww....', 'wwww.....', 'wwww.....', 'wwww.....', 'wwwww...w', '.wwwwwwww', '..wwwwww.', '...www...'].forEach((r, y) => [...r].forEach((q, x) => { if (q === 'w') { g.fillStyle = '#ffd98a'; g.fillRect(x, y, 1, 1); } })); b.getContext('2d').drawImage(hinh, 0, 1); }
  const [oPh, oTh] = tui.querySelectorAll('span'), giatri = (o, v) => { o.querySelector('b').textContent = v; };
  const hien = () => { const c = chuong(), cat = (c === 5 || M.S.node === 'phong') && D.lo; tui.classList.toggle('on', c > 0 && !cat); oPh.style.display = c && c < 5 && (c > 1 || M.S.con !== undefined) && !/cuoi|het|^anh|^phong/.test(M.S.node) ? '' : 'none'; oTh.style.display = tong() || c === 5 ? '' : 'none'; if (c && c < 5 && (c > 1 || M.S.con !== undefined)) giatri(oPh, con() + ' phút'); giatri(oTh, so()); $('#app').classList.toggle('cotui', c > 0 && !cat); };
  const bao = (t, kieu) => { if (G.__fast) return; const e = document.createElement('div'); e.className = 'baot ' + (kieu || ''); e.textContent = t; $('#app').append(e); setTimeout(() => e.remove(), 2600); };
  const nhay = o => { o.classList.remove('nhay'); void o.offsetWidth; o.classList.add('nhay'); };
  /* được n chiếc. id giữ cho mỗi chiếc chỉ nhặt được một lần trong đời */
  const duoc = (id, n, tu, loi) => {
    if (D.co[id]) return false; D.co[id] = n || 1; ghi(); hien(); if (G.__fast) return true; s.paper(); s.not(784); setTimeout(() => s.not(1047), 110); nhay(oTh);
    const [x, y] = tu ? M.cs(...tu) : [innerWidth * 0 + $('#app').clientWidth / 2, $('#app').clientHeight * .42], e = document.createElement('canvas'), a = $('#app').getBoundingClientRect(), W = $('#app').clientWidth; e.width = 9; e.height = 7; e.getContext('2d').drawImage(hinh, 0, 0); e.className = 'bay'; e.style.left = x + 'px'; e.style.top = y + 'px'; $('#app').append(e); void a; requestAnimationFrame(() => requestAnimationFrame(() => { e.style.transform = `translate(${W - 44 - x}px,${22 - y}px) scale(.6)`; e.style.opacity = .2; })); setTimeout(() => e.remove(), 900);
    bao(D.biet ? loi || `+${n || 1} thuyền giấy` : 'Thuyền giấy của ông cụ. Gom lại, Hoàng sẽ đổi cho.'); if (!D.biet) { D.biet = 1; ghi(); } return true;
  };
  /* mất phút: vội mà sai thì phải làm lại. Người bệnh xấu đi thấy được */
  const mat = n => {
    if (M.S.mm) return; /* đoạn mở màn chưa tính phút */
    const c = con(); M.S.con = Math.max(0, c - (n || 5)); save(); hien(); if (st.scene && st.scene.id === 'hoisuc' && st.s.hr && !st.s.hush) st.set({ sp: Math.max(72, (st.s.sp || 90) - 3), hr: Math.min(150, st.s.hr + 6) }); if (G.__fast) return; if (c) { nhay(oPh); bao(`Mất ${Math.min(c, n || 5)} phút`, 'mat'); } buzz([70, 50, 70]);
  };

  /* ---------------- thuyền giấu trong cảnh ---------------- */
  let tam = null, giat = -9;
  const dangco = () => { if (tam) return tam; if (!st.scene || !M.S) return []; const g = GIAU[M.S.node]; return g && g[0] === st.scene.id && !D.co['g-' + M.S.node] && !M.dangcam() ? [{ id: 'g-' + M.S.node, x: g[1], y: g[2] }] : []; };
  const vecanh = (c, t) => { for (const b of dangco()) { const y = b.y - (b.bat && t - b.bat < 260 ? Math.sin((t - b.bat) / 260 * 3.14) * 5 : 0); c.drawImage(hinh, b.x, Math.round(y)); const k = (t / 2600 + b.x * .013) % 1; if (k < .16) { const r = k < .08 ? 1 : 2, X = b.x + 7, Y = Math.round(y); c.fillStyle = '#fff8d8'; c.fillRect(X - r, Y, r * 2 + 1, 1); c.fillRect(X, Y - r, 1, r * 2 + 1); } } };
  const cham = (x, y) => { let g = null, d = 13; for (const b of dangco()) { const k = Math.hypot(x - b.x - 4, y - b.y - 3); if (k < d) { d = k; g = b; } } if (!g) return false; if (tam) { tam = tam.filter(b => b !== g); giat++; s.paper(); s.not(700 + giat * 110); buzz(20); } else { buzz(30); duoc(g.id, 1, [g.x, g.y]); } return true; };

  /* ---------------- giữ tay để ngồi lại. Buông lâu quá là đã đứng dậy ---------------- */
  const giu = async (L, nut, nhac) => {
    if (G.__fast) { await sleep(1); return !G.__pick || G.__pick('giu', [0, 1, 2]) !== 2; } ui.innerHTML = ''; const b = document.createElement('button'), c = document.createElement('div'); b.className = 'giu'; b.innerHTML = '<i></i><span></span>'; c.className = 'olai'; b.lastChild.textContent = nut; ui.append(c, b); let u = 0, g = false, n = -1, roi = 0, last = performance.now(); const node = M.S.node, MOI = 3.9;
    const bat = e => { e && e.preventDefault(); g = true; }, tha = () => { g = false; }, kd = e => { if (e.key === ' ' || e.key === 'Enter') bat(e); }; b.onpointerdown = bat; b.oncontextmenu = e => e.preventDefault(); addEventListener('pointerup', tha); addEventListener('pointercancel', tha); addEventListener('keydown', kd); addEventListener('keyup', tha); let xong = true;
    while (u < L.length) { await new Promise(requestAnimationFrame); if (M.S.node !== node) break; const m = performance.now(), dt = Math.min(.1, (m - last) / 1000); last = m; if (g) { u += dt / MOI; roi = 0; b.lastChild.textContent = nut; } else if (u > 0) { roi += dt; b.lastChild.textContent = nhac; if (roi > 4.5) { xong = false; break; } } b.firstChild.style.width = Math.min(1, u / L.length) * 100 + '%'; const k = Math.min(L.length - 1, Math.floor(u + .82)) - (u < .18 ? 1 : 0); if (k > n) { n = k; L[n][1] && L[n][1](); c.style.opacity = 0; setTimeout(() => { c.textContent = L[n][0]; c.style.opacity = 1; }, 180); } }
    removeEventListener('pointerup', tha); removeEventListener('pointercancel', tha); removeEventListener('keydown', kd); removeEventListener('keyup', tha); b.remove(); if (xong) await sleep(1900); ui.innerHTML = ''; return xong;
  };

  /* ---------------- PHÚT RẢNH CUỐI ĐÊM ---------------- */
  const CHO = { hanhlang: [[183, 62], [95, 90], [84, 118], [40, 146], [262, 150], [176, 152], [286, 132], [108, 156]], sanh: [[208, 96], [284, 90], [262, 127], [28, 88], [120, 100], [60, 150], [290, 150], [138, 158]] };
  const timthuyen = async (ch, ma) => {
    const L = CHO[ma].map((v, i) => [v, Math.random() + i * 0]).sort((a, b) => a[1] - b[1]).slice(0, 6).map(([v]) => ({ x: v[0], y: v[1] })); if (G.__fast) return G.__pick ? G.__pick('tim', [0, 1, 2, 3]) : 3; giat = 0; tam = []; ui.innerHTML = '<div class="timt"><p>Tìm thuyền giấy. Chạm thật nhanh, mỗi chiếc chỉ hiện một lúc.</p><i><u></u></i></div>'; const node = M.S.node, t0 = performance.now(), DAI = 11000, th = ui.querySelector('u'); let ke = 0, i = 0; ui.firstChild.style.pointerEvents = 'none';
    while (performance.now() - t0 < DAI && M.S.node === node) { await new Promise(requestAnimationFrame); const m = performance.now() - t0; th.style.width = (1 - m / DAI) * 100 + '%'; if (m > ke && i < L.length) { tam.push({ ...L[i++], het: m + 1900, bat: st.t }); s.tick(); ke = m + 1700; } tam = tam.filter(b => b.het > m); } tam = null; ui.innerHTML = ''; return Math.min(3, giat);
  };
  const ranh = async (ch, next) => {
    const sau = G.NAMNHAT.con().some(c => c !== ch), m = M.S.ai || 'lila', ten = C.CAST[m].name, ma = ch === 2 ? 'sanh' : 'hanhlang', OX = ch === 2 ? 176 : 131, OY = ch === 2 ? 144 : 128, NX = ch === 2 ? 206 : 150, NY = OY, ex = ch === 4 ? 'sleep' : 'smile', op = ch === 4 ? 'doze' : 'sit', gio = ['', '05:10', '05:50', '04:50', '05:10'][ch], N = { con: con(), ngoi: 0, tim: 0, ngu: 0 }; if (!M.S.xemlai) D.dem[ch] = N; am.wet(ch === 1); am.play(ch === 2 ? 'cuoi' : 'truc'); clock(gio); ghi();
    const dung = async (x, q) => { await scene(ma, { time: ch === 2 ? 'binhminh' : 'dem', year: 1, rain: ch === 1 ? 1 : 0 }, [['ong', OX, OY, op, ex, { look: 2 }], ...(x ? [[m, x, 152, 'idle', 'tired', { look: -2 }]] : [])], q); };
    await dung(0); await enter(m, 232, 152, 330, 'tired'); face(m, -2);
    if (con() < 10) { await nar(`Đêm nay loay hoay mãi. Cửa sổ đã sáng, ${con() ? 'chỉ còn ' + con() + ' phút' : 'không còn phút nào'}.`); emo('ong', '...'); await nar(ch === 4 ? 'Ông cụ ngủ ngồi trên ghế. Bạn đi ngang qua.' : 'Ông cụ định nói gì đó. Thấy bạn đang vội, ông xua tay.'); await leave(m, -20, 2.2); await sleep(900); return go(next); }
    if (!D.dem.biet) { D.dem.biet = 1; await nar(`Còn ${con()} phút rảnh trước khi trời sáng. Làm gì cũng được, mà không làm được hết.`); } else await nar(`Còn ${con()} phút rảnh trước khi trời sáng.`);
    const da = {}; while (con() >= 10) {
      const L = [['ngoi', ch === 4 ? 'Ngồi xuống cạnh ông cụ' : 'Ngồi với ông cụ', '10 phút'], ['tim', 'Đi nhặt thuyền giấy', '10 phút, nhiều nhất ba chiếc'], ['ngu', 'Chợp mắt', sau ? '10 phút, đêm sau rảnh thêm 10 phút' : '10 phút'], ['di', 'Thôi, đi luôn', '']].filter(v => !da[v[0]]), k = L[await choose(`${ten} còn ${con()} phút.`, L.map(v => ({ t: v[1], s: v[2] })))][0]; if (k === 'di') break; da[k] = 1; M.S.con = con() - 10; save(); hien();
      if (k === 'ngoi') { await walk(m, NX + 14, 150); const a = act(m); a.x = NX; a.y = NY; set(m, { pose: 'sit', expr: 'lang', look: ch === 4 ? 0 : -2 }); const ok = await giu(ngoi(ch).map((t, i) => [t, () => { if (ch === 4 && i === 1) set('ong', { look: 2 }); if (i === 2) { set('ong', { expr: ch === 4 ? 'sleep' : 'lang', look: 0 }); } if (i === 3 && ch < 4) set('ong', { expr: 'smile', look: 2 }); }]), 'Giữ tay để ngồi lại', 'Bạn sắp đứng dậy rồi. Giữ tay nếu muốn ngồi thêm.'); if (ok) { N.ngoi = 1; ghi(); duoc('ngoi-' + ch, 1, [NX - 4, NY - 26], 'Trong túi áo bạn có thêm một chiếc thuyền.'); await sleep(900); } else await nar(ch === 4 ? 'Bạn đứng dậy. Ông vẫn nhắm mắt.' : 'Bạn đứng dậy. Ông gật đầu: “Ừ, đi đi cháu.”'); if (a) { a.y = 150; a.x = NX + 14; set(m, { pose: 'idle' }); } await walk(m, 232, 152); face(m, -2); }
      else if (k === 'tim') { const n = await timthuyen(ch, ma); N.tim = 1; ghi(); if (n) duoc('tim-' + ch, n, [160, 110], `+${n} thuyền giấy`); await nar(n ? `${ten} nhặt được ${['', 'một', 'hai', 'ba'][n]} chiếc. ${ch === 4 ? 'Ông cụ vẫn nhắm mắt.' : 'Ông cụ ngồi nhìn theo suốt.'}` : `Chẳng được chiếc nào. ${ch === 4 ? '' : 'Ông cụ ngồi nhìn theo suốt.'}`); }
      else { N.ngu = 1; if (sau && !M.S.xemlai) D.them = 10; ghi(); await scene('phongtruc', { time: 'dem', rain: ch === 1 ? 1 : 0 }, [[m, 170, 152, 'doze', 'sleep']]); await sleep(1500); await nar('Mười phút thôi mà đầu nhẹ hẳn.'); await dung(232); }
    }
    ui.innerHTML = ''; await leave(m, 330, 1.6); if (!N.ngoi) { set('ong', { look: 2 }); await sleep(1400); } go(next);
  };
  NODES.ranh1 = () => ranh(1, 'lsang'); NODES.ranh2 = () => ranh(2, 'anh2'); NODES.ranh3 = () => ranh(3, 'c3tra'); NODES.ranh4 = () => ranh(4, 'c4ong');

  /* ---------------- CHỢ CỦA HOÀNG ---------------- */
  const cho = async lan1 => {
    if (!tong()) return; hien(); if (lan1) { await say('duc', D.chodau ? 'Chợ mở. Hôm nay có hàng mới.' : 'Thuyền của ông cụ à? Ở đây tiêu được hết. Đổi đồ về bày cho phòng này đi.', { e: 'smile' }); if (!D.chodau) { D.chodau = 1; ghi(); } }
    while (true) {
      const L = HANG.filter(h => !D.mua[h.id]); if (!L.length) { if (lan1) await say('duc', 'Hết hàng rồi. Mày mua sạch cả chợ của tao.', { e: 'laugh' }); return; }
      const h = await new Promise(res => { ui.innerHTML = '<div class="side chot"><div class="ask">Chợ của Hoàng<small></small></div><div class="ops"></div></div>'; ui.querySelector('small').textContent = `Bạn có ${so()} thuyền`; const w = ui.querySelector('.ops'), them = (t, gia, f, cls) => { const b = document.createElement('button'); b.textContent = t; if (gia) { const q = document.createElement('small'); q.textContent = gia; b.append(q); } if (cls) b.className = cls; b.onclick = f; w.append(b); }; L.forEach(v => { const du = so() >= v.gia; them(v.t, v.gia + ' thuyền', () => { if (!du) return s.no(); res(v); }, du ? '' : 'kin'); }); them('Đóng chợ', '', () => { s.tick(); res(null); }, 'go dong'); if (G.__pick) setTimeout(() => { const i = G.__pick('cho', [...L, 0]); res(i < L.length && so() >= L[i].gia ? L[i] : null); }, 2); });
      ui.innerHTML = ''; if (!h) return; D.mua[h.id] = 1; ghi(); hien(); s.paper(); s.ok(); D.moi = h.id; D.luc = st.t; await sleep(1500); if (h.id === 'ghe') await nar('Phòng này có bốn đứa. Hoàng bảo: ghế thứ năm là để cho khách.');
    }
  };
  /* đồ đã đổi, vẽ vào Phòng Nụ Cười */
  const bay = (p, t) => {
    const c = D.mua, O = '#3A2E4A', n = id => D.moi === id && t - D.luc < 500 ? -Math.round((1 - (t - D.luc) / 500) * 10) : 0;
    if (c.bien) { const y = 32 + n('bien'); p.r(258, 24, 1, y - 24, '#6B4A38'); p.r(302, 24, 1, y - 24, '#6B4A38'); p.rbox(243, y, 74, 17, '#A8703E'); p.r(244, y + 1, 72, 1, '#D8A268'); p.r(246, y + 13, 68, 1, '#8A5636'); p.txt('Nụ Cười', 280, y + 1, '#FFF3D6', { mid: 1 }); }
    if (c.den) { const y = 58 + n('den'); p.ell(300, y, 13, 13, '#FFE08A22'); p.ell(300, y, 9, 9, '#FFE9A8'); p.ell(303, y - 2, 7, 7, '#E4B47C'); p.r(294, y - 3, 2, 2, '#FFF8DC'); }
    if (c.dai) { const y = 84 + n('dai'); p.rbox(262, 94, 28, 3, '#8A5636'); p.r(265, 97, 2, 3, O); p.r(285, 97, 2, 3, O); p.rbox(265, y, 22, 10, '#C86B4A'); p.r(266, y + 1, 20, 1, '#F0A07A'); p.ell(271, y + 5, 3, 3, '#5E3C34'); p.r(277, y + 3, 8, 2, '#FFE9B0'); p.r(278 + (t / 700 | 0) % 6, y + 3, 1, 2, '#D8483E'); p.line(284, y - 1, 290, y - 9, '#C2CCDA'); }
    if (c.goi) { const y = 107 + n('goi'); p.ell(272, y + 3, 8, 5, O); p.ell(272, y + 3, 7, 4, '#5AB0D8'); p.r(279, y, 4, 7, '#3A7FAE'); p.r(268, y + 2, 1, 1, '#FFFFFF'); p.r(272, y + 1, 1, 5, '#9ED8F0'); }
    if (c.am) { const y = 134 + n('am'); p.rbox(238, 141, 32, 3, '#A8703E'); p.r(241, 144, 2, 8, O); p.r(265, 144, 2, 8, O); p.rbox(249, y, 9, 7, '#FFF8E8'); p.r(258, y + 1, 3, 2, '#C9D2DE'); p.r(252, y - 2, 3, 2, '#D8483E'); p.r(250, y + 4, 7, 1, '#7FB8D8'); for (const x of [240, 244, 262, 266]) { p.r(x, y + 3, 3, 4, '#FFFFFF'); p.r(x, y + 3, 3, 1, '#C98A4A'); } for (let i = 0; i < 3; i++) { const k = (t / 1800 + i / 3) % 1; p.r(253 + Math.sin(k * 6 + i) * 2, y - 4 - k * 11, 1, 2, `rgba(255,255,255,${.7 * (1 - k)})`); } }
    if (c.meo) { const y = 136 + n('meo'), h = Math.sin(t / 900) > 0 ? 1 : 0; p.ell(42, y + 8, 14, 5, O); p.ell(42, y + 8, 13, 4, '#8A6AC0'); p.ell(42, y + 6, 10, 4 + h, '#F2A03D'); p.r(47, y + 1, 2, 3, '#F2A03D'); p.r(52, y + 1, 2, 3, '#F2A03D'); p.rbox(46, y + 3, 9, 6, '#F2A03D', '#B8702A'); p.r(48, y + 6, 2, 1, O); p.r(52, y + 6, 2, 1, O); p.r(37, y + 3, 1, 5, '#D8803A'); p.r(41, y + 2, 1, 5, '#D8803A'); }
    if (c.ghe) { const y = n('ghe'); p.rbox(202, 112 + y, 3, 30, '#A8703E'); p.rbox(218, 112 + y, 3, 30, '#A8703E'); p.r(204, 116 + y, 15, 3, '#D8A268'); p.r(204, 122 + y, 15, 3, '#C08A54'); p.rbox(201, 130 + y, 21, 4, '#D8A268'); p.r(202, 131 + y, 19, 1, '#F0C890'); p.r(203, 141 + y, 2, 4, O); p.r(219, 141 + y, 2, 4, O); }
  };
  G.THUYEN = { so, tong, tieu, con, mat, duoc, hien, bao, ve: vecanh, cham, cho, bay, giu, GIAY, dem: ch => D.dem[ch] || null, mua: id => !!D.mua[id], lo: () => { D.lo = 1; ghi(); hien(); }, kin: () => { D.lo = 0; ghi(); hien(); }, xoa: () => { D = trong(); ghi(); hien(); }, giuthuyen: id => { if (!D.giu) { D.giu = id; ghi(); } }, aigiu: () => D.giu || 'lila', landau: () => { if (D.dem.phut) return false; D.dem.phut = 1; ghi(); return true; }, _: () => D, _test: () => tam && tam[0] };
})(window);
