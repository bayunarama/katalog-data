(function () {
  const registry = {};

  function define(tag, src) {
    registry[tag] = src;
    customElements.define(tag, class extends HTMLElement {
      async connectedCallback() {
        const res = await fetch(registry[this.tagName.toLowerCase()], { cache: 'no-store' });
        const html = await res.text();
        const shadow = this.attachShadow({ mode: 'open' });
        shadow.innerHTML = html;
        this.dispatchEvent(new CustomEvent('component-ready', { bubbles: true, composed: true }));
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-component]').forEach(el => {
      const tag = el.dataset.component;
      const src = el.dataset.src;
      if (tag && src && !registry[tag]) define(tag, src);
    });
  });

  window.defineComponent = define;
})();
