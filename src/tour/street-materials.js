function color23(m, base, tone, rough = .82, bump = .62) {
  let mat = material[m];
  if (mat) {
    null != tone && mat.color.set(tone);
    mat.map = tx[base];
    mat.roughness = rough;
    if (tx[base + "N"]) {
      mat.normalMap = tx[base + "N"];
      mat.normalScale = new T.Vector2(bump, bump);
    }
  }
}

function wear23() {
  for (const m of [ "walnut", "blackwood", "cedar", "willow", "brownpaint", "teal15", "faded15" ]) color23(m, "cedar" === m || "blackwood" === m ? "timber" : "oiled23", {
    blackwood: 4994345,
    walnut: 7425333,
    cedar: 8739646,
    willow: 11701860,
    brownpaint: 8273966,
    teal15: 4150866,
    faded15: 7880498
  }[m], "walnut" === m ? .63 : .75, .61);
  color23("rust", "rough23", 7685687, .83, .72);
  color23("boards", "rough23", 8543814);
  color23("paperwall", "lime23", 15063489, .94, .55);
  color23("plaster4", "lime23", 15324599, .94, .49);
  color23("floor4", "pavers", 15194059, .86, .83);
  color23("pavement4", "pavers", 12826793, .91, .8);
  color23("old", "kiln", 8751235, .89, .7);
  color23("masonry", "kiln", 10460564, .9, .74);
  color23("cotton", "linen23", 15260087, .98, .57);
  color23("flax15", "linen23", 14270349, .98, .61);
  color23("ochre", "earthwall", 13744279, .95, .72);
}

function buildNear23() {
  const activeSeed = seed;
  seed = 84629;
  rng23 = 2775512;
  local23 = !0;
  const n = G.children.length;
  interiors23();
  homes();
  !function() {
    const prev = seed;
    seed = 155531;
    const init = (name, base, color) => material[name] = new T.MeshStandardMaterial({
      color: color,
      map: tx[base],
      roughness: .92,
      side: T.DoubleSide
    });
    init("faded15", "timber", 9650477);
    init("teal15", "timber", 4218455);
    init("rope15", "reedmat", 11834215);
    init("hem15", "granite", 15190945);
    init("flax15", "reedmat", 16772550);
    for (let s of [ -1, 1 ]) {
      facade15(s);
      goods15(s);
      yards15(s);
      minor15(s);
    }
    !function() {
      const x = 2.726, z = 32.52;
      const crank = (m, a, b, t, w, h, d) => cube(m, x + a, b, z + t, w, h, d);
      const rod = (m, a, b, c, d, e, f, w, s = !1) => beam(m, [ x + a, b, z + c ], [ x + d, e, z + f ], w, s);
      solid(x, z, 1.627, 2.015);
      panelBox("step", x, .052, z, 1.888, .138, 2.246);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 12; j++) {
        let a = (j + i % 2 * .5) * Math.PI / 6;
        cube(2 === i ? "stone" : "old", x + .586 * Math.sin(a), .226 + .193 * i, z + .586 * Math.cos(a), .315, .186, 2 === i ? .241 : .19, a);
      }
      cross14 ? bowl32([ x, .144, z ], .515) : rod("coal", 0, .131, 0, 0, .144, 0, 1.035);
      for (let k of [ -1, 1 ]) {
        crank("walnut", 0, 1.016, .8 * k, .2, 1.966, .197);
        crank("step", 0, .221, .8 * k, .335, .414, .324);
        crank("iron", 0, 1.96, .8 * k, .226, .066, .231);
      }
      rod("boards", 0, 1.73, -1.074, 0, 1.73, 1.059, .151);
      rod("walnut", 0, 1.73, -.633, 0, 1.73, .624, .303);
      for (let i = 0; i < 32; i++) {
        dummy.position.set(x, 1.73, 32.13 + .026 * i);
        dummy.rotation.set(Math.PI / 2, 0, 0);
        submit("hoop", "rope15", .356, .573, .356);
      }
      rod("rope15", -.149, .141, 0, -.149, 1.732, 0, .03);
      rod("boards", 0, 1.73, 1.059, -.351, 1.49, 1.059, .093, !0);
      rod("walnut", -.351, 1.49, 1.047, -.351, 1.49, 1.341, .093);
      rod("cedar", -.564, .13, -.677, -.564, .506, -.677, .418);
      for (let h of [ .196, .437 ]) {
        dummy.position.set(2.162, h, z - .677);
        dummy.rotation.set(0, 0, 0);
        submit("hoop", "iron", .443, .81, .443);
      }
      rod("dark", -.564, .505, -.677, -.564, .513, -.677, .349);
      for (let j of [ -1, 1 ]) rod("iron", -.564, .457, .179 * j - .677, -.564, .777, .16 * j - .677, .026);
      rod("walnut", -.564, .777, -.83, -.564, .777, -.512, .054);
    }();
    seed = prev;
  }();
  !function() {
    const old = rng23;
    rng23 = 1829189;
    const {put: put, box: box} = frame23(0, 0, 0);
    const rnd = chance23;
    for (const s of [ -1, 1 ]) {
      function course(x, w, a, b, n, top, mat) {
        let start = a;
        for (let j = 0; j < n; j++) {
          const end = j === n - 1 ? b : a + (j + 1 + .25 * rnd() - .125) * (b - a) / n;
          let h = top + .027;
          const c = top > .1 ? .849 : 1;
          put("block23", mat, s * (x + .005 * (rnd() - .5)), top - .5 * h + .005 * (rnd() - .5), .5 * (start + end), (end - start - .009) / .598, h / .123, (w - .007) / .341, (.827 + .33 * rnd()) * c, .009 * (rnd() - .5), Math.PI / 2 + .008 * (rnd() - .5), .008 * (rnd() - .5));
          start = end;
        }
      }
      course(3.62, 1.021, 9.878, 17.765, 13, .122, "stone23");
      course(2.97, .28, 9.885, 17.768, 10, .062, "dressed23");
      course(3.765, .319, 17.765, 23.995, 9, .043, "ashlar23");
      course(3.765, .319, 26.997, 31.264, 7, .043, "ashlar23");
      course(3.18, .312, 24.791, 26.209, 3, .049, "stone23");
      course(3.596, .532, 23.998, 24.794, 2, .044, "dressed23");
      course(3.596, .532, 26.209, 26.995, 2, .044, "dressed23");
      course(3.541, .398, 24.79, 26.21, 3, .073, "stone23");
      course(4.272, .591, 24.766, 26.235, 3, .072, "dressed23");
      course(4.825, .516, 24.789, 26.212, 3, .041, "dressed23");
      for (let j = 0; j < 216; j++) {
        const z = 9.74 + 21.51 * rnd(), x = (z < 17.74 ? 2.83 : Math.abs(z - familyPlan.z) < 1.49 ? 3.035 : 3.692) - rnd() ** 2 * .32;
        const q = .009 + rnd() ** 3 * .043;
        put("pebble", j % 6 == 0 ? "ash" : "step", s * x, .0028, z, q, .005 + .19 * q, q * (.52 + .44 * rnd()), .62 + .558 * rnd(), .19 * rnd(), Math.PI * rnd(), .095 * rnd());
      }
    }
    rng23 = old;
  }();
  wear23();
  !function() {
    for (let s of [ -1, 1 ]) {
      const H = s > 0 ? 3.55 : 3.73;
      roof23(6.925 * s, 13.795, H + (s > 0 ? 1.11 : 1.19), H, 3.551, 3.551, 7.978, s * Math.PI / 2, "shop");
      roof23(12.25 * s, 20.59, 4.738, 3.607, 3.23, 2.698, 14.73, 0, "residence");
      roof23(17.811 * s, 13.795, s > 0 ? 4.08 : 4.18, 3.036, 2.296, 2.421, 7.992, s * Math.PI / 2, "shed");
    }
  }();
  carpentry23();
  !function() {
    for (let s of [ -1, 1 ]) {
      const wood = s > 0 ? "pear23" : "shellac23";
      for (let c of [ 5.203, 5.886, 6.598, 7.295, 7.979 ]) place23("brace23", wood, s * c, .944, 12.574, 0, .69, .79, .74, .896);
      for (let x of [ 4.87, 5.581, 6.292, 7.002, 7.713, 8.26 ]) cube(wood, s * x, .579, 12.571, .043, .74, .039);
      {
        const x = 4.034 * s;
        for (let z of [ 10.235, 12.63, 14.94, 17.35 ]) place23("ashbrick23", "dressed23", x, .183, z, -s * Math.PI / 2, 1.221, 1.73, .78, .914);
      }
    }
  }();
  finish();
  local23 = !1;
  seed = activeSeed;
  const list = G.children.slice(n);
  for (const g of list) g.userData.street23 = !0;
  if (minor15.cartAxle) {
    const iron = direct(minor15.cartAxle, "iron");
    iron.userData.sourceName = "iron";
    iron.userData.street23 = !0;
    iron.material = iron.material.clone();
    iron.material.vertexColors = !0;
    const n = iron.geometry.attributes.position.count;
    iron.geometry.setAttribute("color", new T.BufferAttribute(new Float32Array(3 * n).fill(1), 3));
    list.push(iron);
  }
  !function(list) {
    for (let obj of list) {
      if (obj.isInstancedMesh) continue;
      const m = obj.userData.sourceName;
      const timber = lumber23.has(m), brick = brickwork23.has(m), rendered = [ "ochre", "paperwall", "loess", "lime" ].includes(m);
      if (!timber && !brick && !rendered) continue;
      const {position: P, color: C, normal: N} = obj.geometry.attributes;
      if (P && C) for (let k = 0; k < P.count; k++) {
        let x = P.getX(k), y = P.getY(k), z = P.getZ(k), a = Math.abs(x);
        if (y > 3.8 || Math.abs(N.getY(k)) > .98) continue;
        const w = x + .92 * z, veil = .46 * Math.cos(3.19 * w + 1.42 * y) + .32 * Math.sin(11.45 * w - .92 * y) + .197 * Math.cos(19.1 * w + 6.3 * y);
        const damp = Math.exp(-Math.max(0, y - .072 - .049 * veil) * (brick ? 4.05 : 3.16));
        const outside = a < 4.55 && z < 31.4 && z > 9.5;
        let patina = 1 + (outside ? .093 * veil + .049 * Math.sin(37 * w) : .025 * veil) - (brick ? .596 : timber ? .439 : .484) * damp;
        outside && timber && (patina += Math.max(0, 1 - 2.619 * Math.abs(y - 1.14)) * (.099 + .085 * veil));
        outside && (brick || rendered) && (patina -= .145 * Math.max(0, 1 - 3.71 * Math.abs(y - .94)) * (.49 + .51 * veil));
        C.setXYZ(k, C.getX(k) * patina * (1 + .074 * damp), C.getY(k) * patina, C.getZ(k) * patina * (1 - .076 * damp));
      }
    }
  }(list);
  !function(list) {
    const {size: [W, H], rects: rects, batches: batches, props: props, N: N} = lightPack23;
    const read = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const boxes = new Uint16Array(read(rects).buffer);
    const atlas = tx.buildingLight23;
    for (let t of [ tx.baseLight23, atlas ]) {
      t.colorSpace = T.NoColorSpace;
      t.flipY = !1;
      t.wrapS = t.wrapT = T.ClampToEdgeWrapping;
      t.anisotropy = 1;
      t.channel = 1;
      t.generateMipmaps = !1;
      t.minFilter = t.magFilter = T.LinearFilter;
    }
    let mismatched = [], count = 0;
    for (let [i, [base, n, m]] of Object.entries(batches)) {
      const mesh = list[i];
      if (mesh?.userData.sourceName !== m || mesh.geometry.attributes.position.count !== 4 * n) {
        mismatched.push([ i, m ]);
        continue;
      }
      const coords = new Float32Array(8 * n);
      for (let j = 0; j < n; j++) {
        let k = 4 * (base + j), x = boxes[k] + .5, y = boxes[k + 1] + .5, w = boxes[k + 2], h = boxes[k + 3];
        const flip = w < h;
        for (let v = 0; v < 4; v++) {
          let a = (1 & v) * (w - 1), b = (v >> 1) * (h - 1);
          coords[8 * j + 2 * v] = (x + (flip ? b : a)) / W;
          coords[8 * j + 2 * v + 1] = (y + (flip ? a : b)) / H;
        }
      }
      mesh.geometry.setAttribute("uv1", new T.BufferAttribute(coords, 2));
      mesh.material.aoMap = atlas;
      mesh.material.aoMapIntensity = .981;
      count += n;
    }
    for (let [i, m, n, type, raw] of props) {
      const o = list[i], data = read(raw);
      if (!o || (o.userData.sourceName || o.material.name) !== m || data.length !== n) {
        mismatched.push([ i, m ]);
        continue;
      }
      const attr = "point" === type ? o.geometry.attributes.color : o.instanceColor;
      if (attr && attr.count === n) {
        for (let j = 0; j < n; j++) {
          let c = .174 + .826 * data[j] / 255;
          attr.setXYZ(j, attr.getX(j) * c, attr.getY(j) * c, attr.getZ(j) * c);
        }
        attr.needsUpdate = !0;
      } else mismatched.push([ i, m, n ]);
    }
  }(list);
}
