// --- theme ---
(function () {
  var DEFAULT_MODE = 'dark';
  var btn = document.getElementById('theme-toggle');
  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  var mode = localStorage.getItem('theme') || DEFAULT_MODE;

  function applyTheme(nextMode) {
    mode = nextMode;
    var isDark = mode === 'dark' || (mode === 'system' && systemTheme.matches);
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', mode);

    if (btn) {
      btn.querySelector('.icon-sun').classList.toggle('hidden', isDark);
      btn.querySelector('.icon-moon').classList.toggle('hidden', !isDark);
    }

    document.querySelectorAll('[data-theme-mode]').forEach(function (modeButton) {
      var isActive = modeButton.dataset.themeMode === mode;
      modeButton.classList.toggle('bg-primary-light', isActive);
      modeButton.classList.toggle('text-primary', isActive);
      modeButton.classList.toggle('text-muted-foreground', !isActive);
      modeButton.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    setTimeout(function () {
      if (window.__reinitCharts) window.__reinitCharts();
      if (window.__onThemeToggle) window.__onThemeToggle(isDark);
    }, 50);
  }

  applyTheme(mode);

  if (btn) {
    btn.addEventListener('click', function () {
      applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
    });
  }

  document.querySelectorAll('[data-theme-mode]').forEach(function (modeButton) {
    modeButton.addEventListener('click', function () {
      applyTheme(this.dataset.themeMode);
    });
  });

  systemTheme.addEventListener('change', function () {
    if (mode === 'system') applyTheme('system');
  });
})();

// --- download ---
async function downloadPage() {
  const pageName = location.pathname.split('/').pop() || 'page.html';

  // Resolve theme-pinned variable.css — check for css/{theme}/variable.css first, fall back to css/variable.css
  const varLink = document.querySelector('link[href*="/variable.css"]');
  const varHref = varLink ? varLink.getAttribute('href') : 'css/variable.css';

  // Resolve styles.css
  const stylesLink = document.querySelector('link[href$="styles.css"]');
  const stylesHref = stylesLink ? stylesLink.getAttribute('href') : 'css/styles.css';

  // Resolve tailwind.css — check the fetch inside the tailwind theme script
  const scripts = document.querySelectorAll('script');
  let tailwindHref = 'css/tailwind.css';
  scripts.forEach(function(s) {
    var m = s.textContent.match(/fetch\(['"]([^'"]+tailwind\.css)['"]\)/);
    if (m) tailwindHref = m[1];
  });

  const [variableCss, stylesCss, tailwindCss, scriptJs] = await Promise.all([
    fetch(varHref).then(r => r.text()),
    fetch(stylesHref).then(r => r.text()),
    fetch(tailwindHref).then(r => r.text()),
    fetch('js/script.js').then(r => r.text()),
  ]);

  const clone = document.documentElement.cloneNode(true);

  const dlBtn = clone.querySelector('button[onclick="downloadPage()"]');
  if (dlBtn) dlBtn.remove();

  const linkEl = clone.querySelector('link[href*="/variable.css"]');
  if (linkEl) {
    const s = document.createElement('style');
    s.textContent = variableCss;
    linkEl.replaceWith(s);
  }

  const stylesLinkEl = clone.querySelector('link[href$="styles.css"]');
  if (stylesLinkEl) {
    const s = document.createElement('style');
    s.textContent = stylesCss;
    stylesLinkEl.replaceWith(s);
  }

  clone.querySelectorAll('script').forEach(s => {
    if (s.textContent.includes("fetch('css/") && s.textContent.includes("tailwind.css")) {
      const el = document.createElement('style');
      el.setAttribute('type', 'text/tailwindcss');
      el.textContent = tailwindCss;
      s.replaceWith(el);
    }
  });

  const scriptSrcEl = clone.querySelector('script[src="js/script.js"]');
  if (scriptSrcEl) {
    const themeJs = scriptJs.split('// --- download ---')[0].trim();
    const el = document.createElement('script');
    el.textContent = themeJs;
    scriptSrcEl.replaceWith(el);
  }

  const html = '<!DOCTYPE html>\n' + clone.outerHTML;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = pageName;
  a.click();
  URL.revokeObjectURL(url);
}
