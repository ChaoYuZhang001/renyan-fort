const crossPath = [ [ .47, 28.1 ], [ .15, 14 ], [ 0, 5.5 ], [ 0, 0 ], [ 0, 0 ], [ 0, 0 ], [ 7, 0 ], [ 17, -2.7 ], [ 30, -7.12 ], [ 17, -2.7 ], [ 7, 0 ], [ 0, 0 ], [ -8, 0 ], [ -16, -2.4 ], [ -27, -8.1 ], [ -16, -2.4 ], [ -8, 0 ], [ 0, 0 ], [ .5, -13 ], [ 1.3, -29 ], [ .5, -13 ], [ 0, 0 ], [ 0, 7 ], [ .4, familyPlan.z ] ];

const villageRoute = cross14 ? crossPath : [ [ .47, 28.1 ], [ .1, 17 ], [ 0, 7 ], [ 0, 0 ], [ .5, -6 ], [ .95, -9 ], [ 24, -9 ], [ .96, -9 ], [ 1, -16.1 ], [ -25, -17 ], [ 1, -16.1 ], [ 1.45, -34 ], [ 1, -16 ], [ .55, -6 ], [ 0, 3 ], [ .4, familyPlan.z ] ];

let route = villageRoute, hold = 0, stuck = 0;

const eastRoute = cross14 ? [ [ .47, 28.1 ], [ .15, 14 ], [ 0, 5.5 ], [ 0, 0 ], [ 0, 0 ], [ 0, 0 ], [ 7, 0 ], [ 17, -2.7 ], [ 35, -8.8 ], [ 50, -9.35 ], [ 35, -8.8 ], [ 17, -2.7 ], [ 7, 0 ], [ 0, 0 ], [ 0, 8 ], [ .47, 28.1 ] ] : [ [ .47, 28.1 ], [ 0, 15.5 ], [ 0, 6 ], [ 0, 0 ], [ .55, -6 ], [ 1, -9 ], [ 19, -8.93 ], [ 35, -8.8 ], [ 50, -9.35 ], [ 35, -8.8 ], [ 15.1, -10.18 ], [ 1, -9 ], [ .38, -5 ], [ 0, 0 ], [ 0, 8 ], [ .47, 28.1 ] ];

function begin() {
  if (walkingAuto) stopAuto(); else {
    route = villageRoute;
    jumpTo(0);
    walkingAuto = !0;
    way = 1;
    hold = 0;
    stuck = 0;
    $("start").textContent = "停下自由走";
    $("hint").style.opacity = 0;
  }
}

function approach(x, t, dt) {
  return x + Math.atan2(Math.sin(t - x), Math.cos(t - x)) * Math.min(1, 3.1 * dt);
}

function guide(dt) {
  if (cross14 && loft34.route) return function(dt) {
    const H = loft34.route, o = H.points[H.i];
    if (!o) {
      stopAuto();
      spot();
      return;
    }
    const update = () => {
      H.s = 0;
      H.i++;
      H.wait = 0;
      H.v = 0;
    };
    const dx = o.x - px, dz = o.z - pz, dy = o.y - ph, d = Math.hypot(dx, dz), L = Math.hypot(d, dy);
    const slope = "up" === o.style || "down" === o.style, flat = "street" === o.style, focus = o.last;
    const aim = focus ? focus[3] : Math.atan2(dx, -dz), pitch = focus ? focus[4] : "up" === o.style ? .698 * clamp((dy - .163) / 1.831, 0, 1) - .462 : "down" === o.style ? -.836 : flat ? .028 : -.243;
    const turn = Math.atan2(Math.sin(aim - yaw), Math.cos(aim - yaw)), change = Math.min(1, dt * (focus ? 3.32 : 5.19));
    yaw += clamp(turn * change, 3.41 * -dt, 3.41 * dt);
    tilt += clamp((pitch - tilt) * change, 2.16 * -dt, 2.16 * dt);
    dirty = !0;
    if (focus) {
      H.wait += dt;
      bob *= .7;
      if (H.wait > (H.i === H.points.length - 1 ? .66 : 1.325) && Math.abs(turn) < .045) {
        yaw = aim;
        tilt = pitch;
        update();
        if (H.i === H.points.length) {
          stopAuto();
          spot();
        }
      }
      return;
    }
    if (L < .002) {
      px = o.x;
      pz = o.z;
      ph = o.y;
      update();
      return;
    }
    const speed = slope ? 1.397 : flat ? 2.578 : 1.46;
    let part = Math.min(1, dt * speed * clamp(1.037 * (1.91 - Math.abs(turn)), 0, 1) / L);
    px += part * dx;
    pz += part * dz;
    ph += part * dy;
    walked += L * part;
    if (walked > stepAt) {
      footsteps();
      stepAt = walked + (slope ? .369 : .64);
    }
    bob = .009 * Math.sin(9.1 * walked);
    if (part >= .999999) {
      px = o.x;
      pz = o.z;
      ph = o.y;
      update();
    }
    H.i === H.points.length && stopAuto();
  }(dt);
  if (cross14 && route?.door) return function(dt) {
    const point = route[way];
    if (!point) {
      stopAuto();
      return;
    }
    const dx = point[0] - px, dz = point[1] - pz, d = Math.hypot(dx, dz);
    const arriving = way === route.length - 1 && d < .003;
    const a = arriving ? route.head : Math.atan2(dx, -dz);
    const diff = Math.atan2(Math.sin(a - yaw), Math.cos(a - yaw));
    yaw += diff * (1 - Math.exp(-4.08 * dt));
    tilt += ((arriving ? -.161 : -.114) - tilt) * (1 - Math.exp(-3.37 * dt));
    dirty = !0;
    if (d < .003) {
      if (arriving) {
        bob *= Math.exp(7 * -dt);
        if (Math.abs(diff) < .035) {
          way++;
          bob = 0;
          stopAuto();
          spot();
          tell(nameDoor34(route.door) + "到了");
        }
      } else way++;
      return;
    }
    if (Math.abs(diff) > .63) return;
    const len = Math.min(d, 2.06 * dt * (Math.abs(diff) > .32 ? .55 : 1));
    const n = Math.max(1, Math.ceil(len / .054));
    for (let i = 0; i < n; i++) {
      const x = px + len / n * dx / d, z = pz + len / n * dz / d;
      if (!passes(x, z, 0) || 0 !== elevation(x, z, 0)) {
        stopAuto();
        bob = 0;
        tell("前面走不通，按 B 重新找门");
        return;
      }
      px = x;
      pz = z;
    }
    walked += len;
    if (walked > stepAt) {
      footsteps();
      stepAt = walked + .774;
    }
    bob = .015 * Math.sin(8.11 * walked);
    Math.hypot(px - sun.target.position.x, pz - sun.target.position.z) > 22.5 && sunAt(px, pz);
  }(dt);
  if (action22 && route === action22.a) return function(dt) {
    const [x, z] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz);
    if (d < .038) {
      way++;
      if (way >= route.length) {
        const done = action22.done;
        stopAuto();
        done?.();
      }
      return;
    }
    const stair = nearestStair(px,pz);
    const [u,v] = stair.edge.uv(px,pz);
    const ascending = u > stair.start - 2 && u < stair.top + 1 && Math.abs(v - stair.z) < 1.23;
    const dif = Math.atan2(Math.sin(Math.atan2(dx, -dz) - yaw), Math.cos(Math.atan2(dx, -dz) - yaw));
    yaw += dif * (1 - Math.exp(-4.05 * dt));
    let pitch = ascending ? dx * stair.edge.c - dz * stair.edge.s > 0 ? .255 : -.488 : ph > 6.7 ? -.088 : .064;
    Math.hypot(KX - px, KZ - pz) < 25 && (pitch = ph > 6.7 ? .136 : .32);
    tilt += (pitch - tilt) * (1 - Math.exp(3.4 * -dt));
    dirty = !0;
    if (Math.abs(dif) > .49 && !("gallery" === action22.style && Math.abs(dif) < .91)) return;
    const atGate = gates18.some(g => Math.hypot(px - g.x, pz - g.z) < 20);
    const speed = ascending ? 2.3 : "gallery" === action22.style ? 1.19 : Math.hypot(KX - px, KZ - pz) < 7 ? 1.86 : "loop" !== action22.style || atGate ? ph > 6.7 ? 4.1 : 6.44 : 10.42;
    const X = px, Z = pz;
    advance(dx / d, dz / d, Math.min(d, speed * dt));
    Math.hypot(px - X, pz - Z) < 1e-5 ? stuck += dt : stuck = 0;
    if (stuck > 1.05) {
      stopAuto();
      tell("前面有障碍，请调整方向");
    }
  }(dt);
  if (cross14 && route === tower17) return function(dt) {
    if (spiral18) return function(dt) {
      spiral18 += dt;
      let a = clamp((spiral18 - 1.5) / 10.55, 0, 1), u = 2 * Math.PI * a, f = clamp((spiral18 - 12.05) / 1.25, 0, 1);
      let d = 1.12 + .82 * f + 1.41 * clamp(1 - spiral18 / 1.5, 0, 1);
      if (descending22) {
        a = 1 - clamp((spiral18 - 1.25) / 10.55, 0, 1);
        u = 2 * Math.PI * a;
        f = clamp((1.25 - spiral18) / 1.25, 0, 1);
        d = 1.12 + .82 * f + 1.41 * clamp((spiral18 - 11.8) / 1.6, 0, 1);
      }
      px = KX + Math.sin(u) * d;
      pz = KZ - Math.cos(u) * d;
      ph = 7 + 4.4 * a;
      const aim = u + (descending22 ? -1.75 : .5 * Math.PI + .37 - 2.1 * f);
      yaw = approach(yaw, aim, dt);
      tilt += ((f ? -.14 : .195 * Math.sin(.5 * u) - .202) - tilt) * Math.min(1, 3 * dt);
      bob = .012 * Math.sin(48 * Math.PI * a);
      dirty = !0;
      if (spiral18 > 13.44) {
        spiral18 = 0;
        ph = descending22 ? 7 : 11.4;
        bob = 0;
        if (descending22) {
          descending22 = !1;
          way = route.length;
          stopAuto();
          dirty = !0;
        }
      }
    }(dt);
    const [x, z, a, t, pause] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz), arrived = d < .035;
    let dir = arrived ? a : Math.atan2(dx, -dz), pitch = arrived ? t : .048;
    if (!arrived) {
      1 === way && (pitch = clamp(Math.atan2(8, pz) - .055, .16, .465));
      17 === way && (pitch = .329);
      19 === way && (pitch = .212);
      if (14 === way) {
        dir = Math.atan2(KX - px, pz - KZ);
        pitch = .18;
      }
    }
    let diff = Math.atan2(Math.sin(dir - yaw), Math.cos(dir - yaw));
    yaw += diff * (1 - Math.exp(2.79 * -dt));
    tilt += (pitch - tilt) * (1 - Math.exp(2.88 * -dt));
    dirty = !0;
    if (arrived) {
      hold += dt;
      if (hold >= pause) {
        hold = 0;
        way++;
        way === route.length - 1 && (spiral18 = .001);
        way === route.length && stopAuto();
      }
      return;
    }
    if (Math.abs(diff) > .7 && 14 !== way) return;
    let lastX = px, lastZ = pz;
    let speed = way >= 9 && way <= 14 ? 8.9 : 17 === way ? 2.14 : way >= 19 ? 1.41 : 2.83;
    advance(dx / d, dz / d, Math.min(d, speed * dt));
    Math.hypot(lastX - px, lastZ - pz) < 1e-4 ? stuck += dt : stuck = 0;
    stuck > 1.3 && stopAuto();
  }(dt);
  if (route?.local24 || trails21.includes(route)) return function(dt) {
    const [x, z, a, t, pause] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz), reach = d < .035;
    const ang = reach ? a : Math.atan2(dx, -dz);
    const dif = Math.atan2(Math.sin(ang - yaw), Math.cos(ang - yaw));
    yaw += dif * (1 - Math.exp(2.63 * -dt));
    const along21 = trails21.includes(route), dist21 = along21 ? Math.hypot(route.at(-2)[0] - px, route.at(-2)[1] - pz) : 0;
    const pitch = reach ? t : route.poplar ? .132 : route.toRoom34 ? -.106 : along21 ? dist21 > 6 && dist21 < 58 ? Math.min(.175, 4 / dist21) : route === east21 && px > 147 && px < 177 ? Math.min(.143, 1.87 / (180 - px)) : .034 : .042;
    tilt += (pitch - tilt) * (1 - Math.exp(2.58 * -dt));
    dirty = !0;
    if (reach) {
      hold += dt;
      if (hold >= pause) {
        hold = 0;
        way++;
        way === route.length && stopAuto();
      }
      return;
    }
    if (Math.abs(dif) > .64) return;
    const xx = px, zz = pz;
    advance(dx / d, dz / d, Math.min(d, dt * (route.toRoom34 ? 1.73 : along21 ? 2.38 + 4.12 * clamp((Math.min(dist21, Math.hypot(px, pz)) - 7) / 12, 0, 1) : 2.63)));
    Math.hypot(px - xx, pz - zz) < 1e-4 ? stuck += dt : stuck = 0;
    stuck > 1.26 && stopAuto();
  }(dt);
  if (cross14 && (route === shopWay15 || route === homeWay23)) return function(dt) {
    const [x, z, a, t, pause] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz);
    const close = d <= .042, inside = Math.abs(px) > 3;
    const angle = close ? a : Math.atan2(dx, -dz);
    const delta = Math.atan2(Math.sin(angle - yaw), Math.cos(angle - yaw));
    yaw += delta * (1 - Math.exp(-(close ? 2.32 : 3.18) * dt));
    tilt += ((close ? t : route === homeWay23 ? inside ? -.056 : .106 : 1 === way ? .22 : 27 === way ? .171 : inside ? -.094 : .065) - tilt) * (1 - Math.exp(-2.85 * dt));
    dirty = !0;
    if (close) {
      hold += dt;
      if (hold > pause) {
        hold = 0;
        way++;
        way === route.length && stopAuto();
      }
      return;
    }
    if (Math.abs(delta) > .84) return;
    const a0 = px, b0 = pz;
    advance(dx / d, dz / d, Math.min(d, dt * (inside ? 1.97 : 2.58)));
    Math.hypot(px - a0, pz - b0) < 1e-4 ? stuck += dt : stuck = 0;
    stuck > 1.35 && stopAuto();
  }(dt);
  if (cross14) return function(dt) {
    let [x, z] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz), a = Math.atan2(dx, -dz), p = .044;
    const long = route === crossPath;
    const stationary = 4 === way || 5 === way;
    1 === way && (p = clamp(Math.atan2(8, pz) - .06, .19, .44));
    2 === way && (p = clamp(.18 + .025 * (pz - 5), .14, .41));
    if (3 === way) {
      a = .16;
      p = .16;
    }
    if (4 === way) {
      a = .09;
      p = 1.566;
    }
    if (5 === way) {
      a = .5 * Math.PI;
      p = .14;
    }
    if (long && [ 9, 10 ].includes(way) || !long && [ 11, 12 ].includes(way)) {
      a = Math.atan2(-px, pz);
      p = clamp(Math.atan2(7.2, px), .13, .38);
    }
    if (long && [ 15, 16 ].includes(way)) {
      a = Math.atan2(-px, pz);
      p = clamp(Math.atan2(6.8, -px), .14, .36);
    }
    if (long && 20 === way) {
      a = Math.atan2(-px, pz);
      p = clamp(Math.atan2(8, -pz), .16, .38);
    }
    if (d < .063 && !stationary) if (way === route.length - 1) {
      a = .004;
      p = .233;
    } else if (3 === way) {
      a = .15;
      p = .17;
    } else if (long && [ 8, 14, 19 ].includes(way) || !long && 9 === way) {
      a = Math.atan2(-px, pz);
      p = .24;
    } else d < .001 && (a = yaw);
    if (way === route.length - 1 && pz > 17) {
      a = 0;
      p = .235;
    }
    const smooth = (x, y, s) => x + Math.atan2(Math.sin(y - x), Math.cos(y - x)) * (1 - Math.exp(-s * dt));
    yaw = smooth(yaw, a, stationary ? 2.15 : 3.1);
    tilt = smooth(tilt, p, stationary ? 2.12 : 3.48);
    dirty = !0;
    if (d < .063 || stationary) {
      hold += dt;
      const pause = 4 === way ? 3.15 : 5 === way ? 1.65 : 3 === way ? .43 : way === route.length - 1 ? 1.6 : (long ? [ 8, 14, 19 ] : [ 9 ]).includes(way) ? 1.9 : 1 === way ? .71 : .035;
      if (hold >= pause) {
        hold = 0;
        way++;
        way >= route.length && stopAuto();
      }
      return;
    }
    if (Math.cos(a - yaw) < .4 && way !== route.length - 1) return;
    const lastX = px, lastZ = pz;
    const speed = Math.hypot(px, pz) < 6 ? 2.22 : 3.39;
    advance(dx / d, dz / d, Math.min(d, speed * dt));
    Math.hypot(px - lastX, pz - lastZ) < 1e-4 ? stuck += dt : stuck = 0;
    stuck > 1 && stopAuto();
  }(dt);
  let [x, z] = route[way], dx = x - px, dz = z - pz, d = Math.hypot(dx, dz), a = Math.atan2(dx, -dz), p = .047;
  if (route === eastRoute) {
    way <= 2 && (p = clamp(Math.atan2(7, pz) - .07, .18, .46));
    3 !== way && 4 !== way && 13 !== way || (p = .13);
    15 === way && 28.1 === pz && (a = 0);
    5 === way && (a = Math.PI / 2);
    if (8 === way && d < .4) {
      a = .53 * Math.PI;
      p = .085;
    }
    if (way >= 10 && way <= 12) {
      a = Math.atan2(-px, pz);
      p = clamp(Math.atan2(9, Math.hypot(px, pz)), .1, .52);
    }
    if (15 === way && pz > 17) {
      a = 0;
      p = .22;
    }
  } else {
    1 !== way && 2 !== way || (p = clamp(Math.atan2(8, pz) - .095, .18, .5));
    3 !== way && 4 !== way && 14 !== way || (p = .145);
    if (5 === way) {
      a = Math.PI / 2;
      p = .03;
    }
    if (8 === way) {
      a = -Math.PI / 2;
      p = .045;
    }
    if (7 === way) {
      a = Math.atan2(-px, pz);
      p = .19;
    }
    if (10 === way) {
      a = Math.atan2(-px, pz);
      p = .2;
    }
    12 !== way && 13 !== way || (p = clamp(Math.atan2(7, -pz) - .066, .127, .451));
    if (15 === way && pz > 17) {
      a = 0;
      p = .218;
    }
  }
  yaw = approach(yaw, a, dt);
  tilt = approach(tilt, p, dt);
  dirty = !0;
  if (d < .079) {
    hold += dt;
    if (hold > ((route === eastRoute ? [ 1, 5, 8, 10, 15 ] : [ 1, 3, 5, 6, 8, 9, 10, 12, 15 ]).includes(way) ? 1.75 : .4)) {
      hold = 0;
      way++;
      way >= route.length && stopAuto();
    }
    return;
  }
  if (Math.cos(a - yaw) < .25 && (route === eastRoute ? ![ 5, 10, 11, 12, 15 ].includes(way) : ![ 5, 7, 8, 10, 15 ].includes(way))) return;
  let oldX = px, oldZ = pz;
  advance(dx / d, dz / d, Math.min(d, dt * (route === eastRoute ? [ 3, 4, 5, 11, 12 ].includes(way) ? 2.19 : 3.36 : [ 4, 5, 9 ].includes(way) ? 2.32 : 3.83)));
  Math.hypot(px - oldX, pz - oldZ) < 1e-4 ? stuck += dt : stuck = 0;
  stuck > 1 && stopAuto();
}
