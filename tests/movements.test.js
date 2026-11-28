const test = require('node:test'), assert = require('node:assert');
const { boot } = require('./helpers');
test('exit completes the entry record instead of creating a copy', async () => {
  const a = boot(); await a.login('ahmedbk', 'ahmedbk93'); a.ev('sample()');
  a.go('pas'); a.ev("pm='in';cf='fv';render();$('#pp').value=D.points[0].id;$('#fv_name').value='زائر';addPass()");
  const rec = a.ev('D.pass[D.pass.length-1]'); assert.equal(rec.out, null);
  const n = a.ev('D.pass.length');
  a.ev(`pm='out';xo=${rec.id};render();$('#xp').value=D.points[1].id;$('#xt').value=dl(Date.now()+36e5);$('#xn').value='تم';saveExit()`);
  assert.equal(a.ev('D.pass.length'), n, 'no new record on exit');
  const done = a.ev(`D.pass.find(x=>x.id==${rec.id})`);
  assert.ok(done.out && done.out.n === 'تم' && done.out.t > done.t);
  a.close();
});
test('exit before entry time is rejected; undo reopens the record', async () => {
  const a = boot(); await a.login('ahmedbk', 'ahmedbk93'); a.ev('sample()');
  a.go('pas'); a.ev("pm='in';cf='fv';render();$('#pp').value=D.points[0].id;$('#fv_name').value='ز';addPass()");
  const id = a.ev('D.pass[D.pass.length-1].id');
  a.ev(`pm='out';xo=${id};render();$('#xp').value=D.points[0].id;$('#xt').value=dl(Date.now()-864e5*3);saveExit()`);
  assert.match(a.ev("$('#toast').textContent"), /قبل وقت الدخول/);
  a.ev(`D.pass.find(x=>x.id==${id}).out={t:Date.now()+1,p:D.points[0].id,sig:'',v:{},n:''};undoOut(${id})`);
  assert.equal(a.ev(`D.pass.find(x=>x.id==${id}).out`), null);
  a.close();
});
test('late arrival is detected from shift start and tolerance', async () => {
  const a = boot(); await a.login('ahmedbk', 'ahmedbk93'); a.ev('sample()');
  a.go('set'); a.ev("$('#pn').value='جديد';$('#ps').value=D.sites[0].id;$('#psh').value='m';addP()");
  a.go('ent'); a.ev("kind='in';render();const p=D.people[D.people.length-1];$('#eu').value=p.id;$('#et').value=dl(new Date().setHours(9,0,0,0));addEv()");
  assert.equal(a.ev('D.ev[D.ev.length-1].late'), 120);
  a.close();
});
test('reports include movement and traffic sections without errors', async () => {
  const a = boot(); await a.login('ahmedbk', 'ahmedbk93'); a.ev('sample()');
  for (const t of ['daily', 'weekly', 'monthly', 'quarterly', 'semi', 'annual']) { a.ev(`R.type='${t}';R.from='';view='rep';render()`); assert.match(a.text(), /حركة المرور عبر النقاط/); }
  assert.match(a.ev("passCsv(0,Date.now()+1e10,new Set(D.points.map(p=>p.id)))"), /النقطة,دخول,خروج/);
  a.close();
});
test('backup then restore round-trips all data', async () => {
  const a = boot(); await a.login('ahmedbk', 'ahmedbk93'); a.ev('sample()');
  a.go('set'); a.ev('bk(1)'); const txt = a.ev("$('#bkt').value"); const counts = a.ev('[D.points.length,D.people.length,D.pass.length]');
  a.ev('D.points=[];D.people=[];D.pass=[];save()'); a.go('set');
  a.ev(`$('#bkt').value=${JSON.stringify(txt)};rst()`); a.ev('rst()');
  assert.deepEqual([...a.ev('[D.points.length,D.people.length,D.pass.length]')], [...counts]);
  a.close();
});
