// Test email avatar generator
function getEmailColor(email) {
    if (!email) return '005244';
    const palette = ['005244', '0f766e', '0284c7', '2563eb', '7c3aed', '9333ea', 'c026d3', 'e11d48', 'ea580c', 'd97706'];
    let hash = 0;
    const clean = String(email).trim().toLowerCase();
    for (let i = 0; i < clean.length; i++) {
        hash = ((hash << 5) - hash) + clean.charCodeAt(i);
        hash |= 0;
    }
    const idx = Math.abs(hash) % palette.length;
    return palette[idx];
}

function getInitials(name, email) {
    let text = (name || '').trim();
    if (!text && email) {
        text = email.split('@')[0].replace(/[._]/g, ' ');
    }
    if (!text) return 'EZ';
    const parts = text.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return text.substring(0, 2).toUpperCase();
}

function getSvgAvatarDataUrl(name, email) {
    const initials = getInitials(name, email);
    const color = '#' + getEmailColor(email);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${color}"/>
          <stop offset="100%" stop-color="#022c22"/>
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="64" fill="url(#grad)"/>
      <text x="50%" y="54%" text-anchor="middle" dy=".3em" fill="#ffffff" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif" font-size="52" font-weight="900" letter-spacing="1">${initials}</text>
    </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

console.log('rohit@gmail.com initials:', getInitials('Rohit Das', 'rohit@gmail.com'));
console.log('rohit@gmail.com color:', getEmailColor('rohit@gmail.com'));
console.log('client@ezone.com color:', getEmailColor('client@ezone.com'));
console.log('Sample SVG URL:', getSvgAvatarDataUrl('Rohit Das', 'rohit@gmail.com').substring(0, 80) + '...');
