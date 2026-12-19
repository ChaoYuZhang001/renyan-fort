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
