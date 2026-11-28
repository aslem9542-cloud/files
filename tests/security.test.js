const test = require('node:test'), assert = require('node:assert');
const { boot } = require('./helpers');
const X = '<img src=x data-pwn=1>', Y = '"><svg data-pwn=1>';
test('malicious names/notes never become DOM elements in any page', async () => {
  const a = boot(); await a.login('ahmedbk', 'ahmedbk93'); a.ev('sample()');
  a.ev(`D.sectors[0].name=${JSON.stringify(X)};D.sites[0].name=${JSON.stringify(X)};D.people[0].name=${JSON.stringify(X)};D.people[0].emp=${JSON.stringify(Y)};D.points[0].name=${JSON.stringify(X)};
   D.forms[0].name=${JSON.stringify(X)};D.forms[0].fields[0].label=${JSON.stringify(Y)};D.ev[D.ev.length-1].n=${JSON.stringify(X)};D.pass[D.pass.length-1].v.name=${JSON.stringify(X)};D.pass[D.pass.length-1].sig=${JSON.stringify(X)};
   D.prof.ahmedbk={name:${JSON.stringify(X)},title:${JSON.stringify(Y)}};me.name=${JSON.stringify(X)};D.audit.unshift({t:Date.now(),u:${JSON.stringify(X)},a:${JSON.stringify(Y)},site:0});
   D.accounts.push({id:'a9',user:${JSON.stringify(X)},salt:'00',hash:'00',role:'mgr',name:${JSON.stringify(X)},site:1,pid:0})`);
  for (const v of ['dash', 'ent', 'pas', 'frm', 'log', 'rep', 'set', 'acc', 'aud', 'prof']) {
    a.ev(`view='${v}';render()`);
    assert.equal(a.ev("document.querySelectorAll('[data-pwn]').length"), 0, `injection in page ${v}`);
  }
  a.ev("view='pas';pm='out';render()"); assert.equal(a.ev("document.querySelectorAll('[data-pwn]').length"), 0);
  a.ev("view='frm';editF(D.forms[0].id)"); assert.equal(a.ev("document.querySelectorAll('[data-pwn]').length"), 0);
  a.close();
});
test('saving failure is reported instead of silent', async () => {
  const a = boot(); await a.login('ahmedbk', 'ahmedbk93');
  a.w.Storage.prototype.setItem = function () { throw new Error('quota'); }; a.ev('save()');
  assert.match(a.ev("$('#toast').textContent"), /تعذر الحفظ/);
  a.close();
});
