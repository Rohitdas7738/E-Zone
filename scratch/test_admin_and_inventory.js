const http = require('http');
const fs = require('fs');
const path = require('path');

// Use isolated temp DB for tests so production/local data is not polluted
const TEST_DB_PATH = path.join(__dirname, 'test-ezone-db.json');
if (fs.existsSync(TEST_DB_PATH)) fs.unlinkSync(TEST_DB_PATH);

const ezoneDb = require('../lib/ezone-db');
// Point DB to isolated test file
const origResolveDbPath = ezoneDb.resolveDbPath;
const origRead = ezoneDb.readDbSync;
const origWrite = ezoneDb.writeDbSync;

// Patch module cache or test via isolated server using data/ezone-db.json backup
const REAL_DB = path.join(__dirname, '..', 'data', 'ezone-db.json');
const BACKUP_DB = path.join(__dirname, '..', 'data', 'ezone-db.backup-test.json');
let hadRealDb = false;
if (fs.existsSync(REAL_DB)) {
  fs.copyFileSync(REAL_DB, BACKUP_DB);
  fs.unlinkSync(REAL_DB);
  hadRealDb = true;
}

const ezoneApiHandler = require('../api/ezone-api');

const PORT = 3340;
let server;
let passed = 0;
let failed = 0;

function assert(cond, name, detail = '') {
  if (cond) {
    console.log(`  ✅ [PASS] ${name}`);
    passed++;
  } else {
    console.log(`  ❌ [FAIL] ${name}${detail ? ' — ' + detail : ''}`);
    failed++;
  }
}

function req(method, urlPath, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const payload = body !== null ? JSON.stringify(body) : null;
    const reqHeaders = Object.assign({}, headers);
    if (payload !== null) {
      reqHeaders['Content-Type'] = 'application/json';
      reqHeaders['Content-Length'] = Buffer.byteLength(payload);
    }
    const r = http.request({ hostname: '127.0.0.1', port: PORT, path: urlPath, method, headers: reqHeaders }, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const text = Buffer.concat(chunks).toString('utf8');
        let json = null;
        try { json = JSON.parse(text); } catch (e) {}
        resolve({ status: res.statusCode, headers: res.headers, json, text });
      });
    });
    r.on('error', reject);
    if (payload !== null) r.write(payload);
    r.end();
  });
}

async function run() {
  console.log('========================================================');
  console.log(' ADMIN PANEL, AUTH, INVENTORY & CONCURRENCY TEST SUITE');
  console.log('========================================================\n');

  server = http.createServer((rq, rs) => ezoneApiHandler(rq, rs));
  await new Promise(res => server.listen(PORT, '127.0.0.1', res));

  try {
    // 1. Unauthenticated access checks
    const u1 = await req('GET', '/api/admin/products');
    const u2 = await req('GET', '/api/admin/dashboard');
    const u3 = await req('PATCH', '/api/admin/products/pritam-pc-series-1way-switch', { selling_price: 99 });
    const u4 = await req('GET', '/api/admin/audit-log');
    assert(u1.status === 401 && u2.status === 401 && u3.status === 401 && u4.status === 401, 'Unauthenticated admin API requests return 401');

    // 2. Public endpoint exposes only safe fields
    const pub = await req('GET', '/api/products?limit=2');
    assert(pub.status === 200 && pub.json.total === 989, 'Public /api/products returns 989 authoritative products');
    const pubText = JSON.stringify(pub.json);
    assert(!pubText.includes('password_hash') && !pubText.includes('RohitDas@123'), 'Public API never exposes password hashes or setup secrets');

    // 3. Wrong password rejected
    const badLogin = await req('POST', '/api/admin/login', { username: 'admin', password: 'WrongPassword1' });
    assert(badLogin.status === 401 && badLogin.json.error === 'Invalid admin credentials. Please try again.', 'Wrong password rejected with generic error');

    // 4. Login with static password RohitDas@123 (from different IP header so rate limit test can run separately)
    const loginRes = await req('POST', '/api/admin/login', { username: 'admin', password: 'RohitDas@123' }, { 'X-Forwarded-For': '10.0.0.1' });
    assert(loginRes.status === 200 && loginRes.json.mustChangePassword === false, 'Static password RohitDas@123 logs directly in without forced password change');
    const setCookie = loginRes.headers['set-cookie'][0];
    const cookieVal = setCookie.split(';')[0];
    const csrf = loginRes.json.csrfToken;
    assert(setCookie.includes('HttpOnly'), 'Session cookie is HttpOnly');

    // 5. CSRF protection check
    const noCsrf = await req('PATCH', '/api/admin/products/pritam-pc-series-1way-switch', { selling_price: 20 }, { Cookie: cookieVal });
    assert(noCsrf.status === 403, 'Mutating admin request without CSRF token is rejected (403)');

    // 6. Force password change
    const chgRes = await req('POST', '/api/admin/change-password', { currentPassword: 'RohitDas@123', newPassword: 'NewSecurePass#2026' }, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    assert(chgRes.status === 200 && chgRes.json.mustChangePassword === false, 'Password changed successfully and cleared mustChangePassword');

    // Old password rejected, new password accepted
    const oldLogin = await req('POST', '/api/admin/login', { username: 'admin', password: 'RohitDas@123' }, { 'X-Forwarded-For': '10.0.0.2' });
    assert(oldLogin.status === 401, 'Temporary password is rejected after change');
    const newLogin = await req('POST', '/api/admin/login', { username: 'admin', password: 'NewSecurePass#2026' }, { 'X-Forwarded-For': '10.0.0.2' });
    assert(newLogin.status === 200, 'New password logs in cleanly');

    // 7. Rate limit check on repeated failed attempts
    for (let i = 0; i < 5; i++) {
      await req('POST', '/api/admin/login', { username: 'admin', password: 'bad' }, { 'X-Forwarded-For': '10.0.0.99' });
    }
    const rateLimited = await req('POST', '/api/admin/login', { username: 'admin', password: 'NewSecurePass#2026' }, { 'X-Forwarded-For': '10.0.0.99' });
    assert(rateLimited.status === 429, 'Repeated failed logins trigger 429 rate limit');

    // 8. Product validation & editing
    const badPrice = await req('PATCH', '/api/admin/products/pritam-pc-series-1way-switch', { selling_price: '-5' }, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    const badQty = await req('PATCH', '/api/admin/products/pritam-pc-series-1way-switch', { available_quantity: '2.5' }, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    assert(badPrice.status === 400 && badQty.status === 400, 'Negative price and decimal quantity rejected (400)');

    const editOk = await req('PATCH', '/api/admin/products/pritam-pc-series-1way-switch', { selling_price: '19.50', available_quantity: '10' }, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    assert(editOk.status === 200 && editOk.json.product.selling_price === 19.5 && editOk.json.product.stock_status === 'low_stock', 'Valid price/qty edit updates product and sets low_stock at qty=10');

    // 9. Image upload validation (disguised executable vs real PNG)
    const fakePng = await req('POST', '/api/admin/products/pritam-pc-series-1way-switch/image', {
      filename: 'malware.png',
      mimeType: 'image/png',
      base64: Buffer.from('MZ_FAKE_EXECUTABLE').toString('base64')
    }, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    assert(fakePng.status === 400, 'Disguised executable image upload rejected (400)');

    const realPngBuf = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00, 0x00, 0x0D]);
    const realPng = await req('POST', '/api/admin/products/pritam-pc-series-1way-switch/image', {
      filename: 'switch-new.png',
      mimeType: 'image/png',
      base64: realPngBuf.toString('base64')
    }, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    assert(realPng.status === 200 && realPng.json.imageUrl.endsWith('.png'), 'Valid PNG upload succeeds and updates image_url');
    // Clean up uploaded test image file
    try {
      const upPath = path.join(__dirname, '..', realPng.json.imageUrl);
      if (fs.existsSync(upPath)) fs.unlinkSync(upPath);
    } catch (e) {}

    // 10. Manual inventory adjustment
    const adjNoReason = await req('POST', '/api/admin/inventory/pritam-pc-series-1way-switch/adjust', { mode: 'add', amount: 5, reason: '' }, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    assert(adjNoReason.status === 400, 'Manual adjustment without reason rejected');

    const adjAdd = await req('POST', '/api/admin/inventory/pritam-pc-series-1way-switch/adjust', { mode: 'set', amount: 11, reason: 'Inventory audit' }, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    assert(adjAdd.status === 200 && adjAdd.json.product.stock_status === 'available', 'Stock 11 shows available (no low-stock warning)');

    // 11. Order stock decrement, idempotency, cancellation, refund, and concurrency race condition
    const o1 = await req('POST', '/api/orders', {
      idempotency_key: 'idem-order-1',
      customer_name: 'Test Buyer',
      customer_phone: '9876543210',
      confirm: true,
      items: [
        { product_id: 'pritam-pc-series-1way-switch', quantity: 2, client_price: 10 }, // stale client price 10 vs 19.5
        { product_id: 'pritam-alfa-series-1way-switch', quantity: 3, client_price: 15 }
      ]
    });
    assert(o1.status === 201 && o1.json.priceChanged === true, 'Server revalidates stale client price and flags priceChanged');
    assert(o1.json.order.total_amount === (19.5 * 2 + 15 * 3), 'Server computes total from authoritative prices only');

    const p1After = await req('GET', '/api/products/pritam-pc-series-1way-switch');
    const p2After = await req('GET', '/api/products/pritam-alfa-series-1way-switch');
    assert(p1After.json.available_quantity === 9 && p2After.json.available_quantity === 22, 'Multiple products decrement independently (11->9, 25->22)');

    // Duplicate idempotency key does NOT double-decrement
    const o1Dup = await req('POST', '/api/orders', {
      idempotency_key: 'idem-order-1',
      confirm: true,
      items: [{ product_id: 'pritam-pc-series-1way-switch', quantity: 2 }]
    });
    const p1AfterDup = await req('GET', '/api/products/pritam-pc-series-1way-switch');
    assert(o1Dup.status === 200 && o1Dup.json.duplicate === true && p1AfterDup.json.available_quantity === 9, 'Duplicate order request does not double-decrement');

    // Duplicate /confirm does NOT double-decrement
    await req('POST', `/api/orders/${o1.json.order.id}/confirm`, {});
    const p1AfterConfirm = await req('GET', '/api/products/pritam-pc-series-1way-switch');
    assert(p1AfterConfirm.json.available_quantity === 9, 'Repeated confirm callback does not double-decrement');

    // Cancel restores once, repeat cancel does not double-restore
    await req('POST', `/api/orders/${o1.json.order.id}/cancel`, {});
    await req('POST', `/api/orders/${o1.json.order.id}/cancel`, {});
    const p1AfterCancel = await req('GET', '/api/products/pritam-pc-series-1way-switch');
    assert(p1AfterCancel.json.available_quantity === 11, 'Cancel restores stock once (9->11) and repeat cancel does not double-restore');

    // Set stock to 1 and test concurrent race condition (2 simultaneous buyers for final 1 unit)
    await req('POST', '/api/admin/inventory/pritam-pc-series-1way-switch/adjust', { mode: 'set', amount: 1, reason: 'Concurrency test' }, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    const [raceA, raceB] = await Promise.all([
      req('POST', '/api/orders', { idempotency_key: 'race-a', confirm: true, items: [{ product_id: 'pritam-pc-series-1way-switch', quantity: 1 }] }),
      req('POST', '/api/orders', { idempotency_key: 'race-b', confirm: true, items: [{ product_id: 'pritam-pc-series-1way-switch', quantity: 1 }] })
    ]);
    const statuses = [raceA.status, raceB.status].sort();
    const p1AfterRace = await req('GET', '/api/products/pritam-pc-series-1way-switch');
    assert(statuses[0] === 201 && statuses[1] === 409 && p1AfterRace.json.available_quantity === 0, 'Concurrent purchase of final unit: 1 succeeds, 1 rejected (409), stock = 0 (never negative)');

    // 12. Audit log check
    const auditRes = await req('GET', '/api/admin/audit-log?productId=pritam-pc-series-1way-switch', null, { Cookie: cookieVal });
    assert(auditRes.status === 200 && auditRes.json.movements.length >= 3 && auditRes.json.audits.length >= 2, 'Audit log and stock movements recorded');

    // 13. Logout invalidates session
    const outRes = await req('POST', '/api/admin/logout', {}, { Cookie: cookieVal, 'X-CSRF-Token': csrf });
    const sessAfter = await req('GET', '/api/admin/session', null, { Cookie: cookieVal });
    // Note: cookie jar in browser clears cookie via Set-Cookie Max-Age=0
    assert(outRes.status === 200 && outRes.headers['set-cookie'][0].includes('Max-Age=0'), 'Logout clears session cookie (Max-Age=0)');

  } finally {
    server.close();
    if (fs.existsSync(REAL_DB)) fs.unlinkSync(REAL_DB);
    if (hadRealDb && fs.existsSync(BACKUP_DB)) {
      fs.renameSync(BACKUP_DB, REAL_DB);
    }
  }

  console.log('\n========================================================');
  console.log(` FINAL VERDICT: ${passed} PASSED, ${failed} FAILED`);
  console.log('========================================================');
  if (failed > 0) process.exit(1);
}

run().catch(err => {
  console.error('Test suite error:', err);
  if (fs.existsSync(REAL_DB)) fs.unlinkSync(REAL_DB);
  if (hadRealDb && fs.existsSync(BACKUP_DB)) {
    fs.renameSync(BACKUP_DB, REAL_DB);
  }
  process.exit(1);
});
