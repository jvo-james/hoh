(() => {
  'use strict';
  const grid = document.querySelector('[data-gallery-grid]');
  if (!grid) return;
  const viewer = document.querySelector('[data-gallery-viewer]');
  const viewerMedia = document.querySelector('[data-gallery-viewer-media]');
  const viewerTitle = document.querySelector('[data-gallery-viewer-title]');
  const viewerCopy = document.querySelector('[data-gallery-viewer-copy]');
  const viewerCategory = document.querySelector('[data-gallery-viewer-category]');
  const viewerLink = document.querySelector('[data-gallery-viewer-link]');
  const emptyState = document.querySelector('[data-gallery-empty]');
  const buttons = [...document.querySelectorAll('[data-gallery-filter]')];
  const results = document.querySelector('[data-gallery-results]');
  const total = document.querySelector('[data-gallery-total]');
  const categoryLabel = (category) => ({
    client: 'CLIENT LOOK', texture: 'WIG & TEXTURE', bundles: 'BUNDLES', colour: 'COLOUR', studio: 'BEHIND THE SCENES',
    'client-video': 'CLIENT VIDEO', 'texture-video': 'TEXTURE VIDEO', 'bundle-video': 'BUNDLE VIDEO'
  }[category] || 'HOUSE OF HAIR');
  const productFor = (file, category) => {
    const name = String(file || '').split('/').pop().toLowerCase();
    if (/^a[1-4]/.test(name)) return ['bodywave-frontal-unit', 'Bodywave frontal unit'];
    if (/^b[1-8]/.test(name)) return ['straight-sew-in-look', 'Straight sew-in look'];
    if (/^c[1-2]/.test(name)) return ['chestnut-straight-wig', 'Ombre brown straight unit'];
    if (/^d[1-4]/.test(name)) return ['italian-curly-bundles', 'Italian curly'];
    if (/^e[1-7]/.test(name)) return ['loose-deep-wave-wig', 'Pineapple wave wig'];
    if (/^f[1-5]/.test(name)) return ['blonde-ombre-wig', 'Blonde ombre wig'];
    if (/^g[1-7]/.test(name)) return ['bodywave-frontal-unit', 'Bodywave frontal unit'];
    if (/^h[1-2]/.test(name)) return ['italian-curly-bundles', 'Italian curly bundles'];
    if (/^i[1-4]/.test(name)) return ['bodywave-bundles', 'Bodywave bundles'];
    if (/^j[1-4]/.test(name)) return ['loose-deep-wave-bundles', 'Boho bundles'];
    if (/^m[1-3]/.test(name)) return ['kinky-curly-wig', 'Kinky curly wig'];
    if (/^n[1-2]/.test(name)) return ['auburn-bodywave-wig', 'Auburn bodywave wig'];
    if (/^o\./.test(name)) return ['loose-wave-bundles', 'Loose wave bundles'];
    if (/^p\./.test(name)) return ['afro-kinky-wig', 'Afro kinky wig'];
    if (/^q\./.test(name)) return ['deep-wave-bundles', 'Deep wave bundles'];
    if (category === 'bundles' || category === 'bundle-video') return ['bodywave-bundles', 'Browse bundles'];
    return ['bodywave-frontal-unit', 'Browse wigs'];
  };
  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const render = (library) => {
    const photos = (library.photos || []).map((item) => ({ ...item, mediaType: 'photo' }));
    const videos = (library.videos || []).map((item) => ({ ...item, mediaType: 'video' }));
    const all = [...photos, ...videos].filter((item) => item.file);
    grid.innerHTML = all.map((item, index) => {
      const [productId, productName] = productFor(item.file, item.category);
      const media = item.mediaType === 'video'
        ? `<video muted loop playsinline preload="metadata" aria-label="${safe(item.alt || item.title)}"><source src="${safe(item.file)}" type="video/mp4"></video><span class="media-play" aria-hidden="true"><i class="fa-solid fa-play"></i></span>`
        : `<img src="${safe(item.file)}" alt="${safe(item.alt || item.title)}" loading="lazy" decoding="async">`;
      return `<button class="media-card ${item.mediaType === 'video' ? 'is-video' : 'is-photo'}" type="button" data-gallery-open="${index}" data-media-kind="${item.mediaType}" data-media-category="${safe(item.category)}" aria-label="View details for ${safe(item.title)}">
        <span class="media-card-visual">${media}<span class="media-card-view">View details</span></span>
        <span class="media-card-caption"><span>${categoryLabel(item.category)}</span><strong>${safe(item.title)}</strong></span>
        <span class="media-card-product" data-product="${productId}">${safe(productName)}</span>
      </button>`;
    }).join('') || '<p class="gallery-no-media">The gallery is being refreshed. Please check back soon.</p>';
    grid.querySelectorAll('img').forEach((image) => image.addEventListener('error', () => image.closest('.media-card')?.classList.add('media-unavailable'), { once: true }));
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {}); else target.pause();
    }), { threshold: 0.18 }) : null;
    grid.querySelectorAll('video').forEach((video) => observer ? observer.observe(video) : video.play().catch(() => {}));
    if (total) total.textContent = `${photos.length} photos · ${videos.length} videos`;
    const matches = (item, filter) => filter === 'all' ||
      (filter === 'videos' && item.mediaType === 'video') ||
      (filter === 'client' && ['client', 'client-video'].includes(item.category)) ||
      (filter === 'texture' && ['texture', 'texture-video'].includes(item.category)) ||
      (filter === 'bundles' && ['bundles', 'colour', 'bundle-video'].includes(item.category)) ||
      (filter === 'studio' && item.category === 'studio');
    const update = (filter) => {
      let count = 0;
      grid.querySelectorAll('[data-gallery-open]').forEach((node) => {
        const visible = matches(all[Number(node.dataset.galleryOpen)], filter);
        node.hidden = !visible;
        if (visible) count++;
      });
      buttons.forEach((button) => {
        const active = button.dataset.galleryFilter === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (results) results.textContent = filter === 'all' ? `Showing all ${count} pieces` : `Showing ${count} ${count === 1 ? 'piece' : 'pieces'}`;
      if (emptyState) emptyState.hidden = count > 0;
    };
    buttons.forEach((button) => button.addEventListener('click', () => update(button.dataset.galleryFilter)));
    update('all');
    const openViewer = (item) => {
      const [productId, productName] = productFor(item.file, item.category);
      viewerTitle.textContent = item.title || productName;
      viewerCategory.textContent = categoryLabel(item.category);
      viewerCopy.textContent = `${item.alt || productName + ' from House of Hair.'} Find this style and see available options in the shop.`;
      viewerLink.href = `product.html?id=${encodeURIComponent(productId)}`;
      viewerLink.textContent = `Shop ${productName}`;
      viewerMedia.innerHTML = item.mediaType === 'video'
        ? `<video controls autoplay playsinline src="${safe(item.file)}">Your browser does not support this video.</video>`
        : `<img src="${safe(item.file)}" alt="${safe(item.alt || item.title)}">`;
      viewer.classList.add('is-open');
      viewer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('gallery-viewer-open');
      viewer.querySelector('[data-gallery-close]')?.focus();
    };
    const closeViewer = () => {
      viewer.classList.remove('is-open');
      viewer.setAttribute('aria-hidden', 'true');
      viewerMedia.innerHTML = '';
      document.body.classList.remove('gallery-viewer-open');
    };
    grid.addEventListener('click', (event) => {
      const card = event.target.closest('[data-gallery-open]');
      if (card) openViewer(all[Number(card.dataset.galleryOpen)]);
    });
    viewer.querySelectorAll('[data-gallery-close]').forEach((button) => button.addEventListener('click', closeViewer));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && viewer.classList.contains('is-open')) closeViewer();
    });
  };
  const library = window.HOH_IMAGES?.gallery;
  if (library?.photos?.length || library?.videos?.length) render(library);
  else fetch('MEDIA-MANIFEST.json').then((response) => {
    if (!response.ok) throw new Error('Gallery media list could not be loaded');
    return response.json();
  }).then(render).catch(() => {
    grid.innerHTML = '<p class="gallery-no-media">We could not load the gallery just now. Please refresh the page.</p>';
  });
})();
