'use strict';
const { FieldValue, db, stripe, response, parseBody, nextHumanNumber, siteUrl, normalizeStorefrontProduct } = require('./lib/shared');
const { isWigProduct, getWigOptionGroups, calculateWigPrice } = require('./lib/wig-pricing');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return response(405, { error: 'Use POST.' }, { Allow: 'POST' });
  try {
    const body = parseBody(event);
    const customer = {
      name: String(body.customer?.name || '').trim(),
      email: String(body.customer?.email || '').trim().toLowerCase(),
      phone: String(body.customer?.phone || '').trim()
    };
    if (!customer.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) || !customer.phone) return response(400, { error: 'Please check your name, email and phone number.' });
    const cart = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
    if (!cart.length) return response(400, { error: 'Your shopping bag is empty.' });
    const database = db();
    const products = await Promise.all(cart.map((line) => database.collection('products').doc(String(line.id || '')).get()));
    const orderItems = [];
    let subtotalCents = 0;
    for (let index = 0; index < cart.length; index += 1) {
      const snapshot = products[index];
      const line = cart[index];
      if (!snapshot.exists) return response(400, { error: 'One of the products in your bag is no longer available. Refresh the shop and try again.' });
      const product = normalizeStorefrontProduct({ id: snapshot.id, ...snapshot.data() });
      if (product.isActive === false) return response(400, { error: 'One of the products in your bag is no longer available. Refresh the shop and try again.' });
      const quantity = Math.max(1, Math.min(20, Math.trunc(Number(line.quantity) || 1)));
      const options = line.options && typeof line.options === 'object' ? line.options : {};
      const wigProduct = isWigProduct(product);
      const optionGroups = wigProduct ? getWigOptionGroups(product, options) : (product.options || []);
      for (const group of optionGroups) {
        const chosen = options[group.label];
        if (!chosen) return response(400, { error: `Please choose ${group.label.toLowerCase()} for ${product.name}.` });
        if (!(group.values || []).includes(chosen)) return response(400, { error: `Please select a valid ${group.label.toLowerCase()} for ${product.name}.` });
      }
      const wigPrice = wigProduct ? calculateWigPrice(product, options) : null;
      if (wigProduct && !wigPrice) return response(400, { error: `That lace size, length and density combination is not available for ${product.name}. Please update your bag.` });
      const bundleGroup = (product.options || []).find((group) => group.label === 'Bundle set');
      const bundleCount = bundleGroup ? Math.max(1, Number(String(options['Bundle set'] || '1 bundle').match(/\d+/)?.[0]) || 1) : 1;
      const unitPriceCents = Math.round((wigProduct ? wigPrice.salePrice : (Number(product.price || 0) * bundleCount)) * 100);
      const compareAtPriceCents = wigProduct ? Math.round(wigPrice.compareAtPrice * 100) : null;
      const lineTotalCents = unitPriceCents * quantity;
      subtotalCents += lineTotalCents;
      const primaryImage = Array.isArray(product.images) ? product.images[0]?.url || '' : '';
      orderItems.push({
        productId: snapshot.id, name: product.name, image: primaryImage,
        quantity, options, unitPriceCents, compareAtPriceCents, lineTotalCents
      });
    }
    const configuredShipping = Number(process.env.STRIPE_SHIPPING_AMOUNT_CENTS || 0);
    const shippingAmountCents = Number.isFinite(configuredShipping) ? Math.max(0, Math.round(configuredShipping)) : 0;
    const totalAmountCents = subtotalCents + shippingAmountCents;
    const orderNumber = await nextHumanNumber('orderCounter', 'HOH-');
    const address = {
      address1: String(body.address?.address1 || '').trim(), address2: String(body.address?.address2 || '').trim(),
      city: String(body.address?.city || '').trim(), state: String(body.address?.state || '').trim(),
      postalCode: String(body.address?.postalCode || '').trim(), country: String(body.address?.country || '').trim(),
      deliveryNotes: String(body.address?.deliveryNotes || '').trim(), shippingPreference: String(body.address?.shippingPreference || 'Standard shipping').trim()
    };
    if (!address.address1 || !address.city || !address.country) return response(400, { error: 'Please add your delivery address, city and country.' });
    const order = {
      orderNumber, customer, address, items: orderItems, marketingOptIn: body.marketingConsent === true,
      subtotalCents, shippingAmountCents, totalAmountCents, currency: 'usd',
      status: 'Awaiting payment', paymentStatus: 'unpaid',
      orderNotes: String(body.orderNotes || '').trim(),
      createdAt: FieldValue.serverTimestamp(),
      statusHistory: [{ status: 'Awaiting payment', at: new Date().toISOString(), note: 'Order created; waiting for secure Stripe payment.' }]
    };
    const orderRef = await database.collection('orders').add(order);
    try {
      const lineItems = orderItems.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: 'usd', unit_amount: item.unitPriceCents,
          product_data: { name: item.name, description: Object.entries(item.options || {}).map(([key,value]) => `${key}: ${value}`).join(' · ') || 'House of Hair product' }
        }
      }));
      if (shippingAmountCents > 0) lineItems.push({ quantity: 1, price_data: { currency: 'usd', unit_amount: shippingAmountCents, product_data: { name: 'Shipping' } } });
      const baseUrl = siteUrl(event);
      const session = await stripe().checkout.sessions.create({
        mode: 'payment', line_items: lineItems, customer_email: customer.email,
        billing_address_collection: 'required',
        phone_number_collection: { enabled: true },
        metadata: { orderId: orderRef.id, orderNumber },
        payment_intent_data: { metadata: { orderId: orderRef.id, orderNumber } },
        success_url: `${baseUrl}/payment-success.html?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/checkout.html?payment=cancelled`
      });
      await orderRef.update({ stripeSessionId: session.id, stripeCheckoutUrl: session.url });
      return response(200, { ok: true, orderNumber, checkoutUrl: session.url });
    } catch (stripeError) {
      await orderRef.update({ status: 'Payment setup failed', paymentStatus: 'failed', paymentError: String(stripeError.message || 'Stripe session failed') });
      throw stripeError;
    }
  } catch (error) {
    console.error('Create checkout session error:', error);
    return response(error.statusCode || 500, { error: error.message || 'Secure checkout could not be started. Please try again.' });
  }
};
