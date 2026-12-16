/* ============ حدود الأرض: هندسة القطعة ============
   كل طرق الإدخال (أبعاد، مساحة، أطوال الصك، إحداثيات الكروكي، ملف DXF/KML، رسم على الخريطة)
   بتطلع مضلع واحد في "إطار اللوحة": x يمين على طول الواجهة، y لتحت = العمق، والشارع فوق y=0.
   التصميم بيشتغل على أكبر مستطيل جوه المضلع لازق في الواجهة، والنسب بتتحسب بمساحة الأرض الحقيقية. */
(function(){
const R2D = 180 / Math.PI;
const area = P => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const edges = P => P.map((p, i) => dist(p, P[(i + 1) % P.length]));
// الزاوية الداخلية عند كل ركن (المضلع موجّب المساحة في إطار اللوحة)
function angles(P){
  const n = P.length, s = Math.sign(area(P)) || 1;
  return P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], v1 = [a[0] - p[0], a[1] - p[1]], v2 = [b[0] - p[0], b[1] - p[1]];
    let t = Math.atan2(s * (v2[0] * v1[1] - v2[1] * v1[0]), v2[0] * v1[0] + v2[1] * v1[1]); if (t < 0) t += 2 * Math.PI; return t * R2D; });
}
function clean(P, eps = 0.01){
  const o = [];
  for (const p of P) if (!o.length || dist(o[o.length - 1], p) > eps) o.push([+p[0], +p[1]]);
  if (o.length > 2 && dist(o[0], o[o.length - 1]) < eps) o.pop();
  return o;
}

/* إطار اللوحة: الضلع رقم front يبقى على y=0 من (0,0) لـ (a,0) والأرض تحته.
   xy = إحداثيات خريطة (شرق، شمال) بالمتر. بنعكس y مرة واحدة (الشمال فوق في اللوحة)، والباقي دوران بس. */
function normalize(xy, front){
  let P = clean(xy).map(([x, y]) => [x, -y]);
  const n = P.length; front = ((front | 0) % n + n) % n;
  P = P.slice(front).concat(P.slice(0, front));
  let rot = place(P);
  if (area(rot.P) < 0) { P = [P[1], P[0]].concat(P.slice(2).reverse()); rot = place(P); }
  return rot;
}
function place(P){
  const [ox, oy] = P[0], ang = Math.atan2(P[1][1] - oy, P[1][0] - ox), c = Math.cos(-ang), s = Math.sin(-ang);
  const r = ([x, y]) => [(x - ox) * c - (y - oy) * s, (x - ox) * s + (y - oy) * c];
  // اتجاه الشمال في اللوحة بعد الدوران (قبل الدوران كان لفوق: 0,-1)
  const nv = [s, -c];
  return {P: P.map(r).map(([x, y]) => [Math.abs(x) < 1e-9 ? 0 : x, Math.abs(y) < 1e-9 ? 0 : y]), north: Math.atan2(nv[0], -nv[1]) * R2D};
}

/* أكبر مستطيل جوه المضلع قاعدته على الواجهة (y=0): histogram بخطوة 5 سم */
function inscribed(P){
  const a = P[1][0], step = Math.max(0.05, a / 800), n = Math.max(1, Math.floor(a / step + 1e-9));
  // أول حد فوق الواجهة عند x (أقرب تقاطع مع باقي الأضلاع)
  const hAt = x => { let h = Infinity; for (let j = 1; j < P.length; j++) { const p = P[j], q = P[(j + 1) % P.length]; if ((p[0] - x) * (q[0] - x) > 0 || p[0] === q[0]) continue; const y = p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0]); if (y > -1e-9 && y < h) h = y; } return isFinite(h) ? Math.max(0, h) : 0; };
  // كل عمود بياخد أقل ارتفاع عند طرفيه ونصه، فالمستطيل بيفضل جوه الحدود
  const hs = [];
  for (let i = 0; i < n; i++) { const x0 = i * step, x1 = Math.min(a, (i + 1) * step); hs.push(Math.min(hAt(x0 + 1e-6), hAt((x0 + x1) / 2), hAt(x1 - 1e-6))); }
  let best = {x0: 0, w: 0, d: 0}; const st = [];
  for (let i = 0; i <= n; i++) {
    const h = i < n ? hs[i] : -1;
    while (st.length && hs[st[st.length - 1]] >= h) {
      const top = st.pop(), l = st.length ? st[st.length - 1] + 1 : 0, x0 = l * step, w = Math.min(i * step, a) - x0;
      if (w * hs[top] > best.w * best.d) best = {x0, w, d: hs[top]};
    }
    st.push(i);
  }
  const fl = v => Math.floor(v * 10 + 1e-6) / 10;
  return {x0: best.x0, w: fl(best.w), d: fl(best.d)};
}

/* شكل كامل من مضلع خريطة */
function shapeFromXY(xy, front, geo){
  const c = clean(xy);
  if (c.length < 3) return {err: 'pts'};
  const {P, north} = normalize(c, front), A = area(P);
  if (A < 20) return {err: 'small'};
  const ins = inscribed(P);
  return {P, area: A, edges: edges(P), angles: angles(P), x0: ins.x0, W: ins.w, D: ins.d, north: geo ? north : null, n: P.length};
}

/* أطوال الصك: شمال وشرق وجنوب وغرب + المساحة (أو زاوية الركن الجنوبي الغربي).
   بنبني رباعي على الخريطة: الجنوب (غرب→شرق) ثم الشرق ثم الشمال ثم الغرب، عكس عقارب الساعة. */
const SIDES = ['S', 'E', 'N', 'W'];
function quad(s, th){
  const [S, E, N, Wd] = s, P0 = [0, 0], P1 = [S, 0], P3 = [Wd * Math.cos(th), Wd * Math.sin(th)];
  const dx = P3[0] - P1[0], dy = P3[1] - P1[1], L = Math.hypot(dx, dy);
  if (L > E + N || L < Math.abs(E - N) || L < 1e-6) return null;
  const a = (E * E - N * N + L * L) / (2 * L), h = Math.sqrt(Math.max(0, E * E - a * a)), mx = P1[0] + a * dx / L, my = P1[1] + a * dy / L;
  const cand = [[mx - h * dy / L, my + h * dx / L], [mx + h * dy / L, my - h * dx / L]];
  // نختار النقطة اللي تخلّي الرباعي عكس عقارب الساعة ومش متقاطع
  let best = null;
  for (const P2 of cand) { const Q = [P0, P1, P2, P3]; const A = area(Q); if (A <= 0) continue; if (!simple(Q)) continue; if (!best || A > area(best)) best = Q; }
  return best;
}
function simple(Q){
  const X = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
  return !X(Q[0], Q[1], Q[2], Q[3]) && !X(Q[1], Q[2], Q[3], Q[0]);
}
function fromSides(s, street, opt = {}){
  if (s.some(v => !(v > 0))) return {err: 'sides'};
  let th = (opt.angle > 0 && opt.angle < 180 ? opt.angle : 90) / R2D, Q = null, note = null;
  if (opt.area > 0) {
    // نلف على الزاوية ونختار الحل الأقرب لـ 90° اللي مساحته = مساحة الصك
    let sols = [], prev = null, near = null;
    for (let d = 1; d <= 179; d += 0.25) {
      const q = quad(s, d / R2D), A = q ? area(q) - opt.area : null;
      if (A !== null && (!near || Math.abs(A) < near.e)) near = {d, e: Math.abs(A)};
      if (prev && A !== null && prev.A !== null && Math.sign(A) !== Math.sign(prev.A)) {
        let lo = prev.d, hi = d, flo = prev.A;
        for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2, qm = quad(s, m / R2D); const fm = qm ? area(qm) - opt.area : null; if (fm === null) break; if (Math.sign(fm) === Math.sign(flo)) { lo = m; flo = fm; } else hi = m; }
        sols.push((lo + hi) / 2);
      }
      prev = {d, A};
    }
    // لو فيه حلّين نختار الأقرب للمستطيل (أقل انحراف لأي زاوية عن 90°)
    const dev = d => { const q = quad(s, d / R2D); return q ? Math.max(...angles(q).map(a => Math.abs(a - 90))) : 999; };
    if (sols.length) { sols.sort((a, b) => dev(a) - dev(b)); th = sols[0] / R2D; }
    else { note = 'area'; if (near) th = near.d / R2D; }
  }
  Q = quad(s, th);
  if (!Q) { for (const d of [90, 80, 100, 70, 110, 60, 120]) { Q = quad(s, d / R2D); if (Q) { note = note || 'angle'; break; } } }
  if (!Q) return {err: 'sides'};
  const sh = shapeFromXY(Q, SIDES.indexOf(street), true);
  if (sh.err) return sh;
  sh.sw = th * R2D; sh.note = note; sh.northKnown = true;
  return sh;
}
// العكس: من مضلع رباعي مرسوم (إحداثيات خريطة) لأطوال شمال/شرق/جنوب/غرب
function toSides(xy, front){
  let Q = clean(xy); if (Q.length !== 4) return null;
  let fi = front | 0;
  if (area(Q) < 0) { Q = Q.slice().reverse(); fi = (3 - fi + 4 - 1) % 4; }
  // اتجاه الخارج لكل ضلع، ونلف التسمية (جنوب، شرق، شمال، غرب) لأقل خطأ
  const nb = Q.map((p, i) => { const q = Q[(i + 1) % 4]; return Math.atan2(-(q[0] - p[0]), q[1] - p[1]); });
  const want = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
  const err = (a, b) => { let d = Math.abs(a - b) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d; };
  let bk = 0, be = Infinity;
  for (let k = 0; k < 4; k++) { let e = 0; for (let i = 0; i < 4; i++) e += err(nb[(i + k) % 4], want[i]); if (e < be) { be = e; bk = k; } }
  const L = edges(Q), out = {};
  for (let i = 0; i < 4; i++) out[SIDES[i]] = Math.round(L[(i + bk) % 4] * 100) / 100;
  out.street = SIDES[((fi - bk) % 4 + 4) % 4];
  out.area = Math.round(area(Q) * 100) / 100;
  out.ang = Math.round(angles(Q)[bk] * 10) / 10;   // الركن الجنوبي الغربي = بداية الضلع الجنوبي
  return out;
}

/* ---------- قراءة الإحداثيات ---------- */
const AD = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ',');
function parseCoords(txt){
  const rows = [];
  for (const line of AD(txt).split(/[\r\n;]+/)) {
    const nums = (line.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length < 2) continue;
    // لو السطر فيه رقم نقطة في الأول (1 أو 2 ...) نشيله
    const v = nums.length >= 3 && Number.isInteger(nums[0]) && nums[0] < 1000 ? nums.slice(1, 3) : nums.slice(0, 2);
    rows.push(v);
  }
  if (rows.length < 3) return {err: 'pts'};
  const isLL = rows.every(([a, b]) => Math.abs(a) <= 180 && Math.abs(b) <= 180);
  if (isLL) {
    // في السعودية: خط العرض 16–33 وخط الطول 34–56
    const ll = rows.map(([a, b]) => (a >= 34 && a <= 56 && b >= 15 && b <= 33) ? [b, a] : [a, b]);
    return {kind: 'll', ll};
  }
  const en = rows.map(([a, b]) => (a > 1e6 && b < 1e6) ? [b, a] : [a, b]);
  if (!en.every(([e, n]) => e > 100000 && e < 900000 && n > 1000000 && n < 4000000)) return {err: 'range'};
  return {kind: 'utm', en};
}
// lat/lng → متر حوالين المركز (يكفي لقطعة أرض)
function llToXY(ll){
  const la = ll.reduce((s, p) => s + p[0], 0) / ll.length, lo = ll.reduce((s, p) => s + p[1], 0) / ll.length, k = Math.cos(la / R2D);
  return ll.map(([a, b]) => [(b - lo) * 111320 * k, (a - la) * 110574]);
}
// UTM → lat/lng (WGS84، نصف الكرة الشمالي)
function utmToLL(E, N, zone){
  const a = 6378137, f = 1 / 298.257223563, e2 = f * (2 - f), ep2 = e2 / (1 - e2), k0 = 0.9996;
  const x = E - 500000, M = N / k0, mu = M / (a * (1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 ** 3 / 256));
  const e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
  const p1 = mu + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu) + (21 * e1 * e1 / 16 - 55 * e1 ** 4 / 32) * Math.sin(4 * mu) + (151 * e1 ** 3 / 96) * Math.sin(6 * mu) + (1097 * e1 ** 4 / 512) * Math.sin(8 * mu);
  const C1 = ep2 * Math.cos(p1) ** 2, T1 = Math.tan(p1) ** 2, N1 = a / Math.sqrt(1 - e2 * Math.sin(p1) ** 2), R1 = a * (1 - e2) / (1 - e2 * Math.sin(p1) ** 2) ** 1.5, D = x / (N1 * k0);
  const lat = p1 - (N1 * Math.tan(p1) / R1) * (D * D / 2 - (5 + 3 * T1 + 10 * C1 - 4 * C1 * C1 - 9 * ep2) * D ** 4 / 24 + (61 + 90 * T1 + 298 * C1 + 45 * T1 * T1 - 252 * ep2 - 3 * C1 * C1) * D ** 6 / 720);
  const lon = (D - (1 + 2 * T1 + C1) * D ** 3 / 6 + (5 - 2 * C1 + 28 * T1 - 3 * C1 * C1 + 8 * ep2 + 24 * T1 * T1) * D ** 5 / 120) / Math.cos(p1);
  return [lat * R2D, (zone - 1) * 6 - 180 + 3 + lon * R2D];
}

/* ---------- ملفات DXF و KML ---------- */
function parseDXF(txt){
  const L = txt.split(/\r?\n/), pairs = [];
  for (let i = 0; i + 1 < L.length; i += 2) pairs.push([L[i].trim(), L[i + 1].trim()]);
  let units = 0, polys = [], lines = [];
  for (let i = 0; i < pairs.length; i++) if (pairs[i][0] === '9' && pairs[i][1] === '$INSUNITS') { units = +(pairs[i + 1] || [])[1] || 0; break; }
  let i = pairs.findIndex(p => p[0] === '2' && p[1] === 'ENTITIES'); if (i < 0) i = 0;
  for (; i < pairs.length; i++) {
    const [c, v] = pairs[i];
    if (c !== '0') continue;
    if (v === 'LWPOLYLINE') {
      const pts = []; let closed = false, j = i + 1, x = null;
      for (; j < pairs.length && pairs[j][0] !== '0'; j++) { const [cc, vv] = pairs[j]; if (cc === '70') closed = (+vv & 1) === 1; else if (cc === '10') x = +vv; else if (cc === '20' && x !== null) { pts.push([x, +vv]); x = null; } }
      if (pts.length >= 3) polys.push({pts, closed: closed || dist(pts[0], pts[pts.length - 1]) < 0.01});
      i = j - 1;
    } else if (v === 'POLYLINE') {
      let closed = false, j = i + 1; const pts = [];
      for (; j < pairs.length && pairs[j][0] !== '0'; j++) if (pairs[j][0] === '70') closed = (+pairs[j][1] & 1) === 1;
      while (j < pairs.length && pairs[j][1] === 'VERTEX') { let x = null, y = null, k = j + 1; for (; k < pairs.length && pairs[k][0] !== '0'; k++) { if (pairs[k][0] === '10') x = +pairs[k][1]; if (pairs[k][0] === '20') y = +pairs[k][1]; } if (x !== null && y !== null) pts.push([x, y]); j = k; }
      if (pts.length >= 3) polys.push({pts, closed: closed || dist(pts[0], pts[pts.length - 1]) < 0.01});
      i = j - 1;
    } else if (v === 'LINE') {
      let a = [0, 0], b = [0, 0], j = i + 1;
      for (; j < pairs.length && pairs[j][0] !== '0'; j++) { const [cc, vv] = pairs[j]; if (cc === '10') a[0] = +vv; if (cc === '20') a[1] = +vv; if (cc === '11') b[0] = +vv; if (cc === '21') b[1] = +vv; }
      if (dist(a, b) > 1e-6) lines.push([a, b]);
      i = j - 1;
    }
  }
  // الخطوط المنفصلة: نوصلها في حلقات مقفولة
  const used = new Set(), key = p => p.map(v => Math.round(v * 100)).join(',');
  for (let s = 0; s < lines.length; s++) {
    if (used.has(s)) continue;
    const loop = [lines[s][0], lines[s][1]]; used.add(s); let grow = true;
    while (grow && key(loop[0]) !== key(loop[loop.length - 1])) {
      grow = false;
      for (let t = 0; t < lines.length; t++) { if (used.has(t)) continue; const [p, q] = lines[t], e = key(loop[loop.length - 1]); if (key(p) === e) { loop.push(q); used.add(t); grow = true; break; } if (key(q) === e) { loop.push(p); used.add(t); grow = true; break; } }
    }
    if (loop.length >= 4 && key(loop[0]) === key(loop[loop.length - 1])) polys.push({pts: loop.slice(0, -1), closed: true});
  }
  let sc = units === 4 ? 0.001 : units === 5 ? 0.01 : units === 1 ? 0.0254 : 1;
  let cands = polys.filter(p => p.closed).map(p => ({pts: clean(p.pts.map(([x, y]) => [x * sc, y * sc]))})).filter(p => p.pts.length >= 3);
  for (const c of cands) c.area = Math.abs(area(c.pts));
  let mm = false;
  if (!units && cands.length && cands.every(c => c.area > 1e6)) { mm = true; for (const c of cands) { c.pts = c.pts.map(([x, y]) => [x / 1000, y / 1000]); c.area /= 1e6; } }
  cands = cands.filter(c => c.area >= 20).sort((a, b) => b.area - a.area).slice(0, 12);
  if (!cands.length) return {err: 'nopoly'};
  for (const c of cands) c.utm = c.pts.every(([e, n]) => e > 100000 && e < 900000 && n > 1000000 && n < 4000000);
  return {cands, mm};
}
function parseKML(txt){
  const out = [], re = /<(?:\w+:)?coordinates[^>]*>([\s\S]*?)<\/(?:\w+:)?coordinates>/gi; let m;
  while ((m = re.exec(txt))) {
    const ll = m[1].trim().split(/\s+/).map(t => t.split(',').map(Number)).filter(a => a.length >= 2 && a.every(isFinite)).map(([lo, la]) => [la, lo]);
    const c = clean(ll, 1e-7); if (c.length >= 3) { const xy = llToXY(c); out.push({ll: c, area: Math.abs(area(xy))}); }
  }
  if (!out.length) return {err: 'nopoly'};
  return {cands: out.filter(c => c.area >= 20).sort((a, b) => b.area - a.area).slice(0, 12)};
}


/* أضلاع وزوايا (أي عدد): كل سطر = طول الضلع + الزاوية الداخلية في آخره. بنلف عكس عقارب الساعة من الواجهة */
function fromTrav(txt){
  const rows = AD(txt).split(/[\r\n;]+/).map(l => (l.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)).filter(r => r.length && r[0] > 0);
  if (rows.length < 2) return {err: 'trav'};
  let p = [0, 0], hd = 0; const pts = [p];
  rows.forEach(([len, ang], i) => {
    p = [p[0] + len * Math.cos(hd), p[1] + len * Math.sin(hd)]; pts.push(p);
    if (ang > 0 && ang < 360) hd += (180 - ang) / R2D;
  });
  let closing = dist(pts[0], pts[pts.length - 1]);
  if (closing < 0.15) { pts.pop(); closing = 0; }
  if (pts.length < 3) return {err: 'trav'};
  if (area(pts) <= 0 || !simpleN(pts)) return {err: 'trav'};
  const sh = shapeFromXY(pts, 0, false); if (sh.err) return sh;
  sh.closing = closing; return sh;
}
function simpleN(P){
  const n = P.length, o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; const a = P[i], b = P[(i + 1) % n], c = P[j], d = P[(j + 1) % n]; if (o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0) return false; }
  return true;
}
// العكس: من مضلع مرسوم لسطور أضلاع وزوايا تبدأ بالواجهة
function toTrav(xy, front){
  let Q = clean(xy); const n = Q.length; if (n < 3) return '';
  const f = ((front | 0) % n + n) % n; Q = Q.slice(f).concat(Q.slice(0, f));
  if (area(Q) < 0) Q = [Q[1], Q[0]].concat(Q.slice(2).reverse());
  const L = edges(Q), A = angles(Q);
  return L.map((l, i) => i < n - 1 ? `${(Math.round(l * 100) / 100)}, ${Math.round(A[(i + 1) % n] * 10) / 10}` : `${Math.round(l * 100) / 100}`).join('\n');
}

/* رابط جوجل ماب أو إحداثيات مكتوبة → lat/lng */
function parseLink(raw){
  let s = AD(raw).trim(); try { s = decodeURIComponent(s); } catch(e) {}
  s = s.replace(/\+/g, ' ');
  const ok = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180 ? ksa(+a, +b) : null;
  let m = s.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/); if (m) return ok(m[1], m[2]);
  m = s.match(/[?&](?:q|query|ll|center|destination|daddr|sll)=(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/); if (m) return ok(m[1], m[2]);
  m = s.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/); if (m) return ok(m[1], m[2]);
  m = s.match(/(\d+)\s*°\s*(\d+)\s*['′]\s*([\d.]+)\s*(?:["″]|'')?\s*([NSشج])[\s,،]*(\d+)\s*°\s*(\d+)\s*['′]\s*([\d.]+)\s*(?:["″]|'')?\s*([EWشغ])/i);
  if (m) { const d = (a, b, c) => +a + b / 60 + c / 3600; let la = d(m[1], m[2], m[3]), lo = d(m[5], m[6], m[7]); if (/[Sج]/i.test(m[4])) la = -la; if (/[Wغ]/i.test(m[8])) lo = -lo; return ok(la, lo); }
  m = s.match(/^\s*\(?\s*(-?\d+\.\d+)\s*[,،\s]\s*(-?\d+\.\d+)\s*\)?\s*$/); if (m) return ok(m[1], m[2]);
  if (/goo\.gl|maps\.app|g\.co\//i.test(s)) return {short: true};
  return null;
}
// لو الترتيب طول ثم عرض (34–56 ثم 15–33) نقلبه
const ksa = (a, b) => (a >= 34 && a <= 56 && b >= 15 && b <= 33) ? {lat: b, lng: a} : {lat: a, lng: b};

/* معاينة SVG بنفس اتجاه اللوحة (الشارع فوق) */
function preview(sh, o = {}){
  const P = sh.P, xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), sz = Math.max(x1 - x0, y1 - y0), m = sz * 0.16, fs = sz * 0.055;
  const vb = [x0 - m, y0 - m - fs * 2.2, x1 - x0 + 2 * m, y1 - y0 + 2 * m + fs * 2.2];
  const f = v => v.toFixed(2), path = 'M' + P.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
  let lab = '';
  P.forEach((p, i) => {
    const q = P[(i + 1) % P.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, len = dist(p, q);
    // التسمية برا المضلع شوية
    const sg = i === 0 ? -1 : 1, nx = sg * (q[1] - p[1]) / len, ny = -sg * (q[0] - p[0]) / len, tx = mx + nx * fs * 1.1, ty = my + ny * fs * 1.1 + fs * 0.35;
    lab += `<text x="${f(tx)}" y="${f(ty)}" font-size="${f(fs)}" text-anchor="middle" fill="${i === 0 ? '#1b8f96' : '#33444c'}" font-weight="${i === 0 ? 700 : 400}">${(o.names && o.names[i]) ? o.names[i] + ' ' : ''}${len.toFixed(2)}</text>`;
  });
  const st = `<rect x="${f(x0 - m)}" y="${f(-fs * 1.6)}" width="${f(x1 - x0 + 2 * m)}" height="${f(fs * 1.4)}" fill="#e4e6e8"/><text x="${f(P[1][0] / 2)}" y="${f(-fs * 0.55)}" font-size="${f(fs * 0.9)}" text-anchor="middle" fill="#5b6b73">${o.street || ''}</text>`;
  const rc = `<rect x="${f(sh.x0)}" y="0" width="${f(sh.W)}" height="${f(sh.D)}" fill="#2fb3b5" fill-opacity=".14" stroke="#1b8f96" stroke-dasharray="${f(fs * 0.5)} ${f(fs * 0.3)}" stroke-width="${f(sz * 0.006)}"/>`;
  let na = '';
  if (sh.north !== null && sh.north !== undefined) { const cx = x1 + m * 0.55, cy = y0 + m * 0.2, r = fs * 1.3; na = `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(sh.north)})"><path d="M0 ${f(-r)}L${f(r * 0.35)} ${f(r * 0.45)}L0 ${f(r * 0.2)}L${f(-r * 0.35)} ${f(r * 0.45)}Z" fill="#13242e"/><text y="${f(-r * 1.15)}" font-size="${f(fs * 0.85)}" text-anchor="middle" fill="#13242e">${o.n || 'N'}</text></g>`; }
  return `<svg viewBox="${vb.map(f).join(' ')}" preserveAspectRatio="xMidYMid meet">${st}<path d="${path}" fill="#fbf8f0" stroke="#13242e" stroke-width="${f(sz * 0.008)}"/>${rc}${lab}${na}</svg>`;
}

window.Plot = {fromTrav, toTrav, parseLink, area, edges, angles, normalize, inscribed, shapeFromXY, fromSides, toSides, parseCoords, llToXY, utmToLL, parseDXF, parseKML, preview, SIDES};
})();
