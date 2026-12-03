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
  const card = (item) => {
    const label = categoryLabel(item.category);
    const media = item.mediaType === 'video'
      ? `<video controls autoplay muted loop playsinline webkit-playsinline preload="metadata" aria-label="${safe(item.alt)}" data-gallery-video><source src="${safe(item.file)}" type="video/mp4">Your browser does not support this video.</video>`
      : `<a class="media-card-image" href="${safe(item.file)}" target="_blank" rel="noopener" aria-label="Open full image: ${safe(item.title)}"><img src="${safe(item.file)}" alt="${safe(item.alt)}" loading="lazy" decoding="async"></a>`;
    return `<figure class="media-card ${item.mediaType === 'video' ? 'is-video' : 'is-photo'}" data-media-kind="${item.mediaType}" data-media-category="${safe(item.category)}">${media}<figcaption><span>${label}</span><h2>${safe(item.title)}</h2></figcaption></figure>`;
  };
  grid.innerHTML = all.map(card).join('');
  const galleryVideos = [...grid.querySelectorAll('video[data-gallery-video]')];
  const playGalleryVideo = (video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const playback = video.play();
    if (playback && typeof playback.catch === 'function') {
      playback.catch((error) => {
        // Controls are already visible; this records the browser's autoplay
        // decision without replacing the actual video with a still image.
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
