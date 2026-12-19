const scenes=[
  ['dusk','正街望市楼','傍晚的正街，市楼立在两排商铺之间','street'],
  ['eaves','市楼的琉璃瓦','市楼飞檐和十字脊歇山顶','roof'],
  ['curtain','布铺后院','晒在院子里的花布','dye'],
  ['school','子夏庙里的初小','木隔断前的黑板和学生的小木桌','school'],
  ['grove','十亩杨树林 · 位置示意','阳光透过杨树枝叶，照在林间小路上','poplars'],
  ['village','暮色里的街巷','登高俯瞰暮色下的院落和正街','view']
]
const $=id=>document.getElementById(id)
let index=0
const pad=n=>String(n).padStart(2,'0')
$('total').textContent=pad(scenes.length)
function step(delta){
  index=(index+delta+scenes.length)%scenes.length
  const [src,title,description,place]=scenes[index]
  const img=$('sceneImage')
  img.src=src+'.webp'
  img.alt=description
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.5},{opacity:1}],{duration:300})
  img.parentNode.href='walk.html#'+place
  img.parentNode.setAttribute('aria-label','从“'+title+'”进入漫游')
  $('caption').textContent=title
  $('counter').textContent=pad(index+1)
}
$('prev').onclick=()=>step(-1)
$('next').onclick=()=>step(1)
$('gallery').addEventListener('keydown',e=>{
  if(e.key==='ArrowRight')step(1)
  if(e.key==='ArrowLeft')step(-1)
})
let start
$('gallery').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
$('gallery').addEventListener('touchend',e=>{
  if(!start||!e.changedTouches.length)return
  const dx=e.changedTouches[0].clientX-start.clientX
  const dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1)
  start=null
},{passive:true})
for(const el of document.querySelectorAll('[data-open]')){
  el.onclick=()=>{const box=$(el.dataset.open);box.showModal();box.scrollTop=0}
}
for(const box of document.querySelectorAll('dialog')){
  box.addEventListener('click',event=>{
    if(event.target!==box)return
    const bounds=box.getBoundingClientRect()
    if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)box.close()
  })
}
