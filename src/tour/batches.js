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
      doors34.furnishing && "box" !== g ? key = 100 * Math.floor((X + 6) / 23) + Math.floor((Z + 6) / 23) : (g.startsWith("roofGuardian48") || g==="ridgeHou48" || g.endsWith("24") || g.endsWith("23") && !local23 || g.startsWith("icon") && g.endsWith("25")) && (key = 100 * Math.floor((X + 24) / 48) + Math.floor((Z + 24) / 48));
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
