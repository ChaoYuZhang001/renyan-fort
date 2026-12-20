// Period-compatible construction choices. These describe model geometry,
 // never a specific household. The independent stream cannot move a plot.
function gateForm45(roll,role,profile,W,wall,plain,tiled) {
  const {age,means,trade}=profile;
  const pick=random32((Math.imul(roll,0x45d9f3b)^0x49107ab3)>>>0);
  const front=role ? 6 : (roll>>>7)%6;
  const cart=trade==="grain"||trade==="wood"||trade==="field";
  const opening=role ? 1.906 : clamp(1.56+(cart?.119:.034)+.087*means+.17*pick()+
    (W-16)*.014+(front===1?.122:front===0?-.073:0),1.56,2.076);
  const height=role?Math.max(wall+.25,2.827):
    Math.max(wall+.092,2.657)+[.022,.016,.112,.19,.046,.127][front]+.062*means+.086*pick();
  const overhang=role?.697:[.491,.902,.624,.778,.535,.746][front]+.112*pick()+means*.042;
  const shoulder=(front===2?.345:front===4?.17:.064)+.096*pick();
  const span=opening+.702+shoulder*1.65+means*.107;
  const stone=front===3||means===2?"dressed23":front===4?"head":"step";
  const pale=front===1||front===5;
  const finish=role?"masonry":front===2?"old":front===4?"masonry":pale?"lime":front===0?"loess":"ochre";
  return {front,opening,height,span,overhang,shoulder,stone,finish,
    plinth:role?.725:[.365,.607,.809,.521,.978,.449][front]+.079*pick(),
    lintel:means===2?"darkred23":age===2?"dull24":front%2?"walnut":"raw23",
    tilt:plain?.112+.163*pick():.256+.186*pick(),tiled,plain,
    title:["窄檐土墙门","深檐木门","砖垛院门","木挑檐院门","高砖脚院门","灰抹门面","样院门楼"][front]};
}

// The stone base, pediment and masonry shoulders belong to the distant model.
// Pilasters flare away from the existing opening. Nothing below the lintel
// projects into the door swing.
function faceGate45(g,P,B) {
  const {front,opening,height,span,overhang,shoulder,stone,lintel,finish}=g.form;
  const {age,means}=g.profile, gx=g.gx, z=g.south, brown=g.wood;
  const rand=random32(g.roll^0x5a61cc4d), a=opening*.5;
  const fac=.955-.069*age;
  const box=(m,x,y,v,w,h,d,c=1)=>B(m,gx+x,y,z+v,w,h,d,c,false);
  const trim=(m,x,y,v,w,h,d,c=1)=>B(m,gx+x,y,z+v,w,h,d,c,true);
  const brick=front===2||front===4||means===2;
  const jamb=front===1?.342:front===3?.369:brick?.51:.411;
  const level=front===4?.692:front===2?.52:front===0?.253:.381;
  for(const k of [-1,1]){
    const p=k*(a+jamb*.5-.102);
    const t=front===2?.774:front===1?.53:.652;
    box(brick?"old":finish,p,(height+level)*.5,0,jamb,height-level,t,fac);
    box(stone,p,level*.5,.021,jamb+.062,level,t+.108,.842);
    trim(stone,p,level+.039,.033,jamb+.091,.083,t+.116,1.073);
    trim(lintel,k*(a-.12),1.299,.098,.141,2.456,.196,.89);
    if(front===1||front===3){
      box(lintel,k*(a+.109),1.407,.263,.203,2.185,.226,1.042);
      trim(stone,k*(a+.109),.241,.284,.264,.481,.294,.873);
      trim("head",k*(a+.109),.456,.284,.272,.066,.296,.933);
    }
    if(brick||front===5){
      for(let j=0;j<(front===2?4:2);j++) {
        const wide=j*.067;
        trim(j%2?"head":"old",p,height-.177+.073*j,.055+j*.027,jamb+.058+wide,.076,t+.137+wide,1.046);
      }
    }
    if(front===2||front===5) {
      const w=shoulder+.119;
      const pos=k*(Math.abs(p)+jamb*.5+w*.5);
      const y=height-(front===2?.271:.382);
      box(front===2?"old":"lime",pos,y*.5,.028,w,y,.467,.968);
      trim("head",pos,y,.046,w+.036,.095,.514,1.044);
    }
  }
  const top=height-2.55;
  box(lintel,0,2.465,.044,opening+.413,.212,.399,.938);
  box(brick?"old":finish,0,2.55+top*.5,-.012,opening+.185,top+.017,.476,.952);
  if(front===1||front===3||front===5||front===6){
    trim(lintel,0,2.572,.288,opening+.45,.125,.16,fac);
    for(const k of [-1,1])trim("ash23",k*opening*.286,2.491,.27,.127,.122,.241,.839);
    if(front===3||front===6) {
      trim("post23",0,height-.103,.339,span-.241,.161,.219,.886);
      trim("raw23",0,height-.203,.334,span-.51,.061,.144,.86);
    }
  }
  if(front===0||front===4){
    trim("post23",0,2.427,.276,opening+.36,.138,.119,.821);
    trim("raw23",0,2.556,.259,opening+.197,.068,.112,.89);
  }
  box(stone,0,.023,.15,opening+.153,.114,.633,.823);
  if(g.role)return;
  const n=Math.max(5,Math.round((span-.164)/(.279+rand()*.047)));
  const pitch=g.form.tilt, l=overhang-.055;
  const shed=g.form.plain;
  const rise=Math.tan(pitch)*overhang;
  const tip=height+(shed?2*rise:0);
  trim(lintel,0,tip-.049,l,span+.03,.124,.11,.78);
  trim("raw23",0,tip-.119,l-.04,span-.057,.045,.103,.901);
  for(let k=0;k<=n;k++){
    const X=(k/n-.5)*(span-.151), len=overhang+.185;
    const slope=shed?-pitch:pitch;
    P(k%5===2?"raw23":brown,gx+X,height-.053+(shed?rise:rise*.5)-(l-len*.5-(shed?0:.5*overhang))*Math.tan(slope),
      z+l-len*.5,.08+.052*rand(),.114,len/Math.cos(pitch),0,fac*(.74+.29*rand()),1,slope,true);
  }
  if(shed){
    trim(brown,0,height+rise*.94,.305,span-.289,.118+rise*1.46,.093,.908);
    if(front===2||front===4)trim("head",0,tip+.156,l+.012,span+.133,.144,.284,.811);
  }
  for(const k of [-1,1]){
    const x=k*(a+.092);
    if(front===1||front===3||overhang>.776){
      const dy=.39+(shed?rise:.038),dz=l-.344;
      const y=tip-.144-(shed?rise*.487:0);
      trim(lintel,x,y,l-.091,.151,.125,.499,.756);
      if(dz>.035)P(lintel,gx+x,y-dy*.5,z+.31+dz*.5,.095,.104,Math.hypot(dy,dz),0,.972,1,-Math.atan2(dy,dz),true);
    }
    if(brick||front===5) {
      const w=.112;
      P("head",gx+k*(span*.5-.041),height+.147+(shed?rise:.5*rise),z+(shed?0:overhang*.5),w,.117,
        (shed?2:1)*overhang/Math.cos(pitch)+.077,0,.959,0,shed?-pitch:pitch,true);
    }
  }
}
