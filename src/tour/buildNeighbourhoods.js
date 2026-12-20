function buildNeighbourhoods() {
  !function() {
    const save = seed;
    seed = 74876;
    const wall = (x, X, z, h = 2.75) => {
      const m = (x + X) / 2, W = X - x;
      panelBox("masonry", m, .5 * h, z, W, h, .44, 0, 4.4, .86 + .2 * rand());
      panelBox("old", m, .295, z, W + .04, .59, .51, 0, 3.5);
      cube("stone", m, .627, z, W + .064, .077, .532);
      cube("head", m, h + .067, z, W + .052, .14, .564);
      cube("slate", m, h + .199, z, W + .18, .117, .76);
      for (let i = 0; i < W - .18; i += .211) cube("head", x + .107 + i, h + .256, z, .086, .071, .81);
      solid(m, z, W, .62);
    };
    function rail(x, z, s) {
      const r = 1.73, center = z + s * r * .5;
      panelBox("old", x, .23, center, .406, .46, r, 0, 1.84);
      cube("stone", x, .48, center, .44, .106, 1.77);
      for (let j = 0; j < 6; j++) {
        const Z = z + s * (.14 + .285 * j);
        cube("masonry", x, .684, Z, .254, .307, .117);
        cube("masonry", x, .99, Z, .254, .307, .117);
      }
      for (let y of [ .84, 1.17 ]) cube("old", x, y, center, .313, .089, r);
      cube("stone", x, 1.26, center, .406, .093, r);
      cube("masonry", x, .69, z + s * r, .428, 1.38, .46);
      cube("step", x, 1.39, z + s * r, .54, .101, .526);
      cube("head", x, 1.49, z + s * r, .407, .131, .42);
      solid(x, center, .47, 2.14);
    }
    function gate(a, b, z, s, x) {
      const H = 3.28 + .22 * rand();
      wall(a, x - 2.085 - .05, z, H - .63);
      wall(x + 2.085 + .05, b, z, H - .63);
      const q = (m, u, y, v, W, h, d, t = 1) => cube(m, x + u, y, z + s * v, W, h, d, 0, 0, t);
      for (const f of [ -1, 1 ]) {
        panelBox("masonry", x + 1.61 * f, H / 2, z, .949, H, 1.382, 0, 3.6);
        panelBox("old", x + 1.61 * f, .35, z, .99, .7, 1.43, 0, 2.3);
        q("stone", 1.61 * f, .748, 0, 1.025, .09, 1.492);
        for (let i = 0; i < 4; i++) q("step", 1.61 * f, H - .418 + .102 * i, .687, .99 + .093 * i, .101, .1 + .116 * i);
        q("beam", 1.07 * f, 1.656, .051, .206, 2.78, .29);
        q("stone", 1.08 * f, .361, .237, .276, .63, .658);
        for (let j = 0; j < 6; j++) q("boards", f * (j + .5) * .159, 1.59, -.087, .155, 2.54, .12, .75 + .26 * rand());
        for (let y of [ .6, 2.627 ]) q("walnut", .48 * f, y, .006, .95, .105, .078);
        q("iron", .191 * f, 1.55, .012, .165, .225, .053);
        bead("bronze", x + .191 * f, 1.558, z + .071 * s, .074, .083, .036);
        q("walnut", 1.73 * f, H + .124, 0, .31, .39, 1.92);
        rail(x + 1.955 * f, z + .718 * s, s);
      }
      q("dark", 0, 1.534, -.269, 2.31, 2.962, .18);
      q("beam", 0, 2.958, 0, 2.34, .239, .88);
      q("boards", 0, 3.142, .026, 2.36, .188, .67);
      for (let i = 0; i < 3; i++) q(1 === i ? "stone" : "step", 0, .065 + .128 * i, 1.25 - .331 * i, 2.74 - .24 * i, .13, .386);
      q("stone", 0, .19, .278, 2.28, .38, .653);
      q("beam", 0, H - .025, 0, 4.56, .163, 2.02);
      for (let f of [ -1, 1 ]) {
        for (let j = 0; j < 10; j++) q("slate", 0, H + .097 + .043 * j, f * (1.048 - .108 * j), 4.56, .117, .14);
        for (let i = -12; i <= 12; i++) beam("head", [ x + .181 * i, H + .565, z ], [ x + .181 * i, H + .171, z + 1.16 * f ], .093, !0);
      }
      q("head", 0, H + .6, 0, 4.73, .194, .18);
      q("slate", 0, H + .742, 0, 4.81, .09, .26);
      solid(x, z, 4.18, 1.54);
      solid(x, z + 1.12 * s, 2.8, .81);
    }
    bld(-56, -28.72, 15, 4.54, 0, 3.05, 2, !0);
    gate(137.5, 168.5, -16.27, 1, 158.56);
    wall(192.6, 206.3, -14.58, 2.56);
    gate(157.2, 186.4, -3.59, -1, 165.36);
    wall(248.1, 262.8, -5.19, 2.77);
    gate(289.2, 317.5, -3.47, -1, 300.6);
    wall(320.6, 337, -5.2, 2.48);
    wall(328.55, 337, -16.47, 2.67);
    for (let [x, z, w, a] of [ [ 150, -33, 23, 0 ], [ 182, -32, 23, 0 ], [ 201, -30, 11, 0 ], [ 172, 10, 26, Math.PI ], [ 304, 9.4, 24, Math.PI ], [ -337, 7, 16, Math.PI ], [ -280, -36, 24, 0 ] ]) bld(x, z, w, 4.35, a, 3.51 + .44 * rand(), rand() < .57 ? 1 : 3, !1);
    for (const [x, z, h] of [ [ -61, -22.4, 7.28 ], [ -90, -29.1, 8.1 ], [ -338, .8, 7.28 ], [ -260, -32, 9.42 ], [ -144, -30, 8.44 ], [ -181, 3, 8.81 ], [ 150, -23.6, 8.36 ], [ 185, 3, 8.94 ], [ 201, -21.6, 6.97 ], [ 251, 6.9, 8.04 ], [ 280, -31.4, 9.3 ], [ 311, 1.6, 8.81 ], [ 334, -24.6, 8.36 ] ]) {
      tree(x, z, h);
      trunk20(x, z, .44, .44);
    }
    seed = save;
  }();
  !function() {
    const seed0 = seed;
    seed = 79198;
    locust24(-60.7, -66.5, 10.43, .76);
    !function(x, z) {
      collect20(-81, z, "柏");
      let F = frame23(-81, 0, z);
      F.beam("bark20", 0, 0, 0, .113, .919 * 10.83, .032, .447, !1);
      for (let k = 0; k < 18; k++) {
        let t = 2.4 * k, r = 1.364 * (1 - k / 19) + .437, y = 10.83 * (.227 + .039 * k);
        let u = r * Math.cos(t), v = r * Math.sin(t);
        F.beam("shade", 0, y - .297, 0, u, y + .18, v, .107, !1);
        for (let j = 0; j < 31; j++) {
          let a = 2.3995 * j, s = .313 + .73 * rand();
          F.put("leaf", "pineNeedles33", .76 * u + s * Math.sin(a), y + .245 + 1.146 * rand(), .76 * v + s * Math.cos(a), .88, 1.59, .911, .671 + .341 * rand(), .65 + rand(), a);
        }
      }
      release20();
      trunk20(-81, z, .61, .61);
    }(0, -91.56);
    const F = frame23(-60.4, 0, -44.63);
    for (let j = 0; j < 21; j++) {
      let t = j * Math.PI * 2 / 21;
      for (let k = 0; k < 3; k++) {
        let b = t + k % 2 * Math.PI / 21;
        F.box(2 === k ? "stone" : "old", .809 * Math.sin(b), .103 + .206 * k, .809 * Math.cos(b), .228, .202, 2 === k ? .296 : .236, .897 + .111 * Math.sin(7 * t), 0, b);
      }
    }
    bowl32(F.pt(0, .084, 0), .728);
    for (let s of [ -1, 1 ]) F.box("raw23", 1.04 * s, .98, 0, .137, 1.96, .155);
    F.beam("post23", -1.249, 1.742, 0, 1.32, 1.742, 0, .174, !1);
    for (let k = -6; k <= 6; k++) F.put("bar", "twine24", .045 * k, 1.742, 0, .233, .042, .226, 1, 0, 0, .5 * Math.PI);
    F.beam("twine24", 0, 1.742, .103, 0, .111, .103, .029, !1);
    F.beam("post23", 1.219, 1.731, 0, 1.219, 1.429, .139, .066, !0);
    F.beam("raw23", 1.224, 1.422, .138, 1.497, 1.422, .138, .061, !1);
    solid(-60.4, -44.63, 2.803, 1.951);
    const Q = frame23(-82, 0, -65.51);
    for (let s of [ -1, 1 ]) {
      Q.box("step", 1.09 * s, .245, 0, .411, .49, .766);
      Q.box("post23", 1.09 * s, 1.692, 0, .197, 2.941, .241);
      Q.beam("beam", 1.09 * s, 2.13, 0, .514 * s, 2.914, 0, .123);
      Q.beam("raw23", 1.09 * s, .124, -.88, 1.09 * s, 1.769, 0, .124);
      Q.beam("raw23", 1.09 * s, .124, .88, 1.09 * s, 1.769, 0, .124);
    }
    Q.box("beam", 0, 3.025, 0, 2.826, .267, .281);
    Q.put("bar", "iron", 0, 2.701, 0, .087, .659, .087);
    const g = new T.LatheGeometry([ [ .626, 0 ], [ .647, .044 ], [ .567, .133 ], [ .454, .89 ], [ .417, 1.061 ], [ .298, 1.203 ], [ .071, 1.273 ], [ 0, 1.289 ], [ 0, 1.246 ], [ .242, 1.164 ], [ .359, 1.046 ], [ .508, .157 ], [ .541, 0 ], [ .626, 0 ] ].map(v => new T.Vector2(...v)), 48);
    g.translate(-82, 1.084, -65.51);
    batchGeom(g, "bell18");
    for (let [y, r] of [ [ 1.171, .599 ], [ 1.218, .574 ], [ 1.973, .454 ], [ 2.12, .429 ] ]) {
      let ring = new T.TorusGeometry(r, .023, 7, 44);
      ring.rotateX(Math.PI / 2);
      ring.translate(-82, y, -65.51);
      batchGeom(ring, "rim18");
    }
    solid(-82, -65.51, 2.723, 1.743);
    seed = seed0;
  }();
  finish();
  // Keep the new furnishings separate from the indexed lighting atlas.
  dressTradeCourts();
  !function() {
    palette23("roof24", "bakedTile24", 9013120, .84, .859);
    !function() {
      const seed0 = seed, rng0 = rng23;
      const {put: put, emit: emit, block: block} = batch24(true);
      const counts = [ 0, 0, 0, 0 ], extra = [];
      let id = 0;
      for (let [X, Z, W, D, zone, roll, role] of plots24) {
        const key = id++;
        homes34.plot = key;
        seed = roll;
        block(X, Z, key);
        counts[zone]++;
        const s = "liHouse" === role || "changHouse" === role ? -1 : 1;
        const phi = s < 0 ? Math.PI : 0;
        const rot = (x, z) => [ X + x * s, Z + z * s ];
        const P = (m, x, y, z, w, h, d, ang = 0, c = 1, tex = 0, tilt = 0, detail = !1) => put(m, X + x * s, y, Z + z * s, w, h, d, phi + ang, c, tex, tilt, detail);
        const B = (m, x, y, z, w, h, d, c = 1, detail = !0) => P(m, x, y, z, w, h, d, 0, c, 1, 0, detail);
        const lock = (x, z, w, d) => solid(...rot(x, z), w, d);
        let rich = !!role || rand() < [ .24, .32, .25, .23 ][zone];
        // Keep the old placement RNG intact. The same craft, patina and means are
        // shared by the gate and rooms. These are visual studies, not a census.
        const profile = householdProfile(roll, rich, role);
        // Work here uses a separate stream. Changing a cornice must never move
        // the next wing, tree, doorway, or any of the established routes.
        const vary = random32(roll ^ 0x61c793);
        const tiled = profile.means === 2 || (profile.means === 1 && vary() > .38);
        const plain = !tiled && profile.means === 0 && vary() < .71;
        const cap = role ? "entry" : plain ? "lean" : tiled ? "stepped" : "ridge";
        const reveal = .075 * vary() + .042 * profile.means;
        const trim = 1.01 - .099 * profile.age;
        const work = profile.trade;
        const frontage = rand(), lime = rich ? "masonry" : frontage < .48 ? "loess" : frontage < .66 ? "old" : "ochre";
        const wo = rich ? "post23" : profile.age === 2 ? "dull24" : "raw23", brown = rich && rand() < .55 ? "darkred23" : wo;
        const frame = frame23(X, 0, Z, phi);
        const north = .5 * -D + .62, south = .5 * D - .51, left = .5 * -W + .54, right = .5 * W - .54;
        let hh = 3.12 + .733 * rand() + (role ? .21 : .136 * profile.means - .058 * profile.age), h = rich ? 2.74 + .3 * rand() : 2.166 + .49 * rand(), hall = role ? 5.66 : 4.11 + .6 * rand(), front = north + hall;
        const shade = (.912 + .168 * rand()) * (1.043 - .096 * profile.age);
        const deep = role || D >= 19.7;
        rand();
        const roof = (x, z, w, d, H, dir = 0, grey = 1, fancy = !1) => {
          const a = dir * Math.PI / 2, rise = d * (rich ? .244 : .215) * (role ? 1 : .76 + (roll + 7 * dir) % 13 * .037);
          const len = d / 2 + (dir ? .454 : .337 + 1.47 * reveal), pitch = Math.atan2(rise, len);
          const run = Math.hypot(len, rise);
          grey *= 1.036 - .105 * profile.age;
          gate.roofs.push({x,z,w:w+.324,H,dir,len,rise,grey});
          for (let k of [ -1, 1 ]) {
            let t = k * len / 2;
            P("roof24", x + Math.sin(a) * t, H + .5 * rise + .021, z + Math.cos(a) * t, w + .324, .151, Math.hypot(len, rise) + .022, a, grey, 2, pitch * k);
            P("post23", x + 2 * Math.sin(a) * t, H - .089, z + 2 * Math.cos(a) * t, w + .31, .118, .134, a, .796, 1, 0, !0);
            if (dir === 0 && profile.age === 2 && k === 1) {
              // A few replaced courses overlap older tile, flush to the roof slope.
              const dx = w * (roll % 17 - 8) * .044;
              for (let j = 0; j < 2; j++) {
                const f = .56 + j * .245;
                P("roof24", x + dx + .11 * j, H + (1 - f) * rise + .104 / Math.cos(pitch), z + f * len,
                  .68 + .22 * j + .21 * (roll % 4), .024, .25 * run, 0, grey * (1.22 + j * .07), 2, pitch, !0);
              }
            }
          }
          const ridge = fancy ? .226 : .138 + .052 * vary();
          P("head", x, H + rise + .042 + .5 * ridge, z, w + .43 + reveal, ridge, .26, a, grey);
          if (!dir && tiled) {
            P("rim23", x, H + rise + ridge + .076, z, w + .531 + reveal, .074, .332, a, grey * 1.08);
            for (const end of [-1, 1]) {
              B("head", x + end * (.5 * w + .08), H + rise + ridge + .174, z, .388, .131, .261, grey);
              B("rim23", x + end * (.5 * w + .16), H + rise + ridge + .26, z, .266, .073, .286, grey);
            }
          }
          // A continuous gable follows the two roof planes down to the wall plate.
          put(lime,X+x*s,H+(rise-.14)*.5,Z+z*s,w-.01,rise+.14,d,phi+a,.789,0,0,false,
            {rise,edge:rise*(1-d/(2*len))});
          if (fancy) for (let g of [ -1, 1 ]) {
            let u = g * w * .49;
            for (let k of [ -1, 1 ]) {
              let v = k * len * .5;
              P("rim23", x + Math.cos(a) * u + Math.sin(a) * v, H + .5 * rise + .151, z - Math.sin(a) * u + Math.cos(a) * v, .204, .139, Math.hypot(len, rise) + .09, a, grey, 2, pitch * k, !0);
            }
          }
          return {rise, pitch};
        };
        function perimeter(x, z, w, d, H, material) {
          P(material, x, .5 * H, z, w, H, d, 0, shade);
          P("old", x, .36, z, w + .026, .725, d + .026, 0, .784);
          P("head", x, H + .079, z, w + .138, .158, d + .138, 0, .911);
          lock(x, z, w, d);
        }
        function frontWall(l, r) {
          const w=r-l, at=(r+l)/2;
          if(w<=0)return;
          const facade=role?lime:form.front===2?"old":form.front===0?"loess":form.front===4?"ochre":form.front===5?"lime":lime;
          const plinth=form.plinth;
          const tone=shade*(form.front===5?.88:1);
          P(facade,at,h*.5,south,w,h,.386,0,tone);
          P("old",at,plinth*.5,south,w+.026,plinth,.414,0,.715+.061*profile.means);
          if(form.front!==0)B(form.front===4?"step":"head",at,plinth+.026,south,w+.028,.059,.444,.942);
          P("head",at,h+.045,south,w+.092,.096,.508,0,.866);
          P("roof24",at,h+.124,south,w+.138,.081,.567,0,.82+.145*trim,2,form.front%2?.056:-.041);
          lock(at,south,w,.386);
        }
        const a0 = (1 === zone ? -1 : 1) * (rand() < .23 ? -1 : 1);
        const gx = role ? 0 : a0 * Math.min(.225 * W, Math.max(.31, W * (.098 + .111 * rand())));
        const design=role?null:design48(W,D,roll,profile,a0);
        if(design){
          hh=design.height;
          hall=design.depth;
          front=north+hall;
        }
        const gable=(m,x,y,z,w,h,d,a,c,shape)=>put(m,X+x*s,y,Z+z*s,w,h,d,phi+a,c,0,0,false,shape);
        const form=gateForm45(roll,role,profile,W,h,plain,tiled);
        const opening=form.opening;
        const gate = {
          id: key,
          x: X + gx * s,
          z: Z + south * s,
          s: s,
          gx: gx,
          X: X,
          Z: Z,
          role: role,
          profile,
          cap,form,design,wallHeight:h,width:W,depth:D,roofs:[],screen:null,
          opening: opening,
          front: front,
          south: south,
          wood: wo,
          roll: roll
        };
        homes34.gates.push(gate);
        frontWall(left - .14, gx - .5 * opening);
        frontWall(gx + .5 * opening, right + .14);
        const gt=form.height;
        for(const k of [-1,1])lock(gx+k*(.5*opening-.038),south-.412,.415,1.499);
        faceGate45(gate,P,B);
        if (role) roof23(...rot(gx, south), gt + .514, gt, .697, .825, opening + 1.071, phi, "entry"); else {
          const span = form.span;
          const reach = form.overhang;
          const slope = form.tilt;
          vary();
          const peak = Math.tan(slope) * reach;
          if (plain) {
            // A single pitch sheds water into the yard, away from the lane.
            P("roof24", gx, gt + .063 + peak, south, span, .114, reach * 2 / Math.cos(slope), 0, trim, 2, -slope);
          } else {
            for (const k of [-1, 1]) P("roof24", gx, gt + .061 + peak / 2, south + reach * .5 * k,
              span, .119, reach / Math.cos(slope) + .023, 0, trim, 2, slope * k);
            P("rim23", gx, gt + peak + .157, south, span + .096, tiled ? .183 : .125, .214, 0, trim);
            if (tiled) {
              P("head", gx, gt + peak + .268, south, span + .152, .068, .289, 0, trim);
              for (const end of [-1,1]) B("rim23", gx + end * (span * .5 - .114), gt + peak + .36, south, .292, .128, .249, trim);
            }
          }
        }
        for (let k of [ -1, 1 ]) perimeter(k * right, (front + south) / 2, .278, south - front, h - .13, lime);
        if(design){
          // Isolate the pre-existing gate, garden and screen choices from
          // changes to the number of side buildings on a plot.
          for(let i=0;i<(deep?6:3);i++)rand();
          for(const wing of design.wings){
            const {k,len,d,h:y,setback,opening}=wing;
            const x=k*(right-.19-.5*d),z=front+setback+.5*len;
            lock(x,z,d,len);
            const tone=(.87+.115*vary())*(1.04-.114*profile.age);
            const skin=wing.short&&profile.means!==2?"loess":lime;
            roof48(gate,P,gable,x,z,len,d,y,1,tone,wing,false,skin);
            const u=len<7.12?k*Math.min(.226*len,1.362):0;
            recordHome34(...rot(x,z),len,d,y,phi-k*Math.PI*.5,skin,wo,"wing",u,opening,roll+k,solids.at(-1));
          }
          if(design.ears)earBays48(gate,P,perimeter,lock,north,right,lime,wo);
        } else for (let k of deep ? [ -1, 1 ] : [ a0 ]) {
          const width = (W > 17 ? 3.435 : 2.896) + .26 * rand(), length = south - front - 4.74 - .55 * rand();
          if (length < 4.03) continue;
          const x = k * (right - .19 - .5 * width), z = front + 1.34 + .5 * length;
          const v = k * (right - .187 - width), h1 = hh - .42;
          lock(x, z, width, length);
          roof(x, z, length, width, h1, 1, .81 + .2 * rand(), !!role);
          recordHome34(...rot(x, z), length, width, h1, phi - k * Math.PI * .5, lime, wo, "wing", 0, 1.41, roll + k, solids[solids.length - 1]);
          role && P("step", v - .39 * k, .058, z, .724, .121, length + .154);
        }
        const wide = design?.span ?? right-left, mid = .5 * (north + front);
        let mainRoof;
        if (role) {
          const j = {
            key: key,
            role: role,
            X: X,
            Z: Z,
            W: W,
            D: D,
            gx: gx,
            south: south,
            north: north,
            front: front,
            left: left,
            right: right,
            hh: hh,
            wide: wide,
            mid: mid,
            hall: hall,
            s: s,
            phi: phi,
            zone: zone
          };
          samples24.push(j);
          sample24(j);
        } else {
          lock(0, mid, wide, hall);
          mainRoof = roof48(gate,P,gable,0,mid,wide,hall,hh,0,(.91+.27*rand())*(1.036-.105*profile.age),null,tiled,design.walls);
          gate.ridgeHeight = hh + mainRoof.rise;
          recordHome34(...rot(0, mid), wide, hall, hh, phi, design.walls, wo, "main", 0, design.width, roll, solids[solids.length - 1]);
          if (rich || rand() < .23) {
            let hx = 1.58 * a0, v = south - 2.465;
            gate.screen={x:hx,z:v};
            P("old", hx, .893, v, 3.02, 1.786, .302);
            P("head", hx, 1.844, v, 3.254, .157, .473);
            lock(hx, v, 3.12, .33);
          }
          if (rand() < .3 && D > 19.1) {
            const x = 1.78 * (gx > 0 ? -1 : 1), z = front + .42 * (south - front);
            tree(...rot(x, z), 5.32 + 1.74 * rand(), "yard");
            trunk20(...rot(x, z), .357, .36);
          }
        }
        if (!role) {
          // The working bay sits on the inner face of the long return wall.
          // Below shoulder level the contents are inside the wall's existing
          // clearance. Only the canopy extends into the court, above the walk.
          const hand = gx > 0 ? -1 : 1;
          const width = Math.min(right - 1.66, (work === "wood" ? 3.34 : work === "field" ? 2.84 : 2.26)
            + .38 * profile.means + .44 * vary());
          const center = hand * (right - .56 - width / 2 - vary() * .42);
          const covered = work !== "cloth" && (work !== "field" || tiled);
          const high = Math.max(2.31, h - .18), length = .72 + .21 * profile.means + .158 * vary();
          gate.bay = {x: X + center * s, z: Z + (south - .321) * s, width, covered};
          if (covered) {
            const fall = .204 + .097 * vary();
            const slope = Math.atan2(fall, length);
            P("roof24", center, high + fall * .5, south - .149 - length * .5,
              width + .34, .109, Math.hypot(length, fall), 0, .92 * trim, 2, -slope);
            B(wo, center, high - .087, south - length - .086, width + .27, .109, .104, .812);
            for (const end of [-1,1]) {
              const where = center + end * (.5 * width - .159);
              B(wo, where, high * .5, south - .241, .11, high, .116, .89);
              P(wo, where, high - .103 + .5 * fall, south - .154 - length * .5,
                .11, .124, Math.hypot(length, fall), 0, .87, 1, -slope, true);
              P(wo, where, high - .338, south - .212 - .375 * length, .077, .085,
                Math.hypot(.518, .75 * length), 0, .87, 1, Math.atan2(.518, .75 * length), true);
            }
          }
          const ledge = south - .319;
          if (work === "cloth") {
            // The same colour family as the linen in this household's rooms.
            const print = ["indigo24","greenPrint23","claret","gingham23","cream24"][roll % 5];
            for (const end of [-1,1]) B(wo, center + end * .44 * width, 2.081, ledge, .082, .107, .293, .85);
            B(wo, center, 2.101, ledge - .072, width, .052, .054);
            for (let j = 0; j < 2 + profile.means; j++) {
              const step = .82 * width / (2 + profile.means);
              const u = center + step * (j - .5 * (1 + profile.means));
              const drop = .796 + .667 * vary();
              const cloth = j % 2 ? "cream24" : print;
              for (const k of [-1,1]) P(cloth, u + k * .212 * step, 2.12 - drop * .5, ledge - .091,
                step * .429, drop, .012, k * .136, k < 0 ? .97 : .8, 0, 0, true);
            }
          } else if (work === "field") {
            const drop = .492 + .27 * vary();
            for (const t of [-1, 1]) B(wo,center + t * width * .43,1.681,ledge,.093,.145,.299,.845);
            B(wo,center,1.703,ledge - .068,width,.063,.06,.882);
            for (let j = 0; j < 3 + profile.means; j++) {
              const x = center + (j - 1 - profile.means * .5) * width / (4 + profile.means);
              const height = drop + .226 * vary();
              frame.put("bar", "twine24", x, 1.708 - height * .5, ledge, .166, height, .176, .781 + .37 * vary());
              B("string23", x, 1.611, ledge, .164, .028, .19, .734);
            }
          } else {
            const level = .716 + .362 * vary();
            B(wo, center, level - .038, ledge, width, .076, .249, .952);
            if (work === "wood") {
              for (let j = 0; j < 3 + profile.means; j++)
                B(j % 2 ? "raw23" : "boards", center + .288 * (vary() - .5), level + .071 * j + .035,
                  ledge, width * (.94 - .079 * j), .07, .214 - .022 * vary(), .856 + .267 * vary());
            } else if (work === "grain") {
              // Lidded, divided bins for storing seed above splash height.
              const bins = 2 + profile.means, step = (width - .528) / bins;
              for (let j = 0; j < bins; j++) {
                const at = center + (j - .5 * (bins - 1)) * step, size = .324 + .173 * vary();
                B("boards", at, level + .5 * size, ledge, step - .045, size, .206, .803 + .203 * vary());
                B(wo, at, level + size + .026, ledge, step - .021, .052, .235, .872);
              }
            } else if (work === "pots") {
              const count = 3 + profile.means;
              for (let j = 0; j < count; j++) {
                const at = center + (j - .5 * (count - 1)) * (width - .611) / count;
                frame.put("jar24", j % 3 ? "kilnPot23" : "kilnBlack23", at, level, ledge,
                  .309, .328 + .274 * vary(), .299, trim);
              }
            }
          }
          // Low repairs follow the bottom courses of the wall. Leave the
          // outer grille and both door pivots clear.
          for (let j = 0; j < profile.age; j++) {
            const x = center + hand * (.58 * j - .18 + .126 * vary());
            const rows = j ? 2 : 3;
            for (let row = 0; row < rows; row++) {
              B("old",x + .08 * row,.413 + .108 * row,south + .201,
                .795 - row * .15, .105, .045 + .01 * j, .64 + .368 * vary());
            }
          }
          const kind = roll % 11, older = rich || 6 === kind;
          const pal = profile.means===2?"dressed23":profile.age===2?"old":"raw23";
          const brick = (x, y, z, w, h, d, t = .87) => P(pal, x, y, z, w, h, d, 0, t, 0, 0, !0);
          if (older || form.front===1 || 3 === kind) {
            const u = (gx > 0 ? -1 : 1) * (.5 * W - 2.86);
            for (let j of [ -1, 1 ]) {
              brick(u + .862 * j, 1.315, south + .197, .094, 1.077, .092);
              brick(u, 1.313 + .505 * j, south + .21, 1.807, .089, .105, 1.07);
            }
            brick(u, 1.31, south + .201, 1.647, .927, .044, .213);
            let type = kind % 3;
            for (let k = -3; k <= 3; k++) brick(u + .218 * k, 1.31, south + .239, .058, .946, .084, .975);
            for (let v of [ -1, 1 ]) brick(u, 1.314 + v * (1 === type ? .206 : .335), south + .236, 1.677, .051, .08, 1.084);
          }
          if (kind % 3 == 0 || older) {
            let x0 = (roll % 2 ? 1 : -1) * (.5 * wide - .987), z0 = north + (.297 + .08 * vary()) * hall;
            let h0 = gate.ridgeHeight - Math.abs(z0 - mid) * mainRoof.rise / mainRoof.slopes.find(q=>q.k===-1).len, H = .61 + kind % 4 * .126;
            P("old", x0, h0 + (H - .67) / 2, z0, .456, H + .67, .446, 0, .836);
            P("head", x0, h0 + H, z0, .55, .14, .523, 0, .819);
            P("old", x0, h0 + H + .194, z0, .351, .353, .35, 0, .596);
            P("rim23", x0, h0 + H + .38, z0, .406, .071, .411, 0, .413);
          }
        }
        extra.push([ X, Z, s, front, south, gx, role ]);
      }
      emit();
      seed = seed0;
      rng23 = rng0;
    }();
    !function() {
      measure24(5.01, 1.03, 12.365, .061, .941);
      place23("pick24", "raw23", 5.063, 1.031, 12.109, -.043);
      place23("flask24", "tarnish24", 8.139, 1.032, 12.426, .441, .69, .68, .699);
      const f = frame23(-5.08, 1.03, 11.89, 0);
      for (let k = 0; k < 3; k++) f.put("bobbin23", "ash23", -.118 * k, 0, -.029, .105, .164, .105, .87);
    }();
    outdoors24();
  }();
  finish();
}
