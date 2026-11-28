const AH='1794b1b72cb9b842180ff5765c3a68b848f5c0062317ed971b2e8fe3d0e6c3c2',ITER=100000;
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return hx(b)}
const hx=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function pbk(pw,saltHex){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return hx(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new Uint8Array(saltHex.match(/../g).map(h=>parseInt(h,16))),iterations:ITER,hash:'SHA-256'},k,256))}
async function mkPw(pw){const salt=hx(crypto.getRandomValues(new Uint8Array(16)));return{salt,hash:await pbk(pw,salt)}}
async function auth(u,pw){
 if(u=='ahmedbk'){let ok;if(D.adminPw)ok=(await pbk(pw,D.adminPw.salt))==D.adminPw.hash;else ok=(await sha('sms|'+u+'|'+pw))==(D.adminHash||AH);if(!ok)return null;D.adminDef=!D.adminPw&&!D.adminHash;return{user:u,role:'admin',name:(D.prof.ahmedbk||{}).name||'الأدمن',site:0}}
 const a=D.accounts.find(x=>x.user==u);if(!a){await pbk(pw,'00'.repeat(16));return null}
 let ok;if(a.salt)ok=(await pbk(pw,a.salt))==a.hash;else{ok=(await sha('sms|'+u+'|'+pw))==a.hash;if(ok){Object.assign(a,await mkPw(pw));save()}}
 return ok?{user:u,role:a.role,name:a.name,site:a.site||0,pid:a.pid||0}:null}
const LK={g(){try{return JSON.parse(localStorage.getItem('sms_lk'))||{f:0,u:0}}catch(e){return{f:0,u:0}}},s(v){try{localStorage.setItem('sms_lk',JSON.stringify(v))}catch(e){}}};
let lastAct=Date.now();const IDLE=30*60*1000;
['click','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{lastAct=Date.now()},true));
setInterval(()=>{if(me&&Date.now()-lastAct>IDLE){logout();toast('تم تسجيل الخروج تلقائياً لعدم النشاط')}},30000);
function showApp(on){$('#lg').hidden=on;$('#ap').hidden=!on;if(on)render();else{$('#lp').value='';$('#le').textContent=''}}
async function login(e){e.preventDefault();const er=$('#le'),k=LK.g();if(Date.now()<k.u){er.textContent='محاولات كثيرة. انتظر '+Math.ceil((k.u-Date.now())/1000)+' ثانية.';return false}
 let m=null;const u=$('#lu').value.trim();try{m=await auth(u,$('#lp').value)}catch(x){er.textContent='تعذر التحقق في هذا المتصفح';return false}
 if(m){LK.s({f:0,u:0});lastAct=Date.now();me=m;view=ALW[m.role].includes('dash')?'dash':'ent';R.sec='';aud('تسجيل دخول');fl={u:0,p:0,k:'',q:''};pf={p:0,f:'',dr:'',q:''};R.u=0;R.p=0;R.site=0;pc={p:0,u:0};try{sessionStorage.setItem('sms_u',u)}catch(x){}showApp(true)}else{k.f++;if(k.f%5==0)k.u=Date.now()+30000*Math.pow(2,Math.min(5,k.f/5-1));LK.s(k);er.textContent='اسم المستخدم أو كلمة المرور غير صحيحة'}return false}
function logout(){if(me)aud('تسجيل خروج');try{sessionStorage.removeItem('sms_u')}catch(x){}me=null;showApp(false)}
try{const u=sessionStorage.getItem('sms_u');if(u=='ahmedbk')me={user:u,role:'admin',name:(D.prof.ahmedbk||{}).name||'الأدمن',site:0};else{const a=D.accounts.find(x=>x.user==u);if(a)me={user:u,role:a.role,name:a.name,site:a.site||0,pid:a.pid||0}}}catch(x){}showApp(!!me);
