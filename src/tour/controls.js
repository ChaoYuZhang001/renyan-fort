let px, pz, ph, yaw, tilt, soundContext, master, noiseBuf, hintTimer, walkingAuto = !1, way = 1, walked = 0, prevTime = 0, lastName = "", soundOn = !1, bob = 0;

const keyDown = new Set, coarse = matchMedia("(pointer:coarse)").matches || innerWidth < 760;

let joyX = 0, joyY = 0, drag = null, joyPointer = null, stepAt = 0, lastTouch = 0;

function fit() {
  if (renderer) {
    camera.aspect = innerWidth / innerHeight;
    camera.fov = innerWidth < innerHeight ? 78 : 64;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(quality.dpr, devicePixelRatio, Math.sqrt(quality.pixels / (innerWidth * innerHeight))));
    renderer.setSize(innerWidth, innerHeight, !1);
    if (cross14 && mark27() >= 0) {
      const p = front27(gates18[mark27()]);
      stops[lastSpotIndex] = p;
      px = p[1];
      pz = p[2];
    }
    dirty = !0;
  }
}

function openPane(n) {
  stopAuto();
  resetKeys();
  $(n).showModal();
  $(n).scrollTop = 0;
}

function resetKeys() {
  keyDown.clear();
  drag = null;
  releaseJoy();
}

function full() {
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {});
}

function clean() {
  document.body.classList.toggle("clean");
}

function tell(s) {
  clearTimeout(hintTimer);
  $("alert").textContent = s;
  $("alert").style.opacity = 1;
  hintTimer = setTimeout(() => $("alert").style.opacity = 0, 1700);
}

function stopAuto() {
  if (cross14 && loft34.route) {
    loft34.route = null;
    dirty = !0;
    bob = 0;
  }
  descending22 = !1;
  action22 = null;
  if (spiral18) {
    const top = ph >= 9.2;
    spiral18 = 0;
    px = KX;
    pz = KZ - (top ? 1.94 : 2.53);
    ph = top ? 11.4 : 7;
    bob = 0;
    dirty = !0;
  }
  walkingAuto = !1;
  $("start").textContent = "沿街走一圈　›";
}

function jumpTo(i) {
  if (cross14) {
    wind33.zoom = 1;
    $("scale33") && ($("scale33").textContent = "1×");
  }
  zoomed14 = !1;
  cross14 && stops27.includes(i) && (stops[i] = front27(gates18[stops27.indexOf(i)]));
  clearTimeout(hintTimer);
  $("alert").style.opacity = 0;
  onTower = !1;
  lastStreet = null;
  lastSpotIndex = i;
  stopAuto();
  resetKeys();
  $("jump").open && $("jump").close();
  let [name, x, z, a, p, h = 0] = stops[i];
  px = x;
  pz = z;
  ph = h;
  yaw = a;
  tilt = p;
  bob = 0;
  renderer && sunAt(px, pz);
  dirty = !0;
  lastName = name;
  $("here").textContent = name;
}

function toggleAudio() {
  if (!soundContext) {
    const c = soundContext = new AudioContext;
    master = c.createGain();
    master.gain.value = .01;
    master.connect(c.destination);
    let buf = noiseBuf = c.createBuffer(1, 4 * c.sampleRate, c.sampleRate), a = buf.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = 2 * Math.random() - 1;
    let loop = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = "lowpass";
    f.frequency.value = 630;
    g.gain.value = .213;
    loop.buffer = buf;
    loop.loop = !0;
    loop.connect(f);
    f.connect(g);
    g.connect(master);
    loop.start();
    let osc = c.createOscillator(), gain = c.createGain();
    osc.frequency.value = .153;
    gain.gain.value = 345;
    osc.connect(gain);
    gain.connect(f.frequency);
    osc.start();
  }
  soundContext.resume();
  soundOn = !soundOn;
  master.gain.setTargetAtTime(soundOn ? .5 : 0, soundContext.currentTime, .08);
  $("sound").textContent = soundOn ? "关声音" : "开声音";
}

function footsteps() {
  if (!soundOn) return;
  let c = soundContext, s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(), t = c.currentTime;
  s.buffer = noiseBuf;
  f.type = "lowpass";
  f.frequency.value = ph > 0 ? 900 : shopFloor15(px, pz) > .1 ? 780 + 105 * Math.random() : 480 + 210 * Math.random();
  s.connect(f);
  f.connect(g);
  g.connect(master);
  g.gain.setValueAtTime(.65, t);
  g.gain.exponentialRampToValueAtTime(1e-4, t + .244);
  s.start(t, 3 * Math.random(), .27);
}

function releaseJoy() {
  joyX = joyY = 0;
  joyPointer = null;
  $("stick").style.transform = "";
}

function joyMove(e) {
  if (e.pointerId !== joyPointer) return;
  const r = $("joy").getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.max(35, Math.hypot(x, y));
  joyX = x / d;
  joyY = -y / d;
  $("stick").style.transform = "translate(" + 34 * joyX + "px," + 34 * -joyY + "px)";
}

$("joy").onpointerdown = e => {
  stopAuto();
  joyPointer = e.pointerId;
  $("joy").setPointerCapture(e.pointerId);
  joyMove(e);
};

$("joy").onpointermove = joyMove;

$("joy").onpointerup = $("joy").onpointercancel = $("joy").onlostpointercapture = releaseJoy;

view.onpointerdown = e => {
  if (0 === e.button) {
    stopAuto();
    view.setPointerCapture(e.pointerId);
    drag = [ e.clientX, e.clientY, e.pointerId ];
    if ("touch" === e.pointerType) {
      let now = performance.now();
      lastTouch && now - lastTouch < 280 && clean();
      lastTouch = now;
    }
  }
};

view.onpointermove = e => {
  if (drag && drag[2] === e.pointerId) {
    yaw -= .0044 * (e.clientX - drag[0]) / wind33.zoom;
    tilt = clamp(tilt + .0039 * (e.clientY - drag[1]) / wind33.zoom, -1.52, cross14 ? .5 * Math.PI : 1.53);
    drag = [ e.clientX, e.clientY, e.pointerId ];
    dirty = !0;
  }
};

view.onpointercancel = view.onpointerup = view.onlostpointercapture = e => {
  drag?.[2] === e.pointerId && (drag = null);
};

view.ondblclick = e => {
  coarse && 0 !== navigator.maxTouchPoints || clean();
};

view.oncontextmenu = e => e.preventDefault();

view.onwheel = e => {
  e.preventDefault();
  stopAuto();
  cross14 && (e.ctrlKey || e.altKey) ? magnify33(wind33.zoom * Math.exp(.002 * -e.deltaY)) : advance(Math.sin(yaw), -Math.cos(yaw), clamp(.012 * -e.deltaY, -2, 2));
};

addEventListener("keydown", e => {
  if (!document.querySelector("dialog[open]")) if ("KeyG" !== e.code || e.repeat || !doors34.near) if ("KeyG" !== e.code || e.repeat || !$("oper25") || $("oper25").hidden) {
    "KeyH" !== e.code || e.repeat || clean();
    if ("Escape" === e.code) {
      stopAuto();
      document.body.classList.remove("clean");
    }
    "KeyM" !== e.code || e.repeat || plan18();
    "KeyF" !== e.code || e.repeat || full();
    if ("Space" === e.code && !e.repeat) {
      e.preventDefault();
      begin();
    }
    if ([ "KeyW", "KeyS", "KeyD", "KeyA", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "ShiftLeft", "ShiftRight" ].includes(e.code)) {
      e.preventDefault();
      stopAuto();
      keyDown.add(e.code);
    }
  } else setDoor25(!open25); else moveDoor34();
});

addEventListener("keyup", e => keyDown.delete(e.code));

addEventListener("blur", resetKeys);

addEventListener("resize", fit);

function advance(dx, dz, amt) {
  if (cross14 && !inPhoto && !walkingAuto) {
    const t = place34(px, pz, ph, 8.1);
    if (t) return function(t, dx, dz, amt) {
      const n = Math.max(1, Math.ceil(Math.abs(amt) / .033)), bx = px, bz = pz;
      for (let j = 0; j < n; j++) {
        const step = (u, v) => {
          let x = px + u, z = pz + v, xx = x - t.x, zz = z - t.z;
          let hh = height34(t, xx, zz, ph);
          if (null === hh) {
            if (ph > .178 || !passes(x, z, 0)) return;
            hh = 0;
          }
          if (!(Math.abs(hh - ph) > .189)) {
            px = x;
            pz = z;
            ph = hh;
          }
        };
        dx && step(dx * amt / n, 0);
        dz && step(0, dz * amt / n);
      }
      const length = Math.hypot(px - bx, pz - bz);
      if (length) {
        walked += length;
        if (walked > stepAt) {
          footsteps();
          stepAt = walked + (ph > .03 ? .341 : .714);
        }
        bob = .012 * Math.sin(9 * walked);
        dirty = !0;
        Math.hypot(px - sun.target.position.x, pz - sun.target.position.z) > 17 && sunAt(px, pz);
      }
    }(t, dx, dz, amt * (ph > 0 ? .396 : .883));
  }
  if (cross14 && !onTower && !inPhoto && !walkingAuto && mark27() >= 0) {
    jumpTo(58 + mark27());
    spot();
    return;
  }
  if (cross14 && !onTower && !inPhoto && !walkingAuto && [ 75, 76, 114, 115 ].includes(lastSpotIndex) && ph > 0) {
    jumpTo(lastSpotIndex >= 76 ? 1 : 62);
    return;
  }
  if (inPhoto) return;
  if (onTower) return function(dx, dz, amt) {
    let steps = Math.ceil(Math.abs(amt) / .07);
    let before = walked;
    for (let i = 0; i < steps; i++) {
      let x = px + dx * amt / steps, z = pz + dz * amt / steps;
      if (circuit(x, pz)) {
        walked += Math.abs(px - x);
        px = x;
      }
      if (circuit(px, z)) {
        walked += Math.abs(pz - z);
        pz = z;
      }
    }
    if (walked > stepAt) {
      footsteps();
      stepAt = walked + .68;
    }
    if (before !== walked) {
      bob = .014 * Math.sin(8 * walked);
      dirty = !0;
    }
  }(dx, dz, .54 * amt);
  homeLabel(px, pz) && !walkingAuto && (amt *= pz < 23.41 ? .52 : .8);
  let n = Math.ceil(Math.abs(amt) / .105);
  for (let i = 0; i < n; i++) {
    let x = px + dx * amt / n, z = pz + dz * amt / n, h = elevation(x, pz, ph);
    if (Math.abs(h - ph) < .22 && passes(x, pz, h)) {
      px = x;
      ph = h;
    }
    h = elevation(px, z, ph);
    if (Math.abs(h - ph) < .22 && passes(px, z, h)) {
      pz = z;
      ph = h;
    }
  }
  walked += Math.abs(amt);
  if (walked > stepAt) {
    footsteps();
    stepAt = walked + .799;
  }
  bob = .019 * Math.sin(7.86 * walked);
  Math.hypot(px - sun.target.position.x, pz - sun.target.position.z) > 22.5 && sunAt(px, pz);
  dirty = !0;
}
