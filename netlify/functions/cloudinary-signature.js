'use strict';
const crypto = require('crypto');
const { response, parseBody, requiredEnv } = require('./lib/shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return response(405, { error: 'Use POST.' }, { Allow: 'POST' });
  try {
    const { purpose = 'custom-order' } = parseBody(event);
    if (!['custom-order','product'].includes(purpose)) return response(400, { error: 'Unsupported upload type.' });
    if (purpose === 'product') {
      const { requireAdmin } = require('./lib/shared');
      await requireAdmin(event);
    }
    const timestamp = Math.floor(Date.now() / 1000);
    const folder = purpose === 'product' ? 'house-of-hair/products' : 'house-of-hair/custom-orders';
    const params = { folder, timestamp };
    const signatureBase = Object.keys(params).sort().map((key) => `${key}=${params[key]}`).join('&');
    const signature = crypto.createHash('sha1').update(`${signatureBase}${requiredEnv('CLOUDINARY_API_SECRET')}`).digest('hex');
    return response(200, { signature, timestamp, folder, apiKey: requiredEnv('CLOUDINARY_API_KEY'), cloudName: requiredEnv('CLOUDINARY_CLOUD_NAME') });
  } catch (error) {
    console.error('Cloudinary signature error:', error);
    return response(error.statusCode || 500, { error: error.message || 'Image uploads are not configured yet.' });
  }
};
