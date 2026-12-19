$("ceiling14").hidden = !1;

$("zoomPaint").onclick = () => {
  const zoom = !zoomed14;
  jumpTo(25);
  zoomed14 = zoom;
  spot();
};

$("ceiling14").onclick = () => {
  if (!onTower && Math.abs(px) < 2.2 && Math.abs(pz) < 2.2 && tilt > 1.12) {
    stopAuto();
    tilt = .066;
    dirty = !0;
    spot();
  } else {
    jumpTo(25);
    spot();
  }
};

for (const i of [ 26, 25, 27 ]) {
  const b = document.createElement("button");
  b.textContent = stops[i][0];
  b.onclick = () => jumpTo(i);
  $("lanes").append(b);
}

const h = document.createElement("section");

h.id = "shops15";

h.innerHTML = '<button id="tour15" style="margin:12px 0 2px;background:#824026;color:white">逛两家铺子和后院　›</button><h3>东侧 · 粮杂铺</h3><div id="dry15"></div><h3>西侧 · 布铺</h3><div id="silk15"></div><h3>正街 · 歇脚处</h3><div id="rest15"></div>';

$("shop-body").append(h);

$("tour15").onclick = walk15;

for (let [k, ids] of [ [ "dry15", [ 29, 30, 33, 31, 32, 41 ] ], [ "silk15", [ 34, 38, 35, 36, 37 ] ], [ "rest15", [ 28, 39, 40 ] ] ]) for (let i of ids) {
  const b = document.createElement("button");
  b.textContent = stops[i][0];
  b.onclick = () => jumpTo(i);
  $(k).append(b);
}

const q = document.createElement("button");

q.id = "street15";

q.textContent = "逛商铺";

q.onclick = walk15;

q.style.cssText = "background:#eedcb4;color:#342719";

$("visit").before(q);

const css = document.createElement("style");

css.textContent = "#shops15>div{display:flex;flex-wrap:wrap;gap:4px}#shops15>div button{background:#e5dcc9;padding:6px 11px}#shops15>div button:hover{background:#cdb687}#shops15 h3{margin:12px 0 6px}#shops15{border-bottom:1px solid #d6ccbb;padding-bottom:12px}#visit{background:none;color:white}#visit:hover{background:#ede1ca;color:#34281c}@media(max-width:396px){#more button{padding:5px 6px;font-size:11px}}";

document.head.append(css);

const bar = document.createElement("div");

bar.className = "hud";

bar.id = "compare18";

bar.hidden = !0;

document.body.append(bar);

const quick22 = $("quick22");

const jump22 = (parent, caption, method) => {
  const b = document.createElement("button");
  b.textContent = caption;
  b.onclick = () => {
    $("jump").open && $("jump").close();
    $("nav22")?.open && $("nav22").close();
    method();
    spot();
  };
  parent.append(b);
  return b;
};

const h22 = (parent, t) => {
  const title = document.createElement("h3");
  title.textContent = t;
  parent.append(title);
};

h22(quick22, "从市楼出发");

jump22(quick22, "登上市楼 ›", () => travel34(loft34.buildings[0], null, !0)).className = "dark22";

jump22(quick22, "到魁星楼 ›", () => tour16(tower17));

jump22(quick22, "到下西门 ›", () => tour16(trails21[0]));

jump22(quick22, "到下东门 ›", () => tour16(trails21[2]));

jump22(quick22, "到正南门 ›", () => tour16(trails21[1]));

for (const id of [ 113, 25, 76, 78, 72, 114, 115 ]) jump22(quick22, stops[id][0], () => jumpTo(id));

const climb = document.createElement("button");

climb.textContent = "上城墙";

climb.onclick = () => {
  const mode = mode22();
  if (["登城墙","继续登墙","下城墙","墙上选路"].includes(mode)) return context22();
  walk22("steps");
};

$("more").prepend(climb);

jump22(quick22, "杨树林 · 位置示意", () => { jumpTo(more24.get("#poplars")); spot(); });

h22(quick22, "八处登城石阶 · 位置推演");
const stairNote = document.createElement("small");
stairNote.textContent = "选一处前往梯脚，再点「登城墙」或按 E。旧时梯道的数量和位置待考。";
quick22.append(stairNote);
for (const stair of stairways) jump22(quick22, stair.title, () => jumpTo(stairStop(stair)));

for (const [text, mode] of [ [ "就近登墙", "steps" ], [ "环行七门", "loop" ], [ "就近下墙", "down" ] ]) jump22(quick22, text + "　›", () => walk22(mode)).className = "dark22";

jump22(quick22, "墙顶选路", () => {
  $("jump").close();
  openPane("nav22");
});

const nav = document.createElement("dialog");

nav.id = "nav22";

nav.innerHTML = '<button class="x" onclick="this.parentNode.close()">返回 ×</button><h2>沿堡墙走</h2>';

document.body.append(nav);

jump22(nav, "继续自由走", () => nav.close());

jump22(nav, "从石阶绕行七门　›", () => walk22("loop")).className = "dark22";

jump22(nav, "从最近的石阶下墙　›", () => walk22("down"));

h22(nav, "直接前往");

for (const id of [ 110, 56, 57 ]) jump22(nav, stops[id][0], () => jumpTo(id));

for (const g of gates18) jump22(nav, g.title + "墙头", () => {
  jumpTo(110);
  [px, pz] = g.E.q(g.t + 10.94);
  yaw = .5 * -Math.PI - g.a;
  tilt = .044;
  sunAt(px, pz);
  dirty = !0;
});

coarse && ($("hint").textContent = "摇杆走动　·　拖动环顾");
