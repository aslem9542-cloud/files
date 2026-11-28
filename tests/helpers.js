const { JSDOM } = require('jsdom');
const fs = require('fs'), path = require('path'), nodeCrypto = require('crypto');
const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'SecurityLog-App.html'), 'utf8').replace(/<link[^>]*>/, '');
function boot(seed) {
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://app.test/',
    beforeParse(w) {
      w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
      if (!w.crypto || !w.crypto.subtle) Object.defineProperty(w, 'crypto', { value: nodeCrypto.webcrypto });
      if (seed) w.localStorage.setItem('sms_mv', JSON.stringify(seed));
    }
  });
  const w = dom.window;
  const app = {
    w, ev: s => w.eval(s),
    async login(u, p) {
      app.ev(`$('#lu').value=${JSON.stringify(u)};$('#lp').value=${JSON.stringify(p)}`);
      await app.ev('login({preventDefault(){}})');
      return app.ev('me&&me.user');
    },
    text: () => app.ev("document.querySelector('#main').textContent"),
    go: v => app.ev(`view='${v}';render()`),
    close: () => w.close()
  };
  return app;
}
module.exports = { boot };
