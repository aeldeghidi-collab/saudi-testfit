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
    } else if (/^u\d$/.test(n.t) && wet > 0 && dl > 3) {
      const beds = n.beds || 1, lw = Math.max(3.5, w * (beds === 1 ? 0.5 : 0.38)), bw = (w - lw) / beds;
      sp2.sub.push({rect: toG(R, hor, u, vWet, w * 0.55, wet), label:T("مطبخ")});
      sp2.sub.push({rect: toG(R, hor, u + w * 0.55, vWet, w * 0.45, wet), label:T("حمام")});
      sp2.sub.push({rect: toG(R, hor, u, vLiv, lw, dl), label:T("معيشة")});
      for (let b = 0; b < beds; b++) sp2.sub.push({rect: toG(R, hor, u + lw + b*bw, vLiv, bw, dl), label:T("نوم ") + (b+1)});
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

/* ============ رسم المخطط SVG ============ */
const FILL = {u1:'#f3e3c3', u2:'#e9cf9f', u3:'#ddb978', room:'#e7dcf2', suite:'#d5c2ea', shop:'#f6c6dc', office:'#cfe6f0', lobby:'#fff4d6', core:'#3a4a54', corr:'#f2f2ec', annex:'#f6efe0', rest:'#fde2cf', recep:'#fff0c9', store:'#e6e6e6', villa:'#f3e3c3'};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f1 = v => (Math.round(v*10)/10).toString();

function svg(spaces, I, title, opt = {}){
  const W = +I.W, D = +I.D, m = 6;
  const r = (x) => x.toFixed(2);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-m} ${-m-4} ${W + 2*m} ${D + 2*m + 8}" font-family="IBM Plex Sans Arabic, Arial" class="plan">`;
  s += `<rect x="${-m}" y="${-m-4}" width="${W+2*m}" height="${D+2*m+8}" fill="#fff"/>`;
  // الشارع
  s += T`<rect x="${-m}" y="${-m-4}" width="${W+2*m}" height="${m+4}" fill="#e4e6e8"/><text x="${W/2}" y="-2" font-size="1.4" text-anchor="middle" fill="#6b7177">شارع ${esc(I.street)} م</text>`;
  s += `<rect x="0" y="0" width="${W}" height="${D}" fill="none" stroke="#13242e" stroke-width="0.12" stroke-dasharray="0.8 0.3"/>`;
  s += `<rect x="${r(I.x0)}" y="${r(I.z0)}" width="${r(I.bw)}" height="${r(I.bd)}" fill="none" stroke="#d6127e" stroke-width="0.08" stroke-dasharray="0.5 0.3"/>`;
  for (const p of spaces) {
    const [x,z,w,d] = p.rect;
    s += `<rect x="${r(x)}" y="${r(z)}" width="${r(w)}" height="${r(d)}" fill="${FILL[p.type]||'#eee'}" stroke="#13242e" stroke-width="${p.type === 'corr' ? 0.05 : 0.14}"/>`;
    for (const q of p.sub) { const [a,b,c,e] = q.rect; s += `<rect x="${r(a)}" y="${r(b)}" width="${r(c)}" height="${r(e)}" fill="none" stroke="#13242e" stroke-width="0.05"/>`;
      if (opt.rooms && c > 1.8 && e > 1.5) s += `<text x="${r(a+c/2)}" y="${r(b+e/2)}" font-size="${Math.min(0.55, c/5)}" text-anchor="middle" dominant-baseline="middle" fill="#5b6b73">${esc(q.label)}</text>`; }
    const lab = (w < 7 && SHORT[p.type]) ? SHORT[p.type] : p.label;
    const fs = Math.min(0.9, w / (lab.length * 0.62 + 1), d / 2.5), cx = x + w/2, cz = z + d/2;
    if (p.type !== 'corr' && fs > 0.25) {
      const light = p.type === 'core';
      const yOff = p.sub.length ? -d*0.18 : 0;
      s += `<text x="${r(cx)}" y="${r(cz + yOff)}" font-size="${r(fs)}" text-anchor="middle" font-weight="700" fill="${light ? '#fff' : '#13242e'}">${esc(lab)}</text>`;
      s += T`<text x="${r(cx)}" y="${r(cz + yOff + fs*1.2)}" font-size="${r(fs*0.8)}" text-anchor="middle" fill="${light ? '#cfd8dc' : '#5b6b73'}">${f1(p.area)} م²</text>`;
    }
  }
  // أبعاد الأرض
  const dim = (x1, y1, x2, y2, t, vert) => {
    let o = `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="#a8551b" stroke-width="0.06"/>`;
    o += vert ? `<line x1="${r(x1-0.4)}" y1="${r(y1)}" x2="${r(x1+0.4)}" y2="${r(y1)}" stroke="#a8551b" stroke-width="0.06"/><line x1="${r(x2-0.4)}" y1="${r(y2)}" x2="${r(x2+0.4)}" y2="${r(y2)}" stroke="#a8551b" stroke-width="0.06"/>`
              : `<line x1="${r(x1)}" y1="${r(y1-0.4)}" x2="${r(x1)}" y2="${r(y1+0.4)}" stroke="#a8551b" stroke-width="0.06"/><line x1="${r(x2)}" y1="${r(y2-0.4)}" x2="${r(x2)}" y2="${r(y2+0.4)}" stroke="#a8551b" stroke-width="0.06"/>`;
    const tx = (x1+x2)/2, ty = (y1+y2)/2;
    o += `<text x="${r(tx)}" y="${r(ty)}" font-size="0.9" fill="#a8551b" text-anchor="middle" ${vert ? `transform="rotate(-90 ${r(tx)} ${r(ty)})" dy="-0.3"` : 'dy="-0.3"'}>${t}</text>`;
    return o;
  };
  s += dim(0, D + 2, W, D + 2, f1(W) + T(" م"), false) + dim(W + 2, 0, W + 2, D, f1(D) + T(" م"), true);
  // سهم الشمال (افتراضي لفوق) ومقياس الرسم
  s += `<g transform="translate(${r(-m+2)} ${r(D+m-1)})"><polygon points="0,-2 0.7,0 -0.7,0" fill="#13242e"/><text x="0" y="1.2" font-size="0.9" text-anchor="middle">${T("ش")}</text></g>`;
  s += T`<g transform="translate(${r(W-10)} ${r(D+m)})">${[0,1,2,3,4].map(i => `<rect x="${i*2}" y="-0.5" width="2" height="0.5" fill="${i%2?'#fff':'#13242e'}" stroke="#13242e" stroke-width="0.05"/>`).join('')}<text x="0" y="-0.8" font-size="0.7">0</text><text x="10" y="-0.8" font-size="0.7" text-anchor="end">10 م</text></g>`;
  s += `<text x="${r(W/2)}" y="${r(D+m+2.5)}" font-size="1.1" text-anchor="middle" font-weight="700" fill="#13242e">${esc(title)}</text>`;
  return s + '</svg>';
}

/* ============ تصدير DXF (R12) للأوتوكاد ============ */
function dxf(floors, I){
  const L = [];
  const add = (...a) => L.push(...a);
  const line = (lay, x1, y1, x2, y2) => add('0','LINE','8',lay,'10',x1.toFixed(3),'20',(-y1).toFixed(3),'30','0','11',x2.toFixed(3),'21',(-y2).toFixed(3),'31','0');
  const rect = (lay, [x,z,w,d], dx) => { x += dx; line(lay,x,z,x+w,z); line(lay,x+w,z,x+w,z+d); line(lay,x+w,z+d,x,z+d); line(lay,x,z+d,x,z); };
  const text = (lay, x, y, h, t) => add('0','TEXT','8',lay,'10',x.toFixed(3),'20',(-y).toFixed(3),'30','0','40',h.toFixed(2),'1',t,'72','1','11',x.toFixed(3),'21',(-y).toFixed(3),'31','0');
  add('0','SECTION','2','ENTITIES');
  floors.forEach((fl, k) => {
    const dx = k * (+I.W + 15);   // كل دور جنب التاني
    rect('PLOT', [0, 0, +I.W, +I.D], dx);
    rect('SETBACK', [I.x0, I.z0, I.bw, I.bd], dx);
    text('TEXT', dx + I.W/2, I.D + 4, 1.2, fl.name);
    for (const p of fl.spaces) {
      rect(p.type === 'core' ? 'CORE' : p.type === 'corr' ? 'CORRIDOR' : 'WALL', p.rect, dx);
      for (const q of p.sub) rect('ROOM', q.rect, dx);
      const [x,z,w,d] = p.rect;
      if (p.type !== 'corr' && w > 2) text('TEXT', dx + x + w/2, z + d/2, Math.min(0.6, w/6), `${p.en} ${p.area.toFixed(1)}m2`);
    }
  });
  add('0','ENDSEC','0','EOF');
  return L.join('\n');
}

window.Plan = {setHotel: c => { SPEC.hotel.room = c.room; SPEC.hotel.suite = c.suite; }, resetHotel: () => { HK.k = 0; }, layout, svg, dxf, FILL, LBL};
})();
