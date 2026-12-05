'use strict';
const { FieldValue, db, stripe, response, getHeader, sendTemplatedEmail, upsertCustomer, siteUrl } = require('./lib/shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return response(405, { error: 'Use POST.' }, { Allow: 'POST' });
  let stripeEvent;
  try {
    const signature = getHeader(event, 'stripe-signature');
    const rawBody = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64') : Buffer.from(event.body || '', 'utf8');
    stripeEvent = stripe().webhooks.constructEvent(rawBody, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    console.error('Stripe webhook signature check failed:', error.message);
    return response(400, { error: 'Invalid Stripe webhook signature.' });
  }
  try {
    if (['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(stripeEvent.type)) {
      const session = stripeEvent.data.object;
      if (session.payment_status !== 'paid') return response(200, { received: true, ignored: 'Payment is not marked as paid.' });
      const orderId = session.metadata?.orderId;
      if (!orderId) return response(200, { received: true, ignored: 'Missing order metadata.' });
      let paymentMethod = 'Stripe Checkout';
      let cardDetails = null;
      if (session.payment_intent) {
        try {
          const intent = await stripe().paymentIntents.retrieve(session.payment_intent, { expand: ['latest_charge'] });
          const charge = typeof intent.latest_charge === 'object' ? intent.latest_charge : null;
          const methodDetails = charge?.payment_method_details || {};
          paymentMethod = methodDetails.type || intent.payment_method_types?.[0] || paymentMethod;
          if (methodDetails.card) cardDetails = { brand: methodDetails.card.brand || '', last4: methodDetails.card.last4 || '', expMonth: methodDetails.card.exp_month || null, expYear: methodDetails.card.exp_year || null };
        } catch (paymentError) { console.error('Could not retrieve extra Stripe payment details:', paymentError); }
      }
      const database = db();
      const orderRef = database.collection('orders').doc(orderId);
      let order;
      let shouldNotify = false;
      await database.runTransaction(async (transaction) => {
        const snapshot = await transaction.get(orderRef);
        if (!snapshot.exists) throw new Error(`Order ${orderId} was not found.`);
        order = snapshot.data();
        if (order.paymentStatus !== 'paid') {
          shouldNotify = true;
          transaction.update(orderRef, {
            status: 'Processing', paymentStatus: 'paid', paidAt: FieldValue.serverTimestamp(),
            stripePaymentIntentId: session.payment_intent || null,
            stripeCustomerId: session.customer || null,
            paymentMethod, cardDetails,
            stripeBillingDetails: session.customer_details ? { name: session.customer_details.name || '', email: session.customer_details.email || '', phone: session.customer_details.phone || '', address: session.customer_details.address || null } : null,
            statusUpdatedAt: FieldValue.serverTimestamp(),
            statusHistory: FieldValue.arrayUnion({ status: 'Processing', at: new Date().toISOString(), note: 'Stripe confirmed payment.' })
          });
        }
      });
      if (shouldNotify) {
        await upsertCustomer(order.customer, { source: 'paid order', lastPaidOrder: order.orderNumber, ...(order.marketingOptIn === true ? { marketingOptIn: true, marketingOptInAt: FieldValue.serverTimestamp() } : {}) });
        const data = {
          ...order,
          createdAtText: new Date().toLocaleString(),
          successUrl: `${siteUrl(event)}/payment-success.html?session_id=${encodeURIComponent(session.id)}`,
          adminUrl: `${siteUrl(event)}/admin.html`
        };
        const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || (process.env.ADMIN_EMAILS || '').split(',')[0]?.trim();
        const tasks = [sendTemplatedEmail({ to: order.customer.email, template: 'purchase_confirmation', data })];
        if (adminEmail) tasks.push(sendTemplatedEmail({ to: adminEmail, template: 'admin_new_purchase', data }));
        const results = await Promise.allSettled(tasks);
        results.forEach((result) => { if (result.status === 'rejected') console.error('Purchase email failed:', result.reason); });
      }
    }
    if (stripeEvent.type === 'checkout.session.expired') {
      const session = stripeEvent.data.object;
      const orderId = session.metadata?.orderId;
      if (orderId) {
        const database = db();
        const orderRef = database.collection('orders').doc(orderId);
        let expiredOrder;
        let shouldNotify = false;
        await database.runTransaction(async (transaction) => {
          const snapshot = await transaction.get(orderRef);
          if (!snapshot.exists) return;
          expiredOrder = snapshot.data();
          if (expiredOrder.paymentStatus !== 'paid' && expiredOrder.paymentStatus !== 'expired') {
            shouldNotify = true;
            transaction.update(orderRef, {
              status: 'Payment expired', paymentStatus: 'expired', statusUpdatedAt: FieldValue.serverTimestamp(),
              statusHistory: FieldValue.arrayUnion({ status: 'Payment expired', at: new Date().toISOString(), note: 'Stripe checkout expired before payment was completed.' })
            });
          }
        });
        if (shouldNotify && expiredOrder?.customer?.email) {
          try {
            await sendTemplatedEmail({ to: expiredOrder.customer.email, template: 'payment_expired', data: { customer: expiredOrder.customer, orderNumber: expiredOrder.orderNumber, shopUrl: `${siteUrl(event)}/shop.html` } });
          } catch (emailError) { console.error('Payment-expired email failed:', emailError); }
        }
      }
    }
    return response(200, { received: true });
  } catch (error) {
    console.error('Stripe webhook processing error:', error);
    return response(500, { error: 'Webhook processing failed.' });
  }
};
