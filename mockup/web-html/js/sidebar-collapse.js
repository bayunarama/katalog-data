/* ============================================================================
   Collapsible sidebar — shared behaviour
   - Restores the collapsed state from localStorage before first paint
   - Injects one toggle button into the sidebar brand row
   - Adds native tooltips to rail items so icons stay understandable
   - Preview: add ?sidebar=collapsed or ?sidebar=expanded to any app URL
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'sb-collapsed';
  var root = document.documentElement;
  var preview = null;

  try {
    var match = /[?&]sidebar=(collapsed|expanded)/.exec(window.location.search);
    if (match) preview = match[1];
  } catch (error) { /* ignore */ }

  /* ── Apply the state as early as possible (no wide→narrow flash) ────────── */
  try {
    var saved = preview ? preview : (localStorage.getItem(STORAGE_KEY) === '1' ? 'collapsed' : 'expanded');
    root.classList.toggle('sb-collapsed', saved === 'collapsed');
  } catch (error) {
    root.classList.toggle('sb-collapsed', preview === 'collapsed');
  }

  function readState() {
    return root.classList.contains('sb-collapsed');
  }

  function persist(collapsed) {
    if (preview) return;
    try { localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0'); } catch (error) { /* ignore */ }
  }

  function setCollapsed(collapsed, options) {
    root.classList.toggle('sb-collapsed', collapsed);
    if (!options || options.persist !== false) persist(collapsed);
    document.querySelectorAll('[data-sidebar-toggle]').forEach(function (button) {
      button.setAttribute('aria-expanded', String(!collapsed));
      button.setAttribute('aria-label', collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar');
      button.setAttribute('title', collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar');
    });
    window.dispatchEvent(new CustomEvent('sidebar:change', { detail: { collapsed: collapsed } }));
  }

  function labelFor(item) {
    var label = item.querySelector('.lbl, .side-item__t, .nav-text, span:not([class])');
    var text = (label ? label.textContent : item.textContent) || '';
    return text.replace(/\s+/g, ' ').trim();
  }

  function init() {
    if (window.__sidebarCollapseReady) return;
    var sidebar = document.querySelector('aside.sidebar, .sidebar[data-ui="nav-menu"], #sidebar');
    if (!sidebar) return;
    window.__sidebarCollapseReady = true;

    /* Anchor for absolutely positioned children (only when static) */
    if (window.getComputedStyle(sidebar).position === 'static') {
      sidebar.style.position = 'relative';
    }

    /* Reuse an existing collapse button (RAHA) or inject one into the brand row */
    var toggle = sidebar.querySelector('[data-sidebar-toggle], .sidebar-collapse');
    if (!toggle) {
      toggle = document.createElement('button');
      toggle.type = 'button';
      var brand = sidebar.querySelector('[data-ui="sidebar-brand"], .brand') || sidebar.firstElementChild;
      brand.appendChild(toggle);
    }
    toggle.setAttribute('data-sidebar-toggle', '');
    toggle.classList.add('sb-collapse-btn');
    toggle.innerHTML = '<i class="ph ph-sidebar-simple" aria-hidden="true"></i>';

    toggle.addEventListener('click', function () {
      setCollapsed(!readState());
    });

    /* Tooltips so the icon rail stays readable */
    sidebar.querySelectorAll('.side-item, .nav-item').forEach(function (item) {
      if (item.getAttribute('title')) return;
      var text = labelFor(item);
      if (text) item.setAttribute('title', text);
    });

    /* The app-switcher menu is clipped inside the 68px rail: expand first */
    var switcher = sidebar.querySelector('.app-switcher__trigger, .app-switcher__btn');
    if (switcher) {
      switcher.addEventListener('click', function () {
        if (readState()) setCollapsed(false);
      }, true);
    }

    setCollapsed(readState(), { persist: false });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* Keep multiple tabs in sync */
  window.addEventListener('storage', function (event) {
    if (event.key !== STORAGE_KEY) return;
    root.classList.toggle('sb-collapsed', event.newValue === '1');
    setCollapsed(event.newValue === '1', { persist: false });
  });

  window.SidebarCollapse = {
    expand: function () { setCollapsed(false); },
    collapse: function () { setCollapsed(true); },
    toggle: function () { setCollapsed(!readState()); },
    isCollapsed: readState
  };
})();
