const stops = [ [ "正街", .47, 28.1, -.016, .234 ], [ "市楼", -.27, 16, 0, .51 ], [ "楼东街", 14, 8, 1.27, .144 ], [ "魁星楼", 31.2, 8, .046, .258 ], [ "集市", -11.23, 8, -Math.PI / 2, .014 ], ...gateList.map(([k, x, z, a]) => [ k, x + 14 * Math.sin(a), z + 14 * Math.cos(a), -a, .153 ]), [ "登城石阶", -58.48, 44.5, Math.PI, .292 ], [ "城墙上", -58.48, 69, 1.45, -.119, 7.2 ], [ "正南门墙上", 0, 69, .02, -.128, 7.2 ] ];

stops.splice(0, 10, ...cSpots);

stops.push(...familySpots);

cross14 && stops.push([ "楼下看藻井", 0, 0, 0, Math.PI / 2 ], [ "市楼下", -.98, 1.48, .717, .555 ], [ "东券洞", 3.74, 0, -Math.PI / 2, .474 ]);

const shopWay15 = [ [ 0, 24.4, 0, .249, 1.3 ], [ 0, 17, .18, .204, .3 ], [ 0, 13.78, 1.57, .061, 1.34 ], [ 5.5, 13.78, 1.57, -.1, .18 ], [ 6.48, 13.78, .04, -.169, 2.54 ], [ 6.48, 13.78, 2.93, -.306, 2.73 ], [ 6.48, 13.78, 1.57, -.06, 1.15 ], [ 10.75, 13.78, 1.34, -.138, .94 ], [ 13.65, 13.78, -.39, -.31, 2.39 ], [ 13.65, 13.78, 1.53, -.1, 1.7 ], [ 16.5, 13.78, .57, -.161, 1.45 ], [ 16.5, 13.78, -1.57, -.065, 1.74 ], [ 8.67, 13.78, -1.57, -.103, .14 ], [ 2.43, 13.78, -1.57, .041, .88 ], [ -3, 13.78, -1.57, .076, .48 ], [ -6.68, 13.78, -.015, -.107, 2.05 ], [ -6.68, 13.78, -2.98, -.29, 2.63 ], [ -6.68, 13.78, -1.57, -.083, 1.4 ], [ -10.96, 13.78, -1.23, -.099, 1.07 ], [ -13.94, 13.78, -.32, -.088, 1.9 ], [ -13.94, 13.78, -1.57, -.116, 1.14 ], [ -16.34, 13.78, -2.557, -.19, 2.31 ], [ -16.34, 13.78, 1.57, -.083, 2.112 ], [ -8.51, 13.78, 1.57, -.074, .07 ], [ 0, 13.78, 0, .415, 1.92 ], [ 0, 7.54, -1.41, -.12, 1.62 ], [ 0, 7.54, 0, .292, 1.44 ], [ 0, 0, .11, 1.543, 3.1 ], [ 0, 0, 0, .015, 1.7 ] ];

function walk15() {
  jumpTo(28);
  route = shopWay15;
  walkingAuto = !0;
  way = 0;
  hold = 0;
  stuck = 0;
  $("start").textContent = "停下自由走";
  $("hint").style.opacity = 0;
}

cross14 && stops.push([ "正街铺面", 0, 24.4, 0, .248 ], [ "粮杂铺门口", -.78, 14.86, 1.378, .046 ], [ "粮杂铺柜台", 6.25, 14.08, .1, -.15 ], [ "晾晒院", 10.77, 14.3, 1.3, -.12 ], [ "石磨", 13.93, 13.9, -.53, -.33 ], [ "粮斗", 6.35, 13.3, 2.99, -.3 ], [ "布铺门口", .65, 15.62, -1.181, .038 ], [ "布铺裁台", -6.26, 13.06, -2.92, -.23 ], [ "晾布院", -10.64, 14.65, -1.19, -.13 ], [ "木织机", -16.15, 13.51, -2.56, -.17 ], [ "布柜", -6.5, 14.28, -.07, -.16 ], [ "茶棚", -.14, 8.32, -1.21, -.117 ], [ "街边水井", -.19, 33.87, 1.165, -.238 ], [ "粮仓", 16.39, 13.78, .685, -.207 ]);

const at16 = z => [ mainX16(z), z ];

const [w16, e16] = [ arms16.find(a => a[2] < 0 && Math.abs(a[1] + 288) < 1), arms16.find(a => a[2] > 0 && Math.abs(a[1] + 297) < 1) ];

const across16 = (r, t) => [ r[0] + r[2] * t, r[1] + r[3] * t ];

cross14 && stops.push([ "西街口", ...across16(w16, 14), 1.57, .015 ], [ "中东门街口", ...across16(e16, 14), -1.555, .024 ], [ "上东门街口", ...at16(-473), .159, .056 ], [ "正街南望", ...at16(98), Math.PI, .036 ], [ "正街北望", ...at16(-276), .033, .068 ], [ "正街南段", ...at16(117), .035, .057 ]);

const access22 = southStairs.route;

const turn22 = [ [ KX + 3.78, KZ - 2.13 ], [ KX + 3.78, KZ - 3.71 ], [ KX - 3.78, KZ - 3.71 ], [ KX - 3.78, KZ + 2.12 ] ];

const around22 = [
  ...corners22.slice(10, 13).reverse(),
  penEdge22.q(24.69), penEdge22.q(23.79, -1.86), penEdge22.q(20.21, -1.86), penEdge22.q(19.31),
  ...corners22.slice(0, 10).reverse(), ...corners22.slice(20).reverse(),
  ...turn22, ...corners22.slice(13, 19).reverse()
];

const loop22 = [ ...access22, ...around22, ...access22.slice().reverse() ];

const kPath22 = [ ...access22, ...around22.slice(-6).reverse(), [ KX - 3.78, KZ + 2.12 ], [ KX - 3.78, KZ ], [ KX - 2.08, KZ ], [ KX - 1.94, KZ - 1.94 ], [ KX, KZ - 2.53 ] ];

const toRamp22 = [ [ 349, -10 ], [ 349, 40 ], [ 344, 60 ], [ 340, 84 ], [ 336, 99 ], [ 332.9, 114 ], [ 331.8, 117 ], ...Array.from({
  length: 13
}, (_, i) => [ 166 + 180 * Math.cos((i + 6) * Math.PI / 36), 40 + 180 * Math.sin((i + 6) * Math.PI / 36) ]), [ access22[0][0], access22[0][1] - 3.23 ] ];

let action22 = null;

function follow22(points, style, done) {
  stopAuto();
  resetKeys();
  $("jump").open && $("jump").close();
  $("fortPlan18")?.open && $("fortPlan18").close();
  $("nav22")?.open && $("nav22").close();
  const a = points.map(([x, z]) => [ x, z ]);
  route = a;
  action22 = {
    a: a,
    style: style,
    done: done
  };
  way = hold = stuck = 0;
  walkingAuto = !0;
  dirty = !0;
  $("start").textContent = "停下自由走";
  $("hint").style.opacity = 0;
}

function stairStop(stair) {
  return more24.get("#" + stair.id);
}

function arriveOnWall(stair) {
  yaw = stair.yaw - Math.PI;
  tilt = -.065;
  dirty = true;
}

function walk22(what, stair = nearestStair(px,pz)) {
  if (what === "loop") {
    jumpTo(65);
    return follow22(loop22, "loop");
  }
  if (what === "down") {
    jumpTo(stair.wallStop);
    return follow22(stair.route.slice().reverse(), "steps");
  }
  jumpTo(stairStop(stair));
  follow22(stair.route, "steps", () => arriveOnWall(stair));
}

function mode22() {
  if (cross14 && !inPhoto) {
    if (loft34.route) return "停下自由走";
    const t = place34();
    if (t) return location34(t).v >= t.levels.length - 1 ? "原路下楼" : "登到顶层";
  }
  if (!cross14 || onTower || inPhoto) return "市楼";
  if (walkingAuto) return "停下自由走";
  if ([ 73, 75, 76, 114, 115 ].includes(lastSpotIndex) && ph > 0) return "回地面";
  const r = Math.hypot(px - KX, pz - KZ);
  if (ph > 9 && r < 5.12) return "下旋梯";
  if (ph > 6.7 && r < 4.95) return "上旋梯";
  const stair = nearestStair(px,pz);
  const [u,v] = stair.edge.uv(px,pz);
  if (ph > 0 && ph < wallPlan.height && Math.abs(v-stair.z) < 1.23)
    return Math.cos(yaw-stair.yaw) > 0 ? "继续登墙" : "下城墙";
  if (ph > 6.7) return Math.hypot(u-stair.landing.x, v) < 8 ? "下城墙" : "墙上选路";
  if (u >= stair.start - 14 && u <= stair.start + .1 && Math.abs(v-stair.z) < 2) return "登城墙";
  return r < 33 || gates18.some(g => Math.hypot(px-g.x,pz-g.z) < 24) ? "去登墙处" : "市楼";
}

function descend22() {
  stopAuto();
  resetKeys();
  route = tower17;
  way = route.length - 1;
  walkingAuto = !0;
  descending22 = !0;
  spiral18 = .001;
  $("start").textContent = "停下自由走";
}

function context22() {
  if (document.querySelector("dialog[open]")) return;
  const k = mode22();
  if (cross14 && [ "市楼", "原路下楼", "登到顶层" ].includes(k)) return travel34(place34() || loft34.buildings[0], "原路下楼" === k ? 0 : null);
  if ("市楼" === k) return function() {
    stopAuto();
    resetKeys();
    if (onTower) {
      const v = lastStreet || [ .17, 13.5, 0, 0, .44, !1 ];
      lastStreet = null;
      resumeView(v);
    } else {
      lastStreet = [ px, pz, ph, yaw, tilt, onTower ];
      resumeView([ cross14 ? -.68 : -2.48, 3.31, footY, Math.PI + .127, cross14 ? -.24 : -.365, !0 ]);
      tell("市楼回廊");
    }
  }();
  if ("停下自由走" === k) return stopAuto();
  if ("回地面" === k) return jumpTo(lastSpotIndex >= 76 ? 1 : 62);
  if ("去登墙处" === k) return jumpTo(stairStop(nearestStair(px,pz)));
  if ("墙上选路" === k) return openPane("nav22");
  if ("下旋梯" === k || "上旋梯" === k) {
    const down = "下旋梯" === k, start = down ? descend22 : spiralStart18;
    if (Math.hypot(px - KX, pz - KZ + (down ? 1.94 : 2.53)) < .04) return start();
    const path = function(down) {
      const at = (x, z) => [ KX + x, KZ + z ];
      const start = [ px, pz ], target = at(0, down ? -1.94 : -2.53);
      const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
      const reaches = (p, q) => {
        const n = Math.ceil(dist(p, q) / .06);
        for (let j = 1; j <= n; j++) {
          const x = p[0] + (q[0] - p[0]) * j / n, z = p[1] + (q[1] - p[1]) * j / n;
          if (!allow18(x, z, ph) || !allow18(x, z - (q[1] - p[1]) / n, ph)) return !1;
        }
        return !0;
      };
      if (reaches(start, target)) return [ target ];
      const nodes = [ start, target ];
      for (let i = 0; i < 32; i++) {
        const a = i * Math.PI / 16, c = Math.cos(a), s = Math.sin(a);
        const r = down ? 1.958 : 2.08;
        nodes.push(at(c * r, s * r));
      }
      if (!down) for (let t of [ -3.73, -2.04, 0, 2.04, 3.73 ]) nodes.push(at(-3.73, t), at(3.73, t), at(t, -3.73), at(t, 3.73));
      const score = nodes.map(() => 1 / 0), via = [], seen = new Set;
      score[0] = 0;
      for (;;) {
        let i = -1;
        for (let j = 0; j < nodes.length; j++) !seen.has(j) && score[j] < (score[i] ?? 1 / 0) && (i = j);
        if (i < 0) return null;
        if (1 === i) {
          const path = [];
          for (;i; ) {
            path.unshift(nodes[i]);
            i = via[i];
          }
          return path;
        }
        seen.add(i);
        for (let j = 1; j < nodes.length; j++) if (!seen.has(j)) {
          const v = score[i] + dist(nodes[i], nodes[j]) + .035;
          if (v < score[j] && reaches(nodes[i], nodes[j])) {
            score[j] = v;
            via[j] = i;
          }
        }
      }
    }(down);
    return path ? follow22(path, "gallery", start) : openPane("nav22");
  }
  const stair = nearestStair(px,pz);
  if ("下城墙" === k) return follow22(stair.descend(px,pz),"steps");
  if ("登城墙" === k || "继续登墙" === k) {
    const [u] = stair.edge.uv(px,pz);
    const approach = stair.edge.q(Math.min(u,stair.start-.18),stair.z);
    const path = ph > 0 ? stair.route.slice(2) : [approach,...stair.route.slice(1)];
    follow22(path, "steps", () => arriveOnWall(stair));
  }
}

let descending22 = !1;

const tower17 = [ [ 0, 17, 0, .46, 1.2 ], [ 0, 6, 0, .23, .12 ], [ 0, 0, 0, .1, .4 ], [ 0, 0, -1.57, .04, 1.24 ], [ 0, 0, 0, 1.56, 2.03 ], [ 0, 0, 1.57, .06, 1.61 ], [ 7, 0, 1.3, .054, .17 ], [ 17, -2.7, 1.24, .06, .15 ], [ 35, -8.8, 1.54, .025, .2 ], [ 90, -10, 1.53, .019, .06 ], [ 307, -10, 0, .235, 1.87 ], [ KX, KZ - 1.94, 0, -.115, 1.65 ] ];

const anchors17 = [ [ "魁星楼", KX - 9, KZ - 15.588, Math.PI - .524, .336 ], [ "东南墙头", ...bowed22(11), -2.1, .232, 7 ], [ "楼西街", -14, -1.78, 1.699, .367 ], [ "市楼十字口", 0, 0, Math.PI / 2, .092 ], [ "上西门街", ...across16(arms16[0], 15), 1.66, .044 ], [ "上东门街", ...across16(arms16[1], 15), -1.482, .034 ], [ "下西门街", -230, -132, -Math.PI / 2, .044 ], [ "下东门街", 145, -10, Math.PI / 2, .055 ], [ "明柱与木梯", KX, KZ - 2.53, 3.14, .094, 7 ], [ "竖笔", ...penEdge22.q(28.93), Math.atan2(-penEdge22.c, -penEdge22.s), .071, 7 ], ...gates18.map(g => [ g.title, ...g.E.q(g.t, "上西门" === g.title ? 13.56 : 16.05), -g.a, .283 ]), [ southStairs.title, ...access22[0], southStairs.yaw, .16 ], [ "魁星楼回廊", KX, KZ - 1.94, -.734, -.179, 11.4 ], [ "下东门墙头", ...e18.q(gates18[2].t + 15.36), 3.11, .075, 7 ], [ "上东门街牌楼", ...across16(arms16[1], 32), 1.657, .254 ], [ "西南门街牌楼", -288, 130, 0, .208 ], [ "李氏石牌楼", 169, -10, Math.PI / 2, .205 ], [ "正南门内", ...gates18[3].at(-20), Math.PI, .243 ], [ fair25 ? "楼东街 · 逢集" : "楼东街 · 平日", 39.18, -9.261, 1.64, .077 ], front27(gates18[4]), [ "瓮城南口", ...w18.q(gates18[5].t + 16.12, 11), -Math.PI / 2 - w18.a, .242 ], [ "脊上陶俑", ...gates18[4].E.q(gates18[4].t, 5.3), 0, 0, 13.13 ], [ "市楼洪钟", -1.017, 1.168, .729, -.246, 10.36 ] ];

for (const i of [ 1, 6, 7, 8 ]) {
  precinctStops19[i][1] += 132;
  precinctStops19[i][2] -= 7;
}

precinctStops19[1] = [ "兴国寺", -71, -18.4, 0, .17 ];

const extra19 = [ ...precinctStops19, [ "子夏庙", 50, -509.4, 0, .192 ], [ "仁岩小学 · 子夏庙内", 50, -523.437, -.024, -.142 ], [ "子夏庙戏台", 51.16, -509.1, -3.041, .243 ], [ "子夏庙山门", 50, -485.68, 0, .472 ], ...outerStops19, ...extraSites22, [ "街口", -82, -10, 1.138, .313 ], [ "南墙墙顶", ...access22[3], -1.57, -.091, wallPlan.height ], [ "兴国寺铁佛", -71, -104.4, 0, .235 ], [ "楼西街北折处", -197.45, -14.57, -.165, .038 ] ];

if (cross14) {
  stops.push(...anchors17, ...extra19);
  stops.push([ "市楼 · 正街", .3, 19, -.012, .295 ], [ "俯瞰正街", -27, innerWidth < innerHeight ? 89 : 35, innerWidth < innerHeight ? .02 : .112, -.265, 22 ], [ "市楼 · 檐角", 6.52, 6.61, -.782, -.05, 12.85 ]);
}

let spiral18 = 0;

function spiralStart18() {
  jumpTo(56);
  route = tower17;
  way = route.length - 1;
  hold = stuck = 0;
  walkingAuto = !0;
  spiral18 = .001;
  $("start").textContent = "停下自由走";
  $("hint").style.opacity = 0;
}

function leave21(i) {
  const g = gates18[i], out = Math.PI - g.a;
  return [ [ ...g.approach[0], out, .246, 1.08 ], [ ...g.approach[1], out, .082, .17 ], [ ...g.approach[2], -g.a, .287, 2.08 ] ];
}

const east21 = [ [ 0, 0, 1.57, .064, 1.08 ], [ 7, 0, 1.31, .048, .08 ], [ 17, -2.7, 1.247, .048, .08 ], [ 35, -8.8, 1.542, .047, .06 ], [ 90, -10, 1.57, .038, .03 ], [ 169, -10, 1.57, .199, 1.25 ], [ 180, -10, 1.57, .051, .06 ], [ 307, -10, 0, .227, 1.96 ], [ 307, -10, 1.57, .061, .92 ], ...leave21(2) ];

const trails21 = [ [ [ 0, 0, -1.57, .064, 1.08 ], [ -8, 0, -1.278, .042, .09 ], [ -16, -2.4, -1.092, .045, .08 ], [ -27, -8.1, -1.15, .048, .06 ], [ -41, -15.1, -1.454, .038, .03 ], [ -45, -15.58, -1.69, .04, .03 ], [ -58, -14, -1.57, .04, .03 ], [ -71, -14, 0, .196, 1.94 ], [ -71, -14, -1.57, .043, .95 ], [ -195.8, -14, -1.57, .023, .51 ], [ -197.44, -14.57, -.58, .027, .24 ], [ -198, -16.2, 0, .048, .72 ], [ -198, -129.8, 0, .033, .69 ], [ -198.55, -131.47, -.88, .032, .27 ], [ -200.21, -132, -1.57, .044, .94 ], ...leave21(6) ], [ [ 0, 0, Math.PI, .064, 1.08 ], ...axis16.filter(v => v[1] > 0 && v[1] < 200).map(([x, z]) => [ x, z, Math.PI + .061, .042, .045 ]), ...leave21(3) ], east21 ];

function tour16(a) {
  if (a === tower17) {
    $("map7").open && $("map7").close();
    return function() {
      jumpTo(1);
      follow22([ ...tower17.slice(0, 11), ...toRamp22, ...kPath22 ], "temples", spiralStart18);
    }();
  }
  jumpTo(trails21.includes(a) ? 51 : 113);
  route = a;
  way = 0;
  hold = 0;
  stuck = 0;
  walkingAuto = !0;
  [px, pz, yaw, tilt] = route[0];
  sunAt(px, pz);
  dirty = !0;
  $("start").textContent = "停下自由走";
  $("hint").style.opacity = 0;
  $("map7").open && $("map7").close();
}

function shopFloor15(x, z) {
  return !cross14 || onTower || inPhoto || z < 9.865 || z > 17.76 || Math.abs(x) > 20 ? 0 : .125 * clamp(1.348 * (Math.abs(x) - 2.623), 0, 1) + .035 * clamp(2.265 * (Math.abs(x) - 15.86), 0, 1);
}
