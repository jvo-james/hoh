/* House of Hair storefront interactions and catalogue data. */
(() => {
  'use strict';

  const IMAGE_MAP = window.HOH_IMAGES || {};
  const CART_KEY = 'houseOfHairCartV1';
  const money = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(amount) || 0);

  const products = [
    {
      id: 'bodywave-frontal-unit', name: 'Bodywave Frontal Unit', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'From $150', badge: 'Client look', meta: '30 inch · 300 density · 13×6',
      subtitle: 'Long, soft waves with a full finish.', description: 'This 100% human hair unit has a soft bodywave pattern. The featured look is 30 inches, 300 density, with a 13×6 frontal.',
      options: [{ label: 'Lace size', hint: 'Choose your lace', values: ['2×6', '5×5', '13×4', '13×6'], selected: '13×6' }, { label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '30 inch' }, { label: 'Density', hint: 'Choose your fullness', values: ['200', '250', '300', '350'], selected: '300' }],
      what: 'The wig unit only. The featured look is 30 inches, 300 density, with a 13×6 frontal.', hairOnly: 'The wig unit only. Styling and installation are not included.',
      care: 'Wash gently, use heat protection and store the unit carefully between wears.'
    },
    {
      id: 'straight-sew-in-look', name: 'Straight Hair · Sew-In Look', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: 'Client look', meta: '3 bundles · 26 inch · 2×6 closure',
      subtitle: 'Smooth, straight hair with a natural finish.', description: 'This look uses three 26-inch straight bundles with a matching 2×6 closure. The sew-in was done by the client’s own stylist.',
      options: [{ label: 'Bundle length', hint: 'Featured look shown in 26 inch', values: ['18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '26 inch' }, { label: 'Closure size', hint: 'Choose your closure', values: ['2×6', '5×5', '13×4', '13×6'], selected: '2×6' }],
      what: 'The hair only: three straight bundles and a matching closure. The featured look uses 26-inch bundles with a 2×6 closure.', hairOnly: 'Installation is not included. Take the bundles and closure to your stylist for a sew-in.', care: 'Brush from the ends upward and wrap or store the hair when you are not wearing it.'
    },
    {
      id: 'blonde-ombre-wig', name: 'Blonde Ombre Wig', category: 'Colour', categories: ['color', 'wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Client look', meta: '26 inch · 13×6 · 300 density',
      subtitle: 'Warm blonde lengths with darker roots.', description: 'A 26-inch blonde ombre unit with a 13×6 frontal and 300 density. The colour blends darker roots into warm blonde lengths.',
      options: [{ label: 'Lace size', hint: 'Featured look shown in 13×6', values: ['2×6', '5×5', '13×4', '13×6'], selected: '13×6' }, { label: 'Length', hint: 'Choose your length', values: ['18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '26 inch' }, { label: 'Density', hint: 'Choose your fullness', values: ['200', '250', '300', '350'], selected: '300' }],
      what: 'The wig unit only: a blonde ombre 13×6 frontal unit. The featured look is 26 inches with 300 density.', hairOnly: 'The wig unit only. Styling and installation are not included.', care: 'Use colour-safe shampoo and conditioner, and keep heat to a moderate setting.'
    },
    {
      id: 'cambodian-bundles-look', name: 'Cambodian Bundles Look', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: 'Client look', meta: '20, 20, 22 inch · 5×5 closure',
      subtitle: 'Three bundles with a soft, full finish.', description: 'This look uses three Cambodian bundles (20, 20 and 22 inches) with a matching 20-inch 5×5 closure. It was styled by the client’s own stylist.',
      options: [{ label: 'Closure size', hint: 'Featured look shown in 5×5', values: ['2×6', '5×5', '13×4', '13×6'], selected: '5×5' }, { label: 'Closure length', hint: 'Featured look shown in 20 inch', values: ['18 inch', '20 inch', '22 inch'], selected: '20 inch' }],
      what: 'The hair only: three Cambodian bundles (20, 20 and 22 inches) with a matching 20-inch 5×5 closure.', hairOnly: 'Installation is not included. Take the bundles and closure to your stylist.', care: 'Detangle gently and let the hair dry fully before putting it away.'
    },
    {
      id: 'loose-deep-wave-wig', name: 'Loose Deep Wave Wig', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Choose your options', meta: 'Featured: 30 inch · 250 density',
      subtitle: 'Full, defined waves. Choose your lace and length.', description: 'A loose deep wave unit with a soft, defined pattern. Choose the lace size, length and density that suit you.',
      options: [{ label: 'Lace size', hint: 'Choose one', values: ['2×6', '5×5', '13×4', '13×6'], selected: '13×6' }, { label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '30 inch' }, { label: 'Density', hint: 'Choose your fullness', values: ['200', '250', '300', '350'], selected: '250' }],
      what: 'The wig unit only. Choose your lace size, length and density above. The featured unit is 30 inches with 250 density.', hairOnly: 'The wig unit only. Styling and installation are not included.', care: 'Detangle with your fingers or a wide-tooth comb. Use a little water and leave-in conditioner to refresh the waves.'
    },
    {
      id: 'loose-deep-wave-bundles', name: 'Loose Deep Wave Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: '3 bundle set', meta: '3 bundles · 100g each · 12–30 inch',
      subtitle: 'Defined waves with plenty of movement.', description: 'Three loose deep wave bundles, 100g each. Choose a length from 12 to 30 inches.',
      options: [{ label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '' }],
      what: '3 loose deep wave bundles, 100g each, in the length you select.', hairOnly: 'Bundles only. Installation is not included; take them to your stylist.', care: 'Detangle from the ends upward and use a little leave-in conditioner to refresh the wave pattern.'
    },
    {
      id: 'bodywave-bundles', name: 'Bodywave Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: '100g each', meta: 'Cambodian raw or virgin hair',
      subtitle: 'Soft body waves that are easy to style.', description: '100g bodywave bundles. Choose Cambodian Raw Hair or Cambodian Virgin Hair.',
      options: [{ label: 'Hair type', hint: 'Choose one', values: ['Cambodian Raw Hair', 'Cambodian Virgin Hair'], selected: '' }],
      what: 'Bodywave bundles, 100g each, in the hair type you select above.', hairOnly: 'Bundles only. Styling and installation are not included.', care: 'Use heat protection and detangle gently to keep the waves smooth.'
    },
    {
      id: 'straight-hair-bundles', name: 'Straight Hair Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: '100g each', meta: 'Bone straight or straight · 12–30 inch',
      subtitle: 'Smooth, straight bundles in two finishes.', description: 'Choose Bone Straight or Straight, then select a length from 12 to 30 inches. Each bundle is 100g.',
      options: [{ label: 'Texture', hint: 'Choose one', values: ['Bone Straight', 'Straight'], selected: '' }, { label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '' }],
      what: 'Straight hair bundles, 100g each, in the texture and length you select above.', hairOnly: 'Bundles only. Installation is not included; take them to your stylist.', care: 'Wrap or tie the hair before bed, and use heat protection when styling.'
    },
    {
      id: 'italian-curly-bundles', name: 'Italian Curly Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: '100g each', meta: '12–30 inch · 100g per bundle',
      subtitle: 'Bouncy curls with a defined shape.', description: 'Italian curly bundles, 100g each, in lengths from 12 to 30 inches.',
      options: [{ label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '' }],
      what: 'Italian curly hair bundles, 100g per bundle, in the length you select above.', hairOnly: 'Bundles only. Installation is not included; take them to your stylist.', care: 'Use your fingers to detangle and refresh the curls with water when needed.'
    },
    {
      id: 'human-braiding-hair', name: 'Human Hair for Braids', category: 'Braiding hair', categories: ['braiding'], price: 65, priceLabel: 'Hair from $65', badge: 'Reusable', meta: '14–24 inch · 100g',
      subtitle: 'Human hair for boho, knotless and goddess braids.', description: '100% human hair for braids. Choose Loose Deep, Deep Wave or Curly in lengths from 14 to 24 inches.',
      options: [{ label: 'Texture', hint: 'Choose one', values: ['Loose Deep', 'Deep Wave', 'Curly'], selected: '' }, { label: 'Length', hint: '14 to 24 inch', values: ['14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch'], selected: '' }],
      what: '100g of human braiding hair in the texture and length you select above.', hairOnly: 'The hair is supplied on its own. Your braider can install the style you choose.', care: 'Wash gently, condition and let the hair dry fully before storing it.'
    },
    {
      id: 'pre-coloured-bundles', name: 'Pre-Coloured Bundles', category: 'Colour', categories: ['color', 'extensions'], price: 120, priceLabel: 'From $120', badge: 'Colour edit', meta: 'Blonde ombre · honey blonde · more',
      subtitle: 'Ready-coloured hair in a range of shades.', description: 'Pre-coloured 100% human hair bundles. Choose blonde ombre, honey blonde, balayage, jet black or a bold fashion colour.',
      options: [{ label: 'Shade', hint: 'Choose your colour', values: ['Blonde Ombre', 'Honey Blonde', 'Balayage Tone', 'Jet Black', 'Bold Fashion Colour'], selected: '' }, { label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '' }],
      what: 'Pre-coloured 100% human hair bundles in the shade and length you select above.', hairOnly: 'Bundles only. Styling and installation are not included.', care: 'Use colour-safe shampoo and conditioner, and avoid excessive heat to protect the colour.'
    }
  ];

  const clientLooks = [
    { title: 'Bodywave Frontal Unit', label: '30 inch · 300 density', gallery: 'looks.bodywaveGallery', product: 'bodywave-frontal-unit' },
    { title: 'Straight Sew-In', label: '3 bundles · 26 inch · 2×6', gallery: 'looks.straightGallery', product: 'straight-sew-in-look' },
    { title: 'Blonde Ombre Wig', label: '26 inch · 13×6 · 300 density', gallery: 'looks.blondeGallery', product: 'blonde-ombre-wig' },
    { title: 'Cambodian Bundles', label: '20, 20, 22 inch · 5×5 closure', gallery: 'looks.cambodianGallery', product: 'cambodian-bundles-look' }
  ];

  function getImage(path) {
    return path.split('.').reduce((value, key) => value && value[key], IMAGE_MAP) || '';
  }

  // Product gallery images are managed together in images.js.
  function getProductGalleryConfig(product) {
    return IMAGE_MAP.productGalleries?.[product.id] || {};
  }

  function getProductMainImage(product) {
    return getProductGalleryConfig(product).main || '';
  }

  function getProductGallery(product) {
    const config = getProductGalleryConfig(product);
    const main = config.main || '';
    const thumbnails = Array.isArray(config.thumbnails) ? config.thumbnails : [];
    // The main image is also the first selectable thumbnail.
    return [main, ...thumbnails].filter(Boolean);
  }

  function fillImages() {
    document.querySelectorAll('img[data-image]').forEach((img) => {
      const src = getImage(img.dataset.image);
      if (src) { img.src = src; img.decoding = 'async'; if (img.classList.contains('hero-image')) img.fetchPriority = 'high'; }
    });
  }

  function productById(id) {
    return products.find((item) => item.id === id) || products[0];
  }

  function optionText(options) {
    return Object.entries(options || {}).map(([key, value]) => `${key}: ${value}`).join(' · ');
  }

  function defaultOptions(product) {
    const result = {};
    (product.options || []).forEach((group) => { result[group.label] = group.selected || group.values[0]; });
    return result;
  }

  function readCart() {
    try {
      const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return Array.isArray(cart) ? cart : [];
    } catch (error) {
      return [];
    }
  }

  function saveCart(cart) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (error) { showToast('Your browser could not save this bag.'); }
    renderCart();
  }

  function addToCart(product, quantity = 1, options = defaultOptions(product)) {
    const cart = readCart();
    const signature = `${product.id}|${optionText(options)}`;
    const existing = cart.find((line) => line.signature === signature);
    if (existing) existing.quantity += quantity;
    else cart.push({ signature, id: product.id, title: product.name, image: getProductMainImage(product), price: product.price, priceLabel: product.priceLabel, options, quantity });
    saveCart(cart);
    openCart();
    showToast('Added to your bag');
  }

  function renderCart() {
    const cart = readCart();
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
        <img src="${escapeHtml(line.image || '')}" alt="${escapeHtml(line.title)}">
        <div><h3>${escapeHtml(line.title)}</h3><p>${escapeHtml(optionText(line.options) || 'Standard selection')}</p><p>Qty ${line.quantity}</p><strong>${money(line.price * line.quantity)}</strong></div>
        <button class="cart-remove" type="button" data-remove-cart="${index}" aria-label="Remove ${escapeHtml(line.title)}"><i class="fa-regular fa-trash-can"></i></button>
      </div>`).join('');
    totalNode.textContent = money(cart.reduce((total, line) => total + line.price * line.quantity, 0));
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
    return /\.(mp4|webm|ogg)(?:\?.*)?$/i.test(String(src || ''));
  }

  function galleryMediaMarkup(src, title, index) {
    if (isVideoUrl(src)) {
      return `<video src="${escapeHtml(src)}" muted controls playsinline preload="metadata" aria-label="${escapeHtml(title)} video ${index + 1}"></video>`;
    }
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(title)} photo ${index + 1}" loading="lazy">`;
  }

  function cardMarkup(product) {
    return `<article class="product-card">
      <a class="product-card-media" href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHtml(product.name)}">
        <img src="${escapeHtml(getProductMainImage(product))}" alt="${escapeHtml(product.name)}" loading="lazy">
      </a>
      <button class="product-quick-add" type="button" data-product-options="${escapeHtml(product.id)}">Choose options <i class="fa-solid fa-arrow-right"></i></button>
      <div class="product-card-info"><div class="product-card-text"><span class="product-card-category">${escapeHtml(product.category)}</span><a class="product-card-title" href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a><p class="product-card-meta">${escapeHtml(product.meta)}</p></div><span class="product-card-price">${escapeHtml(product.priceLabel)}</span></div>
    </article>`;
  }

  function renderHome() {
    const homeGrid = document.querySelector('[data-home-products]');
    if (homeGrid) {
      const featuredIds = ['loose-deep-wave-wig', 'loose-deep-wave-bundles', 'italian-curly-bundles', 'pre-coloured-bundles'];
      homeGrid.innerHTML = featuredIds.map((id) => products.find((product) => product.id === id)).filter(Boolean).map(cardMarkup).join('');
    }
    const lookTrack = document.querySelector('[data-looks-track]');
    if (lookTrack) {
      lookTrack.innerHTML = clientLooks.map((look) => {
        const gallery = getImage(look.gallery) || [];
        return `
        <a class="look-card" href="product.html?id=${encodeURIComponent(look.product)}">
          <span class="look-card-image" data-look-strip aria-label="Swipe through ${escapeHtml(look.title)} photos">
            <span class="look-image-slides">${gallery.map((src, imageIndex) => galleryMediaMarkup(src, look.title, imageIndex)).join('')}</span>
          </span>
          <span class="look-card-copy"><span><span>CLIENT LOOK</span><h3>${escapeHtml(look.title)}</h3><span>${escapeHtml(look.label)}</span></span><span class="look-card-arrow"><i class="fa-solid fa-arrow-up-right-from-square"></i></span></span>
        </a>`;
      }).join('');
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
    const sort = document.querySelector('[data-sort]');
    const emptyState = document.querySelector('[data-empty-state]');
    const resultsLabel = document.querySelector('[data-results-label]');

    function update() {
      filterButtons.forEach((button) => button.classList.toggle('is-active', button.dataset.filter === activeFilter));
      let visible = products.filter((product) => activeFilter === 'all' || product.categories.includes(activeFilter));
      if (sort?.value === 'name') visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
      if (sort?.value === 'price-low') visible = [...visible].sort((a, b) => a.price - b.price);
      grid.innerHTML = visible.map(cardMarkup).join('');
      if (resultsLabel) resultsLabel.textContent = `${visible.length} ${visible.length === 1 ? 'piece' : 'pieces'}`;
      if (emptyState) emptyState.hidden = visible.length !== 0;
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
    const product = productById(params.get('id'));
    document.title = `${product.name} | House of Hair`;
    const setText = (selector, text) => { const node = page.querySelector(selector); if (node) node.textContent = text; };
    setText('[data-breadcrumb-name]', product.name);
    setText('[data-product-category]', product.category.toUpperCase());
    setText('[data-product-title]', product.name);
    setText('[data-product-subtitle]', product.subtitle);
    setText('[data-product-price]', product.priceLabel);
    setText('[data-product-description]', product.description);

    const mainImage = page.querySelector('[data-product-image]');
    const mainVideo = page.querySelector('[data-product-video]');
    const gallery = getProductGallery(product);
    const setMainMedia = (src) => {
      if (isVideoUrl(src) && mainVideo && mainImage) {
        mainImage.hidden = true;
        mainVideo.hidden = false;
        mainVideo.src = src;
        mainVideo.load();
      } else if (mainImage) {
        if (mainVideo) { mainVideo.pause(); mainVideo.hidden = true; mainVideo.removeAttribute('src'); }
        mainImage.hidden = false;
        mainImage.src = src;
        mainImage.alt = product.name;
      }
    };
    if (gallery[0]) setMainMedia(gallery[0]);
    const thumbs = page.querySelector('[data-product-thumbs]');
    if (thumbs) {
      thumbs.innerHTML = gallery.map((src, index) => `<button type="button" class="product-thumb ${index === 0 ? 'is-active' : ''}" data-gallery-index="${index}" aria-label="View product media ${index + 1}">${isVideoUrl(src) ? '<span class="thumb-video-label"><i class="fa-solid fa-play"></i> VIDEO</span>' : `<img src="${escapeHtml(src)}" alt="" loading="lazy">`}</button>`).join('');
      thumbs.addEventListener('click', (event) => {
        const button = event.target.closest('[data-gallery-index]');
        if (!button) return;
        const index = Number(button.dataset.galleryIndex);
        setMainMedia(gallery[index]);
        thumbs.querySelectorAll('.product-thumb').forEach((thumb) => thumb.classList.toggle('is-active', thumb === button));
      });
    }

    const optionsNode = page.querySelector('[data-option-groups]');
    if (optionsNode) {
      optionsNode.innerHTML = (product.options || []).map((group, groupIndex) => `
        <div class="option-group" data-option-group="${groupIndex}">
          <div class="option-group-head"><strong>${escapeHtml(group.label)}</strong><span>${escapeHtml(group.hint || 'Choose one')}</span></div>
          <div class="option-values">${group.values.map((value) => `<button type="button" class="option-value ${value === group.selected ? 'is-selected' : ''}" data-option-value="${escapeHtml(value)}">${escapeHtml(value)}</button>`).join('')}</div>
        </div>`).join('');
      optionsNode.addEventListener('click', (event) => {
        const button = event.target.closest('[data-option-value]');
        if (!button) return;
        const group = button.closest('[data-option-group]');
        group.querySelectorAll('.option-value').forEach((option) => option.classList.toggle('is-selected', option === button));
      });
    }

    const accordion = page.querySelector('[data-product-accordions]');
    if (accordion) {
      accordion.innerHTML = `
        <details open><summary>What you're buying</summary><p>${escapeHtml(product.what)}</p></details>
        <details><summary>Styling and installation</summary><p>${escapeHtml(product.hairOnly)}</p></details>
        <details><summary>Care notes</summary><p>${escapeHtml(product.care)}</p></details>`;
    }

    let quantity = 1;
    const quantityNode = page.querySelector('[data-quantity]');
    page.querySelector('[data-qty-minus]')?.addEventListener('click', () => { quantity = Math.max(1, quantity - 1); quantityNode.textContent = quantity; });
    page.querySelector('[data-qty-plus]')?.addEventListener('click', () => { quantity = Math.min(20, quantity + 1); quantityNode.textContent = quantity; });
    page.querySelector('[data-add-product]')?.addEventListener('click', () => {
      const chosen = {};
      let missingGroup = null;
      optionsNode?.querySelectorAll('[data-option-group]').forEach((group, index) => {
        const selection = group.querySelector('.option-value.is-selected');
        if (selection && product.options[index]) chosen[product.options[index].label] = selection.dataset.optionValue;
        else if (product.options[index] && !missingGroup) missingGroup = group;
      });
      if (missingGroup) {
        showToast(`Choose ${product.options[Number(missingGroup.dataset.optionGroup)].label.toLowerCase()} first`);
        missingGroup.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
    const cart = readCart();
    if (!cart.length) return;
    summary.hidden = false;
    items.innerHTML = cart.map((line) => `<p><strong>${escapeHtml(line.title)}</strong><br>${escapeHtml(optionText(line.options))}<br>Qty ${line.quantity} · ${money(line.price * line.quantity)}</p>`).join('');
  }

  function setupCustomForm() {
    const form = document.querySelector('[data-custom-form]');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const fields = [
        ['Product type', 'productType'], ['Texture', 'texture'], ['Length', 'length'], ['Colour', 'colour'], ['Lace size', 'lace'], ['Density', 'density'], ['Hair type', 'hairType'], ['Quantity', 'quantity'], ['Additional details', 'details']
      ];
      const lines = ['HOUSE OF HAIR · CUSTOM ORDER REQUEST', ''];
      fields.forEach(([label, key]) => { const value = String(data.get(key) || '').trim(); if (value) lines.push(`${label}: ${value}`); });
      lines.push('', 'CUSTOMER DETAILS');
      lines.push(`Name: ${String(data.get('name') || '').trim()}`);
      lines.push(`Email: ${String(data.get('email') || '').trim()}`);
      lines.push(`Phone / WhatsApp: ${String(data.get('phone') || '').trim()}`);
      lines.push(`Preferred contact: ${String(data.get('contact') || '').trim()}`);
      const cart = readCart();
      if (cart.length) {
        lines.push('', 'BAG ITEMS');
        cart.forEach((line) => lines.push(`${line.quantity} × ${line.title} | ${optionText(line.options)} | ${money(line.price * line.quantity)}`));
      }
      lines.push('', 'Please confirm availability and the final price.');
      const output = document.querySelector('[data-request-output]');
      const success = document.querySelector('[data-request-success]');
      const layout = document.querySelector('.custom-layout');
      if (output) output.value = lines.join('\n');
      if (layout) layout.hidden = true;
      if (success) { success.hidden = false; success.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      document.querySelector('[data-copy-request]')?.focus();
    });
    document.querySelector('[data-copy-request]')?.addEventListener('click', async () => {
      const output = document.querySelector('[data-request-output]');
      if (!output) return;
      try {
        await navigator.clipboard.writeText(output.value);
        showToast('Order request copied');
      } catch (error) {
        output.focus(); output.select();
        showToast('Select and copy your order request');
      }
    });
  }


  function renderCheckout() {
    const page = document.querySelector('[data-checkout-page]');
    if (!page) return;
    const cart = readCart();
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
          <img src="${escapeHtml(line.image || '')}" alt="${escapeHtml(line.title)}">
          <div class="checkout-item-copy"><strong>${escapeHtml(line.title)}</strong><span>${escapeHtml(optionText(line.options) || 'Standard selection')}</span><span>Qty ${Number(line.quantity) || 1}</span></div>
          <strong class="checkout-item-price">${money((Number(line.price) || 0) * (Number(line.quantity) || 0))}</strong>
        </article>`).join('');
    }
  }

  function setupCheckout() {
    const form = document.querySelector('[data-checkout-form]');
    if (!form) return;
    const deliveryFields = form.querySelector('[data-delivery-fields]');
    const collectionNote = form.querySelector('[data-collection-note]');
    const updateFulfilment = () => {
      const mode = form.querySelector('input[name="fulfilment"]:checked')?.value || 'Delivery';
      const isDelivery = mode === 'Delivery';
      if (deliveryFields) deliveryFields.hidden = !isDelivery;
      if (collectionNote) collectionNote.hidden = isDelivery;
      deliveryFields?.querySelectorAll('[data-delivery-required]').forEach((field) => { field.required = isDelivery; });
    };
    form.querySelectorAll('input[name="fulfilment"]').forEach((radio) => radio.addEventListener('change', updateFulfilment));
    updateFulfilment();

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const cart = readCart();
      if (!cart.length) {
        showToast('Your bag is empty. Add something before checking out.');
        return;
      }
      const data = new FormData(form);
      const value = (key) => String(data.get(key) || '').trim();
      const fulfilment = value('fulfilment') || 'Delivery';
      const subtotal = cart.reduce((sum, line) => sum + (Number(line.price) || 0) * (Number(line.quantity) || 0), 0);
      const lines = [
        'HOUSE OF HAIR · ORDER REQUEST',
        '',
        'ORDER DETAILS'
      ];
      cart.forEach((line) => {
        lines.push(`${Number(line.quantity) || 1} × ${line.title}`);
        const options = optionText(line.options);
        if (options) lines.push(`   ${options}`);
        lines.push(`   ${money((Number(line.price) || 0) * (Number(line.quantity) || 0))}`);
      });
      lines.push('', `Subtotal: ${money(subtotal)}`, 'Delivery: To be confirmed', 'Final total: To be confirmed');
      lines.push('', 'CUSTOMER DETAILS', `Name: ${value('name')}`, `Email: ${value('email')}`, `Phone / WhatsApp: ${value('phone')}`);
      lines.push('', `FULFILMENT: ${fulfilment}`);
      if (fulfilment === 'Delivery') {
        lines.push(`Region: ${value('region')}`, `Town / city: ${value('city')}`, `Address: ${value('address')}`);
        if (value('deliveryNotes')) lines.push(`Delivery instructions: ${value('deliveryNotes')}`);
      } else {
        lines.push('Please share the collection point and available times.');
      }
      lines.push('', `PAYMENT PREFERENCE: ${value('payment') || 'Please advise me'}`);
      if (value('orderNotes')) lines.push('', `CUSTOMER NOTE: ${value('orderNotes')}`);
      lines.push('', 'Please confirm stock, delivery arrangements and the final amount before payment.');

      const message = lines.join('\n');
      const output = document.querySelector('[data-checkout-message]');
      const sendLink = document.querySelector('[data-send-whatsapp]');
      const layout = document.querySelector('[data-checkout-layout]');
      const steps = document.querySelector('.checkout-steps');
      const confirmation = document.querySelector('[data-checkout-confirmation]');
      if (output) output.value = message;
      if (sendLink) sendLink.href = `https://wa.me/233594121246?text=${encodeURIComponent(message)}`;
      if (layout) layout.hidden = true;
      if (steps) steps.hidden = true;
      if (confirmation) {
        confirmation.hidden = false;
        confirmation.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        if (currentY > previousScrollY + 2 && currentY > 40) header.classList.add('is-hidden');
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

  function init() {
    fillImages();
    document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });
    setupGlobalInteractions();
    renderCart();
    renderHome();
    renderShop();
    renderProduct();
    renderOrderCart();
    renderCheckout();
    setupCustomForm();
    setupCheckout();
  }

  init();
})();
