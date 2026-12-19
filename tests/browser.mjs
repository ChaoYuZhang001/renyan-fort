import assert from 'node:assert/strict'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'
import { PNG } from 'pngjs'

const docs = join(import.meta.dirname, '..', 'docs')
const baselines = join(import.meta.dirname, 'baselines')
const update = process.argv.includes('--update')
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css',
  '.json':'application/json', '.webp':'image/webp', '.png':'image/png', '.jpg':'image/jpeg',
  '.woff2':'font/woff2', '.svg':'image/svg+xml' }

// Use the same subdirectory as GitHub Pages to catch root-relative URLs and incorrect SW scopes.
const prefix = '/renyan-fort/'
const server = createServer(async (req,res) => {
  const path = new URL(req.url, 'http://localhost').pathname
  if (!path.startsWith(prefix)) return res.writeHead(404).end()
  try {
    const file = path.slice(prefix.length) || 'index.html'
    const body = await readFile(join(docs,file))
    res.writeHead(200, {'Content-Type': types[extname(file)] || 'application/octet-stream'})
    res.end(body)
  } catch {
    res.writeHead(404).end()
  }
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const url = 'http://127.0.0.1:' + server.address().port + prefix + 'walk.html'

// Read the composited frame, since preserveDrawingBuffer is disabled. Hide all UI so the
// progress screen and buttons cannot make an empty 3D canvas pass the brightness test.
async function scene(page) {
  const shot = await page.screenshot({scale:'css', style:'body > :not(#model) {visibility:hidden!important}'})
  const {width,height,data} = PNG.sync.read(shot)
  const size = 8
  const out = new PNG({width:Math.floor(width/size), height:Math.floor(height/size)})
  let sum=0, sum2=0
  for (let y=0; y<out.height; y++) for (let x=0; x<out.width; x++) {
    const dest = 4 * (x + y*out.width)
    for (let c=0; c<3; c++) {
      let v = 0
      for (let j=0; j<size; j++) for (let i=0; i<size; i++) {
        v += data[4 * ((size*y+j)*width + size*x+i) + c]
      }
      out.data[dest+c] = Math.round(v/(size*size))
    }
    out.data[dest+3] = 255
    const light = (out.data[dest]+out.data[dest+1]+out.data[dest+2])/3
    sum += light
    sum2 += light*light
  }
  const count = out.width*out.height
  assert.ok(Math.sqrt(sum2/count - (sum/count)**2)>12,'WebGL frame is blank or nearly uniform')
  return out
}

// Compare low-frequency structure so different fonts, GPU rounding and moving leaves
// are tolerated, while a missing skyline, incorrect camera or broken lighting fails.
async function compare(page,name) {
  const actual = await scene(page)
  const file = join(baselines,name+'.png')
  if (update) {
    await mkdir(baselines,{recursive:true})
    return writeFile(file,PNG.sync.write(actual))
  }
  const expected = PNG.sync.read(await readFile(file))
  assert.equal(actual.width,expected.width)
  assert.equal(actual.height,expected.height)
  const error = actual.data.reduce((v,b,i)=>v+Math.abs(b-expected.data[i]),0)
  const mae = error / (actual.width*actual.height*3)
  console.log(name,'mean RGB difference',mae.toFixed(2))
  assert.ok(mae<8,name+' differs from approved scene by '+mae.toFixed(2)+' / 255')
}

async function firstFrame(page) {
  await page.waitForFunction(()=>window.ready && document.querySelector('#cover').hidden)
  const info = await page.evaluate(()=>{
    const gl = document.querySelector('#model').getContext('webgl2')
    if (!gl || gl.isContextLost()) throw Error('Missing WebGL2 context')
    return {
      quality:fortData.quality.name,
      reflections:fortData.quality.reflections,
      shadow:fortData.quality.shadow,
      readyMs:fortData.firstFrameMs,
      initialBytes:fortData.initialBytes,
      preserve:gl.getContextAttributes().preserveDrawingBuffer
    }
  })
  console.log(info)
  assert.ok(info.readyMs>0,'Missing first-frame timing')
  assert.equal(info.preserve,false)
  assert.equal(info.reflections,false)
  assert.equal(info.shadow,0)
  assert.ok(info.initialBytes>0 && info.initialBytes<9000000,'Unexpected low-quality startup bytes')
  assert.ok(await page.evaluate(()=>!renderer.shadowMap.enabled && !rip32.rtt && !fortData.quality.reflections))
  assert.deepEqual(await page.evaluate(()=>zones.filter(z=>z.started).map(z=>z.name)),[],'Distant details loaded at startup')
  assert.equal(await page.evaluate(()=>nearbyPacks.size),0)
  const requested = await page.evaluate(()=>performance.getEntriesByType('resource')
    .filter(e=>/\/(assets|textures|lod)\/[^/]+\.(bin|webp|jpg|png)$/.test(e.name))
    .map(e=>e.name.split('/').slice(-2).join('/')))
  const sizes = await Promise.all([...new Set(requested)].map(path=>readFile(join(docs,path)).then(b=>b.length)))
  assert.equal(sizes.reduce((a,b)=>a+b,0),info.initialBytes,'Startup requests differ from reported assets')
  return info
}

async function pan(page) {
  await page.keyboard.down('ArrowRight')
  const fps = await page.evaluate(async()=>{
    const next = ()=>new Promise(requestAnimationFrame)
    await next()
    const start = performance.now()
    for (let i=0; i<3; i++) await next()
    return 3000/(performance.now()-start)
  })
  await page.keyboard.up('ArrowRight')
  console.log('SwiftShader animation frames per second during turn:',fps.toFixed(1))
  assert.ok(fps>0)
}

async function navigate(page) {
  await page.keyboard.press('m')
  await page.locator('#map18 [aria-label="到杨林·示意"] text').click()
  await page.locator('#map7').waitFor({state:'hidden'})
  await page.waitForFunction(()=>document.querySelector('#here').textContent.includes('杨'))
  await page.waitForFunction(()=>zones.find(z=>z.name==='grove').ready)
  await scene(page)
  await page.evaluate(()=>location.hash='xingguo')
  await page.waitForFunction(()=>zones.find(z=>z.name==='temple').ready && !!tx.sakyamuni22)
  // Probe the instance chosen by the scene, independent of map label offsets.
  await page.evaluate(()=>{
    const {x,z}=detailSets23.find(q=>q.pack).b.center
    px=x
    pz=z
    dirty=true
  })
  await page.waitForFunction(()=>detailSets23.some(q=>q.pack && q.item.geometry!==q.g))
  await page.evaluate(()=>location.hash='street')
  await page.waitForFunction(()=>nearbyPacks.size===0)

  await page.evaluate(()=>location.hash='doors')
  await page.locator('#locate34').click()
  const door = page.locator('#houseDoor34')
  await door.waitFor()
  assert.equal(await door.getAttribute('aria-expanded'),'true')
  for (const expanded of [false,true]) {
    await page.keyboard.press('g')
    assert.equal(await door.getAttribute('aria-expanded'),String(expanded))
    // Drive the same simulation in fixed steps so SwiftShader needn't draw every frame.
    const progress = await page.evaluate(()=>{
      for(let i=0; i<60 && doors34.moving.size; i++) animateDoors34(1/60)
      return doors34.all.get(doors34.near.id).progress
    })
    assert.ok(Math.abs(progress-(expanded ? 0 : 1))<.001,'Door animation did not finish')
  }

  await page.evaluate(()=>location.hash='city-steps')
  await page.waitForFunction(()=>lastSpotIndex===more24.get('#city-steps'))
  await page.keyboard.press('e')
  const climb = await page.evaluate(()=>{
    for(let i=0; i<3600 && walkingAuto; i++) guide(1/60)
    return ph>1 && !walkingAuto && mode22()==='原路下楼'
  })
  assert.ok(climb,'Did not reach the top of the tower')
  await page.locator('#lower34').waitFor()
  await scene(page)
}

async function wallStairs(page) {
  const ids = ['wall','wall-g1','wall-g2','wall-g3','wall-g5','wall-g6','wall-g7','wall-north']
  const stops = await page.evaluate(()=>stairways.map(({id,title,route})=>({id,title,route})))
  assert.equal(stops.length,ids.length)
  for (const id of ids) {
    const stair = stops.find(s=>s.id===id || s.id==='#'+id)
    assert.ok(stair,'Missing stairway #'+id)
    // Listen after gotoPublic. Simulate both legs in this task so software rendering
    // need not draw every tread. Keep the real keyboard, routing and collision code.
    const points = await page.evaluate(async hash=>{
      await new Promise(resolve=>{
        addEventListener('hashchange',resolve,{once:true})
        location.hash = hash
      })
      const position = ()=>[px,pz,ph]
      function walk() {
        for (const type of ['keydown','keyup']) {
          document.dispatchEvent(new KeyboardEvent(type,{code:'KeyE',key:'e',bubbles:true}))
        }
        let onFlight = false
        for (let i=0; i<2400 && walkingAuto; i++) {
          guide(1/60)
          if (ph>2 && ph<5) onFlight = true
        }
        return {position:position(),finished:!walkingAuto && onFlight}
      }
      return [{position:position(),finished:true},walk(),walk()]
    },id)
    for (const [i,{position:[x,z,h],finished}] of points.entries()) {
      const [X,Z] = stair.route[i===1 ? 3 : 0]
      const H = i===1 ? 7 : 0
      const label = '#'+id+' '+stair.title+' '+['entry','ascent','descent'][i]
      assert.ok(finished && Math.hypot(x-X,z-Z)<.05 && Math.abs(h-H)<.01,
        label+' expected '+[X,Z,H]+' got '+[x,z,h])
    }
  }
}

async function retryTexture(page) {
  let damaged, repair = false, retries = 0
  await page.route(/\/(textures|assets)\/[^/]+\.(webp|jpg|png)$/,route=>{
    const path = route.request().url()
    damaged ??= path
    if (path===damaged) {
      if (!repair) return route.fulfill({contentType:'image/webp',body:'bad image'})
      retries++
    }
    return route.continue()
  })
  await page.goto(url+'?quality=low#street')
  const button = page.locator('#assetRetry')
  await button.waitFor()
  assert.ok(damaged,'Test did not intercept any image')
  const issues = await page.locator('#assetIssues').innerText()
  assert.ok(issues.includes(damaged.split('/').at(-1)) && issues.includes('纹理'),'Missing file name or type')
  assert.equal(await page.evaluate(()=>!!window.ready),false,'Entered scene with a broken image')
  await page.evaluate(()=>window.retryMarker=true)
  repair = true
  await button.click()
  await page.waitForFunction(()=>window.ready)
  assert.equal(await page.evaluate(()=>window.retryMarker),true,'Retry reloaded the page')
  assert.equal(retries,1,'Failed image should be fetched once after repair')
}

async function restore(page) {
  const before = await page.evaluate(()=>[px,pz,ph])
  await page.evaluate(()=>{
    window.loss = document.querySelector('#model').getContext('webgl2').getExtension('WEBGL_lose_context')
    loss.loseContext()
  })
  await page.waitForFunction(()=>fortData.lost)
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>{loss.restoreContext(); done()})))
  await page.waitForFunction(()=>!fortData.lost && document.querySelector('#cover').hidden && !document.querySelector('#model').getContext('webgl2').isContextLost())
  assert.deepEqual(await page.evaluate(()=>[px,pz,ph]),before,'Context recovery changed the viewpoint')
  await scene(page)
}

async function test(browser, mobile) {
  const context = await browser.newContext({
    serviceWorkers:mobile ? 'allow' : 'block',
    viewport: mobile ? {width:384,height:720} : {width:832,height:480},
    isMobile:mobile, hasTouch:mobile, deviceScaleFactor:mobile ? 2 : 1
  })
  const page = await context.newPage()
  page.setDefaultTimeout(90000)
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{
    if (m.type()==='error' || /Shader Error|INVALID_OPERATION|GL_OUT_OF_MEMORY/.test(m.text())) errors.push([m.text(),m.location().url])
  })
  try {
    console.log(mobile ? 'Mobile cold start' : 'Desktop with corrupt image and repair')
    if (mobile) await page.goto(url+'#street')
    else await retryTexture(page)
    const info = await firstFrame(page)
    assert.equal(info.quality,'low')
    await page.keyboard.press('v')
    await compare(page,mobile?'mobile-street':'desktop-street')
    if (mobile) {
      await pan(page)
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
      await context.setOffline(true)
      console.log('Mobile offline reload')
      const response = await page.reload()
      assert.ok(response.fromServiceWorker(),'Offline navigation did not use service worker')
      await firstFrame(page)
      await scene(page)
      console.log('Offline WebGL scene OK')
    } else {
      await navigate(page)
      console.log('Map, door and stairs OK')
      await restore(page)
      console.log('WebGL restoration OK')
      await wallStairs(page)
      console.log('Eight wall stairways up and down OK')
    }
    assert.deepEqual(errors,[])
  } catch (error) {
    console.error('Browser diagnostics',errors.slice(0,10),await page.locator('#stage').textContent({timeout:3000}).catch(()=>null))
    throw error
  } finally {
    await context.close()
  }
}

let browser
try {
  browser = await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
  await test(browser,false)
  await test(browser,true)
} finally {
  await browser?.close()
  server.close()
}
