// The witness places the trees west of his house. Only the reported area is
// used here. Anchor, field boundary, tree count and walking line are illustrative.
function createPoplarGrove(config = {}) {
  const sqMetres = 10000 * 2 / 3;
  const skewX = .045, skewZ = .073, det = 1 + skewX * skewZ;
  const width = 68, depth = sqMetres * det / width;
  const halfW = width / 2, halfD = depth / 2;
  const centre = config.centre || [
    (-455.6 + skewX * (152 + halfD)) / det,
    (-152 - halfD - skewZ * 455.6) / det
  ];
  const world = (u, v) => [centre[0] + (u - skewX * v) / det, centre[1] + (v + skewZ * u) / det];
  const local = (x, z) => {
    x -= centre[0]; z -= centre[1];
    return [x + skewX * z, z - skewZ * x];
  };
  const polygon = [world(-halfW, -halfD), world(halfW, -halfD), world(halfW, halfD), world(-halfW, halfD)];
  function rng(n) {
    return () => ((n = (Math.imul(1664525, n) + 1013904223) >>> 0) / 4294967296);
  }
  const rnd = rng(733874);
  const line = v => v * .295 + 3.2 + 2.2 * Math.sin(.081 * v - 1.23) + 1.38 * Math.cos(.135 * v);
  const trail = v => world(line(v), v);
  const bearing = (a, b) => Math.atan2(b[0] - a[0], a[1] - b[1]);
  const bridge = [-392.25, -132];
  const approach = config.approach || [bridge, [-397.86, -133.6], [-400.24, -139.8], [-400.85, -154.85],
    [-401.78, -158.2], [-405.82, -162.23], [-417.6, -169.65], [-424.51, -175.53]];
  const course = [...approach];
  for (let v = halfD; v > -halfD; v -= 2.6) course.push(trail(v));
  course.push(trail(-halfD));
  const distance = (x, z, a, b) => {
    const u = b[0] - a[0], v = b[1] - a[1];
    const f = Math.min(1, Math.max(0, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v || 1)));
    return Math.hypot(x - a[0] - u * f, z - a[1] - v * f);
  };
  // Honour the existing moat, bridge and set-back. Only extend walkable land
  // along the edge of the field. Existing building and tree obstacles still apply.
  function allowed(x, z, bankDistance) {
    if (x > -390 || z > -130 || bankDistance < 15.85) return false;
    const [u, v] = local(x, z);
    if (Math.abs(u) < halfW + 8 && Math.abs(v) < halfD + 7) return true;
    return approach.some((a, i) => distance(x, z, a, course[i + 1]) < 5.2);
  }
  function nameAt(x, z) {
    if (x > -390 || z > -130) return '';
    const [u, v] = local(x, z);
    if (Math.abs(u) < halfW + 8 && Math.abs(v) < halfD + 7) return '十亩杨树林 · 位置示意';
    if (z < -158 && allowed(x, z, 17)) return '去杨树林 · 位置示意';
    return '';
  }
  // Local planting, fully deterministic and independent of the town's random stream.
  const trees = [];
  for (let row = 0; row < 20; row++) {
    for (let column = 0; column < 14; column++) {
      const u = ((column + .5) / 14 - .5) * width + (rnd() - .5) * 2.07 + .37 * Math.cos(.65 * row + column * .2);
      const v = ((row + .5) / 20 - .5) * depth + (rnd() - .5) * 2.01 + .32 * Math.sin(.24 * row + column * .77);
      const gap = Math.abs(u - line(v));
      if (gap < 1.85 || rnd() < .077 || (v < -6 && v > -19 && u < 16 && u > 7 && rnd() < .5)) continue;
      const [x, z] = world(u, v);
      if (trees.some(t => Math.hypot(t.x - x, t.z - z) < 3.35)) continue;
      const scale = .82 + .38 * rnd() + .046 * Math.sin(v / 18);
      trees.push({x, z, u, v, scale, girth: .78 + .41 * rnd(), rotation: rnd() * 6.28318, variant: Math.floor(10 * rnd()), tone: .79 + rnd() * .43});
    }
  }
  const route = [[-371.5, -132], [-378.3, -132], [-388.25, -132], ...approach,
    ...[halfD, 44, 39, 34, 28, 23, 18, 13, 7, 1, -5, -11, -17, -23, -29, -35, -41].map(trail)]
    .map((q, i, all) => {
      const a = bearing(q, all[i + 1] || trail(-halfD));
      if (i === 0) return [...q, a, .081, .6];
      if (i === 3) return [...q, a, .13, .9];
      if (i === 10) return [...q, a, .27, 1.26];
      if (i === 17) return [...q, a + .31, .81, 1.7];
      if (i === 22) return [...q, a, .26, 1.05];
      if (i === all.length - 1) return [...q, a, .146, 1.5];
      return [...q, a, .117, 0];
    });
  route.local24 = true;
  route.poplar = true;
  const stops = [
    ['poplars', '十亩杨树林 · 位置示意', ...trail(30), bearing(trail(30), trail(12)), .24],
    ['poplar-edge', '杨树林南缘 · 位置示意', ...approach.at(-2), bearing(approach.at(-2), trail(30)), .234],
    ['poplar-sky', '仰看杨梢 · 位置示意', ...trail(4), .46, 1.034],
    ['poplar-west', '林外望堡 · 位置示意', ...world(halfW + 3, 32), 2.439, .082]
  ];
  function register({entry, el, go, tour, fgroup, parent, begin}) {
    const group = fgroup('十亩杨树林 · 位置示意');
    group.id = 'poplars35';
    for (const [key, name, ...coords] of stops) {
      const at = entry(key, name, ...coords);
      go(group, key === 'poplars' ? '走进林间' : name.split(' · ')[0], at);
    }
    tour(group, '从下西门走到林间　›', () => begin(route));
    el(group, 'small', '李光回忆“在我们房子西面，种有十亩杨树林子”。此处暂放在村西堡外，原址与林界待核。沿途小径供游览。');
    parent.prepend(group);
  }
  // Contact shade and a narrow earth track are mixed into the existing earth
  // surface, so shadows and fine soil detail run continuously through the grove.
  function shade(path, T) {
    const pts = [...polygon, ...approach];
    const minX = Math.min(...pts.map(q => q[0])) - 5, minZ = Math.min(...pts.map(q => q[1])) - 5;
    const w = Math.max(...pts.map(q => q[0])) + 5 - minX, d = Math.max(...pts.map(q => q[1])) + 5 - minZ;
    const tile = document.createElement('canvas');
    tile.width = 864; tile.height = 1456;
    const c = tile.getContext('2d'), r = rng(52543);
    c.fillStyle = '#000'; c.fillRect(0, 0, tile.width, tile.height);
    c.setTransform(tile.width / w, 0, 0, tile.height / d, -minX * tile.width / w, -minZ * tile.height / d);
    const trace = pts => {c.beginPath();for (const q of pts) c.lineTo(...q)};
    trace(polygon); c.closePath(); c.fillStyle = '#ee0000'; c.fill();
    c.lineJoin = c.lineCap = 'round';
    for (const [size, power] of [[3.5, .13], [1.94, .21], [.75, .34]]) {
      c.strokeStyle = 'rgba(255,0,0,' + power + ')'; c.lineWidth = size; c.stroke();
    }
    for (const q of trees) {
      const a = c.createRadialGradient(q.x, q.z, .11, q.x, q.z, 3.45 * q.scale);
      for (const [offset, opacity] of [[0, 1], [.062, .87], [.21, .41], [.52, .18], [1, 0]])
        a.addColorStop(offset, 'rgba(255,0,255,' + opacity + ')');
      c.fillStyle = a; c.fillRect(q.x - 5, q.z - 5, 10, 10);
    }
    for (const [size, power] of [[2.32, .17], [1.72, .29], [1.13, .6], [.52, .62]]) {
      trace(course); c.lineWidth = size;
      c.strokeStyle = 'rgba(255,255,0,' + power + ')'; c.stroke();
    }
    for (let k = 0; k < 7400; k++) {
      const [x, z] = world((r() - .5) * width, (r() - .5) * depth);
      c.fillStyle = r() > .48 ? '#ba00002e' : '#e756230f';
      c.beginPath(); c.ellipse(x, z, .16 + r() * .48, .21 + r() * .47, r() * 6.28, 0, Math.PI * 2); c.fill();
    }
    const tex = new T.CanvasTexture(tile);
    tex.flipY = false;
    const original = path.onBeforeCompile;
    path.onBeforeCompile = (shader, renderer) => {
      original(shader, renderer);
      shader.uniforms.poplarGround = {value: tex};
      shader.uniforms.poplarTile = {value: new T.Vector4(minX, minZ, w, d)};
      shader.fragmentShader = 'uniform sampler2D poplarGround; uniform vec4 poplarTile;\n' + shader.fragmentShader
        .replace('if(margin18>15.){', 'vec3 bare35=diffuseColor.rgb; if(margin18>15.){')
        .replace('float occlusion=clamp(', '#GROVE#')
        .replace('#GROVE#', [
          'vec2 g35=(pt-poplarTile.xy)/poplarTile.zw;',
          'if(min(g35.x,g35.y)>0.&&max(g35.x,g35.y)<1.){',
          ' vec3 p35=texture2D(poplarGround,g35+vec2(grime-.43,coarse-.54)*.0046).rgb;',
          ' float green35=.5+.192*sin((pt.x+.045*pt.y)*1.1+(pt.y-.073*pt.x)*.56+455.6*1.1+201.18*.56)+.18*sin((pt.y-.073*pt.x+201.18)*.58-(pt.x+.045*pt.y+455.6)*.28)+.104*cos(pt.y*4.1+pt.x*.9);',
          ' vec3 forest35=mix(vec3(.876,.675,.434),vec3(.502,.736,.264),smoothstep(.49,.91,green35+.42*grime));',
          ' forest35=mix(forest35,vec3(1.045,.94,.76),p35.g);',
          ' diffuseColor.rgb=mix(diffuseColor.rgb,bare35*forest35*(1.-p35.b*.78),smoothstep(.03,.89,p35.r));',
          '}',
          'float occlusion=clamp('
        ].join('\n'));
    };
  }
  // A small set of whole trees. Each mesh uses its own branching pattern.
  // Knotted bole, flared roots and tapering lateral branches share one wood atlas.
  const buffer = () => ({positions: [], normals: [], uv: [], colors: [], triangles: []});
  function point(g, x, y, z, nx, ny, nz, u, v, tone) {
    g.positions.push(x, y, z); g.normals.push(nx, ny, nz); g.uv.push(u, v);
    g.colors.push(tone, tone, tone);
  }
  function triStrip(g, k, n) {
    g.triangles.push(k, k+1, k+n, k+n, k+1, k+n+1);
  }
  function card(g, base, heading, elev, spread, len, roll, tile, tone, arch = 0) {
    const x = Math.sin(heading), z = Math.cos(heading);
    const sx = Math.sin(elev), cx = Math.cos(elev), sr = Math.sin(roll), cr = Math.cos(roll);
    const right = [z * cr - x * sx * sr, sr * cx, -x * cr - z * sx * sr];
    const along = [x * cx, sx, z * cx];
    const normal = [right[1] * along[2] - right[2] * along[1], right[2] * along[0] - right[0] * along[2], right[0] * along[1] - right[1] * along[0]];
    const k = g.positions.length / 3, rows = arch ? 2 : 1;
    for (let j = 0; j <= rows; j++) {
      const f = j / rows, reach = (f - .06) * len;
      const rise = Math.sin(f * Math.PI) * arch;
      const brightness = tone * (.80 + .284 * f);
      for (let i = 0; i < 2; i++) {
        const r = (i - .5) * spread;
        point(g, base[0] + reach * along[0] + r * right[0], base[1] + reach * along[1] + r * right[1] + rise,
          base[2] + reach * along[2] + r * right[2], ...normal,
          (tile % 2 + .004 + i * .992) * .5, (1 - (tile >> 1) + .004 + f * .992) * .5, brightness);
      }
      if (j) triStrip(g, k + (j - 1) * 2, 2);
    }
  }
  function woodStem(g, list, n, amount, bark = false) {
    const k0 = g.positions.length / 3;
    let up = 0;
    for (let j = 0; j < list.length; j++) {
      const [x, y, z, rad] = list[j], prev = list[Math.max(0, j - 1)], next = list[Math.min(list.length - 1, j + 1)];
      const dx = next[0]-prev[0], dy = next[1]-prev[1], dz = next[2]-prev[2], span = Math.hypot(dx, dy, dz);
      const norm = Math.hypot(dy, dz) || 1;
      const rx = norm/span, ry = -dx*dy/(norm*span), rz = -dx*dz/(norm*span);
      const ty = dz / norm, tz = -dy / norm;
      up += Math.hypot(x-prev[0], y-prev[1], z-prev[2]) / (bark ? 2.73 : 1.56);
      for (let i = 0; i <= n; i++) {
        const angle = i * Math.PI * 2 / n, co = Math.cos(angle), si = Math.sin(angle);
        const nx = rx*co, ny = ry*co + ty*si, nz = rz*co + tz*si;
        const flare = bark ? 1 + (.036+.168*Math.exp(-5*Math.max(0,y))) * Math.sin(angle*5 + y*.82) + .045 * Math.cos(angle*3 - y*.6) : 1;
        const a = rad * flare;
        const tone = amount * (bark ? .61+.49*Math.min(1, y*.79)+.36*Math.min(1, y*.117) : .93);
        point(g, x+nx*a, y+ny*a, z+nz*a, nx, ny, nz, i/n*(bark ? 1 : .23), up, tone);
        if (j && i < n) triStrip(g, k0 + (j-1)*(n+1)+i, n+1);
      }
    }
  }
  function specimen(index) {
    const r = rng(4711 + index * 3889), wood = buffer(), leaves = buffer();
    const height = 14.6 + r()*2.25, radius = .225 + r()*.066, first = 3.12 + r()*2.09;
    const bendX = (r()-.5)*1.59, bendZ = (r()-.5)*1.62;
    const profile = y => [bendX*y/height+.079*Math.sin(.85*y),y,bendZ*y/height+.062*(1-Math.cos(.96*y)),
      radius*(1-y/height*.965)**.745 * (1+.53*Math.exp(-4.07*Math.max(0,y)))];
    const stack = [-.137,.065,.216,.42,.72,1.62,2.7];
    for (let h=3.64; h<height-.32; h+=1.18) stack.push(h);
    stack.push(height);
    woodStem(wood, stack.map(profile), 16, .841 + r()*.27, true);
    for (let j=0; j<7; j++) {
      const b = j*.898 + r()*.28, l = .435 + r()*.442;
      const root = (f,h,w) => [Math.sin(b)*f*l,h,Math.cos(b)*f*l,w];
      woodStem(wood,[root(.19,.53,.157),root(.39,.17,.131),root(.66,.043,.079),root(1,-.051,.035)],6,.672);
    }
    const spread = 1.53 + r()*.665, count = 17 + (index % 5);
    for (let j=0; j<count; j++) {
      const u = (j + .4*r()) / count;
      const hy = first + u * (height-first-.88), b = j*2.39996+.65*r();
      const [x, y, z, thick] = profile(hy);
      const len = spread * (.65+.36*Math.sin(u*Math.PI)) * (.88+.32*r()) * Math.pow(1.05-u,.27);
      const L = (1.22+2.68*r())*(.94+u*.32)*Math.pow(1.13-u,.49);
      const curl = r()-.5;
      const pos = (f,w) => [x + Math.sin(b+curl*f)*len*f, y+L*f*(.646+.36*f), z+Math.cos(b+curl*f)*len*f, w];
      woodStem(wood, [pos(0,thick*.385),pos(.4,thick*.25),pos(.73,.027),pos(1,.009)], 5, .89);
      for (let k=0; k<4; k++) {
        const f = .29+k*.217+r()*.044;
        const from = pos(f,0), heading = b + curl*f + (k===3 ? 0 : (k%2 ? -.99 : .98)*(.68+.87*r()));
        const out = (.35+.61*r())*(1-.44*u), rise = .49 + r()*.76;
        const twig = [from[0]+Math.sin(heading)*out, from[1]+rise, from[2]+Math.cos(heading)*out];
        woodStem(wood, [[...from.slice(0,3),.024], [...twig,.005]], 4, .91);
        const cr = [.64*from[0]+.36*twig[0],.64*from[1]+.36*twig[1],.64*from[2]+.36*twig[2]];
        const limit = (.788+.333*r())*(1-.24*u), value = .696+.33*r()+.14*u;
        for (let side=0; side<2; side++) {
          const head = heading + (side ? .43 : -.38) + (r()-.5)*.47;
          card(leaves,cr,head,.46+.86*r(),(1.25+.64*r())*limit,(1.48+.77*r())*limit,
            (side ? .68 : -.67) + (r()-.5)*.96,(j+k+side)%3,value,.155);
        }
        if (k===2 || k===0) card(leaves,twig,heading-1.37,.05+.77*r(),.79,.83,r()*.8-.4,3,value);
      }
    }
    for (let j=0; j<7; j++) {
      card(leaves,profile(height-1.5),j*.898,1.18,1.22,1.98,(r()-.5),j%3,1.11,.063);
    }
    // Old branch stubs and occasional lower shoots leave the walking line open.
    for (let j=0; j<3 + (index%3); j++) {
      const b = j*2.4+r()*.84, h = .87+j*.79+.64*r(), [x, y, z, rad] = profile(h);
      const d = rad+.015+.096*r(), tip = [x+d*Math.sin(b), y+.156, z+d*Math.cos(b)];
      woodStem(wood, [[x,y,z,.09],[...tip,.045],[tip[0]+.04*Math.sin(b),tip[1]+.028,tip[2]+.04*Math.cos(b),.003]],7,.66);
      if (j%7===index%7) {
        card(leaves,tip,b,1.065,.706,.844,.5,3,.94,.087);
        card(leaves,tip,b+.93,.52,.62,.722,-.38,3,.88,.036);
      }
    }
    return {wood, leaves};
  }
  function understory(ix, iz) {
    const r = rng(218722 + ix * 377 + iz * 10771), flowers = buffer(), litter = buffer();
    const x0 = (ix/5 - .5) * width, z0 = (iz/7 - .5) * depth;
    const centreTile = world(x0 + width / 10, z0 + depth / 14);
    for (let k = 0; k < 2048; k++) {
      const u = x0 + r()*width/5, v = z0 + r()*depth/7;
      const [x,z] = world(u,v);
      const gap = Math.abs(u-line(v)), edge = Math.min(halfW-Math.abs(u),halfD-Math.abs(v));
      const wave = .5 + .192*Math.sin(u*1.1+v*.56)+.18*Math.sin(.58*v-u*.28)+.103*Math.cos(4.1*v+u*.9);
      if (gap > .76 + .48*r() && r() < (edge < 3 ? .86 : Math.max(.055,1.73*wave-.318))) {
        const h = (.115+.39*wave) * (.43+.85*r()) * (edge<3 ? 1.24 : 1);
        const tile = r()<.33 ? 1 : r()<.37 ? 0 : 2;
        const angle = r()*Math.PI,br = .61+.52*r();
        card(flowers, [x,-.016,z], angle, 1.36,h*1.53,h*1.31,0,tile,br);
        card(flowers, [x,-.016,z], angle+1.39, 1.45,h*1.51,h*1.23,0,tile,br);
      } else if (r() < (gap < .54 ? .064 : .292)) {
        const size = .398+r()*.35;
        card(litter,[x,.014+r()*.005,z],r()*6.28,0,size,size,0,3,.68+r()*.35);
      }
    }
    return {flowers,litter,centre:centreTile};
  }
  function geometry(T,b) {
    const g = new T.BufferGeometry();
    const attr = (key,data,n) => g.setAttribute(key,new T.Float32BufferAttribute(data,n));
    attr('position',b.positions,3); attr('normal',b.normals,3);
    attr('color',b.colors,3); attr('uv',b.uv,2);
    g.setIndex(b.triangles);
    g.computeBoundingSphere();
    return g;
  }
  const meadow = [];
  let group;
  function build(T, scene, tx, wind, sway) {
    const bole = new T.MeshStandardMaterial({map:tx.poplarBark,normalMap:tx.poplarBarkN,
      normalScale:new T.Vector2(.64,.64),roughness:.97,vertexColors:true});
    const foliage = new T.MeshLambertMaterial({map:tx.poplarLeaf,alphaTest:.378,vertexColors:true,
      side:T.DoubleSide,emissive:0x172006});
    const grass = new T.MeshLambertMaterial({map:tx.poplarMeadow,alphaTest:.355,vertexColors:true,side:T.DoubleSide});
    const litter = grass.clone();
    const depth = (m,mode) => {
      const d = new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,
        alphaTest:m.alphaTest,map:m.alphaTest?m.map:null,side:T.DoubleSide});
      sway(m,mode);sway(d,mode);return d;
    };
    const boleDepth = depth(bole,'branch'), leafDepth = depth(foliage,'crown');
    sway(grass,'reed');
    group = new T.Group();
    group.name = '十亩杨树林 · 村西示意 · 原址待核';
    scene.add(group);
    const tr = new T.Object3D(), col = new T.Color();
    for (let variant=0; variant<10; variant++) {
      const set = trees.filter(q => q.variant === variant), model = specimen(variant);
      if (!set.length) continue;
      for (const [name,mesh,mat,d] of [['杨树干',model.wood,bole,boleDepth],['杨树叶',model.leaves,foliage,leafDepth]]) {
        const obj = new T.InstancedMesh(geometry(T,mesh),mat,set.length);
        obj.name = name + ' ' + variant;
        obj.customDepthMaterial = d;
        obj.castShadow = obj.receiveShadow = true;
        set.forEach((q,i) => {
          tr.position.set(q.x,0,q.z);
          tr.rotation.set(0,q.rotation,0);
          tr.scale.set(q.girth,q.scale,q.girth);tr.updateMatrix();
          obj.setMatrixAt(i,tr.matrix);
          obj.setColorAt(i,col.setRGB(q.tone,.96+.33*(q.tone-.89),.88+.26*q.tone));
        });
        obj.computeBoundingSphere();group.add(obj);
        if (mat === foliage) wind.casters.push(obj);
      }
    }
    for (let i=0; i<5; i++) for (let j=0; j<7; j++) {
      const b = understory(i,j), tile = new T.Group();
      for (const [g,m] of [[b.flowers,grass],[b.litter,litter]]) {
        const obj = new T.Mesh(geometry(T,g),m);
        obj.receiveShadow = true;tile.add(obj);
      }
      tile.name = '林下草叶 '+i+'·'+j;
      group.add(tile);meadow.push({tile,xy:b.centre});
    }
  }
  function view(x,z,h,zoom) {
    if (!group) return;
    group.visible = h > 125 || Math.hypot(x-centre[0],z-centre[1]) < 359;
    if (!group.visible) return;
    for (const {tile,xy} of meadow) {
      const d = Math.hypot(x-xy[0],z-xy[1],h);
      tile.visible = d < Math.min(112,85*zoom);
      tile.children[1].visible = d < Math.min(72,49*zoom);
    }
  }
  function footprint(solid) {
    for (const t of trees) solid(t.x,t.z,.653*t.girth,.653*t.girth);
  }
  return {centre,polygon,sqMetres,trees,route,stops,world,trail,allowed,nameAt,register,build,view,shade,footprint,specimen,understory};
}
