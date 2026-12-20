function householdProfile(roll, rich, role) {
  const trades = ["grain", "cloth", "wood", "field", "pots", "field", "grain"];
  return {
    age: Math.floor(roll / 179) % 3,
    means: rich ? 2 : Math.floor(roll / 73) % 2,
    trade: role || trades[Math.floor(roll / 31) % trades.length]
  };
}

function furnishHomes() {
  !function() {
    const A = homes34.all = homes34.all.filter(q => "street" !== q.kind || oriented14.includes(q.ob));
    const omit = new Set(A.map(q => q.ob));
    for (let ar of [ solids, oriented14 ]) {
      let j = 0;
      for (const item of ar) omit.has(item) || (ar[j++] = item);
      ar.length = j;
    }
    const grids = new Map;
    const area = (x, z, w, d, v) => {
      for (let i = Math.floor((x - w) / 12); i <= Math.floor((x + w) / 12); i++) for (let j = Math.floor((z - d) / 12); j <= Math.floor((z + d) / 12); j++) {
        const k = 1097 * i + j;
        grids.has(k) || grids.set(k, []);
        grids.get(k).push(v);
      }
    };
    for (let p of solids) area((p[0] + p[1]) / 2, (p[2] + p[3]) / 2, .5 * (p[1] - p[0]) + .27, .5 * (p[3] - p[2]) + .27, p);
    for (let p of oriented14) area(p[0], p[1], p[4] + p[5], p[4] + p[5], p);
    for (let p of A) area(p.x, p.z, p.w + p.d, p.w + p.d, p);
    const free = (q, x, z) => {
      for (const b of grids.get(1097 * Math.floor(x / 12) + Math.floor(z / 12)) || []) if (b !== q) if (b.kind) {
        const [u, v] = local34(b, x, z);
        if (Math.abs(u) < .5 * b.w + .27 && Math.abs(v) < .5 * b.d + .33) return !1;
      } else if (4 === b.length) {
        if (x > b[0] - .25 && x < b[1] + .25 && z > b[2] - .25 && z < b[3] + .25) return !1;
      } else {
        const dx = x - b[0], dz = z - b[1];
        if (Math.abs(dx * b[2] - dz * b[3]) < b[4] + .04 && Math.abs(dx * b[3] + dz * b[2]) < b[5] + .04) return !1;
      }
      return !0;
    };
    for (let q of A) {
      const end = .5 * q.w - .5 * q.W - .37;
      let best = -1e3, v = q.u, turn = 0;
      const orig = [ q.a, q.c, q.s ];
      for (const r of "street" === q.kind ? [ 0, 1 ] : [ 0 ]) {
        q.c = orig[1] * (r ? -1 : 1);
        q.s = orig[2] * (r ? -1 : 1);
        for (const u of [ q.u, 0, ...Array.from({
          length: 23
        }, (_, i) => (i - 11) * end / 11) ]) {
          if (Math.abs(u) > end + .001) continue;
          let score = 21 * -r - .73 * Math.abs(u - q.u);
          for (const L of [ -1.37, -.66, 0, .5, .95, 1.5, 2.2 ]) {
            free(q, ...rel34(q, u, L + .5 * q.d)) || (score -= L < 1 ? 130 : L < 1.6 ? 13 : 1);
            if (L >= 0) for (let n of [ -.19, .19 ]) free(q, ...rel34(q, u + n, L + .5 * q.d)) || (score -= L < 1 ? 26 : 1);
          }
          if (score > best) {
            best = score;
            v = u;
            turn = r;
          }
        }
      }
      q.u = v;
      q.a = orig[0] + Math.PI * turn;
      q.c = Math.cos(q.a);
      q.s = Math.sin(q.a);
      q.reversed = !!turn;
      q.score = best;
      best < -80 && homes34.blocked.push(q.id);
    }
    const hold = seed;
    finish();
    const born = G.children.length;
    const buckets = homes34.buckets = new Map;
    for (let q of A) {
      const radius = .5 * q.w + .5 * q.d + 2.45;
      for (let i = Math.floor((q.x - radius) / 10); i <= Math.floor((q.x + radius) / 10); i++) for (let j = Math.floor((q.z - radius) / 10); j <= Math.floor((q.z + radius) / 10); j++) {
        const k = 197 * i + j;
        buckets.has(k) || buckets.set(k, []);
        buckets.get(k).push(q);
      }
      const {x: x, z: z, w: w, d: d, h: h, a: a, c: c, s: s, mat: mat, wood: wood, kind: kind, u: u, W: W, roll: roll} = q;
      const profile = homes34.gates[q.plot]?.profile || householdProfile(roll, false);
      const e = .5 * d, half = .5 * w, t = .278, wing = "wing" === kind, row = "street" === kind, tone = (.81 + roll % 11 / 11 * .18) * (1.08 - .09 * profile.age), A = W / 2;
      const top = Math.min(h - .33, wing ? 2.16 : 2.36), B = (m, l, y, v, L, H, D, col = 1, r = 0) => {
        L < .003 || H < .003 || D < .003 || cube(m, x + c * l + s * v, y, z + c * v - s * l, L, H, D, a + r, 0, col);
      };
      const lock = (l, v, L, D, pad = .174) => {
        if (L <= 0 || D <= 0) return;
        const [X, Z] = rel34(q, l, v);
        oriented14.push([ X, Z, c, s, .5 * L + pad, .5 * D + pad ]);
      };
      const plinth=wing?.51:homes34.gates[q.plot]?.design?.plinth??.676;
      const brick = (l, v, L, D, face = !1) => {
        if (L <= .003 || D <= .003) return;
        const high = plinth;
        B(mat, l, (h + high) / 2, v, L, h - high, D, 1.09 * tone);
        B("old", l, .5 * high, v, L + .011, high, D + .019, .95 * tone);
        wing || B("step", l, high + .025, v, L + .034, .066, D + .042, .89);
        lock(l, v, L, D);
      };
      brick(0, t / 2 - e, w, t);
      for (let sign of [ -1, 1 ]) brick(sign * (half - t / 2), 0, t, d - 2 * t);
      B(wing ? "loess" : "step", 0, .033, 0, w - .14, .117, d - .13, .777);
      B("boards", 0, h - .072, 0, w - .09, .139, d - .04, .694);
      B("beam", 0, h - .187, 0, w - .29, .188, .23);
      const count = Math.max(2, Math.round(w / 1.51));
      for (let j = 0; j < count; j++) B(wood, (j + .5 - .5 * count) * w / count, h - .144, 0, .112, .135, d + .29, .84);
      const doorL = u - A, doorR = u + A;
      if(!row && homes34.gates[q.plot]){
        const g=homes34.gates[q.plot];
        const [dx,dz]=rel34(q,u,e);
        (g.roomDoors??=[]).push({x:(dx-g.X)*g.s,z:(dz-g.Z)*g.s,kind});
      }
      B(mat, u, .5 * (h + top), e - .5 * t, W, h - top, t, tone);
      const site=homes34.gates[q.plot];
      if(!row&&site?.design){
        q.facade=elevations48(q,site);
        if(!wing)site.facade=q.facade;
        carpentry48(q,site,B,lock);
      }
      for (let g of [ -1, 1 ]) {
        const start = g < 0 ? -half : doorR, stop = g < 0 ? doorL : half, L = stop - start;
        const openings=q.facade?q.facade.windows.filter(o=>o.sign===g):
          L<1.48?[]:[{x:(stop+start)*.5,span:Math.min(wing?1.43:2.67,.206*w,L-.61),sill:wing?.918:.934,height:wing?1.041:1.29}];
        let leftEnd=start;
        for(const {x:M,span,sill:J,height:H} of openings){
          const rightEnd=M-.5*span;
          brick(.5*(leftEnd+rightEnd),e-t/2,rightEnd-leftEnd,t);
          leftEnd=M+.5*span;
          if(q.facade&&!wing){
            B("old",M,.5*plinth,e-.5*t,span,plinth,t+.019,.949*tone);
            B(mat,M,.5*(J+plinth),e-.5*t,span,J-plinth,t,tone);
            B("step",M,plinth+.025,e-.5*t,span,.066,t+.042,.89);
          }else B("old", M, .5 * J, e - .5 * t, span, J, t, tone);
          B(mat, M, .5 * (J + H + h), e - .5 * t, span, h - J - H, t, tone);
          B("step", M, J - .014, e - .114, span + .164, .116, .444, .902);
          B(wood, M, J + H - .02, e - .082, span + .102, .108, .244, .937);
          lock(M, e - .5 * t, span, t);
          const jj = roll % 3 == 0 && !wing;
          for (let r of [ -1, 1 ]) {
            B(wood, M + r * (span - .092) * .5, J + .5 * H, e - .062, .086, H, .156, .92);
            (!jj || r < 0) && B("pale", M + r * span * .247, J + .5 * H, e - .074, .478 * span, H - .091, .022, .655 + roll % 4 * .046);
          }
          const N = q.facade?Math.max(4,2*Math.round(span/(.51-.062*profile.means))):(wing ? 4 : 8) + 2 * profile.means;
          for (let i = 1; i < N; i++) B(i % 3 ? wood : "beam", M + span * (i / N - .5), J + H / 2, e - .066, i === N / 2 ? .067 : .033, H - .067, .118, .91);
          const rails = [[.18,.82],[.115,.257,.772,.881],[.089,.208,.5,.792,.911]];
          for (let y of rails[profile.means]) B(wood, M, J + H * y, e - .069, span - .093, .035, .122, .916);
          if(!row&&!wing){
            // Glazing bars, removable shutter stops and a shallow lintel cap.
            B(wood,M,J+H+.064,e+.032,span+.221,.072,.195,.827);
            B("post23",M,J-.004,e+.025,span+.085,.047,.094,.737);
            if(roll%4===1||profile.means===2){
              const rail=J+H*.7;
              B(wood,M,rail,e+.003,span-.082,.045,.093,.918);
              for(let j=0;j<N;j++){
                const x=M+span*((j+.5)/N-.5);
                B(wood,x,(rail+J+H-.045)*.5,e+.015,.022,H*.30-.042,.043,.906);
              }
            }
          }
          if (profile.age === 2 && g === 1) B("pale", M - span * .243, J + H * .3, e - .056, span * .19, .245, .006, .96);
        }
        brick(.5*(leftEnd+stop),e-t/2,stop-leftEnd,t);
        const label = u + g * (A - .044), face = e - .065;
        B("step", label, .167, face, .22, .35, .397);
        B(wood, label, .51 * top, face, .125, top, .195, .94);
        const ov = A - .149, v0 = e - .5 * ov - .063;
        const place = u + g * (A - .145);
        lock(place, v0, .08, ov, .147);
        doors34.flag = [ q, g ];
        for (let j = 0; j < 4; j++) {
          const replaced = profile.age === 2 && g === 1 && j === roll % 4;
          B(replaced ? "raw23" : j % 2 ? "boards" : wood, place, top / 2 + .083, v0 + ov * ((j + .5) / 4 - .5), .074, top - .23, .247 * ov, replaced ? 1.19 : tone * (1 - j % 3 * .07));
        }
        for (let hi of [ .336, .48 * top, top - .302 ]) {
          B("beam", place, hi, v0, .091, .086, ov, .95);
          B("iron", place - .056 * g, hi, v0 + .36 * ov, .026, .058, .252 * ov);
        }
        B("iron", place - .054 * g, 1.082, v0 - .284 * ov, .032, .151, .122);
        B("bronze", place - .088 * g, 1.092, v0 - .284 * ov, .057, .059, .056);
        place23("pull23", "iron23", x + c * (place - .063 * g) + s * (v0 - .239 * ov), 1.046, z + c * (v0 - .239 * ov) - s * (place - .063 * g), a - g * Math.PI / 2, .878, .83, .83, 1.05);
        for (let y of [ .323, top - .292 ]) B("bronze", place - .071 * g, y, v0 + .377 * ov, .023, .03, .031);
        doors34.flag = null;
      }
      B("beam", u, top + .024, e - .025, W + .293, .167, .256, .941);
      if(!row&&!wing){
        const meet=Math.min(.48,h-top-.28);
        if(meet>.16){
          B("boards",u,top+.116+.5*meet,e+.012,W-.092,meet,.043,.594);
          for(const side of [-1,1]){
            B(wood,u+side*(A-.035),top+.118+.5*meet,e+.054,.096,meet+.024,.108,.942);
            B("raw23",u+side*W*.263,top+.008,e+.128,.089,.096,.176,.776);
          }
          const lights=profile.means===2?12:8;
          for(let i=1;i<lights;i++)B(wood,u+W*(i/lights-.5),top+.115+.5*meet,e+.057,.036,meet,.063,.901);
          B("post23",u,top+.138+meet,e+.056,W+.211,.083,.143,.883);
        }
      }
      B(wood, u, .122, e - .072, W - .112, .09, .157, .92);
      B("step", u, .035, e + .18, W + .33, .114, .445, .84);
      wing || B("step", u, .02, e + .542, W + .171, .088, .318, .92);
      const side = u > 0 ? -1 : 1, bw = Math.min(half - .42, wing ? 1.88 : 2.82);
      const bx = side * (half - .32 - .5 * bw), bv = .393 - e;
      const wide = wing ? Math.min(1.23, .38 * d) : 1.73;
      if (!wing && half > 2.21) {
        B("old", bx, .356, bv + .5 * wide, bw, .531, wide, .85);
        B("pale", bx, .658, bv + .5 * wide, bw + .041, .079, wide + .035, .93);
        B("burlap", bx, .711, bv + .5 * wide, bw - .113, .037, wide - .083, .782);
      } else {
        B("boards", bx, .53, bv + .267, bw, .082, .458, .949);
        for (let k of [ -1, 1 ]) B(wood, bx + k * (.5 * bw - .164), .302, bv + .267, .126, .437, .301);
      }
      lock(bx, bv + (wing ? .267 : wide / 2), bw, wing ? .463 : wide);
      if (!wing && half > 3.08) {
        const cx = -side * (half - 1.27);
        B("boards", cx, .797, bv + .336, 1.435, .089, .663);
        for (const r of [ -1, 1 ]) for (const k of [ -1, 1 ]) B("beam", cx + .582 * r, .415, bv + .218 * k + .336, .08, .7, .08);
        B("beam", cx, .668, bv + .586, 1.324, .126, .073);
        B("pale", cx - .347 * side, .846, bv + .224, .3, .039, .179, .83);
        B("boards", cx, .452, bv + 1.056, .702, .065, .298);
        for (const r of [ -1, 1 ]) B("beam", cx + .257 * r, .258, bv + 1.056, .067, .346, .238);
        lock(cx, bv + .622, 1.438, 1.25);
      }
      const accent = [ "indigo24", "greenPrint23", "claret", "gingham23", "cream24" ][roll % 5];
      const furnish = (g, m, u, height, v, width, H = width, depth = width, tone = 1, r = 0) => {
        geo[g] && material[m] && place23(g, m, x + c * u + s * v, height, z + c * v - s * u, a + r, width, H, depth, tone);
      };
      const back = .302 - e;
      B("post23", 0, h - .258, back + .011, w - .522, .127, .162, .701);
      B("old", 0, .275, back, w - .528, .387, .084, .918);
      for (let k of [ -1, 1 ]) {
        const where = k * (half - .332);
        B(wood, where, (h - .19) / 2, back, .116, h - .199, .129, .81);
        B("old", where, .25, back, .165, .318, .186);
      }
      if (wing) {
        // Reuse the existing bench and collision envelope for each household.
        if (profile.trade === "cloth") {
          for (let i = 0; i <= profile.means + 1; i++) furnish("fold23", i % 2 ? accent : "cream24", bx, .571 + .108 * i, bv + .281, .959 - .021 * i, .112, .368, .87, .034 * i);
        } else if (profile.trade === "wood") {
          for (let i = 0; i < 3; i++) B(i ? "boards" : wood, bx - .038 * i, .61 + .076 * i, bv + .267, 1.62 - .154 * i, .076, .324, 1 - .067 * i, .029 * i);
        } else if (profile.trade === "grain") {
          for (const side of [-1,1]) {
            const u = bx + .414 * side;
            furnish("bag23", "grainHemp23", u, .574, bv + .267, .49, side < 0 ? .57 : .47, .426, .96, .131 * side);
            furnish("cord23", "string23", u, .574, bv + .267, .49, side < 0 ? .57 : .47, .426, .96, .131 * side);
          }
        } else {
          for (let i = 0; i < (profile.trade === "pots" ? 3 : 2); i++) furnish("jar24", i % 2 ? "kilnRed23" : "kilnBlack23", bx + .54 * (i - (profile.trade === "pots" ? 1 : .5)), .574, bv + .28, .421, .54 - .09 * i, .435, .861);
        }
        if (half > 2.28) {
          const cx = -side * (half - 1.044);
          B(wood, cx, .311, back + .311, 1.216, .447, .56, .792);
          B("boards", cx, .562, back + .311, 1.268, .068, .604, .905);
          B("iron", cx, .42, back + .604, .124, .223, .034);
          for (let k of [ -1, 1 ]) B("iron", cx + .415 * k, .591, back + .313, .041, .017, .618);
          lock(cx, back + .311, 1.252, .633);
        }
      } else {
        B("boards", bx, .578, bv + wide + .033, bw + .018, .115, .079, .734);
        B("iron", bx - side * (.5 * bw - .34), .304, bv + wide + .018, .39, .311, .04, .493);
        B("shade", bx - side * (.5 * bw - .34), .305, bv + wide + .051, .323, .247, .039);
        for (let j = 0; j < 12; j++) B("beam", bx, .7285, bv + .078 + j * (wide - .149) / 11, bw - .142, .005, .009, .75);
        const textiles = [ accent, "cream24", roll % 2 ? "indigo24" : "claret" ];
        for (let n = 0; n < 3; n++) furnish("fold23", textiles[n], bx + side * (.5 * bw - .531 + .013 * n), .745 + .121 * n, bv + .45 * wide, 1.113 + .018 * n, .127, .816, .969, 1.57 * -side + .03 * n);
        furnish("pillow23", roll % 2 ? "cream24" : "gingham23", bx + side * (.5 * bw - .558), 1.106, bv + .485 * wide, .783, .192, .426, 1.02, 1.574);
        if (half > 3.08) {
          const cx = -side * (half - 1.27);
          furnish("teapot23", "china", cx + .18 * side, .824, bv + .336, .897, .885, .88, .939, .76 * side);
          furnish("handle23", "cobalt", cx + .18 * side, .824, bv + .336, .897, .885, .88, .937, .76 * side);
          furnish("ricebowl", roll % 2 ? "china" : "blackpot", cx - .351 * side, .83, bv + .489, .163, .089, .167);
          const loc = cx + .282 * side;
          B(wood, loc, 1.639, back + .207, 1.781, .071, .358, .82);
          for (let n of [ -1, 1 ]) B(wood, loc + .669 * n, 1.552, back + .157, .097, .144, .227, .82);
          for (let n = 0; n < 3; n++) furnish("book23", 1 === n ? "cream24" : accent, loc + .338 * side, 1.678 + .048 * n, back + .219, .89, .985, .947, .935, .093 * n);
          roll % 3 != 1 && furnish("jar24", "kilnBlack23", loc - .329 * side, 1.675, back + .228, .427, .445, .427, .817);
          if (half > 4.11) {
            const vx = -side * (half - 2.682);
            B(wood, vx, .526, bv + .295, 1.272, .858, .557, .926);
            for (let k of [ -1, 1 ]) {
              B("boards", vx + .306 * k, .52, bv + .578, .564, .677, .042, .962);
              B("beam", vx + .306 * k, .52, bv + .611, .455, .564, .037, .955);
              B("bronze", vx + .083 * k, .55, bv + .642, .089, .142, .032, .85);
            }
            B("boards", vx, .962, bv + .293, 1.318, .074, .641);
            B("iron", vx, .56, bv + .666, .124, .047, .026);
            furnish("jar24", roll % 2 ? "kilnRed23" : "kilnBlack23", vx + .172, 1.001, bv + .316, .657, .623, .643, .938);
            lock(vx, bv + .312, 1.332, .65);
          }
        }
      }
      if (!wing && (w > 12.38 || q.facade&&w>9.23) && Math.abs(u) < .18 * w) {
        const cross = q.facade ? q.facade.center*.5 : Math.min(3.07, half - 3.769), mid = .043, halfway = .795;
        for (let k of [ -1, 1 ]) {
          const where = k * cross + (q.facade?u:0);
          if (!(Math.abs(where - u) < 1.321)) {
            for (let f of [ -1, 1 ]) {
              let vl = f > 0 ? mid + halfway : .288 - e, vr = f > 0 ? e - .311 : mid - halfway;
              let d0 = vr - vl, v = .5 * (vl + vr);
              if (d0 < .225) continue;
              B(wood, where, 1.244, v, .118, 2.302, d0, .752);
              B("boards", where, 1.182, v, .139, 2.171, d0 - .109, .873);
              B("old", where, .212, v, .19, .244, d0 + .023, .801);
              let y = .89;
              B("beam", where, 1.336, mid + f * (halfway + .067), .195, 2.481, .13, .923);
              B(wood, where, 1.337, v + f * (.5 * d0 - .042), .179, 2.48, .086, .811);
              for (let h0 of [ y, 2.139 ]) B(wood, where, h0, v, .166, .086, d0 - .136, .92);
              if ((roll + f + k) % 3 != 0) {
                B("pale", where, 1.513, v, .147, 1.148, d0 - .209, .493);
                for (let j = 1; j < 4; j++) B(wood, where, 1.512, v + (d0 - .207) * (j / 4 - .5), .177, 1.169, .04, .91);
                for (let y0 of [ 1.086, 1.884 ]) B(wood, where, y0, v, .182, .048, d0 - .158, .868);
              } else for (let j = -1; j <= 1; j++) B(wood, where, 1.241, v + j * (d0 - .241) * .265, .153, 2.09, .042, .914);
              lock(where, v, .206, d0);
            }
            B("beam", where, 2.43, 0, .236, .185, d - .29, .882);
            B("boards", where, .5 * (h + 2.321) - .107, 0, .09, h - 2.52, d - .578, .755);
            B(wood, where, h - .254, 0, .154, .137, d - .153, .887);
            for (let offset of [ -1, 1 ]) B(wood, where, 2.299, mid + .637 * offset, .186, .091, .233, .947);
          }
        }
      }
      if (!row && (!wing || w > 10.7 && roll % 3 == 0)) {
        const pos = .179 * (roll % 5 - 2), z0 = .696 - e, H = wing ? .703 : .851;
        const len = wing ? 1.364 : 1.758 + roll % 4 * .069;
        B("boards", pos, H - .046, z0, len, .094, .664, .96);
        for (let k of [ -1, 1 ]) {
          B("beam", pos, H - .184, z0 + .251 * k, len - .181, .165, .065, .88);
          B(wood, pos + k * (len / 2 - .181), H - .481, z0, .079, .059, .476, .946);
          for (let j of [ -1, 1 ]) B(wood, pos + k * (len / 2 - .181), H / 2 + .015, z0 + .213 * j, .097, H - .117, .091, .97);
        }
        B(wood, pos, .283, z0 - .172, len - .335, .067, .072, .76);
        lock(pos, z0, len, .69);
        if (roll % 4 == 0 || wing) {
          furnish("jar24", roll % 2 ? "kilnRed23" : "kilnBlack23", pos - .338, H + .002, z0, .591, .664, .591, .834);
          furnish("ricebowl", "china", pos + .281, H - .004, z0 + .089, .208, .113, .215, .954);
        } else {
          furnish("teapot23", "china", pos - .276, H - .003, z0, .933, .949, .927, .991, -.583);
          furnish("handle23", "cobalt", pos - .276, H - .003, z0, .933, .949, .927, .928, -.583);
          for (let k of [ 0, 1 ]) furnish("ricebowl", k % 2 ? "china" : "blackpot", pos + .061 + .188 * k, H - .004, z0 + .142 - .193 * k, .147, .087, .148, .957);
          for (let i = 0; i < 2; i++) furnish("book23", i ? accent : "cream24", pos + .561, H + .009 + .041 * i, z0 + .008, .87, 1.022, .878, .958, .05 * i - .046);
        }
        if (!wing) {
          const K = roll % 2 ? 1 : -1;
          for (let i = 0; i < (roll % 3 == 0 ? 2 : 1); i++) {
            let x0 = 1.546 * (i ? -K : K);
            B("boards", x0, .475, z0 + .493, .441, .071, .465, .913);
            for (let a of [ -1, 1 ]) for (let b of [ -1, 1 ]) B(wood, x0 + .158 * a, .27, z0 + .493 + .163 * b, .071, .366, .068, .866);
            for (let a of [ -1, 1 ]) B(wood, x0 + .157 * a, .197, z0 + .493, .054, .062, .304, .854);
            lock(x0, z0 + .493, .439, .452);
          }
        }
      }
    }
    !function(buckets) {
      const records = homes34.entries = [];
      homes34.entryRaw = [];
      for (const g of homes34.gates) {
        const q = {
          id: 1e4 + g.id,
          plot: g.id,
          kind: "gate",
          ajar: g.role ? [0,0] : [(g.roll%13)*.0061,((g.roll>>>4)%17)*.0054],
          x: g.x,
          z: g.z,
          a: 1 === g.s ? 0 : Math.PI,
          c: g.s,
          s: 0,
          u: 0,
          w: g.opening + .87,
          d: 0,
          W: g.opening - .114,
          wood: g.wood,
          h: 2.35,
          roll: g.roll
        };
        records.push(q);
        for (let i = Math.floor((q.x - 3) / 10); i <= Math.floor((q.x + 3) / 10); i++) for (let j = Math.floor((q.z - 3) / 10); j <= Math.floor((q.z + 3) / 10); j++) {
          const key = 197 * i + j;
          buckets.has(key) || buckets.set(key, []);
          buckets.get(key).push(q);
        }
        const B = (m, u, y, v, w, h, d, t = 1) => {
          const [x, z] = rel34(q, u, v);
          cube(m, x, y, z, w, h, d, q.a, 0, t);
        };
        const p = q.W / 2 - .145, L = p - .004, frame = q.wood;
        const {means, age} = g.profile;
        // Keep the two leaves at their original width and rotation centres.
        const boards = means === 2 ? 4 : means === 1 ? 5 : 6;
        const strap = [.091,.108,.147][means];
        const fixed = g.roll % 2 ? 1 : -1;
        B("boards", 0, .127, -.04, q.W - .115, .102, .19, .841);
        for (const k of [ -1, 1 ]) {
          B(frame, k * (p + .042), 1.212, -.055, .085, 2.308, .159, .891);
          B("step", k * (p + .097), .258, .167, .152, .302, .243, .832);
          const pivot = k * p;
          doors34.flag = [ q, k ];
          const tint = (.751 + (g.roll + 11 * k) % 8 * .023) * (1.097 - .117 * age);
          for (let i = 0; i < boards; i++) {
            const patch = age === 2 && k === fixed && i === g.roll % boards;
            B(patch ? "raw23" : i % 2 ? "boards" : frame, pivot, 1.236, -.063 - (i + .5) * L / boards,
              patch ? .081 : .072, 2.207, L / boards - .0027 - age * .0012, patch ? 1.14 : tint + i % 3 * .02);
          }
          if (age === 2 && k === fixed) B("iron", pivot - .042 * k, .247, -.063 - L / 2, .017, .108, L - .035, .57);
          for (let y of [ .361, 1.137, 2.116 ]) {
            B("beam", pivot + .059 * k, y, -.063 - L / 2, .077, strap, L - .013, .93);
            B("iron", pivot - .043 * k, y, -.092 - .22 * L, .015, .065, .51 * L, .726);
            for (let w of [ .06, .37, .85 ]) B("iron", pivot - .055 * k, y, -.063 - L * w, .027, .027, .031, .76);
          }
          B("iron", pivot - .049 * k, 1.189, -.063 - .813 * L, .031, .193, .128, .826);
          B("bronze", pivot - .079 * k, 1.215, -.063 - .813 * L, .064, .063, .063, .854);
          const [X, Z] = rel34(q, pivot - .083 * k, -.063 - .813 * L);
          place23("pull23", "iron23", X, 1.161, Z, q.a - k * Math.PI / 2, 1, .94, .97, 1.02);
          doors34.flag = null;
        }
      }
    }(buckets);
    for (const q of doors34.showcase) for (let i = Math.floor((q.x - 3) / 10); i <= Math.floor((q.x + 3) / 10); i++) for (let j = Math.floor((q.z - 3) / 10); j <= Math.floor((q.z + 3) / 10); j++) {
      const k = 197 * i + j;
      buckets.has(k) || buckets.set(k, []);
      buckets.get(k).push(q);
    }
    doors34.furnishing = !0;
    finish();
    doors34.furnishing = !1;
    for(const pair of doors34.all.values())if(pair.q.ajar)rotate34(pair,0);
    for (const obj of G.children.slice(born)) {
      obj.userData.rooms34 = !0;
      metric34(obj);
    }
    seed = hold;
  }();
}
