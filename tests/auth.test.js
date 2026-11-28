const test = require('node:test'), assert = require('node:assert');
const { boot } = require('./helpers');
const crypto = require('crypto');
const sha = t => crypto.createHash('sha256').update(t).digest('hex');

test('admin login succeeds, wrong password fails, default-password banner shows', async () => {
  const a = boot();
  assert.equal(await a.login('ahmedbk', 'wrong'), null);
  assert.equal(await a.login('ahmedbk', 'ahmedbk93'), 'ahmedbk');
  assert.ok(a.ev('D.adminDef'));
  a.go('dash'); assert.ok(a.ev("document.querySelector('#main .bn')"), 'banner expected');
  a.close();
});
test('changing admin password stores PBKDF2 (salted) and clears banner flag', async () => {
  const a = boot(); await a.login('ahmedbk', 'ahmedbk93');
  a.go('prof'); a.ev("$('#q_cp').value='ahmedbk93';$('#q_np').value='N3w-pass!';$('#q_rp').value='N3w-pass!'");
  await a.ev('chPw()');
  assert.ok(a.ev('D.adminPw && D.adminPw.salt.length===32 && D.adminPw.hash.length===64'));
  assert.equal(a.ev('D.adminDef'), false);
  a.ev('logout()');
  assert.equal(await a.login('ahmedbk', 'ahmedbk93'), null);
  assert.equal(await a.login('ahmedbk', 'N3w-pass!'), 'ahmedbk');
  a.close();
});
test('legacy SHA-256 account hashes are upgraded to PBKDF2 on login', async () => {
  const a = boot({ sites: [{ id: 1, name: 'س' }], people: [], points: [], ev: [], pass: [], nid: 5,
    accounts: [{ id: 'a1', user: 'old1', hash: sha('sms|old1|secret12'), role: 'mgr', name: 'قديم', site: 1, pid: 0 }] });
  assert.equal(await a.login('old1', 'secret12'), 'old1');
  assert.ok(a.ev('D.accounts[0].salt && D.accounts[0].hash.length===64'));
  a.ev('logout()');
  assert.equal(await a.login('old1', 'secret12'), 'old1');
  a.close();
});
test('lockout after 5 failures persists across reload', async () => {
  const a = boot();
  for (let i = 0; i < 5; i++) await a.login('ahmedbk', 'bad' + i);
  assert.equal(await a.login('ahmedbk', 'ahmedbk93'), null);
  assert.match(a.ev("$('#le').textContent"), /محاولات كثيرة/);
  assert.ok(a.ev("JSON.parse(localStorage.getItem('sms_lk')).u") > Date.now());
  a.close();
});
