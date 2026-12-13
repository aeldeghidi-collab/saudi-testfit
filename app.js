{
/* ============ الاشتراطات: ملف config لكل مدينة ============
   كل قاعدة ليها مصدر (SRC) ودرجة توثيق:
   ok  = من مستند رسمي اتقرا فعلاً
   old = رسمي بس قديم، ممكن يكون اتعدّل
   news = من خبر أو منشور، مش من المستند الرسمي
   est = تقدير مؤقت، مالقيناش مصدر
   الأمانة ونظام البناء في كروكي القطعة (بلدي) ليهم الأولوية على أي رقم هنا. */
const SRC = {
  momah: {t:'اشتراطات إنشاء المباني السكنية، وزارة البلديات والإسكان، قرار 4500943139/1 لسنة 1446هـ (2024)', u:'https://momah.gov.sa/sites/default/files/2024-07/ashtratat%20a%27nsha%20almbany%20alsknyt%20almnshwrt%20%60ly%20mwq%60%20alwzart%20.pdf', s:'ok'},
  ryd3036: {t:'ضوابط شوارع 30–36 م، الهيئة العليا لتطوير الرياض (2014، منقول في منتدى)', u:'https://hawamer.com/vb/hawamer1439462', s:'news'},
  mdn2015: {t:'نظام تعدد الأدوار في المدينة المنورة، جريدة المدينة 2015', u:'https://www.al-madina.com/article/413124', s:'old'},
  mdn2024: {t:'أمانة المدينة: 5 أدوار داخل الدائري الثاني وحتى 9 بشروط (منشور يناير 2024)', u:'https://x.com/modern_11/status/1742482453732761847', s:'news'},
  jed2010: {t:'أمانة جدة: 4 أدوار للعمائر ودورين وملحق للفلل، جريدة المدينة 2010', u:'https://www.al-madina.com/article/37248', s:'old'},
  jed1446: {t:'وثيقة أنظمة وضوابط البناء للمخطط المحلي لجدة 1446 (ماقدرناش نفتحها، لازم تتراجع)', u:'https://www.jeddah.gov.sa/Business/LocalPlanning/Document/index.php', s:'est'},
  est: {t:'تقدير مؤقت، مفيش مصدر رسمي متاح', u:'', s:'est'}
};
/* القيم الوطنية (momah) هي الحد الأدنى في كل المدن.
   covG = نسبة الدور الأرضي، cov = نسبة الأدوار المتكررة، annex = الملحق كنسبة من الدور اللي تحته.
   front: r × عرض الشارع وبحد أدنى min، ولو الشارع ≥ 30 م يبقى min30.
   side/rear: للجار، و side6 لو المبنى أكتر من 5 أدوار. sideSt: الارتداد من شارع جانبي. */
const BASE = {
  villa:  {label:'فيلا سكنية', minStreet:0, floors:[[0,2]], covG:0.75, cov:0.75, annex:0.70, maxH:14,
           front:{r:0.2,min:3,min30:6}, side:2, side6:2, rear:2, sideSt:{r:0.2,min:2},
           park:{unit:2}, eff:0.85, hRatio:1,
           src:{hRatio:'est', cov:'momah', front:'momah', floors:'momah', maxH:'momah', annex:'momah', park:'momah', side:'momah'}},
  apt:    {label:'عمارة سكنية (شقق)', minStreet:0, floors:[[0,3]], covG:0.65, cov:0.75, annex:0.70, maxH:0,
           front:{r:0.2,min:3,min30:6}, side:2, side6:3, rear:2, sideSt:{r:0.2,min:2},
           park:{unit:1.5}, eff:0.80, hRatio:1.5,
           src:{hRatio:'est', cov:'momah', front:'momah', floors:'est', maxH:'momah', annex:'momah', park:'momah', side:'momah'}},
  mixed:  {label:'تجاري سكني', minStreet:30, floors:[[30,4],[36,5],[40,6],[60,8]], covG:0.65, cov:0.75, annex:0.70, maxH:0,
           front:{r:0.2,min:6,min30:6}, side:2, side6:3, rear:2, sideSt:{r:0.2,min:2},
           park:{unit:1.5, retail:45, shop:1}, eff:0.80, hRatio:1.5,
           src:{hRatio:'est', cov:'momah', front:'est', floors:'est', maxH:'est', annex:'momah', park:'momah', side:'momah', minStreet:'est'}},
  office: {label:'مكتبي', minStreet:30, floors:[[30,4],[36,5],[40,6],[60,8]], covG:0.65, cov:0.75, annex:0, maxH:0,
           front:{r:0.2,min:6,min30:6}, side:2, side6:3, rear:2, sideSt:{r:0.2,min:2},
           park:{office:45, retail:45, shop:1}, eff:0.82, hRatio:1.5,
           src:{hRatio:'est', cov:'momah', front:'est', floors:'est', maxH:'est', park:'momah', side:'momah', minStreet:'est'}}
};
const clone = o => JSON.parse(JSON.stringify(o));
function city(name, note, patch){ const u = clone(BASE); for (const k in patch) { const p = patch[k]; if (p.src) { Object.assign(u[k].src, p.src); delete p.src; } Object.assign(u[k], p); } return {name, note, uses:u}; }
const CITIES = {
  riyadh: city('الرياض', 'أمانة الرياض بتحدد الأدوار من "نظام البناء" في كروكي كل قطعة (أكواد T2.1 لـ T5.2). الأرقام هنا حدود عامة.', {
    apt:{floors:[[0,3]], src:{floors:'ryd3036'}}   // 3.5 دور = أرضي + 2 + ملحق، على شوارع 30–36 م
  }),
  jeddah: city('جدة', 'وثيقة المخطط المحلي 1446 هي المرجع، وماقدرناش نوصل لنصها. الأدوار هنا من مصدر 2010.', {
    villa:{src:{floors:'momah'}},
    apt:{floors:[[0,4]], src:{floors:'jed2010'}},
    mixed:{src:{floors:'jed1446', minStreet:'jed1446'}},
    office:{src:{floors:'jed1446', minStreet:'jed1446'}}
  }),
  madinah: city('المدينة المنورة', 'الأرقام لنطاق داخل الدائري الثاني. المناطق التانية ليها أدوار أقل، وحول الحرم ليه نظام خاص.', {
    apt:{floors:[[0,5]], bonus:{area:800, front:20, street:20, floors:9, cov:0.50}, src:{floors:'mdn2024', bonus:'mdn2024'}},
    mixed:{minStreet:30, src:{minStreet:'mdn2015'}}
  })
};
const USE = {
  res:{name:'سكني', color:0xe9c896, css:'#e9c896', h:3.3},
  ret:{name:'تجاري', color:0xd6127e, css:'#d6127e', h:5.0},
  off:{name:'مكاتب', color:0x5aa9c9, css:'#5aa9c9', h:3.8},
  anx:{name:'ملحق علوي', color:0xf6e7c8, css:'#f6e7c8', h:3.3}
};

/* ============ الحالة ============ */
const $ = id => document.getElementById(id);
const DEF = {city:'riyadh', use:'apt', W:25, D:30, street:20, corner:false, street2:15, floors:0, trade:false, extra:2, util:100, wing:12, court:15, fh:3.3, m1:30, s1:70, m2:50, s2:110, m3:20, s3:150, cost:2200, bcost:2800, land:3500, pRes:6500, pRet:9000, pOff:7000, lat:'24.7136', lng:'46.6753', district:'', ov2:{}};
let S = clone(DEF);
try { const s = JSON.parse(localStorage.getItem('tf-state')||'null'); if (s) S = Object.assign(S, s); } catch(e){}
let options = [], sel = 0;

function rules(){
  const r = clone(CITIES[S.city].uses[S.use]);
  const o = (S.ov2[S.city]||{})[S.use]; if (o) { Object.assign(r, o); r.edited = true; }
  return r;
}
function bonusOk(r){ const b = r.bonus; return !!b && S.W*S.D >= b.area && +S.W >= b.front && +S.street >= b.street; }
function maxFloors(r){ let f = 0; for (const [w,n] of r.floors) if (S.street >= w) f = n; if (bonusOk(r)) f = Math.max(f, r.bonus.floors); return f; }
function frontSb(r, w){ return w >= 30 ? Math.max(r.front.min30, r.front.min) : Math.max(r.front.min, w * r.front.r); }
function stSb(r, w){ return Math.max(r.sideSt.min, w * r.sideSt.r); }

/* ============ محرك التوليد ============ */
const area = rs => rs.reduce((a,[,,w,d]) => a + w*d, 0);
function ring(x,z,w,d,cw,cd){ const t=(d-cd)/2, s=(w-cw)/2; return [[x,z,w,t],[x,z+d-t,w,t],[x,z+t,s,cd],[x+w-s,z+t,s,cd]]; }

function generate(){
  const r = rules(), W = +S.W, D = +S.D, plot = W*D, util = Math.min(1, Math.max(0.3, S.util/100));
  const mf = maxFloors(r), baseN = S.floors > 0 ? +S.floors : (mf || r.floors[0][1]);
  const bonus = bonusOk(r) && baseN > (r.floors.filter(([w]) => S.street >= w).pop()||[0,0])[1];
  if (bonus) r.cov = r.covG = Math.min(r.cov, r.bonus.cov);   // الأدوار الزيادة بشرط نسبة بناء أقل
  // التعلية مقابل المساحة: نفس الـ GFA بتاع الأدوار المسموحة، بس على أدوار أكتر ومساحة دور أقل
  const trade = !!S.trade && S.use !== 'villa';
  const typH = S.use === 'office' ? USE.off.h : +S.fh, gH = (S.use === 'mixed' || S.use === 'office') ? USE.ret.h : +S.fh;
  const wideSt = S.corner ? Math.max(+S.street, +S.street2) : +S.street;
  const Hmax = wideSt * r.hRatio;
  const nMaxH = Math.max(1, 1 + Math.floor((Hmax - gH - (r.annex ? +S.fh : 0)) / typH));
  const nF = trade ? baseN + Math.max(0, +S.extra) : baseN;
  const side = nF > 5 ? r.side6 : r.side;
  const fs = frontSb(r, +S.street), sl = S.corner ? Math.max(side, stSb(r, +S.street2)) : side;
  const x0 = sl, z0 = fs, bw = W - sl - side, bd = D - fs - r.rear;
  const capG = r.covG * plot * util, capStd = r.cov * plot * util;
  const budget = capG + Math.max(0, baseN - 1) * capStd;
  const cap = trade && nF > 1 ? Math.min(capStd, (budget - capG) / (nF - 1)) : capStd;
  const allowedN = trade ? Math.max(mf, nMaxH) : mf;
  const info = {r, plot, fs, sl, side, x0, z0, bw, bd, cap, capG, capStd, budget, mf, nF, baseN, allowedN, bonus, trade, Hmax, nMaxH, typH, gH, blocked: +S.street < r.minStreet};
  if (bw < 6 || bd < 6) return {info, opts:[]};
  const G = shapes(info, capG), U = shapes(info, cap), out = [];
  for (const k in U) out.push({name:k, desc:U[k].desc, upper:U[k].rects, ground:(G[k] || U[k]).rects});
  if (trade || S.use === 'mixed' || S.use === 'office') {   // منصة + برج
    const d = Math.min(bd, capG / bw), k = Math.sqrt(Math.min(cap, bw*d) / (bw*d)), tw = bw*k, td = d*k;
    out.push({name:'منصة + برج', desc: trade ? 'أرضي كامل وفوقه برج نحيف: نفس المساحة على ارتفاع أكبر.' : 'دور أرضي كامل وفوقه برج أصغر بارتداد.', ground:[[x0,z0,bw,d]], upper:[[x0+(bw-tw)/2, z0+(d-td)/2, tw, td]]});
  }
  return {info, opts: out.map(o => build(o, info))};
}

// الأشكال لمساحة دور معينة (cap)
function shapes(I, cap){
  const {x0, z0, bw, bd} = I, out = {}, wing = Math.max(6, +S.wing || 12);
  const add = (k, desc, rects) => { if (rects.every(([,,w,d]) => w >= 4 && d >= 4)) out[k] = {desc, rects}; };
  { const d = Math.min(bd, cap / bw); add('بلوك واحد', 'مستطيل واحد على الواجهة بأقصى مساحة.', [[x0,z0,bw,d]]); }
  { const full = bw*bd, courtA = Math.max(full - cap, full*(+S.court||15)/100, 36), k = Math.sqrt(Math.min(0.9, courtA/full)), cw = bw*k, cd = bd*k;
    if ((bw-cw)/2 >= 6 && (bd-cd)/2 >= 6) add('فناء داخلي', 'حلقة حوالين فناء في النص: إضاءة وتهوية لكل الشقق.', ring(x0,z0,bw,bd,cw,cd)); }
  { const wd = Math.min(wing, bw/3);
    if (bw >= 2*wd + 6) { const L = Math.min(bd - wd, (cap - bw*wd) / (2*wd));
      if (L >= 6) add('شكل U', 'واجهة كاملة وجناحين لورا، والفناء مفتوح على الخلف.', [[x0,z0,bw,wd],[x0,z0+wd,wd,L],[x0+bw-wd,z0+wd,wd,L]]); } }
  { const wd = Math.min(wing, bw/2.2);
    if (bw >= wd + 6) { const L = Math.min(bd - wd, (cap - bw*wd) / wd);
      if (L >= 6) add('شكل L', 'واجهة على الشارع وجناح جانبي، ومساحة مفتوحة كبيرة.', [[x0,z0,bw,wd],[x0,z0+wd,wd,L]]); } }
  { const gap = Math.max(6, Math.min(10, bd*0.2)); let d = Math.min(wing + 2, (bd-gap)/2);
    if (d >= 8) { d = Math.min(d, cap/(2*bw));
      if (d >= 6) add('بلوكين', 'مبنيين على الواجهة والخلف بينهم ممر مفتوح.', [[x0,z0,bw,d],[x0,z0+bd-d,bw,d]]); } }
  return out;
}

// لو المساحة أكبر من المسموح، نقصّر عمق كل جزء من الخلف بنفس النسبة
function trim(rs, cap){ const a = area(rs); if (a <= cap + 0.01) return rs; const k = cap / a; return rs.map(([x,z,w,d]) => [x, z, w, d*k]); }

const MIX = [['m1','s1','غرفة'],['m2','s2','غرفتين'],['m3','s3','3 غرف']];
function unitMix(nsa){
  const ps = MIX.map(([m]) => Math.max(0, +S[m]||0)), tot = ps.reduce((a,b) => a+b, 0) || 1;
  const avg = MIX.reduce((a,[m,sz],i) => a + ps[i]/tot * Math.max(25, +S[sz]||100), 0);
  const n = Math.floor(nsa / avg);
  const raw = ps.map(p => n * p / tot), cnt = raw.map(Math.floor);
  let left = n - cnt.reduce((a,b) => a+b, 0);
  raw.map((v,i) => [v - cnt[i], i]).sort((a,b) => b[0]-a[0]).forEach(([,i]) => { if (left > 0) { cnt[i]++; left--; } });
  return {n, avg, cnt};
}

function build(o, I){
  const r = I.r, floors = [];
  let elev = 0;
  for (let i = 0; i < I.nF; i++) {
    let use = 'res';
    if (S.use === 'mixed') use = i === 0 ? 'ret' : 'res';
    if (S.use === 'office') use = i === 0 ? 'ret' : 'off';
    const rects = i === 0 ? trim(o.ground, I.capG) : trim(o.upper, I.cap);
    const h = i === 0 ? I.gH : (use === 'res' ? +S.fh : USE[use].h);
    floors.push({i, use, rects, h, elev, a: area(rects)});
    elev += h;
  }
  if (r.annex > 0 && I.nF > 0) {   // ملحق علوي على الجزء الخلفي من آخر دور، بارتداد 1.5 م من الشارع
    const top = floors[floors.length-1].rects, tA = area(top), target = tA * r.annex;
    const big = top.reduce((a,b) => a[2]*a[3] >= b[2]*b[3] ? a : b);
    const [x,z,w,d] = big; const nd = Math.min(d - 1.5, target / w);
    if (nd > 3) { floors.push({i: I.nF, use:'anx', rects:[[x, z + d - nd, w, nd]], h: +S.fh, elev, a: w*nd}); elev += +S.fh; }
  }
  // الـ core: سلم + أسانسير في نص أكبر جزء
  const big0 = (floors[1] || floors[0]).rects.reduce((a,b) => a[2]*a[3] >= b[2]*b[3] ? a : b);
  const cw = Math.min(7, big0[2]*0.4), cd = Math.min(5, big0[3]*0.45);
  const core = [big0[0] + (big0[2]-cw)/2, big0[1] + (big0[3]-cd)/2, cw, cd];
  const by = {res:0, ret:0, off:0};
  for (const f of floors) {
    by[f.use === 'anx' ? 'res' : f.use] += f.a;
    f.nsa = f.a * (f.use === 'ret' ? 0.9 : r.eff);
  }
  const foot = floors.length ? floors[0].a : 0, gfa = floors.reduce((a,f) => a + f.a, 0);
  const nsa = {res: by.res*r.eff, ret: by.ret*0.9, off: by.off*r.eff};
  const mix = S.use === 'villa' ? {n:1, avg:nsa.res, cnt:[0,0,0]} : unitMix(nsa.res);
  const units = mix.n;
  for (const f of floors) f.units = (f.use === 'res' || f.use === 'anx') && S.use !== 'villa' ? Math.floor(f.nsa / mix.avg) : 0;
  const resFloors = floors.filter(f => f.use !== 'ret').length;
  const lifts = I.nF >= 4 ? Math.max(1, Math.ceil(units / 40)) + (elev > 23 ? 1 : 0) : 0;
  const p = r.park;
  const shops = by.ret ? Math.max(1, Math.round(by.ret / 60)) : 0;   // تقدير: محل كل 60 م²
  const need = Math.ceil(Math.ceil(p.unit ? units*p.unit : 0) + (p.retail ? by.ret/p.retail : 0) + (p.shop ? shops*p.shop : 0) + (p.office ? by.off/p.office : 0));
  const surf = I.fs >= 5.5 ? Math.floor(I.bw / 2.5) : 0;
  const perB = Math.floor(I.plot * 0.85 / 30);
  const nB = S.use === 'villa' && need <= Math.max(2, surf) ? 0 : Math.ceil(Math.max(0, need - surf) / Math.max(1, perB));
  const bArea = nB * I.plot;
  const cost = gfa * S.cost + bArea * S.bcost, landC = I.plot * S.land;
  const rev = nsa.res*S.pRes + nsa.ret*S.pRet + nsa.off*S.pOff;
  const profit = rev - cost - landC;
  const typMax = Math.max(0, ...floors.filter(f => f.i > 0 && f.use !== 'anx').map(f => f.a));
  const checks = [
    ...(r.minStreet ? [{t:'عرض الشارع يسمح بالاستخدام', ok: !I.blocked, v: `أقل عرض ${r.minStreet} م`}] : []),
    {t: I.trade ? 'عدد الأدوار بالتعلية' : 'عدد الأدوار', ok: I.nF <= I.allowedN, v: `${I.nF} من ${I.allowedN} مسموح`},
    ...(I.trade ? [{t:'الارتفاع مقابل عرض الشارع', ok: elev <= I.Hmax + 0.01, v: `${elev.toFixed(1)} من ${I.Hmax.toFixed(1)} م (${r.hRatio}× الشارع)`},
                   {t:'الـ GFA مايزيدش عن الأصلي', ok: gfa - (floors.find(f => f.use === 'anx')||{a:0}).a <= I.budget + 1, v: `${n0(gfa)} م² من ${n0(I.budget)} م² + الملحق`},
                   {t:'مساحة الدور المتكرر معقولة', ok: typMax >= 120, v: `${n0(typMax)} م²`}] : []),
    {t:'نسبة بناء الأرضي', ok: foot <= r.covG * I.plot + 0.5, v: `${pct(foot/I.plot)} من ${pct(r.covG)}`},
    {t:'نسبة بناء الأدوار المتكررة', ok: typMax <= r.cov * I.plot + 0.5, v: `${pct(typMax/I.plot)} من ${pct(r.cov)}`},
    ...(r.maxH ? [{t:'أقصى ارتفاع', ok: elev <= r.maxH, v: `${elev.toFixed(1)} من ${r.maxH} م`}] : []),
    ...(S.use !== 'villa' ? [{t:'تصنيف المبنى', ok:true, v: elev > 23 ? 'فوق 23 م: مبنى مرتفع وليه اشتراطات إضافية' : 'لحد 23 م: مبنى سكني عادي'}] : []),
    {t:'المواقف', ok: nB <= 4, v: nB > 4 ? `محتاج ${nB} بدروم` : `${need} مطلوب`}
  ];
  return Object.assign({}, o, {floors, foot, gfa, by, nsa, units, mix, lifts, core, shops, need, surf, perB, nB, bArea, cost, landC, rev, profit, height: elev, far: gfa/I.plot, typMax, checks, ok: checks.every(c => c.ok)});
}

/* ============ تنسيق ============ */
const n0 = v => Math.round(v).toLocaleString('en-US');
const pct = v => Math.round(v*100) + '%';
const sar = v => (Math.abs(v) >= 1e6 ? (v/1e6).toFixed(1) + ' مليون' : n0(v)) + ' ر.س';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ============ الواجهة ============ */
function fillInputs(){
  $('city').innerHTML = Object.entries(CITIES).map(([k,c]) => `<option value="${k}">${c.name}</option>`).join('');
  $('use').innerHTML = Object.entries(BASE).map(([k,u]) => `<option value="${k}">${u.label}</option>`).join('');
  for (const k of ['city','use','lat','lng','district', ...['W','D','street','street2','floors','extra','util','wing','court','fh','m1','s1','m2','s2','m3','s3','cost','bcost','land','pRes','pRet','pOff']]) $(k).value = S[k];
  $('corner').checked = S.corner; $('trade').checked = S.trade;
}
function readInputs(){
  for (const k of ['city','use','lat','lng','district']) S[k] = $(k).value;
  for (const k of ['W','D','street','street2','floors','extra','util','wing','court','fh','m1','s1','m2','s2','m3','s3','cost','bcost','land','pRes','pRet','pOff']) S[k] = Math.max(0, parseFloat($(k).value) || 0);
  S.corner = $('corner').checked; S.trade = $('trade').checked;
  try { localStorage.setItem('tf-state', JSON.stringify(S)); } catch(e){}
}

function thumb(o, I){
  const W = +S.W, D = +S.D, top = o.floors.filter(f => f.use !== 'anx').slice(-1)[0];
  const r = (rs, c, op) => rs.map(([x,z,w,d]) => `<rect x="${x}" y="${z}" width="${w}" height="${d}" fill="${c}" fill-opacity="${op}"/>`).join('');
  return `<svg viewBox="-1 -1 ${W+2} ${D+2}" preserveAspectRatio="xMidYMid meet"><rect x="0" y="0" width="${W}" height="${D}" class="pl"/>
    <rect x="${I.x0}" y="${I.z0}" width="${I.bw}" height="${I.bd}" class="sb"/>${r((o.floors[0]||{rects:[]}).rects,'#a8551b',.35)}${top ? r(top.rects,'#13242e',.75) : ''}</svg>`;
}

function render(){
  const {info, opts} = generate(); options = opts; if (sel >= opts.length) sel = 0;
  const I = info, r = I.r;
  const key = k => (k === 'cov' && I.bonus) ? 'bonus' : k;
  const st = k => SRC[r.src[key(k)] || 'est'].s;
  const tag = k => r.edited ? '' : `<i class="v ${st(k)}" title="${esc(SRC[r.src[key(k)]||'est'].t)}">${{ok:'✓',old:'قديم',news:'خبر',est:'؟'}[st(k)]}</i>`;
  $('ruleTxt').innerHTML = [
    ['أدوار مسموحة', I.mf + (r.annex ? ' + ملحق' : '') + (I.bonus ? ' (بشروط)' : ''), 'floors'], ['نسبة البناء', `${pct(r.covG)} أرضي / ${pct(r.cov)} متكرر`, 'cov'],
    ['ارتداد أمامي', I.fs.toFixed(1) + ' م', 'front'], ['جار / خلفي', `${I.side} / ${r.rear} م`, 'side'],
    ...(I.trade ? [['أقصى ارتفاع بالتعلية', I.Hmax.toFixed(1) + ' م', 'hRatio']] : [['مساحة الأرض', n0(I.plot) + ' م²', '']]), ['أقصى footprint أرضي', n0(I.capG) + ' م²', 'cov']
  ].map(([a,b,k]) => `<div><span>${a} ${k ? tag(k) : ''}</span><b>${b}</b></div>`).join('');
  const used = [...new Set(Object.values(r.src))];
  $('srcs').innerHTML = `<p class="note">${esc(CITIES[S.city].note)}${r.edited ? ' <b>انت معدّل الاشتراطات دي يدوي.</b>' : ''}</p><ul>${used.map(k => { const x = SRC[k]; return `<li><i class="v ${x.s}">${{ok:'✓',old:'قديم',news:'خبر',est:'؟'}[x.s]}</i> ${x.u ? `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>` : esc(x.t)}</li>`; }).join('')}</ul>`;
  $('warn').textContent = I.blocked ? `الاستخدام ده محتاج شارع ${r.minStreet} م على الأقل في ${CITIES[S.city].name}.` : '';
  $('floorsHint').textContent = `فاضي = الحد الأقصى (${I.mf})`;
  $('extraLbl').textContent = `${S.extra} (${I.baseN + +S.extra} أدوار)`;
  $('utilLbl').textContent = S.util + '%'; $('wingLbl').textContent = S.wing + ' م'; $('courtLbl').textContent = S.court + '%'; $('fhLbl').textContent = (+S.fh).toFixed(1) + ' م';
  const vil = S.use === 'villa'; $('trade').disabled = $('extra').disabled = vil;
  $('tradeHint').textContent = vil ? 'الفلل ليها أقصى ارتفاع 14 م، فالتعلية مش متاحة.' : `نفس مساحة البناء الكلية على أدوار أكتر. الشارع ${I.Hmax / I.r.hRatio} م يسمح بارتفاع ${I.Hmax.toFixed(1)} م (${I.r.hRatio}× العرض)، يعني لحد ${I.nMaxH} أدوار.`;
  $('maps').href = `https://www.google.com/maps?q=${encodeURIComponent(S.lat)},${encodeURIComponent(S.lng)}`;
  $('maps').textContent = `${S.lat}, ${S.lng}`;

  if (!opts.length) { $('opts').innerHTML = '<p class="empty">الأرض صغيرة بعد الارتدادات. كبّر الأبعاد أو قلل الارتدادات.</p>'; $('res').innerHTML=''; draw(null, I); return; }
  const best = opts.reduce((a,b,i) => b.profit > opts[a].profit ? i : a, 0);
  $('opts').innerHTML = opts.map((o,i) => `<button class="opt${i===sel?' on':''}" data-i="${i}">
      ${thumb(o, I)}<div class="ot"><b>${esc(o.name)}</b>${i===best?'<em>أعلى ربح</em>':''}${o.ok?'':'<em class="bad">مخالف</em>'}</div>
      <div class="om"><span>GFA ${n0(o.gfa)} م²</span><span>${S.use==='villa'?'فيلا':o.units+' وحدة'}</span></div></button>`).join('');
  for (const b of document.querySelectorAll('.opt')) b.onclick = () => { sel = +b.dataset.i; render(); };
  results(opts[sel], I);
  compare(opts);
  draw(opts[sel], I);
}

function results(o, I){
  const kpi = [
    ['GFA فوق الأرض', n0(o.gfa) + ' م²'], ['المساحة البيعية NSA', n0(o.nsa.res + o.nsa.ret + o.nsa.off) + ' م²'],
    [S.use === 'villa' ? 'الوحدات' : 'عدد الشقق', S.use === 'office' ? '—' : n0(o.units)], ['FAR', o.far.toFixed(2)],
    ['نسبة البناء', pct(o.foot / I.plot)], ['الارتفاع', o.height.toFixed(1) + ' م'],
    ['الأدوار', I.nF + (o.floors.some(f => f.use === 'anx') ? ' + ملحق' : '')], ['مساحة الدور المتكرر', n0(o.typMax) + ' م²'],
    ['مواقف مطلوبة', n0(o.need)], ['بدرومات', o.nB + (o.nB ? ` (${n0(o.bArea)} م²)` : '')],
    ['أسانسيرات (تقدير)', o.lifts || '—'], ['مساحة الـ core', n0(o.core[2]*o.core[3]) + ' م²/دور']
  ];
  const fin = [['تكلفة الإنشاء', sar(o.cost)], ['تكلفة الأرض', sar(o.landC)], ['الإيراد المتوقع', sar(o.rev)], ['صافي الربح', sar(o.profit)], ['هامش الربح', o.rev ? pct(o.profit / o.rev) : '—'], ['تكلفة م² بيعي', sar((o.cost + o.landC) / Math.max(1, o.nsa.res + o.nsa.ret + o.nsa.off))]];
  const maxA = Math.max(...o.floors.map(f => f.a), 1);
  const colors = ['#e9c896', '#a8551b', '#13242e'];
  const mixHtml = S.use === 'villa' || S.use === 'office' ? '' : `<h4>توزيع الشقق (${n0(o.units)} شقة)</h4>
    <div class="mixb">${o.mix.cnt.map((c,i) => `<i style="width:${o.units ? c/o.units*100 : 0}%;background:${colors[i]}"></i>`).join('')}</div>
    <div class="kpi">${MIX.map(([m,sz,l],i) => `<div><span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${colors[i]}"></i> ${l} — ${n0(+S[sz])} م²</span><b>${o.mix.cnt[i]}</b></div>`).join('')}</div>`;
  const tradeHtml = I.trade ? `<div class="trade"><b>التعلية مقابل المساحة</b><br>${I.baseN} أدوار × ${n0(I.capStd)} م² ⟵ ${I.nF} أدوار × ${n0(o.typMax)} م². أقصى ارتفاع للشارع ده ${I.Hmax.toFixed(1)} م يعني لحد ${I.nMaxH} أدوار.</div>` : '';
  $('res').innerHTML = `<h3>${esc(o.name)}</h3><p class="desc">${esc(o.desc)}</p>${tradeHtml}
    <div class="kpi">${kpi.map(([a,b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
    <h4>المطابقة للاشتراطات</h4><ul class="chk">${o.checks.map(c => `<li class="${c.ok?'ok':'no'}"><i>${c.ok?'✓':'✕'}</i>${c.t}<small>${c.v}</small></li>`).join('')}</ul>
    ${mixHtml}
    <h4>المساحات بالدور</h4><div class="bars">${o.floors.map(f => `<div><span>${f.use==='anx'?'ملحق':f.i===0?'أرضي':'دور '+f.i}</span><i style="width:${Math.max(4, f.a/maxA*100)}%;background:${USE[f.use].css}"></i><b>${n0(f.a)} م²</b></div>`).join('')}</div>
    <div class="scroll"><table class="ft"><thead><tr><th>الدور</th><th>الاستخدام</th><th>GFA</th><th>NSA</th><th>شقق</th><th>المنسوب</th></tr></thead><tbody>
      ${o.floors.slice().reverse().map(f => `<tr><td>${f.use==='anx'?'ملحق':f.i===0?'أرضي':'دور '+f.i}</td><td>${USE[f.use].name}</td><td>${n0(f.a)}</td><td>${n0(f.nsa)}</td><td>${f.units||'—'}</td><td>+${f.elev.toFixed(1)}</td></tr>`).join('')}
      ${Array.from({length:o.nB}, (_,b) => `<tr><td>بدروم ${b+1}</td><td>مواقف</td><td>${n0(I.plot)}</td><td>—</td><td>${o.perB} موقف</td><td>-${(3.3*(b+1)).toFixed(1)}</td></tr>`).join('')}
    </tbody></table></div>
    <h4>المواقف</h4><div class="kpi"><div><span>مطلوب</span><b>${n0(o.need)}</b></div><div><span>سطحي في الارتداد</span><b>${n0(Math.min(o.surf, o.need))}</b></div><div><span>في البدرومات</span><b>${n0(Math.max(0, o.need - o.surf))}</b></div><div><span>سعة البدروم الواحد</span><b>${n0(o.perB)}</b></div></div>
    <h4>دراسة مالية مبدئية</h4><div class="kpi fin">${fin.map(([a,b],i) => `<div class="${i===3?(o.profit>=0?'pos':'neg'):''}"><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;
}

function compare(opts){
  const rows = [['الأدوار', o => o.floors.length], ['الارتفاع م', o => o.height.toFixed(1)], ['GFA م²', o => n0(o.gfa)], ['وحدات', o => n0(o.units)], ['FAR', o => o.far.toFixed(2)], ['بدرومات', o => o.nB], ['ربح', o => sar(o.profit)], ['مطابق', o => o.ok ? '✓' : '✕']];
  $('cmp').innerHTML = `<table><thead><tr><th>المؤشر</th>${opts.map(o => `<th>${esc(o.name)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([a,f]) => `<tr><td>${a}</td>${opts.map(o => `<td>${f(o)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function summaryText(){
  const o = options[sel]; if (!o) return '';
  const I = generate().info;
  return [`دراسة Test-fit — ${CITIES[S.city].name} — ${BASE[S.use].label}`, `الموقع: ${S.district || '-'} (${S.lat}, ${S.lng})`,
    `الأرض: ${S.W}×${S.D} م = ${n0(I.plot)} م² — شارع ${S.street} م${S.corner ? ' + شارع جانبي ' + S.street2 + ' م' : ''}`,
    `الخيار: ${o.name}`, `الأدوار: ${I.nF}${I.r.annex ? ' + ملحق' : ''} — الارتفاع ${o.height.toFixed(1)} م`,
    `GFA: ${n0(o.gfa)} م² — NSA: ${n0(o.nsa.res+o.nsa.ret+o.nsa.off)} م² — FAR ${o.far.toFixed(2)}`,
    `الوحدات: ${o.units} — مواقف مطلوبة ${o.need} — بدرومات ${o.nB}`,
    `التكلفة: ${sar(o.cost + o.landC)} — الإيراد: ${sar(o.rev)} — الربح: ${sar(o.profit)}`,
    `المطابقة: ${o.checks.map(c => (c.ok ? '✓ ' : '✕ ') + c.t).join(' | ')}`, `* الاشتراطات تقريبية وتحتاج مراجعة مع الأمانة.`].join('\n');
}

/* ============ تعديل الاشتراطات ============ */
function openRules(){
  const r = rules();
  const F = [['covG','نسبة بناء الأرضي (0-1)',r.covG],['cov','نسبة بناء الأدوار المتكررة (0-1)',r.cov],['side','ارتداد الجار م (لحد 5 أدوار)',r.side],['side6','ارتداد الجار م (أكتر من 5 أدوار)',r.side6],['rear','ارتداد خلفي م',r.rear],['fr','ارتداد أمامي كنسبة من عرض الشارع',r.front.r],['fmin','أقل ارتداد أمامي م',r.front.min],['f30','الارتداد الأمامي لشارع 30 م أو أكتر',r.front.min30],['annex','الملحق كنسبة من الدور اللي تحته (0 = مفيش)',r.annex],['maxH','أقصى ارتفاع م (0 = مفيش حد)',r.maxH],['hRatio','أقصى ارتفاع بالتعلية = عرض الشارع ×',r.hRatio],['minStreet','أقل عرض شارع م',r.minStreet],['eff','كفاءة الدور (0-1)',r.eff]];
  $('rulesForm').innerHTML = `<p class="note">${CITIES[S.city].name} — ${BASE[S.use].label}. التعديل بيتحفظ على الجهاز ده بس. استخدمه لما الكروكي بتاع القطعة يقول أرقام مختلفة.</p>
    ${F.map(([k,l,v]) => `<label>${l}<input id="r_${k}" type="number" step="any" inputmode="decimal" value="${v}"></label>`).join('')}
    <label>الأدوار حسب عرض الشارع (عرض:أدوار, …)<input id="r_floors" value="${r.floors.map(a => a.join(':')).join(', ')}"></label>`;
  $('dlg').showModal();
}
function saveRules(reset){
  const o = S.ov2[S.city] = S.ov2[S.city] || {};
  if (reset) delete o[S.use];
  else {
    const g = k => parseFloat($('r_' + k).value);
    const fl = $('r_floors').value.split(',').map(s => s.split(':').map(Number)).filter(a => a.length === 2 && a.every(isFinite)).sort((a,b) => a[0]-b[0]);
    const r = rules();
    o[S.use] = {covG:g('covG'), cov:g('cov'), side:g('side'), side6:g('side6'), rear:g('rear'), front:{r:g('fr'), min:g('fmin'), min30:g('f30')}, annex:g('annex'), maxH:g('maxH'), hRatio:g('hRatio'), minStreet:g('minStreet'), eff:g('eff'), floors: fl.length ? fl : r.floors};
  }
  try { localStorage.setItem('tf-state', JSON.stringify(S)); } catch(e){}
  $('dlg').close(); render();
}

/* ============ 3D ============ */
let scene, cam, ren, ctl, grp, cutMax = 99, lastFit = '', lastTotal = 0;
const view = $('view'), meshes = [];
function init3d(){
  ren = new THREE.WebGLRenderer({antialias:true});
  ren.setPixelRatio(Math.min(2, devicePixelRatio)); ren.shadowMap.enabled = true;
  view.appendChild(ren.domElement);
  scene = new THREE.Scene(); scene.background = new THREE.Color(0xbfe3ee);
  cam = new THREE.PerspectiveCamera(40, 1, 0.5, 2000);
  ctl = new THREE.OrbitControls(cam, ren.domElement); ctl.enableDamping = true; ctl.maxPolarAngle = Math.PI * 0.49;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 0.75));
  const sun = new THREE.DirectionalLight(0xffffff, 0.8); sun.position.set(-60, 120, -40); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left:-90, right:90, top:90, bottom:-90, far:400});
  scene.add(sun);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshLambertMaterial({color:0xe4e6d8}));
  g.rotation.x = -Math.PI/2; g.position.y = -0.05; g.receiveShadow = true; scene.add(g);
  const ro = new ResizeObserver(size); ro.observe(view); size();
  (function loop(){ requestAnimationFrame(loop); ctl.update(); ren.render(scene, cam); })();
  ren.domElement.addEventListener('pointerup', pick);
}
function size(){ const w = view.clientWidth, h = view.clientHeight; ren.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
function box(w, h, d, color, x, y, z, o = {}){
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial(Object.assign({color}, o)));
  m.position.set(x + w/2, y + h/2, z + d/2); m.castShadow = m.receiveShadow = !o.transparent;
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({color:0x13242e, transparent:true, opacity:.45}));
  m.add(e); grp.add(m); return m;
}
function line(pts, color){ const g = new THREE.BufferGeometry().setFromPoints(pts.map(([x,z]) => new THREE.Vector3(x, 0.06, z))); const l = new THREE.Line(g, new THREE.LineDashedMaterial({color, dashSize:1, gapSize:.6})); l.computeLineDistances(); grp.add(l); }
function draw(o, I){
  if (!ren) return;
  if (grp) scene.remove(grp);
  grp = new THREE.Group(); meshes.length = 0;
  const W = +S.W, D = +S.D;
  // نخلي نص الأرض في المركز
  grp.position.set(-W/2, 0, -D/2); scene.add(grp);
  box(W, 0.12, D, 0xfbfbf2, 0, 0, 0);
  box(W + 40, 0.04, +S.street, 0x6b7177, -20, 0, -S.street);           // الشارع الأمامي
  if (S.corner) box(+S.street2, 0.04, D + 20, 0x6b7177, -S.street2, 0, -20);
  line([[I.x0,I.z0],[I.x0+I.bw,I.z0],[I.x0+I.bw,I.z0+I.bd],[I.x0,I.z0+I.bd],[I.x0,I.z0]], 0xd6127e);
  if (o) {
    const total = o.floors.length; $('cut').max = total; if (total !== lastTotal || lastFit !== `${W}x${D}`) { $('cut').value = total; lastTotal = total; }
    cutMax = +$('cut').value; $('cutLbl').textContent = cutMax >= total ? 'كل الأدوار' : `لحد ${cutMax === 1 ? 'الأرضي' : 'دور ' + (cutMax-1)}`;
    for (let b = 0; b < o.nB; b++) box(W, 3.2, D, 0x9aa5ad, 0, -3.3*(b+1), 0, {transparent:true, opacity:.22});
    o.floors.forEach((f, k) => { if (k >= cutMax) return;
      for (const [x,z,w,d] of f.rects) { const m = box(w, f.h - 0.15, d, USE[f.use].color, x, f.elev + 0.12, z); m.userData = {f}; meshes.push(m); } });
    { const shown = o.floors.slice(0, cutMax), top = shown.length ? shown[shown.length-1] : null;   // الـ core
      if (top) { const [x,z,w,d] = o.core; box(w, top.elev + top.h + 0.4, d, 0x13242e, x, 0.12, z); } }
  }
  const key = `${W}x${D}`; if (key !== lastFit) { lastFit = key; fit(); }
}
function fit(kind){
  const s = Math.max(+S.W, +S.D, 20);
  if (kind === 'top') cam.position.set(0, s * 2.2, 0.01);
  else if (kind === 'front') cam.position.set(0, s * 0.35, -s * 2);
  else cam.position.set(-s * 1.3, s * 1.1, -s * 1.5);
  ctl.target.set(0, 4, 0); ctl.update();
}
const ray = new THREE.Raycaster(), mv = new THREE.Vector2();
let downAt = null;
function pick(e){
  const r = ren.domElement.getBoundingClientRect();
  mv.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(mv, cam);
  const hit = ray.intersectObjects(meshes, false)[0];
  const tip = $('tip');
  if (!hit) { tip.hidden = true; return; }
  const f = hit.object.userData.f;
  tip.hidden = false;
  tip.textContent = `${f.use === 'anx' ? 'ملحق علوي' : f.i === 0 ? 'الدور الأرضي' : 'الدور ' + f.i} — ${USE[f.use].name} — ${n0(f.a)} م² — منسوب ${f.elev.toFixed(1)} م`;
}

/* ============ الخريطة ============ */
let map, mk, polyL, drawing = false, pts = [], sat = false, osmL, satL;
function initMap(){
  if (!window.L) return;
  const c = [parseFloat(S.lat) || 24.7136, parseFloat(S.lng) || 46.6753];
  map = L.map('map', {zoomControl:true}).setView(c, 18);
  osmL = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'&copy; OpenStreetMap'}).addTo(map);
  satL = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {maxZoom:19, attribution:'Imagery &copy; Esri'});
  mk = L.marker(c).addTo(map);
  if (S.poly) polyL = L.polygon(S.poly, {color:'#d6127e', weight:2}).addTo(map);
  map.on('click', e => drawing ? addPt(e.latlng) : setLoc(e.latlng));
}
function setLoc(ll){
  S.lat = ll.lat.toFixed(6); S.lng = ll.lng.toFixed(6); $('lat').value = S.lat; $('lng').value = S.lng;
  mk.setLatLng(ll); readInputs(); render();
}
function addPt(ll){
  pts.push([ll.lat, ll.lng]);
  if (polyL) map.removeLayer(polyL);
  polyL = (pts.length < 3 ? L.polyline(pts, {color:'#d6127e', weight:3}) : L.polygon(pts, {color:'#d6127e', weight:2})).addTo(map);
  $('mHint').textContent = `ركن ${pts.length} من 4`;
  if (pts.length === 4) {
    const d = (a, b) => map.distance(L.latLng(pts[a]), L.latLng(pts[b]));
    $('W').value = (d(0,1)).toFixed(1);
    $('D').value = ((d(1,2) + d(3,0)) / 2).toFixed(1);
    S.poly = pts.slice(); drawing = false; $('mDraw').classList.remove('on');
    const cLat = pts.reduce((a,p) => a + p[0], 0) / 4, cLng = pts.reduce((a,p) => a + p[1], 0) / 4;
    $('mHint').textContent = `الواجهة ${$('W').value} م والعمق ${$('D').value} م. عدّلهم يدوي لو محتاج.`;
    setLoc(L.latLng(cLat, cLng));
  }
}
function syncMap(){ if (!map) return; const ll = [parseFloat(S.lat), parseFloat(S.lng)]; if (ll.every(isFinite)) { mk.setLatLng(ll); } }

/* ============ ربط الأحداث ============ */
fillInputs();
for (const el of document.querySelectorAll('#inputs input, #inputs select')) el.addEventListener('input', () => { readInputs(); render(); if (el.id === 'lat' || el.id === 'lng') syncMap(); });
$('cut').oninput = () => render();
for (const b of document.querySelectorAll('[data-view]')) b.onclick = () => fit(b.dataset.view);
$('editRules').onclick = openRules;
$('rSave').onclick = e => { e.preventDefault(); saveRules(false); };
$('rReset').onclick = e => { e.preventDefault(); saveRules(true); };
$('rClose').onclick = e => { e.preventDefault(); $('dlg').close(); };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(summaryText()); $('copy').textContent = 'اتنسخ ✓'; } catch(e) { $('copy').textContent = 'النسخ مش متاح'; } setTimeout(() => $('copy').textContent = 'انسخ الملخص', 1800); };
$('resetAll').onclick = () => { S = clone(DEF); if (polyL && map) { map.removeLayer(polyL); polyL = null; } syncMap(); try { localStorage.removeItem('tf-state'); } catch(e){} fillInputs(); render(); };
try { initMap(); } catch(e) {}
if (map) {
  $('mDraw').onclick = () => { drawing = !drawing; pts = []; $('mDraw').classList.toggle('on', drawing); $('mHint').textContent = drawing ? 'اضغط على ركن 1، وبعده ركن 2 على نفس الواجهة.' : 'اضغط على الخريطة تحط الموقع.'; };
  $('mSat').onclick = () => { sat = !sat; map.removeLayer(sat ? osmL : satL); (sat ? satL : osmL).addTo(map); $('mSat').textContent = sat ? 'خريطة عادية' : 'قمر صناعي'; };
  $('mGps').onclick = () => navigator.geolocation ? navigator.geolocation.getCurrentPosition(p => { const ll = L.latLng(p.coords.latitude, p.coords.longitude); map.setView(ll, 18); setLoc(ll); }, () => { $('mHint').textContent = 'مش قادر أوصل لموقعك. اسمح بالـ location من المتصفح.'; }) : 0;
} else { $('map').hidden = true; for (const id of ['mDraw','mSat','mGps']) $(id).hidden = true; }
try { init3d(); } catch(e) { view.innerHTML = '<p class="empty">الجهاز ده مش بيدعم WebGL للعرض الـ 3D.</p>'; }
render();
}
