// Current weighing at the shop. Keep the same four weights, with the largest
// on the pan. Do not change the order of objects in the baked light atlas.
function balanceGrain45(){
  const plate=new T.Matrix4(),rand=random32(43445);
  let moved=false;
  for(const mesh of G.children){
    if(!mesh.isInstancedMesh||mesh.userData.sourceGeo!=="weight23")continue;
    for(let j=0;j<mesh.count;j++){
      mesh.getMatrixAt(j,plate);
      const a=plate.elements;
      if(Math.abs(a[12]-6.152)>.009||Math.abs(a[14]-12.443)>.033)continue;
      plate.setPosition(6.225,1.304,12.213);
      mesh.setMatrixAt(j,plate);
      mesh.instanceMatrix.needsUpdate=true;
      mesh.boundingSphere=mesh.boundingBox=null;
      moved=true;
    }
  }
  if(!moved)return;
  const p=[],c=[],f=[],level=quality.name==="low"?27:48;
  const seed=(x,y,z,size)=>{
    const a=rand()*Math.PI*2,cs=Math.cos(a),sn=Math.sin(a),n=p.length/3;
    const t=.61+rand()*.37;
    for(const [X,Z,Y] of [[1,0,0],[.28,.89,0],[-.89,.52,0],[-.76,-.6,0],[.35,-.91,0],[0,0,.78],[.05,0,-.61]]){
      p.push(x+size*(1.16*cs*X-sn*Z),y+Y*size,z+size*(1.16*sn*X+cs*Z));
      const u=t*(1.05+.22*Y);
      c.push(u,u*.597,u*.172);
    }
    for(let i=0;i<5;i++)f.push(n+5,n+(i+1)%5,n+i,n+6,n+i,n+(i+1)%5);
  };
  for(let j=0;j<level;j++){
    const count=1+Math.round(4.9*j);
    for(let i=0;i<count;i++){
      const a=(i+.7*rand())*Math.PI*2/count,r=.142*(j+.67*rand())/level;
      seed(5.213+r*Math.cos(a),1.352+.064*(1-Math.pow(r/.143,1.47))+.002*rand()+.0021*Math.sin(a*4.2),12.213+r*Math.sin(a),.128/level*(.77+.27*rand()));
    }
  }
  for(let i=0;i<104;i++){
    const x=5.14+rand()*.86;
    seed(x,1.032,12.364+.195*rand(),.00157+.00097*rand());
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(p,3));
  geo.setAttribute("color",new T.Float32BufferAttribute(c,3));
  geo.setIndex(f);geo.computeVertexNormals();
  const item=new T.Mesh(geo,new T.MeshStandardMaterial({roughness:.85,vertexColors:true,side:T.DoubleSide}));
  item.castShadow=item.receiveShadow=true;
  item.userData.street23=true;item.userData.sourceName="millet45";
  G.add(item);
  G.userData.balance45={grains:p.length/21,weights:4};
}
