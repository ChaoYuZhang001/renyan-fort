// Plausible footprints within the existing survey polygons. The five-bay
// hall / two three-bay wings in 仁岩访旧 is one precedent, not a census.
function design48(W,D,roll,profile,gateSide) {
  const {means,age,trade}=profile;
  const r=random32(roll^0x3c05df71);
  const clear=W-1.08;
  const shop=trade==="wood"||trade==="cloth", farm=trade==="grain"||trade==="field";
  const five=clear>=13.58 && (means===2||clear>17.12||r()<.34+.19*means);
  // Three bays may have a lower service room against each gable. Treat the
  // covered space as a working porch with a solid back and outside return.
  const ears=!five&&clear>=13.12;
  const span=ears?Math.min(11.65+.26*means,clear-3.36):clear;
  const porch=means===2&&D>19.4&&r()<.79||means===1&&D>20.9&&shop&&r()<.46;
  const depth=Math.min(D-11.26,4.09+.349*means+.794*r()+(shop?.11:0));
  const height=3.12+means*.247+.433*r()-.048*age+(porch?.19:0);
  const reach=porch?1.195+.162*r():.428+.157*r()+.049*means;
  const width=1.54+.139*means+.139*r();
  const angle=.334+.053*means+.105*r();
  const side=gateSide*(farm&&r()<.62?-1:1);
  const matched=means===2&&D>19.18&&r()<.77;
  const wings=[];
  const yard=D-depth-1.13;
  const limit=porch?reach+.49:1.15;
  const long=yard-limit-3.48;
  const single=long<5.85||(!matched&&means===0&&r()<.315)||(!matched&&W<15.5&&r()<.46);
  const unit=2.616+.217*means+.45*r(), roof=height-.593-.114*r();
  const lean=means!==2&&r()<.74;
  for(const k of (single?[side]:[-1,1])){
    const short=!matched&&!single&&k===-side&&(r()<.68||shop);
    const setback=limit+(matched?0:.126+r()*(short?.881:.554));
    const maxLong=yard-setback-3.37;
    const len=Math.max(4.09,Math.min(maxLong,long-(matched?.078:.16+.496*r()+(short?1.93+1.13*r():0))));
    const d=Math.min((W-1.08)*.262,unit+(matched?0:short?-.27:.27*r()));
    const h=Math.max(2.56,roof-(matched?0:.159*r()+(short?.22:0)));
    const mono=lean||(!matched&&(short||means===0))||(matched&&W<15.5);
    wings.push({k,len,d,h,setback,mono,short,opening:1.329+.09*means});
  }
  const cornice=means===2&&r()<.77;
  const plinth=(means===2?7+r()*2:means===1?4+r()*3:3+r()*2);
  const walls=means===2?(r()>.22?"masonry":"lime"):means===1?["lime","loess","ochre","old"][Math.floor(4*r())]:
    ["loess","ochre","loess","paperwall"][Math.floor(4*r())];
  return {bays:five?5:3,plinth:Math.floor(plinth)*.094+.079,walls,span,depth,height,width,reach,angle,porch,ears,wings,cornice,
    form:ears?"三间带耳厦":five?"五间正房":"三间正房",
    layout:single?(side<0?"西厢独院":"东厢独院"):matched?"对厢":wings.some(q=>q.short)?"长短厢":"双厢"};
}

// Establish divisions after door clearance has been solved. The render mesh,
// nearby shutters and the joinery all read the same finished openings.
function elevations48(q,g) {
  const main=q.kind==="main", half=q.w*.5, A=q.W*.5;
  const {means,trade,age}=g.profile, r=random32(q.roll^0x1ccb0881);
  const axial=main||q.w>=7.12;
  const center=main?Math.min(q.w/(g.design.bays-.24),3.52+.165*means):Math.min(2.96,q.w*.344);
  const divide=main&&g.design.bays===5;
  const posts=[-half+.185,half-.185], windows=[];
  const sill=main?.884+.113*r():.92+.163*r();
  const height=Math.min(q.h-sill-.319,main?1.177+.122*means+.102*r():.901+.179*r());
  const small=trade==="grain"&&means===0||trade==="pots"&&age===2;
  const glazing=main?means===2?"隔扇格心":trade==="cloth"?"通长槛窗":small?"小槛窗":"直棂窗":"厢房木窗";
  const sides=axial?[-1,1]:[q.u>0?-1:1];
  for(const k of sides){
    const end=half-k*q.u-.218;
    const first=axial?Math.max(A+.295,center*.5):A+.137;
    if(end-first<.76)continue;
    const total=divide&&end-first>3.51?2:1;
    const step=(end-first)/total;
    posts.push(q.u+k*first);
    for(let j=0;j<total;j++){
      const mid=q.u+k*(first+step*(j+.5));
      const span=Math.min(step-.54,main?(small?1.676:2.353+.216*means)+(trade==="cloth"?.349:0)+.132*r():1.156+.17*means+.194*r());
      if(j)posts.push(q.u+k*(first+step*j));
      if(span<.593)continue;
      windows.push({x:mid,sign:k,span,sill,height,j,step});
    }
  }
  posts.sort((a,b)=>a-b);
  windows.sort((a,b)=>a.x-b.x);
  return {posts,windows,sill,height,glazing,center,bays:main?g.design.bays:axial?3:2};
}

// A pitch starts on the ridge (or high back wall) and ends at its drip edge.
// The mesh, rafter ends and streamed tiles use the same two heights.
function roof48(g,P,gable,x,z,w,d,H,dir,grey,wing,tiled,lime) {
  const {design,profile}=g;
  const a=dir*Math.PI*.5, sign=dir?-Math.sign(x):1;
  const mono=!!wing?.mono;
  const reach=dir?.421:design.reach;
  const back=dir?.247:.335;
  const rise=mono?(d+reach+.098)*(.217+.025*profile.means):(.5*d+(dir?.34:.477))*(dir?.359:design.angle);
  const high=mono?-sign*(d*.5+.098):0;
  const width=w+(dir?.254:.324);
  const ridge=dir?.109:design.cornice?.233:.164;
  const spec={x,z,H,w:width,d,dir,grey,rise,mono,high,reach,sign,slopes:[]};
  g.roofs.push(spec);
  const u=dir?1:0,v=1-u, from=x+u*high, start=z+v*high;
  const edges=[];
  for(const k of (mono?[sign]:[-1,1])){
    const len=d*.5+(k===sign?reach:back)-k*high;
    const pitch=Math.atan2(rise,len),run=Math.hypot(len,rise);
    const f=k*len*.5, cx=from+u*f,cz=start+v*f;
    spec.slopes.push({k,len,x:from,z:start});
    if(k===sign){spec.len=len;spec.pitch=pitch;}
    P("roof24",cx,H+.5*rise+.021,cz,width,.151,run+.026,a,grey,2,k*pitch);
    P("post23",from+u*2*f,H-.085,start+v*2*f,width-.016,.113,.13,a,.843,1,0,true);
    edges[k+1]=rise*(1-(.5*d-k*high)/len);
    if(!dir&&k===1&&profile.age===2){
      const dx=w*(g.roll%17-8)*.042;
      for(let j=0;j<2;j++){
        const at=.55+j*.237;
        P("roof24",x+dx+.11*j,H+(1-at)*rise+.103/Math.cos(pitch),z+at*len,
          .59+.22*j+.21*(g.roll%4),.024,.243*run,0,grey*(1.16+j*.07),2,pitch,true);
      }
    }
    if(!dir&&design.cornice)for(const end of [-1,1]){
      P("rim23",x+end*(w*.5-.022),H+.5*rise+.151,cz,.204,.139,run+.091,a,grey,2,pitch*k,true);
      P("head",x+end*(w*.5-.022),H+.5*rise+.245,cz,.141,.085,run+.015,a,grey,2,pitch*k,true);
    }
  }
  if(mono)edges[1-sign]=rise*(1-.098/spec.len);
  gable(lime,x,H+(rise-.14)*.5,z,w-.01,rise+.14,d,a,.816,{sides:[edges[0],edges[2]],mono});
  P("head",from,H+rise+.054+.5*ridge,start,width+.062,ridge,mono?.22:.261,a,grey);
  if(!dir&&tiled){
    P("rim23",x,H+rise+ridge+.076,z,w+.462,.074,.332,0,grey*1.08);
    for(const end of [-1,1]){
      P("head",x+end*(.5*w+.051),H+rise+ridge+.174,z,.351,.131,.261,0,grey);
      P("rim23",x+end*(.5*w+.104),H+rise+ridge+.26,z,.245,.073,.286,0,grey);
    }
  }
  return spec;
}

function earBays48(g,P,perimeter,lock,north,outer,lime,wood) {
  const {span,depth,height}=g.design;
  const w=outer-.5*span, dir=0, z=north+depth*.5;
  const H=Math.min(height-.59,2.661), rise=.957, len=depth+.366;
  for(const k of [-1,1]){
    const x=k*(outer-w*.5);
    perimeter(k*outer,z,.278,depth,H+.052,lime);
    perimeter(x,north+.14,w,.28,H+rise-.202,lime);
    const offset=k*(outer-.069);
    // Cap the sloped side wall between the back wall and the porch head.
    gablePanel23([g.X+offset,0,g.Z+north],[g.X+offset,0,g.Z+g.front],H-.004,
      H+rise*(1-.094/len),H+rise*(1-(depth+.094)/len),.272,lime);
    const slope=Math.atan2(rise,len);
    const spec={x,z,H,dir,d:depth,w:w+.257,len,rise,grey:.809,mono:true,ear:true,slopes:[{k:1,len,x,z:north-.094}]};
    g.roofs.push(spec);
    P("roof24",x,H+.021+.5*rise,north-.094+len*.5,spec.w,.151,Math.hypot(len,rise),0,.809,2,slope);
    P("head",x,H+rise+.116,north-.084,spec.w+.068,.106,.21);
    P(wood,x,H-.08,g.front+.011,spec.w,.186,.162,0,.866,1);
    P(wood,x,H-.08,g.front+.238,spec.w,.128,.119,0,.851,1);
    P("old",x,.024,z,w,.095,depth+.22,0,.741);
    const n=Math.ceil((w-.144)/.339);
    for(let i=0;i<=n;i++)P(wood,x+(w-.144)*(i/n-.5),H+.5*rise-.119,north-.094+len*.5,.079,.086,Math.hypot(len,rise),0,.717,1,slope,true);
    for(const t of [-1,1]){
      const u=x+t*(w*.5-.142);
      P("step",u,.185,g.front-.109,.292,.37,.293);
      P(wood,u,(H+.273)*.5,g.front-.109,.156,H-.287,.151,0,.881,1);
      lock(u,g.front-.109,.257,.26);
    }
  }
}

function carpentry48(q,g,B,lock) {
  const {h,d,w,wood,kind,facade}=q;
  const main=kind==="main", e=d*.5, porch=main&&g.design.porch;
  const {means,age}=g.profile;
  const lintel=h-.259, face=e+.033;
  const y=porch?g.design.reach-.271:.046;
  const stock=main?(porch?.206:.155):.128;
  const tint=.933-age*.075;
  if(main){
    B(wood,0,lintel,face,w-.141,.183,.148,.87*tint);
    B("beam",0,lintel-.13,face,w-.176,.046,.177,.87*tint);
    if(porch){
      B(wood,0,h-.236,e+y,w-.136,.236,.219,tint);
      B("beam",0,h-.372,e+y,w-.255,.069,.248,.785);
      // The broad apron terminates in a dressed drip course, below the step.
      B("old",0,.011,e+y*.5,w-.029,.084,y+.292,.843);
      const count=Math.ceil(w/.788);
      for(let i=0;i<count;i++){
        const x=((i+.5)/count-.5)*w;
        B("step",x,.017,e+y+.206,w/count-.009,.098,.25,.759+.089*Math.sin(x*4.6));
      }
    }
  }
  for(const x of facade.posts) {
    const base=main?.311:.199;
    B("old",x,base*.5,face,stock+.088,base,stock+.061,.752);
    B(wood,x,.5*(base+h-.151),face,stock,h-.151-base,stock*.816,tint);
    if(main) {
      B("step",x,base,face,stock+.069,.081,.226,.971);
      B("beam",x,lintel-.154,face,stock+.089,.137,.211,.927);
      B(wood,x,h-.151,0,stock-.004,.211,d+.208,.903);
    }
    if(porch){
      const z=e+y, W=stock+.123;
      B("step",x,.133,z,W,.261,W,.866);
      B("stone",x,.292,z,W+.038,.084,W+.038,.907);
      B("old",x,.37,z,W-.029,.087,W-.029,.816);
      B(wood,x,.5*(h+.173),z,stock,h-.611,stock,tint);
      B("beam",x,h-.413,z,.286,.131,.265,.922);
      B(wood,x,h-.129,face+y*.5,.187,.182,y+.442,.834);
      const F=frame23(q.x+q.c*x+q.s*z,0,q.z+q.c*z-q.s*x,q.a);
      for(const k of [-1,1])if(Math.abs(x+k*.392)<w*.5){
        F.beam(wood,k*.085,h-.828,0,k*.501,h-.357,0,.105,true,.868*tint);
        F.box(wood,k*.177,h-.502,0,.189,.175,.123,.916);
      }
      lock(x,z,W,W);
    }
  }
  if(!main||!g.design.cornice)return;
  // The side piers carry the cap; the inner faces follow the terminal posts.
  for(const side of [-1,1]){
    const x=side*(w*.5-.061);
    B("old",x,(h-.259)*.5,face,.316,h-.259,.336,.891);
    B("step",x,.294,face,.368,.584,.419,.834);
    B("head",x,h-.325,face,.363,.149,.401,.953);
    B("step",x,h-.174,face,.399,.158,.484,.886);
  }
}
