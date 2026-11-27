/* 基础样式：两端共用同一套类目与分组。
 * 每个类目分「定义」（变量 / 主题键）与「实际用法」（安装包 CSS 同口径统计，见 scan.js）。
 * 一端没有的定义如实标注，差异化内容放在共用分组之后。 */

const SOURCES={client:[['client','渲染进程']],ide:[['ide-agent','Agent 扩展'],['ide-workbench','工作台（含 VS Code 基座）']]};
const ALL_SOURCES=[['client','客户端'],['ide-agent','IDE · Agent 扩展'],['ide-workbench','IDE · 工作台']];
const only=p=>chip(p==='client'?'仅客户端':'仅 IDE');
const emptyDef=t=>'<div class="emptydef">'+t+'</div>';
const firstSection=h=>h.replace('class="section"','class="section first"');
const pct=(a,b)=>b?Math.round(a/b*100):0;
const varRate=(src,k)=>{const [lit,v]=SCAN[src].varUse[k];return pct(v,lit+v)};

/* ── 用法分布 ─────────────────────────── */
function fmtVal(metric,v){
 if(metric==='duration')return v+'ms';
 if(metric==='radius')return v==='full'?'≥ 99px':v==='50%'?'50%':v+'px';
 if(metric==='fontWeight')return v;
 return v+'px';
}
function dist(metric,src,{n=10,scale=null}={}){
 const d=SCAN[src][metric];const max=d.top[0]?d.top[0][1]:1;
 const rowsH=d.top.slice(0,n).map(([v,c])=>{const k=typeof v==='number'?+v:v;const inScale=scale&&scale.has(String(k));
  return '<div class="drow'+(scale?(inScale?' in':' off'):'')+'"><span class="dv">'+fmtVal(metric,k)+'</span><span class="db"><i style="width:'+Math.max(2,c/max*100)+'%"></i></span><span class="dn">'+c+'<small>'+pct(c,d.total)+'%</small></span></div>'}).join('');
 return '<div class="dist">'+rowsH+'</div><p class="dfoot">'+d.total+' 处 · '+d.distinct+' 种取值'+(d.distinct>n?' · 显示前 '+n+' 种':'')+'</p>';
}
function usage(metric,{varKey,scale,n,note}={}){
 const cols=SOURCES[product].map(([src,label])=>'<div class="srccol"><div class="srchead"><b>'+label+'</b>'+(varKey?'<span>变量引用 '+varRate(src,varKey)+'%</span>':'')+'</div>'+dist(metric,src,{n,scale})+'</div>').join('');
 const legend=scale?'<span class="legend"><i class="in"></i>在定义阶梯内<i class="off"></i>阶梯外</span>':'';
 return section('实际用法',(note?'<p class="secnote">'+note+'</p>':'')+'<div class="srcgrid n'+SOURCES[product].length+'">'+cols+'</div>','安装包 CSS 统计'+(legend?' · ':'')+legend);
}

/* ── 颜色：共用语义角色 ───────────────── */
const COLOR_GROUPS=[
 ['文字',[['主文字','--md-text-primary','foreground','标题、正文'],['次文字','--md-text-secondary','descriptionForeground','说明'],['三级文字','--md-text-tertiary',null,'占位、辅助'],['禁用文字','--md-text-disabled','disabledForeground',''],['链接','--md-link','textLink.foreground',''],['编辑器文字',null,'editor.foreground','']]],
 ['表面',[['应用底色','--md-app-background',null,''],['主表面','--md-surface-primary','editor.background','内容区 / 编辑区'],['次表面','--md-surface-secondary',null,''],['侧栏','--md-surface-sidebar','sideBar.background',''],['面板',null,'panel.background',''],['卡片','--md-surface-card',null,''],['浮层','--md-surface-modal','editorWidget.background','弹窗 / 查找框'],['快速输入',null,'quickInput.background','命令面板'],['输入框','--md-input-box-bg','input.background',''],['活动栏',null,'activityBar.background',''],['状态栏',null,'statusBar.background',''],['标题栏',null,'titleBar.activeBackground',''],['当前页签',null,'tab.activeBackground',''],['其他页签',null,'tab.inactiveBackground','']]],
 ['边框与焦点',[['弱边框','--md-border-subtle','editorGroup.border',''],['强边框','--md-border-strong',null,''],['分隔线','--md-divider','sideBar.border',''],['控件边框','--md-control-border','checkbox.border',''],['浮层边框',null,'editorWidget.border',''],['焦点描边','--md-focus-border','focusBorder','']]],
 ['品牌与交互',[['主按钮','--md-brand-solid','button.background',''],['主按钮悬停','--md-brand-solid-hover','button.hoverBackground',''],['主按钮文字','--md-brand-on-solid','button.foreground',''],['次按钮',null,'button.secondaryBackground',''],['选中浅底','--md-brand-soft','list.activeSelectionBackground',''],['选中文字','--md-brand-on-soft','list.activeSelectionForeground',''],['悬停浅底','--md-interaction-subtle','list.hoverBackground',''],['工具栏悬停',null,'toolbar.hoverBackground',''],['品牌描边','--md-brand-border',null,'']]],
 ['状态反馈',[['错误','--md-status-danger','notificationsErrorIcon.foreground',''],['警告','--md-status-warning','notificationsWarningIcon.foreground',''],['成功','--md-status-success','testing.iconPassed',''],['信息','--md-status-info','notificationsInfoIcon.foreground',''],['徽标',null,'badge.background',''],['活动栏徽标',null,'activityBarBadge.background','']]],
];
const VIZ={client:['--md-viz-1','--md-viz-2','--md-viz-3','--md-viz-4','--md-viz-5','--md-viz-neutral'],ide:['charts.blue','charts.green','charts.yellow','charts.orange','charts.red','charts.purple','charts.foreground']};
const CODE_GIT={
 client:[['关键字','--md-code-syntax-keyword'],['字符串','--md-code-syntax-string'],['数字','--md-code-syntax-number'],['注释','--md-code-syntax-comment'],['Git 新增','--md-git-added'],['Git 修改','--md-git-modified'],['Git 删除','--md-git-deleted'],['Git 未跟踪','--md-git-untracked']],
 ide:[['Git 新增','gitDecoration.addedResourceForeground'],['Git 修改','gitDecoration.modifiedResourceForeground'],['Git 删除','gitDecoration.deletedResourceForeground'],['Git 未跟踪','gitDecoration.untrackedResourceForeground'],['Git 忽略','gitDecoration.ignoredResourceForeground']]
};
const keyOf=r=>isClient()?r[1]:r[2];
function colorsPage(){
 let h=heading('颜色','两端按同一组语义角色排列；一端没有对应键的角色不显示。每行并列浅色与深色。',
  chip(isClient()?'index-gSrgBPdy.css':'theme-defaults/themes/*_codeArts.json')+chip('当前预览：'+(mode==='dark'?'深色':'浅色'))+'<a class="chip brand" href="#'+product+'/compare">两端对照 →</a>');
 h+=COLOR_GROUPS.map(([g,list],i)=>{const body=list.filter(keyOf).map(r=>colorRow(keyOf(r),r[0],r[3])).join('');const s=section(g,rows(body),'',i===0&&!isClient()?'主题文件未定义的键显示“未定义”，运行时回退 VS Code 内置默认值。':'');return i===0?firstSection(s):s}).join('');
 h+=section('数据可视化','<div class="strip">'+VIZ[product].map(k=>{const v=val(mode,k);return '<i title="'+k+' '+esc(v)+'" style="background:'+esc(v)+'"></i>'}).join('')+'</div><p class="src">'+VIZ[product].join(' · ')+'</p>',isClient()?'':'charts.blue 实为品牌紫');
 h+=section('代码与 Git',rows(CODE_GIT[product].map(([n,k])=>colorRow(k,n)).join('')),isClient()?'':'<a href="#ide/syntax">语法着色 →</a>');
 if(isClient()){
  const st=[['等待','waiting'],['完成','completed'],['失败','failed']],parts=['bg','border','solid','text'];
  h+=section('任务状态 '+only('client'),'<div class="matrix" style="--cols:4"><div class="h"></div>'+parts.map(p=>'<div class="h">'+p+'</div>').join('')+st.map(([n,k])=>'<div class="rl">'+n+'</div>'+parts.map(p=>{const v=tv(mode,'--md-'+k+'-'+p);return '<div class="cell"><span class="swatch" style="--c:'+esc(v)+'"></span><code>'+esc(v)+'</code></div>'}).join('')).join('')+'</div>','--md-{waiting|completed|failed}-*');
  const acc=[['','默认紫'],['blue','蓝'],['yellow','黄'],['custom','自定义']],ak=[['--md-brand-solid','品牌实心'],['--md-brand-soft','品牌浅底'],['--md-brand-on-soft','浅底文字'],['--md-surface-sidebar','侧栏']];
  h+=section('强调色主题 '+only('client'),'<div class="matrix" style="--cols:4"><div class="h"></div>'+acc.map(([,n])=>'<div class="h">'+n+'</div>').join('')+ak.map(([k,n])=>'<div class="rl">'+n+'</div>'+acc.map(([a])=>{const v=tv(mode,k,a);return '<div class="cell"><span class="swatch" style="--c:'+esc(v)+'"></span><code>'+esc(v)+'</code></div>'}).join('')).join('')+'</div>','data-accent','自定义强调色的默认值回退为紫色，实际取值由用户运行时输入。深色下侧栏固定为紫色深色系。');
 }else{
  h+=section('编辑器 '+only('ide'),rows([['选区','editor.selectionBackground'],['当前行','editor.lineHighlightBackground'],['行号','editorLineNumber.foreground'],['当前行号','editorLineNumber.activeForeground'],['光标','editorCursor.foreground'],['当前匹配','editor.findMatchBackground'],['其他匹配','editor.findMatchHighlightBackground'],['编辑器错误','editorError.foreground'],['编辑器警告','editorWarning.foreground'],['编辑器信息','editorInfo.foreground']].map(([n,k])=>colorRow(k,n)).join('')));
 }
 h+='<section class="section" id="atlaswrap">'+colorAtlas()+'</section>';
 return h;
}

/* IDE 语法着色：按 scope 合并两套主题 */
function syntaxPage(){
 const key=t=>[].concat(t.scope||'默认').join(', ');
 const L=LIB.themes.light.tokenColors,D=LIB.themes.dark.tokenColors,map=new Map();
 L.forEach(t=>map.set(key(t),{name:t.name,scope:key(t),l:t.settings}));D.forEach(t=>{const k=key(t);const o=map.get(k)||{name:t.name,scope:k};o.d=t.settings;o.name=o.name||t.name;map.set(k,o)});
 const list=[...map.values()].filter(o=>(o.l&&o.l.foreground)||(o.d&&o.d.foreground));
 const body=list.map(o=>{const cur=(mode==='dark'?o.d:o.l)||{};const fs=(cur.fontStyle||'');return '<div class="row"><div class="spec"><span class="aa" style="color:'+esc(cur.foreground||'inherit')+';font-style:'+(fs.includes('italic')?'italic':'normal')+';font-weight:'+(fs.includes('bold')?700:600)+';font-family:var(--mono)">Aa</span></div><div class="meta"><b>'+esc(o.name||o.scope.split(',')[0])+'</b><code>'+esc(o.scope.length>90?o.scope.slice(0,90)+'…':o.scope)+'</code>'+(fs?'<small>fontStyle: '+esc(fs)+'</small>':'')+'</div><div class="vals">'+valCell(o.l&&o.l.foreground,1)+valCell(o.d&&o.d.foreground,1)+'</div></div>'}).join('');
 return heading('语法着色','tokenColors 规则按 scope 合并两套主题；一套主题缺少的规则显示“未定义”。客户端只定义了 4 个代码语法色，见颜色页“代码与 Git”。',chip('浅色 '+L.length+' 条')+chip('深色 '+D.length+' 条')+chip('合并 '+list.length+' 个 scope')+chip('仅 IDE'))+'<section class="section first">'+rows(body)+'</section>';
}

/* ── 字体 ─────────────────────────────── */
const ROLE={heading:'标题',copy:'正文',label:'标签',button:'按钮',mono:'等宽'};
const IDE_STACKS=[['无衬线 · 简体中文','.mac:lang(zh-Hans)','-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif'],['无衬线 · 默认','.mac','-apple-system, BlinkMacSystemFont, sans-serif']];
const IDE_SIZES=[['行内模式选择器','12 / 18','.inline-chat-select-selector · InlineChat-Aw40SQHa.css',12,18],['计数徽标','11 / 11','.monaco-count-badge · workbench.desktop.main.css',11,11],['快捷键键帽','11','.monaco-keybinding-key · workbench.desktop.main.css',11,14],['工作台工具栏','11','.monaco-action-bar .action-label · workbench.desktop.main.css',11,14]];
function clientTypeRoles(){return Object.keys(tokenEnv('light')).filter(k=>/^--md-typography-.+-font-size$/.test(k)).map(k=>k.replace('--md-typography-','').replace('-font-size',''))}
function typographyPage(){
 const C=isClient();
 const fams=C?[['--md-font-sans','无衬线'],['--md-font-mono','等宽']].map(([k,n])=>plainRow('<span class="aa" style="font-family:'+esc(tv('light',k))+'">Ag</span>',n,k,tv('light',k),['全平台'])).join('')
  :IDE_STACKS.map(([n,sel,f])=>plainRow('<span class="aa" style="font-family:'+esc(f)+'">Ag</span>',n,sel,f,['macOS'])).join('');
 let scaleH,weightH,sizes=new Set();
 if(C){
  const get=(t,p)=>tv('light','--md-typography-'+t+'-'+p);
  scaleH=rows(clientTypeRoles().map(t=>{const[g,n]=t.split('-');const fs=get(t,'font-size'),lh=get(t,'line-height'),fw=get(t,'font-weight'),ls=get(t,'letter-spacing'),ff=get(t,'font-family');sizes.add(String(parseFloat(fs)));
   return '<div class="row wide-spec"><div class="spec"><span class="typespec" style="font:'+fw+' '+fs+'/'+lh+' '+esc(ff)+';letter-spacing:'+ls+'">'+(g==='mono'?'const task = 42':'码道让任务更快完成')+'</span></div><div class="meta"><b>'+ROLE[g]+' '+n+'</b><code>--md-typography-'+t+'-*</code></div><div class="vals one"><span style="white-space:nowrap">'+parseFloat(fs)+' / '+parseFloat(lh)+' · '+fw+(ls&&ls!=='0px'?' · '+ls:'')+'</span></div></div>'}).join(''),['字号 / 行高 · 字重 · 字距'],'--vals:200px');
  weightH=rows(['regular','medium','semibold'].map(w=>plainRow('<span style="font-weight:'+tv('light','--md-font-weight-'+w)+';font-size:17px">Aa</span>',w,'--md-font-weight-'+w,'',[tv('light','--md-font-weight-'+w)])).join(''),['值'],'--vals:80px');
 }else{
  scaleH=emptyDef('主题文件未定义字号变量。下表为组件规则中可逐字检索到的字号。')+rows(IDE_SIZES.map(([n,v,src,fs,lh])=>plainRow('<span style="font-size:'+fs+'px;line-height:'+lh+'px">码道 Aa</span>',n,'',src,[v],'wide-spec')).join(''),['字号 / 行高'],'--vals:110px');
  weightH=emptyDef('主题文件未定义字重变量，实际取值见下方统计。');
 }
 return heading('字体',C?'排版变量不随主题变化。':'IDE 沿用 VS Code 工作台字体栈，没有排版变量。',chip(C?clientTypeRoles().length+' 个排版角色':'无排版变量')+'<a class="chip brand" href="#'+product+'/compare">两端对照 →</a>')+
  firstSection(section('字体族',rows(fams,['适用'],'--vals:80px')))+
  section('字号层级',scaleH)+section('字重',weightH)+
  usage('fontSize',{varKey:'fontSize',scale:C?sizes:null})+
  section('字重用法','<div class="srcgrid n'+SOURCES[product].length+'">'+SOURCES[product].map(([src,label])=>'<div class="srccol"><div class="srchead"><b>'+label+'</b></div>'+dist('fontWeight',src,{n:6,scale:C?new Set(['400','500','600']):null})+'</div>').join('')+'</div>','安装包 CSS 统计');
}

/* ── 间距与尺寸 ─────────────────────────── */
const GEOMETRY={
 client:[['发送按钮','24 × 24 · 圆角 6','.input-box .mc-button.mc-button-simple','InputBox-B1_8PL03.css'],['任务输入框','圆角 16 · 边框 2px 透明','.input-box','InputBox-B1_8PL03.css'],['弹窗按钮','高 32 · 左右 16 · 圆角 8','.create-workspace-btn','InputBox-B1_8PL03.css'],['工具栏按钮','高 32 · 左右 14 · 圆角 8','.toolbar-create-btn','PlansView-wEGoP-Qt.css'],['图标按钮','32 × 32','.toolbar-icon-btn','PlansView-wEGoP-Qt.css'],['创建工作区弹窗','宽 400 · 圆角 16 · 内边距 24 24 20','.create-workspace-dialog','InputBox-B1_8PL03.css'],['卡片网格','单列最小 280','minmax(var(--card-min-width, 280px), 1fr)','CardGrid-FitoeLYC.css']],
 ide:[['行内模式选择器','高 20 · 内边距 1 2 1 6','.inline-chat-select-selector','InlineChat-Aw40SQHa.css'],['图标操作项','最小 32 × 32','.operate-container','CreateAgentDialog-DUG7zeBV.css'],['对话操作栏','高 78 · 内边距 16 18','.bottom-operate-container','SnapChat-DqA1clga.css'],['审批面板','宽 320 · 圆角 8 · 内边距 12 0','.approval-panel','ApprovalModeSelect-0Nku7Ulb.css'],['上下文标签','内边距 1 4 · 圆角 4','.module-tag-item','ModuleTagsBar-CQPEcMUe.css'],['计数徽标','最小 18 × 18 · 圆角 11 · 内边距 3 5','.monaco-count-badge','workbench.desktop.main.css'],['快捷键键帽','圆角 3 · 内边距 1 2 2 2','.monaco-keybinding-key','workbench.desktop.main.css'],['工作台工具栏按钮','内边距 3 · 圆角 5','.monaco-action-bar .action-label','workbench.desktop.main.css']]
};
function geometryTable(){return '<div class="tablewrap"><table class="table"><thead><tr><th>控件</th><th>尺寸（px）</th><th>出处</th></tr></thead><tbody>'+GEOMETRY[product].map(([n,v,sel,f])=>'<tr><td>'+n+'</td><td class="num" style="text-align:left">'+v+'</td><td><code>'+esc(sel)+'</code><br><small class="tag">'+f+'</small></td></tr>').join('')+'</tbody></table></div>'}
const scaleSet=re=>new Set(Object.keys(tokenEnv('light')).filter(k=>re.test(k)).map(k=>String(parseFloat(tv('light',k)))));
function oddShare(src){const d=SCAN[src].spacing;const odd=d.top.filter(([v])=>v%4!==0).reduce((a,[,c])=>a+c,0);return pct(odd,d.total)}
function spacingPage(){
 const C=isClient();let def;
 if(C){const keys=Object.keys(tokenEnv('light')).filter(k=>/^--md-spacing-\d+$/.test(k));def=rows(keys.map(k=>{const v=tv('light',k);return plainRow('<span class="bar" style="width:'+v+'"></span>',v,k,'',[(parseFloat(v)/16)+'rem'])}).join(''),['rem'],'--spec:72px;--vals:80px')}
 else def=emptyDef('主题文件未定义间距变量。实际取值见下方统计。');
 const obs=C?['<b>32px 高按钮的水平内边距并存两种取值</b>：弹窗与变更栏为 16px（<code>.create-workspace-btn</code>、<code>.changes-bar__btn</code>），工具栏与代码库为 14px（<code>.toolbar-create-btn</code>、<code>.codebase-btn</code>）。','<b>间距变量几乎未被引用</b>：'+varRate('client','spacing')+'% 的间距声明使用 <code>var()</code>，其余直接写像素值。']
  :['<b>Agent 扩展以 4 的倍数为主</b>：前十种取值中非 4 倍数约占全部声明的 '+oddShare('ide-agent')+'%。','<b>工作台含较多 2 / 3 / 5 / 6px</b>：非 4 倍数约占 '+oddShare('ide-workbench')+'%，主要来自 VS Code 基座的紧凑控件。'];
 return heading('间距与尺寸',C?'4px 基准，共 '+Object.keys(tokenEnv('light')).filter(k=>/^--md-spacing-\d+$/.test(k)).length+' 级。':'IDE 没有间距变量，尺寸写在各组件规则里。',(C?chip('--md-spacing-base: '+tv('light','--md-spacing-base')):chip('无间距变量'))+'<a class="chip brand" href="#'+product+'/compare">两端对照 →</a>')+
  firstSection(section('间距阶梯',def))+section('控件尺寸',geometryTable(),'','取自组件规则原文。')+
  usage('spacing',{varKey:'spacing',scale:C?scaleSet(/^--md-spacing-\d+$/):null,note:'统计 padding、margin、gap 的非零像素分量。'})+
  section('一致性观察','<ul class="notes">'+obs.map(t=>'<li>'+t+'</li>').join('')+'</ul>');
}
function radiusPage(){
 const C=isClient();
 const keys=Object.keys(tokenEnv('light')).filter(k=>k.startsWith('--md-rounded-'));
 const def=C?rows(keys.map(k=>{const v=tv('light',k);return plainRow('<span class="radius" style="border-radius:'+(parseFloat(v)>100?'999px':v)+'"></span>',k.replace('--md-rounded-',''),k,'',[v])}).join(''),['值'],'--vals:90px'):emptyDef('主题文件未定义圆角变量。实际取值见下方统计。');
 const sc=C?new Set([...scaleSet(/^--md-rounded-/)].filter(v=>v!=='0'&&+v<100).concat(['full','50%'])):null;
 return heading('圆角',C?'圆角变量不随主题变化。':'IDE 没有圆角变量。',chip(C?keys.length+' 级':'无圆角变量')+'<a class="chip brand" href="#'+product+'/compare">两端对照 →</a>')+firstSection(section('圆角阶梯',def))+usage('radius',{varKey:'radius',scale:sc,note:'50% 与 ≥ 99px 视为全圆。'});
}
function shadowSpec(v){return '<span class="shadow" style="box-shadow:'+esc(v)+'"></span>'}
function shadowsPage(){
 const C=isClient();let def;
 if(C){const keys=['--md-elevation-1','--md-elevation-2','--md-elevation-3','--md-elevation-shadow-xs','--md-elevation-shadow-xs-2','--md-elevation-shadow-sm','--md-elevation-shadow-sm-2','--md-elevation-shadow-md','--md-elevation-shadow-lg'];
  def=rows(keys.map(k=>'<div class="row wide-spec" style="grid-template-columns:72px minmax(0,1fr)"><div class="spec" style="display:grid;place-items:center;height:48px">'+shadowSpec(tv(mode,k))+'</div><div class="meta"><b>'+k.replace('--md-elevation-','')+'</b><code>'+k+'</code><small>浅色　'+esc(tv('light',k))+'</small><small>深色　'+esc(tv('dark',k))+'</small></div></div>').join(''),[]);}
 else def=rows([['浮层阴影','widget.shadow'],['列表筛选浮层','listFilterWidget.shadow'],['侧栏吸顶','sideBarStickyScroll.shadow'],['滚动阴影','scrollbar.shadow']].map(([n,k])=>colorRow(k,n,'阴影颜色；偏移与模糊半径写在工作台 CSS 中')).join(''));
 const top=src=>'<div class="srccol"><div class="srchead"><b>'+(ALL_SOURCES.find(s=>s[0]===src)||[,src])[1].replace('IDE · ','')+'</b><span>变量引用 '+varRate(src,'shadow')+'%</span></div><div class="rows">'+SCAN[src].shadow.top.map(([v,c])=>'<div class="row" style="grid-template-columns:52px minmax(0,1fr) 48px"><div class="spec" style="width:52px">'+shadowSpec(v)+'</div><div class="meta"><code>'+esc(v)+'</code></div><div class="vals one"><span>'+c+'</span></div></div>').join('')+'</div><p class="dfoot">'+SCAN[src].shadow.total+' 处 · '+SCAN[src].shadow.distinct+' 种取值 · 显示前 6 种</p></div>';
 return heading('阴影',C?'层级阴影在深色下加深不透明度。':'IDE 主题只定义阴影颜色，偏移与模糊写在 CSS 中。',chip(C?'9 个层级':'4 个阴影颜色键')+'<a class="chip brand" href="#'+product+'/compare">两端对照 →</a>')+
  firstSection(section(C?'层级阴影':'主题阴影键',def))+
  section('实际用法','<div class="srcgrid n'+SOURCES[product].length+'">'+SOURCES[product].map(([s])=>top(s)).join('')+'</div>','安装包 CSS 统计');
}
const EASE={ease:'cubic-bezier(.25,.1,.25,1)','ease-in':'cubic-bezier(.42,0,1,1)','ease-out':'cubic-bezier(0,0,.58,1)','ease-in-out':'cubic-bezier(.42,0,.58,1)',linear:'cubic-bezier(0,0,1,1)'};
function curveSVG(ease){ease=EASE[ease]||ease;const m=String(ease).match(/cubic-bezier\(([^)]+)\)/);if(!m)return '';const [a,b,c,d]=m[1].split(',').map(Number);const P=(x,y)=>(2+x*32).toFixed(1)+' '+(34-y*32).toFixed(1);return '<svg class="curve" viewBox="0 0 36 36"><path class="axis" d="M2 34H34M2 34V2"/><path d="M'+P(0,0)+' C'+P(a,b)+' '+P(c,d)+' '+P(1,1)+'"/></svg>'}
function motionPage(){
 const C=isClient();let def;
 if(C){const ease=tv('light','--md-motion-easing');const dur=[['instant','即时'],['state','状态切换'],['popover','弹出层'],['overlay','遮罩层'],['theme-switch','主题切换']];
  def=rows(plainRow(curveSVG(ease),'标准缓动','--md-motion-easing','',[ease]),['值'],'--vals:220px')+'<div style="height:10px"></div>'+rows(dur.map(([k,n])=>plainRow('<span class="track" style="--d:'+tv('light','--md-motion-'+k)+';--ease:'+ease+'"><i></i></span>',n,'--md-motion-'+k,'',[tv('light','--md-motion-'+k)])).join(''),['值'],'--spec:52px;--vals:90px');}
 else def=emptyDef('主题文件未定义时长与缓动变量。实际取值见下方统计。');
 const ds=C?new Set(Object.keys(tokenEnv('light')).filter(k=>/^--md-motion-/.test(k)&&k!=='--md-motion-easing').map(k=>String(parseFloat(tv('light',k))))):null;
 const eases=src=>'<div class="srccol"><div class="srchead"><b>'+(ALL_SOURCES.find(s=>s[0]===src)||[,src])[1].replace('IDE · ','')+'</b></div><div class="rows">'+SCAN[src].easing.top.slice(0,6).map(([e,c])=>'<div class="row" style="grid-template-columns:44px minmax(0,1fr) 48px"><div class="spec">'+curveSVG(e)+'</div><div class="meta"><code>'+esc(e)+'</code></div><div class="vals one"><span>'+c+'</span></div></div>').join('')+'</div></div>';
 return heading('动效',C?'时长与缓动不随主题变化。悬停各行可预览。':'IDE 没有动效变量。',chip(C?'--md-motion-*':'无动效变量')+'<a class="chip brand" href="#'+product+'/compare">两端对照 →</a>')+
  firstSection(section('时长与缓动',def))+usage('duration',{varKey:'duration',scale:ds,n:8,note:'统计 transition / animation 中的首个时长。'})+
  section('缓动用法','<div class="srcgrid n'+SOURCES[product].length+'">'+SOURCES[product].map(([s])=>eases(s)).join('')+'</div>','安装包 CSS 统计');
}

/* ── 两端对照 ─────────────────────────── */
let _cv;function rgba(v){if(!v)return null;_cv=_cv||document.createElement('canvas').getContext('2d');_cv.fillStyle='#010203';_cv.fillStyle=v;const s=_cv.fillStyle;if(s==='#010203'&&!/^#010203/i.test(v))return null;let m=s.match(/^#(..)(..)(..)$/);if(m)return [parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16),1];m=s.match(/rgba?\(([^)]+)\)/);if(m){const p=m[1].split(',').map(Number);return [p[0],p[1],p[2],p[3]??1]}return null}
function over(c,bg){return c?[0,1,2].map(i=>c[i]*c[3]+bg[i]*(1-c[3])):null}
function dist3(a,b){return Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0))}
function sameness(cl,il){
 const ds=['light','dark'].map(m=>{const bg=m==='light'?[255,255,255]:[26,26,26];const a=over(rgba(tv(m,cl)),bg),b=over(rgba(iv(m,il)),bg);return a&&b?dist3(a,b):null});
 if(ds.includes(null))return ['na','—'];const d=Math.max(...ds);return d<3?['same','一致']:d<28?['near','接近']:['diff','不同'];
}
function sw(v){return '<span class="mini"><i style="background:'+esc(v||'transparent')+'"></i><code>'+esc(v||'未定义')+'</code></span>'}
function comparePage(){
 const T=tokenEnv('light');
 const typeRoles=clientTypeRoles().length;
 const defRows=[
  ['颜色','--md-* 语义变量；明暗 × 4 种强调色','主题 colors 键 '+Object.keys(LIB.themes.light.colors).length+' / '+Object.keys(LIB.themes.dark.colors).length+'；明暗'],
  ['语法着色','4 个代码语法色变量','tokenColors '+LIB.themes.light.tokenColors.length+' / '+LIB.themes.dark.tokenColors.length+' 条'],
  ['字体','2 个字体族 · '+typeRoles+' 个排版角色 · 3 个字重','工作台字体栈；无排版变量'],
  ['间距',Object.keys(T).filter(k=>/^--md-spacing-\d+$/.test(k)).length+' 级（4px 基准）','无'],
  ['圆角',Object.keys(T).filter(k=>k.startsWith('--md-rounded-')).length+' 级','无'],
  ['阴影','9 个层级阴影','4 个阴影颜色键'],
  ['动效','5 个时长 · 1 条缓动','无'],
  ['图标',Object.keys(LIB.icons.client).length+' 个名称（devui-icomoon）',Object.keys(LIB.icons.ide).length+' 个名称（产品图标主题）'],
 ];
 const defTable='<div class="tablewrap"><table class="table cmp"><thead><tr><th>类目</th><th>客户端 · 定义</th><th>IDE · 定义</th></tr></thead><tbody>'+defRows.map(([k,a,b])=>'<tr><td><b>'+k+'</b></td><td>'+a+'</td><td'+(b==='无'?' class="none"':'')+'>'+(b==='无'?'未定义 · 见实际用法':b)+'</td></tr>').join('')+'</tbody></table></div>';
 const roleRows=COLOR_GROUPS.map(([g,list])=>{const both=list.filter(r=>r[1]&&r[2]);if(!both.length)return '';return '<tr class="grp"><td colspan="4">'+g+'</td></tr>'+both.map(r=>{const [cls,lab]=sameness(r[1],r[2]);return '<tr><td><b>'+r[0]+'</b><br><code>'+r[1]+'</code><br><code>'+r[2]+'</code></td><td>'+sw(tv('light',r[1]))+sw(tv('dark',r[1]))+'</td><td>'+sw(iv('light',r[2]))+sw(iv('dark',r[2]))+'</td><td><span class="same '+cls+'">'+lab+'</span></td></tr>'}).join('')}).join('');
 const roleTable='<div class="tablewrap"><table class="table cmp roles"><thead><tr><th>语义角色</th><th>客户端 · 浅 / 深</th><th>IDE · 浅 / 深</th><th>两端</th></tr></thead><tbody>'+roleRows+'</tbody></table></div>';
 const metrics=[['color','颜色'],['fontSize','字号'],['radius','圆角'],['spacing','间距'],['duration','动效时长'],['shadow','阴影']];
 const varTable='<div class="tablewrap"><table class="table cmp"><thead><tr><th>声明类型</th>'+ALL_SOURCES.map(([,n])=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+metrics.map(([k,n])=>'<tr><td><b>'+n+'</b></td>'+ALL_SOURCES.map(([s])=>{const r=varRate(s,k);return '<td><span class="rate"><i style="width:'+r+'%"></i></span><span class="rnum">'+r+'%</span></td>'}).join('')+'</tr>').join('')+'</tbody></table></div>';
 const scales=[['fontSize','字号'],['radius','圆角'],['spacing','间距'],['duration','动效时长']];
 const scaleTable='<div class="tablewrap"><table class="table cmp"><thead><tr><th>最常用取值</th>'+ALL_SOURCES.map(([,n])=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+scales.map(([k,n])=>'<tr><td><b>'+n+'</b></td>'+ALL_SOURCES.map(([s])=>'<td><div class="vchips">'+SCAN[s][k].top.slice(0,5).map(([v,c])=>'<span>'+fmtVal(k,v)+'<small>'+pct(c,SCAN[s][k].total)+'%</small></span>').join('')+'</div></td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const topv=(s,k)=>fmtVal(k,SCAN[s][k].top[0][0]);
 const obs=[
  '<b>品牌色不同</b>：客户端主按钮 '+tv('light','--md-brand-solid')+'，IDE 主按钮 '+iv('light','button.background')+'。',
  '<b>信息色语义不同</b>：IDE 的 <code>notificationsInfoIcon</code> 与 <code>editorInfo</code> 复用品牌紫 '+iv('light','notificationsInfoIcon.foreground')+'；客户端信息色为蓝 '+tv('light','--md-status-info')+'。',
  '<b>最常用圆角</b>：客户端 '+topv('client','radius')+'，IDE Agent 扩展 '+topv('ide-agent','radius')+'。',
  '<b>间距节奏一致</b>：三处源码最常用的间距都在 4 / 8 / 12 / 16px 之中。',
  '<b>动效时长</b>：客户端最常用 '+topv('client','duration')+'（对应 <code>--md-motion-state</code>），IDE Agent 扩展最常用 '+topv('ide-agent','duration')+'。',
  '<b>变量化集中在颜色</b>：两端颜色声明的变量引用率都在 '+Math.min(varRate('client','color'),varRate('ide-agent','color'))+'% 以上，间距和圆角基本直接写值。',
 ];
 return heading('两端对照','两端按同一套类目组织基础样式。下表比较定义、语义色、变量化程度与常用取值。',chip('客户端 '+versions.client)+chip('IDE '+versions.ide)+chip('统计口径见来源与口径'))+
  firstSection(section('类目与定义',defTable))+
  section('语义色对照',roleTable,'','只列两端都有对应键的角色。“一致”指浅深两色的差异都小于 3（RGB 距离），“接近”小于 28。')+
  section('变量引用率',varTable,'','使用 <code>var()</code> 的声明占同类声明的比例。')+
  section('常用取值',scaleTable)+
  section('观察','<ul class="notes">'+obs.map(t=>'<li>'+t+'</li>').join('')+'</ul>');
}
