---
version: 1.4
name: "码道 Desktop & Web"
description: "码道独立客户端与 Web 端设计系统。中性灰承载界面层级，紫色只承载品牌与活动态；Light / Dark 双主题共享同一套阶数语义。"
colors:
  # ── 机器可读语义别名：组件只引用这一层 ──────────────────
  # brand 是**有意的主题无关锚点**：两个主题同值，故写字面量而不指向 light-* 命名空间
  # （若指向 light-purple-600，将来单独调 dark 色阶时 Dark 侧会静默沿用 Light 值）。
  brand: "#834df0"
  # primary 只是给外部工具读取的「主色」入口，等同 Light 主文字色，**不是主题无关值**；
  # 组件一律引用 light-text-primary / dark-text-primary，不要引用它。
  primary: "{colors.light-gray-1000}"
  light-surface-primary: "{colors.light-background-100}"
  light-surface-secondary: "{colors.light-background-200}"
  dark-surface-primary: "{colors.dark-background-100}"
  dark-surface-secondary: "{colors.dark-background-200}"
  # ── 玻璃表面：唯一允许背景内容透出的表面 ──────────────────
  # 不透明度是**对比度下限反推的结果，不是观感参数**：Light 低于 0.76、
  # Dark 低于 0.78，text-secondary 在最差背景下就掉出 4.5。详见「玻璃与半透明表面」。
  light-surface-glass: "rgba(255, 255, 255, 0.82)"
  dark-surface-glass: "rgba(28, 28, 28, 0.82)"
  light-glass-border: "{colors.light-alpha-200}"
  dark-glass-border: "{colors.dark-alpha-300}"
  light-text-primary: "{colors.light-gray-1000}"
  light-text-secondary: "{colors.light-gray-900}"
  light-text-tertiary: "{colors.light-gray-800}"
  light-text-disabled: "{colors.light-gray-700}"
  dark-text-primary: "{colors.dark-gray-1000}"
  dark-text-secondary: "{colors.dark-gray-900}"
  dark-text-tertiary: "{colors.dark-gray-800}"
  dark-text-disabled: "{colors.dark-gray-700}"
  light-interaction-subtle: "{colors.light-alpha-100}"
  dark-interaction-subtle: "{colors.dark-alpha-100}"
  light-border-subtle: "{colors.light-alpha-200}"
  dark-border-subtle: "{colors.dark-alpha-200}"
  light-border-strong: "{colors.light-alpha-400}"
  dark-border-strong: "{colors.dark-alpha-400}"
  light-control-border: "{colors.light-gray-700}"
  dark-control-border: "{colors.dark-gray-700}"
  light-focus-border: "{colors.light-gray-1000}"
  dark-focus-border: "{colors.dark-gray-1000}"
  light-brand-soft: "{colors.light-purple-100}"
  dark-brand-soft: "{colors.dark-purple-100}"
  light-brand-border: "{colors.light-purple-400}"
  dark-brand-border: "{colors.dark-purple-400}"
  light-brand-solid: "{colors.light-purple-700}"
  dark-brand-solid: "{colors.dark-purple-700}"
  light-brand-solid-hover: "{colors.light-purple-800}"
  # Dark 实色 hover 不套用 700→800：Dark 色阶里 800 更浅，白字会掉到 4.15。
  # 改用 600（白字 4.90，仍是可感知的提亮）。详见「实色填充上的前景色」。
  dark-brand-solid-hover: "{colors.dark-purple-600}"
  light-brand-on-soft: "{colors.light-purple-900}"
  dark-brand-on-soft: "{colors.dark-purple-900}"
  light-waiting-bg: "{colors.light-amber-100}"
  dark-waiting-bg: "{colors.dark-amber-100}"
  light-waiting-border: "{colors.light-amber-400}"
  dark-waiting-border: "{colors.dark-amber-400}"
  light-waiting-solid: "{colors.light-amber-700}"
  dark-waiting-solid: "{colors.dark-amber-700}"
  light-waiting-text: "{colors.light-amber-900}"
  dark-waiting-text: "{colors.dark-amber-900}"
  light-completed-bg: "{colors.light-green-100}"
  dark-completed-bg: "{colors.dark-green-100}"
  light-completed-border: "{colors.light-green-400}"
  dark-completed-border: "{colors.dark-green-400}"
  light-completed-solid: "{colors.light-green-700}"
  dark-completed-solid: "{colors.dark-green-700}"
  light-completed-text: "{colors.light-green-900}"
  dark-completed-text: "{colors.dark-green-900}"
  light-failed-bg: "{colors.light-red-100}"
  dark-failed-bg: "{colors.dark-red-100}"
  light-failed-border: "{colors.light-red-400}"
  dark-failed-border: "{colors.dark-red-400}"
  light-failed-solid: "{colors.light-red-700}"
  dark-failed-solid: "{colors.dark-red-700}"
  light-failed-text: "{colors.light-red-900}"
  dark-failed-text: "{colors.dark-red-900}"
  # ── 代码语法：仅用于代码内容，不进入任务状态体系 ──────────
  # 全部取自系统五条色阶，无体系外色值。函数名不单独着色（见「代码语法色」）。
  light-code-syntax-keyword: "{colors.light-purple-700}"
  dark-code-syntax-keyword: "{colors.dark-purple-900}"
  light-code-syntax-string: "{colors.light-green-800}"
  dark-code-syntax-string: "{colors.dark-green-900}"
  light-code-syntax-number: "{colors.light-amber-800}"
  dark-code-syntax-number: "{colors.dark-amber-900}"
  light-code-syntax-comment: "{colors.light-gray-800}"
  dark-code-syntax-comment: "{colors.dark-gray-800}"
  # ── 文件类型：只作用于 16px 文件图标，文件名保持中性文字色 ──
  # 取 700（Light）/ 800（Dark）阶，比 Git 标记更饱和，便于在文件树里扫视。
  light-file-source: "{colors.light-blue-700}"
  dark-file-source: "{colors.dark-blue-800}"
  light-file-style: "{colors.light-purple-700}"
  dark-file-style: "{colors.dark-purple-900}"
  light-file-data: "{colors.light-amber-700}"
  dark-file-data: "{colors.dark-amber-800}"
  light-file-media: "{colors.light-green-700}"
  dark-file-media: "{colors.dark-green-800}"
  light-file-document: "{colors.light-gray-800}"
  dark-file-document: "{colors.dark-gray-800}"
  # 未知 / 无扩展名 / 目录
  light-file-icon: "{colors.light-text-secondary}"
  dark-file-icon: "{colors.dark-text-secondary}"
  # ── 链接与信息态（蓝阶的另外两项职责）────────────────────
  light-link: "{colors.light-blue-700}"
  dark-link: "{colors.dark-blue-800}"
  light-info-bg: "{colors.light-blue-100}"
  dark-info-bg: "{colors.dark-blue-100}"
  light-info-border: "{colors.light-blue-400}"
  dark-info-border: "{colors.dark-blue-400}"
  light-info-text: "{colors.light-blue-900}"
  dark-info-text: "{colors.dark-blue-900}"
  # ── 图标语义色：图标默认跟随文字色，但列表/工具栏中常需独立降一级 ──
  light-icon-default: "{colors.light-gray-900}"
  dark-icon-default: "{colors.dark-gray-900}"
  light-icon-secondary: "{colors.light-gray-800}"
  dark-icon-secondary: "{colors.dark-gray-800}"
  light-icon-disabled: "{colors.light-gray-700}"
  dark-icon-disabled: "{colors.dark-gray-700}"
  light-icon-brand: "{colors.light-purple-700}"
  dark-icon-brand: "{colors.dark-purple-900}"
  icon-on-fill-light: "#ffffff"
  icon-on-fill-dark: "#0a0a0a"
  # ── 边框补全：品牌选中边与高对比边 ──────────────────────
  light-border-brand: "{colors.light-purple-600}"
  dark-border-brand: "{colors.dark-purple-600}"
  light-border-contrast: "{colors.light-gray-1000}"
  dark-border-contrast: "{colors.dark-gray-1000}"
  # ── 数据可视化序列色：取五条彩色阶的 600 阶，闭合不外扩 ──
  # 超过 5 个序列不引入新色相，改用同色相不同阶或图案区分（见「数据可视化」）。
  light-viz-1: "{colors.light-blue-600}"
  dark-viz-1: "{colors.dark-blue-600}"
  light-viz-2: "{colors.light-purple-600}"
  dark-viz-2: "{colors.dark-purple-600}"
  light-viz-3: "{colors.light-green-600}"
  dark-viz-3: "{colors.dark-green-600}"
  light-viz-4: "{colors.light-amber-600}"
  dark-viz-4: "{colors.dark-amber-600}"
  light-viz-5: "{colors.light-red-600}"
  dark-viz-5: "{colors.dark-red-600}"
  light-viz-neutral: "{colors.light-gray-600}"
  dark-viz-neutral: "{colors.dark-gray-600}"
  # ── 分类色：身份标识面（头像底、封面、角色徽标）─────────────
  # 只有四类，**红不参与分类**（与文件类型同理，红留给失败）。
  # 超过四类不加色相，改用中性底 + 首字母 / 图形。见「分类色」。
  light-category-1-bg: "{colors.light-blue-100}"
  dark-category-1-bg: "{colors.dark-blue-100}"
  light-category-1-fg: "{colors.light-blue-900}"
  dark-category-1-fg: "{colors.dark-blue-900}"
  light-category-2-bg: "{colors.light-purple-100}"
  dark-category-2-bg: "{colors.dark-purple-100}"
  light-category-2-fg: "{colors.light-purple-900}"
  dark-category-2-fg: "{colors.dark-purple-900}"
  light-category-3-bg: "{colors.light-green-100}"
  dark-category-3-bg: "{colors.dark-green-100}"
  light-category-3-fg: "{colors.light-green-900}"
  dark-category-3-fg: "{colors.dark-green-900}"
  light-category-4-bg: "{colors.light-amber-100}"
  dark-category-4-bg: "{colors.dark-amber-100}"
  light-category-4-fg: "{colors.light-amber-900}"
  dark-category-4-fg: "{colors.dark-amber-900}"
  light-category-neutral-bg: "{colors.light-gray-200}"
  dark-category-neutral-bg: "{colors.dark-gray-200}"
  light-category-neutral-fg: "{colors.light-gray-900}"
  dark-category-neutral-fg: "{colors.dark-gray-900}"
  # ── Git 工作区状态：与任务状态同色相、不同语义命名 ───────
  # 取 800（Light）/ 900（Dark）阶：A/M/D/U 是 mono-12 文字，按 4.5 判定；
  # 700 阶在 Light 下 added 仅 4.43、untracked 仅 3.10，不达标。
  light-git-added: "{colors.light-green-800}"
  dark-git-added: "{colors.dark-green-900}"
  light-git-modified: "{colors.light-amber-800}"
  dark-git-modified: "{colors.dark-amber-900}"
  light-git-deleted: "{colors.light-red-800}"
  dark-git-deleted: "{colors.dark-red-900}"
  light-git-untracked: "{colors.light-gray-800}"
  dark-git-untracked: "{colors.dark-gray-800}"
  # 实色填充上的前景色：由填充自身明度决定，不由主题决定
  on-fill-light: "#ffffff"
  on-fill-dark: "#0a0a0a"
  # ── 表面 ────────────────────────────────────────────────
  light-background-100: "#ffffff"
  light-background-200: "#fafafa"
  dark-background-100: "#1c1c1c"
  dark-background-200: "#171717"
  # ── 中性灰（实色，可承载文字与不透明填充）─────────────────
  light-gray-100: "#f5f5f5"
  light-gray-200: "#ebebeb"
  light-gray-300: "#e0e0e0"
  light-gray-400: "#d6d6d6"
  light-gray-500: "#c2c2c2"
  light-gray-600: "#a3a3a3"
  light-gray-700: "#8f8f8f"
  light-gray-800: "#6e6e6e"
  light-gray-900: "#4d4d4d"
  light-gray-1000: "#171717"
  dark-gray-100: "#212121"
  dark-gray-200: "#262626"
  dark-gray-300: "#2e2e2e"
  dark-gray-400: "#383838"
  dark-gray-500: "#454545"
  dark-gray-600: "#5c5c5c"
  dark-gray-700: "#7a7a7a"
  dark-gray-800: "#a1a1a1"
  dark-gray-900: "#c2c2c2"
  dark-gray-1000: "#f5f5f5"
  # ── 半透明灰（叠在任意底上，用于边框、分隔、hover、遮罩）────
  light-alpha-100: "#0000000d"
  light-alpha-200: "#00000014"
  light-alpha-300: "#0000001a"
  light-alpha-400: "#00000024"
  light-alpha-500: "#00000036"
  light-alpha-600: "#0000004d"
  light-alpha-700: "#00000070"
  light-alpha-800: "#0000008f"
  light-alpha-900: "#000000b3"
  light-alpha-1000: "#000000e8"
  dark-alpha-100: "#ffffff0d"
  dark-alpha-200: "#ffffff14"
  dark-alpha-300: "#ffffff1a"
  dark-alpha-400: "#ffffff24"
  dark-alpha-500: "#ffffff36"
  dark-alpha-600: "#ffffff4d"
  dark-alpha-700: "#ffffff70"
  dark-alpha-800: "#ffffff8f"
  dark-alpha-900: "#ffffffb3"
  dark-alpha-1000: "#ffffffe8"
  # ── 紫（品牌 · 运行中 · 选中 · 焦点）─────────────────────
  light-purple-100: "#f6f2fe"
  light-purple-200: "#efe9fd"
  light-purple-300: "#e7dcfd"
  light-purple-400: "#d6c4fa"
  light-purple-500: "#b694f5"
  light-purple-600: "#834df0"
  light-purple-700: "#6f3cd8"
  light-purple-800: "#5b2fb4"
  light-purple-900: "#4a2593"
  light-purple-1000: "#2a1256"
  dark-purple-100: "#1e1430"
  dark-purple-200: "#261a3c"
  dark-purple-300: "#2f2049"
  dark-purple-400: "#3d2a5e"
  dark-purple-500: "#533b7d"
  dark-purple-600: "#834df0"
  dark-purple-700: "#7b45e5"
  dark-purple-800: "#8f61ea"
  dark-purple-900: "#c4a9fb"
  dark-purple-1000: "#e4d7fe"
  # ── 绿（已完成 · 已验收 · 通过）──────────────────────────
  light-green-100: "#eaf7ee"
  light-green-200: "#dcf1e3"
  light-green-300: "#c8e9d4"
  light-green-400: "#a2d9b6"
  light-green-500: "#6dc48c"
  light-green-600: "#38a862"
  light-green-700: "#17864a"
  light-green-800: "#127040"
  light-green-900: "#0e5c34"
  light-green-1000: "#052b18"
  dark-green-100: "#0e2318"
  dark-green-200: "#133020"
  dark-green-300: "#193f2a"
  dark-green-400: "#22553a"
  dark-green-500: "#2f7350"
  dark-green-600: "#3e9c6c"
  dark-green-700: "#4fc183"
  dark-green-800: "#66d097"
  dark-green-900: "#8fe3b4"
  dark-green-1000: "#c8f3da"
  # ── 琥珀（等待用户 · 待确认 · 待验证）────────────────────
  light-amber-100: "#fff7e6"
  light-amber-200: "#ffefcc"
  light-amber-300: "#fce4ac"
  light-amber-400: "#f5ce7a"
  light-amber-500: "#e8ac3c"
  light-amber-600: "#c9820a"
  light-amber-700: "#a66300"
  light-amber-800: "#8f5400"
  light-amber-900: "#7a4500"
  light-amber-1000: "#351c00"
  dark-amber-100: "#2a1c08"
  dark-amber-200: "#38260c"
  dark-amber-300: "#483111"
  dark-amber-400: "#5f4218"
  dark-amber-500: "#825a20"
  dark-amber-600: "#b37c2a"
  dark-amber-700: "#e0a03a"
  dark-amber-800: "#f0b45c"
  dark-amber-900: "#f5c67f"
  dark-amber-1000: "#fbe4be"
  # ── 红（失败 · 错误 · 不可逆动作）───────────────────────
  light-red-100: "#fef0f0"
  light-red-200: "#fde3e4"
  light-red-300: "#fbd1d3"
  light-red-400: "#f5aeb2"
  light-red-500: "#ec7a80"
  light-red-600: "#de3b45"
  light-red-700: "#c41f2c"
  light-red-800: "#a81826"
  light-red-900: "#8e1420"
  light-red-1000: "#3d060d"
  dark-red-100: "#2c1214"
  dark-red-200: "#3b181b"
  dark-red-300: "#4c1f23"
  dark-red-400: "#63292e"
  dark-red-500: "#86383f"
  dark-red-600: "#b54952"
  dark-red-700: "#e05a66"
  dark-red-800: "#ee7a83"
  dark-red-900: "#f49ba1"
  dark-red-1000: "#fbd2d5"
  # ── 蓝（技术标识 · 链接 · 信息态）─────────────────────────
  # 第五条彩色阶。**不参与任务状态四态**，见「蓝色的职责」。
  light-blue-100: "#eef4ff"
  light-blue-200: "#dfeaff"
  light-blue-300: "#cadcfd"
  light-blue-400: "#a5c4fa"
  light-blue-500: "#6d9df3"
  light-blue-600: "#2f6fe4"
  light-blue-700: "#1a56c4"
  light-blue-800: "#14479f"
  light-blue-900: "#0f3a80"
  light-blue-1000: "#06214a"
  dark-blue-100: "#0e1a2e"
  dark-blue-200: "#13233c"
  dark-blue-300: "#182d4c"
  dark-blue-400: "#1f3c66"
  dark-blue-500: "#2c5490"
  dark-blue-600: "#3f77cc"
  dark-blue-700: "#4a8ae8"
  dark-blue-800: "#6ba3f0"
  dark-blue-900: "#9cc4f8"
  dark-blue-1000: "#d3e4fd"
typography:
  heading-32:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.64px
  heading-24:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.48px
  heading-20:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.3px
  heading-16:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.16px
  heading-14:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  copy-16:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  copy-14:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  copy-13:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
  label-14:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  label-13:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  label-12:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  # 11px 是**拉丁字母与数字专用**刻度，不得承载中文。见「最小字号」。
  label-11:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
  button-14:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  button-13:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
  mono-14:
    fontFamily: "'JetBrains Mono', 'SFMono-Regular', Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  mono-13:
    fontFamily: "'JetBrains Mono', 'SFMono-Regular', Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
  mono-12:
    fontFamily: "'JetBrains Mono', 'SFMono-Regular', Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
spacing:
  1: 4px
  2: 8px
  3: 12px
  4: 16px
  6: 24px
  8: 32px
  10: 40px
  16: 64px
  base: 4px
rounded:
  none: 0px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
fontWeight:
  regular: 400
  medium: 500
  semibold: 600
elevation:
  light-1: "0 2px 2px rgba(0,0,0,0.04)"
  light-2: "0 1px 1px rgba(0,0,0,0.02), 0 4px 8px -4px rgba(0,0,0,0.04), 0 16px 24px -8px rgba(0,0,0,0.06)"
  light-3: "0 1px 1px rgba(0,0,0,0.02), 0 8px 16px -4px rgba(0,0,0,0.04), 0 24px 32px -8px rgba(0,0,0,0.06)"
  dark-1: "0 2px 2px rgba(0,0,0,0.32)"
  dark-2: "0 1px 1px rgba(0,0,0,0.24), 0 4px 8px -4px rgba(0,0,0,0.4), 0 16px 24px -8px rgba(0,0,0,0.48)"
  dark-3: "0 1px 1px rgba(0,0,0,0.24), 0 8px 16px -4px rgba(0,0,0,0.4), 0 24px 32px -8px rgba(0,0,0,0.56)"
motion:
  instant: "0ms"
  state: "150ms"
  popover: "200ms"
  overlay: "280ms"
  easing: "cubic-bezier(0.2, 0, 0, 1)"
components:
  button-primary-light:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.light-surface-primary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  button-primary-dark:
    backgroundColor: "{colors.dark-text-primary}"
    textColor: "{colors.dark-surface-primary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  button-accent-light:
    backgroundColor: "{colors.light-brand-solid}"
    textColor: "{colors.on-fill-light}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  button-accent-dark:
    backgroundColor: "{colors.dark-brand-solid}"
    textColor: "{colors.on-fill-light}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  # ── 交互态：Hover / Active / Disabled。前景色在状态间不得改变。────────
  button-primary-hover-light: { backgroundColor: "{colors.light-gray-900}", textColor: "{colors.light-surface-primary}" }
  button-primary-hover-dark: { backgroundColor: "{colors.dark-gray-900}", textColor: "{colors.dark-surface-primary}" }
  button-primary-active-light: { backgroundColor: "{colors.light-gray-800}", textColor: "{colors.light-surface-primary}" }
  button-primary-active-dark: { backgroundColor: "{colors.dark-gray-800}", textColor: "{colors.dark-surface-primary}" }
  button-accent-hover-light:
    backgroundColor: "{colors.light-brand-solid-hover}"
    textColor: "{colors.on-fill-light}"
  button-accent-hover-dark:
    backgroundColor: "{colors.dark-brand-solid-hover}"
    textColor: "{colors.on-fill-light}"
  button-accent-active-light: { backgroundColor: "{colors.light-purple-900}", textColor: "{colors.on-fill-light}" }
  button-accent-active-dark: { backgroundColor: "{colors.dark-purple-500}", textColor: "{colors.on-fill-light}" }
  button-secondary-hover-light: { backgroundColor: "{colors.light-interaction-subtle}", textColor: "{colors.light-text-primary}" }
  button-secondary-hover-dark: { backgroundColor: "{colors.dark-interaction-subtle}", textColor: "{colors.dark-text-primary}" }
  button-secondary-border-hover-light: { backgroundColor: "{colors.light-alpha-500}", height: 1px }
  button-secondary-border-hover-dark: { backgroundColor: "{colors.dark-alpha-500}", height: 1px }
  button-tertiary-hover-light: { backgroundColor: "{colors.light-interaction-subtle}", textColor: "{colors.light-text-primary}" }
  button-tertiary-hover-dark: { backgroundColor: "{colors.dark-interaction-subtle}", textColor: "{colors.dark-text-primary}" }
  button-destructive-hover-light: { backgroundColor: "{colors.light-red-800}", textColor: "{colors.on-fill-light}" }
  button-destructive-hover-dark: { backgroundColor: "{colors.dark-red-800}", textColor: "{colors.on-fill-dark}" }
  button-disabled-light: { backgroundColor: "{colors.light-gray-100}", textColor: "{colors.light-text-disabled}" }
  button-disabled-dark: { backgroundColor: "{colors.dark-gray-100}", textColor: "{colors.dark-text-disabled}" }
  button-secondary-light:
    backgroundColor: "{colors.light-surface-primary}"
    textColor: "{colors.light-text-primary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  button-secondary-dark:
    backgroundColor: "{colors.dark-surface-primary}"
    textColor: "{colors.dark-text-primary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  button-secondary-border-light:
    backgroundColor: "{colors.light-border-strong}"
    height: 1px
  button-secondary-border-dark:
    backgroundColor: "{colors.dark-border-strong}"
    height: 1px
  button-tertiary-light:
    textColor: "{colors.light-text-secondary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  button-tertiary-dark:
    textColor: "{colors.dark-text-secondary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  button-destructive-light:
    backgroundColor: "{colors.light-failed-solid}"
    textColor: "{colors.on-fill-light}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  button-destructive-dark:
    backgroundColor: "{colors.dark-failed-solid}"
    textColor: "{colors.on-fill-dark}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  button-sm:
    typography: "{typography.button-13}"
    rounded: "{rounded.sm}"
    paddingInline: 8px
    paddingBlock: 0
    height: 28px
  button-lg:
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 16px
    paddingBlock: 0
    height: 44px
  input-light:
    backgroundColor: "{colors.light-surface-primary}"
    textColor: "{colors.light-text-primary}"
    typography: "{typography.label-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  input-dark:
    backgroundColor: "{colors.dark-surface-primary}"
    textColor: "{colors.dark-text-primary}"
    typography: "{typography.label-14}"
    rounded: "{rounded.sm}"
    paddingInline: 12px
    paddingBlock: 0
    height: 36px
  input-border-light:
    backgroundColor: "{colors.light-control-border}"
    height: 1px
  input-border-dark:
    backgroundColor: "{colors.dark-control-border}"
    height: 1px
  # Input 交互态：Hover 只加深边框；Focus 把同一条边框换成中性 focus-border，
  # 宽度不变、不加环、不改背景（见「焦点环归属」）。
  input-border-hover-light: { backgroundColor: "{colors.light-gray-800}", height: 1px }
  input-border-hover-dark: { backgroundColor: "{colors.dark-gray-800}", height: 1px }
  input-border-focus-light: { backgroundColor: "{colors.light-focus-border}", height: 1px }
  input-border-focus-dark: { backgroundColor: "{colors.dark-focus-border}", height: 1px }
  input-border-error-light: { backgroundColor: "{colors.light-failed-solid}", height: 1px }
  input-border-error-dark: { backgroundColor: "{colors.dark-failed-solid}", height: 1px }
  input-disabled-light: { backgroundColor: "{colors.light-gray-100}", textColor: "{colors.light-text-disabled}" }
  input-disabled-dark: { backgroundColor: "{colors.dark-gray-100}", textColor: "{colors.dark-text-disabled}" }
  textarea-light:
    backgroundColor: "{colors.light-surface-primary}"
    textColor: "{colors.light-text-primary}"
    typography: "{typography.copy-14}"
    rounded: "{rounded.md}"
    padding: 12px
    minHeight: 88px
  textarea-dark:
    backgroundColor: "{colors.dark-surface-primary}"
    textColor: "{colors.dark-text-primary}"
    typography: "{typography.copy-14}"
    rounded: "{rounded.md}"
    padding: 12px
    minHeight: 88px
  metadata-light:
    textColor: "{colors.light-text-tertiary}"
    typography: "{typography.label-12}"
  metadata-dark:
    textColor: "{colors.dark-text-tertiary}"
    typography: "{typography.label-12}"
  disabled-text-light:
    textColor: "{colors.light-text-disabled}"
    typography: "{typography.label-14}"
  disabled-text-dark:
    textColor: "{colors.dark-text-disabled}"
    typography: "{typography.label-14}"
  card-light:
    backgroundColor: "{colors.light-surface-primary}"
    rounded: "{rounded.lg}"
    padding: 16px
  card-dark:
    backgroundColor: "{colors.dark-surface-primary}"
    rounded: "{rounded.lg}"
    padding: 16px
  card-border-light:
    backgroundColor: "{colors.light-border-subtle}"
    height: 1px
  card-border-dark:
    backgroundColor: "{colors.dark-border-subtle}"
    height: 1px
  surface-inset-light:
    backgroundColor: "{colors.light-surface-secondary}"
    rounded: "{rounded.md}"
  surface-inset-dark:
    backgroundColor: "{colors.dark-surface-secondary}"
    rounded: "{rounded.md}"
  code-block-light:
    backgroundColor: "{colors.light-surface-secondary}"
    textColor: "{colors.light-text-primary}"
    typography: "{typography.mono-13}"
    rounded: "{rounded.md}"
    padding: 16px
  code-block-dark:
    backgroundColor: "{colors.dark-surface-secondary}"
    textColor: "{colors.dark-text-primary}"
    typography: "{typography.mono-13}"
    rounded: "{rounded.md}"
    padding: 16px
  code-view-expanded-light:
    backgroundColor: "{colors.light-surface-secondary}"
    textColor: "{colors.light-text-primary}"
    typography: "{typography.mono-14}"
  code-view-expanded-dark:
    backgroundColor: "{colors.dark-surface-secondary}"
    textColor: "{colors.dark-text-primary}"
    typography: "{typography.mono-14}"
  code-syntax-keyword-light: { textColor: "{colors.light-code-syntax-keyword}", typography: "{typography.mono-13}" }
  code-syntax-keyword-dark: { textColor: "{colors.dark-code-syntax-keyword}", typography: "{typography.mono-13}" }
  code-syntax-string-light: { textColor: "{colors.light-code-syntax-string}", typography: "{typography.mono-13}" }
  code-syntax-string-dark: { textColor: "{colors.dark-code-syntax-string}", typography: "{typography.mono-13}" }
  code-syntax-number-light: { textColor: "{colors.light-code-syntax-number}", typography: "{typography.mono-13}" }
  code-syntax-number-dark: { textColor: "{colors.dark-code-syntax-number}", typography: "{typography.mono-13}" }
  # 函数名不设独立 Token：使用 code-view 的 text-primary（见「代码语法色」）
  code-syntax-comment-light: { textColor: "{colors.light-code-syntax-comment}", typography: "{typography.mono-13}" }
  code-syntax-comment-dark: { textColor: "{colors.dark-code-syntax-comment}", typography: "{typography.mono-13}" }
  # 文件图标：16px，按类型着色；文件名始终中性
  file-type-source-light: { textColor: "{colors.light-file-source}", size: 16px }
  file-type-source-dark: { textColor: "{colors.dark-file-source}", size: 16px }
  file-type-style-light: { textColor: "{colors.light-file-style}", size: 16px }
  file-type-style-dark: { textColor: "{colors.dark-file-style}", size: 16px }
  file-type-data-light: { textColor: "{colors.light-file-data}", size: 16px }
  file-type-data-dark: { textColor: "{colors.dark-file-data}", size: 16px }
  file-type-media-light: { textColor: "{colors.light-file-media}", size: 16px }
  file-type-media-dark: { textColor: "{colors.dark-file-media}", size: 16px }
  file-type-document-light: { textColor: "{colors.light-file-document}", size: 16px }
  file-type-document-dark: { textColor: "{colors.dark-file-document}", size: 16px }
  file-icon-light: { textColor: "{colors.light-file-icon}", size: 16px }
  file-icon-dark: { textColor: "{colors.dark-file-icon}", size: 16px }
  # ── 补齐组件：Avatar / Tag / Progress / Alert / Tooltip / Switch / Checkbox / Select / Breadcrumb / Pagination ──
  avatar-sm: { size: 24px, rounded: "{rounded.full}", typography: "{typography.label-12}" }
  avatar-md: { size: 32px, rounded: "{rounded.full}", typography: "{typography.label-13}" }
  avatar-lg: { size: 40px, rounded: "{rounded.full}", typography: "{typography.label-14}" }
  avatar-fallback-light: { backgroundColor: "{colors.light-gray-200}", textColor: "{colors.light-text-secondary}" }
  avatar-fallback-dark: { backgroundColor: "{colors.dark-gray-200}", textColor: "{colors.dark-text-secondary}" }
  tag-light: { backgroundColor: "{colors.light-interaction-subtle}", textColor: "{colors.light-text-secondary}", typography: "{typography.label-12}", rounded: "{rounded.sm}", paddingInline: 8px, height: 22px }
  tag-dark: { backgroundColor: "{colors.dark-interaction-subtle}", textColor: "{colors.dark-text-secondary}", typography: "{typography.label-12}", rounded: "{rounded.sm}", paddingInline: 8px, height: 22px }
  progress-track-light: { backgroundColor: "{colors.light-gray-200}", height: 4px, rounded: "{rounded.full}" }
  progress-track-dark: { backgroundColor: "{colors.dark-gray-200}", height: 4px, rounded: "{rounded.full}" }
  progress-fill-light: { backgroundColor: "{colors.light-brand-solid}", height: 4px, rounded: "{rounded.full}" }
  progress-fill-dark: { backgroundColor: "{colors.dark-brand-solid}", height: 4px, rounded: "{rounded.full}" }
  tooltip-light: { backgroundColor: "{colors.light-gray-1000}", textColor: "{colors.light-surface-primary}", typography: "{typography.label-12}", rounded: "{rounded.sm}", padding: 8px }
  tooltip-dark: { backgroundColor: "{colors.dark-gray-1000}", textColor: "{colors.dark-surface-primary}", typography: "{typography.label-12}", rounded: "{rounded.sm}", padding: 8px }
  switch-track-off-light: { backgroundColor: "{colors.light-gray-400}", width: 36px, height: 20px, rounded: "{rounded.full}" }
  switch-track-off-dark: { backgroundColor: "{colors.dark-gray-400}", width: 36px, height: 20px, rounded: "{rounded.full}" }
  switch-track-on-light: { backgroundColor: "{colors.light-brand-solid}", width: 36px, height: 20px, rounded: "{rounded.full}" }
  switch-track-on-dark: { backgroundColor: "{colors.dark-brand-solid}", width: 36px, height: 20px, rounded: "{rounded.full}" }
  switch-thumb: { size: 16px, rounded: "{rounded.full}" }
  checkbox-light: { size: 16px, rounded: "{rounded.none}", borderColor: "{colors.light-control-border}" }
  checkbox-dark: { size: 16px, rounded: "{rounded.none}", borderColor: "{colors.dark-control-border}" }
  checkbox-checked-light: { backgroundColor: "{colors.light-brand-solid}", textColor: "{colors.on-fill-light}" }
  checkbox-checked-dark: { backgroundColor: "{colors.dark-brand-solid}", textColor: "{colors.on-fill-light}" }
  select-light: { backgroundColor: "{colors.light-surface-primary}", textColor: "{colors.light-text-primary}", typography: "{typography.label-14}", rounded: "{rounded.sm}", paddingInline: 12px, height: 36px }
  select-dark: { backgroundColor: "{colors.dark-surface-primary}", textColor: "{colors.dark-text-primary}", typography: "{typography.label-14}", rounded: "{rounded.sm}", paddingInline: 12px, height: 36px }
  breadcrumb-item-light: { textColor: "{colors.light-text-secondary}", typography: "{typography.label-13}" }
  breadcrumb-item-dark: { textColor: "{colors.dark-text-secondary}", typography: "{typography.label-13}" }
  breadcrumb-current-light: { textColor: "{colors.light-text-primary}", typography: "{typography.label-13}" }
  breadcrumb-current-dark: { textColor: "{colors.dark-text-primary}", typography: "{typography.label-13}" }
  pagination-item-light: { textColor: "{colors.light-text-secondary}", typography: "{typography.label-13}", rounded: "{rounded.sm}", size: 28px }
  pagination-item-dark: { textColor: "{colors.dark-text-secondary}", typography: "{typography.label-13}", rounded: "{rounded.sm}", size: 28px }
  pagination-current-light: { backgroundColor: "{colors.light-interaction-subtle}", textColor: "{colors.light-text-primary}" }
  pagination-current-dark: { backgroundColor: "{colors.dark-interaction-subtle}", textColor: "{colors.dark-text-primary}" }
  table-header-light: { backgroundColor: "{colors.light-surface-primary}", textColor: "{colors.light-text-primary}", typography: "{typography.heading-14}", height: 40px }
  table-header-dark: { backgroundColor: "{colors.dark-surface-primary}", textColor: "{colors.dark-text-primary}", typography: "{typography.heading-14}", height: 40px }
  table-row-light: { height: 44px, typography: "{typography.copy-14}" }
  table-row-dark: { height: 44px, typography: "{typography.copy-14}" }
  table-row-compact: { height: 36px }
  link-light: { textColor: "{colors.light-link}", typography: "{typography.copy-14}" }
  link-dark: { textColor: "{colors.dark-link}", typography: "{typography.copy-14}" }
  info-banner-light: { backgroundColor: "{colors.light-info-bg}", textColor: "{colors.light-info-text}", rounded: "{rounded.md}", padding: 12px }
  info-banner-dark: { backgroundColor: "{colors.dark-info-bg}", textColor: "{colors.dark-info-text}", rounded: "{rounded.md}", padding: 12px }
  info-banner-border-light: { backgroundColor: "{colors.light-info-border}", height: 1px }
  info-banner-border-dark: { backgroundColor: "{colors.dark-info-border}", height: 1px }
  git-status-added-light: { textColor: "{colors.light-git-added}", typography: "{typography.mono-12}" }
  git-status-added-dark: { textColor: "{colors.dark-git-added}", typography: "{typography.mono-12}" }
  git-status-modified-light: { textColor: "{colors.light-git-modified}", typography: "{typography.mono-12}" }
  git-status-modified-dark: { textColor: "{colors.dark-git-modified}", typography: "{typography.mono-12}" }
  git-status-deleted-light: { textColor: "{colors.light-git-deleted}", typography: "{typography.mono-12}" }
  git-status-deleted-dark: { textColor: "{colors.dark-git-deleted}", typography: "{typography.mono-12}" }
  git-status-untracked-light: { textColor: "{colors.light-git-untracked}", typography: "{typography.mono-12}" }
  git-status-untracked-dark: { textColor: "{colors.dark-git-untracked}", typography: "{typography.mono-12}" }
  status-chip-running-light:
    backgroundColor: "{colors.light-brand-soft}"
    textColor: "{colors.light-brand-on-soft}"
    typography: "{typography.label-12}"
    rounded: "{rounded.full}"
    paddingInline: 10px
    paddingBlock: 0
    height: 24px
  status-chip-running-dark:
    backgroundColor: "{colors.dark-brand-soft}"
    textColor: "{colors.dark-brand-on-soft}"
    typography: "{typography.label-12}"
    rounded: "{rounded.full}"
    paddingInline: 10px
    paddingBlock: 0
    height: 24px
  status-chip-running-border-light:
    backgroundColor: "{colors.light-brand-border}"
    height: 1px
  status-chip-running-border-dark:
    backgroundColor: "{colors.dark-brand-border}"
    height: 1px
  status-chip-waiting-light:
    backgroundColor: "{colors.light-waiting-bg}"
    textColor: "{colors.light-waiting-text}"
    typography: "{typography.label-12}"
    rounded: "{rounded.full}"
    paddingInline: 10px
    paddingBlock: 0
    height: 24px
  status-chip-waiting-dark:
    backgroundColor: "{colors.dark-waiting-bg}"
    textColor: "{colors.dark-waiting-text}"
    typography: "{typography.label-12}"
    rounded: "{rounded.full}"
    paddingInline: 10px
    paddingBlock: 0
    height: 24px
  status-chip-waiting-border-light:
    backgroundColor: "{colors.light-waiting-border}"
    height: 1px
  status-chip-waiting-border-dark:
    backgroundColor: "{colors.dark-waiting-border}"
    height: 1px
  status-chip-completed-light:
    backgroundColor: "{colors.light-completed-bg}"
    textColor: "{colors.light-completed-text}"
    typography: "{typography.label-12}"
    rounded: "{rounded.full}"
    paddingInline: 10px
    paddingBlock: 0
    height: 24px
  status-chip-completed-dark:
    backgroundColor: "{colors.dark-completed-bg}"
    textColor: "{colors.dark-completed-text}"
    typography: "{typography.label-12}"
    rounded: "{rounded.full}"
    paddingInline: 10px
    paddingBlock: 0
    height: 24px
  status-chip-completed-border-light:
    backgroundColor: "{colors.light-completed-border}"
    height: 1px
  status-chip-completed-border-dark:
    backgroundColor: "{colors.dark-completed-border}"
    height: 1px
  status-chip-failed-light:
    backgroundColor: "{colors.light-failed-bg}"
    textColor: "{colors.light-failed-text}"
    typography: "{typography.label-12}"
    rounded: "{rounded.full}"
    paddingInline: 10px
    paddingBlock: 0
    height: 24px
  status-chip-failed-dark:
    backgroundColor: "{colors.dark-failed-bg}"
    textColor: "{colors.dark-failed-text}"
    typography: "{typography.label-12}"
    rounded: "{rounded.full}"
    paddingInline: 10px
    paddingBlock: 0
    height: 24px
  status-chip-failed-border-light:
    backgroundColor: "{colors.light-failed-border}"
    height: 1px
  status-chip-failed-border-dark:
    backgroundColor: "{colors.dark-failed-border}"
    height: 1px
  segmented-control-light:
    backgroundColor: "{colors.light-interaction-subtle}"
    rounded: "{rounded.md}"
    padding: 4px
    height: 36px
  segmented-control-dark:
    backgroundColor: "{colors.dark-interaction-subtle}"
    rounded: "{rounded.md}"
    padding: 4px
    height: 36px
  segmented-item-selected-light:
    backgroundColor: "{colors.light-surface-primary}"
    textColor: "{colors.light-text-primary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    width: 72px
    height: 28px
  segmented-item-selected-dark:
    backgroundColor: "{colors.dark-surface-primary}"
    textColor: "{colors.dark-text-primary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    width: 72px
    height: 28px
  status-dot-running:
    backgroundColor: "{colors.brand}"
    size: 8px
    rounded: "{rounded.full}"
  status-dot-waiting-light:
    backgroundColor: "{colors.light-waiting-solid}"
    size: 8px
    rounded: "{rounded.full}"
  status-dot-waiting-dark:
    backgroundColor: "{colors.dark-waiting-solid}"
    size: 8px
    rounded: "{rounded.full}"
  status-dot-completed-light:
    backgroundColor: "{colors.light-completed-solid}"
    size: 8px
    rounded: "{rounded.full}"
  status-dot-completed-dark:
    backgroundColor: "{colors.dark-completed-solid}"
    size: 8px
    rounded: "{rounded.full}"
  status-dot-failed-light:
    backgroundColor: "{colors.light-failed-solid}"
    size: 8px
    rounded: "{rounded.full}"
  status-dot-failed-dark:
    backgroundColor: "{colors.dark-failed-solid}"
    size: 8px
    rounded: "{rounded.full}"
  navigation-item-light:
    textColor: "{colors.light-text-secondary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 10px
    paddingBlock: 0
    height: 36px
  navigation-item-dark:
    textColor: "{colors.dark-text-secondary}"
    typography: "{typography.button-14}"
    rounded: "{rounded.sm}"
    paddingInline: 10px
    paddingBlock: 0
    height: 36px
  navigation-item-hover-light: { backgroundColor: "{colors.light-interaction-subtle}", textColor: "{colors.light-text-primary}" }
  navigation-item-hover-dark: { backgroundColor: "{colors.dark-interaction-subtle}", textColor: "{colors.dark-text-primary}" }
  navigation-item-selected-light:
    backgroundColor: "{colors.light-brand-soft}"
    textColor: "{colors.light-brand-on-soft}"
    rounded: "{rounded.sm}"
    height: 36px
  navigation-item-selected-dark:
    backgroundColor: "{colors.dark-brand-soft}"
    textColor: "{colors.dark-brand-on-soft}"
    rounded: "{rounded.sm}"
    height: 36px
  # 选中项 Hover 走同色阶 200，不切换到中性灰，否则选中态会短暂丢失
  navigation-item-selected-hover-light: { backgroundColor: "{colors.light-purple-200}", textColor: "{colors.light-brand-on-soft}" }
  navigation-item-selected-hover-dark: { backgroundColor: "{colors.dark-purple-200}", textColor: "{colors.dark-brand-on-soft}" }
  # 列表行 / 卡片 / Segment 的交互态
  list-row-hover-light: { backgroundColor: "{colors.light-interaction-subtle}" }
  list-row-hover-dark: { backgroundColor: "{colors.dark-interaction-subtle}" }
  list-row-selected-light: { backgroundColor: "{colors.light-brand-soft}", textColor: "{colors.light-brand-on-soft}" }
  list-row-selected-dark: { backgroundColor: "{colors.dark-brand-soft}", textColor: "{colors.dark-brand-on-soft}" }
  pressed-overlay-light: { backgroundColor: "{colors.light-alpha-200}" }
  pressed-overlay-dark: { backgroundColor: "{colors.dark-alpha-200}" }
  segmented-item-hover-light: { textColor: "{colors.light-text-primary}", backgroundColor: "{colors.light-interaction-subtle}" }
  segmented-item-hover-dark: { textColor: "{colors.dark-text-primary}", backgroundColor: "{colors.dark-interaction-subtle}" }
  # 加载与占位
  skeleton-light: { backgroundColor: "{colors.light-alpha-200}", rounded: "{rounded.sm}" }
  skeleton-dark: { backgroundColor: "{colors.dark-alpha-200}", rounded: "{rounded.sm}" }
  skeleton-shimmer-light: { backgroundColor: "{colors.light-alpha-100}" }
  skeleton-shimmer-dark: { backgroundColor: "{colors.dark-alpha-100}" }
  # 介入卡：四个变体一律 background-100 底 + 状态色 400 边框（与正文一致）。
  # 状态色只出现在 1px 边框与类型标记上，不铺满整卡，否则失败卡会比任务内容更抢眼。
  intervention-card-waiting-light:
    backgroundColor: "{colors.light-surface-primary}"
    textColor: "{colors.light-text-primary}"
    rounded: "{rounded.lg}"
    padding: 16px
    elevation: "{elevation.light-1}"
  intervention-card-waiting-dark:
    backgroundColor: "{colors.dark-surface-primary}"
    textColor: "{colors.dark-text-primary}"
    rounded: "{rounded.lg}"
    padding: 16px
    elevation: "{elevation.dark-1}"
  intervention-card-waiting-border-light:
    backgroundColor: "{colors.light-waiting-border}"
    height: 1px
  intervention-card-waiting-border-dark:
    backgroundColor: "{colors.dark-waiting-border}"
    height: 1px
  intervention-card-failed-light:
    backgroundColor: "{colors.light-surface-primary}"
    textColor: "{colors.light-text-primary}"
    rounded: "{rounded.lg}"
    padding: 16px
    elevation: "{elevation.light-1}"
  intervention-card-failed-dark:
    backgroundColor: "{colors.dark-surface-primary}"
    textColor: "{colors.dark-text-primary}"
    rounded: "{rounded.lg}"
    padding: 16px
    elevation: "{elevation.dark-1}"
  intervention-card-failed-border-light:
    backgroundColor: "{colors.light-failed-border}"
    height: 1px
  intervention-card-failed-border-dark:
    backgroundColor: "{colors.dark-failed-border}"
    height: 1px
  focus-ring-light:
    backgroundColor: "{colors.brand}"
    size: 4px
    rounded: "{rounded.full}"
  focus-ring-dark:
    backgroundColor: "{colors.brand}"
    size: 4px
    rounded: "{rounded.full}"
  focus-border-light:
    backgroundColor: "{colors.light-focus-border}"
    height: 1px
  focus-border-dark:
    backgroundColor: "{colors.dark-focus-border}"
    height: 1px
palette:
  # 完整 10 阶色板目录，供设计工具与导出脚本读取。
  # **不是组件**：任何按 components 生成代码的工具都不应消费本节。
  light-gray-100: "{colors.light-gray-100}"
  light-gray-200: "{colors.light-gray-200}"
  light-gray-300: "{colors.light-gray-300}"
  light-gray-400: "{colors.light-gray-400}"
  light-gray-500: "{colors.light-gray-500}"
  light-gray-600: "{colors.light-gray-600}"
  dark-gray-100: "{colors.dark-gray-100}"
  dark-gray-200: "{colors.dark-gray-200}"
  dark-gray-300: "{colors.dark-gray-300}"
  dark-gray-400: "{colors.dark-gray-400}"
  dark-gray-500: "{colors.dark-gray-500}"
  dark-gray-600: "{colors.dark-gray-600}"
  light-alpha-300: "{colors.light-alpha-300}"
  light-alpha-500: "{colors.light-alpha-500}"
  light-alpha-600: "{colors.light-alpha-600}"
  light-alpha-700: "{colors.light-alpha-700}"
  light-alpha-800: "{colors.light-alpha-800}"
  light-alpha-900: "{colors.light-alpha-900}"
  light-alpha-1000: "{colors.light-alpha-1000}"
  dark-alpha-300: "{colors.dark-alpha-300}"
  dark-alpha-500: "{colors.dark-alpha-500}"
  dark-alpha-600: "{colors.dark-alpha-600}"
  dark-alpha-700: "{colors.dark-alpha-700}"
  dark-alpha-800: "{colors.dark-alpha-800}"
  dark-alpha-900: "{colors.dark-alpha-900}"
  dark-alpha-1000: "{colors.dark-alpha-1000}"
  light-purple-200: "{colors.light-purple-200}"
  light-purple-300: "{colors.light-purple-300}"
  light-purple-500: "{colors.light-purple-500}"
  light-purple-1000: "{colors.light-purple-1000}"
  dark-purple-200: "{colors.dark-purple-200}"
  dark-purple-300: "{colors.dark-purple-300}"
  dark-purple-500: "{colors.dark-purple-500}"
  dark-purple-600: "{colors.dark-purple-600}"
  dark-purple-1000: "{colors.dark-purple-1000}"
  light-green-200: "{colors.light-green-200}"
  light-green-300: "{colors.light-green-300}"
  light-green-500: "{colors.light-green-500}"
  light-green-600: "{colors.light-green-600}"
  light-green-800: "{colors.light-green-800}"
  light-green-1000: "{colors.light-green-1000}"
  dark-green-200: "{colors.dark-green-200}"
  dark-green-300: "{colors.dark-green-300}"
  dark-green-500: "{colors.dark-green-500}"
  dark-green-600: "{colors.dark-green-600}"
  dark-green-800: "{colors.dark-green-800}"
  dark-green-1000: "{colors.dark-green-1000}"
  light-amber-200: "{colors.light-amber-200}"
  light-amber-300: "{colors.light-amber-300}"
  light-amber-500: "{colors.light-amber-500}"
  light-amber-600: "{colors.light-amber-600}"
  light-amber-800: "{colors.light-amber-800}"
  light-amber-1000: "{colors.light-amber-1000}"
  dark-amber-200: "{colors.dark-amber-200}"
  dark-amber-300: "{colors.dark-amber-300}"
  dark-amber-500: "{colors.dark-amber-500}"
  dark-amber-600: "{colors.dark-amber-600}"
  dark-amber-800: "{colors.dark-amber-800}"
  dark-amber-1000: "{colors.dark-amber-1000}"
  light-red-200: "{colors.light-red-200}"
  light-red-300: "{colors.light-red-300}"
  light-red-500: "{colors.light-red-500}"
  light-red-600: "{colors.light-red-600}"
  light-red-800: "{colors.light-red-800}"
  light-red-1000: "{colors.light-red-1000}"
  dark-red-200: "{colors.dark-red-200}"
  dark-red-300: "{colors.dark-red-300}"
  dark-red-500: "{colors.dark-red-500}"
  dark-red-600: "{colors.dark-red-600}"
  dark-red-800: "{colors.dark-red-800}"
  dark-red-1000: "{colors.dark-red-1000}"
---

# 码道 Desktop & Web 设计系统

## 设计定位

码道独立客户端与 Web 端不是 IDE 工作区的平移版，而是一套面向「发起任务、监督进展、验收成果、继续协作」的 Agent 工作台。界面要让用户离场后仍能快速重建认识，也要让开发者能按需深入查看代码、日志和技术细节。

整体气质是 **克制的智能工作台**：界面层级由中性灰承担，紫色只用于品牌、活动态和选中态。大面积表面不带色相，让任务成果成为视觉中心；紫色因为出现得少，能够明确标记「系统正在为你工作」。

### 核心体验原则

1. **任务先于工具**：导航与首页围绕用户要完成的工作组织，不围绕模型、终端或底层能力分类。
2. **结果先于过程噪声**：默认展示当前结论、成果与下一步；执行日志、调用细节和代码差异渐进披露。
3. **状态可理解、过程可介入**：所有长任务明确显示当前阶段、已完成内容、等待原因，并提供取消或恢复。
4. **完成必须可验证**：生成结束不等于完成，完成必须关联可查看、可比较、可接受或退回的产物。
5. **跨端连续而非机械一致**：客户端与 Web 共享视觉、状态模型和组件语义，按终端能力调整结构。

### 继承与边界

- **品牌紫 `#834df0` 继承自码道 IDE 的品牌色,是既定约束,不在本规范的调整范围内。** 其余全部色值、尺寸、间距、圆角、布局与组件规则，都是码道客户端 / Web 的独立设计决策。
- 色阶结构（10 阶 + 阶数编码意图 + alpha 灰与实色灰分离）在方法上参考了 Vercel Geist 的公开设计系统，具体取值为独立设计。
- 本文件**不得对外表述为码道 IDE 或 Geist 的官方参数**。

### 数值验证方式

「对比度实测」章节的全部数值由脚本按 WCAG 2.1 相对亮度公式逐对核算，不是估计值。**改动任一色值后必须重跑核算并更新表格**，同时检查三件事：`{colors.*}` 引用是否仍可解析、`900 on 100` 与实色填充前景是否仍达标、被改色值与既有色是否产生视觉混淆（RGB 距离 < 30 视为不可区分）。

### 版本记录

| 版本 | 变更 |
|---|---|
| `1.0` | 首个交付版本。在前序内部草案基础上补齐代码域语义、焦点环归属、非文字对比度实测。 |
| `1.1` | **修复三处会导致实现出错的缺陷**：① Dark 实色 Hover 套用 `700→800` 导致白字掉到 `4.15`，且 frontmatter 被迫在 Hover 翻转前景色——改为 Dark 品牌紫 Hover 取 `600` 并统一前景；② 介入卡 frontmatter（红底）与正文（白底红边）冲突，统一为 `background-100` + 状态色 `400` 边框，并补上缺失的 border token；③ 固定高度控件的 `padding` 单值会被机器读成四边内边距、撑破控件高度，改为 `paddingInline` / `paddingBlock`。<br>**补齐交付缺口**：新增「客户端与 Web 的差异」「加载与占位」「页面级异常」三节；指定 Lucide 为唯一基准图标库；`components:` 补 Hover / Active / Disabled / Focus / Skeleton 变体。<br>**结构与取值调整**：`palette-swatch-*` 从 `components:` 提为顶层 `palette:`；`file-style` 由 `#8250df` 改为洋红 `#bf3989 / #f778ba`（原值与品牌紫 RGB 距离仅 17，在文件树里会被误读为活动态）；`brand` 改为字面量以免 Dark 静默沿用 Light 值；修正 Dark 文件类型对比度区间笔误（`7.11` → `11.33`）。 |
| `1.3` | **按规则正式扩入蓝色阶，并补齐组件与图标语义。** ① 新增 `blue` 10 阶（系统自有取值，非外部抄录），承担源代码文件图标、链接、信息态三件事，**不参与任务状态四态**——触发条件是本规范 v1.2 预先写明的「某色相开始承担识别责任、而四条彩色阶已被任务状态占满」，文件树验证了这一点。② **恢复文件类型色**并全部映射到自有色阶（源码 blue / 样式 purple / 数据 amber / 媒体 green / 文档 gray），红色不参与文件类型以免与 `git-deleted` 同行两处红。③ 新增 `icon-*` 图标语义色——图标常需比同行文字低一级。④ 新增 `viz-1..5` 数据可视化序列色，取五条彩色阶的 `600` 阶，**超过 5 个序列不加色相**。⑤ 补 `border-brand` / `border-contrast`、`rounded.none`、独立 `fontWeight` 刻度。⑥ 补 11 个组件规格：Avatar、Tag、Progress、Alert/Banner、Tooltip、Switch、Checkbox/Radio、Select、Breadcrumb、Pagination、Skeleton。 |
| `1.4` | **按真实原型的核检结果补齐五处规范缺口。** 来源是对一份消费本规范的客户端原型做的全量核检——它违反规范的地方，有一半是规范没覆盖到的地方。① 新增 **「玻璃与半透明表面」**：定义 `surface-glass` 与不透明度**下限**（Light `0.76` / Dark `0.78`，由最差背景反推），并写明玻璃上禁止承载 `text-tertiary` 及以下；同时澄清**玻璃上的交互态继续用既有 `alpha-*`，不另造一套白色叠加**——白叠白在浅色壁纸上会消失。② 新增 **「分类色」** `category-1..4`：复用四条彩色阶的 `100 / 900`，只作用于身份标识面，红不参与；这是 v1.3 之后暴露的第二个「色相承担识别责任」场景，用复用而非扩阶解决。③ 新增 **「插画与营销资产的边界」**：闭合原则原本无条件，导致封面、样张、插画无法绘制；现划出豁免区并给四条约束。④ 新增 `label-11`，**限拉丁字母与数字**，中文最小仍为 12px——把原本一刀切的「不小于 12px」换成按字符集判定。⑤ 图标库由「Lucide 为唯一基准库」改为**约束特征 + 选定后全局唯一**，库名不再写死。另新增 `tools/audit-consumer.py`，把本次核检固化为可对任意 HTML/CSS 运行的脚本。 |
| `1.2` | **色彩系统严格闭合**：全部色值收敛到 `gray / purple / green / amber / red` 五条自有色阶，删除所有体系外色值。① 语法色的 `function` 取消独立着色并入 `text-primary`——它是过去引入外部蓝色的唯一原因；其余四项本就是系统值，改为显式引用色阶。② **文件类型色整体取消**，识别改由图标形状 + 扩展名承担，图标统一 `text-secondary`；理由是颜色在此不承担唯一识别责任，却要占用已被任务状态占满的色相预算。③ Git 状态色归位到系统阶，并从 `700` 提到 `800 / 900`——`700` 阶在 Light 下 `added` 仅 `4.43`、`untracked` 仅 `3.10`，标记是 mono-12 文字，达不到 `4.5`。新增「闭合原则」与「同色不同形」两条判据。<br>另：「规范来源与适用边界」改写为「继承与边界」，去掉本机绝对路径与草稿口吻，保留品牌紫继承约束与对外表述边界。 |

## 色彩系统

### 双层结构

颜色分两层使用，业务组件**只引用语义别名**，不直接引用色阶：

- **色阶层**：`gray` / `alpha` / `purple` / `green` / `amber` / `red`，每个 10 阶，Light 与 Dark 各一套值。
- **语义层**：机器 frontmatter 使用 `light-*` / `dark-*` 显式别名和组件变体，避免静态 YAML 无法表达运行时主题切换；产品代码再把它们映射为 `text-primary`、`border-default`、`status-running` 等主题无关 CSS Variables。

实现契约（已在参考实现中验证）：

```css
/* 第 1 层：色阶。主题切换只重写这一层 */
:root            { --gray-900: #4d4d4d; --purple-100: #f6f2fe; /* … */ }
[data-theme=dark]{ --gray-900: #c2c2c2; --purple-100: #1e1430; /* … */ }

/* 第 2 层：语义别名。主题无关，只写一次 */
:root { --text-secondary: var(--gray-900); --st-running-bg: var(--purple-100); }

/* 组件：只引用第 2 层 */
.chip.running { background: var(--st-running-bg); }
```

**业务组件样式里出现任何色阶名或色值，都视为违规。** Frontmatter 顶层的 `palette:` 是给设计工具和导出脚本读的完整色板目录，**不属于 `components:`**，按组件生成代码的工具链不应消费它。运行时新增组件不需要为 Dark 补色，新增主题也不改组件——主题只重写第 1 层变量。

### 阶数即意图

每个非背景色阶都是 10 阶，**阶数编码用途，不只是明暗**：

| 阶 | 用途 |
|---|---|
| `100` | 默认背景（浅色区块、Chip 底、选中底） |
| `200` | Hover 背景 |
| `300` | Active / Pressed 背景 |
| `400` | 默认边框 |
| `500` | Hover 边框 |
| `600` | Active 边框、焦点环、品牌锚点 |
| `700` | 实色填充（高对比，承载白字或深字） |
| `800` | 实色填充 Hover |
| `900` | 次级文字与图标 |
| `1000` | 主要文字与图标 |

推导规则：一个 `100` 底的元素，Hover 走 `200`、Active 走 `300`；它的边框从 `400` 到 `500` 到 `600`。新组件按这条规则取值即可，不需要为每个组件单独定义状态色。

**唯一例外：Dark 主题的实色填充 Hover 不走 `700 → 800`。** Light 色阶里阶数越高越深，`700 → 800` 让实色底变深，白字对比度上升（紫 6.34 → 8.36）；Dark 色阶里阶数越高越浅，同一条规则会让实色底变浅、白字对比度下降（紫 5.49 → **4.15，不达标**）。Dark 的实色 Hover 必须往「对比度不降」的方向取值——品牌紫取 `600`（白字 `4.90`），并保持前景色与静止态一致。**前景色在 Hover / Active 之间翻转是缺陷，不是解法**：鼠标移上去文字由白变黑，用户会读成控件换了一个。

### 表面

| 角色 | Light | Dark | 用途 |
|---|---:|---:|---|
| `background-100` | `#ffffff` | `#1c1c1c` | 主表面：卡片、面板、对话框、输入框 |
| `background-200` | `#fafafa` | `#171717` | 次级表面：页面底、侧栏底、代码块底、嵌入区块 |

`background-200` 只用于页面基底和轻微分隔，不作为通用控件填充。需要「更深一层」的实心块时用 `gray-100`，不要继续压到近纯黑；`#0a0a0a` 只用于 `on-fill-dark`、媒体遮罩或特殊沉浸场景。**`gray-*` 与 `background-*` 是两套刻度，不可互换。**

### 玻璃与半透明表面

独立客户端的外壳常做成浮在桌面壁纸上的磨砂玻璃。这是**唯一允许背景内容透出的表面**，也因此是整套系统里唯一无法静态核算对比度的地方——必须用规则把不确定性关起来。

| 语义别名 | Light | Dark |
|---|---|---|
| `surface-glass` | `rgba(255,255,255,0.82)` | `rgba(28,28,28,0.82)` |
| `glass-border` | `alpha-200` | `alpha-300` |

配合 `backdrop-filter: blur(32–48px)`。壁纸缺失时必须有兜底实色（Light 回落 `background-100`，Dark 回落 `background-100`），不允许玻璃层直接露出透明。

#### 不透明度是算出来的，不是调出来的

`0.82` 不是观感取值。把背景取到**最差情况**（Light 取纯黑壁纸、Dark 取纯白壁纸），反推 `text-secondary` 仍达 `4.5` 所需的下限：

| 不透明度 | Light 最差底 | `text-primary` | `text-secondary` | `text-tertiary` |
|---:|---|---:|---:|---:|
| `0.70` | `#b2b2b2` | 8.46 ✅ | **3.99 ⚠️** | **2.40 ⚠️** |
| `0.76` | `#c2c2c2` | 10.06 ✅ | 4.75 ✅ | **2.86 ⚠️** |
| **`0.82`** | `#d1d1d1` | **11.74 ✅** | **5.54 ✅** | **3.34 ⚠️** |

| 不透明度 | Dark 最差底 | `text-primary` | `text-secondary` | `text-tertiary` |
|---:|---|---:|---:|---:|
| `0.70` | `#606060` | 5.77 ✅ | **3.53 ⚠️** | **2.43 ⚠️** |
| `0.78` | `#4e4e4e` | 7.63 ✅ | 4.67 ✅ | **3.22 ⚠️** |
| **`0.82`** | `#454545` | **8.79 ✅** | **5.38 ✅** | **3.71 ⚠️** |

**下限：Light `0.76`、Dark `0.78`。** 取 `0.82` 是为留余量。低于下限即使在自家壁纸上看着没问题，换一张壁纸就会不达标——**玻璃表面的对比度必须按最差背景判定，不能按当前壁纸判定**。

#### 玻璃上禁止承载 `text-tertiary` 及以下

上表的第四列在任何可用不透明度下都不达标：要让 `text-tertiary` 在玻璃上达到 `4.5`，Light 需要 `0.94`——那已经不是玻璃了。

- 玻璃表面只承载 `text-primary` 与 `text-secondary`。**时间戳、来源、计数等原本用 `text-tertiary` 的元数据，在玻璃上一律提升到 `text-secondary`。**
- `text-disabled`（`700`）在玻璃上同样不可用；玻璃区内的 Disabled 控件改用降低不透明度以外的手段（移除交互反馈 + 说明文字）。
- 状态色 `900` 文字不要直接放在玻璃上，需要状态时用完整 Chip（`100` 底自带不透明表面）。

#### 玻璃上的交互态继续用 `alpha-*`，不要另造一套

这是最容易搞错的一点。直觉是「玻璃上用白色叠加做 Hover」，但**白叠白在浅色壁纸上会消失**：玻璃基底在亮壁纸区已接近 `#ffffff`，再叠 24% 白几乎没有变化；同一条规则在暗壁纸区却很明显。结果是 Hover 强度随壁纸漂移。

正确做法是**朝不透明方向反向叠加**——Light 玻璃上用黑色 `alpha-*`，Dark 玻璃上用白色 `alpha-*`，与非玻璃表面完全一致：

| 状态 | Light 玻璃 | Dark 玻璃 |
|---|---|---|
| Hover | `alpha-100` | `alpha-100` |
| Active / Pressed | `alpha-200` | `alpha-200` |
| Selected | `purple-100`（不透明）| `purple-100`（不透明）|

因为不透明度下限保证了玻璃基底始终不低于 `#d1d1d1`（Light）/ 不高于 `#454545`（Dark），既有 `alpha-*` 在两端都能产生稳定可见的差量。**玻璃不需要自己的交互色阶**——需要为玻璃手写一串 `rgba(255,255,255,0.16 / 0.2 / 0.24 / 0.28 / 0.34 / 0.42 / 0.62)`，就说明叠加方向搞反了。

- 选中态必须用**不透明**填充（`purple-100`），不能用半透明——选中是持久状态，不允许强度随壁纸变化。
- 玻璃区内的输入框、卡片等需要独立边界的控件，使用**不透明** `surface-primary`，不要做成嵌套玻璃。**玻璃不叠玻璃。**

### 实色灰与 alpha 灰

- **实色 `gray-*`** 在任意底色上都保持自己的对比度，用于**文字、图标和不透明填充**。
- **半透明 `alpha-*`** 会叠加下层颜色，用于**边框、分隔线、Hover 底、遮罩、骨架屏**。嵌套表面用 alpha 边框，不必为每一层重新定义边框色。

| 语义别名 | Light | Dark |
|---|---|---|
| `text-primary` | `gray-1000` `#171717` | `gray-1000` `#f5f5f5` |
| `text-secondary` | `gray-900` `#4d4d4d` | `gray-900` `#c2c2c2` |
| `text-tertiary` | `gray-800` `#6e6e6e` | `gray-800` `#a1a1a1` |
| `text-disabled` | `gray-700` `#8f8f8f` | `gray-700` `#7a7a7a` |
| `border-default` | `alpha-200` | `alpha-200` |
| `border-strong` | `alpha-400` | `alpha-400` |
| `control-border` | `gray-700` `#8f8f8f` | `gray-700` `#7a7a7a` |
| `border-hover` | `alpha-500` | `alpha-500` |
| `overlay` | `alpha-600` | `alpha-800` |

**文字只用 `1000 / 900 / 800` 三阶。** `text-tertiary`（`800`）承载时间戳、来源、辅助元数据这类**用户读得到但不影响决策**的信息，它仍然满足 AA。`text-disabled`（`700`）只用于 Disabled 控件与 Placeholder，**不承载任何需要被读到的信息**——它在两个主题下都不满足 4.5:1（见无障碍章节的实测值）。不要用 `700` 写正文、说明或元数据。

### 紫色的边界

在任务域和通用界面中，紫色只出现在三种地方，其余一律中性：

1. **品牌**：Logo、品牌标记、欢迎与空状态插画。
2. **活动态**：运行中的任务、正在执行的阶段、进度指示。
3. **选中与焦点**：导航当前项、选中项的浅色底，以及紧凑无边框控件的键盘焦点环。

| 语义别名 | 取值 | 说明 |
|---|---|---|
| `brand` | `purple-600` `#834df0` | 品牌锚点，两个主题同值；用于焦点环、活动边框、品牌标记 |
| `brand-solid` | `purple-700` | 实色 Accent 按钮底；Light `#6f3cd8`，Dark `#7b45e5` |
| `brand-selected-bg` | `purple-100` | 选中底；Light `#f6f2fe`，Dark `#1e1430` |
| `brand-on-selected` | `purple-900` | 选中底上的文字；Light `#4a2593`，Dark `#c4a9fb` |

代码域中的 Keyword 语法色是唯一例外，只允许出现在代码块内部，不能借用为业务强调色；文件图标一律中性，不使用紫色。**紫色实色区域不超过单个视口面积的 8%**（欢迎页与空状态除外）。一个操作区最多一个实色紫按钮，且不与中性 Primary 按钮并列争夺最高层级。不使用蓝紫大渐变作为通用背景，不使用发光描边制造 AI 感。

### 状态色：四态，不是三态

Agent 工作台的状态模型是四态，**「运行中」必须与「已完成」分开表达**——这是长任务产品与普通表单产品最大的差别。

| 状态 | 色阶 | Light 前景 / 背景 / 边框 | Dark 前景 / 背景 / 边框 | 场景 |
|---|---|---|---|---|
| Running 运行中 | `purple` | `#4a2593` / `#f6f2fe` / `#d6c4fa` | `#c4a9fb` / `#1e1430` / `#3d2a5e` | 执行中、同步中、生成中 |
| Waiting 等待用户 | `amber` | `#7a4500` / `#fff7e6` / `#f5ce7a` | `#f5c67f` / `#2a1c08` / `#5f4218` | 等待确认、等待授权、待验证 |
| Completed 已完成 | `green` | `#0e5c34` / `#eaf7ee` / `#a2d9b6` | `#8fe3b4` / `#0e2318` / `#22553a` | 已完成、已验收、验证通过 |
| Failed 失败 | `red` | `#8e1420` / `#fef0f0` / `#f5aeb2` | `#f49ba1` / `#2c1214` / `#63292e` | 失败、错误、验证未通过 |

规则：

- 状态色**必须同时配合文字**，不允许只用颜色点区分状态。图标可选，文字必需。
- **独立状态点**（不在 Chip 内、直接画在卡片或列表行上的 8px 圆点）不使用 `900` 文字色，而是用 Running `purple-600`、Waiting `amber-700`、Completed `green-700`、Failed `red-700`——`900` 是为浅色底设计的，画成实心点在白底或深底上都偏灰。
- **归档是第五个 UI 态，但不是第五种颜色**。任务被接受并归档后进入终态，状态点用 `gray-700`（`gray-500` 只有 1.8:1，达不到非文字对比度）、文字用 `text-secondary`，不再占用绿色。绿色留给「刚完成、等你确认」这个需要注意的时刻；已归档的任务不需要再吸引注意。
- 同一对象只显示一个主状态。「运行中且需要用户输入」以 **Waiting** 为主状态，把运行信息放进说明文字。
- 「待验收」用 `green`（工作已完成，等你确认），「待验证」用 `amber`（系统尚未确认结果可靠）——两者是不同的事，不要混用。
- 状态色不用于装饰性强调；需要强调数值或层级时用字重和布局。

### 代码与文件语义

代码域是独立的技术语义层，但**不引入体系外的色相**。它与任务状态共用同一批色阶，靠两件事区分：**命名**（必须使用 `code-*` / `git-*`，禁止直接借用 `completed`、`waiting`、`failed` 等任务状态 Token）和**形态**（任务状态是填充的 Chip，代码域只做中性底上的前景色与单字标记，从不填充）。

> **闭合原则：整套系统只有 `gray / blue / purple / green / amber / red` 六条色阶（一条中性 + 五条彩色），任何位置都不得出现不属于这六条阶的色值。** 代码域曾经借用过一组外部编辑器配色，其中多数与系统色阶只差十几个 RGB 单位——那是取值漂移，不是设计需要。蓝色是唯一按规则正式扩入的色相（见下），其余外部值全部已收敛。

#### 蓝色的职责

蓝是系统**第五条彩色阶**，承担三件事，**不参与任务状态四态**：

1. **技术标识**：源代码文件图标。
2. **链接**：正文与详情中的可跳转文字。
3. **信息态**：中性提示条（不是警告、不是错误，只是「有件事你可能想知道」）。

加入蓝阶的判据是本规范预先写明的：**当某个色相开始承担识别责任、而四条彩色阶已被任务状态占满时，就正式扩一条，而不是从别处夹带孤立值。** 文件树验证了这一点——源代码文件是文件树里最多的一类，若把它染成紫色，紫会铺满整个文件树，与「运行中」和品牌语义直接冲突。

蓝**不得**用于表达任何任务状态、成功、警告或错误。它在任务域中的唯一合法出现是链接与信息条。

#### 代码语法色

代码区域统一使用 `background-200` 作为底色，未命中的普通代码使用 `text-primary`。语法高亮只定义**三类着色语义 + 注释**，不按语言不断扩张色板。

| Token | Light | Dark | 色阶来源 | 适用内容 |
|---|---:|---:|---|---|
| `code-syntax-keyword` | `#6f3cd8` | `#c4a9fb` | `purple-700 / 900` | 关键字、控制流、修饰符 |
| `code-syntax-string` | `#127040` | `#8fe3b4` | `green-800 / 900` | 字符串、模板文本、正则内容 |
| `code-syntax-number` | `#8f5400` | `#f5c67f` | `amber-800 / 900` | 数字、布尔值、常量字面量 |
| `code-syntax-comment` | `#6e6e6e` | `#a1a1a1` | `gray-800` | 注释、文档注释、禁用代码说明 |

- **函数名与方法调用不单独着色，使用 `text-primary`。** 它与标点、运算符、变量名同属「结构性 Token」，本来就该由中性色承担；单独给它一个色相，是过去引入体系外蓝色的唯一原因。
- 标点、运算符、变量名和未知 Token 同样使用 `text-primary`，不要为每种语法节点增加颜色。
- 语义颜色只改变前景色，不改变字重、字号或字符宽度，避免同一行代码产生视觉跳动。
- 搜索命中、选中行和 Diff 背景属于交互或变更反馈，不占用语法颜色。
- 代码块内的紫色只出现在关键字上。**代码块是自足语境**，其中的紫不表示「运行中」，界面其余部分的紫也不会被读成关键字——两者从不同屏出现在同一容器里。

#### 文件类型色

文件类型色**只作用于 `16px` 文件图标**，`700`（Light）/ `800`（Dark）阶。**文件名始终使用中性文字色**——整行的着色预算已经给了 Git 标记。

| 类别 | 图标 | Light | Dark | 色阶来源 | 扩展名示例 |
|---|---|---:|---:|---|---|
| 源代码 | `file-code` | `#1a56c4` | `#6ba3f0` | `blue-700 / 800` | `.ts` `.tsx` `.js` `.py` `.go` `.rs` `.java` |
| 样式与标记 | `file-code` 尖括号变体 | `#6f3cd8` | `#c4a9fb` | `purple-700 / 900` | `.css` `.scss` `.less` `.html` |
| 结构化数据 | `file-json` | `#a66300` | `#f0b45c` | `amber-700 / 800` | `.json` `.yaml` `.yml` `.toml` `.xml` |
| 媒体 | `image` / `film` | `#17864a` | `#66d097` | `green-700 / 800` | `.png` `.jpg` `.svg` `.webp` `.mp4` |
| 文档 | `file-text` | `#6e6e6e` | `#a1a1a1` | `gray-800` | `.md` `.txt` `.pdf` |
| 未知 / 无扩展名 / 目录 | `file` / `folder` | `text-secondary` | `text-secondary` | `gray-900` | — |

- 图标按**非文字**标准判定（`3:1`），实测 Light `4.43–6.34` / Dark `6.93–9.72`，全部有较大余量。
- **红色不参与文件类型**：它在文件树里已经被 `git-deleted` 占用，再用于媒体类型会造成同行两处红。
- 颜色只是**扫视加速**，不承担唯一识别责任——扩展名文字始终在旁边，图标轮廓本身也可辨认。这条决定了色觉障碍用户不会丢失信息。
- Lockfile 跟随其数据格式；测试文件跟随源代码类型，不另设「测试色」。目录与未知类型保持中性，不自动分配新颜色。

#### Git 状态色

Git 状态色用于文件树、变更列表和 Diff 导航。状态必须同时显示字母或文字标记，不允许只靠文件名变色。

标记是 `mono-12` **文字**，按 `4.5:1` 判定，因此取 `800`（Light）/ `900`（Dark）阶——`700` 阶在 Light 下 `added` 仅 `4.43`、`untracked` 仅 `3.10`，不达标。

| Token | Light | Dark | 色阶来源 | 标记 | 含义 |
|---|---:|---:|---|---:|---|
| `git-added` | `#127040` | `#8fe3b4` | `green-800 / 900` | `A` | 已加入版本控制的新文件 |
| `git-modified` | `#8f5400` | `#f5c67f` | `amber-800 / 900` | `M` | 已跟踪文件发生修改 |
| `git-deleted` | `#a81826` | `#f49ba1` | `red-800 / 900` | `D` | 已跟踪文件被删除 |
| `git-untracked` | `#6e6e6e` | `#a1a1a1` | `gray-800` | `U` | 尚未加入版本控制的文件 |

- Git 颜色只作用于状态标记、变更计数或文件图标右侧的 2px 状态线；文件名保持 `text-primary / text-secondary`。
- **Git 与任务状态同色不同形**：`git-modified` 的琥珀是中性底上的一个字母 `M`，「等待你的决定」的琥珀是一枚填充 Chip。**颜色相同、形态不同、语境不同**——文件树里不会出现任务 Chip，任务流里不会出现单字标记。靠形态而不是靠色相区分域，是这套系统能只用五条色阶闭合的前提。
- Diff 行背景继续使用 `green-100`（新增）和 `red-100`（删除）；`git-modified` 的琥珀色不铺满代码行。
- 冲突状态不新增第五种颜色，使用 `git-modified` + `!` 标记，并在详情中写明「存在冲突」。

### 图标色

图标默认使用 `currentColor` 跟随所在文字的语义色。但列表、工具栏、表单前后缀里的图标常需要**比文字低一级**——图标的视觉重量本来就比同尺寸文字轻，跟着 `text-primary` 会显得过重。这些场景使用独立的 `icon-*` 语义色：

| 语义别名 | 指向 | 用途 |
|---|---|---|
| `icon-default` | `gray-900` | 列表项、工具栏、输入框前后缀的常规图标 |
| `icon-secondary` | `gray-800` | 次级图标、元数据旁的小图标 |
| `icon-disabled` | `gray-700` | Disabled 控件内的图标 |
| `icon-brand` | `purple-700 / 900` | 品牌标记、活动态图标 |
| `icon-on-fill` | `#ffffff` / `#0a0a0a` | 实色按钮内的图标，跟随该按钮的 `on-fill` 前景 |

- **图标与相邻文字同处一行时，图标用 `icon-default`、文字用 `text-primary`** 是默认组合；两者同色只在标题和强调场景使用。
- 纯图标按钮的图标使用 `icon-default`，Hover 提升到 `text-primary`。
- 状态图标不走这套，使用状态色（见「状态色」）。
- 文件类型图标不走这套，使用 `file-*`（见「文件类型色」）。

### 数据可视化

Agent 工作台的图表（Token 用量、阶段耗时、任务分布）**使用同一套闭合色阶**，不引入独立的图表调色板。

| Token | 指向 | 序列 |
|---|---|---|
| `viz-1` | `blue-600` | 第 1 序列 |
| `viz-2` | `purple-600` | 第 2 序列 |
| `viz-3` | `green-600` | 第 3 序列 |
| `viz-4` | `amber-600` | 第 4 序列 |
| `viz-5` | `red-600` | 第 5 序列 |
| `viz-neutral` | `gray-600` | 「其他」「未分类」「基线」 |

- **序列超过 5 个不引入新色相**，改用同色相不同阶（`600 → 400`）、图案填充或直接改图表类型。超过 5 个分类还要靠颜色区分，通常说明图表本身选错了。
- 图表里的 `red` / `amber` / `green` **不自动带状态含义**——它们只是第 3/4/5 序列。若图表要表达状态（成功率、失败数），必须与状态色语义一致，且在图例中写明。
- 单序列图表使用 `viz-1`；强调某一项用 `brand`，其余降为 `viz-neutral`。
- 图表必须提供除颜色外的第二编码（图例文字、直接标注或图案），不依赖颜色单独区分序列。

### 分类色

产品里会出现**既不是状态、也不是数据序列**的第三类着色需求：给角色、领域或对象类型一个稳定的身份色（UX 专家 / UI 专家 / 智囊团、文档 / 原型 / 数据）。这是 v1.3 之后暴露的第二个「色相开始承担识别责任」的场景。

**它用复用解决，不用扩阶解决。** 与蓝色不同，分类色不需要新色相——它出现在头像、封面、徽标这类**独立的身份标识面**上，不与任务流同处一行，因此可以安全复用已有色阶（这正是「同色不同形」判据的用法）。

| Token | 背景 | 前景 |
|---|---|---|
| `category-1` | `blue-100` | `blue-900` |
| `category-2` | `purple-100` | `purple-900` |
| `category-3` | `green-100` | `green-900` |
| `category-4` | `amber-100` | `amber-900` |
| `category-neutral` | `gray-200` | `gray-900` |

- **只有四类，红不参与分类。** 与文件类型同理：红是失败色，一个角色不应该长得像一次失败。
- **超过四类不加色相**，第五类起使用 `category-neutral` + 首字母或图形区分。需要区分的类别超过四种时，通常说明该用图形符号而不是颜色。
- **作用范围限身份标识面**：头像底、封面、角色徽标、空间图标。**不得进入 Status Chip、状态点、任务卡边框或任何与任务状态同处一行的位置**——那里紫色只能读作「运行中」。
- 分类色**只用 `100` 底 + `900` 字**这一种形态，不做实色填充。实色是状态与品牌的形态。
- 分类到色号的映射必须在产品内**全局稳定**：同一个角色在任何页面都是同一个 `category-n`，不按列表位置轮转。

### 插画与营销资产的边界

闭合原则约束的是**界面**，不是**图画**。封面样张、空状态插画、引导页配图、产品理念页这类资产，如果只允许使用六条色阶，所有配图会长成同一张。这里划出豁免区，并用约束换自由：

**豁免范围**：`.cover` / `.illustration` / 空状态插图 / 营销与理念页 / 模板缩略样张 / 头像立绘。**不含**任何可交互元素、任何承载文字信息的控件。

四条约束：

1. **不与状态色相邻**。插画色不得出现在 Status Chip、状态点、介入卡等状态元件的同屏相邻位置——扫视时读者无法分辨哪个红是「失败」、哪个红是插画。
2. **不承载信息**。插画里的颜色不得是理解内容的唯一途径；抽掉颜色后信息不丢失。
3. **不进入交互态**。插画色不用于 Hover、Selected、Focus——交互反馈一律走系统色阶。
4. **必须双主题成对给出**。插画资产在 Dark 下需要单独取值，不允许 Light 值直接沿用。

插画上的**文字**不豁免：任何绘制在插画之上、用户需要读到的文字，仍按 `4.5:1` 判定。

> 判断是不是插画只看一条：**它是否可以被替换成一张 PNG 而不影响任何功能。** 可以，就是插画；不可以，就是界面，必须闭合。

**豁免要可识别**：插画容器的类名必须带可辨认的前缀或词根（`illustration` / `cover` / `artwork` / `mockup` / `portrait` / `empty-state` / `poster` 等），否则核检工具无法把它与界面区分，只能按违规报出。**命名是这条豁免的兑现方式**——藏在 `.card-3` 里的插画色值等同于违规。

### 实色填充上的前景色

**填充色的明度决定前景色，主题不决定。** 这是使用 10 阶色阶时最容易出错的地方：`700` 在 Light 下是深色（承载白字），在 Dark 下多数是浅色（必须承载深字）。

| 填充 | 前景 | 计算对比度 |
|---|---|---:|
| Light 全部 `700` 实色底 | `on-fill-light` `#ffffff` | 紫 6.3 · 蓝 6.6 · 其余均 ≥ 4.5:1 |
| Dark `purple-700` `#7b45e5` | `on-fill-light` `#ffffff` | 5.5:1（紫是 Dark 下唯一仍配白字的） |
| Dark `green / amber / red / blue-700` | `on-fill-dark` `#0a0a0a` | 蓝 5.7:1 · 红 5.5:1 · 绿与琥珀更高 |

判定规则：**填充相对亮度低于 `0.35` 用 `on-fill-light`，否则用 `on-fill-dark`。** 不要写成「Dark 主题一律白字」——Dark 下的绿、琥珀、红实色底配白字会掉到 3.6:1 左右，不达标。

### 对比度实测

以下数值由脚本按 WCAG 2.1 相对亮度公式逐对核算得出，非估计值。**调整任一色值后必须重算受影响的配对**，不能凭阶数假设达标。

#### 文字对比度（目标 AA `4.5:1`）

| 配对 | Light | Dark |
|---|---:|---:|
| `text-primary`（`1000`）on `background-100` | 17.93 ✅ | 15.63 ✅ |
| `text-primary` on `background-200` | 17.18 ✅ | 16.44 ✅ |
| `text-secondary`（`900`）on `background-100` | 8.45 ✅ | 9.57 ✅ |
| `text-secondary` on `background-200` | 8.10 ✅ | 10.06 ✅ |
| `text-tertiary`（`800`）on `background-100` | 5.10 ✅ | 6.60 ✅ |
| `text-tertiary` on `background-200` | 4.89 ✅ | 6.94 ✅ |
| `text-disabled`（`700`）on `background-100` | **3.23 ⚠️** | **3.97 ⚠️** |
| `purple-900` on `purple-100` | 9.64 ✅ | 8.69 ✅ |
| `green-900` on `green-100` | 7.32 ✅ | 10.86 ✅ |
| `amber-900` on `amber-100` | 7.35 ✅ | 10.46 ✅ |
| `red-900` on `red-100` | 8.34 ✅ | 8.35 ✅ |
| 状态 `900` 直接置于 `background-100` | 7.84 – 10.62 ✅ | 8.16 – 11.21 ✅ |
| 代码语法色 on `background-200` | 4.89 – 6.07 ✅ | 6.94 – 11.79 ✅ |
| `text-primary` on `surface-glass`（**最差背景**）| 11.74 ✅ | 8.79 ✅ |
| `text-secondary` on `surface-glass`（**最差背景**）| 5.54 ✅ | 5.38 ✅ |
| `text-tertiary` on `surface-glass`（**最差背景**）| **3.34 ⚠️** | **3.71 ⚠️** |
| `category-n` `900` 文字 on 对应 `100` 底 | 7.32 – 9.82 ✅ | 8.69 – 10.86 ✅ |

- **四套状态色的 `900` on `100` 全部达标**，两个主题都是。Chip 的取色公式（`100` 底 + `400` 边 + `900` 文）可以放心套用到新状态；状态文字脱离 Chip 直接放在表面上也达标。
- **`gray-700` 不能当文字用**，这是文字里唯一不达标的一项。它只是 Disabled 与 Placeholder 的色。

#### 非文字对比度（WCAG 1.4.11，目标 `3:1`）

| 元件 | Light | Dark |
|---|---:|---:|
| 状态点 `purple-600` / `green·amber·red-700` on `background-100` | 4.62 – 5.87 ✅ | 3.48 – 7.54 ✅ |
| 选中态边框 `purple-600` on `background-100` | 4.90 ✅ | 3.48 ✅ |
| 状态 `400` 边框 on `background-100` | **1.50 – 1.81 ⚠️** | **1.37 – 1.97 ⚠️** |
| 装饰性边框 `alpha-400` on `background-100` | **约 1.4 ⚠️** | **约 1.5 ⚠️** |
| 控件识别边框 `gray-700` on `background-100` | 3.23 ✅ | 3.97 ✅ |
| 中性焦点边框 `gray-1000` on `background-100` | 17.93 ✅ | 15.63 ✅ |
| Git 标记 `800 / 900` on `background-200` | 4.89 – 5.89 ✅ | 6.94 – 11.79 ✅ |
| 文件类型图标 `700 / 800` on `background-200` | 4.43 – 6.34 ✅ | 6.93 – 9.72 ✅ |
| `blue-900` on `blue-100` | 9.82 ✅ | 9.67 ✅ |
| `blue-800`（链接 / 图标）on `background-200` | 8.27 ✅ | 6.93 ✅ |
| `blue-700` 实色底 + 白字(L) / 深字(D) | 6.62 ✅ | 5.74 ✅ |
| `blue-600` 作状态点 / 边框 on `background-100` | 4.65 ✅ | 3.83 ✅ |

`400` 阶和 `alpha-400` 都**达不到 3:1**，它们只能承担装饰性分隔，不能负责识别交互控件：

- **状态 Chip 的 `400` 边框只承担分组和修饰。** 它还有状态文字和状态点，不依赖边框单独传递信息。
- **Input、Select、Checkbox、空拖拽区等需要边界才能识别的控件，默认使用 `control-border` → `gray-700`。** 可见 Label 不能替代控件轮廓，尤其是白色输入框位于 `#fafafa` 页面时。
- **交互态必须持续可见**：Hover 可强化填充或边框；有边框控件的 Focus 使用中性 `focus-border`，无边框控件才使用 `purple-600` 双层环。
- 不要靠把低对比边框加粗到 2px 解决问题——加粗不改变对比度，只增加视觉噪声。

### 焦点环归属

焦点环的归属只看一条标准：**键盘焦点实际落在哪个元素**，不看视觉上哪个外框更像控件。

**焦点用哪种形式，由控件静止态有没有可见边框和控件占据的视觉面积共同决定。焦点绝不改变控件的尺寸与位置。**

| 控件 | 焦点表达 |
|---|---|
| 静止态**有**可见边框：Input、Search、多行输入区 | 原有 `1px control-border` 改为 `1px focus-border`；Light / Dark 分别使用 `gray-1000`。不叠加紫色环、外发光或背景色 |
| 大尺寸复合输入容器：任务输入框、Prompt Composer、带工具栏的输入区 | 与普通有边框控件相同，只使用 `1px focus-border`。紫色保留给文本光标、发送按钮和运行状态，不沿容器周长铺开 |
| 静止态**无**可见边框：按钮、链接、列表行、Segment、Chip、Tab | 用双层焦点环 `0 0 0 2px {当前元素所在表面色}, 0 0 0 4px {purple-600}` |

- 有边框控件不用品牌环：环画在边框之外会让控件「胖一圈」；对于任务输入框这类大容器，紫色沿整圈展开还会形成比内容更强的视觉框架。
- `focus-border` 使用主题对应的 `gray-1000`，在 `background-100` 上的对比度为 Light `17.93:1` / Dark `15.63:1`。依靠 1px 中性边框即可清楚表达焦点，同时不制造品牌高亮。
- 双层焦点环的内层 `2px` 是表面色间隙（不可见），外层 `2px` 才是可见的那条。内层间隙使用元素所在表面色，不固定为 `background-100`。
- 搜索框、任务输入区、带前后缀字段等「容器 + 内部裸 `input` / `textarea`」复合控件，键盘焦点虽然落在内部输入元素，但**焦点环归外层容器**。优先使用容器 `:has(input:focus-visible)`；兼容实现可使用 `:focus-within` 并结合键盘输入模式判断。
- 复合控件内部的裸 `input` / `textarea` 必须显式设置 `outline: none` 与 `box-shadow: none`，焦点由外层容器的中性边框变色表达，内部元素不再单独指示。
- Segmented Control、Chip 组和 Tab 组的容器只负责布局与 ARIA 分组，焦点环画在当前获得焦点的 Segment、Chip 或 Tab 上，**不画在组容器上**。
- 只有组容器本身是单一可聚焦控件时，焦点环才允许落在容器；不能因为容器有背景、边框或圆角就把环错误地提升到容器。
- **焦点态下整个控件只能有一条可见描边，且尺寸不变。** 中性边框加一圈品牌环仍然算两条，不允许同时出现。
- 焦点**只用一种视觉手段**：改了边框色就不再加环、不加外发光、不改背景，反之亦然。
- **Focus、Active 与 Selected 不互相替代。** Focus 只说明键盘位置；Active / Pressed 只在按下瞬间使用 `alpha-100 / alpha-200` 填充；Selected 使用 `purple-100` 浅底与对应文字色，不使用持续的 `purple-600` 高亮描边。
- 给既有系统换规范时，除了补上规范要求的焦点表达，**还必须拦掉原系统里已有的焦点表达**。最常见的是 `:focus-within` 里已经写了 `border-color` 变色，再叠一层环就成了两条描边。先减后加，不要只加不减。
- 所有可交互元素在 `:focus-visible` 下都必须有可见焦点指示；移除浏览器默认轮廓前，必须确认规范焦点环已经落在正确目标上。

### 其他无障碍要求

- 正文与背景对比度不低于 AA `4.5:1`；18px 以上或加粗的大号文字不低于 `3:1`。
- Dark 主题不依赖阴影区分相邻表面，必须同时使用色阶差或 alpha 边框。
- 不用颜色单独表达选中、错误或成功；同时提供文字、图标或结构。
- 文本选区使用 `purple-300`（Light）/ `purple-400`（Dark）作背景，保持选中文字仍可读。

## 字体系统

### 字体策略

界面使用 Inter，中文回退苹方（macOS / iOS）和微软雅黑（Windows）。代码字体以 JetBrains Mono 为首选，系统依次回退到 SFMono-Regular、Menlo、Monaco、Consolas、Liberation Mono、Courier New 与系统等宽字体。代码字体只用于代码、命令、路径、Run 编号、提交信息等技术内容，**不把整个任务界面做成 IDE**。

**中文字距规则**：token 里的负 `letterSpacing` 是为拉丁文字设计的。中文正文（16px 及以下）一律不加字距；只有 20px 以上的中文标题可以使用不超过 `-0.01em` 的负字距。中英混排时以中文规则为准。

### 层级

| Token | Size / Line | Weight | 用途 |
|---|---:|---:|---|
| `heading-32` | `32 / 40` | 600 | 页面主标题、欢迎页 |
| `heading-24` | `24 / 32` | 600 | 区块标题、对话框大标题 |
| `heading-20` | `20 / 28` | 600 | 域标题、面板标题、产物名称 |
| `heading-16` | `16 / 24` | 600 | 卡片标题、任务名 |
| `heading-14` | `14 / 20` | 600 | 小节标题、介入卡标题、表格头 |
| `copy-16` | `16 / 26` | 400 | 长文阅读、重要结论 |
| `copy-14` | `14 / 22` | 400 | 默认正文、对话内容、说明文字 |
| `copy-13` | `13 / 20` | 400 | 次级说明、卡片描述 |
| `label-14` | `14 / 20` | 400 | 单行标签、列表项、表单字段 |
| `label-13` | `13 / 18` | 400 | 元数据、任务卡副行 |
| `label-12` | `12 / 16` | 400 | 时间、来源、Chip、辅助标记 |
| `label-11` | `11 / 14` | 500 | **仅拉丁字母与数字**：ID、编号、计数、角标（见「最小字号」）|
| `button-14` | `14 / 20` | 500 | 默认按钮、Tab、导航项 |
| `button-13` | `13 / 18` | 500 | 小号按钮、紧凑控件 |
| `mono-14` | `14 / 22` | 400 | 独立代码阅读页、放大阅读模式 |
| `mono-13` | `13 / 20` | 400 | 默认代码产物、Diff、日志、路径 |
| `mono-12` | `12 / 16` | 400 | Run 编号、哈希、技术标识 |

`copy-14` 与 `label-14` 覆盖大多数文本。**直接使用 token，不手写 font-size / line-height / weight。**

### 代码字体规则

- 默认代码产物使用 `mono-13`；只有独立阅读页或用户主动放大时使用 `mono-14`，紧凑元数据使用 `mono-12`。
- 代码统一使用 `400` 字重。语法类别、选中项和搜索命中不通过加粗表达，避免字符宽度变化和视觉跳动。
- 禁用代码连字（`font-variant-ligatures: none`），确保 `!=`、`=>`、`===` 等字符按源码原样呈现。
- 保留源码中的缩进配置；无法识别时 `tab-size` 回退为 `2`。不得为了适应卡片宽度重排代码缩进。
- 行号、列号、变更计数启用等宽数字；行号使用 `text-tertiary`，不参与语法高亮。
- 代码默认不自动换行，提供显式「自动换行」开关；窄屏下优先横向滚动，避免改变 Diff 对齐关系。

### 排版规则

- 页面标题不超过两行；标题下方说明当前任务状态或用户下一步，不重复产品口号。
- 正文阅读宽度约 60–75 个中文字符（阅读型页面最大 720px）。
- 主要信息不使用 12px；12px 只用于不影响决策的辅助信息。

#### 最小字号

最小字号**按字符集判定，不按信息层级判定**。11px 的拉丁字母与数字仍然清晰，11px 的中文会丢笔画——汉字在同一字号下的有效笔画密度远高于拉丁字母，这是字形问题，不是偏好问题。

| 内容 | 最小字号 |
|---|---|
| 中文（含中英混排中的任何中文）| **`12px`**，不得再小 |
| 纯拉丁字母与数字：ID、Run 编号、哈希、计数、角标 | `11px`（`label-11` / `mono-12`）|

- **混排即按中文判定。** 「3 个任务」含中文，走 12px；`#A1B2C3` 纯拉丁，可走 11px。
- `label-11` 用 `500` 字重补偿小字号的视觉重量，并**不使用负字距**。
- 刻度到此为止：**没有 10px，也没有 11.5 / 12.5 这类中间值。** 需要更小通常说明该处信息密度过高，应当削减信息或改用渐进披露，而不是继续缩字。
- `label-11` 承载的必须是**辅助标识**。任何用户需要读懂才能决策的内容，最小 `label-12`。
- 一个视图内不超过两种字重（400 与 600，按钮的 500 计入其一）。
- 数字使用等宽数位（`font-variant-numeric: tabular-nums`），保证进度、计数和时间对齐。

## 图标系统

统一使用**线性图标**，`1.5px` 描边、圆头圆角连接、`currentColor` 取色——图标颜色永远跟随所在文字的语义色，不单独指定。

**图标集：约束特征，不锁定库名。** 需要保证一致的是下面四条特征，而不是某个具体图标库——满足这四条的库都可选：

1. 线性、`24×24` 网格；
2. 原生描边可统一改写为 `1.5px`；
3. 圆头端点、圆角连接；
4. 支持 `currentColor`（字体图标或内联 SVG 均可）。

Lucide 与 Phosphor（均为 MIT）都满足以上条件，是当前推荐选项。

**选定后全局唯一：同一产品内不允许混用第二套图标库。** 不同库的视觉重心、圆角半径和留白比例不同，混用后在同一行里就能看出来。所选库未覆盖的业务概念（Run、产物、介入、三域）由内部补绘，必须落在同一网格、同一描边宽度与端点样式，并入内部图标包统一维护。

> 这一条在 `1.3` 之前写死为「以 Lucide 为唯一基准库」。锁定库名保护不了一致性——真正决定一致性的是上面四条特征；锁库名只会让选了别的合规库的实现被判为违规，而实际观感完全一致。**规范约束的应当是可观察的特征，不是供应商。**

| 尺寸 | 用途 |
|---:|---|
| `12px` | 内联于 `label-12` / Chip / 徽标 |
| `16px` | 默认：按钮内图标、列表项、输入框前后缀 |
| `20px` | 一级导航、折叠导航栏、空状态 |
| `24px` | 页面级标题旁、大号空状态插图的构成元素 |

- 图标与相邻文字的 gap：`12px` 图标配 `4px`，`16px` 配 `6px`，`20px` 配 `10px`。
- 图标视觉重心与文字基线对齐，必要时用 `4px` 以内的位移做光学校准——这是允许突破 4px 网格的唯一场景。
- 纯图标按钮必须有 `aria-label` 与 Tooltip，且点击热区不小于 `28 × 28px`（移动端 `44 × 44px`）。
- 状态不能只由图标形状表达，必须同时有文字（见 Status Chip）。
- 装饰性图标标注 `aria-hidden="true"`，不进入无障碍树。

## 布局系统

### 间距

4px 基础刻度：`4 / 8 / 12 / 16 / 24 / 32 / 40 / 64`。保持三段节奏：**组内 8px，组间 16px，区块间 32–40px**。

- 卡片内 padding 默认 `16px`，紧凑列表 `12px`，强调成果区 `24px`。
- 页面左右 gutter 桌面 `24px`，大屏 `32px`，移动端 `16px`。
- 阅读型内容最大宽度 `720px`，工作台内容区最大 `1280px`。

### 三域工作台

客户端与 Web 的主界面是**任务—协作—产物三域**结构。三个域是逻辑职责，不要求永远显示三个物理栏：

| 域 | 职责 | 桌面默认宽度 |
|---|---|---|
| 左 · 任务记录域 | 跨任务管理：该关注哪个任务 | `280–320px` |
| 中 · 任务控制域 | 任务内控制：如何推进、是否需要我 | 弹性，最小 `480px` |
| 右 · 工作对象域 | 产物验收：交付了什么、能否接受 | `400–520px`，可开合 |

- 三域绑定**同一个 Task / Run / Artifact 状态模型**。切换任务同时恢复三域现场；验收动作回写任务状态。三域不共享状态时，它只是三个并排的信息容器，不是这个范式。
- **任务概览**（阶段、待确认、产物索引）随产物域开合改变形态：产物域关闭时停靠在控制域输入区上方；产物域打开时收起为可点击状态 Chip，点击悬浮展示——监督不打断验收现场。
- 全局导航可折叠为 `64px` 图标栏，折叠后必须有 Tooltip 和可识别图标。

### 响应式

| 宽度 | 布局 |
|---|---|
| `≥ 1440px` | 三域并排展开 |
| `1024–1439px` | 三域并排，产物域按需开合 |
| `768–1023px` | 任务域折叠为图标或抽屉，产物域改为覆盖层 |
| `< 768px` | 单栏：任务列表 → 任务详情 → 产物全屏，底部导航 |

断点：`sm 480px` / `md 768px` / `lg 1024px` / `xl 1280px` / `2xl 1440px`。移动端触控目标不小于 `44 × 44px`。

### 客户端与 Web 的差异

两端共享全部 Token、状态模型和组件语义，差异只在**外壳结构与终端能力**。Web 不是客户端的残缺版，客户端也不是 Web 加了个窗口。

| 维度 | 独立客户端 | Web 端 |
|---|---|---|
| 外壳 | 自绘标题栏 `44px`，含窗口控制、全局搜索、当前空间入口 | 顶部全局导航 `64px`；进入工作区后可切换为侧边导航 |
| 主导航 | 侧边栏 `280–320px`，可折叠到 `64px` 图标栏 | 窄窗口下折叠为抽屉；不依赖 Hover 展开 |
| 三域 | 三域并排常驻，宽度可拖拽并记忆 | 窄窗口优先保住任务控制域，产物域转为覆盖层或独立页 |
| 定位 | 由应用内状态恢复现场 | **URL 必须表达空间 / 任务 / Run / 产物层级**；刷新与前进后退不丢上下文 |
| 输入 | 可用右键菜单、系统快捷键、Command Palette | 关键操作不得只靠右键、Hover 或系统级快捷键；每个操作都有可见入口 |
| 能力 | 多窗口、系统通知、本地文件读写、离线队列 | 以上均为客户端增强，**不作为 Web 完成主流程的前提** |
| 分享与审批 | 唤起系统分享 | 分享页 / 成果页 / 审批页收窄到阅读宽度 `720px`，弱化完整工作台导航 |

- 同一个动作在两端**名称与反馈必须一致**；能力不一致时改变的是可用性提示，不是叫法。例如「下载产物」在 Web 是浏览器下载、在客户端是写入本地目录，按钮文案不变。
- 客户端显示同步、离线与更新状态；Web 在连接异常时提供重试，并说明本地输入已保留。

## 层级与景深

层级优先由**表面色差和边框**建立，阴影保持克制。

| Level | Light | Dark | 用途 |
|---|---|---|---|
| `0` | 无 | 无 | 页面、嵌入区块、扁平列表 |
| `1` | `0 2px 2px rgba(0,0,0,.04)` | `0 2px 2px rgba(0,0,0,.32)` | 卡片、Sticky Bar |
| `2` | 见 `elevation.light-2` | 见 `elevation.dark-2` | Popover、下拉菜单、Toast |
| `3` | 见 `elevation.light-3` | 见 `elevation.dark-3` | Dialog、阻断浮层 |

- Dark 表面之间至少保持一个色阶差，必要时叠加 1px `alpha-200` 边框；不靠阴影区分相邻表面。
- Hover 不使用突然出现的大阴影；用背景色、边框色或 `translateY(-1px)`。
- Sticky Header 可用半透明表面加轻微模糊，但文字对比度不得随背景内容变化。

### 层叠顺序

一套固定的 z-index 刻度，组件不自行发明数值：

| 层 | z-index | 内容 |
|---|---:|---|
| 基础 | `0` | 页面内容、卡片、列表 |
| 吸顶 | `10` | 三域各自的 Sticky Header、域内工具条 |
| 浮层 | `40` | Popover、下拉菜单、Tooltip、任务概览悬浮层 |
| 遮罩与对话框 | `80` | Dialog、Drawer 及其遮罩 |
| 全局反馈 | `100` | Toast、全局加载条 |

同层内靠 DOM 顺序决定先后，不叠加中间值。需要新层级时先确认能否归入现有五层。

## 形状系统

| Token | Value | 用途 |
|---|---:|---|
| `sm` | `6px` | 按钮、输入框、Tag、导航项、紧凑控件 |
| `md` | `8px` | 内嵌区块、代码块、次级容器 |
| `lg` | `12px` | 卡片、Popover、Dialog、任务卡、介入卡 |
| `xl` | `16px` | 全屏面板、欢迎区、空状态容器 |
| `full` | `9999px` | 状态 Chip、Avatar、状态点、单行胶囊 |

- **一个视图只用一个圆角家族**，不混用圆角与直角。
- 内嵌容器圆角比外层小一档；内层贴边时取消相邻侧圆角。
- 表格、Diff 和长日志保持结构化边界，不把每一行做成独立胶囊。

## 组件规范

组件只引用语义别名与 token，不写死色值。以下规格中的高度为桌面默认档。

### Buttons

| 变体 | 外观 | 用途 |
|---|---|---|
| Primary | `gray-1000` 实色底 + `background-100` 文字 | 视图中最重要的那一个动作 |
| Accent | `purple-700` 实色底 + 白字 | 需要品牌强调的关键动作：发起任务、开始运行 |
| Secondary | `background-100` + `alpha-400` 边框 | 并列但次要的动作 |
| Tertiary | 透明底 + `gray-900` 文字 | 低强调、可逆的工具型动作 |
| Destructive | `red-700` 实色底；Light 配 `on-fill-light`，Dark 配 `on-fill-dark` | 确认不可逆影响；普通「移除」用红色文字即可 |

- 尺寸三档：`28px`（紧凑）/ `36px`（默认）/ `44px`（大号，移动端与主 CTA）。
- **层级规则**：一个操作区只能有一个最高层级按钮。默认选中性 Primary；只有需要强化智能品牌时才用 Accent **替代** Primary，两者不并排做成同等权重。
- Hover 按阶推导：Light 实色底 `700 → 800`；**Dark 实色底不走 800（会变浅、降对比），品牌紫取 `600`**；描边按钮 `alpha-400 → alpha-500`；Tertiary hover 加 `alpha-100` 底。
- Active / Pressed：Light 继续下探一档（紫 `900`），Dark 取更深的 `500`；或在原填充上叠 `alpha-200`。
- **静止、Hover、Active 三态的前景色必须一致**，只允许背景与边框变化。
- Loading 保留原 Label 并在左侧加进度指示，不把按钮换成纯图标。
- Disabled 用 `gray-100` 底、`gray-700` 文字、`not-allowed` 光标；用户需要知道原因时提供 Tooltip 或说明。

### Inputs 与表单

- 默认高度 `36px`，圆角 `sm`，`background-100` 底 + `control-border`（`gray-700`）边框，确保空控件边界达到 `3:1`；Label 永远可见，不只依赖 Placeholder。
- 单一 Input / Textarea 的 Focus 边框落在输入元素自身；复合输入框的 Focus 边框落在外层容器，内部裸输入元素显式关闭 `outline` 与 `box-shadow`。
- 有边框输入控件 Focus 时只把原 `1px control-border` 替换成中性 `1px focus-border`。不得改成粗紫色边框，也不叠加内部轮廓、外环或外发光。
- 任务描述等多行输入区最小高度 `88px`，可随内容增长并设上限。
- Error 同时显示错误图标、文字和恢复方法；提交失败保留用户输入与已上传文件。
- 高级选项默认收起，并保留用户上次的明确选择。

### Status Chip

- 高度 `24px`，padding `0 10px`，内容 gap `6px`，`label-12`，圆角 `full`；`100` 底 + `400` 边 + `900` 文字。
- 状态点 `6px` 圆点或 `12px` 图标；**文字必须保留**。
- 运行中用持续进度指示（旋转或呼吸），不显示虚假百分比；`prefers-reduced-motion` 下改为静态标记。
- Chip 默认只读。可点击时高度提升到 `28px`，使用按钮语义，并提供 Hover / Focus / Pressed。
- Chip 组不接收组级焦点环；键盘焦点落到哪个可交互 Chip，焦点环就画在哪个 Chip 上。

### Task Card / 任务卡

- 固定包含：任务名称、当前状态、最新结论或当前阶段、更新时间、下一步入口。
- 状态优先于时间：「几分钟前」不能说明是否需要处理，扫视时先看到状态。
- 运行中显示「正在做什么」，不只显示抽象旋转图标。
- 等待用户时突出需要的决定或材料，并给出直接入口。
- 已完成时优先展示成果摘要和「查看成果」，耗时与技术日志退到次级。
- 选中态用 `purple-100` 底 + `brand-on-selected` 文字，保留原中性边框；不使用 `purple-600` 高亮描边、左侧粗条或发光。
- 紧凑模式可压缩描述，但状态和下一步不能消失。

### Agent Progress / 执行进度

- 阶段式时间线：已计划 → 执行中 → 验证 → 完成。**总量未知时不使用百分比。**
- 每个阶段给出可理解的动作描述（「正在检查构建结果」），不暴露内部工具名。
- 阶段可展开查看日志、代码变更和来源；默认摘要保持用户语言。
- 长任务必须可取消；失败提供重试、修改输入、从已完成阶段恢复，而不是只给「重新开始」。
- 多 Agent 并行时先汇总整体进展与阻塞，再允许下钻。

### Intervention Card / 介入卡

**Agent 工作台的核心组件**：当任务需要用户判断才能继续时使用。

- 结构固定四段：**类型标记**（权限申请 / 需要选择 / 任务失败）→ **一句话说明发生了什么** → **影响范围** → **可选动作**。
- 容器：`background-100` 底、`lg` 圆角、`elevation-1`；边框用状态色 `400` 阶——等待类用 `amber-400`，失败类用 `red-400`。
- 影响范围用 `mono-12` 单独一行，说明作用域、有效期或受影响对象数量，例如「只读 · 仅本次任务内有效」「影响后续 12 个场景」。
- 动作至少给出三类：**推进**（批准 / 选择 / 重试，用 Primary）、**调整**（修改边界 / 修改输入，用 Secondary）、**中止**（中断 / 拒绝，用 Tertiary 或 Destructive）。
- **介入卡是持久的，不是 Toast**：在用户做出决定前始终留在任务流里，不会自动消失。
- 决定作出后卡片被替换为一条说明结果的消息，并同步更新任务状态与阶段——用户能看到自己的决定产生了什么后果。

### Artifact / 成果

- 明确区分文档、代码、图片、原型、数据和外部链接六类。
- 首屏包含名称、类型、更新时间、简短说明、预览和主要行动。
- 提供预览、Diff / 版本对比、验证证据、打开位置、复制链接、下载；端能力不一致时保持行动名称与反馈一致。
- 代码与版本差异使用并列对比和**变更摘要**，不只给原始 Diff。
- **未验证的产物明确标记「待验证」（amber），不把生成完成等同于可交付。**
- 验收动作固定两个：**接受**（回写任务为已完成并归档）与**退回**（记录原因并形成下一个 Run）。未满足验证条件时「接受」为 Disabled，并说明还差什么。

### Code Artifact / 代码产物区

- 顶部固定包含文件名、完整路径、语言或文件类型、Git 状态、复制与打开操作；长路径中间省略，Hover 或聚焦时显示完整路径。
- 代码表面使用 `background-200`，默认 `mono-13`；普通代码使用 `text-primary`，语法节点使用 `code-syntax-*`，行号使用 `text-tertiary`。
- 文件列表采用「中性类型图标 + 中性文件名 + Git 状态标记」三段结构。**整行只有 Git 标记一处着色**，图标与文件名都保持中性。
- 默认显示行号。当前行只加 `alpha-100` 背景；选中文本使用主题对应的紫色选区，不用高饱和实色覆盖语法高亮。
- Diff 默认并列显示，空间不足时切换为统一视图；新增行使用 `green-100`，删除行使用 `red-100`，同时保留 `+ / −` 标记。
- 单个文件首屏至少显示 `12` 行、最多占可视区高度的 `70%`；超出后区域内滚动，工具栏保持可见。
- 代码区必须支持复制选中内容、复制文件、打开原位置、切换自动换行；只读预览不得显示会误导用户的编辑光标。
- 语法解析失败时退回单色代码，不猜测语言、不随机着色；文件内容仍需保持可读和可复制。

### 补充组件

以下组件在 Agent 工作台里高频出现，规格与主组件保持同一套尺寸与状态规则。

| 组件 | 关键规格 |
|---|---|
| **Avatar** | `24 / 32 / 40px` 三档，`full` 圆角；无头像时用 `gray-200` 底 + 姓名首字母（`text-secondary`），不用随机色 |
| **Tag** | `22px` 高、`sm` 圆角、`label-12`，中性底 `alpha-100`。**与 Status Chip 的区别**：Tag 描述对象属性（语言、来源、技能），Chip 描述任务状态；Tag 不用状态色 |
| **Progress** | 轨道 `gray-200`、填充 `brand-solid`、`4px` 高、`full` 圆角。**只在总量已知时使用**；总量未知用持续指示器，不用假进度条 |
| **Alert / Banner** | `md` 圆角、`12px` padding、左侧 `16px` 状态图标。四类：信息（blue）、等待（amber）、成功（green）、失败（red）。**页面级持久提示用 Banner，一次性反馈用 Toast** |
| **Tooltip** | `gray-1000` 底 + 表面色文字、`sm` 圆角、`label-12`、`8px` padding。延迟 `400ms` 出现、`0ms` 消失；**不承载操作，不放链接** |
| **Switch** | 轨道 `36 × 20`、滑块 `16px`，关 `gray-400` / 开 `brand-solid`。用于**立即生效**的开关；需要确认才生效的用 Checkbox + 保存按钮 |
| **Checkbox / Radio** | `16px`，`none` 圆角（Radio 为 `full`），边框 `control-border`，选中 `brand-solid` + `on-fill` 勾 |
| **Select** | 与 Input 同规格：`36px` 高、`sm` 圆角、`control-border` 边框；右侧 `16px` chevron 用 `icon-default` |
| **Breadcrumb** | `label-13`，中间项 `text-secondary`，当前项 `text-primary`；分隔符用 `/` 或 chevron，`icon-secondary`。超过 4 级中间折叠为 `…` |
| **Pagination** | `28px` 方形项、`sm` 圆角，当前项 `alpha-100` 底 + `text-primary`。**列表超过 100 项才用分页**，否则用无限滚动 |
| **Skeleton** | `alpha-200` 填充、`sm` 圆角，按真实内容的块位与行高铺设（见「加载与占位」） |

### Lists、Tables 与空状态

- 列表行最小高度 `40px`；两行信息为 `52–60px`。
- 表格默认行高 `44px`，紧凑档 `36px`；表头用 `heading-14`。
- Hover 只提供辅助反馈；选中状态在键盘和触控下同样明确。
- 空状态区分「还没有数据」和「筛选后没有匹配」，给出不同的恢复路径，并提供一个清晰主行动。

### Tabs、Segmented Control 与筛选

- **Tabs** 用于同一对象的平级视图（预览 / Diff / 验证），采用下划线式，选中项用 `gray-1000` 文字 + 2px 下划线。不用于模拟页面导航或流程步骤。
- **Segmented Control** 用于 2–5 个互斥选项（全部 / 运行中 / 待处理）。容器 `36px` + `alpha-100` 底，Segment `28px`，选中项用 `background-100` + `elevation-1`。超过 5 项改用 Tabs 或 Select。使用 `radiogroup` 语义，左右方向键切换。
- Tablist 与 Segmented Control 容器不绘制焦点环。使用 roving `tabindex` 管理组内焦点，焦点环始终画在当前获得焦点的 Tab 或 Segment 上；选中态与焦点态必须能够同时存在并被区分。
- **筛选** 以可清除的 Chip 展示；存在筛选时显示结果数量与一键清空。

### Dialog、Drawer 与 Notification

- Dialog 只承载需要集中决策或阻断确认的任务；普通详情用 Drawer 或页面。
- Drawer 桌面 `400–520px`，窄屏转全屏。
- **Toast 只用于已完成且无需进一步决定的反馈。**错误、待确认和失败状态不能只依赖会消失的 Toast，必须同时落在任务状态或介入卡上。
- Toast 停留 `2.5–3s`，同时最多一条，新的替换旧的而不是堆叠；带操作（如「撤销」）的 Toast 延长到 `6s` 并可手动关闭。
- 破坏性确认写明对象与影响，不使用模糊的「是否确认」。

### 加载与占位

长任务产品里「正在加载」和「正在执行」是两件事，视觉上必须分开：**加载是界面还没准备好，执行是 Agent 正在工作。**

- **骨架屏**用于首屏和整块区域尚未就绪：`skeleton` 用 `alpha-200` 填充、`sm` 圆角，按真实内容的块位与行高铺设，不做通用灰条。行数与高度对齐真实内容，避免加载完成时布局跳动。
- 微光扫过用 `alpha-100`，周期 `1200ms` 线性；`prefers-reduced-motion` 下**只保留静态填充**，不做扫光。
- **局部刷新不用骨架屏**：已有内容的区域重新取数时保留旧内容，只在标题旁显示 `16px` 进度指示，避免内容闪烁消失。
- **加载不占用状态色**。骨架屏与进度指示一律中性；紫色只表示 Agent 正在执行任务，不表示网络请求在途。
- 超过 `800ms` 才显示加载态，避免快速返回时的闪烁；超过 `10s` 补一句说明当前在等什么，并提供取消。
- 分页与无限滚动在列表尾部加载，不遮挡已渲染内容；加载失败时该处显示「重试」而不是整页报错。

### 页面级异常

区分**四种**异常，它们的恢复路径完全不同，不能共用一个「出错了」页面：

| 类型 | 说明什么 | 主行动 | 视觉 |
|---|---|---|---|
| 加载失败 | 请求失败、超时；数据可能还在 | 重试 | 中性插画 + Secondary「重试」 |
| 离线 / 连接中断 | 网络不可达；**本地输入已保留** | 重连（自动重试并显示倒计时） | 顶部持久条 `amber`，不用 Toast |
| 无权限 | 明确写出缺哪个权限、向谁申请 | 申请权限 / 切换账号 | 中性页面，不用红色 |
| 不存在 / 已删除 | 对象不存在或已被删除、归档 | 返回上一级 / 查看归档 | 中性空状态 |

- **只有「不可恢复的失败」用红色**。加载失败、离线、无权限都是可恢复的，用中性或琥珀，红色留给真正的错误结果（任务失败、验证未通过）。
- 异常文案写清「发生了什么 + 现在能做什么」，并保留技术细节的展开入口（请求 ID、错误码），但不默认展示。
- 离线状态下，**已提交但未同步的操作进入本地队列并明确标记**，恢复连接后自动重放；不允许静默丢弃用户输入。
- 局部异常就地处理，不把整页替换掉：单个产物加载失败时，只有那个产物区显示重试，任务概览与对话流保持可用。

## 动效规范

动效表达状态连续性，不承担装饰。**很多交互最好的时长是 `0ms`。**

| Token | Duration | 用途 |
|---|---:|---|
| `instant` | `0ms` | 筛选、Tab 切换、选中态等纯状态变化 |
| `state` | `150ms` | Hover、Focus、颜色与边框反馈 |
| `popover` | `200ms` | Popover、Tooltip、下拉菜单 |
| `overlay` | `280ms` | Drawer、Dialog、产物域开合 |

- 默认曲线 `cubic-bezier(0.2, 0, 0, 1)`。进入位移限制在 `4–12px`，不使用弹簧、回弹或大幅缩放。
- 持续进度指示（旋转、呼吸）**只表示"正在进行"，不代表完成比例**。
- `prefers-reduced-motion` 下移除位移与循环动画，只保留即时状态变化；运行中状态改用静态标记 + 文字。

## 文案规范

文案是设计的一部分，写准确、不写填充词。

- 语气直接、冷静、可行动，优先回答「发生了什么、现在需要什么、接下来能做什么」。
- 按钮用**动词 + 对象**：「接受产物」「重新运行验证」「查看变更」，不用「确定」「继续」「好的」。
- 错误写清发生了什么加下一步：「解析依赖失败。沙箱缺少 pnpm 8+。可重试或从已完成阶段恢复。」
- Toast 说明具体变化，不加「成功」二字：「产物已验收」，不是「成功验收了产物」。
- 进行中状态用「…中」或省略号：「验证中…」「正在读取外部数据源」。
- 空状态指向第一个动作：「还没有产物。Agent 交付后会出现在这里。」
- 原因未知时明确说未知，不编造确定性。不使用「魔法般」「革命性」等空泛 AI 营销词。
- 技术术语在面向开发者的详情中保留准确性，在主流程中补充用户能理解的解释。

## 使用准则

### Do

- 用灰阶排列信息层级：`1000` 主要文字、`900` 次级、`800` 辅助元数据；`700` 只用于 Disabled 与 Placeholder。
- 用阶数规则推导新组件的状态色，而不是逐个手调。
- 卡片边框、分隔和 Hover 底优先用 `alpha-*`；依赖轮廓识别的控件使用 `control-border`。
- 把紫色留给品牌、活动态和选中态；实色紫不超过视口的 8%。
- 让长任务始终可理解、可介入、可取消、可恢复。
- 完成必须关联可查看、可比较、可接受或退回的产物。
- 代码区使用独立的 `code-* / git-*` 语义 Token，并同时提供文字或状态标记。
- 所有色值都必须能追溯到 `gray / blue / purple / green / amber / red` 六条色阶中的某一阶。
- 图表序列色取自同一套色阶的 `600` 阶；超过 5 个序列时换编码方式，不加色相。
- 玻璃表面按**最差背景**判定对比度，并把玻璃上的元数据从 `text-tertiary` 提升到 `text-secondary`。
- 玻璃上的 Hover / Active 继续用既有 `alpha-*`（朝不透明方向叠加），不为玻璃另造一套色阶。
- 分类需求用 `category-1..4` 复用既有色阶，超过四类改用中性底加首字母。
- 插画与封面按「能否换成一张 PNG」判断是否豁免闭合原则，并对插画上的文字仍按 `4.5:1` 判定。
- 在 Light / Dark、键盘、触控、窄屏和 Reduce Motion 下共同验证核心流程。
- 交付前对实现跑一遍 `tools/audit-consumer.py`，把「规范只写在文档里」变成「规范可被检查」。

### Don't

- 不要用 `background-200` 当通用填充，它只用于轻微分隔。
- 不要混用 `gray-*` 与 `background-*`，它们是两套刻度。
- 不要把「运行中」和「已完成」用同一种状态色表达。
- 不要只用颜色表达状态、选中或错误，必须配文字或图标。
- 不要在一个视图里混用圆角与直角，或超过两种字重。
- 不要用虚假百分比、循环动画或技术日志掩盖无法解释的任务状态。
- 不要只在 Hover 中暴露关键行动。
- 不要用任务状态 Token 直接渲染语法高亮或 Git 状态，也不要让文件名整行跟随状态变色。
- **不要在界面里引入六条色阶之外的任何色值**，包括从编辑器主题、图标库或第三方设计系统直接抄来的色值——它们多数与既有色阶只差十几个 RGB 单位，属于漂移而非需要。（插画与封面见「插画与营销资产的边界」。）
- 不要用当前壁纸去判断玻璃表面的对比度，也不要把 `text-tertiary` 放到玻璃上。
- 不要在玻璃上用白色叠加做 Hover——浅色壁纸下它会消失，强度随背景漂移。
- 不要让玻璃嵌套玻璃；玻璃区内需要独立边界的控件用不透明表面。
- 不要用中文写 11px。最小字号按字符集判定，不按信息层级判定。
- 不要把分类色放进 Status Chip、状态点或任务卡边框——那里的紫只能读作「运行中」。
- 不要把文件树、编辑器 Tab、终端面板作为独立产品的默认信息架构。
- 不要让 Agent、模型或工具名称成为一级导航，除非用户的核心任务就是管理这些对象。
