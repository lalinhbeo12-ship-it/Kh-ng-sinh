/* stage.js — sân khấu: ghép nền → vật chuyển động → nhân vật theo chiều sâu → ánh sáng → vật phát sáng */
(function (G) {
  'use strict';
  const { Px, lightmaps } = G.PX;
  class Stage {
    constructor() { this.w = 320; this.h = 180; this.out = new Px(320, 180); this.top = new Px(320, 180); this.actors = []; this.s = { time: 'dem', year: 1, rain: 1, alarm: 0 }; this.scene = null; this.layers = { base: 1, props: 1, cast: 1, light: 1, emit: 1 }; this.mood = { dark: 0, warm: 0 }; this.t = 0; this.cache = {}; this.freeze = 0; }
    go(id, o) { this.scene = G.SCENES.SCENES[id]; Object.assign(this.s, o || {}); if (!this.scene.times.includes(this.s.time)) this.s.time = this.scene.times[0]; this.cache = {}; }
    set(o) { /* chỉ dựng lại nền khi có thứ nền thật sự dùng tới bị đổi */ let nen = !this.doc || this.docid !== (this.scene && this.scene.id), khac = false; for (const k in o) { const v = o[k], m = this.s[k] !== v || (v && typeof v === 'object'); if (m) { khac = true; if (!nen && this.doc.has(k)) nen = true; } } Object.assign(this.s, o); if (nen) this.cache = {}; else if (khac) this.cache = { base: this.cache.base, nen: this.cache.nen }; }
    base() { if (!this.cache.base) { const p = new Px(320, 180), doc = new Set(); this.scene.base(p, new Proxy(this.s, { get: (o, k) => { doc.add(k); return o[k]; } })); this.doc = doc; this.docid = this.scene.id; this.cache.base = p; } return this.cache.base; }
    lights() { if (!this.cache.light) { const { amb, L } = this.scene.light(this.s), d = 1 - this.mood.dark * .35, w = this.mood.warm * .16; const a = [amb[0] * d + w + .07, amb[1] * d + w * .25 + .06, amb[2] * d - w + .05]; this.cache.light = lightmaps(320, 180, a.map(v => Math.max(0, v)), L); } return this.cache.light; }
    update(dt) { if (this.freeze) return; this.t += dt; for (const a of this.actors) a.update(dt, this.t); }
    render() {
      const p = this.out, S = this.scene, s = this.s, L = this.layers, t = this.t; p.c.globalCompositeOperation = 'source-over';
      if (L.base) p.img(this.base(), 0, 0); else p.r(0, 0, 320, 180, '#4F9484');
      if (L.props) S.anim(p, s, t);
      const list = []; if (L.props) for (const q of S.props(s)) list.push({ y: q.y, d: () => q.draw(p, t, this) }); if (L.cast) for (const a of this.actors) list.push({ y: a.z || a.y, d: () => { if (a.bed) { a.draw(p); if (s.mask) G.CAST.mask(p, Math.round(a.x), Math.round(a.y)); return; } if (a.nga) { p.c.fillStyle = 'rgba(42,32,64,.34)'; p.c.fillRect(Math.round(a.x) - 17, Math.round(a.y) - 1, 34, 3); G.NAM(p, a.id, a.expr, a.x, a.y - 9, a.nga); return; } G.DUOI && G.DUOI(p, a, this); p.c.fillStyle = 'rgba(42,32,64,.34)'; for (const [w, y] of [[14, 0], [18, 1], [14, 2]]) p.c.fillRect(Math.round(a.x) - w / 2, Math.round(a.y) - 1 + y, w, 1); a.draw(p); (a.mang || a.nam) && G.TREN(p, a, this); } });
      list.sort((a, b) => a.y - b.y).forEach(o => o.d());
      if (L.light) { const m = this.lights(); p.c.globalCompositeOperation = 'multiply'; p.c.drawImage(m.mul, 0, 0); if (L.emit) { p.c.globalCompositeOperation = 'lighter'; p.c.globalAlpha = .8 + Math.sin(t / 700) * .06; p.c.drawImage(m.add, 0, 0); p.c.globalAlpha = 1; } p.c.globalCompositeOperation = 'source-over'; }
      /* vật phát sáng vẽ sau ánh sáng, rồi trả lại nhân vật đứng phía trước */
      if (L.emit) S.emit(p, s, t);
      if (L.cast) for (const a of this.actors) a.top(p);
      return p.cv;
    }
  }
  G.Stage = Stage;
})(window);
