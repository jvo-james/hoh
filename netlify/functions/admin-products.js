'use strict';
const { FieldValue, db, response, parseBody, requireAdmin } = require('./lib/shared');

function validateProduct(product) {
  const name = String(product.name || '').trim();
  const id = String(product.id || '').trim().toLowerCase();
  const price = Number(product.price);
  if (!name) throw new Error('Give this product a name.');
  if (!/^[a-z0-9][a-z0-9-]{1,79}$/.test(id)) throw new Error('The product ID must use lowercase letters, numbers and hyphens.');
  if (!Number.isFinite(price) || price < 0) throw new Error('Enter a valid product price.');
  if (!Array.isArray(product.images)) throw new Error('Product images must be saved as a list.');
  if (!Array.isArray(product.options)) throw new Error('Product options must be saved as a list.');
  const { originalId, ...savedProduct } = product;
  return {
    ...savedProduct, id, name, price,
    category: String(product.category || 'Wigs'),
    categories: Array.isArray(product.categories) ? product.categories : [],
    images: product.images.map((image) => typeof image === 'string' ? { url: image, alt: name } : { url: String(image.url || ''), alt: String(image.alt || name), publicId: image.publicId || null }).filter((image) => image.url),
    specifications: product.specifications && typeof product.specifications === 'object' ? product.specifications : {},
    isActive: product.isActive !== false,
    updatedAt: FieldValue.serverTimestamp()
  };
}

exports.handler = async (event) => {
  if (!['POST','DELETE'].includes(event.httpMethod)) return response(405, { error: 'Use POST or DELETE.' }, { Allow: 'POST, DELETE' });
  try {
    await requireAdmin(event);
    const database = db();
    if (event.httpMethod === 'DELETE') {
      const id = event.queryStringParameters?.id;
      if (!id) return response(400, { error: 'Product ID is required.' });
      await database.collection('products').doc(String(id)).delete();
      return response(200, { ok: true });
    }
    const body = parseBody(event);
    const product = validateProduct(body.product || {});
    const ref = database.collection('products').doc(product.id);
    const before = await ref.get();
    if (!before.exists) product.createdAt = FieldValue.serverTimestamp();
    await ref.set(product, { merge: true });
    return response(200, { ok: true, id: product.id });
  } catch (error) {
    console.error('Admin product save error:', error);
    return response(error.statusCode || 400, { error: error.message || 'Could not save product.' });
  }
};
