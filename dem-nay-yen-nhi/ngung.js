/* ngung.js — ĐÊM CỦA LILA: CHẠY TRƯỚC ĐÃ.
   Bà cụ ngừng tim giữa sảnh. LiLa ép tim, cứu được. Rồi mới thấy con bé đứng cạnh cây đàn từ nãy, ôm đôi dép của bà.
   Nhịp ép 100–120 lần mỗi phút, sâu năm phân, hai phút đổi tay: theo hướng dẫn hồi sức 2025 của Mỹ và châu Âu.
   Nói với trẻ con: ngồi xuống, nói thật, đừng bảo "ngủ rồi", nói rõ không phải tại con. */
(function (G) {
  'use strict';
  const { hash } = G.PX, C = G.CAST, V = G.SOIVE, S = G.SCENES.SCENES, O = '#3A2E4A';
  /* ---- hai bà cháu ---- */
  { const g = C.CAST.balao, A = '#C0705E', B = '#96504A'; C.CAST.bacu = { ...g, id: 'bacu', name: 'Bà Thơm', faces: null, pal: { ...g.pal, c: A, C: B, S: A, M: A, B, t: '#F0DCC8', q: '#D4B8A4' } }; }
  { const g = C.CAST.tre3, A = '#F2A0A8', B = '#CC7482'; C.CAST.com = { ...g, id: 'com', name: 'Cốm', faces: null, normal: 'tiny', pal: { ...g.pal, c: A, C: B, S: A, M: A, B, t: '#FFF0E4', q: '#E6C8BC', K: '#7FD0C0' } }; }
  C.PROPS.dep = ['oo...oo', 'onoonno', 'ornonro', 'orrorro', 'onnonno', 'onnonno', '.oo.oo.'];
  { const f = (ms, h) => ({ ms, b: 0, h, hx: 0, ll: 0, lr: 0, L: [1, 22, 5, 21], R: [18, 22, 13, 21], p2: ['dep', 7, 18, 1] }); C.POSES.omdep = { vn: 'Ôm đôi dép', fr: () => [f(1500, 0), f(1300, 1)] }; }

  /* ---- nhìn từ trên xuống: ngực bà, và hai bàn tay ---- */
  S.ep = {
    id: 'ep', name: '', where: '', times: ['dem'], floor: [140, 176, 14, 306], hour: '', essence: '', years: { 1: '', 2: '', 3: '' }, spots: {},
    base(p) {
      V.doi(p, q => {
        q.grad(0, 0, 160, 90, ['#8E8290', '#A0929A', '#877A88']); for (let x = 16; x < 160; x += 32) q.r(x, 0, 1, 90, '#7A6E7E'); for (let y = 12; y < 90; y += 30) q.r(0, y, 160, 1, '#7A6E7E'); q.noise(0, 0, 160, 90, '#B4A6AC', .05, 4);
        const A = '#C0705E', B = '#96504A', L = '#D88A74', D = '#EAC6A4', E = '#CDA080';
        /* một nửa thân áo ở độ cao y: vai xuôi, ngực, eo */ const nua = y => y < 14 ? 14 + Math.sqrt(y / 14) * 22 : 36 - Math.min(5, (y - 14) * .12);
        for (let y = 2; y < 90; y++) q.r(82 - nua(y) - 16, y + 2, nua(y) * 2 + 34, 1, 'rgba(50,34,60,.22)');
        /* hai tay áo xuôi theo người */ for (const m of [-1, 1]) for (let y = 7; y < 74; y++) { const k = Math.min(1, (y - 7) / 5), c = 80 + m * (37 + (y - 7) * .13), w = Math.round(6 * Math.sqrt(k) + 1), da = y > 60; q.r(c - w - 1, y, w * 2 + 2, 1, O); q.r(c - w, y, w * 2, 1, da ? D : A); q.r(m < 0 ? c + w - 3 : c - w, y, 3, 1, da ? E : B); if (!da) q.r(m < 0 ? c - w : c + w - 2, y, 2, 1, L); if (y === 60) q.r(c - w, y, w * 2, 1, O); }
        /* cổ */ q.r(71, 0, 18, 9, O); q.r(72, 0, 16, 9, D); q.r(72, 0, 16, 3, E);
        for (let y = 2; y < 90; y++) { const w = Math.round(nua(y)); q.r(80 - w - 1, y, w * 2 + 2, 1, O); q.r(80 - w, y, w * 2, 1, A); q.r(80 - w, y, 3, 1, B); q.r(80 + w - 3, y, 3, 1, L); }
        /* cổ áo xẻ, nẹp áo, khuy bấm, hai túi áo bà ba */ for (let y = 0; y < 15; y++) { const w = Math.round(9 * (1 - y / 15)); q.r(80 - w - 2, y, w * 2 + 4, 1, B); q.r(80 - w, y, w * 2, 1, y < 2 ? E : D); }
        q.r(79, 15, 1, 75, B); q.r(80, 15, 1, 75, L); for (let y = 19; y < 90; y += 13) { q.r(79, y, 3, 3, O); q.r(79, y, 2, 2, '#F0DCC8'); }
        for (const m of [-1, 1]) { const x = m < 0 ? 52 : 90; q.r(x, 58, 19, 1, B); q.r(x, 59, 19, 1, L); q.r(x, 59, 1, 26, B); q.r(x + 18, 59, 1, 26, B); }
        for (const [x, y, n, m] of [[50, 22, 9, 1], [54, 40, 7, 1], [104, 26, 8, -1], [100, 44, 8, -1], [64, 30, 5, 1], [92, 34, 5, -1]]) for (let i = 0; i < n; i++) q.r(x + i * m, y + (i >> 1), 1, 1, B);
      });
    },
    anim(p, s, t) {
      const u = t - (s.bam || -9e3), d = u < 150 ? 5 : u < 260 ? 2 : 0, x = 160, y = 70 + d, c = p.c;
      /* vòng nhịp: gần hai nhịp mỗi giây */ if (s.nhip) { const k = (t % 545) / 545; c.strokeStyle = `rgba(255,240,190,${.75 * (1 - k)})`; c.lineWidth = 2; c.beginPath(); c.ellipse(x, 72, 24 + k * 30, 20 + k * 24, 0, 0, 7); c.stroke(); }
      for (let i = 0; i < 4; i++) { c.fillStyle = `rgba(70,24,34,${(.05 + d * .022)})`; c.beginPath(); c.ellipse(x, 76, 40 - i * 6, 26 - i * 4, 0, 0, 7); c.fill(); }
      G.BANTAY(p, x - 2, y + 4, { ai: s.ai, kieu: 'xoe', nghieng: .42, day: 152 }); G.BANTAY(p, x + 1, y, { ai: s.ai, kieu: 'nam', lat: 1, nghieng: .42, day: 152 });
    },
    props() { return []; }, light() { return { amb: [.80, .78, .92], L: [{ x: 160, y: 66, rx: 150, ry: 96, c: '#FFE0B0', i: .42, glow: .05 }] }; }, emit(p, s) { G.BAN(p, s.hoc); }
  };

  G.NGUNG = D => {
    const { M, am, s, F, so } = D, { NODES, ui, st, scene, card, clock, set, emo, enter, walk, leave, face, say, nar, choose, quiz, photo, crop, flash, sleep, act, shake, buzz, go, save } = M, T = G.TRO(M, s, am, G.SOICHO);
    /* người khác ép, mình nhìn */
    const xemep = async (ai, n, loi) => { await scene('ep', { ai, bam: -9e3, nhip: 0, hoc: null }, []); if (loi) { ui.innerHTML = ''; } const node = M.S.node, chay = (async () => { for (let i = 0; i < 60 && M.S.node === node && st.scene.id === 'ep'; i++) { st.s.bam = st.t; s.heart(); await sleep(545); } })(); await sleep(n * 545); await nar(loi); void chay; };
    /* tự tay ép: chạm theo vòng nhịp. Không ai thua; nhịp lệch quá thì chỉ mất phút */
    const ep = async (n, cau) => {
      await scene('ep', { ai: 'lila', bam: -9e3, nhip: 1, hoc: null }, []); if (G.__fast) { await sleep(1); return 1; }
      const d = T.dung(null, cau, [{ t: 'Ép', cls: 'nutep' }], { hoc: [[90, 146, 140, 28]] }), v = document.createElement('div'); v.className = 'keo'; d.w.prepend(v); d.hot.push([v, 0, 0, 320, 180]); d.dat(); const L = []; let dung_ = 0, last = performance.now();
      await new Promise(res => {
        let het = false; const node = M.S.node; const bam = e => { if (e && e.preventDefault) e.preventDefault(); if (het) return; const m = performance.now(); if (m - last < 140) return; const nghi = m - last > 1600; last = m; st.s.bam = st.t; s.heart(); buzz(18); if (nghi) L.length && L.push(null); L.push(m); const q = L.slice(-5), k = q.includes(null) || q.length < 5 ? 0 : 240000 / (q[4] - q[0]), so_ = L.filter(Boolean).length; if (k >= 92 && k <= 130) dung_++; d.p.textContent = `${so_}. ` + (!k ? 'Ép thẳng tay, ép giữa ngực.' : k < 92 ? 'Nhanh hơn một chút.' : k > 130 ? 'Chậm lại. Để ngực nở lên hết đã.' : 'Đúng nhịp rồi. Cứ thế.'); if (so_ >= n) { het = true; clearInterval(h); removeEventListener('keydown', kd); setTimeout(res, 420); } };
        const kd = e => { if (e.key === ' ' || e.key === 'Enter') bam(e); }; d.e[0].onpointerdown = bam; v.onpointerdown = bam; addEventListener('keydown', kd);
        const h = setInterval(() => { if (M.S.node !== node) { clearInterval(h); removeEventListener('keydown', kd); return; } if (L.length && performance.now() - last > 1900) d.p.textContent = 'Đừng dừng tay!'; }, 400);
      });
      G.SOICHO.f = null; ui.innerHTML = ''; st.s.nhip = 0; st.s.hoc = null; return dung_ / Math.max(1, n - 4);
    };
    const COM = ['com', 226, 134, 'omdep', 'lang', { be: 1, look: -2 }], sanh = (cast, q) => scene('sanh', { time: 'dem', year: 1 }, cast, q);

    /* ============ 19:40 ============ */
    NODES.l1 = async () => {
      am.wet(true); am.play('truc'); clock('19:40'); await scene('phongtruc', { time: 'dem' }, [['duc', 92, 154, 'sit', 'normal', { look: 2 }], ['ngocanh', 236, 156, 'idle', 'focus', { look: -2 }]], true); await card('ĐÊM CỦA LILA', `Chạy trước đã. ${G.NAMNHAT.KHI[G.NAMNHAT.tt(1)]}.`, 2800);
      await enter('lila', 168, 152, 330, 'focus'); await say('duc', 'Đi bộ thôi. Cái hành lang nó có chạy đi đâu mà mày đuổi.', { e: 'smile', l: 2 }); await say('lila', 'Quen chân rồi. Đứng yên là tao thấy có lỗi.', { e: 'smile' }); await say('ngocanh', 'Hôm qua mày chạy mười một nghìn bước. Tao đếm.', { e: 'focus' }); await say('duc', 'Đếm làm gì?', { e: 'ngo' }); await say('ngocanh', 'Để hôm nay so.', { e: 'smile' }); s.pager(); buzz(200); emo('lila', '!'); await sleep(500); leave('lila', 336, 2.8); await sleep(700); M.S.turn = 1; go('viec');
    };

    /* ============ 00:40 GIỮA SẢNH ============ */
    NODES.ngung = async () => {
      if (!G.__fast) setTimeout(() => G.VESAN('lila'), 6000); G.THUYEN.con(); G.THUYEN.hien(); am.play('dem'); am.wet(true); clock('00:40'); await sanh([['bacu', 104, 150, 'idle', 'tired', { look: 2 }], COM]); if (G.THUYEN.landau()) await nar('Góc trên bên phải là số phút rảnh đến lúc trời sáng. Vội mà sai thì mất phút.');
      await nar('LiLa chạy ngang qua sảnh. Lần thứ tư trong đêm.'); am.stop(1); await enter('lila', 184, 158, -16, 'focus'); set('bacu', { nga: -1, expr: 'sleep' }); s.roi(); await shake(4); set('lila', { expr: 'shock' }); emo('lila', '!'); await sleep(700); await nar('Sau lưng có tiếng gì đổ xuống.');
      face('lila', -2); await walk('lila', 108, 143, 2.4); face('lila', 0); set('lila', { pose: 'quy' }); await say('lila', 'Bà ơi! Bà ơi, bà nghe cháu nói không?', { e: 'shock' });
      await quiz('Bà nằm im, gọi không thưa. Nhìn gì trước?', [{ t: 'Nhìn ngực, xem bà có thở không', ok: 1 }, { t: 'Đỡ bà ngồi dậy', who: 'lila', why: '(Khoan. Người không tỉnh thì phải để nằm ngửa ra đã.)' }, { t: 'Lấy nước cho bà', who: 'lila', why: '(Khoan. Không tỉnh thì nuốt sao được, sặc mất.)' }]);
      await nar('Ngực bà không phập phồng. Lâu lâu miệng lại ngáp một cái, như con cá mắc cạn.');
      await quiz('Ngáp như thế có phải là đang thở không?', [{ t: 'Không. Tim ngừng rồi, ép tim ngay', ok: 1 }, { t: 'Có. Chờ thêm chút xem sao', who: 'lila', why: '(Khoan. Ngáp kiểu ấy không phải là thở. Chờ phút nào là mất phút ấy.)' }, { t: 'Không chắc, đi tìm máy đo đã', who: 'lila', why: '(Khoan. Không chắc thì cứ ép. Ép nhầm còn hơn đứng nhìn.)' }]);
      s.pager(); buzz([200, 80, 200]); am.play('ca', .3); await say('lila', 'NGỪNG TIM Ở SẢNH! GỌI MỌI NGƯỜI XUỐNG ĐÂY!', { e: 'shock' });
      const a = await ep(30, 'Hai tay chồng lên nhau, giữa ngực. Ép theo vòng sáng.'); if (a < .4) G.THUYEN.mat(5);
      await sanh([['bacu', 104, 150, 'idle', 'sleep', { nga: -1 }], ['lila', 108, 143, 'quy', 'focus'], COM], true); enter('duc', 78, 158, -20, 'shock'); await enter('ngocanh', 166, 158, 336, 'focus'); face('duc', 2); face('ngocanh', -2); await say('ngocanh', 'Hai phút rồi. Đổi tay!', { e: 'focus' });
      const k = await choose('Mồ hôi rơi xuống mắt kính. Tay LiLa bắt đầu run.', ['Đổi cho Hoàng', '“Tao còn ép được!”']); if (k) { G.THUYEN.mat(5); await nar('LiLa cố thêm mười cái. Cái sau nông hơn cái trước.'); await say('duc', 'Tránh ra! Mỏi rồi thì ép có tới đâu!', { e: 'angry' }); } else await say('lila', 'Của mày!', { e: 'focus' });
      await xemep('duc', 5, 'Hoàng đếm to. Noan dán máy sốc điện lên ngực bà.'); await sanh([['bacu', 104, 150, 'idle', 'sleep', { nga: -1 }], ['duc', 108, 143, 'quy', 'focus'], ['ngocanh', 146, 158, 'idle', 'focus', { look: -2 }], ['lila', 74, 156, 'quy', 'focus', { look: 2 }], COM], true); await choose('Máy kêu: “Không chạm vào người bệnh.”', ['“TRÁNH RA!”']); set('duc', { pose: 'giatminh' }); set('lila', { pose: 'giatminh' }); s.zap(); await shake(5); await sleep(500); await say('ngocanh', 'Sốc xong rồi. Ép tiếp luôn, đừng chờ!', { e: 'focus' });
      const b = await ep(16, 'Ép tiếp. Đừng dừng tay.'); if (b < .4) G.THUYEN.mat(5); am.stop(.8); await sleep(900); s.heart(); await sleep(900); s.heart(); await sleep(700);
      await sanh([['bacu', 104, 150, 'idle', 'sleep', { nga: -1 }], ['duc', 78, 158, 'quy', 'shock', { look: 2 }], ['ngocanh', 166, 158, 'idle', 'shock', { look: -2 }], ['lila', 108, 143, 'quy', 'shock'], COM], true); await nar('Một tiếng bíp. Rồi một tiếng nữa.'); await say('ngocanh', 'Có mạch rồi!', { e: 'happy' }); set('duc', { expr: 'thophao' }); set('lila', { expr: 'thophao' }); await sleep(700); await enter('mai', 206, 150, 336, 'normal'); await say('mai', 'Đưa bà lên hồi sức. Nhanh nào!', { e: 'focus' });
      await sanh([['lila', 118, 152, 'idle', 'thophao'], COM]); await nar('Cáng đẩy đi rồi. Cả sảnh lại vắng.'); await say('lila', 'Kịp rồi.', { e: 'smile' }); s.pager(); buzz([200, 80, 200]); emo('lila', '!'); await choose('Máy trực lại kêu.', ['CHẠY!']); await walk('lila', 190, 152, 2.4); await sleep(500); face('lila', 2); emo('lila', '...'); await sleep(1100);
      await nar('Có ai đó đứng cạnh cây đàn.'); await sleep(500); await nar('Con bé đứng đấy từ đầu. Hai tay ôm chặt đôi dép của bà.'); await nar('Bao nhiêu người chạy qua chạy lại. Không ai nói với nó câu nào.'); s.pager(); buzz(200);
      if (await choose('Máy trực kêu lần nữa.', ['Chạy tiếp', 'Đứng lại']) === 0) { G.THUYEN.mat(5); await walk('lila', 312, 156, 2.4); await sleep(1300); await nar('LiLa chạy tới cửa. Cửa mở ra, rồi khép lại. Không ai bước qua.'); await walk('lila', 194, 146); } else await walk('lila', 194, 146); go('com');
    };

    /* ============ CON BÉ CẠNH CÂY ĐÀN ============ */
    NODES.com = async () => {
      am.stop(1); clock('01:05'); await sanh([['lila', 194, 146, 'idle', 'lang', { look: 2 }], COM], true); await nar('LiLa đứng, còn con bé thì chỉ cao đến cái thẻ tên.'); await choose('Nó không ngẩng lên.', ['Ngồi xuống']); set('lila', { pose: 'bogoi', expr: 'lang', look: 2 }); act('lila').y = 142; await sleep(1100);
      const k = await choose('Câu đầu tiên nói gì?', ['“Bà em không sao đâu”', '“Anh tên là LiLa. Em tên gì?”']); if (k === 0) { await say('lila', 'Bà em không sao đâu.', { e: 'smile' }); await say('com', 'Không sao thì sao bà lại nằm dưới đất?', { e: 'sad' }); set('lila', { expr: 'boiroi' }); await sleep(1200); await say('lila', 'Ừ. Anh nói sai rồi. Anh là LiLa. Em tên gì?', { e: 'lang' }); } else { G.THUYEN.duoc('com', 1); await say('lila', 'Anh tên là LiLa. Em tên gì?', { e: 'smile' }); }
      await say('com', '…Cốm ạ.', { e: 'lang' }); await sleep(700); await say('com', 'Bà em chết rồi ạ?', { e: 'sad' }); set('lila', { expr: 'shock' }); await sleep(1100); set('lila', { expr: 'lang' });
      await quiz('Trả lời Cốm thế nào?', [{ t: '“Tim bà vừa ngừng. Các anh chị giúp nó đập lại rồi.”', ok: 1 }, { t: '“Bà chỉ ngủ thôi em”', who: 'com', e: 'sad', why: 'Hôm trước mẹ em cũng bảo ông ngủ. Ông có dậy nữa đâu.' }, { t: '“Trẻ con đừng hỏi chuyện này”', who: 'com', e: 'sad', why: '…Từ nãy đến giờ em có hỏi ai đâu.' }]);
      await say('lila', 'Tim bà vừa ngừng. Các anh chị giúp nó đập lại rồi. Bà còn mệt lắm, đang nằm ở tầng ba.', { e: 'lang' }); await sleep(900); await say('com', 'Dép bà rơi ra. Em sợ mất nên em giữ.', { e: 'lang' }); await say('lila', 'Em giữ chắc thật.', { e: 'smile' }); await sleep(1200); await say('com', 'Tại em đòi xuống đây xem cái đàn.', { e: 'cry' }); set('lila', { expr: 'nhinkhoc' }); await nar('Nó nói câu ấy nhỏ lắm.'); await sleep(900);
      await say('lila', 'Không phải tại em. Tim bà mệt từ trước rồi.', { e: 'lang' }); await say('lila', 'Nếu bà ở trên phòng một mình thì chẳng ai nhìn thấy. Bà ngã ở đây, nên mới có người chạy tới.', { e: 'lang' }); await sleep(1100); await say('com', '…Thế là nhờ cái đàn ạ?', { e: 'nhinkhoc' }); await say('lila', 'Nhờ em.', { e: 'smile' }); await sleep(1700); await nar('LiLa nhìn đôi dép. Ngày xưa cũng có một đứa trẻ đứng đợi như thế.');
      await G.CHIEU(M, 'lila'); if (!G.__fast) clock('01:20'); am.play('me', 2); await sanh([['lila', 200, 142, 'bogoi', 'lang', { look: 2 }], ['com', 226, 140, 'omdep', 'lang', { be: 1, look: -2 }]], true); await sleep(900); s.pager(); buzz(200); emo('lila', '!'); await nar('Máy trực kêu. Tin của Kina: “Giường 9 để tao. Mày cứ ngồi yên đấy.”');
      const ok = await G.THUYEN.giu([['Con bé xích lại gần một chút.', () => { const c = act('com'); if (c) c.x = 220; }], ['“Anh có phải chạy đi không?” “Lát nữa.”', () => set('com', { look: -2 })], ['Chân LiLa cứ rung rung. Rồi thôi rung.', () => set('lila', { expr: 'diudang', look: 0 })], ['Nó ngủ rồi. Tay vẫn ôm đôi dép.', () => set('com', { expr: 'sleep', look: 0 })]], 'Giữ tay để ngồi yên', 'Chân lại muốn chạy rồi. Giữ tay nếu muốn ngồi thêm.');
      set('com', { expr: 'sleep', look: 0 }); if (!ok) await nar('LiLa đứng dậy, đi được ba bước. Rồi quay lại, ngồi xuống chỗ cũ.'); else G.THUYEN.duoc('com-ngoi', 1); set('lila', { pose: 'bogoi', expr: 'diudang' });
      await photo({ x: 132, y: 72, pose: async () => sleep(500) }); const src = crop(160, 90); M.endcam(); M.S.pics = [{ src, q: 'Mười phút không chạy.' }]; try { M.S.xemlai || localStorage.setItem('dem-nay-anh-1', src); } catch (_) { } flash(); save(); await sleep(900); await enter('duc', 134, 156, -16, 'smile'); face('duc', 2); await say('duc', 'Mày ngồi yên được mười phút. Tao phải chụp lại làm bằng chứng.', { e: 'smile' }); await say('lila', 'Suỵt. Nó vừa ngủ.', { e: 'smile' });
      await so('ep'); await so('trecon'); M.S.turn = 5; go('viec');
    };

    /* ============ 05:50 ĐÔI DÉP ============ */
    NODES.lsang = async () => {
      const B = C.GIUONG; clock('05:50'); am.wet(false); am.play('sang'); await scene('hoisuc', { time: 'ngay', pt: 'ba', hr: 82, sp: 96, bp: '112/70', clock: '05:50', hush: 1 }, [['bacu', B.x, B.y, 'idle', 'sleep', { bed: 1, z: B.z }], ['ngocanh', 226, 156, 'idle', 'smile', { look: -2 }]]); await say('ngocanh', 'Bà tỉnh từ lúc bốn rưỡi. Tao thử ba lần, lần nào bà cũng bóp tay.', { e: 'smile' }); enter('com', 104, 152, -16, 'lang', { be: 1 }); await enter('lila', 80, 154, -44, 'lang'); const c = act('com'); if (c) c.set({ pose: 'omdep', look: 2 }); face('lila', 2); set('bacu', { expr: 'tired' }); await sleep(900); await say('bacu', 'Dép… của bà đâu…', { e: 'tired' }); await say('com', 'Đây ạ! Cháu giữ suốt!', { e: 'cry' }); set('bacu', { expr: 'smile' }); await sleep(1300);
      await say('bacu', 'Đứa nào ấn ngực tôi… mà đau thế?', { e: 'smile' }); await say('lila', 'Dạ… cháu ạ.', { e: 'boiroi' }); await say('bacu', 'Ừ. Còn biết đau… là còn sống.', { e: 'happy' }); set('lila', { expr: 'cuoikhoc' }); await sleep(1100); await say('com', 'Anh ơi, lúc nãy máy kêu, sao anh không chạy?', { e: 'smile', l: -2 }); await sleep(700); await say('lila', '…Anh đang tập.', { e: 'smile' }); await sleep(900); go('anh1');
    };
  };
})(window);
