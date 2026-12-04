/* ==========================================================================
   ATELIER SOLÈNE — Canonical Seed Data (20 Real Products + Demo Entities)
   All 20 images from Fashion_Product_Pack/ are uniquely mapped 1:1.
   ========================================================================== */

window.SOLENE_SEED = {
  CURRENCY: '$',
  STANDARD_SHIPPING: 8,
  EXPRESS_SHIPPING: 18,
  FREE_SHIPPING_THRESHOLD: 75,

  PRODUCTS: [
    // --- WOMEN (6) ---
    {
      id: 'AS-W03',
      slug: 'emerald-satin-midi-wrap-dress',
      title: 'Emerald Satin Midi Wrap Dress',
      category: 'Women',
      subcategory: 'Dresses',
      price: 62,
      compareAtPrice: 76,
      badge: 'Best Seller',
      isBestSeller: true,
      isNewArrival: false,
      rating: 4.9,
      reviewCount: 42,
      stock: 12,
      image: 'Fashion_Product_Pack/womens_elegant_dress.jpg',
      fabric: '100% Recycled Mulberry-Finish Satin',
      fit: 'Tailored wrap silhouette with adjustable self-tie waist belt',
      care: 'Dry clean or gentle cold hand wash; steam on low heat',
      origin: 'Crafted in Portugal',
      description:
        'Cut with a fluid wrap front and softly blousoned sleeves, this emerald satin midi dress catches light effortlessly from cocktail hour to evening dinners. Finished with buttoned cuffs and an internal anchor tie.',
      colors: [
        { name: 'Emerald', hex: '#1E5B43' },
        { name: 'Burgundy', hex: '#5D1E2B' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      createdAt: '2026-10-15'
    },
    {
      id: 'AS-W01',
      slug: 'ivory-silk-satin-pleated-blouse',
      title: 'Ivory Silk-Satin Pleated Blouse',
      category: 'Women',
      subcategory: 'Tops',
      price: 38,
      compareAtPrice: null,
      badge: 'New Arrival',
      isBestSeller: true,
      isNewArrival: true,
      rating: 4.8,
      reviewCount: 29,
      stock: 20,
      image: 'Fashion_Product_Pack/womens_blouse.jpg',
      fabric: '100% Cupro Silk-Touch Satin',
      fit: 'Relaxed tailored drape with shoulder pleat detailing',
      care: 'Machine wash cold in mesh bag, hang to dry',
      origin: 'Crafted in Italy',
      description:
        'A luminous pearl-ivory button-down blouse featuring delicate front shoulder pleats, tonal mother-of-pearl buttons, and structured French cuffs designed for seamless desk-to-evening layering.',
      colors: [
        { name: 'Pearl Ivory', hex: '#F3EEE3' },
        { name: 'Champagne', hex: '#D8C7AE' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      createdAt: '2026-11-20'
    },
    {
      id: 'AS-W02',
      slug: 'linen-blazer-denim-capsule-edit',
      title: 'Linen Blazer & Denim Capsule Edit',
      category: 'Women',
      subcategory: 'Sets',
      price: 84,
      compareAtPrice: 98,
      badge: 'Capsule Set',
      isBestSeller: false,
      isNewArrival: true,
      rating: 4.9,
      reviewCount: 19,
      stock: 8,
      image: 'Fashion_Product_Pack/womens_casual_outfit.jpg',
      fabric: 'European Flax Linen Blazer · Organic Cotton Denim',
      fit: 'Single-breasted relaxed blazer paired with straight-cut denim',
      care: 'Dry clean blazer; machine wash denim cold inside out',
      origin: 'Designed in Paris',
      description:
        'Our signature warm-weather effortless uniform: a breathable oatmeal linen blazer styled with a ribbed organic cotton tank and mid-wash cropped straight denim for polished everyday dressing.',
      colors: [
        { name: 'Oatmeal', hex: '#D5C9B6' },
        { name: 'Warm Sand', hex: '#BFA782' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      createdAt: '2026-11-26'
    },
    {
      id: 'AS-W04',
      slug: 'burgundy-suede-pointed-pumps',
      title: 'Burgundy Suede Pointed Pumps',
      category: 'Women',
      subcategory: 'Shoes',
      price: 58,
      compareAtPrice: null,
      badge: 'Evening Edit',
      isBestSeller: true,
      isNewArrival: false,
      rating: 4.7,
      reviewCount: 31,
      stock: 13,
      image: 'Fashion_Product_Pack/womens_high_heels.jpg',
      fabric: 'Italian Kid Suede Upper · Cushioned Leather Footbed',
      fit: 'True to size · 85mm sculpted stiletto heel',
      care: 'Brush gently with suede brush; protect with water-repellent spray',
      origin: 'Crafted in Spain',
      description:
        'Velvety deep burgundy suede shapes a sharp pointed-toe court pump lined in supple tan leather with contoured arch cushioning for poised comfort all evening.',
      colors: [
        { name: 'Burgundy', hex: '#5D1E2B' },
        { name: 'Black', hex: '#1C1917' }
      ],
      sizes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10'],
      createdAt: '2026-10-08'
    },
    {
      id: 'AS-W05',
      slug: 'high-rise-wide-leg-vintage-jeans',
      title: 'High-Rise Wide-Leg Vintage Jeans',
      category: 'Women',
      subcategory: 'Jeans',
      price: 46,
      compareAtPrice: null,
      badge: 'Core Denim',
      isBestSeller: false,
      isNewArrival: true,
      rating: 4.8,
      reviewCount: 37,
      stock: 21,
      image: 'Fashion_Product_Pack/womens_jeans.jpg',
      fabric: '99% Organic Cotton Denim, 1% Elastane · 12.5 oz',
      fit: 'High waist with full-length wide straight leg',
      care: 'Machine wash cold, line dry to preserve wash',
      origin: 'Crafted in Turkey',
      description:
        'Engineered with vintage-inspired fading and a flattering high rise, these wide-leg mid-wash jeans drape cleanly over heels or sneakers with classic five-pocket hardware.',
      colors: [
        { name: 'Mid Wash', hex: '#5579A1' },
        { name: 'Raw Indigo', hex: '#263B59' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      createdAt: '2026-11-18'
    },
    {
      id: 'AS-W06',
      slug: 'champagne-knife-pleated-midi-skirt',
      title: 'Champagne Knife-Pleated Midi Skirt',
      category: 'Women',
      subcategory: 'Skirts',
      price: 42,
      compareAtPrice: 52,
      badge: '-19% Off',
      isBestSeller: false,
      isNewArrival: false,
      rating: 4.8,
      reviewCount: 22,
      stock: 17,
      image: 'Fashion_Product_Pack/womens_skirt.jpg',
      fabric: '72% Cotton Twill, 28% Lyocell Blend',
      fit: 'High fitted waistband with crisp A-line knife pleats',
      care: 'Machine wash gentle cold; press pleats lightly',
      origin: 'Crafted in Portugal',
      description:
        'Architectural stitched-down knife pleats hold their crisp sculptural movement from waist to mid-calf. Designed in a refined champagne-taupe hue with concealed back zip.',
      colors: [
        { name: 'Champagne', hex: '#B5A287' },
        { name: 'Charcoal', hex: '#3B3D40' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      createdAt: '2026-09-28'
    },

    // --- MEN (7) ---
    {
      id: 'AS-M04',
      slug: 'tobacco-suede-bomber-jacket',
      title: 'Tobacco Suede Bomber Jacket',
      category: 'Men',
      subcategory: 'Jackets',
      price: 82,
      compareAtPrice: 98,
      badge: 'Signature',
      isBestSeller: true,
      isNewArrival: true,
      rating: 4.9,
      reviewCount: 54,
      stock: 11,
      image: 'Fashion_Product_Pack/mens_jacket.jpg',
      fabric: 'Supple Brushed Goat-Suede Finish · Satin Twill Lining',
      fit: 'Modern regular fit with ribbed collar, cuffs, and waistband',
      care: 'Specialist leather/suede dry clean only',
      origin: 'Crafted in Italy',
      description:
        'A timeless menswear icon rendered in rich tobacco suede. Features a heavy brushed-metal zip closure, tonal ribbed trim, and angled welt pockets lined in soft cotton.',
      colors: [
        { name: 'Cognac', hex: '#A97142' },
        { name: 'Espresso', hex: '#382A23' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      createdAt: '2026-11-24'
    },
    {
      id: 'AS-M01',
      slug: 'marais-weekend-knit-denim-set',
      title: 'Marais Weekend Knit & Denim Set',
      category: 'Men',
      subcategory: 'Sets',
      price: 78,
      compareAtPrice: 95,
      badge: 'Value Edit',
      isBestSeller: false,
      isNewArrival: true,
      rating: 4.8,
      reviewCount: 16,
      stock: 9,
      image: 'Fashion_Product_Pack/mens_casual_outfit.jpg',
      fabric: 'Merino-Cotton Crewneck Knit · Washed Straight Denim',
      fit: 'Relaxed everyday fit',
      care: 'Hand wash knit cold flat dry; machine wash jeans cold',
      origin: 'Designed in Paris',
      description:
        'A curated off-duty menswear ensemble combining our oatmeal textured crewneck pullover with light-wash straight-leg jeans for effortless weekend refinement.',
      colors: [
        { name: 'Oatmeal', hex: '#D8CFC2' },
        { name: 'Midnight Navy', hex: '#212A3E' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      createdAt: '2026-11-22'
    },
    {
      id: 'AS-M02',
      slug: 'sage-brushed-oxford-shirt',
      title: 'Sage Brushed Oxford Shirt',
      category: 'Men',
      subcategory: 'Shirts',
      price: 36,
      compareAtPrice: null,
      badge: 'Essential',
      isBestSeller: true,
      isNewArrival: false,
      rating: 4.7,
      reviewCount: 38,
      stock: 22,
      image: 'Fashion_Product_Pack/mens_casual_shirt.jpg',
      fabric: '100% Organic Brushed Cotton Oxford',
      fit: 'Tailored casual cut with button-down collar',
      care: 'Machine wash cold, tumble dry low, warm iron',
      origin: 'Crafted in Portugal',
      description:
        'Woven from softly peached organic Oxford cotton in muted sage olive, complete with a single chest patch pocket, box pleat back, and matte tortoiseshell buttons.',
      colors: [
        { name: 'Sage Olive', hex: '#646B51' },
        { name: 'Pearl Ivory', hex: '#F3EEE3' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      createdAt: '2026-10-10'
    },
    {
      id: 'AS-M03',
      slug: 'charcoal-tailored-wool-trousers',
      title: 'Charcoal Tailored Dress Trousers',
      category: 'Men',
      subcategory: 'Trousers',
      price: 48,
      compareAtPrice: null,
      badge: 'Tailoring',
      isBestSeller: false,
      isNewArrival: false,
      rating: 4.8,
      reviewCount: 25,
      stock: 15,
      image: 'Fashion_Product_Pack/mens_formal_trousers.jpg',
      fabric: '65% Virgin Wool Blend, 33% Recycled Poly, 2% Elastane',
      fit: 'Mid-rise tailored slim-straight leg with crisp crease',
      care: 'Dry clean recommended',
      origin: 'Crafted in Portugal',
      description:
        'Sharp architectural tailoring meets subtle stretch comfort. Designed with an extended tab waistband, slanted side pockets, and clean pressed leg creases.',
      colors: [
        { name: 'Charcoal', hex: '#3B3D40' },
        { name: 'Midnight Navy', hex: '#212A3E' }
      ],
      sizes: ['30', '32', '34', '36', '38'],
      createdAt: '2026-10-02'
    },
    {
      id: 'AS-M05',
      slug: 'indigo-selvedge-straight-jeans',
      title: 'Indigo Selvedge Straight Jeans',
      category: 'Men',
      subcategory: 'Jeans',
      price: 45,
      compareAtPrice: null,
      badge: 'Selvedge',
      isBestSeller: true,
      isNewArrival: false,
      rating: 4.9,
      reviewCount: 44,
      stock: 25,
      image: 'Fashion_Product_Pack/mens_jeans.jpg',
      fabric: '100% 13oz Japanese-Inspired Selvedge Cotton Denim',
      fit: 'Classic mid-rise straight leg',
      care: 'Wash sparingly cold inside out; hang dry',
      origin: 'Crafted in Turkey',
      description:
        'Dark rinsed indigo denim with authentic subtle whiskering, tobacco topstitching, brushed metal rivets, and clean red-line selvedge turn-up cuffs.',
      colors: [
        { name: 'Raw Indigo', hex: '#263B59' },
        { name: 'Mid Wash', hex: '#5579A1' }
      ],
      sizes: ['30', '32', '34', '36', '38'],
      createdAt: '2026-09-25'
    },
    {
      id: 'AS-M06',
      slug: 'midnight-pique-tailored-polo',
      title: 'Midnight Piqué Tailored Polo',
      category: 'Men',
      subcategory: 'Polos',
      price: 32,
      compareAtPrice: null,
      badge: 'Best Seller',
      isBestSeller: true,
      isNewArrival: false,
      rating: 4.8,
      reviewCount: 47,
      stock: 28,
      image: 'Fashion_Product_Pack/mens_polo_shirt.jpg',
      fabric: '100% Combed Mercerized Cotton Piqué',
      fit: 'Trim tailored silhouette with flat-knit collar',
      care: 'Machine wash cold gentle; reshape while damp',
      origin: 'Crafted in Portugal',
      description:
        'Elevated everyday knitwear in breathable honeycomb piqué cotton. Detailed with a structured collar that holds its shape under blazers and tonal two-button placket.',
      colors: [
        { name: 'Midnight Navy', hex: '#212A3E' },
        { name: 'Sage Olive', hex: '#646B51' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      createdAt: '2026-10-05'
    },
    {
      id: 'AS-M07',
      slug: 'ivory-calfskin-court-sneakers',
      title: 'Ivory Calfskin Court Sneakers',
      category: 'Men',
      subcategory: 'Shoes',
      price: 64,
      compareAtPrice: null,
      badge: 'New Arrival',
      isBestSeller: false,
      isNewArrival: true,
      rating: 4.9,
      reviewCount: 27,
      stock: 14,
      image: 'Fashion_Product_Pack/mens_sneakers.jpg',
      fabric: 'Full-Grain Smooth Leather · Suede Heel Counter',
      fit: 'True to size · Cushioned leather insole',
      care: 'Wipe leather clean with damp cloth; brush suede trim lightly',
      origin: 'Crafted in Portugal',
      description:
        'Minimalist low-profile court trainers crafted from supple ivory calfskin with contrasting pale-stone suede heel tabs and tonal stitched rubber cupsoles.',
      colors: [
        { name: 'Ivory', hex: '#ECE8DF' },
        { name: 'Deep Navy', hex: '#22314A' }
      ],
      sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
      createdAt: '2026-11-28'
    },

    // --- CHILDREN (6) ---
    {
      id: 'AS-K01',
      slug: 'smocked-chambray-flutter-dress',
      title: 'Smocked Chambray Flutter Dress',
      category: 'Children',
      subcategory: 'Dresses',
      price: 28,
      compareAtPrice: 34,
      badge: '-18% Off',
      isBestSeller: true,
      isNewArrival: false,
      rating: 4.9,
      reviewCount: 33,
      stock: 18,
      image: 'Fashion_Product_Pack/kids_dress.jpg',
      fabric: '100% Breathable Cotton-Linen Chambray',
      fit: 'Easy A-line drape with stretchy hand-smocked bodice',
      care: 'Machine wash cold gentle cycle; hang dry',
      origin: 'Crafted in Portugal',
      description:
        'Soft sky-blue chambray meets delicate honeycomb smocking across the chest and airy flutter sleeves. Designed for comfortable all-day play and family gatherings.',
      colors: [
        { name: 'Sky Chambray', hex: '#94B3CE' },
        { name: 'Pearl Ivory', hex: '#F3EEE3' }
      ],
      sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
      createdAt: '2026-10-18'
    },
    {
      id: 'AS-K02',
      slug: 'ochre-quilted-puffer-jacket',
      title: 'Ochre Quilted Puffer Jacket',
      category: 'Children',
      subcategory: 'Jackets',
      price: 34,
      compareAtPrice: null,
      badge: 'Winter Edit',
      isBestSeller: false,
      isNewArrival: true,
      rating: 4.8,
      reviewCount: 21,
      stock: 14,
      image: 'Fashion_Product_Pack/kids_jacket.jpg',
      fabric: 'Water-Resistant Recycled Shell · Feather-Free Warm Fill',
      fit: 'Cozy relaxed fit for easy layering over knits',
      care: 'Machine wash cold; tumble dry low with dryer balls',
      origin: 'Crafted responsibly',
      description:
        'Warm ochre baffle-quilted puffer featuring a protective stand collar, easy-snap storm placket, elasticated storm cuffs, and fleece-lined pockets.',
      colors: [
        { name: 'Warm Ochre', hex: '#BE843B' },
        { name: 'Deep Navy', hex: '#22314A' }
      ],
      sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
      createdAt: '2026-11-19'
    },
    {
      id: 'AS-K03',
      slug: 'sand-twill-drawstring-shorts',
      title: 'Sand Twill Drawstring Shorts',
      category: 'Children',
      subcategory: 'Bottoms',
      price: 19,
      compareAtPrice: null,
      badge: 'Play Essential',
      isBestSeller: false,
      isNewArrival: false,
      rating: 4.7,
      reviewCount: 18,
      stock: 24,
      image: 'Fashion_Product_Pack/kids_shorts.jpg',
      fabric: '100% Peached Organic Cotton Twill',
      fit: 'Pull-on elasticated waistband with functional cotton cord',
      care: 'Machine wash warm, tumble dry low',
      origin: 'Crafted in Portugal',
      description:
        'Durable yet velvety-soft warm sand twill shorts built for sunny days, complete with deep side-entry pockets and a flat-woven ivory drawstring.',
      colors: [
        { name: 'Warm Sand', hex: '#BFA782' },
        { name: 'Moss Olive', hex: '#474F35' }
      ],
      sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
      createdAt: '2026-09-20'
    },
    {
      id: 'AS-K04',
      slug: 'navy-suede-double-strap-sneakers',
      title: 'Navy Suede Double-Strap Sneakers',
      category: 'Children',
      subcategory: 'Shoes',
      price: 32,
      compareAtPrice: 38,
      badge: 'Parent Favorite',
      isBestSeller: true,
      isNewArrival: false,
      rating: 4.9,
      reviewCount: 41,
      stock: 16,
      image: 'Fashion_Product_Pack/kids_sneakers.jpg',
      fabric: 'Heavyweight Navy Canvas · Suede Toe & Strap Trim',
      fit: 'Easy twin hook-and-loop straps for quick on/off',
      care: 'Spot clean with damp cloth; air dry',
      origin: 'Crafted in Spain',
      description:
        'Sturdy deep-navy canvas low-tops reinforced with suede toe caps, contrast white stitching, padded terry collar lining, and flexible non-marking rubber soles.',
      colors: [
        { name: 'Deep Navy', hex: '#22314A' },
        { name: 'Ivory', hex: '#ECE8DF' }
      ],
      sizes: ['US 10K', 'US 11K', 'US 12K', 'US 13K', 'US 1Y', 'US 2Y'],
      createdAt: '2026-10-12'
    },
    {
      id: 'AS-K05',
      slug: 'olive-utility-cargo-joggers',
      title: 'Olive Utility Cargo Joggers',
      category: 'Children',
      subcategory: 'Bottoms',
      price: 26,
      compareAtPrice: null,
      badge: 'New Arrival',
      isBestSeller: false,
      isNewArrival: true,
      rating: 4.8,
      reviewCount: 15,
      stock: 20,
      image: 'Fashion_Product_Pack/kids_trousers.jpg',
      fabric: '98% Organic Cotton Ripstop Twill, 2% Elastane',
      fit: 'Tapered jogger leg with cuffed ankles',
      care: 'Machine wash cold, tumble dry low',
      origin: 'Crafted in Portugal',
      description:
        'Adventure-ready moss olive cargo trousers equipped with gusseted flap thigh pockets, a soft ribbed drawstring waist, and gentle stretch for active movement.',
      colors: [
        { name: 'Moss Olive', hex: '#474F35' },
        { name: 'Warm Sand', hex: '#BFA782' }
      ],
      sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
      createdAt: '2026-11-15'
    },
    {
      id: 'AS-K06',
      slug: 'terracotta-organic-crewneck-tee',
      title: 'Terracotta Organic Crewneck Tee',
      category: 'Children',
      subcategory: 'Tops',
      price: 16,
      compareAtPrice: null,
      badge: 'Everyday',
      isBestSeller: false,
      isNewArrival: false,
      rating: 4.8,
      reviewCount: 28,
      stock: 30,
      image: 'Fashion_Product_Pack/kids_tshirt.jpg',
      fabric: '100% GOTS-Certified Organic Combed Cotton Jersey',
      fit: 'Classic relaxed kids fit with soft ribbed neckband',
      care: 'Machine wash cold with similar colors',
      origin: 'Crafted in Portugal',
      description:
        'A breathable sun-baked terracotta jersey tee pre-washed for cloud-like softness from the very first wear, finished with twin-needle hems.',
      colors: [
        { name: 'Terracotta', hex: '#C66A4A' },
        { name: 'Sky Chambray', hex: '#94B3CE' }
      ],
      sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
      createdAt: '2026-09-14'
    },

    // --- ACCESSORIES (1) ---
    {
      id: 'AS-A01',
      slug: 'cognac-pebbled-leather-tote',
      title: 'Cognac Pebbled Leather Tote',
      category: 'Accessories',
      subcategory: 'Bags',
      price: 44,
      compareAtPrice: 54,
      badge: 'Best Seller',
      isBestSeller: true,
      isNewArrival: true,
      rating: 4.9,
      reviewCount: 49,
      stock: 15,
      image: 'Fashion_Product_Pack/womens_handbag.jpg',
      fabric: 'Pebbled Full-Grain Leather Finish · Cotton Canvas Lining',
      fit: 'One Size · Fits 14" laptop, wallet & daily essentials',
      care: 'Wipe with dry soft cloth; condition seasonally',
      origin: 'Crafted in Florence',
      description:
        'Structured architectural tote crafted in rich cognac pebbled grain with reinforced twin top handles, brushed brass rivet accents, and a secure top zip compartment.',
      colors: [
        { name: 'Cognac', hex: '#B17946' },
        { name: 'Espresso', hex: '#382A23' }
      ],
      sizes: ['One Size'],
      createdAt: '2026-11-25'
    }
  ],

  LOOKBOOKS: [
    {
      title: 'Look I — Parisian Work-to-Evening',
      description:
        'Luminous pearl-ivory satin balanced against architectural champagne pleats, finished with our sculpted cognac pebbled leather tote and burgundy suede pumps.',
      image: 'Fashion_Product_Pack/womens_elegant_dress.jpg',
      productIds: ['AS-W03', 'AS-W04', 'AS-A01']
    },
    {
      title: 'Look II — Modern Sartorial Menswear',
      description:
        'Rich tobacco suede outerwear layered over brushed sage Oxford shirting, crisp charcoal trousers, and full-grain ivory calfskin court trainers.',
      image: 'Fashion_Product_Pack/mens_jacket.jpg',
      productIds: ['AS-M04', 'AS-M02', 'AS-M03', 'AS-M07']
    },
    {
      title: 'Look III — Weekend Family Capsule',
      description:
        'Effortless natural tones crafted for comfort and durability — from linen tailoring and weekend knits to organic cotton children’s essentials.',
      image: 'Fashion_Product_Pack/kids_jacket.jpg',
      productIds: ['AS-W02', 'AS-M01', 'AS-K02', 'AS-K04']
    }
  ],

  TESTIMONIALS: [
    {
      name: 'Claire V.',
      location: 'Lyon, France (Demo Review)',
      rating: 5,
      product: 'Emerald Satin Midi Wrap Dress',
      quote:
        'The drape on the emerald wrap dress is remarkable for the price. It arrived neatly pressed in plastic-free packaging and fit true to size.'
    },
    {
      name: 'Marcus T.',
      location: 'Chicago, USA (Demo Review)',
      rating: 5,
      product: 'Tobacco Suede Bomber Jacket',
      quote:
        'Rich color, solid brushed hardware, and zero loose threads. Easily rivals jackets twice its retail price.'
    },
    {
      name: 'Hannah & Leo B.',
      location: 'Montreal, Canada (Demo Review)',
      rating: 5,
      product: 'Navy Suede Double-Strap Sneakers',
      quote:
        'Bought the kids’ sneakers and ochre puffer for autumn. Both held up wonderfully after weeks of school playground wear.'
    }
  ],

  FAQS: [
    {
      q: 'How do I choose the right size?',
      a: 'Each product page lists fit notes (Tailored, Relaxed, or True to Size). If you fall between sizes, we recommend sizing up for structured tailoring and outerwear, or choosing your standard size for knitwear and elasticated kids pieces.'
    },
    {
      q: 'How much is shipping and how long does delivery take?',
      a: 'Standard tracked courier shipping is $8.00 and becomes complimentary on all orders of $75.00 or more. Standard delivery takes 3–5 business days, while Express Next-Day courier ($18.00) delivers within 1–2 business days.'
    },
    {
      q: 'What is your return and exchange policy?',
      a: 'Unworn items with original tags attached may be returned or exchanged within 30 days of delivery. Size exchanges are complimentary.'
    },
    {
      q: 'Is this a live payment storefront?',
      a: 'No — this storefront runs an interactive demonstration checkout and client-side demo authentication using browser storage. No real payment cards are processed or stored.'
    },
    {
      q: 'Can store administrators manage inventory and discounts?',
      a: 'Yes! Open the Admin Dashboard via the footer or header Admin link (admin.html) to add, edit, or delete products, adjust inventory counts, manage orders, and configure promo codes.'
    }
  ],

  PROMO_CODES: [
    { code: 'SOLENE10', type: 'percent', value: 10, active: true, description: 'Welcome 10% off entire order' },
    { code: 'WINTER20', type: 'percent', value: 20, active: true, description: 'Seasonal capsule 20% off' },
    { code: 'FREESHIP', type: 'shipping', value: 8, active: false, description: 'Waive standard shipping fee' }
  ],

  DEMO_CUSTOMERS: [
    {
      id: 'CUST-1001',
      name: 'Camille Laurent',
      email: 'camille.laurent@example.com',
      phone: '+1 (212) 555-0148',
      password: 'DemoUser2026!',
      joinedAt: '2026-09-12',
      addresses: [
        {
          id: 'ADDR-1',
          label: 'Home Apartment',
          street: '248 Mercer Street, Apt 4B',
          city: 'New York',
          state: 'NY',
          zip: '10012',
          country: 'United States',
          isDefault: true
        }
      ]
    },
    {
      id: 'CUST-1002',
      name: 'Julien Moreau',
      email: 'julien.moreau@example.com',
      phone: '+1 (415) 555-0193',
      password: 'DemoUser2026!',
      joinedAt: '2026-10-04',
      addresses: [
        {
          id: 'ADDR-2',
          label: 'Studio Office',
          street: '512 Hayes Street',
          city: 'San Francisco',
          state: 'CA',
          zip: '94102',
          country: 'United States',
          isDefault: true
        }
      ]
    },
    {
      id: 'CUST-1003',
      name: 'Sophia Bennett',
      email: 'sophia.bennett@example.com',
      phone: '+1 (312) 555-0172',
      password: 'DemoUser2026!',
      joinedAt: '2026-11-01',
      addresses: [
        {
          id: 'ADDR-3',
          label: 'Primary Residence',
          street: '840 N Michigan Ave',
          city: 'Chicago',
          state: 'IL',
          zip: '60611',
          country: 'United States',
          isDefault: true
        }
      ]
    }
  ],

  DEMO_ORDERS: [
    {
      id: 'ORD-2026-8412',
      customerId: 'CUST-1001',
      customerName: 'Camille Laurent',
      customerEmail: 'camille.laurent@example.com',
      phone: '+1 (212) 555-0148',
      shippingAddress: '248 Mercer Street, Apt 4B, New York, NY 10012, United States',
      deliveryMethod: 'Complimentary Express',
      paymentMethod: 'Demo Card Sandbox',
      promoCode: 'SOLENE10',
      subtotal: 106,
      discount: 10.6,
      shipping: 0,
      total: 95.4,
      status: 'Delivered',
      createdAt: '2026-11-18T14:22:00Z',
      items: [
        { id: 'AS-W03', title: 'Emerald Satin Midi Wrap Dress', color: 'Emerald', size: 'S', price: 62, qty: 1 },
        { id: 'AS-A01', title: 'Cognac Pebbled Leather Tote', color: 'Cognac', size: 'One Size', price: 44, qty: 1 }
      ]
    },
    {
      id: 'ORD-2026-8465',
      customerId: 'CUST-1002',
      customerName: 'Julien Moreau',
      customerEmail: 'julien.moreau@example.com',
      phone: '+1 (415) 555-0193',
      shippingAddress: '512 Hayes Street, San Francisco, CA 94102, United States',
      deliveryMethod: 'Standard Courier',
      paymentMethod: 'Demo Card Sandbox',
      promoCode: null,
      subtotal: 146,
      discount: 0,
      shipping: 0,
      total: 146,
      status: 'Shipped',
      createdAt: '2026-11-26T09:40:00Z',
      items: [
        { id: 'AS-M04', title: 'Tobacco Suede Bomber Jacket', color: 'Cognac', size: 'L', price: 82, qty: 1 },
        { id: 'AS-M07', title: 'Ivory Calfskin Court Sneakers', color: 'Ivory', size: 'US 10', price: 64, qty: 1 }
      ]
    },
    {
      id: 'ORD-2026-8501',
      customerId: 'CUST-1003',
      customerName: 'Sophia Bennett',
      customerEmail: 'sophia.bennett@example.com',
      phone: '+1 (312) 555-0172',
      shippingAddress: '840 N Michigan Ave, Chicago, IL 60611, United States',
      deliveryMethod: 'Standard Courier',
      paymentMethod: 'Demo Express Pay',
      promoCode: null,
      subtotal: 60,
      discount: 0,
      shipping: 8,
      total: 68,
      status: 'Processing',
      createdAt: '2026-12-01T16:15:00Z',
      items: [
        { id: 'AS-K01', title: 'Smocked Chambray Flutter Dress', color: 'Sky Chambray', size: '6Y', price: 28, qty: 1 },
        { id: 'AS-K04', title: 'Navy Suede Double-Strap Sneakers', color: 'Deep Navy', size: 'US 12K', price: 32, qty: 1 }
      ]
    },
    {
      id: 'ORD-2026-8519',
      customerId: 'CUST-1001',
      customerName: 'Camille Laurent',
      customerEmail: 'camille.laurent@example.com',
      phone: '+1 (212) 555-0148',
      shippingAddress: '248 Mercer Street, Apt 4B, New York, NY 10012, United States',
      deliveryMethod: 'Express Next-Day',
      paymentMethod: 'Demo Card Sandbox',
      promoCode: 'SOLENE10',
      subtotal: 84,
      discount: 8.4,
      shipping: 18,
      total: 93.6,
      status: 'Pending',
      createdAt: '2026-12-02T11:05:00Z',
      items: [
        { id: 'AS-W01', title: 'Ivory Silk-Satin Pleated Blouse', color: 'Pearl Ivory', size: 'S', price: 38, qty: 1 },
        { id: 'AS-W05', title: 'High-Rise Wide-Leg Vintage Jeans', color: 'Mid Wash', size: 'S', price: 46, qty: 1 }
      ]
    }
  ]
};
