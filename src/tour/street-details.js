// Small repairs and daily work at the crossroads. Keep these in their own
// batches so the vertex order of the baked storefronts stays intact.
function fitStreetDetails() {
  const saved = seed, first = G.children.length, rng = random32(42171);
  const {put: P, box: B, beam: L} = frame23(0, 0, 0);
  const between = (a, b) => a + (b - a) * rng();
  function contact(x, y, z, w, d) {
    P("ellipse", "soilShadow", x, y + .002, z, w, d, 1, .76, -Math.PI / 2);
  }
  function grass(x, y, z, h) {
    contact(x, y, z, 2*h, 1.36*h);
    for (let i=0; i<11; i++) {
      const a = i * 2.4, r = h * between(.18,.83), t = h * between(.45,1.13);
      const dx = r*Math.cos(a), dz = r*Math.sin(a);
      patch23(i%4 ? "leaf" : "reed", 1, 4, (u,v) => {
        const taper = (u-.5) * .116*(1-v), bend = .084 + .94*v*v;
        return [x+dx*bend-dz*taper, y + t*v*(1.46-.58*v), z+dz*bend+dx*taper, u, v, .43+.65*v];
      });
    }
  }
  function chips(x, y, z, r, n) {
    for (let i=0; i<n; i++) {
      const a = i*2.4, b = r*rng(), size = between(.013,.064);
      P("pebble", i%5 ? "stone23" : "clay4", x+b*Math.sin(a), y+.003, z+b*Math.cos(a),
        size, size*between(.18,.49), size*.59, between(.43,.95), .13, a);
    }
  }
  for (const s of [-1,1]) {
    // Worn edges of the shallow gutter below the shop steps.
    for (let z = 9.91; z<17.67;) {
      const d = between(.205,.512);
      if (rng()>.22) P("pebble", "stone23", s*between(2.768,2.824), .002, z+d*.5,
        between(.125,.224), between(.036,.08), d, between(.52,.94), .035, between(-.11,.11));
      z += d + between(.009,.04);
    }
    for (const z of [10.16,11.58,15.92,17.61]) {
      const k = z+between(-.19,.19);
      grass(s*2.79,.012,k,between(.064,.158));
      chips(s*2.693,.006,k,.256,13);
    }
    for (const z of [10.235,12.63,14.94,17.35]) {
      const x = 4.2*s;
      contact(4.021*s,.122,z,.678,.747);
      for (const y of [2.873,3.136]) {
        B("post23", 4.095*s, y, z, .084,.126,.091, .68);
        L("raw23", 4.07*s,y,z,4.034*s,y,z,.036,false,.94);
      }
      if (s*z > 15 || s*z < -16) {
        B("raw23",x-s*.106,.768,z,.043,.713,.136,.73);
        for (const y of [.493,1.014]) {
          B("iron23",x-s*.013,y,z,.245,.037,.216,.77);
          for (const j of [-1,1]) P("bead","iron23",s*4.064,y,z+j*.061,.019,.021,.018,.95);
        }
      }
    }
    for (let i = 0; i < 8; i++) {
      const z = between(18.22,22.57), x = s*between(3.38,3.655);
      chips(x,.003,z,.151,5);
      if (i%3===0) grass(x,.003,z,between(.088,.162));
    }
    for (const x of [1.97,3.86]) {
      chips(s*x,.006,4.614,.161,9);
      grass(s*x,.006,4.558,between(.064,.128));
    }
    for (const x of [5.758,9.832,14.214,18.921]) {
      grass(s*x,.004,24.14+between(.012,.049),between(.042,.101));
      chips(s*x,.003,24.236,.18,7);
    }
  }

  for (const [x,z] of [[3.537,16.238],[3.406,16.814]]) {
    contact(x,.122,z,.97,.936);
    contact(x,.123,z,.692,.721);
    for (let i=0; i<34; i++) {
      const a = rng()*6.28, r = between(.236,.48), u = x+r*Math.cos(a);
      P("pebble","cream24",u,u<3.11?.066:.126,z+r*Math.sin(a),.012,.007,.008,between(.58,1.06),0,a);
    }
  }

  // A broad sorghum broom rests against the east post.
  const bx = 9.602, bz = 23.737;
  L("ash23",bx,.41,bz,10,1.804,23.219,.039,false);
  for (let i = 0; i < 92; i++) {
    const k = between(-1,1), d = between(-.045,.045);
    L(i%4 ? "twine24":"reed", bx+.061*k,.479,bz+d*.43,
      bx-.103+k*.226, .084+between(0,.033), bz+.142+d,.012,false,between(.54,1));
  }
  for (const y of [.397,.428,.462]) {
    const t = (.479-y)/.395;
    P("hoop","string23",bx-.103*t,y,bz+.142*t,.14+.324*t,.317,.056+.065*t,.7);
  }
  contact(bx-.103,.084,bz+.142,.773,.411);
  // Plaits are hung by their stems, with each bulb built from several cloves.
  for (const [x,h,n] of [[9.972,2.497,13],[10.151,2.488,9]]) {
    L("post23",10,h,23.138,x,h,23.438,.036,false);
    const z = 23.402;
    L("twine24",x,h,z,x-.014,h-.18-n*.047,z,.026,false);
    for (let j=0;j<n;j++) {
      const a = 2.39*j, u = x+.049*Math.cos(a), v = z+.049*Math.sin(a), y = h-.214-.047*j;
      L("reed",x,y+.127,z,u,y,v,.012,false);
      for (let k=0;k<6;k++) {
        const t = k*1.047;
        P("bead","cream24",u+.019*Math.cos(t),y,v+.019*Math.sin(t),.035,.057,.032,between(.68,1),.2,t);
      }
      P("pebble","reed",u,y-.026,v,.023,.014,.022,.72);
    }
  }

  // Two lengths of cloth folded over a sagging line beside the west window.
  const line = u => [-10-4.5*u,2.724-.124*Math.sin(u*Math.PI),23.576];
  for (const u of [0,1]) {
    const [x,y,z] = line(u);
    L("ash23",x,y,23.159,x,y,z+.061,.064,false);
    L("post23",x,2.381,23.216,x,y-.01,z-.069,.041);
    for (let i=0;i<4;i++) P("hoop","twine24",x,y,z-.036+.012*i,.082,.25,.082,.84,Math.PI/2);
  }
  for (let j=0;j<24;j++) L("string23",...line(j/24),...line((j+1)/24),.013,false);
  for (const [at,w,h,m] of [[.056,.926,1.552,"indigo"],[.813,.536,.893,"cotton"]]) {
    const edge = (u,v) => {
      const [x,y,z]=line(at+(1-u)*w/4.5), d= Math.abs(v-.22), r=19*u+v*.62;
      const fold = .036*Math.sin(r)+.017*Math.cos(1.76*r);
      return [x+.017*d*Math.sin(7*v+u),y+.014-d*h/.78+.024*d*Math.sin(r),
        z+Math.sign(v-.22)*(.012+.041*d)+fold*Math.min(d*5,1),u*w,v*h,.843+.132*Math.cos(r)];
    };
    patch23(m,40,50,edge);
    for (const a of [.939,.964]) patch23(m==="indigo"?"cotton":"indigo",40,1,(u,v)=>{
      const p = edge(u,a+.008*v);
      p[2]+=.002;
      return p;
    },.8);
  }
  finish();
  for (const item of G.children.slice(first)) item.userData.street23 = true;
  seed = saved;
}
