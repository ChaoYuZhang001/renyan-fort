function installSakyamuni22(x, z, floorY, height, {tables, sakyamuni22}) {
  const bytes = s => Uint8Array.from(atob(s), e => e.charCodeAt(0));
  const packed = new Uint16Array(bytes(tables[0]).buffer);
  const count = packed.length / 5, XYZ = new Float32Array(3 * count), uv = new Float32Array(2 * count);
  for (let k = 0; k < count; k++) {
    XYZ[3 * k] = packed[5 * k] / 65535 - .5;
    XYZ[3 * k + 1] = packed[5 * k + 1] / 65535;
    XYZ[3 * k + 2] = packed[5 * k + 2] / 65535 - .5;
    uv[2 * k] = packed[5 * k + 3] / 65535;
    uv[2 * k + 1] = packed[5 * k + 4] / 65535;
  }
  const flags = bytes(tables[1]), ix = new Uint32Array(545646);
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
  const map = new T.Texture(sakyamuni22);
  map.needsUpdate = true;
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = Math.min(quality.anisotropy, 4);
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
  lod.addLevel(new T.Group, 132, .1);
  lod.position.set(x, floorY, z);
  lod.scale.setScalar(height);
  lod.name = "兴国寺 · 释迦牟尼坐像（罗迪扫描改作）";
  wscene.add(lod);
  return lod;
}
