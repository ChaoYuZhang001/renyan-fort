import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8')
const ctx = {window:{}}
for (const file of ['plan','evidence-data']) runInNewContext(read('docs/'+file+'.js'),ctx)
const {fortEvidence:{records,levels,sources},fortPlan:plan} = ctx.window
const ids = new Map(records.map(item => [item.id,item]))
assert.equal(ids.size, records.length, 'Duplicate evidence record')
const home = read('docs/index.html'), walk = read('docs/walk.html')
const overview = home.match(/<svg id="overview"[\s\S]+?<\/svg>/)[0]
for (const [,key] of overview.matchAll(/href="walk.html#([\w-]+)"/g)) {
  assert(ids.has(key==='wall' ? 'steps' : key), 'Missing evidence for '+key)
}
for (const item of records) {
  for (const field of ['name','coordinate','dimensions','method','pending']) assert(item[field]?.trim(), item.id+' '+field)
  assert(Number.isFinite(item.x) && Number.isFinite(item.z), item.id)
  assert.equal(item.level,item.claims[0].level)
  for (const {level,text,source} of item.claims) {
    assert(text && levels[level], item.id)
    const ref = sources[source]
    assert(ref?.title && ref.page, 'Missing locator for '+item.id)
    if (level==='account') assert.match(ref.url,/^https:\/\//)
  }
}
const near = (id,x,z) => {
  const item = ids.get(id)
  assert(Math.hypot(item.x-x,item.z-z)<.1, 'Evidence location differs from scene for '+id)
}
plan.gates.forEach(({title,x,z},i) => {
  const id = 'g'+(i+1)
  assert.equal(ids.get(id).name,title)
  near(id,x,z)
})
assert.equal(plan.stairways.length,8)
assert.equal(new Set(plan.stairways.map(s=>s.id)).size,8)
for(const {id,title,route} of plan.stairways) {
  const key = id==='wall' ? 'steps' : id
  near(key,...route[0])
  const entry = ids.get(key)
  assert.equal(entry.level,'illustration')
  assert.equal(entry.name,title)
  assert.equal(entry.extra.route,id)
  const markers = overview.split('href="walk.html#'+id+'"')
  assert.equal(markers.length,2,'Expected one map link for '+id)
  assert(markers[1].split('</a>')[0].includes('>'+title+'</text>'),id)
}
near('yard',plan.yard.x,plan.yard.z)
near('kuixing',...plan.tower)
near('poplars',...runInNewContext(read('docs/poplar.js')+'\ncreatePoplarGrove().centre'))
for (const id of ['steps','poplars','clan-cao']) assert.equal(ids.get(id).level,'illustration')
for (const id of ['li','clan-zhang']) assert.equal(ids.get(id).level,'estimate')
assert(ids.get('poplars').claims.some(c=>c.level==='account'))

const notice = read('NOTICE.md')
const links = text => text.match(/https:\/\/sketchfab\.com\/3d-models\/[\w-]+-[a-f0-9]{32}/g)?.sort()
assert.equal(new Set(links(notice)).size,3)
assert.deepEqual(links(walk),links(notice))
assert(!walk.includes('3d-models/none-'))
const textures = Object.keys(JSON.parse(read('docs/scene.json')).textures)
const names = [...notice.matchAll(/^\| `((?:surface|poplar)-[a-f0-9]+\.\w+)` \| `(\w+)` \| ([^|]+) \| ([^|]+) \|$/gm)]
assert.deepEqual(names.map(row=>'assets/'+row[1]).sort(),textures.sort())
for (const [,,,usage,source] of names) {
  assert(usage.trim() && source.trim())
  if (!source.includes(' · ')) continue
  for(const slug of source.split(' · ')[1].split('、')) assert(notice.includes('https://polyhaven.com/a/'+slug+')'),slug)
}
console.log('Verified',records.length,'evidence entries, 3 model credits and',textures.length,'texture references.')
