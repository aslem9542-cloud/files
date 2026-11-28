// PostToolUse: syntax-check edited JS/HTML. Exit code 2 feeds the error back to Claude.
const { spawnSync } = require('child_process');
let input = '';
process.stdin.on('data', d => (input += d)).on('end', () => {
  let p = '';
  try { p = (JSON.parse(input).tool_input || {}).file_path || ''; } catch (e) {}
  if (!/\.(js|html)$/.test(p)) process.exit(0);
  const r = spawnSync(process.execPath, [require('path').join(__dirname, '..', '..', 'tools', 'check-syntax.js'), p], { encoding: 'utf8' });
  if (r.status) { console.error(r.stderr || r.stdout); process.exit(2); }
});
