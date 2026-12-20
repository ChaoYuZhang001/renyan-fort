const {
  axis: axis16, arms: arms16, wall: wallPlan, stairs: southStairs, stairways, nearestStair, yard: familyPlan,
  streets: streets24, corners: corners22, bowed: bowed22, edges: edges18, gates: gates18,
  perimeter: perimeter22, tower: [KX, KZ], closest: closest22, inside: inside22, playerRadius
} = window.fortPlan;

function mainX16(z) {
  const l = axis16;
  for (let i = 1; i < l.length; i++) {
    let [x, y] = l[i], [u, v] = l[i - 1];
    if (z <= y) return u + (x - u) * clamp((z - v) / (y - v), 0, 1);
  }
  return l.at(-1)[0];
}

const tablets27 = [ [ "上东门", "仁岩堡", "门楼内供奉福、禄、寿三星。" ], [ "中东门", "中東門", "门楼内供奉关帝。" ], [ "下东门", "晉陽", "门楼内供奉文昌帝君。" ], [ "正南门", "南門", "门外向南通行。" ], [ "西南门", "沙河鎮", "门楼内供奉土地爷。" ], [ "上西门", "上西門", "门楼窑供奉黑龙。" ], [ "下西门", "下西門", "门楼供奉财神。" ] ];

let eastPanel27 = null;

function stamp27(file, bump) {
  const tex = sceneTexture(file);
  tex.colorSpace = bump ? T.NoColorSpace : T.SRGBColorSpace;
  tex.anisotropy = Math.min(quality.anisotropy, 4);
  return tex;
}

const stops27 = [];

function mark27() {
  return 3.32 === ph && cross14 ? stops27.indexOf(lastSpotIndex) : -1;
}

function front27(g) {
  const ratio = Math.max(.26, innerWidth / innerHeight);
  const v = ratio < 1 ? Math.tan(39 * Math.PI / 180) : Math.tan(32 * Math.PI / 180);
  const dist = 2.747 + Math.max(1.22 / v, 1.57 / (v * ratio));
  return [ g.title + " · " + tablets27.find(q => q[0] === g.title)[1], ...g.E.q(g.t, dist), -g.a, 0, 3.32 ];
}

const niches28 = [ "福禄寿三星", "关帝", "文昌帝君", "南门楼上", "土地爷", "黑龙窑龛", "财神" ];

const caveSign30 = i => 1;

const iconNames28 = [ [ "fu", "lu", "shou" ], [ "guan" ], [ "wen" ], [], [ "tudi" ], [ "long" ], [ "cai" ] ];

function gate18(x, z, a, title) {
  const saved = seed;
  // Keep the opening and framing common to all seven portals but do not
  // repeat the same block-by-block repairs around every archivolt.
  seed = 408219 + 4177 * gates18.findIndex(g => g.title === title);
  const C = Math.cos(a), S = Math.sin(a), pi = Math.PI;
  const pt = (u, y, v) => {
    wide22 && y > 7 && (v *= post22 / 1.802);
    return [ x + C * u + S * v, y, z - S * u + C * v ];
  };
  const block = (m, u, y, v, b, h, d, t = 1) => cube(m, ...pt(u, y, v), b, h, d, a, 0, t);
  const slab = (m, u, y, v, b, h, d, t = 1) => panelBox(m, ...pt(u, y, v), b, h, d, a, 2.9, t);
  const rod = (m, p, q, r, sq = !1, t = 1) => beam(m, pt(...p), pt(...q), r, sq, t);
  const ball = (m, u, y, v, b, h = b, d = b) => {
    dummy.position.set(...pt(u, y, v));
    dummy.rotation.set(0, a, 0);
    submit("bead", m, b, h, d);
  };
  if (!material.g18green) for (const [key, color] of [ [ "g18green", 4483417 ], [ "g18gold", 11764035 ] ]) material[key] = new T.MeshStandardMaterial({
    map: tx.patina,
    color: color,
    side: T.DoubleSide,
    roughness: .34
  });
  const R = wallPlan.archRadius;
  function masonry(m, shape, from, to, gain) {
    const g = new T.ExtrudeGeometry(shape, {
      depth: to - from,
      curveSegments: 19,
      bevelEnabled: !1
    });
    const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, t = [];
    for (let j = 0; j < p.count; j++) {
      const u = p.getX(j), y = p.getY(j), v = (from + p.getZ(j)) * (1 - y / 30);
      const front = Math.abs(n.getZ(j)) > .92, top = Math.abs(n.getY(j)) > .6;
      uv.setXY(j, (front || top ? u : v) / 3.75, (top && !front ? v : y) / 3.75);
      p.setXYZ(j, u, y, v);
      t.push(gain, gain, gain);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(t, 3));
    g.computeVertexNormals();
    g.rotateY(a);
    g.translate(x, 0, z);
    batchGeom(g, m);
  }
  const arc = wallPlan.traceArch(new T.Shape, .026);
  masonry("plinth", arc, -3, 3, .91);
  vaultLining48(pt,gates18.findIndex(g=>g.title===title));
  const label = tablets27.find(q => q[0] === title)?.[1];
  const east = "上东门" === title, plaque = east ? "east27_stone" : "gate18_" + title;
  east ? function() {
    if (material.east27_stone) return;
    const art = stamp27("assets/surface-6eddc1517685.jpg", !1);
    const deep = stamp27("assets/surface-b9aaf32404cf.jpg", !0);
    material.east27_stone = new T.MeshStandardMaterial({
      map: art,
      bumpMap: deep,
      bumpScale: .011,
      roughness: .91,
      side: T.FrontSide
    });
  }() : label && function(key, letters) {
    if (material[key]) return;
    const c = document.createElement("canvas"), w = c.width = 1024, h = c.height = 500, ctx = c.getContext("2d");
    const tone = ctx.createLinearGradient(0, 0, 121, h);
    tone.addColorStop(0, "#938572");
    tone.addColorStop(.49, "#786e60");
    tone.addColorStop(1, "#675d52");
    ctx.fillStyle = tone;
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#ac9e84";
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, w - 64, h - 64);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    const seq = [ ...letters ].reverse(), size = seq.length > 3 ? 221 : 288;
    ctx.font = size + "px KaiTi, STKaiti, FangSong, serif";
    for (const [i, ch] of seq.entries()) {
      const x = w / 2 + (i - (seq.length - 1) / 2) * size * 1.016, y = .55 * h;
      ctx.lineWidth = 11;
      ctx.strokeStyle = "#32271e";
      ctx.strokeText(ch, x, y - 3);
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#d3bb8b";
      ctx.strokeText(ch, x, y);
      ctx.fillStyle = "#f0dba8";
      ctx.fillText(ch, x, y);
    }
    const im = ctx.getImageData(0, 0, w, h);
    for (let i = 0; i < im.data.length; i += 4) {
      const gain = (.82 + .37 * rand()) * (rand() > .991 ? .53 : 1);
      for (let j = 0; j < 3; j++) im.data[i + j] *= gain;
    }
    ctx.putImageData(im, 0, 0);
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = Math.min(quality.anisotropy, 4);
    material[key] = new T.MeshStandardMaterial({
      map: map,
      roughness: .91,
      side: T.FrontSide
    });
  }(plaque, label);
  const pol = (r, t) => [ r * Math.cos(t), 2 + r * Math.sin(t) ];
  for (const s of [ -1, 1 ]) {
    for (let i = 0; i < 31; i++) {
      const l = pi * i / 31 + .002, h = pi * (i + 1) / 31 - .002;
      const shade = rand(), depth = 3.105 + .026 * shade + (i === 15 ? .023 : 0);
      masonry(shade < .29 ? "stone" : "step", new T.Shape([ pol(R, l), pol(1.828, l), pol(1.828, h), pol(R, h) ].map(t => new T.Vector2(...t))), s < 0 ? -depth : 2.991, s < 0 ? -2.991 : depth, .68 + .42 * shade);
      const P = t => [ 1.885 * Math.cos(t), 2 + 1.885 * Math.sin(t), s * (3.061 - .1 * (2 + 1.885 * Math.sin(t))) ];
      rod("step", P(l), P(h), .101, !0, .96);
    }
    for (const e of [ -1, 1 ]) {
      for (let j = 0; j < 7; j++) {
        const y = 2 * (j + .5) / 7;
        block("step", 1.682 * e, y, s * (3.039 - .1 * y), .364, 2 / 7 - .01, .144, .91 + .19 * rand());
      }
      for (let i = 0; i < 6; i++) slab("step", e * (1.817 + .612 * (i + .5)), .234, 2.967 * s, .601, .466, .189, .83 + .23 * rand());
      block("stone", 1.731 * e, 1.949, 2.831 * s, .459, .147, .233, .9);
      block("stone", 1.734 * e, .261, 3.009 * s, .465, .522, .206);
      if (s > 0) {
        block("step", 1.526 * e, .14, 0, .051, .288, 5.95);
        for (let j = 0; j < 6; j++) block("old", 1.526 * e, 1.939, .917 * (j - 2.5), .051, .107, .91, .91 + .2 * rand());
      }
    }
    if (s > 0 && label) {
      block("step", 0, 4.93, 2.553, 2.91, 1.586, .244);
      block("stone", 0, 4.93, 2.675, 2.726, 1.424, .121);
      for (let j of [ -1, 1 ]) {
        block("head", 0, 4.93 + .643 * j, 2.737, 2.612, .097, .073);
        block("head", 1.247 * j, 4.93, 2.737, .096, 1.205, .074);
        block("step", 0, 4.93 + .726 * j, 2.678, 2.809, .071, .124);
      }
      const sign = new T.PlaneGeometry(2.398, 1.171);
      sign.rotateY(a);
      sign.translate(...pt(0, 4.93, 2.747));
      if (east) {
        eastPanel27 = direct(sign, plaque);
        eastPanel27.userData.caption = "仁岩堡";
      } else batchGeom(sign, plaque);
    }
    for (let [m, y, d, w] of [ [ "old", 6.45, .19, .123 ], [ "stone", 6.621, .26, .205 ], [ "head", 6.83, .31, .139 ] ]) block(m, 0, y, s * (3 - .1 * y), 11, w, d);
    for (let i = 0; i < 26; i++) block("old", .419 * (i - 12.5), 6.54, 2.439 * s, .229, .145, .184, .88 + .17 * rand());
    if (wide22) for (const [y, h, d] of [ [ 6.55, .21, 5.18 ], [ 6.737, .186, 5.79 ], [ 6.882, .12, 6.29 ], [ 6.932, .136, 6.74 ] ]) s > 0 && slab("step", 0, y, 0, 11.11, h, d);
    !wide22 && s > 0 && slab("step", 0, 6.923, 0, 11.11, .154, 4.72);
    slab("masonry", 0, 7.352, 2.124 * s, 10.99, .708, .327);
    block("step", 0, 7.766, 2.124 * s, 10.99, .13, .413);
    for (let t of [ -1, 1 ]) for (let i = 0; i < 2; i++) {
      const center=t*(4.258+.876*i);
      if(s>0)embrasure48(pt,block,center,s,.95+.055*Math.cos(center+x));
      else {
        block("masonry",center,7.994,2.121*s,.632,.392,.329);
        block("head",center,8.207,2.121*s,.69,.069,.386);
      }
    }
    for (let k = -3; k <= 3; k++) {
      let u = 1.226 * k;
      if (k % 2) {
        block("stone", u, 7.149, 1.802 * s, .379, .298, .397);
        block("step", u, 7.327, 1.802 * s, .437, .095, .443);
        rod("lac", [ u, 7.335, 1.802 * s ], [ u, 9.922, 1.802 * s ], .234);
        block("bronze", u, 7.45, 1.802 * s, .237, .061, .236);
        for (let e of [ -1, 1 ]) Math.abs(u + .49 * e) < 3.8 && rod("beam", [ u, 9.02, 1.802 * s ], [ u + .49 * e, 9.479, 1.802 * s ], .079, !0);
        if (s > 0) {
          block("beam", u, 9.423, 0, .202, .28, wide22 ? 5.54 : 3.78);
          block("pine", u, 9.827, 0, .188, .542, .19);
          for (let q of [ -1, 1 ]) rod("beam", [ u, 9.54, 1.46 * q ], [ u, 10.043, .32 * q ], .119, !0);
        }
      }
      bracket(...pt(u, 9.606, 1.815 * s), a + (s < 0 ? pi : 0), .767);
    }
    for (let [m, y, w, h] of [ [ "beam", 9.443, .23, .204 ], [ "pine", 9.562, .236, .064 ], [ "g18green", 9.608, .24, .037 ], [ "beam", 9.998, .298, .112 ] ]) block(m, 0, y, 1.802 * s, 7.73, h, w);
    block("beam", 0, 7.879, 1.813 * s, 7.445, .115, .114);
    for (let j = 0; j < 3; j++) {
      let u = 2.452 * (j - 1);
      block("pine", u, 9.173, 1.811 * s, 2.221, .063, .132);
      for (let k = -4; k <= 4; k++) block("beam", u + .227 * k, 9.263, 1.812 * s, .044, .226, .081);
    }
  }
  block("beam", 0, 10.045, 0, 7.61, .149, wide22 ? 5.79 : 3.88);
  const sheets = [], under = [];
  function roof(lower, b, d, base, h, rb, rd) {
    function P(s, u, v, t, q = 0) {
      const up = (lower ? .428 : .365) * (Math.abs(u) * Math.abs(v)) ** 4 * (1 - t) ** 2;
      return [ s * u * ((1 - t) * b + rb * t), base + h * (.49 * t + .51 * t * t) + up + q, s * v * (d * (1 - t) + rd * t) ];
    }
    for (let s of [ -1, 1 ]) {
      for (let flank = 0; flank < 2; flank++) {
        const N = flank ? lower ? 28 : 22 : lower ? 46 : 40;
        const Q = (u, f, g = 0) => flank ? P(s, 1, u, f, g) : P(s, u, 1, f, g);
        const M = lower ? 3 : 5;
        lap48(Q,pt,N,M,lower,flank,s,gates18.findIndex(g=>g.title===title));
        for (let i = 0; i < N; i++) {
          const u = 2 * i / N - 1, v = u + 2 / N;
          for (let j = 0; j < M; j++) {
            const l = j / M, f = (j + 1) / M;
            sheets.push([ Q(u, l), Q(v, l), Q(v, f), Q(u, f) ].map(p => pt(...p)));
            under.push([ Q(u, l, -.121), Q(v, l, -.121), Q(v, f, -.121), Q(u, f, -.121) ].map(p => pt(...p)));
            (lower || !flank || j < 3 || i % 2 == 0) && rod("g18green", Q(u, l, .027), Q(u, f, .027), .087 - .025 * l, !1, .77 + .29 * rand());
          }
          rod("pine", Q(u, 0, -.127), Q(v, 0, -.127), .119, !0);
          rod("g18green", Q(u, 0, -.037), Q(v, 0, -.037), .069, !0);
          ball("g18green", ...Q(u, 0, .026), .109, .109, .111);
          i % 2 == 0 && rod("beam", Q(u, 0, -.164), Q(u, .491, -.166), .102, !0);
        }
      }
      for (const f of [ -1, 1 ]) {
        const Q = (t, g) => P(s, 1, f, t, g);
        for (let i = 0; i < 8; i++) rod("g18green", Q(i / 8, .129), Q((i + 1) / 8, .129), .166);
        ball("g18gold", ...Q(.024, .15), .134, .18, .139);
      }
    }
  }
  roof(!0, 4.887, 3.11, 10.177, .808, 3.107, 1.472);
  block("dark", 0, 11.236, 0, 6.297, .97, wide22 ? 4.54 : 3.047);
  for (const s of [ -1, 1 ]) {
    for (const [y, b, h, d, m] of [ [ 11.064, 6.491, .132, 3.226, "lac" ], [ 11.146, 6.48, .034, 3.215, "bar" ], [ 11.73, 6.525, .179, 3.336, "beam" ], [ 11.838, 6.575, .054, 3.378, "pine" ], [ 12.082, 6.753, .149, 3.524, "beam" ] ]) s > 0 && block(m, 0, y, 0, b, h, d * post22 / 1.802);
    for (let i = -3; i <= 3; i++) {
      const u = 1.046 * i;
      block("lac", u, 11.407, 1.543 * s, .141, .607, .158);
      bracket(...pt(u, 11.866, 1.6 * s), a + (s < 0 ? pi : 0), .571);
      if (3 !== i) {
        for (let j = 1; j <= 5; j++) block("pine", u + .174 * j, 11.397, 1.537 * s, .038, .509, .049);
        for (let j of [ -1, 1 ]) block("pine", u + .531, 11.409 + .114 * j, 1.548 * s, 1.04, .036, .051);
      }
    }
    for (let i = -1; i <= 1; i++) {
      block("lac", 3.136 * s, 11.407, .769 * i, .147, .607, .144);
      bracket(...pt(3.208 * s, 11.866, .769 * i), a + s * pi * .5, .571);
    }
    for (let j = -9; j <= 9; j++) block("pine", 3.151 * s, 11.397, .155 * j, .061, .509, .036);
    for (let j of [ -1, 1 ]) block("pine", 3.16 * s, 11.409 + .114 * j, 0, .076, .036, 3.166);
  }
  roof(!1, 4.113, 2.414, 12.284, 1.728, 2.186, 0);
  triangles("g18green", sheets, 1.93);
  triangles("beam", under, 2.33);
  for (let [m, y, w, height, d] of [ [ "g18green", .086, 4.59, .221, .3 ], [ "g18gold", .211, 4.613, .059, .32 ], [ "g18green", .304, 4.56, .138, .281 ], [ "g18green", .409, 4.64, .084, .355 ] ]) block(m, 0, 14.012 + y, 0, w, height, d);
  for (let k = -7; k <= 7; k++) for (let f of [ -1, 1 ]) ball("g18gold", .259 * k, 14.314, .142 * f, .057, .069, .033);
  ridge48(frame23(x,0,z,a),gates18.findIndex(g=>g.title===title));
  !function(x, z, a, title) {
    const {put: P, box: B, beam: L} = frame23(x, 0, z, a);
    const i = [ "上东门", "中东门", "下东门", "正南门", "西南门", "上西门", "下西门" ].indexOf(title);
    const v = [ .885, .948, .966, .941, .803, .872, .925 ][i];
    P("lintel24", "dressed23", 0, 5.716, 2.57, 1.06, 1, 1.3, v);
    for (let s of [ -1, 1 ]) {
      const depth = post22 * s;
      for (let n of [ -3, -1, 1, 3 ]) {
        const X = 1.226 * n;
        P("padstone24", "dressed23", X, 7.021, depth, .94, 1.14, .94, v);
        for (let k of [ -1, 1 ]) Math.abs(n + k) < 3.5 && P("brace24", "lac24", X + .076 * k, 9.34, depth, .95, .79, 1.44, 1.16, 0, k > 0 ? 0 : Math.PI);
      }
      for (let n of [ -1, 0, 1 ]) {
        const X = 2.452 * n;
        B("ox24", X, 8.123, depth, 2.22, .07, .119);
        for (let e of [ -1, 1 ]) P("railing24", "lac24", X + .556 * e, 7.897, depth, 1.113, 1.051, 1.64, v);
        B("lac24", X, 8.437, depth, 2.24, .102, .156);
        P("flower24", "brass24", X, 9.443, depth + .122 * s, .823, .58, 1, .95, 0, 1 === s ? 0 : Math.PI);
      }
      const u = 1.429 * s;
      for (let j = 0; j < 8; j++) B("post23", u, 1.082, .184 * (j + .5) - 1.71, .122, 2.12, .18, (.68 + .162 * Math.cos(11 * j + i)) * v);
      for (let y of [ .24, 1.066, 1.926 ]) {
        B("lac24", u - .07 * s, y, -.965, .06, .109, 1.464);
        P("hinge24", "iron23", u - .118 * s, y, -.962, 1.275, 1, 1, v, 0, -s * Math.PI / 2);
      }
      for (let j of [ -1, 1 ]) {
        P("drum24", "dressed23", 2.105 * s, .01, 3.376 * j, .96, .98, .94, v, 0, j < 0 ? Math.PI : 0);
        for (let k = 0; k < 4; k++) B("gray24", s * (2.63 + .685 * k), .083, 3.335 * j, .676, .166, .491, v + .039 * Math.sin(i + k));
      }
    }
    if ("上西门" === title) {
      const u = 11.5, d = 11;
      B("dressed23", 18.46, -.141, 11, 6.234, .54, 3.94, .9);
      for (let e of [ -1, 1 ]) {
        B("gray24", 17.86, .176, 11 + 1.88 * e, 9.951, .276, .283);
        B("dressed23", 17.86, .33, 11 + 1.88 * e, 9.993, .074, .317);
        for (let j = 0; j < 5; j++) P("bridge24", "dressed23", 13.23 + 2.254 * j, .146, 11 + 1.88 * e, .85, .901, .85);
      }
      for (let side of [ -1, 1 ]) {
        P("lintel24", "dressed23", u + 1.23 * side, 4.18, d, 1.35, 1.07, 1.33, .87, 0, .5 * Math.PI * side);
        for (let j of [ -1, 1 ]) P("drum24", "ashlar23", u + 1.63 * side, .111, d + 1.925 * j, .82, .78, .84, .9, 0, .5 * Math.PI * side);
      }
    }
  }(x, z, a, title);
  !function(i) {
    const g = gates18[i], {x: x, z: z, a: a} = g;
    const F = frame23(x, 0, z, a);
    const X = 3.88;
    const b = F.box, P = (F.beam, F.put);
    const block = (u, v, w, d) => oriented14.push([ ...g.E.q(g.t + u, v), g.E.c, g.E.s, .5 * w + .209, .5 * d + .209 ]);
    const slab = (m, u, y, v, w, h, d) => panelBox(m, ...F.pt(u, y, v), w, h, d, a, 2.31);
    for (let s of [ -1, 1 ]) {
      slab("old", X + 1.309 * s, .717, -5.476, .375, 1.454, 4.473);
      slab("step", X + 1.309 * s, .16, -5.52, .414, .331, 4.47);
      block(X + 1.309 * s, -5.467, .399, 4.524);
      slab("stone", X + 1.308 * s, 1.427, -5.504, .43, .127, 4.506);
      for (let t of [ -1, 1 ]) {
        let u = 3.84 * t, v = s * (foot28 + .226);
        if (s > 0 || 1 !== t) {
          let D = Math.abs(v) - 2.74;
          if (D > .1) {
            const sh = new T.Shape;
            sh.moveTo(0, -.04);
            sh.lineTo(D, -.04);
            sh.lineTo(0, 2.46);
            sh.closePath();
            const geo28 = new T.ExtrudeGeometry(sh, {
              depth: 3.26,
              bevelEnabled: !1
            });
            geo28.rotateY(-s * Math.PI / 2);
            geo28.translate(u + 1.63 * s, 0, 2.74 * s);
            geo28.rotateY(a);
            geo28.translate(x, 0, z);
            batchGeom(geo28, "plinth");
          }
        }
      }
    }
    slab("old", X, 1.426, -3.24, 2.983, 2.853, .38);
    block(X, -3.234, 3.03, .417);
    slab("step", X, .033, -5.453, 2.25, .098, 4.443);
    for (let j = 0; j < 27; j++) {
      let a0 = j * Math.PI / 27 + .0016, a1 = (j + 1) * Math.PI / 27 - .0016;
      const curve = (r, t) => [ X + r * Math.cos(t), 1.43 + r * Math.sin(t) ];
      const poly = new T.Shape([ curve(1.112, a0), curve(1.382, a0), curve(1.382, a1), curve(1.112, a1) ].map(q => new T.Vector2(...q)));
      const roof = new T.ExtrudeGeometry(poly, {
        depth: 4.68,
        bevelEnabled: !1
      });
      roof.translate(0, 0, -7.799);
      roof.rotateY(a);
      roof.translate(x, 0, z);
      batchGeom(roof, j % 4 ? "old" : "masonry");
      const t = .5 * (a0 + a1);
      b("step", X + 1.25 * Math.cos(t), 1.43 + 1.25 * Math.sin(t), -7.81, .292, .137, .169, .84 + .094 * Math.cos(j), 0, 0, t);
    }
    for (let s of [ -1, 1 ]) {
      b("post23", X + .985 * s, 1.051, -7.533, .096, 2.051, .113);
      b("beam", X + .916 * s, 1.04, -7.079, .078, 1.875, .979);
      for (let y of [ .363, 1.623 ]) b("iron", X + .871 * s, y, -7.075, .055, .095, .932);
      block(X + .941 * s, -7.07, .111, 1.077);
    }
    b("beam", X, 2.071, -7.529, 1.897, .119, .193);
    for (let k = -4; k <= 4; k++) {
      const h=Math.sqrt(1.108**2-(.154*k)**2)-.69;
      b("pine",X+.154*k,2.112+h*.5,-7.541,.038,h,.041);
    }
    b("boards", X, .338, -4.151, 2.121, .517, 1.188);
    b("raw23", X, .625, -4.156, 2.178, .101, 1.211);
    b("gray24", X + .169, .694, -4.116, 1.614, .069, .971);
    b("ochre24", 3.274, .775, -4.088, .342, .127, .535);
    P("pot23", "ash", 4.743, .082, -5.104, .435, .518, .435);
    block(X, -4.144, 2.134, 1.252);
    block(4.765, -5.122, .425, .448);
    if (3 === i) return;
    const [fx, fz] = g.E.q(g.t, 1.21);
    const f = frame23(fx, 7, fz, a + Math.PI), B = f.box;
    const w = 0 === i ? 2.087 : 1.866;
    B("lac24", 0, 1.183, -.371, w, 2.242, .091);
    B("post23", 0, .221, .014, w, .441, .714);
    B("brass24", 0, .166, .014, w + .015, .027, .719);
    B("lac24", 0, .468, .029, w + .046, .087, .794);
    B("brass24", 0, .517, .042, w + .055, .032, .786);
    for (let t of [ -1, 1 ]) {
      B("plum24", t * (.5 * w - .048), 1.339, .26, .107, 1.995, .128);
      B("brass24", t * (.5 * w - .047), .629, .258, .13, .035, .149);
      B("post23", t * (.5 * w - .043), 1.288, -.081, .076, 1.756, .518);
      B("beam", t * (.5 * w - .089), 2.137, .138, .261, .154, .511);
    }
    if (5 === i) {
      for (let j = 0; j < 21; j++) {
        let t = (j + .5) * Math.PI / 21;
        B(j % 3 ? "masonry" : "old", .836 * Math.cos(t), 1.391 + .836 * Math.sin(t), .168, .163, .118, .385, .866 + .148 * Math.sin(j), 0, 0, t);
      }
      for (let s of [ -1, 1 ]) B("old", .839 * s, .952, .168, .167, .878, .385);
    }
    B("lac24", 0, 2.225, .055, w + .09, .127, .794);
    B("ochre24", 0, 2.204, .452, w - .094, .035, .024);
    B("beam", 0, 2.319, .054, w + .137, .059, .823);
    for (let [index, k] of iconNames28[i].entries()) {
      let h = 0 === i ? .655 : 4 === i ? 1.021 : 5 === i ? .856 : .819;
      const off = 0 === i ? .605 * (index - 1) : 0;
      for (let [mesh, mat] of cast25[k]) f.put(mesh, mat, off, .534, -.009, h, h, h, 5 === i ? 1.57 : 1.21, 0, .062 * -off);
    }
    f.put("urn24", "tarnish24", 0, .529, .324, .471, .481, .471, .94);
    for (let j = -1; j <= 1; j++) f.beam("chest24", .019 * j, .623, .338, .033 * j, .848, .338, .006, !1);
  }(gates18.findIndex(g => g.title === title));
  seed = saved;
}

const cityHalf28 = 4.4, cityExtra28 = cityHalf28 - 4, foot28 = wallPlan.baseHalf;

function barbican18() {
  const g = gates18[5], a = g.a;
  const box = (m, u, v, y, w, d, h) => {
    const [x, z] = w18.q(g.t + u, v);
    panelBox(m, x, y, z, w, h, d, a, 3.62);
  };
  box("step", 1, 10.98, .035, 23.8, 13.07, .12);
  box("step", 14.85, 11, .081, 5.2, 3.81, .158);
  for (const [u, v, w, d] of [ [ -11.5, 10, 2.4, 16.5 ], [ 0, 18.15, 24.8, 2.4 ], [ 11.5, 5.53, 2.4, 7.94 ], [ 11.5, 15.42, 2.4, 5.84 ], [ 11.5, 11, 2.4, 3 ] ]) {
    const l = 3 === d ? 3.5 : 0;
    box("old", u, v, (l + 6.25) / 2, w, d, 6.25 - l);
    box("head", u, v, 6.34, w + .22, d + .22, .19);
    const side=w<d;
    const width=Math.max(w,d);
    const n=Math.max(1,Math.round(width/2.3));
    const face=side?Math.sign(u)*.991:0;
    const Z=side?0:.995;
    box("masonry",u+face,v+Z,6.642,side?.357:w,side?d:.357,.428);
    box("step",u+face,v+Z,6.896,side?.403:w,side?d:.403,.089);
    box("head",u+face,v+Z,6.071,side?.48:w,side?d:.48,.137);
    for(let k=0;k<n;k++){
      const at=(k+.5)*width/n-width/2;
      const X=u+face+(side?0:at),T=v+Z+(side?at:0);
      const span=Math.min(1.42,.695*width/n);
      for(const sign of [-1,1]){
        const p=sign*(span+.158)/4, len=(span-.158)/2;
        box("old",X+(side?0:p),T+(side?p:0),7.225,side?.37:len,side?len:.37,.58);
      }
      box("old",X,T,7.462,side?.374:.162,side?.162:.374,.115);
      box("head",X,T,7.564,side?.461:span+.083,side?span+.083:.461,.104);
    }
  }
  outerGate48(g);
  const [x, z] = w18.q(g.t + 11.5, 11);
  for (let i = 0; i < 24; i++) {
    const A = i * Math.PI / 24, B = (i + 1) * Math.PI / 24;
    const s = new T.Shape;
    s.moveTo(1.5 * Math.cos(A), 2 + 1.5 * Math.sin(A));
    s.lineTo(1.5 * Math.cos(B), 2 + 1.5 * Math.sin(B));
    s.lineTo(1.5 * Math.cos(B), 3.54);
    s.lineTo(1.5 * Math.cos(A), 3.54);
    let geo = new T.ExtrudeGeometry(s, {
      depth: 2.42,
      bevelEnabled: !1
    });
    geo.translate(0, 0, -1.21);
    geo.rotateY(a + Math.PI / 2);
    geo.translate(x, 0, z);
    batchGeom(geo, "old");
    const c = .5 * (A + B);
    for (let j of [ -1, 1 ]) {
      let [X, Z] = w18.q(g.t + 11.5 + 1.21 * j, 11 + 1.63 * Math.cos(c));
      cube("step", X, 2 + 1.63 * Math.sin(c), Z, .208, .29, .121, a + Math.PI / 2, Math.PI / 2 - c, .83 + .14 * rand());
    }
  }
}

const wide22 = !1, rail22 = wallPlan.crownHalf - .05, post22 = wallPlan.postOffset;

const e18 = edges18[0], w18 = edges18[9], penEdge22 = w18, pen18 = penEdge22.q(22);

function number22(E, total) {
  return Math.round((E.start + E.l) * total / perimeter22) - Math.round(E.start * total / perimeter22);
}

function mitre22(E, v, start) {
  let d = start ? E.prev.a - E.a : E.a - E.next.a;
  return (start ? 1 : -1) * v * Math.tan(.5 * d);
}

function ringPt22(E, u, v) {
  const a = mitre22(E, v, !0), b = mitre22(E, v, !1);
  return E.q(u + (1 - u / E.l) * a + u / E.l * b, v);
}

function deck25(E, start, end, r, base, top, mat, trim) {
  const m = (u, f) => E.q(u + (u < .001 ? mitre22(E, f, !0) : u > E.l - .001 ? mitre22(E, f, !1) : 0), f);
  let polygons = [ [ m(start, -r), m(start, r), m(end, r), m(end, -r) ] ];
  function split(p, axis, b, sign) {
    const o = [];
    for (let i = 0; i < p.length; i++) {
      let a = p[i], c = p[(i + 1) % p.length], v = (a[axis] - b) * sign, w = (c[axis] - b) * sign;
      v >= 0 && o.push(a);
      if (v * w < 0) {
        let t = v / (v - w), q = [ a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t ];
        q[axis] = b;
        o.push(q);
      }
    }
    return o;
  }
  function cut(x, z, w, h) {
    let out = [];
    for (let p of polygons) for (let [k, b, d] of [ [ 0, x - w, -1 ], [ 0, x + w, 1 ], [ 1, z - h, -1 ], [ 1, z + h, 1 ] ]) {
      let frag = split(p, k, b, d);
      frag.length >= 3 && out.push(frag);
      p = split(p, k, b, -d);
      if (!p.length) break;
    }
    polygons = out;
  }
  if (trim) {
    E === penEdge22 && start < 30 && end > 14 && cut(...pen18, 3.485, 3.485);
    18 !== E.i && 19 !== E.i || cut(KX, KZ, 4.5, 4.5);
  }
  const pos = [], uv = [], idx = [], delta = trim ? 2.84 : 2.24;
  function add(p, h, u, v) {
    pos.push(p[0], h, p[1]);
    uv.push(u / delta, v / delta);
  }
  for (let polygon of polygons) {
    let n = polygon.length;
    for (let h of [ top, base ]) {
      const i = pos.length / 3;
      for (let p of polygon) add(p, h, p[0], p[1]);
      for (let j = 1; j < n - 1; j++) h === top ? idx.push(i, i + j, i + j + 1) : idx.push(i, i + j + 1, i + j);
    }
    for (let j = 0; j < n; j++) {
      let a = polygon[j], b = polygon[(j + 1) % n], k = pos.length / 3;
      let key = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? 0 : 1;
      add(a, base, a[key], base);
      add(b, base, b[key], base);
      add(b, top, b[key], top);
      add(a, top, a[key], top);
      idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
  }
  if (!idx.length) return;
  const g = new T.BufferGeometry;
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  batchGeom(g, mat);
}

// Ordinary curtain walls. Brick exterior, rammed earth core.
// The cut follows the existing mitered triangles, without another surface or a new thickness.
const outer36Scene = (() => {
  const note = "堡墙为夯土芯、外包青砖。本版按内外两面包砖复原，内侧包砖范围和厚度待核。南墙石阶供漫游登城，旧时梯道的数量和位置尚待考。";
  let mode = new URLSearchParams(location.search).get("wall") === "earth" ? "earth" : "brick";
  const parts = [], faceUV = [], towerUV = [], edges = new Set();
  let sections = 0, towers = 0, returns = 0;
  function set(next) {
    if (next !== "earth" && next !== "brick") throw Error("wall must be earth or brick");
    mode = next;
    for (const p of parts) {
      p.mesh.material = p[mode];
      const uv = p.mesh.geometry.attributes.uv;
      uv.array.set(mode === "brick" ? p.facing : p.soil);
      uv.needsUpdate = true;
    }
    dirty = true;
    return mode;
  }
  window.outer36 = Object.freeze({
    get mode() { return mode; }, set, note,
    get stats() { return {edges:edges.size, sections, towers, returns, batches:parts.length}; }
  });

  // Each BoxGeometry face has four independent corners. The outward side of every
  // directed edge is local +v, including the two inward turns in the north wall.
  function split(taper, E) {
    const {position:p,normal:n,uv} = taper.attributes;
    const indices = taper.index.array, key = new Map(), outer = [], rest = [];
    const pos = [], norm = [], earthUV = [];
    const local = Array.from({length:p.count},(_,j) => E.uv(p.getX(j),p.getZ(j)));
    // Move both sloping sides and exposed jambs to the same brick batch.
    // Keep the common vertices, so the inner corners and stair landing stay flush.
    let sides = 0;
    for (let f=0; f<indices.length; f+=6) {
      const quad=indices.subarray(f,f+6), u=local[quad[0]][0];
      const outside=quad.every(j=>local[j][1]>0);
      const inside=quad.every(j=>local[j][1]<0);
      const jamb=quad.every(j=>Math.abs(local[j][0]-u)<.0002)
        && (E.g.some(g=>Math.abs(Math.abs(u-g.t)-wallPlan.cut)<.0002)
          || E.i===18 && Math.abs(E.l-u-2.9)<.0002
          || E.i===19 && Math.abs(u-2.9)<.0002);
      if (!outside && !inside && !jamb) {
        rest.push(...quad);
        continue;
      }
      if (jamb) returns++;
      else sides++;
      for (const j of quad) {
        if (!key.has(j)) {
          key.set(j,key.size);
          pos.push(p.getX(j),p.getY(j),p.getZ(j));
          norm.push(n.getX(j),n.getY(j),n.getZ(j));
          earthUV.push(uv.getX(j),uv.getY(j));
          const along=jamb?local[j][1]:(inside?-1:1)*(E.start+local[j][0]);
          faceUV.push(along/3.7,p.getY(j)*1.18/3.7);
        }
        outer.push(key.get(j));
      }
    }
    if (sides!==2) throw Error("Missing curtain wall section " + E.i);
    const panel = new T.BufferGeometry();
    panel.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    panel.setAttribute("normal",new T.Float32BufferAttribute(norm,3));
    panel.setAttribute("uv",new T.Float32BufferAttribute(earthUV,2));
    panel.setIndex(outer);
    taper.setIndex(rest);
    batchGeom(taper,"loess18");
    batchGeom(panel,"wall36Face");
    sections++;
    edges.add(E.i);
  }

  function tower(E,u) {
    // These 28 projections all lie on the field side. Their stone caps stay in place.
    const [x,z] = E.q(u,3.27);
    const g = new T.BoxGeometry(5.12,6.685,4.006);
    const {position:p,normal:n,uv} = g.attributes;
    for (let j=0; j<p.count; j++) {
      const side=Math.abs(n.getX(j))>.5, flat=Math.abs(n.getY(j))>.5;
      const U=side?p.getZ(j):p.getX(j), V=flat?p.getZ(j):p.getY(j);
      uv.setXY(j,U/3.4,V/3.4);
      const along = side ? Math.sign(n.getX(j))*(2.56+(2.003-p.getZ(j))) : U;
      towerUV.push((E.start+u+along)/3.7,(V+3.329)*1.18/3.7);
    }
    g.rotateY(E.a);
    g.translate(x,3.329,z);
    batchGeom(g,"wall36Tower");
    towers++;
  }
  function finishWall(start) {
    const group = G.children.slice(start);
    const find = name => group.find(x => !x.isInstancedMesh && x.userData.sourceName === name);
    const brick = find("masonry").material;
    detail33(brick,"masonry");
    faceWeather43(brick);
    const portal = find("plinth")?.material;
    if (portal) {
      detail33(portal, "plinth");
      faceWeather43(portal);
    }
    for (const name of ["wall36Face","wall36Tower"]) {
      const mesh = find(name), earth = mesh.material;
      detail33(earth,"loess");
      const soil = mesh.geometry.attributes.uv.array.slice();
      const facing = new Float32Array(name === "wall36Face" ? faceUV : towerUV);
      if (soil.length !== facing.length) throw Error("wall UV mismatch");
      parts.push({mesh, earth, brick, soil, facing});
    }
    set(mode);
  }
  return {split, tower, finishWall};
})();

// Run after detail33, which provides the world-space position. Use the
// same dust field as the streets. Low, long stains follow the face of the
// curtain even when the mesh or brick UVs split at a corner.
function faceWeather43(mat) {
  const hook = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  mat.customProgramCacheKey = () => key+"-rampart43";
  mat.onBeforeCompile = function(sh,renderer) {
    hook.call(this,sh,renderer);
    sh.uniforms.wallDust43={value:dustField()};
    sh.fragmentShader="uniform sampler2D wallDust43;\n"+sh.fragmentShader;
    sh.fragmentShader = sh.fragmentShader.replace("#include <color_fragment>", `
      #include <color_fragment>
      float wy43 = max(0.,at33.y);
      vec2 ws43 = vec2(at33.x+.73*at33.z, at33.z-.86*at33.x);
      vec4 pool43 = texture2D(wallDust43,ws43*.042+vec2(.03,.027)*wy43);
      vec4 lime43 = texture2D(wallDust43,vec2(ws43.x+ws43.y*.38,wy43)*vec2(.36,.64));
      vec2 runoff43 = texture2D(wallDust43,vec2(ws43.y*.44+.011*lime43.a,wy43*.053)).rg;
      float ledge43 = smoothstep(3.09,6.74,wy43+.74*pool43.g);
      float stain43 = ledge43*smoothstep(.51,.87,runoff43.x+.21*(pool43.r-.5));
      float tide43 = wy43-1.34*pool43.a-.32*lime43.r-.21*runoff43.y;
      float dark43 = 1.-smoothstep(-.24,.72,tide43);
      float salt43 = (1.-smoothstep(.025,.22,abs(tide43)))*smoothstep(.47,.8,lime43.g);
      diffuseColor.rgb *= vec3(1.) + (pool43.r-.5)*.27 + (lime43.a-.5)*.114
        - vec3(.33,.296,.226)*stain43 - vec3(.26,.28,.305)*dark43
        + vec3(.31,.29,.235)*salt43;
    `);
  };
}

// Local timber repairs, built separately after the original batches.
// Only the two open leaves and the paving receive additional pieces.
function gateJoinery43(g, index) {
  const {box:B,put:P,beam:L,pt} = frame23(g.x,0,g.z,g.a);
  const rng = random32(821004 + 491*index);
  const wear = .65 + rng()*.32;
  for (const s of [-1,1]) {
    // Timber pivots and shoes sit just inside the existing jamb clearance.
    L("walnut",s*1.393,.058,-.23,s*1.393,2.137,-.23,.139,false,wear);
    for (const h of [.11,.31,1.851,2.052]) {
      L("iron23",s*1.393,h-.044,-.23,s*1.393,h+.044,-.23,.154,false,.72);
    }
    B("stone23",s*1.393,.057,-.23,.212,.108,.25,.81);
    B("iron23",s*1.35,.843,-1.51,.048,.249,.177,.86);
    P("bead","bronze",s*1.31,.862,-1.51,.093,.068,.066,.76);
    // Hoop geometry lies in XZ at creation, turn its normal toward the roadway.
    P("hoop","iron23",s*1.294,.789,-1.51,.178,.232,.174,.88,0,0,Math.PI/2);
    for (const h of [.24,1.066,1.926]) {
      for (let j=0;j<6;j++) {
        P("bead","iron23",s*1.298,h,-.361-.234*j,.052,.044,.043,.71+.24*rng());
      }
    }
    // Worn plank ends with a small scarf repair on a subset of the leaves.
    if (rng() < .69) {
      const at=-.514-.184*Math.floor(6*rng());
      B("raw23",s*1.358,.519,at,.032,.443,.169,.71+.22*rng());
      for(const h of [.36,.688]) P("bead","iron23",s*1.339,h,at,.021,.021,.023,.78);
    }
    for (let j=0;j<14;j++) {
      const z=(j%2?-1:1)*(1.85+.95*rng()), d=.035+.06*rng();
      P("pebble",j%4?"step":"old", s*(1.269+.154*rng()),.056,z,d,d*.4,d*.68,.59+.35*rng(),0,rng()*3);
    }
  }
  // A shallow groove is cut in the surface of each flagstone where a wheel
  // repeatedly crosses it. The joint gaps reveal the darker bedding below.
  B("old",0,.001,0,2.991,.029,6.98,.58);
  const spacing=.72+.045*rng(), n=12+index%3, dl=6.94/n;
  for(let j=0;j<n;j++) {
    const v = -3.47 + j*dl, offset = .33*(rng()-.5);
    const splits = [-1.49,-.461+offset,.493+offset,1.49];
    for(let k=0;k<3;k++) {
      const lo=splits[k]+.005, hi=splits[k+1]-.005;
      const rise=.061+.009*rng(), tone=.71+.187*rng();
      patch23("step",k===1?4:18,4,(u,t)=>{
        const x=lo+(hi-lo)*u,z=v+.006+(dl-.012)*t;
        const edges=Math.min(1,5*u,5-5*u,4*t,4-4*t);
        const rut=Math.exp(-((Math.abs(x+.039*Math.sin(.62*z+index))-spacing)**2)/.006);
        const h=rise-.012*(1-edges)-.017*rut-.008*Math.max(0,Math.abs(z)-2.17);
        return [...pt(x,h,z),x*.73+index,z*.73,tone*(.76+.24*edges-.26*rut)*(.79+.21*Math.min(1,Math.abs(z)*.43))];
      });
    }
  }
}

function earth18() {
  const sv = seed;
  seed = 184225;
  material.loess18 = new T.MeshStandardMaterial({
    map: tx.earthwall,
    normalMap: tx.earthwallN,
    normalScale: new T.Vector2(.77, .77),
    color: 12884842,
    roughness: .99,
    side: T.DoubleSide
  });
  material.loess18.onBeforeCompile = sh => {
    sh.vertexShader = "varying vec3 ram24;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nram24=(modelMatrix*vec4(position,1.)).xyz;");
    sh.fragmentShader = "varying vec3 ram24;\n" + sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n    vec2 q24=vec2(ram24.x+ram24.z*.827,ram24.y);\n    vec3 mud24=texture2D(map,q24*vec2(.32,.043)).rgb;\n    float cap24=1.-smoothstep(.0,1.38,6.94-q24.y-.46*mud24.r);\n    float base24=1.-smoothstep(.02,1.84,q24.y-.61*mud24.r);\n    float scar24=smoothstep(.26,.445,mud24.g)*cap24;\n    float fold24=smoothstep(.831,.999,fract((q24.y+.046*mud24.b)*2.857));\n    diffuseColor.rgb*=vec3(1.-base24*.39-scar24*.362-.065*fold24);\n    diffuseColor.rgb*=.796+texture2D(map,q24*vec2(.094,.379)).rgb*.527;\n  ");
  };
  for (const E of edges18) {
    const {l: l, q: q, a: a, i: i} = E;
    const box = (m, u, y, v, w, h, d, t = 1) => {
      let [x, z] = q(u, v);
      cube(m, x, y, z, w, h, d, a, 0, t);
    };
    const dress = (m, u, y, v, w, h, d, sz = 3.4, t = 1) => {
      let [x, z] = q(u, v);
      panelBox(m, x, y, z, w, h, d, a, sz, t);
    };
    function course(begin, end) {
      const count = Math.ceil((end - begin) / 12);
      if (!(count <= 0)) for (let i = 0; i < count; i++) {
        const len = (end - begin) / count, u = begin + (i + .5) * len;
        const taper = new T.BoxGeometry(len, wallPlan.height, 2 * foot28);
        const p = taper.attributes.position, uv = taper.attributes.uv, normal = taper.attributes.normal;
        for (let j = 0; j < p.count; j++) {
          let y = p.getY(j) + wallPlan.height / 2, v = p.getZ(j) * (1 - y * (foot28 - wallPlan.crownHalf) / (wallPlan.height * foot28));
          u - len / 2 < .01 && p.getX(j) < 0 && p.setX(j, p.getX(j) + mitre22(E, v, !0));
          u + len / 2 > l - .01 && p.getX(j) > 0 && p.setX(j, p.getX(j) + mitre22(E, v, !1));
          p.setZ(j, v);
          y > 6.9 && p.setY(j, 3.23);
          uv.setXY(j, (Math.abs(normal.getX(j)) > .5 ? v : p.getX(j) + u) / 4.8, y / 4.8);
        }
        let [x, z] = q(u);
        taper.computeVertexNormals();
        taper.rotateY(a);
        taper.translate(x, 3.5, z);
        outer36Scene.split(taper, E);
        for (let k = 0; k < 19; k++) {
          let h = .22 + .35 * k;
          const v = foot28 - h * (foot28 - wallPlan.crownHalf) / 6.73;
          const t28 = .021 + .014 * rand(), gain28 = .68 + .21 * rand();
          foot28 < 4 && box("ochre", u, h, 0, len, t28, 2 * v + .016, gain28);
        }
        deck25(E, begin + i * len, begin + (i + 1) * len, foot28, -.012, .63, "old", !1);
        const lo25 = begin + i * len, hi25 = begin + (i + 1) * len;
        const capLo28 = lo25 + (E.g.some(g => Math.abs(g.t + wallPlan.cut - lo25) < .002) ? .056 : 0);
        const capHi28 = hi25 - (E.g.some(g => Math.abs(g.t - wallPlan.cut - hi25) < .002) ? .056 : 0);
        deck25(E, lo25, hi25, 1.05, 6.555, 6.852, "masonry", !1);
        deck25(E, capLo28, capHi28, 1, 6.838, wallPlan.height, "step", !0);
        const runs = outer => {
          const offset = outer ? rail22 : -rail22;
          const segments = [ [ Math.max(mitre22(E, offset, !0), u - len / 2 < .01 ? -20 : u - len / 2), Math.min(E.l + mitre22(E, offset, !1), u + len / 2 > E.l - .01 ? E.l + 20 : u + len / 2) ] ];
          const gaps = [];
          if (!outer) for (const stair of stairways) if (stair.edge === E) gaps.push(stair.gap);
          18 === E.i && gaps.push([ l - 5.56, l ]);
          19 === E.i && gaps.push([ 0, 5.56 ]);
          if (E === penEdge22) {
            const at = 22, ds = 3.13;
            gaps.push([ at - ds, at + ds ]);
          }
          for (const [a, b] of gaps) for (const pair of segments.slice()) if (!(pair[0] >= b || pair[1] <= a)) {
            pair[1] > b && segments.push([ b, pair[1] ]);
            pair[1] = a;
          }
          for (const [b, e] of segments) if (e > b + .006) {
            const uc = (b + e) / 2, ln = e - b;
            if (outer) {
              dress("old", uc, 7.263, rail22, ln, .527, .312);
              box("stone", uc, 7.544, rail22, ln, .056, .35, .82);
            } else {
              dress("old", uc, 7.171, -rail22, ln, .342, .24);
              box("stone", uc, 7.372, -rail22, ln, .079, .285, .8);
            }
          }
        };
        runs(!0);
        runs(!1);
      }
    }
    let from = 19 === E.i ? 2.9 : 0;
    for (const {x: x, z: z, t: t, title: title} of E.g.sort((a, b) => a.t - b.t)) {
      course(from, t - wallPlan.cut);
      from = t + wallPlan.cut;
      gate18(x, z, a, title);
      if ("上西门" !== title) {
        dress("step", t, .018, 10.1, 4.99, .227, 11, 2.6);
        for (let j of [ -1, 1 ]) {
          box("old", t + wallPlan.bridgeRail * j, .298, 10.2, wallPlan.bridgePostWidth, .39, 10.35);
          box("stone", t + wallPlan.bridgeRail * j, .537, 10.2, .408, .096, 10.45);
          for (let k = 0; k <= 5; k++) {
            let [xp, zp] = E.q(t + wallPlan.bridgeRail * j, 5.17 + 2.028 * k);
            place23("bridge24", "dressed23", xp, .126, zp, a, 1, .986, 1, .99 - .067 * Math.cos(j + k));
          }
        }
      } else barbican18();
    }
    course(from, 18 === i ? l - 2.9 : l);
    const segments = number22(E, 360);
    const usable = [];
    for (let j = 0; j < 4 * segments; j++) {
      const u = (j + .5) * l / (4 * segments);
      !(!E.g.some(f => Math.abs(f.t - u) < 6.53) && u > 1.6 && u < l - 1.6) || E === penEdge22 && Math.abs(u - 22) < 4.4 || 18 === i && u > l - 7 || 19 === i && u < 7 || usable.push(u);
    }
    for (let j = 0; j < segments; j++) {
      let u = usable[Math.floor((j + .5) * usable.length / segments)];
      for (let r28 of [ -1, 1 ]) box("old", u + .554 * r28, 7.888, rail22, .882, .748, .317, .965);
      box("old", u, 7.605, rail22, .23, .18, .317, .95);
      box("old", u, 8.181, rail22, .23, .159, .317, .95);
      // The two outer pieces shed rain beyond the stonework. Vary the joints
      // and top levels by millimetres without changing the aperture below.
      const joint=.115*Math.sin(E.i*2.42+j*1.37);
      const cuts=[-1.031,-.373+joint,.358+joint,1.031];
      for(let piece=0;piece<3;piece++) {
        const p=cuts[piece], q=cuts[piece+1], age=Math.sin(E.start+j*7.17+piece*2.71);
        box("head", u+(p+q)/2, 8.291+.006*age, rail22, q-p-.009, .091+.008*age, .385+.014*age, .861+.157*age);
      }
    }
    for (let j = 0; j < number22(E, 28); j++) {
      let u = l * (j + .5) / number22(E, 28);
      E.g.some(f => Math.abs(f.t - u) < 10) && (u += u > l / 2 ? -16 : 16);
      outer36Scene.tower(E,u);
      dress("old", u, 6.81, 3.27, 5.23, .366, 4.14);
      box("head", u, 7.05, 3.27, 5.29, .14, 4.18);
    }
    bank32(E);
    if (19 !== i) {
      const [X, Z] = E.q(0);
      for (let f of [ -1, 1 ]) {
        let [a, b] = ringPt22(E, 0, f * rail22);
        panelBox("old", a, 7.2, b, .275, .4, .275, E.a);
      }
    }
  }
  const [x, z] = pen18;
  panelBox("old", x, 3.48, z, 6.38, 6.96, 6.84, 0, 4.11);
  for (let [h, w, m] of [ [ 6.68, 6.62, "step" ], [ 6.825, 6.87, "old" ], [ 6.943, 6.97, "stone" ] ]) cube(m, x, h, z, w, .114, w);
  const shaft = (q, m) => {
    let g = new T.LatheGeometry(q.map(v => new T.Vector2(...v)), 40);
    let uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, 2 * uv.getX(i), 2.2 * uv.getY(i));
    g.scale(.835 / 1.36, 4.3 / 7.93, .835 / 1.36);
    g.translate(x, 7, z);
    batchGeom(g, m);
  };
  shaft([ [ 0, 0 ], [ 1.31, 0 ], [ 1.31, .25 ], [ 1.21, .34 ], [ 1.21, .54 ], [ 1.06, .66 ], [ .999, .88 ], [ .784, 4.23 ], [ .67, 5.26 ], [ .566, 5.71 ] ], "masonry");
  shaft([ [ .566, 5.71 ], [ .436, 6.31 ], [ .26, 6.87 ], [ .119, 7.47 ], [ .069, 7.78 ], [ .045, 7.891 ], [ .028, 7.92 ], [ 0, 7.93 ] ], "coal");
  for (let [y, r] of [ [ .18, 1.36 ], [ .54, 1.24 ], [ .79, 1.14 ], [ 1.16, 1.042 ], [ 5.4, .712 ], [ 5.64, .613 ] ]) shaft([ [ r - .15, y - .052 ], [ r, y - .048 ], [ r, y + .037 ], [ r - .156, y + .055 ] ], "head");
  for (const stair of stairways) drawWallStairs(stair);
  !function(X, Z) {
    const pi = Math.PI, da = 2 * pi / 24, F = 11.4;
    const face = (a, x, y, z) => [ X + x * Math.cos(a) + z * Math.sin(a), y, Z + z * Math.cos(a) - x * Math.sin(a) ];
    const polar = (a, r, y) => [ X + r * Math.sin(a), y, Z - r * Math.cos(a) ];
    const block = (m, a, x, y, z, w, h, d, t = 1) => cube(m, ...face(a, x, y, z), w, h, d, a, 0, t);
    const slope = Math.tan(pi / 6), northEast = .75 * pi;
    const facets = fn => {
      for (let k = 0; k < 6; k++) fn(northEast + k * pi / 3, k);
    };
    const ring = (m, r, y, h, d) => facets(a => block(m, a, 0, y, r, (2 * r + d) * slope, h, d));
    const column = (m, x, z, b, t, d) => beam(m, [ x, b, z ], [ x, t, z ], d);
    const data = new Map;
    function quad(mat, p, q, r, s, tone = 1, scale = 1.8) {
      data.has(mat) || data.set(mat, {
        v: [],
        u: [],
        c: []
      });
      const b = data.get(mat);
      for (const v of [ p, q, r, p, r, s ]) {
        b.v.push(...v);
        b.u.push((v[0] - X) / scale, (v[2] - Z + .33 * v[1]) / scale);
        b.c.push(tone, tone, tone);
      }
    }
    function board(m, A, B, C, D, h, t = 1) {
      const top = [ A, B, C, D ], bot = top.map(([x, y, z]) => [ x, y - h, z ]);
      quad(m, A, B, C, D, t);
      quad("beam", ...bot.slice().reverse(), .89 * t);
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        quad("beam", top[i], top[j], bot[j], bot[i], t);
      }
    }
    panelBox("masonry", X, 3.41, Z, 9, 6.84, 9, 0, 4.65, .95);
    for (const [m, y, h, w] of [ [ "old", .32, .64, 9.07 ], [ "head", .69, .102, 9.11 ], [ "old", 6.65, .125, 9.1 ], [ "head", 6.768, .104, 9.19 ], [ "old", 6.893, .17, 9.05 ] ]) panelBox(m, X, y, Z, w, h, w, 0, 4.55);
    for (let z = -5; z <= 5; z++) for (let x = -5; x <= 5; x++) {
      const D = 9 / 11;
      panelBox("step", X + x * D, 6.96, Z + z * D, D - .006, .08, D - .006, 0, 1.2, .87 + .13 * Math.cos(367 * x + 18 * z));
    }
    (fn => {
      for (let j = 0; j < 4; j++) fn(pi * j / 2, j);
    })((a, j) => {
      const P = (x, y, z = 4.32) => face(a, x, y, z);
      for (const [lo, hi] of 0 === j ? [ [ -4.32, 4.32 ] ] : 2 === j ? [ [ -4.32, -2.16 ], [ 2.16, 4.32 ] ] : [ [ -4.32, -3.6 ], [ 3.6, 4.32 ] ]) {
        const w = hi - lo, u = (lo + hi) / 2, n = Math.round(w / .54);
        for (const [m, y, h, d] of [ [ "old", .089, .178, .273 ], [ "stone", .204, .055, .27 ], [ "step", 1.041, .103, .239 ], [ "head", 1.127, .079, .3 ] ]) block(m, a, u, 7 + y, 4.32, w, h, d);
        for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) {
          const x = lo + (i + .5) * w / n, y = 7.23 + .382 * k;
          for (const s of [ -1, 1 ]) {
            let mid = P(x + s * w / n / 2, y + .191);
            beam("step", P(x, y), mid, .093, !0, 1.05);
            beam("step", mid, P(x, y + .382), .093, !0, .95);
          }
        }
      }
      for (const u of 0 === j ? [ 4.32 ] : 2 === j ? [ -2.16, 2.16, 4.32 ] : [ -3.61, 3.61, 4.32 ]) {
        block("step", a, u, 7.59, 4.32, .29, 1.18, .286);
        block("stone", a, u, 8.195, 4.32, .342, .09, .342);
        block("head", a, u, 8.279, 4.32, .26, .081, .26);
      }
      if (j < 2) for (const s of [ -1, 1 ]) for (let i = 0; i < 24; i++) {
        const w = .38 + i % 2 * .23;
        panelBox("old", ...P(s * (4.49 - w / 2), .856 + .242 * i, 4.506), w, .232, .039, a, 1.54, .95 + .12 * Math.cos(32 * i + s));
      }
    });
    column("stone", X, Z, 7, 7.17, .718);
    column("lac", X, Z, 7.14, 16.82, .536);
    for (const y of [ 7.22, 7.31, 11.24, 11.34, 13.96, 14.08, 14.27, 15.58, 16.38 ]) {
      column("beam", X, Z, y - .032, y + .032, .587);
      column("bronze", X, Z, y + .017, y + .041, .595);
    }
    for (let i = 0; i < 24; i++) {
      const a = da * i, b = a + da, y = 7 + 4.4 * (i + 1) / 24;
      const W = (v, r, h = 0) => polar(v, r, y + h);
      if (23 === i) for (const v of [ a, a + da / 2 ]) board("boards", W(v, .24), W(v, 1.56), W(v + da / 2, 1.56), W(v + da / 2, .24), .098, .94 + .096 * Math.sin(17 * i)); else board("boards", W(a, .24), W(a, 1.538), W(b, 1.538), W(b, .24), .098, .94 + .096 * Math.sin(17 * i));
      beam("pine", W(a, .256, -.031), W(a, 1.532, -.031), .054, !0);
      beam("post23", W(a + da / 2, .235, -.15), W(a + da / 2, 1.492, -.15), .127, !0);
      for (let r of [ .441, 1.343 ]) bead("iron23", ...W(a + da / 2, r, .005), .026, .014, .026);
      beam("ash23", W(a + .01, .34, .001), W(a + .01, 1.421, .001), .017, !0, .773);
      beam("beam", W(a, 1.44, -.281), W(b, 1.44, -.098), .172, !0);
      if (i >= 2 && i <= 22) {
        beam("pine", W(a, 1.481, -.131), W(a, 1.481, .73), i % 2 ? .049 : .069, !0);
        if (22 !== i) for (const [r, off, d, m] of [ [ 1.481, .73, .083, "lac" ], [ 1.481, .59, .039, "pine" ] ]) beam(m, W(a, r, off), W(b, r, off + 4.4 / 24), d);
        if (i % 2 == 0) {
          bead("bar", ...W(a, 1.481, .57), .095, .052, .095);
          bead("bronze", ...W(a, 1.481, .729), .087, .088, .087);
        }
      }
    }
    for (let i = 0; i < 2; i++) {
      const a = da * i / 2, b = a + da / 2;
      board("boards", polar(a, .72, F), polar(a, 1.56, F), polar(b, 1.56, F), polar(b, .72, F), .12);
    }
    facets(a => {
      for (let k = 0; k < 16; k++) {
        const u = pi * (k / 48 - 1 / 6), v = u + pi / 48;
        const A = (t, r) => face(a, Math.sin(t) * r, F, Math.cos(t) * r);
        board("boards", A(u, 1.56), A(u, 2.55 / Math.cos(u)), A(v, 2.55 / Math.cos(v)), A(v, 1.56), .155, .97 + .087 * Math.cos(17 * k));
      }
    });
    for (let i = 2; i < 23; i++) {
      const a = i * da, b = a + da;
      if (i < 22) for (const [y, d] of [ [ .11, .048 ], [ .626, .05 ], [ .78, .081 ] ]) beam("beam", polar(a, 1.58, F + y), polar(b, 1.58, F + y), d);
      beam("pine", polar(a, 1.58, 11.368), polar(a, 1.58, F + .79), .064, !0);
      2 !== i && 22 !== i || bead("bar", ...polar(a, 1.58, 12.222), .114);
    }
    for (const [m, r, y, h, d] of [ [ "beam", 1.79, 10.986, .339, .21 ], [ "dark", 1.98, 11.076, .164, .161 ], [ "pine", 2.128, 11.151, .128, .18 ], [ "beam", 2.37, 11.226, .143, .23 ], [ "pine", 2.51, 11.297, .17, .126 ], [ "bar", 2.548, 11.337, .035, .078 ] ]) ring(m, r, y, h, d);
    facets(a => {
      for (let i = -2; i <= 2; i++) {
        block("beam", a, .478 * i, 11.145, 2.145, .141, .211, .702);
        block("bar", a, .478 * i, 11.134, 2.488, .087, .1, .03);
      }
    });
    const legends = [ "觀文樓", "文星", "武庫", "鵬程", "光明", "雲路" ];
    function panel(a, x, y, z, text, vertical = !1) {
      const key = "kui18" + text;
      const w = vertical ? .234 : 1.417, h = vertical ? 1.92 : .487;
      if (!material[key]) {
        const c = document.createElement("canvas"), g = c.getContext("2d");
        const W = c.width = vertical ? 160 : 864, H = c.height = vertical ? 1280 : 296;
        g.fillStyle = vertical ? "#622b23" : "#24241d";
        g.fillRect(0, 0, W, H);
        g.lineWidth = vertical ? 3 : 6;
        g.strokeStyle = "#967047";
        g.strokeRect(9, 9, W - 18, H - 18);
        g.lineWidth = 2;
        g.strokeStyle = "#a58150";
        g.strokeRect(16, 16, W - 32, H - 32);
        g.font = (vertical ? "125" : "193") + "px KaiTi, STKaiti, FangSong, serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillStyle = "#f2cb85";
        g.strokeStyle = "#d9ae6d";
        g.lineWidth = 2;
        for (const [i, ch] of [ ...text ].entries()) {
          const delta = i - .5 * (text.length - 1);
          const u = vertical ? W / 2 : W / 2 - delta * (2 === text.length ? 265 : 218), v = H / 2 + (vertical ? 206 * delta + 5 : 12);
          g.fillText(ch, u, v);
          g.strokeText(ch, u, v);
        }
        const texture = new T.CanvasTexture(c);
        texture.colorSpace = T.SRGBColorSpace;
        texture.anisotropy = Math.min(quality.anisotropy, 4);
        material[key] = new T.MeshStandardMaterial({
          map: texture,
          roughness: .89,
          side: T.FrontSide
        });
      }
      block("beam", a, x, y, z, w + .054, h + .058, .083);
      const board = new T.PlaneGeometry(w, h);
      board.rotateY(a);
      board.translate(...face(a, x, y, z + .044));
      direct(board, key);
    }
    for (const [floor, r, eave, d] of [ [ 7, 2.85, 10.22, .232 ], [ F, 2.2, 14.6, .193 ] ]) {
      const upper = floor === F, top = eave - .621;
      facets((a, facet) => {
        const span = r * slope, P = (x, y, z = r) => face(a, x, y, z);
        for (const x of [ span ]) {
          let [px, _, pz] = P(x, floor);
          const t = d;
          column("beam", px, pz, floor + .09, top + .12, t);
          place23("padstone24", upper ? "lac24" : "dressed23", px, floor, pz, a, 3.28 * t, .637, 3.28 * t, 1.03);
          for (const h of [ floor + .22, top - .267, top - .19 ]) column("bronze", px, pz, h, h + .038, 1.097 * t);
          block("pine", a, x, top - .05, r, 1.5 * d, .115, 1.5 * d);
          bracket(...P(x, top + .045), a + pi / 6, .916);
        }
        for (const x of upper ? [ 0 ] : [ -.591, .591 ]) bracket(...P(x, top + .049), a, .833);
        for (const s of [ -1, 1 ]) place23("brace24", "ox24", ...P(s * span - .063 * s, top - .052), a + (s > 0 ? pi : 0), .884, .927, 1.54, 1.16);
        if (upper) {
          beam("beam", P(0, 14.16, 0), P(span, 14.16, r), .171, !0);
          beam("pine", P(0, 14.32, 0), P(0, 14.32, r + .18), .142, !0);
          beam("beam", P(0, 15.99, 0), P(0, 14.43, r), .141, !0);
          for (let i = -1; i < 2; i++) {
            const x = .93 * i;
            for (const [m, z, w, h] of [ [ "beam", 2.415, .859, .445 ], [ "stone", 2.417, .759, .362 ], [ "step", 2.416, .658, .252 ] ]) block(m, a, x, 11.73, z, w, h, "beam" === m ? .061 : "stone" === m ? .089 : .105, "step" === m ? 1.233 : .94);
            for (const s of [ -1, 1 ]) block("pine", a, x + .268 * s, 12.086, 2.408, .046, .279, .047);
            block("lac", a, x, F + .672, 2.408, .572, .045, .061);
          }
          for (let k = -1.5; k <= 1.5; k++) block("beam", a, .93 * k, 11.856, 2.416, .096, .907, .127);
        } else {
          for (const s of [ -1, 1 ]) beam("beam", P(s * span, top + .124, r), P(1.951 * s * slope, 11.122, 1.951), .162, !0);
          panel(a, 0, top - .289, r + .154, legends[facet]);
          if (0 === facet) {
            panel(a, span, 8.41, r + .131, "奎星常照耀", !0);
            panel(a, -span, 8.41, r + .131, "筆勢自縱橫", !0);
          }
        }
      });
      for (const [m, dy, dz, h, w] of [ [ "lac", -.12, 0, .167, .156 ], [ "pine", -.223, 0, .044, .187 ], [ "bar", -.047, 0, .031, .193 ], [ "beam", .064, 0, .164, .203 ], [ "beam", .439, .24, .114, .181 ], [ "pine", .473, .395, .125, .131 ] ]) ring(m, r + dz, top + dy, h, w);
    }
    for (const [m, y, h, d] of [ [ "beam", .065, .13, .198 ], [ "pine", .142, .062, .163 ], [ "beam", .524, .069, .143 ], [ "pine", .81, .064, .109 ], [ "lac", .899, .103, .148 ] ]) ring(m, 2.417, F + y, h, d);
    function roof(y, r, rTop, h, curl) {
      const n = Math.round(r * slope / .092), top = rTop < .2;
      facets((a, j) => {
        const Q = (u, f, e = 0) => {
          const d = r + (rTop - r) * f;
          return face(a, u * d * slope, y + h * (.24 * f + .76 * f * f) + curl * u ** 6 * (1 - f) ** 2 + e, d);
        };
        for (let i = 0; i < n; i++) {
          const u = 2 * i / n - 1, v = 2 * (i + 1) / n - 1, c = .91 + .082 * Math.sin(29 * i + 7 * j);
          for (let k = 0; k < 10; k++) {
            const lo = k / 10, hi = (k + 1) / 10;
            quad("slate", Q(u, lo), Q(v, lo), Q(v, hi), Q(u, hi), c, 1.21);
            quad("boards", Q(v, lo, -.172), Q(u, lo, -.172), Q(u, hi, -.172), Q(v, hi, -.172), .8 + .23 * c);
          }
          const B = (f, e) => Q(u * r / (r + (rTop - r) * f), f, e);
          const max = Math.min(1, (1 - Math.abs(u)) * r / (r - rTop));
          if (i > 0) {
            const nTiles = Math.max(1, Math.round(max * (top ? 9 : 6)));
            for (let k = 0; k < nTiles; k++) {
              const t = max * k / nTiles, T = max * (k + 1) / nTiles;
              beam("head", B(t, .017), B(T, .017), .091, !1, c);
              0 !== k && k % 2 != 0 || beam("slate", B(t, .018), B(t + .098 * (T - t), .018), .098);
            }
            if (i % 2 == 1) {
              const nL = Math.ceil(5 * max);
              for (let k = 0; k < nL; k++) beam("pine", B(max * k / nL, -.191), B(max * (k + 1) / nL, -.191), .098, !0, .845);
              beam("beam", B(0, -.231), B(.28 * max, -.215), .117, !0);
            }
          }
          const cap = Q(u, 0, .002);
          for (const [m, e, d] of [ [ "slate", -.044, .098 ], [ "beam", -.13, .108 ], [ "pine", -.219, .071 ] ]) beam(m, Q(u, 0, e), Q(v, 0, e), d, !0);
          bead("head", ...cap, .114, .126, .102);
          bead("slate", cap[0] + .043 * Math.sin(a), cap[1], cap[2] + .043 * Math.cos(a), .069, .072, .064);
        }
        const ridge = t => Q(1, t, .115 + .098 * (1 - t) ** 10);
        for (let k = 0; k < 18; k++) {
          const t = k / 18, T = (k + 1) / 18;
          beam("head", ridge(t), ridge(T), .184);
          beam("dark", Q(1, t, -.225), Q(1, T, -.225), .187, !0);
          beam("slate", Q(1, t, .021), Q(1, T, .021), .212, !0);
        }
        const start = ridge(0);
        for (let n = 1; n <= 3; n++) bead("head", ...Q(1, .045 * n, .18 + .031 * (3 - n)), .149, .181, .147);
        const curlTip = face(a, (r + .103) * slope, start[1] + .21, r + .103);
        beam("head", start, curlTip, .13);
        bead("slate", ...curlTip, .123, .158, .128);
        beam("bronze", Q(1, .016, -.218), Q(1, .016, -.392), .017);
        bead("bronze", ...Q(1, .016, -.428), .095, .107, .095);
        bead("dark", ...Q(1, .016, -.486), .126, .042, .126);
        bead("bronze", ...Q(1, .016, -.56), .032, .112, .032);
      });
    }
    roof(10.22, 3.91, 1.741, .838, .467);
    roof(14.6, 3.14, .072, 2.194, .506);
    column("bronze", X, Z, 16.664, 18.067, .074);
    for (const [y, d, h] of [ [ 16.836, .474, .179 ], [ 16.962, .346, .144 ], [ 17.076, .261, .177 ], [ 17.217, .32, .124 ], [ 17.344, .247, .199 ], [ 17.552, .158, .259 ], [ 17.717, .162, .079 ], [ 17.841, .093, .177 ], [ 18.014, .089, .172 ] ]) bead("bronze", X, y, Z, d, h, d);
    for (const [m, {v: v, u: u, c: c}] of data) {
      const mesh = new T.BufferGeometry;
      for (const [name, arr, n] of [ [ "position", v, 3 ], [ "uv", u, 2 ], [ "color", c, 3 ] ]) mesh.setAttribute(name, new T.Float32BufferAttribute(arr, n));
      mesh.computeVertexNormals();
      batchGeom(mesh, m);
    }
  }(KX, KZ);
  seed = sv;
}

function drawWallStairs({ edge, treads, z, run, width, railOffset, railWidth, landing: L }) {
  const oriented = draw => (mat, u, y, v, w, h, d) => {
    const [X,Z] = edge.q(u,v);
    draw(mat, X, y, Z, w, h, d, edge.a);
  };
  const stone = oriented(cube), panel = oriented(panelBox);
  for (const { x, h, last } of treads) {
    panel("old", x, .5 * h, z, run + .012, h, width - .13);
    stone("step", x, h - .0375, z, run + (last ? -.1 : .025), .075, width);
    for (const side of [ -1, 1 ]) stone("masonry", x, .5 * (h + .473), z + railOffset * side, run + .009, h + .47, railWidth);
  }
  const end = L.railEnd + 1.02, height = wallPlan.height;
  panel("old", L.x, (height - .1) / 2, (end + L.minZ) / 2, L.width, height - .1, end - L.minZ);
  stone("step", L.x, height - .062, (L.minZ + L.maxZ) / 2, L.width + .04, .124, L.maxZ - L.minZ);
  stone("old", L.x + .05, height + .18, L.minZ + .21, L.width - .04, .371, .263);
  for (const side of [ 1, -1 ]) {
    const first = side === 1 ? L.minZ + .3 : z + 1.28, len = L.railEnd - first;
    panel("old", L.x + L.railOffset * side, height + .192, first + len / 2, L.railWidth, .384, len);
    stone("step", L.x + L.railOffset * side, height + .415, first + len / 2, .271, .069, len + .01);
  }
}

function allow18(x, z, h) {
  if (z > 1450) return Math.abs(x) < 25.41 && Math.abs(z - 1700) < 19.58 && 0 === h;
  if (cross14 && ([ 73, 75, 76, 114, 115 ].includes(lastSpotIndex) || 3.32 === h && stops27.includes(lastSpotIndex)) && Math.abs(h - stops[lastSpotIndex][5]) < .001 && Math.hypot(x - stops[lastSpotIndex][1], z - stops[lastSpotIndex][2]) < .002) return !0;
  const dx = x - KX, dz = z - KZ, r = Math.hypot(dx, dz);
  if (r < 2 && 0 === h) return !1;
  if (0 === h) {
    let [u, v] = w18.uv(x, z);
    u -= gates18[5].t;
    if (u >= 9.35 && u < 60.5 && Math.abs(v - 11) < (u > 13.15 ? 1.478 : 1.066)) return !0;
    if (v >= 4.33 && v < 18 && Math.abs(u) < 17) return u > -9.77 && u < 9.8 && v < 16.64 && v > 5.4 || Math.abs(u) < 1.2 && v <= 5.41 || u >= 9.35 && u < 25.25 && Math.abs(v - 11) < 1.066;
  }
  if (h > 9) return r < 2.108 && r > 1.82;
  const stairs = nearestStair(x,z).allows(x, z, h);
  if (stairs !== null) return stairs;
  if (h > 6.72) return function(x, z) {
    const dx = x - KX, dz = z - KZ, r = Math.hypot(dx, dz), n = wallPlan.clearCrown;
    if (!function(x, z) {
      for (let [i, g] of gates18.entries()) {
        if (3 === i || Math.hypot(x - g.x, z - g.z) > 4) continue;
        const [t, v] = g.E.uv(x, z);
        if (v > .438 && Math.abs(t - g.t) < 1.402) return !1;
      }
      return !0;
    }(x, z)) return !1;
    if (Math.hypot(x - pen18[0], z - pen18[1]) < 1.145) return !1;
    if (Math.abs(dx) < 5.71 && Math.abs(dz) < 5.71) {
      if (Math.abs(dx) < 4.73 && (Math.abs(dx) > 3.91 && Math.abs(dz) > 3.11 || Math.abs(dz) > 3.91 && Math.abs(dx) > 1.74 || dz > 3.92)) return !1;
      if (Math.abs(dx) <= 3.92 && Math.abs(dz) <= 3.92) {
        if (r < 1.812) return !1;
        for (let k = 0; k < 6; k++) {
          const a = Math.PI * (.75 + 1 / 6 + k / 3);
          if (Math.hypot(dx - 3.291 * Math.sin(a), dz - 3.291 * Math.cos(a)) < .46) return !1;
        }
        return !0;
      }
      if (Math.abs(dx) <= 4.27 && Math.abs(dz) < 3.05) return !0;
      const e = edges18[dx > 0 ? 19 : 18], [u, v] = e.uv(x, z);
      return (dx > 0 ? u : e.l - u) > 4.3 && Math.abs(v) <= n;
    }
    if (Math.abs(x - pen18[0]) < 3.08 && Math.abs(z - pen18[1]) < 2.77) return !0;
    for (const E of edges18) {
      const [u, v] = E.uv(x, z), off = Math.abs(v);
      if (u < 0 || u > E.l || off > 3.5) continue;
      let gate = !1;
      for (const g of E.g) {
        const gap = Math.abs(u - g.t);
        if (!wide22 && gap > 5.18 && gap < 6.11 && off > n) return !1;
        if (gap < 5.82) {
          gate = !0;
          if (off >= post22 - .47) return !1;
        } else if (gap < 6.11 && off > post22 - .42) return !1;
      }
      if (gate || off <= n) return !0;
    }
    return closest22(x, z).d <= n;
  }(x, z);
  if (h > .01) return !1;
  if (Math.abs(dx) < 4.74 && Math.abs(dz) < 4.74) return !1;
  if (Math.abs(x - pen18[0]) < 3.5 && Math.abs(z - pen18[1]) < 3.6) return !1;
  const {e: e, u: u, v: v, d: d} = closest22(x, z);
  if (v < -3.24 && v > -10.9 && e.g.some(g => Math.abs(u - g.t - 3.88 * (gates18.indexOf(g),
  1)) < 1.113)) return !0;
  if (!inside22(x, z) || d <= foot28 + playerRadius + .085) {
    if (e === w18 && v >= 8.72 && v < 15.1 && u - gates18[5].t > 21.75 && u - gates18[5].t < 61.5) return !0;
    if (e === w18 && v >= 14 && v < 53 && u - gates18[5].t >= 14 && u - gates18[5].t < 61.5) return !0;
    if (poplar35.allowed(x, z, v)) return true;
    if (12 === e.i && v > 16.26 && v < 104 && x > -51.85 && x < 12.12) return !0;
    if (v >= 14 && v < 99 && e.g.some(g => "上西门" !== g.title && Math.abs(u - g.t) < ("正南门" === g.title ? 39 : 32))) return !0;
    if (v > 17.5 || !e.g.some(g => Math.abs(g.t - u) < (v < foot28 ? wallPlan.clearArch : wallPlan.clearBridge))) return !1;
  }
  return !0;
}

const smallTemple25 = {
  x: 10.28,
  z: -447.88,
  a: Math.PI / 2
};

const courtyard25 = [ [ -362.275757, -516.84566, -1.606, .224, 1.09 ], [ -373.269, -517.232, 3.1, .11, 1.01 ], [ -374.211, -490.449, 3.112, .016, .6 ] ];

/* halls36 */
const sites22Bounds = [ [ "张家祠堂", 125, -433.16, 16, 38.4 ], [ "常家祠堂", -262, -64, 32, 46 ], [ "曹家祠堂", -236, 197, 41, 54 ], [ "街北宅院", 196, -491, 22, 25 ], null, null, null, null, null, [ "正街南段宅院", -36, 200, 23, 32 ], null, [ "西南门外照壁", -288, 253.5, 11, 1 ], null ].map(s => s || [ "", 0, 0, 0, 0 ]);

const extraSites22 = sites22Bounds.map(([name, x, z, w, d], i) => name ? 11 === i ? [ name, x, z - 7.54, Math.PI, .062 ] : [ name, x, z + 5.14, 0, .185 ] : [ "", 0, 0, 0, 0 ]);

let adding22 = !1;

const keep22 = [ ...sites22Bounds.filter(row => row[0]), [ "兴国寺", -71, -29, 72, 90 ], [ "楼西街折路", -198, -11, 8, 125 ], [ "下西门街", -284, -127, 171, 10 ], [ "西南街", -288, 224, 9, 240 ], [ "西南门街东段", -245, -9, 95, 10 ], [ "曹家祠堂前巷", -250, 207, 78, 8 ], [ "登墙道", 118, 226, 98, 18 ] ];

function lot22(x, z, w, h, margin = .65) {
  return keep22.some(([nm, u, v, b, a]) => Math.abs(u - x) < .5 * (w + b) + margin && z - .5 * h < v + margin && z + .5 * h > v - a - margin);
}

const outerSites19 = [ [ "白衣庵", 0, 15.9, 15.7, 10.6, 43.6, 4.37, "lime", "beam", 0 ], [ "五道庙", 0, -14.7, 12.4, 7.3, 40.5, 3.88, "ochre", "walnut", 1 ], [ "真武庙", 2, 0, 25.6, 12.5, 88.5, 5.07, "masonry", "lac", 2 ], [ "", 3, 0, 0, 0, 0, 0, "", "", 0 ], [ "二郎神庙", 4, 16.7, 18, 11.7, 44.8, 4.87, "lime", "lac", 2 ], [ "哪吒李靖庙", 6, -16.5, 17.5, 11.8, 44.3, 4.54, "ochre", "lac", 0 ] ];

const outerStops19 = outerSites19.map(([title, i, u]) => {
  const g = gates18[i];
  return [ title, ...g.E.q(g.t + u, 24.1), Math.PI - g.a, .171 ];
});

const precinctStops19 = [ [ "李氏祠堂", 306.7, -8.8, .035, .207 ], [ "兴国寺", -201.4, -11.4, -.127, .19 ], [ "李祠戏场院", 308.5, -39, -3.04, .215 ], [ "李祠二院", 304.3, -59, .173, .128 ], [ "李祠上院", 310.8, -78, -.513, .171 ], [ "李祠主殿 · 五间", 306.2, -85.846, .139, .051 ], [ "兴国寺二进", -207.1, -60, .34, .169 ], [ "兴国寺三进", -205.3, -80, .117, .176 ], [ "兴国寺正殿", -202.88, -96.1, -.019, .167 ] ];
