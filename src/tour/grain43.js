// Filled sacks at the counter. Preserve the original instancing order, including
// the light-map handles. Only the pair at the shop steps gets a fitted surface.
function fitGrain43() {
  const start = G.children.length, matrix = new T.Matrix4(), rng = random32(43921);
  const {put,beam} = frame23(0,0,0);
  const {sin,cos,exp,PI} = Math, turn = PI*2;
  const bags = [[3.537,16.238,.257,.26,.708,1],[3.406,16.814,.256,.278,.857,2]];
  const hidden=[];
  G.traverse(o=>{
    if(!o.isInstancedMesh || !["bag23","cord23"].includes(o.userData.sourceGeo)) return;
    for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,matrix);
      const a=matrix.elements;
      if(bags.some(([x,z])=>Math.hypot(a[12]-x,a[14]-z)<.01)) hidden.push([o,i]);
    }
  });
  if(hidden.length!==4) return;
  for(const [o,i] of hidden) {
    o.getMatrixAt(i,matrix);
    matrix.elements[13]=-9;
    o.setMatrixAt(i,matrix);
    o.instanceMatrix.needsUpdate=true;
  }
  // Over-under weave with uneven thread widths, slubs and dyed selvedge.
  const n=512, data=new Uint8Array(4*n*n);
  const threads=Array.from({length:128},()=>rng()-.5);
  for(let j=0;j<n;j++) for(let i=0;i<n;i++) {
    const x=i+.52*sin(j*.073)+.35*sin(j*.147), y=j+.38*cos(i*.11);
    const a=cos(turn*x/8),b=cos(turn*y/8);
    const weight=.5+.5*cos(PI*x/8)*cos(PI*y/8);
    const light=weight*(a*.18+.28*threads[(i>>3)])+(1-weight)*(b*.18+.29*threads[64+(j>>3)]);
    const val=Math.max(47,Math.min(255,184+176*light+62*(rng()-.5)));
    const k=(j*n+i)*4;
    data[k]=val;data[k+1]=val*.969;data[k+2]=val*.896;data[k+3]=255;
  }
  const cloth=new T.DataTexture(data,n,n);
  cloth.generateMipmaps=true;
  cloth.magFilter=T.LinearFilter;
  cloth.minFilter=T.LinearMipmapLinearFilter;
  cloth.wrapS=cloth.wrapT=T.RepeatWrapping;
  cloth.anisotropy=quality.anisotropy;
  cloth.needsUpdate=true;
  for(const [name,c] of [["grainHemp43a",0xc8ae84],["grainHemp43b",0xb69c78],["grainHemp43c",0xd2c5a5]]) {
    material[name]=new T.MeshStandardMaterial({map:cloth,roughness:.975,bumpMap:cloth,bumpScale:.0018,
      side:T.DoubleSide,color:c});
  }
  const q=(v,w)=>exp(-v*v/(w*w));
  const ringAt=(t,list)=>{
    const idx=t*(list.length-1), j=Math.min(Math.floor(idx),list.length-2), v=idx-j;
    const a=list[Math.max(0,j-1)],b=list[j],c=list[j+1],d=list[Math.min(list.length-1,j+2)];
    return b+.5*v*((c-a)+v*((2*a-5*b+4*c-d)+v*(3*(b-c)+d-a)));
  };
  for(const [x,z,rx,rz,h,m] of bags) {
    const fat=m===1;
    const profile=fat ? [.72,.965,1.005,.999,.958,.91,.871,.742,.52,.178,.382] :
      [.68,.945,.98,.942,.954,.88,.858,.788,.542,.158,.418];
    const mat=fat?"grainHemp43a":"grainHemp43b";
    function surface(u,t,extra=0) {
      const a=turn*u, ripple=a*8+m+1.33*t+.44*sin(5*a+t);
      const seam=sin(a-2.98+.078*sin(t*8+m));
      const dx=.033*sin(3*a-4*t)+.035*cos(5*a+t*7+m);
      const slump=(.069*q(t-.197-.062*cos(a*2+m),.029)+.049*q(t-.33-.074*sin(a*2+.33),.028)
          +.036*q(t-.545-.095*sin(a+m),.041))*(.71+.29*sin(a*4));
      const pinch=(.009+.071*q(t-.825,.123)+.081*q(t-1,.052))*sin(ripple);
      const creases=.045*q(seam,.09)*sin(44*t+a)+.014*cos(13*a+4*t)+.012*sin(21*a-4*t);
      const r=ringAt(t,profile)*(1+dx-slump+creases)+pinch+extra;
      const tip=q(t-1,.072);
      const X=x+rx*r*cos(a)+(fat?.058:-.044)*t*t;
      const Z=z+rz*r*sin(a)+(fat?-.027:.021)*t*t;
      const Y=.122+t*h+.023*tip*sin(4*a+m)+.018*t*t*sin(2*a+5*t+m);
      const tone=(.63+.37*Math.min(1,t*6))*(1-2.6*slump+.63*pinch+.116*sin(3*a+t*3)
          -.29*q(t-.89,.037)-.18*q(seam,.054));
      return [X,Y,Z,6*u+.058*sin(a*2+t*6),t*h*4.3,tone];
    }
    patch23(mat,96,70,(u,v)=>surface(u,v));
    // The dark inner wall is connected to the neck, including the rolled edge.
    patch23(mat,96,8,(u,v)=>{
      const p=surface(u,1-v*.109,-.018);
      p[1]-=.002;
      p[5]*=.77-.61*v;
      return p;
    });
    patch23(mat,96,2,(u,v)=>surface(u,.998+.002*v,-.018*(1-v)));
    for(const shift of [0,.5]) patch23(mat,4,52,(u,v)=>{
      const p=surface(shift+(2.98-.078*sin(v*8+m))/turn+(u-.5)*.009,v,.012*sin(PI*u)+.004);
      p[5]*=.83+.14*cos(u*PI);
      return p;
    });
    if(!fat) {
      const patch=(u,v)=>surface(.464+.103*u+.013*v,.341+.164*v-.023*u+.004*sin(15*u),.015);
      patch23("grainHemp43c",18,15,patch,.81);
      for(let edge=0;edge<4;edge++) for(let j=0;j<11;j++){
        const point=k=>(edge%2?patch(k,edge===1?.04:.96):patch(edge===0?.04:.96,k)).slice(0,3);
        beam("string23",...point((j+.14)/11),...point((j+.65)/11),.0036,false,.74);
      }
    }
    for(let k=0;k<4;k++) {
      const ring=u=>surface(u,.894+.008*k+.003*sin(2*turn*u),.019).slice(0,3);
      for(let j=0;j<52;j++)beam("twine24",...ring(j/52),...ring((j+1)/52),.0084,false,.68+.24*rng());
    }
    for(let side of [-1,1]){
      const a=surface(.438,.905,.023).slice(0,3);
      const b=surface(.436+side*.071,.835,.104).slice(0,3);
      const c=surface(.452+side*.092,.768+.021*side,.071).slice(0,3);
      beam("twine24",...a,...b,.007,false,.78);
      beam("twine24",...b,...c,.006,false,.8);
    }
    put("ellipse","soilShadow",x,.125,z,.761,.753,1,.7,-PI/2);
  }
  finish();
  for(const o of G.children.slice(start))o.userData.street23=true;
}
