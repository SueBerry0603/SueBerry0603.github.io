# SueBerry 游戏系统策划作品集

## 浏览

将整个压缩包解压，再用浏览器打开 [首页](index.html)。五个项目、三款网页试玩、游戏经历和拆解全文都可离线使用。访问 B 站视频、GitHub 主页及更多拆解时需要联网。

| 页面 | 展示内容 |
| --- | --- |
| [首页](index.html) | 切换作品视图，进入项目、试玩、游戏经历或拆解 |
| [增生](emergence.html) | 从场景、记忆和失控机制看世界观，另有 [B 站视频](https://www.bilibili.com/video/BV1Hfne6WEVW/) |
| [一间窑坊](kiln.html) | 演示六道制瓷工序，介绍手作、分工、库存和委托 |
| [幸运增量](lucky.html) | 抽卡体验与成长节奏，进入[网页试玩](play-lucky.html) |
| [星翼远征](starwing.html) | 挂机游戏的有效成长周期，进入[网页试玩](play-starwing.html) |
| [暮林遗迹](duskwood.html) | 装备构成、装备循环与实战体验，查看[单件拆解](duskwood.html#mechanic)、[打开工作台](play-duskwood.html)或[下载项目 PDF](assets/duskwood/equipment.pdf) |
| [游戏经历](index.html#experience) | 四个分类选看 12 款游戏的时长、成就与排位 |
| [货币战争拆解](teardown.html) | 五页图文，支持缩放、翻页、切换文字版和下载 [PDF 原文](assets/research/currency-war.pdf) |
| [关于我](about.html) | 设计关注点、游戏经历和 [GitHub 主页](https://github.com/SueBerry0603) |

五个项目页均设有项目总览、核心循环、实机画面和系统介绍。桌面端把规则设计与玩家选择并排列出，手机端按系统逐项展示。点击「实机截图」或项目中的游戏画面打开大图。手机左右滑动切图，电脑可用方向键，Esc 关闭。

## 试玩与阅读

- 《幸运增量》可以点击或按空格开包，结算后通过技能树升级。长按卡包可以蓄力。
- 《星翼远征》自动战斗。拖动仓库装备到棋盘，或点击「快速装配」。网页试玩的「迷你模式」在页内收起机库，点击「展开」即可恢复。Windows 桌面置顶属于独立客户端功能。
- 《暮林遗迹》从装备构成开始。点击「穿戴出战」即可挑战守卫，战利品存入仓库。点击「设计解读」查看每项机制对应的玩家选择。
- 试玩存档保存在当前浏览器本地，与原项目的存档分开。更换浏览器、访问地址或清理浏览器数据可能影响进度。
- 拆解阅读页支持左右方向键翻页，手机默认使用图文重排版。点击「原版」即可对照原页。另见 [更多拆解](https://github.com/SueBerry0603/game-teardown-skill)。

## 维护

本目录为静态网站。网站内容来自 2026 年 12 月 18 日的《SueBerry-作品集网站全站文案》。各页面使用独立 HTML，配色和布局见 `styles.css` 和 `portfolio.css`，图集、演示和阅读器见 `site.js` 和 `portfolio.js`。项目介绍页的布局与中文排版见 `casebook.css` 和 `casebook.js`。三款试玩随站放在 `play/` 下。部署时保留本目录的结构。

《暮林遗迹》案例页使用 duskwood.css 和 duskwood.js。试玩存档使用 portfolio-duskwood 前缀。

## 素材

- 游戏经历按全站文案中的小时、天、年显示。配图取自游戏官网和官方商店，原始尺寸及链接见下表。图片仅用于介绍个人游玩经历，相关美术与商标归原权利人所有。拆解页保留了原始 PDF。

- 《增生》与《一间窑坊》的预览取自各自的游戏启动页。《幸运增量》的红色卡包截自网页试玩版。首页风景与《星翼远征》封面为 AI 生成的主题插画，战机造型参考了项目中的白隼。正文实机图集取自五个游戏的项目资料。
- 《一间窑坊》为两人协作项目。《幸运增量》开包表现基于 SimpleMkt 的 PRISM。许可文件见 [PRISM](assets/licenses/Prism.txt)、[Fusion Pixel](assets/licenses/Fusion-Pixel.txt) 和 [Noto Sans SC](assets/licenses/Noto-Sans-SC.txt)。
- 版式调研参考了 [PLAYTRACE](https://www.framer.com/marketplace/templates/playtrace-5-0/) 的游戏设计案例结构，以及 [Vernissage](https://www.framer.com/marketplace/templates/vernissage/) 的图集呈现。网站为独立编写的 HTML、CSS 和 JavaScript。
- 项目介绍页调研参考了[叶子恒的横版射击案例](https://www.yzhportfolio.com/projects/unity-2d-platform-shooter)中关卡推进与实机画面的对应关系，以及 [Daniel Tvete 的 Wasteland Hero 案例](https://www.danieltvete.com/portfolio/wasteland-hero)中对个人设计工作的梳理。循环图与像素图标按本作品集的四个项目绘制。

## 游戏经历配图来源

| 游戏 | 官方页面 | 官方图片与分辨率 |
| --- | --- | --- |
| 星际战甲 | [playstation.com](https://www.playstation.com/en-us/games/warframe/) | [1600 × 1549](https://gmedia.playstation.com/is/image/SIEPDC/warframe-aotz-mobile-01-en-26apr22?$1600px$) |
| 原神 | [playstation.com](https://www.playstation.com/en-us/games/genshin-impact/) | [1600 × 1549](https://gmedia.playstation.com/is/image/SIEPDC/genshin-impact-v7-hero-mobile-01-en-04aug26?$1600px$) |
| 部落冲突 | [supercell.com](https://supercell.com/en/games/clashofclans/) | [1681 × 729](https://supercell.com/images/ae58a39e76410b4ae9c2bea65d4a584d/hero_bg_clashofclans_.fae7c799.jpg) |
| CS2 | [store.steampowered.com](https://store.steampowered.com/app/730/) | [1920 × 620](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/library_hero.jpg) |
| 守望先锋 | [store.steampowered.com](https://store.steampowered.com/app/2357570/) | [1920 × 620](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2357570/library_hero.jpg) |
| Apex 英雄 | [store.steampowered.com](https://store.steampowered.com/app/1172470/) | [1920 × 620](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172470/library_hero.jpg) |
| 崩坏：星穹铁道 | [playstation.com](https://www.playstation.com/en-us/games/honkai-star-rail/) | [1600 × 1549](https://gmedia.playstation.com/is/image/SIEPDC/HonkaiStarRail-4-2-hero-mobile-01-en-14apr26?$1600px$) |
| 赛博朋克 2077 | [store.steampowered.com](https://store.steampowered.com/app/1091500/) | [1920 × 620](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg) |
| 光与影：33号远征队 | [store.steampowered.com](https://store.steampowered.com/app/1903340/) | [1920 × 620](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1903340/library_hero.jpg) |
| 死亡细胞 | [dead-cells.com](https://dead-cells.com/) | [1438 × 810](https://dead-cells.com/img/screen_fb.jpg) |
| 墨境 | [store.steampowered.com](https://store.steampowered.com/app/2597080/) | [1920 × 620](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2597080/library_hero.jpg) |
| 哈迪斯 | [store.steampowered.com](https://store.steampowered.com/app/1145360/) | [1920 × 620](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145360/library_hero.jpg) |
