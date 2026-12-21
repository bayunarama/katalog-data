// --- theme ---
(function () {
  var DEFAULT_MODE = 'light';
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
// Menyimpan halaman sebagai SATU file HTML mandiri: semua stylesheet (lokal + CDN),
// script (lokal + CDN), font, dan gambar di-inline. Peta WebGL & chart di-snapshot.
const __dlAbs = (u, base) => { try { return new URL(u, base || document.baseURI).href; } catch (e) { return null; } };
const __dlText = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.text(); };
const __dlDataUrl = async (u) => {
  const r = await fetch(u);
  if (!r.ok) throw new Error(u);
  const b = await r.blob();
  return new Promise((resolve) => { const fr = new FileReader(); fr.onload = () => resolve(fr.result); fr.readAsDataURL(b); });
};
const __dlSafeScript = (t) => t.replace(/\/\/# sourceMappingURL=.*$/gm, '').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const __dlSafeStyle = (t) => t.replace(/\/\*# sourceMappingURL=.*?\*\//g, '').replace(/<\/style/gi, '<\\/style');

// Inline semua url(...) di CSS jadi data URI (font, gambar). Font: hanya woff2; Google Fonts: hanya subset latin.
async function __dlInlineCss(css, base) {
  if (/fonts\.gstatic\.com/.test(css)) {
    css = css.replace(/\/\*\s*([a-z0-9-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/gi, (m, subset, block) => (subset === 'latin' ? block : ''));
  }
  css = css.replace(/@font-face\s*\{[^}]*\}/g, (block) => block.replace(/src\s*:\s*([^;}]+)/i, (m, val) => {
    const parts = val.split(/,\s*(?=url\()/);
    return 'src:' + (parts.find((p) => /woff2/i.test(p)) || parts[0]);
  }));
  const re = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
  const urls = new Set();
  let m;
  while ((m = re.exec(css))) { if (!/^(data:|#)/i.test(m[2])) urls.add(m[2]); }
  const resolved = {};
  await Promise.all(Array.from(urls).map(async (u) => {
    const abs = __dlAbs(u, base);
    if (!abs) return;
    try { resolved[u] = await __dlDataUrl(abs); } catch (e) { resolved[u] = abs; }
  }));
  return css.replace(re, (all, q, u) => (resolved[u] ? 'url("' + resolved[u] + '")' : all));
}

async function downloadPage() {
  const pageName = location.pathname.split('/').pop() || 'page.html';

  // Lokasi tailwind.css (di-fetch oleh script inline halaman)
  let tailwindHref = null;
  document.querySelectorAll('script:not([src])').forEach(function (s) {
    var m = s.textContent.match(/fetch\(['"]([^'"]+tailwind\.css)['"]\)/);
    if (m) tailwindHref = m[1];
  });

  // Snapshot peta WebGL (Mapbox) supaya ikut tersimpan sebagai gambar
  let mapSnapshot = null;
  if (window.__map && typeof window.__map.getCanvas === 'function') {
    // tunggu peta idle supaya tile + layer choropleth sudah tergambar
    await new Promise((resolve) => {
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(); } };
      try {
        if (window.__map.loaded && window.__map.loaded()) finish();
        else window.__map.once('idle', finish);
      } catch (e) { finish(); }
      setTimeout(finish, 1500);
    });
    mapSnapshot = await new Promise((resolve) => {
      const map = window.__map;
      let settled = false;
      const grab = () => {
        if (settled) return;
        settled = true;
        try { resolve(map.getCanvas().toDataURL('image/png')); } catch (e) { resolve(null); }
      };
      try { map.once('render', grab); map.triggerRepaint(); }
      catch (e) { grab(); }
      setTimeout(() => { if (!settled) { settled = true; resolve(null); } }, 1500);
    });
  }

  // Snapshot semua canvas chart (ECharts) di luar peta
  const liveCanvases = Array.from(document.querySelectorAll('canvas')).filter(c => !c.closest('#map') && !c.hasAttribute('data-live-canvas'));
  const canvasSnaps = liveCanvases.map(c => {
    try { return c.toDataURL('image/png'); } catch (e) { return null; }
  });

  const clone = document.documentElement.cloneNode(true);
  clone.setAttribute('data-saved-copy', ''); // komponen tidak merender ulang di salinan statis

  // Peta. Halaman yang opt-in (window.__downloadLiveMap = true) tetap memakai Mapbox hidup:
  // container dikosongkan agar peta dibuat ulang saat file dibuka, snapshot jadi latar cadangan
  // (tampil kalau Mapbox/tile tidak bisa dimuat), dan data GeoJSON ditanam di file.
  // Halaman lain: canvas WebGL diganti gambar statis (marker/popup DOM tetap ikut).
  const liveMap = window.__downloadLiveMap === true;
  const mapEl = clone.querySelector('#map');
  if (liveMap && mapEl) {
    mapEl.innerHTML = '';
    mapEl.removeAttribute('class');
    if (mapSnapshot) mapEl.style.background = 'url(' + mapSnapshot + ') center / cover no-repeat';
    if (window.__provinceGeo) {
      const geoEl = document.createElement('script');
      geoEl.textContent = __dlSafeScript('window.__INLINE_PROVINCE_GEO = ' + JSON.stringify(window.__provinceGeo) + ';');
      clone.querySelector('head').insertBefore(geoEl, clone.querySelector('head').firstChild);
    }
  }
  const mapCanvas = liveMap ? null : clone.querySelector('#map canvas.mapboxgl-canvas');
  if (mapCanvas && mapSnapshot) {
    const img = document.createElement('img');
    img.src = mapSnapshot;
    img.alt = 'Location map';
    img.setAttribute('data-map-snapshot', '');
    img.setAttribute('style', (mapCanvas.getAttribute('style') || '') + ';display:block;position:absolute;left:0;top:0;width:100%;height:100%;');
    mapCanvas.replaceWith(img);
    clone.querySelectorAll('link[href*="mapbox-gl"], script[src*="mapbox-gl"]').forEach((el) => el.remove());
  }

  const dlBtn = clone.querySelector('button[onclick="downloadPage()"]');
  if (dlBtn) dlBtn.remove();

  // Tailwind: sumber CSS-nya masuk sebagai <style type="text/tailwindcss">
  const twScript = Array.from(clone.querySelectorAll('script:not([src])')).find((s) => /fetch\(['"][^'"]*tailwind\.css['"]\)/.test(s.textContent));
  if (twScript) {
    if (clone.querySelector('style[type="text/tailwindcss"]')) {
      twScript.remove();
    } else if (tailwindHref) {
      try {
        const el = document.createElement('style');
        el.setAttribute('type', 'text/tailwindcss');
        el.textContent = __dlSafeStyle(await __dlText(__dlAbs(tailwindHref)));
        twScript.replaceWith(el);
      } catch (e) { /* biarkan */ }
    }
  }

  // Semua stylesheet <link> (lokal + CDN) -> <style> dengan font/gambar sudah di-inline
  await Promise.all(Array.from(clone.querySelectorAll('link[rel~="stylesheet"][href]')).map(async (link) => {
    const abs = __dlAbs(link.getAttribute('href'));
    if (!abs) return;
    try {
      const st = document.createElement('style');
      st.textContent = __dlSafeStyle(await __dlInlineCss(await __dlText(abs), abs));
      link.replaceWith(st);
    } catch (e) { /* gagal diambil: biarkan link asli */ }
  }));

  // <style> bawaan halaman yang memakai url(...) relatif
  await Promise.all(Array.from(clone.querySelectorAll('style')).map(async (st) => {
    if (!/url\(/.test(st.textContent) || st.getAttribute('type') === 'text/tailwindcss') return;
    try { st.textContent = __dlSafeStyle(await __dlInlineCss(st.textContent, document.baseURI)); } catch (e) { /* biarkan */ }
  }));

  // Semua script eksternal (lokal + CDN) -> inline. script.js hanya bagian tema (tanpa fungsi download).
  await Promise.all(Array.from(clone.querySelectorAll('script[src]')).map(async (el) => {
    const abs = __dlAbs(el.getAttribute('src'));
    if (!abs) return;
    try {
      let code = await __dlText(abs);
      if (/\/js\/script\.js(\?|$)/.test(abs)) code = code.split('// --- download ---')[0].trim();
      const inline = document.createElement('script');
      if (el.getAttribute('type')) inline.setAttribute('type', el.getAttribute('type'));
      inline.textContent = __dlSafeScript(code);
      el.replaceWith(inline);
    } catch (e) { /* gagal diambil: biarkan script asli */ }
  }));

  // Ganti canvas chart dengan snapshot gambar (canvas tidak ikut terserialisasi)
  const cloneCanvases = Array.from(clone.querySelectorAll('canvas')).filter((cv) => !cv.closest('#map') && !cv.hasAttribute('data-live-canvas'));
  cloneCanvases.forEach((cv, i) => {
    const snap = canvasSnaps[i];
    const live = liveCanvases[i];
    if (!snap || !live) return;
    const img = document.createElement('img');
    img.setAttribute('src', snap);
    img.setAttribute('data-canvas-snapshot', '');
    img.setAttribute('alt', live.getAttribute('aria-label') || 'Chart');
    img.setAttribute('style', (live.getAttribute('style') || '') + ';max-width:100%');
    cv.replaceWith(img);
  });

  // Semua gambar (lokal, absolut same-origin, atau CDN yang mengizinkan CORS) -> data URI
  await Promise.all(Array.from(clone.querySelectorAll('img[src]')).map(async (img) => {
    const src = img.getAttribute('src');
    if (!src || /^data:/i.test(src)) return;
    const abs = __dlAbs(src);
    if (!abs) return;
    try { img.setAttribute('src', await __dlDataUrl(abs)); } catch (e) { /* biarkan src asli */ }
  }));

  const html = '<!DOCTYPE html>\n' + clone.outerHTML;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = pageName;
  a.click();
  URL.revokeObjectURL(url);
}
