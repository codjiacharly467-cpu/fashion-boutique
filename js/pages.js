/* ==========================================================================
   ATELIER SOLÈNE — Storefront View Renderers
   ========================================================================== */

(function (global) {
  const Store = global.SoleneStore;
  const Seed = global.SOLENE_SEED;

  function renderProductCard(product) {
    const wishlist = new Set(Store.getWishlist());
    const isSaved = wishlist.has(product.id);
    const esc = Store.escapeHTML;

    const discountPct =
      product.compareAtPrice && product.compareAtPrice > product.price
        ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
        : 0;

    const swatches = (product.colors || [])
      .map(
        (c) =>
          `<span class="swatch-dot" style="background-color: ${esc(c.hex)};" title="${esc(c.name)}"></span>`
      )
      .join('');

    return `
      <article class="product-card" data-id="${esc(product.id)}">
        <div class="product-media">
          <a href="#product/${esc(product.id)}" aria-label="View ${esc(product.title)}">
            <img src="${esc(product.image)}" alt="${esc(product.title)} — ${esc(product.category)}" loading="lazy" />
          </a>
          <div class="product-badges-stack">
            ${product.badge ? `<span class="product-badge">${esc(product.badge)}</span>` : ''}
            ${discountPct > 0 ? `<span class="product-badge sale">-${discountPct}%</span>` : ''}
            ${product.stock <= 0 ? `<span class="product-badge out">Sold Out</span>` : ''}
          </div>
          <button
            type="button"
            class="wishlist-btn ${isSaved ? 'active' : ''}"
            data-action="wishlist"
            data-id="${esc(product.id)}"
            aria-label="${isSaved ? 'Remove from wishlist' : 'Save to wishlist'}"
          >
            ${isSaved ? '♥' : '♡'}
          </button>
          <div class="product-quick-actions">
            <button type="button" class="quick-action-btn secondary" data-action="quickview" data-id="${esc(product.id)}">
              Quick View
            </button>
            <button
              type="button"
              class="quick-action-btn"
              data-action="quickadd"
              data-id="${esc(product.id)}"
              ${product.stock <= 0 ? 'disabled' : ''}
            >
              ${product.stock <= 0 ? 'Out of Stock' : 'Add to Bag'}
            </button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-category-line">
            <span>${esc(product.category)} · ${esc(product.subcategory || 'Collection')}</span>
            <span class="demo-rating-pill" title="Sample demo rating">★ ${Number(product.rating || 4.8).toFixed(1)} (Demo)</span>
          </div>
          <h3 class="product-title">
            <a href="#product/${esc(product.id)}">${esc(product.title)}</a>
          </h3>
          <div class="product-price-row">
            <span class="product-price">${Store.formatPrice(product.price)}</span>
            ${
              product.compareAtPrice && product.compareAtPrice > product.price
                ? `<span class="compare-price">${Store.formatPrice(product.compareAtPrice)}</span>`
                : ''
            }
          </div>
          <p class="product-fabric">${esc(product.fabric)}</p>
          <div class="product-card-footer">
            <div class="swatch-row">${swatches}</div>
            <span class="product-fabric">${product.stock > 0 ? `${product.stock} in stock` : 'Restocking'}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderHome(uiState) {
    const products = Store.getProducts();
    const esc = Store.escapeHTML;

    const categoryMeta = [
      {
        name: 'Women',
        image: 'Fashion_Product_Pack/womens_blouse.jpg',
        count: products.filter((p) => p.category === 'Women').length
      },
      {
        name: 'Men',
        image: 'Fashion_Product_Pack/mens_casual_shirt.jpg',
        count: products.filter((p) => p.category === 'Men').length
      },
      {
        name: 'Children',
        image: 'Fashion_Product_Pack/kids_dress.jpg',
        count: products.filter((p) => p.category === 'Children').length
      },
      {
        name: 'Accessories',
        image: 'Fashion_Product_Pack/womens_handbag.jpg',
        count: products.filter((p) => p.category === 'Accessories').length
      }
    ];

    const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
    const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);

    const look = Seed.LOOKBOOKS[uiState.activeLookIndex] || Seed.LOOKBOOKS[0];
    const lookPieces = look.productIds
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean);

    return `
      <!-- Hero Section -->
      <section class="hero">
        <div class="container">
          <div class="hero-grid">
            <div class="hero-content">
              <span class="eyebrow">Winter Capsule ’26 · Complete Wardrobe</span>
              <h1 class="hero-title">
                Quiet architecture<br />for the <em>modern</em> wardrobe.
              </h1>
              <p class="hero-description">
                Discover 20 curated pieces across womenswear, menswear, children’s essentials, and leather accessories — tailored in timeless silhouettes with honest mid-range pricing.
              </p>
              <div class="hero-actions">
                <a href="#catalog" class="btn btn-primary">Shop All 20 Pieces</a>
                <a href="#catalog/Women" class="btn btn-outline">Explore Women’s Edit</a>
              </div>
              <div class="hero-meta">
                <div class="hero-meta-item">
                  <strong>${products.length} Pieces</strong>
                  <span>Curated Catalog</span>
                </div>
                <div class="hero-meta-item">
                  <strong>$75+</strong>
                  <span>Free Express Shipping</span>
                </div>
                <div class="hero-meta-item">
                  <strong>30 Days</strong>
                  <span>Complimentary Exchanges</span>
                </div>
              </div>
            </div>

            <div class="hero-media">
              <div class="hero-mosaic">
                <div class="hero-image-frame tall">
                  <img
                    src="Fashion_Product_Pack/womens_elegant_dress.jpg"
                    alt="Emerald Satin Midi Wrap Dress from Atelier Solène"
                  />
                </div>
                <div class="hero-mosaic-col">
                  <div class="hero-image-frame square">
                    <img
                      src="Fashion_Product_Pack/mens_jacket.jpg"
                      alt="Tobacco Suede Bomber Jacket for Men"
                    />
                  </div>
                  <div class="hero-image-frame square">
                    <img
                      src="Fashion_Product_Pack/womens_handbag.jpg"
                      alt="Cognac Pebbled Leather Tote Bag"
                    />
                  </div>
                </div>
              </div>

              <a href="#product/AS-W03" class="hero-floating-card">
                <p>Featured Piece</p>
                <strong>Emerald Satin Wrap Dress</strong>
                <span class="product-fabric">Save 18% · $62 <del>$76</del></span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Brand Values Strip -->
      <section class="values-strip" aria-label="Atelier commitments">
        <div class="container">
          <div class="values-grid">
            <div class="value-item">
              Natural &amp; Recycled Fibers
              <span>Organic cotton, linen &amp; supple suede</span>
            </div>
            <div class="value-item">
              Transparent Pricing
              <span>Direct-from-atelier $16–$84 essentials</span>
            </div>
            <div class="value-item">
              Complimentary Shipping
              <span>Free standard courier on orders $75+</span>
            </div>
            <div class="value-item">
              30-Day Returns
              <span>Plastic-free garment packaging</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Categories -->
      <section class="page-section">
        <div class="container">
          <div class="section-header-row">
            <div>
              <span class="eyebrow">Curated Departments</span>
              <h2 class="section-title">Featured Categories</h2>
            </div>
            <a href="#catalog" class="btn btn-outline btn-sm">View Full Catalog (${products.length})</a>
          </div>
          <div class="category-grid">
            ${categoryMeta
              .map(
                (cat) => `
              <a href="#catalog/${esc(cat.name)}" class="category-card">
                <div class="category-card-media">
                  <img src="${esc(cat.image)}" alt="${esc(cat.name)} collection" loading="lazy" />
                </div>
                <div class="category-card-body">
                  <h3>${esc(cat.name)}</h3>
                  <span>${cat.count} ${cat.count === 1 ? 'Piece' : 'Pieces'} →</span>
                </div>
              </a>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Best-Selling Products -->
      <section class="page-section section-white">
        <div class="container">
          <div class="section-header-row">
            <div>
              <span class="eyebrow">Client Favorites</span>
              <h2 class="section-title">Best-Selling Pieces</h2>
            </div>
            <a href="#catalog" data-sort-jump="bestsellers" class="btn btn-outline btn-sm">Shop Best Sellers</a>
          </div>
          <div class="product-grid">
            ${bestSellers.map(renderProductCard).join('')}
          </div>
        </div>
      </section>

      <!-- Promotional Banner -->
      <section class="page-section">
        <div class="container">
          <div class="promo-banner">
            <div>
              <span class="eyebrow" style="color: #E2B887;">Seasonal Event · Limited Time</span>
              <h2>Enjoy 10% off your first capsule order</h2>
              <p>
                Use promo code <strong>SOLENE10</strong> in your bag or try <strong>WINTER20</strong> for 20% off curated seasonal pieces. Free shipping unlocks automatically at $75.
              </p>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
              <button type="button" class="btn btn-light" id="home-apply-promo-btn">Apply SOLENE10</button>
              <a href="#catalog" class="btn btn-outline" style="color: #FFFFFF; border-color: rgba(255,255,255,0.45);">Browse All Pieces</a>
            </div>
          </div>
        </div>
      </section>

      <!-- New Arrivals -->
      <section class="page-section section-white">
        <div class="container">
          <div class="section-header-row">
            <div>
              <span class="eyebrow">Just Landed</span>
              <h2 class="section-title">New Arrivals</h2>
            </div>
            <a href="#catalog" data-sort-jump="newest" class="btn btn-outline btn-sm">Explore All New</a>
          </div>
          <div class="product-grid">
            ${newArrivals.map(renderProductCard).join('')}
          </div>
        </div>
      </section>

      <!-- Seasonal Collections / Interactive Lookbook -->
      <section class="page-section section-muted" id="lookbook">
        <div class="container">
          <div class="lookbook-grid">
            <div class="lookbook-visual">
              <img id="lookbook-image" src="${esc(look.image)}" alt="${esc(look.title)}" loading="lazy" />
            </div>

            <div>
              <span class="eyebrow">Seasonal Collections</span>
              <h2 class="section-title">${esc(look.title)}</h2>

              <div class="lookbook-tabs" id="lookbook-tabs" role="tablist" aria-label="Select seasonal look">
                ${Seed.LOOKBOOKS.map(
                  (lk, idx) => `
                  <button class="look-tab ${idx === uiState.activeLookIndex ? 'active' : ''}" type="button" data-look="${idx}">
                    Look ${['I', 'II', 'III'][idx] || idx + 1}
                  </button>
                `
                ).join('')}
              </div>

              <p class="hero-description" style="margin-bottom: 1rem;">${esc(look.description)}</p>

              <div class="look-pieces-list">
                ${lookPieces
                  .map(
                    (piece) => `
                  <div class="look-piece-item">
                    <div class="look-piece-meta">
                      <img class="look-piece-thumb" src="${esc(piece.image)}" alt="${esc(piece.title)}" />
                      <div>
                        <a href="#product/${esc(piece.id)}" style="font-family: var(--font-serif); font-size: 1.12rem; font-weight: 500; display: block;">${esc(piece.title)}</a>
                        <span class="product-fabric">${esc(piece.category)} · ${Store.formatPrice(piece.price)}</span>
                      </div>
                    </div>
                    <button type="button" class="btn-ghost" data-action="quickview" data-id="${esc(piece.id)}" style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em;">
                      Quick View →
                    </button>
                  </div>
                `
                  )
                  .join('')}
              </div>

              <button class="btn btn-primary" id="add-look-btn" type="button">
                Add Complete Look to Bag
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Customer Testimonials (Clearly Marked Demo Data) -->
      <section class="page-section">
        <div class="container">
          <div class="section-header-row">
            <div>
              <span class="eyebrow">Client Voices · Sample Demo Content</span>
              <h2 class="section-title">What Customers Say</h2>
            </div>
            <span class="product-fabric">Illustrative demo testimonials for client review</span>
          </div>
          <div class="testimonials-grid">
            ${Seed.TESTIMONIALS.map(
              (t) => `
              <article class="testimonial-card">
                <div style="color: var(--accent); font-size: 0.9rem;">${'★'.repeat(t.rating)}</div>
                <p class="testimonial-quote">“${esc(t.quote)}”</p>
                <div class="testimonial-meta">
                  <strong style="color: var(--text-primary); display: block;">${esc(t.name)}</strong>
                  <span>${esc(t.location)} · Verified on ${esc(t.product)}</span>
                </div>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- Boutique Flagship & Private Appointment -->
      <section class="page-section section-muted" id="boutique">
        <div class="container">
          <div class="boutique-grid">
            <div class="boutique-card" style="background-color: var(--bg-surface);">
              <span class="eyebrow">Flagship Salon</span>
              <h2 class="section-title">Visit the Boutique</h2>
              <p class="hero-description" style="margin-top: 0.85rem; margin-bottom: 0;">
                Step inside our Le Marais townhouse salon for private wardrobe consultations, complimentary hemming, and seasonal previews.
              </p>

              <div class="boutique-details-list">
                <div class="boutique-detail">
                  <strong>Address</strong>
                  <span>14 Rue Charlot, 75003 Paris, France</span>
                </div>
                <div class="boutique-detail">
                  <strong>Hours</strong>
                  <span>Tuesday – Saturday: 10:30 – 19:30 · Sunday: 12:00 – 18:00</span>
                </div>
                <div class="boutique-detail">
                  <strong>Concierge</strong>
                  <span>concierge@ateliersolene.example · +1 (212) 555-0180</span>
                </div>
              </div>
            </div>

            <form class="card-panel" id="appointment-form">
              <span class="eyebrow">Private Styling</span>
              <h3 class="section-title" style="font-size: 2rem; margin-top: 0.35rem;">
                Reserve a 1-on-1 Session
              </h3>

              <div class="form-grid" style="margin-top: 1.25rem;">
                <div class="form-field">
                  <label for="appt-name">Full Name</label>
                  <input id="appt-name" type="text" required placeholder="Camille Laurent" />
                </div>
                <div class="form-field">
                  <label for="appt-email">Email</label>
                  <input id="appt-email" type="email" required placeholder="camille@example.com" />
                </div>
                <div class="form-field">
                  <label for="appt-date">Preferred Date</label>
                  <input id="appt-date" type="date" required />
                </div>
                <div class="form-field">
                  <label for="appt-service">Consultation Focus</label>
                  <select id="appt-service">
                    <option value="Seasonal Capsule Fitting">Seasonal Capsule Fitting</option>
                    <option value="Evening & Satin Styling">Evening &amp; Satin Styling</option>
                    <option value="Family Wardrobe Edit">Family Wardrobe Edit</option>
                  </select>
                </div>
                <div class="form-field full">
                  <label for="appt-notes">Sizes or Pieces of Interest</label>
                  <textarea id="appt-notes" rows="3" placeholder="Optional: let our stylists prepare specific sizes before you arrive..."></textarea>
                </div>
              </div>

              <button class="btn btn-primary" type="submit" style="margin-top: 1.2rem; width: 100%;">
                Request Appointment
              </button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function getFilteredCatalogProducts(filters) {
    const products = Store.getProducts();
    const query = (filters.search || '').trim().toLowerCase();

    const filtered = products.filter((p) => {
      if (filters.category !== 'All' && p.category !== filters.category) return false;
      if (filters.minPrice !== '' && p.price < Number(filters.minPrice)) return false;
      if (filters.maxPrice !== '' && p.price > Number(filters.maxPrice)) return false;
      if (filters.size !== 'All' && !(p.sizes || []).includes(filters.size)) return false;
      if (
        filters.color !== 'All' &&
        !(p.colors || []).some((c) => c.name.toLowerCase() === filters.color.toLowerCase())
      ) {
        return false;
      }
      if (filters.availability === 'in-stock' && p.stock <= 0) return false;
      if (filters.availability === 'on-sale' && !(p.compareAtPrice && p.compareAtPrice > p.price)) return false;

      if (query) {
        const hay = [
          p.id,
          p.title,
          p.category,
          p.subcategory,
          p.fabric,
          p.description,
          ...(p.colors || []).map((c) => c.name)
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (filters.sort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (filters.sort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (filters.sort === 'newest') {
      filtered.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    } else if (filters.sort === 'bestsellers') {
      filtered.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || (b.reviewCount || 0) - (a.reviewCount || 0));
    }
    return filtered;
  }

  function renderCatalog(filters, uiState) {
    const allProducts = Store.getProducts();
    const items = getFilteredCatalogProducts(filters);
    const esc = Store.escapeHTML;

    const categories = ['All', 'Women', 'Men', 'Children', 'Accessories'];
    const allSizes = [...new Set(allProducts.flatMap((p) => p.sizes || []))];
    const allColors = [];
    const seenColor = new Set();
    allProducts.forEach((p) => {
      (p.colors || []).forEach((c) => {
        if (!seenColor.has(c.name)) {
          seenColor.add(c.name);
          allColors.push(c);
        }
      });
    });

    return `
      <section class="catalog-header">
        <div class="container">
          <div class="breadcrumb">
            <a href="#home">Home</a> / <span>Catalog</span>${filters.category !== 'All' ? ` / <span>${esc(filters.category)}</span>` : ''}
          </div>
          <div class="section-header-row" style="margin-bottom: 0;">
            <div>
              <span class="eyebrow">Atelier Solène Collection</span>
              <h1 class="section-title">${filters.category === 'All' ? 'All Clothing & Accessories' : `${esc(filters.category)}’s Collection`}</h1>
            </div>
            <p class="product-fabric">${allProducts.length} total pieces in store · Displaying ${items.length}</p>
          </div>
        </div>
      </section>

      <section class="container">
        <div class="catalog-layout">
          <aside class="filters-sidebar ${uiState.mobileFiltersOpen ? 'open' : ''}" id="filters-sidebar" aria-label="Product filters">
            <div class="filter-block">
              <h3>Department</h3>
              <div class="filter-list">
                ${categories
                  .map((cat) => {
                    const count =
                      cat === 'All'
                        ? allProducts.length
                        : allProducts.filter((p) => p.category === cat).length;
                    return `
                    <button type="button" class="filter-option-btn ${filters.category === cat ? 'active' : ''}" data-filter-cat="${esc(cat)}">
                      <span>${esc(cat)}</span>
                      <span>${count}</span>
                    </button>
                  `;
                  })
                  .join('')}
              </div>
            </div>

            <div class="filter-block">
              <h3>Price Range (USD)</h3>
              <div class="chip-grid" style="margin-bottom: 0.5rem;">
                <button type="button" class="filter-chip ${filters.minPrice === '' && filters.maxPrice === '' ? 'active' : ''}" data-price-preset=",">Any</button>
                <button type="button" class="filter-chip ${filters.maxPrice === '30' ? 'active' : ''}" data-price-preset="0,30">Under $30</button>
                <button type="button" class="filter-chip ${filters.minPrice === '30' && filters.maxPrice === '55' ? 'active' : ''}" data-price-preset="30,55">$30–$55</button>
                <button type="button" class="filter-chip ${filters.minPrice === '55' ? 'active' : ''}" data-price-preset="55,">$55+</button>
              </div>
              <div class="price-range-inputs">
                <input type="number" id="filter-min-price" min="0" placeholder="Min $" value="${esc(filters.minPrice)}" aria-label="Minimum price" />
                <input type="number" id="filter-max-price" min="0" placeholder="Max $" value="${esc(filters.maxPrice)}" aria-label="Maximum price" />
              </div>
            </div>

            <div class="filter-block">
              <h3>Size</h3>
              <div class="chip-grid">
                <button type="button" class="filter-chip ${filters.size === 'All' ? 'active' : ''}" data-filter-size="All">All</button>
                ${allSizes
                  .map(
                    (s) => `
                  <button type="button" class="filter-chip ${filters.size === s ? 'active' : ''}" data-filter-size="${esc(s)}">${esc(s)}</button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="filter-block">
              <h3>Color</h3>
              <div class="chip-grid">
                <button type="button" class="color-filter-btn ${filters.color === 'All' ? 'active' : ''}" data-filter-color="All">All</button>
                ${allColors
                  .map(
                    (c) => `
                  <button type="button" class="color-filter-btn ${filters.color === c.name ? 'active' : ''}" data-filter-color="${esc(c.name)}">
                    <span class="swatch-dot" style="background-color: ${esc(c.hex)}; width: 0.7rem; height: 0.7rem;"></span>
                    <span>${esc(c.name)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="filter-block">
              <h3>Availability</h3>
              <div class="filter-list">
                <button type="button" class="filter-option-btn ${filters.availability === 'all' ? 'active' : ''}" data-filter-avail="all">All Items</button>
                <button type="button" class="filter-option-btn ${filters.availability === 'in-stock' ? 'active' : ''}" data-filter-avail="in-stock">In Stock Only</button>
                <button type="button" class="filter-option-btn ${filters.availability === 'on-sale' ? 'active' : ''}" data-filter-avail="on-sale">On Sale / Discounted</button>
              </div>
            </div>

            <button type="button" class="btn btn-outline btn-sm" id="reset-all-filters-btn" style="width: 100%;">
              Clear All Filters
            </button>
          </aside>

          <div>
            <div class="catalog-toolbar">
              <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
                <button type="button" class="btn btn-outline btn-sm mobile-filter-toggle" id="mobile-filter-toggle">
                  ${uiState.mobileFiltersOpen ? 'Hide Filters' : 'Filter Products'}
                </button>
                <span class="product-fabric">
                  Showing <strong>${items.length}</strong> of ${allProducts.length} products
                  ${filters.search ? `for “${esc(filters.search)}”` : ''}
                </span>
              </div>

              <div class="sort-group">
                <label for="catalog-sort-select">Sort by</label>
                <select id="catalog-sort-select" class="sort-select">
                  <option value="featured" ${filters.sort === 'featured' ? 'selected' : ''}>Featured</option>
                  <option value="price-asc" ${filters.sort === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                  <option value="price-desc" ${filters.sort === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
                  <option value="newest" ${filters.sort === 'newest' ? 'selected' : ''}>Newest Arrivals</option>
                  <option value="bestsellers" ${filters.sort === 'bestsellers' ? 'selected' : ''}>Best Sellers</option>
                </select>
              </div>
            </div>

            <div class="product-grid cols-3" id="catalog-product-grid">
              ${
                items.length > 0
                  ? items.map(renderProductCard).join('')
                  : `
                <div class="empty-state">
                  <p class="eyebrow">No Matches Found</p>
                  <h2 class="section-title" style="font-size: 1.9rem; margin-block: 0.5rem;">No products match your selected filters.</h2>
                  <p class="product-fabric" style="margin-bottom: 1.25rem;">Try clearing one or more filters or broadening your price range.</p>
                  <button type="button" class="btn btn-primary" id="empty-reset-filters-btn">Reset All Filters</button>
                </div>
              `
              }
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderProductDetails(productId, pdpState) {
    const products = Store.getProducts();
    const product = products.find((p) => p.id === productId);
    const esc = Store.escapeHTML;

    if (!product) {
      return `
        <section class="page-section container">
          <div class="empty-state">
            <span class="eyebrow">Product Not Found</span>
            <h1 class="section-title" style="margin-block: 0.5rem 1rem;">This piece is unavailable.</h1>
            <a href="#catalog" class="btn btn-primary">Return to Catalog</a>
          </div>
        </section>
      `;
    }

    const selectedColor =
      pdpState.color && (product.colors || []).some((c) => c.name === pdpState.color)
        ? pdpState.color
        : (product.colors && product.colors[0]?.name) || 'Default';

    const selectedSize =
      pdpState.size && (product.sizes || []).includes(pdpState.size)
        ? pdpState.size
        : (product.sizes && product.sizes[Math.min(1, product.sizes.length - 1)]) || 'One Size';

    const qty = Math.max(1, Math.min(product.stock || 1, pdpState.qty || 1));
    const isSaved = new Set(Store.getWishlist()).has(product.id);
    const discountPct =
      product.compareAtPrice && product.compareAtPrice > product.price
        ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
        : 0;

    const stockClass = product.stock <= 0 ? 'out' : product.stock <= 5 ? 'low' : '';
    const stockText =
      product.stock <= 0
        ? 'Out of Stock'
        : product.stock <= 5
        ? `Low Stock (${product.stock} left)`
        : `In Stock (${product.stock} available)`;

    // 4 related products (prioritize same category, then others)
    const related = [
      ...products.filter((p) => p.id !== product.id && p.category === product.category),
      ...products.filter((p) => p.id !== product.id && p.category !== product.category)
    ].slice(0, 4);

    return `
      <section class="pdp-section">
        <div class="container">
          <div class="breadcrumb">
            <a href="#home">Home</a> /
            <a href="#catalog">Catalog</a> /
            <a href="#catalog/${esc(product.category)}">${esc(product.category)}</a> /
            <span>${esc(product.title)}</span>
          </div>

          <div class="pdp-grid">
            <div class="pdp-media-card">
              <img src="${esc(product.image)}" alt="${esc(product.title)}" />
            </div>

            <div class="pdp-info-panel">
              <div class="qv-meta-row">
                <span class="eyebrow">${esc(product.category)} · ${esc(product.subcategory || 'Essential')}</span>
                <span class="demo-rating-pill">★ ${Number(product.rating || 4.8).toFixed(1)} (${product.reviewCount || 18} demo reviews)</span>
              </div>

              <h1 class="pdp-title">${esc(product.title)}</h1>

              <div class="pdp-price-bar">
                <span class="pdp-price">${Store.formatPrice(product.price)}</span>
                ${
                  product.compareAtPrice && product.compareAtPrice > product.price
                    ? `<span class="compare-price" style="font-size: 1.05rem;">${Store.formatPrice(product.compareAtPrice)}</span>
                       <span class="product-badge sale">Save ${discountPct}%</span>`
                    : ''
                }
                <span class="stock-pill ${stockClass}">${stockText}</span>
              </div>

              <p class="pdp-description">${esc(product.description)}</p>

              <div>
                <span class="option-label">Color: <strong>${esc(selectedColor)}</strong></span>
                <div class="swatch-row" style="margin-bottom: 1.2rem; gap: 0.5rem;">
                  ${(product.colors || [])
                    .map(
                      (c) => `
                    <button
                      type="button"
                      class="filter-pill ${c.name === selectedColor ? 'active' : ''}"
                      data-pdp-color="${esc(c.name)}"
                      style="display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.35rem 0.8rem;"
                    >
                      <span class="swatch-dot" style="background-color: ${esc(c.hex)};"></span>
                      <span>${esc(c.name)}</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <div>
                <span class="option-label">Select Size</span>
                <div class="size-grid">
                  ${(product.sizes || [])
                    .map(
                      (s) => `
                    <button type="button" class="size-btn ${s === selectedSize ? 'active' : ''}" data-pdp-size="${esc(s)}">${esc(s)}</button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <div class="pdp-purchase-row">
                <div class="qty-stepper" aria-label="Quantity selector">
                  <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity" ${product.stock <= 0 ? 'disabled' : ''}>−</button>
                  <span id="pdp-qty-val">${product.stock > 0 ? qty : 0}</span>
                  <button type="button" id="pdp-qty-inc" aria-label="Increase quantity" ${product.stock <= 0 ? 'disabled' : ''}>+</button>
                </div>

                <button type="button" class="btn btn-primary" id="pdp-add-btn" style="flex: 1;" ${product.stock <= 0 ? 'disabled' : ''}>
                  ${product.stock <= 0 ? 'Out of Stock' : `Add to Bag — ${Store.formatPrice(product.price * qty)}`}
                </button>

                <button type="button" class="btn btn-outline" id="pdp-wishlist-btn" aria-label="Toggle wishlist">
                  ${isSaved ? '♥ Saved' : '♡ Save'}
                </button>
              </div>

              <div class="pdp-specs">
                <div class="spec-row"><strong>SKU</strong><span>${esc(product.id)}</span></div>
                <div class="spec-row"><strong>Material</strong><span>${esc(product.fabric)}</span></div>
                <div class="spec-row"><strong>Fit</strong><span>${esc(product.fit || 'True to size')}</span></div>
                <div class="spec-row"><strong>Care</strong><span>${esc(product.care || 'Refer to garment care label')}</span></div>
                <div class="spec-row"><strong>Origin</strong><span>${esc(product.origin || 'Atelier Partner')}</span></div>
                <div class="spec-row"><strong>Shipping</strong><span>$8 standard (Free on orders $75+). Express next-day $18. 30-day complimentary exchanges.</span></div>
              </div>
            </div>
          </div>

          <div style="margin-top: 4.5rem;">
            <div class="section-header-row">
              <div>
                <span class="eyebrow">Complete Your Wardrobe</span>
                <h2 class="section-title">Related Products</h2>
              </div>
              <a href="#catalog/${esc(product.category)}" class="btn btn-outline btn-sm">More in ${esc(product.category)}</a>
            </div>
            <div class="product-grid">
              ${related.map(renderProductCard).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderCheckout(checkoutState) {
    const totals = Store.calculateTotals(checkoutState.deliveryMethod);
    const customer = Store.getCurrentCustomer();
    const esc = Store.escapeHTML;

    if (checkoutState.confirmedOrder) {
      const ord = checkoutState.confirmedOrder;
      return `
        <section class="page-section container">
          <div class="card-panel" style="max-width: 720px; margin: 0 auto; text-align: center;">
            <span class="eyebrow">Simulated Order Confirmed</span>
            <h1 class="section-title" style="margin-block: 0.5rem;">Thank you, ${esc(ord.customerName)}!</h1>
            <p class="product-fabric" style="font-size: 0.95rem; margin-bottom: 1.5rem;">
              Order <strong>${esc(ord.id)}</strong> has been recorded in your order history and our Admin Dashboard.
            </p>
            <div style="text-align: left; background: var(--bg-primary); padding: 1.25rem; border: 1px solid var(--border-subtle); border-radius: var(--radius-xs); margin-bottom: 1.5rem;">
              <div class="summary-row"><span>Confirmation sent to</span><strong>${esc(ord.customerEmail)}</strong></div>
              <div class="summary-row"><span>Shipping to</span><span>${esc(ord.shippingAddress)}</span></div>
              <div class="summary-row"><span>Delivery Method</span><span>${esc(ord.deliveryMethod)}</span></div>
              <div class="summary-row"><span>Payment Sandbox</span><span>${esc(ord.paymentMethod)}</span></div>
              <div class="summary-row total"><span>Total Paid (Simulated)</span><span>${Store.formatPrice(ord.total)}</span></div>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center;">
              <a href="#account" class="btn btn-primary">View Order History</a>
              <a href="#catalog" class="btn btn-outline">Continue Shopping</a>
            </div>
          </div>
        </section>
      `;
    }

    if (totals.items.length === 0) {
      return `
        <section class="page-section container">
          <div class="empty-state">
            <span class="eyebrow">Checkout</span>
            <h1 class="section-title" style="margin-block: 0.5rem 0.75rem;">Your shopping bag is empty.</h1>
            <p class="product-fabric" style="margin-bottom: 1.25rem;">Add pieces from our 20-item collection before proceeding to checkout.</p>
            <a href="#catalog" class="btn btn-primary">Browse Catalog</a>
          </div>
        </section>
      `;
    }

    const defaultAddr = customer && customer.addresses && customer.addresses.find((a) => a.isDefault);
    const fullName = checkoutState.customerName ?? (customer ? customer.name : '');
    const email = checkoutState.customerEmail ?? (customer ? customer.email : '');
    const phone = checkoutState.phone ?? (customer ? customer.phone : '');
    const street = checkoutState.street ?? (defaultAddr ? defaultAddr.street : '');
    const city = checkoutState.city ?? (defaultAddr ? defaultAddr.city : '');
    const state = checkoutState.state ?? (defaultAddr ? defaultAddr.state : '');
    const zip = checkoutState.zip ?? (defaultAddr ? defaultAddr.zip : '');
    const country = checkoutState.country ?? (defaultAddr ? defaultAddr.country : 'United States');

    return `
      <section class="catalog-header">
        <div class="container">
          <div class="breadcrumb"><a href="#home">Home</a> / <span>Checkout</span></div>
          <span class="eyebrow">Atelier Concierge</span>
          <h1 class="section-title">Secure Sandbox Checkout</h1>
        </div>
      </section>

      <section class="page-section container">
        <div class="demo-notice">
          <strong>Payment Sandbox Notice:</strong> This storefront operates in demonstration mode. Select a simulated payment option below — <strong>never enter real credit card details</strong>. Orders update local inventory and appear immediately in the Admin Dashboard.
        </div>

        <form id="full-checkout-form" class="checkout-grid" novalidate>
          <div style="display: grid; gap: 1.5rem;">
            <div class="card-panel">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
                <h2 class="product-title" style="font-size: 1.5rem;">1. Customer &amp; Shipping Details</h2>
                ${!customer ? `<a href="#account" class="qv-details-link" style="margin-top: 0;">Sign in for saved addresses →</a>` : ''}
              </div>

              <div class="form-grid" style="margin-top: 1.15rem;">
                <div class="form-field full">
                  <label for="co-name">Full Name *</label>
                  <input id="co-name" name="customerName" type="text" required value="${esc(fullName)}" placeholder="Camille Laurent" />
                  <span class="field-error" data-error-for="customerName"></span>
                </div>
                <div class="form-field">
                  <label for="co-email">Email Address *</label>
                  <input id="co-email" name="customerEmail" type="email" required value="${esc(email)}" placeholder="camille@example.com" />
                  <span class="field-error" data-error-for="customerEmail"></span>
                </div>
                <div class="form-field">
                  <label for="co-phone">Phone Number *</label>
                  <input id="co-phone" name="phone" type="tel" required value="${esc(phone)}" placeholder="+1 (212) 555-0148" />
                  <span class="field-error" data-error-for="phone"></span>
                </div>
                <div class="form-field full">
                  <label for="co-street">Street Address *</label>
                  <input id="co-street" name="street" type="text" required value="${esc(street)}" placeholder="248 Mercer Street, Apt 4B" />
                  <span class="field-error" data-error-for="street"></span>
                </div>
                <div class="form-field">
                  <label for="co-city">City *</label>
                  <input id="co-city" name="city" type="text" required value="${esc(city)}" placeholder="New York" />
                  <span class="field-error" data-error-for="city"></span>
                </div>
                <div class="form-field">
                  <label for="co-state">State / Province *</label>
                  <input id="co-state" name="state" type="text" required value="${esc(state)}" placeholder="NY" />
                  <span class="field-error" data-error-for="state"></span>
                </div>
                <div class="form-field">
                  <label for="co-zip">Postal / ZIP Code *</label>
                  <input id="co-zip" name="zip" type="text" required value="${esc(zip)}" placeholder="10012" />
                  <span class="field-error" data-error-for="zip"></span>
                </div>
                <div class="form-field">
                  <label for="co-country">Country *</label>
                  <input id="co-country" name="country" type="text" required value="${esc(country)}" placeholder="United States" />
                  <span class="field-error" data-error-for="country"></span>
                </div>
              </div>
            </div>

            <div class="card-panel">
              <h2 class="product-title" style="font-size: 1.5rem; margin-bottom: 1rem;">2. Delivery Method</h2>
              <div class="radio-cards">
                <label class="radio-card ${checkoutState.deliveryMethod === 'standard' ? 'selected' : ''}">
                  <span class="radio-card-left">
                    <input type="radio" name="deliveryMethod" value="standard" ${checkoutState.deliveryMethod === 'standard' ? 'checked' : ''} />
                    <span>
                      <strong>Standard Tracked Courier</strong>
                      <span class="product-fabric" style="display: block;">3–5 business days · Free on orders $75+</span>
                    </span>
                  </span>
                  <strong>${totals.subtotal - totals.discount >= Seed.FREE_SHIPPING_THRESHOLD ? 'FREE' : '$8'}</strong>
                </label>

                <label class="radio-card ${checkoutState.deliveryMethod === 'express' ? 'selected' : ''}">
                  <span class="radio-card-left">
                    <input type="radio" name="deliveryMethod" value="express" ${checkoutState.deliveryMethod === 'express' ? 'checked' : ''} />
                    <span>
                      <strong>Express Next-Day Air</strong>
                      <span class="product-fabric" style="display: block;">1–2 business days · Priority dispatch</span>
                    </span>
                  </span>
                  <strong>$18</strong>
                </label>

                <label class="radio-card ${checkoutState.deliveryMethod === 'pickup' ? 'selected' : ''}">
                  <span class="radio-card-left">
                    <input type="radio" name="deliveryMethod" value="pickup" ${checkoutState.deliveryMethod === 'pickup' ? 'checked' : ''} />
                    <span>
                      <strong>Flagship Salon Pickup (14 Rue Charlot)</strong>
                      <span class="product-fabric" style="display: block;">Ready within 4 hours · Complimentary tailoring check</span>
                    </span>
                  </span>
                  <strong>FREE</strong>
                </label>
              </div>
            </div>

            <div class="card-panel">
              <h2 class="product-title" style="font-size: 1.5rem; margin-bottom: 1rem;">3. Simulated Payment Method</h2>
              <div class="radio-cards">
                <label class="radio-card ${checkoutState.paymentMethod === 'Demo Card Sandbox' ? 'selected' : ''}">
                  <span class="radio-card-left">
                    <input type="radio" name="paymentMethod" value="Demo Card Sandbox" ${checkoutState.paymentMethod === 'Demo Card Sandbox' ? 'checked' : ''} />
                    <span>
                      <strong>Simulated Card Authorization (Sandbox)</strong>
                      <span class="product-fabric" style="display: block;">Mimics Stripe/Adyen test token without collecting card numbers</span>
                    </span>
                  </span>
                  <span class="status-badge">Sandbox</span>
                </label>

                <label class="radio-card ${checkoutState.paymentMethod === 'Demo Express Pay' ? 'selected' : ''}">
                  <span class="radio-card-left">
                    <input type="radio" name="paymentMethod" value="Demo Express Pay" ${checkoutState.paymentMethod === 'Demo Express Pay' ? 'checked' : ''} />
                    <span>
                      <strong>Simulated One-Click Wallet</strong>
                      <span class="product-fabric" style="display: block;">Demo instant approval workflow</span>
                    </span>
                  </span>
                  <span class="status-badge">Sandbox</span>
                </label>

                <label class="radio-card ${checkoutState.paymentMethod === 'Cash on Delivery' ? 'selected' : ''}">
                  <span class="radio-card-left">
                    <input type="radio" name="paymentMethod" value="Cash on Delivery" ${checkoutState.paymentMethod === 'Cash on Delivery' ? 'checked' : ''} />
                    <span>
                      <strong>Pay on Delivery / Boutique Collection</strong>
                      <span class="product-fabric" style="display: block;">Settle upon courier arrival or showroom pickup</span>
                    </span>
                  </span>
                  <span class="status-badge">Demo</span>
                </label>
              </div>
            </div>
          </div>

          <aside class="card-panel" style="position: sticky; top: 5.5rem;">
            <h2 class="product-title" style="font-size: 1.5rem; margin-bottom: 1rem;">Order Summary (${totals.count})</h2>
            <div style="display: grid; gap: 0.85rem; max-height: 320px; overflow-y: auto; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle); margin-bottom: 1rem;">
              ${totals.items
                .map(
                  (item) => `
                <div style="display: grid; grid-template-columns: 3.5rem 1fr auto; gap: 0.75rem; align-items: center;">
                  <img src="${esc(item.product.image)}" alt="${esc(item.product.title)}" style="width: 3.5rem; height: 3.5rem; object-fit: cover; border-radius: 2px;" />
                  <div>
                    <div style="font-size: 0.88rem; font-weight: 600;">${esc(item.product.title)}</div>
                    <div class="product-fabric">${esc(item.color)} · ${esc(item.size)} · Qty ${item.qty}</div>
                  </div>
                  <strong>${Store.formatPrice(item.lineTotal)}</strong>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="summary-row"><span>Subtotal</span><span>${Store.formatPrice(totals.subtotal)}</span></div>
            ${
              totals.discount > 0
                ? `<div class="summary-row" style="color: var(--accent);"><span>Promo (${esc(totals.promo.code)})</span><span>-${Store.formatPrice(totals.discount)}</span></div>`
                : ''
            }
            <div class="summary-row"><span>Shipping</span><span>${totals.shipping === 0 ? 'FREE' : Store.formatPrice(totals.shipping)}</span></div>
            <div class="summary-row total"><span>Order Total</span><span>${Store.formatPrice(totals.total)}</span></div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1.25rem;">
              Confirm Simulated Order (${Store.formatPrice(totals.total)})
            </button>
            <a href="#catalog" class="btn btn-outline" style="width: 100%; margin-top: 0.65rem;">
              Back to Shopping
            </a>
          </aside>
        </form>
      </section>
    `;
  }

  function renderAccount(accountState) {
    const customer = Store.getCurrentCustomer();
    const esc = Store.escapeHTML;

    if (!customer) {
      return `
        <section class="catalog-header">
          <div class="container">
            <div class="breadcrumb"><a href="#home">Home</a> / <span>Account</span></div>
            <span class="eyebrow">Client Portal</span>
            <h1 class="section-title">Sign In or Register</h1>
          </div>
        </section>

        <section class="page-section container">
          <div style="max-width: 560px; margin: 0 auto;">
            <div class="demo-notice">
              <strong>Demo Client Authentication:</strong> Accounts and sessions are persisted locally in your browser (<code>localStorage</code>) for demonstration. Production deployment requires server-side authentication &amp; encrypted password hashing.
              <div style="margin-top: 0.6rem;">
                <button type="button" class="btn btn-outline btn-sm" id="fill-demo-customer-btn">
                  Sign In as Demo Client (Camille Laurent)
                </button>
              </div>
            </div>

            <div class="card-panel">
              <div class="account-tabs">
                <button type="button" class="filter-pill ${accountState.authMode === 'login' ? 'active' : ''}" data-auth-mode="login">Sign In</button>
                <button type="button" class="filter-pill ${accountState.authMode === 'register' ? 'active' : ''}" data-auth-mode="register">Create Account</button>
              </div>

              ${
                accountState.authMode === 'login'
                  ? `
                <form id="customer-login-form" class="form-grid" style="grid-template-columns: 1fr;">
                  <div class="form-field">
                    <label for="login-email">Email</label>
                    <input id="login-email" type="email" required placeholder="camille.laurent@example.com" />
                  </div>
                  <div class="form-field">
                    <label for="login-password">Password</label>
                    <input id="login-password" type="password" required placeholder="DemoUser2026!" />
                  </div>
                  <p class="field-error" id="auth-error-msg"></p>
                  <button type="submit" class="btn btn-primary">Sign In</button>
                </form>
              `
                  : `
                <form id="customer-register-form" class="form-grid">
                  <div class="form-field full">
                    <label for="reg-name">Full Name</label>
                    <input id="reg-name" type="text" required placeholder="Alex Morgan" />
                  </div>
                  <div class="form-field">
                    <label for="reg-email">Email</label>
                    <input id="reg-email" type="email" required placeholder="alex@example.com" />
                  </div>
                  <div class="form-field">
                    <label for="reg-phone">Phone</label>
                    <input id="reg-phone" type="tel" placeholder="+1 (555) 010-2030" />
                  </div>
                  <div class="form-field full">
                    <label for="reg-password">Password (min 6 chars)</label>
                    <input id="reg-password" type="password" required minlength="6" placeholder="Create password" />
                  </div>
                  <p class="field-error full" id="auth-error-msg"></p>
                  <button type="submit" class="btn btn-primary full">Create Demo Account</button>
                </form>
              `
              }
            </div>
          </div>
        </section>
      `;
    }

    const orders = Store.getOrders().filter(
      (o) => o.customerId === customer.id || o.customerEmail.toLowerCase() === customer.email.toLowerCase()
    );
    const wishlistProducts = Store.getWishlist()
      .map((id) => Store.getProductById(id))
      .filter(Boolean);

    return `
      <section class="catalog-header">
        <div class="container">
          <div class="breadcrumb"><a href="#home">Home</a> / <span>My Account</span></div>
          <div class="section-header-row" style="margin-bottom: 0;">
            <div>
              <span class="eyebrow">Demo Client Session</span>
              <h1 class="section-title">Welcome, ${esc(customer.name)}</h1>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="customer-logout-btn">Sign Out</button>
          </div>
        </div>
      </section>

      <section class="page-section container">
        <div class="account-tabs">
          <button type="button" class="filter-pill ${accountState.tab === 'profile' ? 'active' : ''}" data-acc-tab="profile">Profile</button>
          <button type="button" class="filter-pill ${accountState.tab === 'orders' ? 'active' : ''}" data-acc-tab="orders">Order History (${orders.length})</button>
          <button type="button" class="filter-pill ${accountState.tab === 'addresses' ? 'active' : ''}" data-acc-tab="addresses">Saved Addresses (${(customer.addresses || []).length})</button>
          <button type="button" class="filter-pill ${accountState.tab === 'wishlist' ? 'active' : ''}" data-acc-tab="wishlist">Wishlist (${wishlistProducts.length})</button>
        </div>

        ${
          accountState.tab === 'profile'
            ? `
          <div class="card-panel" style="max-width: 640px;">
            <h2 class="product-title" style="font-size: 1.5rem; margin-bottom: 1rem;">Profile Details</h2>
            <form id="profile-update-form" class="form-grid">
              <div class="form-field full">
                <label for="prof-name">Full Name</label>
                <input id="prof-name" type="text" required value="${esc(customer.name)}" />
              </div>
              <div class="form-field">
                <label for="prof-email">Email</label>
                <input id="prof-email" type="email" disabled value="${esc(customer.email)}" />
              </div>
              <div class="form-field">
                <label for="prof-phone">Phone</label>
                <input id="prof-phone" type="tel" value="${esc(customer.phone || '')}" />
              </div>
              <div class="form-field full">
                <button type="submit" class="btn btn-primary">Save Profile</button>
              </div>
            </form>
          </div>
        `
            : ''
        }

        ${
          accountState.tab === 'orders'
            ? `
          <div class="card-panel">
            <h2 class="product-title" style="font-size: 1.5rem; margin-bottom: 1rem;">Order History</h2>
            ${
              orders.length === 0
                ? `<p class="product-fabric">No orders placed yet. <a href="#catalog" class="qv-details-link">Explore the catalog →</a></p>`
                : `
              <div class="data-table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Date</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${orders
                      .map(
                        (o) => `
                      <tr>
                        <td><strong>${esc(o.id)}</strong></td>
                        <td>${new Date(o.createdAt).toLocaleDateString()}</td>
                        <td>${o.items.map((i) => `${esc(i.title)} ×${i.qty}`).join(', ')}</td>
                        <td><strong>${Store.formatPrice(o.total)}</strong></td>
                        <td><span class="status-badge ${o.status.toLowerCase()}">${esc(o.status)}</span></td>
                      </tr>
                    `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            `
            }
          </div>
        `
            : ''
        }

        ${
          accountState.tab === 'addresses'
            ? `
          <div class="checkout-grid">
            <div class="card-panel">
              <h2 class="product-title" style="font-size: 1.5rem; margin-bottom: 1rem;">Saved Addresses</h2>
              ${
                (customer.addresses || []).length === 0
                  ? `<p class="product-fabric">No addresses saved yet.</p>`
                  : `<div style="display: grid; gap: 0.85rem;">
                      ${customer.addresses
                        .map(
                          (addr) => `
                        <div style="padding: 1rem; border: 1px solid var(--border-subtle); border-radius: 4px; display: flex; justify-content: space-between; gap: 1rem; align-items: start;">
                          <div>
                            <strong>${esc(addr.label)} ${addr.isDefault ? '· Default' : ''}</strong>
                            <p class="product-fabric" style="margin-top: 0.25rem;">
                              ${esc(addr.street)}<br/>${esc(addr.city)}, ${esc(addr.state)} ${esc(addr.zip)}<br/>${esc(addr.country)}
                            </p>
                          </div>
                          <div style="display: flex; gap: 0.4rem;">
                            ${!addr.isDefault ? `<button type="button" class="btn btn-outline btn-sm" data-addr-default="${esc(addr.id)}">Set Default</button>` : ''}
                            <button type="button" class="btn-ghost" data-addr-del="${esc(addr.id)}">Delete</button>
                          </div>
                        </div>
                      `
                        )
                        .join('')}
                    </div>`
              }
            </div>

            <form id="add-address-form" class="card-panel">
              <h2 class="product-title" style="font-size: 1.4rem; margin-bottom: 1rem;">Add New Address</h2>
              <div class="form-grid">
                <div class="form-field full"><label for="addr-label">Label</label><input id="addr-label" required placeholder="Home / Office" /></div>
                <div class="form-field full"><label for="addr-street">Street</label><input id="addr-street" required placeholder="120 Greene Street" /></div>
                <div class="form-field"><label for="addr-city">City</label><input id="addr-city" required placeholder="New York" /></div>
                <div class="form-field"><label for="addr-state">State</label><input id="addr-state" required placeholder="NY" /></div>
                <div class="form-field"><label for="addr-zip">Postal Code</label><input id="addr-zip" required placeholder="10012" /></div>
                <div class="form-field"><label for="addr-country">Country</label><input id="addr-country" required value="United States" /></div>
                <div class="form-field full"><button type="submit" class="btn btn-primary">Save Address</button></div>
              </div>
            </form>
          </div>
        `
            : ''
        }

        ${
          accountState.tab === 'wishlist'
            ? `
          <div>
            ${
              wishlistProducts.length === 0
                ? `<div class="empty-state"><h2 class="section-title" style="font-size: 1.8rem;">Your wishlist is empty</h2><a href="#catalog" class="btn btn-primary" style="margin-top: 1rem;">Discover Collection</a></div>`
                : `<div class="product-grid">${wishlistProducts.map(renderProductCard).join('')}</div>`
            }
          </div>
        `
            : ''
        }
      </section>
    `;
  }

  function renderAbout() {
    return `
      <section class="catalog-header">
        <div class="container">
          <div class="breadcrumb"><a href="#home">Home</a> / <span>About Us</span></div>
          <span class="eyebrow">Our House</span>
          <h1 class="section-title">About Atelier Solène</h1>
        </div>
      </section>
      <section class="page-section container">
        <div class="lookbook-grid">
          <div class="lookbook-visual">
            <img src="Fashion_Product_Pack/womens_casual_outfit.jpg" alt="Atelier Solène linen and denim tailoring" />
          </div>
          <div class="prose-card" style="padding: 2rem;">
            <span class="eyebrow">Craft &amp; Transparency</span>
            <h2>Designed for everyday longevity</h2>
            <p>
              Founded in Le Marais, Atelier Solène brings considered tailoring, natural fabrics, and thoughtful proportions to women’s, men’s, and children’s wardrobes without traditional luxury markups.
            </p>
            <p>
              Every garment in our 20-piece collection is produced in small batches with European and Mediterranean partner mills specializing in organic cotton, European flax linen, brushed suede, and satin-finish cupro.
            </p>
            <h2>Our Three Commitments</h2>
            <ul>
              <li>• <strong>Honest Pricing:</strong> Mid-range retail pricing ($16–$84) with transparent cost structures.</li>
              <li>• <strong>Plastic-Free Dispatch:</strong> Reusable linen and FSC-certified kraft garment mailers.</li>
              <li>• <strong>Built to Last:</strong> Reinforced seams, natural horn/corozo buttons, and timeless palettes.</li>
            </ul>
            <a href="#catalog" class="btn btn-primary" style="margin-top: 1rem;">Shop the Collection</a>
          </div>
        </div>
      </section>
    `;
  }

  function renderContact() {
    return `
      <section class="catalog-header">
        <div class="container">
          <div class="breadcrumb"><a href="#home">Home</a> / <span>Contact Us</span></div>
          <span class="eyebrow">Client Concierge</span>
          <h1 class="section-title">Get in Touch</h1>
        </div>
      </section>
      <section class="page-section container">
        <div class="boutique-grid">
          <div class="boutique-card">
            <span class="eyebrow">Atelier Support</span>
            <h2 class="section-title" style="font-size: 2rem;">How can we assist?</h2>
            <p class="product-fabric" style="margin-top: 0.75rem;">
              Reach our styling and order care team Monday through Saturday, 09:00 – 19:00.
            </p>
            <div class="boutique-details-list">
              <div class="boutique-detail"><strong>Email</strong><span>concierge@ateliersolene.example</span></div>
              <div class="boutique-detail"><strong>Telephone</strong><span>+1 (212) 555-0180</span></div>
              <div class="boutique-detail"><strong>Paris Salon</strong><span>14 Rue Charlot, 75003 Paris, France</span></div>
            </div>
          </div>

          <form id="contact-page-form" class="card-panel">
            <h2 class="product-title" style="font-size: 1.5rem;">Send a Message</h2>
            <div class="form-grid" style="margin-top: 1rem;">
              <div class="form-field">
                <label for="ct-name">Name *</label>
                <input id="ct-name" required placeholder="Your name" />
              </div>
              <div class="form-field">
                <label for="ct-email">Email *</label>
                <input id="ct-email" type="email" required placeholder="you@example.com" />
              </div>
              <div class="form-field full">
                <label for="ct-topic">Topic</label>
                <select id="ct-topic">
                  <option value="Order Inquiry">Order &amp; Shipping Inquiry</option>
                  <option value="Sizing Advice">Sizing &amp; Fit Advice</option>
                  <option value="Returns">Returns &amp; Exchanges</option>
                  <option value="Press">Press &amp; Wholesale</option>
                </select>
              </div>
              <div class="form-field full">
                <label for="ct-message">Message *</label>
                <textarea id="ct-message" rows="4" required placeholder="Write your question or order number..."></textarea>
              </div>
            </div>
            <button type="submit" class="btn btn-primary" style="margin-top: 1.15rem; width: 100%;">Send Message</button>
          </form>
        </div>
      </section>
    `;
  }

  function renderFaq() {
    const esc = Store.escapeHTML;
    return `
      <section class="catalog-header">
        <div class="container">
          <div class="breadcrumb"><a href="#home">Home</a> / <span>FAQ</span></div>
          <span class="eyebrow">Help Center</span>
          <h1 class="section-title">Frequently Asked Questions</h1>
        </div>
      </section>
      <section class="page-section container">
        <div class="faq-list">
          ${Seed.FAQS.map(
            (item, idx) => `
            <div class="faq-item ${idx === 0 ? 'open' : ''}">
              <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                <span>${esc(item.q)}</span>
                <span>${idx === 0 ? '−' : '+'}</span>
              </button>
              <div class="faq-body">${esc(item.a)}</div>
            </div>
          `
          ).join('')}
        </div>
      </section>
    `;
  }

  function renderPolicyPage(type) {
    const policies = {
      shipping: {
        eyebrow: 'Delivery & Exchanges',
        title: 'Shipping & Returns Policy',
        html: `
          <h2>Shipping Rates &amp; Delivery Windows</h2>
          <p><strong>Standard Tracked Courier:</strong> $8.00 flat rate (Complimentary on orders $75.00 and above). Estimated delivery within 3–5 business days.</p>
          <p><strong>Express Next-Day Air:</strong> $18.00 flat rate. Orders placed before 14:00 ship same business day for 1–2 business day arrival.</p>
          <p><strong>Boutique Pickup:</strong> Complimentary pickup at 14 Rue Charlot, Paris within 4 business hours.</p>
          <h2>30-Day Returns &amp; Exchanges</h2>
          <p>Items may be returned or exchanged within 30 days of delivery provided garments remain unworn, unwashed, and with original tags intact. Size exchanges ship free of charge.</p>
        `
      },
      privacy: {
        eyebrow: 'Data Protection',
        title: 'Privacy Policy',
        html: `
          <h2>Demonstration Storage Notice</h2>
          <p>This e-commerce storefront is a client demonstration platform. Shopping bag contents, wishlists, demo accounts, and simulated orders are stored strictly in your browser’s <code>localStorage</code> and are never transmitted to third-party servers.</p>
          <h2>No Payment Card Collection</h2>
          <p>Our checkout uses a simulated payment sandbox and never requests, processes, or stores real payment card numbers, CVVs, or banking credentials.</p>
          <h2>Production Deployment</h2>
          <p>Before going live with real customer traffic, connect a production backend, HTTPS database, and PCI-compliant payment gateway (e.g. Stripe Checkout) as outlined in the project README.</p>
        `
      },
      terms: {
        eyebrow: 'Legal Notice',
        title: 'Terms & Conditions',
        html: `
          <h2>1. Scope of Storefront</h2>
          <p>Atelier Solène is presented as an interactive e-commerce demonstration storefront. Prices are displayed in US Dollars (USD) and inventory levels reflect live demo stock managed through the Admin Dashboard.</p>
          <h2>2. Pricing &amp; Promotions</h2>
          <p>Promotional codes (such as <code>SOLENE10</code> and <code>WINTER20</code>) apply at checkout according to active rules configured in the Admin Dashboard.</p>
          <h2>3. Intellectual Property</h2>
          <p>All product photography, editorial copy, and interface design elements belong to the client’s project deliverables.</p>
        `
      }
    };

    const doc = policies[type] || policies.shipping;
    return `
      <section class="catalog-header">
        <div class="container">
          <div class="breadcrumb"><a href="#home">Home</a> / <span>${doc.title}</span></div>
          <span class="eyebrow">${doc.eyebrow}</span>
          <h1 class="section-title">${doc.title}</h1>
        </div>
      </section>
      <section class="page-section container">
        <article class="prose-card">${doc.html}</article>
      </section>
    `;
  }

  global.SolenePages = {
    renderHome,
    renderCatalog,
    renderProductDetails,
    renderCheckout,
    renderAccount,
    renderAbout,
    renderContact,
    renderFaq,
    renderPolicyPage
  };
})(window);
