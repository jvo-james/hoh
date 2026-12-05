'use strict';
const { FieldValue, db, response, parseBody, requireAdmin } = require('./lib/shared');
const keys = ['instagram','snapchat','tiktok','whatsapp'];
exports.handler = async (event) => {
  if (event.httpMethod !== 'PUT') return response(405, { error: 'Use PUT.' }, { Allow: 'PUT' });
  try {
    await requireAdmin(event);
    const body = parseBody(event);
    const socials = {};
    keys.forEach((key) => { socials[key] = String(body[key] || '').trim().slice(0, 500); });
    socials.updatedAt = FieldValue.serverTimestamp();
    await db().collection('settings').doc('socials').set(socials, { merge: true });
    return response(200, { ok: true });
  } catch (error) {
    console.error('Social settings error:', error);
    return response(error.statusCode || 500, { error: error.message || 'Could not save social links.' });
  }
};
