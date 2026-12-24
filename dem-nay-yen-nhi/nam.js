/* nam.js — MỘT NĂM. Lên sân thượng, chọn ai thì vào đêm của người ấy; xong đêm thì người ấy tối đi. Đủ bốn đêm mới đến đêm của cả bốn; đêm đã qua xem lại từ tấm ảnh treo trong Phòng Nụ Cười.
   Chơi lại (S.xemlai) không ghi đè tiến độ, ảnh, độ thân hay những gì chương năm nhớ. */
(function (G) {
  'use strict';
  const M = G.MAY, { $, ui, NODES, scene, clock, pic, zoom, choose, sleep, go } = M, am = G.AM, s = am.s, THU = ['', 'nhất', 'hai', 'ba', 'tư', 'năm'];
  const doc = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const xong = c => { try { return Object.keys(JSON.parse(doc('dem-nay-xong-' + c)) || {}).length > 0; } catch (_) { return false; } };
  /* những đêm chưa sống, trong bốn đêm riêng */
  const con = () => [1, 2, 3, 4].filter(c => !xong(c));
  /* THỨ TỰ: ai được chọn trước thì đêm của người ấy là đêm thứ nhất. Chuyện của ông bà đi theo thứ tự này, không theo tên chương */
  const TKEY = 'dem-nay-thutu', thutu = () => { let L = []; try { L = JSON.parse(doc(TKEY)) || []; } catch (_) { } for (const c of [1, 2, 3, 4]) if (!L.includes(c) && xong(c)) L.push(c); return L; };
  const ghitt = c => { const L = thutu().filter(x => xong(x) || x === c); if (!L.includes(c)) L.push(c); try { localStorage.setItem(TKEY, JSON.stringify(L)); } catch (_) { } };
  const daqua = c => { const L = thutu().filter(x => xong(x) || x === c), i = L.indexOf(c); return (i < 0 ? L : L.slice(0, i)); }, tt = c => c === 5 ? 5 : Math.min(4, daqua(c).length + 1);
  /* ông no sớm dần: nửa bát, ba thìa, một thìa, một ngụm trà */
  G.NO = c => ['', 'Nửa bát là no', 'Ba thìa là no', 'Một thìa là no', 'Ngụm trà là no'][tt(c || 2)];
  /* ảnh trên tường: những đêm đã qua, theo đúng thứ tự người chơi sống */
  const anhcua = c => c === 1 ? doc('dem-nay-anh-1') : c === 2 ? doc('dem-nay-anh-2') : c === 3 ? G.PHIMSRC(3) : c === 4 ? G.TRANHBONG() : doc('dem-nay-anh-5');
  G.TUONG = async c => { const L = []; for (const x of daqua(c)) { const a = anhcua(x); L.push(a ? await M.pic(a) : null); } return L; };
  const SODEM = ['không', 'một', 'hai', 'ba', 'bốn', 'năm'], dinh = c => `Trên tường còn ${tt(c) === 4 ? 'đúng một' : SODEM[5 - tt(c)]} cái đinh trống.`;
  const phongdau = async c => { if (tt(c) > 1) return; await M.nar('Cuối hành lang có một phòng kho cũ. Trên tường có sẵn năm cái đinh.'); await M.nar('Bốn đứa quyết định nó là của mình. Hoàng đặt tên cho nó là Phòng Nụ Cười.'); };
  /* đêm nào của ai, và đêm ấy là lúc nào trong năm */
  const KHI = { 1: 'Vài hôm sau đêm gặp nhau', 2: 'Mười ngày sau đêm gặp nhau', 3: 'Một tháng sau đêm gặp nhau', 4: 'Hai tháng sau đêm gặp nhau' };
  /* đêm riêng đầu tiên: chỉ cho biết góc trên bên phải là gì */
  const bac = async () => { if (!M.S.xemlai && G.THUYEN.landau()) await M.nar('Góc trên bên phải là số phút rảnh đến lúc trời sáng. Vội mà sai thì mất phút.'); };
  const dodang = () => { const d = M.load(); return d && !d.xemlai && !/^(title|chon|xemlai|phong)$|het$/.test(d.node) ? d : null; };
  const vao = (c, ai) => { if (c < 5 && !xong(c)) ghitt(c); const S = M.S = M.fresh(); S.ch = c; S.ai = ai || G.CHINH[c]; if (c < 5) G.CAST.CAST.ong.name = 'Ông cụ'; return c === 1 ? 'l1' : 'c' + c; };
  /* lần đầu: chọn ai thì sống đêm gặp nhau bằng mắt người ấy, rồi vào thẳng đêm của người ấy */
  const moman = () => !!doc('dem-nay-moman') || [1, 2, 3, 4].some(xong), batdau = c => { const n = vao(c); if (moman()) return n; M.S.mm = 1; return 'vao'; };
  /* mở thẳng một đêm: xem lại, lối của người duyệt, máy chơi thử */
  const mo = c => { const n = vao(c), S = M.S; if (xong(c)) { S.xemlai = 1; if (c === 2) S.tudo = 1; } return go(S.tudo || (c > 1 && c < 5 && G.__ai !== undefined) ? 'xemlai' : n); };
  /* lên sân thượng. vua: đêm vừa sống xong, người ấy sẽ tối dần trước mắt người chơi */
  const san = vua => { M.S = M.fresh(); M.S.vua = vua || 0; return go('chon'); };
  const lai = () => { try { Object.keys(localStorage).filter(k => k.startsWith('dem-nay-')).forEach(k => localStorage.removeItem(k)); } catch (_) { } G.THUYEN.xoa(); return san(); };
  /* mấy nút cuối mỗi đêm. hoi: câu hỏi nhỏ trước khi khép lại */
  const ket = (nut0, c, hoi) => {
    let dau = 1; const nut = (t, f) => { nut0(t, f); if (dau) { dau = 0; const o = ui.querySelector('.ops'), e = o.lastElementChild; e.classList.add('go'); o.prepend(e); } };
    if (M.S.xemlai) return nut('Về Phòng Nụ Cười', () => go('phong')); const nghi = async h => { if (h) await hoi(); M.S = M.fresh(); M.save(); go('title'); };
    if (c === 5) return nut('Khép lại năm nhất', async () => { await hoi(); await G.LICHXE(M, 5); nghi(0); }); nut('Khép lại đêm này', async () => { await hoi(); await G.LICHXE(M, c); san(c); }); nut('Nghỉ ở đây đã', () => nghi(0));
  };
  NODES.phong = async () => {
    const S = M.S = M.fresh(); S.node = 'phong'; S.xemlai = 1; G.THUYEN.hien(); clock(''); am.wet(false); am.play(xong(5) ? 'tron' : 'cuoi'); const TT = [...thutu().filter(xong), ...(xong(5) ? [5] : [])], SRC = ['', ...[1, 2, 3, 4, 5].map(anhcua)], L = []; for (const c of TT) L.push(SRC[c] ? await pic(SRC[c]) : null);
    await scene('phongcuoi', { pics: L, dan: await G.DAN() }, [], true); $('#fade').classList.remove('on'); const SLOT = M.st.scene.SLOT;
    const ve = () => {
      ui.innerHTML = '<div class="phg"><div class="ph0"></div><div class="phb"><p>Chạm vào một tấm ảnh để sống lại đêm ấy.</p><div></div></div></div>'; const w = ui.firstChild, o = w.firstChild, b = w.querySelector('.phb div'), K = [];
      for (const c of TT) { const e = document.createElement('button'); e.className = 'phk'; e.setAttribute('aria-label', 'Đêm thứ ' + THU[tt(c)]); e.onclick = () => { am.wake(); s.tick(); hoi(c); }; o.append(e); K.push([e, SLOT[TT.indexOf(c)]]); }
      const dat = () => { if (!w.isConnected) return removeEventListener('resize', cham); for (const [e, [x, y]] of K) { const [l, t] = M.cs(x, y), [r, d] = M.cs(x + 52, y + 31); Object.assign(e.style, { left: l + 'px', top: t + 'px', width: r - l + 'px', height: d - t + 'px' }); } }, cham = () => setTimeout(dat, 80); dat(); addEventListener('resize', cham);
      const nut = (t, f) => { const e = document.createElement('button'); e.textContent = t; e.onclick = () => { am.wake(); s.tick(); f(e); }; b.append(e); }; if (G.THUYEN.tong() && !xong(5)) nut('Chợ của Hoàng', async () => { await G.THUYEN.cho(0); if (M.S === S) ve(); });
      nut('Sổ tay', () => G.MOSO()); let chac = 0; nut('Năm nhất mới', e => { if (chac) return lai(); chac = 1; e.textContent = 'Xoá hết, chơi từ đầu?'; e.classList.add('go'); setTimeout(() => { chac = 0; e.textContent = 'Năm nhất mới'; e.classList.remove('go'); }, 4500); }); nut('Ra ngoài', () => go('title'));
    };
    const hoi = async c => { const k = await choose(`Đêm thứ ${THU[tt(c)]}, đêm của ${c === 5 ? 'cả bốn' : G.CAST.CAST[G.CHINH[c]].name}. Sống lại cũng không đổi được những gì bốn đứa đã nhớ.`, ['Sống lại đêm này', 'Xem ảnh', 'Thôi']); if (k === 0) return mo(c); if (k === 1 && SRC[c]) await zoom({ src: SRC[c], q: 'Đêm thứ ' + THU[tt(c)] + '.' }); if (M.S === S) ve(); };
    ve();
  };
  G.NAMNHAT = { tt, luot: () => thutu().filter(xong), dinh, phongdau, xong, con, dodang, mo, vao, batdau, moman, san, bac, lai, ket, THU, KHI };
})(window);
