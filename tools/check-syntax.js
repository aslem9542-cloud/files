// Usage: node tools/check-syntax.js <file...>  — syntax-checks .js files and the inline script of .html files.
const fs = require('fs');
let bad = 0;
for (const f of process.argv.slice(2)) {
  if (!fs.existsSync(f)) continue;
  let code = fs.readFileSync(f, 'utf8');
  if (f.endsWith('.html')) { const m = code.match(/<script>([\s\S]*)<\/script>/); if (!m) continue; code = m[1]; }
  else if (!f.endsWith('.js')) continue;
  try { new Function(code); } catch (e) { bad++; console.error(`Syntax error in ${f}: ${e.message}`); }
}
process.exit(bad ? 1 : 0);
