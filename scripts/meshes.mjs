// Make a single low-detail pack for distant statues. All parts of one figure
// use the same grid in local coordinates, including along material boundaries.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { gzipSync, gunzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'

const docs = new URL('../docs/', import.meta.url)
const scene = JSON.parse(readFileSync(new URL('scene.json', docs)))
const chunks = [], index = {}, detail = []
let offset = 0
function simplify(bytes, count) {
  const remap = [], vertices = [], triangles = [], seen = new Map()
  for (let i = 0; i < count; i++) {
    const v = bytes.subarray(14*i, 14*i+14)
    const cell = [0,2,4].map(k => Math.round(v.readInt16LE(k) / 560)).join()
    if (!seen.has(cell)) {
      seen.set(cell, vertices.length)
      vertices.push(v)
    }
    remap.push(seen.get(cell))
  }
  for (let i = 14 * count; i < bytes.length; i += 6) {
    const a = remap[bytes.readUInt16LE(i)], b = remap[bytes.readUInt16LE(i+2)], c = remap[bytes.readUInt16LE(i+4)]
    if (a !== b && a !== c && b !== c) triangles.push(a,b,c)
  }
  if (!triangles.length) return [count, bytes]
  const faces = Buffer.alloc(triangles.length * 2)
  triangles.forEach((id,i) => faces.writeUInt16LE(id, i*2))
  return [vertices.length, Buffer.concat([...vertices, faces])]
}
for (const [file, parts] of scene.models) {
  if (!Object.keys(parts).every(name => /^icon\d+/.test(name))) continue
  detail.push(file)
  const raw = gunzipSync(readFileSync(new URL(file, docs)))
  for (const [key,[count,start,length]] of Object.entries(parts)) {
    const [n,b] = simplify(raw.subarray(start,start+length), count)
    index[key] = [n, offset, b.length]
    chunks.push(b)
    offset += b.length
  }
}
const pack = gzipSync(Buffer.concat(chunks), {level:9})
const hash = createHash('sha256').update(pack).digest('hex').slice(0,12)
const file = 'lod/figures-' + hash + '.bin'
mkdirSync(new URL('lod/', docs), {recursive:true})
writeFileSync(new URL(file, docs), pack)
const tableData = JSON.parse(gunzipSync(readFileSync(new URL(scene.tables,docs))))
function writeTable(name, value) {
  const data = gzipSync(JSON.stringify(value), {level:9})
  const digest = createHash('sha256').update(data).digest('hex').slice(0,12)
  const url = 'lod/' + name + '-' + digest + '.bin'
  writeFileSync(new URL(url,docs),data)
  return {url, bytes:data.length}
}
const temple = writeTable('temple',tableData.slice(12,14))
tableData[12] = tableData[13] = null
const core = writeTable('core',tableData)
writeFileSync(new URL('lod/index.json', docs), JSON.stringify({file, bytes:pack.length, detail, index, core, temple})+'\n')
console.log('Preview', Object.keys(index).length, 'parts,', pack.length, 'bytes')
