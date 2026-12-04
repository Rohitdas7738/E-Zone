const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const SESSION_COOKIE_NAME = 'ezone_admin_sid';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 5;

const failedLoginAttempts = new Map();

function getSessionSecret() {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  const secretFile = path.join(__dirname, '..', 'data', '.session-secret');
  try {
    if (fs.existsSync(secretFile)) {
      const val = fs.readFileSync(secretFile, 'utf8').trim();
      if (val.length >= 32) return val;
    }
    const dir = path.dirname(secretFile);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(secretFile, generated, { mode: 0o600 });
    return generated;
  } catch (e) {
    // Deterministic deployment-scoped fallback for read-only serverless environments when ADMIN_SESSION_SECRET is unset
    if (!global.__ezoneEphemeralSecret) {
      const seed = [
        process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'ezone-local',
        process.env.ADMIN_USERNAME || 'admin',
        process.env.ADMIN_PASSWORD || process.env.ADMIN_INITIAL_PASSWORD || 'RohitDas@123',
        'ezone-session-v1'
      ].join('|');
      global.__ezoneEphemeralSecret = crypto.createHash('sha256').update(seed).digest('hex');
    }
    return global.__ezoneEphemeralSecret;
  }
}

function hashPassword(password, saltHex = null) {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== 'string' || !storedHash.includes(':')) return false;
  const [salt, expectedHex] = storedHash.split(':');
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function signSessionPayload(payloadObj) {
  const secret = getSessionSecret();
  const data = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  if (!data || !sig) return null;
  const secret = getSessionSecret();
  const expectedSig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!parsed || !parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers && req.headers.cookie;
  const out = {};
  if (!header) return out;
  header.split(';').forEach(part => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  });
  return out;
}

function createAdminSessionToken(admin) {
  const csrfToken = crypto.randomBytes(24).toString('hex');
  const payload = {
    uid: admin.id || 'admin-1',
    username: admin.username || 'admin',
    csrf: csrfToken,
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_MS
  };
  return {
    token: signSessionPayload(payload),
    csrfToken,
    expiresAt: payload.exp
  };
}

function getAuthenticatedAdmin(req) {
  const cookies = parseCookies(req);
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token) return null;
  return verifySessionToken(token);
}

function verifyCsrf(req, session) {
  if (!session || !session.csrf) return false;
  const headerToken = req.headers['x-csrf-token'] || req.headers['X-CSRF-Token'];
  if (!headerToken || typeof headerToken !== 'string') return false;
  const a = Buffer.from(headerToken.trim());
  const b = Buffer.from(session.csrf);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function buildSessionCookieHeader(token, req, clear = false) {
  const isProd = process.env.NODE_ENV === 'production' ||
    (req && req.headers && req.headers['x-forwarded-proto'] === 'https');
  const parts = [
    `${SESSION_COOKIE_NAME}=${clear ? '' : encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    clear ? 'Max-Age=0' : `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`
  ];
  if (isProd) parts.push('Secure');
  return parts.join('; ');
}

function getClientIp(req) {
  const fwd = req.headers && (req.headers['x-forwarded-for'] || req.headers['x-real-ip']);
  if (fwd) return String(fwd).split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) ? req.socket.remoteAddress : 'unknown';
}

function checkLoginRateLimit(ip) {
  const now = Date.now();
  const rec = failedLoginAttempts.get(ip);
  if (!rec) return { allowed: true };
  if (now > rec.resetAt) {
    failedLoginAttempts.delete(ip);
    return { allowed: true };
  }
  if (rec.count >= MAX_FAILED_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((rec.resetAt - now) / 1000))
    };
  }
  return { allowed: true };
}

function recordFailedLogin(ip) {
  const now = Date.now();
  const rec = failedLoginAttempts.get(ip);
  if (!rec || now > rec.resetAt) {
    failedLoginAttempts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    rec.count += 1;
  }
}

function clearFailedLogins(ip) {
  failedLoginAttempts.delete(ip);
}

module.exports = {
  SESSION_COOKIE_NAME,
  hashPassword,
  verifyPassword,
  createAdminSessionToken,
  getAuthenticatedAdmin,
  verifyCsrf,
  buildSessionCookieHeader,
  getClientIp,
  checkLoginRateLimit,
  recordFailedLogin,
  clearFailedLogins
};
