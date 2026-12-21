(function(){
  const stateKey='icons-sidebar-groups-v7';
  const activeStateKey='icons-sidebar-active-page-v1';
  function currentPage(){return decodeURIComponent(location.pathname.split('/').pop()||'index.html')}
  async function setup(host){
    const root=host.shadowRoot;if(!root||host.dataset.ready)return;host.dataset.ready='true';
    try{const response=await fetch('css/icon/variable.css',{cache:'no-store'});if(response.ok){const tokenStyle=document.createElement('style');tokenStyle.dataset.masterTokens='icon';tokenStyle.textContent=(await response.text()).replace(/:root/g,':host').replace(/\.dark/g,':host-context(.dark)');root.prepend(tokenStyle)}}catch(_){/* Component keeps semantic fallbacks when token loading fails. */}
    const shell=document.getElementById('shell')||document.getElementById('app-shell')||document.getElementById('app-frame');
    const savedCollapsed=localStorage.getItem('icon-sidebar')==='collapsed';
    shell?.classList.toggle('collapsed',savedCollapsed);shell?.classList.toggle('sidebar-collapsed',savedCollapsed);host.toggleAttribute('collapsed',savedCollapsed);
    const toggle=root.querySelector('.sidebar-toggle');
    const syncToggle=()=>{const collapsed=shell?.classList.contains('collapsed')||shell?.classList.contains('sidebar-collapsed');host.toggleAttribute('collapsed',!!collapsed);toggle.setAttribute('aria-expanded',String(!collapsed));toggle.setAttribute('aria-label',collapsed?'Perluas sidebar':'Ciutkan sidebar')};
    toggle.addEventListener('click',()=>{if(innerWidth<=760){shell?.classList.toggle('mobile-open')}else{const collapsed=!(shell?.classList.contains('collapsed')||shell?.classList.contains('sidebar-collapsed'));shell?.classList.toggle('collapsed',collapsed);shell?.classList.toggle('sidebar-collapsed',collapsed);localStorage.setItem('icon-sidebar',collapsed?'collapsed':'expanded')}syncToggle()});
    const externalToggle=document.getElementById('sidebar-toggle');if(externalToggle&&!externalToggle.closest('.sidebar-proxies'))externalToggle.addEventListener('click',()=>setTimeout(syncToggle));
    let groupState={};try{groupState=JSON.parse(localStorage.getItem(stateKey)||'{}')}catch(_){groupState={}}
    root.querySelectorAll('.nav-group').forEach(group=>{const key=group.dataset.group;if(key&&key in groupState)group.classList.toggle('closed',!groupState[key]);const button=group.querySelector(':scope > .nav-parent');const sync=()=>{const open=!group.classList.contains('closed');button.setAttribute('aria-expanded',String(open));button.querySelector('.nav-caret').className=`ph ${open?'ph-caret-up':'ph-caret-down'} nav-caret`};sync();button.addEventListener('click',()=>{group.classList.toggle('closed');sync();groupState[key]=!group.classList.contains('closed');localStorage.setItem(stateKey,JSON.stringify(groupState))})});
    const links=[...root.querySelectorAll('.nav a[href]')],fileOf=link=>{const href=link.getAttribute('href');if(!href||href.startsWith('#'))return'';try{return decodeURIComponent(new URL(href,location.href).pathname.split('/').pop())}catch(_){return''}},markActive=link=>{if(!link)return;root.querySelectorAll('.nav a.active,.nav-parent.active').forEach(item=>{item.classList.remove('active');item.removeAttribute('aria-current')});link.classList.add('active');link.setAttribute('aria-current','page');let group=link.closest('.nav-group');while(group){group.classList.remove('closed');const parent=group.querySelector(':scope > .nav-parent'),caret=parent?.querySelector('.nav-caret');parent?.classList.add('active');parent?.setAttribute('aria-expanded','true');if(caret)caret.className='ph ph-caret-up nav-caret';group=group.parentElement?.closest('.nav-group')}};
    const current=currentPage(),remembered=localStorage.getItem(activeStateKey)||'',active=links.find(link=>fileOf(link)===current)||links.find(link=>link.dataset.page===remembered);if(active){markActive(active);localStorage.setItem(activeStateKey,active.dataset.page||fileOf(active))}
    links.forEach(link=>link.addEventListener('click',()=>{const href=link.getAttribute('href');if(!href||href.startsWith('#'))return;localStorage.setItem(activeStateKey,link.dataset.page||fileOf(link));markActive(link)}));
    if(window.PerfectScrollbar)new PerfectScrollbar(root.querySelector('.nav-scroll'),{wheelPropagation:false});host.setAttribute('ready','');
  }
  function boot(){document.querySelectorAll('icons-sidebar').forEach(host=>{if(host.shadowRoot)setup(host)})}
  document.addEventListener('component-ready',event=>{if(event.target.tagName?.toLowerCase()==='icons-sidebar')setup(event.target)});
  document.addEventListener('DOMContentLoaded',boot);
  customElements.whenDefined('icons-sidebar').then(()=>{boot();setTimeout(boot,0)});
})();
