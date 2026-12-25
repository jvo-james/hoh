(() => {
  const resolveImage = (path) => String(path || '').split('.').reduce((value, key) => value?.[key], window.HOH_IMAGES);
  document.querySelectorAll('[data-image]').forEach(img => { const source = resolveImage(img.dataset.image); if (source) img.src = source; });
  const menu = document.getElementById('mobile-menu');
  const scrim = document.querySelector('[data-menu-scrim]');
  const toggle = document.getElementById('menu-toggle');
  const closeMenu = () => {
    menu?.classList.remove('is-open');
    scrim?.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  };
  toggle?.addEventListener('click', () => {
    const open = !menu?.classList.contains('is-open');
    menu?.classList.toggle('is-open', open);
    scrim?.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
  });
  scrim?.addEventListener('click', closeMenu);
  document.querySelectorAll('[data-close-menu], .mobile-nav-links a, .mobile-nav-bottom a').forEach(el => el.addEventListener('click', closeMenu));
  document.querySelector('.drawer-close')?.addEventListener('click', () => {
    document.getElementById('cart-drawer')?.classList.remove('is-open');
    document.getElementById('cart-drawer')?.setAttribute('aria-hidden', 'true');
    document.getElementById('drawer-backdrop')?.classList.remove('is-active');
    document.body.classList.remove('no-scroll');
  });
  document.getElementById('drawer-backdrop')?.addEventListener('click', () => {
    document.getElementById('cart-drawer')?.classList.remove('is-open');
    document.getElementById('cart-drawer')?.setAttribute('aria-hidden', 'true');
    document.getElementById('drawer-backdrop')?.classList.remove('is-active');
    document.body.classList.remove('no-scroll');
  });
  document.querySelectorAll('[data-year], #year').forEach(node => node.textContent = new Date().getFullYear());
})();
