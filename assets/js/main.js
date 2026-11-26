/* STILLWOOD — shared site behaviour */
(function () {
  'use strict';

  const products = window.STILLWOOD_PRODUCTS || [];
  const byId = (id) => products.find((p) => p.id === id);
  const formatPrice = (n) => '€' + n.toLocaleString('en-US');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Cart (persisted in localStorage) ---------- */

  const CART_KEY = 'stillwood-cart';

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writeCart(cart) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable */ }
    updateCartCount();
  }

  function cartEntries() {
    const cart = readCart();
    return Object.keys(cart)
      .map((id) => ({ product: byId(id), qty: cart[id] }))
      .filter((entry) => entry.product && Number(entry.qty) > 0);
  }

  function addToCart(id) {
    const cart = readCart();
    cart[id] = Math.min((Number(cart[id]) || 0) + 1, 99);
    writeCart(cart);
    showToast(byId(id).name + ' added to your basket');
  }

  function setQty(id, delta) {
    const cart = readCart();
    const next = (Number(cart[id]) || 0) + delta;
    if (next <= 0) delete cart[id];
    else cart[id] = Math.min(next, 99);
    writeCart(cart);
    renderCart();
  }

  function updateCartCount() {
    const entries = cartEntries();
    const total = entries.reduce((sum, e) => sum + e.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = String(total); });
  }

  /* ---------- Small toast ---------- */

  let toastTimer;
  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ---------- Navigation ---------- */

  function initNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    const close = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    };

    toggle.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    nav.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  /* ---------- Scroll reveals ---------- */

  function initReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => {
      if (el.dataset.revealBound) return;
      el.dataset.revealBound = 'true';
      observer.observe(el);
    });
  }

  /* ---------- Card markup ---------- */

  function productCard(product, index, featured) {
    const no = String(index + 1).padStart(2, '0');
    const head = `<div class="object-card__top"><span>${no} / ${product.category}</span><span>Object study</span></div>`;
    const body =
      `<div class="object-card__stage">${product.svg}</div>` +
      `<h3 class="object-card__name">${product.name}</h3>` +
      `<p class="object-card__note">${product.materials} · ${product.dimensions}</p>`;
    const foot = featured
      ? `<span class="price">${formatPrice(product.price)}</span><span class="arrow" aria-hidden="true">↗</span>`
      : `<span class="price">${formatPrice(product.price)}</span>` +
        `<button class="add-btn" type="button" data-add="${product.id}" aria-label="Add ${product.name} to basket">Add to basket +</button>`;

    return featured
      ? `<a class="object-card reveal" href="furniture.html" aria-label="View ${product.name} in the collection">${head}${body}<div class="object-card__foot">${foot}</div></a>`
      : `<article class="object-card product-card reveal">${head}${body}<div class="object-card__foot">${foot}</div></article>`;
  }

  function renderFeatured() {
    const grid = document.querySelector('[data-featured-grid]');
    if (!grid) return;
    const ids = ['harlow', 'ledger', 'arc'];
    grid.innerHTML = ids
      .map((id, i) => byId(id))
      .filter(Boolean)
      .map((p, i) => productCard(p, i, true))
      .join('');
  }

  /* ---------- Catalogue ---------- */

  function initCatalog() {
    const grid = document.querySelector('[data-catalog-grid]');
    if (!grid) return;

    const search = document.querySelector('[data-catalog-search]');
    const count = document.querySelector('[data-catalog-count]');
    const buttons = Array.from(document.querySelectorAll('[data-filter]'));
    let activeFilter = 'All';

    function render() {
      const term = (search ? search.value : '').trim().toLowerCase();
      const matches = products.filter((p) => {
        const inCategory = activeFilter === 'All' || p.category === activeFilter;
        const inSearch = !term || (p.name + ' ' + p.category + ' ' + p.materials + ' ' + p.blurb).toLowerCase().includes(term);
        return inCategory && inSearch;
      });

      count.textContent = `Showing ${matches.length} ${matches.length === 1 ? 'piece' : 'pieces'}`;
      grid.innerHTML = matches.length
        ? matches.map((p, i) => productCard(p, i, false)).join('')
        : `<div class="catalog-empty"><h3>No pieces match that search.</h3><p>Try a material, a category, or clear the search box.</p></div>`;
      initReveals();
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        render();
      });
    });
    if (search) search.addEventListener('input', render);

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add]');
      if (btn) addToCart(btn.dataset.add);
    });

    render();
  }

  /* ---------- Basket ---------- */

  function renderCart() {
    const list = document.querySelector('[data-cart-list]');
    const summary = document.querySelector('[data-summary]');
    if (!list || !summary) return;

    const entries = cartEntries();

    if (!entries.length) {
      list.innerHTML =
        `<div class="cart-empty">` +
        `<svg viewBox="0 0 280 220" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
        `<path d="M86 48 Q140 28 194 48 L189 108 Q140 124 91 108 Z"/>` +
        `<path d="M66 116 Q140 102 214 116 L206 142 Q140 156 74 142 Z"/>` +
        `<path d="M80 144 L66 196 M200 144 L214 196"/></svg>` +
        `<h2>Your basket is waiting.</h2>` +
        `<p>Eight good pieces, and not one of them in a box yet.</p>` +
        `<a class="btn" href="furniture.html">Browse furniture <span aria-hidden="true">→</span></a></div>`;
      summary.querySelector('[data-summary-count]').textContent = '0 pieces';
      summary.querySelector('[data-summary-total]').textContent = formatPrice(0);
      return;
    }

    list.innerHTML = entries.map(({ product, qty }) =>
      `<article class="cart-row">` +
        `<div class="cart-row__art">${product.svg}</div>` +
        `<div><h3>${product.name}</h3><p>${product.materials}</p>` +
          `<div class="qty" aria-label="Quantity for ${product.name}">` +
            `<button type="button" data-qty="${product.id}" data-delta="-1" aria-label="Decrease quantity of ${product.name}">−</button>` +
            `<span aria-live="polite">${qty}</span>` +
            `<button type="button" data-qty="${product.id}" data-delta="1" aria-label="Increase quantity of ${product.name}">+</button>` +
          `</div>` +
        `</div>` +
        `<div class="cart-row__side">` +
          `<span class="cart-row__price">${formatPrice(product.price * qty)}</span>` +
          `<button class="remove-btn" type="button" data-remove="${product.id}">Remove</button>` +
        `</div>` +
      `</article>`
    ).join('');

    const totalQty = entries.reduce((sum, e) => sum + e.qty, 0);
    const totalPrice = entries.reduce((sum, e) => sum + e.product.price * e.qty, 0);
    summary.querySelector('[data-summary-count]').textContent = `${totalQty} ${totalQty === 1 ? 'piece' : 'pieces'}`;
    summary.querySelector('[data-summary-total]').textContent = formatPrice(totalPrice);
  }

  function initCart() {
    renderCart();
    const list = document.querySelector('[data-cart-list]');
    if (!list) return;

    list.addEventListener('click', (e) => {
      const qty = e.target.closest('[data-qty]');
      if (qty) { setQty(qty.dataset.qty, Number(qty.dataset.delta)); return; }
      const remove = e.target.closest('[data-remove]');
      if (remove) {
        const cart = readCart();
        delete cart[remove.dataset.remove];
        writeCart(cart);
        renderCart();
      }
    });
  }

  /* ---------- Forms ---------- */

  function initForms() {
    const newsletter = document.querySelector('[data-newsletter]');
    if (newsletter) {
      newsletter.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletter.querySelector('input[type=email]');
        const msg = newsletter.querySelector('[data-form-msg]');
        if (!input.checkValidity() || !input.value.trim()) {
          msg.dataset.state = 'error';
          msg.textContent = 'Please enter a valid email address.';
          input.focus();
          return;
        }
        msg.dataset.state = 'success';
        msg.textContent = 'You’re on the list. Watch your inbox.';
        newsletter.reset();
      });
    }

    const checkout = document.querySelector('[data-checkout]');
    if (checkout) {
      checkout.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = checkout.querySelector('[data-form-msg]');
        const fields = Array.from(checkout.querySelectorAll('input[required]'));
        const invalid = fields.find((f) => !f.value.trim() || !f.checkValidity());
        if (invalid) {
          msg.dataset.state = 'error';
          msg.textContent = 'Please complete all fields with valid details.';
          invalid.focus();
          return;
        }
        if (!cartEntries().length) {
          msg.dataset.state = 'error';
          msg.textContent = 'Your basket is empty — add a piece first.';
          return;
        }
        msg.dataset.state = 'success';
        msg.textContent = 'Thank you. We’ll confirm your order within two working days.';
        writeCart({});
        renderCart();
      });
    }
  }

  /* ---------- Init ---------- */

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
  initNav();
  renderFeatured();
  initCatalog();
  initCart();
  initForms();
  initReveals();
  updateCartCount();
})();
