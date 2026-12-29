// «صحابي» في الشريط: تسجيل الدخول ثم إنشاء غرفة بخطوة واحدة
{const o={...NAV};for(const k in NAV)delete NAV[k];Object.assign(NAV,{today:o.today,plan:o.plan,quran:o.quran,friends:['صحابي','M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0-1-6M18 14a6 6 0 0 1 4 6'],more:o.more})}
const prevRm=draw;
draw=async function(){const fr=tab=='friends';if(fr){tab='more';page='friends'}await prevRm();
 if(!(tab=='more'&&page=='friends'))return;
 nav.querySelectorAll?.('button').forEach(b=>b.classList.toggle('on',b.dataset.t=='friends'));
 v.querySelector('.back')?.remove();
 const h=v.querySelector('header h1');if(h)h.textContent='👥 صحابي';
 const name=v.querySelector('#rn2');if(name){const card=name.closest('.card');card.classList.add('mk');if(!name.value)name.value=('غرفة '+S.name).slice(0,40);
  if(!card.querySelector('h2'))card.insertAdjacentHTML('afterbegin','<h2>➕ أنشئ غرفتك</h2>');v.querySelector('header').insertAdjacentElement('afterend',card)}};
