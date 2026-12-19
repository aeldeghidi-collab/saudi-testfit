/* ============ موديل BIM للمجسم ============
   بدل الكتل: كل دور بيتبني من نفس بيانات المخطط (الفراغات + الحيطان + الأبواب + الشبابيك):
   بلاطات، حيطان خارجية بتكسية حجر وداخلية بلياسة، شبابيك بإطار وزجاج وعتبة، أبواب بضلف، سلالم، أرضيات حسب الغرفة، وفرش.
   مستويات التفاصيل (LOD) والتشطيب بيتحكموا في اللي بيتبني.
   كل الصناديق بتتجمع في geometry واحدة لكل خامة (merged) علشان الرسم يفضل سريع حتى مع آلاف القطع. */
(function(){
const TX = {};
function tex(key, px, size, paint){
  if (TX[key]) return TX[key];
  const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d'); paint(g, px);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.repeat.set(1 / size, 1 / size);
  return TX[key] = t;
}
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
function noise(g, px, rgb, a, n = 4000, sz = 2){ for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rgb},${rnd() * a})`; g.fillRect(rnd() * px, rnd() * px, sz, sz); } }
// خامات مرسومة بالكود (بالمتر: size = طول البلاطة في الصورة)
const TEXS = {
  stone: () => tex('stone', 512, 2.4, (g, p) => { g.fillStyle = '#e3d3b4'; g.fillRect(0, 0, p, p); const ch = p / 8;   // حجر جيري: مداميك 30 سم
    for (let r = 0; r < 8; r++) { let x = (r % 2) * p / 8; while (x < p + p / 4) { const w = p / 4 * (0.7 + rnd() * 0.6); g.fillStyle = `hsl(38,${30 + rnd() * 12}%,${80 + rnd() * 7}%)`; g.fillRect(x + 1, r * ch + 1, w - 2, ch - 2); x += w; } }
    noise(g, p, '120,95,60', .10, 9000); g.fillStyle = 'rgba(90,70,45,.35)'; for (let r = 0; r <= 8; r++) g.fillRect(0, r * ch - 1, p, 2); }),
  concrete: () => tex('concrete', 512, 2.4, (g, p) => { g.fillStyle = '#a9a7a2'; g.fillRect(0, 0, p, p); noise(g, p, '60,60,60', .12, 12000); noise(g, p, '255,255,255', .08, 6000);
    g.strokeStyle = 'rgba(60,60,60,.25)'; g.lineWidth = 2; g.strokeRect(0, 0, p, p / 2); g.strokeRect(0, p / 2, p, p / 2); g.fillStyle = 'rgba(40,40,40,.35)'; for (const x of [.25, .75]) for (const y of [.25, .75]) { g.beginPath(); g.arc(x * p, y * p, 3, 0, 7); g.fill(); } }),
  block: () => tex('block', 512, 1.2, (g, p) => { g.fillStyle = '#8f8d88'; g.fillRect(0, 0, p, p); const bh = p / 6, bw = p / 3;   // بلوك 40×20
    for (let r = 0; r < 6; r++) for (let k = -1; k < 4; k++) { const x = k * bw + (r % 2) * bw / 2; g.fillStyle = `hsl(40,4%,${58 + rnd() * 8}%)`; g.fillRect(x + 2, r * bh + 2, bw - 4, bh - 4); }
    noise(g, p, '40,40,40', .15, 8000); }),
  plaster: () => tex('plaster', 256, 2, (g, p) => { g.fillStyle = '#f1ede6'; g.fillRect(0, 0, p, p); noise(g, p, '150,140,120', .05, 3000); }),
  tile: () => tex('tile', 512, 1.2, (g, p) => { g.fillStyle = '#e9e5dd'; g.fillRect(0, 0, p, p); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = `hsl(40,12%,${86 + rnd() * 5}%)`; g.fillRect(i * p / 2 + 2, j * p / 2 + 2, p / 2 - 4, p / 2 - 4); } noise(g, p, '150,140,120', .06, 3000); }),
  marble: () => tex('marble', 512, 1.6, (g, p) => { g.fillStyle = '#f2efe9'; g.fillRect(0, 0, p, p); g.strokeStyle = 'rgba(140,130,120,.28)'; for (let k = 0; k < 14; k++) { g.lineWidth = .5 + rnd() * 2; g.beginPath(); let x = rnd() * p, y = 0; g.moveTo(x, y); while (y < p) { x += (rnd() - .5) * 40; y += 20 + rnd() * 30; g.lineTo(x, y); } g.stroke(); }
    g.fillStyle = 'rgba(120,110,100,.4)'; g.fillRect(0, 0, p, 2); g.fillRect(0, 0, 2, p); g.fillRect(0, p / 2, p, 2); g.fillRect(p / 2, 0, 2, p); }),
  wood: () => tex('wood', 512, 1.8, (g, p) => { const n = 8, h = p / n; for (let r = 0; r < n; r++) { let x = -rnd() * p / 2; while (x < p) { const w = p / 2.2; g.fillStyle = `hsl(${28 + rnd() * 6},${38 + rnd() * 10}%,${46 + rnd() * 10}%)`; g.fillRect(x + 1, r * h + 1, w - 2, h - 2);
      g.strokeStyle = 'rgba(60,35,15,.18)'; for (let k = 0; k < 5; k++) { g.beginPath(); const yy = r * h + rnd() * h; g.moveTo(x, yy); g.bezierCurveTo(x + w / 3, yy + 4, x + 2 * w / 3, yy - 4, x + w, yy); g.stroke(); } x += w; } } }),
  ceramic: () => tex('ceramic', 256, .6, (g, p) => { g.fillStyle = '#9aa7ad'; g.fillRect(0, 0, p, p); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = `hsl(200,10%,${80 + rnd() * 5}%)`; g.fillRect(i * p / 2 + 2, j * p / 2 + 2, p / 2 - 4, p / 2 - 4); } }),
  screed: () => tex('screed', 256, 2, (g, p) => { g.fillStyle = '#b9b5ad'; g.fillRect(0, 0, p, p); noise(g, p, '80,80,80', .1, 6000); }),
  rug: () => tex('rug', 256, 2.4, (g, p) => { g.fillStyle = '#8a5a44'; g.fillRect(0, 0, p, p); g.strokeStyle = '#d9c3a0'; g.lineWidth = 8; g.strokeRect(14, 14, p - 28, p - 28); g.lineWidth = 3; g.strokeRect(34, 34, p - 68, p - 68); noise(g, p, '40,20,10', .2, 5000); }),
};
// الخامات حسب نمط العرض: واقعي / أبيض معماري
const MAT = {};
function mat(key, style){
  const k = key + '|' + style; if (MAT[k]) return MAT[k];
  const S = (o) => new THREE.MeshStandardMaterial(o);
  if (style === 'white') {
    if (key === 'glass') return MAT[k] = S({color:0xbfd6e2, transparent:true, opacity:.35, roughness:.1, metalness:0, depthWrite:false});
    const shade = {slab:0xeeeeee, ext:0xffffff, clad:0xffffff, int:0xf6f6f6, frame:0x9aa0a4, door:0xe8e8e8, stair:0xdddddd, col:0xe6e6e6}[key];
    return MAT[k] = S({color: shade || 0xf3f3f3, roughness:.95});
  }
  const D = {
    slab: () => S({map:TEXS.concrete(), color:0xd9d6d0, roughness:.9}),
    col: () => S({map:TEXS.concrete(), roughness:.85}),
    clad: () => S({map:TEXS.stone(), roughness:.8}),
    ext: () => S({map:TEXS.plaster(), roughness:.9}),
    int: () => S({map:TEXS.plaster(), color:0xf7f3ec, roughness:.9}),
    block: () => S({map:TEXS.block(), roughness:.95}),
    glass: () => S({color:0x4f6f80, transparent:true, opacity:.6, roughness:.02, metalness:.3, envMapIntensity:2.4, depthWrite:false}),
    frame: () => S({color:0x3b4146, roughness:.35, metalness:.7}),
    sill: () => S({color:0xeee6d6, roughness:.5}),
    door: () => S({map:TEXS.wood(), color:0xc9a27e, roughness:.55}),
    gdoor: () => S({color:0x6f8a97, transparent:true, opacity:.45, roughness:.05, metalness:.4, depthWrite:false}),
    stair: () => S({map:TEXS.marble(), roughness:.35}),
    rail: () => S({color:0x2c3237, roughness:.3, metalness:.8}),
    fTile: () => S({map:TEXS.tile(), roughness:.35}),
    fMarble: () => S({map:TEXS.marble(), roughness:.18, envMapIntensity:1.2}),
    fWood: () => S({map:TEXS.wood(), roughness:.45}),
    fCer: () => S({map:TEXS.ceramic(), roughness:.3}),
    fScreed: () => S({map:TEXS.screed(), roughness:.95}),
    wood: () => S({map:TEXS.wood(), color:0xb08a68, roughness:.5}),
    fab: () => S({color:0xc9c2b6, roughness:.95}),
    fab2: () => S({color:0x52606b, roughness:.95}),
    linen: () => S({color:0xf4f1ea, roughness:.9}),
    white: () => S({color:0xf7f7f5, roughness:.15}),
    metal: () => S({color:0xb9bec2, roughness:.25, metalness:.85}),
    black: () => S({color:0x15181b, roughness:.2, metalness:.3}),
    counter: () => S({color:0x2f3336, roughness:.15, metalness:.1}),
    cab: () => S({color:0xe8e1d6, roughness:.4}),
    plant: () => S({color:0x4f7d3c, roughness:.8, flatShading:true}),
    rug: () => S({map:TEXS.rug(), roughness:1}),
    shelf: () => S({color:0xdcd6cb, roughness:.6}),
  };
  return MAT[k] = (D[key] || (() => S({color:0xff00ff})))();
}

/* ---------- موديلات حقيقية (Kenney Furniture Kit + Car Kit، رخصة CC0) ----------
   بتتحمّل مرة واحدة أول ما نحتاجها، وبتترسم بـ InstancedMesh (نسخة واحدة على الـ GPU لكل قطعة مهما اتكررت).
   لحد ما تخلص تحميل، الفرش بيترسم صناديق بسيطة. */
const FURN = ['bedDouble','bedSingle','cabinetBed','bookcaseClosedWide','bookcaseOpen','loungeSofa','loungeChair','tableCoffee','cabinetTelevision','televisionModern','rugRectangle','pottedPlant','plantSmall1','lampRoundFloor','table','chairCushion','kitchenCabinet','kitchenSink','kitchenStove','kitchenFridge','kitchenBar','toilet','bathroomSink','bathtub','shower','washer','dryer','desk','chairDesk','coatRackStanding','sideTable'];
const CARS = ['sedan','suv','taxi','hatchback-sports','van','suv-luxury','sedan-sports'];
const MD = {ready:false, loading:false, list:{}, kit:1, onReady:null};
function prep(root){
  root.updateMatrixWorld(true);
  const parts = [], box = new THREE.Box3();
  root.traverse(o => { if (!o.isMesh) return; const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); g.computeBoundingBox(); box.union(g.boundingBox); (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.envMapIntensity = .7; }); parts.push({geo:g, mat:o.material}); });
  const c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
  for (const p of parts) p.geo.translate(-c.x, -box.min.y, -c.z);
  return {parts, sx:sz.x, sy:sz.y, sz:sz.z};
}
function loadModels(){
  if (MD.loading || !THREE.GLTFLoader) return; MD.loading = true;
  const L = new THREE.GLTFLoader(), all = FURN.map(f => ['f:' + f, 'models/furn/' + f + '.glb']).concat(CARS.map(c => ['c:' + c, 'models/cars/car-' + c + '.glb']));
  let n = 0; const done = () => { if (++n < all.length) return;
    const b = MD.list['f:bedDouble']; MD.kit = b ? 2.1 / Math.max(b.sx, b.sz) : 1;   // مقياس الطقم كله: السرير المزدوج = 2.1 م طول
    MD.ready = true; if (MD.onReady) MD.onReady(); };
  // لو السيرفر مش بيقدّم .glb (زي صفحة Claude) بنجرب نسخة glTF JSON بنفس الاسم
  const ok = k => g => { MD.list[k] = prep(g.scene); done(); };
  for (const [k, u] of all) L.load(u, ok(k), undefined, () => L.load(u.replace(/\.glb$/, '.json'), ok(k), undefined, () => done()));
}
const modelSize = name => { const m = MD.list['f:' + name]; return m ? [m.sx * MD.kit, m.sy * MD.kit, m.sz * MD.kit] : null; };

// مجمّع صناديق: كل خامة ليها buffer واحد
function Acc(){ this.m = new Map(); this.inst = new Map(); }
Acc.prototype.put = function(key, x, y, z, rot, k){ const M = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(k, k, k)); if (!this.inst.has(key)) this.inst.set(key, []); this.inst.get(key).push(M); };
Acc.prototype.box = function(key, x0, y0, z0, x1, y1, z1){
  if (x1 < x0) [x0, x1] = [x1, x0]; if (y1 < y0) [y0, y1] = [y1, y0]; if (z1 < z0) [z0, z1] = [z1, z0];
  if (x1 - x0 < 1e-3 || y1 - y0 < 1e-3 || z1 - z0 < 1e-3) return;
  let b = this.m.get(key); if (!b) this.m.set(key, b = {p:[], n:[], u:[], i:[]});
  const F = [   // [normal, 4 corners] — الـ UV بالمتر (u أفقي، v رأسي) علشان الخامة تفضل بنفس المقاس على كل الأسطح
    [[1,0,0], [[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]], v => [-v[2], v[1]]],
    [[-1,0,0], [[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]], v => [v[2], v[1]]],
    [[0,1,0], [[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]], v => [v[0], -v[2]]],
    [[0,-1,0], [[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]], v => [v[0], v[2]]],
    [[0,0,1], [[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]], v => [v[0], v[1]]],
    [[0,0,-1], [[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]], v => [-v[0], v[1]]],
  ];
  for (const [n, c, uv] of F) { const s = b.p.length / 3; for (const v of c) { b.p.push(v[0], v[1], v[2]); b.n.push(n[0], n[1], n[2]); const t = uv(v); b.u.push(t[0], t[1]); } b.i.push(s, s + 1, s + 2, s, s + 2, s + 3); }
};
// صندوق مايل حوالين محور رأسي (للضلف المفتوحة)
Acc.prototype.rbox = function(key, cx, cz, y0, y1, len, th, ang){
  const c = Math.cos(ang), s = Math.sin(ang), h = th / 2, P = [[0, -h], [len, -h], [len, h], [0, h]].map(([u, v]) => [cx + u * c - v * s, cz + u * s + v * c]);
  let b = this.m.get(key); if (!b) this.m.set(key, b = {p:[], n:[], u:[], i:[]});
  const q = (a, bb, cc, d, n) => { const st = b.p.length / 3; for (const v of [a, bb, cc, d]) { b.p.push(...v); b.n.push(...n); b.u.push(v[0] + v[2], v[1]); } b.i.push(st, st + 1, st + 2, st, st + 2, st + 3); };
  for (let k = 0; k < 4; k++) { const A = P[k], B = P[(k + 1) % 4], nx = B[1] - A[1], nz = -(B[0] - A[0]), L = Math.hypot(nx, nz) || 1; q([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], [nx / L, 0, nz / L]); }
  q([P[0][0], y1, P[0][1]], [P[3][0], y1, P[3][1]], [P[2][0], y1, P[2][1]], [P[1][0], y1, P[1][1]], [0, 1, 0]);
};
Acc.prototype.meshes = function(style, edges){
  const out = [];
  for (const [key, b] of this.m) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2));
    g.setIndex(b.p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(b.i, 1) : new THREE.Uint16BufferAttribute(b.i, 1));
    const M = mat(key, style), m = new THREE.Mesh(g, M); m.castShadow = !M.transparent; m.receiveShadow = true; m.userData.bim = key; out.push(m);
    if (edges && !M.transparent && !/^f|rug|plant/.test(key)) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), EDGE); out.push(e); }
  }
  for (const [key, Ms] of this.inst) { const md = MD.list[key]; if (!md) continue;
    for (const pt of md.parts) { const im = new THREE.InstancedMesh(pt.geo, style === 'white' ? mat('int', 'white') : pt.mat, Ms.length); Ms.forEach((M, i) => im.setMatrixAt(i, M)); im.castShadow = im.receiveShadow = true; im.userData.bim = 'inst'; im.userData.keepGeo = true; out.push(im); } }
  return out;
};
const EDGE = new THREE.LineBasicMaterial({color:0x22292e, transparent:true, opacity:.55});

/* --------- دور واحد ---------
   F: الدور (spaces, rects, use, h)، y0: المنسوب، opt: {lod, fin, furn, roof} */
const SL = 0.25;   // سُمك البلاطة
function floor(acc, F, y0, opt){
  const h = F.h, yF = y0 + SL, yT = y0 + h, lod = opt.lod, fin = opt.fin;
  // البلاطة: مستطيلات الدور
  for (const [x, z, w, d] of F.rects) acc.box('slab', x - .05, y0, z - .05, x + w + .05, yF, z + d + .05);
  if (opt.roof) for (const [x, z, w, d] of F.rects) acc.box('slab', x - .05, yT, z - .05, x + w + .05, yT + SL, z + d + .05);
  // كورنيشة عند كل بلاطة: شريط بارز 10 سم بيقسم الواجهة أفقياً
  if (fin === 'full') for (const [x, z, w, d] of F.rects) { const b = .1, y1 = yT - .02, y2 = yT + .28;
    acc.box('sill', x - b, y1, z - b, x + w + b, y2, z); acc.box('sill', x - b, y1, z + d, x + w + b, y2, z + d + b); acc.box('sill', x - b, y1, z, x, y2, z + d); acc.box('sill', x + w, y1, z, x + w + b, y2, z + d); }
  // الأعمدة: على المحيط كل ~7 م وفي النص لو العمق كبير (بتبان في الهيكل بس)
  if (fin === 'frame') {
    for (const [x, z, w, d] of F.rects) { const nx = Math.max(1, Math.round(w / 7)), nz = Math.max(1, Math.round(d / 7));
      for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const cx = x + .2 + i * (w - .4) / nx, cz = z + .2 + j * (d - .4) / nz; acc.box('col', cx - .2, yF, cz - .2, cx + .2, yT, cz + .2); } }
  }
  const sp = F.spaces || [];
  if (!sp.length || !window.Out || !Out.topo) return;
  const T0 = Out.topo(sp), WT = Out.WT;
  const interior = lod >= 300, ws = fin === 'frame' ? null : fin === 'shell' ? 'block' : null;
  const isCore = p => p.type === 'core';
  // الحيطان بعد طرح الفتحات. الخارجي: تكسية حجر 6 سم برّه + لياسة جوه. الهيكل: حيطان الـ core بس
  for (const wl of T0.walls.values()) {
    if (!interior && (wl.mode === 'int' || wl.mode === 'part')) continue;
    if (fin === 'frame' && wl.mode !== 'int') continue;
    const t = wl.mode === 'part' ? WT.part : wl.mode === 'int' ? WT.int : WT.ext, o0 = wl.mode === 'e+' ? -t : wl.mode === 'e-' ? 0 : -t / 2;
    const cut = T0.opens.filter(o => o.h === wl.h && Math.abs(o.c - wl.c) < 0.02).map(o => [o.a, o.b]);
    const segs = minus(union(wl.iv.map(v => v.slice())), cut);
    const ext = wl.mode[0] === 'e', key = ws || (ext ? 'ext' : 'int');
    for (const [a, b] of segs) {
      if (fin === 'frame') { if (!coreWall(wl, a, b, sp)) continue; }
      const c0 = wl.c + o0, c1 = c0 + t;
      if (ext && !ws) { const cl = .06, [p0, p1] = wl.mode === 'e+' ? [c1 - cl, c1] : [c0, c0 + cl];
        put(acc, 'clad', wl.h, a, b, p0, p1, yF, yT); put(acc, 'ext', wl.h, a, b, wl.mode === 'e+' ? c0 : c0 + cl, wl.mode === 'e+' ? c1 - cl : c1, yF, yT); }
      else put(acc, key, wl.h, a, b, c0, c1, yF, yT);
    }
  }
  if (fin === 'frame') { stairs(acc, sp, yF, h); return; }
  // الفتحات: جلسة الشباك + العتب فوق الأبواب والشبابيك
  const shopLike = p => p && /shop|rest|recep|lobby|office/.test(p.type);
  for (const wn of T0.wins) {
    const {e, a, b} = wn, t = WT.ext, o0 = e.out > 0 ? -t : 0, c0 = e.c + o0, c1 = c0 + t;
    const full = shopLike(wn.p), sill = full ? .15 : .9, head = Math.min(h - SL - .35, full ? h - SL - .5 : 2.3);
    const ks = ws || 'ext', kc = ws || 'clad', cl = .06, out0 = e.out > 0 ? c1 - cl : c0, out1 = e.out > 0 ? c1 : c0 + cl, in0 = e.out > 0 ? c0 : c0 + cl, in1 = e.out > 0 ? c1 - cl : c1;
    for (const [y1, y2] of [[yF, yF + sill], [yF + head, yT]]) { put(acc, kc, e.h, a, b, out0, out1, y1, y2); put(acc, ks, e.h, a, b, in0, in1, y1, y2); }
    if (fin !== 'full') continue;
    // عتبة حجر بارزة + إطار ألمنيوم + زجاج + قاطع في النص
    const so = e.out > 0 ? [c1 - .02, c1 + .06] : [c0 - .06, c0 + .02];
    put(acc, 'sill', e.h, a - .05, b + .05, so[0], so[1], yF + sill - .05, yF + sill);
    const fm = (c0 + c1) / 2 + (e.out > 0 ? .04 : -.04), fw = .06;
    put(acc, 'frame', e.h, a, b, fm - .035, fm + .035, yF + sill, yF + sill + fw); put(acc, 'frame', e.h, a, b, fm - .035, fm + .035, yF + head - fw, yF + head);
    put(acc, 'frame', e.h, a, a + fw, fm - .035, fm + .035, yF + sill, yF + head); put(acc, 'frame', e.h, b - fw, b, fm - .035, fm + .035, yF + sill, yF + head);
    const nm = Math.max(1, Math.round((b - a) / (full ? 1.5 : 0.9))); for (let k = 1; k < nm; k++) { const m = a + k * (b - a) / nm; put(acc, 'frame', e.h, m - .025, m + .025, fm - .03, fm + .03, yF + sill, yF + head); }
    if (!full && head - sill > 1.6) put(acc, 'frame', e.h, a, b, fm - .03, fm + .03, yF + head - .5, yF + head - .45);
    put(acc, 'glass', e.h, a + fw, b - fw, fm - .008, fm + .008, yF + sill + fw, yF + head - fw);
  }
  for (const d of T0.doors) {
    const {e, s, w} = d, wl = [...T0.walls.values()].find(x => x.h === e.h && Math.abs(x.c - e.c) < .02);
    const mode = wl ? wl.mode : 'int', t = mode === 'part' ? WT.part : mode === 'int' ? WT.int : WT.ext, o0 = mode === 'e+' ? -t : mode === 'e-' ? 0 : -t / 2, c0 = e.c + o0, c1 = c0 + t;
    if (!interior && !d.main && mode[0] !== 'e') continue;
    const hd = d.main ? Math.min(h - SL - .3, 2.6) : 2.1;
    put(acc, ws || (mode[0] === 'e' ? 'ext' : 'int'), e.h, s, s + w, c0, c1, yF + hd, yT);
    if (fin !== 'full') continue;
    // حلق + ضلفة مفتوحة 75° لجوه الفراغ
    put(acc, 'frame', e.h, s - .05, s, c0 - .01, c1 + .01, yF, yF + hd); put(acc, 'frame', e.h, s + w, s + w + .05, c0 - .01, c1 + .01, yF, yF + hd); put(acc, 'frame', e.h, s - .05, s + w + .05, c0 - .01, c1 + .01, yF + hd, yF + hd + .05);
    if (d.main) { put(acc, 'gdoor', e.h, s + .05, s + w - .05, (c0 + c1) / 2 - .02, (c0 + c1) / 2 + .02, yF, yF + hd - .02); continue; }
    if (!interior) continue;
    const H = e.h ? [s, (c0 + c1) / 2] : [(c0 + c1) / 2, s], A = 1.31, ux = e.h ? 1 : 0, uz = e.h ? 0 : 1, nx = e.h ? 0 : d.into, nz = e.h ? d.into : 0;
    acc.rbox('door', H[0], H[1], yF, yF + 2.05, w - .02, .04, Math.atan2(Math.cos(A) * uz + Math.sin(A) * nz, Math.cos(A) * ux + Math.sin(A) * nx));
  }
  if (!interior) return;
  stairs(acc, sp, yF, h);
  // الأرضيات حسب الغرفة (تشطيب كامل) أو لياسة أرضية (عظم)
  for (const p of sp) {
    const rs = p.sub.length ? p.sub : [p];
    for (const q of rs) { const [x, z, w, d] = q.rect;
      const k = fin === 'shell' ? 'fScreed' : floorKey(p, q.label || '');
      if (p.type !== 'core') acc.box(k, x, yF, z, x + w, yF + .02, z + d);
      if (fin === 'full' && opt.furn && lod >= 400) furnish(acc, p, q, yF + .02);
    }
  }
}
function coreWall(wl, a, b, sp){ return sp.some(p => p.type === 'core' && (() => { const [x, z, w, d] = p.rect; return wl.h ? (Math.abs(wl.c - z) < .05 || Math.abs(wl.c - z - d) < .05) && a < x + w && b > x : (Math.abs(wl.c - x) < .05 || Math.abs(wl.c - x - w) < .05) && a < z + d && b > z; })()); }
const put = (acc, key, hor, a, b, c0, c1, y0, y1) => hor ? acc.box(key, a, y0, c0, b, y1, c1) : acc.box(key, c0, y0, a, c1, y1, b);
function union(iv){ iv.sort((p, q) => p[0] - q[0]); const o = []; for (const v of iv) { const l = o[o.length - 1]; if (l && v[0] <= l[1] + 1e-3) l[1] = Math.max(l[1], v[1]); else o.push([v[0], v[1]]); } return o; }
function minus(iv, cut){ let out = iv; for (const [c0, c1] of cut) { const nx = []; for (const [a, b] of out) { if (c1 <= a || c0 >= b) { nx.push([a, b]); continue; } if (c0 > a) nx.push([a, c0]); if (c1 < b) nx.push([c1, b]); } out = nx; } return out.filter(([a, b]) => b - a > 0.02); }
const RX = {bath:/حمام|bath/i, kit:/مطبخ|kitchen/i, bed:/نوم|bed/i, liv:/معيشة|جلسة|living|lounge/i, din:/سفرة|dining/i, hall:/صالة|ممر|مدخل|hall|corr|entry/i, laun:/غسيل|laundry/i, store:/مخزن|store/i};
function floorKey(p, l){
  if (RX.bath.test(l) || RX.laun.test(l)) return 'fCer';
  if (RX.kit.test(l)) return 'fTile';
  if (RX.bed.test(l) && !RX.liv.test(l)) return 'fWood';
  if (/lobby|recep|corr|rest/.test(p.type)) return 'fMarble';
  if (/shop|office|store/.test(p.type)) return 'fTile';
  return 'fMarble';
}
// السلم: قلبتين بينهم بسطة جوه الـ core، والأسانسير فتحة
function stairs(acc, sp, yF, h){
  for (const p of sp) if (p.type === 'core') {
    const [x, z, w, d] = p.rect, hor = w >= d, L = (hor ? w : d) * 0.6, D = hor ? d : w, n = Math.max(8, Math.round((h / 2) / 0.17)), tr = (L - 1.3) / n, rise = h / 2 / n;
    const sb = (k, u0, v0, u1, v1, y0, y1) => hor ? acc.box(k, x + u0, y0, z + v0, x + u1, y1, z + v1) : acc.box(k, x + v0, y0, z + u0, x + v1, y1, z + u1);
    for (let k = 0; k < n; k++) {
      sb('stair', .1 + k * tr, .1, .1 + (k + 1) * tr, D / 2 - .05, yF, yF + (k + 1) * rise);                          // القلبة الأولى
      sb('stair', L - 1.2 - (k + 1) * tr, D / 2 + .05, L - 1.2 - k * tr, D - .1, yF, yF + h / 2 + (k + 1) * rise);   // القلبة التانية راجعة
    }
    sb('stair', L - 1.2, .1, L - .1, D - .1, yF, yF + h / 2);   // البسطة
    sb('int', .1, D / 2 - .07, L - 1.2, D / 2 + .07, yF, yF + h - SL);   // حيطة بين القلبتين
  }
}
/* الفرش: كل غرفة حسب اسمها. الأبعاد بالمتر (سرير مزدوج 1.6×2، كنبة 2.2×0.9، ترابيزة سفرة 1.6×0.9 ...) */
function furnish(acc, p, q, y){
  if (!MD.ready) { loadModels(); return furnishBox(acc, p, q, y); }
  const [x, z, w, d] = q.rect, l = q.label || '', hor = w >= d, L = Math.max(w, d), S = Math.min(w, d);
  if (S < 1.4) return;
  // u على الضلع الطويل وv على القصير. face = اتجاه وش القطعة (v+ يعني بتبص لجوه من حيطة v=0)
  const W = (u, v) => hor ? [x + u, z + v] : [x + v, z + u];
  const DIR = {'v+': hor ? [0, 1] : [1, 0], 'v-': hor ? [0, -1] : [-1, 0], 'u+': hor ? [1, 0] : [0, 1], 'u-': hor ? [-1, 0] : [0, -1]};
  // بتحط الموديل وضهره على الحيطة: along = مكانه على الحيطة، wall = 'v0' / 'vS' / 'u0' / 'uL'
  const fit = (name, wall, along, off = .05, yy = 0) => { const sz = modelSize(name); if (!sz) return null; const [mw, mh, md] = sz;
    const face = {v0:'v+', vS:'v-', u0:'u+', uL:'u-'}[wall], dep = md / 2 + off, pos = {v0:[along, dep], vS:[along, S - dep], u0:[dep, along], uL:[L - dep, along]}[wall];
    const [wx, wz] = W(pos[0], pos[1]), dr = DIR[face]; acc.put('f:' + name, wx, y + yy, wz, Math.atan2(dr[0], dr[1]), MD.kit); return sz; };
  const at = (name, u, v, face, yy = 0) => { if (!modelSize(name)) return; const [wx, wz] = W(u, v), dr = DIR[face]; acc.put('f:' + name, wx, y + yy, wz, Math.atan2(dr[0], dr[1]), MD.kit); };
  const fits = (name, room) => { const s2 = modelSize(name); return s2 && s2[0] <= room; };
  if (RX.bath.test(l)) {
    const t = modelSize('toilet') || [.5, .8, .7]; fit('toilet', 'v0', .1 + t[0] / 2);
    if (L > 1.7) fit('bathroomSink', 'v0', .25 + t[0] + .35);
    if (L > 2.6 && S >= 1.6) fit('bathtub', 'uL', S / 2); else if (L > 2.1) fit('shower', 'uL', S / 2);
    return;
  }
  if (RX.kit.test(l)) {
    const cw = (modelSize('kitchenCabinet') || [.6])[0], n = Math.max(1, Math.floor((L - .8) / cw));
    for (let i = 0; i < n; i++) fit(i === 1 ? 'kitchenSink' : i === 3 ? 'kitchenStove' : 'kitchenCabinet', 'v0', .05 + (i + .5) * cw);
    if (L - .05 - n * cw > .7) fit('kitchenFridge', 'v0', L - .45);
    if (S > 2.8 && L > 3.2) fit('kitchenBar', 'vS', L / 2, .6);
    return;
  }
  if (RX.bed.test(l) && !RX.liv.test(l)) {
    const dbl = w * d >= 11.5 && S >= 2.6, bed = dbl ? 'bedDouble' : 'bedSingle', bs = modelSize(bed) || [1.6, .6, 2.1];
    if (bs[2] + .3 > S && bs[2] + .3 <= L) { fit(bed, 'u0', S / 2); return; }   // الأوضة ضيقة: السرير على الحيطة القصيرة
    fit(bed, 'v0', L / 2);
    const ns = modelSize('cabinetBed') || [.5, .5, .4];
    if (L / 2 - bs[0] / 2 > ns[0] + .1) fit('cabinetBed', 'v0', L / 2 - bs[0] / 2 - ns[0] / 2 - .05);
    if (L / 2 - bs[0] / 2 > ns[0] + .1) fit('cabinetBed', 'v0', L / 2 + bs[0] / 2 + ns[0] / 2 + .05);
    if (S - bs[2] > 1.4) { const ww = modelSize('bookcaseClosedWide'); if (ww && ww[0] < L - .4) fit('bookcaseClosedWide', 'vS', ww[0] / 2 + .2); }
    return;
  }
  if (RX.liv.test(l) || /lobby|recep/.test(p.type)) {
    const so = modelSize('loungeSofa') || [2, .8, .9];
    if (S > 2.4) { at('rugRectangle', L / 2, Math.min(S / 2, so[2] + 1), 'v+'); fit('loungeSofa', 'v0', L / 2); at('tableCoffee', L / 2, so[2] + .65, 'v+'); }
    if (S > 3.2) { fit('cabinetTelevision', 'vS', L / 2); const tv = modelSize('cabinetTelevision'); fit('televisionModern', 'vS', L / 2, .12, tv ? tv[1] : .5); }
    if (L / 2 - so[0] / 2 > 1) fit('loungeChair', 'u0', Math.min(S - .6, so[2] + .6));
    fit('pottedPlant', 'uL', .4);
    if (S > 3) fit('lampRoundFloor', 'uL', S - .4);
    if (p.type === 'recep' || p.type === 'lobby') fit('kitchenBar', 'uL', S / 2, .8);
    return;
  }
  if (RX.din.test(l) || p.type === 'rest') {
    const tabs = p.type === 'rest' ? Math.max(1, Math.floor(L / 3)) : 1, ts = modelSize('table') || [1.6, .75, .9];
    for (let k = 0; k < tabs; k++) { const c = (k + .5) * L / tabs, vc = S / 2; at('table', c, vc, 'u+');
      for (const du of [-.45, .45]) { at('chairCushion', c + du, vc - ts[0] / 2 - .25, 'v+'); at('chairCushion', c + du, vc + ts[0] / 2 + .25, 'v-'); } }
    return;
  }
  if (p.type === 'office') {
    const ds = modelSize('desk') || [1.4, .75, .7];
    for (let u = .4 + ds[0] / 2; u + ds[0] / 2 < L - .3; u += ds[0] + .6) for (let v = .5 + ds[2] / 2; v + ds[2] / 2 < S - 1; v += ds[2] + 1.4) { at('desk', u, v, 'v-'); at('chairDesk', u, v + ds[2] / 2 + .4, 'v-'); }
    return;
  }
  if (p.type === 'shop') { const bw = (modelSize('bookcaseOpen') || [1])[0]; for (let u = bw / 2 + .1; u + bw / 2 < L - .1; u += bw + .02) fit('bookcaseOpen', 'vS', u); fit('kitchenBar', 'v0', L - 1.2, 1); return; }
  if (RX.laun.test(l)) { fit('washer', 'v0', .4); if (L > 1.4) fit('dryer', 'v0', 1.05); return; }
  if (RX.hall.test(l) && /مدخل|entry/i.test(l)) { fit('coatRackStanding', 'u0', .4); return; }
  if (RX.store.test(l) || p.type === 'store') { const bw = (modelSize('bookcaseOpen') || [1])[0]; for (let u = bw / 2 + .05; u + bw / 2 < L; u += bw + .02) fit('bookcaseOpen', 'v0', u); return; }
}
function furnishBox(acc, p, q, y){
  const [x, z, w, d] = q.rect, l = q.label || '', B = (k, a, b, c, e, f, g) => acc.box(k, a, b, c, e, f, g);
  const L = Math.max(w, d), S = Math.min(w, d), hor = w >= d;
  // إحداثيات محلية: u على الضلع الطويل، v على القصير
  const bx = (k, u0, v0, u1, v1, y0, y1) => hor ? B(k, x + u0, y + y0, z + v0, x + u1, y + y1, z + v1) : B(k, x + v0, y + y0, z + u0, x + v1, y + y1, z + u1);
  if (S < 1.4) return;
  if (RX.bath.test(l)) {
    bx('white', .1, .1, .5, .7, 0, .42); bx('white', .1, .1, .3, .7, .42, .8);              // تواليت
    if (L > 1.6) { bx('cab', .7, .05, 1.4, .55, 0, .85); bx('white', .8, .1, 1.3, .5, .85, .9); }   // حوض
    if (L > 2.2) { bx('fCer', L - 1, .05, L - .05, .95, 0, .05); bx('glass', L - 1.05, .05, L - 1.02, .95, .05, 2.0); }   // دش
    return;
  }
  if (RX.kit.test(l)) {
    bx('cab', .05, .05, L - .05, .65, 0, .86); bx('counter', .05, .05, L - .05, .68, .86, .9); bx('cab', .05, .05, L - .05, .4, 1.5, 2.2);
    if (L > 2.5) bx('metal', L - .8, .05, L - .1, .75, 0, 1.85);
    if (S > 2.6 && L > 3) { bx('counter', L / 2 - .7, S - 1.2, L / 2 + .7, S - .6, 0, .9); }
    return;
  }
  if (RX.bed.test(l) && !RX.liv.test(l)) {
    const dbl = w * d >= 11.5 && S >= 2.6, bw = dbl ? 1.6 : 1.0, c = L / 2;
    bx('wood', c - bw / 2 - .05, .02, c + bw / 2 + .05, .1, 0, 1.1);                  // ظهر السرير
    bx('wood', c - bw / 2, .1, c + bw / 2, 2.1, 0, .3); bx('linen', c - bw / 2 + .02, .1, c + bw / 2 - .02, 2.08, .3, .5);
    bx('fab', c - bw / 2 + .1, .15, c - .05, .55, .5, .62); if (dbl) bx('fab', c + .05, .15, c + bw / 2 - .1, .55, .5, .62);
    bx('fab2', c - bw / 2 + .02, 1.3, c + bw / 2 - .02, 2.1, .5, .53);
    if (c - bw / 2 > .7) bx('wood', c - bw / 2 - .55, .05, c - bw / 2 - .1, .5, 0, .5);
    if (L - (c + bw / 2) > .7) bx('wood', c + bw / 2 + .1, .05, c + bw / 2 + .55, .5, 0, .5);
    if (S > 2.9) bx('wood', .1, S - .62, Math.min(L - .1, 2.4), S - .05, 0, 2.2);      // دولاب
    return;
  }
  if (RX.liv.test(l) || /lobby|recep/.test(p.type)) {
    const sw = Math.min(2.6, L - .6);
    bx('rug', L / 2 - sw / 2, .9, L / 2 + sw / 2, Math.min(S - .4, 2.9), 0, .015);
    bx('fab2', L / 2 - sw / 2, .1, L / 2 + sw / 2, .95, 0, .42); bx('fab2', L / 2 - sw / 2, .1, L / 2 + sw / 2, .3, .42, .85);
    bx('fab', L / 2 - sw / 2 + .1, .35, L / 2 + sw / 2 - .1, .9, .42, .5);
    bx('wood', L / 2 - .5, 1.3, L / 2 + .5, 1.85, 0, .4);
    if (S > 3) { bx('wood', L / 2 - 1, S - .45, L / 2 + 1, S - .05, 0, .5); bx('black', L / 2 - .75, S - .3, L / 2 + .75, S - .25, .8, 1.65); }
    bx('plant', .2, .2, .6, .6, 0, 1.1);
    if (p.type === 'recep' || p.type === 'lobby') bx('counter', L - 2.6, S - 1.2, L - .4, S - .6, 0, 1.1);
    return;
  }
  if (RX.din.test(l) || p.type === 'rest') {
    const tabs = p.type === 'rest' ? Math.max(1, Math.floor(L / 3)) : 1;
    for (let k = 0; k < tabs; k++) { const c = (k + .5) * L / tabs, vc = S / 2;
      bx('wood', c - .8, vc - .45, c + .8, vc + .45, .72, .76); bx('metal', c - .05, vc - .05, c + .05, vc + .05, 0, .72);
      for (const du of [-.5, 0, .5]) for (const sg of [-1, 1]) { const cu = c + du, cv = vc + sg * .7; bx('fab', cu - .2, cv - .2, cu + .2, cv + .2, .42, .47); bx('fab', cu - .2, sg > 0 ? cv + .16 : cv - .2, cu + .2, sg > 0 ? cv + .2 : cv - .16, .47, .9); bx('metal', cu - .02, cv - .02, cu + .02, cv + .02, 0, .42); } }
    return;
  }
  if (p.type === 'office' || /office/.test(p.type)) {
    for (let u = .6; u + 1.4 < L - .3; u += 1.8) for (let v = .6; v + .7 < S - .6; v += 2.0) { bx('wood', u, v, u + 1.4, v + .7, .72, .75); bx('metal', u + .05, v + .05, u + .1, v + .65, 0, .72); bx('metal', u + 1.3, v + .05, u + 1.35, v + .65, 0, .72); bx('black', u + .5, v + .1, u + .9, v + .14, .75, 1.1); bx('fab2', u + .5, v + .9, u + .95, v + 1.35, .45, .52); }
    return;
  }
  if (p.type === 'shop') {
    bx('shelf', .1, S - .5, L - .1, S - .05, 0, 2.0); bx('counter', L - 2.2, 1, L - .4, 1.6, 0, 1.0);
    for (let u = .8; u + .8 < L - 2.5; u += 2) bx('shelf', u, S / 2 - .3, u + .8, S / 2 + .3, 0, 1.4);
    return;
  }
  if (RX.laun.test(l)) { bx('white', .1, .1, .7, .7, 0, .85); return; }
  if (RX.store.test(l) || p.type === 'store') { bx('shelf', .05, .05, L - .05, .45, 0, 2.0); return; }
}

window.BIM = {Acc, floor, mat, SL, MD, loadModels, CARS};
})();
