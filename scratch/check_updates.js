const { execSync } = require('child_process');
const fs = require('fs');

// Let's get the commit log
const log = execSync('git log -n 10 --format="%h %ad %s" --date=short').toString();
console.log('Recent commits:\n' + log);

// Let's see what changed in js/data/products.js across recent commits
// Let's find the commit before yesterday (15-Sep-26)
// e05b096 was on Tue Sep 15 01:06:17 2026.
// fbae14a was on feat: add Aroma product images, catalogs...
// Let's check commit hashes
