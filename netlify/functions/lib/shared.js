'use strict';

const { getApps, getApp, initializeApp, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
const crypto = require('crypto');
const Stripe = require('stripe');
const { Resend } = require('resend');
const seedProducts = require('./seed-products.json');
const { renderEmail } = require('./email-templates');

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function firebaseApp() {
  if (getApps().length) return getApp();
  let credential;
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
    credential = cert(serviceAccount);
  } else {
    credential = cert({
      projectId: requiredEnv('FIREBASE_PROJECT_ID'),
      clientEmail: requiredEnv('FIREBASE_CLIENT_EMAIL'),
      privateKey: requiredEnv('FIREBASE_PRIVATE_KEY').replace(/\\n/g, '\n')
    });
  }
  return initializeApp({ credential });
}

function db() {
  firebaseApp();
  return getFirestore();
}

function stripe() {
  return new Stripe(requiredEnv('STRIPE_SECRET_KEY'));
}

function resend() {
  return new Resend(requiredEnv('RESEND_API_KEY'));
}

function response(statusCode, payload, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders
    },
    body: JSON.stringify(payload)
  };
}

function methodNotAllowed(allowed) {
  return response(405, { error: 'Method not allowed.' }, { Allow: allowed.join(', ') });
}

function parseBody(event) {
  if (!event.body) return {};
  const raw = event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString('utf8') : event.body;
  return JSON.parse(raw || '{}');
}

function getHeader(event, name) {
  const headers = event.headers || {};
  const key = Object.keys(headers).find((header) => header.toLowerCase() === name.toLowerCase());
  return key ? headers[key] : '';
}

function siteUrl(event) {
  const configured = process.env.URL || process.env.DEPLOY_PRIME_URL || process.env.SITE_URL;
  if (configured) return configured.startsWith('http') ? configured : `https://${configured}`;
  const host = getHeader(event, 'x-forwarded-host') || getHeader(event, 'host');
  const protocol = getHeader(event, 'x-forwarded-proto') || 'https';
  if (!host) throw new Error('Unable to determine the deployed site URL. Set SITE_URL in Netlify.');
  return `${protocol}://${host}`;
}

function allowedAdminEmails() {
  return (process.env.ADMIN_EMAILS || '').split(',').map((email) => email.trim().toLowerCase()).filter(Boolean);
}

function parseCookies(event) {
  const raw = getHeader(event, 'cookie');
  return String(raw || '').split(';').reduce((cookies, part) => {
    const index = part.indexOf('=');
    if (index > -1) cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
    return cookies;
  }, {});
}

async function requireAdmin(event) {
  const token = parseCookies(event).hoh_admin_session;
  if (!token) throw Object.assign(new Error('Please sign in to continue.'), { statusCode: 401 });
  firebaseApp();
  const decoded = await getAuth().verifySessionCookie(token, true);
  const email = String(decoded.email || '').toLowerCase();
  const allowlist = allowedAdminEmails();
  if (!email || !allowlist.includes(email)) throw Object.assign(new Error('This account is not authorised for the admin dashboard.'), { statusCode: 403 });
  return decoded;
}

async function ensureSeedCatalog() {
  const database = db();
  const collection = database.collection('products');
  const markerRef = database.collection('system').doc('catalogSeed');
  const marker = await markerRef.get();
  if (marker.exists && marker.data().complete === true) return;
  const existing = await collection.limit(1).get();
  const batch = database.batch();
  if (existing.empty) {
    seedProducts.forEach((product, index) => {
      batch.set(collection.doc(product.id), {
        ...product,
        sortOrder: index,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      });
    });
  }
  // Keep a permanent marker so intentionally deleting the last product does
  // not cause the original demo catalogue to reappear on the next page load.
  batch.set(markerRef, { complete: true, checkedAt: FieldValue.serverTimestamp() }, { merge: true });
  await batch.commit();
}

function serialize(value) {
  if (value && typeof value.toDate === 'function') return value.toDate().toISOString();
  if (Array.isArray(value)) return value.map(serialize);
  if (value && typeof value === 'object') {
    const result = {};
    Object.entries(value).forEach(([key, child]) => { result[key] = serialize(child); });
    return result;
  }
  return value;
}

async function nextHumanNumber(counterId, prefix, padding = 5) {
  const database = db();
  const ref = database.collection('counters').doc(counterId);
  return database.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(ref);
    const next = (snapshot.exists ? Number(snapshot.data().value || 0) : 0) + 1;
    transaction.set(ref, { value: next, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    return `${prefix}${String(next).padStart(padding, '0')}`;
  });
}

function money(cents, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: String(currency).toUpperCase() }).format((Number(cents) || 0) / 100);
}

function htmlEscape(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}

async function sendTemplatedEmail({ to, subject, template, data, replyTo }) {
  const from = requiredEnv('RESEND_FROM_EMAIL');
  const content = renderEmail(template, data || {});
  const result = await resend().emails.send({
    from,
    to: Array.isArray(to) ? to : [to],
    subject: subject || content.subject,
    html: content.html,
    text: content.text,
    ...(replyTo ? { replyTo } : {})
  });
  if (result.error) throw new Error(result.error.message || 'Email provider rejected the message.');
  return result.data;
}

async function upsertCustomer(customer, extra = {}) {
  if (!customer?.email) return;
  const email = String(customer.email).trim().toLowerCase();
  const ref = db().collection('customers').doc(Buffer.from(email).toString('base64url'));
  await ref.set({
    email,
    name: String(customer.name || '').trim(),
    phone: String(customer.phone || '').trim(),
    ...(customer.address ? { address: customer.address } : {}),
    lastSeenAt: FieldValue.serverTimestamp(),
    ...extra
  }, { merge: true });
}

function emailUnsubscribeToken(email) {
  const normalized = String(email || '').trim().toLowerCase();
  return crypto.createHmac('sha256', requiredEnv('EMAIL_UNSUBSCRIBE_SECRET')).update(normalized).digest('hex');
}

function customerDocumentId(email) {
  return Buffer.from(String(email || '').trim().toLowerCase()).toString('base64url');
}

function safeImageUrl(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.toString() : null;
  } catch (_) { return null; }
}

module.exports = {
  db, stripe, resend, response, FieldValue, methodNotAllowed, parseBody, getHeader,
  siteUrl, allowedAdminEmails, parseCookies, requireAdmin, ensureSeedCatalog,
  serialize, nextHumanNumber, money, htmlEscape, sendTemplatedEmail,
  upsertCustomer, safeImageUrl, requiredEnv, emailUnsubscribeToken, customerDocumentId
};
