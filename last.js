// تبديل المحاضرات، حفظ مكانك، حجم الفيديو، و9 مميزات

{const a3=all;all=u=>{const l=a3(u);for(const[a,b]of S.swaps||[]){const i=l.findIndex(x=>x.id==a),j=l.findIndex(x=>x.id==b);if(i<0||j<0)continue;const A=l[i],B_=l[j];[A.p,B_.p]=[B_.p,A.p];[A.at,B_.at]=[B_.at,A.at];l[i]=B_;l[j]=A}return l}}
function doSwap(a,b){const x=find(a),y=find(b);S.plan=S.plan.map(p=>{if(p.ok)return p;const t=p.id==a?y:p.id==b?x:null;return t?{id:t.id,s:t.s,n:t.n,h:Math.min(p.h,t.left)}:p});(S.swaps??=[]).push([a,b]);S.plans={}}
{const c2=cap;cap=t=>S.rest?.[key(new Date(t))]?0:c2(t)}
let swapping=false,rec=null,xEnd=0,lastView='';const pos={};const view=()=>tab+'|'+page+'|'+sub;
document.addEventListener('click',()=>{pos[view()]=window.scrollY},true);
const L=[['time','⏱️','عندي وقت قد إيه؟'],['rest','😴','أيام الراحة'],['pins','⭐','المفضلة'],['mock','📝','مؤقت امتحان'],['memo','🎙️','سجّل وسمّع نفسك'],['report','📤','تقرير الأسبوع'],['need','🧮','ألحق قبل الامتحان']];
TILES.push(...L);
const report=()=>{let m=0;const l=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-i);const n=S.log[key(d)]||0;m+=n;return DN[d.getDay()]+': '+hm(n/60)}).reverse();return'تقرير أسبوعي من سكينة\n'+l.join('\n')+'\nالإجمالي: '+hm(m/60)+'\nالمشتتات وقت المذاكرة النهارده: '+(S.away?.[key()]||0)};
let fit=30;
function lastPage(){const open_=all(new Date()).filter(open);
 if(page=='time'){const l=fill(all(new Date()).filter(x=>!x.at||x.at<=Date.now()),Date.now());const x=l[0];return`<div class="seg">${[20,30,60,120].map(n=>`<button class="${fit==n?'on':''}" data-l="fit" data-k="${n}">${n} د</button>`).join('')}</div>`+(x?`<div class="card">ذاكر ${fit} دقيقة من:<br><b>${esc(x.s)} · ${esc(x.n)}</b><button class="p" data-l="go" data-k="${fit}">ابدأ التايمر</button></div>`:'')}
 if(page=='rest')return'<small>يوم الراحة مافيهوش جدول، والدروس بتترحل بعده.</small>'+[...Array(14)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()+i+1);const k=key(d);return`<button class="row" data-l="off" data-k="${k}"><span>${dn(+d)}</span>${S.rest?.[k]?'😴 راحة':'📚'}</button>`}).join('');
 if(page=='pins'){const l=open_.filter(x=>S.pin?.[x.id]);return l.map(x=>row(x,'باقي '+hm(x.left))).join('')||'<div class="card">افتح أي درس ودوس «⭐ ثبّت» هيظهر هنا وفي «اليوم».</div>'}
 if(page=='mock'){const s=xEnd?Math.max(0,Math.round((xEnd-Date.now())/1000)):0;return`<div class="card" style="text-align:center"><b id="xt" style="font-size:3rem">${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</b><small>حل امتحان كامل كأنك في اللجنة</small></div><div class="seg">${[30,60,120,180].map(n=>`<button data-l="mock" data-k="${n}">${n} د</button>`).join('')}</div>`}
 if(page=='memo')return`<div class="card">اشرح الدرس بصوتك كأنك المدرس، واسمع نفسك تعرف إيه اللي ناقصك.<button class="p" data-l="rec">${rec?'⏹️ وقف واحفظ':'🎙️ ابدأ تسجيل'}</button></div><div id="memos"></div>`;
 if(page=='report')return`<div class="card" style="white-space:pre-line">${report()}</div><button class="p" data-l="share">📤 ابعته لحد يتابعك</button>`;
 if(page=='need'){const left=all(new Date()).filter(x=>!x.at&&open(x)).reduce((a,x)=>a+x.left,0),days=S.exam?Math.ceil((new Date(S.exam)-Date.now())/DAY):0;return`<div class="card">${days>0?`باقي ${days} يوم، والقديم ${hm(left)}. محتاج حوالي <b>${hm(left/days)}</b> في اليوم للقديم بس، غير الجديد.`:'حط ميعاد الامتحان من الإعدادات.'}</div>`}
 return''}
async function memos(){let f=[];try{f=(await db('readonly',s=>s.getAll())).filter(x=>x.sub=='memo')}catch(e){}const el=document.querySelector('#memos');if(el)el.innerHTML=f.reverse().map(x=>`<div class="card">${esc(x.name)}<audio controls src="${URL.createObjectURL(x.blob)}" style="width:100%"></audio></div>`).join('')}
const prevL=draw;
draw=async function(){await prevL();
 if(tab=='today'){const pins=all(new Date()).filter(x=>S.pin?.[x.id]&&open(x)&&!S.plan.some(p=>p.id==x.id));
  if(pins.length)v.insertAdjacentHTML('beforeend','<h2>⭐ المفضلة</h2>'+pins.map(x=>row(x,'باقي '+hm(x.left))).join(''));
  if(S.plan.length&&S.plan.every(p=>p.ok))v.insertAdjacentHTML('beforeend','<button class="p" data-l="more">➕ خلصت بدري؟ هات درس كمان</button>')}
 if(tab=='more'&&L.some(t=>t[0]==page)){v.insertAdjacentHTML('beforeend',lastPage());if(page=='memo')memos()}
 const box=document.querySelector('#sh>div');
 if(pick&&pick!='add'&&box&&!box.querySelector('[data-l]')){const list=all(new Date()).filter(x=>open(x)&&x.id!=pick);
  box.insertAdjacentHTML('afterbegin',`<div class="seg"><button data-l="swap">🔄 بدّل المحاضرة</button><button data-l="pin">${S.pin?.[pick]?'⭐ متثبتة':'☆ ثبّت'}</button></div>`+(swapping?'<div class="card"><b>حط مكانها:</b>'+list.map(x=>`<button class="row" data-l="pickswap" data-k="${esc(x.id)}"><span>${esc(x.s)} · ${esc(x.n)}</span></button>`).join('')+'</div>':''))}
 if(view()!=lastView){lastView=view();const y=pos[lastView]||0;setTimeout(()=>window.scrollTo(0,y),30)}};
{const r1=roomDraw;roomDraw=function(){r1();if(!room)return;const f=document.querySelector('#room iframe');if(!f)return;f.className=S.vsize||'';f.insertAdjacentHTML('afterend','<div class="seg"><button data-l="size" data-k="small">صغير</button><button data-l="size" data-k="">بعرض الموبايل</button><button data-l="land">⛶ ملء الشاشة بالعرض</button></div>')}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(room||tEnd)){(S.away??={})[key()]=(S.away?.[key()]||0)+1;save()}});
setInterval(()=>{if(!xEnd)return;const s=Math.max(0,Math.round((xEnd-Date.now())/1000)),t=document.querySelector('#xt');if(t)t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(!s){xEnd=0;navigator.vibrate?.(800);alert('الوقت خلص، سيب القلم')}},1000);
document.addEventListener('click',async e=>{const b=e.target.closest('[data-l]');if(!b)return;const{l,k}=b.dataset;
 if(l=='swap')swapping=!swapping;else if(l=='pickswap'){doSwap(pick,k);swapping=false;pick=null}
 else if(l=='pin')(S.pin??={})[pick]=!S.pin[pick];
 else if(l=='fit')fit=+k;else if(l=='go'){flen=+k;rest=false;fs=fill(all(new Date()),Date.now())[0]?.s||SUB[0];tEnd=Date.now()+flen*6e4;tab='focus';page=''}
 else if(l=='off')(S.rest??={})[k]=!S.rest[k];
 else if(l=='mock')xEnd=Date.now()+k*6e4;
 else if(l=='more'){const x=all(new Date()).find(x=>open(x)&&!S.plan.some(p=>p.id==x.id));if(x)S.plan.push({id:x.id,s:x.s,n:x.n,h:Math.min(2,x.left)})}
 else if(l=='share'){const t=report();navigator.share?navigator.share({text:t}).catch(()=>{}):navigator.clipboard.writeText(t).then(()=>alert('اتنسخ'));return}
 else if(l=='rec'){if(rec){rec.stop();rec=null}else{try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),parts=[];rec=new MediaRecorder(s);rec.ondataavailable=ev=>parts.push(ev.data);rec.onstop=async()=>{s.getTracks().forEach(t=>t.stop());await db('readwrite',o=>o.add({sub:'memo',name:'تسجيل '+new Date().toLocaleString('ar-EG'),blob:new Blob(parts,{type:'audio/webm'})}));draw()};rec.start()}catch(x){alert('لازم تسمح بالمايك')}}}
 else if(l=='size'){S.vsize=k;const f=document.querySelector('#room iframe');if(f)f.className=k;save();return}
 else if(l=='land'){try{await document.querySelector('#room iframe').requestFullscreen();await screen.orientation.lock('landscape')}catch(x){}return}
 save();draw()});
