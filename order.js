// أسامي المحاضرات الجديدة بترتيبها ومصدرها (الأرقام استنتاج من آخر محاضرة اتبعتت)
if(!S.pub){const W1=6048e5,nth=(x,y,m,d)=>Math.round((x.at-new Date(y,m,d).getTime()-(new Date(x.at).getHours()*36e5))/W1);
 const AR=['الأول','الثاني','الثالث','الرابع'],MO=['السادس','السابع','الثامن','التاسع','العاشر'];
 const name=x=>{const wd=new Date(x.at).getDay();
  if(x.s=='عربي')return x.n.startsWith('حل')?'حل المحاضرة '+(15+nth(x,2026,11,26)):'شرح المحاضرة '+(16+nth(x,2026,11,29));
  if(x.s=='كيمياء'){if(x.n.includes('من اللي فات'))return'من اللي فات قد اللي جاي رقم '+(2+nth(x,2026,11,31));const i=nth(x,2026,11,26);return'الأسبوع '+AR[i%4]+' الشهر '+(MO[Math.floor(i/4)]||'')}
  if(x.s=='فيزياء')return'المحاضرة '+(wd==2?30+2*nth(x,2026,11,29):31+2*nth(x,2027,0,2));
  if(x.s=='إنجليزي'){const i=x.n.startsWith('حل')?nth(x,2027,0,3):nth(x,2026,11,30);return(x.n.startsWith('حل')?'حل':'شرح')+' يونت '+(7+Math.floor(i/2))+'، الأسبوع '+AR[((i%2)+2)%2]}
  return x.n};
 const b=B.find(x=>x.id=='كيمياءمراجعة الخميس 24/12');if(b)b.n='من اللي فات قد اللي جاي رقم 1';
 const a=all;all=u=>a(u).map(x=>{if(S.ren?.[x.id])return x;if(x.id.startsWith('yt'))return{...x,n:x.n+' · يوتيوب'};if(x.id[0]!='n'||!x.at)return x;return{...x,n:name(x)+' · منصة/سنتر'}})}
// يونت 6 خلص، فحل 27/12 بتاعه مش مطلوب
if(!S.pub&&!S.v12){S.v12=1;(S.del??={})['n2026-12-27إنجليزيحل']=1;S.plan=S.plan.filter(p=>p.ok||p.id!='n2026-12-27إنجليزيحل');S.plans={};save()}
{const d1=draw;draw=async function(){await d1();if(!S.pub&&tab=='today'&&key()<'2026-12-31'){const h=v.querySelector?.('.next h2');if(h)h.textContent='الخطة تبدأ بكرة الخميس. ارتاح من السفر 🤍';v.querySelector?.('.next button')?.remove()}}}
