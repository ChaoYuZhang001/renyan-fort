function interiors23() {
  !function() {
    for (const [key,part] of Object.entries(objData23)) geo[key] = unpackPart(part);
    window.fortData.geometry = {};
    for (const key in objData23) delete objData23[key];
    palette23("pan23", "granite", 7303273, .79, .39);
    palette23("rim23", "patina", 9802373, .77, .35);
    palette23("plaster23", "earthwall", 10064260, .91, .51);
    palette23("post23", "rough23", 6308399, .76, .67);
    palette23("raw23", "rough23", 8938312, .87, .67);
    palette23("ash23", "timber", 10979688, .72, .59);
    palette23("darkred23", "rough23", 8012338, .72, .63);
    palette23("paint23", "oiled23", 8796712, .59, .31);
    palette23("pear23", "oiled23", 7687990, .61, .47);
    palette23("shellac23", "oiled23", 4665125, .54, .45);
    palette23("stone23", "granite", 11838607, .89, .52);
    palette23("dressed23", "granite", 9012090, .84, .69);
    palette23("carved23", "granite", 11183511, .86, .57);
    palette23("iron23", "patina", 5261116, .51, .38, .38);
    palette23("black23", "patina", 3353380, .57, .47, .34);
    palette23("copper23", "granite", 11107656, .46, .4, .54);
    palette23("soot23", "patina", 3419945, .95, .25);
    palette23("ox24", "oiled23", 8470058, .68, .44);
    palette23("lac24", "oiled23", 6107684, .64, .48);
    palette23("verd24", "patina", 4219217, .65, .43, .07);
    palette23("brass24", "patina", 11962964, .47, .37, .46);
    palette23("dull24", "rough23", 7821372, .88, .69);
    palette23("jade24", "granite", 6057828, .85, .63);
    palette23("ochre24", "patina", 9655858, .59, .42);
    palette23("gilt24", "patina", 13673047, .58, .33, .42);
    palette23("slip24", "earthwall", 10918528, .89, .65);
    palette23("gray24", "granite", 7827561, .79, .63);
    palette23("plum24", "oiled23", 5517355, .71, .51);
    palette23("cream24", "reedmat", 14536104, .89, .56);
    palette23("twine24", "reedmat", 11571810, .93, .72);
    palette23("ink24", "patina", 3157032, .73, .48);
    palette23("chest24", "timber", 6569256, .76, .53);
    palette23("indigo24", "reedmat", 4150368, .97, .61);
    palette23("red24", "reedmat", 7944500, .97, .46);
    palette23("tarnish24", "patina", 8088401, .58, .49, .32);
    palette23("ivory24", "granite", 15391424, .55, .09, .055);
    palette23("cast24", "patina", 9991756, .57, .24, .39);
    palette23("pigclay25", "granite", 13933160, .78, .017, .043);
    palette23("pigbone25", "granite", 13943715, .755, .017, .029);
    palette23("piglac25", "granite", 3155746, .6, .017, .03);
    palette23("pigblack25", "granite", 1512726, .68, .017, .04);
    palette23("pigrose25", "granite", 11356216, .7, .017, .04);
    palette23("pigcinn25", "granite", 9845547, .771, .017, .038);
    palette23("pigiron25", "granite", 3425097, .64, .017, .19);
    palette23("pigjade25", "granite", 3499610, .727, .017, .08);
    palette23("pigazure25", "granite", 3559786, .79, .017, .11);
    palette23("piggold25", "granite", 11899221, .63, .017, .27);
    palette23("pigochre25", "granite", 8931114, .679, .017, .1);
    palette23("pigred25", "granite", 6826791, .754, .017, .07);
    palette23("pigpeach25", "granite", 14922118, .782, .017, .024);
    palette23("pigbronze25", "patina", 10715740, .621, .103, .294);
    palette23("pigpewter25", "granite", 10922656, .484, .017, .4);
    palette23("pigoldclay25", "granite", 8610121, .9, .017, .016);
    palette23("ashlar23", "granite", 7696226, .87, .76);
  }();
  palette23("plasterStove23", "lime23", 15324599, .94, .49);
  palette23("greenPrint23", "flower23", 16511966, .91);
  palette23("gingham23", "gingham23", 16773081, .92);
  palette23("leg23", "linen23", 3359826, .91);
  palette23("string23", "linen23", 8414275, .99);
  palette23("kraft23", "lime23", 12622443, .92);
  palette23("grainHemp23", "linen23", 11966313, .978, 1.12);
  palette23("coal23", "granite", 2367258, .97);
  palette23("grate23", "earthwall", 5522232, .91);
  palette23("clay23", "earthwall", 9925463, .89);
  palette23("kilnPot23", "granite", 9132341, .47, .31);
  palette23("kilnRed23", "earthwall", 9785397, .59, .28);
  palette23("glazed23", "granite", 5454117, .36, .28);
  palette23("kilnBlack23", "granite", 4733230, .37, .23);
  palette23("wok23", "patina", 3419946, .62, .31, .4);
  palette23("brass23", "granite", 13345116, .43, .32, .36);
  material.ember23 = new T.MeshStandardMaterial({
    color: 8992792,
    map: tx.granite,
    emissive: 11811343,
    emissiveIntensity: .63,
    roughness: 1
  });
}

function patch23(m, N, H, point, bias = 1) {
  const g = new T.PlaneGeometry(1, 1, N, H), v = g.attributes.position, u = g.attributes.uv, co = [];
  for (let j = 0; j <= H; j++) for (let i = 0; i <= N; i++) {
    const k = i + (N + 1) * j, f = i / N, t = j / H, [x, y, z, S, T, c = 1] = point(f, t, i, j);
    v.setXYZ(k, x, y, z);
    u.setXY(k, S, T);
    co.push(bias * c, bias * c, bias * c);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(co, 3));
  g.computeVertexNormals();
  batchGeom(g, m);
}

function hangingTextile23(m, x, y, z, w, h, index, fold = 1, rings = !0, side = -1) {
  const amount = .023 * fold;
  function edge(u, v) {
    const U = (u - .5) * w, V = v * h, a = index + u * Math.PI * (8 + index % 3 * 2);
    const buckle = Math.sin(a + .36 * v) + .26 * Math.sin(2 * a + .91 * v) + .21 * Math.cos(12 * a / 5);
    const q = .014 * Math.cos(.7 * index + 5 * v), tag = Math.sin(12 * u + 5.1 * index);
    let X = x + U * (.918 + .089 * v) + q * v;
    let Y = y - V + .013 * tag * v * v + .008 * Math.sin(23 * u + 1.1) * (1 - v) + .016 * (.5 - u) * v;
    let Z = z + side * (amount * (buckle * (.58 + .48 * v) + .2 * tag) + .046 + .009 * Math.sin(11 * v + index));
    v < .051 && (Z = z + side * (.018 + .025 * v / .051) + .004 * buckle);
    return [ X, Y, Z, U / .895 + .328 * index, 1 - V / .895, .956 - .08 * Math.cos(a) + .05 * Math.cos(7 * v + u) ];
  }
  patch23(m, 42, 21, edge);
  for (let t of [ 0, 1 ]) patch23("cotton", 1, 19, (u, v) => {
    let p = edge(t > 0 ? 1 - .009 * u : .009 * u, v);
    p[2] += .004 * side;
    return p;
  }, .83);
  patch23(m, 37, 1, (u, v) => {
    let a = edge(u, 1);
    a[2] += .002 * side;
    a[1] += .018 * v;
    a[4] += .016 * v;
    a[5] *= .765;
    return a;
  });
  if (rings) for (let j = 0; j < 5; j++) place23("doorRing", "string23", x + (j - 2) * w * .207, y + .004, z, Math.PI / 2, .617, .573, .694);
}

function courtyard23(s) {
  const east = s > 0, tone = east ? "post23" : "darkred23";
  const {box: box, beam: beam, put: put} = frame23(0, 0, 0);
  for (let u of [ 5.341, 10, 14.5, 19.154 ]) {
    let x = s * u;
    put("spar23", tone, x, 3.175, 23.268, 1.022, 1.14, 1.281, .941);
    for (let k of [ -1, 1 ]) {
      let q = u + s * k * .62;
      if (!(q < 5 || q > 19.355)) {
        put("ogee23", tone, x + .073 * k, 3.045, 23.203, 1.19, .966, 1.05, .928, 0, k < 0 ? Math.PI : 0);
        !east && u > 5.5 && u < 19 && put("hang23", "post23", x + .309 * k, 2.983, 23.215, .72, .677, .689, .967);
      }
    }
  }
  for (let k of [ -1, 1 ]) {
    let x = 12.25 * s + .716 * k;
    solid(x - .096 * k, 22.333, .132, .199);
    solid(x, 22.526, .139, .804);
    put("pull23", "iron23", x - .059 * k, 1.194, 22.323, .897, .797, .828, .912, 0, -k * Math.PI / 2);
    box(tone, x, .922, 22.534, .12, .699, .691, .728);
    box("post23", x, 1.947, 22.521, .134, .049, .77, .819);
    box("post23", x, 1.663, 22.521, .132, .028, .77, .956);
  }
  for (let k of [ -1, 1 ]) frame23(12.25 * s, 0, 23.261, 0).put("lintel23", tone, .491 * k, 2.622, -.127, .71, .61, .53, 1.28);
  for (let j = 0; j < 5; j++) put("block23", "stone23", s * (11.344 + .458 * j), .089, 23.536, .759, .569, 2.38, .892 + .287 * chance23());
}

function ceramic23(m, x, y, z, w, h, lid) {
  let large = w > .45, tone = chance23(), k = large || tone < .421 ? "urn23" : "pot23";
  let finish = "blackpot" === m ? chance23() < .39 ? "kilnBlack23" : "glazed23" : "clay4" === m ? chance23() < .5 ? "kilnPot23" : "kilnRed23" : m;
  let rot = 2.12 * chance23();
  place23(k, finish, x, y, z, rot, w, h, w, .842 + .35 * chance23());
  if (lid) {
    let f = w * ("urn23" === k ? 1 : .817);
    place23("jarLid23", large ? "post23" : "pear23", x, y + .966 * h, z, rot, f, .622 * w, f, .7 + .39 * chance23());
  }
}

function sack23(x, y, z, w, h, d, r) {
  for (let [k, m] of [ [ "bag23", "grainHemp23" ], [ "cord23", "string23" ] ]) place23(k, m, x, y, z, r, w, h, d, .814 + .354 * chance23());
}

const lightPack23 = {
  size: [ 4096, 3980 ],
  N: 52,
  rects: window.fortData.tables[14],
  batches: {
    0: [ 0, 48, "floor4" ],
    1: [ 48, 204, "stone" ],
    2: [ 252, 198, "paperwall" ],
    3: [ 450, 4718, "masonry" ],
    4: [ 5168, 5934, "walnut" ],
    5: [ 11102, 54, "plaster4" ],
    6: [ 11156, 3432, "cedar" ],
    7: [ 14588, 2328, "blackwood" ],
    8: [ 16916, 30, "loess" ],
    9: [ 16946, 2244, "head" ],
    10: [ 19190, 36, "pavement4" ],
    11: [ 19226, 2138, "old" ],
    15: [ 21364, 1392, "post23" ],
    17: [ 22756, 6, "reed" ],
    19: [ 22762, 396, "willow" ],
    20: [ 23158, 1128, "brownpaint" ],
    21: [ 24286, 180, "darkred23" ],
    23: [ 24466, 456, "step" ],
    24: [ 24922, 1678, "faded15" ],
    25: [ 26600, 1044, "teal15" ],
    26: [ 27644, 1406, "boards" ],
    27: [ 29050, 24, "dark" ],
    28: [ 29074, 1, "plaque15-1" ],
    32: [ 29075, 24, "slate" ],
    33: [ 29099, 24, "lime" ],
    34: [ 29123, 1172, "ochre" ],
    35: [ 30295, 6, "beam" ],
    36: [ 30301, 8456, "raw23" ],
    37: [ 38757, 1, "plaque151" ],
    43: [ 38758, 96, "ash23" ],
    44: [ 38854, 432, "paint23" ],
    45: [ 39286, 36, "shellac23" ],
    46: [ 39322, 36, "pear23" ]
  },
  props: [ [ 12, "indigo", 9038, "point", window.fortData.tables[15] ], [ 13, "cotton", 2062, "point", window.fortData.tables[16] ], [ 14, "leg23", 2240, "point", window.fortData.tables[17] ], [ 16, "gingham23", 2476, "point", window.fortData.tables[18] ], [ 18, "plasterStove23", 7280, "point", window.fortData.tables[19] ], [ 22, "claret", 5276, "point", window.fortData.tables[20] ], [ 29, "cloth15布匹", 930, "point", window.fortData.tables[21] ], [ 30, "greenPrint23", 2210, "point", window.fortData.tables[22] ], [ 31, "stripe", 2346, "point", window.fortData.tables[23] ], [ 38, "cloth15雜貨", 930, "point", window.fortData.tables[24] ], [ 39, "goods15heap0", 728, "point", window.fortData.tables[25] ], [ 40, "goods15heap1", 728, "point", window.fortData.tables[26] ], [ 41, "goods15heap2", 728, "point", window.fortData.tables[27] ], [ 42, "goods15heap3", 728, "point", window.fortData.tables[28] ], [ 47, "paper", 8, "instance", "IyImIiIiIiI=" ], [ 48, "paper", 69, "instance", "KSsyIiIoJSK3uKO6bGxnZWduXnNXXVxcWnRVY2xzZHRxYm5uZHN2bmV1ZGltdHp4bmdrb29vdFhlb212bnxlb2FoZHJz" ], [ 49, "paper", 9, "instance", "IiIiIiIiIiIi" ], [ 50, "paper", 9, "instance", "IiIiIiIiIiIr" ], [ 51, "stone23", 24, "instance", "Ojc4Njc8OzlFQEs4T0tNPU5WVDhOS0w3" ], [ 52, "kilnPot23", 7, "instance", "sq2vREZBew==" ], [ 53, "kilnBlack23", 8, "instance", "UlKaRi5IQ3w=" ], [ 54, "post23", 13, "instance", "zNjUyLK6vpq31c/XxQ==" ], [ 55, "post23", 17, "instance", "T1Kmip10h6rVkJ+Pmlgpo4c=" ], [ 56, "raw23", 25, "instance", "bW5NeX8yeIRkipunrYN/tcuCempxk3SxsA==" ], [ 57, "stone23", 16, "instance", "ybHIroGMiKSop2EqKCkoMQ==" ], [ 58, "stone23", 13, "instance", "u5udkaWtmaSai42auA==" ], [ 59, "stone23", 12, "instance", "h4iIr6yZRTMqMS40" ], [ 60, "stone23", 13, "instance", "1MzIwtDQ0tXV1tXP1A==" ], [ 61, "stone23", 1, "instance", "7Q==" ], [ 62, "raw23", 2, "instance", "6tY=" ], [ 63, "iron23", 2, "instance", "vrY=" ], [ 64, "kilnBlack23", 1, "instance", "MQ==" ], [ 65, "gingham23", 12, "instance", "wjQmOSNwIpGOk544" ], [ 66, "raw23", 2, "instance", "3e8=" ], [ 67, "ash23", 45, "instance", "VmtTIlM/hn2PmZGqO0CkgS1pVTmDblRacZ1ZJ45anTGThjSVIipKbXOQhWYj" ], [ 68, "ash23", 1, "instance", "rQ==" ], [ 73, "post23", 6, "instance", "TdNNMTws" ], [ 74, "post23", 6, "instance", "3uxGLjs9" ], [ 75, "post23", 12, "instance", "laeBgD5FP0hJK0c1" ], [ 76, "post23", 12, "instance", "nrjBtDlIOE5KQU01" ], [ 77, "string23", 10, "instance", "iYeQkZKKioR+aA==" ], [ 78, "string23", 15, "instance", "5+zr6urp6erq7O3r7e3r" ], [ 79, "string23", 25, "instance", "r62lsKqzs6SspqOlqaimqaeiraOZl5+coQ==" ], [ 80, "indigo", 11, "instance", "d3RPSC5MTVU9QXQ=" ], [ 81, "cotton", 13, "instance", "lXIkJyIkJSIiIp7gvw==" ], [ 82, "stripe", 26, "instance", "kpVrKCJbTWOERSNUNn5yUSIsc66SyNysrZ8=" ], [ 83, "claret", 16, "instance", "jqcnIiIpKDkiIicvIn5AqA==" ], [ 84, "greenPrint23", 2, "instance", "zcg=" ], [ 85, "gingham23", 1, "instance", "uw==" ], [ 86, "claret", 1, "instance", "gQ==" ], [ 87, "china", 2, "instance", "sJg=" ], [ 88, "cobalt", 2, "instance", "tLo=" ], [ 89, "china", 17, "instance", "u66is7ONmrGRo761rcbFp6M=" ], [ 90, "cobalt", 30, "instance", "kpKccqiytaiuqK+wq3WOgYV3cl98Z4p/dGF7bqCD" ], [ 91, "cobalt", 26, "instance", "UV5TY1xiXG1TX1pcV15QYWd9U1xVY1Zgn7k=" ], [ 92, "brass", 4, "instance", "h42BiQ==" ], [ 93, "brass", 6, "instance", "k5o8OyIi" ], [ 94, "brass", 13, "instance", "IiIiIiIiIiIiIiIiIg==" ], [ 95, "brass", 29, "instance", "IiIiIiIiIiIiIiIiIkBKc2h7eG99emZtYX56cWs=" ], [ 96, "brass", 10, "instance", "oaKRjaafPj0kIg==" ], [ 97, "blackpot", 22, "instance", "dk1tV31VcGR6aMK6wbm5blsiIiIiIg==" ], [ 98, "brass", 6, "instance", "IiIiIiIi" ], [ 99, "clay4", 6, "instance", "urG1uL3D" ], [ 101, "china", 3, "instance", "wrCw" ], [ 102, "cedar", 10, "instance", "vcC/xOy82cHayQ==" ], [ 103, "boards", 9, "instance", "vrK0sK65trfs" ], [ 104, "boards", 21, "instance", "yJJ8x4lerItisI9fp4ZXpYRoqOXr" ], [ 105, "boards", 14, "instance", "LjhIPzVEIjW3xNK82tM=" ], [ 106, "leaf", 48, "instance", "pZivxLnUpZOWs7a8opeXmcPBoqulsLjKm5ivt7XCpqKkq7nCpZigqLrCpI+otLbI" ], [ 107, "coal23", 2, "instance", "amk=" ], [ 108, "grate23", 3, "instance", "IiI9" ], [ 109, "coal23", 2, "instance", "IiI=" ], [ 110, "grate23", 2, "instance", "Pzw=" ], [ 111, "ashlar23", 34, "instance", "rKbAyLautcO7yaC6uci+wLnEtrGxu7a/wsCsvba2ucO6sA==" ], [ 112, "coal23", 22, "instance", "QCJDJzQ1RCNCMSU4VmI1IiIoOkZHWQ==" ], [ 113, "ember23", 4, "instance", "LSkqNw==" ], [ 114, "coal23", 2, "instance", "k6g=" ], [ 115, "soot23", 2, "instance", "W1U=" ], [ 116, "wok23", 2, "instance", "x7s=" ], [ 117, "ash23", 1, "instance", "jA==" ], [ 118, "raw23", 1, "instance", "ww==" ], [ 120, "iron23", 12, "instance", "IiIiIqmKIzpKI0hU" ], [ 121, "raw23", 2, "instance", "1NY=" ], [ 122, "iron23", 2, "instance", "zdY=" ], [ 123, "glazed23", 6, "instance", "cIVTR3Cn" ], [ 124, "pear23", 9, "instance", "s6qzscXFxsbF" ], [ 125, "pear23", 37, "instance", "X0BBSVZRYXBQaFVPNWZVSjpAX0hSTGB3UE9CX2ZeVTqszNHWug==" ], [ 126, "glazed23", 8, "instance", "LCQqKTIwP1I=" ], [ 127, "kilnBlack23", 7, "instance", "gnA9KiZJUw==" ], [ 128, "willow", 1, "instance", "0Q==" ], [ 129, "willow", 17, "instance", "hruDvoW+fLl+soCyLycoJiY=" ], [ 130, "willow", 68, "instance", "3NndsZ7FvJuro83M0iwqLC0iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiI=" ], [ 131, "willow", 3, "instance", "19Hb" ], [ 132, "kilnRed23", 6, "instance", "rlCUWIic" ], [ 133, "dressed23", 2, "instance", "wtU=" ], [ 134, "cotton", 7, "instance", "STRNTzZQSQ==" ], [ 135, "stripe", 13, "instance", "Wlx0WzyAVzo+WmWuuA==" ], [ 136, "cedar", 4, "instance", "dYybwQ==" ], [ 137, "cedar", 65, "instance", "t6qyrCOrwsTBJbS9wrIjr7u/tiOwv7vDJba2xLUjuK7MqCO2vsnFJLW/u7kjtrzFvSO1v7rDI722vbUkubW9vSQ=" ], [ 138, "cedar", 65, "instance", "K2BUMCIsS19pIiRIVm9xLT9ZbyIsS1hqIj1fZF0iU1RMaiJHa3VPVXFhUk0iREpJayI/YGJTS0lZY10iJCUlIyI=" ], [ 139, "cotton", 212, "instance", "JCIipSMiJSIqIiKnIiIrIiIiMiJEPSIiIiIiIiIiIjQiIiYiIiJHTyIiIiIiIiI9IiIsIioiIkkiIjIiJFUiIiMiJyIjTCIiJCJLIjYiWjsiIjZeIiIwIiIiIiI9OyIiIiIiWiMiIiIySiIiJV8iIiIiIiIiIiIvIiIiYyIiIiIiUCIiIiIiIk4iIjoiIiQiSyIuQiIiJyJSIkNPIiIiYCIiIlwiIiIiJyIiSiIiJFwiIiQiSkwiIiIiIloiIiIiIiIiIiI0IiInIiIiIlIiIiIiQl0=" ], [ 140, "cotton", 1, "instance", "Jw==" ], [ 141, "cotton", 1, "instance", "Jg==" ], [ 142, "cobalt", 46, "instance", "wKm/goZ8goRyWmNrbHNrb359jnVuc5KFd3d9e4qHhYiOgX5+cnKFiYdya3R0eg==" ], [ 143, "indigo", 14, "instance", "IiKtIiIiIiIiIiIiLjk=" ], [ 144, "claret", 6, "instance", "IiLH4EM8" ], [ 145, "cotton", 2, "instance", "IiI=" ], [ 146, "cotton", 64, "instance", "u4aAjoeDd4uLhYN+iIV+bJORcbwiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjIg==" ], [ 147, "cotton", 1, "instance", "Ig==" ], [ 148, "cedar", 1, "instance", "qQ==" ], [ 149, "claret", 8, "instance", "UlRNWWVbSNQ=" ], [ 150, "blackpot", 1, "instance", "qQ==" ], [ 151, "clay4", 1, "instance", "sg==" ], [ 152, "walnut", 3, "instance", "Z7eh" ], [ 153, "walnut", 14, "instance", "RbJnSclxznBrZ7C6g5g=" ], [ 154, "walnut", 18, "instance", "IiIiJCciIiY1g3DPnZ2ZMFPh" ], [ 155, "walnut", 3, "instance", "3Ovh" ], [ 156, "faded15", 8, "instance", "IiIiIiIiIiI=" ], [ 157, "bronze", 24, "instance", "IisiKiIuIi0qKWUiIiIiKCMqIiuRJIIi" ], [ 158, "darkred23", 18, "instance", "IiIiIiIiIiIiIiIiIiIiIiIi" ], [ 159, "iron23", 33, "instance", "v0fORa5DyEHOQc5A1Ea9T8/N19Dc2tXGzNve4+Ta4OPB" ], [ 160, "iron", 10, "instance", "oaqtrJukq67y9w==" ], [ 161, "bronze", 10, "instance", "nLeUsPaer5Or9w==" ], [ 162, "rope15", 5, "instance", "pLG4uCI=" ], [ 163, "copper23", 28, "instance", "jYqMl4ySUpGWn5p6g4R/gH2Jl5qQkpFtlZydjw==" ], [ 164, "indigo", 10, "instance", "Ii4jJyMvfaWKbQ==" ], [ 165, "greenPrint23", 15, "instance", "MiJBLGIkSUVAQZVju2/R" ], [ 166, "cloth", 12, "instance", "IiciIiMiJCIiw2aM" ], [ 167, "brownpaint", 26, "instance", "IyQkNys5KzgtOjc2LC8sNS01KzgrQyQtJCQ=" ], [ 168, "brownpaint", 26, "instance", "eG97kpGXbqOel6KJiouUgpypkIeRo5GLcXI=" ], [ 169, "cotton", 2, "instance", "PTw=" ], [ 170, "string23", 2, "instance", "I6k=" ], [ 171, "leg23", 2, "instance", "k54=" ], [ 172, "blackpot", 7, "instance", "tcPPxdq7sQ==" ], [ 173, "gingham23", 2, "instance", "d2E=" ], [ 174, "cotton", 30, "instance", "U0W1REWlVUPLTkvGOj6qPz/HPz2pV1HdUFPMYkbb" ], [ 175, "blackwood", 18, "instance", "VFlcbWRqXIN6iSwuNEA4Qy0p" ], [ 176, "burlap", 20, "instance", "h5qMppzEnrObsaPLnaqNunyUvcw=" ], [ 177, "stripe", 3, "instance", "nJ2K" ], [ 178, "greenPrint23", 1, "instance", "zQ==" ], [ 179, "cloth", 1, "instance", "sw==" ], [ 180, "leg23", 72, "instance", "hnGId3x+fHl/fnxwgH14gHh3fHp6b3V+cXKDcHSBfH90f3R8dXhucH5ydHx/gm+EdIR+enR5eXV+Zm93eICCdHZ4f3R0dXpr" ], [ 181, "iron23", 1, "instance", "aw==" ], [ 182, "ash23", 6, "instance", "WFJMVlBW" ], [ 183, "greenPrint23", 1, "instance", "tA==" ], [ 184, "claret", 1, "instance", "fQ==" ], [ 185, "leg23", 2, "instance", "ep0=" ], [ 186, "cotton", 1, "instance", "ew==" ], [ 187, "reed", 1, "instance", "ZA==" ], [ 188, "head", 76, "instance", "t7fK09Xb4Ofl5+zs6O3q6fDv7/Dt7Ozw5PDt6+vo5+Tc1byqn5wpkZaapqekqK+bmZyfq5+prKienaimn5CnnJWik6OglZSKb0NEOw==" ], [ 189, "head", 76, "instance", "vsXKxcfFxse20tLQxMnEz83Mz8TQ0NDSw8zLys3QzcC7usK/pr1ZjZ+xrrCzp6mvpLKlvbWxs7W7s7Czr7Our6+qq6eokpKBcm5hQw==" ], [ 190, "stone", 17, "instance", "IyI3LzgxOCIlIzgvMS4iL0I=" ], [ 191, "pot", 7, "instance", "MCc7JSUtIg==" ], [ 192, "clay4", 3, "instance", "vuHM" ], [ 193, "shade", 2, "instance", "tLk=" ], [ 194, "blackpot", 6, "instance", "sXqWhGVu" ], [ 195, "cobalt", 2, "instance", "IiI=" ], [ 196, "clay4", 4, "instance", "0ayBjw==" ], [ 197, "indigo", 2, "instance", "4Jc=" ], [ 198, "stripe", 1, "instance", "4g==" ], [ 199, "claret", 1, "instance", "3g==" ], [ 200, "greenPrint23", 1, "instance", "2Q==" ], [ 201, "iron", 4, "instance", "za5xnA==" ], [ 202, "boards", 2, "instance", "l2Y=" ], [ 203, "iron", 4, "instance", "iKNeSg==" ], [ 204, "burlap", 19, "instance", "abB1jsNtjLwzUz9GhzpCUUaFrA==" ], [ 205, "reed", 3, "instance", "4Y6f" ], [ 206, "flax15", 19, "instance", "9uPr6eTi9uvt5+3i7ePf3+Pi3Q==" ], [ 207, "raw23", 18, "instance", "IyMkJSQlKCM2JSgkJCgpLCIi" ], [ 208, "kraft23", 44, "instance", "Nzs4bmBGNTk5VlRFOjk1ZHpFOldihDxEM3duQTxLeo2WsKPB2YfCpKy+utg=" ], [ 209, "string23", 44, "instance", "LVpALXE/LXRKLmlCM3NIL2BCOH0uhTNrUTJrTjBvL29fhlqQvFx2X5m3mcw=" ], [ 210, "china", 9, "instance", "LD89NkMxMC43" ], [ 211, "kilnRed23", 3, "instance", "Qi5I" ], [ 212, "kilnPot23", 5, "instance", "MU4/NnY=" ], [ 213, "china", 4, "instance", "LlRYeg==" ], [ 214, "brass23", 1, "instance", "yw==" ], [ 215, "brass23", 1, "instance", "4Q==" ], [ 216, "brass23", 2, "instance", "l5g=" ], [ 217, "brass23", 2, "instance", "0uI=" ], [ 218, "brass23", 6, "instance", "r6SataSl" ], [ 219, "iron23", 4, "instance", "v8fGxQ==" ], [ 220, "ash23", 2, "instance", "2d8=" ], [ 221, "step", 2, "instance", "4u4=" ], [ 222, "stone", 1, "instance", "2Q==" ], [ 223, "ash", 1, "instance", "OQ==" ], [ 224, "shade", 1, "instance", "kw==" ], [ 225, "reed", 3, "instance", "ko6b" ], [ 226, "willow", 9, "instance", "bHXIV2zJjJ7R" ], [ 227, "grain", 1, "instance", "Ig==" ], [ 228, "grain", 98, "instance", "I32KZGdzfJJfgideNncwKn+MJS4iYiJLZ395IiZsYmRddnlzgiaBTCQiWCZSJlYkYX8iJY4jKSKKJYsmQyYidnonIkMijSMjgCZhel6OIiZ1JYxjI44kd41OIiRZdyJyfls=" ], [ 229, "pot", 98, "instance", "IkkiIiMiImciNltMIjIlb0ciIiInIiIiInkiImU8dFUiMFoiIiUoIiIpIiMiLGBaIkokIlsiIiImJSI5TCJFIiIpJCIiIiJBIk8iIlQiUSYxLmY9SiIqIiM/IkslJCQjVSk=" ], [ 230, "cotton", 98, "instance", "U0pTJH9laiVqWiKGhmp1IiKHTWMwRFBRIiQiQn1rImk0R3d2SmZRaFR/RYdoWyJ/WHh3IkuXPEyHJCmJIn1qIkx8UXZqZmZqInJJSlU0TV9cUyUicYRUcmx4XYxhIjs3KmQ=" ], [ 231, "pot", 1, "instance", "wQ==" ], [ 232, "cloth", 11, "instance", "RJNCQpIqRnpffZk=" ], [ 233, "walnut", 22, "instance", "b159Z2Vaa1aHZWtkYl5mQXBebWN6aA==" ], [ 234, "grainHemp23", 2, "instance", "3+M=" ], [ 235, "string23", 2, "instance", "gLc=" ], [ 236, "coal", 1, "instance", "OQ==" ], [ 237, "rope15", 32, "instance", "6tXS4tTi4dzi3NDi3tTi4tbi4s/h2s/i4uHb2tHa4u4=" ], [ 238, "dark", 1, "instance", "Ig==" ], [ 239, "dressed23", 10, "instance", "ydHCvr3Cxce8yw==" ], [ 240, "dressed23", 10, "instance", "nJKLgoRtlHBlXw==" ], [ 241, "dressed23", 10, "instance", "wMLLvMPMx8DCyg==" ], [ 242, "dressed23", 10, "instance", "uKqwt7GotZSalA==" ], [ 243, "ash", 11, "instance", "W18tXIhvfTZtNjY=" ], [ 244, "ash", 25, "instance", "vJGNtCLAxcWTnMciIrAisyKsIiKvIiIjIg==" ], [ 245, "ash", 15, "instance", "vbKooK6erLjEzmW6cpah" ], [ 246, "ash", 21, "instance", "VUciU0QigSJ7f1ciSlpXWE9xR8FQ" ], [ 247, "step", 117, "instance", "IiIiOXJ1hCIiIn8iUiIiIiJ3Io4iIlIiVGdwVHMiImlhJTqXgiIidSKEIjI1dnIiImqDfnd/cqdeTiJ/PSJ7In8ibI11ZCIiIiZ7IiIilSIiLSKjIkwiIociIm97InAiIiIiIioiIiJkpCIiWSIiIiIiRnYi" ], [ 248, "step", 63, "instance", "Yn+ZY4CTkoCDgZWKlJ9uUYBIg09udV9+inhyq3+JelOPjmubgk6ci5KQlXVoXneEa1pZlnR1YXqdi4d5iyJS" ], [ 249, "step", 69, "instance", "Z8W/ucK3uoS3irZlbcJwxK/CwH18ciK6uLZVr7Ons8HDhqe8wae/x6JjX8Okco2mbrR7esC5tLnDbrunYbOzbnRcwria" ], [ 250, "step", 111, "instance", "OyIiIkOUIjhcIi0iIkwiIiJNIiIiIiKSPCIiXCIlT0JNTJBBIiIiIiI0IiIiQyIrNyJKQiUiIiIiIiIiIjUiIiJRIiJRSaEiIkIqMiKFUiIiIkNPIz4iIiIibCIiIiIicWUiIiIiLSIiIjMiRT4/" ], [ 251, "plaster23", 48, "instance", "IiIiIiIiIiIiIiMiJCMiIiIiIiIiIiIiIiIiIiIkIyMjIyMjIyMiIiIiIiIiIiIi" ], [ 252, "plaster23", 32, "instance", "IiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIkJCI=" ], [ 253, "plaster23", 47, "instance", "IiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyIiIiIiIiI=" ], [ 254, "plaster23", 33, "instance", "IiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIkIiknKSoiIiIi" ], [ 286, "rim23", 96, "instance", "uL6+v7+/v8bC1b7Px9XB1MLFubS4naaUuJfXt4q5pMeyxLTEubm1v7i+xMG5vce4ybbMs7e+zdC8qrewuaC6lsKLuF+2Ua56rIjRyITGmcKbuJu9icZTyFS1ULxRtl7I" ], [ 287, "rim23", 66, "instance", "zsLMyNPBzs7Rzs/Y19DQ0cm/z7TSwca18rG9s9PExtjF3cjSvtPJ17a2q7ikuY3Wo7q4o9bG4MvE1sDJoLq/8zD3" ], [ 288, "rim23", 94, "instance", "0srg1dzX2+LW4tPj0uPN3sPZvs+sy63Hoc/I8qy6xLjDwcXEy8bNw9LV08bIysS+yrrUyMnH2OKzzL3VqtOt6o/fcM2aw6LE6/e2pc6bzq7Np8Wn2abLb8p1xnjbiQ==" ], [ 289, "rim23", 68, "instance", "izzivunP8tTo4ebX587tyd3K6MziwtnB1+OpucLk0fHZ6tXvzePE5bjnuNC6y9ifzs7NzLbLt8r076yxs6G9u9loQvQ=" ], [ 364, "stone23", 2, "instance", "Z2Q=" ], [ 365, "dressed23", 4, "instance", "vM3Nwg==" ], [ 366, "ashlar23", 5, "instance", "JSdZhyI=" ], [ 369, "stone23", 2, "instance", "Vmg=" ], [ 370, "iron23", 12, "instance", "obOlsrG0p7KWn72q" ], [ 371, "iron23", 8, "instance", "Use2iLxGs5Q=" ], [ 372, "post23", 14, "instance", "x8vTvr3GfImIgKGNmLo=" ], [ 373, "raw23", 2, "instance", "UzE=" ], [ 374, "post23", 8, "instance", "n57AvXKHfXY=" ], [ 375, "raw23", 6, "instance", "uLgiItjD" ], [ 380, "post23", 30, "instance", "f36NkouCT2xpWW5MZ2NlZmdjb1FaWFBbaH+YjYJd" ], [ 381, "dressed23", 2, "instance", "maU=" ], [ 382, "dressed23", 2, "instance", "ysk=" ], [ 383, "carved23", 2, "instance", "j5Q=" ], [ 384, "dressed23", 2, "instance", "3Ng=" ], [ 385, "dressed23", 2, "instance", "wsE=" ], [ 386, "dressed23", 10, "instance", "0Z0umpKYL8dkYQ==" ], [ 387, "carved23", 13, "instance", "PiIiIiIiIiIiIiKBIg==" ], [ 389, "carved23", 6, "instance", "IiIiIiIi" ], [ 390, "carved23", 7, "instance", "x4Fxe296jw==" ], [ 391, "carved23", 31, "instance", "Iyo2OTU1NjQzODY6Nzg3NzUsJjIzNjQ3NTk1NjYrKg==" ], [ 392, "darkred23", 12, "instance", "kIJ9jMS5vKKekJap" ], [ 393, "darkred23", 6, "instance", "g4e/h723" ], [ 394, "post23", 4, "instance", "bEptTg==" ], [ 395, "darkred23", 2, "instance", "v7Y=" ], [ 396, "shellac23", 5, "instance", "IiVeXSY=" ], [ 397, "pear23", 5, "instance", "NIWHjZM=" ], [ 398, "iron", 100, "point", "IiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg==" ] ]
};
