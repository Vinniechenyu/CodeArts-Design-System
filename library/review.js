// Captures keep their original theme even when the documentation changes theme.
function actualWindow(sc,numbered=false){
 const marks=numbered?sc.items.map((item,n)=>{const [x,y,w,h]=item.box;return '<button class="pin" title="'+esc(item.name)+'" aria-label="'+esc(item.name)+'" data-pin="'+n+'" style="left:'+Math.min(96,Math.max(1,(x+Math.min(w/2,12))/sc.width*100))+'%;top:'+Math.min(96,Math.max(2,(y+Math.min(h/2,12))/sc.height*100))+'%">'+(n+1)+'</button>'}).join(''):'';
 return '<div class="realwindow"><img alt="'+esc(sc.title)+' 实际窗口" width="'+sc.width+'" height="'+sc.height+'" src="library/screens/'+sc.key+'.png">'+marks+'</div>'
}
function screenOverview(){
 const sc=SCREENS.find(s=>s.key===(isClient()?'client-task':'ide-editor'));
 return link('screens/'+sc.key,actualWindow(sc))+'<div class="shotfoot"><small>'+versions[product]+' · '+sc.width+' × '+sc.height+' · 实际窗口</small>'+link('screens/'+sc.key,'逐屏核对 →','jump')+'</div>'
}
function reviewView(id){
 const list=SCREENS.filter(s=>s.prod===product),sc=list.find(s=>s.key===id)||list[0];
 return heading('实屏对照',list.length+' 张指定版本的运行窗口。选择屏幕和标记，查看实屏局部、组件样张及实测差异。')+'<div class="film">'+list.map(s=>link('screens/'+s.key,'<img loading="lazy" src="library/screens/'+s.key+'.png" alt=""><span>'+s.title+'</span>',sc===s?'selected':'')).join('')+'</div><div class="shotfoot"><h2>'+sc.title+'</h2><a class="jump" href="library/screens/'+sc.key+'.png" target="_blank">打开原尺寸 ↗</a></div><p class="note">'+sc.desc+'　'+sc.width+' × '+sc.height+' · '+(sc.theme==='dark'?'深色':'浅色')+' · '+versions[product]+'</p>'+actualWindow(sc,true)+'<div class="reviewtabs">'+sc.items.map((it,n)=>'<button data-pin="'+n+'">'+(n+1)+'　'+it.name+'</button>').join('')+'</div><section id="inspect" data-screen="'+sc.key+'"></section><p class="tag">'+(isClient()?'账号与会话标识已在截图中遮盖。':'项目内容使用临时示例文件。')+' 截图保留采集时的主题；数值来自同一窗口的计算样式。</p>'
}
function inspectMark(no){
 const host=$('#inspect'),sc=SCREENS.find(s=>s.key===host.dataset.screen),it=sc.items[no],ci=entries().findIndex(c=>c.name===it.comp),[x,y,w,h]=it.box;
 document.querySelectorAll('[data-pin]').forEach(b=>{b.classList.toggle('selected',+b.dataset.pin===no);b.onclick=()=>inspectMark(+b.dataset.pin)});
 host.innerHTML='<div class="grid"><div class="sheet"><h3>实屏局部 · '+it.name+'</h3><div class="crop"><svg viewBox="'+[x,y,w,h].join(' ')+'" aria-label="截图局部"><image href="library/screens/'+sc.key+'.png" width="'+sc.width+'" height="'+sc.height+'"/></svg></div><code>'+esc(it.sel)+'</code></div><div class="sheet"><h3>组件库 · '+link('components/'+specInv(product,ci),it.comp+' ↗')+'</h3><div class="stage" data-theme="'+sc.theme+'"><codearts-component comparison product="'+product+'" name="'+it.comp+'" variant="'+({'client-dialog':'focus','client-dialog-focus':'focus','client-model':'open','ide-themes':'group','client-project-hover':'hover'}[sc.key]||'')+'" theme="'+sc.theme+'"></codearts-component></div></div></div><div id="diff"></div>';
 // Theme variables resolve where declared. Bind the corresponding source set to this fixture.
 const st=host.querySelector('.stage');if(isClient()){const vars={...LIB.tokens[':root'],...(sc.theme==='dark'?LIB.tokens['[data-theme=dark]']:{})};for(const [k,v] of Object.entries(vars))st.style.setProperty(k,v)}
 const rs=host.querySelector('codearts-component').shadowRoot;
 let target;try{target=rs.querySelector(it.sel)}catch{};if(!target&&it.sel.includes(':focus')){target=rs.querySelector(it.sel.replace(':focus',''));}const props=[['字号','font','fontSize'],['字重','weight','fontWeight'],['圆角','radius','borderRadius'],['内边距','padding','padding'],['文字色','color','color'],['背景色','bg','backgroundColor'],['行高','line','lineHeight'],['顶边框','border','borderTop']];
 const live=target?getComputedStyle(target):null;
 $('#diff').innerHTML='<div class="shotfoot"><h3>样式核对</h3><small>实测 '+w+' × '+h+' CSS px</small></div><div class="compare"><b>属性</b><b>实际窗口</b><b>组件样张</b>'+props.map(([label,k,prop])=>'<span>'+label+'</span><code>'+esc(it[k])+'</code><code class="'+(live&&it[k]!==live[prop]?'different':'')+'">'+(live?esc(live[prop]):'—')+'</code>').join('')+'</div><p class="tag">'+(live?'高亮表示当前样张与实屏计算值不同。可在样张中聚焦或悬停后重新点选标记。':'此处以组合或简化结构演示，未找到同一选择器，保留实屏测量值。')+'</p>'
}
const sharedColorRoles = [
 ['文字','正文、说明、链接与图标前景'],
 ['背景','窗口、卡片、控件表面与遮罩'],
 ['边框','轮廓、分隔线、参考线与焦点描边'],
 ['品牌','品牌标识、强调色与主操作填充'],
 ['状态','成功、警告、错误，以及选中、悬停和禁用反馈']
];
const ideOnlyColorRoles = [
 ['编辑器语法色','主题中用于代码语法、括号层级与调试表达式的着色'],
 ['Git 差异色','版本状态、增删改标记、差异对比与合并冲突']
];
const colorReference = ['基础与辅助色值','原始色阶、图表系列和终端 ANSI 色等参考值'];
function colorGroup(key){
 const ide=!isClient(), k=key.replace(/^--(?:md|devui)-/,'');
 if(ide){
  if(/^(gitDecoration|diffEditor|merge(?:Editor)?)\.|^(editorGutter|editorOverviewRuler|minimapGutter)\.(added|modified|deleted|currentContent|commonContent|incomingContent)/.test(k))return 'Git 差异色';
  if(/^syntax\/|^editorBracketHighlight\.foreground|^debugTokenExpression\./.test(k))return '编辑器语法色';
  if(/^(settings\.modifiedItemIndicator|notebook\.cellInsertionIndicator)$/.test(k))return '状态';
  if(/^terminal\.ansi|^charts\.(blue|green|orange|purple|red|yellow)$/.test(k))return colorReference[0];
 }else if(/^raw-|^viz-|^(ios|material)-/.test(k))return colorReference[0];
 // Explicit status semantics take precedence over the surface they paint.
 if(/error|danger|warn|success|failed|failure|completed|waiting|disabled|unavailable|unnecessary|invalid|passed|queued|running|skipped|unset|breakpoint|exception|progress|conflict|inputValidation|^status-|^connector-|^git-|^diff-|^sysmsg-|^info-|^tag-(info|success)|^notifications?Info|^problemsInfo|^editorInfo|^editorHint|^editorMarkerNavigation|loading/i.test(k))return '状态';
 if(/border|outline|divider|separator|dividing-line|(?:^|-)line(?:-|$)|indentGuide|bracketPairGuide|^editorRuler|^charts\.lines|^sash\./i.test(k))return '边框';
 if(/on-(?:fill|solid|soft)|text|foreground|placeholder|link|^code-syntax-|^symbolIcon|^file-|^icon-(?!bg|brand)|icon.*fill/i.test(k) && !/background|backdrop|(?:^|-)bg(?:-|$)/i.test(k))return '文字';
 if(/brand|^accent-|^sidebar-brand|^logo-|^illustration|^gradient-skill-|^button\.(background|hoverBackground)$|^btn-theme-bg|^primary$|^primary-hover|^primary-active|^constant-blue|^wechat-/.test(k))return '品牌';
 if(/active|hover|selected|selection|highlight|focus|checked|drag|dropTarget|findMatch|badge|testing\.|debugIcon|rippl/i.test(k))return '状态';
 if(/background|backdrop|surface|(?:^|-)bg(?:-|$)|overlay|shadow|^area$|^block$|^interaction-subtle|^scrollbar|^textBlockQuote/i.test(k))return '背景';
 if(/icon|caret|cursor|label|figure|^title\.|^button\.separator/.test(k))return '文字';
 return colorReference[0];
}
function colorSearchTerms(key){
 const terms=[
  [/^sideBar/,'侧栏 侧边栏'], [/^(tabs?\.|tabsItem)/,'页签 标签页'], [/^activity/,'活动栏'],
  [/^title/,'标题栏'], [/^statusBar/,'状态栏'], [/^button/,'按钮'], [/^input/,'输入框'],
  [/^editorLineNumber/,'行号'], [/^editorCursor/,'光标'], [/^notification/,'通知'],
  [/^terminal/,'终端'], [/^debug/,'调试'], [/^gitDecoration/,'Git 文件状态'],
  [/^syntax\//,'语法'], [/background/i,'背景 底色'], [/foreground/i,'前景 文字色'],
  [/border/i,'边框 描边'], [/hover/i,'悬停'], [/disabled/i,'禁用'], [/focus/i,'焦点']
 ];
 return [colorGroup(key),...terms.filter(([pattern])=>pattern.test(key)).map(([,label])=>label)].join(' ');
}
function colorAtlas(){
 return '<section class="atlas"><div class="shotfoot"><h2>完整色板</h2><span id="colorcount" class="tag"></span></div><div class="colorcontrols"><input id="colorq" aria-label="搜索颜色" placeholder="搜索角色、颜色值或键名"><select id="colorg" aria-label="颜色分组"></select>'+(isClient()?'<select id="accent" aria-label="强调色"><option value="">默认紫色</option><option value="blue">蓝色强调</option><option value="yellow">黄色强调</option></select>':'')+'</div><div id="colors"></div></section>'
}
function loadAtlas(){
 const box=$('#colors'),g=$('#colorg'),q=$('#colorq');if(!box)return;
 const probe=document.createElement('span');probe.dataset.theme=mode;box.before(probe);
 function rebuild(){
  probe.dataset.accent=$('#accent')?.value||'';const css=getComputedStyle(probe);let colors=[];
  if(isClient()){
   for(const [key,raw] of Object.entries(getTokens())){
    if(key.startsWith('--md-raw-'+(mode==='dark'?'light':'dark')+'-'))continue;
    const v=css.getPropertyValue(key).trim();if(v&&(CSS.supports('color',v)||v.includes('gradient(')))colors.push([key,v,raw]);
   }
  }else{
   colors=Object.entries(LIB.themes[mode].colors).map(([k,v])=>[k,v,v]);
   LIB.themes[mode].tokenColors.forEach((t,i)=>{for(const prop of ['foreground','background'])if(t.settings[prop])colors.push(['syntax/'+(t.name||[].concat(t.scope||'默认')[0])+' / '+(i+1)+' / '+prop,t.settings[prop],String(t.scope||'默认')])})
  }
  colors.sort(([left],[right])=>left.localeCompare(right,'en',{numeric:true}));
  const roles=isClient()?sharedColorRoles:[...sharedColorRoles,...ideOnlyColorRoles];
  const groups=[...roles,colorReference];
  const options=list=>list.map(([name])=>'<option>'+name+'</option>').join('');
  const old=g.value;
  g.innerHTML='<option value="">全部颜色</option><optgroup label="共同用途">'+options(sharedColorRoles)+'</optgroup>'+
   (isClient()?'':'<optgroup label="IDE 专属">'+options(ideOnlyColorRoles)+'</optgroup>')+
   '<optgroup label="参考值">'+options([colorReference])+'</optgroup>';
  if(groups.some(([name])=>name===old))g.value=old;
  function draw(){
   const query=q.value.trim().toLowerCase();
   const hits=colors.filter(([key,val,raw])=>{
    const group=colorGroup(key);
    const searchable=[key,val,raw,group,colorSearchTerms(key)].join(' ').toLowerCase();
    return (!g.value||group===g.value)&&searchable.includes(query);
   });
   $('#colorcount').textContent=hits.length+' / '+colors.length+' 个颜色条目';
   box.innerHTML=groups.map(([name,hint])=>{
    const rows=hits.filter(([key])=>colorGroup(key)===name);
    if(!rows.length)return '';
    const tiles=rows.map(([k,v,r])=>'<div class="colortile"><div class="chipsurface"><i style="background:'+esc(v)+'"></i></div><code>'+esc(k)+'</code><small>'+esc(v)+'</small>'+(r!==v?'<small class="origin">'+esc(r)+'</small>':'')+'</div>').join('');
    return '<details class="colorfamily" '+(g.value||query?'open':'')+'><summary>'+name+' <small>'+rows.length+'</small><span class="family-hint">'+hint+'</span></summary><div class="colorgrid">'+tiles+'</div></details>';
   }).join('')||'无匹配颜色';
  }
  q.oninput=draw;g.onchange=draw;draw();
  document.querySelectorAll('[data-color-role]').forEach(button=>button.onclick=()=>{q.value='';g.value=button.dataset.colorRole;draw();g.scrollIntoView({block:'center'})});
 }
 if($('#accent'))$('#accent').onchange=rebuild;rebuild()
}

function componentProof(c){
 const captures=SCREENS.filter(sc=>sc.prod===product&&sc.items.some(it=>it.comp===c.name));
 if(!captures.length)return '';
 return '<div class="proof"><span class="tag">已采集状态</span> '+captures.map(sc=>link('screens/'+sc.key+'/'+sc.items.findIndex(it=>it.comp===c.name),sc.title,'pill')).join(' ')+'</div>'
}
