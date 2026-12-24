/* web.js — phần chỉ có ở bản web: chỗ lưu dự phòng, và toàn màn hình ngay khi vào game */
(function (G) {
  'use strict';
  /* trình duyệt không cho lưu (mở file trực tiếp, chế độ ẩn danh): nhớ tạm trong lúc chơi */
  let luu = true; try { const k = '__thu'; localStorage.setItem(k, '1'); localStorage.removeItem(k); } catch (_) { luu = false; const kho = {}, d = (n, f) => Object.defineProperty(kho, n, { value: f }); d('getItem', k => Object.prototype.hasOwnProperty.call(kho, k) ? kho[k] : null); d('setItem', (k, v) => { kho[k] = String(v); }); d('removeItem', k => { delete kho[k]; }); try { Object.defineProperty(G, 'localStorage', { value: kho, configurable: true }); } catch (_) { } }
  const d = document, el = d.documentElement, xin = el.requestFullscreen || el.webkitRequestFullscreen, dang = () => d.fullscreenElement || d.webkitFullscreenElement, app = matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches || navigator.standalone === true;
  let tuthoat = false, vao = false; const khoa = () => { try { const p = screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape'); p && p.catch && p.catch(() => { }); } catch (_) { } };
  const mo = () => { if (!xin || dang()) return; vao = true; try { const p = xin.call(el, { navigationUI: 'hide' }); p && p.then ? p.then(khoa, () => { }) : khoa(); } catch (_) { } };
  /* người chơi tự thoát thì thôi, không kéo vào lại */
  for (const e of ['fullscreenchange', 'webkitfullscreenchange']) d.addEventListener(e, () => { if (!dang() && vao) tuthoat = true; });
  /* chỉ các nút lớn ở màn tiêu đề và màn chọn người mới mở kín màn hình */
  addEventListener('click', e => { const b = e.target.closest && e.target.closest('.khac.nhan'); if (b && !app && !tuthoat) mo(); }, true);
  addEventListener('keydown', e => { if ((e.key === 'f' || e.key === 'F') && !e.repeat && !e.ctrlKey && !e.metaKey) { if (dang()) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else { tuthoat = false; mo(); } } });
  /* iPhone không cho trang web tự kín màn hình: chỉ cách thêm vào màn hình chính */
  const iphone = /iPhone|iPod/.test(navigator.userAgent);
  addEventListener('load', () => {
    if (iphone && !xin && !app && G.__coweb) { const n = d.createElement('div'); n.id = 'nhacios'; n.innerHTML = '<p>Muốn chơi kín màn hình trên iPhone: bấm nút Chia sẻ, chọn “Thêm vào MH chính”, rồi mở game từ biểu tượng vừa thêm.</p><button>Đã hiểu</button>'; n.lastChild.onclick = () => { n.remove(); try { localStorage.setItem('web-ios', '1'); } catch (_) { } }; let da = null; try { da = localStorage.getItem('web-ios'); } catch (_) { } if (!da) d.body.append(n); }
    if (G.__coweb && 'serviceWorker' in navigator && G.isSecureContext && /^http/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { });
  });
  G.WEB = { luu, mo, app };
})(window);
