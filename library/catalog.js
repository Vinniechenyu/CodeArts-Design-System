/* 组件库：以安装包全量清单（inventory.js）为主体。
 * 已制作样张的条目渲染真实样张；其余条目按根规则生成样式摘要，并列出安装包原始规则。
 * 分类参照 affectUI：Agent 组件（含子类）/ 基础组件 / 导航与布局 / 编辑器 / 数据展示 / 业务模块。 */

const CATS=['Agent 组件','基础组件','导航与布局','编辑器','数据展示','业务模块'];
const AGENT_SUBS=['对话消息','输入与指令','思考与执行','工具与产物','审批与权限','上下文与模型','能力扩展'];
const CAT_NOTE={'Agent 组件':'对话、指令、思考执行、工具调用、审批与上下文等 Agent 交互单元。','基础组件':'按钮、输入、选择、菜单、弹窗、标签、空状态等通用控件。','导航与布局':'侧栏、页头、工具栏、面板等界面框架。','编辑器':'代码编辑器内的浮层与装饰（仅 IDE）。','数据展示':'卡片、列表、表格、树、图表与记录。','业务模块':'设置、登录、项目、代码库等具体业务页面中的组件。'};
const inv=()=>INVENTORY[product];
const specInv=(p,i)=>{const it=INVENTORY[p].find(x=>(x.specs||[]).includes(i));return it?it.id:0};
const catsOf=()=>CATS.filter(c=>inv().some(x=>x.cat===c));
const hasSpec=it=>!!(it.specs&&it.specs.length);
const specOf=it=>hasSpec(it)?LIB.components[product][it.specs[0]]:null;
const fileName=f=>f.split('/').pop();
const compHref=(it)=>'#'+product+'/components/'+it.id;
const catHref=(c,s)=>'#'+product+'/components/cat/'+encodeURIComponent(c)+(s?'/'+encodeURIComponent(s):'');

/* IDE 变量：组件原文引用 --vscode-* 与 --devui-*，样张与摘要都按当前主题注入 */
function ideVars(m){
 return Object.entries(LIB.themes[m].colors).map(([k,v])=>'--vscode-'+k.replaceAll('.','-')+':'+v).join(';')+
  ';--devui-text:var(--vscode-foreground);--devui-aide-text:var(--vscode-descriptionForeground);--devui-brand:var(--vscode-button-background);--devui-list-item-hover-bg:var(--vscode-list-hoverBackground);--devui-disabled-text:var(--vscode-disabledForeground);--devui-icon-fill:var(--vscode-foreground);--devui-area:var(--vscode-list-hoverBackground);--devui-base-bg:var(--vscode-editor-background);--devui-dividing-line:var(--vscode-editorGroup-border);--devui-line:var(--vscode-checkbox-border);--devui-font-size:13px;--devui-font-size-sm:13px;--devui-font-size-md:13px;--devui-font-size-sub-title:12px;--devui-font-size-icon:17px;--devui-font-size-title:14px;--dev-mate-font-size:13px;--dev-mate-font-size-btn:13px;--dev-mate-font-size-title:15px;--dev-mate-gap-size:9px;--devui-gray-20:var(--vscode-sideBar-background);--devui-gray-10:var(--vscode-editor-background);--devui-text-weak:var(--vscode-descriptionForeground);--devui-text-size:12px;color:var(--vscode-foreground);'+(typeof IDE_RUNTIME==='undefined'?'':Object.entries(IDE_RUNTIME[m]).map(([k,v])=>k+':'+v).join(';'));
}

/* ── 样式摘要 ─────────────────────────── */
const VISUAL=/^(background|background-color|background-image|border|border-(top|right|bottom|left)|border-(top|right|bottom|left)-(color|width|style)|border-color|border-width|border-style|border-radius|padding|padding-(top|right|bottom|left)|color|font-size|font-weight|line-height|letter-spacing|box-shadow|height|min-height|width|min-width|max-width|gap|display|align-items|justify-content|flex-direction|text-align|font-family)$/;
function rootDecls(it){
 const root=it.roots[0],out={};
 const re=new RegExp('(^|\\s|>)\\.'+root.replace(/[-]/g,'\\-')+'(\\[data-v-[0-9a-f]+\\])*$');
 for(const [sel,decl] of it.rules){
  const first=sel.split(',')[0].trim();
  if(!re.test(first))continue;
  for(const d of decl.split(';')){const i=d.indexOf(':');if(i<0)continue;const p=d.slice(0,i).trim().toLowerCase(),v=d.slice(i+1).replace('!important','').trim();if(p&&v&&!(p in out))out[p]=v}
 }
 return out;
}
function summaryStyle(d){
 const st=[];
 for(const [p,v] of Object.entries(d)){
  if(!VISUAL.test(p))continue;
  if(/url\(/.test(v))continue;
  if(p==='display'&&!/flex|grid|inline/.test(v))continue;
  if(/^(width|min-width|max-width)$/.test(p)&&(/%|vw|calc|auto/.test(v)||parseFloat(v)>380))continue;
  if(/height/.test(p)&&(/%|vh|calc/.test(v)||parseFloat(v)>180))continue;
  st.push(p+':'+v);
 }
 return st.join(';');
}
const DIGEST_KEYS=[['background','背景'],['background-color','背景'],['border','边框'],['border-radius','圆角'],['padding','内边距'],['font-size','字号'],['font-weight','字重'],['line-height','行高'],['color','文字'],['height','高'],['gap','间距'],['box-shadow','阴影']];
function digest(d,n=5){const seen=new Set();return DIGEST_KEYS.filter(([k,l])=>d[k]&&!seen.has(l)&&seen.add(l)).slice(0,n).map(([k,l])=>'<span><small>'+l+'</small>'+esc(d[k].length>34?d[k].slice(0,34)+'…':d[k])+'</span>').join('')}
function specCard(it){
 const d=rootDecls(it);
 return '<div class="speccard"><b>'+esc(it.name)+'</b><code>.'+esc(it.roots[0])+'</code><div class="sdigest">'+(Object.keys(d).length?digest(d,6):'<span><small>根规则</small>无可视声明</span>')+'</div></div>';
}
function summaryPreview(it){
 const d=rootDecls(it),st=summaryStyle(d);
 if(buildSkeleton(it).length>40)return '<div class="summary skel"><codearts-skeleton product="'+product+'" item="'+it.id+'"></codearts-skeleton></div>';
 return '<div class="summary"><div class="sbox" style="'+esc(st)+'"><span class="sname">'+esc(it.name)+'</span></div>'+(Object.keys(d).length?'<div class="sdigest">'+digest(d)+'</div>':'<div class="sdigest"><span><small>根规则</small>无可视声明</span></div>')+'</div>';
}

/* ── 卡片 ─────────────────────────────── */
function stageBg(m){return isClient()?tv(m,'--md-surface-primary'):LIB.themes[m].colors['editor.background']}
function invCard(it){
 const sp=specOf(it),bg=stageBg(mode);
 const prev=sp?'<codearts-component product="'+product+'" theme="'+mode+'" name="'+esc(sp.name)+'"></codearts-component>':specCard(it);
 const flags=[sp?chip('样张','brand'):chip('规格卡'),it.variants&&it.variants.length?chip('变体 ×'+(it.variants.length+1)):'',sp&&sp.calibrated?chip('含实屏校准','warn'):''].join('');
 return '<a class="ccard'+(sp?'':' nospec')+'" href="'+compHref(it)+'"><div class="preview" style="background-color:'+bg+';--fade:'+bg+'">'+prev+'</div><div class="body"><div class="t"><b>'+esc(it.name)+'</b>'+chip(it.sub||it.cat)+'</div><p><code>.'+esc(it.roots[0])+'</code> · '+esc(fileName(it.file))+' · '+it.ruleTotal+' 条规则</p><div class="flags">'+flags+'</div></div></a>';
}
let compQuery='',specOnly=false;
function componentsPage(cat,sub){
 const all=inv(),cats=catsOf();
 cat=cats.includes(cat)?cat:'';sub=cat==='Agent 组件'&&AGENT_SUBS.includes(sub)?sub:'';
 const q=compQuery.trim().toLowerCase();
 const pass=it=>(!cat||it.cat===cat)&&(!sub||it.sub===sub)&&(!specOnly||hasSpec(it))&&(!q||(it.name+' '+it.roots.join(' ')+' '+it.file).toLowerCase().includes(q));
 const list=all.filter(pass);
 const tabs='<div class="cattabs" role="tablist"><a role="tab" aria-selected="'+(!cat)+'" href="#'+product+'/components">全部<span>'+all.length+'</span></a>'+cats.map(c=>'<a role="tab" aria-selected="'+(cat===c)+'" href="'+catHref(c)+'">'+c+'<span>'+all.filter(x=>x.cat===c).length+'</span></a>').join('')+'</div>';
 const subs=cat==='Agent 组件'?'<div class="filters"><a class="fchip" aria-pressed="'+(!sub)+'" href="'+catHref(cat)+'">全部<span>'+all.filter(x=>x.cat===cat).length+'</span></a>'+AGENT_SUBS.map(s=>'<a class="fchip" aria-pressed="'+(sub===s)+'" href="'+catHref(cat,s)+'">'+s+'<span>'+all.filter(x=>x.sub===s).length+'</span></a>').join('')+'</div>':'';
 const tools='<div class="comptools"><input id="compq" placeholder="搜索名称、类名或文件" value="'+esc(compQuery)+'" aria-label="搜索组件"><label><input type="checkbox" id="speconly" '+(specOnly?'checked':'')+'> 只看有样张的</label><span class="tag">'+list.length+' 个</span></div>';
 const groups=(cat?[cat]:cats).flatMap(c=>c==='Agent 组件'&&!sub?AGENT_SUBS.map(s=>[c,s]):[[c,sub]]);
 const body=groups.map(([c,s])=>{const xs=list.filter(it=>it.cat===c&&(!s||it.sub===s));if(!xs.length)return '';return '<section class="section"><div class="sechead"><h2>'+(s?c+' · '+s:c)+'</h2><span class="aside">'+xs.length+' 个</span></div>'+(!s||!cat?'':'')+'<div class="cards">'+xs.map(invCard).join('')+'</div></section>'}).join('')||'<p class="tag">无匹配组件</p>';
 const nSpec=all.filter(hasSpec).length;
 return heading('组件',(isClient()?'码道客户端渲染进程':'码道 IDE 的 Agent 扩展与工作台')+'中的全部组件。有样张的渲染真实组件，其余显示根规则要点；规则均为安装包原文。',chip(all.length+' 个组件')+chip(nSpec+' 个样张','brand')+chip((all.length-nSpec)+' 个规格卡')+chip('分类按类名自动归纳'))+
  tabs+(cat?'<p class="secnote">'+CAT_NOTE[cat]+'</p>':'')+subs+tools+'<div id="compbody" style="'+(isClient()?'':esc(ideVars(mode)))+'">'+body+'</div>';
}
let stageMode=null,detailTab='preview';
function componentDetail(id){
 const it=inv()[id],sp=specOf(it),m=stageMode||mode,list=inv(),bg=stageBg(m);
 const rulesText=it.rules.map(([s,d])=>s+' {\n  '+d.split(';').map(x=>x.trim()).filter(Boolean).join(';\n  ')+';\n}').join('\n\n');
 const code='<div class="codepane">'+(sp?'<div><h4>引用</h4><pre>'+esc('<codearts-component product="'+product+'" name="'+sp.name+'"></codearts-component>')+'</pre></div><div><h4>样张结构</h4><pre>'+esc(sp.html)+'</pre></div>':'')+'<div><h4>安装包规则 '+chip(it.ruleTotal+' 条'+(it.ruleTotal>it.rules.length?' · 显示前 '+it.rules.length+' 条':''))+chip(esc(fileName(it.file)))+'</h4><pre>'+esc(rulesText)+'</pre></div>'+(sp&&sp.runtimeCSS?'<div><h4>实屏校准覆盖 '+chip('文档侧补录，非安装包原文','warn')+'</h4><pre>'+esc(sp.runtimeCSS)+'</pre></div>':'')+'</div>';
 const prevH=sp?'<codearts-component product="'+product+'" theme="'+m+'" name="'+esc(sp.name)+'"></codearts-component>':summaryPreview(it);
 const caps=sp?SCREENS.filter(sc=>sc.prod===product&&sc.items.some(x=>x.comp===sp.name)):[];
 const i=list.indexOf(it),prev=list[i-1],next=list[i+1];
 const d=rootDecls(it);
 return '<header class="pagehead"><h1>'+esc(it.name)+'</h1><p class="lead">'+(sp?esc(sp.note):'尚未制作样张。预览为按选择器自动生成的结构骨架，套用安装包原始 CSS；代码页列出全部原始规则。')+'</p><div class="chips"><a class="chip brand" href="'+catHref(it.cat,it.sub)+'">'+it.cat+(it.sub?' · '+it.sub:'')+'</a>'+chip('<code>'+esc(it.file)+'</code>')+chip(it.origin)+(it.hash?chip('data-v-'+it.hash):'')+(it.variants&&it.variants.length?chip('同根变体 ×'+(it.variants.length+1)):'')+(sp&&sp.calibrated?chip('含实屏校准','warn'):'')+(sp?'':chip('选择器骨架 · 自动生成'))+'</div></header>'+
  '<div class="toolbar"><div class="seg" role="group" aria-label="视图"><button data-tab="preview" aria-pressed="'+(detailTab==='preview')+'">预览</button><button data-tab="code" aria-pressed="'+(detailTab==='code')+'">代码</button></div><span class="spacer"></span><div class="seg" role="group" aria-label="样张主题"><button data-stage="light" aria-pressed="'+(m==='light')+'">浅色</button><button data-stage="dark" aria-pressed="'+(m==='dark')+'">深色</button></div></div>'+
  '<div class="stagebox">'+(detailTab==='preview'?'<div class="stage" data-theme="'+m+'" style="--stagebg:'+bg+';'+(isClient()?'':esc(ideVars(m)))+'">'+prevH+'</div>':code)+'</div>'+
  section('结构类名','<div class="vchips">'+it.roots.map(r=>'<span>.'+esc(r)+'</span>').join('')+'</div>')+
  (Object.keys(d).length?section('根规则要点','<div class="sdigest big">'+digest(d,12)+'</div>'):'')+
  (caps.length?section('已采集状态','<div class="proof">'+caps.map(sc=>link('screens/'+sc.key+'/'+sc.items.findIndex(x=>x.comp===sp.name),esc(sc.title)+' · '+(sc.theme==='dark'?'深色':'浅色'),'pill')).join('')+'</div>'):'')+
  '<nav class="pager">'+(prev?'<a href="'+compHref(prev)+'"><small>上一个</small>← '+esc(prev.name)+'</a>':'<span></span>')+(next?'<a class="next" href="'+compHref(next)+'"><small>下一个</small>'+esc(next.name)+' →</a>':'')+'</nav>';
}
