// 场景坐标以市楼为原点，X 向东，Z 向南。地图锚点和入场视点用途不同。
// 每个判断各有依据，对象的主标签只概括地图上最需要提示的一项。
window.fortEvidence = (() => {
  const sources = {
    survey: {title:'《汾州文史》第三辑《仁岩村考察记述（一）》',page:'转引《仁岩村志》、刘天成及张树仁手绘图。可检索“1940年前”与“民国九年”。',url:'https://www.meipian.cn/5ranbtu3'},
    memory: {title:'李光培《神奇古村汾阳仁岩堡》节选',page:'见《汾州文史》第三辑第三节，回忆文字。可检索“堡墙底宽”或“市楼为四层”。',url:'https://www.meipian.cn/5ranbtu3'},
    newspaper: {title:'《吕梁日报》2021 年 1 月 25 日《汾阳市仁岩村的抗战小故事》',page:'第 3 版，检索“寺楼”及“城门一共有七座”。',url:'https://www.sxllnews.cn/xyllrb/pc/con/202101/25/c78773.html'},
    clans: {title:'《汾州文史》第六辑《仁岩村考察记述（二）》',page:'检索“民户578”“主殿五间”“正殿三间”及“丁字街口东南角”。',url:'https://www.meipian.cn/5rgkaniy'},
    history: {title:'《汾州文史》第十三辑《汾阳仁岩村考察简记（四）》',page:'检索“初小设子夏庙”“民国六年”和“六个祠堂”。',url:'https://www.meipian.cn/5ro8p413'},
    visit: {title:'自得趣翁《仁岩访旧》',page:'段家里院实地见闻，检索“正房五间”。文中说明门墙经过修改，记录时间晚于复原年代。',url:'https://www.meipian.cn/3lzq3eoq'},
    towerName: {title:'仁岩堡复原项目 · 地名核对', page:'据项目方确认，市楼、寺楼为同一建筑的两个名称。'},
    witness: {
      title:'抗日战争纪念网《日军在吕梁制造的历次大惨案》',
      page:'网页无页码，检索“在我们房子西面”或“兴国寺已被”',
      url:'https://www.krzzjn.com/show-608-34981.html'
    },
    plan: {
      title:'项目全堡图与复原说明',
      page:'张树仁《1940年前仁岩村街道示意图》翻拍件与项目街巷核对记录。原图为手绘示意，未见定比例测绘数据。'
    },
    walls: {title:'项目复原说明', page:'「堡墙」段，原始出处与页码待补。'},
    shrines: {title:'项目祠堂复原记录', page:'据丈数按每丈约 3.2 米折算，院界和过门为模型方案。'},
    school: {title:'项目漫游导览', page:'子夏庙校舍的使用场景。'},
    art: {title:'项目复原说明与作品署名', page:'「三维作品与署名」段。三维素材只能说明改作过程。'}
  }
  const levels = {account:'文献可查', report:'项目转述', estimate:'推算', illustration:'示意'}
  const claim = (level,text,source) => ({level,text,source})
  const records = []
  function add(id,name,x,z,claims,coordinate,dimensions,method,pending,extra) {
    records.push({id,name,x,z,level:claims[0].level,claims,coordinate,dimensions,method,pending,extra})
  }
  add('poplars','十亩杨树林',-445.08,-233.67,[
    claim('illustration','林地暂放在村西堡外。口述所说的“西面”以自家房屋为参照。','plan'),
    claim('account','李光回忆“在我们房子西面，种有十亩杨树林子”，随后又说“十来亩树”。','witness'),
    claim('estimate','漫游采用十市亩作为面积近似值。','witness')],
    '图标取示意林地中心，自家房屋未定位。','约 6,667 平方米。林地形状、株数和步道均为游览设计。',
    '十市亩按 10 × 2,000 ÷ 3 平方米换算。按固定种子布树，避开步道。','房屋原址、林界、树龄和株数。')
  add('wall','堡墙包砖',66,-688,[
    claim('account','村志转引记堡墙东西宽 750 米、南北长 918 米，堡内约三分之一为空地。','survey'),
    claim('account','李光培回忆墙高 7 米、底宽 10 米、顶宽 2 米，另记门楼用砖。','memory'),
    claim('report','项目记为夯土芯、外包青砖。','walls'),
    claim('illustration','漫游在内外两面铺青砖，内侧做法尚待核实。','walls')],
    '图标在北墙，说明适用于整圈堡墙。','模型采用上述长宽与墙高。顶宽包含两侧构件，不能全作通道。',
    '沿场景堡墙轮廓连续包砖，未按不同时期分段。','砖层范围、厚度、修筑年代与墙体剖面。',{label:'堡墙',dx:0,dz:53,route:'wall',visit:'去南墙'})
  const plan = window.fortPlan
  for (const {id,title,route,count,width} of plan.stairways) {
    const [x,z] = route[0]
    const north = id === 'wall-north'
    const where = north ? '北墙内侧' : (id === 'wall' ? '正南门' : title.replace('石阶',''))+'附近'
    const size = count && width ? '，共 '+count+' 级，宽约 '+Number(width.toFixed(2))+' 米' : ''
    add(id === 'wall' ? 'steps' : id,title,+x.toFixed(3),+z.toFixed(3),[
      claim('illustration',title+'是八处示意登墙点之一。旧时梯道数量、位置和做法均待考。','walls')],
      '图标取'+where+'的登墙路线起点。','场景高差 '+plan.wall.height+' 米'+size+'。尺寸按漫游通行需要设定。',
      north ? '北墙没有堡门，沿墙内侧安排一条登城路线。' : '按场景街道与门洞之间的通行空间安排登城路线。',
      '此处旧时是否设梯道，以及方位、坡度和用材。',{route:id})
  }
  for (const [id,name,x,z,w,d,where] of [
    ['li','李氏祠堂',307,-66,10,30,'楼东街北侧'],
    ['clan-zhang','张氏宗祠',125,-452.36,5,12,'子夏庙东南侧']
  ]) {
    add(id,name,x,z,[
      claim('estimate','项目按每丈约 3.2 米折算院落尺寸。','shrines'),
      claim('account',id==='li'?'李祠南北三十丈、东西十丈，主殿五间。记有上院、二院和戏场院。':'张祠东西五丈、南北十二丈，正殿三间。','clans'),
      ...(id==='li'?[claim('account','李光培另记为四进。后园是否单独算一进，现有文字无法确定。','memory')]:[]),
      claim('illustration','院界与院内单体的分布均为推定。','plan')],
      where+'，图标取场景院落中部。','东西约 '+w*3.2+' 米，南北约 '+(d*3.2).toFixed(1).replace(/\.0$/,'')+' 米。',
      '按记载的东西 '+w+' 丈、南北 '+d+' 丈换算。当地实际尺制可能有差异。','具体尺制、丈量起止、院界与各进平面。')
  }
  add('clan-cao','曹氏祠堂',-236,166,[
    claim('illustration','旧街口未定位，图中祠址为示意。','shrines'),
    claim('account','《考察记述（二）》记西南门街丁字街口东南角，坐北朝南。','clans')],
    '暂放西南门街东侧。','未见历史尺寸，院落大小仅为场景设定。',
    '依方位描述在场景街网中选择示意点。','丁字口对应哪段街道、原址和院界。')
  add('clan-chang','常氏祠堂',-262,-87,[
    claim('illustration','常家祠堂取示意院界，具体落点仍待核。','plan'),
    claim('account','考察文章在解读手绘街道图时列举常家祠堂。','survey'),
    claim('account','一份材料称全村有六个祠堂。现仅按能指认的李、张、曹、常四处布置。','history')],
    '依项目地图，位于下西门街以南。','未见原始量尺资料。',
    '用场景院落位置标示，未作历史坐标换算。','祠址、院界、开间与沿革。')
  add('street','市楼（寺楼）与正街',0,0,[
    claim('report','市楼也叫寺楼，两名同指十字街的这座楼。','towerName'),
    claim('account','村志转引记 1920 年集资建成。底层砖券洞上建三层木阁，顶层悬钟。东、南、西、北额依次为朝旭、熏重、映庚、拱辰。','survey'),
    claim('account','李光培记楼在村中偏南，通高约 16 米，楼基宽 8.8 米、高 4 米。','memory'),
    claim('account','《吕梁日报》刊载的回忆称寺楼高七丈二尺。两说有差异，缺少同期测绘。','newspaper'),
    claim('illustration','梯道与室内陈设含艺术复原。','plan')],
    '全堡图以市楼十字口为原点。','按约 16 米方案建模，楼基按 8.8 米见方处理。',
    '按一楼两名处理。券洞接南北正街与楼东、楼西街。','实际通高、各层标高、券洞跨度、藻井与梯道原貌。')
  add('xingguo','兴国寺',-71,-73,[
    claim('account','考察文章将兴国寺置于北大街西、楼西街北。','survey'),
    claim('account','抗日战争纪念网所载 1941 年事件提到兴国寺，可核对寺名。','witness'),
    claim('illustration','院落、壁画和铁佛造型含艺术补足。','art')],
    '采用项目图中楼西街北侧位置。1941 年的记述未给出坐标。','未见 1937 年殿宇与原像测量记录。',
    '据场景街网定位，造像以第三方模型改作。','战前院界、殿宇尺度、铁佛和壁画原貌。')
  add('zixia','子夏庙与初小',50,-515,[
    claim('account','校史转述称 1917 年在子夏庙改建学校，转引 1936 年刘天成“初小设子夏庙”。','history'),
    claim('account','考察文章记子夏庙在上东门街北侧西端。','survey'),
    claim('illustration','前教室、后神龛是场景复原方案。','school')],
    '采用项目图中的堡北位置。','课室和桌椅未见原始量尺资料。',
    '将课堂与神龛布置在同一殿内，供参观。','校址沿革、教室分布与隔断位置。')
  add('kuixing','魁星楼',261,204.5,[
    claim('account','村志转引记魁星楼在东南堡墙上，六角、二层。','survey'),
    claim('account','李光培另记为边长约 3.5 米的方楼，内有旋梯，二层带廊。','memory'),
    claim('illustration','本版沿用六角平面，旋梯和回廊参考另一记述。两说暂不能互证。','plan'),
    claim('illustration','上楼路线及陈设按游览需要布置。','plan')],
    '按全堡图东南弧墙位置标示。','未见台基和楼高实测值。','顺场景弧墙安排楼座和登楼路线。','楼基坐标、层高、登楼方式。')
  for (const [id,name,x,z,where] of [
    ['g1','上东门',355,-457.5,'东墙北段'], ['g2','中东门',375,-283.7,'东墙中段'],
    ['g3','下东门',356,-10,'楼东街东端'], ['g4','正南门',-12.34,230,'正街南端'],
    ['g5','西南门',-288,230,'西南门街南端'], ['g6','上西门',-362.3,-516.8,'西墙北段'],
    ['g7','下西门',-375,-132,'下西门街西端']
  ]) {
    const tablet=['仁岩堡','中东门','晋阳','南门','沙河镇','上西门','下西门'][Number(id[1])-1]
    add(id,name,x,z,[
      claim('account','东三、西二、南二，北面无门。考察文章所列'+name+'门额为“'+tablet+'”。','survey'),
      claim('account','李光培记半圆砖券，宽 3 米、高 3.5 米，可通大车。'+(id==='g6'?'上西门另有瓮城，正门朝西、外门朝南。':''),'memory'),
      ...(id==='g5'?[claim('account','同一篇文章另有“沙河古镇”的写法。模型暂取“沙河鎮”。','survey')]:[]),
      ...(id==='g4'?[claim('account','同篇分别提到南门外西南方向的安国寺与门外土地庙。两处位置及战前存续情况需另核。','survey')]:[]),
      claim('account','报刊回忆也逐一列出七座城门。','newspaper'),
      claim('account','文中另记门内一侧有更房，台顶筑女儿墙、垛口、箭孔，每门正脊两端之间有四个陶俑。','memory'),
      claim('illustration','门楼外侧四处内宽外窄的箭孔、券砖排法、更房尺度和门扇细部为推定。','plan')],
      '取'+where+'的场景门洞中心。','采用宽 3 米、券顶高 3.5 米的通行断面。未见分门实测底稿。',
      '取场景街道穿墙位置，保留门名与相对方位。',name+'旧址、门额原貌、门洞与桥头尺寸。')
  }
  for(const [id,name,x,z] of [['lane-wang','王家巷',-147,-402],['lane-west','西巷',-105,-275]]) {
    add(id,name,x,z,[claim('report','项目街巷核对记录将此巷标作'+name+'。','plan'),
      ...(id==='lane-wang'?[claim('account','手绘图解读还列出王家巷。','survey')]:[])],
      '依全堡图正街西侧的地名标记。','未见巷宽、进深测绘记录。','沿场景街网安排步行路线。','旧巷口、走向与宅院分界。')
  }
  add('shops','正街商铺',0,14.86,[claim('illustration','布铺、粮杂铺的陈设与经营场景含艺术补足。','plan'),
    claim('account','考察文章转引旧志市集条目，仁岩集期为四、九日。','survey')],
    '取粮杂铺门前的街道位置。','未见铺面面宽和柜台尺寸记录。','按街边店铺与后院的使用关系布置。','商号、具体铺址、营业时间与院内布局。',
    {label:'商铺',dx:-91,dz:29})
  add('yard','正街民居',4.213,25.5,[claim('illustration','东西宅院、炕房与灶房展示生活场景。院落索引中的 469 个编号仅用于漫游。','plan'),
    claim('account','《仁岩访旧》记段家里院正房五间、东西厢房各三间，也提到门墙经过改动。','visit'),
    claim('illustration','以此为本村宽院的一个参照。普通院落的三间或五间、前廊、耳厦、厢房屋面及匠作分布均属推定，未将段家院指定给任何模型编号。','plan'),
    claim('account','考察文章转引民国二十五年统计为 578 户、2594 口。户数与住宅院数口径不同。','clans')],
    '图标示意正街东院一带。','未见院落测绘或房间尺度记录。','沿场景正街布置两院和室内陈设。','户主、院界、屋内陈设及年代。',
    {label:'民居',dx:28,dz:80})
  for(const [id,name,x,z,where] of [
    ['zhang-arch','张氏木牌楼',70,-481.99,'上东门街'],
    ['jia-arch','贾氏木牌楼',-288,116,'西南门街'],
    ['li-arch','李氏石牌楼',180,-10,'下东门街'],
    ['south-screen','西南门外照壁',-288,253.5,'西南门外'],
    ['baiyi','白衣庵',395.51,-473.38,'上东门外'],
    ['wudao','五道庙',393.1,-442.78,'上东门外'],
    ['zhenwu','真武庙',375.85,-10,'下东门外'],
    ['erlang','二郎神庙',-271.3,271.71,'西南门外'],
    ['nezha','哪吒李靖庙',-416.21,-148.5,'下西门外']
  ]){
    add(id,name,x,z,[
      claim('account','李光培的回忆在'+where+'记有'+(id==='south-screen'?'影壁':'一处'+name)+'。','memory'),
      claim('illustration','建筑细部与具体距离由场景补足。','plan')],
      '在'+where+'设置示意位置。','未见该处的同期测绘图。','按相邻街巷和门址安排，保留道路通行。','原址、体量、朝向及战前状况。')
  }
  add('pen','西墙竖笔',-359.77,-588.01,[
    claim('account','考察文章一处记西北角，另一处记下西门北侧堡墙顶。','survey'),
    claim('illustration','本版置于西墙偏北一段，顶端收尖。','plan')],
    '在西墙北段设游览点。','原塔座高度及笔身直径待考。','依据方位和形状描述安排。','具体墙段、年代与塔身比例。')
  const inferred=new Set(['caoline','side','hutong','chang','zhang','stage','middleleg','southeast'])
  const streets=plan.streets.map((s,i)=>({k:s.k,level:inferred.has(s.k)?'inferred':i<8?'main':'lane'}))
  const pending=[
    ['城隍庙、龙王庙、玉皇大帝庙','李光培提到三处庙名，未给出可辨认的院界。','memory'],
    ['正南门外观音庙','手绘图上的文字尚不能指明庙基。与其他观音庙的关系待考。','plan'],
    ['老圩坡常家墓祠','墓祠与常家祠堂是否同址，待核。','plan'],
    ['另两处祠堂','六处祠堂的说法留存，另两处的名称和位置未定。','history'],
    ['朱家庙街、前后爱屋街、前街、老虎窝巷','有旧名，未把名称套在现有小路上。','survey'],
    ['前漫巷、背漫巷','旧地名与手绘图的线段对应关系待核。','plan']
  ]
  return {sources,levels,records,streets,pending}
})()
