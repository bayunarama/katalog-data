/*
 * <ias-topnav active="operational-map | intelligence-module | administration">
 *
 * Standard top navigation for the IAS project (project/ias/**): logo, main menu
 * (Operational Map, Intelligence Module, Administration), theme, language,
 * notifications and profile. Renders into the light DOM so Phosphor icons and
 * the page theme (html.dark) apply. Links and images resolve from this file's
 * location, so the same tag works from any page depth.
 */
(function () {
  'use strict';

  var SCRIPT = document.currentScript && document.currentScript.src;
  var ROOT = new URL('../', SCRIPT || location.href);
  var IAS = new URL('project/ias/', ROOT);
  var IMG = function (name) { return new URL('img/' + name, ROOT).href; };
  var PAGE = function (path) { return new URL(path, IAS).href; };

  var ITEMS = [
    { key: 'operational-map', label: 'Operational Map', icon: 'ph-map-trifold', href: 'web-operational-map.html' },
    { key: 'intelligence-module', label: 'Intelligence Module', icon: 'ph-squares-four', href: 'web-modul-intelligence.html' },
    { key: 'administration', label: 'Administration', icon: 'ph-shield-check', href: 'admin/web-topics.html' }
  ];

  var CSS = `
/* ── Top navigation: logo, menu, language, notification, profile ───── */
.topnav {
  --nav-bg: var(--card);
  --nav-line: var(--border-primary);
  --nav-ink: var(--text-color-primary);
  --nav-ink-2: var(--text-color-secondary);
  --nav-ink-3: var(--text-color-placeholder);
  --nav-hover: var(--bg-secondary);
  position: relative;
  z-index: 70;
  flex: none;
  display: flex;
  align-items: stretch;
  gap: 24px;
  height: 56px;
  padding: 0 20px;
  background: var(--nav-bg);
  border-bottom: 1px solid var(--nav-line);
  color: var(--nav-ink);
}
.topnav__brand { display: flex; align-items: center; flex: none; }
.topnav__logo { display: block; height: 30px; width: auto; }
.topnav__logo--dark { display: none; }
html.dark .topnav__logo--light { display: none; }
html.dark .topnav__logo--dark { display: block; }

.topnav__menu {
  display: flex;
  align-items: stretch;
  gap: 2px;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.topnav__menu::-webkit-scrollbar { display: none; }
.topnav__tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 14px;
  color: var(--nav-ink-2);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  transition: color .15s ease, background .15s ease;
}
.topnav__tab i { font-size: 15px; }
.topnav__tab:hover { color: var(--nav-ink); background: var(--nav-hover); }
.topnav__tab.is-active { color: var(--nav-ink); font-weight: 600; }
.topnav__tab.is-active i { color: var(--primary-base); }
.topnav__tab.is-active::after {
  content: "";
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 0;
  height: 2px;
  background: var(--primary-base);
}

.topnav__tools { display: flex; align-items: center; gap: 4px; margin-left: auto; flex: none; }
.topnav__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  align-self: center;
  height: 34px;
  min-width: 34px;
  padding: 0 8px;
  border-radius: 8px;
  color: var(--nav-ink-2);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .06em;
  transition: color .15s ease, background .15s ease;
}
.topnav__btn i { font-size: 18px; }
.topnav__btn:hover { color: var(--nav-ink); background: var(--nav-hover); }
.topnav__badge {
  position: absolute;
  top: 1px;
  right: 1px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--primary-base);
  box-shadow: 0 0 0 2px var(--nav-bg);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1;
}
.topnav__divider { align-self: center; width: 1px; height: 24px; margin: 0 8px; background: var(--nav-line); }
.topnav__profile {
  display: flex;
  align-items: center;
  align-self: center;
  gap: 9px;
  padding: 4px 8px 4px 4px;
  border-radius: 999px;
  text-align: left;
  transition: background .15s ease;
}
.topnav__profile:hover { background: var(--nav-hover); }
.topnav__profile-meta { display: flex; flex-direction: column; gap: 1px; line-height: 1.15; }
.topnav__name { color: var(--nav-ink); font-size: 11px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; }
.topnav__role { color: var(--nav-ink-3); font-size: 10px; letter-spacing: .05em; text-transform: uppercase; }
.topnav__profile > i { color: var(--nav-ink-3); font-size: 11px; }


/* ── Avatar ─────────────────────────────────────────────────────────── */
.topnav__avatar { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px; flex: none; border-radius: 999px; overflow: hidden; background: var(--primary-base); }
.topnav__avatar-initials { font-size: 11px; font-weight: 700; letter-spacing: 0.02em; color: #fff; }
.topnav__avatar img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
html.dark .topnav {
  --nav-bg: #020202;
  --nav-line: rgb(255 255 255 / 0.08);
  --nav-ink: #fff;
  --nav-ink-2: rgb(255 255 255 / 0.66);
  --nav-ink-3: rgb(255 255 255 / 0.5);
  --nav-hover: rgb(255 255 255 / 0.08);
}

/* Self-contained base so the bar looks the same on every page */
ias-topnav { display: block; flex: none; position: relative; z-index: 70; }
ias-topnav, ias-topnav *, ias-topnav *::before, ias-topnav *::after { box-sizing: border-box; }
.topnav { font-family: Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.4; -webkit-font-smoothing: antialiased; }
.topnav a { color: inherit; text-decoration: none; }
.topnav button { margin: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.topnav i { font-style: normal; }
.topnav .hidden { display: none !important; }
.topnav :focus-visible { outline: 2px solid var(--primary-base); outline-offset: -2px; }

@media (max-width: 860px) {
  .topnav__profile-meta { display: none; }
}
@media (max-width: 640px) {
  .topnav { gap: 12px; padding: 0 12px; }
  .topnav__logo { height: 24px; }
  .topnav__tab { padding: 0 10px; }
  .topnav__tab i, .topnav__profile-meta, .topnav__profile > i { display: none; }
  .topnav__divider { margin: 0 4px; }
}
`;

  function injectStyle() {
    if (document.getElementById('ias-topnav-style')) return;
    var style = document.createElement('style');
    style.id = 'ias-topnav-style';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  class IasTopnav extends HTMLElement {
    static get observedAttributes() { return ['active']; }

    connectedCallback() {
      injectStyle();
      // A saved copy (downloadPage) already carries the markup with inlined assets: keep it.
      if (document.documentElement.hasAttribute('data-saved-copy')) return;
      this.render();
      this._ready = true;
    }

    attributeChangedCallback() { if (this._ready) this.render(); }

    render() {
      var active = this.getAttribute('active');
      var tabs = ITEMS.map(function (item) {
        var on = item.key === active;
        return '<a href="' + PAGE(item.href) + '" class="topnav__tab' + (on ? ' is-active' : '') + '" data-ui="nav-item"' + (on ? ' aria-current="page"' : '') + '>' +
          '<i class="ph ' + item.icon + '"></i><span>' + item.label + '</span></a>';
      }).join('');

      this.innerHTML =
        '<header class="topnav" data-ui="topbar">' +
          '<a class="topnav__brand" href="' + PAGE('web-modul-intelligence.html') + '" title="Media Intelligence">' +
            '<img class="topnav__logo topnav__logo--light" src="' + IMG('media-intelligence-logo-light.svg') + '" alt="Media Intelligence" />' +
            '<img class="topnav__logo topnav__logo--dark" src="' + IMG('media-intelligence-logo-dark.svg') + '" alt="" />' +
          '</a>' +
          '<nav class="topnav__menu" data-ui="nav-menu" aria-label="Menu utama">' + tabs + '</nav>' +
          '<div class="topnav__tools">' +
            '<button id="theme-toggle" class="topnav__btn" type="button" title="Ganti tema" aria-label="Ganti tema" data-ui="btn-icon">' +
              '<i class="ph ph-sun icon-sun"></i><i class="ph ph-moon icon-moon hidden"></i></button>' +
            '<button class="topnav__btn" type="button" title="Ganti bahasa" aria-label="Ganti bahasa" data-ui="btn-icon"><i class="ph ph-translate"></i><span>ID</span></button>' +
            '<button class="topnav__btn" type="button" title="Notifikasi" aria-label="Notifikasi, 4 baru" data-ui="btn-icon"><i class="ph ph-bell"></i><span class="topnav__badge">4</span></button>' +
            '<span class="topnav__divider" aria-hidden="true"></span>' +
            '<button class="topnav__profile" type="button" data-ui="dropdown-menu" aria-label="Profil Manager Puspokor">' +
              '<span class="topnav__avatar" data-ui="avatar"><span class="topnav__avatar-initials">MP</span>' +
                '<img src="' + IMG('avatar-manager.jpg') + '" alt="" onerror="this.remove()" /></span>' +
              '<span class="topnav__profile-meta"><span class="topnav__name">Manager Puspokor</span><span class="topnav__role">Manager</span></span>' +
              '<i class="ph ph-caret-down"></i>' +
            '</button>' +
          '</div>' +
        '</header>';
    }
  }

  if (!customElements.get('ias-topnav')) customElements.define('ias-topnav', IasTopnav);
})();
