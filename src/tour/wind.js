const poplar35 = createPoplarGrove();

const wind33 = {
  t: {
    value: 0
  },
  gain: {
    value: 1
  },
  sprigs: [],
  casters: [],
  trees: [],
  clock: 0,
  prev: 0,
  animated: !1,
  zoom: 1,
  cache: !1
};

function foliageMap33(needle = !1) {
  const cn = document.createElement("canvas"), c = (cn.height = cn.width = 768, cn.getContext("2d")), r = random32(needle ? 173 : 341);
  function piece(x, y, theta, len, thick, col) {
    const dx = Math.sin(theta), dy = Math.cos(theta);
    c.strokeStyle = col;
    c.lineWidth = thick;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + .45 * dx * len + 3 * dy, y - .45 * dy * len + 3 * dx, x + dx * len, y - dy * len);
    c.stroke();
  }
  function leaflet(x, y, theta, len, w, tone) {
    c.save();
    c.translate(x, y);
    c.rotate(theta);
    const g = c.createLinearGradient(-w, 0, w, 0), q = tone + 19 * r();
    g.addColorStop(0, "hsl(78 32% " + (q + 6) + "%)");
    g.addColorStop(.49, "hsl(85 37% " + (q - 4) + "%)");
    g.addColorStop(.55, "hsl(76 34% " + (q + 2) + "%)");
    g.addColorStop(1, "hsl(69 36% " + (q + 9) + "%)");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-1.28 * w, -.24 * len, -w, -.88 * len, .063 * w, -len);
    c.bezierCurveTo(1.17 * w, -.81 * len, 1.11 * w, -.27 * len, 0, 0);
    c.fill();
    if (!needle) {
      piece(0, 0, 0, .87 * len, 1.4, "rgba(232,230,142,.59)");
      for (let k = 0; k < 5; k++) for (const f of [ -1, 1 ]) piece(0, -(.15 + .128 * k) * len, .69 * f, w * (4 === k ? .52 : .82), .84, "rgba(242,233,166,.31)");
    }
    c.restore();
  }
  function spray(x, y, a, l, t) {
    const count = needle ? 14 : 6;
    piece(x, y, a, l, 2.6, "#746237");
    for (let j = 0; j < count; j++) for (let s of [ -1, 1 ]) {
      let u = (.12 + .8 * j / count + .028 * r()) * l;
      leaflet(x + Math.sin(a) * u, y - Math.cos(a) * u, a + s * (.86 + .37 * r()), (needle ? .083 : .193) * l * (.76 + .52 * r()), (needle ? .019 : .082) * l, t);
    }
    leaflet(x + Math.sin(a) * l, y - Math.cos(a) * l, a, (needle ? .098 : .27) * l, (needle ? .027 : .074) * l, t);
  }
  for (let k = 0; k < 3; k++) {
    const a = .91 * (k - 1) + .14 * r(), x = 385, y = 530, l = 295 + 42 * r();
    piece(x, y, a, l, 4.4, "#665036");
    for (let j = 0; j < 5; j++) {
      const u = l * (.12 + .168 * j);
      spray(x + Math.sin(a) * u, y - Math.cos(a) * u, a + (j % 2 ? 1 : -1) * (.82 + .26 * r()), l * (.68 - .147 * r() - .031 * j), 20 + 3 * k + j);
    }
    spray(x + Math.sin(a) * l, y - Math.cos(a) * l, a, .334 * l, 26);
  }
  for (let s of [ -1, 1 ]) for (let i = 0; i < 3; i++) spray(390, 500, s * (1.74 + .47 * i), 230 + 34 * r(), 21 + i);
  const tx = new T.CanvasTexture(cn);
  tx.colorSpace = T.SRGBColorSpace;
  tx.anisotropy = Math.min(quality.anisotropy, 4);
  return tx;
}

function treeDetail33(X, Z, kind, items) {
  const r = random32(Math.abs(Math.round(3110 * X + 3913 * Z))), tips = [], trunk = [];
  new T.Vector3;
  for (const item of items) {
    const a = item.m.elements;
    if ("leaf" !== item.shape && [ "branch20", "bar", "bole20" ].includes(item.shape)) {
      let w = Math.hypot(a[0], a[1], a[2]), p = [ a[12] - .5 * a[4], a[13] - .5 * a[5], a[14] - .5 * a[6] ], b = [ a[12] + .5 * a[4], a[13] + .5 * a[5], a[14] + .5 * a[6] ];
      w < .085 && b[1] > 1.72 && tips.push(b);
      trunk.push([ ...p, ...b, w ]);
    }
  }
  let h = 0;
  for (const item of items) h = Math.max(h, item.m.elements[13]);
  const info = {
    X: X,
    Z: Z,
    h: h,
    kind: kind,
    trunk: trunk,
    tips: tips
  };
  wind33.trees.push(info);
  if (!tips.length || "柏" === kind) return;
  const g = new T.Group;
  g.position.set(X, 0, Z);
  const mat = new T.Object3D, sprays = [];
  for (const [x, y, z] of tips) for (let i = 0; i < 4; i++) {
    let a = 1.5708 * i + 1.5 * r(), scale = .72 + .54 * r();
    mat.position.set(x - X, y, z - Z);
    mat.rotation.set(.61 + .92 * r(), a, .18 * (r() - .5), "YXZ");
    mat.scale.setScalar(scale);
    mat.updateMatrix();
    sprays.push(mat.matrix.clone());
  }
  wind33.sprigs.push({
    X: X,
    Z: Z,
    h: h,
    kind: kind,
    g: g,
    sprays: sprays
  });
}

function swayMat33(m, mode) {
  const hook = m.onBeforeCompile, prior = m.customProgramCacheKey();
  if (!m.userData.wind33) {
    m.userData.wind33 = mode;
    m.customProgramCacheKey = () => prior + "-breeze33-" + mode;
    m.onBeforeCompile = function(p, r) {
      hook.call(this, p, r);
      p.uniforms.breezeTime33 = wind33.t;
      p.uniforms.breezeGain33 = wind33.gain;
      const top = ("cover" === mode ? "attribute float freeHem33;" : "") + "uniform float breezeTime33,breezeGain33;\n";
      const delta = {
        crown: "vec2 shift=trunk+vec2(.071,-.034)*gust+vec2(.024,.017)*flutter;float lift=.022*flutter+.013*gust;",
        tip: "vec2 shift=trunk+(vec2(.071,-.034)*gust+vec2(.026,.015)*flutter)*smoothstep(.0,.58,length(position));float lift=.029*flutter*smoothstep(.0,.53,length(position));",
        branch: "vec2 shift=trunk;float lift=.0;",
        crop: "float anchored=smoothstep(.006,.92,position.y);vec2 shift=anchored*(vec2(.021,-.013)*gust+vec2(.007,.003)*flutter);float lift=-.006*anchored*abs(flutter);",
        reed: "float anchored=smoothstep(.03,.31,W.y);vec2 shift=anchored*(vec2(.053,-.033)*gust+vec2(.018,.009)*flutter);float lift=-.009*anchored*abs(flutter);",
        grass: "float anchored=smoothstep(.0,.17,position.y);vec2 shift=anchored*(vec2(.019,-.013)*gust+vec2(.008,.004)*flutter);float lift=-.006*anchored*abs(flutter);",
        flag: "float anchored=pow(clamp(1.-uv.y,0.,1.),1.53);vec2 shift=anchored*(vec2(.067,-.14)*gust+vec2(.026,.041)*flutter);float lift=anchored*(.026*abs(gust)+.011*flutter);",
        dye: "float anchored=pow(clamp(1.-uv.y,0.,1.),1.48);vec2 shift=anchored*(vec2(.024,-.082)*gust+vec2(.009,.016)*flutter);float lift=anchored*(.017*abs(gust)+.007*flutter);",
        cover: "float anchored=freeHem33;vec2 shift=anchored*vec2(.009,-.017)*gust;float lift=anchored*(.012*gust+.006*flutter);"
      }[mode];
      p.vertexShader = top + p.vertexShader.replace("#include <project_vertex>", "\n   vec4 W=vec4(transformed,1.);\n   #ifdef USE_INSTANCING\n    W=instanceMatrix*W;\n   #endif\n   W=modelMatrix*W;\n   float t33=breezeTime33;\n   float travel=dot(W.xz,vec2(.351,-.177));\n   float envelope=.66+.27*sin(.74*t33-travel*.67)+.126*cos(1.24*t33+W.y*.73-travel);\n   float gust=envelope*(.91*sin(2.47*t33-travel*1.61+.96*W.y)+.46*sin(4.19*t33+W.x*.72+W.z*.39-W.y*2.77));\n   float flutter=envelope*(sin(7.41*t33-4.84*W.z-2.97*W.y+W.x*3.67)+.42*cos(10.76*t33-7.46*W.x+W.y*6.61+4.12*W.z));\n   vec2 trunk=vec2(.061,-.027)*smoothstep(1.91,8.4,W.y)*envelope*sin(2.29*t33-travel+W.y*.53);\n   __DELTA__\n   W.xyz+=breezeGain33*vec3(shift.x,lift,shift.y);\n   vec4 mvPosition=viewMatrix*W;\n   gl_Position=projectionMatrix*mvPosition;\n   ".replace("__DELTA__", delta));
    };
  }
}

function detail33(m, k) {
  if (!m?.isMeshStandardMaterial || m.userData.grain33) return;
  const mode = /pig|castIron|bronze|idol|avatar|^cast24|^iron/.test(k) ? 1 : /bark|branch|shade/.test(k) ? 2 : /timber|beam|^bar$|wood|walnut|faded|darkred|post|raw|pine|boards|lac|cedar|willow|teak|rust|oak|elm|door/.test(k) ? 3 : /cloth|dye|burlap|indigo|greenPrint|gingham|stripe|claret|cotton/.test(k) ? 4 : /stone|stonework|old|granite|loess|ochre|lime|masonry|kiln|tile|plinth|stucco|slate|head|step|brick|ashlar|carved|dressed|gray|earth|rock|wall|kiln|carve|roof|pot|earthwall/i.test(k) ? 5 : 0;
  if (!mode) return;
  const pre = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.userData.grain33 = mode;
  m.customProgramCacheKey = () => key + "-relief33-" + mode;
  m.onBeforeCompile = function(p, r) {
    pre.call(this, p, r);
    p.uniforms.rough33 = {
      value: wind33.texture
    };
    p.vertexShader = "varying vec3 at33;varying vec2 mapping33;\n" + p.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n   vec4 wd33=vec4(position,1.);\n   #ifdef USE_INSTANCING\n   wd33=instanceMatrix*wd33;\n   #endif\n   at33=(modelMatrix*wd33).xyz;mapping33=uv;");
    const wood = 3 === mode || 2 === mode;
    const pattern = [ "0.", ".79*rough.r+.44*rough.g", "1.36*rough.b+.55*rough.r", "1.00*rough.b+.38*rough.r", ".52*rough.g+.149*(sin(uv33.x*319.)*sin(uv33.y*309.))", ".82*rough.r+.66*rough.g" ][mode];
    const mapping = 2 === mode ? "vec2(mapping33.x*3.8,mapping33.y*2.85)" : 3 === mode ? "mapping33*vec2(3.13,2.42)" : 4 === mode ? "mapping33*vec2(7.,11.)" : "vec2(dot(at33,vec3(.834,.23,.69)),dot(at33,vec3(.396,.919,-.43)))*" + (1 === mode ? "7.49" : "3.26");
    p.fragmentShader = "uniform sampler2D rough33;varying vec3 at33;varying vec2 mapping33;\n" + p.fragmentShader.replace("#include <normal_fragment_maps>", "\n   #include <normal_fragment_maps>\n   float lod33=1.-smoothstep(1.5,7.5,length(vViewPosition)*max(.084,camera33()));\n   vec2 uv33=__MAPPING__;\n   vec3 rough=texture2D(rough33,uv33).rgb-.5;\n   float pixel33=max(length(dFdx(uv33)),length(dFdy(uv33)))*512.;\n   float grain33=(__PATTERN__)*lod33;\n   vec2 dd33=vec2(dFdx(grain33),dFdy(grain33));\n   vec3 T33=normalize(dFdx(-vViewPosition)+vec3(1.e-12)),B33=normalize(dFdy(-vViewPosition)+vec3(1.e-12));\n   float rim33=clamp(dot(normal,normalize(vViewPosition)),0.,1.);\n   float amp33=__GAIN__/(.32+min(3.,pixel33));\n   normal=normalize(normal-amp33*(dd33.x*T33+dd33.y*B33)*smoothstep(.09,.54,rim33));\n   diffuseColor.rgb*=clamp(1.+grain33*__GRAIN__,.60,1.29);\n   roughnessFactor=clamp(roughnessFactor-grain33*.23,.119,1.);\n   ".replace("__MAPPING__", mapping).replace("__PATTERN__", pattern).replace("__GAIN__", 1 === mode ? ".48" : 2 === mode ? ".92" : ".64").replace("__GRAIN__", 1 === mode ? ".55" : wood ? ".69" : ".56").replace("camera33()", "focal33"));
    p.fragmentShader = "uniform float focal33;\n" + p.fragmentShader;
    p.uniforms.focal33 = wind33.focal;
  };
}

function init33() {
  const w = wind33;
  w.texture = function() {
    let w = 512, t = new Uint8Array(w * w * 4), r = random32(1818726);
    const fine = new Float32Array(w * w), pits = new Float32Array(w * w), wood = new Float32Array(w * w);
    for (let i = 0; i < w * w; i++) fine[i] = .87 * (.5 - r());
    function mark(a, x, y, r1, r2, depth, bend) {
      for (let j = -Math.ceil(r2); j <= r2; j++) for (let i = -Math.ceil(r1); i <= r1; i++) {
        let k = (i / r1) ** 2 + (j / r2) ** 2;
        k < 1 && (a[(Math.floor(y + j) + w) % w * w + (Math.floor(x + i + bend * Math.sin(j / r2 * 1.7)) + w) % w] += depth * (1 - k) * (1 - k));
      }
    }
    for (let i = 0; i < 10421; i++) mark(pits, w * r(), w * r(), .94 + r() ** 3 * 5.42, .85 + r() ** 3 * 4.28, (r() > .24 ? -.69 : .364) * (.51 + .49 * r()), 1.1 * r());
    for (let i = 0; i < 1900; i++) mark(wood, w * r(), w * r(), .72 + 2.65 * r(), 4 + 87 * r() ** 2, .81 * (r() - .61), 2 * r());
    for (let k = 0; k < w * w; k++) {
      t[4 * k] = clamp(128 + 161 * pits[k] + 71 * fine[k], 0, 255);
      t[4 * k + 1] = clamp(128 + 171 * fine[k] + 73 * pits[k], 0, 255);
      t[4 * k + 2] = clamp(128 + 123 * wood[k] + 57 * fine[k], 0, 255);
      t[4 * k + 3] = 255;
    }
    const m = new T.DataTexture(t, w, w);
    m.wrapS = m.wrapT = T.RepeatWrapping;
    m.generateMipmaps = !0;
    m.minFilter = T.LinearMipmapLinearFilter;
    m.magFilter = T.LinearFilter;
    m.needsUpdate = !0;
    m.anisotropy = 2;
    return m;
  }();
  w.focal = {
    value: 1
  };
  !function() {
    const w = wind33;
    w.twig = function() {
      const v = buffer32(), r = random32(1791);
      function shoot(start, end, w, base) {
        let from = new T.Vector3(...start), to = new T.Vector3(...end), ax = to.clone().sub(from).normalize();
        let n = new T.Vector3(.02, 1, .06).cross(ax).normalize(), m = n.clone().cross(ax);
        for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) {
          const a = 1.5707963 * i, s = w * (j ? .36 : 1);
          const p = (j ? to : from).clone().addScaledVector(n, s * Math.cos(a)).addScaledVector(m, s * Math.sin(a));
          let u = v.point(...p.toArray(), base, 0, 0);
          j && i && v.quad(u, 5);
        }
      }
      shoot([ 0, 0, 0 ], [ 0, .14, .65 ], .0069, [ .103, .065, .018 ]);
      for (let k = 0; k < 5; k++) {
        const x = 0, z = .129 + .115 * k, y = .215 * z, f = k % 2 ? 1 : -1;
        let l = .268 + .088 * r(), a = f * (.73 + .42 * r()) * (4 === k ? .34 : 1), dx = l * Math.sin(a), dz = l * Math.cos(a), dy = .08 - .096 * r();
        shoot([ x, y, z ], [ x + dx, y + dy, z + dz ], .0027, [ .102, .101, .024 ]);
        for (let j = 0; j < 9; j++) {
          let t = .22 + .185 * Math.floor(j / 2), phi = a + (8 === j ? 0 : j % 2 ? .993 : -.993) + .197 * r();
          let X = x + dx * t, Y = y + dy * t, Z = z + dz * t, len = (.075 + .062 * r()) * (8 === j ? 1.16 : 1), width = len * (.211 + .095 * r());
          let C = Math.cos(phi), S = Math.sin(phi), curl = r() - .53, tip = .69 * r() - .489, q = .58 + .63 * r();
          const tone = [ .121 + .055 * r(), .185 + .086 * r(), .043 + .02 * r() ];
          for (let h = 0; h <= 6; h++) for (let e of [ -1, 0, 1 ]) {
            let u = h / 6, E = Math.sin(3.14159 * u), side = e * width * (.056 + .98 * Math.pow(E, .64));
            let L = len * u, up = L * tip + .133 * len * E + side * curl + .0048 * E * e * e + .0013 * Math.cos(25 * u + phi) * e;
            let i = v.point(X + S * L + C * side, Y + up, Z + C * L - S * side, tone.map(b => b * q * (.51 + .52 * u + .25 * Math.abs(e))), .5 + .5 * e, u);
            h && e > -1 && v.quad(i, 3);
          }
        }
      }
      return v.mesh();
    }();
    w.sprout = new T.MeshStandardMaterial({
      side: T.DoubleSide,
      vertexColors: !0,
      roughness: .82
    });
    w.sprout.onBeforeCompile = p => {
      p.vertexShader = "varying vec2 limb33;\n" + p.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nlimb33=uv;");
      p.fragmentShader = "varying vec2 limb33;\n" + p.fragmentShader.replace("#include <color_fragment>", " #include <color_fragment>\nfloat u=abs(limb33.x-.5)*2.,v=limb33.y;float d=abs(fract((v-.214*u+.070*u*u)*8.)-.5);float show=1.-smoothstep(.06,.43,fwidth(v)*8.);float ridge=1.-smoothstep(.016,.054+fwidth(u),u);diffuseColor.rgb+=show*(vec3(.104,.104,.022)*ridge+vec3(.037,.046,.013)*(1.-smoothstep(.018,.078+fwidth(d),d))*(1.-u))*(1.-.71*v);");
    };
    for (const a of w.sprigs) {
      let obj = new T.InstancedMesh(w.twig, w.sprout, a.sprays.length);
      for (let i = 0; i < a.sprays.length; i++) obj.setMatrixAt(i, a.sprays[i]);
      obj.castShadow = !1;
      obj.receiveShadow = !0;
      obj.userData.sourceName = "twig33";
      obj.computeBoundingSphere();
      a.g.add(obj);
      a.g.visible = !1;
      wscene.add(a.g);
    }
  }();
  const foliage = veg32.mats;
  const lowLeaves = foliage.lo.clone();
  const depth = new Map;
  new Map;
  for (const a of veg32.patches) a.grass.material = lowLeaves;
  wscene.traverse(item => {
    if (!item.isMesh || !item.material) return;
    const name = item.userData.sourceName || item.material.name || "", g = item.userData.sourceGeo || "";
    const mat = item.material;
    let mode = "";
    "twig33" === name ? mode = "tip" : "leaves" === name || "pineNeedles33" === name || "leaf" === g ? mode = "crown" : "branch20" === g ? mode = "branch" : /^cloth15/.test(name) ? mode = "flag" : /^dye33/.test(name) ? mode = "dye" : item.userData.marketCloth ? mode = "cover" : mat === rip32.grass ? mode = "reed" : mat === lowLeaves ? mode = "grass" : mat !== foliage.lo && mat !== foliage.foliage || (mode = "crop");
    mode && ((item, mode) => {
      let m = item.material;
      if (m) {
        m.userData.wind33 !== mode && swayMat33(m, mode);
        if (item.castShadow) {
          let id = mode + (m.map?.uuid || "");
          if (!depth.has(id)) {
            let d = new T.MeshDepthMaterial({
              depthPacking: T.RGBADepthPacking,
              alphaTest: m.alphaTest || 0,
              map: m.alphaTest ? m.map : null,
              side: T.DoubleSide
            });
            swayMat33(d, mode);
            depth.set(id, d);
          }
          item.customDepthMaterial = depth.get(id);
        }
        wind33.casters.push(item);
      }
    })(item, mode);
    detail33(mat, name);
  });
  foliage.foliage.userData.wind33 || swayMat33(foliage.foliage, "crop");
  for (let [k, m] of Object.entries(material)) detail33(m, k);
  w.last = performance.now();
}

function draw33(time, still = !1) {
  const w = wind33;
  !function(now) {
    let w = wind33;
    let delta = Math.min(160, Math.max(0, now - w.last));
    w.last = now;
    w.paused || inPhoto || (w.clock += .001 * delta);
    w.t.value = w.clock;
  }(time);
  if (!w.paused && still && w.animated && time - (w.shadowStamp || 0) > (quality.name==="high"?366:616)) {
    renderer.shadowMap.needsUpdate = !0;
    w.shadowStamp = time;
  }
  renderer.render(wscene, camera);
  still || function() {
    let w = wind33;
    const fr = (new T.Frustum).setFromProjectionMatrix((new T.Matrix4).multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (const a of w.sprigs) a.g.visible = Math.hypot(px - a.X, pz - a.Z) < Math.min(36, 13.5 * w.zoom);
    w.focal.value = 1 / w.zoom;
    w.animated = !1;
    for (let o of w.casters) {
      if (!o.visible || !o.parent?.visible) continue;
      const ob = o.isInstancedMesh ? o : o.geometry;
      ob.boundingSphere || ob.computeBoundingSphere();
      let b = ob.boundingSphere.clone().applyMatrix4(o.matrixWorld);
      if (!(camera.position.distanceTo(b.center) - b.radius > Math.min(175, 69 * w.zoom)) && fr.intersectsSphere(b)) {
        w.animated = !0;
        break;
      }
    }
  }();
  if (still && rip32.level && time - (w.mirrorStamp || 0) > 192) {
    reflect32(rip32.level);
    w.mirrorStamp = time;
  }
  !function(now, full) {
    const r = rip32;
    if (!r.active || !r.mat) return;
    const u = r.mat.uniforms;
    if (full) {
      const p = phases[timeIndex];
      u.sMat.value.copy(sun.shadow.matrix);
      u.sunShade.value = sun.shadow.map?.texture || null;
      u.towards.value.set(p[1], p[2], p[3]).normalize();
      u.warmth.value.copy(sun.color);
      u.lowSky.value.set(...p[11]);
      u.highSky.value.set(...p[12]);
      u.haze.value.copy(wscene.fog.color);
      u.fogK.value = wscene.fog.density;
      u.viewBasis.value.copy(camera.matrixWorldInverse);
      u.useMirror.value = r.level && reflect32(r.level) ? 1 : 0;
    }
    u.clock.value = .001 * now % 8192;
    const a = renderer.autoClear;
    try {
      renderer.autoClear = !1;
      renderer.render(r.water, camera);
    } finally {
      renderer.autoClear = a;
    }
    r.stamp = now;
  }(1e3 * w.clock, !still);
  w.prev = performance.now();
}

function magnify33(factor) {
  if (inPhoto || !cross14) return;
  stopAuto();
  wind33.zoom = clamp(factor, 1, 12);
  let label = $("scale33");
  label && (label.textContent = Number(wind33.zoom.toFixed(1)) + "×");
  dirty = !0;
}
