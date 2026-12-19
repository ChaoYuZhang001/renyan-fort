# 作品署名与许可

## 造像

下列三维作品遵循 [Creative Commons 署名 4.0 国际许可](https://creativecommons.org/licenses/by/4.0/)。本漫游对网格做了简化、压缩、缩放和材质调整。它们用于表现造像的造型与工艺，不能据此认定当地原像的面貌。原作者没有为本项目背书。

| 作品与来源 | 原作者 | 在漫游中的改作 |
| --- | --- | --- |
| [Guanyin](https://sketchfab.com/3d-models/guanyin-4b0410c196c6475ba85d527966ea00b6) | Diana Liu | 按场景需要调整造像比例与设色 |
| [GuanYu](https://sketchfab.com/3d-models/guanyu-f8ae0971ad4d4e91a724fc06bd701b08) | Diana Liu | 调整比例和表面材质 |
| [Gilt bronze statuette of Sakyamuni Buddha](https://sketchfab.com/3d-models/gilt-bronze-statuette-of-sakyamuni-buddha-7d0cbc0e0d034e63a02274ab8af70eee) | Di Luo 罗迪 | 改为灰黑铁色，调整比例与底座 |

## 建筑与生活材质

部分纹理取材自 [Poly Haven](https://polyhaven.com/)，依据 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 使用，经过裁切、调色、缩放或法线处理。

- [brick_wall_08](https://polyhaven.com/a/brick_wall_08) · Amal Kumar
- [brown_mud_dry](https://polyhaven.com/a/brown_mud_dry) · Rob Tuytel
- [dirt_floor](https://polyhaven.com/a/dirt_floor) · eye-candy.xyz
- [fine_grained_wood](https://polyhaven.com/a/fine_grained_wood) · Rob Tuytel
- [rough_linen](https://polyhaven.com/a/rough_linen) · colormass, Rico Cilliers
- [rough_plaster_03](https://polyhaven.com/a/rough_plaster_03) · Rob Tuytel
- [rough_wood](https://polyhaven.com/a/rough_wood) · Rob Tuytel
- [sandstone_cracks](https://polyhaven.com/a/sandstone_cracks) · Rob Tuytel
- [stone_pavers](https://polyhaven.com/a/stone_pavers) · Amal Kumar
- [wood_table_worn](https://polyhaven.com/a/wood_table_worn) · Dimitrios Savva, Rico Cilliers
- [yellow_plaster](https://polyhaven.com/a/yellow_plaster) · Rob Tuytel

### 纹理文件对照

下表以 [scene.json](docs/scene.json) 中的原图为准，文件位于 [docs/assets](docs/assets/)。中低画质的缩放版本按 [纹理清单](docs/textures/index.json) 追溯到同一原图。模型署名依据 Sketchfab 模型接口提供的作品名、作者、CC BY 4.0 许可与作品地址，材质作者按 Poly Haven 的资源信息核对。

原始制作记录尚缺。为缩小核查范围，将原图与上列公开材质的 1K 漫反射图和 OpenGL 法线图缩至 64 × 64，按 RGB 各通道去均值、除以标准差后比较对应像素。“纹理吻合”表示颜色与法线图各自的最高相关系数均大于 0.7，且指向同一素材。该结果仅说明图案匹配，尚需原始工程确认来源和加工过程。“候选”依据局部相似性、用材及成对贴图的用途列出，均待核。“待核”表示仅能确定场景用途。wood_table_worn 暂无可靠文件对应关系。

| 文件名 | 场景引用 | 用途 | 来源核查 |
| --- | --- | --- | --- |
| `poplar-b14e2c1fac98.webp` | `poplarBark` | 杨树树皮 | 待核 |
| `poplar-ddf43059f484.webp` | `poplarBarkN` | 树皮法线 | 待核 |
| `poplar-edcafa2b0a49.webp` | `poplarLeaf` | 杨树叶 | 待核 |
| `poplar-f3539f5f7ead.webp` | `poplarMeadow` | 林下草地 | 待核 |
| `surface-d1e6644fb742.webp` | `bluecloth` | 蓝布 | 待核 |
| `surface-76e4ef90f7b1.webp` | `redcloth` | 红布 | 待核 |
| `surface-f813aae26578.webp` | `striped` | 条纹布 | 待核 |
| `surface-b8c1a1c172da.jpg` | `reedmat` | 席面 | 待核 |
| `surface-875a68c1cfbb.jpg` | `ambient` | 环境光 | 待核 |
| `surface-40a0cba69cde.jpg` | `mist` | 薄雾 | 待核 |
| `surface-18c9036ed4ee.webp` | `patina` | 旧化表面 | 待核 |
| `surface-e6e4c46758ea.jpg` | `slab` | 板面 | 待核 |
| `surface-d2d400be574a.webp` | `flower23` | 花布 | 待核 |
| `surface-0df00fadf86b.webp` | `gingham23` | 格布 | 待核 |
| `surface-5f2b8b8e4e8b.webp` | `baseLight23` | 地面光照 | 待核 |
| `surface-a6ccad5d7177.webp` | `buildingLight23` | 建筑光照 | 待核 |
| `surface-6eddc1517685.jpg` | `stamp27` | 上东门门额 | 待核 |
| `surface-b9aaf32404cf.jpg` | `stamp27` | 上东门门额凹凸 | 待核 |
| `surface-cf59c18fb32f.webp` | `sakyamuni22` | 兴国寺铁佛 | 对应 Di Luo 罗迪的释迦牟尼造像，贴图原始版本待核 |
| `surface-4c5784733ec8.png` | `bakedTile24N` | 瓦面法线 | 待核 |
| `surface-f664ba3abc3b.jpg` | `bakedTile24` | 瓦面 | 待核 |
| `surface-0a31567d1257.png` | `field28` | 田地 | 待核 |
| `surface-67641f2c2748.png` | `routes24` | 道路 | 待核 |
| `surface-9657e57eae86.jpg` | `fresco22` | 殿内壁画 | 待核 |
| `surface-df6c8c36bc02.webp` | `pavers` | 地砖 | 纹理吻合 · stone_pavers |
| `surface-ae0cc5d4725a.webp` | `paversN` | 地砖法线 | 纹理吻合 · stone_pavers |
| `surface-99a77065c3c1.webp` | `kiln` | 窑砖 | 候选 · brick_wall_08 |
| `surface-808a5b6656b2.webp` | `kilnN` | 窑砖法线 | 候选 · brick_wall_08 |
| `surface-792e1a2de44d.webp` | `earth` | 土面 | 候选 · dirt_floor |
| `surface-4310f8a1b6a3.webp` | `earthN` | 土面法线 | 候选 · dirt_floor |
| `surface-aa7fccbf4e2d.webp` | `earthwall` | 土墙 | 候选 · yellow_plaster |
| `surface-a9d69926c359.webp` | `earthwallN` | 土墙法线 | 候选 · yellow_plaster |
| `surface-73bb3bd51e30.webp` | `granite` | 石面 | 候选 · rough_plaster_03 |
| `surface-3fbb04705699.webp` | `graniteN` | 石面法线 | 候选 · rough_plaster_03 |
| `surface-8429f9b0a713.webp` | `timber` | 木材 | 候选 · rough_wood |
| `surface-ea6f91b140e6.webp` | `timberN` | 木材法线 | 候选 · rough_wood |
| `surface-12e0207879e7.webp` | `gravel23` | 碎土地 | 纹理吻合 · brown_mud_dry |
| `surface-3ca848d26572.webp` | `gravel23N` | 碎土地法线 | 纹理吻合 · brown_mud_dry |
| `surface-9e48e433a749.webp` | `lime23` | 灰泥 | 候选 · rough_plaster_03、sandstone_cracks |
| `surface-571ddcba46cb.webp` | `lime23N` | 灰泥法线 | 候选 · rough_plaster_03、sandstone_cracks |
| `surface-04365fd3faef.webp` | `linen23` | 麻布 | 候选 · rough_linen |
| `surface-262599421177.webp` | `linen23N` | 麻布法线 | 候选 · rough_linen |
| `surface-ee83f37eec6f.webp` | `oiled23` | 油木 | 候选 · fine_grained_wood |
| `surface-78a6e10e2b7b.webp` | `oiled23N` | 油木法线 | 候选 · fine_grained_wood |
| `surface-e3ff0f0421f6.webp` | `rough23` | 粗木 | 纹理吻合 · rough_wood |
| `surface-97c9a05acd2c.webp` | `rough23N` | 粗木法线 | 纹理吻合 · rough_wood |

## 字体与渲染

- 首页标题使用 Google Fonts 提供的 Noto Serif SC 字符子集，遵循 [SIL Open Font License 1.1](docs/OFL.txt)。
- 漫游使用 [Three.js r160](https://github.com/mrdoob/three.js/tree/r160)。[发布文件](docs/three.min.js) 保留 MIT 许可和原版权声明。

以下为 Three.js 许可原文。

The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
