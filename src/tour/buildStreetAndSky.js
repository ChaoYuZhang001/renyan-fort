function buildStreetAndSky() {
  !function() {
    const prev = seed;
    seed = 91723;
    function wall(x, z, u, v, h = 2.5, m = "loess") {
      let w = Math.hypot(u - x, v - z), a = Math.atan2(z - v, u - x), X = (u + x) / 2, Z = (z + v) / 2;
      panelBox(m, X, .5 * h, Z, w, h, .398, a);
      panelBox("old", X, .302, Z, w + .021, .613, .465, a);
      cube("step", X, h - .08, Z, w + .05, .101, .49, a);
      cube("head", X, h + .115, Z, w + .11, .241, .61, a);
      cube("slate", X, h + .25, Z, w + .134, .075, .72, a);
      let n = Math.ceil(w / .173);
      for (let i = 0; i < n; i++) {
        let k = (i + .5) / n;
        cube("head", x + (u - x) * k, h + .3, z + (v - z) * k, .139, .093, .744, a, 0, .68 + .38 * rand());
      }
      for (let i = 0; i < Math.ceil(w / 3); i++) solid(x + (u - x) * (i + .5) / Math.ceil(w / 3), z + (v - z) * (i + .5) / Math.ceil(w / 3), Math.abs(x - u) / Math.ceil(w / 3) + .42, Math.abs(v - z) / Math.ceil(w / 3) + .42);
    }
    function row(x, z, u, v, side, d = 5.5, detailed = !0) {
      if (Math.abs(u - x) > Math.abs(v - z) ? u < x : v < z) return row(u, v, x, z, side, d, detailed);
      let w = Math.hypot(u - x, v - z), a = Math.atan2(z - v, u - x), n = Math.max(1, Math.round(w / (detailed ? 10.6 : 15.1))), p = 0;
      for (let i = 0; i < n; i++) {
        let l = i === n - 1 ? w - p : (w - p) / (n - i) * (.86 + .28 * rand()), q = (p + l / 2) / w;
        let delta = side * (d / 2 + .32 * rand());
        bld(x + (u - x) * q - delta * Math.sin(a), z + (v - z) * q - delta * Math.cos(a), l - .08, d, 1 === side ? a : a + Math.PI, 2.83 + 1.01 * rand(), Math.floor(5 * rand()), detailed);
        p += l;
      }
    }
    for (const s of [ -1, 1 ]) {
      cross14 || solid(3.88 * s, 0, 4.21, 7.64);
      if (cross14) court(s, 4.2, 9.75, 5.9, 5.1, 3.5, s > 0 ? 1 : 4); else {
        court(s, 4.2, 10.75, 5.9, 5.1, 3.5, s > 0 ? 1 : 4);
        court(s, 10.75, 17.81, 4.03, 4.78, 3.02, 1 === s ? 4 : 1);
      }
      court(s, 31.3, 37, 4.14, 5.06, 3.33, 1 === s ? 2 : 1);
      cross14 || wall(4.28 * s, 10.59, 6.11 * s, 10.59, 2.73, "masonry");
    }
    row(3.2, 37.2, 2.1, 62.4, 1);
    wall(2.1, 62.4, 1.35, 74.1, 2.83, "ochre");
    cross14 || row(1.35, 74, 1.2, 97, 1);
    row(-5.2, 37, -6.44, 62, -1);
    row(-6.44, 62, -7.06, cross14 ? 74 : 78, -1, 6, !1);
    cross14 || row(-7.36, 84.34, -7.7, 104, -1, 6, !1);
    if (cross14) {
      row(5.34, -4.76, 5.18, -15.68, 1, 5);
      row(5.18, -15.68, 5.8, -31.3, 1);
      wall(5.84, -31.3, 5.99, -44.31, 2.35, "lime");
      row(5.98, -44.3, 5.97, -51, 1);
      wall(6.18, -3.85, 11.63, -4.66, 2.68, "masonry");
      row(11.63, -4.66, 32, -11.36, 1);
      wall(32, -11.36, 46.76, -12.13, 2.76, "masonry");
      row(24.18, -24.44, 42.65, -23.75, 1, 4.8, !1);
      row(12.18, 2.66, 23.05, -1.08, -1, 4.87);
      row(23.05, -1.08, 31.9, -4.86, -1, 4.96);
      row(-5.26, -4.55, -4.55, -27.6, -1, 5);
      row(-4.55, -27.6, -2.65, -51.2, -1);
      wall(-5.78, -3.88, -12.16, -4.69, 2.7, "ochre");
      row(-12.16, -4.69, -22.4, -9.57, 1, 5.1);
      row(-22.4, -9.57, -34.11, -15.43, 1, 5.16);
      row(-34.11, -15.43, -45.2, -20.91, 1, 5.21);
      row(-12.4, 2.83, -22.37, 1.37, -1, 4.35);
      row(-22.37, 1.37, -33.04, .32, -1, 5.02);
      row(-33.04, .32, -43.6, -.58, -1, 5.01);
    } else {
      wall(-6.66, -4.22, -6.66, -13.2, 3.14, "masonry");
      row(-6.71, -13.22, -43.6, -14.68, -1);
      row(-11.6, -20, -45.2, -21.07, 1);
      wall(-12, -19.98, -3.46, -19.7, 2.42, "ochre");
      row(-3.45, -19.88, -2.65, -51.2, -1);
      row(5.07, -12.11, 5.8, -31.3, 1);
      wall(5.83, -31.3, 5.99, -44.31, 2.35, "lime");
      row(5.98, -44.3, 5.97, -51, 1);
      row(6.3, -5.8, 31.98, -5.62, -1);
      row(11, -11.91, 33, -11.83, 1);
      wall(33, -11.83, 46.76, -12.13, 2.76, "masonry");
    }
    row(37.87, -5.75, 68.7, -6.39, -1);
    row(53.7, -12.43, 87, -13.15, 1);
    row(71.5, -6.4, 110, -7.02, -1, 6, !1);
    row(89, -13, 109, -13.3, 1, 6, !1);
    row(-9.2, -51.5, -32, -53.58, -1);
    row(-56, -55, -97, -57.72, -1, 6, !1);
    row(-9.11, -58.2, -32, -60.4, 1);
    row(-58, -61.86, -94, -64.12, 1, 5.9, !1);
    row(12, -51.1, 38, -51.07, -1);
    wall(38, -51.07, 47.58, -53.47, 2.88, "loess");
    row(11.24, -57.12, 38.44, -57.12, 1);
    wall(38.44, -57.12, 55.4, -61.18);
    row(55.4, -61.18, 95, -60.32, 1, 5.3, !1);
    row(53, -54.5, 96, -53.72, -1, 5.38, !1);
    row(-2.88, -57.55, -3.21, -104, -1, 5, !1);
    row(5.91, -57.12, 5.88, -104, 1, 5, !1);
    wall(32.07, -5.63, 32.45, 14.7, 2.35, "ochre");
    row(32.45, 14.68, 33.23, 55.8, -1, 5.4);
    row(38.52, 1.05, 38.95, 39.94, 1);
    wall(38.95, 40, 39.12, 56.67);
    row(47.83, -18.35, 47.23, -52.6, -1, 5);
    row(54.08, -18.78, 53, -48.6, 1);
    wall(-45.26, -.67, -45.94, 6.65, 2.15);
    row(-51.53, -1.24, -52.08, 6.8, -1, 5);
    wall(-52.21, 6.9, -45.8, 6.7, 2.52, "masonry");
    cross14 ? row(-25.9, 8.35, -44.81, 6.72, -1) : row(-11.4, 5, -44.81, 4.64, -1);
    row(-22.2, 35.7, -57, 33, -1, 5.9, !1);
    row(-13.8, 77.83, -61.4, 75.33, 1, 6, !1);
    row(-62, 75.4, -98, 75.4, 1, 6, !1);
    cross14 || row(-13.8, 83.9, -58, 81.09, -1, 6, !1);
    cross14 || row(-58, 81.09, -101, 81.1, -1, 6, !1);
    row(39.24, 56.64, 95, 58.2, 1, 6, !1);
    row(33, 62.11, 98, 64.94, -1, 6, !1);
    wall(33, 62.11, 9.3, 61.7, 2.57);
    row(21, -24, 19, -44, 1, 6, !1);
    row(-16, -43, -40, -44, -1, 5, !1);
    for (let [x, z, u, v] of [ [ cross14 ? 20.3 : 11, 13, 30, 13 ], [ 10, 39, 26, 39 ], [ -23, 57, -51, 56 ], [ -76, 35, -76, -7 ], [ 61, 16, 61, 40 ], [ 18, -77, 61, -79 ], [ -24, -77, -59, -80 ], [ -69, -37, -86, -38 ], [ 70, -28, 88, -28 ], [ 15, cross14 ? 75 : 84, 58, cross14 ? 77 : 86 ] ]) row(x, z, u, v, 1, 5.5, !1);
    seed = prev;
  }();
  !function() {
    !function() {
      let n = 913;
      const rnd = () => {
        n = Math.imul(n, 1664525) + 1013904223 >>> 0;
        return n / 4294967296;
      };
      const cn = document.createElement("canvas");
      cn.width = 256;
      cn.height = 512;
      const c = cn.getContext("2d");
      c.fillStyle = "#675341";
      c.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 1900; i++) {
        const x = 256 * rnd(), y = 600 * rnd() - 85, q = 9 + 119 * rnd(), t = 64 + Math.round(93 * rnd()), dir = 9 * rnd() - 4.5;
        c.strokeStyle = "rgba(" + t + "," + Math.round(.84 * t) + "," + Math.round(.69 * t) + "," + (.12 + .58 * rnd()) + ")";
        c.lineWidth = 2.54 * rnd() + .4;
        c.beginPath();
        c.moveTo(x, y);
        for (let j = 1; j <= 7; j++) c.lineTo(x + dir * j / 7 + 2.23 * rnd(), y + j * q / 7);
        c.stroke();
      }
      const bark = new T.CanvasTexture(cn);
      bark.colorSpace = T.SRGBColorSpace;
      bark.wrapS = bark.wrapT = T.RepeatWrapping;
      material.bark20 = new T.MeshStandardMaterial({
        map: bark,
        roughness: .97,
        bumpMap: bark,
        bumpScale: .016,
        color: 12429457
      });
      geo.bole20 = new T.CylinderGeometry(.322, .59, 1, 10, 8);
      geo.branch20 = new T.CylinderGeometry(.28, .553, 1, 6);
      const v = geo.bole20.attributes.position;
      for (let i = 0; i < v.count; i++) {
        const t = v.getY(i) + .5, scale = (1 + .37 * Math.max(0, 1 - 8 * t)) * (1 + .066 * Math.sin(5 * Math.atan2(v.getZ(i), v.getX(i)) + 2.4 * t));
        v.setX(i, v.getX(i) * scale + .081 * Math.sin(6.283 * t));
        v.setZ(i, v.getZ(i) * scale + .054 * Math.sin(9.425 * t));
      }
      geo.bole20.computeVertexNormals();
    }();
    let canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    let ctx = canvas.getContext("2d");
    for (let j = 0; j < 147; j++) {
      let a = rand() * Math.PI * 2, d = 57 * Math.sqrt(rand());
      ctx.beginPath();
      ctx.ellipse(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 2 + 2 * rand(), 4 + 5 * rand(), a + .53, 0, 2 * Math.PI);
      ctx.fillStyle = "hsl(" + (49 + 24 * rand()) + ",35%," + (29 + 31 * rand()) + "%)";
      ctx.fill();
    }
    const leafTx = cross14 ? foliageMap33() : new T.CanvasTexture(canvas);
    leafTx.colorSpace = T.SRGBColorSpace;
    cross14 && (material.pineNeedles33 = new T.MeshLambertMaterial({
      map: foliageMap33(!0),
      alphaTest: .29,
      side: T.DoubleSide
    }));
    geo.leaf = new T.PlaneGeometry(1, 1);
    material.leaves = new T.MeshLambertMaterial({
      map: leafTx,
      alphaTest: .277,
      side: T.DoubleSide
    });
    const grove = [ [ cross14 ? -21.6 : -13, 11, 8.7 ], [ 24, 26, 8 ], [ -31, 19, 8.1 ], [ -13, cross14 ? -15 : -9, 8.6 ], [ -25, cross14 ? -19 : -11, 7.7 ], [ -17, -33, 7.9 ], [ -75, -38, 9.2 ], [ 16, -26, 9.7 ], [ cross14 ? 26.2 : 30, -20, 7.6 ], [ 15, -40, 8.4 ], [ 30, -31, 10.4 ], [ 46, -76, 8 ], [ -19, -69, 9 ], [ -14, 50, 9.54 ], [ -22, 69, 9 ], [ 23, 49, 9 ], [ 46, 49, 10.9 ], [ 71, 23, 8 ], [ -58, -36, 9.8 ] ];
    for (let [x, z, h] of grove) {
      tree(x, z, h);
      trunk20(x, z, .416, .416);
    }
    for (let i = 0; i < 3250; i++) {
      let x = 110 * (rand() - .5), z = 123 * (rand() - .5);
      if (!(Math.abs(x) > 3.55 && Math.abs(x) < 19.91 && z > 17.58 && z < 31.67 || (Math.abs(x) < 2.8 || Math.abs(z - 8) < 2.6) && rand() > .23)) {
        dummy.position.set(x, .012, z);
        dummy.rotation.set(.29 * rand(), 6 * rand(), .066);
        submit("pebble", "step", .05 + .148 * rand(), .029 + .046 * rand(), .045 + .072 * rand(), .55 + .83 * rand());
      }
    }
  }();
  finish();
  if (cross14) buildNear23(); else {
    interiors23();
    homes();
    for (let s of [ -1, 1 ]) roof23(12.25 * s, 20.59, 4.738, 3.607, 3.23, 2.698, 14.73, 0, "residence");
    carpentry23(!0);
    wear23();
    finish();
  }
  !function() {
    let g = new T.PlaneGeometry(cross14 ? 1680 : 800, cross14 ? 2180 : 800, 1, 1);
    const v = g.attributes.uv;
    for (let i = 0; i < v.count; i++) v.setXY(i, v.getX(i) * (cross14 ? 300 : 143), v.getY(i) * (cross14 ? 390 : 143));
    tx.earthN.colorSpace = T.NoColorSpace;
    let path = new T.MeshStandardMaterial({
      color: 12363401,
      normalMap: tx.earthN,
      normalScale: new T.Vector2(.88, .88),
      map: tx.earth,
      roughness: .97
    });
    let ao;
    const localFootprints20 = solids.slice();
    updateGround20 = () => {
      const live = new Set(solids);
      ao = function(items20) {
        let a = document.createElement("canvas");
        a.width = a.height = 1536;
        let c = a.getContext("2d");
        c.fillStyle = "#fff";
        c.fillRect(0, 0, 1536, 1536);
        for (let [k, g] of [ [ 11, "#b9b9b9" ], [ 3, "#818181" ] ]) {
          c.shadowBlur = k;
          c.shadowColor = g;
          c.fillStyle = "#777";
          for (let [l, r, b, t] of items20) c.fillRect(768 + 8 * l, 768 + 8 * b, 8 * (r - l), 8 * (t - b));
        }
        c.shadowBlur = 0;
        let ao = new T.CanvasTexture(a);
        ao.flipY = !1;
        return ao;
      }(localFootprints20.filter(x => live.has(x)));
    };
    path.onBeforeCompile = function(p) {
      p.uniforms.ambientField = {
        value: ao
      };
      p.uniforms.baseLight23 = {
        value: tx.baseLight23
      };
      p.uniforms.routes24 = {
        value: tx.routes24
      };
      p.uniforms.field28 = {
        value: tx.field28
      };
      p.uniforms.grit23 = {
        value: tx.gravel23
      };
      p.uniforms.gritN23 = {
        value: tx.gravel23N
      };
      p.vertexShader = "varying vec3 loc;\n" + p.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nloc=(modelMatrix*vec4(transformed,1.)).xyz;");
      p.fragmentShader = "uniform sampler2D ambientField, grit23, gritN23, baseLight23, routes24, field28; varying vec3 loc;\n" + p.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>\n    vec2 pt=loc.xz;\n    float occ=max(smoothstep(87.,94.,max(abs(pt.x),abs(pt.y))),texture2D(ambientField,pt/192.+.5).r);\n    vec2 foot23=(pt-vec2(-21.,4.))/vec2(42.,32.);\n    float c23=smoothstep(0.,.033,min(min(foot23.x,1.-foot23.x),min(foot23.y,1.-foot23.y)));\n    float ao23=texture2D(baseLight23,foot23).r;\n    diffuseColor.rgb*=mix(occ*occ,min(.38+.62*occ,.078+.949*ao23),c23);\n    float axisX=pt.x;\n    float axisZ=pt.y-8.;\n    if(true){\n      axisX-=1.57*smoothstep(0.,40.,-pt.y)-2.84*smoothstep(12.,84.,pt.y);\n      float east=abs(pt.y+8.8+max(pt.x-35.,0.)*.018)+max(-pt.x,0.);\n      float west=abs(pt.y+16.1-.034*pt.x)+max(pt.x,0.)+max(-pt.x-48.,0.);\n      if(${cross14 ? "true" : "false"}){\n       east=abs(pt.y+min(8.8,max(0.,pt.x-7.)*.313)+clamp(pt.x-35.,0.,55.)*.02182)+max(0.,-pt.x);\n       west=abs(pt.y+min(15.58,max(0.,-pt.x-9.5)*.48)-1.58*smoothstep(45.,58.,-pt.x))+max(pt.x,0.);\n      }\n      float crossN=abs(pt.y+54.-min(pt.x,0.)*.072+4.*smoothstep(38.,55.,pt.x));\n      axisZ=min(crossN,min(east,west));\n      axisZ=min(axisZ,abs(pt.x-35.-.015*pt.y)+max(0.,-9.-pt.y)+max(0.,pt.y-59.));\n      axisZ=min(axisZ,abs(pt.x-50.-.019*pt.y)+max(0.,-54.-pt.y)+max(0.,pt.y+9.));\n      if(${cross14 ? "true" : "false"} && (pt.y< -70. || pt.y>74.)){\n       float drift16=(34.1600);\ndrift16+=(-9.4900)*clamp((pt.y-(-534.2900))/(48.4000),0.,1.);\ndrift16+=(-6.6400)*clamp((pt.y-(-485.8900))/(35.1200),0.,1.);\ndrift16+=(-1.9000)*clamp((pt.y-(-450.7700))/(45.5500),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(-405.2200))/(37.9600),0.,1.);\ndrift16+=(-1.8900)*clamp((pt.y-(-367.2600))/(70.2200),0.,1.);\ndrift16+=(-0.4800)*clamp((pt.y-(-297.0400))/(9.0200),0.,1.);\ndrift16+=(-3.3200)*clamp((pt.y-(-288.0200))/(52.6700),0.,1.);\ndrift16+=(-2.8500)*clamp((pt.y-(-235.3500))/(51.2400),0.,1.);\ndrift16+=(-1.8900)*clamp((pt.y-(-184.1100))/(29.4200),0.,1.);\ndrift16+=(-1.9000)*clamp((pt.y-(-154.6900))/(23.7300),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(-130.9600))/(41.7500),0.,1.);\ndrift16+=(0.0000)*clamp((pt.y-(-89.2100))/(35.1200),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(-54.0900))/(37.9600),0.,1.);\ndrift16+=(0.0000)*clamp((pt.y-(-16.1300))/(7.5900),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(-8.5400))/(8.5400),0.,1.);\ndrift16+=(-1.9000)*clamp((pt.y-(0.0000))/(52.2000),0.,1.);\ndrift16+=(-1.9000)*clamp((pt.y-(52.2000))/(29.4100),0.,1.);\ndrift16+=(-0.9500)*clamp((pt.y-(81.6100))/(8.5500),0.,1.);\ndrift16+=(-3.7900)*clamp((pt.y-(90.1600))/(80.6600),0.,1.);\ndrift16+=(-3.8000)*clamp((pt.y-(170.8200))/(53.1400),0.,1.);\naxisX=pt.x-drift16;\naxisZ=100.;\n{float u=(pt.x-(24.6700))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(-485.8900)-u*(-0.0800))+max(-u,0.));}\n{float u=(pt.x-(24.6700))*(1.0000);axisZ=min(axisZ,abs(pt.y-(-485.8900)-u*(0.0860))+max(-u,0.));}\n{float u=(pt.x-(18.0300))*(1.0000);axisZ=min(axisZ,abs(pt.y-(-452.6700)-u*(0.0610))+max(-u,0.));}\n{float u=(pt.x-(15.5600))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(-382.4500)-u*(-0.0520))+max(-u,0.));}\n{float u=(pt.x-(13.2900))*(1.0000);axisZ=min(axisZ,abs(pt.y-(-297.0400)-u*(0.0370))+max(-u,0.));}\n{float u=(pt.x-(12.8100))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(-288.0200)-u*(-0.0470))+max(-u,0.));}\n{float u=(pt.x-(9.4900))*(1.0000);axisZ=min(axisZ,abs(pt.y-(-235.3500)-u*(0.0680))+max(-u,0.));}\n{float u=(pt.x-(6.6400))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(-184.1100)-u*(-0.0370))+max(-u,0.));}\naxisZ=min(axisZ,abs(pt.y+132.)+max(pt.x+198.,0.));\n{float u=(pt.x-(-8.5400))*(-1.0000);axisZ=min(axisZ,abs(pt.y-(170.8200)-u*(-0.0680))+max(-u,0.));}\n{float u=(pt.x-(-8.5400))*(1.0000);axisZ=min(axisZ,abs(pt.y-(170.8200)-u*(0.0570))+max(-u,0.));}\n      }\n    }\n    if(${cross14 ? "true" : "false"}){\n       axisZ=min(axisZ,abs(pt.x+198.)+max(max(-pt.y-132.,pt.y+14.),0.));\n       axisZ=min(axisZ,abs(pt.x+288.)+max(-14.-pt.y,0.));\n       axisZ=min(axisZ,abs(pt.y-130.)+max(max(-pt.x-92.,pt.x+8.),0.));\n    }\n    if(pt.x< -58.&&pt.x> -288.)axisZ=min(axisZ,abs(pt.y+14.));\n    if(pt.x>90.&&pt.x<378.)axisZ=min(axisZ,abs(pt.y+10.));\n    // Compact loess in the centre, coarse material near doorways. No modern pavement.\n    vec2 rockUV23=mat2(.79,.61,-.61,.79)*pt*.674;\n    float coarse=texture2D(map,pt*vec2(.571,.148)).r;\n    float low=texture2D(map,pt*vec2(.09,.075)).r;\n    float pebble23=texture2D(grit23,rockUV23*.38).r;\n    float drift23=clamp((pebble23-.38)*.235+(coarse-.41)*.174,-.094,.094);\n    vec2 gridPt24=(pt+vec2(512.,704.))/1024.;\n    vec3 row24=texture2D(routes24,gridPt24).rgb;\n    float rd24=row24.g*(255./48.);\n    float worn=row24.b;\n    float deltaX=row24.r*(255./49.)+.083*sin(pt.x*.573+pt.y*.265)+.071*sin(pt.y*.971-pt.x*.39)+drift23;\n    float center=1.-smoothstep(rd24-.725,rd24+.41,deltaX+.33*(coarse-.4));\n    float offroad=1.-smoothstep(rd24-.079,rd24+1.09,deltaX+pebble23*.513);\n    float road=center*worn;\n    float track=abs(deltaX-.806);\n    float cut=1.-smoothstep(.017,.134+.173*coarse,track);\n    float groove=1.-smoothstep(.014,.079+.016*low,track);\n    float water=(1.-smoothstep(.215,.54,coarse*.51+low*.49))*road*.42;\n    float lip=smoothstep(.073,.122,track)*(1.-smoothstep(.151,.239,track))*road;\n    float blend=texture2D(map,pt*.57).r;\n    float grime=texture2D(map,pt*.088).r;\n    float edge23=clamp(.068+.36*(1.-center)+.62*(pebble23-.28)+.32*(low-.41),.032,.724);\n    vec3 chips23=texture2D(grit23,rockUV23).rgb;\n    diffuseColor.rgb*=mix(vec3(1.),.29+chips23*1.772,edge23);\n    float trackWear=mix(.65,1.32,clamp(.095+coarse*.649+low*.682,0.,1.));\n    float path24=road*(.196+blend*.126+lip*.124-(.192*cut+.146*groove)*trackWear-.089*water);\n    float clay24=(.801+.09*offroad+.262*(grime-.311)+path24);\n    diffuseColor.rgb*=clay24*mix(vec3(.978,.979,.935),vec3(1.07,1.008,.939),center);\n    diffuseColor.rgb*=1.-.141*(1.-smoothstep(.04,.313,abs(rd24-deltaX)))*worn;\n    vec3 sites28=texture2D(field28,gridPt24+vec2(grime-.4,low-.4)*.0018).rgb;\n    float land28=(1.-center)*smoothstep(.0,.49,sites28.r)*(.45+.65*grime+.15*low);\n    diffuseColor.rgb*=mix(vec3(1.),vec3(.689,.932,.49),clamp(land28*(.44+sites28.r*.54),0.,.90));\n    diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.54,.333),sites28.b*(.86+low*.28));\n    diffuseColor.rgb*=mix(vec3(1.),vec3(1.32,1.129,.813),sites28.g);\n    float margin18=max(max(pt.y-230.,-688.-pt.y),abs(pt.x)-375.-(pt.y-230.)*.051618);\n    float X22=pt.x,Y22=pt.y;\n    float n22=-648.-15.*clamp((X22+334.)/329.,0.,1.)-25.*smoothstep(-8.,12.,X22);\n    float e22=355.+20.*smoothstep(-335.,-309.,Y22)-19.*smoothstep(-212.,-186.,Y22);\n    float w22=-359.-16.*clamp((Y22+610.)/455.,0.,1.);\n    margin18=max(max(Y22-230.,n22-Y22),max(X22-e22,w22-X22));\n    margin18=max(margin18,max((-38.*(X22+334.)-25.*(Y22+648.))/45.49,(-24.*(X22+375.)+25.*(Y22-206.))/34.66));\n    if(pt.y>40.&&pt.x>166.)margin18=length(pt-vec2(166.,40.))-190.;\n    if(margin18>15.){\n       vec2 strip=pt+vec2(.045*pt.y,-.073*pt.x);\n       vec2 band=strip/vec2(13.6,38.);\n       vec2 edge=min(fract(band),1.-fract(band))*vec2(13.6,38.);\n       float crop=fract(sin(dot(floor(band),vec2(14.2,87.17)))*779.23);\n       vec3 farmland=mix(vec3(.52,.86,.39),vec3(1.04,.93,.61),crop);\n       float lane18=min(edge.x,edge.y);\n       float line18=smoothstep(.3,.68,lane18)*smoothstep(15.,19.,margin18);\n       float s18=.88+.11*sin(strip.x*14.)+.12*coarse;\n       diffuseColor.rgb*=mix(vec3(1.),farmland*s18,line18);\n    }\n    float occlusion=clamp(1.0-max(abs(pt.x)-1.2,abs(pt.y)-2.5)*.42,0.,1.);\n    diffuseColor.rgb*=1.-occlusion*.51;\n    diffuseColor.rgb*=.72+.28*smoothstep(0.,1.25,abs(abs(pt.x)-4.33)+step(0.,-pt.y)*.42);\n    `);
    };
    let oldCompile = path.onBeforeCompile;
    path.onBeforeCompile = shader => {
      oldCompile(shader);
      shader.fragmentShader = shader.fragmentShader.replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n    roughnessFactor=mix(.97,.54,clamp(water*(cut+.31),0.,1.));").replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n    vec2 gravelNormal23=texture2D(gritN23,rockUV23).rg*2.-1.;\n    float grade=clamp((abs(deltaX)-.805)*12.,-1.,1.)*(1.-smoothstep(.041,.219,track));\n    float dud=0.25/1024.;\n    vec2 normals24=vec2(texture2D(routes24,gridPt24+vec2(dud,0.)).r-texture2D(routes24,gridPt24-vec2(dud,0.)).r,texture2D(routes24,gridPt24+vec2(0.,dud)).r-texture2D(routes24,gridPt24-vec2(0.,dud)).r);\n    normal=normalize(normal+mat3(viewMatrix)*vec3(-normals24.x*grade*2.7*road+gravelNormal23.x*edge23*.741,0.,-normals24.y*grade*2.7*road-gravelNormal23.y*edge23*.741));\n    ");
    };
    poplar35.shade(path, T);
    cartTracks(path);
    let o = new T.Mesh(g, path);
    o.rotation.x = -Math.PI / 2;
    o.receiveShadow = !0;
    wscene.add(o);
    for (let m = 0; m < 3; m++) {
      let arr = [];
      for (let i = 0; i <= 300; i++) {
        let a = i * Math.PI / 150, r = (cross14 ? 259 : 169) + 23 * m, H = 12 + 9 * m + (7 + 5 * m) * Math.cos(3 * a + .54 * m) + 4 * Math.sin(11 * a + .95 * m) + 2.8 * rand();
        arr.push(Math.sin(a) * r, -2, Math.cos(a) * r, Math.sin(a) * r, H, Math.cos(a) * r);
      }
      let g = new T.BufferGeometry, idx = [];
      for (let j = 0; j < 600; j += 2) idx.push(j, j + 1, j + 2, j + 2, j + 1, j + 3);
      g.setAttribute("position", new T.Float32BufferAttribute(arr, 3));
      g.setIndex(idx);
      const rim = new T.Mesh(g, new T.MeshBasicMaterial({
        color: [ 10982777, 8945262, 7565416 ][m],
        side: T.DoubleSide
      }));
      cross14 && (rim.userData.back16 = !0);
      wscene.add(rim);
    }
    wscene.fog = new T.FogExp2(15785926, .00685);
    const dome = new T.Mesh(new T.SphereGeometry(406, 48, 32), new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: !1,
      uniforms: {
        sunSky: {
          value: new T.Vector3
        },
        sunLine: {
          value: new T.Vector3
        },
        mist: {
          value: tx.mist
        },
        dir: {
          value: sun.position.clone().normalize()
        }
      },
      vertexShader: "varying vec3 p;varying vec2 q; void main(){p=position;q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec3 p;varying vec2 q; uniform sampler2D mist;uniform vec3 dir; uniform vec3 sunSky; uniform vec3 sunLine;\n void main(){\n vec3 v=normalize(p);float h=max(0.,v.y);\n vec3 col=mix(sunLine,sunSky,min(1.,1.29*pow(h,.56)));\n float c=texture2D(mist,vec2(q.x,q.y*2.3)).r;\n col=mix(col,vec3(1.,.948,.836),.56*c*smoothstep(.01,.18,h));\n float s=max(dot(v,dir),0.);\n col+=vec3(1.,.69,.32)*(pow(s,11.)*.28+pow(s,310.)*.8+pow(s,5000.)*2.);\n gl_FragColor=vec4(col,1.);\n #include <colorspace_fragment>\n }"
    }));
    cross14 && (dome.userData.back16 = !0);
    dome.renderOrder = -1;
    wscene.add(dome);
  }();
  finish();
}
