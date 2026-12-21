/*
 * <stat-card> — pastel KPI tile with sparkline silhouette.
 *
 * Usage:
 *   <stat-card
 *     label="Total News"
 *     value="2.004"
 *     suffix=""                        (optional, e.g. "Positive")
 *     delta="+47,2%"
 *     trend="up"                       (up | down)
 *     tone="info"                      (info | success | quinary | danger)
 *     comparison="vs periode lalu"     (optional, defaults to "vs periode lalu")
 *     info="tooltip teks ikon info"   (optional)
 *     note="Online 1.211 · Printed 449 · TV 344"   (optional footer line)
 *     spark="a"                        (a | b | c | d — silhouette variant)
 *   ></stat-card>
 *
 * Colors come from the active theme tokens, so dark mode follows automatically.
 */
(() => {
  if (customElements.get('stat-card')) return;

  const INFO_ICON = `<svg class="info" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.4" stroke="currentColor" stroke-width="1.1"/><path d="M8 7.1v4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="4.9" r=".8" fill="currentColor"/></svg>`;

  const ARROWS = {
    up: `<svg class="arrow" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 9.6V2.6M3.1 5.5 6 2.5l2.9 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    down: `<svg class="arrow" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 2.4v7M3.1 6.5 6 9.5l2.9-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  // [front silhouette, back silhouette] — low-poly mountains like the reference
  const SPARKS = {
    a: [
      'M0 90 L0 62 L20 48 L40 66 L58 34 L76 58 L96 26 L116 50 L136 20 L156 46 L176 32 L196 56 L220 42 L220 90 Z',
      'M0 90 L0 74 L26 64 L48 76 L70 52 L92 68 L114 46 L136 64 L158 44 L180 62 L202 50 L220 64 L220 90 Z'
    ],
    b: [
      'M0 90 L0 54 L22 66 L44 38 L66 60 L88 30 L110 52 L132 24 L154 48 L176 34 L198 58 L220 44 L220 90 Z',
      'M0 90 L0 70 L24 58 L46 72 L68 48 L90 66 L112 42 L134 60 L156 38 L178 56 L200 46 L220 60 L220 90 Z'
    ],
    c: [
      'M0 90 L0 66 L24 50 L46 70 L68 42 L90 64 L112 36 L134 58 L156 28 L178 52 L200 36 L220 58 L220 90 Z',
      'M0 90 L0 76 L22 66 L44 78 L66 56 L88 70 L110 50 L132 66 L154 46 L176 64 L198 54 L220 68 L220 90 Z'
    ],
    d: [
      'M0 90 L0 58 L18 70 L40 44 L62 66 L84 34 L106 56 L128 28 L150 50 L172 38 L194 60 L220 46 L220 90 Z',
      'M0 90 L0 72 L24 62 L46 74 L68 50 L90 66 L112 44 L134 62 L156 40 L178 58 L200 48 L220 62 L220 90 Z'
    ]
  };

  const CSS = `
    :host, *, *::before, *::after { box-sizing: border-box; }
    :host { display: block; min-width: 0; }
    .card {
      --stat-bg: var(--card);
      --stat-accent: var(--info-base);
      --stat-line: var(--border-primary);
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 104px;
      padding: 12px 14px 10px;
      overflow: hidden;
      border: 1px solid var(--stat-line);
      border-radius: 10px;
      background: var(--stat-bg);
      color: var(--text-color-primary);
      box-shadow: none;
      font-family: inherit;
    }
    /* Semua tone memakai surface putih (--card); accent hanya dipakai untuk sparkline */
    :host([tone="info"]) .card      { --stat-accent: var(--info-base); }
    :host([tone="success"]) .card   { --stat-accent: var(--success-base); }
    :host([tone="tertiary"]) .card  { --stat-accent: var(--tertiary-base); }
    :host([tone="secondary"]) .card { --stat-accent: var(--secondary-base); }
    :host([tone="quinary"]) .card   { --stat-accent: var(--quinary-base); }
    :host([tone="danger"]) .card    { --stat-accent: var(--primary-base); }

    /* State dipakai lintas dashboard (ISA memakai .is-loading/.is-empty/.is-error) */
    :host(.is-empty) .delta, :host(.is-empty) .spark,
    :host(.is-error) .delta, :host(.is-error) .spark { visibility: hidden; }
    :host(.is-loading) .card > * { visibility: hidden; }

    .label {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 12.5px;
      font-weight: 500;
      letter-spacing: 0.005em;
      color: color-mix(in srgb, var(--text-color-secondary) 72%, var(--stat-accent));
    }
    .label .info { width: 12px; height: 12px; opacity: 0.5; flex: none; }
    .info-i { display: inline-flex; align-items: center; flex: none; }
    .icon-slot { position: absolute; top: 11px; right: 13px; display: inline-flex; font-size: 16px; line-height: 1; color: color-mix(in srgb, var(--text-color-secondary) 55%, transparent); pointer-events: none; }
    .hint { position: relative; z-index: 1; display: block; margin-top: 6px; font-size: 10.5px; line-height: 1.35; color: var(--text-color-secondary); }

    .value {
      position: relative;
      z-index: 1;
      display: block;
      margin-top: 5px;
      font-size: 28px;
      line-height: 1.04;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text-color-primary);
    }
    .value small { margin-left: 5px; font-size: 15px; font-weight: 600; letter-spacing: 0; }

    .meta {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 6px;
    }
    .delta { display: inline-flex; align-items: center; gap: 2px; font-size: 11.5px; font-weight: 700; }
    .delta.up { color: var(--success-base); }
    .delta.down { color: var(--error-base); }
    .delta .arrow { width: 11px; height: 11px; }
    .cmp { font-size: 10.5px; color: var(--text-color-secondary); }

    .note {
      position: relative;
      z-index: 1;
      display: block;
      margin-top: auto;
      padding-top: 8px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      font-size: 9px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: color-mix(in srgb, var(--text-color-secondary) 78%, transparent);
    }

    .spark {
      position: absolute;
      right: -10px;
      bottom: -2px;
      z-index: 0;
      width: 56%;
      height: 58%;
      color: var(--stat-accent);
      pointer-events: none;
    }
    .spark .g0 { stop-color: var(--stat-accent); stop-opacity: 0.30; }
    .spark .g1 { stop-color: var(--stat-accent); stop-opacity: 0.02; }

    :host([state="empty"]) .spark,
    :host([state="error"]) .spark,
    :host([state="empty"]) .delta,
    :host([state="error"]) .delta { display: none; }

    @media (prefers-reduced-motion: no-preference) {
      .spark { transition: opacity 0.2s ease; }
      .card:hover .spark { opacity: 0.9; }
    }
  `;

  const escapeHtml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  class StatCard extends HTMLElement {
    static get observedAttributes() {
      return ['label', 'value', 'suffix', 'delta', 'trend', 'tone', 'comparison', 'info', 'note', 'spark', 'hint', 'hide-meta', 'hide-spark'];
    }

    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }

    connectedCallback() { this.render(); }
    attributeChangedCallback() { if (this.shadowRoot) this.render(); }

    render() {
      const attr = (name) => this.getAttribute(name) || '';
      const trend = attr('trend') === 'down' ? 'down' : 'up';
      const variant = SPARKS[attr('spark')] || SPARKS.a;
      const suffix = attr('suffix');
      const note = attr('note');
      const info = attr('info');
      const hint = attr('hint');
      const hideMeta = this.hasAttribute('hide-meta');
      const hideSpark = this.hasAttribute('hide-spark');
      const infoIcon = info
        ? `<span class="info-i" title="${escapeHtml(info)}" aria-label="${escapeHtml(info)}">${INFO_ICON}</span>`
        : INFO_ICON;
      const comparison = attr('comparison') || 'vs periode lalu';

      this.shadowRoot.innerHTML = `
        <style>${CSS}</style>
        <article class="card" part="card">
          <span class="icon-slot"><slot name="icon"></slot></span>
          <span class="label">${escapeHtml(attr('label'))}${infoIcon}</span>
          <span class="value">${escapeHtml(attr('value'))}${suffix ? `<small>${escapeHtml(suffix)}</small>` : ''}</span>
          ${hint ? `<span class="hint">${escapeHtml(hint)}</span>` : ''}
          ${hideMeta ? '' : `<span class="meta">
            <span class="delta ${trend}">${ARROWS[trend]}${escapeHtml(attr('delta'))}</span>
            <span class="cmp">${escapeHtml(comparison)}</span>
          </span>`}
          ${note ? `<span class="note">${escapeHtml(note)}</span>` : ''}
          ${hideSpark ? '' : `<svg class="spark" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="stat-spark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" class="g0"/>
                <stop offset="1" class="g1"/>
              </linearGradient>
            </defs>
            <path d="${variant[1]}" fill="currentColor" opacity="0.09"/>
            <path d="${variant[0]}" fill="url(#stat-spark)"/>
          </svg>`}
        </article>
      `;
    }
  }

  customElements.define('stat-card', StatCard);
})();
