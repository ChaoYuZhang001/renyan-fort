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
  if (!cross14) return 0;
  return old > 9 ? 11.4 : nearestStair(x,z).elevation(x, z, old);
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
  for (let [l, r, b, t] of solids) if (x > l - playerRadius && x < r + playerRadius && z > b - playerRadius && z < t + playerRadius) return !1;
  return !0;
}

const clamp = (v, l, h) => Math.min(h, Math.max(l, v));
