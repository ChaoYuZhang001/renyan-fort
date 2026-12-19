const loft34 = {
  buildings: [],
  level: null,
  route: null,
  last: null,
  building: null,
  parts: [],
  label: "",
  clock: 0,
  visit: null
};

function active34(key, fn) {
  finish();
  const born = G.children.length, old = seed;
  fn();
  finish();
  for (const ob of G.children.slice(born)) ob.userData.part34 = key;
  seed = old;
}

function carveBoard34(m, x, z, y, w, h, d, holes = [], t = .95) {
  let parts = [ [ x - .5 * w, x + .5 * w, z - .5 * d, z + .5 * d ] ];
  for (const [l, r, f, b] of holes) {
    let out = [];
    for (const [A, B, C, D] of parts) {
      const a = Math.max(l, A), u = Math.min(r, B), c = Math.max(C, f), v = Math.min(b, D);
      a >= u || c >= v ? out.push([ A, B, C, D ]) : out.push([ A, a, C, D ], [ u, B, C, D ], [ a, u, C, c ], [ a, u, v, D ]);
    }
    parts = out;
  }
  for (const [l, r, f, b] of parts) r > l + .003 && b > f + .003 && panelBox(m, (l + r) / 2, y, (f + b) / 2, r - l, h, b - f, 0, "boards" === m ? 1.34 : 2.61, t);
}

function deck34(q, t, W, D, th, wood = !0) {
  const y = q.y, holes = q.holes.map(([a, b, c, d]) => [ a + t.x, b + t.x, c + t.z, d + t.z ]);
  carveBoard34(wood ? "beam" : "old", t.x, t.z, y - .5 * th - .052, W, th, D, holes, .804);
  if (!wood) {
    carveBoard34("stone", t.x, t.z, y - .029, W, .058, D, holes, .877);
    return;
  }
  const n = Math.ceil(D / .207);
  for (let j = 0; j < n; j++) {
    const v = t.z + D * ((j + .5) / n - .5);
    const color = .799 + .165 * Math.cos(76.21 * j) ** 2;
    carveBoard34("boards", t.x, v, y - .028, W, .054, D / n - .004, holes, color);
    for (const side of [ -1, 1 ]) {
      let X = t.x + side * (.5 * W - .202);
      holes.some(([a, b, c, d]) => X > a && X < b && v > c && v < d) || bead("shade", X, y - .001, v, .015, .004, .015);
    }
  }
  for (let i = -3; i <= 3; i++) carveBoard34("beam", t.x + i * W * .141, t.z, y - th - .132, .107, .16, D - .086, holes, .9);
  for (const [x, r, u, v] of holes) {
    for (const [k, L] of [ [ x, -1 ], [ r, 1 ] ]) cube("beam", k + .035 * L, y - .152, (u + v) / 2, .067, .39, v - u + .14);
    for (const [k, L] of [ [ u, -1 ], [ v, 1 ] ]) cube("beam", (x + r) / 2, y - .178, k + .031 * L, r - x, .292, .063);
  }
}

function baluster34(t, q, x1, z1, x2, z2, ht = .815) {
  const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, z2 - z1) / .47));
  const P = (v, h) => [ t.x + x1 + (x2 - x1) * v, q.y + h, t.z + z1 + (z2 - z1) * v ];
  for (let j = 0; j <= n; j++) {
    const d = 0 === j || j === n ? .068 : .046;
    beam("beam", P(j / n, .005), P(j / n, ht + .056), d, !0);
    if (0 === j || j === n) {
      bead("boards", ...P(j / n, ht + .072), .081, .073, .081);
      bead("iron", ...P(j / n, ht + .111), .025, .018, .025);
    }
  }
  for (let h of [ .115, .565, ht ]) beam(h === ht ? "boards" : "beam", P(0, h), P(1, h), h === ht ? .073 : .042, !0);
  q.rect.push([ Math.min(x1, x2) - .046, Math.max(x1, x2) + .046, Math.min(z1, z2) - .046, Math.max(z1, z2) + .046 ]);
}

function flight34(t, f) {
  const X = t.x + f.x, A = f.a + t.z, run = f.b + t.z - A, n = f.n, w = f.w, rise = (f.y - f.f) / n, depth = Math.abs(run / n), dir = Math.sign(run);
  const pt = (k, u, h) => [ X + u, f.f + (f.y - f.f) * k + h, A + run * k ];
  for (let i = 0; i < n; i++) {
    const y = f.f + rise * (i + 1), z = A + run * (i + .5) / n;
    if (f.stone) {
      panelBox("step", X, .5 * y - .009, z, w + .036 * (n - 1 - i), y + .012, depth + .002);
      panelBox("stone", X, y - .027, z - .008 * dir, w + .017 + .036 * (n - 1 - i), .056, depth + .014);
    } else {
      panelBox("boards", X, y - .034, z - .019 * dir, w + .028, .066, depth + .04, 0, 1.14, .873 + .18 * Math.sin(3.85 * i) ** 2);
      cube("pine", X, y - .024, z - dir * (.5 * depth + .039), w - .018, .029, .018);
      cube("beam", X, y - .15, z + .023 * dir, w - .071, .072, .081);
      for (const j of [ -1, 1 ]) bead("iron", X + j * (w / 2 - .065), y - .001, z, .015, .003, .015);
    }
  }
  for (const sig of [ -1, 1 ]) {
    let u = sig * (.5 * w - .018);
    if (f.stone) {
      u = sig * (.5 * w + .112);
      beam("step", pt(0, u, .122), pt(1, u, .122), .241, !0);
    } else {
      beam("beam", pt(0, u, .056), pt(1, u, .056), .107, !0);
      beam("boards", pt(0, u, .85), pt(1, u, .85), .066);
      beam("beam", pt(0, u, .476), pt(1, u, .476), .043, !0);
      for (let i = 0; i <= 4; i++) {
        let v = .25 * i;
        beam("beam", pt(v, u, .04), pt(v, u, .866), i % 4 ? .047 : .061, !0);
        i && 4 !== i || bead("pine", ...pt(v, u, .884), .078, .086, .078);
        bead("iron", ...pt(v, u + .031 * sig, .767), .019);
      }
    }
  }
}

function lattice34(t, q, cap, finish, wood) {
  const y = q.y, dx = q.wt, dz = q.dt, ht = cap - y;
  for (let j = 0; j < 4; j++) {
    const a = j * Math.PI * .5, c = Math.cos(a), s = Math.sin(a), r = j % 2 ? dx : dz, l = j % 2 ? dz : dx;
    const B = (m, u, h, v, w, b, d, tone = 1) => cube(m, t.x + u * c + (r + v) * s, y + h, t.z + (r + v) * c - u * s, w, b, d, a, 0, tone);
    const left = j === q.door, m = .572;
    const sides = left ? [ [ -l, -m ], [ m, l ] ] : [ [ -l, l ] ];
    if (left) {
      B(wood, 0, .041, .036, 2 * m, .088, .186);
      const H = Math.min(ht - .125, 2.06);
      for (let k of [ -1, 1 ]) {
        B(wood, k * (m + .037), .5 * H, .035, .119, H, .209);
        t.x, t.z;
      }
      B("beam", 0, H, .028, 2 * m + .246, .132, .183);
      if (ht > H + .13) {
        B("shade", 0, H + .5 * (ht - H), -.024, 2 * m, ht - H, .037);
        for (let k = -4; k <= 4; k++) B("pine", m * k * .201, H + .5 * (ht - H), .039, .035, ht - H, .045);
      }
    }
    for (const [lo, hi] of sides) {
      const span = hi - lo, N = left ? 2 : 5;
      const sill = .561;
      const top = ht - .147, hh = top - sill;
      B("beam", .5 * (lo + hi), .5 * sill, -.012, span, sill, .099);
      B(wood, .5 * (lo + hi), sill, .036, span + .052, .099, .161);
      for (let i = 0; i < N; i++) {
        const width = span / N, u = lo + (i + .5) * width;
        for (let k of [ -1, 1 ]) {
          B(wood, u, .51 * sill, .059 * k, width - .058, sill - .117, .043, .95);
          B("boards", u, .51 * sill, .088 * k, width - .141, sill - .201, .021, .78);
        }
        B(wood, u - .5 * width, top / 2, 0, .093, top, .121);
        if (!left && 2 === i && q.k > 2) for (let k of [ -1, 1 ]) {
          B("boards", u + k * (.5 * width - .063), sill + .5 * hh, 0, .072, hh, .191);
          B("iron", u + k * (.5 * width - .063), sill + .137, -.094, .033, .137, .026);
        } else {
          const n = 4;
          for (let k = 1; k < n; k++) B(k % 3 ? "pine" : wood, u + width * (k / n - .5), sill + .5 * hh, .014, k % 3 ? .023 : .037, hh, .049, .888);
          for (let ratio of [ .13, .193, .732, .86, .917 ]) B(wood, u, sill + ratio * hh, .014, width, .029, .053);
          for (let k of [ -1, 1 ]) for (let t0 of [ .1615, .8885 ]) B("pine", u + k * width * .289, sill + hh * t0, .014, .026, .062 * hh, .055);
        }
      }
      B(wood, hi, .5 * top, .026, .092, top, .103);
    }
    for (let u of [ -l, l ]) {
      B(wood, u, .5 * ht, 0, .128, ht, .146);
      B("beam", u, .096, 0, .151, .172, .159);
    }
    B("beam", 0, topSafe(ht), .001, 2 * l + .123, .164, .172);
    B(wood, 0, ht + .5 * (finish - cap), -.013, 2 * l, Math.max(.023, finish - cap), .095, .82);
    B("bar", 0, ht - .211, -.062, 2 * l, .025, .04, .863);
    function topSafe(n) {
      return n - .078;
    }
  }
}

function stool34(t, q, x, z, w, d, h, dr = !1) {
  const L = q.y, box = (m, u, v, l, b, c, f, n = 1) => cube(m, t.x + x + u, L + v, t.z + z + l, b, c, f, 0, 0, n);
  for (let g of [ -1, 1 ]) {
    box("boards", 0, h, g * d * .246, w, .052, .489 * d, .935);
    box("beam", 0, h - .088, g * (.5 * d - .051), w - .066, .116, .045);
    for (let j of [ -1, 1 ]) {
      box("beam", j * (.5 * w - .062), .5 * (h - .032), g * (.5 * d - .054), .059, h - .032, .059);
      box("pine", j * (.5 * w - .062), .053, g * (.5 * d - .054), .066, .048, .066);
    }
    box("boards", g * (.5 * w - .064), .156, 0, .041, .05, d - .077);
    if (dr) {
      box("boards", g * w * .205, h - .094, 0, .386 * w, .121, d - .081);
      box("bronze", g * w * .205, h - .093, .5 * -d + .008, .042, .033, .027);
    }
  }
  if (dr) {
    box("pale", .208, h + .048, 0, .312, .039, .192, .747);
    box("cloth", .208, h + .071, .004, .29, .012, .193, .56);
    box("shade", .088, h + .081, 0, .014, .008, .194);
    for (let r of [ -1, 1 ]) box("pine", .028 * r - .21, h + .032, .039, .011, .011, .26);
    const tx = t.x + x - .39, tz = t.z + z - .027;
    for (const [r, b, v, m] of [ [ .056, .033, .054, "step" ], [ .066, .054, .094, "old" ], [ .071, .013, .127, "stone" ], [ .057, .005, .129, "shade" ] ]) beam(m, [ tx, L + h + v - .5 * b, tz ], [ tx, L + h + v + .5 * b, tz ], 2 * r);
  }
  q.rect.push([ x - w / 2, x + w / 2, z - d / 2, z + d / 2 ]);
}

function dressing34(t, q) {
  q.y;
  if (2 === q.k) {
    stool34(t, q, -.518, -1.339, 1.266, .465, .714, !0);
    stool34(t, q, -.686, -.794, .549, .264, .406);
  }
  3 === q.k && stool34(t, q, 0, 1.398, .931, .263, .401);
  if (4 === q.k) {
    q.pins.push([ 0, 0, .558 ]);
    for (const x of [ -.33, .33 ]) {
      for (let k of [ 0, 1 ]) beam("shade", [ x + .028 * k, 12.625, -.979 ], [ x + .016 * k, 11.438, -.822 ], .016);
      cube("beam", x, 12.755, -.979, .092, .166, 3.418);
    }
    beam("boards", [ -.548, 11.413, -.822 ], [ .55, 11.413, -.822 ], .092);
    for (let x of [ -.338, .338 ]) for (let k = -1; k < 2; k++) beam("burlap", [ x + .018 * k, 11.414, -.822 ], [ x + .018 * k + .012, 11.414, -.822 ], .109);
    q.rect.push([ -.534, .535, -.89, -.762 ]);
  }
}

function crossBase14() {
  const previous = seed;
  seed = 493214;
  const PI = Math.PI;
  material.vaultStone14 = new T.MeshStandardMaterial({
    map: tx.granite,
    color: 12761254,
    normalMap: tx.graniteN,
    normalScale: new T.Vector2(.36, .36),
    roughness: .92,
    side: T.DoubleSide
  });
  for (let k = 0; k < 4; k++) {
    const angle = k * PI / 2, sn = Math.sin(angle), cs = Math.cos(angle), side = !!(k % 2);
    let R = 1.53, h = 1.674, tail = cityHalf28, w = side ? 2.2 : tail, depth = tail - 2.2;
    const xyz = (x, y, z) => [ cs * x + sn * z, y, cs * z - sn * x ];
    const block = (m, x, y, z, a, b, d, t = 1, q = 1.64) => panelBox(m, ...xyz(x, y, z), a, b, d, angle, q, t);
    function carve(path, from, to, mat, tiling, gain) {
      const g = new T.ExtrudeGeometry(path, {
        depth: to - from,
        curveSegments: 28,
        bevelEnabled: !1
      });
      const uv = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal, clr = [];
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i), v = p.getY(i), z = p.getZ(i) + from;
        let X = Math.abs(n.getZ(i)) > .9 ? u : Math.abs(n.getX(i)) > .93 ? z : Math.atan2(v - h, u) * R;
        let Y = Math.abs(n.getZ(i)) > .9 || Math.abs(n.getX(i)) > .93 ? v : z;
        uv.setXY(i, X / tiling, Y / tiling);
        let m = gain * (.82 + .18 * Math.min(1, .93 * (v + .32)));
        clr.push(m, m, m);
      }
      g.setAttribute("color", new T.Float32BufferAttribute(clr, 3));
      g.translate(0, 0, from);
      g.rotateY(angle);
      batchGeom(g, mat);
    }
    const m = new T.Shape;
    m.moveTo(-w, 0);
    m.lineTo(-R, 0);
    m.lineTo(-R, h);
    m.absarc(0, h, R, PI, 0, !0);
    const edge34 = 2 === k ? 2.77 : w;
    m.lineTo(R, 0);
    m.lineTo(edge34, 0);
    m.lineTo(edge34, 3.89);
    m.lineTo(-w, 3.89);
    m.closePath();
    carve(m, 2.2, tail, "plinth", 4.22, 1.04);
    const sector = (a, b, r, R1) => new T.Shape([ [ a, r ], [ a, R1 ], [ b, R1 ], [ b, r ] ].map(([v, t]) => new T.Vector2(t * Math.cos(v), h + t * Math.sin(v))));
    for (const outside of [ !1, !0 ]) {
      const z = outside ? tail : 2.2, f = outside ? 1 : -1;
      const segments = side ? 29 : 33;
      for (let j = 0; j < segments; j++) {
        let a = PI * j / segments + .0024, b = PI * (j + 1) / segments - .0024;
        let edge = z + f * (.071 + .018 * rand());
        carve(sector(a, b, R - .013, R + (outside ? .244 : .174)), Math.min(edge, z) - .003, Math.max(edge, z) + .003, "vaultStone14", 1.37, .82 + .25 * rand());
        outside && carve(sector(a, b, R + .254, R + .327), z - .001, z + .041, "step", 1.5, .92 + .19 * rand());
      }
      for (const q of [ -1, 1 ]) {
        const thick = outside ? .246 : .175, nn = 8;
        for (let j = 0; j < nn; j++) block(j < 2 ? "step" : "vaultStone14", (R + .5 * thick - .009) * q, h * (j + .5) / nn, z + .038 * f, thick + .011, h / nn - .009, .085, .8 + .31 * rand());
        block("stone", q * (R + .139), h - .061, z + .056 * f, outside ? .365 : .288, .128, .147, .97);
        block("step", q * (R + .14), .129, z + .06 * f, .343, .258, .169, .94);
      }
    }
    const nz = Math.max(4, Math.round(depth / .34));
    for (let j = 0; j < nz; j++) {
      const offs = j % 2 * .5, N = 23;
      for (let i = 0; i < N + 2 * offs; i++) carve(sector(PI * Math.max(0, i - offs) / N + .0018, PI * Math.min(N, i + 1 - offs) / N - .0018, R - .029, R + .018), 2.2 + depth * j / nz + .005, 2.2 + depth * (j + 1) / nz - .005, "old", 2.4, .77 + .34 * rand());
    }
    for (const q of [ -1, 1 ]) {
      block("step", q * (R - .035), .135, 2.2 + depth / 2, .091, .27, depth, .83);
      block("stone", q * (R - .041), .29, 2.2 + depth / 2, .093, .061, depth, .9);
      block("stone", q * (R - .023), h - .073, 2.2 + depth / 2, .097, .133, depth, .92);
      block("step", q * (R - .02), h - .185, 2.2 + depth / 2, .06, .058, depth, .9);
      if (side) solid(sn * (2.2 + depth / 2), q * (2.2 + R) * .5, depth, 2.2 - R); else {
        solid(q * (w + R) * .5, cs * (2.2 + depth / 2), w - R, depth);
        const len = w - R - .37;
        for (let j = 0; j < 8; j++) {
          const p = q * (R + .37 + len * (j + .5) / 8), color = .82 + .22 * rand();
          (2 !== k || p < 2.775) && block("step", p, .158, tail + .037, len / 8 - .009, .315, .1, color);
        }
      }
    }
    block("step", 0, 3.85, tail + .041, 2 * tail, .076, .129, .95);
    block("stone", 0, 3.786, tail + .016, 2 * tail, .044, .065, .86);
    block("stone", 0, 3.626, tail + .056, 1.598, .406, .097, .86);
    block("step", 0, 3.626, tail + .112, 1.465, .366, .073, 1.05);
    block("stone", 0, 3.626, tail + .151, 1.361, .318, .031, .9);
  }
  !function() {
    const pi = Math.PI, eighth = pi / 4, tan = Math.tan(pi / 8), c = Math.cos, s = Math.sin;
    material.vault14 = new T.MeshStandardMaterial({
      map: tx.granite,
      side: T.DoubleSide,
      roughness: .91
    });
    let v = [], uv = [], rgb = [];
    const color = (hex, gain = 1) => new T.Color(hex).multiplyScalar(gain);
    const soot = color(5459526), lime = color(11248271), clay = color(10968130), teal = color(4747879), amber = color(14002795), ink = color(4405299), jade = color(9020042);
    function flush() {
      if (!v.length) return;
      const g = new T.BufferGeometry;
      g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(rgb, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.computeVertexNormals();
      batchGeom(g, "vault14");
      v = [];
      uv = [];
      rgb = [];
    }
    function tri(a, b, d, col) {
      for (const [x, y, z] of [ a, b, d ]) {
        v.push(x, 3.321 + .383 * (y - 4.95), z);
        uv.push(.53 * x + .34 * y, .53 * z + .43 * y);
        rgb.push(col.r, col.g, col.b);
      }
      v.length > 4e4 && flush();
    }
    function quad(a, b, d, e, col) {
      tri(a, b, d, col);
      tri(a, d, e, col);
    }
    function edge(i, r, y, t) {
      const a = eighth * i, l = (2 * t - 1) * r * tan;
      return [ s(a) * r + c(a) * l, y, c(a) * r - s(a) * l ];
    }
    function facet(i, a, b, Y, Z, l, h, col) {
      quad(edge(i, a, Y, l), edge(i, a, Y, h), edge(i, b, Z, h), edge(i, b, Z, l), col);
    }
    function band(a, b, Y, Z, col) {
      for (let i = 0; i < 8; i++) facet(i, a, b, Y, Z, 0, 1, col);
    }
    for (let i = 0; i < 8; i++) {
      const outside = t => {
        let [x, y, z] = edge(i, 1, 4.95, t), k = 2.2 / Math.max(Math.abs(x), Math.abs(z));
        return [ x * k, y, z * k ];
      };
      const n = i % 2 ? 8 : 6;
      for (let j = 0; j < n; j++) {
        const l = j / n, h = (j + 1) / n;
        quad(outside(l), outside(h), edge(i, 1.96, 4.95, h), edge(i, 1.96, 4.95, l), color(11446683, .8 + .15 * Math.cos(3.3 * i + 13.7 * j)));
      }
    }
    band(1.96, 1.93, 4.95, 4.968, lime);
    const radii = [ 1.93, 1.887, 1.81, 1.728, 1.629, 1.523, 1.415, 1.305, 1.19, 1.072, .948, .823, .7 ];
    for (let j = 0; j < radii.length - 1; j++) {
      const a = radii[j], b = radii[j + 1], y = 4.968 + .092 * j, z = y + .092;
      const n = Math.max(2, Math.round(2 * a * tan / .27)), accent = 1 === j || 11 === j;
      band(a + .005, a + .005, y - .003, z + .004, soot);
      band(a + .005, b + .005, z + .004, z + .004, soot);
      for (let i = 0; i < 8; i++) for (let k = 0; k < n + j % 2; k++) {
        const l = Math.max(0, (k - j % 2 * .5) / n) + .003 / a, h = Math.min(1, (k + 1 - j % 2 * .5) / n) - .003 / a;
        const gain = .98 + .13 * c(11.3 * k + 1.3 * j + 4.2 * i) + .06 * s(3 * j + 5 * i + k) - j % 3 * .052;
        const main = color(accent ? 6586484 : 10723481, gain);
        facet(i, a, a, y + .003, z - .008, l, h, main);
        facet(i, a, b + .009, z - .008, z - .008, l, h, main.clone().multiplyScalar(.96));
        facet(i, b + .009, b, z - .008, z, l, h, color(accent ? 12952431 : 12827565, gain));
      }
    }
    function spin(x, z, steps, t0, profile) {
      const pt = (i, r, y) => [ x + r * s(t0 + i * pi * 2 / steps), y, z + r * c(t0 + i * pi * 2 / steps) ];
      for (let j = 1; j < profile.length; j++) {
        let [a, y] = profile[j - 1], [b, h, col] = profile[j];
        for (let i = 0; i < steps; i++) {
          const f = pt(i, a, y), g = pt(i + 1, a, y), q = pt(i + 1, b, h), r = pt(i, b, h);
          0 === b ? tri(f, g, q, col) : 0 === a ? tri(f, q, r, col) : quad(f, g, q, r, col);
        }
      }
    }
    function petal(x, z, a, r0, r1, r2, y0, y1, y2, w, main, lighter) {
      const point = (r, y, t) => [ x + s(a) * r + c(a) * t, y, z + c(a) * r - s(a) * t ];
      const p = point(r0, y0, 0), q = point(r2, y2, 0), m = point(r1, y1, 0);
      for (let side of [ -1, 1 ]) {
        const d = point(.86 * r1, .5 * (y0 + y1), w * side), e = point(1.08 * r1, .5 * (y1 + y2), .92 * w * side);
        tri(p, d, m, main);
        tri(d, e, m, side > 0 ? main : lighter);
        tri(m, e, q, lighter);
      }
    }
    for (let i = 0; i < 8; i++) {
      const a = (i + .5) * eighth, x = 2.118 * s(a), z = 2.118 * c(a);
      spin(x, z, 8, a + pi / 8, [ [ .184, 4.968 ], [ .184, 4.911, lime ], [ .155, 4.884, amber ], [ .14, 4.869, ink ], [ .14, 4.822, teal ], [ .113, 4.809, jade ], [ .098, 4.79, amber ], [ .09, 4.64, clay ], [ .103, 4.633, ink ], [ .109, 4.61, amber ], [ .125, 4.586, teal ], [ .11, 4.557, jade ], [ .107, 4.521, clay ], [ .074, 4.466, clay ], [ .046, 4.395, amber ], [ .017, 4.344, teal ], [ 0, 4.32, amber ] ]);
      for (let k = 0; k < 8; k++) {
        const b = a + k * eighth;
        petal(x, z, b, .084, .16, .122, 4.61, 4.56, 4.477, .05, teal, jade);
        petal(x, z, b + pi / 8, .089, .125, .055, 4.54, 4.483, 4.384, .042, clay, amber);
      }
    }
    const y = 4.968 + .092 * (radii.length - 1);
    band(.7, .695, y, y + .023, ink);
    band(.695, .666, y + .023, y + .023, amber);
    band(.666, .645, y + .023, y + .048, clay);
    band(.645, .614, y + .048, y + .048, teal);
    band(.614, .6, y + .048, y + .061, amber);
    !function(apothem, height) {
      const c = document.createElement("canvas"), N = c.width = c.height = 768, g = c.getContext("2d");
      g.translate(N / 2, N / 2);
      const lime = "#94aa82", red = "#a65140", gold = "#cc9952";
      const ink = (color, w) => {
        g.strokeStyle = color;
        g.lineWidth = w;
        g.stroke();
      };
      const fill = color => {
        g.fillStyle = color;
        g.fill();
      };
      const circle = (x, y, r, C) => {
        g.beginPath();
        g.arc(x, y, r, 0, 2 * Math.PI);
        fill(C);
      };
      const diamond = (r, C, w) => {
        g.beginPath();
        g.moveTo(0, -r);
        g.lineTo(r, 0);
        g.lineTo(0, r);
        g.lineTo(-r, 0);
        g.closePath();
        w ? ink(C, w) : fill(C);
      };
      const even = (n, f) => {
        for (let i = 0; i < n; i++) {
          g.save();
          g.rotate(2 * Math.PI * i / n);
          f(i);
          g.restore();
        }
      };
      function swirl() {
        g.beginPath();
        g.moveTo(-77, -109);
        g.bezierCurveTo(-44, -87, -72, -54, -42, -55);
        g.bezierCurveTo(-29, -57, -31, -77, -44, -70);
        g.bezierCurveTo(-52, -65, -42, -60, -40, -62);
        ink(gold, 2.8);
        g.beginPath();
        g.moveTo(-77, -109);
        g.bezierCurveTo(-66, -85, -38, -114, -21, -82);
        g.quadraticCurveTo(-48, -83, -56, -96);
        ink(lime, 3);
      }
      function blossom() {
        circle(0, 0, 108, "#363433");
        even(8, () => {
          g.beginPath();
          g.moveTo(0, -32);
          g.bezierCurveTo(-49, -62, -50, -81, -24, -92);
          g.quadraticCurveTo(-8, -93, 0, -112);
          g.quadraticCurveTo(8, -93, 24, -92);
          g.bezierCurveTo(50, -81, 49, -62, 0, -32);
          fill("#277364");
          ink(lime, 5);
          g.beginPath();
          g.moveTo(0, -10);
          g.bezierCurveTo(-17, -27, -47, -54, -13, -64);
          g.quadraticCurveTo(-8, -64, 0, -83);
          g.quadraticCurveTo(8, -64, 13, -64);
          g.bezierCurveTo(47, -54, 17, -27, 0, -10);
          fill(red);
          ink("#e6d3a8", 5);
        });
        g.save();
        g.rotate(Math.PI / 8);
        even(8, () => {
          circle(0, -31, 16, "#e6d3a8");
          circle(0, -31, 9, "#de7357");
        });
        g.restore();
        circle(0, 0, 28, gold);
        circle(0, 0, 22, red);
        circle(0, 0, 14, "#de7357");
      }
      function center() {
        circle(0, 0, 109, "#503835");
        circle(0, 0, 103, "#de7357");
        circle(0, 0, 99, "#764438");
        even(8, i => {
          g.beginPath();
          g.arc(0, -76, 27, 0, 2 * Math.PI);
          fill(gold);
          ink("#e6d3a8", 2.5);
          for (let j = 0; j < 3; j++) {
            g.fillStyle = "#352b29";
            const y = 10 * j - 88;
            if (i >> j & 1) g.fillRect(-17, y, 34, 5); else {
              g.fillRect(-17, y, 13, 5);
              g.fillRect(4, y, 13, 5);
            }
          }
        });
        circle(0, 0, 62, gold);
        circle(0, 0, 57, "#352b29");
        g.beginPath();
        g.arc(0, 0, 57, 0, Math.PI);
        g.arc(-28.5, 0, 28.5, Math.PI, 0);
        g.arc(28.5, 0, 28.5, Math.PI, 0, !0);
        fill("#e6d3a8");
        circle(28.5, 0, 7, "#e6d3a8");
        circle(-28.5, 0, 7, "#352b29");
      }
      g.fillStyle = red;
      g.fillRect(-384, -384, 768, 768);
      for (const x of [ -2, -1, 0, 1, 2 ]) for (const z of [ -2, -1, 0, 1, 2 ]) if (!((x + z) % 2 || Math.abs(x) + Math.abs(z) > 2)) {
        g.save();
        g.translate(187 * x, 187 * z);
        g.scale(.716, .716);
        diamond(241, "#352b29");
        diamond(236, "#1c584f");
        diamond(226, gold, 3);
        diamond(219, "#277364");
        diamond(209, lime, 2);
        even(4, () => {
          swirl();
          g.scale(-1, 1);
          swirl();
        });
        if (x || z) if (x * z) blossom(); else {
          even(8, () => {
            g.beginPath();
            g.moveTo(0, -24);
            g.bezierCurveTo(-65, -123, 35, -68, 0, -156);
            g.bezierCurveTo(50, -90, 0, -74, 0, -24);
            fill(lime);
            ink("#e6d3a8", 2);
          });
          circle(0, 0, 30, red);
          circle(0, 0, 18, gold);
        } else center();
        g.restore();
      }
      const pixels = g.getImageData(0, 0, N, N), rgba = pixels.data;
      for (let i = 0; i < rgba.length; i += 4) {
        let x = i / 4 % N - N / 2, z = Math.floor(i / 4 / N) - N / 2;
        let a = .96 - .18 * (x * x + z * z) / 145e3 + .036 * Math.sin(.63 * z) + .021 * Math.sin(.063 * x + .09 * z) + .2 * (rand() - .5);
        for (let j = 0; j < 3; j++) rgba[i + j] *= a;
      }
      g.putImageData(pixels, 0, 0);
      const texture = new T.CanvasTexture(c);
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = Math.min(quality.anisotropy, 4);
      material.painting14 = new T.MeshStandardMaterial({
        map: texture,
        side: T.DoubleSide,
        roughness: .86
      });
      const v = [], uv = [];
      const p = a => [ .607 * Math.sin(a) / Math.cos(Math.PI / 8), .607 * Math.cos(a) / Math.cos(Math.PI / 8) ];
      for (let i = 0; i < 8; i++) for (const [x, z] of [ [ 0, 0 ], p((i + .5) * Math.PI / 4), p((i + 1.5) * Math.PI / 4) ]) {
        v.push(x, height, z);
        uv.push(.5 + .499 * x / .607, .5 + .499 * z / .607);
      }
      const geo = new T.BufferGeometry;
      geo.setAttribute("position", new T.Float32BufferAttribute(v, 3));
      geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      geo.computeVertexNormals();
      batchGeom(geo, "painting14");
    }(0, 3.321 + .383 * (y + .06 - 4.95));
    flush();
  }();
  for (let i = -10; i <= 10; i++) for (let j = -7; j <= 7; j++) {
    let x = .597 * i, z = .59 * j;
    if ((Math.abs(x) > 1.83 || Math.abs(z) > 4.2) && (Math.abs(z) > 1.49 || Math.abs(x) > 6.03)) continue;
    let damp = .75 + .14 * rand();
    Math.max(Math.abs(x) / 5.97, Math.abs(z) / 3.8) > .92 && (damp *= 1.18);
    panelBox("vaultStone14", x, .008 * rand() - .049, z, .591, .132, .583, 0, 1.4 + .83 * rand(), .77 * damp);
  }
  let sky14 = new T.PointLight(16772567, 4.3, 4.7, 2);
  sky14.position.set(.37, 2.64, .18);
  wscene.add(sky14);
  seed = previous;
}

function detail22(name, x, y, z, rot, sc = 1, b = sc, d = sc, tint = 1) {
  const k = "detail" + name;
  dummy.position.set(x, y, z);
  dummy.rotation.set(0, rot, 0);
  submit(k, k, sc, b, d, tint);
}

function under22(w, y, h, R, lift, i) {
  const H = y + h, span = .5 * w, face = Math.PI / 2, n = Math.floor(2 * R / .17);
  for (let k = 0; k < 4; k++) {
    const a = face * k, c = Math.cos(a), s = Math.sin(a);
    const p = (x, y, z) => [ x * c + z * s, y, z * c - x * s ];
    for (let t = 0; t < 4; t++) {
      let x = w * (t / 3 - .5);
      t < 3 && detail22("foot", ...p(x, y, span), a, i ? .782 : .936);
      for (const r of [ -1, 1 ]) 0 === t && r < 0 || 3 === t && r > 0 || detail22("cloud", ...p(x + .043 * r, H - .851, span), a + (r < 0 ? Math.PI : 0), .832, .849, 1.05);
      t < 3 && detail22("frieze", ...p(x + w / 6, H - .234, span + .052), a, w / 4.44, .92, 1.1);
    }
    for (let t = 0; t < 7; t++) {
      const x = w * (t / 6 - .5);
      detail22("dou", ...p(x, H + .018, span + .099), a, t % 2 ? .716 : .854, .91, 1.08);
      t || detail22("dou", ...p(x - .062, H + .016, span + .055), a - .7854, .75, .94, 1.17);
    }
    const Y = 2 === i ? 13.554 : H + .595;
    for (let t = 0; t < n; t++) {
      const x = R * (2 * t / n - 1), u = Math.abs(x / R), yt = Y + lift * u ** 4.6;
      detail22("tile", ...p(x, yt - .006, R + .075), a, 1, .898, 1, .91 + .19 * Math.sin(23 * t + 11 * k) ** 2);
      if (t % 2 == 0) {
        beam("beam", p(.907 * x, Y + .028 + lift * u ** 4 * .421, span + .093), p(x, yt - .138, R - .016), .115, !0);
        beam("pine", p(x, yt - .153, R - .096), p(x, yt - .153, R + .014), .126, !0);
        beam("bar", p(x, yt - .153, R + .017), p(x, yt - .153, R + .041), .081, !0);
      }
    }
    1 !== i && detail22("beast", ...p(.103 - R, Y + lift + .215, R - .103), a - .7854, i ? .985 : .86);
  }
}

function foundation() {
  if (cross14) {
    crossBase14();
    !function() {
      material.glaze28 = new T.MeshStandardMaterial({
        map: tx.patina,
        color: 4351577,
        roughness: .46,
        side: T.DoubleSide
      });
      !function() {
        const parts = {
          dou: {
            p: window.fortData.tables[0],
            c: window.fortData.tables[1],
            kind: "wood"
          },
          cloud: {
            p: window.fortData.tables[2],
            c: window.fortData.tables[3],
            kind: "wood"
          },
          tile: {
            p: window.fortData.tables[4],
            c: window.fortData.tables[5],
            kind: "tile"
          },
          foot: {
            p: window.fortData.tables[6],
            c: window.fortData.tables[7],
            kind: "stone"
          },
          rail: {
            p: window.fortData.tables[8],
            c: window.fortData.tables[9],
            kind: "stone"
          },
          frieze: {
            p: window.fortData.tables[10],
            c: window.fortData.tables[11],
            kind: "wood"
          }
        }, orn = {
          v: [ -.0772018, -.1857174, 0, .0781355, -.1867338, .0013231, .0877103, -.1723184, 5712e-7, .0882469, .1344684, .0010203, .0772018, .1493851, 0, -.0781355, .1504014, .0013231, -.0877103, .135986, 5712e-7, -.0882469, -.1708008, .0010203, -.0803751, -.1884844, .0158823, .0803751, .152152, .0158823, .0798639, -.1877003, .0169404, .0897347, -.1724422, .0169404, .0897347, .1361098, .0169404, -.0798639, .1513679, .0169404, -.0897347, .1361098, .0169404, -.0897347, -.1724422, .0169404, -.0708673, -.1826197, .0231536, .0708053, -.1823372, .0236967, .0795901, -.1669957, .0224583, .0791243, .1310244, .0231737, .0708673, .1462873, .0231537, -.0708053, .1460048, .0236967, -.0795901, .1306633, .0224583, -.0791243, -.1673568, .0231737, -.0754496, -.1840642, .043938, .0748683, -.1842474, .0434735, .0845808, -.1701461, .0441494, .0851212, .1326886, .0443, .0754496, .1477318, .043938, -.0748683, .147915, .0434735, -.0845808, .1338137, .0441494, -.0851213, -.169021, .0443, -.0752516, -.1848894, .0548779, .0754289, -.1851775, .0547967, .0847398, -.1693199, .054316, .0833277, .1357725, .0544081, .0752516, .148557, .0548779, -.0754289, .1488451, .0547967, -.0847398, .1329875, .054316, -.0833277, -.1721049, .0544081, -.0658516, -.1659386, .0707864, .0675494, -.1635423, .070801, .0658516, .1296062, .0707864, -.0675494, .1272099, .070801, -.0045932, .2031952, .220065, .04506, .200197, .2089896, .0385869, .199452, .2209669, .0093745, .1991966, .2289017, -.0257199, .1991751, .2263445, -.044553, .1998414, .2146151, -.0391813, .2004612, .2019499, -.0088736, .2024166, .1967353, .0286482, .2021722, .2000165, .0608202, .184085, .21026, .0561905, .1814784, .2217876, .0354348, .1784864, .235457, -.0125902, .1778779, .2401777, -.0526887, .1807115, .226319, -.0608911, .1854121, .2051744, -.0349358, .1899364, .1849995, .0124341, .1913171, .1806468, .0519402, .1884651, .1941504, .0687966, .1563251, .2012916, .0601736, .1545055, .2188344, .0266929, .1194791, .2262816, -0, .1192069, .2291372, -.0266929, .1194791, .2262816, -.0601736, .1545055, .2188344, -.0687966, .1563251, .2012916, -.0635598, .159945, .1884501, -.0427341, .1641837, .1743795, -0, .1657844, .1677352, .0427341, .1641836, .1743795, .0635598, .159945, .1884501, .066935, .1237348, .1938136, .061932, .1227542, .2069199, .0501462, .1211613, .2174044, -.0501462, .1211613, .2174044, -.061932, .1227542, .2069198, -.066935, .1237348, .1938136, -.063345, .1213258, .1794551, -.0378498, .1291983, .1633788, .014004, .1297725, .158239, .0472365, .1281071, .1681993, .063345, .1213258, .1794551, .031151, .0764517, .2490159, -0, .0621877, .2606904, -.031151, .0764518, .2490159, -.0549918, .1048804, .1570346, -.0297613, .1064337, .145911, -0, .1069791, .1420049, .0297613, .1064337, .145911, .0549918, .1048804, .1570346, .0927259, .068088, .1853477, .0949962, .0323119, .2212421, .0725026, .0269767, .254106, -.0725026, .0269767, .254106, -.0949962, .0323119, .2212422, -.0927259, .068088, .1853477, -.0856676, .0732805, .1549031, -.0655671, .0776826, .1290935, -.0354847, .0806239, .1118481, -0, .0816567, .1057923, .0354847, .0806239, .1118481, .0655671, .0776826, .1290935, .0856676, .0732805, .1549031, .1036935, .0304138, .1813617, .0396818, .0259263, .2760802, -0, .0255565, .2838843, -.0396818, .0259263, .2760802, -.1036935, .0304138, .1813617, -.0958003, .0322725, .142128, -.0733224, .0338483, .1088673, -.0396818, .0349012, .0866432, -0, .035271, .0788391, .0396818, .0349012, .0866432, .0733223, .0338483, .1088673, .0958003, .0322725, .142128, .1026964, -.0151919, .1813617, .0948791, -.0108194, .2238452, .0726173, -.0071126, .259861, .0393002, -.0046358, .283926, -0, -.003766, .2923765, -.0393002, -.0046358, .283926, -.0726173, -.0071126, .259861, -.0948791, -.0108194, .2238452, -.1026964, -.0151919, .1813617, -.0948791, -.0195644, .1388782, -.0726173, -.0232713, .1028624, -.0393002, -.0257481, .0787974, -0, -.0266178, .0703469, .0393002, -.0257481, .0787974, .0726173, -.0232713, .1028624, .0948791, -.0195644, .1388782, .0886059, -.0667372, .1926238, .0856676, -.040623, .2273346, .0655671, -.0277223, .2587053, .0354847, -.0191024, .2796667, -0, -.0160754, .2870273, -.0354847, -.0191024, .2796667, -.0655671, -.0277223, .2587053, -.0856676, -.040623, .2273346, -.0886059, -.0667372, .1926238, -.0856676, -.0710579, .1533257, -.0655671, -.0839586, .1219549, -.0354847, -.0925785, .1009936, -0, -.0956055, .0936329, .0354847, -.0925785, .1009936, .0655671, -.0839586, .1219549, .0856676, -.0710579, .1533257, .0736925, -.0652945, .2347561, .0564018, -.0447326, .2538333, .0305244, -.0309936, .2665802, -0, -.0261691, .2710564, -.0305244, -.0309936, .2665802, -.0564018, -.0447326, .2538333, -.0736925, -.0652945, .2347561, -.0688765, -.1296567, .2138636, -.0564018, -.1343653, .1706727, -.0305244, -.1481044, .1579257, -0, -.1529289, .1534496, .0305244, -.1481044, .1579257, .0564018, -.1343653, .1706727, .0688764, -.1296567, .2138636, .0653864, -.1194254, .264458, .0609761, -.0932412, .2714521, .0468014, -.0705463, .2793375, .0257424, -.054644, .2831898, -0, -.0486613, .2844849, -.0257423, -.054644, .2831899, -.0468014, -.0705463, .2793375, -.0609761, -.0932412, .2714521, -.0653864, -.1194254, .264458, -.0479415, -.1631272, .2348421, -.0259458, -.1777813, .2286311, -0, -.1829271, .2264501, .0259458, -.1777813, .2286311, .0479415, -.1631272, .2348421, -.0506581, -.1527517, .3018472, -.0408913, -.1722653, .2890763, -.0221302, -.1869854, .287272, -0, -.1921544, .2866384, .0221302, -.1869854, .287272, .0408913, -.1722653, .2890763, .0506581, -.1527517, .3018472, .0478585, -.1252404, .3368146, .0442155, -.1022349, .3342767, .0338411, -.0827319, .3321252, .0164729, -.0723445, .3473263, -0, -.0682822, .3448027, -.0164729, -.0723445, .3473263, -.0338411, -.0827319, .3321252, -.0442155, -.1022349, .3342767, -.0478585, -.1252404, .3368146, -.0338411, -.1677489, .341504, -.0183147, -.1807804, .3429416, -0, -.1853565, .3434464, .0183147, -.1807804, .3429416, .0338411, -.1677489, .341504, .0374009, -.0918652, .4189575, .0372662, -.0909005, .3866851, .0281619, -.0775876, .3788173, -.0281619, -.0775876, .3788173, -.0372662, -.0909005, .3866851, -.0374009, -.0918653, .4189575, -.0360947, -.1394133, .3927341, -.0164069, -.1593809, .3948715, -0, -.1630107, .3963708, .0164069, -.1593809, .3948715, .0360947, -.1394133, .3927341, .0078199, -.0615224, .3815243, -.0148807, -.0647801, .3819341, -.034808, -.1007855, .4287653, -.0217327, -.1231014, .4355447, -0, -.1287459, .4394591, .0217327, -.1231014, .4355447, .034808, -.1007855, .4287653, .0299246, -.0469135, .427259, .0191476, -.0493565, .4053618, -.0067593, -.045332, .4014415, -.0239708, -.0517679, .4101006, -.0299246, -.0469135, .427259, -.0199295, -.0793887, .4611274, -0, -.0831416, .4665299, .0199295, -.0793889, .4611274, .0295219, -.0081384, .4497502, .018181, -.0221475, .4191693, -0, -.0211805, .4132445, -.0181811, -.0221475, .4191693, -.029522, -.0081384, .4497502, -.0253422, -.0318651, .4679855, -.0059648, -.0347303, .4813204, .0118282, -.0344552, .4790042, .0253422, -.0318651, .4679855, .0217981, .0228222, .4326545, .0133593, .0166455, .4220575, -.0049956, .015, .4186617, -.019914, .0201341, .4284384, -.0240797, .0065011, .4643047, -.0106836, .0081396, .4765373, .0058707, .0082079, .4789674, .0240797, .006501, .4643047, .0229734, .0323014, .4428197, -.0229734, .0323014, .4428197, -.0124487, .0426663, .4549791, -0, .0445123, .45822, .0124487, .0426664, .454979, .02065, .0504934, .4148231, .017849, .0351343, .4117561, .0080127, .0289742, .408492, -.004467, .0280816, .4073995, -.017849, .0351343, .4117561, -.0198761, .0542704, .4157591, -.0042527, .0648988, .4214528, .0120658, .0620159, .4198582, .0180042, .0474493, .3919376, .0136455, .0354521, .3964524, -.0038041, .0312828, .3976737, -.0153301, .0376092, .3954371, -.0180042, .0474492, .3919376, -.0076646, .0587556, .3873911, .0109417, .0566019, .3883647, .0156698, .0337512, .3796725, .0060575, .0287346, .3913317, -.0085139, .0292099, .3897351, -.0142207, .0287313, .3811691, -.0124679, .0363415, .3728552, -.0031676, .0380154, .3676526, .0088336, .0374767, .3697262, .0097519, .0209617, .3869558, -.0043086, .0232849, .3900542, -.0070035, .0139722, .3744062, .0080336, .0146483, .3753289, .0061147, .012521, .3898107, .0014533, .019356, .3927934, -.0064056, .0152831, .390995, -.0023059, .010117, .388656, -.0108745, .2025455, .1122741, .0082013, .203575, .1115531, .0428733, .1959822, .1106107, -0, .1870694, .1224754, -.0306356, .1892836, .1195682, -.0425353, .197692, .1079999, -.0128507, .2041765, .1000723, .0329028, .20142, .1027909, .0598231, .1791279, .1006458, .0518084, .1747147, .1101222, .0306356, .1892836, .1195682, -.0518084, .1747147, .1101222, -.0598232, .1791279, .1006458, -.0518084, .1835411, .0911694, -.0176093, .1894316, .0830534, .0299116, .1867718, .0842322, .0518084, .1835411, .0911694, .0677996, .1493851, .0886879, .0587161, .1466236, .1008309, .0202638, .1421856, .1125787, -.0338998, .1446021, .1097201, -.0587162, .1466236, .1008309, -.0677996, .1493851, .0886879, -.0587162, .1521465, .0765449, -.0202059, .1571756, .0653867, .0338998, .154168, .0676556, .0587161, .1521465, .0765449, .0836501, .0900121, .0861637, .0701916, .105944, .0972849, .0383865, .1103442, .1088576, -0, .1104395, .1125945, -.0383865, .1103442, .1088576, -.0701916, .1059439, .0972849, -.0836501, .0900121, .0861637, -.0727064, .087686, .0714384, -.0395663, .1087406, .060857, -0, .1090164, .0568093, .0395663, .1087406, .060857, .0727064, .0876861, .0714384, .0443688, .0797221, .1207772, -0, .0809084, .1254331, -.0443688, .0797221, .1207772, -0, .0546576, .0555684, .09472, .0284309, .1056282, .0820299, .0341998, .1324113, .04736, .038423, .1520179, -0, .0399687, .1591944, -.04736, .038423, .1520179, -.0820299, .0341998, .1324113, -.09472, .0284309, .1056282, -.0806566, -.018021, .0794372, -.0445911, -.0273403, .0557976, .0445911, -.0273403, .0557976, .0806566, -.018021, .0794372, .0915736, -.0272756, .1117639, .0798414, -.0248358, .1438567, .0458644, -.0212418, .1676271, -0, -.0207974, .1762934, -.0458644, -.0212418, .1676271, -.0798414, -.0248358, .1438567, -.0915737, -.0272756, .1117639, -0, -.0274322, .046921, .0382837, -.1134989, .1567807, -0, -.1146241, .1637561, -.0382837, -.1134988, .1567807, 0, -.1273103, .0569594, .076773, -.110369, .1086177, .0664874, -.1132607, .1358667, -.0664874, -.1132607, .1358667, -.076773, -.110369, .1086177, -.0587129, -.1289889, .0806231, -.0327971, -.1284215, .0633952, .0327971, -.1284215, .0633952, .0587129, -.1289889, .080623, .0608202, -.1420946, .1026388, .0526718, -.1470775, .1244933, .0304101, -.1507252, .140492, -0, -.1520604, .1463479, -.0304101, -.1507252, .140492, -.0526718, -.1470775, .1244933, -.0608202, -.1420946, .1026388, .0433485, -.155882, .0905119, .0371293, -.162689, .1128744, .0117913, -.1672662, .1274129, -.0299761, -.1651311, .1203677, -.0428733, -.1579575, .0976563, -.0303364, -.1509745, .074942, .0116724, -.1487649, .0678361, .0516223, .128769, .1552458, 0, .1270445, .1668075, -.0515155, .1288937, .1552249, -.0419449, .1294334, .1458957, -0, .1301089, .1401129, .0419449, .1294334, .1458957, .0687966, .102788, .1504704, .0556906, .0996478, .1727997, .021664, .0982308, .18627, -.0210112, .097599, .1866727, -.0556906, .0996478, .1727997, -.0687966, .102788, .1504704, -.0556576, .1046721, .1288815, -.0214785, .1060037, .1162247, .0228041, .1058534, .1166921, .0556576, .1046721, .1288815, .0851999, .0396025, .1441249, -.0851999, .0396025, .1441249, -.0675391, .0441544, .11356, .0675391, .0441544, .11356, .0693704, .0347971, .1736089, .0264971, .0319915, .1922203, -.0264971, .0319915, .1922203, -.0693704, .0347971, .1736089, -.0264971, .0466817, .0947696, .0264971, .0466817, .0947696, .0153905, .1802457, .1255706, -.0072404, .1799623, .1285669, -.0130872, .1805074, .1235681, .040761, .1660941, .1260809, -0, .1664633, .1338286, -.040761, .1660941, .1260809, -.0330719, .1666937, .1193099, -0, .1681702, .1155075, .0330719, .1666937, .1193099, .0516336, .1371464, .1223032, -0, .1343788, .1313044, -.0516336, .1371464, .1223032, -.0427515, .134176, .1163116, -0, .139907, .1122717, .0427515, .134176, .1163116, .0618173, .1047708, .1285476, .0488489, .0848161, .1463773, -0, .105424, .1465237, -.0488489, .0848161, .1463773, -.0618173, .1047708, .1285476, -.0500112, .101971, .1196085, 0, .0989638, .1125181, .0500112, .101971, .1196085, .057829, .0809766, .1385125, -0, .0865198, .1518961, -.0578291, .0809766, .1385125, -.0467847, .0778387, .1309431, 0, .0754237, .1251328, .0467847, .0778387, .1309431, .0239293, -.1232575, .0936703, .0169205, -.1112213, .1054867, -0, -.1062357, .1103813, -.0169205, -.1112213, .1054867, -.0239293, -.1232575, .0936703, -.0169205, -.1352938, .0818539, -0, -.1402794, .0769594, .0169205, -.1352938, .0818539, .0315119, -.1710534, .1452447, .0219721, -.1508499, .1549646, -0, -.1433345, .1598493, -.0219721, -.1508499, .1549645, -.0315119, -.1710534, .1452447, -.0218557, -.1823398, .1234894, -0, -.1895646, .1180921, .0218557, -.1823398, .1234894, -.0204457, -.197324, .1617616, -0, -.2054169, .1594216, .0204457, -.197324, .1617616, .0151704, -.1941994, .2478221, .0114879, -.1817308, .243972, -.0114879, -.1817308, .243972, -.0151704, -.1941994, .2478221, -.0105094, -.2049171, .2473121, -0, -.2090906, .2471121, .0105094, -.204917, .2473121, -0, -.1860555, .2640957, .0018462, -.1872719, .2719566, -.0052541, -.1891502, .2661887, -0, -.1961673, .2700772, -.0014696, -.1847247, .270366, .0219352, -.170846, .204281, .015913, -.1560276, .2082982, 0, -.1497209, .2099688, -.015913, -.1560276, .2082982, -.0219352, -.170846, .204281, -.0155105, -.1857439, .2002702, -0, -.1919147, .1986088, .0155105, -.1857439, .2002702, .014377, -.1944829, .2928789, -.0143771, -.1944829, .292879, -.010805, -.2026464, .2813671, -0, -.2082715, .2920148, .010805, -.2026464, .2813671, .0044353, -.1891522, .3254777, -.0084603, -.1893086, .3142405, .0066547, -.2012189, .3734513, -.0027247, -.1967517, .3737549, -.0064474, -.2067205, .3723558, .0027401, -.21, .3722439, .0014652, -.1952336, .3923315, -.001603, -.1981209, .3932066, .0168974, -.1771451, .3259773, .0066211, -.1559825, .325554, -.0119854, -.1599221, .3256136, -.0168973, -.177145, .3259807, -0, -.1886884, .3261919, .0143761, -.1673355, .3932771, .0105753, -.160526, .3736483, -0, -.1562513, .3728077, -.0105753, -.160526, .3736483, -.0143761, -.1673354, .3932771, -.0105753, -.1811661, .3777072, -0, -.1854407, .3785479, .0105753, -.1811661, .3777072, .0050393, -.1427986, .4128205, -.0091653, -.1461605, .4128453, -.0091653, -.161823, .4222158, -0, -.1650668, .4241565, .0091653, -.161823, .4222158, .00859, -.1173486, .4592147, -0, -.115121, .4528888, -.00859, -.1173486, .4592148, -.0035071, -.1265214, .4658995, .0063452, -.125626, .4639754, .0029836, -.0920112, .478153, -0, -.0898554, .4745812, -.0024149, -.0927002, .4794383, .0149094, -.1397733, .4165541, .0058386, -.1253468, .4045897, -.0105753, -.1280346, .4068184, -.0149094, -.1397731, .4165543, -0, -.1476175, .4230568, .0149558, -.103429, .4534042, .0105753, -.0964296, .4455163, -0, -.0935303, .4422491, -.0100699, -.0841107, .4563094, -.0149558, -.103429, .4534042, -.0105753, -.1104284, .4612921, -0, -.1133276, .4645594, .0105753, -.1104284, .4612921, .0110986, -.0452027, .4873295, .0079998, -.0388777, .4817924, -0, -.0571936, .467639, -.0110986, -.0452027, .4873295, -.0091653, -.0667309, .4875679, -0, -.0683673, .4909872, .0091653, -.0667309, .4875679, -.0034456, -.0219044, .4834496, -.0063452, -.0262415, .4975091, .0036123, -.0243461, .5002832, .0048115, .0201255, .4926219, -0, .0182595, .4892847, -.0048115, .0201255, .4926219, -0, .0211334, .4992396, .0014657, .0510009, .4858466, -.0016145, .0516019, .4888557, .0088382, -.0730892, .4664666, .002023, -.0641346, .4584737, -.0093415, -.0700006, .463713, -.0019968, -.0772137, .4701746, .0099705, -.0469176, .491271, .0053317, -.0253622, .4999002, -.0019962, -.0251972, .498472, -.008414, -.0308838, .4998613, -.0089831, -.0497678, .4945094, -.0022187, -.0533218, .4985476, .0062165, -.0520534, .4971063, .0060085, -.019084, .5143133, -.0043113, -.0202016, .5156508, -4715e-7, .0072655, .5162249, 418e-6, .0063089, .52, .0134401, .0767187, .24819, .0097239, .0741383, .2364113, 0, .0732183, .2324668, -.0097239, .0741383, .2364113, -.0137333, .0764114, .2463189, -.0053351, .0787533, .2577262, -.0116597, .1282739, .2443442, -0, .1314964, .2478991, .0116597, .1282738, .2443442, .0169499, .1305479, .2301898, .0119854, .1299528, .2182261, -0, .1297063, .2132706, -.0119854, .1299528, .2182261, -.0169499, .1305479, .2301898, .0141866, .1775131, .2376478, .0092284, .1819887, .2276624, 0, .1812231, .2238628, -.0092284, .1819887, .2276624, -.0141866, .1775131, .2376478, -.0112804, .1612581, .2473965, -0, .1608375, .2520472, .0112804, .1612581, .2473965, -.0084603, .1877367, .2431939, .0047163, .1892299, .2455299, .0069648, .1995029, .2259884, -0, .1932933, .2183907, -.00696, .1995147, .2259778, -0, .2024478, .2295358, -.0807613, .0740366, .1871266, -.0778266, .0625954, .1919557, -.0651148, .0881197, .1922912, -.0780187, .0903198, .191105, -.0959896, .0609055, .1921029, -.0905652, .0542536, .1924264, -.0657649, .0640524, .211637, -.0541413, .0884189, .2118691, -.0564516, .101478, .204744, -.0645049, .1068397, .204744, -.0854076, .0931841, .2020527, -.1073813, .0596543, .2118691, -.1050709, .0465951, .204744, -.0970176, .0412334, .204744, -.082755, .0484014, .204744, -.0529398, .1054423, .2212214, -.0621565, .1115786, .2212214, -.0775281, .1039893, .2305737, -.0957576, .0840208, .2308059, -.1085827, .0426308, .2212214, -.0993661, .0364946, .2212214, -.0839945, .0440838, .2305737, -.061187, .0770585, .2403902, -.0564516, .101478, .2376988, -.0645049, .1068397, .2376988, -.1038387, .0624385, .2376988, -.1050709, .0465951, .2376988, -.0970176, .0412334, .2376988, -.0778266, .0625954, .2504872, -.0651148, .0881197, .2501517, -.0743522, .0930393, .2503399, -.0925177, .0723765, .2504872, -.0936456, .054902, .2503519, -.0807613, .0740366, .2553162, -.0907318, .0799851, .1971516, -.0807407, .0843677, .1999482, -.0872785, .0930254, .2007836, -.1010908, .0745624, .1999464, -.0935853, .0673931, .2007227, -.076017, .0801286, .2076675, -.0725733, .0991078, .2142788, -.0796186, .1043955, .2159, -.0909741, .1005803, .2146996, -.1032279, .0883047, .2145399, -.1099746, .0723627, .2146996, -.1091965, .0604693, .2159, -.1002836, .0585824, .2095903, -.0904895, .0593899, .2146996, -.0782357, .0716655, .2279029, -.071489, .0876075, .2277432, -.1013902, .0559027, .2273254, -.077016, .1003545, .2331845, -.0962036, .0935684, .2347753, -.1082079, .0666206, .2337858, -.0807407, .0843677, .2424946, -.0872785, .0930254, .2416592, -.1007228, .0756026, .2424946, -.0925852, .0647704, .2399271, -.0907318, .0799851, .2452912, -.1025283, .0909559, .2041735, -.096695, .0924079, .2071407, -.1093418, .0839874, .207848, -.1032205, .0834746, .2059939, -.0968643, .0850251, .2149666, -.0941913, .0977093, .2151625, -.0999771, .0997261, .2133681, -.1085286, .0927909, .2149666, -.1059696, .0775599, .2148862, -.0976548, .1000336, .2237767, -.112114, .0812236, .2230963, -.1001466, .0825927, .2277396, -.0936199, .0953656, .2246553, -.1056986, .080692, .2305746, -.1006706, .0902366, .2342916, -.1034889, .0947507, .2316286, -.1075356, .0863486, .232481, -.0605995, .125891, .2095741, -.0577948, .1216486, .2090564, -.0555595, .1265825, .2118221, -.0832912, .1131074, .2379619, -.081198, .1005969, .2367314, -.0707268, .0994938, .2353178, -.0627934, .1000138, .2414323, -.0584128, .1193592, .2392499, -.0728789, .1252383, .237328, -.0682481, .0849175, .2638353, -.0697896, .1029956, .2624439, -.0796851, .1069781, .262023, -.0878747, .1061829, .255213, -.1046758, .0544259, .2580943, -.0931075, .0708549, .2486047, -.0820689, .0678439, .2485243, -.0737687, .067299, .2563832, -.0803797, .0732525, .2755505, -.0914183, .0762635, .2756309, -.0997185, .0768085, .267772, -.0975029, .0436107, .2503913, -.0897351, .0262829, .2537102, -.0831072, .0255929, .26006, -.0832583, .0231711, .2702598, -.0891438, .0259732, .2764771, -.0981198, .0267979, .2768819, -.1053, .0292712, .2702661, -.1017512, .0154962, .2618099, -.090782, -.0109158, .2828169, -.0834787, -.0096929, .2793687, -.0781938, -.0071058, .2852138, -.0830253, -.0015028, .2892761, -.0879608, -.0083803, .2928049, -.0726316, -.0274307, .306029, -.0690507, -.0250121, .3059389, -.0667934, .1133003, .211609, -.0653472, .1148353, .2068789, -.0626263, .1104217, .2094056, -.0909188, .0976328, .1958461, -.0814486, .0954865, .1906421, -.080313, .0885691, .1969778, -.0859162, .0924787, .2037281, -.1027249, .0739306, .1918205, -.0987384, .0730393, .1818047, -.0883843, .0686841, .1868702, -.0943757, .0701294, .1975396, -.1136206, .0487318, .1926831, -.1045057, .0442489, .1856694, -.0980481, .0470391, .1975071, -.1092144, .0442885, .2027867, -.1151399, .0225783, .2068534, -.1044047, .0185207, .2001674, -.1019956, .012198, .2231934, -.106597, .007543, .2206266, -.0990205, .0087651, .219287, -.0358939, .1850764, .2100924, -.0226431, .1933708, .2144844, -.0440799, .195692, .2135579, -.0491447, .1767821, .2144844, -.0277079, .1744609, .2135579, -.0131089, .1918374, .2249076, -.0209774, .2022653, .2249076, -.0345435, .2061276, .2249076, -.0486254, .2019491, .2249076, -.0578443, .1913258, .2249076, -.0586789, .1783155, .2249076, -.0508104, .1678876, .2249076, -.0372443, .1640253, .2249076, -.0231624, .1682038, .2249076, -.0139435, .1788271, .2249076, -.0131089, .1918374, .2374651, -.0209774, .2022653, .2374651, -.0345435, .2061276, .2374651, -.0486254, .2019491, .2374651, -.0578443, .1913258, .2374651, -.0586789, .1783155, .2374651, -.0508104, .1678876, .2374651, -.0372443, .1640253, .2374651, -.0231624, .1682038, .2374651, -.0139435, .1788271, .2374651, -.0226431, .1933708, .2478883, -.0440799, .195692, .2488148, -.0491447, .1767821, .2478883, -.0277079, .1744609, .2488148, -.0358939, .1850764, .2522803, -.0388851, .1999479, .2321006, -.0314754, .2043728, .2344584, -.0439905, .2037565, .2343066, -.0462947, .1955229, .2344584, -.0337796, .1961392, .2343066, -.0288087, .2058159, .2401548, -.0465907, .2057747, .2401548, -.0489614, .1940799, .2401548, -.0311794, .194121, .2401548, -.0314754, .2043728, .2458512, -.0439905, .2037565, .2460029, -.0462947, .1955229, .2458512, -.0337796, .1961392, .2460029, -.0388851, .1999479, .248209, -5392e-7, .21, .2008626, -49e-6, .207485, .1903148, 5781e-7, .1957559, .1937019, -562e-7, .2001119, .2051976, -.0363586, .2065256, .2040141, -.0350352, .2095455, .1918446, -.0316735, .2034519, .1867481, -.0292374, .1954663, .1888513, -.0295614, .1916019, .1965703, -.0324015, .1947688, .2040927, -.0671041, .1873344, .1869136, -.0636347, .1890669, .178229, -.0557935, .1855548, .1741546, -.0494851, .1794428, .1777584, -.0494599, .1753334, .1863267, -.0568667, .1751799, .1927293, -.0635892, .1816619, .1936686, -.0811765, .1321372, .1649505, -.07933, .1291894, .1574513, -.0735082, .1270538, .154897, -.0667952, .1298001, .159102, -.0663634, .1260277, .1654315, -.0784072, .1253752, .1690641, -.0712746, .1240071, .1698269, -.0856185, .097281, .1658909, -.0846385, .0895201, .1596264, -.0754645, .0914308, .1555768, -.06812, .0925585, .1622115, -.0735614, .0969005, .1717321, -.0811709, .0982883, .1708476, -.0773451, .0681977, .1688292, -.0759872, .0701409, .1771429, -.0854348, .0759201, .1830628, -.1033748, .0549753, .1800384, -.0998141, .0512046, .170628, -.0915639, .0474016, .176436, -.0956589, .0512339, .1840428, -2588e-7, .2003579, .1226853, -652e-7, .204469, .1131432, 3165e-7, .1930444, .1144886, -.0300233, .2024047, .1205241, -.0294733, .2036368, .1113876, -.025491, .1930878, .1104629, -.0270214, .1948968, .1221154, -.0547237, .1799839, .1193585, -.0580682, .1850015, .1107077, -.0521991, .1824978, .1036409, -.0448723, .1751852, .1123691, -.0742165, .1392133, .1058152, -.0758908, .1404645, .0991164, -.0727784, .1372938, .0932661, -.0666995, .1325716, .092888, -.0622357, .1323307, .0982254, -.0636422, .1317851, .1049876, -.0686381, .1356226, .1083075, -.0869721, .0937414, .115246, -.0878967, .0923043, .1047039, -.0762309, .0856145, .106041, -.0766366, .0918405, .1167913, -.098516, .0708057, .1267458, -.0946665, .0637183, .1237081, -.0816604, .0628918, .1265858, -.0962719, .0778554, .1409053, -.0943146, .0689448, .1474112, -.0836838, .0663372, .144578, -.0800727, .0716512, .1349166, -.0844242, .0776607, .134798, -.0933638, .0784685, .1332261, -.0852438, .0842852, .1496354, -.077357, .0800294, .1452683, -.0815164, .0847453, .1407981, -.0625124, .1682357, .1851961, -.0590419, .1763586, .1838866, -.050032, .1785836, .1822789, -.042975, .1726789, .1824038, -.0429626, .1639518, .1836863, -.0498604, .1585394, .1854525, -.0584492, .1605527, .1862866, -.060051, .1646347, .1504681, -.0513349, .1660655, .1496676, -.0555689, .1547645, .1426571, -.0532281, .1561847, .141991, -.0572085, .1542733, .1052969, -.0542819, .1484618, .1048977, -.0480605, .1468208, .1053138, -.0424776, .1519389, .1062973, -.0515418, .1606851, .1061371, -.0455319, .1547902, .1188236, -.0523717, .1576678, .1199709, -.0538816, .1463331, .1367987, -.0756329, .1363938, .1806855, -.073945, .1348155, .1839605, -.0838743, .1157165, .1776271, -.089981, .0859943, .155447, -.0851639, .0796651, .1511031, -.0804221, .0748628, .1543416, -.0801575, .0728802, .1627368, -.0949754, .075306, .1592583, -.0864756, .0743638, .1684456, -.1098985, .0480539, .1577189, -.1085883, .0487847, .1437116, -.1013342, .0465148, .1407375, -.1015603, .0203815, .1424743, -.0945934, .0416037, .1551832, -.1054192, .0223705, .1591108, -.1177488, .0200952, .1509294, -.1125594, .0167051, .1394582, -.0996057, .0180416, .1527344, -.11271, .0212078, .1586196, -.12, -.0113084, .1745045, -.118006, -.0107266, .1581091, -.1101685, -.0137486, .155161, -.10196, -.0103919, .1584356, -.0988041, -.0099135, .1751096, -.1050098, -7881e-7, .175667, -.1143869, -.0023083, .1760571, -.117096, -.0230025, .1841754, -.1083619, -.0269963, .1833238, -.0998664, -.0213546, .1824954, -.1139577, -.008886, .207061, -.1041409, -.0116281, .211684, -.0970029, -.0052234, .2041857, -.1069685, .0019856, .1967266, -.1134242, .0087807, .2037319, -.1079177, .0157639, .212053, -.1004852, .0140502, .2074375, -.1023992, .0088502, .1991714, -.1147402, .0140379, .1904368, -.1119239, .0244887, .1886065, -.1036766, .0175106, .1877855, -.1076215, .0109855, .190087, -.1118255, .0091104, .1790601, -.1095458, .0056807, .1834549, -.0810438, .0947614, .1022085, -.0763098, .0925594, .1011864, -.076799, .0945324, .1089178, -.1088525, .045571, .1145907, -.1059078, .0407554, .1065283, -.0982602, .0111541, .1105703, -.0906027, .0381044, .1202301, -.093831, .0635024, .1205016, -.1034403, .014027, .1043693, -.1045518, .0304419, .1244924, -.1145458, .0050728, .1099776, -.1103134, .0096137, .102188, -.1036152, .0026805, .1152574, -.1025673, -.0277348, .0855134, -.0975701, -.0210214, .0810414, -.0909174, -.0257715, .0858857, -.0975745, -.0260306, .0919093, -.0876713, -.0510847, .0756432, -.0881421, .0507485, .2471597, -.08306, .041578, .2383444, -.0707907, .0357407, .2364269, -.0581116, .0364029, .2424742, -.0525748, .0443732, .2545164, -.0585215, .052958, .261895, -.0707907, .0587953, .2638125, -.08306, .0578801, .2577089, -.0993083, .0244587, .2694425, -.0956796, .008066, .2650027, -.0825205, .002221, .2625942, -.0661236, .0279232, .2850634, -.0811521, .0326181, .28801, -.0949655, .029276, .2828684, -.0996926, -.0365184, .3119487, -.0792283, -.0442235, .308808, -.0708471, -.0120845, .2959294, -.0754113, -.0056963, .3042266, -.0913263, -.0533626, .3140664, -.0761234, -.041789, .3230079, -.0868274, -.0374632, .3278585, -.0920182, -.0515281, .3366653, -.0900065, -.0659263, .3431826, -.0794127, -.0684633, .3397833, -.0749925, -.0598875, .3448552, -.0829416, -.0545682, .3460863, -.0789426, -.0681328, .3687057, -.0766733, -.0655724, .3689102, -.0865657, .0161207, .2664056, -.0839389, .0029241, .2656477, -.070501, .0031052, .267325, -.0675208, .0131197, .2693919, -.0761291, .0197783, .2680972, -.0917174, .0088344, .2905319, -.0878185, 2959e-7, .2918124, -.0786054, -.0019877, .292463, -.0710157, .0037032, .2919939, -.0873661, .0171982, .2895857, -.0797654, .017623, .3203144, -.092473, .0169865, .2471062, -.0811188, .0150037, .2476831, -.0875034, .0182552, .256094, -.1066619, -.0174402, .2588504, -.1017355, -.0199499, .2490645, -.089127, -.0476814, .248739, -.082035, -.0200614, .2538219, -.0818413, -.0172902, .2644882, -.0911434, -.021401, .2739184, -.1034679, -.0230857, .2712046, -.1064749, -.0513944, .2656635, -.1005033, -.0535865, .2533774, -.0734382, -.0695184, .2633468, -.0953147, -.0856289, .2770496, -.0901741, -.0891828, .2677108, -.079447, -.0877865, .2646354, -.0685288, -.0906213, .2867191, -.0804743, -.0760875, .2869672, -.0909979, -.079801, .2856195, -.0823621, -.113907, .3000093, -.0777552, -.1187578, .2945501, -.0654549, -.1163092, .2941912, -.0719019, -.1035492, .3050209, -.0797572, -.1071386, .3046692, -.066447, -.1308933, .333651, -.0614189, -.1308713, .3324051, -.0636575, -.1264309, .3353097, -.1009568, -.0104359, .2244685, -.0944116, -.0116438, .227468, -.0947161, -.0120572, .2334706, -.1017994, -.0111072, .2331005, -.1118782, -.035601, .2265992, -.1076726, -.0442103, .2149596, -.102987, -.0300365, .237904, -.0904175, -.0804924, .205528, -.0831016, -.0755963, .2126892, -.0828558, -.0792915, .2235398, -.0916911, -.0794172, .2298973, -.1025208, -.0793727, .2274217, -.1032885, -.0906112, .2178457, -.0985226, -.0898452, .208659, -.0891533, -.1199109, .2204895, -.0761174, -.1164021, .2184247, -.0755962, -.110292, .2277781, -.0820764, -.1101264, .2320901, -.089068, -.1131298, .2304689, -.0783804, -.1396406, .2432651, -.0733404, -.1390724, .2422127, -.0756834, -.1361656, .2466107, -.1025702, -.021886, .1658387, -.0993136, -.0279943, .1575932, -.0880731, -.028352, .157725, -.0876875, -.019774, .1697494, -.1086776, -.0449846, .178205, -.1047655, -.056222, .1689644, -.0914439, -.0488117, .1653829, -.0820688, -.0466201, .1727255, -.0822204, -.0431594, .1843202, -.0917844, -.0410356, .1914359, -.103559, -.0418479, .1887144, -.1083612, -.0766402, .1776161, -.0903045, -.0701976, .1642493, -.0808876, -.0704742, .1711859, -.0806061, -.0722847, .1854136, -.0911946, -.0765078, .1919026, -.1029789, -.0777984, .1893614, -.0937172, -.1102215, .1651523, -.0892401, -.1058064, .1558434, -.0791291, -.1010942, .1544946, -.0617295, -.1284119, .1654366, -.0761517, -.1358314, .1668834, -.0726175, -.1444344, .1596333, -.0651751, -.1419186, .1516075, -.0573351, -.1362889, .157292, -.0640539, -.1389891, .1693005, -.0476489, -.1677555, .169719, -.0479188, -.1661793, .1733826, -.0724652, -.1160661, .2839163, -.0667033, -.1191157, .2808923, -.0668786, -.1132886, .2842881, -.0664685, -.1410497, .3175496, -.0566198, -.1419537, .3153041, -.0571155, -.1289283, .3182463, -.0652533, -.1305386, .3200907, -.0595892, -.1382271, .3630358, -.0500329, -.1424472, .362159, -.0452179, -.1325726, .3587253, -.0555125, -.1258589, .3591995, -.0476433, -.1193371, .4087438, -.0377458, -.1203328, .407187, -.0395534, -.1099588, .4001153, -.0481421, -.1105437, .4022428, -.042624, -.0754765, .4372581, -.0353298, -.0838296, .4438898, -.0286346, -.0749824, .4375129, -.036421, -.0745593, .4307151, -.0362866, -.0369276, .4553992, -.0287614, -.0402674, .4564491, -.0259372, -.0361301, .4488358, -.0346941, -.0382507, .4439458, -.0339382, -3048e-7, .448801, -.028669, -1605e-7, .4563563, -.0238659, -.0017775, .4516501, -.0279739, -.0022116, .4445507, -.0254869, .0309324, .4424644, -.0192803, .0298357, .4421707, -.0213938, .0260244, .4355433, -.0266288, .0273009, .4367992, -.0211613, .0466387, .4238197, -.018549, .0420609, .4208131, -.0246509, .0425288, .4184195, -.0159051, .0473212, .4064241, -.0771694, -.139511, .2263286, -.0747829, -.1441328, .2241075, -.0722804, -.139525, .2251633, -.0659584, -.1649567, .2835118, -.0563441, -.1643336, .2794788, -.0613471, -.155773, .2853378, -.0546143, -.1644402, .3334993, -.0506492, -.1701384, .3331119, -.0438934, -.1696043, .3314448, -.0423824, -.1600429, .3301958, -.0518236, -.1582078, .3322195, -.0441251, -.150341, .3767875, -.0378807, -.1581062, .3797097, -.0343035, -.1494969, .3730549, -.0346931, -.1310775, .4218716, -.0262044, -.1294203, .4204245, -.031554, -.1233984, .417226, -.0297238, -.0903066, .4561011, -.0228511, -.0889925, .455394, -.0281344, -.0874084, .4499618, -.0209264, -.0527745, .4683954, -.076213, .0334928, .0815721, -.0718126, .0309386, .073312, -.070424, .0300025, .0827676, -.0962138, .0056078, .0754104, -.0892119, .0014526, .071115, -.0820867, .0020895, .0774876, -.0907469, .0055587, .0868519, -.1033721, -.0263958, .0917555, -.0920514, -.0312234, .0879888, -.0871852, -.0224833, .097809, -.0975163, -.0190989, .0992192, -.1033818, -.0311112, .123255, -.103844, -.0477115, .1200749, -.0977106, -.0433769, .1120509, -.090218, -.0409205, .1142294, -.0876171, -.0347678, .119686, -.0918664, -.0295519, .1243117, -.1034859, -.0556796, .129737, -.0950016, -.0558176, .1176805, -.0858027, -.0525647, .1246715, -.0905372, -.0535108, .1364488, -.0983954, -.0544419, .1364395, -.1004731, -.0797953, .1236694, -.0968665, -.0723538, .1148467, -.0826706, -.074479, .1224472, -.0906816, -.0845917, .1301903, -.0991036, -.0810809, .1021189, -.0907849, -.074921, .1045471, -.0823289, -.0823231, .1043294, -.0906369, -.0928295, .1003987, -.0988788, -.0698837, .0935019, -.0907575, -.0692155, .0984143, -.0842216, -.0702355, .0902818, -.0931406, -.072378, .0826567, -.0989811, -.0545518, .096494, -.0938641, -.0629645, .101571, -.0862714, -.0565334, .098548, -.0915661, -.0510439, .0940431, -.0907319, -.061011, .1095117, -.0947392, -.0563352, .1102182, -.0739675, -.0937546, .0837053, -.070811, -.0971088, .0776753, -.067454, -.0953758, .0838266, -.0857178, -.1184636, .0923758, -.0816512, -.1229314, .0857615, -.0727065, -.1227681, .085063, -.0678283, -.1181371, .0909789, -.0718949, -.1136694, .0975932, -.0808396, -.1138326, .0982917, -.0757578, -.1367165, .1144456, -.0718943, -.1429997, .1093821, -.063936, -.1414379, .1055472, -.0598413, -.1335928, .1067758, -.0637049, -.1273096, .1118393, -.0716631, -.1288714, .1156742, -.0502489, -.1335622, .1463186, -.0546061, -.1436091, .1353314, -.0463755, -.1386222, .1313963, -.0448865, -.1313319, .1433982, -.0495933, -.1297638, .1438148, .0807613, .0740366, .1871266, .0743522, .0930393, .1921029, .0661006, .090586, .1924264, .0690048, .0756966, .1919557, .0879084, .05435, .1922245, .0949241, .0653751, .1911973, .0957576, .0840208, .211637, .0775281, .1039893, .2118691, .0645049, .1068397, .204744, .0564516, .101478, .204744, .0541413, .0884189, .2118691, .0657649, .0640524, .211637, .082755, .0484014, .204744, .0970176, .0412334, .204744, .1050709, .0465951, .204744, .1073812, .0596543, .2118691, .0621564, .1115786, .2212214, .0529398, .1054423, .2212214, .0839944, .0440838, .2305737, .0993661, .0364946, .2212214, .1085827, .0426308, .2212214, .0854076, .0931841, .2403902, .0645049, .1068397, .2376988, .0564516, .101478, .2376988, .061187, .0770585, .2403902, .0970176, .0412334, .2376988, .1050709, .0465951, .2376988, .1038387, .0624385, .2376988, .0736141, .0937231, .2502183, .0665984, .082698, .2512456, .0878964, .0542867, .2501517, .0948575, .0653124, .2513378, .0807613, .0740366, .2553162, .0907318, .0799851, .1971516, .0995821, .0800009, .200548, .0872785, .0930254, .2007836, .0801904, .0874311, .2006351, .0873458, .0718542, .200548, .0990351, .0676539, .2006937, .1032278, .0883047, .2145399, .0909741, .1005803, .2146996, .0796186, .1043955, .2159, .0725733, .0991078, .2142788, .071489, .0876075, .2146996, .0782357, .0716655, .2145399, .0904895, .0593899, .2146996, .1002836, .0585824, .2095903, .1090648, .0610123, .2151174, .1099746, .0723627, .2146996, .101845, .0555748, .2265428, .1054466, .0798417, .2347753, .0852063, .1012237, .2332752, .0744689, .0969198, .2328525, .076017, .0801286, .2347753, .0925852, .0647704, .2399271, .1069947, .0630504, .2328525, .0872785, .0930254, .2416592, .0807407, .0843677, .2424946, .1007228, .0756026, .2424946, .0907318, .0799851, .2452912, .1028469, .0948063, .2066031, .0957756, .0943538, .2082545, .1028645, .08686, .2041735, .1085286, .0927909, .2149666, .0976548, .1000336, .2146801, .0968643, .0850251, .2149666, .1054157, .0780898, .2133681, .1112667, .0798398, .2156513, .1086978, .0854081, .2071407, .1028185, .0984925, .223438, .0933912, .0962401, .2235706, .1076405, .0777358, .2232944, .1116551, .0853692, .223438, .1070799, .0899802, .2315676, .0996942, .097124, .2305746, .1006194, .0838535, .2310227, .1008048, .0904092, .2342922, .1081958, .0823401, .2309093, .0605973, .1258917, .2095714, .0555615, .1265803, .2118366, .0577948, .1216486, .2090564, .0832912, .1131074, .2379619, .0728788, .1252383, .237328, .0584127, .1193592, .2392499, .0627934, .1000138, .2414323, .0707268, .0994938, .2353178, .0811981, .1005969, .2367315, .0878747, .1061829, .255213, .0796851, .1069781, .262023, .0697896, .1029956, .2624439, .0682481, .0849175, .2638352, .1046758, .0544259, .2580943, .0997185, .0768085, .267772, .0914183, .0762635, .2756309, .0803797, .0732525, .2755505, .0737687, .067299, .2563832, .0820689, .0678439, .2485243, .0931075, .0708549, .2486047, .1053, .0292712, .2702661, .0981198, .0267979, .276882, .0891438, .0259732, .2764771, .0832582, .0231711, .2702598, .0831072, .0255929, .26006, .0897351, .0262829, .2537102, .0975028, .0436107, .2503913, .1017512, .0154963, .2618099, .090782, -.0109158, .282817, .0879608, -.0083803, .2928049, .0830253, -.0015028, .2892761, .0781938, -.0071058, .2852139, .0834787, -.0096929, .2793687, .0726316, -.0274307, .3060291, .0690507, -.0250121, .3059389, .0668013, .1132938, .2116057, .0626263, .1104217, .2094056, .0653411, .1148401, .2068834, .0909187, .0976328, .1958461, .0859162, .0924786, .2037281, .080313, .0885691, .1969778, .0814486, .0954864, .1906421, .1027249, .0739306, .1918205, .0943757, .0701294, .1975396, .0883843, .0686841, .1868701, .0987384, .0730393, .1818047, .1136206, .0487318, .1926831, .1092144, .0442885, .2027867, .0980481, .0470391, .1975071, .1045057, .0442489, .1856694, .1151399, .0225783, .2068534, .0990205, .0087651, .219287, .1044047, .0185207, .2001674, .1019941, .01217, .2232134, .1065817, .0075189, .2206572, .0358939, .1850764, .2100924, .0491446, .1767821, .2144844, .0440799, .195692, .2135579, .0226431, .1933708, .2144844, .0277079, .1744609, .2135579, .0586789, .1783155, .2249076, .0578443, .1913258, .2249076, .0486254, .2019491, .2249076, .0345435, .2061276, .2249076, .0209774, .2022653, .2249076, .0131089, .1918374, .2249076, .0139435, .1788271, .2249076, .0231624, .1682038, .2249076, .0372443, .1640253, .2249076, .0508104, .1678876, .2249076, .0586789, .1783155, .2374651, .0578443, .1913258, .2374651, .0486254, .2019491, .2374651, .0345435, .2061276, .2374651, .0209774, .2022653, .2374651, .0131089, .1918374, .2374651, .0139435, .1788271, .2374651, .0231624, .1682038, .2374651, .0372443, .1640253, .2374651, .0508104, .1678876, .2374651, .0491447, .1767821, .2478883, .0440799, .195692, .2488148, .0226431, .1933708, .2478883, .0277079, .1744609, .2488148, .0358939, .1850764, .2522803, .038885, .1999479, .2321006, .0462947, .1955229, .2344584, .0439905, .2037565, .2343066, .0314754, .2043728, .2344584, .0337796, .1961392, .2343066, .0489614, .1940799, .2401548, .0465907, .2057747, .2401548, .0288087, .2058159, .2401548, .0311794, .194121, .2401548, .0462947, .1955229, .2458512, .0439905, .2037565, .2460029, .0314754, .2043728, .2458512, .0337796, .1961392, .2460029, .038885, .1999479, .248209, 5392e-7, .21, .2008626, 504e-7, .2001124, .2051974, -5701e-7, .1957551, .1937016, 524e-7, .2074849, .1903145, .0363586, .2065256, .2040141, .0324015, .1947688, .2040927, .0295614, .1916019, .1965703, .0292374, .1954663, .1888513, .0316734, .2034519, .1867481, .0350352, .2095455, .1918446, .0671041, .1873344, .1869136, .0635892, .1816619, .1936686, .0568667, .1751799, .1927293, .0494599, .1753334, .1863267, .0494851, .1794428, .1777584, .0557935, .1855548, .1741546, .0636347, .1890669, .178229, .0811765, .1321372, .1649505, .0784072, .1253752, .1690642, .0663634, .1260277, .1654315, .0667952, .1298001, .159102, .0735081, .1270538, .154897, .07933, .1291894, .1574513, .0712746, .1240071, .1698269, .0856185, .097281, .1658909, .0811709, .0982883, .1708476, .0735614, .0969005, .1717321, .06812, .0925585, .1622115, .0754645, .0914308, .1555768, .0846385, .0895201, .1596264, .0854348, .07592, .1830628, .0759871, .0701409, .1771429, .0773451, .0681977, .1688292, .1033689, .0549885, .1800368, .0956588, .0512339, .1840428, .0915587, .0474083, .1764345, .0998105, .051211, .170626, 2635e-7, .2003577, .1226853, -3282e-7, .1930451, .1144892, 628e-7, .204469, .1131433, .0300233, .2024047, .1205241, .0270214, .1948968, .1221154, .025491, .1930878, .1104629, .0294733, .2036368, .1113876, .0547237, .1799839, .1193585, .0448723, .1751852, .1123691, .0521991, .1824978, .1036409, .0580682, .1850015, .1107077, .0742165, .1392133, .1058152, .0686381, .1356226, .1083075, .0636422, .1317851, .1049876, .0622357, .1323307, .0982254, .0666995, .1325716, .092888, .0727784, .1372938, .0932661, .0758908, .1404645, .0991164, .0869721, .0937414, .115246, .0766366, .0918405, .1167913, .0762309, .0856145, .106041, .0878967, .0923043, .1047039, .0816603, .0628918, .1265858, .0946665, .0637183, .1237081, .098516, .0708057, .1267458, .0962719, .0778554, .1409053, .0933637, .0784685, .1332261, .0844242, .0776607, .134798, .0800727, .0716512, .1349166, .0836838, .0663372, .144578, .0943146, .0689449, .1474112, .0852965, .0842373, .149623, .0815163, .0847453, .1407981, .0773548, .080038, .1452715, .0625124, .1682358, .1851961, .058445, .1605576, .1863502, .0498627, .1585384, .1854367, .0429617, .1639523, .1836909, .042975, .1726789, .1824038, .050032, .1785836, .1822789, .0590462, .1763247, .1837354, .060051, .1646347, .1504681, .0513349, .1660655, .1496676, .055571, .154768, .1426727, .0532206, .1562003, .1420073, .0572085, .1542733, .1052969, .0515424, .1606836, .1061457, .0424895, .1519346, .1063526, .0480523, .1468216, .1052481, .0542837, .148457, .1049916, .0523717, .1576678, .1199708, .0455319, .1547902, .1188236, .0538816, .1463331, .1367987, .073945, .1348155, .1839605, .0756329, .1363938, .1806855, .0838743, .1157165, .1776271, .0801575, .0728802, .1627368, .0804221, .0748628, .1543416, .0851639, .0796651, .1511031, .089981, .0859943, .1554469, .0949754, .075306, .1592583, .0864756, .0743638, .1684456, .1098985, .0480539, .1577189, .1054192, .0223705, .1591108, .0945934, .0416037, .1551832, .1015603, .0203815, .1424743, .1013342, .0465148, .1407375, .1085883, .0487847, .1437116, .1177488, .0200952, .1509294, .11271, .0212078, .1586196, .0996056, .0180416, .1527344, .1125594, .016705, .1394582, .12, -.0113084, .1745045, .1143869, -.0023083, .1760571, .1050098, -7881e-7, .175667, .0988041, -.0099135, .1751096, .10196, -.0103919, .1584356, .1101685, -.0137486, .155161, .118006, -.0107266, .1581091, .0998664, -.0213546, .1824954, .1083619, -.0269963, .1833238, .117096, -.0230025, .1841754, .1139577, -.008886, .207061, .1069685, .0019856, .1967266, .0970029, -.0052234, .2041857, .1041409, -.0116281, .211684, .1134242, .0087807, .2037319, .1023992, .0088502, .1991714, .1004852, .0140502, .2074375, .1079177, .0157639, .212053, .1147402, .0140379, .1904368, .1076215, .0109855, .190087, .1036765, .0175106, .1877855, .1119239, .0244887, .1886065, .1118255, .0091104, .1790601, .1095458, .0056807, .1834549, .0810358, .0947755, .1022067, .0768127, .094498, .1089311, .0763098, .0925594, .1011864, .1088525, .045571, .1145907, .0970942, .0642066, .1181054, .0900223, .0618871, .1203806, .0906027, .0381044, .1202301, .0982602, .0111541, .1105703, .1059078, .0407554, .1065283, .1045518, .0304419, .1244924, .1034403, .014027, .1043693, .1145458, .0050728, .1099776, .1036152, .0026805, .1152574, .1103134, .0096137, .102188, .1025673, -.0277348, .0855134, .0975745, -.0260306, .0919093, .0909174, -.0257715, .0858857, .0975701, -.0210214, .0810414, .0876713, -.0510847, .0756432, .0881421, .0507485, .2471597, .08306, .0578801, .2577089, .0707907, .0587953, .2638125, .0585215, .052958, .261895, .0525475, .0444657, .2544444, .0581225, .0363665, .242503, .0707907, .0357407, .2364269, .08306, .041578, .2383444, .0993082, .0244587, .2694425, .0949655, .029276, .2828684, .0811521, .0326181, .28801, .0661236, .0279232, .2850634, .0825205, .002221, .2625942, .0956796, .008066, .2650027, .0996926, -.0365184, .3119487, .0754113, -.0056963, .3042266, .0708471, -.0120845, .2959294, .0792282, -.0442235, .308808, .0920182, -.0515281, .3366653, .0868274, -.0374632, .3278585, .0761234, -.041789, .3230079, .0913263, -.0533626, .3140664, .0900064, -.0659263, .3431826, .0829416, -.0545682, .3460863, .0749925, -.0598875, .3448552, .0794127, -.0684633, .3397833, .0766733, -.0655724, .3689102, .0789426, -.0681328, .3687057, .0865664, .0161204, .2664104, .0761318, .0197773, .2681277, .0674595, .0131201, .268988, .0705015, .0031046, .2673305, .0839389, .0029241, .2656477, .0917173, .0088344, .2905319, .0873661, .0171982, .2895857, .0710157, .0037032, .2919939, .0786054, -.0019877, .292463, .0878185, 2959e-7, .2918124, .0797654, .017623, .3203144, .0924633, .0170116, .2471023, .0875034, .0182552, .256094, .081119, .0149701, .2476887, .1066618, -.0174402, .2588504, .1034679, -.0230857, .2712046, .0911434, -.0214009, .2739184, .0818413, -.0172902, .2644882, .082035, -.0200614, .2538219, .089127, -.0476814, .248739, .1017355, -.0199499, .2490645, .1064749, -.0513944, .2656635, .0734382, -.0695183, .2633468, .1005033, -.0535865, .2533774, .0953147, -.0856289, .2770496, .0909979, -.079801, .2856195, .0804743, -.0760875, .2869672, .0685288, -.0906213, .2867191, .0794469, -.0877865, .2646354, .0901741, -.0891828, .2677108, .0823621, -.113907, .3000093, .0797572, -.1071386, .3046692, .0719019, -.1035492, .3050209, .0654549, -.1163092, .2941912, .0777552, -.1187578, .2945501, .0664403, -.1308996, .3336666, .0636616, -.126419, .3352946, .0614199, -.130867, .3323936, .1017994, -.0111072, .2331005, .0943935, -.0117598, .2274455, .1009639, -.0104773, .2244543, .1118782, -.035601, .2265992, .102987, -.0300365, .237904, .0947161, -.0120572, .2334706, .1076726, -.0442103, .2149596, .1025208, -.0793727, .2274217, .0916911, -.0794172, .2298973, .0828558, -.0792914, .2235398, .0831016, -.0755963, .2126892, .0904175, -.0804925, .205528, .1032885, -.0906112, .2178457, .0985226, -.0898452, .208659, .0891533, -.1199109, .2204895, .089068, -.1131298, .2304689, .0820764, -.1101264, .2320901, .0755961, -.110292, .2277781, .0761174, -.1164021, .2184247, .0783746, -.1396505, .2432753, .0756834, -.1361656, .2466107, .0733412, -.1390634, .2422032, .1025737, -.021898, .165848, .0876854, -.01979, .1697641, .0880747, -.0283371, .1577175, .0993136, -.0279943, .1575932, .1086776, -.0449846, .178205, .103559, -.0418479, .1887144, .0917844, -.0410356, .1914359, .0822204, -.0431594, .1843202, .0820688, -.0466201, .1727255, .0914439, -.0488117, .1653829, .1047655, -.056222, .1689644, .1083612, -.0766402, .1776161, .1029789, -.0777984, .1893614, .0911946, -.0765078, .1919026, .0806061, -.0722847, .1854136, .0808876, -.0704742, .1711859, .0903045, -.0701976, .1642493, .0937172, -.1102215, .1651523, .0761517, -.1358314, .1668834, .0617295, -.1284119, .1654366, .0791291, -.1010942, .1544946, .0892401, -.1058064, .1558434, .0726175, -.1444344, .1596333, .0640539, -.1389891, .1693005, .0573351, -.1362889, .157292, .0651751, -.1419186, .1516075, .047663, -.1677347, .1697048, .0479143, -.166187, .1733836, .0724652, -.1160661, .2839163, .0668786, -.1132886, .2842881, .0667033, -.1191157, .2808923, .0664685, -.1410497, .3175496, .0652533, -.1305386, .3200907, .0571155, -.1289283, .3182462, .0566198, -.1419537, .3153041, .0595892, -.1382271, .3630358, .0555125, -.1258589, .3591996, .0452179, -.1325726, .3587253, .0500329, -.1424472, .362159, .0476433, -.1193371, .4087437, .0481421, -.1105437, .4022428, .0395534, -.1099588, .4001153, .0377458, -.1203328, .407187, .042624, -.0754765, .4372581, .036421, -.0745593, .4307151, .0286346, -.0749824, .4375128, .0353298, -.0838297, .4438898, .0362866, -.0369274, .4553992, .0346942, -.0382508, .4439458, .0259372, -.0361301, .4488358, .0287614, -.0402674, .4564491, .0339382, -3048e-7, .448801, .0279739, -.0022115, .4445507, .0238659, -.0017775, .4516501, .028669, -1606e-7, .4563564, .0254869, .0309324, .4424644, .0266288, .0273009, .4367992, .0213938, .0260244, .4355433, .0192803, .0298357, .4421707, .0246509, .0425288, .4184195, .018549, .0420609, .4208131, .0211613, .0466387, .4238197, .0159051, .0473212, .4064241, .0771694, -.139511, .2263286, .0722804, -.139525, .2251633, .0747829, -.1441328, .2241075, .0659584, -.1649567, .2835118, .061347, -.155773, .2853379, .0563441, -.1643336, .2794788, .0546143, -.1644402, .3334993, .0518236, -.1582078, .3322195, .0423824, -.1600429, .3301958, .0438934, -.1696043, .3314448, .0506492, -.1701384, .3331119, .0441251, -.150341, .3767876, .0343035, -.1494969, .3730549, .0378807, -.1581062, .3797097, .0346931, -.1310775, .4218716, .031554, -.1233984, .417226, .0262044, -.1294203, .4204245, .0297238, -.0903066, .4561011, .0281343, -.0874083, .4499618, .0228511, -.0889925, .455394, .0209263, -.0527745, .4683954, .076213, .0334928, .0815721, .070424, .0300025, .0827676, .0718126, .0309386, .073312, .0962138, .0056078, .0754104, .0907469, .0055587, .0868519, .0820867, .0020896, .0774876, .0892119, .0014526, .071115, .1033721, -.0263958, .0917555, .0975163, -.0190989, .0992192, .0871852, -.0224833, .097809, .0920514, -.0312234, .0879888, .1033818, -.0311112, .123255, .0918664, -.0295519, .1243117, .0876171, -.0347678, .119686, .090218, -.0409205, .1142294, .0977106, -.0433769, .1120509, .103844, -.0477115, .1200749, .1034859, -.0556796, .129737, .0983954, -.0544419, .1364395, .0905372, -.0535108, .1364488, .0858027, -.0525647, .1246715, .0950016, -.0558176, .1176805, .1004731, -.0797953, .1236694, .0906816, -.0845917, .1301903, .0826706, -.074479, .1224473, .0968665, -.0723539, .1148467, .0991036, -.0810809, .1021189, .0906369, -.0928295, .1003987, .0823289, -.0823231, .1043294, .0907848, -.074921, .1045471, .0988788, -.0698837, .0935019, .0931406, -.072378, .0826567, .0842216, -.0702355, .0902818, .0907575, -.0692155, .0984143, .0989811, -.0545518, .096494, .0915661, -.0510439, .0940431, .0862714, -.0565334, .098548, .0938641, -.0629645, .101571, .0947392, -.0563352, .1102182, .0907319, -.061011, .1095117, .0739675, -.0937546, .0837053, .067454, -.0953758, .0838266, .070811, -.0971088, .0776753, .0857178, -.1184636, .0923758, .0808396, -.1138326, .0982917, .0718949, -.1136694, .0975932, .0678283, -.1181371, .0909789, .0727065, -.1227681, .085063, .0816512, -.1229314, .0857615, .0757578, -.1367165, .1144456, .0716631, -.1288714, .1156742, .0637049, -.1273096, .1118393, .0598413, -.1335928, .1067758, .063936, -.1414379, .1055472, .0718942, -.1429997, .1093821, .0587158, -.138289, .1371184, .0463407, -.1296274, .1426219, .0463755, -.1386222, .1313963, .0546061, -.1436091, .1353314, .0504377, -.130934, .1451152, .046652, -.1339343, .145586 ],
          f: [ 1, 8, 0, 5, 9, 4, 2, 10, 1, 3, 11, 2, 9, 12, 3, 6, 13, 5, 7, 14, 6, 8, 15, 7, 10, 16, 8, 10, 18, 17, 12, 18, 11, 9, 19, 12, 13, 20, 9, 13, 22, 21, 15, 22, 14, 8, 23, 15, 17, 24, 16, 18, 25, 17, 19, 26, 18, 19, 28, 27, 21, 28, 20, 22, 29, 21, 23, 30, 22, 23, 24, 31, 25, 32, 24, 26, 33, 25, 27, 34, 26, 28, 35, 27, 29, 36, 28, 30, 37, 29, 31, 38, 30, 24, 39, 31, 33, 40, 32, 34, 41, 33, 35, 41, 34, 37, 42, 36, 38, 43, 37, 39, 43, 38, 2, 1, 0, 43, 40, 42, 52, 46, 45, 44, 47, 46, 44, 50, 49, 45, 54, 53, 46, 55, 54, 47, 56, 55, 48, 56, 47, 49, 57, 48, 50, 59, 58, 51, 60, 59, 52, 60, 51, 45, 61, 52, 53, 63, 62, 55, 64, 63, 55, 65, 64, 57, 66, 56, 58, 67, 57, 58, 69, 68, 58, 70, 69, 59, 71, 70, 61, 72, 60, 53, 73, 61, 62, 75, 74, 64, 76, 63, 67, 78, 77, 68, 78, 67, 69, 79, 68, 70, 80, 69, 71, 81, 70, 72, 83, 82, 72, 84, 83, 73, 74, 84, 65, 85, 64, 65, 87, 86, 66, 77, 87, 81, 89, 88, 81, 90, 89, 83, 91, 82, 84, 92, 83, 74, 94, 93, 76, 94, 75, 85, 95, 76, 77, 97, 96, 79, 97, 78, 80, 98, 79, 88, 99, 80, 89, 100, 88, 90, 101, 89, 90, 103, 102, 91, 104, 103, 92, 105, 104, 84, 93, 105, 94, 106, 93, 86, 107, 85, 86, 109, 108, 87, 96, 109, 99, 110, 98, 100, 111, 99, 101, 112, 100, 102, 113, 101, 102, 115, 114, 103, 116, 115, 104, 117, 116, 105, 106, 117, 94, 118, 106, 95, 119, 94, 107, 120, 95, 108, 121, 107, 108, 123, 122, 109, 124, 123, 96, 125, 124, 97, 126, 125, 111, 126, 110, 112, 127, 111, 113, 128, 112, 114, 129, 113, 114, 131, 130, 115, 132, 131, 116, 133, 132, 117, 118, 133, 118, 135, 134, 119, 136, 135, 120, 137, 136, 122, 137, 121, 122, 139, 138, 124, 139, 123, 125, 140, 124, 126, 141, 125, 127, 142, 126, 128, 143, 127, 129, 144, 128, 130, 145, 129, 130, 147, 146, 131, 148, 147, 132, 149, 148, 133, 134, 149, 135, 151, 150, 136, 152, 151, 137, 153, 152, 139, 153, 138, 140, 154, 139, 141, 155, 140, 142, 156, 141, 143, 158, 157, 144, 159, 158, 145, 160, 159, 147, 160, 146, 148, 161, 147, 149, 162, 148, 149, 134, 163, 150, 164, 134, 151, 165, 150, 151, 167, 166, 152, 168, 167, 154, 168, 153, 155, 169, 154, 155, 171, 170, 156, 172, 171, 142, 157, 172, 158, 174, 173, 159, 175, 174, 161, 175, 160, 162, 176, 161, 163, 177, 162, 173, 178, 157, 174, 179, 173, 175, 180, 174, 175, 182, 181, 176, 183, 182, 177, 184, 183, 164, 184, 163, 164, 186, 185, 165, 187, 186, 166, 188, 187, 167, 189, 188, 169, 189, 168, 170, 190, 169, 171, 191, 170, 172, 192, 171, 178, 193, 172, 180, 194, 179, 181, 195, 180, 181, 197, 196, 182, 198, 197, 183, 184, 198, 185, 200, 199, 186, 201, 200, 187, 188, 201, 192, 202, 191, 193, 203, 192, 193, 205, 204, 194, 206, 205, 195, 207, 206, 197, 207, 196, 198, 208, 197, 184, 209, 198, 185, 209, 184, 190, 210, 189, 202, 211, 190, 205, 213, 212, 206, 214, 213, 208, 214, 207, 209, 215, 208, 209, 199, 216, 200, 218, 217, 210, 219, 218, 211, 219, 210, 202, 219, 211, 203, 220, 202, 203, 204, 221, 213, 223, 222, 215, 223, 214, 216, 224, 215, 199, 217, 225, 218, 227, 226, 220, 228, 219, 221, 228, 220, 212, 229, 204, 222, 230, 212, 223, 231, 222, 223, 232, 231, 224, 233, 232, 216, 225, 233, 226, 234, 217, 227, 235, 226, 228, 237, 236, 221, 229, 237, 230, 239, 238, 231, 240, 239, 232, 240, 231, 233, 240, 232, 225, 241, 233, 225, 234, 242, 238, 243, 229, 239, 244, 238, 239, 245, 244, 241, 242, 246, 242, 248, 247, 235, 249, 248, 235, 250, 249, 237, 250, 236, 243, 251, 237, 244, 253, 252, 246, 253, 245, 242, 254, 246, 248, 255, 247, 249, 257, 256, 251, 257, 250, 251, 259, 258, 252, 260, 259, 254, 260, 253, 247, 261, 254, 257, 263, 256, 257, 264, 263, 258, 265, 264, 259, 265, 258, 260, 266, 259, 260, 268, 267, 261, 262, 268, 263, 269, 262, 264, 265, 270, 267, 271, 266, 267, 272, 271, 270, 274, 269, 270, 275, 274, 271, 276, 275, 272, 276, 271, 269, 273, 272, 278, 287, 279, 278, 280, 287, 277, 283, 282, 279, 286, 285, 282, 288, 281, 282, 290, 289, 282, 291, 290, 284, 291, 283, 279, 293, 284, 285, 295, 294, 286, 296, 295, 281, 296, 280, 288, 297, 281, 289, 298, 288, 289, 300, 299, 290, 301, 300, 292, 301, 291, 293, 302, 292, 285, 303, 293, 294, 305, 304, 295, 306, 305, 296, 307, 306, 297, 307, 296, 298, 308, 297, 299, 309, 298, 299, 311, 310, 300, 312, 311, 301, 313, 312, 302, 313, 301, 303, 314, 302, 294, 315, 303, 306, 317, 316, 308, 317, 307, 309, 318, 308, 314, 319, 313, 305, 320, 304, 316, 321, 305, 317, 322, 316, 317, 324, 323, 318, 325, 324, 309, 326, 325, 310, 327, 326, 311, 328, 327, 319, 328, 312, 315, 329, 314, 304, 330, 315, 321, 331, 320, 322, 332, 321, 323, 333, 322, 323, 335, 334, 324, 336, 335, 325, 337, 336, 327, 337, 326, 319, 329, 338, 334, 339, 333, 334, 341, 340, 335, 336, 341, 338, 329, 342, 332, 343, 331, 339, 344, 332, 336, 346, 345, 327, 346, 337, 328, 347, 327, 342, 348, 328, 329, 350, 349, 330, 343, 350, 344, 351, 343, 339, 352, 344, 340, 353, 339, 340, 355, 354, 341, 356, 355, 345, 357, 356, 347, 357, 346, 352, 358, 351, 353, 359, 352, 354, 360, 353, 354, 361, 360, 356, 362, 361, 347, 362, 357, 348, 363, 347, 342, 363, 348, 349, 358, 364, 365, 372, 371, 365, 373, 372, 367, 374, 366, 367, 377, 376, 368, 378, 377, 370, 379, 369, 365, 380, 370, 371, 372, 381, 376, 383, 382, 377, 378, 383, 371, 384, 380, 372, 386, 385, 374, 386, 373, 375, 387, 374, 382, 388, 375, 379, 389, 378, 384, 390, 379, 366, 365, 369, 389, 390, 387, 391, 395, 394, 393, 396, 392, 393, 397, 396, 393, 398, 397, 391, 398, 393, 394, 401, 400, 396, 401, 395, 396, 403, 402, 397, 404, 403, 399, 404, 398, 394, 405, 399, 400, 407, 406, 400, 408, 407, 402, 408, 401, 402, 411, 410, 403, 412, 411, 405, 412, 404, 400, 413, 405, 407, 414, 406, 408, 409, 415, 411, 416, 410, 412, 417, 411, 412, 419, 418, 413, 414, 419, 392, 391, 393, 420, 429, 428, 421, 430, 429, 423, 430, 422, 424, 431, 423, 425, 432, 424, 426, 433, 425, 426, 435, 434, 427, 428, 435, 433, 437, 436, 435, 437, 434, 428, 438, 435, 429, 439, 428, 430, 440, 429, 431, 442, 441, 432, 443, 442, 436, 444, 443, 438, 444, 437, 428, 445, 438, 441, 446, 430, 440, 447, 439, 446, 447, 440, 442, 449, 448, 444, 449, 443, 439, 449, 445, 446, 450, 447, 449, 447, 450, 424, 422, 420, 451, 452, 459, 456, 460, 455, 457, 461, 456, 457, 463, 462, 458, 459, 463, 454, 464, 453, 460, 465, 454, 464, 467, 466, 465, 467, 464, 460, 467, 465, 461, 468, 460, 462, 468, 461, 463, 466, 469, 467, 470, 466, 467, 471, 470, 466, 470, 469, 457, 455, 453, 472, 478, 477, 473, 479, 478, 474, 479, 473, 475, 480, 474, 476, 482, 475, 476, 484, 483, 472, 477, 484, 479, 485, 478, 479, 486, 485, 480, 481, 486, 482, 488, 487, 484, 488, 483, 477, 489, 484, 485, 491, 490, 486, 491, 485, 481, 492, 486, 487, 492, 481, 488, 493, 487, 488, 494, 493, 489, 490, 494, 491, 496, 490, 492, 497, 496, 494, 497, 493, 490, 495, 494, 475, 473, 472, 498, 504, 503, 499, 505, 504, 500, 505, 499, 501, 506, 500, 502, 508, 501, 502, 510, 509, 498, 503, 510, 504, 511, 503, 505, 512, 504, 505, 506, 513, 507, 515, 514, 508, 516, 515, 510, 516, 509, 503, 517, 510, 506, 514, 518, 515, 520, 519, 517, 520, 516, 511, 520, 517, 512, 522, 521, 514, 523, 518, 519, 523, 514, 520, 524, 519, 520, 521, 524, 522, 525, 521, 523, 526, 525, 521, 525, 524, 527, 532, 531, 528, 533, 532, 529, 533, 528, 530, 535, 529, 530, 537, 536, 527, 531, 537, 531, 532, 538, 536, 539, 535, 536, 538, 539, 532, 541, 538, 533, 540, 532, 534, 541, 540, 538, 541, 539, 530, 529, 528, 547, 550, 549, 543, 551, 542, 544, 552, 543, 544, 554, 553, 545, 555, 554, 546, 548, 555, 551, 557, 556, 552, 558, 557, 554, 558, 553, 555, 559, 554, 548, 560, 555, 549, 561, 548, 549, 563, 562, 550, 556, 563, 562, 564, 561, 563, 556, 565, 557, 566, 556, 558, 567, 557, 559, 568, 567, 564, 569, 568, 556, 566, 565, 547, 546, 544, 567, 568, 566, 570, 573, 572, 570, 571, 575, 572, 576, 571, 572, 579, 578, 573, 580, 579, 574, 580, 573, 575, 582, 574, 575, 584, 583, 571, 576, 584, 579, 585, 578, 579, 587, 586, 580, 588, 587, 581, 588, 580, 582, 590, 589, 583, 591, 590, 584, 576, 591, 577, 593, 592, 586, 593, 585, 587, 594, 586, 581, 596, 595, 590, 596, 589, 591, 597, 590, 592, 599, 598, 594, 599, 593, 587, 600, 594, 588, 600, 587, 595, 602, 601, 597, 602, 596, 591, 602, 597, 592, 598, 591, 600, 603, 599, 601, 603, 600, 598, 603, 602, 604, 607, 606, 604, 605, 608, 606, 610, 605, 606, 612, 611, 606, 613, 612, 607, 616, 615, 608, 617, 616, 608, 609, 617, 610, 619, 609, 616, 617, 620, 611, 621, 610, 612, 621, 611, 613, 622, 612, 613, 623, 622, 615, 620, 623, 618, 627, 617, 621, 625, 624, 622, 625, 621, 623, 627, 626, 626, 628, 625, 624, 628, 627, 630, 633, 632, 630, 635, 634, 629, 636, 635, 631, 636, 629, 632, 633, 637, 634, 641, 630, 637, 639, 631, 633, 641, 640, 638, 641, 634, 636, 644, 635, 636, 639, 644, 633, 640, 637, 638, 643, 641, 642, 645, 639, 645, 643, 644, 646, 650, 649, 647, 651, 650, 648, 652, 647, 646, 649, 654, 653, 656, 655, 653, 657, 656, 654, 658, 657, 654, 649, 658, 649, 660, 659, 650, 661, 660, 651, 662, 661, 652, 655, 662, 657, 663, 656, 658, 664, 657, 649, 665, 658, 661, 666, 660, 661, 668, 667, 662, 669, 668, 655, 670, 669, 663, 671, 670, 665, 671, 664, 659, 672, 665, 666, 667, 673, 673, 675, 674, 668, 675, 667, 669, 676, 668, 670, 676, 669, 670, 678, 677, 672, 674, 678, 675, 679, 674, 676, 680, 675, 677, 680, 676, 678, 679, 680, 682, 684, 681, 682, 685, 684, 683, 686, 685, 681, 687, 683, 685, 689, 684, 686, 691, 690, 687, 688, 691, 689, 693, 692, 690, 694, 693, 691, 694, 690, 688, 695, 691, 693, 696, 692, 694, 697, 693, 694, 698, 700, 694, 695, 698, 695, 699, 698, 699, 700, 698, 701, 703, 702, 701, 705, 704, 702, 707, 706, 702, 708, 707, 703, 709, 708, 704, 710, 703, 704, 712, 711, 704, 713, 712, 702, 715, 705, 707, 716, 706, 708, 717, 707, 709, 718, 708, 710, 719, 709, 711, 720, 710, 712, 721, 711, 713, 722, 712, 714, 723, 713, 715, 724, 714, 706, 725, 715, 717, 726, 716, 718, 726, 717, 720, 728, 727, 722, 728, 721, 723, 728, 722, 724, 729, 723, 725, 726, 729, 727, 730, 726, 729, 730, 728, 731, 733, 732, 731, 735, 734, 732, 737, 736, 734, 737, 733, 734, 739, 738, 732, 739, 735, 737, 740, 736, 737, 742, 741, 739, 742, 738, 739, 740, 743, 741, 744, 740, 743, 744, 742, 745, 750, 749, 746, 751, 750, 746, 752, 751, 748, 753, 747, 745, 749, 748, 750, 755, 749, 751, 756, 750, 751, 758, 757, 752, 759, 758, 753, 760, 759, 754, 761, 760, 756, 762, 755, 757, 763, 756, 758, 764, 757, 759, 765, 758, 759, 760, 766, 761, 762, 767, 767, 768, 760, 763, 769, 762, 764, 770, 763, 765, 771, 764, 766, 772, 765, 766, 773, 772, 768, 774, 773, 767, 769, 774, 773, 776, 772, 774, 769, 777, 770, 778, 769, 771, 780, 779, 776, 781, 780, 769, 778, 777, 746, 745, 748, 779, 780, 781, 783, 785, 782, 783, 787, 786, 782, 788, 784, 785, 790, 789, 786, 791, 790, 787, 792, 791, 788, 789, 792, 790, 793, 789, 791, 794, 790, 792, 796, 791, 792, 798, 797, 792, 799, 798, 789, 793, 799, 794, 800, 793, 795, 801, 794, 796, 801, 795, 797, 803, 802, 799, 800, 803, 801, 812, 800, 802, 805, 801, 802, 810, 806, 800, 811, 803, 804, 807, 812, 805, 809, 808, 809, 813, 808, 810, 814, 809, 811, 814, 810, 812, 813, 815, 815, 813, 814, 817, 823, 816, 818, 823, 817, 819, 826, 824, 820, 825, 826, 822, 825, 821, 816, 825, 822, 823, 826, 825, 818, 817, 821, 831, 832, 830, 831, 827, 833, 828, 834, 827, 827, 834, 833, 831, 830, 828, 835, 840, 839, 836, 841, 840, 836, 837, 843, 838, 842, 837, 837, 842, 843, 842, 845, 844, 838, 846, 845, 839, 847, 846, 840, 848, 847, 843, 848, 841, 842, 844, 843, 845, 850, 844, 846, 851, 845, 846, 847, 851, 848, 849, 852, 850, 855, 854, 847, 856, 851, 852, 857, 847, 852, 859, 858, 849, 860, 859, 853, 854, 860, 856, 861, 855, 856, 863, 862, 857, 858, 863, 861, 864, 854, 862, 864, 861, 863, 865, 862, 858, 867, 866, 860, 867, 859, 854, 867, 860, 865, 869, 864, 865, 870, 869, 867, 871, 866, 864, 868, 867, 868, 873, 872, 870, 873, 869, 871, 874, 870, 868, 875, 871, 874, 876, 873, 875, 877, 874, 872, 876, 877, 878, 882, 881, 878, 879, 882, 880, 883, 879, 880, 881, 885, 883, 886, 879, 885, 881, 887, 881, 889, 888, 882, 886, 889, 887, 890, 884, 881, 888, 887, 889, 891, 888, 886, 892, 889, 886, 893, 892, 890, 894, 893, 890, 891, 894, 893, 895, 892, 894, 895, 893, 880, 879, 878, 896, 905, 904, 897, 906, 905, 898, 899, 906, 902, 907, 901, 903, 908, 902, 903, 904, 909, 905, 910, 904, 899, 912, 911, 900, 913, 912, 907, 908, 913, 906, 914, 905, 906, 911, 914, 913, 916, 915, 909, 916, 908, 910, 917, 909, 914, 918, 910, 911, 919, 914, 911, 920, 919, 915, 921, 920, 916, 917, 921, 920, 923, 919, 921, 923, 920, 917, 922, 923, 898, 897, 896, 925, 929, 924, 925, 931, 930, 926, 932, 931, 926, 927, 932, 931, 934, 930, 932, 934, 931, 927, 934, 932, 928, 934, 927, 928, 926, 925, 935, 939, 938, 935, 940, 939, 936, 941, 940, 937, 942, 936, 935, 944, 937, 939, 945, 938, 940, 946, 939, 941, 942, 947, 946, 948, 945, 940, 949, 946, 940, 947, 950, 942, 952, 951, 943, 953, 952, 945, 953, 944, 949, 954, 948, 950, 955, 949, 947, 951, 956, 952, 958, 957, 948, 958, 953, 955, 960, 959, 951, 960, 956, 957, 961, 951, 958, 959, 961, 936, 935, 937, 962, 967, 966, 965, 968, 964, 965, 966, 968, 962, 970, 969, 963, 971, 970, 964, 972, 971, 966, 973, 968, 967, 974, 966, 967, 969, 975, 975, 976, 974, 969, 976, 975, 970, 978, 977, 971, 979, 978, 972, 980, 979, 974, 980, 973, 976, 982, 981, 978, 982, 977, 979, 983, 978, 980, 981, 983, 964, 963, 962, 981, 982, 983, 984, 989, 988, 985, 990, 989, 987, 991, 986, 987, 994, 993, 984, 988, 994, 989, 995, 988, 990, 997, 996, 991, 998, 997, 993, 998, 992, 994, 999, 993, 988, 1e3, 994, 989, 1001, 995, 996, 1002, 989, 996, 997, 1003, 998, 999, 1004, 995, 1005, 1e3, 1002, 1006, 1001, 1003, 1007, 1002, 1003, 1008, 1007, 997, 1004, 1008, 1005, 1009, 999, 1008, 1010, 1007, 1004, 1010, 1008, 1009, 1011, 1004, 1005, 1010, 1011, 984, 987, 986, 1013, 1015, 1012, 1013, 1017, 1016, 1012, 1017, 1014, 1015, 1020, 1019, 1017, 1021, 1016, 1018, 1019, 1022, 1020, 1023, 1019, 1021, 1025, 1024, 1022, 1026, 1025, 1019, 1026, 1022, 1023, 1028, 1027, 1025, 1029, 1024, 1026, 1030, 1025, 1028, 1032, 1031, 1029, 1032, 1028, 1030, 1033, 1029, 1027, 1031, 1034, 1031, 1036, 1035, 1032, 1037, 1036, 1034, 1038, 1033, 1031, 1035, 1034, 1036, 1039, 1035, 1037, 1040, 1036, 1037, 1041, 1040, 1038, 1042, 1041, 1039, 1043, 1045, 1041, 1044, 1040, 1042, 1045, 1041, 1044, 1046, 1043, 1048, 1050, 1047, 1048, 1051, 1050, 1049, 1052, 1051, 1047, 1052, 1049, 1051, 1054, 1050, 1052, 1057, 1056, 1052, 1053, 1057, 1053, 1059, 1058, 1055, 1060, 1059, 1057, 1060, 1056, 1053, 1058, 1057, 1059, 1061, 1058, 1060, 1063, 1062, 1061, 1065, 1064, 1063, 1065, 1062, 1061, 1066, 1063, 1065, 1067, 1064, 1066, 1067, 1065, 1069, 1071, 1068, 1069, 1072, 1071, 1069, 1073, 1072, 1070, 1074, 1073, 1068, 1074, 1070, 1072, 1075, 1071, 1073, 1076, 1072, 1073, 1077, 1076, 1074, 1078, 1077, 1074, 1075, 1078, 1075, 1080, 1079, 1075, 1081, 1080, 1077, 1082, 1076, 1078, 1084, 1077, 1080, 1085, 1079, 1082, 1086, 1081, 1083, 1087, 1082, 1083, 1088, 1087, 1084, 1089, 1088, 1085, 1091, 1090, 1086, 1091, 1080, 1087, 1091, 1086, 1088, 1092, 1087, 1089, 1093, 1088, 1089, 1090, 1093, 1091, 1094, 1090, 1092, 1095, 1091, 1093, 1096, 1092, 1090, 1097, 1093, 1095, 1098, 1094, 1096, 1099, 1095, 1097, 1100, 1096, 1094, 1101, 1097, 1099, 1103, 1098, 1099, 1104, 1103, 1100, 1105, 1104, 1098, 1102, 1101, 1103, 1107, 1102, 1104, 1107, 1106, 1102, 1107, 1105, 1109, 1111, 1108, 1109, 1113, 1112, 1109, 1114, 1113, 1110, 1115, 1114, 1108, 1115, 1110, 1112, 1117, 1111, 1113, 1118, 1112, 1113, 1120, 1119, 1114, 1121, 1120, 1115, 1122, 1121, 1116, 1117, 1122, 1117, 1124, 1123, 1119, 1124, 1118, 1120, 1125, 1119, 1121, 1125, 1120, 1121, 1127, 1126, 1122, 1123, 1127, 1124, 1126, 1123, 1128, 1131, 1130, 1129, 1134, 1133, 1130, 1136, 1129, 1130, 1138, 1137, 1131, 1139, 1138, 1132, 1139, 1131, 1132, 1142, 1141, 1133, 1143, 1142, 1133, 1134, 1143, 1137, 1144, 1136, 1137, 1138, 1145, 1141, 1146, 1140, 1142, 1147, 1141, 1142, 1143, 1148, 1135, 1150, 1149, 1145, 1150, 1144, 1138, 1151, 1145, 1139, 1152, 1138, 1139, 1146, 1152, 1147, 1154, 1153, 1143, 1154, 1148, 1134, 1155, 1143, 1149, 1156, 1159, 1151, 1156, 1150, 1152, 1157, 1151, 1152, 1158, 1157, 1154, 1158, 1153, 1155, 1159, 1154, 1149, 1159, 1155, 1159, 1160, 1158, 1161, 1164, 1163, 1161, 1165, 1164, 1161, 1162, 1166, 1163, 1167, 1162, 1163, 1170, 1169, 1164, 1171, 1170, 1164, 1172, 1171, 1166, 1173, 1165, 1166, 1176, 1175, 1162, 1167, 1176, 1175, 1177, 1174, 1167, 1179, 1178, 1169, 1180, 1179, 1171, 1180, 1170, 1172, 1181, 1171, 1172, 1182, 1181, 1173, 1177, 1182, 1176, 1183, 1175, 1167, 1178, 1176, 1178, 1184, 1186, 1180, 1184, 1179, 1181, 1185, 1180, 1181, 1182, 1185, 1183, 1182, 1177, 1178, 1186, 1183, 1185, 1187, 1184, 1186, 1187, 1182, 1190, 1188, 1196, 1189, 1192, 1188, 1196, 1194, 1190, 1192, 1197, 1188, 1189, 1193, 1198, 1194, 1195, 1199, 1196, 1191, 1200, 1191, 1197, 1201, 1198, 1202, 1192, 1194, 1199, 1203, 1200, 1205, 1195, 1203, 1204, 1198, 1201, 1204, 1205, 1207, 1210, 1206, 1207, 1211, 1210, 1207, 1212, 1211, 1208, 1213, 1212, 1206, 1214, 1208, 1211, 1216, 1210, 1212, 1218, 1211, 1209, 1220, 1219, 1215, 1221, 1220, 1216, 1222, 1221, 1217, 1218, 1222, 1213, 1223, 1212, 1214, 1224, 1213, 1209, 1225, 1214, 1220, 1227, 1226, 1222, 1227, 1221, 1218, 1228, 1222, 1223, 1229, 1218, 1224, 1230, 1223, 1224, 1232, 1231, 1225, 1219, 1232, 1219, 1226, 1233, 1219, 1233, 1232, 1226, 1234, 1233, 1227, 1235, 1226, 1228, 1235, 1227, 1228, 1237, 1236, 1230, 1238, 1237, 1233, 1238, 1231, 1235, 1239, 1234, 1236, 1240, 1235, 1238, 1239, 1240, 1241, 1245, 1244, 1242, 1246, 1245, 1243, 1247, 1242, 1245, 1248, 1244, 1246, 1249, 1245, 1247, 1250, 1246, 1247, 1251, 1250, 1244, 1248, 1251, 1248, 1253, 1252, 1249, 1254, 1253, 1251, 1255, 1250, 1248, 1252, 1251, 1253, 1256, 1252, 1254, 1258, 1257, 1255, 1256, 1258, 1253, 1260, 1256, 1258, 1260, 1257, 1256, 1260, 1258, 1241, 1243, 1242, 1261, 1263, 1262, 1261, 1265, 1264, 1262, 1267, 1266, 1263, 1268, 1267, 1264, 1269, 1263, 1264, 1272, 1271, 1265, 1273, 1272, 1265, 1274, 1273, 1262, 1274, 1265, 1267, 1276, 1266, 1268, 1277, 1267, 1269, 1278, 1268, 1270, 1279, 1269, 1271, 1280, 1270, 1272, 1281, 1271, 1273, 1282, 1272, 1274, 1283, 1273, 1275, 1284, 1274, 1266, 1285, 1275, 1277, 1286, 1276, 1278, 1287, 1277, 1279, 1287, 1278, 1279, 1288, 1287, 1282, 1288, 1281, 1283, 1289, 1282, 1284, 1289, 1283, 1284, 1286, 1289, 1287, 1290, 1286, 1289, 1290, 1288, 1291, 1293, 1292, 1291, 1295, 1294, 1292, 1297, 1296, 1294, 1297, 1293, 1294, 1299, 1298, 1292, 1299, 1295, 1297, 1300, 1296, 1297, 1302, 1301, 1299, 1302, 1298, 1299, 1300, 1303, 1301, 1304, 1300, 1303, 1304, 1302, 1306, 1310, 1309, 1306, 1311, 1310, 1307, 1312, 1311, 1308, 1312, 1307, 1305, 1314, 1308, 1309, 1316, 1315, 1310, 1316, 1309, 1311, 1317, 1310, 1312, 1318, 1311, 1313, 1319, 1312, 1313, 1321, 1320, 1314, 1315, 1321, 1316, 1322, 1315, 1317, 1323, 1316, 1318, 1325, 1324, 1319, 1326, 1325, 1320, 1327, 1326, 1321, 1322, 1327, 1324, 1328, 1317, 1323, 1329, 1322, 1328, 1330, 1323, 1324, 1331, 1328, 1325, 1333, 1332, 1326, 1334, 1333, 1327, 1329, 1334, 1331, 1335, 1330, 1331, 1336, 1335, 1332, 1337, 1336, 1332, 1333, 1337, 1335, 1339, 1338, 1336, 1339, 1335, 1337, 1340, 1336, 1333, 1340, 1337, 1334, 1341, 1333, 1334, 1338, 1341, 1308, 1307, 1306, 1341, 1338, 1340, 1342, 1346, 1345, 1343, 1347, 1346, 1344, 1347, 1343, 1344, 1345, 1348, 1346, 1349, 1345, 1347, 1350, 1346, 1348, 1351, 1347, 1345, 1352, 1348, 1350, 1354, 1349, 1350, 1357, 1356, 1351, 1358, 1357, 1351, 1359, 1358, 1352, 1353, 1359, 1354, 1360, 1353, 1355, 1361, 1354, 1356, 1361, 1355, 1357, 1362, 1356, 1357, 1363, 1362, 1359, 1360, 1363, 1360, 1369, 1368, 1361, 1370, 1369, 1362, 1370, 1361, 1362, 1365, 1364, 1363, 1366, 1365, 1363, 1368, 1366, 1364, 1371, 1370, 1365, 1371, 1364, 1366, 1372, 1365, 1366, 1367, 1372, 1368, 1373, 1367, 1369, 1374, 1368, 1369, 1375, 1374, 1371, 1373, 1375, 1367, 1373, 1372, 1375, 1373, 1374, 1376, 1385, 1383, 1379, 1385, 1378, 1380, 1386, 1379, 1381, 1384, 1380, 1381, 1383, 1384, 1383, 1386, 1384, 1379, 1378, 1377, 1388, 1393, 1392, 1393, 1394, 1392, 1389, 1394, 1393, 1390, 1394, 1389, 1391, 1394, 1390, 1388, 1387, 1390, 1395, 1397, 1396, 1395, 1398, 1403, 1396, 1399, 1395, 1396, 1401, 1400, 1396, 1397, 1401, 1403, 1405, 1404, 1403, 1406, 1405, 1399, 1406, 1398, 1400, 1407, 1399, 1401, 1408, 1400, 1402, 1409, 1401, 1404, 1411, 1410, 1405, 1411, 1404, 1407, 1412, 1406, 1409, 1410, 1413, 1411, 1414, 1410, 1405, 1415, 1411, 1412, 1416, 1405, 1412, 1418, 1417, 1407, 1419, 1418, 1413, 1420, 1419, 1410, 1420, 1413, 1419, 1421, 1418, 1419, 1423, 1422, 1420, 1414, 1423, 1414, 1425, 1424, 1417, 1425, 1416, 1421, 1426, 1417, 1421, 1427, 1426, 1422, 1424, 1427, 1425, 1429, 1428, 1426, 1430, 1429, 1427, 1430, 1426, 1424, 1428, 1431, 1428, 1433, 1432, 1429, 1434, 1433, 1430, 1435, 1434, 1428, 1435, 1431, 1433, 1437, 1432, 1434, 1436, 1437, 1432, 1436, 1435, 1439, 1441, 1438, 1439, 1443, 1442, 1439, 1444, 1443, 1439, 1445, 1444, 1443, 1447, 1442, 1443, 1444, 1447, 1446, 1448, 1440, 1447, 1450, 1449, 1444, 1445, 1450, 1441, 1451, 1446, 1450, 1452, 1449, 1445, 1454, 1450, 1448, 1454, 1445, 1451, 1452, 1455, 1453, 1456, 1452, 1452, 1456, 1455, 1458, 1465, 1457, 1458, 1467, 1466, 1459, 1468, 1467, 1460, 1461, 1468, 1464, 1469, 1463, 1457, 1470, 1464, 1465, 1466, 1471, 1461, 1472, 1468, 1462, 1473, 1461, 1469, 1474, 1462, 1466, 1476, 1475, 1472, 1476, 1467, 1473, 1477, 1472, 1474, 1477, 1473, 1470, 1471, 1478, 1475, 1479, 1471, 1477, 1480, 1476, 1474, 1481, 1477, 1478, 1479, 1482, 1475, 1484, 1479, 1480, 1483, 1475, 1482, 1484, 1483, 1479, 1484, 1482, 1459, 1458, 1457, 1485, 1491, 1490, 1485, 1486, 1491, 1489, 1493, 1488, 1489, 1490, 1494, 1491, 1495, 1490, 1486, 1495, 1491, 1490, 1495, 1494, 1496, 1500, 1499, 1497, 1501, 1500, 1497, 1502, 1501, 1498, 1503, 1502, 1496, 1504, 1498, 1499, 1500, 1506, 1503, 1504, 1507, 1505, 1506, 1508, 1506, 1510, 1509, 1501, 1510, 1500, 1502, 1511, 1501, 1507, 1512, 1502, 1504, 1514, 1513, 1508, 1509, 1514, 1509, 1516, 1515, 1511, 1516, 1510, 1512, 1517, 1511, 1513, 1518, 1507, 1513, 1519, 1518, 1514, 1515, 1519, 1516, 1520, 1515, 1517, 1521, 1516, 1512, 1522, 1521, 1519, 1522, 1518, 1515, 1520, 1519, 1522, 1520, 1521, 1523, 1526, 1525, 1527, 1531, 1530, 1528, 1531, 1527, 1524, 1532, 1528, 1525, 1533, 1524, 1525, 1529, 1534, 1526, 1530, 1535, 1529, 1535, 1536, 1535, 1538, 1537, 1531, 1538, 1530, 1532, 1539, 1531, 1533, 1540, 1532, 1534, 1541, 1533, 1534, 1537, 1541, 1538, 1542, 1537, 1539, 1543, 1538, 1540, 1544, 1543, 1537, 1544, 1541, 1528, 1523, 1525, 1546, 1550, 1545, 1546, 1552, 1551, 1546, 1553, 1552, 1547, 1554, 1553, 1548, 1554, 1547, 1545, 1555, 1548, 1549, 1557, 1556, 1550, 1558, 1557, 1551, 1559, 1558, 1553, 1559, 1552, 1554, 1560, 1553, 1555, 1561, 1554, 1556, 1563, 1562, 1558, 1563, 1557, 1560, 1564, 1559, 1561, 1566, 1565, 1555, 1562, 1566, 1562, 1563, 1567, 1564, 1568, 1558, 1565, 1569, 1560, 1566, 1567, 1570, 1563, 1571, 1567, 1568, 1572, 1563, 1564, 1571, 1572, 1567, 1571, 1570, 1545, 1547, 1546, 1573, 1577, 1576, 1573, 1578, 1577, 1575, 1578, 1574, 1575, 1576, 1579, 1577, 1580, 1576, 1578, 1581, 1577, 1578, 1582, 1581, 1579, 1583, 1582, 1576, 1583, 1579, 1580, 1585, 1584, 1582, 1586, 1581, 1583, 1587, 1582, 1583, 1584, 1587, 1585, 1588, 1584, 1585, 1589, 1588, 1586, 1590, 1589, 1587, 1591, 1590, 1584, 1591, 1587, 1589, 1593, 1588, 1589, 1594, 1593, 1590, 1595, 1594, 1588, 1592, 1591, 1593, 1597, 1596, 1594, 1598, 1597, 1595, 1598, 1594, 1592, 1599, 1595, 1596, 1601, 1600, 1597, 1601, 1596, 1598, 1602, 1597, 1599, 1600, 1603, 1601, 1604, 1600, 1602, 1605, 1604, 1603, 1606, 1605, 1600, 1606, 1603, 1605, 1607, 1604, 1604, 1607, 1606, 1608, 1612, 1611, 1610, 1613, 1609, 1612, 1614, 1611, 1613, 1616, 1612, 1613, 1617, 1616, 1613, 1618, 1617, 1611, 1614, 1618, 1615, 1620, 1619, 1617, 1620, 1616, 1618, 1621, 1617, 1614, 1621, 1618, 1619, 1623, 1622, 1620, 1623, 1619, 1621, 1624, 1620, 1621, 1622, 1624, 1622, 1626, 1625, 1623, 1627, 1626, 1622, 1627, 1624, 1626, 1628, 1625, 1629, 1633, 1632, 1631, 1634, 1630, 1633, 1636, 1632, 1634, 1638, 1633, 1635, 1636, 1639, 1637, 1640, 1636, 1637, 1641, 1640, 1638, 1642, 1641, 1638, 1643, 1642, 1639, 1644, 1643, 1636, 1644, 1639, 1640, 1647, 1646, 1641, 1647, 1640, 1642, 1648, 1641, 1643, 1650, 1649, 1644, 1645, 1650, 1647, 1651, 1646, 1648, 1653, 1652, 1649, 1654, 1653, 1646, 1654, 1645, 1651, 1656, 1655, 1652, 1657, 1656, 1653, 1658, 1657, 1654, 1655, 1658, 1655, 1660, 1659, 1656, 1661, 1660, 1657, 1662, 1661, 1658, 1659, 1662, 1660, 1664, 1663, 1661, 1664, 1660, 1662, 1665, 1661, 1659, 1663, 1666, 1665, 1667, 1664, 1666, 1668, 1665, 1666, 1667, 1668, 1669, 1673, 1672, 1669, 1674, 1673, 1671, 1675, 1670, 1671, 1672, 1677, 1673, 1678, 1672, 1674, 1679, 1673, 1675, 1680, 1674, 1676, 1681, 1675, 1676, 1683, 1682, 1677, 1678, 1683, 1679, 1684, 1678, 1680, 1688, 1679, 1680, 1686, 1685, 1682, 1687, 1686, 1678, 1687, 1683, 1686, 1689, 1685, 1687, 1689, 1686, 1684, 1689, 1687, 4, 9, 3, 0, 8, 7, 1, 10, 8, 2, 11, 10, 3, 12, 11, 5, 13, 9, 6, 14, 13, 7, 15, 14, 10, 17, 16, 10, 11, 18, 12, 19, 18, 9, 20, 19, 13, 21, 20, 13, 14, 22, 15, 23, 22, 8, 16, 23, 17, 25, 24, 18, 26, 25, 19, 27, 26, 19, 20, 28, 21, 29, 28, 22, 30, 29, 23, 31, 30, 23, 16, 24, 25, 33, 32, 26, 34, 33, 27, 35, 34, 28, 36, 35, 29, 37, 36, 30, 38, 37, 31, 39, 38, 24, 32, 39, 33, 41, 40, 35, 42, 41, 35, 36, 42, 37, 43, 42, 39, 40, 43, 39, 32, 40, 0, 7, 2, 7, 6, 2, 6, 5, 4, 4, 3, 6, 3, 2, 6, 41, 42, 40, 52, 44, 46, 44, 48, 47, 44, 49, 48, 44, 51, 50, 45, 46, 54, 46, 47, 55, 48, 57, 56, 49, 58, 57, 49, 50, 58, 50, 51, 59, 52, 61, 60, 45, 53, 61, 53, 54, 63, 54, 55, 63, 55, 56, 65, 56, 66, 65, 57, 67, 66, 58, 68, 67, 58, 59, 70, 59, 60, 71, 60, 72, 71, 61, 73, 72, 53, 62, 73, 62, 63, 75, 63, 76, 75, 66, 67, 77, 68, 79, 78, 69, 80, 79, 70, 81, 80, 71, 82, 81, 71, 72, 82, 72, 73, 84, 73, 62, 74, 64, 85, 76, 65, 86, 85, 65, 66, 87, 80, 81, 88, 81, 82, 90, 82, 91, 90, 83, 92, 91, 74, 75, 94, 76, 95, 94, 87, 77, 96, 77, 78, 97, 79, 98, 97, 80, 99, 98, 88, 100, 99, 89, 101, 100, 90, 102, 101, 90, 91, 103, 91, 92, 104, 92, 84, 105, 84, 74, 93, 85, 107, 95, 86, 108, 107, 86, 87, 109, 97, 98, 110, 99, 111, 110, 100, 112, 111, 101, 113, 112, 102, 114, 113, 102, 103, 115, 103, 104, 116, 104, 105, 117, 105, 93, 106, 94, 119, 118, 95, 120, 119, 107, 121, 120, 108, 122, 121, 108, 109, 123, 109, 96, 124, 96, 97, 125, 97, 110, 126, 111, 127, 126, 112, 128, 127, 113, 129, 128, 114, 130, 129, 114, 115, 131, 115, 116, 132, 116, 117, 133, 117, 106, 118, 118, 119, 135, 119, 120, 136, 120, 121, 137, 122, 138, 137, 122, 123, 139, 124, 140, 139, 125, 141, 140, 126, 142, 141, 127, 143, 142, 128, 144, 143, 129, 145, 144, 130, 146, 145, 130, 131, 147, 131, 132, 148, 132, 133, 149, 133, 118, 134, 134, 135, 150, 135, 136, 151, 136, 137, 152, 137, 138, 153, 139, 154, 153, 140, 155, 154, 141, 156, 155, 143, 157, 142, 143, 144, 158, 144, 145, 159, 145, 146, 160, 147, 161, 160, 148, 162, 161, 149, 163, 162, 150, 165, 164, 151, 166, 165, 151, 152, 167, 152, 153, 168, 154, 169, 168, 155, 170, 169, 155, 156, 171, 156, 142, 172, 157, 158, 173, 158, 159, 174, 159, 160, 175, 161, 176, 175, 162, 177, 176, 134, 164, 163, 172, 157, 178, 173, 179, 178, 174, 180, 179, 175, 181, 180, 175, 176, 182, 176, 177, 183, 177, 163, 184, 164, 165, 186, 165, 166, 187, 166, 167, 188, 167, 168, 189, 169, 190, 189, 170, 191, 190, 171, 192, 191, 172, 193, 192, 179, 194, 178, 180, 195, 194, 181, 196, 195, 181, 182, 197, 182, 183, 198, 184, 164, 185, 185, 186, 200, 186, 187, 201, 191, 202, 190, 192, 203, 202, 193, 204, 203, 193, 178, 205, 178, 194, 205, 194, 195, 206, 195, 196, 207, 197, 208, 207, 198, 209, 208, 185, 199, 209, 201, 188, 210, 188, 189, 210, 190, 211, 210, 205, 212, 204, 205, 206, 213, 206, 207, 214, 208, 215, 214, 209, 216, 215, 200, 217, 199, 200, 201, 218, 201, 210, 218, 202, 220, 219, 203, 221, 220, 212, 213, 222, 213, 214, 223, 215, 224, 223, 217, 218, 226, 218, 219, 227, 219, 228, 227, 204, 229, 221, 212, 230, 229, 222, 231, 230, 223, 224, 232, 224, 216, 233, 216, 199, 225, 217, 234, 225, 226, 235, 234, 227, 236, 235, 227, 228, 236, 228, 221, 237, 229, 230, 238, 230, 231, 239, 233, 241, 240, 229, 243, 237, 238, 244, 243, 239, 240, 245, 240, 246, 245, 240, 241, 246, 241, 225, 242, 242, 234, 248, 234, 235, 248, 235, 236, 250, 237, 251, 250, 243, 252, 251, 243, 244, 252, 244, 245, 253, 246, 254, 253, 242, 247, 254, 248, 256, 255, 248, 249, 256, 249, 250, 257, 251, 258, 257, 251, 252, 259, 252, 253, 260, 254, 261, 260, 247, 255, 261, 255, 256, 262, 256, 263, 262, 257, 258, 264, 259, 266, 265, 260, 267, 266, 260, 261, 268, 261, 255, 262, 263, 270, 269, 263, 264, 270, 265, 266, 271, 267, 268, 272, 268, 262, 272, 262, 269, 272, 269, 274, 273, 270, 265, 275, 265, 271, 275, 272, 273, 276, 52, 51, 44, 274, 275, 276, 276, 273, 274, 278, 277, 280, 277, 281, 280, 277, 282, 281, 277, 278, 283, 278, 284, 283, 278, 279, 284, 279, 287, 286, 282, 289, 288, 282, 283, 291, 284, 292, 291, 284, 293, 292, 279, 285, 293, 285, 286, 295, 286, 287, 296, 287, 280, 296, 281, 297, 296, 288, 298, 297, 289, 299, 298, 289, 290, 300, 290, 291, 301, 292, 302, 301, 293, 303, 302, 285, 294, 303, 294, 295, 305, 295, 296, 306, 297, 308, 307, 298, 309, 308, 299, 310, 309, 299, 300, 311, 300, 301, 312, 302, 314, 313, 303, 315, 314, 294, 304, 315, 305, 306, 316, 306, 307, 317, 308, 318, 317, 312, 313, 319, 305, 321, 320, 316, 322, 321, 317, 323, 322, 317, 318, 324, 318, 309, 325, 309, 310, 326, 310, 311, 327, 311, 312, 328, 319, 314, 329, 315, 330, 329, 304, 320, 330, 321, 332, 331, 322, 333, 332, 323, 334, 333, 323, 324, 335, 324, 325, 336, 325, 326, 337, 319, 338, 328, 330, 320, 331, 333, 339, 332, 334, 340, 339, 334, 335, 341, 338, 342, 328, 332, 344, 343, 341, 336, 345, 336, 337, 346, 327, 347, 346, 328, 348, 347, 342, 329, 349, 329, 330, 350, 330, 331, 343, 344, 352, 351, 339, 353, 352, 340, 354, 353, 340, 341, 355, 341, 345, 356, 345, 346, 357, 350, 343, 351, 352, 359, 358, 353, 360, 359, 354, 355, 361, 355, 356, 361, 356, 357, 362, 347, 363, 362, 342, 364, 363, 342, 349, 364, 349, 350, 358, 350, 351, 358, 359, 360, 358, 358, 360, 364, 360, 361, 363, 361, 362, 363, 363, 364, 360, 365, 366, 373, 366, 374, 373, 367, 375, 374, 367, 376, 375, 367, 368, 377, 368, 369, 378, 369, 379, 378, 370, 380, 379, 365, 371, 380, 376, 382, 375, 376, 377, 383, 380, 384, 379, 371, 381, 384, 381, 372, 385, 372, 373, 386, 374, 387, 386, 375, 388, 387, 383, 378, 389, 379, 390, 389, 370, 369, 365, 369, 368, 366, 367, 366, 368, 384, 381, 385, 385, 386, 384, 386, 387, 390, 384, 386, 390, 387, 388, 383, 388, 382, 383, 383, 389, 387, 391, 392, 395, 392, 396, 395, 391, 399, 398, 391, 394, 399, 394, 395, 401, 396, 402, 401, 396, 397, 403, 397, 398, 404, 399, 405, 404, 394, 400, 405, 400, 401, 408, 402, 409, 408, 402, 410, 409, 402, 403, 411, 403, 404, 412, 405, 413, 412, 400, 406, 413, 408, 415, 407, 409, 410, 416, 411, 417, 416, 412, 418, 417, 412, 413, 419, 413, 406, 414, 419, 414, 407, 407, 415, 419, 419, 415, 418, 415, 409, 417, 409, 416, 417, 417, 418, 415, 420, 421, 429, 421, 422, 430, 423, 431, 430, 424, 432, 431, 425, 433, 432, 426, 434, 433, 426, 427, 435, 427, 420, 428, 432, 433, 436, 433, 434, 437, 435, 438, 437, 429, 440, 439, 430, 431, 441, 431, 432, 442, 432, 436, 443, 436, 437, 444, 438, 445, 444, 428, 439, 445, 440, 430, 446, 446, 441, 448, 441, 442, 448, 442, 443, 449, 444, 445, 449, 439, 447, 449, 446, 448, 450, 448, 449, 450, 420, 427, 426, 426, 425, 420, 425, 424, 420, 424, 423, 422, 422, 421, 420, 455, 460, 454, 456, 461, 460, 457, 462, 461, 457, 458, 463, 458, 451, 459, 459, 452, 464, 452, 453, 464, 454, 465, 464, 459, 464, 466, 460, 468, 467, 462, 469, 468, 462, 463, 469, 463, 459, 466, 467, 468, 471, 468, 469, 471, 469, 470, 471, 451, 458, 457, 457, 456, 455, 455, 454, 453, 453, 452, 451, 451, 457, 453, 472, 473, 478, 474, 480, 479, 475, 481, 480, 475, 482, 481, 476, 483, 482, 476, 472, 484, 478, 485, 477, 479, 480, 486, 481, 482, 487, 482, 483, 488, 484, 489, 488, 477, 485, 490, 486, 492, 491, 487, 493, 492, 488, 489, 494, 489, 477, 490, 490, 496, 495, 491, 492, 496, 492, 493, 497, 494, 495, 497, 476, 475, 472, 475, 474, 473, 497, 495, 496, 498, 499, 504, 500, 506, 505, 501, 507, 506, 501, 508, 507, 502, 509, 508, 502, 498, 510, 504, 512, 511, 505, 513, 512, 506, 507, 514, 507, 508, 515, 508, 509, 516, 510, 517, 516, 503, 511, 517, 513, 518, 512, 513, 506, 518, 514, 515, 519, 515, 516, 520, 511, 512, 521, 512, 518, 522, 518, 523, 522, 519, 524, 523, 520, 511, 521, 522, 523, 525, 523, 524, 526, 524, 525, 526, 498, 502, 501, 501, 500, 498, 500, 499, 498, 527, 528, 532, 529, 534, 533, 529, 535, 534, 530, 536, 535, 530, 527, 537, 535, 539, 534, 536, 537, 538, 537, 531, 538, 532, 540, 541, 533, 534, 540, 534, 539, 541, 528, 527, 530, 547, 548, 546, 547, 549, 548, 547, 542, 550, 543, 552, 551, 544, 553, 552, 544, 545, 554, 545, 546, 555, 542, 551, 550, 551, 552, 557, 552, 553, 558, 554, 559, 558, 555, 560, 559, 548, 561, 560, 549, 562, 561, 549, 550, 563, 550, 551, 556, 561, 564, 560, 562, 565, 564, 562, 563, 565, 557, 567, 566, 558, 559, 567, 559, 560, 568, 560, 564, 568, 564, 565, 569, 565, 566, 569, 546, 545, 544, 544, 543, 542, 542, 547, 544, 568, 569, 566, 570, 572, 571, 570, 574, 573, 570, 575, 574, 572, 577, 576, 572, 578, 577, 572, 573, 579, 574, 581, 580, 574, 582, 581, 575, 583, 582, 575, 571, 584, 578, 585, 577, 579, 586, 585, 579, 580, 587, 582, 589, 581, 582, 583, 590, 583, 584, 591, 576, 577, 592, 577, 585, 593, 586, 594, 593, 588, 581, 595, 581, 589, 596, 590, 597, 596, 576, 592, 591, 592, 593, 599, 594, 600, 599, 588, 601, 600, 588, 595, 601, 595, 596, 602, 591, 598, 602, 598, 599, 603, 601, 602, 603, 604, 606, 605, 604, 608, 607, 605, 610, 609, 606, 611, 610, 606, 607, 613, 607, 614, 613, 607, 615, 614, 607, 608, 616, 608, 605, 609, 609, 619, 618, 616, 620, 615, 617, 609, 618, 619, 610, 621, 612, 622, 621, 613, 614, 623, 614, 615, 623, 617, 627, 620, 618, 619, 624, 619, 621, 624, 622, 626, 625, 622, 623, 626, 623, 620, 627, 618, 624, 627, 624, 625, 628, 626, 627, 628, 629, 630, 632, 629, 632, 631, 630, 629, 635, 632, 637, 631, 630, 641, 633, 635, 638, 634, 631, 639, 636, 635, 644, 638, 639, 637, 642, 637, 640, 642, 640, 641, 643, 638, 644, 643, 644, 639, 645, 640, 643, 642, 645, 642, 643, 646, 647, 650, 647, 652, 651, 648, 653, 652, 648, 654, 653, 648, 646, 654, 652, 653, 655, 653, 654, 657, 649, 650, 660, 650, 651, 661, 651, 652, 662, 656, 663, 655, 657, 664, 663, 658, 665, 664, 649, 659, 665, 660, 666, 659, 661, 667, 666, 661, 662, 668, 662, 655, 669, 655, 663, 670, 663, 664, 671, 665, 672, 671, 659, 666, 673, 659, 673, 672, 673, 667, 675, 668, 676, 675, 670, 677, 676, 670, 671, 678, 671, 672, 678, 672, 673, 674, 675, 680, 679, 677, 678, 680, 678, 674, 679, 648, 647, 646, 682, 683, 685, 683, 687, 686, 681, 684, 687, 684, 689, 688, 685, 690, 689, 685, 686, 690, 686, 687, 691, 687, 684, 688, 688, 689, 692, 689, 690, 693, 691, 695, 694, 688, 692, 695, 693, 697, 696, 694, 700, 697, 695, 692, 696, 696, 697, 699, 697, 700, 699, 695, 696, 699, 681, 683, 682, 701, 704, 703, 701, 702, 705, 702, 703, 708, 703, 710, 709, 704, 711, 710, 704, 705, 713, 705, 714, 713, 705, 715, 714, 702, 706, 715, 707, 717, 716, 708, 718, 717, 709, 719, 718, 710, 720, 719, 711, 721, 720, 712, 722, 721, 713, 723, 722, 714, 724, 723, 715, 725, 724, 706, 716, 725, 718, 727, 726, 718, 719, 727, 719, 720, 727, 720, 721, 728, 723, 729, 728, 724, 725, 729, 725, 716, 726, 727, 728, 730, 729, 726, 730, 731, 734, 733, 731, 732, 735, 732, 733, 737, 734, 738, 737, 734, 735, 739, 732, 736, 739, 737, 741, 740, 737, 738, 742, 739, 743, 742, 739, 736, 740, 741, 742, 744, 743, 740, 744, 745, 746, 750, 746, 747, 752, 747, 753, 752, 748, 754, 753, 748, 749, 754, 750, 756, 755, 751, 757, 756, 751, 752, 758, 752, 753, 759, 753, 754, 760, 754, 749, 761, 749, 755, 761, 756, 763, 762, 757, 764, 763, 758, 765, 764, 759, 766, 765, 760, 761, 767, 761, 755, 762, 766, 760, 768, 763, 770, 769, 764, 771, 770, 765, 772, 771, 766, 768, 773, 768, 767, 774, 767, 762, 769, 772, 775, 771, 772, 776, 775, 773, 777, 776, 773, 774, 777, 770, 779, 778, 770, 771, 779, 771, 775, 780, 775, 776, 780, 776, 777, 781, 777, 778, 781, 747, 746, 748, 778, 779, 781, 783, 786, 785, 783, 784, 787, 784, 788, 787, 782, 785, 788, 785, 786, 790, 786, 787, 791, 787, 788, 792, 788, 785, 789, 790, 794, 793, 791, 795, 794, 791, 796, 795, 792, 797, 796, 792, 789, 799, 794, 801, 800, 796, 802, 801, 796, 797, 802, 797, 798, 803, 798, 799, 803, 799, 793, 800, 801, 804, 812, 801, 805, 804, 802, 806, 805, 802, 803, 810, 803, 811, 810, 800, 812, 811, 804, 808, 807, 804, 805, 808, 805, 806, 809, 806, 810, 809, 807, 808, 813, 809, 814, 813, 811, 815, 814, 811, 812, 815, 812, 807, 813, 782, 784, 783, 818, 824, 823, 818, 819, 824, 819, 820, 826, 820, 821, 825, 816, 823, 825, 823, 824, 826, 816, 822, 817, 822, 821, 817, 821, 820, 819, 819, 818, 821, 831, 833, 832, 828, 829, 834, 829, 830, 834, 830, 832, 834, 832, 833, 834, 830, 829, 828, 828, 827, 831, 835, 838, 837, 835, 839, 838, 835, 836, 840, 836, 843, 841, 836, 835, 837, 842, 838, 845, 838, 839, 846, 839, 840, 847, 840, 841, 848, 843, 849, 848, 843, 844, 849, 845, 851, 850, 847, 848, 852, 849, 844, 853, 844, 850, 853, 850, 851, 855, 851, 856, 855, 847, 857, 856, 852, 858, 857, 852, 849, 859, 849, 853, 860, 853, 850, 854, 855, 861, 854, 856, 862, 861, 856, 857, 863, 862, 865, 864, 863, 866, 865, 863, 858, 866, 858, 859, 867, 854, 864, 867, 864, 869, 868, 865, 866, 870, 866, 871, 870, 867, 868, 871, 868, 869, 873, 870, 874, 873, 871, 875, 874, 868, 872, 875, 872, 873, 876, 874, 877, 876, 875, 872, 877, 880, 884, 883, 880, 885, 884, 880, 878, 881, 882, 879, 886, 885, 887, 884, 881, 882, 889, 884, 890, 883, 887, 888, 890, 889, 892, 891, 886, 883, 893, 883, 890, 893, 890, 888, 891, 891, 892, 895, 894, 891, 895, 896, 897, 905, 897, 898, 906, 901, 907, 900, 902, 908, 907, 903, 909, 908, 903, 896, 904, 906, 899, 911, 899, 900, 912, 900, 907, 913, 904, 910, 909, 905, 914, 910, 911, 912, 915, 912, 913, 915, 913, 908, 916, 909, 917, 916, 914, 919, 918, 911, 915, 920, 915, 916, 921, 917, 910, 918, 918, 919, 922, 919, 923, 922, 921, 917, 923, 917, 918, 922, 896, 903, 902, 902, 901, 896, 901, 900, 896, 900, 899, 896, 899, 898, 896, 925, 930, 929, 925, 926, 931, 924, 933, 928, 924, 929, 933, 929, 930, 934, 928, 933, 934, 933, 929, 934, 924, 928, 925, 928, 927, 926, 935, 936, 940, 936, 942, 941, 937, 943, 942, 937, 944, 943, 935, 938, 944, 939, 946, 945, 941, 947, 940, 938, 945, 944, 946, 949, 948, 940, 950, 949, 947, 942, 951, 942, 943, 952, 943, 944, 953, 945, 948, 953, 949, 955, 954, 950, 956, 955, 950, 947, 956, 951, 952, 957, 952, 953, 958, 948, 954, 958, 954, 955, 959, 955, 956, 960, 951, 961, 960, 957, 958, 961, 958, 954, 959, 960, 961, 959, 965, 962, 966, 962, 969, 967, 962, 963, 970, 963, 964, 971, 964, 968, 972, 968, 973, 972, 967, 975, 974, 966, 974, 973, 969, 977, 976, 969, 970, 977, 970, 971, 978, 971, 972, 979, 972, 973, 980, 974, 976, 980, 976, 977, 982, 978, 983, 982, 979, 980, 983, 980, 976, 981, 965, 964, 962, 984, 985, 989, 985, 986, 990, 986, 991, 990, 987, 992, 991, 987, 993, 992, 987, 984, 994, 989, 990, 996, 990, 991, 997, 991, 992, 998, 993, 999, 998, 994, 1e3, 999, 988, 995, 1e3, 989, 1002, 1001, 996, 1003, 1002, 997, 998, 1004, 999, 1e3, 1005, 995, 1001, 1005, 1002, 1007, 1006, 1003, 997, 1008, 1004, 999, 1009, 1001, 1006, 1005, 1006, 1007, 1010, 1004, 1011, 1010, 1009, 1005, 1011, 1005, 1006, 1010, 985, 984, 986, 1013, 1016, 1015, 1013, 1014, 1017, 1012, 1018, 1017, 1012, 1015, 1018, 1015, 1016, 1020, 1016, 1021, 1020, 1017, 1022, 1021, 1017, 1018, 1022, 1018, 1015, 1019, 1020, 1024, 1023, 1020, 1021, 1024, 1021, 1022, 1025, 1019, 1023, 1026, 1023, 1024, 1028, 1024, 1029, 1028, 1025, 1030, 1029, 1026, 1027, 1030, 1026, 1023, 1027, 1027, 1028, 1031, 1029, 1033, 1032, 1030, 1034, 1033, 1030, 1027, 1034, 1031, 1032, 1036, 1032, 1033, 1037, 1033, 1038, 1037, 1034, 1035, 1038, 1036, 1040, 1039, 1037, 1038, 1041, 1038, 1035, 1042, 1035, 1039, 1042, 1039, 1040, 1043, 1040, 1044, 1043, 1041, 1045, 1044, 1042, 1039, 1045, 1045, 1043, 1046, 1044, 1045, 1046, 1014, 1013, 1012, 1048, 1049, 1051, 1047, 1050, 1052, 1050, 1054, 1053, 1051, 1055, 1054, 1051, 1056, 1055, 1051, 1052, 1056, 1052, 1050, 1053, 1053, 1054, 1059, 1054, 1055, 1059, 1055, 1056, 1060, 1057, 1058, 1060, 1059, 1062, 1061, 1059, 1060, 1062, 1060, 1058, 1063, 1058, 1061, 1063, 1061, 1062, 1065, 1063, 1066, 1065, 1061, 1064, 1066, 1066, 1064, 1067, 1047, 1049, 1048, 1069, 1070, 1073, 1068, 1071, 1074, 1072, 1076, 1075, 1073, 1074, 1077, 1074, 1071, 1075, 1075, 1076, 1081, 1076, 1082, 1081, 1077, 1083, 1082, 1077, 1084, 1083, 1078, 1079, 1084, 1078, 1075, 1079, 1081, 1086, 1080, 1082, 1087, 1086, 1083, 1084, 1088, 1084, 1079, 1089, 1079, 1085, 1089, 1085, 1080, 1091, 1087, 1092, 1091, 1088, 1093, 1092, 1089, 1085, 1090, 1091, 1095, 1094, 1092, 1096, 1095, 1093, 1097, 1096, 1090, 1094, 1097, 1095, 1099, 1098, 1096, 1100, 1099, 1097, 1101, 1100, 1094, 1098, 1101, 1098, 1103, 1102, 1099, 1100, 1104, 1100, 1101, 1105, 1101, 1102, 1105, 1103, 1106, 1107, 1103, 1104, 1106, 1104, 1105, 1107, 1070, 1069, 1068, 1109, 1112, 1111, 1109, 1110, 1114, 1108, 1116, 1115, 1108, 1111, 1116, 1112, 1118, 1117, 1113, 1119, 1118, 1113, 1114, 1120, 1114, 1115, 1121, 1115, 1116, 1122, 1116, 1111, 1117, 1117, 1118, 1124, 1119, 1125, 1124, 1121, 1126, 1125, 1121, 1122, 1127, 1122, 1117, 1123, 1124, 1125, 1126, 1110, 1109, 1108, 1127, 1123, 1126, 1128, 1129, 1133, 1128, 1130, 1129, 1128, 1132, 1131, 1128, 1133, 1132, 1129, 1135, 1134, 1129, 1136, 1135, 1130, 1137, 1136, 1130, 1131, 1138, 1132, 1140, 1139, 1132, 1141, 1140, 1132, 1133, 1142, 1136, 1144, 1135, 1137, 1145, 1144, 1140, 1146, 1139, 1141, 1147, 1146, 1142, 1148, 1147, 1134, 1135, 1149, 1135, 1144, 1150, 1145, 1151, 1150, 1138, 1152, 1151, 1146, 1147, 1153, 1147, 1148, 1154, 1143, 1155, 1154, 1134, 1149, 1155, 1149, 1150, 1156, 1151, 1157, 1156, 1152, 1146, 1158, 1146, 1153, 1158, 1154, 1159, 1158, 1159, 1156, 1160, 1156, 1157, 1160, 1157, 1158, 1160, 1161, 1163, 1162, 1161, 1166, 1165, 1163, 1168, 1167, 1163, 1169, 1168, 1163, 1164, 1170, 1164, 1165, 1172, 1165, 1173, 1172, 1166, 1174, 1173, 1166, 1175, 1174, 1166, 1162, 1176, 1174, 1177, 1173, 1167, 1168, 1179, 1168, 1169, 1179, 1169, 1170, 1180, 1171, 1181, 1180, 1172, 1173, 1182, 1177, 1175, 1183, 1176, 1178, 1183, 1178, 1179, 1184, 1180, 1185, 1184, 1183, 1186, 1182, 1186, 1184, 1187, 1185, 1182, 1187, 1190, 1189, 1188, 1189, 1190, 1193, 1190, 1194, 1193, 1196, 1195, 1194, 1196, 1188, 1191, 1188, 1197, 1191, 1189, 1198, 1192, 1195, 1196, 1200, 1197, 1192, 1202, 1193, 1203, 1198, 1193, 1194, 1203, 1195, 1205, 1199, 1191, 1201, 1200, 1201, 1197, 1202, 1202, 1198, 1204, 1203, 1199, 1205, 1200, 1201, 1205, 1201, 1202, 1204, 1203, 1205, 1204, 1206, 1210, 1209, 1207, 1208, 1212, 1208, 1214, 1213, 1206, 1209, 1214, 1210, 1215, 1209, 1210, 1216, 1215, 1211, 1217, 1216, 1211, 1218, 1217, 1209, 1215, 1220, 1215, 1216, 1221, 1216, 1217, 1222, 1212, 1223, 1218, 1213, 1224, 1223, 1214, 1225, 1224, 1209, 1219, 1225, 1219, 1220, 1226, 1220, 1221, 1227, 1222, 1228, 1227, 1218, 1229, 1228, 1223, 1230, 1229, 1224, 1231, 1230, 1224, 1225, 1232, 1232, 1233, 1231, 1226, 1235, 1234, 1228, 1236, 1235, 1228, 1229, 1237, 1229, 1230, 1237, 1230, 1231, 1238, 1233, 1234, 1238, 1235, 1240, 1239, 1236, 1237, 1240, 1237, 1238, 1240, 1238, 1234, 1239, 1206, 1208, 1207, 1241, 1242, 1245, 1242, 1247, 1246, 1243, 1244, 1247, 1243, 1241, 1244, 1245, 1249, 1248, 1246, 1250, 1249, 1247, 1244, 1251, 1248, 1249, 1253, 1249, 1250, 1254, 1250, 1255, 1254, 1251, 1252, 1255, 1254, 1259, 1253, 1254, 1257, 1259, 1254, 1255, 1258, 1255, 1252, 1256, 1253, 1259, 1260, 1257, 1260, 1259, 1261, 1264, 1263, 1261, 1262, 1265, 1262, 1263, 1267, 1263, 1269, 1268, 1264, 1270, 1269, 1264, 1271, 1270, 1264, 1265, 1272, 1262, 1275, 1274, 1262, 1266, 1275, 1267, 1277, 1276, 1268, 1278, 1277, 1269, 1279, 1278, 1270, 1280, 1279, 1271, 1281, 1280, 1272, 1282, 1281, 1273, 1283, 1282, 1274, 1284, 1283, 1275, 1285, 1284, 1266, 1276, 1285, 1277, 1287, 1286, 1279, 1280, 1288, 1280, 1281, 1288, 1282, 1289, 1288, 1284, 1285, 1286, 1285, 1276, 1286, 1287, 1288, 1290, 1289, 1286, 1290, 1291, 1294, 1293, 1291, 1292, 1295, 1292, 1293, 1297, 1294, 1298, 1297, 1294, 1295, 1299, 1292, 1296, 1299, 1297, 1301, 1300, 1297, 1298, 1302, 1299, 1303, 1302, 1299, 1296, 1300, 1301, 1302, 1304, 1303, 1300, 1304, 1305, 1306, 1309, 1306, 1307, 1311, 1308, 1313, 1312, 1308, 1314, 1313, 1305, 1309, 1314, 1310, 1317, 1316, 1311, 1318, 1317, 1312, 1319, 1318, 1313, 1320, 1319, 1313, 1314, 1321, 1314, 1309, 1315, 1316, 1323, 1322, 1318, 1324, 1317, 1318, 1319, 1325, 1319, 1320, 1326, 1320, 1321, 1327, 1321, 1315, 1322, 1323, 1317, 1328, 1323, 1330, 1329, 1328, 1331, 1330, 1324, 1332, 1331, 1324, 1325, 1332, 1325, 1326, 1333, 1326, 1327, 1334, 1327, 1322, 1329, 1330, 1335, 1329, 1331, 1332, 1336, 1329, 1335, 1338, 1336, 1340, 1339, 1333, 1341, 1340, 1334, 1329, 1338, 1306, 1305, 1308, 1338, 1339, 1340, 1342, 1343, 1346, 1344, 1348, 1347, 1344, 1342, 1345, 1346, 1350, 1349, 1347, 1351, 1350, 1348, 1352, 1351, 1345, 1349, 1352, 1349, 1354, 1353, 1350, 1355, 1354, 1350, 1356, 1355, 1350, 1351, 1357, 1351, 1352, 1359, 1352, 1349, 1353, 1354, 1361, 1360, 1356, 1362, 1361, 1357, 1358, 1363, 1358, 1359, 1363, 1359, 1353, 1360, 1360, 1361, 1369, 1362, 1364, 1370, 1362, 1363, 1365, 1363, 1360, 1368, 1365, 1372, 1371, 1366, 1368, 1367, 1368, 1374, 1373, 1369, 1370, 1375, 1370, 1371, 1375, 1371, 1372, 1373, 1344, 1343, 1342, 1376, 1377, 1385, 1377, 1378, 1385, 1379, 1386, 1385, 1380, 1384, 1386, 1381, 1382, 1383, 1382, 1376, 1383, 1383, 1385, 1386, 1376, 1382, 1377, 1382, 1381, 1377, 1381, 1380, 1377, 1380, 1379, 1377, 1388, 1392, 1387, 1388, 1389, 1393, 1387, 1392, 1394, 1391, 1387, 1394, 1387, 1391, 1390, 1389, 1388, 1390, 1395, 1403, 1397, 1395, 1399, 1398, 1396, 1400, 1399, 1397, 1403, 1402, 1401, 1397, 1402, 1402, 1403, 1404, 1403, 1398, 1406, 1399, 1407, 1406, 1400, 1408, 1407, 1401, 1409, 1408, 1402, 1404, 1409, 1406, 1412, 1405, 1408, 1413, 1407, 1408, 1409, 1413, 1409, 1404, 1410, 1411, 1415, 1414, 1405, 1416, 1415, 1412, 1417, 1416, 1412, 1407, 1418, 1407, 1413, 1419, 1410, 1414, 1420, 1418, 1421, 1417, 1419, 1422, 1421, 1419, 1420, 1423, 1414, 1415, 1425, 1415, 1416, 1425, 1417, 1426, 1425, 1421, 1422, 1427, 1422, 1423, 1424, 1423, 1414, 1424, 1424, 1425, 1428, 1425, 1426, 1429, 1427, 1431, 1430, 1427, 1424, 1431, 1428, 1429, 1433, 1429, 1430, 1434, 1430, 1431, 1435, 1428, 1432, 1435, 1432, 1437, 1436, 1433, 1434, 1437, 1434, 1435, 1436, 1439, 1442, 1441, 1439, 1440, 1445, 1438, 1446, 1440, 1438, 1441, 1446, 1442, 1447, 1441, 1445, 1440, 1448, 1441, 1447, 1449, 1447, 1444, 1450, 1446, 1451, 1448, 1441, 1449, 1451, 1450, 1453, 1452, 1450, 1454, 1453, 1448, 1455, 1454, 1448, 1451, 1455, 1451, 1449, 1452, 1453, 1454, 1456, 1454, 1455, 1456, 1438, 1440, 1439, 1458, 1466, 1465, 1458, 1459, 1467, 1459, 1460, 1468, 1463, 1469, 1462, 1464, 1470, 1469, 1457, 1465, 1470, 1468, 1472, 1467, 1461, 1473, 1472, 1462, 1474, 1473, 1470, 1465, 1471, 1471, 1466, 1475, 1466, 1467, 1476, 1472, 1477, 1476, 1469, 1478, 1474, 1469, 1470, 1478, 1476, 1480, 1475, 1477, 1481, 1480, 1474, 1482, 1481, 1474, 1478, 1482, 1478, 1471, 1479, 1475, 1483, 1484, 1480, 1481, 1483, 1481, 1482, 1483, 1457, 1464, 1461, 1464, 1463, 1461, 1463, 1462, 1461, 1461, 1460, 1457, 1460, 1459, 1457, 1488, 1492, 1487, 1488, 1493, 1492, 1489, 1494, 1493, 1489, 1485, 1490, 1486, 1487, 1495, 1487, 1492, 1495, 1492, 1493, 1495, 1493, 1494, 1495, 1485, 1489, 1488, 1487, 1486, 1488, 1486, 1485, 1488, 1496, 1497, 1500, 1497, 1498, 1502, 1498, 1504, 1503, 1496, 1505, 1504, 1496, 1499, 1505, 1503, 1507, 1502, 1504, 1505, 1508, 1505, 1499, 1506, 1506, 1500, 1510, 1501, 1511, 1510, 1502, 1512, 1511, 1504, 1513, 1507, 1504, 1508, 1514, 1508, 1506, 1509, 1509, 1510, 1516, 1511, 1517, 1516, 1507, 1518, 1512, 1513, 1514, 1519, 1514, 1509, 1515, 1516, 1521, 1520, 1517, 1512, 1521, 1512, 1518, 1522, 1519, 1520, 1522, 1496, 1498, 1497, 1523, 1527, 1526, 1523, 1528, 1527, 1525, 1526, 1529, 1526, 1527, 1530, 1528, 1532, 1531, 1524, 1533, 1532, 1525, 1534, 1533, 1529, 1536, 1534, 1529, 1526, 1535, 1535, 1530, 1538, 1531, 1539, 1538, 1532, 1540, 1539, 1533, 1541, 1540, 1534, 1536, 1537, 1536, 1535, 1537, 1538, 1543, 1542, 1539, 1540, 1543, 1540, 1541, 1544, 1537, 1542, 1544, 1525, 1524, 1528, 1542, 1543, 1544, 1545, 1550, 1549, 1546, 1551, 1550, 1546, 1547, 1553, 1548, 1555, 1554, 1545, 1549, 1555, 1549, 1550, 1557, 1550, 1551, 1558, 1551, 1552, 1559, 1553, 1560, 1559, 1554, 1561, 1560, 1555, 1549, 1556, 1556, 1557, 1563, 1559, 1564, 1558, 1561, 1565, 1560, 1561, 1555, 1566, 1555, 1556, 1562, 1563, 1558, 1568, 1560, 1569, 1564, 1565, 1570, 1569, 1565, 1566, 1570, 1566, 1562, 1567, 1563, 1572, 1571, 1568, 1564, 1572, 1564, 1569, 1571, 1569, 1570, 1571, 1545, 1548, 1547, 1573, 1574, 1578, 1575, 1579, 1578, 1575, 1573, 1576, 1577, 1581, 1580, 1578, 1579, 1582, 1576, 1580, 1583, 1580, 1581, 1585, 1581, 1586, 1585, 1582, 1587, 1586, 1583, 1580, 1584, 1585, 1586, 1589, 1586, 1587, 1590, 1584, 1588, 1591, 1588, 1593, 1592, 1589, 1590, 1594, 1590, 1591, 1595, 1591, 1592, 1595, 1592, 1593, 1596, 1593, 1594, 1597, 1595, 1599, 1598, 1592, 1596, 1599, 1597, 1602, 1601, 1598, 1603, 1602, 1598, 1599, 1603, 1599, 1596, 1600, 1601, 1602, 1604, 1602, 1603, 1605, 1600, 1604, 1606, 1605, 1606, 1607, 1575, 1574, 1573, 1608, 1609, 1612, 1609, 1613, 1612, 1610, 1611, 1613, 1610, 1608, 1611, 1612, 1615, 1614, 1612, 1616, 1615, 1613, 1611, 1618, 1614, 1615, 1619, 1615, 1616, 1620, 1617, 1621, 1620, 1614, 1619, 1621, 1620, 1624, 1623, 1621, 1619, 1622, 1622, 1623, 1626, 1623, 1624, 1627, 1622, 1625, 1627, 1626, 1627, 1628, 1627, 1625, 1628, 1609, 1608, 1610, 1629, 1630, 1633, 1630, 1634, 1633, 1631, 1635, 1634, 1631, 1632, 1635, 1631, 1629, 1632, 1633, 1637, 1636, 1633, 1638, 1637, 1634, 1639, 1638, 1634, 1635, 1639, 1635, 1632, 1636, 1637, 1638, 1641, 1638, 1639, 1643, 1636, 1645, 1644, 1636, 1640, 1645, 1641, 1648, 1647, 1642, 1649, 1648, 1642, 1643, 1649, 1643, 1644, 1650, 1645, 1640, 1646, 1647, 1652, 1651, 1647, 1648, 1652, 1648, 1649, 1653, 1649, 1650, 1654, 1650, 1645, 1654, 1646, 1651, 1654, 1651, 1652, 1656, 1652, 1653, 1657, 1653, 1654, 1658, 1654, 1651, 1655, 1655, 1656, 1660, 1656, 1657, 1661, 1657, 1658, 1662, 1658, 1655, 1659, 1659, 1660, 1663, 1661, 1665, 1664, 1662, 1666, 1665, 1662, 1659, 1666, 1663, 1664, 1667, 1665, 1668, 1667, 1666, 1663, 1667, 1631, 1630, 1629, 1669, 1670, 1674, 1670, 1675, 1674, 1671, 1676, 1675, 1671, 1677, 1676, 1671, 1669, 1672, 1673, 1679, 1678, 1674, 1680, 1679, 1675, 1681, 1680, 1676, 1682, 1681, 1676, 1677, 1683, 1677, 1672, 1678, 1679, 1688, 1684, 1680, 1685, 1688, 1680, 1681, 1686, 1681, 1682, 1686, 1682, 1683, 1687, 1678, 1684, 1687, 1684, 1688, 1689, 1671, 1670, 1669, 1685, 1689, 1688 ],
          m: [ 6, 6, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 6, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 6, 6, 6, 6, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1 ],
          colors: [ "#306655", "#67927A", "#BE8244", "#222D2A", "#D6B885", "#734232", "#22463F" ]
        };
        const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
        for (const [name, p] of Object.entries({
          ...parts,
          beast: {
            kind: "tile"
          }
        })) {
          const g = new T.BufferGeometry, key = "detail" + name;
          let v = [], c = [], uv = [];
          if ("beast" === name) {
            const colors = orn.colors.map(h => new T.Color(h));
            for (let i = 0; i < orn.f.length; i++) {
              const j = 3 * orn.f[i];
              v.push(orn.v[j], orn.v[j + 2], orn.v[j + 1]);
              c.push(...colors[orn.m[Math.floor(i / 3)]].toArray());
            }
          } else {
            v = Array.from(new Int16Array(bytes(p.p).buffer), n => 1e-4 * n);
            c = Array.from(bytes(p.c), n => (n / 255) ** 2);
          }
          for (let i = 0; i < v.length; i += 9) {
            for (let j = 0; j < 3; j++) for (const a of [ v, c ]) [a[i + 3 + j], a[i + 6 + j]] = [ a[i + 6 + j], a[i + 3 + j] ];
            for (let j = i; j < i + 9; j += 3) uv.push(.85 * (v[j] + .45 * v[j + 2]), 1.12 * (v[j + 1] + .37 * v[j + 2]));
          }
          g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
          g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
          g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
          g.computeVertexNormals();
          geo[key] = g;
          const stone = "stone" === p.kind, wood = "wood" === p.kind;
          material[key] = new T.MeshStandardMaterial({
            color: 16777215,
            vertexColors: !0,
            roughness: stone ? .86 : wood ? .73 : .35,
            metalness: wood || stone ? 0 : .084,
            bumpMap: stone ? tx.granite : wood ? tx.timber : tx.patina,
            bumpScale: stone ? .018 : wood ? .011 : .004
          });
        }
      }();
      const old = seed;
      seed = 390312;
      for (const [y, w, h, m] of [ [ 3.886, 8.073, .082, "old" ], [ 3.932, 8.17, .068, "step" ], [ 3.981, 8.26, .048, "stone" ] ]) carveBoard34(m, 0, 0, y, w + 2 * cityExtra28, h, w + 2 * cityExtra28, [ loft34.buildings[0].cut ], 1);
      const rad = .5 * Math.PI;
      for (let k = 0; k < 4; k++) {
        const a = k * rad, X = Math.sin(a), Z = Math.cos(a);
        const lay = (m, x, y, z, w, h, d) => cube(m, Z * x + X * z, y, Z * z - X * x, w, h, d, a);
        for (let i = 0; i < 8; i++) {
          const pitch = .981 + cityExtra28 / 4, x = (i - 3.5) * pitch;
          detail22("rail", Z * x + X * (3.923 + cityExtra28), 4.022, Z * (3.923 + cityExtra28) - X * x, a, pitch / .981, 1, 1, .905 + .12 * Math.sin(4 * i + 12 * k) ** 2);
          lay("old", x - .5 * pitch, 4.35, 3.923 + cityExtra28, .177, .765, .24);
          lay("step", x - .5 * pitch, 4.736, 3.923 + cityExtra28, .214, .093, .277);
        }
        lay("step", 0, 4.731, 3.923 + cityExtra28, 7.831 + 2 * cityExtra28, .093, .228);
      }
      for (let i = 0; i < 3; i++) {
        const y = [ 4.01, 7.175, 10.36 ][i], w = [ 5.04, 4.77, 4.58 ][i], H = 2 === i ? 2.51 : 2.153, eave = y + H + .691;
        frame(y, w, w, H, 4);
        under22(w, y, H, [ 3.95, 3.71, 4.13 ][i], 2 === i ? .54 : .362, i);
        for (let s of [ -1, 1 ]) for (let t of [ -1, 1 ]) {
          post(2.015 * s, y, 2.015 * t, H + .068, .269, "beam");
          cube("pine", 2.015 * s, y + H - .084, 2.015 * t, .341, .309, .341);
        }
        for (let a = 0; a < 4; a++) {
          const c = Math.cos(rad * a), s = Math.sin(rad * a);
          for (let j = -1; j <= 1; j += 2) beam("beam", [ 2 * s + j * c * 2, y + H - .59, 2 * c - j * s * 2 ], [ 2.96 * s + j * c * 2.96, y + H + .57, 2.96 * c - j * s * 2.96 ], .165, !0);
        }
        if (i < 2) pavilionRoof(eave - .096, i ? 7.42 : 7.9, i ? 7.42 : 7.9, .396, 5.18, 5.18, .362, !1); else {
          gallery(y, 5.93, 5.93, .81, !0);
          pavilionRoof(13.554, 8.26, 8.26, .858, 3.84, 3.84, .54, !1);
          for (let j = 0; j < 4; j++) {
            const a = j * rad, S = Math.sin(a), C = Math.cos(a);
            const pt = (u, v, h) => [ u * C + v * S, h, v * C - u * S ];
            const P = (u, v, h = 0) => pt(u, v, 15.723 - 1.316 * (Math.abs(u) / 1.949) ** .85 + h);
            for (let dir of [ -1, 1 ]) {
              const r = 1.95 * dir;
              triangles("dark", [ [ pt(0, 1.895, 14.36), pt(r, 1.895, 14.36), P(0, 1.895), P(0, 1.895) ] ]);
              beam("pine", pt(0, 1.925, 14.39), pt(r, 1.925, 14.39), .122, !0);
              let faces = [];
              for (let t = 0; t < 20; t++) {
                let u = r * t / 20, v = r * (t + 1) / 20;
                faces.push([ P(u, Math.abs(u)), P(u, 2.04), P(v, 2.04), P(v, Math.abs(v)) ]);
                for (let n = 0; n <= 11; n++) {
                  const l = 2.04 - .17 * n;
                  l > Math.abs(v) && beam("head", P(u, l, .011), P(v, l, .011), .086);
                }
                beam("head", P(u, 2.045, .074), P(v, 2.045, .074), .153);
                beam("beam", P(u, 2, -.063), P(v, 2, -.063), .118, !0);
                t % 3 == 0 && t <= 15 && beam("pine", pt(u, 1.935, 14.42), P(u, 1.935, -.03), .069, !0);
              }
              triangles("glaze28", faces);
              const p = pt(4.023 * dir, 4.023, 14.28);
              bead("head", ...p, .222, .34, .212);
              beam("head", p, pt(4.152 * dir, 4.152, 14.563), .107);
            }
            beam("head", pt(0, 0, 15.803), pt(0, 2.21, 15.803), .212);
            bead("head", ...pt(0, 2.092, 15.878), .245, .254, .267);
            beam("head", pt(0, 2.113, 15.85), pt(0, 2.292, 16.002), .109);
          }
          bead("bronze", 0, 15.881, 0, .381, .295, .381);
        }
      }
      seed = old;
    }();
  } else {
    if (cross14) crossBase14(); else {
      let p = new T.Shape;
      p.moveTo(-5.96, 0);
      p.lineTo(-1.8, 0);
      p.lineTo(-1.8, 3.02);
      p.absarc(0, 3.02, 1.8, Math.PI, 0, !0);
      p.lineTo(1.8, 0);
      p.lineTo(5.96, 0);
      p.lineTo(5.96, 6.57);
      p.lineTo(-5.96, 6.57);
      p.closePath();
      relief("plinth", p, 7.64, 0, 4.22);
      for (let k = 0; k < 35; k++) {
        let a = k * Math.PI / 35, b = a + .0875;
        const po = (a, r) => [ r * Math.cos(a), 3.02 + r * Math.sin(a) ];
        face("stone", [ po(a, 1.805), po(a, 2.017), po(b, 2.017), po(b, 1.805) ], .134, 3.81, 1.2);
      }
      for (let s of [ -1, 1 ]) for (let i = 0; i < 8; i++) cube("stone", 1.91 * s, .189 + .377 * i, 3.818, .213, .367, .135);
      cube("stone", 0, 5.82, 3.84, 1.66, .68, .105);
      cube("stone", 0, 5.82, 3.902, 1.49, .54, .046);
      for (let k of [ -1, 1 ]) {
        cube("step", .74 * k, 5.82, 3.934, .052, .548, .064);
        cube("step", 0, 5.82 + .254 * k, 3.934, 1.49, .05, .064);
      }
    }
    for (let i = 0; i < 4; i++) cube(1 === i ? "head" : "stone", 0, 6.47 + .148 * i, 0, 12.03 + .133 * i, .15, 7.73 + .148 * i);
    gallery(6.97, 12.28, 8.01, .78);
    frame(7.06, 7.14, 5.81, 3.32, 4);
    pavilionRoof(11.23, 11.58, 9.64, 1.15, 7.42, 5.3, .55, !1);
    cube("dark", 0, 12.4, 0, 7.57, .35, 5.38);
    for (let j = 0; j < 3; j++) cube(2 === j ? "bar" : "beam", 0, 12.57 + .14 * j, 0, 7.6 - .37 * j, .148, 5.49);
    gallery(12.91, 6.09, 5.44, .81, !1);
    for (let i = 0; i < 12; i++) bracket(.567 * (i - 5.5), 12.4, 2.625, 0, .89);
    for (let k of [ -1, 1 ]) {
      cube("beam", 0, 14.13, 2.69 * k, 4.89, 1.14, .136);
      for (let j = -3; j <= 3; j++) {
        cube("bar", .625 * j, 14.14, 2.781 * k, .545, .89, .062);
        cube("pine", .625 * j, 14.14, 2.808 * k, .446, .77, .042);
        cube("stone", .625 * j, 14.14, 2.829 * k, .37, .68, .029);
      }
      for (let j of [ -1, 1 ]) cube("pine", 0, 14.14 + .56 * j, 2.82 * k, 4.96, .117, .184);
    }
    frame(12.91, 4.78, 4.98, 2.94, 4);
    pavilionRoof(16.66, 9.52, 8.93, 1.12, 4.16, 3.74, .53, !0);
    for (let s of [ -1, 1 ]) {
      beam("head", [ 1.78 * s, 17.78, -1.99 ], [ 1.78 * s, 17.78, 2.18 ], .27);
      for (let k of [ -1, 1 ]) {
        beam("head", [ 1.76 * s, 17.78, 1.83 * k ], [ 1.62 * s, 19.88, 1.83 * k ], .26);
        bead("slate", 1.61 * s, 19.94, 1.83 * k, .38, .28, .34);
        beam("head", [ 1.5 * s, 19.67, 1.83 * k ], [ 1.89 * s, 19.83, 1.83 * k ], .145);
        bead("head", 1.58 * s, 20.18, 1.84 * k, .16, .31, .15);
      }
    }
    beam("bronze", [ 0, 19.72, 1.52 ], [ 0, 21.33, 1.52 ], .121);
    for (let k = 0; k < 4; k++) bead("bronze", 0, 20.22 + .288 * k, 1.52, .32 - .056 * k, .28, .32 - .056 * k);
  }
}
