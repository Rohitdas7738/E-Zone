const fs = require('fs');

const doc = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const targetIds = ['bl-12w-jj', 'bl-14w-sf', 'bl-14w-pr', 'bl-14w-jj', 'bl-15w-jj'];

console.log('--- DOC-20260821-WA0010.html VERIFICATION ---');
targetIds.forEach(id => {
  const needle = '"id":"' + id + '"';
  const pos = doc.indexOf(needle);
  if (pos !== -1) {
    const end = doc.indexOf('}', pos);
    console.log(doc.substring(pos, end + 1));
  } else {
    console.log(id, 'NOT FOUND');
  }
});
