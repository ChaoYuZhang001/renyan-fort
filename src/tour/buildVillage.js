function buildVillage() {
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
}
