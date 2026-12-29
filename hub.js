// ربط قنوات يوتيوب، الدورات الدينية، الاستعداد لرمضان، وكل المنصات
const H=()=>(S.hub??={ch:[],deen:[],ramadan:'2027-02-08',khatma:'2027-03-09',hab:{},num:{}});
const OTHER=/(أولى|اولى|أولي|اولي|تانية|تانيه|ثانية|ثانيه)\s*(ثانوي|ثانوى)|بكالوريا|[إا]عدادي/;
if(S.custom.some(x=>x.id.startsWith('yt')&&OTHER.test(x.n))){S.custom=S.custom.filter(x=>!(x.id.startsWith('yt')&&OTHER.test(x.n)));S.plan=S.plan.filter(p=>p.ok||!(p.id.startsWith('yt')&&OTHER.test(p.n)));S.plans={};save()}
async function sync(){let added=[];for(const c of H().ch.filter(c=>c.on)){try{const d=await(await fetch('/api/yt?url='+c.id)).json();for(const x of d.videos){if(x.at<c.since||c.seen.includes(x.v)||(c.kind!='deen'&&OTHER.test(x.t)))continue;c.seen.push(x.v);const link='https://youtu.be/'+x.v;
  if(c.kind=='deen')H().deen.push({v:x.v,t:x.t,ch:c.name,due:x.at+c.days*DAY});else{const id='yt'+x.v;S.custom.push({id,s:c.sub,n:x.t,h:2,at:x.at});(S.meta??={})[id]={link}}added.push(x.t)}}catch(e){}}
 if(added.length){save();draw();if(window.Notification?.permission=='granted')navigator.serviceWorker.ready.then(r=>r.showNotification('سكينة: نزل جديد',{body:added.join('، '),icon:'icon3-192.png'}))}return added.length}
const HT=[['link','📡','ربط اليوتيوب'],['all','🏫','كل المنصات'],['deen','🕌','دورات دينية'],['ram','🌙','استعداد رمضان'],['khat','📖','ختمتي'],['fast','🤍','صيامي']];
TILES.push(...HT);
const left=d=>Math.ceil((new Date(d+'T00:00')-Date.now())/DAY);
const DEEN=[['أمجد سمير','amgad'],['علاء حامد','alaa']];
const HAB=['صلاة الفجر في وقتها','ورد القرآن','ركعتين قيام','صدقة ولو بسيطة','ساعة من غير سوشيال'];
function hubPage(){const h=H();
 if(page=='link')return`<div class="card"><input id="yu" dir="ltr" placeholder="لينك القناة أو @اسمها"><select id="yk"><option value="study">مذاكرة</option><option value="deen">دورة دينية</option></select><select id="ys">${SUB.map(s=>`<option>${s}</option>`).join('')}</select><input id="yd" type="number" placeholder="للدورات: أسمعها في كام يوم؟" value="7"><button class="p" data-h="add">ربط القناة</button><small>الجديد بعد الربط بس هو اللي بينزل.</small></div>`+h.ch.map((c,i)=>`<div class="row"><span><b>${esc(c.name)}</b><small>${c.kind=='deen'?'دورة دينية':esc(c.sub)} · ${c.on?'شغالة':'متوقفة'}</small></span><button data-h="tog" data-i="${i}">${c.on?'⏸ وقف':'▶️ فعّل'}</button><button data-h="rm" data-i="${i}">حذف</button></div>`).join('')+'<button class="p" data-h="sync">🔄 حدّث دلوقتي</button><button data-h="offall">⏸ وقف كل القنوات</button><button data-az="perm">🔔 فعّل الإشعارات</button>';
 if(page=='newl')return'<small>لما محاضرة تنزل على المنصة، دوسة واحدة تضيفها بالرقم اللي بعده.</small>'+SUB.map(s=>`<div class="row" style="--c:${COL[s]}"><span><b>${esc(s)}</b><small>آخر رقم: ${h.num[s]??(s=='عربي'?15:0)}</small></span><button data-h="new" data-i="${esc(s)}">➕ نزلت ${(h.num[s]??(s=='عربي'?15:0))+1}</button><button data-h="setn" data-i="${esc(s)}">✏️</button></div>`).join('');
 if(page=='all')return SUB.map(s=>`<button class="p" data-p="plat" data-s="${esc(s)}">${esc(s)} · ${esc(plat(s).name)}</button>`).join('')+DEEN.map(([n,k])=>`<button class="p" data-h="dp" data-i="${k}">🕌 ${n}</button>`).join('');
 if(page=='deen')return DEEN.map(([n,k])=>`<button class="p" data-h="dp" data-i="${k}">🕌 منصة ${n}</button>`).join('')+'<div class="card"><input id="dt" placeholder="اسم الدرس والدورة"><input id="dd" type="number" value="7" placeholder="في كام يوم؟"><button class="p" data-h="dadd">أضف درس من المنصة</button></div>'+h.deen.map((x,i)=>`<div class="row ${x.done?'ok':''}"><span><b>${esc(x.t)}</b><small>${esc(x.ch||'')} · ${x.done?'تم':Date.now()>x.due?'متأخر، اسمعه قدر الإمكان':'باقي '+Math.ceil((x.due-Date.now())/DAY)+' يوم'}</small>${x.v?`<a href="https://youtu.be/${x.v}" target="_blank">▶️ اسمع</a>`:''}</span><button data-h="ddone" data-i="${i}">${x.done?'↩️':'✅'}</button></div>`).join('');
 if(page=='ram'){const t=h.hab[key()]||[];return`<div class="card hero"><b>${Math.max(0,left(h.ramadan))}</b>يوم تقريباً على رمضان<br><input type="date" data-hd="ramadan" value="${h.ramadan}"></div>`+HAB.map((n,i)=>`<button class="row ${t[i]?'ok':''}" data-h="hab" data-i="${i}"><span>${n}</span>${t[i]?'✅':'⬜'}</button>`).join('')}
 if(page=='khat'){const p=S.qp||1,d=Math.max(1,left(h.khatma));return`<div class="card">${ringS((p-1)/604*100,'إنت في صفحة '+p)}<p>عشان تختم قبل التاريخ ده اقرأ <b>${Math.ceil((605-p)/d)}</b> صفحة في اليوم.</p><input type="date" data-hd="khatma" value="${h.khatma}"><button class="p" data-t="quran">كمّل القراءة</button></div>`}
 if(page=='fast'){const f=h.fast??={};const n=Object.values(f).filter(Boolean).length;return`<div class="card hero"><b>${n}</b>يوم صيام متسجل</div><button class="p" data-h="fast">${f[key()]?'✅ صايم النهارده':'أنا صايم النهارده'}</button><small>الاتنين والخميس فرصة تتعود قبل رمضان.</small>`}
 return''}
const prevH=draw;
draw=async function(){await prevH();if(tab=='more'&&HT.some(t=>t[0]==page))v.insertAdjacentHTML('beforeend',hubPage())};
document.addEventListener('change',e=>{const k=e.target.dataset.hd;if(k&&e.target.value){H()[k]=e.target.value;save();draw()}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-h]');if(!b)return;const k=b.dataset.h,i=b.dataset.i,h=H(),val=q=>document.querySelector(q).value.trim();
 if(k=='add'){const u=val('#yu');if(!u)return;try{const r=await fetch('/api/yt?url='+encodeURIComponent(u));if(!r.ok)throw 0;const d=await r.json();h.ch.push({id:d.id,name:d.name,kind:val('#yk'),sub:val('#ys'),days:+val('#yd')||7,on:true,since:Date.now(),seen:[]})}catch(x){alert('ماقدرتش أربط القناة. اتأكد من اللينك ومن إن ملف api/yt.js مرفوع.');return}}
 else if(k=='tog'){h.ch[i].on=!h.ch[i].on;if(h.ch[i].on)h.ch[i].since=Date.now()}
 else if(k=='rm'){if(!confirm('تحذف القناة؟'))return;h.ch.splice(i,1)}
 else if(k=='offall')h.ch.forEach(c=>c.on=false)
 else if(k=='sync'){if(!await sync())alert('مفيش جديد');return}
 else if(k=='new'){const n=(h.num[i]??(i=='عربي'?15:0))+1;h.num[i]=n;S.custom.push({id:'c'+Date.now(),s:i,n:'المحاضرة '+n,h:2,at:Date.now()});S.day=S.plan.some(p=>p.ok)?S.day:''}
 else if(k=='setn'){const n=parseInt(prompt('آخر محاضرة نزلت رقمها كام؟'));if(!(n>=0))return;h.num[i]=n}
 else if(k=='dp'){let u=(S.links??={})[i];if(!u){u=prompt('الصق لينك المنصة');if(!/^https:\/\//.test(u||''))return;S.links[i]=u;save()}window.open(u,'_blank');return}
 else if(k=='dadd'){if(!val('#dt'))return;h.deen.push({t:val('#dt'),due:Date.now()+(+val('#dd')||7)*DAY})}
 else if(k=='ddone')h.deen[i].done=!h.deen[i].done;
 else if(k=='hab'){const t=h.hab[key()]??=[];t[i]=!t[i]}
 else if(k=='fast')(h.fast??={})[key()]=!h.fast[key()];
 save();draw()});
setTimeout(sync,4000);setInterval(sync,18e5);
