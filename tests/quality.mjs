import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'

const read = path => readFileSync(new URL('../docs/'+path, import.meta.url))
const scene = JSON.parse(read('scene.json'))
const textures = JSON.parse(read('textures/index.json'))
const lod = JSON.parse(read('lod/index.json'))
function checked(path, size) {
  const data = read(path)
  assert.equal(data.length, size, path)
  assert.ok(path.includes(createHash('sha256').update(data).digest('hex').slice(0,12)),path)
  return data
}
const unpack = ({url,bytes}) => JSON.parse(gunzipSync(checked(url,bytes)))
const tables = unpack(lod.core)
tables.splice(12,2,...unpack(lod.temple))
assert.deepEqual(tables,JSON.parse(gunzipSync(read(scene.tables))))
const names = scene.models.filter(([p])=>lod.detail.includes(p)).flatMap(([,parts])=>Object.keys(parts))
assert.equal(lod.detail.length,10)
assert.deepEqual(Object.keys(lod.index).sort(),names.sort())
const preview = gunzipSync(checked(lod.file,lod.bytes))
let offset = 0
for (const [key,[n,start,size]] of Object.entries(lod.index)) {
  assert.equal(start,offset,key)
  assert.ok(n>0 && size>n*14 && (size-n*14)%6===0,key)
  for(let j=start+14*n;j<start+size;j+=2) assert.ok(preview.readUInt16LE(j)<n,key)
  offset+=size
}
assert.equal(offset,preview.length)
assert.deepEqual(Object.keys(textures).sort(),Object.keys(scene.textures).sort())
const labels = new Set(Object.values(textures).map(t=>t.label))
assert.equal(labels.size,Object.keys(textures).length)
const report = []
for (const [name,edge,budget] of [['low',1024,80],['medium',2048,280],['high',4096,430]]) {
  let bytes = lod.core.bytes + lod.bytes, gpu = 0
  for (const [path] of scene.models) if (!lod.detail.includes(path)) bytes+=scene.sizes[path]
  for (const [source,t] of Object.entries(textures)) {
    assert.equal(t.high[0],source)
    const [path,w,h,size] = t[name]
    assert.ok(w>0 && h>0 && w<=edge && h<=edge,path)
    checked(path,size)
    gpu += w*h*16/3
    if (!t.label.startsWith('poplar') && t.label!=='sakyamuni22') bytes+=size
  }
  assert.ok(gpu/2**20<budget,name)
  if(name==='low') assert.ok(bytes<9000000)
  report.push({quality:name,initialBytes:bytes,textureMiB:(gpu/2**20).toFixed(1)})
}
console.table(report)
