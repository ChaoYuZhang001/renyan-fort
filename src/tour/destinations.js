function travel24() {
  const sec = document.createElement("section");
  sec.id = "routes24";
  const el = (parent, type, txt, fn) => {
    let e = document.createElement(type);
    e.textContent = txt;
    fn && (e.onclick = fn);
    parent.append(e);
    return e;
  };
  const go = (where, caption, k) => el(where, "button", caption, () => {
    jumpTo(k);
    spot();
  });
  const tour = (where, txt, fn) => {
    let b = el(where, "button", txt, fn);
    b.className = "dark22";
    return b;
  };
  const entry = (key, ...arr) => {
    let i = stops.push(arr) - 1;
    more24.set("#" + key, i);
    return i;
  };
  const fgroup = (label, opened = !1) => {
    let r = el(sec, "details", "");
    r.open = opened;
    el(r, "summary", label);
    return r;
  };
  const style = document.createElement("style");
  style.textContent = "#routes24{border-block:1px solid #d2c5ae;margin:11px 0 15px;padding:6px 0 9px}#routes24 summary{font-size:15px;cursor:pointer;color:#335046;font-weight:600;line-height:2.45}#routes24 details+details{border-top:1px solid #ddd5c6}#routes24 details[open]{padding-bottom:9px}#routes24 button{margin:3px 5px 5px 0}#routes24 .dark22{background:#34534c;color:#fff;padding:.44em .96em}#routes24 small{line-height:1.65}";
  document.head.appendChild(style);
  const caption = [ "王家巷", "西巷", "北片院落", "楼东街", "常祠片区", "曹祠片区", "木作坊", "油坊", "铁作坊" ];
  const aim = (s, a, b) => [ s.X + a * s.s, s.Z + b * s.s, s.phi, .037 ];
  for (let j of samples24) {
    let index = entry(j.role, caption[j.key] + " · 院门", ...aim(j, 0, j.south + 2.873));
    j.entry = index;
    j.caption = caption[j.key];
    j.inner = entry(j.role + "-in", caption[j.key] + " · 正房", j.X, j.Z + j.s * (j.front - 1.288), j.phi, -.131);
    if (j.key < 6) {
      let side = j.key % 2 ? -1 : 1, px = j.right - 3.881;
      j.bed = entry(j.role + "-kang", caption[j.key] + " · 炕房", j.X + j.s * side * px, j.Z + j.s * (j.front - 2.743), j.phi + side * Math.PI * .5, -.337);
    }
  }
  const follow = j => {
    const i = j.key, turn = i % 2 ? -1 : 1;
    prepare34(1e4 + i, 2e4 + i);
    const A = (x, z, yaw, tilt, d) => [ j.X + x * j.s, j.Z + j.s * z, j.phi + yaw, tilt, d ];
    const r = [ A(0, j.south + 2.873, 0, .081, .54), A(0, j.south - 2.71, 0, .07, .28), A(0, j.front + 5.65, 0, .098, .83), A(0, j.front + .21, 0, -.071, .39), A(0, j.front - 2.743, 0, -.147, 1.43) ];
    i < 6 && r.push(A(0, j.front - 2.743, 1.57 * turn, -.064, .649), A(turn * (j.right - 3.881), j.front - 2.743, 1.571 * turn, -.318, 1.76));
    r.local24 = !0;
    tour16(r);
    lastSpotIndex = j.entry;
    spot();
  };
  const editions28 = fgroup("楼阁、竖笔与空地");
  editions28.id = "editions28";
  const b28 = name => el(editions28, "h4", name);
  const note28 = s => el(editions28, "small", s);
  b28("市楼（寺楼）");
  go(editions28, "四街交会", 51);
  go(editions28, "顶层洪钟", 76);
  note28("市楼与寺楼是同一座楼，另称紫薇楼、北极楼。民国九年集资建成。当前楼基宽 " + 2 * cityHalf28 + " 米，高约 4 米。");
  !function(entry, go, tour, el, parent) {
    const st = document.createElement("style");
    st.textContent = "#more:not(.climbing34) .room34{display:none!important}#more.climbing34 > :not(.room34):not(#upstairs):not(#sunTime){display:none!important} #status34{font-size:12px;letter-spacing:.09em;padding:0 9px;color:#edce95}#more.climbing34 #upstairs{background:#eee4c9;color:#392613}#more.climbing34 button:disabled{display:none}#more.climbing34 button[hidden]{display:none!important} #j34 small{line-height:1.65} @media(max-width:630px){#more.climbing34 #sunTime{display:none}#status34{font-size:11px;padding:0 4px}}";
    document.head.append(st);
    const bars = [ [ "span", "status34" ], [ "button", "lower34" ], [ "button", "next34" ] ];
    for (const [type, id] of bars) {
      const v = document.createElement(type);
      v.id = id;
      v.className = "room34";
      $("more").insertBefore(v, $("upstairs"));
    }
    const section = document.createElement("div");
    section.id = "j34";
    const direct = [];
    for (const t of loft34.buildings) {
      const targets = targets34(t), stops34 = [];
      el(section, "h4", "市楼 · 登阁听风");
      for (let i = 0; i < targets.length; i++) {
        const goal = targets[i];
        if (!goal) continue;
        const slug = "city-" + (0 === i ? "steps" : i === targets.length - 1 ? "top" : "room" + (i - 1));
        const [x, z, h, head, p] = goal;
        const id = entry(slug, t.name + " · " + t.levels[i].name, t.x + x, t.z + z, head, p, h);
        stops34.push(id);
      }
      direct.push([ t.name, stops34[1] ]);
      tour(section, "循石阶登楼 ›", () => travel34(t, null, !0));
      for (let [j, k] of stops34.entries()) go(section, [ "侧门前", "木阁一层", "木阁二层", "钟旁" ][j], k);
      el(section, "small", "穿过砖券门洞，拾级登上三层木阁，顶层悬有洪钟。");
    }
    parent.append(section);
    const card = document.createElement("div");
    card.id = "entry34";
    for (const [name, id] of direct) go(card, name + "室内", id);
    $("quick22") ? $("quick22").prepend(card) : $("jump").querySelector("h2").after(card);
  }(entry, go, tour, el, editions28);
  b28("东南弧墙 · 魁星楼");
  go(editions28, "观文楼匾与楹联", entry("kui-ne", "奎星阁 · 东北题额", KX + 3.774, KZ - 3.746, -2.357, -.06, 7));
  go(editions28, "魁星像", entry("deity", "二层 · 魁星点斗", KX + 1.51, KZ + 1.336, -1.281, .072, 11.4));
  tour(editions28, "沿通天柱登楼 ›", spiralStart18);
  b28("门楼与庙宇");
  for (let [i, g] of gates18.entries()) {
    let tall = innerHeight > innerWidth;
    entry("niche-" + (i + 1), g.title + " · " + niches28[i], ...g.E.q(g.t, -1.028), Math.PI - g.a, -.117, 7);
    entry("cave-" + (i + 1), g.title + " · 更夫窑", ...g.E.q(g.t + 3.88 * caveSign30(), tall ? -12.5 : -10.93), Math.PI - g.a, -.078);
  }
  go(editions28, "西墙 · 竖笔", 57);
  go(editions28, "西南门外影壁", 107);
  b28("空地与场院");
  note28("村志记载堡内空地约占三分之一。");
  for (const [key, n, x, z, a, t] of [ [ "field", "北墙内菜畦", 259, -662, -.91, -.105 ], [ "thresh", "李祠北 · 打谷场", 283, -160, 2.919, -.143 ], [ "sparse", "东南弧墙疏林", 283, 141, 2.395, .031 ], [ "garden-east", "中东门内", 310, -314, -1.271, -.087 ], [ "cao-field", "西南门内", -270, 111, 3.11, -.072 ] ]) go(editions28, n, entry(key, n, x, z, a, t));
  const econ28 = fgroup("兴国寺与牌楼");
  go(econ28, "石牌楼", 70);
  go(econ28, "张氏木牌楼", 68);
  go(econ28, "贾氏木牌楼", 69);
  go(econ28, "古槐与寺钟", entry("abbey-bell", "兴国寺 · 寺钟", -78.86, -61.49, -.659, .015));
  go(econ28, "露井", entry("abbey-well", "兴国寺 · 露井", -62.99, -41.78, .758, -.214));
  go(econ28, "尧柏与大殿", entry("cypress", "兴国寺 · 尧柏", -76.31, -83.83, -.384, .26));
  go(econ28, "进兴国寺", 78);
  go(econ28, "正殿铁佛", 111);
  const places = fgroup("巷里人家与作坊", !0);
  for (let j of samples24) tour(places, "走进" + j.caption + (3 === j.key ? "民居" : "") + " ›", () => follow(j));
  !function(entry, el, go, parent) {
    const b = document.createElement("button");
    b.id = "houseDoor34";
    b.className = "hud";
    b.hidden = !0;
    b.onclick = () => moveDoor34();
    document.body.append(b);
    const style = document.createElement("style");
    style.textContent = "#houseDoor34{position:fixed;left:50%;bottom:105px;transform:translateX(-50%);color:#f8ead5;padding:9px 17px;background:#223932eb;border:1px solid #fff6;font-size:13px;border-radius:22px;z-index:6;cursor:pointer;white-space:nowrap}#houseDoor34:hover{background:#efe6cf;color:#232119}#houseDoor34[hidden],.clean #houseDoor34{display:none!important}@media(max-width:810px),(pointer:coarse){#houseDoor34{left:auto;right:4%;bottom:calc(133px + env(safe-area-inset-bottom));transform:none}}";
    document.head.append(style);
    !function(entry, el, go, place) {
      const weight = g => {
        const yard = homes34.gates[g.plot], pair = 2 === homes34.all.filter(o => o.plot === g.plot && "wing" === o.kind).length;
        const tree = solids.some(w => Math.abs(w[1] - w[0] - .357) < 5e-4 && Math.abs((w[1] + w[0]) / 2 - yard.X) < 3.4 && Math.abs((w[2] + w[3]) / 2 - yard.Z) < 4.45);
        return Math.hypot(g.x, g.z) - (pair ? 900 : 0) - (tree ? 1050 : 0) - ("post23" === g.wood ? 380 : 0);
      };
      const scores = new Map(homes34.entries.map(q => [ q, weight(q) ]));
      const pool = homes34.entries.slice().sort((a, b) => scores.get(a) - scores.get(b));
      const mains = new Map(homes34.all.filter(q => "main" === q.kind).map(q => [ q.plot, q ]));
      let chosen;
      for (const q of pool) {
        const p = mains.get(q.plot);
        if (!p || q.c < 0 || Math.abs(p.x - q.x) < 1.8 || !homes34.all.some(k => "wing" === k.kind && k.plot === q.plot)) continue;
        const points = [ [ q.x, q.z + 3.585, 0, -.094, .64 ], [ q.x, q.z - 2.287, 0, -.096, .32 ], [ p.x, p.z + .5 * p.d + 4.16, 0, -.063, .545 ], [ p.x, p.z + .5 * p.d + 1.742, 0, -.123, .431 ], [ p.x, p.z + .322, .048, -.363, 1.29 ], [ p.x + .5 * p.w - 3.057, p.z + .176, .743, -.361, 1.67 ] ];
        if (points.every(([x, z], i) => {
          const [U, V] = points[Math.max(0, i - 1)], N = Math.ceil(Math.hypot(x - U, z - V) / .116) + 1;
          for (let j = 0; j <= N; j++) for (let dx of [ -.16, 0, .16 ]) if (!passes(U + (x - U) * j / N + dx, V + (z - V) * j / N, 0)) return !1;
          return !0;
        })) {
          chosen = {
            gate: q,
            room: p,
            points: points
          };
          break;
        }
      }
      if (!chosen) return;
      const {gate: q, room: room, points: points} = chosen;
      const id = entry("yard-door", "宅院大门", q.x + .243, q.z + 2.219, -.09, -.172);
      const at = entry("yard-walk", "从院门进正房", ...points[0].slice(0, 4));
      const start = () => {
        jumpTo(at);
        for (const h of [ q, room ]) doors34.all.get(h.id).target && moveDoor34(h);
        route = points;
        route.local24 = !0;
        route.toRoom34 = !0;
        way = 0;
        hold = 0;
        stuck = 0;
        walkingAuto = !0;
        dirty = !0;
        $("start").textContent = "停下自由走";
        $("hint").style.opacity = 0;
        tell("从院门走进正房，随时可停下");
      };
      homes34.example = {
        ...chosen,
        start: start
      };
      el(place, "button", "从院门走进正房 ›", start).className = "dark22";
      go(place, "宅院大门", id);
    }(entry, el, go, parent);
    const positions = [ [ "street", "street-door", "沿街木门" ], [ "main", "main-door", "正房门" ], [ "wing", "wing-door", "厢房门" ] ];
    const avoid = [];
    for (let [kind, slug, name] of positions) {
      const possible = homes34.all.filter(q => q.kind === kind && q.score > -20 && q.roll % 3 != 0);
      possible.sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z));
      const q = possible.find(q => {
        if ("street" === kind && q.w < 7 || avoid.includes(q.plot)) return !1;
        const [x, z] = rel34(q, q.u + .295, .5 * q.d + 2.119);
        return passes(x, z, 0) && !place34(x, z, 0, 9);
      });
      if (!q) continue;
      avoid.push(q.plot);
      const [x, z] = rel34(q, q.u + .295, .5 * q.d + 2.119);
      go(parent, name, entry(slug, name + " · 开合", x, z, -q.a - .117, -.184));
    }
    el(parent, "small", "面向房屋按 B 找门，走近后按 G 或点击按钮开合。");
  }(entry, el, go, places);
  const card34 = $("entry34");
  if (card34) {
    !function(el, card) {
      const s = finder34, dlg = document.createElement("dialog");
      dlg.id = "finder34";
      dlg.setAttribute("aria-labelledby", "fTitle34");
      dlg.innerHTML = '<button class="x" type="button">返回 ×</button><h2 id="fTitle34">附近找门</h2><div class="dKey34"><span>➤　你的位置与朝向</span><span>◎　选中的门</span><span>┄　步行路线</span></div><canvas id="diagram34" role="img" aria-label="附近民居示意图，北向上。点击房屋或门选择，也可用下方的列表。"></canvas><div class="row34"><select id="pick34" aria-label="按方位和直线距离选门"></select><button id="also34">看这户院门</button></div><div id="where34" role="status"></div><div class="actions34"><button id="walkDoor34">带我走到门前　›</button><button id="locate34">直接到门前</button></div><small>点房子或门，也可从列表选。列表显示到门口的直线距离，步行路线止于门前。门位与路线均为示意。</small>';
      document.body.append(dlg);
      const style = document.createElement("style");
      style.textContent = "#finder34{width:min(612px,95vw);max-height:94dvh;padding:21px 23px;color:#332e25;background:#f5f0e5}#finder34 h2{margin-bottom:10px}#diagram34{display:block;width:100%;height:clamp(220px,43dvh,398px);background:#faf6ec;outline:1px solid #cabfab;cursor:crosshair;touch-action:manipulation}#finder34 .row34{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:13px}#finder34 [hidden]{display:none!important}#also34{margin:0;padding:7px 11px;color:#73371e;font-size:13px}#also34:hover{color:white}#pick34{border:1px solid #c9bda7;padding:7px 9px;background:#fcfaf3;color:#382e24;font:inherit;min-width:0;flex:1 1 193px;max-width:100%;border-radius:4px}#where34{margin:8px 0 5px;font-size:14px}#finder34 small{line-height:1.6;display:block;margin-top:8px;font-size:12px}#finder34 button:disabled{opacity:.42;cursor:default}#walkDoor34{background:#23534b;color:#fffbeb}#finder34 .dKey34{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12px;color:#175551;margin:0 0 10px}#finder34 .dKey34 span:nth-child(2){color:#9e3b20}#finder34 .actions34{display:flex;gap:4px;flex-wrap:wrap}#finder34 .actions34 button{padding:9px 17px;font-size:14px}#finder34 button:focus-visible,#finder34 select:focus-visible{outline:2px solid #ac462c;outline-offset:2px}#finder34 #walkDoor34:not(:disabled):hover{background:#963d24}#entry34 #findBtn34{background:#27534b;color:#fff7df}#entry34 #findBtn34:hover{background:#89402c}@media(max-width:500px){#finder34{padding:14px 13px}#diagram34{height:clamp(210px,39dvh,337px)}#finder34 .dKey34{font-size:11px;gap:2px 7px}#finder34 .actions34 button{padding:8px 11px;font-size:13px}#where34,#pick34{font-size:13px}#finder34 .dKey34 span:last-child{letter-spacing:0}}";
      document.head.append(style);
      const btn = el(card, "button", coarse ? "附近找门" : "附近找门　B", () => openFinder34());
      btn.id = "findBtn34";
      card.prepend(btn);
      btn.title = "面向民居按 B，查看附近的门和步行路线";
      dlg.querySelector(".x").onclick = () => dlg.close();
      $("walkDoor34").onclick = () => startFind34(!0);
      $("locate34").onclick = () => startFind34(!1);
      $("pick34").onchange = e => selectDoor34(s.items.find(k => k.q.id === +e.target.value));
      $("diagram34").onclick = e => {
        const rect = e.currentTarget.getBoundingClientRect(), X = e.clientX - rect.left, Z = e.clientY - rect.top;
        let pick = null, best = 16;
        for (const it of s.pins) {
          const [x, z] = s.fromWorld(it.x, it.z);
          const d = Math.hypot(X - x, Z - z);
          if (d < best) {
            pick = it;
            best = d;
          }
        }
        if (!pick) {
          const [x0, z0] = s.fromWorld(0, 0), k = s.fromWorld(1, 0)[0] - x0;
          pick = s.items.find(({q: q}) => {
            const [u, v] = local34(q, (X - x0) / k, (Z - z0) / k);
            return q.d > 0 && Math.abs(u) < q.w / 2 && Math.abs(v) < q.d / 2;
          });
        }
        pick && selectDoor34(pick);
      };
      window.addEventListener("resize", () => {
        dlg.open && drawDoors34();
      });
      window.addEventListener("keydown", e => {
        if (!("KeyB" !== e.code || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.isComposing || inPhoto)) if (dlg.open) {
          e.preventDefault();
          dlg.close();
        } else if (!document.querySelector("dialog[open]")) {
          e.preventDefault();
          openFinder34();
        }
      });
      homes34.example && more24.set("#door-map", more24.get("#yard-walk"));
    }(el, card34);
    homes34.example && tour(card34, "从院门进正房 ›", homes34.example.start);
    for (const [slug, key] of [ [ "yard-door", "院门" ], [ "street-door", "沿街木门" ], [ "main-door", "正房门" ], [ "wing-door", "厢房门" ] ]) more24.has("#" + slug) && go(card34, key, more24.get("#" + slug));
  }
  el(places, "small", "走到门边按 G 开门，或按 B 找附近的院门。");
  for (let j of samples24) go(places, j.caption + (j.key < 6 ? "炕房" : "内间"), j.key < 6 ? j.bed : j.inner);
  const shrines = fgroup("进祠堂与庙宇");
  for (let q of sacredSites24) {
    const z = void 0 === q.id ? 1.918 : 21 === q.id ? .179 : .272;
    const label = q.title;
    const u = 24 === q.id ? .486 : 0;
    go(shrines, label, entry("hall-" + (q.id ?? "li"), label + " · 殿内", q.X - z * Math.sin(q.a) + u * Math.cos(q.a), q.Z - z * Math.cos(q.a) - u * Math.sin(q.a), -q.a - Math.atan2(u, 4.667), {
      21: .148,
      22: .104,
      24: .099,
      25: .087
    }[q.id] ?? .091));
  }
  for (let [n, k] of [ [ "兴国寺铁佛", 111 ], [ "仁岩初小 · 子夏庙内", 87 ], [ "子夏庙戏台", 88 ], [ "李祠戏园", 79 ], [ "张家祠堂", 96 ], [ "常家祠堂", 97 ], [ "曹家祠堂", 98 ] ]) go(shrines, n, k);
  more24.set("#market", 72);
  const lists = fgroup("七门与街巷");
  go(lists, "楼西街西折处", entry("west-two", "楼西街 · 转向下西门", -198.62, -131.54, -1.55, .059));
  for (let [name, id] of [ [ "clan-zhang", 96 ], [ "clan-chang", 97 ], [ "clan-cao", 98 ], [ "south-screen", 107 ], [ "west-one", 112 ], [ "post-outer", 74 ], [ "zhang-arch", 68 ], [ "jia-arch", 69 ], [ "li-arch", 70 ] ]) more24.set("#" + name, id);
  for (let [i, row] of streets24.slice(0, 8).entries()) {
    const list = [ 44, 47, 52, 53, 43, 55, 112, 69 ];
    more24.set("#lane-" + row.k, list[i]);
  }
  more24.set("#walk-louxi", 51);
  more24.set("#walk-loudong", 51);
  go(lists, "楼西街北折处", 112);
  tour(lists, "从市楼走到下西门 ›", () => tour16(trails21[0]));
  for (let [k, g] of gates18.entries()) go(lists, g.title, 58 + k);
  for (let s of streets24.filter(s => "wang" === s.k || "west" === s.k)) {
    let [p, q] = s.p, l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(.5, 7.4 / l);
    go(lists, s.n, entry("lane-" + s.k, s.n, p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, Math.atan2(q[0] - p[0], p[1] - q[1]), .013));
  }
  go(lists, "布铺门口 · 双轮板车", entry("cart", "布铺门口 · 双轮板车", -1.974, 23.932, -.222, -.307));
  const sub25 = fgroup("下东门外 · 真武庙四进院");
  const via25 = (v, u, a, t, d = 1) => [ 356 + v, -10 - u, a, t, d ];
  const east25 = Math.PI / 2;
  for (let [key, label, v, u, a, t] of [ [ "screen", "影壁", 31.25, 1.12, 1.84, .024 ], [ "weituo", "铜韦驮", 38.52, -.529, -1.415, .066 ], [ "king-n", "北天王殿", 39.306, 8.035, 0, .063 ], [ "king-s", "南天王殿", 39.306, -8.035, Math.PI, .063 ], [ "arhat-n", "北厢九罗汉", 50.16, 8.159, 1.041, .021 ], [ "arhat-s", "南厢九罗汉", 61.05, -8.161, 4.195, .023 ], [ "third", "第三进", 66.64, -2.58, 1.389, .095 ], [ "fourth", "第四进", 79.62, 1.03, 1.571, .086 ] ]) go(sub25, label, entry(key, "真武庙 · " + label, ...via25(v, u, a, t).slice(0, 4)));
  const see25 = () => {
    const route = [ [ 14.33, 0, east25, .17, 1.2 ], [ 30.987, 0, east25, .051, .59 ], [ 31.534, 3.48, .097, .05, .35 ], [ 36.775, 3.56, .967, .068, 1.19 ], [ 39.515, 3.86, -.023, .073, 1.3 ], [ 39.335, .214, -east25, .072, 1.32 ], [ 39.308, -3.67, -3.146, .074, 1.39 ], [ 43.13, -1.86, -4.436, .092, .475 ], [ 45.289, 0, -4.708, .119, .393 ], [ 49.16, 0, -4.709, .152, .72 ], [ 53.64, 4.574, -5.966, .023, 1.87 ], [ 57.6, -4.683, -3.031, .033, 1.71 ], [ 62.19, 0, -4.692, .189, .91 ], [ 66.12, 0, -4.711, .122, .64 ], [ 74.01, .74, -4.87, .116, 1.02 ], [ 77.11, 0, -4.714, .054, .25 ], [ 84.54, 0, -4.712, .038, 1.06 ] ].map(k => via25(...k));
    route.local24 = !0;
    tour16(route);
    lastSpotIndex = 92;
    spot();
  };
  window.tourZhen25 = see25;
  tour(sub25, "过影壁走遍四进 ›", see25);
  el(sub25, "small", "真武庙坐东朝西，山门正对下东门。过影壁可看铜韦驮，前两进有天王、罗汉。");
  const bc = el(document.body, "button", "合上神龛隔门  G", () => setDoor25(!open25));
  bc.id = "oper25";
  bc.hidden = !0;
  bc.style.cssText = "position:fixed;bottom:max(86px,14%);left:50%;transform:translateX(-50%);background:#2c443ce8;color:#fff;border:solid 1px #fff5;border-radius:4px;z-index:6;padding:9px 14px;cursor:pointer;font-size:14px";
  style.textContent += ".clean #oper25,#oper25[hidden]{display:none}";
  const zx = fgroup("子夏庙与仁岩初小");
  go(zx, "从戏台下进院", 89);
  go(zx, "北殿教室", 87);
  for (let [key, n, x, z, a, t] of [ [ "shrine", "隔断后 · 子夏", 53.036, -528.364, -1.116, .068 ], [ "mother", "西配殿", 44.267, -510.31, -Math.PI / 2, .082 ] ]) {
    let i = entry(key, n, x, z, a, t);
    el(zx, "button", n, () => {
      setDoor25(!0);
      jumpTo(i);
      spot();
    });
  }
  el(zx, "small", "1936 年初小设在子夏庙。前教室、后神龛为复原方案。进入北殿可按 G 开合隔门。");
  const an25 = fgroup("上东门外 · 白衣庵");
  const g25 = gates18[0];
  for (let [key, lab, u, v, a] of [ [ "oldnun", "北厢 · 田氏像", 1.358, 35.5, -.043 ], [ "dragon", "南厢 · 土地龙神", -1.311, 35.5, Math.PI + .042 ], [ "whiterobe", "正殿 · 观音与善财龙女", 0, 40.42, Math.PI / 2 ] ]) go(an25, lab, entry(key, lab, ...g25.E.q(g25.t + 15.9 + u, v), a, .043));
  go(shrines, "魁星 · 笔砚与琉璃台", entry("inkstone", "魁星阁上层", KX + 1.577, KZ + 1.351, -1.304, .085, 11.4));
  const guan25 = fgroup("正街小关帝庙与上西门瓮城");
  go(guan25, "正街路西 · 小关帝庙", entry("guan-small", "路西小殿", smallTemple25.x + 7.167, smallTemple25.z + .07, -1.589, .224));
  go(guan25, "小殿门联", entry("couplet", "小殿门联", smallTemple25.x + 5.893, smallTemple25.z - .002, -1.571, .152));
  go(shrines, "李祠 · 后园", entry("garden", "李氏祠堂 · 上院后部", 306.439, -109.58, -.91, -.144));
  go(shrines, "李祠 · 后门", entry("li-back", "李氏祠堂 · 后门", 307.084, -110.702, -.02, .078));
  const lic29 = fgroup("李氏祠堂 · 从戏台到后门");
  el(shrines, "small", "按每丈约 3.2 米折算，张祠约 16 × 38.4 米，李祠约 32 × 96 米，院界为推定。曹祠据记载在西南门街丁字口东南角，旧街口未定位，图中曹祠位置为示意。");
  lic29.id = "li29";
  for (const [k, n, i] of [ [ "li-stage", "戏场院", 79 ], [ "li-second", "二院", 80 ], [ "li-upper", "上院", 81 ], [ "li-hall", "主殿五间", 82 ] ]) {
    more24.set("#" + k, i);
    go(lic29, n, i);
  }
  go(lic29, "北侧后门", more24.get("#li-back"));
  window.courtWalk29 = () => {
    let r = [ [ 307, -34, 3.14, .266, 2.1 ], [ 307, -44, 0, .095, .85 ], [ 307, -57, 1.46, .079, 1.15 ], [ 307, -66, 0, .11, .85 ], [ 307, -77, 0, .213, 1.44 ], [ 307, -81.7, 0, .265, 1.66 ], [ 321.093, -81.7, 0, .081, .96 ], [ 321.093, -97.23, 0, .053, .85 ], [ 321.093, -109.86, -1.57, -.09, 1.37 ], [ 307, -109.86, -1.01, -.14, 1.7 ], [ 307, -110.8, 0, .08, 1.31 ], [ 307, -120.19, 0, .04, .72 ] ];
    r.local24 = !0;
    tour16(r);
    spot();
  };
  tour(lic29, "从戏台穿两道院门到后门 ›", window.courtWalk29);
  go(shrines, "兴国寺 · 西南禅房院", entry("chan", "兴国寺 · 西南禅房院", -94.631, -37.885, .042, .139));
  go(econ28, "禅房院", more24.get("#chan"));
  const rr25 = fgroup("市楼十字 · 赶集");
  go(rr25, "楼东街", 72);
  go(rr25, "楼西街", entry("fair-west", "楼西街", -45.7, -14, -1.579, .035));
  go(rr25, "北正街", entry("fair-main", "正街", 1.825, -13.486, .039, .051));
  el(rr25, "small", "旬二集，逢农历四、九。");
  go(rr25, "楼东街板门铺面", entry("shop-east", "楼东街 · 板门铺面", 59.58, -10.043, 2.143, .038));
  go(rr25, "楼西街板门铺面", entry("shop-west", "楼西街 · 板门铺面", -113.72, -13.942, -.972, .04));
  courtyard25.local24 = !0;
  window.guanWalk26 = () => tour16(courtyard25);
  more24.set("#barbican", 63);
  tour(guan25, "出上西门，转南过瓮城外门 ›", window.guanWalk26);
  go(lists, "正街北端 · 回头路", entry("north-end", "北墙内 · 正街尽头", 34.16, -660.9, 0, .154));
  const near33 = fgroup("近看枝叶、布幌和水面");
  const sceneList33 = [ [ "sway", "李祠 · 树梢", 313.66, -111.55, 1.68, .72 ], [ "locust", "兴国寺 · 槐荫", -60, -56, 0, .59 ], [ "silk", "正街 · 布幌", 0, 19.26, -.706, .228 ], [ "air-dry", "晾布院 · 迎风看布", -13.23, 14.57, 0, -.06 ] ];
  for (let a of sceneList33) go(near33, a[1], entry(...a));
  el(near33, "small", "点 ＋ 近看，点倍率还原。也可双指缩放，或按住 Alt 滚轮缩放。V 键暂停或恢复风和水。");
  const land32 = fgroup("菜地、水面与院落");
  const moatView32 = entry("moat-view", "下东门桥 · 护城河", 366, -11.75, 0, -.26);
  const vegSpot32 = entry("li-veg", "李氏祠堂 · 菜畦近看", 311.5, -108.79, 2.73, -.5);
  const wellSpot32 = entry("li-well", "李氏祠堂 · 井沿", 302.458, -110.48, 0, -.97);
  go(land32, "下东门桥看水纹", moatView32);
  go(near33, "下东门桥 · 树影", moatView32);
  go(near33, "李祠 · 近看菜叶", vegSpot32);
  go(near33, "白衣庵 · 田氏像", more24.get("#oldnun"));
  go(near33, "二郎神庙 · 供像", more24.get("#hall-24"));
  sec.prepend(near33);
  go(land32, "李祠菜畦", vegSpot32);
  go(land32, "李祠井边", wellSpot32);
  go(lic29, "近看菜畦", vegSpot32);
  go(lic29, "井边", wellSpot32);
  go(land32, "王家巷院内水缸", entry("wang-jar", "王家巷 · 院内水缸", -119.27, -408.81, 0, -.67));
  go(land32, "张祠三间正殿", entry("zhang-bays", "张氏宗祠 · 正殿三间", 125, -455, 0, .12));
  poplar35.register({entry, el, go, tour, fgroup, parent: sec, begin: tour16});
  more24.set("#walk-poplars", more24.get("#poplars"));
  $("near23").after(sec);
}
