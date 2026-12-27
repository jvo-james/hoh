export function json(statusCode, payload, headers = {}) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers
    },
    body: JSON.stringify(payload)
  };
}

export function text(value, maxLength = 500) {
  return String(value ?? '').trim().slice(0, maxLength);
}

export function required(value, label = 'This field') {
  const result = text(value, 500);
  if (!result) throw Object.assign(new Error(`${label} is required.`), { statusCode: 400 });
  return result;
}

export function parseBody(event) {
  if (!event?.body) return {};
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, 'base64').toString('utf8')
    : event.body;
  const parsed = JSON.parse(raw || '{}');
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw Object.assign(new Error('Request body must be a JSON object.'), { statusCode: 400 });
  }
  return parsed;
}

export function fail(error, fallbackStatus = 400) {
  const statusCode = Number(error?.statusCode) || fallbackStatus;
  if (statusCode >= 500) console.error(error);
  return json(statusCode, { error: error?.message || 'Something went wrong. Please try again.' });
}

export function methodNotAllowed(allowed = []) {
  return json(405, { error: 'Method not allowed.' }, { Allow: allowed.join(', ') });
}
