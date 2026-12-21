/*
 * <news-list> — shared news/list-news component for IMA pages.
 *
 * It upgrades existing static news markup instead of owning data fetching:
 *   <news-list data-variant="corpus">…li.corpus-row…</news-list>
 *   <news-list data-variant="reader">…article.nl-item/inf-rel…</news-list>
 *   <news-list data-variant="feed">…a.feed-item…</news-list>
 *
 * The visual language follows the news reference: rounded card, thumbnail,
 * source/logo row, large headline, and timestamp. Theme colors stay tokenized.
 */
(() => {
  if (customElements.get('news-list')) return;

  const DEFAULT_ROOT = '../../img/';
  const NEWS_IMAGES = {
    meal: 'news-mbg-meal.jpg',
    nasi: 'news-mbg-nasi.jpg',
    kids: 'news-mbg-school.jpg',
    ministry: 'news-mbg-ministry.jpg',
    jakarta: 'news-mbg-jakarta.jpg',
    harvest: 'news-mbg-harvest.jpg',
    money: 'news-mbg-money.jpg',
    truck: 'news-mbg-truck.jpg',
    boat: 'news-mbg-boat.jpg',
    bandung: 'news-mbg-bandung.jpg',
    surabaya: 'news-mbg-surabaya.jpg',
    market: 'news-mbg-market.jpg',
    eat: 'news-mbg-eat.jpg',
    sacks: 'news-mbg-sacks.jpg'
  };

  function imageFor(title) {
    const text = String(title || '').toLowerCase();
    const rules = [
      [/dapur umum/, 'nasi'],
      [/bandung/, 'bandung'],
      [/surabaya/, 'surabaya'],
      [/komisi dpr|transparansi anggaran/, 'jakarta'],
      [/serapan|efisiensi|dipangkas|42 persen/, 'money'],
      [/makan bergizi|makan siang|makan bersama/, 'meal'],
      [/menu|gizi|orang tua|pemerataan/, 'nasi'],
      [/penerima|valid|salah sasaran/, 'sacks'],
      [/distribusi|terhambat|keterlambatan|logistik|pasokan|truk/, 'truck'],
      [/anak|warga|apresiasi|makassar|denpasar|ikn|nusantara/, 'kids'],
      [/ombudsman|inspektorat|kementerian|pemprov|badan|otorita|pemerintah|anggaran|triliun/, 'ministry'],
      [/ntt|flores|kepulauan|terpencil|pulau/, 'boat'],
      [/panen|petani|pangan|beras/, 'harvest'],
      [/pasar/, 'market']
    ];
    const match = rules.find(([pattern]) => pattern.test(text));
    return NEWS_IMAGES[match ? match[1] : 'meal'];
  }
  const SOURCE_LOGOS = [
    ['kompas tv', 'media-logo-kompastv.png'],
    ['kompas', 'media-logo-kompas.png'],
    ['metro tv', 'media-logo-metrotv.png'],
    ['trans tv', 'media-logo-transtv.png'],
    ['sctv', 'media-logo-sctv.png'],
    ['gtv', 'media-logo-gtv.png'],
    ['inews', 'media-logo-inews.png'],
    ['berita satu', 'media-logo-beritasatu.png'],
    ['okezone', 'media-logo-okezone.png'],
    ['katadata', 'media-logo-katadata.png'],
    ['cnbc', 'media-logo-cnbc.png'],
    ['bisnis indonesia', 'media-logo-bisnisindonesia.png'],
    ['bisnis', 'media-logo-bisnis.png'],
    ['kumparan', 'media-logo-kumparan.png'],
    ['antara', 'media-logo-antara.png'],
    ['jpnn', 'media-logo-jpnn.png'],
    ['cnn', 'media-logo-cnn.png'],
    ['tirto', 'media-logo-tirto.png'],
    ['detik', 'media-logo-detik.png'],
    ['bloomberg', 'media-logo-bloomberg.png'],
    ['koran tempo', 'media-logo-tempo.png'],
    ['tempo', 'media-logo-tempo.png'],
    ['kontan', 'media-logo-kontan.png'],
    ['republika', 'media-logo-republika.png'],
    ['jawa pos', 'media-logo-jawapos.png'],
    ['sindo', 'media-logo-sindo.png'],
    ['waspada', 'media-logo-waspada.png'],
    ['liputan', 'media-logo-liputan6.png'],
    ['rcti', 'media-logo-rcti.png'],
    ['antv', 'media-logo-antv.png'],
    ['harian umum', 'media-logo-harianumum.png'],
    ['media indonesia', 'media-logo-mediaindonesia.png'],
    ['rakyat merdeka', 'media-logo-rakyatmerdeka.png'],
    ['tvri', 'media-logo-tvri.png'],
    ['suara merdeka', 'media-logo-suaramerdeka.png']
  ];

  const CSS = `
    news-list.news-list-host { display: block; min-width: 0; }
    news-list.news-list-host > ol,
    news-list.news-list-host > .news-list__items { margin: 0; padding: 0; list-style: none; }

    /* Corpus, modal News List, and Related News use the same reference card. */
    news-list.news-list-host[data-variant="corpus"] > ol,
    news-list.news-list-host[data-variant="corpus"] > .news-list__items {
      display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: stretch; gap: 12px;
    }
    news-list.news-list-host[data-variant="corpus"] .corpus-row {
      display: grid !important; grid-template-columns: 56px minmax(0, 1fr);
      align-items: start; align-self: stretch; height: 116px; min-height: 116px; gap: 0 12px; padding: 12px 14px !important;
      border: 1px solid var(--border-primary); border-radius: 10px; background: var(--card); cursor: pointer;
      counter-increment: none; position: relative;
    }
    news-list.news-list-host[data-variant="corpus"] .corpus-row::before,
    news-list.news-list-host[data-variant="corpus"] .corpus-row::after { display: none !important; }
    news-list.news-list-host[data-variant="corpus"] .corpus-row:hover {
      border-color: color-mix(in srgb, var(--primary-base) 45%, var(--border-primary));
      background: color-mix(in srgb, var(--primary-base) 2%, var(--card));
    }
    news-list.news-list-host[data-variant="corpus"] .corpus-row:focus-visible { outline: 2px solid var(--primary-base); outline-offset: 2px; }
    news-list.news-list-host[data-variant="corpus"] .corpus-row:first-child,
    news-list.news-list-host[data-variant="reader"][data-active-first] .nl-item:first-child,
    news-list.news-list-host[data-variant="reader"][data-active-first] .inf-rel:first-child,
    news-list.news-list-host[data-variant="feed"][data-active-first] .feed-item:first-child {
      border-color: color-mix(in srgb, var(--info-base) 48%, var(--border-primary));
      background: color-mix(in srgb, var(--info-base) 6%, var(--card));
    }
    news-list.news-list-host[data-variant="corpus"] .corpus-meta { display: none !important; }
    news-list.news-list-host[data-variant="corpus"] .news-card__thumb {
      width: 56px; height: 56px; overflow: hidden; border-radius: 8px; background: var(--bg-secondary);
    }
    news-list.news-list-host[data-variant="corpus"] .news-card__thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
    news-list.news-list-host[data-variant="corpus"] .news-card__body { display: flex; flex-direction: column; gap: 8px; height: 100%; min-width: 0; }
    .news-card__source { display: flex; align-items: center; gap: 7px; min-width: 0; padding-right: 54px; color: var(--text-color-primary); font-size: 12.5px; font-weight: 700; line-height: 1.2; }
    .news-source-logo { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; flex: none; overflow: hidden; border: 1px solid var(--border-primary); border-radius: 999px; background: var(--card); color: var(--text-color-secondary); font-size: 9px; font-weight: 800; }
    .news-source-logo img { display: block; width: 100%; height: 100%; object-fit: contain; padding: 2px; }
    .news-sent { position: absolute; top: 10px; right: 12px; display: inline-flex; align-items: center; padding: 1px 7px; border: 1px solid var(--border-primary); border-radius: 6px; font-size: 9px; font-weight: 700; letter-spacing: .06em; line-height: 1.5; text-transform: uppercase; }
    .news-sent--positive { border-color: color-mix(in srgb, var(--success-base) 42%, transparent); background: var(--success-light); color: var(--success-bold); }
    .news-sent--negative { border-color: color-mix(in srgb, var(--error-base) 42%, transparent); background: var(--error-light); color: var(--error-bold); }
    .news-sent--neutral { background: var(--bg-secondary); color: var(--text-color-secondary); }
    news-list.news-list-host[data-variant="corpus"] .corpus-row h3 { order: initial; display: -webkit-box; margin: 0; overflow: hidden; color: var(--text-color-primary); font-size: 13px; font-weight: 400; line-height: 1.5; letter-spacing: 0; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
    news-list.news-list-host[data-variant="corpus"] .news-card__time { grid-column: 2; margin-top: auto; color: var(--text-color-placeholder); font-size: 11px; line-height: 1.2; }

    /* Existing Latest News / Related News readers are normalized by this component. */
    news-list.news-list-host[data-variant="reader"] .nl-item,
    news-list.news-list-host[data-variant="reader"] .inf-rel {
      display: grid !important; position: relative; align-self: stretch; grid-template-columns: 56px minmax(0, 1fr); gap: 12px; padding: 12px 14px !important;
      border: 1px solid var(--border-primary); border-radius: 10px; background: var(--card);
    }
    news-list.news-list-host[data-variant="reader"] .nl-thumb,
    news-list.news-list-host[data-variant="reader"] .inf-rel__thumb { width: 56px; height: 56px; border-radius: 8px; object-fit: cover; }
    news-list.news-list-host[data-variant="reader"] .nl-item__body,
    news-list.news-list-host[data-variant="reader"] .inf-rel__body { min-width: 0; }
    news-list.news-list-host[data-variant="reader"] .nl-item__src,
    news-list.news-list-host[data-variant="reader"] .inf-rel__src { gap: 7px; padding-right: 58px; font-size: 12.5px; font-weight: 700; line-height: 1.2; }
    news-list.news-list-host[data-variant="reader"] .inf-sent { position: absolute; top: 10px; right: 12px; }
    news-list.news-list-host[data-variant="reader"] .nl-item__title,
    news-list.news-list-host[data-variant="reader"] .inf-rel__title { margin-top: 8px; font-size: 13px; font-weight: 400; line-height: 1.5; -webkit-line-clamp: 2; }
    news-list.news-list-host[data-variant="reader"] .nl-item__meta,
    news-list.news-list-host[data-variant="reader"] .inf-rel__meta { margin-top: 8px; font-size: 11px; line-height: 1.2; }
    news-list.news-list-host[data-variant="reader"] .inf-rel__logo { width: 20px; height: 20px; }

    /* Dashboard Related News Feed uses the same card proportions at its compact size. */
    news-list.news-list-host[data-variant="feed"] { display: flex; flex-direction: column; gap: 0; padding: 0; overflow-y: auto; }
    news-list.news-list-host[data-variant="feed"] .feed-item {
      display: grid !important; align-self: stretch; grid-template-columns: 56px minmax(0, 1fr); gap: 10px; padding: 12px 14px !important;
      border: 0; border-bottom: 1px solid var(--border-primary);
      border-radius: 0; background: transparent;
      transition: background .15s ease;
    }
    news-list.news-list-host[data-variant="feed"] .feed-item:last-child { border-bottom: 0; }
    news-list.news-list-host[data-variant="feed"] .feed-item:hover { background: var(--bg-secondary); }
    news-list.news-list-host[data-variant="feed"][data-active-first] .feed-item:first-child {
      border-color: var(--border-primary);
      background: color-mix(in srgb, var(--info-base) 5%, transparent);
    }
    news-list.news-list-host[data-variant="feed"] .feed-item__thumb { width: 56px; height: 56px; align-self: start; border-radius: 8px; overflow: hidden; }
    news-list.news-list-host[data-variant="feed"] .feed-item__t { font-size: 12px; font-weight: 600; line-height: 1.35; }
    news-list.news-list-host[data-variant="feed"] .feed-item__m { margin-top: 4px; font-size: 10px; line-height: 1.2; }

    @media (max-width: 1180px) {
      news-list.news-list-host[data-variant="corpus"] > ol,
      news-list.news-list-host[data-variant="corpus"] > .news-list__items { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 900px) {
      news-list.news-list-host[data-variant="corpus"] > ol,
      news-list.news-list-host[data-variant="corpus"] > .news-list__items { grid-template-columns: 1fr; }
    }
    @media (max-width: 640px) {
      news-list.news-list-host[data-variant="corpus"] .corpus-row,
      news-list.news-list-host[data-variant="reader"] .nl-item,
      news-list.news-list-host[data-variant="reader"] .inf-rel { grid-template-columns: 52px minmax(0, 1fr); padding: 12px !important; }
      news-list.news-list-host[data-variant="corpus"] .news-card__thumb,
      news-list.news-list-host[data-variant="reader"] .nl-thumb,
      news-list.news-list-host[data-variant="reader"] .inf-rel__thumb { width: 52px; height: 52px; }
    }
  `;

  function assetRoot(host) { return host.getAttribute('asset-root') || DEFAULT_ROOT; }

  function sourceLogo(source, root) {
    const key = source.toLowerCase();
    const match = SOURCE_LOGOS.find(([name]) => key.includes(name));
    const logo = document.createElement('span');
    logo.className = 'news-source-logo';
    if (match) {
      const img = document.createElement('img');
      img.src = root + match[1];
      img.alt = '';
      logo.append(img);
    } else {
      logo.textContent = source.trim().slice(0, 1).toUpperCase() || 'N';
    }
    return logo;
  }

  function decorateCorpus(row, index, root) {
    if (row.dataset.newsDecorated) return;
    const meta = row.querySelector('.corpus-meta');
    const title = row.querySelector('h3');
    const time = row.querySelector('time');
    if (!meta || !title || !time) return;
    const source = meta.children[1]?.textContent.trim() || 'News';
    const thumb = document.createElement('span');
    thumb.className = 'news-card__thumb';
    const img = document.createElement('img');
    img.src = root + imageFor(title.textContent);
    img.alt = '';
    img.loading = 'lazy';
    thumb.append(img);
    const body = document.createElement('div');
    body.className = 'news-card__body';
    const sourceLine = document.createElement('div');
    sourceLine.className = 'news-card__source';
    const sentiment = row.dataset.sentiment || 'neutral';
    const chip = document.createElement('span');
    chip.className = 'news-sent news-sent--' + sentiment;
    chip.textContent = sentiment;
    sourceLine.append(sourceLogo(source, root), document.createTextNode(source));
    const timeLine = document.createElement('time');
    timeLine.className = 'news-card__time';
    timeLine.textContent = time.textContent.trim();
    body.append(sourceLine, title, timeLine);
    row.prepend(thumb, body);
    row.append(chip);
    meta.setAttribute('aria-hidden', 'true');
    row.dataset.newsDecorated = 'true';
  }

  function decorateReader(item, root) {
    if (item.dataset.newsDecorated) return;
    const title = item.querySelector('.nl-item__title, .inf-rel__title');
    const thumb = item.querySelector('.nl-thumb, .inf-rel__thumb');
    if (title && thumb) thumb.src = root + imageFor(title.textContent);
    const source = item.querySelector('.nl-item__src, .inf-rel__src');
    if (source && !source.querySelector('.news-source-logo')) {
      const text = [...source.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
      const sourceName = text?.textContent.trim() || source.textContent.trim().split(/\s+(Positive|Negative|Neutral)/i)[0];
      source.prepend(sourceLogo(sourceName, root));
    }
    item.dataset.newsDecorated = 'true';
  }

  function decorateFeed(item, root) {
    if (item.dataset.newsDecorated) return;
    const meta = item.querySelector('.feed-item__m');
    const title = item.querySelector('.feed-item__t');
    const thumb = item.querySelector('.feed-item__thumb img');
    if (title && thumb) thumb.src = root + imageFor(title.textContent);
    const body = item.querySelector('.feed-item__body');
    if (meta && title && body) {
      const parts = meta.textContent.split('·').map((part) => part.trim());
      const source = document.createElement('span');
      source.className = 'news-card__source';
      source.append(sourceLogo(parts[0] || 'News', root), document.createTextNode(parts[0] || 'News'));
      const time = document.createElement('span');
      time.className = 'feed-item__m';
      time.textContent = parts.slice(1).join(' · ');
      body.replaceChildren(source, title, time);
    }
    item.dataset.newsDecorated = 'true';
  }

  class NewsList extends HTMLElement {
    connectedCallback() {
      if (this.dataset.newsReady) return;
      this.dataset.newsReady = 'true';
      this.classList.add('news-list-host');
      const variant = this.dataset.variant || 'corpus';
      const root = assetRoot(this);
      const list = this.querySelector('ol, ul');
      const items = list
        ? [...list.children]
        : [...this.children].filter((child) => child.matches('li, article, a'));
      if (!list && items.length) {
        const created = document.createElement('ol');
        created.className = 'news-list__items';
        items.forEach((item) => created.append(item));
        this.append(created);
      } else if (list) {
        list.classList.add('news-list__items');
      }
      items.forEach((item, index) => {
        if (variant === 'corpus') decorateCorpus(item, index, root);
        else if (variant === 'feed') decorateFeed(item, root);
        else decorateReader(item, root);
      });
    }
  }

  const style = document.createElement('style');
  style.dataset.newsListComponent = 'true';
  style.textContent = CSS;
  document.head.append(style);
  customElements.define('news-list', NewsList);
})();
