// ================================================================
// E-ZONE AUTHORITATIVE CATALOG & INVENTORY SYNC CLIENT
// Syncs live price, image, discount, and stock from /api/products
// ================================================================
(function() {
  function getStockMeta(p) {
    if (!p) return { tracked: false, qty: null, status: 'updating', label: 'Stock availability is being updated' };
    const raw = (p.available_quantity !== undefined && p.available_quantity !== null && p.available_quantity !== '')
      ? p.available_quantity
      : ((p.quantity !== undefined && p.quantity !== null && p.quantity !== '')
        ? p.quantity
        : ((p.stock !== undefined && p.stock !== null && p.stock !== '') ? p.stock : null));
    if (raw === null || !Number.isFinite(Number(raw))) {
      return { tracked: false, qty: null, status: 'updating', label: 'Stock availability is being updated' };
    }
    const qty = Math.max(0, Math.floor(Number(raw)));
    if (qty === 0) return { tracked: true, qty: 0, status: 'out_of_stock', label: 'Out of stock' };
    if (qty <= 10) return { tracked: true, qty, status: 'low_stock', label: `Only ${qty} left` };
    return { tracked: true, qty, status: 'available', label: 'Available' };
  }

  function normalizeProduct(product) {
    if (!product || typeof product !== 'object') return product;
    const rawPrice = Number(product.selling_price ?? product.price);
    const sellingPrice = Number.isFinite(rawPrice) && rawPrice >= 0 ? rawPrice : 0;
    const rawMrp = Number(product.mrp_price ?? product.originalPrice);
    const hasMrp = Number.isFinite(rawMrp) && rawMrp > 0 && rawMrp > sellingPrice;
    const mrp = hasMrp ? rawMrp : null;
    const discount = hasMrp ? Math.round(((mrp - sellingPrice) / mrp) * 100) : 0;

    const stockMeta = getStockMeta(product);
    const isBrandImg = (val) => typeof val === 'string' && /(?:^|\/)(?:logo|favicon)\.(?:png|webp|ico|jpe?g|svg|avif)$/i.test(val.trim().toLowerCase().split('?')[0]);
    const cleanCandidate = [
      product.image,
      product.image_url,
      Array.isArray(product.images) ? product.images[0] : ''
    ].find(v => typeof v === 'string' && v.trim() && !isBrandImg(v)) || '';
    const normImg = (typeof window.normalizeProductImagePath === 'function')
      ? window.normalizeProductImagePath(cleanCandidate)
      : cleanCandidate.trim();

    product.price = product.price === '??' ? '??' : sellingPrice;
    product.selling_price = sellingPrice;
    product.originalPrice = mrp;
    product.mrp_price = mrp;
    product.discountPercent = discount;
    product.discount_percentage = discount;
    product.available_quantity = stockMeta.qty;
    product.quantity = stockMeta.qty;
    product.stock = stockMeta.qty;
    product.stock_status = stockMeta.status;
    product.image = normImg;
    product.image_url = normImg;
    if (normImg) {
      product.images = Array.isArray(product.images) && product.images.length > 0
        ? [normImg, ...product.images.slice(1).filter(x => x && !isBrandImg(x))]
        : [normImg];
    }
    return product;
  }

  window.normalizeProduct = normalizeProduct;

  async function syncAuthoritativeCatalog() {
    try {
      const res = await fetch('/api/products?all=1', { method: 'GET', cache: 'no-store' });
      if (!res.ok) return null;
      const data = await res.json();
      const apiProducts = Array.isArray(data && data.products) ? data.products : null;
      if (!apiProducts || apiProducts.length === 0) return null;

      const byId = Object.create(null);
      apiProducts.forEach(item => { if (item && item.id) byId[item.id] = item; });

      const targetArr = (typeof products !== 'undefined' && Array.isArray(products))
        ? products
        : (Array.isArray(window.products) ? window.products : null);

      if (targetArr) {
        const existingIds = new Set();
        for (let i = 0; i < targetArr.length; i++) {
          const cur = targetArr[i];
          if (cur && cur.id) existingIds.add(cur.id);
          const fresh = cur && byId[cur.id];
          if (fresh) {
            cur.price = fresh.price;
            cur.selling_price = fresh.selling_price;
            cur.originalPrice = fresh.originalPrice;
            cur.mrp_price = fresh.mrp_price;
            cur.discountPercent = fresh.discountPercent;
            cur.discount_percentage = fresh.discount_percentage;
            cur.image = fresh.image;
            cur.image_url = fresh.image_url;
            if (Array.isArray(fresh.images) && fresh.images.length > 0) {
              cur.images = fresh.images;
            }
            cur.stock = fresh.stock;
            cur.quantity = fresh.quantity;
            cur.available_quantity = fresh.available_quantity;
            cur.stock_status = fresh.stock_status;
          }
        }
        const newlyAdded = apiProducts.filter(p => p && p.id && !existingIds.has(p.id));
        if (newlyAdded.length > 0) {
          targetArr.unshift(...newlyAdded);
          if (typeof window.initFilters === 'function') window.initFilters();
          if (typeof window.renderCategoryCards === 'function') window.renderCategoryCards();
        }
      } else {
        window.products = apiProducts;
      }

      // Update active cart items' prices if changed
      try {
        const rawCart = localStorage.getItem('ezone_cart');
        if (rawCart) {
          const parsedCart = JSON.parse(rawCart);
          if (Array.isArray(parsedCart)) {
            let changed = false;
            parsedCart.forEach(c => {
              const fresh = byId[c.id];
              if (fresh && Number.isFinite(Number(fresh.price)) && Number(c.price) !== Number(fresh.price)) {
                c.price = Number(fresh.price);
                changed = true;
              }
              if (fresh && fresh.image && c.image !== fresh.image) {
                c.image = fresh.image;
                changed = true;
              }
            });
            if (changed) {
              localStorage.setItem('ezone_cart', JSON.stringify(parsedCart));
              if (typeof window.cart !== 'undefined' && Array.isArray(window.cart)) {
                window.cart = parsedCart;
              }
            }
          }
        }
      } catch (e) {}

      window.dispatchEvent(new CustomEvent('ezonecatalogupdated', { detail: { total: apiProducts.length } }));

      if (typeof window.renderProducts === 'function' && document.getElementById('products-grid-container')) {
        window.renderProducts();
      }
      if (typeof window.renderCartPage === 'function' && document.getElementById('cart-items-container')) {
        window.renderCartPage();
      }
      if (typeof window.renderWishlistPage === 'function' && document.getElementById('wishlist-page-container')) {
        window.renderWishlistPage();
      }
      if (typeof window.syncProductDetailStockUI === 'function') {
        window.syncProductDetailStockUI();
      }

      return apiProducts;
    } catch (e) {
      return null;
    }
  }

  function syncProductDetailStockUI() {
    const cur = window.currentProduct || (typeof currentProduct !== 'undefined' ? currentProduct : null);
    if (!cur || !cur.id) return;
    const targetArr = (typeof products !== 'undefined' && Array.isArray(products))
      ? products
      : (Array.isArray(window.products) ? window.products : []);
    const fresh = targetArr.find(x => x && x.id === cur.id) || cur;
    const meta = getStockMeta(fresh);

    const addBtns = document.querySelectorAll('[onclick*="addProductToBag"]');
    const buyBtns = document.querySelectorAll('[onclick*="buyProductNow"]');
    const isOos = meta.tracked && meta.qty === 0;
    addBtns.forEach(btn => {
      btn.disabled = isOos;
      if (isOos) {
        btn.style.opacity = '0.5';
        btn.style.cursor = 'not-allowed';
        btn.title = 'Out of stock';
      } else {
        btn.style.opacity = '';
        btn.style.cursor = '';
      }
    });
    buyBtns.forEach(btn => {
      btn.disabled = isOos;
      if (isOos) {
        btn.style.opacity = '0.5';
        btn.style.cursor = 'not-allowed';
        btn.title = 'Out of stock';
      } else {
        btn.style.opacity = '';
        btn.style.cursor = '';
      }
    });

    const priceEl = document.getElementById('detail-selling-price') || document.getElementById('product-selling-price');
    if (priceEl && Number.isFinite(Number(fresh.price))) {
      priceEl.textContent = '₹' + Number(fresh.price).toLocaleString('en-IN') + '/-';
    }

    if (meta.tracked && (meta.status === 'low_stock' || meta.status === 'out_of_stock')) {
      let badge = document.getElementById('ezone-detail-stock-badge');
      const anchor = document.querySelector('[onclick*="addProductToBag"]')?.parentElement?.parentElement;
      if (!badge && anchor) {
        badge = document.createElement('div');
        badge.id = 'ezone-detail-stock-badge';
        badge.style.cssText = 'margin-bottom:8px;';
        anchor.prepend(badge);
      }
      if (badge) {
        badge.innerHTML = `<span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:800;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;">${meta.label}</span>`;
      }
    } else {
      const badge = document.getElementById('ezone-detail-stock-badge');
      if (badge) badge.remove();
    }
  }

  window.getProductStockMeta = getStockMeta;
  window.syncProductDetailStockUI = syncProductDetailStockUI;
  window.syncAuthoritativeCatalog = syncAuthoritativeCatalog;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { syncAuthoritativeCatalog(); });
  } else {
    syncAuthoritativeCatalog();
  }
})();
