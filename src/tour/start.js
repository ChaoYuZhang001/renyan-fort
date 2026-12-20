window.ready = !1;

(async function() {
  if (!renderer) throw Error("WebGL");
  fit();
  populate();
  !function() {
    if (cross14) {
      stops[63][4] = .389;
      for (const [target, src] of [ [ 10, 63 ], [ 11, 64 ], [ 12, 65 ], [ 13, 110 ] ]) stops[target] = [ ...stops[src] ];
      stops[14] = [ "正南门墙上", ...gates18[3].at(0), 1.57, -.122, wallPlan.height ];
    }
    stops[116] = [ "两户院门", .16, 29.62, 0, .196 ];
    stops[117] = [ "正街 · 望市楼", .114, 22.29, -.007, .235 ];
    const walk = document.createElement("button");
    walk.id = "houses23";
    walk.textContent = "走进东院和西院　›";
    walk.style.cssText = "background:#39574e;color:#fff;margin:10px 0 2px 4px";
    walk.onclick = walkHomes23;
    const card = document.createElement("section");
    card.id = "near23";
    const heading = document.createElement("h3");
    heading.textContent = "正街 · 铺面与民居";
    card.append(heading);
    const shops = $("tour15");
    shops.textContent = "逛铺子和后坊　›";
    shops.style = "";
    walk.style = "";
    for (let b of [ shops, walk ]) {
      b.className = "dark22";
      card.append(b);
    }
    for (let [k, i] of [ [ "市楼（寺楼）", 117 ], [ "粮杂铺", 30 ], [ "布铺", 35 ], [ "东院", 16 ], [ "西院", 21 ], [ "西院门楼", 20 ], [ "炕房", 17 ], [ "灶房", 19 ] ]) {
      const b = document.createElement("button");
      b.textContent = k;
      b.onclick = () => jumpTo(i);
      card.append(b);
    }
    $("road16").prepend(card);
    const rule = document.createElement("style");
    rule.textContent = "#road16 #near23{border-bottom:1px solid #d6ccbb;padding-bottom:13px;margin-bottom:13px}#road16 #near23 h3{margin:0 0 8px}#road16 #near23 .dark22{font-size:inherit;line-height:1.5;padding:.42em .81em}#road16 #near23 .dark22:hover{background:#64462f}";
    document.head.append(rule);
    for (let [title, i] of [ [ "两户院门", 116 ], [ "正街望市楼", 117 ] ]) {
      const b = document.createElement("button");
      b.textContent = title;
      b.onclick = () => jumpTo(i);
      $("rest15").append(b);
    }
  }();
  travel24();
  for (const stair of stairways) {
    const main = stair === southStairs;
    const bottom = main ? 65 : stops.push([stair.title,...stair.route[0],stair.yaw,.16])-1;
    more24.set("#"+stair.id,bottom);
    stair.wallStop = main ? stops.findIndex(s => s[0] === "南墙墙顶") :
      stops.push([stair.title+"上口",...stair.route[3],stair.yaw-Math.PI/2,-.24,wallPlan.height])-1;
  }
  !function() {
    const group = document.createElement("details");
    group.id = "plates27";
    const sum = document.createElement("summary");
    sum.textContent = "七门题额与供奉";
    group.append(sum);
    const read = document.createElement("small");
    read.textContent = "点门名近看题额，再到门楼或更夫窑走走。";
    group.append(read);
    for (const [i, g] of gates18.entries()) {
      const [label, words, record] = tablets27[i];
      const k = 4 === i ? 73 : stops.length;
      stops[k] = front27(g);
      stops27.push(k);
      more24.set("#tablet-" + (i + 1), k);
      const row = document.createElement("div");
      const b = document.createElement("button");
      b.textContent = label + " · " + words;
      b.onclick = () => {
        jumpTo(k);
        spot();
      };
      const note = document.createElement("span");
      note.textContent = record;
      const detail = document.createElement("div");
      detail.append(note);
      const actions = document.createElement("div");
      for (const [label28, slug] of [ [ 3 === i ? "登门楼" : "看供像", "niche" ], [ "更夫窑", "cave" ] ]) {
        const button = document.createElement("button");
        button.textContent = label28;
        button.className = "below28";
        button.onclick = () => {
          jumpTo(more24.get("#" + slug + "-" + (i + 1)));
          spot();
        };
        actions.append(button);
      }
      detail.append(actions);
      row.append(b, detail);
      group.append(row);
    }
    more24.set("#inscription", stops27[0]);
    more24.set("#sha", 73);
    more24.set("#shagu", 73);
    const menu = $("routes24");
    menu.insertBefore(group, menu.querySelector("details"));
    const style = document.createElement("style");
    style.textContent = "#plates27>div{display:grid;grid-template-columns:minmax(132px,max-content) 1fr;align-items:center;column-gap:7px;border-bottom:1px solid #d8d0bf70;padding:.3em 0}#plates27>div>span{font-size:13px;line-height:1.6;color:#534938}#plates27>div>button{margin:0;text-align:left}#plates27>small{display:block;margin:2px 0 7px}#compare18:not([hidden]){bottom:12%;gap:2px;max-width:96vw;align-items:center}#compare18 [hidden]{display:none!important}#compare18 button{font-size:14px;padding:7px 12px}#compare18 button:focus-visible{outline:2px solid #f4d08f}@media(max-width:570px){#compare18:not([hidden]){bottom:25%!important}#compare18 button{font-size:13px;padding:6px 9px}}@media(max-height:540px){#compare18:not([hidden]){bottom:6%!important}}";
    document.head.append(style);
    const bar = $("compare18");
    function option(name, fn, id) {
      const b = document.createElement("button");
      b.textContent = name;
      b.onclick = fn;
      bar.append(b);
      return b;
    }
    option("楼上", () => {
      const i = mark27();
      jumpTo(more24.get("#niche-" + (i + 1)));
      spot();
    });
    option("回看门楼", () => {
      const i = mark27();
      jumpTo(58 + Math.max(0, i));
      spot();
    });
    style.textContent += "#plates27>div>div{font-size:12.5px;line-height:1.65;padding:5px 0}#plates27 a{display:inline-block;font-size:12px;line-height:2;text-decoration:underline;text-underline-offset:3px;color:inherit}#plates27 button.below28{font-size:12px;padding:3px 9px;margin:4px 4px 0 0}#editions28 small{display:block;line-height:1.72;margin:.55em 0}#editions28 a,#routes24 small a{display:inline-block;margin-right:.8em;color:#74371d;text-decoration:underline;text-underline-offset:3px}#editions28 h4{font-size:14px;color:#735339;margin:1.05em 0 .22em}";
  }();
  !function() {
    let nav = document.createElement("div");
    nav.id = "lens33";
    nav.innerHTML = '<button id="minus33" title="缩小（－）" aria-label="缩小">−</button><button title="还原视角（0）" id="scale33">1×</button><button id="plus33" title="放大（＋）" aria-label="放大">＋</button><button id="air33" title="暂停或继续风和水（V）" aria-pressed="false">风动</button>';
    const style = document.createElement("style");
    style.textContent = "#lens33{position:fixed;bottom:calc(19px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;gap:0;align-items:center;z-index:12;border:1px solid #f6e9d433;border-radius:24px;background:#1e2a26bf;box-shadow:0 3px 12px #161f1a22;backdrop-filter:blur(8px);padding:2px 5px}#lens33 button{display:grid;place-items:center;min-width:34px;height:32px;margin:0;padding:0 5px;background:none;border:0;border-radius:18px;font:17px/1 sans-serif;color:#fffdf2;box-shadow:none}#lens33 button:hover{background:#fff2}#lens33 #scale33{font-size:14px;min-width:39px;font-variant-numeric:tabular-nums}#lens33 #air33{font-size:13px;padding:0 12px;border-left:1px solid #fff4;border-radius:0 17px 17px 0}body.clean #lens33,#lens33[hidden]{display:none} @media(max-width:620px){#lens33{bottom:calc(20px + env(safe-area-inset-bottom));left:50%}#lens33 button{min-width:31px;height:30px}}";
    style.textContent += "#hint{bottom:68px;font-size:12px} #alert{bottom:94px} @media(max-width:810px),(pointer:coarse){#hint{bottom:163px;right:12px;max-width:52vw} #lens33{bottom:calc(77px + env(safe-area-inset-bottom));left:auto;right:3%;transform:none}#alert{bottom:134px}} @media(max-height:490px){#hint{display:none}#lens33{bottom:76px}}";
    document.head.append(style);
    document.body.append(nav);
    nav.addEventListener("pointerup", e => {
      "BUTTON" === e.target.tagName && e.target.blur();
    });
    const shift = x => magnify33(0 === x ? 1 : wind33.zoom * (x > 0 ? 1.5 : 1 / 1.5));
    $("minus33").onclick = () => shift(-1);
    $("plus33").onclick = () => shift(1);
    $("scale33").onclick = () => shift(0);
    $("air33").onclick = () => {
      let pause = wind33.paused = !wind33.paused;
      $("air33").textContent = pause ? "已暂停" : "风动";
      $("air33").setAttribute("aria-pressed", String(pause));
      dirty = !0;
    };
    const touches = new Map;
    let span = 0, start = 1;
    const distance = () => {
      const [a, b] = touches.values();
      return Math.hypot(a[0] - b[0], a[1] - b[1]);
    };
    function pinch(e) {
      if ("touch" === e.pointerType && !inPhoto) {
        if ("pointerdown" === e.type) touches.set(e.pointerId, [ e.clientX, e.clientY ]); else {
          if ("pointermove" !== e.type || !touches.has(e.pointerId)) {
            touches.delete(e.pointerId);
            span = 0;
            return;
          }
          touches.set(e.pointerId, [ e.clientX, e.clientY ]);
        }
        if (2 === touches.size) {
          if ("pointerdown" === e.type) {
            view.setPointerCapture(e.pointerId);
            span = Math.max(1, distance());
            start = wind33.zoom;
            drag = null;
            lastTouch = 0;
          }
          e.stopImmediatePropagation();
          e.preventDefault();
          span && magnify33(start * distance() / span);
        }
      }
    }
    for (let kind of [ "pointerdown", "pointermove", "pointerup", "pointercancel", "lostpointercapture" ]) view.addEventListener(kind, pinch, !0);
    addEventListener("keydown", e => {
      if (!(inPhoto || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]"))) {
        "KeyV" !== e.code || e.repeat || $("air33").click();
        if ([ "Equal", "NumpadAdd", "Minus", "NumpadSubtract", "Digit0", "Numpad0" ].includes(e.code)) {
          e.preventDefault();
          shift(/0$/.test(e.code) ? 0 : /Minus|Subtract/.test(e.code) ? -1 : 1);
        }
      }
    });
  }();
  jumpTo(113);
  !function() {
    $("sunTime").onclick = () => daylight((timeIndex + 1) % 3);
    $("upstairs").onclick = context22;
    document.addEventListener("keydown", e => {
      if (!document.querySelector("dialog[open]") && !e.repeat) {
        "KeyE" !== e.code || e.repeat || context22();
        "KeyT" === e.code && daylight((timeIndex + 1) % 3);
      }
    }, !0);
    daylight(1);
    focusLabel();
  }();
  !function() {
    window.wick = new T.PointLight(16755281, 0, 3.2, 1.8);
    wscene.add(window.wick);
    $("visit").onclick = () => {
      !onTower && !inPhoto && homeLabel(px, pz) && pz < 23.36 ? jumpTo(px > 0 ? 15 : 20) : enterHome();
    };
    $("lighting").onclick = () => {
      lampsOn = !lampsOn;
      dirty = !0;
    };
    familySpots.forEach(([k], i) => {
      const b = document.createElement("button");
      b.textContent = k;
      b.onclick = () => jumpTo(i + 15);
      $(i < 5 ? "eastRooms" : "westRooms").append(b);
    });
  }();
  for (const i of [ 90, 91, 92, 94, 95 ]) {
    const b = document.createElement("button");
    b.textContent = stops[i][0];
    b.onclick = () => jumpTo(i);
    $("outside").append(b);
  }
  for (const [container, labels] of [ [ "eastRooms", [ 15, 16, 17, 18, 19 ] ], [ "westRooms", [ 20, 21, 22, 23, 24 ] ] ]) for (const i of labels) {
    const b = document.createElement("button");
    b.textContent = stops[i][0];
    b.onclick = () => jumpTo(i);
    $(container).append(b);
  }
  window.fortData.images = {};
  window.fortData.restore = () => {
    resetKeys();
    rip32.rtt?.dispose();
    rip32.rtt = null;
    renderer.shadowMap.needsUpdate = true;
    fit();
    dirty = true;
    if (window.ready) paint();
  };
  if (window.fortData.lost) await new Promise(resolve => view.addEventListener("webglcontextrestored", resolve, {once:true}));
  installRegistry43();
  gotoPublic();
  paint();
  spot();
  if (window.fortData.failed || window.fortData.lost) return;
  window.fortData.firstFrameMs = Math.round(performance.now());
  window.ready = !0;
  $("cover").hidden = !0;
  document.body.classList.add("ready");
  window.fortData.tables = [];
  window.addEventListener("hashchange", gotoPublic);
  requestAnimationFrame(update);
  setTimeout(() => $("hint").style.opacity = 0, 6300);
})().catch(window.tourError);
