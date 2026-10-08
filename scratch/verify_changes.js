const http = require('http');
const fs = require('fs');

function fetch(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

async function run() {
  console.log('=== VERIFYING RECENT CHANGES ===');

  // 1. Check HTML files for theme switch removal
  ['index.html', 'product.html', 'cart.html'].forEach(f => {
    const html = fs.readFileSync(f, 'utf8');
    const hasThemeSwitch = html.includes('ezone-theme-selector-section');
    const hasNavbarThemeToggle = html.includes('toggleEzoneTheme()');
    console.log(`[${f}] ezone-theme-selector-section removed:`, !hasThemeSwitch);
    console.log(`[${f}] navbar theme toggle intact:`, hasNavbarThemeToggle);
  });

  // 2. Check Services banner in index.html
  const indexHtml = fs.readFileSync('index.html', 'utf8');
  const hasServicesBanner = indexHtml.includes('class="services-department-banner') || indexHtml.includes('services-department-banner');
  const hasBannerGlow = indexHtml.includes('services-banner-ambient-glow');
  const hasHotlineCard = indexHtml.includes('services-hotline-card');
  const hasPhone = indexHtml.includes('8276969741');
  const hasWhatsApp = indexHtml.includes('Book on WhatsApp');
  console.log('\n[index.html Services Banner]');
  console.log('  services-department-banner class:', hasServicesBanner);
  console.log('  services-banner-ambient-glow:', hasBannerGlow);
  console.log('  services-hotline-card:', hasHotlineCard);
  console.log('  hotline number 8276969741:', hasPhone);
  console.log('  WhatsApp booking button:', hasWhatsApp);

  // 3. Verify section tag closure
  const srvIdx = indexHtml.indexOf('id="services-section"');
  const footerIdx = indexHtml.indexOf('<footer');
  const srvCloseIdx = indexHtml.indexOf('</section>', srvIdx);
  const isProperlyClosedBeforeFooter = srvCloseIdx !== -1 && srvCloseIdx < footerIdx;
  console.log('  services-section closed before footer:', isProperlyClosedBeforeFooter);

  // 4. Verify roxx-ai-widget in CSS
  const roxCss = fs.readFileSync('css/roxx-ai.css', 'utf8');
  const modernCss = fs.readFileSync('css/modern-ui.css', 'utf8');
  const darkCss = fs.readFileSync('css/dark-theme.css', 'utf8');

  console.log('\n[CSS Floating Rox AI Widget]');
  console.log('  roxx-ai.css position fixed !important:', roxCss.includes('position: fixed !important;'));
  console.log('  modern-ui.css position fixed !important:', modernCss.includes('position: fixed !important;'));
  console.log('  roxx-ai.css contain: layout removed:', !roxCss.includes('contain: layout;'));

  console.log('\n[CSS Services Banner Styles]');
  console.log('  modern-ui.css has .services-department-banner:', modernCss.includes('.services-department-banner'));
  console.log('  modern-ui.css has .services-hotline-card:', modernCss.includes('.services-hotline-card'));
  console.log('  dark-theme.css has html.dark .services-department-banner:', darkCss.includes('html.dark .services-department-banner'));

  // 5. Test Live Localhost Server
  console.log('\n[Live Server HTTP Test]');
  const resIndex = await fetch('http://localhost:3000/index.html');
  console.log('  http://localhost:3000/index.html status:', resIndex.status, 'len:', resIndex.body.length);
  const resCss = await fetch('http://localhost:3000/css/roxx-ai.css');
  console.log('  http://localhost:3000/css/roxx-ai.css status:', resCss.status, 'len:', resCss.body.length);
  const resModern = await fetch('http://localhost:3000/css/modern-ui.css');
  console.log('  http://localhost:3000/css/modern-ui.css status:', resModern.status, 'len:', resModern.body.length);

  console.log('\nALL CHECKS COMPLETED!');
}

run().catch(console.error);
