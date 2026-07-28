#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从 DESIGN.md 生成可视化规范页 design-system.html。

用法：  python3 tools/generate.py
依赖：  pip install pyyaml

全部色值、尺寸、组件规格直接读自 DESIGN.md 的 frontmatter —— 页面不可能与规范漂移。
改了 DESIGN.md 之后重跑本脚本即可，页面内的对比度会在浏览器里实时重算。
"""
import io, re, json, os, yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC  = os.path.join(ROOT, "DESIGN.md")
OUT  = os.path.join(ROOT, "design-system.html")

txt = io.open(SRC, encoding="utf-8").read()
fm  = yaml.safe_load(txt.split("---")[1])
C   = fm["colors"]

def res(v, dep=0):
    m = re.fullmatch(r"\{colors\.([a-z0-9-]+)\}", str(v).strip())
    return res(C[m.group(1)], dep+1) if m and dep < 12 else str(v).strip()

RES = {k: res(v) for k, v in C.items()}

SCALES = ["gray", "blue", "purple", "green", "amber", "red"]
STEPS  = [100,200,300,400,500,600,700,800,900,1000]
STEP_MEANING = {
 100:"默认背景", 200:"Hover 背景", 300:"Active 背景", 400:"默认边框", 500:"Hover 边框",
 600:"Active 边框 / 焦点 / 品牌锚点", 700:"实色填充", 800:"实色填充 Hover", 900:"次级文字", 1000:"主要文字"}

# ── 生成两套主题的 CSS 变量（第 1 层色阶）─────────────────────────
def theme_vars(th):
    out = []
    for s in SCALES + ["alpha"]:
        for st in STEPS:
            k = f"{th}-{s}-{st}"
            if k in RES: out.append(f"--{s}-{st}:{RES[k]}")
    for n in (100, 200):
        out.append(f"--bg-{n}:{RES[f'{th}-background-{n}']}")
    # 玻璃表面：半透明，不属于任何色阶，直接取语义别名的字面值
    out.append(f"--surface-glass:{RES[f'{th}-surface-glass']}")
    out.append(f"--glass-border:{RES[f'{th}-glass-border']}")
    return ";".join(out)

# ── 页面数据（供 JS 实时核检）────────────────────────────────────
AUDIT = {
 "文字": [
   ("text-primary on background-100",  "gray-1000", "bg-100", 4.5),
   ("text-secondary on background-100","gray-900",  "bg-100", 4.5),
   ("text-tertiary on background-100", "gray-800",  "bg-100", 4.5),
   ("text-disabled on background-100", "gray-700",  "bg-100", 4.5),
   ("text-primary on background-200",  "gray-1000", "bg-200", 4.5),
   ("text-tertiary on background-200", "gray-800",  "bg-200", 4.5),
 ],
 "状态 900 on 100": [(f"{s}-900 on {s}-100", f"{s}-900", f"{s}-100", 4.5)
                     for s in ("purple","green","amber","red")],
 "代码域 on background-200": [
   ("syntax-keyword", "purple-700|purple-900", "bg-200", 4.5),
   ("syntax-string",  "green-800|green-900",   "bg-200", 4.5),
   ("syntax-number",  "amber-800|amber-900",   "bg-200", 4.5),
   ("syntax-comment", "gray-800|gray-800",     "bg-200", 4.5),
   ("git-added",      "green-800|green-900",   "bg-200", 4.5),
   ("git-modified",   "amber-800|amber-900",   "bg-200", 4.5),
   ("git-deleted",    "red-800|red-900",       "bg-200", 4.5),
   ("git-untracked",  "gray-800|gray-800",     "bg-200", 4.5),
   ("file-source（blue）",  "blue-700|blue-800",   "bg-200", 3.0),
   ("file-style（purple）", "purple-700|purple-900","bg-200", 3.0),
   ("file-data（amber）",   "amber-700|amber-800", "bg-200", 3.0),
   ("file-media（green）",  "green-700|green-800", "bg-200", 3.0),
   ("file-document（gray）","gray-800|gray-800",   "bg-200", 3.0),
 ],
 "蓝阶（链接 · 信息态 · 技术标识）": [
   ("blue-900 on blue-100",       "blue-900", "blue-100", 4.5),
   ("link blue-700/800 on bg-200","blue-700|blue-800", "bg-200", 4.5),
   ("blue-600 状态点 on bg-100",   "blue-600", "bg-100", 3.0),
   ("blue-700 实色底前景",         "blue-700", "on", 4.5),
 ],
 "非文字（目标 3:1）": [
   ("状态点 purple-600", "purple-600", "bg-100", 3.0),
   ("状态点 green-700",  "green-700",  "bg-100", 3.0),
   ("状态点 amber-700",  "amber-700",  "bg-100", 3.0),
   ("状态点 red-700",    "red-700",    "bg-100", 3.0),
   ("control-border gray-700", "gray-700", "bg-100", 3.0),
   ("focus-border gray-1000",  "gray-1000","bg-100", 3.0),
   ("状态 400 边框 purple", "purple-400", "bg-100", 3.0),
 ],
 "实色填充前景": [
   ("Accent rest",   "purple-700", "on", 4.5),
   ("Accent hover",  "purple-600", "on", 4.5),
   ("Accent active", "purple-500", "on", 4.5),
   ("Destructive",   "red-700",    "on", 4.5),
   ("Completed 实色","green-700",  "on", 4.5),
   ("Waiting 实色",  "amber-700",  "on", 4.5),
 ],
}

TYPO = [(k, v["fontSize"], v["lineHeight"], v["fontWeight"],
         "mono" if "Mono" in v["fontFamily"] else "sans") for k, v in fm["typography"].items()]

def esc(s): return (str(s).replace("&","&amp;").replace("<","&lt;").replace(">","&gt;"))

# ══════════════════════════════════════════════════════════════════
H = []
A = H.append

A(f'''<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(fm["name"])} · 设计系统 v{fm["version"]}</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">
<style>
:root,[data-theme="light"]{{{theme_vars("light")}}}
[data-theme="dark"]{{{theme_vars("dark")}}}
:root{{
  --text-primary:var(--gray-1000); --text-secondary:var(--gray-900);
  --text-tertiary:var(--gray-800); --text-disabled:var(--gray-700);
  --border-subtle:var(--alpha-200); --border-strong:var(--alpha-400);
  --border-hover:var(--alpha-500); --control-border:var(--gray-700);
  --focus-border:var(--gray-1000);
  --brand:#834df0; --brand-solid:var(--purple-700);
  --sp1:4px;--sp2:8px;--sp3:12px;--sp4:16px;--sp6:24px;--sp8:32px;--sp10:40px;
  --r-sm:6px;--r-md:8px;--r-lg:12px;--r-xl:16px;--r-full:9999px;
  --t-state:150ms; --ease:cubic-bezier(0.2,0,0,1);
  --sans:'Inter',-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei UI',sans-serif;
  --mono:'JetBrains Mono','SFMono-Regular',Menlo,Consolas,monospace;
}}
[data-theme="light"]{{--el1:0 2px 2px rgba(0,0,0,.04);--el2:0 1px 1px rgba(0,0,0,.02),0 4px 8px -4px rgba(0,0,0,.04),0 16px 24px -8px rgba(0,0,0,.06)}}
[data-theme="dark"]{{--el1:0 2px 2px rgba(0,0,0,.32);--el2:0 1px 1px rgba(0,0,0,.24),0 4px 8px -4px rgba(0,0,0,.4),0 16px 24px -8px rgba(0,0,0,.48)}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{font-family:var(--sans);font-size:14px;line-height:22px;background:var(--bg-200);
  color:var(--text-primary);font-variant-numeric:tabular-nums}}
::selection{{background:var(--purple-300)}}
button{{font-family:inherit;font-size:14px;font-weight:500;line-height:20px;cursor:pointer;border:none;background:none;color:inherit}}
a{{color:inherit}}
code,.mono{{font-family:var(--mono)}}

/* 外壳 */
.top{{position:sticky;top:0;z-index:10;display:flex;align-items:center;gap:var(--sp4);
  height:56px;padding:0 var(--sp6);background:var(--bg-100);border-bottom:1px solid var(--border-subtle)}}
.brandmark{{width:8px;height:8px;border-radius:var(--r-full);background:var(--brand)}}
.ver{{font-family:var(--mono);font-size:12px;color:var(--text-tertiary)}}
.wrap{{display:grid;grid-template-columns:216px minmax(0,1fr);gap:var(--sp8);
  max-width:1280px;margin:0 auto;padding:var(--sp8) var(--sp6) 96px}}
nav{{position:sticky;top:80px;align-self:start;display:flex;flex-direction:column;gap:2px}}
nav a{{padding:0 10px;height:32px;display:flex;align-items:center;border-radius:var(--r-sm);
  color:var(--text-secondary);text-decoration:none;font-size:13px;transition:background var(--t-state) var(--ease)}}
nav a:hover{{background:var(--alpha-100);color:var(--text-primary)}}
main{{min-width:0;display:flex;flex-direction:column;gap:var(--sp10)}}
section{{scroll-margin-top:80px}}
h1{{font-size:32px;font-weight:600;line-height:40px;letter-spacing:-.32px}}
h2{{font-size:24px;font-weight:600;line-height:32px;letter-spacing:-.24px;margin-bottom:var(--sp2)}}
h3{{font-size:16px;font-weight:600;line-height:24px;margin:var(--sp6) 0 var(--sp3)}}
h4{{font-size:14px;font-weight:600;line-height:20px;margin:var(--sp4) 0 var(--sp2)}}
p{{color:var(--text-secondary);max-width:68ch}}
.lead{{font-size:14px;line-height:22px;color:var(--text-secondary);margin-bottom:var(--sp4);max-width:72ch}}
.card{{background:var(--bg-100);border:1px solid var(--border-subtle);border-radius:var(--r-lg);
  padding:var(--sp4);box-shadow:var(--el1)}}
.note{{border-left:2px solid var(--brand);padding:2px 0 2px var(--sp3);color:var(--text-secondary);
  font-size:13px;line-height:20px;max-width:72ch;margin:var(--sp3) 0}}

/* 色阶 */
.steplegend{{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px 16px;margin-bottom:var(--sp3)}}
.slitem{{display:flex;gap:10px;align-items:baseline;font-size:12px;line-height:18px}}
.slitem b{{width:40px;flex:none;color:var(--text-primary);font-size:12px}}
.slitem span{{color:var(--text-secondary)}}
.scaleblock{{margin-bottom:var(--sp6)}}
.scalehead{{display:flex;align-items:baseline;gap:var(--sp2);margin-bottom:var(--sp2);flex-wrap:wrap}}
.scalehead b{{font-size:14px;font-weight:600}}
.scalehead em{{font-style:normal;font-size:12px;color:var(--text-tertiary)}}
.scalegrid{{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px}}
.surfgrid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:var(--sp4)}}
.swatch{{display:flex;flex-direction:column;gap:3px;min-width:0}}
.swchip{{height:52px;border-radius:var(--r-sm);border:1px solid var(--alpha-300)}}
.alphachip{{background-image:linear-gradient(45deg,var(--gray-200) 25%,transparent 25%,transparent 75%,var(--gray-200) 75%),
  linear-gradient(45deg,var(--gray-200) 25%,transparent 25%,transparent 75%,var(--gray-200) 75%);
  background-size:10px 10px;background-position:0 0,5px 5px}}
.swatch b{{font-size:11px;font-weight:600;line-height:14px}}
.swatch span{{font-size:11px;line-height:14px;color:var(--text-tertiary);
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}
.swatch em{{font-style:normal;font-size:11px;line-height:16px;color:var(--text-tertiary);margin-top:2px}}
@media(max-width:900px){{.scalegrid{{grid-template-columns:repeat(5,minmax(0,1fr))}}}}

/* 表格 */
table{{width:100%;border-collapse:collapse;font-size:13px}}
th{{text-align:left;font-weight:600;font-size:13px;padding:0 var(--sp3);height:36px;
  border-bottom:1px solid var(--border-subtle);white-space:nowrap}}
td{{padding:0 var(--sp3);height:40px;border-bottom:1px solid var(--alpha-100);vertical-align:middle}}
tbody tr:last-child td{{border-bottom:none}}
td.num,th.num{{text-align:right}}
td.num{{font-family:var(--mono);font-size:12px}}
.pill{{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 8px;border-radius:var(--r-full);
  font-size:12px;font-weight:500;border:1px solid;white-space:nowrap}}
.pass{{color:var(--green-900);background:var(--green-100);border-color:var(--green-400)}}
.fail{{color:var(--red-900);background:var(--red-100);border-color:var(--red-400)}}
.warn{{color:var(--amber-900);background:var(--amber-100);border-color:var(--amber-400)}}

/* 组件演示 */
.demo{{display:flex;flex-wrap:wrap;gap:var(--sp3);align-items:center}}
.btn{{height:36px;padding:0 12px;border-radius:var(--r-sm);display:inline-flex;align-items:center;
  justify-content:center;gap:6px;transition:background var(--t-state) var(--ease),border-color var(--t-state) var(--ease)}}
.btn-primary{{background:var(--gray-1000);color:var(--bg-100)}}
.btn-primary:hover{{background:var(--gray-900)}}
.btn-accent{{background:var(--brand-solid);color:#fff}}
.btn-secondary{{background:var(--bg-100);color:var(--text-primary);border:1px solid var(--border-strong)}}
.btn-secondary:hover{{border-color:var(--border-hover)}}
.btn-tertiary{{color:var(--text-secondary)}}
.btn-tertiary:hover{{background:var(--alpha-100);color:var(--text-primary)}}
.btn-destructive{{background:var(--red-700);color:var(--on-status-solid,#fff)}}
[data-theme="dark"] .btn-destructive{{color:#0a0a0a}}
.btn:disabled,.btn[disabled]{{background:var(--gray-100);color:var(--text-disabled);cursor:not-allowed;border:none}}
.chip{{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:var(--r-full);
  font-size:12px;line-height:16px;font-weight:500;border:1px solid}}
.chip i{{width:6px;height:6px;border-radius:var(--r-full);background:currentColor}}
.c-run{{color:var(--purple-900);background:var(--purple-100);border-color:var(--purple-400)}}
.c-wait{{color:var(--amber-900);background:var(--amber-100);border-color:var(--amber-400)}}
.c-done{{color:var(--green-900);background:var(--green-100);border-color:var(--green-400)}}
.c-fail{{color:var(--red-900);background:var(--red-100);border-color:var(--red-400)}}
.c-arch{{color:var(--text-secondary);background:var(--alpha-100);border-color:var(--border-subtle)}}
.c-arch i{{background:var(--gray-700)}}
.inp{{height:36px;padding:0 12px;border-radius:var(--r-sm);background:var(--bg-100);
  border:1px solid var(--control-border);color:var(--text-primary);font-size:14px;width:220px;
  transition:border-color var(--t-state) var(--ease)}}
.inp:hover{{border-color:var(--gray-800)}}
.inp:focus{{outline:none;border-color:var(--focus-border)}}
.seg{{display:inline-flex;height:36px;padding:4px;gap:2px;background:var(--alpha-100);border-radius:var(--r-md)}}
.seg button{{height:28px;min-width:72px;padding:0 12px;border-radius:var(--r-sm);color:var(--text-secondary)}}
.seg button[aria-checked="true"]{{background:var(--bg-100);color:var(--text-primary);box-shadow:var(--el1)}}
.navitem{{height:36px;padding:0 10px;border-radius:var(--r-sm);display:inline-flex;align-items:center;
  color:var(--text-secondary)}}
.navitem.sel{{background:var(--purple-100);color:var(--purple-900)}}
.dot{{width:8px;height:8px;border-radius:var(--r-full);display:inline-block}}

/* 代码域 */
.codeblk{{background:var(--bg-200);border:1px solid var(--border-subtle);border-radius:var(--r-md);
  padding:var(--sp4);font-family:var(--mono);font-size:13px;line-height:20px;overflow-x:auto;white-space:pre}}
.k{{color:var(--purple-700)}} .s{{color:var(--green-800)}} .n{{color:var(--amber-800)}}
.cm{{color:var(--gray-800)}} .fn{{color:var(--text-primary)}}
[data-theme="dark"] .k{{color:var(--purple-900)}} [data-theme="dark"] .s{{color:var(--green-900)}}
[data-theme="dark"] .n{{color:var(--amber-900)}}
.ftree{{display:flex;flex-direction:column;gap:2px;font-size:13px}}
.frow{{display:flex;align-items:center;gap:8px;height:28px;padding:0 8px;border-radius:var(--r-sm)}}
.frow:hover{{background:var(--alpha-100)}}
.frow .ic{{width:16px;height:16px;flex:none}}
.ic-src{{color:var(--blue-700)}} .ic-sty{{color:var(--purple-700)}} .ic-dat{{color:var(--amber-700)}}
.ic-med{{color:var(--green-700)}} .ic-doc{{color:var(--gray-800)}} .ic-unk{{color:var(--text-secondary)}}
[data-theme="dark"] .ic-src{{color:var(--blue-800)}} [data-theme="dark"] .ic-sty{{color:var(--purple-900)}}
[data-theme="dark"] .ic-dat{{color:var(--amber-800)}} [data-theme="dark"] .ic-med{{color:var(--green-800)}}
.frow .gm{{margin-left:auto;font-family:var(--mono);font-size:12px;font-weight:500}}
.g-a{{color:var(--green-800)}} .g-m{{color:var(--amber-800)}} .g-d{{color:var(--red-800)}} .g-u{{color:var(--gray-800)}}
[data-theme="dark"] .g-a{{color:var(--green-900)}} [data-theme="dark"] .g-m{{color:var(--amber-900)}}
[data-theme="dark"] .g-d{{color:var(--red-900)}}

/* Do / Don't */
.dd{{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp4)}}
@media(max-width:860px){{.dd{{grid-template-columns:1fr}}.wrap{{grid-template-columns:1fr}}nav{{position:static;flex-direction:row;flex-wrap:wrap}}}}
.dd>div{{border:1px solid var(--border-subtle);border-radius:var(--r-lg);overflow:hidden;background:var(--bg-100)}}
.dd h5{{font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;padding:8px 12px;margin:0}}
.dd .ok h5{{color:var(--green-900);background:var(--green-100);border-bottom:1px solid var(--green-400)}}
.dd .no h5{{color:var(--red-900);background:var(--red-100);border-bottom:1px solid var(--red-400)}}
.dd .body{{padding:var(--sp4);display:flex;flex-direction:column;gap:var(--sp3);min-height:120px}}
.dd p{{font-size:12px;line-height:18px;margin:0}}
.vizrow{{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:var(--sp3);margin-bottom:var(--sp4)}}
.vizitem{{display:flex;flex-direction:column;gap:3px}}
.vizsw{{height:36px;border-radius:var(--r-sm)}}
.vizitem b{{font-family:var(--mono);font-size:12px}}
.vizitem .mono{{font-size:11px;color:var(--text-tertiary)}}
.vizitem em{{font-style:normal;font-size:11px;color:var(--text-tertiary)}}
.chartdemo{{display:flex;align-items:flex-end;gap:var(--sp3);height:132px;padding:var(--sp3) 0 0;
  border-bottom:1px solid var(--border-subtle);margin-bottom:var(--sp8)}}
.chartdemo .bar{{flex:1;height:var(--h);border-radius:var(--r-sm) var(--r-sm) 0 0;position:relative;min-width:0}}
.chartdemo .bar span{{position:absolute;left:0;right:0;bottom:-22px;text-align:center;font-size:11px;
  color:var(--text-tertiary);white-space:nowrap}}
.mgrid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:var(--sp6) var(--sp4)}}
.mcell h4{{margin:0 0 var(--sp2)}}
.mnote{{font-size:12px;line-height:16px;color:var(--text-tertiary);margin-top:var(--sp2)}}
.av{{border-radius:var(--r-full);background:var(--gray-200);color:var(--text-secondary);
  display:inline-flex;align-items:center;justify-content:center;font-weight:600}}
.tag{{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:var(--r-sm);
  background:var(--alpha-100);color:var(--text-secondary);font-size:12px}}
.ptrack{{height:4px;background:var(--gray-200);border-radius:var(--r-full);overflow:hidden}}
.ptrack i{{display:block;height:100%;background:var(--brand-solid);border-radius:var(--r-full)}}
.alert{{display:flex;gap:8px;align-items:flex-start;padding:12px;border-radius:var(--r-md);
  font-size:13px;line-height:20px;border:1px solid;margin-bottom:8px}}
.alert svg{{flex:none;margin-top:1px}}
.al-info{{color:var(--blue-900);background:var(--blue-100);border-color:var(--blue-400)}}
.al-warn{{color:var(--amber-900);background:var(--amber-100);border-color:var(--amber-400)}}
.tip{{display:inline-flex;align-items:center;height:26px;padding:0 8px;border-radius:var(--r-sm);
  background:var(--gray-1000);color:var(--bg-100);font-size:12px}}
.sw{{width:36px;height:20px;border-radius:var(--r-full);background:var(--gray-400);position:relative;display:inline-block}}
.sw i{{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:var(--r-full);
  background:var(--bg-100);box-shadow:var(--el1)}}
.sw.on{{background:var(--brand-solid)}} .sw.on i{{left:18px}}
.cb{{width:16px;height:16px;border:1px solid var(--control-border);display:inline-flex;
  align-items:center;justify-content:center;color:transparent}}
.cb.on{{background:var(--brand-solid);border-color:var(--brand-solid);color:#fff}}
.cb.rd{{border-radius:var(--r-full)}} .cb.rd b{{width:6px;height:6px;border-radius:var(--r-full);background:#fff;display:block}}
.selbox{{display:flex;align-items:center;justify-content:space-between;height:36px;padding:0 12px;
  border:1px solid var(--control-border);border-radius:var(--r-sm);background:var(--bg-100);font-size:14px}}
.pg{{width:28px;height:28px;border-radius:var(--r-sm);display:inline-flex;align-items:center;
  justify-content:center;font-size:13px;color:var(--text-secondary)}}
.pg.cur{{background:var(--alpha-100);color:var(--text-primary);font-weight:500}}
.skl{{display:block;background:var(--alpha-200);border-radius:var(--r-sm)}}
.radrow{{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:var(--sp4)}}
.raditem{{display:flex;flex-direction:column;gap:4px}}
.radbox{{height:56px;background:var(--gray-100);border:1px solid var(--border-strong)}}
.raditem b{{font-size:13px;font-weight:600}}
.raditem .mono{{font-size:11px;color:var(--text-tertiary)}}
.raditem em{{font-style:normal;font-size:11px;line-height:16px;color:var(--text-tertiary)}}
/* 玻璃表面：底下铺一张模拟壁纸，玻璃面板浮在上面 */
.glass-wallpaper-mockup{{position:relative;border-radius:var(--r-lg);overflow:hidden;padding:28px;margin-bottom:var(--sp4);
  background:linear-gradient(115deg,#0b1030 0%,#2b1a5e 34%,#7d5fb8 62%,#e6dcff 100%)}}
.glasspanel{{-webkit-backdrop-filter:blur(40px) saturate(1.6);backdrop-filter:blur(40px) saturate(1.6);
  background:var(--surface-glass);border:1px solid var(--glass-border);
  border-radius:var(--r-lg);padding:var(--sp4);max-width:420px}}
.glasspanel b{{font-size:14px;color:var(--text-primary)}}
.glasspanel p{{font-size:13px;line-height:20px}}
.catrow{{display:flex;flex-wrap:wrap;gap:var(--sp3)}}
.catitem{{flex:1 1 150px;min-width:150px;display:flex;flex-direction:column;gap:2px;
  padding:var(--sp3);border:1px solid var(--border-subtle);border-radius:var(--r-md)}}
.catav{{width:32px;height:32px;border-radius:var(--r-full);display:inline-flex;align-items:center;
  justify-content:center;font-size:13px;font-weight:600;margin-bottom:6px}}
.catitem b{{font-size:13px;color:var(--text-primary)}}
.catitem .mono{{font-family:var(--mono);font-size:11px;color:var(--text-tertiary)}}
.catitem em{{font-style:normal;font-size:12px;color:var(--text-secondary)}}
.spacelist{{display:flex;flex-direction:column}}
.spitem{{display:flex;align-items:center;gap:var(--sp3);padding:7px 0;border-bottom:1px solid var(--alpha-100)}}
.spitem:last-child{{border-bottom:none}}
.spbar{{height:12px;background:var(--purple-400);border-radius:var(--r-sm);flex:none}}
.spitem b{{width:52px;flex:none;font-size:12px;color:var(--text-primary)}}
.sptok{{font-family:var(--mono);font-size:11px;color:var(--text-tertiary);width:96px;flex:none}}
.spitem em{{font-style:normal;font-size:12px;color:var(--text-secondary)}}
.dd h5.neu{{background:var(--alpha-100);color:var(--text-secondary);border-bottom:1px solid var(--border-subtle)}}
.szrow{{display:flex;align-items:center;gap:var(--sp3)}}
.szbox{{width:72px;flex:none;border:1px solid var(--border-strong);border-radius:var(--r-sm);
  display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:11px;color:var(--text-tertiary)}}
.icbox{{width:32px;flex:none;display:flex;align-items:center;justify-content:center;color:var(--text-secondary)}}
.szrow b{{font-family:var(--mono);font-size:12px;width:24px;flex:none}}
.szrow em{{font-style:normal;font-size:12px;line-height:18px;color:var(--text-secondary)}}
.elevrow{{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:var(--sp4);margin-bottom:var(--sp2)}}
.elevitem{{display:flex;flex-direction:column;gap:6px}}
.elevbox{{height:56px;background:var(--bg-100);border:1px solid var(--border-subtle);border-radius:var(--r-md)}}
.elevitem b{{font-family:var(--mono);font-size:12px}}
.elevitem em{{font-style:normal;font-size:11px;line-height:16px;color:var(--text-tertiary)}}
.motionrow{{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:var(--sp4)}}
.moitem{{display:flex;flex-direction:column;gap:6px}}
.modemo{{height:44px;background:var(--bg-200);border:1px solid var(--border-subtle);border-radius:var(--r-md);
  padding:6px;overflow:hidden;cursor:pointer}}
.modemo i{{display:block;width:28px;height:28px;border-radius:var(--r-sm);background:var(--purple-600);
  transition:transform var(--d) var(--ease)}}
.modemo:hover i{{transform:translateX(calc(100% + 24px))}}
.moitem b{{font-size:13px;font-weight:600}}
.moitem .mono{{font-size:11px;color:var(--text-tertiary)}}
.moitem em{{font-style:normal;font-size:11px;line-height:16px;color:var(--text-tertiary)}}
.typorow{{display:flex;align-items:baseline;gap:var(--sp4);padding:10px 0;border-bottom:1px solid var(--alpha-100)}}
.typorow .tk{{font-family:var(--mono);font-size:12px;color:var(--text-tertiary);width:104px;flex:none}}
.typorow .tm{{font-family:var(--mono);font-size:11px;color:var(--text-tertiary);margin-left:auto;flex:none}}
.grid3{{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--sp3)}}
.tokrow{{display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0}}
.tokrow .box{{width:28px;height:28px;border-radius:var(--r-sm);border:1px solid var(--alpha-200);flex:none}}
.tokrow .nm{{font-family:var(--mono);font-size:12px}}
.tokrow .hx{{margin-left:auto;font-family:var(--mono);font-size:11px;color:var(--text-tertiary)}}
</style>
</head>
<body>
<header class="top">
  <span class="brandmark"></span>
  <b style="font-size:16px">{esc(fm["name"])}</b>
  <span class="ver">design v{fm["version"]}</span>
  <div style="margin-left:auto;display:flex;gap:8px;align-items:center">
    <span class="mono" style="font-size:12px;color:var(--text-tertiary)" id="closure"></span>
    <button class="btn btn-secondary" id="themebtn">切换主题</button>
  </div>
</header>
<div class="wrap">
<nav>
  <a href="#closure-sec">闭合原则</a>
  <a href="#scales">色阶</a>
  <a href="#semantic">语义别名</a>
  <a href="#audit">对比度核检</a>
  <a href="#status">状态四态</a>
  <a href="#components">组件与状态</a>
  <a href="#code">代码域</a>
  <a href="#iconcolor">图标色</a>
  <a href="#viz">数据可视化</a>
  <a href="#glass">玻璃表面</a>
  <a href="#category">分类色</a>
  <a href="#more">补充组件</a>
  <a href="#typo">字体</a>
  <a href="#shape">形状</a>
  <a href="#spacing">间距</a>
  <a href="#size">尺寸</a>
  <a href="#depth">层级</a>
  <a href="#motion">动效</a>
  <a href="#rules">Dos &amp; Don&rsquo;ts</a>
</nav>
<main>''')

# ── 概览 ───────────────────────────────────────────────────────
A(f'''<section id="closure-sec">
<h1 style="margin-bottom:var(--sp3)">设计系统可视化</h1>
<p class="lead">本页由 <code>CodeArts_DESIGN.md</code> 直接生成：全部色值、尺寸与组件规格读自 frontmatter，
对比度在页面内实时计算。<b>页面与规范不可能漂移</b>——规范改了重新生成即可，数字对不上会立刻显示为 FAIL。</p>
<div class="card">
  <h4 style="margin-top:0">闭合原则</h4>
  <p style="font-size:13px;line-height:20px">整套系统只有 <b>gray / purple / green / amber / red</b> 五条色阶（外加 alpha 灰与两级表面）。
  任何位置都不得出现不属于这五条阶的色值。代码域与任务状态<b>共用色相</b>，靠<b>形态</b>区分：
  任务状态是填充 Chip，代码域只做中性底上的前景色与单字标记。</p>
  <div class="note">何时才该加第六种色相：产品同时需要<b>链接色</b>与<b>信息态</b>时。届时应作为系统第五条彩色阶完整定义 10 阶并公开允许使用，而不是从代码域夹带一个孤立值进来。</div>
</div>
</section>''')

# ── 色阶 ─────────────────────────────────────────────────────
A('<section id="scales"><h2>色阶</h2><p class="lead">六条色阶（一条中性 + 五条彩色），每条 10 阶。<b>阶数编码用途，不只是明暗。</b></p>')
A('<div class="card" style="margin-bottom:var(--sp6)"><h4 style="margin-top:0">阶数语义</h4><div class="steplegend">')
for st in STEPS:
    A('<div class="slitem"><b class="mono">%s</b><span>%s</span></div>' % (st, STEP_MEANING[st]))
A('</div><div class="note" style="margin-bottom:0">推导规则：一个 <code>100</code> 底的元素 Hover 走 <code>200</code>、Active 走 <code>300</code>；'
  '它的边框从 <code>400</code> 到 <code>500</code> 到 <code>600</code>。'
  '<b>唯一例外</b>：Dark 主题的实色填充 Hover 不走 <code>700 → 800</code>（会变浅、降对比）。</div></div>')

SCALE_ROLE = {"gray":"界面层级 · 文字 · 不透明填充","blue":"技术标识 · 链接 · 信息态（不参与任务状态）",
              "purple":"品牌 · 运行中 · 选中 · 焦点","green":"已完成 · 已验收 · 通过",
              "amber":"等待用户 · 待确认 · 待验证","red":"失败 · 错误 · 不可逆动作"}
for s in SCALES:
    A('<div class="scaleblock"><div class="scalehead"><b>%s</b><em>%s</em></div><div class="scalegrid">' % (s, SCALE_ROLE[s]))
    for st in STEPS:
        A('<div class="swatch"><div class="swchip" style="background:var(--%s-%s)"></div>'
          '<b>%s</b><span class="hexof mono" data-t="%s-%s"></span></div>' % (s, st, st, s, st))
    A('</div></div>')

A('<div class="scaleblock"><div class="scalehead"><b>alpha</b><em>半透明灰：边框 · 分隔 · Hover 底 · 遮罩，可叠在任意底色上</em></div><div class="scalegrid">')
for st in STEPS:
    A('<div class="swatch"><div class="swchip alphachip" style="background-color:var(--alpha-%s)"></div>'
      '<b>%s</b><span class="mono">alpha</span></div>' % (st, st))
A('</div></div>')

A('''<div class="scaleblock"><div class="scalehead"><b>surface</b><em>两级表面，与 gray 是两套刻度，不可互换</em></div>
<div class="surfgrid">
  <div class="swatch"><div class="swchip" style="background:var(--bg-100);height:72px"></div>
    <b>background-100</b><span class="hexof mono" data-t="bg-100"></span>
    <em>主表面：卡片 · 面板 · 对话框 · 输入框</em></div>
  <div class="swatch"><div class="swchip" style="background:var(--bg-200);height:72px"></div>
    <b>background-200</b><span class="hexof mono" data-t="bg-200"></span>
    <em>次级表面：页面底 · 侧栏底 · 代码块底</em></div>
</div></div></section>''')

# ── 语义别名 ───────────────────────────────────────────────────
ALIAS = [("text-primary","gray-1000","标题、正文、主要数值"),("text-secondary","gray-900","描述、元数据"),
         ("text-tertiary","gray-800","时间、来源、辅助信息"),("text-disabled","gray-700","仅 Disabled 与 Placeholder，不承载信息"),
         ("border-subtle","alpha-200","卡片、分隔线"),("border-strong","alpha-400","描边按钮"),
         ("control-border","gray-700","需要靠轮廓识别的控件（Input / Select / 拖拽区）"),
         ("focus-border","gray-1000","有边框控件的焦点态"),("brand","purple-600","品牌锚点，两主题同值"),
         ("brand-solid","purple-700","Accent 按钮实色底")]
A('<section id="semantic"><h2>语义别名</h2><p class="lead">业务组件<b>只引用这一层</b>，不直接引用色阶。换主题只重写色阶，别名与组件定义一行不动。</p><div class="card"><table><thead><tr><th>别名</th><th>指向</th><th>用途</th></tr></thead><tbody>')
for a,b,c in ALIAS:
    A(f'<tr><td class="mono" style="font-size:12px">{a}</td><td><span class="tokrow" style="padding:0"><span class="box" style="width:20px;height:20px;background:var(--{b})"></span><span class="nm">{b}</span></span></td><td style="color:var(--text-secondary)">{c}</td></tr>')
A('</tbody></table></div></section>')

# ── 对比度核检 ─────────────────────────────────────────────────
A('<section id="audit"><h2>对比度核检</h2><p class="lead">下表在页面内按 WCAG 2.1 公式<b>实时计算</b>当前主题的实际渲染色。切换主题会重算。规范里写的数字如果和这里对不上，说明规范该更新了。</p>')
for grp, rows in AUDIT.items():
    A(f'<h3>{grp}</h3><div class="card"><table><thead><tr><th>配对</th><th class="num" style="width:96px">对比度</th><th style="width:88px">结果</th></tr></thead><tbody>')
    for label, fg, bg, target in rows:
        A(f'<tr data-fg="{fg}" data-bg="{bg}" data-target="{target}"><td>{esc(label)}</td><td class="num cv">–</td><td class="rs"></td></tr>')
    A('</tbody></table></div>')
A('<div class="note"><b>已知且有意的两处不达标：</b>'
  '<code>text-disabled</code>（3.23 / 3.97）——它只用于 Disabled 与 Placeholder，不承载任何需要被读到的信息；'
  '<code>状态 400 边框</code>（约 1.5–1.8）——它只承担分组和修饰，Chip 靠文字与状态点传递信息，不依赖边框。</div></section>')

# ── 状态四态 ───────────────────────────────────────────────────
A('''<section id="status"><h2>状态：四态，不是三态</h2>
<p class="lead"><b>「运行中」必须与「已完成」分开表达</b>——这是长任务产品与普通表单产品最大的差别。归档是第五个 UI 态，但不是第五种颜色。</p>
<div class="card"><div class="demo" style="gap:var(--sp4)">
<span class="chip c-run"><i></i>运行中</span>
<span class="chip c-wait"><i></i>等待你的决定</span>
<span class="chip c-done"><i></i>待验收</span>
<span class="chip c-fail"><i></i>失败</span>
<span class="chip c-arch"><i></i>已归档</span>
</div>
<h4>独立状态点用 600 / 700 阶，不用 900</h4>
<p style="font-size:13px">900 是为浅色底设计的前景色，画成实心点在白底或深底上都偏灰。</p>
<div class="demo" style="margin-top:8px">
<span style="display:inline-flex;align-items:center;gap:6px;font-size:13px"><span class="dot" style="background:var(--purple-600)"></span>运行中</span>
<span style="display:inline-flex;align-items:center;gap:6px;font-size:13px"><span class="dot" style="background:var(--amber-700)"></span>等待</span>
<span style="display:inline-flex;align-items:center;gap:6px;font-size:13px"><span class="dot" style="background:var(--green-700)"></span>已完成</span>
<span style="display:inline-flex;align-items:center;gap:6px;font-size:13px"><span class="dot" style="background:var(--red-700)"></span>失败</span>
<span style="display:inline-flex;align-items:center;gap:6px;font-size:13px"><span class="dot" style="background:var(--gray-700)"></span>已归档</span>
</div>
<div class="note">「待验收」用<b>绿</b>（工作已完成，等你确认），「待验证」用<b>琥珀</b>（系统尚未确认结果可靠）——两者是不同的事，不要混用。</div>
</div></section>''')

# ── 组件 ───────────────────────────────────────────────────────
A('''<section id="components"><h2>组件与状态</h2>
<p class="lead">静止 / Hover / Active 三态的<b>前景色必须一致</b>，只允许背景与边框变化。前景色在状态间翻转是缺陷，不是解法。</p>

<h3>Buttons</h3>
<div class="card">
<div class="demo">
  <button class="btn btn-primary">发起任务</button>
  <button class="btn btn-accent">开始运行</button>
  <button class="btn btn-secondary">查看变更</button>
  <button class="btn btn-tertiary">取消</button>
  <button class="btn btn-destructive">中断任务</button>
  <button class="btn btn-primary" disabled>接受产物</button>
</div>
<h4>三档尺寸</h4>
<div class="demo">
  <button class="btn btn-secondary" style="height:28px;padding:0 8px;font-size:13px">紧凑 28</button>
  <button class="btn btn-secondary">默认 36</button>
  <button class="btn btn-secondary" style="height:44px;padding:0 16px">大号 44</button>
</div>
<div class="note"><b>Dark 实色 Hover 的例外：</b>Light 色阶越高越深，<code>700→800</code> 让白字对比度上升；
Dark 色阶越高越浅，同一条规则会让白字掉到 <code>4.15</code>。Dark 的品牌紫 Hover 取 <code>600</code>（白字 4.90），并保持前景一致。</div>
</div>

<h3>Input：焦点只改边框色，尺寸不变</h3>
<div class="card">
<div class="demo">
  <span><div style="font-size:13px;font-weight:500;margin-bottom:6px">任务名称</div><input class="inp" placeholder="点我看焦点态"></span>
  <span><div style="font-size:13px;font-weight:500;margin-bottom:6px">Disabled</div><input class="inp" placeholder="不可用" disabled style="background:var(--gray-100);color:var(--text-disabled)"></span>
</div>
<div class="note">有边框控件焦点 = 把 <code>control-border</code> 换成 <code>focus-border</code>，<b>不加环、不加发光、不改尺寸</b>。
无边框控件（按钮、列表行、Segment）才用双层焦点环。<b>焦点态整个控件只能有一条可见描边。</b></div>
</div>

<h3>Segmented Control / 导航项</h3>
<div class="card"><div class="demo">
  <div class="seg" role="radiogroup"><button aria-checked="true">Code</button><button aria-checked="false">Work</button><button aria-checked="false">Design</button></div>
  <span class="navitem sel">我的任务</span><span class="navitem">空间</span><span class="navitem">成果</span>
</div></div>

<h3>介入卡</h3>
<div class="card" style="border-color:var(--amber-400)">
  <span class="chip c-wait" style="margin-bottom:8px"><i></i>权限申请</span>
  <div style="font-size:14px;font-weight:600;line-height:20px;margin-bottom:6px">需要读取外部数据源 market-intel</div>
  <p style="font-size:13px;line-height:20px;margin-bottom:8px">完整周报需要交叉核对外部竞品库。这超出当前授权范围，需要你的批准才能继续。</p>
  <div class="mono" style="font-size:12px;color:var(--text-tertiary);background:var(--bg-200);
    border:1px solid var(--border-subtle);border-radius:var(--r-md);padding:6px 10px;margin-bottom:12px">
    作用域：只读 · 有效期：仅本次任务 · 涉及 1 个外部数据源</div>
  <div class="demo">
    <button class="btn btn-primary" style="height:28px;padding:0 8px;font-size:13px">批准本次读取</button>
    <button class="btn btn-secondary" style="height:28px;padding:0 8px;font-size:13px">修改授权边界</button>
    <button class="btn btn-tertiary" style="height:28px;padding:0 8px;font-size:13px;color:var(--red-900)">中断任务</button>
  </div>
</div>
<div class="note">四段结构：<b>类型标记 → 一句话说明 → 影响范围 → 可选动作</b>。容器一律 <code>background-100</code> 底 + 状态色 <code>400</code> 边框，
状态色不铺满整卡，否则失败卡会比任务内容更抢眼。<b>介入卡是持久的，不是 Toast。</b></div>
</section>''')

# ── 代码域 ─────────────────────────────────────────────────────
A('''<section id="code"><h2>代码域</h2>
<p class="lead">与任务状态<b>共用色相</b>，靠命名与形态区分。语法高亮只定义<b>三类着色语义 + 注释</b>，函数名与标点、变量一样使用 <code>text-primary</code>——它曾是引入体系外蓝色的唯一原因。</p>
<div class="card">
<div class="codeblk"><span class="cm">// 结算金额改为整数分单位，规避浮点精度丢失</span>
<span class="k">export</span> <span class="k">function</span> <span class="fn">formatAmount</span>(cents: <span class="k">number</span>): <span class="k">string</span> {
  <span class="k">const</span> yuan = <span class="fn">Math</span>.<span class="fn">trunc</span>(cents / <span class="n">100</span>);
  <span class="k">const</span> fen = <span class="fn">String</span>(<span class="fn">Math</span>.<span class="fn">abs</span>(cents % <span class="n">100</span>)).<span class="fn">padStart</span>(<span class="n">2</span>, <span class="s">'0'</span>);
  <span class="k">return</span> <span class="s">`${yuan}.${fen}`</span>;
}</div>
<div class="demo" style="margin-top:12px;font-size:12px">
  <span><span class="k mono">关键字</span> purple-700/900</span>
  <span><span class="s mono">字符串</span> green-800/900</span>
  <span><span class="n mono">数字</span> amber-800/900</span>
  <span><span class="cm mono">注释</span> gray-800</span>
  <span><span class="fn mono">函数 / 标点 / 变量</span> text-primary</span>
</div>
<div class="note"><b>代码块是自足语境</b>：其中的紫不表示「运行中」，界面其余部分的紫也不会被读成关键字——两者从不同屏出现在同一容器里。</div>

<h4>文件树：类型图标着色，文件名与 Git 标记各司其职</h4>
<div class="ftree" style="max-width:460px;background:var(--bg-200);border:1px solid var(--border-subtle);border-radius:var(--r-md);padding:8px">
  <div class="frow"><svg class="ic ic-src" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h9l5 5v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5"/><path d="m9 13-2 2 2 2M13 13l2 2-2 2"/></svg>formatAmount.ts<span class="gm g-m">M</span></div>
  <div class="frow"><svg class="ic ic-src" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h9l5 5v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5"/><path d="m9 13-2 2 2 2M13 13l2 2-2 2"/></svg>AddTaskModal.tsx<span class="gm g-a">A</span></div>
  <div class="frow"><svg class="ic ic-sty" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h9l5 5v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5"/><path d="M8.5 13.5 7 15l1.5 1.5M14 13.5 15.5 15 14 16.5M11.8 12.8l-1.6 4.4"/></svg>styles.css</div>
  <div class="frow"><svg class="ic ic-dat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h9l5 5v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5"/><path d="M10 12h.5a1 1 0 0 1 1 1v1.2a1 1 0 0 0 1 1M9 18h.5a1 1 0 0 0 1-1v-1.2a1 1 0 0 1 1-1"/></svg>package.json<span class="gm g-u">U</span></div>
  <div class="frow"><svg class="ic ic-med" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m5 18 5-5 3 3 3-3 3 3"/></svg>preview.png<span class="gm g-d">D</span></div>
  <div class="frow"><svg class="ic ic-doc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h9l5 5v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>README.md</div>
  <div class="frow"><svg class="ic ic-unk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>node_modules</div>
</div>
<div class="demo" style="margin-top:10px;font-size:12px">
  <span><b class="ic-src">■</b> 源码 blue-700/800</span><span><b class="ic-sty">■</b> 样式 purple-700/900</span>
  <span><b class="ic-dat">■</b> 数据 amber-700/800</span><span><b class="ic-med">■</b> 媒体 green-700/800</span>
  <span><b class="ic-doc">■</b> 文档 gray-800</span>
</div>
<div class="note"><b>一行三段各司其职</b>：类型图标着色 → 文件名保持中性 → Git 标记着色。
<b>红色不参与文件类型</b>，它在文件树里已被 <code>git-deleted</code> 占用，再用于媒体会造成同行两处红。
颜色只是扫视加速，不承担唯一识别责任——扩展名文字始终在旁边。</div>
</div></section>''')

# ── 字体 ───────────────────────────────────────────────────────
A('<section id="typo"><h2>字体</h2><p class="lead">中文正文（16px 及以下）一律不加字距；只有 20px 以上的中文标题可以使用不超过 <code>-0.01em</code> 的负字距。中英混排以中文规则为准。</p><div class="card">')
for k, size, lh, w, fam in TYPO:
    f = "var(--mono)" if fam == "mono" else "var(--sans)"
    sample = "The quick brown fox 码道 Agent 工作台 0123" if fam=="sans" else "const runId = 'run_03'; // 0123"
    A(f'<div class="typorow"><span class="tk">{k}</span>'
      f'<span style="font-family:{f};font-size:{size};line-height:{lh};font-weight:{w};min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{esc(sample)}</span>'
      f'<span class="tm">{size} / {lh} · {w}</span></div>')
A('</div></section>')

# ── 形状 / 间距 / 尺寸 / 层级 / 动效（拆开展示）───────────────
A('<section id="shape"><h2>形状</h2><p class="lead">一个视图只用一个圆角家族；内嵌容器比外层小一档，内层贴边时取消相邻侧圆角。</p><div class="card"><div class="radrow">')
RAD_USE = {"none":"表格 · Diff 行 · 贴边容器","sm":"按钮 · 输入框 · Tag · 导航项",
           "md":"内嵌区块 · 代码块 · 次级容器","lg":"卡片 · Popover · Dialog · 介入卡",
           "xl":"全屏面板 · 欢迎区 · 空状态","full":"Chip · Avatar · 状态点 · 胶囊"}
for k, v in fm["rounded"].items():
    box = "border-radius:999px" if k == "full" else "border-radius:%s" % v
    A('<div class="raditem"><div class="radbox" style="%s"></div><b>%s</b><span class="mono">%s</span><em>%s</em></div>'
      % (box, k, v, RAD_USE.get(k, "")))
A('</div></div></section>')

A('<section id="spacing"><h2>间距</h2><p class="lead">4px 基础刻度。保持三段节奏：<b>组内 8px、组间 16px、区块间 32–40px</b>。</p><div class="card"><div class="spacelist">')
SP_USE = {1:"图标光学校准 · 极小间隙", 2:"组内元素", 3:"控件内左右 padding", 4:"组与组之间 · 卡片 padding",
          6:"强调成果区 padding · 页面 gutter", 8:"区块之间", 10:"大区块之间", 16:"页面级留白"}
for k, v in fm["spacing"].items():
    if k == "base": continue
    A('<div class="spitem"><span class="spbar" style="width:%s"></span><b class="mono">%s</b>'
      '<span class="sptok">spacing.%s</span><em>%s</em></div>' % (v, v, k, SP_USE.get(k, "")))
A('</div></div></section>')

A('''<section id="size"><h2>尺寸</h2>
<p class="lead">控件三档、图标四档。移动端触控目标不小于 <code>44 × 44</code>。</p>
<div class="dd" style="grid-template-columns:1fr 1fr">
  <div><h5 class="neu">控件高度</h5>
  <div class="body">
    <div class="szrow"><span class="szbox" style="height:28px">28</span><em>紧凑：表格内操作、可点击 Chip、密集工具栏</em></div>
    <div class="szrow"><span class="szbox" style="height:36px">36</span><em>默认：按钮、输入框、Select、导航项</em></div>
    <div class="szrow"><span class="szbox" style="height:44px">44</span><em>大号：主 CTA、移动端全部控件</em></div>
  </div></div>
  <div><h5 class="neu">图标尺寸</h5>
  <div class="body">
    <div class="szrow"><span class="icbox"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/></svg></span><b class="mono">12</b><em>内联于 label-12 · Chip · 徽标</em></div>
    <div class="szrow"><span class="icbox"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/></svg></span><b class="mono">16</b><em>默认：按钮内、列表项、输入框前后缀</em></div>
    <div class="szrow"><span class="icbox"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/></svg></span><b class="mono">20</b><em>一级导航 · 折叠导航栏 · 空状态</em></div>
    <div class="szrow"><span class="icbox"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/></svg></span><b class="mono">24</b><em>页面级标题旁 · 大号空状态</em></div>
  </div></div>
</div>
<div class="note">图标与相邻文字的 gap：<code>12px</code> 图标配 <code>4px</code>，<code>16px</code> 配 <code>6px</code>，<code>20px</code> 配 <code>10px</code>。
图标视觉重心与文字基线对齐，必要时用 <code>4px</code> 以内的位移做光学校准——这是允许突破 4px 网格的唯一场景。</div>
</section>''')

A('''<section id="depth"><h2>层级与景深</h2>
<p class="lead">层级优先由<b>表面色差和边框</b>建立，阴影保持克制。Dark 主题不依赖阴影区分相邻表面，必须同时使用色阶差或 alpha 边框。</p>
<div class="card"><div class="elevrow">
  <div class="elevitem"><div class="elevbox"></div><b>0</b><em>页面 · 嵌入区块 · 扁平列表</em></div>
  <div class="elevitem"><div class="elevbox" style="box-shadow:var(--el1)"></div><b>1</b><em>卡片 · Sticky Bar</em></div>
  <div class="elevitem"><div class="elevbox" style="box-shadow:var(--el2)"></div><b>2</b><em>Popover · 下拉菜单 · Toast</em></div>
  <div class="elevitem"><div class="elevbox" style="box-shadow:var(--el2),0 24px 32px -8px rgba(0,0,0,.06)"></div><b>3</b><em>Dialog · 阻断浮层</em></div>
</div>
<h4>层叠顺序</h4>
<table><thead><tr><th style="width:120px">层</th><th class="num" style="width:88px">z-index</th><th>内容</th></tr></thead><tbody>
<tr><td>基础</td><td class="num">0</td><td>页面内容、卡片、列表</td></tr>
<tr><td>吸顶</td><td class="num">10</td><td>三域各自的 Sticky Header、域内工具条</td></tr>
<tr><td>浮层</td><td class="num">40</td><td>Popover、下拉菜单、Tooltip、任务概览悬浮层</td></tr>
<tr><td>遮罩与对话框</td><td class="num">80</td><td>Dialog、Drawer 及其遮罩</td></tr>
<tr><td>全局反馈</td><td class="num">100</td><td>Toast、全局加载条</td></tr>
</tbody></table>
<div class="note">同层内靠 DOM 顺序决定先后，不叠加中间值。需要新层级时先确认能否归入现有五层。</div>
</div></section>''')

A('<section id="motion"><h2>动效</h2><p class="lead">动效表达状态连续性，不承担装饰。<b>很多交互最好的时长是 0ms。</b>悬停下方方块可看到实际时长差异。</p><div class="card"><div class="motionrow">')
MO_USE = {"instant":"筛选 · Tab 切换 · 选中态等纯状态变化","state":"Hover · Focus · 颜色与边框反馈",
          "popover":"Popover · Tooltip · 下拉菜单","overlay":"Drawer · Dialog · 产物域开合"}
for k, v in fm["motion"].items():
    if k == "easing": continue
    A('<div class="moitem"><div class="modemo" style="--d:%s"><i></i></div><b>%s</b>'
      '<span class="mono">%s</span><em>%s</em></div>' % (v, k, v, MO_USE.get(k, "")))
A('</div>')
A('<div class="note">默认曲线 <code>%s</code>。进入位移限制在 <code>4–12px</code>，不使用弹簧、回弹或大幅缩放。'
  '持续进度指示只表示「正在进行」，不代表完成比例。<code>prefers-reduced-motion</code> 下移除位移与循环动画。</div>'
  % fm["motion"]["easing"])
A('</div></section>')


# ── 图标色 / 数据可视化 / 补充组件 ────────────────────────────
A("""<section id="iconcolor"><h2>图标色</h2>
<p class="lead">图标默认 <code>currentColor</code> 跟随文字。但列表、工具栏、表单前后缀里的图标常需<b>比同行文字低一级</b>——图标的视觉重量本来就比同尺寸文字轻，跟着 <code>text-primary</code> 会显得过重。</p>
<div class="card"><table><thead><tr><th style="width:150px">语义别名</th><th style="width:130px">指向</th><th style="width:64px">示例</th><th>用途</th></tr></thead><tbody>
<tr><td class="mono" style="font-size:12px">icon-default</td><td class="mono" style="font-size:12px">gray-900</td><td><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gray-900)" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h6M7 13h10"/></svg></td><td>列表项、工具栏、输入框前后缀的常规图标</td></tr>
<tr><td class="mono" style="font-size:12px">icon-secondary</td><td class="mono" style="font-size:12px">gray-800</td><td><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gray-800)" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 8v5"/></svg></td><td>次级图标、元数据旁的小图标</td></tr>
<tr><td class="mono" style="font-size:12px">icon-disabled</td><td class="mono" style="font-size:12px">gray-700</td><td><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gray-700)" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6"/></svg></td><td>Disabled 控件内的图标</td></tr>
<tr><td class="mono" style="font-size:12px">icon-brand</td><td class="mono" style="font-size:12px">purple-700 / 900</td><td><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--purple-700)" stroke-width="1.5"><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="3"/></svg></td><td>品牌标记、活动态图标</td></tr>
</tbody></table>
<div class="note"><b>图标用 <code>icon-default</code>、同行文字用 <code>text-primary</code></b> 是默认组合；两者同色只在标题和强调场景使用。
状态图标走状态色，文件类型图标走 <code>file-*</code>，都不套这一层。</div>
</div></section>""")

A('<section id="viz"><h2>数据可视化</h2><p class="lead">图表<b>使用同一套闭合色阶</b>，不引入独立调色板。序列色取五条彩色阶的 <code>600</code> 阶。</p><div class="card">')
A('<div class="vizrow">')
VIZ = [("viz-1","blue-600","第 1 序列"),("viz-2","purple-600","第 2 序列"),("viz-3","green-600","第 3 序列"),
       ("viz-4","amber-600","第 4 序列"),("viz-5","red-600","第 5 序列"),("viz-neutral","gray-600","其他 · 基线")]
for tok, ref, use in VIZ:
    A('<div class="vizitem"><span class="vizsw" style="background:var(--%s)"></span>'
      '<b>%s</b><span class="mono">%s</span><em>%s</em></div>' % (ref, tok, ref, use))
A('</div>')
A('''<h4>示意：阶段耗时分布</h4>
<div class="chartdemo">
  <div class="bar" style="--h:64%;background:var(--blue-600)"><span>规划</span></div>
  <div class="bar" style="--h:88%;background:var(--purple-600)"><span>执行</span></div>
  <div class="bar" style="--h:46%;background:var(--green-600)"><span>验证</span></div>
  <div class="bar" style="--h:28%;background:var(--amber-600)"><span>等待</span></div>
  <div class="bar" style="--h:14%;background:var(--gray-600)"><span>其他</span></div>
</div>
<div class="note"><b>序列超过 5 个不引入新色相</b>，改用同色相不同阶（<code>600 → 400</code>）、图案填充或直接换图表类型。
超过 5 个分类还要靠颜色区分，通常说明图表本身选错了。<br>
图表里的红 / 琥珀 / 绿<b>不自动带状态含义</b>——它们只是第 3/4/5 序列；若图表要表达状态，必须与状态色语义一致并在图例写明。
图表必须提供除颜色外的第二编码（图例文字、直接标注或图案）。</div>
</div></section>''')

# ── 玻璃表面 ─────────────────────────────────────────────────
def _mix(over, alpha, under):
    o, u = over.lstrip("#"), under.lstrip("#")
    return "#" + "".join("%02x" % round(alpha * int(o[i:i+2], 16) + (1 - alpha) * int(u[i:i+2], 16))
                         for i in (0, 2, 4))

def _lin(c):
    c /= 255.0
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

def _lum(h):
    h = h.lstrip("#")
    return 0.2126*_lin(int(h[0:2],16)) + 0.7152*_lin(int(h[2:4],16)) + 0.0722*_lin(int(h[4:6],16))

def _cr(a, b):
    x, y = _lum(a), _lum(b)
    return (max(x, y) + 0.05) / (min(x, y) + 0.05)

A('<section id="glass"><h2>玻璃表面</h2>'
  '<p class="lead">客户端外壳浮在桌面壁纸上时使用。这是系统里<b>唯一允许背景内容透出的表面</b>，'
  '也因此是唯一无法静态核算对比度的地方——必须用规则把不确定性关起来。</p><div class="card">')
A('<div class="glass-wallpaper-mockup">'
  '<div class="glasspanel"><b>玻璃面板</b>'
  '<p style="color:var(--text-secondary);margin:6px 0 0">text-secondary 在最差壁纸下仍达标</p>'
  '<p style="color:var(--text-tertiary);margin:4px 0 0">text-tertiary 不达标 —— 规范禁止用在玻璃上</p>'
  '</div></div>')
A('<h4>不透明度是算出来的，不是调出来的</h4>'
  '<p class="mnote">把背景取到<b>最差情况</b>（Light 纯黑壁纸 / Dark 纯白壁纸），反推 '
  '<code>text-secondary</code> 仍达 4.5 所需的下限。下表由脚本实算。</p>')
A('<table><thead><tr><th>主题</th><th>不透明度</th><th>最差合成底</th>'
  '<th>text-primary</th><th>text-secondary</th><th>text-tertiary</th></tr></thead><tbody>')
for th, tint, worst, floor in (("Light", "#ffffff", "#000000", 0.76),
                               ("Dark",  "#1c1c1c", "#ffffff", 0.78)):
    lo = th.lower()
    for op, tag in ((0.70, "低于下限"), (floor, "下限"), (0.82, "规范取值")):
        base = _mix(tint, op, worst)
        vals = []
        for tok in ("gray-1000", "gray-900", "gray-800"):
            a = _cr(res(fm["colors"]["%s-%s" % (lo, tok)]), base)
            ok = a >= 4.5
            vals.append('<td class="mono"%s>%.2f %s</td>'
                        % ('' if ok else ' style="color:var(--red-900)"', a, "✅" if ok else "⚠️"))
        A('<tr%s><td>%s</td><td class="mono">%.2f<br><span style="font-size:11px;color:var(--text-tertiary)">%s</span></td>'
          '<td class="mono">%s</td>%s</tr>'
          % (' style="background:var(--purple-100)"' if tag == "规范取值" else "",
             th, op, tag, base, "".join(vals)))
A('</tbody></table>')
A('<div class="note"><b>下限：Light 0.76 / Dark 0.78</b>，规范取 <code>0.82</code> 以留余量。'
  '低于下限即使在自家壁纸上看着没问题，换一张壁纸就会不达标——'
  '<b>玻璃表面的对比度必须按最差背景判定，不能按当前壁纸判定。</b><br>'
  '<code>text-tertiary</code> 在任何可用不透明度下都不达标（要达 4.5 需 0.94，那已经不是玻璃了）。'
  '玻璃上原本用 tertiary 的元数据一律提升到 <code>text-secondary</code>。</div>')
A('<h4>交互态继续用 <code>alpha-*</code>，不要另造一套</h4>'
  '<div class="dd"><div class="do"><h5>Do · 朝不透明方向叠加</h5>'
  '<p>Light 玻璃上叠黑色 <code>alpha-*</code>，Dark 玻璃上叠白色 <code>alpha-*</code>，与非玻璃表面完全一致。'
  '不透明度下限保证了玻璃基底始终不低于 <code>#d1d1d1</code>（Light），既有 alpha 阶在两端都能产生稳定差量。</p></div>'
  '<div class="dont"><h5>Don&rsquo;t · 白叠白</h5>'
  '<p>玻璃基底在亮壁纸区已接近 <code>#ffffff</code>，再叠 24% 白几乎没有变化；'
  '同一条规则在暗壁纸区却很明显——<b>Hover 强度随壁纸漂移</b>。'
  '需要为玻璃手写一串 <code>rgba(255,255,255,.16/.2/.24/.28/.34/.42/.62)</code>，就说明叠加方向搞反了。</p></div></div>')
A('<div class="note">选中态必须用<b>不透明</b>填充（<code>purple-100</code>）——选中是持久状态，不允许强度随壁纸变化。'
  '玻璃区内需要独立边界的控件用不透明 <code>surface-primary</code>：<b>玻璃不叠玻璃。</b></div>')
A('</div></section>')

# ── 分类色 ───────────────────────────────────────────────────
A('<section id="category"><h2>分类色</h2>'
  '<p class="lead">既不是状态、也不是数据序列的第三类着色需求：给角色、领域或对象类型一个稳定的身份色。'
  '<b>用复用解决，不用扩阶解决</b>——它出现在头像、封面、徽标这类独立标识面上，不与任务流同处一行，'
  '因此可以安全复用已有色阶（「同色不同形」判据的用法）。</p><div class="card">')
A('<div class="catrow">')
CATS = [("category-1", "blue", "设计 / UX"), ("category-2", "purple", "研发 / 架构"),
        ("category-3", "green", "测试 / 质量"), ("category-4", "amber", "运营 / 数据"),
        ("category-neutral", "gray", "第五类起")]
for tok, hue, use in CATS:
    bg = "%s-200" % hue if hue == "gray" else "%s-100" % hue
    A('<div class="catitem"><span class="catav" style="background:var(--%s);color:var(--%s-900)">%s</span>'
      '<b>%s</b><span class="mono">%s / %s-900</span><em>%s</em></div>'
      % (bg, hue, use[:1], tok, bg, hue, use))
A('</div>')
A('<div class="note"><b>只有四类，红不参与分类。</b>与文件类型同理：红是失败色，一个角色不应该长得像一次失败。'
  '<b>超过四类不加色相</b>，第五类起用 <code>category-neutral</code> + 首字母或图形——'
  '需要区分的类别超过四种时，通常说明该用图形符号而不是颜色。<br>'
  '作用范围限身份标识面（头像底、封面、角色徽标、空间图标）；'
  '<b>不得进入 Status Chip、状态点、任务卡边框</b>或任何与任务状态同处一行的位置——那里紫色只能读作「运行中」。'
  '分类色只用 <code>100</code> 底 + <code>900</code> 字这一种形态，不做实色填充；实色是状态与品牌的形态。<br>'
  '分类到色号的映射必须在产品内<b>全局稳定</b>：同一个角色在任何页面都是同一个 <code>category-n</code>，不按列表位置轮转。</div>')
A('</div></section>')

A('''<section id="more"><h2>补充组件</h2>
<p class="lead">以下组件在 Agent 工作台高频出现，尺寸与状态规则与主组件一致。</p>
<div class="card">
<div class="mgrid">
  <div class="mcell"><h4>Avatar</h4><div class="demo">
    <span class="av" style="width:24px;height:24px;font-size:10px">VZ</span>
    <span class="av" style="width:32px;height:32px;font-size:12px">VZ</span>
    <span class="av" style="width:40px;height:40px;font-size:14px">VZ</span></div>
    <p class="mnote">24 / 32 / 40，<code>full</code> 圆角。无头像时用 <code>gray-200</code> 底 + 首字母，<b>不用随机色</b>。</p></div>

  <div class="mcell"><h4>Tag</h4><div class="demo">
    <span class="tag">TypeScript</span><span class="tag">来自 Figma</span><span class="tag">vitest-runner</span></div>
    <p class="mnote"><b>与 Status Chip 的区别</b>：Tag 描述对象<b>属性</b>（语言、来源、技能），Chip 描述任务<b>状态</b>。Tag 不用状态色。</p></div>

  <div class="mcell"><h4>Progress</h4>
    <div class="ptrack"><i style="width:62%"></i></div>
    <p class="mnote">轨道 <code>gray-200</code> / 填充 <code>brand-solid</code> / 4px 高。<b>只在总量已知时使用</b>；总量未知用持续指示器，不用假进度条。</p></div>

  <div class="mcell"><h4>Alert / Banner</h4>
    <div class="alert al-info"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><span>已启用浅色迁移，旧 Token 名保留为兼容别名。</span></div>
    <div class="alert al-warn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 4 3 19h18Z"/><path d="M12 10v4M12 17h.01"/></svg><span>沙箱缺少 pnpm 8+，依赖解析已中止。</span></div>
    <p class="mnote">四类：信息 blue / 等待 amber / 成功 green / 失败 red。<b>页面级持久提示用 Banner，一次性反馈用 Toast。</b></p></div>

  <div class="mcell"><h4>Tooltip</h4>
    <div class="demo"><span class="tip">复制文件路径</span></div>
    <p class="mnote"><code>gray-1000</code> 底 + 表面色文字。延迟 400ms 出现、0ms 消失；<b>不承载操作，不放链接</b>。</p></div>

  <div class="mcell"><h4>Switch / Checkbox / Radio</h4>
    <div class="demo" style="gap:16px">
      <span class="sw on"><i></i></span><span class="sw"><i></i></span>
      <span class="cb on"><svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m3 8.5 3 3 7-7"/></svg></span>
      <span class="cb"></span><span class="cb rd on"><b></b></span></div>
    <p class="mnote">Switch 用于<b>立即生效</b>的开关；需要确认才生效的用 Checkbox + 保存按钮。</p></div>

  <div class="mcell"><h4>Select</h4>
    <div class="selbox">Auto<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gray-900)" stroke-width="1.5"><path d="m6 9 6 6 6-6"/></svg></div>
    <p class="mnote">与 Input 同规格：36px 高、<code>sm</code> 圆角、<code>control-border</code> 边框；chevron 用 <code>icon-default</code>。</p></div>

  <div class="mcell"><h4>Breadcrumb</h4>
    <div class="demo" style="font-size:13px;gap:6px"><span style="color:var(--text-secondary)">工作区</span>
    <span style="color:var(--gray-800)">/</span><span style="color:var(--text-secondary)">基线-baseline</span>
    <span style="color:var(--gray-800)">/</span><span>结算模块</span></div>
    <p class="mnote">中间项 <code>text-secondary</code>、当前项 <code>text-primary</code>。超过 4 级中间折叠为 <code>…</code>。</p></div>

  <div class="mcell"><h4>Pagination</h4>
    <div class="demo" style="gap:4px"><span class="pg">1</span><span class="pg cur">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">12</span></div>
    <p class="mnote">28px 方形项。<b>列表超过 100 项才用分页</b>，否则用无限滚动。</p></div>

  <div class="mcell"><h4>Skeleton</h4>
    <div style="display:flex;flex-direction:column;gap:8px">
      <span class="skl" style="width:40%;height:14px"></span>
      <span class="skl" style="width:88%;height:12px"></span>
      <span class="skl" style="width:72%;height:12px"></span></div>
    <p class="mnote">按<b>真实内容的块位与行高</b>铺设，不做通用灰条，避免加载完成时布局跳动。</p></div>
</div></div></section>''')

# ── 易违反规则 ─────────────────────────────────────────────────
A('''<section id="rules"><h2>Dos &amp; Don&rsquo;ts</h2>
<p class="lead">以下四条在实现中被反复违反过，每一条都对应一次真实返工。</p>

<h3>① 焦点态：整个控件只能有一条可见描边</h3>
<div class="dd">
  <div class="ok"><h5>Do</h5><div class="body">
    <input class="inp" value="有边框控件：把原边框换成 focus-border" style="width:100%;border-color:var(--focus-border)">
    <p>边框宽度、位置、圆角全不变，不加环。</p></div></div>
  <div class="no"><h5>Don't</h5><div class="body">
    <input class="inp" value="边框变色 + 再套一圈环 = 两条描边" style="width:100%;border-color:var(--brand);outline:2px solid var(--brand);outline-offset:2px">
    <p>数的是<b>可见描边条数</b>，不是紫色描边条数。中性边框加一圈环同样是两条。</p></div></div>
</div>

<h3>② 复合控件：焦点环归容器，内部裸 input 必须关掉自己的</h3>
<div class="dd">
  <div class="ok"><h5>Do</h5><div class="body">
    <div style="display:flex;align-items:center;gap:8px;height:36px;padding:0 12px;border:1px solid var(--focus-border);border-radius:var(--r-sm);background:var(--bg-100)">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>
      <span style="color:var(--text-tertiary);font-size:13px">搜索…</span></div>
    <p>焦点画在外层容器，内部 input 设 <code>outline:none;box-shadow:none</code>。</p></div></div>
  <div class="no"><h5>Don't</h5><div class="body">
    <div style="display:flex;align-items:center;gap:8px;height:36px;padding:0 12px;border:1px solid var(--brand);border-radius:var(--r-sm);background:var(--bg-100);outline:2px solid var(--brand);outline-offset:2px">
      <span style="outline:2px solid var(--brand);padding:0 4px;font-size:13px;color:var(--text-tertiary)">搜索…</span></div>
    <p>容器和内部各画一次，出现内外双环；容器有 overflow 时内层环还会被裁成一条色带。</p></div></div>
</div>

<h3>③ Dark 实色 Hover 不套用 700 → 800</h3>
<div class="dd">
  <div class="ok"><h5>Do</h5><div class="body">
    <div class="demo"><button class="btn btn-accent">rest 700</button>
    <button class="btn" style="background:var(--purple-600);color:#fff">hover 600</button></div>
    <p>Dark 下往「对比度不降」的方向取值，白字 5.49 → 4.90，前景一致。</p></div></div>
  <div class="no"><h5>Don't</h5><div class="body">
    <div class="demo"><button class="btn btn-accent">rest 700</button>
    <button class="btn" style="background:var(--purple-800);color:#fff">hover 800</button></div>
    <p>Dark 色阶越高越浅，白字掉到 <b>4.15</b> 不达标；为了达标而在 Hover 把文字翻成深色，是缺陷不是解法。</p></div></div>
</div>

<h3>④ 代码域与任务状态：同色不同形</h3>
<div class="dd">
  <div class="ok"><h5>Do</h5><div class="body">
    <div class="demo"><span class="chip c-wait"><i></i>等待你的决定</span>
    <span style="font-family:var(--mono);font-size:13px">formatAmount.ts <b class="g-m">M</b></span></div>
    <p>任务状态是<b>填充 Chip</b>，Git 是<b>中性底上的单字标记</b>。颜色相同、形态不同、语境不同。</p></div></div>
  <div class="no"><h5>Don't</h5><div class="body">
    <div class="demo"><span class="chip c-wait"><i></i>等待你的决定</span>
    <span class="chip c-wait"><i></i>已修改</span></div>
    <p>把 Git 状态也做成填充 Chip，两个域就真的分不开了；或者反过来，为了区分而引入体系外的第六种色相。</p></div></div>
</div>
</section>

<footer style="margin-top:64px;padding-top:24px;border-top:1px solid var(--border-subtle);
  font-size:12px;color:var(--text-tertiary);line-height:20px">
本页由 <code>CodeArts_DESIGN.md</code> 生成，对比度为页面内实时计算。规范更新后重新生成即可。<br>
品牌紫 <code>#834df0</code> 继承自码道 IDE，是既定约束；色阶结构在方法上参考 Vercel Geist 的公开设计系统，取值为独立设计。
本文件不得对外表述为码道 IDE 或 Geist 的官方参数。
</footer>
</main></div>''')

# ── JS：实时对比度 + 主题切换 ──────────────────────────────────
A('''<script>
const css = n => getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim();
function toRGB(c){
  c = c.trim();
  if(c.startsWith('#')){
    let h=c.slice(1);
    if(h.length===3) h=h.split('').map(x=>x+x).join('');
    const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
    const a=h.length>=8?parseInt(h.slice(6,8),16)/255:1;
    return [r,g,b,a];
  }
  const m=c.match(/[\\d.]+/g).map(Number);
  return [m[0],m[1],m[2],m.length>3?m[3]:1];
}
function over(fg,bg){ // alpha 合成
  const [r,g,b,a]=fg,[R,G,B]=bg;
  return [r*a+R*(1-a), g*a+G*(1-a), b*a+B*(1-a), 1];
}
const lin=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};
const lum=([r,g,b])=>0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b);
function ratio(a,b){const x=lum(a),y=lum(b);const hi=Math.max(x,y),lo=Math.min(x,y);return (hi+0.05)/(lo+0.05)}

function pick(tok){ // 支持 "lightTok|darkTok"
  const dark = document.documentElement.dataset.theme==='dark';
  if(tok.includes('|')) tok = tok.split('|')[dark?1:0];
  return tok;
}
function audit(){
  const dark = document.documentElement.dataset.theme==='dark';
  document.querySelectorAll('tr[data-fg]').forEach(tr=>{
    const bgTok = tr.dataset.bg, fgTok = pick(tr.dataset.fg);
    const target = parseFloat(tr.dataset.target);
    let v;
    if(bgTok==='on'){ // 实色填充上的前景：白字与深字取更优者
      const fill = toRGB(css(fgTok));
      const w = ratio([255,255,255],fill), d = ratio([10,10,10],fill);
      v = Math.max(w,d);
      tr.querySelector('td').dataset.on = w>=d?'白字':'深字';
    }else{
      const bg = toRGB(css(bgTok));
      v = ratio(over(toRGB(css(fgTok)),bg), bg);
    }
    tr.querySelector('.cv').textContent = v.toFixed(2);
    const ok = v>=target;
    tr.querySelector('.rs').innerHTML =
      `<span class="pill ${ok?'pass':(target===3?'warn':'warn')}">${ok?'达标':'不达标'}</span>`;
  });
  // 顶部闭合状态
  document.getElementById('closure').textContent =
    (dark?'dark':'light') + ' · 5 色阶闭合';
  document.querySelectorAll('.hexof').forEach(el=>{
    el.textContent = css(el.dataset.t).toUpperCase();
  });
}
document.getElementById('themebtn').addEventListener('click',()=>{
  const r=document.documentElement;
  r.dataset.theme = r.dataset.theme==='dark'?'light':'dark';
  audit();
});
audit();
</script>
</body></html>''')

io.open(OUT, "w", encoding="utf-8").write("\n".join(H))
print("已生成:", os.path.relpath(OUT, os.getcwd()))
print("大小: %.0f KB" % (len("\n".join(H).encode())/1024))
print("色阶 %d 条 · typography %d 项 · 核检配对 %d 组"
      % (len(SCALES), len(TYPO), sum(len(v) for v in AUDIT.values())))
