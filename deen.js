// صفحة صلاة كاملة، توسيع القوائم، وترتيب «المزيد» في أقسام
const chk=(id,label,note)=>{const on=(S.w??={})[key()+id];return`<button class="row ${on?'ok':''}" data-w2="${id}"><span><b>${label}</b>${note?`<small>${note}</small>`:''}</span>${on?'✅':'⬜'}</button>`};
const sec=(t,h,o)=>`<details class="card" data-sec="${t}" ${(S.open??={})[t]??o?'open':''}><summary>${t}</summary>${h}</details>`;
const SUNAN=[['s1','سنة الفجر','ركعتين قبلها'],['s2','قبل الظهر','4 ركعات'],['s3','بعد الظهر','ركعتين'],['s4','بعد المغرب','ركعتين'],['s5','بعد العشاء','ركعتين']];
const JUZ=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
function deenPage(){
 if(page=='pray')return sec('🌤️ السنن الرواتب (12 ركعة)',SUNAN.map(a=>chk(...a)).join(''),true)
  +sec('☀️ صلاة الضحى',chk('duha2','ركعتين الضحى','من بعد الشروق بربع ساعة تقريباً لقبل الظهر')+chk('duha4','زيادة: 4 ركعات أو أكتر'))
  +sec('🌌 قيام الليل والوتر',chk('q2','ركعتين قيام','والأفضل في التلت الأخير')+chk('q4','ركعتين كمان')+chk('witr','الوتر','ختام صلاة الليل')+chk('du','دعاء لنفسك وأهلك ومذاكرتك'))
  +sec('📖 ورد قيام الليل',[['سورة الملك',562],['سورة السجدة',415],['سورة الواقعة',534],['جزء عم',582]].map(([n,p])=>`<button class="row" data-w2="open" data-k="${p}"><span>${n}</span>افتح</button>`).join('')+chk('qw','قريت وردي النهارده'))
  +sec('📿 أذكار بعد الصلاة','<div id="after">بيحمّل…</div>')
  +sec('🔢 السبحة',['سبحان الله','الحمد لله','الله أكبر','أستغفر الله'].map(z=>`<button class="p" data-w2="zk" data-k="${z}">${z} · ${(S.zk??={})[key()+z]||0}</button>`).join(''));
 if(page=='khat'){const d=S.juz??={};return sec('📚 أجزاء الختمة ('+Object.values(d).filter(Boolean).length+' من 30)',`<div class="grid30">${JUZ.map((p,i)=>`<button class="${d[i]?'on':''}" data-w2="juz" data-k="${i}">${i+1}</button>`).join('')}</div><small>دوس على الجزء لما تخلصه.</small>`,true)}
 if(page=='fast'){const f=H().fast??={};return sec('🗓️ آخر 30 يوم',`<div class="grid30">${[...Array(30)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-29+i);return`<button class="${f[key(d)]?'on':''}" data-w2="fd" data-k="${key(d)}">${d.getDate()}</button>`}).join('')}</div><small>دوس على أي يوم صمته عشان تسجله.</small>`,true)+sec('🌙 أيام مستحب صيامها','<p>الاتنين والخميس، و13 و14 و15 من كل شهر هجري.</p><small>النهارده تقريباً '+new Date().toLocaleDateString('ar-EG-u-ca-islamic-umalqura',{day:'numeric',month:'long'})+'</small>')}
 if(page=='ram')return sec('🕌 تجهيز العبادة',[['r1','صلاة في المسجد'],['r2','أذكار الصباح والمساء'],['r3','استغفار 100 مرة'],['r4','دعاء: اللهم بلغنا رمضان']].map(a=>chk(...a)).join(''),true)+sec('💛 تجهيز القلب',[['r5','سامحت حد'],['r6','بر الوالدين: ساعدت في البيت'],['r7','صلة رحم: كلمت قريب']].map(a=>chk(...a)).join(''))+sec('📚 تجهيز المذاكرة',[['r8','خلصت درس من التراكمات'],['r9','نمت بدري']].map(a=>chk(...a)).join(''));
 if(page=='stats'){const l=all(new Date()),days=Object.entries(S.log).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);return sec('📦 المتبقي لكل مادة',SUB.map(s=>{const x=l.filter(y=>y.s==s&&!y.at&&open(y));return`<p><i class="chip" style="--c:${COL[s]}">${s}</i> ${x.length} درس · ${hm(x.reduce((a,y)=>a+y.left,0))}</p>`}).join(''),true)+sec('🏆 أرقامك',`<p>أحسن يوم: ${days[0]?days[0][1]+' دقيقة':'لسه'}</p><p>أيام ذاكرت فيها: ${days.length}</p><p>متوسط اليوم: ${days.length?Math.round(days.reduce((a,x)=>a+x[1],0)/days.length):0} دقيقة</p>`,true)}
 return''}
const GROUPS=[['📚 المذاكرة',['list','plat','link','quiz','cards','err','rev','find','memo','mock','focus']],['🕌 العبادة',['pray','azkar','zikr','deen','ram','khat','fast']],['📊 المتابعة',['log','stats','week','goal','ex','report','need','pins','time','park','todo']],['⚙️ غيرهم',null]];
const prevD=draw;
draw=async function(){await prevD();if(tab!='more')return;
 if(!page){const g=v.querySelector('.g');if(!g)return;const t=[...g.children];g.outerHTML=GROUPS.map(([n,ks])=>{const l=t.filter(b=>!b.dataset.used&&(!ks||ks.includes(b.dataset.k)));l.forEach(b=>b.dataset.used=1);return l.length?`<h2>${n}</h2><div class="g">${l.map(b=>b.outerHTML).join('')}</div>`:''}).join('');return}
 v.insertAdjacentHTML('beforeend',deenPage());
 const el=document.querySelector('#after');if(el){try{const d=await azLoad(),c=d.find(x=>x.category.includes('بعد السلام'));el.innerHTML=c.array.map(z=>`<button class="card zk" data-zz="${z.count||1}"><span>${esc(z.text)}</span><b>${z.count||1}</b></button>`).join('')}catch(e){el.textContent='محتاج نت أول مرة'}}};
document.addEventListener('toggle',e=>{const t=e.target.dataset?.sec;if(t){(S.open??={})[t]=e.target.open;save()}},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-w2]');if(!b)return;const{w2,k}=b.dataset;
 if(w2=='open'){S.qp=+k;tab='quran';page=''}else if(w2=='zk')(S.zk??={})[key()+k]=(S.zk[key()+k]||0)+1;else if(w2=='juz')(S.juz??={})[k]=!S.juz[k];else if(w2=='fd')H().fast[k]=!H().fast[k];else(S.w??={})[key()+w2]=!S.w[key()+w2];
 save();draw()});
