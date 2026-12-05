'use strict';
const { db, response, parseBody, getHeader, allowedAdminEmails, requiredEnv } = require('./lib/shared');
const { getAuth } = require('firebase-admin/auth');

exports.handler = async (event) => {
  try { db(); } catch (error) { console.error('Firebase initialisation error:', error); }
  const { method } = event.httpMethod ? { method: event.httpMethod } : {};
  if (method === 'GET') {
    try {
      const rawCookie = getHeader(event, 'cookie') || '';
      const session = rawCookie.split(';').map((v) => v.trim()).find((v) => v.startsWith('hoh_admin_session='));
      if (!session) return response(200, { authenticated: false });
      const token = decodeURIComponent(session.slice('hoh_admin_session='.length));
      const decoded = await getAuth().verifySessionCookie(token, true);
      if (!allowedAdminEmails().includes(String(decoded.email || '').toLowerCase())) return response(200, { authenticated: false });
      return response(200, { authenticated: true, user: { email: decoded.email, name: decoded.name || decoded.email } });
    } catch (_) { return response(200, { authenticated: false }); }
  }
  const host = String(getHeader(event, 'host') || '').toLowerCase();
  const forwardedProtocol = String(getHeader(event, 'x-forwarded-proto') || '').toLowerCase();
  const secureCookie = forwardedProtocol.includes('https') || (!host.includes('localhost') && !host.startsWith('127.0.0.1'));
  const secureAttribute = secureCookie ? '; Secure' : '';
  if (method === 'DELETE') {
    return response(200, { ok: true }, { 'Set-Cookie': `hoh_admin_session=; Path=/; HttpOnly${secureAttribute}; SameSite=Lax; Max-Age=0` });
  }
  if (method !== 'POST') return response(405, { error: 'Use GET, POST or DELETE.' }, { Allow: 'GET, POST, DELETE' });

  try {
    const { email, password } = parseBody(event);
    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!normalizedEmail || !password) return response(400, { error: 'Enter your admin email and password.' });
    if (!allowedAdminEmails().includes(normalizedEmail)) return response(403, { error: 'This email is not on the admin allowlist.' });
    const apiKey = requiredEnv('FIREBASE_API_KEY');
    const authResponse = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: normalizedEmail, password, returnSecureToken: true })
    });
    const authData = await authResponse.json();
    if (!authResponse.ok || !authData.idToken) return response(401, { error: 'Those sign-in details could not be verified.' });
    const decoded = await getAuth().verifyIdToken(authData.idToken);
    if (!allowedAdminEmails().includes(String(decoded.email || '').toLowerCase())) return response(403, { error: 'This account is not authorised.' });
    const expiresIn = 5 * 24 * 60 * 60 * 1000;
    const sessionCookie = await getAuth().createSessionCookie(authData.idToken, { expiresIn });
    return response(200, { ok: true, user: { email: decoded.email, name: decoded.name || decoded.email } }, {
      'Set-Cookie': `hoh_admin_session=${encodeURIComponent(sessionCookie)}; Path=/; HttpOnly${secureAttribute}; SameSite=Lax; Max-Age=${Math.floor(expiresIn / 1000)}`
    });
  } catch (error) {
    console.error('Admin sign-in error:', error);
    return response(error.statusCode || 500, { error: error.statusCode ? error.message : 'Admin sign-in is not configured correctly yet.' });
  }
};
