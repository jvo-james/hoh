/* House of Hair storefront interactions and catalogue data. */
(() => {
  'use strict';

  const IMAGE_MAP = window.HOH_IMAGES || {};
  const CART_KEY = 'houseOfHairCartV1';
  const money = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(amount) || 0);

  const products = [
    {
      id: 'bodywave-frontal-unit', name: 'Bodywave Frontal Unit', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'From $150', badge: 'Client look', meta: '30 inch · 300 density · 13×6', image: 'products.bodywaveUnit', gallery: ['products.bodywaveUnit', 'products.cambodianLook', 'products.straightLook'],
      subtitle: 'A full, soft bodywave frontal unit.', description: 'A long, flowing frontal unit with a soft bodywave finish. The featured client unit is 30 inch with 300 density and a 13×6 frontal.',
      options: [{ label: 'Lace size', hint: 'Choose your lace', values: ['2×6', '5×5', '13×4', '13×6'], selected: '13×6' }, { label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '30 inch' }, { label: 'Density', hint: 'Choose your fullness', values: ['200', '250', '300', '350'], selected: '300' }],
      what: 'The wig unit itself. Featured client look: 30 inch, 300 density with a 13×6 straight frontal unit.', hairOnly: 'House of Hair supplies the hair, not the styling or installation. Your unit arrives ready to wear and you style it your way.',
      care: 'With the right wash routine, gentle heat and careful storage, quality human hair can be worn again and again.'
    },
    {
      id: 'straight-sew-in-look', name: 'Straight Hair · Sew-In Look', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: 'Client look', meta: '3 bundles · 26 inch · 2×6 closure', image: 'products.straightLook', gallery: ['products.straightLook', 'products.bodywaveUnit', 'products.straightBundles'],
      subtitle: 'Sleek, straight and silky.', description: 'A real client look featuring 3 straight bundles at 26 inch with a matching 2×6 closure, finished as a traditional sew-in by her own stylist.',
      options: [{ label: 'Bundle length', hint: 'Featured look shown in 26 inch', values: ['18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '26 inch' }, { label: 'Closure size', hint: 'Choose your closure', values: ['2×6', '5×5', '13×4', '13×6'], selected: '2×6' }],
      what: 'The hair itself: 3 straight bundles plus a matching closure. The featured look uses 3 bundles at 26 inch with a 2×6 closure.', hairOnly: 'No install is included. Take your bundles and closure to your own stylist for a traditional sew-in.', care: 'Brush gently from the ends upward and wrap or store the hair when not in use.'
    },
    {
      id: 'blonde-ombre-wig', name: 'Blonde Ombre Wig', category: 'Colour', categories: ['color', 'wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Client look', meta: '26 inch · 13×6 · 300 density', image: 'products.blondeWig', gallery: ['products.blondeWig', 'products.bodywaveUnit', 'products.cambodianLook'],
      subtitle: 'Dark roots, warm blonde lengths.', description: 'A ready-to-wear 26 inch blonde ombre 13×6 frontal unit with 300 density. Soft waves, a natural-looking melt and a warm dimensional finish.',
      options: [{ label: 'Lace size', hint: 'Featured look shown in 13×6', values: ['2×6', '5×5', '13×4', '13×6'], selected: '13×6' }, { label: 'Length', hint: 'Choose your length', values: ['18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '26 inch' }, { label: 'Density', hint: 'Choose your fullness', values: ['200', '250', '300', '350'], selected: '300' }],
      what: 'The wig unit itself: a blonde ombre 13×6 frontal unit. Featured client look: 26 inch and 300 density.', hairOnly: 'House of Hair sells the unit, not the styling. Your wig arrives ready to wear and you style it your way.', care: 'Use colour-safe products and a low heat setting to help keep the blonde lengths looking their best.'
    },
    {
      id: 'cambodian-bundles-look', name: 'Cambodian Bundles Look', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: 'Client look', meta: '20, 20, 22 inch · 5×5 closure', image: 'products.cambodianLook', gallery: ['products.cambodianLook', 'products.looseDeepBundles', 'products.bodywaveUnit'],
      subtitle: 'Soft, full and flowing.', description: 'A client-favourite Cambodian hair combination featuring 3 bundles at 20, 20 and 22 inch with a matching 20 inch 5×5 closure.',
      options: [{ label: 'Closure size', hint: 'Featured look shown in 5×5', values: ['2×6', '5×5', '13×4', '13×6'], selected: '5×5' }, { label: 'Closure length', hint: 'Featured look shown in 20 inch', values: ['18 inch', '20 inch', '22 inch'], selected: '20 inch' }],
      what: 'The hair itself: 3 Cambodian bundles (20, 20 and 22 inch) plus a matching 20 inch 5×5 closure.', hairOnly: 'No install is included. Take your bundles and closure to your own stylist to create the look.', care: 'Detangle gently and allow the hair to dry fully before storing.'
    },
    {
      id: 'loose-deep-wave-wig', name: 'Loose Deep Wave Wig', category: 'Wigs', categories: ['wigs'], price: 150, priceLabel: 'Units from $150', badge: 'Build your own', meta: 'Featured: 30 inch · 250 density', image: 'products.looseDeepWig', gallery: ['products.looseDeepWig', 'products.looseDeepBundles', 'products.bodywaveUnit'],
      subtitle: 'Choose the lace, length and fullness.', description: 'Start with the featured loose deep wave unit at 30 inch and 250 density. Choose your lace size, length and density to make the unit yours.',
      options: [{ label: 'Lace size', hint: 'Choose one', values: ['2×6', '5×5', '13×4', '13×6'], selected: '13×6' }, { label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '30 inch' }, { label: 'Density', hint: 'Choose your fullness', values: ['200', '250', '300', '350'], selected: '250' }],
      what: 'The wig unit itself. Choose one lace size, one length and one density above. Featured unit: loose deep wave, 30 inch and 250 density.', hairOnly: 'Wig unit only. House of Hair does not include styling or installation.', care: 'Use a wide-tooth comb or fingers to detangle. Refresh the curl pattern with water and a suitable leave-in product.'
    },
    {
      id: 'loose-deep-wave-bundles', name: 'Loose Deep Wave Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: '3 bundle set', meta: '3 bundles · 100g each · 12–30 inch', image: 'products.looseDeepBundles', gallery: ['products.looseDeepBundles', 'videos.looseDeepWaveBundles', 'products.bodywaveUnit', 'products.cambodianLook'],
      subtitle: 'Defined, bouncy waves with beautiful fullness.', description: 'Three loose deep wave bundles, 100g each. Available in lengths from 12 to 30 inch. Pick your length below and take the hair to your own stylist.',
      options: [{ label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '' }],
      what: '3 loose deep wave bundles, 100g each, in the length you select.', hairOnly: 'Hair only, no install. Take your bundles to your own stylist to have your look put in.', care: 'Detangle from the ends upward and keep the wave pattern moisturised.'
    },
    {
      id: 'bodywave-bundles', name: 'Bodywave Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: '100g each', meta: 'Cambodian raw or virgin hair', image: 'products.bodywaveBundles', gallery: ['products.bodywaveBundles', 'videos.bodywaveBundles', 'products.looseDeepBundles', 'products.straightBundles'],
      subtitle: 'Soft, glossy waves with natural movement.', description: 'Bodywave bundles, 100g each. Choose Cambodian Raw Hair or Cambodian Virgin Hair for the finish that suits you.',
      options: [{ label: 'Hair type', hint: 'Choose one', values: ['Cambodian Raw Hair', 'Cambodian Virgin Hair'], selected: '' }],
      what: 'Bodywave bundles, 100g each, in the hair type you select above.', hairOnly: 'House of Hair sells the hair, not the styling. Take your bundles to your own stylist.', care: 'Use moderate heat and detangle gently to keep the waves smooth.'
    },
    {
      id: 'straight-hair-bundles', name: 'Straight Hair Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: '100g each', meta: 'Bone straight or straight · 12–30 inch', image: 'products.straightBundles', gallery: ['products.straightBundles', 'videos.straightHairBundles', 'products.straightLook', 'products.bodywaveBundles'],
      subtitle: 'A sleek finish, smooth from weft to ends.', description: 'Straight hair bundles, 100g each, in Bone Straight or Straight. Choose your texture and length from 12 to 30 inch.',
      options: [{ label: 'Texture', hint: 'Choose one', values: ['Bone Straight', 'Straight'], selected: '' }, { label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '' }],
      what: 'Straight hair bundles, 100g each, in the texture and length you select above.', hairOnly: 'Hair only, no install. Take your bundles to your own stylist to have your look put in.', care: 'Wrap or tie the hair before bed and use heat protection when styling.'
    },
    {
      id: 'italian-curly-bundles', name: 'Italian Curly Bundles', category: 'Extensions', categories: ['extensions'], price: 85, priceLabel: 'Bundles from $85', badge: '100g each', meta: '12–30 inch · 100g per bundle', image: 'products.italianCurly', gallery: ['products.italianCurly', 'videos.italianCurlyBundles', 'products.looseDeepBundles', 'products.bodywaveBundles'],
      subtitle: 'Defined curls with bounce and shape.', description: 'Bouncy, defined Italian curly bundles, 100g per bundle. Available in lengths from 12 to 30 inch.',
      options: [{ label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '' }],
      what: 'Italian curly hair bundles, 100g per bundle, in the length you select above.', hairOnly: 'Hair only. Take your bundles to your own stylist to have your look put in.', care: 'Finger detangle and refresh the curl shape with water as needed.'
    },
    {
      id: 'human-braiding-hair', name: 'Human Hair for Braids', category: 'Braiding hair', categories: ['braiding'], price: 65, priceLabel: 'Hair from $65', badge: 'Reusable', meta: '14–24 inch · 100g', image: 'products.braidingHair', gallery: ['products.braidingHair', 'videos.humanBraidingHair', 'products.italianCurly', 'products.looseDeepBundles'],
      subtitle: 'A softer upgrade for boho, knotless and goddess braids.', description: '100% human hair for braids in 14 to 24 inch. Available in textures including Loose Deep, Deep Wave and Curly. Soft, natural and reusable.',
      options: [{ label: 'Texture', hint: 'Choose one', values: ['Loose Deep', 'Deep Wave', 'Curly'], selected: '' }, { label: 'Length', hint: '14 to 24 inch', values: ['14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch'], selected: '' }],
      what: '100g of human braiding hair in the texture and length you select above.', hairOnly: 'Hair only, no braiding. Take it to your own braider to have your style put in.', care: 'Wash gently, condition and dry fully before storing for another wear.'
    },
    {
      id: 'pre-coloured-bundles', name: 'Pre-Coloured Bundles', category: 'Colour', categories: ['color', 'extensions'], price: 120, priceLabel: 'From $120', badge: 'Colour edit', meta: 'Blonde ombre · honey blonde · more', image: 'products.blondeWig', gallery: ['products.blondeWig', 'products.straightBundles', 'products.looseDeepBundles'],
      subtitle: 'A shade with a little more character.', description: 'Pre-coloured 100% human hair in rich, dimensional shades. Choose a blonde ombre, honey blonde, balayage tone or a bold fashion colour.',
      options: [{ label: 'Shade', hint: 'Choose your colour', values: ['Blonde Ombre', 'Honey Blonde', 'Balayage Tone', 'Jet Black', 'Bold Fashion Colour'], selected: '' }, { label: 'Length', hint: '12 to 30 inch', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'], selected: '' }],
      what: 'Pre-coloured 100% human hair bundles in the shade and length you select above.', hairOnly: 'Hair only, no installation. Take your bundles to your own stylist to create your look.', care: 'Use colour-safe shampoo and conditioner. Keep heat moderate to protect the colour and finish.'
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
    else cart.push({ signature, id: product.id, title: product.name, image: getImage(product.image), price: product.price, priceLabel: product.priceLabel, options, quantity });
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
      itemsContainer.innerHTML = '<div class="cart-empty">Your bag is waiting for something good.</div>';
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

  function cardMarkup(product) {
    return `<article class="product-card">
      <a class="product-card-media" href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHtml(product.name)}">
        <img src="${escapeHtml(getImage(product.image))}" alt="${escapeHtml(product.name)}" loading="lazy">
      </a>
      <button class="product-quick-add" type="button" data-product-options="${escapeHtml(product.id)}">Choose options <i class="fa-solid fa-arrow-right"></i></button>
      <div class="product-card-info"><div class="product-card-text"><span class="product-card-category">${escapeHtml(product.category)}</span><a class="product-card-title" href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a><p class="product-card-meta">${escapeHtml(product.meta)}</p></div><span class="product-card-price">${escapeHtml(product.priceLabel)}</span></div>
    </article>`;
  }

  function renderHome() {
    const homeGrid = document.querySelector('[data-home-products]');
    if (homeGrid) homeGrid.innerHTML = products.filter((product) => !product.id.includes('look')).slice(0, 4).map(cardMarkup).join('');
    const lookTrack = document.querySelector('[data-looks-track]');
    if (lookTrack) {
      lookTrack.innerHTML = clientLooks.map((look, index) => {
        const gallery = getImage(look.gallery) || [];
        const leadImage = gallery.find((src) => !isVideoUrl(src)) || '';
        const momentCount = gallery.length;
        const lookNumber = String(index + 1).padStart(2, '0');
        return `
        <a class="look-card" href="product.html?id=${encodeURIComponent(look.product)}" aria-label="View ${escapeHtml(look.title)}">
          <div class="look-card-media">
            <img src="${escapeHtml(leadImage)}" alt="${escapeHtml(look.title)} client look" loading="lazy">
            <span class="look-card-index">HOUSE LOOK ${lookNumber}</span>
            <span class="look-card-count">${String(momentCount).padStart(2, '0')} MOMENTS</span>
          </div>
          <div class="look-card-copy">
            <span class="look-card-kicker">CLIENT LOOK</span>
            <div class="look-card-titleline">
              <h3>${escapeHtml(look.title)}</h3>
              <span class="look-card-arrow"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
            </div>
            <span class="look-card-detail">${escapeHtml(look.label)}</span>
          </div>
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
    const gallery = product.gallery?.length ? product.gallery.map(getImage).filter(Boolean) : [getImage(product.image)];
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
        <details><summary>Hair only, no install</summary><p>${escapeHtml(product.hairOnly)}</p></details>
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
      lines.push('', 'Please confirm availability and final pricing.');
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
    setupCustomForm();
  }

  init();
})();
