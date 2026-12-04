# Atelier Solène — Contemporary Fashion E-Commerce Platform

An upgraded, client-ready fashion e-commerce storefront and administration portal built directly on the existing **Atelier Solène** HTML/CSS/Vanilla JavaScript architecture, integrating all **20 original studio product images** from `Fashion_Product_Pack/`.

---

## Quick Start & Setup

No build step or package manager is required. You can run the store using any static file server (recommended) or open `index.html` directly in a modern browser.

### Option 1: Run via Local Static Server (Recommended)
From the `fashion-boutique/` folder:

```bash
# Using Python 3
python -m http.server 8080

# OR using Node.js
npx serve -l 8080 .
```

Then visit:
- **Storefront:** `http://localhost:8080/index.html`
- **Admin Dashboard:** `http://localhost:8080/admin.html`

### Option 2: Open Directly
Open `index.html` or `admin.html` directly in Chrome, Edge, Firefox, or Safari. Because the application uses classic deferred `<script>` modules and `localStorage` without `fetch()` calls, all routing, filters, cart persistence, checkout, and admin CRUD work cleanly over both `http://` and `file://`.

---

## Project Structure

```text
fashion-boutique/
├── index.html                  # Main Storefront (Home, Catalog, PDP, Checkout, Account, Info Pages)
├── admin.html                  # Separate Admin Dashboard Application
├── styles.css                  # Responsive Editorial Storefront Stylesheet
├── admin.css                   # Admin Dashboard Stylesheet
├── app.js                      # Storefront Router, Drawers, Quick View & Interactive Handlers
├── js/
│   ├── catalog-data.js         # Seed Data: All 20 Product Records, Lookbooks, Demo Reviews & Orders
│   ├── store.js                # Shared Persistent State Layer (localStorage) for Store & Admin
│   ├── pages.js                # Modular View Renderers (Home, Catalog, PDP, Checkout, Account, Policies)
│   └── admin.js                # Admin Dashboard Controller, SVG Analytics Charts & CRUD
├── Fashion_Product_Pack/       # Original 20 Studio Clothing & Accessory Photographs (Preserved)
├── assets/                     # Original Brand SVG Assets (Preserved)
├── .env.example                # Environment Variables Template for Future Backend Integration
└── README.md                   # Documentation
```

---

## Demo Credentials

### Customer Account (`index.html#account`)
- **Email:** `camille.laurent@example.com`
- **Password:** `DemoUser2026!`
- *(Or click **"Sign In as Demo Client"** on the Account page, or register a new demo account.)*

### Admin Dashboard (`admin.html`)
- **Email:** `admin@ateliersolene.com`
- **Password:** `AdminSolene2026!`
- *(Or click **"One-Click Demo Sign In"** on `admin.html`.)*

### Active Promo Codes
- `SOLENE10` — 10% off order
- `WINTER20` — 20% off order
- `FREESHIP` — Free standard shipping *(paused by default; can be activated in Admin)*

---

## 20-Product Catalog Mapping (`Fashion_Product_Pack/`)

| SKU | Product Name | Category | Price (USD) | Image File |
|---|---|---|---|---|
| `AS-W03` | Emerald Satin Midi Wrap Dress | Women | $62 *(was $76)* | `Fashion_Product_Pack/womens_elegant_dress.jpg` |
| `AS-W01` | Ivory Silk-Satin Pleated Blouse | Women | $38 | `Fashion_Product_Pack/womens_blouse.jpg` |
| `AS-W02` | Linen Blazer & Denim Capsule Edit | Women | $84 *(was $98)* | `Fashion_Product_Pack/womens_casual_outfit.jpg` |
| `AS-W04` | Burgundy Suede Pointed Pumps | Women | $58 | `Fashion_Product_Pack/womens_high_heels.jpg` |
| `AS-W05` | High-Rise Wide-Leg Vintage Jeans | Women | $46 | `Fashion_Product_Pack/womens_jeans.jpg` |
| `AS-W06` | Champagne Knife-Pleated Midi Skirt | Women | $42 *(was $52)* | `Fashion_Product_Pack/womens_skirt.jpg` |
| `AS-M04` | Tobacco Suede Bomber Jacket | Men | $82 *(was $98)* | `Fashion_Product_Pack/mens_jacket.jpg` |
| `AS-M01` | Marais Weekend Knit & Denim Set | Men | $78 *(was $95)* | `Fashion_Product_Pack/mens_casual_outfit.jpg` |
| `AS-M02` | Sage Brushed Oxford Shirt | Men | $36 | `Fashion_Product_Pack/mens_casual_shirt.jpg` |
| `AS-M03` | Charcoal Tailored Dress Trousers | Men | $48 | `Fashion_Product_Pack/mens_formal_trousers.jpg` |
| `AS-M05` | Indigo Selvedge Straight Jeans | Men | $45 | `Fashion_Product_Pack/mens_jeans.jpg` |
| `AS-M06` | Midnight Piqué Tailored Polo | Men | $32 | `Fashion_Product_Pack/mens_polo_shirt.jpg` |
| `AS-M07` | Ivory Calfskin Court Sneakers | Men | $64 | `Fashion_Product_Pack/mens_sneakers.jpg` |
| `AS-K01` | Smocked Chambray Flutter Dress | Children | $28 *(was $34)* | `Fashion_Product_Pack/kids_dress.jpg` |
| `AS-K02` | Ochre Quilted Puffer Jacket | Children | $34 | `Fashion_Product_Pack/kids_jacket.jpg` |
| `AS-K03` | Sand Twill Drawstring Shorts | Children | $19 | `Fashion_Product_Pack/kids_shorts.jpg` |
| `AS-K04` | Navy Suede Double-Strap Sneakers | Children | $32 *(was $38)* | `Fashion_Product_Pack/kids_sneakers.jpg` |
| `AS-K05` | Olive Utility Cargo Joggers | Children | $26 | `Fashion_Product_Pack/kids_trousers.jpg` |
| `AS-K06` | Terracotta Organic Crewneck Tee | Children | $16 | `Fashion_Product_Pack/kids_tshirt.jpg` |
| `AS-A01` | Cognac Pebbled Leather Tote | Accessories | $44 *(was $54)* | `Fashion_Product_Pack/womens_handbag.jpg` |

---

## Implemented Features

- **Storefront Homepage:** Promotional bar, sticky header with live Search, Account, Wishlist, and Bag counters, Editorial Hero Mosaic, Brand Values Strip, Featured Categories, Best-Selling Products, Promotional Banner, New Arrivals, Interactive 3-Look Seasonal Lookbook, Sample Customer Testimonials (labeled Demo Data), Flagship Appointment Form, and Newsletter Subscription.
- **Full Product Catalog (`#catalog`):** Displays all 20 unique products with Department (`Women`, `Men`, `Children`, `Accessories`), Price Range, Size, Color, and Availability (`In Stock`, `On Sale`) filters, plus Sorting (`Featured`, `Price: Low to High`, `Price: High to Low`, `Newest Arrivals`, `Best Sellers`) and Quick View modal.
- **Product Details Page (`#product/<id>`):** Full gallery view, SKU, stock badge, discount pricing, color & size selectors, quantity stepper, Add to Bag, Wishlist toggle, material/fit/care/shipping specifications, and 4 Related Products.
- **Persistent Shopping Bag & Wishlist Drawers:** Slide-over cart with live free-shipping meter ($75+), quantity steppers, stock enforcement, promo code validation, and `localStorage` persistence across refreshes.
- **Sandbox Checkout (`#checkout`):** Multi-section form with inline field validation, delivery tier selection (`Standard $8 / Free $75+`, `Express $18`, `Salon Pickup Free`), clearly labeled simulated payment sandbox (no real card collection), stock deduction, and order confirmation saved to order history.
- **Customer Account (`#account`):** Clearly labeled demo authentication with Sign In, Registration, Profile editing, Order History, Saved Addresses, and Wishlist management.
- **Informational & Policy Pages:** About Us (`#about`), Contact Us (`#contact`), Interactive FAQ (`#faq`), Shipping & Returns (`#shipping`), Privacy Policy (`#privacy`), and Terms & Conditions (`#terms`).
- **Admin Dashboard (`admin.html`):** Sales & Revenue KPIs, custom SVG Revenue & Category Share charts, Add/Edit/Delete Product CRUD, inline Stock adjustment, Order status updates, Customer spend directory, and Promo code management — synchronized in real time with the storefront via `localStorage`.

---

## External Services Required for Production

This project delivers a complete interactive frontend & local persistence layer. Before accepting live real-world payments and customer traffic, configure the environment variables in `.env.example` and connect:

1. **Payment Processing:** Stripe Checkout / PaymentIntents (or PayPal Commerce) via a secure backend endpoint (never process real cards client-side).
2. **Backend API & Database:** Node.js/Express, Next.js API routes, or Supabase/PostgreSQL to replace `localStorage` persistence with authoritative server-side inventory and orders.
3. **Production Authentication:** Server-side password hashing (Argon2/bcrypt), HTTP-only cookies or OAuth/JWT verification for customer and admin logins.
4. **Transactional Email:** SMTP / Resend / SendGrid for order confirmations, appointment requests, and newsletter opt-ins.
5. **Image Hosting / Upload Storage:** S3, Cloudflare R2, or Cloudinary if admins upload new product photos from outside the repository.
