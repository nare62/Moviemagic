const fs = require('fs');
const path = require('path');
const root = __dirname;
const out = path.join(root, 'dist');
const files = ['index.html', 'login.html', 'style.css', 'script.js', 'api.js'];
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const file of files) {
  const from = path.join(root, file);
  if (!fs.existsSync(from)) throw new Error(`Required frontend file missing: ${file}`);
  fs.copyFileSync(from, path.join(out, file));
}
console.log(`MovieMagic static frontend prepared in ${out}`);
