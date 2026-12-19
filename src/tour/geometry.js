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
