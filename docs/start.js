// The cover stays up until required assets decode and the first frame draws.
(() => {
  const byId = id => document.getElementById(id)
  const info = byId('stage'), meter = byId('progress'), status = byId('percent')
  const canvas = byId('model')
  const data = window.fortData = {
    geometry: {}, images: {}, tables: [], lost: false, failed: false,
    errors: [], initialBytes: 0, packs: new Map()
  }
  const wait = ms => new Promise(done => setTimeout(done, ms))
  function report(error, asset = '') {
    const message = String(error?.message || error)
    data.errors.push({asset, message, at: Math.round(performance.now())})
    if (data.errors.length > 30) data.errors.shift()
    window.dispatchEvent(new CustomEvent('forterror', {detail: data.errors.at(-1)}))
    return message
  }
  const fail = window.tourError = error => {
    if (data.failed || data.lost) return
    data.failed = true
    const reason = report(error)
    console.error(error)
    info.textContent = reason.includes('WebGL') ? '三维画面启动失败，请开启硬件加速或尝试低画质。' :
      reason.includes('DecompressionStream') ? '请使用新版 Chrome、Edge、Firefox 或 Safari。' :
      window.ready ? '漫游中断，请重新载入。' : '场景没有完整载入，请检查网络后重试。'
    byId('cover').hidden = false
    meter.hidden = status.hidden = true
    byId('retry').hidden = false
  }
  window.addEventListener('error', e => { if (e.message) fail(e.error || e.message) })
  window.addEventListener('unhandledrejection', e => fail(e.reason || 'Promise rejected'))

  const issues = document.createElement('aside')
  issues.id = 'assetIssues'
  issues.hidden = true
  issues.setAttribute('role','alert')
  issues.innerHTML = '<strong></strong><ul></ul><button id="assetRetry">重试缺失文件</button>'
  document.body.append(issues)
  const pending = new Map()
  function showIssues() {
    issues.hidden = !pending.size
    issues.querySelector('strong').textContent = window.ready ? '局部细节未载入，暂用简模' : '以下资源未能载入'
    issues.querySelector('ul').replaceChildren(...Array.from(pending, ([path, task]) => {
      const item = document.createElement('li')
      item.textContent = task.label + ' · ' + path + '（' + task.reason + '）'
      return item
    }))
  }
  byId('assetRetry').onclick = () => {
    for (const task of pending.values()) task.resume()
    pending.clear()
    showIssues()
  }
  async function resource(path, label, read) {
    for (let attempt = 0; ; attempt++) {
      try {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 30000)
        try {
          const response = await fetch(path, {cache: attempt ? 'reload' : 'default', signal:controller.signal})
          if (!response.ok) throw Error('HTTP ' + response.status)
          return await read(response)
        } finally {
          clearTimeout(timer)
        }
      } catch (error) {
        if (attempt % 3 < 2) { await wait(350 * (1 + attempt % 3)); continue }
        const reason = report(error, path)
        await new Promise(resume => {
          pending.set(path, {label, reason, resume})
          showIssues()
        })
      }
    }
  }
  const json = path => resource(path, '资源清单', response => response.json())
  async function image(response, w, h) {
    const url = URL.createObjectURL(await response.blob())
    try {
      const img = new Image()
      img.src = url
      await img.decode()
      if (img.naturalWidth !== w || img.naturalHeight !== h) throw Error('纹理尺寸不符')
      return img
    } finally {
      URL.revokeObjectURL(url)
    }
  }
  function inflate(response) {
    return new Response(response.body.pipeThrough(new DecompressionStream('gzip')))
  }
  function model(url, index) {
    return resource(url, '建筑与造像', async response => {
      const buffer = await inflate(response).arrayBuffer()
      const parts = {}
      for (const [key,[count,start,size]] of Object.entries(index)) {
        parts[key] = [key, count, new Uint8Array(buffer,start,size)]
      }
      return parts
    })
  }
  function script(path) {
    return new Promise((resolve,reject) => {
      const node = document.createElement('script')
      node.src = path
      node.onload = resolve
      node.onerror = () => reject(Error('脚本未能载入 ' + path))
      document.head.append(node)
    })
  }
  function chooseQuality() {
    const profiles = {
      low:    {label:'低', pixels:640000, dpr:1, shadow:0, anisotropy:2, distance:.65},
      medium: {label:'中', pixels:1440000, dpr:1.25, shadow:1024, anisotropy:4, distance:.85},
      high:   {label:'高', pixels:2260000, dpr:1.48, shadow:3072, anisotropy:8, distance:1}
    }
    const mobile = matchMedia('(pointer:coarse)').matches || navigator.userAgentData?.mobile || innerWidth < 760
    const ram = navigator.deviceMemory, cores = navigator.hardwareConcurrency
    const low = mobile || ram <= 4 || cores <= 4 || navigator.connection?.saveData
    const automatic = low ? 'low' : ram >= 8 && cores >= 8 ? 'high' : 'medium'
    const query = new URL(location.href).searchParams.get('quality')
    let name = Object.hasOwn(profiles, query) ? query : automatic
    const gl = canvas.getContext('webgl2', {
      antialias:name === 'high' && !mobile, preserveDrawingBuffer:false,
      powerPreference:name === 'high' ? 'high-performance' : 'default'
    })
    if (!gl) throw Error('WebGL 2')
    const limit = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), gl.getParameter(gl.MAX_RENDERBUFFER_SIZE))
    const debug = gl.getExtension('WEBGL_debug_renderer_info')
    const software = debug && /swiftshader|llvmpipe|software|Microsoft Basic Render/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
    if (limit < 4096 || (software && !query)) name = 'low'
    const quality = data.quality = {name, ...profiles[name], reflections:name === 'high' && !mobile}
    if (mobile) quality.shadow = Math.min(quality.shadow, 1024)
    const label = document.createElement('label')
    label.className = 'qualityChoice'
    label.textContent = '漫游画质　'
    const select = document.createElement('select')
    select.setAttribute('aria-label','漫游画质，切换后重新载入')
    select.add(new Option('自动（当前' + quality.label + '）', 'auto'))
    for (const [key, p] of Object.entries(profiles)) select.add(new Option(p.label, key))
    select.value = Object.hasOwn(profiles, query) ? query : 'auto'
    select.onchange = () => {
      const url = new URL(location.href)
      if (select.value === 'auto') url.searchParams.delete('quality')
      else url.searchParams.set('quality',select.value)
      location.assign(url)
    }
    label.append(select,'　切换后重新载入')
    byId('proof').querySelector('h2').after(label)
    byId('retry').before(label.cloneNode(true))
    const startup = byId('cover').querySelector('select')
    startup.value = select.value
    startup.onchange = () => { select.value = startup.value; select.onchange() }
  }
  let recoveryTimer
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault()
    data.lost = true
    report('WebGL context lost')
    byId('cover').hidden = false
    info.textContent = '三维画面暂时中断，正在恢复当前位置…'
    meter.hidden = status.hidden = true
    recoveryTimer = setTimeout(() => { byId('retry').hidden = false }, 8000)
  })
  canvas.addEventListener('webglcontextrestored', () => {
    clearTimeout(recoveryTimer)
    data.lost = false
    byId('retry').hidden = true
    meter.hidden = status.hidden = false
    // Three.js restores its internal state in another listener on this canvas.
    requestAnimationFrame(() => {
      if (data.lost || data.failed) return
      data.restore?.()
      if (window.ready && !data.failed) byId('cover').hidden = true
    })
  })

  async function offline() {
    if (!navigator.serviceWorker) return
    try {
      await navigator.serviceWorker.register('./sw.js')
      await navigator.serviceWorker.ready
      if (!navigator.serviceWorker.controller) await new Promise(resolve =>
        navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}))
    } catch (error) { report(error, 'sw.js') }
  }
  async function load() {
    if (!('DecompressionStream' in window)) throw Error('DecompressionStream')
    chooseQuality()
    await Promise.race([offline(),wait(1800)])
    const [scene, textures, lod] = await Promise.all([json('scene.json'), json('textures/index.json'), json('lod/index.json')])
    const queue = []
    const regions = new Map()
    data.region = async name => {
      const tasks = regions.get(name)
      if (!tasks) throw Error('区域未登记 ' + name)
      const results = await Promise.all(tasks.map(task => task()))
      return Object.fromEntries(results)
    }
    let total = 0
    function add(bytes, run) {
      total += bytes
      queue.push(async () => {
        await run()
        data.initialBytes += bytes
        if (data.lost || data.failed) return
        const pct = Math.min(95, Math.floor(data.initialBytes * 95 / total))
        meter.value = pct
        status.textContent = pct + '%'
        info.textContent = pct > 60 ? '铺设街巷与庭院' : '载入砖瓦、木作与楼阁'
      })
    }
    add(lod.core.bytes, async () => {
      data.tables = await resource(lod.core.url, '构件数据', r => inflate(r).json())
    })
    regions.set('temple', [async () => ['tables',await resource(lod.temple.url, '兴国寺造像', r => inflate(r).json())]])
    regions.set('grove', [])
    add(lod.bytes, async () => Object.assign(data.geometry, await model(lod.file, lod.index)))
    for (const [url,index] of scene.models) {
      if (lod.detail.includes(url)) {
        const pack = {url, load:() => model(url,index)}
        for (const name of Object.keys(index)) data.packs.set(name,pack)
      } else add(scene.sizes[url], async () => Object.assign(data.geometry, await model(url,index)))
    }
    for (const path of Object.keys(scene.textures)) {
      const [url,w,h,size] = textures[path][data.quality.name]
      const name = textures[path].label
      const fetchImage = () => resource(url, '纹理 ' + name, r => image(r,w,h))
      if (name.startsWith('poplar')) regions.get('grove').push(async () => [name, await fetchImage()])
      else if (name === 'sakyamuni22') regions.get('temple').push(async () => [name, await fetchImage()])
      else add(size, async () => { data.images[path] = await fetchImage() })
    }
    const workers = Array.from({length:data.quality.name === 'low' ? 4 : 6},async () => {
      while (queue.length && !data.failed) await queue.shift()()
    })
    await Promise.all([...workers, script('three.min.js'), script('poplar.js')])
    if (data.failed) return
    info.textContent = '点亮市楼，准备入堡'
    status.textContent = '98%'
    meter.value = 98
    await new Promise(requestAnimationFrame)
    if (!window.fortPlan && document.readyState !== 'complete') await new Promise(resolve => document.addEventListener('DOMContentLoaded',resolve,{once:true}))
    if (!window.fortPlan) throw Error('plan.js')
    await script('tour.js')
  }
  load().catch(fail)
})()
