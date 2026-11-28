// Builds www/index.html (PWA) and dist/SecurityLog-App.html (standalone) from src/.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), src = path.join(root, 'src');
const read = f => fs.readFileSync(f, 'utf8');
const tpl = read(path.join(src, 'index.template.html'));
const css = read(path.join(src, 'style.css')).replace(/\s+$/, '');
const jsDir = path.join(src, 'js');
const files = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort();
const js = files.map(f => read(path.join(jsDir, f)).replace(/\s+$/, '')).join('\n');
try { new Function(js); } catch (e) { console.error('Syntax error in combined script:', e.message); process.exit(1); }
const PWA_HEAD = '<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#17242b"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/icon-192.png">';
const PWA_JS = "if('serviceWorker' in navigator&&/^https?:/.test(location.protocol)){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}";
const make = pwa => tpl.replace('/*STYLE*/', () => css).replace('/*SCRIPT*/', () => js)
  .replace('<!--PWA_HEAD-->', () => pwa ? PWA_HEAD : '').replace('/*PWA_JS*/', () => pwa ? PWA_JS : '');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'www', 'index.html'), make(true));
fs.writeFileSync(path.join(root, 'dist', 'SecurityLog-App.html'), make(false));
console.log('built www/index.html and dist/SecurityLog-App.html from', files.length, 'modules');
