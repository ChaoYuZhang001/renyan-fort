// Interpretive details at the edges of the dirt streets. Each strip follows an
// existing plan segment. No roads, drains through walls, or obstacles are added.
function dressLanes43() {
  const low = quality.name === "low", cells = new Map();
  const counts = { roads: {}, metres: 0, crossings: 0, edging: 0, tufts: 0, chips: 0, triangles: 0 };
  const crossed = new Set();
  // The final collision index is made by partition23 after the tree footprint.
  // Reuse its exact doorway and building tests here, with the current footprint.
  indexCollisions();
  const dust = new T.MeshStandardMaterial({
    map: tx.granite, vertexColors: true, roughness: .95, side: T.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -.6, polygonOffsetUnits: -1
  });
  const noWork = (x,z) => Math.abs(x) < 20.85 && z > -10.85 && z < 32.85;
  function tile(x,z) {
    const k = Math.floor(x/54)*109 + Math.floor(z/54);
    let q = cells.get(k);
    if (!q) cells.set(k,q={p:[], uv:[], col:[], f:[]});
    return q;
  }
  function vertex(q,x,y,z,r,g,b,k) {
    const n=q.p.length/3;
    q.p.push(x,y,z);
    q.uv.push(.76*x+.29*z+.62*y, .76*z-.29*x+.5*y);
    q.col.push(Math.round(clamp(r*k,0,1)*255),Math.round(clamp(g*k,0,1)*255),Math.round(clamp(b*k,0,1)*255));
    return n;
  }
  // A single batch per tile contains chipped paving, bedding gravel and
  // sections of the shallow earthen rill. Heights stay below the thresholds.
  for (let segment=0; segment<ways24.length; segment++) {
    const l=ways24[segment], broad=l.street.w>6, half=l.street.w/2;
    const rand=random32(173121+segment*9893);
    const record=counts.roads[l.street.k] ??= {metres:0, crossings:0};
    const position=(u,v)=>[l.x+l.c*u-l.s*v, l.z+l.s*u+l.c*v];
    const neighbours=ways24.filter(m=>m.street!==l.street &&
      Math.abs(l.hx-m.hx)<(Math.abs(m.dx)+Math.abs(l.dx))*.5+9 &&
      Math.abs(l.hz-m.hz)<(Math.abs(m.dz)+Math.abs(l.dz))*.5+9);
    function junction(x,z) {
      for (const m of neighbours) {
        const dx=x-m.x, dz=z-m.z, t=clamp(dx*m.c+dz*m.s,0,m.l);
        if ((dx-t*m.c)**2+(dz-t*m.s)**2 < (.5*m.street.w+.43)**2) return true;
      }
      return false;
    }
    function doorway(x,z,side) {
      const nearby=homes34.buckets.get(197*Math.floor(x/10)+Math.floor(z/10));
      if (!nearby) return null;
      for (const g of nearby) {
        if (g.kind!=="gate" && g.kind!=="street") continue;
        if (side*(l.c*g.c-l.s*g.s)>-.51) continue;
        const [u,v]=local34(g,x,z), depth=v-.5*g.d;
        if (Math.abs(u-g.u)<.5*g.W+.21 && depth>0 && depth<3.7) return g;
      }
      return null;
    }
    // The irregular polygon rings have a dark buried base and a bevel.
    function slab(q,u,v,w,d,h,angle,tone,rough=false) {
      const [x,z]=position(u,v), c=l.c*Math.cos(angle)-l.s*Math.sin(angle), s=l.s*Math.cos(angle)+l.c*Math.sin(angle);
      const n=q.p.length/3, corners=rough?4:8;
      const warm=rand(), r=.58+.26*warm, g=.56+.114*warm, b=.53-.034*warm;
      for (let j=0;j<corners;j++) {
        const t=6.28318530718*(j+.17*rand())/corners;
        const a=rough?.5*Math.cos(t):[-.5,-.42,.41,.5,.5,.43,-.41,-.5][j];
        const f=rough?.5*Math.sin(t):[-.36,-.5,-.5,-.4,.36,.5,.5,.39][j];
        const A=w*a*(.91+.095*rand()), F=d*f*(.887+.115*rand());
        const dx=c*A-s*F, dz=s*A+c*F, k=tone*(.84+.23*rand());
        vertex(q,x+dx,-.003,z+dz,r,g,b,.32*k);
        if (rough) continue;
        const edge=rough?.48+.29*rand():.89+.09*rand();
        vertex(q,x+dx*edge,h*(.79+.21*rand()),z+dz*edge,r,g,b,k);
      }
      const top=vertex(q,x,h*1.065,z,r,g,b,tone*1.17);
      if (rough) {
        for(let a=n;a<top;a++) q.f.push(top,a+1===top?n:a+1,a);
        return;
      }
      for(let a=n;a<top;a+=2) {
        const b=a+2===top?n:a+2;
        q.f.push(a,a+1,b, b,a+1,b+1, top,b+1,a+1);
      }
    }
    function tuft(q,u,v) {
      const [x,z]=position(u,v), h=.063+.128*rand(), colour=rand();
      for (let j=0;j<(low?4:6);j++) {
        const a=j*2.399+.11*rand(), r=h*(.19+.6*rand()), dx=r*Math.sin(a), dz=r*Math.cos(a);
        const y=h*(.44+.51*rand()), k=.68+.44*rand(), red=.32+.39*colour, green=.43+.18*colour;
        const id=vertex(q,x-.013*dz/r,.001,z+.013*dx/r,red,green,.126,.31);
        vertex(q,x+.013*dz/r,.001,z-.013*dx/r,red,green,.126,.31);
        vertex(q,x+.37*dx,y*.68,z+.37*dz,red,green,.126,k);
        vertex(q,x+dx,y,z+dz,red,green,.126,1.18*k);
        q.f.push(id,id+1,id+2,id+2,id+1,id+3);
      }
      counts.tufts++;
    }
    const mainSide=rand()<.5?1:-1;
    for (const side of [mainSide,-mainSide]) {
      const step=l.l<6?.29:low?1.18:.88, n=Math.max(2,Math.ceil(l.l/step)), stride=l.l/n;
      const phase=rand()*16;
      const groove=u=>side*(half-.215+.093*Math.sin(.81*u+phase)+.125*Math.sin(.23*u+phase));
      // Keep the dirt channel broken and weak on side alleys. Only portions
      // beside a threshold have flat bridging stones.
      let prev=null;
      for (let i=0; i<n; i++) {
        const t=(i+.5)*stride, v=groove(t), [x,z]=position(t,v);
        if (noWork(x,z) || !inside22(x,z) || closest22(x,z).d<8 ||
            junction(x,z) || !clear23(x,z)) { prev=null; continue; }
        const entry=doorway(x,z,side);
        const q=tile(x,z);
        const full=side===mainSide||broad;
        const damp=.43+.3*Math.sin(.54*t+phase)+.27*Math.sin(.213*t+phase);
        if (entry && !crossed.has(entry.id)) {
          const [X,Z]=rel34(entry,entry.u,.5*entry.d);
          const centre=(X-l.x)*l.c+(Z-l.z)*l.s;
          if (Math.abs(centre-t)<.51*stride+.05 && centre>.65 && centre<l.l-.65) {
            const base=groove(centre);
            for (let j=-1;j<=1;j++)
              slab(q,centre+j*.345,base+.018*(rand()-.5),.349,.566+.051*rand(),.041+.015*rand(),.066*(rand()-.5),.72+.37*rand());
            crossed.add(entry.id);
            counts.crossings++;
            record.crossings++;
          }
        }
        const bed=full?(damp>-.039 || l.l<6):damp>.59;
        if (bed) {
          const width=(broad?.176:.138)*(.62+.53*rand());
          const ridge=.006+.016*rand(), depth=.59+.31*(1-damp)+.06*rand();
          const start=q.p.length/3;
          const lip=.51+.15*Math.sin(phase+t*2.23);
          for (const [offset,y,k] of [[-1.05,-.006,.66],[-.61,ridge*.74,lip],[0,.0035,depth*.39],[.67,ridge,lip*.88],[1.07,-.005,.61]]) {
            const [X,Z]=position(t,v+offset*width);
            vertex(q,X,y,Z,.83,.636,.436,k);
          }
          if (!prev || prev.q!==q) {
            if (l.l>6) {
              for (let j=0;j<5;j++) q.p[(start+j)*3+1]=-.002;
            }
          } else {
            for (let j=0;j<4;j++) {
              const a=prev.start+j, b=start+j;
              q.f.push(a,a+1,b,b,a+1,b+1);
            }
            record.metres+=stride;
            counts.metres+=stride;
          }
          prev={q,start};
        } else prev=null;
        if (entry) continue;
        if (bed && damp>.72 && rand()<.36 && l.l>=6) {
          const span=.25+.086*rand();
          for (let j=-1;j<=1;j++) {
            slab(q,t+span*j,v+side*(.122+.052*rand()),span*.988,.127+.041*rand(),.026+.031*rand(),.15*(rand()-.5),.48+.36*rand());
            counts.edging++;
          }
        }
        if(rand()<(low?.145:.191)) {
          for(let j=0;j<(low?3:4);j++) {
            const w=.024+.078*rand()**2;
            slab(q,t+.51*(rand()-.5),v-side*(.16+.213*rand()**2),w,.65*w,.31*w,6.28*rand(),.52+.54*rand(),true);
            counts.chips++;
          }
        }
        if (rand()<(broad?.076:.127)) tuft(q,t,v+side*.183);
      }
    }
  }
  for (const q of cells.values()) {
    if (!q.f.length) continue;
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(q.p,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(q.uv,2));
    g.setAttribute("color",new T.Uint8BufferAttribute(q.col,3,true));
    g.setIndex(q.f);
    g.computeVertexNormals();
    const mesh=new T.Mesh(g,dust);
    mesh.receiveShadow=true;
    mesh.userData.arch24=mesh.userData.detail24=mesh.userData.lane43=true;
    G.add(mesh);
    counts.triangles+=q.f.length/3;
  }
  G.userData.lanes43=counts;
}
