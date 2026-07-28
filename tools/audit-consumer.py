#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""消费方核检：对**实现**（任意 HTML / CSS）跑一遍本规范。

用法：  python3 tools/audit-consumer.py <file.html|file.css> [更多文件...]
        python3 tools/audit-consumer.py --strict <file>     # 有任何 ERROR 即以非零码退出（可接 CI）
依赖：  pip install pyyaml

`audit-contrast.py` 审的是规范自身的数值；本脚本审的是**别人有没有照着做**。
它读 DESIGN.md 的 frontmatter 取真值，因此规范一改，检查口径自动跟着改。

检查项：
  1. 体系外色值      —— 六条色阶之外的裸色值；给出最近色阶与 RGB 距离
  2. 刻度外字号      —— typography 未定义的 font-size
  3. 刻度外圆角      —— rounded 未定义的 border-radius
  4. 刻度外层级      —— 五层 z-index 之外的取值
  5. 刻度外动效      —— motion 未定义的 transition / animation 时长
  6. 未定义变量      —— 引用了但从未定义的 CSS 自定义属性（会静默失效）
  7. 玻璃表面        —— 不透明度是否低于下限；玻璃上是否出现 text-tertiary
  8. 最小字号        —— 是否存在 11px 以下、或 11px 承载中文的风险点
  9. 字重            —— fontWeight 之外的取值

已知局限：静态分析不解析层叠与继承，第 7、8 项是**风险提示**而非判定，需人工确认。
"""
import io, os, re, sys, math
from collections import Counter, defaultdict

try:
    import yaml
except ImportError:
    sys.exit("需要 pyyaml：pip install pyyaml")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FM = yaml.safe_load(io.open(os.path.join(ROOT, "DESIGN.md"), encoding="utf-8").read().split("---")[1])
C = FM["colors"]

# ── 从规范取真值 ────────────────────────────────────────────────
def _res(v, dep=0):
    m = re.fullmatch(r"\{colors\.([a-z0-9-]+)\}", str(v).strip())
    return _res(C[m.group(1)], dep + 1) if m and dep < 12 else str(v).strip()

SCALE = {}          # hex -> 名称（优先报色阶层的名字，而不是语义别名）
_IS_SCALE = re.compile(r"^(light|dark)-(gray|alpha|blue|purple|green|amber|red|background)-\d+$")
for k, v in C.items():
    val = _res(v)
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", val):
        continue
    val = val.lower()
    if val not in SCALE or (_IS_SCALE.match(k) and not _IS_SCALE.match(SCALE[val])):
        SCALE[val] = k
FONT_SIZES = {str(t.get("fontSize")) for t in FM["typography"].values()}
RADII = {str(v) for v in FM["rounded"].values()}
WEIGHTS = {str(v) for v in FM["fontWeight"].values()}
MOTION = {str(v) for v in FM["motion"].values() if str(v).endswith(("ms", "s"))}
Z_LAYERS = {"0", "10", "40", "80", "100", "auto", "inherit", "-1"}
GLASS_FLOOR = {"light": 0.76, "dark": 0.78}

def hex2rgb(h):
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

SCALE_RGB = {h: hex2rgb(h) for h in SCALE}

def nearest(h):
    try:
        r = hex2rgb(h)
    except Exception:
        return None, 999.0
    best, bd = None, 1e9
    for k, v in SCALE_RGB.items():
        d = math.dist(r, v)
        if d < bd:
            bd, best = d, SCALE[k]
    return best, bd

# 豁免区：插画 / 封面 / 营销资产（见 DESIGN.md「插画与营销资产的边界」）
EXEMPT = re.compile(
    r"illustration|illus\b|\bcover\b|marketing|empty-?state|onboard|hero-?art|"
    r"portrait|artwork|sticker|wallpaper|mock(up)?\b|thumb(nail)?|paper\b|poster",
    re.I)

CSSVAR = re.compile(r"(--[a-zA-Z0-9-]+)")
COLOR = re.compile(r"#[0-9a-fA-F]{3,8}\b|\brgba?\([^)]*\)|\bhsla?\([^)]*\)")

class Report:
    def __init__(self):
        self.items = defaultdict(list)   # (level, check) -> [msg]
    def add(self, level, check, msg):
        self.items[(level, check)].append(msg)
    def errors(self):
        return sum(len(v) for (lv, _), v in self.items.items() if lv == "ERROR")


def audit(path, rep):
    src = io.open(path, encoding="utf-8", errors="replace").read()
    if path.lower().endswith((".html", ".htm")):
        blocks = [(m.start(1), m.group(1)) for m in re.finditer(r"<style[^>]*>(.*?)</style>", src, re.S)]
    else:
        blocks = [(0, src)]
    if not blocks:
        rep.add("INFO", "解析", "%s：没有找到 <style> 块" % os.path.basename(path))
        return

    def ln(off):
        return src.count("\n", 0, off) + 1

    # 规则拆分：selector { body }
    rules = []
    for base, css in blocks:
        for m in re.finditer(r"([^{}]*)\{([^{}]*)\}", css):
            rules.append((ln(base + m.start()), " ".join(m.group(1).split()), m.group(2)))

    # token 定义区 = 定义了 3 个以上自定义属性的规则（:root / [data-theme]）
    defzone = {r[0] for r in rules if len(re.findall(r"--[a-zA-Z0-9-]+\s*:", r[2])) >= 3}

    # ── 1. 体系外色值 ──
    seen = Counter()
    for line, sel, body in rules:
        if line in defzone:
            continue
        exempt = bool(EXEMPT.search(sel))
        for m in COLOR.finditer(body):
            val = m.group(0).lower()
            if val.startswith("#"):
                v = val if len(val) == 7 else None
                if v and v in SCALE:
                    continue
                if v:
                    near, dist = nearest(v)
                    if exempt:
                        continue
                    lvl = "ERROR" if dist < 30 else "WARN"
                    tag = ("与 %s 仅差 %d 个 RGB 单位 → 取值漂移" % (near, dist)) if dist < 30 \
                          else ("最近 %s 距 %d → 体系外新色相" % (near, dist))
                    key = (v, tag)
                    if seen[key] == 0:
                        rep.add(lvl, "体系外色值", "L%-5d %-46s %s  %s" % (line, sel[:46], v, tag))
                    seen[key] += 1
            else:
                if exempt:
                    continue
                seen[("rgba", "")] += 1
    n_rgba = seen[("rgba", "")]
    if n_rgba:
        rep.add("WARN", "体系外色值",
                "另有 %d 处裸 rgb()/rgba()/hsl() —— 若用于 Hover/边框，应改用 alpha-* 色阶" % n_rgba)

    # ── 2~5, 9. 刻度检查 ──
    def scan(prop, allowed, check, level="ERROR", norm=lambda s: s):
        bad = Counter(); loc = {}
        for line, sel, body in rules:
            if line in defzone:
                continue
            for m in re.finditer(r"(?<![-\w])%s:\s*([^;]+)" % prop, body):
                raw = m.group(1).strip()
                if "var(" in raw:
                    continue
                for tok in norm(raw):
                    if tok not in allowed:
                        bad[tok] += 1
                        loc.setdefault(tok, (line, sel))
        for tok, n in bad.most_common():
            line, sel = loc[tok]
            rep.add(level, check, "%-16s ×%-4d 首见 L%-5d %s" % (tok, n, line, sel[:44]))
        return bad

    scan("font-size", FONT_SIZES | {"inherit", "1em", "100%"}, "刻度外字号",
         norm=lambda s: [s])
    # 圆角：`0` 等价 `0px`；百分比用于圆形/椭圆裁切，不受 rounded 刻度约束
    scan("border-radius", RADII | {"0", "inherit"}, "刻度外圆角",
         norm=lambda s: [t for t in s.replace("/", " ").split() if not t.endswith("%")])
    scan("font-weight", WEIGHTS | {"inherit", "normal", "bold"}, "刻度外字重",
         level="WARN", norm=lambda s: [s])
    scan("z-index", Z_LAYERS, "刻度外层级", level="WARN", norm=lambda s: [s])

    dur = Counter(); dloc = {}
    for line, sel, body in rules:
        for m in re.finditer(r"(?:transition[a-z-]*|animation[a-z-]*):\s*([^;]+)", body):
            for num, unit in re.findall(r"([\d.]+)(ms|s)\b", m.group(1)):
                v = "%dms" % round(float(num) * (1000 if unit == "s" else 1))
                if v not in MOTION and v != "0ms":
                    dur[v] += 1
                    dloc.setdefault(v, (line, sel))
    for tok, n in dur.most_common():
        line, sel = dloc[tok]
        rep.add("WARN", "刻度外动效", "%-16s ×%-4d 首见 L%-5d %s" % (tok, n, line, sel[:44]))

    # ── 6. 未定义变量 ──
    defined = set(re.findall(r"(--[a-zA-Z0-9-]+)\s*:", src)) | \
              set(re.findall(r"""setProperty\(\s*["'](--[a-zA-Z0-9-]+)""", src)) | \
              set(re.findall(r"""style="[^"]*?(--[a-zA-Z0-9-]+)\s*:""", src))
    used = Counter()
    for _, css in blocks:
        used.update(re.findall(r"var\(\s*(--[a-zA-Z0-9-]+)", css))
    for v, n in used.most_common():
        if v in defined:
            continue
        has_fb = re.search(r"var\(\s*%s\s*," % re.escape(v), src) is not None
        first = ln(src.find("var(" + v))
        rep.add("WARN" if has_fb else "ERROR", "未定义变量",
                "%-24s ×%-4d 首见 L%-5d %s" % (v, n, first, "有 fallback" if has_fb else "无 fallback → 静默失效"))

    # ── 7. 玻璃表面 ──
    # 只有**朝表面色方向**叠加的才是玻璃面板（Light 叠白、Dark 叠深），要受不透明度下限约束；
    # 反方向叠加的是遮罩 / scrim（Light 上的深色蒙版），走 overlay 语义、配 on-fill 白字，不适用本下限。
    for line, sel, body in rules:
        if "backdrop-filter" not in body:
            continue
        m = re.search(r"background[^;:]*:\s*[^;]*rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)", body)
        if not m:
            continue
        r, g, b, a = int(m.group(1)), int(m.group(2)), int(m.group(3)), float(m.group(4))
        theme = "dark" if re.search(r"dark", sel, re.I) else "light"
        tint_light = (0.2126*r + 0.7152*g + 0.0722*b) / 255 > 0.5
        is_panel = tint_light if theme == "light" else not tint_light
        if not is_panel:
            rep.add("INFO", "玻璃表面",
                    "L%-5d %-40s 反向叠加，判定为遮罩而非玻璃面板 —— 应使用 overlay 语义并配 on-fill 前景"
                    % (line, sel[:40]))
        elif a < GLASS_FLOOR[theme]:
            rep.add("ERROR", "玻璃表面",
                    "L%-5d %-40s 不透明度 %.2f < %s 下限 %.2f —— text-secondary 在最差壁纸下不达标"
                    % (line, sel[:40], a, theme, GLASS_FLOOR[theme]))
    # 玻璃容器内是否出现 tertiary（风险提示）
    glass_sel = [s for _, s, b in rules if "backdrop-filter" in b]
    if glass_sel:
        roots = {re.sub(r"[:.\[].*$", "", s.split()[0]).strip(".#") for s in glass_sel if s.split()}
        for line, sel, body in rules:
            if "text-tertiary" not in body and "text-disabled" not in body:
                continue
            if any(r and r in sel for r in roots if len(r) > 2):
                rep.add("WARN", "玻璃表面",
                        "L%-5d %-40s 玻璃容器内出现 text-tertiary/disabled —— 应提升为 text-secondary"
                        % (line, sel[:40]))

    # ── 8. 最小字号 ──
    for line, sel, body in rules:
        for m in re.finditer(r"font-size:\s*([\d.]+)px", body):
            px = float(m.group(1))
            if px < 11:
                rep.add("ERROR", "最小字号",
                        "L%-5d %-40s %gpx —— 刻度下限为 11px(拉丁) / 12px(中文)" % (line, sel[:40], px))
            elif px == 11:
                rep.add("INFO", "最小字号",
                        "L%-5d %-40s 11px —— 仅当内容为纯拉丁字母或数字时合规，请人工确认" % (line, sel[:40]))


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    strict = "--strict" in sys.argv
    if not args:
        sys.exit(__doc__)

    print("\n" + "=" * 78)
    print("消费方核检 · 依据 %s v%s" % (FM["name"], FM["version"]))
    print("=" * 78)

    total = 0
    for path in args:
        if not os.path.exists(path):
            print("  跳过（不存在）：%s" % path)
            continue
        rep = Report()
        audit(path, rep)
        print("\n── %s ──" % os.path.basename(path))
        if not rep.items:
            print("  ✓ 未发现问题")
            continue
        for level in ("ERROR", "WARN", "INFO"):
            checks = sorted({c for lv, c in rep.items if lv == level})
            for check in checks:
                msgs = rep.items[(level, check)]
                print("\n  [%s] %s（%d）" % (level, check, len(msgs)))
                for m in msgs[:20]:
                    print("    " + m)
                if len(msgs) > 20:
                    print("    … 另有 %d 条" % (len(msgs) - 20))
        total += rep.errors()

    print("\n" + "=" * 78)
    if total:
        print("✗ 共 %d 项 ERROR。ERROR = 与规范直接冲突；WARN = 需人工判断；INFO = 提示。" % total)
        print("=" * 78 + "\n")
        if strict:
            sys.exit(1)
    else:
        print("✓ 无 ERROR")
        print("=" * 78 + "\n")


if __name__ == "__main__":
    main()
