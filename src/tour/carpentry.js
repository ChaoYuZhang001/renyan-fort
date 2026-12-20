const objData23 = window.fortData.geometry;

const vertexMats23 = {};

function materialWithVertex23(m) {
  if (!vertexMats23[m]) {
    const v = vertexMats23[m] = material[m].clone();
    v.vertexColors = !0;
    v.onBeforeCompile = material[m].onBeforeCompile;
    v.name = m;
  }
  return vertexMats23[m];
}

function palette23(name, m, c, r = .86, amp = .51, metal = .012) {
  const mat = material[name] = new T.MeshStandardMaterial({
    color: c,
    map: tx[m] || null,
    metalness: metal,
    roughness: r,
    side: T.DoubleSide
  });
  if (amp && tx[m + "N"]) {
    mat.normalMap = tx[m + "N"];
    mat.normalScale = new T.Vector2(amp, amp);
  }
  mat.name = name;
  return mat;
}

let rng23 = 2775512;

function chance23() {
  return 2.3283064365386963e-10 * ((rng23 = Math.imul(rng23, 1664525) + 1013904223) >>> 0);
}

function place23(k, m, x, y, z, r = 0, w = 1, h = 1, d = 1, t = 1, ax = 0, az = 0) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(ax, r, az, "YXZ");
  submit(k, m, w, h, d, t);
}

function frame23(x, y, z, ang = 0) {
  const C = Math.cos(ang), S = Math.sin(ang);
  const pt = (a, b, c) => [ x + a * C + c * S, y + b, z + c * C - a * S ];
  function put(k, m, a, b, c, w = 1, h = 1, d = 1, t = 1, ax = 0, ay = 0, az = 0) {
    place23(k, m, ...pt(a, b, c), ang + ay, w, h, d, t, ax, az);
  }
  return {
    pt: pt,
    put: put,
    box: (m, a, b, c, w, h, d, t = 1, ax = 0, ay = 0, az = 0) => put("box", m, a, b, c, w, h, d, t, ax, ay, az),
    beam: (m, a, b, c, u, v, e, w, s = !0, t = 1) => beam(m, pt(a, b, c), pt(u, v, e), w, s, t)
  };
}

function gablePanel23(p0, p1, base, A, B, depth, m) {
  const g = new T.BoxGeometry(1, 1, 1), p = g.attributes.position, u = g.attributes.uv;
  g.attributes.normal;
  const H0 = A - base, H1 = B - base;
  const [x0, y0, z0] = p0, [x1, y1, z1] = p1;
  const along = Math.abs(x0 - x1) > Math.abs(z0 - z1);
  for (let i = 0; i < p.count; i++) {
    let a = p.getX(i) + .5, k = p.getZ(i);
    let x = x0 + (x1 - x0) * a + (along ? 0 : -k * depth), z = z0 + (z1 - z0) * a + (along ? k * depth : 0), y = base + (p.getY(i) + .5) * (H0 + (H1 - H0) * a);
    p.setXYZ(i, x, y, z);
    u.setXY(i, (along ? x : z) / 2.24, (y + .005) / 1.44);
  }
  g.computeVertexNormals();
  batchGeom(g, m);
}

function roof23(x, z, R, E, front, back, width, ang, style, asym = 0) {
  const house = "residence" === style, shop = "shop" === style, gate = "entry" === style || "fancy" === style;
  const stage = frame23(x, 0, z, ang), ledge = gate ? .078 : .124;
  let n = Math.round((width - 2 * ledge) / .183), w = (width - 2 * ledge) / n;
  const height = u => R - (R - E) * u * (1.31 - .31 * u);
  for (let dir of [ 1, -1 ]) {
    const a = ang + (dir < 0 ? Math.PI : 0), span = dir > 0 ? front : back;
    const {put: put, box: box, pt: pt, beam: beam} = frame23(x, 0, z, a);
    const courses = Math.max(3, Math.ceil(Math.hypot(span, R - E) / .283)), run = span / courses;
    const half = .5 * width - ledge;
    for (let i = 0; i < courses; i++) {
      let d = i * run, e = d + run, h = height(i / courses), l = height((i + 1) / courses);
      const len = Math.hypot(h - l, run), pitch = Math.atan2(h - l, run);
      box("post23", 0, (h + l) / 2 - .026, (d + e) / 2, width - .067, .089, len + .01, .85, pitch);
      box("plaster23", 0, (h + l) / 2 + .033, (d + e) / 2, width - .096, .052, len + .007, .7, pitch);
      for (let j = 0; j < n; j++) {
        const u = (j - .5 * (n - 1)) * w;
        const y = h + .057 + (gate ? .047 : .023) * Math.pow(Math.abs(u) / half, 7) * (i + 1) / courses + .0047 * chance23();
        const off = .004 * chance23(), tint = .788 + .337 * chance23();
        const local = (shop || house || gate) && Math.abs(x)<21 && z>8 && z<32;
        const lay = local ? Math.sin(1.94*j + .61*i + x*5.1) : 0;
        const dip = local ? (1-Math.pow(u/half,2)) * (.018+.011*Math.cos(1.5*u+x)) : 0;
        const fixed = local && Math.abs(u+Math.sin(z*2.8)*half*.6)<.45 && i>courses*.65;
        const set = y-dip+.007*lay, shift = d+off+lay*.013;
        const colour = tint*(fixed?1.32:1+.13*lay);
        put("tile23", "pan23", u, set, shift, w / .18, gate ? .9 : 1, len / .3, colour, pitch+.009*lay);
        i === courses - 1 && put("eave23", "rim23", u, set, shift, w / .18, gate ? .9 : 1, len / .3, colour, pitch+.009*lay);
      }
      for (let side of [ -1, 1 ]) {
        const u = side * (width / 2 - (gate ? .044 : house ? .132 : .098));
        if ("bankWing" === style || "bankHall" === style) {
          const hall = "bankHall" === style, end = hall ? 2.099 : 1.742;
          const sideX = side * (hall ? 7.59 : 4.503);
          if (d < end) {
            const stop = Math.min(e, end);
            gablePanel23(pt(sideX, 0, d), pt(sideX, 0, stop), E - .063, h - .052, l + (h - l) * (e - stop) / run - .052, .247, "masonry");
          }
        } else if (!gate) {
          const low = "main24" === style ? E - .315 : house ? 3.552 : shop ? E - .205 : 3.009;
          const centre = side * ("main24" === style ? .5 * width - .311 : house ? 7.24 : shop ? 3.885 : 3.86);
          const dep = house ? .248 : shop ? .257 : .284;
          if (d < ("main24" === style ? 2.83 : house ? dir > 0 ? 2.594 : 2.617 : shop ? 2.88 : 2.18)) {
            let stop = Math.min(e, "main24" === style ? 2.83 : house ? dir > 0 ? 2.594 : 2.67 : shop ? 2.88 : 2.18);
            gablePanel23(pt(centre, 0, d), pt(centre, 0, stop), low, h + .042, l + (h - l) * (e - stop) / run + .042, dep, "masonry");
          }
        }
        const extra = (gate ? .046 : .029) * Math.pow((i + .5) / courses, 4);
        box("head", u, (h + l) / 2 + .122 + extra, (d + e) / 2, gate ? .136 : .21, .232, len + .011, 1.15, pitch);
        box("rim23", u, (h + l) / 2 + .242 + extra, (d + e) / 2, gate ? .152 : .237, .057, len + .001, .94 + .16 * chance23(), pitch);
      }
    }
    let br = Math.max(6, Math.floor((width - .09) / (gate ? .239 : .314)));
    for (let j = 0; j < br; j++) {
      const u = (j - (br - 1) / 2) * (width - .125) / br;
      for (let k = 0; k < 3; k++) {
        const d = span * k / 3, e = span * (k + 1) / 3;
        beam("raw23", u, height(k / 3) - .107, d, u, height((k + 1) / 3) - .109, e, .093, !0, .66 + .28 * chance23());
      }
      put("rafter23", "raw23", u, E - .109, span - .29, 1, .974, 1, .93 + .33 * chance23(), .16, Math.PI);
    }
    box("blackwood", 0, E - .049, span - .058, width - .014, .174, .078, .97);
    box("cut23" in material ? "cut23" : "ash23", 0, E - .039, span - .009, width - .034, .035, .043, .84);
    box("blackwood", 0, E - .16, span - .27, width - .17, .136, .157, .94);
    if (!gate) for (let t of [ .32, .64 ]) put("bar", "post23", 0, height(t) - .274, span * t, .19, width - .182, .19, .83, 0, 0, Math.PI / 2);
  }
  const count = Math.round(width / .346), step = width / count;
  stage.box("head", 0, R + .122, 0, width + .008, .198, .268, 1.08);
  for (let i = 0; i < count; i++) {
    const sag = (house || shop) ? .037*Math.sin(Math.PI*(i+.5)/count)+.006*Math.cos(i*4.18) : 0;
    stage.put("ridge23", "rim23", step * (i + .5 - count / 2), R + .16-sag, 0, step / .349, gate ? .76 : 1, gate ? .75 : 1, .71 + .29 * chance23());
  }
  for (let side of [ -1, 1 ]) stage.put("hawk23", "rim23", side * (.5 * width - .168), R + (gate ? .309 : .366), 0, .69, gate ? .59 : .76, gate ? .8 : 1, 1.04, 0, 1 === side ? 0 : Math.PI);
}

function carpentry23(onlyHomes = !1) {
  for (let s of [ 1, -1 ]) {
    gate23(s);
    onlyHomes || shop23(s);
    courtyard23(s);
  }
}

function gate23(s) {
  const a = -s * Math.PI / 2, yard = familyPlan;
  for (const [x, z, w, d] of yard.jambs) solid(s * x, z, w, d);
  const porch34 = featureDoor34(s > 0 ? 10 : 11, yard.x * s, yard.z, a, yard.pin, yard.offset, "gate", s > 0 ? "东院门" : "西院门");
  const front = frame23(yard.x * s, 0, yard.z, a), {pt: pt, box: box, put: put, beam: beam} = front;
  const rich = s < 0, wo = rich ? "darkred23" : "post23", stone = rich ? "dressed23" : "stone23";
  const bump = () => .847 + .246 * chance23();
  for (let k of [ -1, 1 ]) {
    const u = yard.post * k;
    put("sock23", stone, u, .058, 0, .988, 1, 1, bump());
    put("skirt23", "dressed23", u, .491, 0, 1, 1, 1, 1.018);
    box("masonry", u, 1.824, 0, yard.postWidth, 1.986, yard.postDepth);
    const rows = rich ? 26 : 24;
    box("ashlar23", u, 1.79, .468, .502, 1.904, .029);
    for (let i = 0; i < rows; i++) {
      let y = .85 + 1.883 * (i + .5) / rows;
      const bricks = i % 2 == 0 ? [ .124, .253, .124 ] : [ .25, .251 ];
      let r = u - .256;
      for (let w of bricks) {
        put("ashbrick23", "carved23", r + .5 * w, y, .479, w / .276, (1.883 / rows - .0028) / .069, .3, bump());
        r += w + .004;
      }
    }
    put(rich ? "drum23" : "plainbase23", stone, u, .041, .688, 1, 1, 1, 1.03);
    box(wo, .782 * k, 1.397, -.047, .113, 2.66, .21);
    box("raw23", .731 * k, 1.379, -.032, .041, 2.567, .14);
    const ch = rich ? 2.542 : 2.485;
    for (let j = 0; j < 6; j++) {
      porch34 && (doors34.flag = [ porch34, k ]);
      box(rich ? "paint23" : "raw23", yard.pin * k, 1.368, yard.offset - .121 * (j + .5), .104, ch, .1196, bump());
    }
    for (let h of [ .329, 1.283, 2.383 ]) {
      box(wo, .664 * k, h, -.414, .067, .111, .72, .812);
      put("strap23", "iron23", .629 * k, h, -.308, .665, .91, 1, 1, 0, -k * Math.PI / 2, k > 0 ? Math.PI : 0);
    }
    put("pull23", "iron23", .671 * k, 1.447, -.641, 1.04, 1.113, 1, .946, 0, -k * Math.PI / 2);
    doors34.flag = null;
    box("post23", .731 * k, 2.635, -.078, .208, .202, .261);
    if (rich) {
      put("cloud23", "carved23", u, 2.416, .512, .915, .994, .828, .94);
      put("cloud23", "dressed23", u, 2.645, .641, .742, .619, .715, 1.03);
      put("petal23", "dressed23", u, 2.602, .61, .47, .47, .55, .94);
    } else {
      put("spar23", "post23", u, 2.802, .501, .847, .878, 1);
      put("ogee23", "raw23", .775 * k, 2.65, .389, .85, .956, .88, .922, 0, k > 0 ? Math.PI : 0);
    }
  }
  put("block23", "stone23", 0, .082, .374, 2.472, .61, .768, .94);
  box("blackwood", 0, .122, -.027, 1.54, .095, .122);
  box("post23", 0, 2.706, .085, 1.868, .234, .687);
  box(wo, 0, 2.688, .435, 1.758, .182, .099, 1);
  for (let u of rich ? [ -.51, -.31, .31, .51 ] : [ -.462, .462 ]) put("lintel23", "post23", u, 2.699, .474, .756, .79, .705, 1.18);
  box("masonry", 0, 2.947, 0, 2.77, .298, 1.027);
  box("blackwood", 0, 2.762, -.44, 2.884, .151, .252, .94);
  for (let k of [ -1, 1 ]) {
    box("post23", 1.022 * k, 2.619, -.431, .192, .212, .221);
    put("spar23", "raw23", 1.022 * k, 2.744, -.57, .91, .85, 1, .931, 0, Math.PI);
  }
  const roofH = rich ? 3.582 : 3.286;
  if (rich) {
    box("old", 0, 3.119, 0, 2.917, .688, .979, .88);
    box("dressed23", 0, 2.88, .488, 2.962, .084, .21);
    box("ashlar23", 0, 3.089, .508, 2.816, .316, .078, .62);
    box("carved23", 0, 3.31, .5, 3.057, .129, .252, .937);
    box("masonry", 0, 3.406, .031, 3.114, .166, 1.145);
    for (let z of [ .588, -.554 ]) for (let i = 0; i < 15; i++) put("dentils23", "dressed23", .205 * (i - 7), 3.43, z, .97, .858, 1, bump());
    for (let u of [ -1.252, -.735, -.248, .248, .735, 1.252 ]) {
      put("petal23", "carved23", u, 3.087, .552, .993, 1.037, 1, bump());
      for (let y of [ 2.927, 3.252 ]) box("carved23", u, y, .565, .482, .039, .073, .95);
    }
    for (let i = -3; i <= 3; i++) {
      box("dressed23", .49 * i, 3.087, .536, .053, .331, .148, 1.03);
      put("spar23", "carved23", .49 * i, 3.267, .594, .493, .58, .677, 1.014);
    }
    for (let k of [ -1, 1 ]) {
      box("masonry", 0, 3.484, .434 * k, 3.27, .074, .522, .87);
      box("dressed23", 0, 3.542, .529 * k, 3.311, .089, .386, .91);
    }
  } else {
    box("old", 0, 3.093, 0, 2.767, .26, 1.041, .834);
    box("post23", 0, 3.016, .522, 2.918, .196, .16);
    box("darkred23", 0, 3.041, .612, 2.885, .057, .039);
    box("blackwood", 0, 3.171, 0, 3.057, .108, 1.305);
    for (let k of [ -1, 1 ]) put("spar23", "raw23", 1.036 * k, 3.128, .62, .939, 1.104, 1, .955);
    for (let i = -6; i <= 6; i++) box("post23", .215 * i, 3.223, 0, .101, .122, 1.617, .939);
  }
  const ridge = roofH + (rich ? .417 : .475);
  box("old", 0, roofH + .079, 0, rich ? 3.303 : 3.018, .419, rich ? 1.363 : 1.456);
  for (let k of [ -1, 1 ]) for (let i = 0; i < 5; i++) {
    const u = (i + .5) / 5;
    box("old", k * (rich ? 1.604 : 1.445), roofH + .229 + .27 * u, 0, .169, .071, Math.max(.105, 1.34 * (1 - u)), .918);
  }
  roof23(yard.x * s, yard.z, ridge, roofH, rich ? 1.04 : 1.17, .954, rich ? 3.524 : 3.21, a, rich ? "fancy" : "entry");
  for (const [aa, bb] of yard.spans) {
    let h = rich ? 2.686 : 3.164, z = .5 * (aa + bb), L = bb - aa;
    const M = frame23(yard.wallX * s, 0, z, a);
    solid(yard.wallX * s, z, yard.wallDepth, L);
    M.box(rich ? "masonry" : "ochre", 0, h / 2, 0, L, h, .478);
    M.box("old", 0, .439, 0, L, .874, yard.wallDepth);
    M.box("masonry", 0, .895, 0, L, .056, .563, .952);
    if (rich) {
      M.box("old", 0, h + .023, 0, L, .082, .545, 1.061);
      const n = Math.round((L - .14) / .355);
      for (let i = 0; i < n; i++) M.put("grid23", "carved23", L * ((i + .5) / n - .5), h + .065, .011, L / n / .36, 1, 1.201, bump());
      for (let j of [ -1, 1 ]) M.box("masonry", j * (L / 2 - .097), h + .227, 0, .196, .492, .443);
      h += .468;
    }
    M.box("masonry", 0, h + .036, 0, L, .091, .557, .95);
    M.box("head", 0, h + .128, 0, L, .119, .677, .972);
    M.box("rim23", 0, h + .193, 0, L, .034, .711, .934);
    const n = Math.floor(L / .268);
    for (let j = 0; j < n; j++) M.put("ashbrick23", "dressed23", L * ((j + .5) / n - .5), h + .236, 0, (L / n - .006) / .276, .85, 4.518, bump());
  }
}

function shop23(s) {
  for (let d of [ 4.2, 9.65 ]) {
    const a = 4.2 === d ? -s * Math.PI / 2 : s * Math.PI / 2;
    const {pt: pt, box: box, put: put} = frame23(s * d, 0, 13.795, a);
    for (let z of [ 10.235, 12.63, 14.94, 17.35 ]) {
      let u = (z - 13.795) * s * (4.2 === d ? 1 : -1);
      put("pier23", "stone23", u, .117, 0, 1.153, 1.244, 1.15, .79 + .28 * chance23());
      put("spar23", 1 === s ? "post23" : "darkred23", u, s > 0 ? 3.135 : 3.291, .307, 1.13, 1.012, 1.2, .998);
      for (let side of [ -1, 1 ]) Math.abs(u + .48 * side) < 3.66 && put("ogee23", "post23", u + .048 * side, 2.51, .103, .799, .88, .93, .863, 0, side < 0 ? Math.PI : 0, 0);
    }
  }
}

function btm23(s, t) {
  return 1 === s ? t > 0 ? 2.051 : 2.162 : t > 0 ? 2.205 : 2.025;
}

function shutterSet23(s, d, u, btm) {
  const {beam: beam, put: put, box: box} = frame23(d * s, 0, u, -s * Math.PI / 2);
  const m = s > 0 ? "raw23" : "darkred23";
  const length = Math.hypot(.884, 2.511 - btm), pitch = -Math.atan2(.884, 2.511 - btm);
  for (let j = 0; j < 9; j++) put("shutter23", m, .235 * (j - 4), (btm + 2.511) / 2, .496, .978, length / .919, 1.248, .75 + .337 * chance23(), pitch);
  for (let z of [ -.851, 0, .851 ]) beam("post23", z, 2.459, .044, z, btm - .071, .931, .063);
  for (let o of [ -.901, .901 ]) {
    beam("post23", o, 1.543, .104, o, btm - .097, .808, .048, !1, .89);
    box("iron23", o, 1.539, .134, .078, .088, .056);
    box("iron23", o, 2.482, .099, .097, .082, .074);
  }
  box("post23", 0, btm, .942, 2.154, .077, .081, .88);
  box(m, 0, btm - .028, .957, 2.172, .036, .086, 1.12);
}

function shopWindow23(s, d, a, z, h, wood, accent) {
  const {pt: pt, box: box, beam: beam} = frame23(s * d, 0, z, s * a * Math.PI / 2);
  const Y = 2.637;
  for (let side of [ -1, 1 ]) {
    box(wood, 1.079 * side, Y + .5 * h, .116, .069, h, .063, .863);
    box(wood, 0, Y + .5 * h + side * (.5 * h - .031), .123, 2.219, .063, .078, .863);
  }
  if (s > 0) {
    for (let j = -5; j <= 5; j++) box(wood, .18 * j, Y + h / 2, .113, j % 2 ? .035 : .024, h - .038, .041);
    for (let t of [ .278, .722 ]) box(wood, 0, Y + h * t, .122, 2.164, .023, .046, .74);
    for (let i = 0; i < 6; i++) {
      let u = .36 * (i - 2.5);
      for (let k of [ -1, 1 ]) {
        box(accent, u, Y + .5 * h + .104 * k, .138, .219, .026, .039);
        box(accent, u + .102 * k, Y + .5 * h, .137, .026, .208, .041);
      }
    }
  } else {
    for (let t of [ .21, .79 ]) box(wood, 0, Y + h * t, .123, 2.196, .028, .053, .747);
    for (let j = -3; j <= 3; j++) {
      let u = .304 * j;
      box(wood, u, Y + h / 2, .106, .028, h - .031, .035);
      for (let t of [ -1, 1 ]) for (let q of [ -1, 1 ]) beam(accent, u + .136 * t, Y + .5 * h, .136, u, Y + .5 * h + .145 * q, .136, .033, !0, .76);
    }
  }
}
