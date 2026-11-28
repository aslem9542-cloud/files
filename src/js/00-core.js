const $=s=>document.querySelector(s),N=x=>Number(x).toLocaleString('ar-EG'),P=(a,b)=>b?Math.round(a*100/b):0;
const pad=n=>String(n).padStart(2,'0'),dk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const tm=ms=>pad(new Date(ms).getHours())+':'+pad(new Date(ms).getMinutes()),dt=ms=>dk(new Date(ms))+' '+tm(ms);
const dl=ms=>{const d=new Date(ms);return dk(d)+'T'+tm(ms)};
const hh=ms=>N((ms/36e5).toFixed(1));
const K={in:['حضور','🟢'],out:['انصراف','🔴'],bs:['بدء راحة','☕'],be:['إنهاء راحة','↩️'],move:['انتقال إلى نقطة','➡️'],visit:['تسجيل نقطة','📍']};
const ST={ok:['سليمة','✅','ok'],note:['ملاحظة','⚠️','wn'],fault:['عطل','❌','er'],maint:['صيانة','🔧','mt']};
const TY={gate:'بوابة',patrol:'دورية',cctv:'مراقبة'},SHF={m:'صباحية',e:'مسائية',n:'ليلية'};
const RT={daily:['يومي',1],weekly:['أسبوعي',7],monthly:['شهري',30],quarterly:['ربع سنوي',90],semi:['نصف سنوي',180],annual:['سنوي',365]};
let D={sites:[],people:[],points:[],ev:[],pass:[],forms:defForms(),accounts:[],prof:{},nid:1};
try{const s=localStorage.getItem('sms_mv');if(s)D=JSON.parse(s)}catch(e){}
D.pass=D.pass||[];const save=()=>{try{localStorage.setItem('sms_mv',JSON.stringify(D))}catch(e){try{toast('تعذر الحفظ: التخزين ممتلئ أو غير متاح')}catch(x){}}};
const id=()=>D.nid++;
const nm=(a,i)=>(D[a].find(x=>x.id==i)||{name:'—'}).name;
const NAV=[['dash','لوحة التحكم'],['ent','حضور وراحات'],['pas','حركة النقاط'],['frm','النماذج'],['log','سجل الحركات'],['rep','التقارير'],['set','الأفراد والنقاط'],['acc','الحسابات والأدوار'],['aud','سجل التدقيق'],['prof','الملف الشخصي']];
let view='ent',kind='in',pend='ok',cdel=0,fl={u:0,p:0,k:'',q:''},R={type:'daily',from:'',to:'',site:0,u:0,p:0};
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',2400)}
const sel=(a,v,all,fn)=>{let l=D[a].filter(fn||(()=>1));const c=SC();if(c)l=l.filter(x=>(a=='sites'?x.id:x.site)==c);return(a=='sites'&&c?'':`<option value="0">${all}</option>`)+l.map(x=>`<option value="${x.id}" ${v==x.id?'selected':''}>${esc(x.name)}</option>`).join('')};
const tag=k=>k?`<span class="t ${ST[k][2]}">${ST[k][1]} ${ST[k][0]}</span>`:'';
function bars(items,max,fmt){if(!items.length)return'<span class="mu">لا بيانات</span>';const W=640,H=140,bw=W/Math.max(items.length,4);return `<svg viewBox="0 0 ${W} ${H+22}" width="100%" role="img" aria-label="رسم بياني">`+items.map((v,i)=>{const h=max?v.v/max*H:0,x=W-(i+1)*bw;return `<rect x="${x+4}" y="${H-h}" width="${bw-8}" height="${h}" rx="3" fill="var(--ac)"/><text x="${x+bw/2}" y="${H+14}" text-anchor="middle" font-size="11" fill="var(--mu)">${esc(v.l)}</text><text x="${x+bw/2}" y="${H-h-4}" text-anchor="middle" font-size="11" fill="var(--ink)">${fmt(v.v)}</text>`}).join('')+'</svg>'}
