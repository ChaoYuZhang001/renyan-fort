import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {plan, syncMap} from '../scripts/map.mjs'

syncMap(true)
const read = file => readFileSync(new URL('../docs/'+file,import.meta.url),'utf8')
const tour = read('tour.js')
const {gates, wall, stairs, stairways, nearestStair, edges, yard, playerRadius, tower, closest, inside, streets} = plan
const masonry = [], steps = []
// Use the same geometry builders, grid and movement functions as the browser.
// The drawing sinks record locations and dimensions instead of using a GPU.
const noop = () => {}
const doors34 = {showcase:[], all:new Map()}
const homes34 = {buckets:new Map()}
const map = {querySelectorAll:()=>[]}
const scope = {
  $:()=>map, openPane:noop, more24:new Map(), px:0, pz:0, yaw:0,
  corners22:plan.corners, streets24:streets, access22:stairs.route, penEdge22:edges[9],
  wallPlan:wall, cross14:true, lastSpotIndex:-1, stops27:[], loft34:{buildings:[]},
  southStairs:stairs, stairways, nearestStair, stairStop:s=>65+stairways.indexOf(s), familyPlan:yard, playerRadius, edges18:edges, gates18:gates,
  KX:tower[0], KZ:tower[1], w18:edges[9], pen18:edges[9].q(22),
  closest22:closest, inside22:inside, wide22:false, post22:wall.postOffset, foot28:wall.baseHalf,
  poplar35:runInNewContext(read('poplar.js')+'\ncreatePoplarGrove()'),
  solids:[], oriented14:[], hitGrid23:null, doors34, homes34,
  chance23:()=>.5, roof23:noop, panelBox:noop,
  frame23(x,y,z,a) {
    return {put:noop,beam:noop,box(m,u,h,v,w,H,d) {
      if (h<2 && H>.4) masonry.push([x+Math.sin(a)*v,z-Math.sin(a)*u,d,w])
    }}
  },
  cube(m,x,y,z,w,h,d) {
    if (m==='step' && d===stairs.width) steps.push({x,z,top:y+h/2,w})
  }
}
const parts = ['plan18','drawWallStairs','allow18','solid','elevation','passes','featureDoor34',
  'local34','gate23','indexCollisions','clear23'].map(name => {
    const start=tour.indexOf('function '+name+'(')
    const end=tour.indexOf('\n}',start)
    assert(start>=0 && end>start,'Missing function '+name)
    return tour.slice(start,end+2)
})
runInNewContext(parts.join('\n'),scope)
const {passes, elevation} = scope
scope.plan18()
for (const [i,{x,z}] of gates.entries()) {
  assert(map.innerHTML.includes('data-stop="'+(58+i)+'" transform="translate('+x+' '+z+')"'))
}
assert(map.innerHTML.includes('data-stop="65" transform="translate('+stairs.route[0].join(' ')+')"'))
for (const {p} of streets) assert(map.innerHTML.includes('points="'+p.map(q=>q.join(',')).join(' ')+'"'))
for(const stair of stairways) scope.drawWallStairs(stair)
scope.gate23(1)
scope.gate23(-1)
scope.indexCollisions()

let samples=0
function walk(points,h=0) {
  for (let i=1;i<points.length;i++) {
    const [a,b] = points[i-1], [c,d] = points[i]
    const n = Math.ceil(Math.hypot(c-a,d-b)/.095)
    for (let j=0;j<=n;j++) {
      const x=a+(c-a)*j/n, z=b+(d-b)*j/n
      const next=elevation(x,z,h)
      assert(Math.abs(next-h)<.22 && passes(x,z,next), 'Blocked at '+[x,z,next])
      h=next
      samples++
    }
  }
  return h
}

// Project the actual arch path at eye height. Check both sides of the passage.
const arch=[]
wall.traceArch({moveTo:noop,absarc:noop,closePath:noop,lineTo:(u,v)=>arch.push([u,v])})
const radius=-arch[0][0]
assert.equal(gates.length,7)
for (const gate of gates) {
  assert(streets.some(({p})=>p.some(([x,z])=>gate.x===x && gate.z===z)),gate.title)
  assert.equal(walk(gate.approach),0)
  for (const sign of [-1,1]) {
    for (const v of [-3,0,3]) {
      const near = sign*(radius-playerRadius)
      assert(passes(...gate.at(v,near-sign*.08),0),gate.title+' passage too narrow')
      assert(!passes(...gate.at(v,near+sign*.01),0),gate.title+' intersects a jamb')
    }
    if (gate.title==='上西门') {
      // This gate turns through a barbican and has no bridge.
      assert(!passes(...gate.at(14,sign*11.5),0),'Barbican wall')
    } else assert(!passes(...gate.at(8,sign*wall.bridgeRail),0),gate.title+' bridge rail')
  }
}
for (const edge of edges) {
  for (let u=1;u<edge.l;u+=.5) {
    if (edge.g.some(g=>Math.abs(u-g.t)<radius)) continue
    assert(!passes(...edge.q(u),0),'Wall breach on edge '+edge.i+' at '+u)
    samples++
  }
}

assert.equal(stairways.length,8)
assert.equal(steps.length,39*8)
for (const stair of stairways) {
  assert(map.innerHTML.includes('data-stop="'+scope.stairStop(stair)+'" transform="translate('+stair.route[0].join(' ')+')"'))
  assert.equal(walk(stair.route),wall.height,stair.title)
  assert.equal(walk(stair.route.slice().reverse(),wall.height),0,stair.title)
  assert.equal(walk([stair.route[3],...stair.descend(...stair.route[3])],wall.height),0,stair.title)
  assert(stair.gap[0]>0 && stair.gap[1]<stair.edge.l)
  const middle = stair.edge.q(stair.start+8,stair.z)
  const height = elevation(...middle,0)
  assert.equal(walk([middle,...stair.descend(...middle)],height),0)
}
for (const {x,z,top,w} of steps) {
  const floor=elevation(x,z,0)
  assert(Math.abs(floor-top)<stairs.rise && Math.abs(floor-elevation(x+w/3,z,0))<.1)
  const s=nearestStair(x,z), [u,v]=s.edge.uv(x,z)
  assert(Math.abs(v-s.z)<1e-6)
  for (const sign of [-1,1]) assert(!passes(...s.edge.q(u,v+sign*s.railOffset),floor))
}
const circuit = runInNewContext(tour.slice(tour.indexOf('const turn22 ='),tour.indexOf('const kPath22 ='))+'loop22',scope)
assert.equal(walk(circuit),0)
assert.equal(doors34.showcase.length,2)
for (const q of doors34.showcase) {
  const door={closed:false}
  doors34.all.set(q.id,door)
  homes34.buckets.set(197*Math.floor(q.x/10)+Math.floor(q.z/10),[q])
  walk([[q.x-1.6,q.z],[q.x+1.6,q.z]])
  door.closed=true
  assert(!passes(q.x,q.z,0),'Closed door admits visitor')
  door.closed=false
  assert(passes(q.x,q.z,0),'Reopened door is still blocked')
}
assert(masonry.length>=8)
for (const [x,z,w,d] of masonry) {
  assert(!passes(x,z,0),'Courtyard wall missing at '+[x,z])
  for (const s of [-1,1]) assert(!passes(x+s*w*.49,z+s*d*.49,0))
}
console.log('Verified',samples,'path and wall samples, 7 gates, 8 stairways, 312 treads, 2 courtyard doors and both maps.')
