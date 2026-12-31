// البداية من الأربعاء 30/12، ومن غير ما أول حاجة تبقى إنجليزي
if(!S.pub){const GO='2026-12-31';
 const f9=fill;fill=function(items,t){const k=key(new Date(t));if(k<GO)return[];const o=f9(items,t);return k==GO?o.sort((a,b)=>(a.s=='إنجليزي')-(b.s=='إنجليزي')):o};
 const c9=cap;cap=t=>{const k=key(new Date(t));return S.rest?.[k]?0:+S.hours||(k==GO?10:k=='2027-01-01'?12:c9(t))};
 S.made??={};for(const k of['2026-12-25','2026-12-26','2026-12-27','2026-12-28','2026-12-29','2026-12-30'])S.made[k]=1;
 if(!S.v11){S.v11=1;S.plans={};S.boost={};const done=S.plan.filter(p=>p.ok&&S.day==key());S.day=key();S.plan=done.concat(fill(all(new Date()),Date.now()).filter(p=>!done.some(q=>q.id==p.id)));save()}}
