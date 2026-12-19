function spot() {
  $("here").toggleAttribute("data-grove", !!poplar35.nameAt(px,pz) && ph < .08);
  cross14 && showDoor34();
  state25();
  cross14 && function() {
    const bar = $("compare18"), i = mark27();
    bar && (bar.hidden = inPhoto || i < 0);
  }();
  focusLabel();
  if (inPhoto) return;
  if (cross14) {
    const t = place34();
    if (t) {
      lastName = function(t) {
        const pos = location34(t);
        return innerWidth < 630 ? t.name + " · " + ("市楼回廊" === pos.txt ? "回廊" : pos.txt.split(" · ").at(-1)) : (pos.txt.startsWith("市楼") ? "" : t.name + " · ") + pos.txt;
      }(t);
      $("here").textContent = lastName;
      return;
    }
    if (0 === ph && Math.abs(px - loft34.buildings[0].sx) < 1.07 && pz < -cityHalf28 - 1.22 && pz > -cityHalf28 - 4.02) {
      lastName = innerWidth < 630 ? "市楼 · 北侧门" : "市楼 · 北侧门前";
      $("here").textContent = lastName;
      return;
    }
  }
  if (onTower) {
    lastName = "市楼回廊";
    $("here").textContent = lastName;
    return;
  }
  // On the two bridge decks, the landmark across the moat can be closer than the gate.
  if (cross14 && ph < .08) {
    for (const index of [2, 4]) {
      const gate = gates18[index];
      const [along, outside] = gate.E.uv(px, pz);
      if (Math.abs(along - gate.t) < 2.32 && outside >= 4 && outside <= 16.24) {
        lastName = gate.title;
        $("here").textContent = lastName;
        return;
      }
    }
  }
  let label = ph > 7.12 ? "城墙上" : ph > .08 ? "登城石阶" : Math.abs(px) < 6 && Math.abs(pz) < 10 ? "市楼" : px > 24 && px < 41 && pz < 11 && pz > -14 ? "魁星楼" : Math.abs(pz - 8) < 6 && px > 6 ? "楼东街" : Math.abs(pz - 8) < 6 && px < -13 && px > -37 ? "集市" : Math.abs(px) < 8 ? "正街" : "仁岩堡";
  label = cross14 && function() {
    if (lastSpotIndex === more24.get("#kui-ne") && 7 === ph && Math.hypot(px - KX, pz - KZ) < 7) return "奎星阁 · 东北面";
    if (7 === ph || ph < .1) for (let [i, g] of gates18.entries()) {
      const [u, v] = g.E.uv(px, pz);
      if (7 === ph && Math.abs(u - g.t) < 2.5 && Math.abs(v) < 2.1) return g.title + " · " + niches28[i];
      if (!ph && Math.abs(u - g.t - 3.88 * caveSign30()) < 1.67 && v < -3.18 && v > -12.82) return g.title + " · 更夫窑";
    }
    if (0 === ph && Math.hypot(px + 60.4, pz + 44.63) < 4.1) return "兴国寺 · 露井";
    if (0 === ph && Math.hypot(px + 82, pz + 65.51) < 5.1) return "兴国寺 · 寺钟";
    if (0 === ph && pz < -506 && pz > -520 && Math.abs(px + 373) < 7.8) return "上西门 · 瓮城";
    if (0 === ph && pz < -500 && pz >= -506 && Math.abs(px + 374) < 3.4) return "瓮城南向外门";
    if (0 === ph && pz < -657 && Math.abs(px - 34.16) < 8) return "正街北端 · 北墙无门";
    if (0 === ph && Math.abs(px - smallTemple25.x) < 5 && Math.abs(pz - smallTemple25.z) < 3.3) return "正街路西 · 小关帝庙";
    if (ph < .01) {
      for (let j of samples24) if (Math.abs(px - j.X) < j.right + .37 && Math.abs(pz - j.Z) < .5 * j.D + .18) {
        const v = (pz - j.Z) * j.s, x = (px - j.X) * j.s, sgn = j.key % 2 ? -1 : 1;
        if (v >= j.front) return j.caption + (j.key < 6 ? " · 院内" : " · 前院");
        if (j.key >= 6) return j.caption;
        const side = (j.right - .937) / 3 * 1.558 + .937;
        return j.caption + (x * sgn > side ? " · 炕房" : x * sgn < -side ? [ 2, 5 ].includes(j.key) ? " · 针线间" : " · 灶间" : " · 堂屋");
      }
      for (let q of sacredSites24) {
        let dx = px - q.X, dz = pz - q.Z, u = Math.cos(q.a) * dx - Math.sin(q.a) * dz, v = Math.sin(q.a) * dx + Math.cos(q.a) * dz;
        if (Math.abs(u) < .5 * q.w && v < 1.65 && v > -q.d) return q.title + ([ 21, 22, 24, 25 ].includes(q.id) ? " · 殿内" : " · 正殿");
      }
    }
    if (spiral18) return "魁星楼 · 旋梯";
    for (const [n, x, z] of extra19) if (n && Math.hypot(x - px, z - pz) < 5.7) return n;
    if (px > 291 && px < 323 && pz < -18 && pz > -114) return "李氏祠堂 · " + (pz < -98.42 ? "上院后部" : pz < -68 ? "上院 · 祖堂" : pz < -46 ? "二院" : "戏场院");
    if (px < -82.61 && px > -106.77 && pz < -31.42 && pz > -53.9) return "兴国寺 · 西南禅房院";
    if (px < -35 && px > -107 && pz < -27 && pz > -122) return "兴国寺";
    for (let q of annexes25) {
      let x = px - q.X, z = pz - q.Z;
      if (Math.abs(x * q.C - z * q.S) < q.w / 2 && Math.abs(z * q.C + x * q.S) < q.d / 2 + 1.17) return q.label;
    }
    if (Math.abs(px - 50) < 6.34 && pz <= -523.1 && pz > -530.22) return pz < -527.56 ? "子夏庙 · 北殿神龛" : "仁岩初小 · 子夏庙内";
    if (Math.abs(px - 50) < 12.68 && pz < -488.65 && pz > -533.72) return "子夏庙 · 仁岩小学旧址";
    for (const [title, id, offset, w, h, d] of outerSites19) {
      if (!title) continue;
      const g = gates18[id], [u, v] = g.E.uv(px, pz);
      if (v > 14 && v < d + 5 && Math.abs(u - g.t - offset) < .5 * w + 1) {
        if (2 === id && v > 19.85) {
          let u0 = u - g.t - offset;
          return v < 37.4 && Math.abs(u0) < 3 ? v < 34.4 ? "真武庙 · 影壁" : "真武庙 · 铜韦驮" : Math.abs(u0) > 6.9 && v > 34.87 && v < 43.72 ? "真武庙 · " + (u0 > 0 ? "北" : "南") + "天王殿" : Math.abs(u0) > 6.9 && v > 48.36 && v < 62.91 ? "真武庙 · " + (u0 > 0 ? "北厢" : "南厢") + "罗汉" : "真武庙 · " + (v < 46.19 ? "一进" : v < 64.49 ? "二进" : v < 78.47 ? "三进" : "四进");
        }
        return title;
      }
    }
    if (mark27() >= 0) return stops[lastSpotIndex][0];
    if (75 === lastSpotIndex && ph > 10) return "屋脊陶俑";
    if (76 === lastSpotIndex && ph > 10) return "市楼洪钟";
    if (lastSpotIndex >= 114 && ph > 8) return stops[lastSpotIndex][0];
    if (ph > 9) return "魁星楼回廊";
    if (0 === ph && Math.hypot(px - gates18[5].x, pz - gates18[5].z) < 22 && w18.uv(px, pz)[1] > 5) return "上西门瓮城";
    const stair = nearestStair(px,pz);
    const [su,sv] = stair.edge.uv(px,pz);
    if ((ph > 0 && ph < 6.98) || (su > stair.start - 10 && su < stair.top + 4 && sv > stair.z - 4 && sv < -.5)) return stair.title;
    if (Math.hypot(px - KX, pz - KZ) < 17) return ph > 6 ? "魁星楼" : "魁星楼下";
    if (Math.hypot(px - pen18[0], pz - pen18[1]) < 15) return "竖笔";
    for (const g of gates18) if (Math.hypot(px - g.x, pz - g.z) < 19) return g.title + (ph > 5 ? "墙头" : "");
    if (ph > 6) return [ "东墙", "东墙", "中东墙", "东墙", "东墙", "北墙", "北墙折角", "北墙", "西北角", "西墙", "西墙", "西南角", "南墙" ][closest22(px, pz).e.i] || "东南弧墙";
    if (fair25 && pz < -13.8 && pz > -44.81 && Math.abs(px - mainX16(pz)) < 4.077) return "正街 · 逢集";
    if (fair25 && Math.abs(pz + 10) < 4.14 && px > 42 && px < 82) return "楼东街 · 逢集";
    if (fair25 && Math.abs(pz + 14) < 4.14 && px < -49 && px > -90) return "楼西街 · 逢集";
    if (Math.abs(px + 288) < 6 && pz >= -17) return "西南门街";
    if (px > 340 && pz > 0) return "东墙内";
    if (pz > 205 && Math.abs(px - mainX16(pz)) >= 9) return "南墙内";
    if (Math.hypot(px - 180, pz + 10) < 6) return "李氏石牌楼";
    if (px < -196 && Math.abs(pz + 132) < 4) return "下西门街";
    if (Math.abs(px + 198) < 5 && pz < -14 && pz > -135) return "下西门街 · 折巷";
    if (px < -48 && Math.abs(pz + 14) < 4) return px < -201 ? "西南门街" : "楼西街";
    if (px > 39 && Math.abs(pz + 10) < 4) return "下东门街";
    if (pz > 33 && Math.abs(px - mainX16(pz)) < 4) return "正街 · 南门街";
    if (ph < .05) {
      for (let t28 of [ "field", "thresh", "sparse", "garden-east", "cao-field" ]) {
        const id28 = more24.get("#" + t28), v28 = stops[id28];
        if (v28 && Math.hypot(px - v28[1], pz - v28[2]) < 4.2) return v28[0];
      }
      for (let [k, x, z, w, d] of fields28) if (Math.hypot(px - x, pz - z) < .69 * Math.max(w, d)) return {
        bed: "菜畦",
        thresh: "打谷场",
        woodlot: "疏林",
        fallow: "荒草地"
      }[k];
    }
    return function(x, z) {
      let dist = 5, label = "";
      for (const t of ways24) {
        const along = (x - t.x) * t.c + (z - t.z) * t.s;
        if (along < -.9 || along > t.l + .9) continue;
        const d = Math.abs((x - t.x) * t.s - (z - t.z) * t.c);
        if (d < dist && d < .5 * t.street.w + .75) {
          dist = d;
          label = t.street.n;
        }
      }
      return label;
    }(px, pz) || (pz < -95 && Math.abs(px - mainX16(pz)) > 9 && !arms16.some(([x, z, s, k, h]) => (px - x) * s > 0 && Math.abs(pz - z - (px - x) * s * k) < h + 1) ? "堡内巷道" : "");
  }() || function(x, z) {
    if (!cross14) return "";
    if (z < -95 || z > 75) {
      for (let [u, v, s, m, h] of arms16) {
        const d = (x - u) * s;
        if (d >= -2.52 && Math.abs(z - v - m * d) < h + 1.25) {
          if (Math.abs(v + 292) < 11) return s > 0 ? "中东门街" : "西侧巷";
          if (Math.abs(v - 86) < 11) continue;
          if (Math.abs(v + 486) < 8) return Math.abs(x - u) < 2.2 ? "正街北段" : s > 0 ? "上东门街" : "上西门街";
          if (d > 5) return s > 0 ? "东侧巷" : "西侧巷";
        }
      }
      return "正街";
    }
    return "";
  }(px, pz) || function(x, z) {
    if (!cross14) return "";
    if (x < -2.16 && x > -5.94 && z > 4.85 && z < 9.6) return "茶棚";
    if (Math.hypot(x - 2.726, z - 32.52) < 2.85) return "街边水井";
    if (z < 9.86 || z > 17.76 || Math.abs(x) < 3.55 || Math.abs(x) > 20) return "";
    let a = Math.abs(x);
    return (x > 0 ? [ "粮杂铺", "晾晒院", "粮仓" ] : [ "布铺", "晾布院", "织房" ])[a < 9.66 ? 0 : a < 16.1 ? 1 : 2];
  }(px, pz) || function() {
    if (cross14) {
      if (Math.abs(px) < 2.2 && Math.abs(pz) < 2.2) return tilt > 1.12 ? "八角藻井" : "市楼下";
      if (Math.abs(px) < 6.1 && Math.abs(pz) < 3.89) return Math.abs(px) > 2.2 ? px > 0 ? "东券洞" : "西券洞" : pz > 0 ? "南券洞" : "北券洞";
      if (px > 6 && Math.abs(pz + Math.min(8.8, .313 * Math.max(0, px - 7)) + .018 * Math.max(px - 35, 0)) < 3.56) return px < 10 ? "楼东街口" : "楼东街";
      if (px < -6 && px > -49 && Math.abs(pz + Math.min(15.58, .48 * Math.max(0, -px - 9.5))) < 4.1) return "楼西街";
    } else {
      if (Math.abs(px) < 7 && Math.abs(pz) < 5) return "市楼";
      if (px >= -1.5 && px <= 4.5 && Math.abs(pz + 9) < 2.9) return "楼东街口";
      if (Math.abs(px - 1) < 3 && Math.abs(pz + 16) < 2.9) return "西巷口";
      if (px > 4.5 && Math.abs(pz + 8.8 + .018 * Math.max(0, px - 35)) < 3.55) return "楼东街";
      if (px < -3 && Math.abs(pz + 16.5) < 4.15) return "西巷";
    }
    return px > 31 && px < 40 && pz > -7 && pz < 60 ? "东侧窄巷" : pz < -50 && pz > -65 ? "北侧横街" : Math.abs(px) < 8 ? "正街" : "仁岩";
  }();
  label = homeLabel(px, pz) || label;
  if (cross14 && ph < .08) {
    const groveName = poplar35.nameAt(px, pz);
    if (groveName) label = innerWidth < 730 ? "杨林·示意" : groveName;
    Math.abs(px - 125) < 7.7 && pz < -447 && pz > -464 && (label = "张氏宗祠 · 正殿三间");
    Math.hypot(px - 302.458, pz + 111.816) < 1.87 && (label = "李祠 · 水井");
    Math.hypot(px - 311.5, pz + 108.79) < 1.19 && (label = "李祠 · 菜畦");
    Math.abs(px - 366) < 3.59 && Math.abs(pz + 10) < 2.05 && (label = "下东门桥 · 护城河");
    Math.hypot(px + 119.27, pz + 410.17) < 1.84 && (label = "王家巷 · 院内水缸");
  }
  if (cross14 && ph < .05 && !inPhoto) {
    const close = doors34.near;
    if (close) {
      const nm = close.title || ("gate" === close.kind ? "宅院大门" : "street" === close.kind ? "沿街民房" : "main" === close.kind ? "院中正房" : "院中厢房");
      label = innerWidth < 640 ? nm : nm + " · 门前";
    }
    for (let q of homes34.buckets?.get(197 * Math.floor(px / 10) + Math.floor(pz / 10)) || []) {
      const [u, v] = local34(q, px, pz);
      if (Math.abs(u) < .5 * q.w && Math.abs(v) < .5 * q.d) {
        label = "street" === q.kind ? "沿街民房" : "main" === q.kind ? "院中正房" : "院中厢房";
        break;
      }
    }
  }
  Math.hypot(px, pz) < 4.91 && ph < .35 && (label = tilt > 1.12 ? "市楼 · 藻井" : "市楼十字");
  0 === ph && Math.hypot(px - KX, pz - KZ) < 21 && (label = "魁星楼下");
  0 === ph && Math.abs(pz + 10) < 4.21 && px >= 38 && px < 83 && (label = "楼东街 · 逢集");
  0 === ph && Math.abs(px) < 4 && pz >= 14 && pz < 23.5 && (label = "正街 · 望市楼");
  mark27() >= 0 && (label = stops[lastSpotIndex][0]);
  if (lastName !== label) {
    $("here").textContent = label;
    lastName = label;
  }
}
