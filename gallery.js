(() => {
  'use strict';
  const library = window.HOH_IMAGES?.gallery || { photos: [], videos: [] };
  const grid = document.querySelector('[data-gallery-grid]');
  if (!grid) return;
  const photos = (library.photos || []).map((item) => ({ ...item, mediaType: 'photo' }));
  const videos = (library.videos || []).map((item) => ({ ...item, mediaType: 'video' }));
  const all = [...photos, ...videos];
  const categoryLabel = (category) => ({
    client: 'CLIENT LOOK', texture: 'WIG / TEXTURE', bundles: 'BUNDLES', colour: 'COLOUR RANGE', studio: 'STUDIO MOMENT',
    'client-video': 'CLIENT VIDEO', 'texture-video': 'TEXTURE VIDEO', 'bundle-video': 'BUNDLE VIDEO'
  }[category] || 'HOUSE MEDIA');
  const filterMatches = (item, filter) => {
    if (filter === 'all') return true;
    if (filter === 'videos') return item.mediaType === 'video';
    if (filter === 'client') return item.category === 'client' || item.category === 'client-video';
    if (filter === 'texture') return item.category === 'texture' || item.category === 'texture-video';
    if (filter === 'bundles') return item.category === 'bundles' || item.category === 'colour' || item.category === 'bundle-video';
    if (filter === 'studio') return item.category === 'studio';
    return true;
  };
  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

  const productFor = (item) => {
    const title = String(item.title || '').toLowerCase();
    if (/body.?wave/.test(title)) return 'bodywave-frontal-unit';
    if (/straight/.test(title)) return 'straight-sew-in-look';
    if (/chestnut|ombre brown/.test(title)) return 'chestnut-straight-wig';
    if (/boho|loose deep/.test(title)) return 'loose-deep-wave-bundles';
    if (/pineapple/.test(title)) return 'loose-deep-wave-wig';
    if (/italian|deep curl/.test(title)) return 'deep-wave-bundles';
    if (/bundle/.test(title)) return 'bodywave-bundles';
    if (/blonde/.test(title)) return 'blonde-ombre-wig';
    return 'bodywave-frontal-unit';
  };
  const card = (item, index) => {
    const label = categoryLabel(item.category);
    const media = item.mediaType === 'video'
      ? `<video muted loop playsinline preload="metadata" aria-label="${safe(item.alt)}" data-gallery-video><source src="${safe(item.file)}" type="video/mp4"></video>`
      : `<img src="${safe(item.file)}" alt="${safe(item.alt)}" loading="lazy" decoding="async">`;
    return `<button class="media-card gallery-open ${item.mediaType === 'video' ? 'is-video' : 'is-photo'}" type="button" data-gallery-open="${index}" aria-label="View details for ${safe(item.title)}"><span class="gallery-media">${media}</span><span class="gallery-caption"><span>${label}</span><strong>${safe(item.title)}</strong><small>View this look</small></span></button>`;
  };
  grid.innerHTML = all.map(card).join('');
  const detail = document.createElement('div');
  detail.className = 'gallery-detail';
  detail.hidden = true;
  detail.setAttribute('role', 'dialog');
  detail.setAttribute('aria-modal', 'true');
  detail.innerHTML = `<div class="gallery-detail-backdrop" data-gallery-close></div><section class="gallery-detail-panel"><button class="gallery-detail-close" type="button" data-gallery-close aria-label="Close details">×</button><div class="gallery-detail-visual"></div><div class="gallery-detail-copy"><span class="gallery-detail-kicker"></span><h2></h2><p></p><a class="button button-dark gallery-product-link" href="#">View this hair</a></div></section>`;
  document.body.append(detail);
  const openDetail = (item) => {
    const visual = detail.querySelector('.gallery-detail-visual');
    visual.innerHTML = item.mediaType === 'video'
      ? `<video controls autoplay playsinline src="${safe(item.file)}"></video>`
      : `<img src="${safe(item.file)}" alt="${safe(item.alt)}">`;
    detail.querySelector('.gallery-detail-kicker').textContent = categoryLabel(item.category);
    detail.querySelector('.gallery-detail-copy h2').textContent = item.title || 'A House of Hair look';
    detail.querySelector('.gallery-detail-copy p').textContent = item.mediaType === 'video'
      ? 'A closer look at the movement, texture and finish. See the matching hair details and decide if this is your next look.'
      : 'A real look from the House of Hair collection. Take a closer look at the texture and finish, then view the matching hair details.';
    detail.querySelector('.gallery-product-link').href = `product.html?id=${encodeURIComponent(productFor(item))}`;
    detail.hidden = false;
    document.body.classList.add('drawer-open');
  };
  const closeDetail = () => {
    detail.hidden = true;
    detail.querySelector('.gallery-detail-visual').innerHTML = '';
    document.body.classList.remove('drawer-open');
  };
  grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-gallery-open]');
    if (trigger) openDetail(all[Number(trigger.dataset.galleryOpen)]);
  });
  detail.addEventListener('click', (event) => { if (event.target.closest('[data-gallery-close]')) closeDetail(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !detail.hidden) closeDetail(); });
  const galleryVideos = [...grid.querySelectorAll('video[data-gallery-video]')];
  const playGalleryVideo = (video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const playback = video.play();
    if (playback && typeof playback.catch === 'function') {
      playback.catch((error) => {
        // Keep the video clean and control-free when autoplay is blocked.
        video.dataset.autoplayBlocked = 'true';
        video.dataset.playbackError = error?.name || 'PlaybackError';
      });
    }
  };
  galleryVideos.forEach((video) => {
    video.addEventListener('error', () => {
      video.dataset.videoState = 'error';
      video.dataset.playbackError = video.error?.code || 'MediaError';
    });
    video.addEventListener('loadeddata', () => { video.dataset.videoState = 'ready'; });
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
  const update = (filter) => {
    let count = 0;
    grid.querySelectorAll('.media-card').forEach((node, index) => {
      const item = all[index];
      const visible = filterMatches(item, filter);
      node.hidden = !visible;
      if (visible) count++;
    });
    buttons.forEach((button) => {
      const active = button.dataset.galleryFilter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (results) results.textContent = filter === 'all' ? `Showing all ${count} media items` : `Showing ${count} ${count === 1 ? 'item' : 'items'}`;
  };
  buttons.forEach((button) => button.addEventListener('click', () => update(button.dataset.galleryFilter)));
  update('all');
})();


/* Gallery presentation */
