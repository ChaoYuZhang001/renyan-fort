const skins = {
  poplarBark: "assets/poplar-b14e2c1fac98.webp",
  poplarBarkN: "assets/poplar-ddf43059f484.webp",
  poplarLeaf: "assets/poplar-edcafa2b0a49.webp",
  poplarMeadow: "assets/poplar-f3539f5f7ead.webp",
  bluecloth: "assets/surface-d1e6644fb742.webp",
  redcloth: "assets/surface-76e4ef90f7b1.webp",
  striped: "assets/surface-f813aae26578.webp",
  reedmat: "assets/surface-b8c1a1c172da.jpg",
  pavers: "assets/surface-df6c8c36bc02.webp",
  ambient: "assets/surface-875a68c1cfbb.jpg",
  kiln: "assets/surface-99a77065c3c1.webp",
  earth: "assets/surface-792e1a2de44d.webp",
  earthwall: "assets/surface-aa7fccbf4e2d.webp",
  granite: "assets/surface-73bb3bd51e30.webp",
  timber: "assets/surface-8429f9b0a713.webp",
  kilnN: "assets/surface-808a5b6656b2.webp",
  earthN: "assets/surface-4310f8a1b6a3.webp",
  earthwallN: "assets/surface-a9d69926c359.webp",
  graniteN: "assets/surface-3fbb04705699.webp",
  timberN: "assets/surface-ea6f91b140e6.webp",
  mist: "assets/surface-40a0cba69cde.jpg",
  patina: "assets/surface-18c9036ed4ee.webp",
  slab: "assets/surface-e6e4c46758ea.jpg",
  flower23: "assets/surface-d2d400be574a.webp",
  gingham23: "assets/surface-0df00fadf86b.webp",
  gravel23: "assets/surface-12e0207879e7.webp",
  gravel23N: "assets/surface-3ca848d26572.webp",
  lime23: "assets/surface-9e48e433a749.webp",
  lime23N: "assets/surface-571ddcba46cb.webp",
  linen23: "assets/surface-04365fd3faef.webp",
  linen23N: "assets/surface-262599421177.webp",
  oiled23: "assets/surface-ee83f37eec6f.webp",
  oiled23N: "assets/surface-78a6e10e2b7b.webp",
  paversN: "assets/surface-ae0cc5d4725a.webp",
  rough23: "assets/surface-e3ff0f0421f6.webp",
  rough23N: "assets/surface-97c9a05acd2c.webp",
  baseLight23: "assets/surface-5f2b8b8e4e8b.webp",
  buildingLight23: "assets/surface-a6ccad5d7177.webp"
};

const T = THREE, $ = id => document.getElementById(id), view = $("model"), wscene = new T.Scene, camera = new T.PerspectiveCamera(29, 1, .05, 550);

let G = new T.Group;

let renderer, dirty = !0, geo = (new T.Vector3(0, 10, 0), {}), material = {}, groups = {}, seed = 488;

try {
  renderer = new T.WebGLRenderer({
    canvas: view,
    alpha: !0,
    antialias: !0,
    preserveDrawingBuffer: !0,
    powerPreference: "high-performance"
  });
  renderer.shadowMap.enabled = !0;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = !1;
} catch (e) {
  $("error").hidden = !1;
}

const sun = new T.DirectionalLight(16772041, 2.75), sky = new T.HemisphereLight(14872575, 13416094, 2.18);

sun.position.set(-42, 45, 36);

sun.target.position.set(0, 12, 0);

sun.castShadow = !0;

Object.assign(sun.shadow.camera, {
  left: -24,
  right: 24,
  top: 25,
  bottom: -27,
  near: 1,
  far: 148
});

sun.shadow.mapSize.set(2048, 2048);

sun.shadow.bias = -13e-5;

sun.shadow.normalBias = .012;

wscene.add(G, sun, sky, sun.target);

const imgs23 = [], channel23 = new T.LoadingManager;

const tx = {}, loader = new T.TextureLoader(channel23);

channel23.setURLModifier(path => window.fortData.images[path] || path);

for (let k in skins) {
  let t;
  imgs23.push(new Promise((ok, bad) => {
    t = loader.load(skins[k], () => {
      dirty = !0;
      ok();
    }, void 0, bad);
  }));
  t.colorSpace = k.endsWith("N") ? T.NoColorSpace : T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = Math.min(8, renderer?.capabilities.getMaxAnisotropy() || 1);
  tx[k] = t;
}

function rand() {
  seed = 1664525 * seed + 1013904223 >>> 0;
  return seed / 4294967296;
}

tx.brick = tx.kiln;

tx.wood = tx.timber;

tx.rock = tx.granite;

let inks = {
  pine: 9528395,
  beam: 6701107,
  dark: 3156517,
  bar: 10783590,
  stucco: 16116175,
  slate: 5396824,
  stone: 12432548,
  plinth: 12239038,
  head: 6909032,
  iron: 3552818,
  lac: 7420203,
  bronze: 7824200,
  step: 9670016
};

let typ = {
  pine: "wood",
  beam: "wood",
  bar: "wood",
  stucco: "rock",
  stone: "rock",
  plinth: "brick",
  slate: "patina",
  head: "rock",
  step: "slab",
  lac: "wood",
  dark: "wood",
  bronze: "patina"
};

for (let k in inks) {
  const tex = tx[typ[k]];
  material[k] = new T.MeshStandardMaterial({
    color: inks[k],
    roughness: "slate" === k ? .68 : .9,
    map: tex || null,
    side: T.DoubleSide,
    metalness: "bronze" === k ? .35 : 0,
    ...tex && [ "step", "plinth", "stone" ].includes(k) ? {
      bumpMap: tex,
      bumpScale: "plinth" === k ? .035 : .012
    } : {}
  });
}

let dummy = new T.Object3D, up = new T.Vector3(0, 1, 0);

geo.box = new T.BoxGeometry(1, 1, 1);

geo.bar = new T.CylinderGeometry(.5, .5, 1, 12);

geo.bead = new T.SphereGeometry(.5, 12, 8);

function submit(shape, mat, a, b, c, tint = 1) {
  dummy.scale.set(a, b, c);
  dummy.updateMatrix();
  if (growing20) {
    if ("shade" === mat && "bar" === shape) {
      shape = growing20.items.length ? "branch20" : "bole20";
      mat = "bark20";
    }
    growing20.items.push({
      shape: shape,
      mat: mat,
      m: dummy.matrix.clone(),
      tint: tint
    });
  } else local23 && !doors34.flag && "box" === shape && solidSurface23(mat) ? surfaceBox23(mat, a, b, c, dummy.matrix, tint) : (groups[shape + " " + mat] ??= []).push(doors34.flag ? [ dummy.matrix.clone(), tint, doors34.flag ] : [ dummy.matrix.clone(), tint ]);
}

function cube(mat, x, y, z, a, b, c, theta = 0, phi = 0, tint = 1) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(0, theta, phi, "YXZ");
  submit("box", mat, a, b, c, tint);
}

function beam(mat, v, f, r, square = !1, tint = 1) {
  const l = new T.Vector3(...v), e = new T.Vector3(...f), dir = e.clone().sub(l), h = dir.length();
  if (!(h < 1e-4)) {
    dummy.position.copy(l).lerp(e, .5);
    dummy.quaternion.setFromUnitVectors(up, dir.normalize());
    submit(square ? "box" : "bar", mat, r, h, r, tint);
  }
}

function bead(mat, x, y, z, a, b = a, c = a) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(0, 0, 0);
  submit("bead", mat, a, b, c);
}

function direct(g, mat) {
  const o = new T.Mesh(g, material[mat]);
  o.castShadow = o.receiveShadow = !0;
  G.add(o);
  o.userData.custom = !0;
  return o;
}

function triangles(mat, quads, tile = 5) {
  const pos = [], uv = [];
  for (let [a, b, c, d] of quads) {
    const axis = Math.abs(a[0] - b[0]) > Math.abs(a[2] - b[2]) ? 0 : 2;
    for (let p of [ a, b, c, a, c, d ]) {
      pos.push(...p);
      uv.push(p[axis] / tile, p[1] / tile);
    }
  }
  let g = new T.BufferGeometry;
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  direct(g, mat);
}

function relief(mat, path, d, z, t = 4.7, bevel = .008) {
  let g = new T.ExtrudeGeometry(path, {
    depth: d,
    bevelEnabled: !!bevel,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 1,
    curveSegments: 42
  });
  g.translate(0, 0, z - d / 2);
  let u = g.getAttribute("uv"), v = g.getAttribute("position"), n = g.getAttribute("normal");
  for (let i = 0; i < u.count; i++) u.setXY(i, (Math.abs(n.getX(i)) > .7 ? v.getZ(i) : v.getX(i)) / t, (Math.abs(n.getY(i)) > .7 ? v.getZ(i) : v.getY(i)) / t);
  return direct(g, mat);
}

function face(mat, path, d, z, t) {
  return relief(mat, new T.Shape(path.map(p => new T.Vector2(...p))), d, z, t);
}

function post(x, y, z, h, r, mat = "pine") {
  beam(mat, [ x, y, z ], [ x, y + h, z ], r);
  cube("stone", x, y + .085, z, 1.5 * r, .17, 1.5 * r);
  bead("stone", x, y + .2, z, 1.4 * r, .21, 1.4 * r);
  for (let j of [ 0, .18 ]) cube("bar", x, y + h - .12 - j, z, 1.6 * r, .09, 1.6 * r);
}

function bracket(x, y, z, a, q = 1) {
  function block(dx, dy, dz, w, h, d, m) {
    cube(m, x + q * (dx * Math.cos(a) + dz * Math.sin(a)), y + dy * q, z + q * (dz * Math.cos(a) - dx * Math.sin(a)), w * q, h * q, d * q, a);
  }
  for (let k = 0; k < 3; k++) {
    block(0, .162 * k, .115 * k, .23 + .095 * k, .109, .23, "beam");
    block(0, .162 * k + .085, .112 * k, .52 + .12 * k, .066, .149, "pine");
    block(0, .162 * k + .078, .15 * k, .134, .097, .48 + .086 * k, "pine");
    for (let h of [ -1, 1 ]) block((.19 + .055 * k) * h, .162 * k + .136, .125 * k, .109, .09, .13, "bar");
  }
}

function gallery(y, w, d, h = .87, simple = !1) {
  for (let k = 0; k < 4; k++) {
    let a = k * Math.PI / 2, wide = k % 2 ? d : w, zz = (k % 2 ? w : d) / 2, n = Math.ceil(wide / 1.25);
    function b(x, Y, s, p, r, thick, m) {
      cube(m, x * Math.cos(a) + zz * Math.sin(a), y + Y, zz * Math.cos(a) - x * Math.sin(a), p, r, thick, a);
    }
    for (let t of [ 0, .11, h - .09, h ]) b(0, t, 0, wide + .17, .072, .119, simple ? "pine" : "stone");
    for (let i = 0; i <= n; i++) {
      let x = wide * (i / n - .5);
      b(x, .5 * h, 0, .14, h + .27, .14, simple ? "beam" : "stone");
      simple || bead("stone", x * Math.cos(a) + zz * Math.sin(a), y + h + .154, zz * Math.cos(a) - x * Math.sin(a), .16, .19, .16);
      if (i === n) continue;
      let v = wide / n;
      for (let s of [ -1, 1 ]) {
        b(x + v * (.5 + .31 * s), .5 * h, 0, .05, h - .15, .055, simple ? "pine" : "stone");
        if (!simple) {
          b(x + v * (.5 + .155 * s), .5 * h, 0, .045, .41 * h, .05, "stone");
          b(x + .5 * v, h * (.5 + .196 * s), 0, .328 * v, .041, .055, "stone");
        }
      }
      if (!simple) for (let j of [ -1, 1 ]) b(x + v * (.5 + .41 * j), .5 * h, 0, .19 * v, .055, .07, "stone");
    }
  }
}

function pavilionRoof(y, w, d, h, topW, topD, upturn, main) {
  for (let j = 0; j < 4; j++) {
    const odd = j % 2, slant = j < 2 ? 1 : -1, W = odd ? d : w, D = odd ? w : d, tw = odd ? topD : topW, td = odd ? topW : topD, n = Math.floor(W / .17);
    function point(x, t, off = 0) {
      let run = (D - td) / 2, half = (W + (tw - W) * t) / 2, ax = Math.min(half, Math.max(-half, x)), z = D / 2 - run * t;
      let lift = upturn * Math.pow(Math.abs(ax) / (W / 2), 4.6) * (1 - t) ** 1.7;
      let Y = y + h * (.42 * t + .58 * t ** 2) + lift + off;
      return odd ? [ slant * z, Y, ax ] : [ ax, Y, slant * z ];
    }
    let plates = [];
    for (let k = 0; k < n; k++) {
      let x = (k / n - .5) * W, X = ((k + 1) / n - .5) * W, col = .79 + .3 * rand();
      for (let i = 0; i < 11; i++) {
        let a = i / 11, b = (i + 1) / 11;
        plates.push([ point(x, a), point(X, a), point(X, b), point(x, b) ]);
        Math.abs(x) <= .5 * (W + (tw - W) * a) + .001 && beam(y > 5 && y < 14 && material.glaze28 ? "glaze28" : "head", point(x, a, .012), point(x, b, .012), .099, !1, col);
      }
      k % 2 == 0 && beam("beam", point(x, 0, -.144), point(x, .38, -.13), .105);
      bead("head", ...point(x, 0, .01), .136, .146, .122);
      let d0 = point(x, 0, .01), d1 = [ ...d0 ];
      d0[odd ? 0 : 2] += .043 * slant;
      d1[odd ? 0 : 2] += .08 * slant;
      beam("slate", d0, d1, .099);
      bead("head", ...d1, .06);
      if (k % 2 == 0) for (let t = 1; t < 5; t++) {
        let a = point(x, (t - .04) / 5, 0), b = point(x, t / 5, .008);
        Math.abs(x) < (W + (tw - W) * t / 5) / 2 && beam("head", a, b, .108, !1, .91);
      }
      for (let ofst of [ -.066, -.205, -.285 ]) beam(-.066 === ofst ? "slate" : "beam", point(x, 0, ofst), point(X, 0, ofst), -.205 === ofst ? .168 : .096, !0);
    }
    triangles(y > 5 && y < 14 && material.glaze28 ? "glaze28" : "slate", plates);
    if (!odd) for (let side of [ -1, 1 ]) {
      function corner(t) {
        return point(side * W / 2, t, .088 + .12 * (1 - t) ** 8);
      }
      for (let i = 0; i < 16; i++) beam("head", corner(i / 16), corner((i + 1) / 16), .235, !1, .91);
      for (let i = 0; i < 3; i++) {
        let p = corner(.065 * i);
        bead("slate", p[0], p[1] + .11, p[2], .154, .24 - .019 * i, .158);
      }
    }
  }
  if (main) {
    let ornate = !0;
    let wid = .94 * topW;
    face(ornate ? "dark" : "stucco", [ [ -wid / 2, y + h ], [ wid / 2, y + h ], [ 0, y + h + .49 * wid ] ], topD, 0);
    for (let k of [ -1, 1 ]) {
      let z = k * (topD / 2 + .082);
      cube("beam", 0, y + h + .244 * wid, z, .11, .5 * wid, .128);
      if (ornate) {
        cube("pine", 0, y + h + .135 * wid, z + .045 * k, .77 * wid, .118, .135);
        cube("beam", 0, y + h + .06, z + .11 * k, wid, .154, .193);
        for (let i = -4; i <= 4; i++) {
          let l = (4.8 - Math.abs(i)) * wid * .094;
          0 !== i && cube("beam", i * wid * .093, y + h + l / 2, z + .016 * k, .085, l, .118);
          for (let t = 0; t < 2; t++) bead("step", i * wid * .093, y + h + .085 + t * wid * .112, z + .131 * k, .084, .082, .055);
        }
      }
      for (let s of [ -1, 1 ]) {
        for (let e of [ -.18, 0, .16 ]) beam(.16 === e ? "head" : "beam", [ s * wid * .58, y + h - .04 + e, z ], [ 0, y + h + .52 * wid + e, z ], .158, !0);
        for (let t = 0; t < 13; t++) beam("head", [ s * wid * .57, y + h + .024, z * (1.046 - .083 * t) ], [ 0, y + h + .54 * wid + .024, z * (1.046 - .083 * t) ], .113);
        if (ornate) for (let t = 1; t <= 11; t++) {
          let x = t / 12;
          bead("step", s * wid * .558 * x, y + h + wid * (.52 - .53 * x), z + .092 * k, .087);
        }
      }
      bead("head", 0, y + h + .6 * wid, z, .32, .59, .33);
    }
    beam("head", [ 0, y + h + .52 * wid, .61 * -topD ], [ 0, y + h + .52 * wid, .61 * topD ], .29);
    for (let s of [ -1, 1 ]) triangles("slate", [ [ [ s * wid * .56, y + h, .57 * topD ], [ 0, y + h + .53 * wid, .57 * topD ], [ 0, y + h + .53 * wid, .57 * -topD ], [ s * wid * .56, y + h, .57 * -topD ] ] ]);
  }
}

function frame(y, w, d, h, number, holes = !1) {
  const full22 = cross14 && [ 4.01, 7.175, 10.36 ].includes(y);
  const wd = w * (holes ? .8 : y > 11 || 10.36 === y ? .77 : .61), dp = .68 * d;
  if (holes) {
    let sh = new T.Shape;
    sh.moveTo(-wd / 2, y);
    sh.lineTo(wd / 2, y);
    sh.lineTo(wd / 2, y + h);
    sh.lineTo(-wd / 2, y + h);
    sh.closePath();
    for (let s of [ -1, 1 ]) {
      let x = s * wd * .235, v = y + .51 * h, L = .21 * h, circ = new T.Path;
      circ.absarc(x, v, L, 0, 2 * Math.PI, !0);
      sh.holes.push(circ);
      let g = new T.TorusGeometry(L + .032, .051, 10, 54);
      g.translate(x, v, dp / 2 + .02);
      direct(g, "beam");
    }
    relief("stucco", sh, dp, 0);
    cube("dark", 0, y + .53 * h, .5 * dp - .35, wd - .05, .9 * h, .19);
  } else if (!full22) {
    cube("dark", 0, y + .5 * h, 0, wd, h, dp);
    for (let v = 0; v < 4; v++) {
      let a = v * Math.PI / 2, L = v % 2 ? dp : wd, z = (v % 2 ? wd : dp) / 2 + .035, qty = Math.ceil(L / .65);
      function b(x, dy, width, height, m, th = .064) {
        cube(m, x * Math.cos(a) + z * Math.sin(a), y + dy, z * Math.cos(a) - x * Math.sin(a), width, height, th, a);
      }
      for (let i = 0; i < qty; i++) {
        let x = L * ((i + .5) / qty - .5), span = L / qty;
        b(x, .55 * h, span - .042, .85 * h, "pine");
        b(x, .608 * h, .732 * span, .57 * h, "bar", .072);
        for (let j = -2; j <= 2; j++) b(x + .13 * j * span, .61 * h, .02, .59 * h, "beam", .089);
        for (let j = -3; j <= 3; j++) b(x, h * (.61 + .08 * j), .73 * span, .019, "beam", .088);
        b(x, .19 * h, .81 * span, .185 * h, "beam", .089);
      }
    }
  }
  for (let k of [ -1, 1 ]) {
    for (let m = 0; m < number; m++) post(w * (m / (number - 1) - .5), y, k * d / 2, h + .12, .091 * h, "beam");
    for (let j = 1; j < 3; j++) post(k * w / 2, y, d * (j / 3 - .5), h + .08, .084 * h, "beam");
    for (let t = 0; t < 4; t++) {
      let b = h - (full22 ? .208 : .27) + .104 * t, m = 2 === t ? "bar" : 1 === t ? "beam" : "pine";
      cube(m, 0, y + b, k * d * .501, w + .5, .105, .24);
      cube(m, k * w * .501, y + b, 0, .25, .107, d + .4);
    }
    if (!holes && !full22) {
      for (let j = 0; j < number; j++) {
        let x = (j / (number - 1) - .5) * w, z = k * d * .501, fac = h < 3 ? .77 : .94;
        for (let r of [ -1, 1 ]) {
          for (let m = 0; m < 5; m++) {
            let val = .19 * (m + .5);
            cube(1 === m ? "bar" : "pine", x + r * (.115 + .121 * val), y + h - .42 - .76 * (1 - val) * fac, z, .13 + .43 * Math.pow(val, 2) * fac, .172 * fac, .215);
          }
          beam("beam", [ x + .13 * r, y + h - 1.26 * fac, z ], [ x + .42 * r, y + h - .37, z ], .084, !0);
        }
        cube("pine", x, y + h - .42, z, .42, .13, .56);
        for (let m = 0; m < 4; m++) cube(1 === m ? "beam" : "pine", x, y + h - .19 + .107 * m, z + .269 * k, .437 - .037 * m, .101, .42 + .18 * m);
      }
      for (let j = 0; j <= 20; j++) {
        const q = w * (j / 20 - .5);
        cube("pine", q, y + h + .54, k * (d / 2 + .295), .105, .115, 1.28);
        cube("bar", q, y + h + .54, k * (d / 2 + .945), .103, .108, .041);
      }
    }
    if (!full22) for (let j = 0; j <= 12; j++) bracket(w * (j / 12 - .5), y + h + .073, k * d * .5, 1 === k ? 0 : Math.PI);
    if (!full22) for (let j = 1; j < 10; j++) bracket(k * w * .5, y + h + .073, d * (j / 10 - .5), k * Math.PI / 2);
  }
  if (full22) {
    const ho34 = 4.01 === y ? 3 : 7.175 === y ? 4 : -1;
    carveBoard34("boards", 0, 0, y + h + .444, w + .93, .116, d + .93, ho34 < 0 ? [] : loft34.buildings[0].levels[ho34].holes, .881);
    for (let a = 0; a < 4; a++) {
      const A = a * Math.PI / 2, S = Math.sin(A), C = Math.cos(A);
      cube("beam", S * (d / 2 + .503), y + h + .514, C * (d / 2 + .503), w + 1.103, .133, .164, A);
    }
  } else cube("dark", 0, y + h + .56, 0, w + 1.34, .22, d + 1.34);
}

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
      texture.anisotropy = 4;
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
  t.anisotropy = 8;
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
  function bottle(x, y, z, m, w, h, lid = !0) {
    ceramic23(m, s * x, y, z, w, h, lid);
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
    for (let i = 0; i < n; i++) obj("fold23", cloths[(i + start) % cloths.length], x + .044 * rand() - .02, y + .104 * i, z + .031 * rand() - .014, w * (.95 + .051 * rand()), .108, d, .098 * (rand() - .5), .77 + .31 * rand());
  }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
    const x = 5.3835 + .827 * i, y = .788 + .45 * j, k = i + 5 * j;
    if (east) if (k % 4 == 3 || 0 === k) for (let n of [ -1, 1 ]) for (let t = 0; t < (k % 3 == 1 ? 2 : 3); t++) bundle(x + .183 * n, y + .128 * t, 10.367, .32, .336); else {
      let N = k % 3 == 0 ? 3 : 2;
      for (let l = 0; l < N; l++) {
        let u = x + .73 / N * (l - (N - 1) / 2);
        let m = [ "blackpot", "clay4", "china", "cobalt" ][k % 4], w = .62 / N, h = .246 + .098 * rand() + (2 === N ? .034 : 0);
        bottle(u, y, 10.397, m, w, h);
        if ("china" !== m) box("brownpaint", u, y + .563 * h, 10.393 + .5 * w, .082, .097, .013, 0, 1.3); else for (let r of [ .46, .69 ]) ring("cobalt", u, y + h * r, 10.397, w * (r > .58 ? 1.018 : .994), .65);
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
      bottle(4.545, .922, z, [ "blackpot", "clay4", "china" ][i % 3], .345, h);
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
    skin.anisotropy = 4;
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
        v.setZ(r, .011 * rand() + Math.max(0, .166 - .356 * Math.hypot(u, w)));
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
        return [ b * (1 - .026 * f) - 6.117 + .009 * f, y - .054 * (1 - Math.cos(g)) - H * f + .086 * flutter + .015 * f * f * Math.sin(11 * u), 15.996 - Math.min(d, 1.012) - .054 * Math.sin(g) - .017 * f + flutter * f, b / .84 + .541, 1 - d / .84, .981 + .048 * Math.sin(24 * u) * f ];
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

const rip32 = {
  water: new T.Scene,
  margin: new T.Group,
  segments: [],
  cups: [],
  mirror: new T.PerspectiveCamera,
  rtt: null,
  last: -1,
  stamp: -100,
  active: !1,
  busy: !1,
  rev: 0
};

function bank32(E) {
  const R = rip32, r = random32(31881 + 711 * E.i), land = buffer32(), fol = buffer32();
  const edge = (u, v) => ringPt22(E, u, 10 + v);
  const step = Math.ceil(E.l / .21), W = 3.195;
  const surface = buffer32();
  if (!R.bank) {
    R.mat || (R.mat = fluidMat32());
    R.bank = new T.MeshStandardMaterial({
      color: 16777215,
      vertexColors: !0,
      side: T.DoubleSide,
      roughness: .97,
      map: tx.earth,
      normalMap: tx.earthN,
      normalScale: new T.Vector2(.79, .79)
    });
    R.grass = new T.MeshLambertMaterial({
      vertexColors: !0,
      side: T.DoubleSide
    });
    wscene.add(R.margin);
  }
  const uv = E.uv;
  function add(gr, m, cast = !1) {
    const o = new T.Mesh(gr.mesh(), m);
    o.castShadow = cast;
    o.receiveShadow = !0;
    R.margin.add(o);
    return o;
  }
  function tuft(x, z, h, g) {
    for (let i = 0, l = 5 + Math.floor(10 * r()); i < l; i++) {
      const a = 6.283 * r(), vx = Math.sin(a), vz = Math.cos(a), k = h * (.45 + .83 * r()), w = .006 + .009 * r(), dx = .13 * (r() - .5), dz = .13 * (r() - .5);
      const bend = .1 + .91 * r(), clr = (r() > .26 ? [ .125, .156, .039 ] : [ .23, .169, .072 ]).map(v => v * g * (.45 + .69 * r()));
      let p;
      for (let j = 0; j <= 3; j++) {
        const t = j / 3, s = w * (1.05 - t), b = bend * t * t * k;
        const X = x + dx + vx * b, Z = z + dz + vz * b, Y = .016 + (t - .48 * bend * t * t) * k;
        const c = clr.map(v => v * (.24 + .93 * t));
        p = fol.point(X + s * vz, Y, Z - s * vx, c);
        fol.point(X - s * vz, Y, Z + s * vx, c);
        j && fol.tri.push(p - 2, p - 1, p, p - 1, p + 1, p);
      }
    }
  }
  for (let i = 0; i <= step; i++) {
    let u = E.l * i / step;
    for (let s of [ -1, 1 ]) {
      const [x, z] = edge(u, W * s);
      const iw = surface.point(x, .028, z, [ 1, 1, 1 ], s * W, 0);
      i && 1 === s && surface.quad(iw, 2);
    }
  }
  const water = new T.Mesh(surface.mesh(), R.mat);
  water.name = "护城河 · 风纹示意";
  R.water.add(water);
  for (let s of [ -1, 1 ]) {
    const n = 7;
    for (let j = 0; j <= step; j++) {
      const u = E.l * j / step, [x, z] = edge(u, W * s), arc = E.start + u, local = uv(x, z)[0];
      const f = Math.min(1, 1.2 * u, 1.2 * (E.l - u)), off = arc + 7.32 * s;
      let hole = E.g.some(g => Math.abs(local - g.t) < ("上西门" === g.title ? 18.1 : 3.04));
      const wig = (.084 * Math.cos(1.62 * off) + .058 * Math.sin(3.561 * off) + .157 * Math.cos(.59 * off) + .043 * Math.cos(6.544 * off) + .117 * r()) * f;
      const lip = 2.931 + wig, crest = .065 + .018 * Math.cos(2.17 * off) + .072 * r();
      const light = .85 + .13 * Math.cos(4.14 * off) + .12 * r();
      const doc = hole ? .3 : 1;
      let k = 0;
      for (let [d, h, c] of [ [ lip - .17, -.025, [ .114, .082, .046 ] ], [ lip, .032, [ .17, .112, .063 ] ], [ lip + .062, .049, [ .238, .174, .084 ] ], [ lip + .147, .77 * crest, [ .391, .259, .153 ] ], [ W + .034 + .138 * wig, crest, [ .506, .361, .235 ] ], [ W + .275 + .227 * wig, .413 * crest, [ .587, .454, .298 ] ], [ 3.782 + .53 * wig, -.038, [ .596, .461, .306 ] ] ]) {
        const [X, Z] = edge(u, s * (d + .048 * (r() - .5) * f)), y = h < 0 ? h : .028 + (h - .028) * doc + (.022 * r() - .011) * f * doc;
        let t = (.82 + .25 * r()) * light;
        let p = land.point(X, y, Z, c.map(q => q * t), .57 * X, .57 * Z);
        j && k && land.quad(p, n);
        k++;
      }
      const dense = .46 * Math.sin(1.56 * off) + .24 * Math.cos(.394 * off) + .18 * Math.cos(3.924 * off) + .6 * r();
      if (!hole && dense > .543 && r() > .16) {
        let [x, z] = edge(u, s * (lip - .09 + .431 * r()));
        tuft(x, z, (.177 + .327 * r()) * dense, .68 + .54 * r());
      }
    }
  }
  const landMesh = add(land, R.bank), grassMesh = fol.tri.length ? add(fol, R.grass, !0) : null;
  R.segments.push({
    E: E,
    water: water,
    landMesh: landMesh,
    grassMesh: grassMesh
  });
}

function bowl32([x, y, z], r) {
  const R = rip32;
  R.mat || (R.mat = fluidMat32());
  if (r > .4) {
    const [inner, outer, bottom, top, tiles] = r < .6 ? [ .499, .649, .138, .691, 12 ] : r > .72 ? [ .701, .907, .017, .603, 21 ] : [ .701, .894, .02, .618, 18 ];
    const ring = new T.LatheGeometry([ [ inner, bottom ], [ outer, bottom ], [ outer, top ], [ inner, top ], [ inner, bottom ] ].map(([w, h]) => new T.Vector2(w, h)), 3 * tiles);
    const rim = new T.Mesh(ring, new T.MeshStandardMaterial({
      color: 6708046,
      map: tx.earth,
      roughness: 1,
      side: T.DoubleSide
    }));
    rim.position.set(x, 0, z);
    rim.receiveShadow = !0;
    wscene.add(rim);
  }
  const g = new T.CircleGeometry(r, 56);
  g.rotateX(.5 * -Math.PI);
  const v = g.attributes.uv;
  for (let i = 0; i < v.count; i++) v.setXY(i, 2 * (v.getX(i) - .5), 3 + 2 * (v.getY(i) - .5));
  const o = new T.Mesh(g, R.mat);
  o.position.set(x, y, z);
  o.name = r < .4 ? "水缸" : "井水";
  R.water.add(o);
  R.cups.push({
    o: o,
    x: x,
    y: y,
    z: z,
    r: r
  });
}

function rippleTexture32() {
  const n = 256, v = new Float32Array(n * n * 2), r = random32(122611);
  for (let m = 0; m < 92; m++) {
    let phase = 6.283185 * r(), a = 6.283185 * r(), f = 2.82 * Math.pow(12, r());
    let k = Math.round(f * Math.cos(a)), l = Math.round(f * Math.sin(a) * .587), w = (.78 + .55 * r()) / Math.pow(f, .28) * .066;
    if (k || l) for (let y = 0; y < n; y++) {
      let p = y * n * 2, step = 2 * Math.PI * k / n, h = phase + 2 * y * Math.PI * l / n;
      for (let x = 0; x < n; x++) {
        const d = Math.cos(h) * w;
        v[p++] += d * k / f;
        v[p++] += d * l / f;
        h += step;
      }
    }
  }
  const raw = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    raw[4 * i] = clamp(128 + 321 * v[2 * i], 0, 255);
    raw[4 * i + 1] = clamp(128 + 424 * v[2 * i + 1], 0, 255);
    raw[4 * i + 2] = clamp(128 + 411 * v[(2 * i + 3007) % v.length], 0, 255);
    raw[4 * i + 3] = 255;
  }
  const t = new T.DataTexture(raw, n, n);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.minFilter = T.LinearMipMapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.generateMipmaps = !0;
  t.needsUpdate = !0;
  return t;
}

function fluidMat32() {
  const u = {
    clock: 0,
    swell: rippleTexture32(),
    reflectMap: null,
    reflectProj: new T.Matrix4,
    useMirror: 0,
    mirrorY: 0,
    sMat: new T.Matrix4,
    sunShade: null,
    towards: new T.Vector3,
    warmth: new T.Color,
    lowSky: new T.Vector3,
    highSky: new T.Vector3,
    haze: new T.Color,
    fogK: .007,
    viewBasis: new T.Matrix4
  };
  const uniforms = Object.fromEntries(Object.entries(u).map(([k, value]) => [ k, {
    value: value
  } ]));
  return new T.ShaderMaterial({
    uniforms: uniforms,
    depthTest: !0,
    depthWrite: !1,
    side: T.DoubleSide,
    vertexShader: "varying vec3 p;varying vec2 waterUV;\n   void main(){vec4 world=modelMatrix*vec4(position,1.);p=world.xyz;waterUV=uv;gl_Position=projectionMatrix*viewMatrix*world;}",
    fragmentShader: "\n   #include <packing>\n   varying vec3 p;\n   varying vec2 waterUV;\n   uniform sampler2D swell,reflectMap,sunShade;\n   uniform mat4 reflectProj,sMat,viewBasis;\n   uniform float clock,useMirror,mirrorY,fogK;\n   uniform vec3 towards,warmth,lowSky,highSky,haze;\n   float readShade(vec2 uv,float z){\n    return step(z,unpackRGBAToDepth(texture2D(sunShade,uv)));\n   }\n   float shade(){\n    vec4 q=sMat*vec4(p,1.);\n    vec3 s=q.xyz/q.w;\n    vec2 d=abs(s.xy-.5);\n    float e=max(d.x,d.y);\n    if(e>.499||s.z>1.)return 1.;\n    float z=s.z-.00035;\n    vec2 v=vec2(.00026,.00013);\n    float m=readShade(s.xy+v,z)+readShade(s.xy-v,z)+readShade(s.xy+vec2(-v.y,v.x),z)+readShade(s.xy+vec2(v.y,-v.x),z);\n    return mix(m*.25,1.,smoothstep(.39,.495,e));\n   }\n   vec3 wave(vec2 q){return texture2D(swell,q).xyz*2.-1.;}\n   void main(){\n    bool still=waterUV.y>1.;\n    float radius=length(waterUV-vec2(0.,3.));\n    float bank=still?(1.-radius)*.3:3.06-abs(waterUV.x);\n    vec3 V=cameraPosition-p;\n    float dst=length(V);\n    V/=dst;\n    float t=clock*(still?.38:1.);\n    vec2 uv=p.xz*(still?2.14:1.);\n    vec3 wind=wave(uv*.041+vec2(-.009,.003)*t);\n    vec3 a=wave(uv*mat2(.187,.048,-.034,.215)+vec2(-.034,.017)*t+.018*wind.xy);\n    vec3 b=wave(uv*mat2(.27,-.196,.173,.297)+vec2(-.065,.032)*t-a.yx*.021);\n    vec3 c=wave(uv*mat2(.82,.45,-.39,.83)+vec2(-.111,-.04)*t+.018*a.xz);\n    vec2 n=(a.xy+.61*b.zx+.36*c.xy+.26*wind.yz);\n    float exposure=clamp(.71+.56*wind.z+.22*wind.x,.29,1.);\n    n*=exposure*(still?.021:.091)*(.56+.44*smoothstep(.0,.67,bank))*(1.-.77*smoothstep(9.,64.,dst));\n    vec3 N=normalize(vec3(n.x,1.,n.y));\n    float NoV=clamp(dot(V,N),0.,1.);\n    vec3 R=reflect(-V,N);\n    float F=.061+.908*pow(1.-NoV,4.38);\n    float h=pow(max(.0,R.y),.52);\n    vec3 ambient=mix(lowSky,highSky,min(1.,h*1.42))*.80;\n    float sunlit=shade();\n    vec3 reflected=ambient;\n    if(useMirror>.5&&abs(mirrorY-p.y)<.009){\n     vec4 q=reflectProj*vec4(p,1.);\n     vec2 sc=q.xy/q.w*.5+.5;\n     vec3 ns=(viewBasis*vec4(n.x,0.,n.y,0.)).xyz;\n     vec2 offset=vec2(ns.x*(.32+.46*NoV),ns.z*.94+ns.y*.61);\n     sc+=offset*(.69+.29*NoV);\n     float border=1.-smoothstep(.465,.511,max(abs(sc.x-.5),abs(sc.y-.5)));\n     reflected=mix(ambient,texture2D(reflectMap,clamp(sc,.001,.999)).rgb,border);\n    }\n    float glow=clamp(dot(R,towards),0.,1.);\n    float spark=(pow(glow,1560.)*2.46+pow(glow,124.)*.21+pow(glow,14.)*.046)*sunlit;\n    vec3 col;\n    if(still){\n     float rim=smoothstep(.76,.983,radius);\n     float caustic=.53+.24*wind.y+.24*a.x+.14*b.y;\n     vec3 bed=vec3(.017,.030,.026)*(.54+.56*sunlit+.47*caustic);\n     col=mix(bed,reflected,max(F*.68,.106+.047*caustic))*(1.-.62*rim)+warmth*spark*.43;\n     col+=vec3(.046,.043,.031)*smoothstep(.966,.983,radius);\n    }else{\n     float mud=1.-smoothstep(-.19,1.29,bank+.22*wind.x+.064*a.z);\n     vec3 deep=vec3(.058,.101,.088)*(.87+.14*wind.y+.069*a.z);\n     vec3 bottom=mix(deep,vec3(.184,.151,.076)*(.91+.22*b.z+.18*a.y+.094*c.z),mud);\n     bottom*=.43+.57*sunlit;\n     bottom+=sunlit*warmth*max(0.,dot(N,towards)-towards.y)*.21;\n     float edge=smoothstep(.01,.47,bank+.09*wind.z);\n     float f=clamp(F+.021+.055*sunlit,.02,.96)*(.76+.24*edge);\n     col=mix(bottom,reflected,f)+spark*warmth;\n     col*=.69+.31*edge;\n     col+=vec3(.016,.018,.013)*sunlit*(.55+.45*b.x);\n    }\n    float d=fogK*dst;\n    gl_FragColor=vec4(mix(col,haze,1.-exp(-d*d)),1.);\n    #include <colorspace_fragment>\n   }"
  });
}

function reflect32(y) {
  const r = rip32, m = r.mirror, u = r.mat.uniforms;
  const w = camera.aspect > 1 ? 728 : 494, h = Math.min(854, Math.round(w / camera.aspect));
  const time = performance.now();
  if (r.rtt && r.last === y && r.solar === timeIndex && r.previousEye?.distanceTo(camera.position) < .34 && r.previousLook?.angleTo(camera.quaternion) < .042 && time - r.lastStamp < 83 && r.rtt.width === w && r.rtt.height === h) return !0;
  r.rtt ? r.rtt.setSize(w, h) : r.rtt = new T.WebGLRenderTarget(w, h, {
    depthBuffer: !0,
    minFilter: T.LinearFilter
  });
  m.copy(camera, !1);
  m.position.y = 2 * y - camera.position.y;
  const look = camera.getWorldDirection(new T.Vector3);
  look.y *= -1;
  m.up.set(0, -1, 0);
  m.lookAt(look.add(m.position));
  m.fov = Math.min(150, 1.179 * camera.fov);
  m.updateProjectionMatrix();
  m.updateMatrixWorld(!0);
  const q = new T.Plane(new T.Vector3(0, 1, 0), -y - .001).applyMatrix4(m.matrixWorldInverse);
  const p = new T.Vector4(q.normal.x, q.normal.y, q.normal.z, q.constant);
  const e = m.projectionMatrix.elements;
  const c = new T.Vector4((Math.sign(p.x) + e[8]) / e[0], (Math.sign(p.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
  let d = p.dot(c);
  if (d < .002) return !1;
  p.multiplyScalar(2 / d);
  e[2] = p.x;
  e[6] = p.y;
  e[10] = p.z + 1;
  e[14] = p.w;
  m.projectionMatrixInverse.copy(m.projectionMatrix).invert();
  u.reflectProj.value.multiplyMatrices(m.projectionMatrix, m.matrixWorldInverse);
  const target = renderer.getRenderTarget();
  try {
    renderer.setRenderTarget(r.rtt);
    renderer.render(wscene, m);
  } finally {
    renderer.setRenderTarget(target);
  }
  u.reflectMap.value = r.rtt.texture;
  u.mirrorY.value = y;
  r.previousEye = camera.position.clone();
  r.previousLook = camera.quaternion.clone();
  r.lastStamp = time;
  r.last = y;
  r.solar = timeIndex;
  r.rev++;
  return !0;
}

const poplar35 = createPoplarGrove();

const wind33 = {
  t: {
    value: 0
  },
  gain: {
    value: 1
  },
  sprigs: [],
  casters: [],
  trees: [],
  clock: 0,
  prev: 0,
  animated: !1,
  zoom: 1,
  cache: !1
};

function foliageMap33(needle = !1) {
  const cn = document.createElement("canvas"), c = (cn.height = cn.width = 768, cn.getContext("2d")), r = random32(needle ? 173 : 341);
  function piece(x, y, theta, len, thick, col) {
    const dx = Math.sin(theta), dy = Math.cos(theta);
    c.strokeStyle = col;
    c.lineWidth = thick;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + .45 * dx * len + 3 * dy, y - .45 * dy * len + 3 * dx, x + dx * len, y - dy * len);
    c.stroke();
  }
  function leaflet(x, y, theta, len, w, tone) {
    c.save();
    c.translate(x, y);
    c.rotate(theta);
    const g = c.createLinearGradient(-w, 0, w, 0), q = tone + 19 * r();
    g.addColorStop(0, "hsl(78 32% " + (q + 6) + "%)");
    g.addColorStop(.49, "hsl(85 37% " + (q - 4) + "%)");
    g.addColorStop(.55, "hsl(76 34% " + (q + 2) + "%)");
    g.addColorStop(1, "hsl(69 36% " + (q + 9) + "%)");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-1.28 * w, -.24 * len, -w, -.88 * len, .063 * w, -len);
    c.bezierCurveTo(1.17 * w, -.81 * len, 1.11 * w, -.27 * len, 0, 0);
    c.fill();
    if (!needle) {
      piece(0, 0, 0, .87 * len, 1.4, "rgba(232,230,142,.59)");
      for (let k = 0; k < 5; k++) for (const f of [ -1, 1 ]) piece(0, -(.15 + .128 * k) * len, .69 * f, w * (4 === k ? .52 : .82), .84, "rgba(242,233,166,.31)");
    }
    c.restore();
  }
  function spray(x, y, a, l, t) {
    const count = needle ? 14 : 6;
    piece(x, y, a, l, 2.6, "#746237");
    for (let j = 0; j < count; j++) for (let s of [ -1, 1 ]) {
      let u = (.12 + .8 * j / count + .028 * r()) * l;
      leaflet(x + Math.sin(a) * u, y - Math.cos(a) * u, a + s * (.86 + .37 * r()), (needle ? .083 : .193) * l * (.76 + .52 * r()), (needle ? .019 : .082) * l, t);
    }
    leaflet(x + Math.sin(a) * l, y - Math.cos(a) * l, a, (needle ? .098 : .27) * l, (needle ? .027 : .074) * l, t);
  }
  for (let k = 0; k < 3; k++) {
    const a = .91 * (k - 1) + .14 * r(), x = 385, y = 530, l = 295 + 42 * r();
    piece(x, y, a, l, 4.4, "#665036");
    for (let j = 0; j < 5; j++) {
      const u = l * (.12 + .168 * j);
      spray(x + Math.sin(a) * u, y - Math.cos(a) * u, a + (j % 2 ? 1 : -1) * (.82 + .26 * r()), l * (.68 - .147 * r() - .031 * j), 20 + 3 * k + j);
    }
    spray(x + Math.sin(a) * l, y - Math.cos(a) * l, a, .334 * l, 26);
  }
  for (let s of [ -1, 1 ]) for (let i = 0; i < 3; i++) spray(390, 500, s * (1.74 + .47 * i), 230 + 34 * r(), 21 + i);
  const tx = new T.CanvasTexture(cn);
  tx.colorSpace = T.SRGBColorSpace;
  tx.anisotropy = 4;
  return tx;
}

function treeDetail33(X, Z, kind, items) {
  const r = random32(Math.abs(Math.round(3110 * X + 3913 * Z))), tips = [], trunk = [];
  new T.Vector3;
  for (const item of items) {
    const a = item.m.elements;
    if ("leaf" !== item.shape && [ "branch20", "bar", "bole20" ].includes(item.shape)) {
      let w = Math.hypot(a[0], a[1], a[2]), p = [ a[12] - .5 * a[4], a[13] - .5 * a[5], a[14] - .5 * a[6] ], b = [ a[12] + .5 * a[4], a[13] + .5 * a[5], a[14] + .5 * a[6] ];
      w < .085 && b[1] > 1.72 && tips.push(b);
      trunk.push([ ...p, ...b, w ]);
    }
  }
  let h = 0;
  for (const item of items) h = Math.max(h, item.m.elements[13]);
  const info = {
    X: X,
    Z: Z,
    h: h,
    kind: kind,
    trunk: trunk,
    tips: tips
  };
  wind33.trees.push(info);
  if (!tips.length || "柏" === kind) return;
  const g = new T.Group;
  g.position.set(X, 0, Z);
  const mat = new T.Object3D, sprays = [];
  for (const [x, y, z] of tips) for (let i = 0; i < 4; i++) {
    let a = 1.5708 * i + 1.5 * r(), scale = .72 + .54 * r();
    mat.position.set(x - X, y, z - Z);
    mat.rotation.set(.61 + .92 * r(), a, .18 * (r() - .5), "YXZ");
    mat.scale.setScalar(scale);
    mat.updateMatrix();
    sprays.push(mat.matrix.clone());
  }
  wind33.sprigs.push({
    X: X,
    Z: Z,
    h: h,
    kind: kind,
    g: g,
    sprays: sprays
  });
}

function swayMat33(m, mode) {
  const hook = m.onBeforeCompile, prior = m.customProgramCacheKey();
  if (!m.userData.wind33) {
    m.userData.wind33 = mode;
    m.customProgramCacheKey = () => prior + "-breeze33-" + mode;
    m.onBeforeCompile = function(p, r) {
      hook.call(this, p, r);
      p.uniforms.breezeTime33 = wind33.t;
      p.uniforms.breezeGain33 = wind33.gain;
      const top = ("cover" === mode ? "attribute float freeHem33;" : "") + "uniform float breezeTime33,breezeGain33;\n";
      const delta = {
        crown: "vec2 shift=trunk+vec2(.071,-.034)*gust+vec2(.024,.017)*flutter;float lift=.022*flutter+.013*gust;",
        tip: "vec2 shift=trunk+(vec2(.071,-.034)*gust+vec2(.026,.015)*flutter)*smoothstep(.0,.58,length(position));float lift=.029*flutter*smoothstep(.0,.53,length(position));",
        branch: "vec2 shift=trunk;float lift=.0;",
        crop: "float anchored=smoothstep(.006,.92,position.y);vec2 shift=anchored*(vec2(.021,-.013)*gust+vec2(.007,.003)*flutter);float lift=-.006*anchored*abs(flutter);",
        reed: "float anchored=smoothstep(.03,.31,W.y);vec2 shift=anchored*(vec2(.053,-.033)*gust+vec2(.018,.009)*flutter);float lift=-.009*anchored*abs(flutter);",
        grass: "float anchored=smoothstep(.0,.17,position.y);vec2 shift=anchored*(vec2(.019,-.013)*gust+vec2(.008,.004)*flutter);float lift=-.006*anchored*abs(flutter);",
        flag: "float anchored=pow(clamp(1.-uv.y,0.,1.),1.53);vec2 shift=anchored*(vec2(.067,-.14)*gust+vec2(.026,.041)*flutter);float lift=anchored*(.026*abs(gust)+.011*flutter);",
        dye: "float anchored=pow(clamp(1.-uv.y,0.,1.),1.48);vec2 shift=anchored*(vec2(.024,-.082)*gust+vec2(.009,.016)*flutter);float lift=anchored*(.017*abs(gust)+.007*flutter);",
        cover: "float anchored=freeHem33;vec2 shift=anchored*vec2(.009,-.017)*gust;float lift=anchored*(.012*gust+.006*flutter);"
      }[mode];
      p.vertexShader = top + p.vertexShader.replace("#include <project_vertex>", "\n   vec4 W=vec4(transformed,1.);\n   #ifdef USE_INSTANCING\n    W=instanceMatrix*W;\n   #endif\n   W=modelMatrix*W;\n   float t33=breezeTime33;\n   float travel=dot(W.xz,vec2(.351,-.177));\n   float envelope=.66+.27*sin(.74*t33-travel*.67)+.126*cos(1.24*t33+W.y*.73-travel);\n   float gust=envelope*(.91*sin(2.47*t33-travel*1.61+.96*W.y)+.46*sin(4.19*t33+W.x*.72+W.z*.39-W.y*2.77));\n   float flutter=envelope*(sin(7.41*t33-4.84*W.z-2.97*W.y+W.x*3.67)+.42*cos(10.76*t33-7.46*W.x+W.y*6.61+4.12*W.z));\n   vec2 trunk=vec2(.061,-.027)*smoothstep(1.91,8.4,W.y)*envelope*sin(2.29*t33-travel+W.y*.53);\n   __DELTA__\n   W.xyz+=breezeGain33*vec3(shift.x,lift,shift.y);\n   vec4 mvPosition=viewMatrix*W;\n   gl_Position=projectionMatrix*mvPosition;\n   ".replace("__DELTA__", delta));
    };
  }
}

function detail33(m, k) {
  if (!m?.isMeshStandardMaterial || m.userData.grain33) return;
  const mode = /pig|castIron|bronze|idol|avatar|^cast24|^iron/.test(k) ? 1 : /bark|branch|shade/.test(k) ? 2 : /timber|beam|^bar$|wood|walnut|faded|darkred|post|raw|pine|boards|lac|cedar|willow|teak|rust|oak|elm|door/.test(k) ? 3 : /cloth|dye|burlap|indigo|greenPrint|gingham|stripe|claret|cotton/.test(k) ? 4 : /stone|stonework|old|granite|loess|ochre|lime|masonry|kiln|tile|plinth|stucco|slate|head|step|brick|ashlar|carved|dressed|gray|earth|rock|wall|kiln|carve|roof|pot|earthwall/i.test(k) ? 5 : 0;
  if (!mode) return;
  const pre = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.userData.grain33 = mode;
  m.customProgramCacheKey = () => key + "-relief33-" + mode;
  m.onBeforeCompile = function(p, r) {
    pre.call(this, p, r);
    p.uniforms.rough33 = {
      value: wind33.texture
    };
    p.vertexShader = "varying vec3 at33;varying vec2 mapping33;\n" + p.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n   vec4 wd33=vec4(position,1.);\n   #ifdef USE_INSTANCING\n   wd33=instanceMatrix*wd33;\n   #endif\n   at33=(modelMatrix*wd33).xyz;mapping33=uv;");
    const wood = 3 === mode || 2 === mode;
    const pattern = [ "0.", ".79*rough.r+.44*rough.g", "1.36*rough.b+.55*rough.r", "1.00*rough.b+.38*rough.r", ".52*rough.g+.149*(sin(uv33.x*319.)*sin(uv33.y*309.))", ".82*rough.r+.66*rough.g" ][mode];
    const mapping = 2 === mode ? "vec2(mapping33.x*3.8,mapping33.y*2.85)" : 3 === mode ? "mapping33*vec2(3.13,2.42)" : 4 === mode ? "mapping33*vec2(7.,11.)" : "vec2(dot(at33,vec3(.834,.23,.69)),dot(at33,vec3(.396,.919,-.43)))*" + (1 === mode ? "7.49" : "3.26");
    p.fragmentShader = "uniform sampler2D rough33;varying vec3 at33;varying vec2 mapping33;\n" + p.fragmentShader.replace("#include <normal_fragment_maps>", "\n   #include <normal_fragment_maps>\n   float lod33=1.-smoothstep(1.5,7.5,length(vViewPosition)*max(.084,camera33()));\n   vec2 uv33=__MAPPING__;\n   vec3 rough=texture2D(rough33,uv33).rgb-.5;\n   float pixel33=max(length(dFdx(uv33)),length(dFdy(uv33)))*512.;\n   float grain33=(__PATTERN__)*lod33;\n   vec2 dd33=vec2(dFdx(grain33),dFdy(grain33));\n   vec3 T33=normalize(dFdx(-vViewPosition)+vec3(1.e-12)),B33=normalize(dFdy(-vViewPosition)+vec3(1.e-12));\n   float rim33=clamp(dot(normal,normalize(vViewPosition)),0.,1.);\n   float amp33=__GAIN__/(.32+min(3.,pixel33));\n   normal=normalize(normal-amp33*(dd33.x*T33+dd33.y*B33)*smoothstep(.09,.54,rim33));\n   diffuseColor.rgb*=clamp(1.+grain33*__GRAIN__,.60,1.29);\n   roughnessFactor=clamp(roughnessFactor-grain33*.23,.119,1.);\n   ".replace("__MAPPING__", mapping).replace("__PATTERN__", pattern).replace("__GAIN__", 1 === mode ? ".48" : 2 === mode ? ".92" : ".64").replace("__GRAIN__", 1 === mode ? ".55" : wood ? ".69" : ".56").replace("camera33()", "focal33"));
    p.fragmentShader = "uniform float focal33;\n" + p.fragmentShader;
    p.uniforms.focal33 = wind33.focal;
  };
}

function init33() {
  const w = wind33;
  w.texture = function() {
    let w = 512, t = new Uint8Array(w * w * 4), r = random32(1818726);
    const fine = new Float32Array(w * w), pits = new Float32Array(w * w), wood = new Float32Array(w * w);
    for (let i = 0; i < w * w; i++) fine[i] = .87 * (.5 - r());
    function mark(a, x, y, r1, r2, depth, bend) {
      for (let j = -Math.ceil(r2); j <= r2; j++) for (let i = -Math.ceil(r1); i <= r1; i++) {
        let k = (i / r1) ** 2 + (j / r2) ** 2;
        k < 1 && (a[(Math.floor(y + j) + w) % w * w + (Math.floor(x + i + bend * Math.sin(j / r2 * 1.7)) + w) % w] += depth * (1 - k) * (1 - k));
      }
    }
    for (let i = 0; i < 10421; i++) mark(pits, w * r(), w * r(), .94 + r() ** 3 * 5.42, .85 + r() ** 3 * 4.28, (r() > .24 ? -.69 : .364) * (.51 + .49 * r()), 1.1 * r());
    for (let i = 0; i < 1900; i++) mark(wood, w * r(), w * r(), .72 + 2.65 * r(), 4 + 87 * r() ** 2, .81 * (r() - .61), 2 * r());
    for (let k = 0; k < w * w; k++) {
      t[4 * k] = clamp(128 + 161 * pits[k] + 71 * fine[k], 0, 255);
      t[4 * k + 1] = clamp(128 + 171 * fine[k] + 73 * pits[k], 0, 255);
      t[4 * k + 2] = clamp(128 + 123 * wood[k] + 57 * fine[k], 0, 255);
      t[4 * k + 3] = 255;
    }
    const m = new T.DataTexture(t, w, w);
    m.wrapS = m.wrapT = T.RepeatWrapping;
    m.generateMipmaps = !0;
    m.minFilter = T.LinearMipmapLinearFilter;
    m.magFilter = T.LinearFilter;
    m.needsUpdate = !0;
    m.anisotropy = 2;
    return m;
  }();
  w.focal = {
    value: 1
  };
  !function() {
    const w = wind33;
    w.twig = function() {
      const v = buffer32(), r = random32(1791);
      function shoot(start, end, w, base) {
        let from = new T.Vector3(...start), to = new T.Vector3(...end), ax = to.clone().sub(from).normalize();
        let n = new T.Vector3(.02, 1, .06).cross(ax).normalize(), m = n.clone().cross(ax);
        for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) {
          const a = 1.5707963 * i, s = w * (j ? .36 : 1);
          const p = (j ? to : from).clone().addScaledVector(n, s * Math.cos(a)).addScaledVector(m, s * Math.sin(a));
          let u = v.point(...p.toArray(), base, 0, 0);
          j && i && v.quad(u, 5);
        }
      }
      shoot([ 0, 0, 0 ], [ 0, .14, .65 ], .0069, [ .103, .065, .018 ]);
      for (let k = 0; k < 5; k++) {
        const x = 0, z = .129 + .115 * k, y = .215 * z, f = k % 2 ? 1 : -1;
        let l = .268 + .088 * r(), a = f * (.73 + .42 * r()) * (4 === k ? .34 : 1), dx = l * Math.sin(a), dz = l * Math.cos(a), dy = .08 - .096 * r();
        shoot([ x, y, z ], [ x + dx, y + dy, z + dz ], .0027, [ .102, .101, .024 ]);
        for (let j = 0; j < 9; j++) {
          let t = .22 + .185 * Math.floor(j / 2), phi = a + (8 === j ? 0 : j % 2 ? .993 : -.993) + .197 * r();
          let X = x + dx * t, Y = y + dy * t, Z = z + dz * t, len = (.075 + .062 * r()) * (8 === j ? 1.16 : 1), width = len * (.211 + .095 * r());
          let C = Math.cos(phi), S = Math.sin(phi), curl = r() - .53, tip = .69 * r() - .489, q = .58 + .63 * r();
          const tone = [ .121 + .055 * r(), .185 + .086 * r(), .043 + .02 * r() ];
          for (let h = 0; h <= 6; h++) for (let e of [ -1, 0, 1 ]) {
            let u = h / 6, E = Math.sin(3.14159 * u), side = e * width * (.056 + .98 * Math.pow(E, .64));
            let L = len * u, up = L * tip + .133 * len * E + side * curl + .0048 * E * e * e + .0013 * Math.cos(25 * u + phi) * e;
            let i = v.point(X + S * L + C * side, Y + up, Z + C * L - S * side, tone.map(b => b * q * (.51 + .52 * u + .25 * Math.abs(e))), .5 + .5 * e, u);
            h && e > -1 && v.quad(i, 3);
          }
        }
      }
      return v.mesh();
    }();
    w.sprout = new T.MeshStandardMaterial({
      side: T.DoubleSide,
      vertexColors: !0,
      roughness: .82
    });
    w.sprout.onBeforeCompile = p => {
      p.vertexShader = "varying vec2 limb33;\n" + p.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nlimb33=uv;");
      p.fragmentShader = "varying vec2 limb33;\n" + p.fragmentShader.replace("#include <color_fragment>", " #include <color_fragment>\nfloat u=abs(limb33.x-.5)*2.,v=limb33.y;float d=abs(fract((v-.214*u+.070*u*u)*8.)-.5);float show=1.-smoothstep(.06,.43,fwidth(v)*8.);float ridge=1.-smoothstep(.016,.054+fwidth(u),u);diffuseColor.rgb+=show*(vec3(.104,.104,.022)*ridge+vec3(.037,.046,.013)*(1.-smoothstep(.018,.078+fwidth(d),d))*(1.-u))*(1.-.71*v);");
    };
    for (const a of w.sprigs) {
      let obj = new T.InstancedMesh(w.twig, w.sprout, a.sprays.length);
      for (let i = 0; i < a.sprays.length; i++) obj.setMatrixAt(i, a.sprays[i]);
      obj.castShadow = !1;
      obj.receiveShadow = !0;
      obj.userData.sourceName = "twig33";
      obj.computeBoundingSphere();
      a.g.add(obj);
      a.g.visible = !1;
      wscene.add(a.g);
    }
  }();
  const foliage = veg32.mats;
  const lowLeaves = foliage.lo.clone();
  const depth = new Map;
  new Map;
  for (const a of veg32.patches) a.grass.material = lowLeaves;
  wscene.traverse(item => {
    if (!item.isMesh || !item.material) return;
    const name = item.userData.sourceName || item.material.name || "", g = item.userData.sourceGeo || "";
    const mat = item.material;
    let mode = "";
    "twig33" === name ? mode = "tip" : "leaves" === name || "pineNeedles33" === name || "leaf" === g ? mode = "crown" : "branch20" === g ? mode = "branch" : /^cloth15/.test(name) ? mode = "flag" : /^dye33/.test(name) ? mode = "dye" : item.userData.marketCloth ? mode = "cover" : mat === rip32.grass ? mode = "reed" : mat === lowLeaves ? mode = "grass" : mat !== foliage.lo && mat !== foliage.foliage || (mode = "crop");
    mode && ((item, mode) => {
      let m = item.material;
      if (m) {
        m.userData.wind33 !== mode && swayMat33(m, mode);
        if (item.castShadow) {
          let id = mode + (m.map?.uuid || "");
          if (!depth.has(id)) {
            let d = new T.MeshDepthMaterial({
              depthPacking: T.RGBADepthPacking,
              alphaTest: m.alphaTest || 0,
              map: m.alphaTest ? m.map : null,
              side: T.DoubleSide
            });
            swayMat33(d, mode);
            depth.set(id, d);
          }
          item.customDepthMaterial = depth.get(id);
        }
        wind33.casters.push(item);
      }
    })(item, mode);
    detail33(mat, name);
  });
  foliage.foliage.userData.wind33 || swayMat33(foliage.foliage, "crop");
  for (let [k, m] of Object.entries(material)) detail33(m, k);
  w.last = performance.now();
}

function draw33(time, still = !1) {
  const w = wind33;
  !function(now) {
    let w = wind33;
    let delta = Math.min(160, Math.max(0, now - w.last));
    w.last = now;
    w.paused || inPhoto || (w.clock += .001 * delta);
    w.t.value = w.clock;
  }(time);
  if (!w.paused && still && w.animated && time - (w.shadowStamp || 0) > 192) {
    renderer.shadowMap.needsUpdate = !0;
    w.shadowStamp = time;
  }
  renderer.render(wscene, camera);
  still || function() {
    let w = wind33;
    const fr = (new T.Frustum).setFromProjectionMatrix((new T.Matrix4).multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (const a of w.sprigs) a.g.visible = Math.hypot(px - a.X, pz - a.Z) < Math.min(36, 13.5 * w.zoom);
    w.focal.value = 1 / w.zoom;
    w.animated = !1;
    for (let o of w.casters) {
      if (!o.visible || !o.parent?.visible) continue;
      const ob = o.isInstancedMesh ? o : o.geometry;
      ob.boundingSphere || ob.computeBoundingSphere();
      let b = ob.boundingSphere.clone().applyMatrix4(o.matrixWorld);
      if (!(camera.position.distanceTo(b.center) - b.radius > Math.min(175, 69 * w.zoom)) && fr.intersectsSphere(b)) {
        w.animated = !0;
        break;
      }
    }
  }();
  if (still && rip32.level && time - (w.mirrorStamp || 0) > 192) {
    reflect32(rip32.level);
    w.mirrorStamp = time;
  }
  !function(now, full) {
    const r = rip32;
    if (!r.active || !r.mat) return;
    const u = r.mat.uniforms;
    if (full) {
      const p = phases[timeIndex];
      u.sMat.value.copy(sun.shadow.matrix);
      u.sunShade.value = sun.shadow.map?.texture || null;
      u.towards.value.set(p[1], p[2], p[3]).normalize();
      u.warmth.value.copy(sun.color);
      u.lowSky.value.set(...p[11]);
      u.highSky.value.set(...p[12]);
      u.haze.value.copy(wscene.fog.color);
      u.fogK.value = wscene.fog.density;
      u.viewBasis.value.copy(camera.matrixWorldInverse);
      u.useMirror.value = r.level && reflect32(r.level) ? 1 : 0;
    }
    u.clock.value = .001 * now % 8192;
    const a = renderer.autoClear;
    try {
      renderer.autoClear = !1;
      renderer.render(r.water, camera);
    } finally {
      renderer.autoClear = a;
    }
    r.stamp = now;
  }(1e3 * w.clock, !still);
  w.prev = performance.now();
}

function magnify33(factor) {
  if (inPhoto || !cross14) return;
  stopAuto();
  wind33.zoom = clamp(factor, 1, 12);
  let label = $("scale33");
  label && (label.textContent = Number(wind33.zoom.toFixed(1)) + "×");
  dirty = !0;
}

const axis16 = [ [ 34.16, -534.29 ], [ 24.67, -485.89 ], [ 18.03, -450.77 ], [ 16.13, -405.22 ], [ 15.18, -367.26 ], [ 13.29, -297.04 ], [ 12.81, -288.02 ], [ 9.49, -235.35 ], [ 6.64, -184.11 ], [ 4.75, -154.69 ], [ 2.85, -130.96 ], [ 1.9, -89.21 ], [ 1.9, -54.09 ], [ .95, -16.13 ], [ .95, -8.54 ], [ 0, 0 ], [ -1.9, 52.2 ], [ -3.8, 81.61 ], [ -4.75, 90.16 ], [ -8.54, 170.82 ], [ -12.34, 223.96 ] ], arms16 = [ [ 24.67, -485.89, -1, -.08, 3.62 ], [ 24.67, -485.89, 1, .086, 3.52 ], [ 18.03, -452.67, 1, .061, 2.37 ], [ 15.56, -382.45, -1, -.052, 2.56 ], [ 13.29, -297.04, 1, .037, 3.56 ], [ 12.81, -288.02, -1, -.047, 2.92 ], [ 9.49, -235.35, 1, .068, 2.81 ], [ 6.64, -184.11, -1, -.037, 2.24 ], [ -3.8, 81.61, 1, .083, 2.14 ], [ -4.75, 90.16, -1, -.052, 2.39 ], [ -8.54, 170.82, -1, -.068, 2.61 ], [ -8.54, 170.82, 1, .057, 2.7 ] ];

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
  let tex;
  imgs23.push(new Promise((done, fail) => {
    tex = loader.load(file, () => {
      dirty = !0;
      done();
    }, void 0, fail);
  }));
  tex.colorSpace = bump ? T.NoColorSpace : T.SRGBColorSpace;
  tex.anisotropy = 8;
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
  seed = 408219;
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
  const R = 1.5;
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
  const arc = new T.Shape;
  arc.moveTo(-5.5, -.07);
  arc.lineTo(-R, -.07);
  arc.lineTo(-R, 2);
  arc.absarc(0, 2, R, pi, 0, !0);
  arc.lineTo(R, -.07);
  arc.lineTo(5.5, -.07);
  arc.lineTo(5.5, 6.887);
  arc.lineTo(-5.5, 6.887);
  arc.closePath();
  masonry("plinth", arc, -3, 3, .91);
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
    map.anisotropy = 8;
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
      masonry(i % 3 ? "step" : "stone", new T.Shape([ pol(R, l), pol(1.828, l), pol(1.828, h), pol(R, h) ].map(t => new T.Vector2(...t))), s < 0 ? -3.12 : 2.991, s < 0 ? -2.991 : 3.12, .78 + .29 * rand());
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
      block("masonry", t * (4.258 + .876 * i), 7.994, 2.121 * s, .632, .392, .329);
      block("head", t * (4.258 + .876 * i), 8.207, 2.121 * s, .69, .069, .386);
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
  for (const s of [ -1, 1 ]) {
    const U = 2.122 * s, V = 14.505;
    const green = "g18green", gold = "g18gold";
    const P = (u, y, v = 0) => [ U + s * u, V + y, v ];
    ball(green, ...P(0, .026), .53, .546, .373);
    ball(gold, ...P(-.21, .014), .252, .251, .304);
    rod(green, P(-.096, .022), P(.218, .394), .302);
    ball(green, ...P(.213, .395), .34, .321, .333);
    rod(green, P(.2, .414), P(.276, .676), .166);
    rod(gold, P(.203, .412), P(.082, .617), .105);
    ball(gold, ...P(.281, .668), .162, .125, .192);
    const tail = [ [ -.04, -.018 ], [ -.338, -.027 ], [ -.452, .056 ], [ -.416, .175 ], [ -.34, .203 ] ];
    for (let i = 0; i < tail.length - 1; i++) rod(green, P(...tail[i]), P(...tail[i + 1]), .1 - .012 * i);
    for (const f of [ -1, 1 ]) {
      ball(gold, ...P(.193, .457, .153 * f), .096, .09, .063);
      ball("dark", ...P(.201, .462, .178 * f), .047, .054, .019);
      rod(green, P(.198, .39, .11 * f), P(.334, .472, .22 * f), .087);
      rod(gold, P(.102, .081, .165 * f), P(-.08, -.108, .168 * f), .072);
      ball(green, ...P(-.116, -.125, .17 * f), .186, .099, .122);
    }
  }
  const B24 = frame23(x, 0, z, a);
  for (let i = 0; i < 4; i++) {
    let u = .681 * (i - 1.5), y = 14.467, theta = .122 * (i - 1.5);
    block("g18green", u, y + .026, 0, .43, .075, .357);
    B24.put("warden24", i % 2 ? "g18green" : "g18gold", u, y, 0, 1, 1, 1, 1, 0, theta);
    B24.put("wardenTrim24", i % 2 ? "g18gold" : "g18green", u, y, 0, 1, 1, 1, 1, 0, theta);
  }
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
    for (let k = -4; k <= 4; k++) b("pine", X + .154 * k, 2.223, -7.541, .038, Math.max(.046, .551 - .024 * k * k), .041);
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

const cityHalf28 = 4.4, cityExtra28 = cityHalf28 - 4, foot28 = 5;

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
    for (let k = 0; k < Math.floor(Math.max(w, d) / 2.2); k++) {
      const b = 2.2 * (k + .5) - Math.max(w, d) / 2;
      box("old", u + (w > d ? b : 0), v + (w > d ? 0 : b), 6.74, w > d ? 1.19 : 1.88, d > w ? 1.19 : 1.88, .65);
    }
  }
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

const wide22 = !1, rail22 = .83 - .05, post22 = 1.802;

const bowed22 = i => [ 166 + 190 * Math.cos(i * Math.PI / 36), 40 + 190 * Math.sin(i * Math.PI / 36) ];

const [KX, KZ] = bowed22(12);

const corners22 = [ [ 356, 40 ], [ 356, -186 ], [ 375, -212 ], [ 375, -309 ], [ 355, -335 ], [ 355, -688 ], [ 6, -688 ], [ -5, -663 ], [ -334, -648 ], [ -359, -610 ], [ -375, -155 ], [ -375, 206 ], [ -350, 230 ], [ 166, 230 ], ...Array.from({
  length: 17
}, (_, i) => bowed22(17 - i)) ];

const edges18 = corners22.map(([x, z], i) => {
  const [X, Z] = corners22[(i + 1) % corners22.length];
  const l = Math.hypot(X - x, Z - z), c = (X - x) / l, s = (z - Z) / l;
  return {
    i: i,
    l: l,
    c: c,
    s: s,
    a: Math.atan2(s, c),
    q: (u, v = 0) => [ x + c * u + s * v, z - s * u + c * v ],
    uv: (X, Z) => [ (X - x) * c - (Z - z) * s, (X - x) * s + (Z - z) * c ],
    g: []
  };
});

const perimeter22 = edges18.reduce((a, b) => a + b.l, 0);

let total22 = 0;

for (const E of edges18) {
  E.start = total22;
  total22 += E.l;
  E.prev = edges18[(E.i + edges18.length - 1) % edges18.length];
  E.next = edges18[(E.i + 1) % edges18.length];
}

const gates18 = [];

for (let [title, i, r, tx] of [ [ "上东门", 4, 1 ], [ "中东门", 2, 4 ], [ "下东门", 0, null, -10 ], [ "正南门", 12, null, -12.34 ], [ "西南门", 12, null, -288 ], [ "上西门", 9, 0 ], [ "下西门", 10, null, -132 ] ]) {
  const E = edges18[i];
  let t;
  if (null != r) {
    const [x, z, f, k] = arms16[r], [a, b] = E.q(0);
    t = (b - z - (a - x) * f * k) / (E.s + E.c * f * k);
  } else t = 12 === i ? tx + 350 : (E.q(0)[1] - tx) / E.s;
  const [x, z] = E.q(t), gate = {
    title: title,
    x: x,
    z: z,
    a: E.a,
    t: t,
    E: E,
    r: r
  };
  E.g.push(gate);
  gates18.push(gate);
}

const e18 = edges18[0], w18 = edges18[9], penEdge22 = w18, pen18 = penEdge22.q(22);

function closest22(x, z) {
  let e, u, v, best = 1e9;
  for (const E of edges18) {
    const [U, V] = E.uv(x, z), o = U < 0 ? -U : U > E.l ? U - E.l : 0, d = o * o + V * V;
    if (d < best) {
      best = d;
      e = E;
      u = U;
      v = V;
    }
  }
  return {
    e: e,
    u: u,
    v: v,
    d: Math.sqrt(best)
  };
}

function inside22(x, z) {
  let ok = !1;
  for (let i = 0, j = corners22.length - 1; i < corners22.length; j = i++) {
    let [a, b] = corners22[i], [c, d] = corners22[j];
    b > z != d > z && x < (c - a) * (z - b) / (d - b) + a && (ok = !ok);
  }
  return ok;
}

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
  const note = "堡墙采用夯土芯，外包青砖。内侧保留夯土，包砖厚度及接缝做法待核。";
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
    for (let f=0; f<indices.length; f+=3) {
      const tri = indices.subarray(f,f+3);
      if (!tri.every(j => local[j][1] > 0)) {
        rest.push(...tri);
        continue;
      }
      for (const j of tri) {
        if (!key.has(j)) {
          key.set(j,key.size);
          pos.push(p.getX(j),p.getY(j),p.getZ(j));
          norm.push(n.getX(j),n.getY(j),n.getZ(j));
          earthUV.push(uv.getX(j),uv.getY(j));
          // Use along-wall metres, with common course heights all round the fort.
          faceUV.push((E.start+local[j][0])/3.7, p.getY(j)*1.18/3.7);
        }
        outer.push(key.get(j));
      }
    }
    if (key.size !== 4 || outer.length !== 6) throw Error("wall face " + E.i);
    // The gate plinth is narrower than the foot of the wall. The little exposed
    // return on each side has to be divided along the centre line as well.
    for (let f=0; f<indices.length; f+=6) {
      const quad = indices.subarray(f,f+6), j0 = quad[0], u = local[j0][0];
      if (!quad.every(j => Math.abs(local[j][0]-u) < .0002)) continue;
      if (!(E.g.some(g => Math.abs(Math.abs(u-g.t)-5.499)<.0002)
            || E.i===18 && Math.abs(E.l-u-2.9)<.0002
            || E.i===19 && Math.abs(u-2.9)<.0002)) continue;
      const cut = new Map();
      for (const j of quad) {
        if (!cut.has(j)) {
          const v = local[j][1], y = p.getY(j);
          const [x,z] = E.q(u,0);
          cut.set(j,pos.length/3);
          pos.push(v>0?p.getX(j):x, y, v>0?p.getZ(j):z);
          norm.push(n.getX(j),n.getY(j),n.getZ(j));
          earthUV.push(v>0?uv.getX(j):0,uv.getY(j));
          faceUV.push(Math.max(0,v)/3.7, y*1.18/3.7);
          if (v>0) {
            p.setXYZ(j,x,y,z);
            uv.setX(j,0);
          }
        }
        outer.push(cut.get(j));
      }
      returns++;
    }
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
        const taper = new T.BoxGeometry(len, 7, 2 * foot28);
        const p = taper.attributes.position, uv = taper.attributes.uv, normal = taper.attributes.normal;
        for (let j = 0; j < p.count; j++) {
          let y = p.getY(j) + 3.5, v = p.getZ(j) * (1 - y * (foot28 - .83) / (7 * foot28));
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
          const v = foot28 - h * (foot28 - .83) / 6.73;
          const t28 = .021 + .014 * rand(), gain28 = .68 + .21 * rand();
          foot28 < 4 && box("ochre", u, h, 0, len, t28, 2 * v + .016, gain28);
        }
        deck25(E, begin + i * len, begin + (i + 1) * len, foot28, -.012, .63, "old", !1);
        const lo25 = begin + i * len, hi25 = begin + (i + 1) * len;
        const capLo28 = lo25 + (E.g.some(g => Math.abs(g.t + 5.499 - lo25) < .002) ? .056 : 0);
        const capHi28 = hi25 - (E.g.some(g => Math.abs(g.t - 5.499 - hi25) < .002) ? .056 : 0);
        deck25(E, lo25, hi25, 1.05, 6.555, 6.852, "masonry", !1);
        deck25(E, capLo28, capHi28, 1, 6.838, 7, "step", !0);
        const runs = outer => {
          const offset = outer ? rail22 : -rail22;
          const segments = [ [ Math.max(mitre22(E, offset, !0), u - len / 2 < .01 ? -20 : u - len / 2), Math.min(E.l + mitre22(E, offset, !1), u + len / 2 > E.l - .01 ? E.l + 20 : u + len / 2) ] ];
          const gaps = [];
          12 !== E.i || outer || gaps.push([ 131.91 + 350, 135.34 + 350 ]);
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
      course(from, t - 5.499);
      from = t + 5.499;
      gate18(x, z, a, title);
      if ("上西门" !== title) {
        dress("step", t, .018, 10.1, 4.99, .227, 11, 2.6);
        for (let j of [ -1, 1 ]) {
          box("old", t + 2.38 * j, .298, 10.2, .322, .39, 10.35);
          box("stone", t + 2.38 * j, .537, 10.2, .408, .096, 10.45);
          for (let k = 0; k <= 5; k++) {
            let [xp, zp] = E.q(t + 2.38 * j, 5.17 + 2.028 * k);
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
      box("head", u, 8.291, rail22, 2.062, .091, .37);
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
  const n = 39;
  for (let j = 0; j < n; j++) {
    const h = 7 * (j + 1) / n, u = 116 + 16 * (j + .5) / n;
    panelBox("old", u, .5 * h, 223.23, 16 / n + .012, h, 2.78, 0, 2.01);
    cube("step", u, h - .0375, 223.23, 38 === j ? 16 / n - .1 : 16 / n + .025, .075, 2.91);
    for (let k of [ -1, 1 ]) cube("masonry", u, .5 * (h + .473), 223.23 + 1.331 * k, 16 / n + .009, h + .47, .239);
  }
  panelBox("old", 133.63, 3.45, 225.96, 3.32, 6.9, 8.46);
  cube("step", 133.63, 6.938, 225.365, 3.36, .124, 229 - 221.73);
  cube("old", 133.68, 7.18, 221.94, 3.28, .371, .263);
  for (const t of [ 1, -1 ]) {
    let first = 1 === t ? 222.03 : 224.51, last = 229.17;
    panelBox("old", 133.63 + 1.521 * t, 7.192, (first + last) / 2, .22, .384, last - first);
    cube("step", 133.63 + 1.521 * t, 7.415, (first + last) / 2, .271, .069, last - first + .01);
  }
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
        texture.anisotropy = 8;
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

function allow18(x, z, h) {
  if (z > 1450) return Math.abs(x) < 25.41 && Math.abs(z - 1700) < 19.58 && 0 === h;
  if (cross14 && ([ 73, 75, 76, 114, 115 ].includes(lastSpotIndex) || 3.32 === h && stops27.includes(lastSpotIndex)) && Math.abs(h - stops[lastSpotIndex][5]) < .001 && Math.hypot(x - stops[lastSpotIndex][1], z - stops[lastSpotIndex][2]) < .002) return !0;
  const dx = x - KX, dz = z - KZ, r = Math.hypot(dx, dz);
  if (r < 2 && 0 === h) return !1;
  if (0 === h) {
    let [u, v] = w18.uv(x, z);
    u -= gates18[5].t;
    if (u >= 9.35 && u < 60.5 && Math.abs(v - 11) < (u > 13.15 ? 1.478 : 1.15)) return !0;
    if (v >= 4.33 && v < 18 && Math.abs(u) < 17) return u > -9.77 && u < 9.8 && v < 16.64 && v > 5.4 || Math.abs(u) < 1.2 && v <= 5.41 || u >= 9.35 && u < 25.25 && Math.abs(v - 11) < 1.2;
  }
  if (h > 9) return r < 2.108 && r > 1.82;
  if (x >= 115.99 && x < 132.55 && Math.abs(z - 223.23) < .966) return !0;
  if (h > 6.72) return function(x, z) {
    const dx = x - KX, dz = z - KZ, r = Math.hypot(dx, dz), n = .83 - .539;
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
    if (x > 132.46 && x < 134.8 && z >= 222.33 && z <= 230.22) return !0;
    if (x > 131.58 && x < 135.76 && z > 229.17 - .61 && z < 229.829 && !(x > 132.46 && x < 134.8)) return !1;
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
  if (x > 116 && x < 132.2 && Math.abs(z - 223.23) < 1.665 || x > 131.79 && x < 135.5 && z > 221.49 && z < 230) return !1;
  const {e: e, u: u, v: v, d: d} = closest22(x, z);
  if (v < -3.24 && v > -10.9 && e.g.some(g => Math.abs(u - g.t - 3.88 * (gates18.indexOf(g),
  1)) < 1.113)) return !0;
  if (!inside22(x, z) || d <= (e.g.some(g => Math.abs(u - g.t) < 5.92) ? 5.32 : foot28 + .32)) {
    if (e === w18 && v >= 8.72 && v < 15.1 && u - gates18[5].t > 21.75 && u - gates18[5].t < 61.5) return !0;
    if (e === w18 && v >= 14 && v < 53 && u - gates18[5].t >= 14 && u - gates18[5].t < 61.5) return !0;
    if (poplar35.allowed(x, z, v)) return true;
    if (12 === e.i && v > 16.26 && v < 104 && x > -51.85 && x < 12.12) return !0;
    if (v >= 14 && v < 99 && e.g.some(g => "上西门" !== g.title && Math.abs(u - g.t) < ("正南门" === g.title ? 39 : 32))) return !0;
    if (v > 17.5 || !e.g.some(g => Math.abs(g.t - u) < (v < 5 ? 1.22 : 1.98))) return !1;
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

function installSakyamuni22(x, z, floorY, height) {
  const bytes = s => Uint8Array.from(atob(s), e => e.charCodeAt(0));
  const packed = new Uint16Array(bytes(window.fortData.tables[12]).buffer);
  const count = packed.length / 5, XYZ = new Float32Array(3 * count), uv = new Float32Array(2 * count);
  for (let k = 0; k < count; k++) {
    XYZ[3 * k] = packed[5 * k] / 65535 - .5;
    XYZ[3 * k + 1] = packed[5 * k + 1] / 65535;
    XYZ[3 * k + 2] = packed[5 * k + 2] / 65535 - .5;
    uv[2 * k] = packed[5 * k + 3] / 65535;
    uv[2 * k + 1] = packed[5 * k + 4] / 65535;
  }
  const flags = bytes(window.fortData.tables[13]), ix = new Uint32Array(545646);
  let n = 0, state = 0;
  for (let i = 0; i < ix.length; i++) {
    let b, v = 0, s = 0;
    do {
      b = flags[n++];
      v |= (127 & b) << s;
      s += 7;
    } while (128 & b);
    state += v >>> 1 ^ -(1 & v);
    ix[i] = state;
  }
  const geo22 = new T.BufferGeometry;
  geo22.setAttribute("position", new T.BufferAttribute(XYZ, 3));
  geo22.setAttribute("uv", new T.BufferAttribute(uv, 2));
  geo22.setIndex(new T.BufferAttribute(ix, 1));
  geo22.computeVertexNormals();
  const map = (new T.TextureLoader).load("assets/surface-cf59c18fb32f.webp", () => {
    dirty = !0;
  });
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  tx.sakyamuni22 = map;
  const patina = new T.MeshStandardMaterial({
    map: map,
    color: 11185844,
    roughness: .49,
    metalness: .44,
    side: T.DoubleSide
  });
  const obj = new T.Mesh(geo22, patina);
  obj.userData.sourceName = "castIron25";
  obj.frustumCulled = !0;
  obj.receiveShadow = !0;
  obj.castShadow = !0;
  const group = new T.Group;
  group.add(obj);
  const metal = new T.MeshStandardMaterial({
    color: 5721667,
    map: tx.patina,
    metalness: .4,
    roughness: .66
  });
  const dark = new T.MeshStandardMaterial({
    color: 4012340,
    map: tx.patina,
    metalness: .27,
    roughness: .73
  });
  const rim = new T.MeshStandardMaterial({
    color: 7824717,
    metalness: .47,
    roughness: .65
  });
  const add = (geometry, mat) => {
    const item = new T.Mesh(geometry, mat);
    item.receiveShadow = !0;
    group.add(item);
    return item;
  };
  add(new T.LatheGeometry([ [ -.002, .178 ], [ .002, .181 ], [ .008, .181 ], [ .011, .179 ], [ .012, .173 ], [ .024, .161 ], [ .025, .155 ], [ .027, .155 ], [ .03, .151 ], [ .037, .141 ], [ .047, .138 ], [ .051, .14 ], [ .054, .153 ], [ .058, .156 ], [ .067, .188 ], [ .071, .204 ], [ .075, .208 ], [ .078, .207 ], [ .082, .201 ], [ .089, .165 ], [ .116, .151 ], [ .144, .162 ], [ .162, .173 ], [ .194, .176 ], [ .202, .134 ], [ .206, .104 ], [ .209, .05 ], [ .209, 0 ] ].map(([y, r]) => new T.Vector2(r, y)), 72), metal).position.set(-.011, 0, .009);
  for (const [y, r] of [ [ .013, .173 ], [ .029, .151 ], [ .053, .15 ], [ .073, .207 ] ]) {
    const m = add(new T.TorusGeometry(r, .002, 8, 72), rim);
    m.position.set(-.011, y, .009);
    m.rotation.x = Math.PI / 2;
  }
  const profile = [ [ .125, .065 ], [ .235, .122 ], [ .34, .152 ], [ .47, .17 ], [ .58, .2 ], [ .699, .215 ], [ .782, .202 ], [ .857, .177 ], [ .919, .132 ], [ .965, .071 ], [ .995, .023 ], [ 1, .001 ] ];
  const pts = profile.map(([y, u]) => [ u, y ]).concat([ ...profile ].reverse().map(([y, u]) => [ -u, y ]));
  function halo(shrink, z, d, mat) {
    const shape = new T.Shape(pts.map(([u, v]) => new T.Vector2(u * shrink - .011, (v - .62) * shrink + .62)));
    const g = new T.ExtrudeGeometry(shape, {
      depth: d,
      bevelThickness: .0022,
      bevelSize: .002,
      bevelSegments: 3
    });
    add(g, mat).position.z = z;
  }
  halo(1, -.187, .009, dark);
  halo(.98, -.192, .003, metal);
  halo(.953, -.196, .004, rim);
  halo(.947, -.201, .005, dark);
  halo(.925, -.206, .004, metal);
  for (const [r, t] of [ [ .123, .002 ], [ .115, .0011 ], [ .081, .0029 ], [ .043, .0014 ] ]) add(new T.TorusGeometry(r, t, 8, 80), rim).position.set(-.011, .66, -.208);
  const petal = new T.Shape;
  petal.moveTo(0, .016);
  petal.bezierCurveTo(.019, .03, .022, .041, 0, .074);
  petal.bezierCurveTo(-.022, .041, -.019, .03, 0, .016);
  const blossom = new T.ExtrudeGeometry(petal, {
    depth: .002,
    bevelThickness: 9e-4,
    bevelSize: .0014,
    bevelSegments: 2
  });
  for (let i = 0; i < 12; i++) {
    const m = add(blossom, rim);
    m.position.set(-.011, .66, -.211);
    m.rotation.z = i * Math.PI / 6;
  }
  add(new T.BoxGeometry(.074, .247, .077), dark).position.set(-.011, .197, -.143);
  add(new T.CylinderGeometry(.186, .198, .122, 64, 1, !1, .525 * Math.PI, .95 * Math.PI), metal).position.set(-.011, .137, .009);
  add(new T.CylinderGeometry(.154, .179, .066, 64), metal).position.set(-.011, .181, .009);
  const trim = add(new T.TorusGeometry(.188, .0024, 8, 72, .92 * Math.PI), rim);
  trim.rotation.set(-Math.PI / 2, 0, .04 * Math.PI);
  trim.position.set(-.011, .188, .009);
  const lod = new T.LOD;
  lod.addLevel(group, 0);
  lod.addLevel(new T.Group, 132);
  lod.position.set(x, floorY, z);
  lod.scale.setScalar(height);
  lod.name = "兴国寺 · 释迦牟尼坐像（罗迪扫描改作）";
  wscene.add(lod);
  return lod;
}

function stallRow28(x, z, w, a) {
  return Math.abs(Math.sin(a)) < .51 && w > 8.7 && (x > 24 && x < 110 && z < 1 && z > -19 || x < -25 && x > -167 && z > -23 && z < -6);
}

const gateList = [ [ "上东门", 78, -38, Math.PI / 2 ], [ "中东门", 78, 8, Math.PI / 2 ], [ "下东门", 78, 41, Math.PI / 2 ], [ "正南门", 0, 69, 0 ], [ "西南门", -40, 69, 0 ], [ "上西门", -78, -38, -Math.PI / 2 ], [ "下西门", -78, 8, -Math.PI / 2 ] ];

const solids = [];

const oriented14 = [];

function solid(x, z, w, d) {
  solids.push([ x - w / 2, x + w / 2, z - d / 2, z + d / 2 ]);
}

function panelBox(mat, x, y, z, w, h, d, ang = 0, tiling = 4.2, tint = 1) {
  if (local23 && solidSurface23(mat)) {
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, ang, 0, "YXZ");
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    surfaceBox23(mat, w, h, d, dummy.matrix, tint);
    return;
  }
  let g = new T.BoxGeometry(w, h, d);
  const u = g.attributes.uv, v = g.attributes.position, n = g.attributes.normal;
  for (let j = 0; j < u.count; j++) {
    let U = Math.abs(n.getX(j)) > .5 ? v.getZ(j) : v.getX(j), V = Math.abs(n.getY(j)) > .5 ? v.getZ(j) : v.getY(j);
    "masonry" === mat || "old" === mat || "plinth" === mat ? u.setXY(j, U / 2.24, (V + y) / 1.44) : u.setXY(j, U / tiling, V / tiling);
  }
  g.rotateY(ang);
  g.translate(x, y, z);
  1 !== tint && g.setAttribute("color", new T.Float32BufferAttribute(Array(3 * v.count).fill(tint), 3));
  batchGeom(g, mat);
}

function elevation(x, z, old) {
  return cross14 ? function(x, z, old) {
    return old > 9 ? 11.4 : x > 115.99 && x < 132.05 && Math.abs(z - 223.23) < .966 ? clamp(7 * (x - 116) / 16, 0, 7) : old > 6.72 ? 7 : 0;
  }(x, z, old) : 0;
}

function passes(x, z, h) {
  if (cross14 && h > 0 && loft34.buildings.length) {
    const t = place34(x, z, h);
    if (t) {
      const Y = height34(t, x - t.x, z - t.z, h);
      return null !== Y && Math.abs(Y - h) < .039;
    }
  }
  if (cross14) {
    if (!allow18(x, z, h)) return !1;
    if (h > 0) return !0;
  } else {
    if (h > 7.175 && (Math.abs(x) > 75 || Math.abs(z) > 66.08)) return !(Math.abs(x) > 79.91 || Math.abs(z) > 70.91 || Math.abs(x) < 76.04 && Math.abs(z) < 67.04 && !(x > -59.57 && x < -57.39 && z > 65));
    if (cross14 && (z < -85 || z > 76) ? !function(x, z) {
      if (z < -521 || z > 179) return !1;
      const dx = x - mainX16(z);
      if (Math.abs(dx) < 5.34) return !0;
      for (const [u, v, s, m, h] of arms16) {
        let d = (x - u) * s;
        if (d > 0 && d < (Math.abs(v + 292) < 11 || Math.abs(v - 86) < 12 || Math.abs(v + 486) < 9 ? 65 : 39) && Math.abs(z - v - m * d) < h + .21) return !0;
      }
      return !1;
    }(x, z) : Math.abs(x) > 80 || z > 87 || z < -86) return !1;
  }
  if (cross14 && hitGrid23) return clear23(x, z);
  for (let [X, Z, c, s, W, D] of oriented14) {
    const dx = x - X, dz = z - Z;
    if (Math.abs(dx * c - dz * s) < W && Math.abs(dx * s + dz * c) < D) return !1;
  }
  for (let [l, r, b, t] of solids) if (x > l - .235 && x < r + .235 && z > b - .235 && z < t + .235) return !1;
  return !0;
}

const clamp = (v, l, h) => Math.min(h, Math.max(l, v));

let batches = new Map;

function batchGeom(g, m) {
  let q = batches.get(m);
  if (!q) {
    q = {
      v: [],
      n: [],
      u: [],
      idx: [],
      colors: []
    };
    batches.set(m, q);
  }
  let off = q.v.length / 3;
  q.v.push(...g.attributes.position.array);
  q.n.push(...g.attributes.normal.array);
  q.u.push(...g.attributes.uv.array);
  if (g.attributes.color) q.colors.push(...g.attributes.color.array); else for (let i = 0; i < g.attributes.position.count; i++) q.colors.push(1, 1, 1);
  if (g.index) for (let i of g.index.array) q.idx.push(off + i); else for (let i = 0; i < g.attributes.position.count; i++) q.idx.push(off + i);
  g.dispose();
}

function finish() {
  for (let [m, q] of batches) {
    let g = new T.BufferGeometry;
    for (let [key, arr, n] of [ [ "position", q.v, 3 ], [ "normal", q.n, 3 ], [ "uv", q.u, 2 ], [ "color", q.colors, 3 ] ]) g.setAttribute(key, new T.Float32BufferAttribute(arr, n));
    g.setIndex(q.idx);
    let mesh = direct(g, m);
    mesh.userData.sourceName = m;
    let shaderHook = mesh.material.onBeforeCompile;
    mesh.material = mesh.material.clone();
    mesh.material.onBeforeCompile = shaderHook;
    mesh.material.vertexColors = !0;
  }
  batches.clear();
  for (let k in groups) {
    let [g, m] = k.split(" "), all = groups[k];
    let buckets = new Map;
    for (let instance of all) {
      let M = instance[0].elements, X = M[12], Z = M[14], key = all.length < 250 ? 0 : 100 * Math.floor((X + 13) / 26) + Math.floor((Z + 13) / 26);
      doors34.furnishing && "box" !== g ? key = 100 * Math.floor((X + 6) / 23) + Math.floor((Z + 6) / 23) : (g.endsWith("24") || g.endsWith("23") && !local23 || g.startsWith("icon") && g.endsWith("25")) && (key = 100 * Math.floor((X + 24) / 48) + Math.floor((Z + 24) / 48));
      !local23 || "tile23" !== g && "eave23" !== g && "rafter23" !== g && "ridge23" !== g ? local23 && all.length > 34 && (key = 10 * Math.sign(X) + (Z > 17.85 ? 1 : 0)) : key = 100 * Math.floor(X / 5.1) + Math.floor(Z / 4.5);
      buckets.has(key) || buckets.set(key, []);
      buckets.get(key).push(instance);
    }
    for (let items of buckets.values()) {
      const matched = Boolean(geo[g].attributes.color && geo[g].userData.part23);
      const bat = new T.InstancedMesh(geo[g], matched ? materialWithVertex23(m) : material[m], items.length);
      bat.userData.sourceName = m;
      bat.userData.sourceGeo = g;
      bat.castShadow = bat.receiveShadow = "soilShadow" !== m && "lit4" !== m;
      for (let i = 0; i < items.length; i++) {
        bat.setMatrixAt(i, items[i][0]);
        items[i][2] && hinge34(bat, i, items[i]);
        let t = items[i][1];
        bat.setColorAt(i, new T.Color(t, t, t));
      }
      G.add(bat);
    }
  }
  groups = {};
}

const homes34 = {
  all: [],
  gates: [],
  ignored: [],
  raw: [],
  blocked: [],
  marks: [],
  plot: -1,
  rows: [],
  empty: 0
};

function recordHome34(x, z, w, d, h, a, mat, wood, kind, u, W, roll, ob) {
  const c = Math.cos(a), s = Math.sin(a);
  const q = {
    x: x,
    z: z,
    w: w,
    d: d,
    h: h,
    a: a,
    mat: mat,
    wood: wood,
    kind: kind,
    u: u,
    W: W,
    roll: roll,
    id: homes34.all.length,
    plot: "street" === kind ? -1 : homes34.plot,
    c: c,
    s: s,
    ob: ob
  };
  homes34.all.push(q);
  return q;
}

function rel34(o, u, v) {
  return [ o.x + o.c * u + o.s * v, o.z + o.c * v - o.s * u ];
}

function local34(o, x, z) {
  return [ (x - o.x) * o.c - (z - o.z) * o.s, (z - o.z) * o.c + (x - o.x) * o.s ];
}

const doors34 = {
  showcase: [],
  flag: null,
  all: new Map,
  near: null,
  moving: new Set,
  changed: 0,
  scale: new Map
};

function metric34(ob) {
  if (!ob.isInstancedMesh || "box" !== ob.userData.sourceGeo) return;
  const name = ob.userData.sourceName, wood = /post23|raw23|lac|beam|boards|pine|cedar|pale|bar|rust/.test(name);
  if (!wood && !/loess|old|masonry|stone|plinth|step|lime|ochre/.test(name)) return;
  const cache = doors34.scale, orig = ob.material;
  if (cache.has(orig)) {
    ob.material = cache.get(orig);
    return;
  }
  const mat = orig.clone(), fn = orig.onBeforeCompile, prior = orig.customProgramCacheKey();
  mat.customProgramCacheKey = () => prior + "-realuv34-" + wood;
  mat.onBeforeCompile = function(s, r) {
    fn.call(this, s, r);
    s.vertexShader = s.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_INSTANCING\nvec3 size34=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));\nvec3 local34=position*size34; vec3 face34=abs(normal);\nvec2 UV34=vec2(face34.x>.5?local34.z:local34.x,face34.y>.5?local34.z:local34.y); \n" + (wood ? "vec2 side34=vec2(face34.x>.5?size34.z:size34.x,face34.y>.5?size34.z:size34.y); if(side34.x>side34.y) UV34=UV34.yx; UV34/=vec2(.57,1.97); UV34+=sin(instanceMatrix[3].xz*41.2)*.21;\n" : "vec3 w34=(instanceMatrix*vec4(position,1.)).xyz;vec3 n34=abs(normalize(mat3(instanceMatrix)*normal));UV34=vec2(n34.x>.707?w34.z:w34.x,n34.y>.707?w34.z:w34.y)/vec2(2.24,1.44);\n") + "#ifdef USE_MAP\n vMapUv=UV34;\n#endif\n#ifdef USE_NORMALMAP\n vNormalMapUv=UV34;\n#endif\n#ifdef USE_BUMPMAP\n vBumpMapUv=UV34;\n#endif\n#endif");
  };
  cache.set(orig, mat);
  ob.material = mat;
}

function featureDoor34(id, x, z, a, pin, offset, kind, title) {
  if (!cross14) return null;
  const q = {
    id: 2e4 + id,
    kind: kind,
    title: title,
    x: x,
    z: z,
    a: a,
    c: Math.cos(a),
    s: Math.sin(a),
    d: 0,
    u: 0,
    w: 2 * pin + .74,
    W: 2 * pin + .29,
    pin: pin,
    offset: offset,
    special: !0
  };
  doors34.showcase.push(q);
  return q;
}

function prepare34(...ids) {
  for (const id of ids) {
    const pair = doors34.all.get(id);
    if (pair && pair.target) {
      pair.target = 0;
      doors34.moving.add(pair);
    }
  }
}

function hinge34(batch, i, record) {
  const [mat, tint, [q, g]] = record;
  let pair = doors34.all.get(q.id);
  if (!pair) {
    pair = {
      q: q,
      boards: [],
      progress: 0,
      target: 0,
      closed: !1
    };
    doors34.all.set(q.id, pair);
  }
  pair.boards.push({
    batch: batch,
    i: i,
    g: g,
    mat: mat
  });
}

function rotate34(pair, u) {
  const q = pair.q, e = .5 * q.d, A = .5 * q.W;
  const spin = new T.Matrix4, a = new T.Matrix4, b = new T.Matrix4;
  for (let side of [ -1, 1 ]) {
    const [x, z] = rel34(q, q.u + side * (q.pin ?? A - .145), e + (q.offset ?? -.063));
    const pivot = a.makeTranslation(x, 0, z);
    const turn = spin.makeRotationY(side * u * Math.PI * .5);
    pivot.multiply(turn).multiply(turn.makeTranslation(-x, 0, -z));
    for (const rec of pair.boards) if (rec.g === side) {
      b.multiplyMatrices(pivot, rec.mat);
      rec.batch.setMatrixAt(rec.i, b);
      rec.batch.instanceMatrix.needsUpdate = !0;
    }
  }
}

function moveDoor34(q = doors34.near) {
  if (!q) return;
  const pair = doors34.all.get(q.id);
  if (!pair) return;
  const [u, v] = local34(q, px, pz);
  if (0 === pair.target && v < .5 * q.d + .331 && v > .5 * q.d - .5 * q.W - .226 && Math.abs(u - q.u) < .5 * q.W + .202) {
    tell("往后退一步，给门扇留些地方");
    return !1;
  }
  pair.target = 1 - pair.target;
  pair.target && (pair.closed = !0);
  doors34.moving.add(pair);
  stopAuto();
  dirty = !0;
  showDoor34();
  return !0;
}

function animateDoors34(dt) {
  if (doors34.moving.size) {
    for (const v of doors34.moving) {
      v.progress += clamp(v.target - v.progress, 1.419 * -dt, 1.419 * dt);
      rotate34(v, v.progress * v.progress * (3 - 2 * v.progress));
      if (Math.abs(v.target - v.progress) < .001) {
        v.closed = 1 === v.target;
        doors34.moving.delete(v);
      }
    }
    sun.shadow && (sun.shadow.needsUpdate = !0);
    renderer.shadowMap && (renderer.shadowMap.needsUpdate = !0);
    dirty = !0;
  }
}

function showDoor34() {
  const b = $("houseDoor34");
  if (!b) return;
  let near, best = 1 / 0;
  if (!inPhoto && ph < .03 && !walkingAuto) for (let q of homes34.buckets?.get(197 * Math.floor(px / 10) + Math.floor(pz / 10)) || []) {
    const [u, v] = local34(q, px, pz);
    const d = Math.hypot(u - q.u, v - .5 * q.d);
    const [X, Z] = rel34(q, q.u, .5 * q.d);
    if (!(d > 1.04 && (X - px) * Math.sin(yaw) - (Z - pz) * Math.cos(yaw) < .46 * d || d > 2.38 || Math.abs(u - q.u) > .5 * q.W + .772 || d >= best)) {
      best = d;
      near = q;
    }
  }
  doors34.near = near;
  b.hidden = !near;
  if (near) {
    const pair = doors34.all.get(near.id);
    const txt = (pair?.target ? "打开" : "合上") + (near.title || ("gate" === near.kind ? "院门" : "wing" === near.kind ? "厢房门" : "main" === near.kind ? "正房门" : "木门")) + (coarse ? "" : "  G");
    b.textContent !== txt && (b.textContent = txt);
    b.setAttribute("aria-expanded", String(0 === pair?.target));
  }
}

const finder34 = {
  items: [],
  sel: null,
  route: null,
  extent: 0,
  home: null
};

function nameDoor34(q) {
  return q.title || {
    gate: "院门",
    street: "沿街房门",
    main: "正房门",
    wing: "厢房门"
  }[q.kind];
}

function compass34(dx, dz) {
  return [ "北", "东北", "东", "东南", "南", "西南", "西", "西北" ][(Math.round(4 * Math.atan2(dx, -dz) / Math.PI) + 8) % 8];
}

function front34(q) {
  return rel34(q, q.u, .5 * q.d);
}

function tryPath34(start, end, grid, side, cap) {
  const X = start[0], Z = start[1], U = end[0], V = end[1];
  if (Math.hypot(X - U, Z - V) > 39) return null;
  const insideRadius = inside22(X, Z) ? Math.max(0, closest22(X, Z).d - 14) : 0;
  const free = (x, z) => !!clear23(x, z) && (Math.abs(x - X) + Math.abs(z - Z) < insideRadius && (x < 115 || x > 136 || z < 221 || z > 231) || 0 === elevation(x, z, 0) && allow18(x, z, 0));
  if (!free(X, Z) || !free(U, V)) return null;
  const clearLine = (x, z, u, v, margin = 0) => {
    const d = Math.hypot(u - x, v - z), n = 1 + Math.floor(d / .067), dx = (u - x) / n, dz = (v - z) / n;
    const a = margin * (u - x) / (d || 1), b = margin * (v - z) / (d || 1);
    for (let i = 0; i <= n; i++) {
      const px1 = x + i * dx, pz1 = z + i * dz;
      if (!passes(px1, pz1, 0) || 0 !== elevation(px1, pz1, 0) || margin && (!clear23(px1 - b, pz1 + a) || !clear23(px1 + b, pz1 - a))) return !1;
    }
    return !0;
  };
  if (clearLine(X, Z, U, V)) return [ [ X, Z ], [ U, V ] ];
  const N = 2 * side + 1, len = N * N, center = side * (N + 1);
  const seen = new Uint8Array(len), cost = new Float32Array(len), from = new Int32Array(len);
  const px1 = i => X + (i % N - side) * grid, pz1 = i => Z + (Math.floor(i / N) - side) * grid;
  const ok = i => {
    if (i < 0 || i >= len) return !1;
    seen[i] || (seen[i] = free(px1(i), pz1(i)) ? 1 : 2);
    return 2 !== seen[i];
  };
  const heap = [], push = (i, score) => {
    let k = heap.length;
    for (;k > 0; ) {
      const j = k - 1 >> 1;
      if (heap[j][1] <= score) break;
      heap[k] = heap[j];
      k = j;
    }
    heap[k] = [ i, score ];
  };
  const pop = () => {
    const first = heap[0][0], last = heap.pop();
    if (heap.length) {
      let j = 0;
      for (;2 * j + 1 < heap.length; ) {
        let a = 2 * j + 1;
        a + 1 < heap.length && heap[a + 1][1] < heap[a][1] && a++;
        if (last[1] <= heap[a][1]) break;
        heap[j] = heap[a];
        j = a;
      }
      heap[j] = last;
    }
    return first;
  };
  const offsets = [ [ 1, 0 ], [ -1, 0 ], [ 0, 1 ], [ 0, -1 ], [ 1, 1 ], [ -1, -1 ], [ -1, 1 ], [ 1, -1 ] ];
  push(center, 0);
  let limit = cap;
  for (;heap.length && limit > 0; ) {
    let i = pop();
    if (3 === seen[i]) continue;
    seen[i] = 3;
    limit--;
    const x = px1(i), z = pz1(i);
    if (Math.hypot(x - U, z - V) < .48 && clearLine(x, z, U, V)) {
      const path = [ [ U, V ] ];
      for (let at = i; at; at = from[at]) path.push([ px1(at), pz1(at) ]);
      path.reverse();
      let p = 0, result = [ path[0] ];
      for (;p < path.length - 1; ) {
        let k = p + 1, step = 1;
        for (;k + step < path.length && clearLine(...path[p], ...path[k + step], .075); ) {
          k += step;
          step *= 2;
        }
        for (;step > 1; ) {
          step >>= 1;
          k + step < path.length && clearLine(...path[p], ...path[k + step], .075) && (k += step);
        }
        if (k === p + 1 && !clearLine(...path[p], ...path[k])) return null;
        result.push(path[k]);
        p = k;
      }
      return result;
    }
    if (!(i < N || i >= len - N || i % N === 0 || i % N === N - 1)) for (const [dx, dz] of offsets) {
      const j = i + dx + dz * N;
      if (3 === seen[j] || !ok(j) || dx * dz && (!ok(i + dx) || !ok(i + dz * N))) continue;
      const u = px1(j), v = pz1(j);
      if (!clear23(.5 * (x + u), .5 * (z + v))) continue;
      const d = cost[i] + grid * (dx * dz ? Math.SQRT2 : 1);
      if (cost[j] && cost[j] <= d + 1e-4) continue;
      const newCost = d + (ok(j + 1) && ok(j - 1) && ok(j + N) && ok(j - N) ? 0 : .126);
      if (!(cost[j] && cost[j] <= newCost + 1e-4)) {
        from[j] = i;
        cost[j] = newCost;
        push(j, newCost + 1.042 * Math.hypot(u - U, v - V));
      }
    }
  }
  return null;
}

function selectDoor34(item) {
  const s = finder34, q = item.q;
  s.sel = item;
  const position = s.end = function(q) {
    const [X, Z] = front34(q);
    const [u, v] = local34(q, px, pz);
    let side = q.d > 0 && Math.abs(u) < q.w / 2 && Math.abs(v) < q.d / 2 || ("gate" === q.kind || q.special) && v < 0 && Math.abs(u) < q.w / 2 + 2 && v > -4 ? -1 : 1;
    const stop = (r, t) => {
      const [x, z] = rel34(q, q.u, q.d / 2 + r * t);
      return passes(x, z, 0) && 0 === elevation(x, z, 0) ? [ x, z, -q.a + (r < 0 ? Math.PI : 0), -.155 ] : null;
    };
    for (const r of [ side, -side ]) for (const t of r > 0 ? [ 1.77, 1.465, 1.12, 1.01 ] : [ 1.73, 1.571, 1.36, 1.228 ]) {
      const ans = stop(r, t);
      if (ans) return ans;
    }
    return null;
  }(q);
  const ground = ph < .01 && !onTower && !inPhoto;
  s.route = ground && position ? tryPath34(start = [ px, pz ], end = position, .25, 169, 28e3) || tryPath34(start, end, .49, 345, 215e3) : null;
  var start, end;
  let travel = 0;
  if (s.route) for (let j = 1; j < s.route.length; j++) travel += Math.hypot(s.route[j][0] - s.route[j - 1][0], s.route[j][1] - s.route[j - 1][1]);
  nameDoor34(q);
  const closed = 1 === doors34.all.get(q.id).target;
  const gateId = q.special ? q.id < 20009 ? 1e4 + q.id - 2e4 : q.id - 2 : 1e4 + q.plot;
  const gate = "gate" !== q.kind && "street" !== q.kind && s.items.find(k => k.q.id === gateId);
  const a = $("also34");
  a.hidden = !gate;
  if (gate) {
    a.textContent = doors34.all.get(gateId).target ? "看这户院门（已合上）" : "看这户院门";
    a.onclick = () => selectDoor34(gate);
  }
  let info = "门朝" + compass34(q.s, q.c) + "，目前" + (closed ? "合上" : "敞开") + "。";
  s.route ? info += travel < .55 ? "就在跟前。" : "沿线走约 " + Math.ceil(travel) + " 米。" : info += ground ? "附近未找到通路，可直接定位。" : "下到街面可步行带路。";
  $("where34").textContent = info;
  $("pick34").value = q.id;
  $("walkDoor34").disabled = !s.route;
  $("locate34").disabled = !position;
  s.dist = travel;
  drawDoors34();
}

function drawDoors34() {
  const s = finder34, c = $("diagram34");
  if (!s.sel || !c.clientWidth) return;
  const w = c.clientWidth, h = c.clientHeight, res = Math.min(3, Math.max(devicePixelRatio, 2));
  c.width = Math.round(w * res);
  c.height = Math.round(h * res);
  const ctx = c.getContext("2d");
  ctx.scale(res, res);
  const t = s.sel, pts = [ [ px, pz ], [ t.x, t.z ], ...s.route || [] ];
  if (t.q.d > 0) for (const v of [ -.5, .5 ]) for (const u of [ -.5, .5 ]) pts.push(rel34(t.q, t.q.w * u, t.q.d * v));
  const xs = pts.map(p => p[0]), zs = pts.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const cx = .5 * (x0 + x1), cz = .5 * (z0 + z1);
  const k = Math.min((w - 52) / Math.max(21, x1 - x0 + 2), (h - 58) / Math.max(19, z1 - z0 + 2));
  const xy = s.fromWorld = (x, z) => [ w / 2 + k * (x - cx), h / 2 + k * (z - cz) ];
  const box = (x, z, a, width, depth, fill, edge, lw = 1) => {
    ctx.save();
    ctx.translate(...xy(x, z));
    ctx.rotate(-a);
    ctx.fillStyle = fill;
    ctx.fillRect(-width * k / 2, -depth * k / 2, width * k, depth * k);
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = lw;
      ctx.strokeRect(-width * k / 2, -depth * k / 2, width * k, depth * k);
    }
    ctx.restore();
  };
  const ink = "#413d34";
  ctx.fillStyle = "#f9f6ed";
  ctx.fillRect(0, 0, w, h);
  const r = w / (2 * k), b = h / (2 * k);
  const rects = new Set;
  for (let u = Math.floor((cx - r) / 9); u <= Math.floor((cx + r) / 9); u++) for (let v = Math.floor((cz - b) / 9); v <= Math.floor((cz + b) / 9); v++) for (const q of hitGrid23.get(500 * u + v) || []) rects.add(q);
  for (const q of rects) q.leaf25 && open25 || (4 === q.length ? box((q[0] + q[1]) / 2, (q[2] + q[3]) / 2, 0, q[1] - q[0], q[3] - q[2], "#aa9d85") : box(q[0], q[1], Math.atan2(q[3], q[2]), Math.max(.065, 2 * q[4] - .31), Math.max(.065, 2 * q[5] - .31), "#aa9d85"));
  for (const it of s.all) {
    const q = it.q;
    if (!(0 === q.d || Math.abs(q.x - cx) > r + q.w + q.d || Math.abs(q.z - cz) > b + q.w + q.d)) {
      box(q.x, q.z, q.a, q.w - .19, q.d - .19, t === it ? "#efcfab" : "#e1d8c5", t === it ? "#9f5334" : "#8e8069", t === it ? 1.35 : 1);
      if (Math.min(q.w, q.d) * k > 31) {
        const word = "street" === q.kind ? "沿街房" : "wing" === q.kind ? "厢房" : "正房";
        ctx.save();
        ctx.translate(...xy(q.x, q.z));
        ctx.rotate(Math.abs(q.s) > .82 ? Math.PI / 2 : 0);
        ctx.fillStyle = t === it ? "#6a2b19" : "#605642";
        ctx.font = '12px "Microsoft YaHei",sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(word, 0, 4);
        ctx.restore();
      }
    }
  }
  if (s.route) {
    ctx.beginPath();
    for (const [i, p] of s.route.entries()) ctx[i ? "lineTo" : "moveTo"](...xy(...p));
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.lineWidth = 5.2;
    ctx.strokeStyle = "#f9f6ed";
    ctx.stroke();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = "#11615e";
    ctx.setLineDash([ 4, 4 ]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  s.pins = [];
  for (const it of [ ...s.items.filter(a => a !== t), t ]) {
    const q = it.q, [x, z] = xy(it.x, it.z);
    const active = it === t;
    if (k < 5 && !active && it.d > 10) continue;
    s.pins.push(it);
    ctx.save();
    ctx.translate(x, z);
    ctx.rotate(-q.a);
    const gate = "gate" === q.kind;
    const len = Math.max(gate ? 14 : 10, Math.min(25, q.W * k * .91));
    ctx.fillStyle = active ? "#ae4528" : gate ? "#744826" : "#655e50";
    ctx.strokeStyle = "#f9f6ed";
    ctx.lineWidth = 1.45;
    ctx.fillRect(-len / 2, -3.5, len, 7);
    ctx.strokeRect(-len / 2, -3.5, len, 7);
    ctx.beginPath();
    ctx.moveTo(-4, 3);
    ctx.lineTo(4, 3);
    ctx.lineTo(0, 8);
    ctx.closePath();
    ctx.fill();
    if (active) {
      ctx.beginPath();
      ctx.arc(0, 0, len / 2 + 4.6, 0, 2 * Math.PI);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#ae4528";
      ctx.stroke();
    }
    ctx.restore();
  }
  const [x, z] = xy(px, pz);
  ctx.save();
  ctx.translate(x, z);
  ctx.rotate(yaw);
  ctx.fillStyle = "#11615e26";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 31, -2.16, -.98);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#11615e";
  ctx.strokeStyle = "#f9f6ed";
  ctx.lineWidth = 1.65;
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(7, 7);
  ctx.lineTo(0, 4);
  ctx.lineTo(-7, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#fffdf3e8";
  ctx.fillRect(w - 39, 6, 32, 45);
  ctx.font = 'bold 12px "Microsoft YaHei",sans-serif';
  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.fillText("北", w - 23, 21);
  ctx.beginPath();
  ctx.moveTo(w - 23, 25);
  ctx.lineTo(w - 17, 44);
  ctx.lineTo(w - 23, 40);
  ctx.lineTo(w - 29, 44);
  ctx.closePath();
  ctx.fill();
  const m = k > 16 ? 2 : k < 5 ? 10 : 5, L = m * k;
  ctx.fillStyle = "#fffdf3ed";
  ctx.fillRect(6, h - 32, L + 54, 26);
  ctx.lineWidth = 1.35;
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.moveTo(13, h - 22);
  ctx.lineTo(13, h - 16);
  ctx.lineTo(13 + L, h - 16);
  ctx.lineTo(13 + L, h - 22);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = '11px "Microsoft YaHei",sans-serif';
  ctx.textAlign = "left";
  ctx.fillText(m + " 米", 20 + L, h - 14);
}

function openFinder34(demo = !1) {
  if (!window.ready || inPhoto || !doors34.all.size) return;
  $("jump").open && $("jump").close();
  const s = finder34;
  openPane("finder34");
  showDoor34();
  !function() {
    const all = [ ...doors34.all.values() ].map(({q: q}) => {
      const [x, z] = front34(q), dx = x - px, dz = z - pz;
      const [u, v] = local34(q, px, pz);
      const along = dx * Math.sin(yaw) - dz * Math.cos(yaw), across = dx * Math.cos(yaw) + dz * Math.sin(yaw);
      const d = Math.hypot(dx, dz);
      let rank = 1 / 0;
      const du = Math.sin(yaw + q.a), dv = -Math.cos(yaw + q.a);
      if (q.d > 0) {
        let enter = 0, exit = 20;
        for (const [t, g, h] of [ [ u, du, q.w / 2 ], [ v, dv, q.d / 2 ] ]) {
          if (Math.abs(g) < 1e-6) {
            Math.abs(t) > h && (exit = -1);
            continue;
          }
          const lo = (-h - t) / g, hi = (h - t) / g;
          enter = Math.max(enter, Math.min(lo, hi));
          exit = Math.min(exit, Math.max(lo, hi));
        }
        enter <= exit && (rank = enter);
      } else along >= 0 && Math.abs(across) < q.W / 2 + .46 && d < 14 && (rank = along);
      q === doors34.near && (rank = -1);
      return {
        q: q,
        x: x,
        z: z,
        d: d,
        rank: rank,
        dir: compass34(dx, dz)
      };
    });
    all.sort((a, b) => a.d - b.d);
    const near = all.filter(r => r.d < 32);
    near.length || near.push(all[0]);
    const aim = near.reduce((a, b) => a.rank <= b.rank ? a : b);
    const s = finder34;
    s.all = all;
    s.items = near;
    s.sel = aim;
    s.home = aim;
  }();
  const menu = $("pick34");
  menu.replaceChildren();
  const names = new Map;
  for (const it of s.items) {
    const desc = nameDoor34(it.q) + " · " + (it.d < .5 ? "身旁" : it.dir + " " + Math.round(it.d) + " 米");
    const seen = (names.get(desc) || 0) + 1;
    names.set(desc, seen);
    const text = desc + (seen > 1 ? " (" + seen + ")" : "") + (s.home === it && it.rank < 1 / 0 ? "　眼前" : "");
    menu.add(new Option(text, it.q.id));
  }
  selectDoor34(demo && s.items.find(k => k.q === homes34.example?.room) || s.sel);
}

function startFind34(walk) {
  const s = finder34;
  if (!s.end || walk && !s.route) return;
  const q = s.sel.q;
  $("finder34").close();
  stopAuto();
  resetKeys();
  document.body.classList.remove("clean");
  wind33.zoom = 1;
  $("scale33") && ($("scale33").textContent = "1×");
  zoomed14 = !1;
  tilt = Math.min(.38, Math.max(-.39, tilt));
  bob = 0;
  if (walk) {
    route = s.route.slice();
    route.door = q;
    route.head = s.end[2];
    way = 1;
    hold = 0;
    stuck = 0;
    walkingAuto = !0;
    $("start").textContent = "停下自由走";
    $("hint").style.opacity = 0;
    tell("去" + nameDoor34(q) + " · 可随时停下");
  } else {
    const a = [ nameDoor34(q) + " · 门前", ...s.end ];
    void 0 === s.stop ? s.stop = stops.push(a) - 1 : stops[s.stop] = a;
    jumpTo(s.stop);
  }
  dirty = !0;
  spot();
}

function bld(x, z, w, d, a, h, kind, rim = !0) {
  return function(x, z, w, d, a, h, kind, rim) {
    if (cross14 && !adding22) {
      const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), W = c * w + s * d, D = s * w + c * d;
      if (newRoad24(x, z, W, D) || lot22(x, z, W, D) || !inside22(x, z) || closest22(x, z).d < 5.95 + Math.hypot(w, d) / 2) return;
    }
    let co = Math.cos(a), si = Math.sin(a), rnd = rand(), body = [ "loess", "masonry", "ochre", "lime", "old" ][kind % 5];
    const pos = (u, v, y) => [ x + co * u + si * v, y, z - si * u + co * v ];
    const q = (k, u, v, y, W, H, D, tint = 1) => cube(k, ...pos(u, v, y), W, H, D, a, 0, tint);
    const masonry = (k, u, v, y, W, H, D, t = 4.4) => panelBox(k, ...pos(u, v, y), W, H, D, a, t);
    cross14 ? oriented14.push([ x, z, co, si, w / 2 + .28, d / 2 + .38 ]) : solid(x, z, Math.abs(co) * w + Math.abs(si) * d, Math.abs(si) * w + Math.abs(co) * d);
    let e = d / 2, r = .93 + .47 * rand(), R = h + r;
    const residential = cross14 && !adding22 && !stallRow28(x, z, w, a);
    if (!residential) {
      masonry(body, 0, 0, .5 * h, w, h, d);
      masonry("old", 0, 0, .434, w + .057, .88, d + .065);
      masonry("stone", 0, 0, .155, w + .12, .305, d + .125, 2.2);
      q("step", 0, 0, .9, w + .097, .075, d + .123);
    }
    for (let t of [ -1, 1 ]) {
      q("head", t * (.5 * w - .062), 0, h + .074, .188, .199, d + .7);
      for (let j = 0; j < 7; j++) {
        let b = (j + .5) / 7;
        q(body, t * (.5 * w - .115), 0, h + b * r, .237, r / 7 + .02, d * (1 - b) + .18);
      }
      for (let f of [ -1, 1 ]) beam("slate", pos(t * (.5 * w - .06), f * (e + .43), h + .12), pos(t * (.5 * w - .06), 0, R + .26), .21, !0);
    }
    q("head", 0, 0, R + .22, w + .07, .177, .227);
    q("slate", 0, 0, R + .353, w + .11, .092, .31);
    for (let t of [ -1, 1 ]) {
      let k = new T.BoxGeometry(w + .02, .16, Math.hypot(r, e + .57));
      k.rotateX(t * Math.atan2(r, e + .57));
      k.rotateY(a);
      k.translate(...pos(0, t * (e + .57) * .5, h + .5 * r));
      batchGeom(k, "slate");
      q("beam", 0, t * e, h - .119, w + .03, .229, .16);
      q("shade", 0, t * (e + .543), h - .099, w + .04, .16, .14);
      let n = Math.floor(w / (rim ? .168 : .385));
      for (let i = 0; i < n; i++) {
        let u = w * ((i + .5) / n - .5);
        beam("head", pos(u, 0, R + .092), pos(u, t * (e + .605), h + .079), .107, !rim, .77 + .41 * rand());
        if (rim) {
          bead("head", ...pos(u, t * (e + .625), h + .068), .129, .133, .069);
          i % 2 == 0 && q("pine", u, t * (e + .224), h - .158, .118, .137, .691);
        }
      }
    }
    if (cross14 && !adding22 && stallRow28(x, z, w, a)) {
      !function(q, w, d, h, x) {
        const e = d / 2, bays = Math.max(2, Math.round(w / 4.62)), step = (w - .67) / bays;
        const H = Math.min(h - .42, 2.71);
        for (let j = 0; j < bays; j++) {
          let u = step * (j + .5 - bays / 2), width = step - .297;
          q("beam", u, e + .071, H / 2, width + .183, H, .102, .811);
          q("dark", u, e + .133, .48 * H, width - .044, .894 * H, .071, .467);
          for (let side of [ -1, 1 ]) {
            let t = u + side * (.5 * step - .078);
            q("beam", t, e + .128, .493 * h, .147, .981 * h, .242, .927);
            q("step", t, e + .146, .183, .197, .356, .273);
          }
          q("beam", u, e + .19, H - .105, width + .202, .186, .192);
          q("step", u, e + .166, .114, width + .181, .199, .293);
          q("boards", u, e + .214, H - .386, width - .008, .386, .081, .74);
          for (let k = 0; k < 13; k++) q("boards", u + (k - 6) * (width - .2) / 13, e + .271, H - .386, .056, .395, .062, .82);
          q("beam", u, e + .27, H - .615, width + .075, .111, .079);
          for (let k = 0; k < 12; k++) {
            if (k >= 2 && k <= 9) continue;
            let a = u + width * ((k + .5) / 12 - .5);
            q("boards", a, e + .194, (H - .471) / 2, width / 12 - .014, H - .86, .068, .64 + .229 * Math.abs(Math.sin(72 * x + 5.23 * k + j)));
            for (let y of [ .426, H - .828 ]) q("iron", a, e + .232, y, .026, .018, .015, .617);
          }
          {
            const m = .653 * width;
            q("beam", u, e + .208, .517, m, .702, .122);
            q("boards", u, e + .238, .883, m + .126, .089, .238);
            for (let k = -3; k <= 3; k++) {
              let dx = u + m * k / 8;
              q("boards", dx, e + .275, .514, .05, .66, .042);
              (k + j) % 2 == 0 && q(j % 2 ? "pot" : "boards", dx, e + .226, .998, .109 * m, .155, .128, .81);
            }
            q("beam", u, e + .215, 1.436, m, .063, .129);
            for (let k = -2; k <= 2; k++) q("pot", u + m * k / 7, e + .195, 1.567, .071 * m, .21, .093, .718);
          }
          if (j % 2 == 0) {
            q("beam", u, e + .283, H + .058, 1.467, .392, .133);
            q("boards", u, e + .353, H + .059, 1.368, .32, .024, .53);
            q("boards", u + .387 * width, e + .256, H - .11, .623, .067, .172);
            q(j % 3 ? "cloth" : "burlap", u + .387 * width, e + .312, H - .592, .378, .901, .041, .91);
          }
        }
      }(q, w, d, h, x);
      if (rim || rnd >= .62) for (let j = 0; j < 11; j++) rand();
      return;
    }
    if (residential) {
      const bare = !rim && rnd < .62, roll = Math.floor(33751 * rnd);
      bare && homes34.empty++;
      const width = bare ? 1.48 : 1.41 + .37 * rand();
      if (!bare) for (let i = 0; i < 10; i++) rand();
      recordHome34(x, z, w, d, h, a, body, kind % 2 ? "post23" : "raw23", "street", (rnd - .5) * w * .46, width, roll, oriented14[oriented14.length - 1]);
      return;
    }
    if (!rim && rnd < .62) return;
    let u = (rnd - .5) * w * .46;
    let W = 1.33 + .51 * rand(), Y = Math.min(2.59, h - .38);
    rim && function(pos, e, W, u, Y) {
      for (let side of [ -1, 1 ]) {
        let axis = pos(u + .139 * side, e + .328, .506 * Y - .063);
        let shape = new T.TorusGeometry(.071, .0125, 7, 18);
        let front = pos(u + .139 * side, e + .27, .506 * Y - .063);
        shape.rotateY(Math.atan2(axis[0] - front[0], axis[2] - front[2]));
        shape.translate(...axis);
        batchGeom(shape, "iron");
        for (let j = 0; j < 3; j++) {
          let v = pos(u + side * (W / 2 - .043), e + .27, (.375 + .278 * j) * Y);
          beam("iron", v, [ v[0], v[1] + .124, v[2] ], .04);
        }
      }
    }(pos, e, W, u, Y);
    q("dark", u, e + .06, Y / 2, W + .42, Y, .18);
    for (let j = 0; j < 10; j++) q("boards", u + (j - 4.5) * W / 10, e + .181, Y / 2, .097 * W, Y - .07, .105, .65 + .51 * rand());
    for (let sign of [ -1, 1 ]) {
      q("beam", u + sign * (.5 * W + .168), e + .225, .51 * Y, .224, Y + .22, .318);
      q("stone", u + sign * (.5 * W + .168), e + .222, .33, .326, .535, .392);
      q("iron", u + .139 * sign, e + .243, .506 * Y, .126, .19, .022);
      bead("bronze", ...pos(u + .139 * sign, e + .285, .507 * Y), .071, .075, .072);
      for (let y of [ .39, Y - .28 ]) {
        q("shade", u + sign * W / 4, e + .248, y, .49 * W, .073, .053);
        for (let i = 0; i < 3; i++) bead("bronze", ...pos(u + sign * (i + .59) * W / 6, e + .28, y), .037);
      }
    }
    for (let n = 0; n < 3; n++) q(0 === n ? "stone" : 1 === n ? "beam" : "pine", u, e + .223, Y + .094 + .124 * n, W + .77 - .062 * n, .121, .43);
    q("step", u, e + .36, .143, W + .71, .287, .72);
    q("stone", u, e + .78, .068, W + .97, .13, .374);
    for (let s of [ -1, 1 ]) {
      let gap = .5 * w - u * s - W / 2 - .55;
      if (gap < 1.71 || !rim || 0 === kind) continue;
      let v = u + s * (.5 * W + .5 * gap + .19), span = Math.min(gap - .37, 2.46);
      q("beam", v, e + .08, 1.876, span, 1.408, .12);
      q("dark", v, e + .157, 1.876, span - .155, 1.258, .073);
      for (let i = 0; i < 13; i++) q(i % 4 == 0 ? "boards" : "pine", v + span * (i / 12 - .5) * .92, e + .197, 1.876, i % 4 ? .032 : .079, 1.298, .075);
      for (let k = 0; k <= 6; k++) q("boards", v, e + .196, 1.245 + .21 * k, span - .145, .041, .065);
      q("stone", v, e + .127, 1.136, span + .226, .126, .281);
    }
  }(x, z, w, d, a, h, kind, rim);
}

function court(s, z, Z, x, dd, h, t) {
  let len = Z - z;
  if (len < 3.8) return;
  let mid = .5 * (Z + z);
  if (t % 4 == 0) {
    panelBox(t % 8 ? "ochre" : "masonry", s * (x + .27), .5 * h, mid, .54, h, len);
    panelBox("old", s * (x + .27), .527, mid, .615, 1.06, len);
    cube("head", s * (x + .27), h + .089, mid, .835, .179, len + .037);
    cube("stone", s * (x + .27), h - .181, mid, .681, .083, len);
    solid(s * (x + .27), mid, .54, len);
    bld(s * (x + .5 * dd + 1.89), mid, len - .3, dd, -s * Math.PI / 2, h + .25, 3, !1);
  } else bld(s * (x + .5 * dd), mid, len, dd, -s * Math.PI / 2, h, t % 5, !0);
  let num = Math.round(len / .82);
  for (let i = 0; i < num; i++) panelBox("stone", s * (x - .55), .069, mid + len * ((i + .5) / num - .5), 1.153, .16 + .062 * rand(), len / num - .022, 0, 1.44, .76 + .25 * rand());
}

const fair25 = !0;

let growing20 = null;

const forest20 = [];

function collect20(x, z, kind) {
  growing20 = {
    x: x,
    z: z,
    kind: kind,
    items: [],
    base: null
  };
  forest20.push(growing20);
}

function release20() {
  growing20 = null;
}

function trunk20(x, z, w, d) {
  solid(x, z, w, d);
  forest20.at(-1).base = solids.at(-1);
}

function tree(x, z, h, kind = "street") {
  collect20(x, z, kind);
  !function(x, z, h) {
    let a = 6.28 * rand();
    const branch = (x, z, y, r) => [ x + Math.cos(a) * r, y, z + Math.sin(a) * r ];
    const top = branch(x, z, .61 * h, .041 * h);
    beam("shade", [ x, -.1, z ], top, .354);
    for (let k = 0; k < 6; k++) {
      a += 2.39;
      let d = h * (.16 + .125 * rand()), p = branch(x, z, h * (.61 + .31 * rand()), d);
      const f = (.37 + .21 * rand()) / .61;
      beam("shade", [ x + (top[0] - x) * f, top[1] * f - .1 * (1 - f), z + (top[2] - z) * f ], p, .129);
      for (let t = 0; t < 5; t++) {
        let v = [ p[0] + 2 * (rand() - .5), p[1] + 1.6 * (rand() - .5), p[2] + 2 * (rand() - .5) ];
        beam("shade", p, v, .051);
        for (let j = 0; j < 23; j++) {
          dummy.position.set(v[0] + 1.75 * (rand() - .5), v[1] + 1.21 * (rand() - .5), v[2] + 1.75 * (rand() - .5));
          dummy.rotation.set(2 * rand() + 1, 6 * rand(), .54 * rand());
          submit("leaf", "leaves", .6 + .876 * rand(), .6 + .75 * rand(), 1, .58 + .74 * rand());
        }
      }
    }
  }(x, z, h);
  release20();
}

let updateGround20 = null;

function sunAt(x, z) {
  let a = phases[timeIndex];
  sun.target.position.set(x, 4, z);
  sun.position.set(x + a[1], 4 + a[2], z + a[3]);
  sun.target.updateMatrixWorld();
  renderer.shadowMap.needsUpdate = !0;
}

let local23 = !1;

const lumber23 = new Set("beam pine dark bar lap lac boards rust walnut willow cedar blackwood brownpaint faded15 teal15 shellac23 darkred23 raw23 post23 ash23 paint23 pear23".split(" "));

const brickwork23 = new Set("old plinth masonry limeBrick23".split(" "));

const masonry23 = new Set("paperwall plaster4 lime ochre loess step stone head slate floor4 pavement4".split(" "));

const solidSurface23 = m => lumber23.has(m) || brickwork23.has(m) || masonry23.has(m);

function surfaceBox23(m, a, b, c, M, tint) {
  const detailed = Math.abs(M.elements[12]) <= 5.1 && b > .45 && (brickwork23.has(m) || "ochre" === m || "loess" === m || "lime" === m || lumber23.has(m) && b > 1.38);
  const g = detailed ? new T.BoxGeometry(1, 1, 1, Math.max(1, Math.ceil(a / .305)), Math.max(2, Math.ceil(b / .278)), Math.max(1, Math.ceil(c / .31))) : geo.box.clone();
  const {position: pos, uv: u, normal: n} = g.attributes;
  const size = [ a, b, c ], v = new T.Vector3, w = new T.Vector3;
  const x = M.elements[12], y = M.elements[13], z = M.elements[14];
  let offset = 111.409 * Math.sin(164.8 * x + 18.09 * y + 4.79 * z) % 1;
  const isWood = lumber23.has(m), brick = brickwork23.has(m), paving = "pavement4" === m || "floor4" === m;
  for (let j = 0; j < u.count; j++) {
    const axes = Math.abs(n.getX(j)) > .7 ? [ 2, 1 ] : Math.abs(n.getY(j)) > .7 ? [ 0, 2 ] : [ 0, 1 ];
    let [fu, fv] = axes;
    v.fromBufferAttribute(pos, j);
    w.copy(v).applyMatrix4(M);
    if (isWood) {
      size[fu] > size[fv] && ([fu, fv] = [ fv, fu ]);
      const scale = "cedar" === m || "willow" === m || "walnut" === m ? .89 : 1.12;
      u.setXY(j, offset + v.getComponent(fu) * size[fu] / scale, .5 + v.getComponent(fv) * size[fv] / (2.66 * scale) + .82 * offset);
    } else if (brick) {
      const axis = M.elements;
      const axisAt = k => {
        let best = 0;
        for (let t = 1; t < 3; t++) Math.abs(axis[4 * k + t]) > Math.abs(axis[4 * k + best]) && (best = t);
        return best;
      };
      u.setXY(j, w.getComponent(axisAt(fu)) / 2.24, (w.getComponent(axisAt(fv)) + .005) / 1.44);
    } else {
      let f = paving ? 1.36 : "stone" === m || "step" === m ? 1.07 : "slate" === m || "head" === m ? .97 : 2.61;
      u.setXY(j, v.getComponent(fu) * size[fu] / f + offset, v.getComponent(fv) * size[fv] / f + .67 * offset);
    }
  }
  g.applyMatrix4(M);
  1 !== tint && g.setAttribute("color", new T.Float32BufferAttribute(Array(3 * pos.count).fill(tint), 3));
  if (detailed) {
    const index = g.index.array, map = new Uint16Array(index.length / 6 * 4), tris = [];
    for (let k = 0, i = 0; k < index.length; k += 6, i += 4) {
      map[i] = index[k];
      map[i + 1] = index[k + 2];
      map[i + 2] = index[k + 1];
      map[i + 3] = index[k + 4];
      tris.push(i, i + 2, i + 1, i + 2, i + 3, i + 1);
    }
    for (let [key, attr] of Object.entries(g.attributes)) {
      const out = new Float32Array(attr.itemSize * map.length);
      for (let i = 0; i < map.length; i++) for (let j = 0; j < attr.itemSize; j++) out[i * attr.itemSize + j] = attr.array[map[i] * attr.itemSize + j];
      g.setAttribute(key, new T.BufferAttribute(out, attr.itemSize));
    }
    g.setIndex(tris);
  }
  batchGeom(g, m);
}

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
        const z = 9.74 + 21.51 * rnd(), x = (z < 17.74 ? 2.83 : Math.abs(z - 25.5) < 1.49 ? 3.035 : 3.692) - rnd() ** 2 * .32;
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
        put("tile23", "pan23", u, y, d + off, w / .18, gate ? .9 : 1, len / .3, tint, pitch);
        i === courses - 1 && put("eave23", "rim23", u, y, d + off, w / .18, gate ? .9 : 1, len / .3, tint, pitch);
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
  for (let i = 0; i < count; i++) stage.put("ridge23", "rim23", step * (i + .5 - count / 2), R + .16, 0, step / .349, gate ? .76 : 1, gate ? .75 : 1, .71 + .29 * chance23());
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
  const a = -s * Math.PI / 2;
  const porch34 = featureDoor34(s > 0 ? 10 : 11, 4.213 * s, 25.5, a, .73, -.051, "gate", s > 0 ? "东院门" : "西院门");
  const front = frame23(4.213 * s, 0, 25.5, a), {pt: pt, box: box, put: put, beam: beam} = front;
  const rich = s < 0, wo = rich ? "darkred23" : "post23", stone = rich ? "dressed23" : "stone23";
  const bump = () => .847 + .246 * chance23();
  for (let k of [ -1, 1 ]) {
    const u = 1.036 * k;
    put("sock23", stone, u, .058, 0, .988, 1, 1, bump());
    put("skirt23", "dressed23", u, .491, 0, 1, 1, 1, 1.018);
    box("masonry", u, 1.824, 0, .514, 1.986, .91);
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
      box(rich ? "paint23" : "raw23", .73 * k, 1.368, -.051 - .121 * (j + .5), .104, ch, .1196, bump());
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
  roof23(4.213 * s, 25.5, ridge, roofH, rich ? 1.04 : 1.17, .954, rich ? 3.524 : 3.21, a, rich ? "fancy" : "entry");
  for (let [aa, bb] of [ [ 17.83, 24.467 ], [ 26.533, 31.28 ] ]) {
    let h = rich ? 2.686 : 3.164, z = .5 * (aa + bb), L = bb - aa;
    const M = frame23(4.2 * s, 0, z, a);
    solid(4.2 * s, z, .535, L);
    M.box(rich ? "masonry" : "ochre", 0, h / 2, 0, L, h, .478);
    M.box("old", 0, .439, 0, L, .874, .542);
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

function interiors23() {
  !function() {
    for (let [key, [name, n, data]] of Object.entries(objData23)) {
      const bytes = data;
      const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), g = new T.BufferGeometry;
      const p = [], a = [], u = [], c = [];
      for (let k = 0; k < 14 * n; k += 14) {
        p.push(v.getInt16(k, !0) / 1e4, v.getInt16(k + 2, !0) / 1e4, v.getInt16(k + 4, !0) / 1e4);
        a.push(v.getInt8(k + 6) / 127, v.getInt8(k + 7) / 127, v.getInt8(k + 8) / 127);
        let b = v.getUint8(k + 9) / 169;
        c.push(b, b, b);
        u.push(v.getInt16(k + 10, !0) / 4096, v.getInt16(k + 12, !0) / 4096);
      }
      for (let [k, x, d] of [ [ "position", p, 3 ], [ "normal", a, 3 ], [ "color", c, 3 ], [ "uv", u, 2 ] ]) g.setAttribute(k, new T.Float32BufferAttribute(x, d));
      g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer, bytes.byteOffset + 14 * n, (bytes.length - 14 * n) / 2), 1));
      g.name = name;
      g.userData.part23 = !0;
      geo[key] = g;
    }
    window.fortData.geometry = {};
    for (const key in objData23) delete objData23[key];
    palette23("pan23", "granite", 7303273, .79, .39);
    palette23("rim23", "patina", 9802373, .77, .35);
    palette23("plaster23", "earthwall", 10064260, .91, .51);
    palette23("post23", "rough23", 6308399, .76, .67);
    palette23("raw23", "rough23", 8938312, .87, .67);
    palette23("ash23", "timber", 10979688, .72, .59);
    palette23("darkred23", "rough23", 8012338, .72, .63);
    palette23("paint23", "oiled23", 8796712, .59, .31);
    palette23("pear23", "oiled23", 7687990, .61, .47);
    palette23("shellac23", "oiled23", 4665125, .54, .45);
    palette23("stone23", "granite", 11838607, .89, .52);
    palette23("dressed23", "granite", 9012090, .84, .69);
    palette23("carved23", "granite", 11183511, .86, .57);
    palette23("iron23", "patina", 5261116, .51, .38, .38);
    palette23("black23", "patina", 3353380, .57, .47, .34);
    palette23("copper23", "granite", 11107656, .46, .4, .54);
    palette23("soot23", "patina", 3419945, .95, .25);
    palette23("ox24", "oiled23", 8470058, .68, .44);
    palette23("lac24", "oiled23", 6107684, .64, .48);
    palette23("verd24", "patina", 4219217, .65, .43, .07);
    palette23("brass24", "patina", 11962964, .47, .37, .46);
    palette23("dull24", "rough23", 7821372, .88, .69);
    palette23("jade24", "granite", 6057828, .85, .63);
    palette23("ochre24", "patina", 9655858, .59, .42);
    palette23("gilt24", "patina", 13673047, .58, .33, .42);
    palette23("slip24", "earthwall", 10918528, .89, .65);
    palette23("gray24", "granite", 7827561, .79, .63);
    palette23("plum24", "oiled23", 5517355, .71, .51);
    palette23("cream24", "reedmat", 14536104, .89, .56);
    palette23("twine24", "reedmat", 11571810, .93, .72);
    palette23("ink24", "patina", 3157032, .73, .48);
    palette23("chest24", "timber", 6569256, .76, .53);
    palette23("indigo24", "reedmat", 4150368, .97, .61);
    palette23("red24", "reedmat", 7944500, .97, .46);
    palette23("tarnish24", "patina", 8088401, .58, .49, .32);
    palette23("ivory24", "granite", 15391424, .55, .09, .055);
    palette23("cast24", "patina", 9991756, .57, .24, .39);
    palette23("pigclay25", "granite", 13933160, .78, .017, .043);
    palette23("pigbone25", "granite", 13943715, .755, .017, .029);
    palette23("piglac25", "granite", 3155746, .6, .017, .03);
    palette23("pigblack25", "granite", 1512726, .68, .017, .04);
    palette23("pigrose25", "granite", 11356216, .7, .017, .04);
    palette23("pigcinn25", "granite", 9845547, .771, .017, .038);
    palette23("pigiron25", "granite", 3425097, .64, .017, .19);
    palette23("pigjade25", "granite", 3499610, .727, .017, .08);
    palette23("pigazure25", "granite", 3559786, .79, .017, .11);
    palette23("piggold25", "granite", 11899221, .63, .017, .27);
    palette23("pigochre25", "granite", 8931114, .679, .017, .1);
    palette23("pigred25", "granite", 6826791, .754, .017, .07);
    palette23("pigpeach25", "granite", 14922118, .782, .017, .024);
    palette23("pigbronze25", "patina", 10715740, .621, .103, .294);
    palette23("pigpewter25", "granite", 10922656, .484, .017, .4);
    palette23("pigoldclay25", "granite", 8610121, .9, .017, .016);
    palette23("ashlar23", "granite", 7696226, .87, .76);
  }();
  palette23("plasterStove23", "lime23", 15324599, .94, .49);
  palette23("greenPrint23", "flower23", 16511966, .91);
  palette23("gingham23", "gingham23", 16773081, .92);
  palette23("leg23", "linen23", 3359826, .91);
  palette23("string23", "linen23", 8414275, .99);
  palette23("kraft23", "lime23", 12622443, .92);
  palette23("grainHemp23", "linen23", 11966313, .978, 1.12);
  palette23("coal23", "granite", 2367258, .97);
  palette23("grate23", "earthwall", 5522232, .91);
  palette23("clay23", "earthwall", 9925463, .89);
  palette23("kilnPot23", "granite", 9132341, .47, .31);
  palette23("kilnRed23", "earthwall", 9785397, .59, .28);
  palette23("glazed23", "granite", 5454117, .36, .28);
  palette23("kilnBlack23", "granite", 4733230, .37, .23);
  palette23("wok23", "patina", 3419946, .62, .31, .4);
  palette23("brass23", "granite", 13345116, .43, .32, .36);
  material.ember23 = new T.MeshStandardMaterial({
    color: 8992792,
    map: tx.granite,
    emissive: 11811343,
    emissiveIntensity: .63,
    roughness: 1
  });
}

function patch23(m, N, H, point, bias = 1) {
  const g = new T.PlaneGeometry(1, 1, N, H), v = g.attributes.position, u = g.attributes.uv, co = [];
  for (let j = 0; j <= H; j++) for (let i = 0; i <= N; i++) {
    const k = i + (N + 1) * j, f = i / N, t = j / H, [x, y, z, S, T, c = 1] = point(f, t, i, j);
    v.setXYZ(k, x, y, z);
    u.setXY(k, S, T);
    co.push(bias * c, bias * c, bias * c);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(co, 3));
  g.computeVertexNormals();
  batchGeom(g, m);
}

function hangingTextile23(m, x, y, z, w, h, index, fold = 1, rings = !0, side = -1) {
  const amount = .023 * fold;
  function edge(u, v) {
    const U = (u - .5) * w, V = v * h, a = index + u * Math.PI * (8 + index % 3 * 2);
    const buckle = Math.sin(a + .36 * v) + .26 * Math.sin(2 * a + .91 * v) + .21 * Math.cos(12 * a / 5);
    const q = .014 * Math.cos(.7 * index + 5 * v), tag = Math.sin(12 * u + 5.1 * index);
    let X = x + U * (.918 + .089 * v) + q * v;
    let Y = y - V + .013 * tag * v * v + .008 * Math.sin(23 * u + 1.1) * (1 - v) + .016 * (.5 - u) * v;
    let Z = z + side * (amount * (buckle * (.58 + .48 * v) + .2 * tag) + .046 + .009 * Math.sin(11 * v + index));
    v < .051 && (Z = z + side * (.018 + .025 * v / .051) + .004 * buckle);
    return [ X, Y, Z, U / .895 + .328 * index, 1 - V / .895, .956 - .08 * Math.cos(a) + .05 * Math.cos(7 * v + u) ];
  }
  patch23(m, 42, 21, edge);
  for (let t of [ 0, 1 ]) patch23("cotton", 1, 19, (u, v) => {
    let p = edge(t > 0 ? 1 - .009 * u : .009 * u, v);
    p[2] += .004 * side;
    return p;
  }, .83);
  patch23(m, 37, 1, (u, v) => {
    let a = edge(u, 1);
    a[2] += .002 * side;
    a[1] += .018 * v;
    a[4] += .016 * v;
    a[5] *= .765;
    return a;
  });
  if (rings) for (let j = 0; j < 5; j++) place23("doorRing", "string23", x + (j - 2) * w * .207, y + .004, z, Math.PI / 2, .617, .573, .694);
}

function courtyard23(s) {
  const east = s > 0, tone = east ? "post23" : "darkred23";
  const {box: box, beam: beam, put: put} = frame23(0, 0, 0);
  for (let u of [ 5.341, 10, 14.5, 19.154 ]) {
    let x = s * u;
    put("spar23", tone, x, 3.175, 23.268, 1.022, 1.14, 1.281, .941);
    for (let k of [ -1, 1 ]) {
      let q = u + s * k * .62;
      if (!(q < 5 || q > 19.355)) {
        put("ogee23", tone, x + .073 * k, 3.045, 23.203, 1.19, .966, 1.05, .928, 0, k < 0 ? Math.PI : 0);
        !east && u > 5.5 && u < 19 && put("hang23", "post23", x + .309 * k, 2.983, 23.215, .72, .677, .689, .967);
      }
    }
  }
  for (let k of [ -1, 1 ]) {
    let x = 12.25 * s + .716 * k;
    solid(x - .096 * k, 22.333, .132, .199);
    solid(x, 22.526, .139, .804);
    put("pull23", "iron23", x - .059 * k, 1.194, 22.323, .897, .797, .828, .912, 0, -k * Math.PI / 2);
    box(tone, x, .922, 22.534, .12, .699, .691, .728);
    box("post23", x, 1.947, 22.521, .134, .049, .77, .819);
    box("post23", x, 1.663, 22.521, .132, .028, .77, .956);
  }
  for (let k of [ -1, 1 ]) frame23(12.25 * s, 0, 23.261, 0).put("lintel23", tone, .491 * k, 2.622, -.127, .71, .61, .53, 1.28);
  for (let j = 0; j < 5; j++) put("block23", "stone23", s * (11.344 + .458 * j), .089, 23.536, .759, .569, 2.38, .892 + .287 * chance23());
}

function ceramic23(m, x, y, z, w, h, lid) {
  let large = w > .45, tone = chance23(), k = large || tone < .421 ? "urn23" : "pot23";
  let finish = "blackpot" === m ? chance23() < .39 ? "kilnBlack23" : "glazed23" : "clay4" === m ? chance23() < .5 ? "kilnPot23" : "kilnRed23" : m;
  let rot = 2.12 * chance23();
  place23(k, finish, x, y, z, rot, w, h, w, .842 + .35 * chance23());
  if (lid) {
    let f = w * ("urn23" === k ? 1 : .817);
    place23("jarLid23", large ? "post23" : "pear23", x, y + .966 * h, z, rot, f, .622 * w, f, .7 + .39 * chance23());
  }
}

function sack23(x, y, z, w, h, d, r) {
  for (let [k, m] of [ [ "bag23", "grainHemp23" ], [ "cord23", "string23" ] ]) place23(k, m, x, y, z, r, w, h, d, .814 + .354 * chance23());
}

const lightPack23 = {
  size: [ 4096, 3980 ],
  N: 52,
  rects: window.fortData.tables[14],
  batches: {
    0: [ 0, 48, "floor4" ],
    1: [ 48, 204, "stone" ],
    2: [ 252, 198, "paperwall" ],
    3: [ 450, 4718, "masonry" ],
    4: [ 5168, 5934, "walnut" ],
    5: [ 11102, 54, "plaster4" ],
    6: [ 11156, 3432, "cedar" ],
    7: [ 14588, 2328, "blackwood" ],
    8: [ 16916, 30, "loess" ],
    9: [ 16946, 2244, "head" ],
    10: [ 19190, 36, "pavement4" ],
    11: [ 19226, 2138, "old" ],
    15: [ 21364, 1392, "post23" ],
    17: [ 22756, 6, "reed" ],
    19: [ 22762, 396, "willow" ],
    20: [ 23158, 1128, "brownpaint" ],
    21: [ 24286, 180, "darkred23" ],
    23: [ 24466, 456, "step" ],
    24: [ 24922, 1678, "faded15" ],
    25: [ 26600, 1044, "teal15" ],
    26: [ 27644, 1406, "boards" ],
    27: [ 29050, 24, "dark" ],
    28: [ 29074, 1, "plaque15-1" ],
    32: [ 29075, 24, "slate" ],
    33: [ 29099, 24, "lime" ],
    34: [ 29123, 1172, "ochre" ],
    35: [ 30295, 6, "beam" ],
    36: [ 30301, 8456, "raw23" ],
    37: [ 38757, 1, "plaque151" ],
    43: [ 38758, 96, "ash23" ],
    44: [ 38854, 432, "paint23" ],
    45: [ 39286, 36, "shellac23" ],
    46: [ 39322, 36, "pear23" ]
  },
  props: [ [ 12, "indigo", 9038, "point", window.fortData.tables[15] ], [ 13, "cotton", 2062, "point", window.fortData.tables[16] ], [ 14, "leg23", 2240, "point", window.fortData.tables[17] ], [ 16, "gingham23", 2476, "point", window.fortData.tables[18] ], [ 18, "plasterStove23", 7280, "point", window.fortData.tables[19] ], [ 22, "claret", 5276, "point", window.fortData.tables[20] ], [ 29, "cloth15布匹", 930, "point", window.fortData.tables[21] ], [ 30, "greenPrint23", 2210, "point", window.fortData.tables[22] ], [ 31, "stripe", 2346, "point", window.fortData.tables[23] ], [ 38, "cloth15雜貨", 930, "point", window.fortData.tables[24] ], [ 39, "goods15heap0", 728, "point", window.fortData.tables[25] ], [ 40, "goods15heap1", 728, "point", window.fortData.tables[26] ], [ 41, "goods15heap2", 728, "point", window.fortData.tables[27] ], [ 42, "goods15heap3", 728, "point", window.fortData.tables[28] ], [ 47, "paper", 8, "instance", "IyImIiIiIiI=" ], [ 48, "paper", 69, "instance", "KSsyIiIoJSK3uKO6bGxnZWduXnNXXVxcWnRVY2xzZHRxYm5uZHN2bmV1ZGltdHp4bmdrb29vdFhlb212bnxlb2FoZHJz" ], [ 49, "paper", 9, "instance", "IiIiIiIiIiIi" ], [ 50, "paper", 9, "instance", "IiIiIiIiIiIr" ], [ 51, "stone23", 24, "instance", "Ojc4Njc8OzlFQEs4T0tNPU5WVDhOS0w3" ], [ 52, "kilnPot23", 7, "instance", "sq2vREZBew==" ], [ 53, "kilnBlack23", 8, "instance", "UlKaRi5IQ3w=" ], [ 54, "post23", 13, "instance", "zNjUyLK6vpq31c/XxQ==" ], [ 55, "post23", 17, "instance", "T1Kmip10h6rVkJ+Pmlgpo4c=" ], [ 56, "raw23", 25, "instance", "bW5NeX8yeIRkipunrYN/tcuCempxk3SxsA==" ], [ 57, "stone23", 16, "instance", "ybHIroGMiKSop2EqKCkoMQ==" ], [ 58, "stone23", 13, "instance", "u5udkaWtmaSai42auA==" ], [ 59, "stone23", 12, "instance", "h4iIr6yZRTMqMS40" ], [ 60, "stone23", 13, "instance", "1MzIwtDQ0tXV1tXP1A==" ], [ 61, "stone23", 1, "instance", "7Q==" ], [ 62, "raw23", 2, "instance", "6tY=" ], [ 63, "iron23", 2, "instance", "vrY=" ], [ 64, "kilnBlack23", 1, "instance", "MQ==" ], [ 65, "gingham23", 12, "instance", "wjQmOSNwIpGOk544" ], [ 66, "raw23", 2, "instance", "3e8=" ], [ 67, "ash23", 45, "instance", "VmtTIlM/hn2PmZGqO0CkgS1pVTmDblRacZ1ZJ45anTGThjSVIipKbXOQhWYj" ], [ 68, "ash23", 1, "instance", "rQ==" ], [ 73, "post23", 6, "instance", "TdNNMTws" ], [ 74, "post23", 6, "instance", "3uxGLjs9" ], [ 75, "post23", 12, "instance", "laeBgD5FP0hJK0c1" ], [ 76, "post23", 12, "instance", "nrjBtDlIOE5KQU01" ], [ 77, "string23", 10, "instance", "iYeQkZKKioR+aA==" ], [ 78, "string23", 15, "instance", "5+zr6urp6erq7O3r7e3r" ], [ 79, "string23", 25, "instance", "r62lsKqzs6SspqOlqaimqaeiraOZl5+coQ==" ], [ 80, "indigo", 11, "instance", "d3RPSC5MTVU9QXQ=" ], [ 81, "cotton", 13, "instance", "lXIkJyIkJSIiIp7gvw==" ], [ 82, "stripe", 26, "instance", "kpVrKCJbTWOERSNUNn5yUSIsc66SyNysrZ8=" ], [ 83, "claret", 16, "instance", "jqcnIiIpKDkiIicvIn5AqA==" ], [ 84, "greenPrint23", 2, "instance", "zcg=" ], [ 85, "gingham23", 1, "instance", "uw==" ], [ 86, "claret", 1, "instance", "gQ==" ], [ 87, "china", 2, "instance", "sJg=" ], [ 88, "cobalt", 2, "instance", "tLo=" ], [ 89, "china", 17, "instance", "u66is7ONmrGRo761rcbFp6M=" ], [ 90, "cobalt", 30, "instance", "kpKccqiytaiuqK+wq3WOgYV3cl98Z4p/dGF7bqCD" ], [ 91, "cobalt", 26, "instance", "UV5TY1xiXG1TX1pcV15QYWd9U1xVY1Zgn7k=" ], [ 92, "brass", 4, "instance", "h42BiQ==" ], [ 93, "brass", 6, "instance", "k5o8OyIi" ], [ 94, "brass", 13, "instance", "IiIiIiIiIiIiIiIiIg==" ], [ 95, "brass", 29, "instance", "IiIiIiIiIiIiIiIiIkBKc2h7eG99emZtYX56cWs=" ], [ 96, "brass", 10, "instance", "oaKRjaafPj0kIg==" ], [ 97, "blackpot", 22, "instance", "dk1tV31VcGR6aMK6wbm5blsiIiIiIg==" ], [ 98, "brass", 6, "instance", "IiIiIiIi" ], [ 99, "clay4", 6, "instance", "urG1uL3D" ], [ 101, "china", 3, "instance", "wrCw" ], [ 102, "cedar", 10, "instance", "vcC/xOy82cHayQ==" ], [ 103, "boards", 9, "instance", "vrK0sK65trfs" ], [ 104, "boards", 21, "instance", "yJJ8x4lerItisI9fp4ZXpYRoqOXr" ], [ 105, "boards", 14, "instance", "LjhIPzVEIjW3xNK82tM=" ], [ 106, "leaf", 48, "instance", "pZivxLnUpZOWs7a8opeXmcPBoqulsLjKm5ivt7XCpqKkq7nCpZigqLrCpI+otLbI" ], [ 107, "coal23", 2, "instance", "amk=" ], [ 108, "grate23", 3, "instance", "IiI9" ], [ 109, "coal23", 2, "instance", "IiI=" ], [ 110, "grate23", 2, "instance", "Pzw=" ], [ 111, "ashlar23", 34, "instance", "rKbAyLautcO7yaC6uci+wLnEtrGxu7a/wsCsvba2ucO6sA==" ], [ 112, "coal23", 22, "instance", "QCJDJzQ1RCNCMSU4VmI1IiIoOkZHWQ==" ], [ 113, "ember23", 4, "instance", "LSkqNw==" ], [ 114, "coal23", 2, "instance", "k6g=" ], [ 115, "soot23", 2, "instance", "W1U=" ], [ 116, "wok23", 2, "instance", "x7s=" ], [ 117, "ash23", 1, "instance", "jA==" ], [ 118, "raw23", 1, "instance", "ww==" ], [ 120, "iron23", 12, "instance", "IiIiIqmKIzpKI0hU" ], [ 121, "raw23", 2, "instance", "1NY=" ], [ 122, "iron23", 2, "instance", "zdY=" ], [ 123, "glazed23", 6, "instance", "cIVTR3Cn" ], [ 124, "pear23", 9, "instance", "s6qzscXFxsbF" ], [ 125, "pear23", 37, "instance", "X0BBSVZRYXBQaFVPNWZVSjpAX0hSTGB3UE9CX2ZeVTqszNHWug==" ], [ 126, "glazed23", 8, "instance", "LCQqKTIwP1I=" ], [ 127, "kilnBlack23", 7, "instance", "gnA9KiZJUw==" ], [ 128, "willow", 1, "instance", "0Q==" ], [ 129, "willow", 17, "instance", "hruDvoW+fLl+soCyLycoJiY=" ], [ 130, "willow", 68, "instance", "3NndsZ7FvJuro83M0iwqLC0iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiI=" ], [ 131, "willow", 3, "instance", "19Hb" ], [ 132, "kilnRed23", 6, "instance", "rlCUWIic" ], [ 133, "dressed23", 2, "instance", "wtU=" ], [ 134, "cotton", 7, "instance", "STRNTzZQSQ==" ], [ 135, "stripe", 13, "instance", "Wlx0WzyAVzo+WmWuuA==" ], [ 136, "cedar", 4, "instance", "dYybwQ==" ], [ 137, "cedar", 65, "instance", "t6qyrCOrwsTBJbS9wrIjr7u/tiOwv7vDJba2xLUjuK7MqCO2vsnFJLW/u7kjtrzFvSO1v7rDI722vbUkubW9vSQ=" ], [ 138, "cedar", 65, "instance", "K2BUMCIsS19pIiRIVm9xLT9ZbyIsS1hqIj1fZF0iU1RMaiJHa3VPVXFhUk0iREpJayI/YGJTS0lZY10iJCUlIyI=" ], [ 139, "cotton", 212, "instance", "JCIipSMiJSIqIiKnIiIrIiIiMiJEPSIiIiIiIiIiIjQiIiYiIiJHTyIiIiIiIiI9IiIsIioiIkkiIjIiJFUiIiMiJyIjTCIiJCJLIjYiWjsiIjZeIiIwIiIiIiI9OyIiIiIiWiMiIiIySiIiJV8iIiIiIiIiIiIvIiIiYyIiIiIiUCIiIiIiIk4iIjoiIiQiSyIuQiIiJyJSIkNPIiIiYCIiIlwiIiIiJyIiSiIiJFwiIiQiSkwiIiIiIloiIiIiIiIiIiI0IiInIiIiIlIiIiIiQl0=" ], [ 140, "cotton", 1, "instance", "Jw==" ], [ 141, "cotton", 1, "instance", "Jg==" ], [ 142, "cobalt", 46, "instance", "wKm/goZ8goRyWmNrbHNrb359jnVuc5KFd3d9e4qHhYiOgX5+cnKFiYdya3R0eg==" ], [ 143, "indigo", 14, "instance", "IiKtIiIiIiIiIiIiLjk=" ], [ 144, "claret", 6, "instance", "IiLH4EM8" ], [ 145, "cotton", 2, "instance", "IiI=" ], [ 146, "cotton", 64, "instance", "u4aAjoeDd4uLhYN+iIV+bJORcbwiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjIg==" ], [ 147, "cotton", 1, "instance", "Ig==" ], [ 148, "cedar", 1, "instance", "qQ==" ], [ 149, "claret", 8, "instance", "UlRNWWVbSNQ=" ], [ 150, "blackpot", 1, "instance", "qQ==" ], [ 151, "clay4", 1, "instance", "sg==" ], [ 152, "walnut", 3, "instance", "Z7eh" ], [ 153, "walnut", 14, "instance", "RbJnSclxznBrZ7C6g5g=" ], [ 154, "walnut", 18, "instance", "IiIiJCciIiY1g3DPnZ2ZMFPh" ], [ 155, "walnut", 3, "instance", "3Ovh" ], [ 156, "faded15", 8, "instance", "IiIiIiIiIiI=" ], [ 157, "bronze", 24, "instance", "IisiKiIuIi0qKWUiIiIiKCMqIiuRJIIi" ], [ 158, "darkred23", 18, "instance", "IiIiIiIiIiIiIiIiIiIiIiIi" ], [ 159, "iron23", 33, "instance", "v0fORa5DyEHOQc5A1Ea9T8/N19Dc2tXGzNve4+Ta4OPB" ], [ 160, "iron", 10, "instance", "oaqtrJukq67y9w==" ], [ 161, "bronze", 10, "instance", "nLeUsPaer5Or9w==" ], [ 162, "rope15", 5, "instance", "pLG4uCI=" ], [ 163, "copper23", 28, "instance", "jYqMl4ySUpGWn5p6g4R/gH2Jl5qQkpFtlZydjw==" ], [ 164, "indigo", 10, "instance", "Ii4jJyMvfaWKbQ==" ], [ 165, "greenPrint23", 15, "instance", "MiJBLGIkSUVAQZVju2/R" ], [ 166, "cloth", 12, "instance", "IiciIiMiJCIiw2aM" ], [ 167, "brownpaint", 26, "instance", "IyQkNys5KzgtOjc2LC8sNS01KzgrQyQtJCQ=" ], [ 168, "brownpaint", 26, "instance", "eG97kpGXbqOel6KJiouUgpypkIeRo5GLcXI=" ], [ 169, "cotton", 2, "instance", "PTw=" ], [ 170, "string23", 2, "instance", "I6k=" ], [ 171, "leg23", 2, "instance", "k54=" ], [ 172, "blackpot", 7, "instance", "tcPPxdq7sQ==" ], [ 173, "gingham23", 2, "instance", "d2E=" ], [ 174, "cotton", 30, "instance", "U0W1REWlVUPLTkvGOj6qPz/HPz2pV1HdUFPMYkbb" ], [ 175, "blackwood", 18, "instance", "VFlcbWRqXIN6iSwuNEA4Qy0p" ], [ 176, "burlap", 20, "instance", "h5qMppzEnrObsaPLnaqNunyUvcw=" ], [ 177, "stripe", 3, "instance", "nJ2K" ], [ 178, "greenPrint23", 1, "instance", "zQ==" ], [ 179, "cloth", 1, "instance", "sw==" ], [ 180, "leg23", 72, "instance", "hnGId3x+fHl/fnxwgH14gHh3fHp6b3V+cXKDcHSBfH90f3R8dXhucH5ydHx/gm+EdIR+enR5eXV+Zm93eICCdHZ4f3R0dXpr" ], [ 181, "iron23", 1, "instance", "aw==" ], [ 182, "ash23", 6, "instance", "WFJMVlBW" ], [ 183, "greenPrint23", 1, "instance", "tA==" ], [ 184, "claret", 1, "instance", "fQ==" ], [ 185, "leg23", 2, "instance", "ep0=" ], [ 186, "cotton", 1, "instance", "ew==" ], [ 187, "reed", 1, "instance", "ZA==" ], [ 188, "head", 76, "instance", "t7fK09Xb4Ofl5+zs6O3q6fDv7/Dt7Ozw5PDt6+vo5+Tc1byqn5wpkZaapqekqK+bmZyfq5+prKienaimn5CnnJWik6OglZSKb0NEOw==" ], [ 189, "head", 76, "instance", "vsXKxcfFxse20tLQxMnEz83Mz8TQ0NDSw8zLys3QzcC7usK/pr1ZjZ+xrrCzp6mvpLKlvbWxs7W7s7Czr7Our6+qq6eokpKBcm5hQw==" ], [ 190, "stone", 17, "instance", "IyI3LzgxOCIlIzgvMS4iL0I=" ], [ 191, "pot", 7, "instance", "MCc7JSUtIg==" ], [ 192, "clay4", 3, "instance", "vuHM" ], [ 193, "shade", 2, "instance", "tLk=" ], [ 194, "blackpot", 6, "instance", "sXqWhGVu" ], [ 195, "cobalt", 2, "instance", "IiI=" ], [ 196, "clay4", 4, "instance", "0ayBjw==" ], [ 197, "indigo", 2, "instance", "4Jc=" ], [ 198, "stripe", 1, "instance", "4g==" ], [ 199, "claret", 1, "instance", "3g==" ], [ 200, "greenPrint23", 1, "instance", "2Q==" ], [ 201, "iron", 4, "instance", "za5xnA==" ], [ 202, "boards", 2, "instance", "l2Y=" ], [ 203, "iron", 4, "instance", "iKNeSg==" ], [ 204, "burlap", 19, "instance", "abB1jsNtjLwzUz9GhzpCUUaFrA==" ], [ 205, "reed", 3, "instance", "4Y6f" ], [ 206, "flax15", 19, "instance", "9uPr6eTi9uvt5+3i7ePf3+Pi3Q==" ], [ 207, "raw23", 18, "instance", "IyMkJSQlKCM2JSgkJCgpLCIi" ], [ 208, "kraft23", 44, "instance", "Nzs4bmBGNTk5VlRFOjk1ZHpFOldihDxEM3duQTxLeo2WsKPB2YfCpKy+utg=" ], [ 209, "string23", 44, "instance", "LVpALXE/LXRKLmlCM3NIL2BCOH0uhTNrUTJrTjBvL29fhlqQvFx2X5m3mcw=" ], [ 210, "china", 9, "instance", "LD89NkMxMC43" ], [ 211, "kilnRed23", 3, "instance", "Qi5I" ], [ 212, "kilnPot23", 5, "instance", "MU4/NnY=" ], [ 213, "china", 4, "instance", "LlRYeg==" ], [ 214, "brass23", 1, "instance", "yw==" ], [ 215, "brass23", 1, "instance", "4Q==" ], [ 216, "brass23", 2, "instance", "l5g=" ], [ 217, "brass23", 2, "instance", "0uI=" ], [ 218, "brass23", 6, "instance", "r6SataSl" ], [ 219, "iron23", 4, "instance", "v8fGxQ==" ], [ 220, "ash23", 2, "instance", "2d8=" ], [ 221, "step", 2, "instance", "4u4=" ], [ 222, "stone", 1, "instance", "2Q==" ], [ 223, "ash", 1, "instance", "OQ==" ], [ 224, "shade", 1, "instance", "kw==" ], [ 225, "reed", 3, "instance", "ko6b" ], [ 226, "willow", 9, "instance", "bHXIV2zJjJ7R" ], [ 227, "grain", 1, "instance", "Ig==" ], [ 228, "grain", 98, "instance", "I32KZGdzfJJfgideNncwKn+MJS4iYiJLZ395IiZsYmRddnlzgiaBTCQiWCZSJlYkYX8iJY4jKSKKJYsmQyYidnonIkMijSMjgCZhel6OIiZ1JYxjI44kd41OIiRZdyJyfls=" ], [ 229, "pot", 98, "instance", "IkkiIiMiImciNltMIjIlb0ciIiInIiIiInkiImU8dFUiMFoiIiUoIiIpIiMiLGBaIkokIlsiIiImJSI5TCJFIiIpJCIiIiJBIk8iIlQiUSYxLmY9SiIqIiM/IkslJCQjVSk=" ], [ 230, "cotton", 98, "instance", "U0pTJH9laiVqWiKGhmp1IiKHTWMwRFBRIiQiQn1rImk0R3d2SmZRaFR/RYdoWyJ/WHh3IkuXPEyHJCmJIn1qIkx8UXZqZmZqInJJSlU0TV9cUyUicYRUcmx4XYxhIjs3KmQ=" ], [ 231, "pot", 1, "instance", "wQ==" ], [ 232, "cloth", 11, "instance", "RJNCQpIqRnpffZk=" ], [ 233, "walnut", 22, "instance", "b159Z2Vaa1aHZWtkYl5mQXBebWN6aA==" ], [ 234, "grainHemp23", 2, "instance", "3+M=" ], [ 235, "string23", 2, "instance", "gLc=" ], [ 236, "coal", 1, "instance", "OQ==" ], [ 237, "rope15", 32, "instance", "6tXS4tTi4dzi3NDi3tTi4tbi4s/h2s/i4uHb2tHa4u4=" ], [ 238, "dark", 1, "instance", "Ig==" ], [ 239, "dressed23", 10, "instance", "ydHCvr3Cxce8yw==" ], [ 240, "dressed23", 10, "instance", "nJKLgoRtlHBlXw==" ], [ 241, "dressed23", 10, "instance", "wMLLvMPMx8DCyg==" ], [ 242, "dressed23", 10, "instance", "uKqwt7GotZSalA==" ], [ 243, "ash", 11, "instance", "W18tXIhvfTZtNjY=" ], [ 244, "ash", 25, "instance", "vJGNtCLAxcWTnMciIrAisyKsIiKvIiIjIg==" ], [ 245, "ash", 15, "instance", "vbKooK6erLjEzmW6cpah" ], [ 246, "ash", 21, "instance", "VUciU0QigSJ7f1ciSlpXWE9xR8FQ" ], [ 247, "step", 117, "instance", "IiIiOXJ1hCIiIn8iUiIiIiJ3Io4iIlIiVGdwVHMiImlhJTqXgiIidSKEIjI1dnIiImqDfnd/cqdeTiJ/PSJ7In8ibI11ZCIiIiZ7IiIilSIiLSKjIkwiIociIm97InAiIiIiIioiIiJkpCIiWSIiIiIiRnYi" ], [ 248, "step", 63, "instance", "Yn+ZY4CTkoCDgZWKlJ9uUYBIg09udV9+inhyq3+JelOPjmubgk6ci5KQlXVoXneEa1pZlnR1YXqdi4d5iyJS" ], [ 249, "step", 69, "instance", "Z8W/ucK3uoS3irZlbcJwxK/CwH18ciK6uLZVr7Ons8HDhqe8wae/x6JjX8Okco2mbrR7esC5tLnDbrunYbOzbnRcwria" ], [ 250, "step", 111, "instance", "OyIiIkOUIjhcIi0iIkwiIiJNIiIiIiKSPCIiXCIlT0JNTJBBIiIiIiI0IiIiQyIrNyJKQiUiIiIiIiIiIjUiIiJRIiJRSaEiIkIqMiKFUiIiIkNPIz4iIiIibCIiIiIicWUiIiIiLSIiIjMiRT4/" ], [ 251, "plaster23", 48, "instance", "IiIiIiIiIiIiIiMiJCMiIiIiIiIiIiIiIiIiIiIkIyMjIyMjIyMiIiIiIiIiIiIi" ], [ 252, "plaster23", 32, "instance", "IiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIkJCI=" ], [ 253, "plaster23", 47, "instance", "IiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyIiIiIiIiI=" ], [ 254, "plaster23", 33, "instance", "IiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIkIiknKSoiIiIi" ], [ 286, "rim23", 96, "instance", "uL6+v7+/v8bC1b7Px9XB1MLFubS4naaUuJfXt4q5pMeyxLTEubm1v7i+xMG5vce4ybbMs7e+zdC8qrewuaC6lsKLuF+2Ua56rIjRyITGmcKbuJu9icZTyFS1ULxRtl7I" ], [ 287, "rim23", 66, "instance", "zsLMyNPBzs7Rzs/Y19DQ0cm/z7TSwca18rG9s9PExtjF3cjSvtPJ17a2q7ikuY3Wo7q4o9bG4MvE1sDJoLq/8zD3" ], [ 288, "rim23", 94, "instance", "0srg1dzX2+LW4tPj0uPN3sPZvs+sy63Hoc/I8qy6xLjDwcXEy8bNw9LV08bIysS+yrrUyMnH2OKzzL3VqtOt6o/fcM2aw6LE6/e2pc6bzq7Np8Wn2abLb8p1xnjbiQ==" ], [ 289, "rim23", 68, "instance", "izzivunP8tTo4ebX587tyd3K6MziwtnB1+OpucLk0fHZ6tXvzePE5bjnuNC6y9ifzs7NzLbLt8r076yxs6G9u9loQvQ=" ], [ 364, "stone23", 2, "instance", "Z2Q=" ], [ 365, "dressed23", 4, "instance", "vM3Nwg==" ], [ 366, "ashlar23", 5, "instance", "JSdZhyI=" ], [ 369, "stone23", 2, "instance", "Vmg=" ], [ 370, "iron23", 12, "instance", "obOlsrG0p7KWn72q" ], [ 371, "iron23", 8, "instance", "Use2iLxGs5Q=" ], [ 372, "post23", 14, "instance", "x8vTvr3GfImIgKGNmLo=" ], [ 373, "raw23", 2, "instance", "UzE=" ], [ 374, "post23", 8, "instance", "n57AvXKHfXY=" ], [ 375, "raw23", 6, "instance", "uLgiItjD" ], [ 380, "post23", 30, "instance", "f36NkouCT2xpWW5MZ2NlZmdjb1FaWFBbaH+YjYJd" ], [ 381, "dressed23", 2, "instance", "maU=" ], [ 382, "dressed23", 2, "instance", "ysk=" ], [ 383, "carved23", 2, "instance", "j5Q=" ], [ 384, "dressed23", 2, "instance", "3Ng=" ], [ 385, "dressed23", 2, "instance", "wsE=" ], [ 386, "dressed23", 10, "instance", "0Z0umpKYL8dkYQ==" ], [ 387, "carved23", 13, "instance", "PiIiIiIiIiIiIiKBIg==" ], [ 389, "carved23", 6, "instance", "IiIiIiIi" ], [ 390, "carved23", 7, "instance", "x4Fxe296jw==" ], [ 391, "carved23", 31, "instance", "Iyo2OTU1NjQzODY6Nzg3NzUsJjIzNjQ3NTk1NjYrKg==" ], [ 392, "darkred23", 12, "instance", "kIJ9jMS5vKKekJap" ], [ 393, "darkred23", 6, "instance", "g4e/h723" ], [ 394, "post23", 4, "instance", "bEptTg==" ], [ 395, "darkred23", 2, "instance", "v7Y=" ], [ 396, "shellac23", 5, "instance", "IiVeXSY=" ], [ 397, "pear23", 5, "instance", "NIWHjZM=" ], [ 398, "iron", 100, "point", "IiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg==" ] ]
};

let hitGrid23 = null, detailSets23 = [];

function clear23(x, z) {
  if (!function(x, z) {
    const nearby = homes34.buckets?.get(197 * Math.floor(x / 10) + Math.floor(z / 10));
    if (!nearby) return !0;
    for (const q of nearby) {
      const r = doors34.all.get(q.id);
      if (!r?.closed) continue;
      const [u, v] = local34(q, x, z);
      if (Math.abs(u - q.u) < .5 * q.W + .177 && v > .5 * q.d - .5 * q.W - .145 && v < .5 * q.d + .247) return !1;
    }
    return !0;
  }(x, z)) return !1;
  const list = hitGrid23.get(500 * Math.floor(x / 9) + Math.floor(z / 9));
  if (!list) return !0;
  for (let i = 0; i < list.length; i++) {
    const box = list[i];
    if (!box.leaf25 || !open25) if (4 === box.length) {
      if (x > box[0] - .235 && x < box[1] + .235 && z > box[2] - .235 && z < box[3] + .235) return !1;
    } else {
      const dx = x - box[0], dz = z - box[1];
      if (Math.abs(dx * box[2] - dz * box[3]) < box[4] && Math.abs(dx * box[3] + dz * box[2]) < box[5]) return !1;
    }
  }
  return !0;
}

function partition23() {
  hitGrid23 = new Map;
  const put = (l, r, b, t, d) => {
    for (let x = Math.floor(l / 9); x <= Math.floor(r / 9); x++) for (let z = Math.floor(b / 9); z <= Math.floor(t / 9); z++) {
      let id = 500 * x + z, q = hitGrid23.get(id);
      if (!q) {
        q = [];
        hitGrid23.set(id, q);
      }
      q.push(d);
    }
  };
  for (let v of solids) put(v[0] - .236, v[1] + .236, v[2] - .236, v[3] + .236, v);
  for (let v of oriented14) {
    let [x, z, c, s, w, d] = v, X = Math.abs(c * w) + Math.abs(s * d), Z = Math.abs(c * d) + Math.abs(s * w);
    put(x - X, x + X, z - Z, z + Z, v);
  }
  G.updateMatrixWorld(!0);
  const tiles = function() {
    const raw = [ [ -.135, .052 ], [ -.12, .092 ], [ -.09, .106 ], [ -.059, .092 ], [ -.045, .053 ], [ .001, .025 ], [ .045, .044 ], [ .082, .072 ] ];
    const P = [], F = [];
    for (let z of [ -.007, .301 ]) for (let [x, y] of raw) P.push([ x, y + (z > 0 ? .007 : 0), z ]);
    for (let j = 1; j < raw.length; j++) {
      const k = j + raw.length;
      F.push([ j - 1, k - 1, j ], [ j, k - 1, k ]);
    }
    return function(verts, faces) {
      const g = new T.BufferGeometry;
      g.setAttribute("position", new T.Float32BufferAttribute(verts.flat(), 3));
      g.setIndex(faces.flat());
      g.computeVertexNormals();
      g.setAttribute("color", new T.Float32BufferAttribute(verts.flat().map(() => 1), 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(verts.flatMap(p => [ p[0] / .91, p[2] / .91 ]), 2));
      return g;
    }(P, F);
  }(), eaves = function() {
    const g = new T.CylinderGeometry(.055, .055, .039, 7, 1);
    g.rotateX(Math.PI / 2);
    g.translate(-.09, .054, .308);
    g.setAttribute("color", new T.Float32BufferAttribute(Array(3 * g.attributes.position.count).fill(1), 3));
    return g;
  }(), bar = new T.CylinderGeometry(.492, .492, 1, 5), bead = new T.IcosahedronGeometry(.5, 0);
  new T.Box3, new T.Matrix4, new T.Vector3;
  const detailLimit = {
    detailcloud: 72,
    detaildou: 75,
    detailbeast: 68,
    detailtile: 72
  };
  for (let item of G.children) {
    if (!item.isMesh || !item.visible) continue;
    let g = item.geometry, k = item.userData.sourceGeo || "", s = item.isInstancedMesh ? item : g;
    s.boundingSphere || s.computeBoundingSphere();
    const b = s.boundingSphere.clone().applyMatrix4(item.matrixWorld);
    let far = 305, fine = 0, low = null;
    const a = item.userData.street23;
    k.startsWith("icon") && k.endsWith("25") && (far = 31);
    item.userData.arch24 && (far = item.userData.detail24 ? 62 : 263);
    const large = b.radius > 72;
    if (a) if ("tile23" === k) {
      far = 100;
      fine = 6.25;
      low = tiles;
    } else if ("eave23" === k) {
      far = 87;
      fine = 13;
      low = eaves;
    } else far = "ridge23" === k || "rafter23" === k ? 96 : "soft" === k || "fold23" === k || "urn23" === k || "twine23" === k || "bead" === k || "jar" === k || "cord23" === k || "pull23" === k || "shutter23" === k || "bar" === k || "panScale23" === k || "ricebowl" === k || "hoop" === k ? 46 : 154; else if (item.isInstancedMesh) {
      if ("bar" === k || "bead" === k) {
        fine = "bar" === k ? 39 : 24;
        low = "bar" === k ? bar : bead;
        far = 137;
      }
      detailLimit[k] && (far = detailLimit[k]);
      if (k.endsWith("24")) far = /^bridge|^warden|^trunk|^bough/.test(k) ? 135 : /^tree|^branch|^drum/.test(k) ? 88 : 55; else if ("tile23" === k) {
        far = 76;
        fine = 7;
        low = tiles;
      } else if ("eave23" === k) {
        far = 70;
        fine = 12;
        low = eaves;
      } else k.endsWith("23") && (far = 77);
      "leaf" === k && (far = 214);
      if ("box" === k && item.count > 2 && !large) {
        let maxL = 0;
        const A = item.instanceMatrix.array;
        for (let i = 0; i < A.length; i += 16) for (let j = i; j < i + 12; j += 4) maxL = Math.max(maxL, A[j] ** 2 + A[j + 1] ** 2 + A[j + 2] ** 2);
        maxL < .12 ? far = 61 : maxL < .65 ? far = 103 : maxL < 2.7 && (far = 165);
      }
    }
    if (item.userData.rooms34) {
      far = 34;
      if ("box" === k && item.count > 1) {
        const entries = item.instanceMatrix.array;
        let lo = 0;
        for (let i = 0; i < entries.length; i += 16) lo = Math.max(lo, Math.hypot(entries[i], entries[i + 2]), entries[i + 5], Math.hypot(entries[i + 8], entries[i + 10]));
        far = lo < .897 ? 33 : lo < 2.83 ? 66 : 241;
      }
    }
    (!large || a || low || item.userData.rooms34) && detailSets23.push({
      item: item,
      g: g,
      k: k,
      b: b,
      far: far,
      fine: fine,
      low: low
    });
  }
}

const homeWay23 = [ [ .16, 29.62, 0, .196, 1.78 ], [ .15, 25.5, 1.54, .213, 2.26 ], [ 6.91, 25.5, .79, -.072, 1.31 ], [ 11.883, 25.5, .11, .082, 1.52 ], [ 12.25, 24.62, 0, .098, .71 ], [ 12.25, 21.25, -.077, -.174, 2.14 ], [ 11.93, 21.22, -1.55, -.084, .29 ], [ 11.93, 20.6, -1.58, -.088, .52 ], [ 8.858, 20.6, -1.49, -.124, .72 ], [ 8.858, 19.948, -2.551, -.276, 2.91 ], [ 8.858, 20.6, 1.56, -.055, 1.07 ], [ 12.25, 20.6, 1.573, -.061, .44 ], [ 15.42, 20.6, .788, -.221, .81 ], [ 15.42, 21.186, .849, -.238, 2.98 ], [ 15.42, 20.6, -1.558, -.08, .88 ], [ 12.25, 20.6, Math.PI, -.021, .97 ], [ 12.25, 25.5, 2.289, -.227, 1.66 ], [ 7.47, 25.5, -1.571, .015, 1.19 ], [ .13, 25.5, -1.56, .178, 2.15 ], [ -6.833, 25.5, -.905, .031, .91 ], [ -12.25, 25.5, -.041, .117, 1.106 ], [ -12.25, 21.25, .418, -.22, 2.189 ], [ -13.32, 21.22, 1.559, -.121, .52 ], [ -13.32, 21.04, 1.563, -.081, .35 ], [ -8.858, 21.04, .71, -.25, .64 ], [ -8.858, 21.321, .998, -.229, 2.901 ], [ -8.858, 21.04, -1.55, -.073, 1.12 ], [ -12.25, 21.04, -1.55, -.08, .39 ], [ -15.421, 21.04, -2.166, -.114, .73 ], [ -15.421, 19.626, -2.518, -.314, 2.85 ], [ -15.421, 21.04, 1.551, -.114, .77 ], [ -12.25, 21.04, Math.PI, -.041, .579 ], [ -12.25, 25.5, -2.363, -.094, 1.833 ], [ -8.3, 25.5, 1.573, .097, .796 ], [ 0, 25.5, 0, .221, 2.538 ] ];

function walkHomes23() {
  prepare34(20010, 20011, 20012, 20013);
  jumpTo(116);
  route = homeWay23;
  way = 0;
  stuck = 0;
  hold = 0;
  walkingAuto = !0;
  $("start").textContent = "停下自由走";
  $("hint").style.opacity = 0;
}

const streets24 = [ {
  k: "main",
  n: "正街北段",
  p: [ [ 34.16, -664 ], [ 34.16, -534.29 ], [ 24.67, -485.89 ], [ 18.03, -450.77 ], [ 16.13, -405.22 ], [ 15.18, -367.26 ], [ 13.29, -297.04 ], [ 12.81, -288.02 ], [ 9.49, -235.35 ], [ 6.64, -184.11 ], [ 4.75, -154.69 ], [ 2.85, -130.96 ], [ 1.9, -89.21 ], [ 1.9, -54.09 ], [ .95, -16.13 ], [ .95, -8.54 ], [ 0, 0 ] ],
  w: 7.2,
  L: 666.03
}, {
  k: "south",
  n: "正街南段 · 南门街",
  p: [ [ 0, 0 ], [ -1.9, 52.2 ], [ -3.8, 81.61 ], [ -4.75, 90.16 ], [ -8.54, 170.82 ], [ -12.34, 217.5 ], [ -12.34, 230 ], [ -12.34, 246.05 ] ],
  w: 7.1,
  L: 246.44
}, {
  k: "upperWest",
  n: "上西门街",
  p: [ [ 24.67, -485.89 ], [ -350.7829, -516.4415 ], [ -362.2758, -516.8457 ], [ -373.269, -517.2322 ], [ -374.2108, -490.4488 ] ],
  w: 7.1,
  L: 425.99
}, {
  k: "upperEast",
  n: "上东门街",
  p: [ [ 24.67, -485.89 ], [ 343.5, -457.4816 ], [ 355, -457.4816 ], [ 371.06, -457.4816 ] ],
  w: 7,
  L: 347.65
}, {
  k: "middleEast",
  n: "中东门街",
  p: [ [ 13.29, -297.04 ], [ 363.5, -283.6567 ], [ 375, -283.6567 ], [ 391.06, -283.6567 ] ],
  w: 6.9,
  L: 378.03
}, {
  k: "lowerEast",
  n: "楼东街 · 下东门街",
  p: [ [ 0, 0 ], [ 7, 0 ], [ 17, -2.7 ], [ 35, -8.8 ], [ 90, -10 ], [ 169, -10 ], [ 180, -10 ], [ 307, -10 ], [ 343.5, -10 ], [ 356, -10 ], [ 372.05, -10 ] ],
  w: 7,
  L: 373.43
}, {
  k: "lowerWest",
  n: "楼西街 · 下西门街",
  p: [ [ 0, 0 ], [ -8, 0 ], [ -16, -2.4 ], [ -27, -8.1 ], [ -41, -15.1 ], [ -45, -15.58 ], [ -58, -14 ], [ -71, -14 ], [ -198, -14 ], [ -198, -132 ], [ -362.5, -132 ], [ -375, -132 ], [ -391.05, -132 ] ],
  w: 6.8,
  L: 512.57
}, {
  k: "southWest",
  n: "西南门街",
  p: [ [ -198, -14 ], [ -288, -14 ], [ -288, 218.5 ], [ -288, 230 ], [ -288, 246.06 ] ],
  w: 6.7,
  L: 350.06
}, {
  k: "wang",
  n: "王家巷",
  p: [ [ 15.56, -382.45 ], [ -39.44, -385.31 ], [ -138, -384 ], [ -268, -384 ], [ -342, -387 ] ],
  w: 3.95,
  L: 357.7
}, {
  k: "nw1",
  n: "街旁小巷",
  p: [ [ -312, -512.824 ], [ -309, -462 ], [ -310, -385.7 ] ],
  w: 3.34,
  L: 127.22
}, {
  k: "nw2",
  n: "街旁小巷",
  p: [ [ -261, -508.744 ], [ -257, -450 ], [ -257, -384 ] ],
  w: 3.32,
  L: 124.88
}, {
  k: "west",
  n: "西巷",
  p: [ [ 12.81, -288.02 ], [ -54.19, -291.169 ], [ -141, -291 ], [ -198, -291 ], [ -198, -313 ], [ -246, -313 ] ],
  w: 3.85,
  L: 280.88
}, {
  k: "westLink",
  n: "街旁小巷",
  p: [ [ -198, -291 ], [ -198, -221 ], [ -198, -132 ] ],
  w: 3.46,
  L: 159
}, {
  k: "back",
  n: "街旁小巷",
  p: [ [ 17.9, -452.67 ], [ 60.03, -450.108 ], [ 78, -449 ], [ 90, -431 ], [ 125, -429 ], [ 164, -429 ], [ 183, -437 ], [ 183, -472.27 ] ],
  w: 3.45,
  L: 211.79
}, {
  k: "front",
  n: "街旁小巷",
  p: [ [ 14.87, -356 ], [ 71, -356 ], [ 91, -349 ], [ 139, -349 ], [ 149, -341 ], [ 164, -341 ] ],
  w: 3.44,
  L: 153.13
}, {
  k: "eastLink",
  n: "街旁小巷",
  p: [ [ 275, -464.362 ], [ 275, -417 ], [ 257, -393 ], [ 256, -288.06 ] ],
  w: 3.64,
  L: 182.31
}, {
  k: "backLeg",
  n: "街旁小巷",
  p: [ [ 164, -429 ], [ 164, -341 ], [ 155, -318 ], [ 118, -310 ], [ 116, -293.24 ] ],
  w: 3.45,
  L: 167.43
}, {
  k: "eastCut",
  n: "街旁小巷",
  p: [ [ 164, -392 ], [ 257, -393 ] ],
  w: 3.22,
  L: 93.01
}, {
  k: "midLink",
  n: "街旁小巷",
  p: [ [ 214, -289.61 ], [ 214, -153 ], [ 216, -76 ], [ 216, -10 ] ],
  w: 3.83,
  L: 279.64
}, {
  k: "se",
  n: "街旁小巷",
  p: [ [ 216, -10 ], [ 215, 62 ], [ 179, 95 ], [ 150, 141 ], [ 130, 190 ], [ 130, 208 ] ],
  w: 3.78,
  L: 246.15
}, {
  k: "caoline",
  n: "曹家祠堂前巷",
  p: [ [ -288, 205 ], [ -235, 205 ], [ -152, 204 ], [ -61, 204 ], [ -10.79, 204 ] ],
  w: 3.67,
  L: 277.22
}, {
  k: "westcourts",
  n: "街旁小巷",
  p: [ [ -329, -132 ], [ -328, -99 ], [ -328, -30 ], [ -288, -14 ] ],
  w: 3.37,
  L: 145.1
}, {
  k: "opera",
  n: "楼西支巷",
  p: [ [ -198, -58 ], [ -155, -58 ], [ -145, -46 ], [ -145, -14 ] ],
  w: 3.5,
  L: 90.62
}, {
  k: "side",
  n: "街旁小巷",
  p: [ [ 149, -429 ], [ 149, -460 ], [ 151, -475.03 ] ],
  w: 3.52,
  L: 46.16
}, {
  k: "hutong",
  n: "街旁小巷",
  p: [ [ 6.64, -184.11 ], [ -17.36, -184.998 ] ],
  w: 3.4,
  L: 24.02
}, {
  k: "chang",
  n: "常家祠堂南巷",
  p: [ [ -262, -59 ], [ -262, -14 ] ],
  w: 3.6,
  L: 45
}, {
  k: "zhang",
  n: "张家祠堂门前",
  p: [ [ 125, -429 ], [ 125, -433.16 ] ],
  w: 3.6,
  L: 4.16
}, {
  k: "stage",
  n: "街旁小巷",
  p: [ [ -6.9, 130 ], [ -35, 130 ], [ -92, 130 ] ],
  w: 4.7,
  L: 85.1
}, {
  k: "middleleg",
  n: "街旁小巷",
  p: [ [ 9.49, -235.35 ], [ 47.49, -232.766 ], [ 90, -232 ], [ 214, -231 ] ],
  w: 3.5,
  L: 204.61
}, {
  k: "southeast",
  n: "街旁小巷",
  p: [ [ -11.42, 211 ], [ 74, 211 ], [ 131, 208 ] ],
  w: 3.31,
  L: 142.5
} ];

const ways24 = [];

for (const street of streets24) for (let j = 1; j < street.p.length; j++) {
  const [x, z] = street.p[j - 1], [X, Z] = street.p[j], dx = X - x, dz = Z - z, l = Math.hypot(dx, dz);
  l < 1e-5 || ways24.push({
    street: street,
    x: x,
    z: z,
    X: X,
    Z: Z,
    dx: dx,
    dz: dz,
    l: l,
    c: dx / l,
    s: dz / l,
    hx: .5 * (X + x),
    hz: .5 * (Z + z)
  });
}

function newRoad24(x, z, w, d, all = !1) {
  for (let l of ways24) {
    if (!all && streets24.indexOf(l.street) < 8) continue;
    let a = .5 * w + .24, b = .5 * d + .24, p = .5 * l.street.w;
    if (!(Math.abs(x - l.hx) > a + .5 * Math.abs(l.dx) + p || Math.abs(z - l.hz) > b + .5 * Math.abs(l.dz) + p) && Math.abs((x - l.x) * l.s - (z - l.z) * l.c) < a * Math.abs(l.s) + b * Math.abs(l.c) + p && Math.abs((x - l.hx) * l.c + (z - l.hz) * l.s) < a * Math.abs(l.c) + b * Math.abs(l.s) + p + .5 * l.l) return !0;
  }
  return !1;
}

const plots24 = [ [ -113, -404.65, 22.6, 28.5, 0, 793163, "wang" ], [ -150, -311.65, 22.6, 28.5, 0, 1440257, "westCourtyard" ], [ 201, -447.1, 19.5, 25.4, 0, 1265124, "zhangHouse" ], [ 275, 6.65, 17.2, 22.5, 1, 79017, "liHouse" ], [ -175, -112.35, 22.6, 28.5, 2, 1624242, "changHouse" ], [ -192, 185.35, 22.6, 28.5, 3, 845512, "caoHouse" ], [ -73, -403.65, 22.6, 28.5, 0, 937091, "wood" ], [ 148, -375.65, 22.6, 28.5, 0, 693780, "oil" ], [ -118, -310.65, 22.6, 28.5, 0, 1126516, "forge" ], [ 11.51, -629.83, 18.7, 20.9, 0, 1407974, "" ], [ 10.76, -603.1, 18.63, 21.56, 0, 1791553, "" ], [ -32.9, -602.95, 18.99, 20.22, 0, 1312963, "" ], [ -52.84, -603.59, 15.03, 19.99, 0, 591233, "" ], [ -71.83, -603.66, 16.47, 21.31, 0, 894907, "" ], [ -327.67, -602.61, 15.67, 20.11, 0, 1909803, "" ], [ 181.9, -603, 18.1, 20.9, 0, 1679845, "" ], [ 202.48, -603.41, 16.01, 20.27, 0, 923525, "" ], [ 222.32, -603.17, 16.87, 21.4, 0, 1830272, "" ], [ 9.88, -576.38, 16.91, 20.25, 0, 1950368, "" ], [ -11.08, -576.52, 18.1, 20.54, 0, 1341561, "" ], [ -33.2, -577.22, 16.03, 22.12, 0, 253266, "" ], [ -52.98, -576.36, 16.47, 21.06, 0, 1796671, "" ], [ -73.98, -576.63, 19.17, 21, 0, 978017, "" ], [ -95.18, -576.51, 16.75, 21.89, 0, 986267, "" ], [ -115.98, -576.41, 15.71, 20.46, 0, 1027360, "" ], [ -135.53, -577.04, 16.11, 21.37, 0, 258239, "" ], [ -154.97, -577.38, 16.27, 21.72, 0, 938383, "" ], [ -241, -577, 19.31, 20.27, 0, 30324, "" ], [ -262.54, -576.41, 16.75, 21.11, 0, 1570634, "" ], [ -283.93, -576.6, 14.91, 21.12, 0, 1255619, "" ], [ -304.06, -576.97, 18.53, 21.72, 0, 1337612, "" ], [ -325.04, -576.62, 17.3, 21.05, 0, 1634692, "" ], [ 130.83, -577.25, 16.31, 21.34, 0, 343264, "" ], [ 151.42, -576.9, 18.61, 20.97, 0, 1748270, "" ], [ 174.79, -577.36, 17.77, 20.76, 0, 1996842, "" ], [ 195.8, -576.59, 18.05, 21.84, 0, 1082448, "" ], [ 217.01, -577.29, 17.87, 21.61, 0, 1653194, "" ], [ 237.02, -576.48, 14.9, 20.77, 0, 1893282, "" ], [ 259.88, -577.2, 20.26, 21.84, 0, 517940, "" ], [ 281.98, -577.2, 17.66, 20.3, 0, 1158912, "" ], [ 7.02, -550.24, 17.55, 19.95, 0, 116044, "" ], [ -13.82, -550.9, 16.91, 21.32, 0, 96728, "" ], [ -35.29, -550.62, 15.78, 20.91, 0, 1727192, "" ], [ -56.49, -551.26, 20.07, 20.13, 0, 487410, "" ], [ -79.1, -550.76, 18.1, 21.68, 0, 1438774, "" ], [ -99.24, -550.75, 15.09, 20.85, 0, 843315, "" ], [ -120.02, -550.79, 17.2, 20.07, 0, 1583969, "" ], [ -141.72, -551.22, 19, 21.36, 0, 1336827, "" ], [ -164.43, -551.24, 20.24, 20.35, 0, 1875422, "" ], [ -187.57, -550.39, 18.99, 22, 0, 1206597, "" ], [ -209.54, -550.52, 15.52, 22.11, 0, 98846, "" ], [ -230.7, -551.02, 19.84, 21.97, 0, 1969631, "" ], [ -253.42, -551.09, 16.24, 18.63, 0, 602065, "" ], [ 69.6, -551.19, 18.87, 20.82, 0, 1480556, "" ], [ 91.63, -550.32, 15.28, 20.91, 0, 704864, "" ], [ 110.12, -550.42, 15.55, 19.9, 0, 445510, "" ], [ 130.25, -550.36, 17.71, 21.32, 0, 1049768, "" ], [ 150.47, -551.12, 15.53, 21.16, 0, 1177213, "" ], [ 170.65, -550.39, 15.05, 21.66, 0, 1267304, "" ], [ 190.79, -551.25, 18.46, 21.61, 0, 913464, "" ], [ 210.76, -551.07, 15.04, 21.64, 0, 890662, "" ], [ 230.21, -550.42, 16.91, 22.16, 0, 1385238, "" ], [ 251.34, -550.69, 15.54, 21.37, 0, 1725319, "" ], [ 270.16, -550.35, 15.49, 20.75, 0, 785737, "" ], [ 289.39, -550.29, 16.37, 21.99, 0, 454564, "" ], [ 309.61, -550.37, 17.31, 21.75, 0, 1447448, "" ], [ 331.25, -550.39, 16.01, 21.82, 0, 563032, "" ], [ 9.56, -525.18, 16.66, 22.01, 0, 1883134, "" ], [ -11.51, -524.65, 19.18, 21.8, 0, 1236322, "" ], [ -34.1, -525.19, 15.92, 20.91, 0, 441214, "" ], [ -54.57, -525.08, 18.56, 20.54, 0, 1008297, "" ], [ -76.59, -524.71, 19.49, 22.2, 0, 1230405, "" ], [ -97.43, -524.76, 15.49, 22.18, 0, 505706, "" ], [ -119.18, -524.32, 18.6, 22.04, 0, 3376, "" ], [ -141.73, -524.83, 19.94, 21.84, 0, 128803, "" ], [ -164, -524.85, 18.45, 21.9, 0, 341001, "" ], [ -184.73, -524.93, 16.91, 20.02, 0, 287706, "" ], [ -206.06, -525.28, 15.09, 20.35, 0, 1990110, "" ], [ -224.77, -525.21, 13.73, 17.73, 0, 1348546, "" ], [ 93.59, -524.58, 16.27, 21.68, 0, 606502, "" ], [ 114.28, -525.33, 18.94, 21.22, 0, 1724013, "" ], [ 136.68, -524.89, 18.99, 20.61, 0, 1396795, "" ], [ 159.5, -524.86, 20.16, 21.52, 0, 1521349, "" ], [ 224.77, -524.8, 16.81, 21.92, 0, 1298777, "" ], [ 246.09, -524.54, 19.99, 20.12, 0, 515753, "" ], [ 269.65, -524.51, 16.16, 20.69, 0, 1234497, "" ], [ 290.96, -524.33, 19.21, 22.07, 0, 1067589, "" ], [ 313.26, -524.96, 18.94, 21.13, 0, 1647665, "" ], [ 334.69, -524.42, 15.74, 20.2, 0, 166303, "" ], [ 112.17, -499.48, 19.01, 20.28, 0, 480841, "" ], [ 134.85, -499.06, 19.81, 19.98, 0, 1310242, "" ], [ 155.33, -499.32, 15.26, 20.52, 0, 1178550, "" ], [ 258.14, -499.24, 17.66, 21.37, 0, 424720, "" ], [ 280.33, -499.46, 19.9, 21.8, 0, 36821, "" ], [ 301.26, -499, 14.99, 21.52, 0, 804449, "" ], [ 320.14, -499.52, 16.45, 20.86, 0, 1917549, "" ], [ -64.51, -472.83, 14.41, 17.84, 0, 909669, "" ], [ -86.16, -473.15, 19.94, 20.05, 0, 666564, "" ], [ -129.77, -473.49, 17.17, 20.41, 0, 1067071, "" ], [ -150.7, -473.77, 18.65, 21.13, 0, 738288, "" ], [ -172.63, -473.67, 19.08, 21.63, 0, 1463538, "" ], [ -215.62, -473.79, 19.27, 22.06, 0, 827595, "" ], [ -238.46, -473.77, 20.06, 20.18, 0, 847290, "" ], [ -322.48, -473.39, 14.82, 20.15, 0, 833304, "" ], [ -341.6, -472.91, 16.75, 20.64, 0, 1696900, "" ], [ -16.14, -448.01, 16.42, 20.87, 0, 1726e3, "" ], [ -38.04, -447.09, 17.46, 20.33, 0, 85082, "" ], [ -60.09, -447.9, 19.4, 21.42, 0, 201755, "" ], [ -81.28, -447.72, 16.17, 20.65, 0, 1485200, "" ], [ -101.72, -447.28, 18.62, 20.85, 0, 262210, "" ], [ -124.47, -447.98, 17.33, 21.36, 0, 290869, "" ], [ -146.37, -448.02, 19.44, 21.37, 0, 1118272, "" ], [ -168.63, -447.09, 18.63, 21.49, 0, 1582083, "" ], [ -190.37, -447.51, 18.07, 20.32, 0, 124050, "" ], [ -213.01, -447.4, 17.18, 22.15, 0, 1540915, "" ], [ -234.3, -447.14, 19.52, 19.92, 0, 48385, "" ], [ -276.32, -448.04, 15.85, 21.07, 0, 139452, "" ], [ -297.98, -447.85, 16.45, 21.05, 0, 1416694, "" ], [ -337.8, -447.28, 19.94, 20.41, 0, 56797, "" ], [ 170.66, -447.63, 16.67, 19.05, 0, 90405, "" ], [ 229.29, -447.82, 15.52, 20.89, 0, 1790373, "" ], [ -19.92, -422.28, 17.67, 19.97, 0, 655540, "" ], [ -43.02, -421.64, 19.42, 20.01, 0, 502685, "" ], [ -148.91, -422.27, 17.72, 20.5, 0, 706186, "" ], [ -170.35, -422.37, 18.21, 21.87, 0, 1416950, "" ], [ -192.08, -421.65, 19.13, 20.13, 0, 1069847, "" ], [ -216.53, -421.43, 19.63, 21.2, 0, 507876, "" ], [ -237.14, -422.04, 15.64, 21.76, 0, 604369, "" ], [ -279.56, -422.16, 18.9, 20.32, 0, 399954, "" ], [ -322.07, -421.93, 15.72, 20.66, 0, 1635689, "" ], [ -342.01, -421.49, 17.38, 20.16, 0, 1080597, "" ], [ 44.19, -422.39, 15.46, 21.87, 0, 146951, "" ], [ 64.7, -421.93, 18.69, 20.81, 0, 1790797, "" ], [ 197.22, -422.17, 16.37, 17.58, 0, 1715103, "" ], [ 218.01, -421.8, 14.27, 19.25, 0, 1333408, "" ], [ 238.46, -422.36, 18.67, 20.23, 0, 1041301, "" ], [ 261.23, -421.79, 14.71, 17.33, 0, 378770, "" ], [ 299.99, -421.72, 16.26, 20.57, 0, 356476, "" ], [ 319.38, -421.62, 15.68, 20.64, 0, 284894, "" ], [ -187.06, -396.63, 15.02, 18.67, 0, 658233, "" ], [ -228.57, -396.21, 16.25, 17.84, 0, 256818, "" ], [ 42.4, -396.52, 15.68, 21.8, 0, 1178972, "" ], [ 62.38, -396.09, 18.13, 20.6, 0, 1950318, "" ], [ 84.84, -396.11, 16.08, 21.36, 0, 1374589, "" ], [ 105.5, -395.81, 18.61, 20.34, 0, 48382, "" ], [ 277.17, -395.88, 15.03, 19.3, 0, 132826, "" ], [ 298.31, -396.29, 20.03, 20.06, 0, 1162932, "" ], [ 319.61, -395.64, 16.1, 20.4, 0, 1956860, "" ], [ -23.55, -369.77, 17.04, 20.76, 0, 1712973, "" ], [ -44.72, -370.35, 15.84, 20.33, 0, 41466, "" ], [ -65.29, -370.29, 19.22, 21.38, 0, 1336388, "" ], [ -86.86, -370.14, 17.18, 20.68, 0, 723514, "" ], [ -132.9, -370.2, 17.73, 21.31, 0, 843214, "" ], [ -154.36, -369.73, 18.03, 20.89, 0, 1293744, "" ], [ -176.76, -370.51, 20.09, 20.7, 0, 1526087, "" ], [ -199.75, -370.51, 19.35, 19.96, 0, 1692653, "" ], [ -223.08, -370.66, 16.27, 20.38, 0, 1548579, "" ], [ -244.2, -370.33, 18.72, 20.77, 0, 1467303, "" ], [ -267.28, -369.9, 20.59, 21.14, 0, 1925967, "" ], [ -291.07, -370.51, 20.81, 20.37, 0, 1895752, "" ], [ -315.51, -369.96, 17.02, 20.46, 2, 1843593, "" ], [ -337.87, -370.58, 21.39, 20.87, 2, 1284146, "" ], [ 43.32, -369.97, 21.22, 22.2, 0, 904032, "" ], [ 66.56, -370.51, 18.53, 21.15, 0, 1738508, "" ], [ 89.11, -370.61, 15.23, 20.67, 0, 1299885, "" ], [ 110.89, -370.4, 21.07, 20.17, 0, 33416, "" ], [ 181.46, -370.45, 16.75, 21.5, 0, 246295, "" ], [ 201.87, -370.47, 18.2, 22.08, 0, 1583625, "" ], [ 222.66, -370.23, 16.46, 20.83, 0, 521013, "" ], [ 244.62, -369.71, 18.3, 19.09, 0, 1235938, "" ], [ 270.31, -370.02, 20.42, 20.43, 0, 1182166, "" ], [ 291.92, -370.13, 16.5, 20.04, 0, 1523253, "" ], [ 313.49, -370.3, 20.71, 20.85, 0, 1643173, "" ], [ 335.04, -370.61, 14.62, 19.21, 0, 1359889, "" ], [ -45.46, -343.88, 19.86, 21.84, 0, 1356319, "" ], [ -68.64, -344.64, 19.71, 21.43, 0, 992644, "" ], [ -90.55, -343.89, 17.17, 21.76, 0, 832537, "" ], [ -136.11, -343.97, 16.36, 20.53, 0, 1731951, "" ], [ -156.7, -343.75, 17.58, 21.4, 0, 1297078, "" ], [ -176.97, -343.78, 15.91, 21.03, 0, 120248, "" ], [ -221.58, -344.32, 18.98, 21.77, 0, 1474746, "" ], [ -243.07, -344.57, 16.83, 20.94, 0, 933906, "" ], [ -264.52, -344.6, 19.25, 20.29, 0, 795022, "" ], [ -309.58, -344.58, 16.3, 20.29, 2, 1187476, "" ], [ -329.82, -344.08, 17.05, 20.36, 2, 1642904, "" ], [ 178.6, -344.25, 20.61, 20.17, 0, 365648, "" ], [ 199.73, -344.1, 15.7, 21.71, 0, 1288103, "" ], [ 219.84, -344.18, 18.47, 21.89, 0, 1504386, "" ], [ 287.49, -344.21, 17.23, 21.09, 0, 181219, "" ], [ 308.97, -344.62, 18.9, 21.96, 0, 1637688, "" ], [ -26.96, -318.31, 20.66, 20.35, 0, 867195, "" ], [ -52.09, -318.29, 20.2, 20.97, 0, 861418, "" ], [ -75.9, -318.41, 20.9, 22.1, 0, 742100, "" ], [ -184.77, -317.89, 16.01, 20.49, 0, 587283, "" ], [ -268.06, -317.47, 17.58, 19.99, 2, 1321821, "" ], [ -287.88, -318.07, 15.88, 20.25, 2, 243281, "" ], [ -310.85, -317.86, 19.61, 20.85, 2, 874210, "" ], [ -333.78, -317.8, 19.47, 20.98, 2, 1264820, "" ], [ 38.92, -317.92, 17.51, 20.77, 0, 410638, "" ], [ 59.73, -318.39, 17.76, 21.95, 0, 1471500, "" ], [ 177.62, -317.83, 20.57, 21.14, 0, 1533237, "" ], [ 200.21, -318.23, 17.98, 21.94, 0, 1345290, "" ], [ 223.06, -317.42, 20.87, 19.92, 0, 1332055, "" ], [ 245.69, -318.14, 15.2, 17.51, 0, 1677701, "" ], [ 269.5, -317.45, 19.82, 21.06, 0, 895316, "" ], [ -226.6, -292.05, 16.38, 21.25, 2, 307286, "" ], [ -247.17, -291.39, 17.91, 20.19, 2, 1468638, "" ], [ -268.71, -292.01, 19.13, 22.18, 2, 260969, "" ], [ -290.74, -291.78, 19, 21.6, 2, 48537, "" ], [ -313.69, -291.8, 17.33, 20.36, 2, 1155328, "" ], [ -335.05, -291.21, 19.03, 21.69, 2, 1209464, "" ], [ -24.38, -264.78, 18.29, 20.93, 0, 1335867, "" ], [ -47.49, -265.61, 16.91, 20.54, 0, 193235, "" ], [ -66.78, -265.09, 15.65, 21.91, 0, 1472473, "" ], [ -86.68, -265, 18.09, 20.21, 0, 566393, "" ], [ -110.1, -265.62, 21.52, 21.19, 0, 524448, "" ], [ -134.77, -265.16, 17.58, 20.76, 0, 1337849, "" ], [ -155.87, -265.21, 18.35, 20.66, 0, 1437925, "" ], [ -177.34, -265.05, 17.63, 21.6, 2, 1930910, "" ], [ -224.07, -265.32, 20.21, 20.01, 2, 1529238, "" ], [ -245.94, -265.22, 16.33, 22.07, 2, 47515, "" ], [ -266.69, -265.1, 17.94, 21.77, 2, 1671583, "" ], [ -288.28, -265.42, 18.69, 21.23, 2, 1186954, "" ], [ -312.2, -264.88, 19.46, 21.16, 2, 375748, "" ], [ -333.3, -264.71, 16.22, 20.79, 2, 923676, "" ], [ 35.94, -264.84, 19.36, 20.29, 0, 1432492, "" ], [ 59.4, -265.68, 20.37, 21.93, 0, 1971170, "" ], [ 82.69, -265.38, 16.14, 19.91, 0, 1625296, "" ], [ 104.49, -265.69, 20.65, 19.98, 0, 1623617, "" ], [ 127.43, -264.99, 17.99, 21.75, 0, 714022, "" ], [ 148.46, -264.84, 16.79, 20.61, 0, 1536072, "" ], [ 172.54, -264.91, 20.62, 19.95, 0, 483821, "" ], [ 194.09, -265.61, 16.57, 19.94, 0, 1938790, "" ], [ 234.77, -264.75, 16.65, 20.76, 0, 1710820, "" ], [ 258.14, -265.34, 20.98, 20.41, 0, 1689804, "" ], [ 281.93, -265.33, 20.59, 20.42, 0, 1328133, "" ], [ -26.36, -239.21, 19.46, 20.26, 0, 973995, "" ], [ -49.93, -238.77, 18.4, 21.49, 0, 1140475, "" ], [ -70.31, -238.46, 16.23, 20.84, 0, 980918, "" ], [ -90.64, -238.56, 18.3, 20.39, 0, 1991792, "" ], [ -111.11, -238.8, 16.23, 20.44, 0, 248229, "" ], [ -132.9, -238.5, 17.58, 20.06, 2, 1909183, "" ], [ -153.92, -238.41, 17.55, 21.32, 2, 1432482, "" ], [ -175.7, -238.32, 19.69, 20.71, 2, 141601, "" ], [ -222.72, -238.41, 16.15, 21.6, 2, 323766, "" ], [ -242.04, -239.06, 16.41, 20.95, 2, 1384696, "" ], [ -261.98, -238.98, 17.32, 20.47, 2, 1502528, "" ], [ -282.6, -238.7, 17.45, 21.47, 2, 167283, "" ], [ -304.22, -238.55, 16.57, 20.54, 2, 1015045, "" ], [ -325.23, -238.87, 19.49, 21.68, 2, 784688, "" ], [ -346.42, -238.34, 16.27, 21.82, 2, 1902224, "" ], [ 238.09, -238.45, 19.46, 21.93, 0, 956305, "" ], [ 260.86, -238.94, 15.7, 21.81, 0, 1819177, "" ], [ 280.73, -238.69, 17.91, 20.45, 0, 1405305, "" ], [ -57.45, -212.8, 18.79, 21.17, 0, 1412226, "" ], [ -80.74, -212.21, 21.14, 22.01, 0, 585021, "" ], [ -103.18, -212.66, 17.69, 21.84, 2, 942363, "" ], [ -147.8, -212.05, 19.21, 20.45, 2, 992106, "" ], [ -169.34, -212.03, 17.34, 20.22, 2, 806767, "" ], [ -232.61, -211.96, 18.72, 20.13, 2, 1393126, "" ], [ -253.64, -212.85, 16.38, 20.36, 2, 1698562, "" ], [ -275.08, -212.48, 20.41, 19.98, 2, 866375, "" ], [ -319.05, -212.83, 20.02, 21.83, 2, 709757, "" ], [ -340.44, -212.24, 16.89, 20.25, 2, 1240294, "" ], [ 32.96, -212.56, 17.86, 21.75, 0, 1049230, "" ], [ 77.48, -212.06, 17.95, 21.62, 0, 241892, "" ], [ 99.09, -212.34, 19.32, 21.91, 0, 1048545, "" ], [ 121.48, -211.81, 18.93, 21.94, 0, 530056, "" ], [ 165.47, -212.02, 17.64, 21.73, 0, 1280211, "" ], [ 186.79, -212.42, 18.43, 19.95, 0, 1332134, "" ], [ 251.19, -211.96, 18.61, 20.44, 1, 1431687, "" ], [ 271.68, -212.51, 15.85, 20.87, 1, 693212, "" ], [ 292.3, -211.91, 19.06, 21.61, 1, 303215, "" ], [ 336.49, -211.82, 19.58, 21.04, 1, 1813620, "" ], [ -52.63, -186.04, 17.47, 18.91, 0, 1661996, "" ], [ -74.2, -186, 17.51, 20.96, 2, 83421, "" ], [ -96.25, -186.38, 20.29, 20.3, 2, 1543408, "" ], [ -118.22, -186.02, 17.17, 20.42, 2, 676850, "" ], [ -141.09, -186.52, 18.3, 21.08, 2, 66914, "" ], [ -163.91, -185.53, 21.03, 20.12, 2, 1821036, "" ], [ -186.87, -185.94, 17.17, 20.49, 2, 1272499, "" ], [ -207.79, -185.74, 14.33, 19.14, 2, 289790, "" ], [ -231.31, -186.41, 20.46, 21.13, 2, 325873, "" ], [ -252.88, -185.85, 16.74, 21.5, 2, 1266945, "" ], [ -273.03, -185.8, 16.33, 21.01, 2, 1207726, "" ], [ -294.35, -185.54, 19.93, 22.19, 2, 1257152, "" ], [ -317.41, -186.49, 16.16, 22.12, 2, 635296, "" ], [ -338.36, -186.55, 18.68, 21.52, 2, 1450442, "" ], [ 32.37, -185.77, 18.18, 19.09, 0, 851953, "" ], [ 54.16, -186.48, 17.49, 22.2, 0, 1907634, "" ], [ 75.64, -185.69, 15.77, 20.46, 0, 597911, "" ], [ 96.34, -186.44, 19.29, 20.74, 0, 945691, "" ], [ 117.66, -185.71, 17.45, 21.71, 0, 1368193, "" ], [ 139.46, -186.19, 19.45, 20.21, 0, 1553401, "" ], [ 164.26, -186.29, 20.12, 20.32, 1, 956045, "" ], [ 187.46, -185.69, 19.35, 20.34, 1, 1705508, "" ], [ 231.92, -186.28, 16.05, 21.12, 1, 1656370, "" ], [ 254.93, -185.76, 20.39, 22.2, 1, 86689, "" ], [ -54.65, -159.45, 18.59, 20.71, 2, 680180, "" ], [ -76.36, -159.74, 17.66, 20.26, 2, 1127971, "" ], [ -96.47, -159.41, 15.72, 22.11, 2, 614617, "" ], [ -116.19, -160.06, 17.39, 20.94, 2, 954453, "" ], [ -139.88, -160.26, 19.37, 21.1, 2, 162368, "" ], [ -162.23, -159.33, 18.64, 20.08, 2, 780814, "" ], [ -183.67, -159.56, 17.57, 21.22, 2, 811626, "" ], [ -229.2, -160.01, 18.6, 21.34, 2, 1433136, "" ], [ -251.33, -160.23, 19.42, 21.35, 2, 841179, "" ], [ 32.5, -159.83, 18.77, 22.14, 0, 33058, "" ], [ 54.61, -159.88, 18.43, 20, 0, 1454505, "" ], [ 78.18, -159.91, 18.1, 21.46, 1, 1245864, "" ], [ 99.95, -160.37, 18.25, 20.95, 1, 583488, "" ], [ 122.33, -160.24, 19.74, 20.98, 1, 1508364, "" ], [ 143.73, -160.24, 16.06, 20.84, 1, 1582688, "" ], [ 167.51, -160.34, 20.79, 21.85, 1, 114371, "" ], [ 190.97, -159.87, 18.93, 22.08, 1, 1506286, "" ], [ 231.34, -159.59, 17.52, 20.5, 1, 1829998, "" ], [ 253.13, -159.55, 15.66, 21.53, 1, 260813, "" ], [ -30.06, -133.45, 16, 20.69, 2, 410332, "" ], [ -53.2, -134.38, 20.44, 22.14, 2, 949812, "" ], [ -77.15, -133.94, 20.45, 22.17, 2, 1205248, "" ], [ -98.72, -133.47, 15.64, 20.32, 2, 1893003, "" ], [ -119.26, -134.31, 18.31, 21.79, 2, 1005560, "" ], [ -140.94, -133.73, 15.74, 20.68, 2, 1145287, "" ], [ 30.2, -133.78, 18.43, 21.25, 1, 1454787, "" ], [ 53.26, -133.85, 21.09, 21.48, 1, 1142955, "" ], [ 76.98, -134.09, 17.09, 21.91, 1, 1043657, "" ], [ 97.22, -134.15, 16.28, 21.55, 1, 1866101, "" ], [ 117.01, -133.85, 16.71, 21.09, 1, 880257, "" ], [ 136.83, -133.87, 16.04, 20.79, 1, 835540, "" ], [ 159.77, -133.37, 18.89, 20.46, 1, 1704615, "" ], [ 182.33, -133.84, 19.59, 19.9, 1, 1028075, "" ], [ 204.02, -133.99, 14.75, 18.11, 1, 77203, "" ], [ 246.87, -133.49, 17.18, 21.58, 1, 1450419, "" ], [ -122.39, -108.23, 16.62, 21.96, 2, 1662959, "" ], [ -144.44, -107.98, 17.2, 20.84, 2, 1077107, "" ], [ 30.71, -108.24, 18.22, 20.75, 1, 1549758, "" ], [ 53.64, -107.89, 20.89, 21.62, 1, 229767, "" ], [ 78.91, -107.73, 20.21, 21.1, 1, 544525, "" ], [ 101.22, -108.1, 17.41, 20.09, 1, 1206479, "" ], [ 122.16, -108.25, 18.33, 20.07, 1, 1302019, "" ], [ 145.25, -108, 21.41, 21.17, 1, 481636, "" ], [ 169.12, -108.4, 17.07, 19.97, 1, 1255535, "" ], [ 189.02, -108.14, 16.33, 20.22, 1, 1381633, "" ], [ 235.53, -107.69, 21.25, 21.22, 1, 1044603, "" ], [ 261.62, -108.52, 21.04, 20.08, 1, 1603585, "" ], [ -157.76, -82.52, 18.64, 20.3, 2, 1244479, "" ], [ -180.43, -81.89, 20.55, 20.48, 2, 1630017, "" ], [ -340.7, -81.95, 16.63, 21.77, 2, 1846396, "" ], [ 74.72, -82.03, 16.31, 20.13, 1, 1777004, "" ], [ 94.53, -81.97, 17.16, 21.68, 1, 1952195, "" ], [ 159.11, -81.78, 17.71, 20.38, 1, 517326, "" ], [ 179.46, -82.66, 16.01, 21.58, 1, 473976, "" ], [ 200.88, -81.76, 19.99, 20.71, 1, 422665, "" ], [ 246.46, -82.65, 15.67, 20.81, 1, 533692, "" ], [ 266.1, -81.75, 16.44, 22.11, 1, 1623540, "" ], [ -234.79, -56.65, 19.06, 21.65, 2, 1855520, "" ], [ -343.45, -56.32, 20.11, 21.02, 2, 764827, "" ], [ 140.83, -56.25, 16.56, 20.01, 1, 407471, "" ], [ 164.1, -56.72, 20.73, 22.15, 1, 681908, "" ], [ 231.64, -56.1, 17.55, 22.11, 1, 389232, "" ], [ 254.39, -56.56, 18.35, 20.4, 1, 190901, "" ], [ 277.22, -56.39, 18.72, 17.71, 1, 360630, "" ], [ -237.18, -30.45, 16.42, 20.26, 2, 1261550, "" ], [ -347.5, -30.95, 19.51, 21.02, 2, 629389, "" ], [ 264.76, -31.12, 17.99, 18.87, 1, 119383, "" ], [ -151.3, 21.09, 18.35, 20.54, 2, 45436, "" ], [ -174.13, 20.58, 21.03, 21.04, 2, 1920027, "" ], [ -198.3, 21.06, 21.36, 20.48, 2, 853924, "" ], [ -222.55, 21.22, 20.84, 20.86, 2, 1393132, "" ], [ -247.37, 20.97, 17.76, 21.52, 2, 799125, "" ], [ -268.6, 20.95, 17.67, 19.98, 2, 1374698, "" ], [ -309.66, 20.7, 19.5, 21.87, 2, 52687, "" ], [ -332.98, 21.19, 17.97, 20.37, 2, 564305, "" ], [ 200.35, 21.21, 16.04, 22.19, 1, 1870380, "" ], [ 243.55, 20.28, 16.01, 21.54, 1, 178967, "" ], [ -151.95, 46.45, 21.5, 20.53, 3, 963652, "" ], [ -176.1, 46.34, 19.86, 21.66, 3, 179105, "" ], [ -199.57, 46.74, 19.87, 20.75, 3, 1441520, "" ], [ -243.56, 46.49, 18.26, 20.76, 3, 1436352, "" ], [ -265.59, 46.71, 19.47, 20.64, 3, 1557182, "" ], [ -331.62, 46.48, 17.4, 20.38, 2, 1948725, "" ], [ 154.75, 46.46, 18.28, 22.07, 1, 1803999, "" ], [ 175.6, 46.93, 17.54, 21.96, 1, 303065, "" ], [ 198.21, 46.86, 21.23, 20.65, 1, 579538, "" ], [ 244.73, 46.2, 19.38, 20.42, 1, 169346, "" ], [ 267.91, 46.21, 20.62, 21.17, 1, 1071625, "" ], [ -128.06, 72.41, 16.33, 20.36, 3, 1242959, "" ], [ -149.52, 73.14, 17.39, 20.03, 3, 1570103, "" ], [ -169.94, 73.42, 17.21, 21.93, 3, 373615, "" ], [ -190.23, 72.69, 16.89, 20.63, 3, 905642, "" ], [ -212.95, 72.85, 21.51, 21.01, 3, 1136551, "" ], [ -237.55, 73.02, 17.01, 21.21, 3, 1585714, "" ], [ -258.06, 72.54, 17.62, 20.51, 3, 388680, "" ], [ -323.58, 73.19, 18.53, 20.02, 3, 672963, "" ], [ -346.2, 72.85, 20.12, 20.89, 3, 1635341, "" ], [ 151.39, 73.07, 19.2, 21.75, 1, 1224404, "" ], [ 172.79, 72.5, 16.5, 21.47, 1, 1743984, "" ], [ 240.34, 72.72, 20.09, 21.61, 1, 1776829, "" ], [ 262.07, 72.38, 16.46, 20.27, 1, 1362128, "" ], [ 283.73, 72.58, 19.74, 21.35, 1, 486744, "" ], [ -130.61, 99.36, 16.89, 18.25, 3, 315098, "" ], [ -154.33, 99.26, 18.55, 21.97, 3, 1466585, "" ], [ -177.25, 99.51, 20.42, 20.7, 3, 113368, "" ], [ -198.95, 99.04, 16.91, 21.32, 3, 119921, "" ], [ -220.71, 99.38, 20.41, 20.73, 3, 1366260, "" ], [ -244.63, 99.44, 16.99, 20.25, 3, 1231444, "" ], [ -266.08, 99.71, 18.2, 19.23, 3, 1731405, "" ], [ -310.86, 98.98, 19.17, 21.7, 3, 451339, "" ], [ -334.74, 99.5, 17.8, 20.67, 3, 1496525, "" ], [ 149.64, 98.78, 16.85, 20.46, 1, 1205370, "" ], [ 215.08, 99.64, 18.93, 21.63, 1, 744271, "" ], [ 239.86, 99.27, 20.35, 20.84, 1, 693349, "" ], [ 262.58, 98.71, 18.2, 21.83, 1, 885430, "" ], [ -194.43, 125.71, 17.07, 21.77, 3, 993521, "" ], [ -215.31, 125.93, 17.7, 20.95, 3, 93871, "" ], [ -238.48, 125.42, 17.99, 20.57, 3, 1395884, "" ], [ -325.24, 125.32, 19.83, 20.32, 3, 1550499, "" ], [ -347.86, 125.9, 18.72, 20.13, 3, 332871, "" ], [ 197.26, 125.83, 17.87, 21.45, 1, 1787572, "" ], [ 218.48, 126.09, 17.3, 21.19, 1, 104964, "" ], [ 240.27, 125.47, 16.7, 22.13, 1, 375585, "" ], [ -116.88, 151.58, 17.22, 20.04, 3, 1451390, "" ], [ -137.39, 151.83, 17.19, 22.15, 3, 688727, "" ], [ -203.22, 151.79, 15.98, 21.11, 3, 1134220, "" ], [ -314.12, 152.42, 15.8, 20.58, 3, 1573884, "" ], [ -336.09, 152.11, 17.04, 20.65, 3, 684576, "" ], [ -355.86, 151.66, 13.65, 19.29, 3, 1728824, "" ], [ 19.01, 152.15, 18.99, 20.8, 1, 1535563, "" ], [ 41.91, 152.29, 20.89, 19.97, 1, 1542201, "" ], [ 65.02, 152.32, 15.88, 20.54, 1, 1631630, "" ], [ 84.79, 152.57, 17.25, 21.41, 1, 851223, "" ], [ 105.64, 151.8, 18.06, 20.21, 1, 1372726, "" ], [ 127.54, 152.34, 18.52, 20.19, 1, 882681, "" ], [ 171.63, 152.14, 18.94, 21.52, 1, 296814, "" ], [ 195.41, 151.71, 21.37, 21.62, 1, 821635, "" ], [ 219.59, 152.34, 19.88, 20.31, 1, 721921, "" ], [ -96.6, 178.42, 21.02, 20.01, 3, 704e3, "" ], [ -119.7, 178.89, 18.64, 20.2, 3, 1180923, "" ], [ -342.87, 178.47, 19.01, 21.46, 3, 98729, "" ], [ 61.97, 178.03, 15.64, 21.11, 1, 1747123, "" ], [ 82.26, 178.59, 17.76, 20.77, 1, 1120241, "" ], [ 103.23, 178.21, 17.96, 20.72, 1, 85315, "" ], [ -309.32, -106.31, 15.82, 16.61, 2, 1487674, "" ], [ 95.49, -456.68, 15.3, 18.85, 0, 1535177, "" ], [ 63.1, -466.64, 13.62, 17.28, 0, 723070, "" ], [ 131, -332.4, 17.27, 17.92, 0, 1469778, "" ], [ -145.9, 188.27, 13.99, 17.89, 3, 1210327, "" ], [ -219.01, -102.56, 17.1, 19.44, 2, 1730795, "" ], [ -23.12, -209.46, 13.73, 16.54, 0, 1001153, "" ], [ -223.47, 50.51, 13.46, 17.34, 3, 1489247, "" ], [ -164.61, -40.93, 14.47, 18.04, 2, 1123857, "" ], [ -153.96, -396.59, 17.32, 18.87, 0, 1691507, "" ], [ 302.43, 23.27, 15.99, 17.58, 1, 1298929, "" ], [ 43.6, 190.01, 13.52, 17.68, 1, 1676780, "" ], [ -304.47, -37.92, 13.9, 16.6, 2, 1466399, "" ], [ -298.02, -485, 14.3, 19.03, 0, 1015558, "" ], [ -17.56, -171.02, 14.29, 19.84, 0, 1653718, "" ], [ 138.98, -404.17, 15.32, 20.02, 0, 788317, "" ], [ -121.69, -74.65, 16.83, 20.25, 2, 907003, "" ], [ -19.11, -107.3, 15.24, 19.08, 1, 349176, "" ], [ -301.01, 46.46, 13.46, 17.79, 2, 1365273, "" ], [ -10.57, -344.34, 17.19, 17.89, 0, 826523, "" ], [ 94.54, 25.54, 16.54, 18.19, 1, 933491, "" ], [ -181.97, -36.04, 13.41, 18.89, 2, 1706346, "" ], [ -345.63, -398.75, 15.56, 17.12, 0, 759107, "" ], [ -310.08, 176.65, 13.59, 18.73, 3, 1695051, "" ], [ -123.76, -215.4, 17.31, 16.87, 2, 1783293, "" ], [ 236.39, -492.78, 14.27, 16.32, 0, 897298, "" ], [ -196.61, -343.13, 15.73, 20.49, 0, 326335, "" ] ];

const fields28 = [ [ "bed", 117.77, -417.65, 10.42, 12.05, 1.41, 8278 ], [ "bed", 56.41, -218.84, 11.55, 12.29, 1.56, 9601 ], [ "bed", 340.86, -663.18, 9.29, 14.3, 1.733, 2731 ], [ "bed", 42.72, -341.04, 8.16, 10.4, 1.434, 4087 ], [ "bed", 342.31, -604.3, 9.86, 9.64, 1.462, 2329 ], [ "fallow", 19.63, 193.63, 14.36, 14.99, 1.64, 8835 ], [ "woodlot", 291.84, 151.5, 11.02, 14.94, -.122, 2708 ], [ "bed", 146.56, -662.27, 8.97, 18.84, -.054, 6628 ], [ "fallow", -88.42, 160.96, 9.62, 9.17, .083, 2989 ], [ "bed", -354.81, -291.81, 8.43, 13.75, .133, 4226 ], [ "fallow", -198.03, -633.18, 16.45, 15.55, 1.673, 779 ], [ "fallow", 334.45, -152.27, 16.76, 13.29, 1.469, 1283 ], [ "bed", -193.39, -477.82, 7.49, 11.47, 1.475, 2515 ], [ "woodlot", -295.07, -150.38, 10.81, 9.96, 1.381, 6920 ], [ "bed", -272.39, -604.79, 8.65, 16.46, 1.595, 2260 ], [ "woodlot", -11.31, -642.56, 15.92, 16.26, 1.53, 7409 ], [ "bed", 310.63, 52.78, 13.54, 9.67, -.053, 3603 ], [ "bed", -301.81, -632.2, 7.44, 9.63, 1.563, 6499 ], [ "bed", 60.01, -613.7, 13.03, 8.03, .074, 9001 ], [ "woodlot", -359.83, -271.42, 7.96, 8.71, .059, 9882 ], [ "bed", -5.71, -318.14, 16.36, 10.01, -.001, 379 ], [ "fallow", 103.9, -663.14, 12, 10.26, -.181, 6408 ], [ "bed", 265.48, -625.24, 8.61, 12.08, -.176, 9476 ], [ "bed", 331.96, -332.77, 13.69, 15.36, 1.632, 7247 ], [ "fallow", -19.85, -471.61, 13.61, 8.32, .002, 8866 ], [ "fallow", -357.54, 37.37, 15.74, 11.55, 1.606, 6817 ], [ "woodlot", -295.07, -602.4, 12.73, 12.28, .005, 1868 ], [ "woodlot", -283.11, -476.01, 7.43, 12.31, .099, 6405 ], [ "thresh", 326.84, 48.01, 14.05, 12, 1.547, 7992 ], [ "bed", -146.91, -603.16, 11.17, 15.98, 1.632, 9439 ], [ "bed", -138.54, -630.29, 14.98, 9.42, 1.521, 3648 ], [ "bed", 249.89, -596.43, 15.95, 10.49, -0, 9576 ], [ "woodlot", -263.29, 135.24, 7.69, 9.06, 1.668, 9798 ], [ "bed", -109.78, -601.34, 14.66, 11.87, -.121, 2700 ], [ "thresh", 151.01, -599.64, 10, 12, 1.535, 3603 ], [ "thresh", -199.14, -608.36, 11.48, 13.69, .086, 3942 ], [ "bed", -249.75, -634.19, 11.9, 17.52, -.113, 9494 ], [ "woodlot", -42.54, -471.3, 13.44, 13.47, -.142, 6849 ], [ "woodlot", -55.7, 154.96, 7.49, 17.28, 1.453, 8909 ], [ "thresh", 26.12, 172.13, 10.72, 12, -.108, 1096 ], [ "bed", 357.58, -215.19, 9.39, 10.75, 1.658, 6525 ], [ "bed", 317.46, 74.26, 10.18, 17.98, 1.505, 3086 ], [ "thresh", 121.12, -58.38, 10, 12, 1.679, 4765 ], [ "bed", 166.07, 214.57, 13.94, 9.36, -.063, 8833 ], [ "bed", -332.13, 204.34, 16.54, 10.23, 1.71, 1123 ], [ "fallow", 311.65, -616.89, 14.79, 9.29, 1.755, 9264 ], [ "thresh", -271.23, 118.87, 10, 12, .038, 5924 ], [ "woodlot", 242.27, -34.39, 10.79, 13.21, .182, 7762 ], [ "bed", -357.07, 101.49, 7.53, 9.61, .034, 2136 ], [ "woodlot", -132.93, -644.71, 8.55, 15.26, 1.623, 7493 ], [ "woodlot", 66.16, -634.94, 12.22, 8.54, -.176, 335 ], [ "bed", 343.22, 32.51, 13.56, 9.77, 1.545, 9062 ], [ "bed", 318, -439.1, 7.38, 15.11, 1.501, 8159 ], [ "woodlot", -85.74, -642.98, 14.46, 17.79, .095, 1948 ], [ "woodlot", 338.74, -239.25, 8.49, 17.67, .14, 9611 ], [ "woodlot", -354.98, -170.55, 11.16, 15.94, -.087, 3963 ], [ "bed", -316.02, -.05, 10.13, 18.79, 1.531, 4142 ], [ "bed", 295.87, -668.51, 12.55, 16.66, 1.385, 5690 ], [ "thresh", -169.28, -609.72, 10, 12, -.003, 8022 ], [ "thresh", -314.89, -630.08, 10, 12, -.128, 922 ], [ "bed", -357.11, 12.8, 12.62, 13.4, .032, 3648 ], [ "bed", 61.46, -668.88, 15.57, 10.32, 1.528, 9466 ], [ "fallow", 12.86, -665.16, 12.46, 8.43, 1.486, 6287 ], [ "woodlot", -73.7, 186.81, 14.8, 14.76, 1.743, 59 ], [ "bed", 162.75, -652.12, 16.1, 8.05, .121, 8935 ], [ "woodlot", 285.94, 100.01, 11.68, 14.92, .043, 344 ], [ "bed", 300.55, -318.27, 14.17, 18.49, 1.582, 8585 ], [ "bed", 261.12, 183.4, 7.8, 17.91, .079, 5821 ], [ "bed", 268.33, 140, 13.59, 14.98, -.087, 267 ], [ "fallow", 123.88, -399.67, 9.12, 15.68, -.008, 4031 ], [ "thresh", -316.57, 217.43, 10, 12, .005, 4148 ], [ "bed", -190.63, -594.67, 12.31, 10.28, .093, 5026 ], [ "woodlot", 127.72, -669.32, 12.07, 16.74, .129, 5993 ], [ "thresh", 325.41, 108.82, 12.61, 14.13, 1.494, 4326 ], [ "thresh", -276.08, -148.61, 12.57, 12, .182, 4435 ], [ "woodlot", -32.63, 89.82, 9.55, 8.36, 1.613, 501 ], [ "bed", 270.34, 120.24, 14.32, 13.92, -.113, 6157 ], [ "thresh", 96.09, -602.6, 14.13, 12.12, .049, 5937 ], [ "woodlot", 221.7, 180.3, 7.48, 10.52, 1.751, 6400 ], [ "bed", -315.29, -157.55, 11.04, 17.62, 1.756, 2976 ], [ "bed", 202.23, 204.47, 10.03, 14.43, 1.395, 5005 ], [ "woodlot", 350.3, -308.45, 12.09, 10.69, 1.439, 1735 ], [ "bed", 83.88, -588.75, 13.27, 10.42, -.077, 5685 ], [ "woodlot", -290.13, -97.32, 9.69, 11.11, 1.581, 5340 ], [ "bed", 248.61, -669.98, 10.59, 17.54, .019, 3148 ], [ "woodlot", -228.65, -79.19, 7.81, 17.22, -.108, 5528 ], [ "bed", 243.37, -336.33, 13.02, 8.26, 1.588, 5457 ], [ "bed", 172.13, -497.79, 14.35, 10.02, -.116, 3894 ], [ "fallow", -8.16, -364.7, 7.74, 15.66, -.005, 8994 ], [ "bed", 55.8, -593.41, 10.03, 15.4, -.082, 9806 ], [ "thresh", 160.28, 184.01, 11.57, 12, 1.582, 6081 ], [ "woodlot", -270.76, -484.91, 13.11, 9.1, 1.458, 9958 ], [ "woodlot", 87.02, 81.94, 15.83, 12.81, .084, 174 ], [ "woodlot", 332, -310.72, 7.81, 11.01, .072, 2384 ], [ "thresh", 155.16, 199.69, 10.23, 12, .171, 7214 ], [ "bed", 337.06, -264.62, 13.26, 11.27, 1.704, 7835 ], [ "bed", 312.8, -602.05, 7.15, 16.29, 1.675, 3e3 ], [ "woodlot", -219.81, -625.34, 11.15, 17.38, -.122, 8048 ], [ "bed", 327.96, 11.13, 10.77, 15.07, 1.59, 1188 ], [ "woodlot", -361.42, -78.27, 7.44, 10.94, 1.504, 9682 ], [ "woodlot", 301.21, 70.49, 9.25, 8.05, 1.481, 3645 ], [ "woodlot", 269.91, -477.45, 9.84, 9.67, .105, 5216 ], [ "bed", -68.76, -642.6, 9.44, 10.58, -.18, 7576 ], [ "thresh", -107.6, -359.17, 12.89, 12, .078, 6174 ], [ "woodlot", 52.21, -565.99, 11.87, 16.44, -.074, 6354 ], [ "woodlot", -81.28, 88.69, 8.21, 10.44, 1.597, 2805 ], [ "thresh", -129.19, -600.99, 10.52, 15.14, -.156, 2774 ], [ "woodlot", 298.5, -235.86, 12.18, 12.22, 1.713, 9281 ], [ "bed", 339.39, -579.25, 7.89, 13.44, 1.405, 7041 ], [ "bed", 233.81, -629.92, 15.41, 9.07, 1.635, 5936 ], [ "thresh", 283.68, -152.95, 16.91, 12, .124, 8589 ], [ "fallow", -193.52, 2.71, 14.27, 8.33, -.092, 9780 ], [ "bed", -109.06, -334.86, 9.14, 14.13, 1.569, 2230 ], [ "woodlot", -5.23, -407.07, 14.15, 10.26, .171, 1890 ], [ "bed", -112.31, 100.15, 9.89, 11.48, .039, 5969 ], [ "woodlot", 320.92, -268.78, 8.49, 8.93, .176, 6130 ], [ "fallow", 298.66, -444.24, 15.78, 11.57, .147, 3105 ], [ "fallow", 188.67, -665.2, 8.74, 8.66, 1.57, 5982 ], [ "woodlot", 210.11, -668.28, 15.94, 12.72, 1.616, 832 ], [ "bed", -278.41, -633.66, 14.02, 13.55, 1.527, 8463 ], [ "bed", 275.2, -646.84, 16.73, 11.82, 1.692, 3326 ], [ "woodlot", 317.55, -646.24, 8.39, 13.94, -.024, 7242 ], [ "woodlot", 339.68, -397.2, 10.35, 17.66, .053, 8564 ], [ "woodlot", 274.19, -663.87, 12.11, 11.45, 1.632, 4245 ], [ "bed", 340.26, -173.07, 13.73, 17.28, 1.599, 9850 ], [ "fallow", -255.61, 1.26, 12.5, 18.22, 1.646, 848 ], [ "woodlot", 68.8, -600.69, 9.84, 8.92, .035, 7126 ], [ "woodlot", 300.45, 85.61, 9.17, 11.13, 1.455, 9534 ], [ "woodlot", 178.34, 23.03, 13.84, 8.32, 1.621, 5061 ], [ "fallow", 323.84, -575.43, 15.84, 10.05, 1.659, 2334 ], [ "bed", 268.33, -609.62, 13.2, 11.51, -.104, 6727 ], [ "bed", -176.85, -587.23, 11.89, 8.3, 1.744, 9324 ], [ "bed", 82.07, -609.62, 9.37, 8.24, 1.507, 2823 ], [ "fallow", 248.67, -650.05, 7.19, 8.5, 1.543, 4753 ], [ "fallow", -246.78, -601.71, 11.56, 10.84, -.141, 9044 ], [ "fallow", -37.69, -216.78, 7.72, 10.26, -.138, 240 ], [ "thresh", 336.12, -419.2, 10, 13.89, 1.64, 8165 ], [ "fallow", 218.88, -492.83, 13.62, 15.79, 1.622, 1317 ], [ "fallow", -51.16, -645.53, 16.13, 10.98, .083, 9161 ], [ "fallow", 182.69, 172.46, 8.64, 8.63, 1.685, 1399 ], [ "bed", -56.64, 178.15, 16.47, 10.86, 1.506, 8228 ], [ "fallow", 54.37, 96.6, 8.18, 16.6, 1.606, 9614 ], [ "bed", 18.21, 98.16, 8.45, 12.49, 1.533, 7932 ], [ "fallow", -93.84, -417.16, 8.57, 8.35, 1.507, 5826 ] ];

function batch24() {
  let mats = new Map, cache = new Map, P = (new T.Color, new T.Vector3), N = new T.Vector3;
  let current, stamp;
  return {
    block: function(x, z, id) {
      stamp = id;
      current = [ x, z ];
    },
    put: function(mat, x, y, z, w, h, d, a = 0, tone = 1, axis = 0, pitch = 0, detail = !1) {
      const key = [ mat, Math.floor((x + 17) / 54), Math.floor((z + 7) / 54), detail ? 1 : 0 ].join("/");
      let q = mats.get(key);
      if (!q) {
        q = {
          m: mat,
          p: [],
          n: [],
          u: [],
          c: [],
          f: [],
          detail: detail
        };
        mats.set(key, q);
      }
      const m = dummy;
      m.position.set(x, y, z);
      m.rotation.set(pitch, a, 0, "YXZ");
      m.scale.set(w, h, d);
      m.updateMatrix();
      const g = geo.box, base = q.p.length / 3, v = (g.attributes.uv, g.attributes.position), nn = g.attributes.normal;
      const off = .3 * Math.sin(38.43 * (x + z) + 139 * y);
      for (let k = 0; k < 24; k++) {
        const i = nn.getX(k) ? 2 : 0, j = nn.getY(k) ? 2 : 1;
        P.fromBufferAttribute(v, k);
        N.fromBufferAttribute(nn, k).applyQuaternion(m.quaternion);
        let U = P.getComponent(i) * [ w, h, d ][i], V = P.getComponent(j) * [ w, h, d ][j];
        let wood = 1 === axis && ![ "masonry", "stone23", "step", "head", "old" ].includes(mat);
        wood && Math.abs([ w, h, d ][i]) > Math.abs([ w, h, d ][j]) && ([U, V] = [ V, U ]);
        P.applyMatrix4(m.matrix);
        let weather = 1;
        y < 2.75 && h > .51 && N.y < .51 && (weather *= P.y < .34 ? .57 + .22 * off : 1.036 + .13 * off);
        const col = weather * tone * (.855 + .138 * N.y + .037 * N.x);
        q.p.push(P.x, P.y, P.z);
        q.n.push(N.x, N.y, N.z);
        q.u.push(U / (wood ? .96 : 2 === axis ? 1.52 : 2.24) + off, V / (wood ? 2.18 : 2 === axis ? 1.426 : 1.44) + (1 !== j || wood ? off : y / 1.44));
        q.c.push(col, col, col);
      }
      for (let i of g.index.array) q.f.push(base + i);
    },
    emit: function() {
      for (let {m: m, p: p, n: n, u: u, c: c, f: f, detail: detail} of mats.values()) {
        const g = new T.BufferGeometry;
        for (let [key, a, w] of [ [ "position", p, 3 ], [ "normal", n, 3 ], [ "uv", u, 2 ], [ "color", c, 3 ] ]) g.setAttribute(key, new T.Float32BufferAttribute(a, w));
        g.setIndex(f);
        cache.has(m) || cache.set(m, materialWithVertex23(m));
        let o = direct(g, m);
        o.material = cache.get(m);
        o.userData.sourceName = m;
        o.userData.arch24 = !0;
        o.userData.detail24 = detail;
        p.length = n.length = u.length = c.length = f.length = 0;
      }
      mats.clear();
    }
  };
}

const samples24 = [];

const sacredSites24 = [], floors24 = [];

function floor24(label, X, Z, a, w, back, front, h, stair = 0) {
  floors24.push({
    label: label,
    X: X,
    Z: Z,
    a: a,
    C: Math.cos(a),
    S: Math.sin(a),
    w: w,
    back: back,
    front: front,
    h: h,
    stair: stair
  });
}

function tablet24(f, x, y, z, r, wood) {
  f.put("memorial24", wood, x, y, z, r, r, r);
  f.put("memTrim24", "gilt24", x, y, z, r, r, r, .91);
}

function incense24(f, x, y, z, span) {
  const {box: B, put: P, beam: L} = f;
  P("urn24", "tarnish24", x, y, z, 1, 1, 1, 1.1);
  P("bar", "stone23", x, y + .268, z, .279, .033, .279, .94);
  for (let i = -1; i <= 1; i++) {
    L("chest24", x + .052 * i, y + .246, z, x + .083 * i, y + .677 + .027 * i, z - .017, .008, !1);
    P("bar", "gray24", x + .083 * i, y + .667 + .027 * i, z - .017, .009, .032, .009);
  }
  for (let k of [ -1, 1 ]) {
    const u = x + k * span;
    P("pricket24", "brass24", u, y, z, 1, 1, 1, .96);
    P("bar", "ochre24", u, y + .729, z, .067, .314, .067, 1.27);
    P("bar", "ink24", u, y + .895, z, .006, .026, .006);
    P("rit24", "tarnish24", x + .567 * span * k, y, z + .048, .939, .942, .939);
  }
}

function sacred24(title, id, X, Z, a, w, d, H, half, h, wall, wood, porch) {
  const f = frame23(X, h, Z, a), {pt: pt, put: P, box: B, beam: L} = f;
  const wide = id < 3, ext = id >= 20;
  const lock = (x, z, b, d) => {
    let [X, _, Z] = pt(x, 0, z);
    oriented14.push([ X, Z, Math.cos(a), Math.sin(a), .5 * b + .208, .5 * d + .208 ]);
  };
  const skin = (m, x, y, z, b, l, r, t = 1) => panelBox(m, ...pt(x, y, z), b, l, r, a, 3.47, t);
  const pi = Math.PI, ht = H - h, post = half - .129, gate = ext ? 2.696 : 2.846;
  let shade = wide ? "lac24" : 4 === id ? "verd24" : "plum24";
  const far = .22 - d;
  const tableZ = 2.88 - d;
  floor24(title, X, Z, a, w + .88, d + .49, porch + (ext ? .53 : .49), h, 3.01);
  sacredSites24.push({
    title: title,
    X: X,
    Z: Z,
    a: a,
    w: w,
    d: d,
    enter: 3.4,
    stop: Math.max(.34, d - 3.91),
    id: id
  });
  skin(wall, 0, .5 * ht, far, w, ht, .414);
  skin("slip24", 0, .445 * ht, far + .21, w - .49, .89 * ht, .092);
  lock(0, far, w, .464);
  B("post23", 0, ht - .135, -d / 2, w, .213, d);
  for (let j = -4; j < 5; j++) B(wood, j * w / 10, ht - .326, -d / 2, .125, .208, d);
  for (let j = 0; j < 3; j++) B(wood, 0, ht - .489, -.56 - (d - 1.12) * j / 2, w, .183, .179);
  let n = Math.ceil(w / .66), nz = Math.ceil(d / .736);
  for (let i = 0; i < n; i++) for (let j = 0; j < nz; j++) B("gray24", w * ((i + .5) / n - .5), .003, -(j + .5) * d / nz, w / n - .013, .024, d / nz - .009, .695 + .072 * Math.cos(i + 17 * j));
  B(wood, 0, .5 * (ht + gate), .014, 2 * half + .06, ht - gate, .224);
  B(wood, 0, .044, 0, 2 * half, .096, .191);
  B("stone23", 0, -.017, .107, 2.01, .049, .283);
  for (let k of [ -1, 1 ]) {
    skin(wall, k * (.5 * w - .173), .5 * ht, .5 * -d, .346, ht, d);
    skin("slip24", k * (.5 * w - .37), .452 * ht, .5 * -d, .069, .904 * ht, d - .49);
    lock(k * (.5 * w - .171), .5 * -d, .369, d);
    let span = .5 * w - half;
    skin(wall, k * (half + .5 * span), .5 * ht, -.174, span, ht, .334);
    skin("old", k * (half + .5 * span), .286, -.146, span, .572, .363);
    lock(k * (half + .5 * span), -.189, span, .421);
    const tx = k * (post - .071), dz = post - .073;
    B(wood, post * k, .5 * gate, .016, .174, gate, .274);
    B(wood, tx, .5 * gate, .5 * -dz, .113, gate - .047, dz, .82);
    for (let i = 0; i < 8; i++) B(wood, tx - .064 * k, .5 * gate, -(i + .5) * dz / 8, .054, gate - .117, dz / 8 - .005, .887 + .104 * Math.cos(9 * i));
    for (let y of [ .217, 1.532, gate - .269 ]) B("post23", tx - .1 * k, y, .5 * -dz, .063, .107, dz);
    P("arch24", "tarnish24", tx - .123 * k, 1.283, .247 - dz, .844, .865, .934, 1, 0, -k * pi / 2);
    lock(tx, .5 * -dz, .234, dz + .024);
    B("post23", k * w * .342, 1.754, far + .33, .199, 3.59, .193);
    if (w > 11) {
      P("bell24", "tarnish24", k * (.5 * w - .998), 2.311, .448 * -d, .951, .951, .951);
      L("iron23", k * (.5 * w - .998), 3.089, .448 * -d, k * (.5 * w - .998), ht - .12, .448 * -d, .022, !1);
    }
  }
  const table = wide ? 0 === id ? 1.6 : 1 === id ? 1.37 : 1.63 : w > 9 ? 1.19 : 1;
  P("altar24", shade, 0, .015, tableZ, table, 1.03, .98, 1.13);
  lock(0, tableZ, 2.82 * table, .832);
  P("flower24", "gilt24", 0, .897, tableZ + .353, 1.051, .624, .654, .84);
  incense24(f, 0, 1.101, tableZ, 1.107 * table);
  const core = 1.219 - d, baseW = 12 === id ? 5.108 : wide ? 5.542 : w > 9 ? 3.42 : 2.46;
  B("post23", 0, .413, core, baseW, .82, 1.367);
  B(shade, 0, .843, core, baseW + .146, .118, 1.475);
  B("brass24", 0, .766, core, baseW + .059, .037, 1.399);
  lock(0, core, baseW + .1, 1.508);
  for (let k of [ -1, 1 ]) {
    const u = (.5 * baseW + .167) * k;
    B(wood, u, .456 * ht, core - .097, .146, .909 * ht, .159);
    P("brace24", wood, u - .059 * k, ht - .619, core - .097, .86, .864, 1.3, 1.04, 0, k > 0 ? pi : 0);
    P("flower24", "gilt24", .604 * u, .456, core + .689, .717, .951, .731, .86);
    P("padstone24", "gray24", u, 0, core - .097, .714, .716, .714);
    lock(u, core - .097, .414, .414);
  }
  B(wood, 0, ht - .61, core - .097, baseW + .62, .212, .231);
  if (wide) {
    let n = [ 2, 1, 3 ][id];
    B("lac24", 0, 1.176, core - .046, baseW - .36, .554, .831);
    B("chest24", 0, 1.499, core - .046, baseW - .246, .094, .96);
    for (let k = -n; k <= n; k++) tablet24(f, 4.31 * k / (2 * n + 1), 1.545, core, 0 === k ? 1.438 : 1.174, 1 === id ? "plum24" : "lac24");
    P("flower24", "brass24", 0, 1.247, core + .383, 1.374, 1, 1, .91);
  } else !function(f, id, core, h, ht) {
    if ([ 21, 24, 25 ].includes(id)) {
      const pieces = {
        21: [ [ "judge", 0, 1.046, 0 ] ],
        24: [ [ "hero", 0, 1.153, .012 ] ],
        25: [ [ "son", -.715, .944, .034 ], [ "king", .695, 1.084, -.049 ] ]
      }[id];
      for (let [key, x, d, turn] of pieces) for (let [k, m] of cast25[key]) f.put(k, m, x, h - .001, core + .015, d, d, d, 1, 0, turn);
      return;
    }
    const {put: P, box: B, beam: L} = f;
    const r = Math.min(2.56, ht - h - .813);
    const type = 20 === id ? [ "jadeGuanyin24", "ivory24", .046 ] : null;
    if (type) {
      const [key, m, angle] = type;
      const size = r;
      if (4 !== id) {
        let z = core - .648;
        P("votive24", "plum24", 0, h, z, .552 * size, .501 * size, .441);
        P("halo24", "brass24", 0, h, z, .552 * size, .501 * size, .441, .74);
      }
      P(key, m, 0, h, core, size, size, size, 1, 0, angle);
    }
  }(f, id, core, .903, ht);
  24 === id && idol25("dog", f, 1.037, .904, core + .079, .999, -.24);
  if (21 === id) {
    idol25("registrar", f, -.847, .904, core + .036, .623, .264);
    idol25("usher", f, .846, .904, core + .065, .664, -.272);
  }
  if (20 === id) for (let sign of [ -1, 1 ]) idol25(sign < 0 ? "child0" : "child1", f, 1.187 * sign, .903, core, .941, .118 * -sign);
}

function opera24(X, Z, y, w, h) {
  let f = frame23(X, y, Z, Math.PI), {put: P, beam: L, box: B} = f;
  let q = h - .26;
  B("lac24", 0, h - .098, .08, w, .178, .226);
  for (let k of [ -1, 1 ]) {
    P("brace24", "lac24", k * (.5 * w - .091), q, .062, .984, 1, 1.18, 1, 0, k > 0 ? Math.PI : 0);
    P("flower24", "brass24", k * w * .31, h - .104, .198, 1, .694, 1.2);
    B("post23", k * w * .493, .5 * q, .052, .112, q, .132);
  }
  if (geo.valance24) for (let k = -2; k <= 2; k++) P("valance24", "red24", k * w / 5, q + .125, .177, w / 5, .88, .938);
  if (geo.drape24) for (let k of [ -1, 1 ]) P("drape24", "red24", k * w * .34, .026, .153, .309 * w, (q + .074) / 2.6, .977, 1.04, 0, k > 0 ? Math.PI : 0);
  if (geo.drumBody24) {
    P("drumBody24", "ox24", .385 * -w, .543, 1.938, .88, .929, .88);
    P("skin24", "cream24", .385 * -w, .543, 1.938, .88, .929, .88);
    for (let k of [ -1, 1 ]) {
      L("lac24", .385 * -w + .213 * k, 0, 1.729, .385 * -w - .204 * k, .536, 1.729, .066);
      L("lac24", .385 * -w + .213 * k, 0, 2.133, .385 * -w - .204 * k, .536, 2.133, .066);
      L("raw23", .385 * -w + .144 * k, 1.027, 2.124, .385 * -w + .09 * k, 1.027, 1.557, .022, !1);
    }
    P("gong24", "brass24", .363 * w, 1.223, 1.822);
    for (let k of [ -1, 1 ]) {
      B("post23", .363 * w + .66 * k, .973, 1.824, .092, 1.953, .098);
      B("post23", .363 * w + .66 * k, .066, 1.824, .153, .133, 1.04);
      L("twine24", .363 * w + .257 * k, 1.531, 1.822, .363 * w + .269 * k, 1.954, 1.823, .017, !1);
    }
    B("post23", .363 * w, 1.958, 1.824, 1.747, .107, .109);
  }
}

const cast25 = {
  fu: [ [ "icon60lac25", "piglac25" ], [ "icon60gold25", "piggold25" ], [ "icon60red25", "pigred25" ], [ "icon60clay25", "pigclay25" ], [ "icon60ochre25", "pigochre25" ], [ "icon60bone25", "pigbone25" ], [ "icon60black25", "pigblack25" ], [ "icon60rose25", "pigrose25" ], [ "icon60jade25", "pigjade25" ] ],
  lu: [ [ "icon61lac25", "piglac25" ], [ "icon61gold25", "piggold25" ], [ "icon61red25", "pigred25" ], [ "icon61jade25", "pigjade25" ], [ "icon61clay25", "pigclay25" ], [ "icon61ochre25", "pigochre25" ], [ "icon61bone25", "pigbone25" ], [ "icon61black25", "pigblack25" ], [ "icon61rose25", "pigrose25" ] ],
  shou: [ [ "icon62lac25", "piglac25" ], [ "icon62gold25", "piggold25" ], [ "icon62red25", "pigred25" ], [ "icon62ochre25", "pigochre25" ], [ "icon62clay25", "pigclay25" ], [ "icon62bone25", "pigbone25" ], [ "icon62black25", "pigblack25" ], [ "icon62rose25", "pigrose25" ], [ "icon62jade25", "pigjade25" ] ],
  guan: [ [ "icon63lac25", "piglac25" ], [ "icon63gold25", "piggold25" ], [ "icon63red25", "pigred25" ], [ "icon63iron25", "pigiron25" ], [ "icon63jade25", "pigjade25" ], [ "icon63clay25", "pigclay25" ], [ "icon63bronze25", "pigbronze25" ], [ "icon63ochre25", "pigochre25" ], [ "icon63bone25", "pigbone25" ], [ "icon63black25", "pigblack25" ], [ "icon63rose25", "pigrose25" ] ],
  wen: [ [ "icon64lac25", "piglac25" ], [ "icon64gold25", "piggold25" ], [ "icon64red25", "pigred25" ], [ "icon64azure25", "pigazure25" ], [ "icon64clay25", "pigclay25" ], [ "icon64ochre25", "pigochre25" ], [ "icon64bone25", "pigbone25" ], [ "icon64black25", "pigblack25" ], [ "icon64rose25", "pigrose25" ], [ "icon64jade25", "pigjade25" ] ],
  tudi: [ [ "icon65lac25", "piglac25" ], [ "icon65gold25", "piggold25" ], [ "icon65red25", "pigred25" ], [ "icon65ochre25", "pigochre25" ], [ "icon65clay25", "pigclay25" ], [ "icon65bone25", "pigbone25" ], [ "icon65black25", "pigblack25" ], [ "icon65rose25", "pigrose25" ] ],
  long: [ [ "icon66lac25", "piglac25" ], [ "icon66gold25", "piggold25" ], [ "icon66red25", "pigred25" ], [ "icon66iron25", "pigiron25" ], [ "icon66black25", "pigblack25" ], [ "icon66bronze25", "pigbronze25" ], [ "icon66ochre25", "pigochre25" ], [ "icon66bone25", "pigbone25" ] ],
  cai: [ [ "icon67lac25", "piglac25" ], [ "icon67gold25", "piggold25" ], [ "icon67red25", "pigred25" ], [ "icon67cinn25", "pigcinn25" ], [ "icon67clay25", "pigclay25" ], [ "icon67ochre25", "pigochre25" ], [ "icon67bone25", "pigbone25" ], [ "icon67black25", "pigblack25" ], [ "icon67rose25", "pigrose25" ], [ "icon67jade25", "pigjade25" ] ],
  judge: [ [ "icon0lac25", "piglac25" ], [ "icon0gold25", "piggold25" ], [ "icon0red25", "pigred25" ], [ "icon0iron25", "pigiron25" ], [ "icon0jade25", "pigjade25" ], [ "icon0bone25", "pigbone25" ], [ "icon0cinn25", "pigcinn25" ], [ "icon0clay25", "pigclay25" ], [ "icon0ochre25", "pigochre25" ], [ "icon0black25", "pigblack25" ], [ "icon0rose25", "pigrose25" ] ],
  hero: [ [ "icon2lac25", "piglac25" ], [ "icon2gold25", "piggold25" ], [ "icon2red25", "pigred25" ], [ "icon2jade25", "pigjade25" ], [ "icon2azure25", "pigazure25" ], [ "icon2pewter25", "pigpewter25" ], [ "icon2bone25", "pigbone25" ], [ "icon2peach25", "pigpeach25" ], [ "icon2ochre25", "pigochre25" ], [ "icon2black25", "pigblack25" ], [ "icon2rose25", "pigrose25" ], [ "icon2iron25", "pigiron25" ], [ "icon2cinn25", "pigcinn25" ] ],
  son: [ [ "icon3lac25", "piglac25" ], [ "icon3gold25", "piggold25" ], [ "icon3red25", "pigred25" ], [ "icon3cinn25", "pigcinn25" ], [ "icon3jade25", "pigjade25" ], [ "icon3bone25", "pigbone25" ], [ "icon3peach25", "pigpeach25" ], [ "icon3ochre25", "pigochre25" ], [ "icon3black25", "pigblack25" ], [ "icon3rose25", "pigrose25" ], [ "icon3pewter25", "pigpewter25" ] ],
  king: [ [ "icon4lac25", "piglac25" ], [ "icon4gold25", "piggold25" ], [ "icon4red25", "pigred25" ], [ "icon4jade25", "pigjade25" ], [ "icon4iron25", "pigiron25" ], [ "icon4bone25", "pigbone25" ], [ "icon4clay25", "pigclay25" ], [ "icon4ochre25", "pigochre25" ], [ "icon4black25", "pigblack25" ], [ "icon4rose25", "pigrose25" ], [ "icon4cinn25", "pigcinn25" ] ],
  king0: [ [ "icon5lac25", "piglac25" ], [ "icon5gold25", "piggold25" ], [ "icon5red25", "pigred25" ], [ "icon5jade25", "pigjade25" ], [ "icon5ochre25", "pigochre25" ], [ "icon5bone25", "pigbone25" ], [ "icon5clay25", "pigclay25" ], [ "icon5black25", "pigblack25" ], [ "icon5rose25", "pigrose25" ], [ "icon5iron25", "pigiron25" ], [ "icon5cinn25", "pigcinn25" ] ],
  king1: [ [ "icon6lac25", "piglac25" ], [ "icon6gold25", "piggold25" ], [ "icon6red25", "pigred25" ], [ "icon6cinn25", "pigcinn25" ], [ "icon6iron25", "pigiron25" ], [ "icon6bone25", "pigbone25" ], [ "icon6jade25", "pigjade25" ], [ "icon6clay25", "pigclay25" ], [ "icon6ochre25", "pigochre25" ], [ "icon6black25", "pigblack25" ], [ "icon6rose25", "pigrose25" ], [ "icon6pewter25", "pigpewter25" ] ],
  king2: [ [ "icon7lac25", "piglac25" ], [ "icon7gold25", "piggold25" ], [ "icon7red25", "pigred25" ], [ "icon7azure25", "pigazure25" ], [ "icon7jade25", "pigjade25" ], [ "icon7bone25", "pigbone25" ], [ "icon7cinn25", "pigcinn25" ], [ "icon7clay25", "pigclay25" ], [ "icon7ochre25", "pigochre25" ], [ "icon7black25", "pigblack25" ], [ "icon7rose25", "pigrose25" ], [ "icon7iron25", "pigiron25" ] ],
  king3: [ [ "icon8lac25", "piglac25" ], [ "icon8gold25", "piggold25" ], [ "icon8red25", "pigred25" ], [ "icon8azure25", "pigazure25" ], [ "icon8bone25", "pigbone25" ], [ "icon8jade25", "pigjade25" ], [ "icon8clay25", "pigclay25" ], [ "icon8ochre25", "pigochre25" ], [ "icon8black25", "pigblack25" ], [ "icon8rose25", "pigrose25" ], [ "icon8iron25", "pigiron25" ], [ "icon8cinn25", "pigcinn25" ] ],
  king4: [ [ "icon9bronze25", "pigbronze25" ] ],
  aid0: [ [ "icon10red25", "pigred25" ], [ "icon10gold25", "piggold25" ], [ "icon10lac25", "piglac25" ], [ "icon10jade25", "pigjade25" ], [ "icon10peach25", "pigpeach25" ], [ "icon10ochre25", "pigochre25" ], [ "icon10bone25", "pigbone25" ], [ "icon10black25", "pigblack25" ], [ "icon10rose25", "pigrose25" ] ],
  aid2: [ [ "icon12red25", "pigred25" ], [ "icon12gold25", "piggold25" ], [ "icon12lac25", "piglac25" ], [ "icon12azure25", "pigazure25" ], [ "icon12jade25", "pigjade25" ], [ "icon12peach25", "pigpeach25" ], [ "icon12ochre25", "pigochre25" ], [ "icon12bone25", "pigbone25" ], [ "icon12black25", "pigblack25" ], [ "icon12rose25", "pigrose25" ] ],
  arhat0: [ [ "icon14ochre25", "pigochre25" ], [ "icon14gold25", "piggold25" ], [ "icon14red25", "pigred25" ], [ "icon14clay25", "pigclay25" ], [ "icon14bone25", "pigbone25" ], [ "icon14lac25", "piglac25" ], [ "icon14black25", "pigblack25" ], [ "icon14rose25", "pigrose25" ] ],
  arhat1: [ [ "icon15ochre25", "pigochre25" ], [ "icon15gold25", "piggold25" ], [ "icon15red25", "pigred25" ], [ "icon15cinn25", "pigcinn25" ], [ "icon15clay25", "pigclay25" ], [ "icon15bone25", "pigbone25" ], [ "icon15lac25", "piglac25" ], [ "icon15black25", "pigblack25" ], [ "icon15rose25", "pigrose25" ] ],
  arhat2: [ [ "icon16ochre25", "pigochre25" ], [ "icon16gold25", "piggold25" ], [ "icon16red25", "pigred25" ], [ "icon16azure25", "pigazure25" ], [ "icon16bone25", "pigbone25" ], [ "icon16clay25", "pigclay25" ], [ "icon16lac25", "piglac25" ], [ "icon16black25", "pigblack25" ], [ "icon16rose25", "pigrose25" ] ],
  arhat3: [ [ "icon17ochre25", "pigochre25" ], [ "icon17gold25", "piggold25" ], [ "icon17red25", "pigred25" ], [ "icon17jade25", "pigjade25" ], [ "icon17clay25", "pigclay25" ], [ "icon17bone25", "pigbone25" ], [ "icon17lac25", "piglac25" ], [ "icon17black25", "pigblack25" ], [ "icon17rose25", "pigrose25" ] ],
  arhat4: [ [ "icon18ochre25", "pigochre25" ], [ "icon18gold25", "piggold25" ], [ "icon18red25", "pigred25" ], [ "icon18lac25", "piglac25" ], [ "icon18clay25", "pigclay25" ], [ "icon18bone25", "pigbone25" ], [ "icon18black25", "pigblack25" ], [ "icon18rose25", "pigrose25" ], [ "icon18iron25", "pigiron25" ] ],
  arhat5: [ [ "icon19ochre25", "pigochre25" ], [ "icon19gold25", "piggold25" ], [ "icon19red25", "pigred25" ], [ "icon19cinn25", "pigcinn25" ], [ "icon19iron25", "pigiron25" ], [ "icon19clay25", "pigclay25" ], [ "icon19bone25", "pigbone25" ], [ "icon19lac25", "piglac25" ], [ "icon19black25", "pigblack25" ], [ "icon19rose25", "pigrose25" ] ],
  arhat6: [ [ "icon20ochre25", "pigochre25" ], [ "icon20gold25", "piggold25" ], [ "icon20red25", "pigred25" ], [ "icon20clay25", "pigclay25" ], [ "icon20bone25", "pigbone25" ], [ "icon20lac25", "piglac25" ], [ "icon20black25", "pigblack25" ], [ "icon20rose25", "pigrose25" ] ],
  arhat7: [ [ "icon21ochre25", "pigochre25" ], [ "icon21gold25", "piggold25" ], [ "icon21red25", "pigred25" ], [ "icon21cinn25", "pigcinn25" ], [ "icon21clay25", "pigclay25" ], [ "icon21bone25", "pigbone25" ], [ "icon21lac25", "piglac25" ], [ "icon21black25", "pigblack25" ], [ "icon21rose25", "pigrose25" ] ],
  arhat8: [ [ "icon22ochre25", "pigochre25" ], [ "icon22gold25", "piggold25" ], [ "icon22red25", "pigred25" ], [ "icon22azure25", "pigazure25" ], [ "icon22bone25", "pigbone25" ], [ "icon22clay25", "pigclay25" ], [ "icon22lac25", "piglac25" ], [ "icon22black25", "pigblack25" ], [ "icon22rose25", "pigrose25" ] ],
  arhat9: [ [ "icon23ochre25", "pigochre25" ], [ "icon23gold25", "piggold25" ], [ "icon23red25", "pigred25" ], [ "icon23jade25", "pigjade25" ], [ "icon23clay25", "pigclay25" ], [ "icon23bone25", "pigbone25" ], [ "icon23lac25", "piglac25" ], [ "icon23black25", "pigblack25" ], [ "icon23rose25", "pigrose25" ] ],
  arhat10: [ [ "icon24ochre25", "pigochre25" ], [ "icon24gold25", "piggold25" ], [ "icon24red25", "pigred25" ], [ "icon24lac25", "piglac25" ], [ "icon24clay25", "pigclay25" ], [ "icon24bone25", "pigbone25" ], [ "icon24black25", "pigblack25" ], [ "icon24rose25", "pigrose25" ], [ "icon24iron25", "pigiron25" ] ],
  arhat11: [ [ "icon25ochre25", "pigochre25" ], [ "icon25gold25", "piggold25" ], [ "icon25red25", "pigred25" ], [ "icon25cinn25", "pigcinn25" ], [ "icon25iron25", "pigiron25" ], [ "icon25clay25", "pigclay25" ], [ "icon25bone25", "pigbone25" ], [ "icon25lac25", "piglac25" ], [ "icon25black25", "pigblack25" ], [ "icon25rose25", "pigrose25" ] ],
  arhat12: [ [ "icon26ochre25", "pigochre25" ], [ "icon26gold25", "piggold25" ], [ "icon26red25", "pigred25" ], [ "icon26clay25", "pigclay25" ], [ "icon26bone25", "pigbone25" ], [ "icon26lac25", "piglac25" ], [ "icon26black25", "pigblack25" ], [ "icon26rose25", "pigrose25" ] ],
  arhat13: [ [ "icon27ochre25", "pigochre25" ], [ "icon27gold25", "piggold25" ], [ "icon27red25", "pigred25" ], [ "icon27cinn25", "pigcinn25" ], [ "icon27clay25", "pigclay25" ], [ "icon27bone25", "pigbone25" ], [ "icon27lac25", "piglac25" ], [ "icon27black25", "pigblack25" ], [ "icon27rose25", "pigrose25" ] ],
  arhat14: [ [ "icon28ochre25", "pigochre25" ], [ "icon28gold25", "piggold25" ], [ "icon28red25", "pigred25" ], [ "icon28azure25", "pigazure25" ], [ "icon28bone25", "pigbone25" ], [ "icon28clay25", "pigclay25" ], [ "icon28lac25", "piglac25" ], [ "icon28black25", "pigblack25" ], [ "icon28rose25", "pigrose25" ] ],
  arhat15: [ [ "icon29ochre25", "pigochre25" ], [ "icon29gold25", "piggold25" ], [ "icon29red25", "pigred25" ], [ "icon29jade25", "pigjade25" ], [ "icon29clay25", "pigclay25" ], [ "icon29bone25", "pigbone25" ], [ "icon29lac25", "piglac25" ], [ "icon29black25", "pigblack25" ], [ "icon29rose25", "pigrose25" ] ],
  arhat16: [ [ "icon30ochre25", "pigochre25" ], [ "icon30gold25", "piggold25" ], [ "icon30red25", "pigred25" ], [ "icon30lac25", "piglac25" ], [ "icon30clay25", "pigclay25" ], [ "icon30bone25", "pigbone25" ], [ "icon30black25", "pigblack25" ], [ "icon30rose25", "pigrose25" ], [ "icon30iron25", "pigiron25" ] ],
  arhat17: [ [ "icon31ochre25", "pigochre25" ], [ "icon31gold25", "piggold25" ], [ "icon31red25", "pigred25" ], [ "icon31cinn25", "pigcinn25" ], [ "icon31iron25", "pigiron25" ], [ "icon31clay25", "pigclay25" ], [ "icon31bone25", "pigbone25" ], [ "icon31lac25", "piglac25" ], [ "icon31black25", "pigblack25" ], [ "icon31rose25", "pigrose25" ] ],
  bu: [ [ "icon32lac25", "piglac25" ], [ "icon32gold25", "piggold25" ], [ "icon32red25", "pigred25" ], [ "icon32iron25", "pigiron25" ], [ "icon32azure25", "pigazure25" ], [ "icon32black25", "pigblack25" ], [ "icon32clay25", "pigclay25" ], [ "icon32ochre25", "pigochre25" ], [ "icon32bone25", "pigbone25" ], [ "icon32rose25", "pigrose25" ] ],
  mother: [ [ "icon34lac25", "piglac25" ], [ "icon34gold25", "piggold25" ], [ "icon34red25", "pigred25" ], [ "icon34cinn25", "pigcinn25" ], [ "icon34peach25", "pigpeach25" ], [ "icon34ochre25", "pigochre25" ], [ "icon34bone25", "pigbone25" ], [ "icon34black25", "pigblack25" ], [ "icon34rose25", "pigrose25" ], [ "icon34jade25", "pigjade25" ] ],
  nun: [ [ "icon35ochre25", "pigochre25" ], [ "icon35gold25", "piggold25" ], [ "icon35iron25", "pigiron25" ], [ "icon35lac25", "piglac25" ], [ "icon35clay25", "pigclay25" ], [ "icon35bone25", "pigbone25" ], [ "icon35black25", "pigblack25" ], [ "icon35rose25", "pigrose25" ] ],
  earth: [ [ "icon36lac25", "piglac25" ], [ "icon36gold25", "piggold25" ], [ "icon36red25", "pigred25" ], [ "icon36ochre25", "pigochre25" ], [ "icon36clay25", "pigclay25" ], [ "icon36bone25", "pigbone25" ], [ "icon36black25", "pigblack25" ], [ "icon36rose25", "pigrose25" ] ],
  water: [ [ "icon37lac25", "piglac25" ], [ "icon37gold25", "piggold25" ], [ "icon37red25", "pigred25" ], [ "icon37jade25", "pigjade25" ], [ "icon37clay25", "pigclay25" ], [ "icon37ochre25", "pigochre25" ], [ "icon37bone25", "pigbone25" ], [ "icon37black25", "pigblack25" ], [ "icon37rose25", "pigrose25" ] ],
  kuixing: [ [ "icon38azure25", "pigazure25" ], [ "icon38cinn25", "pigcinn25" ], [ "icon38gold25", "piggold25" ], [ "icon38red25", "pigred25" ], [ "icon38ochre25", "pigochre25" ], [ "icon38bone25", "pigbone25" ], [ "icon38lac25", "piglac25" ], [ "icon38black25", "pigblack25" ], [ "icon38rose25", "pigrose25" ] ],
  dog: [ [ "icon39oldclay25", "pigoldclay25" ], [ "icon39iron25", "pigiron25" ], [ "icon39lac25", "piglac25" ], [ "icon39black25", "pigblack25" ], [ "icon39ochre25", "pigochre25" ], [ "icon39red25", "pigred25" ], [ "icon39gold25", "piggold25" ] ],
  registrar: [ [ "icon40red25", "pigred25" ], [ "icon40gold25", "piggold25" ], [ "icon40lac25", "piglac25" ], [ "icon40ochre25", "pigochre25" ], [ "icon40peach25", "pigpeach25" ], [ "icon40bone25", "pigbone25" ], [ "icon40black25", "pigblack25" ], [ "icon40rose25", "pigrose25" ] ],
  usher: [ [ "icon41lac25", "piglac25" ], [ "icon41gold25", "piggold25" ], [ "icon41red25", "pigred25" ], [ "icon41iron25", "pigiron25" ], [ "icon41ochre25", "pigochre25" ], [ "icon41bone25", "pigbone25" ], [ "icon41black25", "pigblack25" ], [ "icon41rose25", "pigrose25" ], [ "icon41cinn25", "pigcinn25" ] ],
  child0: [ [ "icon42lac25", "piglac25" ], [ "icon42gold25", "piggold25" ], [ "icon42red25", "pigred25" ], [ "icon42jade25", "pigjade25" ], [ "icon42bone25", "pigbone25" ], [ "icon42peach25", "pigpeach25" ], [ "icon42ochre25", "pigochre25" ], [ "icon42black25", "pigblack25" ], [ "icon42rose25", "pigrose25" ] ],
  child1: [ [ "icon43lac25", "piglac25" ], [ "icon43gold25", "piggold25" ], [ "icon43red25", "pigred25" ], [ "icon43bone25", "pigbone25" ], [ "icon43peach25", "pigpeach25" ], [ "icon43ochre25", "pigochre25" ], [ "icon43black25", "pigblack25" ], [ "icon43rose25", "pigrose25" ] ],
  child2: [ [ "icon44lac25", "piglac25" ], [ "icon44gold25", "piggold25" ], [ "icon44red25", "pigred25" ], [ "icon44iron25", "pigiron25" ], [ "icon44bone25", "pigbone25" ], [ "icon44peach25", "pigpeach25" ], [ "icon44ochre25", "pigochre25" ], [ "icon44black25", "pigblack25" ], [ "icon44rose25", "pigrose25" ] ],
  child3: [ [ "icon45lac25", "piglac25" ], [ "icon45gold25", "piggold25" ], [ "icon45red25", "pigred25" ], [ "icon45ochre25", "pigochre25" ], [ "icon45bone25", "pigbone25" ], [ "icon45peach25", "pigpeach25" ], [ "icon45black25", "pigblack25" ], [ "icon45rose25", "pigrose25" ] ]
};

function sample24(j) {
  let {key: key, role: role, X: X, Z: Z, s: s, front: front, north: north, hh: hh, wide: W, hall: D, phi: phi, south: south, zone: zone} = j;
  const workshop = key >= 6, port = workshop ? 1.47 : .937, h = .164;
  const leaf34 = featureDoor34(key, X, Z + s * front, phi, port - .165, -.031, "main", workshop ? "作坊门" : "正房门");
  const frame = frame23(X, h, Z + s * front, phi), {put: P, box: B, pt: pt, beam: L} = frame;
  const lock = (x, z, w, d) => solid(X + x * s, Z + s * (z + front), w, d);
  const M = (m, x, y, z, w, d, l, v = 1) => panelBox(m, ...pt(x, y, z), w, d, l, phi, 3.63, v);
  const w = .5 * W, low = hh - h - .092;
  const timber = [ "post23", "raw23", "lac24", "ox24", "plum24", "post23", "dull24", "post23", "dull24" ][key];
  const lime = [ "lime", "loess", "masonry", "masonry", "masonry", "ochre", "loess", "ochre", "old" ][key];
  const ornate = !workshop && key >= 2;
  const theme = [ "indigo24", "cream24", "gingham23", "claret", "greenPrint23", "indigo24" ][key];
  const fs = (x, z) => [ X + x * s, Z + s * (front + z) ];
  M("old", 0, -.085, .5 * -D + .327, W + .093, .183, D + .677);
  M("dressed23", 0, -.022, .5 * -D + .31, W + .129, .061, D + .692);
  floor24("民居", X, Z + s * front, phi, W, D, .652, h, 2.273);
  M(lime, 0, .5 * low, .208 - D, W, low, .416);
  M("plaster23", 0, .475 * low, .431 - D, W - .573, .95 * low, .042, 1.16);
  M("old", 0, .244, .447 - D, W - .533, .485, .038, .93);
  lock(0, .211 - D, W, .448);
  const tw = Math.floor(W / .563);
  for (let i = 0; i < tw; i++) for (let j = 0; j < 10; j++) B("ashlar23", ((i + .5) / tw - .5) * W, .012, (j + .5) / 10 * -D, W / tw - .008, .029, D / 10 - .009, .689 + .19 * chance23());
  for (let k of [ -1, 1 ]) {
    M(lime, k * (w - .167), low / 2, -D / 2, .337, low, D);
    M("plaster23", k * (w - .351), .491 * low, -D / 2, .048, .982 * low, D - .55, 1.16);
    lock(k * (w - .177), -D / 2, .36, D);
    const a = w - port, xx = k * (port + .5 * a);
    M(lime, xx, .397, 0, a, .788, .302);
    M("old", xx, .224, .03, a + .042, .416, .318);
    M(lime, xx, (low + 2.615) / 2, 0, a, low - 2.615, .31);
    lock(xx, 0, a, .348);
    const m = 3, unit = a / m;
    for (let i = 0; i < m; i++) {
      const u = k * (port + (i + .5) * unit);
      B(timber, u, 1.691, .035, unit - .056, 1.836, .212, .87);
      B(workshop ? "dull24" : 1 === key ? "cream24" : "hem15", u, 1.691, .023, unit - .24, 1.622, .275, .726 + .174 * chance23());
      for (let t of [ -1, 1 ]) for (let b = 0; b < 9; b++) B(timber, u + (unit - .177) * (b / 8 - .5), 1.691, .176 * t + .024, b % 4 ? .035 : .066, 1.701, .04, 1.03);
      for (let z of [ -.171, .213 ]) {
        for (let b of ornate ? [ .892, 1.052, 1.267, 2.023, 2.274, 2.453 ] : [ .932, 1.247, 1.764, 2.365 ]) B(timber, u, b, z, unit - .13, .045, .051);
        if (ornate) for (let r of [ -1, 1 ]) P("railing24", timber, u + r * unit * .212, 2.01, z, .401 * unit, .916, .727);
      }
      const bx = k * (port + i * unit);
      P("padstone24", "gray24", bx, 0, .393, .676, .85, .701);
      L(timber, bx, .223, .393, bx, low - .052, .393, .184, !1);
      if (1 === i || 2 === i) {
        P("brace24", timber, bx + .06, low - .201, .393, .612, .626, .931);
        P("brace24", timber, bx - .06, low - .201, .393, .612, .626, .931, 1, 0, Math.PI);
      }
      lock(bx, .391, .212, .235);
      if (1 === i && !workshop) {
        const p = bx + k * unit * .558;
        for (const v of [ -1, 1 ]) M("plaster23", p, .466 * low, .5 * -D + v * (D + 1.71) * .25, .186, .932 * low, .5 * (D - 1.71), 1.25);
        for (const v of [ -1, 1 ]) lock(p, .5 * -D + v * (D + 1.71) * .25, .189, .5 * (D - 1.71));
        B(timber, p, .5 * (2.347 + low), .5 * -D, .234, low - 2.347, 1.837);
        for (let t of [ -1, 1 ]) B("post23", p, 1.226, .5 * -D + .852 * t, .269, 2.451, .117);
      }
    }
    const u = k * (port - .165);
    B(timber, k * (port - .054), 1.275, .031, .181, 2.554, .183, 1.1);
    const span = port - .169, offset = -.031 - .5 * span;
    leaf34 && (doors34.flag = [ leaf34, k ]);
    B(timber, u, 1.218, offset, .134, 2.325, span, .857);
    for (let v of [ .26, 1.725, 2.224 ]) B("post23", u - .088 * k, v, offset, .086, .113, span - .009, .9);
    for (let n = 1; n < 6; n++) B(timber, u - .064 * k, 1.222, -.031 - span * n / 6, .019, 2.313, .012, .716);
    P("pull23", "iron23", u - .105 * k, 1.14, .096 - span, .971, .968, 1, .92, 0, -k * Math.PI / 2);
    doors34.flag = null;
    lock(u, .464 * -port, .185, port);
  }
  B(timber, 0, 2.548, 0, 2 * port, .216, .309);
  B("post23", 0, .5 * (2.659 + low), -.018, 2 * port, low - 2.659, .174);
  B("raw23", 0, .056, 0, 2 * port, .118, .241);
  B(timber, 0, low - .118, .414, W, .267, .187);
  B("post23", 0, low - .118, .5 * -D, W, .108, D);
  for (let i = -6; i <= 6; i++) B("post23", i * W / 13, low - .285, .5 * -D, .137, .248, D);
  B("step", 0, -.112, .912, 2 * port + .37, .093, .591);
  for (let k of [ -1, 1 ]) B("dull24", k * W * .256, low - .387, .5 * -D, .183, .325, D);
  roof23(...fs(0, .5 * -D), hh + 1.425, hh, 3.738, 3.201, W + .292, phi, "main24");
  for (let i = 0; i < Math.floor((south - front - 1.392) / .746); i++) for (let k of [ -1, 1 ]) B("dressed23", .359 * k, .019 - h, 1.557 + .746 * i, .693, .052, .724, .732 + .234 * chance23());
  const station = {
    frame: frame,
    lock: lock,
    M: M,
    fs: fs,
    role: role,
    key: key,
    w: w,
    s: s,
    timber: timber,
    theme: theme,
    ornate: ornate,
    X: X,
    Z: Z
  };
  workshop ? function({frame: f, key: key, role: role, w: w, timber: timber, lock: lock, M: M}) {
    const {put: P, box: B, beam: L} = f;
    const table = (x, z, b, d, h) => table24(f, x, z, b, d, h, timber, lock);
    for (let s of [ -1, 1 ]) {
      let u = s * (w - 1.12);
      for (let i = 0; i < 4; i++) {
        const z = -1.142 - .991 * i;
        P("jar24", i % 2 ? "kilnBlack23" : "kilnPot23", u, .022, z, 1, 1.16, 1);
        lock(u, z, .763, .753);
        i % 2 && P("bar", "post23", u, .911, z, .762, .058, .76);
      }
    }
    if ("wood" === role) {
      table(0, -4.252, 4.744, .918, .866);
      B("ash23", -.18, .898, -4.162, 3.847, .068, .274);
      P("shave24", "raw23", -.632, .941, -4.145, 1, 1, 1, 1, 0, -.046);
      P("shaving24", "ash23", -.437, .97, -4.213, .731, .695, .881, 1.36, 0, .963);
      P("mallet24", "dull24", .726, .893, -4.513, 1, 1, 1, 1.2, 0, .831);
      for (let i = 0; i < 5; i++) P("shaving24", "ash23", .74 - .619 * i, .044, .054 * i - 3.571, .911, .957, .831, .976, 0, .739 * i);
      for (let k of [ -1, 1 ]) {
        let c = 5.713 * k;
        for (let j of [ -1, 1 ]) B("post23", c + 1.236 * j, 1.279, -4.841, .183, 2.562, .152);
        for (let n = 0; n < 3; n++) {
          let h = .324 + .691 * n;
          B("raw23", c, h, -4.63, 3.519, .112, .778);
          for (let i = 0; i < 4; i++) B(i % 2 ? "dull24" : "ash23", c + .033 * i, h + .112 + .099 * i, -4.517 - .038 * i, 3.98 - .22 * i, .094, .503, .97 - .037 * i);
        }
        lock(c, -4.543, 4.149, .963);
        for (let n = 0; n < 9; n++) P("bar", "ash23", c - 1.161 + .242 * n, 1.257, -.737, .219, 2.467, .22, .771 + .03 * n, -.166, 0, .023);
        lock(c, -.726, 3.121, .81);
      }
      table(3.648, -2.005, 1.787, .845, .667);
      for (let j = 0; j < 12; j++) P("shutter23", "ash23", 2.979 + .121 * j, .716, -2.063, .412, .87, .471, .812 + .012 * j, .5 * Math.PI);
    } else if ("oil" === role) {
      const z = -4.084;
      for (let j of [ -1, 1 ]) {
        for (let u of [ -1.881, 1.947 ]) B("post23", u, .474, z + .426 * j, .457, .922, .376);
        B("dull24", 0, 1.017, z + .434 * j, 5.037, 1.021, .261, .843);
        B("raw23", 0, 1.461, z + .435 * j, 5.237, .165, .33);
        for (let b of [ -2.23, -1.46, 1.519, 2.307 ]) B("iron23", b, 1.044, z + .427 * j, .102, 1.085, .394);
      }
      B("post23", 0, .667, z, 5.109, .319, 1.16);
      for (let k of [ -1, 1 ]) B("dull24", 2.231 * k, 1.166, z, .586, .803, 1.067);
      for (let j = -9; j <= 10; j++) P("braid24", "twine24", .091 * j - .939, 1.176, z, 1, 1, 1, .872 + .099 * Math.sin(371 * j));
      for (let i = 0; i < 9; i++) P("wedge24", i % 2 ? "post23" : "raw23", .172 + .199 * i, 1.876 + i % 3 * .089, z, 1, 1, 1.76, .794, 0, .014, Math.PI);
      B("iron23", 1.285, .509, z + .352, .164, .104, .867, .836, .094);
      lock(0, z, 5.281, 1.274);
      P("pot23", "kilnBlack23", 1.28, .044, z + .936, .599, .412, .599);
      lock(1.28, z + .936, .597, .642);
      table(-5.148, -3.991, 2.72, 1.071, .805);
      for (let k of [ -1, 1 ]) for (let i = 0; i < 5; i++) P("braid24", "twine24", .592 * k - 5.148, .866 + .091 * i, -3.991, 1, 1, 1, .824 + .051 * i, 0, 0, .5 * Math.PI);
      for (let x of [ 4.46, 5.59, 6.72 ]) for (let z of [ -4.33, -3.31, -2.34 ]) {
        P("jar24", "glazed23", x, .017, z, 1.18, 1.368, 1.18);
        P("bar", "post23", x, 1.059, z, .897, .058, .895, .859);
        lock(x, z, .979, .925);
      }
    } else {
      M("old", -1.73, .537, -4.372, 2.578, 1.077, 1.631, .587);
      B("soot23", -1.73, 1.082, -4.396, 2.151, .079, 1.31);
      M("old", -1.805, 1.895, -4.883, 1.812, 1.696, .544, .557);
      for (let i = 0; i < 6; i++) M("old", -1.805, 2.255 + .18 * i, -4.375 - .042 * i, 1.986 - .253 * i, .184, 1.503 - .116 * i, .566);
      for (let j = 0; j < 66; j++) P("pebble", j % 7 == 0 ? "ochre24" : "black23", .684 * Math.cos(9 * j) - 1.783, 1.129 + .04 * chance23(), .219 * Math.sin(31 * j) - 4.063, .14, .147, .152, 1, 0, j);
      lock(-1.73, -4.389, 2.592, 1.688);
      table(1.99, -4.268, 2.306, 1.01, .821);
      P("tongs24", "black23", 1.487, .866, -4.216, 1, 1, 1, 1.272, 0, .51);
      for (let j = 0; j < 4; j++) B("black23", 2.561 + .118 * j, .863, -4.301, .045, .054, .72, .86 + .1 * j);
      P("bar", "post23", -1.923, .322, -1.995, .636, .644, .627);
      for (let y of [ .115, .576 ]) P("bar", "iron23", -1.923, y, -1.995, .646, .067, .641);
      P("anvil24", "iron23", -1.923, .646, -1.995, 1.272, 1.186, 1.285, 1.251, 0, .674);
      lock(-1.923, -1.995, .92, .869);
      table(-4.748, -3.939, 2.202, 1.067, .652);
      for (let i = 0; i < 12; i++) B("post23", -4.748, .692 + .046 * i, -3.939, 2.122 - .063 * Math.abs(i - 6), .047, .727, 1 - .019 * i);
      L("iron23", -3.887, .884, -3.963, -2.39, .846, -3.917, .115, !1);
    }
  }(station) : function({frame: f, key: key, role: role, w: w, timber: timber, lock: lock, M: M, theme: theme, ornate: ornate}) {
    const {put: P, box: B, beam: L} = f, side = key % 2 ? -1 : 1;
    const part = .937 + (w - .937) / 3 * 1.558;
    let wood = key % 3 == 1 ? "pear23" : timber;
    const chairs = ornate ? "lac24" : "chest24";
    const table = (x, z, b, d, h) => table24(f, x, z, b, d, h, wood, lock);
    table(0, -4.523, 2.46, 0 === key ? 1.143 : .746, .886);
    for (let k of [ -1, 1 ]) {
      let x = 1.736 * k, z = -4.07 - .236 * chance23();
      P("chair24", chairs, x, 0, z, 1.16, 1.08, 1.07, 1.13, 0, -.213 * k);
      lock(x, z, .677, .658);
    }
    for (let [k, m] of [ [ "teapot23", "china" ], [ "handle23", "cobalt" ] ]) P(k, m, .305, .888, -4.457, .973, .957, .974, 1, 0, .553 * key);
    for (let k of [ -1, 1 ]) P("ricebowl", key % 2 ? "blackpot" : "china", .26 + .289 * k, .889, -4.322, .145, .086, .145);
    for (let j = 0; j < 2 + key % 3; j++) P("book23", j % 2 ? "cream24" : "indigo24", -.693, .887 + .046 * j, -4.471, 1, 1, 1, 1, 0, .093 * j);
    const length = 2 === key ? 1.815 : 1.526;
    B("post23", 0, 1.944, -5.132, length + .141, 1.773, .049);
    B("twine24", 0, 1.931, -5.086, length, 1.672, .042, .802);
    for (let i of [ -1, 1 ]) L("post23", .55 * -length, 1.935 + .863 * i, -5.032, .55 * length, 1.935 + .863 * i, -5.032, .047, !1);
    [ 1, 3 ].includes(key) ? B(theme, 0, 1.947, -5.054, .94 * length, 1.514, .024, 1.3) : P("railing24", wood, 0, 1.762, -5.025, .888 * length, 1.61, 1);
    for (let k of [ -1, 1 ]) for (let j = 0; j < 2; j++) {
      P("jar24", 1 === j ? "kilnRed23" : "kilnBlack23", k * (part - .669), .016, .803 * j - 4.643, .902, .841 - .232 * j, .902);
      lock(k * (part - .669), .803 * j - 4.643, .659, .66);
    }
    let bx = side * (w - 1.553), bz = -2.749;
    M("masonry", bx, .341, bz, 2.307, .676, 4.44);
    M("step", bx, .689, bz, 2.35, .091, 4.47);
    B("post23", bx, .747, bz, 2.366, .068, 4.496);
    B("twine24", bx, .795, bz, 2.304, .036, 4.392, 1.118);
    for (let j = 0; j < 21; j++) B("dull24", bx, .814, .211 * j - 4.88, 2.208, .005, .008);
    lock(bx, bz, 2.395, 4.5);
    for (let i = 0; i < 3; i++) P("fold23", [ theme, "cream24", key % 2 ? "indigo24" : "claret" ][i], bx + .032 * i, .813 + .146 * i, -4.402, 1.327 + .028 * i, .139, .787, 1.042, 0, .028 * i);
    P("pillow23", theme, bx - .038, 1.255, -4.404, .81, .18, .412, 1, 0, .058);
    P("pillow23", "gingham23", bx + .155, .823, -1.014, 1.041, .172, .398);
    B(wood, bx, .99, bz, 1.032, .083, .642);
    for (let i of [ -1, 1 ]) for (let j of [ -1, 1 ]) B(wood, bx + .419 * i, .894, bz + .231 * j, .064, .174, .063);
    !function({frame: f, key: key, role: role, w: w, timber: timber, lock: lock, M: M, theme: theme, ornate: ornate, phi: phi, s: s}) {
      const {box: B, beam: L, put: P} = f;
      const side = key % 2 ? -1 : 1, bx = side * (w - 1.553), z = -2.749;
      const cup = (x, y, z, m = "jade24") => P("ware24", m, x, y, z, .657, .834, .667);
      const spool = (x, y, z, c) => {
        P("bobbin23", "ash23", x, y, z, .09, .14, .09);
        P("bar", c, x, y + .075, z, .086, .098, .086);
      };
      if (2 === key || 5 === key) {
        P("basket24", "twine24", bx, 1.033, z, .766, .777, .76);
        for (let i = 0; i < 3; i++) spool(bx - .083 + .084 * i, 1.057, -2.762, [ "indigo24", "cream24", "red24" ][i]);
        B("cream24", bx + .326, 1.043, z + .042, .234, .027, .335, .84, 0, .134);
        P("shears23", "iron23", bx + .328, 1.065, -2.73, .639, .878, .649, 1, 0, .331);
      } else if (0 === key || 4 === key) {
        P("book23", "indigo24", bx + .227, 1.034, z, 1.09, 1.022, 1.126, 1, 0, .141);
        B("kraft23", bx + .227, 1.079, z, .278, .009, .364, .918, 0, .141);
        B("ink24", bx - .118, 1.057, z, .129, .052, .202);
        for (let t of [ -1, 1 ]) L("raw23", bx - .31 + .017 * t, 1.046, -2.95, bx - .289 + .015 * t, 1.046, -2.561, .012, !1);
      } else {
        P("flask24", 1 === key ? "kilnPot23" : "jade24", bx - .056, 1.034, z - .023, .736, .741, .729, 1, 0, -.241);
        cup(bx + .257, 1.034, -2.66, "china");
        cup(bx - .265, 1.034, -2.686, "blackpot");
      }
      if (4 === key || 0 === key) {
        P("basket24", "twine24", .843, .889, -4.534, .859, .81, .874);
        P("dates24", "ochre24", .843, .889, -4.534, .858, .811, .866);
      } else if (2 === key || 5 === key) for (let n = 0; n < 3; n++) spool(.805 + .125 * n, .889, .038 * n - 4.535, [ "claret", "greenPrint23", "cream24" ][n]); else ((x, y, z, m = "china") => {
        P("ware24", m, x, y, z, 1.246, 1.071, 1.239);
      })(.91, .889, -4.565, 3 === key ? "glazed23" : "jade24");
      if (2 !== key && 5 !== key) {
        const x = -side * (w - 1.631);
        L("raw23", x - 1.1, 2.042, -4.896, x - .195, 2.042, -4.896, .038, !1);
        for (let n = 0; n < 3; n++) {
          const u = x - .283 - .319 * n;
          L("post23", u, 2.04, -4.896, u - .02, 1.584 + .061 * n, -4.794, .024, !1);
          P("ware24", n % 2 ? "raw23" : "iron23", u - .024, 1.536 + .061 * n, -4.782, .716, .713, .716, .926, 1.269);
        }
        P("flask24", "glazed23", x + .867, .854, -.749, .766, .764, .78, 1, 0, .126);
      }
      for (let k of [ -1, 1 ]) {
        let ax = k * (1.715 + .036 * key);
        if (1 === key && -1 === k) continue;
        let skin = key % 2 ? "indigo24" : "cream24";
        B(key % 2 ? "post23" : "lac24", ax, 1.971, -5.167, .435, 1.332, .073);
        B(skin, ax, 1.971, -5.121, .377, 1.256, .038, .833);
        for (let y0 of [ 1.506, 1.956, 2.406 ]) {
          const n = key % 3 == 1 ? 6 : 4, r = 6 === n ? .128 : .147;
          for (let q = 0; q < n; q++) {
            let a = 2 * Math.PI * q / n, b = a + 2 * Math.PI / n;
            L(timber, ax + r * Math.cos(a), y0 + r * Math.sin(a), -5.088, ax + r * Math.cos(b), y0 + r * Math.sin(b), -5.088, .024, !0);
          }
          P("flower24", key % 2 ? "brass24" : "lac24", ax, y0, -5.085, .526, .533, .538, .901);
        }
      }
    }(arguments[0]);
    B("black23", bx - 1.177 * side, .236, -.975, .054, .31, .458);
    B("iron23", bx - 1.206 * side, .239, -.975, .042, .263, .375);
    const wardrobe = (x, z, width, H) => {
      B(timber, x, .5 * H, z, width, H, .624);
      for (let k of [ -1, 1 ]) {
        B(wood, x + k * width * .239, .55 * H, z + .325, .466 * width, .817 * H, .058, 1.192);
        B(timber, x + k * width * .239, .55 * H, z + .359, .387 * width, .752 * H, .025, .952);
        B("brass24", x + .052 * k, .52 * H, z + .387, .049, .132, .022);
        P("pull23", "brass24", x + .045 * k, .52 * H, z + .401, .631, .616, .57);
      }
      B("post23", x, H + .009, z, width + .063, .079, .699);
      lock(x, z, width, .732);
    };
    wardrobe(side * (part + 1.04), -4.774, 1.657, 1.893);
    const ax = -side * (w - 1.631);
    if (0 === key || 3 === key || 4 === key || 1 === key) {
      M("old", ax, .418, -4.368, 2.287, .849, 1.454);
      M("step", ax, .871, -4.368, 2.35, .065, 1.513);
      for (let k of [ -1, 1 ]) {
        P("hearth23", "grate23", ax + .551 * k, .25, -3.655, .89, .826, .849);
        P("hob23", "soot23", ax + .551 * k, .913, -4.338, .879, .884, .87);
        P("wok23", "wok23", ax + .551 * k, .852, -4.338, .854, .855, .854);
      }
      B("soot23", ax, 1.942, -5.08, 2.589, 1.682, .032, .436);
      B("old", ax, 1.92, -4.976, .295, 2.364, .276);
      lock(ax, -4.372, 2.36, 1.52);
      table(ax, -.698, 2.297, .732, .849);
      for (let k of [ -1, 0, 1 ]) P("ricebowl", k ? "blackpot" : "china", ax + .451 * k, .865, -.696, .263, .117, .263);
      P("ladle23", "post23", ax - .139, .917, -.558, .73, .714, .695, .976, Math.PI / 2, -.636);
    } else {
      wardrobe(ax, -4.799, 2.036, 2.083);
      table(ax, -.801, 2.524, .943, .819);
      for (let i = 0; i < 3; i++) P("fold23", i % 2 ? "cream24" : theme, ax - .36, .83 + .127 * i, -.821, 1.047, .123, .637);
      P("shears23", "iron23", ax + .493, .833, -.834, 1, 1, 1, 1, 0, .285);
      for (let n = 0; n < 3; n++) P("bobbin23", "indigo24", ax + .889, .824, -.547 - .224 * n, .109, .164, .11);
    }
    for (let k of [ -1, 1 ]) B(timber, k * (part - .512), 1.348, -5.143, .141, 2.684, .146);
  }(station);
  !function({frame: f, lock: lock, key: key, w: w, theme: theme}) {
    const {put: P, box: B, beam: L} = f;
    let x = (key % 2 ? 1 : -1) * (w - 4.489), z = 2.453;
    P("jar24", key % 2 ? "kilnPot23" : "glazed23", x, -.154, z, 1.217, 1.13, 1.19);
    bowl32(f.pt(x, .635, z), .369);
    lock(x, z, .928, .932);
    P("pestle24", "stone23", -x, -.163, 2.581, 1.31, 1.323, 1.32);
    L("raw23", -x, .025, z + .066, .397 - x, .703, 2.627, .123, !1);
    lock(-x, z, .927, .925);
    for (let k of [ -1, 1 ]) {
      const a = k * (w - 4.898);
      for (let j of [ 0, 1 ]) B("gray24", a, .135, 6.103 + 1.809 * j, .472, .606, .328);
      B("post23", a, .469, 7.008, .45, .092, 2.2, 1.15);
      lock(a, 7.008, .563, 2.22);
    }
    if (key >= 6) {
      const u = w - 5.42;
      for (let i = 0; i < 20; i++) {
        let j = i % 5, k = .2 * (i - j);
        P("bar", 6 === key ? "raw23" : "post23", .229 * j - u + .012 * k, .213 * k - .041, 10.223, .223, 2.18, .221, 1 + .132 * Math.sin(6 * i), Math.PI / 2, .033);
      }
      lock(.501 - u, 10.223, 1.269, 2.319);
    }
  }(station);
}

function table24(f, x, z, w, d, H, m, lock) {
  const {box: B, put: P} = f;
  B(m, x, H - .042, z, w, .084, d);
  for (let s of [ -1, 1 ]) {
    B("post23", x, H - .14, z + s * (.5 * d - .111), w - .11, .134, .089);
    for (let k of [ -1, 1 ]) B(m, x + k * (w / 2 - .093), .5 * H, z + s * (d / 2 - .099), .087, H, .096);
    B(m, x + s * (w / 2 - .093), .249, z, .072, .067, d - .145);
  }
  B("post23", x, .279, z, w - .123, .063, .077);
  lock(x, z, w, d);
}

function measure24(x, y, z, a = 0, sc = 1) {
  const f = frame23(x, y, z, a);
  for (let k of [ "measure24", "measureEdge24" ]) f.put(k, "measure24" === k ? "ash23" : "tarnish24", 0, 0, 0, sc, sc, sc, .942);
}

function goods24(side, i, x, z, h, j, r) {
  const f = frame23(x, .916, z, (side > 0 ? Math.PI : 0) + .075 * Math.sin(21 * j));
  const {put: put, beam: beam, box: box} = f;
  const a = .621 * j + side;
  const hue = .934 + .217 * Math.cos(13 * a);
  let nr = i + (1 === side ? 4 : 0);
  if (0 === nr || 5 === nr) {
    const u = .892 + .338 * r;
    put("basket24", "twine24", 0, 0, .074, u, u, u, hue);
    put("dates24", 0 === nr ? 2 === j ? "red24" : "ochre24" : 3 === j ? "cream24" : "goods15heap3", 0, -.011, .074, u, u, u, hue);
    1 !== j && 3 !== j || put("grainSpoon23", "ash23", .018, .18, .079, .432, .794, .45, 1, -.44, -.37);
  } else if (2 === nr || 7 === nr) {
    let n = 4 + j % 3;
    for (let k = 0; k < n; k++) put("ware24", 7 === nr ? "jade24" : k === n - 1 ? "cobalt" : "china", 0, .037 * k, .125, 1.51, 1.52, 1.55, hue);
    for (let k = 0; k < 3 - j % 3; k++) put("ware24", 7 === nr ? "kilnBlack23" : "china", -.061, .036 * k, -.226, 1.192, 1.197, 1.19, .92);
    put("ware24", 7 === nr ? "ivory24" : "jade24", .215, 0, -.232, .926, .93, .91, 1);
  } else if (1 === nr) if (0 === j) measure24(x, .916, z, a, 1.36); else {
    put("flask24", j % 2 ? "kilnRed23" : "glazed23", 0, .001, .081, 1.326, 1.321, 1.331, .99, 0, a);
    put("flask24", j % 2 ? "tarnish24" : "kilnPot23", .085, 0, -.248, .908, .902, .91, 1, 0, .36 * a);
  } else if (3 === nr) {
    for (let n = 0; n < 2 + j % 3; n++) put("fold23", [ "indigo", "gingham23", "cotton", "greenPrint23", "stripe" ][(2 * j + n) % 5], .014 * Math.sin(3 * n), .091 * n, .096, .546, .096, .599, hue, 0, .01 * Math.cos(n));
    put("bobbin23", "post23", 0, 0, -.328, .112, .197, .111);
  } else if (4 === nr) if (4 === j) measure24(x, .916, z, -.347, 1.31); else {
    let sca = 1.036 - .049 * Math.sin(a);
    put("basket24", "string23", 0, .001, 0, sca, sca, sca, hue);
    put("bar", "goods15heap" + j % 4, 0, .145, 0, .415, .022, .415);
    put("bead", "goods15heap" + j % 4, 0, .149, 0, .4, .124, .4);
  } else {
    for (let k = 0; k < 2 + j % 2; k++) for (let t of [ "parcel23", "twine23" ]) put(t, "parcel23" === t ? "kraft23" : "string23", 0, .139 * k, .095, .47, .14, .483, hue, 0, .051 * k);
    put("pot23", j % 2 ? "kilnRed23" : "kilnBlack23", 0, 0, -.313, .269, .283, .262, hue);
  }
  if (0 === j || 4 === j) {
    let fx = x + .542 * Math.sign(j - 2);
    for (let k = 0; k < 5; k++) frame23(fx, h + .155 + .018 * k, z + .45 * side).put("bar", "twine24", 0, 0, 0, .118, .019, .118, 1);
  }
}

function locust24(x, z, H, randA) {
  collect20(x, z, "槐");
  const ang = 2.1 * randA;
  const sc = H / 10.7;
  place23("trunk24", "bark20", x, -.061, z, ang, 1.132, 1.15, 1.13, .85);
  for (let k = 0; k < 7; k++) {
    let M = frame23(x, 0, z, ang + 2 * k * Math.PI / 7);
    let h = sc * (1.277 + .383 * rand()), w = 1.16 + .43 * rand();
    M.put("bough24", "bark20", .709, 3.114, -.07, w, h, w, .914);
    for (let [dx, dy, dz] of [ [ 1.11, 3, .108 ], [ .529, 2.58, 1.34 ], [ .971, 2.81, -.805 ] ]) {
      const p = M.pt(.71 + dx * w, 3.114 + dy * h, dz * w - .07);
      for (let j = 0; j < 4; j++) {
        const b = [ p[0] + 2.51 * rand() - 1.25, p[1] + 2.233 * rand() - .749, p[2] + 2.562 * rand() - 1.281 ];
        beam("shade", p, b, .053);
        for (let n = 0; n < 17; n++) {
          dummy.position.set(b[0] + 2.019 * (rand() - .5), b[1] + 1.557 * (rand() - .5), b[2] + 2.013 * (rand() - .5));
          dummy.rotation.set(2 * rand() + .814, 6.286 * rand(), .657 * rand());
          submit("leaf", "leaves", .791 + .811 * rand(), .753 + .86 * rand(), 1, .52 + .66 * rand());
        }
      }
    }
  }
  release20();
  trunk20(x, z, 1.346, 1.346);
}

const veg32 = {
  patches: [],
  mats: {},
  templates: new Map,
  beds: 0,
  count: 0
};

function random32(n) {
  let a = n >>> 0;
  return () => {
    a = Math.imul(1664525, a) + 1013904223 >>> 0;
    return a / 4294967296;
  };
}

function buffer32() {
  const pos = [], col = [], uv = [], tri = [];
  return {
    point: function(x, y, z, c, u = 0, v = 0) {
      pos.push(x, y, z);
      col.push(...c);
      uv.push(u, v);
      return pos.length / 3 - 1;
    },
    quad: function(i, n) {
      tri.push(i - n - 1, i - 1, i - n, i - 1, i, i - n);
    },
    mesh: function() {
      const g = new T.BufferGeometry;
      for (let [name, v, k] of [ [ "position", pos, 3 ], [ "color", col, 3 ], [ "uv", uv, 2 ] ]) g.setAttribute(name, new T.Float32BufferAttribute(v, k));
      g.setIndex(tri);
      g.computeVertexNormals();
      g.computeBoundingSphere();
      return g;
    },
    tri: tri
  };
}

function rosette32(type, n, fine) {
  const key = [ type, n, fine ].join("/");
  if (veg32.templates.has(key)) return veg32.templates.get(key);
  const g = buffer32(), r = random32(5132 + 91823 * type + 1033 * n), slim = 1 === type, small = 2 === type;
  const total = (slim ? 14 : small ? 10 : 16) + Math.floor(4 * r()), phi = 6.28 * r();
  for (let j = 0; j < total; j++) {
    const k = j / (total - 1), a = phi + 2.39996 * j + .32 * r(), s = Math.sin(a), c = Math.cos(a);
    const light = (.71 + .49 * r()) * (.81 + .35 * r()), len = (1 - .44 * k) * (.82 + .29 * r()), bias = r() - .5;
    const reach = (slim ? .14 + .57 * (1 - k) : .12 + .94 * (1 - k)) * len;
    const height = (slim ? .94 + 1.15 * k : small ? .74 + .61 * k : .47 + 1.03 * k) * len;
    const width = (slim ? .096 : small ? .246 : .39) * len * (.76 + .35 * r());
    const twist = .93 * (r() - .5), bend = .35 + .58 * r();
    const curl = (slim ? .68 : .599) * (1 - k) + .1 * r(), roll = 2.1 * (r() - .5);
    const color = slim ? [ .102, .198, .052 ] : small ? [ .126, .229, .056 ] : [ .071, .164, .045 ];
    const N = 3 === fine ? slim ? 15 : 32 : 2 === fine ? slim ? 9 : 14 : 1 === fine ? 5 : 2;
    const grid = 3 === fine ? [ -1, -.9, -.75, -.575, -.37, -.17, -.051, 0, .051, .17, .37, .575, .75, .9, 1 ] : 2 === fine ? [ -1, -.73, -.43, -.07, 0, .07, .43, .73, 1 ] : 1 === fine ? [ -1, -.13, 0, .13, 1 ] : [ -1, 0, 1 ];
    if (fine || !(j % 2)) for (let h = 0; h <= N; h++) {
      const t = h / N, tilt = twist * t, mid = Math.sin(Math.PI * t), turn = t * t, stem = Math.pow(1 - t, 2.7);
      let l = reach * Math.pow(t, 1.26) + .098 * t * len + .165 * k * mid;
      let y = .011 + height * (t * (1 + 1.17 * curl) - turn * curl * .98) + .149 * curl * mid;
      slim || (y -= turn * t * curl * .42 * len);
      let w = width * (slim ? .128 + .86 * Math.pow(Math.max(.001, mid), .71) : .089 + .93 * Math.pow(Math.max(.001, Math.sin(Math.PI * Math.pow(t, 1.46))), .62));
      for (let [ii, e] of grid.entries()) {
        const edge = Math.abs(e), wrinkle = (.019 * Math.sin(21 * t + roll + 3.7 * e) + .006 * Math.cos(39 * t + 2 * roll + 7.2 * e)) * edge * mid;
        let u = e * w * (1 + .073 * Math.cos(roll + 23 * t + 4.45 * e) * edge + .027 * Math.cos(3 * roll + 58 * t + 1.1 * e) * edge) + .156 * bias * turn;
        let dz = l + wrinkle - .055 * edge * mid, dy = y + w * (edge * edge * (.42 + bend * k * .32) + tilt * e + .096 * Math.sin(17 * t + 6 * e) * mid) + .78 * wrinkle;
        0 === e && (dy += .009 * len);
        const vein = slim ? .14 : Math.max(0, 1 - 10 * edge) * (.44 + .56 * stem) * (1 - .82 * t);
        const tone = (.41 + .56 * Math.sqrt(t) + .109 * edge + .081 * Math.cos(21 * t + 3 * e + j)) * light;
        const cc = color.map((q, m) => tone * (q * (1 + .41 * k) + vein * [ .25, .29, .082 ][m] + k * k * [ .117, .113, .011 ][m] + stem * [ .046, .068, .017 ][m]));
        const v = g.point(dz * s + u * c, Math.max(.002, dy), dz * c - u * s, cc, .5 * e + .5, t);
        h && ii && g.quad(v, grid.length);
      }
    }
  }
  const geom = g.mesh();
  veg32.templates.set(key, geom);
  return geom;
}

function orchard32(X, Z, az, lines, unique, li = !1) {
  !function() {
    const m = veg32.mats;
    if (!m.soil) {
      m.soil = new T.MeshStandardMaterial({
        color: 16777215,
        vertexColors: !0,
        side: T.DoubleSide,
        roughness: .99,
        map: tx.earth,
        normalMap: tx.earthN,
        normalScale: new T.Vector2(.88, .88)
      });
      m.clods = new T.MeshLambertMaterial({
        color: 16777215,
        vertexColors: !0,
        side: T.DoubleSide
      });
      m.foliage = new T.MeshStandardMaterial({
        vertexColors: !0,
        side: T.DoubleSide,
        roughness: .79
      });
      m.foliage.onBeforeCompile = p => {
        p.uniforms.lamina33 = {
          value: wind33.texture
        };
        p.fragmentShader = "uniform sampler2D lamina33;\n" + p.fragmentShader;
        p.vertexShader = "varying vec2 bladeUV32;\n" + p.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nbladeUV32=uv;");
        p.fragmentShader = "varying vec2 bladeUV32;\n" + p.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\nfloat u32=abs(bladeUV32.x-.5)*2.;float v32=bladeUV32.y;float c33=(v32-.169*u32+.043*u32*u32+.014*cos(21.*v32+6.*u32)*u32)*7.25;float lat32=abs(fract(c33)-.5);float line32=1.-smoothstep(.008,.039+fwidth(c33)*.52,lat32);vec3 plate33=texture2D(lamina33,bladeUV32*vec2(.56,.89)).rgb;float sel33=1.-smoothstep(.04,.29,fwidth(c33));float sub33=1.-smoothstep(.01,.041+fwidth(u32)*10.,abs(fract(13.*u32+1.46*lat32+.13*plate33.x)-.5));diffuseColor.rgb*=.959+.22*line32*(1.-.69*u32)+.24*(plate33.g-.5)+.20*(plate33.b-.5)+.094*sub33*sel33;diffuseColor.rgb+=vec3(.057,.062,.018)*(1.-smoothstep(.007,.027+fwidth(u32),u32))*(1.-.86*v32)+vec3(.034,.034,.008)*line32*sel33*(1.-u32);");
      };
      m.lo = new T.MeshLambertMaterial({
        vertexColors: !0,
        side: T.DoubleSide
      });
      m.stone = new T.IcosahedronGeometry(1, 0);
      m.pebble = new T.IcosahedronGeometry(1, 1);
      veg32.root = new T.Group;
      veg32.root.name = "菜畦 · 土垄与植株（示意）";
      wscene.add(veg32.root);
    }
  }();
  const r = random32(unique), m = veg32.mats, b = buffer32(), bits = buffer32(), blades = buffer32();
  const area = new T.Group;
  area.position.set(X, 0, Z);
  area.rotation.y = az;
  veg32.root.add(area);
  const plantSets = new Map;
  const addPlant = (type, x, y, z, scale) => {
    const id = 3 * type + Math.floor(3 * r());
    plantSets.has(id) || plantSets.set(id, []);
    plantSets.get(id).push([ x, y, z, scale, 6.28 * r(), .52 * r() + .72, .32 * r() + .81, r() ]);
    veg32.count++;
  };
  function peb(x, y, z, size, hue) {
    const a = (li ? m.pebble : m.stone).attributes.position, P = .31 + .49 * r(), U = .44 + .71 * r();
    const yaw = 6.27 * r(), S = Math.sin(yaw), C = Math.cos(yaw);
    for (let j = 0; j < a.count; j++) {
      let dx = a.getX(j) * size, dy = a.getY(j) * size * P, dz = a.getZ(j) * size * U;
      j < 60 && r();
      let t = hue * (.84 + .21 * Math.cos(7.4 * a.getX(j) + x + 3.1 * a.getY(j)) + .24 * a.getY(j));
      if (li) {
        dx *= 1 + .071 * Math.cos(6.9 * a.getY(j) + y);
        dz *= 1 + .109 * Math.sin(6 * a.getX(j) + z);
      }
      bits.tri.push(bits.point(x + dx * C + dz * S, y + dy, z + dz * C - dx * S, [ .123 * t, .07 * t, .032 * t ]));
    }
  }
  for (let row = 0; row < lines.length; row++) {
    const [cx, cz, w, d, type, am] = lines[row], phase = 7 * r();
    veg32.beds++;
    const dry = .77 + .38 * r(), height = .113 + .055 * r(), sway = .023 + .014 * r();
    function soil(u, v) {
      const xn = u - cx, zn = v - cz, xe = Math.abs(xn), ze = Math.abs(zn);
      const x = xe / (.52 * w + .031 * Math.sin(1.85 * v + phase) + .014 * Math.sin(5.96 * v + phase));
      const z = ze / (.5 * d + .03 * Math.sin(6 * u + phase));
      const crest = Math.min(1, Math.max(0, 2.1 * (1.16 - x)), Math.max(0, (1.03 - z) * d * 1.69));
      const ridge = .012 * Math.sin(6.1 * zn + .913 * u) + .012 * Math.sin(15 * u + 1.33 * zn) + .011 * Math.sin(11.3 * zn + 4.2 * u);
      return height * (crest * crest * (3 - 2 * crest)) + ridge * crest + .0095;
    }
    const plants = [], space = 1 === type ? .244 : 2 === type ? .324 : .466, rows = 2;
    if (type >= 0) for (let t = 0; t < rows; t++) for (let j = -.5 * d + .24 + .18 * r() + .048 * t; j < .5 * d - .15; j += space * (.76 + .49 * r())) {
      if (r() < (li ? .084 : .123)) continue;
      const x = cx + ((t + .5) / rows - .5) * w * .79 + .133 * (r() - .5) + .04 * Math.sin(2.37 * j + phase);
      const z = cz + j + .064 * (r() - .5);
      const scale = (1 === type ? .219 : 2 === type ? .177 : .238) * am * (.72 + .49 * r()) * (.983 + .13 * Math.sin(phase + 2.12 * j) + .051 * Math.cos(j + 1.18)) * (r() < .085 ? .52 : 1);
      plants.push([ x, z, scale ]);
      addPlant(type, x, soil(x, z) - .022, z, scale);
    }
    const across = li ? 24 : 12, along = Math.ceil(d / (li ? .076 : .171)), width = w + .41;
    for (let j = 0; j <= along; j++) {
      let v = cz + (j / along - .5) * (d + .49);
      const center = cx + sway * Math.sin(1.81 * v + phase) + .011 * Math.cos(4.7 * v);
      for (let i = 0; i <= across; i++) {
        let x = center + (i / across - .5) * (width + .035 * Math.sin(3.6 * v)) + (r() - .5) * width * .43 / across;
        let z = v + .062 * (r() - .5) + .024 * Math.sin(6.38 * x) + .033 * Math.cos(3.58 * x + phase);
        let y = i && j && i !== across && j !== along ? soil(x, z) + .035 * (r() - .5) : -.015, ao = 1;
        for (let [u, v, rad] of plants) {
          const du = u - x, dv = v - z;
          if (Math.abs(dv) > .55) continue;
          const d2 = (du * du + dv * dv) / (rad * rad + 1e-5);
          d2 < 3 && (ao *= 1 - .65 * Math.exp(-1.25 * d2));
        }
        const col = (.68 + .33 * Math.min(1, 6.6 * Math.max(0, y))) * dry * ao * (.89 + .32 * r()) * (1 + .089 * Math.sin(13 * x + 6 * z) + .098 * Math.sin(2.9 * z + 1.25 * x));
        const idx = b.point(x, y, z, [ .56 * col, .398 * col, .25 * col ], .84 * x + 7.32, .84 * z + 4.32);
        i && j && b.quad(idx, across + 1);
      }
    }
    for (let j = 0; j < d * (li ? 29 : 6); j++) {
      let z = cz + (r() - .5) * d, x = cx + (r() - .5) * w * 1.28, y = soil(x, z) - .01;
      (li || r() > .35) && peb(x, y, z, .008 + .029 * Math.pow(r(), 2), .68 + .97 * r());
      if (j % 5 == 1) {
        const a = 6.28 * r(), L = .033 + .105 * r(), vx = L * Math.cos(a), vz = L * Math.sin(a);
        let p = bits.point(x, y + .007, z, [ .31, .214, .062 ]), s = .004 + .007 * r();
        bits.point(x + vx, soil(x + vx, z + vz) + .01, z + vz, [ .32, .237, .077 ]);
        bits.point(x + s, y + .008, z + s, [ .29, .201, .04 ]);
        bits.tri.push(p, p + 1, p + 2);
      }
    }
    for (let j = 0; j < d * (li ? 2.4 : 1.03); j++) {
      let x = cx + (r() > .5 ? -1 : 1) * w * (.42 + .26 * r()), z = cz + (r() - .5) * d;
      let y = soil(x, z) - .01, S = .044 + .097 * r();
      for (let t = 0; t < 7; t++) {
        let a = 6.28 * r(), q = .88 * r() + .33, l = S * (.26 + .69 * r()), vx = Math.cos(a) * l, vz = Math.sin(a) * l;
        const k = blades.point(x - .006, y, z - .003, [ .032, .044, .012 ]);
        blades.point(x + .006, y, z + .003, [ .052, .071, .023 ]);
        blades.point(x + .44 * vx - .004, y + S * q * .68, z + .44 * vz, [ .112, .154, .028 ]);
        blades.point(x + .44 * vx + .004, y + S * q * .7, z + .44 * vz, [ .12, .16, .031 ]);
        blades.point(x + vx, y + S * q, z + vz, [ .163, .177, .05 ]);
        blades.tri.push(k, k + 1, k + 2, k + 2, k + 1, k + 3, k + 2, k + 3, k + 4);
      }
    }
  }
  const make = (data, material, cast) => {
    let obj = new T.Mesh(data.mesh(), material);
    obj.castShadow = cast;
    obj.receiveShadow = !0;
    area.add(obj);
    return obj;
  };
  const soilMesh = make(b, m.soil, !0);
  soilMesh.userData.sourceName = "earth33";
  const loam = make(bits, m.clods, !0), grass = make(blades, m.lo, !0);
  let sets = [];
  for (const [index, instances] of plantSets) {
    let type = Math.floor(index / 3), v = index % 3, k = [ 0, 1, 2, 3 ].map(d => rosette32(type, v, d));
    const obj = new T.InstancedMesh(k[0], m.lo, instances.length), mat = new T.Object3D;
    for (let [j, [x, y, z, w, a, S, f, r]] of instances.entries()) {
      mat.position.set(x, y, z);
      mat.rotation.set(.13 * (r - .5), a, .18 * (f - 1), "YXZ");
      mat.scale.set(w, w * S, w * (.84 + .24 * r));
      mat.updateMatrix();
      obj.setMatrixAt(j, mat.matrix);
      obj.setColorAt(j, new T.Color(f * (.82 + .49 * r), f, f * (.85 + .2 * r)));
    }
    obj.receiveShadow = !0;
    obj.computeBoundingSphere();
    area.add(obj);
    sets.push({
      k: k,
      obj: obj
    });
  }
  veg32.patches.push({
    area: area,
    X: X,
    Z: Z,
    sets: sets,
    loam: loam,
    grass: grass,
    soilMesh: soilMesh,
    li: li,
    rows33: lines
  });
}

function outdoors24() {
  const sv = seed;
  seed = 6138314;
  for (let p of [ [ -114, -374 ], [ -202, -275 ], [ 150, -423 ], [ 93, -356 ], [ -224, -118 ], [ 221, 41 ], [ 233, -25 ], [ 22, -550 ], [ -137, -48 ], [ -230, 210 ], [ 133, 120 ], [ -213, -24 ], [ -186, -123 ], [ -148, -20 ], [ -207, -83 ], [ -298, -23 ], [ 250, -19 ], [ -319, -123 ], [ 113, -434 ], [ -248, 207 ], [ 269, -24 ], [ 291, -50 ], [ 65, -404 ], [ -58, 138 ] ]) locust24(...p, 9.415 + 2.991 * rand(), 2.1 * rand());
  !function() {
    const {block: block, put: put, emit: emit} = batch24();
    let n = 0;
    for (let [x, z, a, w, h, i, side] of side24.walls) {
      const C = Math.cos(a), S = Math.sin(a);
      const lime = rand() < .46 ? "ochre" : rand() < .57 ? "loess" : "masonry";
      block(x, z, n++);
      put(lime, x, .5 * h, z, w, h, .363, a, .95 + .169 * rand());
      put("old", x, .271, z, w + .04, .544, .429, a, .826);
      put("dressed23", x, .564, z, w + .057, .044, .449, a, .911);
      put("head", x, h + .082, z, w + .093, .174, .499, a, .962);
      put("rim23", x, h + .198, z, w + .132, .103, .535, a, .799);
      for (let t of [ -1, 1 ]) {
        let u = t * (.5 * w - .191);
        put("masonry", x + u * C, .5 * h, z - u * S, .446, h + .011, .449, a, .92);
        put("step", x + u * C, h + .251, z - u * S, .553, .111, .578, a, .822);
      }
      oriented14.push([ x, z, C, S, .5 * w + .248, .476 ]);
    }
    emit();
  }();
  seed = 3209960984;
  !function() {
    const {put: put, emit: emit, block: block} = batch24();
    let n = 0;
    for (let [X, Z, w, d, a, kind, zone] of marginal24) {
      const c = Math.cos(a), s = Math.sin(a), f = frame23(X, 0, Z, a);
      const B = (m, x, y, z, b, h, r, t = 1, p = 0, axis = 0) => put(m, X + c * x + s * z, y, Z + c * z - s * x, b, h, r, a, t, axis, p);
      if ("bush" === kind || "shrub" === kind) {
        const h = "shrub" === kind ? 1.16 : 1.915;
        collect20(X, Z, "灌丛");
        for (let j = 0; j < 6; j++) {
          let x = rand() - .5, z = rand() - .5, Y = h * (.44 + .438 * rand());
          f.beam("shade", 0, 0, 0, x, Y, z, .039, !1);
          for (let i = 0; i < 9; i++) {
            dummy.position.set(X + x + .387 * rand() - .184, Y + .233 * rand() - .256, Z + z + .556 * rand() - .267);
            dummy.rotation.set(1 + rand(), 6 * rand(), rand());
            submit("leaf", "leaves", .396 + .27 * rand(), .34 + .319 * rand(), 1, .796 + .613 * rand());
          }
        }
        release20();
        trunk20(X, Z, .336, .385);
        continue;
      }
      block(X, Z, n++);
      oriented14.push([ X, Z, c, s, .5 * w + .244, .5 * d + .243 ]);
      if ("shed" === kind) {
        const hh = 2.32 + .56 * rand();
        const m = rand() < .55 ? "loess" : "old";
        B(m, 0, .5 * hh, .5 * -d + .155, w, hh, .31, .899);
        B("old", 0, .294, .5 * -d + .149, w + .013, .599, .339, .914);
        for (let k of [ -1, 1 ]) {
          B(m, k * (.5 * w - .144), .5 * hh, 0, .267, hh, d, .921);
          B("old", k * (.5 * w - .14), .239, 0, .309, .479, d + .014);
          B("roof24", 0, hh + .348, .273 * d * k, w + .268, .127, 2.137, .862, .343 * k, 2);
          B("post23", 0, hh - .071, k * (.5 * d + .173), w + .243, .132, .123, .917, 0, 1);
          B("post23", k * w * .188, .5 * hh, .5 * d - .035, .15, hh, .157, .972, 0, 1);
        }
        B("head", 0, hh + .737, 0, w + .317, .152, .186);
        const b = .5 * w - .21;
        for (let t of [ .166, .484, .799 ]) B("old", 0, hh + .646 * t + .042, 0, w - .005, .266, d * (1 - .91 * t), .823);
        for (let j = 0; j < 3; j++) B("dull24", 0, .32 + .319 * j, .335, w - .79, .212, 1.066, 1.21 + .14 * rand(), 0, 1);
        for (let j of [ -1, 1 ]) B("post23", j * b * .678, .521, .936, .132, 1.042, .124);
      } else if ("stack" === kind) {
        let h = 1.419 + .72 * rand();
        f.put("straw24", "rope15", 0, .009, 0, .974, h, .965, .89 + .19 * rand());
        for (let q = 0; q < 13; q++) {
          let t = 6.283 * q / 13, fR = .904 + .094 * rand();
          f.beam("twine24", fR * Math.sin(t), .461 * h, fR * Math.cos(t), .053 * Math.sin(t), .998 * h, .057 * Math.cos(t), .021, !0, .732 + .333 * rand());
        }
        f.put("bar", "post23", 0, .728 * h, 0, .086, .812 * h, .084);
      } else {
        let base = .904 + .246 * rand();
        for (let j = 0; j < 4; j++) for (let k = 0; k < 6 - .826 * j; k++) f.put("bar", k % 2 ? "dull24" : "raw23", .268 * (k + .447 * j) - .656, .139 + .225 * j, .154 * rand() - .091, .23 + .037 * rand(), base + .276 * rand(), .26, .776 + .186 * rand(), Math.PI / 2, .024 * rand());
      }
    }
    emit();
  }();
  !function() {
    const {put: put, emit: emit, block: block} = batch24();
    const saved = seed;
    let id = 0;
    for (const [kind, X, Z, w, d, a, n] of fields28) {
      seed = 31 * n + 78129;
      const f = frame23(X, 0, Z, a), {pt: pt, put: P, beam: L} = f;
      block(X, Z, id++);
      function edge(u, v, s, h) {
        const [x, _, z] = pt(u, 0, v);
        oriented14.push([ x, z, Math.cos(a), Math.sin(a), .5 * s + .21, .5 * h + .21 ]);
      }
      if ("bed" === kind) {
        const rows = Math.max(3, Math.floor((w - 1.82) / 1.44)), step = (w - 1.82) / rows;
        const lines32 = [], rand32 = random32(77 * n + 811);
        for (let i = 0; i < rows; i++) {
          const u = (i - (rows - 1) / 2) * step, z = .41 * rand32() - .21, D = d - 1.68 - rand32();
          const k = rand32(), type = k < .085 ? -1 : k < .55 ? 0 : k < .73 ? 1 : 2;
          lines32.push([ u, z, step * (.672 + .048 * rand32()), D, type, .889 + .42 * rand32() ]);
        }
        orchard32(X, Z, a, lines32, 71 * n + 342);
        if (n % 4 != 0) {
          let x = .5 * -w + .23, len = .72 * d, c = Math.ceil(len / 1.37);
          for (let i = 0; i <= c; i++) {
            let z = .5 * -len + i * len / c;
            L("raw23", x, 0, z, x + .17 * rand() - .096, .763 + .21 * rand(), z, .074, !1);
          }
          for (let y of [ .208, .455, .692 ]) L("post23", x + .035, y, .5 * -len, x + .067, y + .039, .5 * len, .051, !1);
          for (let i = 0; i < len / .24; i++) L("raw23", x - .017, .059, .5 * -len + .24 * i, x + .033, .593 + .219 * rand(), .5 * -len + .24 * i + .18, .029, !1);
          edge(x, 0, .24, len + .52);
        }
      } else if ("thresh" === kind) {
        const u = .317 * w, v = .28 * d;
        P("bar", "stone23", u, .421, v, .821, 1.46, .821, .88, 0, 0, Math.PI / 2);
        L("raw23", u - .986, .413, v, u + .986, .413, v, .117, !1);
        for (let s of [ -1, 1 ]) L("raw23", u + .903 * s, .411, v, u + .336 * s, .216, v - 2.42, .074, !0);
        L("post23", u - .426, .22, v - 2.24, u + .448, .22, v - 2.24, .069);
        edge(u, v - 1, 2.1, 3.12);
        for (let s of [ -1, 0, 1 ]) {
          let q = .354 * -w, r = .236 * d + 1.4 * s, H = 1.021 + .707 * rand();
          P("bead", "ochre", q, .344 * H, r, 1.49, 1.13 * H, 1.457, 1.224);
          for (let j = 0; j < 25; j++) {
            let b = .251 * j;
            L("ochre", q + .779 * Math.cos(b), .035, r + .749 * Math.sin(b), q + .27 * Math.cos(b + .19), H * (1 + .13 * rand()), r + .294 * Math.sin(b), .091, !1, 1.21);
          }
          P("bar", "twine24", q, .706 * H, r, .925, .069, .929);
        }
        edge(.354 * -w, .236 * d, 1.715, 4.485);
      } else if ("woodlot" === kind) for (let s of [ -1, 1 ]) {
        let [x, h, z] = pt(s * w * .232, 0, (.207 * s + .145 * rand()) * d);
        tree(x, z, 5.03 + 3.34 * rand(), "疏林");
        trunk20(x, z, .46, .46);
      }
      if ("bed" !== kind) for (let j = 0; j < ("fallow" === kind ? 41 : 12); j++) {
        let u = rand() - .5, v = rand() - .5;
        "fallow" !== kind && "woodlot" !== kind && (v = (v > 0 ? .5 : -.5) * (.911 + .09 * rand()));
        for (let s = 0; s < 5; s++) {
          let t = 1.26 * s + .33 * j, h = .146 + .369 * rand();
          P("leaf", "leaves", u * w + .136 * Math.sin(t), .36 * h, v * d + .136 * Math.cos(t), .091, h, .189, .869 + .476 * rand(), -.692, t);
        }
      }
    }
    emit();
    seed = saved;
  }();
  seed = sv;
}

const side24 = {
  walls: [ [ -92.089, -490.605, 3.060399, 11.434, 2.5, 2, -1 ], [ -151.761, -494.668, 3.060399, 10.298, 2.47, 2, -1 ], [ -250.266, -503.476, 3.060399, 9.084, 2.47, 2, -1 ], [ -14.277, -493.845, 3.060399, 14.587, 2.42, 2, 1 ], [ -193.156, -508.401, 3.060399, 16.396, 1.9, 2, 1 ], [ -255.459, -513.471, 3.060399, 12.731, 2.23, 2, 1 ], [ 37.125, -489.519, -.088867, 12.408, 2.37, 3, -1 ], [ 58.137, -487.647, -.088867, 19.845, 2.01, 3, -1 ], [ 263.777, -470.117, -.088867, 18.621, 2.07, 3, -1 ], [ 283.433, -467.572, -.088867, 11.057, 2.02, 3, -1 ], [ 70.99, -299.508, -.038196, 12.547, 2.09, 4, -1 ], [ 87.264, -298.886, -.038196, 10.589, 1.89, 4, -1 ], [ 228.357, -294.285, -.038196, 10.697, 2.3, 4, -1 ], [ 310.883, -291.131, -.038196, 19.714, 1.85, 4, -1 ], [ 348.541, -279.555, -.038196, 12.944, 2.21, 4, 1 ], [ 40.776, -13.647, .021815, 9.562, 2.1, 5, -1 ], [ 115.816, -14.72, -0, 11.193, 2.03, 5, -1 ], [ 140.599, -14.72, -0, 11.721, 1.97, 5, -1 ], [ 164.38, -14.72, -0, 5.641, 1.89, 5, -1 ], [ -136.446, -9.38, -3.141593, 9.192, 2.02, 6, -1 ], [ -157.147, -9.38, -3.141593, 20.339, 2.4, 6, -1 ], [ -202.62, -71.538, 1.570796, 12.496, 2.32, 6, -1 ], [ -202.62, -87.759, 1.570796, 11.004, 2.2, 6, -1 ], [ -202.62, -106.2, 1.570796, 16.472, 2.02, 6, -1 ], [ -193.38, -30.82, 1.570796, 21.88, 2.5, 6, 1 ], [ -193.38, -71.414, 1.570796, 20.041, 1.92, 6, 1 ], [ -193.38, -91.805, 1.570796, 10.347, 1.91, 6, 1 ], [ -193.38, -112.626, 1.570796, 20.604, 2.21, 6, 1 ], [ -211.323, -127.38, -3.141593, 14.887, 2.26, 6, -1 ], [ -230.987, -127.38, -3.141593, 13.823, 2.35, 6, -1 ], [ -252.731, -127.38, -3.141593, 20.006, 1.91, 6, -1 ], [ -274.557, -127.38, -3.141593, 11.703, 2.41, 6, -1 ], [ -295.912, -127.38, -3.141593, 22.75, 2.36, 6, -1 ], [ -338.465, -127.38, -3.141593, 13.518, 1.87, 6, -1 ], [ -212.888, -136.62, -3.141593, 22.796, 2.29, 6, 1 ], [ -237.569, -136.62, -3.141593, 18.081, 2.02, 6, 1 ], [ -257.745, -136.62, -3.141593, 13.269, 1.96, 6, 1 ], [ -281.303, -136.62, -3.141593, 22.494, 2.11, 6, 1 ], [ -305.277, -136.62, -3.141593, 12.988, 2.37, 6, 1 ], [ -324.261, -136.62, -3.141593, 16.631, 2.52, 6, 1 ], [ -345.974, -136.62, -3.141593, 15.998, 2.52, 6, 1 ], [ -208.957, -9.43, -3.141593, 19.713, 2.22, 7, -1 ], [ -233.02, -9.43, -3.141593, 20.331, 1.84, 7, -1 ], [ -272.424, -9.43, -3.141593, 17.483, 2.17, 7, -1 ], [ -283.43, -1.31, -1.570796, 13.621, 2.12, 7, -1 ], [ -283.43, 58.188, -1.570796, 15.448, 2.14, 7, -1 ], [ -283.43, 104.694, -1.570796, 14.478, 2.43, 7, -1 ], [ -283.43, 163.275, -1.570796, 19.377, 2.35, 7, -1 ], [ -292.57, -6.743, -1.570796, 12.314, 2.26, 7, 1 ], [ -292.57, 38.157, -1.570796, 9.791, 2.38, 7, 1 ], [ -292.57, 53.879, -1.570796, 9.764, 2.52, 7, 1 ], [ -292.57, 68.767, -1.570796, 9.709, 2.19, 7, 1 ], [ -292.57, 111.408, -1.570796, 17.243, 2.32, 7, 1 ], [ -292.57, 169.891, -1.570796, 11.731, 1.98, 7, 1 ], [ -3.161, -380.224, 3.089639, 15.841, 2.5, 8, -1 ], [ 5.138, -386.191, 3.089639, 9.445, 1.99, 8, 1 ], [ -11.295, -387.046, 3.089639, 11.663, 2.29, 8, 1 ], [ -29.659, -388.001, 3.089639, 15.656, 2.15, 8, 1 ], [ -47.395, -382.009, -3.128302, 13.797, 2.1, 8, -1 ], [ -63.409, -381.796, -3.128302, 10.325, 1.9, 8, -1 ], [ -47.988, -388.392, -3.128302, 14.813, 2.01, 8, 1 ], [ -85.598, -387.892, -3.128302, 19.268, 1.84, 8, 1 ], [ -123.807, -387.384, -3.128302, 14.4, 1.92, 8, 1 ], [ -206.138, -387.195, -3.141593, 19.356, 2.46, 8, 1 ], [ -283.016, -381.411, 3.101074, 18.037, 2.4, 8, -1 ], [ -325.832, -383.147, 3.101074, 22.955, 2.54, 8, -1 ], [ -275.459, -387.5, 3.101074, 12.989, 1.83, 8, 1 ], [ -295.29, -388.304, 3.101074, 14.328, 2.05, 8, 1 ], [ -320.789, -389.338, 3.101074, 14.631, 2.41, 8, 1 ], [ -45.817, -293.924, 3.094627, 12.869, 2.5, 11, 1 ], [ -61.229, -288.01, -3.139646, 11.89, 2.44, 11, -1 ], [ -100.789, -287.933, -3.139646, 16.567, 2.09, 11, -1 ], [ -125.657, -287.885, -3.139646, 20.616, 2.13, 11, -1 ], [ -63.98, -294.295, -3.139646, 17.368, 1.83, 11, 1 ], [ -88.276, -294.248, -3.139646, 18.866, 2.2, 11, 1 ], [ -129.567, -294.167, -3.139646, 17.827, 2.47, 11, 1 ], [ -151.39, -287.855, -3.141593, 18.579, 2.12, 11, -1 ], [ -176.44, -287.855, -3.141593, 22.343, 2.29, 11, -1 ], [ -194.855, -302.845, 1.570796, 16.71, 1.96, 11, 1 ], [ -210.179, -309.855, -3.141593, 17.378, 1.96, 11, -1 ], [ -233.411, -309.855, -3.141593, 21.577, 2, 11, -1 ], [ -209.35, -316.145, -3.141593, 20.5, 2.52, 11, 1 ], [ 36.009, -448.618, -.060737, 15.323, 1.94, 13, 1 ], [ 53.235, -447.571, -.060737, 9.656, 2.07, 13, 1 ], [ 72.425, -452.294, -.06158, 7.934, 2.47, 13, -1 ], [ 68.484, -446.636, -.06158, 15.104, 2.21, 13, 1 ], [ 85.256, -443.425, -.982794, 15.128, 2.52, 13, -1 ], [ 80.098, -440.544, -.982794, 9.42, 2.37, 13, 1 ], [ 113.006, -426.736, -.057081, 13.059, 2.43, 13, 1 ], [ 135.389, -431.945, -0, 9.019, 2.27, 13, -1 ], [ 157.82, -431.945, -0, 8.759, 1.96, 13, -1 ], [ 175.065, -428.38, .398522, 17.716, 2.41, 13, 1 ], [ 180.055, -447.585, 1.570796, 14.191, 2.37, 13, -1 ], [ 175.755, -389.296, .010752, 16.471, 1.84, 17, 1 ], [ 215.457, -389.723, .010752, 21.311, 2.18, 17, 1 ], [ 240.992, -389.998, .010752, 19.475, 2.24, 17, 1 ], [ 217.135, -276.235, -1.570796, 14.99, 2.18, 18, -1 ], [ 217.135, -253.854, -1.570796, 18.205, 2.44, 18, -1 ], [ 217.135, -233.173, -1.570796, 10.807, 1.91, 18, -1 ], [ 210.865, -257.725, -1.570796, 9.828, 2.28, 18, 1 ], [ 210.865, -221.748, -1.570796, 9.389, 2.17, 18, 1 ], [ 210.865, -158.738, -1.570796, 7.876, 2.15, 18, 1 ], [ 217.417, -142.181, -1.544828, 19.608, 2.46, 18, -1 ], [ 212.459, -91.597, -1.544828, 13.867, 2.19, 18, 1 ], [ 219.135, -64.266, -1.570796, 21.268, 2.54, 18, -1 ], [ 212.865, -69.567, -1.570796, 10.667, 2.03, 18, 1 ], [ 212.865, -51.42, -1.570796, 13.936, 2.05, 18, 1 ], [ 146.02, -437.028, 1.570796, 9.076, 2.02, 23, -1 ], [ 146.02, -452.974, 1.570796, 10.452, 2.52, 23, -1 ], [ 151.98, -443.79, 1.570796, 22.601, 2.02, 23, 1 ], [ -265.02, -47.121, -1.570796, 21.558, 2.39, 25, 1 ], [ -65.747, 135.49, -3.141593, 21.054, 1.93, 27, -1 ], [ -63.532, 125.64, -3.141593, 16.624, 2.02, 27, 1 ] ]
};

const marginal24 = [ [ -154.64, -7.065, 2.26, 2.337, -3.14159, "stack", 6 ], [ -162.543, -7.598, 1.357, 1.159, -3.14159, "shrub", 6 ], [ -204.546, -66.086, 1.555, 1.702, 1.5708, "bush", 6 ], [ -204.592, -73.448, 2.197, 1.55, 1.5708, "twig", 6 ], [ -204.678, -100.844, 1.555, 1.702, 1.5708, "bush", 6 ], [ -204.511, -112.413, 1.555, 1.702, 1.5708, "bush", 6 ], [ -204.064, -123.178, 2.26, 2.337, 1.5708, "stack", 6 ], [ -208.992, -125.562, 2.197, 1.55, -3.14159, "twig", 6 ], [ -255.591, -125.175, 2.26, 2.337, -3.14159, "stack", 6 ], [ -265.018, -125.128, 2.26, 2.337, -3.14159, "stack", 6 ], [ -273.511, -125.626, 1.357, 1.159, -3.14159, "shrub", 6 ], [ -299.427, -125.765, 1.357, 1.159, -3.14159, "shrub", 6 ], [ -310.241, -126.392, 1.357, 1.159, -3.14159, "shrub", 6 ], [ -352.038, -126.033, 2.26, 2.337, -3.14159, "stack", 6 ], [ -140.241, -20.548, 2.26, 2.337, 0, "stack", 6 ], [ -191.185, -38.193, 2.26, 2.337, 4.71239, "stack", 6 ], [ -191.869, -50.624, 1.555, 1.702, 4.71239, "bush", 6 ], [ -238.316, -138.973, 2.26, 2.337, 0, "stack", 6 ], [ -247.62, -138.798, 2.26, 2.337, 0, "stack", 6 ], [ -269.356, -138.45, 2.197, 1.55, 0, "twig", 6 ], [ -278.093, -138.974, 2.26, 2.337, 0, "stack", 6 ], [ -318.978, -138.761, 2.26, 2.337, 0, "stack", 6 ], [ -332.213, -139.502, 5.534, 3.55, 0, "shed", 6 ], [ -339.675, -138.481, 2.197, 1.55, 0, "twig", 6 ], [ -352.688, -138.557, 1.555, 1.702, 0, "bush", 6 ], [ -3.646, -378.279, 1.555, 1.702, 3.08964, "bush", 8 ], [ -103.039, -379.834, 2.26, 2.337, -3.1283, "stack", 8 ], [ -115.624, -378.815, 2.26, 2.337, -3.1283, "stack", 8 ], [ -305.047, -380.606, 1.555, 1.702, 3.10107, "bush", 8 ], [ -.292, -388.397, 2.197, 1.55, 6.23123, "twig", 8 ], [ -19.928, -388.404, 2.197, 1.55, 6.23123, "twig", 8 ], [ -31.22, -389.929, 2.197, 1.55, 6.23123, "twig", 8 ], [ -45.744, -390.43, 1.555, 1.702, .01329, "bush", 8 ], [ -91.981, -389.87, 1.555, 1.702, .01329, "bush", 8 ], [ -104.119, -388.487, 1.357, 1.159, .01329, "shrub", 8 ], [ -131.476, -389.163, 1.555, 1.702, .01329, "bush", 8 ], [ -168.347, -389.119, 2.197, 1.55, 0, "twig", 8 ], [ -202.351, -389.132, 2.197, 1.55, 0, "twig", 8 ], [ -215.328, -388.908, 1.357, 1.159, 0, "shrub", 8 ], [ -246.613, -389.021, 2.26, 2.337, 0, "stack", 8 ], [ -261.178, -389.493, 2.26, 2.337, 0, "stack", 8 ], [ -289.892, -391.07, 7.411, 3.55, 6.24267, "shed", 8 ], [ -44.978, -286.154, 2.197, 1.55, 3.09463, "twig", 11 ], [ -58.637, -286.347, 1.357, 1.159, -3.13965, "shrub", 11 ], [ -79.66, -286.596, 2.197, 1.55, -3.13965, "twig", 11 ], [ -93.975, -285.069, 5.3, 3.55, -3.13965, "shed", 11 ], [ -105.635, -285.75, 2.26, 2.337, -3.13965, "stack", 11 ], [ -118.717, -285.862, 1.555, 1.702, -3.13965, "bush", 11 ], [ -174.061, -285.689, 2.26, 2.337, -3.14159, "stack", 11 ], [ -184.734, -286.26, 1.357, 1.159, -3.14159, "shrub", 11 ], [ -193.308, -286.777, 2.197, 1.55, -3.14159, "twig", 11 ], [ -203.265, -297.103, 7.091, 3.55, 1.5708, "shed", 11 ], [ -202.539, -303.923, 1.357, 1.159, 1.5708, "shrub", 11 ], [ -217.403, -307.662, 2.26, 2.337, -3.14159, "stack", 11 ], [ -237.342, -307.875, 2.197, 1.55, -3.14159, "twig", 11 ], [ -18.631, -294.748, 2.26, 2.337, 6.23622, "stack", 11 ], [ -29.715, -296.152, 5.978, 3.55, 6.23622, "shed", 11 ], [ -77.176, -296.12, 1.555, 1.702, .00195, "bush", 11 ], [ -134.998, -296.499, 2.26, 2.337, .00195, "stack", 11 ], [ -163.84, -295.301, 1.555, 1.702, 0, "bush", 11 ], [ -177.776, -295.625, 1.357, 1.159, 0, "shrub", 11 ], [ -185.634, -296.976, 5.76, 3.55, 0, "shed", 11 ], [ -209.972, -318.058, 1.555, 1.702, 0, "bush", 11 ], [ -225.27, -317.815, 2.197, 1.55, 0, "twig", 11 ], [ -232.649, -317.299, 2.197, 1.55, 0, "twig", 11 ], [ -243.305, -317.583, 2.26, 2.337, 0, "stack", 11 ], [ -194.09, -278.835, 2.197, 1.55, -1.5708, "twig", 12 ], [ -193.163, -269.237, 2.197, 1.55, -1.5708, "twig", 12 ], [ -193.304, -253.737, 2.26, 2.337, -1.5708, "stack", 12 ], [ -192.926, -243.93, 6.067, 3.55, -1.5708, "shed", 12 ], [ -193.571, -234.801, 2.197, 1.55, -1.5708, "twig", 12 ], [ -194.124, -219.21, 1.357, 1.159, -1.5708, "shrub", 12 ], [ -193.918, -211.553, 2.197, 1.55, -1.5708, "twig", 12 ], [ -193.228, -200.451, 2.26, 2.337, -1.5708, "stack", 12 ], [ -192.969, -146.585, 2.26, 2.337, -1.5708, "stack", 12 ], [ -193.166, -136.125, 2.26, 2.337, -1.5708, "stack", 12 ], [ -203.066, -286.7, 6.139, 3.55, 1.5708, "shed", 12 ], [ -202.27, -279.188, 1.555, 1.702, 1.5708, "bush", 12 ], [ -202.275, -265.689, 2.26, 2.337, 1.5708, "stack", 12 ], [ -203.078, -250.725, 4.602, 3.55, 1.5708, "shed", 12 ], [ -202.367, -241.299, 1.555, 1.702, 1.5708, "bush", 12 ], [ -202.094, -230.839, 2.197, 1.55, 1.5708, "twig", 12 ], [ -203.578, -217.361, 6.105, 3.55, 1.5708, "shed", 12 ], [ -201.782, -205.087, 1.357, 1.159, 1.5708, "shrub", 12 ], [ -202.272, -162.836, 2.197, 1.55, 1.5708, "twig", 12 ], [ -201.885, -154.723, 2.197, 1.55, 1.5708, "twig", 12 ], [ -202.856, -147.51, 2.197, 1.55, 1.5708, "twig", 12 ], [ 38.105, -456.063, 1.555, 1.702, -.06074, "bush", 13 ], [ 50.768, -454.893, 2.26, 2.337, -.06074, "stack", 13 ], [ 90.023, -439.638, 1.555, 1.702, -.98279, "bush", 13 ], [ 92.966, -435.644, 2.26, 2.337, -.05708, "stack", 13 ], [ 164.543, -434.315, 2.26, 2.337, .39852, "stack", 13 ], [ 45.277, -447.13, 1.357, 1.159, 3.08086, "shrub", 13 ], [ 58.835, -444.382, 4.815, 3.55, 3.08072, "shed", 13 ], [ 67.912, -445.091, 1.357, 1.159, 3.08001, "shrub", 13 ], [ 74.634, -444.008, 2.26, 2.337, 3.08001, "stack", 13 ], [ 78.458, -439.564, 2.197, 1.55, 2.1588, "twig", 13 ], [ 89.965, -425.496, 7.285, 3.55, 3.08451, "shed", 13 ], [ 96.615, -425.84, 2.26, 2.337, 3.08451, "stack", 13 ], [ 187.346, -440.982, 1.357, 1.159, 4.71239, "shrub", 13 ], [ 187.827, -453.464, 5.527, 3.55, 4.71239, "shed", 13 ], [ 78.625, -357.766, 2.197, 1.55, -.33667, "twig", 14 ], [ 98.047, -353.882, 2.26, 2.337, 0, "stack", 14 ], [ 110.601, -353.714, 2.26, 2.337, 0, "stack", 14 ], [ 123.208, -352.899, 1.357, 1.159, 0, "shrub", 14 ], [ 133.275, -353.07, 2.197, 1.55, 0, "twig", 14 ], [ 147.521, -349.098, 5.702, 3.55, -.67474, "shed", 14 ], [ 154.384, -345.425, 2.26, 2.337, 0, "stack", 14 ], [ 30.344, -350.94, 2.26, 2.337, 3.14159, "stack", 14 ], [ 43.825, -351.268, 2.26, 2.337, 3.14159, "stack", 14 ], [ 54.043, -351.558, 2.197, 1.55, 3.14159, "twig", 14 ], [ 69.357, -352.021, 1.555, 1.702, 3.14159, "bush", 14 ], [ 80.069, -347.809, 2.26, 2.337, 2.80492, "stack", 14 ], [ 87.529, -344.631, 6.679, 3.55, 2.80492, "shed", 14 ], [ 102.164, -344.865, 1.357, 1.159, 3.14159, "shrub", 14 ], [ 114.762, -344.972, 2.197, 1.55, 3.14159, "twig", 14 ], [ 122.327, -344.372, 1.555, 1.702, 3.14159, "bush", 14 ], [ 132.27, -344.385, 1.555, 1.702, 3.14159, "bush", 14 ], [ 152.733, -335.577, 7.097, 3.55, 3.14159, "shed", 14 ], [ 280.624, -448.073, 5.131, 3.55, -1.5708, "shed", 15 ], [ 279.305, -441.248, 1.357, 1.159, -1.5708, "shrub", 15 ], [ 280.913, -426.279, 4.953, 3.55, -1.5708, "shed", 15 ], [ 277.551, -412.39, 2.197, 1.55, -2.2143, "twig", 15 ], [ 261.691, -390.998, 2.197, 1.55, -1.58033, "twig", 15 ], [ 262.067, -353.552, 7.276, 3.55, -1.58033, "shed", 15 ], [ 262.082, -343.726, 5.232, 3.55, -1.58033, "shed", 15 ], [ 261.469, -335.068, 1.555, 1.702, -1.58033, "bush", 15 ], [ 270.456, -445.485, 1.555, 1.702, 1.5708, "bush", 15 ], [ 269.869, -436.862, 4.671, 3.55, 1.5708, "shed", 15 ], [ 270.605, -428.885, 1.555, 1.702, 1.5708, "bush", 15 ], [ 257.688, -403.132, 6.267, 3.55, .9273, "shed", 15 ], [ 252.744, -382.85, 2.197, 1.55, 1.56127, "twig", 15 ], [ 252.637, -350.176, 1.357, 1.159, 1.56127, "shrub", 15 ], [ 252.021, -339.282, 2.26, 2.337, 1.56127, "stack", 15 ], [ 251.446, -303.041, 2.26, 2.337, 1.56127, "stack", 15 ], [ 167.869, -412.303, 2.197, 1.55, -1.5708, "twig", 16 ], [ 169.491, -401.733, 6.443, 3.55, -1.5708, "shed", 16 ], [ 168.224, -386.178, 2.26, 2.337, -1.5708, "stack", 16 ], [ 169.447, -376.197, 7.115, 3.55, -1.5708, "shed", 16 ], [ 168.099, -365.201, 1.555, 1.702, -1.5708, "bush", 16 ], [ 164.434, -330.437, 2.26, 2.337, -1.94378, "stack", 16 ], [ 160.81, -318.732, 7.25, 3.55, -1.94378, "shed", 16 ], [ 150.575, -311.115, 7.266, 3.55, -2.92865, "shed", 16 ], [ 142.52, -310.934, 1.357, 1.159, -2.92865, "shrub", 16 ], [ 135.797, -308.919, 2.197, 1.55, -2.92865, "twig", 16 ], [ 125.044, -307.039, 1.555, 1.702, -2.92865, "bush", 16 ], [ 121.783, -299.98, 2.26, 2.337, -1.68957, "stack", 16 ], [ 159.199, -424.7, 2.26, 2.337, 1.5708, "stack", 16 ], [ 159.408, -412.619, 1.555, 1.702, 1.5708, "bush", 16 ], [ 159.148, -405.527, 1.555, 1.702, 1.5708, "bush", 16 ], [ 158.93, -396.626, 2.26, 2.337, 1.5708, "stack", 16 ], [ 158.8, -350.927, 5.352, 3.55, 1.5708, "shed", 16 ], [ 151.368, -321.752, 2.197, 1.55, 1.19781, "twig", 16 ], [ 144.478, -320.575, 1.357, 1.159, .21294, "shrub", 16 ], [ 137.22, -318.875, 1.357, 1.159, .21294, "shrub", 16 ], [ 128.325, -316.189, 1.357, 1.159, .21294, "shrub", 16 ], [ 120.839, -316.574, 6.098, 3.55, .21294, "shed", 16 ], [ 112.857, -302.728, 1.357, 1.159, 1.45203, "shrub", 16 ], [ 168.254, -396.316, 2.197, 1.55, .01075, "twig", 17 ], [ 179.272, -396.19, 2.197, 1.55, .01075, "twig", 17 ], [ 193.139, -396.597, 1.357, 1.159, .01075, "shrub", 17 ], [ 205.195, -397.306, 1.555, 1.702, .01075, "bush", 17 ], [ 217.951, -397.279, 1.555, 1.702, .01075, "bush", 17 ], [ 232.084, -396.868, 1.555, 1.702, .01075, "bush", 17 ], [ 246.907, -397.197, 1.357, 1.159, .01075, "shrub", 17 ], [ 180.608, -387.524, 1.555, 1.702, 3.15234, "bush", 17 ], [ 187.699, -386.51, 4.604, 3.55, 3.15234, "shed", 17 ], [ 202.635, -387.984, 1.555, 1.702, 3.15234, "bush", 17 ], [ 213.891, -386.829, 6.81, 3.55, 3.15234, "shed", 17 ], [ 219.106, -259.203, 2.197, 1.55, -1.5708, "twig", 18 ], [ 219.058, -246.616, 1.555, 1.702, -1.5708, "bush", 18 ], [ 219.444, -231.282, 2.26, 2.337, -1.5708, "stack", 18 ], [ 218.719, -221.885, 2.197, 1.55, -1.5708, "twig", 18 ], [ 218.45, -213.779, 2.197, 1.55, -1.5708, "twig", 18 ], [ 218.119, -202.694, 1.357, 1.159, -1.5708, "shrub", 18 ], [ 218.602, -194.443, 1.357, 1.159, -1.5708, "shrub", 18 ], [ 218.861, -180.145, 1.357, 1.159, -1.5708, "shrub", 18 ], [ 219.239, -172.204, 2.26, 2.337, -1.5708, "stack", 18 ], [ 219.287, -164.926, 2.26, 2.337, -1.5708, "stack", 18 ], [ 218.839, -154.722, 2.197, 1.55, -1.5708, "twig", 18 ], [ 219.903, -133.841, 2.26, 2.337, -1.54483, "stack", 18 ], [ 219.498, -124.661, 2.197, 1.55, -1.54483, "twig", 18 ], [ 220.161, -109.656, 7.251, 3.55, -1.54483, "shed", 18 ], [ 220.359, -97.275, 1.555, 1.702, -1.54483, "bush", 18 ], [ 220.57, -83.045, 2.26, 2.337, -1.54483, "stack", 18 ], [ 220.942, -39.832, 2.197, 1.55, -1.5708, "twig", 18 ], [ 221.528, -32.352, 5.114, 3.55, -1.5708, "shed", 18 ], [ 221.763, -23.96, 7.34, 3.55, -1.5708, "shed", 18 ], [ 209.359, -270.655, 2.26, 2.337, 1.5708, "stack", 18 ], [ 208.994, -263.964, 2.197, 1.55, 1.5708, "twig", 18 ], [ 208.915, -240.045, 1.555, 1.702, 1.5708, "bush", 18 ], [ 209.913, -209.838, 1.357, 1.159, 1.5708, "shrub", 18 ], [ 208.676, -198.193, 4.945, 3.55, 1.5708, "shed", 18 ], [ 208.114, -188.09, 4.527, 3.55, 1.5708, "shed", 18 ], [ 208.05, -176.542, 7.058, 3.55, 1.5708, "shed", 18 ], [ 208.893, -162.983, 2.197, 1.55, 1.5708, "twig", 18 ], [ 210.044, -148.246, 2.197, 1.55, 1.59676, "twig", 18 ], [ 209.841, -114.458, 6.383, 3.55, 1.59676, "shed", 18 ], [ 211.331, -102.791, 1.357, 1.159, 1.59676, "shrub", 18 ], [ 211.698, -36.822, 1.555, 1.702, 1.5708, "bush", 18 ], [ 210.92, -25.318, 4.553, 3.55, 1.5708, "shed", 18 ], [ 221.437, 7.371, 6.374, 3.55, -1.58468, "shed", 19 ], [ 220.085, 17.127, 1.555, 1.702, -1.58468, "bush", 19 ], [ 219.755, 25.226, 2.197, 1.55, -1.58468, "twig", 19 ], [ 220.49, 53.281, 2.26, 2.337, -1.58468, "stack", 19 ], [ 215.765, 68.589, 7.211, 3.55, -2.39965, "shed", 19 ], [ 204.634, 78.164, 2.197, 1.55, -2.39965, "twig", 19 ], [ 192.976, 87.869, 1.555, 1.702, -2.39965, "bush", 19 ], [ 186.624, 93.208, 1.357, 1.159, -2.39965, "shrub", 19 ], [ 181.88, 98.714, 2.26, 2.337, -2.13329, "stack", 19 ], [ 177.878, 105.803, 1.555, 1.702, -2.13329, "bush", 19 ], [ 173.193, 113.063, 2.197, 1.55, -2.13329, "twig", 19 ], [ 165.523, 126.871, 6.409, 3.55, -2.13329, "shed", 19 ], [ 161.981, 133.1, 5.085, 3.55, -2.13329, "shed", 19 ], [ 155.824, 140.1, 2.197, 1.55, -2.13329, "twig", 19 ], [ 150.544, 149.765, 1.357, 1.159, -1.95832, "shrub", 19 ], [ 147.91, 159.816, 1.555, 1.702, -1.95832, "bush", 19 ], [ 142.475, 174.707, 4.743, 3.55, -1.95832, "shed", 19 ], [ 136.52, 185.601, 2.26, 2.337, -1.95832, "stack", 19 ], [ 134.148, 198.099, 1.357, 1.159, -1.5708, "shrub", 19 ], [ 210.993, 7.941, 2.26, 2.337, 1.55691, "stack", 19 ], [ 211.084, 22.012, 1.555, 1.702, 1.55691, "bush", 19 ], [ 210.547, 47.503, 1.357, 1.159, 1.55691, "shrub", 19 ], [ 202.299, 67.203, 2.197, 1.55, .74195, "twig", 19 ], [ 193.008, 75.368, 2.197, 1.55, .74195, "twig", 19 ], [ 187.11, 80.221, 7.353, 3.55, .74195, "shed", 19 ], [ 177.615, 89.23, 2.26, 2.337, .74195, "stack", 19 ], [ 168.817, 102.554, 1.357, 1.159, 1.0083, "shrub", 19 ], [ 163.663, 111.258, 1.357, 1.159, 1.0083, "shrub", 19 ], [ 155.209, 123.201, 6.394, 3.55, 1.0083, "shed", 19 ], [ 148.308, 134.303, 5.987, 3.55, 1.0083, "shed", 19 ], [ 141.176, 147.299, 6.498, 3.55, 1.18327, "shed", 19 ], [ 132.259, 172.058, 1.357, 1.159, 1.18327, "shrub", 19 ], [ 127.148, 185.803, 1.555, 1.702, 1.18327, "bush", 19 ], [ 125.801, 199.799, 1.555, 1.702, 1.5708, "bush", 19 ], [ -276.134, 201.047, 1.357, 1.159, 0, "shrub", 20 ], [ -268.186, 200.265, 2.197, 1.55, 0, "twig", 20 ], [ -260.652, 199.569, 2.26, 2.337, 0, "stack", 20 ], [ -247.092, 200.013, 1.555, 1.702, 0, "bush", 20 ], [ -239.948, 200.756, 1.555, 1.702, 0, "bush", 20 ], [ -231.767, 200.034, 1.555, 1.702, .01205, "bush", 20 ], [ -220.648, 200.085, 2.197, 1.55, .01205, "twig", 20 ], [ -211.923, 200.29, 2.26, 2.337, .01205, "stack", 20 ], [ -176.921, 199.529, 2.26, 2.337, .01205, "stack", 20 ], [ -165.726, 199.523, 2.26, 2.337, .01205, "stack", 20 ], [ -157.348, 199.508, 2.197, 1.55, .01205, "twig", 20 ], [ -130.167, 198.584, 2.26, 2.337, 0, "stack", 20 ], [ -121.783, 198.341, 5.137, 3.55, 0, "shed", 20 ], [ -113.157, 199.439, 2.197, 1.55, 0, "twig", 20 ], [ -101.22, 198.926, 6.296, 3.55, 0, "shed", 20 ], [ -85.519, 198.24, 4.74, 3.55, 0, "shed", 20 ], [ -69.774, 199.053, 1.555, 1.702, 0, "bush", 20 ], [ -60.71, 199.809, 1.357, 1.159, 0, "shrub", 20 ], [ -51.701, 199.321, 2.197, 1.55, 0, "twig", 20 ], [ -276.496, 209.699, 1.357, 1.159, 3.14159, "shrub", 20 ], [ -263.869, 209.629, 2.26, 2.337, 3.14159, "stack", 20 ], [ -249.356, 209.685, 2.26, 2.337, 3.14159, "stack", 20 ], [ -241.331, 210.299, 6.047, 3.55, 3.14159, "shed", 20 ], [ -219.639, 209.606, 2.26, 2.337, 3.15364, "stack", 20 ], [ -209.441, 209.195, 2.197, 1.55, 3.15364, "twig", 20 ], [ -194.592, 209.461, 7.36, 3.55, 3.15364, "shed", 20 ], [ -181.781, 210.227, 5.836, 3.55, 3.15364, "shed", 20 ], [ -166.613, 209.578, 2.26, 2.337, 3.15364, "stack", 20 ], [ -151.705, 208.744, 2.26, 2.337, 3.14159, "stack", 20 ], [ -139.735, 209.343, 2.26, 2.337, 3.14159, "stack", 20 ], [ -124.611, 209.488, 5.936, 3.55, 3.14159, "shed", 20 ], [ -108.686, 208.622, 2.197, 1.55, 3.14159, "twig", 20 ], [ -99.798, 208.357, 2.197, 1.55, 3.14159, "twig", 20 ], [ -84.315, 209.062, 2.26, 2.337, 3.14159, "stack", 20 ], [ -77.04, 209.644, 6.875, 3.55, 3.14159, "shed", 20 ], [ -65.856, 208.201, 1.555, 1.702, 3.14159, "bush", 20 ], [ -52.978, 209.01, 4.606, 3.55, 3.14159, "shed", 20 ], [ -39.751, 209.412, 2.26, 2.337, 3.14159, "stack", 20 ], [ -32.436, 208.68, 2.26, 2.337, 3.14159, "stack", 20 ], [ -18.247, 208.627, 2.197, 1.55, 3.14159, "twig", 20 ], [ -324.398, -119.542, 2.26, 2.337, -1.5405, "stack", 21 ], [ -323.668, -109.769, 2.197, 1.55, -1.5405, "twig", 21 ], [ -324.276, -99.916, 1.357, 1.159, -1.54586, "shrub", 21 ], [ -323.38, -87.225, 2.197, 1.55, -1.5708, "twig", 21 ], [ -322.637, -77.855, 6.45, 3.55, -1.5708, "shed", 21 ], [ -324.127, -69.856, 2.197, 1.55, -1.5708, "twig", 21 ], [ -322.987, -56.101, 2.26, 2.337, -1.5708, "stack", 21 ], [ -323.221, -46.134, 2.26, 2.337, -1.5708, "stack", 21 ], [ -322.608, -36.407, 7.324, 3.55, -1.5708, "shed", 21 ], [ -317.817, -31.049, 2.197, 1.55, -.38051, "twig", 21 ], [ -308.204, -26.9, 2.197, 1.55, -.38051, "twig", 21 ], [ -333.102, -120.413, 2.26, 2.337, 1.60109, "stack", 21 ], [ -333.119, -109.227, 2.197, 1.55, 1.60109, "twig", 21 ], [ -333.274, -96.061, 2.26, 2.337, 1.5708, "stack", 21 ], [ -331.808, -40.448, 1.357, 1.159, 1.5708, "shrub", 21 ], [ -325.521, -23.599, 6.324, 3.55, 2.76109, "shed", 21 ], [ -317.673, -19.54, 6.318, 3.55, 2.76109, "shed", 21 ], [ -302.574, -14.469, 2.26, 2.337, 2.76109, "stack", 21 ], [ -183.914, -62.216, 2.197, 1.55, 0, "twig", 22 ], [ -176.056, -62.41, 2.197, 1.55, 0, "twig", 22 ], [ -165.209, -62.268, 2.26, 2.337, 0, "stack", 22 ], [ -151.164, -60.063, 1.555, 1.702, -.87606, "bush", 22 ], [ -145.448, -55.033, 5.259, 3.55, -.87606, "shed", 22 ], [ -140.974, -41.613, 1.357, 1.159, -1.5708, "shrub", 22 ], [ -185.285, -53.091, 4.488, 3.55, 3.14159, "shed", 22 ], [ -173.093, -53.681, 1.555, 1.702, 3.14159, "bush", 22 ], [ -157.742, -53.333, 2.26, 2.337, 3.14159, "stack", 22 ], [ -154.277, -50.136, 1.357, 1.159, 2.26553, "shrub", 22 ], [ -150.005, -41.285, 5.891, 3.55, 1.5708, "shed", 22 ], [ -150.3, -29.387, 4.684, 3.55, 1.5708, "shed", 22 ], [ 145.623, -463.087, 1.357, 1.159, 1.43851, "shrub", 23 ], [ 154.798, -448.667, 7.514, 3.55, 4.71239, "shed", 23 ], [ 153.992, -456.918, 1.555, 1.702, 4.71239, "bush", 23 ], [ 154.086, -462.882, 1.357, 1.159, 4.5801, "shrub", 23 ], [ -6.462, -180.094, 2.26, 2.337, 3.10461, "stack", 24 ], [ -5.877, -188.798, 2.197, 1.55, 6.2462, "twig", 24 ], [ 25.294, -239.137, 2.26, 2.337, -.0679, "stack", 28 ], [ 34.696, -239.282, 6.564, 3.55, -.0679, "shed", 28 ], [ 45.19, -237.366, 1.555, 1.702, -.0679, "bush", 28 ], [ 57.927, -237.881, 5.616, 3.55, -.01802, "shed", 28 ], [ 72.789, -236.739, 2.26, 2.337, -.01802, "stack", 28 ], [ 82.98, -236.156, 1.555, 1.702, -.01802, "bush", 28 ], [ 89.612, -237.477, 6.225, 3.55, -.01261, "shed", 28 ], [ 104.825, -236.477, 1.555, 1.702, -.00806, "bush", 28 ], [ 116.808, -236.039, 2.197, 1.55, -.00806, "twig", 28 ], [ 132.361, -236.918, 5.305, 3.55, -.00806, "shed", 28 ], [ 144.058, -236.488, 1.555, 1.702, -.00806, "bush", 28 ], [ 151.685, -236.383, 6.05, 3.55, -.00806, "shed", 28 ], [ 164.212, -236.744, 2.26, 2.337, -.00806, "stack", 28 ], [ 173.341, -235.581, 2.197, 1.55, -.00806, "twig", 28 ], [ 183.732, -235.972, 2.26, 2.337, -.00806, "stack", 28 ], [ 195.142, -236.019, 2.197, 1.55, -.00806, "twig", 28 ], [ 208.201, -235.69, 2.26, 2.337, -.00806, "stack", 28 ], [ 24.329, -230.259, 1.357, 1.159, 3.0737, "shrub", 28 ], [ 32.21, -228.258, 4.46, 3.55, 3.0737, "shed", 28 ], [ 44.234, -227.257, 4.424, 3.55, 3.0737, "shed", 28 ], [ 58.251, -228.344, 2.197, 1.55, 3.12358, "twig", 28 ], [ 71.563, -227.741, 2.197, 1.55, 3.12358, "twig", 28 ], [ 80.504, -227.625, 1.555, 1.702, 3.12358, "bush", 28 ], [ 88.694, -226.34, 6.037, 3.55, 3.12358, "shed", 28 ], [ 102.75, -226.7, 2.26, 2.337, 3.13353, "stack", 28 ], [ 118.12, -226.071, 4.707, 3.55, 3.13353, "shed", 28 ], [ 133.526, -227.06, 2.26, 2.337, 3.13353, "stack", 28 ], [ 140.551, -226.384, 2.26, 2.337, 3.13353, "stack", 28 ], [ 149.131, -227.246, 2.197, 1.55, 3.13353, "twig", 28 ], [ 158.708, -226.715, 1.357, 1.159, 3.13353, "shrub", 28 ], [ 173.735, -226.908, 2.26, 2.337, 3.13353, "stack", 28 ], [ 185.506, -225.744, 7.158, 3.55, 3.13353, "shed", 28 ], [ 198.297, -226.094, 6.747, 3.55, 3.13353, "shed", 28 ], [ -.36, 206.487, 2.26, 2.337, 0, "stack", 29 ], [ 10.882, 205.534, 6.024, 3.55, 0, "shed", 29 ], [ 18.311, 205.57, 6.355, 3.55, 0, "shed", 29 ], [ 27.808, 207.285, 1.357, 1.159, 0, "shrub", 29 ], [ 40.266, 206.154, 2.197, 1.55, 0, "twig", 29 ], [ 47.793, 206.513, 1.357, 1.159, 0, "shrub", 29 ], [ 60.262, 205.988, 2.26, 2.337, 0, "stack", 29 ], [ 73.462, 207.094, 1.357, 1.159, .0306, "shrub", 29 ], [ 88.38, 206.356, 2.197, 1.55, .05258, "twig", 29 ], [ 101.177, 205.266, 1.357, 1.159, .05258, "shrub", 29 ], [ 116.168, 203.687, 2.26, 2.337, .05258, "stack", 29 ], [ 112.101, 212.626, 1.357, 1.159, 3.19418, "shrub", 29 ], [ 118.86, 212.237, 1.357, 1.159, 3.19418, "shrub", 29 ], [ 125.807, 212.364, 2.197, 1.55, 3.19418, "twig", 29 ], [ 78.017, -301.125, 1.555, 1.702, -.0382, "bush", 4 ], [ 86.259, -300.836, 2.197, 1.55, -.0382, "twig", 4 ], [ 94.879, -300.957, 2.26, 2.337, -.0382, "stack", 4 ], [ 108.766, -299.436, 1.555, 1.702, -.0382, "bush", 4 ], [ 130.864, -299.558, 5.28, 3.55, -.0382, "shed", 4 ], [ 139.221, -298.695, 1.555, 1.702, -.0382, "bush", 4 ], [ 173.692, -297.475, 2.197, 1.55, -.0382, "twig", 4 ], [ 238.662, -294.908, 2.26, 2.337, -.0382, "stack", 4 ], [ 245.995, -294.117, 1.357, 1.159, -.0382, "shrub", 4 ], [ 294.284, -292.857, 2.197, 1.55, -.0382, "twig", 4 ], [ 324.905, -291.862, 4.648, 3.55, -.0382, "shed", 4 ], [ 337.572, -290.744, 2.26, 2.337, -.0382, "stack", 4 ], [ 344.4, -290.267, 1.555, 1.702, -.0382, "bush", 4 ], [ 44.54, -289.71, 2.26, 2.337, 3.1034, "stack", 4 ], [ 51.36, -289.143, 1.555, 1.702, 3.1034, "bush", 4 ], [ 224.914, -282.486, 2.26, 2.337, 3.1034, "stack", 4 ], [ 239.582, -282.164, 1.555, 1.702, 3.1034, "bush", 4 ], [ 262.959, -280.689, 2.26, 2.337, 3.1034, "stack", 4 ], [ 277.674, -279.982, 4.509, 3.55, 3.1034, "shed", 4 ], [ 356.793, -278.259, 1.555, 1.702, 3.1034, "bush", 4 ], [ 67.622, -488.722, 2.197, 1.55, -.08887, "twig", 3 ], [ 200.494, -476.075, 2.197, 1.55, -.08887, "twig", 3 ], [ 279.911, -470.153, 2.26, 2.337, -.08887, "stack", 3 ], [ 138.234, -468.981, 4.817, 3.55, 3.05273, "shed", 3 ], [ 177.338, -465.756, 2.26, 2.337, 3.05273, "stack", 3 ], [ 188.924, -465.796, 1.357, 1.159, 3.05273, "shrub", 3 ], [ 195.57, -464.503, 1.357, 1.159, 3.05273, "shrub", 3 ], [ 203.88, -462.993, 4.421, 3.55, 3.05273, "shed", 3 ], [ 239.053, -460.94, 1.555, 1.702, 3.05273, "bush", 3 ], [ 287.917, -456.92, 1.357, 1.159, 3.05273, "shrub", 3 ], [ 44.78, -15.76, 1.555, 1.702, .02181, "bush", 5 ], [ 170.783, -16.468, 1.357, 1.159, 0, "shrub", 5 ], [ 205.694, -16.993, 2.26, 2.337, 0, "stack", 5 ], [ 220.491, -16.837, 2.26, 2.337, 0, "stack", 5 ], [ 35.665, -2.722, 2.197, 1.55, 3.16341, "twig", 5 ], [ 223.573, -3.994, 2.197, 1.55, 3.14159, "twig", 5 ], [ -202.3, -7.166, 2.26, 2.337, -3.14159, "stack", 7 ], [ -228.121, -7.601, 2.197, 1.55, -3.14159, "twig", 7 ], [ -241.098, -7.053, 2.26, 2.337, -3.14159, "stack", 7 ], [ -255.141, -7.472, 2.197, 1.55, -3.14159, "twig", 7 ], [ -270.439, -7.518, 1.555, 1.702, -3.14159, "bush", 7 ], [ -281.374, -.445, 1.555, 1.702, -1.5708, "bush", 7 ], [ -281.08, 7.615, 2.26, 2.337, -1.5708, "stack", 7 ], [ -282.287, 15.198, 2.197, 1.55, -1.5708, "twig", 7 ], [ -281.712, 26.694, 2.26, 2.337, -1.5708, "stack", 7 ], [ -282.447, 36.261, 1.555, 1.702, -1.5708, "bush", 7 ], [ -280.499, 58.899, 6.116, 3.55, -1.5708, "shed", 7 ], [ -282.201, 69.479, 1.555, 1.702, -1.5708, "bush", 7 ], [ -281.114, 79.929, 2.26, 2.337, -1.5708, "stack", 7 ], [ -280.454, 88.643, 7.361, 3.55, -1.5708, "shed", 7 ], [ -281.607, 98.745, 1.555, 1.702, -1.5708, "bush", 7 ], [ -281.063, 109.383, 2.26, 2.337, -1.5708, "stack", 7 ], [ -282.101, 117.746, 2.26, 2.337, -1.5708, "stack", 7 ], [ -282.081, 140.482, 2.26, 2.337, -1.5708, "stack", 7 ], [ -281.616, 152.221, 2.197, 1.55, -1.5708, "twig", 7 ], [ -280.871, 195.572, 4.774, 3.55, -1.5708, "shed", 7 ], [ -282.228, 210.592, 2.197, 1.55, -1.5708, "twig", 7 ], [ -210.378, -19.946, 1.357, 1.159, 0, "shrub", 7 ], [ -218.03, -20.868, 2.26, 2.337, 0, "stack", 7 ], [ -266.178, -19.984, 2.26, 2.337, 0, "stack", 7 ], [ -277.959, -19.986, 1.357, 1.159, 0, "shrub", 7 ], [ -294.541, -8.175, 1.555, 1.702, 1.5708, "bush", 7 ], [ -293.665, 2.977, 1.357, 1.159, 1.5708, "shrub", 7 ], [ -293.45, 17.426, 2.197, 1.55, 1.5708, "twig", 7 ], [ -294.081, 29.038, 1.555, 1.702, 1.5708, "bush", 7 ], [ -293.647, 62.397, 1.357, 1.159, 1.5708, "shrub", 7 ], [ -293.819, 77.788, 1.555, 1.702, 1.5708, "bush", 7 ], [ -293.566, 88.146, 1.357, 1.159, 1.5708, "shrub", 7 ], [ -294.386, 101.253, 1.555, 1.702, 1.5708, "bush", 7 ], [ -295.473, 111.243, 4.869, 3.55, 1.5708, "shed", 7 ], [ -295.158, 143.847, 5.145, 3.55, 1.5708, "shed", 7 ], [ -294.84, 155.892, 5.108, 3.55, 1.5708, "shed", 7 ], [ -294.493, 166.571, 2.197, 1.55, 1.5708, "twig", 7 ], [ -294.625, 180.079, 6.175, 3.55, 1.5708, "shed", 7 ], [ -295.093, 194.205, 6.223, 3.55, 1.5708, "shed", 7 ], [ -295.421, 201.664, 5.771, 3.55, 1.5708, "shed", 7 ], [ -158.629, -495.053, 1.555, 1.702, 3.0604, "bush", 2 ], [ -190.909, -497.051, 2.197, 1.55, 3.0604, "twig", 2 ], [ -200.483, -497.831, 2.197, 1.55, 3.0604, "twig", 2 ], [ -247.816, -501.375, 2.197, 1.55, 3.0604, "twig", 2 ], [ -188.878, -510.368, 2.26, 2.337, 6.20199, "stack", 2 ], [ 3.863, 67.361, 2.26, 2.337, -1.63531, "stack", 1 ], [ -2.887, 174.543, 1.555, 1.702, -1.65202, "bush", 1 ], [ -5.502, 203.409, 2.197, 1.55, -1.65202, "twig", 1 ], [ 41.293, -585.195, 4.914, 3.55, -1.5708, "shed", 0 ], [ 26.104, -460.522, 2.26, 2.337, -1.75766, "stack", 0 ], [ 24.226, -418.063, 5.227, 3.55, -1.61248, "shed", 0 ], [ 21.764, -376.584, 1.357, 1.159, -1.59582, "shrub", 0 ], [ 21.594, -363.547, 2.197, 1.55, -1.59771, "twig", 0 ], [ 21.403, -352.312, 1.555, 1.702, -1.59771, "bush", 0 ], [ 13.989, -196.105, 1.555, 1.702, -1.62636, "bush", 0 ], [ 11.987, -150.233, 6.414, 3.55, -1.65069, "shed", 0 ], [ 24.352, -520.944, 2.26, 2.337, 1.37718, "stack", 0 ], [ 22.543, -508.635, 1.357, 1.159, 1.37718, "shrub", 0 ], [ 11.03, -441.321, 1.357, 1.159, 1.52911, "shrub", 0 ], [ 11.119, -431.049, 1.357, 1.159, 1.52911, "shrub", 0 ], [ 9.459, -407.874, 2.197, 1.55, 1.52911, "twig", 0 ], [ 9.265, -393.925, 1.357, 1.159, 1.54578, "shrub", 0 ], [ 8.361, -357.455, 2.197, 1.55, 1.54389, "twig", 0 ], [ 8.213, -346.825, 1.357, 1.159, 1.54389, "shrub", 0 ], [ 6.481, -295.317, 2.197, 1.55, 1.51763, "twig", 0 ], [ 4.145, -254.449, 2.197, 1.55, 1.50785, "twig", 0 ], [ 1.725, -208.465, 1.357, 1.159, 1.51523, "shrub", 0 ], [ .832, -200.578, 1.555, 1.702, 1.51523, "bush", 0 ], [ 1.014, -193.374, 1.357, 1.159, 1.51523, "shrub", 0 ], [ -2.972, -139.236, 1.555, 1.702, 1.4909, "bush", 0 ] ];

const more24 = new Map;

function travel24() {
  const sec = document.createElement("section");
  sec.id = "routes24";
  const el = (parent, type, txt, fn) => {
    let e = document.createElement(type);
    e.textContent = txt;
    fn && (e.onclick = fn);
    parent.append(e);
    return e;
  };
  const go = (where, caption, k) => el(where, "button", caption, () => {
    jumpTo(k);
    spot();
  });
  const tour = (where, txt, fn) => {
    let b = el(where, "button", txt, fn);
    b.className = "dark22";
    return b;
  };
  const entry = (key, ...arr) => {
    let i = stops.push(arr) - 1;
    more24.set("#" + key, i);
    return i;
  };
  const fgroup = (label, opened = !1) => {
    let r = el(sec, "details", "");
    r.open = opened;
    el(r, "summary", label);
    return r;
  };
  const style = document.createElement("style");
  style.textContent = "#routes24{border-block:1px solid #d2c5ae;margin:11px 0 15px;padding:6px 0 9px}#routes24 summary{font-size:15px;cursor:pointer;color:#335046;font-weight:600;line-height:2.45}#routes24 details+details{border-top:1px solid #ddd5c6}#routes24 details[open]{padding-bottom:9px}#routes24 button{margin:3px 5px 5px 0}#routes24 .dark22{background:#34534c;color:#fff;padding:.44em .96em}#routes24 small{line-height:1.65}";
  document.head.appendChild(style);
  const caption = [ "王家巷", "西巷", "北片院落", "楼东街", "常祠片区", "曹祠片区", "木作坊", "油坊", "铁作坊" ];
  const aim = (s, a, b) => [ s.X + a * s.s, s.Z + b * s.s, s.phi, .037 ];
  for (let j of samples24) {
    let index = entry(j.role, caption[j.key] + " · 院门", ...aim(j, 0, j.south + 2.873));
    j.entry = index;
    j.caption = caption[j.key];
    j.inner = entry(j.role + "-in", caption[j.key] + " · 正房", j.X, j.Z + j.s * (j.front - 1.288), j.phi, -.131);
    if (j.key < 6) {
      let side = j.key % 2 ? -1 : 1, px = j.right - 3.881;
      j.bed = entry(j.role + "-kang", caption[j.key] + " · 炕房", j.X + j.s * side * px, j.Z + j.s * (j.front - 2.743), j.phi + side * Math.PI * .5, -.337);
    }
  }
  const follow = j => {
    const i = j.key, turn = i % 2 ? -1 : 1;
    prepare34(1e4 + i, 2e4 + i);
    const A = (x, z, yaw, tilt, d) => [ j.X + x * j.s, j.Z + j.s * z, j.phi + yaw, tilt, d ];
    const r = [ A(0, j.south + 2.873, 0, .081, .54), A(0, j.south - 2.71, 0, .07, .28), A(0, j.front + 5.65, 0, .098, .83), A(0, j.front + .21, 0, -.071, .39), A(0, j.front - 2.743, 0, -.147, 1.43) ];
    i < 6 && r.push(A(0, j.front - 2.743, 1.57 * turn, -.064, .649), A(turn * (j.right - 3.881), j.front - 2.743, 1.571 * turn, -.318, 1.76));
    r.local24 = !0;
    tour16(r);
    lastSpotIndex = j.entry;
    spot();
  };
  const editions28 = fgroup("楼阁、竖笔与空地");
  editions28.id = "editions28";
  const b28 = name => el(editions28, "h4", name);
  const note28 = s => el(editions28, "small", s);
  b28("市楼 · 紫薇楼");
  go(editions28, "四街交会", 51);
  go(editions28, "顶层洪钟", 76);
  note28("又称北极楼。民国九年集资建成。当前楼基宽 " + 2 * cityHalf28 + " 米，高约 4 米。");
  !function(entry, go, tour, el, parent) {
    const st = document.createElement("style");
    st.textContent = "#more:not(.climbing34) .room34{display:none!important}#more.climbing34 > :not(.room34):not(#upstairs):not(#sunTime){display:none!important} #status34{font-size:12px;letter-spacing:.09em;padding:0 9px;color:#edce95}#more.climbing34 #upstairs{background:#eee4c9;color:#392613}#more.climbing34 button:disabled{display:none}#more.climbing34 button[hidden]{display:none!important} #j34 small{line-height:1.65} @media(max-width:630px){#more.climbing34 #sunTime{display:none}#status34{font-size:11px;padding:0 4px}}";
    document.head.append(st);
    const bars = [ [ "span", "status34" ], [ "button", "lower34" ], [ "button", "next34" ] ];
    for (const [type, id] of bars) {
      const v = document.createElement(type);
      v.id = id;
      v.className = "room34";
      $("more").insertBefore(v, $("upstairs"));
    }
    const section = document.createElement("div");
    section.id = "j34";
    const direct = [];
    for (const t of loft34.buildings) {
      const targets = targets34(t), stops34 = [];
      el(section, "h4", "市楼 · 登阁听风");
      for (let i = 0; i < targets.length; i++) {
        const goal = targets[i];
        if (!goal) continue;
        const slug = "city-" + (0 === i ? "steps" : i === targets.length - 1 ? "top" : "room" + (i - 1));
        const [x, z, h, head, p] = goal;
        const id = entry(slug, t.name + " · " + t.levels[i].name, t.x + x, t.z + z, head, p, h);
        stops34.push(id);
      }
      direct.push([ t.name, stops34[1] ]);
      tour(section, "循石阶登楼 ›", () => travel34(t, null, !0));
      for (let [j, k] of stops34.entries()) go(section, [ "侧门前", "木阁一层", "木阁二层", "钟旁" ][j], k);
      el(section, "small", "穿过砖券门洞，拾级登上三层木阁，顶层悬有洪钟。");
    }
    parent.append(section);
    const card = document.createElement("div");
    card.id = "entry34";
    for (const [name, id] of direct) go(card, name + "室内", id);
    $("quick22") ? $("quick22").prepend(card) : $("jump").querySelector("h2").after(card);
  }(entry, go, tour, el, editions28);
  b28("东南弧墙 · 魁星楼");
  go(editions28, "观文楼匾与楹联", entry("kui-ne", "奎星阁 · 东北题额", KX + 3.774, KZ - 3.746, -2.357, -.06, 7));
  go(editions28, "魁星像", entry("deity", "二层 · 魁星点斗", KX + 1.51, KZ + 1.336, -1.281, .072, 11.4));
  tour(editions28, "沿通天柱登楼 ›", spiralStart18);
  b28("门楼与庙宇");
  for (let [i, g] of gates18.entries()) {
    let tall = innerHeight > innerWidth;
    entry("niche-" + (i + 1), g.title + " · " + niches28[i], ...g.E.q(g.t, -1.028), Math.PI - g.a, -.117, 7);
    entry("cave-" + (i + 1), g.title + " · 更夫窑", ...g.E.q(g.t + 3.88 * caveSign30(), tall ? -12.5 : -10.93), Math.PI - g.a, -.078);
  }
  go(editions28, "西墙 · 竖笔", 57);
  go(editions28, "西南门外影壁", 107);
  b28("空地与场院");
  note28("村志记载堡内空地约占三分之一。");
  for (const [key, n, x, z, a, t] of [ [ "field", "北墙内菜畦", 259, -662, -.91, -.105 ], [ "thresh", "李祠北 · 打谷场", 283, -160, 2.919, -.143 ], [ "sparse", "东南弧墙疏林", 283, 141, 2.395, .031 ], [ "garden-east", "中东门内", 310, -314, -1.271, -.087 ], [ "cao-field", "西南门内", -270, 111, 3.11, -.072 ] ]) go(editions28, n, entry(key, n, x, z, a, t));
  const econ28 = fgroup("兴国寺与牌楼");
  go(econ28, "石牌楼", 70);
  go(econ28, "张氏木牌楼", 68);
  go(econ28, "贾氏木牌楼", 69);
  go(econ28, "古槐与寺钟", entry("abbey-bell", "兴国寺 · 寺钟", -78.86, -61.49, -.659, .015));
  go(econ28, "露井", entry("abbey-well", "兴国寺 · 露井", -62.99, -41.78, .758, -.214));
  go(econ28, "尧柏与大殿", entry("cypress", "兴国寺 · 尧柏", -76.31, -83.83, -.384, .26));
  go(econ28, "进兴国寺", 78);
  go(econ28, "正殿铁佛", 111);
  const places = fgroup("巷里人家与作坊", !0);
  for (let j of samples24) tour(places, "走进" + j.caption + (3 === j.key ? "民居" : "") + " ›", () => follow(j));
  !function(entry, el, go, parent) {
    const b = document.createElement("button");
    b.id = "houseDoor34";
    b.className = "hud";
    b.hidden = !0;
    b.onclick = () => moveDoor34();
    document.body.append(b);
    const style = document.createElement("style");
    style.textContent = "#houseDoor34{position:fixed;left:50%;bottom:105px;transform:translateX(-50%);color:#f8ead5;padding:9px 17px;background:#223932eb;border:1px solid #fff6;font-size:13px;border-radius:22px;z-index:6;cursor:pointer;white-space:nowrap}#houseDoor34:hover{background:#efe6cf;color:#232119}#houseDoor34[hidden],.clean #houseDoor34{display:none!important}@media(max-width:810px),(pointer:coarse){#houseDoor34{left:auto;right:4%;bottom:calc(133px + env(safe-area-inset-bottom));transform:none}}";
    document.head.append(style);
    !function(entry, el, go, place) {
      const weight = g => {
        const yard = homes34.gates[g.plot], pair = 2 === homes34.all.filter(o => o.plot === g.plot && "wing" === o.kind).length;
        const tree = solids.some(w => Math.abs(w[1] - w[0] - .357) < 5e-4 && Math.abs((w[1] + w[0]) / 2 - yard.X) < 3.4 && Math.abs((w[2] + w[3]) / 2 - yard.Z) < 4.45);
        return Math.hypot(g.x, g.z) - (pair ? 900 : 0) - (tree ? 1050 : 0) - ("post23" === g.wood ? 380 : 0);
      };
      const scores = new Map(homes34.entries.map(q => [ q, weight(q) ]));
      const pool = homes34.entries.slice().sort((a, b) => scores.get(a) - scores.get(b));
      const mains = new Map(homes34.all.filter(q => "main" === q.kind).map(q => [ q.plot, q ]));
      let chosen;
      for (const q of pool) {
        const p = mains.get(q.plot);
        if (!p || q.c < 0 || Math.abs(p.x - q.x) < 1.8 || !homes34.all.some(k => "wing" === k.kind && k.plot === q.plot)) continue;
        const points = [ [ q.x, q.z + 3.585, 0, -.094, .64 ], [ q.x, q.z - 2.287, 0, -.096, .32 ], [ p.x, p.z + .5 * p.d + 4.16, 0, -.063, .545 ], [ p.x, p.z + .5 * p.d + 1.742, 0, -.123, .431 ], [ p.x, p.z + .322, .048, -.363, 1.29 ], [ p.x + .5 * p.w - 3.057, p.z + .176, .743, -.361, 1.67 ] ];
        if (points.every(([x, z], i) => {
          const [U, V] = points[Math.max(0, i - 1)], N = Math.ceil(Math.hypot(x - U, z - V) / .116) + 1;
          for (let j = 0; j <= N; j++) for (let dx of [ -.16, 0, .16 ]) if (!passes(U + (x - U) * j / N + dx, V + (z - V) * j / N, 0)) return !1;
          return !0;
        })) {
          chosen = {
            gate: q,
            room: p,
            points: points
          };
          break;
        }
      }
      if (!chosen) return;
      const {gate: q, room: room, points: points} = chosen;
      const id = entry("yard-door", "宅院大门", q.x + .243, q.z + 2.219, -.09, -.172);
      const at = entry("yard-walk", "从院门进正房", ...points[0].slice(0, 4));
      const start = () => {
        jumpTo(at);
        for (const h of [ q, room ]) doors34.all.get(h.id).target && moveDoor34(h);
        route = points;
        route.local24 = !0;
        route.toRoom34 = !0;
        way = 0;
        hold = 0;
        stuck = 0;
        walkingAuto = !0;
        dirty = !0;
        $("start").textContent = "停下自由走";
        $("hint").style.opacity = 0;
        tell("从院门走进正房，随时可停下");
      };
      homes34.example = {
        ...chosen,
        start: start
      };
      el(place, "button", "从院门走进正房 ›", start).className = "dark22";
      go(place, "宅院大门", id);
    }(entry, el, go, parent);
    const positions = [ [ "street", "street-door", "沿街木门" ], [ "main", "main-door", "正房门" ], [ "wing", "wing-door", "厢房门" ] ];
    const avoid = [];
    for (let [kind, slug, name] of positions) {
      const possible = homes34.all.filter(q => q.kind === kind && q.score > -20 && q.roll % 3 != 0);
      possible.sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z));
      const q = possible.find(q => {
        if ("street" === kind && q.w < 7 || avoid.includes(q.plot)) return !1;
        const [x, z] = rel34(q, q.u + .295, .5 * q.d + 2.119);
        return passes(x, z, 0) && !place34(x, z, 0, 9);
      });
      if (!q) continue;
      avoid.push(q.plot);
      const [x, z] = rel34(q, q.u + .295, .5 * q.d + 2.119);
      go(parent, name, entry(slug, name + " · 开合", x, z, -q.a - .117, -.184));
    }
    el(parent, "small", "面向房屋按 B 找门，走近后按 G 或点击按钮开合。");
  }(entry, el, go, places);
  const card34 = $("entry34");
  if (card34) {
    !function(el, card) {
      const s = finder34, dlg = document.createElement("dialog");
      dlg.id = "finder34";
      dlg.setAttribute("aria-labelledby", "fTitle34");
      dlg.innerHTML = '<button class="x" type="button">返回 ×</button><h2 id="fTitle34">附近找门</h2><div class="dKey34"><span>➤　你的位置与朝向</span><span>◎　选中的门</span><span>┄　步行路线</span></div><canvas id="diagram34" role="img" aria-label="附近民居示意图，北向上。点击房屋或门选择，也可用下方的列表。"></canvas><div class="row34"><select id="pick34" aria-label="按方位和直线距离选门"></select><button id="also34">看这户院门</button></div><div id="where34" role="status"></div><div class="actions34"><button id="walkDoor34">带我走到门前　›</button><button id="locate34">直接到门前</button></div><small>点房子或门，也可从列表选。列表显示到门口的直线距离，步行路线止于门前。门位与路线均为示意。</small>';
      document.body.append(dlg);
      const style = document.createElement("style");
      style.textContent = "#finder34{width:min(612px,95vw);max-height:94dvh;padding:21px 23px;color:#332e25;background:#f5f0e5}#finder34 h2{margin-bottom:10px}#diagram34{display:block;width:100%;height:clamp(220px,43dvh,398px);background:#faf6ec;outline:1px solid #cabfab;cursor:crosshair;touch-action:manipulation}#finder34 .row34{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:13px}#finder34 [hidden]{display:none!important}#also34{margin:0;padding:7px 11px;color:#73371e;font-size:13px}#also34:hover{color:white}#pick34{border:1px solid #c9bda7;padding:7px 9px;background:#fcfaf3;color:#382e24;font:inherit;min-width:0;flex:1 1 193px;max-width:100%;border-radius:4px}#where34{margin:8px 0 5px;font-size:14px}#finder34 small{line-height:1.6;display:block;margin-top:8px;font-size:12px}#finder34 button:disabled{opacity:.42;cursor:default}#walkDoor34{background:#23534b;color:#fffbeb}#finder34 .dKey34{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12px;color:#175551;margin:0 0 10px}#finder34 .dKey34 span:nth-child(2){color:#9e3b20}#finder34 .actions34{display:flex;gap:4px;flex-wrap:wrap}#finder34 .actions34 button{padding:9px 17px;font-size:14px}#finder34 button:focus-visible,#finder34 select:focus-visible{outline:2px solid #ac462c;outline-offset:2px}#finder34 #walkDoor34:not(:disabled):hover{background:#963d24}#entry34 #findBtn34{background:#27534b;color:#fff7df}#entry34 #findBtn34:hover{background:#89402c}@media(max-width:500px){#finder34{padding:14px 13px}#diagram34{height:clamp(210px,39dvh,337px)}#finder34 .dKey34{font-size:11px;gap:2px 7px}#finder34 .actions34 button{padding:8px 11px;font-size:13px}#where34,#pick34{font-size:13px}#finder34 .dKey34 span:last-child{letter-spacing:0}}";
      document.head.append(style);
      const btn = el(card, "button", coarse ? "附近找门" : "附近找门　B", () => openFinder34());
      btn.id = "findBtn34";
      card.prepend(btn);
      btn.title = "面向民居按 B，查看附近的门和步行路线";
      dlg.querySelector(".x").onclick = () => dlg.close();
      $("walkDoor34").onclick = () => startFind34(!0);
      $("locate34").onclick = () => startFind34(!1);
      $("pick34").onchange = e => selectDoor34(s.items.find(k => k.q.id === +e.target.value));
      $("diagram34").onclick = e => {
        const rect = e.currentTarget.getBoundingClientRect(), X = e.clientX - rect.left, Z = e.clientY - rect.top;
        let pick = null, best = 16;
        for (const it of s.pins) {
          const [x, z] = s.fromWorld(it.x, it.z);
          const d = Math.hypot(X - x, Z - z);
          if (d < best) {
            pick = it;
            best = d;
          }
        }
        if (!pick) {
          const [x0, z0] = s.fromWorld(0, 0), k = s.fromWorld(1, 0)[0] - x0;
          pick = s.items.find(({q: q}) => {
            const [u, v] = local34(q, (X - x0) / k, (Z - z0) / k);
            return q.d > 0 && Math.abs(u) < q.w / 2 && Math.abs(v) < q.d / 2;
          });
        }
        pick && selectDoor34(pick);
      };
      window.addEventListener("resize", () => {
        dlg.open && drawDoors34();
      });
      window.addEventListener("keydown", e => {
        if (!("KeyB" !== e.code || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.isComposing || inPhoto)) if (dlg.open) {
          e.preventDefault();
          dlg.close();
        } else if (!document.querySelector("dialog[open]")) {
          e.preventDefault();
          openFinder34();
        }
      });
      homes34.example && more24.set("#door-map", more24.get("#yard-walk"));
    }(el, card34);
    homes34.example && tour(card34, "从院门进正房 ›", homes34.example.start);
    for (const [slug, key] of [ [ "yard-door", "院门" ], [ "street-door", "沿街木门" ], [ "main-door", "正房门" ], [ "wing-door", "厢房门" ] ]) more24.has("#" + slug) && go(card34, key, more24.get("#" + slug));
  }
  el(places, "small", "走到门边按 G 开门，或按 B 找附近的院门。");
  for (let j of samples24) go(places, j.caption + (j.key < 6 ? "炕房" : "内间"), j.key < 6 ? j.bed : j.inner);
  const shrines = fgroup("进祠堂与庙宇");
  for (let q of sacredSites24) {
    const z = void 0 === q.id ? 1.918 : 21 === q.id ? .179 : .272;
    const label = q.title;
    const u = 24 === q.id ? .486 : 0;
    go(shrines, label, entry("hall-" + (q.id ?? "li"), label + " · 殿内", q.X - z * Math.sin(q.a) + u * Math.cos(q.a), q.Z - z * Math.cos(q.a) - u * Math.sin(q.a), -q.a - Math.atan2(u, 4.667), {
      21: .148,
      22: .104,
      24: .099,
      25: .087
    }[q.id] ?? .091));
  }
  for (let [n, k] of [ [ "兴国寺铁佛", 111 ], [ "仁岩初小 · 子夏庙内", 87 ], [ "子夏庙戏台", 88 ], [ "李祠戏园", 79 ], [ "张家祠堂", 96 ], [ "常家祠堂", 97 ], [ "曹家祠堂", 98 ] ]) go(shrines, n, k);
  more24.set("#market", 72);
  const lists = fgroup("七门与街巷");
  go(lists, "楼西街西折处", entry("west-two", "楼西街 · 转向下西门", -198.62, -131.54, -1.55, .059));
  for (let [name, id] of [ [ "clan-zhang", 96 ], [ "clan-chang", 97 ], [ "clan-cao", 98 ], [ "south-screen", 107 ], [ "west-one", 112 ], [ "post-outer", 74 ], [ "zhang-arch", 68 ], [ "jia-arch", 69 ], [ "li-arch", 70 ] ]) more24.set("#" + name, id);
  for (let [i, row] of streets24.slice(0, 8).entries()) {
    const list = [ 44, 47, 52, 53, 43, 55, 112, 69 ];
    more24.set("#lane-" + row.k, list[i]);
  }
  more24.set("#walk-louxi", 51);
  more24.set("#walk-loudong", 51);
  go(lists, "楼西街北折处", 112);
  tour(lists, "从市楼走到下西门 ›", () => tour16(trails21[0]));
  for (let [k, g] of gates18.entries()) go(lists, g.title, 58 + k);
  for (let s of streets24.filter(s => "wang" === s.k || "west" === s.k)) {
    let [p, q] = s.p, l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(.5, 7.4 / l);
    go(lists, s.n, entry("lane-" + s.k, s.n, p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, Math.atan2(q[0] - p[0], p[1] - q[1]), .013));
  }
  go(lists, "布铺门口 · 双轮板车", entry("cart", "布铺门口 · 双轮板车", -1.974, 23.932, -.222, -.307));
  const sub25 = fgroup("下东门外 · 真武庙四进院");
  const via25 = (v, u, a, t, d = 1) => [ 356 + v, -10 - u, a, t, d ];
  const east25 = Math.PI / 2;
  for (let [key, label, v, u, a, t] of [ [ "screen", "影壁", 31.25, 1.12, 1.84, .024 ], [ "weituo", "铜韦驮", 38.52, -.529, -1.415, .066 ], [ "king-n", "北天王殿", 39.306, 8.035, 0, .063 ], [ "king-s", "南天王殿", 39.306, -8.035, Math.PI, .063 ], [ "arhat-n", "北厢九罗汉", 50.16, 8.159, 1.041, .021 ], [ "arhat-s", "南厢九罗汉", 61.05, -8.161, 4.195, .023 ], [ "third", "第三进", 66.64, -2.58, 1.389, .095 ], [ "fourth", "第四进", 79.62, 1.03, 1.571, .086 ] ]) go(sub25, label, entry(key, "真武庙 · " + label, ...via25(v, u, a, t).slice(0, 4)));
  const see25 = () => {
    const route = [ [ 14.33, 0, east25, .17, 1.2 ], [ 30.987, 0, east25, .051, .59 ], [ 31.534, 3.48, .097, .05, .35 ], [ 36.775, 3.56, .967, .068, 1.19 ], [ 39.515, 3.86, -.023, .073, 1.3 ], [ 39.335, .214, -east25, .072, 1.32 ], [ 39.308, -3.67, -3.146, .074, 1.39 ], [ 43.13, -1.86, -4.436, .092, .475 ], [ 45.289, 0, -4.708, .119, .393 ], [ 49.16, 0, -4.709, .152, .72 ], [ 53.64, 4.574, -5.966, .023, 1.87 ], [ 57.6, -4.683, -3.031, .033, 1.71 ], [ 62.19, 0, -4.692, .189, .91 ], [ 66.12, 0, -4.711, .122, .64 ], [ 74.01, .74, -4.87, .116, 1.02 ], [ 77.11, 0, -4.714, .054, .25 ], [ 84.54, 0, -4.712, .038, 1.06 ] ].map(k => via25(...k));
    route.local24 = !0;
    tour16(route);
    lastSpotIndex = 92;
    spot();
  };
  window.tourZhen25 = see25;
  tour(sub25, "过影壁走遍四进 ›", see25);
  el(sub25, "small", "真武庙坐东朝西，山门正对下东门。过影壁可看铜韦驮，前两进有天王、罗汉。");
  const bc = el(document.body, "button", "合上神龛隔门  G", () => setDoor25(!open25));
  bc.id = "oper25";
  bc.hidden = !0;
  bc.style.cssText = "position:fixed;bottom:max(86px,14%);left:50%;transform:translateX(-50%);background:#2c443ce8;color:#fff;border:solid 1px #fff5;border-radius:4px;z-index:6;padding:9px 14px;cursor:pointer;font-size:14px";
  style.textContent += ".clean #oper25,#oper25[hidden]{display:none}";
  const zx = fgroup("子夏庙与仁岩初小");
  go(zx, "从戏台下进院", 89);
  go(zx, "北殿教室", 87);
  for (let [key, n, x, z, a, t] of [ [ "shrine", "隔断后 · 子夏", 53.036, -528.364, -1.116, .068 ], [ "mother", "西配殿", 44.267, -510.31, -Math.PI / 2, .082 ] ]) {
    let i = entry(key, n, x, z, a, t);
    el(zx, "button", n, () => {
      setDoor25(!0);
      jumpTo(i);
      spot();
    });
  }
  el(zx, "small", "1936 年初小设在子夏庙。前教室、后神龛为复原方案。进入北殿可按 G 开合隔门。");
  const an25 = fgroup("上东门外 · 白衣庵");
  const g25 = gates18[0];
  for (let [key, lab, u, v, a] of [ [ "oldnun", "北厢 · 田氏像", 1.358, 35.5, -.043 ], [ "dragon", "南厢 · 土地龙神", -1.311, 35.5, Math.PI + .042 ], [ "whiterobe", "正殿 · 观音与善财龙女", 0, 40.42, Math.PI / 2 ] ]) go(an25, lab, entry(key, lab, ...g25.E.q(g25.t + 15.9 + u, v), a, .043));
  go(shrines, "魁星 · 笔砚与琉璃台", entry("inkstone", "魁星阁上层", KX + 1.577, KZ + 1.351, -1.304, .085, 11.4));
  const guan25 = fgroup("正街小关帝庙与上西门瓮城");
  go(guan25, "正街路西 · 小关帝庙", entry("guan-small", "路西小殿", smallTemple25.x + 7.167, smallTemple25.z + .07, -1.589, .224));
  go(guan25, "小殿门联", entry("couplet", "小殿门联", smallTemple25.x + 5.893, smallTemple25.z - .002, -1.571, .152));
  go(shrines, "李祠 · 后园", entry("garden", "李氏祠堂 · 上院后部", 306.439, -109.58, -.91, -.144));
  go(shrines, "李祠 · 后门", entry("li-back", "李氏祠堂 · 后门", 307.084, -110.702, -.02, .078));
  const lic29 = fgroup("李氏祠堂 · 从戏台到后门");
  el(shrines, "small", "按每丈约 3.2 米折算，张祠约 16 × 38.4 米，李祠约 32 × 96 米，院界为推定。曹祠据记载在西南门街丁字口东南角，旧街口未定位，图中曹祠位置为示意。");
  lic29.id = "li29";
  for (const [k, n, i] of [ [ "li-stage", "戏场院", 79 ], [ "li-second", "二院", 80 ], [ "li-upper", "上院", 81 ], [ "li-hall", "主殿五间", 82 ] ]) {
    more24.set("#" + k, i);
    go(lic29, n, i);
  }
  go(lic29, "北侧后门", more24.get("#li-back"));
  window.courtWalk29 = () => {
    let r = [ [ 307, -34, 3.14, .266, 2.1 ], [ 307, -44, 0, .095, .85 ], [ 307, -57, 1.46, .079, 1.15 ], [ 307, -66, 0, .11, .85 ], [ 307, -77, 0, .213, 1.44 ], [ 307, -81.7, 0, .265, 1.66 ], [ 321.093, -81.7, 0, .081, .96 ], [ 321.093, -97.23, 0, .053, .85 ], [ 321.093, -109.86, -1.57, -.09, 1.37 ], [ 307, -109.86, -1.01, -.14, 1.7 ], [ 307, -110.8, 0, .08, 1.31 ], [ 307, -120.19, 0, .04, .72 ] ];
    r.local24 = !0;
    tour16(r);
    spot();
  };
  tour(lic29, "从戏台穿两道院门到后门 ›", window.courtWalk29);
  go(shrines, "兴国寺 · 西南禅房院", entry("chan", "兴国寺 · 西南禅房院", -94.631, -37.885, .042, .139));
  go(econ28, "禅房院", more24.get("#chan"));
  const rr25 = fgroup("市楼十字 · 赶集");
  go(rr25, "楼东街", 72);
  go(rr25, "楼西街", entry("fair-west", "楼西街", -45.7, -14, -1.579, .035));
  go(rr25, "北正街", entry("fair-main", "正街", 1.825, -13.486, .039, .051));
  el(rr25, "small", "旬二集，逢农历四、九。");
  go(rr25, "楼东街板门铺面", entry("shop-east", "楼东街 · 板门铺面", 59.58, -10.043, 2.143, .038));
  go(rr25, "楼西街板门铺面", entry("shop-west", "楼西街 · 板门铺面", -113.72, -13.942, -.972, .04));
  courtyard25.local24 = !0;
  window.guanWalk26 = () => tour16(courtyard25);
  more24.set("#barbican", 63);
  tour(guan25, "出上西门，转南过瓮城外门 ›", window.guanWalk26);
  go(lists, "正街北端 · 回头路", entry("north-end", "北墙内 · 正街尽头", 34.16, -660.9, 0, .154));
  const near33 = fgroup("近看枝叶、布幌和水面");
  const sceneList33 = [ [ "sway", "李祠 · 树梢", 313.66, -111.55, 1.68, .72 ], [ "locust", "兴国寺 · 槐荫", -60, -56, 0, .59 ], [ "silk", "正街 · 布幌", 0, 19.26, -.706, .228 ], [ "air-dry", "晾布院 · 迎风看布", -13.23, 14.57, 0, -.06 ] ];
  for (let a of sceneList33) go(near33, a[1], entry(...a));
  el(near33, "small", "点 ＋ 近看，点倍率还原。也可双指缩放，或按住 Alt 滚轮缩放。V 键暂停或恢复风和水。");
  const land32 = fgroup("菜地、水面与院落");
  const moatView32 = entry("moat-view", "下东门桥 · 护城河", 366, -11.75, 0, -.26);
  const vegSpot32 = entry("li-veg", "李氏祠堂 · 菜畦近看", 311.5, -108.79, 2.73, -.5);
  const wellSpot32 = entry("li-well", "李氏祠堂 · 井沿", 302.458, -110.48, 0, -.97);
  go(land32, "下东门桥看水纹", moatView32);
  go(near33, "下东门桥 · 树影", moatView32);
  go(near33, "李祠 · 近看菜叶", vegSpot32);
  go(near33, "白衣庵 · 田氏像", more24.get("#oldnun"));
  go(near33, "二郎神庙 · 供像", more24.get("#hall-24"));
  sec.prepend(near33);
  go(land32, "李祠菜畦", vegSpot32);
  go(land32, "李祠井边", wellSpot32);
  go(lic29, "近看菜畦", vegSpot32);
  go(lic29, "井边", wellSpot32);
  go(land32, "王家巷院内水缸", entry("wang-jar", "王家巷 · 院内水缸", -119.27, -408.81, 0, -.67));
  go(land32, "张祠三间正殿", entry("zhang-bays", "张氏宗祠 · 正殿三间", 125, -455, 0, .12));
  poplar35.register({entry, el, go, tour, fgroup, parent: sec, begin: tour16});
  more24.set("#walk-poplars", more24.get("#poplars"));
  $("near23").after(sec);
}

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
    tex.anisotropy = 8;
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

function populate() {
  seed = 34219;
  geo.pebble = new T.IcosahedronGeometry(.5, 0);
  geo.bar = new T.CylinderGeometry(.5, .5, 1, 8);
  geo.bead = new T.SphereGeometry(.5, 7, 5);
  !function() {
    for (const [m, k, col, r] of [ [ "masonry", "kiln", 11117721 ], [ "loess", "earthwall", 13675906 ], [ "ochre", "earthwall", 14860697 ], [ "lime", "earthwall", 15392966 ], [ "old", "kiln", 9211272 ], [ "plinth", "kiln", 12499374 ], [ "stone", "granite", 12564134 ], [ "step", "granite", 9932156 ], [ "boards", "timber", 8540983 ], [ "rust", "timber", 7092518 ], [ "leaf", "granite", 7631170 ], [ "cloth", "earthwall", 14137480 ], [ "burlap", "earthwall", 11370321 ], [ "pot", "earthwall", 10180666 ], [ "grain", "earthwall", 15054948 ], [ "shade", "timber", 3942944 ], [ "ash", "granite", 7368549 ], [ "pale", "timber", 12428667 ] ]) {
      const t = tx[k + "N"];
      t.colorSpace = T.NoColorSpace;
      material[m] = new T.MeshStandardMaterial({
        color: col,
        roughness: .9,
        map: tx[k],
        normalMap: t,
        normalScale: new T.Vector2(.52, .52),
        side: T.DoubleSide
      });
    }
    for (let k of [ "head", "slate", "dark", "beam", "pine", "bar" ]) material[k].color.multiplyScalar(1.36);
  }();
  !function() {
    for (let m of [ "plinth", "masonry", "loess", "old", "boards", "ochre", "lime", "step", "stone", "beam", "pine", "head" ]) {
      let mat = material[m];
      mat && (mat.onBeforeCompile = shader => {
        shader.uniforms.weatherMap = {
          value: tx.earthwall
        };
        shader.vertexShader = "varying vec3 wCoord;\n" + shader.vertexShader.replace("#include <project_vertex>", "\n    #include <project_vertex>\n    vec4 wv=vec4(transformed,1.);\n    #ifdef USE_INSTANCING\n     wv=instanceMatrix*wv;\n    #endif\n    wCoord=(modelMatrix*wv).xyz;");
        shader.fragmentShader = "uniform sampler2D weatherMap;varying vec3 wCoord;\n" + shader.fragmentShader.replace("#include <map_fragment>", "\n    #include <map_fragment>\n    vec2 ePos=vec2(wCoord.x+wCoord.z,wCoord.y);\n    float n0=texture2D(weatherMap,ePos*.058).r;\n    float n1=texture2D(weatherMap,ePos*vec2(.25,.055)).r;\n    float n2=texture2D(weatherMap,ePos*.49).r;\n    float wear=smoothstep(.1,.53+1.7*n2,wCoord.y+.29*(n1-.55));\n    float drip=1.-smoothstep(0.,1.3,abs(wCoord.y-3.24));\n    diffuseColor.rgb*=clamp(.86+.32*n0+.21*(n1-.5)+.21*(n2-.5),.59,1.34);\n    diffuseColor.rgb*=mix(vec3(.41,.37,.34),vec3(1.),wear);\n    diffuseColor.rgb*=1.-drip*.2*(1.-n1);\n    diffuseColor.rgb*=1.-.26*smoothstep(6.0,6.48,wCoord.y)*(1.-step(6.49,wCoord.y));\n    ");
      });
    }
  }();
  {
    let t = tx.bakedTile24N = (new T.TextureLoader).load("assets/surface-4c5784733ec8.png", () => dirty = !0);
    t.flipY = !1;
    t.colorSpace = T.NoColorSpace;
    t.generateMipmaps = !0;
    t.minFilter = T.LinearMipmapLinearFilter;
    t.magFilter = T.LinearFilter;
    t.anisotropy = 4;
    t.wrapS = t.wrapT = T.RepeatWrapping;
  }
  {
    let t = tx.bakedTile24 = (new T.TextureLoader).load("assets/surface-f664ba3abc3b.jpg", () => dirty = !0);
    t.flipY = !1;
    t.colorSpace = T.SRGBColorSpace;
    t.generateMipmaps = !0;
    t.minFilter = T.LinearMipmapLinearFilter;
    t.magFilter = T.LinearFilter;
    t.anisotropy = 4;
    t.wrapS = t.wrapT = T.RepeatWrapping;
  }
  {
    let t = tx.field28 = (new T.TextureLoader).load("assets/surface-0a31567d1257.png", () => dirty = !0);
    t.flipY = !1;
    t.colorSpace = T.NoColorSpace;
    t.anisotropy = 4;
  }
  {
    let t = tx.routes24 = (new T.TextureLoader).load("assets/surface-67641f2c2748.png", () => dirty = !0);
    t.flipY = !1;
    t.colorSpace = T.NoColorSpace;
    t.generateMipmaps = !1;
    t.minFilter = T.LinearFilter;
    t.magFilter = T.LinearFilter;
    t.anisotropy = 1;
  }
  sun.color.set(16769717);
  sun.intensity = 4.28;
  sky.color.set(13361147);
  sky.groundColor.set(11902081);
  sky.intensity = 1.78;
  sun.shadow.mapSize.set(3072, 3072);
  sun.shadow.bias = -142e-6;
  sun.shadow.normalBias = .029;
  Object.assign(sun.shadow.camera, {
    left: -51,
    right: 51,
    top: 47,
    bottom: -47,
    far: 183
  });
  sun.shadow.camera.updateProjectionMatrix();
  sunAt(0, 12);
  cross14 && function() {
    const W = cityHalf28, x = -(3.231 + .604 * cityExtra28), Z = -(W + 1.867);
    const C = {
      id: "city",
      name: "市楼",
      x: 0,
      z: 0,
      entry: [ x, Z - 1.276 ],
      steps: [],
      levels: [],
      base: W,
      sx: x
    };
    loft34.buildings = [ C ];
    function layer(t, name, y, w, d, wt, dt, door) {
      let k = t.levels.length;
      t.levels.push({
        t: t.id,
        k: k,
        name: name,
        y: y,
        w: w,
        d: d,
        wt: wt,
        dt: dt,
        door: door,
        rect: [],
        holes: [],
        pins: []
      });
    }
    function add(t, x, a, b, w, bottom, top, n, stone = !1) {
      let A = t.levels[bottom], B = t.levels[top];
      let s = {
        id: t.id,
        x: x,
        a: a,
        b: b,
        w: w,
        i: bottom,
        j: top,
        f: A.y,
        y: B.y,
        n: n,
        stone: stone
      };
      t.steps.push(s);
      return s;
    }
    layer(C, "西北角 · 侧门", 0, 0, 0);
    layer(C, "侧门 · 石阶", 1.092, 0, 0);
    layer(C, "木阁一层", 4.01, W - .326, W - .326, 1.588, 1.741, 3);
    layer(C, "木阁二层", 7.175, 2.276, 2.276, 1.566, 1.686, -1);
    layer(C, "顶层 · 洪钟", 10.36, 2.895, 2.895, 1.762, 1.586, 1);
    add(C, x, Z, -W - .53, 1.189, 0, 1, 6, !0);
    add(C, x, .213 - W, -2.214, cityExtra28 ? .875 : .772, 1, 2, 14);
    add(C, 1.001, .98, -.721, .782, 2, 3, 14);
    add(C, -1.001, -.956, .703, .782, 3, 4, 14);
    const hw = cityExtra28 ? .501 : .412;
    C.cut = [ x - hw, x + hw, .276 - W, -2.21 ];
    C.levels[2].holes.push(C.cut);
    C.levels[3].holes.push([ .55, 1.463, -.729, .971 ]);
    C.levels[4].holes.push([ -1.463, -.55, -.948, .711 ]);
  }();
  if (cross14) {
    active34("city-body", () => {
      foundation();
      !function() {
        if (!cross14) return;
        const saved = seed;
        for (const [k, label] of [ "熏重", "朝旭", "拱辰", "映庚" ].entries()) {
          const a = k * Math.PI / 2, d = cityHalf28 + .17, y = 3.626;
          const m = "shilou18" + k;
          material[m] || painted15(m, label, !1, "#c4b8a1", "#231e19", "#796b57");
          const p = new T.PlaneGeometry(1.355, .317);
          p.rotateY(a);
          p.translate(Math.sin(a) * d, y, Math.cos(a) * d);
          direct(p, m);
        }
        seed = saved;
        material.bell18 = new T.MeshStandardMaterial({
          color: 9859395,
          map: tx.patina,
          roughness: .58,
          metalness: .25,
          side: T.DoubleSide
        });
        material.rim18 = new T.MeshStandardMaterial({
          color: 12818522,
          map: tx.patina,
          roughness: .51,
          metalness: .29,
          side: T.DoubleSide
        });
        const B = 10.973;
        function lathe(m, pts) {
          const g = new T.LatheGeometry(pts.map(([r, z]) => new T.Vector2(r, z)), 64);
          g.translate(0, B, 0);
          batchGeom(g, m);
        }
        lathe("bell18", [ [ .483, 0 ], [ .515, .002 ], [ .514, .024 ], [ .49, .055 ], [ .455, .148 ], [ .414, .318 ], [ .388, .544 ], [ .367, .936 ], [ .351, 1.031 ], [ .317, 1.103 ], [ .251, 1.146 ], [ .13, 1.186 ], [ 0, 1.193 ], [ 0, 1.17 ], [ .115, 1.166 ], [ .24, 1.133 ], [ .297, 1.091 ], [ .331, 1.025 ], [ .348, .935 ], [ .369, .542 ], [ .395, .317 ], [ .435, .14 ], [ .483, 0 ] ]);
        for (const [r, z] of [ [ .497, .053 ], [ .474, .104 ], [ .436, .239 ], [ .429, .273 ], [ .382, .79 ], [ .379, .82 ], [ .361, .997 ], [ .347, 1.046 ] ]) lathe("rim18", [ [ r - .013, z - .011 ], [ r + .005, z - .008 ], [ r + .008, z ], [ r + .004, z + .01 ], [ r - .014, z + .012 ] ]);
        for (let k = 0; k < 8; k++) {
          const a = Math.PI * k / 4;
          const U = (r, z) => [ r * Math.sin(a), B + z, r * Math.cos(a) ];
          beam("rim18", U(.422, .276), U(.394, .549), .018);
          beam("rim18", U(.394, .549), U(.373, .785), .018);
          bead("rim18", ...U(.366, .909), .056);
        }
        cube("beam", 0, 12.736, 0, .225, .243, 4.646);
        for (const x of [ -.082, .082 ]) cube("iron", x, 12.69, 0, .033, .344, .103);
        cube("iron", 0, 12.534, 0, .232, .03, .12);
        beam("iron", [ 0, 12.532, 0 ], [ 0, 12.372, 0 ], .056);
        beam("iron", [ -.078, 12.363, 0 ], [ .078, 12.363, 0 ], .045);
        for (let i = 0; i < 16; i++) {
          const hoop = k => [ 0, 12.153 + .251 * Math.sin(k * Math.PI / 16), .159 * Math.cos(k * Math.PI / 16) ];
          beam("bell18", hoop(i), hoop(i + 1), .068);
        }
      }();
    });
    !function() {
      const t = loft34.buildings[0];
      active34("city-entrance", () => function(t) {
        const x = t.sx, W = t.base, L = t.cut[0], R = t.cut[1], y = 1.092;
        solid(x, -W - .764, 1.401, 1.409);
        const side = (m, l, r, f, b, h, k) => {
          r - l > .001 && panelBox(m, .5 * (l + r), .5 * (h + k), .5 * (f + b), r - l, k - h, b - f, 0, 2.36);
        };
        side("plinth", -W, L, -W, -2.2, 0, 3.89);
        side("plinth", R, -2.77, -W, -2.2, 0, 3.89);
        side("old", L, R, -W, -2.2, 0, 1.048);
        side("plinth", L, R, -W, .276 - W, 3.493, 3.89);
        side("stone", L - .034, R + .034, -W - .53, .22 - W, y - .143, y);
        side("old", L - .088, R + .088, -W - .53, -W, 0, y - .144);
        for (const p of [ L - .095, R + .095 ]) {
          panelBox("old", p, 2.263, -W - .053, .188, 2.409, .16);
          panelBox("stone", p, 1.258, -W - .098, .218, .342, .212);
          cube("beam", p + (p < x ? .08 : -.08), 2.26, -W - .081, .088, 2.283, .153);
        }
        panelBox("step", x, 3.41, -W - .058, R - L + .492, .186, .203);
        cube("beam", x, 3.276, -W - .063, R - L + .165, .11, .143);
        for (let j = 0; j < 6; j++) panelBox("boards", L - (j + .5) * (R - L) / 6, 2.168, -W - .169, (R - L) / 6 - .003, 2.108, .08, 0, 1.93, .841 + j % 2 * .072);
        for (const h of [ .278, 1.09, 1.844 ]) cube("shade", x - (R - L), y + h, -W - .221, R - L - .05, .09, .062);
        for (const h of [ .349, 1.765 ]) cube("iron", L - .094, y + h, -W - .237, .345, .073, .033);
        cube("iron", L - .66, 2.222, -W - .276, .118, .165, .037);
        const handle = new T.TorusGeometry(.061, .01, 9, 22);
        handle.translate(L - .659, y + 1.079, -W - .309);
        batchGeom(handle, "iron");
        for (const v of [ L - .021, R + .021 ]) cube("beam", v, 4.017, (.276 - W - 2.21) / 2, .075, .118, W - .276 - 2.21);
        for (let j = 0; j < 2; j++) flight34(t, t.steps[j]);
        baluster34(t, t.levels[2], R + .014, .413 - W, R + .014, -2.286, .736);
      }(t));
      for (let i = 0; i < 3; i++) {
        const q = t.levels[i + 2], H = 2 === i ? 2.51 : 2.153;
        active34("city-frame-" + i, () => {
          0 !== i ? deck34(q, t, 2 === i ? 6.13 : 5.762, 2 === i ? 6.13 : 5.762, .219) : deck34(q, t, 3.456, 3.774, .024, !1);
          lattice34(t, q, q.y + H, 2 === i ? 13.211 : t.levels[i + 3].y - .198, 2 === i ? "pine" : "beam");
          2 === i && panelBox("boards", 0, 13.258, 0, 4.02, .099, 3.78, 0, 1.73, .77);
          for (let s of [ -1, 1 ]) for (let p of [ -1, 1 ]) q.pins.push([ 2.015 * s, 2.015 * p, .192 ]);
          const w = [ 5.04, 4.77, 4.58 ][i];
          for (let k = 0; k < 4; k++) {
            const a = k * Math.PI / 2;
            for (let j = 0; j < 3; j++) {
              const u = (j / 3 - .5) * w;
              q.pins.push([ u * Math.cos(a) + .5 * w * Math.sin(a), .5 * w * Math.cos(a) - u * Math.sin(a), .157 ]);
            }
          }
          i < 2 && flight34(t, t.steps[i + 2]);
          1 === i && baluster34(t, q, .523, -.697, .523, .977, .756);
          2 === i && baluster34(t, q, -.524, -.903, -.524, .712, .756);
        });
        active34("city-life-" + i, () => dressing34(t, q));
      }
    }();
  } else foundation();
  cross14 ? active34("city-street", streetDetail) : streetDetail();
  finish();
  !function() {
    const prev = seed;
    seed = 91723;
    function wall(x, z, u, v, h = 2.5, m = "loess") {
      let w = Math.hypot(u - x, v - z), a = Math.atan2(z - v, u - x), X = (u + x) / 2, Z = (z + v) / 2;
      panelBox(m, X, .5 * h, Z, w, h, .398, a);
      panelBox("old", X, .302, Z, w + .021, .613, .465, a);
      cube("step", X, h - .08, Z, w + .05, .101, .49, a);
      cube("head", X, h + .115, Z, w + .11, .241, .61, a);
      cube("slate", X, h + .25, Z, w + .134, .075, .72, a);
      let n = Math.ceil(w / .173);
      for (let i = 0; i < n; i++) {
        let k = (i + .5) / n;
        cube("head", x + (u - x) * k, h + .3, z + (v - z) * k, .139, .093, .744, a, 0, .68 + .38 * rand());
      }
      for (let i = 0; i < Math.ceil(w / 3); i++) solid(x + (u - x) * (i + .5) / Math.ceil(w / 3), z + (v - z) * (i + .5) / Math.ceil(w / 3), Math.abs(x - u) / Math.ceil(w / 3) + .42, Math.abs(v - z) / Math.ceil(w / 3) + .42);
    }
    function row(x, z, u, v, side, d = 5.5, detailed = !0) {
      if (Math.abs(u - x) > Math.abs(v - z) ? u < x : v < z) return row(u, v, x, z, side, d, detailed);
      let w = Math.hypot(u - x, v - z), a = Math.atan2(z - v, u - x), n = Math.max(1, Math.round(w / (detailed ? 10.6 : 15.1))), p = 0;
      for (let i = 0; i < n; i++) {
        let l = i === n - 1 ? w - p : (w - p) / (n - i) * (.86 + .28 * rand()), q = (p + l / 2) / w;
        let delta = side * (d / 2 + .32 * rand());
        bld(x + (u - x) * q - delta * Math.sin(a), z + (v - z) * q - delta * Math.cos(a), l - .08, d, 1 === side ? a : a + Math.PI, 2.83 + 1.01 * rand(), Math.floor(5 * rand()), detailed);
        p += l;
      }
    }
    for (const s of [ -1, 1 ]) {
      cross14 || solid(3.88 * s, 0, 4.21, 7.64);
      if (cross14) court(s, 4.2, 9.75, 5.9, 5.1, 3.5, s > 0 ? 1 : 4); else {
        court(s, 4.2, 10.75, 5.9, 5.1, 3.5, s > 0 ? 1 : 4);
        court(s, 10.75, 17.81, 4.03, 4.78, 3.02, 1 === s ? 4 : 1);
      }
      court(s, 31.3, 37, 4.14, 5.06, 3.33, 1 === s ? 2 : 1);
      cross14 || wall(4.28 * s, 10.59, 6.11 * s, 10.59, 2.73, "masonry");
    }
    row(3.2, 37.2, 2.1, 62.4, 1);
    wall(2.1, 62.4, 1.35, 74.1, 2.83, "ochre");
    cross14 || row(1.35, 74, 1.2, 97, 1);
    row(-5.2, 37, -6.44, 62, -1);
    row(-6.44, 62, -7.06, cross14 ? 74 : 78, -1, 6, !1);
    cross14 || row(-7.36, 84.34, -7.7, 104, -1, 6, !1);
    if (cross14) {
      row(5.34, -4.76, 5.18, -15.68, 1, 5);
      row(5.18, -15.68, 5.8, -31.3, 1);
      wall(5.84, -31.3, 5.99, -44.31, 2.35, "lime");
      row(5.98, -44.3, 5.97, -51, 1);
      wall(6.18, -3.85, 11.63, -4.66, 2.68, "masonry");
      row(11.63, -4.66, 32, -11.36, 1);
      wall(32, -11.36, 46.76, -12.13, 2.76, "masonry");
      row(24.18, -24.44, 42.65, -23.75, 1, 4.8, !1);
      row(12.18, 2.66, 23.05, -1.08, -1, 4.87);
      row(23.05, -1.08, 31.9, -4.86, -1, 4.96);
      row(-5.26, -4.55, -4.55, -27.6, -1, 5);
      row(-4.55, -27.6, -2.65, -51.2, -1);
      wall(-5.78, -3.88, -12.16, -4.69, 2.7, "ochre");
      row(-12.16, -4.69, -22.4, -9.57, 1, 5.1);
      row(-22.4, -9.57, -34.11, -15.43, 1, 5.16);
      row(-34.11, -15.43, -45.2, -20.91, 1, 5.21);
      row(-12.4, 2.83, -22.37, 1.37, -1, 4.35);
      row(-22.37, 1.37, -33.04, .32, -1, 5.02);
      row(-33.04, .32, -43.6, -.58, -1, 5.01);
    } else {
      wall(-6.66, -4.22, -6.66, -13.2, 3.14, "masonry");
      row(-6.71, -13.22, -43.6, -14.68, -1);
      row(-11.6, -20, -45.2, -21.07, 1);
      wall(-12, -19.98, -3.46, -19.7, 2.42, "ochre");
      row(-3.45, -19.88, -2.65, -51.2, -1);
      row(5.07, -12.11, 5.8, -31.3, 1);
      wall(5.83, -31.3, 5.99, -44.31, 2.35, "lime");
      row(5.98, -44.3, 5.97, -51, 1);
      row(6.3, -5.8, 31.98, -5.62, -1);
      row(11, -11.91, 33, -11.83, 1);
      wall(33, -11.83, 46.76, -12.13, 2.76, "masonry");
    }
    row(37.87, -5.75, 68.7, -6.39, -1);
    row(53.7, -12.43, 87, -13.15, 1);
    row(71.5, -6.4, 110, -7.02, -1, 6, !1);
    row(89, -13, 109, -13.3, 1, 6, !1);
    row(-9.2, -51.5, -32, -53.58, -1);
    row(-56, -55, -97, -57.72, -1, 6, !1);
    row(-9.11, -58.2, -32, -60.4, 1);
    row(-58, -61.86, -94, -64.12, 1, 5.9, !1);
    row(12, -51.1, 38, -51.07, -1);
    wall(38, -51.07, 47.58, -53.47, 2.88, "loess");
    row(11.24, -57.12, 38.44, -57.12, 1);
    wall(38.44, -57.12, 55.4, -61.18);
    row(55.4, -61.18, 95, -60.32, 1, 5.3, !1);
    row(53, -54.5, 96, -53.72, -1, 5.38, !1);
    row(-2.88, -57.55, -3.21, -104, -1, 5, !1);
    row(5.91, -57.12, 5.88, -104, 1, 5, !1);
    wall(32.07, -5.63, 32.45, 14.7, 2.35, "ochre");
    row(32.45, 14.68, 33.23, 55.8, -1, 5.4);
    row(38.52, 1.05, 38.95, 39.94, 1);
    wall(38.95, 40, 39.12, 56.67);
    row(47.83, -18.35, 47.23, -52.6, -1, 5);
    row(54.08, -18.78, 53, -48.6, 1);
    wall(-45.26, -.67, -45.94, 6.65, 2.15);
    row(-51.53, -1.24, -52.08, 6.8, -1, 5);
    wall(-52.21, 6.9, -45.8, 6.7, 2.52, "masonry");
    cross14 ? row(-25.9, 8.35, -44.81, 6.72, -1) : row(-11.4, 5, -44.81, 4.64, -1);
    row(-22.2, 35.7, -57, 33, -1, 5.9, !1);
    row(-13.8, 77.83, -61.4, 75.33, 1, 6, !1);
    row(-62, 75.4, -98, 75.4, 1, 6, !1);
    cross14 || row(-13.8, 83.9, -58, 81.09, -1, 6, !1);
    cross14 || row(-58, 81.09, -101, 81.1, -1, 6, !1);
    row(39.24, 56.64, 95, 58.2, 1, 6, !1);
    row(33, 62.11, 98, 64.94, -1, 6, !1);
    wall(33, 62.11, 9.3, 61.7, 2.57);
    row(21, -24, 19, -44, 1, 6, !1);
    row(-16, -43, -40, -44, -1, 5, !1);
    for (let [x, z, u, v] of [ [ cross14 ? 20.3 : 11, 13, 30, 13 ], [ 10, 39, 26, 39 ], [ -23, 57, -51, 56 ], [ -76, 35, -76, -7 ], [ 61, 16, 61, 40 ], [ 18, -77, 61, -79 ], [ -24, -77, -59, -80 ], [ -69, -37, -86, -38 ], [ 70, -28, 88, -28 ], [ 15, cross14 ? 75 : 84, 58, cross14 ? 77 : 86 ] ]) row(x, z, u, v, 1, 5.5, !1);
    seed = prev;
  }();
  !function() {
    !function() {
      let n = 913;
      const rnd = () => {
        n = Math.imul(n, 1664525) + 1013904223 >>> 0;
        return n / 4294967296;
      };
      const cn = document.createElement("canvas");
      cn.width = 256;
      cn.height = 512;
      const c = cn.getContext("2d");
      c.fillStyle = "#675341";
      c.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 1900; i++) {
        const x = 256 * rnd(), y = 600 * rnd() - 85, q = 9 + 119 * rnd(), t = 64 + Math.round(93 * rnd()), dir = 9 * rnd() - 4.5;
        c.strokeStyle = "rgba(" + t + "," + Math.round(.84 * t) + "," + Math.round(.69 * t) + "," + (.12 + .58 * rnd()) + ")";
        c.lineWidth = 2.54 * rnd() + .4;
        c.beginPath();
        c.moveTo(x, y);
        for (let j = 1; j <= 7; j++) c.lineTo(x + dir * j / 7 + 2.23 * rnd(), y + j * q / 7);
        c.stroke();
      }
      const bark = new T.CanvasTexture(cn);
      bark.colorSpace = T.SRGBColorSpace;
      bark.wrapS = bark.wrapT = T.RepeatWrapping;
      material.bark20 = new T.MeshStandardMaterial({
        map: bark,
        roughness: .97,
        bumpMap: bark,
        bumpScale: .016,
        color: 12429457
      });
      geo.bole20 = new T.CylinderGeometry(.322, .59, 1, 10, 8);
      geo.branch20 = new T.CylinderGeometry(.28, .553, 1, 6);
      const v = geo.bole20.attributes.position;
      for (let i = 0; i < v.count; i++) {
        const t = v.getY(i) + .5, scale = (1 + .37 * Math.max(0, 1 - 8 * t)) * (1 + .066 * Math.sin(5 * Math.atan2(v.getZ(i), v.getX(i)) + 2.4 * t));
        v.setX(i, v.getX(i) * scale + .081 * Math.sin(6.283 * t));
        v.setZ(i, v.getZ(i) * scale + .054 * Math.sin(9.425 * t));
      }
      geo.bole20.computeVertexNormals();
    }();
    let canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    let ctx = canvas.getContext("2d");
    for (let j = 0; j < 147; j++) {
      let a = rand() * Math.PI * 2, d = 57 * Math.sqrt(rand());
      ctx.beginPath();
      ctx.ellipse(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 2 + 2 * rand(), 4 + 5 * rand(), a + .53, 0, 2 * Math.PI);
      ctx.fillStyle = "hsl(" + (49 + 24 * rand()) + ",35%," + (29 + 31 * rand()) + "%)";
      ctx.fill();
    }
    const leafTx = cross14 ? foliageMap33() : new T.CanvasTexture(canvas);
    leafTx.colorSpace = T.SRGBColorSpace;
    cross14 && (material.pineNeedles33 = new T.MeshLambertMaterial({
      map: foliageMap33(!0),
      alphaTest: .29,
      side: T.DoubleSide
    }));
    geo.leaf = new T.PlaneGeometry(1, 1);
    material.leaves = new T.MeshLambertMaterial({
      map: leafTx,
      alphaTest: .277,
      side: T.DoubleSide
    });
    const grove = [ [ cross14 ? -21.6 : -13, 11, 8.7 ], [ 24, 26, 8 ], [ -31, 19, 8.1 ], [ -13, cross14 ? -15 : -9, 8.6 ], [ -25, cross14 ? -19 : -11, 7.7 ], [ -17, -33, 7.9 ], [ -75, -38, 9.2 ], [ 16, -26, 9.7 ], [ cross14 ? 26.2 : 30, -20, 7.6 ], [ 15, -40, 8.4 ], [ 30, -31, 10.4 ], [ 46, -76, 8 ], [ -19, -69, 9 ], [ -14, 50, 9.54 ], [ -22, 69, 9 ], [ 23, 49, 9 ], [ 46, 49, 10.9 ], [ 71, 23, 8 ], [ -58, -36, 9.8 ] ];
    for (let [x, z, h] of grove) {
      tree(x, z, h);
      trunk20(x, z, .416, .416);
    }
    for (let i = 0; i < 3250; i++) {
      let x = 110 * (rand() - .5), z = 123 * (rand() - .5);
      if (!(Math.abs(x) > 3.55 && Math.abs(x) < 19.91 && z > 17.58 && z < 31.67 || (Math.abs(x) < 2.8 || Math.abs(z - 8) < 2.6) && rand() > .23)) {
        dummy.position.set(x, .012, z);
        dummy.rotation.set(.29 * rand(), 6 * rand(), .066);
        submit("pebble", "step", .05 + .148 * rand(), .029 + .046 * rand(), .045 + .072 * rand(), .55 + .83 * rand());
      }
    }
  }();
  finish();
  if (cross14) buildNear23(); else {
    interiors23();
    homes();
    for (let s of [ -1, 1 ]) roof23(12.25 * s, 20.59, 4.738, 3.607, 3.23, 2.698, 14.73, 0, "residence");
    carpentry23(!0);
    wear23();
    finish();
  }
  !function() {
    let g = new T.PlaneGeometry(cross14 ? 1680 : 800, cross14 ? 2180 : 800, 1, 1);
    const v = g.attributes.uv;
    for (let i = 0; i < v.count; i++) v.setXY(i, v.getX(i) * (cross14 ? 300 : 143), v.getY(i) * (cross14 ? 390 : 143));
    tx.earthN.colorSpace = T.NoColorSpace;
    let path = new T.MeshStandardMaterial({
      color: 12363401,
      normalMap: tx.earthN,
      normalScale: new T.Vector2(.88, .88),
      map: tx.earth,
      roughness: .97
    });
    let ao;
    const localFootprints20 = solids.slice();
    updateGround20 = () => {
      const live = new Set(solids);
      ao = function(items20) {
        let a = document.createElement("canvas");
        a.width = a.height = 1536;
        let c = a.getContext("2d");
        c.fillStyle = "#fff";
        c.fillRect(0, 0, 1536, 1536);
        for (let [k, g] of [ [ 11, "#b9b9b9" ], [ 3, "#818181" ] ]) {
          c.shadowBlur = k;
          c.shadowColor = g;
          c.fillStyle = "#777";
          for (let [l, r, b, t] of items20) c.fillRect(768 + 8 * l, 768 + 8 * b, 8 * (r - l), 8 * (t - b));
        }
        c.shadowBlur = 0;
        let ao = new T.CanvasTexture(a);
        ao.flipY = !1;
        return ao;
      }(localFootprints20.filter(x => live.has(x)));
    };
    path.onBeforeCompile = function(p) {
      p.uniforms.ambientField = {
        value: ao
      };
      p.uniforms.baseLight23 = {
        value: tx.baseLight23
      };
      p.uniforms.routes24 = {
        value: tx.routes24
      };
      p.uniforms.field28 = {
        value: tx.field28
      };
      p.uniforms.grit23 = {
        value: tx.gravel23
      };
      p.uniforms.gritN23 = {
        value: tx.gravel23N
      };
      p.vertexShader = "varying vec3 loc;\n" + p.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nloc=(modelMatrix*vec4(transformed,1.)).xyz;");
      p.fragmentShader = "uniform sampler2D ambientField, grit23, gritN23, baseLight23, routes24, field28; varying vec3 loc;\n" + p.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>\n    vec2 pt=loc.xz;\n    float occ=max(smoothstep(87.,94.,max(abs(pt.x),abs(pt.y))),texture2D(ambientField,pt/192.+.5).r);\n    vec2 foot23=(pt-vec2(-21.,4.))/vec2(42.,32.);\n    float c23=smoothstep(0.,.033,min(min(foot23.x,1.-foot23.x),min(foot23.y,1.-foot23.y)));\n    float ao23=texture2D(baseLight23,foot23).r;\n    diffuseColor.rgb*=mix(occ*occ,min(.38+.62*occ,.078+.949*ao23),c23);\n    float axisX=pt.x;\n    float axisZ=pt.y-8.;\n    if(true){\n      axisX-=1.57*smoothstep(0.,40.,-pt.y)-2.84*smoothstep(12.,84.,pt.y);\n      float east=abs(pt.y+8.8+max(pt.x-35.,0.)*.018)+max(-pt.x,0.);\n      float west=abs(pt.y+16.1-.034*pt.x)+max(pt.x,0.)+max(-pt.x-48.,0.);\n      if(${cross14 ? "true" : "false"}){\n       east=abs(pt.y+min(8.8,max(0.,pt.x-7.)*.313)+clamp(pt.x-35.,0.,55.)*.02182)+max(0.,-pt.x);\n       west=abs(pt.y+min(15.58,max(0.,-pt.x-9.5)*.48)-1.58*smoothstep(45.,58.,-pt.x))+max(pt.x,0.);\n      }\n      float crossN=abs(pt.y+54.-min(pt.x,0.)*.072+4.*smoothstep(38.,55.,pt.x));\n      axisZ=min(crossN,min(east,west));\n      axisZ=min(axisZ,abs(pt.x-35.-.015*pt.y)+max(0.,-9.-pt.y)+max(0.,pt.y-59.));\n      axisZ=min(axisZ,abs(pt.x-50.-.019*pt.y)+max(0.,-54.-pt.y)+max(0.,pt.y+9.));\n      if(${cross14 ? "true" : "false"} && (pt.y< -70. || pt.y>74.)){\n       float drift16=(34.1600);\ndrift16+=(-9.4900)*clamp((pt.y-(-534.2900))/(48.4000),0.,1.);\ndrift16+=(-6.6400)*clamp((pt.y-(-485.8900))/(35.1200),0.,1.);\ndrift16+=(-1.9000)*clamp((pt.y-(-450.7700))/(45.5500),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(-405.2200))/(37.9600),0.,1.);\ndrift16+=(-1.8900)*clamp((pt.y-(-367.2600))/(70.2200),0.,1.);\ndrift16+=(-0.4800)*clamp((pt.y-(-297.0400))/(9.0200),0.,1.);\ndrift16+=(-3.3200)*clamp((pt.y-(-288.0200))/(52.6700),0.,1.);\ndrift16+=(-2.8500)*clamp((pt.y-(-235.3500))/(51.2400),0.,1.);\ndrift16+=(-1.8900)*clamp((pt.y-(-184.1100))/(29.4200),0.,1.);\ndrift16+=(-1.9000)*clamp((pt.y-(-154.6900))/(23.7300),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(-130.9600))/(41.7500),0.,1.);\ndrift16+=(0.0000)*clamp((pt.y-(-89.2100))/(35.1200),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(-54.0900))/(37.9600),0.,1.);\ndrift16+=(0.0000)*clamp((pt.y-(-16.1300))/(7.5900),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(-8.5400))/(8.5400),0.,1.);\ndrift16+=(-1.9000)*clamp((pt.y-(0.0000))/(52.2000),0.,1.);\ndrift16+=(-1.9000)*clamp((pt.y-(52.2000))/(29.4100),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(81.6100))/(8.5500),0.,1.);\ndrift16+=(-3.7900)*clamp((pt.y-(90.1600))/(80.6600),0.,1.);\ndrift16+=(-3.8000)*clamp((pt.y-(170.8200))/(53.1400),0.,1.);\naxisX=pt.x-drift16;\naxisZ=100.;\n{float u=(pt.x-(24.6700))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(-485.8900)-u*(-0.0800))+max(-u,0.));}\n{float u=(pt.x-(24.6700))*(1.0000);axisZ=min(axisZ,abs(pt.y-(-485.8900)-u*(0.0860))+max(-u,0.));}\n{float u=(pt.x-(18.0300))*(1.0000);axisZ=min(axisZ,abs(pt.y-(-452.6700)-u*(0.0610))+max(-u,0.));}\n{float u=(pt.x-(15.5600))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(-382.4500)-u*(-0.0520))+max(-u,0.));}\n{float u=(pt.x-(13.2900))*(1.0000);axisZ=min(axisZ,abs(pt.y-(-297.0400)-u*(0.0370))+max(-u,0.));}\n{float u=(pt.x-(12.8100))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(-288.0200)-u*(-0.0470))+max(-u,0.));}\n{float u=(pt.x-(9.4900))*(1.0000);axisZ=min(axisZ,abs(pt.y-(-235.3500)-u*(0.0680))+max(-u,0.));}\n{float u=(pt.x-(6.6400))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(-184.1100)-u*(-0.0370))+max(-u,0.));}\naxisZ=min(axisZ,abs(pt.y+132.)+max(pt.x+198.,0.));\n{float u=(pt.x-(-8.5400))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(170.8200)-u*(-0.0680))+max(-u,0.));}\n{float u=(pt.x-(-8.5400))*(1.0000);axisZ=min(axisZ,abs(pt.y-(170.8200)-u*(0.0570))+max(-u,0.));}\n      }\n    }\n    if(${cross14 ? "true" : "false"}){\n       axisZ=min(axisZ,abs(pt.x+198.)+max(max(-pt.y-132.,pt.y+14.),0.));\n       axisZ=min(axisZ,abs(pt.x+288.)+max(-14.-pt.y,0.));\n       axisZ=min(axisZ,abs(pt.y-130.)+max(max(-pt.x-92.,pt.x+8.),0.));\n    }\n    if(pt.x< -58.&&pt.x> -288.)axisZ=min(axisZ,abs(pt.y+14.));\n    if(pt.x>90.&&pt.x<378.)axisZ=min(axisZ,abs(pt.y+10.));\n    // Compact loess in the centre, coarse material near doorways. No modern pavement.\n    vec2 rockUV23=mat2(.79,.61,-.61,.79)*pt*.674;\n    float coarse=texture2D(map,pt*vec2(.571,.148)).r;\n    float low=texture2D(map,pt*vec2(.09,.075)).r;\n    float pebble23=texture2D(grit23,rockUV23*.38).r;\n    float drift23=clamp((pebble23-.38)*.235+(coarse-.41)*.174,-.094,.094);\n    vec2 gridPt24=(pt+vec2(512.,704.))/1024.;\n    vec3 row24=texture2D(routes24,gridPt24).rgb;\n    float rd24=row24.g*(255./48.);\n    float worn=row24.b;\n    float deltaX=row24.r*(255./49.)+.083*sin(pt.x*.573+pt.y*.265)+.071*sin(pt.y*.971-pt.x*.39)+drift23;\n    float center=1.-smoothstep(rd24-.725,rd24+.41,deltaX+.33*(coarse-.4));\n    float offroad=1.-smoothstep(rd24-.079,rd24+1.09,deltaX+pebble23*.513);\n    float road=center*worn;\n    float track=abs(deltaX-.806);\n    float cut=1.-smoothstep(.017,.134+.173*coarse,track);\n    float groove=1.-smoothstep(.014,.079+.016*low,track);\n    float water=(1.-smoothstep(.215,.54,coarse*.51+low*.49))*road*.42;\n    float lip=smoothstep(.073,.122,track)*(1.-smoothstep(.151,.239,track))*road;\n    float blend=texture2D(map,pt*.57).r;\n    float grime=texture2D(map,pt*.088).r;\n    float edge23=clamp(.068+.36*(1.-center)+.62*(pebble23-.28)+.32*(low-.41),.032,.724);\n    vec3 chips23=texture2D(grit23,rockUV23).rgb;\n    diffuseColor.rgb*=mix(vec3(1.),.29+chips23*1.772,edge23);\n    float trackWear=mix(.65,1.32,clamp(.095+coarse*.649+low*.682,0.,1.));\n    float path24=road*(.196+blend*.126+lip*.124-(.192*cut+.146*groove)*trackWear-.089*water);\n    float clay24=(.801+.09*offroad+.262*(grime-.311)+path24);\n    diffuseColor.rgb*=clay24*mix(vec3(.978,.979,.935),vec3(1.07,1.008,.939),center);\n    diffuseColor.rgb*=1.-.141*(1.-smoothstep(.04,.313,abs(rd24-deltaX)))*worn;\n    vec3 sites28=texture2D(field28,gridPt24+vec2(grime-.4,low-.4)*.0018).rgb;\n    float land28=(1.-center)*smoothstep(.0,.49,sites28.r)*(.45+.65*grime+.15*low);\n    diffuseColor.rgb*=mix(vec3(1.),vec3(.689,.932,.49),clamp(land28*(.44+sites28.r*.54),0.,.90));\n    diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.54,.333),sites28.b*(.86+low*.28));\n    diffuseColor.rgb*=mix(vec3(1.),vec3(1.32,1.129,.813),sites28.g);\n    float margin18=max(max(pt.y-230.,-688.-pt.y),abs(pt.x)-375.-(pt.y-230.)*.051618);\n    float X22=pt.x,Y22=pt.y;\n    float n22=-648.-15.*clamp((X22+334.)/329.,0.,1.)-25.*smoothstep(-8.,12.,X22);\n    float e22=355.+20.*smoothstep(-335.,-309.,Y22)-19.*smoothstep(-212.,-186.,Y22);\n    float w22=-359.-16.*clamp((Y22+610.)/455.,0.,1.);\n    margin18=max(max(Y22-230.,n22-Y22),max(X22-e22,w22-X22));\n    margin18=max(margin18,max((-38.*(X22+334.)-25.*(Y22+648.))/45.49,(-24.*(X22+375.)+25.*(Y22-206.))/34.66));\n    if(pt.y>40.&&pt.x>166.)margin18=length(pt-vec2(166.,40.))-190.;\n    if(margin18>15.){\n       vec2 strip=pt+vec2(.045*pt.y,-.073*pt.x);\n       vec2 band=strip/vec2(13.6,38.);\n       vec2 edge=min(fract(band),1.-fract(band))*vec2(13.6,38.);\n       float crop=fract(sin(dot(floor(band),vec2(14.2,87.17)))*779.23);\n       vec3 farmland=mix(vec3(.52,.86,.39),vec3(1.04,.93,.61),crop);\n       float lane18=min(edge.x,edge.y);\n       float line18=smoothstep(.3,.68,lane18)*smoothstep(15.,19.,margin18);\n       float s18=.88+.11*sin(strip.x*14.)+.12*coarse;\n       diffuseColor.rgb*=mix(vec3(1.),farmland*s18,line18);\n    }\n    float occlusion=clamp(1.0-max(abs(pt.x)-1.2,abs(pt.y)-2.5)*.42,0.,1.);\n    diffuseColor.rgb*=1.-occlusion*.51;\n    diffuseColor.rgb*=.72+.28*smoothstep(0.,1.25,abs(abs(pt.x)-4.33)+step(0.,-pt.y)*.42);\n    `);
    };
    let oldCompile = path.onBeforeCompile;
    path.onBeforeCompile = shader => {
      oldCompile(shader);
      shader.fragmentShader = shader.fragmentShader.replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n    roughnessFactor=mix(.97,.54,clamp(water*(cut+.31),0.,1.));").replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n    vec2 gravelNormal23=texture2D(gritN23,rockUV23).rg*2.-1.;\n    float grade=clamp((abs(deltaX)-.805)*12.,-1.,1.)*(1.-smoothstep(.041,.219,track));\n    float dud=0.25/1024.;\n    vec2 normals24=vec2(texture2D(routes24,gridPt24+vec2(dud,0.)).r-texture2D(routes24,gridPt24-vec2(dud,0.)).r,texture2D(routes24,gridPt24+vec2(0.,dud)).r-texture2D(routes24,gridPt24-vec2(0.,dud)).r);\n    normal=normalize(normal+mat3(viewMatrix)*vec3(-normals24.x*grade*2.7*road+gravelNormal23.x*edge23*.741,0.,-normals24.y*grade*2.7*road-gravelNormal23.y*edge23*.741));\n    ");
    };
    poplar35.shade(path, T);
    let o = new T.Mesh(g, path);
    o.rotation.x = -Math.PI / 2;
    o.receiveShadow = !0;
    wscene.add(o);
    for (let m = 0; m < 3; m++) {
      let arr = [];
      for (let i = 0; i <= 300; i++) {
        let a = i * Math.PI / 150, r = (cross14 ? 259 : 169) + 23 * m, H = 12 + 9 * m + (7 + 5 * m) * Math.cos(3 * a + .54 * m) + 4 * Math.sin(11 * a + .95 * m) + 2.8 * rand();
        arr.push(Math.sin(a) * r, -2, Math.cos(a) * r, Math.sin(a) * r, H, Math.cos(a) * r);
      }
      let g = new T.BufferGeometry, idx = [];
      for (let j = 0; j < 600; j += 2) idx.push(j, j + 1, j + 2, j + 2, j + 1, j + 3);
      g.setAttribute("position", new T.Float32BufferAttribute(arr, 3));
      g.setIndex(idx);
      const rim = new T.Mesh(g, new T.MeshBasicMaterial({
        color: [ 10982777, 8945262, 7565416 ][m],
        side: T.DoubleSide
      }));
      cross14 && (rim.userData.back16 = !0);
      wscene.add(rim);
    }
    wscene.fog = new T.FogExp2(15785926, .00685);
    const dome = new T.Mesh(new T.SphereGeometry(406, 48, 32), new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: !1,
      uniforms: {
        sunSky: {
          value: new T.Vector3
        },
        sunLine: {
          value: new T.Vector3
        },
        mist: {
          value: tx.mist
        },
        dir: {
          value: sun.position.clone().normalize()
        }
      },
      vertexShader: "varying vec3 p;varying vec2 q; void main(){p=position;q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec3 p;varying vec2 q; uniform sampler2D mist;uniform vec3 dir; uniform vec3 sunSky; uniform vec3 sunLine;\n void main(){\n vec3 v=normalize(p);float h=max(0.,v.y);\n vec3 col=mix(sunLine,sunSky,min(1.,1.29*pow(h,.56)));\n float c=texture2D(mist,vec2(q.x,q.y*2.3)).r;\n col=mix(col,vec3(1.,.948,.836),.56*c*smoothstep(.01,.18,h));\n float s=max(dot(v,dir),0.);\n col+=vec3(1.,.69,.32)*(pow(s,11.)*.28+pow(s,310.)*.8+pow(s,5000.)*2.);\n gl_FragColor=vec4(col,1.);\n #include <colorspace_fragment>\n }"
    }));
    cross14 && (dome.userData.back16 = !0);
    dome.renderOrder = -1;
    wscene.add(dome);
  }();
  finish();
  if (cross14) {
    !function() {
      const saved = seed;
      seed = 421463;
      const yOf = (arm, d) => arm[1] + arm[3] * d;
      function terrace(x, z, u, v, side, detail, wall = !1) {
        let a = Math.atan2(z - v, u - x), L = Math.hypot(x - u, z - v), c = Math.cos(a), s = Math.sin(a);
        const n = wall ? 1 : Math.max(1, Math.round(L / (detail ? 11.7 : 15.1)));
        let l = L / n;
        for (let i = 0; i < n; i++) {
          let d = 4.24 + 1.27 * rand(), f = side * (d / 2 + .34 * rand());
          let X = x + (i + .5) * l * c, Z = z - (i + .5) * l * s;
          if (!lot22(X, Z, Math.abs(c) * l + 3, Math.abs(s) * l + 3)) if (!wall && l > 5.3 && (detail || rand() < .67)) bld(X - s * f, Z - c * f, l - .04, d, side > 0 ? a : a + Math.PI, 2.85 + 1.07 * rand(), Math.floor(5 * rand()), detail || rand() < .27); else {
            if (Math.abs(X - 13.7367) < .02 && Math.abs(Z + 447.8843) < .02 || newRoad24(X, Z, Math.abs(c) * l + .63, Math.abs(s) * l + .63)) {
              rand();
              rand();
              for (let j = 0; j < l / .192; j++) rand();
              continue;
            }
            const H = 2.5 + .74 * rand();
            panelBox(rand() < .5 ? "masonry" : "loess", X, H / 2, Z, l + .04, H, .471, a, 4.27);
            panelBox("old", X, .316, Z, l + .061, .642, .502, a, 3.524);
            for (let [h, m, w, t] of [ [ -.097, "stone", .561, .097 ], [ .047, "head", .63, .21 ], [ .183, "slate", .73, .073 ] ]) cube(m, X, H + h, Z, l + .113, t, w, a);
            for (let j = 0; j < l / .192; j++) {
              const dist = .192 * j - l / 2;
              cube("head", X + dist * c, H + .252, Z - dist * s, .135, .105, .75, a, 0, .76 + .34 * rand());
            }
            oriented14.push([ X, Z, c, s, l / 2 + .23, .47 ]);
          }
        }
      }
      for (let sign of [ -1, 1 ]) {
        const strips = arms16.filter(a => a[1] < 0 && a[2] === sign).sort((a, b) => a[1] - b[1]);
        for (let [a, b] of [ [ -540, -103.6 ], [ 73.89, 128 ] ]) {
          let last = a;
          for (const r of [ ...strips.filter(k => k[1] > a && k[1] < b), [ 0, b + 3, sign, 0, 3 ] ]) {
            let end = r[1] - r[4] + 5 * r[3];
            if (end - last > 1) {
              let num = Math.max(1, Math.round((end - last) / 13.25));
              let X = mainX16(last) + sign * (4.41 + .42 * rand()), z = last;
              for (let i = 0; i < num; i++) {
                let y = last + (end - last) * (i + 1) / num;
                let U = mainX16(y) + sign * (4.41 + .46 * rand());
                const close = Math.abs(y + 291) < 43 || Math.abs(y + 486) < 20 || Math.abs(y - 86) < 26;
                sign > 0 && z < -491 && y > -535 || terrace(X, z, U, y, sign, close || i % 2 == 0, i % 4 == 2);
                if (i % 3 == 0 && !(sign > 0 && z < -490 && y > -539)) {
                  let tx = .5 * (X + U) + 8.23 * sign, tz = .5 * (z + y);
                  tree(tx, tz, 7.46 + 3 * rand());
                  trunk20(tx, tz, .43, .43);
                }
                for (let t = 0; t < Math.floor((y - z) / .8); t++) {
                  const v = .8 * (t + .5);
                  cube("step", mainX16(z + v) + 3.83 * sign, .048, z + v, .967, .113, .789, 0, 0, .77 + .26 * rand());
                  t % 3 == 1 && bead("stone", mainX16(z + v) + 3.13 * sign, .013, z + v, .096, .052, .139);
                }
                X = U;
                z = y;
              }
            }
            last = r[1] + r[4] + 5 * r[3];
          }
        }
      }
      for (let r of arms16) {
        if (r[1] > 0) continue;
        const portal = gates18.find(g => Number.isInteger(g.r) && arms16[g.r] === r);
        let [x, z, s, slope, half] = r;
        const fine = Math.abs(z + 292) < 11 || Math.abs(z - 86) < 12 || Math.abs(z + 486) < 9;
        const limit = fine ? 69 : 44;
        for (let j of [ -1, 1 ]) for (let k = 0; k < (portal ? 20 : fine ? 3 : 2); k++) {
          let q = 9.52 + 19.86 * k, end = q + 19.89;
          portal && (end = Math.min(end, Math.abs(portal.x - x) - 13.2));
          if (z > 70 && s > 0 && (q > 112 && q < 143 || q > 325)) continue;
          if (arms16[1] === r && -1 === j && k < 2) continue;
          if (end - q < 3.09) break;
          let X = x + s * q, U = x + s * end, Z = yOf(r, q) + j * half, V = yOf(r, end) + j * half;
          s < 0 ? terrace(U, V, X, Z, -j, fine && 0 === k, 1 === k && j === s) : terrace(X, Z, U, V, -j, fine && 0 === k, 1 === k && j === s);
        }
        const mid = yOf(r, limit + 1);
        portal || bld(x + s * (limit + 3.6), mid, 15.4, 4.85, -s * Math.PI / 2, 3.63, 2, !1);
        if (fine) for (let j of [ -1, 1 ]) {
          if (r === arms16[1] && j < 0) continue;
          let X = x + 14.6 * s, Z = yOf(r, 14.6) + j * (half + 6.86);
          tree(X, Z, 8.3 + 2.2 * rand());
          trunk20(X, Z, .41, .41);
        }
      }
      for (let [x, z, s, a, h] of arms16.filter(r => Math.abs(r[1] + 292) < 14)) {
        const bright = z < 0 && s > 0;
        let X = x + 5.4 * s, Z = z + (bright ? -1 : 1) * (h + 1.29) + 5.4 * a;
        const w = bright ? 1.39 : 1.04;
        panelBox("step", X, .281, Z, w, .58, 1.25, 0, 1.75);
        for (let j = 0; j < 5; j++) cube(j % 2 ? "stone" : "old", X, .645 + .22 * j, Z, w - .147, .212, 1.11);
        cube("stone", X, 1.69, Z, w + .067, .146, 1.39);
        cube("head", X, 1.822, Z, w + .132, .126, 1.475);
        solid(X, Z, w, 1.32);
      }
      seed = saved;
    }();
    finish();
    {
      const wallStart36 = G.children.length;
      earth18();
      material.wall36Face = material.loess18;
      material.wall36Tower = material.loess;
      finish();
      outer36Scene.finishWall(wallStart36);
    }
    !function() {
      const pi = Math.PI;
      for (const [id, X, Z, a, r, R] of [ [ "zhang", 70, -481.99162, pi / 2 - Math.atan(.086), 1.536, 2.776 ], [ "jia", -288, 116, 0, 1.642, 2.882 ], [ "stone", 180, -10, pi / 2, 1.81, 0 ] ]) {
        const c = Math.cos(a), s = Math.sin(a), stone = "stone" === id, split = "zhang" === id;
        const P = (u, y, v = 0) => [ X + u * c + v * s, y, Z + v * c - u * s ];
        const box = (m, u, y, v, w, h, d, t = 1) => cube(m, ...P(u, y, v), w, h, d, a, 0, t);
        const slab = (m, u, y, v, w, h, d, t = 1) => panelBox(m, ...P(u, y, v), w, h, d, a, 1.67, t);
        const rod = (m, p, q, w, b = !0, t = 1) => beam(m, P(...p), P(...q), w, b, t);
        const col = stone ? "stone" : split ? "lac" : "beam", dark = stone ? "head" : "beam", wood = stone ? "step" : "pine", trim = stone ? "stone" : "bar";
        const base = stone ? 3.22 : split ? 3.92 : 3.64, head = base + (stone ? .941 : 1.163);
        for (const sign of [ -1, 1 ]) for (const d of stone ? [ r ] : [ r, R ]) {
          const u = sign * d, outer = d !== r, q = outer ? .813 : 1, h = outer && split ? 3.327 : head;
          const [px, _, pz] = P(u, 0);
          oriented14.push([ px, pz, c, s, .297 * q + .146, .61 * q + .145 ]);
          for (const [m, y, w, b, l] of [ [ "step", .094, .59, .195, 1.14 ], [ "head", .229, .536, .095, .992 ], [ "stone", .49, .47, .443, .613 ], [ "step", .709, .512, .094, .601 ], [ "stone", .8, .458, .101, .48 ] ]) slab(m, u, y * q, 0, w * q, b * q, l * q);
          stone ? slab("stone", u, (h + .8) / 2, 0, .315, h - .741, .335, 1.041) : rod(col, [ u, .788 * q ], [ u, h + .103 ], .271 * q, !1, .973);
          for (const v of [ -1, 1 ]) {
            rod("step", [ u, .261 * q, .489 * v * q ], [ u, 1.114 * q, .121 * q * v ], .175 * q);
            rod("stone", [ u, .304 * q, .495 * v * q ], [ u, .661 * q, .413 * q * v ], .171 * q);
            bead("step", ...P(u, .624 * q, .391 * q * v), .239 * q, .221 * q, .232 * q);
            box("step", u, .459 * q, .303 * v * q, .331 * q, .331 * q, .041 * q);
          }
          for (const dy of [ .871, 1.003 ]) {
            box(dark, u, dy * q, 0, .314 * q, .063 * q, .322 * q);
            box(trim, u, (dy + .039) * q, 0, .303 * q, .015 * q, .307 * q);
          }
          for (const y of [ h - .098, h - .384, h - .976 ]) {
            box(wood, u, y, 0, .362 * q, .097, .367 * q);
            box(trim, u, y - .063, 0, .355 * q, .029, .346 * q);
          }
          if (outer && split) continue;
          const y = base - .043;
          rod(wood, [ u, y - .636 ], [ u - sign * (outer ? .424 : .627), y ], stone ? .156 : .113);
          for (let i = 0; i < 3; i++) box(wood, u - sign * (.171 + .081 * i), y - .127 - .114 * i, 0, (.642 - .176 * i) * (outer ? .8 : 1), .132, .17);
        }
        function lintel(u, b, y, top, side = !1) {
          const h = top - y, m = (top + y) / 2;
          for (const [dy, ht, dp, mat] of [ [ 0, .192, .257, col ], [ .127, .067, .268, trim ], [ h - .118, .124, .248, wood ], [ h, .143, .348, dark ] ]) box(mat, u, y + dy, 0, b + .155, ht, dp);
          box(wood, u, m - .012, 0, b - .16, h - .183, .143, .887);
          const w = side ? .628 * b : .557 * b;
          for (const f of [ -1, 1 ]) {
            box(dark, u, m, .099 * f, w + .09, .61 * h, .117);
            box(trim, u, m, .165 * f, w + .018, .51 * h, .036, .96);
            box(stone ? "stone" : "dark", u, m, .189 * f, w - .052, .44 * h, .042, stone ? .952 : 1);
            if (!side) for (const k of [ -1, 1 ]) {
              const x = u + k * (w / 2 + .221);
              for (let n = 0; n < 2; n++) {
                const d = .147 - .067 * n;
                for (const j of [ -1, 1 ]) for (const l of [ -1, 1 ]) rod(n ? wood : trim, [ x + j * d, m, .124 * f ], [ x, m + l * d * 1.408, .124 * f ], .033);
              }
              box(dark, u + k * (b / 2 - .17), m, .101 * f, .061, .827 * h, .085);
              for (let j = 0; j < 3; j++) bead(trim, ...P(u + k * (b / 2 - .169), m + .164 * (j - 1), .156 * f), .043);
            }
          }
        }
        lintel(0, 2 * r, base, head);
        if (!stone) for (let f of [ -1, 1 ]) lintel(f * (R + r) / 2, R - r, split ? 2.715 : base, split ? 3.327 : head, !0);
        function cap(x, w, y, q) {
          const count = Math.max(2, Math.round((w - .29) / .726));
          for (let i = 0; i <= count; i++) {
            const t = x + (i / count - .5) * (w - .428 * q);
            for (let k = 0; k < 3; k++) {
              const h = y + q * (.133 * k + .102);
              box(dark, t, h, 0, q * (.123 + .059 * k), .117 * q, q * (.345 + .209 * k));
              box(wood, t, h + .061 * q, 0, q * (.403 + .067 * k), .062 * q, q * (.203 + .277 * k));
              for (const s of [ -1, 1 ]) box(trim, t, h + .026 * q, s * q * (.174 + .098 * k), .132 * q, .057 * q, .043 * q);
            }
          }
          box(dark, x, y + .431 * q, 0, w - .284 * q, .118 * q, .836 * q);
          box(wood, x, y + .524 * q, 0, w - .34 * q, .105 * q, .789 * q);
          const span = .91 * q, half = .5 * w, top = y + .636 * q, plates = [], soffit = [];
          const n = Math.ceil(w / .151), step = 1 / n;
          for (const f of [ -1, 1 ]) {
            const D = (u, t, k = 0) => P(x + u * (half - .289 * q * t), top + q * (.571 * (.253 * t + .747 * t * t) + .177 * u ** 6 * (1 - t) ** 2) + k, span * f * (1 - t));
            for (let i = 0; i < n; i++) {
              const u = 2 * i * step - 1, v = u + 2 * step;
              for (let j = 0; j < 5; j++) {
                const t = j / 5, T = (j + 1) / 5;
                const surface = [ D(u, t), D(v, t), D(v, T), D(u, T) ], bottom = [ D(v, t, -.103 * q), D(u, t, -.103 * q), D(u, T, -.103 * q), D(v, T, -.103 * q) ];
                plates.push(f < 0 ? surface.reverse() : surface);
                soffit.push(f < 0 ? bottom.reverse() : bottom);
                if (0 === i) for (const sign of [ -1, 1 ]) {
                  let strip = [ D(sign, t), D(sign, t, -.103 * q), D(sign, T, -.103 * q), D(sign, T) ];
                  soffit.push(sign * f > 0 ? strip : strip.reverse());
                  const e0 = t, e1 = T;
                  let end = (u, topFace) => P(x + sign * (half - .384 * q), topFace ? top + q * (.571 * (.253 * u + .747 * u * u) + .177 * Math.pow((half - .384 * q) / (half - .289 * q * u), 6) * (1 - u) ** 2 - .087) : y + .542 * q, span * f * (1 - u));
                  if (j >= 2) {
                    let cheek = [ end(e0, !0), end(e0, !1), end(e1, !1), end(e1, !0) ];
                    soffit.push(sign * f > 0 ? cheek : cheek.reverse());
                    beam(wood, end(e0, !0), end(e1, !0), .086 * q);
                  }
                }
                beam("head", D(u, t, .009), D(u, T, .009), .083 * q, !1, .86 + .149 * Math.cos(3 * i));
                if (0 === i) for (let sign of [ -1, 1 ]) beam("head", D(sign, t, .055), D(sign, T, .055), .139 * q);
              }
              bead("head", ...D(u, 0), .101 * q, .115 * q, .102 * q);
              for (const [m, e] of [ [ dark, -.131 ], [ wood, -.072 ] ]) beam(m, D(u, 0, e * q), D(v, 0, e * q), .072 * q, !0);
              i % 2 == 0 && beam(wood, D(u, 0, -.147 * q), D(u, .627, -.12 * q), .091 * q, !0);
            }
            const tip = top + .651 * q;
            rod("head", [ x + f * (half - .481 * q), tip, 0 ], [ x + f * (half - .21 * q), tip + .157 * q, 0 ], .114 * q, !1);
            bead("slate", ...P(x + f * (half - .218 * q), tip + .192 * q, 0), .13 * q, .19 * q, .131 * q);
          }
          for (let j = 0; j <= count; j++) {
            let t = x + (j / count - .5) * (w - .782 * q);
            box(wood, t, y + .832 * q, 0, .109 * q, .599 * q, .125 * q);
            for (let sign of [ -1, 1 ]) rod(dark, [ t, y + .564 * q, .314 * q * sign ], [ t, y + .974 * q, .105 * q * sign ], .091 * q);
          }
          box(dark, x, y + 1.057 * q, 0, w - .641 * q, .108 * q, .196 * q);
          box(wood, x, y + .793 * q, 0, w - .776 * q, .505 * q, .099 * q);
          triangles("slate", plates, 1.118);
          triangles(dark, soffit, 1.173);
          box("head", x, top + .621 * q, 0, w - .555 * q, .136 * q, .187 * q);
          box("slate", x, top + .714 * q, 0, w - .608 * q, .074 * q, .129 * q);
        }
        cap(0, stone ? 2 * r + .64 : split ? 4.083 : 6.136, head, stone ? .761 : 1);
        if (split) for (const f of [ -1, 1 ]) cap(f * (r + R) / 2, 1.722, 3.327, .694);
      }
    }();
    !function() {
      const save = seed;
      seed = 120196;
      const pi = Math.PI;
      for (const [X, Z, W, L, temple] of [ [ 307, -18, 32, 96, !1 ], [ -71, -29, 72, 90, !0 ] ]) {
        const line = temple ? [ 0, 25, 49 ] : [ 0, 28, 50 ];
        const P = (x, y, t) => [ X + x, y, Z - t ], sign = [ -1, 1 ];
        const B = (m, x, y, t, w, h, d, a = 0, q = 1) => cube(m, ...P(x, y, t), w, h, d, a, 0, q);
        const S = (m, x, y, t, w, h, d, k = 3.6, q = 1) => panelBox(m, ...P(x, y, t), w, h, d, 0, k, q);
        const lock = (x, t, w, d) => solid(X + x, Z - t, w, d);
        const rod = (m, p, q, d, sq = !0) => beam(m, P(...p), P(...q), d, sq);
        const wall = temple ? "ochre" : "masonry", wood = temple ? "lac" : "beam";
        function edge(x, t, w, d) {
          S(wall, x, 1.326, t, w, 2.652, d);
          S("old", x, .291, t, w + .037, .582, d + .037);
          for (const [m, h, l] of [ [ "stone", 2.644, .076 ], [ "head", 2.772, .207 ], [ "slate", 2.902, .088 ] ]) B(m, x, h, t, w + .26, l, d + .26);
          lock(x, t, w, d);
        }
        function post19(x, t, h, r = .249) {
          rod(wood, [ x, .085, t ], [ x, h, t ], r, !1);
          place23("padstone24", "carved23", ...P(x, 0, t), 0, 3.35 * r, 1.139, 3.35 * r, .952);
          B("bar", x, h - .225, t, 1.387 * r, .082, 1.387 * r);
          lock(x, t, 1.24 * r, 1.24 * r);
        }
        function roof(x, t, w, d, y, h, angle = 0, fine = !0) {
          const A = Math.cos(angle), D = Math.sin(angle);
          const pt = (u, v, s) => P(x + A * u + D * s, v, t + D * u - A * s);
          const n = Math.ceil(w / (fine ? .212 : .635)), r = w / 2 - .203 * d;
          const tiles = [], under = [];
          for (const f of sign) {
            const M = (u, v, k = 0) => pt(u * (w / 2 - v * (w / 2 - r)), y + h * (.42 * v + .58 * v * v) + .361 * Math.pow(u, 6) * (1 - v) ** 2 + k, f * d / 2 * (1 - v));
            for (let j = 0; j < n; j++) {
              const u = 2 * j / n - 1, v = 2 * (j + 1) / n - 1;
              for (let k = 0; k < 4; k++) {
                const l = k / 4, e = l + .25;
                tiles.push([ M(u, l), M(v, l), M(v, e), M(u, e) ]);
                under.push([ M(v, l, -.178), M(u, l, -.178), M(u, e, -.178), M(v, e, -.178) ]);
                fine && beam("head", M(u, l, .019), M(u, e, .019), .105, !1, .86 + .145 * Math.cos(4 * j));
                if (!j) for (const b of sign) beam("head", M(b, l, .067), M(b, e, .067), .206);
              }
              beam("beam", M(u, 0, -.137), M(v, 0, -.137), .182, !0);
              if (fine) {
                bead("head", ...M(u, 0), .146, .138, .145);
                j % 2 || beam("pine", M(u, 0, -.224), M(u, .45, -.226), .105, !0);
              }
            }
            for (const b of sign) {
              const e = pt(b * w / 2, y + .222, 0);
              under.push([ M(b, 0, -.123), M(b, 1, -.143), e, pt(w * b / 2, y + .222, f * d * .5) ]);
              tiles.push([ M(b, 0), M(b, 1), pt(b * w / 2, y + .366, 0), pt(b * w / 2, y + .368, f * d * .5) ]);
            }
            beam("head", pt(f * (r - .44), y + h + .115, 0), pt(f * (r + .208), y + h + .638, 0), .223);
            bead("slate", ...pt(f * (r + .145), y + h + .511, 0), .32, .462, .33);
          }
          beam("head", pt(-r, y + h + .077, 0), pt(r, y + h + .077, 0), .29);
          beam("slate", pt(-r, y + h + .225, 0), pt(r, y + h + .225, 0), .137);
          cube("dark", ...pt(0, y + .136, 0), w - 1.34, .261, d - 1.41, angle);
          triangles("slate", tiles, 2.23);
          triangles("beam", under, 2.7);
        }
        function span(t, w, y, n, back = !1) {
          B(wood, 0, y - .358, t, w + .39, .381, .32);
          for (const j of [ -1, 1 ]) B("bar", 0, y - .359 + .119 * j, t, w + .448, .039, .354);
          for (let i = 0; i <= n; i++) {
            const x = w * (i / n - .5);
            post19(x, t, y - .417, .316);
            bracket(...P(x, y - .417, t), back ? pi : 0, .929);
            for (const f of sign) rod("pine", [ x, y - 1.057, t ], [ x + .721 * f, y - .475, t ], .129);
          }
        }
        temple && zen25({
          X: X,
          Z: Z,
          B: B,
          S: S,
          edge: edge,
          lock: lock,
          sign: sign,
          roof: roof
        });
        temple ? edge(0, L - .211, W, .422) : garden25({
          P: P,
          B: B,
          S: S,
          rod: rod,
          edge: edge,
          lock: lock,
          sign: sign,
          L: L,
          X: X,
          Z: Z,
          roof: roof
        });
        for (const f of sign) edge(f * (W / 2 - .211), L / 2, .422, L);
        for (let i = 0; i < (temple ? L - 5 : 64); i++) for (let k = -1; k <= 1; k++) S("step", 1.1 * k, .001, i + .45, 1.089, .078, .989, 1.4, .78 + .184 * rand());
        for (const [j, t] of line.entries()) {
          const front = 0 === j, stage = front && !temple, w = front ? 11.7 : 8.46, d = front ? 6 : 4.1;
          const y = stage ? 7.478 : front ? 4.96 : 4.264;
          for (const f of sign) {
            const b = W / 2 - 1.91;
            edge(f * (1.91 + .5 * b), t + .38, b, .468);
            S(wall, f * (w / 4 + .953), 1.658, t + .38, w / 2 - 1.906, 3.316, .553);
            B("rust", 1.797 * f, 1.588, t + 1.272, .169, 3.098, 1.746);
            lock(1.797 * f, t + 1.272, .169, 1.746);
            for (let k = 0; k < 6; k++) B("bronze", 1.691 * f, .378 + .433 * k, t + 1.923, .082, .138, .119);
          }
          const h = stage ? 3.759 : y;
          span(t + .13, w, h, 3);
          B("beam", 0, h - .235, t + .431 * d, w + .378, .397, d);
          if (stage) {
            S("lime", 0, 5.156, t + .353, w - .19, 3.16, .266);
            for (let i = -3; i <= 3; i++) {
              B("beam", 1.848 * i, 5.881, t + .157, .158, 2.981, .132);
              if (3 === i) break;
              let x = 1.848 * (i + .5);
              B("boards", x, 5.691, t + .179, 1.258, 1.282, .13);
              B("dark", x, 5.716, t + .101, 1.163, 1.153, .096);
              for (let k = -3; k <= 3; k++) B("pine", x + .143 * k, 5.716, t + .034, .043, 1.16, .06);
              for (let k = -1; k <= 1; k++) B("pine", x, 5.716 + .314 * k, t + .028, 1.162, .049, .054);
            }
            for (const h of [ 4.88, 6.526 ]) B("beam", 0, h, t + .114, w, .147, .211);
            B("boards", 0, 3.798, t + 2.52, w + .34, .244, 5.42);
            span(t + 5, w, y, 3, !0);
            for (const f of sign) {
              post19(f * w / 2, t + 4.92, 3.7, .336);
              S("rust", 4.79 * f, 5.31, t + 2.41, 1.49, 3.01, 3.86);
              for (let k = 0; k < 5; k++) B("bar", f * (3.88 + .394 * k), 5.42, t + 4.386, .074, 2.62, .071);
            }
            opera24(X, Z - t - .534, 3.919, 6.71, 2.844);
            roof(0, t + .762, w + 1.53, 3.27, 3.821, .772);
          } else for (const f of sign) post19(f * w * .49, t + d - .713, y - .13);
          roof(0, t + .427 * d, w + 2.24, d + 1.89, y, front ? 1.987 : 1.294);
          const len = (line[j + 1] ?? (temple ? L - 21 : 65.33)) - t - 7.89;
          for (const f of sign) {
            if (len < 4 || temple && 0 === j && -1 === f) continue;
            const x = f * (W / 2 - 3.28), z = t + 5.91 + len / 2;
            S(wall, x, 1.766, z, 4.52, 3.532, len);
            lock(x, z, 4.52, len);
            roof(x, z, len + 1.65, 6.8, 3.438, 1.393, pi / 2, !1);
            for (let i = 0, n = Math.floor(len / 2.8); i < n; i++) {
              const q = z + len * ((i + .5) / n - .5);
              B("beam", x - 2.312 * f, 1.702, q, .154, 2.596, 2.133);
              B("bar", x - 2.397 * f, 2.032, q, .052, 1.615, 1.757);
              for (let k = -4; k <= 4; k++) B("beam", x - 2.435 * f, 2.03, q + .183 * k, .065, 1.63, .043);
              post19(x - 2.841 * f, q - 1.116, 3.397, .162);
            }
            if (temple || len > 12) {
              const tx = f * (temple ? 16.42 : 7.834);
              tree(X + tx, Z - z, temple ? 11.473 : 7.163, "temple");
              trunk20(X + tx, Z - z, .685, .685);
              for (const k of sign) {
                B("step", tx + 1.149 * k, .173, z, .18, .339, 2.48);
                B("step", tx, .173, z + 1.149 * k, 2.48, .339, .18);
              }
            }
          }
        }
        const w = temple ? 27 : 19.2, d = temple ? 14 : 10.7, t = (temple ? L - 4.512 : 76.833) - d / 2, y = temple ? 6.894 : 5.392;
        const front = t - d / 2, rear = t + d / 2;
        S("step", 0, .016, t, w + 2, .234, d + 2.65);
        S("lime", 0, y / 2, rear, w, y, .432);
        lock(0, rear, w, .432);
        span(front, w, y, 5);
        for (const f of sign) {
          S(wall, f * w / 2, y / 2, t, .421, y, d);
          lock(f * w / 2, t, .421, d);
          for (const j of [ 1, 2 ]) {
            const x = f * j * w / 5;
            B("beam", x, .417 * y, front + 1.339, w / 5 + .013, .84 * y, .205);
            B("bar", x, .49 * y, front + 1.226, w / 5 - .553, .488 * y, .049);
            lock(x, front + 1.339, w / 5, .205);
            for (let i = -8; i <= 8; i++) B("beam", x + i * w / 101, .49 * y, front + 1.187, .059, .505 * y, .076);
            for (let i = -4; i <= 4; i++) B("beam", x, y * (.49 + .056 * i), front + 1.171, w / 5 - .494, .068, .08);
            post19(x, t + 1.74, y, .329);
          }
          B("beam", f * w * .101, y - .283, t, .316, .396, d + .65);
        }
        for (let j = 0; j < 5; j++) B("pine", 0, y - .215, front + j * d / 4, w, .254, .272);
        roof(0, t, w + 3.174, d + 3.271, y, temple ? 3.964 : 2.98);
        const a = t + 1.72;
        if (temple) {
          const painting = (new T.TextureLoader).load("assets/surface-9657e57eae86.jpg", () => {
            dirty = !0;
          });
          painting.colorSpace = T.SRGBColorSpace;
          painting.anisotropy = 6;
          tx.fresco22 = painting;
          material.pigment22 = new T.MeshStandardMaterial({
            map: painting,
            roughness: .99,
            color: 13421501
          });
          material.russet22 = new T.MeshStandardMaterial({
            map: tx.timber,
            color: 6301469,
            roughness: .67,
            side: T.DoubleSide
          });
          material.orn22 = new T.MeshStandardMaterial({
            color: 14525782,
            map: tx.patina,
            roughness: .46,
            metalness: .56,
            side: T.DoubleSide
          });
          material.bowl22 = new T.MeshStandardMaterial({
            color: 5457720,
            map: tx.patina,
            roughness: .54,
            metalness: .52,
            side: T.DoubleSide
          });
          material.glaze22 = new T.MeshStandardMaterial({
            color: 12831677,
            roughness: .265,
            metalness: .07,
            side: T.DoubleSide
          });
          material.wax22 = new T.MeshStandardMaterial({
            color: 9516584,
            roughness: .5,
            emissive: 2820866,
            emissiveIntensity: .29
          });
          material.peel22 = new T.MeshStandardMaterial({
            color: 13209664,
            roughness: .58
          });
          material.apple22 = new T.MeshStandardMaterial({
            color: 10964014,
            roughness: .47
          });
          material.wick22 = new T.MeshStandardMaterial({
            color: 13679779,
            emissive: 16741912,
            emissiveIntensity: 1.43
          });
          const picture = (x, z, W, H, az = 0, crop = 0, flip = !1) => {
            let paintingPanel = new T.PlaneGeometry(W, H);
            const uv = paintingPanel.attributes.uv;
            if (0 !== crop) for (let j = 0; j < uv.count; j++) uv.setX(j, (crop < 0 ? 0 : 1 - W / (1.5 * H)) + uv.getX(j) * W / (1.5 * H));
            if (flip) for (let j = 0; j < uv.count; j++) uv.setX(j, 1 - uv.getX(j));
            paintingPanel.rotateY(az);
            paintingPanel.translate(...P(x, H / 2 + .76, z));
            batchGeom(paintingPanel, "pigment22");
            for (const k of sign) {
              const Y = .76 + .5 * H + k * (.5 * H + .053);
              B("bar", x, Y, z, W + .15, .128, .145, az);
              B("orn22", x, Y - .047 * k, z, W + .13, .024, .154, az);
              B("beam", x + k * (W / 2 + .055) * Math.cos(az), .76 + H / 2, z + k * (W / 2 + .055) * Math.sin(az), .132, H + .191, .162, az);
            }
          };
          const pictY = 5.61;
          picture(0, rear - .248, 8.55, pictY);
          for (const f of sign) {
            picture(8.761 * f, rear - .243, 8.52, pictY, 0, 0, f > 0);
            picture(f * (w / 2 - .246), t - .65, 7.02, pictY, -f * pi / 2, -f);
            picture(f * (w / 2 - .246), t + 5.037, 3.875, pictY, -f * pi / 2, f);
            picture(6.1 * f, front + 1.563, 6.24, pictY, pi, f);
          }
          S("step", 0, .512, a, 4.1, .814, 3.12);
          lock(0, a, 4.32, 3.48);
          for (const [dy, h, l, k, m] of [ [ .142, .072, 4.415, 3.41, "old" ], [ .218, .079, 4.341, 3.36, "stone" ], [ .312, .103, 4.225, 3.215, "step" ], [ .704, .086, 4.176, 3.197, "old" ], [ .782, .091, 4.322, 3.325, "stone" ], [ .868, .086, 4.431, 3.414, "step" ] ]) S(m, 0, dy, a, l, h, k, 2.5);
          for (const f of sign) {
            for (let j = -4; j <= 4; j++) S("stone", .451 * j, .504, a + 1.573 * f, .417, .227, .059);
            for (let j = -3; j <= 3; j++) S("stone", 2.066 * f, .504, a + .44 * j, .048, .227, .414);
          }
          installSakyamuni22(X, Z - a, .92, 3.84);
          const light = new T.PointLight(16772310, 30, 7.59, 1.69);
          light.position.set(...P(-2.081, 5.414, a - 2.86));
          wscene.add(light);
          const bounce = new T.PointLight(16756838, 2.75, 4.18, 1.8);
          bounce.position.set(...P(1.242, 2.14, a - 2.57));
          wscene.add(bounce);
          const fire = document.createElement("canvas");
          fire.width = fire.height = 64;
          const emb = fire.getContext("2d"), falloff = emb.createRadialGradient(32, 32, 0, 32, 32, 32);
          for (const [r, b] of [ [ 0, 1 ], [ .077, .75 ], [ .136, .27 ], [ .266, .085 ], [ .51, .024 ], [ 1, 0 ] ]) falloff.addColorStop(r, "rgba(255,150,55," + b + ")");
          emb.fillStyle = falloff;
          emb.fillRect(0, 0, 64, 64);
          const fireMap = new T.CanvasTexture(fire);
          const fireGlow = new T.SpriteMaterial({
            map: fireMap,
            transparent: !0,
            blending: T.AdditiveBlending,
            depthWrite: !1,
            opacity: .8
          });
          const aoc = document.createElement("canvas");
          aoc.width = aoc.height = 128;
          const brush = aoc.getContext("2d"), grad = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
          for (let [n, v] of [ [ 0, .98 ], [ .48, .89 ], [ .65, .66 ], [ .82, .21 ], [ 1, 0 ] ]) grad.addColorStop(n, "rgba(24,11,5," + v + ")");
          brush.fillStyle = grad;
          brush.fillRect(0, 0, 128, 128);
          const aoTex = new T.CanvasTexture(aoc);
          material.soft22 = new T.MeshBasicMaterial({
            map: aoTex,
            transparent: !0,
            depthWrite: !1,
            opacity: .78
          });
          function pool(x, y, z, W, D) {
            const shade = new T.PlaneGeometry(W, D);
            shade.rotateX(-pi / 2);
            shade.translate(...P(x, y, z));
            const it = direct(shade, "soft22");
            it.castShadow = it.receiveShadow = !1;
          }
          pool(0, .924, a, 2.67, 2.15);
          pool(0, .147, a, 7.76, 5.337);
          const lathe = (mat, x, y, z, points, n = 32) => {
            const g = new T.LatheGeometry(points.map(([r, h]) => new T.Vector2(r, h)), n);
            g.translate(...P(x, y, z));
            batchGeom(g, mat);
          };
          const tr = a - 2.127, Y = 1.09;
          lock(0, tr, 3.88, .918);
          pool(0, .145, tr, 6.14, 2.32);
          B("russet22", 0, Y - .062, tr, 3.824, .125, .837);
          B("orn22", 0, Y - .048, tr, 3.855, .018, .853);
          B("shade", 0, Y - .145, tr, 3.662, .048, .734);
          for (const f of sign) {
            B("russet22", 0, Y - .246, tr + .325 * f, 3.565, .191, .073);
            B("shade", 0, Y - .312, tr + .326 * f, 3.581, .045, .102);
            B("orn22", 0, Y - .339, tr + .329 * f, 3.497, .017, .093);
            for (const g of sign) {
              const x = 1.663 * f, z = tr + .314 * g;
              B("russet22", x, .564, z, .122, .822, .128);
              B("shade", x, .225, z, .149, .178, .141);
              B("orn22", x, .304, z, .154, .019, .149);
              rod("russet22", [ x - .065 * f, .51, z ], [ x - .401 * f, .789, z ], .087);
              rod("orn22", [ x - .126 * f, .503, z - .035 ], [ x - .482 * f, .794, z - .035 ], .016);
              pool(x, .144, z, .428, .416);
            }
            B("shade", 1.663 * f, .347, tr, .088, .08, .643);
            B("bar", 1.667 * f, Y - .242, tr, .093, .17, .644);
            for (let i = 0; i < 4; i++) B("russet22", f * (1.909 + .02 * i), Y - .026 + .035 * i, tr, .093, .06, .837);
          }
          for (let j = -8; j <= 8; j++) {
            const x = .18 * j;
            for (const f of sign) for (const g of sign) rod("orn22", [ x, Y - .242 + .053 * f, tr - .371 ], [ x + .088 * g, Y - .242, tr - .371 ], .012);
          }
          lathe("bowl22", 0, Y, tr, [ [ .073, .046 ], [ .092, .051 ], [ .133, .063 ], [ .175, .089 ], [ .189, .123 ], [ .173, .162 ], [ .15, .178 ], [ .151, .203 ], [ .173, .211 ], [ .174, .227 ], [ .155, .231 ], [ .145, .176 ], [ 0, .176 ] ], 52);
          for (const [r, h] of [ [ .168, .218 ], [ .187, .124 ], [ .166, .165 ] ]) lathe("orn22", 0, Y, tr, [ [ r - .006, h - .007 ], [ r + .006, h ], [ r - .006, h + .008 ] ]);
          for (let j = 0; j < 3; j++) {
            const x = .101 * Math.sin(2 * j * pi / 3), z = tr - .101 * Math.cos(2 * j * pi / 3);
            lathe("bowl22", x, Y, z, [ [ .021, 0 ], [ .024, .012 ], [ .017, .037 ], [ .027, .073 ] ], 14);
            rod("boards", [ .041 * (j - 1), Y + .186, tr ], [ .059 * (j - 1), Y + .496, tr - .008 * j ], .008, !1);
          }
          for (const f of sign) {
            const x = 1.438 * f, z = tr - .041;
            for (let j = 0; j < 12; j++) {
              const A = k => [ f * (.175 + .084 * Math.sin(k * pi / 12)), Y + .192 + .064 * Math.cos(k * pi / 12), tr ];
              rod("orn22", A(j), A(j + 1), .017, !1);
            }
            lathe("bowl22", x, Y, z, [ [ 0, 0 ], [ .133, 0 ], [ .148, .02 ], [ .138, .039 ], [ .098, .056 ], [ .077, .098 ], [ .055, .142 ], [ .044, .191 ], [ .044, .24 ], [ .084, .263 ], [ .083, .286 ], [ .049, .31 ], [ .033, .457 ], [ .075, .48 ], [ .132, .49 ], [ .144, .501 ], [ .121, .517 ], [ .046, .495 ], [ 0, .495 ] ], 42);
            for (let y of [ .051, .28, .495 ]) lathe("orn22", x, Y + y, z, [ [ 0, -.012 ], [ y > .4 ? .148 : y > .1 ? .091 : .124, 0 ], [ 0, .008 ] ]);
            lathe("wax22", x, Y + .494, z, [ [ .049, 0 ], [ .046, .338 ], [ .038, .353 ], [ .021, .342 ], [ 0, .341 ] ], 32);
            rod("coal", [ x, Y + .839, z ], [ x, Y + .88, z ], .009, !1);
            lathe("wick22", x, Y + .867, z, [ [ 0, 0 ], [ .014, .008 ], [ .018, .028 ], [ .012, .047 ], [ 0, .094 ] ], 15);
            const flame = new T.Sprite(fireGlow);
            flame.position.set(...P(x, Y + .899, z - .013));
            flame.scale.setScalar(.74);
            wscene.add(flame);
            let V = .765 * f;
            lathe("glaze22", V, Y, tr, [ [ 0, 0 ], [ .061, 0 ], [ .065, .024 ], [ .109, .047 ], [ .174, .068 ], [ .187, .1 ], [ .182, .103 ], [ .093, .069 ], [ 0, .064 ] ]);
            function fruit(dx, dy, dz, m) {
              const X = V + dx, H = Y + dy, Z = tr + dz;
              lathe(m, X, H, Z, [ [ 0, -.044 ], [ .021, -.048 ], [ .034, -.043 ], [ .049, -.028 ], [ .055, -.009 ], [ .055, .014 ], [ .048, .035 ], [ .031, .047 ], [ .019, .049 ], [ 0, .039 ] ], 24);
              rod("beam", [ X, H + .039, Z ], [ X + .006, H + .06, Z - .002 ], .005, !1);
            }
            for (let i = 0; i < 3; i++) {
              const u = 2 * i * pi / 3 + .29 * f;
              fruit(.069 * Math.sin(u), .122, .069 * Math.cos(u), 0 === i ? "apple22" : "peel22");
            }
            fruit(0, .209, 0, "apple22");
            lathe("glaze22", .412 * f, Y, tr - .18, [ [ 0, 0 ], [ .041, 0 ], [ .04, .016 ], [ .059, .043 ], [ .069, .091 ], [ .065, .093 ], [ .053, .048 ], [ 0, .038 ] ], 22);
          }
        } else {
          lock(0, a, 6.97, 1.34);
          B("boards", 0, 1.51, a, 7.253, .142, 1.574);
          B("bar", 0, 1.414, a, 7.119, .061, 1.466);
          B("beam", 0, 1.301, a, 7.022, .172, 1.369);
          for (const f of sign) for (const n of [ -3, -1, 1, 3 ]) {
            B("lac", 1.074 * n, .722, a + .543 * f, .178, 1.333, .162);
            B("bar", 1.074 * n, .28, a + .543 * f, .202, .044, .195);
            B("beam", .969 * n, .371, a + .543 * f, 1.006, .107, .083);
          }
          for (let j = -3; j <= 3; j++) {
            B("beam", 1.695 * j, 2.611, rear - .34, .239, 4.987, .24);
            if (3 === j) break;
            const x = 1.695 * (j + .5);
            B("rust", x, 2.488, rear - .278, 1.552, 4.609, .138);
            B("pine", x, 2.872, rear - .366, 1.278, 2.726, .092);
            B("dark", x, 2.872, rear - .425, 1.174, 2.615, .072);
            for (let k = -4; k <= 4; k++) B("pine", x + .122 * k, 2.872, rear - .469, .041, 2.555, .052);
            for (let k = -3; k <= 3; k++) B("pine", x, 2.872 + .313 * k, rear - .468, 1.166, .042, .066);
          }
          for (let i = -3; i <= 3; i++) tablet24(frame23(X, 0, Z - a), .841 * i, 1.581, 0, 0 === i ? 1.38 : 1.06, "lac24");
          incense24(frame23(X, 0, Z - a), 0, 1.581, .497, 2.796);
          for (let j of [ -1, 1 ]) place23("drum24", "carved23", ...P(2.332 * j, 0, -.714), 0, 1.08, 1.158, 1.121);
          for (let f of sign) for (let j of [ -1, 1 ]) place23("brace24", "ox24", ...P(1.917 * f + .147 * j, 4.91, front), j > 0 ? 0 : pi, 1.15, .918, 1.242);
          floor24("李氏祠堂", X, Z - front, 0, w + 2, d + 1.325, 1.325, .134, 4.22);
          sacredSites24.push({
            title: "李氏祠堂",
            X: X,
            Z: Z - front,
            a: 0,
            w: w,
            d: d,
            enter: 3.13,
            stop: .5 * d - .173
          });
        }
      }
      seed = save;
    }();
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
            bead("head", ...P(t, 0, .02), .139);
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
          texture.anisotropy = 4;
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
    !function() {
      const old = seed;
      seed = 178315;
      const house = (x, z, w, a = 0, h = 3.38, d = 5) => bld(x, z, w, d, a, h + .55 * rand(), Math.floor(5 * rand()), rand() < .68);
      const row = (x, z, W, n, a = 0) => {
        for (let j = 0; j < n; j++) {
          let u = W * ((j + .5) / n - .5);
          house(x + Math.cos(a) * u, z - Math.sin(a) * u, W / n - .08, a);
        }
      };
      const line = (x, z, w, h = 2.62, a = 0) => {
        panelBox("masonry", x, h / 2, z, w, h, .444, a, 4.1);
        panelBox("old", x, .32, z, w + .04, .64, .49, a, 3.82);
        panelBox("head", x, h + .081, z, w + .15, .19, .587, a, 2.6);
        cube("slate", x, h + .232, z, w + .22, .17, .715, a);
        oriented14.push([ x, z, Math.cos(a), Math.sin(a), w / 2 + .18, .458 ]);
      };
      const PI = Math.PI;
      row(116, 31, 69, 5, PI / 2);
      row(116, 75, 12, 1, PI / 2);
      row(116, -33, 34, 3, PI / 2);
      row(130, -28, 29, 2, -PI / 2);
      row(130, 14, 41, 3, -PI / 2);
      row(130, 61, 40, 3, -PI / 2);
      line(129.6, 110, 22, 2.64, -PI / 2);
      row(117, 107.2, 13, 1, PI / 2);
      row(25, 108, 28, 2);
      row(61, 106, 37, 3);
      row(96, 107, 25, 2);
      for (const x of [ 8, 41, 82, 110 ]) line(x, 109, 14, 2.46, PI / 2);
      row(26, 126, 32, 2, PI);
      row(62, 125, 35, 3, PI);
      row(93.6, 124, 18, 1, PI);
      row(25, 137, 36, 3);
      row(65, 137.4, 35, 3);
      row(94, 137, 16, 1);
      for (let x of [ 51, 73, 94 ]) {
        row(x, 7, 20, 2);
        row(x, 47, 18, 1, PI);
      }
      row(108, 25, 32, 2, PI / 2);
      row(75, 26, 27, 2, PI / 2);
      row(50, 26, 26, 2, -PI / 2);
      row(107, -77, 39, 3, PI / 2);
      row(-32, 104, 33, 3);
      row(-68, 103, 28, 2);
      row(-52, 120, 60, 4, PI);
      row(-54, 139, 59, 4);
      row(-100, 112, 20, 2, PI / 2);
      row(-85.2, 111, 17, 1, -PI / 2);
      row(-100, 135, 18, 1, PI / 2);
      row(-121, 113, 21, 2);
      row(-120, 132, 20, 2, PI);
      row(-122, 26, 70, 6, PI / 2);
      row(-122, -26, 14, 1, PI / 2);
      row(-100, 24, 66, 5, -PI / 2);
      row(-100, -26, 15, 1, -PI / 2);
      row(-64, 12, 36, 3, PI / 2);
      row(-83, -50, 65, 5);
      row(-91, -71, 54, 4, PI);
      row(-88, 57, 36, 3);
      for (let [x, z] of [ [ 112, 136 ], [ 104, 116 ], [ 132, 124 ], [ 114, 88 ], [ 110, 45 ], [ 113, 18 ], [ 134, 19 ], [ 129, 40 ], [ 113, -19 ], [ 78, 21 ], [ 95, 132 ], [ 82, 116 ], [ 48, 110 ], [ 20, 134 ], [ -66, 137 ], [ -108, 115 ], [ -118, 26 ], [ -124, 57 ], [ -81, 11 ], [ -115, -38 ], [ -79, -44 ] ]) {
        tree(x, z, 6.4 + 4.3 * rand());
        trunk20(x, z, .52, .52);
      }
      !function() {
        if (!fair25) return;
        const before25 = seed;
        seed = 903159;
        let cloth = [ "cloth", "burlap", "cloth", "lime" ];
        for (let side of [ -1, 1 ]) for (let i = 0; i < 4; i++) {
          let x = (1 === side ? [ 46.5, 55.96, -52.62, -59.76 ] : [ 67.52, 77.18, -79.17, -86.17 ])[i], z = (x < 0 ? -14 : -10) + side * (2.47 + .06 * rand()), h = 2.28 + .27 * rand();
          solid(x, z, 3.687, 1.62);
          for (let j of [ -1, 1 ]) {
            beam("boards", [ x + 1.79 * j, 0, z + .45 * side ], [ x + 1.79 * j, h + .327, z + .45 * side ], .088);
            beam("pine", [ x + 1.79 * j, h - .13, z - 1.07 * side ], [ x + 1.79 * j, h + .222, z + .88 * side ], .065);
            for (let s of [ -1, 1 ]) cube("boards", x + 1.523 * j, .433, z + .368 * s, .124, .87, .119);
          }
          for (let n = 0; n < 7; n++) cube("pine", x, .86, z + .153 * (n - 3), 3.42, .112, .151, 0, 0, .87 + .231 * rand());
          cube("beam", x, .69, z, 3.3, .17, .67);
          let list = [];
          const drape = (u, v) => [ x + u, h + .24 * v - .14 * (1 - (u / 1.93) ** 2) - .019 * Math.sin(16 * u), z + v * side ];
          for (let n = 0; n < 29; n++) {
            let u = 3.86 * (n / 29 - .5), U = u + 3.86 / 29;
            list.push([ drape(u, -1.11), drape(U, -1.11), drape(U, .92), drape(u, .92) ]);
            let [a, b] = [ drape(u, -1.11), drape(U, -1.11) ];
            list.push([ a, b, [ b[0], b[1] - .123, b[2] ], [ a[0], a[1] - .123, a[2] ] ]);
          }
          triangles(cloth[i], list, 1.23);
          const sheet = G.children.at(-1);
          sheet.material = sheet.material.clone();
          sheet.userData.marketCloth = !0;
          const tex = sheet.geometry.attributes.uv;
          let flex = [];
          for (let n = 0; n < tex.count; n++) flex.push(n % 12 == 8 || n % 12 == 10 || n % 12 == 11 ? 1 : 0);
          sheet.geometry.setAttribute("freeHem33", new T.Float32BufferAttribute(flex, 1));
          for (let v of [ -1.07, .85 ]) beam("boards", drape(-1.9, v), drape(1.9, v), .069);
          for (let j = 0; j < 5; j++) {
            let X = x + .624 * (j - 2), r = .231 + .054 * rand();
            goods24(side, i, X, z, h, j, r);
          }
        }
        for (let [i, z] of [ -18.8, -26.32, -33.81, -42.28 ].entries()) {
          let side = i % 2 ? 1 : -1, x = mainX16(z) + 2.42 * side;
          const f = frame23(x, 0, z, -side * Math.PI / 2), {put: P, box: B} = f;
          B("boards", 0, .769, 0, 2.344, .126, 1.003);
          for (let u of [ -1, 1 ]) for (let k of [ -1, 1 ]) B("post23", .987 * u, .373, .401 * k, .093, .741, .103);
          for (let k = 0; k < 3; k++) {
            let u = .682 * (k - 1);
            if (i % 2) {
              P("basket24", "twine24", u, .841, .053, 1.048, 1.11, 1.065);
              P("dates24", 1 === i ? "red24" : "ochre24", u, .822, .053, 1.051, 1.09, 1.065);
            } else {
              P("pot23", i ? "kilnPot23" : "glazed23", u, .843, .077, .301, .337, .335);
              P("ware24", "ivory24", u + .207, .843, -.211, .75, .87, .81);
            }
          }
          solid(x, z, 1.031, 2.347);
        }
        seed = before25;
      }();
      for (const E of edges18) for (let u = 6; u < E.l - 4; u += 6 + 16 * rand()) {
        if (E.g.some(f => Math.abs(f.t - u) < 32)) continue;
        const [x, z] = E.q(u, 16.4 + 9.8 * rand()), h = 4.3 + 6.1 * rand();
        collect20(x, z, "field");
        beam("shade", [ x, 0, z ], [ x, .82 * h, z ], .18);
        for (let j = 0; j < 6; j++) {
          let a = 2.39 * j, d = .2 + .66 * rand(), X = x + Math.sin(a) * d, Z = z + Math.cos(a) * d, y = h * (.5 + .07 * j);
          beam("shade", [ x, y - .27 * h, z ], [ X, y, Z ], .084);
          for (let n = 0; n < 16; n++) {
            dummy.position.set(X + 1.85 * rand() - .93, y + 1.61 * rand() - .8, Z + 1.85 * rand() - .93);
            dummy.rotation.set(2 * rand() + 1, 6 * rand(), .54 * rand());
            submit("leaf", "leaves", 1.3 + .96 * rand(), 1.24 + .89 * rand(), 1, .54 + .58 * rand());
          }
        }
        release20();
      }
      seed = old;
    }();
    finish();
    !function() {
      const orig = seed;
      seed = 83136;
      for (const [x, z, X, Z, flank] of [ [ 136, -10, 283, -10, 0 ], [ 329, -10, 339, -10, 0 ], [ -112, -14, -190, -14, 0 ], [ -206, -14, -277, -14, 0 ], [ -198, -25, -198, -122, 0 ], [ -210, -132, -353, -132, 0 ], [ -288, -4, -288, 194, 0 ], [ -288, 208, -288, 213, 0 ], [ -8, 147, -12, 213, 0 ], [ -166, 124, -166, 197, 0 ], [ 34, -543, 35, -662, 0 ] ]) {
        const l = Math.hypot(x - X, z - Z), a = Math.atan2(z - Z, X - x), n = Math.max(1, Math.floor(l / 17)), L = l / n;
        for (let side of [ -1, 1 ]) for (let j = 0; j < n; j++) {
          const u = (j + .5) / n, V = side * (6.46 + 1.14 * rand()), cx = x + (X - x) * u + V * Math.sin(a), cz = z + (Z - z) * u + V * Math.cos(a);
          if (rand() < .13) continue;
          const h = 2.97 + .84 * rand(), kind = Math.floor(5 * rand());
          349 === x && cx > 349 && z < 90 ? cxSafe21() : cx < -146 && cx > -164 && cz < -14 ? bld(cx + 1, cz, L - 2.22, 5.29, side < 0 ? a : Math.PI + a, h, kind, j % 4 == 1) : bld(cx, cz, L - .22, 5.29, side < 0 ? a : Math.PI + a, h, kind, j % 4 == 1);
          function cxSafe21() {
            bld(cz < 0 ? 354.33 : Math.min(cx, 354.47 + .049 * cz), cz, L - .22, 4.32, side < 0 ? a : Math.PI + a, h, kind, j % 4 == 1);
          }
        }
      }
      seed = orig;
    }();
    finish();
    adding22 = !0;
    !function() {
      const before = seed, ss = [ -1, 1 ], pi = Math.PI;
      for (const [id, [title, X, Z, W, D]] of sites22Bounds.entries()) {
        if (!title) continue;
        if (0 === id) {
          finish();
          wind33.birth = G.children.length;
        }
        seed = 735172 + 119 * id;
        const temple = !1, house = 3 === id || 9 === id;
        const mat = house ? 3 === id ? "lime" : "loess" : temple ? 12 === id ? "lime" : "ochre" : "masonry";
        const wood = house ? "beam" : "rust";
        const pt = (x, y, t) => [ X + x, y, Z - t ];
        const B = (m, x, y, t, w, h, d, a = 0, tone = 1) => cube(m, ...pt(x, y, t), w, h, d, a, 0, tone);
        const S = (m, x, y, t, w, h, d, tone = 1) => panelBox(m, ...pt(x, y, t), w, h, d, 0, 3.52, tone);
        const L = (m, p, q, r, flat = !0, tone = 1) => beam(m, pt(...p), pt(...q), r, flat, tone);
        const U = (m, x, y, t, w, h, d) => bead(m, ...pt(x, y, t), w, h, d);
        const stop = (x, t, w, d) => solid(X + x, Z - t, w, d);
        function boundary(x, t, w, d, h) {
          S(mat, x, .5 * h, t, w, h, d);
          S("old", x, .305, t, w + .036, .61, d + .036, .92);
          B("stone", x, .649, t, w + .076, .08, d + .076);
          B("old", x, h + .067, t, w + .128, .159, d + .128);
          B("slate", x, h + .19, t, w + .245, .112, d + .245);
          stop(x, t, w + .08, d + .08);
        }
        function pier(x, t, foot, H, r, dir = 0) {
          place23("padstone24", "dressed23", ...pt(x, foot, t), dir, 3.15 * r, 1.04, 3.15 * r, 1.05);
          L(wood, [ x, foot + .3, t ], [ x, H - .29, t ], r, !1);
          for (const y of [ foot + .411, H - .63, H - .55 ]) B("bronze", x, y, t, 1.025 * r, .043, 1.025 * r);
          house || bracket(...pt(x, H - .504, t), dir, .751);
          B("beam", x, H - .256, t, 1.65 * r, .184, 2.32 * r);
          B("pine", x, H - .118, t, 2.49 * r, .104, 1.55 * r);
          stop(x, t, 1.54 * r, 1.54 * r);
        }
        function canopy(x, t, w, d, h, rise, lift = .147, detail = 1) {
          const R = .5 * w, half = .5 * d, n = Math.ceil(w / (detail ? .225 : .31));
          const a = [], b = [];
          for (const s of ss) {
            const p = (u, k, e = 0) => pt(x + u * (R - k * lift * .69), h + rise * k * (.568 + .432 * k) + lift * u ** 8 * (1 - k) ** 2 + e, t + half * s * (1 - k));
            for (let j = 0; j < n; j++) {
              const u = 2 * j / n - 1, v = 2 * (j + 1) / n - 1;
              for (let k = 0; k < 4; k++) {
                const l = k / 4, r = (k + 1) / 4;
                a.push([ p(u, l), p(v, l), p(v, r), p(u, r) ]);
                b.push([ p(v, l, -.129), p(u, l, -.129), p(u, r, -.129), p(v, r, -.129) ]);
                if (j) beam("head", p(u, l, .011), p(u, r, .011), .091, !1, .796 + .276 * rand()); else for (const f of ss) beam("head", p(f, l, .032), p(f, r, .032), .169, !0);
              }
              beam("beam", p(u, 0, -.129), p(v, 0, -.129), .121, !0);
              if (detail) {
                bead("head", ...p(u, 0, .003), .123, .122, .113);
                j % 2 || beam("pine", p(u, 0, -.201), p(u, .51, -.201), .078, !0);
              }
            }
          }
          for (const [m, quads] of [ [ "slate", a ], [ "beam", b ] ]) {
            const pos = [], uv = [];
            for (const [A, C, F, G] of quads) for (const q of [ A, C, F, A, F, G ]) {
              pos.push(...q);
              uv.push(q[0] / 2.8, q[2] / 2.8);
            }
            const geo = new T.BufferGeometry;
            geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
            geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
            geo.computeVertexNormals();
            batchGeom(geo, m);
          }
          B("head", x, h + rise + .072, t, w - .04, .201, .241);
          B("slate", x, h + rise + .209, t, w + .056, .097, .304);
          for (const f of ss) {
            if (!house) {
              L("head", [ x + f * (R - .44), h + rise + .183, t ], [ x + f * (R - .071), h + rise + .534, t ], .213);
              U("head", x + f * (R - .081), h + rise + .443, t, .255, .347, .268);
            }
            for (let j = 0; j < 12; j++) {
              const u = (j + .5) / 12;
              B(mat, x + f * (R - .746), h - .135 + rise * u * (.568 + .432 * u), t, .266, rise / 8 + .036, (1 - u) * (d - .45));
            }
          }
          B("beam", x, h - .163, t, w - 1.362, .23, d - 1.198);
        }
        function lattice(x, t, y, w, h, face = -1) {
          B("dark", x, y, t, w, h, .096);
          for (let k = -4; k <= 4; k++) B(k % 4 ? "pine" : "beam", x + w * k / 8, y, t + .061 * face, k % 4 ? .038 : .081, h + .1, .069);
          for (let k = -3; k <= 3; k++) B(k % 3 ? "pine" : "beam", x, y + h * k / 6, t + .072 * face, w + .08, k % 3 ? .039 : .094, .069);
          B("stone", x, y - .5 * h - .101, t, w + .214, .111, .22);
        }
        function gate(t, span, H, cross) {
          const e = .5 * span, opening = house ? 1.34 : 1.58, far = .5 * W - (id===0 ? 0 : .85);
          for (const f of ss) {
            boundary(f * (far + opening) * .5, t + .03, far - opening, .42, H - .663);
            S("masonry", f * (e + opening) * .5, .466 * H, t, e - opening, .932 * H, .821);
            S("old", f * (e + opening) * .5, .398, t, e - opening + .021, .796, .844);
            pier(f * (opening + .04), t - .425, 0, H, .225);
            house || pier(f * (e - .13), t - .428, 0, H, .23);
            B(wood, f * (opening - .091), 1.41, t + 1.092, .146, 2.776, 1.378);
            for (const y of [ .218, 1.48, 2.53 ]) {
              B("beam", f * (opening - .169), y, t + 1.092, .071, .138, 1.401);
              U("bronze", f * (opening - .213), y, t + 1.636, .074, .094, .102);
            }
            stop(f * (opening - .091), t + 1.092, .177, 1.4);
            S("step", f * (opening + .43), .265, t - .868, .402, .53, .453);
            S("stone", f * (opening + .43), .581, t - .868, .468, .112, .517);
          }
          const h = H - .405;
          B("beam", 0, h, t - .445, span + .282, .421, .282);
          B("bar", 0, h - .254, t - .455, span + .296, .056, .301);
          B("beam", 0, H - .861, t, 2 * opening, .396, .39);
          if (!house) {
            B("bar", 0, h - .092, t - .69, 2.06, .589, .127);
            B("dark", 0, h - .092, t - .769, 1.954, .49, .053);
            if (temple || 0 === id) for (let i = -2; i <= 2; i++) for (let f of ss) {
              const p = .367 * i;
              L("bronze", [ p - .139, h - .092, t - .815 ], [ p, h - .092 + .136 * f, t - .815 ], .027);
              L("bronze", [ p, h - .092 + .136 * f, t - .815 ], [ p + .139, h - .092, t - .815 ], .027);
            } else if (1 === id) for (let i = -1; i <= 1; i++) {
              U("bronze", .538 * i, h - .092, t - .807, .173, .173, .039);
              for (const k of ss) for (const g of ss) L("bar", [ .538 * i + .202 * k, h - .092, t - .812 ], [ .538 * i, h - .092 + .174 * g, t - .812 ], .022);
            } else for (const s of ss) {
              B("bar", 0, h - .092 + .128 * s, t - .809, 1.718, .025, .028);
              for (let i = -3; i <= 3; i++) B("bar", .249 * i, h - .091, t - .819, .024, .264, .022);
            }
          }
          canopy(0, t, span + 1.36, cross ? 3.184 : 3.497, H, house ? .853 : 1.143, temple ? .318 : .115);
        }
        function hall(t, w, d, H, n) {
          const face = t - .5 * d, porch = face - 1.236, bay = w / n;
          S("old", 0, .169, t - .62, w + .84, .337, d + 2.021);
          S("step", 0, .378, t - .62, w + .953, .081, d + 2.23);
          const open = !house;
          if (open) sacred24(title, id, X, Z - face, 0, w, d, H, .5 * bay, .419, mat, wood, 1.236); else {
            S(mat, 0, .5 * H, t, w, H, d);
            S("masonry", 0, .727, t, w + .083, .614, d + .081);
            stop(0, t, w + .13, d + .13);
            stop(0, porch + .171, w + .92, .94);
            stop(0, porch - 1.02, 3.15, 1.05);
          }
          for (let j = 0; j < 3; j++) S("step", 0, .0675 * (j + 1), porch - 1.38 + .318 * j, 3.07 - .159 * j, .135 * (j + 1), .329);
          for (let k = 0; k <= n; k++) {
            const x = bay * (k - .5 * n);
            pier(x, porch, .42, H, .285);
            for (let s of ss) Math.abs(x + .616 * s) < .5 * w && place23("brace24", wood, ...pt(x + .115 * s, H - .545, porch), s < 0 ? pi : 0, 1.081, 1.04, 1.451, 1.17);
            if (k === n) break;
            const m = x + .5 * bay;
            if (!(open && Math.abs(m) < .02)) if (Math.abs(m) < .02) {
              B("beam", 0, 1.914, face - .077, bay - .078, 2.989, .175);
              for (let i = 0; i < 12; i++) B(wood, (i - 5.5) * (bay - .319) / 12, 1.859, face - .22, (bay - .357) / 12, 2.823, .135, 0, .84 + .26 * rand());
              for (let f of ss) {
                B("iron", .183 * f, 1.824, face - .311, .197, .213, .051);
                U("bronze", .183 * f, 1.806, face - .38, .099, .129, .091);
              }
              for (let y of [ .64, 3.196 ]) B("beam", 0, y, face - .302, bay - .251, .16, .119);
            } else lattice(m, face - .135, 2.135, bay - .49, 1.918);
          }
          B(wood, 0, H - .363, porch, w + .361, .33, .329);
          for (let d of [ -1, 1 ]) B("bar", 0, H - .369 + .122 * d, porch, w + .382, .049, .364);
          for (let i = 0; i < n; i++) B("pine", (i + .5) * bay - w / 2, H - .706, porch, bay - .328, .231, .153);
          canopy(0, t - .588, w + 1.702, d + 3.16, H, house ? 1.13 : temple ? 1.822 : 1.589, temple ? .379 : house ? .081 : .237);
        }
        if (11 === id) {
          S("masonry", 0, 1.419, .5, 9.82, 2.84, .393);
          S("old", 0, .274, .5, 9.95, .551, .579);
          S("head", 0, 2.86, .5, 9.88, .181, .597);
          B("slate", 0, 3.045, .5, 9.974, .205, .84);
          for (const u of [ -4.714, -2.028, 2.028, 4.714 ]) S("old", u, 1.46, .5, .312, 2.988, .555);
          for (const f of ss) for (const x of [ -3.361, 0, 3.361 ]) {
            const w = x ? 2.17 : 3.542, v = .5 + .212 * f;
            S("lime", x, 1.704, v, w, 1.801, .049);
            for (const a of ss) {
              B("stone", x, 1.704 + .931 * a, v, w + .117, .091, .145);
              B("stone", x + a * w / 2, 1.704, v, .084, 1.906, .145);
              for (const b of ss) L("old", [ x + .627 * b, 1.704, v + .057 * f ], [ x, 1.704 + .627 * a, v + .057 * f ], .078);
            }
            U("head", x, 1.704, v + .076 * f, .423, .423, .103);
          }
          stop(0, .5, 10, .656);
          continue;
        }
        const y = house ? 3.504 : temple ? 4.231 : 1 === id ? 3.878 : 2 === id ? 4.411 : 4.116;
        const depth = house ? 4.235 : W > 28 ? 6.3 : 5.356, hallT = D - .5 * depth - 2.163;
        const n = 0 === id ? 3 : W >= 30 ? 5 : 3, A = Math.min(W - 5.02, house ? 10.654 : 5 === n ? 16.21 : 11.32);
        const center = 1 === id ? 19.16 : 2 === id ? 22.51 : null;
        const outer = W / 2 - (id===0 ? .21 : 1.013);
        boundary(0, id===0 ? D-.1945 : D-1.035, id===0 ? W : W-1.802, .389, house ? 2.65 : 2.96);
        for (const f of ss) boundary(f * outer, id===0 ? D/2 : D/2+.625, .42, id===0 ? D : D-3.32, house ? 2.658 : 3.017);
        if (!house) for (let r of ss) place23("drum24", "carved23", ...pt(1.979 * r, 0, id===0 ? -1.012 : 1.28), 0, .854, 1, .9, .92);
        gate(id===0 ? .18 : 2.472, house ? 5.49 : temple ? 7.7 : 1 === id ? 6.896 : 2 === id ? 9.572 : 8.423, y, !1);
        null !== center && gate(center, 6.873, 3.856, !0);
        const threshold = hallT - .5 * depth - 2.94;
        const paving = Math.ceil(threshold - 1);
        for (let j = 0; j < paving; j++) for (let k = -1; k < 2; k++) S("step", .772 * k, .017, .976 + j * (threshold - 1) / paving, .75, .046, (threshold - 1) / paving - .017, .771 + .22 * rand());
        hall(hallT, A, depth, house ? 3.998 : W >= 30 ? 5.513 : 4.612, n);
        for (const [lo, hi] of null === center ? [ [ 5.54, threshold + .194 ] ] : [ [ 5.53, center - 2.86 ], [ center + 3.14, threshold + .229 ] ]) {
          const length = hi - lo, tm = (lo + hi) / 2;
          if (!(length < 4.95)) {
            for (const f of ss) {
              const xx = f * (outer - 2.538);
              S(mat, xx, 1.58, tm, 3.358, 3.16, length);
              S("old", xx, .367, tm, 3.443, .735, length + .031);
              stop(xx, tm, 3.55, length + .094);
              for (const s of ss) {
                const p = new T.BoxGeometry(length + .314, .128, 2.427);
                p.rotateX(s * Math.atan2(1.045, 2.19));
                p.rotateY(pi / 2);
                p.translate(...pt(xx + 1.095 * s, 3.615, tm));
                batchGeom(p, "slate");
                B("beam", xx + 2.147 * s, 3.012, tm, .149, .136, length + .32);
                const cnt = Math.ceil(length / .314);
                for (let j = 0; j <= cnt; j++) {
                  const a = tm + length * (j / cnt - .5);
                  L("head", [ xx, 4.212, a ], [ xx + 2.174 * s, 3.154, a ], .105, !0);
                }
              }
              B("head", xx, 4.223, tm, .225, .216, length + .433);
              let count = Math.max(2, Math.round(length / 2.778));
              for (let j = 0; j < count; j++) {
                const e = tm + length * ((j + .5) / count - .5), b = length / count;
                const door = 0 === j;
                B("beam", xx - 1.736 * f, door ? 1.28 : 1.765, e, .143, door ? 2.56 : 1.621, .72 * b);
                B(door ? "boards" : "dark", xx - 1.803 * f, door ? 1.188 : 1.768, e, .075, door ? 2.351 : 1.412, .623 * b);
                for (let k = -4; k <= 4; k++) B("pine", xx - 1.857 * f, door ? 1.19 : 1.751, e + k * b * .068, .058, door ? 2.338 : 1.482, .042);
                if (!door) for (let h of [ 1.481, 1.986 ]) B("beam", xx - 1.888 * f, h, e, .054, .061, .681 * b);
              }
            }
            if (W > 25 && length > 8) {
              const x = .176 * W * (id % 2 == 1 ? -1 : 1);
              tree(X + x, Z - tm, 7.14 + 1.982 * rand(), "temple");
              trunk20(X + x, Z - tm, .462, .462);
              for (const f of ss) {
                S("step", x + .816 * f, .104, tm, .148, .227, 1.729);
                S("step", x, .104, tm + .816 * f, 1.576, .226, .149);
              }
            }
          }
        }
        if (0 === id) {
          finish();
          wind33.zhang = G.children.slice(wind33.birth);
        }
      }
      seed = before;
    }();
    adding22 = !1;
    finish();
    !function() {
      const save = seed;
      seed = 74876;
      const wall = (x, X, z, h = 2.75) => {
        const m = (x + X) / 2, W = X - x;
        panelBox("masonry", m, .5 * h, z, W, h, .44, 0, 4.4, .86 + .2 * rand());
        panelBox("old", m, .295, z, W + .04, .59, .51, 0, 3.5);
        cube("stone", m, .627, z, W + .064, .077, .532);
        cube("head", m, h + .067, z, W + .052, .14, .564);
        cube("slate", m, h + .199, z, W + .18, .117, .76);
        for (let i = 0; i < W - .18; i += .211) cube("head", x + .107 + i, h + .256, z, .086, .071, .81);
        solid(m, z, W, .62);
      };
      function rail(x, z, s) {
        const r = 1.73, center = z + s * r * .5;
        panelBox("old", x, .23, center, .406, .46, r, 0, 1.84);
        cube("stone", x, .48, center, .44, .106, 1.77);
        for (let j = 0; j < 6; j++) {
          const Z = z + s * (.14 + .285 * j);
          cube("masonry", x, .684, Z, .254, .307, .117);
          cube("masonry", x, .99, Z, .254, .307, .117);
        }
        for (let y of [ .84, 1.17 ]) cube("old", x, y, center, .313, .089, r);
        cube("stone", x, 1.26, center, .406, .093, r);
        cube("masonry", x, .69, z + s * r, .428, 1.38, .46);
        cube("step", x, 1.39, z + s * r, .54, .101, .526);
        cube("head", x, 1.49, z + s * r, .407, .131, .42);
        solid(x, center, .47, 2.14);
      }
      function gate(a, b, z, s, x) {
        const H = 3.28 + .22 * rand();
        wall(a, x - 2.085 - .05, z, H - .63);
        wall(x + 2.085 + .05, b, z, H - .63);
        const q = (m, u, y, v, W, h, d, t = 1) => cube(m, x + u, y, z + s * v, W, h, d, 0, 0, t);
        for (const f of [ -1, 1 ]) {
          panelBox("masonry", x + 1.61 * f, H / 2, z, .949, H, 1.382, 0, 3.6);
          panelBox("old", x + 1.61 * f, .35, z, .99, .7, 1.43, 0, 2.3);
          q("stone", 1.61 * f, .748, 0, 1.025, .09, 1.492);
          for (let i = 0; i < 4; i++) q("step", 1.61 * f, H - .418 + .102 * i, .687, .99 + .093 * i, .101, .1 + .116 * i);
          q("beam", 1.07 * f, 1.656, .051, .206, 2.78, .29);
          q("stone", 1.08 * f, .361, .237, .276, .63, .658);
          for (let j = 0; j < 6; j++) q("boards", f * (j + .5) * .159, 1.59, -.087, .155, 2.54, .12, .75 + .26 * rand());
          for (let y of [ .6, 2.627 ]) q("walnut", .48 * f, y, .006, .95, .105, .078);
          q("iron", .191 * f, 1.55, .012, .165, .225, .053);
          bead("bronze", x + .191 * f, 1.558, z + .071 * s, .074, .083, .036);
          q("walnut", 1.73 * f, H + .124, 0, .31, .39, 1.92);
          rail(x + 1.955 * f, z + .718 * s, s);
        }
        q("dark", 0, 1.534, -.269, 2.31, 2.962, .18);
        q("beam", 0, 2.958, 0, 2.34, .239, .88);
        q("boards", 0, 3.142, .026, 2.36, .188, .67);
        for (let i = 0; i < 3; i++) q(1 === i ? "stone" : "step", 0, .065 + .128 * i, 1.25 - .331 * i, 2.74 - .24 * i, .13, .386);
        q("stone", 0, .19, .278, 2.28, .38, .653);
        q("beam", 0, H - .025, 0, 4.56, .163, 2.02);
        for (let f of [ -1, 1 ]) {
          for (let j = 0; j < 10; j++) q("slate", 0, H + .097 + .043 * j, f * (1.048 - .108 * j), 4.56, .117, .14);
          for (let i = -12; i <= 12; i++) beam("head", [ x + .181 * i, H + .565, z ], [ x + .181 * i, H + .171, z + 1.16 * f ], .093, !0);
        }
        q("head", 0, H + .6, 0, 4.73, .194, .18);
        q("slate", 0, H + .742, 0, 4.81, .09, .26);
        solid(x, z, 4.18, 1.54);
        solid(x, z + 1.12 * s, 2.8, .81);
      }
      bld(-56, -28.72, 15, 4.54, 0, 3.05, 2, !0);
      gate(137.5, 168.5, -16.27, 1, 158.56);
      wall(192.6, 206.3, -14.58, 2.56);
      gate(157.2, 186.4, -3.59, -1, 165.36);
      wall(248.1, 262.8, -5.19, 2.77);
      gate(289.2, 317.5, -3.47, -1, 300.6);
      wall(320.6, 337, -5.2, 2.48);
      wall(328.55, 337, -16.47, 2.67);
      for (let [x, z, w, a] of [ [ 150, -33, 23, 0 ], [ 182, -32, 23, 0 ], [ 201, -30, 11, 0 ], [ 172, 10, 26, Math.PI ], [ 304, 9.4, 24, Math.PI ], [ -337, 7, 16, Math.PI ], [ -280, -36, 24, 0 ] ]) bld(x, z, w, 4.35, a, 3.51 + .44 * rand(), rand() < .57 ? 1 : 3, !1);
      for (const [x, z, h] of [ [ -61, -22.4, 7.28 ], [ -90, -29.1, 8.1 ], [ -338, .8, 7.28 ], [ -260, -32, 9.42 ], [ -144, -30, 8.44 ], [ -181, 3, 8.81 ], [ 150, -23.6, 8.36 ], [ 185, 3, 8.94 ], [ 201, -21.6, 6.97 ], [ 251, 6.9, 8.04 ], [ 280, -31.4, 9.3 ], [ 311, 1.6, 8.81 ], [ 334, -24.6, 8.36 ] ]) {
        tree(x, z, h);
        trunk20(x, z, .44, .44);
      }
      seed = save;
    }();
    !function() {
      const seed0 = seed;
      seed = 79198;
      locust24(-60.7, -66.5, 10.43, .76);
      !function(x, z) {
        collect20(-81, z, "柏");
        let F = frame23(-81, 0, z);
        F.beam("bark20", 0, 0, 0, .113, .919 * 10.83, .032, .447, !1);
        for (let k = 0; k < 18; k++) {
          let t = 2.4 * k, r = 1.364 * (1 - k / 19) + .437, y = 10.83 * (.227 + .039 * k);
          let u = r * Math.cos(t), v = r * Math.sin(t);
          F.beam("shade", 0, y - .297, 0, u, y + .18, v, .107, !1);
          for (let j = 0; j < 31; j++) {
            let a = 2.3995 * j, s = .313 + .73 * rand();
            F.put("leaf", "pineNeedles33", .76 * u + s * Math.sin(a), y + .245 + 1.146 * rand(), .76 * v + s * Math.cos(a), .88, 1.59, .911, .671 + .341 * rand(), .65 + rand(), a);
          }
        }
        release20();
        trunk20(-81, z, .61, .61);
      }(0, -91.56);
      const F = frame23(-60.4, 0, -44.63);
      for (let j = 0; j < 21; j++) {
        let t = j * Math.PI * 2 / 21;
        for (let k = 0; k < 3; k++) {
          let b = t + k % 2 * Math.PI / 21;
          F.box(2 === k ? "stone" : "old", .809 * Math.sin(b), .103 + .206 * k, .809 * Math.cos(b), .228, .202, 2 === k ? .296 : .236, .897 + .111 * Math.sin(7 * t), 0, b);
        }
      }
      bowl32(F.pt(0, .084, 0), .728);
      for (let s of [ -1, 1 ]) F.box("raw23", 1.04 * s, .98, 0, .137, 1.96, .155);
      F.beam("post23", -1.249, 1.742, 0, 1.32, 1.742, 0, .174, !1);
      for (let k = -6; k <= 6; k++) F.put("bar", "twine24", .045 * k, 1.742, 0, .233, .042, .226, 1, 0, 0, .5 * Math.PI);
      F.beam("twine24", 0, 1.742, .103, 0, .111, .103, .029, !1);
      F.beam("post23", 1.219, 1.731, 0, 1.219, 1.429, .139, .066, !0);
      F.beam("raw23", 1.224, 1.422, .138, 1.497, 1.422, .138, .061, !1);
      solid(-60.4, -44.63, 2.803, 1.951);
      const Q = frame23(-82, 0, -65.51);
      for (let s of [ -1, 1 ]) {
        Q.box("step", 1.09 * s, .245, 0, .411, .49, .766);
        Q.box("post23", 1.09 * s, 1.692, 0, .197, 2.941, .241);
        Q.beam("beam", 1.09 * s, 2.13, 0, .514 * s, 2.914, 0, .123);
        Q.beam("raw23", 1.09 * s, .124, -.88, 1.09 * s, 1.769, 0, .124);
        Q.beam("raw23", 1.09 * s, .124, .88, 1.09 * s, 1.769, 0, .124);
      }
      Q.box("beam", 0, 3.025, 0, 2.826, .267, .281);
      Q.put("bar", "iron", 0, 2.701, 0, .087, .659, .087);
      const g = new T.LatheGeometry([ [ .626, 0 ], [ .647, .044 ], [ .567, .133 ], [ .454, .89 ], [ .417, 1.061 ], [ .298, 1.203 ], [ .071, 1.273 ], [ 0, 1.289 ], [ 0, 1.246 ], [ .242, 1.164 ], [ .359, 1.046 ], [ .508, .157 ], [ .541, 0 ], [ .626, 0 ] ].map(v => new T.Vector2(...v)), 48);
      g.translate(-82, 1.084, -65.51);
      batchGeom(g, "bell18");
      for (let [y, r] of [ [ 1.171, .599 ], [ 1.218, .574 ], [ 1.973, .454 ], [ 2.12, .429 ] ]) {
        let ring = new T.TorusGeometry(r, .023, 7, 44);
        ring.rotateX(Math.PI / 2);
        ring.translate(-82, y, -65.51);
        batchGeom(ring, "rim18");
      }
      solid(-82, -65.51, 2.723, 1.743);
      seed = seed0;
    }();
    finish();
    !function() {
      palette23("roof24", "bakedTile24", 9013120, .84, .859);
      !function() {
        const seed0 = seed, rng0 = rng23;
        const {put: put, emit: emit, block: block} = batch24();
        const counts = [ 0, 0, 0, 0 ], extra = [];
        let id = 0;
        for (let [X, Z, W, D, zone, roll, role] of plots24) {
          const key = id++;
          homes34.plot = key;
          seed = roll;
          block(X, Z, key);
          counts[zone]++;
          const s = "liHouse" === role || "changHouse" === role ? -1 : 1;
          const phi = s < 0 ? Math.PI : 0;
          const rot = (x, z) => [ X + x * s, Z + z * s ];
          const P = (m, x, y, z, w, h, d, ang = 0, c = 1, tex = 0, tilt = 0, detail = !1) => put(m, X + x * s, y, Z + z * s, w, h, d, phi + ang, c, tex, tilt, detail);
          const B = (m, x, y, z, w, h, d, c = 1, detail = !0) => P(m, x, y, z, w, h, d, 0, c, 1, 0, detail);
          const lock = (x, z, w, d) => solid(...rot(x, z), w, d);
          let rich = !!role || rand() < [ .24, .32, .25, .23 ][zone];
          const frontage = rand(), lime = rich ? "masonry" : frontage < .48 ? "loess" : frontage < .66 ? "old" : "ochre";
          const wo = rich ? "post23" : "raw23", brown = rich && rand() < .55 ? "darkred23" : wo;
          const frame = frame23(X, 0, Z, phi);
          const north = .5 * -D + .62, south = .5 * D - .51, left = .5 * -W + .54, right = .5 * W - .54;
          const hh = 3.12 + .733 * rand() + (role ? .21 : 0), h = rich ? 2.74 + .3 * rand() : 2.166 + .49 * rand(), hall = role ? 5.66 : 4.11 + .6 * rand(), front = north + hall;
          const shade = .912 + .168 * rand();
          const deep = role || D >= 19.7;
          rand();
          const roof = (x, z, w, d, H, dir = 0, grey = 1, fancy = !1) => {
            let a = dir * Math.PI / 2, rise = d * (rich ? .244 : .215) * (role ? 1 : .76 + (roll + 7 * dir) % 13 * .037), len = d / 2 + .454, pitch = Math.atan2(rise, len);
            for (let k of [ -1, 1 ]) {
              let t = k * len / 2;
              P("roof24", x + Math.sin(a) * t, H + .5 * rise + .021, z + Math.cos(a) * t, w + .324, .151, Math.hypot(len, rise) + .022, a, grey, 2, pitch * k);
              P("post23", x + 2 * Math.sin(a) * t, H - .089, z + 2 * Math.cos(a) * t, w + .31, .118, .134, a, .796, 1, 0, !0);
            }
            P("head", x, H + rise + .132, z, w + .533, .182, .26, a, grey);
            for (let k of [ 0, 1, 2 ]) P(lime, x, H + rise * (k + .5) / 3 - .093, z, w - .01, rise / 3 + .018, d * (1 - (k + .17) / 3), a, .789);
            if (fancy) for (let g of [ -1, 1 ]) {
              let u = g * w * .49;
              for (let k of [ -1, 1 ]) {
                let v = k * len * .5;
                P("rim23", x + Math.cos(a) * u + Math.sin(a) * v, H + .5 * rise + .151, z - Math.sin(a) * u + Math.cos(a) * v, .204, .139, Math.hypot(len, rise) + .09, a, grey, 2, pitch * k, !0);
              }
            }
          };
          function perimeter(x, z, w, d, H, material) {
            P(material, x, .5 * H, z, w, H, d, 0, shade);
            P("old", x, .36, z, w + .026, .725, d + .026, 0, .784);
            P("head", x, H + .079, z, w + .138, .158, d + .138, 0, .911);
            lock(x, z, w, d);
          }
          function frontWall(l, r) {
            r <= l || perimeter((l + r) / 2, south, r - l, .386, h, lime);
          }
          const a0 = (1 === zone ? -1 : 1) * (rand() < .23 ? -1 : 1);
          const gx = role ? 0 : a0 * Math.min(.225 * W, Math.max(.31, W * (.098 + .111 * rand())));
          const opening = rich ? 1.906 : 1.698;
          homes34.gates.push({
            id: key,
            x: X + gx * s,
            z: Z + south * s,
            s: s,
            gx: gx,
            X: X,
            Z: Z,
            role: role,
            opening: opening,
            front: front,
            south: south,
            wood: wo,
            roll: roll
          });
          frontWall(left - .14, gx - .5 * opening);
          frontWall(gx + .5 * opening, right + .14);
          const gt = Math.max(h + .25, 2.827);
          for (let k of [ -1, 1 ]) {
            const u = gx + k * (.5 * opening + .096);
            B("masonry", u, .49 * gt, south, .406, gt, .68, .98, !1);
            P("dressed23", u, .217, south + .04, .48, .434, .803);
            B(brown, u - .211 * k, 1.328, south + .074, .131, 2.47, .149, .94);
            lock(u - .134 * k, south - .412, .415, 1.499);
            if (role) {
              frame.put("sock23", "dressed23", u, .217, south, .771, .546, .851, .945);
              frame.put("ogee23", brown, u - .14 * k, 2.553, south + .46, .832, .866, .65, 1, 0, k < 0 ? 0 : Math.PI);
            }
          }
          B(brown, gx, 2.465, south, opening + .592, .24, .497, .86, !1);
          B("masonry", gx, .5 * (gt + 2.54), south, opening + .182, gt - 2.526, .48, .91, !1);
          P("stone", gx, .03, south + .19, opening + .27, .125, .714);
          if (role) roof23(...rot(gx, south), gt + .514, gt, .697, .825, opening + 1.071, phi, "entry"); else {
            for (let k of [ -1, 1 ]) P("roof24", gx, gt + .124, south + .326 * k, opening + .94, .12, .749, 0, .97, 2, .393 * k);
            P("rim23", gx, gt + .369, south, opening + .98, .142, .197);
          }
          for (let k of [ -1, 1 ]) perimeter(k * right, (front + south) / 2, .278, south - front, h - .13, lime);
          const wings = deep ? 2 : 1;
          for (let k of 2 === wings ? [ -1, 1 ] : [ a0 ]) {
            const width = (W > 17 ? 3.435 : 2.896) + .26 * rand(), length = south - front - 4.74 - .55 * rand();
            if (length < 4.03) continue;
            const x = k * (right - .19 - .5 * width), z = front + 1.34 + .5 * length;
            const v = k * (right - .187 - width), h1 = hh - .42;
            lock(x, z, width, length);
            roof(x, z, length, width, h1, 1, .81 + .2 * rand(), !!role);
            recordHome34(...rot(x, z), length, width, h1, phi - k * Math.PI * .5, lime, wo, "wing", 0, 1.41, roll + k, solids[solids.length - 1]);
            role && P("step", v - .39 * k, .058, z, .724, .121, length + .154);
          }
          const wide = right - left, mid = .5 * (north + front);
          if (role) {
            const j = {
              key: key,
              role: role,
              X: X,
              Z: Z,
              W: W,
              D: D,
              gx: gx,
              south: south,
              north: north,
              front: front,
              left: left,
              right: right,
              hh: hh,
              wide: wide,
              mid: mid,
              hall: hall,
              s: s,
              phi: phi,
              zone: zone
            };
            samples24.push(j);
            sample24(j);
          } else {
            lock(0, mid, wide, hall);
            roof(0, mid, wide, hall, hh, 0, .91 + .27 * rand(), rich);
            recordHome34(...rot(0, mid), wide, hall, hh, phi, lime, wo, "main", 0, 1.73, roll, solids[solids.length - 1]);
            if (rich || rand() < .23) {
              let hx = 1.58 * a0, v = south - 2.465;
              P("old", hx, .893, v, 3.02, 1.786, .302);
              P("head", hx, 1.844, v, 3.254, .157, .473);
              lock(hx, v, 3.12, .33);
            }
            if (rand() < .3 && D > 19.1) {
              const x = 1.78 * (gx > 0 ? -1 : 1), z = front + .42 * (south - front);
              tree(...rot(x, z), 5.32 + 1.74 * rand(), "yard");
              trunk20(...rot(x, z), .357, .36);
            }
          }
          if (!role) {
            const kind = roll % 11, older = rich || 6 === kind, dark = older ? "post23" : "raw23";
            const pal = 0 === zone ? "dressed23" : 1 === zone ? "rim23" : "old";
            const brick = (x, y, z, w, h, d, t = .87) => P(pal, x, y, z, w, h, d, 0, t, 0, 0, !0);
            if (older) {
              for (let k of [ -1, 1 ]) {
                let p = gx + k * (.5 * opening + .113);
                brick(p, .471, south + .164, .527, .086, .681, 1.04);
                brick(p, .558, south + .125, .444, .086, .494, .889);
                brick(p, gt - .139, south + .116, .534, .128, .71, .982);
                brick(p, gt - .027, south + .163, .64, .107, .748, 1.01);
                B(dark, p - .167 * k, 2.292, south + .241, .138, .153, .262, .721);
              }
              B(dark, gx, gt - .149, south + .294, opening - .28, .218, .081, .811);
              for (let k = 0; k < 7; k++) brick(gx + .241 * (k - 3), gt + .014, south + .413, .135, .092, .267, .921);
            } else {
              for (let k = -2; k <= 2; k++) B(dark, gx + .427 * k, gt - .027, south + .354, .089, .113, .633, .714);
              kind % 3 == 0 && brick(gx, 2.68, south + .251, .83, .201, .076);
            }
            if (older || 3 === kind) {
              const u = (gx > 0 ? -1 : 1) * (.5 * W - 2.86);
              for (let j of [ -1, 1 ]) {
                brick(u + .862 * j, 1.315, south + .197, .094, 1.077, .092);
                brick(u, 1.313 + .505 * j, south + .21, 1.807, .089, .105, 1.07);
              }
              brick(u, 1.31, south + .201, 1.647, .927, .044, .213);
              let type = kind % 3;
              for (let k = -3; k <= 3; k++) brick(u + .218 * k, 1.31, south + .239, .058, .946, .084, .975);
              for (let v of [ -1, 1 ]) brick(u, 1.314 + v * (1 === type ? .206 : .335), south + .236, 1.677, .051, .08, 1.084);
            }
            if (kind % 3 == 0 || older) {
              let x0 = (roll % 2 ? 1 : -1) * (.5 * wide - .987), z0 = north + .363 * hall;
              let h0 = hh + hall * (rich ? .244 : .215), H = .61 + kind % 4 * .126;
              P("old", x0, h0 + (H - .67) / 2, z0, .456, H + .67, .446, 0, .836);
              P("head", x0, h0 + H, z0, .55, .14, .523, 0, .819);
              P("old", x0, h0 + H + .194, z0, .351, .353, .35, 0, .596);
              P("rim23", x0, h0 + H + .38, z0, .406, .071, .411, 0, .413);
            }
          }
          extra.push([ X, Z, s, front, south, gx, role ]);
        }
        emit();
        seed = seed0;
        rng23 = rng0;
      }();
      !function() {
        measure24(5.01, 1.03, 12.365, .061, .941);
        place23("pick24", "raw23", 5.063, 1.031, 12.109, -.043);
        place23("flask24", "tarnish24", 8.139, 1.032, 12.426, .441, .69, .68, .699);
        const f = frame23(-5.08, 1.03, 11.89, 0);
        for (let k = 0; k < 3; k++) f.put("bobbin23", "ash23", -.118 * k, 0, -.029, .105, .164, .105, .87);
      }();
      outdoors24();
    }();
    finish();
  }
  !function() {
    const N = 4e3, heights = new Uint16Array(4480 * N);
    const pt = (v, off) => Math.floor(4 * (v + off));
    const stamp = (l, r, n, s, y) => {
      if (y < .39 || r < -500 || l >= 500 || s < -760 || n >= 360) return;
      let u = Math.max(0, pt(l, 500)), v = Math.min(N - 1, pt(r, 500));
      let first = Math.max(0, pt(n, 760)) * N, last = Math.min(4479, pt(s, 760)) * N;
      let h = Math.ceil(100 * y);
      for (let row = first; row <= last; row += N) for (let j = row + u; j <= row + v; j++) heights[j] < h && (heights[j] = h);
    };
    const m = new T.Matrix4, box = new T.Box3;
    G.updateMatrixWorld(!0);
    for (const o of G.children) {
      if (!o.isMesh) continue;
      const g = o.geometry;
      if (o.isInstancedMesh) {
        g.boundingBox || g.computeBoundingBox();
        for (let i = 0; i < o.count; i++) {
          o.getMatrixAt(i, m);
          m.premultiply(o.matrixWorld);
          box.copy(g.boundingBox).applyMatrix4(m);
          stamp(box.min.x, box.max.x, box.min.z, box.max.z, box.max.y);
        }
      } else {
        const a = g.attributes.position.array, idx = g.index?.array, count = idx ? idx.length : a.length / 3;
        const e = o.matrixWorld.elements;
        const local = 1 === e[0] && 1 === e[5] && 1 === e[10] && 0 === e[12] && 0 === e[13] && 0 === e[14];
        const v = new T.Vector3;
        for (let i = 0; i < count; i += 3) {
          const j = 3 * (idx ? idx[i] : i), k = 3 * (idx ? idx[i + 1] : i + 1), t = 3 * (idx ? idx[i + 2] : i + 2);
          if (local) stamp(Math.min(a[j], a[k], a[t]), Math.max(a[j], a[k], a[t]), Math.min(a[j + 2], a[k + 2], a[t + 2]), Math.max(a[j + 2], a[k + 2], a[t + 2]), Math.max(a[j + 1], a[k + 1], a[t + 1])); else {
            box.makeEmpty();
            for (let f of [ j, k, t ]) box.expandByPoint(v.fromArray(a, f).applyMatrix4(o.matrixWorld));
            stamp(box.min.x, box.max.x, box.min.z, box.max.z, box.max.y);
          }
        }
      }
    }
    const free = (l, r, n, s, bottom) => {
      const u = pt(l - .16, 500), v = pt(r + .16, 500), first = pt(n - .16, 760) * N, last = pt(s + .16, 760) * N;
      const margin = Math.max(0, Math.floor(100 * (bottom - .21)));
      if (u < 0 || v >= N || first < 0 || last >= 4480 * N) return !1;
      for (let i = first; i <= last; i += N) for (let j = i + u; j <= i + v; j++) if (heights[j] > margin) return !1;
      return !0;
    };
    const protectedLane = (x, z) => !!(newRoad24(x, z, 1, 1, !0) || Math.abs(x - mainX16(z)) < 4.28) || Math.abs(x + 288) < 4 && z >= -15 || Math.abs(x + 198) < 4 && z >= -133 && z <= -12 || x < -196 && Math.abs(z + 132) < 4 || x > 7 && Math.abs(z + Math.min(8.8, .313 * (x - 7))) < 4.1 || x < -7 && Math.abs(z + Math.min(14, .48 * Math.max(0, -x - 9.5))) < 4.1 || !!arms16.some(([a, b, u, v, w]) => u * (x - a) >= 0 && Math.abs(z - b - (x - a) * u * v) < w + .91) || x > -20 && x < 20 && z > 10 && z < 32 || x > 35 && x < 65 && z < -488 && z > -535 || x < -35 && x > -107 && z > -115 && z < -18 || x > 288 && x < 327 && z > -119 && z < -14;
    const accepted = [], report = [];
    for (const t of forest20) {
      const {x: x, z: z, kind: kind, items: items, base: base} = t;
      let l = 1e4, r = -1e4, n = 1e4, s = -1e4, b = 1e4;
      for (const it of items) {
        const geo20 = geo[it.shape];
        geo20.boundingBox || geo20.computeBoundingBox();
        box.copy(geo20.boundingBox).applyMatrix4(it.m);
        it.l = box.min.x - x;
        it.r = box.max.x - x;
        it.n = box.min.z - z;
        it.s = box.max.z - z;
        it.b = box.min.y;
        l = Math.min(l, it.l);
        r = Math.max(r, it.r);
        n = Math.min(n, it.n);
        s = Math.max(s, it.s);
        b = Math.min(b, it.b);
      }
      function blocked(X, Z, w) {
        const pad = "street" === kind ? .91 : "sapling" === kind ? .12 : .28;
        if (!free(X - pad, X + pad, Z - pad, Z + pad, 0)) return "base";
        if (free(X + l * w, X + r * w, Z + n * w, Z + s * w, b)) return "";
        for (const obj of items) if (!free(X + obj.l * w, X + obj.r * w, Z + obj.n * w, Z + obj.s * w, obj.b)) return obj.shape;
        return "";
      }
      const original = blocked(x, z, 1);
      let result = original || newRoad24(x, z, .3, .3, !0) ? null : [ x, z, 1 ];
      const radii = "street" === kind ? [ 0, 1.25, 2.25, 3.5, 4.75, 6.1 ] : "yard" === kind ? [ 0, .55, 1.12 ] : [ 0 ];
      outer: if (!result) for (const widths of [ [ 1, .89, .79 ], [ .68, .57 ], [ .48, .41 ] ]) for (let radius of radii) {
        const count = 0 === radius ? 1 : Math.ceil(6 * radius);
        for (let j = 0; j < count; j++) {
          const X = x + Math.cos(2 * j * Math.PI / count) * radius, Z = z + Math.sin(2 * j * Math.PI / count) * radius;
          if (!(newRoad24(X, Z, .32, .32, !0) || radius > 0 && (protectedLane(X, Z) || accepted.some(([a, b]) => (a - X) ** 2 + (b - Z) ** 2 < 10)))) for (const width of widths) if (!(width < .56 && "street" === kind || blocked(X, Z, width))) {
            result = [ X, Z, width ];
            break outer;
          }
        }
      }
      if (result) {
        const [X, Z, w] = result;
        accepted.push([ X, Z ]);
        if (base) {
          const dx = X - x, dz = Z - z;
          base[0] += dx;
          base[1] += dx;
          base[2] += dz;
          base[3] += dz;
        }
        for (const obj of items) {
          const e = obj.m.elements;
          for (let j of [ 0, 2, 4, 6, 8, 10 ]) e[j] *= w;
          e[12] = X + (e[12] - x) * w;
          e[14] = Z + (e[14] - z) * w;
          (groups[obj.shape + " " + obj.mat] ??= []).push([ obj.m, obj.tint ]);
        }
        treeDetail33(X, Z, kind, items);
      } else {
        if (base) {
          const pos = solids.indexOf(base);
          pos >= 0 && solids.splice(pos, 1);
        }
        if (t.orient) {
          const pos = oriented14.indexOf(t.orient);
          pos >= 0 && oriented14.splice(pos, 1);
        }
      }
      report.push({
        x: x,
        z: z,
        kind: kind,
        original: original,
        result: result
      });
    }
    forest20.length = 0;
    const start = G.children.length;
    finish();
    for (let i = start; i < G.children.length; i++) G.children[i].userData.plant20 = !0;
    updateGround20?.();
  }();
  if (cross14) {
    !function() {
      const A = homes34.all = homes34.all.filter(q => "street" !== q.kind || oriented14.includes(q.ob));
      const omit = new Set(A.map(q => q.ob));
      for (let ar of [ solids, oriented14 ]) {
        let j = 0;
        for (const item of ar) omit.has(item) || (ar[j++] = item);
        ar.length = j;
      }
      const grids = new Map;
      const area = (x, z, w, d, v) => {
        for (let i = Math.floor((x - w) / 12); i <= Math.floor((x + w) / 12); i++) for (let j = Math.floor((z - d) / 12); j <= Math.floor((z + d) / 12); j++) {
          const k = 1097 * i + j;
          grids.has(k) || grids.set(k, []);
          grids.get(k).push(v);
        }
      };
      for (let p of solids) area((p[0] + p[1]) / 2, (p[2] + p[3]) / 2, .5 * (p[1] - p[0]) + .27, .5 * (p[3] - p[2]) + .27, p);
      for (let p of oriented14) area(p[0], p[1], p[4] + p[5], p[4] + p[5], p);
      for (let p of A) area(p.x, p.z, p.w + p.d, p.w + p.d, p);
      const free = (q, x, z) => {
        for (const b of grids.get(1097 * Math.floor(x / 12) + Math.floor(z / 12)) || []) if (b !== q) if (b.kind) {
          const [u, v] = local34(b, x, z);
          if (Math.abs(u) < .5 * b.w + .27 && Math.abs(v) < .5 * b.d + .33) return !1;
        } else if (4 === b.length) {
          if (x > b[0] - .25 && x < b[1] + .25 && z > b[2] - .25 && z < b[3] + .25) return !1;
        } else {
          const dx = x - b[0], dz = z - b[1];
          if (Math.abs(dx * b[2] - dz * b[3]) < b[4] + .04 && Math.abs(dx * b[3] + dz * b[2]) < b[5] + .04) return !1;
        }
        return !0;
      };
      for (let q of A) {
        const end = .5 * q.w - .5 * q.W - .37;
        let best = -1e3, v = q.u, turn = 0;
        const orig = [ q.a, q.c, q.s ];
        for (const r of "street" === q.kind ? [ 0, 1 ] : [ 0 ]) {
          q.c = orig[1] * (r ? -1 : 1);
          q.s = orig[2] * (r ? -1 : 1);
          for (const u of [ q.u, 0, ...Array.from({
            length: 23
          }, (_, i) => (i - 11) * end / 11) ]) {
            if (Math.abs(u) > end + .001) continue;
            let score = 21 * -r - .73 * Math.abs(u - q.u);
            for (const L of [ -1.37, -.66, 0, .5, .95, 1.5, 2.2 ]) {
              free(q, ...rel34(q, u, L + .5 * q.d)) || (score -= L < 1 ? 130 : L < 1.6 ? 13 : 1);
              if (L >= 0) for (let n of [ -.19, .19 ]) free(q, ...rel34(q, u + n, L + .5 * q.d)) || (score -= L < 1 ? 26 : 1);
            }
            if (score > best) {
              best = score;
              v = u;
              turn = r;
            }
          }
        }
        q.u = v;
        q.a = orig[0] + Math.PI * turn;
        q.c = Math.cos(q.a);
        q.s = Math.sin(q.a);
        q.reversed = !!turn;
        q.score = best;
        best < -80 && homes34.blocked.push(q.id);
      }
      const hold = seed;
      finish();
      const born = G.children.length;
      const buckets = homes34.buckets = new Map;
      for (let q of A) {
        const radius = .5 * q.w + .5 * q.d + 2.45;
        for (let i = Math.floor((q.x - radius) / 10); i <= Math.floor((q.x + radius) / 10); i++) for (let j = Math.floor((q.z - radius) / 10); j <= Math.floor((q.z + radius) / 10); j++) {
          const k = 197 * i + j;
          buckets.has(k) || buckets.set(k, []);
          buckets.get(k).push(q);
        }
        const {x: x, z: z, w: w, d: d, h: h, a: a, c: c, s: s, mat: mat, wood: wood, kind: kind, u: u, W: W, roll: roll} = q;
        const e = .5 * d, half = .5 * w, t = .278, wing = "wing" === kind, row = "street" === kind, tone = .81 + roll % 11 / 11 * .18, A = W / 2;
        const top = Math.min(h - .33, wing ? 2.16 : 2.36), B = (m, l, y, v, L, H, D, col = 1, r = 0) => {
          L < .003 || H < .003 || D < .003 || cube(m, x + c * l + s * v, y, z + c * v - s * l, L, H, D, a + r, 0, col);
        };
        const lock = (l, v, L, D, pad = .174) => {
          if (L <= 0 || D <= 0) return;
          const [X, Z] = rel34(q, l, v);
          oriented14.push([ X, Z, c, s, .5 * L + pad, .5 * D + pad ]);
        };
        const brick = (l, v, L, D, face = !1) => {
          if (L <= .003 || D <= .003) return;
          const high = wing ? .51 : .676;
          B(mat, l, (h + high) / 2, v, L, h - high, D, 1.09 * tone);
          B("old", l, .5 * high, v, L + .011, high, D + .019, .95 * tone);
          wing || B("step", l, high + .025, v, L + .034, .066, D + .042, .89);
          lock(l, v, L, D);
        };
        brick(0, t / 2 - e, w, t);
        for (let sign of [ -1, 1 ]) brick(sign * (half - t / 2), 0, t, d - 2 * t);
        B(wing ? "loess" : "step", 0, .033, 0, w - .14, .117, d - .13, .777);
        B("boards", 0, h - .072, 0, w - .09, .139, d - .04, .694);
        B("beam", 0, h - .187, 0, w - .29, .188, .23);
        const count = Math.max(2, Math.round(w / 1.51));
        for (let j = 0; j < count; j++) B(wood, (j + .5 - .5 * count) * w / count, h - .144, 0, .112, .135, d + .29, .84);
        const doorL = u - A, doorR = u + A;
        B(mat, u, .5 * (h + top), e - .5 * t, W, h - top, t, tone);
        const W1 = Math.min(wing ? 1.43 : 2.67, .206 * w), H = wing ? 1.041 : 1.29;
        const J = wing ? .918 : .934;
        for (let g of [ -1, 1 ]) {
          const start = g < 0 ? -half : doorR, stop = g < 0 ? doorL : half, L = stop - start, M = .5 * (stop + start);
          if (L < 1.48) brick(M, e - t / 2, L, t); else {
            const span = Math.min(W1, L - .61);
            for (let k of [ -1, 1 ]) brick(M + k * (span + L) / 4, e - t / 2, .5 * (L - span), t);
            B("old", M, .5 * J, e - .5 * t, span, J, t, tone);
            B(mat, M, .5 * (J + H + h), e - .5 * t, span, h - J - H, t, tone);
            B("step", M, J - .014, e - .114, span + .164, .116, .444, .902);
            B(wood, M, J + H - .02, e - .082, span + .102, .108, .244, .937);
            lock(M, e - .5 * t, span, t);
            const jj = roll % 3 == 0 && !wing;
            for (let r of [ -1, 1 ]) {
              B(wood, M + r * (span - .092) * .5, J + .5 * H, e - .062, .086, H, .156, .92);
              (!jj || r < 0) && B("pale", M + r * span * .247, J + .5 * H, e - .074, .478 * span, H - .091, .022, .655 + roll % 4 * .046);
            }
            const N = wing ? 6 : 10;
            for (let i = 1; i < N; i++) B(i % 3 ? wood : "beam", M + span * (i / N - .5), J + H / 2, e - .066, i === N / 2 ? .067 : .033, H - .067, .118, .91);
            for (let y of [ .115, .257, .772, .881 ]) B(wood, M, J + H * y, e - .069, span - .093, .035, .122, .916);
          }
          const label = u + g * (A - .044), face = e - .065;
          B("step", label, .167, face, .22, .35, .397);
          B(wood, label, .51 * top, face, .125, top, .195, .94);
          const ov = A - .149, v0 = e - .5 * ov - .063;
          const place = u + g * (A - .145);
          lock(place, v0, .08, ov, .147);
          doors34.flag = [ q, g ];
          for (let j = 0; j < 4; j++) B(j % 2 ? "boards" : wood, place, top / 2 + .083, v0 + ov * ((j + .5) / 4 - .5), .074, top - .23, .247 * ov, tone * (1 - j % 3 * .07));
          for (let hi of [ .336, .48 * top, top - .302 ]) {
            B("beam", place, hi, v0, .091, .086, ov, .95);
            B("iron", place - .056 * g, hi, v0 + .36 * ov, .026, .058, .252 * ov);
          }
          B("iron", place - .054 * g, 1.082, v0 - .284 * ov, .032, .151, .122);
          B("bronze", place - .088 * g, 1.092, v0 - .284 * ov, .057, .059, .056);
          place23("pull23", "iron23", x + c * (place - .063 * g) + s * (v0 - .239 * ov), 1.046, z + c * (v0 - .239 * ov) - s * (place - .063 * g), a - g * Math.PI / 2, .878, .83, .83, 1.05);
          for (let y of [ .323, top - .292 ]) B("bronze", place - .071 * g, y, v0 + .377 * ov, .023, .03, .031);
          doors34.flag = null;
        }
        B("beam", u, top + .024, e - .025, W + .293, .167, .256, .941);
        B(wood, u, .122, e - .072, W - .112, .09, .157, .92);
        B("step", u, .035, e + .18, W + .33, .114, .445, .84);
        wing || B("step", u, .02, e + .542, W + .171, .088, .318, .92);
        const side = u > 0 ? -1 : 1, bw = Math.min(half - .42, wing ? 1.88 : 2.82);
        const bx = side * (half - .32 - .5 * bw), bv = .393 - e;
        const wide = wing ? Math.min(1.23, .38 * d) : 1.73;
        if (!wing && half > 2.21) {
          B("old", bx, .356, bv + .5 * wide, bw, .531, wide, .85);
          B("pale", bx, .658, bv + .5 * wide, bw + .041, .079, wide + .035, .93);
          B("burlap", bx, .711, bv + .5 * wide, bw - .113, .037, wide - .083, .782);
        } else {
          B("boards", bx, .53, bv + .267, bw, .082, .458, .949);
          for (let k of [ -1, 1 ]) B(wood, bx + k * (.5 * bw - .164), .302, bv + .267, .126, .437, .301);
        }
        lock(bx, bv + (wing ? .267 : wide / 2), bw, wing ? .463 : wide);
        if (!wing && half > 3.08) {
          const cx = -side * (half - 1.27);
          B("boards", cx, .797, bv + .336, 1.435, .089, .663);
          for (const r of [ -1, 1 ]) for (const k of [ -1, 1 ]) B("beam", cx + .582 * r, .415, bv + .218 * k + .336, .08, .7, .08);
          B("beam", cx, .668, bv + .586, 1.324, .126, .073);
          B("pale", cx - .347 * side, .846, bv + .224, .3, .039, .179, .83);
          B("boards", cx, .452, bv + 1.056, .702, .065, .298);
          for (const r of [ -1, 1 ]) B("beam", cx + .257 * r, .258, bv + 1.056, .067, .346, .238);
          lock(cx, bv + .622, 1.438, 1.25);
        }
        const accent = [ "indigo24", "greenPrint23", "claret", "gingham23", "cream24" ][roll % 5];
        const furnish = (g, m, u, height, v, width, H = width, depth = width, tone = 1, r = 0) => {
          geo[g] && material[m] && place23(g, m, x + c * u + s * v, height, z + c * v - s * u, a + r, width, H, depth, tone);
        };
        const back = .302 - e;
        B("post23", 0, h - .258, back + .011, w - .522, .127, .162, .701);
        B("old", 0, .275, back, w - .528, .387, .084, .918);
        for (let k of [ -1, 1 ]) {
          const where = k * (half - .332);
          B(wood, where, (h - .19) / 2, back, .116, h - .199, .129, .81);
          B("old", where, .25, back, .165, .318, .186);
        }
        if (wing) {
          for (let n = 0; n < 2; n++) roll % 3 != 1 ? furnish("jar24", n ? "kilnRed23" : "kilnBlack23", bx + .791 * (.5 - n), .574, bv + .28, .421, .54 - .14 * n, .435, .861) : furnish("fold23", n ? accent : "cream24", bx, .571 + .114 * n, bv + .281, .959, .115, .368, .87, .095 * n);
          if (half > 2.28) {
            const cx = -side * (half - 1.044);
            B(wood, cx, .311, back + .311, 1.216, .447, .56, .792);
            B("boards", cx, .562, back + .311, 1.268, .068, .604, .905);
            B("iron", cx, .42, back + .604, .124, .223, .034);
            for (let k of [ -1, 1 ]) B("iron", cx + .415 * k, .591, back + .313, .041, .017, .618);
            lock(cx, back + .311, 1.252, .633);
          }
        } else {
          B("boards", bx, .578, bv + wide + .033, bw + .018, .115, .079, .734);
          B("iron", bx - side * (.5 * bw - .34), .304, bv + wide + .018, .39, .311, .04, .493);
          B("shade", bx - side * (.5 * bw - .34), .305, bv + wide + .051, .323, .247, .039);
          for (let j = 0; j < 12; j++) B("beam", bx, .7285, bv + .078 + j * (wide - .149) / 11, bw - .142, .005, .009, .75);
          const textiles = [ accent, "cream24", roll % 2 ? "indigo24" : "claret" ];
          for (let n = 0; n < 3; n++) furnish("fold23", textiles[n], bx + side * (.5 * bw - .531 + .013 * n), .745 + .121 * n, bv + .45 * wide, 1.113 + .018 * n, .127, .816, .969, 1.57 * -side + .03 * n);
          furnish("pillow23", roll % 2 ? "cream24" : "gingham23", bx + side * (.5 * bw - .558), 1.106, bv + .485 * wide, .783, .192, .426, 1.02, 1.574);
          if (half > 3.08) {
            const cx = -side * (half - 1.27);
            furnish("teapot23", "china", cx + .18 * side, .824, bv + .336, .897, .885, .88, .939, .76 * side);
            furnish("handle23", "cobalt", cx + .18 * side, .824, bv + .336, .897, .885, .88, .937, .76 * side);
            furnish("ricebowl", roll % 2 ? "china" : "blackpot", cx - .351 * side, .83, bv + .489, .163, .089, .167);
            const loc = cx + .282 * side;
            B(wood, loc, 1.639, back + .207, 1.781, .071, .358, .82);
            for (let n of [ -1, 1 ]) B(wood, loc + .669 * n, 1.552, back + .157, .097, .144, .227, .82);
            for (let n = 0; n < 3; n++) furnish("book23", 1 === n ? "cream24" : accent, loc + .338 * side, 1.678 + .048 * n, back + .219, .89, .985, .947, .935, .093 * n);
            roll % 3 != 1 && furnish("jar24", "kilnBlack23", loc - .329 * side, 1.675, back + .228, .427, .445, .427, .817);
            if (half > 4.11) {
              const vx = -side * (half - 2.682);
              B(wood, vx, .526, bv + .295, 1.272, .858, .557, .926);
              for (let k of [ -1, 1 ]) {
                B("boards", vx + .306 * k, .52, bv + .578, .564, .677, .042, .962);
                B("beam", vx + .306 * k, .52, bv + .611, .455, .564, .037, .955);
                B("bronze", vx + .083 * k, .55, bv + .642, .089, .142, .032, .85);
              }
              B("boards", vx, .962, bv + .293, 1.318, .074, .641);
              B("iron", vx, .56, bv + .666, .124, .047, .026);
              furnish("jar24", roll % 2 ? "kilnRed23" : "kilnBlack23", vx + .172, 1.001, bv + .316, .657, .623, .643, .938);
              lock(vx, bv + .312, 1.332, .65);
            }
          }
        }
        if (!wing && w > 12.38 && Math.abs(u) < .18 * w) {
          const cross = Math.min(3.07, half - 3.769), mid = .043, halfway = .795;
          for (let k of [ -1, 1 ]) {
            const where = k * cross;
            if (!(Math.abs(where - u) < 1.321)) {
              for (let f of [ -1, 1 ]) {
                let vl = f > 0 ? mid + halfway : .288 - e, vr = f > 0 ? e - .311 : mid - halfway;
                let d0 = vr - vl, v = .5 * (vl + vr);
                if (d0 < .225) continue;
                B(wood, where, 1.244, v, .118, 2.302, d0, .752);
                B("boards", where, 1.182, v, .139, 2.171, d0 - .109, .873);
                B("old", where, .212, v, .19, .244, d0 + .023, .801);
                let y = .89;
                B("beam", where, 1.336, mid + f * (halfway + .067), .195, 2.481, .13, .923);
                B(wood, where, 1.337, v + f * (.5 * d0 - .042), .179, 2.48, .086, .811);
                for (let h0 of [ y, 2.139 ]) B(wood, where, h0, v, .166, .086, d0 - .136, .92);
                if ((roll + f + k) % 3 != 0) {
                  B("pale", where, 1.513, v, .147, 1.148, d0 - .209, .493);
                  for (let j = 1; j < 4; j++) B(wood, where, 1.512, v + (d0 - .207) * (j / 4 - .5), .177, 1.169, .04, .91);
                  for (let y0 of [ 1.086, 1.884 ]) B(wood, where, y0, v, .182, .048, d0 - .158, .868);
                } else for (let j = -1; j <= 1; j++) B(wood, where, 1.241, v + j * (d0 - .241) * .265, .153, 2.09, .042, .914);
                lock(where, v, .206, d0);
              }
              B("beam", where, 2.43, 0, .236, .185, d - .29, .882);
              B("boards", where, .5 * (h + 2.321) - .107, 0, .09, h - 2.52, d - .578, .755);
              B(wood, where, h - .254, 0, .154, .137, d - .153, .887);
              for (let offset of [ -1, 1 ]) B(wood, where, 2.299, mid + .637 * offset, .186, .091, .233, .947);
            }
          }
        }
        if (!row && (!wing || w > 10.7 && roll % 3 == 0)) {
          const pos = .179 * (roll % 5 - 2), z0 = .696 - e, H = wing ? .703 : .851;
          const len = wing ? 1.364 : 1.758 + roll % 4 * .069;
          B("boards", pos, H - .046, z0, len, .094, .664, .96);
          for (let k of [ -1, 1 ]) {
            B("beam", pos, H - .184, z0 + .251 * k, len - .181, .165, .065, .88);
            B(wood, pos + k * (len / 2 - .181), H - .481, z0, .079, .059, .476, .946);
            for (let j of [ -1, 1 ]) B(wood, pos + k * (len / 2 - .181), H / 2 + .015, z0 + .213 * j, .097, H - .117, .091, .97);
          }
          B(wood, pos, .283, z0 - .172, len - .335, .067, .072, .76);
          lock(pos, z0, len, .69);
          if (roll % 4 == 0 || wing) {
            furnish("jar24", roll % 2 ? "kilnRed23" : "kilnBlack23", pos - .338, H + .002, z0, .591, .664, .591, .834);
            furnish("ricebowl", "china", pos + .281, H - .004, z0 + .089, .208, .113, .215, .954);
          } else {
            furnish("teapot23", "china", pos - .276, H - .003, z0, .933, .949, .927, .991, -.583);
            furnish("handle23", "cobalt", pos - .276, H - .003, z0, .933, .949, .927, .928, -.583);
            for (let k of [ 0, 1 ]) furnish("ricebowl", k % 2 ? "china" : "blackpot", pos + .061 + .188 * k, H - .004, z0 + .142 - .193 * k, .147, .087, .148, .957);
            for (let i = 0; i < 2; i++) furnish("book23", i ? accent : "cream24", pos + .561, H + .009 + .041 * i, z0 + .008, .87, 1.022, .878, .958, .05 * i - .046);
          }
          if (!wing) {
            const K = roll % 2 ? 1 : -1;
            for (let i = 0; i < (roll % 3 == 0 ? 2 : 1); i++) {
              let x0 = 1.546 * (i ? -K : K);
              B("boards", x0, .475, z0 + .493, .441, .071, .465, .913);
              for (let a of [ -1, 1 ]) for (let b of [ -1, 1 ]) B(wood, x0 + .158 * a, .27, z0 + .493 + .163 * b, .071, .366, .068, .866);
              for (let a of [ -1, 1 ]) B(wood, x0 + .157 * a, .197, z0 + .493, .054, .062, .304, .854);
              lock(x0, z0 + .493, .439, .452);
            }
          }
        }
      }
      !function(buckets) {
        const records = homes34.entries = [];
        homes34.entryRaw = [];
        for (const g of homes34.gates) {
          const q = {
            id: 1e4 + g.id,
            plot: g.id,
            kind: "gate",
            x: g.x,
            z: g.z,
            a: 1 === g.s ? 0 : Math.PI,
            c: g.s,
            s: 0,
            u: 0,
            w: g.opening + .87,
            d: 0,
            W: g.opening - .114,
            wood: g.wood,
            h: 2.35,
            roll: g.roll
          };
          records.push(q);
          for (let i = Math.floor((q.x - 3) / 10); i <= Math.floor((q.x + 3) / 10); i++) for (let j = Math.floor((q.z - 3) / 10); j <= Math.floor((q.z + 3) / 10); j++) {
            const key = 197 * i + j;
            buckets.has(key) || buckets.set(key, []);
            buckets.get(key).push(q);
          }
          const B = (m, u, y, v, w, h, d, t = 1) => {
            const [x, z] = rel34(q, u, v);
            cube(m, x, y, z, w, h, d, q.a, 0, t);
          };
          const p = q.W / 2 - .145, L = p - .004, frame = q.wood;
          B("boards", 0, .127, -.04, q.W - .115, .102, .19, .841);
          for (const k of [ -1, 1 ]) {
            B(frame, k * (p + .042), 1.212, -.055, .085, 2.308, .159, .891);
            B("step", k * (p + .097), .258, .167, .152, .302, .243, .832);
            const pivot = k * p;
            doors34.flag = [ q, k ];
            const tint = .751 + (g.roll + 11 * k) % 8 * .023;
            for (let i = 0; i < 5; i++) B(i % 2 ? "boards" : frame, pivot, 1.236, -.063 - (i + .5) * L / 5, .072, 2.207, L / 5 - .0027, tint + i % 3 * .02);
            for (let y of [ .361, 1.137, 2.116 ]) {
              B("beam", pivot + .059 * k, y, -.063 - L / 2, .077, .124, L - .013, .93);
              B("iron", pivot - .043 * k, y, -.092 - .22 * L, .015, .065, .51 * L, .726);
              for (let w of [ .06, .37, .85 ]) B("iron", pivot - .055 * k, y, -.063 - L * w, .027, .027, .031, .76);
            }
            B("iron", pivot - .049 * k, 1.189, -.063 - .813 * L, .031, .193, .128, .826);
            B("bronze", pivot - .079 * k, 1.215, -.063 - .813 * L, .064, .063, .063, .854);
            const [X, Z] = rel34(q, pivot - .083 * k, -.063 - .813 * L);
            place23("pull23", "iron23", X, 1.161, Z, q.a - k * Math.PI / 2, 1, .94, .97, 1.02);
            doors34.flag = null;
          }
        }
      }(buckets);
      for (const q of doors34.showcase) for (let i = Math.floor((q.x - 3) / 10); i <= Math.floor((q.x + 3) / 10); i++) for (let j = Math.floor((q.z - 3) / 10); j <= Math.floor((q.z + 3) / 10); j++) {
        const k = 197 * i + j;
        buckets.has(k) || buckets.set(k, []);
        buckets.get(k).push(q);
      }
      doors34.furnishing = !0;
      finish();
      doors34.furnishing = !1;
      for (const obj of G.children.slice(born)) {
        obj.userData.rooms34 = !0;
        metric34(obj);
      }
      seed = hold;
    }();
    poplar35.footprint(solid);
    partition23();
    init33();
    poplar35.build(T, wscene, tx, wind33, swayMat33);
  }
}

let onTower = !1, timeIndex = 1;

const inPhoto = !1;

let lastStreet = null, lastSpotIndex = 0, lastLabel = "";

const footY = cross14 ? 4.012 : 6.99;

const phases = [ [ "晨光", 49, 30, 31, 16766368, 4.48, 15523791, 12423794, 1.94, 15654091, .0095, [ .29, .46, .67 ], [ 1, .755, .49 ] ], [ "午后", -57, 49, 40, 16770493, 4.28, 13361147, 11902081, 1.87, 15785926, .00685, [ .152, .334, .57 ], [ .98, .816, .619 ] ], [ "斜阳", -54, 13, 53, 16755050, 5.98, 11913454, 12355698, 1.39, 15578508, .0091, [ .201, .266, .432 ], [ 1, .535, .268 ] ] ];

function daylight(n) {
  timeIndex = n;
  let [title, x, y, z, warm, intensity, c, g, fill, fog, density, zen, horizon] = phases[n];
  let u = wscene.children.find(o => o.material?.uniforms?.mist).material.uniforms;
  u.sunSky.value.set(...zen);
  u.sunLine.value.set(...horizon);
  u.dir.value.set(x, y, z).normalize();
  sun.color.set(warm);
  sun.intensity = intensity;
  sky.color.set(c);
  sky.groundColor.set(g);
  sky.intensity = fill;
  wscene.fog.color.set(fog);
  wscene.fog.density = density;
  $("sunTime").textContent = title + "　◷";
  $("sunTime").title = "下一时段 · " + phases[(n + 1) % 3][0];
  sunAt(px, pz);
  dirty = !0;
}

function circuit(x, z) {
  return cross14 ? Math.max(Math.abs(x), Math.abs(z)) < 3.687 && Math.max(Math.abs(x), Math.abs(z)) > 2.86 : Math.abs(x) < 5.9 && Math.abs(z) < 3.78 && (Math.abs(x) > 3.94 || Math.abs(z) > 3.28);
}

function place34(x = px, z = pz, h = ph, range = 0) {
  if (!cross14 || inPhoto || !Number.isFinite(x)) return null;
  for (const t of loft34.buildings) {
    const X = x - t.x, Z = z - t.z, R = Math.max(Math.abs(X), Math.abs(Z));
    if (!(h > t.levels.at(-1).y + .01 || h < 0 || R > Math.max(7.93, range)) && (range || !(h < .001)) && !(h > 0 && (Math.abs(X) > 4.25 || Math.abs(Z) > 6.4))) return t;
  }
  return null;
}

function tread34(t, x, z, h, probe = !1) {
  for (let f of t.steps) {
    const a = (z - f.a) / (f.b - f.a);
    if (Math.abs(x - f.x) > .5 * f.w - (probe ? .135 : .159) || a < -1e-6 || a > 1.000001) continue;
    const v = f.f + clamp(a, 0, 1) * (f.y - f.f);
    if (Math.abs(h - v) < (probe ? .007 : .189)) return [ v, f, a ];
  }
  return null;
}

function top34(t, q, x, z) {
  const i = q.k;
  if (0 === i) return passes(x + t.x, z + t.z, 0);
  if (1 === i) return Math.abs(x - t.sx) < .275 && z >= -t.base - .53 && z <= .214 - t.base;
  const X = Math.abs(x), Z = Math.abs(z), gap = .194;
  if (X > q.w - gap || Z > q.d - gap) return !1;
  if (2 === q.k && Math.abs(X - 2.52) < .292 && Z < 2.83 && Z > .097) return !1;
  if (2 === q.k && Math.abs(Z - 2.52) < .292 && X < 2.83 && X > .097) return !1;
  if (q.door < 0 && (X > q.wt - gap || Z > q.dt - gap)) return !1;
  if (Math.abs(X - q.wt) < gap + .01 && Z < q.dt + .154 && !((3 === q.door && x < 0 || 1 === q.door && x > 0) && Z < .382)) return !1;
  if (Math.abs(Z - q.dt) < gap + .01 && X < q.wt + .154 && !(0 === q.door && z > 0 && X < .359)) return !1;
  for (let p of q.pins) if (Math.hypot(x - p[0], z - p[1]) < p[2] + .166) return !1;
  for (let [a, b, d, e] of q.rect) if (x > a - .156 && x < b + .156 && z > d - .156 && z < e + .156) return !1;
  for (let [a, b, d, e] of q.holes) if (x > a && x < b && z > d && z < e && !t.steps.some(f => (f.i === i || f.j === i) && Math.abs(x - f.x) < f.w / 2 - .155 && Math.abs(z - (f.i === i ? f.a : f.b)) < .025)) return !1;
  for (let f of t.steps) if (f.i === i || f.j === i) {
    const diff = (z - f.a) / (f.b - f.a);
    if (!f.stone) {
      let dist = Math.min(Math.abs(z - f.a), Math.abs(z - f.b)), w = Math.abs(x - f.x);
      if (w < f.w / 2 + .207 && w > f.w / 2 - .236 && dist < .261) return !1;
    }
    if (diff < 0 || diff > 1) continue;
    if (Math.abs(x - f.x) < f.w / 2 + .176) return !1;
  }
  return !0;
}

function height34(t, x, z, old) {
  const s = tread34(t, x, z, old);
  if (s) return s[0];
  for (let q of t.levels) if (q.k && !(Math.abs(q.y - old) > .192) && top34(t, q, x, z)) return q.y;
  return null;
}

function location34(t, x = px - t.x, z = pz - t.z, h = ph) {
  const a = tread34(t, x, z, h, !0);
  if (a && a[2] > 1e-5 && a[2] < .99999) return {
    f: a[1],
    fract: a[2],
    v: a[1].i + a[2],
    txt: a[1].stone ? "石阶" : 1 === a[1].i ? "砖台内 · 木梯" : "木梯"
  };
  let q = t.levels.reduce((a, b) => Math.abs(a.y - h) < Math.abs(b.y - h) ? a : b);
  return {
    q: q,
    v: q.k,
    txt: 2 === q.k && (Math.abs(x) > 1.67 || Math.abs(z) > 1.83) ? "市楼回廊" : q.name
  };
}

function targets34(t) {
  return [ [ t.sx, t.entry[1], 0, Math.PI, .23 ], null, [ -.404, .504, 4.01, .764, -.219 ], [ .912, -1.144, 7.175, -2.36, -.159 ], [ -1.017, 1.168, 10.36, .729, -.246 ] ];
}

function route34(t, x, z, h, to, all = !0) {
  const points = [], pos = location34(t, x, z, h), up = pos.v < to, delta = up ? 1 : -1;
  let where = pos.v;
  function point(X, Z, Y, style, last) {
    (Math.hypot(X - x, Z - z, Y - h) > 2e-4 || last) && points.push({
      x: t.x + X,
      z: t.z + Z,
      y: Y,
      style: style,
      last: last
    });
    x = X;
    z = Z;
    h = Y;
  }
  function along(f) {
    point(f.x, up ? f.b : f.a, up ? f.y : f.f, up ? "up" : "down");
    where = up ? f.j : f.i;
  }
  pos.f && along(pos.f);
  const go = (p, q, last = !1) => {
    const sub = function(t, q, start, end) {
      const isGround = 0 === q.k;
      const ok = (x, z) => {
        if (!isGround) {
          let hh = height34(t, x, z, q.y);
          return !(null === hh || Math.abs(hh - q.y) > .012 || (Math.hypot(x - start[0], z - start[1]) < .08 || Math.hypot(x - end[0], z - end[1]),
          0));
        }
        if (!passes(x + t.x, z + t.z, 0)) return !1;
        let f = t.steps[0];
        return Math.abs(x - f.x) > f.w / 2 + .145 || (z - f.a) / (f.b - f.a) < .008;
      };
      const dist = (p, v) => Math.hypot(p[0] - v[0], p[1] - v[1]);
      const can = (p, v) => {
        const n = Math.ceil(dist(p, v) / (isGround ? .057 : .018));
        for (let i = 1; i <= n; i++) if (!ok(p[0] + (v[0] - p[0]) * i / n, p[1] + (v[1] - p[1]) * i / n)) return !1;
        return !0;
      };
      if (can(start, end)) return [ end ];
      const step = isGround ? .179 : .072, L = isGround ? Math.ceil((Math.max(9, ...start.map(Math.abs)) + 2) / step) : 73;
      const visit = new Map, list = [ [ 0, 0, start, null ] ];
      for (let i = 0; i < list.length && i < 72e3; i++) {
        const node = list[i], p = node[2];
        if (dist(p, end) < 1.69 * step && can(p, end)) {
          let all = [ end ], a = node;
          for (;a; ) {
            all.push(a[2]);
            a = a[3];
          }
          all.reverse();
          const path = [];
          for (let j = 0; j < all.length - 1; ) {
            let k = all.length - 1;
            for (;k > j + 1 && !can(all[j], all[k]); ) k--;
            path.push(all[k]);
            j = k;
          }
          return path;
        }
        for (let [dx, dz] of [ [ 0, 1 ], [ 1, 0 ], [ 0, -1 ], [ -1, 0 ], [ 1, 1 ], [ 1, -1 ], [ -1, 1 ], [ -1, -1 ] ]) {
          const a = node[0] + dx, b = node[1] + dz, u = 32767 * a + b;
          if (visit.has(u)) continue;
          const x = start[0] + a * step, z = start[1] + b * step;
          if (!(Math.abs(x) > L * step || Math.abs(z) > L * step) && ok(x, z) && can(p, [ x, z ])) {
            visit.set(u, !0);
            list.push([ a, b, [ x, z ], node ]);
          }
        }
      }
      return null;
    }(t, q, [ x, z ], p);
    if (!sub) return !1;
    for (let u of sub) point(u[0], u[1], q.y, q.k ? "flat" : "street");
    last && point(p[0], p[1], q.y, "pause", p);
    return !0;
  };
  const goals = targets34(t);
  let count = 0;
  for (;;) {
    if (count++ > 14) return null;
    let q = t.levels[where];
    if (where === to) return go(goals[where], q, !0) ? points : null;
    if (all && goals[where] && where !== pos.v && where > 0 && up && !go(goals[where], q, !0)) return null;
    const f = t.steps[up ? where : where - 1];
    if (!f) return null;
    if (!f.stone && where !== pos.v && q.k > 0) {
      const previous = t.steps[up ? where - 1 : where];
      const endZ = (up ? previous.b : previous.a) + .306 * Math.sign(previous.b - previous.a) * delta;
      if (!previous.stone && Math.abs(previous.x - x) < .027 && Math.abs((up ? previous.b : previous.a) - z) < .027 && !go([ previous.x, endZ ], q)) return null;
    }
    if (!f.stone) {
      const startZ = (up ? f.a : f.b) - .31 * Math.sign(f.b - f.a) * delta;
      if (!go([ f.x, startZ ], q)) return null;
    }
    if (!go([ f.x, up ? f.a : f.b ], q)) return null;
    along(f);
  }
}

function travel34(t, to = null, source = !1) {
  const H = loft34;
  document.querySelector("dialog[open]") && document.querySelector("dialog[open]").close();
  stopAuto();
  resetKeys();
  (source || place34(px, pz, ph, 15) !== t) && jumpTo(more24.get("#city-steps"));
  1 !== wind33.zoom && magnify33(1);
  const pos = location34(t), goal = null === to ? pos.v >= t.levels.length - 1 ? 0 : t.levels.length - 1 : to;
  let points = route34(t, px - t.x, pz - t.z, ph, goal);
  if (!points && 0 === ph) {
    jumpTo(more24.get("#city-steps"));
    points = route34(t, px - t.x, pz - t.z, ph, goal);
  }
  if (points && points.length) {
    H.route = {
      t: t,
      points: points,
      goal: goal,
      i: 0,
      s: 0,
      v: 0,
      wait: 0
    };
    walkingAuto = !0;
    dirty = !0;
    $("start").textContent = "停下自由走";
    $("hint").style.opacity = 0;
    tell("登楼途中可随时停下");
  } else tell("请先走到梯口附近");
}

function focusLabel() {
  cross14 && function() {
    if (!cross14 || !$("lower34")) return;
    const t = place34(), active = loft34.route, seen = t || active, b = $("lower34"), r = $("next34"), k = $("status34");
    $("more").classList.toggle("climbing34", !!seen);
    if (!seen) return;
    const Tt = t || active.t, L = location34(Tt), top = Tt.levels.length - 1;
    if (active) {
      k.textContent = "登楼中";
      b.hidden = !0;
      r.hidden = !0;
    } else {
      k.textContent = "楼梯";
      b.hidden = L.v < 1e-5;
      r.hidden = L.v >= top;
      const g = targets34(Tt), up = g.findIndex((p, i) => p && i > L.v);
      let down = g.findLastIndex((p, i) => p && i < L.v);
      down < 0 && (down = 0);
      b.textContent = 0 === down ? "到街面" : "下一层";
      r.textContent = "上一层";
      b.onclick = () => travel34(Tt, down);
      r.onclick = () => travel34(Tt, up);
    }
  }();
  if (cross14) {
    const a = $("ceiling14"), t = !onTower && Math.abs(px) < 2.2 && Math.abs(pz) < 2.2 && tilt > 1.12 ? "平视" : "看藻井";
    a.textContent !== t && (a.textContent = t);
    $("zoomPaint").hidden = "平视" !== t || walkingAuto;
    $("zoomPaint").textContent = zoomed14 ? "看全貌" : "看井心";
  }
  const action = mode22(), k = "市楼" === action ? onTower ? "下楼" : "上市楼" : action;
  if (k !== lastLabel) {
    $("upstairs").textContent = k;
    lastLabel = k;
  }
}

function resumeView(a) {
  [px, pz, ph, yaw, tilt, onTower] = a;
  bob = 0;
  sunAt(px, pz);
  dirty = !0;
  spot();
  focusLabel();
}

function streetDetail() {
  const old = seed;
  seed = 7908;
  for (let i = 0; i < 395; i++) {
    const b = rand() > .5 ? 1 : -1, z = 7.2 + 50 * rand();
    const u = rand(), dist = rand() > .43 ? 1.59 + 1.22 * Math.sqrt(u) : .15 + 2.58 * u;
    let r = .021 + rand() ** 2 * .076;
    dist < 1.5 && (r *= .54);
    dummy.position.set(b * (dist + .028 * Math.max(0, z - 35)), .016 * r, z);
    dummy.rotation.set(.41 * rand(), 6.28 * rand(), .258 * rand());
    submit("pebble", i % 4 ? "step" : "ash", r, r * (.191 + .37 * rand()), r * (.48 + .53 * rand()), .64 + .69 * rand());
  }
  if (!cross14) {
    for (let sign of [ -1, 1 ]) {
      for (let i = 0; i < 9; i++) {
        let x = sign * (2.113 + .433 * i), t = .357 + .07 * rand();
        cube("step", x, t / 2, 3.857, .423, t, .15, 0, 0, .94 + .13 * rand());
      }
      for (let j = 0; j < 4; j++) ;
    }
    for (let i = 0; i < 22; i++) {
      let z = .348 * (i - 10.5);
      for (let j = 0; j < 19; j++) {
        let t = (j + .5) * Math.PI / 19;
        cube("old", 1.786 * Math.cos(t), 3.02 + 1.786 * Math.sin(t), z, .059, .287, .337, 0, t, .8 + .35 * rand());
      }
    }
  }
  for (let k = 0; k < 4; k++) {
    let a = k * Math.PI * .5, c = Math.cos(a), s = Math.sin(a);
    let L = cross14 ? k % 2 ? 5.55 : 7.766 : k % 2 ? 5.75 : 12.08, Z = cross14 ? 3.632 : k % 2 ? 5.92 : 3.865, N = Math.ceil(L / .59);
    for (let j = 0; j < N; j++) {
      let u = L * ((j + .5) / N - .5);
      for (let line = 0; line < (cross14 ? 2 : k % 2 ? 4 : 2); line++) {
        let v = Z - .455 * line;
        const tint = .81 + .18 * rand();
        cross14 ? carveBoard34("stone", c * u + s * v, s * -u + c * v, 4.02, k % 2 ? .449 : L / N - .009, .035, k % 2 ? L / N - .009 : .449, [ loft34.buildings[0].cut ], tint) : cube("stone", c * u + s * v, 6.99, s * -u + c * v, L / N - .009, .035, .449, a, 0, tint);
      }
    }
  }
  seed = old;
}

const familySpots = [ [ "东院门口", 1.61, 25.5, 1.57, -.059 ], [ "东院", 7.19, 26.15, .895, -.061 ], [ "炕房", 8.986, 19.785, -2.491, -.287 ], [ "堂屋", 12.34, 22.174, -.103, -.18 ], [ "灶房", 15.193, 21.209, .827, -.293 ], [ "西院门口", -1.36, 25.5, -1.57, -.068 ], [ "西院", -9.2, 27.78, -.49, -.113 ], [ "卧房", -9.279, 21.335, .931, -.227 ], [ "针线房", -13.617, 21.628, .576, -.323 ], [ "书房", -15.27, 19.688, -2.492, -.302 ] ];

let indoorLight, hearthGlow, ambientTexture, houseLamps = [], lampsOn = !0;

function homeLabel(x, z) {
  const a = Math.abs(x);
  return a < 4.16 || a > 19.5 || z < 17.97 || z > 31.18 ? "" : z > 23.07 ? x > 0 ? "东院" : "西院" : a < 5.13 || z < 18.03 ? "" : (x > 0 ? [ "炕房", "堂屋", "灶房" ] : [ "卧房", "针线房", "书房" ])[a < 10 ? 0 : a < 14.5 ? 1 : 2];
}

function enterHome() {
  jumpTo(cross14 && px < 0 ? 22 : 17);
}

function homes() {
  function texture(name, base, c, extra = {}) {
    material[name] = new T.MeshStandardMaterial({
      color: c,
      map: tx[base] || null,
      roughness: .86,
      side: T.DoubleSide,
      ...extra
    });
  }
  texture("willow", "timber", 12883808);
  texture("walnut", "timber", 7686449);
  texture("cedar", "timber", 10118465);
  texture("blackwood", "timber", 5321247);
  texture("brownpaint", "timber", 9846056);
  texture("paperwall", "earthwall", 16773849);
  texture("plaster4", "granite", 15455668);
  texture("reed", "reedmat", 16777215);
  texture("pavement4", "pavers", 14075053);
  texture("floor4", "pavers", 16773085);
  texture("indigo", "bluecloth", 16775668);
  texture("claret", "redcloth", 16772835);
  texture("stripe", "striped", 16774887);
  texture("cotton", "granite", 15722189);
  texture("paper", "granite", 15653028, {
    emissive: 7623974,
    emissiveIntensity: .46
  });
  texture("china", null, 14867911, {
    roughness: .19
  });
  texture("cobalt", null, 2048600, {
    roughness: .28
  });
  texture("clay4", "granite", 9523762, {
    roughness: .34
  });
  texture("blackpot", null, 3417884, {
    roughness: .29
  });
  texture("brass", null, 11764292, {
    roughness: .39,
    metalness: .46
  });
  texture("lit4", null, 16767130, {
    emissive: 16753460,
    emissiveIntensity: 1.5
  });
  texture("coal", "granite", 2629401);
  texture("dim4", null, 2824976, {
    transparent: !0,
    depthWrite: !1,
    opacity: .25
  });
  ambientTexture = tx.ambient;
  ambientTexture.colorSpace = T.NoColorSpace;
  material.soilShadow = new T.MeshBasicMaterial({
    color: 2299148,
    alphaMap: ambientTexture,
    transparent: !0,
    opacity: .82,
    depthWrite: !1,
    polygonOffset: !0,
    polygonOffsetFactor: -1
  });
  geo.ellipse = new T.PlaneGeometry(1, 1);
  geo.soft = new T.BoxGeometry(1, 1, 1, 14, 8, 14);
  const sp = geo.soft.attributes.position;
  for (let j = 0; j < sp.count; j++) {
    let x = sp.getX(j), y = sp.getY(j), z = sp.getZ(j);
    let v = new T.Vector3(x, y, z), a = new T.Vector3(clamp(x, -.432, .432), clamp(y, -.28, .28), clamp(z, -.408, .408)), n = v.clone().sub(a).normalize();
    sp.setXYZ(j, a.x + .068 * n.x, a.y + .225 * n.y + .027 * Math.sin(17 * x + 6 * z) + .014 * Math.sin(23 * z), a.z + .09 * n.z);
  }
  geo.soft.computeVertexNormals();
  const lathed = (name, points, n = 24) => {
    geo[name] = new T.LatheGeometry(points.map(([r, y]) => new T.Vector2(r, y)), n);
  };
  lathed("ricebowl", [ [ 0, 0 ], [ .18, 0 ], [ .22, .08 ], [ .4, .45 ], [ .5, .96 ], [ .5, 1 ], [ .458, .98 ], [ .351, .5 ], [ .18, .19 ], [ 0, .19 ] ]);
  lathed("jar", [ [ 0, .005 ], [ .31, .005 ], [ .36, .057 ], [ .478, .39 ], [ .5, .66 ], [ .47, .78 ], [ .325, .891 ], [ .334, .936 ], [ .371, .948 ], [ .378, .987 ], [ .3, .997 ], [ .298, .917 ], [ .284, .89 ], [ .418, .74 ], [ .408, .48 ], [ .224, .165 ], [ 0, .16 ] ]);
  lathed("bottle", [ [ 0, .01 ], [ .275, .01 ], [ .44, .15 ], [ .49, .54 ], [ .451, .69 ], [ .18, .81 ], [ .165, .916 ], [ .208, .985 ], [ .167, 1 ], [ .115, .94 ], [ .111, .805 ], [ 0, .704 ] ]);
  geo.hoop = new T.TorusGeometry(.478, .024, 6, 27);
  geo.hoop.rotateX(Math.PI / 2);
  geo.doorRing = new T.TorusGeometry(.069, .012, 8, 24);
  for (let s of [ 1, -1 ]) family(s);
  for (let k of [ "paperwall", "plaster4", "floor4", "cedar", "walnut", "reed", "cotton", "indigo", "claret", "stripe", "blackwood", "willow", "clay4", "china", "blackpot", "cobalt" ]) material[k].onBeforeCompile = sh => {
    sh.vertexShader = "varying vec3 homePos;\n" + sh.vertexShader.replace("#include <project_vertex>", "\n   #include <project_vertex>\n   vec4 homeV=vec4(transformed,1.);\n   #ifdef USE_INSTANCING\n    homeV=instanceMatrix*homeV;\n   #endif\n   homePos=(modelMatrix*homeV).xyz;");
    sh.fragmentShader = "varying vec3 homePos;\n" + sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n    float localX=abs(homePos.x);\n    if(homePos.z>18.23&&homePos.z<23.01&&localX>5.25&&localX<19.21){\n     float away=min(abs(localX-10.),abs(localX-14.5));\n     float vertical=min(abs(localX-5.27),abs(localX-19.206));\n     float farCorner=min(abs(homePos.z-18.31),abs(homePos.z-22.986));\n     float high=min(abs(homePos.y-3.523),abs(homePos.y-.15));\n     float pair1=max(farCorner,min(away,vertical));\n     float pair2=max(high,min(min(away,vertical),farCorner));\n     float line=min(pair1,pair2);\n     float nearWall=smoothstep(0.,1.42,line);\n     float rise=smoothstep(.12,1.,homePos.y);\n     diffuseColor.rgb*=mix(.375,1.,pow(nearWall,.32));\n     diffuseColor.rgb*=vec3(1.,.961,.895)*(.865+.155*rise);\n     diffuseColor.rgb*=1.0-.255*smoothstep(2.68,3.56,homePos.y);\n     float sill=exp(-pow((homePos.z-22.45)*1.26,2.));\n     diffuseColor.rgb*=1.0+.15*sill;\n    }".replace("pow((homePos.z-22.45)*1.26,2.)", "pow(abs(homePos.z-22.45)*1.26,2.)"));
  };
  indoorLight = new T.PointLight(16770751, 0, 5.5, 1.68);
  hearthGlow = new T.PointLight(16742696, 0, 1.8, 1.8);
  hearthGlow.position.set(16.64, .448, 19.558);
  wscene.add(indoorLight, hearthGlow);
}

function family(s) {
  const east = s > 0;
  const box = (m, x, y, z, w, h, d, a = 0, t = 1) => cube(m, x * s, y, z, w, h, d, a * s, 0, t);
  const wall = (m, x, y, z, w, h, d, t = 3.5) => panelBox(m, x * s, y, z, w, h, d, 0, t);
  const block = (x, z, w, d) => solid(x * s, z, w, d);
  const rod = (m, x, y, z, X, Y, Z, r, sq = !1) => beam(m, [ s * x, y, z ], [ s * X, Y, Z ], r, sq);
  const dot = (m, x, y, z, w, h = w, d = w) => bead(m, x * s, y, z, w, h, d);
  const pose = (sh, m, x, y, z, w, h, d, a = 0, t = 1) => {
    dummy.position.set(x * s, y, z);
    dummy.rotation.set("ellipse" === sh ? -Math.PI / 2 : 0, a * s, 0, "YXZ");
    submit(sh, m, w, h, d, t);
  };
  const ao = (x, z, w, d, y = .158) => pose("ellipse", "soilShadow", x, y, z, w, d, 1);
  const soft = (m, x, y, z, w, h, d, a = 0) => pose("soft", m, x, y, z, w, h, d, a);
  const ring = (m, x, y, z, w) => pose("hoop", m, x, y, z, w, .66 * w, w);
  const cyl = (m, x, y, z, r, h) => rod(m, x, y, z, x, y + h, z, r);
  const urn = (m, x, y, z, w, h, cap = !1) => {
    ceramic23(m, s * x, y, z, w, h, cap);
    ao(x, z, 2 * w, 1.83 * w, y + .004);
  };
  const bowl = (x, y, z, d = .22) => {
    pose("ricebowl", "china", x, y, z, d, .493 * d, d);
    ring("cobalt", x, y + .432 * d, z, .99 * d);
    ring("cobalt", x, y + .365 * d, z, .914 * d);
    ao(x, z, .41, .35, y + .002);
  };
  const teapot = (x, y, z) => {
    for (let [k, m] of [ [ "teapot23", "china" ], [ "handle23", "cobalt" ] ]) place23(k, m, x * s, y, z, .39, .984, .964, .984, .982);
    ao(x, z, .4, .35, y + .004);
  };
  function lamp(x, y, z) {
    cyl("blackpot", x, y, z, .157, .033);
    cyl("brass", x, y + .033, z, .037, .114);
    pose("ricebowl", "clay4", x, y + .121, z, .185, .086, .185);
    cyl("blackpot", x, y + .201, z, .146, .008);
    dot("lit4", x + .032, y + .235, z, .032, .073, .031);
    let l = new T.PointLight(16755786, 1.86, 2.75, 1.83);
    l.position.set(s * (x + .032), y + .31, z);
    houseLamps.push(l);
  }
  function table(x, z, w, d, h, bottom = .152, style = "walnut", lock = !0) {
    const y = bottom + h;
    box(style, x, y - .04, z, w, .08, d);
    for (let a of [ -1, 1 ]) {
      box("blackwood", x, y - .11, z + a * (.5 * d - .071), w - .135, .084, .069);
      box("cedar", x + a * (.5 * w - .067), y - .118, z, .089, .093, d - .112);
      for (let b of [ -1, 1 ]) {
        let X = x + a * (w / 2 - .081), Z = z + b * (d / 2 - .076);
        box(style, X, bottom + .48 * h, Z, .079, .96 * h, .079);
        box("blackwood", X, bottom + .054, Z, .091, .092, .091);
        ao(X, Z, .39, .43, bottom + .005);
      }
    }
    if (h > .42) {
      box("cedar", x, bottom + .243, z, w - .14, .049, .045);
      for (let a of [ -1, 1 ]) box("walnut", x + a * (.5 * w - .082), bottom + .207, z, .058, .054, d - .128);
    }
    lock && block(x, z, w, d);
    ao(x, z, 1.46 * w, 1.69 * d, bottom + .004);
    return y;
  }
  function seat(x, z, a = 0) {
    const e = table(x, z, .478, .47, .455);
    for (let j of [ -1, 1 ]) box("cedar", x + .201 * j, e + .251, z - .188, .046, .579, .057, a);
    box("cedar", x, e + .496, z - .187, .533, .097, .069, a);
    box("cedar", x, e + .27, z - .187, .14, .412, .041, a);
    box("walnut", x, e + .267, z - .161, .077, .255, .016, a);
  }
  function chest(x, y, z, w, h, d, doors = 2, lock = !0) {
    box("blackwood", x, y + .51 * h, z, w - .06, .88 * h, d - .055);
    for (let v of [ -1, 1 ]) {
      box("cedar", x, y + .5 * h + v * (.5 * h - .07), z, w, .086, d);
      for (let k of [ -1, 1 ]) box("walnut", x + v * (.5 * w - .068), y + .5 * h, z + k * (.5 * d - .061), .082, h, .085);
    }
    for (let i = 0; i < doors; i++) {
      const L = (w - .21) / doors, X = x + L * (i + .5 - doors / 2), Z = z + .5 * d;
      box("cedar", X, y + .5 * h, Z, L - .012, h - .287, .049);
      box("walnut", X, y + .5 * h, Z + .029, L - .109, h - .386, .022);
      box("cedar", X, y + .5 * h, Z + .041, L - .163, h - .441, .011);
      for (let k of [ -1, 1 ]) {
        box("blackwood", X + k * L * .402, y + .5 * h, Z + .041, .019, h - .32, .016);
        box("blackwood", X, y + .5 * h + k * (.5 * h - .184), Z + .042, L - .061, .022, .019);
      }
      const hand = X + (i % 2 ? -.31 : .31) * L;
      box("brass", hand, y + .58 * h, Z + .063, .063, .102, .023);
      pose("doorRing", "brass", hand, y + .58 * h - .031, Z + .088, .465, .465, .465);
    }
    lock && block(x, z, w, d + .1);
    ao(x, z, 1.6 * w, 2.29 * d, y + .005);
  }
  function lattice(x, z, w, low, hi, glass = !1) {
    const h = hi - low, mid = (low + hi) / 2;
    glass && box("paper", x, mid, z - .037, w, h, .013);
    for (let k of [ -1, 1 ]) {
      box("blackwood", x + k * (w / 2 - .057), mid, z, .12, h + .078, .18);
      box("cedar", x, mid + k * h * .5, z, w + .19, .112, .185);
    }
    const n = Math.round(w / (s < 0 ? .142 : .174)), q = Math.round(h / (s < 0 ? .249 : .179));
    for (let j = 1; j < n; j++) box(j % 4 == 0 ? "walnut" : "cedar", x + (j / n - .5) * w, mid, z, j % 4 == 0 ? .059 : .026, h, .054);
    for (let j = 1; j < q; j++) box("cedar", x, low + h * j / q, z, w, 2 === j || j === q - 2 ? .046 : .027, .051);
    if (w > 1.2 && h > .6) for (let j = 0; j < n - 1; j += 2) {
      const U = x + w * ((j + 1) / n - .5), D = w / n * .787, B = low + 1.01 * h / q;
      if (s > 0) for (let k of [ -1, 1 ]) for (let t of [ -1, 1 ]) rod("walnut", U + k * D, B, z + .037, U, B + t * D, z + .037, .021, !0); else for (let k of [ -1, 1 ]) {
        box("brownpaint", U, B + D * k, z + .037, 1.94 * D, .024, .026);
        box("brownpaint", U + k * D, B, z + .037, .024, 2 * D, .026);
      }
    }
  }
  const X = 12.25;
  wall("floor4", X, .106, 20.54, 14.59, .09, 5.34, 2.44);
  wall("floor4", X, .043, 23.554, 14.62, .082, 1.013, 2.44);
  wall("stone", X, .037, 24.087, 14.5, .075, .202);
  wall("paperwall", X, 1.802, 18.165, 14.58, 3.6, .333);
  wall("masonry", X, 1.802, 17.951, 14.6, 3.608, .15);
  block(X, 18.126, 14.6, .405);
  for (let x of [ 5.16, 19.34 ]) {
    wall("paperwall", x, 1.801, 20.586, .274, 3.6, 5.15);
    wall("masonry", x + (x < 6 ? -.199 : .199), 1.801, 20.586, .13, 3.61, 5.17);
    block(x, 20.586, .343, 5.15);
  }
  for (let x of [ 10, 14.5 ]) {
    for (let [a, b] of [ [ 18.26, 19.98 ], [ 21.48, 23.05 ] ]) {
      wall("paperwall", x, 1.827, (a + b) / 2, .138, 3.36, b - a);
      block(x, (a + b) / 2, .142, b - a);
      box("walnut", x, .409, (a + b) / 2, .184, .64, b - a);
    }
    wall("plaster4", x, 3.032, 20.73, .173, .96, 1.52);
    for (let k of [ -1, 1 ]) box("walnut", x, 1.379, 20.73 + .742 * k, .215, 2.537, .107);
    box("cedar", x, 2.563, 20.73, .236, .161, 1.571);
    box("blackwood", x, 3.397, 20.56, .28, .274, 5.154);
  }
  box("paperwall", X, 3.614, 20.59, 14.406, .128, 5.043);
  for (let j = 0; j < 12; j++) box("cedar", X, 3.531, 18.423 + .402 * j, 14.45, .138, .088);
  for (let x of [ 5.4, 7.66, 12.25, 16.91, 19.09 ]) {
    box("walnut", x, 3.364, 20.604, .215, .262, 5.247);
    box("walnut", x, 1.83, 18.395, .168, 3.43, .155);
  }
  for (let z of [ 18.42, 22.88 ]) {
    if (z < 20) box("blackwood", X, .348, z, 14.046, .393, .151); else for (let u of [ 8.35, 16.15 ]) box("blackwood", u, .348, z, 6.16, .393, .151);
    if (z < 20) box("cedar", X, .569, z, 14.052, .064, .143); else for (let u of [ 8.35, 16.15 ]) box("cedar", u, .569, z, 6.16, .064, .143);
  }
  for (let [x, w] of [ [ 7.62, 4.72 ], [ 10.737, 1.537 ], [ 13.771, 1.535 ], [ 16.882, 4.768 ] ]) {
    let h = x < 10 ? .992 : 1.041;
    wall("masonry", x, .5 * h, 23.019, w, h, .302);
    wall("paperwall", x, .59, 22.84, w, .803, .082);
    block(x, 23.015, w, .31);
    box("stone", x, h + .045, 23.018, w + .097, .092, .441);
    let n = w > 2 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      let u = x + w * ((i + .5) / n - .5);
      lattice(u, 23.024, w / n - .132, h + .142, 2.79, !1);
      box("paper", u, 2.614, 23.054, w / n - .23, .278, .016);
      2 === n && i === (east ? 0 : 1) && box("paper", u, 1.43, 23.054, w / n - .23, .49, .016);
    }
    box("cedar", x, 2.942, 23.02, w, .261, .32);
  }
  for (let x of [ 5.341, 10, 14.5, 19.154 ]) {
    box(east ? "walnut" : "darkred23", x, 1.941, 23.136, .192, 3.147, .187);
    place23("pier23", "stone23", x * s, .071, 23.117, 0, .945, 1.029, 1.01, .948);
  }
  box("blackwood", X, 3.273, 23.04, 14.46, .397, .389);
  !function(x, z, w) {
    const chamber34 = featureDoor34(s > 0 ? 12 : 13, x * s, z, 0, .734, -.024, "main", s > 0 ? "东院正房门" : "西院正房门");
    for (let q of [ -1, 1 ]) {
      box("walnut", x + .716 * q, 1.387, z, .123, 2.55, .201);
      box("stone", x + .716 * q, .275, z, .163, .273, .29);
      const u = x + .734 * q;
      chamber34 && (doors34.flag = [ chamber34, s * q ]);
      box("cedar", u, 1.38, z - .389, .087, 2.33, .729);
      for (let k = 0; k < 9; k++) box("walnut", u + .001 * q, 1.977, 22.952 - .078 * k, .107, 1.028, .023);
      for (let h of [ .371, 1.377, 2.421 ]) box("walnut", u, h, z - .389, .122, .113, .729);
      box("walnut", u, .857, z - .389, .115, .8, .614);
      chamber34 && place23("pull23", "iron23", u * s - s * q * .071, 1.156, z - .618, -s * q * Math.PI / 2, .962, .916, .94, .862);
      doors34.flag = null;
      block(u, z - .441, .104, .901);
    }
    box("walnut", x, 2.608, z, 1.758, .156, .235);
    box("stone", x, .143, z, w, .105, .381);
    lattice(x, z, w, 2.718, 3.13);
  }(X, 23.03, 1.548);
  for (let [x, z, w, d] of [ [ 19.346, 27.067, .321, 8.26 ], [ 11.89, 31.072, 15.27, .368 ] ]) {
    wall("loess", x, 1.398, z, w, 2.81, d);
    wall("masonry", x, .359, z, w + .035, .728, d + .035);
    box("head", x, 2.832, z, w + .218, .143, d + .218);
    block(x, z, w, d);
  }
  for (let a of [ -1, 1 ]) {
    let z = 25.5 + 1.036 * a;
    block(4.21, z, .947, .592);
    block(4.817, z - .31 * a, 1.044, .163);
  }
  wall("pavement4", 7.99, .027, 25.5, 9.965, .052, 1.458, 2.08);
  wall("pavement4", 12.245, .028, 24.911, 1.77, .053, 1.866, 2.08);
  !function(s) {
    const E = s > 0;
    const {box: box, put: put, beam: beam} = frame23(0, 0, 0);
    let potRow = E ? 4 : 2;
    for (let j = 0; j < potRow; j++) {
      const x = s * (18.259 - .803 * j), z = 30.393 - .13 * chance23(), w = .55 + .167 * chance23();
      ceramic23(j % 2 ? "blackpot" : "clay4", x, .003, z, w, .768 + .305 * chance23(), j % 2);
      solid(x, z, w + .005, w + .006);
    }
    const logs = E ? 26 : 12;
    for (let j = 0; j < logs; j++) {
      const w = .098 + .034 * chance23();
      put("twig23", j % 3 ? "raw23" : "post23", s * (5.988 + .139 * chance23()), .063 + .101 * Math.floor(j / 6), 29.57 + j % 6 * .125, w, w, 1.52 + .273 * chance23(), .746 + .35 * chance23(), -.022, s * Math.PI / 2, .118);
    }
    solid(6.936 * s, 29.858, 1.838, .824);
    if (E) {
      const x = 14.972, z = 27.794;
      for (let k of [ -1, 1 ]) {
        box("old", x + .621 * k, .334, z, .31, .668, .633, 1.046);
        put("block23", "stone23", x + .621 * k, .058, z, 1.18, .98, 1.14, 1.019, 0, Math.PI / 2);
        put("block23", "stone23", x + .621 * k, .612, z, 1.167, 1.057, .979, .98, 0, Math.PI / 2);
      }
      put("bench23", "stone23", x, 0, z, 1, 1, 1, .921);
      solid(x, z, 1.741, .83);
      put("basin23", "raw23", 14.561, .777, 27.763, .88, .837, .88, .984);
      put("pailHoop23", "iron23", 14.561, .777, 27.763, .88, .837, .88, 1.058);
      put("bar", "kilnBlack23", 14.561, .905, 27.763, .408, .019, .408);
      put("fold23", "gingham23", 15.412, .777, 27.71, .461, .094, .366, .861, 0, .127);
      put("bar", "raw23", 8.467, .166, 29.655, .526, .33, .532, .831);
      solid(8.467, 29.655, .56, .56);
      for (let z0 of [ 29.71, 29.94, 30.11 ]) for (let i = 0; i < 15; i++) beam("ash23", 5.067 + .088 * chance23(), .006, z0 + .18 * chance23(), 4.675 + .06 * chance23(), 1.424 + .542 * chance23(), z0 + .003 + .221 * chance23(), .023, !1, .77 + .37 * chance23());
      solid(5, 29.946, .438, .818);
    } else {
      for (let x of [ -17.774, -13.823 ]) {
        beam("post23", x, 0, 28.781, x, 2.162, 28.781, .099, !1);
        put("pier23", "dressed23", x, .006, 28.781, .743, .846, .789, .944);
        solid(x, 28.781, .292, .33);
      }
      beam("raw23", -17.944, 2.1, 28.781, -13.734, 2.1, 28.781, .076, !1);
      for (let j = 0; j < 3; j++) hangingTextile23([ "cotton", "gingham23", "indigo" ][j], 1.19 * j - 17.12, 2.114, 28.781, .954, [ 1.309, .942, 1.465 ][j], j, .975, !0, -1);
      solid(-15.84, 28.781, 3.978, .212);
      for (let k of [ "basin23", "pailHoop23" ]) put(k, "basin23" === k ? "raw23" : "iron23", -17.101, .016, 28.059, 1.128, 1.098, 1.124, 1);
      solid(-17.101, 28.059, .689, .68);
    }
  }(s);
  for (let line of [ 5.465, 9.884, 10.116, 14.385, 14.615, 19.124 ]) for (let off = 0; off < 5; off++) ao(line, 18.92 + .859 * off, 1.32, 2.346);
  for (let v of [ 18.386, 22.756 ]) for (let x of [ 6.459, 9.068, 11.836, 14.065, 16.646, 18.917 ]) ao(x, v, 5.1, 1.71);
  function blankets(x, y, z, color, w = .836) {
    for (let j = 0; j < 3; j++) pose("fold23", 0 === j ? "cotton" : 1 === j ? "stripe" : color, x + .021 * j, y + .128 * j, z, w + (2 === j ? .008 : .057), .134, .61, .037 * j);
    pose("pillow23", "indigo" === color ? "claret" : "greenPrint23", x, y + .385, z, .604, .168, .418, .076);
  }
  function volumes(x, y, z, n) {
    for (let j = 0; j < n; j++) {
      let a = .221 * rand() - .096;
      box("cotton", x, y + .027 + .047 * j, z, .341, .04, .229, a);
      box(j % 2 ? "cobalt" : "paper", x, y + .051 + .047 * j, z, .359, .012, .251, a);
      box("cotton", x + .088, y + .059 + .047 * j, z - .02, .063, .006, .131, a);
    }
  }
  if (east) {
    !function() {
      beam("post23", [ 5.363, 2.849, 22.797 ], [ 9.867, 2.849, 22.797 ], .047);
      for (let k of [ -1, 1 ]) hangingTextile23(k < 0 ? "indigo" : "leg23", 7.612 + 1.922 * k, 2.846, 22.797, k < 0 ? .619 : .551, 1.684, k < 0 ? 0 : 1, 1.72, !0, -1);
      beam("post23", [ 5.462, 1.919, 19.427 ], [ 5.462, 1.919, 20.755 ], .041, !0);
      patch23("gingham23", 23, 17, (u, v) => [ 5.495 + .019 * Math.sin(25 * u) * (1 + .31 * v), 1.933 - .686 * v + .012 * v * Math.cos(14 * u), 19.858 + .391 * u, .71 * u, .87 * v ]);
    }();
    wall("masonry", 7.317, .512, 21.955, 3.913, .73, 1.751, 2.36);
    box("stone", 7.318, .87, 21.932, 4.024, .098, 1.858);
    box("walnut", 7.318, .911, 21.013, 4.065, .118, .101);
    wall("reed", 7.311, .941, 21.958, 3.998, .049, 1.796, 1.47);
    block(7.319, 21.941, 4.036, 1.84);
    for (let j = 0; j < 4; j++) ao(5.998 + 1.018 * j, 21.05, 2.453, .786);
    soft("indigo", 6.208, .99, 21.897, 1.45, .048, 1.49);
    blankets(6.052, 1.007, 21.918, "claret", .974);
    pose("pillow23", "gingham23", 6.261, 1.015, 21.336, .775, .223, .293, -.086);
    pose("pillow23", "claret", 8.854, .966, 22.181, .512, .171, .863, -.074);
    let Y = table(7.83, 21.795, 1.085, .687, .369, .97, "cedar", !1);
    teapot(7.68, Y, 21.815);
    bowl(8.095, Y, 21.683, .158);
    bowl(7.977, Y, 21.971, .147);
    chest(6.471, .153, 18.81, 1.953, 2.249, .74);
    chest(8.608, .153, 18.79, 1.669, .899, .714);
    lamp(8.292, 1.036, 18.925);
    pose("bottle", "china", 9.041, 1.043, 18.767, .26, .377);
    for (let i = 0; i < 4; i++) rod("cedar", 5.4, 1.936, 19.725 + .179 * i, 5.544, 1.936, 19.725 + .179 * i, .031);
    table(9.397, 19.037, .386, .331, .416);
    let h = table(12.25, 18.827, 3.209, .647, .967);
    for (let j of [ -1, 1 ]) {
      box("walnut", 12.25 + .972 * j, 2.246, 18.413, .095, 1.672, .099);
      for (let i = 0; i < 9; i++) box("cedar", 12.25 + j * (.384 + .065 * i), 2.113, 18.513, .029, .935, .044);
      for (let y of [ 1.597, 1.773, 2.463, 2.657 ]) box("walnut", 12.25 + .655 * j, y, 18.511, .657, .061, .077);
    }
    for (let a of [ -1, 1 ]) {
      pose("bottle", "china", 12.25 + 1.211 * a, h, 18.8, .315, .565);
      for (let b of [ .088, .239, .296, .436 ]) ring("cobalt", 12.25 + 1.211 * a, h + b, 18.8, b > .4 ? .144 : .299);
      for (let j = 0; j < 4; j++) {
        let x = 12.25 + 1.211 * a, z = 18.81, y = h + .45;
        rod("boards", x, y, z, x + a * (j - 1.5) * .126, y + .496 + .12 * Math.sin(j), z + .05, .012);
        for (let k = 0; k < 6; k++) dot("leaf", x + a * (j - 1.5) * .126 * k / 6, y + (.496 + .12 * Math.sin(j)) * k / 6, z + .059, .026, .09, .053);
      }
    }
    lamp(12.238, h, 18.812);
    const ht = table(12.24, 19.597, 1.334, .788, .805);
    teapot(12.122, ht, 19.563);
    bowl(12.68, ht, 19.429, .178);
    bowl(11.88, ht, 19.771, .175);
    seat(10.901, 19.566);
    seat(13.548, 19.561);
    for (let a of [ -1, 1 ]) table(12.25 + 1.68 * a, 22.288, .532, .459, .426);
    !function() {
      const {box: box, put: put, beam: beam} = frame23(0, 0, 0);
      solid(17.454, 19.048, 3.401, 1.228);
      box("plaster4", 17.454, .576, 18.831, 3.381, .854, .815);
      !function() {
        const arches = [ 16.638, 18.146 ], rad = .269;
        function smoke(x, y) {
          let d = Math.min(...arches.map(t => Math.hypot(x - t, Math.max(0, y - .558)))) - .317;
          let n = .12 * Math.sin(69 * x + 4.8 * y) + .21 * Math.cos(23 * x - 16 * y) + .22 * Math.cos(21 * x + 61 * y) + .14 * Math.sin(132 * x - 131 * y);
          let pinch = Math.exp(8.74 * -Math.max(0, d)) * (x < 17.384 ? .83 : .636) * (.902 + .245 * n);
          let damp = .46 * Math.exp(8.33 * -Math.max(0, y - .171)) + .26 * Math.exp(19.2 * -Math.max(0, .975 - y));
          return Math.max(.103, .991 - pinch - damp + .043 * n);
        }
        function sheet(l, r, base, N, z) {
          patch23("plasterStove23", N, 34, (u, v) => {
            let x = l + (r - l) * u, y = 1.006 - v * (1.006 - base(u));
            return [ x, y, z, (x - 16) / 1.32, y / 1.32, smoke(x, y) ];
          });
        }
        let left = 15.764;
        for (let j of arches) {
          sheet(left, j - rad, u => .167, 39, 19.657);
          sheet(j - rad, j + rad, u => .558 + Math.sqrt(Math.max(0, rad * rad - (rad * (2 * u - 1)) ** 2)), 43, 19.657);
          left = j + rad;
        }
        sheet(left, 19.144, u => .167, 39, 19.657);
      }();
      box("plaster4", 17.454, .213, 19.437, 3.381, .131, .428);
      const side = (l, r) => box("plaster4", (l + r) / 2, .623, 19.432, r - l, .756, .435);
      side(15.764, 16.369);
      side(16.907, 17.877);
      side(18.415, 19.144);
      for (let j of [ 16.638, 18.146 ]) {
        box("coal23", j, .512, 19.235, .567, .57, .057, .335);
        box("grate23", j, .297, 19.437, .528, .048, .384, .569);
        const H = .558;
        put("flue23", "coal23", j, H, 19.447, 1, 1, 1, .704);
        put("hearth23", "grate23", j, H, 19.653, 1, 1, 1, .918);
        put("block23", "ashlar23", j, .258, 19.664, 1.203, .68, .442, .822);
        for (let i = 0; i < 13; i++) {
          let x = j + .424 * chance23() - .212, z = 19.321 + .231 * chance23();
          put("bead", i % 3 == 1 && j < 17 ? "ember23" : "coal23", x, .337 + .041 * chance23(), z, .035 + .089 * chance23(), .052, .058, .7);
        }
        for (let k = 0; k < (j > 17 ? 2 : 4); k++) put("twig23", 1 === k ? "coal23" : "post23", j + .147 * (k % 2 - .5), .357 + (k > 1 ? .093 : 0), 19.37 + .137 * chance23(), .075 + .037 * chance23(), .072 + .022 * chance23(), .342 + .177 * chance23(), .81, -.025 - .134 * chance23(), .27 * (k % 2 - .5), .591 * chance23());
        put("hob23", "soot23", j, 1.108, 19.096, 1.014, 1, 1.014, .849);
        put("wok23", "wok23", j, 1.03, 19.096, 1, 1, 1, 1, 0, -.135);
        j > 17 ? put("woodlid23", "raw23", j, 1.281, 19.092, 1.06, 1, 1.06, .864, 0, .45) : put("ladle23", "ash23", j - .034, 1.102, 19.069, 1, 1.093, 1, .919, -1.183, .89, .018);
      }
      box("stone", 17.457, 1.052, 19.056, 3.445, .117, 1.251, .876);
      for (let i = 0; i < 11; i++) put("ashbrick23", "ashlar23", 15.895 + .31 * i, .988, 19.641, 1.109, .779, .63, .794 + .3 * chance23());
      box("grate23", 18.906, 2.271, 18.65, .374, 2.39, .461, .812);
      box("masonry", 18.906, 4.166, 18.65, .367, 1.424, .439);
      box("head", 18.906, 4.886, 18.65, .453, .113, .518);
      beam("post23", 19.038, 2.087, 19.404, 19.038, 2.087, 21.687, .048, !1);
      for (let j = 0; j < 4; j++) {
        let v = 19.903 + .402 * j;
        beam("iron23", 19.04, 2.08, v, 19.2, 2.08, v, .021, !1);
        put("ladle23", j % 2 ? "iron23" : "raw23", 19.011, 1.586, v, 1, j % 2 ? .996 : 1.06, 1, .953, -.053, -1.57, .013);
      }
    }();
    for (let j of [ 1.59, 2.184 ]) {
      box("walnut", 16.719, j, 18.568, 2.82, .063, .385);
      for (let x of [ 15.592, 17.721 ]) box("blackwood", x, j - .131, 18.576, .084, .247, .185);
      for (let i = 0; i < 7; i++) i % 3 ? urn("blackpot", 15.631 + .341 * i, j + .032, 18.621, .242, .253 + .11 * rand(), !0) : bowl(15.631 + .341 * i, j + .034, 18.566, .285);
    }
    let top = table(16.671, 22.176, 2.781, .811, .786);
    box("willow", 16.591, top + .039, 22.026, .881, .07, .481);
    rod("willow", 16.08, top + .122, 21.896, 16.942, top + .122, 21.896, .057);
    bowl(15.767, top, 22.138, .412);
    urn("clay4", 17.421, top, 22.191, .283, .274, !0);
    urn("blackpot", 18.649, .159, 22.151, .792, .985);
    block(18.649, 22.151, .812, .819);
    lamp(15.35, top, 22.29);
  } else {
    table(6.514, 19.825, 2.103, 2.462, .526, .153, "walnut");
    soft("cotton", 6.514, .752, 19.824, 2.045, .168, 2.388);
    soft("indigo", 6.512, .863, 20.144, 2.012, .12, 1.806);
    for (let a of [ -1, 1 ]) {
      soft("stripe", 6.514 + .447 * a, .915, 18.979, .79, .225, .446, .025 * a);
      for (let z of [ 18.634, 21.017 ]) {
        box("walnut", 6.514 + .992 * a, 1.367, z, .115, 2.41, .115);
        dot("cedar", 6.514 + .992 * a, 2.629, z, .175, .195, .175);
      }
      box("cedar", 6.514 + .985 * a, 2.51, 19.821, .111, .181, 2.471);
      box("walnut", 6.514, 2.525, 19.821 + 1.167 * a, 2.079, .204, .103);
      box("walnut", 6.514, 1.263, 19.821 + 1.172 * a, 2.057, a < 0 ? .91 : .228, .083);
      hangingTextile23("claret", -6.514 - .817 * a, 2.481, 21.119, .31, 1.687, 2, 1.8, !1, 1);
    }
    hangingTextile23("claret", -6.514, 2.59, 21.144, 2.127, .327, 1, 1.34, !1, 1);
    chest(8.783, .153, 18.864, 1.815, 2.264, .796);
    chest(8.514, .153, 22.308, 1.852, .798, .721);
    lamp(8.343, .933, 22.341);
    volumes(8.937, .934, 22.286, 2);
    blankets(6.391, .93, 20.583, "claret", 1.283);
    let ht = table(11.994, 19.548, 2.075, 1.126, .788);
    soft("stripe", 11.843, ht + .027, 19.499, 1.377, .04, .844);
    for (let i = 0; i < 6; i++) {
      const x = 11.316 + .183 * i, z = 19.588 + .132 * Math.sin(i);
      cyl("willow", x, ht + .039, z, .123, .024);
      cyl([ "indigo", "claret", "cotton" ][i % 3], x, ht + .058, z, .103, .163);
      cyl("willow", x, ht + .221, z, .125, .014);
    }
    lamp(12.755, ht, 19.427);
    ring("cedar", 12.46, ht + .07, 19.761, .345);
    table(12.178, 20.459, .47, .372, .45);
    for (let y of [ .457, 1.126, 1.796, 2.468 ]) {
      box("walnut", 12.137, y, 18.668, 3.078, .092, .561);
      for (let i = 0; i < 3 && y < 2; i++) for (let j = 0; j < 3; j++) soft([ "indigo", "claret", "cotton", "stripe" ][(j + i + Math.round(4 * y)) % 4], 11.159 + .961 * i, y + .119 + .157 * j, 18.701, .792, .144, .431, .026 * j);
    }
    for (let i = 0; i < 4; i++) box("cedar", 10.643 + .987 * i, 1.352, 18.646, .092, 2.412, .622);
    block(12.11, 18.676, 3.201, .69);
    chest(10.772, .153, 22.386, 1.112, .822, .686);
    urn("blackpot", 13.765, .158, 22.256, .49, .649, !0);
    block(13.765, 22.256, .53, .54);
    let desk = table(17.272, 22.084, 2.959, 1.019, .805);
    box("paper", 17.32, desk + .012, 22.077, 1.243, .021, .73);
    box("blackpot", 16.487, desk + .045, 21.87, .249, .09, .164);
    cyl("clay4", 16.221, desk, 22.262, .16, .254);
    for (let i = -2; i <= 2; i++) {
      let end = 16.231 + .067 * i, y = desk + .544 - .014 * Math.abs(i);
      rod("willow", 16.221, desk + .132, 22.246, end, y, 22.298, .019);
      rod("blackpot", end, y, 22.298, end + .014 * i, y + .061, 22.302, .026);
    }
    rod("walnut", 17.753, desk + .039, 21.788, 17.105, desk + .039, 22.202, .022);
    volumes(18.239, desk, 22.117, 4);
    lamp(18.49, desk, 21.757);
    table(17.161, 21.17, .563, .426, .459);
    for (let j = 0; j < 6; j++) {
      let y = .373 + .393 * j;
      box("walnut", 17.374, y, 18.754, 3.28, .068, .586);
      for (let i = 0; i < 7 && j < 5; i++) rand() > .22 && volumes(16.03 + .435 * i, y + .038, 18.762, 2 + Math.floor(4 * rand()));
    }
    for (let i = 0; i < 4; i++) box("cedar", 15.766 + 1.072 * i, 1.298, 18.722, .078, 2.262, .604);
    block(17.35, 18.756, 3.34, .66);
    seat(18.472, 19.833);
  }
}

const stops = [ [ "正街", .47, 28.1, -.016, .234 ], [ "市楼", -.27, 16, 0, .51 ], [ "楼东街", 14, 8, 1.27, .144 ], [ "魁星楼", 31.2, 8, .046, .258 ], [ "集市", -11.23, 8, -Math.PI / 2, .014 ], ...gateList.map(([k, x, z, a]) => [ k, x + 14 * Math.sin(a), z + 14 * Math.cos(a), -a, .153 ]), [ "登城石阶", -58.48, 44.5, Math.PI, .292 ], [ "城墙上", -58.48, 69, 1.45, -.119, 7.2 ], [ "正南门墙上", 0, 69, .02, -.128, 7.2 ] ];

stops.splice(0, 10, ...cSpots);

stops.push(...familySpots);

cross14 && stops.push([ "楼下看藻井", 0, 0, 0, Math.PI / 2 ], [ "市楼下", -.98, 1.48, .717, .555 ], [ "东券洞", 3.74, 0, -Math.PI / 2, .474 ]);

const shopWay15 = [ [ 0, 24.4, 0, .249, 1.3 ], [ 0, 17, .18, .204, .3 ], [ 0, 13.78, 1.57, .061, 1.34 ], [ 5.5, 13.78, 1.57, -.1, .18 ], [ 6.48, 13.78, .04, -.169, 2.54 ], [ 6.48, 13.78, 2.93, -.306, 2.73 ], [ 6.48, 13.78, 1.57, -.06, 1.15 ], [ 10.75, 13.78, 1.34, -.138, .94 ], [ 13.65, 13.78, -.39, -.31, 2.39 ], [ 13.65, 13.78, 1.53, -.1, 1.7 ], [ 16.5, 13.78, .57, -.161, 1.45 ], [ 16.5, 13.78, -1.57, -.065, 1.74 ], [ 8.67, 13.78, -1.57, -.103, .14 ], [ 2.43, 13.78, -1.57, .041, .88 ], [ -3, 13.78, -1.57, .076, .48 ], [ -6.68, 13.78, -.015, -.107, 2.05 ], [ -6.68, 13.78, -2.98, -.29, 2.63 ], [ -6.68, 13.78, -1.57, -.083, 1.4 ], [ -10.96, 13.78, -1.23, -.099, 1.07 ], [ -13.94, 13.78, -.32, -.088, 1.9 ], [ -13.94, 13.78, -1.57, -.116, 1.14 ], [ -16.34, 13.78, -2.557, -.19, 2.31 ], [ -16.34, 13.78, 1.57, -.083, 2.112 ], [ -8.51, 13.78, 1.57, -.074, .07 ], [ 0, 13.78, 0, .415, 1.92 ], [ 0, 7.54, -1.41, -.12, 1.62 ], [ 0, 7.54, 0, .292, 1.44 ], [ 0, 0, .11, 1.543, 3.1 ], [ 0, 0, 0, .015, 1.7 ] ];

function walk15() {
  jumpTo(28);
  route = shopWay15;
  walkingAuto = !0;
  way = 0;
  hold = 0;
  stuck = 0;
  $("start").textContent = "停下自由走";
  $("hint").style.opacity = 0;
}

cross14 && stops.push([ "正街铺面", 0, 24.4, 0, .248 ], [ "粮杂铺门口", -.78, 14.86, 1.378, .046 ], [ "粮杂铺柜台", 6.25, 14.08, .1, -.15 ], [ "晾晒院", 10.77, 14.3, 1.3, -.12 ], [ "石磨", 13.93, 13.9, -.53, -.33 ], [ "粮斗", 6.35, 13.3, 2.99, -.3 ], [ "布铺门口", .65, 15.62, -1.181, .038 ], [ "布铺裁台", -6.26, 13.06, -2.92, -.23 ], [ "晾布院", -10.64, 14.65, -1.19, -.13 ], [ "木织机", -16.15, 13.51, -2.56, -.17 ], [ "布柜", -6.5, 14.28, -.07, -.16 ], [ "茶棚", -.14, 8.32, -1.21, -.117 ], [ "街边水井", -.19, 33.87, 1.165, -.238 ], [ "粮仓", 16.39, 13.78, .685, -.207 ]);

const at16 = z => [ mainX16(z), z ];

const [w16, e16] = [ arms16.find(a => a[2] < 0 && Math.abs(a[1] + 288) < 1), arms16.find(a => a[2] > 0 && Math.abs(a[1] + 297) < 1) ];

const across16 = (r, t) => [ r[0] + r[2] * t, r[1] + r[3] * t ];

cross14 && stops.push([ "西街口", ...across16(w16, 14), 1.57, .015 ], [ "中东门街口", ...across16(e16, 14), -1.555, .024 ], [ "上东门街口", ...at16(-473), .159, .056 ], [ "正街南望", ...at16(98), Math.PI, .036 ], [ "正街北望", ...at16(-276), .033, .068 ], [ "正街南段", ...at16(117), .035, .057 ]);

const access22 = [ [ 110, 223.23 ], [ 116, 223.23 ], [ 133.52, 223.23 ], [ 133.52, 230 ] ];

const turn22 = [ [ KX + 3.78, KZ - 2.13 ], [ KX + 3.78, KZ - 3.71 ], [ KX - 3.78, KZ - 3.71 ], [ KX - 3.78, KZ + 2.12 ] ];

const around22 = [ [ -350, 230 ], [ -375, 206 ], [ -375, -155 ], penEdge22.q(24.69), penEdge22.q(23.79, -1.86), penEdge22.q(20.21, -1.86), penEdge22.q(19.31), [ -359, -610 ], [ -334, -648 ], [ -5, -663 ], [ 6, -688 ], [ 355, -688 ], [ 355, -335 ], [ 375, -309 ], [ 375, -212 ], [ 356, -186 ], [ 356, 40 ], ...Array.from({
  length: 11
}, (_, i) => bowed22(i + 1)), ...turn22, ...Array.from({
  length: 6
}, (_, i) => bowed22(i + 13)) ];

const loop22 = [ ...access22, ...around22, ...access22.slice().reverse() ];

const kPath22 = [ ...access22, ...around22.slice(-6).reverse(), [ KX - 3.78, KZ + 2.12 ], [ KX - 3.78, KZ ], [ KX - 2.08, KZ ], [ KX - 1.94, KZ - 1.94 ], [ KX, KZ - 2.53 ] ];

const toRamp22 = [ [ 349, -10 ], [ 349, 40 ], [ 344, 60 ], [ 340, 84 ], [ 336, 99 ], [ 332.9, 114 ], [ 331.8, 117 ], ...Array.from({
  length: 13
}, (_, i) => [ 166 + 180 * Math.cos((i + 6) * Math.PI / 36), 40 + 180 * Math.sin((i + 6) * Math.PI / 36) ]), [ 110, 220 ] ];

let action22 = null;

function follow22(points, style, done) {
  stopAuto();
  resetKeys();
  $("jump").open && $("jump").close();
  $("fortPlan18")?.open && $("fortPlan18").close();
  $("nav22")?.open && $("nav22").close();
  const a = points.map(([x, z]) => [ x, z ]);
  route = a;
  action22 = {
    a: a,
    style: style,
    done: done
  };
  way = hold = stuck = 0;
  walkingAuto = !0;
  dirty = !0;
  $("start").textContent = "停下自由走";
  $("hint").style.opacity = 0;
}

function walk22(what) {
  jumpTo("down" === what ? stops.findIndex(s => "南墙墙顶" === s[0]) : 65);
  "loop" === what ? follow22(loop22, "loop") : "down" === what ? follow22(access22.slice().reverse(), "steps") : follow22(access22, "steps", () => {
    yaw = -Math.PI / 2;
    tilt = -.065;
    dirty = !0;
  });
}

function mode22() {
  if (cross14 && !inPhoto) {
    if (loft34.route) return "停下自由走";
    const t = place34();
    if (t) return location34(t).v >= t.levels.length - 1 ? "原路下楼" : "登到顶层";
  }
  if (!cross14 || onTower || inPhoto) return "市楼";
  if (walkingAuto) return "停下自由走";
  if ([ 73, 75, 76, 114, 115 ].includes(lastSpotIndex) && ph > 0) return "回地面";
  const r = Math.hypot(px - KX, pz - KZ);
  return ph > 9 && r < 5.12 ? "下旋梯" : ph > 6.7 && r < 4.95 ? "上旋梯" : ph > 0 && ph < 7 && Math.abs(pz - 223.23) < 1.23 ? Math.sin(yaw) > 0 ? "继续登墙" : "下城墙" : ph > 6.7 && Math.hypot(px - 133.52, pz - 230) < 8 ? "下城墙" : ph > 6.7 ? "墙上选路" : px >= 102 && px <= 116.1 && Math.abs(pz - 223.23) < 2 ? "登城墙" : r < 33 || gates18.some(g => Math.hypot(px - g.x, pz - g.z) < 24) ? "去登墙处" : "市楼";
}

function descend22() {
  stopAuto();
  resetKeys();
  route = tower17;
  way = route.length - 1;
  walkingAuto = !0;
  descending22 = !0;
  spiral18 = .001;
  $("start").textContent = "停下自由走";
}

function context22() {
  if (document.querySelector("dialog[open]")) return;
  const k = mode22();
  if (cross14 && [ "市楼", "原路下楼", "登到顶层" ].includes(k)) return travel34(place34() || loft34.buildings[0], "原路下楼" === k ? 0 : null);
  if ("市楼" === k) return function() {
    stopAuto();
    resetKeys();
    if (onTower) {
      const v = lastStreet || [ .17, 13.5, 0, 0, .44, !1 ];
      lastStreet = null;
      resumeView(v);
    } else {
      lastStreet = [ px, pz, ph, yaw, tilt, onTower ];
      resumeView([ cross14 ? -.68 : -2.48, 3.31, footY, Math.PI + .127, cross14 ? -.24 : -.365, !0 ]);
      tell("市楼回廊");
    }
  }();
  if ("停下自由走" === k) return stopAuto();
  if ("回地面" === k) return jumpTo(lastSpotIndex >= 76 ? 1 : 62);
  if ("去登墙处" === k) return jumpTo(65);
  if ("墙上选路" === k) return openPane("nav22");
  if ("下旋梯" === k || "上旋梯" === k) {
    const down = "下旋梯" === k, start = down ? descend22 : spiralStart18;
    if (Math.hypot(px - KX, pz - KZ + (down ? 1.94 : 2.53)) < .04) return start();
    const path = function(down) {
      const at = (x, z) => [ KX + x, KZ + z ];
      const start = [ px, pz ], target = at(0, down ? -1.94 : -2.53);
      const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
      const reaches = (p, q) => {
        const n = Math.ceil(dist(p, q) / .06);
        for (let j = 1; j <= n; j++) {
          const x = p[0] + (q[0] - p[0]) * j / n, z = p[1] + (q[1] - p[1]) * j / n;
          if (!allow18(x, z, ph) || !allow18(x, z - (q[1] - p[1]) / n, ph)) return !1;
        }
        return !0;
      };
      if (reaches(start, target)) return [ target ];
      const nodes = [ start, target ];
      for (let i = 0; i < 32; i++) {
        const a = i * Math.PI / 16, c = Math.cos(a), s = Math.sin(a);
        const r = down ? 1.958 : 2.08;
        nodes.push(at(c * r, s * r));
      }
      if (!down) for (let t of [ -3.73, -2.04, 0, 2.04, 3.73 ]) nodes.push(at(-3.73, t), at(3.73, t), at(t, -3.73), at(t, 3.73));
      const score = nodes.map(() => 1 / 0), via = [], seen = new Set;
      score[0] = 0;
      for (;;) {
        let i = -1;
        for (let j = 0; j < nodes.length; j++) !seen.has(j) && score[j] < (score[i] ?? 1 / 0) && (i = j);
        if (i < 0) return null;
        if (1 === i) {
          const path = [];
          for (;i; ) {
            path.unshift(nodes[i]);
            i = via[i];
          }
          return path;
        }
        seen.add(i);
        for (let j = 1; j < nodes.length; j++) if (!seen.has(j)) {
          const v = score[i] + dist(nodes[i], nodes[j]) + .035;
          if (v < score[j] && reaches(nodes[i], nodes[j])) {
            score[j] = v;
            via[j] = i;
          }
        }
      }
    }(down);
    return path ? follow22(path, "gallery", start) : openPane("nav22");
  }
  return "下城墙" === k ? follow22(ph < 6.73 || px < 132.08 && pz < 225 ? [ [ 116, 223.23 ], [ 110, 223.23 ] ] : [ ...Math.abs(px - 133.52) > 1.02 && pz >= 229.17 + .32 ? [ [ px, 230 ], [ 133.52, 230 ] ] : [], [ 133.52, 223.23 ], [ 116, 223.23 ], [ 110, 223.23 ] ], "steps") : "登城墙" === k || "继续登墙" === k ? follow22(ph > 0 ? access22.slice(2) : [ [ Math.min(px, 115.82), 223.23 ], ...access22.slice(1) ], "steps", () => {
    yaw = -Math.PI / 2;
    tilt = -.065;
    dirty = !0;
  }) : void 0;
}

let descending22 = !1;

const tower17 = [ [ 0, 17, 0, .46, 1.2 ], [ 0, 6, 0, .23, .12 ], [ 0, 0, 0, .1, .4 ], [ 0, 0, -1.57, .04, 1.24 ], [ 0, 0, 0, 1.56, 2.03 ], [ 0, 0, 1.57, .06, 1.61 ], [ 7, 0, 1.3, .054, .17 ], [ 17, -2.7, 1.24, .06, .15 ], [ 35, -8.8, 1.54, .025, .2 ], [ 90, -10, 1.53, .019, .06 ], [ 307, -10, 0, .235, 1.87 ], [ KX, KZ - 1.94, 0, -.115, 1.65 ] ];

const anchors17 = [ [ "魁星楼", KX - 9, KZ - 15.588, Math.PI - .524, .336 ], [ "东南墙头", ...bowed22(11), -2.1, .232, 7 ], [ "楼西街", -14, -1.78, 1.699, .367 ], [ "市楼十字口", 0, 0, Math.PI / 2, .092 ], [ "上西门街", ...across16(arms16[0], 15), 1.66, .044 ], [ "上东门街", ...across16(arms16[1], 15), -1.482, .034 ], [ "下西门街", -230, -132, -Math.PI / 2, .044 ], [ "下东门街", 145, -10, Math.PI / 2, .055 ], [ "明柱与木梯", KX, KZ - 2.53, 3.14, .094, 7 ], [ "竖笔", ...penEdge22.q(28.93), Math.atan2(-penEdge22.c, -penEdge22.s), .071, 7 ], ...gates18.map(g => [ g.title, ...g.E.q(g.t, "上西门" === g.title ? 13.56 : 16.05), -g.a, .283 ]), [ "登墙石阶", 110, 223.23, 1.57, .29 ], [ "魁星楼回廊", KX, KZ - 1.94, -.734, -.179, 11.4 ], [ "下东门墙头", ...e18.q(gates18[2].t + 15.36), 3.11, .075, 7 ], [ "上东门街牌楼", ...across16(arms16[1], 32), 1.657, .254 ], [ "西南门街牌楼", -288, 130, 0, .208 ], [ "李氏石牌楼", 169, -10, Math.PI / 2, .205 ], [ "正南门内", -12.34, 210, Math.PI, .243 ], [ fair25 ? "楼东街 · 逢集" : "楼东街 · 平日", 39.18, -9.261, 1.64, .077 ], front27(gates18[4]), [ "瓮城南口", ...w18.q(gates18[5].t + 16.12, 11), -Math.PI / 2 - w18.a, .242 ], [ "脊上陶俑", ...gates18[4].E.q(gates18[4].t, 5.3), 0, 0, 13.13 ], [ "市楼洪钟", -1.017, 1.168, .729, -.246, 10.36 ] ];

for (const i of [ 1, 6, 7, 8 ]) {
  precinctStops19[i][1] += 132;
  precinctStops19[i][2] -= 7;
}

precinctStops19[1] = [ "兴国寺", -71, -18.4, 0, .17 ];

const extra19 = [ ...precinctStops19, [ "子夏庙", 50, -509.4, 0, .192 ], [ "仁岩小学 · 子夏庙内", 50, -523.437, -.024, -.142 ], [ "子夏庙戏台", 51.16, -509.1, -3.041, .243 ], [ "子夏庙山门", 50, -485.68, 0, .472 ], ...outerStops19, ...extraSites22, [ "街口", -82, -10, 1.138, .313 ], [ "南墙墙顶", 133.52, 230, -1.57, -.091, 7 ], [ "兴国寺铁佛", -71, -104.4, 0, .235 ], [ "楼西街北折处", -197.45, -14.57, -.165, .038 ] ];

if (cross14) {
  stops.push(...anchors17, ...extra19);
  stops.push([ "市楼 · 正街", .3, 19, -.012, .295 ], [ "俯瞰正街", -27, innerWidth < innerHeight ? 89 : 35, innerWidth < innerHeight ? .02 : .112, -.265, 22 ], [ "市楼 · 檐角", 6.52, 6.61, -.782, -.05, 12.85 ]);
}

let spiral18 = 0;

function spiralStart18() {
  jumpTo(56);
  route = tower17;
  way = route.length - 1;
  hold = stuck = 0;
  walkingAuto = !0;
  spiral18 = .001;
  $("start").textContent = "停下自由走";
  $("hint").style.opacity = 0;
}

function leave21(i) {
  const g = gates18[i], out = Math.PI - g.a;
  return [ [ ...g.E.q(g.t, -12.5), out, .246, 1.08 ], [ g.x, g.z, out, .082, .17 ], [ ...g.E.q(g.t, 16.05), -g.a, .287, 2.08 ] ];
}

const east21 = [ [ 0, 0, 1.57, .064, 1.08 ], [ 7, 0, 1.31, .048, .08 ], [ 17, -2.7, 1.247, .048, .08 ], [ 35, -8.8, 1.542, .047, .06 ], [ 90, -10, 1.57, .038, .03 ], [ 169, -10, 1.57, .199, 1.25 ], [ 180, -10, 1.57, .051, .06 ], [ 307, -10, 0, .227, 1.96 ], [ 307, -10, 1.57, .061, .92 ], ...leave21(2) ];

const trails21 = [ [ [ 0, 0, -1.57, .064, 1.08 ], [ -8, 0, -1.278, .042, .09 ], [ -16, -2.4, -1.092, .045, .08 ], [ -27, -8.1, -1.15, .048, .06 ], [ -41, -15.1, -1.454, .038, .03 ], [ -45, -15.58, -1.69, .04, .03 ], [ -58, -14, -1.57, .04, .03 ], [ -71, -14, 0, .196, 1.94 ], [ -71, -14, -1.57, .043, .95 ], [ -195.8, -14, -1.57, .023, .51 ], [ -197.44, -14.57, -.58, .027, .24 ], [ -198, -16.2, 0, .048, .72 ], [ -198, -129.8, 0, .033, .69 ], [ -198.55, -131.47, -.88, .032, .27 ], [ -200.21, -132, -1.57, .044, .94 ], ...leave21(6) ], [ [ 0, 0, Math.PI, .064, 1.08 ], ...axis16.filter(v => v[1] > 0 && v[1] < 200).map(([x, z]) => [ x, z, Math.PI + .061, .042, .045 ]), ...leave21(3) ], east21 ];

function tour16(a) {
  if (a === tower17) {
    $("map7").open && $("map7").close();
    return function() {
      jumpTo(1);
      follow22([ ...tower17.slice(0, 11), ...toRamp22, ...kPath22 ], "temples", spiralStart18);
    }();
  }
  jumpTo(trails21.includes(a) ? 51 : 113);
  route = a;
  way = 0;
  hold = 0;
  stuck = 0;
  walkingAuto = !0;
  [px, pz, yaw, tilt] = route[0];
  sunAt(px, pz);
  dirty = !0;
  $("start").textContent = "停下自由走";
  $("hint").style.opacity = 0;
  $("map7").open && $("map7").close();
}

function shopFloor15(x, z) {
  return !cross14 || onTower || inPhoto || z < 9.865 || z > 17.76 || Math.abs(x) > 20 ? 0 : .125 * clamp(1.348 * (Math.abs(x) - 2.623), 0, 1) + .035 * clamp(2.265 * (Math.abs(x) - 15.86), 0, 1);
}

let px, pz, ph, yaw, tilt, soundContext, master, noiseBuf, hintTimer, walkingAuto = !1, way = 1, walked = 0, prevTime = 0, lastName = "", soundOn = !1, bob = 0;

const keyDown = new Set, coarse = matchMedia("(pointer:coarse)").matches || innerWidth < 760;

let joyX = 0, joyY = 0, drag = null, joyPointer = null, stepAt = 0, lastTouch = 0;

function fit() {
  if (renderer) {
    camera.aspect = innerWidth / innerHeight;
    camera.fov = innerWidth < innerHeight ? 78 : 64;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(1.48, devicePixelRatio, Math.sqrt(226e4 / (innerWidth * innerHeight))));
    renderer.setSize(innerWidth, innerHeight, !1);
    if (cross14 && mark27() >= 0) {
      const p = front27(gates18[mark27()]);
      stops[lastSpotIndex] = p;
      px = p[1];
      pz = p[2];
    }
    dirty = !0;
  }
}

function openPane(n) {
  stopAuto();
  resetKeys();
  $(n).showModal();
  $(n).scrollTop = 0;
}

function resetKeys() {
  keyDown.clear();
  drag = null;
  releaseJoy();
}

function full() {
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {});
}

function clean() {
  document.body.classList.toggle("clean");
}

function tell(s) {
  clearTimeout(hintTimer);
  $("alert").textContent = s;
  $("alert").style.opacity = 1;
  hintTimer = setTimeout(() => $("alert").style.opacity = 0, 1700);
}

function stopAuto() {
  if (cross14 && loft34.route) {
    loft34.route = null;
    dirty = !0;
    bob = 0;
  }
  descending22 = !1;
  action22 = null;
  if (spiral18) {
    const top = ph >= 9.2;
    spiral18 = 0;
    px = KX;
    pz = KZ - (top ? 1.94 : 2.53);
    ph = top ? 11.4 : 7;
    bob = 0;
    dirty = !0;
  }
  walkingAuto = !1;
  $("start").textContent = "沿街走一圈　›";
}

function jumpTo(i) {
  if (cross14) {
    wind33.zoom = 1;
    $("scale33") && ($("scale33").textContent = "1×");
  }
  zoomed14 = !1;
  cross14 && stops27.includes(i) && (stops[i] = front27(gates18[stops27.indexOf(i)]));
  clearTimeout(hintTimer);
  $("alert").style.opacity = 0;
  onTower = !1;
  lastStreet = null;
  lastSpotIndex = i;
  stopAuto();
  resetKeys();
  $("jump").open && $("jump").close();
  let [name, x, z, a, p, h = 0] = stops[i];
  px = x;
  pz = z;
  ph = h;
  yaw = a;
  tilt = p;
  bob = 0;
  renderer && sunAt(px, pz);
  dirty = !0;
  lastName = name;
  $("here").textContent = name;
}

function toggleAudio() {
  if (!soundContext) {
    const c = soundContext = new AudioContext;
    master = c.createGain();
    master.gain.value = .01;
    master.connect(c.destination);
    let buf = noiseBuf = c.createBuffer(1, 4 * c.sampleRate, c.sampleRate), a = buf.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = 2 * Math.random() - 1;
    let loop = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = "lowpass";
    f.frequency.value = 630;
    g.gain.value = .213;
    loop.buffer = buf;
    loop.loop = !0;
    loop.connect(f);
    f.connect(g);
    g.connect(master);
    loop.start();
    let osc = c.createOscillator(), gain = c.createGain();
    osc.frequency.value = .153;
    gain.gain.value = 345;
    osc.connect(gain);
    gain.connect(f.frequency);
    osc.start();
  }
  soundContext.resume();
  soundOn = !soundOn;
  master.gain.setTargetAtTime(soundOn ? .5 : 0, soundContext.currentTime, .08);
  $("sound").textContent = soundOn ? "关声音" : "开声音";
}

function footsteps() {
  if (!soundOn) return;
  let c = soundContext, s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(), t = c.currentTime;
  s.buffer = noiseBuf;
  f.type = "lowpass";
  f.frequency.value = ph > 0 ? 900 : shopFloor15(px, pz) > .1 ? 780 + 105 * Math.random() : 480 + 210 * Math.random();
  s.connect(f);
  f.connect(g);
  g.connect(master);
  g.gain.setValueAtTime(.65, t);
  g.gain.exponentialRampToValueAtTime(1e-4, t + .244);
  s.start(t, 3 * Math.random(), .27);
}

function releaseJoy() {
  joyX = joyY = 0;
  joyPointer = null;
  $("stick").style.transform = "";
}

function joyMove(e) {
  if (e.pointerId !== joyPointer) return;
  const r = $("joy").getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.max(35, Math.hypot(x, y));
  joyX = x / d;
  joyY = -y / d;
  $("stick").style.transform = "translate(" + 34 * joyX + "px," + 34 * -joyY + "px)";
}

$("joy").onpointerdown = e => {
  stopAuto();
  joyPointer = e.pointerId;
  $("joy").setPointerCapture(e.pointerId);
  joyMove(e);
};

$("joy").onpointermove = joyMove;

$("joy").onpointerup = $("joy").onpointercancel = $("joy").onlostpointercapture = releaseJoy;

view.onpointerdown = e => {
  if (0 === e.button) {
    stopAuto();
    view.setPointerCapture(e.pointerId);
    drag = [ e.clientX, e.clientY, e.pointerId ];
    if ("touch" === e.pointerType) {
      let now = performance.now();
      lastTouch && now - lastTouch < 280 && clean();
      lastTouch = now;
    }
  }
};

view.onpointermove = e => {
  if (drag && drag[2] === e.pointerId) {
    yaw -= .0044 * (e.clientX - drag[0]) / wind33.zoom;
    tilt = clamp(tilt + .0039 * (e.clientY - drag[1]) / wind33.zoom, -1.52, cross14 ? .5 * Math.PI : 1.53);
    drag = [ e.clientX, e.clientY, e.pointerId ];
    dirty = !0;
  }
};

view.onpointercancel = view.onpointerup = view.onlostpointercapture = e => {
  drag?.[2] === e.pointerId && (drag = null);
};

view.ondblclick = e => {
  coarse && 0 !== navigator.maxTouchPoints || clean();
};

view.oncontextmenu = e => e.preventDefault();

view.onwheel = e => {
  e.preventDefault();
  stopAuto();
  cross14 && (e.ctrlKey || e.altKey) ? magnify33(wind33.zoom * Math.exp(.002 * -e.deltaY)) : advance(Math.sin(yaw), -Math.cos(yaw), clamp(.012 * -e.deltaY, -2, 2));
};

addEventListener("keydown", e => {
  if (!document.querySelector("dialog[open]")) if ("KeyG" !== e.code || e.repeat || !doors34.near) if ("KeyG" !== e.code || e.repeat || !$("oper25") || $("oper25").hidden) {
    "KeyH" !== e.code || e.repeat || clean();
    if ("Escape" === e.code) {
      stopAuto();
      document.body.classList.remove("clean");
    }
    "KeyM" !== e.code || e.repeat || plan18();
    "KeyF" !== e.code || e.repeat || full();
    if ("Space" === e.code && !e.repeat) {
      e.preventDefault();
      begin();
    }
    if ([ "KeyW", "KeyS", "KeyD", "KeyA", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "ShiftLeft", "ShiftRight" ].includes(e.code)) {
      e.preventDefault();
      stopAuto();
      keyDown.add(e.code);
    }
  } else setDoor25(!open25); else moveDoor34();
});

addEventListener("keyup", e => keyDown.delete(e.code));

addEventListener("blur", resetKeys);

addEventListener("resize", fit);

function advance(dx, dz, amt) {
  if (cross14 && !inPhoto && !walkingAuto) {
    const t = place34(px, pz, ph, 8.1);
    if (t) return function(t, dx, dz, amt) {
      const n = Math.max(1, Math.ceil(Math.abs(amt) / .033)), bx = px, bz = pz;
      for (let j = 0; j < n; j++) {
        const step = (u, v) => {
          let x = px + u, z = pz + v, xx = x - t.x, zz = z - t.z;
          let hh = height34(t, xx, zz, ph);
          if (null === hh) {
            if (ph > .178 || !passes(x, z, 0)) return;
            hh = 0;
          }
          if (!(Math.abs(hh - ph) > .189)) {
            px = x;
            pz = z;
            ph = hh;
          }
        };
        dx && step(dx * amt / n, 0);
        dz && step(0, dz * amt / n);
      }
      const length = Math.hypot(px - bx, pz - bz);
      if (length) {
        walked += length;
        if (walked > stepAt) {
          footsteps();
          stepAt = walked + (ph > .03 ? .341 : .714);
        }
        bob = .012 * Math.sin(9 * walked);
        dirty = !0;
        Math.hypot(px - sun.target.position.x, pz - sun.target.position.z) > 17 && sunAt(px, pz);
      }
    }(t, dx, dz, amt * (ph > 0 ? .396 : .883));
  }
  if (cross14 && !onTower && !inPhoto && !walkingAuto && mark27() >= 0) {
    jumpTo(58 + mark27());
    spot();
    return;
  }
  if (cross14 && !onTower && !inPhoto && !walkingAuto && [ 75, 76, 114, 115 ].includes(lastSpotIndex) && ph > 0) {
    jumpTo(lastSpotIndex >= 76 ? 1 : 62);
    return;
  }
  if (inPhoto) return;
  if (onTower) return function(dx, dz, amt) {
    let steps = Math.ceil(Math.abs(amt) / .07);
    let before = walked;
    for (let i = 0; i < steps; i++) {
      let x = px + dx * amt / steps, z = pz + dz * amt / steps;
      if (circuit(x, pz)) {
        walked += Math.abs(px - x);
        px = x;
      }
      if (circuit(px, z)) {
        walked += Math.abs(pz - z);
        pz = z;
      }
    }
    if (walked > stepAt) {
      footsteps();
      stepAt = walked + .68;
    }
    if (before !== walked) {
      bob = .014 * Math.sin(8 * walked);
      dirty = !0;
    }
  }(dx, dz, .54 * amt);
  homeLabel(px, pz) && !walkingAuto && (amt *= pz < 23.41 ? .52 : .8);
  let n = Math.ceil(Math.abs(amt) / .105);
  for (let i = 0; i < n; i++) {
    let x = px + dx * amt / n, z = pz + dz * amt / n, h = elevation(x, pz, ph);
    if (Math.abs(h - ph) < .22 && passes(x, pz, h)) {
      px = x;
      ph = h;
    }
    h = elevation(px, z, ph);
    if (Math.abs(h - ph) < .22 && passes(px, z, h)) {
      pz = z;
      ph = h;
    }
  }
  walked += Math.abs(amt);
  if (walked > stepAt) {
    footsteps();
    stepAt = walked + .799;
  }
  bob = .019 * Math.sin(7.86 * walked);
  Math.hypot(px - sun.target.position.x, pz - sun.target.position.z) > 22.5 && sunAt(px, pz);
  dirty = !0;
}

function spot() {
  $("here").toggleAttribute("data-grove", !!poplar35.nameAt(px,pz) && ph < .08);
  cross14 && showDoor34();
  state25();
  cross14 && function() {
    const bar = $("compare18"), i = mark27();
    bar && (bar.hidden = inPhoto || i < 0);
  }();
  focusLabel();
  if (inPhoto) return;
  if (cross14) {
    const t = place34();
    if (t) {
      lastName = function(t) {
        const pos = location34(t);
        return innerWidth < 630 ? t.name + " · " + ("市楼回廊" === pos.txt ? "回廊" : pos.txt.split(" · ").at(-1)) : (pos.txt.startsWith("市楼") ? "" : t.name + " · ") + pos.txt;
      }(t);
      $("here").textContent = lastName;
      return;
    }
    if (0 === ph && Math.abs(px - loft34.buildings[0].sx) < 1.07 && pz < -cityHalf28 - 1.22 && pz > -cityHalf28 - 4.02) {
      lastName = innerWidth < 630 ? "市楼 · 北侧门" : "市楼 · 北侧门前";
      $("here").textContent = lastName;
      return;
    }
  }
  if (onTower) {
    lastName = "市楼回廊";
    $("here").textContent = lastName;
    return;
  }
  // On the two bridge decks, the landmark across the moat can be closer than the gate.
  if (cross14 && ph < .08) {
    for (const index of [2, 4]) {
      const gate = gates18[index];
      const [along, outside] = gate.E.uv(px, pz);
      if (Math.abs(along - gate.t) < 2.32 && outside >= 4 && outside <= 16.24) {
        lastName = gate.title;
        $("here").textContent = lastName;
        return;
      }
    }
  }
  let label = ph > 7.12 ? "城墙上" : ph > .08 ? "登城石阶" : Math.abs(px) < 6 && Math.abs(pz) < 10 ? "市楼" : px > 24 && px < 41 && pz < 11 && pz > -14 ? "魁星楼" : Math.abs(pz - 8) < 6 && px > 6 ? "楼东街" : Math.abs(pz - 8) < 6 && px < -13 && px > -37 ? "集市" : Math.abs(px) < 8 ? "正街" : "仁岩堡";
  label = cross14 && function() {
    if (lastSpotIndex === more24.get("#kui-ne") && 7 === ph && Math.hypot(px - KX, pz - KZ) < 7) return "奎星阁 · 东北面";
    if (7 === ph || ph < .1) for (let [i, g] of gates18.entries()) {
      const [u, v] = g.E.uv(px, pz);
      if (7 === ph && Math.abs(u - g.t) < 2.5 && Math.abs(v) < 2.1) return g.title + " · " + niches28[i];
      if (!ph && Math.abs(u - g.t - 3.88 * caveSign30()) < 1.67 && v < -3.18 && v > -12.82) return g.title + " · 更夫窑";
    }
    if (0 === ph && Math.hypot(px + 60.4, pz + 44.63) < 4.1) return "兴国寺 · 露井";
    if (0 === ph && Math.hypot(px + 82, pz + 65.51) < 5.1) return "兴国寺 · 寺钟";
    if (0 === ph && pz < -506 && pz > -520 && Math.abs(px + 373) < 7.8) return "上西门 · 瓮城";
    if (0 === ph && pz < -500 && pz >= -506 && Math.abs(px + 374) < 3.4) return "瓮城南向外门";
    if (0 === ph && pz < -657 && Math.abs(px - 34.16) < 8) return "正街北端 · 北墙无门";
    if (0 === ph && Math.abs(px - smallTemple25.x) < 5 && Math.abs(pz - smallTemple25.z) < 3.3) return "正街路西 · 小关帝庙";
    if (ph < .01) {
      for (let j of samples24) if (Math.abs(px - j.X) < j.right + .37 && Math.abs(pz - j.Z) < .5 * j.D + .18) {
        const v = (pz - j.Z) * j.s, x = (px - j.X) * j.s, sgn = j.key % 2 ? -1 : 1;
        if (v >= j.front) return j.caption + (j.key < 6 ? " · 院内" : " · 前院");
        if (j.key >= 6) return j.caption;
        const side = (j.right - .937) / 3 * 1.558 + .937;
        return j.caption + (x * sgn > side ? " · 炕房" : x * sgn < -side ? [ 2, 5 ].includes(j.key) ? " · 针线间" : " · 灶间" : " · 堂屋");
      }
      for (let q of sacredSites24) {
        let dx = px - q.X, dz = pz - q.Z, u = Math.cos(q.a) * dx - Math.sin(q.a) * dz, v = Math.sin(q.a) * dx + Math.cos(q.a) * dz;
        if (Math.abs(u) < .5 * q.w && v < 1.65 && v > -q.d) return q.title + ([ 21, 22, 24, 25 ].includes(q.id) ? " · 殿内" : " · 正殿");
      }
    }
    if (spiral18) return "魁星楼 · 旋梯";
    for (const [n, x, z] of extra19) if (n && Math.hypot(x - px, z - pz) < 5.7) return n;
    if (px > 291 && px < 323 && pz < -18 && pz > -114) return "李氏祠堂 · " + (pz < -98.42 ? "上院后部" : pz < -68 ? "上院 · 祖堂" : pz < -46 ? "二院" : "戏场院");
    if (px < -82.61 && px > -106.77 && pz < -31.42 && pz > -53.9) return "兴国寺 · 西南禅房院";
    if (px < -35 && px > -107 && pz < -27 && pz > -122) return "兴国寺";
    for (let q of annexes25) {
      let x = px - q.X, z = pz - q.Z;
      if (Math.abs(x * q.C - z * q.S) < q.w / 2 && Math.abs(z * q.C + x * q.S) < q.d / 2 + 1.17) return q.label;
    }
    if (Math.abs(px - 50) < 6.34 && pz <= -523.1 && pz > -530.22) return pz < -527.56 ? "子夏庙 · 北殿神龛" : "仁岩初小 · 子夏庙内";
    if (Math.abs(px - 50) < 12.68 && pz < -488.65 && pz > -533.72) return "子夏庙 · 仁岩小学旧址";
    for (const [title, id, offset, w, h, d] of outerSites19) {
      if (!title) continue;
      const g = gates18[id], [u, v] = g.E.uv(px, pz);
      if (v > 14 && v < d + 5 && Math.abs(u - g.t - offset) < .5 * w + 1) {
        if (2 === id && v > 19.85) {
          let u0 = u - g.t - offset;
          return v < 37.4 && Math.abs(u0) < 3 ? v < 34.4 ? "真武庙 · 影壁" : "真武庙 · 铜韦驮" : Math.abs(u0) > 6.9 && v > 34.87 && v < 43.72 ? "真武庙 · " + (u0 > 0 ? "北" : "南") + "天王殿" : Math.abs(u0) > 6.9 && v > 48.36 && v < 62.91 ? "真武庙 · " + (u0 > 0 ? "北厢" : "南厢") + "罗汉" : "真武庙 · " + (v < 46.19 ? "一进" : v < 64.49 ? "二进" : v < 78.47 ? "三进" : "四进");
        }
        return title;
      }
    }
    if (mark27() >= 0) return stops[lastSpotIndex][0];
    if (75 === lastSpotIndex && ph > 10) return "屋脊陶俑";
    if (76 === lastSpotIndex && ph > 10) return "市楼洪钟";
    if (lastSpotIndex >= 114 && ph > 8) return stops[lastSpotIndex][0];
    if (ph > 9) return "魁星楼回廊";
    if (0 === ph && Math.hypot(px - gates18[5].x, pz - gates18[5].z) < 22 && w18.uv(px, pz)[1] > 5) return "上西门瓮城";
    if (ph > 0 && ph < 6.98) return "登墙石阶";
    if (Math.hypot(px - KX, pz - KZ) < 17) return ph > 6 ? "魁星楼" : "魁星楼下";
    if (Math.hypot(px - pen18[0], pz - pen18[1]) < 15) return "竖笔";
    for (const g of gates18) if (Math.hypot(px - g.x, pz - g.z) < 19) return g.title + (ph > 5 ? "墙头" : "");
    if (ph > 6) return [ "东墙", "东墙", "中东墙", "东墙", "东墙", "北墙", "北墙折角", "北墙", "西北角", "西墙", "西墙", "西南角", "南墙" ][closest22(px, pz).e.i] || "东南弧墙";
    if (fair25 && pz < -13.8 && pz > -44.81 && Math.abs(px - mainX16(pz)) < 4.077) return "正街 · 逢集";
    if (fair25 && Math.abs(pz + 10) < 4.14 && px > 42 && px < 82) return "楼东街 · 逢集";
    if (fair25 && Math.abs(pz + 14) < 4.14 && px < -49 && px > -90) return "楼西街 · 逢集";
    if (px > 104 && px < 136 && pz > 218) return "登墙石阶";
    if (Math.abs(px + 288) < 6 && pz >= -17) return "西南门街";
    if (px > 340 && pz > 0) return "东墙内";
    if (pz > 205 && Math.abs(px - mainX16(pz)) >= 9) return "南墙内";
    if (Math.hypot(px - 180, pz + 10) < 6) return "李氏石牌楼";
    if (px < -196 && Math.abs(pz + 132) < 4) return "下西门街";
    if (Math.abs(px + 198) < 5 && pz < -14 && pz > -135) return "下西门街 · 折巷";
    if (px < -48 && Math.abs(pz + 14) < 4) return px < -201 ? "西南门街" : "楼西街";
    if (px > 39 && Math.abs(pz + 10) < 4) return "下东门街";
    if (pz > 33 && Math.abs(px - mainX16(pz)) < 4) return "正街 · 南门街";
    if (ph < .05) {
      for (let t28 of [ "field", "thresh", "sparse", "garden-east", "cao-field" ]) {
        const id28 = more24.get("#" + t28), v28 = stops[id28];
        if (v28 && Math.hypot(px - v28[1], pz - v28[2]) < 4.2) return v28[0];
      }
      for (let [k, x, z, w, d] of fields28) if (Math.hypot(px - x, pz - z) < .69 * Math.max(w, d)) return {
        bed: "菜畦",
        thresh: "打谷场",
        woodlot: "疏林",
        fallow: "荒草地"
      }[k];
    }
    return function(x, z) {
      let dist = 5, label = "";
      for (const t of ways24) {
        const along = (x - t.x) * t.c + (z - t.z) * t.s;
        if (along < -.9 || along > t.l + .9) continue;
        const d = Math.abs((x - t.x) * t.s - (z - t.z) * t.c);
        if (d < dist && d < .5 * t.street.w + .75) {
          dist = d;
          label = t.street.n;
        }
      }
      return label;
    }(px, pz) || (pz < -95 && Math.abs(px - mainX16(pz)) > 9 && !arms16.some(([x, z, s, k, h]) => (px - x) * s > 0 && Math.abs(pz - z - (px - x) * s * k) < h + 1) ? "堡内巷道" : "");
  }() || function(x, z) {
    if (!cross14) return "";
    if (z < -95 || z > 75) {
      for (let [u, v, s, m, h] of arms16) {
        const d = (x - u) * s;
        if (d >= -2.52 && Math.abs(z - v - m * d) < h + 1.25) {
          if (Math.abs(v + 292) < 11) return s > 0 ? "中东门街" : "西侧巷";
          if (Math.abs(v - 86) < 11) continue;
          if (Math.abs(v + 486) < 8) return Math.abs(x - u) < 2.2 ? "正街北段" : s > 0 ? "上东门街" : "上西门街";
          if (d > 5) return s > 0 ? "东侧巷" : "西侧巷";
        }
      }
      return "正街";
    }
    return "";
  }(px, pz) || function(x, z) {
    if (!cross14) return "";
    if (x < -2.16 && x > -5.94 && z > 4.85 && z < 9.6) return "茶棚";
    if (Math.hypot(x - 2.726, z - 32.52) < 2.85) return "街边水井";
    if (z < 9.86 || z > 17.76 || Math.abs(x) < 3.55 || Math.abs(x) > 20) return "";
    let a = Math.abs(x);
    return (x > 0 ? [ "粮杂铺", "晾晒院", "粮仓" ] : [ "布铺", "晾布院", "织房" ])[a < 9.66 ? 0 : a < 16.1 ? 1 : 2];
  }(px, pz) || function() {
    if (cross14) {
      if (Math.abs(px) < 2.2 && Math.abs(pz) < 2.2) return tilt > 1.12 ? "八角藻井" : "市楼下";
      if (Math.abs(px) < 6.1 && Math.abs(pz) < 3.89) return Math.abs(px) > 2.2 ? px > 0 ? "东券洞" : "西券洞" : pz > 0 ? "南券洞" : "北券洞";
      if (px > 6 && Math.abs(pz + Math.min(8.8, .313 * Math.max(0, px - 7)) + .018 * Math.max(px - 35, 0)) < 3.56) return px < 10 ? "楼东街口" : "楼东街";
      if (px < -6 && px > -49 && Math.abs(pz + Math.min(15.58, .48 * Math.max(0, -px - 9.5))) < 4.1) return "楼西街";
    } else {
      if (Math.abs(px) < 7 && Math.abs(pz) < 5) return "市楼";
      if (px >= -1.5 && px <= 4.5 && Math.abs(pz + 9) < 2.9) return "楼东街口";
      if (Math.abs(px - 1) < 3 && Math.abs(pz + 16) < 2.9) return "西巷口";
      if (px > 4.5 && Math.abs(pz + 8.8 + .018 * Math.max(0, px - 35)) < 3.55) return "楼东街";
      if (px < -3 && Math.abs(pz + 16.5) < 4.15) return "西巷";
    }
    return px > 31 && px < 40 && pz > -7 && pz < 60 ? "东侧窄巷" : pz < -50 && pz > -65 ? "北侧横街" : Math.abs(px) < 8 ? "正街" : "仁岩";
  }();
  label = homeLabel(px, pz) || label;
  if (cross14 && ph < .08) {
    const groveName = poplar35.nameAt(px, pz);
    if (groveName) label = innerWidth < 730 ? "杨林·示意" : groveName;
    Math.abs(px - 125) < 7.7 && pz < -447 && pz > -464 && (label = "张氏宗祠 · 正殿三间");
    Math.hypot(px - 302.458, pz + 111.816) < 1.87 && (label = "李祠 · 水井");
    Math.hypot(px - 311.5, pz + 108.79) < 1.19 && (label = "李祠 · 菜畦");
    Math.abs(px - 366) < 3.59 && Math.abs(pz + 10) < 2.05 && (label = "下东门桥 · 护城河");
    Math.hypot(px + 119.27, pz + 410.17) < 1.84 && (label = "王家巷 · 院内水缸");
  }
  if (cross14 && ph < .05 && !inPhoto) {
    const close = doors34.near;
    if (close) {
      const nm = close.title || ("gate" === close.kind ? "宅院大门" : "street" === close.kind ? "沿街民房" : "main" === close.kind ? "院中正房" : "院中厢房");
      label = innerWidth < 640 ? nm : nm + " · 门前";
    }
    for (let q of homes34.buckets?.get(197 * Math.floor(px / 10) + Math.floor(pz / 10)) || []) {
      const [u, v] = local34(q, px, pz);
      if (Math.abs(u) < .5 * q.w && Math.abs(v) < .5 * q.d) {
        label = "street" === q.kind ? "沿街民房" : "main" === q.kind ? "院中正房" : "院中厢房";
        break;
      }
    }
  }
  Math.hypot(px, pz) < 4.91 && ph < .35 && (label = tilt > 1.12 ? "市楼 · 藻井" : "市楼十字");
  0 === ph && Math.hypot(px - KX, pz - KZ) < 21 && (label = "魁星楼下");
  0 === ph && Math.abs(pz + 10) < 4.21 && px >= 38 && px < 83 && (label = "楼东街 · 逢集");
  0 === ph && Math.abs(px) < 4 && pz >= 14 && pz < 23.5 && (label = "正街 · 望市楼");
  mark27() >= 0 && (label = stops[lastSpotIndex][0]);
  if (lastName !== label) {
    $("here").textContent = label;
    lastName = label;
  }
}

const crossPath = [ [ .47, 28.1 ], [ .15, 14 ], [ 0, 5.5 ], [ 0, 0 ], [ 0, 0 ], [ 0, 0 ], [ 7, 0 ], [ 17, -2.7 ], [ 30, -7.12 ], [ 17, -2.7 ], [ 7, 0 ], [ 0, 0 ], [ -8, 0 ], [ -16, -2.4 ], [ -27, -8.1 ], [ -16, -2.4 ], [ -8, 0 ], [ 0, 0 ], [ .5, -13 ], [ 1.3, -29 ], [ .5, -13 ], [ 0, 0 ], [ 0, 7 ], [ .4, 25.5 ] ];

const villageRoute = cross14 ? crossPath : [ [ .47, 28.1 ], [ .1, 17 ], [ 0, 7 ], [ 0, 0 ], [ .5, -6 ], [ .95, -9 ], [ 24, -9 ], [ .96, -9 ], [ 1, -16.1 ], [ -25, -17 ], [ 1, -16.1 ], [ 1.45, -34 ], [ 1, -16 ], [ .55, -6 ], [ 0, 3 ], [ .4, 25.5 ] ];

let route = villageRoute, hold = 0, stuck = 0;

const eastRoute = cross14 ? [ [ .47, 28.1 ], [ .15, 14 ], [ 0, 5.5 ], [ 0, 0 ], [ 0, 0 ], [ 0, 0 ], [ 7, 0 ], [ 17, -2.7 ], [ 35, -8.8 ], [ 50, -9.35 ], [ 35, -8.8 ], [ 17, -2.7 ], [ 7, 0 ], [ 0, 0 ], [ 0, 8 ], [ .47, 28.1 ] ] : [ [ .47, 28.1 ], [ 0, 15.5 ], [ 0, 6 ], [ 0, 0 ], [ .55, -6 ], [ 1, -9 ], [ 19, -8.93 ], [ 35, -8.8 ], [ 50, -9.35 ], [ 35, -8.8 ], [ 15.1, -10.18 ], [ 1, -9 ], [ .38, -5 ], [ 0, 0 ], [ 0, 8 ], [ .47, 28.1 ] ];

function begin() {
  if (walkingAuto) stopAuto(); else {
    route = villageRoute;
    jumpTo(0);
    walkingAuto = !0;
    way = 1;
    hold = 0;
    stuck = 0;
    $("start").textContent = "停下自由走";
    $("hint").style.opacity = 0;
  }
}

function approach(x, t, dt) {
  return x + Math.atan2(Math.sin(t - x), Math.cos(t - x)) * Math.min(1, 3.1 * dt);
}

function guide(dt) {
  if (cross14 && loft34.route) return function(dt) {
    const H = loft34.route, o = H.points[H.i];
    if (!o) {
      stopAuto();
      spot();
      return;
    }
    const update = () => {
      H.s = 0;
      H.i++;
      H.wait = 0;
      H.v = 0;
    };
    const dx = o.x - px, dz = o.z - pz, dy = o.y - ph, d = Math.hypot(dx, dz), L = Math.hypot(d, dy);
    const slope = "up" === o.style || "down" === o.style, flat = "street" === o.style, focus = o.last;
    const aim = focus ? focus[3] : Math.atan2(dx, -dz), pitch = focus ? focus[4] : "up" === o.style ? .698 * clamp((dy - .163) / 1.831, 0, 1) - .462 : "down" === o.style ? -.836 : flat ? .028 : -.243;
    const turn = Math.atan2(Math.sin(aim - yaw), Math.cos(aim - yaw)), change = Math.min(1, dt * (focus ? 3.32 : 5.19));
    yaw += clamp(turn * change, 3.41 * -dt, 3.41 * dt);
    tilt += clamp((pitch - tilt) * change, 2.16 * -dt, 2.16 * dt);
    dirty = !0;
    if (focus) {
      H.wait += dt;
      bob *= .7;
      if (H.wait > (H.i === H.points.length - 1 ? .66 : 1.325) && Math.abs(turn) < .045) {
        yaw = aim;
        tilt = pitch;
        update();
        if (H.i === H.points.length) {
          stopAuto();
          spot();
        }
      }
      return;
    }
    if (L < .002) {
      px = o.x;
      pz = o.z;
      ph = o.y;
      update();
      return;
    }
    const speed = slope ? 1.397 : flat ? 2.578 : 1.46;
    let part = Math.min(1, dt * speed * clamp(1.037 * (1.91 - Math.abs(turn)), 0, 1) / L);
    px += part * dx;
    pz += part * dz;
    ph += part * dy;
    walked += L * part;
    if (walked > stepAt) {
      footsteps();
      stepAt = walked + (slope ? .369 : .64);
    }
    bob = .009 * Math.sin(9.1 * walked);
    if (part >= .999999) {
      px = o.x;
      pz = o.z;
      ph = o.y;
      update();
    }
    H.i === H.points.length && stopAuto();
  }(dt);
  if (cross14 && route?.door) return function(dt) {
    const point = route[way];
    if (!point) {
      stopAuto();
      return;
    }
    const dx = point[0] - px, dz = point[1] - pz, d = Math.hypot(dx, dz);
    const arriving = way === route.length - 1 && d < .003;
    const a = arriving ? route.head : Math.atan2(dx, -dz);
    const diff = Math.atan2(Math.sin(a - yaw), Math.cos(a - yaw));
    yaw += diff * (1 - Math.exp(-4.08 * dt));
    tilt += ((arriving ? -.161 : -.114) - tilt) * (1 - Math.exp(-3.37 * dt));
    dirty = !0;
    if (d < .003) {
      if (arriving) {
        bob *= Math.exp(7 * -dt);
        if (Math.abs(diff) < .035) {
          way++;
          bob = 0;
          stopAuto();
          spot();
          tell(nameDoor34(route.door) + "到了");
        }
      } else way++;
      return;
    }
    if (Math.abs(diff) > .63) return;
    const len = Math.min(d, 2.06 * dt * (Math.abs(diff) > .32 ? .55 : 1));
    const n = Math.max(1, Math.ceil(len / .054));
    for (let i = 0; i < n; i++) {
      const x = px + len / n * dx / d, z = pz + len / n * dz / d;
      if (!passes(x, z, 0) || 0 !== elevation(x, z, 0)) {
        stopAuto();
        bob = 0;
        tell("前面走不通，按 B 重新找门");
        return;
      }
      px = x;
      pz = z;
    }
    walked += len;
    if (walked > stepAt) {
      footsteps();
      stepAt = walked + .774;
    }
    bob = .015 * Math.sin(8.11 * walked);
    Math.hypot(px - sun.target.position.x, pz - sun.target.position.z) > 22.5 && sunAt(px, pz);
  }(dt);
  if (action22 && route === action22.a) return function(dt) {
    const [x, z] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz);
    if (d < .038) {
      way++;
      if (way >= route.length) {
        const done = action22.done;
        stopAuto();
        done?.();
      }
      return;
    }
    const ascending = px > 114 && px < 133 && Math.abs(pz - 223.23) < 1.23;
    const dif = Math.atan2(Math.sin(Math.atan2(dx, -dz) - yaw), Math.cos(Math.atan2(dx, -dz) - yaw));
    yaw += dif * (1 - Math.exp(-4.05 * dt));
    let pitch = ascending ? dx > 0 ? .255 : -.488 : ph > 6.7 ? -.088 : .064;
    Math.hypot(KX - px, KZ - pz) < 25 && (pitch = ph > 6.7 ? .136 : .32);
    tilt += (pitch - tilt) * (1 - Math.exp(3.4 * -dt));
    dirty = !0;
    if (Math.abs(dif) > .49 && !("gallery" === action22.style && Math.abs(dif) < .91)) return;
    const atGate = gates18.some(g => Math.hypot(px - g.x, pz - g.z) < 20);
    const speed = ascending ? 2.3 : "gallery" === action22.style ? 1.19 : Math.hypot(KX - px, KZ - pz) < 7 ? 1.86 : "loop" !== action22.style || atGate ? ph > 6.7 ? 4.1 : 6.44 : 10.42;
    const X = px, Z = pz;
    advance(dx / d, dz / d, Math.min(d, speed * dt));
    Math.hypot(px - X, pz - Z) < 1e-5 ? stuck += dt : stuck = 0;
    if (stuck > 1.05) {
      stopAuto();
      tell("前面有障碍，请调整方向");
    }
  }(dt);
  if (cross14 && route === tower17) return function(dt) {
    if (spiral18) return function(dt) {
      spiral18 += dt;
      let a = clamp((spiral18 - 1.5) / 10.55, 0, 1), u = 2 * Math.PI * a, f = clamp((spiral18 - 12.05) / 1.25, 0, 1);
      let d = 1.12 + .82 * f + 1.41 * clamp(1 - spiral18 / 1.5, 0, 1);
      if (descending22) {
        a = 1 - clamp((spiral18 - 1.25) / 10.55, 0, 1);
        u = 2 * Math.PI * a;
        f = clamp((1.25 - spiral18) / 1.25, 0, 1);
        d = 1.12 + .82 * f + 1.41 * clamp((spiral18 - 11.8) / 1.6, 0, 1);
      }
      px = KX + Math.sin(u) * d;
      pz = KZ - Math.cos(u) * d;
      ph = 7 + 4.4 * a;
      const aim = u + (descending22 ? -1.75 : .5 * Math.PI + .37 - 2.1 * f);
      yaw = approach(yaw, aim, dt);
      tilt += ((f ? -.14 : .195 * Math.sin(.5 * u) - .202) - tilt) * Math.min(1, 3 * dt);
      bob = .012 * Math.sin(48 * Math.PI * a);
      dirty = !0;
      if (spiral18 > 13.44) {
        spiral18 = 0;
        ph = descending22 ? 7 : 11.4;
        bob = 0;
        if (descending22) {
          descending22 = !1;
          way = route.length;
          stopAuto();
          dirty = !0;
        }
      }
    }(dt);
    const [x, z, a, t, pause] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz), arrived = d < .035;
    let dir = arrived ? a : Math.atan2(dx, -dz), pitch = arrived ? t : .048;
    if (!arrived) {
      1 === way && (pitch = clamp(Math.atan2(8, pz) - .055, .16, .465));
      17 === way && (pitch = .329);
      19 === way && (pitch = .212);
      if (14 === way) {
        dir = Math.atan2(KX - px, pz - KZ);
        pitch = .18;
      }
    }
    let diff = Math.atan2(Math.sin(dir - yaw), Math.cos(dir - yaw));
    yaw += diff * (1 - Math.exp(2.79 * -dt));
    tilt += (pitch - tilt) * (1 - Math.exp(2.88 * -dt));
    dirty = !0;
    if (arrived) {
      hold += dt;
      if (hold >= pause) {
        hold = 0;
        way++;
        way === route.length - 1 && (spiral18 = .001);
        way === route.length && stopAuto();
      }
      return;
    }
    if (Math.abs(diff) > .7 && 14 !== way) return;
    let lastX = px, lastZ = pz;
    let speed = way >= 9 && way <= 14 ? 8.9 : 17 === way ? 2.14 : way >= 19 ? 1.41 : 2.83;
    advance(dx / d, dz / d, Math.min(d, speed * dt));
    Math.hypot(lastX - px, lastZ - pz) < 1e-4 ? stuck += dt : stuck = 0;
    stuck > 1.3 && stopAuto();
  }(dt);
  if (route?.local24 || trails21.includes(route)) return function(dt) {
    const [x, z, a, t, pause] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz), reach = d < .035;
    const ang = reach ? a : Math.atan2(dx, -dz);
    const dif = Math.atan2(Math.sin(ang - yaw), Math.cos(ang - yaw));
    yaw += dif * (1 - Math.exp(2.63 * -dt));
    const along21 = trails21.includes(route), dist21 = along21 ? Math.hypot(route.at(-2)[0] - px, route.at(-2)[1] - pz) : 0;
    const pitch = reach ? t : route.poplar ? .132 : route.toRoom34 ? -.106 : along21 ? dist21 > 6 && dist21 < 58 ? Math.min(.175, 4 / dist21) : route === east21 && px > 147 && px < 177 ? Math.min(.143, 1.87 / (180 - px)) : .034 : .042;
    tilt += (pitch - tilt) * (1 - Math.exp(2.58 * -dt));
    dirty = !0;
    if (reach) {
      hold += dt;
      if (hold >= pause) {
        hold = 0;
        way++;
        way === route.length && stopAuto();
      }
      return;
    }
    if (Math.abs(dif) > .64) return;
    const xx = px, zz = pz;
    advance(dx / d, dz / d, Math.min(d, dt * (route.toRoom34 ? 1.73 : along21 ? 2.38 + 4.12 * clamp((Math.min(dist21, Math.hypot(px, pz)) - 7) / 12, 0, 1) : 2.63)));
    Math.hypot(px - xx, pz - zz) < 1e-4 ? stuck += dt : stuck = 0;
    stuck > 1.26 && stopAuto();
  }(dt);
  if (cross14 && (route === shopWay15 || route === homeWay23)) return function(dt) {
    const [x, z, a, t, pause] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz);
    const close = d <= .042, inside = Math.abs(px) > 3;
    const angle = close ? a : Math.atan2(dx, -dz);
    const delta = Math.atan2(Math.sin(angle - yaw), Math.cos(angle - yaw));
    yaw += delta * (1 - Math.exp(-(close ? 2.32 : 3.18) * dt));
    tilt += ((close ? t : route === homeWay23 ? inside ? -.056 : .106 : 1 === way ? .22 : 27 === way ? .171 : inside ? -.094 : .065) - tilt) * (1 - Math.exp(-2.85 * dt));
    dirty = !0;
    if (close) {
      hold += dt;
      if (hold > pause) {
        hold = 0;
        way++;
        way === route.length && stopAuto();
      }
      return;
    }
    if (Math.abs(delta) > .84) return;
    const a0 = px, b0 = pz;
    advance(dx / d, dz / d, Math.min(d, dt * (inside ? 1.97 : 2.58)));
    Math.hypot(px - a0, pz - b0) < 1e-4 ? stuck += dt : stuck = 0;
    stuck > 1.35 && stopAuto();
  }(dt);
  if (cross14) return function(dt) {
    let [x, z] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz), a = Math.atan2(dx, -dz), p = .044;
    const long = route === crossPath;
    const stationary = 4 === way || 5 === way;
    1 === way && (p = clamp(Math.atan2(8, pz) - .06, .19, .44));
    2 === way && (p = clamp(.18 + .025 * (pz - 5), .14, .41));
    if (3 === way) {
      a = .16;
      p = .16;
    }
    if (4 === way) {
      a = .09;
      p = 1.566;
    }
    if (5 === way) {
      a = .5 * Math.PI;
      p = .14;
    }
    if (long && [ 9, 10 ].includes(way) || !long && [ 11, 12 ].includes(way)) {
      a = Math.atan2(-px, pz);
      p = clamp(Math.atan2(7.2, px), .13, .38);
    }
    if (long && [ 15, 16 ].includes(way)) {
      a = Math.atan2(-px, pz);
      p = clamp(Math.atan2(6.8, -px), .14, .36);
    }
    if (long && 20 === way) {
      a = Math.atan2(-px, pz);
      p = clamp(Math.atan2(8, -pz), .16, .38);
    }
    if (d < .063 && !stationary) if (way === route.length - 1) {
      a = .004;
      p = .233;
    } else if (3 === way) {
      a = .15;
      p = .17;
    } else if (long && [ 8, 14, 19 ].includes(way) || !long && 9 === way) {
      a = Math.atan2(-px, pz);
      p = .24;
    } else d < .001 && (a = yaw);
    if (way === route.length - 1 && pz > 17) {
      a = 0;
      p = .235;
    }
    const smooth = (x, y, s) => x + Math.atan2(Math.sin(y - x), Math.cos(y - x)) * (1 - Math.exp(-s * dt));
    yaw = smooth(yaw, a, stationary ? 2.15 : 3.1);
    tilt = smooth(tilt, p, stationary ? 2.12 : 3.48);
    dirty = !0;
    if (d < .063 || stationary) {
      hold += dt;
      const pause = 4 === way ? 3.15 : 5 === way ? 1.65 : 3 === way ? .43 : way === route.length - 1 ? 1.6 : (long ? [ 8, 14, 19 ] : [ 9 ]).includes(way) ? 1.9 : 1 === way ? .71 : .035;
      if (hold >= pause) {
        hold = 0;
        way++;
        way >= route.length && stopAuto();
      }
      return;
    }
    if (Math.cos(a - yaw) < .4 && way !== route.length - 1) return;
    const lastX = px, lastZ = pz;
    const speed = Math.hypot(px, pz) < 6 ? 2.22 : 3.39;
    advance(dx / d, dz / d, Math.min(d, speed * dt));
    Math.hypot(px - lastX, pz - lastZ) < 1e-4 ? stuck += dt : stuck = 0;
    stuck > 1 && stopAuto();
  }(dt);
  let [x, z] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz), a = Math.atan2(dx, -dz), p = .047;
  if (route === eastRoute) {
    way <= 2 && (p = clamp(Math.atan2(7, pz) - .07, .18, .46));
    3 !== way && 4 !== way && 13 !== way || (p = .13);
    15 === way && 28.1 === pz && (a = 0);
    5 === way && (a = Math.PI / 2);
    if (8 === way && d < .4) {
      a = .53 * Math.PI;
      p = .085;
    }
    if (way >= 10 && way <= 12) {
      a = Math.atan2(-px, pz);
      p = clamp(Math.atan2(9, Math.hypot(px, pz)), .1, .52);
    }
    if (15 === way && pz > 17) {
      a = 0;
      p = .22;
    }
  } else {
    1 !== way && 2 !== way || (p = clamp(Math.atan2(8, pz) - .095, .18, .5));
    3 !== way && 4 !== way && 14 !== way || (p = .145);
    if (5 === way) {
      a = Math.PI / 2;
      p = .03;
    }
    if (8 === way) {
      a = -Math.PI / 2;
      p = .045;
    }
    if (7 === way) {
      a = Math.atan2(-px, pz);
      p = .19;
    }
    if (10 === way) {
      a = Math.atan2(-px, pz);
      p = .2;
    }
    12 !== way && 13 !== way || (p = clamp(Math.atan2(7, -pz) - .066, .127, .451));
    if (15 === way && pz > 17) {
      a = 0;
      p = .218;
    }
  }
  yaw = approach(yaw, a, dt);
  tilt = approach(tilt, p, dt);
  dirty = !0;
  if (d < .079) {
    hold += dt;
    if (hold > ((route === eastRoute ? [ 1, 5, 8, 10, 15 ] : [ 1, 3, 5, 6, 8, 9, 10, 12, 15 ]).includes(way) ? 1.75 : .4)) {
      hold = 0;
      way++;
      way >= route.length && stopAuto();
    }
    return;
  }
  if (Math.cos(a - yaw) < .25 && (route === eastRoute ? ![ 5, 10, 11, 12, 15 ].includes(way) : ![ 5, 7, 8, 10, 15 ].includes(way))) return;
  let oldX = px, oldZ = pz;
  advance(dx / d, dz / d, Math.min(d, dt * (route === eastRoute ? [ 3, 4, 5, 11, 12 ].includes(way) ? 2.19 : 3.36 : [ 4, 5, 9 ].includes(way) ? 2.32 : 3.83)));
  Math.hypot(px - oldX, pz - oldZ) < 1e-4 ? stuck += dt : stuck = 0;
  stuck > 1 && stopAuto();
}

function paint() {
  if (cross14 && !inPhoto) {
    const base = innerWidth < innerHeight ? 78 : 64;
    const blend = clamp((tilt - .68) / .81, 0, 1), d = clamp((7 - Math.hypot(px, pz)) / 4.5, 0, 1);
    const wide = Math.min(135, 360 * Math.atan(.923 / Math.min(1, camera.aspect)) / Math.PI);
    (onTower || inPhoto || tilt < 1.12 || Math.abs(px) > 2.19 || Math.abs(pz) > 2.19) && (zoomed14 = !1);
    const f = zoomed14 ? 360 * Math.atan(.208 / Math.min(camera.aspect, 1)) / Math.PI : base + (onTower || inPhoto ? 0 : (wide - base) * blend * blend * (3 - 2 * blend) * d);
    const z33 = 360 * Math.atan(Math.tan(f * Math.PI / 360) / wind33.zoom) / Math.PI;
    if (Math.abs(camera.fov - z33) > .001) {
      camera.fov = z33;
      camera.updateProjectionMatrix();
    }
  }
  !function() {
    let near = !(onTower || inPhoto || !homeLabel(px, pz)) && pz < 23.36;
    let light = document.getElementById("lighting");
    light.hidden = !near;
    light.textContent = lampsOn ? "熄灯" : "点灯";
    $("visit").textContent = near ? "回院门" : "进民居";
    if (indoorLight) {
      let k = Math.abs(px) < 10 ? 7.53 : Math.abs(px) < 14.5 ? 12.25 : 16.92;
      indoorLight.position.set(Math.sign(px) * k, 2.47, 21.845);
      indoorLight.intensity = near ? lampsOn ? 4.36 : 2.56 : 0;
      hearthGlow.intensity = near && px > 14.42 ? .44 : 0;
      if (cross14 && !onTower && !inPhoto && pz > 8 && pz < 19 && !near) {
        const a = Math.abs(px);
        const fade = clamp((a - 10.6) / 4.2, 0, 1);
        indoorLight.position.set((px > 0 ? 1 : -1) * (6.82 + 11.08 * fade), 2.82, 13.73);
        indoorLight.intensity = clamp(1.95 * (a - .2), 0, 9.2) * (1 - .32 * fade) * clamp((pz - 8) / 2, 0, 1) * clamp((19 - pz) / 2, 0, 1);
      }
    }
  }();
  !function() {
    const powered = lampsOn && !onTower && !inPhoto;
    let dist = 1e3, near = null;
    for (let o of houseLamps) {
      let d = Math.hypot(o.position.x - px, o.position.z - pz);
      if (d < dist) {
        dist = d;
        near = o;
      }
    }
    if (window.wick && near) {
      window.wick.position.copy(near.position);
      window.wick.intensity = powered && dist < 5 ? 2.52 : 0;
    }
    material.lit4.emissiveIntensity = lampsOn ? 1.66 : 0;
    material.lit4.color.set(lampsOn ? 16768947 : 4927520);
  }();
  !function() {
    if (!cross14 || !indoorLight) return;
    indoorLight.distance = 5.5;
    indoorLight.color.set(16770751);
    if (ph > 10 && ph < 12 && Math.hypot(px - KX, pz - KZ) < 3) {
      indoorLight.position.set(KX - 1.09, 13.85, KZ + 2.663);
      indoorLight.intensity = 6.39;
      indoorLight.distance = 4.88;
      indoorLight.color.set(16768958);
      return;
    }
    if (onTower || inPhoto || ph > .1) return;
    if (Math.hypot(px - 391.4, pz + 10) < 5.65) {
      indoorLight.position.set(394.075, 2.734, -10.739);
      indoorLight.distance = 7.6;
      indoorLight.intensity = 11.897;
      return;
    }
    let n = 1e6, best = null, fac = 0;
    for (let q of floors24) {
      let x = px - q.X, z = pz - q.Z, u = x * q.C - z * q.S, v = x * q.S + z * q.C;
      if (Math.abs(u) > .51 * q.w + 3 || v > 11 || v < -q.back - .6) continue;
      let d = Math.hypot(x, z);
      if (!(n <= d)) {
        n = d;
        best = q;
        fac = clamp((11 - v) / 7, 0, 1) * clamp((.51 * q.w + 3 - Math.abs(u)) / 3, 0, 1);
      }
    }
    if (!best) return;
    const q = best, large = q.back > 9, depth = large ? 6.91 : .383 * q.back;
    const L = indoorLight;
    if ("关帝小殿" === q.label || annexes25.some(v => v.label === q.label)) {
      L.position.set(q.X + 1.76 * q.S - .858 * q.C, 3.091, q.Z + 1.76 * q.C + .858 * q.S);
      L.intensity = fac * (q.label.includes("田氏") ? 6.18 : 8.73) * [ .829, 1, .718 ][timeIndex];
      L.distance = 7.38;
    } else if ("子夏庙" !== q.label) {
      if ("天王殿" === q.label || "罗汉殿" === q.label) {
        const long = "罗汉殿" === q.label;
        const field = (px - q.X) * q.C - (pz - q.Z) * q.S;
        const offset = clamp(.43 * field, -2.54, 2.54);
        L.position.set(q.X + 2.12 * q.S + q.C * offset, 3.202, q.Z + 2.12 * q.C - q.S * offset);
        L.intensity = fac * (long ? 8.92 : 9.65) * [ .813, 1, .782 ][timeIndex];
        L.color.set([ 16770250, 16773340, 16767159 ][timeIndex]);
        L.distance = long ? 9.12 : 7.82;
        return;
      }
      L.position.set(q.X - q.S * depth + .576 * q.C, q.h + (large ? 3.52 : 2.453), q.Z - q.C * depth - .576 * q.S);
      L.intensity = fac * (large ? 30 : "民居" === q.label ? 10.361 : 12.42) * [ .84, 1, .836 ][timeIndex];
      L.color.set([ 16769991, 16773338, 16766126 ][timeIndex]);
      L.distance = large ? 8.37 : 5.67;
    } else {
      L.position.set(50 + clamp(px - 50, -2.86, 2.86), 3.372, clamp(pz + .651, -528.5, -524.51));
      L.distance = 6.81;
      L.intensity = 7.218 * fac;
    }
  }();
  !function() {
    if (!cross14 || !indoorLight || inPhoto) return;
    const t = place34();
    if (t) {
      const l = location34(t), C = !0;
      const h = ph + (C ? 2.04 : 2.475);
      const cx = t.x + (C ? l.v < 2 ? t.sx : .07 : -.31), cz = t.z + (l.v < 2 && C ? -3.37 : .026);
      indoorLight.position.set(cx, h, cz);
      indoorLight.distance = C ? 5.92 : 7.136;
      indoorLight.color.set(16769723);
      indoorLight.intensity = (C ? l.v < 2 ? 1.49 : l.v >= 4 ? 5.18 : 4.35 : 9.8) * [ .857, 1, .839 ][timeIndex];
      return;
    }
    if (ph > 0) return;
    const keys = homes34.buckets?.get(197 * Math.floor(px / 10) + Math.floor(pz / 10));
    for (const q of keys || []) {
      const [u, v] = local34(q, px, pz);
      if (q.special || "gate" === q.kind || Math.abs(u) > .5 * q.w || v < .5 * -q.d || v > .5 * q.d + 1.12) continue;
      const weight = clamp((.5 * q.d + .944 - v) / 1.327, 0, 1), [x, z] = rel34(q, clamp(.64 * u, .392 * -q.w, .392 * q.w), .174 * q.d);
      indoorLight.position.set(x, q.h - .541, z);
      indoorLight.intensity = 4.33 * weight * [ .89, 1, .763 ][timeIndex];
      indoorLight.distance = 5.52;
      indoorLight.color.set(16770495);
      return;
    }
  }();
  poplar35.view(px, pz, ph, wind33.zoom);
  camera.position.set(px, 1.61 + ph + bob + function(x, z) {
    if (!cross14 || onTower || inPhoto || ph > .018) return 0;
    const smooth = t => (t = clamp(t, 0, 1)) * t * (3 - 2 * t);
    let h = 0;
    for (const q of homes34.buckets?.get(197 * Math.floor(x / 10) + Math.floor(z / 10)) || []) {
      if (q.special) continue;
      const [u, v] = local34(q, x, z), t = v - .5 * q.d;
      if (Math.abs(u) > .5 * q.w + .11 || t < -q.d - .51 || t > 1.016) continue;
      const gate = "gate" === q.kind, near = Math.abs(u - q.u) < q.W / 2 + .162;
      if (gate) near && (h = Math.max(h, .116 * smooth(1 - Math.abs(t) / .487))); else if (t <= 0 || near) {
        const dy = .0915 * smooth((.708 - t) / .703) + (near ? .049 * smooth(1 - Math.abs(t + .06) / .332) : 0);
        h = Math.max(h, dy);
      }
    }
    return h;
  }(px, pz) + shopFloor15(px, pz) + function(x, z) {
    if (!cross14 || onTower || inPhoto) return 0;
    const a = Math.abs(x), b = Math.abs(z - 25.5);
    if (a < 2.76 || a > 5.48 || b > 1.05) return 0;
    const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
    return .087 * smooth((a - 2.817) / .945) * smooth((5.292 - a) / .902) * smooth((1.05 - b) / .28);
  }(px, pz) + function(x, z) {
    if (!cross14 || onTower || inPhoto || ph > .1) return 0;
    for (let p of floors24) {
      let u = x - p.X, v = z - p.Z;
      if (Math.abs(u) > p.w + 3 || Math.abs(v) > p.back + 12) continue;
      let i = Math.abs(u * p.C - v * p.S), j = v * p.C + u * p.S;
      if (i > .5 * p.w || j < -p.back - .057 || j > p.front + 1.3) continue;
      if (j <= p.front) return p.h;
      const t = clamp(1 - (j - p.front) / (i < .5 * p.stair ? p.h > .46 ? 1.278 : 1.16 : .39), 0, 1);
      if (t > 0) return p.h * t * t * (3 - 2 * t);
    }
    return 0;
  }(px, pz) + (onTower || inPhoto || !homeLabel(px, pz) ? 0 : .15 * clamp((24.09 - pz) / 1.04, 0, 1)), pz);
  if (cross14) for (const obj of wscene.children) obj.userData.back16 && obj.position.set(px, 0, pz);
  camera.rotation.set(tilt, -yaw, 0, "YXZ");
  if (cross14) {
    !function() {
      const X = camera.position.x, Z = camera.position.z, Y = camera.position.y, topView = Y > 51;
      const sight = !topView && wscene.fog?.density ? 2.24 / wscene.fog.density : 1200;
      for (let j = 0; j < detailSets23.length; j++) {
        const q = detailSets23[j], s = q.b.center;
        const d = Math.sqrt((X - s.x) ** 2 + (Z - s.z) ** 2 + (Y - s.y) ** 2) - q.b.radius;
        const zoomBoost = wind33.zoom > 1.005 ? Math.min(5.5, wind33.zoom) : 1;
        const visible = topView || d < Math.min(q.far * zoomBoost, sight);
        q.item.visible !== visible && (q.item.visible = visible);
        q.low && visible && (q.item.geometry = d < q.fine * zoomBoost && !topView ? q.g : q.low);
      }
    }();
    !function() {
      const M = veg32.mats;
      for (const v of veg32.patches) {
        const d = Math.hypot(v.X - camera.position.x, v.Z - camera.position.z), level = wind33.zoom >= 2.08 && d < (v.li ? 10 : 8) ? 3 : d < (v.li ? 14 : 11) ? 2 : d < 33 ? 1 : 0;
        v.area.visible = d < 155 || camera.position.y > 51;
        if (v.area.visible) {
          v.loam.visible = d < 24;
          v.grass.visible = d < 43;
          for (const s of v.sets) {
            const o = s.obj;
            o.visible = d < 105;
            o.castShadow = d < 28;
            o.geometry = s.k[level];
            o.material = level >= 2 ? M.foliage : M.lo;
          }
        }
      }
    }();
    !function() {
      const r = rip32;
      if (!r.mat) return;
      const eye = camera.position, X = eye.x, Z = eye.z, Y = eye.y;
      camera.updateMatrixWorld(!0);
      const fr = (new T.Frustum).setFromProjectionMatrix((new T.Matrix4).multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      let shine = 0, seen = !1;
      const sphere = new T.Sphere(new T.Vector3, 1.46);
      const inSight = (x, y, z, a) => {
        sphere.center.set(x, y, z);
        sphere.radius = a;
        return fr.intersectsSphere(sphere);
      };
      const {v: v, u: u, e: e} = closest22(X, Z);
      const outside = Y > 6.28 || v > 3.2 || e.g.some(g => Math.abs(g.t - u) < 3.39 && v > -12);
      for (let {E: E, water: water, landMesh: landMesh, grassMesh: grassMesh} of r.segments) {
        const [p, q] = E.uv(X, Z);
        const d = Math.hypot(Math.max(0, -p, p - E.l), q - 10);
        water.visible = (Y > 51 || d < 231) && fr.intersectsObject(water);
        landMesh.visible = Y > 51 || d < 171;
        grassMesh && (grassMesh.visible = d < 60);
        if (water.visible) {
          seen = !0;
          if (!(d > 32 || Y > 24 || !outside || inPhoto)) for (let j = -30; j <= 30 && !shine; j += 2) {
            let t = p + j;
            if (t < 0 || t > E.l) continue;
            const [x, z] = E.q(t, 10);
            if (!(Math.hypot(x - X, z - Z) > 31 || E.g.some(g => Math.abs(g.t - t) < ("上西门" === g.title ? 13 : 2.52)))) for (let f of [ -2.1, 0, 2.1 ]) {
              let [x, z] = E.q(t, 10 + f);
              if (inSight(x, .028, z, 1.43)) {
                shine = .028;
                break;
              }
            }
          }
        }
      }
      for (let {o: o, x: x, y: y, z: z, r: rad} of r.cups) {
        const d = Math.hypot(x - X, z - Z, Y - y);
        o.visible = d < 42 && inSight(x, y, z, rad);
        if (o.visible) {
          seen = !0;
          d < (rad < .4 ? 3.9 : 4.36) && !inPhoto && (shine = y);
        }
      }
      r.active = seen;
      r.level = shine;
      window.waterVisible32 = !!shine;
    }();
  }
  if (cross14) {
    $("lens33") && ($("lens33").hidden = inPhoto);
    draw33(performance.now());
  } else renderer.render(wscene, camera);
  dirty = !1;
}

function update(t) {
  let dt = Math.min(.088, .001 * (t - prevTime));
  prevTime = t;
  if (!document.hidden && !document.querySelector("dialog[open]")) {
    cross14 && animateDoors34(dt);
    if (inPhoto) dirty && paint(); else if (walkingAuto) guide(dt); else {
      const down = k => keyDown.has(k) ? 1 : 0;
      let f = joyY + down("KeyW") + down("ArrowUp") - down("KeyS") - down("ArrowDown"), r = joyX + down("KeyD") - down("KeyA");
      if (down("ArrowLeft") || down("ArrowRight")) {
        yaw += 1.52 * dt * (down("ArrowRight") - down("ArrowLeft"));
        dirty = !0;
      }
      let n = Math.max(1, Math.hypot(f, r));
      Math.abs(f) + Math.abs(r) > .025 && advance((f * Math.sin(yaw) + r * Math.cos(yaw)) / n, (-f * Math.cos(yaw) + r * Math.sin(yaw)) / n, dt * (down("ShiftLeft") || down("ShiftRight") ? 5.95 : 3.36));
    }
    if (dirty) {
      paint();
      spot();
    } else cross14 && !inPhoto && !wind33.paused && (wind33.animated || rip32.level) && t - wind33.prev >= 31 && draw33(t, !0);
  }
  requestAnimationFrame(update);
}

$("ceiling14").hidden = !1;

$("zoomPaint").onclick = () => {
  const zoom = !zoomed14;
  jumpTo(25);
  zoomed14 = zoom;
  spot();
};

$("ceiling14").onclick = () => {
  if (!onTower && Math.abs(px) < 2.2 && Math.abs(pz) < 2.2 && tilt > 1.12) {
    stopAuto();
    tilt = .066;
    dirty = !0;
    spot();
  } else {
    jumpTo(25);
    spot();
  }
};

for (const i of [ 26, 25, 27 ]) {
  const b = document.createElement("button");
  b.textContent = stops[i][0];
  b.onclick = () => jumpTo(i);
  $("lanes").append(b);
}

const h = document.createElement("section");

h.id = "shops15";

h.innerHTML = '<button id="tour15" style="margin:12px 0 2px;background:#824026;color:white">逛两家铺子和后院　›</button><h3>东侧 · 粮杂铺</h3><div id="dry15"></div><h3>西侧 · 布铺</h3><div id="silk15"></div><h3>正街 · 歇脚处</h3><div id="rest15"></div>';

$("shop-body").append(h);

$("tour15").onclick = walk15;

for (let [k, ids] of [ [ "dry15", [ 29, 30, 33, 31, 32, 41 ] ], [ "silk15", [ 34, 38, 35, 36, 37 ] ], [ "rest15", [ 28, 39, 40 ] ] ]) for (let i of ids) {
  const b = document.createElement("button");
  b.textContent = stops[i][0];
  b.onclick = () => jumpTo(i);
  $(k).append(b);
}

const q = document.createElement("button");

q.id = "street15";

q.textContent = "逛商铺";

q.onclick = walk15;

q.style.cssText = "background:#eedcb4;color:#342719";

$("visit").before(q);

const css = document.createElement("style");

css.textContent = "#shops15>div{display:flex;flex-wrap:wrap;gap:4px}#shops15>div button{background:#e5dcc9;padding:6px 11px}#shops15>div button:hover{background:#cdb687}#shops15 h3{margin:12px 0 6px}#shops15{border-bottom:1px solid #d6ccbb;padding-bottom:12px}#visit{background:none;color:white}#visit:hover{background:#ede1ca;color:#34281c}@media(max-width:396px){#more button{padding:5px 6px;font-size:11px}}";

document.head.append(css);

const bar = document.createElement("div");

bar.className = "hud";

bar.id = "compare18";

bar.hidden = !0;

document.body.append(bar);

const quick22 = $("quick22");

const jump22 = (parent, caption, method) => {
  const b = document.createElement("button");
  b.textContent = caption;
  b.onclick = () => {
    $("jump").open && $("jump").close();
    $("nav22")?.open && $("nav22").close();
    method();
    spot();
  };
  parent.append(b);
  return b;
};

const h22 = (parent, t) => {
  const title = document.createElement("h3");
  title.textContent = t;
  parent.append(title);
};

h22(quick22, "从市楼出发");

jump22(quick22, "登上市楼 ›", () => travel34(loft34.buildings[0], null, !0)).className = "dark22";

jump22(quick22, "到魁星楼 ›", () => tour16(tower17));

jump22(quick22, "到下西门 ›", () => tour16(trails21[0]));

jump22(quick22, "到下东门 ›", () => tour16(trails21[2]));

jump22(quick22, "到正南门 ›", () => tour16(trails21[1]));

for (const id of [ 113, 25, 76, 78, 72, 114, 115 ]) jump22(quick22, stops[id][0], () => jumpTo(id));

const climb = document.createElement("button");

climb.textContent = "上城墙";

climb.onclick = () => walk22("steps");

$("more").prepend(climb);

jump22(quick22, "杨树林 · 位置示意", () => { jumpTo(more24.get("#poplars")); spot(); });

h22(quick22, "南墙石阶");

for (const [text, mode] of [ [ "登上城墙", "steps" ], [ "环行七门", "loop" ], [ "走下城墙", "down" ] ]) jump22(quick22, text + "　›", () => walk22(mode)).className = "dark22";

jump22(quick22, "墙顶选路", () => {
  $("jump").close();
  openPane("nav22");
});

const nav = document.createElement("dialog");

nav.id = "nav22";

nav.innerHTML = '<button class="x" onclick="this.parentNode.close()">返回 ×</button><h2>沿堡墙走</h2>';

document.body.append(nav);

jump22(nav, "继续自由走", () => nav.close());

jump22(nav, "从石阶绕行七门　›", () => walk22("loop")).className = "dark22";

jump22(nav, "从石阶下墙　›", () => walk22("down"));

h22(nav, "直接前往");

for (const id of [ 110, 56, 57 ]) jump22(nav, stops[id][0], () => jumpTo(id));

for (const g of gates18) jump22(nav, g.title + "墙头", () => {
  jumpTo(110);
  [px, pz] = g.E.q(g.t + 10.94);
  yaw = .5 * -Math.PI - g.a;
  tilt = .044;
  sunAt(px, pz);
  dirty = !0;
});

coarse && ($("hint").textContent = "摇杆走动　·　拖动环顾");

function plan18() {
  const outline = corners22.map(p => p.join(",")).join(" ");
  const rows = streets24.map(({p: p}, i) => '<polyline class="' + (i < 8 ? "mainStreet" : "smallStreet") + '" points="' + p.map(q => q.join(",")).join(" ") + '"/>');
  const tags = [ ["杨林·示意", more24.get("#poplars"), ...poplar35.centre, 0, -89], ...gates18.map(({title: title, x: x, z: z}, i) => [ title, 58 + i, x, z, x < -300 ? -82 : x > 300 ? 80 : 0, z > 214 ? 58 : 0, !0 ]), [ "市楼", 113, 0, 0, 55, 36 ], [ "兴国寺", 78, -71, -73, -43, -43 ], [ "李家祠堂", 77, 307, -70, -82, 0 ], [ "张家祠堂", 96, 125, -450, 88, 27 ], [ "曹家祠堂", 98, -236, 166, 60, -21 ], [ "常家祠堂", 97, -262, -87, -17, 57 ], [ "魁星楼", 48, KX, KZ, 76, 33 ], [ "子夏庙", 86, 50, -515, 34, -66 ], [ "王家巷", more24.get("#lane-wang"), -147, -402, -15, 37 ], [ "西巷", more24.get("#lane-west"), -105, -275, -8, 38 ] ].map(([name, id, x, z, dx, dz, gate]) => {
    const w = 28 * name.length + 20;
    return '<g tabindex="0" role="button" aria-label="到' + name + '" class="label' + (gate ? " gate" : "") + '" data-stop="' + id + '" transform="translate(' + x + " " + z + ')"><line x2="' + dx + '" y2="' + dz + '"/><circle r="9"/><rect x="' + (dx - w / 2) + '" y="' + (dz - 22) + '" rx="6" width="' + w + '" height="44"/><text x="' + dx + '" y="' + (dz + 10) + '">' + name + "</text></g>";
  });
  const westGate = gates18[5];
  const barbican = '<path d="M' + westGate.x + " " + (westGate.z - 12) + 'h-19 v24 h5 m9 0 h5" stroke="#776a52" stroke-width="6" fill="none"/><path d="M' + westGate.x + " " + westGate.z + 'h-10 v36 l-6 -8 m6 8 l6 -8" fill="none" stroke="#a46037" stroke-width="4"/>';
  const pin = '<g class="arrow" transform="translate(' + px + " " + pz + ") rotate(" + 180 * yaw / Math.PI + ')"><circle r="19" fill="#fbf5e3"/><path d="M0 -25 L15 16 L0 9 L-15 16Z" fill="#0d678a" stroke="white" stroke-width="2"/></g>';
  const map = $("map18");
  const forest = '<g data-stop="' + more24.get("#poplars") + '" style="cursor:pointer"><polygon points="' + poplar35.polygon.map(p => p.join(",")).join(" ") + '" fill="#61794b" fill-opacity=".22" stroke="#49633a" stroke-dasharray="6 5" stroke-width="3"/></g>';
  map.innerHTML = forest + '<polygon points="' + outline + '" class="boundary"/>' + rows.join("") + barbican + tags.join("") + pin;
  for (const g of map.querySelectorAll("g[data-stop]")) {
    const go = () => {
      $("map7").close();
      jumpTo(Number(g.dataset.stop));
      spot();
    };
    g.onclick = go;
    g.onkeydown = e => {
      if ("Enter" === e.key || " " === e.key) {
        e.preventDefault();
        go();
      }
    };
  }
  $("standing").textContent = $("here").textContent;
  openPane("map7");
}

const routesPublic = {
  "#houses": 116,
  "#doors": 116,
  "#yard": 15,
  "#kitchen": 19,
  "#home": 117,
  "#street": 113,
  "#city": 113,
  "#bell": 76,
  "#square": 51,
  "#shops": 30,
  "#view": 114,
  "#roof": 115,
  "#dye": 36,
  "#kuixing": 48,
  "#wall": 65,
  "#garden-li": 77,
  "#li": 77,
  "#xingguo": 78,
  "#school": 87,
  "#zixia": 86,
  "#baiyi": 90,
  "#wudao": 91,
  "#zhenwu": 92,
  "#erlang": 94,
  "#nezha": 95,
  "#g1": 58,
  "#g2": 59,
  "#g3": 60,
  "#g4": 61,
  "#g5": 62,
  "#g6": 63,
  "#g7": 64
};

function gotoPublic() {
  const h = location.hash;
  const k = more24.get(h) ?? routesPublic[h] ?? 113;
  jumpTo(stops[k]?.[0] ? k : 113);
  if ("#view" === h) {
    px = -43;
    pz = 80;
    ph = 36;
    yaw = .43;
    tilt = -.29;
    sunAt(px, pz);
    dirty = !0;
  }
  "#view" !== h && "#street" !== h || daylight(2);
  "#plan" === h && plan18();
  "#journey" === h && openPane("jump");
  "#doors" !== h && "#door-map" !== h || openFinder34(!0);
  "#walk" === h && begin();
  if (h === "#walk-poplars") tour16(poplar35.route);
  "#barbican" === h && window.guanWalk26();
  "#climb-city" === h && travel34(loft34.buildings[0], null, !0);
  "#walk-louxi" === h && tour16(trails21[0]);
  "#walk-loudong" === h && tour16(trails21[2]);
  "#li-courts" === h && window.courtWalk29();
  "#zhen-walk" === h && window.tourZhen25();
  "#homes" === h && walkHomes23();
  "#yard-walk" === h && homes34.example?.start();
  "#circuit" === h && walk22("loop");
  "#walkshops" === h && walk15();
}

window.ready = !1;

(async function() {
  if (!renderer) throw Error("WebGL");
  fit();
  populate();
  !function() {
    if (cross14) {
      stops[63][4] = .389;
      for (const [target, src] of [ [ 10, 63 ], [ 11, 64 ], [ 12, 65 ], [ 13, 110 ] ]) stops[target] = [ ...stops[src] ];
      stops[14] = [ "正南门墙上", -12.34, 230, 1.57, -.122, 7 ];
    }
    stops[116] = [ "两户院门", .16, 29.62, 0, .196 ];
    stops[117] = [ "正街 · 望市楼", .114, 22.29, -.007, .235 ];
    const walk = document.createElement("button");
    walk.id = "houses23";
    walk.textContent = "走进东院和西院　›";
    walk.style.cssText = "background:#39574e;color:#fff;margin:10px 0 2px 4px";
    walk.onclick = walkHomes23;
    const card = document.createElement("section");
    card.id = "near23";
    const heading = document.createElement("h3");
    heading.textContent = "正街 · 铺面与民居";
    card.append(heading);
    const shops = $("tour15");
    shops.textContent = "逛铺子和后坊　›";
    shops.style = "";
    walk.style = "";
    for (let b of [ shops, walk ]) {
      b.className = "dark22";
      card.append(b);
    }
    for (let [k, i] of [ [ "正街", 117 ], [ "西院门楼", 20 ], [ "粮杂铺", 30 ], [ "布铺", 35 ], [ "炕房", 17 ], [ "灶房", 19 ] ]) {
      const b = document.createElement("button");
      b.textContent = k;
      b.onclick = () => jumpTo(i);
      card.append(b);
    }
    $("road16").prepend(card);
    const rule = document.createElement("style");
    rule.textContent = "#road16 #near23{border-bottom:1px solid #d6ccbb;padding-bottom:13px;margin-bottom:13px}#road16 #near23 h3{margin:0 0 8px}#road16 #near23 .dark22{font-size:inherit;line-height:1.5;padding:.42em .81em}#road16 #near23 .dark22:hover{background:#64462f}";
    document.head.append(rule);
    for (let [title, i] of [ [ "两户院门", 116 ], [ "正街望市楼", 117 ] ]) {
      const b = document.createElement("button");
      b.textContent = title;
      b.onclick = () => jumpTo(i);
      $("rest15").append(b);
    }
  }();
  travel24();
  !function() {
    const group = document.createElement("details");
    group.id = "plates27";
    const sum = document.createElement("summary");
    sum.textContent = "七门题额与供奉";
    group.append(sum);
    const read = document.createElement("small");
    read.textContent = "点门名近看题额，再到门楼或更夫窑走走。";
    group.append(read);
    for (const [i, g] of gates18.entries()) {
      const [label, words, record] = tablets27[i];
      const k = 4 === i ? 73 : stops.length;
      stops[k] = front27(g);
      stops27.push(k);
      more24.set("#tablet-" + (i + 1), k);
      const row = document.createElement("div");
      const b = document.createElement("button");
      b.textContent = label + " · " + words;
      b.onclick = () => {
        jumpTo(k);
        spot();
      };
      const note = document.createElement("span");
      note.textContent = record;
      const detail = document.createElement("div");
      detail.append(note);
      const actions = document.createElement("div");
      for (const [label28, slug] of [ [ 3 === i ? "登门楼" : "看供像", "niche" ], [ "更夫窑", "cave" ] ]) {
        const button = document.createElement("button");
        button.textContent = label28;
        button.className = "below28";
        button.onclick = () => {
          jumpTo(more24.get("#" + slug + "-" + (i + 1)));
          spot();
        };
        actions.append(button);
      }
      detail.append(actions);
      row.append(b, detail);
      group.append(row);
    }
    more24.set("#inscription", stops27[0]);
    more24.set("#sha", 73);
    more24.set("#shagu", 73);
    const menu = $("routes24");
    menu.insertBefore(group, menu.querySelector("details"));
    const style = document.createElement("style");
    style.textContent = "#plates27>div{display:grid;grid-template-columns:minmax(132px,max-content) 1fr;align-items:center;column-gap:7px;border-bottom:1px solid #d8d0bf70;padding:.3em 0}#plates27>div>span{font-size:13px;line-height:1.6;color:#534938}#plates27>div>button{margin:0;text-align:left}#plates27>small{display:block;margin:2px 0 7px}#compare18:not([hidden]){bottom:12%;gap:2px;max-width:96vw;align-items:center}#compare18 [hidden]{display:none!important}#compare18 button{font-size:14px;padding:7px 12px}#compare18 button:focus-visible{outline:2px solid #f4d08f}@media(max-width:570px){#compare18:not([hidden]){bottom:25%!important}#compare18 button{font-size:13px;padding:6px 9px}}@media(max-height:540px){#compare18:not([hidden]){bottom:6%!important}}";
    document.head.append(style);
    const bar = $("compare18");
    function option(name, fn, id) {
      const b = document.createElement("button");
      b.textContent = name;
      b.onclick = fn;
      bar.append(b);
      return b;
    }
    option("楼上", () => {
      const i = mark27();
      jumpTo(more24.get("#niche-" + (i + 1)));
      spot();
    });
    option("回看门楼", () => {
      const i = mark27();
      jumpTo(58 + Math.max(0, i));
      spot();
    });
    style.textContent += "#plates27>div>div{font-size:12.5px;line-height:1.65;padding:5px 0}#plates27 a{display:inline-block;font-size:12px;line-height:2;text-decoration:underline;text-underline-offset:3px;color:inherit}#plates27 button.below28{font-size:12px;padding:3px 9px;margin:4px 4px 0 0}#editions28 small{display:block;line-height:1.72;margin:.55em 0}#editions28 a,#routes24 small a{display:inline-block;margin-right:.8em;color:#74371d;text-decoration:underline;text-underline-offset:3px}#editions28 h4{font-size:14px;color:#735339;margin:1.05em 0 .22em}";
  }();
  !function() {
    let nav = document.createElement("div");
    nav.id = "lens33";
    nav.innerHTML = '<button id="minus33" title="缩小（－）" aria-label="缩小">−</button><button title="还原视角（0）" id="scale33">1×</button><button id="plus33" title="放大（＋）" aria-label="放大">＋</button><button id="air33" title="暂停或继续风和水（V）" aria-pressed="false">风动</button>';
    const style = document.createElement("style");
    style.textContent = "#lens33{position:fixed;bottom:calc(19px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;gap:0;align-items:center;z-index:12;border:1px solid #f6e9d433;border-radius:24px;background:#1e2a26bf;box-shadow:0 3px 12px #161f1a22;backdrop-filter:blur(8px);padding:2px 5px}#lens33 button{display:grid;place-items:center;min-width:34px;height:32px;margin:0;padding:0 5px;background:none;border:0;border-radius:18px;font:17px/1 sans-serif;color:#fffdf2;box-shadow:none}#lens33 button:hover{background:#fff2}#lens33 #scale33{font-size:14px;min-width:39px;font-variant-numeric:tabular-nums}#lens33 #air33{font-size:13px;padding:0 12px;border-left:1px solid #fff4;border-radius:0 17px 17px 0}body.clean #lens33,#lens33[hidden]{display:none} @media(max-width:620px){#lens33{bottom:calc(20px + env(safe-area-inset-bottom));left:50%}#lens33 button{min-width:31px;height:30px}}";
    style.textContent += "#hint{bottom:68px;font-size:12px} #alert{bottom:94px} @media(max-width:810px),(pointer:coarse){#hint{bottom:163px;right:12px;max-width:52vw} #lens33{bottom:calc(77px + env(safe-area-inset-bottom));left:auto;right:3%;transform:none}#alert{bottom:134px}} @media(max-height:490px){#hint{display:none}#lens33{bottom:76px}}";
    document.head.append(style);
    document.body.append(nav);
    nav.addEventListener("pointerup", e => {
      "BUTTON" === e.target.tagName && e.target.blur();
    });
    const shift = x => magnify33(0 === x ? 1 : wind33.zoom * (x > 0 ? 1.5 : 1 / 1.5));
    $("minus33").onclick = () => shift(-1);
    $("plus33").onclick = () => shift(1);
    $("scale33").onclick = () => shift(0);
    $("air33").onclick = () => {
      let pause = wind33.paused = !wind33.paused;
      $("air33").textContent = pause ? "已暂停" : "风动";
      $("air33").setAttribute("aria-pressed", String(pause));
      dirty = !0;
    };
    const touches = new Map;
    let span = 0, start = 1;
    const distance = () => {
      const [a, b] = touches.values();
      return Math.hypot(a[0] - b[0], a[1] - b[1]);
    };
    function pinch(e) {
      if ("touch" === e.pointerType && !inPhoto) {
        if ("pointerdown" === e.type) touches.set(e.pointerId, [ e.clientX, e.clientY ]); else {
          if ("pointermove" !== e.type || !touches.has(e.pointerId)) {
            touches.delete(e.pointerId);
            span = 0;
            return;
          }
          touches.set(e.pointerId, [ e.clientX, e.clientY ]);
        }
        if (2 === touches.size) {
          if ("pointerdown" === e.type) {
            view.setPointerCapture(e.pointerId);
            span = Math.max(1, distance());
            start = wind33.zoom;
            drag = null;
            lastTouch = 0;
          }
          e.stopImmediatePropagation();
          e.preventDefault();
          span && magnify33(start * distance() / span);
        }
      }
    }
    for (let kind of [ "pointerdown", "pointermove", "pointerup", "pointercancel", "lostpointercapture" ]) view.addEventListener(kind, pinch, !0);
    addEventListener("keydown", e => {
      if (!(inPhoto || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]"))) {
        "KeyV" !== e.code || e.repeat || $("air33").click();
        if ([ "Equal", "NumpadAdd", "Minus", "NumpadSubtract", "Digit0", "Numpad0" ].includes(e.code)) {
          e.preventDefault();
          shift(/0$/.test(e.code) ? 0 : /Minus|Subtract/.test(e.code) ? -1 : 1);
        }
      }
    });
  }();
  jumpTo(113);
  !function() {
    $("sunTime").onclick = () => daylight((timeIndex + 1) % 3);
    $("upstairs").onclick = context22;
    document.addEventListener("keydown", e => {
      if (!document.querySelector("dialog[open]") && !e.repeat) {
        "KeyE" !== e.code || e.repeat || context22();
        "KeyT" === e.code && daylight((timeIndex + 1) % 3);
      }
    }, !0);
    daylight(1);
    focusLabel();
  }();
  !function() {
    window.wick = new T.PointLight(16755281, 0, 3.2, 1.8);
    wscene.add(window.wick);
    $("visit").onclick = () => {
      !onTower && !inPhoto && homeLabel(px, pz) && pz < 23.36 ? jumpTo(px > 0 ? 15 : 20) : enterHome();
    };
    $("lighting").onclick = () => {
      lampsOn = !lampsOn;
      dirty = !0;
    };
    familySpots.forEach(([k], i) => {
      const b = document.createElement("button");
      b.textContent = k;
      b.onclick = () => jumpTo(i + 15);
      $(i < 5 ? "eastRooms" : "westRooms").append(b);
    });
  }();
  for (const i of [ 90, 91, 92, 94, 95 ]) {
    const b = document.createElement("button");
    b.textContent = stops[i][0];
    b.onclick = () => jumpTo(i);
    $("outside").append(b);
  }
  for (const [container, labels] of [ [ "eastRooms", [ 15, 16, 17, 18, 19 ] ], [ "westRooms", [ 20, 21, 22, 23, 24 ] ] ]) for (const i of labels) {
    const b = document.createElement("button");
    b.textContent = stops[i][0];
    b.onclick = () => jumpTo(i);
    $(container).append(b);
  }
  await Promise.allSettled(imgs23).then(() => Promise.allSettled(Object.values(tx).map(t => t.image?.decode?.())));
  gotoPublic();
  paint();
  spot();
  window.ready = !0;
  $("cover").hidden = !0;
  document.body.classList.add("ready");
  window.fortData.tables = [];
  window.addEventListener("hashchange", gotoPublic);
  requestAnimationFrame(update);
  setTimeout(() => $("hint").style.opacity = 0, 6300);
})().catch(window.tourError);
