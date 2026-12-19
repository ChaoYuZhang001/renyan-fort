// Keep compact local measurements and UVs in the binary pack until a part is needed.
function unpackPart([name, count, bytes]) {
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const g = new T.BufferGeometry();
  const points = new Float32Array(3 * count), uv = new Float32Array(2 * count);
  const normals = new Int8Array(3 * count), colors = new Float32Array(3 * count);
  for (let i = 0; i < count; i++) {
    const off = 14 * i;
    for (let j = 0; j < 3; j++) {
      points[3*i+j] = v.getInt16(off+2*j,true) / 1e4;
      normals[3*i+j] = v.getInt8(off+6+j);
      colors[3*i+j] = v.getUint8(off+9) / 169;
    }
    uv[2*i] = v.getInt16(off+10,true) / 4096;
    uv[2*i+1] = v.getInt16(off+12,true) / 4096;
  }
  g.setAttribute("position", new T.BufferAttribute(points,3));
  g.setAttribute("normal", new T.BufferAttribute(normals,3,true));
  g.setAttribute("color", new T.BufferAttribute(colors,3));
  g.setAttribute("uv", new T.BufferAttribute(uv,2));
  g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer, bytes.byteOffset+14*count, (bytes.length-14*count)/2),1));
  g.name = name;
  g.userData.part23 = true;
  return g;
}

// One pack can serve several temples. Request by instance bounds, decode just the
// parts near the visitor, then drop the entire buffer beyond the exit threshold.
const nearbyPacks = new Set();
function selectSculpture(q, distance) {
  const pack = q.pack;
  if (distance < 38 || (distance < 55 && nearbyPacks.has(pack))) {
    pack.wanted = true;
    if (!nearbyPacks.has(pack)) {
      nearbyPacks.add(pack);
      pack.decoded = new Map();
      if (!pack.loading) {
        pack.loading = pack.load().then(parts => {
          if (nearbyPacks.has(pack)) {
            pack.parts = parts;
            renderer.shadowMap.needsUpdate = dirty = true;
          }
        }).catch(window.tourError).finally(() => { pack.loading = null; });
      }
    }
  }
  if (pack.parts && distance < (q.item.geometry === q.g ? 19 : 25)) {
    if (!pack.decoded.has(q.k)) pack.decoded.set(q.k, unpackPart(pack.parts[q.k]));
    q.item.geometry = pack.decoded.get(q.k);
  } else q.item.geometry = q.g;
}

function releaseSculptures() {
  for (const pack of nearbyPacks) {
    if (pack.wanted) { pack.wanted = false; continue; }
    for (const g of pack.decoded.values()) g.dispose();
    pack.decoded.clear();
    pack.parts = null;
    nearbyPacks.delete(pack);
  }
}
