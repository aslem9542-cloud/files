// PreToolUse: block edits to generated/vendored files. Exit code 2 = block, stderr is shown to Claude.
let input = '';
process.stdin.on('data', d => (input += d)).on('end', () => {
  let p = '';
  try { p = (JSON.parse(input).tool_input || {}).file_path || ''; } catch (e) {}
  p = p.replace(/\\/g, '/');
  const rules = [
    [/(^|\/)(desktop|android)\/www\//, 'desktop/www and android/www are copied from www/ on every build.'],
    [/(^|\/)www\/index\.html$/, 'www/index.html is generated. Edit src/ (src/js/*.js, src/style.css, src/index.template.html) then run: npm run build'],
    [/(^|\/)dist\//, 'dist/ is build output.'],
    [/(^|\/)node_modules\//, 'node_modules is managed by npm.']
  ];
  for (const [re, why] of rules) if (re.test(p)) { console.error(`Blocked: ${p}\n${why}`); process.exit(2); }
});
