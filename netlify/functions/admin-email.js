'use strict';
const { db, response, parseBody, requireAdmin, sendTemplatedEmail, emailUnsubscribeToken, siteUrl } = require('./lib/shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return response(405, { error: 'Use POST.' }, { Allow: 'POST' });
  try {
    await requireAdmin(event);
    const { audience = 'all', status = '', email = '', subject = '', body = '' } = parseBody(event);
    if (!String(subject).trim() || !String(body).trim()) return response(400, { error: 'Add an email subject and message.' });
    const database = db();
    const optedInSnapshot = await database.collection('customers').where('marketingOptIn', '==', true).get();
    const optedInCustomers = optedInSnapshot.docs.map((doc) => doc.data());
    const recipients = new Map();
    const addRecipient = (customer) => {
      if (customer?.email && customer.marketingOptIn === true) {
        const normalized = String(customer.email).trim().toLowerCase();
        recipients.set(normalized, { name: customer.name || '', email: normalized });
      }
    };
    if (audience === 'single') {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const snapshot = await database.collection('customers').where('email', '==', normalizedEmail).limit(1).get();
      if (!snapshot.empty) addRecipient(snapshot.docs[0].data());
      if (!recipients.size) return response(400, { error: 'This customer has not opted in to marketing emails. Order-related emails are sent separately.' });
    } else if (audience === 'delivered' || audience === 'status') {
      const targetStatus = audience === 'delivered' ? 'Delivered' : String(status || '');
      if (!targetStatus) return response(400, { error: 'Choose an order status first.' });
      const orderSnapshot = await database.collection('orders').where('status', '==', targetStatus).get();
      const eligibleEmails = new Set(orderSnapshot.docs.map((doc) => String(doc.data().customer?.email || '').trim().toLowerCase()).filter(Boolean));
      optedInCustomers.forEach((customer) => { if (eligibleEmails.has(String(customer.email || '').toLowerCase())) addRecipient(customer); });
    } else if (audience === 'all') {
      optedInCustomers.forEach(addRecipient);
    } else {
      return response(400, { error: 'Choose a supported customer audience.' });
    }
    const targets = [...recipients.values()];
    if (!targets.length) return response(400, { error: 'There are no opted-in customers in that audience yet.' });
    const failures = [];
    let sent = 0;
    for (let index = 0; index < targets.length; index += 1) {
      const target = targets[index];
      try {
        const unsubscribeUrl = `${siteUrl(event)}/unsubscribe.html?email=${encodeURIComponent(target.email)}&token=${emailUnsubscribeToken(target.email)}`;
        await sendTemplatedEmail({ to: target.email, subject: String(subject).trim(), template: 'admin_broadcast', data: { name: target.name, subject: String(subject).trim(), body: String(body).trim(), unsubscribeUrl } });
        sent += 1;
      } catch (error) { failures.push({ email: target.email, reason: error.message }); }
    }
    return response(200, { ok: true, sent, failed: failures.length, failures: failures.slice(0, 10) });
  } catch (error) {
    console.error('Broadcast email error:', error);
    return response(error.statusCode || 500, { error: error.message || 'Could not send the customer email.' });
  }
};
