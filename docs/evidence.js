// The two maps share a scene coordinate system. The tour rebuilds its SVG on every visit.
;(() => {
  const api = window.fortEvidence
  if (!api) return
  const {levels, sources, records} = api
  const inferred = new Set(api.streets.filter(s => s.level === 'inferred').map(s => s.k))
  const byId = new Map(records.map(item => [item.id, item]))
  const walk = !!document.getElementById('map18')
  const map = document.getElementById(walk ? 'map18' : 'overview')
  const mapPane = map.closest('dialog')
  const about = document.getElementById(walk ? 'proof' : 'about')
  const instructions = map.nextElementSibling
  const intro = map.previousElementSibling
  const get = (parent, tag, text, className) => {
    const el = document.createElement(tag)
    if (text) el.textContent = text
    if (className) el.className = className
    parent.append(el)
    return el
  }
  const button = (parent, text, fn) => {
    const b = get(parent,'button',text)
    b.type = 'button'
    b.onclick = fn
    return b
  }
  const badge = (parent,level) => {
    const el = get(parent,'span',levels[level],'evidence-level')
    el.dataset.level = level
  }
  const pane = get(document.body,'dialog')
  pane.id = 'evidence'
  pane.setAttribute('aria-labelledby','evidence-title')
  button(pane,'返回 ×', () => pane.close()).className = 'ev-close'
  get(pane,'h2','复原依据').id = 'evidence-title'
  const select = get(pane,'select')
  select.setAttribute('aria-label','选择地点查看复原依据')
  for (const item of records) get(select,'option',item.name).value = item.id
  select.onchange = () => open(select.value)
  const detail = get(pane,'div')
  detail.setAttribute('aria-live','polite')
  const actions = get(pane,'div','','evidence-tools')
  button(actions,'地图定位', () => {
    pane.close()
    if (about.open) about.close()
    if (!mapPane.open) {
      if (walk) window.plan18()
      else mapPane.showModal()
    }
    layer(true)
    let marker = map.querySelector('[data-evidence="'+select.value+'"]')
    if (!marker) {
      const current=byId.get(select.value)
      extraMarker({...current,extra:{label:current.name,dx:current.x>0?-94:94,dz:current.z>180?-38:38}})
      marker=map.querySelector('[data-evidence="'+select.value+'"]')
      highlight()
    }
    marker?.focus({preventScroll:true})
    marker?.scrollIntoView({block:'nearest'})
  })
  const visit = get(actions,'a')
  if (walk) visit.onclick = e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
    for (const dialog of [pane,mapPane,about]) if (dialog.open) dialog.close()
    // A repeated destination would otherwise leave a visitor where they walked to.
    if (location.hash === visit.hash && typeof window.gotoPublic === 'function') {
      e.preventDefault()
      window.gotoPublic()
    }
  }
  pane.addEventListener('click',event => {
    if (event.target !== pane) return
    const r = pane.getBoundingClientRect()
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) pane.close()
  })
  function open(id = 'street') {
    const item = byId.get(id)
    if (!item) return false
    select.value = id
    detail.replaceChildren()
    const citations = [...new Set(item.claims.map(c => c.source))]
    for (const {level,text,source} of item.claims) {
      const row = get(detail,'p','','ev-claim')
      badge(row,level)
      row.append(text)
      get(row,'sup','〔'+(1+citations.indexOf(source))+'〕')
    }
    const dl = get(detail,'dl')
    for (const [title,value] of [
      ['场景位置',item.coordinate+'（X '+item.x+'，Z '+item.z+'）'],
      ['尺寸依据',item.dimensions],['复原方法',item.method],['待核',item.pending]
    ]) {
      get(dl,'dt',title)
      get(dl,'dd',value)
    }
    get(detail,'p','坐标以市楼为原点，向东为 X 正向，向南为 Z 正向。仅供场景定位，不能用于测绘。','ev-note')
    get(detail,'h3','出处与查找线索')
    const list = get(detail,'ol')
    for (const id of citations) {
      const source = sources[id]
      const li = get(list,'li')
      if (source.url) Object.assign(get(li,'a',source.title),{href:source.url,target:'_blank',rel:'noopener noreferrer'})
      else get(li,'strong',source.title)
      li.append(' · '+source.page)
    }
    visit.href = (walk ? '' : 'walk.html')+'#'+(item.extra?.route || id)
    visit.textContent = item.extra?.visit || '去这里'
    if (!pane.open) {
      if (walk && window.ready && typeof window.openPane === 'function') window.openPane('evidence')
      else pane.showModal()
    }
    pane.scrollTop = 0
    if (enabled) highlight()
    return true
  }

  const bar = get(mapPane,'div','','evidence-tools')
  map.before(bar)
  const toggle = button(bar,'依据图层',() => layer(!enabled))
  select.value='street'
  toggle.id = 'evidence-toggle'
  toggle.setAttribute('aria-pressed','false')
  button(bar,'查阅账本',() => open(select.value))
  const key = get(mapPane,'div','','evidence-key')
  map.before(key)
  key.hidden = true
  for (const level of Object.keys(levels)) badge(key,level)
  get(key,'p','点地名看依据。颜色只标首条判断，文字记载不能证明精确位置。')
  const switcher=button(bar,'隐藏推演巷道',()=>{
    const hide=map.classList.toggle('ev-hide-lanes')
    switcher.textContent=hide?'显示推演巷道':'隐藏推演巷道'
    switcher.setAttribute('aria-pressed',String(hide))
  })
  switcher.hidden=true
  switcher.id='ev-streets'
  get(key,'p','深绿为八条主街，细实线为有图示线索的巷道，赭色虚线为八段推演巷道。线位和宽度均为估计。','ev-legend')
  const shortcut = get(about,'div','','evidence-tools')
  about.querySelector('h2').after(shortcut)
  button(shortcut,'查看复原依据与待核事项',() => open(select.value))
  const wait=get(about,'details','','ev-pending')
  get(wait,'summary','尚未定位的旧名与建筑')
  get(wait,'p','这些记录可能重名或重合。地图暂不为它们指定坐标。')
  for(const [name,why,source] of api.pending){
    const line=get(wait,'p')
    get(line,'strong',name)
    line.append('　'+why+' ')
    if(sources[source].url)Object.assign(get(line,'a','查出处'),{href:sources[source].url,target:'_blank',rel:'noopener noreferrer'})
  }

  let enabled = false
  const original = new WeakMap()
  function highlight() {
    for (const node of map.querySelectorAll('[data-evidence]')) {
      node.classList.toggle('ev-current',node.dataset.evidence === select.value)
    }
  }
  function identify(label) {
    const group = label.closest('a') || label
    const hash = label.dataset.stair || group.getAttribute('href')?.split('#')[1]
    if (hash) return byId.get(hash === 'wall' ? 'steps' : hash)
    // Use visible map labels for the tour so that stop indices are free to change.
    const text = label.querySelector('text')?.textContent
    if (!text) return
    const aliases = {'市楼':'street','杨林·示意':'poplars','李家祠堂':'li','张家祠堂':'clan-zhang',
      '曹家祠堂':'clan-cao','常家祠堂':'clan-chang','子夏庙':'zixia','石阶':'steps','登墙石阶':'steps'}
    return byId.get(aliases[text]) || records.find(item => item.name === text)
  }
  function mark(node,item) {
    if (!original.has(node)) original.set(node,node.getAttribute('aria-label'))
    node.dataset.evidence = item.id
    node.dataset.level = item.level
    node.setAttribute('aria-label',item.name+' · '+levels[item.level]+'，查看依据')
  }
  function extraMarker(item) {
    const svg = (parent, tag, attrs) => {
      const el = document.createElementNS(map.namespaceURI,tag)
      for (const [key,val] of Object.entries(attrs)) el.setAttribute(key,val)
      parent.append(el)
      return el
    }
    const {dx, dz, label} = item.extra
    const g = svg(map,'g',{class:'label ev-extra',role:'button',tabindex:0,transform:'translate('+item.x+' '+item.z+')'})
    svg(g,'line',{x2:dx,y2:dz})
    svg(g,'circle',{r:8})
    const half=12+label.length*14
    svg(g,'rect',{x:dx-half,y:dz-22,width:2*half,height:44,rx:6})
    svg(g,'text',{x:dx,y:dz+10}).textContent = label
    mark(g,item)
  }
  function paint() {
    if (!enabled) return
    const seen = new Set()
    const paths=map.querySelectorAll('polyline.mainStreet,polyline.smallStreet')
    paths.forEach((node,i)=>{
      const item=api.streets[i]
      if(item)node.dataset.evRoad=inferred.has(item.k)?'inferred':item.level
    })
    for (const label of map.querySelectorAll('.label:not(.ev-extra)')) {
      const item = identify(label)
      if (!item) continue
      mark(label.closest('a') || label,item)
      seen.add(item.id)
    }
    if (walk) {
      const forest = map.querySelector('g[data-stop] > polygon')?.parentNode
      if (forest) mark(forest,byId.get('poplars'))
    }
    for (const item of records) if (item.extra?.label && !seen.has(item.id) && !map.querySelector('.ev-extra[data-evidence="'+item.id+'"]')) extraMarker(item)
    highlight()
  }
  function layer(on) {
    enabled = !!on
    toggle.setAttribute('aria-pressed',String(enabled))
    toggle.textContent = enabled ? '返回导览图' : '依据图层'
    key.hidden = !enabled
    switcher.hidden = !enabled
    instructions.hidden = enabled
    if (!walk) intro.hidden = enabled
    map.classList.toggle('ev-layer',enabled)
    if (enabled) paint()
    else {
      map.classList.remove('ev-hide-lanes')
      switcher.setAttribute('aria-pressed','false')
      switcher.textContent='隐藏推演巷道'
      for(const node of map.querySelectorAll('[data-ev-road]'))delete node.dataset.evRoad
      for (const node of map.querySelectorAll('.ev-extra')) node.remove()
      for (const node of map.querySelectorAll('[data-evidence]')) {
        const label = original.get(node)
        if (label == null) node.removeAttribute('aria-label')
        else node.setAttribute('aria-label',label)
        node.classList.remove('ev-current')
        delete node.dataset.evidence
        delete node.dataset.level
      }
    }
    return enabled
  }
  function choose(event) {
    if (!enabled || (event.type === 'keydown' && !['Enter',' '].includes(event.key))) return
    const node = event.target.closest('[data-evidence]')
    if (!node) return
    event.preventDefault()
    event.stopPropagation()
    open(node.dataset.evidence)
  }
  map.addEventListener('click',choose,true)
  map.addEventListener('keydown',choose,true)
  // The normal map should always be ready for navigation after a visit.
  mapPane.addEventListener('close',() => { if (!mapPane.open) layer(false) })
  Object.assign(api,{open,layer})
})()
