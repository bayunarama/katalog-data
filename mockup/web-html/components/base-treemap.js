/*
 * <base-treemap> — kartu treemap design-system (reusable)
 * ============================================================
 * Tampilan: header + sub-header + tile pastel dengan border berwarna + footer.
 * Warna & tipografi 100% token design system; tema light/dark otomatis.
 *
 * Pasang:
 *   <script src="components/base-treemap.js"></script>   (butuh ECharts global)
 *
 * Pakai:
 *   <base-treemap
 *     title="Top Tema"
 *     hint="Area menunjukkan volume berita per tema"
 *     note="Klik tile untuk membuka detail tema"
 *     unit="berita"
 *     count-label="tema"
 *     metric="Precision Index: 98,4%"
 *     height="420"
 *     items='[{"label":"Kualitas Gizi","value":1204,"tone":"info"}, …]'>
 *   </base-treemap>
 *
 * Atribut:
 *   items        JSON [{ label, value, tone? }]  (juga bisa di-set via properti `items`)
 *   title        judul kartu (default "Top Tema")
 *   hint         teks kecil di kanan header
 *   note         teks kecil di kiri sub-header (default "Klik tile untuk membuka detail")
 *   unit         satuan nilai (default "berita")
 *   count-label  label jumlah di kanan sub-header (default "ITEM")
 *   metric       teks tambahan di footer, mis. "Precision Index: 98,4%"
 *   footer       override total teks footer
 *   height       tinggi area treemap px (default 420)
 *   tones        override palet tone, JSON array nama tone
 *
 * Tone: primary · info · success · warning · error · tertiary · quaternary · quinary · neutral
 * Event: 'treemap-select' { label, value, tone, item } · 'treemap-expand' · 'treemap-download'
 */
(() => {
  if (customElements.get('base-treemap')) return;

  const TONES = {
    primary: ['--primary-light', '--primary-base'],
    info: ['--info-light', '--info-base'],
    success: ['--success-light', '--success-base'],
    warning: ['--warning-light', '--warning-base'],
    error: ['--error-light', '--error-base'],
    tertiary: ['--tertiary-light', '--tertiary-base'],
    quaternary: ['--quaternary-light', '--quaternary-base'],
    quinary: ['--quinary-light', '--quinary-base'],
    neutral: ['--neutral-soft', '--border-secondary'],
  };
  const DEFAULT_TONES = ['info', 'error', 'warning', 'success', 'tertiary', 'quinary', 'primary', 'quaternary'];
  const FONT = "Roboto, 'Helvetica Neue', Arial, sans-serif";

  const ICONS = {
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/></svg>',
  };

  const CSS = `
    :host { display: block; min-width: 0; }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
    svg { display: block; width: 1em; height: 1em; }

    .card {
      display: flex; flex-direction: column; min-width: 0; overflow: hidden;
      background: var(--treemap-surface, var(--card)); border: 1px solid var(--border-primary); border-radius: 8px;
      box-shadow: none; font-size: 12px; color: var(--text-color-primary);
      font-family: ${FONT};
    }
    .hd { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 9px 12px; border-bottom: 1px solid var(--border-primary); }
    .hd__title { margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-color-primary); }
    .hd__right { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .hd__hint { font-size: 10px; letter-spacing: 0.04em; color: var(--text-color-placeholder); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .icon-btn { width: 22px; height: 22px; flex: none; display: inline-flex; align-items: center; justify-content: center; border-radius: 4px; color: var(--text-color-secondary); font-size: 13px; }
    .icon-btn:hover { background: var(--bg-secondary); color: var(--primary-base); }

    .sub { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 7px 12px; border-bottom: 1px solid var(--border-primary); }
    .sub__note { font-size: 11px; color: var(--text-color-secondary); }
    .sub__count { font-size: 10px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-color-primary); white-space: nowrap; }

    .body { flex: 1 1 auto; min-height: 0; padding: 6px; background: var(--treemap-surface, var(--card)); }
    .chart { width: 100%; }

    .ft { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 12px; border-top: 1px solid var(--border-primary); }
    .ft__left { display: flex; align-items: center; gap: 6px; min-width: 0; font-size: 10px; color: var(--text-color-placeholder); }
    .ft__dot { width: 7px; height: 7px; flex: none; border-radius: 999px; background: var(--primary-base); }
    .ft__text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    @media (max-width: 640px) {
      .hd__hint { display: none; }
    }
  `;

  const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const toRgb = (color) => {
    let c = String(color || '').trim();
    if (c.startsWith('#')) {
      if (c.length === 4) c = '#' + c.slice(1).split('').map((ch) => ch + ch).join('');
      const n = parseInt(c.slice(1), 16);
      return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
    }
    const m = c.match(/(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/);
    return m ? { r: +m[1], g: +m[2], b: +m[3] } : { r: 17, g: 18, b: 21 };
  };
  /* weight = porsi warna a */
  const mixRgb = (a, b, weight) => {
    const A = toRgb(a);
    const B = toRgb(b);
    const w = Math.max(0, Math.min(1, weight));
    return `rgb(${Math.round(A.r * w + B.r * (1 - w))}, ${Math.round(A.g * w + B.g * (1 - w))}, ${Math.round(A.b * w + B.b * (1 - w))})`;
  };
  const fmt = (value) => Number(value).toLocaleString('id-ID');
  const esc = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  class BaseTreemap extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
      return ['items', 'title', 'hint', 'note', 'unit', 'height', 'count-label', 'footer', 'metric', 'tones'];
    }

    connectedCallback() {
      if (!this._built) {
        this.build();
        this._built = true;
        this._ro = new ResizeObserver(() => this.chart && this.chart.resize());
        this._ro.observe(this.chartEl);
        this._theme = new MutationObserver(() => this.repaint());
        this._theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      }
      this.paint();
    }

    disconnectedCallback() {
      if (this._ro) this._ro.disconnect();
      if (this._theme) this._theme.disconnect();
      if (this.chart) { this.chart.dispose(); this.chart = null; }
    }

    attributeChangedCallback(name) {
      if (!this._built) return;
      if (name === 'items') { this.paint(); return; }
      if (name === 'height') {
        if (this.chartEl) {
          this.chartEl.style.height = `${Number(this.getAttribute('height')) || 420}px`;
          if (this.chart) this.chart.resize();
        }
        return;
      }
      this.syncChrome();
    }

    get items() {
      try { return JSON.parse(this.getAttribute('items') || '[]'); } catch (error) { return []; }
    }

    set items(value) {
      this.setAttribute('items', JSON.stringify(value || []));
    }

    build() {
      this.shadowRoot.innerHTML = `
        <style>${CSS}</style>
        <article class="card" part="card">
          <div class="hd">
            <h2 class="hd__title" part="title"></h2>
            <div class="hd__right">
              <span class="hd__hint"></span>
              <button class="icon-btn" type="button" data-expand title="Perbesar" aria-label="Perbesar treemap">${ICONS.expand}</button>
            </div>
          </div>
          <div class="sub">
            <span class="sub__note"></span>
            <span class="sub__count"></span>
          </div>
          <div class="body"><div class="chart" role="img"></div></div>
          <div class="ft">
            <span class="ft__left"><span class="ft__dot"></span><span class="ft__text"></span></span>
            <button class="icon-btn" type="button" data-download title="Unduh PNG" aria-label="Unduh treemap sebagai PNG">${ICONS.download}</button>
          </div>
        </article>`;

      this.chartEl = this.shadowRoot.querySelector('.chart');
      this.shadowRoot.querySelector('[data-expand]').addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('treemap-expand', { bubbles: true, detail: { items: this.items } }));
      });
      this.shadowRoot.querySelector('[data-download]').addEventListener('click', () => this.download());
    }

    syncChrome() {
      const root = this.shadowRoot;
      if (!root) return;
      const items = this.items;
      const unit = this.getAttribute('unit') || 'berita';
      const countLabel = this.getAttribute('count-label') || 'ITEM';
      root.querySelector('.hd__title').textContent = this.getAttribute('title') || 'Top Tema';
      root.querySelector('.hd__hint').textContent = this.getAttribute('hint') || 'Area menunjukkan volume per item';
      root.querySelector('.sub__note').textContent = this.getAttribute('note') || 'Klik tile untuk membuka detail';
      root.querySelector('.sub__count').textContent = `${items.length} ${countLabel}`;
      root.querySelector('.chart').setAttribute('aria-label', `${this.getAttribute('title') || 'Treemap'} — ${items.length} ${countLabel}`);

      const top = [...items].sort((a, b) => b.value - a.value)[0];
      const metric = this.getAttribute('metric');
      const auto = top
        ? `Tema terbesar: ${top.label} (${fmt(top.value)} ${unit})${metric ? ` · ${metric}` : ''}`
        : '';
      root.querySelector('.ft__text').textContent = this.getAttribute('footer') || auto;
    }

    paint() {
      if (!this.chartEl) return;
      const items = this.items;
      this.syncChrome();
      const height = Number(this.getAttribute('height')) || 420;
      this.chartEl.style.height = `${height}px`;

      if (typeof echarts === 'undefined') {
        this.chartEl.innerHTML = '<div style="padding:24px;text-align:center;font-size:12px;color:var(--text-color-placeholder)">ECharts belum dimuat</div>';
        return;
      }
      if (!items.length) {
        this.chartEl.innerHTML = '<div style="padding:24px;text-align:center;font-size:12px;color:var(--text-color-placeholder)">Tidak ada data</div>';
        return;
      }

      const unit = this.getAttribute('unit') || 'berita';
      let palette = DEFAULT_TONES;
      try {
        const custom = JSON.parse(this.getAttribute('tones') || 'null');
        if (Array.isArray(custom) && custom.length) palette = custom;
      } catch (error) { /* pakai default */ }

      const dark = document.documentElement.classList.contains('dark');
      /* Dark: kartu sedikit lebih terang dari --card; tile = campuran tone ke kartu (bukan putih) */
      const surface = dark ? mixRgb(cssVar('--card'), '#ffffff', 0.96) : cssVar('--card');
      this._surface = surface;
      this.style.setProperty('--treemap-surface', surface);
      if (this.chartEl) this.chartEl.style.background = surface;

      const total = items.reduce((sum, it) => sum + (Number(it.value) || 0), 0);
      /* Tile terpilih (default: tile terbesar) diberi border tebal seperti referensi */
      if (this._itemsLen !== items.length) { this._selIdx = null; this._itemsLen = items.length; }
      if (this._selIdx == null) {
        this._selIdx = items.reduce((best, it, i, arr) =>
          (Number(it.value) || 0) > (Number(arr[best].value) || 0) ? i : best, 0);
      }
      const data = items.map((item, index) => {
        const tone = TONES[item.tone] ? item.tone : palette[index % palette.length];
        const [bg, border] = TONES[tone] || TONES.info;
        return {
          name: item.label,
          value: Number(item.value) || 0,
          tone,
          itemStyle: {
            /* Light: fill pastel; Dark: hue gelap (campuran tone ke surface, bukan putih) */
            color: dark ? mixRgb(cssVar(border), surface, 0.18) : cssVar(bg),
            /* Border selalu warna hue penuh (saturasi), termasuk dark mode */
            borderColor: cssVar(border),
            borderWidth: index === this._selIdx ? 3 : 1,
            borderRadius: 0,
            gapWidth: 4,
          },
        };
      });

      if (!this.chart || echarts.getInstanceByDom(this.chartEl) == null) {
        if (this.chart) this.chart.dispose();
        this.chart = echarts.init(this.chartEl);
      }

      const textPrimary = cssVar('--text-color-primary');
      const textSecondary = cssVar('--text-color-secondary');

      this.chart.setOption({
        backgroundColor: 'transparent',
        textStyle: { fontFamily: FONT },
        tooltip: {
          backgroundColor: surface,
          borderColor: cssVar('--border-primary'),
          borderWidth: 1,
          padding: [8, 10],
          textStyle: { color: textPrimary, fontSize: 11, fontFamily: FONT },
          formatter: (params) => `
            <div style="font-weight:600;margin-bottom:2px">${esc(params.name)}</div>
            <div style="color:${textSecondary}">${fmt(params.value)} ${esc(unit)}</div>`,
        },
        series: [{
          type: 'treemap',
          roam: false,
          nodeClick: false,
          breadcrumb: { show: false },
          width: '100%',
          height: '100%',
          top: 0, left: 0, right: 0, bottom: 0,
          sort: (a, b) => b.value - a.value,
          data,
          label: {
            show: true,
            position: 'inside',
            align: 'center',
            verticalAlign: 'middle',
            fontSize: 13,
            lineHeight: 18,
            formatter: (params) => {
              const share = total ? (params.value / total) * 100 : 0;
              /* Potong judul manual (bukan overflow) supaya tiap baris punya lebar alami → rata tengah */
              const title = params.name.length > 22 ? params.name.slice(0, 21) + '…' : params.name;
              /* Tile kecil: judul + 1 baris; tile besar: judul + 2 baris statistik */
              const lines = [`{t|${title}}`, `{s|${esc(unit)}: ${fmt(params.value)}}`];
              if (share >= 5) lines.push(`{s|${share.toFixed(1).replace('.', ',')}% dari total}`);
              return lines.join('\n');
            },
            rich: {
              t: { color: textPrimary, fontSize: 13, fontWeight: 700, lineHeight: 19, align: 'center' },
              s: { color: textSecondary, fontSize: 11, fontWeight: 400, lineHeight: 16, align: 'center' },
            },
          },
          labelLayout: (params) => {
            const rect = params.rect;
            const labelH = params.labelRect ? params.labelRect.height : 0;
            if (!rect) return;
            /* ECharts menempelkan blok label ke atas tile → geser agar pusat teks = pusat kotak */
            return { dy: rect.height / 2 - labelH / 2 };
          },
          upperLabel: { show: false },
          itemStyle: { borderColor: surface, borderWidth: 1, gapWidth: 4, borderRadius: 0 },
          levels: [{ itemStyle: { borderWidth: 0, gapWidth: 4 } }],
          emphasis: {
            itemStyle: { borderWidth: 3 },
            label: { fontSize: 12.5, fontWeight: 700 },
          },
        }],
      }, true);

      this.chart.off('click');
      this.chart.on('click', (params) => {
        const item = data[params.dataIndex] || {};
        if (this._selIdx !== params.dataIndex) {
          this._selIdx = params.dataIndex;
          this.repaint();
        }
        this.dispatchEvent(new CustomEvent('treemap-select', {
          bubbles: true,
          detail: { label: params.name, value: params.value, tone: item.tone, item: items.find((it) => it.label === params.name) || null },
        }));
      });
    }

    repaint() {
      if (!this.chart) { this.paint(); return; }
      this.chart.dispose();
      this.chart = null;
      this.paint();
    }

    download() {
      if (!this.chart) return;
      const url = this.chart.getDataURL({ type: 'png', pixelRatio: 2, backgroundColor: this._surface || cssVar('--card') });
      const link = document.createElement('a');
      link.href = url;
      link.download = `${(this.getAttribute('title') || 'treemap').toLowerCase().replace(/\s+/g, '-')}.png`;
      link.click();
      this.dispatchEvent(new CustomEvent('treemap-download', { bubbles: true }));
    }
  }

  customElements.define('base-treemap', BaseTreemap);
})();
