function buildOuterStreets() {
  !function() {
    const saved = seed;
    seed = 421463;
    const yOf = (arm, d) => arm[1] + arm[3] * d;
    function terrace(x, z, u, v, side, detail, wall = !1) {
      let a = Math.atan2(z - v, u - x), L = Math.hypot(x - u, z - v), c = Math.cos(a), s = Math.sin(a);
      const n = wall ? 1 : Math.max(1, Math.round(L / (detail ? 11.7 : 15.1)));
      let l = L / n;
      for (let i = 0; i < n; i++) {
        let d = 4.24 + 1.27 * rand(), f = side * (d / 2 + .34 * rand());
        let X = x + (i + .5) * l * c, Z = z - (i + .5) * l * s;
        if (!lot22(X, Z, Math.abs(c) * l + 3, Math.abs(s) * l + 3)) if (!wall && l > 5.3 && (detail || rand() < .67)) bld(X - s * f, Z - c * f, l - .04, d, side > 0 ? a : a + Math.PI, 2.85 + 1.07 * rand(), Math.floor(5 * rand()), detail || rand() < .27); else {
          if (Math.abs(X - 13.7367) < .02 && Math.abs(Z + 447.8843) < .02 || newRoad24(X, Z, Math.abs(c) * l + .63, Math.abs(s) * l + .63)) {
            rand();
            rand();
            for (let j = 0; j < l / .192; j++) rand();
            continue;
          }
          const H = 2.5 + .74 * rand();
          panelBox(rand() < .5 ? "masonry" : "loess", X, H / 2, Z, l + .04, H, .471, a, 4.27);
          panelBox("old", X, .316, Z, l + .061, .642, .502, a, 3.524);
          for (let [h, m, w, t] of [ [ -.097, "stone", .561, .097 ], [ .047, "head", .63, .21 ], [ .183, "slate", .73, .073 ] ]) cube(m, X, H + h, Z, l + .113, t, w, a);
          for (let j = 0; j < l / .192; j++) {
            const dist = .192 * j - l / 2;
            cube("head", X + dist * c, H + .252, Z - dist * s, .135, .105, .75, a, 0, .76 + .34 * rand());
          }
          oriented14.push([ X, Z, c, s, l / 2 + .23, .47 ]);
        }
      }
    }
    for (let sign of [ -1, 1 ]) {
      const strips = arms16.filter(a => a[1] < 0 && a[2] === sign).sort((a, b) => a[1] - b[1]);
      for (let [a, b] of [ [ -540, -103.6 ], [ 73.89, 128 ] ]) {
        let last = a;
        for (const r of [ ...strips.filter(k => k[1] > a && k[1] < b), [ 0, b + 3, sign, 0, 3 ] ]) {
          let end = r[1] - r[4] + 5 * r[3];
          if (end - last > 1) {
            let num = Math.max(1, Math.round((end - last) / 13.25));
            let X = mainX16(last) + sign * (4.41 + .42 * rand()), z = last;
            for (let i = 0; i < num; i++) {
              let y = last + (end - last) * (i + 1) / num;
              let U = mainX16(y) + sign * (4.41 + .46 * rand());
              const close = Math.abs(y + 291) < 43 || Math.abs(y + 486) < 20 || Math.abs(y - 86) < 26;
              sign > 0 && z < -491 && y > -535 || terrace(X, z, U, y, sign, close || i % 2 == 0, i % 4 == 2);
              if (i % 3 == 0 && !(sign > 0 && z < -490 && y > -539)) {
                let tx = .5 * (X + U) + 8.23 * sign, tz = .5 * (z + y);
                tree(tx, tz, 7.46 + 3 * rand());
                trunk20(tx, tz, .43, .43);
              }
              for (let t = 0; t < Math.floor((y - z) / .8); t++) {
                const v = .8 * (t + .5);
                cube("step", mainX16(z + v) + 3.83 * sign, .048, z + v, .967, .113, .789, 0, 0, .77 + .26 * rand());
                t % 3 == 1 && bead("stone", mainX16(z + v) + 3.13 * sign, .013, z + v, .096, .052, .139);
              }
              X = U;
              z = y;
            }
          }
          last = r[1] + r[4] + 5 * r[3];
        }
      }
    }
    for (let r of arms16) {
      if (r[1] > 0) continue;
      const portal = gates18.find(g => Number.isInteger(g.r) && arms16[g.r] === r);
      let [x, z, s, slope, half] = r;
      const fine = Math.abs(z + 292) < 11 || Math.abs(z - 86) < 12 || Math.abs(z + 486) < 9;
      const limit = fine ? 69 : 44;
      for (let j of [ -1, 1 ]) for (let k = 0; k < (portal ? 20 : fine ? 3 : 2); k++) {
        let q = 9.52 + 19.86 * k, end = q + 19.89;
        portal && (end = Math.min(end, Math.abs(portal.x - x) - 13.2));
        if (z > 70 && s > 0 && (q > 112 && q < 143 || q > 325)) continue;
        if (arms16[1] === r && -1 === j && k < 2) continue;
        if (end - q < 3.09) break;
        let X = x + s * q, U = x + s * end, Z = yOf(r, q) + j * half, V = yOf(r, end) + j * half;
        s < 0 ? terrace(U, V, X, Z, -j, fine && 0 === k, 1 === k && j === s) : terrace(X, Z, U, V, -j, fine && 0 === k, 1 === k && j === s);
      }
      const mid = yOf(r, limit + 1);
      portal || bld(x + s * (limit + 3.6), mid, 15.4, 4.85, -s * Math.PI / 2, 3.63, 2, !1);
      if (fine) for (let j of [ -1, 1 ]) {
        if (r === arms16[1] && j < 0) continue;
        let X = x + 14.6 * s, Z = yOf(r, 14.6) + j * (half + 6.86);
        tree(X, Z, 8.3 + 2.2 * rand());
        trunk20(X, Z, .41, .41);
      }
    }
    for (let [x, z, s, a, h] of arms16.filter(r => Math.abs(r[1] + 292) < 14)) {
      const bright = z < 0 && s > 0;
      let X = x + 5.4 * s, Z = z + (bright ? -1 : 1) * (h + 1.29) + 5.4 * a;
      const w = bright ? 1.39 : 1.04;
      panelBox("step", X, .281, Z, w, .58, 1.25, 0, 1.75);
      for (let j = 0; j < 5; j++) cube(j % 2 ? "stone" : "old", X, .645 + .22 * j, Z, w - .147, .212, 1.11);
      cube("stone", X, 1.69, Z, w + .067, .146, 1.39);
      cube("head", X, 1.822, Z, w + .132, .126, 1.475);
      solid(X, Z, w, 1.32);
    }
    seed = saved;
  }();
  finish();
  {
    const wallStart36 = G.children.length;
    earth18();
    material.wall36Face = material.loess18;
    material.wall36Tower = material.loess;
    finish();
    outer36Scene.finishWall(wallStart36);
  }
  !function() {
    const pi = Math.PI;
    for (const [id, X, Z, a, r, R] of [ [ "zhang", 70, -481.99162, pi / 2 - Math.atan(.086), 1.536, 2.776 ], [ "jia", -288, 116, 0, 1.642, 2.882 ], [ "stone", 180, -10, pi / 2, 1.81, 0 ] ]) {
      const c = Math.cos(a), s = Math.sin(a), stone = "stone" === id, split = "zhang" === id;
      const P = (u, y, v = 0) => [ X + u * c + v * s, y, Z + v * c - u * s ];
      const box = (m, u, y, v, w, h, d, t = 1) => cube(m, ...P(u, y, v), w, h, d, a, 0, t);
      const slab = (m, u, y, v, w, h, d, t = 1) => panelBox(m, ...P(u, y, v), w, h, d, a, 1.67, t);
      const rod = (m, p, q, w, b = !0, t = 1) => beam(m, P(...p), P(...q), w, b, t);
      const col = stone ? "stone" : split ? "lac" : "beam", dark = stone ? "head" : "beam", wood = stone ? "step" : "pine", trim = stone ? "stone" : "bar";
      const base = stone ? 3.22 : split ? 3.92 : 3.64, head = base + (stone ? .941 : 1.163);
      for (const sign of [ -1, 1 ]) for (const d of stone ? [ r ] : [ r, R ]) {
        const u = sign * d, outer = d !== r, q = outer ? .813 : 1, h = outer && split ? 3.327 : head;
        const [px, _, pz] = P(u, 0);
        oriented14.push([ px, pz, c, s, .297 * q + .146, .61 * q + .145 ]);
        for (const [m, y, w, b, l] of [ [ "step", .094, .59, .195, 1.14 ], [ "head", .229, .536, .095, .992 ], [ "stone", .49, .47, .443, .613 ], [ "step", .709, .512, .094, .601 ], [ "stone", .8, .458, .101, .48 ] ]) slab(m, u, y * q, 0, w * q, b * q, l * q);
        stone ? slab("stone", u, (h + .8) / 2, 0, .315, h - .741, .335, 1.041) : rod(col, [ u, .788 * q ], [ u, h + .103 ], .271 * q, !1, .973);
        for (const v of [ -1, 1 ]) {
          rod("step", [ u, .261 * q, .489 * v * q ], [ u, 1.114 * q, .121 * q * v ], .175 * q);
          rod("stone", [ u, .304 * q, .495 * v * q ], [ u, .661 * q, .413 * q * v ], .171 * q);
          bead("step", ...P(u, .624 * q, .391 * q * v), .239 * q, .221 * q, .232 * q);
          box("step", u, .459 * q, .303 * v * q, .331 * q, .331 * q, .041 * q);
        }
        for (const dy of [ .871, 1.003 ]) {
          box(dark, u, dy * q, 0, .314 * q, .063 * q, .322 * q);
          box(trim, u, (dy + .039) * q, 0, .303 * q, .015 * q, .307 * q);
        }
        for (const y of [ h - .098, h - .384, h - .976 ]) {
          box(wood, u, y, 0, .362 * q, .097, .367 * q);
          box(trim, u, y - .063, 0, .355 * q, .029, .346 * q);
        }
        if (outer && split) continue;
        const y = base - .043;
        rod(wood, [ u, y - .636 ], [ u - sign * (outer ? .424 : .627), y ], stone ? .156 : .113);
        for (let i = 0; i < 3; i++) box(wood, u - sign * (.171 + .081 * i), y - .127 - .114 * i, 0, (.642 - .176 * i) * (outer ? .8 : 1), .132, .17);
      }
      function lintel(u, b, y, top, side = !1) {
        const h = top - y, m = (top + y) / 2;
        for (const [dy, ht, dp, mat] of [ [ 0, .192, .257, col ], [ .127, .067, .268, trim ], [ h - .118, .124, .248, wood ], [ h, .143, .348, dark ] ]) box(mat, u, y + dy, 0, b + .155, ht, dp);
        box(wood, u, m - .012, 0, b - .16, h - .183, .143, .887);
        const w = side ? .628 * b : .557 * b;
        for (const f of [ -1, 1 ]) {
          box(dark, u, m, .099 * f, w + .09, .61 * h, .117);
          box(trim, u, m, .165 * f, w + .018, .51 * h, .036, .96);
          box(stone ? "stone" : "dark", u, m, .189 * f, w - .052, .44 * h, .042, stone ? .952 : 1);
          if (!side) for (const k of [ -1, 1 ]) {
            const x = u + k * (w / 2 + .221);
            for (let n = 0; n < 2; n++) {
              const d = .147 - .067 * n;
              for (const j of [ -1, 1 ]) for (const l of [ -1, 1 ]) rod(n ? wood : trim, [ x + j * d, m, .124 * f ], [ x, m + l * d * 1.408, .124 * f ], .033);
            }
            box(dark, u + k * (b / 2 - .17), m, .101 * f, .061, .827 * h, .085);
            for (let j = 0; j < 3; j++) bead(trim, ...P(u + k * (b / 2 - .169), m + .164 * (j - 1), .156 * f), .043);
          }
        }
      }
      lintel(0, 2 * r, base, head);
      if (!stone) for (let f of [ -1, 1 ]) lintel(f * (R + r) / 2, R - r, split ? 2.715 : base, split ? 3.327 : head, !0);
      function cap(x, w, y, q) {
        const count = Math.max(2, Math.round((w - .29) / .726));
        for (let i = 0; i <= count; i++) {
          const t = x + (i / count - .5) * (w - .428 * q);
          for (let k = 0; k < 3; k++) {
            const h = y + q * (.133 * k + .102);
            box(dark, t, h, 0, q * (.123 + .059 * k), .117 * q, q * (.345 + .209 * k));
            box(wood, t, h + .061 * q, 0, q * (.403 + .067 * k), .062 * q, q * (.203 + .277 * k));
            for (const s of [ -1, 1 ]) box(trim, t, h + .026 * q, s * q * (.174 + .098 * k), .132 * q, .057 * q, .043 * q);
          }
        }
        box(dark, x, y + .431 * q, 0, w - .284 * q, .118 * q, .836 * q);
        box(wood, x, y + .524 * q, 0, w - .34 * q, .105 * q, .789 * q);
        const span = .91 * q, half = .5 * w, top = y + .636 * q, plates = [], soffit = [];
        const n = Math.ceil(w / .151), step = 1 / n;
        for (const f of [ -1, 1 ]) {
          const D = (u, t, k = 0) => P(x + u * (half - .289 * q * t), top + q * (.571 * (.253 * t + .747 * t * t) + .177 * u ** 6 * (1 - t) ** 2) + k, span * f * (1 - t));
          for (let i = 0; i < n; i++) {
            const u = 2 * i * step - 1, v = u + 2 * step;
            for (let j = 0; j < 5; j++) {
              const t = j / 5, T = (j + 1) / 5;
              const surface = [ D(u, t), D(v, t), D(v, T), D(u, T) ], bottom = [ D(v, t, -.103 * q), D(u, t, -.103 * q), D(u, T, -.103 * q), D(v, T, -.103 * q) ];
              plates.push(f < 0 ? surface.reverse() : surface);
              soffit.push(f < 0 ? bottom.reverse() : bottom);
              if (0 === i) for (const sign of [ -1, 1 ]) {
                let strip = [ D(sign, t), D(sign, t, -.103 * q), D(sign, T, -.103 * q), D(sign, T) ];
                soffit.push(sign * f > 0 ? strip : strip.reverse());
                const e0 = t, e1 = T;
                let end = (u, topFace) => P(x + sign * (half - .384 * q), topFace ? top + q * (.571 * (.253 * u + .747 * u * u) + .177 * Math.pow((half - .384 * q) / (half - .289 * q * u), 6) * (1 - u) ** 2 - .087) : y + .542 * q, span * f * (1 - u));
                if (j >= 2) {
                  let cheek = [ end(e0, !0), end(e0, !1), end(e1, !1), end(e1, !0) ];
                  soffit.push(sign * f > 0 ? cheek : cheek.reverse());
                  beam(wood, end(e0, !0), end(e1, !0), .086 * q);
                }
              }
              beam("head", D(u, t, .009), D(u, T, .009), .083 * q, !1, .86 + .149 * Math.cos(3 * i));
              if (0 === i) for (let sign of [ -1, 1 ]) beam("head", D(sign, t, .055), D(sign, T, .055), .139 * q);
            }
            bead("head", ...D(u, 0), .101 * q, .115 * q, .102 * q);
            for (const [m, e] of [ [ dark, -.131 ], [ wood, -.072 ] ]) beam(m, D(u, 0, e * q), D(v, 0, e * q), .072 * q, !0);
            i % 2 == 0 && beam(wood, D(u, 0, -.147 * q), D(u, .627, -.12 * q), .091 * q, !0);
          }
          const tip = top + .651 * q;
          rod("head", [ x + f * (half - .481 * q), tip, 0 ], [ x + f * (half - .21 * q), tip + .157 * q, 0 ], .114 * q, !1);
          bead("slate", ...P(x + f * (half - .218 * q), tip + .192 * q, 0), .13 * q, .19 * q, .131 * q);
        }
        for (let j = 0; j <= count; j++) {
          let t = x + (j / count - .5) * (w - .782 * q);
          box(wood, t, y + .832 * q, 0, .109 * q, .599 * q, .125 * q);
          for (let sign of [ -1, 1 ]) rod(dark, [ t, y + .564 * q, .314 * q * sign ], [ t, y + .974 * q, .105 * q * sign ], .091 * q);
        }
        box(dark, x, y + 1.057 * q, 0, w - .641 * q, .108 * q, .196 * q);
        box(wood, x, y + .793 * q, 0, w - .776 * q, .505 * q, .099 * q);
        triangles("slate", plates, 1.118);
        triangles(dark, soffit, 1.173);
        box("head", x, top + .621 * q, 0, w - .555 * q, .136 * q, .187 * q);
        box("slate", x, top + .714 * q, 0, w - .608 * q, .074 * q, .129 * q);
      }
      cap(0, stone ? 2 * r + .64 : split ? 4.083 : 6.136, head, stone ? .761 : 1);
      if (split) for (const f of [ -1, 1 ]) cap(f * (r + R) / 2, 1.722, 3.327, .694);
    }
  }();
}
