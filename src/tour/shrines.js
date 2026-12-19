function idol25(key, f, x, y, z, scale, angle = 0) {
  for (const [k, m] of cast25[key]) f.put(k, m, x, y, z, scale, scale, scale, 1, 0, angle);
}

function zhen25(env) {
  const {Q: Q, P: P, block: block, slab: slab, hit: hit, line: line, roof: roof, fence: fence, R: R} = env;
  const plinth = (u, v, h, x, d, m = "masonry") => {
    slab(m, u, h / 2, v, x, h, d);
    slab("step", u, h - .02, v, x + .109, .043, d + .106);
    hit(u, v, x + .09, d + .09);
  };
  plinth(0, 34.42, .374, 4.83, .805);
  slab("old", 0, 1.554, 34.42, 4.418, 2.402, .474);
  slab("masonry", 0, 1.56, 34.17, 3.761, 1.926, .082);
  for (let s of [ -1, 1 ]) {
    slab("step", 2.063 * s, 1.464, 34.42, .305, 2.221, .569);
    slab("head", 2.074 * s, 2.664, 34.42, .478, .163, .648);
  }
  for (let [k, b, h, x, d] of [ [ "head", .509, .128, 4.713, .617 ], [ "step", 2.643, .117, 4.694, .72 ], [ "old", 2.811, .267, 4.864, .877 ] ]) slab(k, 0, b, 34.42, x, h, d);
  roof(34.42, 5.154, 1.37, 3.045, .441, !0);
  plinth(0, 35.401, .568, 1.761, 1.02, "old");
  idol25("king4", frame23(...P(0, 0, 35.401), Math.PI / 2), 0, .568, 0, .972);
  for (let s of [ -1, 1 ]) {
    for (let n = 0; n < 11; n++) slab("step", 3.442 * s, .055, 31.18 + .769 * n, 1.62, .035, .748, .866 + .073 * Math.sin(n));
    for (let n = 0; n < 3; n++) for (let v of [ 31.19, 38.86 ]) slab("step", s * (1.6 + .547 * n), .075, v, .54, .027, .811, .879);
    fence(s * (R + 1.672) * .5, 46.19, R - 1.672, .411, 2.623);
    slab("masonry", 1.963 * s, 1.537, 46.19, .591, 3.074, .822);
    hit(1.963 * s, 46.19, .59, .822);
    line("lac", [ 1.62 * s, .064, 46.19 ], [ 1.62 * s, 3.41, 46.19 ], .227);
    hit(1.62 * s, 46.19, .24, .24);
  }
  block("beam", 0, 3.119, 46.19, 4.79, .381, .86);
  block("red24", 0, 2.903, 46.19, 4.517, .069, .915);
  roof(46.19, 5.741, 2.816, 3.598, .971, !0);
  function wing(s, hall) {
    const v = hall ? 55.61 : 39.306, span = hall ? 13.928 : 8.38;
    const f = frame23(...P(9.46 * s, 0, v), s > 0 ? 0 : Math.PI), {pt: pt, box: B, put: F, beam: L} = f;
    const barrier = (x, z, w, d) => hit(s * (9.46 - z), v + x * s, d, w);
    const lay = (m, x, y, z, w, h, d, t = 1) => panelBox(m, ...pt(x, y, z), w, h, d, s > 0 ? 0 : Math.PI, 3.31, t);
    lay("masonry", 0, .073, 0, span + .337, .16, 4.926);
    lay("step", 0, .167, 0, span + .392, .062, 5.043);
    floor24(hall ? "罗汉殿" : "天王殿", ...Q(9.46 * s, v), s > 0 ? 0 : Math.PI, span + .369, 2.44, 2.45, .199, span);
    lay("old", 0, 1.9, -2.152, span, 3.705, .342);
    lay("slip24", 0, 1.898, -1.999, span - .25, 3.279, .082);
    barrier(0, -2.152, span, .362);
    lay("boards", 0, 3.632, 0, span, .105, 4.526);
    for (let side of [ -1, 1 ]) {
      lay("masonry", side * (span / 2 - .151), 1.908, 0, .309, 3.803, 4.475);
      lay("slip24", side * (span / 2 - .305), 1.947, 0, .056, 3.451, 4.118);
      barrier(side * (span / 2 - .151), 0, .342, 4.499);
    }
    for (let i = 0; i <= (hall ? 3 : 2); i++) {
      const u = (span - .492) * (i / (hall ? 3 : 2) - .5);
      F("padstone24", "gray24", u, .199, 1.971, .927, .82, .923);
      L("lac", u, .346, 1.971, u, 3.712, 1.971, .205, !1);
      B("beam", u, 3.497, -.062, .187, .174, 4.857);
      barrier(u, 1.971, .243, .243);
      for (let t of [ -1, 1 ]) Math.abs(u + .68 * t) < .5 * span && F("brace24", "lac24", u + .035 * t, 3.361, 1.965, .91, .72, .74, .956, 0, t > 0 ? 0 : Math.PI);
    }
    B("beam", 0, 3.412, 1.978, span + .224, .284, .317);
    B("ochre24", 0, 3.288, 2.101, span + .153, .038, .105);
    B("beam", 0, 3.74, 0, span + .202, .153, 4.52);
    const top = hall ? 1.035 : .728;
    for (let [m, h, H, q] of [ [ "masonry", .323, .252, 1 ], [ "plum24", .5 * (.428 + top), top - .415, .99 ], [ "brass24", top - .105, .039, 1.04 ], [ "lac24", top - .037, .074, 1.072 ] ]) lay(m, 0, h, -1.153, span - .697, H, 1.235 * q);
    barrier(0, -1.153, span - .688, 1.319);
    const ridges = [], tiles = Math.ceil(span / .215);
    for (let j of [ -1, 1 ]) {
      const p = (u, t, r = 0) => pt(u, 3.883 + 1.306 * (.51 * t + .49 * t * t) + .204 * (2 * u / span) ** 8 * (1 - t) ** 2 + r, 2.874 * j * (1 - t));
      for (let k = 0; k < tiles; k++) {
        const x = (k / tiles - .5) * (span + .927), x2 = x + (span + .927) / tiles;
        for (let k = 0; k < 4; k++) {
          let a = k / 4, b = (k + 1) / 4;
          ridges.push([ p(x, a), p(x2, a), p(x2, b), p(x, b) ]);
          beam("head", p(x, a, .014), p(x, b, .014), .089, !1, .791 + .16 * Math.sin(7 * x));
        }
        bead("head", ...p(x, 0), .135, .117, .134);
        beam("beam", p(x, 0, -.13), p(x2, 0, -.13), .149, !0);
        k % 2 == 0 && beam("pine", p(x, 0, -.166), p(x, .522, -.127), .108, !0);
      }
      for (let t of [ -1, 1 ]) for (let i = 0; i < 10; i++) {
        const b = i / 10;
        1 === j && B("old", t * (span / 2 - .15), 3.783 + 1.326 * b, 0, .317, .156, 4.57 * (1 - b) ** .744);
        i % 2 == 0 && beam("slate", p(t * (span + .807) * .5, b, .044), p(t * (span + .807) * .5, b + .2, .044), .165, !0);
      }
    }
    triangles("slate", ridges, 2.08);
    B("head", 0, 5.265, 0, span + 1.13, .245, .262);
    B("slate", 0, 5.407, 0, span + 1.21, .109, .195);
    const n = hall ? 9 : 2;
    for (let i = 0; i < n; i++) {
      let x = (i - .5 * (n - 1)) * (hall ? 1.413 : 3.086);
      let k = i + (s < 0 ? n : 0);
      idol25((hall ? "arhat" : "king") + k, f, x, top, -1.109, hall ? 1.218 + .053 * Math.sin(9 * k) : 1.085, hall ? .07 * Math.sin(8 * k) : -.092 * Math.sign(x));
      F("flower24", "gilt24", x, top - .218, -.534, .733, .408, .464, .899);
    }
  }
  for (let s of [ 1, -1 ]) {
    wing(s, !1);
    wing(s, !0);
  }
}

function plate25(f, x, y, z, w, h, title, vertical = !1, paper = !1) {
  const key = "tablet25" + title;
  if (!material[key]) {
    const c = document.createElement("canvas"), g = c.getContext("2d");
    const W = c.width = vertical ? 196 : 1e3, H = c.height = vertical ? Math.round(196 * h / w) : Math.round(1e3 * h / w);
    g.fillStyle = paper ? "#cfb78d" : vertical ? "#5c2c23" : "#242321";
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < H; i += 2) {
      g.fillStyle = "rgba(34,18,8," + (.08 + .05 * Math.sin(1.13 * i) + .035 * Math.cos(.4 * i)) + ")";
      g.fillRect(0, i, W, 1.9);
    }
    g.strokeStyle = paper ? "#473520" : "#a27a52";
    g.lineWidth = 3;
    for (let n of [ 8, 13 ]) g.strokeRect(n, n, W - 2 * n, H - 2 * n);
    g.font = Math.floor(Math.min(vertical ? .73 * W : .698 * H, .86 * (vertical ? H : W) / title.length)) + "px KaiTi, STKaiti, FangSong, serif";
    g.fillStyle = paper ? "#372722" : "#d4b174";
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (let [j, t] of [ ...title ].entries()) {
      const v = (j + .5) / title.length - .5;
      g.fillText(t, W * (vertical ? .5 : .5 - .865 * v), H * (vertical ? .5 + .923 * v : .529));
    }
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = Math.min(quality.anisotropy, 4);
    material[key] = new T.MeshStandardMaterial({
      map: tex,
      roughness: .86
    });
  }
  f.box("beam", x, y, z - .041, w + .046, h + .053, .08);
  const p = new T.PlaneGeometry(w, h), v = f.pt(0, 0, 1), t = f.pt(0, 0, 0);
  p.rotateY(Math.atan2(v[0] - t[0], v[2] - t[2]));
  p.translate(...f.pt(x, y, z + .005));
  direct(p, key);
}

const leaves25 = [], annexes25 = [];

let open25 = !0;

function setDoor25(isopen) {
  if (!isopen && Math.abs(Math.abs(px - 50) - 3.022) < .94 && Math.abs(pz + 527.758) < .321) {
    const b = $("oper25");
    b && (b.textContent = "请先退出门口");
    return !1;
  }
  open25 = isopen;
  for (const [m, x, s] of leaves25) {
    m.position.x = x + (isopen ? 0 : -1.594 * s);
    m.updateMatrixWorld(!0);
  }
  dirty = !0;
  state25();
  return !0;
}

function state25() {
  const button = $("oper25");
  if (button) {
    button.hidden = !(Math.abs(px - 50) < 6.34 && pz < -521 && pz > -530.34 && ph < .1 && !inPhoto);
    const caption = (open25 ? "合上" : "打开") + "神龛隔门  G";
    button.textContent !== caption && (button.textContent = caption);
    button.setAttribute("aria-expanded", String(open25));
  }
}

function annex25(label, X, Z, a, w, d, figs) {
  const f = frame23(X, 0, Z, a), {box: B, put: P, beam: L, pt: pt} = f, half = .5 * w, r = .5 * d;
  const C = Math.cos(a), S = Math.sin(a);
  annexes25.push({
    label: label,
    X: X,
    Z: Z,
    a: a,
    w: w,
    d: d,
    C: C,
    S: S
  });
  const hit = (x, z, W, D) => {
    let p = pt(x, 0, z);
    oriented14.push([ p[0], p[2], C, S, .5 * W + .213, .5 * D + .213 ]);
  };
  const brick = (m, x, y, z, b, l, p) => panelBox(m, ...pt(x, y, z), b, l, p, a, 2.92);
  brick("masonry", 0, .087, 0, w + .349, .176, d + .547);
  brick("step", 0, .19, 0, w + .45, .079, d + .609);
  floor24(label, X, Z, a, w + .44, r + .312, r + .312, .23, w);
  brick("old", 0, 1.991, .153 - r, w, 3.812, .324);
  brick("slip24", 0, 1.871, .311 - r, w - .357, 3.224, .099);
  hit(0, .154 - r, w, .376);
  B("boards", 0, 3.75, 0, w, .117, d);
  for (let s of [ -1, 1 ]) {
    brick("masonry", s * (half - .138), 1.942, 0, .302, 3.831, d);
    hit(s * (half - .138), 0, .313, d);
    B("beam", s * (half - .327), 2.021, .438 - r, .213, 3.615, .211);
    let x = s * (half - .646);
    B("boards", x, 1.817, r - .168, 1.092, 3.338, .142);
    hit(x, r - .168, 1.1, .171);
    for (let i = 0; i < 7; i++) B("pine", x + .153 * (i - 3), 2.049, r - .063, .04, 2.123, .061);
    for (let i = 0; i < 9; i++) B("pine", x, 1.019 + .258 * i, r - .064, 1.11, .042, .056);
  }
  let span = w > 8 ? 3 : 1;
  for (let j = 0; j <= span; j++) {
    let x = (w - 2.217) * (j / span - .5);
    P("padstone24", "gray24", x, .231, r - .174, .948, .88, .92);
    L("lac", x, .379, r - .173, x, 3.81, r - .173, .207, !1);
    hit(x, r - .173, .284, .284);
    B("beam", x, 3.603, 0, .183, .225, d + .582);
    for (let t of [ -1, 1 ]) P("brace24", "lac24", x + .037 * t, 3.301, r - .162, .793, .68, .691, .89, 0, t > 0 ? 0 : Math.PI);
  }
  B("beam", 0, 3.401, r - .163, w - .186, .318, .283);
  B("ochre24", 0, 3.242, r - .029, w - .192, .045, .058);
  const state = rng23;
  roof23(X, Z, 3.88 + 1.259, 3.88, r + .684, r + .408, w + .742, a, "entry");
  rng23 = state;
  const z = 1.035 - r, bw = Math.min(w - 1.34, 1 === figs.length ? 2.609 : 4.261);
  B("post23", 0, .538, z, bw, .616, 1.104);
  B("plum24", 0, .889, z, bw + .104, .092, 1.152);
  B("brass24", 0, .814, z, bw + .022, .03, 1.13);
  hit(0, z, bw + .104, 1.154);
  for (let [key, u, scale, turn = 0] of figs) idol25(key, f, u, .933, z, scale, turn);
  P("altar24", "plum24", 0, .232, z + 1.173, .611, .706, .66);
  incense24(f, 0, .978, z + 1.173, .616);
  hit(0, z + 1.173, 1.781, .574);
}

function altars25() {
  const f = frame23(KX, 11.4, KZ + .936);
  f.box("beam", 0, -.095, 0, 1.234, .189, 1.113);
  for (let s of [ -1, 1 ]) f.beam("beam", .497 * s, -.109, .377, .497 * s, -.267, .804, .096);
  for (let [y, h, w, m] of [ [ .101, .202, 1.16, "masonry" ], [ .24, .076, 1.227, "verd24" ], [ .55, .546, 1.062, "verd24" ], [ .858, .076, 1.123, "brass24" ], [ .948, .104, 1.221, "verd24" ] ]) f.box(m, 0, y, 0, w, h, .82 * w);
  for (let x of [ -.368, 0, .368 ]) f.put("flower24", "brass24", x, .546, .449, .554, .739, .671);
  idol25("kuixing", f, 0, 1, 0, .816);
}

function divisions25(e) {
  const {fence: fence, R: R, slab: slab, hit: hit, line: line, block: block, roof: roof} = e;
  for (let t of [ 64.49, 78.47 ]) {
    for (let s of [ -1, 1 ]) {
      fence(s * (R + 1.672) * .5, t, R - 1.672, .411, 2.623);
      slab("masonry", 1.963 * s, 1.537, t, .591, 3.074, .822);
      hit(1.963 * s, t, .59, .822);
      line("lac", [ 1.62 * s, .064, t ], [ 1.62 * s, 3.41, t ], .227);
      hit(1.62 * s, t, .24, .24);
    }
    block("beam", 0, 3.119, t, 4.79, .381, .86);
    block("red24", 0, 2.903, t, 4.517, .069, .915);
    roof(t, 5.741, 2.816, 3.598, .971, !0);
  }
}

function garden25({P: P, B: B, S: S, rod: rod, edge: edge, lock: lock, sign: sign, L: L, X: X, Z: Z, roof: roof}) {
  for (const k of sign) {
    edge(8.8905 * k, L - .211, 14.219, .422);
    B("beam", 1.651 * k, 1.406, L - .36, .202, 2.81, .312);
    B("post23", 1.642 * k, 1.264, L - 1.022, .136, 2.492, 1.517);
    lock(1.64 * k, L - 1.022, .183, 1.58);
    for (let y of [ .292, .956, 2.086 ]) B("walnut", 1.541 * k, y, L - 1.01, .083, .103, 1.472);
    for (let t of [ 84.9, 92.65 ]) {
      tree(X + 10.492 * k, Z - t, 6.63 + .69 * rand(), "yard");
      trunk20(X + 10.492 * k, Z - t, .429, .429);
    }
    {
      const lines32 = [];
      for (let i = 0; i < 4; i++) {
        const x = k * (2.841 + 1.371 * i);
        lines32.push([ x, .08 * Math.cos(i + 1.7 * k), 1.054 - .064 * Math.sin(2.74 * i + k), 7.06 + .19 * Math.cos(1.19 * i + k), 1 === k ? [ 0, 1, 0, 2 ][i] : [ 2, 0, 1, 0 ][i], [ 1.13, .83, 1.008, 1.11 ][i] ]);
        lock(x, 86.17, 1.026, 7.157);
      }
      orchard32(X, Z - 86.17, 0, lines32, 413 + 71 * k, !0);
    }
    for (let j = 0; j < 25; j++) S("step", 14.061 * k, .009, 67.9 + .999 * j, 1.179, .051, .976, 2.37, .852);
    for (let j = 0; j < 13; j++) S("step", k * (1.12 + .992 * j), .009, 91.898, .974, .055, 1.113, 2.44, .793);
  }
  B("beam", 0, 2.627, L - .36, 4, .358, .435);
  roof(0, L - .414, 4.21, 2.292, 2.893, .751);
  for (let j = 0; j < 4; j++) S("step", 0, .016, 92 + 1.02 * j, 1.349, .065, 1.004);
  0;
  const f = frame23(X - 4.542, 0, Z - 93.816);
  for (let k = 0; k < 18; k++) {
    let a = k * Math.PI / 9;
    for (let j = 0; j < 3; j++) {
      let b = a + j * Math.PI / 18;
      f.box(2 === j ? "step" : "old", .797 * Math.sin(b), .117 + .207 * j, .797 * Math.cos(b), .278, .202, 2 === j ? .291 : .232, .82 + .13 * Math.sin(12 * a), 0, b);
    }
  }
  bowl32(f.pt(0, .117, 0), .713);
  for (let k of sign) f.box("post23", 1.067 * k, .911, 0, .158, 1.822, .155);
  f.beam("raw23", -1.253, 1.695, 0, 1.272, 1.695, 0, .172, !1);
  for (let j = -5; j <= 5; j++) f.put("bar", "twine24", .048 * j, 1.695, 0, .202, .041, .203, 1, 0, 0, .5 * Math.PI);
  f.beam("twine24", 0, 1.677, .101, 0, .094, .101, .031, !1);
  f.beam("post23", 1.238, 1.691, 0, 1.238, 1.404, .186, .071, !1);
  f.beam("post23", 1.238, 1.403, .188, 1.477, 1.403, .188, .057, !1);
  lock(-4.542, 93.816, 2.911, 1.927);
}

function zen25({X: X, Z: Z, B: B, S: S, edge: edge, lock: lock, sign: sign, roof: roof}) {
  for (let [u, t, b, d, a] of [ [ -23.61, 19.932, 12.57, 4.465, 0 ], [ -32.265, 10.35, 10.528, 4.34, Math.PI / 2 ], [ -14.899, 10.35, 10.528, 4.34, -Math.PI / 2 ] ]) {
    let f = frame23(X + u, 0, Z - t, a), {pt: pt, box: box, put: put, beam: beam} = f;
    function hit(x, z, w, d) {
      const [xx, _, zz] = pt(x, 0, z);
      oriented14.push([ xx, zz, Math.cos(a), Math.sin(a), w / 2 + .211, d / 2 + .211 ]);
    }
    function tile(m, x, y, z, w, h, d) {
      panelBox(m, ...pt(x, y, z), w, h, d, a, 2.433);
    }
    tile("old", 0, .102, 0, b + .28, .204, d + .314);
    tile("step", 0, .216, 0, b + .343, .056, d + .397);
    floor24("兴国寺 · 禅房", X + u, Z - t, a, b + .35, .5 * d + .22, .5 * d + .22, .244, b);
    tile("lime", 0, 1.822, .5 * -d + .173, b, 3.637, .342);
    hit(0, .5 * -d + .173, b, .352);
    box("beam", 0, 3.533, 0, b, .171, d);
    for (let s of sign) {
      tile("masonry", s * (b / 2 - .168), 1.866, 0, .334, 3.741, d);
      hit(s * (b / 2 - .168), 0, .355, d);
      box("beam", s * b / 6, 1.786, -.31, .132, 3.215, d - .783);
      hit(s * b / 6, -.31, .135, d - .783);
    }
    for (let k = -1; k <= 1; k++) {
      let x = k * b / 3, v = .5 * d - .17;
      box("post23", x, 3.118, v, b / 3, .826, .236);
      for (let s of sign) {
        const w = b / 6 - .625, p = x + s * (.623 + w / 2);
        tile("old", p, .638, v, w, .898, .312);
        box("boards", p, 1.87, v, w, 1.715, .152);
        for (let j = -3; j <= 3; j++) box("pine", p + w * j / 7, 1.86, v + .1, .04, 1.656, .059);
        for (let j = 0; j < 5; j++) box("pine", p, 1.09 + .392 * j, v + .116, w, .041, .067);
        hit(p, v, w, .34);
        box("walnut", x + .635 * s, 1.461, v - .315, .105, 2.418, .691);
        hit(x + .635 * s, v - .315, .142, .699);
      }
    }
    box("beam", 0, 3.337, .5 * d, b + .21, .202, .232);
    roof(u, t, b + .754, d + 1.44, 3.702, 1.33, a);
  }
  edge(-23.56, 2.42, 23.97, .396);
  edge(-11.63, 8.614, .396, 12.717);
  edge(-11.63, 21.962, .396, 6.89);
  for (let j = 0; j < 11; j++) S("step", 1.011 * j - 11.639, .018, 16.724, .982, .061, 1.277);
}
