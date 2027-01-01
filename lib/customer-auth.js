const crypto = require('crypto');
const { getSessionSecret } = require('./admin-auth');

const CUSTOMER_COOKIE_NAME = 'ezone_customer_sid';
const CUSTOMER_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const FIREBASE_PROJECT_ID = 'e-zone-3a762';
const GOOGLE_CERTS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts = null;
let cachedCertsExpiresAt = 0;

function parseCookies(req) {
  const raw = req.headers && req.headers.cookie;
  const out = {};
  if (!raw) return out;
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      try { out[k] = decodeURIComponent(v); } catch { out[k] = v; }
    }
  }
  return out;
}

function signCustomerSession(payload) {
  const secret = getSessionSecret();
  const data = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyCustomerSessionToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  if (!data || !sig) return null;
  const expected = crypto.createHmac('sha256', getSessionSecret()).update(data).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!parsed || !parsed.uid || !parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function getGooglePublicCerts() {
  if (cachedCerts && Date.now() < cachedCertsExpiresAt) return cachedCerts;
  const res = await fetch(GOOGLE_CERTS_URL);
  if (!res.ok) throw new Error('Failed to fetch Firebase public certificates');
  const certs = await res.json();
  const cc = res.headers.get('cache-control') || '';
  const m = cc.match(/max-age=(\d+)/i);
  const ttlMs = m ? Number(m[1]) * 1000 : 3600 * 1000;
  cachedCerts = certs;
  cachedCertsExpiresAt = Date.now() + ttlMs;
  return certs;
}

async function verifyFirebaseIdToken(idToken) {
  if (!idToken || typeof idToken !== 'string') return null;
  const parts = idToken.split('.');
  if (parts.length !== 3) return null;
  try {
    const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    if (header.alg !== 'RS256' || !header.kid) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.aud !== FIREBASE_PROJECT_ID) return null;
    if (payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`) return null;
    if (!payload.sub || typeof payload.sub !== 'string') return null;
    if (!payload.exp || Number(payload.exp) <= nowSec) return null;

    const certs = await getGooglePublicCerts();
    const pem = certs[header.kid];
    if (!pem) return null;

    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${parts[0]}.${parts[1]}`);
    const sigBuf = Buffer.from(parts[2], 'base64url');
    if (!verifier.verify(pem, sigBuf)) return null;

    return {
      uid: payload.sub,
      email: payload.email ? String(payload.email).toLowerCase().trim() : '',
      name: payload.name ? String(payload.name).trim() : 'Customer',
      provider: 'firebase'
    };
  } catch {
    return null;
  }
}

function createCustomerSessionToken({ uid, email, name }) {
  const now = Date.now();
  return signCustomerSession({
    uid: String(uid),
    email: email ? String(email).toLowerCase().trim() : '',
    name: name ? String(name).slice(0, 120) : 'Customer',
    iat: now,
    exp: now + CUSTOMER_TTL_MS
  });
}

function buildCustomerCookieHeader(token, clear = false) {
  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
  const parts = [
    `${CUSTOMER_COOKIE_NAME}=${clear ? '' : encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax'
  ];
  if (isProd) parts.push('Secure');
  parts.push(clear ? 'Max-Age=0' : `Max-Age=${Math.floor(CUSTOMER_TTL_MS / 1000)}`);
  return parts.join('; ');
}

async function getAuthenticatedCustomer(req) {
  const cookies = parseCookies(req);
  const cookieToken = cookies[CUSTOMER_COOKIE_NAME];
  const fromCookie = verifyCustomerSessionToken(cookieToken);
  if (fromCookie) return fromCookie;

  const authHeader = req.headers && (req.headers.authorization || req.headers.Authorization);
  if (authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    const fromFirebase = await verifyFirebaseIdToken(bearer);
    if (fromFirebase) return fromFirebase;
  }
  return null;
}

function customerOwnsOrder(customer, order) {
  if (!customer || !order) return false;
  if (customer.uid && order.customer_id && String(order.customer_id) === String(customer.uid)) return true;
  if (customer.email && order.customer_email && String(order.customer_email).toLowerCase().trim() === String(customer.email).toLowerCase().trim()) return true;
  return false;
}

module.exports = {
  CUSTOMER_COOKIE_NAME,
  verifyFirebaseIdToken,
  createCustomerSessionToken,
  buildCustomerCookieHeader,
  getAuthenticatedCustomer,
  customerOwnsOrder
};
