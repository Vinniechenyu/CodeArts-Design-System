/* 选择器骨架：按组件原始选择器的后代链生成 DOM，套用安装包原始 CSS 渲染。
 * 去掉伪类、状态修饰类与主题前缀规则，只保留结构类名；元素带上作用域属性，scoped 选择器可原样命中。 */
const MOD=/^(is-|has-|with-|without-|show-|hide-)|^(active|disabled|selected|collapsed|expanded|expand-open|hidden|hide|show|open|opened|close|closed|dark|light|loading|error|success|warning|failed|fail|done|running|pending|hover|focus|first|last|single|multi|fill|none|User|DevMate|Self|current|checked|is|on|off|in_progress|completed|answering|disable|dragging|visible|invisible|empty|small|large|mini|big|primary|secondary|danger|info|left|right|top|bottom|center|up|down|horizontal|vertical|clickable|readonly|editing|selectable|highlight|highlighted|new|old|added|deleted|modified|en|zh|mac|win|white|black|gray|grey|blue|green|red|yellow|purple|orange)$/;
function skeletonText(cls){
 const c=cls.toLowerCase();
 if(/icon|svg|img|avatar|logo|arrow|chevron|dot|stat$|indicator/.test(c))return '';
 if(/title|name|header-text|label-text|heading/.test(c))return '标题文本';
 if(/time|dur|date/.test(c))return '12s';
 if(/count|num|order|index/.test(c))return '3';
 if(/tag|chip|badge|label|sta$|status/.test(c))return '标签';
 if(/btn|button|action|op-item/.test(c))return '按钮';
 if(/desc|text|content|comm|summary|tip|msg|message|detail|path|info|value/.test(c))return '内容文字';
 return '';
}
function buildSkeleton(it,limit=60){
 const hashes=new Set();const root={kids:new Map(),cls:null};
 for(const [sel] of it.rules){
  (sel.match(/data-v-[0-9a-f]{8}/g)||[]).forEach(h=>hashes.add(h));
  const first=sel.split(',')[0].trim();
  if(/^(body|html|:root|\[ui-theme|\[data-theme|@)/.test(first)||/::?(hover|focus|active|before|after|not|nth|first|last|placeholder|deep|v-deep|global|is|where|has|disabled|checked|empty|focus-within|focus-visible|webkit)/.test(first))continue;
  const parts=first.replace(/\[data-v-[0-9a-f]+\]/g,'').split(/\s*[>+~]\s*|\s+/).filter(Boolean);
  let node=root,ok=true;
  for(const comp of parts){
   const cls=(comp.match(/\.[a-zA-Z][\w-]*/g)||[]).map(x=>x.slice(1)).filter(x=>!MOD.test(x)&&!/^(dv-|devui-|el-|tiny-|mc-|hljs)/.test(x));
   if(!cls.length){ok=false;break}
   const k=cls[0];
   if(!node.kids.has(k))node.kids.set(k,{kids:new Map(),cls:k});
   node=node.kids.get(k);
  }
 }
 const attrs=[...hashes].map(h=>' '+h+'=""').join('');
 let n=0;
 const draw=(node,depth)=>[...node.kids.values()].map(ch=>{if(n++>limit||depth>7)return '';const inner=draw(ch,depth+1);const t=inner?'':skeletonText(ch.cls);return '<div class="'+ch.cls+'"'+attrs+'>'+(t?'<span'+attrs+'>'+t+'</span>':'')+inner+'</div>'}).join('');
 return draw(root,0);
}
class CodeArtsSkeleton extends HTMLElement{
 connectedCallback(){this.paint()}
 paint(){
  const p=this.getAttribute('product'),id=+this.getAttribute('item'),it=INVENTORY[p][id];if(!it)return;
  const root=this.shadowRoot||this.attachShadow({mode:'open'});
  const css=it.rules.filter(([s])=>!/^\s*@/.test(s)).map(([s,d])=>s+'{'+d.replace(/url\([^)]*\)/g,'none')+'}').join('\n');
  root.innerHTML='<style>:host{display:block;min-width:0;font-size:13px;line-height:1.5}*{box-sizing:border-box}'+css+'</style>'+buildSkeleton(it);
 }
}
customElements.define('codearts-skeleton',CodeArtsSkeleton);
