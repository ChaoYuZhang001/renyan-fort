// Details use the same site coordinates as the collision geometry. Only the
// nearest plots need individual tile rims, chipped steps and loose earth.
const nearCraft45 = {visible:new Map(), lastX:Infinity, lastZ:Infinity, lastY:Infinity, lastZoom:0};
function updateCraft45(eye) {
  const {x,y,z}=eye, zoom=Math.min(1.65,wind33.zoom), state=nearCraft45;
  if(Math.abs(state.lastX-x)+Math.abs(state.lastZ-z)+Math.abs(state.lastY-y)<.53 &&
     Math.abs(state.lastZoom-zoom)<.12)return;
  Object.assign(state,{lastX:x,lastY:y,lastZ:z,lastZoom:zoom});
  const limit=(quality.name==="low"?10.8:17.5)*zoom;
  for(const g of homes34.gates) {
    const dx=Math.max(0,Math.abs(x-g.X)-g.width*.5);
    const dz=Math.max(0,Math.abs(z-g.Z)-g.depth*.5);
    const dist=Math.hypot(dx,dz,Math.max(0,y-3.5));
    const cached=state.visible.get(g.id);
    if(dist>limit+3.8&&cached){
      G.remove(cached);
      for(const mesh of cached.children)mesh.geometry.dispose();
      state.visible.delete(g.id);
    }
    if(dist>limit||cached)continue;
    const node=craftPlot45(g);
    state.visible.set(g.id,node);
    G.add(node);
  }
}

function craftPlot45(g) {
  const group=new T.Group(), maps=new Map();
  const random=random32(g.roll^11298203), {age,means}=g.profile, f=g.form;
  const {height:H,span,overhang:L,tilt,plain}=f;
  const {gx,south:sz}=g;
  group.name="院落 "+String(g.id+1).padStart(3,"0");
  group.position.set(g.X,0,g.Z);
  if(g.s<0)group.rotation.y=Math.PI;
  function batch(m){
    let t=maps.get(m);
    if(!t)maps.set(m,t={p:[],uv:[],color:[],index:[]});
    return t;
  }
  function v(t,x,y,z,u,w,c,hue=1){
    const i=t.p.length/3;
    t.p.push(x,y,z);t.uv.push(u,w);
    t.color.push(c,c*hue,c*(1+2*(hue-1)));
    return i;
  }
  function quad(t,a,b,c,d,rev=false){
    if(rev)t.index.push(a,c,b,a,d,c);
    else t.index.push(a,b,c,a,c,d);
  }
  // Each cover tile overlaps a concave pan. Staggering the exposed overlap
  // leaves a different silhouette from below and a broken shadow on the lintel.
  function courses(x,z,dir,width,depth,base,slope,k,grade,level){
    const t=batch("head");
    const count=Math.max(3,Math.round(width/(level===0?.191:.209)));
    const step=width/count, rows=Math.max(1,Math.ceil(depth/(level===2?.338:.258)));
    const tread=depth/rows;
    const pan=level===0?[0,.105,.206,.33,.55,.72,.852,1]:[0,.145,.236,.39,.68,1];
    const loft=level===0?[.009,.049,.058,.046,.014,.008,.006,.009]:[.004,.044,.047,.023,.003,.004];
    const drop=level===0?.022:.014;
    const alt=1-.065*age;
    for(let j=0;j<count;j++){
      const p0=(j-.5*count)*step;
      const wear=(.64+.41*random())*grade*alt;
      const drift=(random()-.5)*.013;
      for(let row=0;row<rows;row++){
        const tip=row===rows-1,extra=tip?.054+.053*random():.031+.018*random();
        const length=(row+1)*tread+extra, rear=row*tread-.017;
        const tint=wear*(.864+.252*random()),u0=random();
        const lip=tip?drop:drop*.48;
        let last;
        for(let part=0;part<3;part++){
          const at=part===0?rear:length;
          const first=t.p.length/3;
          for(let i=0;i<pan.length;i++){
            const u=p0+step*pan[i];
            const long=k*(at-(part===2?.005:0));
            const h=base+(depth-at)*slope+drift+loft[i]+(part===0?-.01:.009)-(part===2?lip:0);
            const tint2=(part===2?.54:part===1?1.06:.82)*(1+loft[i]*1.46);
            v(t,x+(dir?long:u),h,z+(dir?-u:long),u0+u*.65,at*.73+(part===2?.028:0),tint*tint2,.997);
            if(i&&part)quad(t,last+i-1,first+i-1,first+i,last+i,k<0);
          }
          last=first;
        }
        if(tip&&level===0){
          const center=p0+step*.206;
          const y=base-extra*slope+drift+.008;
          const zz=z+k*(length+.001);
          const pt=v(t,x+center,y,zz,.51,.5,.36*wear);
          for(let a=0;a<=10;a++){
            const x1=.044*Math.cos(a*Math.PI*.2), y1=.044*Math.sin(a*Math.PI*.2);
            const i=v(t,x+center+x1,y+y1,zz,.51+x1,.5+y1,wear*(.76+4*y1));
            if(a)t.index.push(pt,i-(k>0?1:0),i-(k>0?0:1));
          }
        }
      }
    }
  }
  if(!g.role) {
    const p=Math.tan(tilt), end=H+.12/Math.cos(tilt);
    if(plain)courses(gx,sz+L,0,span,2*L,end,p,-1,1,0);
    else for(const k of [-1,1])courses(gx,sz,0,span,L,end,p,k,1,0);
  }
  const left=-g.width*.5+.40,right=-left;
  for(const [l,r] of [[left,gx-f.opening*.5],[gx+f.opening*.5,right]]){
    if(r-l<.25)continue;
    const slope=f.front%2?.056:-.041;
    courses((l+r)*.5,sz-.281,0,r-l+.12,.562,g.wallHeight+.163-.281*slope,slope,1,.88,1);
  }
  for(const q of g.roofs) for(const plane of q.slopes || [-1,1].map(k=>({...q,k}))){
    const {x,z,k,len}=plane;
    const {dir,w,H,rise,grey}=q;
    const p=rise/len;
    if(quality.name!=="low")courses(x,z,dir,w,len,H+.021+.075*Math.hypot(1,p),p,k,grey,2);
    else {
      const off=(len-.425)*k;
      courses(x+(dir?off:0),z+(dir?0:off),dir,w,.425,H+.021+.075*Math.hypot(1,p),p,k,grey,2);
    }
  }
  // Irregular skewed rings form worn dressed stone. Upper arrises catch the
  // light, the darker bottom edge sinks into the earthen road.
  function slab(x,y,z,w,h,d,angle,tint,small=false,chip=false) {
    const t=batch(small?"head":"step"), cs=Math.cos(angle),sn=Math.sin(angle);
    const c=chip?.115:small?.16:.046,drift=small?.16:chip?.103:.021;
    const path=[[-.5+c,-.5],[.5-c,-.5],[.5,-.5+c],[.5,.5-c],[.5-c,.5],[-.5+c,.5],[-.5,.5-c],[-.5,-.5+c]];
    const ring=path.map(([u,r])=>[u+drift*(random()-.5),r+drift*(random()-.5),random()-.5]);
    const off=random();
    let prev;
    for(const [ratio,dy,tone] of [[.96,0,.31],[1,.76,.7],[small?.71:.95,1,1.04]]) {
      const a=t.p.length/3;
      for(const [U,R,a0] of ring){
        const u=U*ratio*w,r=R*ratio*d;
        const X=x+cs*u+sn*r,Z=z+cs*r-sn*u;
        v(t,X,y+h*(dy+(.033+(small?.19:.08)*dy)*a0),Z,off+X*.62,Z*.72+.86*h*dy,tint*tone*(.94+.143*a0),small?.944:.98);
      }
      if(prev!=null)for(let m=0;m<8;m++){
        const n=(m+1)%8;
        quad(t,prev+m,a+m,a+n,prev+n);
      }
      prev=a;
    }
    const center=v(t,x,y+h*.99,z,off+x*.62,z*.72+.86*h,tint);
    for(let i=0;i<8;i++)t.index.push(center,prev+(i+1)%8,prev+i);
  }
  const a=f.opening*.5;
  if(!g.role) {
    const {screen,front}=g, swing=screen?(screen.x>0?1:-1):0;
    const wood=batch("raw23");
    function plank(x,y,z,w,h,d,t,axis=0){
      const corners=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];
      for(let k=0;k<3;k++)for(const s of [-1,1]){
        const n=wood.p.length/3;
        for(const [r,a] of corners){
          const p=[0,0,0];p[k]=s*.5;p[(k+1)%3]=r;p[(k+2)%3]=a;
          const [u,b,j]=[p[0]*w,p[1]*h,p[2]*d];
          const along=axis===1?b:axis===2?j:u,across=k===1?axis===0?j:u:axis===1?u+j:b;
          v(wood,x+u,y+b,z+j,across/.575+x*.177,along/2.28+z*.17,t*(k===1?s>0?1.08:.57:.913),.977);
        }
        quad(wood,n,n+1,n+2,n+3,s<0);
      }
    }
    // Posts and beam ends stay within the shallow sill apron. No new step
    // can obstruct the centre of a door.
    for(const q of g.roofs){
      if(q.ear)continue;
      const main=!q.dir, dir=q.x<0?1:-1;
      const face=main?front:q.x+dir*(q.d?q.d*.5:q.len-.454);
      const count=Math.round(q.w/(main?.356:.401));
      for(let j=0;j<=count;j++){
        const pos=(j/count-.5)*(q.w-.47);
        const shade=.68+.24*random();
        if(main){
          const depth=q.reach||q.len-(front-q.z);
          plank(pos,q.H-.132,front+.5*depth-.027,.091,.124,depth+.094,shade,2);
        }else plank(face+dir*((q.reach||.454)-.248),q.H-.133,q.z+pos,.536,.098,.086,shade);
      }
      if(main){
        plank(0,q.H-.229,front+.049,q.w-.363,.174,.149,.78);
        const stops=g.facade?[]:[-1,1].flatMap(s=>[s*(q.w*.5-.459),s*(1.136+.179*means)]);
        for(const u of stops){
          if((g.roomDoors||[]).some(d=>d.kind==="main"&&Math.abs(d.x-u)<1.079))continue;
          plank(u,(q.H-.131)*.5+.092,front+.047,.133,q.H-.316,.128,.77+.20*random(),1);
          slab(u,-.009,front+.104,.196,.345,.264,.013,.76);
          plank(u,q.H-.36,front+.093,.207,.141,.192,.77);
        }
      }
      const lip=main?.53:.47;
      const width=q.w-(main?.48:.58);
      const n=Math.round(width/(.28+.059*means)),delta=width/n;
      for(let j=0;j<n;j++){
        const u=(j+.5-.5*n)*delta;
        const x=main?u:face+dir*lip*.45, z=main?front+.237:q.z+u;
        const t=.59+.43*random();
        const shade=means===2?1:.72;
        if(means!==0||random()<.42)slab(x,-.009,z,main?delta-.005:lip,.022+.012*random(),
          main?lip:delta-.005,(random()-.5)*.066,t*shade,false,age===2);
        for(let b=0;b<3;b++){
          const d=(b+.5)*delta/3;
          const r=.017+.044*random();
          const X=main?x+d-delta*.5:x+dir*(.047+.521*random()**2);
          const Z=main?z+.06+.541*random()**2:z+d-delta*.5;
          slab(X,-.008,Z,r,.011+.015*random(),r*.64,random()*3.14,.65+.79*random(),true);
        }
      }
    }
    const main=g.roomDoors?.find(p=>p.kind==="main");
    const bend=screen?screen.x+swing*2.078:gx;
    const run=[[gx,sz-.58],[bend,sz-1.91],[bend,sz-3.13],[(gx+(main?.x||0))*.239,(sz+front)*.5],[main?.x||0,front+.84]];
    if(main&&sz-front>6.3){
      const legs=[run];
      for(const d of g.roomDoors)if(d.kind==="wing")legs.push([[d.x-Math.sign(d.x)*.58,d.z],[(main.x+gx)*.169,d.z]]);
      for(const [k,points] of legs.entries()){
        const full=means===2;
        for(let j=1;j<points.length;j++){
          const [x,z]=points[j-1],[X,Z]=points[j];
          const D=Math.hypot(X-x,Z-z),step=full?.36:.473,count=Math.max(1,Math.round(D/step));
          const angle=Math.atan2(X-x,Z-z);
          for(let i=0;i<count;i++){
            const f=(i+.5)/count;
            const u=x+(X-x)*f,p=z+(Z-z)*f;
            if(screen&&Math.abs(u-screen.x)<1.958&&Math.abs(p-screen.z)<.47)continue;
            if(k&&i===count-1)continue;
            const w=full?.806:means?.558:.37;
            if((full||random()<(means?.71:.142))&&D>.23){
              const slices=full?2:1;
              for(let a=0;a<slices;a++){
                const cross=((a+.5)/slices-.5)*w;
                const stray=full?0:.5-Math.cos(81.131*u+45.915*p)*.5;
                const shift=cross+(stray-.5)*(full?0:means?.13:.315);
                slab(u+shift*Math.cos(angle),-.012-stray*.009,p-shift*Math.sin(angle),
                  w/slices-.009+stray*.09,.026+.009*random(),D/count-.009-stray*.117,
                  angle+(full?.043:.6)*(random()-.5),(1.24+.52*random())*(full?1:1.18),false,!means||age===2);
              }
            }
            for(const sign of [-1,1])if(random()>.27){
              const cross=sign*(w*.5+.167*random()),r=.012+.044*random();
              slab(u+Math.cos(angle)*cross,-.006,p-Math.sin(angle)*cross,r,.012+.009*random(),r*.73,random()*3.14,.8+.38*random(),true);
            }
          }
        }
      }
    }
  }
  const dress=means===2||f.front===4;
  const n=dress?3:f.front===0?1:2+(g.roll%2);
  const length=2*a+(dress?.49:.11), fd=dress?.426:.32;
  for(let j=0;j<n;j++){
    const x=gx+(j+.5-n*.5)*length/n;
    const h=.067-.007*age-.014*random();
    slab(x,-.015,sz+.446+.48*fd,length/n-.009,h,fd+.046*random(),.041*(random()-.5),1.04+.32*random(),false,age===2);
    if((dress||means===1)&&random()<.76)slab(x+.056*(random()-.5),-.021,sz+.445+1.47*fd,length/n-.016,h*.67,fd-.008,.073*(random()-.5),.697+.25*random());
  }
  for(const sign of [-1,1]){
    const m=sign===1?right-gx:gx-left;
    const b=a+.44;
    for(let j=0;j<Math.floor(m*7.5);j++) {
      const u=b+(m-b)*random();
      const d=sz+(u<b+.36?.446:.224)+.44*random()**4;
      const w=.013+.059*random()**3;
      slab(gx+sign*u,-.002,d,w,w*(.19+.24*random()),w*(.37+.61*random()),Math.PI*random(),.72+.67*random(),true);
    }
    const leaf=batch("head");
    const bunches=Math.floor(m*.61)+age;
    for(let j=0;j<bunches;j++){
      const x=gx+sign*(b+.13+(m-b-.16)*random()), z=sz+.293+.14*random();
      const height=.06+.165*random(), hue=.90+.15*random();
      for(let i=0;i<14;i++){
        const angle=6.28*random(), dx=Math.cos(angle),dz=Math.sin(angle);
        const w=.004+random()*.005, h=height*(.53+.744*random());
          const lean=.021+.112*random(), tone=.41+.78*random();
        const base=leaf.p.length/3;
        for(const q of [0,.52,1])for(const k of [-1,1]){
          const r=.022+lean*q**2, du=k*w*(1.04-q);
          const id=v(leaf,x+r*dx-du*dz,q*h,z+r*dz+du*dx,k*.12+.5,q,tone*(.34+.88*q));
          leaf.color[id*3+1]*=1.23*hue;leaf.color[id*3+2]*=.49;
        }
        for(const a of [base,base+2])quad(leaf,a,a+1,a+3,a+2);
      }
    }
  }
  if(!g.role){
    courtWear48(g,batch,v,quad,slab);
    housework45(g,batch,v,quad);
  }
  for(const [m,t] of maps){
    const geom=new T.BufferGeometry();
    geom.setAttribute("position",new T.Float32BufferAttribute(t.p,3));
    geom.setAttribute("uv",new T.Float32BufferAttribute(t.uv,2));
    geom.setAttribute("color",new T.Float32BufferAttribute(t.color,3));
    geom.setIndex(t.index);geom.computeVertexNormals();
    const mesh=new T.Mesh(geom,materialWithVertex23(m));
    mesh.castShadow=mesh.receiveShadow=true;
    mesh.userData.sourceName=m;mesh.userData.near45=true;
    group.add(mesh);
  }
  return group;
}
