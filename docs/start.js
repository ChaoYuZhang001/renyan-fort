// Load all local resources before starting the WebGL scene.
(() => {
  const info=document.getElementById('stage')
  const meter=document.getElementById('progress')
  const status=document.getElementById('percent')
  const data=window.fortData={geometry:{},images:{},tables:[]}
  const failure=window.tourError=(error)=>{
    if(window.ready||data.failed)return
    data.failed=true
    console.error(error)
    const kind=String(error?.message||error)
    info.textContent=kind.includes('WebGL')?'此设备未能启动三维画面，请尝试开启硬件加速或更换浏览器。':
      kind.includes('DecompressionStream')?'请使用新版 Chrome、Edge、Firefox 或 Safari。':'场景没有完整载入，请检查网络后重试。'
    meter.hidden=true
    status.hidden=true
    document.getElementById('retry').hidden=false
  }
  window.addEventListener('error', event=>{
    if(!window.ready&&event.message)failure(event.error||event.message)
  })
  function script(url){
    return new Promise((resolve,reject)=>{
      const node=document.createElement('script')
      node.src=url
      node.onload=resolve
      node.onerror=()=>reject(Error('Unable to load '+url))
      document.head.append(node)
    })
  }
  async function fetchAsset(path,asJson=false){
    for(let n=0;n<3;n++){
      try{
        const res=await fetch(path,{cache:n?'reload':'default'})
        if(!res.ok)throw Error(path+' '+res.status)
        return asJson?await res.json():await res.blob()
      }catch(err){
        if(n===2)throw err
        await new Promise(done=>setTimeout(done,350*(n+1)))
      }
    }
  }
  async function uncompress(blob){
    const unpack=new DecompressionStream('gzip')
    return new Response(blob.stream().pipeThrough(unpack))
  }
  async function load(){
    if(!('DecompressionStream' in window))throw Error('DecompressionStream')
    if(!document.createElement('canvas').getContext('webgl2'))throw Error('WebGL')
    const manifest=await fetchAsset('scene.json',true)
    let completed=0
    const report=(url)=>{
      completed+=manifest.sizes[url]
      const pct=Math.min(95,Math.floor(completed*95/manifest.total))
      meter.value=pct
      status.textContent=pct+'%'
      info.textContent=pct>60?'铺设街巷与庭院':'载入砖瓦、木作与楼阁'
    }
    const jobs=[
      ...manifest.models.map(([url,index])=>async()=>{
        const file=await uncompress(await fetchAsset(url))
        const buffer=await file.arrayBuffer()
        for(const [key,[count,start,size]] of Object.entries(index)){
          data.geometry[key]=[key,count,new Uint8Array(buffer,start,size)]
        }
        report(url)
      }),
      async()=>{
        const file=await uncompress(await fetchAsset(manifest.tables))
        data.tables=await file.json()
        report(manifest.tables)
      },
      ...Object.entries(manifest.textures).map(([path,ext])=>async()=>{
        const file=await fetchAsset(path)
        const type='image/'+(ext==='jpg'?'jpeg':ext)
        data.images[path]=URL.createObjectURL(file.slice(0,file.size,type))
        report(path)
      })
    ]
    const workers=Array.from({length:6},async()=>{
      while(jobs.length&&!data.failed)await jobs.shift()()
    })
    await Promise.all([...workers,script('three.min.js'),script('poplar.js')])
    info.textContent='点亮市楼，准备入堡'
    status.textContent='98%'
    meter.value=98
    THREE.DefaultLoadingManager.setURLModifier(path=>data.images[path]||path)
    await new Promise(requestAnimationFrame)
    await script('tour.js')
  }
  load().catch(failure)
})()
