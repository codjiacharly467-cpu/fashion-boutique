/* ==========================================================================
   ATELIER SOLÈNE — Admin Dashboard Controller
   ========================================================================== */

(function (global) {
  const Store = global.SoleneStore;
  const esc = Store.escapeHTML;

  const ADMIN_DEMO_EMAIL = 'admin@ateliersolene.com';
  const ADMIN_DEMO_PASS = 'AdminSolene2026!';

  const state = {
    tab: 'overview',
    productSearch: '',
    productCategory: 'All',
    orderFilter: 'All'
  };

  const root = document.getElementById('admin-root');
  const backdrop = document.getElementById('admin-backdrop');
  const productModal = document.getElementById('product-modal');
  const productForm = document.getElementById('product-form');
  const toastEl = document.getElementById('admin-toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function isLoggedIn() {
    return localStorage.getItem(Store.KEYS.ADMIN_SESSION) === 'authenticated';
  }

  function renderLogin() {
    root.innerHTML = `
      <div class="login-wrap">
        <div class="login-card">
          <div style="font-family: var(--font-serif); font-size: 1.75rem; letter-spacing: 0.12em; text-transform: uppercase;">Atelier Solène</div>
          <p style="font-size: 0.85rem; color: var(--muted);">Administration Portal</p>

          <div class="demo-box">
            <strong>Demo Admin Credentials:</strong><br/>
            Email: <code>${ADMIN_DEMO_EMAIL}</code><br/>
            Password: <code>${ADMIN_DEMO_PASS}</code>
            <div style="margin-top: 0.65rem;">
              <button type="button" class="btn btn-outline btn-sm" id="demo-admin-fill">One-Click Demo Sign In</button>
            </div>
          </div>

          <form id="admin-login-form" style="display: grid; gap: 0.9rem;">
            <div class="field">
              <label for="ad-email">Admin Email</label>
              <input id="ad-email" type="email" required placeholder="${ADMIN_DEMO_EMAIL}" />
            </div>
            <div class="field">
              <label for="ad-pass">Password</label>
              <input id="ad-pass" type="password" required placeholder="••••••••" />
            </div>
            <p id="ad-login-err" style="color: var(--danger); font-size: 0.8rem; min-height: 1rem;"></p>
            <button type="submit" class="btn btn-primary" style="width: 100%;">Sign In to Dashboard</button>
            <a href="index.html" class="btn btn-outline" style="width: 100%;">← Back to Storefront</a>
          </form>
        </div>
      </div>
    `;

    document.getElementById('demo-admin-fill').addEventListener('click', () => {
      localStorage.setItem(Store.KEYS.ADMIN_SESSION, 'authenticated');
      render();
      showToast('Signed in to Demo Admin Dashboard');
    });

    document.getElementById('admin-login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('ad-email').value.trim().toLowerCase();
      const pass = document.getElementById('ad-pass').value;
      if (email === ADMIN_DEMO_EMAIL && pass === ADMIN_DEMO_PASS) {
        localStorage.setItem(Store.KEYS.ADMIN_SESSION, 'authenticated');
        render();
        showToast('Welcome back, Admin');
      } else {
        document.getElementById('ad-login-err').textContent = 'Invalid demo admin credentials.';
      }
    });
  }

  function renderRevenueChartSVG(orders) {
    // Group non-cancelled orders by date (last 6 points or by order)
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled').slice(0, 7).reverse();
    if (activeOrders.length === 0) {
      return '<p style="color: var(--muted); font-size: 0.86rem;">No revenue data yet.</p>';
    }

    const maxVal = Math.max(...activeOrders.map((o) => o.total), 100);
    const width = 520;
    const height = 210;
    const padBottom = 34;
    const padTop = 20;
    const barGap = 18;
    const usableW = width - 30;
    const barW = Math.max(24, Math.floor((usableW - barGap * (activeOrders.length - 1)) / activeOrders.length));

    const bars = activeOrders
      .map((o, i) => {
        const x = 15 + i * (barW + barGap);
        const h = Math.max(8, ((o.total / maxVal) * (height - padBottom - padTop)));
        const y = height - padBottom - h;
        const shortId = o.id.slice(-4);
        return `
          <g>
            <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="${i === activeOrders.length - 1 ? '#9A5B3E' : '#1C1917'}" />
            <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="10" fill="#1C1917" font-weight="600">${Store.formatPrice(o.total)}</text>
            <text x="${x + barW / 2}" y="${height - 12}" text-anchor="middle" font-size="10" fill="#6E675F">#${esc(shortId)}</text>
          </g>
        `;
      })
      .join('');

    return `
      <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto;" role="img" aria-label="Order revenue chart">
        <line x1="10" y1="${height - padBottom}" x2="${width - 10}" y2="${height - padBottom}" stroke="#E3DDD3" stroke-width="1" />
        ${bars}
      </svg>
    `;
  }

  function renderCategoryBreakdown(products, orders) {
    const categories = [
      { name: 'Women', color: '#9A5B3E' },
      { name: 'Men', color: '#1C1917' },
      { name: 'Children', color: '#474F35' },
      { name: 'Accessories', color: '#B57428' }
    ];

    const prodMap = new Map(products.map((p) => [p.id, p]));
    const totals = { Women: 0, Men: 0, Children: 0, Accessories: 0 };
    orders
      .filter((o) => o.status !== 'Cancelled')
      .forEach((o) => {
        o.items.forEach((item) => {
          const p = prodMap.get(item.id);
          const cat = p ? p.category : 'Women';
          if (totals[cat] !== undefined) totals[cat] += item.price * item.qty;
        });
      });

    const grandTotal = Object.values(totals).reduce((s, v) => s + v, 0) || 1;

    return `
      <div style="display: grid; gap: 0.85rem; margin-top: 0.5rem;">
        ${categories
          .map((cat) => {
            const val = totals[cat.name];
            const pct = Math.round((val / grandTotal) * 100);
            const skuCount = products.filter((p) => p.category === cat.name).length;
            return `
            <div>
              <div class="legend-row" style="margin-bottom: 0.3rem;">
                <span><span class="legend-dot" style="background: ${cat.color};"></span><strong>${cat.name}</strong> (${skuCount} SKUs)</span>
                <span>${Store.formatPrice(val)} · ${pct}%</span>
              </div>
              <div style="height: 8px; background: #EFECE5; border-radius: 999px; overflow: hidden;">
                <div style="width: ${pct}%; height: 100%; background: ${cat.color};"></div>
              </div>
            </div>
          `;
          })
          .join('')}
      </div>
    `;
  }

  function renderOverview(products, orders, customers) {
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
    const revenue = activeOrders.reduce((s, o) => s + Number(o.total || 0), 0);
    const totalUnits = products.reduce((s, p) => s + Number(p.stock || 0), 0);
    const lowStock = products.filter((p) => p.stock <= 10);

    return `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Total Revenue</div>
          <div class="kpi-value">${Store.formatPrice(revenue)}</div>
          <div class="kpi-sub">Across ${activeOrders.length} active orders</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Total Orders</div>
          <div class="kpi-value">${orders.length}</div>
          <div class="kpi-sub">${orders.filter((o) => o.status === 'Pending').length} pending fulfillment</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Total Customers</div>
          <div class="kpi-value">${customers.length}</div>
          <div class="kpi-sub">Registered demo profiles</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Catalog Inventory</div>
          <div class="kpi-value">${products.length} SKUs</div>
          <div class="kpi-sub">${totalUnits} units · ${lowStock.length} low stock</div>
        </div>
      </div>

      <div class="charts-grid">
        <div class="panel">
          <div class="panel-header">
            <h2>Recent Order Revenue</h2>
            <span style="font-size: 0.78rem; color: var(--muted);">USD ($) per order</span>
          </div>
          ${renderRevenueChartSVG(orders)}
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2>Revenue by Department</h2>
            <span style="font-size: 0.78rem; color: var(--muted);">Catalog distribution</span>
          </div>
          ${renderCategoryBreakdown(products, orders)}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h2>Low Stock Watchlist (≤ 10 units)</h2>
          <button type="button" class="btn btn-outline btn-sm" data-goto-tab="products">Manage All Inventory →</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Quick Restock</th></tr>
            </thead>
            <tbody>
              ${
                lowStock.length === 0
                  ? '<tr><td colspan="5">All products are comfortably stocked.</td></tr>'
                  : lowStock
                      .map(
                        (p) => `
                <tr>
                  <td><strong>${esc(p.title)}</strong> <span style="color:var(--muted);">(${esc(p.id)})</span></td>
                  <td>${esc(p.category)}</td>
                  <td>${Store.formatPrice(p.price)}</td>
                  <td><span class="badge ${p.stock === 0 ? 'out' : 'low'}">${p.stock} left</span></td>
                  <td><button type="button" class="btn btn-outline btn-sm" data-stock-delta="5" data-id="${esc(p.id)}">+5 Units</button></td>
                </tr>
              `
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderProductsTab(products) {
    const q = state.productSearch.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const catOk = state.productCategory === 'All' || p.category === state.productCategory;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    return `
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Product &amp; Inventory Management (${filtered.length})</h2>
            <p style="font-size: 0.82rem; color: var(--muted);">Changes sync automatically with the live storefront.</p>
          </div>
          <div class="toolbar-inputs">
            <input type="search" id="admin-prod-search" placeholder="Search SKU or name..." value="${esc(state.productSearch)}" />
            <select id="admin-prod-cat">
              <option value="All" ${state.productCategory === 'All' ? 'selected' : ''}>All Categories</option>
              <option value="Women" ${state.productCategory === 'Women' ? 'selected' : ''}>Women</option>
              <option value="Men" ${state.productCategory === 'Men' ? 'selected' : ''}>Men</option>
              <option value="Children" ${state.productCategory === 'Children' ? 'selected' : ''}>Children</option>
              <option value="Accessories" ${state.productCategory === 'Accessories' ? 'selected' : ''}>Accessories</option>
            </select>
            <button type="button" class="btn btn-primary" id="open-add-product">+ Add Product</button>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>SKU</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Inventory</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered
                .map(
                  (p) => `
                <tr>
                  <td><img class="prod-thumb" src="${esc(p.image)}" alt="${esc(p.title)}" /></td>
                  <td><code>${esc(p.id)}</code></td>
                  <td>
                    <strong>${esc(p.title)}</strong>
                    <div style="font-size: 0.75rem; color: var(--muted);">${esc(p.subcategory || '')} ${p.badge ? `· ${esc(p.badge)}` : ''}</div>
                  </td>
                  <td>${esc(p.category)}</td>
                  <td>
                    <strong>${Store.formatPrice(p.price)}</strong>
                    ${p.compareAtPrice ? `<div style="font-size:0.75rem; color:var(--muted); text-decoration:line-through;">${Store.formatPrice(p.compareAtPrice)}</div>` : ''}
                  </td>
                  <td>
                    <div class="stock-stepper">
                      <button type="button" data-stock-delta="-1" data-id="${esc(p.id)}" aria-label="Decrease stock">−</button>
                      <span class="badge ${p.stock <= 0 ? 'out' : p.stock <= 10 ? 'low' : 'ok'}">${p.stock}</span>
                      <button type="button" data-stock-delta="1" data-id="${esc(p.id)}" aria-label="Increase stock">+</button>
                    </div>
                  </td>
                  <td>
                    <div style="display: flex; gap: 0.4rem;">
                      <button type="button" class="btn btn-outline btn-sm" data-edit-prod="${esc(p.id)}">Edit</button>
                      <button type="button" class="btn btn-danger btn-sm" data-del-prod="${esc(p.id)}">Delete</button>
                    </div>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderOrdersTab(orders) {
    const statuses = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    const filtered = state.orderFilter === 'All' ? orders : orders.filter((o) => o.status === state.orderFilter);

    return `
      <div class="panel">
        <div class="panel-header">
          <h2>Order Management (${filtered.length})</h2>
          <div class="toolbar-inputs">
            <select id="admin-order-filter">
              ${statuses.map((s) => `<option value="${s}" ${state.orderFilter === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Delivery &amp; Payment</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${filtered
                .map(
                  (o) => `
                <tr>
                  <td>
                    <strong>${esc(o.id)}</strong>
                    <div style="font-size: 0.74rem; color: var(--muted);">${new Date(o.createdAt).toLocaleDateString()}</div>
                  </td>
                  <td>
                    <strong>${esc(o.customerName)}</strong>
                    <div style="font-size: 0.76rem; color: var(--muted);">${esc(o.customerEmail)}</div>
                  </td>
                  <td style="max-width: 260px;">
                    ${o.items.map((i) => `${esc(i.title)} (${esc(i.size)}) ×${i.qty}`).join('<br/>')}
                  </td>
                  <td>
                    <div>${esc(o.deliveryMethod)}</div>
                    <div style="font-size: 0.75rem; color: var(--muted);">${esc(o.paymentMethod)}</div>
                  </td>
                  <td><strong>${Store.formatPrice(o.total)}</strong></td>
                  <td>
                    <select class="btn btn-outline btn-sm" data-order-status="${esc(o.id)}">
                      ${['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']
                        .map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`)
                        .join('')}
                    </select>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderCustomersTab(customers, orders) {
    return `
      <div class="panel">
        <div class="panel-header">
          <h2>Customer Directory (${customers.length})</h2>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Email &amp; Phone</th>
                <th>Joined</th>
                <th>Orders</th>
                <th>Lifetime Spend</th>
              </tr>
            </thead>
            <tbody>
              ${customers
                .map((c) => {
                  const custOrders = orders.filter(
                    (o) => (o.customerId === c.id || o.customerEmail === c.email) && o.status !== 'Cancelled'
                  );
                  const spend = custOrders.reduce((s, o) => s + Number(o.total || 0), 0);
                  return `
                  <tr>
                    <td><code>${esc(c.id)}</code></td>
                    <td><strong>${esc(c.name)}</strong></td>
                    <td>
                      <div>${esc(c.email)}</div>
                      <div style="font-size: 0.76rem; color: var(--muted);">${esc(c.phone || '—')}</div>
                    </td>
                    <td>${esc(c.joinedAt || '2026-10-01')}</td>
                    <td>${custOrders.length}</td>
                    <td><strong>${Store.formatPrice(spend)}</strong></td>
                  </tr>
                `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderDiscountsTab(promos) {
    return `
      <div class="charts-grid">
        <div class="panel">
          <div class="panel-header">
            <h2>Active &amp; Scheduled Promo Codes</h2>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Code</th><th>Type</th><th>Value</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${promos
                  .map(
                    (p, idx) => `
                  <tr>
                    <td><strong>${esc(p.code)}</strong><div style="font-size:0.75rem; color:var(--muted);">${esc(p.description)}</div></td>
                    <td>${p.type === 'percent' ? '% Off' : 'Free Shipping'}</td>
                    <td>${p.type === 'percent' ? `${p.value}%` : Store.formatPrice(p.value)}</td>
                    <td><span class="badge ${p.active ? 'ok' : 'out'}">${p.active ? 'Active' : 'Paused'}</span></td>
                    <td>
                      <div style="display:flex; gap:0.4rem;">
                        <button type="button" class="btn btn-outline btn-sm" data-toggle-promo="${idx}">${p.active ? 'Pause' : 'Activate'}</button>
                        <button type="button" class="btn btn-danger btn-sm" data-del-promo="${idx}">Delete</button>
                      </div>
                    </td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <form id="create-promo-form" class="panel" style="display: grid; gap: 0.9rem; align-content: start;">
          <h2 style="font-family: var(--font-serif); font-size: 1.45rem;">Create Promo Code</h2>
          <div class="field">
            <label for="pr-code">Code *</label>
            <input id="pr-code" required placeholder="SPRING15" style="text-transform: uppercase;" />
          </div>
          <div class="field">
            <label for="pr-type">Discount Type</label>
            <select id="pr-type">
              <option value="percent">Percentage Off (%)</option>
              <option value="shipping">Free Standard Shipping ($8)</option>
            </select>
          </div>
          <div class="field">
            <label for="pr-value">Value (% or $)</label>
            <input id="pr-value" type="number" min="1" max="90" required value="15" />
          </div>
          <div class="field">
            <label for="pr-desc">Description *</label>
            <input id="pr-desc" required placeholder="15% off spring capsule" />
          </div>
          <button type="submit" class="btn btn-primary">Add Promo Code</button>
        </form>
      </div>
    `;
  }

  function openProductModal(product = null) {
    document.getElementById('product-modal-title').textContent = product ? `Edit ${product.title}` : 'Add New Product';
    document.getElementById('pf-is-edit').value = product ? '1' : '0';
    const idInput = document.getElementById('pf-id');
    idInput.value = product ? product.id : 'AS-N' + Math.floor(10 + Math.random() * 89);
    idInput.readOnly = Boolean(product);
    document.getElementById('pf-category').value = product ? product.category : 'Women';
    document.getElementById('pf-title').value = product ? product.title : '';
    document.getElementById('pf-subcategory').value = product ? product.subcategory || '' : '';
    document.getElementById('pf-badge').value = product ? product.badge || '' : 'New Arrival';
    document.getElementById('pf-price').value = product ? product.price : 45;
    document.getElementById('pf-compare').value = product && product.compareAtPrice ? product.compareAtPrice : '';
    document.getElementById('pf-stock').value = product ? product.stock : 15;
    document.getElementById('pf-sizes').value = product ? (product.sizes || []).join(', ') : 'XS, S, M, L';
    document.getElementById('pf-image').value = product ? product.image : 'Fashion_Product_Pack/womens_blouse.jpg';
    document.getElementById('pf-colors').value = product
      ? (product.colors || []).map((c) => c.name).join(', ')
      : 'Espresso, Ivory';
    document.getElementById('pf-fabric').value = product ? product.fabric || '' : '100% Organic Cotton';
    document.getElementById('pf-description').value = product ? product.description : '';

    backdrop.classList.add('open');
    productModal.classList.add('open');
  }

  function closeProductModal() {
    backdrop.classList.remove('open');
    productModal.classList.remove('open');
  }

  function render() {
    if (!isLoggedIn()) {
      renderLogin();
      return;
    }

    const products = Store.getProducts();
    const orders = Store.getOrders();
    const customers = Store.getCustomers();
    const promos = Store.getPromos();

    let tabHtml = '';
    if (state.tab === 'products') tabHtml = renderProductsTab(products);
    else if (state.tab === 'orders') tabHtml = renderOrdersTab(orders);
    else if (state.tab === 'customers') tabHtml = renderCustomersTab(customers, orders);
    else if (state.tab === 'discounts') tabHtml = renderDiscountsTab(promos);
    else tabHtml = renderOverview(products, orders, customers);

    root.innerHTML = `
      <div class="admin-shell">
        <aside class="sidebar">
          <div class="brand">
            Atelier Solène
            <small>Admin Dashboard</small>
          </div>
          <nav class="side-nav" aria-label="Admin navigation">
            <button type="button" class="${state.tab === 'overview' ? 'active' : ''}" data-tab="overview">Overview &amp; Analytics</button>
            <button type="button" class="${state.tab === 'products' ? 'active' : ''}" data-tab="products">Products &amp; Stock (${products.length})</button>
            <button type="button" class="${state.tab === 'orders' ? 'active' : ''}" data-tab="orders">Orders (${orders.length})</button>
            <button type="button" class="${state.tab === 'customers' ? 'active' : ''}" data-tab="customers">Customers (${customers.length})</button>
            <button type="button" class="${state.tab === 'discounts' ? 'active' : ''}" data-tab="discounts">Discounts (${promos.length})</button>
          </nav>
          <div class="side-footer">
            <a href="index.html" class="btn btn-outline btn-sm" style="color: #F8F6F2; border-color: rgba(255,255,255,0.28); background: transparent;">View Storefront →</a>
            <button type="button" id="reset-demo-btn" class="btn btn-outline btn-sm" style="color: #E2B887; border-color: rgba(226,184,135,0.4); background: transparent;">Reset Demo Data</button>
            <button type="button" id="admin-logout-btn" class="btn btn-sm" style="color: rgba(248,246,242,0.7);">Sign Out</button>
          </div>
        </aside>

        <main class="main-content">
          <div class="topbar">
            <h1>${
              {
                overview: 'Sales & Store Overview',
                products: 'Catalog & Inventory',
                orders: 'Order Fulfillment',
                customers: 'Customer Insights',
                discounts: 'Promotions & Discounts'
              }[state.tab]
            }</h1>
            <span class="badge">Demo Admin Session · Synced via localStorage</span>
          </div>
          ${tabHtml}
        </main>
      </div>
    `;

    bindDashboardEvents();
  }

  function bindDashboardEvents() {
    document.querySelectorAll('[data-tab], [data-goto-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tab = btn.dataset.tab || btn.dataset.gotoTab;
        render();
      });
    });

    document.getElementById('admin-logout-btn').addEventListener('click', () => {
      localStorage.removeItem(Store.KEYS.ADMIN_SESSION);
      render();
    });

    document.getElementById('reset-demo-btn').addEventListener('click', () => {
      Store.resetAllDemoData();
      showToast('All 20 products & demo orders restored');
      render();
    });

    const prodSearch = document.getElementById('admin-prod-search');
    if (prodSearch) {
      prodSearch.addEventListener('input', (e) => {
        state.productSearch = e.target.value;
        render();
      });
    }

    const prodCat = document.getElementById('admin-prod-cat');
    if (prodCat) {
      prodCat.addEventListener('change', (e) => {
        state.productCategory = e.target.value;
        render();
      });
    }

    const addBtn = document.getElementById('open-add-product');
    if (addBtn) addBtn.addEventListener('click', () => openProductModal(null));

    document.querySelectorAll('[data-stock-delta]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.adjustStock(btn.dataset.id, Number(btn.dataset.stockDelta));
        showToast('Inventory updated');
        render();
      });
    });

    document.querySelectorAll('[data-edit-prod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = Store.getProductById(btn.dataset.editProd);
        if (prod) openProductModal(prod);
      });
    });

    document.querySelectorAll('[data-del-prod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delProd;
        Store.deleteProduct(id);
        showToast(`Product ${id} deleted`);
        render();
      });
    });

    const ordFilter = document.getElementById('admin-order-filter');
    if (ordFilter) {
      ordFilter.addEventListener('change', (e) => {
        state.orderFilter = e.target.value;
        render();
      });
    }

    document.querySelectorAll('[data-order-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        Store.updateOrderStatus(sel.dataset.orderStatus, sel.value);
        showToast(`Order ${sel.dataset.orderStatus} → ${sel.value}`);
        render();
      });
    });

    document.querySelectorAll('[data-toggle-promo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const promos = Store.getPromos();
        const idx = Number(btn.dataset.togglePromo);
        promos[idx].active = !promos[idx].active;
        Store.savePromos(promos);
        showToast(`Code ${promos[idx].code} ${promos[idx].active ? 'activated' : 'paused'}`);
        render();
      });
    });

    document.querySelectorAll('[data-del-promo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const promos = Store.getPromos();
        const removed = promos.splice(Number(btn.dataset.delPromo), 1);
        Store.savePromos(promos);
        showToast(`Deleted code ${removed[0]?.code || ''}`);
        render();
      });
    });

    const promoForm = document.getElementById('create-promo-form');
    if (promoForm) {
      promoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('pr-code').value.trim().toUpperCase();
        const type = document.getElementById('pr-type').value;
        const value = Number(document.getElementById('pr-value').value);
        const description = document.getElementById('pr-desc').value.trim();
        const promos = Store.getPromos();
        if (promos.some((p) => p.code === code)) {
          showToast('Promo code already exists');
          return;
        }
        promos.unshift({ code, type, value, active: true, description });
        Store.savePromos(promos);
        showToast(`Created promo code ${code}`);
        render();
      });
    }
  }

  document.getElementById('close-product-modal').addEventListener('click', closeProductModal);
  document.getElementById('cancel-product-modal').addEventListener('click', closeProductModal);
  backdrop.addEventListener('click', closeProductModal);

  productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('pf-id').value.trim();
    const existing = Store.getProductById(id);
    const compareRaw = document.getElementById('pf-compare').value;
    const colorPalette = ['#1C1917', '#9A5B3E', '#22314A', '#474F35', '#D8CFC2', '#5D1E2B'];
    const colors = document
      .getElementById('pf-colors')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((name, idx) => {
        const old = existing?.colors?.find((c) => c.name.toLowerCase() === name.toLowerCase());
        return old || { name, hex: colorPalette[idx % colorPalette.length] };
      });

    const sizes = document
      .getElementById('pf-sizes')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      id,
      slug: id.toLowerCase(),
      category: document.getElementById('pf-category').value,
      title: document.getElementById('pf-title').value.trim(),
      subcategory: document.getElementById('pf-subcategory').value.trim() || 'Collection',
      badge: document.getElementById('pf-badge').value.trim(),
      price: Number(document.getElementById('pf-price').value),
      compareAtPrice: compareRaw ? Number(compareRaw) : null,
      stock: Number(document.getElementById('pf-stock').value),
      sizes: sizes.length ? sizes : ['One Size'],
      image: document.getElementById('pf-image').value.trim(),
      colors: colors.length ? colors : [{ name: 'Default', hex: '#1C1917' }],
      fabric: document.getElementById('pf-fabric').value.trim(),
      description: document.getElementById('pf-description').value.trim(),
      rating: existing?.rating || 4.8,
      reviewCount: existing?.reviewCount || 12,
      isBestSeller: existing?.isBestSeller || false,
      isNewArrival: existing ? existing.isNewArrival : true,
      createdAt: existing?.createdAt || new Date().toISOString().slice(0, 10)
    };

    Store.upsertProduct(payload);
    closeProductModal();
    showToast(`Saved ${payload.title}`);
    render();
  });

  render();
})(window);
