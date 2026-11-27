const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ── 产品与页面 ─────────────────────────── */
const names={client:'码道客户端',ide:'码道 IDE'};
const bundles={client:'CodeArts.app',ide:'CodeArts Agent.app'};
const versions={client:'0.2.3',ide:'26.11.300'};
const packages={client:'CodeArts-0.2.3-arm64.zip',ide:'codearts-agent-26.11.300.zip'};
const BASE=[['compare','两端对照'],['colors','颜色'],['typography','字体'],['spacing','间距与尺寸'],['radius','圆角'],['shadows','阴影'],['motion','动效'],['icons','图标'],['tokens','全部变量']];
const FOUNDATIONS={client:BASE,ide:BASE.slice(0,2).concat([['syntax','语法着色']],BASE.slice(2))};
const CHECKS=[['screens','实屏对照'],['patterns','整窗样张'],['sources','来源与口径']];
const ALIASES={styles:'colors'};
let product='client',page='overview',index=null,mode='light',compCat='',compSub='';
const isClient=()=>product==='client';
const entries=()=>LIB.components[product];
const screensOf=p=>SCREENS.filter(s=>s.prod===(p||product));
const link=(path,label,cls='')=>'<a class="'+cls+'" href="#'+product+'/'+path+'">'+label+'</a>';
const sectionName=k=>(FOUNDATIONS[product].concat(CHECKS).find(([id])=>id===k)||[k,k==='components'?'组件':'概览'])[1];

/* 供实屏对照 / 整窗样张模块调用的页头 */
function heading(t,n,chips=''){return '<header class="pagehead"><h1>'+t+'</h1>'+(n?'<p class="lead">'+n+'</p>':'')+(chips?'<div class="chips">'+chips+'</div>':'')+'</header>'}
const chip=(t,cls='')=>'<span class="chip '+cls+'">'+t+'</span>';
const section=(title,body,aside='',note='')=>'<section class="section"><div class="sechead"><h2>'+title+'</h2>'+(aside?'<span class="aside">'+aside+'</span>':'')+'</div>'+(note?'<p class="secnote">'+note+'</p>':'')+body+'</section>';

/* ── 取值：从安装包抽取的原始声明按层叠解析 ── */
const envCache={};
function tokenEnv(m,accent=''){
 const k=m+accent;if(envCache[k])return envCache[k];
 const T=LIB.tokens;const e={...T[':root']};if(m==='dark')Object.assign(e,T['[data-theme=dark]']);
 if(accent){Object.assign(e,T['[data-accent='+accent+']']||{});if(m==='dark')Object.assign(e,T['[data-theme=dark][data-accent='+accent+']']||{})}
 return envCache[k]=e;
}
function resolve(e,v,d=0){if(v==null)return null;if(d>24)return v;return String(v).replace(/var\((--[\w-]+)(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g,(m,k,f)=>k in e?resolve(e,e[k],d+1):(f!=null?resolve(e,f.trim(),d+1):m))}
const tv=(m,key,accent)=>{const e=tokenEnv(m,accent);return key in e?resolve(e,e[key]):null};
const iv=(m,key)=>LIB.themes[m].colors[key]??null;
const val=(m,key)=>isClient()?tv(m,key):iv(m,key);
function value(key){return val(mode,key)||'未显式定义'}
function getTokens(){return isClient()?tokenEnv(mode):LIB.themes[mode].colors}
const isColor=v=>v&&(CSS.supports('color',v));
const stage=i=>'<codearts-component product="'+product+'" theme="'+mode+'" name="'+esc(entries()[i].name)+'"></codearts-component>';

/* ── 行列表 ─────────────────────────────── */
function valCell(v,swatch){if(v==null)return '<span class="na">未定义</span>';return '<span>'+(swatch&&isColor(v)?'<i style="background:'+esc(v)+'"></i>':'')+esc(v)+'</span>'}
function colorRow(key,label,usage){
 const l=val('light',key),d=val('dark',key);if(l==null&&d==null)return '';
 const cur=val(mode,key)||'transparent';
 const text=/text|foreground|link|Foreground|on-soft/.test(key)&&!/background|Background/.test(key);
 const spec=text?'<span class="aa" style="color:'+esc(cur)+'">Aa</span>':'<span class="swatch" style="--c:'+esc(cur)+'"></span>';
 return '<div class="row"><div class="spec">'+spec+'</div><div class="meta"><b>'+label+'</b><code>'+esc(key)+'</code>'+(usage?'<small>'+usage+'</small>':'')+'</div><div class="vals">'+valCell(l,1)+valCell(d,1)+'</div></div>';
}
const rows=(body,head=['浅色','深色'],style='')=>body?'<div class="rows" style="'+style+'"><div class="colhead'+(head.length===1?' one':'')+'"><span></span><span></span><span>'+head.map(h=>'<span>'+h+'</span>').join('')+'</span></div>'+body+'</div>':'';
function plainRow(spec,label,key,usage,values,cls=''){return '<div class="row '+cls+'"><div class="spec">'+spec+'</div><div class="meta"><b>'+label+'</b>'+(key?'<code>'+esc(key)+'</code>':'')+(usage?'<small>'+usage+'</small>':'')+'</div><div class="vals'+(values.length===1?' one':'')+'">'+values.map(v=>valCell(v)).join('')+'</div></div>'}

/* ── 图标 / 全部变量（可检索列表） ───────── */
function browse(kind){
 const icon=kind==='icons';
 const all=icon?Object.entries(LIB.icons[product]):allTokens();
 const glyphs=icon?new Set(all.map(([,v])=>isClient()?v:[].concat(v.fontCharacter||[]).join('+'))).size:0;
 const intro=icon?heading('图标',isClient()?'devui-icomoon 字体中的名称与码位。':'产品图标主题中的名称；多个名称可能指向同一字形。',chip(all.length+' 个名称')+chip(glyphs+' 个字形')+chip(isClient()?'devui-icomoon-BHLqMzSu.woff':'product-icon.json · IDE-ICONS.woff')):
  heading('全部变量',isClient()?'从 index-gSrgBPdy.css 抽取的 --md-* 与 --devui-* 声明，按层叠解析。':'CodeArts Light / Dark 的全部 colors 键。',chip(all.length+' 个')+(isClient()?chip('未收录 TinyVue --tv-*','warn'):'')+chip('值为浅色 / 深色解析结果'));
 $('#main').innerHTML=intro+'<div class="search"><input id="query" aria-label="搜索" placeholder="'+(icon?'搜索名称，如 search':'搜索键名或值')+'"><span id="total"></span></div><div id="results"></div><div class="pagebuttons"><button id="prev">上一页</button><span id="range"></span><button id="next">下一页</button></div>';
 let offset=0;const limit=icon?96:60;
 function update(){
  const q=$('#query').value.trim().toLowerCase();
  const hits=all.filter(([k,v])=>(k+' '+(icon?'':v.join(' '))).toLowerCase().includes(q)),shown=hits.slice(offset,offset+limit);
  $('#total').textContent=hits.length+' 项';
  $('#results').innerHTML=icon?'<div class="icongrid">'+shown.map(([k,v])=>{const chars=isClient()?[v]:[].concat(v.fontCharacter||[]),colors=v.fontColor||[];const cp=chars.map(c=>String(c).replace(/[^0-9a-f]/gi,''));return '<div class="ico" title="'+esc(k)+'"><span class="glyph" style="font-family:'+product+'Icons">'+cp.map((c,i)=>'<i style="color:'+esc([].concat(colors)[i]||'inherit')+'">&#x'+c+';</i>').join('')+'</span><code>'+esc(k)+'</code><small>U+'+cp.join('+').toUpperCase()+'</small></div>'}).join('')+'</div>'
   :rows(shown.map(([k,[l,d]])=>'<div class="row"><div class="spec">'+(isColor(mode==='dark'?d:l)?'<span class="swatch" style="--c:'+esc(mode==='dark'?d:l)+'"></span>':'')+'</div><div class="meta"><code style="color:var(--ink)">'+esc(k)+'</code></div><div class="vals">'+valCell(l,1)+valCell(d,1)+'</div></div>').join(''));
  if(!shown.length)$('#results').innerHTML='<p class="tag">无匹配结果</p>';
  $('#range').textContent=hits.length?(offset+1)+'–'+(offset+shown.length):'0';$('#prev').disabled=offset===0;$('#next').disabled=offset+limit>=hits.length;
 }
 $('#query').oninput=()=>{offset=0;update()};$('#prev').onclick=()=>{offset-=limit;update();scrollTo(0,0)};$('#next').onclick=()=>{offset+=limit;update();scrollTo(0,0)};update();
}
function allTokens(){
 if(!isClient()){const L=LIB.themes.light.colors,D=LIB.themes.dark.colors;return [...new Set([...Object.keys(L),...Object.keys(D)])].sort().map(k=>[k,[L[k]??null,D[k]??null]])}
 const keys=[...new Set([...Object.keys(LIB.tokens[':root']),...Object.keys(LIB.tokens['[data-theme=dark]'])])];
 return keys.map(k=>[k,[tv('light',k),tv('dark',k)]]);
}

/* ── 概览 ─────────────────────────────── */
function overview(){
 const T=isClient()?tokenEnv(mode):null;
 const vis={
  colors:'<div class="dots">'+(isClient()?['--md-brand-solid','--md-text-primary','--md-completed-solid','--md-waiting-solid','--md-failed-solid','--md-link']:['button.background','foreground','editorError.foreground','editorWarning.foreground','editor.selectionBackground','activityBarBadge.background']).map(k=>'<i style="background:'+esc(val(mode,k))+'"></i>').join('')+'</div>',
  syntax:'<code style="font-size:13px">'+['keyword','string','number'].map((t,i)=>'<span style="color:'+esc((LIB.themes[mode].tokenColors.find(x=>[].concat(x.scope||'').join(' ').includes(t))||{settings:{}}).settings.foreground||'inherit')+'">'+['const','"码道"','42'][i]+'</span>').join(' ')+'</code>',
  typography:'<span style="font-size:32px;font-weight:600;letter-spacing:-.02em">Aa <span style="font-size:20px;color:var(--muted)">码道</span></span>',
  spacing:'<div style="display:flex;align-items:flex-end;gap:6px">'+[4,8,12,16,24].map(n=>'<i class="bar" style="width:'+n+'px;height:'+(n+8)+'px"></i>').join('')+'</div>',
  radius:'<div style="display:flex;gap:8px">'+[6,12,24].map(r=>'<i class="radius" style="border-radius:'+r+'px;width:40px;height:32px"></i>').join('')+'</div>',
  shadows:'<span class="shadow" style="width:70px;height:40px;box-shadow:'+esc(isClient()?tv(mode,'--md-elevation-3'):SCAN['ide-agent'].shadow.top[1][0])+'"></span>',
  compare:'<span class="pair"><i style="background:'+esc(tv(mode,'--md-brand-solid'))+'"></i><b>vs</b><i style="background:'+esc(iv(mode,'button.background'))+'"></i></span>',
  motion:curveSVG(isClient()?tv('light','--md-motion-easing'):SCAN['ide-agent'].easing.top[0][0]).replace('class="curve"','class="curve" style="width:52px;height:52px"'),
  icons:'<span style="font-family:'+product+'Icons;font-size:24px;letter-spacing:10px">'+(isClient()?['E002','E00A','E010','E020']:['ea60','eb51','ea7f','eb06']).map(c=>'&#x'+c+';').join('')+'</span>',
  tokens:'<code style="font-size:12px;color:var(--muted)">'+(isClient()?'--md-brand-solid':'editor.background')+'</code>'
 };
 const counts={
  colors:isClient()?Object.keys(T).filter(k=>k.startsWith('--md-')&&!/^--md-(raw|accent|typography)-/.test(k)&&(isColor(tv('light',k))||isColor(tv('dark',k)))).length+' 个语义色':Object.keys(LIB.themes[mode].colors).length+' 键',
  syntax:LIB.themes[mode].tokenColors.length+' 条',
  typography:isClient()?Object.keys(T).filter(k=>/^--md-typography-.+-font-size$/.test(k)).length+' 个角色':SCAN['ide-agent'].fontSize.distinct+' 种字号',
  spacing:isClient()?Object.keys(T).filter(k=>/^--md-spacing-\d+$/.test(k)).length+' 级':SCAN['ide-agent'].spacing.distinct+' 种取值',
  radius:isClient()?Object.keys(T).filter(k=>k.startsWith('--md-rounded-')).length+' 级':SCAN['ide-agent'].radius.distinct+' 种取值',
  shadows:isClient()?'9 个':'4 个颜色键',motion:isClient()?'6 个':SCAN['ide-agent'].duration.distinct+' 种时长',compare:'8 类',
  icons:Object.keys(LIB.icons[product]).length+' 个',
  tokens:allTokens().length+' 个'
 };
 const tiles=FOUNDATIONS[product].map(([k,n])=>'<a class="tile" href="#'+product+'/'+k+'"><div class="vis">'+vis[k]+'</div><div class="cap"><b>'+n+'</b><span>'+counts[k]+'</span></div></a>').join('');
 const list=entries();
 const comps=inv().filter(hasSpec).sort((x,y)=>CATS.indexOf(x.cat)-CATS.indexOf(y.cat)).slice(0,6).map(invCard).join('');
 const scs=screensOf(),marks=scs.reduce((n,s)=>n+s.items.length,0);
 return heading(names[product],isClient()?'面向任务、工作区与资源管理的桌面客户端。':'基于 VS Code 工作台、内置 CodeArts Agent 对话扩展的 IDE。')+
  '<div class="facts"><div><span>版本</span><b>'+versions[product]+'</b><code>'+bundles[product]+'</code></div><div><span>主题</span><b>'+(isClient()?'2 × 4':'2')+'</b><code>'+(isClient()?'明暗 × 紫 / 蓝 / 黄 / 自定义':'CodeArts Light / Dark')+'</code></div><div><span>组件</span><b>'+inv().length+'</b><code>'+inv().filter(hasSpec).length+' 个样张 · '+catsOf().length+' 个大类</code></div><div><span>实屏</span><b>'+scs.length+'</b><code>'+marks+' 处标注</code></div></div>'+
  section('基础样式','<div class="tiles">'+tiles+'</div>')+
  section('组件','<div class="cards" style="'+(isClient()?'':esc(ideVars(mode)))+'">'+comps+'</div>',link('components','全部 '+inv().length+' 个 →'))+
  section('校验','<div class="tiles">'+[['screens','实屏对照',scs.length+' 张','<img src="library/screens/'+(isClient()?'client-task':'ide-editor')+'.png" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top;border-radius:6px">'],['patterns','整窗样张','并排','<span style="display:flex;gap:6px"><i class="radius" style="width:52px;height:36px;border-radius:6px"></i><i class="radius" style="width:52px;height:36px;border-radius:6px;border-color:#d46400;background:transparent"></i></span>'],['sources','来源与口径','','<code style="font-size:11px;color:var(--muted)">'+packages[product]+'</code>']].map(([k,n,c,v])=>'<a class="tile" href="#'+product+'/'+k+'"><div class="vis" style="'+(k==='screens'?'padding:8px':'')+'">'+v+'</div><div class="cap"><b>'+n+'</b><span>'+c+'</span></div></a>').join('')+'</div>');
}

/* ── 来源与口径 ─────────────────────────── */
function sourcesPage(){
 const allItems=SCREENS.flatMap(s=>s.items.map(it=>({...it,prod:s.prod})));
 const calibrated=allItems.filter(it=>(LIB.components[it.prod].find(c=>c.name===it.comp)||{}).calibrated).length;
 const props=8;
 const rootKeys=Object.keys(LIB.tokens[':root']);
 const t=(a,b,c,d,e)=>'<tr><td>'+a+'</td><td>'+b+'</td><td class="num">'+c+'</td><td>'+d+'</td><td>'+e+'</td></tr>';
 return heading('来源与口径','每个数值的出处、覆盖范围，以及哪些内容不是安装包原文。',chip('核对日期 2026-11-26'))+
  '<section class="section first"><div class="sechead"><h2>安装包</h2></div><div class="tablewrap"><table class="table"><thead><tr><th>产品</th><th>安装包</th><th>版本</th><th>变量 / 主题源</th><th>组件样式源</th></tr></thead><tbody>'+
   t('码道客户端','<code>'+packages.client+'</code>','0.2.3','<code>app.asar › out/renderer/assets/index-gSrgBPdy.css</code>','<code>out/renderer/assets/*.css</code>（'+new Set(LIB.components.client.map(c=>c.source)).size+' 个文件）')+
   t('码道 IDE','<code>'+packages.ide+'</code>','26.11.300','<code>extensions/theme-defaults/themes/{light,dark}_codeArts.json</code>','<code>workbench.desktop.main.css</code> 与 <code>codearts-snap/dist/assets/*.css</code>（'+new Set(LIB.components.ide.map(c=>c.source)).size+' 个文件）')+
  '</tbody></table></div><p class="src">版本号取自各自 Contents/Info.plist 的 CFBundleShortVersionString。站点 logo 取自 IDE 安装包 out/vs/code/electron-main/welcome/media/logo.svg。</p></section>'+
  section('覆盖范围','<div class="tablewrap"><table class="table"><thead><tr><th>内容</th><th class="num">收录</th><th>与安装包比对</th></tr></thead><tbody>'+
   '<tr><td>客户端 --md-* 变量</td><td class="num">'+rootKeys.filter(k=>k.startsWith('--md-')).length+'</td><td>按层叠合并后逐键一致</td></tr>'+
   '<tr><td>客户端 --devui-* 桥接变量</td><td class="num">'+rootKeys.filter(k=>k.startsWith('--devui-')).length+'</td><td>逐键一致</td></tr>'+
   '<tr><td>客户端强调色选择器</td><td class="num">6 组</td><td>逐键一致（深色侧栏已按源码修正）</td></tr>'+
   '<tr><td>IDE 主题 colors</td><td class="num">'+Object.keys(LIB.themes.light.colors).length+' / '+Object.keys(LIB.themes.dark.colors).length+'</td><td>浅 / 深逐键一致</td></tr>'+
   '<tr><td>IDE tokenColors</td><td class="num">'+LIB.themes.light.tokenColors.length+' / '+LIB.themes.dark.tokenColors.length+'</td><td>逐条一致</td></tr>'+
   '<tr><td>组件规则</td><td class="num">'+LIB.components.client.length+' + '+LIB.components.ide.length+'</td><td>选择器与声明均可在源 CSS 中逐字检索到</td></tr>'+
   '<tr><td>组件清单（inventory.js）</td><td class="num">'+INVENTORY.client.length+' + '+INVENTORY.ide.length+'</td><td>按 Vue 作用域 <code>data-v-*</code> 归拢规则、同根类名的变体合并、规则去重；IDE 另含 '+INVENTORY.ide.filter(i=>i.origin==='工作台').length+' 个 VS Code 工作台控件。分类按类名自动归纳，部分人工校正</td></tr>'+'<tr><td>组件样张</td><td class="num">'+LIB.components.client.length+' + '+LIB.components.ide.length+'</td><td>样式为安装包规则原文；结构按选择器还原，图标为文档示意</td></tr>'+'<tr><td>用法统计（scan.js）</td><td class="num">'+[SCAN.client.rules,SCAN['ide-agent'].rules,SCAN['ide-workbench'].rules].join(' / ')+' 条规则</td><td>'+esc(SCAN.meta.method)+'</td></tr>'+'<tr><td>图标名称</td><td class="num">'+Object.keys(LIB.icons.client).length+' + '+Object.keys(LIB.icons.ide).length+'</td><td>IDE 与 product-icon.json 一致</td></tr>'+
   '</tbody></table></div>')+
  section('未收录','<ul class="notes"><li><b>TinyVue 组件库变量 --tv-*（388 个）</b>：第三方组件库自带，不属于产品语义层。</li><li><b>--vscode-sash-*、--custom-base-*（3 个）</b>：零散的局部变量。</li><li><b>用户设置与运行时注入样式</b>：静态资源之外的覆盖不在抽取范围内，IDE 主题未定义的键在运行时回退 VS Code 内置默认值。</li></ul>')+
  section('实屏核对口径','<div class="callout"><b>'+allItems.length+' 处标注 × '+props+' 项属性 = '+allItems.length*props+' 项全部一致</b>。其中 '+calibrated+' 处所在组件带有“实屏校准覆盖”，这部分一致来自按截图回填的样式，不能独立证明安装包样式；其余 '+(allItems.length-calibrated)+' 处只使用安装包规则，可视为独立验证。</div><p class="src">核对属性：字号、字重、圆角、内边距、文字色、背景色、行高、顶边框。截图均来自指定版本启动后的内容窗口，账号标识已遮盖。</p>')+
  section('文档侧推断','<ul class="notes"><li><b>IDE 运行时主题</b>：<code>--devui-*</code> 与 <code>--dev-mate-*</code> 由扩展脚本在运行时注入，静态 CSS 只有回退值。样张按扩展 JS 中的 DevUI 主题 <code>ide-light</code> / <code>ide-dark</code>（含继承）与 <code>dev-mate-ide-*-theme</code> 注入（library/ide-runtime.js，'+Object.keys(IDE_RUNTIME.light).length+' / '+Object.keys(IDE_RUNTIME.dark).length+' 个变量）；其中找不到定义的少数变量（如 <code>--devui-gray-20</code>）由文档映射到工作台主题色。</li><li><b>骨架预览</b>：未制作样张的组件，详情页预览按选择器自动生成 DOM 并套用原始 CSS，只反映结构与样式，不代表真实内容和状态。</li><li><b>整窗样张的窗口外框</b>：标题栏、分隔线等外框色为文档侧取值，只用于定位比对。</li><li><b>组件用途分组</b>：按界面用途归类，属于文档组织，不来自产品源码。</li></ul>')+
  section('修订记录','<ul class="notes"><li><b>深色强调色侧栏</b>：源码在 <code>[data-theme=dark][data-accent=blue|yellow|custom]</code> 上把 <code>--md-surface-sidebar</code> 锁定为紫色深色系，此前误记为跟随强调色，已修正 data.js、tokens.css、tokens.json。</li><li><b>组件分组</b>：原“实屏补录”分组改为标记，组件按用途归入既有分组。</li></ul>');
}

/* ── 侧栏 / 顶栏 / 搜索 ─────────────────── */
function sidebar(){
 const cur=k=>k===page+(page==='components'&&index!==null?'/'+index:'')||(k==='screens'&&page==='screens');
 const a=(path,label,n='')=>'<a href="#'+product+'/'+path+'"'+(cur(path)?' aria-current="page"':'')+'><span>'+label+'</span>'+(n!==''?'<span class="n">'+n+'</span>':'')+'</a>';
 const fOpen=FOUNDATIONS[product].some(([k])=>k===page)||page==='overview';
 const ch=(c,s,label,n)=>{const on=page==='components'&&index===null&&compCat===c&&compSub===s;return '<a href="'+catHref(c,s)+'"'+(on?' aria-current="page"':'')+(s?' class="subcat"':'')+'><span>'+label+'</span><span class="n">'+n+'</span></a>'};
 const comp=catsOf().map(c=>ch(c,'',c,inv().filter(x=>x.cat===c).length)+(c==='Agent 组件'?AGENT_SUBS.map(s=>ch(c,s,s,inv().filter(x=>x.sub===s).length)).join(''):'')).join('');
 return '<div class="brand"><img class="mark" src="library/assets/codearts-ide-logo.svg" alt="" width="24" height="24">码道设计系统</div>'+
  '<div class="seg" role="group" aria-label="产品">'+Object.keys(names).map(p=>'<button data-product="'+p+'" aria-pressed="'+(p===product)+'">'+(p==='client'?'客户端':'IDE')+'</button>').join('')+'</div>'+
  '<button class="searchbtn" id="openSearch"><span>搜索</span><kbd>⌘K</kbd></button>'+
  '<nav class="nav">'+a('overview','概览')+
  '<details open><summary>基础样式</summary><div class="sub">'+FOUNDATIONS[product].map(([k,n])=>a(k,n)).join('')+'</div></details>'+
  '<details '+(page==='components'||!fOpen?'open':'open')+'><summary>组件<span class="n">'+inv().length+'</span></summary><div class="sub">'+(page==='components'&&index===null&&!compCat?a('components','全部组件'):'<a href="#'+product+'/components"><span>全部组件</span></a>')+comp+'</div></details>'+
  '<details open><summary>校验</summary><div class="sub">'+a('screens','实屏对照',screensOf().length)+a('patterns','整窗样张')+a('sources','来源与口径')+'</div></details></nav>'+'<a class="legacy" href="https://vinniechenyu.github.io/CodeArts-Design-System/design-system.html" target="_blank" rel="noopener"><span>旧版规范 v1.4</span><span>↗</span></a>';
}
function crumbs(){
 let c='<a href="#'+product+'/overview">'+names[product]+'</a>';
 if(page!=='overview'){c+='<span class="sep">/</span>'+(index!==null&&page==='components'?link('components','组件')+'<span class="sep">/</span>'+'<a href="'+catHref(inv()[index].cat,inv()[index].sub)+'">'+inv()[index].cat+'</a><span class="sep">/</span><b>'+esc(inv()[index].name)+'</b>':'<b>'+sectionName(page)+'</b>')}
 return '<button class="menubtn" id="menu" aria-label="打开导航"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><div class="crumbs">'+c+'</div><div class="seg" role="group" aria-label="主题"><button data-mode="light" aria-pressed="'+(mode==='light')+'" title="浅色" aria-label="浅色"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg></button><button data-mode="dark" aria-pressed="'+(mode==='dark')+'" title="深色" aria-label="深色"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/></svg></button></div>';
}
function searchIndex(){
 const out=[];
 for(const p of Object.keys(names)){
  const P=names[p];out.push([P+' · 概览',p+'/overview','页面']);
  FOUNDATIONS[p].concat(CHECKS).forEach(([k,n])=>out.push([n,p+'/'+k,P]));
  out.push(['组件',p+'/components',P]);
  INVENTORY[p].forEach(it=>out.push([it.name+' .'+it.roots[0],p+'/components/'+it.id,P+' · '+it.cat+(it.sub?' · '+it.sub:'')]));
 }
 return out;
}
let SI=null;
function openSearch(){
 const box=$('#cmdk');box.hidden=false;const input=box.querySelector('input'),ul=box.querySelector('ul');input.value='';SI=SI||searchIndex();let sel=0,hits=[];
 function draw(){const q=input.value.trim().toLowerCase();hits=(q?SI.filter(([n,h,g])=>(n+' '+g).toLowerCase().includes(q)):SI.filter(([,h])=>h.startsWith(product+'/'))).slice(0,30);sel=Math.min(sel,Math.max(hits.length-1,0));
  ul.innerHTML=hits.length?hits.map(([n,h,g],i)=>'<li><a href="#'+h+'" aria-selected="'+(i===sel)+'"><span>'+esc(n)+'</span><small>'+esc(g)+'</small></a></li>').join(''):'<li class="empty">无匹配结果</li>';
  ul.querySelector('[aria-selected=true]')?.scrollIntoView({block:'nearest'})}
 input.oninput=()=>{sel=0;draw()};
 input.onkeydown=e=>{if(e.key==='ArrowDown'){sel=Math.min(sel+1,hits.length-1);draw();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);draw();e.preventDefault()}else if(e.key==='Enter'&&hits[sel]){location.hash=hits[sel][1];closeSearch()}else if(e.key==='Escape')closeSearch()};
 ul.onclick=e=>{if(e.target.closest('a'))closeSearch()};
 draw();input.focus();
}
function closeSearch(){$('#cmdk').hidden=true}


/* 卡片预览按内容自然宽度居中；含输入框的组件保留最小宽度 */
function fitPreviews(){
 for(const el of document.querySelectorAll('.ccard .preview>codearts-component')){
  const box=el.parentElement,inner=box.clientWidth-56;el.style.width='max-content';
  const w=el.getBoundingClientRect().width,field=el.shadowRoot&&el.shadowRoot.querySelector('input,textarea,.input-box');
  const listy=el.shadowRoot&&el.shadowRoot.querySelector('[class*=list],[class*=menu],[class*=item],[role=menu],[role=listbox],li');
  el.style.width=Math.round(Math.min(inner,Math.max(w,field?360:listy?260:0)))+'px';
 }
}
window.addEventListener('resize',()=>{clearTimeout(fitPreviews.t);fitPreviews.t=setTimeout(fitPreviews,120)});
/* ── 渲染 ─────────────────────────────── */
function render(){
 stopWindowReview();
 const parts=location.hash.slice(1).split('/');let [p,g,n,mk]=parts;
 product=p in names?p:'client';g=ALIASES[g]||g;
 const valid=['overview','components'].concat(FOUNDATIONS[product].map(([k])=>k),CHECKS.map(([k])=>k));
 page=valid.includes(g)?g:'overview';
 index=page==='components'&&n!==undefined&&n!=='cat'&&INVENTORY[product][Number(n)]?Number(n):null;
 compCat=page==='components'&&n==='cat'?decodeURIComponent(mk||''):'';compSub=page==='components'&&n==='cat'?decodeURIComponent(parts[4]||''):'';
 document.body.classList.toggle('wincmp-active',page==='patterns');
 document.body.classList.remove('navopen');
 $('#side').innerHTML=sidebar();$('#topbar').innerHTML=crumbs();
 const main=$('#main');main.className=['components','screens','patterns'].includes(page)&&index===null||page==='overview'?'wide':'doc';
 if(page==='tokens'||page==='icons')browse(page);
 else if(page==='overview')main.innerHTML=overview();
 else if(page==='colors'){main.innerHTML=colorsPage();loadAtlas()}
 else if(page==='syntax')main.innerHTML=syntaxPage();
 else if(page==='typography')main.innerHTML=typographyPage();
 else if(page==='spacing')main.innerHTML=spacingPage();
 else if(page==='radius')main.innerHTML=radiusPage();
 else if(page==='shadows')main.innerHTML=shadowsPage();
 else if(page==='motion')main.innerHTML=motionPage();
 else if(page==='compare')main.innerHTML=comparePage();
 else if(page==='sources')main.innerHTML=sourcesPage();
 else if(page==='screens'){main.innerHTML=reviewView(n);const m=Number(mk);inspectMark(Number.isInteger(m)&&m>=0&&m<document.querySelectorAll('.reviewtabs button').length?m:0)}
 else if(page==='patterns')windowReview(n);
 else if(index!==null){main.innerHTML=componentDetail(index);const st=main.querySelector('.stagebox .stage');if(st&&isClient()){const m=stageMode||mode;for(const [k,v] of Object.entries(tokenEnv(m)))st.style.setProperty(k,v);st.style.setProperty('--stagebg',tv(m,'--md-surface-primary'))}}
 else main.innerHTML=componentsPage(compCat,compSub);
 fitPreviews();
 document.title=(index!==null?inv()[index].name:sectionName(page))+' · '+names[product]+' · 码道设计系统';
}
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 if(t.dataset.product){location.hash=t.dataset.product+'/'+(page==='components'&&index!==null?'components':(FOUNDATIONS[t.dataset.product].some(([k])=>k===page)||['overview','components'].concat(CHECKS.map(([k])=>k)).includes(page)?page:'overview'))}
 else if(t.dataset.mode){setMode(t.dataset.mode)}
 else if(t.dataset.stage){stageMode=t.dataset.stage;render()}
 else if(t.dataset.tab){detailTab=t.dataset.tab;render()}
 else if(t.id==='openSearch')openSearch();
 else if(t.id==='menu')document.body.classList.toggle('navopen');
});
document.addEventListener('input',e=>{if(e.target.id==='compq'){compQuery=e.target.value;const pos=e.target.selectionStart;render();const q=$('#compq');if(q){q.focus();q.setSelectionRange(pos,pos)}}});
document.addEventListener('change',e=>{if(e.target.id==='speconly'){specOnly=e.target.checked;render()}});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#cmdk').hidden?openSearch():closeSearch()}else if(e.key==='Escape'&&!$('#cmdk').hidden)closeSearch()});
$('#cmdk').addEventListener('click',e=>{if(e.target.id==='cmdk')closeSearch()});
$('.scrim')?.addEventListener('click',()=>document.body.classList.remove('navopen'));
function setMode(m){mode=m;stageMode=null;document.documentElement.dataset.theme=m;try{localStorage.setItem('codearts-ds-theme',m)}catch{};render()}
(()=>{let m=null;try{m=localStorage.getItem('codearts-ds-theme')}catch{};if(!m)m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';mode=m;document.documentElement.dataset.theme=m})();
window.addEventListener('hashchange',()=>{stageMode=null;render();window.scrollTo(0,0)});
render();
