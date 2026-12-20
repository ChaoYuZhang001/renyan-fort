function gates49(frame,stats){
 const R=random32(240917);
 for(const [j,g]of gates18.entries()){
  const F=frame(g.x,g.z,g.a,g.title,-1,73),{box:B,add:A,beam:L}=F;
  const tones=[.94,.742,.856,.964,.67,.806,.723];
  // Projecting voussoirs, sitting just ahead of the existing sandstone slips.
  for(const side of [-1,1]){
   const radius=1.974;
   for(let i=0;i<39;i++){
    const a=(i+.5)*Math.PI/39,u=radius*Math.cos(a),y=2+radius*Math.sin(a);
    const gain=(.824+R()*.224)*tones[j];
    B("b",u,y,(3.028-.1*y)*side,.151,.121,.087,gain,0,0,a-Math.PI/2);
    if(i%4===j%4)B('s',u,y,(3.067-.1*y)*side,.105,.092,.022,gain*.892,0,0,a-Math.PI/2);
    stats.cuts++;
   }
   for(const k of [-1,1]){
    for(let i=0;i<19;i++){
     const y=.053+.105*i,v=side*(3.027-.1*y);
     B("b",1.977*k,y,v,.121,.098,.083,(.843+.327*R())*tones[j]);
    }
    const n=3+j%3;
    for(let row=0;row<n;row++){
     const w=.497+.091*(row%2),y=4.005+.111*row;
     for(let i=0;i<3+((j+row)%3);i++){
      const u=(5.463-i*w-w/2)*k;
      B("b",u,y,side*(3.008-.1*y),w-.008,.103,.032,tones[j]*(.94+.34*R()),-side*.099);
     }
    }
    for(let i=0;i<6;i++){
     const u=(2.187+.538*i)*k;
     B('s',u,6.15,side*2.397,.515,.089,.108,.817+.194*R());
     if(i===4){
      B('s',u,6.153,side*2.553,.208,.151,.502,.86);
      B('b',u,6.174,side*2.807,.123,.066,.018,.169);
     }
    }
    const u=3.678*k;
    for(const z of [7.783,8.517]){
     A("pin",'m',u,z,1.802*side,.247,.049,.247,.56);
     for(let i=0;i<4;i++){
      const a=i*Math.PI/2;
      A('sphere','m',u+.121*Math.cos(a),z,1.802*side+.121*Math.sin(a),.032,.032,.032,.864);
     }
    }
    for(let i=0;i<4;i++){
     const x=k*(4.57-.24*i);
     L('w',[x,9.342,1.961*side],[x,9.59,2.569*side],.094,.86);
    }
   }
  }
  // Strike plates inset in the north and south jambs, rings on the masonry.
  for(const k of [-1,1]){
   for(const y of [.442,1.604]){
    B('m',k*1.487,y,.364,.043,.22,.33,.8);
    for(const v of [.247,.493])A("pin","m",k*1.459,y,v,.041,.036,.041,.728,0,0,Math.PI/2);
   }
   A('sling','m',k*1.445,1.008,.497,.147,.201,.165,.793,0,Math.PI/2);
   B("m",k*1.467,1.096,.497,.091,.062,.047,.705);
  }
 }
 // Coping repairs and stone discharge spouts along the exterior, clear of the gate mouths.
 for(const E of edges18){
  if(!E.q||E.l<20)continue;
  const p=E.q(0,0),p1=E.q(1,0),phi=Math.atan2(p[1]-p1[1],p1[0]-p[0]);
  for(let t=9.4;t<E.l-4;t+=12.6+R()*6.3){
   if(E.g.some(g=>Math.abs(t-g.t)<8))continue;
   const [x,z]=E.q(t,0);
   const F=frame(x,z,phi,'堡墙排水',-1,103);
   F.box('s',0,6.792,1.443,.397,.197,.956,.822,.079);
   F.box('b',0,6.771,1.927,.235,.078,.022,.31);
   for(const k of [-1,1])F.box('s',k*.165,6.902,1.465,.069,.107,.862,.899,.079);
   for(let i=0;i<3;i++)F.box('b',.111*i-.12,6.472-.168*i,1.184+.1*i,.46-.082*i,.211,.053,.69+.194*R(),-.54);
  }
 }
}
