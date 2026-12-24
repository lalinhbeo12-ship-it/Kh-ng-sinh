/* px.js — bộ máy vẽ pixel của game bốn người bạn nội trú
   Mọi hình trong game đi qua file này. Khung nghệ thuật: 320 × 180 ô, không trộn cỡ ô. */
(function (G) {
  'use strict';
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
  const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  function hash(x, y, s) { let n = (x * 374761393 + y * 668265263 + (s || 0) * 69069) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }

  class Px {
    constructor(w, h) { this.w = w; this.h = h; this.cv = document.createElement('canvas'); this.cv.width = w; this.cv.height = h; this.c = this.cv.getContext('2d', { willReadFrequently: false }); this.c.imageSmoothingEnabled = false; }
    clear() { this.c.clearRect(0, 0, this.w, this.h); return this; }
    r(x, y, w, h, col) { this.c.fillStyle = col; this.c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); return this; }
    p(x, y, col) { this.c.fillStyle = col; this.c.fillRect(Math.round(x), Math.round(y), 1, 1); return this; }
    /* khung có viền */
    box(x, y, w, h, col, edge) { this.r(x, y, w, h, edge || '#3A2E4A'); this.r(x + 1, y + 1, w - 2, h - 2, col); return this; }
    /* hộp bo góc 1 ô */
    rbox(x, y, w, h, col, edge) { edge = edge || '#3A2E4A'; this.r(x + 1, y, w - 2, h, edge); this.r(x, y + 1, w, h - 2, edge); this.r(x + 1, y + 1, w - 2, h - 2, col); return this; }
    line(x0, y0, x1, y1, col) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy, n = 0; this.c.fillStyle = col; while (n++ < 999) { this.c.fillRect(x0, y0, 1, 1); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } return this; }
    ell(cx, cy, rx, ry, col) { this.c.fillStyle = col; for (let y = -Math.floor(ry); y <= ry; y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + .3) * (ry + .3))))); this.c.fillRect(Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1); } return this; }
    /* vân ngẫu nhiên thưa */
    noise(x, y, w, h, col, dens, seed) { this.c.fillStyle = col; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (hash(x + i, y + j, seed) < dens) this.c.fillRect(x + i, y + j, 1, 1); return this; }
    /* chuyển màu dọc bằng chấm lưới, kiểu máy 16-bit */
    grad(x, y, w, h, cols) { const n = cols.length - 1; for (let j = 0; j < h; j++) { const t = j / Math.max(1, h - 1) * n, k = Math.min(n - 1, Math.floor(t)), f = t - k; this.r(x, y + j, w, 1, cols[k]); if (f > .06) { this.c.fillStyle = cols[k + 1]; for (let i = 0; i < w; i++) if (f > bay(x + i, y + j)) this.c.fillRect(x + i, y + j, 1, 1); } } return this; }
    /* tô chấm lưới theo mật độ 0..1 */
    dith(x, y, w, h, col, f) { this.c.fillStyle = col; const fn = typeof f === 'function' ? f : () => f; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (fn(i / w, j / h) > bay(x + i, y + j)) this.c.fillRect(x + i, y + j, 1, 1); return this; }
    map(rows, pal, x, y, flip) { for (let j = 0; j < rows.length; j++) { const r = rows[j]; for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.' || ch === ' ') continue; const col = pal[ch]; if (!col) continue; this.c.fillStyle = col; this.c.fillRect(x + (flip ? r.length - 1 - i : i), y + j, 1, 1); } } return this; }
    img(o, x, y, flip) { const cv = o.cv || o; if (flip) { this.c.save(); this.c.translate(Math.round(x) + cv.width, Math.round(y)); this.c.scale(-1, 1); this.c.drawImage(cv, 0, 0); this.c.restore(); } else this.c.drawImage(cv, Math.round(x), Math.round(y)); return this; }
    txt(s, x, y, col, o) { const t = text(s, col, o); this.c.drawImage(t, Math.round(x) - (o && o.mid ? t.width >> 1 : 0), Math.round(y)); return this; }
    num(s, x, y, col) { s = String(s); for (const ch of s) { const g = D35[ch]; if (g) { for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (g[j * 3 + i] === '1') this.p(x + i, y + j, col); x += ch === ':' || ch === '.' ? 2 : 4; if (ch === ':' || ch === '.') x += 0; } else x += 3; } return this; }
  }
  const D35 = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001111', K: '101110100110101', '/': '001001010100100', '%': '101001010100101', '-': '000000111000000' };
  D35[':'] = '000100000100000'; D35['.'] = '000000000000100';

  /* chữ VT323 cắt ngưỡng để không có viền mờ */
  const tcache = new Map();
  /* chữ rõ nét: mỗi con chữ nằm trọn trong ô, cách nhau đúng một ô; M, m vẽ tay vì cỡ này phông làm bết nét */
  const NET = { M: ['X...X', 'XX.XX', 'XX.XX', 'X.X.X', 'X.X.X', 'X...X', 'X...X', 'X...X', 'X...X'], m: ['XXXX.', 'X.X.X', 'X.X.X', 'X.X.X', 'X.X.X', 'X.X.X'] }, gcache = new Map();
  const glyph = ch => { if (gcache.has(ch)) return gcache.get(ch); const m = document.createElement('canvas'); m.width = 14; m.height = 22; const c = m.getContext('2d', { willReadFrequently: true }); let O = []; if (NET[ch]) NET[ch].forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === 'X') O.push([i, 16 - NET[ch].length + j]); }); else { c.font = '16px VT323, monospace'; c.textBaseline = 'alphabetic'; c.fillStyle = '#000'; c.fillText(ch, 3, 16); const d = c.getImageData(0, 0, 14, 22).data; for (let y = 0; y < 22; y++) for (let x = 0; x < 14; x++) if (d[(y * 14 + x) * 4 + 3] > 120) O.push([x, y]); } const X = O.map(a => a[0]), l = O.length ? Math.min(...X) : 0, g = { o: O.map(([x, y]) => [x - l, y]), w: O.length ? Math.max(...X) - l + 1 : 3 }; gcache.set(ch, g); return g; };
  const rongNet = s => [...s].reduce((w, ch) => w + glyph(ch).w + 1, 0);
  const textNet = (s, col) => { const key = 'net|' + s + '|' + col; if (tcache.has(key)) return tcache.get(key); const m = document.createElement('canvas'), c = m.getContext('2d'); m.width = rongNet(s) + 1; m.height = 22; c.fillStyle = col; let x = 0; for (const ch of s) { const g = glyph(ch); for (const [a, b] of g.o) c.fillRect(x + a, b, 1, 1); x += g.w + 1; } tcache.set(key, m); return m; };
  function text(s, col, o) {
    if (o && o.net) return textNet(s, col);
    const size = (o && o.size) || 16, key = s + '|' + col + '|' + size; if (tcache.has(key)) return tcache.get(key);
    const m = document.createElement('canvas'), c = m.getContext('2d', { willReadFrequently: true }); c.font = size + 'px VT323, monospace'; const w = Math.max(1, Math.ceil(c.measureText(s).width)) + 1; m.width = w; m.height = size;
    c.font = size + 'px VT323, monospace'; c.textBaseline = 'alphabetic'; c.fillStyle = col; c.fillText(s, 0, Math.round(size * .8));
    const d = c.getImageData(0, 0, w, size), [r, g, b] = rgb(col); for (let i = 0; i < d.data.length; i += 4) { const on = d.data[i + 3] > 120; d.data[i] = r; d.data[i + 1] = g; d.data[i + 2] = b; d.data[i + 3] = on ? 255 : 0; } c.putImageData(d, 0, 0); tcache.set(key, m); return m;
  }

  /* BẢN ĐỒ ÁNH SÁNG. Cảnh được vẽ bằng màu ban ngày, rồi nhân với bản đồ này.
     amb: màu môi trường 0..1; lights: {x,y,rx,ry,c:'#rrggbb',i,glow,cone,beam} */
  function lightmaps(w, h, amb, lights) {
    const mk = () => { const m = document.createElement('canvas'); m.width = w; m.height = h; return m; };
    const A = mk(), B = mk(), ca = A.getContext('2d'), cb = B.getContext('2d'), da = ca.createImageData(w, h), db = cb.createImageData(w, h);
    const L = lights.map(l => ({ ...l, k: rgb(l.c).map(v => v / 255) }));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let r = amb[0], g = amb[1], b = amb[2], gr = 0, gg = 0, gb = 0; const n = (bay(x, y) - .5) * .11;
      for (const l of L) {
        let f;
        if (l.beam) { const t = (y - l.y) / l.ry; if (t < 0 || t > 1) continue; const cx = l.x + (l.sx || 0) * t, hw = l.rx + (l.rx2 - l.rx) * t; f = Math.abs(x - cx) < hw ? (1 - t * .55) : 0; if (!f) continue; }
        else if (l.cone) { const t = (y - l.y) / l.ry; if (t < 0 || t > 1.05) continue; const hw = l.rx * (.16 + .84 * t); f = Math.max(0, 1 - Math.abs(x - l.x) / hw); f = Math.min(1, f * 1.7) * (1 - t * .35); }
        else { const dx = (x - l.x) / l.rx, dy = (y - l.y) / l.ry, q = dx * dx + dy * dy; if (q >= 1.2) continue; f = Math.max(0, 1 - Math.sqrt(q)); }
        f = Math.max(0, Math.round((f + n) * 10) / 10); if (!f) continue;       /* chia bậc + chấm lưới */
        const v = f * l.i; r += l.k[0] * v; g += l.k[1] * v; b += l.k[2] * v;
        if (l.glow) { const u = f * f * l.glow; gr += l.k[0] * u; gg += l.k[1] * u; gb += l.k[2] * u; }
      }
      const i = (y * w + x) * 4; da.data[i] = r * 255; da.data[i + 1] = g * 255; da.data[i + 2] = b * 255; da.data[i + 3] = 255;
      db.data[i] = gr * 255; db.data[i + 1] = gg * 255; db.data[i + 2] = gb * 255; db.data[i + 3] = 255;
    }
    ca.putImageData(da, 0, 0); cb.putImageData(db, 0, 0); return { mul: A, add: B };
  }
  G.PX = { rongNet, Px, rgb, hash, bay, text, lightmaps, clearText: () => tcache.clear() };
})(window);
