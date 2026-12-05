'use strict';
const crypto = require('crypto');
const { db, response, parseBody, FieldValue, emailUnsubscribeToken, customerDocumentId } = require('./lib/shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return response(405, { error: 'Use POST.' }, { Allow: 'POST' });
  try {
    const { email, token } = parseBody(event);
    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || !/^[a-f0-9]{64}$/i.test(String(token || ''))) return response(400, { error: 'This unsubscribe link is not valid.' });
    const expected = Buffer.from(emailUnsubscribeToken(normalizedEmail), 'hex');
    const supplied = Buffer.from(String(token), 'hex');
    if (expected.length !== supplied.length || !crypto.timingSafeEqual(expected, supplied)) return response(403, { error: 'This unsubscribe link is not valid.' });
    const ref = db().collection('customers').doc(customerDocumentId(normalizedEmail));
    const snapshot = await ref.get();
    if (!snapshot.exists) return response(404, { error: 'We could not find this customer record.' });
    await ref.set({ marketingOptIn: false, marketingOptOutAt: FieldValue.serverTimestamp() }, { merge: true });
    return response(200, { ok: true, email: normalizedEmail });
  } catch (error) {
    console.error('Unsubscribe error:', error);
    return response(500, { error: 'We could not update your email preferences. Please contact House of Hair.' });
  }
};
