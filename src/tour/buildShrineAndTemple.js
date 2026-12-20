function buildShrineAndTemple() {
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
              const patch = Math.sin(.37*x+.44*t+2.7*f+.041*X+1.37*j);
              fine && beam("head", M(u, l, .019), M(u, e, .019), .105+.006*patch, !1, .846 + .126*patch + .054*Math.cos(5.2*k+j));
              if (!j) for (const b of sign) beam("head", M(b, l, .067), M(b, e, .067), .206);
            }
            beam("beam", M(u, 0, -.137), M(v, 0, -.137), .182, !0);
            if (fine) {
              const variation=.009*Math.sin(j*13.2+X+t+f);
              bead("head", ...M(u, 0, variation), .146, .138+variation, .145+variation);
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
      for (let i = 0; i < (temple ? L - 5 : 64); i++) for (let k = -1; k <= 1; k++) {
        const v=.004*Math.cos(X+1.547*i+1.21*k);
        S("step", 1.1*k, .001+v, i+.45, 1.087+v, .078, .987-v, 1.4, (k===0?.84:.732)+.184*rand());
      }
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
        const painting = sceneTexture("assets/surface-9657e57eae86.jpg");
        painting.colorSpace = T.SRGBColorSpace;
        painting.anisotropy = Math.min(quality.anisotropy, 4);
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
        zones.push({name:"temple", x:X, z:Z-a, radius:110,
          install:assets => installSakyamuni22(X, Z-a, .92, 3.84, assets)});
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
}

function shrineRepairs43(temple) {
  const X=temple?-71:307, Z=temple?-29:-18;
  const rng=random32(14961+X);
  const {box:B,put:P,beam:L}=frame23(X,0,Z);
  const wood=temple?"lac24":"post23";
  for(const t of (temple?[0,25,49]:[0,28,50])) {
    for (const s of [-1,1]) {
      // The existing side-on door slabs sit directly behind the front row
      // of columns. Bind them with ledges, diagonal braces and pivot straps.
      const x=s*1.705;
      for(const h of [.38,1.596,2.84]) {
        B(wood,x,h,-t-1.271,.061,.124,1.69,.81+.19*rng());
        for (let j=0;j<6;j++)
          P("bead","iron23",x-.038*s,h,-t-.594-.273*j,.038,.047,.047,.82);
      }
      for (let j=0;j<2;j++)
        L("beam",x,.454+j*1.218,-t-.507,x,1.524+j*1.218,-t-2.032,.071,true,.88);
      B("iron23",x-.024*s,1.209,-t-1.752,.065,.202,.167,.71);
      P("hoop","bronze",x-.06*s,1.144,-t-1.752,.193,.24,.164,.79,0,0,Math.PI/2);
      // Small capstones beside the threshold keep the centre entirely free.
      B("stone23",s*1.805,.115,-t-.566,.278,.215,.446,.69+.24*rng());
      for (let j=0;j<7;j++) {
        P("pebble","stone",s*(1.965+.82*rng()),.013,-t+.387*rng(),.052+.042*rng(),.047,.06,.67+.34*rng(),0,Math.PI*rng());
      }
    }
  }
  // A deep sill and solid panels below the four lattice bays of the main hall.
  const w=temple?27:19.2, height=temple?6.894:5.392;
  const front=temple?71.488:66.133, sill=.246*height;
  for (const k of [-2,-1,1,2]) {
    const x=k*w/5, d=w/5-.347;
    B("raw23",x,sill-.092,-front-1.117,d,.153,.25,.77);
    B(wood,x,.319,-front-1.135,d,.123,.215,.91);
    for(let j=0;j<4;j++) {
      const u=x+d*((j+.5)/4-.5);
      B(wood,u,sill*.5+.084,-front-1.172,d*.25-.047,sill-.544,.126,.77+.24*rng());
      B("post23",u,sill*.5+.084,-front-1.104,d*.25-.159,sill-.696,.038,.79+.13*rng());
    }
    for(let j=0;j<=4;j++) {
      const u=x+d*(j/4-.5);
      B(wood,u,sill*.5+.084,-front-1.081,.068,sill-.49,.067,.78);
      P("bead","raw23",u,.455,-front-1.038,.028,.029,.021,.85);
    }
  }
}
