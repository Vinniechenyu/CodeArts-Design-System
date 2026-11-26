const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ── 产品与页面 ─────────────────────────── */
const names={client:'码道客户端',ide:'码道 IDE'};
const bundles={client:'CodeArts.app',ide:'CodeArts Agent.app'};
const versions={client:'0.2.3',ide:'26.11.300'};
const packages={client:'CodeArts-0.2.3-arm64.zip',ide:'codearts-agent-26.11.300.zip'};
const FOUNDATIONS={
 client:[['colors','颜色'],['typography','字体'],['spacing','间距与尺寸'],['radius','圆角'],['shadows','阴影'],['motion','动效'],['icons','图标'],['tokens','全部变量']],
 ide:[['colors','颜色'],['syntax','语法着色'],['typography','字体'],['spacing','尺寸'],['icons','图标'],['tokens','全部变量']]
};
const CHECKS=[['screens','实屏对照'],['patterns','整窗样张'],['sources','来源与口径']];
const ALIASES={styles:'colors'};
let product='client',page='overview',index=null,mode='light';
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

/* ── 颜色定义（按用途分组；只列安装包里存在的键） ── */
const CLIENT_COLORS=[
 ['文字',[['--md-text-primary','主文字','标题、正文'],['--md-text-secondary','次文字','说明、未选中页签'],['--md-text-tertiary','三级文字','占位、辅助信息'],['--md-text-disabled','禁用文字',''],['--md-link','链接','']]],
 ['表面',[['--md-app-background','应用底色',''],['--md-surface-primary','主表面','内容区'],['--md-surface-secondary','次表面','分区底色'],['--md-surface-card','卡片',''],['--md-surface-modal','弹窗',''],['--md-surface-sidebar','侧栏','深色下不随强调色变化'],['--md-input-box-bg','任务输入框','']]],
 ['边框与焦点',[['--md-border-subtle','弱边框','卡片、分隔'],['--md-border-strong','强边框',''],['--md-divider','分隔线',''],['--md-control-border','控件边框',''],['--md-focus-border','焦点描边','']]],
 ['品牌与交互',[['--md-brand-solid','品牌实心','主按钮'],['--md-brand-solid-hover','品牌悬停',''],['--md-brand-soft','品牌浅底','选中项'],['--md-brand-on-soft','浅底上文字',''],['--md-brand-border','品牌描边',''],['--md-interaction-subtle','交互浅底','悬停']]],
];
const IDE_COLORS=[
 ['工作台表面',[['editor.background','编辑区',''],['sideBar.background','侧栏',''],['panel.background','面板',''],['activityBar.background','活动栏',''],['statusBar.background','状态栏',''],['titleBar.activeBackground','标题栏',''],['tab.activeBackground','当前页签',''],['tab.inactiveBackground','其他页签',''],['editorWidget.background','编辑器浮层','查找框等'],['quickInput.background','快速输入','命令面板'],['input.background','输入框','']]],
 ['文字',[['foreground','工作台前景','通用文字'],['editor.foreground','编辑器前景',''],['descriptionForeground','说明文字',''],['disabledForeground','禁用文字',''],['textLink.foreground','链接',''],['tab.activeForeground','当前页签文字',''],['tab.inactiveForeground','其他页签文字','']]],
 ['交互',[['button.background','主按钮',''],['button.hoverBackground','主按钮悬停',''],['button.foreground','主按钮文字',''],['button.secondaryBackground','次按钮',''],['focusBorder','焦点描边',''],['list.hoverBackground','列表悬停',''],['list.activeSelectionBackground','列表选中',''],['toolbar.hoverBackground','工具栏悬停','']]],
 ['编辑器',[['editor.selectionBackground','选区',''],['editor.lineHighlightBackground','当前行',''],['editorLineNumber.foreground','行号',''],['editorLineNumber.activeForeground','当前行号',''],['editorCursor.foreground','光标',''],['editor.findMatchBackground','当前匹配',''],['editor.findMatchHighlightBackground','其他匹配','']]],
 ['状态与徽标',[['errorForeground','错误文字',''],['editorError.foreground','编辑器错误',''],['editorWarning.foreground','编辑器警告',''],['editorInfo.foreground','编辑器信息',''],['badge.background','徽标',''],['activityBarBadge.background','活动栏徽标',''],['gitDecoration.addedResourceForeground','Git 新增',''],['gitDecoration.modifiedResourceForeground','Git 修改',''],['gitDecoration.deletedResourceForeground','Git 删除','']]],
];
function colorsPage(){
 const groups=isClient()?CLIENT_COLORS:IDE_COLORS;
 let h=heading('颜色',isClient()?'语义变量经层叠解析到最终色值。每行并列浅色与深色。':'工作台主题键在 CodeArts Light / Dark 两套主题中的取值。',
  chip(isClient()?'index-gSrgBPdy.css':'theme-defaults/themes/*_codeArts.json')+chip('当前预览：'+(mode==='dark'?'深色':'浅色')));
 h+=groups.map(([g,list],i)=>section(g,rows(list.map(r=>colorRow(...r)).join('')),'',i===0&&!isClient()?'未在主题文件中定义的键显示“未定义”，运行时回退 VS Code 内置默认值。':'').replace('class="section"',i===0?'class="section first"':'class="section"')).join('');
 if(isClient()){
  const st=[['等待','waiting'],['完成','completed'],['失败','failed']],parts=['bg','border','solid','text'];
  h+=section('任务状态','<div class="matrix" style="--cols:4"><div class="h"></div>'+parts.map(p=>'<div class="h">'+p+'</div>').join('')+st.map(([n,k])=>'<div class="rl">'+n+'</div>'+parts.map(p=>{const v=tv(mode,'--md-'+k+'-'+p);return '<div class="cell"><span class="swatch" style="--c:'+esc(v)+'"></span><code>'+esc(v)+'</code></div>'}).join('')).join('')+'</div>','--md-{waiting|completed|failed}-{bg|border|solid|text}');
  const acc=[['','默认紫'],['blue','蓝'],['yellow','黄'],['custom','自定义']],ak=[['--md-brand-solid','品牌实心'],['--md-brand-soft','品牌浅底'],['--md-brand-on-soft','浅底文字'],['--md-surface-sidebar','侧栏']];
  h+=section('强调色主题','<div class="matrix" style="--cols:4"><div class="h"></div>'+acc.map(([,n])=>'<div class="h">'+n+'</div>').join('')+ak.map(([k,n])=>'<div class="rl">'+n+'</div>'+acc.map(([a])=>{const v=tv(mode,k,a);return '<div class="cell"><span class="swatch" style="--c:'+esc(v)+'"></span><code>'+esc(v)+'</code></div>'}).join('')).join('')+'</div>','data-accent','自定义强调色的默认值回退为紫色，实际取值由用户运行时输入。深色下侧栏固定为紫色深色系。');
  h+=section('数据可视化','<div class="strip">'+['--md-viz-1','--md-viz-2','--md-viz-3','--md-viz-4','--md-viz-5','--md-viz-neutral'].map(k=>'<i title="'+k+' '+esc(tv(mode,k))+'" style="background:'+esc(tv(mode,k))+'"></i>').join('')+'</div>','--md-viz-1…5 · neutral');
  h+=section('代码与 Git',rows([['--md-code-syntax-keyword','关键字'],['--md-code-syntax-string','字符串'],['--md-code-syntax-number','数字'],['--md-code-syntax-comment','注释'],['--md-git-added','Git 新增'],['--md-git-modified','Git 修改'],['--md-git-deleted','Git 删除'],['--md-git-untracked','Git 未跟踪']].map(([k,n])=>colorRow(k,n)).join('')));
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
 return heading('语法着色','tokenColors 规则按 scope 合并两套主题；一套主题缺少的规则显示“未定义”。',chip('浅色 '+L.length+' 条')+chip('深色 '+D.length+' 条')+chip('合并 '+list.length+' 个 scope'))+'<section class="section first">'+rows(body)+'</section>';
}

/* ── 字体 ─────────────────────────────── */
const ROLE={heading:'标题',copy:'正文',label:'标签',button:'按钮',mono:'等宽'};
function typographyPage(){
 if(!isClient()){
  const stacks=[['工作台 · 简体中文','.mac:lang(zh-Hans)','-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif'],['工作台 · 默认','.mac','-apple-system, BlinkMacSystemFont, sans-serif']];
  const sizes=[['行内模式选择器','12px / 18px','.inline-chat-select-selector · InlineChat-Aw40SQHa.css',12,18],['计数徽标','11px / 11px','.monaco-count-badge · workbench.desktop.main.css',11,11],['快捷键键帽','11px','.monaco-keybinding-key · workbench.desktop.main.css',11,14],['工作台工具栏','11px','.monaco-action-bar .action-label · workbench.desktop.main.css',11,14]];
  return heading('字体','IDE 主题文件不含字号变量。以下为工作台字体栈与组件规则中的字号。',chip('workbench.desktop.main.css'))+
   section('字体栈',rows(stacks.map(([n,sel,f])=>plainRow('<span class="aa" style="font-family:'+esc(f)+'">Ag</span>',n,sel,f,['macOS'])).join(''),['平台'],'--vals:90px')).replace('class="section"','class="section first"')+
   section('组件字号',rows(sizes.map(([n,v,src,fs,lh])=>plainRow('<span style="font-size:'+fs+'px;line-height:'+lh+'px">码道 Aa</span>',n,'',src,[v],'wide-spec')).join(''),['字号 / 行高'],'--vals:120px'),'','仅列出能在安装包规则中逐字找到的值。');
 }
 const r=tokenEnv('light');const roles=Object.keys(r).filter(k=>/^--md-typography-.+-font-size$/.test(k)).map(k=>k.replace('--md-typography-','').replace('-font-size',''));
 const get=(t,p)=>tv('light','--md-typography-'+t+'-'+p);
 const body=roles.map(t=>{const[g,n]=t.split('-');const fs=get(t,'font-size'),lh=get(t,'line-height'),fw=get(t,'font-weight'),ls=get(t,'letter-spacing'),ff=get(t,'font-family');
  return '<div class="row wide-spec"><div class="spec"><span class="typespec" style="font:'+fw+' '+fs+'/'+lh+' '+esc(ff)+';letter-spacing:'+ls+'">'+(g==='mono'?'const task = 42':'码道让任务更快完成')+'</span></div><div class="meta"><b>'+ROLE[g]+' '+n+'</b><code>--md-typography-'+t+'-*</code></div><div class="vals one"><span>'+parseFloat(fs)+' / '+parseFloat(lh)+' · '+fw+(ls&&ls!=='0px'?' · '+ls:'')+'</span></div></div>'}).join('');
 const weights=['regular','medium','semibold'].map(w=>plainRow('<span style="font-weight:'+tv('light','--md-font-weight-'+w)+';font-size:17px">Aa</span>',w,'--md-font-weight-'+w,'',[tv('light','--md-font-weight-'+w)])).join('');
 const fams=[['--md-font-sans','无衬线'],['--md-font-mono','等宽']].map(([k,n])=>plainRow('<span class="aa" style="font-family:'+esc(tv('light',k))+'">Ag</span>',n,k,tv('light',k),['全平台'])).join('');
 return heading('字体','排版变量不随主题变化。',chip(roles.length+' 个排版角色')+chip('index-gSrgBPdy.css'))+
  '<section class="section first">'+rows(body,['字号 / 行高 · 字重 · 字距'],'--vals:200px')+'</section>'+
  section('字重',rows(weights,['值'],'--vals:80px'))+section('字体族',rows(fams,['适用'],'--vals:80px'));
}

/* ── 间距与尺寸 ─────────────────────────── */
const GEOMETRY={
 client:[['发送按钮','24 × 24 · 圆角 6','.input-box .mc-button.mc-button-simple','InputBox-B1_8PL03.css'],['任务输入框','圆角 16 · 边框 2px 透明','.input-box','InputBox-B1_8PL03.css'],['弹窗按钮','高 32 · 左右 16 · 圆角 8','.create-workspace-btn','InputBox-B1_8PL03.css'],['工具栏按钮','高 32 · 左右 14 · 圆角 8','.toolbar-create-btn','PlansView-wEGoP-Qt.css'],['图标按钮','32 × 32','.toolbar-icon-btn','PlansView-wEGoP-Qt.css'],['创建工作区弹窗','宽 400 · 圆角 16 · 内边距 24 24 20','.create-workspace-dialog','InputBox-B1_8PL03.css'],['卡片网格','单列最小 280','minmax(var(--card-min-width, 280px), 1fr)','CardGrid-FitoeLYC.css']],
 ide:[['行内模式选择器','高 20 · 内边距 1 2 1 6','.inline-chat-select-selector','InlineChat-Aw40SQHa.css'],['图标操作项','最小 32 × 32','.operate-container','CreateAgentDialog-DUG7zeBV.css'],['对话操作栏','高 78 · 内边距 16 18','.bottom-operate-container','SnapChat-DqA1clga.css'],['审批面板','宽 320 · 圆角 8 · 内边距 12 0','.approval-panel','ApprovalModeSelect-0Nku7Ulb.css'],['上下文标签','内边距 1 4 · 圆角 4','.module-tag-item','ModuleTagsBar-CQPEcMUe.css'],['计数徽标','最小 18 × 18 · 圆角 11 · 内边距 3 5','.monaco-count-badge','workbench.desktop.main.css'],['快捷键键帽','圆角 3 · 内边距 1 2 2 2','.monaco-keybinding-key','workbench.desktop.main.css'],['工作台工具栏按钮','内边距 3 · 圆角 5','.monaco-action-bar .action-label','workbench.desktop.main.css']]
};
function geometryTable(){return '<div class="tablewrap"><table class="table"><thead><tr><th>控件</th><th>尺寸（px）</th><th>出处</th></tr></thead><tbody>'+GEOMETRY[product].map(([n,v,sel,f])=>'<tr><td>'+n+'</td><td class="num" style="text-align:left">'+v+'</td><td><code>'+esc(sel)+'</code><br><small class="tag">'+f+'</small></td></tr>').join('')+'</tbody></table></div>'}
function spacingPage(){
 if(!isClient())return heading('尺寸','IDE 主题未定义间距或圆角变量。以下为组件规则中的固定尺寸。',chip('静态资源抽取'))+'<section class="section first">'+geometryTable()+'</section>';
 const keys=Object.keys(tokenEnv('light')).filter(k=>/^--md-spacing-\d+$/.test(k));
 const body=keys.map(k=>{const v=tv('light',k);return plainRow('<span class="bar" style="width:'+v+'"></span>',v,k,'',[(parseFloat(v)/16)+'rem'])}).join('');
 return heading('间距与尺寸','4px 基准，共 '+keys.length+' 级。',chip('--md-spacing-base: '+tv('light','--md-spacing-base')))+
  '<section class="section first">'+rows(body,['rem'],'--spec:72px;--vals:80px')+'</section>'+
  section('控件尺寸',geometryTable(),'','取自组件规则原文。')+
  section('一致性观察','<ul class="notes"><li><b>32px 高按钮的水平内边距并存两种取值</b>：弹窗与变更栏为 16px（<code>.create-workspace-btn</code>、<code>.changes-bar__btn</code>），工具栏与代码库为 14px（<code>.toolbar-create-btn</code>、<code>.codebase-btn</code>）。</li></ul>');
}
function radiusPage(){
 const keys=Object.keys(tokenEnv('light')).filter(k=>k.startsWith('--md-rounded-'));
 return heading('圆角','圆角变量不随主题变化。',chip(keys.length+' 级'))+'<section class="section first">'+rows(keys.map(k=>{const v=tv('light',k);return plainRow('<span class="radius" style="border-radius:'+(parseFloat(v)>100?'999px':v)+'"></span>',k.replace('--md-rounded-',''),k,'',[v])}).join(''),['值'],'--vals:90px')+'</section>';
}
function shadowsPage(){
 const keys=['--md-elevation-1','--md-elevation-2','--md-elevation-3','--md-elevation-shadow-xs','--md-elevation-shadow-xs-2','--md-elevation-shadow-sm','--md-elevation-shadow-sm-2','--md-elevation-shadow-md','--md-elevation-shadow-lg'];
 return heading('阴影','层级阴影在深色下加深不透明度。',chip(keys.length+' 个'))+'<section class="section first">'+rows(keys.map(k=>'<div class="row wide-spec" style="grid-template-columns:72px minmax(0,1fr)"><div class="spec" style="display:grid;place-items:center;height:48px"><span class="shadow" style="box-shadow:'+esc(tv(mode,k))+'"></span></div><div class="meta"><b>'+k.replace('--md-elevation-','')+'</b><code>'+k+'</code><small>浅色　'+esc(tv('light',k))+'</small><small>深色　'+esc(tv('dark',k))+'</small></div></div>').join(''),[])+'</section>';
}
function curveSVG(ease){const m=ease.match(/cubic-bezier\(([^)]+)\)/);if(!m)return '';const [a,b,c,d]=m[1].split(',').map(Number);const P=(x,y)=>(2+x*32).toFixed(1)+' '+(34-y*32).toFixed(1);return '<svg class="curve" viewBox="0 0 36 36"><path class="axis" d="M2 34H34M2 34V2"/><path d="M'+P(0,0)+' C'+P(a,b)+' '+P(c,d)+' '+P(1,1)+'"/></svg>'}
function motionPage(){
 const ease=tv('light','--md-motion-easing');
 const dur=[['instant','即时'],['state','状态切换'],['popover','弹出层'],['overlay','遮罩层'],['theme-switch','主题切换']];
 return heading('动效','时长与缓动不随主题变化。悬停各行可预览。',chip('--md-motion-*'))+
  section('缓动',rows(plainRow(curveSVG(ease),'标准缓动','--md-motion-easing','',[ease]),['值'],'--vals:220px')).replace('class="section"','class="section first"')+
  section('时长',rows(dur.map(([k,n])=>plainRow('<span class="track" style="--d:'+tv('light','--md-motion-'+k)+';--ease:'+ease+'"><i></i></span>',n,'--md-motion-'+k,'',[tv('light','--md-motion-'+k)])).join(''),['值'],'--spec:52px;--vals:90px'));
}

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

/* ── 组件 ─────────────────────────────── */
const groupsOf=()=>[...new Set(entries().map(c=>c.group))];
function stageBg(m){return isClient()?tv(m,'--md-surface-primary'):LIB.themes[m].colors['editor.background']}
function compCard(c,i){
 const flags=[c.captured?chip('实屏补录'):'',c.calibrated?chip('含实屏校准','warn'):''].join('');
 const bg=stageBg(mode);
 return '<a class="ccard" href="#'+product+'/components/'+i+'"><div class="preview" style="'+(bg?'background-color:'+bg+';--fade:'+bg:'')+'">'+stage(i)+'</div><div class="body"><div class="t"><b>'+esc(c.name)+'</b>'+chip(c.group)+'</div><p>'+esc(c.note)+'</p>'+(flags?'<div class="flags">'+flags+'</div>':'')+'</div></a>';
}
let compFilter='';
function componentsPage(){
 const gs=groupsOf(),list=entries();
 const f=gs.includes(compFilter)?compFilter:'';
 return heading('组件',(isClient()?'客户端界面':'IDE 工作台与 Agent 扩展')+'中抽取的组件样张，样式规则取自安装包原文。',chip(list.length+' 个')+chip(list.filter(c=>c.calibrated).length+' 个含实屏校准','warn'))+
  '<div class="filters" role="group" aria-label="按用途筛选"><button data-f="" aria-pressed="'+(!f)+'">全部<span>'+list.length+'</span></button>'+gs.map(g=>'<button data-f="'+esc(g)+'" aria-pressed="'+(f===g)+'">'+g+'<span>'+list.filter(c=>c.group===g).length+'</span></button>').join('')+'</div>'+
  '<div class="cards">'+list.map((c,i)=>!f||c.group===f?compCard(c,i):'').join('')+'</div>';
}
let stageMode=null,detailTab='preview';
function componentDetail(i){
 const c=entries()[i],m=stageMode||mode,list=entries();
 const bg=stageBg(m);
 const src=c.source.split('/').pop();
 const code='<div class="codepane"><div><h4>引用</h4><pre>'+esc('<codearts-component product="'+product+'" name="'+c.name+'"></codearts-component>')+'</pre></div><div><h4>结构</h4><pre>'+esc(c.html)+'</pre></div><div><h4>安装包规则 '+chip(c.rules.length+' 条')+chip(esc(src))+'</h4><pre>'+esc(c.rules.map(r=>r.selector+' {\n  '+r.declarations.trim().replace(/\n\s*/g,'\n  ')+'\n}').join('\n\n'))+'</pre></div>'+(c.runtimeCSS?'<div><h4>实屏校准覆盖 '+chip('文档侧补录，非安装包原文','warn')+'</h4><pre>'+esc(c.runtimeCSS)+'</pre></div>':'')+'</div>';
 const caps=SCREENS.filter(sc=>sc.prod===product&&sc.items.some(it=>it.comp===c.name));
 const prev=list[i-1],next=list[i+1];
 return '<header class="pagehead"><h1>'+esc(c.name)+'</h1><p class="lead">'+esc(c.note)+'</p><div class="chips">'+chip(c.group,'brand')+chip('<code>'+esc(c.source)+'</code>')+(c.captured?chip('实屏补录'):'')+(c.calibrated?chip('含实屏校准','warn'):'')+'</div></header>'+
  '<div class="toolbar"><div class="seg" role="group" aria-label="视图"><button data-tab="preview" aria-pressed="'+(detailTab==='preview')+'">预览</button><button data-tab="code" aria-pressed="'+(detailTab==='code')+'">代码</button></div><span class="spacer"></span><div class="seg" role="group" aria-label="样张主题"><button data-stage="light" aria-pressed="'+(m==='light')+'">浅色</button><button data-stage="dark" aria-pressed="'+(m==='dark')+'">深色</button></div></div>'+
  '<div class="stagebox">'+(detailTab==='preview'?'<div class="stage" data-theme="'+m+'" style="'+(bg?'--stagebg:'+bg:'')+'"><codearts-component product="'+product+'" theme="'+m+'" name="'+esc(c.name)+'"></codearts-component></div>':code)+'</div>'+
  (caps.length?section('已采集状态','<div class="proof">'+caps.map(sc=>link('screens/'+sc.key+'/'+sc.items.findIndex(it=>it.comp===c.name),esc(sc.title)+' · '+(sc.theme==='dark'?'深色':'浅色'),'pill')).join('')+'</div>'):'')+
  '<nav class="pager">'+(prev?link('components/'+(i-1),'<small>上一个</small>← '+esc(prev.name)):'<span></span>')+(next?link('components/'+(i+1),'<small>下一个</small>'+esc(next.name)+' →','next'):'')+'</nav>';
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
  shadows:'<span class="shadow" style="width:70px;height:40px;box-shadow:'+esc(isClient()?tv(mode,'--md-elevation-3'):'none')+'"></span>',
  motion:curveSVG(isClient()?tv('light','--md-motion-easing'):'cubic-bezier(.2,0,0,1)').replace('class="curve"','class="curve" style="width:52px;height:52px"'),
  icons:'<span style="font-family:'+product+'Icons;font-size:24px;letter-spacing:10px">'+(isClient()?['E002','E00A','E010','E020']:['ea60','eb51','ea7f','eb06']).map(c=>'&#x'+c+';').join('')+'</span>',
  tokens:'<code style="font-size:12px;color:var(--muted)">'+(isClient()?'--md-brand-solid':'editor.background')+'</code>'
 };
 const counts={
  colors:isClient()?Object.keys(T).filter(k=>k.startsWith('--md-')&&!/^--md-(raw|accent|typography)-/.test(k)&&(isColor(tv('light',k))||isColor(tv('dark',k)))).length+' 个语义色':Object.keys(LIB.themes[mode].colors).length+' 键',
  syntax:LIB.themes[mode].tokenColors.length+' 条',
  typography:isClient()?Object.keys(T).filter(k=>/^--md-typography-.+-font-size$/.test(k)).length+' 个角色':'2 个字体栈',
  spacing:isClient()?Object.keys(T).filter(k=>/^--md-spacing-\d+$/.test(k)).length+' 级':GEOMETRY.ide.length+' 项',
  radius:isClient()?Object.keys(T).filter(k=>k.startsWith('--md-rounded-')).length+' 级':'',
  shadows:'9 个',motion:'6 个',
  icons:Object.keys(LIB.icons[product]).length+' 个',
  tokens:allTokens().length+' 个'
 };
 const tiles=FOUNDATIONS[product].map(([k,n])=>'<a class="tile" href="#'+product+'/'+k+'"><div class="vis">'+vis[k]+'</div><div class="cap"><b>'+n+'</b><span>'+counts[k]+'</span></div></a>').join('');
 const list=entries();
 const comps=list.slice(0,isClient()?6:6).map((c,i)=>compCard(c,i)).join('');
 const scs=screensOf(),marks=scs.reduce((n,s)=>n+s.items.length,0);
 return heading(names[product],isClient()?'面向任务、工作区与资源管理的桌面客户端。':'基于 VS Code 工作台、内置 CodeArts Agent 对话扩展的 IDE。')+
  '<div class="facts"><div><span>版本</span><b>'+versions[product]+'</b><code>'+bundles[product]+'</code></div><div><span>主题</span><b>'+(isClient()?'2 × 4':'2')+'</b><code>'+(isClient()?'明暗 × 紫 / 蓝 / 黄 / 自定义':'CodeArts Light / Dark')+'</code></div><div><span>组件</span><b>'+list.length+'</b><code>'+groupsOf().length+' 类用途</code></div><div><span>实屏</span><b>'+scs.length+'</b><code>'+marks+' 处标注</code></div></div>'+
  section('基础样式','<div class="tiles">'+tiles+'</div>')+
  section('组件','<div class="cards">'+comps+'</div>',link('components','全部 '+list.length+' 个 →'))+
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
   '<tr><td>图标名称</td><td class="num">'+Object.keys(LIB.icons.client).length+' + '+Object.keys(LIB.icons.ide).length+'</td><td>IDE 与 product-icon.json 一致</td></tr>'+
   '</tbody></table></div>')+
  section('未收录','<ul class="notes"><li><b>TinyVue 组件库变量 --tv-*（388 个）</b>：第三方组件库自带，不属于产品语义层。</li><li><b>--vscode-sash-*、--custom-base-*（3 个）</b>：零散的局部变量。</li><li><b>用户设置与运行时注入样式</b>：静态资源之外的覆盖不在抽取范围内，IDE 主题未定义的键在运行时回退 VS Code 内置默认值。</li></ul>')+
  section('实屏核对口径','<div class="callout"><b>'+allItems.length+' 处标注 × '+props+' 项属性 = '+allItems.length*props+' 项全部一致</b>。其中 '+calibrated+' 处所在组件带有“实屏校准覆盖”，这部分一致来自按截图回填的样式，不能独立证明安装包样式；其余 '+(allItems.length-calibrated)+' 处只使用安装包规则，可视为独立验证。</div><p class="src">核对属性：字号、字重、圆角、内边距、文字色、背景色、行高、顶边框。截图均来自指定版本启动后的内容窗口，账号标识已遮盖。</p>')+
  section('文档侧推断','<ul class="notes"><li><b>IDE 组件样张的 DevUI 变量</b>：<code>--devui-*</code> 到 <code>--vscode-*</code> 的映射由文档指定（library/components.js），安装包运行时的实际映射未从静态资源中取得。</li><li><b>整窗样张的窗口外框</b>：标题栏、分隔线等外框色为文档侧取值，只用于定位比对。</li><li><b>组件用途分组</b>：按界面用途归类，属于文档组织，不来自产品源码。</li></ul>')+
  section('修订记录','<ul class="notes"><li><b>深色强调色侧栏</b>：源码在 <code>[data-theme=dark][data-accent=blue|yellow|custom]</code> 上把 <code>--md-surface-sidebar</code> 锁定为紫色深色系，此前误记为跟随强调色，已修正 data.js、tokens.css、tokens.json。</li><li><b>组件分组</b>：原“实屏补录”分组改为标记，组件按用途归入既有分组。</li></ul>');
}

/* ── 侧栏 / 顶栏 / 搜索 ─────────────────── */
function sidebar(){
 const cur=k=>k===page+(page==='components'&&index!==null?'/'+index:'')||(k==='screens'&&page==='screens');
 const a=(path,label,n='')=>'<a href="#'+product+'/'+path+'"'+(cur(path)?' aria-current="page"':'')+'><span>'+label+'</span>'+(n!==''?'<span class="n">'+n+'</span>':'')+'</a>';
 const fOpen=FOUNDATIONS[product].some(([k])=>k===page)||page==='overview';
 const comp=groupsOf().map(g=>'<span class="grouplabel">'+g+'</span>'+entries().map((c,i)=>c.group===g?a('components/'+i,esc(c.name)):'').join('')).join('');
 return '<div class="brand"><img class="mark" src="library/assets/codearts-ide-logo.svg" alt="" width="24" height="24">码道设计系统</div>'+
  '<div class="seg" role="group" aria-label="产品">'+Object.keys(names).map(p=>'<button data-product="'+p+'" aria-pressed="'+(p===product)+'">'+(p==='client'?'客户端':'IDE')+'</button>').join('')+'</div>'+
  '<button class="searchbtn" id="openSearch"><span>搜索</span><kbd>⌘K</kbd></button>'+
  '<nav class="nav">'+a('overview','概览')+
  '<details open><summary>基础样式</summary><div class="sub">'+FOUNDATIONS[product].map(([k,n])=>a(k,n)).join('')+'</div></details>'+
  '<details '+(page==='components'||!fOpen?'open':'open')+'><summary>组件<span class="n">'+entries().length+'</span></summary><div class="sub">'+a('components','全部组件')+comp+'</div></details>'+
  '<details open><summary>校验</summary><div class="sub">'+a('screens','实屏对照',screensOf().length)+a('patterns','整窗样张')+a('sources','来源与口径')+'</div></details></nav>'+'<a class="legacy" href="https://vinniechenyu.github.io/CodeArts-Design-System/design-system.html" target="_blank" rel="noopener"><span>旧版规范 v1.4</span><span>↗</span></a>';
}
function crumbs(){
 let c='<a href="#'+product+'/overview">'+names[product]+'</a>';
 if(page!=='overview'){c+='<span class="sep">/</span>'+(index!==null&&page==='components'?link('components','组件')+'<span class="sep">/</span><b>'+esc(entries()[index].name)+'</b>':'<b>'+sectionName(page)+'</b>')}
 return '<button class="menubtn" id="menu" aria-label="打开导航"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><div class="crumbs">'+c+'</div><div class="seg" role="group" aria-label="主题"><button data-mode="light" aria-pressed="'+(mode==='light')+'" title="浅色" aria-label="浅色"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg></button><button data-mode="dark" aria-pressed="'+(mode==='dark')+'" title="深色" aria-label="深色"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/></svg></button></div>';
}
function searchIndex(){
 const out=[];
 for(const p of Object.keys(names)){
  const P=names[p];out.push([P+' · 概览',p+'/overview','页面']);
  FOUNDATIONS[p].concat(CHECKS).forEach(([k,n])=>out.push([n,p+'/'+k,P]));
  out.push(['组件',p+'/components',P]);
  LIB.components[p].forEach((c,i)=>out.push([c.name,p+'/components/'+i,P+' · '+c.group]));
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
 let [p,g,n,mk]=location.hash.slice(1).split('/');
 product=p in names?p:'client';g=ALIASES[g]||g;
 const valid=['overview','components'].concat(FOUNDATIONS[product].map(([k])=>k),CHECKS.map(([k])=>k));
 page=valid.includes(g)?g:'overview';
 index=page==='components'&&n!==undefined&&entries()[Number(n)]?Number(n):null;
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
 else if(page==='sources')main.innerHTML=sourcesPage();
 else if(page==='screens'){main.innerHTML=reviewView(n);const m=Number(mk);inspectMark(Number.isInteger(m)&&m>=0&&m<document.querySelectorAll('.reviewtabs button').length?m:0)}
 else if(page==='patterns')windowReview(n);
 else if(index!==null){main.innerHTML=componentDetail(index);const st=main.querySelector('.stagebox .stage');if(st&&isClient()){const m=stageMode||mode;for(const [k,v] of Object.entries(tokenEnv(m)))st.style.setProperty(k,v);st.style.setProperty('--stagebg',tv(m,'--md-surface-primary'))}}
 else main.innerHTML=componentsPage();
 fitPreviews();
 document.title=(index!==null?entries()[index].name:sectionName(page))+' · '+names[product]+' · 码道设计系统';
}
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 if(t.dataset.product){location.hash=t.dataset.product+'/'+(page==='components'&&index!==null?'components':(FOUNDATIONS[t.dataset.product].some(([k])=>k===page)||['overview','components'].concat(CHECKS.map(([k])=>k)).includes(page)?page:'overview'))}
 else if(t.dataset.mode){setMode(t.dataset.mode)}
 else if(t.dataset.stage){stageMode=t.dataset.stage;render()}
 else if(t.dataset.tab){detailTab=t.dataset.tab;render()}
 else if('f' in t.dataset){compFilter=t.dataset.f;render()}
 else if(t.id==='openSearch')openSearch();
 else if(t.id==='menu')document.body.classList.toggle('navopen');
});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#cmdk').hidden?openSearch():closeSearch()}else if(e.key==='Escape'&&!$('#cmdk').hidden)closeSearch()});
$('#cmdk').addEventListener('click',e=>{if(e.target.id==='cmdk')closeSearch()});
$('.scrim')?.addEventListener('click',()=>document.body.classList.remove('navopen'));
function setMode(m){mode=m;stageMode=null;document.documentElement.dataset.theme=m;try{localStorage.setItem('codearts-ds-theme',m)}catch{};render()}
(()=>{let m=null;try{m=localStorage.getItem('codearts-ds-theme')}catch{};if(!m)m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';mode=m;document.documentElement.dataset.theme=m})();
window.addEventListener('hashchange',()=>{stageMode=null;render();window.scrollTo(0,0)});
render();
