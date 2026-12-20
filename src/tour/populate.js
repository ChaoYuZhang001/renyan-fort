function populate() {
  seed = 34219;
  geo.pebble = new T.IcosahedronGeometry(.5, 0);
  geo.bar = new T.CylinderGeometry(.5, .5, 1, 8);
  geo.bead = new T.SphereGeometry(.5, 7, 5);
  !function() {
    for (const [m, k, col, r] of [ [ "masonry", "kiln", 11117721 ], [ "loess", "earthwall", 13675906 ], [ "ochre", "earthwall", 14860697 ], [ "lime", "earthwall", 15392966 ], [ "old", "kiln", 9211272 ], [ "plinth", "kiln", 12499374 ], [ "stone", "granite", 12564134 ], [ "step", "granite", 9932156 ], [ "boards", "timber", 8540983 ], [ "rust", "timber", 7092518 ], [ "leaf", "granite", 7631170 ], [ "cloth", "earthwall", 14137480 ], [ "burlap", "earthwall", 11370321 ], [ "pot", "earthwall", 10180666 ], [ "grain", "earthwall", 15054948 ], [ "shade", "timber", 3942944 ], [ "ash", "granite", 7368549 ], [ "pale", "timber", 12428667 ] ]) {
      const t = tx[k + "N"];
      t.colorSpace = T.NoColorSpace;
      material[m] = new T.MeshStandardMaterial({
        color: col,
        roughness: .9,
        map: tx[k],
        normalMap: t,
        normalScale: new T.Vector2(.52, .52),
        side: T.DoubleSide
      });
    }
    for (let k of [ "head", "slate", "dark", "beam", "pine", "bar" ]) material[k].color.multiplyScalar(1.36);
  }();
  !function() {
    for (let m of [ "plinth", "masonry", "loess", "old", "boards", "ochre", "lime", "step", "stone", "beam", "pine", "head" ]) {
      let mat = material[m];
      mat && (mat.onBeforeCompile = shader => {
        shader.uniforms.weatherMap = {
          value: tx.earthwall
        };
        shader.vertexShader = "varying vec3 wCoord;\n" + shader.vertexShader.replace("#include <project_vertex>", "\n    #include <project_vertex>\n    vec4 wv=vec4(transformed,1.);\n    #ifdef USE_INSTANCING\n     wv=instanceMatrix*wv;\n    #endif\n    wCoord=(modelMatrix*wv).xyz;");
        shader.fragmentShader = "uniform sampler2D weatherMap;varying vec3 wCoord;\n" + shader.fragmentShader.replace("#include <map_fragment>", "\n    #include <map_fragment>\n    vec2 ePos=vec2(wCoord.x+wCoord.z,wCoord.y);\n    float n0=texture2D(weatherMap,ePos*.058).r;\n    float n1=texture2D(weatherMap,ePos*vec2(.25,.055)).r;\n    float n2=texture2D(weatherMap,ePos*.49).r;\n    float wear=smoothstep(.1,.53+1.7*n2,wCoord.y+.29*(n1-.55));\n    float drip=1.-smoothstep(0.,1.3,abs(wCoord.y-3.24));\n    diffuseColor.rgb*=clamp(.86+.32*n0+.21*(n1-.5)+.21*(n2-.5),.59,1.34);\n    diffuseColor.rgb*=mix(vec3(.41,.37,.34),vec3(1.),wear);\n    diffuseColor.rgb*=1.-drip*.2*(1.-n1);\n    diffuseColor.rgb*=1.-.26*smoothstep(6.0,6.48,wCoord.y)*(1.-step(6.49,wCoord.y));\n    ");
      });
    }
  }();
  {
    let t = tx.bakedTile24N = sceneTexture("assets/surface-4c5784733ec8.png");
    t.flipY = !1;
    t.colorSpace = T.NoColorSpace;
    t.generateMipmaps = !0;
    t.minFilter = T.LinearMipmapLinearFilter;
    t.magFilter = T.LinearFilter;
    t.anisotropy = Math.min(quality.anisotropy, 4);
    t.wrapS = t.wrapT = T.RepeatWrapping;
  }
  {
    let t = tx.bakedTile24 = sceneTexture("assets/surface-f664ba3abc3b.jpg");
    t.flipY = !1;
    t.colorSpace = T.SRGBColorSpace;
    t.generateMipmaps = !0;
    t.minFilter = T.LinearMipmapLinearFilter;
    t.magFilter = T.LinearFilter;
    t.anisotropy = Math.min(quality.anisotropy, 4);
    t.wrapS = t.wrapT = T.RepeatWrapping;
  }
  {
    let t = tx.field28 = sceneTexture("assets/surface-0a31567d1257.png");
    t.flipY = !1;
    t.colorSpace = T.NoColorSpace;
    t.anisotropy = Math.min(quality.anisotropy, 4);
  }
  {
    let t = tx.routes24 = sceneTexture("assets/surface-67641f2c2748.png");
    t.flipY = !1;
    t.colorSpace = T.NoColorSpace;
    t.generateMipmaps = !1;
    t.minFilter = T.LinearFilter;
    t.magFilter = T.LinearFilter;
    t.anisotropy = 1;
  }
  sun.color.set(16769717);
  sun.intensity = 4.28;
  sky.color.set(13361147);
  sky.groundColor.set(11902081);
  sky.intensity = 1.78;
  sun.shadow.mapSize.set(quality.shadow || 1, quality.shadow || 1);
  sun.shadow.bias = -142e-6;
  sun.shadow.normalBias = .029;
  Object.assign(sun.shadow.camera, {
    left: -51,
    right: 51,
    top: 47,
    bottom: -47,
    far: 183
  });
  sun.shadow.camera.updateProjectionMatrix();
  sunAt(0, 12);
  cross14 && function() {
    const W = cityHalf28, x = -(3.231 + .604 * cityExtra28), Z = -(W + 1.867);
    const C = {
      id: "city",
      name: "市楼",
      x: 0,
      z: 0,
      entry: [ x, Z - 1.276 ],
      steps: [],
      levels: [],
      base: W,
      sx: x
    };
    loft34.buildings = [ C ];
    function layer(t, name, y, w, d, wt, dt, door) {
      let k = t.levels.length;
      t.levels.push({
        t: t.id,
        k: k,
        name: name,
        y: y,
        w: w,
        d: d,
        wt: wt,
        dt: dt,
        door: door,
        rect: [],
        holes: [],
        pins: []
      });
    }
    function add(t, x, a, b, w, bottom, top, n, stone = !1) {
      let A = t.levels[bottom], B = t.levels[top];
      let s = {
        id: t.id,
        x: x,
        a: a,
        b: b,
        w: w,
        i: bottom,
        j: top,
        f: A.y,
        y: B.y,
        n: n,
        stone: stone
      };
      t.steps.push(s);
      return s;
    }
    layer(C, "西北角 · 侧门", 0, 0, 0);
    layer(C, "侧门 · 石阶", 1.092, 0, 0);
    layer(C, "木阁一层", 4.01, W - .326, W - .326, 1.588, 1.741, 3);
    layer(C, "木阁二层", 7.175, 2.276, 2.276, 1.566, 1.686, -1);
    layer(C, "顶层 · 洪钟", 10.36, 2.895, 2.895, 1.762, 1.586, 1);
    add(C, x, Z, -W - .53, 1.189, 0, 1, 6, !0);
    add(C, x, .213 - W, -2.214, cityExtra28 ? .875 : .772, 1, 2, 14);
    add(C, 1.001, .98, -.721, .782, 2, 3, 14);
    add(C, -1.001, -.956, .703, .782, 3, 4, 14);
    const hw = cityExtra28 ? .501 : .412;
    C.cut = [ x - hw, x + hw, .276 - W, -2.21 ];
    C.levels[2].holes.push(C.cut);
    C.levels[3].holes.push([ .55, 1.463, -.729, .971 ]);
    C.levels[4].holes.push([ -1.463, -.55, -.948, .711 ]);
  }();
  if (cross14) {
    active34("city-body", () => {
      foundation();
      !function() {
        if (!cross14) return;
        const saved = seed;
        for (const [k, label] of [ "熏重", "朝旭", "拱辰", "映庚" ].entries()) {
          const a = k * Math.PI / 2, d = cityHalf28 + .17, y = 3.626;
          const m = "shilou18" + k;
          material[m] || painted15(m, label, !1, "#c4b8a1", "#231e19", "#796b57");
          const p = new T.PlaneGeometry(1.355, .317);
          p.rotateY(a);
          p.translate(Math.sin(a) * d, y, Math.cos(a) * d);
          direct(p, m);
        }
        seed = saved;
        material.bell18 = new T.MeshStandardMaterial({
          color: 9859395,
          map: tx.patina,
          roughness: .58,
          metalness: .25,
          side: T.DoubleSide
        });
        material.rim18 = new T.MeshStandardMaterial({
          color: 12818522,
          map: tx.patina,
          roughness: .51,
          metalness: .29,
          side: T.DoubleSide
        });
        const B = 10.973;
        function lathe(m, pts) {
          const g = new T.LatheGeometry(pts.map(([r, z]) => new T.Vector2(r, z)), 64);
          g.translate(0, B, 0);
          batchGeom(g, m);
        }
        lathe("bell18", [ [ .483, 0 ], [ .515, .002 ], [ .514, .024 ], [ .49, .055 ], [ .455, .148 ], [ .414, .318 ], [ .388, .544 ], [ .367, .936 ], [ .351, 1.031 ], [ .317, 1.103 ], [ .251, 1.146 ], [ .13, 1.186 ], [ 0, 1.193 ], [ 0, 1.17 ], [ .115, 1.166 ], [ .24, 1.133 ], [ .297, 1.091 ], [ .331, 1.025 ], [ .348, .935 ], [ .369, .542 ], [ .395, .317 ], [ .435, .14 ], [ .483, 0 ] ]);
        for (const [r, z] of [ [ .497, .053 ], [ .474, .104 ], [ .436, .239 ], [ .429, .273 ], [ .382, .79 ], [ .379, .82 ], [ .361, .997 ], [ .347, 1.046 ] ]) lathe("rim18", [ [ r - .013, z - .011 ], [ r + .005, z - .008 ], [ r + .008, z ], [ r + .004, z + .01 ], [ r - .014, z + .012 ] ]);
        for (let k = 0; k < 8; k++) {
          const a = Math.PI * k / 4;
          const U = (r, z) => [ r * Math.sin(a), B + z, r * Math.cos(a) ];
          beam("rim18", U(.422, .276), U(.394, .549), .018);
          beam("rim18", U(.394, .549), U(.373, .785), .018);
          bead("rim18", ...U(.366, .909), .056);
        }
        cube("beam", 0, 12.736, 0, .225, .243, 4.646);
        for (const x of [ -.082, .082 ]) cube("iron", x, 12.69, 0, .033, .344, .103);
        cube("iron", 0, 12.534, 0, .232, .03, .12);
        beam("iron", [ 0, 12.532, 0 ], [ 0, 12.372, 0 ], .056);
        beam("iron", [ -.078, 12.363, 0 ], [ .078, 12.363, 0 ], .045);
        for (let i = 0; i < 16; i++) {
          const hoop = k => [ 0, 12.153 + .251 * Math.sin(k * Math.PI / 16), .159 * Math.cos(k * Math.PI / 16) ];
          beam("bell18", hoop(i), hoop(i + 1), .068);
        }
      }();
    });
    !function() {
      const t = loft34.buildings[0];
      active34("city-entrance", () => function(t) {
        const x = t.sx, W = t.base, L = t.cut[0], R = t.cut[1], y = 1.092;
        solid(x, -W - .764, 1.401, 1.409);
        const side = (m, l, r, f, b, h, k) => {
          r - l > .001 && panelBox(m, .5 * (l + r), .5 * (h + k), .5 * (f + b), r - l, k - h, b - f, 0, 2.36);
        };
        side("plinth", -W, L, -W, -2.2, 0, 3.89);
        side("plinth", R, -2.77, -W, -2.2, 0, 3.89);
        side("old", L, R, -W, -2.2, 0, 1.048);
        side("plinth", L, R, -W, .276 - W, 3.493, 3.89);
        side("stone", L - .034, R + .034, -W - .53, .22 - W, y - .143, y);
        side("old", L - .088, R + .088, -W - .53, -W, 0, y - .144);
        for (const p of [ L - .095, R + .095 ]) {
          panelBox("old", p, 2.263, -W - .053, .188, 2.409, .16);
          panelBox("stone", p, 1.258, -W - .098, .218, .342, .212);
          cube("beam", p + (p < x ? .08 : -.08), 2.26, -W - .081, .088, 2.283, .153);
        }
        panelBox("step", x, 3.41, -W - .058, R - L + .492, .186, .203);
        cube("beam", x, 3.276, -W - .063, R - L + .165, .11, .143);
        for (let j = 0; j < 6; j++) panelBox("boards", L - (j + .5) * (R - L) / 6, 2.168, -W - .169, (R - L) / 6 - .003, 2.108, .08, 0, 1.93, .841 + j % 2 * .072);
        for (const h of [ .278, 1.09, 1.844 ]) cube("shade", x - (R - L), y + h, -W - .221, R - L - .05, .09, .062);
        for (const h of [ .349, 1.765 ]) cube("iron", L - .094, y + h, -W - .237, .345, .073, .033);
        cube("iron", L - .66, 2.222, -W - .276, .118, .165, .037);
        const handle = new T.TorusGeometry(.061, .01, 9, 22);
        handle.translate(L - .659, y + 1.079, -W - .309);
        batchGeom(handle, "iron");
        for (const v of [ L - .021, R + .021 ]) cube("beam", v, 4.017, (.276 - W - 2.21) / 2, .075, .118, W - .276 - 2.21);
        for (let j = 0; j < 2; j++) flight34(t, t.steps[j]);
        baluster34(t, t.levels[2], R + .014, .413 - W, R + .014, -2.286, .736);
      }(t));
      for (let i = 0; i < 3; i++) {
        const q = t.levels[i + 2], H = 2 === i ? 2.51 : 2.153;
        active34("city-frame-" + i, () => {
          0 !== i ? deck34(q, t, 2 === i ? 6.13 : 5.762, 2 === i ? 6.13 : 5.762, .219) : deck34(q, t, 3.456, 3.774, .024, !1);
          lattice34(t, q, q.y + H, 2 === i ? 13.211 : t.levels[i + 3].y - .198, 2 === i ? "pine" : "beam");
          2 === i && panelBox("boards", 0, 13.258, 0, 4.02, .099, 3.78, 0, 1.73, .77);
          for (let s of [ -1, 1 ]) for (let p of [ -1, 1 ]) q.pins.push([ 2.015 * s, 2.015 * p, .192 ]);
          const w = [ 5.04, 4.77, 4.58 ][i];
          for (let k = 0; k < 4; k++) {
            const a = k * Math.PI / 2;
            for (let j = 0; j < 3; j++) {
              const u = (j / 3 - .5) * w;
              q.pins.push([ u * Math.cos(a) + .5 * w * Math.sin(a), .5 * w * Math.cos(a) - u * Math.sin(a), .157 ]);
            }
          }
          i < 2 && flight34(t, t.steps[i + 2]);
          1 === i && baluster34(t, q, .523, -.697, .523, .977, .756);
          2 === i && baluster34(t, q, -.524, -.903, -.524, .712, .756);
        });
        active34("city-life-" + i, () => dressing34(t, q));
      }
    }();
  } else foundation();
  cross14 ? active34("city-street", streetDetail) : streetDetail();
  finish();
  buildStreetAndSky();
  if (cross14) {
    buildOuterStreets();
    buildShrineAndTemple();
    buildLandmarks();
    buildVillage();
    buildNeighbourhoods();
  }
  plantTrees();
  if (cross14) {
    furnishHomes();
    dressCrossroads();
    fitStreetDetails();
    fitGrain43();
    balanceGrain45();
    dressLanes43();
    poplar35.footprint(solid);
    gateTiles49();
    craft49();
    partition23();
    init33();
    weatherBuildings();
    const [x,z] = poplar35.centre;
    zones.push({name:"grove", x, z, radius:380, install(images) {
      for (const [key,img] of Object.entries(images)) {
        const t = tx[key] = new T.Texture(img);
        t.colorSpace = key.endsWith("N") ? T.NoColorSpace : T.SRGBColorSpace;
        t.wrapS = t.wrapT = T.RepeatWrapping;
        t.anisotropy = quality.anisotropy;
        t.needsUpdate = true;
      }
      poplar35.build(T, wscene, tx, wind33, swayMat33);
    }});
  }
}
