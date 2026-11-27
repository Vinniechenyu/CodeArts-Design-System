const codeartsAssetScript=document.currentScript.src;
class CodeArtsComponent extends HTMLElement {
 static get observedAttributes() { return ['product','name','theme','variant']; }
 connectedCallback() { this.paint(); }
 attributeChangedCallback() { if(this.isConnected) this.paint(); }
 compose(markup, styles = "") {
  this.windowMarkup = markup;
  this.windowStyles = styles;
  this.paint();
 }
 paint() {
  const product=this.getAttribute('product')||'client';
  const mode=this.getAttribute('theme')||document.documentElement.dataset.theme||'light';
  const c=LIB.components[product]?.find(item=>item.name===this.getAttribute('name'));
  const root=this.shadowRoot||this.attachShadow({mode:'open'});
  if(!c){root.textContent='未找到组件';return;}
  const assetBase=new URL('.',codeartsAssetScript);
  const colors=(product==='client')?'':Object.entries(LIB.themes[mode].colors).map(([k,v])=>'--vscode-'+k.replaceAll('.','-')+':'+v+';').join('');
  const bridge=(product==='client')?'color:var(--md-text-primary);font-size:14px;line-height:22px;':'font-size:13px;line-height:1.4;--devui-text:var(--vscode-foreground);--devui-aide-text:var(--vscode-descriptionForeground);--devui-brand:var(--vscode-button-background);--devui-list-item-hover-bg:var(--vscode-list-hoverBackground);--devui-font-size-sub-title:12px;--devui-disabled-text:var(--vscode-disabledForeground);--devui-icon-fill:var(--vscode-foreground);--devui-area:var(--vscode-list-hoverBackground);--devui-base-bg:var(--vscode-editor-background);--devui-dividing-line:var(--vscode-editorGroup-border);--devui-line:var(--vscode-checkbox-border);--devui-gray-20:var(--vscode-sideBar-background);--devui-gray-10:var(--vscode-editor-background);--devui-text-weak:var(--vscode-descriptionForeground);--devui-icon-fill-weak:var(--vscode-descriptionForeground);--devui-text-size:12px;--devui-font-size:13px;--dev-mate-font-size:13px;--dev-mate-font-size-btn:13px;--dev-mate-user-message-bg:var(--vscode-list-hoverBackground);--dev-mate-icon-hover-bg:var(--vscode-toolbar-hoverBackground);--md-subtext-font-size:12px;--vscode-webview-font:var(--vscode-foreground);color:var(--vscode-foreground);';
  const runtime=(product==='client'||typeof IDE_RUNTIME==='undefined')?'':Object.entries(IDE_RUNTIME[mode==='dark'?'dark':'light']).map(([k,v])=>k+':'+v+';').join('');
  root.innerHTML='<style>:host{display:block;min-width:0;'+colors+bridge+runtime+'}*{box-sizing:border-box}button,input,textarea{font:inherit;color:inherit}button{cursor:pointer}.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.stack{display:grid;gap:8px}.end{text-align:right}textarea{width:100%;resize:vertical;border:0;background:transparent}'+c.css+'.create-workspace-dialog{max-width:100%}.monaco-count-badge{background:var(--vscode-badge-background);color:var(--vscode-badge-foreground)}.bottom-operate-container{max-width:100%;margin:0}.empty-state{min-height:70px}.row .monaco-text-button{width:auto}'+(c.runtimeCSS||'')+(this.hasAttribute('comparison')?'*{animation:none!important;transition:none!important}':'')+(this.windowStyles||'')+'</style>'+(this.windowMarkup??c.html);
  for(const img of root.querySelectorAll('img[src^="library/screens/"]'))img.src=new URL(img.getAttribute('src').slice(8),assetBase);
  const sel=root.querySelector('[data-switch]');if(sel){function choose(e){const item=[...sel.children].find(n=>n.contains(e.target));if(item)for(const n of sel.children)n.classList.toggle(sel.dataset.switch,n===item)}sel.onclick=choose;sel.onkeydown=e=>{if(e.target.tagName!=='BUTTON'&&[' ','Enter'].includes(e.key)){e.preventDefault();choose(e)}}}
 }
}
customElements.define('codearts-component',CodeArtsComponent);
