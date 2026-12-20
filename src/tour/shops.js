let zoomed14 = !1;

const cross14 = !0;

const cRoads = [ [ [ -4, 105 ], [ -2.8, 81 ], [ -1.7, 57 ], [ -.5, 34 ], [ 0, 14 ], [ 0, 0 ], [ 1, -16 ], [ 1.65, -54 ], [ 1.4, -100 ] ], [ [ 1, -9 ], [ 35, -8.8 ], [ 53, -9.45 ], [ 101, -10.1 ] ], [ [ 1, -16.1 ], [ -16, -16.6 ], [ -48, -17.7 ] ], [ [ -101, -61 ], [ -59, -58.5 ], [ 1.65, -54 ], [ 39, -54 ], [ 55, -58 ], [ 101, -57 ] ], [ [ -48, -17.7 ], [ -48.9, 5.7 ] ], [ [ 35, -8.8 ], [ 35, 18 ], [ 36, 59 ] ], [ [ 51, -9.4 ], [ 50, -54.8 ] ], [ [ 35, 59 ], [ 66, 60 ], [ 100, 62 ] ], [ [ -2.8, 81 ], [ -65, 78 ], [ -101, 78 ] ] ];

const cSpots = [ [ "正街", .47, 26.5, -.015, .246 ], [ "市楼南面", -.27, 16, .018, .334 ], [ "楼东街口", 1.4, -9, Math.PI / 2, .044 ], [ "西巷口", 1, -16.1, -1.613, .034 ], [ "北侧横街", 1.61, -54, Math.PI - .014, .116 ], [ "市楼北面", 1.43, -26, Math.PI + .05, .268 ], [ "楼东街回望市楼", 15.1, -10.18, -1.976, .486 ], [ "西边巷道", -33, -17.3, 1.283, .108 ], [ "东侧窄巷", 35, 23, -.024, .015 ], [ "横街西段", -23, -55.41, 1.618, .04 ] ];

if (cross14) {
  cRoads[1] = [ [ 0, 0 ], [ 7, 0 ], [ 17, -2.7 ], [ 35, -8.8 ], [ 53, -9.45 ], [ 101, -10.1 ] ];
  cRoads[2] = [ [ 0, 0 ], [ -8, 0 ], [ -16, -2.4 ], [ -27, -8.1 ], [ -41, -15.1 ], [ -45, -15.58 ], [ -58, -14 ], [ -101, -14 ] ];
  cSpots[2] = [ "楼东街口", 7.7, -.15, 1.284, .033 ];
  cSpots[3] = [ "西券洞", -4.2, 0, -Math.PI / 2, .086 ];
  cSpots[6] = [ "从楼东街回望", 20.4, -4.17, -1.773, .34 ];
  cSpots[7] = [ "从楼西街回望", -17, -2.9, 1.743, .364 ];
}

function painted15(key, letters, vertical, tone, ink, stroke) {
  const c = document.createElement("canvas"), ctx = c.getContext("2d"), w = c.width = vertical ? 384 : 1024, h = c.height = vertical ? 856 : 240;
  ctx.fillStyle = tone;
  ctx.fillRect(0, 0, w, h);
  ctx.lineWidth = vertical ? 18 : 4;
  ctx.strokeStyle = stroke;
  ctx.strokeRect(12, 12, w - 24, h - 24);
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, w - 52, h - 52);
  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = (vertical ? 278 : 184) + "px KaiTi,STKaiti,FangSong,serif";
  ctx.lineWidth = vertical ? 5 : 3;
  let chars = [ ...letters ];
  vertical || chars.reverse();
  for (const [i, ch] of chars.entries()) {
    const x = vertical ? w / 2 : w / 2 + 219 * (i - (chars.length - 1) / 2);
    const y = vertical ? h / 2 + 318 * (i - (chars.length - 1) / 2) : h / 2;
    ctx.save();
    ctx.translate(x, y + 9);
    ctx.rotate(.06 * (rand() - .5));
    ctx.fillText(ch, 0, 0);
    ctx.strokeText(ch, 0, 0);
    ctx.restore();
  }
  const im = ctx.getImageData(0, 0, w, h), q = im.data;
  for (let j = 0; j < h; j++) {
    const a = .86 + .058 * Math.sin(1.255 * j) + .032 * Math.sin(.27 * j) + .14 * rand();
    for (let i = 0; i < w; i++) {
      let k = 4 * (i + w * j), t = a + .22 * (rand() - .6) + .04 * Math.sin(1.8 * i) + .039 * Math.sin(.082 * j + .035 * i);
      rand() > .992 && (t *= .47);
      for (let u = 0; u < 3; u++) q[k + u] *= t;
    }
  }
  ctx.putImageData(im, 0, 0);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = Math.min(quality.anisotropy, 4);
  material[key] = new T.MeshStandardMaterial({
    map: t,
    roughness: 1,
    side: T.FrontSide
  });
}

function facade15(s) {
  const r = 9.65, mid = (4.2 + r) / 2, A = 9.91, Z = 13.795, L = 7.77;
  const H = s > 0 ? 3.55 : 3.73, timber = s > 0 ? "walnut" : "faded15", accent = s > 0 ? "faded15" : "teal15";
  const box = (m, x, y, z, v, h, w, t = 1) => cube(m, s * x, y, z, v, h, w, 0, 0, t);
  const q = (m, x, y, z, v, h, w, k = 2.4, t = 1) => panelBox(m, s * x, y, z, v, h, w, 0, k, t);
  const bar = (m, d, y, z, D, Y, U, w, b = !0, t = 1) => beam(m, [ s * d, y, z ], [ s * D, Y, U ], w, b, t);
  const lock = (x, z, v, w) => solid(s * x, z, v, w);
  const roofHeight = H + (s > 0 ? 1.11 : 1.19);
  q("floor4", mid, .055, Z, 5.76, .14, L, 2.6, .81);
  for (let j = 0; j < 24; j++) rand();
  for (let z of [ A, 17.68 ]) {
    lock(mid, z, 5.76, .26);
    q("masonry", mid, .5 * H, z, 5.76, H, .26, 3.72);
    q("old", mid, .36, z, 5.81, .72, .282, 3.8);
    q("paperwall", mid, 1.94, z + (z === A ? .137 : -.137), 5.43, 2.56, .024, 3.8, .78);
    q("masonry", 4.021, .48 * H, z, .37, .96 * H, .34, 3.5);
    box("step", 3.99, .245, z, .484, .49, .42);
  }
  for (let d of [ 4.2, r ]) {
    const a = 4.2 === d ? -1 : 1;
    box("blackwood", d, H - .303, Z, .271, .32, L);
    box(timber, d, H - .144, Z, .35, .145, L);
    box("cedar", d, 2.575, Z, .245, .154, L);
    box("blackwood", d, 2.48, Z, .291, .061, L);
    for (let z of [ 10.235, 12.63, 14.94, 17.35 ]) {
      bar(timber, d, .407, z, d, H - .155, z, .226, !1);
      for (let i = 0; i < 3; i++) box(1 === i ? "blackwood" : timber, d + a * (.065 * i), H - .56 + .125 * i, z, .303 + .194 * i, .126, .278 + .067 * i);
      bar(timber, d, H - .826, z, d + .61 * a, H - .178, z, .1);
      box("bronze", d, .697, z, .233, .047, .229);
    }
    for (let t of [ -1, 1 ]) {
      let u = Z + 2.41 * t;
      lock(d, u, .276, 2.94);
      if (d === r) {
        q("masonry", d, 1.748, u, .279, 3.446, 2.942, 3.2);
        q("paperwall", d - .146, 1.91, u, .02, 2.873, 2.932, 3.56);
        box(timber, d + .146, .881, u, .097, .086, 2.669);
        box("dark", d + .166, 1.718, u, .096, 1.491, 1.86);
        box("paper", d + .221, 1.718, u, .021, 1.446, 1.813);
        for (let j = -6; j <= 6; j++) box("walnut", d + .254, 1.718, u + .155 * j, .066, 1.511, j % 3 ? .039 : .069);
        for (let j = -3; j <= 3; j++) box("walnut", d + .26, 1.718 + .245 * j, u, .071, .049, 1.94);
      } else {
        q("old", d, .464, u, .282, .737, 2.923, 3.25);
        box(timber, d, .817, u, .468, .102, 2.892);
        box("blackwood", d - .127, .758, u, .336, .06, 2.91);
        for (let j = 0; j < 3; j++) {
          let z = Z + t * (1.63 + .743 * j);
          box("walnut", d - .164, .509, z, .056, .443, .687);
          box(accent, d - .198, .505, z, .025, .367, .608);
          box(timber, d - .217, .494, z, .031, .316, .558);
        }
        shutterSet23(s, d, u, btm23(s, t));
      }
    }
    for (let z of [ 11.43, 13.785, 16.14 ]) {
      const h = H - .472 - 2.639;
      box("blackwood", d, 2.637 + .5 * h, z, .171, h, 2.28);
      box("paper", d + .084 * a, 2.637 + .5 * h, z, .018, h - .093, 2.207);
      shopWindow23(s, d, a, z, h, timber, accent);
    }
    for (let z of [ 12.746, 14.831 ]) {
      box(timber, d, 1.33, z, .193, 2.327, .128);
      box("walnut", d - .488 * a, 1.323, z, .991, 2.294, .091);
      for (let k = 0; k < 5; k++) box("boards", d - a * (.129 + .179 * k), 1.315, z + .054 * (z < 13 ? 1 : -1), .172, 2.209, .042, .79 + .21 * rand());
      for (let h of [ .43, 1.595, 2.227 ]) box("walnut", d - .488 * a, h, z, .973, .102, .18);
      box("iron", d - .801 * a, 1.161, z, .132, .193, .156);
      bead("bronze", s * (d - .801 * a), 1.156, z + (z < 13 ? .094 : -.094), .07);
      lock(d - .49 * a, z, .997, .154);
    }
    box("step", d, .137, Z, .351, .071, 1.901);
  }
  for (let z of [ 10.22, 12.64, 14.94, 17.36 ]) {
    box("walnut", mid, 3.091, z, 5.54, .225, .227);
    bar("blackwood", mid, 3.125, z, mid, roofHeight - .077, z, .207);
    for (let c of [ -1, 1 ]) bar("cedar", mid, 3.211, z, mid + 1.497 * c, roofHeight - .717, z, .132);
  }
  const m = "plaque15" + s;
  painted15(m, s > 0 ? "糧油雜貨" : "棉布綢緞", !1, s > 0 ? "#3d261c" : "#273734", "#f5d18a", "#a57945");
  box("blackwood", 3.948, 2.966, Z, .153, .729, 2.826);
  box(timber, 3.857, 2.966, Z, .08, .675, 2.79);
  const g = new T.PlaneGeometry(2.67, .599);
  g.rotateY(-s * Math.PI / 2);
  g.translate(3.808 * s, 2.966, Z);
  batchGeom(g, m);
  for (let k of [ -1, 1 ]) {
    box("bronze", 3.814, 2.965, Z + 1.361 * k, .036, .644, .04);
    box("bronze", 3.822, 2.966 + .316 * k, Z, .037, .019, 2.716);
  }
  !function(s, d, z, top, txt, alt) {
    const key = "cloth15" + txt;
    material[key] || painted15(key, txt, !0, alt ? "#223c50" : "#e0c393", alt ? "#edd8a9" : "#32271b", alt ? "#cead71" : "#833322");
    let X = s * d;
    for (let a of [ -1, 1 ]) {
      const g = new T.PlaneGeometry(.615, 1.31, 14, 30), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let x = a * p.getX(i), y = p.getY(i), f = .5 - y / 1.31;
        p.setXYZ(i, X + x - .061 * s * f * f, top + y - .655 + .019 * f * Math.sin(9 * x + 1.5), z + .004 * a + (.012 + .035 * f) * Math.sin(16 * x + 3 * f) + .041 * f * f);
      }
      if (a < 0) {
        const I = g.index.array;
        for (let j = 0; j < I.length; j += 3) [I[j], I[j + 1]] = [ I[j + 1], I[j] ];
      }
      g.computeVertexNormals();
      batchGeom(g, key);
    }
    beam("walnut", [ 4.173 * s, top + .18, z ], [ 2.063 * s, top + .18, z ], .081);
    beam("cedar", [ 3.103 * s, top + .196, z ], [ 3.633 * s, top + .62, z ], .065, !0);
    bead("bronze", 2.063 * s, top + .18, z, .13);
    for (let k of [ -1, 1 ]) beam("rope15", [ X + .218 * k, top + .22, z ], [ X + .218 * k, top - .021, z ], .026);
    cube("walnut", X, top, z, .696, .039, .046);
  }(s, 2.653, s > 0 ? 16.84 : 16.12, H - .47, s > 0 ? "雜貨" : "布匹", s < 0);
}

function goods15(s) {
  const wares = [];
  const east = s > 0, pi = Math.PI;
  const box = (m, x, y, z, w, h, d, a = 0, t = 1) => cube(m, s * x, y, z, w, h, d, s * a, 0, t);
  const bar = (m, x, y, z, X, Y, Z, w, sq = !1, t = 1) => beam(m, [ s * x, y, z ], [ s * X, Y, Z ], w, sq, t);
  const obj = (shape, m, x, y, z, w, h, d, a = 0, t = 1) => {
    dummy.position.set(s * x, y, z);
    dummy.rotation.set("ellipse" === shape ? -pi / 2 : 0, a * s, 0, "YXZ");
    submit(shape, m, w, h, d, t);
  };
  const ring = (m, x, y, z, r, t = .66) => obj("hoop", m, x, y, z, r, r * t, r);
  const disk = (m, x, y, z, r, h) => obj("bar", m, x, y + h / 2, z, r, h, r);
  const ao = (x, y, z, w, d) => obj("ellipse", "soilShadow", x, y + .002, z, w, d, 1);
  const fixed = (x, z, w, d) => {
    solid(s * x, z, w, d);
    ao(x, .125, z, w + .5, d + .48);
  };
  const wood = "walnut", trim = "blackwood";
  function chest(x, z, w, d, h, n, dir = 1) {
    fixed(x, z, w, d);
    box(trim, x, (h + .125) / 2, z, w - .088, h - .125, d - .089);
    box(wood, x, h - .038, z, w, .076, d);
    box("cedar", x, h - .077, z, w - .027, .018, d - .02);
    box("cedar", x, .23, z, w - .065, .081, d - .051);
    const face = z + dir * (d / 2 - .029);
    for (let i = 0; i < n; i++) {
      let u = x + w * (i + .5) / n - w / 2, W = w / n - .081, H = h - .451;
      box(wood, u, .29 + H / 2, face, W, H, .04, 0, .76 + .25 * rand());
      box("cedar", u, .29 + H / 2, face + .021 * dir, W - .08, H - .082, .025, 0, .69);
      for (let k of [ -1, 1 ]) box("willow", u, .29 + H / 2 + k * (.5 * H - .035), face + .025 * dir, W - .068, .009, .017, 0, .74);
      place23("pull23", "copper23", s * u, h - .214, face + .043 * dir, 1 === dir ? 0 : Math.PI, .694, .613, .57, .96);
    }
  }
  function bottle(x, y, z, m, w, h, wrapped = false) {
    ceramic23(m, s * x, y, z, w, h, true);
    // Preserve the lid instance, pre-baked lighting and random stream. The
    // paper seal covers a recessed stopper rather than a wide wooden lid.
    if (wrapped) {
      const lids = groups["jarLid23 pear23"];
      const matrix = lids[lids.length - 1][0];
      matrix.scale(new T.Vector3(.65, .48, .65));
      matrix.elements[13] -= h * .024;
    }
    ao(x, y, z, 1.38 * w, 1.25 * w);
  }
  function bundle(x, y, z, w, d) {
    const ang = .116 * (chance23() - .5);
    place23("parcel23", "kraft23", s * x, y, z, ang, w, .129, d, .73 + .327 * chance23());
    place23("twine23", "string23", s * x, y, z, ang, w, .129, d, .77 + .19 * chance23());
  }
  chest(7.04, 10.345, 4.27, .55, .775, 6);
  box(trim, 7.04, 1.652, 10.11, 4.21, 1.826, .059);
  for (let i = 0; i <= 5; i++) {
    box(wood, 4.97 + .827 * i, 1.663, 10.367, .059, 1.86, .464);
    box("cedar", 4.97 + .827 * i, 1.69, 10.605, .035, 1.803, .017);
  }
  for (let j = 0; j <= 4; j++) {
    let h = .788 + .45 * j;
    box(wood, 7.04, h - .027, 10.366, 4.2, .05, .492);
    box("cedar", 7.04, h - .03, 10.619, 4.214, .017, .02);
  }
  box(trim, 7.04, 2.608, 10.359, 4.33, .079, .604);
  box("cedar", 7.04, 2.661, 10.359, 4.39, .032, .64);
  const cloths = [ "indigo", "gingham23", "stripe", "claret", "greenPrint23", "cotton", "cloth", "stripe" ];
  function stack(x, y, z, n, w = .668, d = .402, start = 0) {
    // Keep instance order and the house RNG stream intact for the baked lighting.
    const bay = Math.round((x - 5.3835) / .827), tier = Math.round((y - .788) / .45);
    const shelf = z < 10.5, hand = shelf ? Math.cos(bay * 8 + tier * 5) : 0;
    const thick = shelf ? .093 + .015 * hand : .108;
    for (let i = 0; i < n; i++) {
      const shift = hand * (i / n - .5);
      obj("fold23", cloths[(i + start) % cloths.length], x + .044 * rand() - .02 + .045 * shift,
        y + (thick - .004) * i, z + .031 * rand() - .014 + .024 * shift,
        w * (.95 + .051 * rand() - .11 * Math.abs(hand)), thick, d,
        .098 * (rand() - .5) + .081 * shift, (.77 + .31 * rand()) * (1 - .18 * Math.max(0, hand)));
    }
  }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
    const x = 5.3835 + .827 * i, y = .788 + .45 * j, k = i + 5 * j;
    if (east) if (k % 4 == 3 || 0 === k) for (let n of [ -1, 1 ]) for (let t = 0; t < (k % 3 == 1 ? 2 : 3); t++) bundle(x + .183 * n, y + .128 * t, 10.367, .32, .336); else {
      let N = k % 3 == 0 ? 3 : 2;
      for (let l = 0; l < N; l++) {
        let u = x + .73 / N * (l - (N - 1) / 2);
        let m = [ "blackpot", "clay4", "china", "cobalt" ][k % 4], w = .62 / N, h = .246 + .098 * rand() + (2 === N ? .034 : 0);
        const depth = 10.383 + .043 * Math.sin(2 * k + 3.7 * l);
        u += .016 * Math.sin(1.2 * k + 5 * l);
        const phase = k * 3 + l;
        const shape = [ .92, .77, 1, .83, .96 ][phase % 5];
        w *= [ .91, 1.03, .83, .96 ][phase % 4];
        h = Math.min(.363, h * shape);
        const wrapped = phase % 4 !== 0 && "china" !== m;
        bottle(u, y, depth, m, w, h, wrapped);
        if (wrapped) wares.push({x: u, y, z: depth, w, h, phase});
        if ("china" !== m) box("brownpaint", u, y + .563 * h, depth - .004 + .5 * w, .082, .097, .013, 0, 1.3); else for (let r of [ .46, .69 ]) ring("cobalt", u, y + h * r, depth, w * (r > .58 ? 1.018 : .994), .65);
      }
    } else stack(x, y, 10.378, k % 3 == 1 ? 4 : 3, .732, .417, (i + 2 * j) % 7);
  }
  chest(6.58, 12.187, 3.552, .832, 1.03, 5);
  !function(x, y, z) {
    box(trim, x, 1.043, z, .445, .023, .238);
    for (let i = -1; i <= 1; i++) {
      box(wood, x, 1.065, z + [ -.11, -.043, .11 ][i + 1], .443, .035, .013);
      i && box(wood, x + .214 * i, 1.065, z, .017, .035, .221);
    }
    for (let j = -6; j <= 6; j++) {
      let u = x + .03155 * j, n = Math.floor(6 * rand());
      box("brass", u, y + .033, z, .006, .006, .207);
      for (let i = 0; i < 7; i++) obj("bead", i < 2 ? "brownpaint" : "cedar", u, y + .035, z + (i < 2 ? .024 * i - .092 : .022 * i - .025 - .045 + (i - 2 < n ? 0 : .05)), .029, .03, .019);
    }
  }(6.846, 1.031, 12.285);
  !function(x, y, z) {
    place23("book23", "cotton", s * x, 1.035, z, .091);
    place23("tie23", "string23", s * x, 1.035, z, .091);
    box("leg23", x, 1.077, z, .272, .005, .348, .091 * s);
    box("cotton", x - .074 * s, 1.08, 12.182, .048, .002, .183, .091 * s);
    obj("ricebowl", "blackpot", x + .176, y, 12.109, .114, .124, .114);
    for (let i = -1; i <= 1; i++) bar("willow", x + .176, 1.072, 12.109, x + .176 + .049 * i, y + .225 + .024 * i, 12.099, .008);
  }(7.323, 1.032, 12.223);
  for (const z of [ 11.39, 16.074 ]) {
    fixed(4.557, z, .443, 2.09);
    box(wood, 4.558, .504, z, .403, .758, 2.05);
    box("cedar", 4.557, .89, z, .44, .063, 2.09);
    for (let d of [ -1, 1 ]) box(trim, 4.557, .799, z + .948 * d, .43, .104, .084);
  }
  if (east) {
    for (let i = 0; i < 5; i++) {
      let z = 10.62 + .395 * i, h = [ .349, .477, .363, .419, .303 ][i];
      bottle(4.545, .922, z, [ "blackpot", "clay4", "china" ][i % 3], .345, h, i !== 2 && i !== 0);
      if (i !== 2 && i !== 0) wares.push({x: 4.545, y: .922, z, w: .345, h, phase: i});
      if (2 == i) for (let a of [ .46, .68 ]) ring("cobalt", 4.545, .922 + h * a, z, .353);
    }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 2 + j % 2; i++) bundle(4.548, .922 + .132 * i, 15.349 + .477 * j, .336, .395);
    const X = 5.719, Z = 12.164;
    box(trim, X, 1.074, Z, .767, .087, .352);
    box("cedar", X, 1.123, Z, .795, .022, .363);
    !function(X, Z) {
      const z = Z + .049;
      place23("beamScale23", "brass23", X, 1.134, Z, 0, 1, 1, 1, .983);
      beam("brass23", [ X - .563, 1.81, z ], [ X + .562, 1.81, z ], .023, !1, .948);
      for (let j = -8; j <= 8; j++) 0 !== j && beam("iron23", [ X + .053 * j, 1.79, z + .01 ], [ X + .053 * j, 1.825, z + .01 ], .004, !0);
      beam("iron23", [ X, 1.811, z ], [ X - .011, 1.668, z + .028 ], .012, !0);
      for (let s of [ -1, 1 ]) {
        let u = X + .506 * s;
        place23("doorRing", "brass23", u, 1.793, z, 0, .293, .348, .408);
        place23("panScale23", "brass23", u, 1.297, z, 0, 1, 1, 1, .969);
        for (let j = 0; j < 3; j++) {
          let t = 2 * j * Math.PI / 3, xx = u + .169 * Math.sin(t), zz = z + .169 * Math.cos(t);
          beam("iron23", [ u, 1.773, z ], [ xx, 1.366, zz ], .0056);
          bead("brass23", xx, 1.37, zz, .013, .018, .013);
        }
      }
      for (let j = 0; j < 4; j++) {
        let d = .094 - .014 * j;
        place23("weight23", "iron23", 6.152 + .111 * j, 1.031, 12.461 - .03 * chance23(), .57 + chance23(), d, 1.41 * d, d, 1.234);
      }
    }(X, Z);
    for (let j = 0; j < 2; j++) bundle(8.01, 1.031 + .126 * j, 12.11, .43, .36);
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    g.fillStyle = "#897656";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 6400; i++) {
      let v = 144 + Math.floor(110 * rand());
      g.fillStyle = "rgb(" + v + "," + (v - 8) + "," + (v - 21) + ")";
      g.beginPath();
      g.ellipse(256 * rand(), 256 * rand(), 1.7 + 1.7 * rand(), 1.7, rand() * pi, 0, 2 * pi);
      g.fill();
    }
    const skin = new T.CanvasTexture(c);
    skin.colorSpace = T.SRGBColorSpace;
    skin.anisotropy = Math.min(quality.anisotropy, 4);
    for (let i = 0; i < 4; i++) {
      const x = 5.414 + .83 * i, z = 15.356, m = "goods15heap" + i, h = [ .846, .911, .852, .938 ][i];
      material[m] = new T.MeshStandardMaterial({
        map: skin,
        color: [ 16759621, 9716017, 16771769, 10722899 ][i],
        roughness: .99,
        bumpMap: skin,
        bumpScale: .002
      });
      fixed(x, z, .814, .882);
      box(wood, x, (h + .125) / 2 - .026, z, .794, h - .125 - .052, .848);
      for (let j of [ -1, 1 ]) {
        box("cedar", x + .374 * j, h - .014, z, .044, .103, .818);
        box("cedar", x, h - .014, z + .427 * j, .81, .103, .047);
        box("brass", x + .29 * j, h - .115, z - .426, .036, .149, .012);
        box("brass", x + .29 * j, h - .376, z - .426, .036, .103, .012);
      }
      for (let y of [ .23, .422, .61 ]) box(trim, x, y, z - .428, .79, .019, .016);
      const mound = new T.PlaneGeometry(.712, .816, 25, 27), v = mound.attributes.position;
      for (let r = 0; r < v.count; r++) {
        let u = v.getX(r), w = v.getY(r);
        const heap = [.174, .113, .186, .14][i] - .37 * Math.hypot(u + .051 * Math.sin(i * 8), w + .037 * Math.cos(i * 13));
        const scoop = .049 * Math.exp(-48 * (u - .117 + .051 * i) ** 2 - 118 * (w - .127) ** 2);
        v.setZ(r, .009 * rand() + Math.max(0, heap) - scoop);
      }
      mound.rotateX(-pi / 2);
      mound.translate(x, h - .039, z);
      mound.computeVertexNormals();
      batchGeom(mound, m);
      0 !== i && 2 !== i || place23("grainSpoon23", "ash23", x + .06, h + .077, z, .37, .86, 1.18, .857, 1, -.217, 0);
    }
    for (let i = 0; i < 5; i++) {
      const x = 5.303 + .784 * i;
      fixed(x, 17.02, .742, .792);
      if (i % 2 == 0) bottle(x, .125, 17.02, 2 === i ? "clay4" : "blackpot", .74, .835); else for (let j = 0; j < 4; j++) obj("soft", 2 === j ? "reed" : "burlap", x, .258 + .245 * j, 17.02, .759, .285, .608, .1 * rand());
    }
    for (let j = 0; j < 2; j++) {
      fixed(8.947, 15.333 + .816 * j, .715, .715);
      bottle(8.947, .125, 15.333 + .816 * j, 1 === j ? "clay4" : "blackpot", .714, .81);
    }
  } else {
    function roll(m, x, y, z, w, h) {
      wares.push({x, y, z, w, h, phase: wares.length});
      disk(m, x, y, z, w, h);
      for (let i = 0; i < 3; i++) ring("cotton", x, y + h + .003, z, w * (.46 + .228 * i), .51);
      disk("willow", x, y + h, z, .292 * w, .023);
      disk(trim, x, y + h + .022, z, .183 * w, .002);
      for (let k of [ .25, .76 ]) disk("burlap", x, y + h * k, z, w + .008, .019);
      ao(x, y, z, 1.35 * w, 1.24 * w);
    }
    for (let i = 0; i < 7; i++) roll(cloths[(i + 1) % 8], 4.557, .922, 15.231 + .278 * i, .248, .616 + .487 * rand());
    for (let j = 0; j < 3; j++) stack(4.549, .922, 10.763 + .621 * j, j + 3, .398, .581, 3 * j);
    for (let j = 0; j < 2; j++) stack(5.39 + .682 * j, 1.03, 12.17, 3 - j, .649, .548, 4 * j);
    for (let i = 0; i < 3; i++) roll(cloths[i + 1], 7.791 + .185 * i, 1.03, 12.121, .172, .542 + .082 * i);
    bar(wood, 4.99, 2.619, 17.19, 9.185, 2.619, 17.19, .05);
    for (let x of [ 5.016, 9.154 ]) bar("iron23", x, 2.62, 17.54, x, 2.62, 17.138, .039);
    for (let i = 0; i < 5; i++) hangingTextile23([ "greenPrint23", "gingham23", "claret", "stripe", "indigo" ][i], -(5.467 + .809 * i), 2.616, 17.19, [ .741, .692, .772, .742, .683 ][i], [ 1.471, 1.538, 1.47, 1.596, 1.459 ][i], i);
    chest(7.079, 17.048, 4.184, .716, .718, 6, -1);
    for (let j = 0; j < 5; j++) stack(5.471 + .8 * j, .718, 16.949, 2, .739, .431, 3 * j);
    const x = 6.931, z = 15.55, y = .984;
    fixed(x, z, 3.401, 1.142);
    box(wood, x, y - .049, z, 3.401, .096, 1.142);
    for (let k of [ -1, 1 ]) {
      box("cedar", x, y - .157, z + .484 * k, 3.16, .158, .061);
      box(wood, x, .396, z + .481 * k, 3.13, .063, .04);
      for (let j of [ -1, 1 ]) box("cedar", x + 1.535 * j, .528, z + .484 * k, .099, .805, .094);
    }
    !function() {
      const y = .992;
      const sweep = .054 * Math.PI / 2, H = .619, fall = 1.012 + sweep + H;
      function cloth(u, v) {
        let d = v * fall, f = Math.max(0, (d - 1.012 - sweep) / H), g = Math.max(0, Math.min(.5 * Math.PI, (d - 1.012) / .054));
        let b = 1.248 * (u - .5), flutter = .028 * Math.sin(26 * u + .7 * f) + .011 * Math.sin(37 * u - 2.1 * f) + .006 * Math.cos(77 * u);
        const tuck = .031 * Math.sin(18 * u + .88 * f) * f;
        return [ b * (1 - .034 * f) - 6.117 + .012 * f, y - .054 * (1 - Math.cos(g)) - H * f + .086 * flutter + .028 * f * f * Math.sin(11 * u), 15.996 - Math.min(d, 1.012) - .054 * Math.sin(g) - .045 * f + flutter * f + tuck, b / .84 + .541, 1 - d / .84, .936 + .145 * Math.sin(24 * u) * f ];
      }
      patch23("indigo", 55, 69, cloth);
      for (let s of [ 0, 1 ]) {
        patch23("leg23", 2, 67, (u, v) => {
          let p = cloth(1 === s ? 1 - .018 * u : .018 * u, v);
          p[1] += .002;
          p[2] -= .002;
          return p;
        });
        patch23("stripe", 1, 33, (u, v) => {
          let p = cloth(1 === s ? .992 - .002 * u : .008 + .002 * u, v);
          p[1] += .004;
          p[2] -= .004;
          return p;
        });
      }
      for (let j = 1; j < 91; j++) {
        let [x, y, z] = cloth(j / 91, 1), h = .017 + .021 * chance23();
        beam(j % 5 ? "leg23" : "cotton", [ x, y + .003, z ], [ x + .006 * Math.sin(j), y - h, z - .004 ], .0034, !1, .93);
      }
      const cyl = new T.CylinderGeometry(.091, .091, 1.247, 26, 1, !0);
      const p = cyl.attributes.position, uv = cyl.attributes.uv;
      for (let j = 0; j < p.count; j++) uv.setXY(j, p.getY(j) / .84 + .541, .69 * uv.getX(j) - .23);
      cyl.rotateZ(Math.PI / 2);
      cyl.translate(-6.117, 1.085, 15.942);
      batchGeom(cyl, "indigo");
      for (let k of [ -1, 1 ]) {
        let x = .626 * k - 6.117;
        for (let j = 1; j <= 6; j++) {
          const g = new T.TorusGeometry(.019 + .012 * j, .0066, 4, 26);
          g.rotateY(Math.PI / 2);
          g.translate(x, 1.085, 15.942);
          batchGeom(g, j % 2 ? "leg23" : "indigo");
        }
      }
      beam("ash23", [ -6.804, 1.085, 15.942 ], [ -5.43, 1.085, 15.942 ], .049);
    }();
    box("willow", 6.421, 1.028, 15.39, 1.3, .035, .082, .217);
    for (let i = -30; i <= 30; i++) box(trim, 6.421 + .0205 * i, 1.047, 15.39 - .00453 * i, .004, .003, i % 5 ? .033 : .065, .217);
    place23("shears23", "iron23", -7.313, .992, 15.578, .29, 1.15, 1.19, 1.18, 1.36);
    stack(8.108, y, 15.764, 3, .834, .526, 2);
    for (let j = 0; j < 6; j++) {
      let u = 7.725 + .136 * j, h = .161 + .068 * chance23(), v = 15.114 + .093 * chance23();
      place23("bobbin23", "ash23", -u, y, v, 0, .124, h, .124);
      place23("weft23", [ "greenPrint23", "claret", "leg23", "cotton", "reed", "leg23" ][j], -u, y, v, 0, .126, h, .126);
    }
  }
  shopTraces15(s, wares);
}

// Stage the small wares separately so the numbered light-map batches, walkable
// thresholds and deterministic furniture placements keep their original indices.
function shopTraces15(s, wares = []) {
  let state = s > 0 ? 15807 : 35771;
  const sample = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  const low = quality.name === "low";
  const pi = Math.PI, bins = new Map();
  function sheet(tex, color, cols, rows, point) {
    if (!bins.has(tex)) bins.set(tex, {p: [], c: [], uv: [], faces: []});
    const {p, c, uv, faces} = bins.get(tex), base = p.length / 3, shade = new T.Color(color);
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
      const a = i / cols, b = j / rows;
      const [x, y, z, light = 1, u = a, v = b] = point(a, b);
      p.push(s * x, y, z);
      c.push(shade.r * light, shade.g * light, shade.b * light);
      uv.push(u, v);
      if (i && j) {
        const k = base + j * (cols + 1) + i;
        faces.push(k - cols - 2, k - 1, k, k - cols - 2, k, k - cols - 1);
      }
    }
  }

  function seal({x, y, z, w, h, phase}) {
    const folds = low ? 24 : 48;
    const top = y + h * .994 + .046 * w;
    const paper = [0xc79866, 0xad5540, 0xd6b780, 0x99533b][phase % 4];
    // A circular paper cap pinched under the lip, flaring over the shoulder.
    const radial = t => w * [.001, .19, .296, .308, .303, .332, .398][t];
    sheet("linen23", paper, folds, 6, (u, v) => {
      const a = pi * 2 * u, j = Math.round(v * 6), crease = Math.cos(a * 9 + phase) + .33 * Math.sin(15 * a);
      const r = radial(j) * (1 + .058 * crease * Math.abs(j - 3) / 3);
      const drop = [0, .003, .022, .091, .133, .175, .249 + .062 * Math.sin(3 * a + phase)][j];
      return [x + r * Math.sin(a), top - w * drop, z + r * Math.cos(a),
        (.86 + .096 * crease) * (j === 4 ? .6 : 1), .34 * u, .25 * v];
    });
    for (let t = 0; t < 2; t++) sheet("linen23", t ? 0x805634 : 0x926339, 24, 2, (u, v) => {
      const a = 2 * pi * u, r = w * (.316 + .009 * Math.sin(v * pi));
      return [x + r * Math.sin(a), top - w * (.092 + .023 * (t + v)), z + r * Math.cos(a), 1, u, v];
    });
    for (const side of [-1, 1]) sheet("linen23", 0x976843, 2, 7, (u, v) =>
      [x + w * (side * .092 * v + .024 * u), top - w * (.104 + (.25 + .04 * side) * v),
        z + w * (.31 + .148 * v + .032 * Math.sin(pi * v)), 1, u, v]);
  }
  function rollEdge({x, y, z, w, h, phase}) {
    for (const k of [.25, .76]) {
      sheet("linen23", 0xc39b61, 16, 5, (u, v) => {
        const a = u * pi * 2, r = w * .5 + .004 + .012 * Math.sin(pi * v);
        return [x + .026 * Math.sin(a), y + k * h + .016 * Math.cos(a) + v * .008, z + r - .01 * Math.sin(a), .85, u, v];
      });
    }
    // Loose end of each bolt curls round the cylinder and comes off the core.
    const dye = [0x6d867a, 0xc29e77, 0xa9533d, 0x415377, 0xe3c894, 0x8f7858, 0x48636d][phase % 7];
    sheet("linen23", dye, 12, 16, (u, v) => {
      const a = -.42 + (phase < 7 ? -1.36 : .52) + u * 1.54, free = Math.sin(Math.PI * v * 2) ** 2;
      const r = w * (.504 + .013 * Math.cos(12 * u + v) + u * u * free * .16);
      return [x + r * Math.sin(a), y + h * v + .006 * Math.sin(u * 6) * v, z + r * Math.cos(a),
        .92 + .087 * Math.sin(11 * u + v), u * .33, v * 1.16];
    });
  }
  for (const item of wares) (s > 0 ? seal : rollEdge)(item);
  if (s < 0) {
    // Unfolded remnant on the right side of the cutting table, beside the spools.
    const remnant = (u, v) => {
      const f = Math.max(0, (v - .25) / .75);
      const ripple = .021 * Math.sin(14 * u + .75 * f) + .008 * Math.cos(25 * u - .44 * f);
      return [7.684 + .613 * u + .018 * f, .991 - f * (.442 + .034 * Math.sin(8 * u)) + .002 * Math.sin(8 * u),
        15.081 - .135 * Math.min(1, v * 4) - .022 * f - f * ripple, .88 + 5 * ripple, .82 * u, v * .76];
    };
    sheet("linen23", 0x964533, 32, 20, remnant);
    for (const band of [.034, .065, .932, .951]) sheet("linen23", 0xe4c295, 1, 20, (u, v) => {
      const p = remnant(band + .009 * u, v);
      p[1] += .002;
      p[2] -= .002;
      return p;
    });
  }

  // Pale cut marks and finger wear, concentrated on the lip rather than
  // spread uniformly over the whole shop. The two plank seams remain dark.
  for (const [x, z, y, width, depth] of [[6.58, 12.187, 1.03, 3.552, .832], [7.04, 10.345, .775, 4.27, .55]]) {
    const front = z + depth / 2;
    for (const a of [.32, .68]) sheet("oiled23", 0x3b2c23, 1, 1,
      (u, v) => [x + (u - .5) * width, y + .0012, z + depth * (a - .5) + .003 * v]);
    sheet("oiled23", 0xbc8957, 54, 3, (u, v) => [
      x + width * (u - .5), y - .003 - v * (.008 + .005 * Math.cos(35 * u) + .007 * sample()), front + .0013,
      (.5 + .47 * sample()) * (1 - v * .52), v * .033, 2 * u
    ]);
    for (let i = 0; i < (low ? 16 : 39); i++) {
      const left = x - width * .47 + sample() * (width * .94 - .13), length = .024 + .148 * sample();
      const start = front - .009 - .061 * sample(), slant = (sample() - .5) * .014;
      sheet("oiled23", i % 3 ? 0xb6966e : 0x402d1e, 4, 1, (u, v) =>
        [left + u * length, y + .0018, start + slant * u + v * .004 * Math.sin(pi * u), .6 + .36 * sample()]);
    }
  }
  // Steel corner strap with two hand-set fasteners on the repaired drawer.
  const repair = s > 0 ? 5.185 : 7.99;
  for (const [x, y, w, h] of [[repair, .922, .163, .031], [repair - .066, .874, .031, .066]]) {
    sheet("oiled23", 0x52443a, 1, 1, (u, v) => [x + w * (u - .5), y + h * (v - .5), 12.609]);
    sheet("oiled23", 0x95816a, 8, 2, (u, v) =>
      [x + w * .24 + .007 * v * Math.cos(2 * pi * u), y + .007 * v * Math.sin(2 * pi * u), 12.613 - .004 * v]);
  }

  if (s < 0) {
    // The sample lengths lie on the wooden window sill and roll over its
    // outside edge. Weave, hem and short warp ends follow the same fold.
    function swatch(center, width, fall, base, edge, end, dye, phase) {
      const shoulder = .039, span = end - edge, bend = shoulder * pi / 2;
      function point(u, v, offset = 0) {
        const length = v * (span + bend + fall);
        const ang = Math.min(pi / 2, Math.max(0, (length - span) / shoulder));
        const f = Math.max(0, (length - span - bend) / fall);
        const wave = Math.sin(23 * u + phase + .76 * f) + .44 * Math.cos(39 * u - f);
        return [
          end - Math.min(length, span) - shoulder * Math.sin(ang) - (.017 * wave + .012) * f - offset * Math.sin(ang),
          base - shoulder * (1 - Math.cos(ang)) - fall * f + .013 * Math.cos(11 * u + phase) * f + offset * Math.cos(ang),
          center + (u - .5) * width + .016 * Math.sin(3 * f + phase) * f,
          (.92 + .086 * wave) * (1 - .09 * f), width * u / .54, length / .59
        ];
      }
      sheet("linen23", dye, 28, 22, point);
      for (const a of [.019, .064, .975]) sheet("linen23", 0xe6d7af, 1, 22,
        (u, v) => point(a + (a === .019 ? .014 : .006) * u, v, .0023));
      sheet("linen23", 0xdbbf92, 28, 2, (u, v) => point(u, .958 + .015 * v, .0023));
      if (!low) for (let i = 0; i < 36; i++) {
        const len = .009 + sample() * .016;
        sheet("linen23", i % 4 ? dye : 0xc5ab83, 1, 1, (u, v) => {
          const p = point((i + .18 * u + .24 * v) / 36, 1);
          p[1] -= len * v;
          return p;
        });
      }
    }
    swatch(15.705, .628, .475, .873, 3.966, 4.327, 0x254569, .26);
    swatch(16.435, .463, .344, .872, 3.965, 4.316, 0x9a493b, 2.14);
    swatch(11.666, .516, .281, .872, 3.965, 4.319, 0x617662, 3.47);
    // A length of cut cloth hangs from the customer side of the counter.
    sheet("linen23", 0x47576e, 25, 20, (u, v) => {
      const b = Math.min(1, v * 6.6), f = Math.max(0, (v - .1515) * 1.178);
      const wave = Math.sin(u * 17 + f) + .46 * Math.cos(31 * u + 1.3 * f);
      return [5.166 + .464 * u, 1.035 - f * (.332 + .014 * Math.sin(u * 8)), 12.386 + b * .239 + f * (.014 * wave + .036), .85 + .15 * wave, u * .72, v];
    });
  } else {
    // Grain caught in the pan and around the old wooden measure.
    function heap(x, y, z, r, height, color) {
      sheet("linen23", color, 30, 7, (u, v) => {
        const a = pi * 2 * u, k = .97 + .03 * Math.sin(4 * a);
        return [x + r * k * v * Math.cos(a), y + height * (1 - v ** 1.53) + .004 * sample(),
          z + r * k * v * Math.sin(a), .74 + .37 * sample(), 1.1 * v * Math.cos(a), 1.1 * v * Math.sin(a)];
      });
    }
    heap(5.213, 1.344, 12.213, .14, .058, 0xe8bf6d);
    // Open wooden trays, inside the existing sill footprint.
    const x = 4.15, z = 15.638, y = .869;
    for (let j = 0; j < 2; j++) {
      const center = z + .61 * j;
      const corners = [[-.157,-.278], [.157,-.278], [.157,.278], [-.157,.278]];
      for (let i = 0; i < 4; i++) {
        const [a,b] = corners[i], [c,d] = corners[(i+1)%4];
        sheet("oiled23", 0x9a6740, 8, 2, (u, v) =>
          [x + a + (c - a) * u, y + .125 * v, center + b + (d - b) * u, .53 + .44 * v, .104 * v, u]);
        sheet("oiled23", 0xc09263, 8, 1, (u, v) =>
          [x + (a + (c - a) * u) * (1 - .09 * v), y + .125, center + (b + (d - b) * u) * (1 - .058 * v)]);
        sheet("oiled23", 0x775238, 2, 1, (u, v) =>
          [x + (a + (c - a) * u) * .91, y + .085 + .04 * v, center + (b + (d - b) * u) * .942]);
      }
      const tone = j ? 0xaa6344 : 0xd8ad5e;
      sheet("linen23", tone, 16, 22, (u, v) => [x + (u - .5) * .304, y + .099 + .07 * Math.sin(pi * u) * Math.sin(pi * v) + .008 * sample(),
        center + .534 * (v - .5), .78 + .33 * sample(), 2 * u, 3 * v]);
    }
    const amount = low ? 17 : 71;
    for (let i = 0; i < amount; i++) {
      const onPan = i % 3 === 0, a = sample() * 2 * pi, r = Math.sqrt(sample()) * .125;
      const u = onPan ? 5.213 + r * Math.cos(a) : 5.189 + sample() ** 2 * .529;
      const v = onPan ? 12.213 + r * Math.sin(a) : 12.449 + .132 * sample();
      const h = onPan ? 1.346 + .058 * (1 - (r / .14) ** 1.53) : 1.031;
      sheet("linen23", i % 3 ? 0xe9bb68 : 0xf0daa5, 5, 2, (A, B) =>
        [u + .005 * B * Math.sin(2*pi*A), h + .004 * (1-B), v + .003 * B * Math.cos(2*pi*A)]);
    }
  }
  for (const [tex, {p, c, uv, faces}] of bins) {
    const geom = new T.BufferGeometry();
    geom.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    geom.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    geom.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geom.setIndex(faces);
    geom.computeVertexNormals();
    const mat = new T.MeshStandardMaterial({
      map: tx[tex], normalMap: tx[tex + "N"] || null, normalScale: new T.Vector2(.45, .45),
      roughness: tex === "linen23" ? .94 : .68, vertexColors: true, side: T.DoubleSide
    });
    const mesh = new T.Mesh(geom, mat);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData.sourceName = "shopTraces15";
    wscene.add(mesh);
  }
}

function yards15(s) {
  const saved = seed;
  seed = s > 0 ? 5863 : 66531;
  const east = s > 0, pi = Math.PI, F = .126, B = .16, z0 = 13.795, wood = east ? "boards" : "blackwood";
  const pos = (d, y, z) => [ d * s, y, z ];
  const box = (m, d, y, z, w, h, l, t = 1) => cube(m, ...pos(d, y, z), w, h, l, 0, 0, t);
  const wall = (m, d, y, z, w, h, l, t = 3.3, f = 1) => panelBox(m, ...pos(d, y, z), w, h, l, 0, t, f);
  const rod = (m, d, y, z, u, v, w, r, sq = !1, k = 1) => beam(m, pos(d, y, z), pos(u, v, w), r, sq, k);
  const ball = (m, x, y, z, w, h, d) => bead(m, ...pos(x, y, z), w, h, d);
  function obj(g, m, x, y, z, w, h, d, k = 1, ax = 0, ay = 0, az = 0) {
    dummy.position.set(...pos(x, y, z));
    dummy.rotation.set(ax, s * ay, s * az, "YXZ");
    submit(g, m, w, h, d, k);
  }
  const shade = (x, z, w, d, y = F) => obj("ellipse", "soilShadow", x, y + .004, z, w, d, 1, .77, -pi / 2);
  function block(x, z, w, d, y = F) {
    solid(x * s, z, w, d);
    shade(x, z, 1.52 * w, 1.52 * d, y);
  }
  const drum = (m, x, y, z, D, H, k = 1) => obj("bar", m, x, y + H / 2, z, D, H, D, k);
  function jar(m, x, y, z, w, h, cap = !0) {
    obj("jar", m, x, y, z, w, h, w);
    if (cap) {
      drum("boards", x, y + h, z, .83 * w, .045);
      box("cedar", x, y + h + .064, z, .51 * w, .05, .06);
    } else drum("cobalt", x, y + .878 * h, z, .626 * w, .014);
    block(x, z, .93 * w, .93 * w, y);
  }
  wall("pavement4", 12.93, .04, z0, 6.32, .172, 7.77, 2.85, east ? .87 : .96);
  wall("floor4", 17.82, .078, z0, 4.18, .164, 7.76, 2.76);
  for (let j = 0; j < 10; j++) {
    let x = 10.095 + .591 * j;
    for (let t of [ -1, 1 ]) wall("step", x, .129, z0 + .42 * t, .579, .025, .819, 1.47, .8 + .29 * rand());
  }
  wall("stone", 15.78, .111, z0, .27, .103, 7.58);
  for (let t of [ -1, 1 ]) {
    let z = z0 + 3.885 * t, H = east ? 2.45 : 2.58;
    wall(t === s ? "masonry" : "ochre", 12.92, .5 * H, z, 6.35, H, .316);
    wall("old", 12.92, .405, z, 6.35, .81, .339);
    box("step", 12.92, .82, z, 6.34, .087, .379);
    box("head", 12.92, H, z, 6.34, .155, .42);
    box("slate", 12.92, H + .126, z, 6.34, .112, .58);
    for (let j = 0; j < 38; j++) {
      let x = 9.82 + .165 * j;
      rod("head", x, H + .185, z - .295, x, H + .185, z + .284, .111, !1, .69 + .42 * rand());
    }
    solid(12.92 * s, z, 6.35, .346);
    shade(12.9, z - .186 * t, 9, .99);
    z -= .021 * t;
    wall("lime", 17.99, 1.52, z, 3.97, 3.04, .335);
    wall("old", 17.99, .511, z, 4, 1.022, .38);
    solid(17.99 * s, z, 4, .391);
  }
  wall(east ? "loess" : "paperwall", 19.82, 1.542, z0, .341, 3.084, 7.78, 4.1);
  wall("old", 19.81, .45, z0, .375, .9, 7.78);
  solid(19.82 * s, z0, .35, 7.78);
  shade(19.57, z0, .91, 9, B);
  let R = east ? 4.08 : 4.18, A = 17.811;
  for (let d of [ 16.14, 19.49 ]) box(wood, d, 2.934, z0, .215, .289, 7.688);
  for (let z of [ 10.202, 12.515, 15.075, 17.391 ]) {
    for (let x of [ 16.14, 19.49 ]) {
      const v = x < 18 ? 1 : -1;
      rod(wood, x, B, z, x, 3.126, z, .199);
      box("step", x, .274, z, .32, .228, .32);
      drum("stone", x, .372, z, .288, .097);
      drum("walnut", x, 2.649, z, .247, .101);
      rod("cedar", x, 2.489, z, x + .411 * v, 2.87, z, .097, !0);
      solid(s * x, z, .246, .246);
      shade(x, z, .777, .777, B);
    }
    box("walnut", 17.814, 2.927, z, 4.013, .216, .208);
    box("boards", A, (R + 2.77) / 2, z, .168, R - 3.181, .166);
    for (let v of [ -1, 1 ]) rod("boards", A + 1.138 * v, 3.012, z, A + .575 * v, R - .53, z, .095, !0);
  }
  let z = z0 + 2.441 * (east ? 1 : -1);
  wall("old", 16.122, .525, z, .231, .82, 2.288);
  box("stone", 16.112, .951, z, .331, .107, 2.306);
  box("paper", 16.119, 1.91, z, .029, 1.819, 2.217, .65);
  for (let j = 0; j < 17; j++) box(j % 4 ? "cedar" : wood, 16.079, 1.898, z + .135 * (j - 8), .079, 1.79, j % 4 ? .026 : .064);
  for (let j = 0; j <= 9; j++) box(wood, 16.055, 1.018 + .192 * j, z, .067, j % 3 ? .029 : .062, 2.19);
  solid(16.12 * s, z, .244, 2.284);
  function bench(x, z, w, d, h, y = F) {
    block(x, z, w, d, y);
    for (let i of [ -1, 1 ]) for (let j of [ -1, 1 ]) box("walnut", x + i * (.5 * w - .069), y + .5 * h, z + j * (.5 * d - .05), .069, h, .069);
    for (let i of [ -1, 1 ]) box("blackwood", x, y + h - .115, z + i * (.5 * d - .054), w - .086, .102, .057);
    for (let i = 0; i < 3; i++) box("boards", x, y + h - .033, z + (i - 1) * d / 3, w, .066, d / 3 - .006, .85 + .28 * rand());
  }
  bench(18.879, 13.758, .677, 1.733, .709, B);
  for (let j = 0; j < 3; j++) {
    obj("ricebowl", 2 === j ? "blackpot" : "china", 18.803, .869, 13.397 + .288 * j, .191, .072, .191);
    drum("pot", 18.803, .92, 13.397 + .288 * j, .155, .007);
  }
  obj("bottle", "clay4", 19.01, .87, 14.317, .213, .283, .213);
  function sapling(x, z) {
    wall("old", x, .201, z, .862, .211, .781);
    box("shade", x, .316, z, .75, .026, .684);
    block(x, z, .85, .776);
    collect20(x * s, z, "sapling");
    rod("shade", x, .31, z, x - .177, 1.541, z + .063, .112);
    rod("shade", x - .177, 1.541, z + .063, x + .096, 2.684, z - .04, .095);
    for (let j = 0; j < 8; j++) {
      const a = 2.4 * j, X = x + .81 * Math.cos(a), Z = z + .535 * Math.sin(a), Y = 2.47 + .155 * j;
      rod("shade", x - .069, 1.88 + .08 * j, z, X, Y, Z, .039);
      for (let k = 0; k < 14; k++) obj("leaf", "leaves", X + .67 * (rand() - .5), Y + .48 * rand(), Z + .436 * (rand() - .5), .5, .483, 1, .59 + .43 * rand(), rand() * pi, 6 * rand(), rand());
    }
    release20();
  }
  if (east) {
    sapling(14.46, 16.19);
    const x = 12.743, z = 11.697;
    block(x, z, 1.19, 1.19);
    for (let i of [ -1, 1 ]) for (let j of [ -1, 1 ]) wall("masonry", x + .279 * i, .361, z + .25 * j, .263, .472, .266, 1.9);
    drum("step", x, .57, z, 1.303, .156);
    obj("hoop", "stone", x, .744, z, 1.278, 1.767, 1.278);
    drum("stone", x, .735, z, .935, .172);
    drum("ash", x, .908, z, .9, .015);
    drum("step", x, .925, z, .911, .234, 1.11);
    drum("shade", x + .138, 1.158, z, .135, .012);
    for (let i = 0; i < 30; i++) {
      let a = 2 * i * pi / 30;
      rod("head", x + .45 * Math.sin(a), .95, z + .45 * Math.cos(a), x + .45 * Math.sin(a), 1.13, z + .45 * Math.cos(a), .012, !0, .75 + .39 * rand());
    }
    rod("cedar", x - .24, 1.06, z, x - 1.13, 1.111, z + .182, .071);
    rod("walnut", x - 1.044, 1.11, z + .161, x - 1.044, 1.4, z + .161, .065);
    solid(s * (x - .871), z + .16, .603, .118);
    bench(12.271, 16.385, 2.79, 1.114, .48);
    for (let i = 0; i < 3; i++) {
      let u = 11.39 + .878 * i, v = 16.356 + i % 2 * .136;
      drum("reed", u, .61, v, .829, .064);
      for (let j = 0; j < 3; j++) obj("hoop", "willow", u, .659 + .03 * j, v, .838, .838, .838, .79 + .12 * j);
      drum([ "grain", "pot", "cotton" ][i], u, .681, v, .768, .033);
      for (let k = 0; k < 98; k++) {
        let r = .352 * Math.sqrt(rand()), a = 2.4 * k;
        ball([ "grain", "pot", "cotton" ][i], u + Math.sin(a) * r, .716 + .024 * (1 - r / .352), v + Math.cos(a) * r, .068, .052, .064);
      }
    }
    jar("blackpot", 10.614, F, 10.839, .799, .895);
    jar("clay4", 10.684, F, 11.629, .544, .64);
    jar("pot", 14.775, F, 10.886, .967, .91);
    for (let j = 0; j < 3; j++) jar(1 === j ? "clay4" : "blackpot", 16.853 + 1.015 * j, B, 16.837, .929, .973 + .25 * rand());
    bench(18.016, 11.269, 2.392, 1.67, .191, B);
    for (let j = 0; j < 4; j++) for (let k = 0; k < 3; k++) for (let n = 0; n < 2; n++) {
      if (2 === k && 0 === j) continue;
      let x = 17.181 + .55 * j, z = 10.91 + .711 * n;
      obj("soft", n % 2 ? "burlap" : "cloth", x, .504 + .293 * k, z, .56, .334, .735, .795 + .38 * rand(), 0, .17 * rand());
      obj("hoop", "walnut", x, .506 + .293 * k, z, .582, .45, .755);
    }
  } else {
    sapling(11.49, 16.21);
    jar("blackpot", 14.783, F, 16.424, 1.04, 1.095, !1);
    jar("clay4", 13.638, F, 16.691, .799, .841, !1);
    jar("clay4", 12.631, F, 16.749, .677, .77);
    rod("cedar", 14.73, .841, 16.406, 14.194, 1.705, 16.282, .052);
    for (let x of [ 10.616, 15.446 ]) {
      rod("walnut", x, F, 11.34, x, 2.511, 11.34, .101);
      box("step", x, .278, 11.34, .227, .321, .227);
      box("boards", x, 2.305, 11.34, .114, .099, .482);
    }
    rod("cedar", 10.462, 2.398, 11.34, 15.666, 2.398, 11.34, .087);
    block(13.048, 11.34, 4.893, .253);
    for (let j = 0; j < 4; j++) {
      let x = 11.362 + 1.099 * j, H = [ 1.861, 1.612, 1.739, 1.893 ][j], w = [ .958, .874, 1.008, .938 ][j];
      const m = [ "indigo", "stripe", "claret", "greenPrint23" ][j];
      for (let t of [ 1, -1 ]) {
        const g = new T.PlaneGeometry(1, 1, 32, 17), v = g.attributes.position, uv = g.attributes.uv;
        for (let k = 0; k < v.count; k++) {
          let u = v.getX(k), h = .5 - v.getY(k), y = 2.448 - h * (H - (t > 0 ? 0 : .415)) + .024 * h * Math.cos(6 * u + j);
          let Z = 11.34 + t * (.061 + .036 * Math.sin(25 * u + j + h) * h + .008 * Math.sin(51 * u) + .052 * h * h);
          v.setXYZ(k, s * (x + u * w + .022 * Math.sin(5 * h + j)), y, Z);
          uv.setXY(k, u + .5, 1 - h);
        }
        const dye = "dye33" + m;
        material[dye] || (material[dye] = material[m].clone());
        g.computeVertexNormals();
        batchGeom(g, dye);
      }
      box(m, x, 2.447, 11.34, w, .018, .128);
      for (let t of [ -1, 1 ]) box("willow", x + .318 * t, 2.441, 11.34, .036, .069, .166);
    }
    const x = 17.964, z = 16.191;
    block(x, z, 2.401, 1.463, B);
    for (let i of [ -1, 1 ]) {
      let Z = z + .641 * i;
      for (let j of [ -1, 1 ]) box("cedar", x + 1.085 * j, .683, Z, .121, 1.065, .12);
      for (let y of [ .346, .946 ]) box("walnut", x, y, Z, 2.649, .135, .107);
      box("boards", x + .067, 1.176, Z, .128, 2.04, .132);
      rod("cedar", x - .463, .948, Z, x + .067, 1.685, Z, .081, !0);
      box("cedar", x, 2.086, Z, 1.474, .127, .126);
      let U = x + 1.045 * i;
      rod("cedar", U, 1.077, z - .818, U, 1.077, z + .818, .136);
      rod(1 === i ? "cotton" : "indigo", U, 1.077, z - .52, U, 1.077, z + .52, .231);
      box("walnut", x - .55, .254, z + .27 * i, 1.016, .075, .112);
      rod("boards", x + .47 * i, 2.07, z - .694, x + .47 * i, 2.07, z + .694, .108, !0);
      for (let j of [ -1, 1 ]) rod("willow", x + .47 * i, 2.038, z + .49 * j, x + .176 * i, 1.644, z + .49 * j, .023);
      for (let y of [ 1.011, 1.655 ]) box("walnut", x + .176 * i, y, z, .051, .06, 1.086);
    }
    for (let i = 0; i < 51; i++) {
      const Z = z - .496 + .01986 * i;
      rod(i % 6 ? "cotton" : "indigo", x - 1.045, 1.176, Z, x + 1.045, 1.176, Z, .012);
      rod("willow", x + (i % 2 ? .176 : -.176), 1.039, Z, x + (i % 2 ? .176 : -.176), 1.65, Z, .009);
    }
    box("indigo", x - .682, 1.18, z, .748, .029, 1.011);
    bench(16.437, z, .337, 1.024, .466, B);
    bench(18.494, 10.85, 1.807, .841, .584, B);
    for (let j = 0; j < 6; j++) {
      let u = 17.802 + .271 * j;
      drum("boards", u, .738, 10.796, .117, .491);
      drum(j % 3 == 0 ? "claret" : j % 3 == 1 ? "cotton" : "indigo", u, .791, 10.796, .21, .386);
      for (let y of [ .754, 1.178 ]) drum("boards", u, y, 10.796, .242, .027);
    }
  }
  seed = saved;
}

function minor15(s) {
  const box = (m, d, y, z, w, h, l, k = 1) => cube(m, s * d, y, z, w, h, l, 0, 0, k);
  const rod = (m, d, y, z, D, Y, Z, h, b = !1) => beam(m, [ s * d, y, z ], [ s * D, Y, Z ], h, b);
  const obj = (g, m, d, y, z, w, h, l, r = 0) => {
    dummy.position.set(s * d, y, z);
    dummy.rotation.set(0, 0, r);
    submit(g, m, w, h, l);
  };
  function bench(d, z, y, width, length) {
    box("boards", d, y, z, width, .072, length);
    box("walnut", d, y - .072, z, .72 * width, .096, length - .12);
    for (let i of [ -1, 1 ]) for (let j of [ -1, 1 ]) rod("walnut", d + i * width * .41, .077, z + j * (.5 * length - .163), d + i * width * .264, y, z + j * (.5 * length - .23), .075, !0);
    solid(s * d, z, width, length);
  }
  function jar(d, z, y, m, w, h) {
    obj("jar", m, d, y, z, w, h, w);
    obj("bar", "boards", d, y + h, z, .79 * w, .047, .79 * w);
    box("walnut", d, y + h + .038, z, .45 * w, .047, .067);
    solid(s * d, z, w, w);
  }
  if (s < 0) {
    const x = 2.769, z = 20.41;
    const axleY = .567, track = .555, hub = .121;
    const shaft = new T.CylinderGeometry(.047, .047, 2 * track, 16);
    shaft.rotateZ(.5 * Math.PI);
    shaft.translate(-x, axleY, z);
    minor15.cartAxle = shaft;
    solid(-x, z, 2 * (track + hub), 1.144);
    for (let c of [ -1, 1 ]) {
      let d = x + c * track;
      obj("hoop", "iron", d, axleY, z, 1.135, 1.5, 1.135, Math.PI / 2);
      obj("hoop", "boards", d, axleY, z, 1.049, 1.978, 1.049, Math.PI / 2);
      for (let j = 0; j < 14; j++) {
        let a = j * Math.PI / 7;
        rod("walnut", d, axleY, z, d, axleY + .487 * Math.cos(a), z + .487 * Math.sin(a), .038, !0);
      }
      rod("walnut", d - .098, axleY, z, d + .098, axleY, z, .197);
      rod("iron", d - hub, axleY, z, d + hub, axleY, z, .096);
      rod("boards", x + .367 * c, .636, z - .94, x + .367 * c, .636, z + 2.42, .091, !0);
      rod("boards", x + .358 * c, .662, z + .795, x + .358 * c, .002, z + .882, .081, !0);
      for (let j = -1; j <= 1; j++) box("walnut", x + .45 * c, .871, z + .734 * j, .07, .367, .083);
      box("boards", x + .444 * c, .93, z, .062, .108, 1.61);
    }
    solid(-x, z + .739, .884, 3.38);
    for (let j = -3; j <= 3; j++) box("boards", x + .129 * j, .719, z, .123, .091, 1.75, .85 + .24 * rand());
    for (let j = 0; j < 3; j++) obj("soft", 2 === j ? "reed" : "burlap", x, .891 + .239 * j, z - .353, .761, .26, .569);
    for (let j = 0; j < 4; j++) obj("soft", j % 2 ? "stripe" : "indigo", x, .824 + .121 * j, z + .346, .712, .126, .624);
    bench(4.32, 7.024, .83, .77, 2.722);
    for (let z of [ 6.077, 7.93 ]) bench(3.536, z, .428, .334, .925);
    for (let j = 0; j < 5; j++) {
      let d = 4.282 + .211 * Math.sin(2.75 * j), z = 6.08 + .442 * j;
      obj("ricebowl", j % 2 ? "china" : "blackpot", d, .873, z, .25, .111, .25);
      obj("bar", "blackpot", d, .959, z, .193, .011, .193);
    }
    obj("bottle", "clay4", 4.39, .87, 7.192, .3, .41, .3);
    for (let z of [ 5.476, 8.695 ]) {
      rod("walnut", 3.692, 0, z, 3.692, 3.05, z, .144);
      solid(3.692 * s, z, .185, .185);
      box("step", 3.692, .199, z, .269, .391, .27);
      rod("walnut", 3.692, 2.87, z, 5.81, 3.31, z, .114, !0);
    }
    for (let j = 0; j < 19; j++) rod("flax15", 3.365, 2.878, 5.241 + .2 * j, 5.88, 3.405, 5.241 + .2 * j, .203, !0);
    box("beam", 3.36, 2.781, 7.047, .161, .16, 4.099);
    bench(3.41, 11.43, .39, .298, 1.655);
    obj("soft", "stripe", 3.414, .454, 11.019, .287, .081, .5);
    obj("soft", "claret", 3.414, .53, 11.013, .313, .079, .465);
    for (let i = 0; i < 2; i++) jar(3.508, .784 * i - 12.65, .01, "blackpot", .729, .884);
  } else {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 20; j++) box("old", 5.99, 3.855 + .219 * i, 4.45 + .266 * j + (i ? .121 : 0), .244, .21, .136);
    for (let j = 0; j < 3; j++) box("head", 5.99, 3.73 + .219 * j, 7.015, .326, .061, 5.543);
    box("step", 5.99, 4.24, 7.013, .398, .103, 5.646);
    for (let [x, y, z, w, h, m] of [ [ 3.38, .122, 11.91, .635, .88, "blackpot" ], [ 3.42, .122, 11.14, .539, .636, "clay4" ], [ 3.11, .077, 19.08, .62, .747, "blackpot" ], [ 3.19, .077, 19.741, .501, .595, "clay4" ] ]) {
      ceramic23(m, x, y, z, w, h, !0);
      solid(x, z, w, w);
    }
    sack23(3.537, .122, 16.238, .495, .726, .559, .071);
    sack23(3.406, .122, 16.814, .52, .833, .559, -.259);
    solid(3.46, 16.53, .667, 1.157);
    bench(5.01, 6.22, .534, .351, 1.967);
    bench(4.54, -11.75, .464, .37, 1.71);
  }
}
