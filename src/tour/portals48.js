// The record gives a 3 m semicircular passage and describes embrasures.
// Masonry bonds, repairs, splay and the rhythm of the openings are inferred.
function embrasure48(pt, block, x, side, tint) {
  const half=.316, depth=.329, z=side*2.121, lo=7.808, hi=8.19;
  // Preserve a closed coping and cut an outward narrowing slot in the merlon.
  // A real reveal casts shadows and remains open to a sightline from the deck.
  const bottom=7.844, top=8.113;
  block("old",x,(lo+bottom)/2,z,half*2,bottom-lo,depth,tint);
  block("masonry",x,(hi+top)/2,z,half*2,hi-top,depth,tint);
  for(const sign of [-1,1]){
    const g=new T.BoxGeometry(1,1,1);
    const p=g.attributes.position, tex=g.attributes.uv, col=[];
    for(let j=0;j<p.count;j++){
      const outside=p.getZ(j)*side>0;
      const reveal=p.getX(j)*sign<0;
      const X=x+sign*(reveal?(outside?.062:.141):half);
      const Z=z+p.getZ(j)*depth, Y=(bottom+top)/2+p.getY(j)*(top-bottom);
      tex.setXY(j,(X+Z)/1.58,Y/1.58);
      p.setXYZ(j,...pt(X,Y,Z));
      const shade=tint*(reveal?.78:1);
      col.push(shade,shade,shade);
    }
    g.setAttribute("color",new T.Float32BufferAttribute(col,3));
    g.computeVertexNormals();
    batchGeom(g,"masonry");
  }
  block("head",x,8.207,z,.69,.069,.386,.9*tint);
  block("step",x,7.827,z+.17*side,.402,.035,.066,.82*tint);
}

function vaultLining48(pt, index) {
  const rnd=random32(149739+1931*index);
  if(!material.kiln48)material.kiln48=new T.MeshStandardMaterial({
    map:tx.granite,color:0x9f9d98,roughness:.93,side:T.FrontSide,
    normalMap:tx.graniteN,normalScale:new T.Vector2(.38,.38)
  });
  const r=wallPlan.archRadius, rows=43, gap=.0042;
  // The underlying continuous mortar bed is recessed by 26 mm. The face of
  // the units stays tangent to the clear radius even at the chord midpoint.
  const R=r/Math.cos(.5*Math.PI/rows), back=r+.032;
  let positions=[],colors=[],uv=[],faces=[];
  function flush(){
    if(!faces.length)return;
    const g=new T.BufferGeometry;
    for(const [key,data,n] of [["position",positions,3],["uv",uv,2],["color",colors,3]])
      g.setAttribute(key,new T.Float32BufferAttribute(data,n));
    g.setIndex(faces);
    g.computeVertexNormals();
    batchGeom(g,"kiln48");
    positions=[];colors=[];uv=[];faces=[];
  }
  function quad(a,b,c,d,t,reverse=false){
    const j=positions.length/3;
    for(const q of [a,b,c,d]){
      positions.push(...pt(q[0],q[1],q[2]));
      const amount=t*(.77+.215*Math.abs(q[2])/2.8);
      colors.push(amount,amount*.988,amount*.957);
      uv.push(q[3],q[4]);
    }
    if(reverse)faces.push(j,j+2,j+1,j+2,j,j+3);
    else faces.push(j,j+1,j+2,j,j+2,j+3);
    if(positions.length>32400)flush();
  }
  // Angular courses in the barrel bond into horizontal courses at the spring.
  // Each unit ends against the sloping faces of the gatehouse.
  function course(i,wallSign=0){
    const count=16, shift=(i+index)%2*.5, isWall=wallSign!==0;
    const halfSpan=isWall?gap:gap/r;
    const low=isWall?.276+i*.1+halfSpan:Math.PI*i/rows+halfSpan;
    const high=isWall?.276+(i+1)*.1-halfSpan:Math.PI*(i+1)/rows-halfSpan;
    const f0=rnd(),c0=rnd();
    for(let j=0;j<count+2*shift;j++){
      const t0=Math.max(0,(j-shift)/count),t1=Math.min(1,(j+1-shift)/count);
      const radius=(isWall?r:R)+rnd()*.004;
      const tone=(.749+.304*rnd())*(isWall&&i<4?.77:1);
      function point(v,t,rad){
        const y=isWall?v:2+rad*Math.sin(v);
        const x=isWall?rad*wallSign:rad*Math.cos(v);
        const z=(t*2-1)*(3.006-.1*y)+(t===t0?gap:-gap);
        return [x,y,z,f0+z*.58,c0+v*.72];
      }
      const A=point(low,t0,radius),B=point(high,t0,radius),C=point(high,t1,radius),D=point(low,t1,radius);
      const a=point(low,t0,back),b=point(high,t0,back),c=point(high,t1,back),d=point(low,t1,back);
      const flip=wallSign!==-1;
      quad(A,B,C,D,tone,flip);
      for(const [u,v,w,h] of [[A,D,d,a],[D,C,c,d],[C,B,b,c],[B,A,a,b]])quad(u,v,w,h,.64*tone,flip);
    }
  }
  for(let i=0;i<rows;i++)course(i);
  for(const k of [-1,1])for(let i=0;i<16;i++)course(i,k);
  flush();
}

function outerGate48(g){
  const [x,z]=g.E.q(g.t+11.5,11);
  const F=frame23(x,0,z,g.a+Math.PI/2);
  const b=F.box, rod=F.beam;
  const rng=random32(883509);
  for(const s of [-1,1]){
    for(const j of [-1,1]){
      for(let k=0;k<8;k++){
        b(k<2?"stone":"step",s*1.643,.125+.25*k,j*1.248,.293,.246,.15,.716+.268*rng());
      }
      b("stone",s*1.668,.21,1.257*j,.366,.422,.189,.756);
      b("head",s*1.65,1.969,1.254*j,.339,.126,.194,.874);
    }
    const pivot=1.421*s;
    rod("post23",pivot,.069,.492,pivot,2.19,.492,.126,false,.74);
    for(let n=0;n<9;n++)b(n===6?"boards":"post23",pivot,1.148,.419-.159*n,.102,2.037,.157,.602+.218*rng());
    for(const level of [.277,1.131,2.006]){
      b("iron23",s*1.352,level,-.206,.049,.102,1.401,.781);
      for(let n=0;n<7;n++)F.put("bead","iron23",s*1.326,level,.405-n*.196,.048,.043,.04,.842);
    }
    b("stone",pivot,.163,.478,.242,.118,.236,.813);
    b("iron23",s*1.337,1.012,-.743,.063,.192,.157,.696);
    F.put("hoop","iron23",s*1.296,.926,-.744,.152,.19,.163,.842,0,0,Math.PI/2);
  }
  // Staggered paving follows the southern approach around to the west gate.
  const lane=frame23(g.x,0,g.z,g.a);
  const rows=22;
  for(let n=0;n<rows;n++){
    const line=n<8,arc=n>=8&&n<14;
    const a=arc?(n-7.5)*Math.PI/12:0;
    for(let k=0;k<5;k++){
      const across=.568*(k-2), radius=3.086+across;
      const x=line?-across:arc?3.086-radius*Math.cos(a):3.086+(n-13.5)*1.21;
      const z=line?3.19+(n+.5)*.589:arc?7.902+radius*Math.sin(a):10.988+across;
      const h=.046+.011*rng();
      const turn=arc?a:line?0:Math.PI/2;
      lane.box("step",x,.083+h/2,z,.558,h,arc?radius*.257:line?.576:1.202,.695+.29*rng(),0,turn);
    }
  }
}

// Shaped lap joints on the convex cover tiles and the exposed edges of
// the concave pans. The low edge of each piece overlaps the row below it.
function lap48(Q,pt,N,M,lower,flank,side,id) {
  const random=random32(78331+id*17+(lower?51:88)+side*3+flank);
  const rows=lower?7:11;
  const pos=[],uv=[],color=[],indices=[];
  function face(a,b,c,d,tone){
    const j=pos.length/3;
    for(const q of [a,b,c,d]){
      const v=tone*(1+.043*Math.sin(q[0]*15.5+q[2]*3.4));
      pos.push(...pt(...q));uv.push(q[0]*.861+q[2]*.422,q[1]+q[2]*.973);
      color.push(v,v,v);
    }
    indices.push(j,j+1,j+2,j,j+2,j+3);
  }
  for(let i=0;i<N;i++){
    const u=2*i/N-1,v=u+2/N;
    const R=(f,t,h)=>{
      const j=Math.min(M-1,Math.floor(t*M)),w=M*t-j;
      const A=Q(f,j/M,h),B=Q(f,(j+1)/M,h);
      return A.map((a,k)=>a+(B[k]-a)*w);
    };
    const stagger=.013*(random()-.5);
    for(let j=0;j<rows;j++){
      const t=j?j/rows+stagger:0;
      if(!lower&&flank&&t>.87)continue;
      const w=(v-u)*Math.min(.371,.206+.186*t);
      const h=.044-.011*t;
      const c=.681+.453*random();
      let prev,back;
      for(let a=0;a<=6;a++){
        const align=u+Math.cos(Math.PI*a/6)*w;
        const y=.027+(h+.009)*Math.sin(Math.PI*a/6);
        const A=R(align,t-.003,y),B=R(align,t+.014,y-.005);
        if(a){
          face(prev,A,B,back,c*1.09);
          const near=R(u,t-.003,.024);
          face(prev,near,R(u,t+.001,.023),A,c*.614);
        }
        prev=A;back=B;
      }
      const lo=u+.13*(v-u),hi=u+.87*(v-u);
      face(R(lo,t,.022),R(hi,t,.022),R(hi,t+.038,.002),R(lo,t+.038,.002),c*.891);
      face(R(lo,t,-.004),R(hi,t,-.004),R(hi,t,.022),R(lo,t,.022),c*.615);
    }
  }
  const g=new T.BufferGeometry();
  for(const [key,arr,n] of [["position",pos,3],["uv",uv,2],["color",color,3]])
    g.setAttribute(key,new T.Float32BufferAttribute(arr,n));
  g.setIndex(indices);g.computeVertexNormals();
  batchGeom(g,"g18green");
}
