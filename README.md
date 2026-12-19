# 走进仁岩堡

[打开漫游首页](https://chaoyuzhang001.github.io/renyan-fort/) · [从正街进入](https://chaoyuzhang001.github.io/renyan-fort/walk.html#street) · [十亩杨树林](https://chaoyuzhang001.github.io/renyan-fort/walk.html#poplars) · [沿街走一圈](https://chaoyuzhang001.github.io/renyan-fort/walk.html#walk)

在山西汾阳，沿正街穿过市楼，向西拐两道弯，就到了下西门。本项目是约 1937 年仁岩堡历史场景的概念复原。可以沿堡墙绕行七门，进院、逛铺、登楼，也可以在首页先看全堡图和街景。

![从正街望向市楼](docs/dusk.webp)

## 怎样走

电脑上拖动画面环顾，手机上用左下角摇杆行走。在“去哪里”里可以直接选一处院落，也可以跟随导览，随时停下。

| 操作 | 键盘 |
| --- | --- |
| 行走、转身 | W A S D 或方向键 |
| 找附近的门、开关门 | B、G |
| 登楼或下楼 | E |
| 全堡图 | M |
| 切换时辰、暂停或恢复风与水的动态 | T、V |
| 显示或隐藏界面 | H |
| 停止自动行走 | Esc |

## 关于复原

在首页或漫游的“全堡图”里打开“依据图层”，点地点看资料、坐标、尺度、推算方法及待核事项。29 条地点记录按具体说法分为“原文可查”“项目转述”“推算”“示意”。图标颜色只代表主条目。某一处地名有原文记录，不代表它的坐标、轮廓或内设都经过考证。原始版次和页码缺失处已注明待补。

街路与地标参考张树仁《1940年前仁岩村街道示意图》、《仁岩村志》摘录、《仁岩村考察记述》及本地回忆。院落布局、室内陈设、梯道、造像细节和生活场景含艺术复原。导览图标示三维场景内的相对位置，不能用于测绘或权属认定。

李光回忆“在我们房子西面，种有十亩杨树林子”，见[抗日战争纪念网所录口述](https://www.krzzjn.com/show-608-34981.html)。漫游按约十亩表现战前林地，暂放村西堡外，原址、林界与株数待核。[从下西门走进林间](https://chaoyuzhang001.github.io/renyan-fort/walk.html#walk-poplars)。

堡墙为夯土芯、外包青砖。本版按内外两面包砖复原，内侧包砖范围和厚度待核。七门附近和北墙中段各设一处示意石阶。八处统一沿用 39 级、高差 7 米的漫游模型，旧时梯道数量、位置、材质与尺寸尚待考。

在全堡图点赭黄色石阶标记，或从“去哪里”选择梯脚。按 E 或点“登城墙”上行，到墙顶再按 E 可沿原梯下墙。也可直接打开[南墙石阶](https://chaoyuzhang001.github.io/renyan-fort/walk.html#wall)、[北墙石阶](https://chaoyuzhang001.github.io/renyan-fort/walk.html#wall-north)或[绕行七门](https://chaoyuzhang001.github.io/renyan-fort/walk.html#circuit)。

三处祠堂　按一丈约 3.2 米换算，李氏祠堂东西约 32 米、南北约 96 米，张氏宗祠东西约 16 米、南北约 38.4 米。曹氏祠堂记在西南门街丁字口东南角，旧街口的确切位置待核。

## 在本机浏览

这是一个静态站点。使用支持 WebGL 2 和 DecompressionStream 的新版浏览器。在仓库根目录启动 HTTP 服务即可运行。

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

打开 [本机首页](http://127.0.0.1:8000/) 或 [正街](http://127.0.0.1:8000/walk.html#street)。在加载页或“关于”里切换画质会重新载入当前网址。移动设备、软件渲染和资源受限的设备默认使用低档。分级参考指针类型、视口、CPU 核心数、浏览器报告的内存和 WebGL 能力，无法直接读出显存余量。

| 画质 | 正街初始场景资源 | 全部 46 张纹理估算 | 阴影贴图 | 水面反射 |
| --- | ---: | ---: | ---: | --- |
| [低](http://127.0.0.1:8000/walk.html?quality=low#street) | 8.10 MB | 75.5 MiB | 关闭 | 关闭 |
| [中](http://127.0.0.1:8000/walk.html?quality=medium#street) | 15.86 MB | 268.0 MiB | 1024 | 关闭 |
| [高](http://127.0.0.1:8000/walk.html?quality=high#street) | 17.86 MB | 423.4 MiB | 3072 | 桌面开启 |

初始资源只统计压缩网格、构件和图片，不含页面代码、清单和封面。原先相同口径为 38.85 MB。纹理按 RGBA8 加完整 mipmap 估算，实际显存还受几何、程序纹理、帧缓冲等影响。手机手动切到高档时仍关闭反射和抗锯齿，阴影上限为 1024。

正街先加载共用建筑及造像简模。靠近时按实例位置下载对应造像细模包，离开后释放细模。兴国寺造像和杨林各自按距离首次载入。其他程序生成的建筑仍在启动时构建。原稿文件保留在站点供高档与按需加载使用。

在 HTTPS 或本机打开漫游后，浏览器会缓存页面及已请求的资源。首次载入完成后可断网重访相同画质下已缓存的场景。未到访地区、切换画质、浏览器清理缓存或站点更新都可能需要联网。资源下载或解码失败时，页面列出路径及纹理名称，联网后可点“重试缺失文件”。WebGL 暂时中断时保留视点，若浏览器未能恢复，可点“重新载入”。诊断记录保存在当前页的 `window.fortData.errors`，并通过 `forterror` 事件提供，不向服务器发送。

## 文件

- `docs/index.html`、`index.css`、`index.js` 提供首页、场景图和全堡导览。
- `docs/walk.html`、`walk.css`、`start.js` 负责漫游界面、资源加载和错误提示。
- `src/tour/` 的 40 个源文件按 `src/modules.json` 的顺序合成 `docs/tour.js`。它们共享原有脚本作用域，保留页面按钮调用的函数名。修改源文件后运行构建。
- `docs/plan.js` 为堡墙、七门、八处登城点、街巷和两户院门提供共用平面数据，供场景、通行、导览或地图使用。其他住宅和寺庙的细部仍有单独的碰撞规则。
- `docs/evidence-data.js` 记录地点和资料，`evidence.js` 与 `evidence.css` 提供两张地图上的依据图层。
- `docs/poplar.js` 生成林地、杨树、林下草叶与步行路线。林地及视点由同一中心点定位。
- `docs/scene.json` 记录素材路径、字节数与网格偏移。`docs/assets/` 存放压缩网格、纹理和构件数据。

- `docs/textures/index.json` 对应各档纹理及原图。`docs/lod/index.json` 对应简模、细模包和分区构件。`src/sw.js` 提供离线缓存逻辑，构建时按页面和清单内容生成版本。

## 构建与验证

使用 Node.js 22，在仓库根目录运行以下命令。

```sh
npm ci
npm run build
npm test
npx playwright install --only-shell chromium
npm run test:browser
```

构建会同步首页地图、合并漫游源码、生成离线脚本。发布资源已随仓库提供。更新原始网格或构件后运行 `npm run meshes`。更新图片后运行 `npm run textures`，生成环境为 Python 3.11 以上和 Pillow 12.2.0。随后重新构建并验证。仅浏览页面无需安装开发依赖。

静态检查覆盖原始及派生资源、构建一致性、地图、通行和复原依据。浏览器测试从站点子目录启动 Chromium，使用 SwiftShader 检查桌面和触屏视口的首帧、截图差异、下载清单、分区切换、损坏纹理重试、地图跳转、开关门、登楼、八处石阶往返、上下文恢复和离线刷新。门和楼梯由键盘触发，使用固定模拟步长验证终点。触屏仿真不能替代手机真机帧率与长时间内存测试。确认画面变更后可用 `node tests/browser.mjs --update` 更新基线。

GitHub Pages 从 `main` 分支的 `/docs` 发布。第三方素材来源和许可见 [作品署名](NOTICE.md)。
