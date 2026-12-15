// Sanity checks for index.html. Run with `npm test`.
// Catches the bugs that are easy to make when adding or editing a review by hand.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const errors = [];

const FIELDS = ['Color', 'Bouquet', 'Sweetness', 'Body/Texture', 'Flavor', 'Finish', 'Quality'];
const MAX = { Color: 1, Bouquet: 1, Sweetness: 2, 'Body/Texture': 2, Flavor: 6, Finish: 1, Quality: 4 };

// Grid captions: modal id -> { name, score }
const captions = new Map();
const captionRe = /href="#(portfolioModal[\w-]+)"[\s\S]*?<h4>(.*?)<\/h4>\s*<p class="text-muted">Score: ([\d.]+)\/17<\/p>/g;
for (const m of html.matchAll(captionRe)) captions.set(m[1], { name: m[2], score: parseFloat(m[3]) });

// Modals: id -> { name, breakdown }
const modalRe = /id="(portfolioModal[\w-]+)"[\s\S]*?<h2 class="portfolio">(.*?)<\/h2>\s*<p class="item-intro">([\s\S]*?)<\/p>/g;
let modals = 0;
let lastScore = -Infinity;
for (const m of html.matchAll(modalRe)) {
  modals += 1;
  const [, id, name, body] = m;
  const pts = [...body.matchAll(/(Color|Bouquet|Sweetness|Body\/Texture|Flavor|Finish|Quality)\s*[–-]\s*([\d.]+)/g)];
  const labels = pts.map((p) => p[1]);
  if (labels.join() !== FIELDS.join()) errors.push(`${name}: breakdown should list ${FIELDS.join(', ')}`);
  for (const [, label, val] of pts) {
    if (parseFloat(val) > MAX[label]) errors.push(`${name}: ${label} is ${val}, max is ${MAX[label]}`);
  }
  const total = pts.reduce((sum, p) => sum + parseFloat(p[2]), 0);
  const cap = captions.get(id);
  if (!cap) {
    errors.push(`${name}: no grid card links to #${id}`);
    continue;
  }
  if (cap.name !== name) errors.push(`${id}: grid says "${cap.name}" but review says "${name}"`);
  if (Math.abs(cap.score - total) > 0.001) errors.push(`${name}: grid score ${cap.score} but breakdown adds up to ${total}`);
}
if (modals !== captions.size) errors.push(`${captions.size} grid cards but ${modals} reviews`);

// Grid should run worst to best
for (const { name, score } of captions.values()) {
  if (score < lastScore) errors.push(`${name} (${score}) is out of order in the worst-to-best grid`);
  lastScore = score;
}

// Every local image exists
for (const m of html.matchAll(/src="((?:img|vendor|js|css)\/[^"]+)"/g)) {
  if (!fs.existsSync(path.join(root, decodeURIComponent(m[1])))) errors.push(`Missing file: ${m[1]}`);
}

// No insecure or third-party scripts
for (const m of html.matchAll(/<script[^>]*src="([^"]+)"/g)) {
  if (/^(https?:)?\/\//.test(m[1])) errors.push(`External script: ${m[1]} (vendor it instead)`);
}

// Structured data parses
for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
  try { JSON.parse(m[1]); } catch (e) { errors.push(`Structured data is not valid JSON: ${e.message}`); }
}

if (errors.length) {
  console.error(`Found ${errors.length} problem(s):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`OK: ${modals} reviews checked.`);
