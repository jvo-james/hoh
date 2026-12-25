'use strict';
const { db, FieldValue, response, parseBody, customerDocumentId } = require('./lib/shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return response(405, { error: 'Use POST.' }, { Allow: 'POST' });
  try {
    const body = parseBody(event);
    if (String(body.website || '').trim()) return response(200, { ok: true });
    const email = String(body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return response(400, { error: 'Please enter a valid email address.' });
    if (body.consent !== true) return response(400, { error: 'Please confirm that you would like to receive email updates.' });

    // Merge only newsletter fields so an existing customer's name, phone and address stay intact.
    await db().collection('customers').doc(customerDocumentId(email)).set({
      email,
      marketingOptIn: true,
      marketingOptInAt: FieldValue.serverTimestamp(),
      marketingSource: 'footer-newsletter'
    }, { merge: true });

    return response(201, { ok: true });
  } catch (error) {
    console.error('Newsletter sign-up error:', error);
    return response(500, { error: 'Your sign-up could not be saved. Please try again.' });
  }
};
