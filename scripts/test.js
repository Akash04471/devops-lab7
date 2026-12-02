const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const builtPage = path.resolve(__dirname, '..', 'dist', 'index.html');

assert.ok(fs.existsSync(builtPage), 'Run the build before testing the site.');
const html = fs.readFileSync(builtPage, 'utf8');
assert.match(html, /<title>CI\/CD Demonstration<\/title>/);
assert.match(html, /<h1[^>]*>CI\/CD Demonstration<\/h1>/);

console.log('Tests passed: built site contains the expected title and heading.');
