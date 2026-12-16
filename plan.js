/* ============ مولّد المخطط: يقسم كل دور لـ core وممرات ووحدات وغرف ============
   كل المقاسات بالمتر. الإحداثيات: x على الواجهة، z للعمق (الشارع عند z = 0). */
(function(){
const SPEC = {
  res:   {corrD:15, corr:1.8, corrS:1.5, minW:5.5, wet:2.6, coreL:7},
  hotel: {corrD:13, corr:1.8, corrS:1.6, minW:3.2, wet:2.4, coreL:8, room:30, suite:48},
  off:   {corrD:16, corr:2.0, corrS:1.8, minW:6, wet:0, coreL:8, unit:120},
  ret:   {corrD:99, corr:0, corrS:0, minW:4.5, wet:0, coreL:7, unit:60}
};
const HK = {k:0};   // عداد الغرف على مستوى المبنى كله: جناح كل 9 غرف
const LBL = {u1:T("شقة غرفة"), u2:T("شقة غرفتين"), u3:T("شقة 3 غرف"), room:T("غرفة فندقية"), suite:T("جناح"), shop:T("محل"), office:T("مكتب"), lobby:T("لوبي"), core:T("سلم + أسانسير"), corr:T("ممر"), annex:T("ملحق"), villa:T("فيلا"), rest:T("مطعم"), recep:T("استقبال"), store:T("خدمات")};
const SHORT = {u1:T("1 غرفة"), u2:T("2 غرفة"), u3:T("3 غرف"), room:T("غرفة"), suite:T("جناح"), shop:T("محل"), office:T("مكتب"), lobby:T("لوبي"), core:T("نواة"), annex:T("ملحق"), rest:T("مطعم"), recep:T("استقبال"), villa:T("فيلا")};
const EN = {u1:'1BR', u2:'2BR', u3:'3BR', room:'ROOM', suite:'SUITE', shop:'SHOP', office:'OFFICE', lobby:'LOBBY', core:'CORE', corr:'CORR', annex:'ANNEX', villa:'VILLA', rest:'REST', recep:'RECEPTION', store:'SERVICE'};

// تسلسل أنواع الشقق حسب النسب (توزيع منتظم بدل ما كل نوع يتجمع لوحده)
function mixSeq(mix){
  const tot = mix.reduce((a,m) => a + m.p, 0) || 1, seq = [], acc = mix.map(() => 0);
  for (let k = 0; k < 40; k++) {
    mix.forEach((m,i) => acc[i] += m.p / tot);
    let b = 0; acc.forEach((v,i) => { if (v > acc[b]) b = i; });
    acc[b] -= 1; seq.push(mix[b]);
  }
  return seq;
}

// squarified treemap: بيوزع المساحات جوه مستطيل بأقرب نسب للمربع
function squarify(items, x, y, w, h){
  const tot = items.reduce((s, i) => s + i.a, 0) || 1, k = w * h / tot, out = [];
  let rest = items.map(i => Object.assign({}, i, {s: i.a * k}));
  while (rest.length) {
    const side = Math.min(w, h), sum = r => r.reduce((a, b) => a + b.s, 0);
    const worst = r => { const S2 = sum(r) ** 2, mx = Math.max(...r.map(q => q.s)), mn = Math.min(...r.map(q => q.s)); return Math.max(side * side * mx / S2, S2 / (side * side * mn)); };
    const row = [rest[0]]; let i = 1;
    while (i < rest.length && worst(row.concat(rest[i])) <= worst(row)) row.push(rest[i++]);
    const s = sum(row);
    if (w >= h) { const cw = s / h; let yy = y; for (const q of row) { const qh = q.s / cw; out.push(Object.assign(q, {r: [x, yy, cw, qh]})); yy += qh; } x += cw; w -= cw; }
    else { const rh = s / w; let xx = x; for (const q of row) { const qw = q.s / rh; out.push(Object.assign(q, {r: [xx, y, qw, rh]})); xx += qw; } y += rh; h -= rh; }
    rest = rest.slice(i);
  }
  return out;
}
// local (u على الطول، v على العمق) ← global
const toG = (R, hor, u, v, lu, lv) => hor ? [R[0]+u, R[1]+v, lu, lv] : [R[0]+v, R[1]+u, lv, lu];

function fillStrip(out, R, hor, u0, u1, v0, ds, facadeHigh, kind, ctx){
  const sp = SPEC[kind === 'anx' ? 'res' : kind] || SPEC.res, L = u1 - u0;
  if (L < 2 || ds < 2.5) return;
  const next = () => {
    if (kind === 'hotel') { HK.k++; return HK.k % 9 === 0 ? {t:'suite', a:sp.suite} : {t:'room', a:sp.room}; }
    if (kind === 'off') return {t:'office', a:sp.unit};
    if (kind === 'ret') return {t:'shop', a:sp.unit};
    const m = ctx.seq[ctx.k++ % ctx.seq.length]; return {t:m.t, a:m.a, beds:m.beds};
  };
  let u = u0; const placed = [];
  while (u < u1 - 0.01) {
    const n = next(); let w = Math.max(sp.minW, n.a / ds);
    if (u1 - u - w < sp.minW) w = u1 - u;          // آخر وحدة تاخد الباقي
    placed.push({n, u, w}); u += w;
  }
  for (const {n, u, w} of placed) {
    if (/^u\d$/.test(n.t) && Math.abs(w * ds - n.a) > n.a * 0.25) { const a = w * ds, best = ctx.mix.reduce((b, m) => Math.abs(m.a - a) < Math.abs(b.a - a) ? m : b); n.t = best.t; n.beds = best.beds; }
    const rect = toG(R, hor, u, v0, w, ds), sp2 = {type:n.t, rect, area:w*ds, label:LBL[n.t], en:EN[n.t], sub:[]};
    // تقسيم داخلي: شريط خدمات ناحية الممر، والباقي معيشة + نوم على الواجهة
    const wet = sp.wet, vWet = facadeHigh ? v0 : v0 + ds - wet, vLiv = facadeHigh ? v0 + wet : v0, dl = ds - wet;
    if (n.t === 'room' || n.t === 'suite') {
      const bw = Math.min(2.4, w * 0.6);
      sp2.sub.push({rect: toG(R, hor, u, vWet, bw, wet), label:T("حمام")});
      sp2.sub.push({rect: toG(R, hor, u + bw, vWet, w - bw, wet), label:T("مدخل")});
      sp2.sub.push({rect: toG(R, hor, u, vLiv, w, dl), label: n.t === 'suite' ? T("جلسة + نوم") : T("نوم")});
    } else if (/^u\d$/.test(n.t) && wet > 0 && ds > 4) {
      // الشقة: صف خدمات ناحية الممر (مطبخ + حمامات + مدخل) وصف غرف ناحية الواجهة (معيشة + نوم)،
      // وكل صف بيتقسم بـ squarified treemap علشان نسب الغرف تفضل قريبة من المربع
      const beds = n.beds || 1, A = w * ds, baths = beds >= 2 ? 2 : 1;
      // صف الخدمات: مقاسات ثابتة معقولة (حمام 1.6 م عرض على الأقل، مطبخ 2.4–4.5 م)، والباقي مدخل
      const db = Math.max(2.6, Math.min(3.2, ds * 0.35)), df = ds - db;
      const vB = facadeHigh ? v0 : v0 + df, vF = facadeHigh ? v0 + db : v0;
      let bw = Array.from({length: baths}, (_, b) => Math.max(1.7, (b ? 4 : 5) / db)), kw = Math.max(2.4, Math.min(4.5, Math.max(7, A * 0.08) / db));
      if (w - kw - bw.reduce((a, b) => a + b, 0) < 1.2) { if (bw.length > 1) bw.pop(); kw = Math.max(2.1, w - bw.reduce((a, b) => a + b, 0) - 1.2); }
      let ew = Math.max(0, w - kw - bw.reduce((a, b) => a + b, 0));
      if (ew < 1.2) { kw += ew; ew = 0; }   // مدخل ضيق قوي بينضم للمطبخ
      let uu = u;
      const put = (ww, label) => { if (ww > 0.3) sp2.sub.push({rect: toG(R, hor, uu, vB, ww, db), label}); uu += ww; };
      put(kw, T("مطبخ")); put(ew, T("مدخل")); for (const x of bw) put(x, T("حمام"));
      // صف الغرف على الواجهة: treemap علشان النسب تفضل قريبة من المربع
      const front = [{label:T("معيشة"), a: Math.max(14, A * 0.3)}];
      for (let b = 0; b < beds; b++) front.push({label:T("نوم ") + (b + 1), a: b ? 11 : 14});
      const cols = it => { const t = it.reduce((a, b) => a + b.a, 0); let x = u; return it.map(q => { const ww = w * q.a / t, r = Object.assign({}, q, {r: [x, vF, ww, df]}); x += ww; return r; }); };
      const asp = L => Math.max(...L.map(q => Math.max(q.r[2], q.r[3]) / Math.max(.01, Math.min(q.r[2], q.r[3]))));
      const cands = [squarify(front, u, vF, w, df), cols(front), squarify(front.slice(1).concat(front[0]), u, vF, w, df), cols(front.slice(1).concat(front[0]))];
      const best = cands.reduce((a, b) => asp(b) < asp(a) - 0.05 ? b : a);
      for (const q of best) sp2.sub.push({rect: toG(R, hor, q.r[0], q.r[1], q.r[2], q.r[3]), label: q.label});
    }
    out.push(sp2);
  }
}

/* f: الدور، core: [x,z,w,d] للـ core، kind: res/hotel/off/ret/anx، mix: [{t,a,p,beds}] */
function layout(f, core, kind, mix, isGround){
  const out = [], ctx = {k:0, seq: mixSeq(mix), mix};
  const sp = SPEC[kind === 'anx' ? 'res' : kind] || SPEC.res;
  const cc = [core[0] + core[2]/2, core[1] + core[3]/2];
  for (const R of f.rects) {
    const hor = R[2] >= R[3], L = hor ? R[2] : R[3], T = hor ? R[3] : R[2];
    const inR = cc[0] >= R[0] - 0.01 && cc[0] <= R[0] + R[2] + 0.01 && cc[1] >= R[1] - 0.01 && cc[1] <= R[1] + R[3] + 0.01;
    if (kind === 'anx') { out.push({type:'annex', rect:R, area:R[2]*R[3], label:LBL.annex, en:EN.annex, sub:[]}); continue; }
    // الـ core بياخد جزء من شريط واحد بس، والممر بيعدّي جنبه
    let strips, corr = null;   // strip: [v0, depth, facadeHigh]
    if (T >= sp.corrD && sp.corr) { const c = sp.corr, h = (T - c) / 2; strips = [[0, h, false], [h + c, h, true]]; corr = [h, c]; }
    else if (T >= 9 && sp.corrS) { const c = sp.corrS; strips = [[0, T - c, false]]; corr = [T - c, c]; }
    else strips = [[0, T, false]];
    let coreSeg = null, coreStrip = strips.length - 1;
    if (inR) {
      const cu = (hor ? cc[0] - R[0] : cc[1] - R[1]), cl = Math.min(sp.coreL, L * 0.4), a = Math.max(0, Math.min(L - cl, cu - cl/2));
      coreSeg = [a, a + cl];
      const [v0, ds] = strips[coreStrip];
      out.push({type:'core', rect: toG(R, hor, a, v0, cl, ds), area: cl*ds, label:LBL.core, en:EN.core, sub:[]});
    }
    if (corr) out.push({type:'corr', rect: toG(R, hor, 0, corr[0], L, corr[1]), area: L*corr[1], label:LBL.corr, en:EN.corr, sub:[]});
    const jobs = [];
    strips.forEach((st, k) => { if (coreSeg && k === coreStrip) { jobs.push([0, coreSeg[0], ...st]); jobs.push([coreSeg[1], L, ...st]); } else jobs.push([0, L, ...st]); });
    for (const [a, b, v0, ds, hi] of jobs) {
      if (b - a < 1) continue;
      if (isGround && kind === 'hotel') {   // أرضي الفندق: استقبال ومطعم
        if (b - a > 1) out.push({type: hi ? 'rest' : 'recep', rect: toG(R, hor, a, v0, b - a, ds), area:(b-a)*ds, label: hi ? LBL.rest : LBL.recep, en: hi ? EN.rest : EN.recep, sub:[]});
        continue;
      }
      if (isGround && kind === 'res' && coreSeg && b === coreSeg[0] && b - a > 4) {   // لوبي جنب الـ core
        const lw = Math.min(6, b - a);
        out.push({type:'lobby', rect: toG(R, hor, b - lw, v0, lw, ds), area: lw*ds, label:LBL.lobby, en:EN.lobby, sub:[]});
        fillStrip(out, R, hor, a, b - lw, v0, ds, hi, kind, ctx);
        continue;
      }
      fillStrip(out, R, hor, a, b, v0, ds, hi, kind, ctx);
    }
  }
  return out;
}

/* ============ ألوان الفراغات (المخطط والتقرير) ============ */
const FILL = {u1:'#f3e3c3', u2:'#e9cf9f', u3:'#ddb978', room:'#e7dcf2', suite:'#d5c2ea', shop:'#f6c6dc', office:'#cfe6f0', lobby:'#fff4d6', core:'#3a4a54', corr:'#f2f2ec', annex:'#f6efe0', rest:'#fde2cf', recep:'#fff0c9', store:'#e6e6e6', villa:'#f3e3c3'};

window.Plan = {setHotel: c => { SPEC.hotel.room = c.room; SPEC.hotel.suite = c.suite; }, resetHotel: () => { HK.k = 0; }, layout, FILL, LBL};
})();
