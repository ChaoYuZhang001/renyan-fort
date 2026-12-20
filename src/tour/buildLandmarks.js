function buildLandmarks() {
  // Fit to the actual door frames and ground planes, never to map markers.
  const outerFrames43 = [];
  !function() {
    const saved = seed;
    seed = 170901;
    const X = 50;
    const box = (m, x, y, z, w, h, d, t = 1) => cube(m, X + x, y, z, w, h, d, 0, 0, t);
    const b = (m, x, y, z, w, h, d, t = 1) => panelBox(m, X + x, y, z, w, h, d, 0, 2.75, t);
    const rod = (m, x, y, z, u, v, w, r, s = !1) => beam(m, [ X + x, y, z ], [ X + u, v, w ], r, s);
    const hit = (x, z, w, d) => solid(X + x, z, w, d);
    const dot = (m, x, y, z, w, h = w, d = w) => bead(m, X + x, y, z, w, h, d);
    function wall(x, z, w, d) {
      b("ochre", x, 1.5, z, w, 3, d);
      b("old", x, .327, z, w + .033, .67, d + .033);
      for (const [m, y, h, v] of [ [ "head", .695, .092, .049 ], [ "old", 2.925, .22, .087 ], [ "step", 3.083, .104, .183 ], [ "head", 3.225, .191, .251 ], [ "slate", 3.348, .091, .342 ] ]) b(m, x, y, z, w + v, h, d + v);
      hit(x, z, w, d);
    }
    function tiledRoof(z, y, w, d, h) {
      const sheets = [], inside = [];
      const gable = w > 13 ? 6.55 : 4.98;
      b("boards", 0, y - .354, z, 2 * gable + .195, .427, d - .986);
      for (let sign of [ -1, 1 ]) {
        const crown = new T.Shape;
        crown.moveTo(-(d / 2 - .558), y - .445);
        for (let j = -15; j <= 15; j++) {
          const u = 1 - Math.abs(j) / 15 * (1 - 1.116 / d);
          crown.lineTo(j / 15 * (d / 2 - .558), y + h * (.51 * u + .49 * u * u) - .051);
        }
        crown.lineTo(d / 2 - .558, y - .445);
        crown.closePath();
        const end = new T.ExtrudeGeometry(crown, {
          depth: .221,
          bevelEnabled: !1
        });
        end.rotateY(Math.PI / 2);
        end.translate(X + sign * gable - .11, 0, z);
        batchGeom(end, "old");
      }
      const n = Math.ceil(w / .192);
      for (let s of [ -1, 1 ]) {
        const P = (t, u, q = 0) => [ X + t * w * .5, y + h * (.51 * u + .49 * u * u) + .382 * t ** 6 * (1 - u) ** 2 + q, z + s * d * .5 * (1 - u) ];
        for (let k = 0; k < n; k++) {
          const t = 2 * k / n - 1, r = t + 2 / n;
          for (let j = 0; j < 5; j++) {
            const a = j / 5, c = (j + 1) / 5;
            sheets.push([ P(t, a), P(r, a), P(r, c), P(t, c) ]);
            inside.push([ P(t, a, -.127), P(r, a, -.127), P(r, c, -.127), P(t, c, -.127) ]);
            beam("head", P(t, a, .026), P(t, c, .026), .093, !1, .75 + .25 * rand());
            k % 2 == 0 && j < 2 && beam("pine", P(t, a, -.177), P(t, c, -.177), .119, !0);
          }
          for (let [m, off, radius] of [ [ "bar", -.151, .083 ], [ "lac", -.087, .118 ], [ "head", -.009, .054 ] ]) beam(m, P(t, 0, off), P(r, 0, off), radius, !0);
          const fired = .008 * Math.sin(11.3*k + z + 2*s);
          bead("head", ...P(t, 0, .02 + fired), .139, .139 + fired, .147 + fired);
        }
        for (let side of [ -1, 1 ]) for (let j = 0; j < 6; j++) beam("head", P(side, j / 6, .093), P(side, (j + 1) / 6, .093), .179);
      }
      triangles("slate", sheets, 2.7);
      triangles("beam", inside, 3.1);
      for (let [m, a, b, c] of [ [ "head", .117, .23, .436 ], [ "slate", .296, .149, .329 ], [ "bar", .402, .061, .406 ] ]) box(m, 0, y + h + a, z, w + .095, b, c);
      for (let s of [ -1, 1 ]) {
        let x = s * (w / 2 - .154);
        dot("head", x, y + h + .445, z, .51, .586, .487);
        rod("slate", x, y + h + .411, z, x + .276 * s, y + h + .802, z, .215);
        rod("head", x + .276 * s, y + h + .802, z, x + .226 * s, y + h + .988, z, .124);
        for (let q of [ -1, 1 ]) dot("bar", x, y + h + .495, z + .222 * q, .078);
      }
    }
    function column(x, z, y, t, d = .331) {
      b("step", x, y + .152, z, d + .212, .312, d + .212);
      dot("stone", x, y + .286, z, d + .209, .208, d + .211);
      rod("lac", x, y + .291, z, x, t, z, d);
      for (const h of [ y + .409, t - .551, t - .437 ]) rod("bronze", x, h, z, x, h + .062, z, d + .021);
      y < .5 && hit(x, z, d + .18, d + .18);
    }
    function cornice(z, y, width, dir) {
      for (let [m, u, h, d] of [ [ "beam", -.167, .331, .364 ], [ "bar", -.359, .06, .358 ], [ "lac", .046, .105, .419 ], [ "pine", .503, .205, .45 ] ]) box(m, 0, y + u, z, width, h, d);
      for (let i = -6; i <= 6; i++) bracket(X + i * (width - .424) / 12, y + .061, z, dir > 0 ? 0 : Math.PI, .915);
      for (let i = -9; i <= 9; i++) dot("bar", i * width / 19, y - .162, z + .19 * dir, .099, .105, .044);
    }
    function screen(x, z, w, y, h) {
      box("beam", x, y + .5 * h, z, w, h, .106);
      box("stucco", x, y + .5 * h, z, w - .119, h - .154, .128, .82);
      for (let i = 1; i < 16; i++) box("lac", x + w * (i / 16 - .5), y + .5 * h, z, .039, h, .173);
      for (let i = 0; i < 8; i++) box("beam", x, y + i * h / 7, z, w, .056, .179);
      for (let i of [ -1, 1 ]) box("pine", x + i * (w / 2 - .05), y + .5 * h, z, .107, h, .194);
    }
    wall(0, -533.5, 25, .412);
    for (let s of [ -1, 1 ]) {
      wall(12.46 * s, -512, .427, 43.11);
      wall(8.88 * s, -490.51, 7.2, .431);
    }
    for (let s of [ -1, 1 ]) {
      b("masonry", 3.341 * s, 1.521, -494.377, 3.982, 3.049, 7.932);
      hit(3.341 * s, -494.377, 3.982, 7.932);
      b("old", 3.341 * s, .268, -494.377, 4.015, .537, 8.019);
      b("old", 3.341 * s, 2.851, -494.377, 4.04, .182, 8.034);
      for (let i = 0; i < 7; i++) b("step", 1.574 * s, .208 + .414 * i, -490.396, .457, .409, .193);
      for (let i of [ -1, 1 ]) column(4.96 * s, 3.451 * i - 494.377, 3.22, 6.64);
      for (let i = 0; i < 3; i++) box("beam", 4.981 * s, 3.541 + .264 * i, -494.366, .119, .101, 6.918);
      for (let i = 0; i <= 18; i++) box("pine", 4.981 * s, 3.641, .362 * i - 497.67, .067, .81, .065);
      box("lac", 1.439 * s, 1.322, -491.39, .159, 2.631, 1.67);
    }
    b("step", 0, 3.112, -494.36, 10.93, .226, 8.251);
    box("boards", 0, 3.259, -494.511, 10.676, .112, 7.937);
    b("ochre", 0, 4.823, -491.044, 9.763, 3.28, .235);
    b("lac", 0, 4.745, -492.531, 6.64, 3.03, .185);
    for (let j = -10; j <= 10; j++) box("beam", .319 * j, 4.798, -492.637, .033, 2.892, .044);
    screen(0, -492.693, 4.798, 3.572, 2.374);
    opera24(X, -492.887, 3.316, 5.27, 2.79);
    for (let i = -3; i <= 3; i++) box("beam", 1.466 * i, 6.604, -494.369, .182, .341, 7.088);
    box("boards", 0, 6.838, -494.377, 10.37, .193, 7.446);
    for (let s of [ -1, 1 ]) cornice(3.426 * s - 494.377, 6.501, 10.32, s);
    tiledRoof(-494.377, 7.298, 12.15, 9.016, 1.94);
    material.zxtitle19 || painted15("zxtitle19", "子夏廟", !1, "#423025", "#d2b06b", "#b89259");
    box("beam", 0, 3.089, -490.182, 2.693, .786, .224);
    const sign = new T.PlaneGeometry(2.516, .667);
    sign.translate(50, 3.09, -490.059);
    batchGeom(sign, "zxtitle19");
    for (let i = 0; i < 40; i++) for (let j = -1; j <= 1; j++) b("step", .759 * j, .012, -490.087 - .746 * i, .751, .054, .733, .78 + .22 * rand());
    for (let s of [ -1, 1 ]) b("step", 6.531 * s, .008, -512.36, .881, .042, 19.251);
    b("step", 0, .021, -525.61, 15.461, .143, 11.014);
    b("lime", 0, 2.25, -530.41, 13.477, 4.5, .393);
    hit(0, -530.41, 13.477, .393);
    for (let s of [ -1, 1 ]) {
      b("masonry", 6.552 * s, 2.29, -526.287, .424, 4.58, 8.452);
      hit(6.552 * s, -526.287, .424, 8.452);
      b("old", 6.552 * s, .391, -526.287, .488, .815, 8.511);
      for (let x of [ 2.19, 6.57 ]) {
        column(s * x, -521.146, .094, 4.251, .403);
        column(s * x, -523.072, .094, 4.251, .314);
        rod("beam", s * x, 4.023, -521.297, s * x, 4.023, -530.36, .265, !0);
      }
      b("masonry", 4.352 * s, .642, -523.127, 4.147, 1.083, .364);
      screen(4.352 * s, -523.124, 4.149, 1.156, 2.572);
      hit(4.352 * s, -523.127, 4.147, .364);
      b("lac", 1.924 * s, 1.867, -523.792, .176, 3.586, 1.363);
      for (let i = 0; i < 7; i++) box("pine", 1.91 * s, 1.828, .194 * i - 524.378, .214, 3.426, .032);
      hit(1.924 * s, -523.792, .176, 1.363);
      for (let i of [ -1, 1 ]) rod("beam", 2.19 * s, 3.597, -521.15, 2.19 * s + .786 * i, 4.112, -521.15, .126, !0);
    }
    cornice(-521.15, 4.155, 13.58, 1);
    cornice(-530.32, 4.155, 13.551, -1);
    box("beam", 0, 4.027, -523.112, 13.166, .635, .285);
    box("boards", 0, 4.517, -525.721, 13.431, .174, 9.632);
    for (let i = -6; i <= 6; i++) box("beam", 1.074 * i, 4.317, -525.724, .167, .242, 9.366);
    tiledRoof(-525.71, 4.957, 15.331, 11.393, 2.518);
    const F25 = frame23(50, .093, 0, 0), S25 = -527.56;
    floor24("子夏庙", 50, -525.61, 0, 15.46, 5.51, 5.5, .094, 12);
    for (const [x, w] of [ [ 0, 4.52 ], [ -5.074, 2.594 ], [ 5.074, 2.594 ] ]) {
      b("post23", x, 2.006, S25, w, 3.821, .114);
      hit(x, S25, w, .157);
      let n = Math.ceil(w / .254);
      for (let i = 0; i < n; i++) {
        let u = x + (i + .5) * w / n - w / 2;
        box("boards", u, 1.522, -527.496, w / n - .011, 2.793, .03, .787 + .1 * Math.cos(12 * u));
        box("beam", u, 3.401, -527.492, .048, .99, .044);
      }
      for (let h of [ .186, 1.02, 2.926, 3.876 ]) box("beam", x, h, S25 + .08, w, .087, .069);
    }
    for (let s of [ -1, 1 ]) {
      for (let j of [ 2.26, 3.79 ]) {
        box("beam", s * j, 1.998, S25, .119, 3.837, .242);
        hit(s * j, S25, .119, .242);
      }
      b("boards", 3.027 * s, 3.324, S25, 1.474, 1.211, .105);
      box("beam", 3.027 * s, 2.694, S25, 1.551, .113, .216);
      for (let j = 0; j < 9; j++) box("beam", s * (2.366 + .167 * j), 3.235, -527.487, .047, 1.015, .054);
    }
    box("dark", 0, 1.884, -527.434, 3.536, 1.317, .078);
    for (let s of [ -1, 1 ]) {
      box("walnut", 1.798 * s, 1.884, -527.401, .087, 1.416, .094);
      box("walnut", 0, 1.884 + .684 * s, -527.399, 3.614, .086, .088);
    }
    box("boards", 0, 1.138, S25 + .211, 3.63, .077, .192);
    for (let i = 0; i < 3; i++) box("stucco", .103 * i - .414, 1.193, -527.319, .079, .025, .023);
    !function() {
      for (let s of [ -1, 1 ]) {
        const X = 50 + 3.022 * s, Z = -527.758;
        for (let i = 0; i < 8; i++) {
          const m = direct(new T.BoxGeometry(.177, 2.509, .081), i % 3 ? "boards" : "post23");
          m.position.set(X + .179 * (i - 3.5) + 1.594 * s, 1.39, Z);
          leaves25.push([ m, m.position.x, s ]);
        }
        for (let y of [ .249, 1.225, 2.49 ]) {
          const m = direct(new T.BoxGeometry(1.456, .108, .032), "beam");
          m.position.set(X + 1.594 * s, y, Z + .051);
          leaves25.push([ m, m.position.x, s ]);
        }
        hitLeaf(X, Z);
      }
      function hitLeaf(x, z) {
        oriented14.push([ x, z, 1, 0, .925, .278 ]);
        oriented14.at(-1).leaf25 = !0;
      }
    }();
    function desk(x, z, w, d, h) {
      for (let i of [ -1, 1 ]) for (let j of [ -1, 1 ]) box("beam", x + i * (w / 2 - .067), h / 2 + .094, z + j * (d / 2 - .052), .061, h, .062);
      box("boards", x, h + .124, z, w, .055, d);
      box("beam", x, h + .041, z, w - .043, .128, d - .055);
      box("pine", x, .431 * h, z, w - .148, .049, .048);
      hit(x, z, w, d);
    }
    desk(0, -526.78, 1.59, .525, .862);
    for (let s of [ -1, 1 ]) for (let i = 0; i < 2; i++) {
      const z = 1.068 * i - 525.735, u = 1.172 * s;
      desk(u, z, 1.108, .457, .665);
      desk(u, z + .497, 1.02, .235, .349);
      box("stucco", u + .163, .84, z, .214, .043, .265);
      box(i ? "iron23" : "plum24", u + .163, .868, z, .217, .012, .272);
      box("stucco", u + .098, .875, z - .04, .047, .008, .123);
      i || box("dark", u - .31, .846, z, .123, .055, .109);
    }
    desk(-4.956, -526.234, 1.674, .664, .783);
    desk(-4.981, -525.542, 1.235, .327, .428);
    for (let j = 0; j < 7; j++) box(j % 2 ? "stucco" : "iron23", -5.41, .951 + .034 * j, -526.238, .257, .033, .368);
    for (let i of [ -1, 1 ]) box("beam", 4.921 + .78 * i, 1.049, -527.089, .108, 1.926, .509);
    for (let i = 0; i <= 4; i++) box("boards", 4.921, .203 + .442 * i, -527.089, 1.622, .061, .457);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 8 - j; i++) {
      box("stucco", 4.4 + .44 * j, .251 + .442 * j + .031 * i, -527.084, .341, .031, .286);
      box(i % 3 ? "iron23" : "walnut", 4.4 + .44 * j, .271 + .442 * j + .031 * i, -527.084, .345, .009, .291);
    }
    hit(4.929, -527.088, 1.674, .528);
    b("post23", 0, .427, -529.604, 5.077, .661, 1.031);
    box("plum24", 0, .81, -529.604, 5.188, .115, 1.048);
    box("brass24", 0, .742, -529.073, 5.18, .028, .023);
    hit(0, -529.604, 5.191, 1.059);
    idol25("bu", F25, 0, .774, -529.613, 1.087);
    for (let s of [ -1, 1 ]) {
      idol25(s > 0 ? "aid2" : "aid0", F25, 1.203 * s, .774, -529.639, .851, .121 * -s);
      idol25(s > 0 ? "child2" : "child3", F25, 2.071 * s, .774, -529.534, .792, .197 * -s);
      box("lac24", 2.739 * s, 1.91, -529.735, .194, 3.621, .234);
      hit(2.739 * s, -529.735, .212, .276);
      F25.put("brace24", "lac24", 2.681 * s, 3.251, -529.645, .773, .721, .66, 1, 0, s > 0 ? Math.PI : 0);
    }
    box("lac24", 0, 3.606, -529.692, 5.831, .276, .418);
    F25.put("altar24", "plum24", 0, .006, -528.743, .684, .818, .646);
    hit(0, -528.743, 1.94, .575);
    incense24(F25, 0, .873, -528.743, .639);
    plate25(frame23(50, 0, -523.112), 0, 4.014, .21, 2.147, .548, "子夏廟");
    plate25(frame23(50, 0, -523.112), 2.19, 2.044, .196, .239, 1.049, "初級小學", !0, !0);
    annex25("东配殿", 59.232, -510.31, -Math.PI / 2, 9.77, 4.286, []);
    annex25("西配殿", 40.768, -510.31, Math.PI / 2, 9.77, 4.286, [ [ "mother", 0, 1.04 ] ]);
    seed = saved;
  }();
  !function() {
    const {x: X, z: Z, a: a} = smallTemple25;
    const f = frame23(X, 0, Z, a), {put: P, box: B, beam: L, pt: pt} = f;
    const layer = (m, x, y, z, w, h, d) => panelBox(m, ...pt(x, y, z), w, h, d, a, 2.33);
    const hit = (x, z, w, d) => oriented14.push([ X + z, Z - x, 0, 1, .5 * w + .217, .5 * d + .217 ]);
    layer("old", 0, .094, .22, 5.68, .193, 5.443);
    layer("step", 0, .225, .22, 5.74, .096, 5.472);
    floor24("关帝小殿", X, Z, a, 5.74, 2.51, 2.96, .273, 4.2);
    layer("step", 0, .062, 3.146, 3.612, .139, .395);
    layer("masonry", 0, 2.093, -2.16, 5.409, 4.182, .403);
    layer("slip24", 0, 2, -1.951, 5.037, 3.396, .059);
    hit(0, -2.153, 5.384, .452);
    for (let k of [ -1, 1 ]) {
      layer("masonry", 2.432 * k, 2, 0, .379, 4.12, 4.408);
      layer("old", 2.432 * k, .521, 0, .428, .622, 4.411);
      hit(2.432 * k, 0, .448, 4.411);
      B("post23", 1.945 * k, 1.901, 1.413, .185, 3.276, 1.378);
      hit(1.945 * k, 1.418, .22, 1.39);
      P("padstone24", "dressed23", 1.937 * k, .274, 2.142, 1.192, 1.15, 1.194);
      L("lac24", 1.937 * k, .551, 2.142, 1.937 * k, 4.101, 2.142, .303, !1);
      hit(1.937 * k, 2.142, .451, .446);
      P("brace24", "lac24", 1.873 * k, 3.607, 2.123, .945, .871, .864, 1, 0, k > 0 ? Math.PI : 0);
      plate25(f, 1.936 * k, 2.01, 2.369, .302, 2.572, k > 0 ? "孔夫子關夫子二位夫子" : "著春秋看春秋一部春秋", !0);
      B("beam", 2.073 * k, 3.853, .013, .251, .297, 5.134);
    }
    B("beam", 0, 3.784, 2.122, 5.468, .532, .374);
    B("post23", 0, 4.04, 0, 5.142, .19, 4.479);
    plate25(f, 0, 3.733, 2.418, 2.274, .557, "亘古一人");
    roof23(X, Z, 5.811, 4.223, 3.086, 2.682, 5.935, a, "entry");
    layer("masonry", 0, .531, -1.172, 3.017, .552, 1.26);
    B("lac24", 0, .872, -1.172, 3.09, .15, 1.323);
    hit(0, -1.168, 3.086, 1.384);
    P("marshal24", "cast24", 0, .947, -1.154, 2.537, 2.537, 2.537, 1, 0, -.106);
    P("altar24", "lac24", 0, .277, .198, .899, .824, .74);
    hit(0, .204, 2.525, .683);
    incense24(f, 0, 1.143, .186, .881);
  }();
  !function() {
    const g = gates18[5];
    for (let k = 0; k < 9; k++) {
      const [x, z] = w18.q(g.t + 17.832 + 1.043 * k, 11);
      panelBox("step", x, .049, z, 1.034, .116, 3.247, g.a, 2.23, .929 + .062 * Math.cos(k));
    }
  }();
  !function() {
    const original = seed;
    seed = 691712;
    for (const [index, [title, id, offset, width, hall, depth, height, wall, wood, style]] of outerSites19.entries()) {
      if (!title) continue;
      const g = gates18[id];
      let a = g.a, C = Math.cos(a), S = Math.sin(a);
      const Q = (u, v) => g.E.q(g.t + offset + u, v);
      const P = (u, y, v) => {
        const [x, z] = Q(u, v);
        return [ x, y, z ];
      };
      const block = (m, x, y, z, w, h, d, t = 1) => cube(m, ...P(x, y, z), w, h, d, a, 0, t);
      const slab = (m, x, y, z, w, h, d, t = 1) => panelBox(m, ...P(x, y, z), w, h, d, a, 3.4, t);
      const line = (m, p, q, r, square = !1, t = 1) => beam(m, P(...p), P(...q), r, square, t);
      const hit = (x, z, w, d) => oriented14.push([ ...Q(x, z), C, S, .5 * w + .203, .5 * d + .203 ]);
      const front = 2 === index ? 19.85 : 29.7, back = depth + 4.86, R = .5 * width, r = .5 * hall;
      const half = 1 === style ? 2.4 : 3.09, face = depth - half, gallery = face - 1.14;
      const E = 1 === style ? 1.54 : 1.82, lintel = 1 === style ? 2.76 : 3.04;
      outerFrames43.push({origin:Q(0,front),a,E,lintel,wood,index});
      const rib = 2 === style ? "bronze" : "head";
      const court = (front + back) / 2;
      slab("step", 0, .015, court, width + .65, .056, back - front + .41, .81);
      let start25 = 2 === index ? 15.52 : 25;
      for (let i = 0; i < Math.ceil(((2 === index ? back - .81 : gallery) - start25) / .94); i++) if (!(2 === index && start25 + .94 * i > 33.37 && start25 + .94 * i < 36.35)) for (let j = -1; j <= 1; j++) slab("stone", .83 * j, .048, start25 + .94 * i, .807, .038, .908, .81 + .215 * rand());
      function fence(x, z, w, d, h) {
        hit(x, z, w, d);
        slab(wall, x, h / 2, z, w, h, d);
        slab("old", x, .368, z, w + .058, .735, d + .058);
        slab("step", x, .734, z, w + .112, .075, d + .112);
        slab("head", x, h + .07, z, w + .19, .156, d + .184);
        slab("slate", x, h + .2, z, w + .261, .127, d + .249);
      }
      const H = 1 === style ? 2.21 : 2.54;
      fence(0, back, width + .39, .41, H);
      for (const sign of [ -1, 1 ]) {
        fence(sign * R, court, .42, back - front, H);
        fence(sign * (R + E) * .5, front, R - E, .43, H);
        slab("masonry", sign * (E + .38), 1.43, front, .78, 2.86, 1.08);
        hit(sign * (E + .38), front, .81, 1.08);
      }
      function pillar(u, v, h, r) {
        slab("step", u, .224, v, r + .25, .433, r + .25);
        slab("stone", u, .482, v, r + .14, .096, r + .14);
        line(wood, [ u, .53, v ], [ u, h, v ], r);
        line("bar", [ u, .528, v ], [ u, .591, v ], r + .034);
        for (let j = 0; j < 3; j++) {
          const y = h - .24 + .132 * j;
          block(wood, u, y, v, .31 + .164 * j, .12, .442 + .221 * j);
          block("pine", u, y + .048, v, .71 + .119 * j, .058, .23 + .098 * j);
        }
        hit(u, v, r + .22, r + .22);
      }
      function roof(V, W, D, base, rise, isDoor) {
        const m = .5 * W, d = .5 * D, styleLift = 1 === style ? .108 : 2 === style ? .39 : .255;
        const panels = [], lining = [], count = Math.round(W / (isDoor ? .221 : .243));
        for (let side of [ -1, 1 ]) {
          const F = (p, t, delta = 0) => P(p * (m - .12 * t), base + rise * t * (.53 + .47 * t) + styleLift * (isDoor ? .53 : 1) * p ** 8 * (1 - t) ** 2 + delta, V + side * d * (1 - t));
          for (let j = 0; j < count; j++) {
            const u = 2 * j / count - 1, b = u + 2 / count;
            for (let k = 0; k < 3; k++) {
              const t = k / 3, T = t + 1 / 3;
              panels.push([ F(u, t), F(b, t), F(b, T), F(u, T) ]);
              lining.push([ F(u, t, -.156), F(b, t, -.156), F(b, T, -.156), F(u, T, -.156) ]);
              beam("head", F(u, t, .01), F(u, T, .01), .101, !1, .83 + .23 * rand());
              if (0 === j) for (const end of [ -1, 1 ]) beam(rib, F(end, t, .046), F(end, T, .046), .188, !0);
            }
            bead("slate", ...F(u, .003), .136, .141, .143);
            beam("beam", F(u, 0, -.103), F(b, 0, -.103), .143, !0);
            j % 2 == 0 && beam(wood, F(u, 0, -.185), F(u, .51, -.167), .108, !0);
          }
        }
        triangles("slate", panels, 2.1);
        triangles("beam", lining, 1.88);
        const h = base + rise;
        block("head", 0, h + .099, V, W - .135, .239, .286);
        block(rib, 0, h + .259, V, W - .189, .118, .224);
        for (const t of [ -1, 1 ]) {
          const x = t * (m - .128);
          line(rib, [ x - .182 * t, h + .165, V ], [ x, h + .446, V ], .171);
          bead(rib, ...P(x, h + .459, V), .203, .24, .221);
          if (2 === style && !isDoor) {
            line(rib, [ x, h + .485, V ], [ x - .137 * t, h + .687, V ], .143);
            for (let j = 0; j < 3; j++) bead("head", ...P(x - t * (.51 + .28 * j), h + .343, V), .153, .224, .153);
          }
        }
      }
      for (let t of [ -1, 1 ]) {
        pillar(t * E, front, lintel + .628, .239);
        block("beam", t * E, lintel + .854, front, .966, .217, 1.884);
        block(wood, t * (E - .035), 1.288, front + .768, .132, 2.53, 1.275);
        hit(t * (E - .035), front + .768, .132, 1.275);
        for (let y of [ .341, 1.79, 2.23 ]) block("pine", t * (E - .111), y, front + .768, .051, .137, 1.274);
      }
      block("beam", 0, lintel + .268, front, 2 * E + 1.706, .746, .43);
      for (let dy of [ -.076, .634 ]) block(wood, 0, lintel + dy, front, 2 * E + 1.887, .151, .515);
      roof(front, 2 * E + 2.43, 2.8, lintel + .964, .753, !0);
      const key = "outside19plaque" + index;
      const lettering = [ "白衣庵", "五道廟", "真武廟", "土地廟", "二郎神廟", "哪吒李靖廟" ][index];
      const plateWidth = Math.max(1.9, .493 * lettering.length);
      if (!material[key]) {
        const canvas = document.createElement("canvas"), ctx = canvas.getContext("2d");
        canvas.width = Math.round(267 * plateWidth);
        canvas.height = 151;
        ctx.fillStyle = 1 === style ? "#46291f" : "#24251e";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = "#ac8247";
        ctx.lineWidth = 3;
        ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);
        ctx.fillStyle = "#e1c28a";
        ctx.font = "106px KaiTi,STKaiti,FangSong,serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        for (let i = 0; i < lettering.length; i++) ctx.fillText(lettering[i], .5 * canvas.width + 119 * (.5 * (lettering.length - 1) - i), 81);
        const texture = new T.CanvasTexture(canvas);
        texture.colorSpace = T.SRGBColorSpace;
        texture.anisotropy = Math.min(quality.anisotropy, 4);
        material[key] = new T.MeshStandardMaterial({
          map: texture,
          roughness: .93
        });
      }
      block("bar", 0, lintel + .27, front - .295, plateWidth + .082, .641, .216);
      const board = new T.PlaneGeometry(plateWidth, .568);
      board.rotateY(a + Math.PI);
      board.translate(...P(0, lintel + .27, front - .408));
      direct(board, key);
      const status25 = {
        Q: Q,
        P: P,
        block: block,
        slab: slab,
        hit: hit,
        line: line,
        roof: roof,
        fence: fence,
        R: R
      };
      if (2 === index) {
        zhen25(status25);
        divisions25(status25);
        continue;
      }
      const platform = .5 * (depth + half + gallery);
      slab("masonry", 0, .2, platform, hall + .73, .406, depth + half - gallery + .96);
      slab("step", 0, .443, platform, hall + .88, .096, depth + half - gallery + 1.055);
      sacred24(title, index + 20, ...Q(0, face), a + Math.PI, hall, 2 * half, height + .41, r / 3, .49, wall, wood, 1.14);
      for (let k = 0; k < 3; k++) slab("step", 0, .081 * (k + 1), gallery - 1.39 + .34 * k, 2.621, .162 * (k + 1), .35);
      const bay = r / 3;
      for (let i of [ -3, -1, 1, 3 ]) {
        const x = i * bay;
        pillar(x, gallery, height + .39, .29);
        line(wood, [ x, .467, face - .067 ], [ x, height, face - .067 ], .24);
      }
      for (let side of [ -1, 1 ]) {
        const U = 2 * side * bay;
        block("dark", U, 2.174, face - .08, 2 * bay - .199, 2.09, .103);
        for (let k = 1; k < 10; k++) block(wood, U + (k / 10 - .5) * (2 * bay - .249), 2.174, face - .149, .053, 2.125, .058);
        for (let k = 0; k < 8; k++) block(wood, U, 1.13 + .297 * k, face - .158, 2 * bay - .201, .057, .058);
        block(wall, U, .724, face - .023, 2 * bay - .083, .516, .211);
      }
      block(wood, 0, 3.247, face - .106, hall + .13, .164, .167);
      block("beam", 0, height - .017, gallery, hall + .64, .46, .317);
      block("bar", 0, height - .237, gallery - .041, hall + .77, .069, .298);
      block("pine", 0, height + .583, gallery, hall + .54, .174, .456);
      for (const i of [ -3, -1, 1, 3 ]) {
        block("beam", i * bay, height + .512, gallery + .31, .389, .273, 1.924);
        block("pine", i * bay, height + .318, gallery + .281, .325, .207, 1.564);
        for (const s of [ -1, 1 ]) line("beam", [ i * bay, height - .755, gallery ], [ i * bay + .547 * s, height - .191, gallery ], .142, !0);
      }
      const rise = 1 === style ? 1.337 : 1.79, D = 2 * half + 3.17;
      for (let k = 0; k < 6; k++) {
        const q = (k + .5) / 6;
        block(wall, 0, height + q * (rise + .57), depth - .552, hall, .412, D * (1 - q) * .829);
      }
      roof(depth - .552, hall + 1.363, D, height + .733, rise, !1);
      if (1 !== style && 2 !== index) for (let f of [ -1, 1 ]) {
        const x = f * (R - 1.47), z = front + 2.737;
        slab("step", x, .182, z, .892, .365, .891);
        slab("stone", x, .49, z, .61, .279, .61);
        line("stone", [ x, .592, z ], [ x, 1.571, z ], .289);
        slab("step", x, 1.59, z, .693, .192, .693);
        block("dark", x, 1.889, z, .467, .409, .467);
        for (let i of [ -1, 1 ]) for (let j of [ -1, 1 ]) block("stone", x + .218 * i, 1.893, z + .218 * j, .078, .482, .078);
        slab("step", x, 2.165, z, .864, .156, .864);
        slab("stone", x, 2.276, z, .59, .087, .591);
        bead("stone", ...P(x, 2.432, z), .228, .256, .228);
        hit(x, z, .93, .93);
      }
      if (0 === index) {
        annex25("白衣庵 · 田氏像", ...Q(5.24, 35.28), 0, 5.48, 3.63, [ [ "nun", 0, 1.14 ] ]);
        annex25("白衣庵 · 土地龙神", ...Q(-5.24, 35.28), Math.PI, 5.48, 3.63, [ [ "earth", -.716, 1.063, .088 ], [ "water", .716, 1.073, -.088 ] ]);
      }
      if (2 !== index && 0 !== index && 1 !== style) {
        const pos = Q(index % 2 ? R - 1.53 : 1.53 - R, gallery - 2.06);
        tree(...pos, 6.52 + 1.87 * rand(), "temple");
        oriented14.push([ ...pos, C, S, .456, .456 ]);
        forest20.at(-1).orient = oriented14.at(-1);
      }
    }
    seed = original;
  }();
  altars25();
  finish();
  // Keep details grouped by site for frustum culling and leave the original
  // meshes, ambient light attributes and all collision data intact.
  for (const [index,g] of gates18.entries()) {
    gateJoinery43(g,index);
    finish();
  }
  for (const site of outerFrames43) {
    fitOuterDoor43(site);
    finish();
  }
  schoolDesk43();
  finish();
  for (const temple of [true,false]) {
    shrineRepairs43(temple);
    finish();
  }
}

function fitOuterDoor43({origin:[x,z],a,E,lintel,wood,index}) {
  const {box:B,put:P,beam:L}=frame23(x,0,z,a);
  const rng=random32(96522+index*22);
  for(const s of [-1,1]) {
    // The original leaves turn inward. Split their visible inner faces
    // into old boards with a recessed seam and a single locking staple.
    for(let j=0;j<6;j++) {
      const v=.23675+.2125*j;
      B(wood,s*(E-.102),1.294,v,.016,2.49,.207,.64+.37*rng());
      for(const h of [.341,1.79,2.23])
        P("bead","iron23",s*(E-.143),h,v,.036,.041,.041,.85);
    }
    B("iron23",s*(E-.114),1.123,1.215,.028,.257,.137,.81);
    L("iron23",s*(E-.122),1.15,1.215,s*(E-.186),1.15,1.215,.044,false);
    P("hoop","iron23",s*(E-.174),1.084,1.215,.147,.242,.152,.87,0,0,Math.PI/2);
    // Rest the overhanging lintel on short projecting knee braces.
    L(wood,s*E,lintel-.59,0,s*(E-.565),lintel-.13,0,.103);
    B("post23",s*E,lintel-.073,-.277,.188,.101,.096,.89);
    P("bead","walnut",s*E,lintel-.073,-.333,.061,.067,.026,.72);
    B("stone23",s*E,.074,-.199,.52,.103,.313,.72+.2*rng());
    for(let j=0;j<9;j++) {
      const u=(E+.45+1.39*rng())*s,v=-.29-.211*rng();
      P("pebble","step",u,.006,v,.047+.064*rng(),.028,.075,.57+.25*rng(),0,4*rng());
    }
  }
}

// Everyday objects are an interpretation of the recorded school use.
// Do not add an invented inscription, student name or date to the books.
function schoolDesk43() {
  const {box:B,put:P,beam:L}=frame23(50,0,-526.78);
  const y=1.0135;
  // Thread-bound open book. Lift the gutter slightly and curl the outer edges.
  for(const s of [-1,1]) {
    B("iron23",s*.121-.167,y+.003,.016,.245,.006,.322,.81);
    B("paper",s*.12-.167,y+.014,.016,.237,.017,.309,.73);
    patch23("paper",18,8,(u,v)=>{
      const t=s>0?u:1-u, x=50-.167+s*(.001+.237*t);
      const lift=.011*Math.sin(Math.PI*t)+.004*t*t*Math.sin(1+v*4);
      return [x,y+.027+lift,-526.918+.308*v,u,v,.86+.099*t];
    });
  }
  for (let j=0;j<4;j++)
    L("string23",-.185,y+.03,-.097+.075*j,-.15,y+.03,-.097+.075*j,.003,false);
  B("ash23",.34,y+.011,.012,.066,.026,.152,.87);
  for (let j=0;j<2;j++) {
    const z=-.03+.064*j;
    L("raw23",.213,y+.012,z,.49,y+.057,z+.021,.012,false,1.14);
    L("iron23",.47,y+.054,z+.019,.49,y+.057,z+.021,.015,false);
    P("bead","walnut",.508,y+.06,z+.021,.048,.014,.013,.71,0,0,.165);
  }
  P("bar","iron23",.615,y+.019,-.053,.151,.038,.151,.76);
  P("bar","blackpot",.615,y+.039,-.053,.096,.004,.096,.69);
  for(const sign of [-1,1]) for(const i of [0,1]) {
    const x=1.172*sign+.163,z=1.045+1.068*i;
    for(let k=0;k<4;k++) {
      const v=z-.099+.064*k;
      L("string23",x+.083,.874,v,x+.116,.874,v,.004,false,.95);
      L("string23",x+.116,.874,v,x+.116,.826,v,.004,false,.95);
    }
    // A worn foot rail and visible end pegs below each pupil's bench.
    L("raw23",x-.604,.18,z+.557,x+.306,.18,z+.557,.036,true,.72);
    for (const s of [-1,1])
      P("bead","walnut",x-.163+s*.445,.382,z+.6,.029,.031,.025,.79);
  }
}
