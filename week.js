// 26 لـ 28/12: مراجعات بس (من غير اشتراك)، ومن 29/12 ترجع الخطة الأصلية
function swapId(id){return (S.swaps||[]).reduce((i,[a,b])=>i==a?b:i==b?a:i,id)}
one('عربي','4 في 1: الأسبوع الثالث',6,1);
{const F={'2026-12-26':['إنجليزيمراجعة أحمد طارق، 6 يونت','كيمياءمراجعة الخميس 24/12','en26'],'2026-12-27':['عربي4 في 1: الأسبوع الثالث','فيزياءإنقاذ: تأسيسية','en27'],'2026-12-28':['فيزياءإنقاذ: مستوى 1','فيزياءإنقاذ: مستوى 2','فيزياءإنقاذ: مستوى 3','فيزياءإنقاذ: مستوى 4','en28']};
const f1=fill;
fill=function(items,t){const k=key(new Date(t));if(!F[k])return f1(items,t);
 return F[k].map(swapId).map(id=>items.find(x=>x.id==id)).filter(x=>x&&x.left>=.1).map(x=>{const h=x.left;x.left=0;return{id:x.id,s:x.s,n:x.n,h}})}}
if(!S.v3){S.v3=1;S.plans={};const kept=S.plan.filter(p=>p.ok);S.day='';const fresh=today();S.plan=kept.concat(fresh.filter(p=>!kept.some(q=>q.id==p.id)));S.day=key();save()}
