function plan18() {
  const outline = corners22.map(p => p.join(",")).join(" ");
  const rows = streets24.map(({p: p}, i) => '<polyline class="' + (i < 8 ? "mainStreet" : "smallStreet") + '" points="' + p.map(q => q.join(",")).join(" ") + '"/>');
  const stairLabels = {
    wall:[122,288], "wall-g1":[435,-518], "wall-g2":[435,-225], "wall-g3":[435,-73],
    "wall-g5":[-375,168], "wall-g6":[-435,-456], "wall-g7":[-435,-74], "wall-north":[-95,-642]
  };
  const tags = [
    ["杨林·示意", more24.get("#poplars"), ...poplar35.centre, 0, -89], ...gates18.map(({title: title, x: x, z: z}, i) => [ title, 58 + i, x, z, x < -300 ? -82 : x > 300 ? 80 : 0, z > 214 ? 58 : 0, !0 ]),
    ...stairways.map(stair => {
      const [x, z] = stair.route[0];
      const [tx, tz] = stairLabels[stair.id];
      return [ stair.title, stairStop(stair), x, z, tx - x, tz - z, false, stair.id ];
    }),
    [ "市楼", 113, 0, 0, 55, 36 ], [ "兴国寺", 78, -71, -73, -43, -43 ], [ "李家祠堂", 77, 307, -70, -82, 0 ], [ "张家祠堂", 96, 125, -450, 88, 27 ], [ "曹家祠堂", 98, -236, 166, 60, -21 ], [ "常家祠堂", 97, -262, -87, -17, 57 ], [ "魁星楼", 48, KX, KZ, 76, 33 ], [ "子夏庙", 86, 50, -515, 34, -66 ], [ "王家巷", more24.get("#lane-wang"), -147, -402, -15, 37 ], [ "西巷", more24.get("#lane-west"), -105, -275, -8, 38 ] ].map(([name, id, x, z, dx, dz, gate, stair]) => {
    const w = 28 * name.length + 20;
    return '<g tabindex="0" role="button" aria-label="到' + name + '" class="label' + (gate ? " gate" : stair ? ' stair" data-stair="' + stair : "") + '" data-stop="' + id + '" transform="translate(' + x + " " + z + ')"><line x2="' + dx + '" y2="' + dz + '"/><circle r="9"/><rect x="' + (dx - w / 2) + '" y="' + (dz - 22) + '" rx="6" width="' + w + '" height="44"/><text x="' + dx + '" y="' + (dz + 10) + '">' + name + "</text></g>";
  });
  const westGate = gates18[5];
  const barbican = '<path d="M' + westGate.x + " " + (westGate.z - 12) + 'h-19 v24 h5 m9 0 h5" stroke="#776a52" stroke-width="6" fill="none"/><path d="M' + westGate.x + " " + westGate.z + 'h-10 v36 l-6 -8 m6 8 l6 -8" fill="none" stroke="#a46037" stroke-width="4"/>';
  const pin = '<g class="arrow" transform="translate(' + px + " " + pz + ") rotate(" + 180 * yaw / Math.PI + ')"><circle r="19" fill="#fbf5e3"/><path d="M0 -25 L15 16 L0 9 L-15 16Z" fill="#0d678a" stroke="white" stroke-width="2"/></g>';
  const map = $("map18");
  const forest = '<g data-stop="' + more24.get("#poplars") + '" style="cursor:pointer"><polygon points="' + poplar35.polygon.map(p => p.join(",")).join(" ") + '" fill="#61794b" fill-opacity=".22" stroke="#49633a" stroke-dasharray="6 5" stroke-width="3"/></g>';
  map.innerHTML = forest + '<polygon points="' + outline + '" class="boundary"/>' + rows.join("") + barbican + tags.join("") + pin;
  for (const g of map.querySelectorAll("g[data-stop]")) {
    const go = () => {
      $("map7").close();
      jumpTo(Number(g.dataset.stop));
      spot();
    };
    g.onclick = go;
    g.onkeydown = e => {
      if ("Enter" === e.key || " " === e.key) {
        e.preventDefault();
        go();
      }
    };
  }
  $("standing").textContent = $("here").textContent;
  openPane("map7");
}

const routesPublic = {
  "#houses": 116,
  "#doors": 116,
  "#yard": 15,
  "#kitchen": 19,
  "#home": 117,
  "#street": 113,
  "#city": 113,
  "#silou": 113,
  "#crossroads": 117,
  "#grain": 30,
  "#cloth": 35,
  "#east-yard": 16,
  "#west-yard": 21,
  "#bell": 76,
  "#pen": 57,
  "#square": 51,
  "#shops": 30,
  "#view": 114,
  "#roof": 115,
  "#dye": 36,
  "#kuixing": 48,
  "#wall": 65,
  "#garden-li": 77,
  "#li": 77,
  "#xingguo": 78,
  "#school": 87,
  "#zixia": 86,
  "#baiyi": 90,
  "#wudao": 91,
  "#zhenwu": 92,
  "#erlang": 94,
  "#nezha": 95,
  "#g1": 58,
  "#g2": 59,
  "#g3": 60,
  "#g4": 61,
  "#g5": 62,
  "#g6": 63,
  "#g7": 64
};

function gotoPublic() {
  const h = location.hash;
  const k = more24.get(h) ?? routesPublic[h] ?? 113;
  jumpTo(stops[k]?.[0] ? k : 113);
  if ("#view" === h) {
    px = -43;
    pz = 80;
    ph = 36;
    yaw = .43;
    tilt = -.29;
    sunAt(px, pz);
    dirty = !0;
  }
  if (["#view","#street","#silou","#crossroads","#grain","#cloth","#east-yard","#west-yard"].includes(h)) daylight(2);
  "#plan" === h && plan18();
  "#journey" === h && openPane("jump");
  "#doors" !== h && "#door-map" !== h || openFinder34(!0);
  "#walk" === h && begin();
  if (h === "#walk-poplars") tour16(poplar35.route);
  "#barbican" === h && window.guanWalk26();
  "#climb-city" === h && travel34(loft34.buildings[0], null, !0);
  "#walk-louxi" === h && tour16(trails21[0]);
  "#walk-loudong" === h && tour16(trails21[2]);
  "#li-courts" === h && window.courtWalk29();
  "#zhen-walk" === h && window.tourZhen25();
  "#homes" === h && walkHomes23();
  "#yard-walk" === h && homes34.example?.start();
  "#circuit" === h && walk22("loop");
  "#walkshops" === h && walk15();
}
