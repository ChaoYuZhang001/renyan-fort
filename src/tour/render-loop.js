const zones = [];

function loadNearby(x, z, h) {
  for (const zone of zones) {
    if (zone.started || (h <= 125 && Math.hypot(zone.x-x, zone.z-z) > zone.radius)) continue;
    zone.started = true;
    window.fortData.region(zone.name).then(assets => {
      zone.install(assets);
      zone.ready = true;
      renderer.shadowMap.needsUpdate = dirty = true;
    }).catch(window.tourError);
  }
}

// Meter the entrance over its actual depth, so walking across a sill is continuous.
function metering49(x,z){
  if(ph>.29||onTower||inPhoto)return 0;
  const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
  let amount=0;
  const a=Math.abs(x);
  if(a>3.25 && a<9.94 && z>9.72 && z<17.84)amount=Math.max(amount,ease((a-3.36)/2.27)*ease((9.92-a)/1.6)*ease((z-9.72)/.91)*ease((17.84-z)/.91));
  if(a>4.37 && a<19.74 && z>17.74 && z<23.97)amount=Math.max(amount,ease((23.97-z)/2.24)*ease((a-4.37)/1.16)*ease((19.74-a)/.88)*ease((z-17.74)/.92));
  for(const q of homes34.buckets?.get(197*Math.floor(x/10)+Math.floor(z/10))||[]){
    if(q.special||q.kind==='gate')continue;
    const [u,v]=local34(q,x,z);
    amount=Math.max(amount,ease((q.w*.5+.14-Math.abs(u))/.78)*ease((q.d*.5+.81-v)/1.96)*ease((q.d*.5+.16+v)/.78));
  }
  return amount;
}

function paint() {
  loadNearby(px, pz, ph);
  if (cross14 && !inPhoto) {
    const base = innerWidth < innerHeight ? 78 : 64;
    const blend = clamp((tilt - .68) / .81, 0, 1), d = clamp((7 - Math.hypot(px, pz)) / 4.5, 0, 1);
    const wide = Math.min(135, 360 * Math.atan(.923 / Math.min(1, camera.aspect)) / Math.PI);
    (onTower || inPhoto || tilt < 1.12 || Math.abs(px) > 2.19 || Math.abs(pz) > 2.19) && (zoomed14 = !1);
    const f = zoomed14 ? 360 * Math.atan(.208 / Math.min(camera.aspect, 1)) / Math.PI : base + (onTower || inPhoto ? 0 : (wide - base) * blend * blend * (3 - 2 * blend) * d);
    const z33 = 360 * Math.atan(Math.tan(f * Math.PI / 360) / wind33.zoom) / Math.PI;
    if (Math.abs(camera.fov - z33) > .001) {
      camera.fov = z33;
      camera.updateProjectionMatrix();
    }
  }
  !function() {
    let near = !(onTower || inPhoto || !homeLabel(px, pz)) && pz < 23.36;
    let light = document.getElementById("lighting");
    light.hidden = !near;
    light.textContent = lampsOn ? "熄灯" : "点灯";
    $("visit").textContent = near ? "回院门" : "进民居";
    if (indoorLight) {
      let k = Math.abs(px) < 10 ? 7.53 : Math.abs(px) < 14.5 ? 12.25 : 16.92;
      indoorLight.position.set(Math.sign(px) * k, 2.47, 21.845);
      indoorLight.intensity = near ? lampsOn ? 4.36 : 2.56 : 0;
      hearthGlow.intensity = near && px > 14.42 ? .44 : 0;
      if (cross14 && !onTower && !inPhoto && pz > 8 && pz < 19 && !near) {
        const a = Math.abs(px);
        const fade = clamp((a - 10.6) / 4.2, 0, 1);
        indoorLight.position.set((px > 0 ? 1 : -1) * (6.82 + 11.08 * fade), 2.82, 13.73);
        // Window light falls in from the open shop front, even when viewed from the lane.
        const across = clamp((a - .2) / 3.2, 0, 1);
        indoorLight.position.x = Math.sign(px) * (5.63 + .49 * across + 11.53 * fade);
        indoorLight.intensity = (4.45 + 7.4 * across) * (1 - .32 * fade) * clamp((pz - 8) / 2, 0, 1) * clamp((19 - pz) / 2, 0, 1) * clamp(a * 2.2,0,1);
      }
    }
  }();
  !function() {
    const powered = lampsOn && !onTower && !inPhoto;
    let dist = 1e3, near = null;
    for (let o of houseLamps) {
      let d = Math.hypot(o.position.x - px, o.position.z - pz);
      if (d < dist) {
        dist = d;
        near = o;
      }
    }
    if (window.wick && near) {
      window.wick.position.copy(near.position);
      window.wick.intensity = powered && dist < 5 ? 2.52 : 0;
    }
    material.lit4.emissiveIntensity = lampsOn ? 1.66 : 0;
    material.lit4.color.set(lampsOn ? 16768947 : 4927520);
  }();
  !function() {
    if (!cross14 || !indoorLight) return;
    indoorLight.distance = 5.5;
    indoorLight.color.set(16770751);
    if (ph > 10 && ph < 12 && Math.hypot(px - KX, pz - KZ) < 3) {
      indoorLight.position.set(KX - 1.09, 13.85, KZ + 2.663);
      indoorLight.intensity = 6.39;
      indoorLight.distance = 4.88;
      indoorLight.color.set(16768958);
      return;
    }
    if (onTower || inPhoto || ph > .1) return;
    if (Math.hypot(px - 391.4, pz + 10) < 5.65) {
      indoorLight.position.set(394.075, 2.734, -10.739);
      indoorLight.distance = 7.6;
      indoorLight.intensity = 11.897;
      return;
    }
    let n = 1e6, best = null, fac = 0;
    for (let q of floors24) {
      let x = px - q.X, z = pz - q.Z, u = x * q.C - z * q.S, v = x * q.S + z * q.C;
      if (Math.abs(u) > .51 * q.w + 3 || v > 11 || v < -q.back - .6) continue;
      let d = Math.hypot(x, z);
      if (!(n <= d)) {
        n = d;
        best = q;
        fac = clamp((11 - v) / 7, 0, 1) * clamp((.51 * q.w + 3 - Math.abs(u)) / 3, 0, 1);
      }
    }
    if (!best) return;
    const q = best, large = q.back > 9, depth = large ? 6.91 : .383 * q.back;
    const L = indoorLight;
    if ("关帝小殿" === q.label || annexes25.some(v => v.label === q.label)) {
      L.position.set(q.X + 1.76 * q.S - .858 * q.C, 3.091, q.Z + 1.76 * q.C + .858 * q.S);
      L.intensity = fac * (q.label.includes("田氏") ? 6.18 : 8.73) * [ .829, 1, .718 ][timeIndex];
      L.distance = 7.38;
    } else if ("子夏庙" !== q.label) {
      if ("天王殿" === q.label || "罗汉殿" === q.label) {
        const long = "罗汉殿" === q.label;
        const field = (px - q.X) * q.C - (pz - q.Z) * q.S;
        const offset = clamp(.43 * field, -2.54, 2.54);
        L.position.set(q.X + 2.12 * q.S + q.C * offset, 3.202, q.Z + 2.12 * q.C - q.S * offset);
        L.intensity = fac * (long ? 8.92 : 9.65) * [ .813, 1, .782 ][timeIndex];
        L.color.set([ 16770250, 16773340, 16767159 ][timeIndex]);
        L.distance = long ? 9.12 : 7.82;
        return;
      }
      L.position.set(q.X - q.S * depth + .576 * q.C, q.h + (large ? 3.52 : 2.453), q.Z - q.C * depth - .576 * q.S);
      L.intensity = fac * (large ? 30 : "民居" === q.label ? 10.361 : 12.42) * [ .84, 1, .836 ][timeIndex];
      L.color.set([ 16769991, 16773338, 16766126 ][timeIndex]);
      L.distance = large ? 8.37 : 5.67;
    } else {
      L.position.set(50 + clamp(px - 50, -2.86, 2.86), 3.372, clamp(pz + .651, -528.5, -524.51));
      L.distance = 6.81;
      L.intensity = 7.218 * fac;
    }
  }();
  !function() {
    if (!cross14 || !indoorLight || inPhoto) return;
    const t = place34();
    if (t) {
      const l = location34(t), C = !0;
      const h = ph + (C ? 2.04 : 2.475);
      const cx = t.x + (C ? l.v < 2 ? t.sx : .07 : -.31), cz = t.z + (l.v < 2 && C ? -3.37 : .026);
      indoorLight.position.set(cx, h, cz);
      indoorLight.distance = C ? 5.92 : 7.136;
      indoorLight.color.set(16769723);
      indoorLight.intensity = (C ? l.v < 2 ? 1.49 : l.v >= 4 ? 5.18 : 4.35 : 9.8) * [ .857, 1, .839 ][timeIndex];
      return;
    }
    if (ph > 0) return;
    const keys = homes34.buckets?.get(197 * Math.floor(px / 10) + Math.floor(pz / 10));
    for (const q of keys || []) {
      const [u, v] = local34(q, px, pz);
      if (q.special || "gate" === q.kind || Math.abs(u) > .5 * q.w || v < .5 * -q.d || v > .5 * q.d + 1.12) continue;
      const weight = clamp((.5 * q.d + .944 - v) / 1.327, 0, 1), [x, z] = rel34(q, clamp(.64 * u, .392 * -q.w, .392 * q.w), .174 * q.d);
      indoorLight.position.set(x, q.h - .541, z);
      indoorLight.intensity = 4.33 * weight * [ .89, 1, .763 ][timeIndex];
      indoorLight.distance = 5.52;
      indoorLight.color.set(16770495);
      return;
    }
  }();
  const eye49=metering49(px,pz);
  sky.intensity=phases[timeIndex][8]*(1+eye49*.159);
  if(indoorLight && eye49>0){
    indoorLight.intensity*=1+eye49*[.18,.239,.065][timeIndex];
    indoorLight.color.lerp(sky.color,.275*eye49);
  }
  poplar35.view(px, pz, ph, wind33.zoom);
  camera.position.set(px, 1.61 + ph + bob + function(x, z) {
    if (!cross14 || onTower || inPhoto || ph > .018) return 0;
    const smooth = t => (t = clamp(t, 0, 1)) * t * (3 - 2 * t);
    let h = 0;
    for (const q of homes34.buckets?.get(197 * Math.floor(x / 10) + Math.floor(z / 10)) || []) {
      if (q.special) continue;
      const [u, v] = local34(q, x, z), t = v - .5 * q.d;
      if (Math.abs(u) > .5 * q.w + .11 || t < -q.d - .51 || t > 1.016) continue;
      const gate = "gate" === q.kind, near = Math.abs(u - q.u) < q.W / 2 + .162;
      if (gate) near && (h = Math.max(h, .116 * smooth(1 - Math.abs(t) / .487))); else if (t <= 0 || near) {
        const dy = .0915 * smooth((.708 - t) / .703) + (near ? .049 * smooth(1 - Math.abs(t + .06) / .332) : 0);
        h = Math.max(h, dy);
      }
    }
    return h;
  }(px, pz) + shopFloor15(px, pz) + function(x, z) {
    if (!cross14 || onTower || inPhoto) return 0;
    const a = Math.abs(x), b = Math.abs(z - familyPlan.z);
    if (a < 2.76 || a > 5.48 || b > 1.05) return 0;
    const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
    return .087 * smooth((a - 2.817) / .945) * smooth((5.292 - a) / .902) * smooth((1.05 - b) / .28);
  }(px, pz) + function(x, z) {
    if (!cross14 || onTower || inPhoto || ph > .1) return 0;
    for (let p of floors24) {
      let u = x - p.X, v = z - p.Z;
      if (Math.abs(u) > p.w + 3 || Math.abs(v) > p.back + 12) continue;
      let i = Math.abs(u * p.C - v * p.S), j = v * p.C + u * p.S;
      if (i > .5 * p.w || j < -p.back - .057 || j > p.front + 1.3) continue;
      if (j <= p.front) return p.h;
      const t = clamp(1 - (j - p.front) / (i < .5 * p.stair ? p.h > .46 ? 1.278 : 1.16 : .39), 0, 1);
      if (t > 0) return p.h * t * t * (3 - 2 * t);
    }
    return 0;
  }(px, pz) + (onTower || inPhoto || !homeLabel(px, pz) ? 0 : .15 * clamp((24.09 - pz) / 1.04, 0, 1)), pz);
  if (cross14) for (const obj of wscene.children) obj.userData.back16 && obj.position.set(px, 0, pz);
  camera.rotation.set(tilt, -yaw, 0, "YXZ");
  if (cross14) {
    updateCraft45(camera.position);
    !function() {
      const X = camera.position.x, Z = camera.position.z, Y = camera.position.y, topView = Y > 51;
      const sight = !topView && wscene.fog?.density ? 2.24 / wscene.fog.density : 1200;
      const zoomBoost = wind33.zoom > 1.005 ? Math.min(5.5, wind33.zoom) : 1;
      for (let j = 0; j < detailSets23.length; j++) {
        const q = detailSets23[j], s = q.b.center;
        const square = (X-s.x)**2+(Z-s.z)**2+(Y-s.y)**2;
        const d = q.pack||q.low ? Math.sqrt(square)-q.b.radius : 0;
        if (q.pack) selectSculpture(q, topView ? Infinity : d / zoomBoost);
        const far = q.far * (q.far < 100 && !q.pack ? quality.distance : 1);
        const bound=Math.min(far*zoomBoost,sight)+q.b.radius;
        const visible = topView ? !(q.item.userData.range49<62 && Y>135) : square<bound*bound;
        q.item.visible !== visible && (q.item.visible = visible);
        if (q.low && visible) {
          const threshold = q.fine * zoomBoost * quality.distance * (q.item.geometry === q.g ? 1.1 : 1);
          q.item.geometry = d < threshold && !topView ? q.g : q.low;
        }
      }
      releaseSculptures();
    }();
    !function() {
      const M = veg32.mats;
      for (const v of veg32.patches) {
        const d = Math.hypot(v.X - camera.position.x, v.Z - camera.position.z) / quality.distance, level = wind33.zoom >= 2.08 && d < (v.li ? 10 : 8) ? 3 : d < (v.li ? 14 : 11) ? 2 : d < 33 ? 1 : 0;
        v.area.visible = d < 155 || camera.position.y > 51;
        if (v.area.visible) {
          v.loam.visible = d < 24;
          v.grass.visible = d < 43;
          for (const s of v.sets) {
            const o = s.obj;
            o.visible = d < 105;
            o.castShadow = d < 28;
            o.geometry = s.k[level];
            o.material = level >= 2 ? M.foliage : M.lo;
          }
        }
      }
    }();
    !function() {
      const r = rip32;
      if (!r.mat) return;
      const eye = camera.position, X = eye.x, Z = eye.z, Y = eye.y;
      camera.updateMatrixWorld(!0);
      const fr = (new T.Frustum).setFromProjectionMatrix((new T.Matrix4).multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      let shine = 0, seen = !1;
      const sphere = new T.Sphere(new T.Vector3, 1.46);
      const inSight = (x, y, z, a) => {
        sphere.center.set(x, y, z);
        sphere.radius = a;
        return fr.intersectsSphere(sphere);
      };
      const {v: v, u: u, e: e} = closest22(X, Z);
      const outside = Y > 6.28 || v > 3.2 || e.g.some(g => Math.abs(g.t - u) < 3.39 && v > -12);
      for (let {E: E, water: water, landMesh: landMesh, grassMesh: grassMesh} of r.segments) {
        const [p, q] = E.uv(X, Z);
        const d = Math.hypot(Math.max(0, -p, p - E.l), q - 10);
        water.visible = (Y > 51 || d < 231) && fr.intersectsObject(water);
        landMesh.visible = Y > 51 || d < 171;
        grassMesh && (grassMesh.visible = d < 60);
        if (water.visible) {
          seen = !0;
          if (!(d > 32 || Y > 24 || !outside || inPhoto)) for (let j = -30; j <= 30 && !shine; j += 2) {
            let t = p + j;
            if (t < 0 || t > E.l) continue;
            const [x, z] = E.q(t, 10);
            if (!(Math.hypot(x - X, z - Z) > 31 || E.g.some(g => Math.abs(g.t - t) < ("上西门" === g.title ? 13 : 2.52)))) for (let f of [ -2.1, 0, 2.1 ]) {
              let [x, z] = E.q(t, 10 + f);
              if (inSight(x, .028, z, 1.43)) {
                shine = .028;
                break;
              }
            }
          }
        }
      }
      for (let {o: o, x: x, y: y, z: z, r: rad} of r.cups) {
        const d = Math.hypot(x - X, z - Z, Y - y);
        o.visible = d < 42 && inSight(x, y, z, rad);
        if (o.visible) {
          seen = !0;
          d < (rad < .4 ? 3.9 : 4.36) && !inPhoto && (shine = y);
        }
      }
      r.active = seen;
      r.level = shine;
      window.waterVisible32 = !!shine;
    }();
  }
  if (cross14) {
    $("lens33") && ($("lens33").hidden = inPhoto);
    draw33(performance.now());
  } else renderer.render(wscene, camera);
  dirty = !1;
}

function update(t) {
  if (window.fortData.failed) return;
  if (window.fortData.lost) return requestAnimationFrame(update);
  let dt = Math.min(.088, .001 * (t - prevTime));
  prevTime = t;
  if (!document.hidden && !document.querySelector("dialog[open]")) {
    cross14 && animateDoors34(dt);
    if (inPhoto) dirty && paint(); else if (walkingAuto) guide(dt); else {
      const down = k => keyDown.has(k) ? 1 : 0;
      let f = joyY + down("KeyW") + down("ArrowUp") - down("KeyS") - down("ArrowDown"), r = joyX + down("KeyD") - down("KeyA");
      if (down("ArrowLeft") || down("ArrowRight")) {
        yaw += 1.52 * dt * (down("ArrowRight") - down("ArrowLeft"));
        dirty = !0;
      }
      let n = Math.max(1, Math.hypot(f, r));
      Math.abs(f) + Math.abs(r) > .025 && advance((f * Math.sin(yaw) + r * Math.cos(yaw)) / n, (-f * Math.cos(yaw) + r * Math.sin(yaw)) / n, dt * (down("ShiftLeft") || down("ShiftRight") ? 5.95 : 3.36));
    }
    if (dirty) {
      paint();
      spot();
    } else cross14 && !inPhoto && !wind33.paused && (wind33.animated || rip32.level) && t - wind33.prev >= (quality.name === "low" ? 70 : 31) && draw33(t, !0);
  }
  requestAnimationFrame(update);
}
