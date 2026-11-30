// Usage: node tools/bump.js 1.2.0 — updates version everywhere and the service-worker cache name.
const fs = require('fs'), path = require('path');
const v = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(v || '')) { console.error('Usage: node tools/bump.js X.Y.Z'); process.exit(1); }
const root = path.join(__dirname, '..');
const edit = (f, fn, enc = 'utf8') => { const p = path.join(root, f); fs.writeFileSync(p, fn(fs.readFileSync(p, 'utf8')), enc); };
edit('package.json', s => s.replace(/"version": "[^"]+"/, `"version": "${v}"`));
edit('desktop/package.json', s => s.replace(/"version": "[^"]+"/, `"version": "${v}"`));
edit('android/package.json', s => s.replace(/"version": "[^"]+"/, `"version": "${v}"`));
edit('desktop/installer.nsi', s => s.replace(/!define APP_VER "[^"]+"/, `!define APP_VER "${v}"`));
edit('www/sw.js', s => s.replace(/const C='[^']+'/, `const C='sms-${v}'`));
edit('android/android/app/build.gradle', s => { const [a, b, c] = v.split('.').map(Number); return s.replace(/versionCode \d+/, `versionCode ${a * 10000 + b * 100 + c}`).replace(/versionName "[^"]+"/, `versionName "${v}"`); });
console.log('version set to', v);
