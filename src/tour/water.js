const rip32 = {
  water: new T.Scene,
  margin: new T.Group,
  segments: [],
  cups: [],
  mirror: new T.PerspectiveCamera,
  rtt: null,
  last: -1,
  stamp: -100,
  active: !1,
  busy: !1,
  rev: 0
};

function bank32(E) {
  const R = rip32, r = random32(31881 + 711 * E.i), land = buffer32(), fol = buffer32();
  const edge = (u, v) => ringPt22(E, u, 10 + v);
  const step = Math.ceil(E.l / .21), W = 3.195;
  const surface = buffer32();
  if (!R.bank) {
    R.mat || (R.mat = fluidMat32());
    R.bank = new T.MeshStandardMaterial({
      color: 16777215,
      vertexColors: !0,
      side: T.DoubleSide,
      roughness: .97,
      map: tx.earth,
      normalMap: tx.earthN,
      normalScale: new T.Vector2(.79, .79)
    });
    R.grass = new T.MeshLambertMaterial({
      vertexColors: !0,
      side: T.DoubleSide
    });
    wscene.add(R.margin);
  }
  const uv = E.uv;
  function add(gr, m, cast = !1) {
    const o = new T.Mesh(gr.mesh(), m);
    o.castShadow = cast;
    o.receiveShadow = !0;
    R.margin.add(o);
    return o;
  }
  function tuft(x, z, h, g) {
    for (let i = 0, l = 5 + Math.floor(10 * r()); i < l; i++) {
      const a = 6.283 * r(), vx = Math.sin(a), vz = Math.cos(a), k = h * (.45 + .83 * r()), w = .006 + .009 * r(), dx = .13 * (r() - .5), dz = .13 * (r() - .5);
      const bend = .1 + .91 * r(), clr = (r() > .26 ? [ .125, .156, .039 ] : [ .23, .169, .072 ]).map(v => v * g * (.45 + .69 * r()));
      let p;
      for (let j = 0; j <= 3; j++) {
        const t = j / 3, s = w * (1.05 - t), b = bend * t * t * k;
        const X = x + dx + vx * b, Z = z + dz + vz * b, Y = .016 + (t - .48 * bend * t * t) * k;
        const c = clr.map(v => v * (.24 + .93 * t));
        p = fol.point(X + s * vz, Y, Z - s * vx, c);
        fol.point(X - s * vz, Y, Z + s * vx, c);
        j && fol.tri.push(p - 2, p - 1, p, p - 1, p + 1, p);
      }
    }
  }
  for (let i = 0; i <= step; i++) {
    let u = E.l * i / step;
    for (let s of [ -1, 1 ]) {
      const [x, z] = edge(u, W * s);
      const iw = surface.point(x, .028, z, [ 1, 1, 1 ], s * W, 0);
      i && 1 === s && surface.quad(iw, 2);
    }
  }
  const water = new T.Mesh(surface.mesh(), R.mat);
  water.name = "护城河 · 风纹示意";
  R.water.add(water);
  for (let s of [ -1, 1 ]) {
    const n = 7;
    for (let j = 0; j <= step; j++) {
      const u = E.l * j / step, [x, z] = edge(u, W * s), arc = E.start + u, local = uv(x, z)[0];
      const f = Math.min(1, 1.2 * u, 1.2 * (E.l - u)), off = arc + 7.32 * s;
      let hole = E.g.some(g => Math.abs(local - g.t) < ("上西门" === g.title ? 18.1 : 3.04));
      const wig = (.084 * Math.cos(1.62 * off) + .058 * Math.sin(3.561 * off) + .157 * Math.cos(.59 * off) + .043 * Math.cos(6.544 * off) + .117 * r()) * f;
      const lip = 2.931 + wig, crest = .065 + .018 * Math.cos(2.17 * off) + .072 * r();
      const light = .85 + .13 * Math.cos(4.14 * off) + .12 * r();
      const doc = hole ? .3 : 1;
      let k = 0;
      for (let [d, h, c] of [ [ lip - .17, -.025, [ .114, .082, .046 ] ], [ lip, .032, [ .17, .112, .063 ] ], [ lip + .062, .049, [ .238, .174, .084 ] ], [ lip + .147, .77 * crest, [ .391, .259, .153 ] ], [ W + .034 + .138 * wig, crest, [ .506, .361, .235 ] ], [ W + .275 + .227 * wig, .413 * crest, [ .587, .454, .298 ] ], [ 3.782 + .53 * wig, -.038, [ .596, .461, .306 ] ] ]) {
        const [X, Z] = edge(u, s * (d + .048 * (r() - .5) * f)), y = h < 0 ? h : .028 + (h - .028) * doc + (.022 * r() - .011) * f * doc;
        let t = (.82 + .25 * r()) * light;
        let p = land.point(X, y, Z, c.map(q => q * t), .57 * X, .57 * Z);
        j && k && land.quad(p, n);
        k++;
      }
      const dense = .46 * Math.sin(1.56 * off) + .24 * Math.cos(.394 * off) + .18 * Math.cos(3.924 * off) + .6 * r();
      if (!hole && dense > .543 && r() > .16) {
        let [x, z] = edge(u, s * (lip - .09 + .431 * r()));
        tuft(x, z, (.177 + .327 * r()) * dense, .68 + .54 * r());
      }
    }
  }
  const landMesh = add(land, R.bank), grassMesh = fol.tri.length ? add(fol, R.grass, !0) : null;
  R.segments.push({
    E: E,
    water: water,
    landMesh: landMesh,
    grassMesh: grassMesh
  });
}

function bowl32([x, y, z], r) {
  const R = rip32;
  R.mat || (R.mat = fluidMat32());
  if (r > .4) {
    const [inner, outer, bottom, top, tiles] = r < .6 ? [ .499, .649, .138, .691, 12 ] : r > .72 ? [ .701, .907, .017, .603, 21 ] : [ .701, .894, .02, .618, 18 ];
    const ring = new T.LatheGeometry([ [ inner, bottom ], [ outer, bottom ], [ outer, top ], [ inner, top ], [ inner, bottom ] ].map(([w, h]) => new T.Vector2(w, h)), 3 * tiles);
    const rim = new T.Mesh(ring, new T.MeshStandardMaterial({
      color: 6708046,
      map: tx.earth,
      roughness: 1,
      side: T.DoubleSide
    }));
    rim.position.set(x, 0, z);
    rim.receiveShadow = !0;
    wscene.add(rim);
  }
  const g = new T.CircleGeometry(r, 56);
  g.rotateX(.5 * -Math.PI);
  const v = g.attributes.uv;
  for (let i = 0; i < v.count; i++) v.setXY(i, 2 * (v.getX(i) - .5), 3 + 2 * (v.getY(i) - .5));
  const o = new T.Mesh(g, R.mat);
  o.position.set(x, y, z);
  o.name = r < .4 ? "水缸" : "井水";
  R.water.add(o);
  R.cups.push({
    o: o,
    x: x,
    y: y,
    z: z,
    r: r
  });
}

function rippleTexture32() {
  const n = 256, v = new Float32Array(n * n * 2), r = random32(122611);
  for (let m = 0; m < 92; m++) {
    let phase = 6.283185 * r(), a = 6.283185 * r(), f = 2.82 * Math.pow(12, r());
    let k = Math.round(f * Math.cos(a)), l = Math.round(f * Math.sin(a) * .587), w = (.78 + .55 * r()) / Math.pow(f, .28) * .066;
    if (k || l) for (let y = 0; y < n; y++) {
      let p = y * n * 2, step = 2 * Math.PI * k / n, h = phase + 2 * y * Math.PI * l / n;
      for (let x = 0; x < n; x++) {
        const d = Math.cos(h) * w;
        v[p++] += d * k / f;
        v[p++] += d * l / f;
        h += step;
      }
    }
  }
  const raw = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    raw[4 * i] = clamp(128 + 321 * v[2 * i], 0, 255);
    raw[4 * i + 1] = clamp(128 + 424 * v[2 * i + 1], 0, 255);
    raw[4 * i + 2] = clamp(128 + 411 * v[(2 * i + 3007) % v.length], 0, 255);
    raw[4 * i + 3] = 255;
  }
  const t = new T.DataTexture(raw, n, n);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.minFilter = T.LinearMipMapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.generateMipmaps = !0;
  t.needsUpdate = !0;
  return t;
}

function fluidMat32() {
  const u = {
    clock: 0,
    swell: rippleTexture32(),
    reflectMap: null,
    reflectProj: new T.Matrix4,
    useMirror: 0,
    mirrorY: 0,
    sMat: new T.Matrix4,
    sunShade: null,
    towards: new T.Vector3,
    warmth: new T.Color,
    lowSky: new T.Vector3,
    highSky: new T.Vector3,
    haze: new T.Color,
    fogK: .007,
    viewBasis: new T.Matrix4
  };
  const uniforms = Object.fromEntries(Object.entries(u).map(([k, value]) => [ k, {
    value: value
  } ]));
  return new T.ShaderMaterial({
    uniforms: uniforms,
    depthTest: !0,
    depthWrite: !1,
    side: T.DoubleSide,
    vertexShader: "varying vec3 p;varying vec2 waterUV;\n   void main(){vec4 world=modelMatrix*vec4(position,1.);p=world.xyz;waterUV=uv;gl_Position=projectionMatrix*viewMatrix*world;}",
    fragmentShader: "\n   #include <packing>\n   varying vec3 p;\n   varying vec2 waterUV;\n   uniform sampler2D swell,reflectMap,sunShade;\n   uniform mat4 reflectProj,sMat,viewBasis;\n   uniform float clock,useMirror,mirrorY,fogK;\n   uniform vec3 towards,warmth,lowSky,highSky,haze;\n   float readShade(vec2 uv,float z){\n    return step(z,unpackRGBAToDepth(texture2D(sunShade,uv)));\n   }\n   float shade(){\n    vec4 q=sMat*vec4(p,1.);\n    vec3 s=q.xyz/q.w;\n    vec2 d=abs(s.xy-.5);\n    float e=max(d.x,d.y);\n    if(e>.499||s.z>1.)return 1.;\n    float z=s.z-.00035;\n    vec2 v=vec2(.00026,.00013);\n    float m=readShade(s.xy+v,z)+readShade(s.xy-v,z)+readShade(s.xy+vec2(-v.y,v.x),z)+readShade(s.xy+vec2(v.y,-v.x),z);\n    return mix(m*.25,1.,smoothstep(.39,.495,e));\n   }\n   vec3 wave(vec2 q){return texture2D(swell,q).xyz*2.-1.;}\n   void main(){\n    bool still=waterUV.y>1.;\n    float radius=length(waterUV-vec2(0.,3.));\n    float bank=still?(1.-radius)*.3:3.06-abs(waterUV.x);\n    vec3 V=cameraPosition-p;\n    float dst=length(V);\n    V/=dst;\n    float t=clock*(still?.38:1.);\n    vec2 uv=p.xz*(still?2.14:1.);\n    vec3 wind=wave(uv*.041+vec2(-.009,.003)*t);\n    vec3 a=wave(uv*mat2(.187,.048,-.034,.215)+vec2(-.034,.017)*t+.018*wind.xy);\n    vec3 b=wave(uv*mat2(.27,-.196,.173,.297)+vec2(-.065,.032)*t-a.yx*.021);\n    vec3 c=wave(uv*mat2(.82,.45,-.39,.83)+vec2(-.111,-.04)*t+.018*a.xz);\n    vec2 n=(a.xy+.61*b.zx+.36*c.xy+.26*wind.yz);\n    float exposure=clamp(.71+.56*wind.z+.22*wind.x,.29,1.);\n    n*=exposure*(still?.021:.091)*(.56+.44*smoothstep(.0,.67,bank))*(1.-.77*smoothstep(9.,64.,dst));\n    vec3 N=normalize(vec3(n.x,1.,n.y));\n    float NoV=clamp(dot(V,N),0.,1.);\n    vec3 R=reflect(-V,N);\n    float F=.061+.908*pow(1.-NoV,4.38);\n    float h=pow(max(.0,R.y),.52);\n    vec3 ambient=mix(lowSky,highSky,min(1.,h*1.42))*.80;\n    float sunlit=shade();\n    vec3 reflected=ambient;\n    if(useMirror>.5&&abs(mirrorY-p.y)<.009){\n     vec4 q=reflectProj*vec4(p,1.);\n     vec2 sc=q.xy/q.w*.5+.5;\n     vec3 ns=(viewBasis*vec4(n.x,0.,n.y,0.)).xyz;\n     vec2 offset=vec2(ns.x*(.32+.46*NoV),ns.z*.94+ns.y*.61);\n     sc+=offset*(.69+.29*NoV);\n     float border=1.-smoothstep(.465,.511,max(abs(sc.x-.5),abs(sc.y-.5)));\n     reflected=mix(ambient,texture2D(reflectMap,clamp(sc,.001,.999)).rgb,border);\n    }\n    float glow=clamp(dot(R,towards),0.,1.);\n    float spark=(pow(glow,1560.)*2.46+pow(glow,124.)*.21+pow(glow,14.)*.046)*sunlit;\n    vec3 col;\n    if(still){\n     float rim=smoothstep(.76,.983,radius);\n     float caustic=.53+.24*wind.y+.24*a.x+.14*b.y;\n     vec3 bed=vec3(.017,.030,.026)*(.54+.56*sunlit+.47*caustic);\n     col=mix(bed,reflected,max(F*.68,.106+.047*caustic))*(1.-.62*rim)+warmth*spark*.43;\n     col+=vec3(.046,.043,.031)*smoothstep(.966,.983,radius);\n    }else{\n     float mud=1.-smoothstep(-.19,1.29,bank+.22*wind.x+.064*a.z);\n     vec3 deep=vec3(.058,.101,.088)*(.87+.14*wind.y+.069*a.z);\n     vec3 bottom=mix(deep,vec3(.184,.151,.076)*(.91+.22*b.z+.18*a.y+.094*c.z),mud);\n     bottom*=.43+.57*sunlit;\n     bottom+=sunlit*warmth*max(0.,dot(N,towards)-towards.y)*.21;\n     float edge=smoothstep(.01,.47,bank+.09*wind.z);\n     float f=clamp(F+.021+.055*sunlit,.02,.96)*(.76+.24*edge);\n     col=mix(bottom,reflected,f)+spark*warmth;\n     col*=.69+.31*edge;\n     col+=vec3(.016,.018,.013)*sunlit*(.55+.45*b.x);\n    }\n    float d=fogK*dst;\n    gl_FragColor=vec4(mix(col,haze,1.-exp(-d*d)),1.);\n    #include <colorspace_fragment>\n   }"
  });
}

function reflect32(y) {
  if (!quality.reflections) return false;
  const r = rip32, m = r.mirror, u = r.mat.uniforms;
  const w = camera.aspect > 1 ? 728 : 494, h = Math.min(854, Math.round(w / camera.aspect));
  const time = performance.now();
  if (r.rtt && r.last === y && r.solar === timeIndex && r.previousEye?.distanceTo(camera.position) < .34 && r.previousLook?.angleTo(camera.quaternion) < .042 && time - r.lastStamp < 83 && r.rtt.width === w && r.rtt.height === h) return !0;
  r.rtt ? r.rtt.setSize(w, h) : r.rtt = new T.WebGLRenderTarget(w, h, {
    depthBuffer: !0,
    minFilter: T.LinearFilter
  });
  m.copy(camera, !1);
  m.position.y = 2 * y - camera.position.y;
  const look = camera.getWorldDirection(new T.Vector3);
  look.y *= -1;
  m.up.set(0, -1, 0);
  m.lookAt(look.add(m.position));
  m.fov = Math.min(150, 1.179 * camera.fov);
  m.updateProjectionMatrix();
  m.updateMatrixWorld(!0);
  const q = new T.Plane(new T.Vector3(0, 1, 0), -y - .001).applyMatrix4(m.matrixWorldInverse);
  const p = new T.Vector4(q.normal.x, q.normal.y, q.normal.z, q.constant);
  const e = m.projectionMatrix.elements;
  const c = new T.Vector4((Math.sign(p.x) + e[8]) / e[0], (Math.sign(p.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
  let d = p.dot(c);
  if (d < .002) return !1;
  p.multiplyScalar(2 / d);
  e[2] = p.x;
  e[6] = p.y;
  e[10] = p.z + 1;
  e[14] = p.w;
  m.projectionMatrixInverse.copy(m.projectionMatrix).invert();
  u.reflectProj.value.multiplyMatrices(m.projectionMatrix, m.matrixWorldInverse);
  const target = renderer.getRenderTarget();
  try {
    renderer.setRenderTarget(r.rtt);
    renderer.render(wscene, m);
  } finally {
    renderer.setRenderTarget(target);
  }
  u.reflectMap.value = r.rtt.texture;
  u.mirrorY.value = y;
  r.previousEye = camera.position.clone();
  r.previousLook = camera.quaternion.clone();
  r.lastStamp = time;
  r.last = y;
  r.solar = timeIndex;
  r.rev++;
  return !0;
}
