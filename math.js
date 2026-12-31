// رياضة حسب جدول بلابيزو بتواريخه، وأولوية: مراجعات ثم جديد ثم قديم بالتوازي
if(!S.pub){
 for(let i=B.length-1;i>=0;i--)if(B[i].s=='رياضة')B.splice(i,1);
 for(let i=W.length-1;i>=0;i--)if(W[i][2]=='رياضة')W.splice(i,1);
 // الشهر/اليوم:الرمز  (ت تمهيدية، رقم حصة، م مراجعة)
 [['الفراغية','1/5:ت 1/6:1 1/8:2 1/10:3 1/12:4 1/13:م1 1/14:5 1/16:6 1/18:7 1/19:م2'],
  ['الاستاتيكا','1/20:ت 1/21:1 1/23:2 1/24:م1 1/25:3 1/27:4 1/29:5 1/30:م2 1/31:6 2/2:7 2/3:م3'],
  ['التفاضل','2/4:ت1 2/5:1 2/7:2 2/9:3 2/11:4 2/13:5 2/15:6 2/16:م1 2/17:ت2 2/18:7 2/20:8 2/21:9 2/22:10 2/24:11 2/25:م2'],
  ['التكامل','2/26:1 2/28:2 3/2:3 3/4:4 3/5:م1'],
  ['الديناميكا','3/6:ت 3/7:1 3/9:2 3/10:م1 3/11:3 3/12:4 3/14:5 3/16:6 3/17:م2 3/18:7 3/20:8 3/22:9 3/23:م3'],
  ['الجبر','3/24:ت 3/25:1 3/27:2 3/29:3 3/30:م1 3/31:4 4/2:5 4/4:6 4/5:م2']].forEach(([name,l])=>l.split(' ').forEach(e=>{
   const[d,c]=e.split(':'),[m,day]=d.split('/').map(Number),t=c[0]=='ت',r=c[0]=='م';
   B.push({id:'pl'+d,s:'رياضة',n:name+': '+(t?'التمهيدية'+(c[1]?' '+c[1]:''):r?'مراجعة '+c.slice(1):'حصة '+c),h:t?2:r?3:5,at:new Date(2027,m-1,day).getTime()})}));
 {const a=all;all=u=>a(u).filter(x=>!x.at||x.at<=+u)}
 cap=t=>{const k=key(new Date(t));return S.rest?.[k]?0:+S.hours||(k<='2026-12-29'?10:k=='2026-12-30'?12:14)};
 const isRev=x=>x.id=='u1'||/^en\d/.test(x.id)||x.id.includes('مراجعة')||x.n.includes('من اللي فات')||(x.s=='عربي'&&/سبوع/.test(x.n));
 fill=function(items,t){items=items.filter(x=>!x.at||x.at<=t);let c=cap(t);const day=c,out=[],take=(x,max)=>{const h=Math.min(x.left,max,c);if(h<.1)return 0;const o=out.find(p=>p.id==x.id);o?o.h+=h:out.push({id:x.id,s:x.s,n:x.n,h});x.left-=h;c-=h;return h};
  const free=items.filter(x=>{if(!x.at||!x.n.startsWith('حل '))return true;const d=items.filter(y=>y.s==x.s&&y.at&&y.at<x.at&&y.n.startsWith('شرح ')).pop();if(d)return d.left<.1;const p=x.s=='عربي'&&items.find(y=>y.id=='عربيمحاضرة 15');return p?p.left<.1:false});
  const share=(list,budget,max)=>{for(const x of list){if(budget<.1)break;budget-=take(x,Math.min(max,budget))}};
  const rv=()=>free.filter(x=>isRev(x)&&open(x)),nw=()=>free.filter(x=>!isRev(x)&&isNew(x,t)&&open(x));
  share(rv(),day*.35,4);share(nw(),day*.45,5);
  const o=['فيزياء','كيمياء','عربي','فيزياء','رياضة'];
  for(let i=0;c>.4&&i<30;i++){const x=free.find(x=>!isRev(x)&&!isNew(x,t)&&open(x)&&x.s==o[i%5]);if(x)take(x,3)}
  share(rv(),c,4);share(nw(),c,5);return out};
 if(!S.v8){S.v8=1;S.plans={};S.boost={};const kept=S.plan.filter(p=>p.ok);S.day=key();S.plan=kept.concat(fill(all(new Date()),Date.now()).filter(p=>!kept.some(q=>q.id==p.id)));save()}
}
// مدد الحصص الحقيقية من اللي اتبعت قبل كده (التكامل والديناميكا والجبر تقديرية)
if(!S.pub){const put=(n,t)=>{const x=B.find(y=>y.n==n),[h,m]=t.split(':');if(x)x.h=+h+m/60};
 [['الفراغية','4:25 6:01 5:10 9:02 6:07 5:03 9:03'],['الاستاتيكا','5:14 4:45 5:31 6:38 6:17 4:28 5:51'],['التفاضل','3:50 3:33 7:09 4:00 4:06 17:14 5:00 4:30 4:40 4:34 11:17']].forEach(([s,l])=>l.split(' ').forEach((t,i)=>put(s+': حصة '+(i+1),t)));
 put('التفاضل: التمهيدية 1','1:31');put('التفاضل: مراجعة 1','4:29');put('الاستاتيكا: مراجعة 3','10:00');
 if(!S.v9){S.v9=1;S.plans={};save()}}
if(!S.pub){const d0=draw;draw=async function(){await d0();if(tab!='list')return;const n=B.filter(x=>x.id.startsWith('pl')&&x.at>Date.now()).slice(0,6);if(n.length)v.insertAdjacentHTML('beforeend',`<div class="card"><b>📐 حصص الرياضة الجاية</b><small>بتنزل كل واحدة في ميعادها مع السنتر، ومش بتتحسب تراكم قبلها.</small>${n.map(x=>`<p>${new Date(x.at).getDate()}/${new Date(x.at).getMonth()+1} · ${x.n}</p>`).join('')}</div>`)}}
