const test = require('node:test'), assert = require('node:assert');
const { boot } = require('./helpers');
async function setup() {
  const a = boot(); await a.login('ahmedbk', 'ahmedbk93'); a.ev('sample()');
  const mk = async (n, u, r, st) => { a.go('acc'); a.ev(`$('#an').value='${n}';$('#au').value='${u}';$('#ap2').value='secret1';$('#ar').value='${r}';$('#as').value='${st}'`); await a.ev('addAcc()'); };
  await mk('مدير1', 'm1', 'mgr', 1); await mk('مسئول2', 'o2', 'off', 2);
  a.ev("view='frm';newF();ed.name='نموذج الموقع 2';ed.site=2;saveF()");
  a.ev('logout()'); return a;
}
const navs = a => a.ev("[...document.querySelectorAll('#nav button')].map(b=>b.textContent)");

test('each role sees only its pages', async () => {
  const a = await setup();
  await a.login('m1', 'secret1');
  const mgr = navs(a); assert.ok(mgr.includes('النماذج') && mgr.includes('سجل التدقيق') && mgr.includes('الأفراد والنقاط'));
  a.ev('logout()'); await a.login('o2', 'secret1');
  assert.deepEqual([...navs(a)], ['حضور وراحات', 'حركة النقاط', 'الملف الشخصي']);
  a.go('rep'); assert.equal(a.ev('view'), 'ent', 'officer cannot open reports');
  a.close();
});
test('non-admin data and forms are limited to own site', async () => {
  const a = await setup(); await a.login('m1', 'secret1');
  const c = a.ev("({ev:D.ev.filter(evS).length,all:D.ev.length,pass:D.pass.filter(psS).length,allp:D.pass.length,pts:scN('points'),forms:visForms().length,allf:D.forms.length})");
  assert.ok(c.ev < c.all && c.pass < c.allp && c.forms < c.allf);
  assert.equal(c.pts, 3);
  a.close();
});
test('cross-site writes and edits are rejected', async () => {
  const a = await setup(); await a.login('m1', 'secret1');
  a.go('ent'); a.ev("kind='in';render();const o=D.people.find(p=>p.site==2);$('#eu').innerHTML+='<option value=\"'+o.id+'\">x</option>';$('#eu').value=o.id;$('#et').value=dl(Date.now()+864e5*9);addEv()");
  assert.match(a.ev("$('#toast').textContent"), /خارج نطاق/);
  assert.equal(a.ev("editF(D.forms.find(f=>f.site==2).id),ed"), null);
  a.close();
});
test('account without a site gets an empty scope, never admin scope', async () => {
  const a = await setup(); await a.login('ahmedbk', 'ahmedbk93');
  a.ev('D.accounts[0].site=0;save();logout()'); await a.login('m1', 'secret1');
  assert.equal(a.ev('SC()'), -1);
  assert.deepEqual({ ...a.ev("({ev:D.ev.filter(evS).length,pass:D.pass.filter(psS).length,pts:scN('points')})") }, { ev: 0, pass: 0, pts: 0 });
  a.close();
});
