let onTower = !1, timeIndex = 1;

const inPhoto = !1;

let lastStreet = null, lastSpotIndex = 0, lastLabel = "";

const footY = cross14 ? 4.012 : 6.99;

const phases = [ [ "晨光", 49, 30, 31, 16766368, 4.48, 15523791, 12423794, 1.94, 15654091, .0095, [ .29, .46, .67 ], [ 1, .755, .49 ] ], [ "午后", -57, 49, 40, 16770493, 4.28, 13361147, 11902081, 1.87, 15785926, .00685, [ .152, .334, .57 ], [ .98, .816, .619 ] ], [ "斜阳", -54, 13, 53, 16755050, 5.98, 11913454, 12355698, 1.39, 15578508, .0091, [ .201, .266, .432 ], [ 1, .535, .268 ] ] ];

// Late October, local solar time. World X faces east and +Z faces south.
const latitude49=37.26*Math.PI/180;
const hours49=[8,13+40/60,16.5];
const declination49=-12*Math.PI/180;
for(const [i,t]of hours49.entries()){
  const ha=(t-12)*Math.PI/12;
  const p=phases[i];
  const sd=Math.sin(declination49),cd=Math.cos(declination49),sl=Math.sin(latitude49),cl=Math.cos(latitude49);
  p[1]=-82*cd*Math.sin(ha);
  p[2]=82*(sl*sd+cl*cd*Math.cos(ha));
  p[3]=82*(sl*cd*Math.cos(ha)-cl*sd);
  p[5]=[4.08,4.48,4.51][i];
  // In the unshadowed mobile setting retain warm return light on south facades.
  p[8]=[1.72,1.87,quality.name==="low"?1.835:1.54][i];
  if(i===2){
    p[5]=quality.name==="low"?5.86:5.12;
    p[6]=0xd4d5df;
    p[7]=0xf1ba85;
  }
  p[10]=[.0068,.0059,.00754][i];
}
function daylight(n) {
  timeIndex = n;
  let [title, x, y, z, warm, intensity, c, g, fill, fog, density, zen, horizon] = phases[n];
  let u = wscene.children.find(o => o.material?.uniforms?.mist).material.uniforms;
  u.sunSky.value.set(...zen);
  u.sunLine.value.set(...horizon);
  u.dir.value.set(x, y, z).normalize();
  sun.color.set(warm);
  sun.intensity = intensity;
  sky.color.set(c);
  sky.groundColor.set(g);
  sky.intensity = fill;
  wscene.fog.color.set(fog);
  wscene.fog.density = density;
  $("sunTime").textContent = title + "　◷";
  $("sunTime").title = "下一时段 · " + phases[(n + 1) % 3][0];
  sunAt(px, pz);
  dirty = !0;
}

function circuit(x, z) {
  return cross14 ? Math.max(Math.abs(x), Math.abs(z)) < 3.687 && Math.max(Math.abs(x), Math.abs(z)) > 2.86 : Math.abs(x) < 5.9 && Math.abs(z) < 3.78 && (Math.abs(x) > 3.94 || Math.abs(z) > 3.28);
}

function place34(x = px, z = pz, h = ph, range = 0) {
  if (!cross14 || inPhoto || !Number.isFinite(x)) return null;
  for (const t of loft34.buildings) {
    const X = x - t.x, Z = z - t.z, R = Math.max(Math.abs(X), Math.abs(Z));
    if (!(h > t.levels.at(-1).y + .01 || h < 0 || R > Math.max(7.93, range)) && (range || !(h < .001)) && !(h > 0 && (Math.abs(X) > 4.25 || Math.abs(Z) > 6.4))) return t;
  }
  return null;
}

function tread34(t, x, z, h, probe = !1) {
  for (let f of t.steps) {
    const a = (z - f.a) / (f.b - f.a);
    if (Math.abs(x - f.x) > .5 * f.w - (probe ? .135 : .159) || a < -1e-6 || a > 1.000001) continue;
    const v = f.f + clamp(a, 0, 1) * (f.y - f.f);
    if (Math.abs(h - v) < (probe ? .007 : .189)) return [ v, f, a ];
  }
  return null;
}

function top34(t, q, x, z) {
  const i = q.k;
  if (0 === i) return passes(x + t.x, z + t.z, 0);
  if (1 === i) return Math.abs(x - t.sx) < .275 && z >= -t.base - .53 && z <= .214 - t.base;
  const X = Math.abs(x), Z = Math.abs(z), gap = .194;
  if (X > q.w - gap || Z > q.d - gap) return !1;
  if (2 === q.k && Math.abs(X - 2.52) < .292 && Z < 2.83 && Z > .097) return !1;
  if (2 === q.k && Math.abs(Z - 2.52) < .292 && X < 2.83 && X > .097) return !1;
  if (q.door < 0 && (X > q.wt - gap || Z > q.dt - gap)) return !1;
  if (Math.abs(X - q.wt) < gap + .01 && Z < q.dt + .154 && !((3 === q.door && x < 0 || 1 === q.door && x > 0) && Z < .382)) return !1;
  if (Math.abs(Z - q.dt) < gap + .01 && X < q.wt + .154 && !(0 === q.door && z > 0 && X < .359)) return !1;
  for (let p of q.pins) if (Math.hypot(x - p[0], z - p[1]) < p[2] + .166) return !1;
  for (let [a, b, d, e] of q.rect) if (x > a - .156 && x < b + .156 && z > d - .156 && z < e + .156) return !1;
  for (let [a, b, d, e] of q.holes) if (x > a && x < b && z > d && z < e && !t.steps.some(f => (f.i === i || f.j === i) && Math.abs(x - f.x) < f.w / 2 - .155 && Math.abs(z - (f.i === i ? f.a : f.b)) < .025)) return !1;
  for (let f of t.steps) if (f.i === i || f.j === i) {
    const diff = (z - f.a) / (f.b - f.a);
    if (!f.stone) {
      let dist = Math.min(Math.abs(z - f.a), Math.abs(z - f.b)), w = Math.abs(x - f.x);
      if (w < f.w / 2 + .207 && w > f.w / 2 - .236 && dist < .261) return !1;
    }
    if (diff < 0 || diff > 1) continue;
    if (Math.abs(x - f.x) < f.w / 2 + .176) return !1;
  }
  return !0;
}

function height34(t, x, z, old) {
  const s = tread34(t, x, z, old);
  if (s) return s[0];
  for (let q of t.levels) if (q.k && !(Math.abs(q.y - old) > .192) && top34(t, q, x, z)) return q.y;
  return null;
}

function location34(t, x = px - t.x, z = pz - t.z, h = ph) {
  const a = tread34(t, x, z, h, !0);
  if (a && a[2] > 1e-5 && a[2] < .99999) return {
    f: a[1],
    fract: a[2],
    v: a[1].i + a[2],
    txt: a[1].stone ? "石阶" : 1 === a[1].i ? "砖台内 · 木梯" : "木梯"
  };
  let q = t.levels.reduce((a, b) => Math.abs(a.y - h) < Math.abs(b.y - h) ? a : b);
  return {
    q: q,
    v: q.k,
    txt: 2 === q.k && (Math.abs(x) > 1.67 || Math.abs(z) > 1.83) ? "市楼回廊" : q.name
  };
}

function targets34(t) {
  return [ [ t.sx, t.entry[1], 0, Math.PI, .23 ], null, [ -.404, .504, 4.01, .764, -.219 ], [ .912, -1.144, 7.175, -2.36, -.159 ], [ -1.017, 1.168, 10.36, .729, -.246 ] ];
}

function route34(t, x, z, h, to, all = !0) {
  const points = [], pos = location34(t, x, z, h), up = pos.v < to, delta = up ? 1 : -1;
  let where = pos.v;
  function point(X, Z, Y, style, last) {
    (Math.hypot(X - x, Z - z, Y - h) > 2e-4 || last) && points.push({
      x: t.x + X,
      z: t.z + Z,
      y: Y,
      style: style,
      last: last
    });
    x = X;
    z = Z;
    h = Y;
  }
  function along(f) {
    point(f.x, up ? f.b : f.a, up ? f.y : f.f, up ? "up" : "down");
    where = up ? f.j : f.i;
  }
  pos.f && along(pos.f);
  const go = (p, q, last = !1) => {
    const sub = function(t, q, start, end) {
      const isGround = 0 === q.k;
      const ok = (x, z) => {
        if (!isGround) {
          let hh = height34(t, x, z, q.y);
          return !(null === hh || Math.abs(hh - q.y) > .012 || (Math.hypot(x - start[0], z - start[1]) < .08 || Math.hypot(x - end[0], z - end[1]),
          0));
        }
        if (!passes(x + t.x, z + t.z, 0)) return !1;
        let f = t.steps[0];
        return Math.abs(x - f.x) > f.w / 2 + .145 || (z - f.a) / (f.b - f.a) < .008;
      };
      const dist = (p, v) => Math.hypot(p[0] - v[0], p[1] - v[1]);
      const can = (p, v) => {
        const n = Math.ceil(dist(p, v) / (isGround ? .057 : .018));
        for (let i = 1; i <= n; i++) if (!ok(p[0] + (v[0] - p[0]) * i / n, p[1] + (v[1] - p[1]) * i / n)) return !1;
        return !0;
      };
      if (can(start, end)) return [ end ];
      const step = isGround ? .179 : .072, L = isGround ? Math.ceil((Math.max(9, ...start.map(Math.abs)) + 2) / step) : 73;
      const visit = new Map, list = [ [ 0, 0, start, null ] ];
      for (let i = 0; i < list.length && i < 72e3; i++) {
        const node = list[i], p = node[2];
        if (dist(p, end) < 1.69 * step && can(p, end)) {
          let all = [ end ], a = node;
          for (;a; ) {
            all.push(a[2]);
            a = a[3];
          }
          all.reverse();
          const path = [];
          for (let j = 0; j < all.length - 1; ) {
            let k = all.length - 1;
            for (;k > j + 1 && !can(all[j], all[k]); ) k--;
            path.push(all[k]);
            j = k;
          }
          return path;
        }
        for (let [dx, dz] of [ [ 0, 1 ], [ 1, 0 ], [ 0, -1 ], [ -1, 0 ], [ 1, 1 ], [ 1, -1 ], [ -1, 1 ], [ -1, -1 ] ]) {
          const a = node[0] + dx, b = node[1] + dz, u = 32767 * a + b;
          if (visit.has(u)) continue;
          const x = start[0] + a * step, z = start[1] + b * step;
          if (!(Math.abs(x) > L * step || Math.abs(z) > L * step) && ok(x, z) && can(p, [ x, z ])) {
            visit.set(u, !0);
            list.push([ a, b, [ x, z ], node ]);
          }
        }
      }
      return null;
    }(t, q, [ x, z ], p);
    if (!sub) return !1;
    for (let u of sub) point(u[0], u[1], q.y, q.k ? "flat" : "street");
    last && point(p[0], p[1], q.y, "pause", p);
    return !0;
  };
  const goals = targets34(t);
  let count = 0;
  for (;;) {
    if (count++ > 14) return null;
    let q = t.levels[where];
    if (where === to) return go(goals[where], q, !0) ? points : null;
    if (all && goals[where] && where !== pos.v && where > 0 && up && !go(goals[where], q, !0)) return null;
    const f = t.steps[up ? where : where - 1];
    if (!f) return null;
    if (!f.stone && where !== pos.v && q.k > 0) {
      const previous = t.steps[up ? where - 1 : where];
      const endZ = (up ? previous.b : previous.a) + .306 * Math.sign(previous.b - previous.a) * delta;
      if (!previous.stone && Math.abs(previous.x - x) < .027 && Math.abs((up ? previous.b : previous.a) - z) < .027 && !go([ previous.x, endZ ], q)) return null;
    }
    if (!f.stone) {
      const startZ = (up ? f.a : f.b) - .31 * Math.sign(f.b - f.a) * delta;
      if (!go([ f.x, startZ ], q)) return null;
    }
    if (!go([ f.x, up ? f.a : f.b ], q)) return null;
    along(f);
  }
}

function travel34(t, to = null, source = !1) {
  const H = loft34;
  document.querySelector("dialog[open]") && document.querySelector("dialog[open]").close();
  stopAuto();
  resetKeys();
  (source || place34(px, pz, ph, 15) !== t) && jumpTo(more24.get("#city-steps"));
  1 !== wind33.zoom && magnify33(1);
  const pos = location34(t), goal = null === to ? pos.v >= t.levels.length - 1 ? 0 : t.levels.length - 1 : to;
  let points = route34(t, px - t.x, pz - t.z, ph, goal);
  if (!points && 0 === ph) {
    jumpTo(more24.get("#city-steps"));
    points = route34(t, px - t.x, pz - t.z, ph, goal);
  }
  if (points && points.length) {
    H.route = {
      t: t,
      points: points,
      goal: goal,
      i: 0,
      s: 0,
      v: 0,
      wait: 0
    };
    walkingAuto = !0;
    dirty = !0;
    $("start").textContent = "停下自由走";
    $("hint").style.opacity = 0;
    tell("登楼途中可随时停下");
  } else tell("请先走到梯口附近");
}

function focusLabel() {
  cross14 && function() {
    if (!cross14 || !$("lower34")) return;
    const t = place34(), active = loft34.route, seen = t || active, b = $("lower34"), r = $("next34"), k = $("status34");
    $("more").classList.toggle("climbing34", !!seen);
    if (!seen) return;
    const Tt = t || active.t, L = location34(Tt), top = Tt.levels.length - 1;
    if (active) {
      k.textContent = "登楼中";
      b.hidden = !0;
      r.hidden = !0;
    } else {
      k.textContent = "楼梯";
      b.hidden = L.v < 1e-5;
      r.hidden = L.v >= top;
      const g = targets34(Tt), up = g.findIndex((p, i) => p && i > L.v);
      let down = g.findLastIndex((p, i) => p && i < L.v);
      down < 0 && (down = 0);
      b.textContent = 0 === down ? "到街面" : "下一层";
      r.textContent = "上一层";
      b.onclick = () => travel34(Tt, down);
      r.onclick = () => travel34(Tt, up);
    }
  }();
  if (cross14) {
    const a = $("ceiling14"), t = !onTower && Math.abs(px) < 2.2 && Math.abs(pz) < 2.2 && tilt > 1.12 ? "平视" : "看藻井";
    a.textContent !== t && (a.textContent = t);
    $("zoomPaint").hidden = "平视" !== t || walkingAuto;
    $("zoomPaint").textContent = zoomed14 ? "看全貌" : "看井心";
  }
  const action = mode22(), k = "市楼" === action ? onTower ? "下楼" : "上市楼" : action;
  const stairAction = ["登城墙","继续登墙","下城墙","墙上选路"].includes(k);
  climb.hidden = stairAction || walkingAuto;
  if (k !== lastLabel) {
    $("upstairs").textContent = k;
    lastLabel = k;
  }
}

function resumeView(a) {
  [px, pz, ph, yaw, tilt, onTower] = a;
  bob = 0;
  sunAt(px, pz);
  dirty = !0;
  spot();
  focusLabel();
}

function streetDetail() {
  const old = seed;
  seed = 7908;
  for (let i = 0; i < 395; i++) {
    const b = rand() > .5 ? 1 : -1, z = 7.2 + 50 * rand();
    const u = rand(), dist = rand() > .43 ? 1.59 + 1.22 * Math.sqrt(u) : .15 + 2.58 * u;
    let r = .021 + rand() ** 2 * .076;
    dist < 1.5 && (r *= .54);
    dummy.position.set(b * (dist + .028 * Math.max(0, z - 35)), .016 * r, z);
    dummy.rotation.set(.41 * rand(), 6.28 * rand(), .258 * rand());
    submit("pebble", i % 4 ? "step" : "ash", r, r * (.191 + .37 * rand()), r * (.48 + .53 * rand()), .64 + .69 * rand());
  }
  if (!cross14) {
    for (let sign of [ -1, 1 ]) {
      for (let i = 0; i < 9; i++) {
        let x = sign * (2.113 + .433 * i), t = .357 + .07 * rand();
        cube("step", x, t / 2, 3.857, .423, t, .15, 0, 0, .94 + .13 * rand());
      }
      for (let j = 0; j < 4; j++) ;
    }
    for (let i = 0; i < 22; i++) {
      let z = .348 * (i - 10.5);
      for (let j = 0; j < 19; j++) {
        let t = (j + .5) * Math.PI / 19;
        cube("old", 1.786 * Math.cos(t), 3.02 + 1.786 * Math.sin(t), z, .059, .287, .337, 0, t, .8 + .35 * rand());
      }
    }
  }
  for (let k = 0; k < 4; k++) {
    let a = k * Math.PI * .5, c = Math.cos(a), s = Math.sin(a);
    let L = cross14 ? k % 2 ? 5.55 : 7.766 : k % 2 ? 5.75 : 12.08, Z = cross14 ? 3.632 : k % 2 ? 5.92 : 3.865, N = Math.ceil(L / .59);
    for (let j = 0; j < N; j++) {
      let u = L * ((j + .5) / N - .5);
      for (let line = 0; line < (cross14 ? 2 : k % 2 ? 4 : 2); line++) {
        let v = Z - .455 * line;
        const tint = .81 + .18 * rand();
        cross14 ? carveBoard34("stone", c * u + s * v, s * -u + c * v, 4.02, k % 2 ? .449 : L / N - .009, .035, k % 2 ? L / N - .009 : .449, [ loft34.buildings[0].cut ], tint) : cube("stone", c * u + s * v, 6.99, s * -u + c * v, L / N - .009, .035, .449, a, 0, tint);
      }
    }
  }
  seed = old;
}
