/* ==========================================================================
   ATELIER SOLÈNE — Shared Persistent Store (localStorage-backed Demo Layer)
   Shared across index.html (Storefront) and admin.html (Admin Dashboard)
   ========================================================================== */

(function (global) {
  const KEYS = {
    PRODUCTS: 'solene_v2_products',
    BAG: 'solene_v2_bag',
    WISHLIST: 'solene_v2_wishlist',
    PROMO: 'solene_v2_active_promo',
    PROMOS_LIST: 'solene_v2_promos',
    CUSTOMERS: 'solene_v2_customers',
    ORDERS: 'solene_v2_orders',
    SESSION: 'solene_v2_customer_session',
    ADMIN_SESSION: 'solene_v2_admin_session',
    INQUIRIES: 'solene_v2_inquiries',
    NEWSLETTER: 'solene_v2_newsletter'
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  }

  function writeJSON(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function ensureSeeded() {
    if (!localStorage.getItem(KEYS.PRODUCTS)) {
      writeJSON(KEYS.PRODUCTS, global.SOLENE_SEED.PRODUCTS);
    }
    if (!localStorage.getItem(KEYS.PROMOS_LIST)) {
      writeJSON(KEYS.PROMOS_LIST, global.SOLENE_SEED.PROMO_CODES);
    }
    if (!localStorage.getItem(KEYS.CUSTOMERS)) {
      writeJSON(KEYS.CUSTOMERS, global.SOLENE_SEED.DEMO_CUSTOMERS);
    }
    if (!localStorage.getItem(KEYS.ORDERS)) {
      writeJSON(KEYS.ORDERS, global.SOLENE_SEED.DEMO_ORDERS);
    }
  }

  ensureSeeded();

  const SoleneStore = {
    KEYS,

    formatPrice(amount) {
      const n = Number(amount || 0);
      return Number.isInteger(n) ? `$${n.toLocaleString('en-US')}` : `$${n.toFixed(2)}`;
    },

    escapeHTML(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    // --- Products ---
    getProducts() {
      return readJSON(KEYS.PRODUCTS, global.SOLENE_SEED.PRODUCTS);
    },

    saveProducts(products) {
      writeJSON(KEYS.PRODUCTS, products);
    },

    getProductById(id) {
      return this.getProducts().find((p) => p.id === id) || null;
    },

    upsertProduct(product) {
      const products = this.getProducts();
      const idx = products.findIndex((p) => p.id === product.id);
      if (idx >= 0) {
        products[idx] = { ...products[idx], ...product };
      } else {
        products.unshift(product);
      }
      this.saveProducts(products);
      return products;
    },

    deleteProduct(id) {
      const products = this.getProducts().filter((p) => p.id !== id);
      this.saveProducts(products);
      // Clean removed product from bag & wishlist
      const bag = this.getBag().filter((i) => i.id !== id);
      this.saveBag(bag);
      const wishlist = this.getWishlist().filter((wid) => wid !== id);
      this.saveWishlist(wishlist);
      return products;
    },

    adjustStock(id, delta) {
      const products = this.getProducts();
      const item = products.find((p) => p.id === id);
      if (!item) return products;
      item.stock = Math.max(0, Number(item.stock || 0) + delta);
      this.saveProducts(products);
      return products;
    },

    // --- Wishlist ---
    getWishlist() {
      return readJSON(KEYS.WISHLIST, []);
    },

    saveWishlist(ids) {
      writeJSON(KEYS.WISHLIST, [...new Set(ids)]);
    },

    toggleWishlist(id) {
      const list = new Set(this.getWishlist());
      let added = false;
      if (list.has(id)) {
        list.delete(id);
      } else {
        list.add(id);
        added = true;
      }
      const arr = [...list];
      this.saveWishlist(arr);
      return { added, wishlist: arr };
    },

    // --- Bag & Totals ---
    getBag() {
      return readJSON(KEYS.BAG, []);
    },

    saveBag(bag) {
      writeJSON(KEYS.BAG, bag);
    },

    getActivePromo() {
      return localStorage.getItem(KEYS.PROMO) || '';
    },

    setActivePromo(code) {
      if (code) localStorage.setItem(KEYS.PROMO, code.toUpperCase());
      else localStorage.removeItem(KEYS.PROMO);
    },

    getPromos() {
      return readJSON(KEYS.PROMOS_LIST, global.SOLENE_SEED.PROMO_CODES);
    },

    savePromos(promos) {
      writeJSON(KEYS.PROMOS_LIST, promos);
    },

    validatePromo(code) {
      const clean = String(code || '').trim().toUpperCase();
      if (!clean) return null;
      return this.getPromos().find((p) => p.code.toUpperCase() === clean && p.active) || null;
    },

    addToBag(productId, size, colorName, qty = 1) {
      const product = this.getProductById(productId);
      if (!product) return { ok: false, reason: 'Product not found.' };
      if (product.stock <= 0) return { ok: false, reason: 'This item is currently out of stock.' };

      const chosenSize = size || product.sizes[Math.min(1, product.sizes.length - 1)] || 'One Size';
      const chosenColor = colorName || (product.colors[0] ? product.colors[0].name : 'Default');

      const bag = this.getBag();
      const existing = bag.find(
        (i) => i.id === product.id && i.size === chosenSize && i.color === chosenColor
      );

      const currentTotalForProduct = bag
        .filter((i) => i.id === product.id)
        .reduce((sum, i) => sum + i.qty, 0);

      if (currentTotalForProduct + qty > product.stock) {
        return {
          ok: false,
          reason: `Only ${product.stock} unit(s) of ${product.title} currently available.`
        };
      }

      if (existing) {
        existing.qty += qty;
      } else {
        bag.push({ id: product.id, size: chosenSize, color: chosenColor, qty });
      }
      this.saveBag(bag);
      return { ok: true, product, size: chosenSize, color: chosenColor, bag };
    },

    updateBagQty(index, delta) {
      const bag = this.getBag();
      const item = bag[index];
      if (!item) return { ok: false };
      const product = this.getProductById(item.id);
      if (!product) {
        bag.splice(index, 1);
        this.saveBag(bag);
        return { ok: true, bag };
      }

      const nextQty = item.qty + delta;
      if (nextQty <= 0) {
        bag.splice(index, 1);
      } else {
        const otherQty = bag
          .filter((b, i) => b.id === item.id && i !== index)
          .reduce((s, b) => s + b.qty, 0);
        if (otherQty + nextQty > product.stock) {
          return { ok: false, reason: `Maximum available stock (${product.stock}) reached.` };
        }
        item.qty = nextQty;
      }
      this.saveBag(bag);
      return { ok: true, bag };
    },

    removeFromBag(index) {
      const bag = this.getBag();
      bag.splice(index, 1);
      this.saveBag(bag);
      return bag;
    },

    calculateTotals(deliveryMethod = 'standard') {
      const bag = this.getBag();
      const products = this.getProducts();
      let subtotal = 0;

      const detailedItems = bag
        .map((item, index) => {
          const product = products.find((p) => p.id === item.id);
          if (!product) return null;
          const lineTotal = product.price * item.qty;
          subtotal += lineTotal;
          return { ...item, index, product, lineTotal };
        })
        .filter(Boolean);

      const promo = this.validatePromo(this.getActivePromo());
      let discount = 0;
      if (promo && promo.type === 'percent') {
        discount = +(subtotal * (promo.value / 100)).toFixed(2);
      }

      const afterDiscount = Math.max(0, subtotal - discount);
      let shipping = 0;
      if (subtotal > 0) {
        if (deliveryMethod === 'pickup') {
          shipping = 0;
        } else if (deliveryMethod === 'express') {
          shipping = global.SOLENE_SEED.EXPRESS_SHIPPING;
        } else {
          const freeViaPromo = promo && promo.type === 'shipping';
          shipping =
            afterDiscount >= global.SOLENE_SEED.FREE_SHIPPING_THRESHOLD || freeViaPromo
              ? 0
              : global.SOLENE_SEED.STANDARD_SHIPPING;
        }
      }

      const total = +(afterDiscount + shipping).toFixed(2);
      const count = detailedItems.reduce((s, i) => s + i.qty, 0);

      return {
        items: detailedItems,
        count,
        subtotal: +subtotal.toFixed(2),
        discount,
        promo,
        shipping,
        total
      };
    },

    // --- Customers & Demo Auth ---
    getCustomers() {
      return readJSON(KEYS.CUSTOMERS, global.SOLENE_SEED.DEMO_CUSTOMERS);
    },

    saveCustomers(customers) {
      writeJSON(KEYS.CUSTOMERS, customers);
    },

    getCurrentCustomer() {
      const sessionId = localStorage.getItem(KEYS.SESSION);
      if (!sessionId) return null;
      return this.getCustomers().find((c) => c.id === sessionId) || null;
    },

    loginCustomer(email, password) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      const customer = this.getCustomers().find(
        (c) => c.email.toLowerCase() === cleanEmail && c.password === password
      );
      if (!customer) return { ok: false, error: 'Invalid email or password.' };
      localStorage.setItem(KEYS.SESSION, customer.id);
      return { ok: true, customer };
    },

    registerCustomer({ name, email, phone, password }) {
      const customers = this.getCustomers();
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (customers.some((c) => c.email.toLowerCase() === cleanEmail)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const newCust = {
        id: 'CUST-' + Math.floor(1000 + Math.random() * 9000),
        name: name.trim(),
        email: cleanEmail,
        phone: (phone || '').trim(),
        password,
        joinedAt: new Date().toISOString().slice(0, 10),
        addresses: []
      };
      customers.push(newCust);
      this.saveCustomers(customers);
      localStorage.setItem(KEYS.SESSION, newCust.id);
      return { ok: true, customer: newCust };
    },

    logoutCustomer() {
      localStorage.removeItem(KEYS.SESSION);
    },

    updateCustomerProfile(id, updates) {
      const customers = this.getCustomers();
      const idx = customers.findIndex((c) => c.id === id);
      if (idx < 0) return null;
      customers[idx] = { ...customers[idx], ...updates };
      this.saveCustomers(customers);
      return customers[idx];
    },

    // --- Orders ---
    getOrders() {
      return readJSON(KEYS.ORDERS, global.SOLENE_SEED.DEMO_ORDERS);
    },

    saveOrders(orders) {
      writeJSON(KEYS.ORDERS, orders);
    },

    placeOrder({ customerName, customerEmail, phone, shippingAddress, deliveryMethod, paymentMethod }) {
      const totals = this.calculateTotals(deliveryMethod);
      if (totals.items.length === 0) return { ok: false, error: 'Your bag is empty.' };

      const products = this.getProducts();
      for (const item of totals.items) {
        const prod = products.find((p) => p.id === item.id);
        if (!prod || prod.stock < item.qty) {
          return { ok: false, error: `Insufficient stock for ${item.product.title}.` };
        }
      }

      // Deduct stock
      for (const item of totals.items) {
        const prod = products.find((p) => p.id === item.id);
        prod.stock = Math.max(0, prod.stock - item.qty);
      }
      this.saveProducts(products);

      const currentCust = this.getCurrentCustomer();
      const deliveryLabels = {
        standard: 'Standard Courier (3-5 days)',
        express: 'Express Next-Day (1-2 days)',
        pickup: 'Paris Atelier Pickup'
      };

      const order = {
        id: 'ORD-2026-' + Math.floor(1000 + Math.random() * 9000),
        customerId: currentCust ? currentCust.id : 'GUEST',
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim().toLowerCase(),
        phone: phone.trim(),
        shippingAddress: shippingAddress.trim(),
        deliveryMethod: deliveryLabels[deliveryMethod] || 'Standard Courier',
        paymentMethod,
        promoCode: totals.promo ? totals.promo.code : null,
        subtotal: totals.subtotal,
        discount: totals.discount,
        shipping: totals.shipping,
        total: totals.total,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        items: totals.items.map((i) => ({
          id: i.id,
          title: i.product.title,
          color: i.color,
          size: i.size,
          price: i.product.price,
          qty: i.qty
        }))
      };

      const orders = this.getOrders();
      orders.unshift(order);
      this.saveOrders(orders);

      // Clear bag & active promo
      this.saveBag([]);
      this.setActivePromo('');

      return { ok: true, order };
    },

    updateOrderStatus(orderId, status) {
      const orders = this.getOrders();
      const ord = orders.find((o) => o.id === orderId);
      if (ord) {
        ord.status = status;
        this.saveOrders(orders);
      }
      return orders;
    },

    // --- Inquiries & Newsletter ---
    saveInquiry(entry) {
      const list = readJSON(KEYS.INQUIRIES, []);
      list.unshift({ ...entry, id: 'INQ-' + Date.now(), createdAt: new Date().toISOString() });
      writeJSON(KEYS.INQUIRIES, list);
    },

    subscribeNewsletter(email) {
      const list = readJSON(KEYS.NEWSLETTER, []);
      const clean = email.trim().toLowerCase();
      if (!list.includes(clean)) {
        list.push(clean);
        writeJSON(KEYS.NEWSLETTER, list);
      }
      return list;
    },

    // --- Reset ---
    resetAllDemoData() {
      writeJSON(KEYS.PRODUCTS, global.SOLENE_SEED.PRODUCTS);
      writeJSON(KEYS.PROMOS_LIST, global.SOLENE_SEED.PROMO_CODES);
      writeJSON(KEYS.CUSTOMERS, global.SOLENE_SEED.DEMO_CUSTOMERS);
      writeJSON(KEYS.ORDERS, global.SOLENE_SEED.DEMO_ORDERS);
      writeJSON(KEYS.BAG, []);
      writeJSON(KEYS.WISHLIST, []);
      localStorage.removeItem(KEYS.PROMO);
      localStorage.removeItem(KEYS.SESSION);
    }
  };

  global.SoleneStore = SoleneStore;
})(window);
