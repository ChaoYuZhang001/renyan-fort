function plantTrees() {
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
}
