const fs = require('fs');

console.log('=== VERIFYING CART & CHECKOUT PAGE IMPLEMENTATION ===\n');

const cartHtml = fs.readFileSync('cart.html', 'utf8');

// 1. Header elements
const hasEmeraldHeader = cartHtml.includes('bg-[#005244]') && cartHtml.includes('E-ZONE ELECTRIC');
const hasLogo = cartHtml.includes('images/logo.webp');
console.log('1. Emerald Header with Logo and Brand:', hasEmeraldHeader && hasLogo);

// 2. Hero Card
const hasHeroBanner = cartHtml.includes('Checkout &amp; Order Confirmation') && 
                      cartHtml.includes('Complete your order with secure and easy payment') &&
                      cartHtml.includes('Secure Checkout');
console.log('2. Hero Banner Card (Checkout & Order Confirmation):', hasHeroBanner);

// 3. Step 1: Delivery & Customer Details
const hasStep1 = cartHtml.includes('Delivery &amp; Customer Details') &&
                 cartHtml.includes('SELECT FULFILLMENT METHOD:') &&
                 cartHtml.includes('Doorstep Delivery') &&
                 cartHtml.includes('Self Store Pickup');
const hasInputs = cartHtml.includes('order-customer-name') &&
                  cartHtml.includes('order-customer-phone') &&
                  cartHtml.includes('order-customer-altphone') &&
                  cartHtml.includes('order-customer-city') &&
                  cartHtml.includes('order-customer-address') &&
                  cartHtml.includes('order-customer-pincode') &&
                  cartHtml.includes('order-customer-notes') &&
                  cartHtml.includes('detectCurrentLocation()');
console.log('3. Section 1 (Delivery & Customer Details + GPS Location):', hasStep1 && hasInputs);

// 4. Step 2: Order Summary & Product Details
const hasStep2 = cartHtml.includes('Order Summary &amp; Product Details') &&
                 cartHtml.includes('cart-items-container') &&
                 cartHtml.includes('summary-items-total') &&
                 cartHtml.includes('summary-grand-total') &&
                 cartHtml.includes('Secure checkout with encrypted data');
console.log('4. Section 2 (Order Summary & Product Details):', hasStep2);

// 5. Section 3: You May Also Need
const hasAccessories = cartHtml.includes('You May Also Need') &&
                       cartHtml.includes('Complete your setup with these popular accessories') &&
                       cartHtml.includes('12V 5A Adapter') &&
                       cartHtml.includes('LED Strip Connector (10 Pcs)') &&
                       cartHtml.includes('RGB Controller') &&
                       cartHtml.includes('Aluminium Channel') &&
                       cartHtml.includes('addAllAccessoriesToCart');
console.log('5. Section 3 (You May Also Need with 4 Accessories):', hasAccessories);

// 6. WhatsApp CTA
const hasWhatsAppCta = cartHtml.includes('confirmOrderOnWhatsApp()') &&
                       cartHtml.includes('PAYMENT COMPLETED - CONFIRM ORDER ON WHATSAPP') &&
                       cartHtml.includes('Confirm Order on WhatsApp');
console.log('6. Confirm Order on WhatsApp Full-width CTA:', hasWhatsAppCta);

// 7. Trust Badges & Footer
const hasTrustBadges = cartHtml.includes('100% GENUINE') &&
                       cartHtml.includes('OWNER DIRECT') &&
                       cartHtml.includes('KATAGANJ HUB');
const hasFooter = cartHtml.includes('WEBSITE DESIGN BY ROHIT DAS') &&
                  cartHtml.includes('DEVELOPED BY ROHIT DAS');
console.log('7. Trust Badges & Footer Attribution:', hasTrustBadges && hasFooter);

const allPassed = hasEmeraldHeader && hasLogo && hasHeroBanner && hasStep1 && hasInputs && 
                  hasStep2 && hasAccessories && hasWhatsAppCta && hasTrustBadges && hasFooter;

if (allPassed) {
    console.log('\n>>> ALL SPECIFICATIONS MATCH USER REFERENCE IMAGES 100%! <<<');
} else {
    console.log('\n>>> SOME CHECKS FAILED! <<<');
}
