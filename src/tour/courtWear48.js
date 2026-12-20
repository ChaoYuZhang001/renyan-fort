// Stock sizes and repairs are illustrative. Detail is resident only while a
// plot is nearby and uses the finished sill, eave, plinth and opening positions.
function courtWear48(g,batch,v,quad,slab) {
  const D=g.design,F=g.facade;
  if(!D||!F)return;
  const {age,means,trade}=g.profile;
  const r=random32(g.roll^49215513),front=g.front;
  const door=g.roomDoors.find(q=>q.kind==="main");
  const lim=D.span*.5-.125,gate=.5*D.width+.063;
  const low=quality.name==="low";
  const t=batch("kiln48");
  // Recessed bedding joint, chipped upper arrises, occasional rebuilt course.
  const rows=Math.round((D.plinth-.079)/.094);
  const stretch=.298+.017*r();
  for(const sign of [-1,1]){
    const x0=sign>0?door.x+gate:-lim,x1=sign>0?lim:door.x-gate;
    const patch=x0+r()*(x1-x0);
    for(let j=0;j<rows;j++){
      const offset=(j%2)*stretch*.5;
      const y=.08+j*.094;
      const base=.56+.21*j/rows;
      for(let s=x0-offset;s<x1;s+=stretch){
        const l=Math.max(x0,s)+.004,h=Math.min(x1,s+stretch)-.004;
        if(h-l<.039)continue;
        const far=.016+.013*r();
        const chipped=age===2&&r()<.187, color=base*(.734+.435*r())*(age>0&&Math.abs(s-patch)<.792-j*.173?1.28:1);
        const b=chipped?.021+.021*r():.004;
        const first=t.p.length/3,seed=r();
        const outline=[[l,y],[h,y],[h,y+.087-b],[h-b,y+.087],[l,y+.087]];
        for(const z of [far,.008])for(const [x,Y] of outline)
          v(t,x,Y,front+z,x*.827+seed,Y+seed,color*(z===far?1:.59),.997);
        for(let m=1;m<4;m++)t.index.push(first,first+m,first+m+1);
        if(!low)for(let m=0;m<5;m++){
          const i=first+m,k=first+(m+1)%5;
          quad(t,i,i+5,k+5,k);
        }
      }
    }
  }
  // Mud render losses follow the damp lower edge, with a jagged contour.
  if(D.walls!=="masonry"&&D.walls!=="old"&&age){
    for(const win of F.windows){
      if(r()<.37)continue;
      const c=win.x+win.span*(r()-.5)*.77;
      const len=Math.min(win.span*.52,.38+r()*.54);
      const y0=D.plinth+.054,dy=Math.min(.17*age,win.sill-y0-.08);
      if(dy<.06)continue;
      const m=batch("loess"),n=11;
      for(let j=0;j<=n;j++){
        const x=c+len*(j/n-.5);
        const y=y0+dy*Math.sin(j*Math.PI/n)*(.6+.389*r());
        const k=v(m,x,y0,front+.005,x*.62,y0*.49,.547);
        v(m,x,y,front+.008,x*.62,y*.49,.776+.08*r());
        if(j)quad(m,k-2,k,k+1,k-1);
      }
    }
  }
  // The projected drip line follows both roof pitches. Interrupt it at paths.
  const edge=front+D.reach+.093;
  for(const q of g.roofs){
    if(q.ear)continue;
    const wing=q.dir===1,sg=wing?-Math.sign(q.x):1;
    const xx=wing?q.x+sg*(q.d*.5+q.reach+.089):0;
    const width=q.w-.358;
    const n=Math.round(width/.236);
    const drains=means===2||means===1&&trade==="cloth";
    for(let j=0;j<n;j++){
      const u=width*((j+.5)/n-.5);
      const x=wing?xx:u,z=wing?q.z+u:edge;
      if(g.roomDoors.some(d=>Math.abs(d.x-x)<.94&&Math.abs(d.z-z)<1.71))continue;
      if(drains)slab(x,-.015,z,width/n-.011,.026+.009*r(),.136,.027*(r()-.5)+(wing?Math.PI/2:0),.47+.155*r(),false,age===2);
      if(!low)for(let m=0;m<3;m++){
        const size=.015+.038*r(),wet=.36+.32*r();
        const dx=(r()-.5)*.273,dz=(r()-.5)*.233;
        slab(x+dx,-.004,z+dz,size,.019*r()+.009,.66*size,Math.PI*r(),wet,true);
      }
    }
  }
}
