// Hypothetical building campaigns and livelihoods within the footprint of each numbered plot.
function dwellings49(frame,stats){
 const trades={
  grain:["粮作","通风仓眼"],field:["田作","木耙"],wood:["木作","料板横托"],pots:["陶作","坛钵搁板"],cloth:["布匹","染布挑杆"],
  oil:["油坊","木箍油桶"],forge:["铁作","铁箍与吊环"],wang:["宅院","木槛窗"],westCourtyard:["宅院","墙下笼屉"],
  zhangHouse:["宅院","格心亮窗"],liHouse:["宅院","木槛窗"],changHouse:["宅院","院内晾杆"],caoHouse:["宅院","木槛窗"]
 };
 const reports=[];
 for(const g of homes34.gates){
  const {means,trade,age}=g.profile,R=random32(g.roll^0x3965fe8);
  const F=frame(g.X,g.Z,g.s<0?Math.PI:0,"院落",g.id,37);
  const {box:B,beam:L,add:A}=F;
  const face=g.south+.193,sign=g.gx>=0?-1:1;
  const half=g.width*.5,low=g.form.plinth;
  const mark=sign*(half-(.93+R()*1.05)),dy=.095+.011*R(),bay=g.form.span/2;
  const band=age===2?4:age+1, stain=.64+R()*.315;
  // Short stepped patches, reused headers mixed with freshly fired stretchers.
  let replaced=0;
  for(let j=0;j<band;j++){
   const n=1+Math.floor(2.8*R())+Math.floor(.58*(band-j));
   let start=mark-.142*n+.047*R()+.11*(j%2);
   for(let k=0;k<n;k++){
    const w=.212+.067*R();
    if(Math.abs(start+w/2)<half-.29&&Math.abs(start+w/2-g.gx)>bay+.16){
     const col=R()<.27?[1.19,.91,.748]:[stain+.191*R(),stain+.148*R(),stain+.122*R()];
     B("b",start+w/2,low+.165+j*dy,face+.012,w-.009,dy-.009,.044+.014*R(),col,0,0,(R()-.5)*.028);
     replaced++;
    }
    start+=w;
   }
  }
  const mant=means===2?"s":means===1?"b":"w";
  // Projecting header courses over the portal, removable iron pintles and repair straps.
  for(const v of [-1,1]){
   const u=g.gx+v*(g.opening/2+.121);
   if(means!==0)B(mant,u,.43,face+.066,.224,.718,.147,stain);
   for(let j=0;j<=means;j++)B(mant,u,.16+j*.267,face+.091,.253-j*.012,.065,.147,stain+.126*j);
   const y=g.form.height-.24;
   if(g.form.tiled||means>0){
    B('w',u,y-.051,face+.179,.161,.11,.445,stain);
    L('w',[u,y-.455,face+.02],[u,y-.117,face+.326],.09,.84);
    B("w",u,y-.083,face+.383,.108,.071,.073,.6);
   }
   if(age){
    B("m",u,.922+v*.053,face+.084,.207,.047,.045,.675);
    for(const f of [-1,1])A("pin","m",u+.068*f,.922+v*.053,face+.114,.028,.026,.028,.84,Math.PI/2);
   }
  }
  const lower=g.gx*sign+bay+.156;
  const upper=g.bay?(g.bay.x-g.X)*g.s*sign-g.bay.width*.5-.17:half-.823;
  const x=sign*(lower*.52+upper*.48),z=g.south-.184,h=1.347+.174*R();
  const w=Math.min(1.14+.32*R(),upper-lower-.264);
  if(w<.93)throw Error('Working bay clearance '+g.id+' '+w);
  const rack=()=>{B("w",x,h-.085,z-.143,w+.066,.068,.322,stain);for(const k of [-1,1])L("w",[x+k*w*.36,h-.319,z],[x+k*w*.36,h-.108,z-.218],.06,.76)};
  if(!['grain','wang','westCourtyard','zhangHouse','liHouse','caoHouse'].includes(trade)){
   for(const k of [-1,1])B('w',x+k*.36*w,h-.156,z,.093,.418,.088,stain);
  }
  let detail=trades[trade]?.[1]||"木格与托架";
  if(trade==="wood"){
   rack();
   for(let i=0;i<4;i++)B("w",x+.08*(R()-.5),h-.021+.068*i,z-.115,w-.232*R(),.064,.192,1.12-.49*R());
  }else if(trade==="pots"||trade==="oil"){
   rack();
   for(let j=-1;j<=1;j++){
    const m=j?"b":"p",p=x+.31*j,y=h+.067,size=.162+.069*R();
    A("taper",m,p,y,z-.162,size,.241,size,[.54,.41,.32],Math.PI);
    A("pin",trade==="oil"?"m":m,p,y+.124,z-.162,size*1.03,.028,size*1.03,.582);
    if(trade==='oil')A('pin','m',p,y-.064,z-.162,size*.81,.019,size*.81,.788);
   }
  }else if(trade==='field'){
   for(const k of [-1,1])B('m',x+.366*k,h,z-.06,.063,.111,.16,.74);
   B("w",x,h+.096,z-.11,w+.21,.066,.079,.847);
   B("w",x-w*.363,h+.088,z-.115,.083,.733,.068,.88);
   for(let j=-3;j<=3;j++)B("w",x-w*.363-.101,h+.096+.106*j,z-.12,.184,.038,.045,.712,0,0,.12);
  }else if(trade==='cloth'||trade==='changHouse'){
   for(const k of [-1,1])B('w',x+.5*w*k,h+.386,z-.081,.063,.111,.212,.74);
   L('w',[x-w*.5-.11,h+.421,z-.173],[x+w*.5+.11,h+.421,z-.173],.046,1.08,'pin');
   for(let j=-1;j<=1;j++){
    const len=.615+.25*R();
    B('f',x+.316*j,h+.423-.5*len,z-.189,.284,len,.025,j===0?[.281,.417,.502]:[.76,.585,.416],0,0,.018*j);
   }
  }else if(trade==='forge'){
   B('w',x,h,z-.091,w+.16,.096,.185,.76);
   for(let j=-2;j<=2;j++)A('sling','m',x+.221*j,h-.202,z-.112,.195,.369,.257,.88);
  }else{
   const X=x;
   if(trade==='grain'){
    for(let j=-1;j<=1;j++){
     const a=X+.282*j;
     B('b',a,1.065,face+.026,.248,.277,.063,.889);
     for(let k=-1;k<=1;k++)B('b',a+.062*k,1.083,face+.064,.033,.132,.02,.201);
    }
   }else{
    B("w",x,h,z-.017,1.266,.711,.057,.398);
    for(let j=-4;j<=4;j++)B("w",x+.151*j,h,z-.071,.037,.708,.052,stain);
    for(let j=-1;j<=1;j++)B("w",x,h+.336*j,z-.071,1.327,.058,.054,stain);
    detail="墙内木格";
   }
  }
  // Different sections of the weather edge use replacement pan tiles.
  const roof=g.roofs.find(r=>!r.dir&&!r.ear);
  let patched=0;
  if(roof){
   const sl=roof.slopes?.find(v=>v.k===1),len=sl?.len||roof.len;
   const t=Math.atan2(roof.rise,len),x0=(R()-.5)*(roof.w-3.1);
   const total=age===2?6+Math.floor(R()*4):age===1?4:2;
   for(let j=0;j<total;j++){
    const dz=(j%3)*.284,u=x0+Math.floor(j/3)*.231,v=len-dz-.156;
    A('cap','t',u,roof.H+(len-v)*Math.tan(t)+.116/Math.cos(t),roof.z+v,.144,.302,.317,1.03+.29*R(),t);
    patched++;
   }
  }
  const history={id:g.id+1,exterior:entrance49(F,g),period:["近年新修","沿用旧构","早年旧构"][age],work:trades[trade]?.[0]||"居住",use:detail,
   alteration:["新砌墙脚","补砌墙灰、收紧门枋","旧砖嵌补、门枋加固、换瓦"][age],replaced,patched,mark:+mark.toFixed(3),fixture:+x.toFixed(3),width:+w.toFixed(3),means,age,trade};
  g.history49=history;reports.push(history);stats.repairs+=replaced;
 }
 G.userData.households49=reports;
}

// Small joinery above the door, and repairs on the outside face. Avoid the door plane.
function entrance49(F,g){
 const {box:B,add:A}=F;
 const {trade,means,age}=g.profile;
 const {front,height,opening,span,plinth}=g.form;
 const R=random32(g.roll^0x17da4cc);
 const side=g.gx>0?-1:1, x=g.gx,z=g.south,a=opening*.5;
 const marks=[];
 const brown=age===2?[.69,.56,.44]:age===1?[.93,.811,.68]:[1.174,.97,.744];
 const grey=.755+.19*R();
 const weather=age===2?[.67,.635,.578]:[.991,.939,.822];
 const room=height-2.636;
 // A panel of pierced brick or timber under the eaves. Leave documentary inscriptions blank.
 if(room>.32){
  const h=Math.min(.38,room-.13),y=2.594+h*.5,w=opening*(.68+R()*.288);
  if((age===0&&means>0)||(front===5&&age!==2)){
   const m=front===2?'b':'w';
   B(m,x,y,z+.269,w,.86*h,.153,.672);
   B(m,x,y,z+.349,w+.083,h+.073,.092,weather);
   B('b',x,y,z+.397,w-.057,h-.022,.027,.167);
   for(const k of [-1,1])B(m,x,y+k*(h-.021)*.5,z+.423,w+.118,.037,.07,1.073);
   const pieces=Math.max(4,Math.round(w/.192));
   for(let i=0;i<pieces;i++){
    const u=x+(i-(pieces-1)/2)*(w-.07)/pieces;
    B(m,u,y,z+.426,.037,h,.042,1.054);
    if(i%2===1&&means>0)B(m,u,y,z+.432,.061,h*.616,.051,.783,0,0,.43);
   }
   marks.push('门楣透格');
  }else if(means===2||front===3||front===1){
   const len=Math.min(opening+.249,w+.339);
   B('w',x,y,z+.31,len,h+.034,.206,age===2?.52:.74);
   for(const k of [-1,1]){
    B('w',x,y+k*.468*h,z+.426,len+.109,.034,.071,brown);
    B('w',x+k*(len-.038)*.5,y,z+.421,.043,h,.053,1.176);
   }
   for(const k of [-1,1])B('w',x+k*.242*len,y,z+.423,.034,h,.049,brown);
   marks.push('分扇木额');
  }
 }
 // Timber pins and bands are attached outside the masonry of the jamb.
 const thick=front===2?.401:front===1||front===3?.379:.334;
 const pins=means===2&&age===0?4:2;
 const shift=front===2?.294:.351;
 B('w',x,2.465,z+shift,opening+.096,.147,.226,brown);
 for(let j=0;j<pins;j++){
  const u=x+opening*((j+.5)/pins-.5)*.887;
  A('pin','w',u,2.465,z+shift+.153,.132,.141,.128,1.15,Math.PI/2);
  A('pin','w',u,2.465,z+shift+.222,.089,.014,.089,.646,Math.PI/2);
 }
 if(age===2){
  for(const k of [-1,1]){
   const y=.844+.286*R();
   const u=x+k*(a+.119);
   B('m',u,y,z+thick,.239,.058,.037,.89);
   for(const p of [-1,1])A('pin','m',u+p*.079,y,z+thick+.021,.033,.033,.033,1.28,Math.PI/2);
  }
  marks.push('旧门铁箍');
 }
 const rail=side*(span*.5+.569+R()*.264);
 const X=x+rail, H=Math.min(g.wallHeight-.48,1.826+.271*R());
 const clear=Math.min(g.width/2-Math.abs(X)-.525,Math.abs(rail)-span*.5-.059);
 const win=trade==='cloth'||trade==='pots'||trade==='wood'||(means===2&&trade==='field'&&R()<.5);
 if(win&&clear>.348&&H>1.655&&front!==6){
  const u=Math.min(.541+R()*.336,clear*1.83),h=.354+.143*R();
  const stone=trade==='pots'||(trade==='cloth'&&age===0);
  const m=stone?'s':'w';
  B('b',X,H,z+.199,u+.011,h+.011,.045,.114);
  for(const k of [-1,1]){
   B(m,X+k*u*.5,H,z+.233,.071,h+.072,.095,grey);
   B(m,X,H+k*h*.5,z+.238,u+.133,.064,.109,grey);
  }
  B(stone?'b':'w',X,H+h*.5+.062,z+.244,u+.211,.061,.194,1.082,.091);
  if(stone){
   for(let k=-1;k<=1;k++)B('s',X+k*.273*u,H,z+.256,.037,h-.045,.064,.999);
   B('s',X,H,z+.255,u-.019,.038,.062,grey);
   marks.push('方格气眼');
  }else{
   for(let k=-1;k<=1;k++)B('w',X,H+k*.276*h,z+.256,u-.045,.216*h,.073,brown,.49);
   marks.push('木片风窗');
  }
 }
 // Selectively face a short stretch of the plinth. Course lengths adapt to the available wall.
 const end=side>0?g.width*.5-x:g.width*.5+x,begin=span*.5+.105;
 if(end>begin+.88){
  const n=Math.min((age===2?5:age===1?3:2)+means,Math.floor((end-begin-.24)/.428));
  const size=.36+.06*R(),rise=Math.min(.286,plinth*.69);
  for(let j=0;j<n;j++){
   const u=x+side*(begin+(j+.5)*size),H=rise*(.79+.27*R());
   B(means===2?'s':'b',u,H*.5,z+.213,size-.009,H,.094,.56+R()*.43,0,0,(R()-.5)*.038);
  }
  if(age===2||means===2)marks.push('墙脚护石');
 }
 if((trade==='field'||trade==='grain'||trade==='wood')&&clear>.375){
  const p=x+side*(span*.5+.315);
  B('s',p,.709,z+.23,.267,.293,.12,grey);
  B('m',p,.704,z+.305,.088,.101,.113,.635);
  A('sling','m',p,.637,z+.389,.163,.198,.206,.884,-.098);
  marks.push('拴牲口环');
 }
 // Projecting sill stones do not narrow the opening or extend beyond the threshold.
 for(const k of [-1,1]){
  const p=x+k*(a+.124);
  if(means>0&&front!==0){
   const w=.193+.044*R();
   B('s',p,.137,z+.442,w,.281,.209,grey);
   B('s',p,.291,z+.457,w+.017,.051,.177,weather);
   if(means===2)B('s',p,.352,z+.449,w-.033,.09,.124,1.053);
  }
 }
 return [pins===4?'四枚门簪':'两枚门簪',...marks].join('、');
}
