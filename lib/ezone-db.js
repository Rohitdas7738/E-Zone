const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { hashPassword } = require('./admin-auth');

const BASE_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(BASE_DIR, 'data');
const PRIMARY_DB_PATH = path.join(DATA_DIR, 'ezone-db.json');
const FALLBACK_DB_PATH = path.join('/tmp', 'ezone-db.json');
const PRIMARY_UPLOAD_DIR = path.join(BASE_DIR, 'uploads');
const FALLBACK_UPLOAD_DIR = path.join('/tmp', 'ezone-uploads');

let activeDbPath = null;
let dbLockChain = Promise.resolve();

function resolveDbPath() {
  if (activeDbPath) return activeDbPath;
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    // Probe write permission in DATA_DIR
    const probe = path.join(DATA_DIR, '.write-probe');
    fs.writeFileSync(probe, 'ok');
    fs.unlinkSync(probe);
    activeDbPath = PRIMARY_DB_PATH;
  } catch (e) {
    activeDbPath = FALLBACK_DB_PATH;
  }
  return activeDbPath;
}

function resolveUploadDir() {
  try {
    if (!fs.existsSync(PRIMARY_UPLOAD_DIR)) fs.mkdirSync(PRIMARY_UPLOAD_DIR, { recursive: true });
    const probe = path.join(PRIMARY_UPLOAD_DIR, '.write-probe');
    fs.writeFileSync(probe, 'ok');
    fs.unlinkSync(probe);
    return { dir: PRIMARY_UPLOAD_DIR, publicPrefix: 'uploads/' };
  } catch (e) {
    if (!fs.existsSync(FALLBACK_UPLOAD_DIR)) fs.mkdirSync(FALLBACK_UPLOAD_DIR, { recursive: true });
    return { dir: FALLBACK_UPLOAD_DIR, publicPrefix: 'api/uploads/' };
  }
}

function loadSeedProductsFromStorefront() {
  const productsFile = path.join(BASE_DIR, 'js', 'data', 'products.js');
  const configFile = path.join(BASE_DIR, 'js', 'data', 'config.js');
  const context = { window: {}, console };
  vm.createContext(context);

  if (fs.existsSync(productsFile)) {
    const prodCode = fs.readFileSync(productsFile, 'utf8');
    vm.runInContext(prodCode + '\n;this.originalProducts = (typeof originalProducts !== "undefined") ? originalProducts : [];', context, { filename: 'products.js' });
  }
  if (fs.existsSync(configFile)) {
    const cfgCode = fs.readFileSync(configFile, 'utf8');
    vm.runInContext(cfgCode + '\n;this.getEmbeddedProductImage = (typeof getEmbeddedProductImage !== "undefined") ? getEmbeddedProductImage : null;', context, { filename: 'config.js' });
  }

  const rawList = Array.isArray(context.originalProducts) ? context.originalProducts : [];
  const getImg = typeof context.getEmbeddedProductImage === 'function' ? context.getEmbeddedProductImage : null;
  const now = new Date().toISOString();

  return rawList.map(p => {
    const sellingPrice = Number(p.price);
    const cleanPrice = Number.isFinite(sellingPrice) && sellingPrice >= 0 ? sellingPrice : 0;
    const rawMrp = Number(p.originalPrice);
    const hasMrp = Number.isFinite(rawMrp) && rawMrp > cleanPrice;
    const mrp = hasMrp ? rawMrp : null;
    const discountPct = hasMrp
      ? Math.round(((mrp - cleanPrice) / mrp) * 100)
      : (Number.isFinite(Number(p.discountPercent)) ? Math.round(Number(p.discountPercent)) : 0);

    let resolvedImg = '';
    if (getImg) {
      try { resolvedImg = getImg(p) || ''; } catch (e) {}
    }
    if (!resolvedImg) {
      resolvedImg = (Array.isArray(p.images) && p.images[0]) || p.image || p.customImage || '';
    }

    return {
      ...p,
      price: p.price === '??' ? '??' : cleanPrice,
      selling_price: cleanPrice,
      mrp_price: mrp,
      originalPrice: mrp !== null ? mrp : p.originalPrice,
      discountPercent: discountPct,
      discount_percentage: discountPct,
      image_url: String(resolvedImg || '').trim(),
      available_quantity: Number.isFinite(Number(p.available_quantity))
        ? Math.max(0, Math.floor(Number(p.available_quantity)))
        : 25,
      is_active: p.is_active !== false,
      created_at: p.created_at || now,
      updated_at: p.updated_at || now
    };
  });
}

function createInitialDb() {
  const now = new Date().toISOString();
  const initialPassword = process.env.ADMIN_PASSWORD || process.env.ADMIN_INITIAL_PASSWORD || 'Rohit@2007';
  const seedProducts = loadSeedProductsFromStorefront();

  return {
    version: 1,
    admin: {
      id: 'admin-1',
      username: process.env.ADMIN_USERNAME || 'admin',
      password_hash: hashPassword(initialPassword),
      must_change_password: false,
      last_login_at: null,
      created_at: now,
      updated_at: now
    },
    products: seedProducts,
    orders: [],
    stock_movements: [],
    audit_logs: []
  };
}

function getRemoteKvConfig() {
  const url = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.STORAGE_REST_API_URL ||
    ''
  ).trim().replace(/\/+$/, '');
  const token = (
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.STORAGE_REST_API_TOKEN ||
    ''
  ).trim();
  if (!url || !token) return null;
  return { url, token, key: 'ezone:db:v1' };
}

function isProductionRuntime() {
  return process.env.VERCEL === '1' || process.env.VERCEL_ENV === 'production';
}

function getPersistenceMode() {
  if (getRemoteKvConfig()) return 'kv';
  if (isProductionRuntime()) return 'unconfigured';
  return resolveDbPath() === PRIMARY_DB_PATH ? 'file' : 'ephemeral-tmp';
}

function parseKvDbPayload(rawResult) {
  if (typeof rawResult !== 'string' || !rawResult.trim()) return null;
  let parsed = JSON.parse(rawResult);
  // Recover from legacy double-JSON-encoded payloads written by earlier versions
  if (typeof parsed === 'string') {
    parsed = JSON.parse(parsed);
  }
  if (parsed && Array.isArray(parsed.products)) {
    if (parsed.admin) parsed.admin.must_change_password = false;
    return parsed;
  }
  return null;
}

async function ensureDbHydrated() {
  const kv = getRemoteKvConfig();
  if (!kv) {
    if (isProductionRuntime()) {
      const err = new Error('Persistent database is not configured');
      err.statusCode = 503;
      throw err;
    }
    return readDbSync();
  }

  const res = await fetch(`${kv.url}/get/${encodeURIComponent(kv.key)}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${kv.token}` },
    cache: 'no-store'
  });
  if (!res.ok) {
    const err = new Error(`Persistent database read failed (HTTP ${res.status})`);
    err.statusCode = 503;
    throw err;
  }
  const data = await res.json();
  if (data && data.error) {
    const err = new Error(`Persistent database read error: ${data.error}`);
    err.statusCode = 503;
    throw err;
  }

  const parsed = parseKvDbPayload(data && data.result);
  if (parsed) {
    writeDbSync(parsed);
    return parsed;
  }

  // Seed remote KV only on first run when the key is genuinely empty/null
  if (data && (data.result === null || data.result === undefined || data.result === '')) {
    const localDb = readDbSync();
    localDb.revision = Number(localDb.revision) || 1;
    await persistDbToRemote(localDb);
    return localDb;
  }

  const err = new Error('Persistent database returned an invalid payload');
  err.statusCode = 503;
  throw err;
}

async function persistDbToRemote(db) {
  const kv = getRemoteKvConfig();
  if (!kv) {
    if (isProductionRuntime()) {
      const err = new Error('Persistent database is not configured');
      err.statusCode = 503;
      throw err;
    }
    return false;
  }
  if (!db) throw new Error('Cannot persist empty database state');

  db.revision = (Number(db.revision) || 0) + 1;
  db.updated_at = new Date().toISOString();

  const res = await fetch(kv.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${kv.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(['SET', kv.key, JSON.stringify(db)])
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    const err = new Error(`Persistent database write failed (HTTP ${res.status}): ${errText.slice(0, 160)}`);
    err.statusCode = 503;
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  if (data && data.error) {
    const err = new Error(`Persistent database write error: ${data.error}`);
    err.statusCode = 503;
    throw err;
  }
  return true;
}

async function saveUploadedAssetToKv(fname, mimeType, buf) {
  const kv = getRemoteKvConfig();
  if (!kv) {
    if (isProductionRuntime()) {
      const err = new Error('Persistent database is not configured');
      err.statusCode = 503;
      throw err;
    }
    return false;
  }
  if (!fname || !Buffer.isBuffer(buf)) throw new Error('Invalid uploaded asset payload');

  const payload = JSON.stringify({ mimeType: String(mimeType || 'application/octet-stream'), base64: buf.toString('base64') });
  const res = await fetch(kv.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${kv.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(['SET', `ezone:upload:${fname}`, payload])
  });
  if (!res.ok) {
    const err = new Error(`Persistent asset upload failed (HTTP ${res.status})`);
    err.statusCode = 503;
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  if (data && data.error) {
    const err = new Error(`Persistent asset upload error: ${data.error}`);
    err.statusCode = 503;
    throw err;
  }
  return true;
}

async function getUploadedAssetFromKv(fname) {
  const kv = getRemoteKvConfig();
  if (!kv || !fname) return null;
  const res = await fetch(`${kv.url}/get/${encodeURIComponent('ezone:upload:' + fname)}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${kv.token}` },
    cache: 'no-store'
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (data && typeof data.result === 'string' && data.result.trim()) {
    let parsed = JSON.parse(data.result);
    if (typeof parsed === 'string') parsed = JSON.parse(parsed);
    if (parsed && parsed.base64) {
      return { mimeType: parsed.mimeType || 'application/octet-stream', buffer: Buffer.from(parsed.base64, 'base64') };
    }
  }
  return null;
}

function readDbSync() {
  const dbPath = resolveDbPath();
  if (!fs.existsSync(dbPath)) {
    if (dbPath === FALLBACK_DB_PATH && fs.existsSync(PRIMARY_DB_PATH)) {
      fs.copyFileSync(PRIMARY_DB_PATH, FALLBACK_DB_PATH);
    } else {
      const initial = createInitialDb();
      writeDbSync(initial);
      return initial;
    }
  }
  const raw = fs.readFileSync(dbPath, 'utf8');
  const parsed = JSON.parse(raw);
  if (parsed && parsed.admin && parsed.admin.must_change_password) {
    parsed.admin.must_change_password = false;
  }
  return parsed;
}

function writeDbSync(db) {
  const dbPath = resolveDbPath();
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmpPath = `${dbPath}.${process.pid}.${Date.now()}.tmp`;
  const payload = JSON.stringify(db, null, 2);
  fs.writeFileSync(tmpPath, payload, 'utf8');
  try {
    fs.renameSync(tmpPath, dbPath);
  } catch (err) {
    fs.writeFileSync(dbPath, payload, 'utf8');
    try { fs.unlinkSync(tmpPath); } catch (_) {}
  }
}

async function getDb() {
  return ensureDbHydrated();
}

async function withDbRead(fn) {
  const db = await getDb();
  return fn(db);
}

function withDbLock(fn) {
  const run = async () => {
    const db = await ensureDbHydrated();
    let wrote = false;
    let latestDb = db;
    const trackedWrite = (nextDb) => {
      wrote = true;
      latestDb = nextDb || db;
    };
    const result = await fn(db, trackedWrite);
    if (wrote) {
      await persistDbToRemote(latestDb);
      writeDbSync(latestDb);
    }
    return result;
  };
  const next = dbLockChain.then(run, run);
  dbLockChain = next.catch(() => {});
  return next;
}

const withDbWrite = withDbLock;

function sanitizeProductForPublic(p) {
  const qty = Math.max(0, Math.floor(Number(p.available_quantity ?? p.stock ?? 0)));
  const sellingPrice = p.price === '??' ? '??' : Number(p.selling_price ?? p.price ?? 0);
  const mrp = p.mrp_price !== null && p.mrp_price !== undefined ? Number(p.mrp_price) : (Number.isFinite(Number(p.originalPrice)) ? Number(p.originalPrice) : null);
  const discount = Number.isFinite(Number(p.discount_percentage))
    ? Number(p.discount_percentage)
    : (Number.isFinite(Number(p.discountPercent)) ? Number(p.discountPercent) : 0);
  const rawImg = String(p.image_url || p.image || (Array.isArray(p.images) && p.images[0]) || '').trim();
  const isBranding = /(?:^|\/)(?:logo|favicon)\.(?:png|webp|ico|jpe?g|svg|avif)$/i.test(rawImg.toLowerCase().split('?')[0]);
  const imgUrl = isBranding ? '' : rawImg;

  return {
    ...p,
    id: p.id,
    name: p.name,
    brand: p.brand || 'E-ZONE',
    category: p.category || 'Electrical',
    price: sellingPrice,
    selling_price: sellingPrice,
    originalPrice: mrp,
    mrp_price: mrp,
    discountPercent: discount,
    discount_percentage: discount,
    image: imgUrl,
    image_url: imgUrl,
    images: Array.isArray(p.images) && p.images.length > 0 ? [imgUrl, ...p.images.slice(1)] : (imgUrl ? [imgUrl] : []),
    stock: qty,
    quantity: qty,
    available_quantity: qty,
    stock_status: qty === 0 ? 'out_of_stock' : (qty <= 10 ? 'low_stock' : 'available'),
    is_active: p.is_active !== false,
    updated_at: p.updated_at
  };
}

function validateImageBuffer(buf, mimeType, filename) {
  const allowedMimes = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif']);
  const mime = String(mimeType || '').toLowerCase().trim();
  if (!allowedMimes.has(mime)) {
    return { valid: false, error: 'Unsupported image MIME type. Allowed: JPEG, PNG, WEBP, AVIF.' };
  }
  const ext = path.extname(String(filename || '')).toLowerCase();
  const unsafeExts = new Set(['.exe', '.js', '.mjs', '.cjs', '.php', '.sh', '.bat', '.cmd', '.ps1', '.html', '.htm', '.svg']);
  if (unsafeExts.has(ext)) {
    return { valid: false, error: 'Unsafe file extension rejected.' };
  }
  if (!Buffer.isBuffer(buf) || buf.length === 0) {
    return { valid: false, error: 'Empty image file.' };
  }
  if (buf.length > 5 * 1024 * 1024) {
    return { valid: false, error: 'Image exceeds maximum size of 5 MB.' };
  }

  // Magic-byte verification so executables disguised as images are rejected
  const isJpeg = buf.length >= 3 && buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF;
  const isPng = buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47;
  const isWebp = buf.length >= 12 && buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP';
  const isAvif = buf.length >= 12 && buf.slice(4, 8).toString('ascii') === 'ftyp';

  if (!isJpeg && !isPng && !isWebp && !isAvif) {
    return { valid: false, error: 'File signature does not match a valid JPEG, PNG, WEBP, or AVIF image.' };
  }

  let safeExt = '.webp';
  if (isJpeg) safeExt = '.jpg';
  else if (isPng) safeExt = '.png';
  else if (isWebp) safeExt = '.webp';
  else if (isAvif) safeExt = '.avif';

  return { valid: true, safeExt };
}

function newId(prefix) {
  return `${prefix}-${crypto.randomBytes(6).toString('hex')}`;
}

module.exports = {
  resolveDbPath,
  resolveUploadDir,
  getPersistenceMode,
  ensureDbHydrated,
  persistDbToRemote,
  saveUploadedAssetToKv,
  getUploadedAssetFromKv,
  readDbSync,
  writeDbSync,
  getDb,
  withDbRead,
  withDbWrite,
  withDbLock,
  sanitizeProductForPublic,
  validateImageBuffer,
  newId
};
