// Recessed masonry, tie plates and drip stones along the south market street.
function street49(frame,stats){
 const R=random32(387201);
 const front=homes34.all.filter(q=>q.kind==='street'&&q.z>31&&q.z<223&&Math.abs(q.x+.05*q.z)<12&&Math.abs(Math.cos(q.a))<.24);
 for(const q of front){
  const {box:B,beam:L,add:A}=frame(q.x,q.z,q.a,'南门街',-1,68);
  const z=q.d*.5,half=q.w*.5,end=q.h-.174;
  const n=Math.max(2,Math.round(q.w/3.16));
  const wood=q.id%3===1?"beam":q.id%3===2?"post23":"pine";
  const shade=.727+R()*.271;
  for(const k of [-1,1]){
   const x=k*(half-.27);
   B('s',x,.274,z+.071,.39,.512,.175,.794);
   B(wood,x,(q.h+.449)*.5,z+.046,.126,q.h-.559,.182,shade);
   B(wood,x,end-.054,z+.318,.123,.155,.741,.935);
   L(wood,[x,end-.612,z+.069],[x,end-.096,z+.514],.107,shade);
   for(let j=0;j<5;j++){
    B('s',x+.031*k,.277+.095*j,z+.151,.264-.024*j,.074,.059,.73+R()*.22);
   }
  }
  const bays=Math.floor((q.w-.399)/.231),step=(q.w-.399)/bays;
  for(let j=0;j<bays;j++){
   const x=step*(j+.5-bays*.5);
   B('w',x,q.h-.117,z+.359,.084,.109,.654,.705+R()*.303,.026);
   B('w',x,q.h-.113,z+.696,.076,.094,.029,.742);
   if(j%2===0)A('pin','m',x,q.h-.11,z+.713,.017,.014,.017,.76,Math.PI/2);
  }
  for(let j=0;j<n;j++){
   const x=(j+.5-n*.5)*(q.w-.8)/n;
   if(Math.abs(x-q.u)<q.W/2+.955)continue;
   const top=Math.min(2.69,q.h-.409);
   for(const k of [-1,1]){
    B('w',x+k*.728,top,z+.286,.043,.088,.596,shade);
    L('m',[x+k*.728,top-.191,z+.064],[x+k*.728,top,z+.467],.033,.48);
   }
   B(wood,x,top,z+.536,1.602,.079,.076,.867);
   const drop=.177+R()*.349;
   const fiber=q.id%4===1?[.464,.558,.59]:[.892,.679,.366];
   for(let k=0;k<Math.round(drop/.031);k++)B('f',x,top-.037-.031*k,z+.539,1.449,.028,.027,fiber);
   for(const k of [-1,1])B('w',x+.592*k,top-drop*.5,z+.557,.012,drop,.012,.5);
   stats.shutters++;
  }
  for(let k of [-1,1]){
   const x=q.u+(q.W*.5+.192)*k;
   B('m',x,.742,z+.091,.185,.046,.076,.747);
   A('sling','m',x,.642,z+.141,.117,.192,.114,.911);
   for(let i=0;i<4;i++)B('b',x+k*.07,.209+.104*i,z+.06,.318-.022*i,.099,.056,.79+.24*R());
  }
  for(let j=0;j<6;j++)B('s',q.u+(.321*j-.803),.049+R()*.005,z+.608,.31,.086,.473,.791+.235*R(),0,.022*(R()-.5));
  stats.stalls++;
 }
 // Repoint the conspicuous rising damp band and key the quoins into alternate courses.
 for(let j=0;j<4;j++){
  const {box:B,add:A}=frame(0,0,j*Math.PI/2,"市楼十字街",-1,55);
  for(const k of [-1,1]){
   for(let row=0;row<32;row++){
    if(j===2&&k>0&&row>6)continue;
    const span=row%2?.264:.492;
    B('b',k*(4.399-span*.5),.389+.1048*row,4.405,span-.008,.098,.021+.007*R(),.773+.294*R());
    if(row<7&&row>1){
     const ext=row%2?.566:.692;
     for(let i=0;i<2;i++)B('b',k*(4.42-ext-.3*i),.389+.1048*row,4.405,.292,.097,.019,.74+.271*R());
    }
   }
   for(let i=0;i<10;i++){
    const u=k*(2.001+i*.235);
    if(j===2&&k===1&&u>2.64)continue;
    B("s",u,.038+R()*.015,4.643,.226,.086,.288,.738+.256*R(),0,.039*(R()-.5));
   }
   const x=k*1.752;
   for(let n=0;n<3;n++)A('pin','m',x,.534+.452*n,4.497,.037,.015,.037,.586,Math.PI/2);
  }
 }
 for(const k of [-1,1]){
  const {box:B,beam:L,add:A}=frame(k*4.2,13.795,-k*Math.PI*.5,k<0?'布铺':'粮杂铺',-1,37);
  const wood=k<0?'walnut':'raw23';
  for(const z of [10.235,12.63,14.94,17.35]){
   const u=k*(z-13.795);
   for(let j=0;j<4;j++){
    B(wood,u,.451+.52*j,.103,.092,.114,.08,.72+R()*.21);
    A("pin","m",u,.451+.52*j,.148,.031,.047,.031,.68,Math.PI/2);
   }
   B(wood,u,2.882,.081,.128,.174,.943,.827);
   L(wood,[u,2.47,-.186],[u,2.828,.383],.114,.82);
   B('w',u,2.854,.557,.066,.074,.057,.986);
   stats.braces++;
  }
  const yard=frame(k*12.25,23.145,0,k<0?'西院':'东院',-1,39);
  for(const sign of [-1,1])for(const step of [1.77,4.23,6.622]){
   const x=sign*step;
   for(let j=0;j<4;j++)yard.box('b',x+(j%2?.112:0),.273+.103*j,.012,.264,.093,.048,.77+.228*R());
   yard.box('w',x,2.838,.088,.097,.111,.254,.775);
   yard.beam('w',[x,2.629,-.025],[x,2.81,.206],.047,.691);
  }
 }
}
