/* ==========================================================================
   ATELIER SOLÈNE — Storefront Controller, Router & Interactive Flows
   ========================================================================== */

(function (global) {
  const Store = global.SoleneStore;
  const Seed = global.SOLENE_SEED;
  const Pages = global.SolenePages;

  const uiState = {
    route: 'home',
    param: '',
    activeLookIndex: 0,
    mobileFiltersOpen: false,
    filters: {
      category: 'All',
      minPrice: '',
      maxPrice: '',
      size: 'All',
      color: 'All',
      availability: 'all',
      sort: 'featured',
      search: ''
    },
    pdp: {
      color: null,
      size: null,
      qty: 1
    },
    quickView: {
      id: null,
      color: null,
      size: null
    },
    checkout: {
      deliveryMethod: 'standard',
      paymentMethod: 'Demo Card Sandbox',
      confirmedOrder: null
    },
    account: {
      authMode: 'login',
      tab: 'profile'
    }
  };

  const els = {
    appView: document.getElementById('app-view'),
    header: document.getElementById('site-header'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNav: document.getElementById('mobile-nav'),
    searchToggleBtn: document.getElementById('search-toggle-btn'),
    searchBarPanel: document.getElementById('search-bar-panel'),
    searchForm: document.getElementById('search-form'),
    searchInput: document.getElementById('search-input'),
    searchClearBtn: document.getElementById('search-clear-btn'),
    accountNavLabel: document.getElementById('account-nav-label'),
    openWishlistBtn: document.getElementById('open-wishlist-btn'),
    wishlistCount: document.getElementById('wishlist-count'),
    openBagBtn: document.getElementById('open-bag-btn'),
    bagCount: document.getElementById('bag-count'),
    backdrop: document.getElementById('backdrop'),
    bagDrawer: document.getElementById('bag-drawer'),
    closeBagBtn: document.getElementById('close-bag-btn'),
    continueShoppingBtn: document.getElementById('continue-shopping-btn'),
    shippingMsg: document.getElementById('shipping-msg'),
    shippingFill: document.getElementById('shipping-fill'),
    bagItems: document.getElementById('bag-items'),
    promoInput: document.getElementById('promo-input'),
    applyPromoBtn: document.getElementById('apply-promo-btn'),
    bagSubtotal: document.getElementById('bag-subtotal'),
    bagDiscountRow: document.getElementById('bag-discount-row'),
    bagDiscountLabel: document.getElementById('bag-discount-label'),
    bagDiscount: document.getElementById('bag-discount'),
    bagShipping: document.getElementById('bag-shipping'),
    bagTotal: document.getElementById('bag-total'),
    checkoutBtn: document.getElementById('checkout-btn'),
    wishlistDrawer: document.getElementById('wishlist-drawer'),
    closeWishlistBtn: document.getElementById('close-wishlist-btn'),
    wishlistItems: document.getElementById('wishlist-items'),
    wishlistBrowseBtn: document.getElementById('wishlist-browse-btn'),
    quickviewModal: document.getElementById('quickview-modal'),
    closeQuickviewBtn: document.getElementById('close-quickview-btn'),
    qvImage: document.getElementById('qv-image'),
    qvCategory: document.getElementById('qv-category'),
    qvRating: document.getElementById('qv-rating'),
    qvTitle: document.getElementById('qv-title'),
    qvPrice: document.getElementById('qv-price'),
    qvComparePrice: document.getElementById('qv-compare-price'),
    qvStockBadge: document.getElementById('qv-stock-badge'),
    qvFabric: document.getElementById('qv-fabric'),
    qvDescription: document.getElementById('qv-description'),
    qvColorName: document.getElementById('qv-color-name'),
    qvSwatches: document.getElementById('qv-swatches'),
    qvSizes: document.getElementById('qv-sizes'),
    qvAddBtn: document.getElementById('qv-add-btn'),
    qvWishlistBtn: document.getElementById('qv-wishlist-btn'),
    qvFullDetailsLink: document.getElementById('qv-full-details-link'),
    newsletterForm: document.getElementById('newsletter-form'),
    newsletterEmail: document.getElementById('newsletter-email'),
    newsletterMsg: document.getElementById('newsletter-msg'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('show');
    }, 2800);
  }

  function bumpBadge(el) {
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
    setTimeout(() => el.classList.remove('bump'), 350);
  }

  function closeAllOverlays() {
    els.backdrop.classList.remove('open');
    els.bagDrawer.classList.remove('open');
    els.bagDrawer.setAttribute('aria-hidden', 'true');
    els.wishlistDrawer.classList.remove('open');
    els.wishlistDrawer.setAttribute('aria-hidden', 'true');
    els.quickviewModal.classList.remove('open');
  }

  function openBagDrawer() {
    closeAllOverlays();
    renderBag();
    els.backdrop.classList.add('open');
    els.bagDrawer.classList.add('open');
    els.bagDrawer.setAttribute('aria-hidden', 'false');
  }

  function openWishlistDrawer() {
    closeAllOverlays();
    renderWishlistDrawer();
    els.backdrop.classList.add('open');
    els.wishlistDrawer.classList.add('open');
    els.wishlistDrawer.setAttribute('aria-hidden', 'false');
  }

  function updateHeaderBadges() {
    const totals = Store.calculateTotals('standard');
    els.bagCount.textContent = totals.count;
    els.wishlistCount.textContent = Store.getWishlist().length;
    const customer = Store.getCurrentCustomer();
    els.accountNavLabel.textContent = customer ? customer.name.split(' ')[0] : 'Account';
  }

  function renderBag() {
    const totals = Store.calculateTotals('standard');
    const esc = Store.escapeHTML;
    els.bagCount.textContent = totals.count;

    const afterDisc = Math.max(0, totals.subtotal - totals.discount);
    const remaining = Math.max(0, Seed.FREE_SHIPPING_THRESHOLD - afterDisc);
    const pct = Math.min(100, (afterDisc / Seed.FREE_SHIPPING_THRESHOLD) * 100);
    els.shippingFill.style.width = `${pct}%`;
    els.shippingMsg.textContent =
      remaining === 0 && totals.subtotal > 0
        ? 'Complimentary standard shipping unlocked ($75+)'
        : `Add ${Store.formatPrice(remaining)} more for complimentary standard shipping`;

    if (totals.items.length === 0) {
      els.bagItems.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <p style="font-family: var(--font-serif); font-size: 1.45rem; color: var(--text-primary); margin-bottom: 0.4rem;">
            Your bag is empty
          </p>
          <p style="font-size: 0.86rem;">Explore our 20-piece collection to start curating your wardrobe.</p>
        </div>
      `;
    } else {
      els.bagItems.innerHTML = totals.items
        .map(
          (item) => `
          <div class="bag-item">
            <img src="${esc(item.product.image)}" alt="${esc(item.product.title)}" />
            <div>
              <div class="bag-item-header">
                <a href="#product/${esc(item.id)}" class="bag-item-title">${esc(item.product.title)}</a>
                <button type="button" data-bag-remove="${item.index}" aria-label="Remove item" style="font-size: 0.78rem; color: var(--text-muted);">
                  Remove
                </button>
              </div>
              <p class="bag-item-meta">${esc(item.color)} · Size ${esc(item.size)}</p>
              <div class="bag-item-controls">
                <div class="qty-stepper">
                  <button type="button" data-bag-dec="${item.index}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-bag-inc="${item.index}" aria-label="Increase quantity">+</button>
                </div>
                <strong>${Store.formatPrice(item.lineTotal)}</strong>
              </div>
            </div>
          </div>
        `
        )
        .join('');
    }

    els.promoInput.value = Store.getActivePromo();
    els.bagSubtotal.textContent = Store.formatPrice(totals.subtotal);
    if (totals.discount > 0 && totals.promo) {
      els.bagDiscountRow.style.display = 'flex';
      els.bagDiscountLabel.textContent = `Discount (${totals.promo.code} -${totals.promo.value}%)`;
      els.bagDiscount.textContent = `-${Store.formatPrice(totals.discount)}`;
    } else {
      els.bagDiscountRow.style.display = 'none';
    }
    els.bagShipping.textContent =
      totals.items.length === 0 ? '$0' : totals.shipping === 0 ? 'FREE' : Store.formatPrice(totals.shipping);
    els.bagTotal.textContent = Store.formatPrice(totals.total);
    els.checkoutBtn.disabled = totals.items.length === 0;
  }

  function renderWishlistDrawer() {
    const ids = Store.getWishlist();
    const products = ids.map((id) => Store.getProductById(id)).filter(Boolean);
    const esc = Store.escapeHTML;

    if (products.length === 0) {
      els.wishlistItems.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <p style="font-family: var(--font-serif); font-size: 1.45rem; color: var(--text-primary); margin-bottom: 0.4rem;">
            No saved pieces yet
          </p>
          <p style="font-size: 0.86rem;">Tap the heart icon on any product to save it for later.</p>
        </div>
      `;
      return;
    }

    els.wishlistItems.innerHTML = products
      .map(
        (p) => `
      <div class="bag-item">
        <img src="${esc(p.image)}" alt="${esc(p.title)}" />
        <div>
          <div class="bag-item-header">
            <a href="#product/${esc(p.id)}" class="bag-item-title">${esc(p.title)}</a>
            <button type="button" data-wl-remove="${esc(p.id)}" style="font-size: 0.78rem; color: var(--text-muted);">Remove</button>
          </div>
          <p class="bag-item-meta">${esc(p.category)} · ${Store.formatPrice(p.price)}</p>
          <div style="display: flex; gap: 0.5rem;">
            <button type="button" class="btn btn-primary btn-sm" data-wl-add="${esc(p.id)}" ${p.stock <= 0 ? 'disabled' : ''}>
              ${p.stock <= 0 ? 'Sold Out' : 'Add to Bag'}
            </button>
            <a href="#product/${esc(p.id)}" class="btn btn-outline btn-sm" data-wl-view>Details</a>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  function openQuickView(productId) {
    const product = Store.getProductById(productId);
    if (!product) return;

    uiState.quickView.id = product.id;
    uiState.quickView.color = product.colors[0]?.name || 'Default';
    uiState.quickView.size = product.sizes[Math.min(1, product.sizes.length - 1)] || 'One Size';

    els.qvImage.src = product.image;
    els.qvImage.alt = product.title;
    els.qvCategory.textContent = `${product.category} · ${product.subcategory || 'Collection'}`;
    els.qvRating.textContent = `★ ${Number(product.rating || 4.8).toFixed(1)} (${product.reviewCount || 18} demo)`;
    els.qvTitle.textContent = product.title;
    els.qvPrice.textContent = Store.formatPrice(product.price);

    if (product.compareAtPrice && product.compareAtPrice > product.price) {
      els.qvComparePrice.textContent = Store.formatPrice(product.compareAtPrice);
      els.qvComparePrice.style.display = 'inline';
    } else {
      els.qvComparePrice.style.display = 'none';
    }

    els.qvStockBadge.textContent =
      product.stock <= 0 ? 'Out of Stock' : product.stock <= 5 ? `Low Stock (${product.stock})` : `In Stock (${product.stock})`;
    els.qvStockBadge.className = `stock-pill ${product.stock <= 0 ? 'out' : product.stock <= 5 ? 'low' : ''}`;

    els.qvFabric.textContent = product.fabric;
    els.qvDescription.textContent = product.description;
    els.qvAddBtn.disabled = product.stock <= 0;
    els.qvAddBtn.textContent = product.stock <= 0 ? 'Out of Stock' : 'Add to Bag';
    els.qvFullDetailsLink.href = `#product/${product.id}`;

    renderQuickViewOptions(product);
    closeAllOverlays();
    els.backdrop.classList.add('open');
    els.quickviewModal.classList.add('open');
  }

  function renderQuickViewOptions(product) {
    const esc = Store.escapeHTML;
    els.qvColorName.textContent = uiState.quickView.color;
    els.qvSwatches.innerHTML = (product.colors || [])
      .map(
        (c) => `
      <button
        type="button"
        class="filter-pill ${c.name === uiState.quickView.color ? 'active' : ''}"
        data-qv-color="${esc(c.name)}"
        style="display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.35rem 0.75rem;"
      >
        <span class="swatch-dot" style="background-color: ${esc(c.hex)};"></span>
        <span>${esc(c.name)}</span>
      </button>
    `
      )
      .join('');

    els.qvSizes.innerHTML = (product.sizes || [])
      .map(
        (s) => `
      <button type="button" class="size-btn ${s === uiState.quickView.size ? 'active' : ''}" data-qv-size="${esc(s)}">
        ${esc(s)}
      </button>
    `
      )
      .join('');

    const isSaved = new Set(Store.getWishlist()).has(product.id);
    els.qvWishlistBtn.textContent = isSaved ? '♥' : '♡';
  }

  function parseRoute() {
    const raw = (window.location.hash || '#home').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    const route = parts[0] || 'home';
    const param = parts.slice(1).join('/');
    return { route, param };
  }

  function syncNavActive(route, param) {
    document.querySelectorAll('.nav-links a').forEach((a) => {
      const target = a.dataset.nav;
      const isActive =
        (route === 'catalog' && !param && target === 'catalog') ||
        (route === 'catalog' && param === target) ||
        route === target;
      a.classList.toggle('active', Boolean(isActive));
    });
  }

  function updateSEO(route, param) {
    const titles = {
      home: 'ATELIER SOLÈNE — Contemporary Fashion E-Commerce Store',
      catalog: param ? `${param} Collection — ATELIER SOLÈNE` : 'Full Catalog (20 Pieces) — ATELIER SOLÈNE',
      checkout: 'Secure Sandbox Checkout — ATELIER SOLÈNE',
      account: 'Customer Account — ATELIER SOLÈNE',
      about: 'About Us — ATELIER SOLÈNE',
      contact: 'Contact & Flagship — ATELIER SOLÈNE',
      faq: 'FAQ & Sizing — ATELIER SOLÈNE',
      shipping: 'Shipping & Returns — ATELIER SOLÈNE',
      privacy: 'Privacy Policy — ATELIER SOLÈNE',
      terms: 'Terms & Conditions — ATELIER SOLÈNE'
    };
    if (route === 'product' && param) {
      const p = Store.getProductById(param);
      document.title = p ? `${p.title} (${Store.formatPrice(p.price)}) — ATELIER SOLÈNE` : 'Product — ATELIER SOLÈNE';
    } else {
      document.title = titles[route] || titles.home;
    }
  }

  function renderCurrentRoute({ preserveScroll = false } = {}) {
    const { route, param } = parseRoute();
    uiState.route = route;
    uiState.param = param;

    if (route === 'catalog' && param) {
      const validCats = ['Women', 'Men', 'Children', 'Accessories'];
      if (validCats.includes(param)) {
        uiState.filters.category = param;
      }
    }

    let html = '';
    if (route === 'catalog') {
      html = Pages.renderCatalog(uiState.filters, uiState);
    } else if (route === 'product') {
      html = Pages.renderProductDetails(param, uiState.pdp);
    } else if (route === 'checkout') {
      html = Pages.renderCheckout(uiState.checkout);
    } else if (route === 'account') {
      html = Pages.renderAccount(uiState.account);
    } else if (route === 'about') {
      html = Pages.renderAbout();
    } else if (route === 'contact') {
      html = Pages.renderContact();
    } else if (route === 'faq') {
      html = Pages.renderFaq();
    } else if (route === 'shipping' || route === 'privacy' || route === 'terms') {
      html = Pages.renderPolicyPage(route);
    } else {
      html = Pages.renderHome(uiState);
    }

    els.appView.innerHTML = html;
    syncNavActive(route, param);
    updateSEO(route, param);
    updateHeaderBadges();
    bindViewEvents();

    if (!preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function bindViewEvents() {
    // Home specific controls
    const homePromoBtn = document.getElementById('home-apply-promo-btn');
    if (homePromoBtn) {
      homePromoBtn.addEventListener('click', () => {
        Store.setActivePromo('SOLENE10');
        showToast('Code SOLENE10 applied — 10% off your bag');
        openBagDrawer();
      });
    }

    const lookTabs = document.getElementById('lookbook-tabs');
    if (lookTabs) {
      lookTabs.addEventListener('click', (e) => {
        const tab = e.target.closest('[data-look]');
        if (!tab) return;
        uiState.activeLookIndex = Number(tab.dataset.look);
        renderCurrentRoute({ preserveScroll: true });
      });
    }

    const addLookBtn = document.getElementById('add-look-btn');
    if (addLookBtn) {
      addLookBtn.addEventListener('click', () => {
        const look = Seed.LOOKBOOKS[uiState.activeLookIndex];
        let addedCount = 0;
        look.productIds.forEach((id) => {
          const res = Store.addToBag(id);
          if (res.ok) addedCount++;
        });
        updateHeaderBadges();
        bumpBadge(els.bagCount);
        showToast(`Added ${addedCount} lookbook pieces to your bag`);
        openBagDrawer();
      });
    }

    document.querySelectorAll('[data-sort-jump]').forEach((link) => {
      link.addEventListener('click', () => {
        uiState.filters.category = 'All';
        uiState.filters.sort = link.dataset.sortJump;
      });
    });

    const apptForm = document.getElementById('appointment-form');
    if (apptForm) {
      apptForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('appt-name').value.trim();
        const email = document.getElementById('appt-email').value.trim();
        const date = document.getElementById('appt-date').value;
        const service = document.getElementById('appt-service').value;
        const notes = document.getElementById('appt-notes').value.trim();
        if (!name || !email || !date) {
          showToast('Please fill in name, email, and preferred date.');
          return;
        }
        Store.saveInquiry({ type: 'Appointment', name, email, date, service, notes });
        showToast(`Styling session requested for ${name}`);
        apptForm.reset();
      });
    }

    // Catalog filters & sorting
    const mobileFilterBtn = document.getElementById('mobile-filter-toggle');
    if (mobileFilterBtn) {
      mobileFilterBtn.addEventListener('click', () => {
        uiState.mobileFiltersOpen = !uiState.mobileFiltersOpen;
        renderCurrentRoute({ preserveScroll: true });
      });
    }

    document.querySelectorAll('[data-filter-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.filters.category = btn.dataset.filterCat;
        if (window.location.hash !== '#catalog') {
          window.location.hash = '#catalog';
        } else {
          renderCurrentRoute({ preserveScroll: true });
        }
      });
    });

    document.querySelectorAll('[data-price-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [min, max] = btn.dataset.pricePreset.split(',');
        uiState.filters.minPrice = min;
        uiState.filters.maxPrice = max;
        renderCurrentRoute({ preserveScroll: true });
      });
    });

    const minInput = document.getElementById('filter-min-price');
    const maxInput = document.getElementById('filter-max-price');
    if (minInput) {
      minInput.addEventListener('change', () => {
        uiState.filters.minPrice = minInput.value;
        renderCurrentRoute({ preserveScroll: true });
      });
    }
    if (maxInput) {
      maxInput.addEventListener('change', () => {
        uiState.filters.maxPrice = maxInput.value;
        renderCurrentRoute({ preserveScroll: true });
      });
    }

    document.querySelectorAll('[data-filter-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.filters.size = btn.dataset.filterSize;
        renderCurrentRoute({ preserveScroll: true });
      });
    });

    document.querySelectorAll('[data-filter-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.filters.color = btn.dataset.filterColor;
        renderCurrentRoute({ preserveScroll: true });
      });
    });

    document.querySelectorAll('[data-filter-avail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.filters.availability = btn.dataset.filterAvail;
        renderCurrentRoute({ preserveScroll: true });
      });
    });

    const sortSelect = document.getElementById('catalog-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        uiState.filters.sort = sortSelect.value;
        renderCurrentRoute({ preserveScroll: true });
      });
    }

    ['reset-all-filters-btn', 'empty-reset-filters-btn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          uiState.filters = {
            category: 'All',
            minPrice: '',
            maxPrice: '',
            size: 'All',
            color: 'All',
            availability: 'all',
            sort: 'featured',
            search: ''
          };
          els.searchInput.value = '';
          window.location.hash = '#catalog';
          renderCurrentRoute({ preserveScroll: true });
        });
      }
    });

    // Product Details Page events
    if (uiState.route === 'product') {
      const prod = Store.getProductById(uiState.param);
      if (prod) {
        if (!uiState.pdp.color || !(prod.colors || []).some((c) => c.name === uiState.pdp.color)) {
          uiState.pdp.color = prod.colors[0]?.name || 'Default';
        }
        if (!uiState.pdp.size || !(prod.sizes || []).includes(uiState.pdp.size)) {
          uiState.pdp.size = prod.sizes[Math.min(1, prod.sizes.length - 1)] || 'One Size';
        }

        document.querySelectorAll('[data-pdp-color]').forEach((btn) => {
          btn.addEventListener('click', () => {
            uiState.pdp.color = btn.dataset.pdpColor;
            renderCurrentRoute({ preserveScroll: true });
          });
        });

        document.querySelectorAll('[data-pdp-size]').forEach((btn) => {
          btn.addEventListener('click', () => {
            uiState.pdp.size = btn.dataset.pdpSize;
            renderCurrentRoute({ preserveScroll: true });
          });
        });

        const decBtn = document.getElementById('pdp-qty-dec');
        const incBtn = document.getElementById('pdp-qty-inc');
        if (decBtn) {
          decBtn.addEventListener('click', () => {
            uiState.pdp.qty = Math.max(1, uiState.pdp.qty - 1);
            renderCurrentRoute({ preserveScroll: true });
          });
        }
        if (incBtn) {
          incBtn.addEventListener('click', () => {
            uiState.pdp.qty = Math.min(prod.stock, uiState.pdp.qty + 1);
            renderCurrentRoute({ preserveScroll: true });
          });
        }

        const addBtn = document.getElementById('pdp-add-btn');
        if (addBtn) {
          addBtn.addEventListener('click', () => {
            const res = Store.addToBag(prod.id, uiState.pdp.size, uiState.pdp.color, uiState.pdp.qty);
            if (!res.ok) {
              showToast(res.reason);
              return;
            }
            updateHeaderBadges();
            bumpBadge(els.bagCount);
            showToast(`${prod.title} added to bag`);
            openBagDrawer();
          });
        }

        const wlBtn = document.getElementById('pdp-wishlist-btn');
        if (wlBtn) {
          wlBtn.addEventListener('click', () => {
            const { added } = Store.toggleWishlist(prod.id);
            updateHeaderBadges();
            bumpBadge(els.wishlistCount);
            showToast(added ? 'Saved to wishlist' : 'Removed from wishlist');
            renderCurrentRoute({ preserveScroll: true });
          });
        }
      }
    }

    // Checkout Page events
    const checkoutForm = document.getElementById('full-checkout-form');
    if (checkoutForm) {
      checkoutForm.querySelectorAll('input[name="deliveryMethod"]').forEach((radio) => {
        radio.addEventListener('change', () => {
          saveCheckoutDraft(checkoutForm);
          uiState.checkout.deliveryMethod = radio.value;
          renderCurrentRoute({ preserveScroll: true });
        });
      });

      checkoutForm.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
        radio.addEventListener('change', () => {
          saveCheckoutDraft(checkoutForm);
          uiState.checkout.paymentMethod = radio.value;
          renderCurrentRoute({ preserveScroll: true });
        });
      });

      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        saveCheckoutDraft(checkoutForm);
        const data = new FormData(checkoutForm);
        const fields = {
          customerName: String(data.get('customerName') || '').trim(),
          customerEmail: String(data.get('customerEmail') || '').trim(),
          phone: String(data.get('phone') || '').trim(),
          street: String(data.get('street') || '').trim(),
          city: String(data.get('city') || '').trim(),
          state: String(data.get('state') || '').trim(),
          zip: String(data.get('zip') || '').trim(),
          country: String(data.get('country') || '').trim()
        };

        let valid = true;
        checkoutForm.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));

        const setErr = (name, msg) => {
          const el = checkoutForm.querySelector(`[data-error-for="${name}"]`);
          if (el) el.textContent = msg;
          valid = false;
        };

        if (fields.customerName.length < 2) setErr('customerName', 'Enter your full name.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.customerEmail)) setErr('customerEmail', 'Enter a valid email address.');
        if (fields.phone.length < 7) setErr('phone', 'Enter a valid contact phone number.');
        if (fields.street.length < 4) setErr('street', 'Enter your street address.');
        if (!fields.city) setErr('city', 'Enter your city.');
        if (!fields.state) setErr('state', 'Enter your state or province.');
        if (fields.zip.length < 3) setErr('zip', 'Enter a valid postal code.');
        if (!fields.country) setErr('country', 'Enter your country.');

        if (!valid) {
          showToast('Please correct highlighted checkout fields.');
          return;
        }

        const shippingAddress = `${fields.street}, ${fields.city}, ${fields.state} ${fields.zip}, ${fields.country}`;
        const result = Store.placeOrder({
          customerName: fields.customerName,
          customerEmail: fields.customerEmail,
          phone: fields.phone,
          shippingAddress,
          deliveryMethod: uiState.checkout.deliveryMethod,
          paymentMethod: uiState.checkout.paymentMethod
        });

        if (!result.ok) {
          showToast(result.error);
          return;
        }

        uiState.checkout.confirmedOrder = result.order;
        updateHeaderBadges();
        showToast(`Order ${result.order.id} confirmed!`);
        renderCurrentRoute();
      });
    }

    // Account Page events
    document.querySelectorAll('[data-auth-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.account.authMode = btn.dataset.authMode;
        renderCurrentRoute({ preserveScroll: true });
      });
    });

    document.querySelectorAll('[data-acc-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.account.tab = btn.dataset.accTab;
        renderCurrentRoute({ preserveScroll: true });
      });
    });

    const fillDemoBtn = document.getElementById('fill-demo-customer-btn');
    if (fillDemoBtn) {
      fillDemoBtn.addEventListener('click', () => {
        Store.loginCustomer('camille.laurent@example.com', 'DemoUser2026!');
        showToast('Signed in as Demo Client (Camille Laurent)');
        renderCurrentRoute();
      });
    }

    const loginForm = document.getElementById('customer-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const pass = document.getElementById('login-password').value;
        const res = Store.loginCustomer(email, pass);
        if (!res.ok) {
          document.getElementById('auth-error-msg').textContent = res.error;
          return;
        }
        showToast(`Welcome back, ${res.customer.name}`);
        renderCurrentRoute();
      });
    }

    const regForm = document.getElementById('customer-register-form');
    if (regForm) {
      regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const phone = document.getElementById('reg-phone').value;
        const password = document.getElementById('reg-password').value;
        const res = Store.registerCustomer({ name, email, phone, password });
        if (!res.ok) {
          document.getElementById('auth-error-msg').textContent = res.error;
          return;
        }
        showToast(`Account created for ${res.customer.name}`);
        renderCurrentRoute();
      });
    }

    const logoutBtn = document.getElementById('customer-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        Store.logoutCustomer();
        showToast('Signed out');
        renderCurrentRoute();
      });
    }

    const profileForm = document.getElementById('profile-update-form');
    if (profileForm) {
      profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const customer = Store.getCurrentCustomer();
        if (!customer) return;
        Store.updateCustomerProfile(customer.id, {
          name: document.getElementById('prof-name').value.trim(),
          phone: document.getElementById('prof-phone').value.trim()
        });
        showToast('Profile updated');
        updateHeaderBadges();
        renderCurrentRoute({ preserveScroll: true });
      });
    }

    const addAddrForm = document.getElementById('add-address-form');
    if (addAddrForm) {
      addAddrForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const customer = Store.getCurrentCustomer();
        if (!customer) return;
        const addresses = [...(customer.addresses || [])];
        addresses.push({
          id: 'ADDR-' + Date.now(),
          label: document.getElementById('addr-label').value.trim(),
          street: document.getElementById('addr-street').value.trim(),
          city: document.getElementById('addr-city').value.trim(),
          state: document.getElementById('addr-state').value.trim(),
          zip: document.getElementById('addr-zip').value.trim(),
          country: document.getElementById('addr-country').value.trim(),
          isDefault: addresses.length === 0
        });
        Store.updateCustomerProfile(customer.id, { addresses });
        showToast('Address saved');
        renderCurrentRoute({ preserveScroll: true });
      });
    }

    document.querySelectorAll('[data-addr-default]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const customer = Store.getCurrentCustomer();
        if (!customer) return;
        const addresses = (customer.addresses || []).map((a) => ({
          ...a,
          isDefault: a.id === btn.dataset.addrDefault
        }));
        Store.updateCustomerProfile(customer.id, { addresses });
        showToast('Default address updated');
        renderCurrentRoute({ preserveScroll: true });
      });
    });

    document.querySelectorAll('[data-addr-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const customer = Store.getCurrentCustomer();
        if (!customer) return;
        const addresses = (customer.addresses || []).filter((a) => a.id !== btn.dataset.addrDel);
        Store.updateCustomerProfile(customer.id, { addresses });
        showToast('Address removed');
        renderCurrentRoute({ preserveScroll: true });
      });
    });

    // Contact form
    const contactForm = document.getElementById('contact-page-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('ct-name').value.trim();
        const email = document.getElementById('ct-email').value.trim();
        const topic = document.getElementById('ct-topic').value;
        const message = document.getElementById('ct-message').value.trim();
        if (!name || !email || !message) {
          showToast('Please complete all required fields.');
          return;
        }
        Store.saveInquiry({ type: 'Contact', name, email, topic, message });
        showToast('Message received by our concierge team.');
        contactForm.reset();
      });
    }

    // FAQ accordion
    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const isOpen = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', String(isOpen));
        trigger.lastElementChild.textContent = isOpen ? '−' : '+';
      });
    });
  }

  function saveCheckoutDraft(form) {
    const fd = new FormData(form);
    ['customerName', 'customerEmail', 'phone', 'street', 'city', 'state', 'zip', 'country'].forEach((k) => {
      uiState.checkout[k] = String(fd.get(k) || '');
    });
  }

  function initGlobalEvents() {
    window.addEventListener('scroll', () => {
      els.header.classList.toggle('scrolled', window.scrollY > 12);
    });

    window.addEventListener('hashchange', () => {
      uiState.checkout.confirmedOrder = null;
      uiState.pdp.qty = 1;
      renderCurrentRoute();
    });

    // Delegated clicks inside #app-view for product cards
    els.appView.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;

      if (action === 'wishlist') {
        const { added } = Store.toggleWishlist(id);
        updateHeaderBadges();
        bumpBadge(els.wishlistCount);
        showToast(added ? 'Saved to wishlist' : 'Removed from wishlist');
        renderCurrentRoute({ preserveScroll: true });
      } else if (action === 'quickview') {
        openQuickView(id);
      } else if (action === 'quickadd') {
        const res = Store.addToBag(id);
        if (!res.ok) {
          showToast(res.reason);
          return;
        }
        updateHeaderBadges();
        bumpBadge(els.bagCount);
        showToast(`${res.product.title} (${res.size}) added to bag`);
      }
    });

    // Mobile Nav
    els.mobileMenuBtn.addEventListener('click', () => {
      const isOpen = els.mobileNav.classList.toggle('open');
      els.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    els.mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        els.mobileNav.classList.remove('open');
        els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Global Search
    els.searchToggleBtn.addEventListener('click', () => {
      const isOpen = els.searchBarPanel.classList.toggle('open');
      els.searchToggleBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) els.searchInput.focus();
    });

    els.searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      uiState.filters.search = els.searchInput.value;
      if (uiState.route !== 'catalog') {
        window.location.hash = '#catalog';
      } else {
        renderCurrentRoute({ preserveScroll: true });
      }
    });

    els.searchInput.addEventListener('input', () => {
      uiState.filters.search = els.searchInput.value;
      if (uiState.route === 'catalog') {
        renderCurrentRoute({ preserveScroll: true });
      }
    });

    els.searchClearBtn.addEventListener('click', () => {
      uiState.filters.search = '';
      els.searchInput.value = '';
      if (uiState.route === 'catalog') {
        renderCurrentRoute({ preserveScroll: true });
      }
    });

    // Bag & Wishlist drawers
    els.openBagBtn.addEventListener('click', openBagDrawer);
    els.openWishlistBtn.addEventListener('click', openWishlistDrawer);
    els.closeBagBtn.addEventListener('click', closeAllOverlays);
    els.continueShoppingBtn.addEventListener('click', closeAllOverlays);
    els.closeWishlistBtn.addEventListener('click', closeAllOverlays);
    els.wishlistBrowseBtn.addEventListener('click', closeAllOverlays);
    els.closeQuickviewBtn.addEventListener('click', closeAllOverlays);
    els.backdrop.addEventListener('click', closeAllOverlays);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    els.bagItems.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-bag-inc]');
      const dec = e.target.closest('[data-bag-dec]');
      const rem = e.target.closest('[data-bag-remove]');

      if (inc) {
        const res = Store.updateBagQty(Number(inc.dataset.bagInc), 1);
        if (!res.ok && res.reason) showToast(res.reason);
      } else if (dec) {
        Store.updateBagQty(Number(dec.dataset.bagDec), -1);
      } else if (rem) {
        Store.removeFromBag(Number(rem.dataset.bagRemove));
      } else if (e.target.closest('a')) {
        closeAllOverlays();
        return;
      } else {
        return;
      }

      renderBag();
      updateHeaderBadges();
      if (uiState.route === 'checkout') renderCurrentRoute({ preserveScroll: true });
    });

    els.applyPromoBtn.addEventListener('click', () => {
      const code = els.promoInput.value.trim().toUpperCase();
      if (!code) {
        Store.setActivePromo('');
        renderBag();
        return;
      }
      const promo = Store.validatePromo(code);
      if (promo) {
        Store.setActivePromo(promo.code);
        showToast(`Code ${promo.code} applied — ${promo.description}`);
      } else {
        Store.setActivePromo('');
        showToast('Invalid or inactive promo code. Try SOLENE10 or WINTER20.');
      }
      renderBag();
      if (uiState.route === 'checkout') renderCurrentRoute({ preserveScroll: true });
    });

    els.checkoutBtn.addEventListener('click', () => {
      closeAllOverlays();
      uiState.checkout.confirmedOrder = null;
      window.location.hash = '#checkout';
    });

    els.wishlistItems.addEventListener('click', (e) => {
      const rem = e.target.closest('[data-wl-remove]');
      const add = e.target.closest('[data-wl-add]');
      const view = e.target.closest('[data-wl-view], a');
      if (rem) {
        Store.toggleWishlist(rem.dataset.wlRemove);
        renderWishlistDrawer();
        updateHeaderBadges();
        renderCurrentRoute({ preserveScroll: true });
      } else if (add) {
        const res = Store.addToBag(add.dataset.wlAdd);
        if (!res.ok) {
          showToast(res.reason);
          return;
        }
        updateHeaderBadges();
        bumpBadge(els.bagCount);
        showToast(`${res.product.title} added to bag`);
      } else if (view) {
        closeAllOverlays();
      }
    });

    // Quick View controls
    els.qvSwatches.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qv-color]');
      if (!btn) return;
      uiState.quickView.color = btn.dataset.qvColor;
      const prod = Store.getProductById(uiState.quickView.id);
      if (prod) renderQuickViewOptions(prod);
    });

    els.qvSizes.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qv-size]');
      if (!btn) return;
      uiState.quickView.size = btn.dataset.qvSize;
      const prod = Store.getProductById(uiState.quickView.id);
      if (prod) renderQuickViewOptions(prod);
    });

    els.qvAddBtn.addEventListener('click', () => {
      if (!uiState.quickView.id) return;
      const res = Store.addToBag(uiState.quickView.id, uiState.quickView.size, uiState.quickView.color);
      if (!res.ok) {
        showToast(res.reason);
        return;
      }
      updateHeaderBadges();
      bumpBadge(els.bagCount);
      showToast(`${res.product.title} added to bag`);
      openBagDrawer();
    });

    els.qvWishlistBtn.addEventListener('click', () => {
      if (!uiState.quickView.id) return;
      const { added } = Store.toggleWishlist(uiState.quickView.id);
      const prod = Store.getProductById(uiState.quickView.id);
      if (prod) renderQuickViewOptions(prod);
      updateHeaderBadges();
      bumpBadge(els.wishlistCount);
      showToast(added ? 'Saved to wishlist' : 'Removed from wishlist');
      renderCurrentRoute({ preserveScroll: true });
    });

    els.qvFullDetailsLink.addEventListener('click', () => {
      closeAllOverlays();
    });

    // Newsletter
    els.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = els.newsletterEmail.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        els.newsletterMsg.textContent = 'Please enter a valid email address.';
        return;
      }
      Store.subscribeNewsletter(email);
      els.newsletterMsg.textContent = `Welcome to Atelier Solène — ${email} subscribed.`;
      els.newsletterForm.reset();
    });
  }

  // Initialize
  initGlobalEvents();
  renderCurrentRoute();
  renderBag();
})(window);
