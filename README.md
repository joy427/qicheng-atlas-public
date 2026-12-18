# 企澄 Atlas

**A 股公司研究与行情复盘工具 · 公开版 v2.1.1**

[打开企澄](https://joy427.github.io/qicheng-atlas-public/)　·　[下载离线版](https://github.com/joy427/qicheng-atlas-public/releases/tag/v2.1.1-public)　·　[查看版本记录](https://github.com/joy427/qicheng-atlas-public/releases)　·　[反馈问题](https://github.com/joy427/qicheng-atlas-public/issues)

企澄把公司持股关系、宽基走势和单股形态放在同一个工作台里。查公司时可以顺着持股连线找上层股东，复盘时可以把 K 线停在某一天，检查当时有哪些信号、之后又在哪一天失效。

> **参考与致谢**
>
> 企澄的**宽基行情监测**借鉴了 [**icccccccccy/kuanji-watch**](https://github.com/icccccccccy/kuanji-watch) 的宽基指数跟踪和多周期复盘思路。感谢原项目作者。企澄独立实现了本页展示的交互和计算。

| 入口 | 可以做什么 | 数据范围 |
| --- | --- | --- |
| [公司与股权](https://joy427.github.io/qicheng-atlas-public/#directory) | 按名称、代码、交易所或行业检索，拖动三维股权图，核对单条持股关系 | 5,572 家公司，5,542 家有股东快照 |
| [宽基行情监测](https://joy427.github.io/qicheng-atlas-public/#kuanji) | 切换走势、日 K、均线与 PE 分位，对照成交量 | 6 组模拟指数，支持本地指数日线 |
| [形态筛选](https://joy427.github.io/qicheng-atlas-public/#patterns) | 选择复盘截止日，查看形态成立或失效的依据 | 3 组模拟案例，支持本地单股前复权日线 |

## 试一次股权穿透

打开 [华域汽车 · 600741](https://joy427.github.io/qicheng-atlas-public/#directory/600741)，先看 **直接股东**，再切到 **全部关系 · 2 层**。图中关系从 11 条展开到 33 条。选中一位上层股东，点击 **只看通往目标的路径**，即可查看它通过哪家公司与华域汽车相连。

拖动空白处可旋转图谱，拖动节点能移开遮挡的标签。点击连线可在图下方核对股东、被持股公司、比例与报告期。长名称可在下拉列表和股东表中查看。

[![企澄公开版中的华域汽车三维股东图](docs/equity.png)](https://joy427.github.io/qicheng-atlas-public/#directory/600741)

### 怎样理解股权数据

- 目录沿用 **2026 年 10 月 6 日**生成的公开快照。持股报告期为 **2026 年 6 月 30 日**。公开版升级不会自动改变报告期。
- 61,080 条记录中有 5,532 条“其他/公众股东”汇总项。汇总项代表一组股东。30 家公司缺少本期股东快照，仍可检索基本信息。
- 当企业股东与目录中唯一一家上市公司全称完全一致，且双方都有同一期数据时，图谱再展开一层。当前共 407 家可展开。持股比例以每条边指向的公司为分母。名称匹配不能单独证明最终受益权或实际控制权。
- 8 家公司的原始持股比例合计超过 100%。页面保留原值并提示核对，请以相应报告期的原始公告为准。
- 本次沿用原仓库的公司目录及持股分片。原版数据来源包括沪深北交易所公开目录、上市公司公开披露与 TuShare 整理数据。涉及转载及再分发时请核对相应来源的使用条件。

## 对照宽基价量和估值

打开 [宽基行情监测](https://joy427.github.io/qicheng-atlas-public/#kuanji)，选择 20、60、120 或 240 日窗口。沿图移动鼠标，或聚焦图表后按左右方向键，即可逐日读取价量。可以下载模拟 CSV 查看格式，再换成自己的文件。

**默认展示模拟行情。** PE 分位按截至所选日的连续 240 条记录计算，表示其中 PE 不高于当日值的比例。缺少足够记录或 PE 缺失时显示横线。

[![宽基行情监测的模拟指数、均线和成交量对照](docs/kuanji.png)](https://joy427.github.io/qicheng-atlas-public/#kuanji)

## 把一段 K 线停在信号当天

进入 [形态筛选](https://joy427.github.io/qicheng-atlas-public/#patterns)，点选 K 线或拖动滑杆。虚线标示复盘截止日，右侧灰区只用于事后对照，计算时仅使用截止日及以前的输入记录。

| 模拟案例 | 建议观察 |
| --- | --- |
| 岛型反转 | 查看进岛、离岛两侧缺口的共同价格区间，再检查后续低点是否回到岛内最高价。 |
| 等值双底 | 两次低点同为 11.09 元。切到最后一天，观察跌破支撑后原信号消失。 |
| 双星守底 | 把截止日往前移三天，再逐日向后观察同价低点的确认过程。 |

[![单股形态复盘的共同缺口标记和形态证据](docs/patterns.png)](https://joy427.github.io/qicheng-atlas-public/#patterns)

## 使用本地数据

选择模块里的 **导入本地 CSV**。使用 UTF-8、英文逗号和下列表头，每个文件只放一个标的。日期可用 `YYYYMMDD` 或 `YYYY-MM-DD`，不能重复。两种表头的最后一列都可省略。

| 模块 | 表头 | 单位及限制 |
| --- | --- | --- |
| 宽基 | `date,open,high,low,close,volume,pe` | 成交量用股，2 至 20,000 行，最多 5 MiB |
| 形态 | `date,open,high,low,close,volume,amount` | 股价用前复权价，成交量用手，成交额用千元，20 至 10,000 行，最多 2 MiB |

当前复权口径可能与历史时点的复权口径不同。单股复盘只核对量价条件，未包含全市场排名、财务数据、股东户数和板块联动。

## 版本与隐私

**网页版**可直接访问，无须注册。企业数据按需从本站读取。导入的 CSV 仅在当前浏览器内存中计算，移除文件或刷新页面即可清除。

**离线版**请在 [Releases](https://github.com/joy427/qicheng-atlas-public/releases/tag/v2.1.1-public) 的 Assets 下载 `Qicheng-Atlas-Public-v2.1.1-Offline.zip`，完整解压后用新版 Edge 或 Chrome 打开 `index.html`。保留各文件的相对位置。离线包和网页版功能相同，外部参考链接需要联网。GitHub 自动生成的 Source code 压缩包需要本地静态服务器。

**Owner 个人版**另有授权行情更新、全市场筛选、本期金股、市场情绪、政策题材和个人复盘库。本仓库仅发布公开版，不包含个人版安装包、私有服务配置、访问凭据或个人记录。

<details>
<summary>从仓库运行或自行生成离线版</summary>

在仓库根目录启动静态服务器，例如使用 Python 3 运行 `python -m http.server 8080 --bind 127.0.0.1`，然后打开 `http://127.0.0.1:8080/`。

也可使用 Node.js 22 或更新版本运行 `node scripts/build-offline.mjs`。脚本核对数据索引并把离线文件写入同级空目录 `Qicheng-Atlas-Offline`，无需账号或下载额外数据。

</details>

[第三方组件许可与致谢](THIRD_PARTY.md) · [报告使用问题](https://github.com/joy427/qicheng-atlas-public/issues)

本工具用于学习、研究和复盘。形态命中不代表收益概率，展示内容不构成投资建议。
