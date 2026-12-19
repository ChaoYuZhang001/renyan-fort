const skins = {
  poplarBark: "assets/poplar-b14e2c1fac98.webp",
  poplarBarkN: "assets/poplar-ddf43059f484.webp",
  poplarLeaf: "assets/poplar-edcafa2b0a49.webp",
  poplarMeadow: "assets/poplar-f3539f5f7ead.webp",
  bluecloth: "assets/surface-d1e6644fb742.webp",
  redcloth: "assets/surface-76e4ef90f7b1.webp",
  striped: "assets/surface-f813aae26578.webp",
  reedmat: "assets/surface-b8c1a1c172da.jpg",
  pavers: "assets/surface-df6c8c36bc02.webp",
  ambient: "assets/surface-875a68c1cfbb.jpg",
  kiln: "assets/surface-99a77065c3c1.webp",
  earth: "assets/surface-792e1a2de44d.webp",
  earthwall: "assets/surface-aa7fccbf4e2d.webp",
  granite: "assets/surface-73bb3bd51e30.webp",
  timber: "assets/surface-8429f9b0a713.webp",
  kilnN: "assets/surface-808a5b6656b2.webp",
  earthN: "assets/surface-4310f8a1b6a3.webp",
  earthwallN: "assets/surface-a9d69926c359.webp",
  graniteN: "assets/surface-3fbb04705699.webp",
  timberN: "assets/surface-ea6f91b140e6.webp",
  mist: "assets/surface-40a0cba69cde.jpg",
  patina: "assets/surface-18c9036ed4ee.webp",
  slab: "assets/surface-e6e4c46758ea.jpg",
  flower23: "assets/surface-d2d400be574a.webp",
  gingham23: "assets/surface-0df00fadf86b.webp",
  gravel23: "assets/surface-12e0207879e7.webp",
  gravel23N: "assets/surface-3ca848d26572.webp",
  lime23: "assets/surface-9e48e433a749.webp",
  lime23N: "assets/surface-571ddcba46cb.webp",
  linen23: "assets/surface-04365fd3faef.webp",
  linen23N: "assets/surface-262599421177.webp",
  oiled23: "assets/surface-ee83f37eec6f.webp",
  oiled23N: "assets/surface-78a6e10e2b7b.webp",
  paversN: "assets/surface-ae0cc5d4725a.webp",
  rough23: "assets/surface-e3ff0f0421f6.webp",
  rough23N: "assets/surface-97c9a05acd2c.webp",
  baseLight23: "assets/surface-5f2b8b8e4e8b.webp",
  buildingLight23: "assets/surface-a6ccad5d7177.webp"
};

const T = THREE, $ = id => document.getElementById(id), view = $("model"), wscene = new T.Scene, camera = new T.PerspectiveCamera(29, 1, .05, 550);

const quality = window.fortData.quality;
let G = new T.Group;

let renderer, dirty = !0, geo = (new T.Vector3(0, 10, 0), {}), material = {}, groups = {}, seed = 488;

try {
  renderer = new T.WebGLRenderer({
    canvas: view,
    alpha: !0,
    context: view.getContext("webgl2"),
    preserveDrawingBuffer: false
  });
  renderer.shadowMap.enabled = quality.shadow > 0;
  renderer.debug.onShaderError = (gl, program) => {
    window.tourError(Error("WebGL shader " + gl.getProgramInfoLog(program)));
  };
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = !1;
} catch (e) {
  $("error").hidden = !1;
}

const sun = new T.DirectionalLight(16772041, 2.75), sky = new T.HemisphereLight(14872575, 13416094, 2.18);

sun.position.set(-42, 45, 36);

sun.target.position.set(0, 12, 0);

sun.castShadow = quality.shadow > 0;

Object.assign(sun.shadow.camera, {
  left: -24,
  right: 24,
  top: 25,
  bottom: -27,
  near: 1,
  far: 148
});

sun.shadow.mapSize.set(quality.shadow || 1, quality.shadow || 1);

sun.shadow.bias = -13e-5;

sun.shadow.normalBias = .012;

wscene.add(G, sun, sky, sun.target);

function sceneTexture(path) {
  const image = window.fortData.images[path];
  if (!image) throw Error("Missing texture " + path);
  const t = new T.Texture(image);
  t.needsUpdate = true;
  return t;
}

const tx = {};
for (const k in skins) {
  if (k.startsWith("poplar")) continue;
  const t = sceneTexture(skins[k]);
  t.colorSpace = k.endsWith("N") ? T.NoColorSpace : T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = Math.min(quality.anisotropy, renderer?.capabilities.getMaxAnisotropy() || 1);
  tx[k] = t;
}

function rand() {
  seed = 1664525 * seed + 1013904223 >>> 0;
  return seed / 4294967296;
}

tx.brick = tx.kiln;

tx.wood = tx.timber;

tx.rock = tx.granite;

let inks = {
  pine: 9528395,
  beam: 6701107,
  dark: 3156517,
  bar: 10783590,
  stucco: 16116175,
  slate: 5396824,
  stone: 12432548,
  plinth: 12239038,
  head: 6909032,
  iron: 3552818,
  lac: 7420203,
  bronze: 7824200,
  step: 9670016
};

let typ = {
  pine: "wood",
  beam: "wood",
  bar: "wood",
  stucco: "rock",
  stone: "rock",
  plinth: "brick",
  slate: "patina",
  head: "rock",
  step: "slab",
  lac: "wood",
  dark: "wood",
  bronze: "patina"
};

for (let k in inks) {
  const tex = tx[typ[k]];
  material[k] = new T.MeshStandardMaterial({
    color: inks[k],
    roughness: "slate" === k ? .68 : .9,
    map: tex || null,
    side: T.DoubleSide,
    metalness: "bronze" === k ? .35 : 0,
    ...tex && [ "step", "plinth", "stone" ].includes(k) ? {
      bumpMap: tex,
      bumpScale: "plinth" === k ? .035 : .012
    } : {}
  });
}
