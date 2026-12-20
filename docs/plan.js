// Coordinates in scene metres (+x east, +z south). The layout is an interpretation.
// Keep this file independent of Three.js so the static map and tests can use it.
window.fortPlan = (() => {
  const playerRadius = .235;
  const wall = {
    height: 7, baseHalf: 5, crownHalf: .83, postOffset: 1.802,
    gateHalf: 5.5, archRadius: 1.5, bridgeRail: 2.38, bridgePostWidth: .322
  };
  // Overlap the wall by 1 mm at the jamb to avoid hairline cracks.
  wall.cut = wall.gateHalf - .001;
  wall.clearArch = wall.archRadius - playerRadius - .045;
  wall.clearBridge = wall.bridgeRail - wall.bridgePostWidth / 2 - playerRadius;
  wall.clearCrown = wall.crownHalf - playerRadius - .304;
  wall.traceArch = (shape, bedding = 0) => {
    const r = wall.archRadius + bedding, w = wall.gateHalf;
    shape.moveTo(-w, -.07);
    shape.lineTo(-r, -.07);
    shape.lineTo(-r, 2);
    shape.absarc(0, 2, r, Math.PI, 0, true);
    shape.lineTo(r, -.07);
    shape.lineTo(w, -.07);
    shape.lineTo(w, wall.height - .113);
    shape.lineTo(-w, wall.height - .113);
    shape.closePath();
    return shape;
  };

  const axis = [ [ 34.16, -534.29 ], [ 24.67, -485.89 ], [ 18.03, -450.77 ], [ 16.13, -405.22 ], [ 15.18, -367.26 ], [ 13.29, -297.04 ], [ 12.81, -288.02 ], [ 9.49, -235.35 ], [ 6.64, -184.11 ], [ 4.75, -154.69 ], [ 2.85, -130.96 ], [ 1.9, -89.21 ], [ 1.9, -54.09 ], [ .95, -16.13 ], [ .95, -8.54 ], [ 0, 0 ], [ -1.9, 52.2 ], [ -3.8, 81.61 ], [ -4.75, 90.16 ], [ -8.54, 170.82 ], [ -12.34, 223.96 ] ];
  const arms = [ [ 24.67, -485.89, -1, -.08, 3.62 ], [ 24.67, -485.89, 1, .086, 3.52 ], [ 18.03, -452.67, 1, .061, 2.37 ], [ 15.56, -382.45, -1, -.052, 2.56 ], [ 13.29, -297.04, 1, .037, 3.56 ], [ 12.81, -288.02, -1, -.047, 2.92 ], [ 9.49, -235.35, 1, .068, 2.81 ], [ 6.64, -184.11, -1, -.037, 2.24 ], [ -3.8, 81.61, 1, .083, 2.14 ], [ -4.75, 90.16, -1, -.052, 2.39 ], [ -8.54, 170.82, -1, -.068, 2.61 ], [ -8.54, 170.82, 1, .057, 2.7 ] ];

  const bowed = i => [ 166 + 190 * Math.cos(i * Math.PI / 36), 40 + 190 * Math.sin(i * Math.PI / 36) ];

  const tower = bowed(12);

  const corners = [ [ 356, 40 ], [ 356, -186 ], [ 375, -212 ], [ 375, -309 ], [ 355, -335 ], [ 355, -688 ], [ 6, -688 ], [ -5, -663 ], [ -334, -648 ], [ -359, -610 ], [ -375, -155 ], [ -375, 206 ], [ -350, 230 ], [ 166, 230 ], ...Array.from({
    length: 17
  }, (_, i) => bowed(17 - i)) ];

  const edges = corners.map(([x, z], i) => {
    const [X, Z] = corners[(i + 1) % corners.length];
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

  const perimeter = edges.reduce((a, b) => a + b.l, 0);

  let offset = 0;

  for (const E of edges) {
    E.start = offset;
    offset += E.l;
    E.prev = edges[(E.i + edges.length - 1) % edges.length];
    E.next = edges[(E.i + 1) % edges.length];
  }

  const gates = [];

  for (let [title, i, r, tx] of [ [ "上东门", 4, 1 ], [ "中东门", 2, 4 ], [ "下东门", 0, null, -10 ], [ "正南门", 12, null, -12.34 ], [ "西南门", 12, null, -288 ], [ "上西门", 9, 0 ], [ "下西门", 10, null, -132 ] ]) {
    const E = edges[i];
    let t;
    if (null != r) {
      const [x, z, f, k] = arms[r], [a, b] = E.q(0);
      t = (b - z - (a - x) * f * k) / (E.s + E.c * f * k);
    } else t = 12 === i ? (tx - E.q(0)[0]) / E.c : (E.q(0)[1] - tx) / E.s;
    const at = (v, u = 0) => E.q(t + u, v);
    const [x, z] = at(0), gate = {
      at,
      approach: [ at(r === null && i !== 12 || title === "正南门" ? -12.5 : -11.5), [x, z],
        ...(title === "上西门" ? [ at(11), at(11, 26.8) ] : [ at(16.05) ]) ],
      title, x, z, a: E.a, t, E, r
    };
    E.g.push(gate);
    gates.push(gate);
  }


  function closest(x, z) {
    let e, u, v, best = 1e9;
    for (const E of edges) {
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

  function inside(x, z) {
    let ok = !1;
    for (let i = 0, j = corners.length - 1; i < corners.length; j = i++) {
      let [a, b] = corners[i], [c, d] = corners[j];
      b > z != d > z && x < (c - a) * (z - b) / (d - b) + a && (ok = !ok);
    }
    return ok;
  }

  // The same landing cuts the inner parapet, terminates the treads and connects
  // the walking route to the wall. Use a continuous ramp between risers to keep
  // the camera smooth. Height error is always less than a single riser.
  function makeStairs(id, title, E, start) {
    // u runs along the wall. Negative v points into the fort.
    const z = -6.77, length = 16, top = start + length;
    const toWorld = E.q, local = E.uv;
    const count = 39, width = 2.91, run = length / count;
    const rise = wall.height / count, railOffset = 1.331, railWidth = .239;
    const insideRail = railOffset - railWidth / 2 - playerRadius;
    const landing = {
      x: top + 1.63, minZ: z - 1.5, maxZ: -1,
      width: 3.32, railOffset: 1.521, railWidth: .22, railEnd: -.83
    };
    const L = landing, border = L.railOffset - L.railWidth / 2 - playerRadius;
    const gap = [ L.x - L.width / 2 - .06, L.x + L.width / 2 + .05 ];
    const route = [ toWorld(start-6,z), toWorld(start,z), toWorld(L.x,z), toWorld(L.x,0) ];
    const treads = Array.from({length: count}, (_, i) => ({
      x: start + run * (i + .5), h: (i + 1) * rise, last: i === count - 1
    }));
    const onFlight = (X, Z) => X >= start && X < L.x && Math.abs(Z - z) < insideRail;
    function elevation(X, Z, old) {
      const [u,v] = local(X,Z);
      if (onFlight(u, v)) return Math.min(wall.height, (u - start) * rise / run);
      return old > wall.height - .28 ? wall.height : 0;
    }
    // Null delegates points beyond the stairs to the normal wall rule.
    function allows(worldX, worldZ, h) {
      const [X,Z] = local(worldX,worldZ);
      if (onFlight(X, Z)) return Math.abs(h - elevation(worldX, worldZ, h)) < .04;
      if (h > wall.height - .28) {
        if (Math.abs(X - L.x) < border && Z > L.minZ + .6 && Z <= .22) return true;
        if (Math.abs(X - L.x) < L.width / 2 + .43 && Z > L.railEnd - .61 && Z < L.railEnd + .66) return false;
      } else if (X > start && X < top + playerRadius && Math.abs(Z - z) < width / 2 + playerRadius ||
                 Math.abs(X - L.x) < L.width / 2 + playerRadius && Z > L.minZ - playerRadius && Z < 0) return false;
      return null;
    }
    function descend(worldX, worldZ) {
      const [X,Z] = local(worldX,worldZ);
      if (X < top + .08 && Z < z + 1.77) return route.slice(0, 2).reverse();
      const lead = Math.abs(X - L.x) > 1.02 && Z >= L.railEnd + .32 ? [ toWorld(X,0), route[3] ] : [];
      return [ ...lead, ...route.slice(0, 3).reverse() ];
    }
    const yaw = Math.atan2(E.c, E.s);
    return { id, title, edge:E, start, z, top, count, run, rise, width, railOffset, railWidth,
      yaw, treads, landing, gap, route, allows, descend, elevation };
  }
  // Proposed access points for the tour. Historical locations and construction are unknown.
  const stairways = [3, 0, 1, 2, 4, 5, 6].map(index => {
    const g = gates[index];
    // The middle east gate lies close to the end of its wall segment.
    const u = g.t + (g.E.l - g.t < 40 ? -37 : 18);
    return makeStairs(index === 3 ? "wall" : "wall-g" + (index + 1),
      index === 3 ? "南墙石阶" : g.title + "石阶", g.E, u);
  });
  stairways.push(makeStairs("wall-north", "北墙石阶", edges[5], edges[5].l - 42));
  const stairs = stairways[0];
  function nearestStair(x, z) {
    let best, min = Infinity;
    for (const s of stairways) {
      const [u,v] = s.edge.uv(x,z);
      const along = Math.max(s.start-u, u-s.landing.x, 0);
      const d = Math.min(along**2 + (v-s.z)**2, (u-s.landing.x)**2 + Math.max(s.z-v,v,0)**2);
      if (d < min) { min=d; best=s; }
    }
    return best;
  }

  // Mirrored family courtyards. The post bases and open leaves remain solid.
  const yard = {
    x: 4.213, z: 25.5, pin: .73, offset: -.051, post: 1.036,
    postWidth: .514, postDepth: .91, wallX: 4.2, wallDepth: .542,
    rearWalls: [ [ 19.346, 27.067, .321, 8.26 ], [ 11.89, 31.072, 15.27, .368 ] ]
  };
  yard.spans = [ [ 17.83, yard.z - yard.post ], [ yard.z + yard.post, 31.28 ] ];
  yard.jambs = [ -1, 1 ].flatMap(s => [
    [ yard.x, yard.z + yard.post * s, yard.postDepth + .037, yard.postWidth + .078 ],
    [ yard.x + .604, yard.z + (yard.pin - .004) * s, 1.044, .163 ]
  ]);

  const streets = [ {
    k: "main",
    n: "正街北段",
    p: [ [ axis[0][0], -664 ], ...axis.slice(0, 16) ],
    w: 7.2
  }, {
    k: "south",
    n: "正街南段 · 南门街",
    p: [ ...axis.slice(15, -1), ...gates[3].approach ],
    w: 7.1
  }, {
    k: "upperWest",
    n: "上西门街",
    p: [ arms[0].slice(0, 2), ...gates[5].approach ],
    w: 7.1
  }, {
    k: "upperEast",
    n: "上东门街",
    p: [ arms[1].slice(0, 2), ...gates[0].approach ],
    w: 7
  }, {
    k: "middleEast",
    n: "中东门街",
    p: [ arms[4].slice(0, 2), ...gates[1].approach ],
    w: 6.9
  }, {
    k: "lowerEast",
    n: "楼东街 · 下东门街",
    p: [ [ 0, 0 ], [ 7, 0 ], [ 17, -2.7 ], [ 35, -8.8 ], [ 90, -10 ], [ 169, -10 ], [ 180, -10 ], [ 307, -10 ], ...gates[2].approach ],
    w: 7
  }, {
    k: "lowerWest",
    n: "楼西街 · 下西门街",
    p: [ [ 0, 0 ], [ -8, 0 ], [ -16, -2.4 ], [ -27, -8.1 ], [ -41, -15.1 ], [ -45, -15.58 ], [ -58, -14 ], [ -71, -14 ], [ -198, -14 ], [ -198, -132 ], ...gates[6].approach ],
    w: 6.8
  }, {
    k: "southWest",
    n: "西南门街",
    p: [ [ -198, -14 ], [ -288, -14 ], ...gates[4].approach ],
    w: 6.7
  }, {
    k: "wang",
    n: "王家巷",
    p: [ [ 15.56, -382.45 ], [ -39.44, -385.31 ], [ -138, -384 ], [ -268, -384 ], [ -342, -387 ] ],
    w: 3.95
  }, {
    k: "nw1",
    n: "街旁小巷",
    p: [ [ -312, -512.824 ], [ -309, -462 ], [ -310, -385.7 ] ],
    w: 3.34
  }, {
    k: "nw2",
    n: "街旁小巷",
    p: [ [ -261, -508.744 ], [ -257, -450 ], [ -257, -384 ] ],
    w: 3.32
  }, {
    k: "west",
    n: "西巷",
    p: [ [ 12.81, -288.02 ], [ -54.19, -291.169 ], [ -141, -291 ], [ -198, -291 ], [ -198, -313 ], [ -246, -313 ] ],
    w: 3.85
  }, {
    k: "westLink",
    n: "街旁小巷",
    p: [ [ -198, -291 ], [ -198, -221 ], [ -198, -132 ] ],
    w: 3.46
  }, {
    k: "back",
    n: "街旁小巷",
    p: [ [ 17.9, -452.67 ], [ 60.03, -450.108 ], [ 78, -449 ], [ 90, -431 ], [ 125, -429 ], [ 164, -429 ], [ 183, -437 ], [ 183, -472.27 ] ],
    w: 3.45
  }, {
    k: "front",
    n: "街旁小巷",
    p: [ [ 14.87, -356 ], [ 71, -356 ], [ 91, -349 ], [ 139, -349 ], [ 149, -341 ], [ 164, -341 ] ],
    w: 3.44
  }, {
    k: "eastLink",
    n: "街旁小巷",
    p: [ [ 275, -464.362 ], [ 275, -417 ], [ 257, -393 ], [ 256, -288.06 ] ],
    w: 3.64
  }, {
    k: "backLeg",
    n: "街旁小巷",
    p: [ [ 164, -429 ], [ 164, -341 ], [ 155, -318 ], [ 118, -310 ], [ 116, -293.24 ] ],
    w: 3.45
  }, {
    k: "eastCut",
    n: "街旁小巷",
    p: [ [ 164, -392 ], [ 257, -393 ] ],
    w: 3.22
  }, {
    k: "midLink",
    n: "街旁小巷",
    p: [ [ 214, -289.61 ], [ 214, -153 ], [ 216, -76 ], [ 216, -10 ] ],
    w: 3.83
  }, {
    k: "se",
    n: "街旁小巷",
    p: [ [ 216, -10 ], [ 215, 62 ], [ 179, 95 ], [ 150, 141 ], [ 130, 190 ], [ 130, 208 ] ],
    w: 3.78
  }, {
    k: "caoline",
    n: "曹家祠堂前巷",
    p: [ [ -288, 205 ], [ -235, 205 ], [ -152, 204 ], [ -61, 204 ], [ -10.79, 204 ] ],
    w: 3.67
  }, {
    k: "westcourts",
    n: "街旁小巷",
    p: [ [ -329, -132 ], [ -328, -99 ], [ -328, -30 ], [ -288, -14 ] ],
    w: 3.37
  }, {
    k: "opera",
    n: "楼西支巷",
    p: [ [ -198, -58 ], [ -155, -58 ], [ -145, -46 ], [ -145, -14 ] ],
    w: 3.5
  }, {
    k: "side",
    n: "街旁小巷",
    p: [ [ 149, -429 ], [ 149, -460 ], [ 151, -475.03 ] ],
    w: 3.52
  }, {
    k: "hutong",
    n: "街旁小巷",
    p: [ [ 6.64, -184.11 ], [ -17.36, -184.998 ] ],
    w: 3.4
  }, {
    k: "chang",
    n: "常家祠堂南巷",
    p: [ [ -262, -59 ], [ -262, -14 ] ],
    w: 3.6
  }, {
    k: "zhang",
    n: "张家祠堂门前",
    p: [ [ 125, -429 ], [ 125, -433.16 ] ],
    w: 3.6
  }, {
    k: "stage",
    n: "街旁小巷",
    p: [ [ -6.9, 130 ], [ -35, 130 ], [ -92, 130 ] ],
    w: 4.7
  }, {
    k: "middleleg",
    n: "街旁小巷",
    p: [ [ 9.49, -235.35 ], [ 47.49, -232.766 ], [ 90, -232 ], [ 214, -231 ] ],
    w: 3.5
  }, {
    k: "southeast",
    n: "街旁小巷",
    p: [ [ -11.42, 211 ], [ 74, 211 ], [ 131, 208 ] ],
    w: 3.31
  } ];

  return { wall, playerRadius, axis, arms, tower, corners, bowed, edges, gates, perimeter,
    closest, inside, stairs, stairways, nearestStair, yard, streets };
})();
