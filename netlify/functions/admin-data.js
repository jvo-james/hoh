'use strict';
const { db, response, requireAdmin, serialize, ensureSeedCatalog } = require('./lib/shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') return response(405, { error: 'Use GET.' }, { Allow: 'GET' });
  try {
    await requireAdmin(event);
    await ensureSeedCatalog();
    const database = db();
    const [products, orders, customers, customOrders, socials] = await Promise.all([
      database.collection('products').get(),
      database.collection('orders').orderBy('createdAt', 'desc').get(),
      database.collection('customers').orderBy('lastSeenAt', 'desc').limit(1000).get(),
      database.collection('customOrders').orderBy('createdAt', 'desc').limit(300).get(),
      database.collection('settings').doc('socials').get()
    ]);
    const sortRecent = (a,b) => String(b.createdAt || b.lastSeenAt || '').localeCompare(String(a.createdAt || a.lastSeenAt || ''));
    return response(200, {
      products: products.docs.map((doc) => serialize({ id: doc.id, ...doc.data() })).sort((a,b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999)),
      orders: orders.docs.map((doc) => serialize({ id: doc.id, ...doc.data() })).sort(sortRecent),
      customers: customers.docs.map((doc) => serialize({ id: doc.id, ...doc.data() })).sort(sortRecent),
      customOrders: customOrders.docs.map((doc) => serialize({ id: doc.id, ...doc.data() })).sort(sortRecent),
      socials: socials.exists ? serialize(socials.data()) : {}
    });
  } catch (error) {
    console.error('Admin data error:', error);
    return response(error.statusCode || 500, { error: error.statusCode ? error.message : 'Unable to load the admin dashboard.' });
  }
};
