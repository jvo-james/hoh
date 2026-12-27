const money = value => Math.round((Number(value) || 0) * 100) / 100;

/**
 * Calculates line totals using a product's configured deal when present.
 * Supported product deal fields: dealPrice, salePrice, discountPrice or
 * deal.discountPrice. Products without a configured deal use their normal price.
 */
export function calculateDealPricing(lines, productById) {
  const lineTotals = lines.map(line => {
    const product = productById.get(line.id);
    const regular = Number(product?.price || 0);
    const deal = Number(product?.dealPrice ?? product?.salePrice ??
      product?.discountPrice ?? product?.deal?.discountPrice);
    const unitPrice = Number.isFinite(deal) && deal > 0 && deal < regular ? deal : regular;
    return money(unitPrice * Number(line.quantity || 1));
  });
  const subtotal = money(lineTotals.reduce((sum, value) => sum + value, 0));
  const deals = [];
  lines.forEach(line => {
    const product = productById.get(line.id);
    const dealPrice = Number(product?.dealPrice ?? product?.salePrice ??
      product?.discountPrice ?? product?.deal?.discountPrice);
    if (dealPrice > 0 && dealPrice < Number(product?.price || 0)) {
      deals.push({ productId: line.id, name: product.name || '', quantity: Number(line.quantity || 1),
        regularPrice: Number(product.price), dealPrice, savings: money((Number(product.price) - dealPrice) * Number(line.quantity || 1)) });
    }
  });
  return { lineTotals, subtotal, deals };
}
