// The hall locations and old names come from the project plan.
// Spacing of secondary timbers and carved members is interpretive.
function temples49(frame,stats){
 const R=random32(47739);
 const halls=[
  ["兴国寺",-71,-29-71.488,27,6.894,5,14,0,"lac"],
  ["李氏祠堂",307,-18-66.133,19.2,5.392,5,10.7,0,"beam"],
  ["张氏宗祠",125,-433.16-(38.4-5.356-2.163),10.98,4.612,3,5.356,1.236,"rust"],
  ["常氏祠堂",-262,-64-(46-6.3-2.163),16.21,5.513,5,6.3,1.236,"rust"],
  ["曹氏祠堂",-236,197-(54-6.3-2.163),16.21,5.513,5,6.3,1.236,"rust"]
 ];
 for(const [n,X,Z,W,H,N,D,z,m]of halls){
  const F=frame(X,Z,0,n,-1,79),{add:A,box:B,beam:L}=F;
  const step=W/N;
  for(let j=0;j<=N;j++){
   const x=-W/2+j*step;
   // Column-head console and tie beams. The seat projects with the covered gallery.
   B(m,x,H-.199,z+.168,.485,.212,.689,.881);
   B('w',x,H-.098,z+.383,.796,.109,.274,.867);
   for(const k of [-1,1]){
    B(m,x+.282*k,H-.026,z+.362,.179,.122,.272,.824);
    L(m,[x+.038*k,H-.494,z+.034],[x+.426*k,H-.21,z+.323],.123,.86);
    A('pin','m',x+k*.127,H-.24,z+.524,.039,.052,.039,.865,Math.PI/2);
   }
   if(j===N)continue;
   B(m,x+step*.5,H-.513,z+.116,step-.204,.107,.125,.838);
   for(let k=0;k<=8;k++){
    const p=x+.306+(step-.612)*k/8;
    B(m,p,H-.351,z+.131,.051,.247,.066,.872);
    if(k===8)continue;
    const dx=(step-.612)/8;
    L(k%2?'w':m,[p,H-.348,z+.148],[p+dx/2,H-.434,z+.148],.034,.945);
    L(k%2?'w':m,[p+dx/2,H-.434,z+.148],[p+dx,H-.348,z+.148],.034,.945);
   }
   if(z){
    B('s',x+.21,.403,z+.472,.158,.035,.816,.805);
    B('s',x+step-.21,.403,z+.472,.158,.035,.816,.805);
   }
   stats.braces++;
  }
  // Tie timbers and supports under the ridge can be inspected from inside.
  for(let j=0;j<=N;j++){
   const x=(j-N/2)*step,y=H-.116,mid=-D*.5+(z?.588:0);
   B(m,x,y,mid,.151,.198,D+z+1.946,.776);
   for(const k of [-1,1]){
    B(m,x,y-.208,mid+k*.326*D,.175,.544,.206,.867);
    L(m,[x,y-.479,mid+k*.321*D],[x,y-.096,mid+k*.251*D],.114,.794);
   }
  }
  for(const k of [-1,1]){
   B(m,0,H-.331,-D*.5+D*.259*k,W+.154,.215,.246,.836);
   for(let i=0;i<Math.floor(W/.31);i++){
    const x=-.5*W+.166+i*.31;
    B('s',x,.084,z+1.798+.07*k,.297,.054,.139,.662+.286*R());
   }
  }
 }
 // Six facets, both storeys. Retain the recorded panels on the lower floor.
 for(let j=0;j<6;j++){
  const a=.75*Math.PI+j*Math.PI/3;
  const {box:B,add:A,beam:L}=frame(KX,KZ,a,"魁星楼",-1,82);
  for(const [y,r]of [[10.22,3.91],[14.6,3.14]]){
   const span=r*Math.tan(Math.PI/6);
   for(let i=-7;i<=7;i++){
    const u=i/7.85*span,t=Math.pow(i/7.85,6);
    L('w',[u*.836,y+.031,r-.632],[u,y-.183+t*.44,r-.071],.062,.861);
    A('pin','m',u,y-.178+t*.44,r-.05,.022,.028,.022,.928,Math.PI/2);
   }
   for(let k of [-1,1]){
    const v=y===10.22?2.85:2.2;
    const x=k*v*Math.tan(Math.PI/6);
    B("w",x,y-.465,v+.135,.182,.145,.337,.881);
    L('w',[x,y-.827,v-.06],[x-.243*k,y-.457,v+.206],.078,.918);
   }
  }
 }
 // Shared gate vocabulary, three different forms: split timber, single timber and stone.
 for(const [n,X,Z,a,r,R,lo,hi]of [
  ['张氏木牌楼',70,-481.99162,Math.PI/2-Math.atan(.086),1.536,2.776,3.92,5.083],
  ['贾氏木牌楼',-288,116,0,1.642,2.882,3.64,4.803],
  ['李氏石牌楼',180,-10,Math.PI/2,1.81,0,3.22,4.161]
 ]){
  const {box:B,add:A,beam:L}=frame(X,Z,a,n,-1,76);
  const mat=R?(n.startsWith("贾")?"beam":"lac"):"s";
  for(const k of [-1,1])for(const f of [-1,1]){
   const u=r*k,y=.5*(lo+hi);
   B(mat,u,hi+.135,.09*f,.377,.169,.445,.769);
   const sign=k*(r-.349);
   for(let j=0;j<5;j++){
    const theta=2*Math.PI*j/5;
    A("sphere",R?"bronze":"s",sign+.133*Math.sin(theta),y+.132*Math.cos(theta),.18*f,.147,.163,.051,.83);
   }
   A('sphere',R?'bronze':'s',sign,y,.205*f,.127,.127,.072,1.076);
   for(const yy of [1.181,lo-.724]){
    B(R?'m':'s',u,yy,.147*f,.313,.077,.039,.86);
    for(const m of [-1,1])A("pin",R?"m":"s",u+m*.092,yy,.176*f,.027,.037,.027,.916,Math.PI/2);
   }
   if(R){
    for(let h=0;h<3;h++)B(mat,u-.064*k,lo-.516+.106*h,f*.156,.24+.116*h,.094,.113,.923);
   }else{
    for(let i=0;i<3;i++)B('s',u,1.34+i*.182,f*.17,.254,.149,.031,.841+i*.083);
   }
  }
 }
}
