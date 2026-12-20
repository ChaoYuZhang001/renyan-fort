// Surface relief for the crossroads. All distances are in scene metres.
// A single periodic field is reused at different physical scales and orientations.
let streetDust;
function dustField() {
  if (streetDust) return streetDust;
  const side = quality.name === "low" ? 256 : 512;
  const bytes = new Uint8Array(side*side*4), noise = random32(28411);
  for (const [channel, sizes] of [[0,[5,13,28,71,149]],[1,[10,27,53,145,219]],[2,[63,141,237]],[3,[4,9,23,61]]]) {
    const sums = new Float32Array(side*side);
    let weight = .52;
    for (const cells of sizes) {
      const a = Float32Array.from({length:cells*cells},()=>noise()-.5);
      const axis = Array.from({length:side},(_,j)=>{
        const u = j*cells/side, f = Math.floor(u), r = u-f;
        return [f,(f+1)%cells,r*r*(3-2*r)];
      });
      let i=0;
      for (const [p,q,s] of axis) {
        const top=p*cells, bot=q*cells;
        for (let x=0;x<side;x++) {
          const [l,r,k]=axis[x];
          const u=a[top+l]+k*(a[top+r]-a[top+l]), v=a[bot+l]+k*(a[bot+r]-a[bot+l]);
          sums[i++]+=weight*(u+s*(v-u));
        }
      }
      weight*=.73;
    }
    for (let j=0;j<sums.length;j++) bytes[4*j+channel]=clamp(128+sums[j]*376,0,255);
  }
  const tex = new T.DataTexture(bytes,side,side);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.magFilter=T.LinearFilter;
  tex.minFilter=T.LinearMipmapLinearFilter;
  tex.generateMipmaps=tex.needsUpdate=true;
  return streetDust=tex;
}

// Attach after the original light atlas and door animation hooks have been assigned.
// The previous program identifier is essential for materials with different UV layouts.
function layeredFinish(mat, id, install) {
  const prior=mat.onBeforeCompile, name=mat.customProgramCacheKey();
  mat.customProgramCacheKey=()=>name+"-street41-"+id;
  mat.onBeforeCompile=function(sh,r) {
    prior.call(this,sh,r);
    sh.uniforms.dust41={value:dustField()};
    if (!sh.fragmentShader.includes("uniform sampler2D dust41;"))
      sh.fragmentShader="uniform sampler2D dust41;\n"+sh.fragmentShader;
    install(sh);
  };
}

function cartTracks(path) {
  layeredFinish(path,"road",sh=>{
    sh.fragmentShader=sh.fragmentShader.replace("vec2 band=strip/vec2(13.6,38.);",`
       vec2 outer45=texture2D(dust41,strip*.00267).rg-.5;
       vec2 field45=texture2D(dust41,strip*.00981).rg-.5;
       strip+=outer45*vec2(10.,14.)+.56*field45;
       vec2 band=strip/vec2(15.45,41.7);
       band.y+=floor(band.x)*.267;
    `).replace("float s18=.88+.11*sin(strip.x*14.)+.12*coarse;",`
       float fade45=1.-smoothstep(11.,67.,length(vViewPosition));
       float far45=.82+.133*outer45.x+.24*field45.y+.14*coarse;
       float s18=far45+.084*fade45*sin(strip.x*14.);
       farmland*=mix(vec3(.867,.908,.915),vec3(1.019,1.094,.892),smoothstep(.04,.66,crop));
    `);
    sh.fragmentShader=sh.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    vec4 soil41 = texture2D(dust41,pt*.147);
    vec4 chip41 = texture2D(dust41,pt*.714+vec2(.56,.23));
    float south41=smoothstep(3.4,5.5,pt.y)*(1.-smoothstep(32.,57.,pt.y));
    float axis41=pt.x+.49*smoothstep(15.,36.,pt.y)
        -.13*sin(pt.y*.43)-.19*cos(pt.y*.23)+.063*(chip41.x-.5);
    // One axle, two paths. A second, fainter set turns aside for the shop.
    float d41=abs(axis41)-.746;
    float faint41=abs(abs(axis41+.66*smoothstep(6.,16.,pt.y))-.737);
    float spoke41=1.-smoothstep(.014,.077+.042*soil41.b,abs(d41));
    float tire41=spoke41*(.29+.7*soil41.a+.29*chip41.g);
    float lip41=smoothstep(.044,.091,abs(d41))*(1.-smoothstep(.09,.153,abs(d41)));
    float mark41=1.-smoothstep(.013,.076,faint41);
    float edge41=mix(3.68,2.84,smoothstep(9.,10.,pt.y)*(1.-smoothstep(17.62,18.2,pt.y)));
    float kerb41=edge41-abs(pt.x);
    float street41=south41*(1.-smoothstep(3.6,4.2,abs(pt.x)));
    float wash41=(1.-smoothstep(-.07,.24+.55*soil41.g,kerb41));
    float contact41=1.-smoothstep(-.02,.18,kerb41);
    float puddle41=street41*smoothstep(.54,.83,soil41.r+.26*(chip41.g-.5))*(.23+.74*spoke41);
    float turn41=1.-smoothstep(.05,1.22,abs(pt.y-13.8)+.34*chip41.g);
    float yard41=1.-smoothstep(.08,.91,abs(pt.y-25.5)+.18*chip41.g);
    float step41=max(turn41,yard41)*smoothstep(.84,2.51,abs(pt.x));
    float grit41=soil41.g*.49+chip41.b*.25+chip41.g*.26;
    float stones41=smoothstep(.62,.81,chip41.b)*smoothstep(.39,.79,soil41.g);
    vec3 base41=vec3(1.02,.966,.901)*(1.+.46*(soil41.r-.45)+.46*(grit41-.48));
    base41*=1.+.111*lip41-.33*tire41-.095*mark41+.135*step41;
    base41*=1.-.64*contact41-.30*wash41*(1.-step41);
    base41+=vec3(.25,.25,.23)*stones41;
    diffuseColor.rgb*=mix(vec3(1.),base41,street41);
    diffuseColor.rgb*=1.-.36*puddle41;
    // Packed dirt from the two shop steps to the centre. Traffic crosses and
    // flattens the wheel grooves. Near each drain, damp silt catches small stones.
    float gutter42=1.-smoothstep(.055,.185,abs(kerb41-.115+.044*chip41.r));
    float traffic42=street41*max(turn41,yard41);
    diffuseColor.rgb*=1.+traffic42*(.14+.21*tire41);
    diffuseColor.rgb*=1.-street41*gutter42*(1.-step41)*(.18+.24*soil41.g);
    float apron42=smoothstep(4.52,4.91,abs(pt.x))*(1.-smoothstep(18.82,19.48,abs(pt.x)))*
      smoothstep(23.55,24.07,pt.y)*(1.-smoothstep(30.57,31.41,pt.y));
    float swept42=1.-smoothstep(.0,.87,abs(pt.y-24.45)+.28*chip41.r);
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.09,.974,.84)*(.93+.35*(soil41.g-.5)+.27*swept42),apron42);
    // Reuse the route distance field for rain deposits along all lanes.
    float lane43=road*(1.-street41)*(1.-smoothstep(52.,104.,length(vViewPosition)));
    float rut43=1.-smoothstep(.016,.132,abs(track+.064*(chip41.r-.5)));
    float fine43=(chip41.a-.5)*.38+(soil41.g-.5)*.29;
    float packed43=lane43*(.5+.49*soil41.r);
    float puddle43=smoothstep(.57,.85,soil41.a+.31*fine43)*rut43*packed43;
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.041,.989,.917)*(1.+fine43-.236*rut43+.22*stones41),packed43);
    diffuseColor.rgb*=1.-.31*puddle43;
    `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    float grade41=clamp(d41*25.,-1.,1.)*(1.-smoothstep(.022,.108,abs(d41)));
    float rough41=(grit41-.5)*.39+stones41*.09;
    vec3 soilNormal41=vec3(-sign(axis41)*grade41*.217+rough41-.12*gutter42*sign(kerb41-.115)*sign(pt.x),0.,(chip41.b-.5)*.31);
    normal=normalize(normal+mat3(viewMatrix)*soilNormal41*street41);
    roughnessFactor=mix(roughnessFactor,.54,clamp(puddle41+street41*tire41*.38,0.,1.));
    normal=normalize(normal+mat3(viewMatrix)*vec3(chip41.r-.5,0.,chip41.b-.5)*.32*lane43);
    roughnessFactor=mix(roughnessFactor,.52,puddle43);
    `);
  });
}

function weatherBuildings() {
  const names=new Map(Object.entries(material).map(([k,v])=>[v,k]));
  const seen=new Set();
  G.traverse(o=>{
    const mat=o.material;
    if (!mat?.isMeshStandardMaterial || seen.has(mat)) return;
    const k=o.userData.sourceName||names.get(mat)||mat.name;
    const kind=brickwork23.has(k) ? "brick" :
      /^(ochre|lime|paperwall|plaster4|plaster23|loess|stucco)$/.test(k) ? "mud" :
      lumber23.has(k)||/^(lac24|dull24|detaildou|detailcloud|detailfrieze)$/.test(k) ? "wood" :
      /^(stone|step|head|slate|gray24|dressed23|carved23|vaultStone14|stone23|ashlar23|pan23|rim23|pavement4|floor4|detailtile|detailrail|tile24|glaze28)$/.test(k) ? "stone" :
      /^(gingham|greenPrint|claret|cotton|indigo|stripe|flax15|flower23|dye33|cloth15|grainHemp|burlap)/.test(k) ? "fabric" : "";
    if (!kind) return;
    seen.add(mat);
    layeredFinish(mat,kind,sh=>{
      sh.vertexShader="varying vec3 site41;\n"+sh.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec4 point41=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        point41=instanceMatrix*point41;
      #endif
      site41=(modelMatrix*point41).xyz;
      `);
      sh.fragmentShader="varying vec3 site41;\n"+sh.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float height41=max(0.,site41.y);
      float dist41=length(vViewPosition);
      float near41=1.-smoothstep(16.,45.,dist41);
      vec2 face41=vec2(site41.x+site41.z*.963,site41.y+site41.z*.119);
      float lane41=1.-smoothstep(19.,27.,max(abs(site41.x),abs(site41.z-12.)));
      float gain41=mix(.94,1.,lane41)*near41;
      vec4 coat41=texture2D(dust41,face41*.334);
      vec4 scar41=texture2D(dust41,face41*vec2(1.57,1.061));
      float dry41=coat41.g-.5;
      float splatter41=.32*(scar41.g-.5)+.58*(coat41.r-.5)+.18*dry41;
      float damp41=(1.-smoothstep(.021,.83,height41-splatter41));
      float salts41=smoothstep(.43,.62,scar41.r+.31*dry41)*(1.-smoothstep(.02,.156,abs(height41-.38-splatter41)));
      float rain41=texture2D(dust41,face41*vec2(1.15,.079)).g;
      float seep41=smoothstep(.534,.80,rain41+dry41*.28)*smoothstep(.69,3.89,height41);
      vec3 tint41=vec3(1.);
      float relief41=0.;
      float polish41=0.;
      #if defined(STREET_WOOD)
        #ifdef USE_MAP
          vec4 fibers41=texture2D(dust41,vMapUv*vec2(3.24,.57));
        #else
          vec4 fibers41=texture2D(dust41,face41*vec2(3.04,.34));
        #endif
        float rubbed41=(1.-smoothstep(.028,.42,abs(height41-1.04-splatter41*.21)))*
                         smoothstep(.26,.71,coat41.a+dry41*.48);
        float split41=smoothstep(.70,.85,fibers41.g+dry41*.34);
        float bare41=smoothstep(.72,.931,.61*fibers41.r+.53*scar41.r+.22*dry41);
        tint41=vec3(1.09,1.081,1.067)*(.98+dry41*.33+.25*(fibers41.r-.5)-.30*split41);
        tint41*=1.-.22*damp41-.23*seep41;
        tint41+=vec3(.57,.68,.87)*(bare41*.52+rubbed41*.34);
        relief41=(fibers41.g-.5)*.21-.21*split41;
        polish41=rubbed41*.21;
        float warp43=texture2D(dust41,face41*vec2(6.37,.38)+.036*coat41.rg).g;
        float fissure43=smoothstep(.79,.922,warp43+.23*dry41);
        tint41*=1.-.41*fissure43;
        relief41-=.20*fissure43;
      #elif defined(STREET_FABRIC)
        vec2 folds41=vec2(site41.x+site41.z,site41.y);
        float foldsA41=texture2D(dust41,folds41*vec2(.97,.094)).a;
        tint41=vec3(.99,.98,.955)*(.956+.58*(foldsA41-.5)+.095*dry41);
        relief41=(scar41.b-.5)*.136;
      #else
        tint41=vec3(1.018,.994,.964)*(1.+.26*dry41+.31*(coat41.a-.5)+.17*(scar41.g-.5));
        tint41*=1.-.32*damp41-.285*seep41;
        tint41+=vec3(.29,.28,.246)*salts41;
        relief41=.15*(scar41.b-.5)+.11*dry41;
        #ifdef STREET_BRICK
          float leak43=smoothstep(.58,.86,rain41+.2*dry41);
          tint41*=1.-.28*leak43*smoothstep(.32,2.8,height41);
          tint41+=vec3(.36,.33,.285)*salts41*smoothstep(.3,.63,coat41.a);
          float arch41=max(abs(site41.x),abs(site41.z));
          float shade41=1.-smoothstep(.06,.41,abs(height41-3.787));
          float vault41=(1.-smoothstep(4.34,4.54,arch41))*(1.-smoothstep(3.86,4.,height41));
          tint41*=1.-.3*shade41*vault41;
          tint41*=mix(vec3(1.),vec3(.918,.962,1.027),vault41);
          float pock41=smoothstep(.64,.83,scar41.b+.2*dry41);
          tint41*=1.-.245*pock41;
          relief41-=.13*pock41;
        #endif
        #ifdef STREET_MUD
          vec4 daub45=texture2D(dust41,face41*vec2(.32,1.56)+.035*scar41.rb);
          float grains45=texture2D(dust41,face41*vec2(3.81,5.31)).b-.5;
          float chip45=smoothstep(.60,.69,coat41.g+.184*(scar41.g-.5)+.06*grains45);
          float run45=smoothstep(.533,.736,rain41+.22*(daub45.g-.5))*smoothstep(.82,2.73,height41);
          float edge45=smoothstep(.37,.67,daub45.r+grains45*.47+.25*(coat41.a-.5));
          tint41*=vec3(1.+.26*grains45+.122*(daub45.a-.5)-.225*chip45-.22*run45);
          tint41+=vec3(.172,.149,.106)*edge45*(1.-chip45);
          relief41+=.25*grains45+.24*(daub45.g-.5)-.29*chip45;
          float cracks43=1.-smoothstep(.002,.019,abs(coat41.r-.52+.13*(scar41.r-.5)));
          cracks43*=smoothstep(.54,.74,coat41.g+.17*dry41);
          relief41-=.144*cracks43;
          tint41*=1.-.38*cracks43;
          float missing41=smoothstep(.68,.80,coat41.a+.17*dry41+.16*(scar41.b-.5)+damp41*.155);
          tint41*=mix(vec3(1.),vec3(.77,.68,.54),missing41);
          relief41+=.16*dry41-.25*missing41;
        #endif
        #ifdef STREET_STONE
          vec4 sand43=texture2D(dust41,(site41.xz+site41.y*vec2(.76,.34))*.852);
          float flake43=smoothstep(.63,.84,sand43.g+.26*(scar41.r-.5));
          tint41*=1.-.27*flake43+.12*(sand43.b-.5);
          relief41-=.23*flake43;
          float walked41=(1.-smoothstep(.17,.31,height41))*smoothstep(.29,.71,coat41.x);
          tint41*=1.+.36*walked41;
          polish41=walked41*.289;
        #endif
      #endif
      diffuseColor.rgb*=mix(vec3(1.),max(tint41,vec3(.28)),gain41);
      #if defined(STREET_BRICK) || defined(STREET_STONE)
        // Water stains below the parapet and abrasion on the exposed arch jambs.
        vec2 plan42=abs(site41.xz);
        float across42=min(plan42.x,plan42.y), along42=max(plan42.x,plan42.y);
        float base42=(1.-smoothstep(4.46,4.58,along42))*(1.-smoothstep(3.77,3.99,height41))*near41;
        float radius42=length(vec2(across42,max(0.,height41-1.674)));
        float rain42=texture2D(dust41,vec2(across42*1.51+.013*scar41.g,height41*.092)).r;
        float under42=smoothstep(.51,.86,rain42+.18*dry41)*smoothstep(1.41,3.96,height41);
        float wet42=1.-smoothstep(.095,.65,height41-.64*splatter41);
        float rim42=(1.-smoothstep(.004,.105,abs(radius42-1.531)))*smoothstep(4.18,4.43,along42);
        float wear42=rim42*(1.-smoothstep(.78,1.71,height41))*(.43+.74*scar41.a);
        float lime42=smoothstep(.6,.77,coat41.a+.23*scar41.g)*salts41;
        diffuseColor.rgb*=vec3(1.)+base42*(vec3(.41,.39,.32)*(wear42+lime42)
          -vec3(.29,.304,.31)*under42-vec3(.26,.285,.305)*wet42);
        polish41+=.28*wear42*base42;
        relief41+=.145*(scar41.g-.5)*base42;
      #endif
      // Deep recesses stay cool. The warm reflected strip by a window fades
      // back to the original baked occlusion toward the rear of the room.
      float ax42=abs(site41.x);
      float shop42=smoothstep(3.68,4.39,ax42)*(1.-smoothstep(8.,9.95,ax42))*
        smoothstep(9.83,10.21,site41.z)*(1.-smoothstep(17.33,17.78,site41.z));
      float door42=1.-smoothstep(.8,2.44,abs(site41.z-13.79));
      float top42=1.-smoothstep(2.49,3.38,height41);
      float bounce42=shop42*top42*(.44+.56*door42);
      diffuseColor.rgb*=vec3(1.)+vec3(.44,.357,.257)*bounce42;
      float soffit42=1.-smoothstep(.0,.72,abs(height41-3.45));
      diffuseColor.rgb*=1.-.13*soffit42*shop42;
      #ifdef STREET_FABRIC
        float weave42=sin(site41.y*882.)*sin((site41.x+site41.z)*936.);
        diffuseColor.rgb*=1.+.092*weave42*(1.-smoothstep(.8,2.2,dist41));
      #endif
      `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec3 U41=normalize(dFdx(-vViewPosition)+vec3(1.e-10));
      vec3 V41=normalize(dFdy(-vViewPosition)+vec3(1.e-10));
      normal=normalize(normal-gain41*(dFdx(relief41)*U41+dFdy(relief41)*V41));
      roughnessFactor=clamp(roughnessFactor+gain41*(dry41*.147-polish41),.22,1.);
      `);
      sh.fragmentShader="#define STREET_"+kind.toUpperCase()+"\n"+sh.fragmentShader;
    });
  });
}

// Small silhouette breaks along the foot of each wall. Keep the clear width of the
// arch and the household thresholds intact. Use a separate random stream and batch.
function dressCrossroads() {
  const random=random32(837196), start=G.children.length;
  const saved=seed;
  const scatter=(x,z,size)=>{
    dummy.position.set(x,.19*size,z);
    dummy.rotation.set(.18*random(),random()*Math.PI,.14*random());
    submit("pebble",random()<.27?"step":"ash",size,.51*size,size*(.5+.65*random()),.46+.58*random());
  };
  for(const side of [-1,1]) {
    for(let j=0;j<164;j++){
      const z=10+21.15*random();
      if(Math.abs(z-25.5)<.88 || Math.abs(z-13.78)<1.01)continue;
      const d=(z<17.76?2.819:3.601)-.67*random()**3;
      scatter(side*d,z,.012+.056*random()**3);
      if(j%4===1)beam("willow",[side*d,.009,z],[side*(d+.118*random()),.011,z+.185*random()],.005,false,.734);
    }
    for(let j=0;j<72;j++){
      const d=1.87+random()*2.495;
      scatter(d*side,4.493+.42*random()**3,.017+.083*random()**3);
    }
    // Worn corner stones at the southern mouth of the passage.
    for(let j=0;j<6;j++) {
      const size=.034+random()*.034;
      scatter(side*(1.86+.088*random()),4.515+random()*.15,size);
    }
  }
  finish();
  for(const item of G.children.slice(start))item.userData.street23=true;
  seed=saved;
}
