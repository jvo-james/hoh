const asNumber = value => Number.isFinite(Number(value)) ? Number(value) : 0;

/** Return an image URL from a product, preferring the selected variant if supplied. */
export function imageForLine(product, line = {}) {
  const variant = (product?.variants || []).find(item =>
    String(item.name || '').toLowerCase() === String(line.colour || '').toLowerCase());
  const candidate = variant?.image || variant?.imageUrl ||
    (Array.isArray(product?.images) ? product.images[0] : null) ||
    product?.image || product?.imageUrl || '';
  return typeof candidate === 'string' ? candidate : (candidate?.url || '');
}

/**
 * Produces a Firestore update for tracked inventory. Products without an
 * explicit stock field remain untracked and are left unchanged.
 */
export function adjustInventory(product, lines, action = 'reserve') {
  const quantity = (lines || []).reduce((sum, line) => sum + Math.max(0, Math.floor(asNumber(line.quantity))), 0);
  const delta = action === 'reserve' ? -quantity : quantity;
  const update = {};
  const hasTopLevelStock = product && Object.prototype.hasOwnProperty.call(product, 'stock');
  const hasInventoryQuantity = product?.inventory && Object.prototype.hasOwnProperty.call(product.inventory, 'quantity');
  if (hasTopLevelStock) {
    const current = asNumber(product.stock);
    if (delta < 0 && current < quantity) throw new Error(`There is not enough stock available for ${product.name || 'one of your items'}.`);
    update.stock = Math.max(0, current + delta);
  } else if (hasInventoryQuantity) {
    const current = asNumber(product.inventory.quantity);
    if (delta < 0 && current < quantity) throw new Error(`There is not enough stock available for ${product.name || 'one of your items'}.`);
    update['inventory.quantity'] = Math.max(0, current + delta);
  }
  return update;
}
