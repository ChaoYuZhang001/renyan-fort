// Local model numbers refer to geometry only. They are never household records.
const trades43 = {
  grain:"粮作", field:"田作", cloth:"布匹", wood:"木作", pots:"陶器",
  oil:"油坊", forge:"铁作", wang:"王家巷", westCourtyard:"西巷院落",
  zhangHouse:"张家院落", liHouse:"李家院落", changHouse:"常家院落", caoHouse:"曹家院落"
};
function findPorch43(g) {
  const available=(x,z)=>passes(x,z,0) && elevation(x,z,0)===0;
  // The return wall across this narrow alley occludes the outer viewpoint.
  const distances = g.id===400 ? [1.88,1.48,1.04,.82] : [3.81,3.28,2.83,2.33,1.88,1.48,1.04,.82];
  for(const s of [1,-1]) for(const r of distances) {
    for(const u of [0,-.45,.45,-.9,.9]) {
      const x=g.x+u,z=g.z+g.s*s*r;
      if(!available(x,z)) continue;
      // A few quarter points missed a narrow obstruction near one end of
      // the approach. Sample all the way to the outside face of the door.
      const n=Math.ceil(Math.hypot(u,r-.50)/.045);
      let clear=true;
      for(let j=0;j<n;j++){
        const k=j/n;
        if(!available(g.x+u*k,g.z+g.s*s*(.50+(r-.50)*k))){
          clear=false;
          break;
        }
      }
      if(clear) return [x,z,Math.atan2(-u,g.s*s*r),.068];
    }
  }
  return null;
}
function installRegistry43() {
  const entries=homes34.gates.map((g,i)=>{
    const spot=findPorch43(g), number=String(i+1).padStart(3,"0");
    const name="院落 "+number+" · "+(trades43[g.profile.trade]||"民居");
    if(!spot)return {g,name};
    const stop=stops.push([name,...spot])-1;
    more24.set("#court-"+number,stop);
    return {g,name,stop,spot};
  });
  homes34.register=entries;
  const block=document.createElement("details");
  block.id="directory43";
  block.innerHTML='<summary>全堡院落索引 · '+entries.length+' 处</summary><p>按模型编号或院落类型找院门。营生与陈设为推演。</p><div><select aria-label="筛选院落"></select><select aria-label="选择院落"></select><button type="button">到院门</button></div>';
  const [filter,menu]=block.querySelectorAll("select");
  const go=block.querySelector("button");
  filter.add(new Option("全部院落",""));
  for(const id of new Set(entries.map(e=>e.g.profile.trade))) filter.add(new Option(trades43[id]||id,id));
  function list(){
    menu.replaceChildren();
    for(const e of entries) if((!filter.value||filter.value===e.g.profile.trade) && e.spot)
      menu.add(new Option(e.name,String(e.stop)));
    go.disabled=!menu.options.length;
  }
  list();
  filter.onchange=list;
  go.onclick=()=>{jumpTo(+menu.value);spot();};
  const layout=document.createElement("style");
  layout.textContent="#directory43{margin:10px 0;padding:9px 0;border-bottom:1px solid #c6b99b}#directory43 summary{cursor:pointer;font-weight:bold}#directory43 div{display:flex;flex-wrap:wrap;align-items:center;gap:.35em}#directory43 p{font-size:.87em;margin:8px 0;line-height:1.55}#directory43 select{max-width:100%;font:inherit;padding:.35em;color:#3e372c;background:#fffaf0;border:1px solid #99856a;border-radius:4px}";
  block.append(layout);
  $("near23").after(block);
}
