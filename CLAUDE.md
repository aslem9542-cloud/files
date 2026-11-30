# سجل حركات الأمن (Security Movement Log)

تطبيق عربي RTL لتسجيل حضور وراحات الأفراد الأمنيين، وزيارات النقاط الأمنية، وحركة المرور (دخول/خروج) عبر النقاط، مع تقارير. يعمل بلا خادم: البيانات في `localStorage`.

## الأوامر
- `npm run build` — يبني `www/index.html` (PWA) و`dist/SecurityLog-App.html` (ملف مستقل) من `src/`.
- `npm test` — يبني ثم يشغّل اختبارات jsdom (`tests/*.test.js`). شغّله قبل أي إصدار.
- `npm run check` — فحص صياغة كل ملفات المصدر ثم البناء.
- `node tools/bump.js X.Y.Z` — رفع الإصدار في كل الملفات.

## البنية
- `src/js/*.js` تُدمج بالترتيب الرقمي في سكربت واحد (نطاق عام مشترك): core، entry، log، reports، setup، forms-traffic، roles-accounts، profile، dashboard-admin، render، auth-init.
- **لا تعدّل `www/index.html` ولا `desktop/www` ولا `android/www` ولا `dist/`** (مولّدة؛ الـ hook يمنع ذلك). عدّل `src/` ثم `npm run build`.
- `desktop/` Electron + NSIS، `android/` Capacitor (مشروع أندرويد الأصلي في `android/android/` مُدرَج في git؛ `npm run sync` داخل `android/` ينسخ `../www` إليه). مجلد `android/keystore/` سرّي ولا يُرفع.

## هيكل البيانات `D` (يُحفظ في `localStorage['sms_mv']`)
`sectors[] sites[{id,name,sec}] people[] points[] ev[] pass[] forms[] accounts[] prof{} cfg{} audit[] nid`
- `ev`: حركات حضور/راحة/انتقال/زيارة نقطة `{id,t,u,p,k,s,n,late,sig,by}`.
- `pass`: **سجل مرور واحد لكل دخول**: `{id,t,p,f,v,sig,by,out:null|{t,p,sig,by,v,n}}`. **الخروج يُكمل سجل الدخول نفسه ولا يُنشئ نسخة منه.**
- `forms[].fields[].when` = `in` أو `out` (حقول الدخول وحقول الخروج).

## قواعد صارمة
1. **نطاق الموقع:** كل غير-أدمن مقيّد بموقعه. استخدم `SC()` و`evS` و`psS` و`scN` و`visForms()` عند أي قراءة، وتحقق من النطاق عند أي كتابة أو حذف. حساب بلا موقع يعطي `SC()==-1` (نطاق فارغ) وليس نطاق الأدمن.
2. **الهروب (XSS):** أي نص مصدره المستخدم داخل قالب HTML يمر عبر `esc()`. اختبار `security.test.js` يفشل عند أي ثغرة.
3. **كلمات المرور:** PBKDF2 مع salt (`mkPw`/`pbk`/`auth`). لا تخزّن نصاً صريحاً. حسابات SHA القديمة تُرقّى عند أول دخول.
4. **التدقيق:** استدعِ `aud('...')` لكل عملية إنشاء/حذف/تغيير حساس.
5. **الواجهة عربية RTL**، أرقام عبر `N()`، تواريخ عبر `dt()`.
6. أضف اختباراً في `tests/` لكل سلوك جديد.

## حدود معروفة
الأمان كله داخل المتصفح (لا خادم): الصلاحيات حماية واجهة وليست حماية بيانات. للاستخدام متعدد المستخدمين يلزم خادم وقاعدة بيانات (Node/NestJS + PostgreSQL حسب وثيقة المتطلبات).
