// Molded ceramic finials are inferred. Keep the recorded number of figures
// and beasts, but do not identify a particular deity, workshop or glaze recipe.
function firedClay48(name,make) {
  if(geo[name])return;
  if(!material.ridgeCeramic48){
    const m=palette23("ridgeCeramic48","patina",0xffffff,.375,.195,.015);
    m.bumpMap=tx.patina;
    m.bumpScale=.0034;
  }
  const p=[],n=[],co=[],uv=[],f=[];
  function piece(g,color){
    const a=g.attributes.position,b=g.attributes.normal;
    const hue=new T.Color(color),base=p.length/3;
    for(let j=0;j<a.count;j++){
      const x=a.getX(j),y=a.getY(j),z=a.getZ(j);
      const grain=(.96+.057*Math.sin(x*175+y*31+z*108))*(1+.12*b.getY(j));
      p.push(x,y,z);n.push(b.getX(j),b.getY(j),b.getZ(j));
      co.push(hue.r*grain,hue.g*grain,hue.b*grain);
      uv.push(.79*x+.45*z,1.04*y+.491*z);
    }
    if(g.index)for(const i of g.index.array)f.push(base+i);
    else for(let i=0;i<a.count;i++)f.push(base+i);
    g.dispose();
  }
  function oval(c,x,y,z,rx,ry,rz,angle=0,bend=0,sides=12){
    const g=new T.SphereGeometry(1,sides,Math.max(6,Math.floor(sides*.65)));
    g.scale(rx,ry,rz);g.rotateZ(angle);g.rotateX(bend);g.translate(x,y,z);
    piece(g,c);
  }
  function line(c,rad,coords,sides=6) {
    const curve=new T.CatmullRomCurve3(coords.map(pt=>new T.Vector3(...pt)));
    const g=new T.TubeGeometry(curve,Math.max(2,coords.length*2),rad,sides,false);
    piece(g,c);
  }
  function turn(c,profile,scale,x=0,z=0,fold=0,segments=24){
    const pts=profile.map(([y,r])=>new T.Vector2(r,y));
    const g=new T.LatheGeometry(pts,segments),q=g.attributes.position;
    for(let i=0;i<q.count;i++){
      const a=2*Math.PI*Math.floor(i/pts.length)/segments;
      const k=1+fold*(.73*Math.sin(8*a)+.27*Math.cos(5*a));
      q.setXYZ(i,x+k*q.getX(i),q.getY(i),z+k*scale*q.getZ(i));
    }
    g.computeVertexNormals();
    piece(g,c);
  }
  make(oval,line,turn);
  const g=geo[name]=new T.BufferGeometry;
  for(const [key,arr,stride] of [["position",p,3],["normal",n,3],["uv",uv,2],["color",co,3]])
    g.setAttribute(key,new T.Float32BufferAttribute(arr,stride));
  g.setIndex(f);
  g.computeBoundingSphere();
  g.userData.part23=true;
}

function ridge48(F,gate) {
  const jade=0x377765,deep=0x1f504c,amber=0xb57834,honey=0xd19c50;
  const black=0x292e2e,biscuit=0xc48e59,ivory=0xd3c4a1;
  function warden(i){
    const key="roofGuardian48_"+i;
    const robe=[deep,amber,jade,deep][i],trim=[amber,deep,honey,jade][i];
    firedClay48(key,(oval,line,turn)=>{
      const short=i%2, height=.735+.013*(i-1);
      turn(deep,[[.001,.128],[.011,.162],[.041,.158],[.064,.137],[.064,0]],.83);
      for(const k of [-1,1]){
        oval(black,k*.065,.097,.018,.047,.078,.087);
        oval(black,k*.063,.082,.071,.054,.029,.073);
        oval(trim,k*.063,.088,.116,.046,.024,.036);
      }
      // The unfired cloth folds are kept shallow so they read as relief.
      turn(robe,[[.132,.023],[.134,.183],[.15,.19],[.198,.177],[.28,.159],
        [.369,.139],[.415,.117],[.538,.16],[.59,.165],[.614,.124],[.645,.071]],.731,0,0,.052,40);
      turn(trim,[[.147,.189],[.156,.191],[.176,.188],[.18,.176]],.736,0,0,.05,40);
      turn(trim,[[.377,.127],[.383,.143],[.422,.14],[.427,.123]],.77);
      oval(honey,0,.406,.109,.039,.033,.016);
      for(const k of [-1,1]){
        line(trim,.011,[[k*.067,.627,.062],[k*.04,.572,.115],[-k*.096,.452,.077]]);
        line(trim,.009,[[k*.033,.382,.101],[k*.052,.26,.116],[k*.086,.157,.126]]);
        for(let j=1;j<=3;j++)oval(honey,k*(.021+.026*j),.401,.103-.005*j*j,.008,.009,.011);
        // Overlapping sleeves, cuff and palms.
        oval(robe,k*.158,.531,.011,.073,.103,.085,.31*k,-.145,16);
        oval(robe,k*.127,.494,.095,.097,.097,.125,-k*.299,.11,16);
        oval(trim,k*.072,.515,.179,.058,.079,.052,-k*.506,.07,14);
        oval(biscuit,k*.029,.54,.212,.034,.04,.036,-k*.312);
        for(let f=-1;f<=1;f++)line(honey,.0037,[[k*.115,.525+f*.018,.189],[k*.156,.502+f*.022,.207],[k*.197,.48+f*.018,.166]],5);
      }
      turn(trim,[[.598,.103],[.625,.107],[.657,.081]],.893);
      oval(biscuit,0,height-.037,.009,.097,.119,.093,0,-.08,18);
      oval(trim,0,height-.022,-.046,.112,.122,.074,0,0,16);
      for(const k of [-1,1]){
        oval(biscuit,k*.091,height-.043,.016,.019,.031,.022);
        line(black,.0052,[[k*.013,height-.019,.101],[k*.044,height-.005,.094],[k*.071,height-.005,.081]]);
        oval(black,k*.042,height-.035,.095,.017,.0057,.005,.096*k);
        line(trim,.011,[[k*.094,height+.037,-.001],[k*.107,height-.029,-.009],[k*.113,.611,-.057]]);
      }
      oval(biscuit,0,height-.054,.107,.018,.025,.019);
      if(i!==2){
        oval(black,0,height-.115,.075,.062,.071+.032*short,.036);
        for(const k of [-1,1])line(black,.008,[[k*.003,height-.073,.113],[k*.041,height-.08,.103],[k*.069,height-.067,.069]]);
      }else line(black,.004,[[-.02,height-.078,.097],[0,height-.079,.102],[.02,height-.078,.097]]);
      const hat=i%2?jade:deep;
      turn(hat,[[height-.004,.093],[height+.014,.14],[height+.024,.133],[height+.051,.102],
        [height+.104,.083],[height+.123,.046],[height+.132,.026],[height+.135,.004]],.922,0,0,.013);
      turn(honey,[[height+.011,.137],[height+.016,.143],[height+.025,.139],[height+.029,.125]],.924);
      for(const k of [-1,1])line(trim,.007,[[k*.02,height+.13,.014],[k*.065,height+.082,.059],[k*.092,height+.027,.081]]);
      oval(amber,0,height+.145,0,.027,.032,.027);
      oval(honey,0,height+.064,.091,.02,.024,.018);
      if(short)line(amber,.012,[[0,.423,.209],[0,.543,.22],[0,.607,.232]]);
    });
    const u=.738*(i-1.5);
    F.box("g18green",u,14.481,0,.431,.077,.362);
    F.box("g18gold",u,14.526,0,.389,.026,.328);
    const scale=.99+.027*Math.cos(gate*1.31+i);
    F.put(key,"ridgeCeramic48",u,14.537,0,scale,scale,scale,.946+.045*Math.sin(gate+i),0,-.126*(i-1.5));
  }
  for(let i=0;i<4;i++)warden(i);
  terminal48(F,firedClay48,{jade,deep,amber,honey,black,biscuit,ivory});
}

function terminal48(F,clay,{jade,deep,amber,honey,black,ivory}){
  // Upturned muzzle, curling tail and applied mane on a single fired base.
  clay("ridgeHou48",(oval,line,turn)=>{
    turn(deep,[[.004,.17],[.033,.205],[.065,.207],[.092,.185],[.097,0]],.8);
    oval(jade,-.018,.209,0,.213,.159,.163,-.07,0,20);
    oval(jade,.077,.343,0,.157,.243,.143,-.446,0,18);
    oval(deep,.135,.516,0,.184,.156,.161,-.323,0,20);
    oval(jade,.224,.607,0,.131,.097,.105,.589,0,16);
    oval(amber,.291,.664,0,.07,.055,.098,.623);
    oval(black,.296,.579,0,.117,.043,.089,.717);
    oval(jade,.275,.526,0,.121,.044,.107,.68);
    line(deep,.041,[[-.123,.171,0],[-.277,.197,0],[-.365,.322,0],[-.338,.421,0],[-.263,.403,0],[-.267,.352,0]],10);
    line(honey,.009,[[-.22,.22,0],[-.316,.303,0],[-.326,.371,0],[-.303,.409,0]]);
    for(let k of [-1,1]){
      oval(amber,-.099,.198,k*.126,.107,.129,.058,-.137);
      oval(deep,.126,.146,k*.108,.063,.12,.061,-.412);
      oval(jade,.179,.079,k*.103,.084,.046,.072);
      for(let j=-1;j<=1;j++)oval(honey,.232,.065,k*.104+j*.033,.041,.021,.018);
      for(let j=0;j<5;j++){
        const a=1.419+j*.671;
        oval(jade,.103+.147*Math.cos(a),.456+.166*Math.sin(a),.117*k,.072,.055,.048,a);
        line(honey,.009,Array.from({length:9},(_,i)=>[.103+.147*Math.cos(a)+(.044-i*.004)*Math.cos(i*.85),.456+.166*Math.sin(a)+(.044-i*.004)*Math.sin(i*.85),k*.16]));
      }
      oval(amber,.175,.555,k*.133,.059,.045,.031,.441);
      oval(ivory,.182,.564,k*.152,.032,.028,.025);
      oval(black,.188,.57,k*.176,.014,.015,.009);
      line(jade,.018,[[.116,.562,k*.131],[.151,.612,k*.126],[.206,.601,k*.123]]);
      line(deep,.023,[[.093,.59,k*.103],[.006,.702,k*.178],[-.044,.751,k*.184]]);
      oval(honey,.301,.681,k*.057,.02,.024,.021);
      for(let j=0;j<3;j++)oval(ivory,.237+j*.031,.54+.025*j,k*.079,.013,.026,.012,-.232);
    }
  });
  for(const side of [-1,1])F.put("ridgeHou48","ridgeCeramic48",2.124*side,14.436,0,1,1,1,1,0,side<0?Math.PI:0);
}
