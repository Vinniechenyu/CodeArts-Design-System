#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""对比度核检：按 WCAG 2.1 相对亮度公式，逐对核算 DESIGN.md 里的关键配对。

用法：  python3 tools/audit-contrast.py
依赖：  pip install pyyaml

改动任一色值后请重跑本脚本，并把结果同步回 DESIGN.md 的「对比度实测」章节。
判定标准：正文 4.5:1（WCAG AA）；图标、状态点、边框等非文字元件 3:1（WCAG 1.4.11）。
"""
import io, os, re, sys, yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FM   = yaml.safe_load(io.open(os.path.join(ROOT, "DESIGN.md"), encoding="utf-8").read().split("---")[1])
C    = FM["colors"]

def res(v, dep=0):
    m = re.fullmatch(r"\{colors\.([a-z0-9-]+)\}", str(v).strip())
    return res(C[m.group(1)], dep + 1) if m and dep < 12 else str(v).strip()

def lin(c):
    c /= 255.0
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

def lum(h):
    h = h.lstrip("#")
    return 0.2126*lin(int(h[0:2],16)) + 0.7152*lin(int(h[2:4],16)) + 0.0722*lin(int(h[4:6],16))

def cr(a, b):
    x, y = lum(a), lum(b)
    hi, lo = max(x, y), min(x, y)
    return (hi + 0.05) / (lo + 0.05)

def V(name):
    if name not in C:
        raise KeyError("DESIGN.md 中不存在 colors.%s" % name)
    return res(C[name])

fails = []

def row(label, fg, bg, target, note=""):
    a = cr(V(fg), V(bg))
    ok = a >= target
    mark = "OK  " if ok else "FAIL"
    if not ok and not note:
        fails.append((label, a, target))
    print("  %-46s %6.2f  %s  (>=%.1f) %s" % (label, a, mark, target, note))
    return a

print("\n" + "=" * 78)
print("对比度核检 · %s v%s" % (FM["name"], FM["version"]))
print("=" * 78)

for th in ("light", "dark"):
    print("\n【%s】文字 —— 目标 4.5" % th.upper())
    row("text-primary   on background-100", th+"-gray-1000", th+"-background-100", 4.5)
    row("text-secondary on background-100", th+"-gray-900",  th+"-background-100", 4.5)
    row("text-tertiary  on background-100", th+"-gray-800",  th+"-background-100", 4.5)
    row("text-disabled  on background-100", th+"-gray-700",  th+"-background-100", 4.5,
        "← 已知且有意：仅用于 Disabled 与 Placeholder")
    row("text-primary   on background-200", th+"-gray-1000", th+"-background-200", 4.5)
    row("text-tertiary  on background-200", th+"-gray-800",  th+"-background-200", 4.5)

    print("\n【%s】状态 900 on 100 —— 目标 4.5" % th.upper())
    for s in ("purple", "green", "amber", "red", "blue"):
        row("%s-900 on %s-100" % (s, s), "%s-%s-900" % (th, s), "%s-%s-100" % (th, s), 4.5)

    print("\n【%s】代码域 on background-200 —— 目标 4.5" % th.upper())
    for k in ("keyword", "string", "number", "comment"):
        row("code-syntax-" + k, th+"-code-syntax-"+k, th+"-background-200", 4.5)
    for k in ("added", "modified", "deleted", "untracked"):
        row("git-" + k, th+"-git-"+k, th+"-background-200", 4.5)

    print("\n【%s】文件类型图标 on background-200 —— 目标 3.0（非文字）" % th.upper())
    for k in ("source", "style", "data", "media", "document"):
        row("file-" + k, th+"-file-"+k, th+"-background-200", 3.0)

    print("\n【%s】非文字元件 —— 目标 3.0" % th.upper())
    row("状态点 purple-600",        th+"-purple-600", th+"-background-100", 3.0)
    row("状态点 green-700",         th+"-green-700",  th+"-background-100", 3.0)
    row("状态点 amber-700",         th+"-amber-700",  th+"-background-100", 3.0)
    row("状态点 red-700",           th+"-red-700",    th+"-background-100", 3.0)
    row("control-border gray-700", th+"-gray-700",   th+"-background-100", 3.0)
    row("focus-border gray-1000",  th+"-gray-1000",  th+"-background-100", 3.0)
    row("状态 400 边框 purple-400", th+"-purple-400", th+"-background-100", 3.0,
        "← 已知且有意：仅承担分组修饰，不负责识别控件")

print("\n【玻璃表面】—— 按**最差背景**判定：Light 取纯黑壁纸、Dark 取纯白壁纸")
def mix(over, alpha, under):
    """over 以 alpha 不透明度叠在 under 上，返回合成色。"""
    o, u = over.lstrip("#"), under.lstrip("#")
    return "#" + "".join("%02x" % round(alpha*int(o[i:i+2],16) + (1-alpha)*int(u[i:i+2],16))
                         for i in (0, 2, 4))

GLASS = {"light": ("#ffffff", "#000000"), "dark": ("#1c1c1c", "#ffffff")}
for th in ("light", "dark"):
    tint, worst = GLASS[th]
    m = re.search(r"([\d.]+)\s*\)\s*$", res(C["%s-surface-glass" % th]))
    alpha = float(m.group(1))
    base = mix(tint, alpha, worst)
    print("  %s  surface-glass 不透明度 %.2f  →  最差合成底 %s" % (th, alpha, base))
    for lbl, tok, target, note in (
        ("text-primary   on surface-glass", "gray-1000", 4.5, ""),
        ("text-secondary on surface-glass", "gray-900",  4.5, ""),
        ("text-tertiary  on surface-glass", "gray-800",  4.5,
         "← 已知且有意：规范禁止 tertiary 出现在玻璃上"),
    ):
        a = cr(V("%s-%s" % (th, tok)), base)
        ok = a >= target
        if not ok and not note:
            fails.append((lbl + " (" + th + ")", a, target))
        print("    %-44s %6.2f  %s  (>=%.1f) %s"
              % (lbl, a, "OK  " if ok else "FAIL", target, note))
    # 不透明度下限校验：低一档是否仍达标
    floor = {"light": 0.76, "dark": 0.78}[th]
    if alpha < floor:
        fails.append(("%s surface-glass 不透明度低于下限 %.2f" % (th, floor), alpha, floor))
    lo = cr(V("%s-gray-900" % th), mix(tint, floor, worst))
    print("    %-44s %6.2f  %s  (>=4.5)  ← 下限 %.2f 处的 text-secondary"
          % ("下限校验", lo, "OK  " if lo >= 4.5 else "FAIL", floor))

print("\n【分类色】—— category-n 的 900 文字置于对应 100 底（目标 4.5）")
for th in ("light", "dark"):
    for i in range(1, 5):
        row("category-%d  %s" % (i, th), "%s-category-%d-fg" % (th, i),
            "%s-category-%d-bg" % (th, i), 4.5)
    row("category-neutral  %s" % th, "%s-category-neutral-fg" % th,
        "%s-category-neutral-bg" % th, 4.5)

print("\n【实色填充上的前景色】—— 填充明度决定前景，不由主题决定")
for th in ("light", "dark"):
    for s in ("purple", "green", "amber", "red", "blue"):
        fill = V("%s-%s-700" % (th, s))
        w, d = cr("#ffffff", fill), cr("#0a0a0a", fill)
        pick = "on-fill-light（白字）" if w >= d else "on-fill-dark（深字）"
        best = max(w, d)
        ok = best >= 4.5
        if not ok:
            fails.append(("%s %s-700 实色前景" % (th, s), best, 4.5))
        print("  %-6s %-8s %s  白 %5.2f | 深 %5.2f  → %-22s %5.2f %s"
              % (th, s + "-700", fill, w, d, pick, best, "OK" if ok else "FAIL"))

print("\n" + "=" * 78)
if fails:
    print("✗ %d 项未达标（不含已标注为「已知且有意」的项）：" % len(fails))
    for n, a, t in fails:
        print("    %-46s %.2f < %.1f" % (n, a, t))
    sys.exit(1)
print("✓ 全部达标（「已知且有意」的两项除外，说明见 DESIGN.md 无障碍章节）")
print("=" * 78 + "\n")
