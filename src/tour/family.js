const familySpots = [ [ "东院门口", 1.61, 25.5, 1.57, -.059 ], [ "东院", 7.19, 26.15, .895, -.061 ], [ "炕房", 8.986, 19.785, -2.491, -.287 ], [ "堂屋", 12.34, 22.174, -.103, -.18 ], [ "灶房", 15.193, 21.209, .827, -.293 ], [ "西院门口", -1.36, 25.5, -1.57, -.068 ], [ "西院", -9.2, 27.78, -.49, -.113 ], [ "卧房", -9.279, 21.335, .931, -.227 ], [ "针线房", -13.617, 21.628, .576, -.323 ], [ "书房", -15.27, 19.688, -2.492, -.302 ] ];

let indoorLight, hearthGlow, ambientTexture, houseLamps = [], lampsOn = !0;

function homeLabel(x, z) {
  const a = Math.abs(x);
  return a < 4.16 || a > 19.5 || z < 17.97 || z > 31.18 ? "" : z > 23.07 ? x > 0 ? "东院" : "西院" : a < 5.13 || z < 18.03 ? "" : (x > 0 ? [ "炕房", "堂屋", "灶房" ] : [ "卧房", "针线房", "书房" ])[a < 10 ? 0 : a < 14.5 ? 1 : 2];
}

function enterHome() {
  jumpTo(cross14 && px < 0 ? 22 : 17);
}

function homes() {
  function texture(name, base, c, extra = {}) {
    material[name] = new T.MeshStandardMaterial({
      color: c,
      map: tx[base] || null,
      roughness: .86,
      side: T.DoubleSide,
      ...extra
    });
  }
  texture("willow", "timber", 12883808);
  texture("walnut", "timber", 7686449);
  texture("cedar", "timber", 10118465);
  texture("blackwood", "timber", 5321247);
  texture("brownpaint", "timber", 9846056);
  texture("paperwall", "earthwall", 16773849);
  texture("plaster4", "granite", 15455668);
  texture("reed", "reedmat", 16777215);
  texture("pavement4", "pavers", 14075053);
  texture("floor4", "pavers", 16773085);
  texture("indigo", "bluecloth", 16775668);
  texture("claret", "redcloth", 16772835);
  texture("stripe", "striped", 16774887);
  texture("cotton", "granite", 15722189);
  texture("paper", "granite", 15653028, {
    emissive: 7623974,
    emissiveIntensity: .46
  });
  texture("china", null, 14867911, {
    roughness: .19
  });
  texture("cobalt", null, 2048600, {
    roughness: .28
  });
  texture("clay4", "granite", 9523762, {
    roughness: .34
  });
  texture("blackpot", null, 3417884, {
    roughness: .29
  });
  texture("brass", null, 11764292, {
    roughness: .39,
    metalness: .46
  });
  texture("lit4", null, 16767130, {
    emissive: 16753460,
    emissiveIntensity: 1.5
  });
  texture("coal", "granite", 2629401);
  texture("dim4", null, 2824976, {
    transparent: !0,
    depthWrite: !1,
    opacity: .25
  });
  ambientTexture = tx.ambient;
  ambientTexture.colorSpace = T.NoColorSpace;
  material.soilShadow = new T.MeshBasicMaterial({
    color: 2299148,
    alphaMap: ambientTexture,
    transparent: !0,
    opacity: .82,
    depthWrite: !1,
    polygonOffset: !0,
    polygonOffsetFactor: -1
  });
  geo.ellipse = new T.PlaneGeometry(1, 1);
  geo.soft = new T.BoxGeometry(1, 1, 1, 14, 8, 14);
  const sp = geo.soft.attributes.position;
  for (let j = 0; j < sp.count; j++) {
    let x = sp.getX(j), y = sp.getY(j), z = sp.getZ(j);
    let v = new T.Vector3(x, y, z), a = new T.Vector3(clamp(x, -.432, .432), clamp(y, -.28, .28), clamp(z, -.408, .408)), n = v.clone().sub(a).normalize();
    sp.setXYZ(j, a.x + .068 * n.x, a.y + .225 * n.y + .027 * Math.sin(17 * x + 6 * z) + .014 * Math.sin(23 * z), a.z + .09 * n.z);
  }
  geo.soft.computeVertexNormals();
  const lathed = (name, points, n = 24) => {
    geo[name] = new T.LatheGeometry(points.map(([r, y]) => new T.Vector2(r, y)), n);
  };
  lathed("ricebowl", [ [ 0, 0 ], [ .18, 0 ], [ .22, .08 ], [ .4, .45 ], [ .5, .96 ], [ .5, 1 ], [ .458, .98 ], [ .351, .5 ], [ .18, .19 ], [ 0, .19 ] ]);
  lathed("jar", [ [ 0, .005 ], [ .31, .005 ], [ .36, .057 ], [ .478, .39 ], [ .5, .66 ], [ .47, .78 ], [ .325, .891 ], [ .334, .936 ], [ .371, .948 ], [ .378, .987 ], [ .3, .997 ], [ .298, .917 ], [ .284, .89 ], [ .418, .74 ], [ .408, .48 ], [ .224, .165 ], [ 0, .16 ] ]);
  lathed("bottle", [ [ 0, .01 ], [ .275, .01 ], [ .44, .15 ], [ .49, .54 ], [ .451, .69 ], [ .18, .81 ], [ .165, .916 ], [ .208, .985 ], [ .167, 1 ], [ .115, .94 ], [ .111, .805 ], [ 0, .704 ] ]);
  geo.hoop = new T.TorusGeometry(.478, .024, 6, 27);
  geo.hoop.rotateX(Math.PI / 2);
  geo.doorRing = new T.TorusGeometry(.069, .012, 8, 24);
  for (let s of [ 1, -1 ]) family(s);
  for (let k of [ "paperwall", "plaster4", "floor4", "cedar", "walnut", "reed", "cotton", "indigo", "claret", "stripe", "blackwood", "willow", "clay4", "china", "blackpot", "cobalt" ]) material[k].onBeforeCompile = sh => {
    sh.vertexShader = "varying vec3 homePos;\n" + sh.vertexShader.replace("#include <project_vertex>", "\n   #include <project_vertex>\n   vec4 homeV=vec4(transformed,1.);\n   #ifdef USE_INSTANCING\n    homeV=instanceMatrix*homeV;\n   #endif\n   homePos=(modelMatrix*homeV).xyz;");
    sh.fragmentShader = "varying vec3 homePos;\n" + sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n    float localX=abs(homePos.x);\n    if(homePos.z>18.23&&homePos.z<23.01&&localX>5.25&&localX<19.21){\n     float away=min(abs(localX-10.),abs(localX-14.5));\n     float vertical=min(abs(localX-5.27),abs(localX-19.206));\n     float farCorner=min(abs(homePos.z-18.31),abs(homePos.z-22.986));\n     float high=min(abs(homePos.y-3.523),abs(homePos.y-.15));\n     float pair1=max(farCorner,min(away,vertical));\n     float pair2=max(high,min(min(away,vertical),farCorner));\n     float line=min(pair1,pair2);\n     float nearWall=smoothstep(0.,1.42,line);\n     float rise=smoothstep(.12,1.,homePos.y);\n     diffuseColor.rgb*=mix(.375,1.,pow(nearWall,.32));\n     diffuseColor.rgb*=vec3(1.,.961,.895)*(.865+.155*rise);\n     diffuseColor.rgb*=1.0-.255*smoothstep(2.68,3.56,homePos.y);\n     float sill=exp(-pow((homePos.z-22.45)*1.26,2.));\n     diffuseColor.rgb*=1.0+.15*sill;\n    }".replace("pow((homePos.z-22.45)*1.26,2.)", "pow(abs(homePos.z-22.45)*1.26,2.)"));
  };
  indoorLight = new T.PointLight(16770751, 0, 5.5, 1.68);
  hearthGlow = new T.PointLight(16742696, 0, 1.8, 1.8);
  hearthGlow.position.set(16.64, .448, 19.558);
  wscene.add(indoorLight, hearthGlow);
}

// In the two walkable demonstration homes the working surfaces are built out
// over the existing window plinths, leaving the central thresholds clear.
function dressTradeCourts() {
  const first = G.children.length;
  const {box: B, put: P, beam: L} = frame23(0, 0, 0);
  function contact(x, y, z, w, d) {
    P("ellipse", "soilShadow", x, y + .003, z, w, d, 1, .82, -Math.PI / 2);
  }
  for (let s of [1,-1]) {
    const east = s > 0, timber = east ? "raw23" : "darkred23";
    const x = 7.59 * s;
    // Places for storing drying or measuring tools, fixed against the sill.
    const y = east ? .651 : .815;
    for (let k of [-1,1]) {
      const u = x + 1.289*k;
      B("post23", u, (y + .084) / 2, 23.526, .075, y - .084, .075, .8);
      B(timber, u, y - .098, 23.39, .086, .107, .519, .938);
      L(timber, u, y - .116, 23.472, u, y - .36, 23.192, .062);
      contact(u, .084, 23.526, .341, .348);
    }
    for (let i = 0; i < 3; i++) B(timber, x, y - .028, 23.229 + i*.169, 3.036 - i*.011, .056, .163, .92 + i*.078);
    B("post23", x, y - .097, 23.523, 2.58, .079, .041, .81);
    contact(x, .084, 23.466, 4.15, 1.414);
    for (const u of [5.341,10,14.5,19.154]) {
      contact(u*s, .084, 23.274, .794, .498);
      // Splice and iron bands at the wet foot of the original posts.
      if (east && u <= 10) {
        B("raw23", u*s, .674, 23.235, .163, .559, .029, .91);
        for (const h of [.496,.883]) B("iron23", u*s, h, 23.137, .21, .028, .242, .836);
      }
    }
    if (east) {
      for (const [u,height,r] of [[6.514,.847,.103],[7.065,.621,-.174]]) {
        for (const k of ["bag23","cord23"]) P(k, k === "bag23" ? "grainHemp23" : "string23", u, y, 23.384, .522, height, .438, .91, 0, r);
        contact(u, y, 23.384, .783, .571);
      }
      measure24(7.648, y, 23.393, -.12, .936);
      const sieve = 8.525;
      P("bar", "reed", sieve, y + .023, 23.39, .471, .041, .455);
      for (let i = 0; i < 4; i++) P("hoop", "twine24", sieve, y + .014 + .018*i, 23.39, .49 + .013*i, .364, .47 + .012*i);
      P("bead","goods15heap0",sieve,y+.042,23.39,.435,.082,.406);
      P("grainSpoon23","ash23",sieve+.062,y+.091,23.36,.586,.669,.56,1,-.13,.92);
      for (let i = 0; i < 37; i++) {
        const u = sieve - .44 + .178 * Math.sin(i * 7.08), v = 23.509 + .053 * Math.cos(i * 117.7);
        P("pebble","cream24",u,y+.005,v,.012,.009,.007,.85 + .11*Math.cos(i),0,i*.652);
      }
      // Bound reed blind, rolled higher over the work table.
      for (const [u, drop] of [[6.439,.432],[8.792,.773]]) {
        L("post23",u-1.124,2.968,23.349,u+1.124,2.968,23.349,.048,false);
        for (let j=0;j<Math.round(drop/.025);j++)
          B("twine24",u,2.94-j*.025,23.34+.002*Math.cos(j),2.129+.009*Math.sin(j),.024,.018,.813+.175*Math.cos(j*3.45));
        for (let k of [-.853,0,.853]) L("string23",u+k,2.979,23.356,u+k,2.91-drop,23.356,.011,false);
        L("ash23",u-1.083,2.946-drop,23.341,u+1.083,2.946-drop,23.341,.069,false);
      }
      L("post23",6.01,2.96,23.359,8.91,2.96,23.359,.078,false);
      for (let k of [5.531,7.58,9.69]) L("post23", k, 2.971,23.143,k,2.971,23.387,.078);
    } else {
      // Cloth wound around poles and a free end with a rolled hem over the shelf.
      for (let j=0;j<3;j++) {
        const u = x - .634 + .018*j, yy = y + .126*(j+1) - .046;
        L("ash23",u-.681,yy,23.387,u+.681,yy,23.387,.046,false);
        L(["indigo","greenPrint23","claret"][j],u-.581,yy,23.387,u+.581,yy,23.387,.137,false);
        for (let k of [-1,1]) L("twine24",u+.314*k,yy,23.387,u+.314*k+.016,yy,23.387,.143,false);
      }
      const drape = (a,b) => {
        const r = a*12 + b*.884;
        const free = Math.max(0,b-.38);
        return [x+.604+.946*(a-.5), y+.013 + .004*Math.cos(r*2) - free*.799 + .028*free*Math.sin(2*r),
          23.266 + .95*Math.min(.38,b) + free*(.042*Math.cos(2*r)+.029*Math.sin(3*r)),a,b,.931+.096*Math.cos(2*r)];
      };
      patch23("indigo",36,50,drape);
      for (let b of [.921,.954]) patch23("cotton",36,1,(u,v)=>{
        const p=drape(u,b+.011*v);
        p[2]+=.003;
        return p;
      },.77);
      for(let i=0;i<3;i++) {
        const u=x+.365+i*.213;
        P("bobbin23","ash23",u,y+.024,23.386,.116,.185,.116);
        P("bar",["cotton","claret","indigo"][i],u,y+.116,23.386,.089,.119,.089);
      }
      for (const u of [-7.574,-16.898]) {
        L("shellac23",u-2.252,2.992,23.36,u+2.252,2.992,23.36,.066,false);
        for (const k of [-1,1]) {
          L("shellac23",u+1.978*k,2.99,23.147,u+1.978*k,2.99,23.396,.059);
          hangingTextile23(k===1 ? "indigo" : "greenPrint23", u+1.74*k,2.992,23.36,.577,1.82+.064*k,k+2,1.27,true,1);
        }
      }
    }
  }
  finish();
  for (const item of G.children.slice(first)) {
    item.userData.arch24 = true;
    item.userData.detail24 = true;
  }
}

function family(s) {
  const east = s > 0;
  const box = (m, x, y, z, w, h, d, a = 0, t = 1) => cube(m, x * s, y, z, w, h, d, a * s, 0, t);
  const wall = (m, x, y, z, w, h, d, t = 3.5) => panelBox(m, x * s, y, z, w, h, d, 0, t);
  const block = (x, z, w, d) => solid(x * s, z, w, d);
  const rod = (m, x, y, z, X, Y, Z, r, sq = !1) => beam(m, [ s * x, y, z ], [ s * X, Y, Z ], r, sq);
  const dot = (m, x, y, z, w, h = w, d = w) => bead(m, x * s, y, z, w, h, d);
  const pose = (sh, m, x, y, z, w, h, d, a = 0, t = 1) => {
    dummy.position.set(x * s, y, z);
    dummy.rotation.set("ellipse" === sh ? -Math.PI / 2 : 0, a * s, 0, "YXZ");
    submit(sh, m, w, h, d, t);
  };
  const ao = (x, z, w, d, y = .158) => pose("ellipse", "soilShadow", x, y, z, w, d, 1);
  const soft = (m, x, y, z, w, h, d, a = 0) => pose("soft", m, x, y, z, w, h, d, a);
  const ring = (m, x, y, z, w) => pose("hoop", m, x, y, z, w, .66 * w, w);
  const cyl = (m, x, y, z, r, h) => rod(m, x, y, z, x, y + h, z, r);
  const urn = (m, x, y, z, w, h, cap = !1) => {
    ceramic23(m, s * x, y, z, w, h, cap);
    ao(x, z, 2 * w, 1.83 * w, y + .004);
  };
  const bowl = (x, y, z, d = .22) => {
    pose("ricebowl", "china", x, y, z, d, .493 * d, d);
    ring("cobalt", x, y + .432 * d, z, .99 * d);
    ring("cobalt", x, y + .365 * d, z, .914 * d);
    ao(x, z, .41, .35, y + .002);
  };
  const teapot = (x, y, z) => {
    for (let [k, m] of [ [ "teapot23", "china" ], [ "handle23", "cobalt" ] ]) place23(k, m, x * s, y, z, .39, .984, .964, .984, .982);
    ao(x, z, .4, .35, y + .004);
  };
  function lamp(x, y, z) {
    cyl("blackpot", x, y, z, .157, .033);
    cyl("brass", x, y + .033, z, .037, .114);
    pose("ricebowl", "clay4", x, y + .121, z, .185, .086, .185);
    cyl("blackpot", x, y + .201, z, .146, .008);
    dot("lit4", x + .032, y + .235, z, .032, .073, .031);
    let l = new T.PointLight(16755786, 1.86, 2.75, 1.83);
    l.position.set(s * (x + .032), y + .31, z);
    houseLamps.push(l);
  }
  function table(x, z, w, d, h, bottom = .152, style = "walnut", lock = !0) {
    const y = bottom + h;
    box(style, x, y - .04, z, w, .08, d);
    for (let a of [ -1, 1 ]) {
      box("blackwood", x, y - .11, z + a * (.5 * d - .071), w - .135, .084, .069);
      box("cedar", x + a * (.5 * w - .067), y - .118, z, .089, .093, d - .112);
      for (let b of [ -1, 1 ]) {
        let X = x + a * (w / 2 - .081), Z = z + b * (d / 2 - .076);
        box(style, X, bottom + .48 * h, Z, .079, .96 * h, .079);
        box("blackwood", X, bottom + .054, Z, .091, .092, .091);
        ao(X, Z, .39, .43, bottom + .005);
      }
    }
    if (h > .42) {
      box("cedar", x, bottom + .243, z, w - .14, .049, .045);
      for (let a of [ -1, 1 ]) box("walnut", x + a * (.5 * w - .082), bottom + .207, z, .058, .054, d - .128);
    }
    lock && block(x, z, w, d);
    ao(x, z, 1.46 * w, 1.69 * d, bottom + .004);
    return y;
  }
  function seat(x, z, a = 0) {
    const e = table(x, z, .478, .47, .455);
    for (let j of [ -1, 1 ]) box("cedar", x + .201 * j, e + .251, z - .188, .046, .579, .057, a);
    box("cedar", x, e + .496, z - .187, .533, .097, .069, a);
    box("cedar", x, e + .27, z - .187, .14, .412, .041, a);
    box("walnut", x, e + .267, z - .161, .077, .255, .016, a);
  }
  function chest(x, y, z, w, h, d, doors = 2, lock = !0) {
    box("blackwood", x, y + .51 * h, z, w - .06, .88 * h, d - .055);
    for (let v of [ -1, 1 ]) {
      box("cedar", x, y + .5 * h + v * (.5 * h - .07), z, w, .086, d);
      for (let k of [ -1, 1 ]) box("walnut", x + v * (.5 * w - .068), y + .5 * h, z + k * (.5 * d - .061), .082, h, .085);
    }
    for (let i = 0; i < doors; i++) {
      const L = (w - .21) / doors, X = x + L * (i + .5 - doors / 2), Z = z + .5 * d;
      box("cedar", X, y + .5 * h, Z, L - .012, h - .287, .049);
      box("walnut", X, y + .5 * h, Z + .029, L - .109, h - .386, .022);
      box("cedar", X, y + .5 * h, Z + .041, L - .163, h - .441, .011);
      for (let k of [ -1, 1 ]) {
        box("blackwood", X + k * L * .402, y + .5 * h, Z + .041, .019, h - .32, .016);
        box("blackwood", X, y + .5 * h + k * (.5 * h - .184), Z + .042, L - .061, .022, .019);
      }
      const hand = X + (i % 2 ? -.31 : .31) * L;
      box("brass", hand, y + .58 * h, Z + .063, .063, .102, .023);
      pose("doorRing", "brass", hand, y + .58 * h - .031, Z + .088, .465, .465, .465);
    }
    lock && block(x, z, w, d + .1);
    ao(x, z, 1.6 * w, 2.29 * d, y + .005);
  }
  function lattice(x, z, w, low, hi, glass = !1) {
    const h = hi - low, mid = (low + hi) / 2;
    glass && box("paper", x, mid, z - .037, w, h, .013);
    for (let k of [ -1, 1 ]) {
      box("blackwood", x + k * (w / 2 - .057), mid, z, .12, h + .078, .18);
      box("cedar", x, mid + k * h * .5, z, w + .19, .112, .185);
    }
    const n = Math.round(w / (s < 0 ? .142 : .174)), q = Math.round(h / (s < 0 ? .249 : .179));
    for (let j = 1; j < n; j++) {
      const repair = Math.sin(j*7.81 + x*15.43 + s*3);
      box(j % 4 == 0 ? "walnut" : "cedar", x + (j/n-.5)*w+.007*repair, mid, z, j%4==0?.059:.026+.003*repair,h,.054,0,repair>.93?1.36:.886+.096*repair);
    }
    for (let j = 1; j < q; j++) box("cedar", x, low+h*j/q+.004*Math.cos(x+7*j),z,w,2===j||j===q-2?.046:.027,.051,0,.84+.22*Math.sin(j+x));
    if (w > 1.2 && h > .6) for (let j = 0; j < n - 1; j += 2) {
      const U = x + w * ((j + 1) / n - .5), D = w / n * .787, B = low + 1.01 * h / q;
      if (s > 0) for (let k of [ -1, 1 ]) for (let t of [ -1, 1 ]) rod("walnut", U + k * D, B, z + .037, U, B + t * D, z + .037, .021, !0); else for (let k of [ -1, 1 ]) {
        box("brownpaint", U, B + D * k, z + .037, 1.94 * D, .024, .026);
        box("brownpaint", U + k * D, B, z + .037, .024, 2 * D, .026);
      }
    }
  }
  const X = 12.25;
  wall("floor4", X, .106, 20.54, 14.59, .09, 5.34, 2.44);
  wall("floor4", X, .043, 23.554, 14.62, .082, 1.013, 2.44);
  wall("stone", X, .037, 24.087, 14.5, .075, .202);
  wall("paperwall", X, 1.802, 18.165, 14.58, 3.6, .333);
  wall("masonry", X, 1.802, 17.951, 14.6, 3.608, .15);
  block(X, 18.126, 14.6, .405);
  for (let x of [ 5.16, 19.34 ]) {
    wall("paperwall", x, 1.801, 20.586, .274, 3.6, 5.15);
    wall("masonry", x + (x < 6 ? -.199 : .199), 1.801, 20.586, .13, 3.61, 5.17);
    block(x, 20.586, .343, 5.15);
  }
  for (let x of [ 10, 14.5 ]) {
    for (let [a, b] of [ [ 18.26, 19.98 ], [ 21.48, 23.05 ] ]) {
      wall("paperwall", x, 1.827, (a + b) / 2, .138, 3.36, b - a);
      block(x, (a + b) / 2, .142, b - a);
      box("walnut", x, .409, (a + b) / 2, .184, .64, b - a);
    }
    wall("plaster4", x, 3.032, 20.73, .173, .96, 1.52);
    for (let k of [ -1, 1 ]) box("walnut", x, 1.379, 20.73 + .742 * k, .215, 2.537, .107);
    box("cedar", x, 2.563, 20.73, .236, .161, 1.571);
    box("blackwood", x, 3.397, 20.56, .28, .274, 5.154);
  }
  box("paperwall", X, 3.614, 20.59, 14.406, .128, 5.043);
  for (let j = 0; j < 12; j++) box("cedar", X, 3.531, 18.423 + .402 * j, 14.45, .138, .088);
  for (let x of [ 5.4, 7.66, 12.25, 16.91, 19.09 ]) {
    box("walnut", x, 3.364, 20.604, .215, .262, 5.247);
    box("walnut", x, 1.83, 18.395, .168, 3.43, .155);
  }
  for (let z of [ 18.42, 22.88 ]) {
    if (z < 20) box("blackwood", X, .348, z, 14.046, .393, .151); else for (let u of [ 8.35, 16.15 ]) box("blackwood", u, .348, z, 6.16, .393, .151);
    if (z < 20) box("cedar", X, .569, z, 14.052, .064, .143); else for (let u of [ 8.35, 16.15 ]) box("cedar", u, .569, z, 6.16, .064, .143);
  }
  for (let [x, w] of [ [ 7.62, 4.72 ], [ 10.737, 1.537 ], [ 13.771, 1.535 ], [ 16.882, 4.768 ] ]) {
    let h = x < 10 ? .992 : 1.041;
    wall("masonry", x, .5 * h, 23.019, w, h, .302);
    wall("paperwall", x, .59, 22.84, w, .803, .082);
    block(x, 23.015, w, .31);
    box("stone", x, h + .045, 23.018, w + .097, .092, .441);
    let n = w > 2 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      let u = x + w * ((i + .5) / n - .5);
      lattice(u, 23.024, w / n - .132, h + .142, 2.79, !1);
      box("paper", u, 2.614, 23.054, w / n - .23, .278, .016);
      2 === n && i === (east ? 0 : 1) && box("paper", u, 1.43, 23.054, w / n - .23, .49, .016);
    }
    box("cedar", x, 2.942, 23.02, w, .261, .32);
  }
  for (let x of [ 5.341, 10, 14.5, 19.154 ]) {
    box(east ? "walnut" : "darkred23", x, 1.941, 23.136, .192, 3.147, .187);
    place23("pier23", "stone23", x * s, .071, 23.117, 0, .945, 1.029, 1.01, .948);
  }
  box("blackwood", X, 3.273, 23.04, 14.46, .397, .389);
  !function(x, z, w) {
    const chamber34 = featureDoor34(s > 0 ? 12 : 13, x * s, z, 0, .734, -.024, "main", s > 0 ? "东院正房门" : "西院正房门");
    for (let q of [ -1, 1 ]) {
      box("walnut", x + .716 * q, 1.387, z, .123, 2.55, .201);
      box("stone", x + .716 * q, .275, z, .163, .273, .29);
      const u = x + .734 * q;
      chamber34 && (doors34.flag = [ chamber34, s * q ]);
      box("cedar", u, 1.38, z - .389, .087, 2.33, .729);
      for (let k = 0; k < 9; k++) box("walnut", u + .001 * q, 1.977, 22.952 - .078 * k, .107, 1.028, .023);
      for (let h of [ .371, 1.377, 2.421 ]) box("walnut", u, h, z - .389, .122, .113, .729);
      box("walnut", u, .857, z - .389, .115, .8, .614);
      chamber34 && place23("pull23", "iron23", u * s - s * q * .071, 1.156, z - .618, -s * q * Math.PI / 2, .962, .916, .94, .862);
      doors34.flag = null;
      block(u, z - .441, .104, .901);
    }
    box("walnut", x, 2.608, z, 1.758, .156, .235);
    box("stone", x, .143, z, w, .105, .381);
    lattice(x, z, w, 2.718, 3.13);
  }(X, 23.03, 1.548);
  for (const [x, z, w, d] of familyPlan.rearWalls) {
    wall("loess", x, 1.398, z, w, 2.81, d);
    wall("masonry", x, .359, z, w + .035, .728, d + .035);
    box("head", x, 2.832, z, w + .218, .143, d + .218);
    block(x, z, w, d);
  }
  wall("pavement4", 7.99, .027, familyPlan.z, 9.965, .052, 1.458, 2.08);
  wall("pavement4", 12.245, .028, 24.911, 1.77, .053, 1.866, 2.08);
  !function(s) {
    const E = s > 0;
    const {box: box, put: put, beam: beam} = frame23(0, 0, 0);
    let potRow = E ? 4 : 2;
    for (let j = 0; j < potRow; j++) {
      const x = s * (18.259 - .803 * j), z = 30.393 - .13 * chance23(), w = .55 + .167 * chance23();
      ceramic23(j % 2 ? "blackpot" : "clay4", x, .003, z, w, .768 + .305 * chance23(), j % 2);
      solid(x, z, w + .005, w + .006);
    }
    const logs = E ? 26 : 12;
    for (let j = 0; j < logs; j++) {
      const w = .098 + .034 * chance23();
      put("twig23", j % 3 ? "raw23" : "post23", s * (5.988 + .139 * chance23()), .063 + .101 * Math.floor(j / 6), 29.57 + j % 6 * .125, w, w, 1.52 + .273 * chance23(), .746 + .35 * chance23(), -.022, s * Math.PI / 2, .118);
    }
    solid(6.936 * s, 29.858, 1.838, .824);
    if (E) {
      const x = 14.972, z = 27.794;
      for (let k of [ -1, 1 ]) {
        box("old", x + .621 * k, .334, z, .31, .668, .633, 1.046);
        put("block23", "stone23", x + .621 * k, .058, z, 1.18, .98, 1.14, 1.019, 0, Math.PI / 2);
        put("block23", "stone23", x + .621 * k, .612, z, 1.167, 1.057, .979, .98, 0, Math.PI / 2);
      }
      put("bench23", "stone23", x, 0, z, 1, 1, 1, .921);
      solid(x, z, 1.741, .83);
      put("basin23", "raw23", 14.561, .777, 27.763, .88, .837, .88, .984);
      put("pailHoop23", "iron23", 14.561, .777, 27.763, .88, .837, .88, 1.058);
      put("bar", "kilnBlack23", 14.561, .905, 27.763, .408, .019, .408);
      put("fold23", "gingham23", 15.412, .777, 27.71, .461, .094, .366, .861, 0, .127);
      put("bar", "raw23", 8.467, .166, 29.655, .526, .33, .532, .831);
      solid(8.467, 29.655, .56, .56);
      for (let z0 of [ 29.71, 29.94, 30.11 ]) for (let i = 0; i < 15; i++) beam("ash23", 5.067 + .088 * chance23(), .006, z0 + .18 * chance23(), 4.675 + .06 * chance23(), 1.424 + .542 * chance23(), z0 + .003 + .221 * chance23(), .023, !1, .77 + .37 * chance23());
      solid(5, 29.946, .438, .818);
    } else {
      for (let x of [ -17.774, -13.823 ]) {
        beam("post23", x, 0, 28.781, x, 2.162, 28.781, .099, !1);
        put("pier23", "dressed23", x, .006, 28.781, .743, .846, .789, .944);
        solid(x, 28.781, .292, .33);
      }
      beam("raw23", -17.944, 2.1, 28.781, -13.734, 2.1, 28.781, .076, !1);
      for (let j = 0; j < 3; j++) hangingTextile23([ "cotton", "gingham23", "indigo" ][j], 1.19 * j - 17.12, 2.114, 28.781, .954, [ 1.309, .942, 1.465 ][j], j, .975, !0, -1);
      solid(-15.84, 28.781, 3.978, .212);
      for (let k of [ "basin23", "pailHoop23" ]) put(k, "basin23" === k ? "raw23" : "iron23", -17.101, .016, 28.059, 1.128, 1.098, 1.124, 1);
      solid(-17.101, 28.059, .689, .68);
    }
  }(s);
  for (let line of [ 5.465, 9.884, 10.116, 14.385, 14.615, 19.124 ]) for (let off = 0; off < 5; off++) ao(line, 18.92 + .859 * off, 1.32, 2.346);
  for (let v of [ 18.386, 22.756 ]) for (let x of [ 6.459, 9.068, 11.836, 14.065, 16.646, 18.917 ]) ao(x, v, 5.1, 1.71);
  function blankets(x, y, z, color, w = .836) {
    for (let j = 0; j < 3; j++) pose("fold23", 0 === j ? "cotton" : 1 === j ? "stripe" : color, x + .021 * j, y + .128 * j, z, w + (2 === j ? .008 : .057), .134, .61, .037 * j);
    pose("pillow23", "indigo" === color ? "claret" : "greenPrint23", x, y + .385, z, .604, .168, .418, .076);
  }
  function volumes(x, y, z, n) {
    for (let j = 0; j < n; j++) {
      let a = .221 * rand() - .096;
      box("cotton", x, y + .027 + .047 * j, z, .341, .04, .229, a);
      box(j % 2 ? "cobalt" : "paper", x, y + .051 + .047 * j, z, .359, .012, .251, a);
      box("cotton", x + .088, y + .059 + .047 * j, z - .02, .063, .006, .131, a);
    }
  }
  if (east) {
    !function() {
      beam("post23", [ 5.363, 2.849, 22.797 ], [ 9.867, 2.849, 22.797 ], .047);
      for (let k of [ -1, 1 ]) hangingTextile23(k < 0 ? "indigo" : "leg23", 7.612 + 1.922 * k, 2.846, 22.797, k < 0 ? .619 : .551, 1.684, k < 0 ? 0 : 1, 1.72, !0, -1);
      beam("post23", [ 5.462, 1.919, 19.427 ], [ 5.462, 1.919, 20.755 ], .041, !0);
      patch23("gingham23", 23, 17, (u, v) => [ 5.495 + .019 * Math.sin(25 * u) * (1 + .31 * v), 1.933 - .686 * v + .012 * v * Math.cos(14 * u), 19.858 + .391 * u, .71 * u, .87 * v ]);
    }();
    wall("masonry", 7.317, .512, 21.955, 3.913, .73, 1.751, 2.36);
    box("stone", 7.318, .87, 21.932, 4.024, .098, 1.858);
    box("walnut", 7.318, .911, 21.013, 4.065, .118, .101);
    wall("reed", 7.311, .941, 21.958, 3.998, .049, 1.796, 1.47);
    block(7.319, 21.941, 4.036, 1.84);
    for (let j = 0; j < 4; j++) ao(5.998 + 1.018 * j, 21.05, 2.453, .786);
    soft("indigo", 6.208, .99, 21.897, 1.45, .048, 1.49);
    blankets(6.052, 1.007, 21.918, "claret", .974);
    pose("pillow23", "gingham23", 6.261, 1.015, 21.336, .775, .223, .293, -.086);
    pose("pillow23", "claret", 8.854, .966, 22.181, .512, .171, .863, -.074);
    let Y = table(7.83, 21.795, 1.085, .687, .369, .97, "cedar", !1);
    teapot(7.68, Y, 21.815);
    bowl(8.095, Y, 21.683, .158);
    bowl(7.977, Y, 21.971, .147);
    chest(6.471, .153, 18.81, 1.953, 2.249, .74);
    chest(8.608, .153, 18.79, 1.669, .899, .714);
    lamp(8.292, 1.036, 18.925);
    pose("bottle", "china", 9.041, 1.043, 18.767, .26, .377);
    for (let i = 0; i < 4; i++) rod("cedar", 5.4, 1.936, 19.725 + .179 * i, 5.544, 1.936, 19.725 + .179 * i, .031);
    table(9.397, 19.037, .386, .331, .416);
    let h = table(12.25, 18.827, 3.209, .647, .967);
    for (let j of [ -1, 1 ]) {
      box("walnut", 12.25 + .972 * j, 2.246, 18.413, .095, 1.672, .099);
      for (let i = 0; i < 9; i++) box("cedar", 12.25 + j * (.384 + .065 * i), 2.113, 18.513, .029, .935, .044);
      for (let y of [ 1.597, 1.773, 2.463, 2.657 ]) box("walnut", 12.25 + .655 * j, y, 18.511, .657, .061, .077);
    }
    for (let a of [ -1, 1 ]) {
      pose("bottle", "china", 12.25 + 1.211 * a, h, 18.8, .315, .565);
      for (let b of [ .088, .239, .296, .436 ]) ring("cobalt", 12.25 + 1.211 * a, h + b, 18.8, b > .4 ? .144 : .299);
      for (let j = 0; j < 4; j++) {
        let x = 12.25 + 1.211 * a, z = 18.81, y = h + .45;
        rod("boards", x, y, z, x + a * (j - 1.5) * .126, y + .496 + .12 * Math.sin(j), z + .05, .012);
        for (let k = 0; k < 6; k++) dot("leaf", x + a * (j - 1.5) * .126 * k / 6, y + (.496 + .12 * Math.sin(j)) * k / 6, z + .059, .026, .09, .053);
      }
    }
    lamp(12.238, h, 18.812);
    const ht = table(12.24, 19.597, 1.334, .788, .805);
    teapot(12.122, ht, 19.563);
    bowl(12.68, ht, 19.429, .178);
    bowl(11.88, ht, 19.771, .175);
    seat(10.901, 19.566);
    seat(13.548, 19.561);
    for (let a of [ -1, 1 ]) table(12.25 + 1.68 * a, 22.288, .532, .459, .426);
    !function() {
      const {box: box, put: put, beam: beam} = frame23(0, 0, 0);
      solid(17.454, 19.048, 3.401, 1.228);
      box("plaster4", 17.454, .576, 18.831, 3.381, .854, .815);
      !function() {
        const arches = [ 16.638, 18.146 ], rad = .269;
        function smoke(x, y) {
          let d = Math.min(...arches.map(t => Math.hypot(x - t, Math.max(0, y - .558)))) - .317;
          let n = .12 * Math.sin(69 * x + 4.8 * y) + .21 * Math.cos(23 * x - 16 * y) + .22 * Math.cos(21 * x + 61 * y) + .14 * Math.sin(132 * x - 131 * y);
          let pinch = Math.exp(8.74 * -Math.max(0, d)) * (x < 17.384 ? .83 : .636) * (.902 + .245 * n);
          let damp = .46 * Math.exp(8.33 * -Math.max(0, y - .171)) + .26 * Math.exp(19.2 * -Math.max(0, .975 - y));
          return Math.max(.103, .991 - pinch - damp + .043 * n);
        }
        function sheet(l, r, base, N, z) {
          patch23("plasterStove23", N, 34, (u, v) => {
            let x = l + (r - l) * u, y = 1.006 - v * (1.006 - base(u));
            return [ x, y, z, (x - 16) / 1.32, y / 1.32, smoke(x, y) ];
          });
        }
        let left = 15.764;
        for (let j of arches) {
          sheet(left, j - rad, u => .167, 39, 19.657);
          sheet(j - rad, j + rad, u => .558 + Math.sqrt(Math.max(0, rad * rad - (rad * (2 * u - 1)) ** 2)), 43, 19.657);
          left = j + rad;
        }
        sheet(left, 19.144, u => .167, 39, 19.657);
      }();
      box("plaster4", 17.454, .213, 19.437, 3.381, .131, .428);
      const side = (l, r) => box("plaster4", (l + r) / 2, .623, 19.432, r - l, .756, .435);
      side(15.764, 16.369);
      side(16.907, 17.877);
      side(18.415, 19.144);
      for (let j of [ 16.638, 18.146 ]) {
        box("coal23", j, .512, 19.235, .567, .57, .057, .335);
        box("grate23", j, .297, 19.437, .528, .048, .384, .569);
        const H = .558;
        put("flue23", "coal23", j, H, 19.447, 1, 1, 1, .704);
        put("hearth23", "grate23", j, H, 19.653, 1, 1, 1, .918);
        put("block23", "ashlar23", j, .258, 19.664, 1.203, .68, .442, .822);
        for (let i = 0; i < 13; i++) {
          let x = j + .424 * chance23() - .212, z = 19.321 + .231 * chance23();
          put("bead", i % 3 == 1 && j < 17 ? "ember23" : "coal23", x, .337 + .041 * chance23(), z, .035 + .089 * chance23(), .052, .058, .7);
        }
        for (let k = 0; k < (j > 17 ? 2 : 4); k++) put("twig23", 1 === k ? "coal23" : "post23", j + .147 * (k % 2 - .5), .357 + (k > 1 ? .093 : 0), 19.37 + .137 * chance23(), .075 + .037 * chance23(), .072 + .022 * chance23(), .342 + .177 * chance23(), .81, -.025 - .134 * chance23(), .27 * (k % 2 - .5), .591 * chance23());
        put("hob23", "soot23", j, 1.108, 19.096, 1.014, 1, 1.014, .849);
        put("wok23", "wok23", j, 1.03, 19.096, 1, 1, 1, 1, 0, -.135);
        j > 17 ? put("woodlid23", "raw23", j, 1.281, 19.092, 1.06, 1, 1.06, .864, 0, .45) : put("ladle23", "ash23", j - .034, 1.102, 19.069, 1, 1.093, 1, .919, -1.183, .89, .018);
      }
      box("stone", 17.457, 1.052, 19.056, 3.445, .117, 1.251, .876);
      for (let i = 0; i < 11; i++) put("ashbrick23", "ashlar23", 15.895 + .31 * i, .988, 19.641, 1.109, .779, .63, .794 + .3 * chance23());
      box("grate23", 18.906, 2.271, 18.65, .374, 2.39, .461, .812);
      box("masonry", 18.906, 4.166, 18.65, .367, 1.424, .439);
      box("head", 18.906, 4.886, 18.65, .453, .113, .518);
      beam("post23", 19.038, 2.087, 19.404, 19.038, 2.087, 21.687, .048, !1);
      for (let j = 0; j < 4; j++) {
        let v = 19.903 + .402 * j;
        beam("iron23", 19.04, 2.08, v, 19.2, 2.08, v, .021, !1);
        put("ladle23", j % 2 ? "iron23" : "raw23", 19.011, 1.586, v, 1, j % 2 ? .996 : 1.06, 1, .953, -.053, -1.57, .013);
      }
    }();
    for (let j of [ 1.59, 2.184 ]) {
      box("walnut", 16.719, j, 18.568, 2.82, .063, .385);
      for (let x of [ 15.592, 17.721 ]) box("blackwood", x, j - .131, 18.576, .084, .247, .185);
      for (let i = 0; i < 7; i++) i % 3 ? urn("blackpot", 15.631 + .341 * i, j + .032, 18.621, .242, .253 + .11 * rand(), !0) : bowl(15.631 + .341 * i, j + .034, 18.566, .285);
    }
    let top = table(16.671, 22.176, 2.781, .811, .786);
    box("willow", 16.591, top + .039, 22.026, .881, .07, .481);
    rod("willow", 16.08, top + .122, 21.896, 16.942, top + .122, 21.896, .057);
    bowl(15.767, top, 22.138, .412);
    urn("clay4", 17.421, top, 22.191, .283, .274, !0);
    urn("blackpot", 18.649, .159, 22.151, .792, .985);
    block(18.649, 22.151, .812, .819);
    lamp(15.35, top, 22.29);
  } else {
    table(6.514, 19.825, 2.103, 2.462, .526, .153, "walnut");
    soft("cotton", 6.514, .752, 19.824, 2.045, .168, 2.388);
    soft("indigo", 6.512, .863, 20.144, 2.012, .12, 1.806);
    for (let a of [ -1, 1 ]) {
      soft("stripe", 6.514 + .447 * a, .915, 18.979, .79, .225, .446, .025 * a);
      for (let z of [ 18.634, 21.017 ]) {
        box("walnut", 6.514 + .992 * a, 1.367, z, .115, 2.41, .115);
        dot("cedar", 6.514 + .992 * a, 2.629, z, .175, .195, .175);
      }
      box("cedar", 6.514 + .985 * a, 2.51, 19.821, .111, .181, 2.471);
      box("walnut", 6.514, 2.525, 19.821 + 1.167 * a, 2.079, .204, .103);
      box("walnut", 6.514, 1.263, 19.821 + 1.172 * a, 2.057, a < 0 ? .91 : .228, .083);
      hangingTextile23("claret", -6.514 - .817 * a, 2.481, 21.119, .31, 1.687, 2, 1.8, !1, 1);
    }
    hangingTextile23("claret", -6.514, 2.59, 21.144, 2.127, .327, 1, 1.34, !1, 1);
    chest(8.783, .153, 18.864, 1.815, 2.264, .796);
    chest(8.514, .153, 22.308, 1.852, .798, .721);
    lamp(8.343, .933, 22.341);
    volumes(8.937, .934, 22.286, 2);
    blankets(6.391, .93, 20.583, "claret", 1.283);
    let ht = table(11.994, 19.548, 2.075, 1.126, .788);
    soft("stripe", 11.843, ht + .027, 19.499, 1.377, .04, .844);
    for (let i = 0; i < 6; i++) {
      const x = 11.316 + .183 * i, z = 19.588 + .132 * Math.sin(i);
      cyl("willow", x, ht + .039, z, .123, .024);
      cyl([ "indigo", "claret", "cotton" ][i % 3], x, ht + .058, z, .103, .163);
      cyl("willow", x, ht + .221, z, .125, .014);
    }
    lamp(12.755, ht, 19.427);
    ring("cedar", 12.46, ht + .07, 19.761, .345);
    table(12.178, 20.459, .47, .372, .45);
    for (let y of [ .457, 1.126, 1.796, 2.468 ]) {
      box("walnut", 12.137, y, 18.668, 3.078, .092, .561);
      for (let i = 0; i < 3 && y < 2; i++) for (let j = 0; j < 3; j++) soft([ "indigo", "claret", "cotton", "stripe" ][(j + i + Math.round(4 * y)) % 4], 11.159 + .961 * i, y + .119 + .157 * j, 18.701, .792, .144, .431, .026 * j);
    }
    for (let i = 0; i < 4; i++) box("cedar", 10.643 + .987 * i, 1.352, 18.646, .092, 2.412, .622);
    block(12.11, 18.676, 3.201, .69);
    chest(10.772, .153, 22.386, 1.112, .822, .686);
    urn("blackpot", 13.765, .158, 22.256, .49, .649, !0);
    block(13.765, 22.256, .53, .54);
    let desk = table(17.272, 22.084, 2.959, 1.019, .805);
    box("paper", 17.32, desk + .012, 22.077, 1.243, .021, .73);
    box("blackpot", 16.487, desk + .045, 21.87, .249, .09, .164);
    cyl("clay4", 16.221, desk, 22.262, .16, .254);
    for (let i = -2; i <= 2; i++) {
      let end = 16.231 + .067 * i, y = desk + .544 - .014 * Math.abs(i);
      rod("willow", 16.221, desk + .132, 22.246, end, y, 22.298, .019);
      rod("blackpot", end, y, 22.298, end + .014 * i, y + .061, 22.302, .026);
    }
    rod("walnut", 17.753, desk + .039, 21.788, 17.105, desk + .039, 22.202, .022);
    volumes(18.239, desk, 22.117, 4);
    lamp(18.49, desk, 21.757);
    table(17.161, 21.17, .563, .426, .459);
    for (let j = 0; j < 6; j++) {
      let y = .373 + .393 * j;
      box("walnut", 17.374, y, 18.754, 3.28, .068, .586);
      for (let i = 0; i < 7 && j < 5; i++) rand() > .22 && volumes(16.03 + .435 * i, y + .038, 18.762, 2 + Math.floor(4 * rand()));
    }
    for (let i = 0; i < 4; i++) box("cedar", 15.766 + 1.072 * i, 1.298, 18.722, .078, 2.262, .604);
    block(17.35, 18.756, 3.34, .66);
    seat(18.472, 19.833);
  }
}
