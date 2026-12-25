(() => {
  'use strict';

  const library = window.HOH_IMAGES?.gallery || { photos: [], videos: [] };
  const grid = document.querySelector('[data-gallery-grid]');
  if (!grid) return;

  const photos = (library.photos || []).map((item) => ({ ...item, mediaType: 'photo' }));
  const videos = (library.videos || []).map((item) => ({ ...item, mediaType: 'video' }));
  const all = [...photos, ...videos];

  const categoryLabel = (category) => ({
    client: 'CLIENT LOOK',
    texture: 'WIG / TEXTURE',
    bundles: 'BUNDLES',
    colour: 'COLOUR',
    studio: 'STUDIO',
    'client-video': 'CLIENT VIDEO',
    'texture-video': 'TEXTURE VIDEO',
    'bundle-video': 'BUNDLE VIDEO'
  }[category] || 'HOUSE OF HAIR');

  const productDetails = {
    'bodywave-frontal-unit': 'Long, flowing body waves with a smooth finish. Choose the lace size, length and density on the product page.',
    'straight-sew-in-look': 'Straight hair for a sleek sew-in. Choose the bundle length, bundle count and closure option on the product page.',
    'chestnut-straight-wig': 'A straight unit in a warm ombre brown shade. You can choose the lace size, length and density.',
    'deep-curly-wig': 'A full curl pattern with plenty of definition. Choose the lace size, length and density for the amount of volume you like.',
    'loose-deep-wave-wig': 'Pineapple waves with a full, springy pattern. Choose your lace size, length and density.',
    'blonde-ombre-wig': 'A blonde ombre finish with darker roots. Choose the lace size, length and density on the product page.',
    'loose-wave-frontal-unit': 'A body wave frontal unit with a soft, flowing pattern. Choose the lace size, length and density.',
    'italian-curly-bundles': 'Italian curly bundles with a defined pattern and natural volume. Choose your length and how many bundles you need.',
    'bodywave-bundles': 'Bodywave bundles with a soft S-shaped pattern. Choose the length and bundle count for your install.',
    'loose-deep-wave-bundles': 'Boho bundles, approximately 95–98 g each. Choose your length, shade and whether you need one bundle or a set.',
    'kinky-curly-wig': 'A dense kinky-curly unit with tight, defined texture. Choose your lace size, length and density.',
    'auburn-bodywave-wig': 'A warm auburn-brown unit with a smooth bodywave pattern. Choose the lace size, length and density.',
    'loose-wave-bundles': 'Loose wave bundles with soft movement. Choose your length and bundle count.',
    'afro-kinky-wig': 'A full afro-kinky texture. Choose your lace size, length and density.'
  };

  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  const card = (item, index) => {
    const label = categoryLabel(item.category);
    const media = item.mediaType === 'video'
      ? `<video autoplay muted loop playsinline webkit-playsinline preload="metadata" disablepictureinpicture aria-label="${safe(item.alt)}" data-gallery-video><source src="${safe(item.file)}" type="video/mp4"></video>`
      : `<img src="${safe(item.file)}" alt="${safe(item.alt)}" loading="lazy" decoding="async">`;
    return `<figure class="media-card ${item.mediaType === 'video' ? 'is-video' : 'is-photo'}" data-media-kind="${item.mediaType}" data-media-category="${safe(item.category)}" data-product-id="${safe(item.productId)}">
      <button class="media-card-trigger" type="button" data-gallery-open="${index}" aria-label="See details for ${safe(item.title)}">
        ${media}
        <span class="media-view-label">View look</span>
      </button>
      <figcaption><span>${label}</span><h2>${safe(item.title)}</h2></figcaption>
    </figure>`;
  };

  grid.innerHTML = all.map(card).join('');

  const modal = document.querySelector('[data-gallery-modal]');
  const modalMedia = modal?.querySelector('[data-gallery-detail-media]');
  const modalCategory = modal?.querySelector('[data-gallery-detail-category]');
  const modalTitle = modal?.querySelector('[data-gallery-detail-title]');
  const modalDescription = modal?.querySelector('[data-gallery-detail-description]');
  const productLink = modal?.querySelector('[data-gallery-product-link]');
  const closeButtons = [...(modal?.querySelectorAll('[data-gallery-close]') || [])];
  let lastTrigger = null;

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('gallery-detail-open');
    if (modalMedia) modalMedia.replaceChildren();
    lastTrigger?.focus();
  };

  const openModal = (item, trigger) => {
    if (!modal || !modalMedia) return;
    lastTrigger = trigger;
    modalCategory.textContent = categoryLabel(item.category);
    modalTitle.textContent = item.title;
    modalDescription.textContent = productDetails[item.productId] || 'See the matching product for available lengths and options.';
    productLink.href = `product.html?id=${encodeURIComponent(item.productId || '')}`;
    productLink.textContent = 'Shop this item';

    modalMedia.replaceChildren();
    if (item.mediaType === 'video') {
      const video = document.createElement('video');
      video.src = item.file;
      video.controls = false;
      video.removeAttribute('controls');
      video.muted = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', item.alt || item.title);
      modalMedia.appendChild(video);
      video.play().catch(() => {});
    } else {
      const image = document.createElement('img');
      image.src = item.file;
      image.alt = item.alt || item.title;
      image.decoding = 'async';
      modalMedia.appendChild(image);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('gallery-detail-open');
    modal.querySelector('.gallery-detail-close')?.focus();
  };

  grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-gallery-open]');
    if (!trigger) return;
    const item = all[Number(trigger.dataset.galleryOpen)];
    if (item) openModal(item, trigger);
  });
  closeButtons.forEach((button) => button.addEventListener('click', closeModal));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal?.classList.contains('is-open')) closeModal();
  });

  const galleryVideos = [...grid.querySelectorAll('video[data-gallery-video]')];
  const playGalleryVideo = (video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const playback = video.play();
    if (playback && typeof playback.catch === 'function') {
      playback.catch(() => {
        video.dataset.autoplayBlocked = 'true';
      });
    }
  };

  galleryVideos.forEach((video) => {
    video.addEventListener('error', () => { video.dataset.videoState = 'error'; });
    video.addEventListener('loadeddata', () => { video.dataset.videoState = 'ready'; });
    video.controls = false;
    video.removeAttribute('controls');
  });

  if ('IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) playGalleryVideo(video);
        else video.pause();
      });
    }, { threshold: 0.2 });
    galleryVideos.forEach((video) => videoObserver.observe(video));
  } else {
    galleryVideos.forEach(playGalleryVideo);
  }

  const buttons = [...document.querySelectorAll('[data-gallery-filter]')];
  const results = document.querySelector('[data-gallery-results]');
  const total = document.querySelector('[data-gallery-total]');

  if (total) total.textContent = `${photos.length} photos · ${videos.length} videos`;

  const filterMatches = (item, filter) => {
    if (filter === 'all') return true;
    if (filter === 'videos') return item.mediaType === 'video';
    if (filter === 'client') return item.category === 'client' || item.category === 'client-video';
    if (filter === 'texture') return item.category === 'texture' || item.category === 'texture-video';
    if (filter === 'bundles') return item.category === 'bundles' || item.category === 'bundle-video';
    if (filter === 'studio') return item.category === 'studio';
    return true;
  };

  const update = (filter) => {
    let count = 0;
    grid.querySelectorAll('.media-card').forEach((node, index) => {
      const visible = filterMatches(all[index], filter);
      node.hidden = !visible;
      if (visible) count += 1;
    });
    buttons.forEach((button) => {
      const active = button.dataset.galleryFilter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (results) {
      results.textContent = filter === 'all'
        ? `Showing all ${count} photos and videos`
        : `Showing ${count} ${count === 1 ? 'item' : 'items'}`;
    }
  };

  buttons.forEach((button) => button.addEventListener('click', () => update(button.dataset.galleryFilter)));
  update('all');
})();
