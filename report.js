/* ============ المخرجات: مخطط معماري (SVG للشاشة، PDF، DXF بطبقات) وتقرير PDF ============
   المخطط بيتبني مرة واحدة كـ "قائمة رسم" (items) بإحداثيات الموديل بالمتر،
   وبعدين بيتحول لـ SVG أو Canvas (للـ PDF) أو DXF. لوحة العنوان بالمللي على ورقة A3. */
(function(){
const AR = /[؀-ۿ]/;
const SCALES = [50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000];
const A3 = {w:420, h:297}, FR = 10, TB = 86;            // ورقة A3 عرضي، إطار 10 مم، لوحة العنوان 86 مم
const COL = {ink:'#13242e', wall:'#1d2b33', thin:'#55656d', dim:'#a8551b', grid:'#8fa0a8', teal:'#1b8f96', navy:'#0b2830', gold:'#e5c158', street:'#e4e6e8'};
const WT = {ext:0.25, int:0.15, part:0.10};               // سُمك الحيطان بالمتر
const SELL = ['u1','u2','u3','room','suite','office','shop','villa','annex','lobby','rest','recep'];
const SUB_EN = [['حمام','BATH'],['مطبخ','KITCHEN'],['معيشة','LIVING'],['مدخل','ENTRY'],['جلسة','SUITE'],['نوم','BED'],['سفرة','DINING'],['صالة','HALL'],['ممر','CORR'],['مخزن','STORE'],['غسيل','LAUNDRY']];
const f1 = v => (Math.round(v * 100) / 100).toString();
const n0 = v => Math.round(v).toLocaleString('en-US');

/* ---------- قائمة الرسم ---------- */
function Items(){ this.a = []; }
Items.prototype.add = function(o){ this.a.push(o); return o; };
const L = (it, x1, y1, x2, y2, o = {}) => it.add(Object.assign({k:'line', x1, y1, x2, y2, sw:0.18, st:COL.ink, layer:'A-ANNO'}, o));
const Rc = (it, x, y, w, h, o = {}) => it.add(Object.assign({k:'rect', x, y, w, h, layer:'A-ANNO'}, o));
const Tx = (it, x, y, t, size, o = {}) => it.add(Object.assign({k:'text', x, y, t:String(t), size, al:'c', fill:COL.ink, layer:'A-ANNO-TEXT'}, o));

/* ---------- هندسة ---------- */
const inR = (p, R, e = 1e-3) => p[0] > R[0] + e && p[0] < R[0] + R[2] - e && p[1] > R[1] + e && p[1] < R[1] + R[3] - e;
// كل ضلع: h = أفقي (z ثابت)، c = الإحداثي الثابت، s0..s1 = المدى، out = اتجاه الخارج (+1/-1)
function edgesOf([x, z, w, d]){ return [{h:true, c:z, s0:x, s1:x + w, out:-1}, {h:true, c:z + d, s0:x, s1:x + w, out:1}, {h:false, c:x, s0:z, s1:z + d, out:-1}, {h:false, c:x + w, s0:z, s1:z + d, out:1}]; }
const pt = (e, s, off) => e.h ? [s, e.c + off] : [e.c + off, s];
// المقاطع الخارجية من الضلع: نقط بتتفحص كل 0.25 م برّه الضلع
function extRuns(e, rects){
  const runs = []; let cur = null, step = 0.25, n = Math.max(1, Math.round((e.s1 - e.s0) / step));
  for (let i = 0; i < n; i++) {
    const s = e.s0 + (i + 0.5) * (e.s1 - e.s0) / n, p = pt(e, s, e.out * 0.06);
    const ext = !rects.some(R => inR(p, R, -1e-3));
    const a = e.s0 + i * (e.s1 - e.s0) / n, b = a + (e.s1 - e.s0) / n;
    if (ext) { if (cur && Math.abs(cur[1] - a) < 1e-6) cur[1] = b; else runs.push(cur = [a, b]); } else cur = null;
  }
  return runs;
}
function overlap(e, f){ if (e.h !== f.h || Math.abs(e.c - f.c) > 0.02 || e.out === f.out) return null; const a = Math.max(e.s0, f.s0), b = Math.min(e.s1, f.s1); return b - a > 0.05 ? [a, b] : null; }
function union(iv){ iv.sort((p, q) => p[0] - q[0]); const o = []; for (const v of iv) { const l = o[o.length - 1]; if (l && v[0] <= l[1] + 1e-3) l[1] = Math.max(l[1], v[1]); else o.push([v[0], v[1]]); } return o; }
function minus(iv, cut){ let out = iv; for (const [c0, c1] of cut) { const nx = []; for (const [a, b] of out) { if (c1 <= a || c0 >= b) { nx.push([a, b]); continue; } if (c0 > a) nx.push([a, c0]); if (c1 < b) nx.push([c1, b]); } out = nx; } return out.filter(([a, b]) => b - a > 0.02); }

/* طوبولوجيا الدور: الحيطان (خارجي/داخلي/قواطع) والأبواب والشبابيك. بيستخدمها المخطط 2D والموديل الـ 3D (BIM) */
function topo(spaces){
  const top = spaces.map(p => p.rect);
  const walls = new Map(), opens = [], doors = [], wins = [], EXT = new Map();
  const addW = (h, c, mode, a, b) => { const key = `${h ? 'H' : 'V'}|${c.toFixed(2)}|${mode}`; if (!walls.has(key)) walls.set(key, {h, c, mode, iv:[]}); walls.get(key).iv.push([a, b]); };
  for (const p of spaces) for (const e of edgesOf(p.rect)) {
    const ext = extRuns(e, top);
    for (const [a, b] of ext) addW(e.h, e.c, e.out > 0 ? 'e+' : 'e-', a, b);
    for (const [a, b] of minus([[e.s0, e.s1]], ext)) addW(e.h, e.c, 'int', a, b);
    EXT.set(p, (EXT.get(p) || []).concat(ext.map(r => ({e, r}))));
  }
  for (const p of spaces) for (const q of p.sub) for (const e of edgesOf(q.rect)) {
    const onParent = edgesOf(p.rect).some(f => f.h === e.h && Math.abs(f.c - e.c) < 0.02);
    if (!onParent) addW(e.h, e.c, 'part', e.s0, e.s1);
  }
  const door = (e, s, w, into, o = {}) => { opens.push({h:e.h, c:e.c, a:s, b:s + w}); doors.push(Object.assign({e, s, w, into}, o)); };
  const near = (rng, w) => { const len = rng[1] - rng[0]; if (len < w + 0.2) return null; return len > w + 1.2 ? rng[0] + 0.5 : rng[0] + (len - w) / 2; };
  // باب الوحدة على الممر أو الـ core أو اللوبي
  const HALL = ['corr', 'core', 'lobby', 'recep'];
  for (const p of spaces) {
    if (!SELL.includes(p.type) || p.type === 'lobby' || p.type === 'recep') continue;
    let best = null;
    for (const e of edgesOf(p.rect)) for (const q of spaces) if (HALL.includes(q.type)) for (const f of edgesOf(q.rect)) {
      const ov = overlap(e, f); if (ov && (!best || ov[1] - ov[0] > best.ov[1] - best.ov[0])) best = {e, ov};
    }
    const street = (EXT.get(p) || []).filter(x => x.e.h && x.e.out < 0).sort((u, v) => (v.r[1] - v.r[0]) - (u.r[1] - u.r[0]))[0];
    if ((p.type === 'shop' || p.type === 'villa' || p.type === 'rest' || !best) && street) {
      const w = p.type === 'shop' ? 1.8 : 1.2, s = (street.r[0] + street.r[1] - w) / 2;
      if (street.r[1] - street.r[0] > w + 0.4) door(street.e, s, w, 1, {main:true});
    } else if (best) { const w = p.type === 'office' ? 1.0 : 1.0, s = near(best.ov, w); if (s != null) door(best.e, s, w, -best.e.out); }
  }
  // لوبي واستقبال: مدخل على الشارع
  for (const p of spaces) if (p.type === 'lobby' || p.type === 'recep') {
    const st = (EXT.get(p) || []).filter(x => x.e.h && x.e.out < 0)[0]; if (st && st.r[1] - st.r[0] > 2) door(st.e, (st.r[0] + st.r[1] - 1.6) / 2, 1.6, 1, {main:true});
  }
  // أبواب الغرف جوه الوحدة: من المعيشة أو المدخل
  const rank = l => /معيشة|LIVING/i.test(l) ? 3 : /مدخل|ENTRY/i.test(l) ? 2 : /مطبخ|KITCHEN/i.test(l) ? 1 : 0;
  for (const p of spaces) for (const q of p.sub) {
    if (rank(q.label) >= 1) continue;
    let best = null;
    for (const r of p.sub) if (r !== q && rank(r.label) > 0) for (const e of edgesOf(q.rect)) for (const f of edgesOf(r.rect)) {
      const ov = overlap(e, f); if (ov && ov[1] - ov[0] >= 0.9 && (!best || rank(r.label) > best.rk)) best = {e, ov, rk:rank(r.label)};
    }
    if (best) { const w = /حمام|BATH/i.test(q.label) ? 0.7 : 0.8, s = near(best.ov, w); if (s != null) door(best.e, s, w, -best.e.out); }
  }
  // الشبابيك على الواجهات
  const winOn = (e, r, w, every) => { const len = r[1] - r[0]; if (len < w + 0.6) return; const n = every ? Math.max(1, Math.floor(len / every)) : 1; for (let i = 0; i < n; i++) { const cs = r[0] + (i + 0.5) * len / n; const a = cs - w / 2, b = cs + w / 2; if (opens.some(o => o.h === e.h && Math.abs(o.c - e.c) < 0.02 && o.a < b + 0.3 && o.b > a - 0.3)) continue; opens.push({h:e.h, c:e.c, a, b}); wins.push({e, a, b, p: curP}); } };
  let curP = null;
  for (const p of spaces) {
    if (!SELL.includes(p.type)) continue;
    curP = p;
    for (const {e, r} of (EXT.get(p) || [])) {
      if (p.sub.length) for (const q of p.sub) for (const f of edgesOf(q.rect)) { if (f.h !== e.h || Math.abs(f.c - e.c) > 0.02) continue; const a = Math.max(f.s0, r[0]), b = Math.min(f.s1, r[1]); if (b - a < 1.2 || /مدخل|ENTRY/i.test(q.label)) continue; winOn(e, [a, b], /حمام|مطبخ|BATH|KITCHEN/i.test(q.label) ? 0.7 : 1.5); }
      else if (p.type === 'shop' && e.h && e.out < 0) winOn(e, r, Math.max(0.8, r[1] - r[0] - 3.2));
      else winOn(e, r, 1.5, 3.6);
    }
  }
  return {walls, opens, doors, wins, EXT};
}

/* ---------- المخطط المعماري لدور واحد (موديل بالمتر) ---------- */
function drawing(spaces, I, opt){
  const k = opt.k, it = new Items(), W = +I.W, D = +I.D, rooms = opt.rooms !== false;
  const top = spaces.map(p => p.rect);
  const fill = p => (Plan.FILL[p.type] || '#eee');
  // الشارع والأرض والارتدادات
  const stW = Math.min(+I.street || 10, 8), PG = I.poly && I.poly.length >= 3 ? I.poly : null;
  const px0 = PG ? Math.min(0, ...PG.map(p => p[0])) : 0, px1 = PG ? Math.max(W, ...PG.map(p => p[0])) : W, pz1 = PG ? Math.max(D, ...PG.map(p => p[1])) : D;
  Rc(it, px0 - 4, -stW, px1 - px0 + 8, stW, {fill:COL.street, layer:'STREET'});
  L(it, px0 - 4, -stW / 2, px1 + 4, -stW / 2, {sw:0.18, st:'#fff', dash:[6, 3], layer:'STREET'});
  Tx(it, W / 2, -stW / 2 - 1.2 * k, T`شارع ${I.street} م`, 2.6 * k, {fill:'#5b6b73', en:`STREET ${I.street} m`, layer:'STREET'});
  if (PG) {
    // حدود الأرض الحقيقية وطول كل ضلع
    PG.forEach((p, i) => {
      const q = PG[(i + 1) % PG.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]); if (len < 0.05) return;
      L(it, p[0], p[1], q[0], q[1], {st:COL.ink, sw:0.35, dash:[8, 2, 1.5, 2], layer:'PLOT'});
      const nx = (q[1] - p[1]) / len, nz = -(q[0] - p[0]) / len, sg = i === 0 ? -1 : 1, off = (i === 0 ? 1.2 : 1.6) * k;
      let ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang <= -90) ang += 180;
      Tx(it, (p[0] + q[0]) / 2 + sg * nx * off, (p[1] + q[1]) / 2 + sg * nz * off + 0.7 * k, f1(len) + T(" م"), 2 * k, {fill:COL.ink, rot: Math.abs(ang) < 0.5 ? 0 : ang, en: f1(len) + ' m', layer:'PLOT', w:700});
    });
  } else Rc(it, 0, 0, W, D, {st:COL.ink, sw:0.35, dash:[8, 2, 1.5, 2], layer:'PLOT'});
  Rc(it, I.x0, I.z0, I.bw, I.bd, {st:COL.teal, sw:0.18, dash:[3, 2], layer:'SETBACK'});
  // أرضيات الفراغات
  for (const p of spaces) { const [x, z, w, d] = p.rect; Rc(it, x, z, w, d, {fill: p.type === 'core' ? '#e9edef' : fill(p), layer:'A-AREA'}); }
  // الحيطان: خطوط مجمّعة لكل محور وسُمك، وبعدين بنطرح منها فتحات الأبواب والشبابيك
  const {walls, opens, doors, wins, EXT} = topo(spaces);
  // رسم الحيطان بعد طرح الفتحات
  for (const wl of walls.values()) {
    const t = wl.mode === 'part' ? WT.part : wl.mode === 'int' ? WT.int : WT.ext;
    const cut = opens.filter(o => o.h === wl.h && Math.abs(o.c - wl.c) < 0.02).map(o => [o.a, o.b]);
    for (const [a, b] of minus(union(wl.iv), cut)) {
      const o0 = wl.mode === 'e+' ? -t : wl.mode === 'e-' ? 0 : -t / 2;
      wl.h ? Rc(it, a, wl.c + o0, b - a, t, {fill:COL.wall, layer:'A-WALL', st:COL.wall, sw:0.05}) : Rc(it, wl.c + o0, a, t, b - a, {fill:COL.wall, layer:'A-WALL', st:COL.wall, sw:0.05});
    }
  }
  // الأبواب: ضلفة + قوس
  for (const d of doors) {
    const {e, s, w} = d, into = d.into, H = pt(e, s, 0), u = e.h ? [1, 0] : [0, 1], n = e.h ? [0, into] : [into, 0];
    L(it, H[0], H[1], H[0] + n[0] * w, H[1] + n[1] * w, {sw:0.25, st:COL.ink, layer:'A-DOOR'});
    it.add({k:'arc', cx:H[0], cy:H[1], r:w, u, n, sw:0.13, st:COL.thin, layer:'A-DOOR'});
    if (d.main) { const m = pt(e, s + w / 2, 0); it.add({k:'tri', x:m[0] - n[0] * 1.1, y:m[1] - n[1] * 1.1, n, s:0.8, fill:COL.teal, layer:'A-ANNO'}); }
  }
  // الشبابيك: خطين متوازيين في سُمك الحيطة
  for (const {e, a, b} of wins) {
    const t = WT.ext, o0 = e.out > 0 ? -t : 0;
    e.h ? Rc(it, a, e.c + o0, b - a, t, {fill:'#fff', layer:'A-GLAZ-GAP'}) : Rc(it, e.c + o0, a, t, b - a, {fill:'#fff', layer:'A-GLAZ-GAP'});
    for (const f of [0.2, 0.5, 0.8]) { const c = e.c + o0 + f * t; e.h ? L(it, a, c, b, c, {sw:0.13, st:COL.teal, layer:'A-GLAZ'}) : L(it, c, a, c, b, {sw:0.13, st:COL.teal, layer:'A-GLAZ'}); }
    const c0 = e.c + o0, c1 = c0 + t;
    for (const s of [a, b]) e.h ? L(it, s, c0, s, c1, {sw:0.13, st:COL.teal, layer:'A-GLAZ'}) : L(it, c0, s, c1, s, {sw:0.13, st:COL.teal, layer:'A-GLAZ'});
  }
  // الـ core: سلم بدرجات وأسانسير بعلامة X
  for (const p of spaces) if (p.type === 'core') {
    const [x, z, w, d] = p.rect, hor = w >= d, sl = (hor ? w : d) * 0.6;
    const [sx, sz, sw, sd] = hor ? [x, z, sl, d] : [x, z, w, sl];
    Rc(it, sx, sz, sw, sd, {st:COL.thin, sw:0.13, layer:'A-FLOR-STRS'});
    if (hor) { const mid = sz + sd / 2; L(it, sx, mid, sx + sw, mid, {sw:0.13, st:COL.thin, layer:'A-FLOR-STRS'}); for (let t = sx + 0.28; t < sx + sw - 0.1; t += 0.28) L(it, t, sz, t, sz + sd, {sw:0.08, st:COL.thin, layer:'A-FLOR-STRS'}); }
    else { const mid = sx + sw / 2; L(it, mid, sz, mid, sz + sd, {sw:0.13, st:COL.thin, layer:'A-FLOR-STRS'}); for (let t = sz + 0.28; t < sz + sd - 0.1; t += 0.28) L(it, sx, t, sx + sw, t, {sw:0.08, st:COL.thin, layer:'A-FLOR-STRS'}); }
    const lx = hor ? x + sl + 0.2 : x + 0.2, lz = hor ? z + 0.2 : z + sl + 0.2, lw = hor ? w - sl - 0.4 : w - 0.4, ld = hor ? d - 0.4 : d - sl - 0.4;
    if (lw > 1 && ld > 1) { const q = Math.min(lw, ld, 2.4); Rc(it, lx, lz, q, q, {st:COL.ink, sw:0.18, layer:'A-FLOR-EVTR'}); L(it, lx, lz, lx + q, lz + q, {sw:0.1, st:COL.thin, layer:'A-FLOR-EVTR'}); L(it, lx + q, lz, lx, lz + q, {sw:0.1, st:COL.thin, layer:'A-FLOR-EVTR'}); }
  }
  // أسماء الفراغات ومساحاتها
  for (const p of spaces) {
    const [x, z, w, d] = p.rect;
    if (p.type === 'corr') { if (w * d > 6) Tx(it, x + w / 2, z + d / 2 + 0.6 * k, p.label, 1.6 * k, {fill:'#8a979d', en:'CORRIDOR'}); continue; }
    const host = rooms ? p.sub.filter(q => /معيشة|جلسة|LIVING|SUITE/i.test(q.label)).concat(p.sub.filter(q => /نوم|BED/i.test(q.label)))[0] : null;
    if (rooms) for (const q of p.sub) { if (q === host) continue; const [a, b, c, e] = q.rect, h = 1.7 * k; if (c > q.label.length * h * 0.55 + 0.2 && e > h * 3) { Tx(it, a + c / 2, b + e / 2, q.label, h, {fill:'#46565e', en: enSub(q.label)}); Tx(it, a + c / 2, b + e / 2 + h * 1.25, f1(c * e) + T(" م²"), h * 0.85, {fill:'#7a888e', en: f1(c * e) + ' m2'}); } }
    const h = 2.3 * k, lab = p.label, [hx, hz, hw, hd] = host ? host.rect : p.rect, yy = hz + hd / 2 - h * 0.2;
    if (hw > lab.length * h * 0.5 + 0.3 && hd > h * 2.6) { Tx(it, hx + hw / 2, yy, lab, h, {w:700, en:p.en}); Tx(it, hx + hw / 2, yy + h * 1.2, n0(p.area) + T(" م²") + (host ? T` (${host.label} ${f1(hw * hd)})` : ''), h * 0.72, {fill:'#5b6b73', en:n0(p.area) + ' m2'}); }
  }
  // المحاور الإنشائية
  const xs = spaces.map(p => p.rect), bx0 = Math.min(...xs.map(r => r[0])), bz0 = Math.min(...xs.map(r => r[1])), bx1 = Math.max(...xs.map(r => r[0] + r[2])), bz1 = Math.max(...xs.map(r => r[1] + r[3]));
  const gx = Math.max(1, Math.round((bx1 - bx0) / 7)), gz = Math.max(1, Math.round((bz1 - bz0) / 7)), br = 2.6 * k;
  for (let i = 0; i <= gx; i++) { const x = bx0 + i * (bx1 - bx0) / gx, y1 = Math.max(D, pz1, bz1) + 6 * k; L(it, x, bz0 - 1, x, y1, {sw:0.1, st:COL.grid, dash:[6, 2, 1, 2], layer:'A-GRID'}); it.add({k:'circle', cx:x, cy:y1 + br, r:br, st:COL.grid, sw:0.18, fill:'#fff', layer:'A-GRID'}); Tx(it, x, y1 + br + br * 0.38, String(i + 1), br * 1.0, {fill:COL.ink, layer:'A-GRID'}); }
  const AB = 'ABCDEFGHJKLMNP', ABa = window.LANG === 'en' ? AB : 'أبجدهوزحطيكلمن';
  for (let j = 0; j <= gz; j++) { const z = bz0 + j * (bz1 - bz0) / gz, x1 = Math.min(0, px0, bx0) - 3.5 * k - br; L(it, x1, z, bx1 + 1, z, {sw:0.1, st:COL.grid, dash:[6, 2, 1, 2], layer:'A-GRID'}); it.add({k:'circle', cx:x1 - br, cy:z, r:br, st:COL.grid, sw:0.18, fill:'#fff', layer:'A-GRID'}); Tx(it, x1 - br, z + br * 0.38, ABa[j] || String(j), br * 1.0, {fill:COL.ink, layer:'A-GRID', en: AB[j] || String(j)}); }
  // الأبعاد: كلّي للأرض، والارتدادات، وسلسلة على الواجهة
  const dim = (h, c, a, b, txt, side = 1) => {
    if (b - a < 0.3) return;
    const st = {sw:0.13, st:COL.dim, layer:'A-ANNO-DIMS'}, tk = 0.9 * k;
    if (h) { L(it, a, c, b, c, st); for (const s of [a, b]) { L(it, s - tk, c + tk, s + tk, c - tk, Object.assign({}, st, {sw:0.25})); L(it, s, c - 1.6 * k * side, s, c + 0.8 * k * side, st); } Tx(it, (a + b) / 2, c - 0.9 * k, txt, 1.9 * k, {fill:COL.dim, layer:'A-ANNO-DIMS'}); }
    else { L(it, c, a, c, b, st); for (const s of [a, b]) { L(it, c - tk, s + tk, c + tk, s - tk, Object.assign({}, st, {sw:0.25})); L(it, c - 1.6 * k * side, s, c + 0.8 * k * side, s, st); } Tx(it, c - 0.9 * k, (a + b) / 2, txt, 1.9 * k, {fill:COL.dim, rot:-90, layer:'A-ANNO-DIMS'}); }
  };
  const fr = I.z0, chainZ = Math.max(0.6 * k, bz0 - Math.min(fr * 0.5, 4 * k));
  const front = spaces.filter(p => Math.abs(p.rect[1] - bz0) < 0.05).map(p => [p.rect[0], p.rect[0] + p.rect[2]]);
  const cuts = [...new Set(front.flat().map(v => +v.toFixed(2)))].sort((a, b) => a - b);
  for (let i = 0; i + 1 < cuts.length; i++) dim(true, chainZ, cuts[i], cuts[i + 1], f1(cuts[i + 1] - cuts[i]));
  if (PG) {
    // أرض غير منتظمة: أبعاد المبنى نفسه، والارتداد الأمامي من خط الشارع (أطوال الأضلاع مكتوبة على الحدود)
    dim(true, bz1 + 3 * k, bx0, bx1, f1(bx1 - bx0) + T(" م"), -1);
    dim(false, bx1 + 3 * k, bz0, bz1, f1(bz1 - bz0) + T(" م"), -1);
    dim(false, bx1 + 3 * k, 0, I.z0, f1(I.z0), -1);
  } else {
    dim(true, D + 3.5 * k, 0, W, f1(W) + T(" م"), -1);
    dim(false, W + 3.5 * k, 0, D, f1(D) + T(" م"), -1);
    dim(false, W + 1.4 * k, 0, I.z0, f1(I.z0), -1);
    dim(true, D + 1.4 * k, 0, bx0, f1(bx0), -1);
    dim(true, D + 1.4 * k, bx1, W, f1(W - bx1), -1);
    dim(false, W + 1.4 * k, bz1, D, f1(D - bz1), -1);
  }
  const ext = {x0: Math.min(0, px0, bx0) - 3.5 * k - 3 * br - 1, z0: -stW - 4 * k, x1: Math.max(W + 5.5 * k, px1 + 4 * k), z1: Math.max(D, pz1, bz1) + 6 * k + 2 * br + 1};
  return {items: it.a, ext};
}
function enSub(l){ for (const [a, e] of SUB_EN) if (l.includes(a)) return e + (l.match(/\d/) || [''])[0]; return /^[\x00-\x7f]*$/.test(l) ? l : ''; }

/* ---------- اللوحة: مقياس + لوحة عنوان ---------- */
function sheet(spaces, I, meta){
  const aw = A3.w - 2 * FR - TB - 12, ah = A3.h - 2 * FR - 12;
  let sc = SCALES[SCALES.length - 1], dr = null;
  for (const s of SCALES) { const d = drawing(spaces, I, {k: s / 1000, rooms: meta.rooms}); const ew = (d.ext.x1 - d.ext.x0) * 1000 / s, eh = (d.ext.z1 - d.ext.z0) * 1000 / s; if (ew <= aw && eh <= ah) { sc = s; dr = d; break; } }
  if (!dr) dr = drawing(spaces, I, {k: sc / 1000, rooms: meta.rooms});
  const k = sc / 1000, ew = (dr.ext.x1 - dr.ext.x0) / k, eh = (dr.ext.z1 - dr.ext.z0) / k;
  const tf = {k, ox: FR + 6 + (aw - ew) / 2 - dr.ext.x0 / k, oy: FR + 6 + (ah - eh) / 2 - dr.ext.z0 / k};
  return {model: dr.items, tf, paper: titleBlock(Object.assign({scale: sc}, meta)), scale: sc};
}
function titleBlock(m){
  const it = new Items(), x0 = A3.w - FR - TB, x1 = A3.w - FR, y0 = FR, y1 = A3.h - FR, cx = (x0 + x1) / 2, rtl = m.rtl;
  Rc(it, FR, FR, A3.w - 2 * FR, A3.h - 2 * FR, {st:COL.ink, sw:0.5});
  Rc(it, FR + 1.5, FR + 1.5, A3.w - 2 * FR - 3, A3.h - 2 * FR - 3, {st:COL.ink, sw:0.15});
  L(it, x0, y0, x0, y1, {sw:0.5});
  Rc(it, x0, y0, TB, 34, {fill:COL.navy});
  it.add({k:'img', src:'logo', x:x0 + 6, y:y0 + 5, w:TB - 12, h:18});
  Tx(it, cx, y0 + 29.5, T("دراسة الأرض — مخطط مبدئي"), 3.2, {fill:COL.gold, w:700});
  let y = y0 + 34;
  const fitS = (t, sz, mw) => Math.min(sz, mw / Math.max(1, String(t).length * 0.52));
  const row = (lab, val, h = 11, big) => { L(it, x0, y + h, x1, y + h, {sw:0.15}); Tx(it, rtl ? x1 - 3 : x0 + 3, y + 4, lab, 2.1, {al: rtl ? 'r' : 'l', fill:'#6b7a80'}); Tx(it, rtl ? x1 - 3 : x0 + 3, y + 8.6, val, fitS(val, big ? 3.6 : 2.9, TB - 6), {al: rtl ? 'r' : 'l', w:700}); y += h; };
  row(T("المشروع"), m.project); row(T("الموقع"), m.site); row(T("الاستخدام والاشتراطات"), m.use);
  row(T("اللوحة"), m.title, 13, true); row(T("مساحة الدور (GFA)"), m.area);
  const half = (l1, v1, l2, v2) => { L(it, x0, y + 11, x1, y + 11, {sw:0.15}); L(it, cx, y, cx, y + 11, {sw:0.15}); const A = rtl ? [x1 - 3, cx - 3] : [x0 + 3, cx + 3], al = rtl ? 'r' : 'l'; Tx(it, A[0], y + 4, l1, 2.1, {al, fill:'#6b7a80'}); Tx(it, A[0], y + 8.6, v1, 2.9, {al, w:700}); Tx(it, A[1], y + 4, l2, 2.1, {al, fill:'#6b7a80'}); Tx(it, A[1], y + 8.6, v2, 2.9, {al, w:700}); y += 11; };
  half(T("المقياس"), `1:${m.scale}` + T(" على ورق A3"), T("رقم اللوحة"), m.no);
  half(T("التاريخ"), m.date, T("الإصدار"), m.ver || '01');
  // مفتاح الألوان
  Tx(it, rtl ? x1 - 3 : x0 + 3, y + 5, T("مفتاح الألوان"), 2.3, {al: rtl ? 'r' : 'l', w:700}); y += 7;
  for (const [t, lab] of m.legend.slice(0, 8)) { const sx = rtl ? x1 - 8 : x0 + 3; Rc(it, sx, y, 5, 3.4, {fill: Plan.FILL[t] || '#eee', st:COL.ink, sw:0.12}); Tx(it, rtl ? x1 - 10 : x0 + 10, y + 2.7, lab, 2.2, {al: rtl ? 'r' : 'l'}); y += 5; }
  // سهم الشمال ومقياس الرسم
  const ny = y1 - 46, nx = x0 + 16;
  it.add({k:'circle', cx:nx, cy:ny, r:7, st:COL.ink, sw:0.25, fill:'#fff'});
  const na = (m.north == null ? 0 : m.north) * Math.PI / 180, rt = ([x, y]) => [nx + x * Math.cos(na) - y * Math.sin(na), ny + x * Math.sin(na) + y * Math.cos(na)];
  it.add({k:'poly', pts:[[0, -9], [3, 4], [0, 1.8], [-3, 4]].map(rt), fill:COL.ink});
  const nl = rt([0, -11.2]); Tx(it, nl[0], nl[1] + 0.9, T("ش"), 2.6, {w:700});
  Tx(it, nx, ny + 12.5, m.north == null ? T("الشمال تقريبي") : T("الشمال من بيانات الأرض"), 1.8, {fill:'#6b7a80'});
  const mlen = [50, 25, 20, 10, 5, 2].find(v => v * 1000 / m.scale <= TB - 40) || 1, sbw = mlen * 1000 / m.scale, sx0 = x0 + 34;
  const seg = sbw / 5;
  for (let i = 0; i < 5; i++) Rc(it, sx0 + i * seg, ny - 1, seg, 2, {fill: i % 2 ? '#fff' : COL.ink, st:COL.ink, sw:0.12});
  Tx(it, sx0, ny - 2.5, '0', 2, {al:'l'}); Tx(it, sx0 + sbw, ny - 2.5, f1(mlen) + T(" م"), 2, {al:'r'});
  Tx(it, sx0 + sbw / 2, ny + 6, `1:${m.scale}`, 2.4, {w:700});
  // ملاحظات
  L(it, x0, y1 - 30, x1, y1 - 30, {sw:0.15});
  const notes = [T("مخطط مبدئي للدراسة، مش للتنفيذ."), T("الأبعاد بالمتر. الحيطان والأبواب تقريبية."), T("الاشتراطات تتراجع مع كروكي القطعة.")];
  notes.forEach((n, i) => Tx(it, rtl ? x1 - 3 : x0 + 3, y1 - 24 + i * 4.2, n, 2, {al: rtl ? 'r' : 'l', fill:'#55656d'}));
  Tx(it, cx, y1 - 5, T("ياقوت الرواد للتطوير"), 2.4, {w:700, fill:COL.navy});
  return it.a;
}

/* ---------- التحويل لـ SVG ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function anchorOf(o){ const rtl = AR.test(o.t); return o.al === 'c' ? 'middle' : (o.al === 'r') !== rtl ? 'end' : 'start'; }
function svgItem(o, P, kk, logo){
  const sw = o.sw != null ? ` stroke-width="${(o.sw).toFixed(3)}"` : '', st = o.st ? ` stroke="${o.st}"` : '', fl = ` fill="${o.fill || 'none'}"`, da = o.dash ? ` stroke-dasharray="${o.dash.join(' ')}"` : '';
  if (o.k === 'rect') { const [x, y] = P(o.x, o.y); return `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${(o.w / kk).toFixed(2)}" height="${(o.h / kk).toFixed(2)}"${fl}${st}${sw}${da}/>`; }
  if (o.k === 'line') { const [a, b] = P(o.x1, o.y1), [c, d] = P(o.x2, o.y2); return `<line x1="${a.toFixed(2)}" y1="${b.toFixed(2)}" x2="${c.toFixed(2)}" y2="${d.toFixed(2)}"${st}${sw}${da} stroke-linecap="square"/>`; }
  if (o.k === 'circle') { const [x, y] = P(o.cx, o.cy); return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(o.r / kk).toFixed(2)}"${fl}${st}${sw}/>`; }
  if (o.k === 'poly') return `<polygon points="${o.pts.map(p => P(...p).map(v => v.toFixed(2)).join(',')).join(' ')}"${fl}${st}${sw}/>`;
  if (o.k === 'tri') { const s = o.s, [x, y] = [o.x, o.y], n = o.n, u = [n[1], -n[0]]; const pts = [[x + n[0] * s, y + n[1] * s], [x - n[0] * s * 0.4 + u[0] * s * 0.6, y - n[1] * s * 0.4 + u[1] * s * 0.6], [x - n[0] * s * 0.4 - u[0] * s * 0.6, y - n[1] * s * 0.4 - u[1] * s * 0.6]]; return `<polygon points="${pts.map(p => P(...p).map(v => v.toFixed(2)).join(',')).join(' ')}"${fl}/>`; }
  if (o.k === 'arc') { const [hx, hy] = [o.cx, o.cy], A = P(hx + o.u[0] * o.r, hy + o.u[1] * o.r), B = P(hx + o.n[0] * o.r, hy + o.n[1] * o.r), cr = o.u[0] * o.n[1] - o.u[1] * o.n[0]; return `<path d="M${A[0].toFixed(2)} ${A[1].toFixed(2)} A${(o.r / kk).toFixed(2)} ${(o.r / kk).toFixed(2)} 0 0 ${cr > 0 ? 1 : 0} ${B[0].toFixed(2)} ${B[1].toFixed(2)}" fill="none"${st}${sw}/>`; }
  if (o.k === 'text') { const [x, y] = P(o.x, o.y), fs = o.size / kk, rot = o.rot ? ` transform="rotate(${o.rot} ${x.toFixed(2)} ${y.toFixed(2)})"` : ''; return `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-size="${fs.toFixed(2)}" text-anchor="${anchorOf(o)}" direction="${AR.test(o.t) ? 'rtl' : 'ltr'}" fill="${o.fill}"${o.w ? ` font-weight="${o.w}"` : ''}${rot}>${esc(o.t)}</text>`; }
  if (o.k === 'img' && logo) { const [x, y] = P(o.x, o.y); return `<image href="${logo}" x="${x}" y="${y}" width="${o.w}" height="${o.h}" preserveAspectRatio="xMidYMid meet"/>`; }
  return '';
}
function toSVG(sh, logo){
  const {k, ox, oy} = sh.tf, P = (x, y) => [ox + x / k, oy + y / k], Pp = (x, y) => [x, y];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${A3.w} ${A3.h}" font-family="IBM Plex Sans Arabic, Arial, sans-serif" class="plan sheet"><rect width="${A3.w}" height="${A3.h}" fill="#fff"/>`;
  for (const o of sh.model) s += svgItem(Object.assign({}, o, {sw: o.sw}), P, k, logo);
  for (const o of sh.paper) s += svgItem(o, Pp, 1, logo);
  return s + '</svg>';
}

/* ---------- الرسم على Canvas (للـ PDF) ---------- */
function canvasItem(g, o, P, kk, logo){
  g.setLineDash(o.dash ? o.dash : []); g.lineWidth = o.sw || 0.1; g.strokeStyle = o.st || COL.ink; g.fillStyle = o.fill || COL.ink;
  const stroke = () => { if (o.st) g.stroke(); }, fill = () => { if (o.fill) g.fill(); };
  if (o.k === 'rect') { const [x, y] = P(o.x, o.y); g.beginPath(); g.rect(x, y, o.w / kk, o.h / kk); fill(); stroke(); }
  else if (o.k === 'line') { const [a, b] = P(o.x1, o.y1), [c, d] = P(o.x2, o.y2); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.strokeStyle = o.st; g.stroke(); }
  else if (o.k === 'circle') { const [x, y] = P(o.cx, o.cy); g.beginPath(); g.arc(x, y, o.r / kk, 0, Math.PI * 2); fill(); stroke(); }
  else if (o.k === 'poly' || o.k === 'tri') {
    let pts = o.pts;
    if (o.k === 'tri') { const s = o.s, n = o.n, u = [n[1], -n[0]]; pts = [[o.x + n[0] * s, o.y + n[1] * s], [o.x - n[0] * s * 0.4 + u[0] * s * 0.6, o.y - n[1] * s * 0.4 + u[1] * s * 0.6], [o.x - n[0] * s * 0.4 - u[0] * s * 0.6, o.y - n[1] * s * 0.4 - u[1] * s * 0.6]]; }
    g.beginPath(); pts.forEach((p, i) => { const [x, y] = P(...p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); fill(); stroke();
  }
  else if (o.k === 'arc') { const [x, y] = P(o.cx, o.cy), a0 = Math.atan2(o.u[1], o.u[0]), a1 = Math.atan2(o.n[1], o.n[0]), cr = o.u[0] * o.n[1] - o.u[1] * o.n[0]; g.beginPath(); g.arc(x, y, o.r / kk, a0, a1, cr < 0); g.strokeStyle = o.st; g.stroke(); }
  else if (o.k === 'text') {
    const [x, y] = P(o.x, o.y), rtl = AR.test(o.t);
    g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot * Math.PI / 180);
    g.font = `${o.w || 400} ${(o.size / kk).toFixed(3)}px "IBM Plex Sans Arabic", Arial, sans-serif`; g.direction = rtl ? 'rtl' : 'ltr';
    g.textAlign = o.al === 'c' ? 'center' : o.al === 'r' ? 'right' : 'left'; g.fillStyle = o.fill || COL.ink; g.textBaseline = 'alphabetic';
    g.fillText(o.t, 0, 0); g.restore();
  }
  else if (o.k === 'img' && logo) { const [x, y] = P(o.x, o.y), r = Math.min(o.w / logo.width, o.h / logo.height); g.drawImage(logo, x + (o.w - logo.width * r) / 2, y + (o.h - logo.height * r) / 2, logo.width * r, logo.height * r); }
}
function sheetCanvas(sh, logo, ppm = 6){
  const c = document.createElement('canvas'); c.width = Math.round(A3.w * ppm); c.height = Math.round(A3.h * ppm);
  const g = c.getContext('2d'); g.scale(ppm, ppm); g.fillStyle = '#fff'; g.fillRect(0, 0, A3.w, A3.h); g.lineCap = 'square';
  const {k, ox, oy} = sh.tf, P = (x, y) => [ox + x / k, oy + y / k];
  // الحيطان والخطوط في الموديل: السُمك بالمللي على الورق
  for (const o of sh.model) canvasItem(g, o, P, k, logo);
  for (const o of sh.paper) canvasItem(g, o, (x, y) => [x, y], 1, logo);
  return c;
}

/* ---------- DXF (R12) بطبقات معمارية ---------- */
const LAYERS = [['PLOT', 7], ['SETBACK', 4], ['STREET', 8], ['A-AREA', 9], ['A-WALL', 7], ['A-DOOR', 2], ['A-GLAZ', 4], ['A-FLOR-STRS', 3], ['A-FLOR-EVTR', 3], ['A-GRID', 8], ['A-ANNO-DIMS', 1], ['A-ANNO-TEXT', 7], ['A-ANNO', 7]];
function dxf(sheets){
  const out = [], add = (...a) => out.push(...a), N = v => (+v).toFixed(4);
  add('0','SECTION','2','HEADER','9','$ACADVER','1','AC1009','0','ENDSEC');
  add('0','SECTION','2','TABLES','0','TABLE','2','LTYPE','70','2','0','LTYPE','2','CONTINUOUS','70','0','3','Solid','72','65','73','0','40','0.0','0','LTYPE','2','DASHED','70','0','3','Dashed','72','65','73','2','40','1.0','49','0.6','49','-0.4','0','ENDTAB');
  add('0','TABLE','2','LAYER','70', String(LAYERS.length));
  for (const [n, c] of LAYERS) add('0','LAYER','2',n,'70','0','62',String(c),'6', /PLOT|SETBACK|GRID/.test(n) ? 'DASHED' : 'CONTINUOUS');
  add('0','ENDTAB','0','ENDSEC','0','SECTION','2','ENTITIES');
  sheets.forEach((sh, si) => {
    const dx = si * (sh.W + 25);
    const line = (lay, x1, y1, x2, y2) => add('0','LINE','8',lay,'10',N(x1 + dx),'20',N(-y1),'30','0','11',N(x2 + dx),'21',N(-y2),'31','0');
    const text = (lay, x, y, h, t, al, rot) => { const hz = al === 'c' ? 1 : al === 'r' ? 2 : 0; add('0','TEXT','8',lay,'10',N(x + dx),'20',N(-y),'30','0','40',N(h),'1',t); if (rot) add('50', String(-rot)); if (hz) add('72',String(hz),'11',N(x + dx),'21',N(-y),'31','0'); };
    text('A-ANNO-TEXT', sh.W / 2, -(Math.min(+sh.street || 10, 12)) - 3, 1.2, sh.name, 'c');
    for (const o of sh.items) {
      const lay = o.layer || 'A-ANNO';
      if (o.k === 'rect' && (o.st || lay === 'A-WALL' || lay === 'A-AREA')) { const {x, y, w, h} = o; line(lay, x, y, x + w, y); line(lay, x + w, y, x + w, y + h); line(lay, x + w, y + h, x, y + h); line(lay, x, y + h, x, y); }
      else if (o.k === 'line') line(lay, o.x1, o.y1, o.x2, o.y2);
      else if (o.k === 'poly' && o.st) o.pts.forEach((p, i) => { const q = o.pts[(i + 1) % o.pts.length]; line(lay, p[0], p[1], q[0], q[1]); });
      else if (o.k === 'circle') add('0','CIRCLE','8',lay,'10',N(o.cx + dx),'20',N(-o.cy),'30','0','40',N(o.r));
      else if (o.k === 'arc') { const u = [o.u[0], -o.u[1]], n = [o.n[0], -o.n[1]], cr = u[0] * n[1] - u[1] * n[0], ang = v => (Math.atan2(v[1], v[0]) * 180 / Math.PI + 360) % 360; const [a0, a1] = cr > 0 ? [ang(u), ang(n)] : [ang(n), ang(u)]; add('0','ARC','8',lay,'10',N(o.cx + dx),'20',N(-o.cy),'30','0','40',N(o.r),'50',N(a0),'51',N(a1)); }
      else if (o.k === 'text') { const t = /^[\x20-\x7e]*$/.test(o.t) ? o.t : (o.en || ''); if (t) text(lay, o.x, o.y, o.size, t, o.al, o.rot); }
    }
  });
  add('0','ENDSEC','0','EOF');
  return out.join('\r\n');
}

/* ---------- أدوات مشتركة ---------- */
let LOGO = null;
function logoImg(){ return LOGO ? Promise.resolve(LOGO) : new Promise(res => { const im = new Image(); im.onload = () => res(LOGO = im); im.onerror = () => res(null); im.src = 'icons/logo.png'; }); }
let LOGO_URL = null;
async function logoURL(){ if (LOGO_URL) return LOGO_URL; const im = await logoImg(); if (!im) return null; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return LOGO_URL = c.toDataURL('image/png'); }
function loadJsPDF(){ return window.jspdf ? Promise.resolve(window.jspdf) : new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'lib/jspdf.umd.min.js'; s.onload = () => res(window.jspdf); s.onerror = rej; document.head.appendChild(s); }); }
// حفظ الملف: في الـ APK بيتحفظ ويتفتح Share، وفي المتصفح download عادي
async function save(name, blob){
  const cap = window.Capacitor, P = cap && cap.Plugins;
  if (cap && cap.isNativePlatform && cap.isNativePlatform() && P && P.Filesystem) {
    const b64 = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1]); fr.readAsDataURL(blob); });
    await P.Filesystem.writeFile({path: name, data: b64, directory: 'CACHE'});
    const {uri} = await P.Filesystem.getUri({path: name, directory: 'CACHE'});
    if (P.Share) await P.Share.share({title: name, files: [uri], dialogTitle: name});
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  // جوه الـ dialog المفتوح علشان مايبقاش inert
  (document.querySelector('dialog[open]') || document.body).appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

/* ---------- تقرير A4 مرسوم على Canvas ---------- */
const A4 = {w:210, h:297}, PPM = 6;
function Report(rtl){
  this.rtl = rtl; this.pages = []; this.y = 0;
}
Report.prototype.page = function(orient){
  const land = orient === 'l', w = land ? A3.w : A4.w, h = land ? A3.h : A4.h, c = document.createElement('canvas');
  c.width = Math.round(w * PPM); c.height = Math.round(h * PPM);
  const g = c.getContext('2d'); g.scale(PPM, PPM); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  this.pages.push({c, g, w, h, land}); this.g = g; this.W = w; this.H = h; this.y = 0;
  return g;
};
Report.prototype.font = function(sz, wt = 400){ this.g.font = `${wt} ${sz}px "IBM Plex Sans Arabic", Arial, sans-serif`; };
Report.prototype.text = function(t, x, y, sz, o = {}){
  const g = this.g; t = String(t); this.font(sz, o.w || 400); g.fillStyle = o.c || COL.ink; g.direction = AR.test(t) || this.rtl ? 'rtl' : 'ltr';
  g.textAlign = o.al || (this.rtl ? 'right' : 'left'); g.textBaseline = 'alphabetic'; g.fillText(t, x, y);
};
Report.prototype.wrap = function(t, maxW, sz, wt){ this.font(sz, wt); const words = String(t).split(/\s+/), lines = []; let cur = ''; for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (this.g.measureText(nx).width > maxW && cur) { lines.push(cur); cur = w; } else cur = nx; } if (cur) lines.push(cur); return lines; };
Report.prototype.M = 16;
Report.prototype.xs = function(){ return this.rtl ? this.W - this.M : this.M; };
Report.prototype.header = function(title, logo, n){
  const g = this.g, W = this.W; g.fillStyle = COL.navy; g.fillRect(0, 0, W, 20);
  if (logo) { const h = 11, w = logo.width * h / logo.height; g.drawImage(logo, this.rtl ? W - this.M - w : this.M, 4.5, w, h); }
  this.text(title, this.rtl ? this.M : W - this.M, 12.5, 4.2, {c:COL.gold, w:700, al: this.rtl ? 'left' : 'right'});
  g.fillStyle = COL.gold; g.fillRect(0, 20, W, 0.8);
  this.text(T("ياقوت الرواد للتطوير — دراسة الأرض"), this.rtl ? this.W - this.M : this.M, this.H - 7, 2.6, {c:'#6b7a80'});
  this.text(String(n), this.rtl ? this.M : this.W - this.M, this.H - 7, 2.6, {c:'#6b7a80', al: this.rtl ? 'left' : 'right'});
  this.y = 30;
};
Report.prototype.h2 = function(t){ this.need(14); this.text(t, this.xs(), this.y + 6, 5, {w:700, c:COL.navy}); const g = this.g; g.fillStyle = COL.teal; g.fillRect(this.rtl ? this.W - this.M - 24 : this.M, this.y + 8.4, 24, 0.9); this.y += 13; };
Report.prototype.para = function(t, sz = 3.2, c = '#33434b'){ const lines = this.wrap(t, this.W - 2 * this.M, sz); for (const l of lines) { this.need(sz * 1.7); this.text(l, this.xs(), this.y + sz, sz, {c}); this.y += sz * 1.6; } this.y += 1.5; };
Report.prototype.need = function(h){ if (this.y + h > this.H - 16) this.onBreak(); };
// جدول: cols = [{w (نسبة), al}], rows = [[...]], head = [...]
Report.prototype.table = function(head, rows, cols, o = {}){
  const g = this.g, tw = this.W - 2 * this.M, rh = o.rh || 7, sz = o.sz || 2.9;
  const ws = cols.map(c => c.w * tw), xs = []; let acc = 0; for (const w of ws) { xs.push(this.rtl ? this.W - this.M - acc - w : this.M + acc); acc += w; }
  const drawRow = (cells, hd, i) => {
    this.need(rh + 1);
    const g2 = this.g;
    g2.fillStyle = hd ? COL.navy : (i % 2 ? '#f4f7f7' : '#fff'); g2.fillRect(this.M, this.y, tw, rh);
    cells.forEach((v, j) => {
      const s = String(v == null ? '' : v), al = cols[j].al || 's', pad = 2, x0 = xs[j], w = ws[j];
      const ax = al === 'c' ? 'center' : (al === 'e') !== this.rtl ? 'right' : 'left';
      const x = ax === 'center' ? x0 + w / 2 : ax === 'right' ? x0 + w - pad : x0 + pad;
      let col = hd ? '#fff' : COL.ink; if (s === '✓') col = '#1f8a4c'; if (s === '✕') col = '#c8455a';
      let t = s; this.font(sz, hd ? 700 : 400); while (this.g.measureText(t).width > w - 2 * pad && t.length > 3) t = t.slice(0, -2) + '…';
      this.text(t, x, this.y + rh / 2 + sz * 0.36, sz, {w: hd || (o.bold0 && j === 0) ? 700 : 400, c:col, al:ax});
    });
    this.y += rh;
  };
  if (head) drawRow(head, true, 0);
  rows.forEach((r, i) => drawRow(r, false, i));
  g.strokeStyle = '#d5dcde'; g.lineWidth = 0.2; this.y += 4;
};
Report.prototype.image = function(src, h, cap){
  this.need(h + 8); const w = this.W - 2 * this.M, r = Math.min(w / src.width, h / src.height), iw = src.width * r, ih = src.height * r;
  this.g.drawImage(src, this.M + (w - iw) / 2, this.y, iw, ih);
  this.g.strokeStyle = '#d5dcde'; this.g.lineWidth = 0.3; this.g.strokeRect(this.M + (w - iw) / 2, this.y, iw, ih);
  this.y += ih + 2; if (cap) { this.text(cap, this.W / 2, this.y + 3, 2.7, {al:'center', c:'#6b7a80'}); this.y += 6; } this.y += 2;
};
Report.prototype.grid = function(list, h){
  const gap = 4, w = (this.W - 2 * this.M - gap) / 2;
  list.forEach(([src, cap], i) => {
    const c = i % 2; if (c === 0) this.need(h + 9);
    const x = this.rtl ? this.W - this.M - (c + 1) * w - c * gap : this.M + c * (w + gap), r = Math.min(w / src.width, h / src.height), iw = src.width * r, ih = src.height * r;
    this.g.drawImage(src, x + (w - iw) / 2, this.y, iw, ih); this.g.strokeStyle = '#d5dcde'; this.g.lineWidth = 0.3; this.g.strokeRect(x + (w - iw) / 2, this.y, iw, ih);
    this.text(cap, x + w / 2, this.y + ih + 4, 2.8, {al:'center', c:'#33434b', w:700});
    if (c === 1 || i === list.length - 1) this.y += h + 9;
  });
};
Report.prototype.kpis = function(list){
  const cols = 4, gap = 3, w = (this.W - 2 * this.M - gap * (cols - 1)) / cols, h = 17;
  list.forEach((kv, i) => {
    const r = Math.floor(i / cols), c = i % cols; if (c === 0) this.need(h + gap);
    const x = this.rtl ? this.W - this.M - (c + 1) * w - c * gap : this.M + c * (w + gap), y = this.y;
    const g = this.g; g.fillStyle = '#eef5f5'; g.fillRect(x, y, w, h); g.fillStyle = COL.teal; g.fillRect(this.rtl ? x + w - 1 : x, y, 1, h);
    this.text(kv[0], this.rtl ? x + w - 3.5 : x + 3.5, y + 6, 2.5, {c:'#5b6b73'});
    this.text(kv[1], this.rtl ? x + w - 3.5 : x + 3.5, y + 13, 4.4, {w:700, c:COL.navy});
    if (c === cols - 1 || i === list.length - 1) this.y += h + gap;
  });
  this.y += 2;
};
async function pdfFrom(pages){
  const {jsPDF} = await loadJsPDF();
  let doc = null;
  for (const p of pages) {
    const fmt = p.land ? 'a3' : 'a4', ori = p.land ? 'landscape' : 'portrait';
    if (!doc) doc = new jsPDF({unit:'mm', format:fmt, orientation:ori, compress:true}); else doc.addPage(fmt, ori);
    doc.addImage(p.c.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, p.w, p.h, undefined, 'FAST');
  }
  doc.setProperties({title: T("دراسة الأرض — ياقوت"), creator: 'Yaqoot Test-fit'});
  return doc.output('blob');
}

window.Out = {topo, WT, sheet, toSVG, sheetCanvas, dxf, save, logoImg, logoURL, Report, pdfFrom, A3};
})();
