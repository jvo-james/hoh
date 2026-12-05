'use strict';
const { db, stripe, response, serialize } = require('./lib/shared');
exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') return response(405, { error: 'Use GET.' }, { Allow: 'GET' });
  try {
    const sessionId = event.queryStringParameters?.session_id;
    if (!sessionId) return response(400, { error: 'Missing Stripe checkout session.' });
    const session = await stripe().checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== 'paid' || !session.metadata?.orderId) return response(402, { paid: false, error: 'Payment has not been confirmed yet.' });
    const snapshot = await db().collection('orders').doc(session.metadata.orderId).get();
    if (!snapshot.exists) return response(404, { error: 'Order not found.' });
    const order = serialize({ id: snapshot.id, ...snapshot.data() });
    return response(200, {
      paid: true,
      order: {
        orderNumber: order.orderNumber, status: order.status === 'Awaiting payment' ? 'Processing' : order.status, paymentStatus: 'paid',
        customer: order.customer, items: order.items, subtotalCents: order.subtotalCents,
        shippingAmountCents: order.shippingAmountCents, totalAmountCents: order.totalAmountCents,
        currency: order.currency, createdAt: order.createdAt
      }
    });
  } catch (error) {
    console.error('Order status lookup error:', error);
    return response(500, { error: 'We could not verify the payment yet. Please refresh this page shortly.' });
  }
};
