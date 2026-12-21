/*
 * <filter-context> — dashboard context bar: topic picker + search filters.
 *
 * Usage:
 *   <filter-context topic="MBG01" hint="Applies to the entire dashboard"></filter-context>
 *
 * Events:
 *   'topic-change'  detail: { code, name }
 *   'filter-apply'  detail: { active: true }
 *
 * Self-contained (Shadow DOM + inline SVG icons) — just load this script on a new page.
 */
(() => {
  if (customElements.get('filter-context')) return;

  const TOPICS = [
    { code: '—', name: 'General' },
    { code: 'MBG01', name: 'Makan Bergizi Gratis', mentions: '12.024', period: '30D', status: 'active' },
    { code: 'IKN02', name: 'Ibu Kota Nusantara', mentions: '4.062', period: '30D', status: '' },
    { code: 'HP103', name: 'Harga Pangan & Inflasi', mentions: '5.987', period: '30D', status: '' },
    { code: 'BHM07', name: 'Bencana Hidrometeorologi', mentions: '3.204', period: '30D', status: '' },
    { code: 'KUJ05', name: 'Kualitas Jasa Keuangan', mentions: '3.842', period: '30D', status: '' },
    { code: 'PKD06', name: 'Pemilu Kepala Daerah', mentions: '2.871', period: 'archived', status: 'archived' },
    { code: 'TDL04', name: 'Tarif Daya Listrik', mentions: '2.512', period: 'archived', status: 'archived' },
    { code: 'BBM08', name: 'BBM Bersubsidi', mentions: '2.180', period: '30D', status: '' },
    { code: 'KSD09', name: 'Krisis Sampah Jakarta', mentions: '1.904', period: '30D', status: '' },
    { code: 'PGN01', name: 'Inflasi Harga Pangan', mentions: '1.640', period: '30D', status: '' }
  ];

  const ICON = {
    hash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 4 7.5 20M16.5 4 15 20M4.5 9h15M3.5 15h15"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5 9.5 17.5 19.5 7"/></svg>',
    caret: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 9 12 15.5 18.5 9"/></svg>',
    funnel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 5h17l-6.5 7.5V19l-4 1.5v-8z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="8" r=".9" fill="currentColor" stroke="none"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6 8.5 12l6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 6 15.5 12l-6 6"/></svg>'
  };

  const CSS = `
    :host, * { box-sizing: border-box; }
    :host { display: block; position: relative; z-index: 30; }
    button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
    input { font: inherit; color: inherit; }
    svg { display: block; }
    .ico { display: block; width: 1em; height: 1em; flex: none; }

    .bar {
      display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
      padding: 9px 1rem; background: var(--card);
      border-bottom: 1px solid var(--border-primary);
    }
    .bar__title { font-size: 9.5px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-color-secondary); }

    /* ── Topic picker ── */
    .picker { position: relative; width: fit-content; min-width: 176px; max-width: 320px; }
    .picker__trigger {
      display: flex; width: 100%; align-items: center; gap: 6px; height: 32px;
      padding: 2px 7px 2px 3px; border: 1px solid color-mix(in srgb, var(--primary-base) 38%, transparent);
      border-radius: 8px; background: var(--primary-light); color: var(--text-color-primary);
    }
    .picker__trigger:hover { border-color: color-mix(in srgb, var(--primary-base) 65%, transparent); }
    .picker__icon {
      display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px;
      border-radius: 6px; background: var(--primary-base); color: #fff; font-size: 12px; flex: none;
    }
    .picker__value { flex: 1 1 auto; min-width: 0; text-align: left; font-size: 12px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .picker__check {
      display: inline-flex; align-items: center; justify-content: center; width: 15px; height: 15px;
      border-radius: 999px; background: var(--success-base); color: #fff; font-size: 8px; flex: none;
    }
    .picker__caret { margin-left: 2px; font-size: 11px; color: var(--primary-bold); transition: transform 0.18s ease; }
    .picker.is-open .picker__caret { transform: rotate(180deg); }
    .picker__menu {
      position: absolute; top: calc(100% + 7px); left: 0; z-index: 60; width: 288px; padding: 6px;
      background: var(--card); border: 1px solid var(--border-primary); border-radius: 10px;
      box-shadow: 0 12px 28px rgb(19 22 25 / 0.10); display: none;
      max-height: 372px; flex-direction: column;
    }
    .picker.is-open .picker__menu { display: flex; }
    .picker__list { display: flex; flex-direction: column; overflow-y: auto; max-height: 312px; padding-right: 2px; }
    .picker__list::-webkit-scrollbar { width: 4px; }
    .picker__list::-webkit-scrollbar-thumb { background: var(--border-primary); border-radius: 2px; }
    .picker__option { display: flex; align-items: center; gap: 8px; width: 100%; padding: 7px 8px; border-radius: 7px; text-align: left; color: var(--text-color-primary); }
    .picker__option:hover { background: var(--bg-secondary); }
    .picker__code { font-family: 'Fira Code', ui-monospace, monospace; font-size: 10px; color: var(--text-color-secondary); min-width: 42px; }
    .picker__name { font-size: 12.5px; font-weight: 500; }
    .picker__opt-check { margin-left: auto; font-size: 12px; color: var(--success-base); opacity: 0; }
    .picker__option[aria-selected="true"] { background: var(--primary-light); }
    .picker__option[aria-selected="true"] .picker__opt-check { opacity: 1; }

    /* ── Filter button + panel ── */
    .filter { position: relative; }
    .filter__trigger {
      display: inline-flex; align-items: center; gap: 7px; height: 32px; padding: 0 10px;
      border: 1px solid var(--border-primary); border-radius: 8px; background: var(--card);
      color: var(--text-color-primary); font-size: 12px; font-weight: 700; white-space: nowrap;
      transition: border-color 0.15s ease, background 0.15s ease;
    }
    .filter__trigger:hover { border-color: var(--border-secondary); background: var(--bg-secondary); }
    .filter__icon { font-size: 13px; color: var(--primary-base); }
    .filter__count {
      display: inline-flex; align-items: center; justify-content: center; min-width: 16px; height: 16px;
      padding: 0 4px; border-radius: 999px; background: var(--primary-light); color: var(--primary-bold);
      font-size: 9.5px; font-weight: 800;
    }
    .filter__caret { font-size: 11px; color: var(--text-color-secondary); transition: transform 0.18s ease; }
    .filter.is-open .filter__trigger { border-color: color-mix(in srgb, var(--primary-base) 45%, transparent); background: var(--primary-light); }
    .filter.is-open .filter__caret { transform: rotate(180deg); }
    .filter__pop {
      position: absolute; top: calc(100% + 7px); left: 0; z-index: 70; width: 720px; max-width: calc(100vw - 32px);
      background: var(--card); border: 1px solid var(--border-primary); border-radius: 10px;
      box-shadow: 0 14px 32px rgb(19 22 25 / 0.12); display: none; text-align: left;
    }
    .filter.is-open .filter__pop { display: block; }
    .pop__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 9px 14px; border-bottom: 1px solid var(--border-primary); }
    .pop__title { display: inline-flex; align-items: center; gap: 6px; font-size: 10px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--text-color-secondary); }
    .pop__title .ico { font-size: 12px; }
    .pop__badge { padding: 2px 6px; border-radius: 3px; background: var(--primary-light); border: 1px solid var(--primary-soft); color: var(--primary-bold); font-size: 10px; font-weight: 700; }
    .pop__actions { display: flex; align-items: center; gap: 8px; }
    .pop__ghost { padding: 0 4px; font-size: 10px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-color-secondary); }
    .pop__ghost:hover { color: var(--primary-base); }
    .pop__apply { height: 30px; padding: 0 16px; border-radius: 6px; background: var(--primary-base); color: #fff; font-size: 10px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; }
    .pop__apply:hover { background: var(--primary-bold); }

    .pop__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 12px; padding: 12px 14px; }
    .field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
    .field--wide { grid-column: span 2; }
    .field__label { font-size: 9.5px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-color-secondary); }
    .ctrl {
      display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; height: 32px;
      padding: 0 10px; border: 1px solid var(--border-primary); border-radius: 6px; background: var(--card);
      font-size: 12px; color: var(--text-color-primary); white-space: nowrap; font-family: inherit;
    }
    .ctrl:hover { border-color: var(--border-secondary); }
    .ctrl .ico { font-size: 11px; color: var(--text-color-placeholder); }
    .ctrl--start { justify-content: flex-start; }
    .ctrl input { width: 100%; min-width: 0; border: 0; background: transparent; outline: none; font: inherit; color: inherit; }
    .ctrl input::placeholder { color: var(--text-color-placeholder); }
    .ctrl select { width: 100%; min-width: 0; border: 0; outline: 0; background: transparent; font: inherit; color: inherit; cursor: pointer; appearance: none; }

    .seg { display: flex; align-items: stretch; height: 32px; border: 1px solid var(--border-primary); border-radius: 6px; overflow: hidden; background: var(--card); }
    .seg button { flex: 1; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 600; letter-spacing: 0.02em; color: var(--text-color-secondary); border-right: 1px solid var(--border-primary); }
    .seg button:last-child { border-right: 0; }
    .seg button:hover { color: var(--text-color-primary); background: var(--bg-secondary); }
    .seg button.active { color: var(--primary-base); background: var(--primary-light); box-shadow: inset 0 -2px 0 var(--primary-base); }

    .pop__foot { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 0 14px 12px; }
    .chip { display: inline-flex; align-items: center; gap: 6px; padding: 3px 8px; border: 1px solid var(--border-primary); border-radius: 8px; background: var(--card); font-size: 10px; letter-spacing: 0.03em; text-transform: uppercase; color: var(--text-color-secondary); }
    .chip b { color: var(--text-color-primary); font-weight: 700; }
    .chip .ico { font-size: 10px; cursor: pointer; }
    .chip .ico:hover { color: var(--primary-base); }


    /* ── Go to all topics + modal ── */
    .tp-all {
      display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; height: 32px;
      margin-top: 6px; border: 1px solid var(--border-primary); border-radius: 7px; background: var(--card);
      color: var(--text-color-secondary); font-size: 10.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase;
    }
    .tp-all:hover { border-color: var(--primary-base); color: var(--primary-base); }
    .tp-all .ico { font-size: 12px; }

    .tm-overlay {
      position: fixed; inset: 0; z-index: 300; display: flex; align-items: center; justify-content: center;
      padding: 24px; background: rgb(0 0 0 / 0.5);
    }
    .tm-overlay[hidden] { display: none !important; }
    .tm-dialog {
      display: flex; flex-direction: column; width: min(1160px, 100%); max-height: 92vh;
      border: 1px solid var(--border-primary); border-radius: 12px; background: var(--card);
      box-shadow: 0 24px 60px rgb(0 0 0 / 0.28); overflow: hidden;
    }
    .tm-head { display: flex; align-items: center; gap: 6px; padding: 16px 20px; border-bottom: 1px solid var(--border-primary); }
    .tm-head h2 { margin: 0; display: flex; align-items: center; gap: 6px; font-size: 16px; font-weight: 800; letter-spacing: -0.01em; color: var(--text-color-primary); }
    .tm-head h2 .ico { font-size: 12px; color: var(--text-color-placeholder); }
    .tm-count { margin-left: auto; font-size: 12px; color: var(--text-color-placeholder); }
    .tm-x { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 6px; color: var(--text-color-secondary); }
    .tm-x:hover { background: var(--bg-secondary); color: var(--text-color-primary); }
    .tm-x .ico { font-size: 14px; }
    .tm-body { display: flex; flex-direction: column; gap: 12px; padding: 14px 20px 8px; overflow-y: auto; }
    .tm-search { display: flex; align-items: center; gap: 8px; height: 38px; padding: 0 12px; border: 1px solid var(--border-primary); border-radius: 8px; background: var(--card); color: var(--text-color-placeholder); }
    .tm-search .ico { font-size: 14px; }
    .tm-search input { flex: 1; min-width: 0; height: 100%; border: 0; outline: 0; background: transparent; font-size: 13px; color: var(--text-color-primary); }
    .tm-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .tm-card { position: relative; display: flex; flex-direction: column; gap: 6px; padding: 12px 14px 14px; border: 1px solid var(--border-primary); border-radius: 8px; background: var(--card); text-align: left; }
    .tm-card:hover { border-color: color-mix(in srgb, var(--primary-base) 45%, transparent); }
    .tm-card__top { display: flex; align-items: center; gap: 8px; }
    .tm-card__code { font-family: 'Fira Code', ui-monospace, monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.04em; color: var(--text-color-secondary); }
    .tm-card__fav { margin-left: auto; display: inline-flex; color: var(--text-color-placeholder); }
    .tm-card__fav .ico { font-size: 14px; }
    .tm-card__fav:hover { color: var(--primary-base); }
    .tm-card__name { font-size: 15px; font-weight: 700; letter-spacing: -0.01em; color: var(--text-color-primary); }
    .tm-card__meta { font-size: 12px; color: var(--text-color-placeholder); }
    .tm-card__badge { position: absolute; top: 11px; right: 36px; padding: 2px 8px; border-radius: 6px; font-size: 10px; font-weight: 700; }
    .tm-card--active { border-color: var(--primary-base); background: var(--primary-light); }
    .tm-card--active .tm-card__fav { display: none; }
    .tm-card--active .tm-card__code { color: var(--primary-bold); }
    .tm-card--archived { background: var(--bg-secondary); }
    .tm-card--archived .tm-card__name, .tm-card--archived .tm-card__meta, .tm-card--archived .tm-card__code { color: var(--text-color-placeholder); }
    .tm-card__badge--active { border: 1px solid color-mix(in srgb, var(--primary-base) 45%, transparent); background: var(--card); color: var(--primary-bold); }
    .tm-card__badge--archived { background: color-mix(in srgb, var(--text-color-placeholder) 14%, transparent); color: var(--text-color-secondary); }
    .tm-card__check { position: absolute; top: 10px; right: 12px; color: var(--primary-base); }
    .tm-card__check .ico { font-size: 13px; }
    .tm-page { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 4px 20px 14px; font-size: 12px; color: var(--text-color-secondary); }
    .tm-pager { display: inline-flex; align-items: center; gap: 4px; }
    .tm-pg { display: inline-flex; align-items: center; justify-content: center; min-width: 28px; height: 28px; padding: 0 6px; border: 1px solid var(--border-primary); border-radius: 6px; background: var(--card); color: var(--text-color-secondary); font-size: 12px; }
    .tm-pg .ico { font-size: 12px; }
    .tm-pg.is-active { background: var(--primary-base); border-color: var(--primary-base); color: #fff; }
    .tm-pg:disabled { opacity: 0.45; }
    .tm-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 20px; border-top: 1px solid var(--border-primary); }
    .tm-foot > span { font-size: 12px; color: var(--text-color-placeholder); }
    .tm-actions { display: flex; align-items: center; gap: 8px; }
    .tm-cancel { height: 34px; padding: 0 14px; border: 1px solid var(--border-primary); border-radius: 6px; background: var(--card); color: var(--text-color-primary); font-size: 12px; font-weight: 600; }
    .tm-cancel:hover { border-color: var(--text-color-placeholder); }
    .tm-apply { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 16px; border-radius: 6px; background: var(--primary-base); color: #fff; font-size: 12px; font-weight: 700; }
    .tm-apply:hover { background: var(--primary-bold); }
    .tm-apply .ico { font-size: 12px; }
    @media (max-width: 900px) { .tm-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 640px) { .tm-grid { grid-template-columns: minmax(0, 1fr); } .tm-foot { flex-wrap: wrap; } }

    .hint { margin-left: auto; font-size: 10px; color: var(--text-color-placeholder); }

    /* Opt-in floating mode: <filter-context floating> renders as a compact card (e.g. over a map). */
    :host([floating]) { width: fit-content; max-width: 100%; }
    :host([floating]) .bar {
      gap: 10px; padding: 6px 8px 6px 12px; border: 1px solid var(--border-primary);
      border-radius: 10px; box-shadow: 0 1px 4px rgb(19 22 25 / 0.08);
    }
    :host([floating]) .hint { display: none; }
    @media (max-width: 640px) {
      .picker { width: 100%; max-width: none; }
      .hint { display: none; }
      .pop__grid { grid-template-columns: 1fr; }
      .field--wide { grid-column: auto; }
    }
  `;

  class FilterContext extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }

    /* `topics` opsional: JSON [{ code, name }] — default daftar topik IMA */
    get topics() {
      const raw = this.getAttribute('topics');
      if (raw) {
        try {
          const list = JSON.parse(raw);
          if (Array.isArray(list) && list.length) return list;
        } catch (error) {
          console.warn('[filter-context] topics attribute is not valid JSON');
        }
      }
      return TOPICS;
    }

    get isSocial() { return this.getAttribute('variant') === 'social'; }

    get defaultCode() {
      const topics = this.topics;
      const attr = this.getAttribute('topic');
      if (attr && topics.some((t) => t.code === attr)) return attr;
      return topics.some((t) => t.code === 'MBG01') ? 'MBG01' : topics[0].code;
    }

    connectedCallback() {
      if (this.shadowRoot.querySelector('.bar')) { this.syncTopic(); return; }
      this.render();
      this.bind();
    }

    syncTopic() {
      this.select(this.defaultCode, false);
    }

    render() {
      const topics = this.topics;
      const current = this.defaultCode;
      const currentTopic = topics.find((t) => t.code === current) || topics[0];
      const showName = this.hasAttribute('display-name');
      const display = showName ? currentTopic.name : current;
      const options = topics.map(t => `
        <button class="picker__option" type="button" role="option" aria-selected="${t.code === current}" data-code="${t.code}" data-name="${t.name}">
          <span class="picker__code">${t.code}</span>
          <span class="picker__name">${t.name}</span>
          <i class="picker__opt-check ico">${ICON.check}</i>
        </button>`).join('');

      const socialGrid = `
              <div class="pop__grid">
                <div class="field">
                  <span class="field__label">Accounts</span>
                  <label class="ctrl"><select data-field="accounts" aria-label="Accounts">
                    <option>All Accounts</option>
                    <option>PLN Indonesia</option>
                    <option>Kementerian ESDM</option>
                    <option>DPR RI</option>
                    <option>Public &amp; community</option>
                  </select><i class="ico">${ICON.caret}</i></label>
                </div>
                <div class="field">
                  <span class="field__label">Platform</span>
                  <label class="ctrl"><select data-field="platform" aria-label="Platform">
                    <option>ALL PLATFORM</option>
                    <option>X</option>
                    <option>THREADS</option>
                    <option>INSTAGRAM</option>
                    <option>TIKTOK</option>
                    <option>FACEBOOK</option>
                    <option>YOUTUBE</option>
                  </select><i class="ico">${ICON.caret}</i></label>
                </div>
                <div class="field">
                  <span class="field__label">Period</span>
                  <label class="ctrl"><select data-field="range" aria-label="Time range">
                    <option>LAST 30 DAYS</option>
                    <option>LAST 14 DAYS</option>
                    <option>LAST 7 DAYS</option>
                    <option>LAST 24 HOURS</option>
                    <option>THIS MONTH</option>
                  </select><i class="ico">${ICON.caret}</i></label>
                </div>
                <div class="field field--wide">
                  <span class="field__label">Keyword / Query</span>
                  <label class="ctrl ctrl--start"><i class="ico">${ICON.search}</i>
                    <input type="text" data-field="query" placeholder='Lucene query — e.g. tariff AND "not approved" NOT …' />
                  </label>
                </div>
              </div>`;

      const genericGrid = `
              <div class="pop__grid">
                <div class="field field--wide">
                  <span class="field__label">Source</span>
                  <div class="seg" data-seg>
                    <button type="button" class="active">All Sources</button>
                    <button type="button">Online</button>
                    <button type="button">Printed</button>
                    <button type="button">TV</button>
                  </div>
                </div>
                <div class="field">
                  <span class="field__label">Period</span>
                  <button class="ctrl" type="button"><span>Last 30 Days</span><i class="ico">${ICON.caret}</i></button>
                </div>
                <div class="field">
                  <span class="field__label">Location</span>
                  <button class="ctrl" type="button"><span>All Locations</span><i class="ico">${ICON.caret}</i></button>
                </div>
                <div class="field">
                  <span class="field__label">Language</span>
                  <button class="ctrl" type="button"><span>Indonesian</span><i class="ico">${ICON.caret}</i></button>
                </div>
                <div class="field">
                  <span class="field__label">Sentiment</span>
                  <button class="ctrl" type="button"><span>All Sentiment</span><i class="ico">${ICON.caret}</i></button>
                </div>
                <div class="field">
                  <span class="field__label">Entities</span>
                  <button class="ctrl" type="button"><span>All Entities</span><i class="ico">${ICON.caret}</i></button>
                </div>
                <div class="field">
                  <span class="field__label">Keyword</span>
                  <label class="ctrl ctrl--start">
                    <i class="ico">${ICON.search}</i>
                    <input type="text" placeholder="Search keywords..." />
                  </label>
                </div>
              </div>`;

      this.shadowRoot.innerHTML = `
        <style>${CSS}</style>
        <div class="bar">
          <span class="bar__title">Topic</span>

          <div class="picker" data-picker>
            <button class="picker__trigger" type="button" aria-haspopup="listbox" aria-expanded="false">
              <span class="picker__icon"><i class="ico">${ICON.hash}</i></span>
              <span class="picker__value">${display}</span>
              <span class="picker__check"><i class="ico">${ICON.check}</i></span>
              <i class="picker__caret ico">${ICON.caret}</i>
            </button>
            <div class="picker__menu" role="listbox" aria-label="Select topic">
              <div class="picker__list">${options}</div>
              <button class="tp-all" type="button" data-open-topics><i class="ico">${ICON.grid}</i>Go to all topics</button>
            </div>
          </div>

          <div class="filter" data-filter>
            <button class="filter__trigger" type="button" aria-haspopup="dialog" aria-expanded="false">
              <i class="filter__icon ico">${ICON.funnel}</i>
              <span>Filter</span>
              <span class="filter__count">4</span>
              <i class="filter__caret ico">${ICON.caret}</i>
            </button>

            <div class="filter__pop" role="dialog" aria-label="Search filters">
              <div class="pop__head">
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="pop__title"><i class="ico">${ICON.funnel}</i> Search Filters</span>
                  <span class="pop__badge">4 active</span>
                </div>
                <div class="pop__actions">
                  <button class="pop__ghost" type="button" data-clear>Clear All</button>
                  <button class="pop__apply" type="button" data-apply>Apply</button>
                </div>
              </div>

              ${this.isSocial ? socialGrid : genericGrid}

              ${this.isSocial ? '' : `<div class="pop__foot">
                <span class="field__label" style="margin-right:2px">Active Context</span>
                <span class="chip">Timeframe: <b>30 Days</b> <i class="ico">${ICON.x}</i></span>
                <span class="chip">Sources: <b>All</b> <i class="ico">${ICON.x}</i></span>
                <span class="chip">Lang: <b>Indonesian</b> <i class="ico">${ICON.x}</i></span>
              </div>`}
            </div>
          </div>

          <span class="hint">${this.getAttribute('hint') || 'Applies to the entire dashboard'}</span>
        </div>

        <div class="tm-overlay" data-tm-overlay hidden>
          <div class="tm-dialog" role="dialog" aria-modal="true" aria-labelledby="tm-title">
            <div class="tm-head">
              <h2 id="tm-title">Change topic <i class="ico">${ICON.info}</i></h2>
              <span class="tm-count" data-tm-count></span>
              <button class="tm-x" type="button" data-tm-close aria-label="Close"><i class="ico">${ICON.x}</i></button>
            </div>
            <div class="tm-body">
              <label class="tm-search">
                <i class="ico">${ICON.search}</i>
                <input type="search" data-tm-search placeholder="Search topic code or name" aria-label="Search topic" />
              </label>
              <div class="tm-grid" data-tm-grid></div>
            </div>
            <div class="tm-page">
              <span data-tm-info></span>
              <div class="tm-pager" data-tm-pager></div>
            </div>
            <div class="tm-foot">
              <span>Changes apply to all tabs after applied.</span>
              <div class="tm-actions">
                <button class="tm-cancel" type="button" data-tm-close>Cancel</button>
                <button class="tm-apply" type="button" data-tm-apply><i class="ico">${ICON.check}</i>Apply topic</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    bind() {
      const root = this.shadowRoot;
      const picker = root.querySelector('[data-picker]');
      const pickerTrigger = picker.querySelector('.picker__trigger');
      const filter = root.querySelector('[data-filter]');
      const filterTrigger = filter.querySelector('.filter__trigger');

      const closeAll = () => {
        picker.classList.remove('is-open');
        pickerTrigger.setAttribute('aria-expanded', 'false');
        filter.classList.remove('is-open');
        filterTrigger.setAttribute('aria-expanded', 'false');
      };

      pickerTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = !picker.classList.contains('is-open');
        closeAll();
        picker.classList.toggle('is-open', open);
        pickerTrigger.setAttribute('aria-expanded', String(open));
      });

      picker.querySelectorAll('.picker__option').forEach(opt => {
        opt.addEventListener('click', () => {
          this.select(opt.dataset.code, true, opt.dataset.name);
          closeAll();
        });
      });

      filterTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = !filter.classList.contains('is-open');
        closeAll();
        filter.classList.toggle('is-open', open);
        filterTrigger.setAttribute('aria-expanded', String(open));
      });

      filter.querySelector('.filter__pop').addEventListener('click', (e) => e.stopPropagation());

      filter.querySelectorAll('[data-seg] button').forEach(btn => {
        btn.addEventListener('click', () => {
          filter.querySelectorAll('[data-seg] button').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });

      filter.querySelectorAll('[data-clear]').forEach(b => b.addEventListener('click', () => {
        filter.querySelectorAll('[data-seg] button').forEach((btn, i) => btn.classList.toggle('active', i === 0));
        filter.querySelectorAll('.pop__foot .chip').forEach(chip => { chip.style.display = 'none'; });
      }));

      filter.querySelectorAll('[data-apply]').forEach(b => b.addEventListener('click', () => {
        const detail = { active: true, ...this.getFilterState() };
        this.dispatchEvent(new CustomEvent('filter-apply', { bubbles: true, detail }));
        closeAll();
      }));

      root.querySelectorAll('.pop__foot .chip .ico').forEach(x => {
        x.addEventListener('click', () => { x.closest('.chip').style.display = 'none'; });
      });

      /* ── Change topic modal ── */
      const overlay = root.querySelector('[data-tm-overlay]');
      const grid = root.querySelector('[data-tm-grid]');
      const pager = root.querySelector('[data-tm-pager]');
      const info = root.querySelector('[data-tm-info]');
      const countEl = root.querySelector('[data-tm-count]');
      const searchEl = root.querySelector('[data-tm-search]');
      const PER_PAGE = 9;
      const tmState = { page: 1, term: '', selected: this.getAttribute('topic') || this.defaultCode };

      const listableTopics = () => this.topics.filter((t) => t.code !== '—');

      const tmVisible = () => listableTopics().filter((t) => {
        if (!tmState.term) return true;
        const key = tmState.term.toLowerCase();
        return t.code.toLowerCase().indexOf(key) !== -1 || t.name.toLowerCase().indexOf(key) !== -1;
      });

      const renderTopicModal = () => {
        const list = tmVisible();
        const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
        if (tmState.page > pages) tmState.page = pages;
        const start = (tmState.page - 1) * PER_PAGE;
        const slice = list.slice(start, start + PER_PAGE);

        if (countEl) countEl.textContent = listableTopics().length + ' topics available';

        grid.innerHTML = slice.map((t) => {
          let cls = 'tm-card';
          if (t.code === tmState.selected) cls += ' tm-card--active';
          if (t.status === 'archived') cls += ' tm-card--archived';
          let badge = '';
          if (t.status === 'active') badge = '<span class="tm-card__badge tm-card__badge--active">Active</span>';
          if (t.status === 'archived') badge = '<span class="tm-card__badge tm-card__badge--archived">Archived</span>';
          const check = t.code === tmState.selected ? '<i class="tm-card__check ico">' + ICON.check + '</i>' : '';
          return '<button class="' + cls + '" type="button" data-topic-code="' + t.code + '">' +
            '<span class="tm-card__top"><span class="tm-card__code">' + t.code + '</span>' +
            '<span class="tm-card__fav"><i class="ico">' + ICON.star + '</i></span></span>' +
            '<span class="tm-card__name">' + t.name + '</span>' +
            '<span class="tm-card__meta">' + (t.mentions ? t.mentions + ' mentions · ' + t.period : '') + '</span>' +
            badge + check + '</button>';
        }).join('');

        const from = list.length ? start + 1 : 0;
        const to = Math.min(start + PER_PAGE, list.length);
        if (info) info.textContent = 'Showing ' + from + '–' + to + ' of ' + list.length + ' topics';

        let html = '<button class="tm-pg" type="button" data-page="prev" aria-label="Previous page"' + (tmState.page === 1 ? ' disabled' : '') + '><i class="ico">' + ICON.left + '</i></button>';
        for (let i = 1; i <= pages; i += 1) {
          html += '<button class="tm-pg' + (i === tmState.page ? ' is-active' : '') + '" type="button" data-page="' + i + '">' + i + '</button>';
        }
        html += '<button class="tm-pg" type="button" data-page="next" aria-label="Next page"' + (tmState.page === pages ? ' disabled' : '') + '><i class="ico">' + ICON.right + '</i></button>';
        pager.innerHTML = html;
      };

      const openTopicModal = () => {
        if (!overlay) return;
        tmState.page = 1;
        tmState.term = '';
        tmState.selected = this.getAttribute('topic') || this.defaultCode;
        if (searchEl) searchEl.value = '';
        renderTopicModal();
        overlay.hidden = false;
      };

      const closeTopicModal = () => { if (overlay) overlay.hidden = true; };

      const openAll = root.querySelector('[data-open-topics]');
      if (openAll) {
        openAll.addEventListener('click', (event) => {
          event.stopPropagation();
          closeAll();
          openTopicModal();
        });
      }

      if (overlay) {
        overlay.addEventListener('click', (event) => {
          if (event.target === overlay) closeTopicModal();
        });
        overlay.querySelectorAll('[data-tm-close]').forEach((btn) => btn.addEventListener('click', closeTopicModal));

        if (searchEl) {
          searchEl.addEventListener('input', (event) => {
            tmState.term = event.target.value.trim();
            tmState.page = 1;
            renderTopicModal();
          });
        }

        grid.addEventListener('click', (event) => {
          const card = event.target.closest('[data-topic-code]');
          if (!card) return;
          tmState.selected = card.getAttribute('data-topic-code');
          renderTopicModal();
        });

        pager.addEventListener('click', (event) => {
          const btn = event.target.closest('[data-page]');
          if (!btn || btn.disabled) return;
          const value = btn.getAttribute('data-page');
          const pages = Math.max(1, Math.ceil(tmVisible().length / PER_PAGE));
          if (value === 'prev') tmState.page = Math.max(1, tmState.page - 1);
          else if (value === 'next') tmState.page = Math.min(pages, tmState.page + 1);
          else tmState.page = parseInt(value, 10);
          renderTopicModal();
        });

        overlay.querySelector('[data-tm-apply]').addEventListener('click', () => {
          const topic = this.topics.find((t) => t.code === tmState.selected);
          this.select(tmState.selected, true, topic ? topic.name : '');
          closeTopicModal();
        });
      }

      document.addEventListener('click', (e) => {
        if (!e.composedPath().includes(this)) closeAll();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        closeAll();
        closeTopicModal();
      });
    }

    getFilterState() {
      const root = this.shadowRoot;
      const val = (field) => {
        const el = root && root.querySelector(`[data-field="${field}"]`);
        return el ? el.value : '';
      };
      const code = this.getAttribute('topic');
      const topic = this.topics.find((t) => t.code === code);
      return {
        topic: code,
        topicName: topic ? topic.name : '',
        accounts: val('accounts'),
        platform: val('platform'),
        range: val('range'),
        query: val('query'),
      };
    }

    reset() {
      const root = this.shadowRoot;
      if (!root) return;
      root.querySelectorAll('[data-field]').forEach((el) => {
        if (el.tagName === 'SELECT') el.selectedIndex = 0;
        else el.value = '';
      });
      root.querySelectorAll('[data-seg] button').forEach((btn, i) => btn.classList.toggle('active', i === 0));
    }

    select(code, emit, name) {
      const root = this.shadowRoot;
      if (!root) return;
      const topic = this.topics.find((t) => t.code === code);
      const label = code === '—'
        ? (topic ? topic.name : 'General')
        : (this.hasAttribute('display-name') && topic ? topic.name : code);
      root.querySelector('.picker__value').textContent = label;
      root.querySelectorAll('.picker__option').forEach(o => {
        o.setAttribute('aria-selected', String(o.dataset.code === code));
      });
      this.setAttribute('topic', code);
      if (emit) {
        const opt = [...root.querySelectorAll('.picker__option')].find(o => o.dataset.code === code);
        this.dispatchEvent(new CustomEvent('topic-change', {
          bubbles: true,
          detail: { code, name: name || (opt ? opt.dataset.name : '') }
        }));
      }
    }
  }

  customElements.define('filter-context', FilterContext);
})();
