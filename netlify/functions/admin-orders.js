'use strict';
const { FieldValue, db, response, parseBody, requireAdmin, sendTemplatedEmail, serialize } = require('./lib/shared');
const allowedStatuses = ['Awaiting payment','Processing','Preparing order','Ready to ship','Shipped','Out for delivery','Delivered','On hold','Cancelled'];
const statusMessages = {
  'Processing':'Your payment is confirmed and our team is reviewing your order.',
  'Preparing order':'We’re preparing your hair and checking everything before it leaves us.',
  'Ready to ship':'Your order has been prepared and is ready for dispatch.',
  'Shipped':'Your order has left us and is on its way.',
  'Out for delivery':'Your parcel is with the delivery team and should be with you soon.',
  'Delivered':'Your order has been marked as delivered. We hope you love your hair.',
  'On hold':'We’ve temporarily paused this order. Our team will contact you with more information.',
  'Cancelled':'This order has been marked as cancelled. Please contact us if you need help.'
};

exports.handler = async (event) => {
  if (event.httpMethod !== 'PATCH') return response(405, { error: 'Use PATCH.' }, { Allow: 'PATCH' });
  try {
    await requireAdmin(event);
    const { orderId, status, trackingNumber = '' } = parseBody(event);
    if (!orderId || !allowedStatuses.includes(status)) return response(400, { error: 'Choose a valid order and status.' });
    const database = db();
    const ref = database.collection('orders').doc(String(orderId));
    let oldOrder;
    await database.runTransaction(async (transaction) => {
      const snapshot = await transaction.get(ref);
      if (!snapshot.exists) throw Object.assign(new Error('Order not found.'), { statusCode: 404 });
      oldOrder = snapshot.data();
      transaction.update(ref, {
        status,
        trackingNumber: String(trackingNumber || '').trim(),
        statusUpdatedAt: FieldValue.serverTimestamp(),
        statusHistory: FieldValue.arrayUnion({ status, at: new Date().toISOString(), note: statusMessages[status] || '' })
      });
    });
    let emailSent = null;
    let emailError = '';
    const normalizedTracking = String(trackingNumber || '').trim();
    const customerNeedsUpdate = oldOrder.status !== status || String(oldOrder.trackingNumber || '') !== normalizedTracking;
    if (customerNeedsUpdate && oldOrder.customer?.email) {
      try {
        await sendTemplatedEmail({
          to: oldOrder.customer.email,
          template: 'order_status_update',
          data: { customer: oldOrder.customer, orderNumber: oldOrder.orderNumber, status, message: statusMessages[status], trackingNumber: normalizedTracking }
        });
        emailSent = true;
      } catch (error) { emailSent = false; emailError = error.message || 'Email delivery failed.'; console.error('Order status email failed:', error); }
    }
    return response(200, { ok: true, emailSent, emailError, order: serialize({ id: orderId, ...oldOrder, status, trackingNumber }) });
  } catch (error) {
    console.error('Order update error:', error);
    return response(error.statusCode || 500, { error: error.message || 'Could not update order.' });
  }
};
