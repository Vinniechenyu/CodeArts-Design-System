// Window compositions use the same registered components as the component catalogue.
function makeWindow(sc){
 const client=sc.prod==='client',dark=sc.theme==='dark',key=sc.key.split('-').slice(1).join('-');
 const widgets=[];
 function ui(name,markup,styles='',variant=''){
  const id=widgets.push({name,markup,styles,variant})-1;
  return '<codearts-component data-part="'+id+'" product="'+sc.prod+'" name="'+name+'" theme="'+sc.theme+'" variant="'+variant+'"></codearts-component>';
 }
 const img=(name,cls='')=>'<img class="'+cls+'" alt="" src="library/window-assets/'+name+'">';
 const mask='<span class="redacted"></span>';
 function clientShell(){
 const ext=['skills','experts','connect'].includes(key),proj=key.startsWith('project'),sched=key.startsWith('schedule'),task=!ext&&!proj&&!sched&&key!=='dashboard';
 const navPicture={task:'new-task',dashboard:'workbench',projects:'projects'};
 const nav=(id,label,icon,on)=>'<button '+(id?'data-go="client-'+id+'"':'disabled')+' class="nav '+(on?'on':'')+'"><b>'+(navPicture[id]?img('nav-'+navPicture[id]+'.svg','navicon'):icon)+'</b>'+label+'</button>';
 return '<div class="appbar"><b class="brandicon">◈</b>　◧　　文件　 视图　 帮助 <span>打开深度开发模式 ⌄　　 −　 □　 ×</span></div><div class="clientbody"><div class="sidebar">'+nav('task','新建任务','⊙',task)+nav('dashboard','工作台','▣',key==='dashboard')+nav('projects','项目','▤',proj)+nav('','托管','⚑',false)+'<hr><small>工作空间（1）</small><p>▱　'+mask+'</p><p>　 '+mask+'</p><div class="navbottom">'+nav('schedule','定时任务','◴',sched)+nav('experts','扩展','⊞',ext)+nav('','IM 助理','♧',false)+'<div class="account">'+mask+'</div></div></div><section class="clientmain">'+(task?taskPage():sched||proj?projectPage(proj):ext?extensions():dashboard())+'</section></div>'+clientOverlay();
 }
 function taskPage(){
 const categories=['网站开发','小游戏开发','架构图生成','技能开发','工作台搭建','数据分析','海报生成','演示文稿生成'];
 return '<div class="landing"><div class="welcome"><b>码道 <em>CodeArts</em><br>让每个想法触手可及</b>'+img('hero.webp','pet')+'</div><div class="promptwrap">'+ui('任务输入框','<div class="input-box"><div class="mc-input-content"><textarea class="mc-textarea" aria-label="任务描述" placeholder="尽管提问，觉得答案过长，/ 使用技能　↵ Enter 发送　Shift + Enter 换行"></textarea></div><div class="mc-input-foot"><span>＋</span><span>↑</span></div></div>','.input-box{height:116px}.mc-input-foot{display:flex;justify-content:space-between;align-items:center;height:44px}.mc-input-content{height:70px}.mc-textarea{height:54px}')+'<div class="model">'+ui('模型入口',undefined,'',key==='model'?'open':'')+'</div><button class="spacebtn" data-go="client-workspace">▱ 选择工作空间 ⌄</button>'+(key==='workspace'?'<div class="spacepop">'+ui('工作空间菜单')+'</div>':'')+(key==='model'?modelMenu():'')+'</div><div class="categories">'+ui('模板分类','<div class="template-header-row"><div class="quick-actions">'+categories.map(n=>'<button class="dv-button">'+n+'</button>').join('')+'</div></div>','.quick-actions{display:flex;gap:10px;align-items:center}.dv-button{white-space:nowrap;border:1px solid var(--md-border-subtle);border-radius:99px;font-size:13px;color:inherit;height:24px}')+'</div><div class="covers">'+['创意科技风格网站','趣味化风格网站','简约风格网站'].map((n,i)=>ui('模板封面','<div class="template-card"><img class="card-cover" alt="" src="library/window-assets/cover'+i+'.webp"><div class="card-title">'+n+'</div></div>','.card-cover{display:block;width:100%;aspect-ratio:1.7;object-fit:cover;border-radius:10px}.card-title{text-align:center}')).join('')+'</div></div>';
 }
 function modelMenu(){return '<div class="modelpop">'+ui('模型选项','<div class="model-selector-overlay"><div class="model-selector__menu">'+['GLM-5.2','DeepSeek-V4.1-Flash','GLM-5.3','DeepSeek-V4.1-Flash-1017'].map(n=>'<div class="model-selector__item"><span>◈</span><div class="model-selector__item-info"><b class="model-selector__item-label">'+n+'</b> <small class="model-selector__credit-ratio">1.0×</small><div class="model-selector__item-desc">面向复杂编程任务</div></div></div>').join('')+'<div class="model-selector__item">＋ 添加模型</div></div></div>','.model-selector__item{min-height:50px}.model-selector__menu{width:100%}')+'</div>'}
 function clientOverlay(){
 if(!['dialog','dialog-focus','schedule-form'].includes(key))return '';
 const create=key!=='schedule-form';return '<div class="veil">'+(create?ui('创建工作区弹窗','<div class="create-workspace-dialog"><div class="create-workspace-header"><b class="create-workspace-title">新建工作空间</b><button data-go="client-task">×</button></div><p>新建工作空间后，将自动创建相应的本地文件夹，命名后不可随意修改。</p><input class="create-workspace-input" aria-label="工作空间名称" value="'+(key==='dialog-focus'?'Design Review':'')+'" placeholder="输入工作空间名称"><div class="create-workspace-footer"><button class="create-workspace-btn create-workspace-btn--cancel" data-go="client-task">取消</button><button class="create-workspace-btn create-workspace-btn--confirm">确认</button></div></div>','p{margin:0;color:var(--md-text-secondary);font-size:13px;line-height:20px}.create-workspace-dialog{max-width:none}.create-workspace-input{border-color:var(--md-brand-solid)}'):ui('定时任务表单','<div class="dialog-content"><div class="dialog-header"><b class="dialog-title">创建定时任务</b><button data-go="client-schedule">×</button></div><div class="dialog-body"><label>任务名称<input placeholder="请输入任务名称"></label><label>工作空间　（可选）<input placeholder="选择工作空间"></label><label>任务描述<textarea placeholder="描述希望执行的任务"></textarea></label><label>执行周期</label><div class="schedule-type-tabs">'+['每天','每周','时间间隔','Cron 表达式'].map(x=>'<button class="schedule-tab">'+x+'</button>').join('')+'</div><p>每天　09:00　执行</p><div align="right"><button data-go="client-schedule">取消</button>　<button disabled>创建</button></div></div></div>','.dialog-content{position:relative;width:700px;height:auto;background:var(--md-surface-modal);border-radius:16px;padding:28px 32px}.dialog-header{display:flex;justify-content:space-between}.dialog-body{padding:20px 0 0}label{display:block;color:var(--md-text-secondary);margin-bottom:20px}input,textarea{width:100%;padding:8px;border:1px solid var(--md-border-subtle);border-radius:7px;background:var(--md-surface-primary)}textarea{height:95px}'))+'</div>'
 }
 const guide=n=>ui('任务引导卡','<div class="guide-card"><span class="guide-card__icon">◈</span><div class="guide-card__body"><b class="guide-card__title">'+n+'</b></div><span class="guide-card__add">＋</span></div>','.guide-card{width:244px;height:62px}');
 function projectPage(proj){
 const tt=proj?'项目':'定时任务',sub=proj?'设定项目蓝图，多任务有序执行，让规划不再停留纸面':'定好目标，7×24 小时自动运行，我会替你办妥一切';
 return '<div class="contentpage"><h2>'+tt+'</h2><p>'+sub+'</p><div class="guides"><div '+(!proj?'data-go="client-schedule-form"':'')+'>'+guide('手动创建')+'</div>'+guide(proj?'从模板创建':'在对话中创建')+img(proj?'project-guide.svg':'schedule-guide.svg','guideart')+'</div><div class="subhead">'+(proj?'我的项目':'从模板入手')+'</div><div class="cards3">'+(proj?ui('项目卡',undefined,'.project-card{width:100%;height:177px;'+(key==='project-hover'?'transform:translateY(-2px);box-shadow:var(--md-elevation-2)':'')+'}',key==='project-hover'?'hover':''):['每日AI新闻推送','每周工作周报','会议前准备','每周依赖更新检查','每周竞品动态跟踪','安全漏洞扫描','每日变更摘要','每日代码审查提醒'].map((n,i)=>ui('定时模板卡','<div class="template-card"><div class="template-card__icon">'+['▤','▣','◴'][i%3]+'</div><div class="template-card__content"><b class="template-card__name">'+n+'</b><p class="template-card__desc">'+['关注领域动态，筛选有价值的信息并汇总。','汇总仓库 PR 与 Issue 进展，输出关键变更汇总。','整理会议议题、目标和待确认问题。'][i%3]+'</p></div></div>','.template-card{height:114px}')).join(''))+'</div></div>'
 }
 function dashboard(){return '<div class="contentpage dash"><h2>'+mask+'</h2><p>有 0 个任务正在进行中，其中 0 个在等你确认；1 个任务已完成</p>'+img('workbench-pet-.webp','dashpet')+'<div class="cards2">'+['Token 用量','任务总数'].map((n,i)=>ui('工作台指标卡','<div class="kpi-card"><b class="kpi-card__title">'+n+'</b><div class="kpi-card__body"><strong class="kpi-card__value">'+i+'</strong>　◌</div></div>','.kpi-card{height:120px}')).join('')+'</div><div class="dashcols"><div><h4>进行中的任务（0）</h4>'+img('no-task-.webp','nodata')+ui('工作台空提示')+'</div><div><h4>最近完成的任务（1）</h4>'+ui('工作台完成卡',undefined,'.wb-card{width:210px;height:214px}.wb-card__body{margin-top:108px}')+'</div></div></div>'}
 function extensions(){
 const expert=key==='experts',skill=key==='skills',list=expert?['网页开发专家','数据分析专家','架构图绘制专家','产品设计专家','办公助手','视觉设计专家']:skill?['前端设计总结','游戏开发','技术图表','需求文档生成专家','工作台Pro','技能生成器','技能评测器','社媒内容生成']:['HuaweiCloud DevKit','Playwright','GitCode','Figma','Computer Use','Chrome MCP','Email Inbox','Fetch网页内容抓取','今天吃什么','Bing'];
 const tab=ui('页头与页签','<div class="page-header"><div class="header-text-tabs">'+['专家','技能','连接器'].map((t,i)=>'<button data-go="client-'+['experts','skills','connect'][i]+'" class="text-tab-item '+(key===['experts','skills','connect'][i]?'active':'')+'">'+t+'</button>').join('')+'</div><div class="header-actions"><input placeholder="⌕　搜索'+(expert?'专家':skill?'技能':'连接器')+'">'+(skill?'　 我安装的技能　　＋ 上传技能':'')+'</div></div>','.page-header{width:100%;align-items:center}.header-actions input{padding:6px 12px;background:transparent;border:1px solid var(--md-border-subtle);border-radius:8px;color:inherit}');
 return '<div class="contentpage ext"><div class="extheader">'+tab+'</div>'+(expert?'<div class="banner"><div><b>你的 24 小时专家智囊</b><p>集结各领域资深专家，为复杂业务问题提供体系化解答</p></div></div>':'')+(expert?ui('专家筛选标签'):skill?'<h4>精选推荐</h4>':'<p>全部　　 开发工具　　 效率工具　　 沟通协作　　 项目管理　　 知识文档</p>')+'<div class="'+(expert?'cards3':'cards2')+'">'+list.map((n,i)=>expert?ui('专家名片','<div class="feed-card">'+img(['web-dev-avatar.webp','data-analysis-avatar.webp','ux-avatar.webp'][i%3],'avatar')+'<b class="fc-name">'+n+'</b><div class="fc-sign">'+['Alex','Sarah','Isabella'][i%3]+'</div><p class="fc-tags">软件开发　 ·　产品设计</p><p class="fc-desc">帮助分析问题、设计方案并推进交付。</p></div>','.feed-card{height:217px;margin-top:30px;padding-top:60px;position:relative}.avatar{position:absolute;right:12px;top:-24px;width:80px;height:90px;object-fit:contain}'):ui(skill?'技能卡片':'连接器卡片',undefined,'',String(i))).join('')+'</div></div>';
 }
 function ideShell(){
 const empty=key==='explorer',search=key==='search',finding=key==='find',palette=['commands','themes'].includes(key);
 const icon=(name,backup)=>{const id=LIB.icons.ide[name]?.fontCharacter;return typeof id==='string'?'<i class="ideglyph">&#x'+id.replace(/[^a-f0-9]/gi,'')+';</i>':backup};
 const files=['.arts','.codeartsdoer','.security','theme.ts'];
 const tree=ui('文件树','<details open><summary>⌄　 PROJECT</summary>'+files.map((f,i)=>'<div class="monaco-tl-row">'+(i===3?'　 ▧':'　 ›　▱')+'　'+f+'</div>').join('')+'</details>','summary{display:block;font-weight:600;padding:7px}.monaco-tl-row{height:22px;margin:0 5px}'+(!empty?'.monaco-tl-row:last-child{border-radius:4px;background:var(--vscode-list-inactiveSelectionBackground)}':''));
 const tabs=ui('编辑器页签','<div class="monaco-workbench"><div class="part editor"><div class="content"><div class="editor-group-container"><div class="title"><div class="tabs-container"><button class="tab active">▧　theme.ts　　 ×</button></div></div></div></div></div></div>','.tab{width:120px;height:32px;align-items:center}');
 const crumb=ui('面包屑','<div class="monaco-breadcrumbs">▧　theme.ts　 ›　 ◇ theme</div>','.monaco-breadcrumbs{height:23px;align-items:center;padding-left:8px}');
 const lines=['<b>export const</b> theme = {','　 name: <em>\'CodeArts\'</em>,','　 mode: <em>\'light\'</em>,','};',''];
 const code=lines.map((l,i)=>'<div class="coderow">'+ui('编辑器行号','<div class="monaco-editor"><div class="margin-view-overlays"><span class="line-numbers" style="position:static;font:12px/18px Menlo,monospace">'+(i+1)+'</span></div></div>')+ui('代码行','<div class="monaco-editor"><div class="view-lines"><div class="view-line" style="position:static;font:12px/18px Menlo,monospace">'+l+'</div></div></div>','b{font-weight:400;color:'+(dark?'#569cd6':'#00f')+'}em{font-style:normal;color:'+(dark?'#ce9178':'#a31515')+'}')+'</div>').join('')+'</div>';
 const right=ui('Agent 辅助侧栏','<div class="monaco-workbench"><div class="part auxiliarybar"><div class="tools">◴　 ⊞　 ⚙　 ×</div><section>'+img('agent.png','agentmark')+'<h2>码道代码智能体</h2><p>准备好协作了吗？</p><div class="options"><div><b>智能编程</b><br>Vibe Coding<br><small>理解你的想法，生成代码</small></div><div><b>规范开发</b><br>Spec-Driven<br><small>规范驱动，精准交付</small></div></div></section><footer><textarea aria-label="Agent 对话" placeholder="尽管向我提问，或输入 / 上下文"></textarea><small>＋　 ◇　 ⌘　　 GLM-5.2　⌄</small></footer></div></div>',`.auxiliarybar{position:relative;height:100%;border-radius:8px;background:${dark?'#1a1a1a':'#fff'}}.monaco-workbench{height:100%}.tools{text-align:right;padding:10px 18px}section{position:absolute;top:24%;left:0;right:0;text-align:center}section h2{font-size:22px;margin:5px}section p{font-size:13px;margin:6px 0 20px}.agentmark{width:52px;height:52px;object-fit:contain}.options{display:flex;gap:10px;justify-content:center}.options div{width:42%;padding:16px;text-align:left;border-radius:9px;background:${dark?'#262626':'#f6f6f6'}}.options div:first-child{border:1px solid #986bef;background:#986bef16}footer{position:absolute;bottom:27px;left:14px;right:14px;border-radius:8px;background:${dark?'#262626':'#f0f0f0'};padding:12px}textarea{height:80px;color:inherit}footer small{color:inherit}`);
 const commandList=key==='themes'?['Light (CodeArts)　CodeArts Light','Dark (CodeArts)　CodeArts Dark']:['首选项: 颜色主题','首选项: 文件图标主题','首选项: 产品图标主题','首选项: 浏览颜色主题','开发人员: 生成颜色主题','选择默认颜色主题'];
 const paletteBox=ui('命令面板','<div class="quick-input-widget"><div class="quick-input-header"><div class="quick-input-box"><input value="'+(key==='themes'?'':'›theme')+'" aria-label="筛选命令"></div></div><div class="quick-input-list">'+commandList.map((s,i)=>'<div class="monaco-list-row '+(!i?'focused':'')+'">'+s+'</div>').join('')+'</div></div>','.quick-input-widget{position:relative;left:auto;width:600px;padding:6px;background:var(--vscode-quickInput-background);color:var(--vscode-quickInput-foreground);box-shadow:0 6px 16px #0004}.quick-input-box input{width:100%;height:24px;color:inherit;background:transparent}.quick-input-list .monaco-list-row{position:relative;height:'+(key==='themes'?25:44)+'px;display:flex;align-items:center;padding-left:12px!important}.focused{background:var(--vscode-quickInputList-focusBackground)}');
 return '<div class="idetop">　'+ui('IDE 与 Space 切换')+' <span>▱　project</span><label>◴　 ◉　 ⚙　 '+mask+'</label></div><div class="idegrid"><div class="activity">'+ui('活动栏','<div class="monaco-workbench"><div class="part activitybar">'+['files','search','source-control','debug-alt','extensions','remote'].map((g,i)=>'<button data-go="ide-'+(i===1?'search':'explorer')+'">'+icon(g,'◇')+'</button>').join('')+'</div></div>','.monaco-workbench .part.activitybar{position:static!important;display:grid!important;visibility:visible;width:40px;height:auto;justify-items:center;gap:8px;background:transparent}.activitybar button{font-size:18px;border:0;background:transparent;width:36px;height:37px;color:inherit}.ideglyph{font:18px ideIcons}')+'</div><div class="tree"><h4>'+(search?'搜索':'资源管理器')+'</h4>'+(search?ui('工作区搜索')+'<p>⌄　 搜索结果</p>':tree)+'<footer>⌄　大纲<br>⌄　时间线</footer></div><div class="editorpane">'+(empty?'<div class="keyhint">显示所有命令　'+ui('快捷键标签')+'<br>转到文件　　　 ⌘ P<br>在文件中查找　 ⇧ ⌘ F</div>':'<div class="tabline">'+tabs+'<span class="editor-tools">←　→　 ⊞　 ⌕　 ⚙　 ···</span></div>'+crumb+'<div class="codearea">'+code)+(finding?'<div class="findbox">'+ui('编辑器查找框','<div class="monaco-editor"><div class="find-widget visible"><div class="monaco-findInput"><input value="theme" aria-label="查找"></div><span class="matchesCount">第 1 项，共 1 项</span>　↑　↓　×</div></div>','.monaco-editor .find-widget.visible{position:relative!important;inset:0!important;transform:none;visibility:visible;width:419px;height:33px;display:flex;align-items:center;gap:8px;padding:4px;background:var(--vscode-editorWidget-background)}input{width:188px;color:inherit;background:var(--vscode-input-background)}')+'</div>':'')+'</div><div class="agent">'+right+'</div></div><div class="status">'+ui('状态栏','<div class="monaco-workbench"><div class="part statusbar"><span>⊗ 0　△ 0</span><span>华为云码道CodeArts代码智能体　　TypeScript　 LF　 UTF-8　 空格: 2　 行 1，列 1</span></div></div>','.statusbar{display:flex;align-items:center;justify-content:space-between;padding:0 8px}')+'</div>'+(palette?'<div class="commandbox">'+paletteBox+'</div>':'')
 }
 const markup=client?clientShell():ideShell();return {markup,widgets}
}
let stopWindowReview=()=>{};
function windowReview(key){
 stopWindowReview();
 const choices=SCREENS.filter(s=>s.prod===product);
 const sc=choices.find(s=>s.key===key)||choices.find(s=>s.key===(product==='ide'?'ide-editor':'client-task'));
 const main=document.querySelector('#main');
 const port=(side,title,subtitle)=>'<figure><figcaption>'+title+'<small>'+subtitle+'</small></figcaption><div class="wport" id="w'+side+'"><div class="wframe"><div class="'+(side==='build'?'wscene':'woriginal')+'"></div><div class="woutline '+(side==='ref'?'ref':'')+'" hidden></div></div></div></figure>';
 main.innerHTML=heading('整窗样张','左侧由组件库实时渲染，右侧为同一状态的运行截图。选择下方组件，可在两边定位并查看实测偏差。')+'<div class="wincmp-top"><label>页面与状态 <select id="wselect">'+choices.map(s=>'<option value="'+s.key+'" '+(s===sc?'selected':'')+'>'+esc(s.title)+'</option>').join('')+'</select></label><label>同步缩放 <select id="wzoom"><option value="fit">适应窗口</option><option value="0.5">50%</option><option value="0.75">75%</option><option value="1">100% 原尺寸</option></select></label></div><div class="windowpair">'+port('build','组件库搭建','可操作 · 蓝框')+port('ref','真实窗口',sc.width+' × '+sc.height+' · 橙框')+'</div><div class="wmeta"><h3>整窗布局偏差</h3><label><input id="wmarks" type="checkbox" checked> 显示定位框</label></div><div class="wmeasurewrap"><table class="wmeasure"><thead><tr><th>组件 / 状态</th><th>左移／右移 Δx</th><th>上移／下移 Δy</th><th>宽度 Δw</th><th>高度 Δh</th></tr></thead><tbody></tbody></table></div><p class="wstate"></p><p class="tag">差值 = 搭建窗口 − 真实窗口，以原始 CSS px 计算。状态切换以右侧已采集的画面为基准。</p>';
 const scene=main.querySelector('.wscene'),original=main.querySelector('.woriginal');
 for(const node of [scene,original]){node.style.width=sc.width+'px';node.style.height=sc.height+'px'}
 original.innerHTML='<img src="library/screens/'+sc.key+'.png" alt="'+esc(sc.title)+'真实截图">';
 const root=scene.attachShadow({mode:'open'}),{markup,widgets}=makeWindow(sc);
 const client=sc.prod==='client',dark=sc.theme==='dark';
 const vars={...LIB.tokens[':root'],...(dark?LIB.tokens['[data-theme=dark]']:{})};
 for(const [k,v] of Object.entries(vars))scene.style.setProperty(k,v);
 for(const [k,v] of Object.entries({'--chrome':dark?'#202022':'#f6f6f8','--editor':LIB.themes[sc.theme].colors['editor.background'],'--side':LIB.themes[sc.theme].colors['sideBar.background'],'--fg':LIB.themes[sc.theme].colors['foreground'],'--edge':dark?'#28272f':'#e6e7ec'}))scene.style.setProperty(k,v);
 root.innerHTML='<style>'+WINDOW_LAYOUT+'</style><div class="app '+(client?'':'ideshell')+'">'+markup+'</div>';
 for(const el of root.querySelectorAll('codearts-component')){
  const spec=widgets[+el.dataset.part];el.compose(spec.markup,spec.styles);
  if(spec.name==='定时任务表单'){
   el.compose('<div class="dialog-content"><div class="dialog-header"><b class="dialog-title">创建定时任务</b><button aria-label="关闭" data-go="client-schedule">×</button></div><div class="dialog-body"><label>任务名称<input placeholder="请输入定时任务名称"></label><label>工作空间　（可选）<select aria-label="工作空间"><option>请选择工作空间</option></select></label><label>让码道做什么<textarea placeholder="请描述这项任务的目标、执行规则及要求"></textarea></label><label>执行频率<div class="schedule-type-tabs" data-switch="on"><button class="schedule-tab on">每天</button><button class="schedule-tab">每周</button><button class="schedule-tab">时间间隔</button><button class="schedule-tab">Cron表达式</button></div></label><div class="time">每天　<input aria-label="执行时间" value="09:00">　执行</div></div><div class="formfooter"><button data-go="client-schedule">取消</button><button disabled>创建</button></div></div>',
   '.dialog-content{position:static;width:700px;height:590px;display:flex;flex-direction:column;gap:0;padding:32px;background:var(--md-surface-modal);border-radius:16px}.dialog-header{height:24px;padding:0;display:flex;justify-content:space-between;align-items:center}.dialog-header button{font-size:22px;background:transparent;border:0}.dialog-body{display:flex;flex-direction:column;justify-content:space-between;flex:1;gap:14px;padding:22px 0 14px}label{color:var(--md-text-secondary);font-size:13px;display:block}input,select,textarea{display:block;width:100%;border:1px solid var(--md-border-subtle);border-radius:8px;background:transparent;color:inherit;padding:5px 12px;margin-top:6px;height:32px}textarea{height:104px;resize:none}.schedule-type-tabs{margin:6px 0 0;height:32px}.schedule-tab.on{background:var(--md-surface-primary)}.time{display:flex;align-items:center;white-space:nowrap}.time input{flex:1;margin:0}.formfooter{text-align:right;margin-top:12px}.formfooter button{padding:5px 16px;border-radius:8px;border:1px solid var(--md-border-subtle);background:transparent}.formfooter button:disabled{margin-left:8px;background:#dbc9ff;color:white}');
  }
  if(spec.name==='工作台指标卡'){const r=el.shadowRoot;const ring=document.createElement('div');ring.style='position:absolute;right:22px;top:24px;width:60px;height:60px;border:3px dotted #aa98ce;border-radius:50%';r.querySelector('.kpi-card').style.position='relative';r.querySelector('.kpi-card').append(ring)}
  if(spec.name==='创建工作区弹窗')el.shadowRoot.querySelector('input').focus({preventScroll:true});
  if(spec.name==='技能卡片'||spec.name==='连接器卡片'){
   const note=document.createElement('style');note.textContent='.connector-card{height:114px}.skill-card__icon-text{color:white;border-radius:7px}';el.shadowRoot.append(note);
  }
  if(['技能卡片','连接器卡片'].includes(spec.name)){
   const r=el.shadowRoot,j=Number(spec.variant)||0,skills=spec.name==='技能卡片';
   const titles=skills?['前端设计总结','游戏开发','技术图表','需求文档生成专家','工作台Pro','技能生成器','技能评测器','社媒内容生成']:['HuaweiCloud DevKit','Playwright','GitCode','Figma','Computer Use','Chrome MCP','Email Inbox','Fetch网页内容抓取','今天吃什么','Bing'];
   r.querySelector(skills?'.skill-card__name':'.connector-card__name').textContent=titles[j];
   if(skills){const icon=r.querySelector('.skill-card__icon-text');icon.textContent=titles[j][0];icon.style.background=['#9575ac','#56bc9b','#db756b','#78a4d6'][j%4]}
  }
 }
 function goto(id){location.hash=sc.prod+'/patterns/'+id}
 root.addEventListener('click',event=>{const node=event.composedPath().find(el=>el.dataset?.go);if(node){goto(node.dataset.go);return}
 const part=event.composedPath().find(el=>el.tagName==='CODEARTS-COMPONENT');if(!part)return;
 const name=part.getAttribute('name');if(name==='模型入口')goto(sc.key==='client-model'?'client-task':'client-model');if(name==='工作空间菜单'&&event.composedPath().some(el=>el.classList?.contains('workspace-actions__item')&&el.textContent.includes('新建')))goto('client-dialog');
 });
 main.querySelector('#wselect').onchange=e=>goto(e.target.value);
 const ports=[...main.querySelectorAll('.wport')];let selected=0,scale=1;
 const additional={'定时任务表单':{'textarea,input:not([type=checkbox])':'input'},'查找匹配计数':{'.matchesCount':'.matchesCount'},'模型入口':{'button[title="模型"]':'button'},'分页标题区':{'.page-header':'.page-header'}};
 function locate(it){
  const all=[...root.querySelectorAll('codearts-component')],same=all.filter(el=>el.getAttribute('name')===it.comp);
  for(const el of [...same,...all.filter(el=>!same.includes(el))]){
   const selector=additional[it.comp]?.[it.sel]||it.sel;let found=el.shadowRoot.querySelector(selector);
   if(!found&&selector.includes(':focus'))found=el.shadowRoot.querySelector(selector.replace(':focus',''));
   if(!found)continue;const r=found.getBoundingClientRect();if(r.width&&r.height)return found;
  }
  return null;
 }
 function rect(el){const r=el.getBoundingClientRect(),s=scene.getBoundingClientRect();return [(r.left-s.left)/scale,(r.top-s.top)/scale,r.width/scale,r.height/scale]}
 const round=x=>Math.round(x*10)/10;const fmt=x=>round(x)>0?'+'+round(x):String(round(x));
 function show(n,center=false){
  selected=n;const it=sc.items[n],node=locate(it),built=node?rect(node):null;
  for(const [j,box] of [built,it.box].entries()){
   const outline=ports[j].querySelector('.woutline');outline.hidden=!box||!main.querySelector('#wmarks').checked;
   if(!box)continue;const [x,y,w,h]=box;Object.assign(outline.style,{left:x*scale+'px',top:y*scale+'px',width:w*scale+'px',height:h*scale+'px'});
  }
  const details=node?['fontSize','borderRadius','backgroundColor','padding'].map((p,i)=>{const real=it[['font','radius','bg','padding'][i]],now=getComputedStyle(node)[p];return ['字号','圆角','背景','内边距'][i]+' '+(now===real?'一致':now+' / 实屏 '+real)}).join('　·　'):'窗口中缺少对应元素，未计算几何偏差';
  let relation='';
  if(built && n>0){
   const first=sc.items[0],anchor=locate(first);
   if(anchor){
    const b=rect(anchor),r=first.box;
    if(it.box[1]>=r[1]+r[3]-0.5)relation='距「'+first.name+'」下缘：搭建 '+round(built[1]-b[1]-b[3])+' / 实屏 '+round(it.box[1]-r[1]-r[3])+' px。';
    else if(it.box[0]>=r[0]+r[2]-0.5)relation='距「'+first.name+'」右缘：搭建 '+round(built[0]-b[0]-b[2])+' / 实屏 '+round(it.box[0]-r[0]-r[2])+' px。';
    else relation='相对「'+first.name+'」左上角：搭建 ('+round(built[0]-b[0])+', '+round(built[1]-b[1])+') / 实屏 ('+round(it.box[0]-r[0])+', '+round(it.box[1]-r[1])+') px。';
   }
  }
  const expectation=sc.key==='client-dialog-focus'?'已输入示例名称':sc.key==='client-model'?'模型菜单展开':sc.key==='client-project-hover'?'卡片悬停':sc.key==='ide-themes'?'主题选择展开':sc.key==='ide-commands'?'命令面板展开':null;
  let state='';
  if(expectation){
   const find=(name)=>[...root.querySelectorAll('codearts-component')].find(el=>el.getAttribute('name')===name);
   const control=sc.key==='client-dialog-focus'?find('创建工作区弹窗')?.shadowRoot.querySelector('input'):null;
   const pass=control?control.value==='Design Review':sc.key==='client-model'?!!root.querySelector('.modelpop'):sc.key==='client-project-hover'?find('项目卡')?.getAttribute('variant')==='hover':!!root.querySelector('.commandbox');
   state='实屏状态「'+expectation+'」：'+(pass?'已呈现。':'当前不一致。');
  }
  main.querySelector('.wstate').textContent=it.name+'　'+details+'。 '+relation+' '+state+' '+sceneNote(sc.key);
  main.querySelectorAll('tbody tr').forEach((r,i)=>r.setAttribute('aria-current',String(n===i)));
  if(center&&main.querySelector('#wzoom').value!=='fit'){const [x,y,w,h]=it.box;ports[0].scrollTo(Math.max(0,(x+w/2)*scale-ports[0].clientWidth/2),Math.max(0,(y+h/2)*scale-ports[0].clientHeight/2))}
 }
 function measure(){main.querySelector('tbody').innerHTML=sc.items.map((it,n)=>{const el=locate(it),box=el&&rect(el);return '<tr><td><button data-n="'+n+'">'+it.name+'</button></td>'+(box?box.map((v,i)=>'<td><code>'+fmt(v-it.box[i])+'</code></td>').join(''):'<td colspan="4">缺少对应组件</td>')+'</tr>'}).join('');main.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>show(+b.dataset.n,true));show(selected)}
 function resize(){const zoom=main.querySelector('#wzoom').value;scale=zoom==='fit'?Math.min(...ports.map(p=>p.clientWidth))/sc.width:Number(zoom);if(!scale)return;
  for(const p of ports){const frame=p.querySelector('.wframe');const height=sc.height*scale;frame.style.width=sc.width*scale+'px';frame.style.height=height+'px';p.style.height=(zoom==='fit'?height+2:Math.min(height+2,Math.max(270,innerHeight*.56)))+'px';frame.firstElementChild.style.transform='scale('+scale+')'}measure()
 }
 const scroll=(from,to)=>{if(to.scrollLeft!==from.scrollLeft)to.scrollLeft=from.scrollLeft;if(to.scrollTop!==from.scrollTop)to.scrollTop=from.scrollTop};ports.forEach((p,i)=>p.onscroll=()=>scroll(p,ports[1-i]));
 main.querySelector('#wmarks').onchange=()=>show(selected);main.querySelector('#wzoom').onchange=resize;
 const obs=new ResizeObserver(resize);obs.observe(main.querySelector('.windowpair'));resize();
 root.addEventListener('load',measure,true);document.fonts.ready.then(()=>{if(scene.isConnected)measure()});stopWindowReview=()=>{obs.disconnect();stopWindowReview=()=>{}}
}
function sceneNote(key){
 if(key.includes('dialog'))return '重点看弹窗居中、输入框焦点和页脚按钮。';
 if(key.includes('hover'))return '重点看卡片上移和右上角更多操作的可见性。';
 if(key.startsWith('ide-'))return '工作台外壳与对话侧栏独立排版；语法分色、工具图标及建议卡文案仍有简化。';
 if(/task|workspace|model/.test(key))return '首页插画和模板封面来自该版本；工具图标与模板分类的间距仍可对照检查。';
 return '检查卡片列距、标题基线和工具入口；示例文案与部分图标保留简化。'
}
