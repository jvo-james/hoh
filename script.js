/* House of Hair storefront interactions and catalogue data. */
(() => {
  'use strict';

  const IMAGE_MAP = window.HOH_IMAGES || {};
  const CART_KEY = 'houseOfHairCartV1';
  const money = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(amount) || 0);
  let wigPricing = null;


  const productLengths = ['14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'];
  const densityValues = ['180%', '200%', '250%', '300%', '350%'];
  const laceValues = ['2×6', '5×5', '13×4', '13×6'];
  const wigOptions = (length = '24 inch', density = '250%', lace = '13×6') => [
    { label: 'Lace size', hint: 'Choose your lace size', values: laceValues, selected: lace },
    { label: 'Length', hint: 'Choose your length', values: productLengths, selected: length },
    { label: 'Density', hint: 'Choose how full you want your unit', values: densityValues, selected: density }
  ];
  const bundleOptions = (length = '22 inch', count = '3 bundles', shades = null) => [
    { label: 'Length', hint: 'Choose your bundle length', values: productLengths, selected: length },
    { label: 'Bundle set', hint: 'Choose how many bundles you need', values: ['2 bundles', '3 bundles', '4 bundles'], selected: count },
    ...(shades ? [{ label: 'Shade', hint: 'Choose your colour', values: shades, selected: shades[0] }] : [])
  ];

  let products = [
    {
      id: 'bodywave-frontal-unit', name: 'Long Body Wave Frontal Unit', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Client favourite', meta: '30 inch · 300 density · 13×6',
      subtitle: 'Long, flowing body waves with a full finish.',
      description: 'A long body wave frontal unit with a smooth, brushed-out finish. Choose your lace size, length and density to make the look your own.',
      options: wigOptions('30 inch', '300%', '13×6'),
      what: 'One long body wave frontal unit in the lace size, length and density you select.',
      hairOnly: 'The unit is supplied on its own. Styling and installation are not included.',
      care: 'Detangle gently from the ends upward. Use heat protection when styling and store the unit carefully between wears.'
    },
    {
      id: 'straight-sew-in-look', name: 'Straight Hair Sew-In Look', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: 'Client look', meta: '3 bundles · 26 inch · closure options',
      subtitle: 'A sleek, long straight finish.',
      description: 'A straight sew-in look with a smooth, natural finish. Select your bundle length, bundle count and closure size for the style you have in mind.',
      options: [
        { label: 'Length', hint: 'Choose your bundle length', values: productLengths, selected: '26 inch' },
        { label: 'Bundle set', hint: 'Choose how many bundles you need', values: ['2 bundles', '3 bundles', '4 bundles'], selected: '3 bundles' },
        { label: 'Closure size', hint: 'Choose your closure', values: ['2×6', '5×5', '13×4', '13×6'], selected: '2×6' }
      ],
      what: 'Straight hair bundles in the length and quantity you select. A closure can be selected above.',
      hairOnly: 'Hair only. Installation and styling are not included.',
      care: 'Wrap or tie the hair before bed, brush gently and use heat protection when styling.'
    },
    {
      id: 'chestnut-straight-wig', name: 'Ombre Brown Straight Unit', category: 'Wigs', categories: ['wigs', 'color'], price: 150, priceLabel: 'Units from $150', badge: 'Brown ombre', meta: 'Ombre brown shade · smooth straight finish',
      subtitle: 'A smooth straight unit in a warm ombre brown shade.',
      description: 'A straight unit with a deeper brown root and softer brown lengths. Choose the lace size, length and density that suit your look.',
      options: wigOptions('24 inch', '250%', '13×6'),
      what: 'One ombre brown straight wig unit in the options selected above.',
      hairOnly: 'The wig unit only. Styling and installation are not included.',
      care: 'Keep the lengths smooth with gentle brushing and heat protection. Store the unit away from direct sunlight.'
    },
    {
      id: 'deep-curly-wig', name: 'Deep Curly Wig', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Defined texture', meta: 'Deep curl pattern · customizable fullness',
      subtitle: 'Full curls with plenty of texture.',
      description: 'A full curly unit with a defined, textured pattern. Select your lace size, length and density to get the amount of volume you prefer.',
      options: wigOptions('24 inch', '250%', '13×6'),
      what: 'One deep curly wig unit in the lace size, length and density selected above.',
      hairOnly: 'The unit is supplied on its own. Installation and styling are not included.',
      care: 'Separate curls gently with your fingers, refresh with water and a light leave-in product and avoid brushing the hair dry.'
    },
    {
      id: 'loose-deep-wave-wig', name: 'Pineapple Wave Wig', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Defined waves', meta: 'Pineapple wave texture · choose length & density',
      subtitle: 'Full, springy waves with plenty of movement.',
      description: 'A full pineapple wave unit with a lively, defined pattern. Choose your lace size, length and density before adding it to your bag.',
      options: wigOptions('26 inch', '250%', '13×6'),
      what: 'One pineapple wave wig unit in the options selected above.',
      hairOnly: 'The wig unit only. Styling and installation are not included.',
      care: 'Detangle with your fingers or a wide-tooth comb. Use a little water and leave-in conditioner to refresh the waves.'
    },
    {
      id: 'blonde-ombre-wig', name: 'Blonde Ombre Wig', category: 'Colour', categories: ['color', 'wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Client look', meta: '26 inch · 13×6 · 300 density',
      subtitle: 'Warm blonde lengths with darker roots.',
      description: 'A blonde ombre unit with darker roots and warm, flowing lengths. Choose the lace size, length and density for your preferred finish.',
      options: wigOptions('26 inch', '300%', '13×6'),
      what: 'One blonde ombre wig unit in the options selected above.',
      hairOnly: 'The wig unit only. Styling and installation are not included.',
      care: 'Use colour-safe shampoo and conditioner, keep heat to a moderate setting and protect the lighter lengths from excessive sun exposure.'
    },
    {
      id: 'loose-wave-frontal-unit', name: 'Body Wave Frontal Unit', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Client look', meta: 'Body wave texture · choose lace, length & density',
      subtitle: 'Soft body waves with a smooth, full finish.',
      description: 'A body wave frontal unit with a soft, flowing pattern. Choose your lace size, length and density for the finish you prefer.',
      options: wigOptions('26 inch', '250%', '13×6'),
      what: 'One body wave frontal unit in the lace size, length and density selected above.',
      hairOnly: 'The unit is supplied on its own. Styling and installation are not included.',
      care: 'Brush gently from the ends upward and use heat protection. Refresh the wave pattern with a little water and leave-in conditioner.'
    },
    {
      id: 'italian-curly-bundles', name: 'Italian Curly Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: 'Defined curls', meta: 'Curly texture · choose length & bundle count',
      subtitle: 'A defined curl pattern with natural volume.',
      description: 'Curly bundles with a full, textured finish. Choose the length and number of bundles you need for your style.',
      options: bundleOptions('22 inch', '3 bundles'),
      what: 'Curly hair bundles in the length and quantity selected above.',
      hairOnly: 'Bundles only. Installation is not included; take them to your stylist.',
      care: 'Use your fingers to separate the curls. Refresh with water and leave-in conditioner and allow the hair to dry fully before storing.'
    },
    {
      id: 'bodywave-bundles', name: 'Bodywave Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: 'Soft body wave', meta: 'Bodywave texture · choose length & bundle count',
      subtitle: 'Smooth body waves with an easy, polished finish.',
      description: 'Bodywave bundles with a soft S-shaped pattern. Select your length and bundle count to build the set you need.',
      options: bundleOptions('22 inch', '3 bundles'),
      what: 'Bodywave hair bundles in the length and quantity selected above.',
      hairOnly: 'Bundles only. Styling and installation are not included.',
      care: 'Detangle gently and use heat protection when styling. Wrap or store the hair when you are not wearing it.'
    },
    {
      id: 'loose-deep-wave-bundles', name: 'Boho Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: '95–98 g per bundle', meta: '95–98 g per bundle · choose length & quantity',
      subtitle: 'Soft, full bundles with a relaxed wave pattern.',
      description: 'Each Boho bundle weighs approximately 95–98 g. Choose your length and how many bundles you need.',
      options: [
        { label: 'Length', hint: 'Choose your bundle length', values: productLengths, selected: '22 inch' },
        { label: 'Bundle set', hint: 'Choose how many bundles you need', values: ['1 bundle', '2 bundles', '3 bundles', '4 bundles'], selected: '1 bundle' },
        { label: 'Shade', hint: 'Choose your colour', values: ['Natural Black', 'Dark Brown', 'Warm Brown', 'Honey Blonde'], selected: 'Natural Black' }
      ],
      what: 'Boho hair bundles in the length, quantity and shade selected above.',
      hairOnly: 'Bundles only. Styling and installation are not included.',
      care: 'Detangle from the ends upward and use a little leave-in conditioner to refresh the wave pattern. Use colour-safe products on lighter shades.'
    },
    {
      id: 'kinky-curly-wig', name: 'Kinky Curly Wig', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Natural texture', meta: 'Dense kinky curls · lace, length & density options',
      subtitle: 'A full, natural-looking kinky curl pattern.',
      description: 'A dense kinky-curly unit with tight, defined texture. Choose your lace size, length and density for the amount of fullness you prefer.',
      options: wigOptions('22 inch', '250%', '13×6'),
      what: 'One kinky curly wig unit in the lace size, length and density selected above.',
      hairOnly: 'The unit is supplied on its own. Styling and installation are not included.',
      care: 'Work through the curls gently with your fingers. Refresh with water and leave-in conditioner and avoid heavy brushing.'
    },
    {
      id: 'auburn-bodywave-wig', name: 'Auburn Bodywave Wig', category: 'Colour', categories: ['color', 'wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Warm tone', meta: 'Auburn brown · bodywave texture',
      subtitle: 'A warm brown tone with soft body waves.',
      description: 'A rich auburn-brown unit with a smooth bodywave pattern. Choose the lace size, length and density that suit your style.',
      options: wigOptions('24 inch', '250%', '13×6'),
      what: 'One auburn bodywave wig unit in the options selected above.',
      hairOnly: 'The wig unit only. Styling and installation are not included.',
      care: 'Use colour-safe products, detangle gently and apply heat protection before styling.'
    },
    {
      id: 'loose-wave-bundles', name: 'Loose Wave Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: 'Soft wave', meta: 'Loose wave texture · choose length & bundle count',
      subtitle: 'Soft, flowing waves with natural movement.',
      description: 'Loose wave bundles shown in a close-up texture video. Choose your length and bundle count for your install.',
      options: bundleOptions('22 inch', '3 bundles'),
      what: 'Loose wave hair bundles in the length and quantity selected above.',
      hairOnly: 'Bundles only. Installation is not included.',
      care: 'Brush gently from the ends upward and use a light leave-in product to maintain the wave pattern.'
    },
    {
      id: 'afro-kinky-wig', name: 'Afro Kinky Wig', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Coily texture', meta: 'Full afro-kinky texture · choose length & density',
      subtitle: 'A full, tightly coiled natural texture.',
      description: 'An afro-kinky unit shown in a video close-up. Choose your lace size, length and density to shape the look you want.',
      options: wigOptions('18 inch', '250%', '13×6'),
      what: 'One afro-kinky wig unit in the options selected above.',
      hairOnly: 'The wig unit only. Styling and installation are not included.',
      care: 'Separate gently with your fingers, moisturize as needed and avoid brushing the hair dry.'
    },

  ];

  const clientLooks = [
    { title: 'Long Body Wave Frontal Unit', label: '30 inch · 300 density · 13×6', gallery: 'looks.bodywaveGallery', product: 'bodywave-frontal-unit' },
    { title: 'Straight Hair Sew-In', label: 'Three bundles · 26 inch', gallery: 'looks.straightGallery', product: 'straight-sew-in-look' },
    { title: 'Blonde Ombre Wig', label: '26 inch · 13×6 · 300 density', gallery: 'looks.blondeGallery', product: 'blonde-ombre-wig' },
    { title: 'Body Wave Frontal Unit', label: 'Soft body waves · client look', gallery: 'looks.looseWaveGallery', product: 'loose-wave-frontal-unit' }
  ];

  function getImage(path) {
    return path.split('.').reduce((value, key) => value && value[key], IMAGE_MAP) || '';
  }

  // Product gallery images are managed together in images.js.
  function getProductGalleryConfig(product) {
    return IMAGE_MAP.productGalleries?.[product.id] || {};
  }

  function imageUrl(image) { return typeof image === 'string' ? image : String(image?.url || ''); }

  function getProductMainMedia(product) {
    const uploaded = Array.isArray(product.images) ? imageUrl(product.images[0]) : '';
    return uploaded || getProductGalleryConfig(product).main || '';
  }

  function getProductGallery(product) {
    if (Array.isArray(product.images) && product.images.length) return product.images.map(imageUrl).filter(Boolean);
    const config = getProductGalleryConfig(product);
    const main = config.main || '';
    const thumbnails = Array.isArray(config.thumbnails) ? config.thumbnails : [];
    return [main, ...thumbnails].filter(Boolean);
  }

  function fillImages() {
    document.querySelectorAll('img[data-image]').forEach((img) => {
      const src = getImage(img.dataset.image);
      if (src) { img.src = src; img.decoding = 'async'; if (img.classList.contains('hero-image')) img.fetchPriority = 'high'; }
    });
  }

  function productById(id) {
    return products.find((item) => item.id === id) || (id ? null : products[0]);
  }

  function isWigProduct(product) {
    return Boolean(product && ((Array.isArray(product.categories) && product.categories.includes('wigs')) || String(product.category || '').toLowerCase() === 'wigs'));
  }

  function getWigOptionGroups(product, selected = {}) {
    const densityValues = Object.keys(wigPricing?.densities || {});
    if (!densityValues.length) return product.options || [];
    const density = densityValues.includes(selected.Density) ? selected.Density : '200%';
    const densityConfig = wigPricing.densities[density];
    const oldValue = (label) => (product.options || []).find((option) => option.label === label)?.selected;
    const lace = densityConfig.laces.includes(selected['Lace size'])
      ? selected['Lace size']
      : densityConfig.laces.includes(oldValue('Lace size')) ? oldValue('Lace size') : densityConfig.laces[0];
    const profile = wigPricing.productProfiles?.[product.id] || 'otherTexture';
    const profileTable = densityConfig.profiles?.[profile] || densityConfig.profiles?.otherTexture;
    const availableLengths = densityConfig.lengths.filter((length) => Number.isFinite(profileTable?.[length]?.[lace]?.salePrice));
    const length = availableLengths.includes(selected.Length)
      ? selected.Length
      : availableLengths.includes(oldValue('Length')) ? oldValue('Length') : availableLengths[0];
    return [
      { label: 'Density', hint: 'Choose how full you want your unit', values: densityValues, selected: density },
      { label: 'Lace size', hint: 'Choose your lace size', values: densityConfig.laces, selected: lace },
      { label: 'Length', hint: 'Choose your length', values: availableLengths, selected: length }
    ];
  }

  function calculateWigPrice(product, options = {}) {
    if (!isWigProduct(product) || !wigPricing) return null;
    const groups = getWigOptionGroups(product, options);
    const selected = Object.fromEntries(groups.map((group) => [group.label, options[group.label] || group.selected]));
    const densityConfig = wigPricing.densities[selected.Density];
    const profile = wigPricing.productProfiles?.[product.id] || 'otherTexture';
    const price = densityConfig?.profiles?.[profile]?.[selected.Length]?.[selected['Lace size']];
    if (!price || !Number.isFinite(price.salePrice)) return null;
    return { salePrice: price.salePrice, compareAtPrice: price.compareAtPrice };
  }

  function isBundleSetProduct(product) {
    return Boolean(product && (product.options || []).some((group) => group.label === 'Bundle set'));
  }

  function bundleSetCount(options = {}) {
    const match = String(options['Bundle set'] || '1 bundle').match(/\d+/);
    return Math.max(1, Number(match?.[0]) || 1);
  }

  function configuredPrice(product, options = {}) {
    if (isWigProduct(product) && wigPricing) return calculateWigPrice(product, options);
    if (!product) return null;
    const basePrice = Number(product.price) || 0;
    return {
      salePrice: isBundleSetProduct(product) ? basePrice * bundleSetCount(options) : basePrice,
      compareAtPrice: null
    };
  }

  function startingPrice(product) {
    if (!isWigProduct(product) || !wigPricing) return Number(product?.price) || 0;
    let lowest = null;
    Object.entries(wigPricing.densities).forEach(([density, config]) => {
      config.lengths.forEach((length) => config.laces.forEach((lace) => {
        const result = calculateWigPrice(product, { Density: density, Length: length, 'Lace size': lace });
        if (result && (!lowest || result.salePrice < lowest.salePrice)) lowest = result;
      }));
    });
    return lowest ? lowest.salePrice : (Number(product.price) || 0);
  }

  function productPriceMarkup(product) {
    if (isWigProduct(product) && wigPricing) {
      let lowest = null;
      Object.entries(wigPricing.densities).forEach(([density, config]) => {
        config.lengths.forEach((length) => config.laces.forEach((lace) => {
          const result = calculateWigPrice(product, { Density: density, Length: length, 'Lace size': lace });
          if (result && (!lowest || result.salePrice < lowest.salePrice)) lowest = result;
        }));
      });
      if (lowest) return `<span class="product-card-price-current">From ${money(lowest.salePrice)}</span><del class="product-card-price-was">${money(lowest.compareAtPrice)}</del>`;
    }
    if (isBundleSetProduct(product)) return `From ${money(product.price)} per bundle`;
    return escapeHtml(product.priceLabel || (product.price ? `From ${money(product.price)}` : 'Price on request'));
  }

  function optionText(options) {
    return Object.entries(options || {}).map(([key, value]) => `${key}: ${value}`).join(' · ');
  }

  function defaultOptions(product) {
    const result = {};
    if (isWigProduct(product) && wigPricing) {
      getWigOptionGroups(product, { Density: '200%' }).forEach((group) => { result[group.label] = group.selected; });
      return result;
    }
    (product.options || []).forEach((group) => { result[group.label] = group.selected || group.values[0]; });
    return result;
  }

  function currentCart() {
    const cart = readCart();
    let changed = false;
    cart.forEach((line) => {
      const product = productById(line.id);
      if (!product) return;
      if (isWigProduct(product) && wigPricing) {
        const normalized = Object.fromEntries(getWigOptionGroups(product, line.options || {}).map((group) => [group.label, group.selected]));
        if (JSON.stringify(normalized) !== JSON.stringify(line.options || {})) { line.options = normalized; changed = true; }
        const signature = `${line.id}|${optionText(line.options)}`;
        if (line.signature !== signature) { line.signature = signature; changed = true; }
      }
      const price = configuredPrice(product, line.options || {});
      if (price && Number(line.price) !== price.salePrice) { line.price = price.salePrice; changed = true; }
      if (price && Number(line.originalPrice || 0) !== Number(price.compareAtPrice || 0)) { line.originalPrice = price.compareAtPrice || null; changed = true; }
    });
    if (changed) {
      try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) { /* Keep the in-memory cart usable. */ }
    }
    return cart;
  }

  function readCart() {
    try {
      const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      if (!Array.isArray(cart)) return [];
      // Keep saved bags in step with the current catalogue names and product links.
      cart.forEach((line) => {
        if (line.id === 'deep-wave-bundles') line.id = 'italian-curly-bundles';
        const product = productById(line.id);
        if (!product) return;
        line.title = product.name;
        line.image = getProductMainMedia(product);
        line.signature = `${line.id}|${optionText(line.options || {})}`;
      });
      return cart;
    } catch (error) {
      return [];
    }
  }

  function saveCart(cart) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (error) { showToast('Your browser could not save this bag.'); }
    renderCart();
  }

  function addToCart(product, quantity = 1, options = defaultOptions(product)) {
    const cart = currentCart();
    const price = configuredPrice(product, options);
    if (!price || !Number.isFinite(price.salePrice)) {
      showToast('That combination is not available. Please choose another lace size or length.');
      return;
    }
    const signature = `${product.id}|${optionText(options)}`;
    const existing = cart.find((line) => line.signature === signature);
    if (existing) existing.quantity += quantity;
    else cart.push({ signature, id: product.id, title: product.name, image: getProductMainMedia(product), price: price.salePrice, originalPrice: price.compareAtPrice || null, options, quantity });
    saveCart(cart);
    openCart();
    showToast('Added to your bag');
  }

  function renderCart() {
    const cart = currentCart();
    const count = cart.reduce((total, line) => total + line.quantity, 0);
    document.querySelectorAll('.cart-count').forEach((node) => { node.textContent = count; });
    const itemsContainer = document.querySelector('[data-cart-items]');
    const totalNode = document.querySelector('[data-cart-total]');
    if (!itemsContainer || !totalNode) return;
    if (!cart.length) {
      itemsContainer.innerHTML = '<div class="cart-empty">Your bag is empty for now.</div>';
      totalNode.textContent = money(0);
      return;
    }
    itemsContainer.innerHTML = cart.map((line, index) => `
      <div class="cart-line">
        ${mediaPreviewMarkup(line.image || '', line.title, 'cart-line-media')}
        <div><h3>${escapeHtml(line.title)}</h3><p>${escapeHtml(optionText(line.options) || 'Standard selection')}</p><p>Qty ${line.quantity}</p><strong>${money(line.price * line.quantity)}</strong>${line.originalPrice > line.price ? `<del class="cart-line-was">${money(line.originalPrice * line.quantity)}</del>` : ''}</div>
        <button class="cart-remove" type="button" data-remove-cart="${index}" aria-label="Remove ${escapeHtml(line.title)}"><i class="fa-regular fa-trash-can"></i></button>
      </div>`).join('');
    totalNode.textContent = money(cart.reduce((total, line) => total + line.price * line.quantity, 0));
    activateInlineVideos(itemsContainer);
  }

  function openCart() {
    const drawer = document.querySelector('[data-cart-drawer]');
    const scrim = document.querySelector('[data-drawer-scrim]');
    if (!drawer || !scrim) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    scrim.classList.add('is-open');
    document.body.classList.add('drawer-open');
  }

  function closeCart() {
    const drawer = document.querySelector('[data-cart-drawer]');
    const scrim = document.querySelector('[data-drawer-scrim]');
    if (!drawer || !scrim) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
  }

  let toastTimeout;
  function showToast(message) {
    const toast = document.querySelector('[data-toast]');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }

  function isVideoUrl(src) {
    return /\.(mp4|webm|ogg|mov|m4v)(?:\?.*)?$/i.test(String(src || ''));
  }

  function mediaPreviewMarkup(src, title, className = '') {
    if (isVideoUrl(src)) {
      return `<video class="${escapeHtml(className)}" src="${escapeHtml(src)}" muted autoplay loop playsinline preload="metadata" aria-label="${escapeHtml(title)} video" data-inline-video></video>`;
    }
    return `<img class="${escapeHtml(className)}" src="${escapeHtml(src || 'images/logo.webp')}" alt="${escapeHtml(title)}" loading="lazy" decoding="async">`;
  }

  function galleryMediaMarkup(src, title, index) {
    if (isVideoUrl(src)) {
      return `<video src="${escapeHtml(src)}" muted autoplay loop playsinline preload="metadata" aria-label="${escapeHtml(title)} video ${index + 1}" data-inline-video></video>`;
    }
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(title)} photo ${index + 1}" loading="lazy" decoding="async">`;
  }

  function cardMarkup(product) {
    const mainMedia = getProductMainMedia(product);
    return `<article class="product-card">
      <a class="product-card-media" href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHtml(product.name)}">
        ${mediaPreviewMarkup(mainMedia, product.name)}
        ${product.badge ? `<span class="product-card-badge">${escapeHtml(product.badge)}</span>` : ''}
      </a>
      <div class="product-card-info"><div class="product-card-text"><span class="product-card-category">${escapeHtml(product.category)}</span><a class="product-card-title" href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a><p class="product-card-meta">${escapeHtml(product.meta)}</p></div><span class="product-card-price">${productPriceMarkup(product)}</span></div>
    </article>`;
  }

  function renderHome() {
    const homeGrid = document.querySelector('[data-home-products]');
    if (homeGrid) {
      const featuredIds = ['loose-deep-wave-wig', 'deep-curly-wig', 'italian-curly-bundles', 'bodywave-bundles'];
      homeGrid.innerHTML = featuredIds.map((id) => products.find((product) => product.id === id)).filter(Boolean).map(cardMarkup).join('');
    }

    const clientGrid = document.querySelector('[data-client-grid]');
    if (clientGrid) {
      const clientMedia = (IMAGE_MAP.gallery?.photos || []).filter((item) => item.category === 'client').slice(0, 5);
      clientGrid.innerHTML = clientMedia.map((item, index) => `
        <a class="client-photo-card client-photo-card-${index + 1}" href="gallery.html" aria-label="View ${escapeHtml(item.title)} in the gallery">
          <span class="client-photo-image">${mediaPreviewMarkup(item.file, item.alt || item.title)}</span>
          <span class="client-photo-caption"><span>${escapeHtml(item.title)}</span><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></span>
        </a>`).join('');
    }

    const socialGrid = document.querySelector('[data-home-social]');
    if (socialGrid) {
      const photos = (IMAGE_MAP.gallery?.photos || []).slice(0, 12).map((item) => ({ ...item, type: 'photo' }));
      const videos = (IMAGE_MAP.gallery?.videos || []).slice(0, 3).map((item) => ({ ...item, type: 'video' }));
      const selection = [photos[0], videos[0], photos[2], photos[5], videos[1], photos[9] || photos[3]].filter(Boolean);
      socialGrid.innerHTML = selection.map((item, index) => `
        <a class="social-tile social-tile-${index + 1}" href="gallery.html" aria-label="View the House of Hair gallery">
          ${mediaPreviewMarkup(item.file, item.alt || item.title)}
          <span class="social-tile-mark"><i class="fa-brands fa-instagram" aria-hidden="true"></i></span>
        </a>`).join('');
    }
  }

  let activeFilter = 'all';
  function renderShop() {
    const grid = document.querySelector('[data-shop-products]');
    if (!grid) return;
    const params = new URLSearchParams(window.location.search);
    const queryCategory = params.get('category');
    if (queryCategory) activeFilter = queryCategory;
    const filterButtons = [...document.querySelectorAll('[data-filter]')];
    const allCount = document.querySelector('[data-count-all]');
    if (allCount) allCount.textContent = String(products.length);
    const sort = document.querySelector('[data-sort]');
    const emptyState = document.querySelector('[data-empty-state]');
    const resultsLabel = document.querySelector('[data-results-label]');

    function update() {
      filterButtons.forEach((button) => button.classList.toggle('is-active', button.dataset.filter === activeFilter));
      let visible = products.filter((product) => activeFilter === 'all' || product.categories.includes(activeFilter));
      if (sort?.value === 'name') visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
      if (sort?.value === 'price-low') visible = [...visible].sort((a, b) => startingPrice(a) - startingPrice(b));
      if (sort?.value === 'price-high') visible = [...visible].sort((a, b) => startingPrice(b) - startingPrice(a));
      grid.innerHTML = visible.map(cardMarkup).join('');
      if (resultsLabel) resultsLabel.textContent = `${visible.length} ${visible.length === 1 ? 'piece' : 'pieces'}`;
      if (emptyState) emptyState.hidden = visible.length !== 0;
      activateInlineVideos(grid);
    }
    filterButtons.forEach((button) => button.addEventListener('click', () => { activeFilter = button.dataset.filter; update(); }));
    sort?.addEventListener('change', update);
    document.querySelector('[data-clear-filter]')?.addEventListener('click', () => { activeFilter = 'all'; update(); });
    update();
  }

  function renderProduct() {
    const page = document.querySelector('[data-product-page]');
    if (!page) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('id') === 'deep-wave-bundles') {
      window.location.replace('product.html?id=italian-curly-bundles');
      return;
    }
    const product = productById(params.get('id'));
    if (!product) {
      document.title = 'Product unavailable | House of Hair';
      page.innerHTML = '<div class="product-unavailable"><span class="eyebrow">A LITTLE CHANGE IN THE COLLECTION</span><h1>This piece is no longer <em>available.</em></h1><p>Have something similar in mind? We can help you find it or put together a custom piece.</p><div><a class="button button-dark" href="shop.html">Explore the shop</a><a class="under-link" href="custom-order.html">Request a custom piece</a></div></div>';
      return;
    }
    document.title = `${product.name} | House of Hair`;
    const setText = (selector, text) => { const node = page.querySelector(selector); if (node) node.textContent = text; };
    setText('[data-breadcrumb-name]', product.name);
    setText('[data-product-category]', product.category.toUpperCase());
    setText('[data-product-title]', product.name);
    setText('[data-product-subtitle]', product.subtitle);
    setText('[data-product-description]', product.description);

    const mainImage = page.querySelector('[data-product-image]');
    const mainVideo = page.querySelector('[data-product-video]');
    const gallery = getProductGallery(product);
    const setMainMedia = (src) => {
      if (isVideoUrl(src) && mainVideo && mainImage) {
        mainImage.hidden = true;
        mainVideo.hidden = false;
        mainVideo.src = src;
        mainVideo.controls = false;
        mainVideo.removeAttribute('controls');
        mainVideo.playsInline = true;
        mainVideo.muted = true;
        mainVideo.autoplay = true;
        mainVideo.loop = true;
        mainVideo.load();
        mainVideo.play().catch(() => {});
      } else if (mainImage) {
        if (mainVideo) { mainVideo.pause(); mainVideo.hidden = true; mainVideo.removeAttribute('src'); mainVideo.load(); }
        mainImage.hidden = false;
        mainImage.src = src;
        mainImage.alt = product.name;
      }
    };
    if (gallery[0]) setMainMedia(gallery[0]);
    const thumbs = page.querySelector('[data-product-thumbs]');
    if (thumbs) {
      thumbs.innerHTML = gallery.map((src, index) => `<button type="button" class="product-thumb ${index === 0 ? 'is-active' : ''}" data-gallery-index="${index}" aria-label="View product media ${index + 1}">${isVideoUrl(src) ? `<video src="${escapeHtml(src)}" muted autoplay loop playsinline preload="metadata" data-inline-video></video><span class="thumb-video-label"><i class="fa-solid fa-play"></i></span>` : `<img src="${escapeHtml(src)}" alt="" loading="lazy">`}</button>`).join('');
      activateInlineVideos(thumbs);
      thumbs.addEventListener('click', (event) => {
        const button = event.target.closest('[data-gallery-index]');
        if (!button) return;
        const index = Number(button.dataset.galleryIndex);
        setMainMedia(gallery[index]);
        thumbs.querySelectorAll('.product-thumb').forEach((thumb) => thumb.classList.toggle('is-active', thumb === button));
      });
    }

    const optionsNode = page.querySelector('[data-option-groups]');
    const selectedOptions = defaultOptions(product);
    const renderOptionGroups = () => {
      const groups = isWigProduct(product) && wigPricing
        ? getWigOptionGroups(product, selectedOptions)
        : (product.options || []).map((group) => ({ ...group, selected: selectedOptions[group.label] || group.selected || group.values[0] }));
      groups.forEach((group) => { selectedOptions[group.label] = group.selected; });
      if (optionsNode) {
        optionsNode.innerHTML = groups.map((group, groupIndex) => `
          <div class="option-group" data-option-group="${groupIndex}" data-option-label="${escapeHtml(group.label)}">
            <div class="option-group-head"><strong>${escapeHtml(group.label)}</strong><span>${escapeHtml(group.hint || 'Choose one')}</span></div>
            <div class="option-values">${group.values.map((value) => `<button type="button" class="option-value ${value === group.selected ? 'is-selected' : ''}" data-option-value="${escapeHtml(value)}">${escapeHtml(value)}</button>`).join('')}</div>
          </div>`).join('');
      }
      updateProductPrice();
    };
    const updateProductPrice = () => {
      const node = page.querySelector('[data-product-price]');
      if (!node) return;
      const price = configuredPrice(product, selectedOptions);
      if (price && Number.isFinite(price.salePrice)) {
        node.innerHTML = `<span class="product-price-current">${money(price.salePrice)}</span>${price.compareAtPrice > price.salePrice ? `<del class="product-price-was">${money(price.compareAtPrice)}</del><span class="product-price-note">Sale price</span>` : ''}`;
      } else {
        node.textContent = 'Please choose an available lace size and length.';
      }
    };
    renderOptionGroups();
    if (optionsNode) {
      optionsNode.addEventListener('click', (event) => {
        const button = event.target.closest('[data-option-value]');
        if (!button) return;
        const group = button.closest('[data-option-group]');
        const label = group?.dataset.optionLabel;
        if (!label) return;
        const previousLength = selectedOptions.Length;
        selectedOptions[label] = button.dataset.optionValue;
        renderOptionGroups();
        if (isWigProduct(product) && label === 'Lace size' && selectedOptions.Length !== previousLength) {
          showToast(`Length updated to ${selectedOptions.Length} for this lace size.`);
        }
      });
    }

    const accordion = page.querySelector('[data-product-accordions]');
    if (accordion) {
      const specifications = Object.entries(product.specifications || {}).filter(([key, value]) => String(key).trim() && String(value).trim());
      const specificationDetails = specifications.length
        ? `<details><summary>Product specifications</summary><dl class="product-spec-grid">${specifications.map(([key, value]) => `<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl></details>`
        : '';
      accordion.innerHTML = `
        ${specificationDetails}
        <details open><summary>What you're buying</summary><p>${escapeHtml(product.what)}</p></details>
        <details><summary>Styling and installation</summary><p>${escapeHtml(product.hairOnly)}</p></details>
        <details><summary>Care notes</summary><p>${escapeHtml(product.care)}</p></details>`;
    }

    let quantity = 1;
    const quantityNode = page.querySelector('[data-quantity]');
    page.querySelector('[data-qty-minus]')?.addEventListener('click', () => { quantity = Math.max(1, quantity - 1); quantityNode.textContent = quantity; });
    page.querySelector('[data-qty-plus]')?.addEventListener('click', () => { quantity = Math.min(20, quantity + 1); quantityNode.textContent = quantity; });
    page.querySelector('[data-add-product]')?.addEventListener('click', () => {
      const chosen = { ...selectedOptions };
      const groups = isWigProduct(product) && wigPricing ? getWigOptionGroups(product, chosen) : (product.options || []);
      const missingGroup = groups.find((group) => !chosen[group.label]);
      if (missingGroup) {
        showToast(`Choose ${missingGroup.label.toLowerCase()} first`);
        return;
      }
      addToCart(product, quantity, chosen);
    });

    const related = page.querySelector('[data-related-products]');
    if (related) {
      const matches = products.filter((item) => item.id !== product.id && item.categories.some((category) => product.categories.includes(category))).slice(0, 4);
      related.innerHTML = matches.map(cardMarkup).join('');
    }
  }

  function renderOrderCart() {
    const summary = document.querySelector('[data-order-summary]');
    const items = document.querySelector('[data-order-summary-items]');
    if (!summary || !items) return;
    const cart = currentCart();
    if (!cart.length) return;
    summary.hidden = false;
    items.innerHTML = cart.map((line) => `<p><strong>${escapeHtml(line.title)}</strong><br>${escapeHtml(optionText(line.options))}<br>Qty ${line.quantity} · ${money(line.price * line.quantity)}${line.originalPrice > line.price ? ` <del>${money(line.originalPrice * line.quantity)}</del>` : ''}</p>`).join('');
  }

  function setupCustomForm() {
    const form = document.querySelector('[data-custom-form]');
    if (!form) return;
    const fileInput = form.querySelector('[name="referenceImages"]');
    const preview = form.querySelector('[data-upload-preview]');
    const submit = form.querySelector('[type="submit"]');
    const selectedFiles = () => [...(fileInput?.files || [])].slice(0, 8);
    const wizardSteps = [...form.querySelectorAll('[data-wizard-step]')];
    const wizardIndicators = [...form.querySelectorAll('[data-step-indicator]')];
    let activeWizardStep = 0;
    const showWizardStep = (nextStep) => {
      activeWizardStep = Math.max(0, Math.min(wizardSteps.length - 1, nextStep));
      wizardSteps.forEach((step, index) => { step.hidden = index !== activeWizardStep; });
      wizardIndicators.forEach((indicator, index) => {
        indicator.classList.toggle('is-active', index === activeWizardStep);
        indicator.classList.toggle('is-complete', index < activeWizardStep);
        if (index === activeWizardStep) indicator.setAttribute('aria-current', 'step');
        else indicator.removeAttribute('aria-current');
      });
      const heading = wizardSteps[activeWizardStep]?.querySelector('h2');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
    };
    form.querySelectorAll('[data-wizard-next]').forEach((button) => button.addEventListener('click', () => {
      const currentStep = wizardSteps[activeWizardStep];
      const requiredFields = [...(currentStep?.querySelectorAll('[required]') || [])];
      const invalidField = requiredFields.find((field) => !field.checkValidity());
      if (invalidField) { invalidField.reportValidity(); return; }
      showWizardStep(activeWizardStep + 1);
    }));
    form.querySelectorAll('[data-wizard-back]').forEach((button) => button.addEventListener('click', () => showWizardStep(activeWizardStep - 1)));
    if (wizardSteps.length) showWizardStep(0);
    fileInput?.addEventListener('change', () => {
      const files = selectedFiles();
      if (fileInput.files.length > 8) showToast('Please choose up to eight reference photos.');
      if (preview) preview.innerHTML = files.map((file) => `<span class="upload-preview-item"><img src="${URL.createObjectURL(file)}" alt=""><span>${escapeHtml(file.name)}</span></span>`).join('');
    });

    async function uploadReference(file) {
      const signatureResponse = await fetch('/api/cloudinary-signature', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ purpose: 'custom-order' })
      });
      const signature = await signatureResponse.json();
      if (!signatureResponse.ok) throw new Error(signature.error || 'Image upload is not configured yet.');
      const upload = new FormData();
      upload.append('file', file);
      upload.append('api_key', signature.apiKey);
      upload.append('timestamp', signature.timestamp);
      upload.append('folder', signature.folder);
      upload.append('signature', signature.signature);
      const result = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(signature.cloudName)}/image/upload`, { method: 'POST', body: upload });
      const uploaded = await result.json();
      if (!result.ok || !uploaded.secure_url) throw new Error(uploaded.error?.message || 'One of the photos could not be uploaded.');
      return uploaded.secure_url;
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const activeStep = wizardSteps[activeWizardStep];
      const requiredFields = [...(activeStep?.querySelectorAll('[required]') || [])];
      const invalidField = requiredFields.find((field) => !field.checkValidity());
      if (invalidField) { invalidField.reportValidity(); return; }
      const files = selectedFiles();
      if (files.some((file) => !file.type.startsWith('image/'))) { showToast('Please upload image files only.'); return; }
      if (files.some((file) => file.size > 10 * 1024 * 1024)) { showToast('Each reference photo must be 10 MB or smaller.'); return; }
      const data = new FormData(form);
      const payload = {};
      ['productType','texture','length','colour','lace','density','hairType','quantity','budget','neededBy','details','name','email','phone','contact'].forEach((key) => { payload[key] = String(data.get(key) || '').trim(); });
      payload.cartItems = currentCart().map((line) => ({ id: line.id, title: line.title, image: line.image || '', quantity: line.quantity, options: line.options }));
      payload.marketingConsent = data.get('marketingConsent') === 'yes';
      if (submit) { submit.disabled = true; submit.dataset.originalText = submit.innerText; submit.innerText = 'Sending your request…'; }
      try {
        const images = [];
        for (const file of files) images.push(await uploadReference(file));
        payload.images = images;
        const result = await fetch('/api/custom-order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const responseData = await result.json();
        if (!result.ok) throw new Error(responseData.error || 'Your request could not be sent.');
        const layout = document.querySelector('.custom-layout');
        const success = document.querySelector('[data-request-success]');
        const output = document.querySelector('[data-request-output]');
        if (output) output.value = `Your request number is ${responseData.requestNumber}.\n\n${responseData.customerEmailSent ? `We’ve sent a confirmation to ${payload.email}.` : 'Your request has been received, but the confirmation email could not be sent just now.'} The House of Hair team will review your details and get in touch using your preferred contact method.`;
        if (layout) layout.hidden = true;
        if (success) { success.hidden = false; success.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      } catch (error) {
        showToast(error.message || 'Something went wrong. Please try again.');
      } finally {
        if (submit) { submit.disabled = false; submit.innerText = submit.dataset.originalText || 'Send my request'; }
      }
    });
    document.querySelector('[data-copy-request]')?.addEventListener('click', async () => {
      const output = document.querySelector('[data-request-output]');
      if (!output) return;
      try { await navigator.clipboard.writeText(output.value); showToast('Request details copied'); }
      catch (_) { output.focus(); output.select(); showToast('Select and copy your request details'); }
    });
  }

  function setupNewsletter() {
    document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
      const button = form.querySelector('[type="submit"]');
      const message = form.querySelector('[data-newsletter-message]');
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        const payload = { email: String(data.get('email') || '').trim(), consent: data.get('consent') === 'yes', website: String(data.get('website') || '') };
        if (button) { button.disabled = true; button.dataset.originalText = button.textContent; button.textContent = 'Sending…'; }
        if (message) message.textContent = '';
        try {
          const response = await fetch('/api/newsletter-signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || 'Your sign-up could not be saved. Please try again.');
          if (message) message.textContent = 'Thank you. You are on the list.';
          form.reset();
        } catch (error) {
          if (message) message.textContent = error.message || 'Something went wrong. Please try again.';
        } finally {
          if (button) { button.disabled = false; button.textContent = button.dataset.originalText || 'Sign up'; }
        }
      });
    });
  }

  function renderCheckout() {
    const page = document.querySelector('[data-checkout-page]');
    if (!page) return;
    const cart = currentCart();
    const layout = page.querySelector('[data-checkout-layout]');
    const empty = page.querySelector('[data-checkout-empty]');
    if (!cart.length) {
      if (layout) layout.hidden = true;
      if (empty) empty.hidden = false;
      return;
    }
    if (layout) layout.hidden = false;
    if (empty) empty.hidden = true;

    const itemsNode = page.querySelector('[data-checkout-items]');
    const countNode = page.querySelector('[data-checkout-count]');
    const subtotalNode = page.querySelector('[data-checkout-subtotal]');
    const totalNode = page.querySelector('[data-checkout-total]');
    const subtotal = cart.reduce((sum, line) => sum + (Number(line.price) || 0) * (Number(line.quantity) || 0), 0);
    const count = cart.reduce((sum, line) => sum + (Number(line.quantity) || 0), 0);
    if (countNode) countNode.textContent = count;
    if (subtotalNode) subtotalNode.textContent = money(subtotal);
    if (totalNode) totalNode.textContent = money(subtotal);
    if (itemsNode) {
      itemsNode.innerHTML = cart.map((line) => `
        <article class="checkout-item">
          ${mediaPreviewMarkup(line.image || '', line.title, 'checkout-item-media')}
          <div class="checkout-item-copy"><strong>${escapeHtml(line.title)}</strong><span>${escapeHtml(optionText(line.options) || 'Standard selection')}</span><span>Qty ${Number(line.quantity) || 1}</span></div>
          <strong class="checkout-item-price">${money((Number(line.price) || 0) * (Number(line.quantity) || 0))}${line.originalPrice > line.price ? `<del class="cart-line-was">${money(line.originalPrice * (Number(line.quantity) || 0))}</del>` : ''}</strong>
        </article>`).join('');
    }
  }

  function setupCheckout() {
    const form = document.querySelector('[data-checkout-form]');
    if (!form) return;
    const submit = form.querySelector('[type="submit"]');
    if (new URLSearchParams(window.location.search).get('payment') === 'cancelled') showToast('Payment was not completed. Your bag is still here.');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const cart = currentCart();
      if (!cart.length) { showToast('Your bag is empty. Add something before checking out.'); return; }
      const data = new FormData(form);
      const value = (key) => String(data.get(key) || '').trim();
      const payload = {
        customer: { name: value('name'), email: value('email'), phone: value('phone') },
        marketingConsent: value('marketingConsent') === 'yes',
        address: {
          address1: value('address1'), address2: value('address2'), city: value('city'), state: value('state'),
          postalCode: value('zip'), country: value('country'), deliveryNotes: value('deliveryNotes'),
          shippingPreference: value('shipping') || 'Standard shipping'
        },
        orderNotes: value('orderNotes'),
        items: cart.map((line) => ({ id: line.id, quantity: Number(line.quantity) || 1, options: line.options || {} }))
      };
      if (submit) { submit.disabled = true; submit.dataset.originalText = submit.innerText; submit.innerText = 'Opening secure checkout…'; }
      try {
        const result = await fetch('/api/create-checkout-session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const responseData = await result.json();
        if (!result.ok || !responseData.checkoutUrl) throw new Error(responseData.error || 'Secure checkout could not be started.');
        window.location.assign(responseData.checkoutUrl);
      } catch (error) {
        showToast(error.message || 'Could not open secure checkout. Please try again.');
        if (submit) { submit.disabled = false; submit.innerText = submit.dataset.originalText || 'Continue to secure payment'; }
      }
    });
  }

  function setupGlobalInteractions() {
    document.querySelectorAll('.cart-toggle').forEach((button) => button.addEventListener('click', openCart));
    document.querySelectorAll('.drawer-close').forEach((button) => button.addEventListener('click', closeCart));
    document.querySelector('[data-drawer-scrim]')?.addEventListener('click', closeCart);
    const header = document.querySelector('.site-header');
    const menu = document.querySelector('.mobile-nav');
    const menuToggle = document.querySelector('.menu-toggle');
    const menuScrim = document.querySelector('[data-menu-scrim]');
    const closeMenu = () => {
      if (!menu || !menuToggle) return;
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
      header?.classList.remove('menu-open');
      menuScrim?.classList.remove('is-open');
      document.body.classList.remove('menu-open');
      if (window.scrollY <= 8) header?.classList.remove('is-scrolled', 'is-hidden');
      else header?.classList.add('is-scrolled');
    };
    const openMenu = () => {
      if (!menu || !menuToggle) return;
      menu.classList.add('is-open');
      menu.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Close menu');
      header?.classList.add('menu-open', 'is-scrolled');
      header?.classList.remove('is-hidden');
      menuScrim?.classList.add('is-open');
      document.body.classList.add('menu-open');
    };
    menuToggle?.addEventListener('click', () => menu?.classList.contains('is-open') ? closeMenu() : openMenu());
    document.querySelector('[data-close-menu]')?.addEventListener('click', closeMenu);
    menuScrim?.addEventListener('click', closeMenu);
    menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

    // The header settles into the page on scroll, tucks away while moving down and returns on the way up.
    let previousScrollY = window.scrollY;
    const updateHeader = () => {
      if (!header || menu?.classList.contains('is-open') || document.body.classList.contains('drawer-open')) return;
      const currentY = window.scrollY;
      if (currentY <= 8) {
        header.classList.remove('is-scrolled', 'is-hidden');
      } else {
        header.classList.add('is-scrolled');
        if (currentY > previousScrollY + 2 && currentY > 16) header.classList.add('is-hidden');
        if (currentY < previousScrollY - 2) header.classList.remove('is-hidden');
      }
      previousScrollY = currentY;
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    // The small production credit opens a contact card rather than navigating away.
    const creditModal = document.querySelector('[data-credit-modal]');
    const closeCredit = () => {
      creditModal?.classList.remove('is-open');
      creditModal?.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('credit-open');
    };
    document.querySelector('[data-open-credit]')?.addEventListener('click', () => {
      creditModal?.classList.add('is-open');
      creditModal?.setAttribute('aria-hidden', 'false');
      document.body.classList.add('credit-open');
      creditModal?.querySelector('.credit-close')?.focus();
    });
    document.querySelectorAll('[data-close-credit]').forEach((button) => button.addEventListener('click', closeCredit));
    document.querySelectorAll('[data-social-placeholder]').forEach((link) => link.addEventListener('click', (event) => {
      if (link.getAttribute('href') === '#') event.preventDefault();
    }));
    document.addEventListener('click', (event) => {
      const chooseOptions = event.target.closest('[data-product-options]');
      if (chooseOptions) {
        window.location.href = `product.html?id=${encodeURIComponent(chooseOptions.dataset.productOptions)}`;
      }
      const remove = event.target.closest('[data-remove-cart]');
      if (remove) {
        const cart = readCart();
        cart.splice(Number(remove.dataset.removeCart), 1);
        saveCart(cart);
      }
    });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeCart(); document.querySelector('[data-close-menu]')?.click(); document.querySelector('[data-close-credit]')?.click(); } });
  }

  let inlineVideoObserver;
  const observedInlineVideos = new WeakSet();
  function activateInlineVideos(root = document) {
    const videos = [...root.querySelectorAll('video[data-inline-video]')];
    if (!videos.length) return;

    const enableManualPlayback = (video) => {
      video.controls = false;
      video.removeAttribute('controls');
      video.dataset.autoplayBlocked = 'true';
      video.addEventListener('click', (event) => { event.stopPropagation(); if (video.paused) video.play().catch(() => {}); });
    };
    const startVideo = (video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.autoplay = true;
      video.loop = true;
      const playback = video.play();
      if (playback && typeof playback.catch === 'function') {
        playback.catch(() => enableManualPlayback(video));
      }
    };

    videos.forEach((video) => {
      if (video.dataset.videoHandlersReady === 'true') return;
      video.dataset.videoHandlersReady = 'true';
      video.addEventListener('error', () => {
        video.dataset.videoState = 'error';
        video.setAttribute('aria-label', `${video.getAttribute('aria-label') || 'Product video'} could not load`);
      });
      video.addEventListener('loadeddata', () => { video.dataset.videoState = 'ready'; });
    });

    if (!('IntersectionObserver' in window)) {
      videos.forEach(startVideo);
      return;
    }
    if (!inlineVideoObserver) {
      inlineVideoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) startVideo(video);
          else video.pause();
        });
      }, { threshold: 0.2 });
    }
    videos.forEach((video) => {
      if (observedInlineVideos.has(video)) return;
      observedInlineVideos.add(video);
      inlineVideoObserver.observe(video);
    });
  }

  function resolveSocialUrl(platform, value) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    if (/^https?:\/\//i.test(raw)) return raw;
    const handle = raw.replace(/^@/, '').replace(/^\/+/, '');
    if (platform === 'instagram') return `https://www.instagram.com/${handle}`;
    if (platform === 'snapchat') return `https://www.snapchat.com/add/${handle}`;
    if (platform === 'tiktok') return `https://www.tiktok.com/@${handle}`;
    if (platform === 'whatsapp') return `https://wa.me/${raw.replace(/\D/g, '')}`;
    return '';
  }

  function applySocialLinks(socials = {}) {
    document.querySelectorAll('[data-footer-social] [data-social]').forEach((link) => {
      const platform = link.dataset.social;
      const target = resolveSocialUrl(platform, socials[platform]);
      if (target) { link.href = target; link.hidden = false; }
      else { link.hidden = true; link.removeAttribute('href'); }
    });
  }

  async function loadStorefrontData() {
    const [catalogueResult, pricingResult] = await Promise.allSettled([
      fetch('/api/store-data', { headers: { Accept: 'application/json' } }),
      fetch('/wig-pricing.json', { headers: { Accept: 'application/json' } })
    ]);
    if (pricingResult.status === 'fulfilled' && pricingResult.value.ok) {
      try { wigPricing = await pricingResult.value.json(); } catch (_) { wigPricing = null; }
    }
    if (catalogueResult.status === 'fulfilled' && catalogueResult.value.ok) {
      try {
        const data = await catalogueResult.value.json();
        if (Array.isArray(data.products)) products = data.products.filter((product) => product.isActive !== false);
        applySocialLinks(data.socials || {});
      } catch (_) { /* The static catalogue remains usable in local preview. */ }
    }
  }

  async function init() {
    await loadStorefrontData();
    fillImages();
    document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });
    setupGlobalInteractions();
    renderCart();
    renderHome();
    renderShop();
    renderProduct();
    renderOrderCart();
    renderCheckout();
    activateInlineVideos();
    setupCustomForm();
    setupNewsletter();
    setupCheckout();
  }

  init().catch((error) => console.error('House of Hair storefront initialisation failed:', error));
})();
