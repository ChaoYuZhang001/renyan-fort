// Coordinates are metres. Frames have local +z facing out, +x to the viewer's right.
// A single material per kind allows differently coloured elements to share draw calls.
function craft49(){
 const batches49=new Map(), cache=new Map();
 const touched={cuts:0,repairs:0,braces:0,shutters:0,land:0,stalls:0};
 const sites=new Map();
 const kind={w:"post23",s:"step",b:"old",m:"iron23",p:"ochre",t:"slate",f:"cotton",g:"loess"};
 const shape=(key)=>{
  if(cache.has(key))return cache.get(key);
  const geom=key==="leaves"?geo.leaf:key==="pin"?new T.CylinderGeometry(.5,.5,1,8,1):key==="taper"?new T.CylinderGeometry(.312,.5,1,8,1):
    key==="sphere"?new T.IcosahedronGeometry(.5,0):key==="sling"?new T.TorusGeometry(.409,.087,5,16):
    key==="cap"?new T.CylinderGeometry(.5,.5,1,7,1,true,-Math.PI/2,Math.PI):
    key==="cut"?new T.CylinderGeometry(.5,.5,1,6,1):new T.BoxGeometry(1,1,1);
  if(key==="cap")geom.rotateX(-Math.PI/2);
  cache.set(key,geom);
  return geom;
 };
 const axes=new T.Quaternion(),q=new T.Quaternion(),pose=new T.Matrix4(),scale=new T.Vector3(),pos=new T.Vector3();
 const e=new T.Euler(),aim=new T.Vector3(),Y=new T.Vector3(0,1,0),tone=new T.Color();
 
 function frame(X,Z,angle=0,id="field",owner=-1,dist=56){

  if(!sites.has(id))sites.set(id,0);
  const c=Math.cos(angle),s=Math.sin(angle);
  const world=(u,y,v)=>[X+c*u+s*v,y,Z+c*v-s*u];
  const orient=new T.Quaternion().setFromAxisAngle(Y,angle);
  function add(key,m,u,y,v,w,h,d,shade=1,rx=0,ry=0,rz=0,axis=null){
   const pt=world(u,y,v);
   if(!(w>0&&d>0&&h>0&&Number.isFinite(pt[0]+pt[1]+pt[2]+w+h+d)))throw Error("Invalid dimensions in "+id);
   const tile=owner>=0?61:dist>=120?98:38;
   const group=[Math.floor(pt[0]/tile),Math.floor(pt[2]/tile),key,m,dist].join('/');
   let row=batches49.get(group);
   if(!row){row={m,key,dist,parts:[]};batches49.set(group,row)}
   if(axis)q.copy(axis);else q.setFromEuler(e.set(rx,ry,rz,'YXZ'));
   axes.copy(orient).multiply(q);
   pose.compose(pos.set(...pt),axes,scale.set(w,h,d));
   if(Array.isArray(shade))tone.setRGB(...shade);else tone.setRGB(shade,shade,shade);
   row.parts.push([pose.clone(),tone.clone(),owner]);
   sites.set(id,sites.get(id)+1);
  }
  function beam(m,l,r,w,shade=1,key="box",depth=w){
   aim.set(r[0]-l[0],r[1]-l[1],r[2]-l[2]);
   const len=aim.length();if(len<.0005)return;
   const tilt=q.setFromUnitVectors(Y,aim.normalize());
   add(key,m,(l[0]+r[0])*.5,(l[1]+r[1])*.5,(l[2]+r[2])*.5,w,len,depth,shade,0,0,0,tilt);
  }
  return {world,add,beam,box:(...a)=>add('box',...a)};
 }
 function finish49(){
  let count=0,tri=0;
  for(const {key,m,dist,parts}of batches49.values()){
   const matName=kind[m]||m,source=material[matName];
   if(!source)throw Error('Missing material '+matName);
   const base=shape(key), mesh=new T.InstancedMesh(base,source,parts.length);
   mesh.userData.sourceName=matName;
   mesh.userData.sourceGeo='carve49_'+key;
   mesh.userData.range49=dist;
   mesh.userData.owner49=parts.map(a=>a[2]);
   mesh.castShadow=m!=="g"&&dist>30;mesh.receiveShadow=true;
   for(let j=0;j<parts.length;j++){
    mesh.setMatrixAt(j,parts[j][0]);mesh.setColorAt(j,parts[j][1]);
   }
   count+=parts.length;tri+=parts.length*(base.index?.count||base.attributes.position.count)/3;
   G.add(mesh);
  }
  G.userData.refit49={count,tri,batches:batches49.size,sites:Object.fromEntries(sites),...touched};
 }
 dwellings49(frame,touched);
 street49(frame,touched);
 gates49(frame,touched);
 temples49(frame,touched);
 earth49(frame,touched);
 finish49();
}
// The earlier shared vault lining and glazed roof batches spanned all seven gates.
// Preserve each triangle's original UV and normals. Use an independent box per gate.
function gateTiles49(){
 for(const source of G.children.slice()){
  if(source.isInstancedMesh||!['g18green','kiln48'].includes(source.userData.sourceName))continue;
  const g=source.geometry;g.computeBoundingBox();
  if(g.boundingBox.max.x-g.boundingBox.min.x<301)continue;
  const groups=gates18.map(()=>[]),p=g.attributes.position,ix=g.index?.array;
  for(let t=0;t<(ix?.length||p.count);t+=3){
   const i=ix?ix[t]:t,X=p.getX(i),Z=p.getZ(i);
   let best=1e8,at=0;
   for(let j=0;j<gates18.length;j++){
    const v=gates18[j],u=(v.x-X)**2+(v.z-Z)**2;
    if(u<best){best=u;at=j}
   }
   if(best>512)throw Error("Unexpected shared roof");
   groups[at].push(i,ix?ix[t+1]:t+1,ix?ix[t+2]:t+2);
  }
  for(const ids of groups){
   if(!ids.length)continue;
   const interior=new T.BufferGeometry(),old=[],map=new Map(),index=new Uint32Array(ids.length);
   for(let i=0;i<ids.length;i++){
    const id=ids[i];
    if(!map.has(id)){map.set(id,old.length);old.push(id)}
    index[i]=map.get(id);
   }
   for(const [name,a]of Object.entries(g.attributes)){
    const size=a.itemSize,b=new Float32Array(old.length*size);
    for(let j=0;j<old.length;j++)for(let l=0;l<size;l++)b[j*size+l]=a.array[old[j]*size+l];
    interior.setAttribute(name,new T.BufferAttribute(b,size));
   }
   interior.setIndex(new T.BufferAttribute(index,1));
   const o=new T.Mesh(interior,source.material);
   Object.assign(o.userData,source.userData);
   o.castShadow=source.castShadow;o.receiveShadow=source.receiveShadow;
   o.userData.range49=o.userData.sourceName==='kiln48'?42:217;
   G.add(o);
  }
  G.remove(source);g.dispose();
 }
}
