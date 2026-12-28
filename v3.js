// خطة 29/12، فيزياء عبد المعبود، الرجوع، التثبيت، شكل الخطة، والتابلت
if(!S.pub){
 for(let i=B.length-1;i>=0;i--)if(B[i].s=='فيزياء')B.splice(i,1);
 [['شرح المختصر: الفصل الأول',2,30],['حل أسئلة المقالي: الفصل الأول',5,13],['فاصل ونواصل: الفصل الأول',12,9],['شرح المختصر: الفصل الثاني',3,30],['حل أسئلة المقالي: الفصل الثاني',6,30],['فاصل ونواصل: الفصل الثاني',6,25],['المحاضرة 25',12,37],['المحاضرة 26',2,38],['المحاضرة 27',4,10],['المحاضرة 28',6,16],['المحاضرة 29',6,7]].forEach(([n,h,m],i)=>B.push({id:'phn'+i,s:'فيزياء',n,h:h+m/60}));
 B.push({id:'u1',s:'إنجليزي',n:'مراجعة يونت 1',h:2});
 for(let i=W.length-1;i>=0;i--)if(W[i][2]=='فيزياء')W.splice(i,1);
 W.push([6,0,'فيزياء','محاضرة',4],[2,0,'فيزياء','محاضرة',4]);
 const GO=new Date(2026,11,29).getTime(),r0=rel;rel=u=>r0(u).filter(x=>x.s!='فيزياء'||x.at>=GO);
 Object.assign(LINKS,{'عربي':['بسطتهالك','https://bassthalk.com/'],'إنجليزي':['منصة أحمد طارق','https://ahmed-tarek.net/'],'رياضة':['جيو (JAW Academy)','https://jawacademy.net/'],'فيزياء':['عبد المعبود','https://abdelmaaboud.com/'],'كيمياء':['خالد صقر','https://khaled-sakr.com/']});if(!S.v7){S.v7=1;S.links={}}
 const c3=cap;cap=t=>{const k=key(new Date(t));return S.rest?.[k]?0:k=='2026-12-29'?6:k=='2026-12-30'?8:c3(t)};
 const isRev=x=>x.id=='u1'||/^en\d/.test(x.id)||x.id.includes('مراجعة')||x.n.includes('من اللي فات')||(x.s=='عربي'&&/سبوع/.test(x.n));
 fill=function(items,t){const k=key(new Date(t));let c=cap(t);const out=[],take=(x,max)=>{const h=Math.min(x.left,max,c);if(h<.1)return;out.push({id:x.id,s:x.s,n:x.n,h});x.left-=h;c-=h};
  if(k<'2026-12-29'){c=6;for(const id of['n2026-12-26كيمياءمحاضرة','u1']){const x=items.find(a=>a.id==id);if(x&&open(x))take(x,id=='u1'?2:4)}return out}
  const free=items.filter(x=>{if(!x.at||!x.n.startsWith('حل '))return true;const d=items.filter(y=>y.s==x.s&&y.at&&y.at<x.at&&y.n.startsWith('شرح ')).pop();return d?d.left<.1:false});
  for(const x of free.filter(x=>isRev(x)&&open(x)))take(x,3);
  for(const x of free.filter(x=>!isRev(x)&&isNew(x,t)&&open(x)))take(x,4);
  const o=['رياضة','فيزياء','رياضة','كيمياء','عربي'];
  for(let i=0;c>.4&&i<30;i++){const x=free.find(x=>!isRev(x)&&!isNew(x,t)&&open(x)&&x.s==o[i%5]);if(x)take(x,3)}
  return out};
 if(!S.v6){S.v6=1;S.plans={};S.boost={};const kept=S.plan.filter(p=>p.ok);S.day=key();S.plan=[];S.plan=kept.concat(fill(all(new Date()),Date.now()).filter(p=>!kept.some(q=>q.id==p.id)));save()}
 S.plan=S.plan.filter(p=>p.ok||!(p.s=='فيزياء'&&!all(new Date()).some(a=>a.id==p.id)));
}
const install=()=>{if(inst){inst.prompt();inst=null}else alert('من Chrome دوس على التلات نقط فوق، واختار «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».')};
TILES.push(['inst','📲','تثبيت التطبيق']);
planHTML=function(){const p=fullPlan();return head('الخطة','الرسمية من التلات 29/12 · مراجعات ثم جديد ثم قديم')+`<div class="sum"><div><small>القديم يخلص</small><b>${finish()}</b></div><div><small>خلص منه</small><b>${Math.round(pct())}%</b></div></div>`
 +p.slice(0,days).map((d,i)=>`<section class="day ${i?'':'now'}"><div class="shead"><b>${i?dn(d.t):'النهارده'}</b><small>${hm(d.l.reduce((s,x)=>s+x.h,0))}</small></div>${d.l.map(x=>`<div class="it" style="--c:${COL[x.s]}"><div><b>${esc(x.n)}</b><small>${x.s} · ${x.info}</small></div></div>`).join('')||'<small>راحة</small>'}</section>`).join('')+(days<p.length?'<button class="p" data-m2="all">اعرض باقي الأيام</button>':'')};
const trail=[];let cur_='',going=false;
const prev7=draw;
draw=async function(){await prev7();
 if(tab=='more'&&page=='inst'){page='';install()}
 const now=tab+'|'+page+'|'+sub;if(now!=cur_){if(!going&&cur_)trail.push(cur_);cur_=now}going=false;
 if(tab=='today'){const h=v.querySelector('header');if(h&&!matchMedia('(display-mode: standalone)').matches)h.insertAdjacentHTML('beforeend','<button class="inst" data-c1="inst">📲 تثبيت</button>');
  v.querySelector('[data-c0="extra"]')?.insertAdjacentHTML('afterend','<button data-c1="later">أجّله لبكرة</button><button data-c1="other">درس تاني</button>')}
 else if(!v.querySelector('.back'))v.insertAdjacentHTML('afterbegin','<button class="back" data-c1="back">‹ رجوع</button>')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-c1]');if(!b)return;const{c1,k}=b.dataset,next=today().find(a=>!a.ok);
 if(c1=='inst'){install();return}
 if(c1=='back'){const[t,p,s]=(trail.pop()||'today||').split('|');tab=t;page=p;sub=s;going=true}
 else if(c1=='later'){if(!next)return;S.plan=S.plan.filter(a=>a!==next)}
 else if(c1=='other'){ch=null;const el=document.querySelector('#ch')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'ch'}));el.hidden=false;el.innerHTML='<div><h2>ابدأ بإيه؟</h2>'+all(new Date()).filter(x=>open(x)&&(!x.at||x.at<=Date.now())).slice(0,40).map(x=>`<button data-c1="pickit" data-k="${esc(x.id)}">${x.s} · ${esc(x.n)}</button>`).join('')+'<button data-c1="shut">إلغاء</button></div>';return}
 else if(c1=='shut'){document.querySelector('#ch').hidden=true;return}
 else if(c1=='pickit'){const x=find(k);document.querySelector('#ch').hidden=true;S.plan=[{id:x.id,s:x.s,n:x.n,h:Math.min(x.left,2)},...S.plan.filter(a=>a.id!=k||a.ok)]}
 save();draw()});
