'use strict';
const { FieldValue, db, response, parseBody, nextHumanNumber, upsertCustomer, sendTemplatedEmail, siteUrl } = require('./lib/shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return response(405, { error: 'Use POST.' }, { Allow: 'POST' });
  try {
    const body = parseBody(event);
    const customer = {
      name: String(body.name || '').trim(),
      email: String(body.email || '').trim().toLowerCase(),
      phone: String(body.phone || '').trim()
    };
    if (!customer.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) || !customer.phone) return response(400, { error: 'Please add your name, a valid email address and a phone number.' });
    const images = Array.isArray(body.images) ? body.images.filter((url) => typeof url === 'string' && /^https:\/\//i.test(url)).slice(0, 8) : [];
    const requestNumber = await nextHumanNumber('customOrderCounter', 'HOH-C-');
    const fields = {
      productType: String(body.productType || '').trim(), texture: String(body.texture || '').trim(), length: String(body.length || '').trim(),
      colour: String(body.colour || '').trim(), lace: String(body.lace || '').trim(), density: String(body.density || '').trim(),
      hairType: String(body.hairType || '').trim(), quantity: Math.max(1, Math.min(50, Number(body.quantity) || 1)),
      budget: String(body.budget || '').trim(), neededBy: String(body.neededBy || '').trim(), details: String(body.details || '').trim(),
      contactPreference: String(body.contact || 'WhatsApp').trim()
    };
    const customOrder = {
      requestNumber, customer, ...fields, images,
      cartItems: Array.isArray(body.cartItems) ? body.cartItems.slice(0, 30) : [],
      status: 'New request', createdAt: FieldValue.serverTimestamp()
    };
    const ref = await db().collection('customOrders').add(customOrder);
    await upsertCustomer(customer, { source: 'custom order', ...(body.marketingConsent === true ? { marketingOptIn: true, marketingOptInAt: FieldValue.serverTimestamp() } : {}) });
    const fieldsForEmail = [
      ['Hair type',fields.productType],['Texture',fields.texture],['Length',fields.length],['Colour',fields.colour],['Lace size',fields.lace],['Density',fields.density],['Hair type / grade',fields.hairType],['Quantity',fields.quantity],['Budget',fields.budget],['Needed by',fields.neededBy],['Extra details',fields.details],['Preferred contact',fields.contactPreference]
    ];
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || (process.env.ADMIN_EMAILS || '').split(',')[0]?.trim();
    const adminTasks = adminEmail ? sendTemplatedEmail({ to: adminEmail, template: 'admin_new_custom_order', data: { requestNumber, customer, fields: fieldsForEmail, images, contactPreference: fields.contactPreference, createdAtText: new Date().toLocaleString(), adminUrl: `${siteUrl(event)}/admin.html` } }) : Promise.resolve();
    const customerTask = sendTemplatedEmail({ to: customer.email, template: 'custom_order_confirmation', data: { requestNumber, customer, fields: fieldsForEmail, images } });
    const emailResults = await Promise.allSettled([adminTasks, customerTask]);
    emailResults.forEach((result) => { if (result.status === 'rejected') console.error('Custom order email failed:', result.reason); });
    return response(201, { ok: true, id: ref.id, requestNumber, adminEmailSent: emailResults[0].status === 'fulfilled', customerEmailSent: emailResults[1].status === 'fulfilled' });
  } catch (error) {
    console.error('Custom order submission error:', error);
    return response(500, { error: error.message || 'Your request could not be sent. Please try again.' });
  }
};
