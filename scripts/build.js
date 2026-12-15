// Copies only the files the website needs into dist/ for Cloudflare.
// Source files (package.json, scss/, scripts/, README, etc.) stay out of the deploy.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'dist');

const FILES = [
  'index.html', '404.html', 'robots.txt', 'sitemap.xml', 'llms.txt', '_headers',
  'favicon.ico', 'favicon.svg', 'apple-touch-icon.png',
];
const DIRS = ['css', 'js', 'img', 'vendor'];
const SKIP = /\.(map|less|scss|md|txt)$|\/(less|scss)\/|package\.json$/;

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);

for (const f of FILES) fs.copyFileSync(path.join(root, f), path.join(out, f));
for (const d of DIRS) {
  fs.cpSync(path.join(root, d), path.join(out, d), {
    recursive: true,
    filter: (src) => !SKIP.test(src.split(path.sep).join('/')),
  });
}
console.log('Built dist/');
