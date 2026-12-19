import assert from 'node:assert/strict'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {Script} from 'node:vm'

const docs=join(dirname(fileURLToPath(import.meta.url)),'..','docs')
const text=file=>readFileSync(join(docs,file),'utf8')
const files=readdirSync(docs)
const scene=JSON.parse(text('scene.json'))
const listed=Object.keys(scene.sizes).sort()
assert.deepEqual(listed,readdirSync(join(docs,'assets')).map(f=>'assets/'+f).sort())
assert.deepEqual(listed,[...scene.models.map(([url])=>url),scene.tables,...Object.keys(scene.textures)].sort())
const read=path=>readFileSync(join(docs,path))
let total=0,parts=0
for(const path of listed){
  const b=read(path)
  assert.equal(b.length,scene.sizes[path],path)
  const hash=createHash('sha256').update(b).digest('hex').slice(0,12)
  assert.ok(path.includes(hash),path)
  total+=b.length
}
assert.equal(total,scene.total)
for(const [path,index] of scene.models){
  const b=gunzipSync(read(path))
  let offset=0
  for(const [name,[vertices,start,size]] of Object.entries(index)){
    assert.equal(start,offset,name)
    assert.ok(vertices>0&&vertices<65536,name)
    const indices=start+vertices*14
    assert.ok(indices<start+size&&(start+size-indices)%6===0,name)
    for(let i=indices;i<start+size;i+=2)assert.ok(b.readUInt16LE(i)<vertices,name)
    parts++
    offset+=size
  }
  assert.equal(offset,b.length)
}
const tables=JSON.parse(gunzipSync(read(scene.tables)))
assert.ok(tables.every(v=>Buffer.from(v,'base64').length))
for(const file of files.filter(f=>f.endsWith('.js')))new Script(text(file),{filename:file})
const web=files.filter(f=>/\.(html|css|js)$/.test(f)).map(text).join('\n')
const links=new Set()
for(const file of files.filter(f=>/\.(html|css)$/.test(f))){
  const s=text(file)
  for(const [,link] of s.matchAll(/(?:href="|src="|url\(['"]?)([^'")\s]+)/g)){
    if(link.startsWith('#')||link.startsWith('https://'))continue
    assert.ok(!link.startsWith('/')&&!link.includes('..')&&!link.includes(':'),link)
    const [url,hash]=link.split('#')
    assert.ok(existsSync(join(docs,url)),link)
    if(hash)links.add(hash)
  }
}
const variants=JSON.parse(text('textures/index.json'))
for(const url of Object.keys(scene.textures)){
  const key=variants[url].label
  assert.ok(web.includes(url)||web.includes(key),url)
}
for(const file of files.filter(f=>f.endsWith('.webp')))assert.ok(web.includes(file)||text('index.js').includes("'"+file.slice(0,-5)+"'"),file)
assert.ok(!web.includes('file:///'))
assert.equal((text('index.html').match(/class="label gate"/g)||[]).length,7)
const grove=new Script(text('poplar.js')+'\ncreatePoplarGrove()').runInNewContext()
const field=grove.polygon
const twiceArea=field.reduce((sum,[x,z],i)=>{
  const [X,Z]=field[(i+1)%field.length]
  return sum+x*Z-z*X
},0)
assert.ok(Math.abs(Math.abs(twiceArea)/2-10000*2/3)<.001)
assert.ok(field.every(([x])=>x < -390))
assert.ok(grove.trees.length>0)
assert.ok(grove.stops.every(([id])=>id.startsWith('poplar')))
assert(links.has('poplars') && links.has('walk-poplars'))
for(const {x,z,girth} of grove.trees){
  for(let i=1;i<grove.route.length;i++){
    const [a,b]=grove.route[i-1], [X,Z]=grove.route[i]
    const dx=X-a, dz=Z-b
    const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
    assert(Math.hypot(x-a-t*dx,z-b-t*dz)>.327*girth+.45,'Tree blocks west gate walk')
  }
}
console.log('Verified',parts,'meshes,',listed.length,'assets,',links.size,'linked tour destinations,',total,'asset bytes.')
