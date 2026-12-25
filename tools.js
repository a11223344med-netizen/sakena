let tool='',card=null,show=false;
const LV=[[0,'مبتدئ 🌱'],[150,'مجتهد 📘'],[600,'متميز ⭐'],[2000,'بطل الثانوية 🏆']];
const due=()=>(S.cards??=[]).filter(c=>(c.due||'')<=key());
function toolsHTML(){
 const min=Object.values(S.log).reduce((a,b)=>a+b,0),pts=Math.floor(min/6),lv=LV.filter(l=>pts>=l[0]).pop(),nx=LV.find(l=>l[0]>pts);
 if(!tool)return`<div class="card hero">${lv[1]}<b>${pts} نقطة</b><div class="bar"><i style="width:${nx?pts/nx[0]*100:100}%"></i></div></div><div class="card">${[['أول خطوة',min>0],['3 أيام ورا بعض',streak()>=3],['أسبوع كامل',streak()>=7],['10 ساعات',min>=600],['50 ساعة',min>=3000],['100 ساعة',min>=6000]].map(a=>`<small>${a[1]?'🏅':'🔒'} ${a[0]}</small>`).join('')}</div>
 <div class="g">${[['cards','🔤 حفظ الكلمات ('+due().length+')'],['cover','🙈 غطي وافتكر'],['calc','🧮 آلة علمية'],['pdf','📄 أدوات PDF']].map(t=>`<button class="card" data-x="${t[0]}">${t[1]}</button>`).join('')}<a class="card" target="_blank" href="https://translate.google.com">🌐 الترجمة</a><a class="card" target="_blank" href="https://claude.ai">🤖 اسأل مساعد ذكي</a></div>`;
 let h='<button data-x="">رجوع</button>';
 if(tool=='cards'){card=due()[0];h+=(card?`<div class="card hero" style="text-align:center"><b>${esc(card.q)}</b>${show?esc(card.a):''}</div>`+(show?'<div class="g"><button data-x="yes">عرفتها ✅</button><button data-x="no">لسه 🔁</button></div>':'<button class="p" data-x="show">وريني المعنى</button>'):'<div class="card">خلصت مراجعة النهارده 👏</div>')+`<h2>أضف (كل سطر: الكلمة = المعنى)</h2><textarea id="cw" rows="4" style="width:100%"></textarea><button class="p" data-x="addc">إضافة</button><small>${S.cards.length} كلمة محفوظة</small>`}
 if(tool=='cover')h+='<textarea id="cvt" rows="5" style="width:100%" placeholder="الصق الكلام هنا"></textarea><button class="p" data-x="hide">جهّز</button><small>دوس على أي كلمة تخبيها أو تظهرها</small><div class="card" id="cvo" style="line-height:2.4"></div>';
 if(tool=='calc')h+='<input id="ex1" dir="ltr" style="width:100%" placeholder="sin(30)+sqrt(16)*2^3"><button class="p" data-x="eq">=</button><div class="card" id="res" dir="ltr"></div><small>sin cos tan بالدرجات، وكمان asin acos atan log ln sqrt pi e</small>';
 if(tool=='pdf')h+='<div class="card"><small>اختار صور و/أو ملفات PDF بالترتيب</small><input type="file" id="pf" multiple accept="application/pdf,image/jpeg,image/png"><small>صفحات معينة (اختياري) مثلاً 1-3,6</small><input id="pg" dir="ltr"><p><button class="p" data-x="mk">اعمل PDF واحد</button></p><small id="ps">بيدمج ويقسّم ويحوّل الصور. أول مرة محتاج نت.</small></div>';
 return h}
function calc(t){const F={sin:x=>Math.sin(x*Math.PI/180),cos:x=>Math.cos(x*Math.PI/180),tan:x=>Math.tan(x*Math.PI/180),asin:x=>Math.asin(x)*180/Math.PI,acos:x=>Math.acos(x)*180/Math.PI,atan:x=>Math.atan(x)*180/Math.PI,log:Math.log10,ln:Math.log,sqrt:Math.sqrt,pi:Math.PI,e:Math.E};
 if(!/^(\s|[0-9.+\-*/()^]|asin|acos|atan|sin|cos|tan|log|ln|sqrt|pi|e)+$/.test(t))throw 0;
 return +Function(...Object.keys(F),'return '+t.replace(/\^/g,'**'))(...Object.values(F)).toPrecision(12)}
async function makePdf(){
 const files=[...document.querySelector('#pf').files],st=document.querySelector('#ps');if(!files.length)return;
 try{if(!window.PDFLib)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
  st.textContent='شغال...';const{PDFDocument:D}=PDFLib;let out=await D.create();
  for(const f of files){const b=await f.arrayBuffer();
   if(f.type=='application/pdf'){const src=await D.load(b);(await out.copyPages(src,src.getPageIndices())).forEach(p=>out.addPage(p))}
   else{const im=await(f.type=='image/png'?out.embedPng(b):out.embedJpg(b));out.addPage([im.width,im.height]).drawImage(im,{x:0,y:0,width:im.width,height:im.height})}}
  const want=document.querySelector('#pg').value.trim();
  if(want){const ids=want.split(',').flatMap(r=>{const[a,b=a]=r.split('-').map(Number);return Array.from({length:b-a+1},(_,i)=>a+i-1)});const o=await D.create();(await o.copyPages(out,ids)).forEach(p=>o.addPage(p));out=o}
  const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([await out.save()],{type:'application/pdf'}));l.download='sakina.pdf';l.click();st.textContent='اتعمل ✅'
 }catch(e){st.textContent='ماتمّش. اتأكد من النت ومن أرقام الصفحات ومن إن الملف مش محمي.'}}
document.addEventListener('click',e=>{
 if(e.target.dataset.w!==undefined){e.target.style.filter=e.target.style.filter?'':'blur(7px)';return}
 const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x,$=s=>document.querySelector(s);
 if(x=='show')show=true;
 else if(x=='yes'||x=='no'){const n=x=='yes'?(card.n||0)+1:0;card.n=n;const d=new Date();d.setDate(d.getDate()+[0,1,3,7,14,30][Math.min(n,5)]);card.due=key(d);if(!n){S.cards.splice(S.cards.indexOf(card),1);S.cards.push(card)}show=false;save()}
 else if(x=='addc'){$('#cw').value.split('\n').forEach(l=>{const[q,...a]=l.split('=');if(q.trim()&&a.length)S.cards.push({q:q.trim(),a:a.join('=').trim()})});save()}
 else if(x=='hide'){$('#cvo').innerHTML=$('#cvt').value.split(/\s+/).map(w=>`<span data-w>${esc(w)}</span>`).join(' ');return}
 else if(x=='eq'){try{$('#res').textContent=calc($('#ex1').value)}catch(e){$('#res').textContent='راجع المعادلة'}return}
 else if(x=='mk'){makePdf();return}
 else{tool=x;show=false}
 draw()});
