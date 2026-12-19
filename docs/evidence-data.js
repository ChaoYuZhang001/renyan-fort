// 场景坐标以市楼为原点，X 向东，Z 向南。地图锚点和入场视点用途不同。
// 每个判断各有依据，对象的主标签只概括地图上最需要提示的一项。
window.fortEvidence = (() => {
  const sources = {
    witness: {
      title:'抗日战争纪念网《日军在吕梁制造的历次大惨案》',
      page:'网页无页码，检索“在我们房子西面”或“兴国寺已被”',
      url:'https://www.krzzjn.com/show-608-34981.html'
    },
    plan: {
      title:'项目全堡图与复原说明',
      page:'首页「全堡图」「复原依据」。项目列有张树仁《1940年前仁岩村街道示意图》、《仁岩村志》摘录与《仁岩村考察记述》，未附各地标对应的原图、版次或页码。'
    },
    walls: {title:'项目复原说明', page:'「堡墙」段，原始出处与页码待补。'},
    shrines: {title:'项目复原说明', page:'「三处祠堂」段，原始丈数出处、旧街图与页码待补。'},
    school: {title:'项目漫游导览', page:'「子夏庙」初小说明，校史原文与页码待补。'},
    art: {title:'项目复原说明与作品署名', page:'「三维作品与署名」段。三维素材只能说明改作过程。'}
  }
  const levels = {account:'原文可查', report:'项目转述', estimate:'推算', illustration:'示意'}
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
    claim('report','项目记为夯土芯、外包青砖。','walls'),
    claim('illustration','漫游在内外两面铺青砖，内侧做法尚待核实。','walls')],
    '图标在北墙，说明适用于整圈堡墙。','未见内侧包砖厚度或分段范围的实测资料。',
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
      claim('illustration','院界与院内单体的分布均为推定。','plan')],
      where+'，图标取场景院落中部。','东西约 '+w*3.2+' 米，南北约 '+(d*3.2).toFixed(1).replace(/\.0$/,'')+' 米。',
      '由项目所列尺寸反推约 '+w+' 丈 × '+d+' 丈。尚缺原始丈数记录与当地尺制核对。','原始丈数、丈尺标准、院界与各进平面。')
  }
  add('clan-cao','曹氏祠堂',-236,166,[
    claim('illustration','旧街口未定位，图中祠址为示意。','shrines'),
    claim('report','项目转述“西南门街丁字口东南角”。','shrines')],
    '暂放西南门街东侧。','未见历史尺寸，院落大小仅为场景设定。',
    '依方位描述在场景街网中选择示意点。','丁字口对应哪段街道、原址和院界。')
  add('clan-chang','常氏祠堂',-262,-87,[
    claim('illustration','全堡图标出常家祠堂，尚缺对应的史料摘录。','plan')],
    '依项目地图，位于下西门街以南。','未见原始量尺资料。',
    '用场景院落位置标示，未作历史坐标换算。','祠址、院界、开间与沿革。')
  add('street','市楼与正街',0,0,[
    claim('report','项目记述市楼在堡内偏南，四面券洞连通街市。','plan'),
    claim('illustration','梯道与室内陈设含艺术复原。','plan')],
    '全堡图以市楼十字口为原点。','券洞、楼层与楼顶尺寸未见测绘底稿。',
    '按街巷相交关系组织券洞与通行线。','各层标高、券洞跨度、藻井与梯道原貌。')
  add('xingguo','兴国寺',-71,-73,[
    claim('account','抗日战争纪念网所载 1941 年事件提到兴国寺，可核对寺名。','witness'),
    claim('illustration','院落、壁画和铁佛造型含艺术补足。','art')],
    '采用项目图中楼西街北侧位置。1941 年的记述未给出坐标。','未见 1937 年殿宇与原像测量记录。',
    '据场景街网定位，造像以第三方模型改作。','战前院界、殿宇尺度、铁佛和壁画原貌。')
  add('zixia','子夏庙与初小',50,-515,[
    claim('report','漫游导览称 1936 年初小设在子夏庙。','school'),
    claim('illustration','前教室、后神龛是场景复原方案。','school')],
    '采用项目图中的堡北位置。','课室和桌椅未见原始量尺资料。',
    '将课堂与神龛布置在同一殿内，供参观。','校址沿革、教室分布与隔断位置。')
  add('kuixing','魁星楼',261,204.5,[
    claim('report','项目在东南弧墙上标出魁星楼。','plan'),
    claim('illustration','上楼路线及陈设按游览需要布置。','plan')],
    '按全堡图东南弧墙位置标示。','未见台基和楼高实测值。','顺场景弧墙安排楼座和登楼路线。','楼基坐标、层高、登楼方式。')
  for (const [id,name,x,z,where] of [
    ['g1','上东门',355,-457.5,'东墙北段'], ['g2','中东门',375,-283.7,'东墙中段'],
    ['g3','下东门',356,-10,'楼东街东端'], ['g4','正南门',-12.34,230,'正街南端'],
    ['g5','西南门',-288,230,'西南门街南端'], ['g6','上西门',-362.3,-516.8,'西墙北段'],
    ['g7','下西门',-375,-132,'下西门街西端']
  ]) {
    add(id,name,x,z,[
      claim('report','项目全堡图在'+where+'标出'+name+'。','plan'),
      claim('illustration','门洞、门扇和通行空间按场景需要复原。','plan')],
      '取'+where+'的场景门洞中心。','门宽、净高和墙厚未见实测底稿。',
      '取场景街道穿墙位置，保留门名与相对方位。',name+'旧址、门额原貌、门洞与桥头尺寸。')
  }
  for(const [id,name,x,z] of [['lane-wang','王家巷',-147,-402],['lane-west','西巷',-105,-275]]) {
    add(id,name,x,z,[claim('report','项目图中标有'+name+'，未附对应原图局部。','plan')],
      '依全堡图正街西侧的地名标记。','未见巷宽、进深测绘记录。','沿场景街网安排步行路线。','旧巷口、走向与宅院分界。')
  }
  add('shops','正街商铺',0,14.86,[claim('illustration','布铺、粮杂铺的陈设与经营场景含艺术补足。','plan')],
    '取粮杂铺门前的街道位置。','未见铺面面宽和柜台尺寸记录。','按街边店铺与后院的使用关系布置。','商号、具体铺址、营业时间与院内布局。',
    {label:'商铺',dx:-91,dz:29})
  add('yard','正街民居',4.213,25.5,[claim('illustration','东西宅院、炕房与灶房展示生活场景。','plan')],
    '图标示意正街东院一带。','未见院落测绘或房间尺度记录。','沿场景正街布置两院和室内陈设。','户主、院界、屋内陈设及年代。',
    {label:'民居',dx:28,dz:80})
  return {sources,levels,records}
})()
