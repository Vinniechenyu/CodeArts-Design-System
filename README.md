# 码道设计系统 · 安装包实测版

GitHub Pages 根地址现在发布的是 **从安装包抽取的码道客户端（CodeArts 0.2.3）与码道 IDE（CodeArts Agent 26.11.300）设计系统**：

- **在线查看**：<https://vinniechenyu.github.io/CodeArts-Design-System/>
- 入口 `index.html`；数据在 `library/data.js`，客户端变量 `client/tokens.css`，IDE 主题 `ide/*_codeArts.json`
- 每个数值的出处与覆盖范围见站内「来源与口径」页；实屏核对记录见 `实屏核对.md`

下方的 **码道 Desktop & Web 设计系统 v1.4** 原样保留，入口为 `design-system.html`。

---

# 码道 Desktop & Web 设计系统 v1.4

面向 **Agent 工作台** 的设计系统：独立客户端与 Web 端共享同一套 Token、状态模型与组件语义。

> **在线查看（v1.4）**：<https://vinniechenyu.github.io/CodeArts-Design-System/design-system.html>
> **本地查看**：双击 **`design-system.html`**，无需安装任何东西。
>
> 它是整套系统的可视化目录，并内置**实时对比度核检**（切换主题会重算）。

---

## 目录里有什么

| 文件 | 说明 |
|---|---|
| **`DESIGN.md`** | **规范正文，唯一事实来源。** frontmatter 是机器可读的 Token（290 色 / 17 字体 / 190 组件），正文是使用规则与判据 |
| **`design-system.html`** | 可视化规范页。**由 `DESIGN.md` 生成**，不是手写的 —— 页面与规范不可能对不上 |
| `tools/generate.py` | 从 `DESIGN.md` 重新生成可视化页 |
| `tools/audit-contrast.py` | 按 WCAG 2.1 公式核算全部关键配对的对比度（**审规范自身**）|
| `tools/audit-consumer.py` | 对任意 HTML / CSS 实现跑一遍本规范（**审有没有照着做**）|

---

## 怎么用

**看规范** —— 打开 `design-system.html`。左侧导航覆盖色阶、语义别名、对比度核检、状态四态、组件与状态、代码域、图标色、数据可视化、玻璃表面、分类色、补充组件、字体、形状 / 间距 / 尺寸 / 层级 / 动效，以及最后的 **Dos & Don'ts**。

**取值实现** —— 读 `DESIGN.md` 的 frontmatter。分两层，**业务组件只引用第 2 层**：

```css
/* 第 1 层：色阶。主题切换只重写这一层 */
:root            { --gray-900: #4d4d4d; --purple-100: #f6f2fe; /* … */ }
[data-theme=dark]{ --gray-900: #c2c2c2; --purple-100: #1e1430; /* … */ }

/* 第 2 层：语义别名。主题无关，只写一次 */
:root { --text-secondary: var(--gray-900); --st-running-bg: var(--purple-100); }

/* 组件：只引用第 2 层 */
.chip.running { background: var(--st-running-bg); }
```

**组件样式里出现任何色阶名或色值，都视为违规。** 这条约束的收益是：新增组件不需要为 Dark 补色，新增主题也不改组件。

**改规范** —— 改 `DESIGN.md`，然后：

```bash
pip install pyyaml
python3 tools/audit-contrast.py   # 先核对比度，未达标会以非零码退出
python3 tools/generate.py         # 再重新生成可视化页
```

改动任一色值后**必须**重跑核检并把结果同步回 `DESIGN.md` 的「对比度实测」章节。不要凭阶数假设达标。

**核检实现** —— 规范只写在文档里是没有约束力的。交付前对实现跑一遍：

```bash
python3 tools/audit-consumer.py path/to/app.html          # 看报告
python3 tools/audit-consumer.py --strict path/to/app.html # 有 ERROR 即非零码退出，可接 CI
```

它从 `DESIGN.md` 取真值，规范一改口径自动跟着改。检查体系外色值、刻度外字号 / 圆角 / 层级 / 动效 / 字重、未定义的 CSS 变量、玻璃表面不透明度下限、最小字号。
**ERROR** = 与规范直接冲突；**WARN** = 需人工判断；**INFO** = 提示。

---

## 七个必须先理解的决定

这套系统里最容易被误解、也最容易被实现违反的七条：

**1 · 色彩严格闭合在六条自有色阶内**
`gray / blue / purple / green / amber / red`，任何位置都不得出现不属于这六条阶的色值。不要从编辑器主题、图标库或第三方设计系统直接抄色值 —— 它们多数与既有色阶只差十几个 RGB 单位，属于漂移而非需要。

**2 · 阶数编码用途，不只是明暗**
`100` 默认背景 → `200` Hover → `300` Active → `400` 默认边框 → `500` Hover 边框 → `600` Active 边框 / 焦点 → `700` 实色填充 → `800` 实色 Hover → `900` 次级文字 → `1000` 主要文字。新组件按这条规则推导取值，不必逐个手调。
**唯一例外**：Dark 主题的实色填充 Hover 不走 `700 → 800`（Dark 色阶越高越浅，会降对比度）。

**3 · 状态是四态，不是三态**
「运行中」必须与「已完成」分开表达 —— 这是长任务产品与普通表单产品最大的差别。Running 紫 / Waiting 琥珀 / Completed 绿 / Failed 红，归档是第五个 UI 态但**不是第五种颜色**。

**4 · 焦点态整个控件只能有一条可见描边，且尺寸不变**
有边框的控件（Input / Search / 输入区）焦点 = 把原边框换成中性 `focus-border`，**不加环**；无边框的控件（按钮 / 列表行 / Segment / Chip / Tab）才用双层焦点环。数的是**可见描边条数**，不是品牌色描边条数。

**5 · 代码域与任务状态同色不同形**
两者共用色相，靠**形态**区分：任务状态是填充 Chip，代码域只做中性底上的前景色与单字标记。文件树里不会出现任务 Chip，任务流里不会出现单字标记。**靠形态而非色相区分域，是这套系统能只用六条色阶闭合的前提。**

**6 · 玻璃表面的对比度按最差壁纸判定，不按当前壁纸判定**
`surface-glass` 是系统里唯一允许背景内容透出的表面。不透明度是**反推出来的**（Light ≥ `0.76` / Dark ≥ `0.78`），不是观感参数。玻璃只承载 `text-primary` 与 `text-secondary`，**`text-tertiary` 在任何可用不透明度下都不达标**。玻璃上的 Hover / Active 继续用既有 `alpha-*` 朝不透明方向叠加 —— 白叠白在浅色壁纸上会消失。

**7 · 闭合原则约束界面，不约束图画**
封面、样张、空状态插画、营销页可以突破六条色阶，代价是四条约束（不与状态色相邻、不承载信息、不进入交互态、必须双主题成对）。判据只有一条：**它能否被替换成一张 PNG 而不影响任何功能。** 能，就是插画；不能，就是界面，必须闭合。豁免靠**类名**兑现 —— 藏在 `.card-3` 里的插画色值等同于违规。

---

## 边界

- 品牌紫 `#834df0` 继承自码道 IDE 的品牌色，是既定约束，不在本规范的调整范围内。其余全部色值、尺寸、间距、圆角、布局与组件规则，都是码道客户端 / Web 的独立设计决策。
- 色阶结构（10 阶 + 阶数编码意图 + alpha 灰与实色灰分离）在**方法**上参考了 Vercel Geist 的公开设计系统，具体取值为独立设计。
- **本文件不得对外表述为码道 IDE 或 Geist 的官方参数。**
- 对比度数值由 `tools/audit-contrast.py` 按 WCAG 2.1 公式核算得出，非估计值。其中有意保留两项不达标：`text-disabled`（仅用于 Disabled 与 Placeholder，不承载信息）与状态 `400` 边框（仅承担分组修饰，不负责识别控件），说明见 `DESIGN.md` 无障碍章节。

---

## 说明

- 可视化页通过 CDN 加载 Inter 与 JetBrains Mono；离线环境会回退到系统字体，不影响阅读与取值。
- 页面为纯静态单文件，可直接放到任意静态服务器或内网共享。
- 工具脚本仅依赖 `pyyaml`，Python 3.8+。
