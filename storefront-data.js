(() => {
  const ready = (async () => {
    let products = [];
    try {
      const response = await fetch('/api/store-data', { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Live catalogue unavailable');
      const data = await response.json();
      products = Array.isArray(data.products) ? data.products : [];
      window.SHOPSEY_SOCIALS = data.socials || {};
    } catch (error) {
      try {
        const response = await fetch('/catalogue-fallback.json');
        if (response.ok) products = await response.json();
      } catch (fallbackError) { console.warn('[House of Hair] Catalogue could not be loaded.', fallbackError); }
    }
    window.SHOPSEY_PRODUCTS = products.filter(product => product && product.isActive !== false && product.active !== false);
    window.SHOPSEY_CATALOG_READY = true;
    window.dispatchEvent(new CustomEvent('shopsey-catalog-ready', { detail: window.SHOPSEY_PRODUCTS }));
    return true;
  })();
  window.SHOPSEY_FIREBASE_READY = ready;
})();
