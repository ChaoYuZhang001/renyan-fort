const homes34 = {
  all: [],
  gates: [],
  ignored: [],
  raw: [],
  blocked: [],
  marks: [],
  plot: -1,
  rows: [],
  empty: 0
};

function recordHome34(x, z, w, d, h, a, mat, wood, kind, u, W, roll, ob) {
  const c = Math.cos(a), s = Math.sin(a);
  const q = {
    x: x,
    z: z,
    w: w,
    d: d,
    h: h,
    a: a,
    mat: mat,
    wood: wood,
    kind: kind,
    u: u,
    W: W,
    roll: roll,
    id: homes34.all.length,
    plot: "street" === kind ? -1 : homes34.plot,
    c: c,
    s: s,
    ob: ob
  };
  homes34.all.push(q);
  return q;
}

function rel34(o, u, v) {
  return [ o.x + o.c * u + o.s * v, o.z + o.c * v - o.s * u ];
}

function local34(o, x, z) {
  return [ (x - o.x) * o.c - (z - o.z) * o.s, (z - o.z) * o.c + (x - o.x) * o.s ];
}

const doors34 = {
  showcase: [],
  flag: null,
  all: new Map,
  near: null,
  moving: new Set,
  changed: 0,
  scale: new Map
};

function metric34(ob) {
  if (!ob.isInstancedMesh || "box" !== ob.userData.sourceGeo) return;
  const name = ob.userData.sourceName, wood = /post23|raw23|lac|beam|boards|pine|cedar|pale|bar|rust/.test(name);
  if (!wood && !/loess|old|masonry|stone|plinth|step|lime|ochre/.test(name)) return;
  const cache = doors34.scale, orig = ob.material;
  if (cache.has(orig)) {
    ob.material = cache.get(orig);
    return;
  }
  const mat = orig.clone(), fn = orig.onBeforeCompile, prior = orig.customProgramCacheKey();
  mat.customProgramCacheKey = () => prior + "-realuv34-" + wood;
  mat.onBeforeCompile = function(s, r) {
    fn.call(this, s, r);
    s.vertexShader = s.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_INSTANCING\nvec3 size34=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));\nvec3 local34=position*size34; vec3 face34=abs(normal);\nvec2 UV34=vec2(face34.x>.5?local34.z:local34.x,face34.y>.5?local34.z:local34.y); \n" + (wood ? "vec2 side34=vec2(face34.x>.5?size34.z:size34.x,face34.y>.5?size34.z:size34.y); if(side34.x>side34.y) UV34=UV34.yx; UV34/=vec2(.57,1.97); UV34+=sin(instanceMatrix[3].xz*41.2)*.21;\n" : "vec3 w34=(instanceMatrix*vec4(position,1.)).xyz;vec3 n34=abs(normalize(mat3(instanceMatrix)*normal));UV34=vec2(n34.x>.707?w34.z:w34.x,n34.y>.707?w34.z:w34.y)/vec2(2.24,1.44);\n") + "#ifdef USE_MAP\n vMapUv=UV34;\n#endif\n#ifdef USE_NORMALMAP\n vNormalMapUv=UV34;\n#endif\n#ifdef USE_BUMPMAP\n vBumpMapUv=UV34;\n#endif\n#endif");
  };
  cache.set(orig, mat);
  ob.material = mat;
}

function featureDoor34(id, x, z, a, pin, offset, kind, title) {
  if (!cross14) return null;
  const q = {
    id: 2e4 + id,
    kind: kind,
    title: title,
    x: x,
    z: z,
    a: a,
    c: Math.cos(a),
    s: Math.sin(a),
    d: 0,
    u: 0,
    w: 2 * pin + .74,
    W: 2 * pin + .29,
    pin: pin,
    offset: offset,
    special: !0
  };
  doors34.showcase.push(q);
  return q;
}

function prepare34(...ids) {
  for (const id of ids) {
    const pair = doors34.all.get(id);
    if (pair && pair.target) {
      pair.target = 0;
      doors34.moving.add(pair);
    }
  }
}

function hinge34(batch, i, record) {
  const [mat, tint, [q, g]] = record;
  let pair = doors34.all.get(q.id);
  if (!pair) {
    pair = {
      q: q,
      boards: [],
      progress: 0,
      target: 0,
      closed: !1
    };
    doors34.all.set(q.id, pair);
  }
  pair.boards.push({
    batch: batch,
    i: i,
    g: g,
    mat: mat
  });
}

function rotate34(pair, u) {
  const q = pair.q, e = .5 * q.d, A = .5 * q.W;
  const spin = new T.Matrix4, a = new T.Matrix4, b = new T.Matrix4;
  for (let side of [ -1, 1 ]) {
    const [x, z] = rel34(q, q.u + side * (q.pin ?? A - .145), e + (q.offset ?? -.063));
    const pivot = a.makeTranslation(x, 0, z);
    // Open doors sit a few degrees off the jamb. At full closure the two
    // leaves still meet on the centreline. The central route stays clear.
    const rest=q.ajar?.[side>0?1:0]||0;
    const turn = spin.makeRotationY(side * (u+(1-u)*rest) * Math.PI * .5);
    pivot.multiply(turn).multiply(turn.makeTranslation(-x, 0, -z));
    for (const rec of pair.boards) if (rec.g === side) {
      b.multiplyMatrices(pivot, rec.mat);
      rec.batch.setMatrixAt(rec.i, b);
      rec.batch.instanceMatrix.needsUpdate = !0;
    }
  }
}

function moveDoor34(q = doors34.near) {
  if (!q) return;
  const pair = doors34.all.get(q.id);
  if (!pair) return;
  const [u, v] = local34(q, px, pz);
  if (0 === pair.target && v < .5 * q.d + .331 && v > .5 * q.d - .5 * q.W - .226 && Math.abs(u - q.u) < .5 * q.W + .202) {
    tell("往后退一步，给门扇留些地方");
    return !1;
  }
  pair.target = 1 - pair.target;
  pair.target && (pair.closed = !0);
  doors34.moving.add(pair);
  stopAuto();
  dirty = !0;
  showDoor34();
  return !0;
}

function animateDoors34(dt) {
  if (doors34.moving.size) {
    for (const v of doors34.moving) {
      v.progress += clamp(v.target - v.progress, 1.419 * -dt, 1.419 * dt);
      rotate34(v, v.progress * v.progress * (3 - 2 * v.progress));
      if (Math.abs(v.target - v.progress) < .001) {
        v.closed = 1 === v.target;
        doors34.moving.delete(v);
      }
    }
    sun.shadow && (sun.shadow.needsUpdate = !0);
    renderer.shadowMap && (renderer.shadowMap.needsUpdate = !0);
    dirty = !0;
  }
}

function showDoor34() {
  const b = $("houseDoor34");
  if (!b) return;
  let near, best = 1 / 0;
  if (!inPhoto && ph < .03 && !walkingAuto) for (let q of homes34.buckets?.get(197 * Math.floor(px / 10) + Math.floor(pz / 10)) || []) {
    const [u, v] = local34(q, px, pz);
    const d = Math.hypot(u - q.u, v - .5 * q.d);
    const [X, Z] = rel34(q, q.u, .5 * q.d);
    if (!(d > 1.04 && (X - px) * Math.sin(yaw) - (Z - pz) * Math.cos(yaw) < .46 * d || d > 2.38 || Math.abs(u - q.u) > .5 * q.W + .772 || d >= best)) {
      best = d;
      near = q;
    }
  }
  doors34.near = near;
  b.hidden = !near;
  if (near) {
    const pair = doors34.all.get(near.id);
    const txt = (pair?.target ? "打开" : "合上") + (near.title || ("gate" === near.kind ? "院门" : "wing" === near.kind ? "厢房门" : "main" === near.kind ? "正房门" : "木门")) + (coarse ? "" : "  G");
    b.textContent !== txt && (b.textContent = txt);
    b.setAttribute("aria-expanded", String(0 === pair?.target));
  }
}

const finder34 = {
  items: [],
  sel: null,
  route: null,
  extent: 0,
  home: null
};

function nameDoor34(q) {
  return q.title || {
    gate: "院门",
    street: "沿街房门",
    main: "正房门",
    wing: "厢房门"
  }[q.kind];
}

function compass34(dx, dz) {
  return [ "北", "东北", "东", "东南", "南", "西南", "西", "西北" ][(Math.round(4 * Math.atan2(dx, -dz) / Math.PI) + 8) % 8];
}

function front34(q) {
  return rel34(q, q.u, .5 * q.d);
}

function tryPath34(start, end, grid, side, cap) {
  const X = start[0], Z = start[1], U = end[0], V = end[1];
  if (Math.hypot(X - U, Z - V) > 39) return null;
  const insideRadius = inside22(X, Z) ? Math.max(0, closest22(X, Z).d - 14) : 0;
  const free = (x, z) => !!clear23(x, z) && (Math.abs(x - X) + Math.abs(z - Z) < insideRadius || 0 === elevation(x, z, 0) && allow18(x, z, 0));
  if (!free(X, Z) || !free(U, V)) return null;
  const clearLine = (x, z, u, v, margin = 0) => {
    const d = Math.hypot(u - x, v - z), n = 1 + Math.floor(d / .067), dx = (u - x) / n, dz = (v - z) / n;
    const a = margin * (u - x) / (d || 1), b = margin * (v - z) / (d || 1);
    for (let i = 0; i <= n; i++) {
      const px1 = x + i * dx, pz1 = z + i * dz;
      if (!passes(px1, pz1, 0) || 0 !== elevation(px1, pz1, 0) || margin && (!clear23(px1 - b, pz1 + a) || !clear23(px1 + b, pz1 - a))) return !1;
    }
    return !0;
  };
  if (clearLine(X, Z, U, V)) return [ [ X, Z ], [ U, V ] ];
  const N = 2 * side + 1, len = N * N, center = side * (N + 1);
  const seen = new Uint8Array(len), cost = new Float32Array(len), from = new Int32Array(len);
  const px1 = i => X + (i % N - side) * grid, pz1 = i => Z + (Math.floor(i / N) - side) * grid;
  const ok = i => {
    if (i < 0 || i >= len) return !1;
    seen[i] || (seen[i] = free(px1(i), pz1(i)) ? 1 : 2);
    return 2 !== seen[i];
  };
  const heap = [], push = (i, score) => {
    let k = heap.length;
    for (;k > 0; ) {
      const j = k - 1 >> 1;
      if (heap[j][1] <= score) break;
      heap[k] = heap[j];
      k = j;
    }
    heap[k] = [ i, score ];
  };
  const pop = () => {
    const first = heap[0][0], last = heap.pop();
    if (heap.length) {
      let j = 0;
      for (;2 * j + 1 < heap.length; ) {
        let a = 2 * j + 1;
        a + 1 < heap.length && heap[a + 1][1] < heap[a][1] && a++;
        if (last[1] <= heap[a][1]) break;
        heap[j] = heap[a];
        j = a;
      }
      heap[j] = last;
    }
    return first;
  };
  const offsets = [ [ 1, 0 ], [ -1, 0 ], [ 0, 1 ], [ 0, -1 ], [ 1, 1 ], [ -1, -1 ], [ -1, 1 ], [ 1, -1 ] ];
  push(center, 0);
  let limit = cap;
  for (;heap.length && limit > 0; ) {
    let i = pop();
    if (3 === seen[i]) continue;
    seen[i] = 3;
    limit--;
    const x = px1(i), z = pz1(i);
    if (Math.hypot(x - U, z - V) < .48 && clearLine(x, z, U, V)) {
      const path = [ [ U, V ] ];
      for (let at = i; at; at = from[at]) path.push([ px1(at), pz1(at) ]);
      path.reverse();
      let p = 0, result = [ path[0] ];
      for (;p < path.length - 1; ) {
        let k = p + 1, step = 1;
        for (;k + step < path.length && clearLine(...path[p], ...path[k + step], .075); ) {
          k += step;
          step *= 2;
        }
        for (;step > 1; ) {
          step >>= 1;
          k + step < path.length && clearLine(...path[p], ...path[k + step], .075) && (k += step);
        }
        if (k === p + 1 && !clearLine(...path[p], ...path[k])) return null;
        result.push(path[k]);
        p = k;
      }
      return result;
    }
    if (!(i < N || i >= len - N || i % N === 0 || i % N === N - 1)) for (const [dx, dz] of offsets) {
      const j = i + dx + dz * N;
      if (3 === seen[j] || !ok(j) || dx * dz && (!ok(i + dx) || !ok(i + dz * N))) continue;
      const u = px1(j), v = pz1(j);
      if (!clear23(.5 * (x + u), .5 * (z + v))) continue;
      const d = cost[i] + grid * (dx * dz ? Math.SQRT2 : 1);
      if (cost[j] && cost[j] <= d + 1e-4) continue;
      const newCost = d + (ok(j + 1) && ok(j - 1) && ok(j + N) && ok(j - N) ? 0 : .126);
      if (!(cost[j] && cost[j] <= newCost + 1e-4)) {
        from[j] = i;
        cost[j] = newCost;
        push(j, newCost + 1.042 * Math.hypot(u - U, v - V));
      }
    }
  }
  return null;
}

function selectDoor34(item) {
  const s = finder34, q = item.q;
  s.sel = item;
  const position = s.end = function(q) {
    const [X, Z] = front34(q);
    const [u, v] = local34(q, px, pz);
    let side = q.d > 0 && Math.abs(u) < q.w / 2 && Math.abs(v) < q.d / 2 || ("gate" === q.kind || q.special) && v < 0 && Math.abs(u) < q.w / 2 + 2 && v > -4 ? -1 : 1;
    const stop = (r, t) => {
      const [x, z] = rel34(q, q.u, q.d / 2 + r * t);
      return passes(x, z, 0) && 0 === elevation(x, z, 0) ? [ x, z, -q.a + (r < 0 ? Math.PI : 0), -.155 ] : null;
    };
    for (const r of [ side, -side ]) for (const t of r > 0 ? [ 1.77, 1.465, 1.12, 1.01 ] : [ 1.73, 1.571, 1.36, 1.228 ]) {
      const ans = stop(r, t);
      if (ans) return ans;
    }
    return null;
  }(q);
  const ground = ph < .01 && !onTower && !inPhoto;
  s.route = ground && position ? tryPath34(start = [ px, pz ], end = position, .25, 169, 28e3) || tryPath34(start, end, .49, 345, 215e3) : null;
  var start, end;
  let travel = 0;
  if (s.route) for (let j = 1; j < s.route.length; j++) travel += Math.hypot(s.route[j][0] - s.route[j - 1][0], s.route[j][1] - s.route[j - 1][1]);
  nameDoor34(q);
  const closed = 1 === doors34.all.get(q.id).target;
  const gateId = q.special ? q.id < 20009 ? 1e4 + q.id - 2e4 : q.id - 2 : 1e4 + q.plot;
  const gate = "gate" !== q.kind && "street" !== q.kind && s.items.find(k => k.q.id === gateId);
  const a = $("also34");
  a.hidden = !gate;
  if (gate) {
    a.textContent = doors34.all.get(gateId).target ? "看这户院门（已合上）" : "看这户院门";
    a.onclick = () => selectDoor34(gate);
  }
  let info = "门朝" + compass34(q.s, q.c) + "，目前" + (closed ? "合上" : "敞开") + "。";
  s.route ? info += travel < .55 ? "就在跟前。" : "沿线走约 " + Math.ceil(travel) + " 米。" : info += ground ? "附近未找到通路，可直接定位。" : "下到街面可步行带路。";
  $("where34").textContent = info;
  $("pick34").value = q.id;
  $("walkDoor34").disabled = !s.route;
  $("locate34").disabled = !position;
  s.dist = travel;
  drawDoors34();
}

function drawDoors34() {
  const s = finder34, c = $("diagram34");
  if (!s.sel || !c.clientWidth) return;
  const w = c.clientWidth, h = c.clientHeight, res = Math.min(3, Math.max(devicePixelRatio, 2));
  c.width = Math.round(w * res);
  c.height = Math.round(h * res);
  const ctx = c.getContext("2d");
  ctx.scale(res, res);
  const t = s.sel, pts = [ [ px, pz ], [ t.x, t.z ], ...s.route || [] ];
  if (t.q.d > 0) for (const v of [ -.5, .5 ]) for (const u of [ -.5, .5 ]) pts.push(rel34(t.q, t.q.w * u, t.q.d * v));
  const xs = pts.map(p => p[0]), zs = pts.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const cx = .5 * (x0 + x1), cz = .5 * (z0 + z1);
  const k = Math.min((w - 52) / Math.max(21, x1 - x0 + 2), (h - 58) / Math.max(19, z1 - z0 + 2));
  const xy = s.fromWorld = (x, z) => [ w / 2 + k * (x - cx), h / 2 + k * (z - cz) ];
  const box = (x, z, a, width, depth, fill, edge, lw = 1) => {
    ctx.save();
    ctx.translate(...xy(x, z));
    ctx.rotate(-a);
    ctx.fillStyle = fill;
    ctx.fillRect(-width * k / 2, -depth * k / 2, width * k, depth * k);
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = lw;
      ctx.strokeRect(-width * k / 2, -depth * k / 2, width * k, depth * k);
    }
    ctx.restore();
  };
  const ink = "#413d34";
  ctx.fillStyle = "#f9f6ed";
  ctx.fillRect(0, 0, w, h);
  const r = w / (2 * k), b = h / (2 * k);
  const rects = new Set;
  for (let u = Math.floor((cx - r) / 9); u <= Math.floor((cx + r) / 9); u++) for (let v = Math.floor((cz - b) / 9); v <= Math.floor((cz + b) / 9); v++) for (const q of hitGrid23.get(500 * u + v) || []) rects.add(q);
  for (const q of rects) q.leaf25 && open25 || (4 === q.length ? box((q[0] + q[1]) / 2, (q[2] + q[3]) / 2, 0, q[1] - q[0], q[3] - q[2], "#aa9d85") : box(q[0], q[1], Math.atan2(q[3], q[2]), Math.max(.065, 2 * q[4] - .31), Math.max(.065, 2 * q[5] - .31), "#aa9d85"));
  for (const it of s.all) {
    const q = it.q;
    if (!(0 === q.d || Math.abs(q.x - cx) > r + q.w + q.d || Math.abs(q.z - cz) > b + q.w + q.d)) {
      box(q.x, q.z, q.a, q.w - .19, q.d - .19, t === it ? "#efcfab" : "#e1d8c5", t === it ? "#9f5334" : "#8e8069", t === it ? 1.35 : 1);
      if (Math.min(q.w, q.d) * k > 31) {
        const word = "street" === q.kind ? "沿街房" : "wing" === q.kind ? "厢房" : "正房";
        ctx.save();
        ctx.translate(...xy(q.x, q.z));
        ctx.rotate(Math.abs(q.s) > .82 ? Math.PI / 2 : 0);
        ctx.fillStyle = t === it ? "#6a2b19" : "#605642";
        ctx.font = '12px "Microsoft YaHei",sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(word, 0, 4);
        ctx.restore();
      }
    }
  }
  if (s.route) {
    ctx.beginPath();
    for (const [i, p] of s.route.entries()) ctx[i ? "lineTo" : "moveTo"](...xy(...p));
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.lineWidth = 5.2;
    ctx.strokeStyle = "#f9f6ed";
    ctx.stroke();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = "#11615e";
    ctx.setLineDash([ 4, 4 ]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  s.pins = [];
  for (const it of [ ...s.items.filter(a => a !== t), t ]) {
    const q = it.q, [x, z] = xy(it.x, it.z);
    const active = it === t;
    if (k < 5 && !active && it.d > 10) continue;
    s.pins.push(it);
    ctx.save();
    ctx.translate(x, z);
    ctx.rotate(-q.a);
    const gate = "gate" === q.kind;
    const len = Math.max(gate ? 14 : 10, Math.min(25, q.W * k * .91));
    ctx.fillStyle = active ? "#ae4528" : gate ? "#744826" : "#655e50";
    ctx.strokeStyle = "#f9f6ed";
    ctx.lineWidth = 1.45;
    ctx.fillRect(-len / 2, -3.5, len, 7);
    ctx.strokeRect(-len / 2, -3.5, len, 7);
    ctx.beginPath();
    ctx.moveTo(-4, 3);
    ctx.lineTo(4, 3);
    ctx.lineTo(0, 8);
    ctx.closePath();
    ctx.fill();
    if (active) {
      ctx.beginPath();
      ctx.arc(0, 0, len / 2 + 4.6, 0, 2 * Math.PI);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#ae4528";
      ctx.stroke();
    }
    ctx.restore();
  }
  const [x, z] = xy(px, pz);
  ctx.save();
  ctx.translate(x, z);
  ctx.rotate(yaw);
  ctx.fillStyle = "#11615e26";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 31, -2.16, -.98);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#11615e";
  ctx.strokeStyle = "#f9f6ed";
  ctx.lineWidth = 1.65;
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(7, 7);
  ctx.lineTo(0, 4);
  ctx.lineTo(-7, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#fffdf3e8";
  ctx.fillRect(w - 39, 6, 32, 45);
  ctx.font = 'bold 12px "Microsoft YaHei",sans-serif';
  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.fillText("北", w - 23, 21);
  ctx.beginPath();
  ctx.moveTo(w - 23, 25);
  ctx.lineTo(w - 17, 44);
  ctx.lineTo(w - 23, 40);
  ctx.lineTo(w - 29, 44);
  ctx.closePath();
  ctx.fill();
  const m = k > 16 ? 2 : k < 5 ? 10 : 5, L = m * k;
  ctx.fillStyle = "#fffdf3ed";
  ctx.fillRect(6, h - 32, L + 54, 26);
  ctx.lineWidth = 1.35;
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.moveTo(13, h - 22);
  ctx.lineTo(13, h - 16);
  ctx.lineTo(13 + L, h - 16);
  ctx.lineTo(13 + L, h - 22);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = '11px "Microsoft YaHei",sans-serif';
  ctx.textAlign = "left";
  ctx.fillText(m + " 米", 20 + L, h - 14);
}

function openFinder34(demo = !1) {
  if (!window.ready || inPhoto || !doors34.all.size) return;
  $("jump").open && $("jump").close();
  const s = finder34;
  openPane("finder34");
  showDoor34();
  !function() {
    const all = [ ...doors34.all.values() ].map(({q: q}) => {
      const [x, z] = front34(q), dx = x - px, dz = z - pz;
      const [u, v] = local34(q, px, pz);
      const along = dx * Math.sin(yaw) - dz * Math.cos(yaw), across = dx * Math.cos(yaw) + dz * Math.sin(yaw);
      const d = Math.hypot(dx, dz);
      let rank = 1 / 0;
      const du = Math.sin(yaw + q.a), dv = -Math.cos(yaw + q.a);
      if (q.d > 0) {
        let enter = 0, exit = 20;
        for (const [t, g, h] of [ [ u, du, q.w / 2 ], [ v, dv, q.d / 2 ] ]) {
          if (Math.abs(g) < 1e-6) {
            Math.abs(t) > h && (exit = -1);
            continue;
          }
          const lo = (-h - t) / g, hi = (h - t) / g;
          enter = Math.max(enter, Math.min(lo, hi));
          exit = Math.min(exit, Math.max(lo, hi));
        }
        enter <= exit && (rank = enter);
      } else along >= 0 && Math.abs(across) < q.W / 2 + .46 && d < 14 && (rank = along);
      q === doors34.near && (rank = -1);
      return {
        q: q,
        x: x,
        z: z,
        d: d,
        rank: rank,
        dir: compass34(dx, dz)
      };
    });
    all.sort((a, b) => a.d - b.d);
    const near = all.filter(r => r.d < 32);
    near.length || near.push(all[0]);
    const aim = near.reduce((a, b) => a.rank <= b.rank ? a : b);
    const s = finder34;
    s.all = all;
    s.items = near;
    s.sel = aim;
    s.home = aim;
  }();
  const menu = $("pick34");
  menu.replaceChildren();
  const names = new Map;
  for (const it of s.items) {
    const desc = nameDoor34(it.q) + " · " + (it.d < .5 ? "身旁" : it.dir + " " + Math.round(it.d) + " 米");
    const seen = (names.get(desc) || 0) + 1;
    names.set(desc, seen);
    const text = desc + (seen > 1 ? " (" + seen + ")" : "") + (s.home === it && it.rank < 1 / 0 ? "　眼前" : "");
    menu.add(new Option(text, it.q.id));
  }
  selectDoor34(demo && s.items.find(k => k.q === homes34.example?.room) || s.sel);
}

function startFind34(walk) {
  const s = finder34;
  if (!s.end || walk && !s.route) return;
  const q = s.sel.q;
  $("finder34").close();
  stopAuto();
  resetKeys();
  document.body.classList.remove("clean");
  wind33.zoom = 1;
  $("scale33") && ($("scale33").textContent = "1×");
  zoomed14 = !1;
  tilt = Math.min(.38, Math.max(-.39, tilt));
  bob = 0;
  if (walk) {
    route = s.route.slice();
    route.door = q;
    route.head = s.end[2];
    way = 1;
    hold = 0;
    stuck = 0;
    walkingAuto = !0;
    $("start").textContent = "停下自由走";
    $("hint").style.opacity = 0;
    tell("去" + nameDoor34(q) + " · 可随时停下");
  } else {
    const a = [ nameDoor34(q) + " · 门前", ...s.end ];
    void 0 === s.stop ? s.stop = stops.push(a) - 1 : stops[s.stop] = a;
    jumpTo(s.stop);
  }
  dirty = !0;
  spot();
}
