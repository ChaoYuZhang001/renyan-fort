// Indicative work at the house front. Keep the threshold clear and reserve
// the front of every window for a narrow band of housekeeping tools.
function housework45(g,batch,v,quad){
  const hall=g.roofs.find(q=>!q.dir&&!q.ear),door=g.roomDoors?.find(q=>q.kind==="main");
  if(!hall||!door||hall.w<7.05)return;
  const {trade,means}=g.profile;
  const {front}=g,r=random32(g.roll^0x35149e6);
  const side=g.roll%2===0?1:-1, fine=quality.name!=="low";
  const farm=trade==="grain"||trade==="field",threshold=door.x;
  const turn=Math.PI*2;
  function ring(m,x,z,profile,N,tint,flatten=1,leanX=0,leanZ=0){
    const t=batch(m),off=r();
    let last;
    for(const [h,rad,shade=1] of profile){
      const next=t.p.length/3;
      for(let i=0;i<=N;i++){
        const u=i/N,a=turn*u,bend=rad*(1+.013*Math.sin(3*a+off*4)+.01*Math.sin(7*a+h));
        v(t,x+Math.cos(a)*bend+h*leanX,h,z+Math.sin(a)*bend*flatten+h*leanZ,
          off+u*.46,h*.79,shade*tint);
        if(last!=null&&i)quad(t,last+i-1,next+i-1,next+i,last+i);
      }
      last=next;
    }
  }
  function jar(x,z,h,w,red){
    const section=[[0,.62,.37],[.044,.65,.52],[.077,.69,.88],[.24,.82],[.44,.94],
      [.66,1],[.742,.992],[.825,.943],[.899,.861],[.94,.793],[.95,.795],
      [.96,.846],[.98,.852],[1,.825],[1,.743,.8],[.973,.732,.49],
      [.94,.733,.34],[.817,.866,.26],[.692,.89,.19],[.117,.568,.11],[.109,.001,.12]];
    ring(red?"kilnRed23":"kilnBlack23",x,z,section.map(([y,u,c])=>[y*h,w*u,c]),fine?28:14,.89+r()*.22);
    if(r()<.51){
      ring("raw23",x,z,[[h-.006,.001,.64],[h-.004,w*.896],[h+.027,w*.893],[h+.031,.001]],fine?24:12,.85);
      ring("raw23",x,z,[[h+.03,.034],[h+.077,.036],[h+.082,.001]],8,.9);
    }
  }
  function broom(x,z){
    const dx=.126*side,dz=-.175;
    ring("raw23",x,z,[[.276,.021],[.39,.017],[1.223,.016],[1.252,.014],[1.254,.001]],9,1.14,1,dx,dz);
    const t=batch("reed");
    const count=fine?61:23;
    for(let i=0;i<count;i++){
      const q=i/(count-1)-.5,d=(r()-.5)*.051,tone=.56+.65*r(),h=.008+.04*r()+.028*q*q;
      const start=t.p.length/3;
      for(const [height,span] of [[h,.38],[.195,.217],[.282,.119],[.365+.035*r(),.048]]){
        for(const k of [-1,1])v(t,x+height*dx+span*q+k*.009,height,z+height*dz+d,.34+q+k*.015,height*1.37,tone*(.6+height));
      }
      for(let j=start;j<start+6;j+=2)quad(t,j,j+1,j+3,j+2);
    }
    for(const [h,w] of [[.238,.092],[.291,.069],[.34,.056]])ring("raw23",x,z,[[h,w],[h+.015,w-.006]],13,.462,.41,dx,dz);
  }
  function hang(x,z){
    const y=hall.H-.186,height=y-.18-r()*.19,rows=3+Math.floor(r()*4);
    ring("raw23",x,z,[[height-rows*.108,.009],[y,.008]],6,1.15);
    for(let j=0;j<rows;j++)for(let i=0;i<3;i++){
      const a=(i+j*.5)*turn/3+r()*.19,b=.04+.038*r();
      const ca=Math.cos(a),sa=Math.sin(a),top=height-j*.108-.04*r();
      const length=.175+.077*r(),w=.031+r()*.008;
      const shape=[[0,.17,.65],[.19,.68,.94],[.55,.91],[.81,1],[.92,.896],[1,.42,.91]];
      const dx=-ca*b/length,dz=-sa*b/length;
      ring("grain",x-top*dx,z-top*dz,shape.map(([h,k,c])=>[top-(1-h)*length,w*k,c]),fine?10:5,.86+r()*.28,1,dx,dz);
      const t=batch("reed");
      for(let m=0;m<3;m++){
        const h=top+.093*r()+.073,u=x+.133*ca+.03*(r()-.5),p=z+.124*sa;
        const k=v(t,x,top-.023,z,.28,.38,.93);
        v(t,x+.057*ca-.025*sa,top+.024,z+.057*sa+.025*ca,.77,.48,1.21);
        v(t,u,h,p,.78,.84,1.08);
        v(t,x+.058*ca+.024*sa,top+.033,z+.058*sa-.024*ca,.23,.53,1.17);
        quad(t,k,k+1,k+2,k+3);
      }
    }
  }
  const room=sign=>hall.w*.5-sign*threshold-1;
  if(room(side)>1.58){
    const at=threshold+side*Math.min(room(side)-.268,2.57+.53*r());
    if(farm||trade==="pots"||r()<.38)jar(at,front+.306,.524+.17*r(),.204+.058*r(),trade==="pots"||r()<.32);
    if(trade==="pots"&&room(side)>2.57){
      jar(at-side*.487,front+.25,.39,.159,false);
      jar(at-side*.853,front+.197,.248,.093,true);
    }
    if(farm&&r()<.88){
      const n=Math.round((hall.w-.47)/.356);
      const cx=Math.round((at/(hall.w-.47)+.5)*n);
      hang((cx/n-.5)*(hall.w-.47),front+.286);
      if(r()<.53)hang(((cx-side)/n-.5)*(hall.w-.47),front+.276);
    }
  }
  if(room(-side)>1.6&&(farm||r()<.6))broom(threshold-side*(1.83+.34*r()),front+.249);
  finishHall45(g,hall,door,batch,v,quad);
}

// Removable screens and shutters sit outside the existing window openings.
function finishHall45(g,hall,door,batch,v,quad){
  const {age,means,trade}=g.profile;
  const R=random32(g.roll^0x374251),front=g.front;
  const wood=means===2?"post23":age===2?"boards":"raw23";
  const w=hall.w-.324,half=w*.5,middle=door.x;
  const match=(g.roll>>6)%6,reedSide=R()>.5?1:-1;
  function timber(x,y,z,width,height,depth,m=wood,c=1,rot=0){
    const t=batch(m),co=Math.cos(rot),si=Math.sin(rot),o=R()*.93;
    for(let k=0;k<3;k++)for(const s of [-1,1]){
      const n=t.p.length/3;
      for(const [u,b] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){
        const p=[0,0,0];p[k]=s*.5;p[(k+1)%3]=u;p[(k+2)%3]=b;
        const l=p[0]*width,h=p[1]*height,d=p[2]*depth;
        v(t,x+l*co-h*si,y+l*si+h*co,front+z+d,o+(width>height?h:l)*1.84+d,
          .58*(width>height?l:h)+o,c*(k===1?s>0?1.12:.56:.92),.998);
      }
      quad(t,n,n+1,n+2,n+3,s<0);
    }
  }
  function shade(x,sz,rise,top){
    const t=batch("reed"),n=Math.ceil(rise/.019),steps=quality.name==="low"?5:11;
    for(let i=0;i<n;i++){
      const off=i*rise/n,dy=rise/n,color=.77+R()*.31,bias=(R()-.5)*.015;
      for(let j=0;j<=steps;j++){
        const a=j/steps-.5;
        for(const b of [0,.56,1]){
          const Y=top-off-b*dy+.038*a-.017*Math.cos(5*a);
          const Z=front+.151+.009*Math.sin(a*15+off*3)+off*.044+(b===.56?.006:0);
          const q=v(t,x+sz*a+bias,Y,Z,a+.5,Y,color*(b===.56?1.11:.84));
          if(j&&b)quad(t,q-4,q-1,q,q-3,true);
        }
      }
    }
    timber(x,top+.04,.117,sz+.183,.063,.112,"raw23",.86);
    timber(x,top-rise-.018,.168+rise*.044,sz+.029,.054,.042,"boards",.824,.038/sz);
    for(const k of [-.44,-.25,.25,.44])for(let j=0;j<4;j++)
      timber(x+k*sz,top-rise*(j+.5)/4,.172+rise*(j+.5)*.011,.009,rise/4+.009,.01,"raw23",.57);
  }
  for(const {x,sign,span,sill,height,j,step} of g.facade?.windows||[]){
    const head=sill+height;
    if(span<1.36)continue;
    if(means===2){
      const cols=5+g.roll%3,cell=(span-.12)/cols;
      for(let i=0;i<cols;i++){
        const a=x+cell*(i+.5-cols*.5);
        for(const dx of [-1,1])for(const dy of [-1,1])
          timber(a+dx*.25*cell,sill+.258+dy*.119,.072,Math.hypot(cell*.5,.238)+.015,.031,.039,
            "post23",.96,-dx*dy*Math.atan2(.238,.5*cell));
      }
      timber(x,sill+.515,.061,span+.073,.068,.08);
      timber(x,head+.284,.073,span+.334,.229,.148,"boards",.84);
      timber(x,head+.291,.158,span+.115,.139,.035,"post23",1.19);
      timber(x,head+.443,.087,span+.453,.092,.227,"head",1.086);
      for(const k of [-1,1])timber(x+k*(span*.5+.128),1.27,.101,.119,2.32,.137,"post23",.857);
    }
    const useMat=trade==="cloth"||match===1||match===3||means===2;
    if(useMat&&(sign===reedSide||means===2&&age===0)){
      shade(x,span+.123,.3+.708*R(),head+.086);
    }else if(match===2||match===4||age===2&&sign<0){
      const count=2+Math.floor(R()*3),cw=Math.min(.219,.386*span/count);
      const at=x+sign*(span*.5-cw*count*.5);
      for(let i=0;i<count;i++)timber(at+(i+.5-.5*count)*cw,sill+height*.5,.065,cw-.006,height-.11,.045,i===0&&age===2?"raw23":"boards",.66+.38*R());
      for(const y of [sill+.191,head-.191])timber(at,y,.097,cw*count-.014,.066,.042,"raw23",.852);
    }
    if(step-span>1.25&&(age===2||trade==="wood"&&age!==0)){
      const t=batch(age===2?"lime":"ochre");
      const cx=x-sign*(span*.5+.38),cy=1.38+.58*R(),a=.19+.099*R(),b=.26+.327*R();
      const cent=v(t,cx,cy,front+.011,.5,.5,.85);
      for(let j=0;j<=32;j++){
        const u=j/32*Math.PI*2,scl=.79+.21*R();
        const dx=Math.cos(u)*a*scl,dy=Math.sin(u)*b*scl;
        const k=v(t,cx+dx,cy+dy,front+.014,.5+dx,.5+dy,.79+R()*.12);
        if(j)t.index.push(cent,k-1,k);
      }
    }
    if(trade==="cloth"&&sign!==reedSide&&j===0){
      const count=2+means,t=batch(age===0?"greenPrint23":"indigo24"),top=2.73;
      timber(x,top,.268,span+.46,.045,.052,"raw23",.79);
      for(const k of [-1,1])timber(x+k*(span*.5+.185),top-.039,.125,.082,.072,.36);
      for(let n=0;n<count;n++){
        const ox=x+(n+.5-count*.5)*span/count,width=.86*span/count;
        const a=n===1?batch("cotton"):n===2?batch("claret"):t,len=.84+R()*.93;
        for(let j=0;j<=12;j++)for(let i=0;i<=18;i++){
          const u=i/18,h=j/12,wave=Math.sin(u*21.2+h*.67+n);
          const k=v(a,ox+width*(u-.5)+.016*h*wave,top+.014-len*h+.019*h*wave,
            front+.287+.043*wave+.032*Math.cos(u*9.2-h*3.89),u,h*len,1.06+.15*wave);
          if(i&&j)quad(a,k-20,k-19,k,k-1,true);
        }
      }
    }
  }
  if(!g.design?.porch&&(means===2||trade==="wood")){
    const breadth=means===2?2.94:2.49;
    timber(middle,2.934,.141,breadth,.155,.231,wood,.826);
    timber(middle,3.052,.196,breadth+.21,.091,.362,"boards",.952);
    for(const k of [-1,1]){
      const x=middle+k*(breadth*.5-.216);
      timber(x,1.56,.178,.154,2.645,.15,wood,.947);
      timber(x,.154,.176,.245,.281,.251,"step",1.17);
      timber(x-k*.17,2.648,.181,.598,.092,.134,wood,1.04,-k*.782);
    }
  }
}
