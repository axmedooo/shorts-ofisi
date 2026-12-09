// Gömülü veriyi yerel arşivden (gunler/*.json) yeniden kurar: en yeni 30 gün index.html'e girer.
const fs = require('fs'), path = require('path');
const dir = __dirname, arch = path.join(dir, 'gunler'), page = path.join(dir, 'index.html');
const days = fs.readdirSync(arch)
  .filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
  .sort().reverse().slice(0, 30)
  .map(f => { try { const j = JSON.parse(fs.readFileSync(path.join(arch, f), 'utf8')); return Array.isArray(j.shorts) ? j : null } catch (e) { console.error('atlandı:', f, e.message); return null } })
  .filter(Boolean);
if (!days.length) { console.error('Arşivde geçerli gün yok'); process.exit(1) }
let h = fs.readFileSync(page, 'utf8');
const re = /(<script id="seed" type="application\/json">)[\s\S]*?(<\/script>)/;
if (!re.test(h)) { console.error('seed etiketi bulunamadı'); process.exit(1) }
const seed = JSON.stringify(days).replace(/</g, '\\u003c');
h = h.replace(re, (m, a, b) => a + seed + b);
fs.writeFileSync(page, h);
new Function(h.match(/<script>\n([\s\S]*?)<\/script>/)[1]); // sözdizimi kontrolü
console.log('Gömülen günler:', days.map(d => d.date).join(', '));
require('./build-en.js');
