# 码道客户端 · CodeArts 0.2.3

## 主题速查

| 用途 | 原始键 | 浅色 | 深色 |
|---|---|---|---|
| 主表面 | --md-surface-primary | #ffffff | #1a1a1a |
| 次表面 | --md-surface-secondary | #fafafa | #1e2022 |
| 正文 | --md-text-primary | #191919 | #e6e6e6 |
| 品牌实心 / 主按钮 | --md-brand-solid | #6920dc | #7b45e5 |
| 品牌悬停 / 按钮悬停 | --md-brand-solid-hover | #582dae | #7424f4 |
| 焦点描边 | --md-focus-border | #000000 | #e6e6e6 |
| 链接 | --md-link | #1a56c4 | #6b8dc7 |

## 组件与复用

页面以任务和资源为单位组织。PageHeader 的标题为 20px / 600，组件将行高设为 36px。标题区与下方内容相隔 32px。并排文字标签间隔 24px，悬停转为主文字色，选中时字重升至 600。
 
卡片区按可用宽度自动换列，单列默认至少 280px，列间距默认 16px。基础间距变量依次为 4、8、12、16、24、32、40、64px。正文 14px / 22px、标签 14px / 20px、按钮 14px / 20px，按钮字重为 500。字体栈从 -apple-system、BlinkMacSystemFont 开始。
 
任务输入框使用 16px 圆角、2px 透明边框和专用阴影变量。内容内边距为 10px 16px 8px，发送按钮为 24×24px、6px 圆角。创建工作区弹窗宽 400px、圆角 16px、内边距 24px 24px 20px，使用 elevation-3 阴影。
 
复用时将 tokens.css 加入样式表，在根元素设置 data-theme="dark" 即可使用深色。基础强调色为紫色，data-accent 支持 blue、yellow 和 custom 覆盖。自定义颜色的最终值取决于运行时输入。深色模式下 `--md-surface-sidebar` 在蓝、黄、自定义强调色时仍固定为紫色深色系（`--md-accent-purple-sidebar`），不随强调色变化。状态提示分别取 waiting、completed、failed 组的 bg、border、solid、text。DevUI 桥接变量指向产品语义色。

## 安装包依据

路径相对于 CodeArts.app/Contents/Resources/app.asar 内部。

- out/renderer/assets/PageHeader-DNkI2sRb.css
- out/renderer/assets/InputBox-B1_8PL03.css
- out/renderer/assets/CardGrid-FitoeLYC.css
- out/renderer/assets/index-gSrgBPdy.css

相邻 components.json 保存选取的选择器与声明。本规范依据静态资源，实际界面可能叠加用户设置和运行时样式。

## 运行窗口与状态

[实屏对照](../index.html#client/screens) · [逐屏核对记录](../实屏核对.md) · [完整色板](../index.html#client/styles)
