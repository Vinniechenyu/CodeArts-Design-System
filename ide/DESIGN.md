# 码道 IDE · CodeArts Agent 26.11.300

## 主题速查

| 用途 | 原始键 | 浅色 | 深色 |
|---|---|---|---|
| 编辑区 / 主表面 | editor.background | #FAFAFA | #131416 |
| 次表面 / 侧栏 | sideBar.background | #F0F0F0 | #1A1A1A |
| 正文 / 工作台前景 | foreground | #45474d | #d3d3d4 |
| 实心品牌色 / 主按钮 | button.background | #834DF0 | #834DF0 |
| 品牌悬停 / 按钮悬停 | button.hoverBackground | #B494F5 | #B494F5 |
| 焦点描边 | focusBorder | #834DF0 | #834DF0 |
| 链接 | textLink.foreground | #595959 | #FFFFFF |

## 组件与复用

工作台按编辑区、活动栏、侧栏、面板、标签页分配独立主题键。复用编辑器时取 editor.foreground，工作台通用文字取 foreground。语法着色由同一主题文件中的 tokenColors 定义。亮暗两套按钮均使用紫色背景，次按钮与禁用态另有专用键。
 
在 macOS 简体中文工作台，字体栈包含 -apple-system、BlinkMacSystemFont、PingFang SC 和 Hiragino Sans GB。Agent 扩展的行内模式选择器使用 12px 字号，触发区域高 20px，行高 18px。展开后触发器使用胶囊圆角和列表悬停背景，下拉层内边距 4px，最大宽 300px、高 240px，超出纵向滚动。
 
创建 Agent 弹窗的操作项至少 32×32px，水平内边距 8px，图标字号回退值为 16px。禁用态使用禁用文字色与禁止光标。对话底部操作栏高 78px，内边距 16px 18px，悬停和禁用各有独立文字色规则。
 
实现工作台控件时从 CodeArts Light / Dark 的 colors 取值。实现 Agent 面板时跟随组件使用的 --devui-* 和 --vscode-* 变量。产品图标通过 product-icon.json 的 iconDefinitions 查找字符，再以 IDE-ICONS.woff 绘制。

## 安装包依据

路径相对于 CodeArts Agent.app/Contents/Resources/app。

- extensions/huaweicloud.codearts-snap/dist/assets/InlineChat-Aw40SQHa.css
- extensions/huaweicloud.codearts-snap/dist/assets/CreateAgentDialog-DUG7zeBV.css
- extensions/huaweicloud.codearts-snap/dist/assets/SnapChat-DqA1clga.css
- extensions/theme-defaults/themes/{light,dark}_codeArts.json
- extensions/theme-defaults/package.json
- out/vs/workbench/workbench.desktop.main.css
- extensions/huaweicloud.codearts-product-icon-theme/productions/product-icon.json

相邻 components.json 保存选取的选择器与声明。本规范依据静态资源，实际界面可能叠加用户设置和运行时样式。

## 运行窗口与状态

[实屏对照](../index.html#ide/screens) · [逐屏核对记录](../实屏核对.md) · [完整色板](../index.html#ide/styles)
