/* ============ مولّد المخطط: يقسم كل دور لـ core وممرات ووحدات وغرف ============
   كل المقاسات بالمتر. الإحداثيات: x على الواجهة، z للعمق (الشارع عند z = 0). */
(function(){
const SPEC = {
  res:   {corrD:15, corr:1.8, corrS:1.5, minW:5.5, wet:2.6, coreL:7},
  hotel: {corrD:13, corr:1.8, corrS:1.6, minW:3.2, wet:2.4, coreL:8, room:30, suite:48},
  off:   {corrD:16, corr:2.0, corrS:1.8, minW:6, wet:0, coreL:8, unit:120},
  ret:   {corrD:99, corr:0, corrS:0, minW:4.5, wet:0, coreL:7, unit:60}
};
const HK = {k:0}, MK = {k:0};   // MK: مكان الطابور بتاع أنواع الشقق على مستوى المبنى كله، علشان النسب تتوزع صح بين الأجنحة   // عداد الغرف على مستوى المبنى كله: جناح كل 9 غرف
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
  // جزء صغير قوي مايكفيش شقة: بيبقى خدمات (تكييف، كهربا، تخزين) بدل شقة مساحتها غلط
  if (ctx.mix && !/hotel|off|ret/.test(kind) && L * ds < 0.6 * Math.min(...ctx.mix.map(m => m.a))) { out.push({type:'store', rect: toG(R, hor, u0, v0, L, ds), area: L * ds, label:LBL.store, en:EN.store, sub:[]}); return; }
  // الوحدات بمساحتها المستهدفة: بنختار العدد اللي يخلي فرق المساحة أقل حاجة، وبنوزع الفرق على الكل بالتساوي
  const seq = []; let tot = 0;
  while (tot < L * ds - 0.01 && seq.length < 200) { const n = next(); seq.push(n); tot += Math.max(sp.minW * ds, n.a); }
  const fitN = k => { const t = seq.slice(0, k).reduce((s2, n) => s2 + Math.max(sp.minW * ds, n.a), 0); return t ? L * ds / t : 9; };
  let N = seq.length; if (N > 1 && Math.abs(fitN(N - 1) - 1) < Math.abs(fitN(N) - 1)) N--;
  if (ctx.seq && !/hotel|off|ret/.test(kind)) ctx.k -= seq.length - N;   // الشقة اللي ماتحطتش ترجع للطابور علشان توزيع الأنواع يفضل زي المطلوب
  // لو الفرق لسه أكتر من 10%: نبدّل نوع شقة أو اتنين بنوع تاني من الخليط لحد ما المساحات تقرب من المستهدف
  if (ctx.mix && ctx.mix.length > 1 && !/hotel|off|ret/.test(kind)) for (let it = 0; it < 2 && Math.abs(fitN(N) - 1) > 0.25; it++) {
    let best = null;
    for (let i = 0; i < N; i++) for (const m of ctx.mix) { const old = seq[i]; seq[i] = {t:m.t, a:m.a, beds:m.beds}; const e = Math.abs(fitN(N) - 1); if (!best || e < best[0]) best = [e, i, seq[i]]; seq[i] = old; }
    if (best && best[0] < Math.abs(fitN(N) - 1)) seq[best[1]] = best[2]; else break;
  }
  const f = fitN(N), placed = []; let u = u0;
  for (const n of seq.slice(0, N)) { const w = Math.max(sp.minW * ds, n.a) * f / ds; placed.push({n, u, w}); u += w; }
  for (const {n, u, w} of placed) {
    if (/^u\d$/.test(n.t) && Math.abs(w * ds - n.a) > n.a * 0.35) { const a = w * ds, best = ctx.mix.reduce((b, m) => Math.abs(m.a - a) < Math.abs(b.a - a) ? m : b); n.t = best.t; n.beds = best.beds; }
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
      // العمق: صف غرف على الواجهة (df) + ممر داخلي لو الشقة عميقة + صف خدمات ناحية ممر الدور (db)
      let db, df, dh = 0;
      if (ds - 3.2 <= 4.8) { db = Math.max(2.6, Math.min(3.2, ds * 0.4)); df = ds - db; }
      else { db = 3.2; df = 4.6; dh = ds - db - df; }
      const vB = facadeHigh ? v0 : v0 + ds - db, vH = facadeHigh ? v0 + db : v0 + df, vF = facadeHigh ? v0 + db + dh : v0;
      // صف الخدمات: مطبخ ~9–10 م²، حمام ~4.5 م² (عرض 1.7 م على الأقل)، والباقي مدخل
      let bw = Array.from({length: baths}, (_, b) => Math.max(1.7, (b ? 4 : 4.8) / db)), kw = Math.max(2.4, Math.min(4, (beds >= 3 ? 11 : beds === 2 ? 10 : 8) / db));
      const sumB = () => bw.reduce((x, y) => x + y, 0);
      if (w - kw - sumB() < 1.4 && bw.length > 1) bw.pop();
      if (w - kw - sumB() < 1.4) kw = Math.max(2.1, w - sumB() - 1.4);
      let ew = Math.max(0, w - kw - sumB()), sw = 0;
      if (ew < 1.2) { kw += ew; ew = 0; }
      if (ew > 3.6) { sw = ew - 2; ew = 2; }   // صف خدمات طويل: مدخل 2 م والباقي مخزن/غسيل

      let uu = u;
      const put = (ww, label) => { if (ww > 0.3) sp2.sub.push({rect: toG(R, hor, uu, vB, ww, db), label}); uu += ww; };
      put(kw, T("مطبخ")); put(ew, T("مدخل")); { const k = Math.max(1, Math.round(sw / 2.8)); for (let i = 0; i < k; i++) put(sw / k, i % 2 ? T("غسيل") : T("مخزن")); } for (const x of bw) put(x, T("حمام"));
      if (dh > 0.3) sp2.sub.push({rect: toG(R, hor, u, vH, w, dh), label: dh >= 2.4 ? T("صالة") : T("ممر")});
      const hall = sp2.sub[sp2.sub.length - 1];
      // صف الواجهة: غرف النوم بمساحتها المستهدفة، والمعيشة بتاخد الباقي (ولو الباقي كبير قوي بنفصل سفرة)
      const bedA = [[14], [15, 12], [16, 13, 12]][Math.min(3, beds) - 1];
      let bws = bedA.map(x => x / df), lw = w - bws.reduce((x, y) => x + y, 0);
      const livMin = Math.max(2.9, (beds >= 2 ? 14 : 12) / df);
      let livIn = false;
      let xtra = 0;
      if (lw < livMin && dh >= 2.4) { livIn = true; if (lw >= 2.4) xtra = lw; else { const k = w / bws.reduce((x, y) => x + y, 0); bws = bws.map(x => x * k); } lw = 0; }   // شقة ضيقة وعميقة: النوم على الواجهة والمعيشة في الصالة
      else if (lw < livMin) { const k = Math.max(0.6, (w - livMin) / bws.reduce((x, y) => x + y, 0)); bws = bws.map(x => x * k); lw = w - bws.reduce((x, y) => x + y, 0); }
      const fr = [];
      if (livIn && dh > 0.3) {   // معيشة في الصالة بنسبة معقولة، والباقي سفرة أو ممر
        const lv = Math.min(w, dh * 1.7), rest = w - lv, [hx, hz, hw, hd] = hall.rect;
        hall.label = T("معيشة");
        if (rest >= 1) { hall.rect = toG(R, hor, u, vH, lv, dh); sp2.sub.push({rect: toG(R, hor, u + lv, vH, rest, dh), label: rest * dh >= 8 && rest >= 2.6 ? T("سفرة") : T("ممر")}); }
      }
      if (livIn) {} else if (lw > 2 * df && lw - df * 1.3 >= 2.8) fr.push([T("معيشة"), df * 1.3], [T("سفرة"), lw - df * 1.3]); else fr.push([T("معيشة"), lw]);
      bws.forEach((x, b2) => fr.push([T("نوم ") + (b2 + 1), x]));
      if (xtra) fr.push([T("سفرة"), xtra]);
      let xx = u; for (const [label, ww] of fr) { if (ww > 0.3) sp2.sub.push({rect: toG(R, hor, xx, vF, ww, df), label}); xx += ww; }
    }
    out.push(sp2);
  }
}

/* f: الدور، core: [x,z,w,d] للـ core، kind: res/hotel/off/ret/anx، mix: [{t,a,p,beds}] */
function layout(f, core, kind, mix, isGround){
  const out = [], ctx = {k: MK.k, seq: mixSeq(mix), mix};
  const sp = SPEC[kind === 'anx' ? 'res' : kind] || SPEC.res;
  // core واحد أو أكتر (مبنى كبير بيلف على الأرض محتاج كذا سلم): كل جزء بياخد الـ core اللي جواه
  const CS = Array.isArray(core[0]) ? core : [core], ctr = c => [c[0] + c[2]/2, c[1] + c[3]/2];
  for (const R of f.rects) {
    const hor = R[2] >= R[3], L = hor ? R[2] : R[3], T = hor ? R[3] : R[2];
    const hit = CS.map(ctr).find(c => c[0] >= R[0] - 0.01 && c[0] <= R[0] + R[2] + 0.01 && c[1] >= R[1] - 0.01 && c[1] <= R[1] + R[3] + 0.01), cc = hit || [-1e9, -1e9], inR = !!hit;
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
  MK.k = ctx.k;
  return out;
}

/* ============ ألوان الفراغات (المخطط والتقرير) ============ */
const FILL = {u1:'#f3e3c3', u2:'#e9cf9f', u3:'#ddb978', room:'#e7dcf2', suite:'#d5c2ea', shop:'#f6c6dc', office:'#cfe6f0', lobby:'#fff4d6', core:'#3a4a54', corr:'#f2f2ec', annex:'#f6efe0', rest:'#fde2cf', recep:'#fff0c9', store:'#e6e6e6', villa:'#f3e3c3'};

window.Plan = {setHotel: c => { SPEC.hotel.room = c.room; SPEC.hotel.suite = c.suite; }, resetHotel: () => { HK.k = 0; MK.k = 0; }, layout, FILL, LBL};
})();
