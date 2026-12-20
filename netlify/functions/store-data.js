'use strict';
const { db, response, ensureSeedCatalog, serialize, normalizeStorefrontProduct } = require('./lib/shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') return response(405, { error: 'Use GET.' }, { Allow: 'GET' });
  try {
    await ensureSeedCatalog();
    const database = db();
    const [productsSnapshot, socialSnapshot] = await Promise.all([
      database.collection('products').where('isActive', '!=', false).get(),
      database.collection('settings').doc('socials').get()
    ]);
    const products = productsSnapshot.docs.map((doc) => normalizeStorefrontProduct(serialize({ id: doc.id, ...doc.data() }))).filter((product) => product.isActive !== false).sort((a,b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999));
    return response(200, { products, socials: socialSnapshot.exists ? serialize(socialSnapshot.data()) : {} });
  } catch (error) {
    console.error('Store data error:', error);
    return response(503, { error: 'The live catalogue is temporarily unavailable.' });
  }
};
