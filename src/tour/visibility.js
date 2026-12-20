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
      if (x > box[0] - playerRadius && x < box[1] + playerRadius && z > box[2] - playerRadius && z < box[3] + playerRadius) return !1;
    } else {
      const dx = x - box[0], dz = z - box[1];
      if (Math.abs(dx * box[2] - dz * box[3]) < box[4] && Math.abs(dx * box[3] + dz * box[2]) < box[5]) return !1;
    }
  }
  return !0;
}

function indexCollisions() {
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
  for (let v of solids) put(v[0] - playerRadius, v[1] + playerRadius, v[2] - playerRadius, v[3] + playerRadius, v);
  for (let v of oriented14) {
    let [x, z, c, s, w, d] = v, X = Math.abs(c * w) + Math.abs(s * d), Z = Math.abs(c * d) + Math.abs(s * w);
    put(x - X, x + X, z - Z, z + Z, v);
  }
}

function partition23() {
  indexCollisions();
  // The scene root and these meshes stay in world coordinates. Moving doors
  // and animated foliage use instance transforms and vertex displacement.
  wscene.updateMatrix();
  wscene.matrixAutoUpdate=false;
  G.updateMatrix();
  G.matrixAutoUpdate=false;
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
    if(item.isInstancedMesh||item.userData.sourceName){
      item.updateMatrix();
      item.matrixAutoUpdate=false;
    }
    let g = item.geometry, k = item.userData.sourceGeo || "", s = item.isInstancedMesh ? item : g;
    s.boundingSphere || s.computeBoundingSphere();
    const b = s.boundingSphere.clone().applyMatrix4(item.matrixWorld);
    let far = 305, fine = 0, low = null;
    const a = item.userData.street23;
    k.startsWith("icon") && k.endsWith("25") && (far = 31);
    item.userData.arch24 && (far = item.userData.detail24 ? 62 : 263);
    if(k.startsWith("roofGuardian48")||k==="ridgeHou48")far=128;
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
    if(item.userData.range49){
      far=item.userData.range49;
      const name=item.userData.sourceName;
      if(far<120 && ["iron23","post23","cotton","beam","bronze"].includes(name))far=Math.min(33,far);
      if(item.userData.sourceGeo==="carve49_sphere"&&far<120)far=Math.min(25,far);
    }
    (!large || a || low || item.userData.rooms34 || item.userData.range49) && detailSets23.push({
      item: item,
      g: g,
      k: k,
      b: b,
      far: far,
      fine: fine,
      low: low,
      pack: window.fortData.packs.get(k)
    });
  }
}
