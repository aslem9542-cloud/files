// ---------- entry
function ent(){if(!scN('people')||!scN('points'))return emptyMsg('setup');
 const needP=kind=='move'||kind=='visit',last=D.ev.filter(evS).slice(-8).reverse();
 return `<div class="ty">${Object.keys(K).map(k=>`<button class="${kind==k?'on':''}" onclick="kind='${k}';render()">${K[k][1]} ${K[k][0]}</button>`).join('')}</div>
 <div class="pn"><div class="fm"><label>الفرد${recSel('eu','اختر الفرد')}</label>
 ${needP?`<label>النقطة الأمنية<select id="ep">${sel('points',0,'اختر النقطة')}</select></label>`:''}
 <label>التاريخ والوقت<input type="datetime-local" id="et" value="${dl(Date.now())}"></label></div>
 ${kind=='visit'?`<p class="mu" style="margin:12px 0 4px">حالة النقطة</p><div class="ty" id="sb">${Object.keys(ST).map(k=>`<button class="${pend==k?'on':''}" onclick="pend='${k}';document.querySelectorAll('#sb button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${ST[k][1]} ${ST[k][0]}</button>`).join('')}</div>`:''}
 <label class="mu" style="display:flex;flex-direction:column;margin:10px 0;font-size:13px">ملاحظات<input id="en" placeholder="اختياري"></label>
 <button class="b" onclick="addEv()">حفظ الحركة</button></div>
 <div class="pn"><h3>آخر الحركات</h3>${evTable(last,0)}</div>`}
let kept={};function keep(){kept={u:$('#eu')&&$('#eu').value,p:$('#ep')&&$('#ep').value}}
function addEv(){const u=+$('#eu').value,p=$('#ep')?+$('#ep').value:0;if(!u)return toast('اختر الفرد');if(SC()&&((D.people.find(x=>x.id==u)||{}).site!=SC()||(p&&(D.points.find(x=>x.id==p)||{}).site!=SC())))return toast('خارج نطاق موقعك');if((kind=='move'||kind=='visit')&&!p)return toast('اختر النقطة');
 const t=new Date($('#et').value).getTime()||Date.now();
 const last=D.ev.filter(e=>e.u==u&&['in','out'].includes(e.k)&&e.t<=t).sort((a,b)=>a.t-b.t).pop();
 if(kind=='in'&&last&&last.k=='in')return toast('الفرد مسجَّل حضوره بالفعل دون انصراف');
 if(kind!='in'&&!(last&&last.k=='in')&&kind!='out')return toast('سجّل حضور الفرد أولاً');
 if(kind=='out'&&!(last&&last.k=='in'))return toast('لا يوجد حضور مفتوح لهذا الفرد');
 let late=0;{const pr=D.people.find(x=>x.id==u),h0=(D.cfg.st||{})[pr&&pr.shift];if(kind=='in'&&h0!=null){const d0=new Date(t),df=((d0.getHours()*60+d0.getMinutes()-h0*60+720+1440)%1440)-720;late=df>D.cfg.late?df:0}}D.ev.push({id:id(),t,u,late,p:p||null,k:kind,s:kind=='visit'?pend:null,n:$('#en').value.trim(),sig:sigOf(),by:me.user});aud('تسجيل '+K[kind][0]+' – '+nm('people',u));save();render();toast('تم حفظ الحركة')}
function evTable(list,del){return `<table><tr><th>الوقت</th><th>الفرد</th><th>الحركة</th><th>النقطة</th><th>الحالة</th><th>ملاحظات</th><th>المسجِّل</th>${del?'<th></th>':''}</tr>`+(list.length?list.map(e=>`<tr><td>${dt(e.t)}</td><td>${esc(nm('people',e.u))}</td><td>${K[e.k][1]} ${K[e.k][0]}</td><td>${e.p?esc(nm('points',e.p)):'—'}</td><td>${tag(e.s)}${e.late?`<span class="t wn">متأخر ${N(e.late)} د</span>`:''}</td><td>${esc(e.n)}</td><td class="sg">${esc(e.sig||'—')}</td>${del?`<td><button class="b g sm" onclick="delEv(${e.id})">${cdel==e.id?'تأكيد الحذف؟':'حذف'}</button></td>`:''}</tr>`).join(''):`<tr><td colspan="7" class="mu">لا توجد حركات</td></tr>`)+'</table>'}
function delEv(i){const e=D.ev.find(x=>x.id==i);if(!canDel()||!e||!evS(e))return;if(cdel!=i){cdel=i;render();return}D.ev=D.ev.filter(e=>e.id!=i);cdel=0;aud('حذف حركة حضور/زيارة');save();render()}
