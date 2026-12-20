// Stone-lined roadside gutters with periodic crossing slabs, trees and small garden ridges.
// No change to the traversable width of a lane or the flood channel at the western barbican.
function earth49(frame,stats){
 const R=random32(41547);
 const route=streets24.find(s=>s.k==='south').p;
 const fields=[];
 for(let j=1;j<route.length-1;j++){
  const [x,z]=route[j-1],[u,v]=route[j];
  const len=Math.hypot(x-u,z-v),a=Math.atan2(u-x,v-z);
  const n=Math.ceil(len/.817),unit=len/n;
  for(let i=0;i<n;i++){
   const d=(i+.5)*unit;
   if(z+Math.cos(a)*d<32||z+Math.cos(a)*d>217)continue;
   const X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;
   const {box:B,add:A,world}=frame(X,Z,a,"南门街排水",-1,52);
   for(const side of [-1,1]){
    const t=side*2.674;
    B("s",t,.011,0,.264,.041,unit+.012,.32+.079*R());
    for(const k of [-1,1])B("s",t+k*.167,.033,0,.089,.087,unit-.016,.734+.209*R(),0,0,.072*k);
    if(i%6===3||i%6===4){
     for(let k=-1;k<=1;k++)B("s",t,.064,k*unit/3,.493,.07,unit/3-.013,.802+.17*R(),0,.013*(R()-.5));
    }else if(R()<.39){
     A("sphere","g",t,.044,unit*.212,.105,.061,.173,.551);
    }
    R();
   }
   stats.land++;
  }
 }
 // Reeds only along dry outer lips of the ditch, with irregular low clumps behind.
 for(const E of edges18){
  if(E.l<6)continue;
  for(let t=2;t<E.l-1;t+=2.1+R()*4.71){
   if(E.g.some(g=>Math.abs(g.t-t)<(g.title==='上西门'?38:11)))continue;
   const f=R()>.32, v=f?14.41:5.66;
   const [x,z]=E.q(t,v);
   const {add:A,beam:L}=frame(x,z,E.a,"壕沟岸草",-1,39);
   const season=R(),n=3+Math.floor(R()*6);
   for(let i=0;i<n;i++){
    const dx=(R()-.5)*2.07,dz=(R()-.5)*.521,top=.08+.218*R();
    const hue=season>.51?[.48,.54,.217]:[.575,.629,.286];
    A("taper","g",dx,.48*top-.011,dz,.037,top,.028,hue,.342*(R()-.5),R(),.782*(R()-.5));
   }
  }
  for(let t=5;t<E.l-4;t+=14.24+11*R()){
   if(E.g.some(g=>Math.abs(g.t-t)<45)||E.l<50)continue;
   const [x,z]=E.q(t,29+R()*16);
   const F=frame(x,z,E.a,"堡外树列与畦地",-1,146);
   const drift=R()*6.28;
   const hedge=random32(32213+fields.length*139);
   const grow=4.2+R()*2;
   // Low ridges taper into the field. Plants emerge through softened furrows.
   for(let i=0;i<6;i++){
    const D=grow+.7*hedge(),offset=.06*hedge(),u=.676*i;
    F.add('pin','g',u,-.037,offset,.407,D,.213,[.62,.504,.385],Math.PI/2,.033);
    for(let j=0;j<8;j++){
     const x=u+(hedge()-.5)*.125,v=D*((j+hedge()*.69)/8-.5);
     const h=.228+hedge()*.135;
     for(let k=0;k<2;k++)F.add('leaves','leaves',x,.47*h+.024,v,.44,h,1,[1.04,.891,.738],-.38,k*1.61+offset,.274*(hedge()-.5));
    }
   }
   const height=4.4+R()*3.26,stem=-1.522;
   const base=[stem,-.114,0],knot=[stem+.135*Math.cos(drift),.39*height,.095*Math.sin(drift)];
   const top=[stem+.168,height*.81,.12];
   F.beam('bark20',base,knot,.254,.82,'taper');
   F.beam('bark20',knot,top,.179,.88,'taper');
   for(let i=0;i<8;i++){
    const a=drift+i*2.399,step=(1.01+.52*hedge())*(i>5?.681:1.14);
    const anchor=knot.map((a,k)=>a+(top[k]-a)*.104*i);
    const fork=[stem+Math.sin(a)*step*.84,height*(.589+.048*i),Math.cos(a)*step*.827];
    F.beam('bark20',anchor,fork,.087,.815,'taper');
    for(let j=0;j<4;j++){
     const b=a+1.451*j+hedge()*.74,l=.31+.49*hedge();
     const tip=[fork[0]+Math.cos(b)*l,fork[1]+.12+.62*hedge(),fork[2]+Math.sin(b)*l];
     F.beam('bark20',fork,tip,.035,.779,'taper');
     for(let k=0;k<7;k++){
      const r=hedge()*6.28,o=.27+hedge()*.32;
      const color=.714+.361*hedge()+i*.021;
      F.add('leaves','leaves',tip[0]+Math.cos(r)*o,tip[1]+.74*(hedge()-.36),tip[2]+Math.sin(r)*o,.83+hedge()*.57,.91+hedge()*.48,1,[color*1.035,color*.947,color*.742],.43+2.124*hedge(),r,.37*hedge());
     }
    }
   }
   fields.push([x,z]);
  }
 }
 G.userData.ridges49=fields;
}
