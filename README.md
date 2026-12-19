# 走进仁岩堡

[打开漫游首页](https://chaoyuzhang001.github.io/renyan-fort/) · [从正街进入](https://chaoyuzhang001.github.io/renyan-fort/walk.html#street) · [十亩杨树林](https://chaoyuzhang001.github.io/renyan-fort/walk.html#poplars) · [沿街走一圈](https://chaoyuzhang001.github.io/renyan-fort/walk.html#walk)

在山西汾阳，沿正街穿过市楼，向西拐两道弯，就到了下西门。这份三维漫游呈现约 1937 年的仁岩堡。可以沿堡墙绕行七门，进院、逛铺、登楼，也可以在首页先看全堡图和街景。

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

街路与地标参考张树仁《1940年前仁岩村街道示意图》、《仁岩村志》摘录、《仁岩村考察记述》及本地回忆。院落布局、室内陈设、梯道、造像细节和生活场景含艺术复原。导览图标示三维场景内的相对位置，不能用于测绘或权属认定。

李光回忆“在我们房子西面，种有十亩杨树林子”，见[抗日战争纪念网所录口述](https://www.krzzjn.com/show-608-34981.html)。漫游按约十亩表现战前林地，暂放村西堡外，原址、林界与株数待核。[从下西门走进林间](https://chaoyuzhang001.github.io/renyan-fort/walk.html#walk-poplars)。

堡墙为夯土芯、外包青砖。本版按内外两面包砖复原，内侧包砖范围和厚度待核。南墙石阶供漫游登城，旧时梯道的数量和位置尚待考。

三处祠堂　按一丈约 3.2 米换算，李氏祠堂东西约 32 米、南北约 96 米，张氏宗祠东西约 16 米、南北约 38.4 米。曹氏祠堂记在西南门街丁字口东南角，旧街口的确切位置待核。

## 在本机浏览

这是一个静态站点。使用支持 WebGL 2 和 DecompressionStream 的新版浏览器。在仓库根目录启动 HTTP 服务即可运行。

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

打开 [本机首页](http://127.0.0.1:8000/)。首页按需加载预览图，进入三维漫游后才会读取模型和纹理，首次载入约 39 MB。站点通过相对路径读取同源资源。

## 文件

- `docs/index.html`、`index.css`、`index.js` 提供首页、场景图和全堡导览。
- `docs/walk.html`、`walk.css`、`start.js` 负责漫游界面、资源加载和错误提示。
- `docs/tour.js` 构建建筑和街景，处理通行、开门、导览、照明和风与水的动态。
- `docs/poplar.js` 生成林地、杨树、林下草叶与步行路线。林地及视点由同一中心点定位。
- `docs/scene.json` 记录素材路径、字节数与网格偏移。`docs/assets/` 存放压缩网格、纹理和构件数据。

GitHub Pages 从 `main` 分支的 `/docs` 发布。运行 `node tests/check.mjs` 可检查本地资源、网格和站内链接。第三方素材来源和许可见 [作品署名](NOTICE.md)。
